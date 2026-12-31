/**
 * Burgwin-Wright House, 224 Market Street, Wilmington, North Carolina
 * (1770-71), built on the walls of the old town jail. OSM way/974385224.
 * The kitchen house behind and the garden walls are separate and left out.
 *
 * Frame: x east, y north, turned to bearing -5.3; the front faces north to
 * Market Street. The origin is the centroid of the OSM outline. y = 0 of the
 * GLB is 7.3 m NAVD88, the garden at the foot of the west wall; the front yard
 * is 1.2 m above it, Third Street up to 3.5 and the back yard about 3.8.
 *
 * MEASURED, USGS 3DEP lidar NC_HurFlo_NOAA_14_2020: north eave 10.55, south
 * eave 9.9, main ridge 13.4, front gable 12.0, rear wing's eaves 10.95 and
 * ridge 12.9, chimneys about 14.6, all yards. The lidar sits 0.3 m east and
 * 0.65 m north of the OSM outline; the model follows OSM. The scan shows a
 * shelf about a metre wide below the eaves, front and rear, that no photo
 * has: taken for scaffolding and left out.
 * The rear wing is 6.4 m wide in the lidar and on the NAIP orthophoto. OSM
 * draws it 2.4 m wider to the west; the model follows the lidar.
 * MEASURED from the 2015 front photo against the lidar: both porch floors,
 * six columns to a storey and their spacing, railings, windows, door, steps.
 * MEASURED from PhC_236_017 against the lidar: porch depth, east windows.
 *
 * PHOTOS (evidence)
 * - Burgwin-Wright House, Wilmington, North Carolina.jpg and House 8x10.jpg,
 *   Burgwinwrighthouse, CC BY-SA 4.0 (front, 2015)
 *   https://commons.wikimedia.org/wiki/File:Burgwin-Wright_House,_Wilmington,_North_Carolina.jpg
 *   https://commons.wikimedia.org/wiki/File:House_8x10.jpg
 * - Frances Benjamin Johnston, Carnegie Survey of the Architecture of the
 *   South, 1935-38, public domain (front, north-east, door)
 *   https://www.loc.gov/pictures/item/2017888656/
 *   https://www.loc.gov/pictures/item/2017888657/
 * - PhC_236_017, State Archives of North Carolina, no known copyright
 *   restrictions (east side, about 1930)
 *   https://www.flickr.com/photos/north-carolina-state-archives/54617587933/
 * - USGS NAIP orthophoto, public domain (roofs)
 *
 * The porch had round Ionic columns and turned balusters in the 1930s; the
 * model has the square fluted posts and plain balusters of the 2015 photo.
 * ESTIMATED: the west side's windows, mirrored from the east side of the main
 * block. NOT PHOTOGRAPHED: the rear, left plain. One masonry colour stands
 * for the sandstone base, the brown piers and the brick chimneys. No night
 * photo: only the windows are lit.
 */
import { join } from 'node:path'
import { balustrade } from './ilm-bellamy-mansion'
import { archRing, arched, at, band, bar, box, east, north, plate, prism, rect, ring, south, west, type Face, type XY } from './ilm-thalian-hall'
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

const CX = -0.72 // the front's axis
const XW = -8.69, XE = 7.25, YW = 5.5, YS = -4.6 // main block's walls
const YC = 8.35, YF = 8.55 // porch columns; face of the entablature
const G = 1.2, FL = 3.55, F2 = 7.35 // front yard, porch floors
const EN = 10.55, ES = 9.9, BRK = 12.2, RIDGE = 13.4 // eaves, change of pitch, ridge
const RN = 8.9, BN = 4.55, RY = 2.55, BS = 0.65, RS = -4.85
const WW = 1.15, WY = -10.8, WE = 10.95, WR = 12.9, WRX = 4.2 // rear wing
const COL = [2.12, 4.95, 7.72]

