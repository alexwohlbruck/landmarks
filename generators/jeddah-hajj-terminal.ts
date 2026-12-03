/**
 * King Abdulaziz International Airport, Jeddah: the Hajj Terminal
 * (Skidmore, Owings & Merrill, structural design Fazlur R. Khan; opened
 * 1981, Aga Khan Award 1983) — one hall of white Teflon-coated fibreglass
 * tents on steel pylons, procedural, CC0-1.0, no textures.
 *
 *   bun generators/jeddah-hajj-terminal.ts
 *
 * Writes models/jeddah-hajj-terminal.glb (low) and .detail.glb.
 *
 * ONE MODEL, PLACED TWICE. The terminal is "two identical halves, each
 * with five modules", separated by the landscaped central mall (Aramco
 * World 1981; AKDN), each half 7 x 15 tents with its airside apron on its
 * outer side. A hall is symmetric about its own centre, so turning it
 * through 180 degrees gives the other half exactly: the East hall is this
 * model at bearing 339.8 (airside, model +x, to the east-north-east), the
 * West hall the same model at bearing 159.8 (model +x to the
 * west-south-west). Each hall is 105 tents and 220 pylons; both halls
 * in one GLB (210 tents, 440 pylons) cannot be drawn inside the low-LOD
 * budget, and two placements keep each hall's own OSM outline in its own
 * `replaces`.
 *
 * Map frame: x east (the airside), y north (the hall's long axis), z up,
 * metres, turned to bearing 339.8 (both halls' long edges in OSM run
 * 339.7-339.9). Anchor = the centroid of the hall's OSM outline:
 *   East hall, way/41399787: 39.1414175, 21.7001177, bearing 339.8
 *   West hall, way/41399786: 39.1367294, 21.6985072, bearing 159.8
 * y = 0 is the terminal floor; the site is flat. Mapterhorn has only z12
 * here, a surface model with the halls in it: 2-6 m around them, the roofs
 * as 7-12 m bumps and one 0.2 m pit. `terrain.ts check` (z12) therefore
 * reports tops "buried" by those bumps and the model sitting up to ~4 m
 * into the drawn ground; that is the terrain, not the site (photos: a
 * level apron and floor), so the model stays true to the photos with
 * elevation 0.
 *
 * Identity: a field of square tent cones, each rising from a scalloped
 * square eave to a steel ring, in a regular grid; tall white pylons
 * standing up above the cones with cables down to the rings; along the
 * outer edges and between the modules, white "ladder" frames (two pylons
 * tied by a deep box beam at the top and a beam at the eave) and
 * four-legged towers at the module corners; the low enclosed terminal
 * building along the airside under the tents, with jet bridges.
 *
 * Evidence
 * - OSM: way/41399787 (Hajj Terminal East) and way/41399786 (Hajj
 *   Terminal West), aeroway=terminal building=yes, no parts, no height;
 *   in this frame 305-313 m across and 714-722 m long. Twenty
 *   aeroway=jet_bridge ways (ten stands of two bridges, every ~73 m) on the
 *   East hall's airside; drawn on both halls (see Doubts).
 * - Published: 210 tents in 10 modules of 21 (3 x 7), two identical
 *   halves of five modules, a 45 m square grid (SOM; Wikipedia "Hajj
 *   Terminal"; AKDN); 440 steel pylons 45 m high, tapering 2.5 m to 1 m
 *   (Wikipedia); the ring 33 m (110 ft) above the floor, 16 ft (4.9 m)
 *   across, 32 radial cables per tent (Aramco World, "A Terminal in a
 *   Tent", 1981); "single pylons in the interior of each module,
 *   ladder-like double pylons along the module edges, four-pylon towers at
 *   the module corners"; enclosed air-conditioned buildings under the tents
 *   along the outer edge, parallel to the aprons, one per module (AKDN;
 *   Aramco World). The pylon count checks the layout: with the five
 *   modules of a hall each standing on its own pylons, 60 single + 36
 *   module-edge ladders + 20 long-edge ladders + 12 corner towers make 220
 *   pylons a hall, 440 in all.
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   KING_ABDULAZIZ_INTL.JEDDAH,SAUDI_ARABIA_-_panoramio.jpg, Kayhan
 *     ERTUGRUL, CC BY-SA 3.0 (2007, the airside edge from the apron: the
 *     ladders and corner towers, the cones between them, the two-storey
 *     building, gates A-4/A-5 with jet bridges);
 *   Haj_terminal.jpg, Yousefmadari at ml.wikipedia, public domain (a long
 *     edge across the landscaped mall: the row of ladders, a cone in each
 *     bay, the end tower with its backstays);
 *   Hajj_terminal.jpg, Luthador, CC BY-SA 3.0 (over the roof: cones,
 *     rings, single pylons, cables);
 *   Hajj_Terminal_01_Jeddah.jpg, Nomi887, CC BY-SA 3.0 and
 *   KSA_Jeddah_-_Hajj_Terminal_-20171206_11_11_06_Pro.jpg, Shah134pk,
 *     CC BY-SA 4.0 (under the tents: the scalloped eaves arching between
 *     pylon collars, the buildings with green bands);
 *   KAAirport-NT.JPG, Ammar shaker, public domain (under the tents, 2007);
 *   King_Abdulaziz_International_Airport_(JED),_Jeddah_Saudi_Arabia_-_panoramio_(1).jpg,
 *     sasikan, CC BY 3.0 (under the tents, 1996);
 *   Hajj_Terminal_aerial_1979.jpg and Construction_of_Jeddah_Airport_1979.jpg,
 *     public domain (KH-9 / aerial during construction: the two halls'
 *     pylon-foundation grid, 8 lines across);
 *   Openverse: "Jeddah Airport Hajj Terminal", CMoravec, CC BY 2.0
 *     (Flickr 27614312004, at night: the undersides lit warm white, the
 *     ladders pale against the sky).
 * - Plan: EOX Sentinel-2 cloudless 2016 (CC BY 4.0, 10 m): both halls
 *   bright, both with a comb of stands along the outer edge.
 * Look-only (NC / GFDL, not relied on): Flickr "Saudi Arabia: Hajj
 *   Terminal, KAIA" 1-3 (IFC Infrastructure, CC BY-NC 2.0); Commons
 *   Hajj_terminal_at_Jeddah_Airport.jpeg (UR-SDV, GFDL).
 *
 * Numbers
 * - Grid 45 m (published); 7 bays across, 15 along in five modules of 3
 *   (published). Module gap 10 m: estimated, so that 15 x 45 + 4 gaps
 *   fits the OSM length (714-722 m), and it is the depth of the ladders
 *   between modules; the long-edge ladders' outer leg 8 m out (photo
 *   proportion, Kayhan); end ladders 10 m out (as the gaps).
 * - Pylons 45 m (published); single pylons 2.6 m tapering to 1.4 m (drawn
 *   a little thicker than the published 2.5 to 1 m so they read); ladder
 *   and tower legs 3 m square, top box beam 39-45 m, eave beam 14-17.5 m
 *   (photo-scaled, Kayhan, then made bolder on review to read at 200 px).
 * - Tents: ring 33 m (published), radius 2.45 m, a dark steel cap; corners
 *   on the pylons at 17.5 m, eave mid-bays at 19.5 m and 4 m in (photo-
 *   scaled, Kayhan; a little under NASA's "66 feet", for the saw-tooth); the cone
 *   between them a logarithmic (minimal-surface) profile raised to 1.5,
 *   so the upper cone is steeper than a soap film (review), steep at the
 *   ring and flat at the eave, as in the photos.
 * - Building: 36 m deep, 11 m high (two storeys, photo-scaled against the
 *   frames), facade 4.5 m inside the grid edge (the jet bridges start at
 *   the OSM edge there), one per module with 4 m gaps. Estimated.
 * - Jet bridges: OSM lines; floor 4.5 m (photo, Kayhan: from the upper
 *   floor down to the doors). Low model: one bridge a stand; detail: both.
 * - Colours: fabric near-white cream (#f8f5ec, as in the Luthador and
 *   Yousefmadari photos), its outer three quarters a slightly deeper tone
 *   (#e3d9c5) so each cone reads from above; pylons and frames white;
 *   rings and jet bridges steel grey; building sand render; windows slate.
 * Left out: the cables' radial fan and the fabric's seams (the detail
 *   model has the four main cables to each ring), the landside kiosks, the
 *   end towers' backstay cables, the mall's palms and canopies.
 * Doubts: the module gap, the ladders' depth and which way they stand
 *   (photos show them perpendicular to the edge they stand on; how far out
 *   is scaled from two oblique photos); the building's depth (seen only
 *   from the apron and inside); OSM maps the jet bridges only on the East
 *   hall, and the 2016 Sentinel-2 image shows the same comb of stands on
 *   the West, so the shared model draws them on both. No licensed photo
 *   shows a hall's short ends.
 */
