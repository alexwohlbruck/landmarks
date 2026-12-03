/**
 * Biblioteca Latino-Americana Victor Civita, Memorial da América Latina,
 * São Paulo — procedural, CC0-1.0, no textures.
 * bun generators/sao-paulo-memorial-biblioteca.ts
 * Writes models/sao-paulo-memorial-biblioteca.glb (low) and .detail.glb.
 *
 * Oscar Niemeyer, 1989. "Two vaults resting on a long central beam, 90 m
 * long" between supports outside the building; "the vault of smaller
 * radius marks the entrance, clad in black glass" (pt.wikipedia, "Memorial
 * da América Latina"). Frame: x along the beam, y across it, placed at
 * bearing 6.2 (x points 96.2°); the Praça Cívica is on the +y (north) side.
 * Anchor -46.665689, -23.527961, the middle of the OSM outline
 * way/301417281.
 *
 * Rework 3 (detail bar). The OSM outline is exactly rectilinear in a frame
 * turned 6.2°: its north and south edges and the line through the two
 * pylons all run at 6.1–6.25°. The earlier 4.4° left the pylons 1.4 m off
 * their OSM outlines, so the bearing is now 6.2. In this frame:
 * - the beam strip y -0.3..2.7 (3 m), x -43.7..44.0; the pylons 2.1 x 5.5 m
 *   about (-44.75, 1.05) and (45.15, 1.15), 90 m apart as published;
 * - north (plaza) side: two vaults, x -30.4..-2.3 and 10.1..30.7, reaching
 *   y 14.45, with the entrance block between them, x -2.3..10.0 to y 8.9;
 * - south side: ONE vault, x -30.1..30.7, reaching y -15.3. The earlier
 *   model mirrored the north here. The aerial (p4) shows the long south
 *   vault, taller than the north ones, with a row of round portholes along
 *   its south flank (about 22 counted) and a dark slot between it and the
 *   beam; the outline's straight 60 m south edge agrees.
 *
 * Heights, from ratios in p11, p12 and p2 (pylon : beam top ≈ 2.4 in all
 * three), scaled by the entrance doors (p12) and people at the west vault
 * (p2): north vault crowns 7.5 m (an arch of about 6.5 m inside its rim),
 * beam top 10.8 m, its soffit 4.0 m over the outer bays, pylons 26.5 m
 * (earlier 22 m, which gave a beam-to-pylon ratio of 1.8). The south vault's
 * crown, 9.5 m, is estimated from p4 (just below the beam's top, so it
 * never shows over the beam from the plaza, p11). OSM's 4.1 m is an
 * average over the vaults.
 *
 * Forms:
 * - the vaults are semi-elliptical, rising almost vertically from the
 *   ground (p11, p12 close-up of the entrance), not parabolic;
 * - each vault end is a thick white rim with the dark glazing set back
 *   inside the arch (p2, p12);
 * - the entrance is a low black-glass block whose roof rounds over its
 *   front, doors under it (p12);
 * - the pylons are rounded shafts, long across the beam, their tops cut on
 *   a slant falling towards the plaza (p2, p11, p12); the beam's top sweeps
 *   up into each and its soffit sweeps down (p11, p13);
 * - under the beam in the outer bays: dark glass, set back; the west bay is
 *   open for its outer 8 m, trees show through (p12).
 * The shells were bare grey concrete in the older photos (p1, p6, p7) and
 * are painted white in the recent ones (p11, p12); drawn white, a shade off
 * the beam.
 *
 * Low model: the beam, sweeps and pylons; the three vaults with their rims
 * and glazed ends; the entrance block; the 22 portholes as dark discs; the
 * dark glass under the beam and in the slot. Detail model: the same, with
 * smoother curves, the ground-floor glazing in 1.8 m bays, the entrance's
 * door bays and transom, the vault ends' glazing in 3.2 m panels (every
 * second bar of the curtain wall; no bar per pane, per the detail bar), and
 * each porthole with a white reveal.
 *
 * Colours: white concrete, black glass. Night: glazing lit, concrete
 * floodlit.
 *
 * Photos (Wikimedia Commons; evidence):
 *  p1 Memorial da América Latina 02.JPG — Dornicke, public domain
 *  p2 Biblioteca Latino Americana.jpg — Cfortsilva, CC BY-SA 4.0
 *  p3 Memorial da América Latina 01.JPG — Dornicke, public domain
 *  p4 Memorial da América Latina em São Paulo Brasil.jpg — Ana Paula Hirama, CC BY-SA 2.0 (aerial)
 *  p5 Foto Panorâmica Biblioteca Latino-Americana.jpg — Gigi Perez, CC BY-SA 4.0
 *  p6 Biblioteca Latino-Americana Victor Civita.JPG — Dornicke, public domain
 *  p7 Biblioteca Latino-Americana Victor Civita 02.JPG — Dornicke, public domain
 *  p8 Biblioteca Latino-Americana Victor Civita 01.jpg — Thomas Hobbs, CC BY-SA 2.0
 *  p10 Bibliotecavictorcivita.jpg — LeonardoG, CC BY-SA 3.0
 *  p11 Memorial da América Latina - Alvaro Menezes (4).jpg — Picturesartbr, CC BY-SA 4.0
 *  p12 Webysther 20150321173400 - Biblioteca Latino-americana Victor Civita.jpg — Webysther Nunes, CC BY-SA 4.0
 *  p13 Memorial da América Latina - Alvaro Menezes (3).jpg — Picturesartbr, CC BY-SA 4.0
 *  p14 Memorial da América Latina (16732521714).jpg — Núcleo Editorial, CC BY 2.0
 * Look-only sources: none. Doubts: heights are photo estimates; the south
 * vault is seen only in the aerial, so its crown, the porthole size and
 * height, and its colour today are estimates; its north flank (facing the
 * beam) is assumed plain.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { bbox, beamSweep, box, finishModel, pylon, rect, type XY } from './sao-paulo-ipiranga-west-kit'

const ID = 'sao-paulo-memorial-biblioteca'
const BY0 = -0.3, BY1 = 2.7 // the beam's faces
const BB = 4.0, B1 = 10.8 // soffit over the outer bays; top
const PW = { x: -44.75, y: 1.05 }, PE = { x: 45.15, y: 1.15 }, PHX = 1.1, PHY = 2.75, PH = 26.5
const NCROWN = 7.5, SCROWN = 9.5

/** A semi-elliptical profile across u0..u1 rising h: z = h (1 - t²)^p, sampled densely at the feet. */
function profile(u0: number, u1: number, h: number, p: number, n: number): XY[] {
  return Array.from({ length: n + 1 }, (_, k) => {
    const a = (Math.PI * k) / n, t = -Math.cos(a)
    return [u0 + ((u1 - u0) * (t + 1)) / 2, k === 0 || k === n ? 0 : h * Math.max(0, 1 - t * t) ** p] as XY
  })
}

