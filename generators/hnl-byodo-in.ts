/**
 * Byodo-In Temple, Valley of the Temples Memorial Park, 47-200 Kahekili
 * Highway, Kāneʻohe, Oʻahu (1968, a smaller replica of the Phoenix Hall of
 * Byōdō-in at Uji) — original procedural geometry, CC0-1.0, no textures.
 *   bun generators/hnl-byodo-in.ts
 * writes models/hnl-byodo-in.glb and .detail.glb.
 *
 * Frame: x across (+x = bearing 308.5), y along (+y = bearing 218.5, from
 * the pond toward the Koʻolau cliffs behind); catalog bearing 218.5, so the
 * front looks north-east over the pond. Anchor -157.8322362, 21.4307131:
 * the middle of the central hall's roof as the lidar shows it (OSM
 * way/41841596 fits the lidar within about 1 m).
 *
 * Identity, in order: the vermilion-and-white Phoenix Hall front across
 * the pond: the central hall with its pent roof (mokoshi) and its tall
 * hip-and-gable roof in grey-blue tile, swept up at the corners, with the
 * two golden phoenixes on the ridge; the two-storey open galleries running
 * out to either side, each ending in a corner pavilion with its own
 * pyramid roof and finial, then turning forward toward the pond; the tail
 * gallery behind, white with red frames; the pale stone platform.
 *
 * Evidence
 * - OSM way/41841596 (building=temple; no height). Freestanding nearby and
 *   not modelled: the bell house (way/936177274, building=roof, bell=yes),
 *   the Meditation Pavilion (way/936177273), a small building west of the
 *   hall (way/879170924). The pond (way/879170925, natural=water) is drawn
 *   by the map, not by the model.
 * - Lidar: USGS LPC HI Oahu 2012 (2015), 0.5 m grid (the 2020 NOAA survey
 *   has no points here). Ground NAVD88 55.4 m (z = 0). Measured: the
 *   central hall's roof 19.5 m by 16 m, eaves 9.7, ridge 13.3; the side
 *   galleries' roofs 6.0-6.9; the corner pavilions 9.2-10.3, about 21.7 m
 *   either side of the middle; the forward wings to about 12 m in front of
 *   the hall; the tail gallery behind about 6.
 * - Levels follow the map's terrain, not the lidar. The lidar's ground
 *   points lie on a level terrace (within about 0.5 m from the pond's edge
 *   to 25 m behind the tail gallery), but the map's Mapterhorn terrain here
 *   is a smooth 13 % slope rising about 4.5 m from the pond to the tail,
 *   and the map sets the model on it rigidly. So each part stands on its
 *   own grey stone platform whose top is level with the drawn ground at
 *   its highest corner and whose skirt runs down into it at its lowest, the
 *   way a temple on a hillside steps up: the right forward wing lowest
 *   (1.1 m), the left galleries and pavilion 3.0, the hall 3.4 on a front
 *   face of about 1.5 m with seven steps down toward the pond, a terrace
 *   0.2 m higher behind it, the tail gallery in two runs at 4.15 and 5.25
 *   with steps between. Heights in the code are above the model's base.
 * - Colours sampled from photos and pulled to the palette: vermilion,
 *   white walls, the grey-blue tile (held darker so it reads at map
 *   scale), gold.
 *
 * Photos (evidence):
 *  - Byodo-In Temple (8623822876), Nelo Hotsuma, CC BY 2.0 (the front
 *    across the pond)
 *    https://commons.wikimedia.org/wiki/File:Byodo-In_Temple_(8623822876).jpg
 *  - Byodo-In Temple (Rear) (8622733421), Nelo Hotsuma, CC BY 2.0 (the
 *    back: the pavilion, the hall, the tail gallery)
 *    https://commons.wikimedia.org/wiki/File:Byodo-In_Temple_(Rear)_(8622733421).jpg
 *  - Byodo-In Temple, front view.jpg, CC BY-SA 4.0 (the front, level)
 *    https://commons.wikimedia.org/wiki/File:Byodo-In_Temple,_front_view.jpg
 *  - Byodo-In Temple (14959692594), Prayitno, CC BY 2.0
 *    https://commons.wikimedia.org/wiki/File:Byodo-In_Temple_(14959692594).jpg
 *  - Byodo-In Temple Oahu 01.jpg, CC BY-SA (the oblique from the pond)
 *    https://commons.wikimedia.org/wiki/File:Byodo-In_Temple_Oahu_01.jpg
 * No commercial imagery.
 *
 * Estimated: the hall's wall and column lines inside the measured roofs;
 * storey heights; column spacing; the roofs' curves and corner sweep; the
 * phoenixes' size; the platform.
 *
 * Low model: the stepped stone platforms, the central hall with its pent roof and swept
 * hip-and-gable roof, gables, phoenixes; the galleries with columns, upper
 * storey and roofs; the corner pavilions with railed balconies, pyramid
 * roofs and finials; the forward wings; the tail gallery.
 * Detail model adds: every gallery column on both lines, the upper
 * storeys' red posts and lattice windows, ridge caps on the galleries,
 * the hall's doors and bracket band.
 * Left out: the bell house, the pond, bridges, lanterns, planting.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { cap, walls, type XY } from './chi-aon-center'
import { face, fbox, frame, faces, slab, P, N, type F } from './hnl-royal-hawaiian-hotel'

const ID = 'hnl-byodo-in'
const ANCHOR: [number, number] = [21.4307131, -157.8322362]
const BEARING = 218.5

type M = { red: Part; white: Part; tile: Part; gold: Part; win: Part; stone: Part }
const mats = (): M => ({ red: new Part(), white: new Part(), tile: new Part(), gold: new Part(), win: new Part(), stone: new Part() })
/** Draw with fn into fresh parts and add them to m raised by dz (Part keeps glTF y-up positions). */
function raised(m: M, dz: number, fn: (t: M) => void) {
  const t = mats()
  fn(t)
  for (const k of Object.keys(t) as (keyof M)[]) {
    const a = t[k], b = m[k]
    for (let i = 0; i < a.pos.length; i += 3) b.pos.push(a.pos[i], a.pos[i + 1] + dz, a.pos[i + 2])
    b.nrm.push(...a.nrm); b.uv.push(...a.uv)
  }
}

