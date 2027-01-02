/**
 * Charlotte Yale Building (1917), Biltmore Industries / Grovewood Village,
 * beside the Grove Park Inn, Asheville, North Carolina — original procedural
 * geometry, CC0-1.0. bun generators/avl-biltmore-industries.ts writes
 * models/avl-biltmore-industries.glb (low) and .detail.glb (detail).
 *
 * Biltmore Industries is a group of separate workshops. This is one of them:
 * the building that holds the Homespun Museum, the one open photos show best.
 * Its neighbours are not modelled: the Grovewood Gallery (way/1134139481),
 * the Weavers' Building / antique car museum, the long sheds to the west and
 * the gatehouse (Eldr restaurant, way/1134139478).
 *
 * Map frame: x east, y north, z up, metres. Anchor = centroid of OSM
 * way/1134139479, -82.544589 35.621749; bearing 4.67 (its long walls). The
 * front faces south, uphill. y = 0 is the ground behind the rear wing; the
 * front door stands about 3.9 m higher, so the front walls sink into the hill.
 * Elevation 0.
 *
 * Identity: the big red shingled hip roof with rolled, thatch-like eaves; the
 * low front gable whose rolled verge runs on from the eave; the little hipped
 * hood over the door; rough pebbledash walls; dark green steel windows.
 *
 * Evidence
 * - USGS 3DEP lidar NC_Phase5_Buncombe_2017 (2017 flight), read in this frame;
 *   z in this code = NAVD88 - 690. MEASURED: ridge 16.05, slopes 0.6, eaves
 *   11.5, front gable ridge 14.4, rear wing roof 12.0 and its parapet 12.3,
 *   the chimney 14.7, two raised monitors on the north slope, all ground.
 *   The OSM outline is drawn about 1 m wide of the roof on the south and east;
 *   the rear wing agrees within 0.3 m, so the lidar is used unshifted.
 * - North Carolina Orthoimagery Program aerial (NC OneMap, public).
 * - Photos (Wikimedia Commons), listed in the catalog's references: the front
 *   (Upstateherd, 2021), the door and the south-west corner (Jane023, 2011).
 *   Window places, door and hood are scaled from them (ESTIMATED, 0.2 m).
 *
 * Doubts: no open photo shows the north or east side, so they are plain; one
 * front window behind a pine is placed by the rhythm of the others.
 * Left out: the shingles' scallops, planting, terrace walls, boards' lettering.
 * Night: windows glow; no floodlighting is known.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { Face, save } from './avl-city-hall'
import { quadO, triO } from './nash-tennessee-state-capitol'
import { bx, drop, type XY } from './avl-thomas-wolfe-house'

const GROUND = 4.4
const X0 = -14.25, X1 = 18.65, Y0 = -8.55, Y1 = 6.05
const EAVE = 11.55, RIDGE_Y = -1.25, RIDGE = 16.0, HIP = 7.4
const GX = -4.3, GZ = 14.4, GW = 4.75

function build(detail: boolean) {
  Face.lite = !detail
  const wall = new Part(), red = new Part(), win = new Part(), frame = new Part(), flat = new Part(), wood = new Part()

  // ------------------------------------------------------------ walls
  const IN = 0.6, w = { x0: X0 + IN, x1: X1 - IN, y0: Y0 + IN, y1: Y1 - IN }, TOP = EAVE - 0.5
  bx(wall, w.x0, w.y0, w.x1, w.y1, GROUND, TOP, true)
  // the rear wing, with its clay coping
  const A = { x0: -19.5, x1: -0.45, y0: 5.2, y1: 12.8 }
  bx(wall, A.x0, A.y0, A.x1, A.y1, GROUND, 11.95, true)
  bx(flat, A.x0 + 0.3, A.y0 + 0.3, A.x1 - 0.3, A.y1 - 0.3, 11.9, 12.02, true)
  for (const [a, b, c, d] of [[A.x0, A.y0, A.x1, A.y0 + 0.32], [A.x0, A.y1 - 0.32, A.x1, A.y1], [A.x0, A.y0 + 0.32, A.x0 + 0.32, A.y1 - 0.32], [A.x1 - 0.32, A.y0 + 0.32, A.x1, A.y1 - 0.32]]) {
    bx(wall, a, b, c, d, 11.95, 12.2, true)
    bx(red, a - 0.06, b - 0.06, c + 0.06, d + 0.06, 12.2, 12.34)
  }
  // the square chimney at its corner, with a rusted metal cowl
  bx(wall, -18.1, 3.6, -16.4, 5.4, GROUND, 13.5, true)
  bx(wood, -17.95, 3.75, -16.55, 5.25, 13.5, 14.7, true)

  // ------------------------------------------------------------ the roof
  const r0 = X0 + HIP, r1 = X1 - HIP, back = Y0 + (GZ - EAVE) * (RIDGE_Y - Y0) / (RIDGE - EAVE)
  const e = (x: number, y: number): V3 => [x, y, EAVE], R0: V3 = [r0, RIDGE_Y, RIDGE], R1: V3 = [r1, RIDGE_Y, RIDGE], V: V3 = [GX, back, GZ]
  quadO(red, e(X0, Y0), e(GX - GW, Y0), V, R0, [0, -0.5, 1])
  triO(red, V, R1, R0, [0, -0.5, 1])
  quadO(red, e(GX + GW, Y0), e(X1, Y0), R1, V, [0, -0.5, 1])
  quadO(red, e(X1, Y1), e(X0, Y1), R0, R1, [0, 0.5, 1])
  triO(red, e(X0, Y1), e(X0, Y0), R0, [-0.5, 0, 1])
  triO(red, e(X1, Y0), e(X1, Y1), R1, [0.5, 0, 1])
  for (const s of [-1, 1]) triO(red, [GX, Y0, GZ], V, e(GX + s * GW, Y0), [s * 0.5, 0, 1])
  // the rolled edge, one line from the west eave over the gable and round to the north
  const line: V3[] = [e(X0, Y1), e(X0, Y0), e(GX - GW, Y0), [GX, Y0, GZ], e(GX + GW, Y0), e(X1, Y0), e(X1, Y1), e(A.x1 - 0.1, Y1)]
  const nrm = line.slice(1).map((b, i): XY => { const a = line[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / L, -(b[0] - a[0]) / L] })
  const at = (i: number, out: number, dz: number): V3 => {
    const p = nrm[Math.max(0, i - 1)], q = nrm[Math.min(nrm.length - 1, i)], c = 1 + p[0] * q[0] + p[1] * q[1]
    return [line[i][0] + (out * (p[0] + q[0])) / c, line[i][1] + (out * (p[1] + q[1])) / c, line[i][2] + dz]
  }
  const roll: XY[] = detail ? [[0, 0], [0.13, -0.11], [0.2, -0.27], [0.17, -0.42], [0.06, -0.5]] : [[0, 0], [0.18, -0.2], [0.16, -0.5]]
  for (let i = 0; i < line.length - 1; i++) {
    const n = nrm[i]
    for (let k = 0; k < roll.length - 1; k++) quadO(red, at(i, ...roll[k]), at(i + 1, ...roll[k]), at(i + 1, ...roll[k + 1]), at(i, ...roll[k + 1]), [n[0], n[1], k === 0 ? 1 : 0])
    const o = roll[roll.length - 1]
    quadO(wall, at(i, ...o), at(i + 1, ...o), at(i + 1, -IN - 0.05, o[1]), at(i, -IN - 0.05, o[1]), [0, 0, -1])
  }
  // the gable's wall
  triO(wall, [GX - GW, w.y0, TOP], [GX + GW, w.y0, TOP], [GX, w.y0, GZ - 0.5], [0, -1, 0])
  // two raised monitors on the north slope
  for (const x of [-3.4, 8.0]) {
    const h = 1.15, y1 = 1.5, z1 = 15.3, zr = (y: number) => EAVE + ((Y1 - y) * (RIDGE - EAVE)) / (Y1 - RIDGE_Y), ya = -0.75
    quadO(red, [x - h, ya, zr(ya)], [x + h, ya, zr(ya)], [x + h, y1, z1], [x - h, y1, z1], [0, 0.2, 1])
    quadO(wall, [x - h, y1, zr(y1)], [x + h, y1, zr(y1)], [x + h, y1, z1], [x - h, y1, z1], [0, 1, 0])
    for (const s of [-1, 1]) triO(wall, [x + s * h, ya, zr(ya)], [x + s * h, y1, zr(y1)], [x + s * h, y1, z1], [s, 0, 0])
  }

  // ------------------------------------------------------------ the front
  const S = new Face([0, w.y0], [0, -1]), W = new Face([w.x0, 0], [-1, 0])
  const steel = (f: Face, t: number, z0: number, z1: number, width: number, cols: number, rows: number) => {
    const h = width / 2
    if (!detail) { f.panel(frame, t - h - 0.09, t + h + 0.09, z0 - 0.09, z1 + 0.05, 0.03); f.panel(win, t - h, t + h, z0, z1, 0.06); return }
    f.box(frame, t - h - 0.08, t + h + 0.08, z0 - 0.08, z1 + 0.05, 0, 0.05)
    f.box(wall, t - h - 0.14, t + h + 0.14, z0 - 0.2, z0 - 0.08, 0, 0.12)
    f.panel(win, t - h, t + h, z0, z1, 0.07)
    for (let i = 1; i < cols; i++) { const x = t - h + (width * i) / cols; f.box(frame, x - 0.03, x + 0.03, z0, z1, 0.06, 0.1) }
    for (let i = 1; i < rows; i++) { const z = z0 + ((z1 - z0) * i) / rows; f.box(frame, t - h, t + h, z - 0.03, z + 0.03, 0.06, 0.1) }
  }
  for (const x of [-10.55, -7.65, -1.6, 1.5, 4.7, 7.85, 11.0, 14.05, 16.75]) steel(S, x, 9.15, 10.92, x < -5 ? 1.65 : 1.4, 3, 3)
  steel(S, GX, 12.4, 13.2, 1.45, 3, 1)
  steel(W, 5.6, 9.75, 10.9, 0.9, 2, 2)
  // the door, its step, and the hipped hood on brackets
  const D = -4.45, SILL = 8.4
  S.box(frame, D - 0.86, D + 0.86, SILL, 10.72, 0, 0.06)
  S.panel(wood, D - 0.74, D + 0.74, SILL + 0.02, 10.6, 0.09)
  if (detail) for (const s of [-1, 1]) S.panel(win, D + s * 0.37 - 0.24, D + s * 0.37 + 0.24, 9.25, 10.4, 0.12)
  bx(wall, D - 1.1, w.y0 - 1.0, D + 1.1, w.y0 + 0.05, GROUND, SILL, true)
  {
    const y0 = w.y0 - 1.3, h = 1.5, z0 = 10.82, z1 = 10.98, zt = 11.95, P = (x: number, y: number, z: number): V3 => [D + x, y, z]
    bx(red, D - h, y0, D + h, w.y0 + 0.02, z0, z1)
    const c = P(0, w.y0, zt)
    triO(red, P(-h, y0, z1), P(h, y0, z1), c, [0, -1, 1])
    for (const s of [-1, 1]) triO(red, P(s * h, y0, z1), P(s * h, w.y0, z1), c, [s, 0, 1])
    for (const s of [-1, 1]) { // brackets
      const x = s * 1.15, b = 0.07, a: V3[] = [P(x, w.y0, 9.9), P(x, y0 + 0.35, z0), P(x, w.y0, z0)]
      for (const t of [-1, 1]) triO(wood, ...(a.map(([p, q, r]) => [p + t * b, q, r]) as [V3, V3, V3]), [t, 0, 0])
      quadO(wood, P(x - b, w.y0, 9.9), P(x + b, w.y0, 9.9), P(x + b, y0 + 0.35, z0), P(x - b, y0 + 0.35, z0), [0, -1, -1])
    }
  }
  if (detail) {
    S.box(frame, -9.65, -8.6, 9.95, 10.75, 0, 0.09) // the museum's board, left plain
    S.box(flat, GX - 0.03, GX + 0.03, 13.42, 13.5, 0, 0.62)
    const ring = (r: number, z: number): V3[] => Array.from({ length: 10 }, (_, i) => [GX + r * Math.cos((i * Math.PI) / 5), w.y0 - 0.6 + r * Math.sin((i * Math.PI) / 5), z])
    flat.loft([ring(0.3, 13.05), ring(0.12, 13.3), ring(0.06, 13.5)]); flat.cap(ring(0.3, 13.05), false); flat.cap(ring(0.06, 13.5), true)
  }

  const parts = [
    { part: wall, material: finish('biltmore-industries-pebbledash', 0xbdb2a0) },
    { part: red, material: finish('biltmore-industries-red-shingle', 0xbf6d62) },
    { part: win, material: PALETTE.window },
    { part: frame, material: finish('biltmore-industries-green-steel', 0x4f6157) },
    { part: flat, material: PALETTE.roof },
    { part: wood, material: finish('biltmore-industries-oak', 0x8a614a) },
  ]
  drop(parts, GROUND)
  return parts
}

if (import.meta.main) for (const detail of [false, true]) await save('avl-biltmore-industries', 'Charlotte Yale Building, Biltmore Industries', [35.621749, -82.544589], 4.67, build(detail), detail)
