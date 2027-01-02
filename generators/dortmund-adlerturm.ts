/**
 * Adlerturm, Dortmund: the 1992 rebuilding of a tower of the medieval city wall, a children's museum.
 *   bun generators/dortmund-adlerturm.ts  ->  models/dortmund-adlerturm.glb, models/dortmund-adlerturm.detail.glb
 *
 * Frame: x east, y north of a frame turned to bearing 333.5 (y points from the street front to the town side, true
 * NNW), metres, origin at 7.46937, 51.51036. y = 0 of the GLB is 92.9 m a.s.l., the floor of the sunken path round the
 * medieval foundations (the map's terrain shows both that trench and the mound behind the tower).
 *
 * What it is: a D-shaped tower, round to the street and flat to the town, that hangs on a concrete ring over an open
 * slot, clear of the excavated foundation; two pieces of rebuilt town wall left and right on the same ring; on the town
 * side a platform on a planted mound with the entrance, the walkway behind the west wall, a flight of steps, and the
 * replica of a medieval treadwheel crane.
 *
 * Sources
 *  - OpenStreetMap way/47070853 (tower with its platform), city_wall ways 47070854 and 104366422, steps 370998202,
 *    crane node 3746518025. ODbL.
 *  - DOM/DGM/DOP/LoD2 Nordrhein-Westfalen, Geobasis NRW, dl-de/zero-2-0,
 *    https://www.opengeodata.nrw.de/produkte/geobasis/
 *  - Photos (all https://commons.wikimedia.org/wiki/File:<title>):
 *    Adlerturm_Dortmund_(1).jpg, _(2).jpg, _(3).jpg — Joehawkins, 2016, CC BY-SA 4.0
 *    Adlerturm_Dortmund_historische_Fundamente.jpg — Tbachner, 2008, CC BY-SA 3.0
 *    Adlerturm_Dortmund,_28.1.14_-_panoramio.jpg and ..._(1).jpg — Sebastian "sebrem" B., CC BY-SA 3.0
 *    Adlerturm_Dortmund.jpg — TijsB, 2012, CC BY-SA 2.0
 *    Denkmalnummer_B_0002_Dortmund_-_Dortmunder_Stadtbefestigung_-_Wachttürme_-_Adlerturm.jpg — PfauM, 2018, CC BY-SA 4.0
 *    DO-Mittelalterlicher_Laufradkran-Museum_Adlerturm.jpg — Dat doris, 2017, CC BY-SA 4.0
 *    NRW,_Dortmund_-_Adlerturm_01.jpg to _04.jpg — Alexander Ostrovsky, 2009, CC BY-SA 3.0
 *  - Panoramax picture d40f3094-176d-46ba-9a1f-276665f224ea (east side, October 2025), nordmann, CC BY-SA 4.0
 *  - Look-only: none used.
 *
 * Measured (DOM, DOP, OSM): plan and radius, eaves 20.1 m, tops of the walls 10.6 m, platform 7.9 m, outline of the
 * roof and its hips, tip with the eagle 34.2 m (OSM says 30 m, which fits the height over the street).
 * From photos: roof tip 32.6 m, string courses, windows and their rows, dormers, back windows, door, openings in the
 * west wall, skirt and slot, eagle, crane (its place from the DOM).
 * Estimated: height of foundation and slot (one photo, no scale), that the east wall runs plainly down,
 * where the slot ends (hidden by the map's ground), the windows of the hidden bays (the visible pattern carried round), the door in the east face (a blurred photo).
 * Raised for the map's terrain, whose mound is wider than the real one: the platform by 0.1 m, the steps (drawn 11 m
 * long instead of 7) and the east door (4.35 m; really at the street, about 2.8 m).
 * Placement: elevation 0.5. The map sinks every model 0.3 m, which put the platform before the entrance level with
 * the mound's terrain (7.8 m), so the ground cut through it; raised, the platform clears it by about 0.4 m.
 * Left out: the trench's street balustrade and the free-standing wall remains further west (not part of the building).
 * No night photo was found: only the windows and the door glow.
 */