import { Part, type V3, type MaterialSpec } from './mesh'
import { PALETTE, finish } from './palette'
import { walls, cap, lathe, type XY } from './clt-terminal'
import { writeModel, panelRow, len2 } from './la-lax-tom-bradley-terminal'

export const BEARING = 339.8
export const EAST = { lng: 39.1414175, lat: 21.7001177, bearing: 339.8 }
export const WEST = { lng: 39.1367294, lat: 21.6985072, bearing: 159.8 }

const BAY = 45, NX = 7, NM = 5, PER = 3, GAP = 10, OUT = 8
const X0 = -(NX * BAY) / 2 // -157.5
const MOD = PER * BAY // 135
const LEN = NM * MOD + (NM - 1) * GAP // 715
const Y0 = -LEN / 2
const H = 45, RING = 33, R0 = 2.45, HC = 17.5, HE = 19.5, SAG = 4
const LEG = 3.0, TOPB = 6.0, MID0 = 14, MID1 = 17.5
const FACADE = -X0 - 4.5 // 153
const BLD_D = 36, BLD_H = 11
const Z_JB = 4.5

/** Module m's south edge. */
const ym = (m: number) => Y0 + m * (MOD + GAP)
const xs = Array.from({ length: NX + 1 }, (_, i) => X0 + i * BAY)

