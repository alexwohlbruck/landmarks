/**
 * First Baptist Church of Asheville (1925-27, Douglas Ellington), 5 Oak Street,
 * Asheville, North Carolina — original procedural geometry, CC0-1.0.
 * bun generators/avl-first-baptist-church.ts writes
 * models/avl-first-baptist-church.glb (low) and .detail.glb (detail) from one
 * builder. Uses `Face`, `band`, `settle` and `save` from avl-city-hall.ts.
 *
 * Map frame: x east, y north, z up, metres. Anchor = centroid of OSM
 * way/490448509, -82.5474763 35.5989042; bearing -15 (the wings' walls). The
 * octagon is regular in this frame, a face every 45 degrees, and the portico
 * stands on its north-west face, looking over Oak Street. y = 0 is the ground
 * at the south-west corner, the lowest the building touches; the portico
 * stands about 2 m higher and the east side 5 m. Elevation 0.
 *
 * Identity, in order: the octagonal dome in orange tile that turns mottled
 * green toward the top; the tall open copper lantern with its spike; the
 * portico of six square brick piers under a marble name panel and a low
 * gabled parapet; the frieze of marble crosses and squares that runs round
 * the octagon; the tall windows, three to a face; the tile-roofed wings.
 *
 * Evidence
 * - OSM way/490448509: one outline round the church and all its joined wings
 *   (no height). Checked against NAIP and lidar: it covers only this complex.
 *   No other building joins it.
 * - USGS 3DEP lidar NC_Phase5_Buncombe_2017 (2017 flight), 0.5 m, read in
 *   this frame; z in this code = NAVD88 - 662.72, and `settle` then moves all
 *   but the feet to the map's own lowest ground. MEASURED: octagon apothem
 *   14.9, eave 20.1; the dome's profile; lantern cone top 39.4, spike 41.6+;
 *   portico roof 18.2, parapet 19.2; every wing's plan, eave and roof height;
 *   the chimney 28.4. The lidar sits 1.5 m south of OSM; the model follows OSM.
 * - USGS NAIP: which roofs are tile and which are flat and pale.
 * - Photos (Wikimedia Commons):
 *   "First Baptist Church Asheville.jpg" (Bill Fitzpatrick, CC BY-SA 3.0):
 *   the front and south-west side, storey heights;
 *   "First Baptist Church, Asheville, NC (46745741351)", "(32870371878)",
 *   "(31804124817)", "(46020995694)", "(46020993504)", "(46745741621)"
 *   (Warren LeMay, CC0): the portico, the frieze and windows, the west wing,
 *   the south side;
 *   "Asheville's First Baptist Church from atop City Bldg.jpg" (Selena N. B.
 *   H., CC BY 2.0): the roofs, chimney and south wings from above;
 *   "Asheville NC August 2019 - First Baptist Church Dome.jpg" (Dale Cruse,
 *   CC BY 2.0): the lantern's stages and the dome's tile;
 *   "First Baptist Church in Asheville, North Carolina.jpg" (Carol M.
 *   Highsmith, public domain): the portico's north side and the north wing;
 *   "First Baptist Church, Asheville NC.jpg" (Elizabeth H. Jones, CC BY-SA
 *   4.0): the night lighting.
 * - Published: 1925-27, Douglas Ellington (National Register, NRHP 76001308,
 *   from Wikipedia).
 * - ESTIMATED: window sizes and sills, the frieze's levels, pier width and
 *   the porch depth, all scaled from the photos against the lidar heights.
 * - Doubts: no photo shows the north-east hall, the east side or the back of
 *   the north wing, so they are plain. The round canopy at the south link was
 *   being built in the only photo of it; its posts are simplified. The garden
 *   walls, the east terrace's pergola and the lettering are left out.
 *
 * Colour: the porch's back wall is the same brick as the rest, drawn deeper
 * as it stands in shade; in one tone the piers were lost against it. The
 * real oak doors take the tile's orange-brown.
 *
 * Night: the portico and the lantern are floodlit; the rest is dark but for
 * its windows.
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { block, cap, circle, inset, lathe, parapetRoof, rect, walls, type XY } from './chi-aon-center'
import { Face, band, save, settle } from './avl-city-hall'

/** The map stands y = 0 at 664.33 m (tools/terrain.ts check), 1.61 above the datum the heights here are read from. */
const SETTLE = -1.61
const DY = 1.5 // lidar to OSM
const C: XY = [-25.4, 21.2] // the dome's centre
const AP = 14.9, K = Math.cos(Math.PI / 8), S = Math.SQRT1_2
const R = (x0: number, y0: number, x1: number, y1: number) => rect(x0, y0 + DY, x1, y1 + DY)
/** The octagon's corners, counter-clockwise; side i faces i x 45 degrees. */
const oct = (ap: number): XY[] => Array.from({ length: 8 }, (_, i) => {
  const a = -Math.PI / 8 + (i * Math.PI) / 4
  return [C[0] + (ap / K) * Math.cos(a), C[1] + (ap / K) * Math.sin(a)] as XY
})
const EAVE = 20.1, LANTERN = 29.4
const FLOOR = 5.1 // the portico's
const FRONT = 21.8, HALF = 7.3, PORCH = 18.7 // distances from the dome's centre, and the portico's half-width
const NW: XY = [-S, S]

