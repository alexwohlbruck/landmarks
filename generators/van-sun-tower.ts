/**
 * Sun Tower (World Building), 100 West Pender Street, Vancouver (1912;
 * William Tuff Whiteway) — procedural, CC0-1.0.
 * bun generators/van-sun-tower.ts
 *
 * The 17-storey hexagonal tower rising from the eight-storey block on its
 * wedge-shaped corner lot at Pender and Beatty; the tower's heavy cornice
 * and its copper-green mansard dome, bell-shaped on the hexagon, with a row
 * of dormers and a row of oculi, topped by an open hexagonal lantern with
 * its own small dome; the block's arcaded top storey and cornice.
 *
 * Frame: x east, y north, z up, metres (bearing 0). Origin at the area
 * centroid of the OSM outline; z = 0 the lowest ground, at the block's
 * south-east corner (Mapterhorn: the ground rises about 4 m to the
 * north-west across the lot).
 *
 * Evidence
 *  - OSM: way/299782896 (building=commercial, "Sun Tower", 17 levels) with
 *    parts way/360621717 (the block, 32 m, 8 levels), way/360621719 (the
 *    tower, a regular hexagon with 9.2 m sides, 74 m, dome roof 16 m) and
 *    way/360621720 (the lantern, 76 m).
 *  - Heights: City of Vancouver building footprints 2009 (City 2009 lidar;
 *    Contains information licensed under the Open Government Licence –
 *    Vancouver), building 144850: the tower's top 67.3 m over a base of 8.0
 *    (top elevation 75.3). With the OSM parts: the block 32 m, the tower's
 *    cornice 58, the dome to 70.3, the lantern to 76.9 (the OSM lantern part's 76 m with its finial; the
 *    lidar's 75.3 misses the slim finial). MEASURED/OSM;
 *    the dome's profile and the cornice's height ESTIMATED from photos 1–3.
 *  - Photos (Wikimedia Commons, EVIDENCE):
 *    1. "Vancouver Sun Tower.jpg", Zhatt, public domain: the tower and block
 *       from Beatty Street.
 *    2. "Top of Sun Tower Vancouver.jpg", Darren Kirby, CC BY-SA 3.0: the
 *       dome, its dormers and oculi, the lantern; three faces of the hexagon.
 *    3. "Sun Tower.jpg", Jonathanfv, CC BY 3.0: the tower's faces, windows,
 *       cornice and dome.
 *    4. "Vancouver Sun Tower - panoramio.jpg", Shane Smith, CC BY-SA 3.0.
 *    5. "SunOne.jpg", Bobanny, public domain: the block's arcaded top storey
 *       and cornice (its caryatids are too small to draw and left out).
 *  Elevation 0.
 *
 * Doubts: the window grouping is simplified (two bays a face on the tower,
 * panels of three storeys); the block's back walls are seen only from far
 * off; the hexagonal plan follows OSM and the photos, which show three
 * faces at once.
 *
 * Night: windows are `window`; the dome is floodlit (`_FLOODLIGHT`).
 */
import { Part, writeGlb, type V3 } from './mesh'
import { prism } from './berlin-chancellery'
import { ccw, type XY } from './berlin-kit'
import { PALETTE, finish } from './palette'

const OUTLINE: XY[] = [[-1.9, -19.4], [-18.6, -3.1], [-6.9, 8.8], [-0.4, 15.7], [8.6, 13.0], [19.9, 9.7]]
const brick = new Part(), stone = new Part(), copper = new Part(), win = new Part(), roofP = new Part()

const C: XY = [1.98, 6.57], R = 9.2, A0 = (104.6 * Math.PI) / 180
const hex = (r: number, z: number, a0 = A0): V3[] => Array.from({ length: 6 }, (_, i) => {
  const a = a0 + (i * Math.PI) / 3
  return [C[0] + r * Math.cos(a), C[1] + r * Math.sin(a), z] as V3
})
/** Loft hexagonal rings (r, z) into a part, outward, flat-shaded per face. */
function lathe(p: Part, prof: [number, number][], cap = false) {
  for (let k = 0; k + 1 < prof.length; k++) {
    const A = hex(prof[k][0], prof[k][1]), B = hex(prof[k + 1][0], prof[k + 1][1])
    for (let i = 0; i < 6; i++) { const j = (i + 1) % 6; p.quad(A[i], A[j], B[j], B[i]) }
  }
  if (cap) p.cap(hex(prof[prof.length - 1][0], prof[prof.length - 1][1]), true)
}
/** A flush panel on hexagon face i (between vertices i and i+1) at radius r: s0–s1 across (0–1), z0–z1. */
function hexPanel(p: Part, r: number, i: number, s0: number, s1: number, z0: number, z1: number, d = 0.05) {
  const A = hex(r, 0), a = A[i], b = A[(i + 1) % 6]
  const m: V3 = [(a[0] + b[0]) / 2 - C[0], (a[1] + b[1]) / 2 - C[1], 0], l = Math.hypot(m[0], m[1])
  const o: V3 = [(m[0] / l) * d, (m[1] / l) * d, 0]
  const P = (s: number, z: number): V3 => [a[0] + (b[0] - a[0]) * s + o[0], a[1] + (b[1] - a[1]) * s + o[1], z]
  p.quad(P(s0, z0), P(s1, z0), P(s1, z1), P(s0, z1))
}

