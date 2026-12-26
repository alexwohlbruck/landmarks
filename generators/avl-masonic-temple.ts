/**
 * Asheville Masonic Temple (1913-15, Richard Sharp Smith), 80 Broadway,
 * Asheville, North Carolina — original procedural geometry, CC0-1.0.
 * bun generators/avl-masonic-temple.ts writes models/avl-masonic-temple.glb
 * (low) and .detail.glb (detail) from one builder. Uses `Face`, `band`,
 * `settle` and `save` from avl-city-hall.ts.
 *
 * Map frame: x east, y north, z up, metres. Anchor = centroid of the two OSM
 * ways, -82.5523428 35.5981442; bearing -15 (its walls). The front looks west
 * over Broadway, the long north side over Woodfin Street. y = 0 is the lowest
 * ground the building touches, by the north side. Elevation 0.
 *
 * Identity, in order: the tall limestone portico, two pairs of giant Ionic
 * columns before open balconies, on a brick base with a deep round arch; the
 * red-tiled hip roof with wide white eaves over the front part; the higher
 * lodge hall behind with its stepped and gabled parapets and blind arch; red
 * brick with grey stone lintels over a rough granite basement.
 *
 * Evidence
 * - Identity: Wikipedia, "Asheville Masonic Temple" (80 Broadway; Wikidata
 *   Q19864822), its coordinates, and the name carved over the door.
 * - OSM has no name or address on it and splits it into way/490235622 (the
 *   front) and way/490235623 (the back). Lidar and NAIP show one building
 *   over both, 41 x 18 m; the separate brick building to the east is
 *   way/490235624 and is not part of it. OSM draws the back 2.5 m too narrow
 *   on each side together; lidar and photos show its walls flush with the
 *   front's, so it is built so.
 * - USGS 3DEP lidar NC_Phase5_Buncombe_2017 (2017 flight), 0.5 m, read in
 *   this frame; z in this code = NAVD88 - 660.52, and `settle` then moves all
 *   but the feet to the map's own lowest ground. MEASURED: eaves 18.5, the
 *   hip roof's flat top 23.3, portico roof 19.3 and parapet 20.8, the ramp
 *   roof 23.4 to 27.5, hall roof 27.5, gable tops 28.2, chimney 29.8. The
 *   lidar sits 1.3 m south of OSM; the model follows OSM.
 * - Photos (Wikimedia Commons, all Warren LeMay, CC0): "Asheville Masonic
 *   Temple Scottish Rite Cathedral, Asheville, NC (39780442993).jpg" and
 *   "(39780442823)" (the front), "(45830201275)" and "(39780444723)" (the
 *   north side), "(31804132437)" and "(45830198655)" (the south side),
 *   "Front Facade, ... (31804133397)" (the columns and balcony), "Old Masonic
 *   Temple building, Broadway Street, Asheville, NC 2019.jpg" (the south).
 * - Published: opened April 1915; pressed brick, limestone and grey brick
 *   trim, granite foundation, red tile hip roof, paired Ionic columns.
 * - ESTIMATED: windows, storey heights, column size and the porch depth,
 *   scaled from the photos against the lidar heights.
 * - Doubts: no photo shows the east end, so it is plain. The two carved
 *   names are blank panels.
 *
 * Night: no night photo; only the windows and the entrance glow.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { block, cap, inset, lathe, rect, walls, type XY } from './chi-aon-center'
import { Face, band, save, settle } from './avl-city-hall'

/** The map stands y = 0 at 663.45 m (tools/terrain.ts check), 2.93 above the datum the heights here are read from. */
const SETTLE = -2.93
const X0 = -17.5, X1 = -7, X2 = 20.6 // the front wall, where the hall begins, the east end
const Y0 = -8.9, Y1 = 8.7 // the south and north walls
const PX = -19.8, PY = -0.35, PH = 4.1 // the portico's front, its centre line and half-width
const EAVE = 18.5, DECK = 23.3, HALL = 27.5