function build(detail: boolean) {
  Face.lite = !detail
  const brick = new Part(), stone = new Part(), win = new Part(), tile = new Part(), green = new Part(), shade = new Part()
  const window = (f: Face, t: number, w: number, z0: number, z1: number, out = 0, bars = 0) => {
    f.panel(win, t - w / 2, t + w / 2, z0, z1, out + 0.05)
    if (!detail) return
    f.box(stone, t - w / 2 - 0.12, t + w / 2 + 0.12, z0 - 0.2, z0, out, out + 0.14)
    for (let i = 1; i <= bars; i++) { const z = z0 + ((z1 - z0) * i) / (bars + 1); f.panel(stone, t - w / 2, t + w / 2, z - 0.05, z + 0.05, out + 0.08) }
  }
  /** A marble cross with arms as wide as a third of it. */
  const cross = (f: Face, t: number, z: number, r: number, out = 0) => {
    const a = r * 0.42, o = out + 0.07
    f.panel(stone, t - a, t + a, z - r, z + r, o)
    f.panel(stone, t - r, t - a, z - a, z + a, o); f.panel(stone, t + a, t + r, z - a, z + a, o)
    if (detail) for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { // the brick rays in its corners
      f.poly(tile, [[t + x * r * 0.75 - 0.09, z + y * r * 0.75 - 0.09], [t + x * r * 0.75 + 0.09, z + y * r * 0.75 - 0.09], [t + x * r * 0.75 + 0.09, z + y * r * 0.75 + 0.09], [t + x * r * 0.75 - 0.09, z + y * r * 0.75 + 0.09]], out + 0.05)
    }
  }
  const square = (f: Face, t: number, z: number, r: number, out = 0) => f.panel(stone, t - r, t + r, z - r, z + r, out + 0.07)
  /** The orange moulded courses of the church: a pair in the detail model. */
  const course = (ring: XY[], z0: number, z1: number, out: number) => {
    if (!detail) { band(tile, ring, z0, z1, out); return }
    const m = z0 + (z1 - z0) * 0.55
    band(brick, ring, z0, m, out * 0.5); band(tile, ring, m, z1, out)
  }
  /** A wing with a tile roof hipped up to a flat deck. */
  const pavilion = (r: XY[], eave: number, top: number, run: number) => {
    walls(brick, r, 0, eave)
    const lip = inset(r, -0.45), deck = inset(r, run)
    band(stone, r, eave - 0.35, eave, 0.12)
    cap(brick, lip, eave, false)
    walls(tile, lip, eave, eave + 0.2)
    walls(tile, lip, eave + 0.2, top, deck)
    cap(stone, deck, top)
    band(green, deck, top - 0.12, top + 0.12, 0.12)
  }
  /** A flat-roofed wing behind a low parapet. */
  const flat = (r: XY[], z: number) => {
    walls(brick, r, 0, z + 0.3); parapetRoof(stone, stone, r, z + 0.3, 0.4, 0.4)
  }

  // --- the octagon -----------------------------------------------------------
  const hall = oct(AP), CORN = 18.9
  walls(brick, hall, 0, CORN)
  course(hall, 18.2, CORN, 0.3)
  course(hall, 15.7, 16.2, 0.22)
  const attic = oct(AP - 0.15)
  walls(brick, attic, CORN, EAVE)
  band(green, attic, EAVE - 0.25, EAVE, 0.4)
  for (let i = 0; i < 8; i++) {
    if (i === 3) continue // behind the portico
    const a = (i * Math.PI) / 4, n: XY = [Math.cos(a), Math.sin(a)], f = new Face([C[0] + n[0] * AP, C[1] + n[1] * AP], n)
    const open = i === 2 || i === 4 || i === 5 // the faces with their full height clear of the wings
    if (i === 0 || i === 7) continue // built over
    for (const q of [-1, 0, 1]) {
      const t = q * 3.7
      cross(f, t, 17.2, 0.62)
      if (i === 1 || (i === 6 && q > -1)) continue
      window(f, t, 1.65, 10.7, 15.0, 0, 3)
      if (open) window(f, t, 1.65, 5.7, 8.8, 0, 1)
    }
    for (const t of [-5.4, -1.85, 1.85, 5.4]) square(f, t, 17.2, 0.45)
  }

  // --- the dome: eight curved faces, tile below, green toward the lantern ----
  const PROF: XY[] = [[15.2, 20.1], [13.6, 20.95], [12.4, 21.9], [11.2, 23.35], [10, 24.75], [8.8, 25.95], [7.5, 27.0], [6.2, 27.85], [5, 28.5], [3.9, 28.95], [2.7, LANTERN]]
  const slope = (k: number): XY => {
    const [r0, z0] = PROF[Math.max(0, k - 1)], [r1, z1] = PROF[Math.min(PROF.length - 1, k + 1)], l = Math.hypot(r0 - r1, z1 - z0)
    return [(z1 - z0) / l, (r0 - r1) / l]
  }
  let seed = 7
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4, n: XY = [Math.cos(a), Math.sin(a)], T = Math.tan(Math.PI / 8)
    for (let k = 0; k < PROF.length - 1; k++) {
      const P = (e: number, u: number): V3 => {
        const [r, z] = PROF[k + e]
        return [C[0] + n[0] * r - n[1] * r * T * u, C[1] + n[1] * r + n[0] * r * T * u, z]
      }
      const N = (e: number): V3 => { const s = slope(k + e); return [n[0] * s[0], n[1] * s[0], s[1]] }
      const zm = (PROF[k][1] + PROF[k + 1][1]) / 2
      // how green this course is: none to 25.5 m, all above 28
      const share = Math.min(1, Math.max(0, (zm - 24.6) / 3.6))
      const cells = share === 0 || share === 1 ? 1 : Math.max(3, Math.round((PROF[k][0] * T * 2) / (detail ? 0.6 : 1.3)))
      for (let c = 0; c < cells; c++) {
        const u0 = -1 + (2 * c) / cells, u1 = -1 + (2 * (c + 1)) / cells
        const p = random() < share ? green : tile
        p.tri(P(0, u0), P(0, u1), P(1, u1), undefined, undefined, undefined, [N(0), N(0), N(1)])
        p.tri(P(0, u0), P(1, u1), P(1, u0), undefined, undefined, undefined, [N(0), N(1), N(1)])
      }
    }
  }

  // --- the lantern: an open octagon of copper posts under a flared spire ------
  {
    const o = (ap: number) => oct(ap)
    walls(green, o(2.75), LANTERN - 0.15, LANTERN + 0.35); walls(green, o(2.75), LANTERN + 0.35, 30.2, o(2.3))
    walls(green, o(2.3), 30.2, 30.7); walls(green, o(2.3), 30.7, 31.0, o(1.95)); cap(green, o(1.95), 31.0)
    const POST = 1.62
    for (let i = 0; i < 8; i++) {
      const a = -Math.PI / 8 + (i * Math.PI) / 4, c: XY = [C[0] + (POST / K) * Math.cos(a), C[1] + (POST / K) * Math.sin(a)]
      const w = detail ? 0.24 : 0.28
      walls(green, circle(c[0], c[1], w, 4, a), 31.0, 34.3)
    }
    // the panelled head over the openings
    walls(green, o(POST + 0.12), 33.6, 35.0); cap(green, o(POST + 0.12), 33.6, false)
    if (detail) band(green, o(POST + 0.12), 33.6, 33.8, 0.12)
    walls(green, o(2.2), 35.0, 35.25); cap(green, o(2.2), 35.0, false)
    walls(green, o(2.2), 35.25, 35.9, o(1.5)); walls(green, o(1.5), 35.9, 38.6, o(0.62))
    band(green, o(0.62), 38.5, 38.8, 0.14)
    walls(green, o(0.55), 38.8, 39.5, o(0.18))
    walls(green, circle(C[0], C[1], 0.17, 6), 39.4, 41.8, circle(C[0], C[1], 0.1, 6)); cap(green, circle(C[0], C[1], 0.1, 6), 41.8)
  }

  // --- the portico ------------------------------------------------------------
  {
    const at = (d: number) => new Face([C[0] + NW[0] * d, C[1] + NW[1] * d], NW)
    const f = at(FRONT), w = at(PORCH), HEAD = 16.0, TOP = 19.2, IN = AP - 1.5
    /** A plan rectangle of the portico: t to the right, d out from the dome. */
    const plan = (t0: number, t1: number, d0: number, d1: number): XY[] => {
      const p = (t: number, d: number): XY => { const v = at(d).P(t, 0); return [v[0], v[1]] }
      return [p(t0, d1), p(t1, d1), p(t1, d0), p(t0, d0)]
    }
    // the narthex behind the porch, the floor, and the entablature over both
    walls(brick, plan(-HALF, HALF, IN, PORCH), 0, HEAD)
    w.panel(shade, -HALF, HALF, FLOOR, HEAD, 0.03) // in the porch's shadow, so the piers stand out
    block(stone, stone, plan(-HALF - 0.15, HALF + 0.15, PORCH - 0.2, FRONT + 0.15), 0, FLOOR, 0)
    const e = plan(-HALF, HALF, IN, FRONT)
    walls(brick, e, HEAD, TOP); cap(shade, e, HEAD, false)
    course(e, 15.85, 16.35, 0.22)
    course(e, 18.6, TOP, 0.22)
    parapetRoof(brick, stone, e, TOP, 0.45, 1.0)
    // the low gable over the front
    const g: XY[] = [[-5.6, TOP - 0.2], [5.6, TOP - 0.2], [5.6, TOP + 0.35], [3.7, TOP + 0.35], [0, TOP + 1.05], [-3.7, TOP + 0.35], [-5.6, TOP + 0.35]]
    f.prism(brick, [g[0], g[1], g[2], g[3], g[4], g[5], g[6]], -0.75, 0.05, true)
    for (const [a, b] of [[g[3], g[4]], [g[4], g[5]]]) f.prism(tile, [[b[0], b[1] - 0.22], [a[0], a[1] - 0.22], a, b], 0.05, 0.25)
    // name panel and crosses
    f.panel(stone, -4.0, 4.0, 16.75, 18.05, 0.08)
    for (const s of [-1, 1]) cross(f, s * 5.75, 17.4, 0.62)
    // six piers on marble plinths, and the pilasters behind the outer ones
    for (const t of [-6.85, -4.4, -1.65, 1.65, 4.4, 6.85]) {
      const r = plan(t - 0.45, t + 0.45, FRONT - 0.9, FRONT)
      walls(stone, inset(r, -0.1), FLOOR, FLOOR + 1.05); cap(stone, inset(r, -0.1), FLOOR + 1.05)
      walls(brick, r, FLOOR + 1.05, HEAD)
      if (detail) { band(tile, r, HEAD - 0.6, HEAD - 0.15, 0.1); band(brick, r, HEAD - 1.75, HEAD - 1.6, 0.06) }
      else band(tile, r, HEAD - 0.6, HEAD - 0.15, 0.1)
    }
    // three carved oak doors, crosses over them, the gabled hood
    for (const [t, hw, h] of [[0, 1.0, 4.0], [-2.7, 0.75, 3.1], [2.7, 0.75, 3.1]]) {
      w.panel(tile, t - hw, t + hw, FLOOR, FLOOR + h, 0.07)
      if (detail) {
        w.panel(shade, t - 0.04, t + 0.04, FLOOR, FLOOR + h, 0.1)
        for (const s of [-1, 1]) for (let z = FLOOR + 0.35; z < FLOOR + h - 0.5; z += 0.72) w.panel(shade, t + s * hw * 0.5 - hw * 0.28, t + s * hw * 0.5 + hw * 0.28, z, z + 0.45, 0.1)
      }
      cross(w, t, FLOOR + h + (t ? 1.35 : 1.25), 0.62, 0.03)
    }
    if (detail) {
      for (const s of [-1, 1]) w.box(tile, s * 2.7 - 0.95, s * 2.7 + 0.95, 11.0, 11.15, 0, 0.15)
      w.prism(brick, [[-1.3, 12.2], [1.3, 12.2], [1.3, 12.4], [0, 12.85], [-1.3, 12.4]], 0, 0.3)
    }
    // hanging lanterns
    for (const t of [-2.95, 0, 2.95]) {
      const c = at(FRONT - 1.7).P(t, 0)
      lathe(win, c[0], c[1], [[0.05, 12.3], [0.42, 13.3], [0.42, 13.6], [0.05, 13.95]], detail ? 8 : 6)
      if (detail) walls(shade, circle(c[0], c[1], 0.06, 4), 13.9, HEAD)
    }
    // the marble steps between cheek walls, with a lantern on each
    const n = detail ? 8 : 4, rise = (FLOOR - 4.2) / n // the lowest tread is a riser over the pavement
    for (let i = 0; i < n; i++) f.box(stone, -5.0, 5.0, 0, FLOOR - rise * (i + 1), 0.15, 0.15 + (3.1 * (i + 1)) / n)
    for (const s of [-1, 1]) {
      const a = s * 5.45
      f.box(stone, a - 0.45, a + 0.45, 0, FLOOR - 0.1, 0.15, 1.5)
      f.box(stone, a - 0.45, a + 0.45, 0, FLOOR - 0.75, 1.5, 3.3)
      const c = f.P(a, 0, 2.7)
      walls(shade, circle(c[0], c[1], 0.17, 6), FLOOR - 0.75, FLOOR + 1.3)
      walls(win, circle(c[0], c[1], 0.3, 6), FLOOR + 1.3, FLOOR + 2.1)
      walls(shade, circle(c[0], c[1], 0.4, 6), FLOOR + 2.1, FLOOR + 2.6, circle(c[0], c[1], 0.05, 6)); cap(shade, circle(c[0], c[1], 0.3, 6), FLOOR + 1.3, false)
    }
    // its two sides: a window in each storey, and the frieze
    for (const s of [-1, 1]) {
      const sn: XY = [-NW[1] * s, NW[0] * s] // right of the front, seen from outside, is s = 1
      const m = at(17.6).P(s * HALF, 0), side = new Face([m[0], m[1]], sn)
      // on both sides t runs along the wall; +t is toward the dome on the right-hand side
      const u = (d: number) => (17.6 - d) * s
      window(side, u(16.9), 1.5, 10.7, 15.0, 0, 3); window(side, u(16.9), 1.5, 5.7, 8.8, 0, 1)
      for (const d of [20.4, 16.9]) cross(side, u(d), 17.35, 0.62)
      for (const d of [18.6, 15.2]) square(side, u(d), 17.35, 0.4)
    }
  }

  // --- the links between the octagon and the wings ---------------------------
  const west: XY = [-1, 0], south: XY = [0, -1], north: XY = [0, 1]
  const face = (x: number, y: number, n: XY) => new Face([x, y + DY], n)
  flat(R(-30, -2.2, -9, 9), 18.2)
  walls(brick, R(-22, 3.8, -8, 24), 18, EAVE); cap(stone, R(-22, 3.8, -8, 24), EAVE)
  flat(R(-14, 14, -3, 25), 18.2)
  course(R(-30, -2.2, -9, 9), 17.9, 18.4, 0.15)
  { // the frieze carries on round the south-west link, over its windows
    const f = face(-30, 0.4, west)
    for (const t of [-1.5, 0, 1.5]) square(f, t, 17.2, 0.4)
    window(f, 0, 1.3, 14.9, 16.4)
    const g = face(-27.3, -2.2, south)
    for (const t of [-0.9, 0.9]) window(g, t, 1.2, 14.9, 16.6)
    const h = face(-8.4, 25, north)
    for (const t of [-3, 0, 3]) (t ? square : cross)(h, t, 17.2, 0.45)
    window(h, 0, 1.4, 11.2, 14.2)
  }
  // the chimney, square below and octagonal above
  walls(brick, circle(-12, 6 + DY, 1.55, 8, Math.PI / 8), 18, 24.6); walls(brick, circle(-12, 6 + DY, 1.55, 8, Math.PI / 8), 24.6, 25, circle(-12, 6 + DY, 1.3, 8, Math.PI / 8))
  block(brick, stone, circle(-12, 6 + DY, 1.3, 8, Math.PI / 8), 25, 28.4, 0.25)
  if (detail) band(stone, circle(-12, 6 + DY, 1.3, 8, Math.PI / 8), 27.4, 27.6, 0.08)

  // --- the wings behind: two square pavilions and the four-storey block ------
  pavilion(R(-24.7, -13.2, -10, -0.4), 17.9, 20.2, 2.4)
  pavilion(R(-6.8, 3.2, 8.2, 19.6), 17.9, 20.2, 2.6)
  flat(R(-10.2, -18, 8.2, 4), 17.9)
  { // stair and lift towers
    const t: XY[] = ([[-0.2, -18], [3.6, -17.4], [8.4, -13], [8.4, -9.6], [4.2, -10.6], [-0.2, -14.4]] as XY[]).map(([x, y]) => [x, y + DY] as XY)
    block(brick, stone, t, 0, 20.1, 0.2)
    const p: XY[] = ([[-10.6, 2.2], [-6.2, -1.6], [-4.2, 0.8], [-8.4, 5]] as XY[]).map(([x, y]) => [x, y + DY] as XY)
    block(brick, stone, p, 17, 21.6, 0.2)
    block(brick, stone, R(-12.6, -13.2, -11, -11.8), 17, 20.4, 0.15) // a flue on the pavilion's corner
  }
  {
    const f = face(-17.3, -13.2, south)
    for (const t of [-0.8, 4.2]) { window(f, t, 1.2, 14.6, 17.0); window(f, t, 1.2, 10.6, 13.0) }
    const g = face(-24.7, -6.8, west)
    for (const t of [-3.6, -1.6, 1.6, 3.6]) window(g, t, 1.1, 14.6, 17.2)
    const h = face(-5.2, -18, south)
    for (const t of [-3.7, -0.3, 3.4]) window(h, t, 1.3, 14.2, 16.4)
    for (const t of [-1.6, 3.2]) window(h, t, 3.4, 10.4, 12.4)
  }

  // --- the north wing, its east end cut to a half octagon --------------------
  pavilion([[-7.8, 24.4], [13.8, 24.4], [17.8, 28.2], [17.8, 35.8], [13.8, 39.6], [-7.8, 39.6]].map(([x, y]) => [x, y + 0.9] as XY), 14.2, 16.3, 3.2)
  walls(brick, R(-8, 19, 9.5, 26), 0, 15); cap(stone, R(-8, 19, 9.5, 26), 15)
  {
    const f = new Face([-7.8, 33], west)
    window(f, -3.6, 1.6, 11.0, 13.2); window(f, 1.2, 1.6, 11.0, 13.2)
    window(f, -3.6, 1.6, 6.6, 9.4); window(f, 1.2, 1.6, 6.6, 9.4)
  }

  // --- the east wings, flat-roofed -------------------------------------------
  flat([[19.9, 9.4], [33.8, 9.4], [38.3, 14], [38.3, 31.7], [34.2, 36], [23.3, 36], [18.6, 31.6], [18.6, 9.4]].map(([x, y]) => [x, y] as XY), 14.8)
  flat(R(8, -9.8, 35.2, 16), 13.7)
  block(brick, stone, R(10.4, 15.4, 17.8, 19.9), 0, 17.1, 0.2)
  walls(brick, R(8.2, 15, 18.8, 26), 0, 13.2); cap(stone, R(8.2, 15, 18.8, 26), 13.2)
  block(brick, stone, R(23.2, 2.8, 29.2, 7.3), 13, 16.6, 0.2)
  { // the light courts, sunk behind their own walls
    const r = R(15.4, 1.2, 22.6, 8.8)
    walls(brick, r, 13, 15.9); parapetRoof(brick, stone, r, 15.9, 0.6, 1.9)
  }
  flat(R(13.6, -33, 31.4, -5.4), 12.4)
  flat([[31.2, -35], [40, -35], [40, -8.2 + DY], [35.4, -3.6 + DY], [31.2, -3.6 + DY]], 12.2)
  { const r: XY[] = [[31.2, -20.6 + DY], [40, -20.6 + DY], [40, -8.2 + DY], [35.4, -3.6 + DY], [31.2, -3.6 + DY]]; walls(brick, r, 12, 14.2); parapetRoof(stone, stone, r, 14.2, 0.4, 0.4) }
  { // the round-ended bay on the east
    const r: XY[] = [[39.9, -18.8]]
    for (let i = 0; i <= 8; i++) { const a = -Math.PI / 2 + (i / 8) * Math.PI; r.push([40 + 4.7 * Math.cos(a), -13.2 + 4.9 * Math.sin(a)]) }
    r.push([39.9, -7.6])
    block(brick, stone, r, 0, 10.1, 0.2)
  }
  { // the row of small windows under the south-east roof
    const f = face(13.6, -19, west)
    for (let i = 0; i < (detail ? 8 : 4); i++) window(f, (i - (detail ? 3.5 : 1.5)) * (detail ? 2.9 : 5.8), detail ? 1.3 : 3.2, 9.8, 11.2)
  }

  // --- the south link, and the round entrance canopy at its end --------------
  walls(brick, R(-24, -21, 8, -12), 0, 8.7); cap(stone, R(-24, -21, 8, -12), 8.7)
  flat(R(4.7, -30.5, 13.8, -9), 9.2)
  block(stone, stone, R(6.8, -36.5, 10.9, -30), 8.6, 9.2, 0)
  cap(stone, R(6.8, -36.5, 10.9, -30), 8.6, false)
  {
    const c = circle(8.7, -39.2 + DY, 3.6, detail ? 20 : 12)
    walls(stone, c, 8.6, 9.2); cap(stone, c, 9.2); cap(stone, c, 8.6, false)
    for (let i = 0; i < 6; i++) { const a = (i / 6) * 2 * Math.PI; walls(stone, circle(8.7 + 3.1 * Math.cos(a), -39.2 + DY + 3.1 * Math.sin(a), 0.16, detail ? 8 : 4), 0, 8.6) }
    for (const x of [7.2, 10.5]) walls(stone, circle(x, -32.6 + DY, 0.16, detail ? 8 : 4), 0, 8.6)
    const f = face(9.2, -30.5, south)
    f.panel(win, -2.2, 2.2, 5.4, 8.2)
  }

  // --- the south-west wings, three storeys over a marble basement ------------
  pavilion(R(-45.2, -13.2, -30.6, 2.5), 14.2, 16.3, 3.3)
  {
    const f = face(-45.2, -5.35, west)
    f.box(stone, -7.85, 7.85, 0, 6.35, 0, 0.12)
    band(tile, R(-45.2, -13.2, -30.6, 2.5), 6.35, 6.6, 0.14)
    for (const t of [-4.2, 0.7, 5.2]) for (const [z0, z1] of [[11.4, 13.5], [7.2, 9.8]]) {
      if (detail) for (const s of [-0.75, 0.75]) window(f, t + s, 1.1, z0, z1, 0, 1)
      else window(f, t, 2.5, z0, z1)
    }
    for (const t of [-6.0, -3.2, -0.4, 2.4, 4.8]) window(f, t, 1.3, 3.2, 5.2, 0.12)
    f.panel(shade, 6.4, 7.4, 2.5, 5.2, 0.17)
    const g = face(-38, 2.5, north)
    window(g, 4.9, 1.2, 11.2, 13.4); window(g, -2, 1.2, 11.2, 13.4)
    cross(g, 1.6, 9.6, 0.5)
    g.panel(shade, 0.9, 2.3, 5.2, 7.9, 0.05); g.box(tile, 0.6, 2.6, 8.1, 8.35, 0, 0.3)
  }
  { // the south-west corner: a tile roof round a sunken flat
    const r = R(-41.8, -36.5, -23.8, -12), EV = 11.7, lip = inset(r, -0.4), ridge = inset(r, 3.6), inner = inset(r, 4.4)
    walls(brick, r, 0, EV); cap(brick, lip, EV, false); walls(tile, lip, EV, EV + 0.2); walls(tile, lip, EV + 0.2, 13.6, ridge)
    band(green, ridge, 13.5, 13.75, 0.1)
    ridge.forEach((a, i) => {
      const j = (i + 1) % 4
      stone.quad([...a, 13.6], [...ridge[j], 13.6], [...inner[j], 13.6], [...inner[i], 13.6])
      brick.quad([...inner[j], 13.6], [...inner[i], 13.6], [...inner[i], EV], [...inner[j], EV])
    })
    cap(stone, inner, EV)
    // tall window strips through three storeys, in stone frames
    const strips = (f: Face, ts: number[], z: number) => {
      for (const t of ts) {
        f.box(stone, t - 1.6, t + 1.6, z, 11.2, 0, 0.15)
        if (!detail) { f.panel(win, t - 1.35, t + 1.35, z, 10.95, 0.2); continue }
        for (const [a, b] of [[z, 4.6], [5.3, 7.7], [8.6, 10.95]]) for (const [u, v] of [[-1.35, -0.75], [-0.65, 0.65], [0.75, 1.35]]) f.panel(win, t + u, t + v, a, b, 0.2)
        for (const [a, b] of [[4.6, 5.3], [7.7, 8.6]]) f.panel(shade, t - 1.35, t + 1.35, a, b, 0.2)
      }
    }
    strips(face(-32.8, -36.5, south), [-1.9, 2.9, 7.6 - 0.4], 2.4)
    strips(face(-41.8, -24.8, west), [-7.6, -2.6, 2.4, 7.4], 2.6)
  }
  flat(R(-24, -36.4, 4.8, -19.4), 11.7)
  {
    const f = face(-9.6, -36.4, south)
    for (const t of [-11, -6, 1.6, 8.8]) {
      for (const [z0, z1] of [[9.0, 10.8], [5.9, 7.7]]) {
        if (!detail) { window(f, t, 2.4, z0, z1); continue }
        for (const [u, v] of [[-1.2, -0.62], [-0.54, 0.54], [0.62, 1.2]]) f.panel(win, t + u, t + v, z0, z1, 0.05)
        f.box(stone, t - 1.35, t + 1.35, z0 - 0.2, z0, 0, 0.14)
      }
      if (t < 0) f.panel(t < -8 ? shade : win, t - 1.2, t + 1.2, t < -8 ? 2.8 : 3.0, 4.9, 0.05)
    }
  }
  return { brick, stone, win, tile, green, shade }
}