const R4 = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
const quad = (p: Part, f: F, s0: number, s1: number, o: number, z0: number, z1: number) =>
  face(p, [P(f, s0, o, z0), P(f, s1, o, z0), P(f, s1, o, z1), P(f, s0, o, z1)], N(f, 0, 1, 0))
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, top = true) {
  const r = R4(x0, x1, y0, y1)
  walls(p, r, z0, z1)
  if (top) cap(p, r, z1)
}

// --- swept roofs through rings of points (corners lifted) ---
type Ring = { hx: number; hy: number; z: number; lift: number; out: number }
let FR = [0, 0.15, 0.5, 0.85], LF = [1, 0.3, 0, 0.3]
const setSweep = (det: boolean) => { FR = det ? [0, 0.15, 0.5, 0.85] : [0, 0.22, 0.78]; LF = det ? [1, 0.3, 0, 0.3] : [1, 0.1, 0.1] }
function ringPts(cx: number, cy: number, r: Ring): V3[] {
  const C: XY[] = [[-r.hx, -r.hy], [r.hx, -r.hy], [r.hx, r.hy], [-r.hx, r.hy]]
  const pts: V3[] = []
  for (let e = 0; e < 4; e++) {
    const a = C[e], b = C[(e + 1) % 4]
    FR.forEach((t, i) => {
      let x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t
      if (i === 0) { x += Math.sign(x) * r.out; y += Math.sign(y) * r.out }
      pts.push([cx + x, cy + y, r.z + r.lift * LF[i]])
    })
  }
  return pts
}
function sweptRoof(m: M, cx: number, cy: number, rings: Ring[], soffitZ?: number) {
  const R = rings.map((r) => ringPts(cx, cy, r))
  for (let k = 0; k < R.length - 1; k++) {
    const A = R[k], B = R[k + 1], n = A.length
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n
      face(m.tile, [A[i], A[j], B[j], B[i]], [(A[i][0] + A[j][0]) / 2 - cx, (A[i][1] + A[j][1]) / 2 - cy, 6])
    }
  }
  const E = R[0], n = E.length
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n
    const dn: V3 = [(E[i][0] + E[j][0]) / 2 - cx, (E[i][1] + E[j][1]) / 2 - cy, 0]
    face(m.red, [E[i], E[j], [E[j][0], E[j][1], E[j][2] - 0.3], [E[i][0], E[i][1], E[i][2] - 0.3]], dn) // red fascia
    if (soffitZ !== undefined) face(m.red, [[E[i][0], E[i][1], E[i][2] - 0.3], [E[j][0], E[j][1], E[j][2] - 0.3], [cx + (E[j][0] - cx) * 0.6, cy + (E[j][1] - cy) * 0.6, soffitZ], [cx + (E[i][0] - cx) * 0.6, cy + (E[i][1] - cy) * 0.6, soffitZ]], [0, 0, -1])
  }
}
/** A gallery roof: hipped, the ridge along the longer side. */
function galleryRoof(m: M, x0: number, x1: number, y0: number, y1: number, ze: number, zr: number, det: boolean) {
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, hx = (x1 - x0) / 2, hy = (y1 - y0) / 2
  const alongX = hx >= hy
  const top: Ring = alongX ? { hx: hx - hy * 0.8, hy: 0.1, z: zr, lift: 0, out: 0 } : { hx: 0.1, hy: hy - hx * 0.8, z: zr, lift: 0, out: 0 }
  sweptRoof(m, cx, cy, [{ hx, hy, z: ze, lift: 0.55, out: 0.25 }, { hx: hx * 0.8 + (alongX ? 0 : 0), hy: hy * 0.75, z: ze + (zr - ze) * 0.4, lift: 0.08, out: 0 }, top], det ? ze - 0.5 : undefined)
  if (det) {
    const L = alongX ? hx - hy * 0.8 : hy - hx * 0.8
    if (alongX) box(m.tile, cx - L, cx + L, cy - 0.18, cy + 0.18, zr - 0.05, zr + 0.25)
    else box(m.tile, cx - 0.18, cx + 0.18, cy - L, cy + L, zr - 0.05, zr + 0.25)
  }
}

