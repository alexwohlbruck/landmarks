/**
 * Smith-McDowell House (c. 1840), now the Asheville Museum of History, 283
 * Victoria Road, Asheville, North Carolina — original procedural geometry,
 * CC0-1.0. bun generators/avl-smith-mcdowell-house.ts writes
 * models/avl-smith-mcdowell-house.glb (low) and .detail.glb (detail).
 *
 * Map frame: x east, y north, z up, metres. Anchor = area centroid of OSM
 * way/237755420, -82.555142 35.571987; bearing -10.05 (its walls). The front
 * faces east. y = 0 is the ground at the north-east corner, the lowest the
 * house touches; the rear stands about 1.8 m higher. Elevation 0.
 *
 * Identity: the two-tier white porch across the whole front, six fluted
 * columns to a tier; red brick walls with dark green shutters; the broad red
 * gable whose front slope flattens out over the porch, with bracketed verges;
 * four chimneys in pairs against the gables; the glazed conservatory on the
 * south side.
 *
 * Evidence
 * - OSM way/237755420 (this house with its rear and kitchen wings; the brick
 *   outbuilding to the south-west is way/1322411415 and is not modelled).
 * - USGS 3DEP lidar NC_Phase5_Buncombe_2017 (2017 flight), classed building
 *   returns read in this frame. z in this code = NAVD88 - 651.76. The lidar
 *   sits about 1.5 m south and 0.4 m east of the outline; positions follow
 *   OSM. MEASURED: ridge 13.6, the break in the front slope 10.7, front eave
 *   9.5, rear eave 9.9, rear wing 9.9 rising to 10.4, kitchen ridge 8.1 and
 *   eaves 5.8, portico roof 5.7, chimneys, and the ground round the house.
 * - North Carolina Orthoimagery Program aerial (NC OneMap, public): plan of
 *   the wings, chimneys, front steps and conservatory.
 * - Terrain: Mapterhorn z15, 653.1 m at the north-east corner.
 * - Photos (Wikimedia Commons), "[Kitchen Wing,] Smith-McDowell House,
 *   Asheville, NC (...)", Warren LeMay, CC0; storeys, windows and columns
 *   scaled from them against the lidar's eaves (ESTIMATED, about 0.2 m). The
 *   catalog's references list the files: east front, north-east, south,
 *   south-west, west, north-west.
 *
 * Doubts: the portico's plan is read from oblique photos and a few lidar
 * returns; the walls hidden by shrubs are drawn plain.
 * Left out: the garden's trellis fences, downpipes, the lettering on the
 * portico, plaques, glazing bars.
 * Night: windows and the conservatory glow; no floodlighting is known.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { Face, save } from './avl-city-hall'
import { quadO, triO } from './nash-tennessee-state-capitol'
import { Wall, bx, chimney, drop, poly, railing, roof, type XY } from './avl-thomas-wolfe-house'

const GROUND = 1.3
const FLOOR = 3.2
const DECK = 6.95

function build(detail: boolean) {
  Face.lite = !detail
  const brick = new Part(), trim = new Part(), red = new Part(), win = new Part(), shutter = new Part(), copper = new Part()

  /** A sash window with its white lintel and sill, and green shutters. */
  const sash = (w: Wall, t: number, z0: number, z1: number, width = 0.95, shut = true) => {
    const h = width / 2
    if (detail) {
      w.box(trim, t - h - 0.12, t + h + 0.12, z0 - 0.02, z1 + 0.16, 0, 0.06)
      w.box(trim, t - h - 0.22, t + h + 0.22, z0 - 0.16, z0, 0, 0.12)
      w.panel(win, t - h, t + h, z0, z1, 0.09)
      w.box(trim, t - h, t + h, (z0 + z1) / 2 - 0.04, (z0 + z1) / 2 + 0.04, 0.09, 0.12)
    } else {
      w.panel(trim, t - h - 0.12, t + h + 0.12, z0 - 0.14, z1 + 0.16, 0.05)
      w.panel(win, t - h, t + h, z0, z1, 0.09)
    }
    if (shut) for (const s of [-1, 1]) {
      const c = t + s * (h + 0.38)
      if (detail) w.box(shutter, c - 0.25, c + 0.25, z0, z1 + 0.05, 0, 0.1)
      else w.panel(shutter, c - 0.25, c + 0.25, z0, z1 + 0.05, 0.08)
    }
  }
  const LOW: XY = [3.95, 5.85], UP: XY = [7.45, 9.05], ATTIC: XY = [10.45, 11.75]

  // ------------------------------------------------------------ the main block
  const X0 = -4.4, X1 = 7.6, Y0 = -8.3, Y1 = 7.1, RIDGE = 1.6, YC = (Y0 + Y1) / 2
  bx(brick, X0, Y0, X1, Y1, GROUND, 9.7, true)
  const prof: XY[] = [[-5.05, 9.9], [RIDGE, 13.6], [7.1, 10.65], [11.5, 9.5]]
  // the verge stands 0.8 m out from each gable, over its brackets
  roof(red, trim, brick, { axis: 'y', a0: Y0 - 0.8, a1: Y1 + 0.8, prof: prof.slice(0, 3).concat([[7.6, 10.52]]), e0: { gable: 0.8 }, e1: { gable: 0.8 }, t: 0.28 })
  roof(red, trim, trim, { axis: 'y', a0: Y0 - 0.8, a1: Y1 + 0.8, prof: [[7.55, 10.53], [7.6, 10.52], [11.5, 9.5]], e0: { gable: 0.8 }, e1: { gable: 0.8 }, t: 0.28 })
  // brackets under the verges, and rafter tails along the front eave
  const zAt = (x: number) => { const i = x < RIDGE ? 0 : x < 7.1 ? 1 : 2, [a, za] = prof[i], [b, zb] = prof[i + 1]; return za + ((x - a) / (b - a)) * (zb - za) - 0.28 }
  const nb = detail ? 15 : 9
  for (const [y0, y1] of [[Y0 - 0.65, Y0], [Y1, Y1 + 0.65]]) for (let i = 0; i < nb; i++) {
    const x = X0 + 0.1 + ((11.0 - X0) * i) / (nb - 1), z = zAt(x)
    bx(trim, x - 0.09, y0, x + 0.09, y1, z - (detail ? 0.22 : 0.26), z + 0.05)
  }
  if (detail) for (let i = 0; i <= 24; i++) { const y = Y0 + 0.1 + ((Y1 - Y0 - 0.2) * i) / 24; bx(trim, 10.95, y - 0.07, 11.42, y + 0.07, 9.02, 9.3) }
  for (const y of [Y0 + 0.62, Y1 - 0.62]) for (const x of [-0.75, 4.2]) chimney(brick, x, y, 1.35, 0.8, 10.5, 15.15, detail)

  // ------------------------------------------------------------ the gable ends
  const S = new Wall('S', Y0), N = new Wall('N', Y1), W = new Wall('W', X0), E = new Wall('E', X1)
  for (const x of [-2.6, 1.1, 5.7]) sash(S, x, ...UP)
  for (const x of [-2.8, 6.1]) sash(S, x, ...LOW)
  for (const x of [6.1, -2.6]) sash(N, x, ...UP)
  for (const x of [6.3, 1.4, -1.9]) sash(N, x, ...LOW)
  for (const w of [S, N]) {
    for (const s of [-1, 1]) sash(w, RIDGE + s * 0.86, ATTIC[0], ATTIC[1], 0.78, false)
    for (const x of [-1.6, 0, 1.6]) { const g = x === 0 ? 0.17 : 0.24; w.box(shutter, RIDGE + x - g, RIDGE + x + g, ATTIC[0], ATTIC[1], 0, 0.1) }
  }
  sash(W, -7.25, ...UP, 0.75); sash(W, -7.25, ...LOW, 0.75)
  sash(W, 5.2, ...UP, 0.95, false); sash(W, 2.5, 7.9, 9.05, 0.95, false)

  // ------------------------------------------------------------ the front: two fanlit doors and four windows to a storey
  // the fanlights are flat ellipses, not semicircles
  const fan = (w: Wall, t: number, z: number, h: number) => {
    const spring = z + h, seg = detail ? 12 : 8, half = 1.0
    const arch = (r: number, foot: number, rise: number): XY[] => [[t - r, foot], [t + r, foot], ...Array.from({ length: seg + 1 }, (_, i) => [t + r * Math.cos((i / seg) * Math.PI), spring + rise * Math.sin((i / seg) * Math.PI)] as XY)]
    w.f.prism(trim, arch(half + 0.3, spring - 0.12, 0.92), 0, 0.12)
    w.f.box(trim, t - half - 0.12, t + half + 0.12, z, spring + 0.02, 0, 0.1)
    w.f.poly(win, arch(half - 0.08, spring, 0.66).slice(2), 0.15) // the fanlight
    if (detail) for (const a of [30, 60, 90, 120, 150]) {
      const c = Math.cos((a * Math.PI) / 180), s = Math.sin((a * Math.PI) / 180) * 0.65, b = 0.03
      w.f.poly(trim, [[t + s * b, spring + 0.1 - c * b], [t + c * 0.88 + s * b, spring + s * 0.88 - c * b], [t + c * 0.88 - s * b, spring + s * 0.88 + c * b], [t - s * b, spring + 0.1 + c * b]], 0.18)
    }
    w.f.panel(win, t - half + 0.04, t - 0.72, z + 0.1, spring - 0.08, 0.13); w.f.panel(win, t + 0.72, t + half - 0.04, z + 0.1, spring - 0.08, 0.13)
    for (const s of [-1, 1]) { w.f.panel(win, t + s * 0.3 - 0.19, t + s * 0.3 + 0.19, z + 1.1, spring - 0.2, 0.13); w.f.panel(win, t + s * 0.3 - 0.19, t + s * 0.3 + 0.19, z + 0.25, z + 0.9, 0.13) }
  }
  fan(E, YC, FLOOR, 2.0); fan(E, YC, DECK, 1.45)
  for (const y of [-6.9, -4.1, 2.9, 5.7]) { sash(E, YC + (y + 0.6), 3.8, 5.8, 1.05); sash(E, YC + (y + 0.6), 7.25, 9.0, 1.05) }

  // ------------------------------------------------------------ the two-tier porch
  const PX = 11.05, P0 = Y0 + 0.1, P1 = Y1 - 0.1, cx = PX - 0.3
  bx(trim, X1 - 0.1, P0 - 0.06, PX, P1 + 0.06, GROUND, FLOOR - 0.02, true)
  bx(trim, X1 - 0.1, P0 - 0.06, PX, P1 + 0.06, 6.55, DECK)
  bx(trim, PX - 0.5, P0 - 0.05, PX - 0.12, P1 + 0.05, 8.95, 9.3) // the beam the eave rests on
  for (const [a, b] of [[P0 - 0.05, P0 + 0.25], [P1 - 0.25, P1 + 0.05]]) bx(trim, X1 - 0.1, a, PX - 0.3, b, 8.95, 9.35)
  // boarding fills the triangle between that beam and the roof
  for (const [y, s] of [[P0 - 0.05, -1], [P1 + 0.05, 1]]) quadO(trim, [X1, y, 9.3], [PX - 0.12, y, 9.3], [PX - 0.12, y, 9.4], [X1, y, 10.3], [0, s, 0])
  const seg = detail ? 12 : 8
  const column = (x: number, y: number, z0: number, z1: number, r: number, k = seg) => {
    const ring = (q: number): XY[] => Array.from({ length: k }, (_, i) => [x + q * Math.cos(((i + 0.5) / k) * 2 * Math.PI), y + q * Math.sin(((i + 0.5) / k) * 2 * Math.PI)] as XY)
    const lo = ring(r), hi = ring(r * 0.85)
    trim.loft([lo.map(([a, b]) => [a, b, z0 + 0.14] as V3), hi.map(([a, b]) => [a, b, z1 - 0.18] as V3)])
    bx(trim, x - r - 0.05, y - r - 0.05, x + r + 0.05, y + r + 0.05, z0, z0 + 0.14, true)
    if (detail) poly(trim, ring(r + 0.02), z1 - 0.3, z1 - 0.12)
    bx(trim, x - r - 0.05, y - r - 0.05, x + r + 0.05, y + r + 0.05, z1 - 0.14, z1)
  }
  const cols = Array.from({ length: 6 }, (_, i) => P0 + 0.15 + ((P1 - P0 - 0.3) * i) / 5)
  for (const y of cols) { column(cx, y, FLOOR - 0.02, 6.56, 0.17); column(cx, y, DECK, 8.96, 0.15) }
  const STEP: XY = [-2.25, 0.1]
  for (const [z, gap] of [[FLOOR, true], [DECK, false]] as [number, boolean][]) {
    cols.slice(0, -1).forEach((a, i) => {
      const b = cols[i + 1]
      if (gap && i === 2) return // the bay in front of the door
      railing(trim, [cx, a], [cx, b], z, detail, 0.9)
    })
    for (const y of [cols[0], cols[5]]) railing(trim, [X1, y], [cx, y], z, detail, 0.9)
  }
  // the front steps between solid cheeks
  for (let i = 0; i < 6; i++) bx(trim, PX - 0.05, STEP[0], PX + 0.3 * (6 - i), STEP[1], GROUND, 1.95 + 0.2 * i, true)
  for (const y of [STEP[0] - 0.2, STEP[1] + 0.2]) bx(trim, PX - 0.05, y - 0.22, PX + 1.95, y + 0.22, GROUND, FLOOR, true)

  // ------------------------------------------------------------ the conservatory on the south side
  {
    const c: XY = [1.5, Y0], RX = 3.15, RY = 2.7, n = 7
    const pt = (i: number, g = 0): XY => { const a = Math.PI + (i / n) * Math.PI; return [c[0] + (RX + g) * Math.cos(a), c[1] + (RY + g) * Math.sin(a)] }
    const z = { sill: 4.15, head: 5.95, eave: 6.2, peak: 7.35 }
    const ring = (g: number): XY[] => Array.from({ length: n + 1 }, (_, i) => pt(i, g))
    poly(brick, ring(0), GROUND, z.sill, true)
    poly(trim, ring(0.06), z.sill, z.sill + 0.14)
    poly(trim, ring(-0.03), z.sill + 0.1, z.head + 0.05, true)
    poly(trim, ring(0.08), z.head, z.eave)
    for (let i = 0; i < n; i++) {
      const a = pt(i, -0.03), b = pt(i + 1, -0.03), L = Math.hypot(b[0] - a[0], b[1] - a[1])
      const f = new Face([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], [(b[1] - a[1]) / L, -(b[0] - a[0]) / L])
      const h = L / 2 - 0.12, door = i === 3
      if (door) {
        f.box(trim, -h - 0.05, h + 0.05, 3.0, z.sill + 0.2, 0, 0.12)
        for (const s of [-1, 1]) f.panel(win, s * h * 0.5 - h * 0.36, s * h * 0.5 + h * 0.36, 4.0, 5.2, 0.14)
      } else {
        const m = detail ? 2 : 1
        for (let k = 0; k < m; k++) { const w = (2 * h) / m; f.panel(win, -h + k * w + 0.04, -h + (k + 1) * w - 0.04, z.sill + 0.2, 5.3, 0.05) }
      }
      f.panel(win, -h, h, 5.42, z.head - 0.05, 0.05)
      const p = pt(i, 0.3), q = pt(i + 1, 0.3), apex: V3 = [c[0], c[1] - 0.05, z.peak]
      triO(copper, [...p, z.eave], [...q, z.eave], apex, [(p[0] + q[0]) / 2 - c[0], (p[1] + q[1]) / 2 - c[1], 2])
      quadO(trim, [...p, z.eave - 0.1], [...q, z.eave - 0.1], [...q, z.eave], [...p, z.eave], [(p[0] + q[0]) / 2 - c[0], (p[1] + q[1]) / 2 - c[1], 0])
      triO(trim, [...p, z.eave - 0.1], [...q, z.eave - 0.1], [c[0], c[1], z.eave - 0.1], [0, 0, -1])
      if (detail && i > 0) { // a rib on each seam of the roof
        const L2 = Math.hypot(p[0] - apex[0], p[1] - apex[1]), u: XY = [-(p[1] - apex[1]) / L2 * 0.05, (p[0] - apex[0]) / L2 * 0.05]
        quadO(copper, [p[0] - u[0], p[1] - u[1], z.eave + 0.05], [p[0] + u[0], p[1] + u[1], z.eave + 0.05], [apex[0] + u[0], apex[1] + u[1], z.peak + 0.05], [apex[0] - u[0], apex[1] - u[1], z.peak + 0.05], [0, 0, 1])
        for (const s of [-1, 1]) quadO(copper, [p[0] + s * u[0], p[1] + s * u[1], z.eave - 0.02], [apex[0] + s * u[0], apex[1] + s * u[1], z.peak - 0.02], [apex[0] + s * u[0], apex[1] + s * u[1], z.peak + 0.05], [p[0] + s * u[0], p[1] + s * u[1], z.eave + 0.05], [s * u[0], s * u[1], 0])
      }
    }
  }

  // ------------------------------------------------------------ the two-storey rear wing
  const R = { x0: -8.7, y0: -6.3, y1: 1.25 }
  bx(brick, R.x0, R.y0, X0 + 0.1, R.y1, GROUND, 9.75, true)
  roof(red, trim, brick, { axis: 'y', a0: R.y0 - 0.5, a1: R.y1 + 0.5, prof: [[-9.2, 9.9], [-6.1, 10.42], [-3.5, 10.2]], e0: { hip: 3.2 }, e1: { hip: 3.2 }, t: 0.22 })
  const RW = new Wall('W', R.x0), RS = new Wall('S', R.y0)
  sash(RW, 0.05, ...UP, 0.95, false); sash(RW, -1.9, ...UP, 0.8, false)
  for (const x of [-7.6, -5.5]) { sash(RS, x, ...UP); sash(RS, x, ...LOW) }
  RW.box(trim, -1.35, 0.15, FLOOR, 6.05, 0, 0.08)
  for (const s of [-1, 1]) RW.panel(win, -0.6 + s * 0.34 - 0.23, -0.6 + s * 0.34 + 0.23, 3.45, 5.3, 0.11)
  RW.panel(win, -1.2, 0, 5.5, 5.9, 0.11)

  // ------------------------------------------------------------ the kitchen wing
  const K = { x0: -14.9, y0: 0.85, y1: 6.3, c: 3.55 }
  bx(brick, K.x0, K.y0, X0 + 0.1, K.y1, GROUND, 5.95, true)
  roof(red, trim, brick, { axis: 'x', a0: K.x0 - 0.5, a1: X0 + 0.1, prof: [[0.2, 6.1], [K.c, 8.15], [6.9, 6.1]], e0: { gable: 0.5 }, e1: {}, t: 0.24 })
  chimney(brick, K.x0 + 0.75, K.c, 0.95, 1.15, 7, 11.5, detail)
  const KS = new Wall('S', K.y0), KN = new Wall('N', K.y1), KW = new Wall('W', K.x0)
  sash(KS, -13.0, 3.95, 5.55, 0.9)
  KS.box(trim, -11.5, -10.4, FLOOR, 5.8, 0, 0.06); KS.panel(win, -11.3, -10.6, 3.5, 5.6, 0.09)
  for (const x of [-12.6, -9.4, -7.6]) sash(KN, x, 3.9, 5.5, 0.9)
  KW.box(trim, 5.0, 5.9, 5.05, 5.85, 0, 0.06); KW.panel(win, 5.12, 5.78, 5.15, 5.75, 0.09)
  if (detail) for (const y of [1.2, 2.3, 4.8, 5.9]) { const z = 8.15 - (Math.abs(y - K.c) * 2.05) / 3.35 - 0.24; bx(trim, K.x0 - 0.4, y - 0.07, K.x0, y + 0.07, z - 0.16, z + 0.03) }

  // ------------------------------------------------------------ the visitors' entrance: a flat link and a bowed portico
  bx(brick, -6.7, 5.5, X0 + 0.1, 6.95, GROUND, 6.75, true)
  bx(trim, -6.8, 5.4, X0 + 0.1, 7.05, 6.75, 6.87)
  const D = new Wall('N', 6.95)
  D.box(trim, -6.35, -4.65, FLOOR - 0.2, 5.4, 0, 0.06)
  for (const s of [-1, 1]) D.panel(win, -5.5 + s * 0.38 - 0.27, -5.5 + s * 0.38 + 0.27, 3.2, 5.2, 0.09)
  {
    const pc: XY = [-5.0, 7.15], rx = 2.3, ry = 2.0, m = detail ? 14 : 8
    const bow = (g: number): XY[] => Array.from({ length: m + 1 }, (_, i) => { const a = (i / m) * Math.PI; return [pc[0] + (rx + g) * Math.cos(a), pc[1] + (ry + g) * Math.sin(a)] as XY })
    poly(trim, bow(-0.05), GROUND, FLOOR - 0.25, true)
    poly(trim, bow(-0.05).map(([x, y]) => [x, y + 0.35] as XY), GROUND, FLOOR - 0.45, true)
    poly(trim, bow(0), 5.3, 5.62); poly(trim, bow(0.18), 5.62, 5.78)
    for (const a of [32, 52, 128, 148]) column(pc[0] + (rx - 0.3) * Math.cos((a * Math.PI) / 180), pc[1] + (ry - 0.3) * Math.sin((a * Math.PI) / 180), FLOOR - 0.27, 5.31, 0.19)
  }

  const parts = [
    { part: brick, material: finish('smith-mcdowell-brick', 0xb8705c) },
    { part: trim, material: PALETTE.trim },
    { part: red, material: finish('smith-mcdowell-red-shingle', 0x9a5d58) },
    { part: win, material: PALETTE.window },
    { part: shutter, material: finish('smith-mcdowell-green-shutter', 0x4c6b5f) },
    { part: copper, material: finish('smith-mcdowell-verdigris', 0x94a59a) },
  ]
  drop(parts, GROUND)
  return parts
}

if (import.meta.main) for (const detail of [false, true]) await save('avl-smith-mcdowell-house', 'Smith-McDowell House', [35.571987, -82.555142], -10.05, build(detail), detail)