type P6 = { fab: Part; eave: Part; white: Part; wall: Part; win: Part; metal: Part }

const nz = (v: V3): V3 => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l] }

/**
 * One tent: `nPer` boundary points per side (corner first), `bands` radial
 * stations from the ring (0) to the eave (1). Smooth normals, facing up;
 * the fabric is double-sided, so the underside draws too.
 */
function tent(p: Part, q: Part, cx: number, cy: number, nPer: number, bands: number[], split: number) {
  const a = BAY / 2
  const C: XY[] = [[a, -a], [a, a], [-a, a], [-a, -a]] // counter-clockwise from above
  const B: { x: number; y: number; z: number }[] = []
  for (let s = 0; s < 4; s++) {
    const c0 = C[s], c1 = C[(s + 1) % 4]
    for (let k = 0; k < nPer; k++) {
      const u = k / nPer, bump = 4 * u * (1 - u)
      const x = c0[0] + (c1[0] - c0[0]) * u, y = c0[1] + (c1[1] - c0[1]) * u
      // pull the edge in toward the centre along its normal
      const nx = -(c0[0] + c1[0]) / 2 / a, ny = -(c0[1] + c1[1]) / 2 / a
      B.push({ x: x + nx * SAG * bump, y: y + ny * SAG * bump, z: HC + (HE - HC) * bump })
    }
  }
  const n = B.length
  const G: V3[][] = bands.map((s) => B.map((b) => {
    const d = Math.hypot(b.x, b.y), ux = b.x / d, uy = b.y / d
    const rho = d / R0
    // the log (minimal-surface) fraction, raised to 1.5: steeper toward the ring, a deeper fall at the eave
    const z = RING - (RING - b.z) * Math.pow(Math.log(1 + s * (rho - 1)) / Math.log(rho), 1.5)
    const r = R0 + s * (d - R0)
    return [cx + ux * r, cy + uy * r, z] as V3
  }))
  // normals by differences, wrapping round
  const N = (j: number, i: number): V3 => {
    const a1 = G[j][(i + 1) % n], a0 = G[j][(i - 1 + n) % n]
    const b1 = G[Math.min(G.length - 1, j + 1)][i], b0 = G[Math.max(0, j - 1)][i]
    const du: V3 = [a1[0] - a0[0], a1[1] - a0[1], a1[2] - a0[2]], dv: V3 = [b1[0] - b0[0], b1[1] - b0[1], b1[2] - b0[2]]
    let m = nz([du[1] * dv[2] - du[2] * dv[1], du[2] * dv[0] - du[0] * dv[2], du[0] * dv[1] - du[1] * dv[0]])
    if (m[2] < 0) m = [-m[0], -m[1], -m[2]]
    return m
  }
  for (let j = 0; j < G.length - 1; j++) for (let i = 0; i < n; i++) {
    const k = (i + 1) % n
    const A = G[j][i], Bq = G[j][k], Cq = G[j + 1][k], D = G[j + 1][i]
    const t = j < split ? p : q
    t.tri(A, Bq, Cq, undefined, undefined, undefined, [N(j, i), N(j, k), N(j + 1, k)])
    t.tri(A, Cq, D, undefined, undefined, undefined, [N(j, i), N(j + 1, k), N(j + 1, i)])
  }
}

