/**
 * Winston-Salem Union Station, 300 South Martin Luther King Jr Drive,
 * Winston-Salem, NC (1924-26, Fellheimer & Wagner; reopened 2019).
 *
 * A one-storey Beaux-Arts station of red brick and limestone at street level
 * that drops two more concrete storeys down the hillside to the old tracks.
 * The state shown is the present one: photo of November 2017, plan and roof
 * of the newest state aerial. The tall chimney of older photos is in neither.
 *
 * Frame: origin at the OSM outline's centroid, x east, y north along the
 * building (bearing 6.4), z up, metres. z = 0 is the paved yard on the west
 * and south; the street on the north and east is at z = 8.1.
 *
 * Sources
 * - OpenStreetMap way/298239378 (ODbL): outline and identity.
 * - USGS 3DEP lidar USGS_LPC_NC_Phase4_Forsyth_2017_LAS_2019 (2017), 0.25 m
 *   grid. Measured above the yard: main parapet 14.1, main roof 13.75, raised
 *   corridor 16.4 (roof 16.1), portico 16.4, south unit 12.6 (roof 12.0), east
 *   portico 15.6, west canopy 3.65, street 8.1. The lidar sits about 1 m south
 *   and 0.5 m east of the outline; the model stands on the outline.
 * - NC OneMap orthophoto (latest), "NC OneMap terms: free and unrestricted
 *   use", https://services.nconemap.gov/secure/rest/services/Imagery/Orthoimagery_Latest/ImageServer:
 *   roof plan, plant and ducts added in the restoration, the canopy's width.
 * - National Register nomination, 1998, https://files.nc.gov/ncdcr/nr/FY1271.pdf
 *   (text): five bays by eight, east wing three by three, a lower one-bay unit
 *   along the south; concrete lower storeys; paired columns; medallions and
 *   flutes; the arched east entrance with paired pilasters and narrow windows
 *   beside it; paired windows on the west and south; loading doors with glass
 *   transoms under a braced canopy on the west.
 * - Photo, north and west: https://commons.wikimedia.org/wiki/File:Union_Station_(Winston-Salem,_N.C.).jpg,
 *   Jim Roberts, CC BY-SA 4.0 (2017).
 * - Postcard, north and east sides: https://www.flickr.com/photos/unclibraries_commons/22477623013/,
 *   UNC Libraries, Public Domain Mark ("No known copyright restrictions").
 *
 * Look-only, not relied on: the City of Winston-Salem's Local Historic
 * Landmark sheet no. 105 and the photo page of the nomination.
 *
 * Estimated: window sizes and the portico's storeys, scaled from the photo to
 * the lidar heights; the spacing of the lower west and the south windows (the
 * nomination gives their kind, not their number on the south); the opening of
 * the east entrance.
 * Doubts: no open photo shows the east entrance, the south side or the lower
 * west side as restored. The clerestory windows the nomination mentions do not
 * show in the photo's stretch of the corridor wall, so that wall is plain. The
 * flag, the carved eagle and the outside stair at the north-west corner are
 * left out.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { box, cylinder } from './dc-nationals-park'
import { block, panel, prism, quad, writeLod, type XY } from './clt-stadium-kit'

const AX: [V3, V3, V3] = [[1, 0, 0], [0, 1, 0], [0, 0, 1]]
const W = -16.65, E = 19.64, S = -15.9, N = 17.84, SU = -11.1, ME = 8.36, WN = 6.6
const CW = -7.95, CE = -0.2, PN = 19.86, PX = (CW + CE) / 2
const G = 8.1, TOP = 14.1, ROOF = 13.75, CT = 16.4

function build(detail: boolean) {
  const brick = new Part(), stone = new Part(), roof = new Part(), win = new Part(), conc = new Part(), wood = new Part()

  /** Walls of a parapeted block: concrete base, water table, brick, limestone band, brick, coping, sunken roof. */
  const mass = (poly: XY[], base: number, top: number, deck: number, band: number, low: Part | null) => {
    if (low) { prism(poly, 0, G, low, null); prism(poly, G, G + 0.45, stone, null) }
    prism(poly, low ? G + 0.45 : base, band, brick, null)
    prism(poly, band + 0.55, top - 0.18, brick, null)
    rim(poly, band, band + 0.55, 0.1, stone)
    rim(poly, top - 0.18, top, 0.08, stone)
    // Parapet's inner face and the roof behind it.
    const inner = inset(poly, 0.35)
    quadRing(poly, inner, top, stone)
    for (let i = 0; i < inner.length; i++) {
      const a = inner[i], b = inner[(i + 1) % inner.length]
      quad(brick, [[a[0], a[1], deck], [b[0], b[1], deck], [b[0], b[1], top], [a[0], a[1], top]], [-(b[1] - a[1]), b[0] - a[0], 0])
    }
    prism(inner, deck - 0.01, deck, roof, roof)
  }
  /** A band standing proud of a counter-clockwise outline, closed above and below. */
  const rim = (poly: XY[], z0: number, z1: number, d: number, p: Part) => {
    const out = inset(poly, -d)
    prism(out, z0, z1, p, null)
    quadRing(out, poly, z1, p)
    quadRing(out, poly, z0, p, -1)
  }
  const quadRing = (o: XY[], i: XY[], z: number, p: Part, up = 1) => {
    for (let k = 0; k < o.length; k++) {
      const l = (k + 1) % o.length
      quad(p, [[o[k][0], o[k][1], z], [o[l][0], o[l][1], z], [i[l][0], i[l][1], z], [i[k][0], i[k][1], z]], [0, 0, up])
    }
  }

  const main: XY[] = [[W, SU], [E, SU], [E, WN], [ME, WN], [ME, N], [W, N]]
  mass(main, 0, TOP, ROOF, 12.95, conc)
  mass([[W, S], [E, S], [E, SU], [W, SU]], 0, 12.6, 12.0, 11.45, conc)
  mass([[CW, SU], [CE, SU], [CE, N], [CW, N]], ROOF, CT, 16.1, 15.15, null)

  /** A window: limestone surround, glass, and in detail its sash bars. `s` runs along a wall walked with the outside on the right. */
  const window = (a: XY, b: XY, s: number, w: number, z0: number, z1: number, surround = true, apron = true) => {
    if (surround) panel(stone, a, b, s - w / 2 - 0.24, s + w / 2 + 0.24, apron ? G + 0.4 : z0 - 0.2, z1 + 0.3, 0.03)
    panel(win, a, b, s - w / 2, s + w / 2, z0, z1, 0.06)
    if (!detail) return
    panel(roof, a, b, s - 0.09, s + 0.09, z0, z1, 0.09)
    for (const t of z1 - z0 > 2.6 ? [1 / 3, 2 / 3] : [0.5]) panel(roof, a, b, s - w / 2, s + w / 2, z0 + (z1 - z0) * t - 0.05, z0 + (z1 - z0) * t + 0.05, 0.08)
  }
  const Z0 = G + 1.0, Z1 = G + 4.05
  // North front, two windows either side of the portico (walls are walked with the outside on the right).
  for (const s of [2.1, 5.5]) {
    window([CW, N], [W, N], s, 1.9, Z0, Z1)
    window([ME, N], [CE, N], ME - CE - s, 1.9, Z0, Z1)
  }
  // Main level, west: eight bays. East return and the wing's north side: three each.
  const bay = (N - SU) / 8
  for (let i = 0; i < 8; i++) {
    const s = bay * (i + 0.5)
    window([W, N], [W, SU], s, 1.7, Z0, Z1)
    window([W, N], [W, SU], s, 2.1, 5.1, 7.1, false, false)
    // Loading doors with a glass transom under the canopy.
    panel(wood, [W, N], [W, SU], s - 1.3, s + 1.3, 0, 2.5, 0.05)
    panel(win, [W, N], [W, SU], s - 1.3, s + 1.3, 2.55, 3.2, 0.05)
  }
  for (let i = 0; i < 3; i++) {
    window([ME, WN], [ME, N], (N - WN) * (i + 0.5) / 3, 1.9, Z0, Z1)
    window([E, WN], [ME, WN], (E - ME) * (i + 0.5) / 3, 1.9, Z0, Z1)
  }
  // South side: paired windows on the two upper storeys, doors and windows below.
  const sb = (E - W) / 9
  for (let i = 0; i < 9; i++) {
    const s = sb * (i + 0.5), a: XY = [W, S], b: XY = [E, S]
    window(a, b, s, 2.0, 9.1, 11.0, false, false)
    window(a, b, s, 2.0, 5.1, 7.1, false, false)
    if (i % 3 === 1) panel(wood, a, b, s - 1.3, s + 1.3, 0, 2.9, 0.05)
    else window(a, b, s, 2.0, 1.2, 3.1, false, false)
  }

  // North portico: paired columns, entablature, stepped parapet; the arched entrance behind.
  const zc = G + 6.6, ze = G + 7.3, zk = G + 7.7
  // Pylons close the portico to the wings; the side of each carries the scroll down to the wing's parapet.
  block(stone, CW, N - 0.2, CW + 0.75, N + 0.12, G - 1.6, zc)
  block(stone, CE - 0.75, N - 0.2, CE, N + 0.12, G - 1.6, zc)
  // Entrance wall with a segmental arch, set in the porch.
  const o = 2.0, sp = G + 5.0, cr = G + 5.75, y0 = N + 0.04, seg = detail ? 12 : 8
  const arc = (h: number, z0: number, z1: number): V3[] => Array.from({ length: seg + 1 }, (_, i) => {
    const R = (h * h + (z1 - z0) ** 2) / (2 * (z1 - z0)), a0 = Math.asin(h / R), t = -a0 + 2 * a0 * i / seg
    return [PX + R * Math.sin(t), 0, z1 - R + R * Math.cos(t)]
  })
  quad(stone, [[CW + 0.75, y0, G], [CE - 0.75, y0, G], [CE - 0.75, y0, zc], [CW + 0.75, y0, zc]], [0, 1, 0])
  const fan = (p: Part, h: number, base: number, z0: number, z1: number, y: number) => {
    const A = arc(h, z0, z1)
    for (let i = 0; i < seg; i++) quad(p, [[A[i][0], y, base], [A[i + 1][0], y, base], [A[i + 1][0], y, A[i + 1][2]], [A[i][0], y, A[i][2]]], [0, 1, 0])
  }
  fan(roof, o + 0.12, G, sp, cr + 0.1, y0 + 0.02)
  fan(win, o, G + 2.65, sp, cr, y0 + 0.05)
  if (detail) {
    // Raised limestone archivolt, and the transom's bars.
    const A = arc(o + 0.55, sp, cr + 0.5), B = arc(o + 0.12, sp, cr + 0.1)
    for (let i = 0; i < seg; i++) quad(stone, [[A[i][0], y0 + 0.12, A[i][2]], [A[i + 1][0], y0 + 0.12, A[i + 1][2]], [B[i + 1][0], y0 + 0.12, B[i + 1][2]], [B[i][0], y0 + 0.12, B[i][2]]], [0, 1, 0])
    for (const s of [-1, 1]) block(stone, PX + s * (o + 0.335) - 0.215, y0, PX + s * (o + 0.335) + 0.215, y0 + 0.12, G, sp)
    for (const x of [-1, 0, 1]) quad(roof, [[PX + x - 0.05, y0 + 0.08, G + 2.65], [PX + x + 0.05, y0 + 0.08, G + 2.65], [PX + x + 0.05, y0 + 0.08, sp + 0.45], [PX + x - 0.05, y0 + 0.08, sp + 0.45]], [0, 1, 0])
    for (const z of [3.8, 4.95]) quad(roof, [[PX - o, y0 + 0.07, G + z - 0.04], [PX + o, y0 + 0.07, G + z - 0.04], [PX + o, y0 + 0.07, G + z + 0.04], [PX - o, y0 + 0.07, G + z + 0.04]], [0, 1, 0])
  }
  for (let i = 0; i < 4; i++) {
    const x = PX - o + o * 2 * (i + 0.5) / 4
    quad(wood, [[x - 0.44, y0 + 0.05, G + 0.05], [x + 0.44, y0 + 0.05, G + 0.05], [x + 0.44, y0 + 0.05, G + 2.4], [x - 0.44, y0 + 0.05, G + 2.4]], [0, 1, 0])
    if (detail) quad(win, [[x - 0.22, y0 + 0.08, G + 0.5], [x + 0.22, y0 + 0.08, G + 0.5], [x + 0.22, y0 + 0.08, G + 2.05], [x - 0.22, y0 + 0.08, G + 2.05]], [0, 1, 0])
  }
  // The floor the columns stand on.
  block(stone, CW, N, CE, PN + 0.1, G - 1.6, G + 0.08)
  const cy = PN - 0.55, n = detail ? 16 : 10
  const column = (x: number, y: number) => {
    const r = 0.41, ring = (R: number, z: number): V3[] => Array.from({ length: n }, (_, i) => { const a = (i / n) * 2 * Math.PI; return [x + R * Math.cos(a), y + R * Math.sin(a), z] })
    const smooth = (r0: number, z0: number, r1: number, z1: number) => {
      const A = ring(r0, z0), B = ring(r1, z1), sl = (r0 - r1) / (z1 - z0)
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n, na: V3 = [A[i][0] - x, A[i][1] - y, r0 * sl], nb: V3 = [A[j][0] - x, A[j][1] - y, r0 * sl]
        quad(stone, [A[i], A[j], B[j], B[i]], [na[0] + nb[0], na[1] + nb[1], 0.01], [na, nb, nb, na])
      }
    }
    if (detail) {
      box(stone, [x, y, G + 0.16], AX, [0.55, 0.55, 0.1])
      smooth(0.56, G + 0.26, 0.56, G + 0.36); stone.cap(ring(0.56, G + 0.36), true)
      smooth(0.5, G + 0.36, 0.46, G + 0.5); stone.cap(ring(0.46, G + 0.5), true)
    } else box(stone, [x, y, G + 0.24], AX, [0.52, 0.52, 0.18])
    smooth(r, G + 0.4, 0.35, zc - 0.85)
    if (detail) {
      smooth(0.41, zc - 0.87, 0.41, zc - 0.78); stone.cap(ring(0.41, zc - 0.78), true); stone.cap(ring(0.41, zc - 0.87), false)
      smooth(0.36, zc - 0.78, 0.44, zc - 0.45); smooth(0.38, zc - 0.45, 0.58, zc - 0.12); stone.cap(ring(0.44, zc - 0.45), true)
    } else smooth(0.35, zc - 0.85, 0.56, zc - 0.12)
    box(stone, [x, y, zc - 0.06], AX, [0.56, 0.56, 0.06], true)
  }
  const cols = [CW + 0.55, CW + 1.75, CE - 1.75, CE - 0.55]
  for (const x of cols) column(x, cy)
  // Entablature with its soffit; cornice; parapet with the raised middle.
  block(stone, CW, N, CE, PN, zc, ze, stone, true)
  block(stone, CW - 0.4, N + 0.1, CE + 0.4, PN + 0.4, ze, zk, stone, true)
  if (detail) block(stone, CW - 0.18, N + 0.1, CE + 0.18, PN + 0.18, ze - 0.16, ze, stone, true)
  block(stone, CW - 0.02, N - 1.1, CE + 0.02, PN, 15.1, CT + 0.02, roof)
  block(stone, CW - 0.02, N - 1.1, CE + 0.02, N, TOP - 0.1, 15.1)
  block(stone, PX - 2.6, PN - 0.8, PX + 2.6, PN + 0.02, CT, CT + 0.3)
  if (detail) {
    block(stone, CW - 0.07, PN - 0.4, CE + 0.07, PN + 0.07, CT - 0.14, CT + 0.02, stone, true)
    // Medallions and flutes: over each column on the front, and along the two short sides.
    const disc = (c: V3, u: V3, nrm: V3) => {
      const P = (a: number, r: number, d: number): V3 => [c[0] + u[0] * Math.cos(a) * r + nrm[0] * d, c[1] + u[1] * Math.cos(a) * r + nrm[1] * d, c[2] + Math.sin(a) * r]
      for (let i = 0; i < 12; i++) {
        const a = i / 12 * 2 * Math.PI, b = (i + 1) / 12 * 2 * Math.PI, m = (a + b) / 2
        quad(stone, [P(a, 0.26, 0), P(b, 0.26, 0), P(b, 0.26, 0.09), P(a, 0.26, 0.09)], [u[0] * Math.cos(m), u[1] * Math.cos(m), Math.sin(m)])
        quad(stone, [P(0, 0, 0.05), P(a, 0.26, 0.09), P(b, 0.26, 0.09), P(b, 0.26, 0.09)], nrm)
      }
    }
    const zm = (zc + ze) / 2 - 0.05
    for (const x of cols) disc([x, PN, zm], [1, 0, 0], [0, 1, 0])
    for (const x0 of [CW + 0.9, CE - 1.4]) for (let k = 0; k < 4; k++) block(stone, x0 + k * 0.15, PN, x0 + k * 0.15 + 0.07, PN + 0.05, zm - 0.25, zm + 0.25, stone, true)
    for (const [x, s] of [[CW, -1], [CE, 1]] as const) for (const y of [PN - 0.4, PN - 1.6]) disc([x, y, zm], [0, 1, 0], [s, 0, 0])
  }
  // The scrolls that bring the entablature down to the wings' parapets.
  for (const s of [-1, 1]) {
    const x = s < 0 ? CW : CE, k = detail ? 8 : 5, r = 0.95, F = N - 0.02, B = N - 0.45
    for (let i = 0; i < k; i++) {
      const a = Math.PI / 2 * i / k, b = Math.PI / 2 * (i + 1) / k
      const p = (t: number): XY => [x + s * r * (1 - Math.cos(t)), TOP + 0.02 + r * (1 - Math.sin(t))]
      const [xa, za] = p(a), [xb, zb] = p(b)
      quad(stone, [[xa, F, TOP - 0.1], [xb, F, TOP - 0.1], [xb, F, zb], [xa, F, za]], [0, 1, 0])
      quad(stone, [[xa, B, TOP - 0.1], [xb, B, TOP - 0.1], [xb, B, zb], [xa, B, za]], [0, -1, 0])
      quad(stone, [[xa, F, za], [xb, F, zb], [xb, B, zb], [xa, B, za]], [s, 0, 1])
    }
  }
  // Flagpole on the portico.
  cylinder(stone, [PX, N - 0.6], detail ? 0.07 : 0.1, CT - 0.3, CT + 8.5, 6, stone)

  // East entrance: an engaged limestone portico with paired pilasters round an arch.
  const ey = (WN + SU) / 2, ew = 3.5
  block(stone, E - 0.6, ey - ew, E + 0.35, ey + ew, G - 1.6, 15.2)
  block(stone, E - 0.7, ey - ew - 0.2, E + 0.6, ey + ew + 0.2, 14.45, 14.85, stone, true)
  block(stone, E - 0.6, ey - ew + 0.6, E + 0.35, ey + ew - 0.6, 15.2, 15.6)
  const ea: XY = [E + 0.35, ey - ew], eb: XY = [E + 0.35, ey + ew]
  panel(win, ea, eb, ew - 1.45, ew + 1.45, G + 2.6, G + 4.9, 0.05, true)
  panel(wood, ea, eb, ew - 1.45, ew + 1.45, G + 0.05, G + 2.5, 0.05)
  for (const s of [-1, 1]) {
    for (const d of [2.05, 2.95]) block(stone, E + 0.35, ey + s * d - 0.32, E + 0.52, ey + s * d + 0.32, G - 1.6, 14.45)
    const c = (E: number) => E
    window([c(E), SU], [c(E), WN], ey - SU + s * 4.3, 0.75, Z0, Z1, false, false)
    window([c(E), SU], [c(E), WN], ey - SU + s * 6.95, 1.7, Z0, Z1)
  }

  // West canopy over the loading doors.
  block(roof, W - 3.0, SU - 4.2, W, N - 0.6, 3.4, 3.65, roof, true)
  if (detail) for (let i = 0; i <= 8; i++) {
    const y = N - 0.75 - (N - SU + 3.3) * i / 8, a: V3 = [W, y, 5.0], b: V3 = [W - 2.7, y, 3.65]
    const u: V3 = [b[0] - a[0], 0, b[2] - a[2]], l = Math.hypot(...u), k: V3 = [u[0] / l, 0, u[2] / l]
    box(roof, [(a[0] + b[0]) / 2, y, (a[2] + b[2]) / 2], [k, [0, 1, 0], [-k[2], 0, k[0]]], [l / 2, 0.05, 0.05], true)
    box(roof, [W - 1.45, y, 3.32], AX, [1.45, 0.07, 0.08], true)
  }

  // Roof plant of the restoration, from the aerial.
  block(roof, 1.2, -4.4, 16.4, 0.7, ROOF, ROOF + 1.0)
  block(roof, -13.1, 0, -11.7, 12.5, ROOF, ROOF + 0.6)
  block(roof, -12.8, -5.4, -9.6, -1.6, ROOF, ROOF + 1.1)
  block(roof, -12.9, 12.5, -10.2, 14.4, ROOF, ROOF + 0.9)
  if (detail) for (const x of [2.6, 6.2, 9.4, 12.2]) block(conc, x, -2.8, x + 2.0, -0.2, ROOF + 1.0, ROOF + 1.6)
  block(roof, -15.6, -14.9, -12.6, -11.9, 12.0, 13.0)
  block(roof, -0.4, -14.8, 8.2, -11.9, 12.0, 12.8)

  return [
    { part: brick, material: finish('station-brick', 0xb0705c) },
    { part: stone, material: PALETTE.stone },
    { part: roof, material: PALETTE.roof },
    { part: win, material: PALETTE.window },
    { part: conc, material: finish('concrete', 0xcdc8bd) },
    { part: wood, material: finish('oak-doors', 0xa8693f) },
  ]
}

/** Offsets a counter-clockwise right-angled outline inwards by d (outwards if negative). */
function inset(poly: XY[], d: number): XY[] {
  return poly.map((p, i) => {
    const a = poly[(i + poly.length - 1) % poly.length], b = poly[(i + 1) % poly.length]
    const nrm = (q: XY, r: XY): XY => { const l = Math.hypot(r[0] - q[0], r[1] - q[1]); return [-(r[1] - q[1]) / l, (r[0] - q[0]) / l] }
    const m = nrm(a, p), k = nrm(p, b)
    return [p[0] + d * (m[0] + k[0]), p[1] + d * (m[1] + k[1])]
  })
}

if (import.meta.main) for (const detail of [false, true])
  await writeLod('wsnc-union-station', 'Winston-Salem Union Station', build(detail), { generator: 'generators/wsnc-union-station.ts' }, detail)