/**
 * A barrel shell over a profile, a thick rim round each end and the dark
 * glazing set back inside it; with `grid`, a mullion grid of that pitch.
 * Like the kit's barrel, but over any sampled profile. `map(a, u, z)`:
 * a along the axis, u across it.
 */
function vault(o: {
  shell: Part; rim: Part; glass: Part; frame: Part | null
  map: (a: number, u: number, z: number) => V3; prof: XY[]; ends: [(u: number) => number, (u: number) => number]
  T: number; set: number; grid?: number
}) {
  const { map, prof, T, set } = o
  const m = prof.length, um = (prof[0][0] + prof[m - 1][0]) / 2
  // Outward normals of the profile in (u, z).
  const nrm = prof.map((_, k) => {
    const a = prof[Math.max(0, k - 1)], b = prof[Math.min(m - 1, k + 1)]
    let n: XY = [b[1] - a[1], -(b[0] - a[0])]
    const l = Math.hypot(n[0], n[1]) || 1
    n = [n[0] / l, n[1] / l]
    if (n[0] * (prof[k][0] - um) + n[1] * prof[k][1] < 0) n = [-n[0], -n[1]]
    return n
  })
  // The shell, both faces, with smooth normals.
  for (let k = 0; k < m - 1; k++) {
    const [ua, za] = prof[k], [ub, zb] = prof[k + 1], na = nrm[k], nb = nrm[k + 1]
    const A0 = map(o.ends[0](ua), ua, za), A1 = map(o.ends[1](ua), ua, za), B0 = map(o.ends[0](ub), ub, zb), B1 = map(o.ends[1](ub), ub, zb)
    const NA = map(0, na[0], na[1]), NB = map(0, nb[0], nb[1]), O = map(0, 0, 0)
    const va: V3 = [NA[0] - O[0], NA[1] - O[1], NA[2] - O[2]], vb: V3 = [NB[0] - O[0], NB[1] - O[1], NB[2] - O[2]]
    const ia: V3 = [-va[0], -va[1], -va[2]], ib: V3 = [-vb[0], -vb[1], -vb[2]]
    o.shell.tri(A0, B0, B1, undefined, undefined, undefined, [va, vb, vb])
    o.shell.tri(A0, B1, A1, undefined, undefined, undefined, [va, vb, va])
    o.shell.tri(A0, B1, B0, undefined, undefined, undefined, [ia, ib, ib])
    o.shell.tri(A0, A1, B1, undefined, undefined, undefined, [ia, ia, ib])
  }
  const inner: XY[] = prof.map(([u, z], k) => [u - nrm[k][0] * T, z - nrm[k][1] * T])
  const ip = inner.filter(([, z]) => z > 0)
  for (const k of [0, 1]) {
    const e = o.ends[k], out = k === 0 ? -1 : 1
    // The end's outward normal in plan (an end may slant across the axis).
    const u0 = prof[0][0], u1 = prof[m - 1][0]
    const P0 = map(e(u0), u0, 0), P1 = map(e(u1), u1, 0), X0 = map(0, um, 0), X1 = map(1, um, 0)
    const tx = P1[0] - P0[0], ty = P1[1] - P0[1], tl = Math.hypot(tx, ty) || 1
    let NN: V3 = [-ty / tl, tx / tl, 0]
    if ((NN[0] * (X1[0] - X0[0]) + NN[1] * (X1[1] - X0[1])) * out < 0) NN = [-NN[0], -NN[1], 0]
    const nq = (p: Part, a: V3, b: V3, c: V3, d: V3) => {
      p.tri(a, b, c, undefined, undefined, undefined, [NN, NN, NN])
      p.tri(a, c, d, undefined, undefined, undefined, [NN, NN, NN])
    }
    const at = (u: number, z: number, off = 0) => map(e(u) - out * off, u, Math.max(0, z))
    for (let j = 0; j < m - 1; j++) nq(o.rim, at(prof[j][0], prof[j][1]), at(prof[j + 1][0], prof[j + 1][1]), at(inner[j + 1][0], inner[j + 1][1]), at(inner[j][0], inner[j][1]))
    // The rim's inner reveal, back to the glass.
    for (let j = 0; j < ip.length - 1; j++) {
      const [a, za] = ip[j], [b, zb] = ip[j + 1]
      const A = at(a, za), B = at(b, zb), A2 = at(a, za, set), B2 = at(b, zb, set)
      const c: V3 = map(e(um) - out * set * 0.5, um, 0)
      const g = [(A[0] + B[0]) / 2 - c[0], (A[1] + B[1]) / 2 - c[1], (A[2] + B[2]) / 2 - c[2]]
      const ln = Math.hypot(g[0], g[1], g[2]) || 1, rn: V3 = [-g[0] / ln, -g[1] / ln, -g[2] / ln]
      o.rim.tri(A, B, B2, undefined, undefined, undefined, [rn, rn, rn])
      o.rim.tri(A, B2, A2, undefined, undefined, undefined, [rn, rn, rn])
    }
    for (let j = 0; j < ip.length - 1; j++) {
      const [a, za] = ip[j], [b, zb] = ip[j + 1]
      nq(o.glass, at(a, 0, set), at(b, 0, set), at(b, zb, set), at(a, za, set))
    }
    if (o.frame && o.grid) {
      const g = o.grid, w = 0.16, off = set - 0.08
      const bar = (u0: number, z0: number, u1: number, z1: number) => {
        const du = u1 - u0, dzz = z1 - z0, L = Math.hypot(du, dzz) || 1, nu = (-dzz / L) * w / 2, nz = (du / L) * w / 2
        nq(o.frame!, at(u0 - nu, z0 - nz, off), at(u1 - nu, z1 - nz, off), at(u1 + nu, z1 + nz, off), at(u0 + nu, z0 + nz, off))
      }
      const lo = ip[0][0], hi = ip[ip.length - 1][0], sgn = Math.sign(hi - lo)
      const zi = (u: number) => { for (let j = 0; j < ip.length - 1; j++) if ((u - ip[j][0]) * (u - ip[j + 1][0]) <= 0) { const t = (u - ip[j][0]) / (ip[j + 1][0] - ip[j][0] || 1); return ip[j][1] + (ip[j + 1][1] - ip[j][1]) * t } return 0 }
      const zmax = Math.max(...ip.map(([, z]) => z))
      for (let zz = g; zz < zmax - 0.6; zz += g) {
        let ua = lo, ub = hi
        for (let j = 0; j < ip.length - 1; j++) {
          const [a, za] = ip[j], [b, zb] = ip[j + 1]
          if ((za - zz) * (zb - zz) <= 0 && za !== zb) { const u = a + ((zz - za) / (zb - za)) * (b - a); if (za < zz) ua = u; else ub = u }
        }
        if (Math.abs(ub - ua) > 0.6) bar(ua + sgn * 0.1, zz, ub - sgn * 0.1, zz)
      }
      const mid = (lo + hi) / 2, half = Math.abs(hi - lo) / 2
      for (let d = g / 2; d < half - 0.4; d += g) for (const u of [mid - d, mid + d]) { const top = zi(u) - 0.1; if (top > 0.5) bar(u, 0, u, top) }
    }
  }
}

