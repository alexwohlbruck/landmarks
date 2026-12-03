/**
 * Oca — Pavilhão Lucas Nogueira Garcez (1951–54, Oscar Niemeyer), Parque
 * Ibirapuera, São Paulo — original procedural geometry, CC0-1.0.
 * bun generators/sao-paulo-oca.ts [out.glb]
 *
 * Map frame: x east, y north, z up, metres; origin at the OSM outline's
 * centroid (-46.6554216, -23.5868840) on the ground. Bearing 0.
 *
 * What makes it the Oca: one low, smooth white concrete dome sitting
 * straight on the lawn, with no drum or base; a ring of oval portholes cut
 * into its foot; a flat glazed cut on its north-west side, where the
 * entrance is.
 *
 * Sources:
 * - Plan: OSM way/27030322 (building, height 18.955, roof:shape dome,
 *   source pmsp): a circle of mean radius 38.1 m (bbox 76.7 × 76.6 m),
 *   with a straight-ish cut 34.7 m from the centre between bearings 313°
 *   and 336°: the entrance face.
 * - Height: OSM 18.955 m (pmsp, the city's survey) — published, used as
 *   the crown.
 * - Section: half an oblate ellipsoid (radius 36 m, crown 19.0 m) down
 *   to 4 m, then a skirt that flares out to the OSM base circle (r 38.2 m)
 *   and meets the lawn at about 20°, as the foot of the shell does in p2,
 *   p4, p7 and p8. Corrected from the first model's spherical cap, whose
 *   sides were too flat: p7, side-on, shows the shell at about 0.87 of
 *   its base radius at half height. The flare is read from the photos
 *   (estimated).
 * - Portholes: p6 (close-up) and p7: each a round pane at the back of a
 *   short horizontal tube through the shell, so the shell shows an oval
 *   cut, the tube's shaded sleeve above and the dark pane at its foot.
 *   p7 (side-on, about 7.9 px a metre): panes about 3.4 m across, cuts
 *   about 4.3 m, centres about 3.6 m above the lawn (the shell's radius
 *   35.2 m), seven across the near half, so sixteen round the dome,
 *   spaced evenly outside the entrance (the old model's fourteen ovals at
 *   2 m were too low and too few; p7, p8).
 * - Entrance: photo p4 (from the west) shows a low glazed porch with a flat
 *   white roof at the foot of the shell, where OSM cuts the circle: glass
 *   3.3 m tall (estimated from the people beside it) in the cut plane.
 * - Colour: painted white concrete, a touch warm in sun (p2, p3).
 *
 * Photos (Wikimedia Commons, all evidence):
 *   p1 "At Ibirapuera Park 2023 132.jpg" — Mike Peel, CC BY-SA 4.0 (from the north-east)
 *   p2 "Oca - Ibirapuera.jpg" — Dornicke, public domain
 *   p3 "Oscar Niemeyer, Oca, Ibirapuera.jpg" — Sérgio Valle Duarte, CC BY 3.0 (from above, far)
 *   p4 "Oca (Parque do Ibirapuera).jpg" — Eugenio Hansen, OFS, CC BY-SA 4.0
 *   p5 "Oca (Parque do Ibirapuera) (3411500277).jpg" — Rodrigo Soldon, CC BY 2.0
 *   p6 "A Oca Ibirapuera Park 2017 1.jpg" — Sérgio Valle Duarte, CC BY 3.0 (a porthole, close)
 *   p7 "Oca (Parque do Ibirapuera) 0.jpg" — Eugenio Hansen, OFS, CC BY-SA 4.0 (side-on)
 *   p8 "At Ibirapuera Park 2023 134.jpg" — Mike Peel, CC BY-SA 4.0
 *
 * Estimated: the porthole count, size and spacing; the entrance's glazing.
 * Left out: the Marquise canopy that reaches toward the Oca (its own OSM
 * relation/2738162, not part of this model), the vents and lamps on the lawn.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

const shell = new Part(), glass = new Part(), frame = new Part(), recess = new Part()

const A = 38.2 // base radius (OSM)
const H = 18.955 // crown (OSM)
// The section: half an oblate ellipsoid from the crown down to 4 m, its
// sides steep, then a skirt that flares out to the base circle, as the
// shell does in p7 and p8 (the first model's spherical cap was too flat
// at the sides: at half height p7 shows the shell at about 0.87 of its
// base radius, an ellipse's 0.87, where the cap gave 0.72).
const AE = 36.0 // the ellipsoid's radius at the ground
const Z1 = 4.0 // the skirt starts here
const R1 = AE * Math.sqrt(1 - (Z1 / H) ** 2)
const S1 = (-H * R1) / (AE * AE * Math.sqrt(1 - (R1 / AE) ** 2)) // its slope there
const S2 = -0.36 // the skirt meets the lawn at about 20°
/** Height of the shell at radius r, and its slope dz/dr. */
function profile(r: number): [number, number] {
  if (r <= R1) {
    const q = Math.sqrt(Math.max(1e-9, 1 - (r / AE) ** 2))
    return [H * q, (-H * r) / (AE * AE * q)]
  }
  // cubic Hermite from (R1, Z1, S1) to (A, 0, S2)
  const L = A - R1, t = (r - R1) / L
  // the end value is 0, so its basis terms drop out
  const h00 = 2 * t ** 3 - 3 * t ** 2 + 1, h10 = t ** 3 - 2 * t ** 2 + t, h11 = t ** 3 - t ** 2
  const d00 = 6 * t ** 2 - 6 * t, d10 = 3 * t ** 2 - 4 * t + 1, d11 = 3 * t ** 2 - 2 * t
  return [h00 * Z1 + h10 * L * S1 + h11 * L * S2, (d00 * Z1 + d10 * L * S1 + d11 * L * S2) / L]
}
// the entrance cut: a vertical plane 34.7 m out at bearing 324.5°
const CUT_BEARING = 324.5
const CUT_B = (CUT_BEARING * Math.PI) / 180
const CUT_D = 34.7
const CUT_N: [number, number] = [Math.sin(CUT_B), Math.cos(CUT_B)] // unit vector toward the cut, map x/y

