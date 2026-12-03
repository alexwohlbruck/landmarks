/**
 * Salão de Atos Tiradentes, Memorial da América Latina, São Paulo —
 * procedural, CC0-1.0, no textures. bun generators/sao-paulo-memorial-salao-de-atos.ts
 * Writes models/sao-paulo-memorial-salao-de-atos.glb (low) and .detail.glb.
 *
 * Oscar Niemeyer, 1989. The focus of the Praça Cívica: one concrete vault
 * behind a long beam carried by two tall pylons (pt.wikipedia, "Memorial da
 * América Latina"). Frame: y along the beam (model north is placed at
 * bearing 6), x across it; the beam and pylons stand on the west (plaza)
 * side, the vault behind them to the east. Anchor -46.664710, -23.527565,
 * the middle of the OSM outline way/320729071.
 *
 * From the OSM outline, in this frame (rework 3 re-read it):
 * - the pylons, about 5.8 x 2.5 m, about (-14.35, 30.0) and (-14.05, -29.45);
 *   the beam strip between them, x -16.0..-12.9;
 * - the vault's feet at x -13.2 (behind the beam) and 16.1; its glazed ends
 *   slant: the north end from y 10.9 (west) to 18.1 (east), the south end
 *   from -10.9 to -17.4 (p1: seen broadside, both glazed ends showing).
 * Heights against the 30 m pylons (scaled by the 7 m Mão, p1) in the
 * frontal p11 and in p7: beam 4.5–8.6 m (the earlier 9.8 m top was high:
 * both photos give the top at 0.27–0.29 of the pylon), vault crown 17 m.
 * OSM's 9.6 m is an average over the vault.
 *
 * Forms:
 * - the vault is semi-elliptical, rising almost vertically from its feet
 *   (p11, p8, p13 aerial), not parabolic as drawn before;
 * - the pylons are rounded shafts, a stadium in plan, the top cut by a
 *   plane falling towards the plaza so its elliptical face shows (p7);
 * - the beam runs into each pylon in two concave sweeps, its top curving
 *   up and its soffit curving down (p7, p11);
 * - the shell shows as a thick white rim round each end, the black glass set
 *   back inside it (p8, p4 close-up);
 * - under the beam the ground floor is dark glass with a transom, but only
 *   along the vault: the bays towards both pylons are open, trees show
 *   through (p7, p11). The earlier model glazed the whole length.
 * The low white wedge south of the south pylon (p1, p7, p10) and the
 * reflecting pool round the north pylon (p12) are outside the outline and
 * left to the map.
 *
 * Low model: the pylons, beam and sweeps; the vault with its rims and
 * glazed ends; the dark ground floor. Detail model: the same with smoother
 * curves; the glazed ends' curtain wall in 3.2 m panels (every second bar
 * of its 1.6 m grid, p12 — the detail bar draws no bar per pane); the
 * ground floor in 4 m bays with its transom.
 *
 * Colours: white concrete; black glass at the ground floor and in the
 * vault's ends. Night: the glazing is lit, the concrete floodlit (p4).
 *
 * Photos (Wikimedia Commons; evidence):
 *  p1 Buergerplatz,NiemeyerS.P..jpg — JanManu, CC BY-SA 3.0
 *  p2 Memorial da América Latina, vista geral.jpg — Dornicke, public domain
 *  p3 Memorial da América Latina em São Paulo Brasil.jpg — Ana Paula Hirama, CC BY-SA 2.0 (aerial)
 *  p4 Area externa do Memorial da America Latina à noite.jpg — Nselmo, CC BY-SA 4.0
 *  p5 Oscar Niemeyer, Passarela e Salão de Atos (Memorial da America Latina) (5336655689).jpg — paulisson miura, CC BY 2.0
 *  p6 Webysther 20150321164336 - Mão e o Salão de Atos.jpg — Webysther Nunes, CC BY-SA 4.0
 *  p7 SalãodeatosTiradentes.jpg — Gabrielt4e, CC BY-SA 3.0
 *  p8 Memorial- Salão dos Atos.jpg — Mariangela Ratto, CC BY-SA 4.0
 *  p10 Memorial da América Latina 2.jpg — Francisco Baraglia, CC BY-SA 4.0
 *  p11 Salão de Atos 01.JPG — Dornicke, public domain
 *  p12 Memorial da América Latina.jpg — Daniel Pêssego, CC BY-SA 4.0
 *  p13 Memorial da América Latina (17167426580).jpg — Núcleo Editorial, CC BY 2.0
 * Look-only sources: none. Doubts: heights are photo estimates; the east
 * (back) side shows only in the aerial; the shell is bare grey concrete in
 * p11 and white in the later p7, p12 and p3, drawn white.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { bbox, beamSweep, box, finishModel, prism, pylon, rect, type XY } from './sao-paulo-ipiranga-west-kit'

const ID = 'sao-paulo-memorial-salao-de-atos'
const BX0 = -16.0, BX1 = -12.9 // the beam strip
const CROWN = 17, B0 = 4.5, B1 = 8.6
const PN = { x: -14.35, y: 30.0 }, PS = { x: -14.05, y: -29.45 }, PHX = 2.9, PHY = 1.25, PH = 30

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


function build(D: boolean) {
  const white = new Part(), glass = new Part(), frame = new Part()

  // --- The vault: semi-elliptical across x from -13.2 to 16.1, its ends slanting as the outline does.
  const yS = (x: number) => -10.9 - (x + 13.2) * 0.2203
  const yN = (x: number) => 10.9 + (x + 12.7) * 0.2517
  vault({ shell: white, rim: white, glass, frame: D ? frame : null, map: (a, u, z) => [u, a, z], prof: profile(-13.2, 16.1, CROWN, 0.5, D ? 48 : 28), ends: [yS, yN], T: 0.7, set: 0.8, grid: 3.2 })

  // --- The dark ground floor under the beam, along the vault only; the bays to the pylons are open (p7, p11).
  const G0 = -13.5, G1 = 12.0, gx = BX0 + 0.7
  const gp: XY[] = [[gx, G0], [-13.2, yS(-13.2)], [-13.2, yN(-13.2)], [gx, G1]]
  prism(glass, gp, 0, B0)
  if (D) {
    for (let y = G0 + 4; y < G1 - 1; y += 4) box(frame, rect(gx - 0.1, gx + 0.02, y - 0.08, y + 0.08), 0, B0, { top: false })
    box(frame, rect(gx - 0.1, gx + 0.02, G0, G1), 2.4, 2.55)
    for (const y of [G0, G1]) box(white, rect(gx - 0.2, gx + 0.2, y - 0.2, y + 0.2), 0, B0, { top: false })
  }

  // --- The beam between the pylons, its ends sweeping into them top and bottom.
  const along = (s: number, w: number, z: number): V3 => [w, s, z]
  bbox(white, rect(BX0, BX1, PS.y + PHY, PN.y - PHY), B0, B1, 0.3, true)
  beamSweep(white, along, PS.y + PHY, 1, B0, B1, 2.6, 3.2, BX0, BX1, D ? 12 : 6)
  beamSweep(white, along, PN.y - PHY, -1, B0, B1, 2.6, 3.2, BX0, BX1, D ? 12 : 6)

  // --- The pylons: rounded shafts, the top cut by a plane falling towards the plaza (p7).
  for (const P of [PN, PS]) pylon(white, P.x, P.y, PHX, PHY, (x) => PH - ((P.x + PHX - x) / (2 * PHX)) * 4.0, D ? 32 : 24)

  const lit = (_p: V3, n: V3) => (n[2] > 0.7 ? 0.1 : 0.6)
  return [
    { part: white, material: { ...finish('niemeyer-white', 0xf4f1ea), floodlight: lit } },
    { part: glass, material: { ...PALETTE.window, color: 0x40454d } },
    { part: frame, material: finish('glazing-frame', 0x8a9096) },
  ]
}

const extras = { bearing: 6, osm: 'way/320729071', footprint: [33.4, 62], height: PH }
await finishModel(ID, 'Salão de Atos Tiradentes', build(false), extras, 5000)
await finishModel(ID, 'Salão de Atos Tiradentes', build(true), extras, 40000, true)