import { Part, type V3, type MaterialSpec } from './mesh'
import { PALETTE, finish } from './palette'
import { Pen, strokes } from './lettering'
import { arch, box, dormer, edgeFace, faceAt, facing, at, plane, relief, rect, rim, saveModel, shift, strip, type Cut, type Face, type Kit, type XY } from './dortmund-reinoldikirche'
import { bar, block, railing } from './dortmund-opernhaus'

const C: XY = [-2.5, -1.9] // axis of the round front and the roof
const R = 6.45, CH = 2.6 // wall radius; the flat back lies CH behind the axis
const RB = 6.62 // radius at the foot
const Z0 = 2.75, S1 = 11.2, S2 = 16.5, ZC = 19.2, ZE = 19.8, ZK = 21.4, ZT = 32.6
const PLAT = 8.0, WTOP = 10.6 // platform, town walls
const YS = -0.2, YN = 0.5 // faces of the town walls
const XW = -19.7, XE = 10.4
const rad = (d: number) => (d * Math.PI) / 180
const pol = (r: number, a: number, z: number): V3 => [C[0] + r * Math.cos(rad(a)), C[1] + r * Math.sin(rad(a)), z]
/** Angle of the back corner on radius r with the back at c. */
const corner = (r: number, c = CH) => (Math.asin(c / r) * 180) / Math.PI

type Ring = { r: number; z: number; c?: number }
/** The round front between levels, smooth, from back corner to back corner; `ends` closes the profile there. */
function shell(m: Part, prof: Ring[], n: number, ends = false) {
  const A = (p: Ring, i: number) => { const a = corner(p.r, p.c); return 180 - a + ((180 + 2 * a) * i) / n }
  for (let k = 0; k + 1 < prof.length; k++) {
    const p = prof[k], q = prof[k + 1], l = Math.hypot(q.z - p.z, q.r - p.r), h = (q.z - p.z) / l, v = (p.r - q.r) / l
    for (let i = 0; i < n; i++) {
      const a = pol(p.r, A(p, i), p.z), b = pol(p.r, A(p, i + 1), p.z), c = pol(q.r, A(q, i + 1), q.z), d = pol(q.r, A(q, i), q.z)
      const N = (t: number): V3 => [h * Math.cos(rad(t)), h * Math.sin(rad(t)), v]
      const o = [0, 0], n0 = N(A(p, i)), n1 = N(A(p, i + 1))
      m.tri(a, b, c, o, o, o, [n0, n1, n1]); m.tri(a, c, d, o, o, o, [n0, n1, n0])
    }
  }
  if (ends) for (const s of [0, n]) facing(m, prof.map((p: Ring) => pol(p.r, A(p, s), p.z)), [C[0] + (s ? 9 : -9), 90, prof[0].z])
}
/** The hips of the roof, twelve or so facets to the circle, and the two back corners. */
const HIPS = [-93.3, -66.7, -40, -13.3, 13.3, 40, 66.7, 93.3]
const facets = (r: number, c: number, z: number): V3[] => { const a = corner(r, c); return [180 - a, ...HIPS.map((h: number) => 270 + h), 360 + a].map((t: number) => pol(r, t, z)) }
const sector = (deg: number, r: number): Face => { const p = pol(r, 270 + deg, 0); return faceAt(p[0], p[1], 270 + deg) }
/** A polygon standing on a face, front, back and rim. */
function plate(m: Part, f: Face, p: XY[], d0: number, d1: number) {
  plane(m, f, p, d1); rim(m, f, p, d0, d1)
  const q = shift(f, 0, d0), g: Face = { x: q.x, y: q.y, nx: -f.nx, ny: -f.ny }
  plane(m, g, [...p].reverse().map(([u, z]: XY): XY => [-u, z]), 0)
}