// ---- The block --------------------------------------------------------------------------------
const BLOCK = 32.0
prism(brick, null, OUTLINE, 0, BLOCK - 1.6)
prism(stone, roofP, OUTLINE, BLOCK - 1.6, BLOCK)   // the cornice band and the roof
{
  const c = ccw(OUTLINE)
  for (let i = 0; i < c.length; i++) {
    const a = c[i], b = c[(i + 1) % c.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    const ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L, d = 0.05
    const P = (s: number, z: number): V3 => [a[0] + ux * s + uy * d, a[1] + uy * s - ux * d, z]
    const n = Math.max(1, Math.round(L / 4.2)), w = L / n
    for (let k = 0; k < n; k++) {
      const s0 = k * w + 0.8, s1 = (k + 1) * w - 0.8
      win.quad(P(s0, 1.2), P(s1, 1.2), P(s1, 4.4), P(s0, 4.4))           // shopfronts
      for (const [z0, z1] of [[6.0, 13.6], [14.6, 22.2]]) win.quad(P(s0, z0), P(s1, z0), P(s1, z1), P(s0, z1))
      // The arcaded top storey: a round-headed window in each bay.
      const zs = 27.0, r = (s1 - s0) / 2, sm = (s0 + s1) / 2, N = 6
      win.quad(P(s0, 23.6), P(s1, 23.6), P(s1, zs), P(s0, zs))
      for (let j = 0; j < N; j++) {
        const t0 = (Math.PI * j) / N, t1 = (Math.PI * (j + 1)) / N
        win.tri(P(sm, zs), P(sm + r * Math.cos(t0), zs + r * Math.sin(t0)), P(sm + r * Math.cos(t1), zs + r * Math.sin(t1)))
      }
    }
  }
}

// ---- The tower --------------------------------------------------------------------------------
const CORNICE = 58.0
lathe(brick, [[R, 0], [R, CORNICE - 2.0]])
lathe(stone, [[R, CORNICE - 2.0], [R + 0.7, CORNICE - 0.6], [R + 0.7, CORNICE], [R - 0.2, CORNICE]])
for (let i = 0; i < 6; i++) {
  // Two bays a face, panels of three storeys between stone string courses.
  for (let z = BLOCK + 0.8; z + 9 < CORNICE - 2; z += 10) for (const [s0, s1] of [[0.14, 0.44], [0.56, 0.86]]) hexPanel(win, R, i, s0, s1, z, z + 8.6)

}
for (const z of [BLOCK + 0.2, 52.0]) lathe(stone, [[R + 0.15, z - 0.5], [R + 0.15, z]])

// ---- The dome and lantern -----------------------------------------------------------------------
const dome: [number, number][] = [[R - 0.1, CORNICE], [R - 0.25, 61.4], [R - 0.8, 63.8], [7.4, 66.0], [5.6, 67.9], [3.4, 69.2], [2.4, 69.6]]
lathe(copper, dome)
for (let i = 0; i < 6; i++) {
  // Dormers: two a face, small gabled boxes standing out of the dome's foot.
  const A = hex(R - 0.25, 0), a = A[i], b = A[(i + 1) % 6]
  const m: XY = [(a[0] + b[0]) / 2 - C[0], (a[1] + b[1]) / 2 - C[1]], l = Math.hypot(...m), n: XY = [m[0] / l, m[1] / l]
  for (const s of [0.3, 0.7]) {
    const cx = a[0] + (b[0] - a[0]) * s, cy = a[1] + (b[1] - a[1]) * s, t: XY = [-n[1], n[0]], w = 1.1, z0 = 59.0, z1 = 62.0
    const Q = (u: number, v: number, z: number): V3 => [cx + n[0] * u + t[0] * v, cy + n[1] * u + t[1] * v, z]
    copper.quad(Q(0.6, -w, z0), Q(0.6, w, z0), Q(0.6, w, z1), Q(0.6, -w, z1))
    copper.tri(Q(0.6, -w, z1), Q(0.6, w, z1), Q(0.6, 0, z1 + 1.0))
    copper.quad(Q(0.6, w, z1), Q(-0.8, w, z1 + 0.6), Q(-0.8, 0, z1 + 1.4), Q(0.6, 0, z1 + 1.0))
    copper.quad(Q(0.6, 0, z1 + 1.0), Q(-0.8, 0, z1 + 1.4), Q(-0.8, -w, z1 + 0.6), Q(0.6, -w, z1))
    for (const sv of [-1, 1]) copper.quad(Q(-0.8, sv * w, z0), Q(0.6, sv * w, z0), Q(0.6, sv * w, z1), Q(-0.8, sv * w, z1).map((v) => v) as V3)
    win.quad(Q(0.63, -0.65, z0 + 0.3), Q(0.63, 0.65, z0 + 0.3), Q(0.63, 0.65, z1 - 0.1), Q(0.63, -0.65, z1 - 0.1))
  }
  // An oculus in the dome's shoulder.
  const r0 = 8.05, zc = 65.0, rc = 0.55, NC = 8
  const Ah = hex(r0 + 0.12, 0), aa = Ah[i], bb = Ah[(i + 1) % 6]
  const mx = (aa[0] + bb[0]) / 2, my = (aa[1] + bb[1]) / 2, tx = (bb[0] - aa[0]) / Math.hypot(bb[0] - aa[0], bb[1] - aa[1]), ty = (bb[1] - aa[1]) / Math.hypot(bb[0] - aa[0], bb[1] - aa[1])
  for (let j = 0; j < NC; j++) {
    const t0 = (2 * Math.PI * j) / NC, t1 = (2 * Math.PI * (j + 1)) / NC
    win.tri([mx, my, zc], [mx + tx * rc * Math.cos(t0), my + ty * rc * Math.cos(t0), zc + rc * Math.sin(t0)], [mx + tx * rc * Math.cos(t1), my + ty * rc * Math.cos(t1), zc + rc * Math.sin(t1)])
  }
}
// The lantern: an open hexagonal drum on a copper base, round-headed
// openings between copper piers, its own small dome and finial (photo 2).
const LB = 69.6, L0 = 70.0, L1 = 74.0, LR = 2.0
lathe(copper, [[2.4, LB], [2.4, L0]])
lathe(win, [[LR - 0.35, L0], [LR - 0.35, L1 + 0.6]])
for (let i = 0; i < 6; i++) {
  // Each face: piers at the corners and an arch head over the opening.
  const A = hex(LR, 0), a = A[i], b = A[(i + 1) % 6]
  const P = (t: number, z: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, z]
  copper.quad(P(0, L0), P(0.2, L0), P(0.2, L1), P(0, L1))
  copper.quad(P(0.8, L0), P(1, L0), P(1, L1), P(0.8, L1))
  const N = 6
  for (let j = 0; j < N; j++) {
    const t0 = (Math.PI * j) / N, t1 = (Math.PI * (j + 1)) / N, r = 0.3
    copper.quad(P(0.5 + r * Math.cos(t0), L1 - 0.6 + 0.6 * Math.sin(t0)), P(0.5 + r * Math.cos(t1), L1 - 0.6 + 0.6 * Math.sin(t1)), P(0.5 + r * Math.cos(t1), L1 + 0.6), P(0.5 + r * Math.cos(t0), L1 + 0.6))
  }
  copper.quad(P(0.2, L1), P(0.8, L1), P(0.8, L1 - 0.6 + 0.6 * Math.sin(0.01)), P(0.2, L1 - 0.6 + 0.6 * Math.sin(0.01)))
}
lathe(copper, [[LR + 0.25, L1 + 0.6], [LR + 0.25, L1 + 0.9], [1.9, L1 + 1.5], [1.2, L1 + 2.0], [0.4, L1 + 2.3], [0.15, L1 + 2.9]], true)

const parts = [
  { part: brick, material: finish('sun-tower-brick', 0x98705a) },
  { part: stone, material: PALETTE.trim },
  { part: copper, material: { ...finish('sun-tower-copper', 0x86bfae), floodlight: (p: V3, n: V3) => (p[2] > CORNICE && n[2] < 0.9 ? 0.7 : 0) } },
  { part: win, material: PALETTE.window },
  { part: roofP, material: PALETTE.roof },
]
const tris = parts.reduce((s, p) => s + p.part.triangles, 0)
const glb = writeGlb('Sun Tower', parts, { license: 'CC0-1.0', bearing: 0, elevation: 0 })
await Bun.write(new URL('../models/van-sun-tower.glb', import.meta.url), glb)
console.log(`van-sun-tower.glb: ${tris} triangles, ${glb.length} bytes`)