function build(detail: boolean) {
  Face.lite = !detail
  const brick = new Part(), stone = new Part(), win = new Part(), tile = new Part(), roof = new Part(), granite = new Part()
  /** A flat convex polygon, turned to face `d`. */
  const sheet = (p: Part, pts: V3[], d: V3) => {
    const u = pts[1].map((v, i) => v - pts[0][i]), w = pts[2].map((v, i) => v - pts[0][i])
    const s = (u[1] * w[2] - u[2] * w[1]) * d[0] + (u[2] * w[0] - u[0] * w[2]) * d[1] + (u[0] * w[1] - u[1] * w[0]) * d[2]
    p.cap(pts, s > 0)
  }
  const UP: V3 = [0, 0, 1]
  type Head = 'block' | 'step' | 'none'
  const window = (f: Face, t: number, w: number, z0: number, z1: number, head: Head = 'block', out = 0) => {
    const h = w / 2
    if (detail) {
      f.box(stone, t - h - 0.13, t + h + 0.13, z0 - 0.1, z1 + 0.1, out, out + 0.05)
      f.panel(win, t - h, t + h, z0, z1, out + 0.08)
      f.panel(stone, t - h, t + h, (z0 + z1) / 2 - 0.05, (z0 + z1) / 2 + 0.05, out + 0.11)
      f.box(stone, t - h - 0.25, t + h + 0.25, z0 - 0.35, z0 - 0.1, out, out + 0.18)
    } else f.panel(win, t - h, t + h, z0, z1, out + 0.05)
    if (head === 'none') return
    f.prism(stone, [[t - h - 0.05, z1 + 0.1], [t + h + 0.05, z1 + 0.1], [t + h + 0.25, z1 + 0.65], [t - h - 0.25, z1 + 0.65]], out, out + 0.1)
    if (head === 'step') f.box(stone, t - 0.4, t + 0.4, z1 + 0.65, z1 + 0.95, out, out + 0.1)
  }
  const west: XY = [-1, 0], north: XY = [0, 1], south: XY = [0, -1], east: XY = [1, 0]
  const N = new Face([0, Y1], north), S = new Face([0, Y0], south), W = new Face([X0, 0], west), E = new Face([X2, 0], east)
  // t runs to the right seen from outside: -x on the north, +x on the south, -y on the west
  const BASE = 5.4, BELT0 = 10.4, BELT1 = 10.9

  // --- the walls -------------------------------------------------------------
  const body = rect(X0, Y0, X2, Y1)
  walls(granite, inset(body, -0.12), 0, BASE)
  body.forEach((a, i) => { const j = (i + 1) % 4, o = inset(body, -0.12); granite.quad([...o[i], BASE], [...o[j], BASE], [...body[j], BASE], [...a, BASE]) })
  walls(brick, rect(X0, Y0, X1, Y1), BASE, EAVE)
  // the stone belt round the street sides
  for (const [f, a, b] of [[N, -X2, -X0], [W, -Y1, -Y0]] as [Face, number, number][]) {
    f.box(stone, a, b, BELT0, BELT1, 0, 0.14)
    if (detail) for (let z = 6.2; z < 10; z += 0.75) f.panel(granite, a, b, z, z + 0.07, 0.02) // the grooved ground storey
  }

  // --- the front part's hip roof, eaves on the north and west -----------------
  {
    const O = 1.15, w = X0 - O, n = Y1 + O, dw = -14, dn = 4.6, ds = -5.2, PAR = 20.7
    walls(brick, rect(X0, Y0, X1, Y1), EAVE, EAVE + 0.02)
    // the white boarded eave: soffit and fascia
    sheet(stone, [[w, Y0, EAVE], [w, n, EAVE], [X0, Y1, EAVE], [X0, Y0, EAVE]], [0, 0, -1])
    sheet(stone, [[w, n, EAVE], [X1, n, EAVE], [X1, Y1, EAVE], [X0, Y1, EAVE]], [0, 0, -1])
    sheet(stone, [[w, Y0, EAVE], [w, n, EAVE], [w, n, EAVE + 0.3], [w, Y0, EAVE + 0.3]], [-1, 0, 0])
    sheet(stone, [[w, n, EAVE], [X1, n, EAVE], [X1, n, EAVE + 0.3], [w, n, EAVE + 0.3]], [0, 1, 0])
    N.box(stone, -X1, -X0, EAVE - 0.65, EAVE, 0, 0.1); W.box(stone, -Y1, -Y0, EAVE - 0.65, EAVE, 0, 0.1)
    const e = EAVE + 0.3
    const xs = w + ((20.4 - e) * (dw - w)) / (DECK - e) // where the south slope's hip meets the wall
    sheet(tile, [[w, Y0, e], [w, n, e], [dw, dn, DECK], [dw, ds, DECK], [xs, Y0, 20.4]], [-1, 0, 1])
    sheet(tile, [[w, n, e], [X1, n, e], [X1, dn, DECK], [dw, dn, DECK]], [0, 1, 1])
    sheet(roof, [[dw, ds, DECK], [X1, ds, DECK], [X1, dn, DECK], [dw, dn, DECK]], UP)
    sheet(tile, [[xs, Y0, 20.4], [X1, Y0, 20.4], [X1, ds, DECK], [dw, ds, DECK]], [0, -1, 1])
    // the boxed ends of the eaves
    sheet(stone, [[w, Y0, EAVE], [X0, Y0, EAVE], [X0, Y0, e + (O * (DECK - e)) / (dw - w)], [w, Y0, e]], [0, -1, 0])
    sheet(stone, [[X1, Y1, EAVE], [X1, n, EAVE], [X1, n, e], [X1, Y1, e + (O * (DECK - e)) / (n - dn)]], [1, 0, 0])
    // the south wall runs up as a parapet, a little higher at the street corner
    const p: XY[] = [[X0, EAVE + 0.02], [X1, EAVE], [X1, PAR], [X0 + 0.6, PAR], [X0 + 0.6, PAR + 0.5], [X0, PAR + 0.5]]
    S.prism(brick, p, -0.4, 0, true)
    if (detail) S.box(stone, X0 + 0.6, X1, PAR, PAR + 0.15, -0.45, 0.08, true)
    // the dormer block, vents and chimney on the deck
    block(granite, roof, rect(-10.8, 1.6, -7.8, 4.6), 22, 25, 0.15)
    block(granite, roof, rect(-8.6, -5, -7.2, -2.7), 23, 24.4, 0.1)
    block(brick, stone, rect(-12.4, 6.0, -10.6, 7.0), 20, 23.4, 0.1)
  }

  // --- the lodge hall ----------------------------------------------------------
  {
    const A = 4.2 // its gables' axis
    // gable outlines, x left to right, from the wall's foot
    const top: XY[] = [[X1, 25.0], [-4.6, 25.1], [-3.4, 25.6], [-3.4, 26.8], [0.4, 26.9], [A, 28.25], [8, 26.9], [11.8, 26.8], [11.8, 25.7], [13, 25.2], [14.4, 24.7]]
    const EN = 21.4, ES = 24.0
    const wall = (f: Face, s: number, pts: XY[], eave: number, foot: number, x0?: number) => {
      // slices under the outline, so the concave steps stay clean
      for (let i = 0; i < pts.length - 1; i++) {
        const [a, za] = pts[i], [b, zb] = pts[i + 1]
        if (b - a < 1e-6) continue
        const q: V3[] = [f.P(a * s, BASE), f.P(b * s, BASE), f.P(b * s, zb), f.P(a * s, za)]
        sheet(brick, q, [f.n[0], f.n[1], 0])
        const back = -0.55
        sheet(stone, [f.P(a * s, za), f.P(b * s, zb), f.P(b * s, zb, back), f.P(a * s, za, back)], UP)
        sheet(brick, [f.P(a * s, 21, back), f.P(b * s, 21, back), f.P(b * s, zb, back), f.P(a * s, za, back)], [-f.n[0], -f.n[1], 0])
      }
      for (let i = 0; i < pts.length - 1; i++) { // the steps' risers
        const [a, za] = pts[i], [b, zb] = pts[i + 1]
        if (b - a < 1e-6) sheet(brick, [f.P(a * s, za), f.P(a * s, zb), f.P(a * s, zb, -0.55), f.P(a * s, za, -0.55)], [zb > za ? -1 : 1, 0, 0])
      }
      if (x0 !== undefined) { // the lower wall east of the gable
        sheet(brick, [f.P(x0 * s, BASE), f.P(X2 * s, BASE), f.P(X2 * s, eave), f.P(x0 * s, eave)], [f.n[0], f.n[1], 0])
        sheet(brick, [f.P(x0 * s, eave), f.P(x0 * s, pts[pts.length - 1][1]), f.P(x0 * s, pts[pts.length - 1][1], -0.55), f.P(x0 * s, eave, -0.55)], [1, 0, 0])
      }
      const [a, z] = pts[0] // its west end, up from what stands before it
      sheet(brick, [f.P(a * s, foot), f.P(a * s, z), f.P(a * s, z, -0.55), f.P(a * s, foot, -0.55)], [-1, 0, 0])
    }
    wall(N, -1, top, EN, EAVE, 14.4)
    // the south wall has an open slot for light beside the front part
    const SLOT0 = -5.9, SLOT1 = -3.4
    wall(S, 1, [[X1, 25.0], [SLOT0, 25.1]], ES, EAVE)
    wall(S, 1, top.slice(3), ES, 25.6, 14.4)
    sheet(brick, [S.P(SLOT0, BASE), S.P(SLOT1, BASE), S.P(SLOT1, 9.6), S.P(SLOT0, 9.6)], [0, -1, 0])
    sheet(brick, [S.P(SLOT0, 24), S.P(SLOT1, 24), S.P(SLOT1, 25.6), S.P(SLOT0, 25.1)], [0, -1, 0])
    sheet(stone, [S.P(SLOT0, 25.1), S.P(SLOT1, 25.6), S.P(SLOT1, 25.6, -2), S.P(SLOT0, 25.1, -2)], UP)
    sheet(brick, [S.P(SLOT0, 24), S.P(SLOT1, 24), S.P(SLOT1, 24, -1.8), S.P(SLOT0, 24, -1.8)], [0, 0, -1])
    sheet(brick, [S.P(SLOT0, 9.6), S.P(SLOT1, 9.6), S.P(SLOT1, 9.6, -1.8), S.P(SLOT0, 9.6, -1.8)], UP)
    S.panel(brick, SLOT0, SLOT1, 9.6, 24, -1.8)
    for (const [x, d] of [[SLOT0, 1], [SLOT1, -1]]) sheet(brick, [S.P(x, 9.6), S.P(x, 24), S.P(x, 24, -1.8), S.P(x, 9.6, -1.8)], [d, 0, 0])
    for (const [z0, z1] of [[11.4, 13.4], [16.2, 18.2], [20.6, 22.8]]) window(S, (SLOT0 + SLOT1) / 2 + 0.3, 1.3, z0, z1, 'none', -1.8)

    // the roof: a ramp up from the front part, then the flat, tile slopes at the east corners
    const y0 = Y0 + 0.5, y1 = Y1 - 0.5
    sheet(granite, [[X1, Y0 + 0.55, EAVE], [X1, Y1 - 0.55, EAVE], [X1, Y1 - 0.55, 23.4], [X1, Y0 + 0.55, 23.4]], [-1, 0, 0]) // the boarded wall over the front roof
    sheet(tile, [[X1, y0, 23.4], [A - 0.4, y0, HALL], [A - 0.4, y1, HALL], [X1, y1, 23.4]], [-1, 0, 2])
    sheet(roof, [[A - 0.4, y0, HALL], [12.2, y0, HALL], [12.2, y1, HALL], [A - 0.4, y1, HALL]], UP)
    sheet(roof, [[12.2, Y0 + 2.4, HALL], [X2, Y0 + 2.4, HALL], [X2, 6.0, HALL], [12.2, 6.0, HALL]], UP)
    sheet(tile, [[14.4, Y1 + 0.5, EN], [X2, Y1 + 0.5, EN], [X2, 6.0, HALL], [14.4, 6.0, HALL]], [0, 1, 1])
    sheet(tile, [[12.2, Y1 - 0.5, 24.5], [14.4, Y1 - 0.5, 23], [14.4, 6.0, HALL], [12.2, 6.0, HALL]], [0, 1, 1])
    sheet(tile, [[12.2, Y0, ES], [X2, Y0, ES], [X2, Y0 + 2.4, HALL], [12.2, Y0 + 2.4, HALL]], [0, -1, 1])
    // the flat's edge over the parapets' low shoulders
    sheet(brick, [[5, y0, 25], [12.2, y0, 25], [12.2, y0, HALL], [5, y0, HALL]], [0, -1, 0])
    sheet(brick, [[5, y1, 25], [12.2, y1, 25], [12.2, y1, HALL], [5, y1, HALL]], [0, 1, 0])
    // the ends of the flat where the tile slopes begin beside it
    sheet(brick, [[12.2, 6.0, HALL], [12.2, y1, HALL], [12.2, y1, 24.5]], [1, 0, 0])
    sheet(brick, [[12.2, y0, HALL], [12.2, Y0 + 2.4, HALL], [12.2, y0, ES + 0.7]], [1, 0, 0])
    N.box(stone, -X2, -14.4, EN - 0.4, EN, 0, 0.5, true)
    // the east end, a parapet with raked shoulders
    E.prism(brick, [[Y0, BASE], [Y1, BASE], [Y1, EN + 0.4], [6.0, HALL + 0.5], [Y0 + 2.4, HALL + 0.5], [Y0, ES + 0.4]], -0.45, 0, true)
    // the chimney
    block(brick, stone, rect(11.0, Y0, 12.9, Y0 + 1.7), 23, 29.8, 0.12)

    // the north gable's facade: pilaster edges, cornice, blind arch, the small windows
    const t = (x: number) => -x
    N.box(brick, t(11.9), t(-3.5), 24.9, 25.3, 0, 0.35)
    N.box(stone, t(11.9), t(-3.5), 25.3, 25.55, 0, 0.5)
    N.box(stone, t(11.4), t(-3.0), 23.9, 24.1, 0, 0.14)
    for (const x of [-3.0, 11.4]) N.box(brick, t(x) - 0.45, t(x) + 0.45, BASE, 24.9, 0, 0.18)
    const ARCH = 3.7, SP = 19.2, seg = detail ? 14 : 8
    for (let i = 0; i < seg; i++) { // the ring of the blind arch, a course proud of the wall
      const P = (r: number, k: number): XY => [t(A) + r * Math.cos((k / seg) * Math.PI), SP + r * Math.sin((k / seg) * Math.PI)]
      N.prism(brick, [P(ARCH, i), P(ARCH + 0.4, i), P(ARCH + 0.4, i + 1), P(ARCH, i + 1)], 0, 0.22)
    }
    N.box(stone, t(A) - ARCH - 0.4, t(A) + ARCH + 0.4, 18.9, 19.2, 0, 0.16)
    const four = [-2.85, -0.95, 0.95, 2.85]
    for (const q of four) {
      window(N, t(A) + q, 1.15, 17.0, 18.3, 'none')
      if (detail) N.panel(stone, t(A) + q - 0.55, t(A) + q + 0.55, 12.0, 13.2, 0.06)
      else N.panel(stone, t(A) + q - 0.5, t(A) + q + 0.5, 12.0, 13.2, 0.04)
      window(N, t(A) + q, 1.25, 7.0, 8.6)
    }
    for (const q of [-3.8, -1.9, 0, 1.9, 3.8]) N.box(brick, t(A) + q - 0.22, t(A) + q + 0.22, BELT1, q === 0 || Math.abs(q) < 3 ? SP + Math.sqrt(ARCH * ARCH - q * q) : SP - 0.3, 0, 0.14)
    // east of it: pairs of small windows
    for (const x of [15.4, 17.6]) { window(N, t(x), 1.2, 7.0, 8.7); if (detail) N.panel(stone, t(x) - 0.55, t(x) + 0.55, 12.0, 13.3, 0.06) }
    N.panel(stone, t(15.6) - 0.6, t(15.6) + 0.6, 16.4, 18.6, 0.05)
    // the bay between the gable and the front part
    const m = t(-5.2)
    window(N, m, 1.3, 6.4, 9.0); window(N, m, 1.4, 11.5, 14.5); window(N, m, 1.3, 16.0, 18.0); window(N, m, 1.3, 21.0, 23.1)
    // the south wall's few windows
    for (const [x, z0, z1] of [[4.2, 15.8, 17.7], [8, 15.8, 17.7], [4.6, 11.6, 13], [7, 11.6, 13], [2.6, 7.2, 8.8], [5, 7.2, 8.8], [7.4, 7.2, 8.8]]) window(S, x, 1.2, z0, z1, 'none')
    if (detail) { // the red fire escape in the south-east corner
      for (const z of [8.2, 11.8, 15.4]) S.box(brick, 15.4, 19.6, z, z + 0.15, 0, 1.3, true)
      for (const x of [15.5, 19.5]) S.box(brick, x - 0.07, x + 0.07, 4.5, 16.5, 1.15, 1.3, true)
      for (const [a, b, z] of [[16.2, 18.8, 4.7], [18.8, 16.2, 8.35], [16.2, 18.8, 11.95]]) { // its flights
        const l = Math.min(a, b), h = Math.max(a, b), zl = a < b ? z : z + 3.4, zh = a < b ? z + 3.4 : z
        S.prism(brick, [[l, zl], [h, zh], [h, zh + 0.3], [l, zl + 0.3]], 0.35, 1.0, true)
      }
    }
  }

  // --- windows of the front part ----------------------------------------------
  const ROWS: [number, number, Head][] = [[6.2, 9.0, 'block'], [11.6, 14.6, 'block'], [16.0, 17.8, 'none']]
  for (const x of [-15.6, -11.4]) for (const [z0, z1, h] of ROWS) window(N, -x, x < -13 ? 1.9 : 1.5, z0, z1, h)
  window(N, 8.4, 1.2, 11.6, 14.4); window(N, 8.4, 1.1, 16.0, 17.8, 'none')
  for (const x of [-8.9, -7.4]) window(N, -x, 1.0, 6.2, 8.9)
  for (const y of [6.6, -7.0]) for (const [z0, z1, h] of ROWS) window(W, -y, 1.6, z0, z1, z0 > 11 && h === 'block' ? 'step' : h)
  for (const x of [-15.0, -10.0]) for (const [z0, z1] of [[11.6, 14.6], [16.0, 17.8]]) window(S, x, 1.5, z0, z1)
  window(S, -15, 1.7, 6.2, 9.0)
  // the basement's grey lights
  for (const x of [-15.6, -11.4, -8, -5.2, 1.3, 3.2, 16.5]) N.panel(roof, -x - 0.8, -x + 0.8, 4.0, 5.1, 0.15)
  for (const y of [6.6, -7.0]) W.panel(roof, -y - 0.7, -y + 0.7, 4.2, 5.1, 0.15)

  // --- the portico --------------------------------------------------------------
  {
    const f = new Face([PX, PY], west), SILL = 11.0, CAP = 17.4
    // the plan: a square front, a short return, then a round shoulder back to the wall
    const n = detail ? 6 : 3, RC = 1.15, IN0 = X0 + 1.6
    const arc = (s: number): XY[] => Array.from({ length: n + 1 }, (_, i) => { const a = (i / n) * Math.PI / 2; return [X0 - RC * Math.sin(a), PY + s * (PH + RC * Math.cos(a))] as XY })
    const ring: XY[] = [[IN0, PY + PH + RC], ...arc(1), [PX, PY + PH], [PX, PY - PH], ...arc(-1).reverse(), [IN0, PY - PH - RC]]
    const R0 = 1.15, R1 = 1.95, FL = 4.7, SPR = 7.4, seg = detail ? 14 : 8
    // walls below the sill, leaving the front to the arch
    ring.forEach((a, i) => {
      const b = ring[(i + 1) % ring.length]
      if (i === ring.length - 1 || (a[0] === PX && b[0] === PX)) return
      granite.quad([...a, 0], [...b, 0], [...b, BASE], [...a, BASE])
      brick.quad([...a, BASE], [...b, BASE], [...b, SILL], [...a, SILL])
    })
    for (const s of [-1, 1]) { const [a, b] = s < 0 ? [-PH, -R1] : [R1, PH]; f.panel(granite, a, b, 0, BASE, 0); f.panel(brick, a, b, BASE, SILL, 0) }
    f.panel(granite, -R1, R1, 0, FL, 0)
    const at = (r: number, k: number): XY => [-r * Math.cos((k / seg) * Math.PI), SPR + r * Math.sin((k / seg) * Math.PI)]
    for (let k = 0; k < seg; k++) {
      const a = at(R1, k), b = at(R1, k + 1)
      brick.quad(f.P(a[0], a[1]), f.P(b[0], b[1]), f.P(b[0], SILL), f.P(a[0], SILL))
    }
    // the arch steps back in four orders to the doors
    const ORD = detail ? 4 : 2, DEEP = 1.3
    for (let q = 0; q < ORD; q++) {
      const ro = R1 - ((R1 - R0) * q) / ORD, ri = R1 - ((R1 - R0) * (q + 1)) / ORD, o0 = 0.08 - (DEEP * q) / ORD, o1 = 0.08 - (DEEP * (q + 1)) / ORD
      const path = (r: number): XY[] => [[-r, FL], ...Array.from({ length: seg + 1 }, (_, k) => at(r, k)), [r, FL]]
      const A = path(ro), B = path(ri)
      for (let k = 0; k < A.length - 1; k++) {
        stone.quad(f.P(...B[k], o0), f.P(...B[k + 1], o0), f.P(...A[k + 1], o0), f.P(...A[k], o0))
        stone.quad(f.P(...B[k + 1], o0), f.P(...B[k], o0), f.P(...B[k], o1), f.P(...B[k + 1], o1))
      }
    }
    f.poly(win, [[-R0, FL], [R0, FL], ...Array.from({ length: seg + 1 }, (_, k) => { const p = at(R0, seg - k); return p }).filter((_, k) => k > 0 && k < seg)], -DEEP + 0.06)
    if (detail) { f.panel(granite, -R0, R0, SPR - 0.15, SPR + 0.05, -DEEP + 0.1); f.panel(granite, -0.06, 0.06, FL, SPR, -DEEP + 0.1) }
    sheet(stone, [f.P(-R1, FL), f.P(R1, FL), f.P(R1, FL, -DEEP), f.P(-R1, FL, -DEEP)], UP)
    f.box(stone, -2.1, 2.1, 9.45, 10.2, 0, 0.12) // MASONIC TEMPLE
    // steps between two pedestals with globe lamps
    for (let i = 0; i < 3; i++) f.box(stone, -1.6, 1.6, 0, FL - 0.2 * i, 0, 0.5 + 0.4 * i)
    for (const s of [-1, 1]) {
      f.box(stone, s * 2.15 - 0.55, s * 2.15 + 0.55, 0, 5.3, 0, 1.9)
      const c = f.P(s * 2.15, 0, 1.3)
      lathe(granite, c[0], c[1], [[0.28, 5.3], [0.09, 5.7], [0.09, 7.2]], 6)
      lathe(win, c[0], c[1], [[0.02, 7.15], [0.26, 7.4], [0.26, 7.6], [0.02, 7.85]], 6)
    }

    // the sill course, the floor of the porch, the two walls beside it
    band(stone, ring, BELT0, SILL, 0.18); cap(stone, ring, SILL)
    const IN = 2.0, DEEPB = 2.2 // the balconies' half-width between the inner columns, and their depth
    const b = new Face([PX + DEEPB, PY], west)
    // hollow curves and side walls above the sill, up to the entablature
    ring.forEach((a, i) => {
      const c = ring[(i + 1) % ring.length]
      if (i === ring.length - 1 || (a[0] === PX && c[0] === PX)) return
      const back = (q: XY): XY => [Math.max(q[0], PX + 1.15), q[1]] // the piers stand behind the columns
      brick.quad([...back(a), SILL], [...back(c), SILL], [...back(c), CAP], [...back(a), CAP])
    })
    for (const s of [-1, 1]) {
      const [t0, t1] = s < 0 ? [-PH, -IN - 0.55] : [IN + 0.55, PH]
      f.panel(brick, t0, t1, SILL, CAP, -1.15)
      const x0 = f.P(s * (IN + 0.55), 0, -1.15), x1 = b.P(s * (IN + 0.55), 0)
      sheet(brick, [[x0[0], x0[1], SILL], [x1[0], x1[1], SILL], [x1[0], x1[1], CAP], [x0[0], x0[1], CAP]], [0, s, 0])
    }
    const g = IN + 0.55
    // the porch's back wall, open into the shade, with doors on both balconies
    b.panel(brick, -g, g, SILL, CAP, 0)
    for (const [z0, z1] of [[SILL, 13.6], [15.0, 17.0]]) for (const t of [-1.4, 0.0, 1.4]) window(b, t, 1.0, z0, z1, 'none')
    // the upper balcony's floor, and its iron rail
    f.box(stone, -g, g, 14.2, 14.75, -DEEPB, -0.55, true)
    if (detail) {
      f.box(granite, -g, g, 15.6, 15.7, -0.75, -0.65, true)
      for (let i = 0; i <= 12; i++) { const t = -g + (i / 12) * 2 * g; f.box(granite, t - 0.03, t + 0.03, 14.75, 15.6, -0.72, -0.66) }
    } else f.box(granite, -g, g, 15.45, 15.65, -0.75, -0.6, true)
    // the stone balustrade between the columns
    for (const s of [-1, 1]) f.box(stone, s * 1.45 - 0.35, s * 1.45 + 0.35, SILL, SILL + 1.05, -0.6, 0.05, true)
    f.box(stone, -1.1, 1.1, SILL + 0.85, SILL + 1.02, -0.45, -0.1, true)
    if (detail) for (let i = 0; i < 6; i++) { const c = f.P(-0.88 + i * 0.352, 0, -0.28); lathe(stone, c[0], c[1], [[0.09, SILL], [0.11, SILL + 0.3], [0.05, SILL + 0.6], [0.09, SILL + 0.85]], 6) }
    else f.panel(stone, -1.1, 1.1, SILL, SILL + 0.85, -0.3)

    // two pairs of Ionic columns
    for (const t of [-3.6, -2.45, 2.45, 3.6]) {
      const c = f.P(t, 0, -0.55)
      lathe(stone, c[0], c[1], detail
        ? [[0.6, SILL], [0.6, SILL + 0.12], [0.5, SILL + 0.3], [0.45, SILL + 0.4], [0.45, 13], [0.39, CAP - 0.5], [0.45, CAP - 0.38]]
        : [[0.58, SILL], [0.46, SILL + 0.35], [0.39, CAP - 0.4]], detail ? 16 : 10)
      f.box(stone, t - 0.52, t + 0.52, CAP - 0.14, CAP, -1.07, -0.03, true)
      if (detail) for (const s of [-1, 1]) for (const [o0, o1] of [[-0.16, -0.02], [-1.08, -0.94]]) { // the volutes
        const pts: XY[] = Array.from({ length: 10 }, (_, i) => [t + s * 0.4 + 0.2 * Math.cos((i / 10) * 2 * Math.PI), CAP - 0.33 + 0.2 * Math.sin((i / 10) * 2 * Math.PI)])
        f.prism(stone, pts, o0, o1, true)
      }
      else f.box(stone, t - 0.58, t + 0.58, CAP - 0.5, CAP - 0.14, -0.95, -0.08, true)
    }

    // the entablature, its cornice, the balustraded parapet
    walls(stone, ring, CAP, 18.6); cap(stone, ring, CAP, false)
    band(stone, ring, CAP + 0.35, CAP + 0.5, 0.1)
    band(stone, ring, 18.6, 18.95, 0.35); band(stone, ring, 18.95, 19.4, 0.75)
    if (detail) for (let i = 0; i < 17; i++) { const t = -PH + 0.15 + (i / 16) * (2 * PH - 0.3); f.box(stone, t - 0.12, t + 0.12, 18.4, 18.6, 0, 0.3) }
    const deck = inset(ring, 0.5), P = inset(ring, 0.12)
    cap(stone, ring, 19.4); cap(roof, deck, 19.45)
    ring.forEach((_, i) => { // the parapet, solid but for the balustrade in the middle of the front
      const k = (i + 1) % ring.length, a = P[i], b = P[k], c = deck[k], d = deck[i]
      if (i === ring.length - 1 || (ring[i][0] === PX && ring[k][0] === PX)) return
      stone.quad([...a, 19.4], [...b, 19.4], [...b, 20.8], [...a, 20.8])
      stone.quad([...c, 19.4], [...d, 19.4], [...d, 20.8], [...c, 20.8])
      stone.quad([...a, 20.8], [...b, 20.8], [...c, 20.8], [...d, 20.8])
    })
    const p = new Face([PX + 0.12, PY], west), h = PH - 0.12
    for (const s of [-1, 1]) p.box(stone, s * (h - 0.8) - 0.8, s * (h - 0.8) + 0.8, 19.4, 20.8, -0.45, 0, true)
    p.box(stone, -h + 1.6, h - 1.6, 19.4, 19.75, -0.45, 0, true)
    p.box(stone, -h + 1.6, h - 1.6, 20.55, 20.8, -0.42, -0.03, true)
    if (detail) for (let i = 0; i < 11; i++) { const c = p.P(-2.15 + i * 0.43, 0, -0.22); lathe(stone, c[0], c[1], [[0.1, 19.75], [0.12, 20.0], [0.06, 20.3], [0.1, 20.55]], 6) }
    else for (let i = 0; i < 5; i++) { const t = -1.8 + i * 0.9; p.box(stone, t - 0.16, t + 0.16, 19.75, 20.55, -0.35, -0.1, true) }
  }
  return { brick, stone, win, tile, roof, granite }
}

if (import.meta.main) {
  for (const detail of [false, true]) {
    const k = build(detail)
    const parts = [
      { part: k.brick, material: finish('avl-mt-red-brick', 0xb05f4e) },
      { part: k.stone, material: finish('avl-mt-limestone', 0xe6dac6) },
      { part: k.win, material: PALETTE.window },
      { part: k.tile, material: finish('avl-mt-red-tile', 0xc4745a) },
      { part: k.roof, material: PALETTE.roof },
      { part: k.granite, material: finish('avl-mt-granite', 0x8f8b86) },
    ]
    settle(parts, SETTLE)
    await save('avl-masonic-temple', 'Asheville Masonic Temple', [35.5981442, -82.5523428], -15, parts, detail)
  }
}
