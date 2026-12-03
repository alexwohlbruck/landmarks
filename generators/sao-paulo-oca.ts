/**
 * Oca — Pavilhão Lucas Nogueira Garcez (1951–54, Oscar Niemeyer), Parque
 * Ibirapuera, São Paulo — original procedural geometry, CC0-1.0.
 * bun generators/sao-paulo-oca.ts [out.glb] [out.detail.glb]
 *
 * Map frame: x east, y north, z up, metres; origin at the OSM outline's
 * centroid (-46.6554216, -23.5868840) on the ground. Bearing 0.
 *
 * Levels of detail: a low model (under 5,000 triangles) and a detail model
 * (models/sao-paulo-oca.detail.glb, from zoom 16), the same dome one step
 * finer: a smoother shell, each porthole's sleeve with its shaded upper
 * half, the porch's glazing in bays with a transom, the canopy's fascia and
 * the door's frame.
 *
 * What makes it the Oca: one low, smooth white concrete dome sitting
 * straight on the lawn, with no drum or base; a ring of round portholes
 * sunk into its foot; a flat vertical cut on its north-west side, a white
 * wall with a low glazed porch under a flat canopy; a round-headed door in
 * the porthole ring on the west.
 *
 * Feature list (the detail bar), each with its photo, and where it is:
 *  1. the dome, steep-sided with a flared foot (p2, p7, p8)      low+detail
 *  2. the ring of portholes, an oval cut with a dark round pane
 *     at the back of a short tube (p2, p6, p7, p8)                low+detail
 *  3. the north-west cut: a vertical white wall (p4, p9)          low+detail
 *  4. the porch: dark glazing under a flat white canopy (p4)      low+detail
 *     its glazing bars and transom, the canopy's fascia          detail
 *  5. the round-headed door in the porthole ring (p4)             low+detail
 *  6. each porthole's sleeve, lit below and shaded above (p4, p8) detail
 *  Left out: the vents and lamps on the lawn and the sculptures round the
 *  dome (not the building); the ramps inside (p10), no outside photo shows
 *  them through the porch.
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
 *   p4, p7 and p8. p7, side-on, shows the shell at about 0.87 of its base
 *   radius at half height. The flare is read from the photos (estimated).
 * - Portholes: p6 (close-up), p7, p8: each a round pane at the back of a
 *   short horizontal tube through the shell. Drawn as the tube's mouth and
 *   pane carried horizontally onto the shell, so they read round from the
 *   lawn and stretch up the slope seen from above, as a horizontal tube
 *   through a sloping shell does. p7 (side-on, about 7.9 px a metre): panes
 *   about 3.2 m across, cuts about 4.3 m, centres about 3.6 m above the
 *   lawn, seven across the near half, so sixteen round the dome evenly,
 *   two of them lost to the cut and one a door.
 * - Door: p4 (from the west-south-west): a round-headed opening at the
 *   foot of the shell, in the porthole ring, with two portholes between it
 *   and the cut, at bearing about 246°; about 3 m wide and 3.2 m tall from the
 *   people beside it (estimated).
 * - Entrance: p4 shows the cut as a vertical white wall (the first model
 *   drew it as glass), and in it a low glazed porch, set in under a flat
 *   white canopy that runs out past both ends of the glass: canopy about
 *   3.3 m up (from the people beside it), glazing about 12 m wide where the
 *   wall is tall enough (estimated).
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
 *   p9 "At Ibirapuera Park 2023 133.jpg" — Mike Peel, CC BY-SA 4.0
 *   p10 "A Oca Ibirapuera 2008.jpg" — Sérgio Valle Duarte, CC BY 3.0 (inside)
 *
 * Estimated: the porthole count, size and spacing; the door's size; the
 * porch's glazing and canopy.
 * Still differs: the Marquise canopy that reaches toward the Oca is its own
 * OSM relation/2738162, not part of this model.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

const A = 38.2 // base radius (OSM)
const H = 18.955 // crown (OSM)
// The section: half an oblate ellipsoid from the crown down to 4 m, then a
// skirt that flares out to the base circle (p7, p8).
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
  // cubic Hermite from (R1, Z1, S1) to (A, 0, S2); the end value is 0, so its basis terms drop out
  const L = A - R1, t = (r - R1) / L
  const h00 = 2 * t ** 3 - 3 * t ** 2 + 1, h10 = t ** 3 - 2 * t ** 2 + t, h11 = t ** 3 - t ** 2
  const d00 = 6 * t ** 2 - 6 * t, d10 = 3 * t ** 2 - 4 * t + 1, d11 = 3 * t ** 2 - 2 * t
  return [h00 * Z1 + h10 * L * S1 + h11 * L * S2, (d00 * Z1 + d10 * L * S1 + d11 * L * S2) / L]
}
/** The radius where the shell stands at height z (the profile falls steadily outward). */
function radiusAt(z: number): number {
  let lo = 0, hi = A
  for (let i = 0; i < 50; i++) {
    const mid = (lo + hi) / 2
    if (profile(mid)[0] > z) lo = mid
    else hi = mid
  }
  return (lo + hi) / 2
}