// Night: spots under the name panel light the porch, and the lantern glows.
const wash = ([x, y, h]: V3, n: V3) => {
  const z = h - SETTLE, d = (x - C[0]) * NW[0] + (y - C[1]) * NW[1], t = Math.abs((x - C[0]) * NW[1] - (y - C[1]) * NW[0])
  if (z > LANTERN - 0.1 && Math.hypot(x - C[0], y - C[1]) < 3.2) return z < 36 ? 0.75 : 0.35
  if (d < PORCH - 0.1 || t > HALF + 0.5 || z < 3 || n[2] > 0.7) return 0
  if (d > PORCH + 1 && z > FLOOR && z < 15.8) return 0.15 // the piers stand dark against the lit wall
  const out = n[0] * NW[0] + n[1] * NW[1]
  return out > 0.5 ? 0.85 : n[2] < -0.7 ? 0.5 : 0.25
}

if (import.meta.main) {
  for (const detail of [false, true]) {
    const k = build(detail)
    const parts = [
      { part: k.brick, material: { ...finish('avl-fb-brick', 0xbd8a6a), floodlight: wash } as MaterialSpec },
      { part: k.stone, material: { ...finish('avl-fb-marble', 0xe8ddcf), floodlight: wash } as MaterialSpec },
      { part: k.win, material: PALETTE.window },
      { part: k.tile, material: finish('avl-fb-orange-tile', 0xc87450) },
      { part: k.green, material: { ...finish('avl-fb-green-copper', 0x86a88f), floodlight: wash } as MaterialSpec },
      { part: k.shade, material: { ...finish('avl-fb-shaded-brick', 0x8f6650), floodlight: wash } as MaterialSpec },
    ]
    settle(parts, SETTLE)
    await save('avl-first-baptist-church', 'First Baptist Church', [35.5989042, -82.5474763], -15, parts, detail)
  }
}