const SEG = 96
// rings by radius: coarse over the crown, fine in the skirt
const radii = [0, 6, 12, 17, 21, 24.5, 27.5, 30, 32, 33.5, 34.5, R1, 35.9, 36.6, 37.2, 37.7, A]

type Vtx = { p: V3; n: V3; cut: boolean }
function vtx(r: number, phi: number): Vtx {
  const [z, dz] = profile(r)
  const c = Math.cos(phi), s = Math.sin(phi)
  let p: V3 = [r * c, r * s, Math.max(0, z)]
  const l = Math.hypot(dz, 1)
  const n: V3 = [(-dz * c) / l, (-dz * s) / l, 1 / l]
  const d = p[0] * CUT_N[0] + p[1] * CUT_N[1]
  if (d > CUT_D) {
    p = [p[0] - (d - CUT_D) * CUT_N[0], p[1] - (d - CUT_D) * CUT_N[1], p[2]]
    return { p, n: [CUT_N[0], CUT_N[1], 0], cut: true }
  }
  return { p, n, cut: false }
}

const grid: Vtx[][] = radii.map((r) => Array.from({ length: SEG }, (_, i) => vtx(r, (i / SEG) * 2 * Math.PI)))
for (let k = 0; k < radii.length - 1; k++) {
  for (let i = 0; i < SEG; i++) {
    const j = (i + 1) % SEG
    const a = grid[k][i], b = grid[k][j], c = grid[k + 1][j], d = grid[k + 1][i]
    // ring 0 is the crown, one point: only one triangle per cell there
    const cells = k === 0 ? [[a, d, c]] : [[a, d, c], [a, c, b]]
    for (const [x, y, z] of cells) {
      const into = x.cut && y.cut && z.cut ? glass : shell
      into.tri(x.p, y.p, z.p, undefined, undefined, undefined, [x.n, y.n, z.n])
    }
  }
}

// The entrance: a low glazed porch with a flat white roof, set into the
// cut (p4, at the left of the dome): glass 3.3 m tall in the cut plane, its
// roof slab running back into the shell.
{
  const half = Math.sqrt(A * A - CUT_D * CUT_D) - 0.6
  const tx = -CUT_N[1], ty = CUT_N[0] // along the cut
  const P = (d: number, u: number, z: number): V3 => [CUT_N[0] * d + tx * u, CUT_N[1] * d + ty * u, z]
  const ZT = 3.3, D0 = 31.5, D1 = CUT_D + 0.15
  // glass face
  glass.quad(P(D1, half, 0), P(D1, -half, 0), P(D1, -half, ZT - 0.45), P(D1, half, ZT - 0.45))
  // roof slab: fascia, top, ends
  frame.quad(P(D1 + 0.35, half + 0.3, ZT - 0.45), P(D1 + 0.35, -half - 0.3, ZT - 0.45), P(D1 + 0.35, -half - 0.3, ZT), P(D1 + 0.35, half + 0.3, ZT))
  frame.quad(P(D0, -half - 0.3, ZT), P(D0, half + 0.3, ZT), P(D1 + 0.35, half + 0.3, ZT), P(D1 + 0.35, -half - 0.3, ZT))
  frame.quad(P(D1 + 0.35, -half - 0.3, ZT - 0.45), P(D0, -half - 0.3, ZT - 0.45), P(D0, half + 0.3, ZT - 0.45), P(D1 + 0.35, half + 0.3, ZT - 0.45))
  for (const u of [half + 0.3, -half - 0.3]) {
    const s = Math.sign(u)
    const q = [P(D0, u, ZT - 0.45), P(D1 + 0.35, u, ZT - 0.45), P(D1 + 0.35, u, ZT), P(D0, u, ZT)]
    if (s > 0) frame.quad(q[0], q[1], q[2], q[3])
    else frame.quad(q[3], q[2], q[1], q[0])
  }
  // mullions every 4 m and the side walls of the porch
  for (let u = -half + 4; u < half - 1; u += 4) {
    frame.quad(P(D1 + 0.06, u + 0.15, 0), P(D1 + 0.06, u - 0.15, 0), P(D1 + 0.06, u - 0.15, ZT - 0.45), P(D1 + 0.06, u + 0.15, ZT - 0.45))
  }
  for (const u of [half, -half]) {
    const q = [P(D0, u, 0), P(D1, u, 0), P(D1, u, ZT - 0.45), P(D0, u, ZT - 0.45)]
    if (u > 0) frame.quad(q[0], q[1], q[2], q[3])
    else frame.quad(q[3], q[2], q[1], q[0])
  }
}