// the entrance cut: a vertical plane 34.7 m out at bearing 324.5° (OSM)
const CUT_BEARING = 324.5
const CUT_B = (CUT_BEARING * Math.PI) / 180
const CUT_D = 34.7
const CUT_N: [number, number] = [Math.sin(CUT_B), Math.cos(CUT_B)] // unit vector toward the cut, map x/y
const CUT_HALF = Math.sqrt(A * A - CUT_D * CUT_D) // half the cut's width at the lawn

type Vtx = { p: V3; n: V3 }
function vtx(r: number, phi: number): Vtx {
  const [z, dz] = profile(r)
  const c = Math.cos(phi), s = Math.sin(phi)
  let p: V3 = [r * c, r * s, Math.max(0, z)]
  const l = Math.hypot(dz, 1)
  const n: V3 = [(-dz * c) / l, (-dz * s) / l, 1 / l]
  const d = p[0] * CUT_N[0] + p[1] * CUT_N[1]
  if (d > CUT_D) {
    p = [p[0] - (d - CUT_D) * CUT_N[0], p[1] - (d - CUT_D) * CUT_N[1], p[2]]
    return { p, n: [CUT_N[0], CUT_N[1], 0] }
  }
  return { p, n }
}

/**
 * A point drawn on the shell: from a vertical plane facing bearing `bearing`
 * (u metres to the right as one faces the dome, z up), carried horizontally
 * in to the shell, then `off` out along the shell's normal. This is how a
 * horizontal tube meets the sloping shell.
 */
function onShell(bearing: number, u: number, z: number, off: number): [V3, V3] {
  const b = (bearing * Math.PI) / 180
  const out: [number, number] = [Math.sin(b), Math.cos(b)] // from the centre toward the viewer
  const right: [number, number] = [-out[1], out[0]] // the viewer's right, facing the dome
  const r = radiusAt(Math.max(0.02, z))
  // the point sits at horizontal offset u along the tangent, at the shell's radius r
  const x = out[0] * Math.sqrt(Math.max(0, r * r - u * u)) + right[0] * u
  const y = out[1] * Math.sqrt(Math.max(0, r * r - u * u)) + right[1] * u
  const rr = Math.hypot(x, y), [, dz] = profile(rr)
  const l = Math.hypot(dz, 1)
  const n: V3 = [(-dz * x) / rr / l, (-dz * y) / rr / l, 1 / l]
  return [[x + n[0] * off, y + n[1] * off, Math.max(0, z) + n[2] * off], n]
}