/** A square leg (or tapered pylon) from z0 to z1, flat-shaded, no bottom; `capTop` closes it. */
function leg(p: Part, x: number, y: number, w0: number, w1: number, z0: number, z1: number, capTop = false) {
  const sq = (w: number, z: number): V3[] => [[x - w / 2, y - w / 2, z], [x + w / 2, y - w / 2, z], [x + w / 2, y + w / 2, z], [x - w / 2, y + w / 2, z]]
  p.loft([sq(w0, z0), sq(w1, z1)])
  if (capTop) p.cap(sq(w1, z1), true)
}

/** A smooth-shaded post: `seg` sides (4: a soft square on the axes, 3: a pylon read as round), widths w0..w1. */
function post(p: Part, x: number, y: number, w0: number, w1: number, z0: number, z1: number, seg: number) {
  const k = seg === 4 ? Math.SQRT1_2 : 0.62
  lathe(p, x, y, [[w0 * k, z0], [w1 * k, z1]], seg, seg === 4 ? Math.PI / 4 : Math.PI / 2)
}

/** A round tapered pylon with its cap (detail). */
function roundPylon(p: Part, x: number, y: number, r0: number, r1: number, z1: number) {
  lathe(p, x, y, [[r0, 0], [r1, z1 - 0.6], [r1 + 0.35, z1 - 0.6], [r1 + 0.35, z1], [0, z1]], 8)
}

/** A flat-shaded box beam between plan points a and b, `w` thick, z0..z1; bottom optional. */
function beam(p: Part, a: XY, b: XY, w: number, z0: number, z1: number, bottom: boolean) {
  const L = len2(a, b), u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: XY = [-u[1] * w / 2, u[0] * w / 2]
  const r: XY[] = [[a[0] + n[0], a[1] + n[1]], [a[0] - n[0], a[1] - n[1]], [b[0] - n[0], b[1] - n[1]], [b[0] + n[0], b[1] + n[1]]]
  const ccw = (r[1][0] - r[0][0]) * (r[2][1] - r[0][1]) - (r[1][1] - r[0][1]) * (r[2][0] - r[0][0]) > 0
  const q = ccw ? r : r.slice().reverse()
  walls(p, q, z0, z1); cap(p, q, z1); if (bottom) cap(p, q, z0, false)
}

/**
 * A smooth-shaded horizontal bar between plan points a and b, `w` wide,
 * z0..z1: four faces sharing corner normals (a soft-edged box beam), with
 * flat end caps when `ends`.
 */