// Portholes (p6, p7, p8): round windows sunk into the shell, each at the
// back of a short horizontal tube, so the shell shows an oval cut with the
// tube's shaded sleeve above a dark round pane. Drawn as two flush layers
// laid on the shell: the sleeve's oval in shade grey, then the pane.
{
  const N = 16, RP = 35.2, SEGS = 16 // RP: the shell at about 3.6 m
  for (let k = 0; k < N; k++) {
    const bearing = CUT_BEARING + 360 / N / 2 + (k * 360) / N
    // skip ones that would fall in the entrance cut
    const db = Math.abs(((bearing - CUT_BEARING + 540) % 360) - 180)
    if (db < 18) continue
    const phi0 = Math.PI / 2 - (bearing * Math.PI) / 180 // map angle from +x
    const at = (u: number, v: number, off: number): [V3, V3] => {
      // u along the ring, v up the slope (both metres)
      const [, dz0] = profile(RP)
      const r = RP - v / Math.hypot(1, dz0)
      const phi = phi0 + u / r
      const [z, dz] = profile(r)
      const l = Math.hypot(dz, 1)
      const n: V3 = [(-dz * Math.cos(phi)) / l, (-dz * Math.sin(phi)) / l, 1 / l]
      return [[r * Math.cos(phi) + n[0] * off, r * Math.sin(phi) + n[1] * off, z + n[2] * off], n]
    }
    // [part, half-width, half-length up the slope, centre up the slope, offset]
    const layers: [Part, number, number, number, number][] = [
      [recess, 2.15, 2.3, 0, 0.05], // the tube's cut, 4.3 m across
      [glass, 1.7, 1.8, -0.45, 0.09], // the pane, 3.4 m, at the tube's foot
    ]
    for (const [part, hw, hh, v0, off] of layers) {
      const [c, nc] = at(0, v0, off)
      for (let i = 0; i < SEGS; i++) {
        const a0 = (i / SEGS) * 2 * Math.PI, a1 = ((i + 1) / SEGS) * 2 * Math.PI
        const [p0, n0] = at(hw * Math.cos(a0), v0 + hh * Math.sin(a0), off), [p1, n1] = at(hw * Math.cos(a1), v0 + hh * Math.sin(a1), off)
        part.tri(c, p0, p1, undefined, undefined, undefined, [nc, n0, n1])
      }
    }
  }
}

const parts = [
  { part: shell, material: finish('oca-white', 0xefeee9) },
  { part: glass, material: PALETTE.window },
  { part: frame, material: PALETTE.trim },
  { part: recess, material: finish('oca-sleeve', 0xc6c9c8) },
]
const triangles = parts.reduce((n, { part }) => n + part.triangles, 0)
if (triangles > 5000) throw new Error(`Triangle budget exceeded: ${triangles}`)
const glb = writeGlb('Oca', parts, {
  license: 'CC0-1.0', bearing: 0, elevation: 0, height: H,
  frame: 'Y up, -Z north, +X east, metres; origin at the anchor on the ground',
  replaces: ['way/27030322'],
})
if (glb.length > 256000) throw new Error(`File budget exceeded: ${glb.length}`)
const out = process.argv[2] ?? new URL('../models/sao-paulo-oca.glb', import.meta.url).pathname
await Bun.write(out, glb)
console.log(`${out}: ${triangles} triangles, ${glb.length} bytes (${(glb.length / 1024).toFixed(1)} KiB)`)