export function build(detail: boolean) {
  const shell = new Part(), glass = new Part(), frame = new Part(), sleeve = new Part(), shade = new Part()

  // --- The shell. Triangles wholly past the cut make the flat entrance wall,
  // white like the shell (p4); the rest is the dome.
  {
    const SEG = detail ? 160 : 96
    const radii = detail
      ? [0, 4, 8, 12, 15.5, 18.5, 21, 23.5, 25.5, 27.5, 29.2, 30.8, 32, 33, 33.8, 34.5, R1, 35.6, 36.1, 36.6, 37, 37.4, 37.8, A]
      : [0, 6, 12, 17, 21, 24.5, 27.5, 30, 32, 33.5, 34.5, R1, 35.9, 36.6, 37.2, 37.7, A]
    const grid = radii.map((r) => Array.from({ length: SEG }, (_, i) => vtx(r, (i / SEG) * 2 * Math.PI)))
    for (let k = 0; k < radii.length - 1; k++) {
      for (let i = 0; i < SEG; i++) {
        const j = (i + 1) % SEG
        const a = grid[k][i], b = grid[k][j], c = grid[k + 1][j], d = grid[k + 1][i]
        // ring 0 is the crown, one point: only one triangle per cell there
        const cells = k === 0 ? [[a, d, c]] : [[a, d, c], [a, c, b]]
        for (const [x, y, z] of cells) shell.tri(x.p, y.p, z.p, undefined, undefined, undefined, [x.n, y.n, z.n])
      }
    }
  }

  // --- The entrance in the cut (p4): dark glazing under a flat white canopy
  // that runs out past both ends of the glass. The glass spans the cut where
  // the wall stands above the canopy.
  {
    const tx = -CUT_N[1], ty = CUT_N[0] // along the cut
    const P = (d: number, u: number, z: number): V3 => [CUT_N[0] * d + tx * u, CUT_N[1] * d + ty * u, z]
    const ZT = 3.3 // the canopy's top
    const TH = detail ? 0.4 : 0.45
    const wallAt = (u: number) => profile(Math.hypot(CUT_D, u))[0]
    let uG = 0
    while (wallAt(uG + 0.1) > ZT + 0.5) uG += 0.1 // the glass's half-width
    const uC = Math.min(CUT_HALF - 2, uG + 2.2) // the canopy's
    const DG = CUT_D + 0.06, DC = CUT_D + 1.8 // glass face, canopy's front edge
    face(glass, [CUT_N[0], CUT_N[1], 0], P(DG, uG, 0), P(DG, -uG, 0), P(DG, -uG, ZT - TH), P(DG, uG, ZT - TH))
    // the canopy slab: front, top, underside and ends
    face(shell, [CUT_N[0], CUT_N[1], 0], P(DC, uC, ZT - TH), P(DC, -uC, ZT - TH), P(DC, -uC, ZT), P(DC, uC, ZT))
    face(shell, [0, 0, 1], P(CUT_D, -uC, ZT), P(CUT_D, uC, ZT), P(DC, uC, ZT), P(DC, -uC, ZT))
    face(shell, [0, 0, -1], P(DC, -uC, ZT - TH), P(CUT_D, -uC, ZT - TH), P(CUT_D, uC, ZT - TH), P(DC, uC, ZT - TH))
    face(shell, [tx, ty, 0], P(CUT_D, uC, ZT - TH), P(DC, uC, ZT - TH), P(DC, uC, ZT), P(CUT_D, uC, ZT))
    face(shell, [-tx, -ty, 0], P(DC, -uC, ZT - TH), P(CUT_D, -uC, ZT - TH), P(CUT_D, -uC, ZT), P(DC, -uC, ZT))
    if (detail) {
      // glazing bars about every 2 m and a transom at door height, dark like the frames in p4
      const n = Math.max(2, Math.round((2 * uG) / 2))
      const D = DG + 0.05
      for (let k = 0; k <= n; k++) {
        const u = -uG + (2 * uG * k) / n
        face(frame, [CUT_N[0], CUT_N[1], 0], P(D, u + 0.08, 0), P(D, u - 0.08, 0), P(D, u - 0.08, ZT - TH), P(D, u + 0.08, ZT - TH))
      }
      face(frame, [CUT_N[0], CUT_N[1], 0], P(D, uG, 2.2), P(D, -uG, 2.2), P(D, -uG, 2.32), P(D, uG, 2.32))
      // the canopy's fascia: a lip a little proud of its front edge
      face(shell, [CUT_N[0], CUT_N[1], 0], P(DC + 0.08, uC, ZT - TH - 0.05), P(DC + 0.08, -uC, ZT - TH - 0.05), P(DC + 0.08, -uC, ZT + 0.05), P(DC + 0.08, uC, ZT + 0.05))
      face(shell, [0, 0, 1], P(DC, -uC, ZT + 0.05), P(DC, uC, ZT + 0.05), P(DC + 0.08, uC, ZT + 0.05), P(DC + 0.08, -uC, ZT + 0.05))
    }
  }

  // --- Portholes and the door: shapes in a vertical plane carried
  // horizontally onto the shell (see onShell). Each porthole is a ring, from
  // the pane's edge out to the tube's mouth, and the pane: a circle 1.6 m
  // in radius, its centre 0.45 m below the mouth's (the tube's upper inside
  // shows above it, p6, p8). In the detail model the upper half of the ring
  // is in shade.
  {
    const N = 16, ZC = 3.6, RM = 2.15, RP = 1.6, DROP = 0.45
    const SEGS = detail ? 32 : 16, RINGS = detail ? 3 : 2
    const DOOR_K = 12 // two portholes between it and the cut, toward the west-south-west (p4)
    for (let k = 0; k < N; k++) {
      const bearing = CUT_BEARING + 360 / N / 2 + (k * 360) / N
      const db = Math.abs(((bearing - CUT_BEARING + 540) % 360) - 180)
      if (db < 18) continue // in the entrance cut
      if (k === DOOR_K) continue
      // the ring: mouth to pane
      for (let i = 0; i < SEGS; i++) {
        const a0 = (i / SEGS) * 2 * Math.PI, a1 = ((i + 1) / SEGS) * 2 * Math.PI
        const m0 = onShell(bearing, RM * Math.cos(a0), ZC + RM * Math.sin(a0), 0.07)
        const m1 = onShell(bearing, RM * Math.cos(a1), ZC + RM * Math.sin(a1), 0.07)
        const p0 = onShell(bearing, RP * Math.cos(a0), ZC - DROP + RP * Math.sin(a0), 0.07)
        const p1 = onShell(bearing, RP * Math.cos(a1), ZC - DROP + RP * Math.sin(a1), 0.07)
        const into = detail && Math.sin((a0 + a1) / 2) > 0.15 ? shade : sleeve
        into.tri(m0[0], p1[0], p0[0], undefined, undefined, undefined, [m0[1], p1[1], p0[1]])
        into.tri(m0[0], m1[0], p1[0], undefined, undefined, undefined, [m0[1], m1[1], p1[1]])
      }
      // the pane, in rings so it follows the shell's curve
      disc(glass, bearing, 0, ZC - DROP, RP, SEGS, RINGS, 0.12)
    }
    // the door (p4): a round-headed opening at the foot of the shell, 3 m
    // wide and 3.2 m tall, with the tube's mouth round it
    const bearing = CUT_BEARING + 360 / N / 2 + (DOOR_K * 360) / N
    const W = 1.5, ZS = 1.7 // half-width, where the head's arc starts
    const arch = (w: number, zs: number, steps: number): [number, number][] => {
      const pts: [number, number][] = [[w, 0]]
      for (let i = 0; i <= steps; i++) {
        const a = (i / steps) * Math.PI
        pts.push([w * Math.cos(a), zs + w * Math.sin(a)])
      }
      pts.push([-w, 0])
      return pts
    }
    const steps = detail ? 16 : 8
    const inner = arch(W, ZS, steps), outer = arch(W + 0.45, ZS, steps)
    for (let i = 0; i < inner.length - 1; i++) {
      const [m0, m1, p0, p1] = [outer[i], outer[i + 1], inner[i], inner[i + 1]].map(([u, z]) => onShell(bearing, u, z, 0.07))
      const into = detail && i > 0 && i < inner.length - 2 ? shade : sleeve
      into.tri(m0[0], p1[0], p0[0], undefined, undefined, undefined, [m0[1], p1[1], p0[1]])
      into.tri(m0[0], m1[0], p1[0], undefined, undefined, undefined, [m0[1], m1[1], p1[1]])
    }
    // the dark doorway, filled in horizontal strips so it follows the shell
    const door = detail ? frame : glass
    const rows = detail ? 8 : 5
    const halfAt = (z: number) => (z <= ZS ? W : Math.sqrt(Math.max(0, W * W - (z - ZS) ** 2)))
    for (let r = 0; r < rows; r++) {
      const z0 = ((ZS + W) * r) / rows, z1 = ((ZS + W) * (r + 1)) / rows
      const w0 = halfAt(z0), w1 = halfAt(z1)
      const cols = 4
      for (let c = 0; c < cols; c++) {
        const f0 = -1 + (2 * c) / cols, f1 = -1 + (2 * (c + 1)) / cols
        const q = [onShell(bearing, f0 * w0, z0, 0.12), onShell(bearing, f1 * w0, z0, 0.12), onShell(bearing, f1 * w1, z1, 0.12), onShell(bearing, f0 * w1, z1, 0.12)]
        door.tri(q[0][0], q[1][0], q[2][0], undefined, undefined, undefined, [q[0][1], q[1][1], q[2][1]])
        door.tri(q[0][0], q[2][0], q[3][0], undefined, undefined, undefined, [q[0][1], q[2][1], q[3][1]])
      }
    }
    if (detail) {
      // the door's two leaves: a dark frame round a glazed panel
      for (let r = 0; r < rows; r++) {
        const z0 = ((ZS + W) * r) / rows, z1 = ((ZS + W) * (r + 1)) / rows
        const w0 = halfAt(z0) - 0.15, w1 = halfAt(z1) - 0.15
        if (w0 <= 0.2 || w1 <= 0.2 || z1 > ZS + W - 0.15) continue
        const q = [onShell(bearing, -w0, z0, 0.16), onShell(bearing, w0, z0, 0.16), onShell(bearing, w1, z1, 0.16), onShell(bearing, -w1, z1, 0.16)]
        glass.tri(q[0][0], q[1][0], q[2][0], undefined, undefined, undefined, [q[0][1], q[1][1], q[2][1]])
        glass.tri(q[0][0], q[2][0], q[3][0], undefined, undefined, undefined, [q[0][1], q[2][1], q[3][1]])
      }
    }
  }

  return [
    { part: shell, material: finish('oca-white', 0xefeee9) },
    { part: glass, material: PALETTE.window },
    { part: frame, material: finish('oca-frame', 0x3f464d) }, // dark frames, not lit at night
    { part: sleeve, material: finish('oca-sleeve', 0xb8bdbe) },
    { part: shade, material: finish('oca-sleeve-shade', 0x9ea4a7) },
  ].filter(({ part }) => part.triangles > 0)
}