function bar(p: Part, a: XY, b: XY, w: number, z0: number, z1: number, ends: boolean) {
  const L = len2(a, b), u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: XY = [-u[1], u[0]]
  const corner = (s: number, t: number, q: XY): V3 => [q[0] + n[0] * s * w / 2, q[1] + n[1] * s * w / 2, t ? z1 : z0]
  const nrm = (s: number, t: number): V3 => nz([n[0] * s, n[1] * s, t ? 1 : -1])
  const C: [number, number][] = [[1, 0], [1, 1], [-1, 1], [-1, 0]] // round the section
  for (let k = 0; k < 4; k++) {
    const [s0, t0] = C[k], [s1, t1] = C[(k + 1) % 4]
    const A = corner(s0, t0, a), B = corner(s1, t1, a), Cc = corner(s1, t1, b), D = corner(s0, t0, b)
    const nA = nrm(s0, t0), nB = nrm(s1, t1)
    p.tri(A, B, Cc, undefined, undefined, undefined, [nA, nB, nB])
    p.tri(A, Cc, D, undefined, undefined, undefined, [nA, nB, nA])
  }
  if (ends) for (const [q, sgn] of [[a, -1], [b, 1]] as [XY, number][]) {
    const r = C.map(([s, t]) => corner(s, t, q))
    const g = cross3(sub3(r[1], r[0]), sub3(r[2], r[0]))
    if ((g[0] * u[0] + g[1] * u[1]) * sgn > 0) p.quad(r[0], r[1], r[2], r[3]); else p.quad(r[3], r[2], r[1], r[0])
  }
}
const sub3 = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const cross3 = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]

/** A hollow rectangular ring beam (a tower's top), outer box x0..x1 by y0..y1, `w` thick. */
function ringBeam(p: Part, x0: number, y0: number, x1: number, y1: number, w: number, z0: number, z1: number, bottom: boolean) {
  const o: V3[] = [[x0, y0, 0], [x1, y0, 0], [x1, y1, 0], [x0, y1, 0]]
  const i: V3[] = [[x0 + w, y0 + w, 0], [x1 - w, y0 + w, 0], [x1 - w, y1 - w, 0], [x0 + w, y1 - w, 0]]
  const at = (r: V3[], z: number) => r.map((q) => [q[0], q[1], z] as V3)
  p.loft([at(o, z0), at(o, z1)])
  p.loft([at(i, z0).reverse(), at(i, z1).reverse()])
  const O = at(o, z1), I = at(i, z1)
  for (let k = 0; k < 4; k++) { const l = (k + 1) % 4; p.quad(I[k], O[k], O[l], I[l]) }
  if (bottom) { const O0 = at(o, z0), I0 = at(i, z0); for (let k = 0; k < 4; k++) { const l = (k + 1) % 4; p.quad(I0[k], I0[l], O0[l], O0[k]) } }
}

/**
 * Two legs tied by a deep box beam at the top and one at the eave: a
 * ladder frame from a to b (leg centres). Low: soft legs and the top beam.
 */
function ladder(P: P6, a: XY, b: XY, detail: boolean) {
  const L = len2(a, b), u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], e = LEG / 2
  const A: XY = [a[0] - u[0] * e, a[1] - u[1] * e], B: XY = [b[0] + u[0] * e, b[1] + u[1] * e]
  const ai: XY = [a[0] + u[0] * e, a[1] + u[1] * e], bi: XY = [b[0] - u[0] * e, b[1] - u[1] * e]
  if (!detail) {
    for (const q of [a, b]) post(P.white, q[0], q[1], LEG * 1.1, LEG * 1.1, 0, H - TOPB, 3)
    bar(P.white, A, B, LEG, H - TOPB, H, true)
    return
  }
  for (const q of [a, b]) leg(P.white, q[0], q[1], LEG, LEG, 0, H - TOPB)
  beam(P.white, A, B, LEG, H - TOPB, H, true)
  beam(P.white, ai, bi, LEG * 0.9, MID0, MID1, true)
}

/** Four legs at the corners of x0..x1 by y0..y1 (leg centres), a ring beam on top, and (detail) one at the eave. */
function tower(P: P6, x0: number, y0: number, x1: number, y1: number, detail: boolean) {
  const e = LEG / 2
  if (!detail) {
    for (const [x, y] of [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]) post(P.white, x, y, LEG, LEG, 0, H - TOPB, 4)
    bar(P.white, [x0 - e, y0], [x1 + e, y0], LEG, H - TOPB, H, true)
    bar(P.white, [x0 - e, y1], [x1 + e, y1], LEG, H - TOPB, H, true)
    bar(P.white, [x0, y0 + e], [x0, y1 - e], LEG, H - TOPB, H, false)
    bar(P.white, [x1, y0 + e], [x1, y1 - e], LEG, H - TOPB, H, false)
    return
  }
  for (const [x, y] of [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]) leg(P.white, x, y, LEG, LEG, 0, H - TOPB)
  ringBeam(P.white, x0 - e, y0 - e, x1 + e, y1 + e, LEG, H - TOPB, H, true)
  ringBeam(P.white, x0 + e, y0 + e, x1 - e, y1 - e, LEG * 0.9, MID0, MID1, true)
}