/** A flat disc of radius r centred on c, facing n, slightly proud of a shell. */
function disc(p: Part, c: V3, n: V3, t1: V3, r: number, sides: number) {
  const t2: V3 = [n[1] * t1[2] - n[2] * t1[1], n[2] * t1[0] - n[0] * t1[2], n[0] * t1[1] - n[1] * t1[0]]
  const P = (k: number): V3 => { const a = (2 * Math.PI * k) / sides; return [c[0] + r * (Math.cos(a) * t1[0] + Math.sin(a) * t2[0]), c[1] + r * (Math.cos(a) * t1[1] + Math.sin(a) * t2[1]), c[2] + r * (Math.cos(a) * t1[2] + Math.sin(a) * t2[2])] }
  for (let k = 1; k < sides - 1; k++) p.tri(P(0), P(k), P(k + 1), undefined, undefined, undefined, [n, n, n])
  return P
}

function build(D: boolean) {
  const white = new Part(), shell = new Part(), glass = new Part(), frame = new Part()
  const NP = D ? 44 : 28
  const along = (a: number, u: number, z: number): V3 => [a, u, z]

  // --- North (plaza) side: two vaults from the beam's face out to y 14.45, the entrance between them.
  const pn = profile(BY1, 14.45, NCROWN, 0.55, NP)
  for (const [x0, x1] of [[-30.4, -2.3], [10.1, 30.7]]) vault({ shell, rim: white, glass, frame: D ? frame : null, map: along, prof: pn, ends: [() => x0, () => x1], T: 0.75, set: 0.9, grid: 3.2 })

  // The entrance: black glass, its roof rounding over the front where the doors are (p12).
  {
    const ent: XY[] = [[BY1, 0], [8.9, 0], [8.9, 2.9]]
    for (let k = 1; k <= (D ? 8 : 4); k++) { const a = (Math.PI / 2) * (k / (D ? 8 : 4)); ent.push([8.9 - 1.6 * (1 - Math.cos(a)), 2.9 + 1.6 * Math.sin(a)]) }
    ent.push([BY1, 5.0])
    const x0 = -2.3, x1 = 10.1
    for (let k = 0; k < ent.length; k++) {
      const [ya, za] = ent[k], [yb, zb] = ent[(k + 1) % ent.length]
      if (za === 0 && zb === 0) continue
      const dy = yb - ya, dz = zb - za, l = Math.hypot(dy, dz) || 1, n: V3 = [0, dz / l, -dy / l]
      const N: V3 = n[1] * ((ya + yb) / 2 - 5) + n[2] * ((za + zb) / 2 - 2) < 0 ? [0, -n[1], -n[2]] : n
      glass.tri([x0, ya, za], [x1, ya, za], [x1, yb, zb], undefined, undefined, undefined, [N, N, N])
      glass.tri([x0, ya, za], [x1, yb, zb], [x0, yb, zb], undefined, undefined, undefined, [N, N, N])
    }
    // Its ends, where it meets the vaults' glazed arches (the section is convex).
    for (const [x, s] of [[x0, -1], [x1, 1]] as [number, number][]) {
      const N: V3 = [s, 0, 0]
      for (let k = 1; k < ent.length - 1; k++) glass.tri([x, ent[0][0], ent[0][1]], [x, ent[k][0], ent[k][1]], [x, ent[k + 1][0], ent[k + 1][1]], undefined, undefined, undefined, [N, N, N])
    }
    if (D) {
      // Door bays and a transom on the front, mullions over the rounded roof.
      for (let x = x0 + 1.55; x < x1 - 0.5; x += 1.55) box(frame, rect(x - 0.06, x + 0.06, 8.9, 9.0), 0, 2.9, { top: false })
      box(frame, rect(x0 + 0.2, x1 - 0.2, 8.9, 9.0), 2.3, 2.42)
      for (let x = x0 + 1.55; x < x1 - 0.5; x += 3.1) for (let k = 2; k < ent.length - 1; k++) {
        const [ya, za] = ent[k], [yb, zb] = ent[k + 1]
        // Segments run from the front back to the beam, so this normal points out.
        const dy = yb - ya, dz = zb - za, l = Math.hypot(dy, dz) || 1, N: V3 = [0, dz / l, -dy / l], o = 0.05
        const A: V3 = [x - 0.06, ya + N[1] * o, za + N[2] * o], B: V3 = [x + 0.06, ya + N[1] * o, za + N[2] * o], C: V3 = [x + 0.06, yb + N[1] * o, zb + N[2] * o], E: V3 = [x - 0.06, yb + N[1] * o, zb + N[2] * o]
        frame.tri(A, B, C, undefined, undefined, undefined, [N, N, N])
        frame.tri(A, C, E, undefined, undefined, undefined, [N, N, N])
      }
    }
  }

  // --- South side: one long vault with a row of portholes on its south flank (p4).
  const S0 = -15.3, S1 = -1.8, SX0 = -30.1, SX1 = 30.7
  vault({ shell, rim: white, glass, frame: D ? frame : null, map: along, prof: profile(S1, S0, SCROWN, 0.6, NP), ends: [() => SX0, () => SX1], T: 0.8, set: 0.9, grid: 3.2 })
  const sc = (S0 + S1) / 2, sh = (S1 - S0) / 2
  const sz = (y: number) => SCROWN * Math.max(0, 1 - ((y - sc) / sh) ** 2) ** 0.6
  // The flank where the shell stands 3.4 m high.
  let yp = S0
  while (sz(yp) < 3.4) yp += 0.02
  const dzdy = (sz(yp + 0.01) - sz(yp - 0.01)) / 0.02, ln = Math.hypot(1, dzdy)
  const n: V3 = [0, -dzdy / ln, 1 / ln], t1: V3 = [1, 0, 0]
  const PORTS = 22, PR = 0.75
  for (let k = 0; k < PORTS; k++) {
    const x = -27.6 + (55.6 * k) / (PORTS - 1)
    const c: V3 = [x, yp + n[1] * 0.09, sz(yp) + n[2] * 0.09]
    const P = disc(glass, c, n, t1, PR, D ? 16 : 8)
    if (D) {
      // A white reveal round each porthole.
      const Q = disc(new Part(), [x, yp + n[1] * 0.16, sz(yp) + n[2] * 0.16], n, t1, PR + 0.16, 16)
      const R = (k2: number): V3 => { const q = P(k2); return [q[0] + n[0] * 0.07, q[1] + n[1] * 0.07, q[2] + n[2] * 0.07] }
      for (let j = 0; j < 16; j++) {
        const a = R(j), b = R(j + 1), c2 = Q(j + 1), d = Q(j)
        white.tri(a, b, c2, undefined, undefined, undefined, [n, n, n])
        white.tri(a, c2, d, undefined, undefined, undefined, [n, n, n])
      }
    }
  }
  // The dark slot between the beam and the south vault: a glass roof at the beam's soffit.
  {
    let y = S1
    while (sz(y) < BB && y > sc) y -= 0.02
    box(glass, rect(SX0, SX1, y, BY0 + 0.05), BB - 0.15, BB, { bottom: false })
  }

  // --- The 90 m beam, sweeping into its pylons top and bottom.
  bbox(white, rect(PW.x + PHX, PE.x - PHX, BY0, BY1), BB, B1, 0.3, true)
  beamSweep(white, along, PW.x + PHX, 1, BB, B1, 2.6, 3.2, BY0, BY1, D ? 12 : 6)
  beamSweep(white, along, PE.x - PHX, -1, BB, B1, 2.6, 3.2, BY0, BY1, D ? 12 : 6)
  // Dark glass under the beam: the core between the vaults, and the outer
  // bays set back (the west bay open for its outer 8 m, p12).
  const gy0 = BY0 + 0.45, gy1 = BY1 - 0.45
  box(glass, rect(-36.0, 41.4, gy0, gy1), 0, BB, { top: false })
  if (D) {
    for (const [a, b] of [[-36.0, -30.4], [30.7, 41.4]]) for (let x = a + 1.8; x < b - 0.4; x += 1.8) for (const y of [gy0 - 0.08, gy1 + 0.08]) box(frame, rect(x - 0.07, x + 0.07, y - 0.04, y + 0.04), 0, BB, { top: false })
    // A head rail along the top of the outer bays' glazing.
    for (const y of [gy0 - 0.08, gy1 + 0.08]) for (const [a, b] of [[-36.0, -30.4], [30.7, 41.4]]) box(frame, rect(a, b, y - 0.04, y + 0.04), BB - 0.35, BB - 0.2)
  }

  // --- The pylons: rounded shafts, the slanted tops falling towards the plaza (+y).
  for (const P of [PW, PE]) pylon(white, P.x, P.y, PHX, PHY, (_x, y) => PH - ((y - (P.y - PHY)) / (2 * PHY)) * 3.6, D ? 32 : 24)

  const lit = (_p: V3, nn: V3) => (nn[2] > 0.7 ? 0.1 : 0.6)
  return [
    { part: white, material: { ...finish('niemeyer-white', 0xf4f1ea), floodlight: lit } },
    { part: shell, material: { ...finish('niemeyer-concrete', 0xe8e5de), floodlight: lit } },
    { part: glass, material: { ...PALETTE.window, color: 0x40454d } },
    { part: frame, material: finish('glazing-frame', 0x8a9096) },
  ]
}

const extras = { bearing: 6.2, osm: 'way/301417281', footprint: [92.1, 29.8], height: PH }
await finishModel(ID, 'Biblioteca Latino-Americana', build(false), extras, 5000)
await finishModel(ID, 'Biblioteca Latino-Americana', build(true), extras, 40000, true)