/** A quad wound to face along n. */
function face(part: Part, n: V3, a: V3, b: V3, c: V3, d: V3) {
  const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
  const k = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]
  if (k[0] * n[0] + k[1] * n[1] + k[2] * n[2] >= 0) part.quad(a, b, c, d)
  else part.quad(d, c, b, a)
}

/** A round pane on the shell, centred (u0, z0), in rings so it follows the curve; wound to face outward. */
function disc(part: Part, bearing: number, u0: number, z0: number, R: number, segs: number, rings: number, off: number) {
  const pt = (rho: number, a: number) => onShell(bearing, u0 + rho * Math.cos(a), z0 + rho * Math.sin(a), off)
  for (let k = 0; k < rings; k++) {
    const r0 = (R * k) / rings, r1 = (R * (k + 1)) / rings
    for (let i = 0; i < segs; i++) {
      const a0 = (i / segs) * 2 * Math.PI, a1 = ((i + 1) / segs) * 2 * Math.PI
      const o0 = pt(r1, a0), o1 = pt(r1, a1)
      if (k === 0) {
        const c = pt(0, 0)
        part.tri(c[0], o0[0], o1[0], undefined, undefined, undefined, [c[1], o0[1], o1[1]])
      } else {
        const i0 = pt(r0, a0), i1 = pt(r0, a1)
        part.tri(i0[0], o0[0], o1[0], undefined, undefined, undefined, [i0[1], o0[1], o1[1]])
        part.tri(i0[0], o1[0], i1[0], undefined, undefined, undefined, [i0[1], o1[1], i1[1]])
      }
    }
  }
}

if (import.meta.main) {
  const meta = {
    license: 'CC0-1.0', bearing: 0, elevation: 0, height: H,
    frame: 'Y up, -Z north, +X east, metres; origin at the anchor on the ground',
    replaces: ['way/27030322'],
  }
  const outs = [
    [process.argv[2] ?? new URL('../models/sao-paulo-oca.glb', import.meta.url).pathname, false, 5000, 256000],
    [process.argv[3] ?? new URL('../models/sao-paulo-oca.detail.glb', import.meta.url).pathname, true, 40000, 1500000],
  ] as const
  for (const [out, detail, maxTris, maxBytes] of outs) {
    const parts = build(detail)
    const triangles = parts.reduce((n, { part }) => n + part.triangles, 0)
    if (triangles > maxTris) throw new Error(`Triangle budget exceeded: ${triangles}`)
    const glb = writeGlb('Oca', parts, meta)
    if (glb.length > maxBytes) throw new Error(`File budget exceeded: ${glb.length}`)
    await Bun.write(out, glb)
    console.log(`${out}: ${triangles} triangles, ${glb.length} bytes (${(glb.length / 1024).toFixed(1)} KiB)`)
  }
}