/** A cable as a thin three-sided bar from a to b, `r` thick (drawn bolder than real, as STYLE.md says). */
function cable(p: Part, a: V3, b: V3, r: number) {
  const d = nz(sub3(b, a)), up: V3 = Math.abs(d[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1]
  const s1 = nz(cross3(d, up)), s2 = cross3(s1, d)
  const off = (k: number): V3 => { const t = (2 * Math.PI * k) / 3; return [s1[0] * Math.cos(t) * r + s2[0] * Math.sin(t) * r, s1[1] * Math.cos(t) * r + s2[1] * Math.sin(t) * r, s1[2] * Math.cos(t) * r + s2[2] * Math.sin(t) * r] }
  for (let k = 0; k < 3; k++) {
    const o0 = off(k), o1 = off(k + 1), n0 = nz(o0), n1 = nz(o1)
    const A: V3 = [a[0] + o0[0], a[1] + o0[1], a[2] + o0[2]], B: V3 = [a[0] + o1[0], a[1] + o1[1], a[2] + o1[2]]
    const C: V3 = [b[0] + o1[0], b[1] + o1[1], b[2] + o1[2]], D: V3 = [b[0] + o0[0], b[1] + o0[1], b[2] + o0[2]]
    p.tri(A, B, C, undefined, undefined, undefined, [n0, n1, n1]); p.tri(A, C, D, undefined, undefined, undefined, [n0, n1, n0])
  }
}

/** aeroway=jet_bridge ways on the East hall, in this frame, building end first. */
const JET_BRIDGES: XY[][] = [[[150.2, -357.7], [183.4, -363.3], [193.9, -365.1], [215.9, -368.8]], [[183.4, -363.3], [184.1, -358.5], [186.5, -341.2]], [[150.7, -293.9], [179.6, -294.3], [190.0, -294.5], [195.4, -262.2]], [[179.6, -294.3], [180.0, -289.8], [182.4, -262.2]], [[151.3, -219.9], [179.5, -221.5], [189.7, -222.1], [194.6, -192.6]], [[179.5, -221.5], [179.9, -217.6], [182.5, -191.2]], [[151.8, -148.1], [179.3, -147.1], [190.0, -146.7], [192.7, -114.5]], [[179.3, -147.1], [179.4, -143.8], [180.5, -114.4]], [[152.3, -78.2], [176.5, -76.8], [188.4, -76.2], [196.7, -48.7]], [[176.5, -76.8], [177.9, -73.0], [187.5, -45.1]], [[152.9, -1.4], [179.0, -0.2], [191.1, 0.3], [200.7, 25.4]], [[179.0, -0.2], [180.5, 3.3], [191.0, 29.5]], [[153.5, 70.9], [175.6, 71.2], [187.1, 71.4], [204.1, 104.1]], [[175.6, 71.2], [177.7, 75.2], [192.5, 103.9]], [[154.0, 145.0], [178.2, 145.4], [189.4, 145.6], [198.1, 165.4]], [[178.2, 145.4], [179.3, 147.9], [188.2, 168.5]], [[154.6, 219.6], [176.7, 218.4], [189.5, 217.7], [199.6, 239.9]], [[176.7, 218.4], [177.9, 220.9], [191.0, 247.6]], [[155.4, 291.6], [180.3, 291.5], [188.8, 291.5], [198.5, 333.8]], [[180.3, 291.5], [180.4, 294.3], [181.9, 332.4]]]

/** Jet bridges: each leg a box (bridge floor z), rotundas on posts at the bends in the detail model. */
function jetBridges(p: Part, lines: XY[][], detail: boolean) {
  const W = 3.4, Hh = 3.4
  for (const l0 of lines) {
    // start at the facade, not the OSM edge (lines that start at a rotunda keep their start)
    const l = l0.map((q, i) => (i === 0 && q[0] < FACADE + 10 ? [Math.min(q[0], FACADE), q[1]] as XY : q))
    if (!detail) {
      // one bridge a stand: the fixed link and its main apron-drive leg
      if (l0[0][0] > FACADE + 10 || l.length < 3) continue
      beam(p, l[0], l[1], W, Z_JB, Z_JB + Hh, false)
      beam(p, l[1], l.at(-1)!, W, Z_JB, Z_JB + Hh, false)
      continue
    }
    for (let i = 0; i < l.length - 1; i++) {
      const a = l[i], b = l[i + 1]
      if (len2(a, b) < 1) continue
      // the fixed link is level; the apron-drive leg slopes down to the door
      beam(p, a, b, W, Z_JB, Z_JB + Hh, true)
      if (i > 0) {
        const L = len2(a, b), u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
        const c: XY = [b[0] - u[0] * 5, b[1] - u[1] * 5]
        leg(p, c[0], c[1], 0.8, 0.8, 0, Z_JB)
      }
    }
    for (let i = 1; i < l.length - 1; i++) {
      lathe(p, l[i][0], l[i][1], [[0.01, Z_JB - 0.3], [2.4, Z_JB - 0.3], [2.4, Z_JB + Hh + 0.3], [0.01, Z_JB + Hh + 0.3]], 10)
      leg(p, l[i][0], l[i][1], 1.0, 1.0, 0, Z_JB - 0.3)
    }
    // posts under the fixed link
    { const a = l[0], b = l[1]; for (const t of [0.35, 0.7]) leg(p, a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, 0.9, 0.9, 0, Z_JB) }
  }
}

export function build(detail: boolean) {
  const P: P6 = { fab: new Part(), eave: new Part(), white: new Part(), wall: new Part(), win: new Part(), metal: new Part() }
  // the eave tone starts at the second station (low) or halfway out (detail)
  const bands = detail ? [0, 0.05, 0.13, 0.27, 0.45, 1] : [0, 0.27, 1], split = detail ? 4 : 1
  // --- tents
  for (let m = 0; m < NM; m++) for (let j = 0; j < PER; j++) for (let i = 0; i < NX; i++)
    tent(P.fab, P.eave, xs[i] + BAY / 2, ym(m) + j * BAY + BAY / 2, detail ? 4 : 2, bands, split)
  // the steel rings, dark against the fabric: a drum and hood (detail), a square cap (low)
  for (let m = 0; m < NM; m++) for (let j = 0; j < PER; j++) for (let i = 0; i < NX; i++) {
    const cx = xs[i] + BAY / 2, cy = ym(m) + j * BAY + BAY / 2
    if (detail) lathe(P.metal, cx, cy, [[R0 + 0.3, RING - 0.6], [R0 + 0.3, RING + 0.9], [R0 - 0.4, RING + 1.5], [0, RING + 1.7]], 8, Math.PI / 8)
    else { const s = R0 + 0.4; P.metal.cap([[cx - s, cy - s, RING + 0.5], [cx + s, cy - s, RING + 0.5], [cx + s, cy + s, RING + 0.5], [cx - s, cy + s, RING + 0.5]], true) }
  }
  // --- pylons: singles inside each module
  for (let m = 0; m < NM; m++) for (let j = 1; j < PER; j++) for (let i = 1; i < NX; i++) {
    const x = xs[i], y = ym(m) + j * BAY
    if (detail) roundPylon(P.white, x, y, 1.3, 0.7, H)
    else post(P.white, x, y, 2.6, 1.4, 0, H, 3)
  }
  // ladders on the module edges across the hall (the hall's ends stand 10 m out)
  const bounds: [number, number][] = [[Y0 - GAP, Y0]]
  for (let m = 1; m < NM; m++) bounds.push([ym(m) - GAP, ym(m)])
  bounds.push([-Y0, -Y0 + GAP])
  for (const [ya, yb] of bounds) {
    for (let i = 1; i < NX; i++) ladder(P, [xs[i], ya], [xs[i], yb], detail)
    // corner towers on both long edges
    tower(P, -X0, ya, -X0 + OUT, yb, detail)
    tower(P, X0 - OUT, ya, X0, yb, detail)
  }
  // ladders on the long edges, outer leg 8 m out
  for (let m = 0; m < NM; m++) for (let j = 1; j < PER; j++) {
    const y = ym(m) + j * BAY
    ladder(P, [-X0, y], [-X0 + OUT, y], detail)
    ladder(P, [X0, y], [X0 - OUT, y], detail)
  }
  // cables from each pylon top to the rings of the tents round it (detail)
  if (detail) for (let m = 0; m < NM; m++) for (let j = 0; j < PER; j++) for (let i = 0; i < NX; i++) {
    const cx = xs[i] + BAY / 2, cy = ym(m) + j * BAY + BAY / 2
    for (const [dx, dy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      const top: V3 = [cx + dx * BAY / 2, cy + dy * BAY / 2, H - 1.2]
      const d = Math.hypot(dx, dy), ring: V3 = [cx + (dx / d) * (R0 + 0.3), cy + (dy / d) * (R0 + 0.3), RING + 0.6]
      cable(P.white, top, ring, 0.22)
    }
  }
  // --- the enclosed building along the airside, one per module
  for (let m = 0; m < NM; m++) {
    const y0 = ym(m) + 4, y1 = ym(m) + MOD - 4, x1 = FACADE, x0 = FACADE - BLD_D
    const r: XY[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
    walls(P.wall, r, 0, BLD_H); cap(P.wall, r, BLD_H)
    if (!detail) {
      // the airside face's upper (departures) floor band
      panelRow(P.win, r[1], r[2], 6.2, 9.4, { bay: 12, gap: 1.6, end: 2.5 })
      continue
    }
    for (let k = 0; k < 4; k++) {
      const a = r[k], b = r[(k + 1) % 4]
      // upper (departures) floor band and the ground floor band
      panelRow(P.win, a, b, 6.2, 9.4, { bay: 7, gap: 1.6, end: 2.5 })
      panelRow(P.win, a, b, 1.2, 3.8, { bay: 7, gap: 1.6, end: 2.5 })
    }
    // stair and service blocks standing out on the airside face, one by each stand
    for (const yc of [ym(m) + MOD * 0.25, ym(m) + MOD * 0.75]) {
      const s: XY[] = [[x1, yc - 4], [x1 + 2.5, yc - 4], [x1 + 2.5, yc + 4], [x1, yc + 4]]
      walls(P.wall, s, 0, BLD_H + 1); cap(P.wall, s, BLD_H + 1)
    }
  }
  // --- jet bridges
  jetBridges(P.metal, JET_BRIDGES, detail)
  // night: the fabric lit warm from below, strongest at the eaves
  const lit = (p: V3) => Math.max(0.25, Math.min(0.85, 0.85 - (p[2] - HC) * 0.045))
  const out: Array<{ part: Part; material: MaterialSpec }> = [
    { part: P.fab, material: { ...finish('hajj-fabric', 0xf8f5ec, 0.8), doubleSided: true, floodlight: lit } },
    { part: P.eave, material: { ...finish('hajj-fabric-eave', 0xe3d9c5, 0.8), doubleSided: true, floodlight: lit } },
    { part: P.white, material: { ...finish('hajj-pylon', 0xfdfcf9), floodlight: (p) => (p[2] < 20 ? 0.5 : 0.15) } },
    { part: P.wall, material: finish('hajj-wall', 0xe2d3b8) },
    { part: P.win, material: PALETTE.window },
    { part: P.metal, material: finish('hajj-steel', 0x8f969c, 0.6) },
  ]
  return out
}

if (import.meta.main) {
  const o = { bearing: BEARING, height: H }
  await writeModel('jeddah-hajj-terminal.glb', 'Hajj Terminal', build(false), { ...o, maxTris: 8000, maxBytes: 250_000 })
  await writeModel('jeddah-hajj-terminal.detail.glb', 'Hajj Terminal', build(true), { ...o, maxTris: 40_000, maxBytes: 1536 * 1024 })
}