const PLAT = 0.9
// central hall
const HALL = { x: 5.6, y0: -4.6, y1: 4.4 } // the core walls
const MOK = { x: 7.6, y0: -6.4, y1: 6.0 } // the pent roof's columns
// galleries
const GAL = { y0: -5.8, y1: 0.6, x0: 9.0, x1: 19.0 } // side galleries (each side)
const PAV = { c: 21.75, hx: 2.9, y0: -5.8, y1: 0.8 } // corner pavilions
const FWD = { x0: 19.6, x1: 24.0, y0: -12.6, y1: -5.8 } // forward wings
const TAIL = { hx: 4.2, y0: 4.4, ym: 12.5, y1: 20.6 }
// Floor levels (the top of each part's platform), metres above the model's
// base, from the map's drawn terrain under each part: its highest ground
// there, so no floor sits under the terrain (see the header).
const LV = { hall: 3.4, hallRear: 3.6, galL: 3.0, galR: 2.4, pavL: 3.0, pavR: 1.65, fwdL: 2.2, fwdR: 1.1, tail1: 4.15, tail2: 5.25 }
const STEPS = 7

function columns(m: M, f: F, s0: number, s1: number, o: number, pitch: number, z0: number, z1: number, det: boolean) {
  const n = Math.max(1, Math.round((s1 - s0) / pitch))
  for (let j = 0; j <= n; j++) {
    const s = s0 + ((s1 - s0) * j) / n
    fbox(m.red, f, s - 0.18, s + 0.18, o - 0.36, o, z0, z1, det ? 'b' : 'bt')
  }
}