function build(D: boolean) {
  const white = new Part(), siding = new Part(), roof = new Part(), win = new Part(), green = new Part(), stone = new Part()
  const N = north(0, YW), E = east(XE, 0), W = west(XW, 0)
  const seg = D ? 10 : 8
  /** Height of the main roof at y. */
  const zr = (y: number) => {
    const p: XY[] = [[RS, ES], [BS, BRK], [RY, RIDGE], [BN, BRK], [RN, EN]]
    for (let i = 0; i < 4; i++) if (y <= p[i + 1][0]) return p[i][1] + ((y - p[i][0]) / (p[i + 1][0] - p[i][0])) * (p[i + 1][1] - p[i][1])
    return EN
  }

  // --- the jail's stone base and the clapboard house on it
  const Z1 = FL - 0.26
  const base: XY[] = [[XW, YS], [WW, YS], [WW, WY], [XE, WY], [XE, YW], [XW, YW]]
  const lv = (z: number): V3[] => base.map(([x, y]) => [x, y, z])
  stone.loft([lv(0), lv(Z1)])
  siding.quad([XE, YW, Z1], [XW, YW, Z1], [XW, YW, zr(YW)], [XE, YW, zr(YW)])
  siding.quad([XW, YS, Z1], [WW, YS, Z1], [WW, YS, zr(YS)], [XW, YS, zr(YS)])
  siding.quad([WW, YS, Z1], [WW, WY, Z1], [WW, WY, WE], [WW, YS, WE])
  // Gable ends run on over the porch as a sliver above its entablature.
  const gable = (f: Face, k: number, y0: number) => {
    const ys = [y0, BS, RY, BN, YW], q: XY[] = [[k * y0, Z1], [k * YW, Z1], ...ys.reverse().map((y): XY => [k * y, zr(y)])]
    plate(siding, f, k > 0 ? q : [...q].reverse(), 0)
    const p: XY[] = [[k * YW, 10.2], [k * YF, 10.2], [k * YF, zr(YF)], [k * YW, zr(YW)]]
    plate(siding, f, k > 0 ? p : p.reverse(), 0)
  }
  gable(W, -1, YS); gable(E, 1, YS)
  // Rear wing: the east wall carries on flush, its gable faces south.
  siding.quad([XE, WY, Z1], [XE, YS, Z1], [XE, YS, WE], [XE, WY, WE])
  siding.tri([XE, YS, zr(YS)], [XE, -2.3, zr(-2.3)], [XE, YS, WE])
  siding.tri([WW, -2.3, zr(-2.3)], [WW, YS, zr(YS)], [WW, YS, WE]) // the wing above the main roof's back slope
  siding.tri([WW, -2.3, zr(-2.3)], [WW, YS, WE], [WW, -2.3, WE])
  const S = south(0, WY)
  plate(siding, S, [[WW, Z1], [XE, Z1], [XE, WE], [WRX, WR], [WW, WE]], 0)

  // --- windows with louvred shutters
  const window_ = (f: Face, s: number, z0: number, z1: number, r: number, open: boolean) => {
    plate(win, f, rect(s - r, s + r, z0, z1), 0.05)
    for (const k of [-1, 1]) {
      bar(green, f, s + k * (r + 0.3) - 0.21, s + k * (r + 0.3) + 0.21, z0 - 0.04, z1 + 0.04, 0.1)
      if (D) bar(white, f, s + k * (r + 0.04) - 0.05, s + k * (r + 0.04) + 0.05, z0, z1, 0.08)
    }
    if (!D) return
    bar(white, f, s - r - 0.09, s + r + 0.09, z1, z1 + 0.13, 0.12)
    bar(white, f, s - r - 0.09, s + r + 0.09, z0 - 0.1, z0, 0.14)
    bar(white, f, s - r, s + r, (z0 + z1) / 2 - 0.035, (z0 + z1) / 2 + 0.035, 0.09, 0.05)
    if (open) for (const k of [-1, 1]) bar(white, f, s + (k * r) / 3 - 0.02, s + (k * r) / 3 + 0.02, z0, z1, 0.08, 0.05)
  }
  for (const x of [-5.97, -3.45, 3.45, 5.97]) {
    window_(N, -(CX + x), FL + 0.72, FL + 2.7, 0.47, true)
    window_(N, -(CX + x), F2 + 0.72, F2 + 2.4, 0.45, true)
  }
  for (const y of [3.0, 0.1]) for (const [f, s] of [[E, y], [W, -y]] as [Face, number][]) { window_(f, s, FL + 0.85, FL + 2.5, 0.42, false); window_(f, s, F2 + 0.75, F2 + 2.3, 0.42, false) }
  for (const y of [-5.4, -8.5]) { window_(E, y, FL + 0.85, FL + 2.5, 0.42, false); window_(E, y, F2 + 0.75, F2 + 2.3, 0.42, false) }

  // --- front door: fanlight in an arch that breaks the entablature, sidelights between pilasters
  {
    const c = -CX, b = (s0: number, s1: number, z0: number, z1: number, d: number) => bar(white, N, c + s0, c + s1, FL + z0, FL + z1, d)
    bar(green, N, c - 0.48, c + 0.48, FL, FL + 2.24, 0.08)
    if (D) for (const k of [-1, 1]) for (const [z0, z1] of [[0.25, 0.8], [0.95, 1.55], [1.68, 2.08]]) bar(green, N, c + k * 0.22 - 0.15, c + k * 0.22 + 0.15, FL + z0, FL + z1, 0.12, 0.08)
    plate(win, N, arched(c, 0.45, FL + 2.4, FL + 2.45, seg), 0.05)
    archRing(white, N, c, FL + 2.45, 0.45, 0.68, 0.22, seg)
    for (const k of [-1, 1]) {
      plate(win, N, rect(c + k * 1.42 - 0.22, c + k * 1.42 + 0.22, FL + 0.85, FL + 2.2), 0.05)
      for (const s of D ? [0.63, 0.93, 1.86] : [0.8, 1.86]) b(k * s - (D ? 0.12 : 0.26), k * s + (D ? 0.12 : 0.2), 0, 2.4, 0.16)
      b(Math.min(k * 0.68, k * 2.05), Math.max(k * 0.68, k * 2.05), 2.4, 2.68, 0.26)
      if (D) { b(Math.min(k * 0.68, k * 2.15), Math.max(k * 0.68, k * 2.15), 2.68, 2.78, 0.38); b(k * 1.42 - 0.26, k * 1.42 + 0.26, 0, 0.8, 0.08); b(k * 1.42 - 0.02, k * 1.42 + 0.02, 0.85, 2.2, 0.08) }
    }
    b(-0.6, 0.6, 2.24, 2.4, 0.2)
    // Glazed door on the upper porch.
    plate(win, N, rect(c - 0.42, c + 0.42, F2 + 0.1, F2 + 2.0), 0.05)
    for (const k of [-1, 1]) bar(white, N, c + k * 0.55 - 0.13, c + k * 0.55 + 0.13, F2, F2 + 2.05, 0.12)
    bar(white, N, c - 0.75, c + 0.75, F2 + 2.0, F2 + 2.24, 0.18)
  }

  // --- openings in the stone base under the porch
  bar(green, N, -CX - 4.6, -CX - 3.7, G, G + 2.05, 0.07)
  bar(green, N, -CX + 6.4, -CX + 7.25, G, G + 2.05, 0.07)
  bar(green, N, -CX + 3.75, -CX + 4.75, G + 0.7, G + 1.95, 0.07)
  bar(green, N, -CX - 7.1, -CX - 6.3, G + 0.7, G + 1.95, 0.07)
  if (D) { // the old jail's squared blocks, in courses between the openings
    const free: XY[] = [[-7.9, -7.2], [-6.2, -4.7], [-3.6, -2.3], [2.3, 3.65], [4.85, 6.3], [7.35, 7.9]]
    for (const [a, b] of free) for (let r = 0; r < 4; r++) {
      const n = Math.max(1, Math.round((b - a) / 0.75)), w = (b - a) / n, o = r % 2 && n > 1 ? w / 2 : 0
      for (let i = 0; i < n + (o ? 1 : 0); i++) {
        const s0 = Math.max(a, a + i * w - o), s1 = Math.min(b, a + (i + 1) * w - o)
        bar(stone, N, -CX + s0 + 0.03, -CX + s1 - 0.03, G + r * 0.5 + 0.03, G + (r + 1) * 0.5 - 0.03, 0.06)
      }
    }
  }

  // --- the porch: piers, two floors, twelve square posts, railings
  const x0 = CX - 7.95, x1 = CX + 7.95
  for (const k of [-1, 1]) for (const c of COL) stone.loft([ring([CX + k * c, YC - 0.12], c < 3 ? 0.3 : 0.4, 0), ring([CX + k * c, YC - 0.12], c < 3 ? 0.3 : 0.4, Z1)])
  box(white, x0, x1, YW, YF + 0.15, Z1, FL, 's')
  box(white, x0, x1, YW, YF, F2 - 0.32, F2, 's')
  band(white, [[x1, YW], [x1, YF], [x0, YF], [x0, YW]], F2 - 0.1, F2, 0.1)
  const post = (x: number, z0: number, z1: number, h: number) => {
    const c: XY = [x, YC]
    white.loft([ring(c, h, z0), ring(c, h * 0.9, z1)])
    white.loft([ring(c, h + 0.07, z0), ring(c, h + 0.07, z0 + 0.17)]); white.cap(ring(c, h + 0.07, z0 + 0.17), true)
    white.loft([ring(c, h * 0.9, z1 - 0.26), ring(c, h + 0.08, z1 - 0.1), ring(c, h + 0.08, z1)])
    if (D) for (const f of [north(x, YC + h * 0.94), south(x, YC - h * 0.94), east(x + h * 0.94, YC), west(x - h * 0.94, YC)]) // flutes, as ribs
      for (const s of [-0.66, 0, 0.66]) bar(white, f, s * h - 0.03, s * h + 0.03, z0 + 0.17, z1 - 0.26, 0.03, -0.03)
  }
  const gap = D ? 0.22 : 0
  for (const k of [-1, 1]) {
    for (const c of COL) { post(CX + k * c, FL, F2 - 0.32, 0.18); post(CX + k * c, F2, 9.85, 0.16) }
    const xs = COL.map((c) => CX + k * c)
    for (const [z, h] of [[FL, 0.96], [F2, 0.93]]) {
      balustrade(white, [xs[0] + k * 0.18, YC, z], [xs[1] - k * 0.18, YC, z], h, gap, 0.07)
      balustrade(white, [xs[1] + k * 0.18, YC, z], [xs[2] - k * 0.18, YC, z], h, gap, 0.07)
      balustrade(white, [xs[2], YC - 0.18, z], [xs[2], YW + 0.02, z], h, gap, 0.07)
    }
  }
  balustrade(white, [CX - COL[0] + 0.16, YC, F2], [CX + COL[0] - 0.16, YC, F2], 0.93, gap, 0.07)
  // The low wall and its slatted opening at the Third Street end.
  box(stone, x1 - 0.35, x1 - 0.05, YW, YC - 0.5, 0, FL - 1.0, 'bns')
  balustrade(white, [x1 - 0.2, YW, FL - 1.0], [x1 - 0.2, YC - 0.5, FL - 1.0], 0.76, gap, 0.07)

  // --- entablature, porch ceiling, dentilled cornice
  box(white, x0, x1, YF - 0.42, YF, 9.85, EN, 'tb')
  white.quad([x0, YF, 9.85], [x1, YF, 9.85], [x1, YF - 0.42, 9.85], [x0, YF - 0.42, 9.85])
  for (const x of [x0, x1 - 0.35]) { box(white, x, x + 0.35, YW, YF - 0.42, 9.85, 10.35, 'tnsb'); white.quad([x, YF - 0.42, 9.85], [x + 0.35, YF - 0.42, 9.85], [x + 0.35, YW, 9.85], [x, YW, 9.85]) }
  white.quad([x0, YF - 0.42, 10.1], [x1, YF - 0.42, 10.1], [x1, YW, 10.1], [x0, YW, 10.1])
  band(white, [[x1, YW + 0.05], [x1, YF], [x0, YF], [x0, YW + 0.05]], 10.33, EN - 0.02, 0.33, false, 0.24)
  const F = north(0, YF)
  if (D) for (let i = 0; i <= 52; i++) { const s = -x1 + 0.1 + (i * (x1 - x0 - 0.2)) / 52; bar(white, F, s - 0.07, s + 0.07, 10.15, 10.33, 0.14) }
  // Gable over the middle bay.
  const GH = 2.5, GZ = 12.0
  {
    const c = -CX, t = 0.3, sl = (GZ - EN) / GH
    plate(white, F, [[c - GH, EN - 0.03], [c + GH, EN - 0.03], [c, GZ]], 0.02)
    for (const k of [-1, 1]) {
      const q: XY[] = [[c + k * GH, EN], [c, GZ], [c, GZ - t], [c + k * (GH - t / sl), EN]]
      prism(white, F, k > 0 ? q : q.reverse(), 0.02, 0.33)
      if (D) for (let i = 0; i < 8; i++) {
        const s = 0.14 + i * 0.25, z = GZ - t - s * sl
        const m: XY[] = [[c + k * (s - 0.06), z - 0.13], [c + k * (s + 0.06), z - 0.17], [c + k * (s + 0.06), z + 0.02], [c + k * (s - 0.06), z + 0.05]]
        prism(white, F, k > 0 ? m : m.reverse(), 0.02, 0.16)
      }
    }
  }

  // --- roofs
  const rx0 = XW - 0.16, rx1 = XE + 0.16, e = 0.02
  const prof: XY[] = [[RS, ES], [BS, BRK], [RY, RIDGE], [BN, BRK], [RN, EN]]
  for (let i = 0; i < 4; i++) {
    const [a, za] = prof[i], [b, zb] = prof[i + 1]
    roof.quad([rx0, a, za + e], [rx1, a, za + e], [rx1, b, zb + e], [rx0, b, zb + e])
  }
  for (const [f, k] of [[E, 1], [W, -1]] as [Face, number][]) for (let i = 0; i < 4; i++) { // verge boards
    if (k > 0 && i === 0) continue // the wing's eave takes over here
    const [a, za] = prof[i], [b, zb] = prof[i + 1], q: XY[] = [[k * a, za - 0.22], [k * b, zb - 0.22], [k * b, zb], [k * a, za]]
    prism(white, f, k > 0 ? q : q.reverse(), 0, 0.15)
  }
  {
    const s = (BRK - ES) / (BS - RS), y = RS + (WE - ES) / s, q: XY[] = [[y, WE - 0.22], [BS, BRK - 0.22], [BS, BRK], [y, WE]]
    prism(white, E, q, 0, 0.15)
  }
  bar(white, south(0, YS), XW - 0.16, WW, ES - 0.25, ES + e, 0.25)
  {
    const yv = RN - (GZ - EN) / ((BRK - EN) / (RN - BN)), h = GZ + e, z = EN + e
    roof.tri([CX, yv, h], [CX, RN, h], [CX - GH, RN, z]); roof.tri([CX, yv, h], [CX + GH, RN, z], [CX, RN, h])
  }
  {
    const y0 = WY - 0.16, yb = RS + (WE - ES) / ((BRK - ES) / (BS - RS)), yr = BS + ((WR - BRK) / (RIDGE - BRK)) * (RY - BS)
    for (const [xe, k] of [[rx1, 1], [WW - 0.16, -1]] as XY[]) {
      const xm = xe + ((BRK - WE) / (WR - WE)) * (WRX - xe)
      const q: V3[] = [[xe, y0, WE + e], [xe, yb, WE + e], [xm, BS, BRK + e], [WRX, yr, WR + e], [WRX, y0, WR + e]]
      roof.cap(q, k > 0)
      const s0 = k > 0 ? XE : WW, r: XY[] = [[s0, WE - 0.22], [s0, WE + e], [WRX, WR + e], [WRX, WR - 0.25]]
      prism(white, S, k > 0 ? r : r.reverse(), 0, 0.16)
    }
    bar(white, E, y0, yb, WE - 0.22, WE + e, 0.16)
    bar(white, west(WW, 0), -yb, -y0, WE - 0.22, WE + e, 0.16)
  }

  // --- chimneys inside the gables, and the wing's
  for (const [a, b, c, d, z0, z1] of [[6.1, 7.1, 1.4, 3.4, 12, 14.6], [-8.55, -7.6, 1.6, 3.6, 12, 14.6], [3.5, 4.9, -10.65, -9.75, 12, 14.25]]) {
    const r = (o: number, z: number): V3[] => [[a - o, c - o, z], [b + o, c - o, z], [b + o, d + o, z], [a - o, d + o, z]]
    stone.loft([r(0, z0), r(0, z1 - 0.3), r(0.09, z1 - 0.22), r(0.09, z1)]); stone.cap(r(0.09, z1), true)
  }

  // --- the wide front steps, grey treads on white risers
  const n = D ? 15 : 7, yT = YF + 0.15, run = 3.9, w = 2.12
  for (let i = 0; i < n - 1; i++) {
    const z = G + ((FL - G) * (i + 1)) / n, zb = i ? G + ((FL - G) * i) / n : 0, y = yT + run - (run * i) / (n - 1)
    box(white, CX - w, CX + w, yT, y, zb, z, 'bs', roof)
  }
  for (const k of [-1, 1]) {
    const x = CX + k * (w + 0.02), ym = YC + 1.35, zs = (y: number) => FL - ((y - YC) / (yT + run - YC)) * (FL - G)
    for (const [a, b] of [[YC + 0.18, ym], [ym, yT + run]] as XY[]) balustrade(white, [x, a, zs(a)], [x, b, zs(b)], 0.95, gap, 0.07)
    for (const [y, h] of [[yT + run, 0.15], [ym, 0.09]] as XY[]) {
      white.loft([ring([x, y], h, h > 0.1 ? 0 : zs(y) - 0.3), ring([x, y], h, zs(y) + 1.1)])
      white.loft([ring([x, y], h, zs(y) + 1.1), ring([x, y], h + 0.05, zs(y) + 1.12), ring([x, y], h + 0.05, zs(y) + 1.2)]); white.cap(ring([x, y], h + 0.05, zs(y) + 1.2), true)
    }
  }

  return writeGlb('ilm-burgwin-wright-house', [
    { part: white, material: finish('burgwin-white', 0xfaf8f3) },
    { part: siding, material: finish('burgwin-siding', 0xe8e8e4) },
    { part: roof, material: finish('burgwin-roof', 0xa8a39d) },
    { part: win, material: PALETTE.window },
    { part: green, material: finish('burgwin-shutter', 0x4a524f) },
    { part: stone, material: finish('burgwin-stone', 0xab8b78) },
  ])
}

if (import.meta.main) {
  for (const [D, file] of [[false, 'ilm-burgwin-wright-house.glb'], [true, 'ilm-burgwin-wright-house.detail.glb']] as const) {
    const glb = build(D)
    await Bun.write(join(import.meta.dir, '../models', file), glb)
    console.log(file, glb.length)
  }
}
