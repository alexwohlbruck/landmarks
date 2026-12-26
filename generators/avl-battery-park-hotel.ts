/**
 * Battery Park Hotel (1924, William L. Stoddart), now Battery Park
 * Apartments, 1 Battle Square, Asheville, North Carolina — original
 * procedural geometry, CC0-1.0.
 * bun generators/avl-battery-park-hotel.ts writes
 * models/avl-battery-park-hotel.glb (low) and .detail.glb (detail) from one
 * builder. Uses `Face`, `band`, `settle` and `save` from avl-city-hall.ts.
 *
 * Map frame: x east, y north, z up, metres. Anchor = centroid of OSM
 * way/378540370, -82.556915 35.596464; bearing -14.4. The front looks south
 * over Battle Square to the Grove Arcade. y = 0 is the ground at the
 * north-west corner, the lowest the building touches. Elevation 0.
 *
 * Identity, in order: the tall red-brick T-shaped slab; the wide white
 * bracketed eaves of its brown tiled roofs, broken in the middle by the
 * ballroom storey with three great arched windows between shields; the green
 * lattice storey under the eaves; the cream centrepiece over the belt
 * course; the tall chimney at the north-east; the arched podium wings with
 * white pergolas over their shops.
 *
 * Evidence
 * - OSM way/378540370 (building:levels 13, no height).
 * - USGS 3DEP lidar NC_Phase5_Buncombe_2017 (2017 flight), 0.5 m, read in
 *   this frame; z in this code = NAVD88 - 674.83, lowered by `settle` to the
 *   map's ground. MEASURED: eaves 49, their ridge 51.1; ballroom eaves 55.3,
 *   ridge 57.8, flat 57.1; roof house 59.8; chimney 61.9; podium roof 17.5,
 *   parapet 18.3; pergolas 16.9; west terrace 12.5; every plan edge. The
 *   lidar sits 0.9 m south of the OSM outline; the model follows OSM.
 * - Storey heights ESTIMATED from a pinhole fit of the front photo against
 *   the measured eaves: windows every 3.05 m, belt course 19.8 to 20.9.
 * - USGS NAIP: white flat roofs inside brown tile margins, grey pergolas.
 * - Photos (Wikimedia Commons):
 *   "Battery Park Hotel Front View.jpg" (Urban Versis 32, CC BY-SA 4.0) and
 *   "Battery Park Hotel, Asheville, NC (39778031893).jpg" (Warren LeMay,
 *   CC0): the front; "Battery Park Hotel building, Asheville NC Feb 2019 -
 *   Ballroom up top.jpg" (anoldent, CC BY-SA 2.0): the crown;
 *   "Battery Park Hotel Asheville 3.jpg" (Stilfehler, CC BY-SA 4.0): the
 *   east side; "Battery Park Hotel, Asheville, NC (46690371832).jpg"
 *   (Warren LeMay, CC0): the north side and chimney; "(46690370472).jpg"
 *   (Warren LeMay, CC0): the south-west and the podium;
 *   "(39778032233).jpg" (Warren LeMay, CC0): shops and pergola.
 * - Published: 1924, W. L. Stoddart (National Register).
 * - Doubts: no photo shows the stem's west side squarely; it mirrors the
 *   east side without the chimney. Shop signs and the marquee's rods are
 *   left out.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { block, cap, lathe, parapetRoof, rect, walls, type XY } from './chi-aon-center'
import { Face, band, save, settle } from './avl-city-hall'

const CX = 2 // the tower's centre line
const W = 15.6, YS = -13.4, YN = 3.9 // the front slab: half width, front, back
const ST = 7, SN = 15.36 // the stem: half width, and its north wall
const EAVE = 48.6, UP = 55 // where the two roofs' slopes start
const PS = -7.7, PN = 15.2, PW = -27.2, PE = 30.9 // the podium wings
const SHOP = -15.7 // the shops' front
const ROW = (k: number) => 22.4 + 3.05 * k
const COLS = [-12.5, -8.9, -5.3, -3.4, 0, 3.4, 5.3, 8.9, 12.5]
const SETTLE = -7.0

function build(detail: boolean) {
  Face.lite = !detail
  const brick = new Part(), trim = new Part(), win = new Part(), tile = new Part(), green = new Part(), iron = new Part()
  const SEG = detail ? 10 : 6

  /** A sash window in its white frame. */
  const sash = (f: Face, t: number, w: number, z0: number, z1: number, out = 0) => {
    f.panel(trim, t - w / 2 - 0.13, t + w / 2 + 0.13, z0 - 0.13, z1 + 0.13, out + 0.03)
    if (detail) {
      const m = (z0 + z1) / 2
      f.panel(win, t - w / 2, t + w / 2, z0, m - 0.05, out + 0.06); f.panel(win, t - w / 2, t + w / 2, m + 0.05, z1, out + 0.06)
      f.box(trim, t - w / 2 - 0.22, t + w / 2 + 0.22, z0 - 0.28, z0 - 0.13, out, out + 0.14)
    } else f.panel(win, t - w / 2, t + w / 2, z0, z1, out + 0.06)
  }
  const outline = (t: number, r: number, z0: number, sp: number, n = SEG): XY[] =>
    [[t - r, z0], [t + r, z0], ...Array.from({ length: n + 1 }, (_, i) => [t + r * Math.cos((i / n) * Math.PI), sp + r * Math.sin((i / n) * Math.PI)] as XY)]
  /** A round-headed window: stone surround, white frame, fanlight over the lights. */
  const arched = (f: Face, t: number, r: number, z0: number, sp: number, surround = 0.3, out = 0) => {
    if (surround) f.prism(trim, outline(t, r + surround, z0, sp), out, out + 0.12)
    else f.poly(trim, outline(t, r + 0.12, z0, sp), out + 0.04)
    const o = out + (surround ? 0.12 : 0.04)
    if (!detail) { f.poly(win, outline(t, r - 0.05, z0 + 0.12, sp), o + 0.03); return }
    const fan = Array.from({ length: SEG + 1 }, (_, i) => [t + (r - 0.12) * Math.cos((i / SEG) * Math.PI), sp + 0.06 + (r - 0.12) * Math.sin((i / SEG) * Math.PI)] as XY)
    f.poly(win, fan, o + 0.03)
    for (const a of [0.25, 0.5, 0.75]) { // the fan's spokes
      const c = Math.cos(a * Math.PI), s = Math.sin(a * Math.PI), w = 0.05, e = r - 0.14
      f.poly(trim, [[t + s * w, sp + 0.06 - c * w], [t + c * e + s * w, sp + 0.06 + s * e - c * w], [t + c * e - s * w, sp + 0.06 + s * e + c * w], [t - s * w, sp + 0.06 + c * w]], o + 0.06)
    }
    const k = (2 * r - 0.24) / 3
    for (let i = 0; i < 3; i++) f.panel(win, t - r + 0.12 + i * k + 0.05, t - r + 0.12 + (i + 1) * k - 0.05, z0 + 0.12, sp - 0.14, o + 0.03)
  }
  const shield = (f: Face, t: number, z: number, r: number, o = 0) => {
    const n = detail ? 12 : 8
    f.prism(trim, Array.from({ length: n }, (_, i) => [t + r * 0.72 * Math.cos((i / n) * 2 * Math.PI), z + r * Math.sin((i / n) * 2 * Math.PI)] as XY), o, o + 0.28, true)
    if (detail) f.prism(trim, Array.from({ length: n }, (_, i) => [t + r * 0.45 * Math.cos((i / n) * 2 * Math.PI), z + r * 0.68 * Math.sin((i / n) * 2 * Math.PI)] as XY), o + 0.28, o + 0.42)
  }
  const balcony = (f: Face, t: number, w: number, z: number) => {
    f.box(iron, t - w / 2, t + w / 2, z - 0.15, z, 0, 0.75, true)
    if (!detail) { f.box(iron, t - w / 2, t + w / 2, z, z + 0.75, 0.68, 0.75, true); return }
    f.box(iron, t - w / 2, t + w / 2, z + 0.78, z + 0.88, 0.66, 0.75, true)
    const n = Math.max(3, Math.round(w / 0.45))
    for (let i = 0; i <= n; i++) f.box(iron, t - w / 2 + 0.04 + (i * (w - 0.08)) / n - 0.035, t - w / 2 + 0.04 + (i * (w - 0.08)) / n + 0.035, z, z + 0.78, 0.68, 0.74, true)
  }
  /** A cream balustrade: a rail on posts and piers in the detail model, solid in the low one. */
  const rail = (a: XY, b: XY, z: number, h = 0.95) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), f = new Face([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], [(b[1] - a[1]) / L, -(b[0] - a[0]) / L])
    if (!detail) { f.box(trim, -L / 2, L / 2, z, z + h, -0.35, 0, true); return }
    f.box(trim, -L / 2, L / 2, z, z + 0.18, -0.35, 0, true)
    f.box(trim, -L / 2, L / 2, z + h - 0.2, z + h, -0.38, 0.03, true)
    const n = Math.max(1, Math.round(L / 3.4)), p = L / n
    for (let i = 0; i <= n; i++) { const t = Math.min(L / 2 - 0.35, Math.max(-L / 2 + 0.35, -L / 2 + i * p)); f.box(trim, t - 0.35, t + 0.35, z + 0.18, z + h - 0.2, -0.36, 0.01, true) }
    for (let i = 0; i < n; i++) for (let k = 1; k <= 5; k++) { const t = -L / 2 + (i + 0.1 + (k * 0.8) / 6) * p; f.box(trim, t - 0.08, t + 0.08, z + 0.18, z + h - 0.2, -0.26, -0.1, true) }
  }

  // --- the podium -------------------------------------------------------------
  const pod = rect(PW, PS, PE, PN)
  walls(brick, pod, 0, 16.9)
  walls(trim, pod, 16.9, 18.3)
  parapetRoof(trim, trim, pod, 18.3, 0.4, 0.8)
  band(trim, pod, 16.75, 17.1, 0.32)
  if (detail) band(trim, pod, 18.15, 18.33, 0.12)
  band(trim, pod, 11.6, 11.9, 0.1)
  for (const s of [-1, 1]) { // the end walls: four arches, small windows below
    const f = new Face([s < 0 ? PW : PE, (PS + PN) / 2], [s, 0])
    for (const t of [-8.4, -2.8, 2.8, 8.4]) { arched(f, t, 1.05, 12.5, 14.7, 0.16); if (s > 0) sash(f, t, 1.6, 9.6, 10.6) }
    if (detail) for (let t = -11; t <= 11; t += 1.1) f.box(trim, t - 0.14, t + 0.14, 16.45, 16.75, 0, 0.26)
  }
  { // the north wall, wings either side of the stem
    const f = new Face([0, PN], [0, 1]) // t = -x
    for (const x of [-24.4, -19.8, -15.2, 19.5, 24, 28.4]) { arched(f, -x, 1.05, 12.5, 14.7, 0.16); sash(f, -x, 1.5, 9.6, 10.7) }
    sash(f, 9.2, 1.4, 12.6, 14); f.box(trim, 7.0, 11.2, 11.6, 11.85, 0, 1.6, true) // the service door's canopy
    f.panel(iron, 8.3, 9.9, 8.7, 11.1, 0.05)
  }
  // shops, their terraces and pergolas
  for (const s of [-1, 1]) {
    const x0 = s < 0 ? PW : CX + W + 0.0, x1 = s < 0 ? CX - W : PE, f = new Face([(x0 + x1) / 2, SHOP], [0, -1]), h = (x1 - x0) / 2
    walls(trim, rect(x0, SHOP, x1, PS + 0.1), 0, 12.4); cap(trim, rect(x0, SHOP, x1, PS + 0.1), 12.4)
    band(trim, rect(x0, SHOP, x1, PS + 0.1), 12.05, 12.4, 0.15)
    if (s < 0) new Face([x0, (SHOP + PS) / 2], [-1, 0]).panel(brick, -4, 3.2, 0, 11.7, 0.04)
    f.panel(iron, -h + 0.9, h - 0.9, 9.15, 11.7, 0.03)
    for (let i = 0; i < 4; i++) { const p = (2 * h - 2.1) / 4; f.panel(win, -h + 1.05 + i * p, -h + 1.05 + (i + 1) * p - 0.15, 9.4, 11.55, 0.06) }
    rail([x0, SHOP], [x1, SHOP], 12.4)
    const side = s < 0 ? rail([x0, PS], [x0, SHOP], 12.4) : rail([x1, SHOP], [x1, PS], 12.4)
    void side
    const g = new Face([(x0 + x1) / 2, PS], [0, -1])
    for (const t of [-4.2, 0, 4.2]) arched(g, t, 1.15, 12.5, 14.5, 0.16)
    // columns in pairs, two beams, and the rafters laid across them
    const yf = SHOP + 1.2, yb = PS - 1.0, pr = detail ? 10 : 6
    const cols = [-h + 0.5, -1.6, 1.6, h - 0.5].flatMap(t => detail && Math.abs(t) < 3 ? [t] : [t]).map(t => (x0 + x1) / 2 + t)
    for (const x of cols) lathe(trim, x, yf, detail ? [[0.36, 12.4], [0.36, 12.6], [0.27, 12.75], [0.23, 15.7], [0.4, 15.9], [0.4, 16.05]] : [[0.32, 12.4], [0.26, 16.05]], pr)
    block(trim, trim, rect(x0 - 0.3, yf - 0.2, x1 + 0.3, yf + 0.2), 16.05, 16.5, 0); cap(trim, rect(x0 - 0.3, yf - 0.2, x1 + 0.3, yf + 0.2), 16.05, false)
    block(trim, trim, rect(x0 - 0.3, yb - 0.15, x1 + 0.3, yb + 0.15), 16.05, 16.5, 0)
    const n = detail ? 16 : 8
    for (let i = 0; i <= n; i++) {
      const x = x0 + (i * (x1 - x0)) / n, w = detail ? 0.1 : 0.16, r = rect(x - w, SHOP - 0.1, x + w, PS)
      walls(trim, r, 16.5, 16.9); cap(trim, r, 16.9); cap(trim, r, 16.5, false)
    }
  }
  { // the west terrace, a wedge along O. Henry Avenue
    const r: XY[] = [[PW, SHOP], [PW, 15.4], [-33.6, 15.4]]
    walls(brick, r, 0, 11.7); walls(trim, r, 11.7, 12.5); cap(trim, r, 12.5)
    rail([-33.6, 15.4], [PW, SHOP], 12.5, 0.8)
  }
  // --- the forecourt: a terrace, its balustrade and steps ----------------------
  const T0 = CX - W + 0.2, T1 = CX + W - 0.2, TY = -17.2, FL = 10.4, D = 2.4
  walls(trim, rect(T0, TY, T1, YS), 0, FL); cap(trim, rect(T0, TY, T1, YS), FL)
  rail([T0, TY], [CX - D, TY], FL, 0.85); rail([CX + D, TY], [T1, TY], FL, 0.85)
  for (let i = 0; i < 4; i++) block(trim, trim, rect(CX - D, TY - 0.55 * (i + 1), CX + D, TY - 0.55 * i), 0, FL - 0.26 * (i + 1), 0)

  // --- the front slab and the stem ----------------------------------------------
  const K = 2.5 // the canted corner between them
  const slab: XY[] = [[CX - W, YS], [CX + W, YS], [CX + W, YN], [CX + ST + K, YN], [CX + ST, YN + K], [CX + ST, SN], [CX - ST, SN], [CX - ST, YN + K], [CX - ST - K, YN], [CX - W, YN]]
  walls(brick, slab, 0, 45.1)
  const frieze: XY[] = slab
  walls(brick, frieze, 45.1, EAVE)
  const att = rect(CX - ST, YS, CX + ST, SN)
  walls(brick, att, EAVE, UP)
  band(trim, slab, 19.8, 20.55, 0.1); band(trim, slab, 20.55, 20.9, 0.4)
  band(trim, slab, 42.35, 42.6, 0.1)
  band(trim, slab, 44.95, 45.4, 0.22)
  if (detail) band(trim, slab, 45.25, 45.4, 0.34)

  const face = (a: XY, b: XY) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]); return new Face([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], [(b[1] - a[1]) / L, -(b[0] - a[0]) / L]) }
  /** A column of windows up the shaft; the low model pairs storeys. */
  const column = (f: Face, t: number, w = 1.1, from = 0, to = 7) => {
    for (let k = from; k <= to; k += detail ? 1 : 2) {
      const b = detail ? k : Math.min(k + 1, to)
      sash(f, t, w, ROW(k) - 0.92, ROW(b) + 0.92)
    }
  }
  /** The lattice storey: cream wall, windows, green panels between. */
  const lattice = (f: Face, h: number, wins: number[], greens: XY[]) => {
    f.panel(trim, -h, h, 45.4, EAVE, 0.08)
    for (const t of wins) sash(f, t, 1.1, 46.0, 47.7, 0.08)
    for (const [t, w] of greens) {
      f.panel(green, t - w / 2, t + w / 2, 45.75, 47.85, 0.12)
      if (!detail) continue
      const H = 2.1, k = Math.max(1, Math.round(w / 0.75)), p = w / k // crossed laths
      for (let i = 0; i < k; i++) for (const [z, n] of [[45.75, 0], [45.75 + H / 2, 1]]) {
        void n
        const a = t - w / 2 + i * p, q = 0.055
        f.poly(trim, [[a, z], [a + q * 1.4, z], [a + p, z + H / 2 - q * 1.4], [a + p, z + H / 2], [a + p - q * 1.4, z + H / 2], [a, z + q * 1.4]], 0.15)
        f.poly(trim, [[a + p - q * 1.4, z], [a + p, z], [a + p, z + q * 1.4], [a + q * 1.4, z + H / 2], [a, z + H / 2], [a, z + H / 2 - q * 1.4]], 0.15)
      }
    }
  }
  /** A window in a stone frame under a small pediment, on the belt course. */
  const dressed = (f: Face, t: number) => {
    f.box(trim, t - 0.95, t + 0.95, 20.9, 23.6, 0, 0.14)
    sash(f, t, 1.05, 21.5, 23.25, 0.14)
    f.prism(trim, [[t - 1.15, 23.6], [t + 1.15, 23.6], [t + 0.95, 23.95], [t, 24.4], [t - 0.95, 23.95]], 0, 0.35)
  }

  { // the south front
    const f = new Face([CX, YS], [0, -1])
    for (const t of COLS) {
      const c = Math.abs(t) < 6
      column(f, t, 1.1, c ? 2 : 1)
      sash(f, t, 1.1, 18.0 - 0.1, 19.6 - 0.1)
      if (!c) dressed(f, t)
    }
    // the cream centrepiece over the belt: two storeys, scrolls, shields, pediment
    f.box(trim, -6.4, 6.4, 20.9, 24.2, 0, 0.16)
    f.box(trim, -6.6, 6.6, 24.2, 24.5, 0, 0.4)
    for (const s of [-1, 1]) f.prism(trim, s < 0 ? [[-8.0, 20.9], [-6.4, 20.9], [-6.4, 22.7], [-7.0, 21.7]] : [[6.4, 20.9], [8.0, 20.9], [7.0, 21.7], [6.4, 22.7]], 0, 0.14)
    for (const t of [-5.3, -3.4, 0, 3.4, 5.3]) {
      sash(f, t, 1.05, 21.5, 23.3, 0.16)
      if (t) f.box(trim, t - 0.85, t + 0.85, 24.5, 26.75, 0, 0.12)
      sash(f, t, 1.05, 24.75, 26.4, t ? 0.12 : 0.22)
    }
    f.box(trim, -1.05, 1.05, 24.5, 26.9, 0, 0.22)
    f.prism(trim, [[-1.3, 26.9], [1.3, 26.9], [1.3, 27.2], [0, 27.8], [-1.3, 27.2]], 0, 0.45)
    for (const s of [-1, 1]) { shield(f, s * 1.75, 24.6, 0.95, 0.1); f.panel(green, s * 1.7 - 0.5, s * 1.7 + 0.5, 21.6, 23.2, 0.2) }
    lattice(f, W, COLS, [[-14.1, 1], [-10.7, 1.5], [-7.1, 1.5], [-1.7, 1.7], [1.7, 1.7], [7.1, 1.5], [10.7, 1.5], [14.1, 1]])
    for (const [t, w] of [[-12.5, 2], [-4.35, 3.9], [4.35, 3.9], [12.5, 2]]) balcony(f, t, w, ROW(7) - 1.0)
    // the entrance storey: three great arches, square windows either side
    for (const t of [-4.2, 0, 4.2]) arched(f, t, 1.4, FL, 14.4, 0.34)
    for (const t of [-12.5, -8.9, 8.9, 12.5]) {
      sash(f, t, 1.8, 14.3, 15.7)
      f.box(trim, t - 1.25, t + 1.25, 11.0, 13.5, 0, 0.12); sash(f, t, 1.8, 11.3, 13.0, 0.12)
    }
    f.box(trim, -2.1, 2.1, 13.5, 14.0, 0, 3.0, true) // the marquee, and its posts
    for (const s of [-1, 1]) f.box(trim, s * 1.85 - 0.09, s * 1.85 + 0.09, FL, 13.5, 2.7, 2.88, true)
    f.panel(iron, -1.15, 1.15, FL, 13.2, 0.18); for (const s of [-1, 1]) f.panel(win, s * 0.55 - 0.45, s * 0.55 + 0.45, FL + 0.25, 12.6, 0.21)
    if (detail) for (const s of [-1, 1]) for (let z = 21.2; z < 44; z += 1.0) f.box(brick, s * (W - 0.5) - 0.5, s * (W - 0.5) + 0.5, z, z + 0.55, 0, 0.09) // rusticated corners

    // the ballroom's three arches between shields
    f.panel(trim, -ST, ST, EAVE - 0.3, EAVE + 0.55, 0.1)
    for (const t of [-3.7, 0, 3.7]) {
      f.box(trim, t - 1.45, t + 1.45, 50.0, 52.35, 0, 0.12)
      arched(f, t, 0.95, 50.0, 52.4, 0.42, 0.1)
      balcony(f, t, 3.0, 50.0)
    }
    for (const s of [-1, 1]) { shield(f, s * 6.0, 52.4, 1.15); shield(f, s * 1.85, 53.85, 0.62) }
  }
  for (const s of [-1, 1]) { // the slab's ends, and the backs beside the stem
    const f = face(s < 0 ? [CX - W, YN] : [CX + W, YS], s < 0 ? [CX - W, YS] : [CX + W, YN])
    for (const t of [-5.8, 0, 5.8]) {
      column(f, t, 1.1, 1); dressed(f, t); balcony(f, t, 2, ROW(7) - 1.0)
      if (s < 0 || t < 6) sash(f, t, 1.1, 17.9, 19.5)
    }
    lattice(f, (YN - YS) / 2, [-5.8, 0, 5.8], [[-7.7, 0.9], [-3.7, 1.3], [-2.0, 1.3], [2.0, 1.3], [3.7, 1.3], [7.7, 0.9]])
    if (detail) for (const q of [-1, 1]) for (let z = 21.2; z < 44; z += 1.0) f.box(brick, q * 8.15 - 0.5, q * 8.15 + 0.5, z, z + 0.55, 0, 0.09)
    const b = s < 0 ? face([CX - ST - K, YN], [CX - W, YN]) : face([CX + W, YN], [CX + ST + K, YN])
    for (const t of [-1.5, 1.5]) { column(b, t); sash(b, t, 1.1, 46.0, 47.7) }
    const c = s < 0 ? face([CX - ST, YN + K], [CX - ST - K, YN]) : face([CX + ST + K, YN], [CX + ST, YN + K])
    column(c, 0); sash(c, 0, 1.1, 46.0, 47.7)
    const g = s < 0 ? new Face([CX - ST, 9.2], [-1, 0]) : new Face([CX + ST, 8.0], [1, 0])
    for (const t of s < 0 ? [-1.8, 1.8] : [0]) {
      column(g, t); sash(g, t, 1.1, 46.0, 47.7)
    }
    for (const t of [-1.6, 1.6]) { const h = new Face([CX + s * ST, 3.2], [s, 0]); arched(h, t * (s < 0 ? 1 : 1), 0.95, 50.6, 52.6, 0.14); balcony(h, t, 2.3, 50.6) }
  }
  { // the north end
    const f = new Face([CX, SN], [0, 1])
    for (const t of [-3.6, 0.6, 4.8]) {
      column(f, t); sash(f, t, 1.1, 46.0, 47.7); sash(f, t, 1.1, 17.9, 19.5); if (t < 4) sash(f, t, 1.9, 12.4, 15.4)
      arched(f, t, 0.8, 50.6, 52.5, 0.12); balcony(f, t, 2.1, 50.6)
    }
    f.panel(trim, -ST, ST, EAVE - 0.1, EAVE + 0.5, 0.06)
  }

  // --- the chimney, on the stem's north-east corner -------------------------------
  const CH = rect(CX + ST - 0.4, 9.7, 12.8, SN + 0.02)
  walls(brick, CH, 0, 60.2)
  band(trim, CH, 42.35, 42.6, 0.1); band(trim, CH, 44.95, 45.4, 0.22); band(trim, CH, EAVE - 0.1, EAVE + 0.5, 0.08)
  band(brick, CH, 59.6, 60.2, 0.18)
  walls(brick, rect(CX + ST - 0.5, 9.6, 12.9, SN + 0.12), 60.2, 61.3)
  const top = rect(CX + ST - 0.75, 9.35, 13.15, SN + 0.35)
  walls(tile, top, 61.3, 61.9); cap(tile, top, 61.9); cap(tile, top, 61.3, false)
  block(brick, trim, rect(7, 9.8, CX + ST, SN - 0.2), UP, 58.8, 0)
  block(brick, trim, rect(12.5, 9.3, 15, SN), 0, 21.2, 0); band(trim, rect(12.5, 9.3, 15, SN), 20.0, 21.2, 0.12)

  // --- the roofs ------------------------------------------------------------------
  /** Tiled margins round a sunk flat roof, over deep bracketed eaves. `open`: sides (S, E, N, W) that have eaves. */
  const roof = (x0: number, y0: number, x1: number, y1: number, z: number, over: number, rise: number, open: boolean[], step: number) => {
    const off = (d: number): XY[] => rect(x0 - (open[3] ? d : 0), y0 - (open[0] ? d : 0), x1 + (open[1] ? d : 0), y1 + (open[2] ? d : 0))
    const wall = off(0), eave = off(over), ridge = off(-2.0), low = off(-2.5)
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4
      if (!open[i]) continue
      const Q = (r: XY[], k: number, h: number): V3 => [r[k][0], r[k][1], h]
      trim.quad(Q(eave, j, z + 0.12), Q(eave, i, z + 0.12), Q(wall, i, z), Q(wall, j, z)) // soffit, facing down
      trim.quad(Q(eave, i, z + 0.12), Q(eave, j, z + 0.12), Q(eave, j, z + 0.42), Q(eave, i, z + 0.42))
      tile.quad(Q(eave, i, z + 0.42), Q(eave, j, z + 0.42), Q(ridge, j, z + rise), Q(ridge, i, z + rise))
      tile.quad(Q(ridge, i, z + rise), Q(ridge, j, z + rise), Q(low, j, z + rise - 0.9), Q(low, i, z + rise - 0.9))
      const a = wall[i], b = wall[j], L = Math.hypot(b[0] - a[0], b[1] - a[1]), f = face(a, b)
      const n = Math.max(2, Math.round(L / (detail ? step : step * 2.2)))
      for (let k = 0; k < n; k++) { // brackets
        const t = -L / 2 + ((k + 0.5) * L) / n, w = detail ? 0.17 : 0.24
        const A = (o: number, h: number, q: number) => f.P(t + q, z + h, o)
        const lo = -1.05, tip = over * 0.9
        trim.quad(A(0.05, lo, -w), A(0.05, lo, w), A(tip, 0, w), A(tip, 0, -w))
        trim.tri(A(0.05, lo, w), A(0.05, 0, w), A(tip, 0, w)); trim.tri(A(0.05, lo, -w), A(tip, 0, -w), A(0.05, 0, -w))
      }
    }
    // the cut ends where a closed side meets the wall above
    for (let i = 0; i < 4; i++) {
      if (open[i]) continue
      const j = (i + 1) % 4
      if (open[(i + 3) % 4] && open[j]) for (const [k, w] of [[i, 1], [j, -1]]) {
        const P: V3[] = [[...wall[k], z], [...eave[k], z + 0.12], [...eave[k], z + 0.42], [...ridge[k], z + rise], [...low[k], z + rise - 0.9]]
        for (let m = 1; m < 4; m++) if (w > 0) trim.tri(P[0], P[m + 1], P[m]); else trim.tri(P[0], P[m], P[m + 1])
      }
    }
    cap(trim, low, z + rise - 0.9)
  }
  roof(CX - W, YS, CX - ST, YN, EAVE, 1.7, 2.4, [true, false, true, true], 1.35)
  roof(CX + ST, YS, CX + W, YN, EAVE, 1.7, 2.4, [true, true, true, false], 1.35)
  roof(CX - ST, YS, CX + ST, SN, UP, 1.4, 2.7, [true, true, true, true], 0.9)
  block(brick, trim, rect(-6.5 + 2.6, -3.1, -0.6, 2.9), 56.7, 58.0, 0.1)
  block(brick, trim, rect(-0.6, -3.4, 6.6, 3.2), 56.7, 59.8, 0.1)

  return { brick, trim, win, tile, green, iron }
}

if (import.meta.main) {
  for (const detail of [false, true]) {
    const k = build(detail)
    const parts = [
      { part: k.brick, material: finish('avl-bph-red-brick', 0xb0715d) },
      { part: k.trim, material: PALETTE.trim },
      { part: k.win, material: PALETTE.window },
      { part: k.tile, material: finish('avl-bph-brown-tile', 0x8e5f4e) },
      { part: k.green, material: finish('avl-bph-green-lattice', 0x8fb79a) },
      { part: k.iron, material: finish('avl-bph-iron', 0x4a4f57) },
    ]
    settle(parts, SETTLE)
    await save('avl-battery-park-hotel', 'Battery Park Hotel', [35.596464, -82.556915], -14.4, parts, detail)
  }
}