/** A two-storey open gallery: columns below, a white upper storey with a railed deck, a hipped roof. */
function gallery(m: M, x0: number, x1: number, y0: number, y1: number, det: boolean, base: number, ends = '') {
  const F4 = faces(x0, x1, y0, y1)
  box(m.stone, x0 - 0.3, x1 + 0.3, y0 - 0.3, y1 + 0.3, base, PLAT)
  for (const k of ['S', 'E', 'N', 'W'] as const) {
    const { f, L } = F4[k]
    if (ends.includes(k)) continue
    columns(m, f, 0.2, L - 0.2, 0, det ? 1.8 : 4.2, PLAT, 3.6, det)
  }
  // the upper deck, its red edge and railing
  const dk = R4(x0, x1, y0, y1)
  walls(m.red, dk, 3.6, 3.9)
  cap(m.red, dk, 3.9)
  cap(m.red, dk, 3.6, false)
  for (const k of ['S', 'E', 'N', 'W'] as const) {
    const { f, L } = F4[k]
    if (ends.includes(k)) continue
    fbox(m.red, f, 0, L, -0.1, 0, 4.6, 4.72, 'b')
  }
  // the upper storey, set back
  const ix0 = x0 + 0.9, ix1 = x1 - 0.9, iy0 = y0 + 0.9, iy1 = y1 - 0.9
  walls(m.white, R4(ix0, ix1, iy0, iy1), 3.9, 5.6)
  const I4 = faces(ix0, ix1, iy0, iy1)
  for (const k of ['S', 'E', 'N', 'W'] as const) {
    const { f, L } = I4[k]
    fbox(m.red, f, 0, L, 0, 0.06, 5.25, 5.6, 'bk')
    if (det) {
      const n = Math.max(1, Math.round(L / 2.2)), pt = L / n
      for (let j = 0; j <= n; j++) fbox(m.red, f, j * pt - 0.1, j * pt + 0.1, 0, 0.08, 3.9, 5.6, 'bk')
      for (let j = 0; j < n; j++) quad(m.win, f, j * pt + 0.4, (j + 1) * pt - 0.4, 0.05, 4.3, 5.0)
    } else quad(m.win, f, 0.6, L - 0.6, 0.05, 4.3, 5.0)
  }
  galleryRoof(m, x0 - 0.5, x1 + 0.5, y0 - 0.5, y1 + 0.5, 5.8, 6.9, det)
}

