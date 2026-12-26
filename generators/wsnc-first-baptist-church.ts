/**
 * First Baptist Church on Fifth, West Fifth Street, Winston-Salem:
 * a domed rotunda behind a Corinthian portico and a tall stone tower, with
 * the education wing across the back. Procedural, CC0-1.0.
 * bun generators/wsnc-first-baptist-church.ts writes
 * models/wsnc-first-baptist-church.glb and .detail.glb (same frame).
 *
 * Identity: OSM way/601145563 "First Baptist Church". The frieze carries the
 * name (photo 2). The OSM outline is smaller than the building: the lidar,
 * NAIP and the state orthophoto all put the portico front 3.5 m further south
 * and the rotunda up to 2 m wider, so the plan follows the lidar.
 *
 * Working frame: x east, y north, z up, metres, turned to bearing 351.05 (the
 * OSM walls), x = 0 on the axis of tower, dome and portico; emit() moves it
 * to the OSM centroid. L(h) turns NAVD88 metres into model heights. Ground:
 * 292.4 round the rotunda, 291.9 at the foot of the steps, 290.3 behind the
 * wing, which is y = 0. Elevation 0.
 *
 * Measured: USGS lidar USGS_LPC_NC_Phase4_Forsyth_2017_LAS_2019 (2017):
 * portico floor 294.1, eaves 306.5, ridge 310.1, six columns 3.05 m apart;
 * rotunda cornice radius 15.9 at 306.9, balustrade 308.2, drum radius 10.9,
 * the dome's height at every half metre of radius, crown 316.2; every ledge of
 * the tower (316.0, 318.7, 326.1, 332.3) and the cross's tip 337.9; wing roof
 * 303.4, parapet 303.8. The 2017 flight also shows a large block north of the
 * wing; it is gone in photos 1 and 6 and in both aerials, and is left out.
 * Measured from photos by cameras fitted to those lidar corners (0.1 to 0.2 m
 * on the tower): stages, openings and columns of the tower and lantern
 * (photo 4), rotunda windows every 21.3 degrees, sills and heads, flank
 * windows and pilasters, the wing's windows, the east entrance.
 *
 * Photos, all CC0, https://commons.wikimedia.org/wiki/File:<title>:
 *  1 First_Baptist_Church,_Winston-Salem,_2025-02-28.jpg, Cbaile19 (east)
 *  2 First_Baptist_Church,_Winston-Salem,_2025-02-28-1.jpg, Cbaile19 (front)
 *  3 First_Baptist_Church,_Winston-Salem,_2025-02-28-3.jpg, Cbaile19 (south-east)
 *  4 Tower_of_First_Baptist_Church,_Winston-Salem,_2025-02-28-1.jpg, Cbaile19 (tower)
 *  5 Top_of_the_tower_of_First_Baptist_Church,_Winston-Salem,_2025-02-28.jpg, Cbaile19 (lantern)
 *  6 First_Baptist_Church,_Winston-Salem,_NC_(49031221092).jpg, Warren LeMay (west, tower in scaffolding)
 *  7 First_Baptist_Church,_Winston-Salem,_NC_(49030497913).jpg, Warren LeMay (south-west)
 *  8 First_Baptist_Church,_Winston-Salem,_NC_(49031221787).jpg, Warren LeMay (portico and steps)
 * Aerials: USGS NAIP (public domain); NC OneMap Orthoimagery_Latest, services.nconemap.gov
 * (terms: free and unrestricted use): roofs, light well, no north block.
 *
 * Estimated or doubtful: no photo shows the wing's north wall since the block
 * behind it came down, so it is plain. The west wing's south windows repeat
 * the three photo 6 shows. No night photo was found: nothing is floodlit.
 * Left out: the frieze's lettering, wreaths, swags and capital leaves, the
 * coloured banners (temporary), handrails on the rotunda's area steps.
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, type Face, arc, archShape, capRing, ccw, disc, extrudeShape, flatShape, lathe, onFace, prism, rect } from './sea-tacoma-union-station'
import { box, column } from './nash-tennessee-state-capitol'
import { cornice, edgeFace, emit, offsetRing, parapet, rectS, slab, slope } from './wsnc-wait-chapel'
import { frame, recentre, solid } from './wsnc-first-presbyterian-church'

const BASE = 290.2
const L = (h: number) => h - BASE
const CY = -5.2, TY = -22.55 // dome and tower centres
const STEP = 21.3 // degrees between the rotunda's windows
const SIDES: XY[] = [[0, -1], [1, 0], [0, 1], [-1, 0]]

function build(D: boolean) {
  const brick = new Part(), trim = new Part(), bronze = new Part(), flat = new Part(), win = new Part(), dark = new Part()
  const SEG = D ? 72 : 36

  /** A stone surround: a frame with a reveal, or in the low model a flat margin behind the glass. */
  const surround = (f: Face, shape: XY[], w: number, d: number) => {
    if (D) frame(trim, f, shape, w, d, 0.1)
    else flatShape(trim, f, offsetRing(ccw(shape), w), 0.025)
  }
  /** A stone band standing out from a curved wall: moulded, or a plain step in the low model. */
  const mould = (fine: [number, number][], plain: [number, number][]) => (D ? fine : plain)
  /** A vase on a foot. */
  const urn = (x: number, y: number, z: number, h: number) => lathe(trim, x, y, D
    ? [[0.17 * h, z], [0.09 * h, z + 0.12 * h], [0.17 * h, z + 0.3 * h], [0.26 * h, z + 0.62 * h], [0.2 * h, z + 0.74 * h], [0.08 * h, z + 0.9 * h], [0, z + h]]
    : [[0.13 * h, z], [0.26 * h, z + 0.6 * h], [0, z + h]], D ? 10 : 6)
  /** A pierced stone screen in an opening: dark behind, a few bold bars in front. */
  const screen = (f: Face, s: number, w: number, z0: number, zs: number, nx: number, nz: number) => {
    const n = D ? 12 : 8
    flatShape(dark, f, archShape(s, w, L(z0), L(zs), n), 0.04)
    if (!D) return
    const top = (x: number) => L(zs) + Math.sqrt(Math.max(0, (w / 2) ** 2 - (x - s) ** 2))
    for (let k = 1; k < nx; k++) { const x = s - w / 2 + (w * k) / nx; flatShape(trim, f, rectS(x, 0.1, L(z0), top(x) - 0.03), 0.08) }
    for (let k = 1; k <= nz; k++) { const z = z0 + ((zs - z0) * k) / nz; flatShape(trim, f, rectS(s, w, L(z) - 0.05, L(z) + 0.05), 0.09) }
  }
  /** A sash window under a stone lintel. */
  const sash = (f: Face, s: number, w: number, z0: number, z1: number, bars = true) => {
    if (D) {
      extrudeShape(trim, f, rectS(s, w + 0.3, L(z0) - 0.2, L(z0)), 0, 0.14)
      flatShape(trim, f, rectS(s, w + 0.16, L(z0), L(z1) + 0.22), 0.03)
    } else flatShape(trim, f, rectS(s, w + 0.3, L(z0) - 0.18, L(z1) + 0.2), 0.03)
    flatShape(win, f, rectS(s, w, L(z0), L(z1)), 0.06)
    if (D && bars) { flatShape(trim, f, rectS(s, 0.08, L(z0), L(z1)), 0.1); flatShape(trim, f, rectS(s, w, L((z0 + z1) / 2) - 0.045, L((z0 + z1) / 2) + 0.045), 0.11) }
  }

  // ------------------------------------------------------------ rotunda
  const ring = (r: number, n = SEG): XY[] => arc(0, CY, r, 0, 360, n).slice(0, -1)
  const R = 15.35
  /** Lathe over the rotunda's two free arcs only: the portico and the rear block hide the rest. */
  const A = 58
  const free = (p: Part, prof: [number, number][], n = SEG / 3) => { lathe(p, 0, CY, prof.map(([r, z]) => [r, L(z)]), n, -A - 2, A); lathe(p, 0, CY, prof.map(([r, z]) => [r, L(z)]), n, 180 - A, 180 + A + 2) }
  free(trim, [[R + 0.25, 290.2], [R + 0.25, 294.1], [R + 0.1, 294.35]])
  free(brick, [[R + 0.05, 294.3], [R + 0.05, 297.7]])
  free(trim, mould([[R + 0.05, 297.65], [R + 0.2, 297.75], [R + 0.2, 298.05], [R, 298.15]], [[R + 0.2, 297.65], [R + 0.2, 298.05], [R, 298.15]]))
  free(brick, [[R, 298.1], [R, 304.7]])
  free(trim, mould([[R, 304.65], [R + 0.1, 304.75], [R + 0.1, 305.9], [15.9, 306.45], [15.95, 306.8], [15.85, 306.95], [14.95, 306.95]], [[R + 0.08, 304.65], [R + 0.08, 305.9], [15.95, 306.5], [15.95, 306.95], [14.95, 306.95]]))
  if (D) for (const z of [295.2, 296.1, 297.0]) free(trim, [[R + 0.05, z], [R + 0.11, z + 0.04], [R + 0.11, z + 0.2], [R + 0.05, z + 0.24]]) // banded stone of the lower storey
  prism(brick, null, ring(12), L(300), L(306.9), 40)
  disc(flat, 0, CY, 15.2, L(306.92), SEG)
  const onDrum = (r: number, deg: number): Face => { const a = (deg * Math.PI) / 180, n: XY = [Math.cos(a), Math.sin(a)]; return { o: [n[0] * r, CY + n[1] * r, 0], n } }
  for (const c of [-1.5, 181.5]) for (let k = -2; k <= 2; k++) {
    const deg = c + k * STEP
    if (Math.abs(k) === 2 && (k > 0) === (c < 90)) { if (Math.abs(((deg + 540) % 360) - 180) > 41 && Math.abs(((deg + 360) % 360) - 180) > 41) continue }
    const f = onDrum(R, deg), w = 2.1, sh = archShape(0, w, L(299.05), L(302.9), D ? 12 : 8)
    surround(f, sh, 0.32, D ? 0.16 : 0.12)
    flatShape(win, f, sh, 0.05)
    if (D) {
      for (const z of [299.95, 300.85, 301.75, 302.65]) flatShape(dark, f, rectS(0, w, L(z) - 0.05, L(z) + 0.05), 0.08)
      extrudeShape(trim, f, [[-0.16, L(303.9)], [0.16, L(303.9)], [0.26, L(304.75)], [-0.26, L(304.75)]], -0.05, 0.26)
      extrudeShape(trim, f, rectS(0, 2.9, L(298.5), L(298.75)), -0.15, 0.2)
    }
    for (const d of [-2.65, 2.65]) sash(onDrum(R + 0.12, deg + d), 0, 0.85, 295.3, 296.9)
    // lunettes in the drum
    const g = onDrum(10.95, deg), lun = archShape(0, 1.7, L(308.75), L(308.8), D ? 10 : 6)
    surround(g, lun, 0.22, 0.1); flatShape(win, g, lun, 0.05)
  }
  // pilaster strips between the bays, and the urns over them
  for (const side of [0, 1]) for (const k of [-1.5, -0.5, 0.5, 1.5]) {
    const deg = side ? 180 - (-1.5 + k * STEP) : -1.5 + k * STEP, f = onDrum(R, deg)
    if (D) { extrudeShape(trim, f, rectS(0, 0.7, L(304.7), L(305.95)), -0.05, 0.2); extrudeShape(brick, f, rectS(0, 0.9, L(298.1), L(304.7)), -0.05, 0.12) }
    const p = onFace(onDrum(14.6, deg), 0, L(308.2))
    urn(p[0], p[1], L(308.2), 1.6)
  }
  // balustrade: solid blocks under the urns, balusters between
  if (D) {
    free(trim, [[14.95, 306.9], [14.95, 307.25], [14.3, 307.25], [14.3, 306.9]], 40)
    free(trim, [[14.35, 307.95], [14.95, 307.95], [14.95, 308.2], [14.3, 308.2], [14.3, 307.95]], 40)
    for (const side of [0, 1]) {
      for (let i = 0; i <= 74; i++) {
        const a = -A + (2 * A * i) / 74, m = ((((a + 1.5) / STEP + 100.5) % 1) + 1) % 1, t = Math.min(m, 1 - m) * STEP
        const b = side ? 180 - a : a
        if (t < 2.6) { const f = onDrum(14.95, b); extrudeShape(trim, f, rectS(0, 0.44, L(307.2), L(308)), -0.6, 0); solidBack(f, 0.44); continue }
        const p = onFace(onDrum(14.62, b), 0, 0)
        lathe(trim, p[0], p[1], [[0.07, L(307.2)], [0.13, L(307.45)], [0.06, L(307.95)]], 4)
      }
    }
  } else free(trim, [[14.95, 306.9], [14.95, 308.2], [14.3, 308.2], [14.3, 306.9]])
  function solidBack(f: Face, w: number) { flatShape(trim, { o: onFace(f, 0, 0, -0.6), n: [-f.n[0], -f.n[1]] }, rectS(0, w, L(307.2), L(308)), 0) }

  // drum and dome
  lathe(brick, 0, CY, [[10.95, L(306.9)], [10.95, L(310)]], SEG)
  lathe(trim, 0, CY, [[11.15, L(306.9)], [11.15, L(307.9)], [10.95, L(307.95)]], SEG)
  lathe(trim, 0, CY, mould([[10.95, L(309.95)], [11.05, L(310.1)], [11.1, L(310.5)], [11.5, L(310.8)], [11.5, L(311.1)], [10.7, L(311.25)]], [[11.05, L(310)], [11.5, L(310.7)], [11.5, L(311.15)], [10.7, L(311.25)]]), SEG)
  lathe(bronze, 0, CY, mould([[10.75, 311.1], [10.25, 311.45], [9.5, 312.0], [8.5, 312.95], [7.5, 313.75], [6.4, 314.45], [5.2, 315.0], [4.2, 315.4], [3.45, 315.65]], [[10.75, 311.1], [9.5, 312.0], [8, 313.35], [6.2, 314.55], [3.45, 315.65]]).map(([r, z]) => [r, L(z)] as [number, number]), SEG)
  lathe(bronze, 0, CY, [[3.5, L(315.6)], [3.4, L(316.05)], [0, L(316.25)]], D ? 36 : 18)
  if (D) for (let k = 0; k < 36; k++) { // standing seams
    const a = (k * Math.PI) / 18, c = Math.cos(a), s = Math.sin(a), h = 0.05
    const pr: XY[] = [[10.6, 311.28], [9.5, 312.08], [8.5, 313.03], [7.5, 313.83], [6.4, 314.53], [5.2, 315.08], [4.2, 315.48], [3.5, 315.72]]
    for (let i = 0; i + 1 < pr.length; i++) {
      const P = (r: number, z: number, e: number): V3 => [c * r - s * e, CY + s * r + c * e, L(z)]
      const [r0, z0] = pr[i], [r1, z1] = pr[i + 1]
      bronze.quad(P(r0, z0, -h), P(r0, z0, h), P(r1, z1, h), P(r1, z1, -h))
      bronze.quad(P(r0, z0, h), P(r0, z0 - 0.12, h), P(r1, z1 - 0.12, h), P(r1, z1, h))
      bronze.quad(P(r0, z0 - 0.12, -h), P(r0, z0, -h), P(r1, z1, -h), P(r1, z1 - 0.12, -h))
    }
  }

  // ------------------------------------------------------------ portico block
  const FL = L(294.1), ENT = L(303.85)
  box(trim, -8.25, -26.35, 8.25, -14, 0, L(294.3), null)
  box(brick, -8, -26.2, 8, -14, L(294.2), L(304), null)
  box(trim, -8.7, -30.35, 8.7, -26.1, 0, FL)
  // entablature: architrave and frieze, then the cornice; it runs back along the flanks to the rotunda
  const ent = rect(-8.2, -29.85, 8.2, -14)
  slab(trim, ent, ENT, L(305.75))
  if (D) slab(trim, offsetRing(ent, 0.07), L(304.5), L(304.65))
  cornice(trim, ent, L(305.75), L(306.45), 0.75)
  // the pediment, its roof running back to the drum between the parapets
  {
    const f: Face = { o: [0, -30.45, 0], n: [0, -1] }
    const Z = (x: number) => 306.4 + (310.1 - 306.4) * (1 - Math.abs(x) / 9.25)
    solid(trim, f, [[-9.25, L(306.35)], [0, L(310.05)], [9.25, L(306.35)], [8, L(306.35)], [0, L(309.4)], [-8, L(306.35)]], -4.2, 0)
    solid(bronze, f, [[-9.3, L(306.4)], [0, L(310.12)], [9.3, L(306.4)], [9.3, L(306.28)], [0, L(310.0)], [-9.3, L(306.28)]], -4.25, 0.05)
    solid(trim, f, [[-8.4, L(306.3)], [8.4, L(306.3)], [0, L(309.6)]], -4.1, -0.7)
    // behind: the same slope, narrower
    solid(bronze, f, [[-7.4, L(306.4)], [7.4, L(306.4)], [7.4, L(Z(7.4))], [0, L(310.1)], [-7.4, L(Z(7.4))]], -16, -4.2)
    if (D) { // dentils under the raking and the level cornice
      for (let x = 0.4; x < 7.4; x += 0.5) for (const s of [-1, 1]) { const z = L(309.4) - ((309.4 - 306.35) * x) / 8; extrudeShape(trim, f, [[s * x - 0.12, z - 0.24], [s * x + 0.12, z - 0.24], [s * x + 0.12, z + 0.1], [s * x - 0.12, z + 0.1]], -0.7, -0.35) }
      for (let x = -7.95; x <= 8; x += 0.53) box(trim, x - 0.13, -30.1, x + 0.13, -29.8, L(305.55), L(305.8))
      for (const sx of [-1, 1]) for (let y = -29.4; y < -15; y += 0.53) box(trim, Math.min(sx * 8.15, sx * 8.42), y - 0.13, Math.max(sx * 8.15, sx * 8.42), y + 0.13, L(305.55), L(305.8))
    }
  }
  for (const x of [-7.62, -4.57, -1.52, 1.52, 4.57, 7.62]) {
    if (D) lathe(trim, x, -29.25, [[0.66, FL + 0.18], [0.7, FL + 0.32], [0.55, FL + 0.45]], 16)
    column(trim, trim, x, -29.25, 0.53, FL, ENT, { base: 0.2, capH: 1.15, flare: true, segs: D ? 18 : 10, ax: 1.35, ay: 1.35 })
    if (D) lathe(trim, x, -29.25, [[0.5, ENT - 1.2], [0.6, ENT - 1.12], [0.5, ENT - 1.04]], 14)
  }
  // pilasters on the front corners and along the flanks
  const pil = (f: Face, s: number, w: number) => {
    extrudeShape(trim, f, rectS(s, w, FL + 0.1, ENT), 0, 0.2)
    extrudeShape(trim, f, rectS(s, w + 0.25, FL + 0.05, FL + 0.45), 0, 0.3)
    extrudeShape(trim, f, [[s - w / 2, ENT - 1.05], [s + w / 2, ENT - 1.05], [s + w / 2 + 0.22, ENT - 0.05], [s - w / 2 - 0.22, ENT - 0.05]], 0, 0.36)
  }
  const front: Face = { o: [0, -26.2, 0], n: [0, -1] }
  for (const s of [-7.35, 7.35]) pil(front, s, 1)
  for (const [s, w, z1] of [[0, 1.75, 298.3], [-6.05, 1.4, 297.5], [6.05, 1.4, 297.5]]) {
    const r = rectS(s, w, FL, L(z1))
    surround(front, r, 0.3, 0.14)
    flatShape(dark, front, r, 0.04)
    if (D) { flatShape(bronze, front, rectS(s, 0.07, FL, L(z1)), 0.06); extrudeShape(trim, front, rectS(s, w + 1, L(z1) + 0.3, L(z1) + 0.5), 0, 0.3) }
  }
  for (const sx of [-1, 1]) {
    const f: Face = { o: [sx * 8, 0, 0], n: [sx, 0] }
    pil(f, sx * -25.35, 1.3); pil(f, sx * -18.6, 1.1)
    const s = sx * -21.6, r = rectS(s, 1.45, L(299.3), L(302.7))
    surround(f, r, 0.25, 0.14)
    flatShape(win, f, r, 0.05)
    if (D) {
      for (const z of [300.15, 301, 301.85]) flatShape(dark, f, rectS(s, 1.45, L(z) - 0.045, L(z) + 0.045), 0.08)
      extrudeShape(trim, f, rectS(s, 2.4, L(302.95), L(303.2)), 0, 0.32)
    }
    for (const d of [-0.82, 0.82]) sash(f, s + d, 0.8, 295.5, 297.1)
    // parapet over the flank: a pierced balustrade between urn-topped blocks
    const bx = (y0: number, y1: number, z0: number, z1: number, x0 = 7.55, x1 = 8.15) => box(trim, Math.min(sx * x0, sx * x1), y0, Math.max(sx * x0, sx * x1), y1, L(z0), L(z1))
    if (D) {
      bx(-26.2, -16.4, 306.4, 307.2); bx(-26.2, -16.4, 307.95, 308.2, 7.5, 8.2)
      for (const [a, b] of [[-26.2, -24.9], [-22.0, -21.3], [-18.3, -16.4]]) bx(a, b, 307.1, 308)
      for (let y = -24.6; y < -18.4; y += 0.42) if (y < -22.1 || y > -21.2) lathe(trim, sx * 7.85, y, [[0.07, L(307.15)], [0.13, L(307.4)], [0.06, L(307.98)]], 4)
    } else bx(-26.2, -16.4, 306.4, 308.2)
    urn(sx * 7.85, -25.55, L(308.2), 1.6); urn(sx * 7.85, -17.35, L(308.2), 1.6)
  }

  // the steps on Fifth Street between curved cheek walls
  {
    const n = D ? 13 : 5, y0 = -36.2, y1 = -30.3, z0 = L(291.75)
    for (let k = 0; k < n; k++) box(trim, -7.7, y0 + ((y1 - y0) * k) / n, 7.7, y1, k ? z0 + ((FL - z0) * k) / n : 0, z0 + ((FL - z0) * (k + 1)) / n)
    const curve: XY[] = [[-30.3, FL + 0.05], [-31.2, FL - 0.1], [-32.2, FL - 0.75], [-33.4, FL - 1.4], [-34.8, FL - 1.65], [-36.4, FL - 1.7]]
    for (const sx of [-1, 1]) {
      const f: Face = { o: [sx > 0 ? 9 : -7.7, 0, 0], n: [1, 0] }
      solid(trim, f, [[-36.4, 0], [-30.3, 0], ...curve], -1.3, 0)
      box(trim, sx * 8.35 - 0.75, -36.6, sx * 8.35 + 0.75, -35.2, 0, L(293.05))
    }
    if (D) for (const x of [-2.9, 2.9]) {
      const f: Face = { o: [x + 0.04, 0, 0], n: [1, 0] }
      solid(dark, f, [[-36, z0 + 0.95], [-30.4, FL + 0.9], [-30.4, FL + 1], [-36, z0 + 1.05]], -0.08, 0)
      for (const y of [-35.9, -34.1, -32.3, -30.5]) box(dark, x - 0.04, y - 0.04, x + 0.04, y + 0.04, z0 + ((FL - z0) * (y + 36.2)) / 5.9, z0 + 1 + ((FL - z0 - 0.05) * (y + 36)) / 5.6)
    }
  }

  // ------------------------------------------------------------ the tower
  const sq = (h: number) => rect(-h, TY - h, h, TY + h)
  prism(trim, trim, sq(4.55), L(306.5), L(309.5), 0)
  prism(brick, null, sq(3.8), L(309.4), L(315.2), 0)
  slab(trim, sq(3.95), L(309.4), L(309.95))
  cornice(trim, sq(3.8), L(315.1), L(316.0), 0.4)
  prism(trim, null, sq(3.6), L(316), L(318.4), 0)
  slab(trim, sq(3.7), L(316), L(316.5))
  slab(trim, sq(3.72), L(318.15), L(318.45))
  prism(trim, trim, sq(3.5), L(318.4), L(319.2), 0)
  prism(trim, null, sq(3.0), L(319.1), L(325), 0)
  slab(trim, sq(3.3), L(324.85), L(325.55))
  cornice(trim, sq(3.3), L(325.5), L(326.15), 0.65)
  for (const n of SIDES) {
    const at = (h: number): Face => ({ o: [n[0] * h, TY + n[1] * h, 0], n })
    // brick stage: the big screen under an arch, stone corners
    const f = at(3.8)
    surround(f, archShape(0, 2.55, L(310.6), L(313.35), D ? 12 : 8), 0.14, 0.08)
    screen(f, 0, 2.55, 310.6, 313.35, 4, 4)
    if (D) {
      extrudeShape(trim, f, [[-0.24, L(314.6)], [0.24, L(314.6)], [0.34, L(315.15)], [-0.34, L(315.15)]], 0, 0.16)
      for (let x = -3.6; x <= 3.7; x += 0.6) extrudeShape(trim, f, rectS(x, 0.24, L(315.25), L(315.45)), 0, 0.36)
    }
    // attic: a round window in an aedicule with a small pediment
    const a = at(3.6), rd = (r: number) => arc(0, L(317.4), r, 0, 360, D ? 16 : 10).slice(0, -1) as XY[]
    flatShape(dark, a, rd(0.68), 0.05)
    surround(a, rd(0.68), 0.3, 0.2)
    if (D) { flatShape(trim, a, rectS(0, 0.1, L(316.74), L(318.06)), 0.09); flatShape(trim, a, rectS(0, 1.3, L(317.35), L(317.45)), 0.1) }
    for (const s of [-1.35, 1.35]) extrudeShape(trim, a, rectS(s, 0.42, L(316.5), L(318.2)), 0, 0.22)
    extrudeShape(trim, a, [[-1.85, L(318.2)], [1.85, L(318.2)], [1.85, L(318.45)], [0, L(319.25)], [-1.85, L(318.45)]], -0.2, 0.36)
    // belfry: the tall screen, imposts, a pilaster and a corner column on each side
    const b = at(3.0)
    surround(b, archShape(0, 1.92, L(319.5), L(323), D ? 12 : 8), 0.3, 0.14)
    screen(b, 0, 1.92, 319.5, 323, 4, 5)
    if (D) extrudeShape(trim, b, [[-0.18, L(323.9)], [0.18, L(323.9)], [0.28, L(324.85)], [-0.28, L(324.85)]], 0, 0.3)
    for (const s of [-2.08, 2.08]) {
      extrudeShape(trim, b, rectS(s, 0.7, L(319.2), L(324.9)), 0, 0.17)
      extrudeShape(trim, b, [[s - 0.35, L(324.1)], [s + 0.35, L(324.1)], [s + 0.48, L(324.85)], [s - 0.48, L(324.85)]], 0, 0.3)
    }
  }
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    column(trim, trim, sx * 2.98, TY + sy * 2.98, 0.32, L(319.2), L(324.9), { base: 0.2, capH: 0.75, flare: true, segs: D ? 12 : 8, ax: 0.85, ay: 0.85 })
    urn(sx * 2.95, TY + sy * 2.95, L(326.15), 1.75)
    if (D) for (let z = 310.05, k = 0; z < 314.9; z += 0.56, k++) { // quoins, long and short
      const w = k % 2 ? 0.62 : 1.02, x = sx * 3.84, y = TY + sy * 3.84
      box(trim, Math.min(x, x - sx * w), Math.min(y, y - sy * w), Math.max(x, x - sx * w), Math.max(y, y - sy * w), L(z), L(z + 0.44), null)
    } else box(trim, Math.min(sx * 3.84, sx * 3.0), Math.min(TY + sy * 3.84, TY + sy * 3), Math.max(sx * 3.84, sx * 3.0), Math.max(TY + sy * 3.84, TY + sy * 3), L(309.9), L(315.1), null)
  }

  // the round lantern: eight columns, eight slim screens, a small ribbed dome and the cross
  const n16 = D ? 24 : 16
  lathe(trim, 0, TY, mould([[3.0, L(326.1)], [2.95, L(327.4)], [2.75, L(327.6)], [2.8, L(327.75)], [2.65, L(327.95)], [2.05, L(327.95)]], [[3.0, L(326.1)], [2.8, L(327.9)], [2.05, L(327.95)]]), n16)
  lathe(trim, 0, TY, [[2.08, L(327.9)], [2.08, L(331.75)]], n16)
  lathe(trim, 0, TY, mould([[2.15, L(331.55)], [2.15, L(332.0)], [2.5, L(332.2)], [2.5, L(332.4)], [2.0, L(332.45)]], [[2.15, L(331.55)], [2.45, L(332.15)], [2.45, L(332.4)], [2.0, L(332.45)]]), n16)
  for (let k = 0; k < 8; k++) {
    const a = k * 45 - 90, face = (deg: number, r: number): Face => { const t = (deg * Math.PI) / 180, n: XY = [Math.cos(t), Math.sin(t)]; return { o: [n[0] * r, TY + n[1] * r, 0], n } }
    const f = face(a, 2.1)
    surround(f, archShape(0, 0.62, L(329.05), L(330.95), D ? 8 : 5), 0.16, 0.1)
    screen(f, 0, 0.62, 329.05, 330.95, 2, 4)
    const c = face(a + 22.5, 2.36), p = onFace(c, 0, 0)
    lathe(trim, p[0], p[1], [[0.25, L(327.95)], [0.21, L(331.1)], [0.34, L(331.65)]], D ? 10 : 6)
    // the entablature breaks forward over each column
    extrudeShape(trim, c, rectS(0, 0.66, L(331.6), L(332.05)), -0.5, 0.3)
    solid(trim, c, rectS(0, 0.95, L(332.05), L(332.42)), -0.6, 0.55)
    const q = onFace(c, 0, 0, 0.1)
    urn(q[0], q[1], L(332.4), D ? 1.25 : 1.4)
  }
  lathe(bronze, 0, TY, [[2.0, L(332.35)], [1.95, L(332.75)], [1.7, L(333.3)], [1.25, L(333.75)], [0.65, L(334.0)], [0.3, L(334.05)]], n16)
  if (D) for (let k = 0; k < 8; k++) {
    const t = ((k * 45) * Math.PI) / 180, c = Math.cos(t), s = Math.sin(t), pr: XY[] = [[1.99, 332.78], [1.75, 333.36], [1.29, 333.82], [0.67, 334.08]]
    for (let i = 0; i < 3; i++) bronze.quad([c * pr[i][0] + s * 0.05, TY + s * pr[i][0] - c * 0.05, L(pr[i][1])], [c * pr[i][0] - s * 0.05, TY + s * pr[i][0] + c * 0.05, L(pr[i][1])], [c * pr[i + 1][0] - s * 0.05, TY + s * pr[i + 1][0] + c * 0.05, L(pr[i + 1][1])], [c * pr[i + 1][0] + s * 0.05, TY + s * pr[i + 1][0] - c * 0.05, L(pr[i + 1][1])])
  }
  lathe(bronze, 0, TY, [[0.3, L(334.0)], [0.42, L(334.25)], [0.3, L(334.55)], [0.12, L(334.65)]], 10)
  const T = D ? 0.13 : 0.17
  box(bronze, -T, TY - T, T, TY + T, L(334.5), L(337.6))
  box(bronze, -0.66, TY - T, 0.66, TY + T, L(336.75), L(337.03))
  const cr: Face = { o: [0, TY, 0], n: [0, -1] }
  for (const [s, z] of [[0, 337.62], [-0.68, 336.89], [0.68, 336.89]]) { // trefoil ends
    if (!D) { solid(bronze, cr, rectS(s, 0.5, L(z) - 0.25, L(z) + 0.24), -0.18, 0.18); continue }
    const o = s ? Math.sign(s) * 0.16 : 0
    for (const [u, v] of s ? [[o, 0], [0, 0.17], [0, -0.17]] : [[0, 0.12], [0.17, -0.06], [-0.17, -0.06]]) solid(bronze, cr, arc(s + u, L(z) + v, 0.15, 0, 360, 8).slice(0, -1) as XY[], -0.18, 0.18)
  }

  // ------------------------------------------------------------ the block behind the rotunda
  box(trim, -9, 4, 9, 12.6, 0, L(294.3), null)
  box(brick, -8.85, 4, 8.85, 12.5, L(294.2), L(304.7), null)
  const rear = rect(-8.95, 4, 8.95, 12.6)
  slab(trim, rear, L(304.65), L(305.9))
  cornice(trim, rear, L(305.9), L(306.9), 0.6, flat)
  const rf: Face = { o: [0, 12.6, 0], n: [0, 1] }
  solid(brick, rf, [[-7.6, L(306.8)], [7.6, L(306.8)], [7.6, L(307)], [0, L(309.9)], [-7.6, L(307)]], -0.4, 0)
  solid(bronze, rf, [[-7.7, L(306.8)], [7.7, L(306.8)], [7.7, L(307.1)], [0, L(310.05)], [-7.7, L(307.1)]], -8.4, -0.3)
  for (const sx of [-1, 1]) {
    box(trim, Math.min(sx * 7.75, sx * 8.75), 6.3, Math.max(sx * 7.75, sx * 8.75), 12.6, L(306.8), L(308.5))
    if (sx > 0) urn(8.25, 11.8, L(308.5), 1.5)
  }
  box(brick, -8.2, 8.4, -6.5, 11.1, L(306.8), L(310.7))
  box(trim, -8.3, 8.3, -6.4, 11.2, L(310.65), L(310.95))

  // ------------------------------------------------------------ the links on either side, with the east entrance
  const link = (x0: number, x1: number, y0: number, h: number) => {
    const r = rect(x0, y0, x1, 9.8)
    box(trim, x0 - 0.1, y0 - 0.1, x1 + 0.1, 9.8, 0, L(293.2), null)
    prism(brick, null, r, L(293), L(h) - 0.8, 0)
    slab(trim, offsetRing(r, 0.12), L(h) - 1.35, L(h) - 0.85)
    parapet(brick, r, L(h) - 0.86, L(h) - 0.15, 0.35)
    parapet(trim, offsetRing(r, 0.08), L(h) - 0.17, L(h), 0.5)
    capRing(flat, offsetRing(r, -0.3), L(h) - 0.5)
  }
  link(8, 13.3, 2.4, 300.8)
  link(-15.6, -8, 2.9, 302.1)
  {
    const f: Face = { o: [13.3, 0, 0], n: [1, 0] }, s = 6.8, G = L(293.3)
    const door = archShape(s, 1.5, G, L(296.2), D ? 10 : 6)
    surround(f, door, 0.25, 0.14)
    flatShape(dark, f, archShape(s, 1.5, G, L(295.75), 2).slice(0, 2).concat([[s + 0.75, L(295.7)], [s - 0.75, L(295.7)]]), 0.05)
    flatShape(win, f, archShape(s, 1.5, L(295.75), L(296.2), D ? 10 : 6), 0.05)
    for (const d of [-1.35, 1.35]) lathe(trim, 13.95, s + d, [[0.24, G], [0.2, L(296.9)]], D ? 10 : 6)
    solid(trim, f, rectS(s, 3.5, L(296.9), L(297.35)), 0, 0.95)
    solid(trim, f, [[s - 1.85, L(297.35)], [s + 1.85, L(297.35)], [s, L(298.35)]], 0, 1.05)
    for (const d of [-2.65, 2.45]) sash(f, s + d, 0.6, 294.6, 296.2, false)
    const n = D ? 5 : 2
    for (let k = 0; k < n; k++) box(trim, 13.2, s - 1.8, 14.5 + (n - k) * (1.6 / n), s + 1.8, k ? L(292.3) + k / n : 0, L(292.3) + (k + 1) / n)
  }

  // ------------------------------------------------------------ the education wing, with its light well
  const X0 = -25.25, X1 = 26.2, Y0 = 9.6, Y1 = 23
  const wing: XY[] = ccw([[X0, Y0], [X1, Y0], [X1, Y1], [7.7, Y1], [7.7, 14.7], [5.6, 14.7], [5.6, Y1], [X0, Y1]])
  prism(trim, null, offsetRing(wing, 0.06), 0, L(290.9), 0)
  prism(brick, null, wing, L(290.8), L(302.6), 0)
  const belt = (z0: number, z1: number, out: number) => slab(trim, offsetRing(wing, out), L(z0), L(z1))
  belt(293.9, 294.15, 0.1); belt(297.05, 297.35, 0.12)
  belt(301.95, 302.25, 0.1); cornice(trim, offsetRing(wing, 0.02), L(302.25), L(302.85), 0.45)
  { // parapet with a back to it
    const n = wing.length, i = offsetRing(wing, -0.45), t = L(303.8)
    slope(brick, wing, L(302.8), wing, t - 0.18)
    slope(trim, offsetRing(wing, 0.08), t - 0.2, offsetRing(wing, 0.08), t)
    for (let k = 0; k < n; k++) {
      const j = (k + 1) % n, o = offsetRing(wing, 0.08)
      trim.quad([...o[k], t], [...o[j], t], [...i[j], t], [...i[k], t])
      brick.quad([...i[j], L(303.35)], [...i[k], L(303.35)], [...i[k], t], [...i[j], t])
    }
    capRing(flat, wing, L(303.4))
  }
  const rows: XY[] = [[300, 301.65], [297.75, 299.25], [294.95, 296.6]]
  const bays = (f: Face, s: number[], w: number, base: boolean, top = false) => {
    for (const x of s) {
      if (top) { sash(f, x, w, 300, 301.65); continue }
      if (D) for (const [a, b] of rows) sash(f, x, w, a, b)
      else { sash(f, x, w, 297.75, 301.65); sash(f, x, w, 294.95, 296.6) }
      if (base) { const h = archShape(x, w, L(291.3), L(292.55), D ? 8 : 5); if (D) frame(trim, f, h, 0.12, 0.06); flatShape(win, f, h, 0.05) }
    }
  }
  bays({ o: [X1, 0, 0], n: [1, 0] }, [12.55, 15.0, 17.45, 19.9], 1.15, true)
  bays({ o: [X0, 0, 0], n: [-1, 0] }, [-12.55, -15.0, -17.45, -19.9], 1.15, true)
  const sf: Face = { o: [0, Y0, 0], n: [0, -1] }
  bays(sf, [16.9, 19.6, 22.35, 25.05], 1.15, true); bays(sf, [14.2], 1.15, false, true)
  bays(sf, [-23.9, -21.1, -18.3], 1.15, true)
  if (D) for (const x of [X0, X1]) for (const y of [Y0, Y1]) for (let z = 294.2, k = 0; z < 297; z += 0.57, k++) { // stone corners of the ground storey
    const w = k % 2 ? 0.6 : 0.95, sx = x > 0 ? 1 : -1, sy = y > 12 ? 1 : -1, a = x + sx * 0.05, b = y + sy * 0.05
    box(trim, Math.min(a, a - sx * w), Math.min(b, b - sy * w), Math.max(a, a - sx * w), Math.max(b, b - sy * w), L(z), L(z + 0.45), null)
  }
  // plant on the roof
  if (D) {
    box(flat, -11.7, 15.6, -4.2, 19, L(303.3), L(304.6))
    for (const x of [-11.2, -7.7]) box(flat, x, 16, x + 3.1, 18.6, L(304.6), L(306.3))
  } else box(flat, -11.7, 15.6, -4.2, 19, L(303.3), L(306.2))

  return recentre([
    { part: brick, material: finish('baptist-buff-brick', 0xd4b179) as MaterialSpec },
    { part: trim, material: finish('baptist-limestone', 0xe9dabd) },
    { part: bronze, material: finish('baptist-dome-copper', 0x6b625e) },
    { part: win, material: PALETTE.window },
    { part: dark, material: finish('baptist-screen-shadow', 0x5d5650) },
    { part: flat, material: PALETTE.roof },
  ], 0.71, 3.2)
}

if (import.meta.main)
  await emit('wsnc-first-baptist-church', 'First Baptist Church on Fifth', build, { bearing: 351.05, height: L(337.86), replaces: ['way/601145563'] }, 6500)