export function build(D: boolean) {
  const wall = new Part(), stone = new Part(), slate = new Part(), win = new Part(), dark = new Part(), door = new Part()
  const n = D ? 48 : 28

  // ---- foundation, slot and skirt; they end inside the town walls
  const foot = (p: XY[], c: number) => p.map(([q, z]: XY): Ring => ({ r: q, z, c }))
  shell(stone, foot(D ? [[6.95, 0], [6.95, 0.4], [6.8, 0.48], [6.8, 0.8], [6.65, 0.88], [6.65, 1.6], [5.9, 1.6]] : [[6.8, 0], [6.65, 1.6], [5.9, 1.6]], 0.6), n)
  shell(dark, foot([[5.95, 1.5], [5.95, 2.45]], 0.6), n)
  shell(stone, foot([[5.9, 2.38], [7.0, 2.38], [7.0, 2.5], [RB - 0.02, Z0 + 0.03]], 1.9), n)
  // the slot closes where the map's ground rises over it
  for (const s of [-1, 1]) block(stone, C[0] + (s < 0 ? -6.75 : 5.6), C[0] + (s < 0 ? -5.6 : 6.75), C[1] + 0.5, YS + 0.1, 0, 2.42, 'b')
  // ---- the round wall, its string courses and the cornice
  shell(wall, [{ r: RB, z: Z0 }, { r: R, z: S1 }, { r: R, z: ZC + 0.1 }], n)
  const course = (p: XY[]) => p.map(([q, z]: XY): Ring => ({ r: R + q, z, c: CH + 0.08 })) // the ends stand proud of the back
  for (const z of [S1, S2]) shell(stone, course(D ? [[-0.05, z - 0.24], [0.16, z - 0.14], [0.24, z - 0.02], [0.24, z + 0.1], [-0.05, z + 0.26]] : [[-0.05, z - 0.26], [0.25, z - 0.12], [0.25, z + 0.1], [-0.05, z + 0.26]]), n, true)
  const cor: Ring[] = [{ r: R - 0.02, z: ZC, c: CH - 0.02 }, { r: R + 0.12, z: ZC + 0.04, c: CH + 0.12 }, { r: R + 0.12, z: ZC + 0.2, c: CH + 0.12 }, { r: R + 0.3, z: ZC + 0.38, c: CH + 0.25 }, { r: R + 0.3, z: ZE - 0.04, c: CH + 0.25 }]
  shell(stone, cor, n)
  for (let k = 0; k + 1 < cor.length; k++) {
    const e = (p: Ring, s: number): V3 => [C[0] + s * Math.sqrt(p.r ** 2 - p.c! ** 2), C[1] + p.c!, p.z]
    facing(stone, [e(cor[k], 1), e(cor[k], -1), e(cor[k + 1], -1), e(cor[k + 1], 1)], [C[0], 99, k === 0 ? -400 : 10])
  }
  // ---- the flat back with its lancets and the door
  const hx = (r: number) => Math.sqrt(r * r - CH * CH), B = faceAt(C[0], C[1] + CH, 90) // u runs to the west
  const lancet = (u: number, z0: number, z1: number, hw = 0.33): Cut => ({ p: arch(u, hw + 0.24, z0 - 0.22, z1 - 0.75, z1 + 0.26, D ? 4 : 3), d: 0.1, m: stone, side: stone, in: [{ p: arch(u, hw, z0, z1 - 0.55, z1, D ? 4 : 3), d: D ? -0.22 : -0.02, m: win, side: stone }] })
  const DU = 0.1
  const cuts: Cut[] = [lancet(-2, 17.6, 18.85), lancet(2, 17.6, 18.85), lancet(-2, 11.6, 12.95), lancet(2, 11.6, 12.95),
    { p: arch(DU, 1.0, PLAT, PLAT + 1.35, PLAT + 2.75, D ? 6 : 4), d: 0.12, m: stone, side: stone, in: [{ p: arch(DU, 0.72, PLAT, PLAT + 1.3, PLAT + 2.4, D ? 6 : 4), d: -0.12, m: door, side: stone }] }]
  // frames stand proud: their rim faces outwards
  const lvl = (z: number) => hx(z >= S1 ? R : RB + ((R - RB) * (z - Z0)) / (S1 - Z0))
  plane(wall, B, [[-lvl(PLAT), PLAT], [lvl(PLAT), PLAT], [lvl(S1), S1], [lvl(ZC), ZC + 0.1], [-lvl(ZC), ZC + 0.1], [-lvl(S1), S1]], 0, cuts.map((c: Cut) => c.p))
  plane(wall, B, [[-lvl(Z0), 0], [lvl(Z0), 0], [lvl(PLAT), PLAT], [-lvl(PLAT), PLAT]], 0)
  for (const c of cuts) { rim(stone, B, c.p, 0, c.d); relief(stone, B, c.p, c.d, c.in ?? []) }
  if (D) {
    // the door's blue lattice, the two lanterns, tie anchors, the name
    for (const u of [-0.36, 0, 0.36]) box(door, B, DU + u - 0.05, DU + u + 0.05, PLAT + 0.02, PLAT + (u ? 1.85 : 2.2), -0.12, -0.03)
    for (const z of [0.9, 1.5]) box(door, B, DU - 0.7, DU + 0.7, PLAT + z, PLAT + z + 0.1, -0.12, -0.01)
    for (const u of [-3.6, 3.4]) { box(dark, B, u - 0.06, u + 0.06, 10.15, 10.7, 0, 0.12); block(dark, C[0] - u - 0.18, C[0] - u + 0.18, C[1] + CH + 0.12, C[1] + CH + 0.5, 9.95, 10.45) }
    for (const [u, z] of [[-4.6, 16.4], [-1, 16.4], [2.6, 16.4], [-3.8, 14], [0.4, 14], [4.2, 14]]) box(dark, B, u - 0.09, u + 0.09, z - 0.09, z + 0.09, 0, 0.08)
    const g: Record<string, [number, XY[][]]> = {
      A: [0.7, [[[0, 0], [0.35, 1], [0.7, 0]], [[0.13, 0.32], [0.57, 0.32]]]], D: [0.6, [[[0, 0], [0, 1], [0.3, 1], [0.6, 0.65], [0.6, 0.35], [0.3, 0], [0, 0]]]], L: [0.5, [[[0, 1], [0, 0], [0.5, 0]]]],
      E: [0.5, [[[0.5, 1], [0, 1], [0, 0], [0.5, 0]], [[0, 0.5], [0.42, 0.5]]]], R: [0.55, [[[0, 0], [0, 1], [0.4, 1], [0.55, 0.75], [0.4, 0.5], [0, 0.5]], [[0.25, 0.5], [0.55, 0]]]], T: [0.6, [[[0, 1], [0.6, 1]], [[0.3, 1], [0.3, 0]]]],
      U: [0.6, [[[0, 1], [0, 0.25], [0.2, 0], [0.4, 0], [0.6, 0.25], [0.6, 1]]]], M: [0.7, [[[0, 0], [0, 1], [0.35, 0.35], [0.7, 1], [0.7, 0]]]],
    }
    const pen = new Pen(); let x = 0
    for (const c of 'ADLERTURM') { for (const l of g[c][1]) l.forEach(([u, v]: XY, i: number) => (i ? pen.lineTo([x + u, v]) : pen.moveTo([x + u, v]))); x += g[c][0] + 0.28 }
    strokes(dark, pen.paths, { width: 0.09, depth: 0.09, place: (u: number, v: number, w: number): V3 => at(B, -2.4 + (u * 2.9) / x, 10.98 + v * 0.42, w) })
  }
  // ---- slit windows of the round front: five rows, set in turn
  const rows: [number[], number, number, number][] = [[[-76, -38, 0, 38, 76], 17.6, 19.0, 0.5], [[-76, 0, 76], 14.85, 16.2, 0.38], [[-38, 38], 11.6, 13.2, 0.38], [[-76, 0, 76], 8.45, 10.1, 0.38], [[-38, 38], 5.0, 6.75, 0.38]]
  for (const [as, z0, z1, w] of rows) for (const a of as) {
    if (a === 76 && z0 < 10 && z0 > 8 && !D) continue
    const f = sector(a, R + 0.02 + (z0 < S1 ? ((RB - R) * (S1 - z0)) / (S1 - Z0) : 0)), hw = 0.64, s = w / 2, v0 = z0 + (z1 - z0) * 0.14, v1 = z1 - (z1 - z0) * 0.14
    const p = rect(-hw, hw, z0, z1), q = rect(-s, s, v0, v1)
    plane(stone, f, p, 0.09, [q]); rim(stone, f, p, -0.12, 0.09); rim(stone, f, q, 0.03, 0.09, true); plane(win, f, q, 0.03)
  }
  // ---- roof: a flared skirt, twelve-sided cone, straight at the back
  const e0 = facets(7.2, 3.25, ZE - 0.02), e1 = facets(7.2, 3.25, ZE + 0.16), k0 = facets(5.8, 2.92, ZK), so = facets(6.55, 2.7, ZE - 0.02)
  slate.loft([e0, e1, k0])
  k0.forEach((a: V3, i: number) => slate.tri(a, k0[(i + 1) % k0.length], [C[0], C[1], ZT]))
  e0.forEach((a: V3, i: number) => { const j = (i + 1) % e0.length; slate.quad(a, so[i], so[j], e0[j]) })
  if (D) for (const h of HIPS) bar(slate, pol(5.79, 270 + h, ZK + 0.02), [C[0], C[1], ZT - 0.1], 0.13) // hip rolls
  const K: Kit = { D, wall, trace: stone, win, dark: win, roof: slate }
  for (const a of [-80, 0, 80]) dormer(K, sector(a, 5.72), 0, ZK + 0.35, 1.6, 1.3, 1.75)
  // the hatch low on the back slope
  {
    const b: V3 = [0, C[1] + 2.92, ZK], up: V3 = [0, -2.92, ZT - ZK], l = Math.hypot(up[1], up[2]), U: V3 = [0, up[1] / l, up[2] / l], N: V3 = [0, U[2], -U[1]]
    const P = (x: number, v: number, d: number): V3 => [x, b[1] + U[1] * v + N[1] * d, b[2] + U[2] * v + N[2] * d]
    const x0 = -0.45, x1 = 0.45, v0 = 0.25, v1 = 1.55, q = (d: number, g: number) => [P(x0 + g, v0 + g, d), P(x1 - g, v0 + g, d), P(x1 - g, v1 - g, d), P(x0 + g, v1 - g, d)]
    const o = q(-0.05, 0), t = q(0.16, 0), far: V3 = [0, 99, 60]
    facing(slate, t, far); facing(win, q(0.23, 0.13), far)
    o.forEach((a: V3, i: number) => { const j = (i + 1) % 4, m = [0, 1, 2].map((k: number) => (a[k] + o[j][k]) - (o[0][k] + o[2][k]) / 2) as V3; facing(slate, [a, o[j], t[j], t[i]], [m[0] * 9 - 8 * (x0 + x1) / 2, m[1] * 9 - 8 * (o[0][1] + o[2][1]) / 2, m[2] * 9 - 8 * (o[0][2] + o[2][2]) / 2]) })
    const u = q(0.16, 0.13), w = q(0.23, 0.13), cy = (w[0][1] + w[2][1]) / 2, cz = (w[0][2] + w[2][2]) / 2
    u.forEach((a: V3, i: number) => { const j = (i + 1) % 4; facing(win, [a, u[j], w[j], w[i]], [((a[0] + u[j][0]) / 2) * 9, cy + ((a[1] + u[j][1]) / 2 - cy) * 9, cz + ((a[2] + u[j][2]) / 2 - cz) * 9]) })
  }
  // ---- the eagle on its ball, facing the street
  {
    const lathe = (cx: number, cy: number, prof: XY[], s = 8) => { const r = prof.map(([z, q]: XY) => Array.from({ length: s }, (_: unknown, i: number): V3 => [cx + q * Math.cos((2 * Math.PI * i) / s), cy + q * Math.sin((2 * Math.PI * i) / s), z])); dark.loft(r); dark.cap(r[r.length - 1], true); dark.cap(r[0], false) }
    lathe(C[0], C[1], [[ZT - 0.7, 0.34], [ZT - 0.1, 0.13], [ZT, 0.13], [ZT + 0.08, 0.24], [ZT + 0.24, 0.3], [ZT + 0.4, 0.22], [ZT + 0.46, 0.12]])
    for (const s of [-1, 1]) bar(dark, [C[0] + s * 0.13, C[1], ZT + 0.38], [C[0] + s * 0.15, C[1], ZT + 0.72], 0.13)
    lathe(C[0], C[1], [[ZT + 0.62, 0.14], [ZT + 0.8, 0.25], [ZT + 1.05, 0.28], [ZT + 1.25, 0.2], [ZT + 1.38, 0.13], [ZT + 1.46, 0.16], [ZT + 1.6, 0.1]])
    bar(dark, [C[0], C[1] - 0.05, ZT + 1.48], [C[0] + 0.26, C[1] - 0.14, ZT + 1.42], 0.1)
    const F = faceAt(C[0], C[1] + 0.02, 270)
    for (const s of [-1, 1]) {
      const w: XY[] = [[0.1, 0.85], [0.42, 0.72], [0.45, 0.88], [0.68, 0.8], [0.7, 0.98], [0.9, 0.96], [0.86, 1.14], [1.02, 1.22], [0.88, 1.36], [0.9, 1.52], [0.62, 1.5], [0.34, 1.28], [0.1, 1.24]]
      const p = w.map(([u, z]: XY): XY => [s * u, ZT + z])
      plate(dark, F, s > 0 ? p : [...p].reverse(), -0.07, 0.07)
    }
    plate(dark, F, [[-0.12, ZT + 0.45], [0.12, ZT + 0.45], [0.16, ZT + 0.85], [-0.16, ZT + 0.85]], -0.3, -0.16)
  }

  // ---- the two pieces of town wall
  for (const [x0, x1] of [[XW, C[0] - 5.4], [C[0] + 5.4, XE]] as XY[]) {
    const west = x0 < -9, f = edgeFace([x0, YS], [x1, YS]), L = f.half, u = (x: number) => x - (x0 + x1) / 2
    const slits: XY[][] = west ? [-16.1, -17.6].map((x: number) => rect(u(x) - 0.18, u(x) + 0.18, PLAT + 0.35, WTOP - 0.75)) : []
    const top = WTOP - 0.25, foot = west ? Z0 : 0
    plane(wall, f, rect(-L, L, foot, top), 0, slits)
    const N = edgeFace([x1, YN], [x0, YN])
    const wide: XY[][] = west ? [-16.1, -17.6].map((x: number) => rect(-u(x) - 0.45, -u(x) + 0.45, PLAT + 0.25, WTOP - 0.7)) : []
    plane(wall, N, rect(-L, L, PLAT - 0.6, top), 0, wide)
    slits.forEach((s: XY[], i: number) => { // splayed jambs
      const w = wide[i], a = s.map(([p, z]: XY) => at(f, p, z)), b = [w[1], w[0], w[3], w[2]].map(([p, z]: XY) => at(N, p, z))
      const c: V3 = [(a[0][0] + a[1][0]) / 2, (YS + YN) / 2, (a[0][2] + a[2][2]) / 2]
      for (let k = 0; k < 4; k++) facing(stone, [a[k], a[(k + 1) % 4], b[(k + 1) % 4], b[k]], c)
    })
    // coping, foundation, slot, skirt
    block(stone, x0 - 0.05, x1, YS - 0.14, YN + 0.14, top, WTOP - 0.06)
    if (!west) continue // no photo shows the foot of the east wall: it runs plainly down
    const a = u(-16.4), b = u(-10) // likewise: foundation and slot in the open middle, solid at both ends
    box(stone, f, a - 0.1, b + 0.1, 0, 1.6, -0.6, 0.28, 'blr'); box(dark, f, a - 0.1, b + 0.1, 1.5, 2.45, -0.6, -0.22, 'tblr')
    box(stone, f, -L + 0.02, a, 0, 2.42, -0.6, 0.3, 'bt'); box(stone, f, b, L, 0, 2.42, -0.6, 0.3, 'bt')
    box(stone, f, -L, L, 2.38, 2.52, -0.6, 0.38, 'r')
    facing(stone, [at(f, -L, 2.52, 0.38), at(f, L, 2.52, 0.38), at(f, L, Z0 + 0.05, -0.02), at(f, -L, Z0 + 0.05, -0.02)], [x0, -99, 99])
    facing(stone, [at(f, -L, 2.52, 0.38), at(f, -L, 2.52, -0.02), at(f, -L, Z0 + 0.05, -0.02)], [-99, 0, 2])
  }
  // the ends: the wall's cut section in rubble with dressed quoins
  block(stone, XW - 0.22, XW + 0.55, YS - 0.1, YN + 0.1, 0, WTOP - 0.2, 'b')
  block(stone, XW - 0.22, XW + 0.55, YN + 0.05, 2.3, 0, PLAT + 0.02, 'b')
  block(stone, XE - 0.5, XE + 0.12, YS - 0.1, YN + 0.1, 0, WTOP - 0.2, 'b')
  if (D) for (let z = 3.2, i = 0; z < WTOP - 0.9; z += 0.62, i++) {
    const w = i % 2 ? 0.95 : 0.62
    block(stone, XW - 0.3, XW - 0.22 + w, YS - 0.18, YS + 0.1, z, z + 0.56); block(stone, XE + 0.2 - w, XE + 0.2, YS - 0.18, YS + 0.1, z, z + 0.56)
    if (z > PLAT) block(stone, XW - 0.3, XW - 0.22 + w, YN - 0.1, YN + 0.18, z, z + 0.56)
    else if (z < PLAT - 1.2) block(stone, XW - 0.3, XW - 0.22 + w, 2.1, 2.38, z, z + 0.56)
  }
  // ---- walkway behind the west wall, platform before the door, steps
  const PX = -9.2, PY = 5.6
  block(wall, XW + 0.1, PX + 0.3, YN - 0.1, 2.15, 0, PLAT - 0.55, 'btf')
  block(stone, XW + 0.1, PX + 0.3, YN - 0.1, 2.32, PLAT - 0.55, PLAT, 'f')
  block(stone, PX, XE, YN - 0.1, PY, 0, PLAT, 'bf')
  {
    const X0 = -20, H0 = 3.4, k = D ? 24 : 10, y0 = 3.3, y1 = 5.35, dx = (PX - X0) / k, dz = (PLAT - H0) / k
    for (let i = 0; i < k; i++) block(stone, X0 + i * dx, i === k - 1 ? PX + 0.05 : X0 + (i + 1) * dx, y0, y1, i ? H0 + i * dz - 0.02 : 0, H0 + (i + 1) * dz - (i === k - 1 ? 0.06 : 0), i === k - 1 ? 'b' : 'br')
    for (const y of [y0 - 0.12, y1 + 0.12]) { // cheeks
      const F = faceAt((X0 + PX) / 2, y, 270), hl = (PX - X0) / 2
      plate(stone, F, [[-hl - 0.1, 0], [hl, 0], [hl, PLAT + 0.12], [-hl - 0.1, H0 + 0.12]], -0.14, 0.14)
      if (D) {
        const n0 = 7, p = (t: number, h: number): V3 => [X0 + (PX - X0) * t, y, H0 + (PLAT - H0) * t + h]
        bar(dark, p(0, 1.05), p(1, 1.05), 0.09); for (let i = 0; i <= n0; i++) bar(dark, p(i / n0, 0.1), p(i / n0, 1.03), 0.08, false)
      }
    }
  }
  if (D) {
    const rails: XY[][] = [[[XW + 0.3, 2.2], [PX, 2.2], [PX, 3.05]], [[PX, PY - 0.12], [XE - 0.12, PY - 0.12], [XE - 0.12, YN + 0.3]]]
    for (const r of rails) {
      railing(dark, r, PLAT, 1.05, 1.15, 1)
      for (let i = 0; i + 1 < r.length; i++) { // balusters
        const l = Math.hypot(r[i + 1][0] - r[i][0], r[i + 1][1] - r[i][1]), c = Math.round(l / 0.38)
        for (let j = 1; j < c; j++) { const t = j / c, x = r[i][0] + (r[i + 1][0] - r[i][0]) * t, y = r[i][1] + (r[i + 1][1] - r[i][1]) * t; bar(dark, [x, y, PLAT + 0.12], [x, y, PLAT + 1.0], 0.04) }
      }
    }
  } else for (const [a, b] of [[[XW + 0.3, 2.2], [PX, 2.2]], [[PX, PY - 0.12], [XE - 0.12, PY - 0.12]], [[XE - 0.12, PY - 0.12], [XE - 0.12, YN + 0.3]]] as [XY, XY][]) {
    bar(dark, [...a, PLAT + 1.02], [...b, PLAT + 1.02], 0.12); const m = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 3)
    for (let j = 0; j <= m; j++) bar(dark, [a[0] + ((b[0] - a[0]) * j) / m, a[1] + ((b[1] - a[1]) * j) / m, PLAT - 0.05], [a[0] + ((b[0] - a[0]) * j) / m, a[1] + ((b[1] - a[1]) * j) / m, PLAT + 1.0], 0.1)
  }
  { // the door in the platform's east face
    const f = faceAt(XE, 3.9, 0), p = rect(-0.75, 0.75, 4.35, 6.75)
    plane(dark, f, p, 0.07); rim(dark, f, p, 0, 0.07)
    strip(stone, f, [[-0.88, 4.35], [-0.88, 6.88], [0.88, 6.88], [0.88, 4.35]].reverse() as XY[], 0.26, 0, 0.14, false, true)
  }
  // ---- the treadwheel crane
  {
    const p: XY = [7, 3.7], e: XY = [0.82, 0.57], a: XY = [0.57, -0.82] // boom direction, axle direction
    const P = (s: number, t: number, z: number): V3 => [p[0] + e[0] * s + a[0] * t, p[1] + e[1] * s + a[1] * t, PLAT + z]
    bar(stone, P(0, 0, -0.02), P(0, 0, 4.7), 0.42)
    bar(stone, P(-2.0, 0, 3.1), P(3.3, 0, 5.4), 0.3); bar(stone, P(0.1, 0, 1.5), P(2.3, 0, 4.85), 0.2)
    if (D) { bar(dark, P(3.15, 0, 5.3), P(3.15, 0, 3.3), 0.06); bar(dark, P(3.15, 0, 3.35), P(3.15, 0, 3.0), 0.18) }
    bar(stone, P(0, 0.1, 1.75), P(0, 1.7, 1.75), 0.26)
    const m = D ? 20 : 12, ro = 1.6, ri = 1.47, t0 = 0.55, t1 = 1.5
    const q = (r: number, i: number, t: number) => P(r * Math.cos((2 * Math.PI * i) / m), t, 1.75 + r * Math.sin((2 * Math.PI * i) / m))
    const c = P(0, 1, 1.75)
    for (let i = 0; i < m; i++) {
      const mo = q(9, i + 0.5, 1)
      facing(stone, [q(ro, i, t0), q(ro, i + 1, t0), q(ro, i + 1, t1), q(ro, i, t1)], mo)
      facing(stone, [q(ri, i, t0), q(ri, i + 1, t0), q(ri, i + 1, t1), q(ri, i, t1)], c)
      facing(stone, [q(ro, i, t0), q(ro, i + 1, t0), q(ri, i + 1, t0), q(ri, i, t0)], P(0, -9, 1.75)); facing(stone, [q(ro, i, t1), q(ro, i + 1, t1), q(ri, i + 1, t1), q(ri, i, t1)], P(0, 9, 1.75))
    }
    for (const t of D ? [0.68, 1.37] : [1.0]) for (let i = 0; i < (D ? 4 : 2); i++) bar(stone, q(ri + 0.05, (i * m) / (D ? 8 : 4) + 0.5, t), q(ri + 0.05, (i * m) / (D ? 8 : 4) + 0.5 + m / 2, t), 0.14)
  }
  return [[wall, finish('adlerturm-render', 0xf1eadc)], [stone, finish('adlerturm-sandstone', 0xb3a38b)], [slate, finish('adlerturm-slate', 0x83827f)], [win, PALETTE.window], [dark, finish('adlerturm-iron', 0x50545a)], [door, { name: 'entrance', color: 0x5d83b0 }]] as [Part, MaterialSpec][]
}

if (import.meta.main) for (const D of [false, true]) saveModel(`dortmund-adlerturm${D ? '.detail' : ''}`, 'dortmund-adlerturm', build(D))