function hall(m: M, det: boolean, base: number) {
  // the stone platform, a terrace a step higher behind the hall where the
  // ground rises, and the flight of steps down toward the pond
  box(m.stone, -MOK.x - 1.2, MOK.x + 1.2, MOK.y0 - 1.2, HALL.y1 + 0.2, base, PLAT)
  box(m.stone, -MOK.x - 1.2, MOK.x + 1.2, HALL.y1 + 0.2, MOK.y1 + 1.0, base, PLAT + LV.hallRear - LV.hall)
  for (let i = 0; i < STEPS; i++) box(m.stone, -2.4, 2.4, MOK.y0 - 1.2 - (i + 1) * 0.35, MOK.y0 - 1.2 - i * 0.35, base, PLAT - 0.2 * (i + 1), true)
  // pent-roof columns and the pent roof
  const M4 = faces(-MOK.x, MOK.x, MOK.y0, MOK.y1)
  for (const k of ['S', 'E', 'N', 'W'] as const) { const { f, L } = M4[k]; columns(m, f, 0, L, 0.18, det ? 2.5 : L / 4, PLAT, 4.0, det) }
  sweptRoof(m, 0, (MOK.y0 + MOK.y1) / 2, [
    { hx: MOK.x + 1.0, hy: (MOK.y1 - MOK.y0) / 2 + 1.0, z: 4.1, lift: 0.4, out: 0.2 },
    { hx: HALL.x, hy: (HALL.y1 - HALL.y0) / 2, z: 5.3, lift: 0, out: 0 },
  ], 3.9)
  // the core: red below with the great doors, white above in a red frame
  const H = R4(-HALL.x, HALL.x, HALL.y0, HALL.y1)
  walls(m.red, H, PLAT, 5.3)
  walls(m.white, H, 5.3, 8.9)
  const H4 = faces(-HALL.x, HALL.x, HALL.y0, HALL.y1)
  for (const k of ['S', 'E', 'N', 'W'] as const) {
    const { f, L } = H4[k]
    const bays = k === 'S' || k === 'N' ? 5 : 3, pt = L / bays
    for (let j = 0; j <= bays; j++) fbox(m.red, f, j * pt - 0.2, j * pt + 0.2, 0, 0.14, 5.3, 8.9, 'bk')
    fbox(m.red, f, 0, L, 0, 0.12, 8.5, 8.9, 'bk')
    fbox(m.red, f, 0, L, 0, 0.12, 5.3, 5.6, 'bk')
    for (let j = 0; j < bays; j++) quad(m.win, f, j * pt + 0.6, (j + 1) * pt - 0.6, 0.06, 6.5, 7.6)
    if (k === 'S') {
      quad(m.win, f, L / 2 - 1.6, L / 2 + 1.6, 0.05, PLAT, 4.0)
      if (det) for (const s of [L / 2 - 4.6, L / 2 + 3.0]) quad(m.win, f, s, s + 1.6, 0.05, PLAT, 3.6)
    }
    if (det) for (let s = 0.3; s < L; s += 0.7) fbox(m.gold, f, s - 0.08, s + 0.08, 0.12, 0.3, 8.9, 9.1, 'bk') // bracket ends
  }
  // the hip-and-gable roof: swept skirt, then the gable over it
  const cy = (HALL.y0 + HALL.y1) / 2
  const GX = 6.4, GY = 3.0, ZG = 11.3, ZR = 13.1
  sweptRoof(m, 0, cy, [
    { hx: 9.7, hy: 8.0, z: 9.5, lift: 1.1, out: 0.6 },
    { hx: 8.2, hy: 5.6, z: 10.15, lift: 0.2, out: 0 },
    { hx: GX, hy: GY, z: ZG, lift: 0, out: 0 },
  ], 8.9)
  // the gable: two steep planes to the ridge and the gable triangles
  for (const sy of [-1, 1]) face(m.tile, [[-GX - 0.3, cy + sy * (GY + 0.15), ZG - 0.1], [GX + 0.3, cy + sy * (GY + 0.15), ZG - 0.1], [GX + 0.3, cy, ZR], [-GX - 0.3, cy, ZR]], [0, sy, 1])
  for (const sx of [-1, 1]) {
    const tri: V3[] = [[sx * GX, cy - GY, ZG], [sx * GX, cy + GY, ZG], [sx * GX, cy, ZR - 0.15]]
    face(m.white, tri, [sx, 0, 0])
    const g = frame([sx * (GX + 0.02), cy - sx * (GY + 0.15)], [0, sx]) // s along y, o out (x)
    slab(m.red, g, [[0, ZG - 0.15], [0.3, ZG - 0.15], [GY + 0.15, ZR - 0.05], [2 * GY, ZG - 0.15], [2 * GY + 0.3, ZG - 0.15], [GY + 0.15, ZR + 0.25]], 0, 0.12)
  }
  box(m.tile, -GX - 0.6, GX + 0.6, cy - 0.3, cy + 0.3, ZR - 0.15, ZR + 0.35)
  // the phoenixes: gold birds on the ridge ends, facing each other
  for (const sx of [-1, 1]) {
    const g = frame([sx * (GX + 0.1), cy], [-sx, 0]) // s inward along the ridge, o across it
    const bird: XY[] = [[0, ZR + 0.35], [0.9, ZR + 0.35], [1.0, ZR + 0.9], [1.25, ZR + 1.25], [1.0, ZR + 1.3], [0.75, ZR + 0.95], [0.4, ZR + 1.0], [-0.35, ZR + 1.9], [-0.15, ZR + 1.0]]
    slab(m.gold, g, bird, -0.15, 0.15)
  }
}

function pavilion(m: M, cx: number, det: boolean, base: number) {
  const x0 = cx - PAV.hx, x1 = cx + PAV.hx, y0 = PAV.y0, y1 = PAV.y1, cy = (y0 + y1) / 2
  box(m.stone, x0 - 0.3, x1 + 0.3, y0 - 0.3, y1 + 0.3, base, PLAT)
  const F4 = faces(x0, x1, y0, y1)
  for (const k of ['S', 'E', 'N', 'W'] as const) { const { f, L } = F4[k]; columns(m, f, 0.2, L - 0.2, 0, L / 2, PLAT, 3.6, det) }
  walls(m.red, R4(x0, x1, y0, y1), 3.6, 3.9); cap(m.red, R4(x0, x1, y0, y1), 3.6, false)
  // the lower roof round the pavilion, then the upper storey
  sweptRoof(m, cx, cy, [
    { hx: PAV.hx + 0.7, hy: (y1 - y0) / 2 + 0.7, z: 5.8, lift: 0.4, out: 0.2 },
    { hx: PAV.hx - 0.9, hy: (y1 - y0) / 2 - 0.9, z: 6.6, lift: 0, out: 0 },
  ], det ? 5.4 : undefined)
  const u = R4(x0 + 0.9, x1 - 0.9, y0 + 0.9, y1 - 0.9)
  walls(m.white, R4(x0 + 0.9, x1 - 0.9, y0 + 0.9, y1 - 0.9), 3.9, 8.5)
  walls(m.red, R4(x0 + 0.5, x1 - 0.5, y0 + 0.5, y1 - 0.5), 6.6, 6.75)
  cap(m.red, R4(x0 + 0.5, x1 - 0.5, y0 + 0.5, y1 - 0.5), 6.75)
  void u
  const U4 = faces(x0 + 0.9, x1 - 0.9, y0 + 0.9, y1 - 0.9)
  for (const k of ['S', 'E', 'N', 'W'] as const) {
    const { f, L } = U4[k]
    fbox(m.red, f, -0.3, L + 0.3, 0.3, 0.42, 7.3, 7.42, 'b') // balcony rail
    quad(m.win, f, 0.5, L - 0.5, 0.05, 7.1, 8.1)
    fbox(m.red, f, 0, L, 0, 0.08, 8.2, 8.5, 'bk')
  }
  sweptRoof(m, cx, cy, [
    { hx: PAV.hx + 0.2, hy: (y1 - y0) / 2 + 0.2, z: 8.8, lift: 0.5, out: 0.25 },
    { hx: PAV.hx - 1.0, hy: (y1 - y0) / 2 - 1.0, z: 9.6, lift: 0.1, out: 0 },
    { hx: 0.15, hy: 0.15, z: 10.6, lift: 0, out: 0 },
  ], det ? 8.5 : undefined)
  // the finial (hoju)
  box(m.gold, cx - 0.2, cx + 0.2, cy - 0.2, cy + 0.2, 10.5, 11.2)
  box(m.gold, cx - 0.35, cx + 0.35, cy - 0.35, cy + 0.35, 11.2, 11.7)
}

function tail(m: M, y0: number, y1: number, det: boolean, base: number, last: boolean) {
  const x0 = -TAIL.hx, x1 = TAIL.hx
  box(m.stone, x0 - 0.5, x1 + 0.5, y0, y1 + (last ? 0.5 : 0), base, PLAT)
  walls(m.white, R4(x0, x1, y0, y1), PLAT, 4.1)
  const F4 = faces(x0, x1, y0, y1)
  for (const k of (last ? ['E', 'N', 'W'] : ['E', 'W']) as ('E' | 'N' | 'W')[]) {
    const { f, L } = F4[k]
    const n = Math.max(1, Math.round(L / 2.4)), pt = L / n
    for (let j = 0; j <= n; j++) fbox(m.red, f, j * pt - 0.15, j * pt + 0.15, 0, 0.12, PLAT, 4.1, 'bk')
    fbox(m.red, f, 0, L, 0, 0.1, 2.9, 3.1, 'bk')
    for (let j = 0; j < n; j++) quad(det ? m.win : m.red, f, j * pt + 0.4, (j + 1) * pt - 0.4, 0.05, 3.15, 3.95)
  }
  galleryRoof(m, x0 - 0.7, x1 + 0.7, y0, y1 + (last ? 0.7 : 0.4), 4.3, 6.0, det)
  if (last) for (let i = 0; i < 4; i++) box(m.stone, x1 + 0.5, x1 + 1.7, y0 - (i + 1) * 0.35, y0 - i * 0.35, base, PLAT - (LV.tail2 - LV.tail1) * (i + 1) / 5) // steps down to the front run
}

function build(det: boolean): M {
  const m = mats()
  setSweep(det)
  const at = (floor: number, fn: (t: M, base: number) => void) => raised(m, floor - PLAT, (t) => fn(t, PLAT - floor))
  at(LV.hall, (t, b) => hall(t, det, b))
  for (const sx of [-1, 1]) {
    const L = sx < 0
    at(L ? LV.galL : LV.galR, (t, b) => gallery(t, L ? -GAL.x1 : GAL.x0, L ? -GAL.x0 : GAL.x1, GAL.y0, GAL.y1, det, b))
    at(L ? LV.fwdL : LV.fwdR, (t, b) => gallery(t, L ? -FWD.x1 : FWD.x0, L ? -FWD.x0 : FWD.x1, FWD.y0, FWD.y1, det, b, 'N'))
    at(L ? LV.pavL : LV.pavR, (t, b) => pavilion(t, sx * PAV.c, det, b))
  }
  at(LV.tail1, (t, b) => tail(t, TAIL.y0 + 2.6, TAIL.ym, det, b, false))
  at(LV.tail2, (t, b) => tail(t, TAIL.ym, TAIL.y1, det, b, true))
  return m
}

function write(m: M, det: boolean) {
  const parts = [
    { part: m.red, material: finish('byodo-vermilion', 0xc0362c) },
    { part: m.white, material: finish('byodo-white', 0xece9e2) },
    { part: m.tile, material: finish('byodo-tile', 0x7b8294) },
    { part: m.gold, material: finish('byodo-gold', 0xd6a83a) },
    { part: m.win, material: PALETTE.window },
    { part: m.stone, material: finish('byodo-stone', 0x9c9a94) },
  ].filter((x) => x.part.triangles > 0)
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb('Byodo-In Temple', parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING, height: 15 })
  const [maxT, maxB] = det ? [40000, 1_500_000] : [3000, 250_000]
  console.log(parts.map((x) => `${x.material.name}:${x.part.triangles}`).join(' '))
  if (triangles > maxT || glb.length > maxB) throw new Error(`${ID}${det ? ' detail' : ''}: budget exceeded: ${triangles} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url).pathname
  Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}
if (import.meta.main) for (const det of [false, true]) write(build(det), det)
