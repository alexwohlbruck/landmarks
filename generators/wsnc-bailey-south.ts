/**
 * Bailey South, Innovation Quarter, Winston-Salem, NC: the first boiler house
 * of the R. J. Reynolds Tobacco Company's Bailey Power Station (Building 23-1,
 * J. E. Sirrine and Company, 1925-26, with later additions), converted by
 * Wexford Science + Technology together with the Bailey Power Plant beside it.
 * A low white-painted concrete hall with stub pilasters, a dark-brown brick
 * office wing with big steel windows rebuilt behind it, a tan-brick roof
 * terrace, and against its east wall the southern of the two brick
 * smokestacks lettered R.J.R. TOB. Co. in white brick.
 *
 * WHICH PARTS: OSM way/601147649 and the chimney node/3471463179. The
 * nomination calls the stack free-standing, but its foot meets the hall's east
 * wall (lidar and photo leave no gap), so by the one-building rule it belongs
 * here. Its twin, 52 m north, is in wsnc-bailey-power-plant, as is the
 * footbridge, which ends in this model's north-east block.
 *
 * SOURCES
 * - OSM: the outline, for position and bearing (352.3, as the power plant).
 * - USGS lidar, USGS_LPC_NC_Phase4_Forsyth_2017_LAS_2019 (flown 2017), 0.5 m
 *   grid: the white hall, its roofs, the tank tower and the stack. The
 *   conversion was under way: where the brown wing and the terrace now stand it
 *   shows bare ground, and it still has a coal silo that is gone.
 * - NC OneMap orthophotos, 2020-23 and 28 February 2026
 *   (https://services.nconemap.gov/secure/rest/services/Imagery/Orthoimagery_Latest/ImageServer;
 *   "NC OneMap terms: free and unrestricted use"): the finished plan and roofs.
 * - National Register nomination, Winston-Salem Tobacco Historic District,
 *   2009 (https://files.nc.gov/ncdcr/nr/FY3151.pdf): dates, parts, materials.
 * - Photos, Wikimedia Commons (https://commons.wikimedia.org/wiki/File:...):
 *   "Winston-Salem - Downtown.jpg", P. Hughes, CC BY 4.0, 2025: the whole east
 *     side after the conversion, and both stacks.
 *   "RJR Tobacco.JPG", Alexisrael, CC BY-SA 3.0, 2014: this stack from the
 *     west, with the same letters on that side.
 *   "R. J. R. Tob. Co. (30881830864).jpg", Paul Sableman, CC BY 2.0, 2016: the
 *     west letters from Fourth Street.
 *
 * FRAME: heights are lidar metres over 263.31 m (as in the power plant's
 * generator), lowered by BASE, the lowest ground round the walls.
 *
 * MEASURED (lidar): the white hall and its parapets, monitors, saw-tooth and
 * north-east block; the tank tower; the stack, 62.5 m at the top like its twin.
 * FROM THE PHOTO, with a camera fitted to the lidar corners (good to about
 * 0.5 m on the east walls): the brown wing's height (26.2) and its ten bays of
 * windows, the glazed corner, the terrace (11.6; its shadow in the 2026
 * orthophoto agrees), awning, deck, stairs, openings, the stack's taper, letters
 * and iron bands. This stack is slimmer at the top and stouter at the foot than
 * its twin, and has only a thin rim where the twin has a pale steel collar.
 * ESTIMATED: the wing's west windows and its first two rows (repeated from the
 * east side); the glazed corner running on across the south end; the depth of
 * roof plant. DOUBTS: no open photo shows the west, south or north sides since
 * the conversion. The tenant's red banner and the small entrance sign are left
 * out. No open night photo was found, so only the windows light.
 *
 * The stack, letter and ribbon helpers and the brick and white colours follow
 * wsnc-bailey-power-plant.ts, which exports none of them and writes its GLBs
 * when loaded, so they are copied here rather than imported.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { Pen, strokes, type Pt } from './lettering'

type Mat = 'brick' | 'brown' | 'white' | 'window' | 'tan' | 'steel'

const BASE = 0.3
/** The stack: centre, top, and the plan azimuths (from +y, clockwise) its two sets of letters face. */
const STACK = { x: 12.5, y: -9.5, top: 62.5, letters: [108, 288] }
const TAPER: [number, number][] = [[BASE, 3.65], [6.7, 3.4], [13.3, 3.17], [27, 2.82], [42, 2.58], [62.5, 2.4]]

function build(detail: boolean) {
  const P: Record<Mat, Part> = { brick: new Part(), brown: new Part(), white: new Part(), window: new Part(), tan: new Part(), steel: new Part() }
  const Z = (h: number) => Math.max(0, h - BASE)
  const at = (x: number, y: number, h: number): V3 => [x, y, Z(h)]
  const rect = (x0: number, x1: number, y0: number, y1: number, h: number): V3[] => [at(x0, y0, h), at(x1, y0, h), at(x1, y1, h), at(x0, y1, h)]
  const box = (m: Mat, x0: number, x1: number, y0: number, y1: number, h0: number, h1: number, o: { top?: Mat; foot?: boolean } = {}) => {
    P[m].loft([rect(x0, x1, y0, y1, h0), rect(x0, x1, y0, y1, h1)])
    P[o.top ?? m].cap(rect(x0, x1, y0, y1, h1), true)
    if (o.foot) P[m].cap(rect(x0, x1, y0, y1, h0), false)
  }
  /** Walls with a bevelled parapet round a sunk roof, over any outline (counter-clockwise, square corners). */
  const block = (m: Mat, plan: Pt[], h0: number, h1: number, sink: number, roof: Mat, tiles: [number, number, number, number][], rim = 0.4) => {
    const n = plan.length, inset = (d: number, h: number) => plan.map((p, i): V3 => {
      const a = plan[(i + n - 1) % n], b = plan[(i + 1) % n], la = Math.hypot(p[0] - a[0], p[1] - a[1]), lb = Math.hypot(b[0] - p[0], b[1] - p[1])
      // Square corners: each edge's inward normal moves the corner once.
      return at(p[0] - (p[1] - a[1]) / la * d - (b[1] - p[1]) / lb * d, p[1] + (p[0] - a[0]) / la * d + (b[0] - p[0]) / lb * d, h)
    })
    P[m].loft([inset(0, h0), inset(0, h1 - 0.2), inset(0.18, h1), inset(rim, h1), inset(rim, h1 - sink)])
    for (const [x0, x1, y0, y1] of tiles) P[roof].cap(rect(x0, x1, y0, y1, h1 - sink), true)
  }
  /** A square bar between two points. */
  const bar = (m: Mat, a: V3, b: V3, w: number, h = w) => {
    const d: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d), f = Math.hypot(d[0], d[1])
    const s: V3 = f > 1e-6 ? [d[1] / f, -d[0] / f, 0] : [1, 0, 0]
    const t: V3 = [(s[1] * d[2] - s[2] * d[1]) / l, (s[2] * d[0] - s[0] * d[2]) / l, (s[0] * d[1] - s[1] * d[0]) / l]
    const ring = (p: V3) => ([[-1, -1], [1, -1], [1, 1], [-1, 1]] as Pt[]).map(([i, j]) => [0, 1, 2].map((k) => p[k] + s[k] * i * w / 2 + t[k] * j * h / 2) as V3)
    const r0 = ring(a), r1 = ring(b)
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; P[m].quad(r0[j], r0[i], r1[i], r1[j]) }
    P[m].quad(r0[0], r0[1], r0[2], r0[3]); P[m].quad(r1[3], r1[2], r1[1], r1[0])
  }

  /** Walls seen from outside: u runs to the reader's right, `out` off the wall. */
  type Face = (u: number, h: number, out?: number) => V3
  const east = (x: number): Face => (y, h, o = 0) => at(x + o, y, h)
  const west = (x: number): Face => (u, h, o = 0) => at(x - o, -u, h)
  const south = (y: number): Face => (x, h, o = 0) => at(x, y - o, h)
  const panel = (m: Mat, f: Face, u0: number, u1: number, h0: number, h1: number, out: number) => P[m].quad(f(u0, h0, out), f(u1, h0, out), f(u1, h1, out), f(u0, h1, out))
  const ledge = (m: Mat, f: Face, u0: number, u1: number, h0: number, h1: number, out: number) => {
    panel(m, f, u0, u1, h0, h1, out)
    P[m].quad(f(u0, h0), f(u0, h0, out), f(u0, h1, out), f(u0, h1)); P[m].quad(f(u1, h0, out), f(u1, h0), f(u1, h1), f(u1, h1, out))
    P[m].quad(f(u0, h1, out), f(u1, h1, out), f(u1, h1), f(u0, h1)); P[m].quad(f(u0, h0), f(u1, h0), f(u1, h0, out), f(u0, h0, out))
  }
  /** A steel window; the detail model adds its frame bars: a tall middle light, narrow sides, a top and a bottom row. */
  const sash = (f: Face, u0: number, u1: number, h0: number, h1: number) => {
    panel('window', f, u0, u1, h0, h1, 0.05)
    if (!detail) return
    const w = u1 - u0, g = h1 - h0
    for (const k of [0.23, 0.77]) panel('steel', f, u0 + w * k - 0.05, u0 + w * k + 0.05, h0, h1, 0.08)
    for (const k of [0.18, 0.82]) panel('steel', f, u0, u1, h0 + g * k - 0.05, h0 + g * k + 0.05, 0.09)
  }

  // ---- The brown office wing, with its glazed corner.
  const TOP = 26.2, W: Pt[] = [[-14.9, -30.9], [-2.5, -30.9], [-2.5, -28.4], [0.7, -28.4], [0.7, 32.3], [-8.9, 32.3], [-8.9, 30], [-12.6, 30], [-12.6, 2], [-14.9, 2]]
  block('brown', W, BASE, TOP, 0.6, 'white', [[-14.5, -2.9, -30.5, -28], [-14.5, 0.3, -28, 1.6], [-12.2, 0.3, 1.6, 29.6], [-8.5, 0.3, 29.6, 31.9]])
  const rows: [number, number][] = [[21.5, 24.4], [17.8, 20.3], [14.1, 16.6], [10, 12.5], [6, 8.6], [1.6, 4.6]]
  const wE = east(0.7), bay = (i: number) => -24.7 + 5.05 * i
  for (let i = 0; i < 10; i++) for (const [h0, h1] of rows.slice(0, 3)) sash(wE, bay(i) - 2.05, bay(i) + 2.05, h0, h1)
  // The fourth row shows only in the gap between the terrace and the white hall.
  sash(wE, -17.9, -16.3, 11.7, 12.5)
  for (let i = 0; i < 10; i++) for (const [h0, h1] of rows) sash(west(i < 6 ? -14.9 : -12.6), -Math.min(bay(i) + 2.05, i === 5 ? 1.5 : 99), -bay(i) + 2.05, h0, h1)
  if (detail) for (let i = 0; i <= 10; i++) {
    const y = bay(i) - 2.525
    ledge('brown', wE, y - 0.36, y + 0.36, 13.5, 25.3, 0.12)
    if (i !== 5) ledge('brown', west(i < 6 ? -14.9 : -12.6), -y - 0.36, -y + 0.36, BASE, 25.3, 0.12)
  }
  // Curtain wall round the south-east corner, in a white frame.
  const cE = east(-2.5), cS = south(-30.9)
  panel('window', cE, -30.9, -28.4, 1, 25.4, 0.05); panel('window', cS, -13.9, -2.5, 1, 25.4, 0.05)
  ledge('white', cE, -30.9, -28.4, 25.3, 25.6, 0.14); ledge('white', cS, -13.9, -2.5, 25.3, 25.6, 0.14)
  bar('white', at(-2.45, -30.95, BASE), at(-2.45, -30.95, 25.6), detail ? 0.25 : 0.4)
  if (detail) {
    ledge('white', cE, -29.1, -28.95, 1, 25.3, 0.1)
    for (let i = 0; i < 5; i++) ledge('white', cS, -13.95 + i * 2.3, -13.8 + i * 2.3, 1, 25.3, 0.1)
    for (const h of [5.2, 9.2, 13.2, 17.1, 21]) { panel('white', cE, -30.8, -28.4, h - 0.07, h + 0.07, 0.08); panel('white', cS, -13.8, -2.6, h - 0.07, h + 0.07, 0.08) }
  }
  // Roof plant, from the orthophotos.
  const deck = TOP - 0.6
  box('white', -9.6, -6, 8.8, 19.6, deck, 28.5)
  if (detail) {
    box('steel', -5.8, -2.4, 11, 14.8, deck, 27.1, { top: 'white' }); box('steel', -5, -2.8, 15.5, 21.5, deck, 26.8)
    box('steel', -9, -7, 22.6, 27.4, deck, 27.2); box('steel', -5, -2.7, 24.6, 29.4, deck, 27.2); box('white', -2.7, -1.6, -8.4, -6, deck, 26.4)
  } else box('steel', -9, -2.7, 22.6, 29, deck, 27.2)

  // ---- The white hall of 1925-26: a lower south part, the main part, and their stub pilasters.
  const EAST = 11.4, SX = 9.3
  block('white', [[0.6, -15.9], [SX, -15.9], [SX, -3.4], [0.6, -3.4]], BASE, 12.6, 0.6, 'tan', [[1, 8.9, -15.5, -3.8]])
  block('white', [[0.6, -3.7], [EAST, -3.7], [EAST, 28.1], [0.6, 28.1]], BASE, 12.6, 0.8, 'tan', [[1, 11, -3.3, 27.7]])
  const post = (x: number, y: number, w: number, foot: number) => box('white', x - 0.5, x + 0.22, y - w / 2, y + w / 2, foot, 13.4, { foot: true })
  for (const y of [-3.15, 2.1, 7.3, 12.5, 17.6, 22.6, 27.5]) post(EAST, y, 1.1, y > 13 ? 11.3 : detail ? 9.9 : 5.5)
  for (const y of [-15.3, -12.5, -6.8, -4.2]) post(SX, y, 0.95, BASE)
  // The saw-tooth monitor with its gabled end, and two flat monitors.
  {
    const x0 = 2, x1 = 10.4, y0 = -2.4, y1 = 1.3, h0 = 11.8, h1 = 14, r = -0.5
    P.white.quad(at(x0, y0, h0), at(x1, y0, h0), at(x1, r, h1), at(x0, r, h1)); P.window.quad(at(x1, y1, h0), at(x0, y1, h0), at(x0, r, h1), at(x1, r, h1))
    P.white.tri(at(x1, y0, h0), at(x1, y1, h0), at(x1, r, h1)); P.white.tri(at(x0, y1, h0), at(x0, y0, h0), at(x0, r, h1))
  }
  for (const [y0, y1] of [[8, 12.4], [20.6, 25.4]]) { box('white', 2.8, 8.9, y0, y1, 11.7, 14); box('steel', 2.5, 9.2, y0 - 0.3, y1 + 0.3, 14, 14.3, { foot: true }) }
  // Downpipes with their hopper heads.
  if (detail) for (const y of [-13.6, -5.35]) { bar('steel', at(SX + 0.14, y, BASE), at(SX + 0.14, y, 11.7), 0.2); box('steel', SX, SX + 0.4, y - 0.27, y + 0.27, 11.3, 11.9, { foot: true }) }

  // The tank tower at the north-east corner, with the ducts on and beside it.
  {
    const plan: Pt[] = [[0.6, 27.6], [5.6, 27.6], [5.6, 31.2], [4.4, 32.3], [0.6, 32.3]], ring = (h: number) => plan.map(([x, y]) => at(x, y, h))
    P.white.loft([ring(BASE), ring(17.6)]); P.tan.cap(ring(17.6), true)
    if (detail) {
      for (const h of [18.2, 18.8]) for (let i = 1; i < 5; i++) { const a = plan[i], b = plan[(i + 1) % 5]; if (i < 4) bar('steel', at(a[0], a[1], h), at(b[0], b[1], h), 0.1) }
      for (const [x, y] of plan.slice(1)) bar('steel', at(x, y, 17.6), at(x, y, 18.85), 0.12)
      box('steel', 1.6, 3.4, 29, 31.4, 17.6, 19); bar('white', at(4.5, 26.4, 19.2), at(4.5, 30.6, 19.2), 0.6)
      bar('white', at(4.5, 30.6, 17.6), at(4.5, 30.6, 19.5), 0.6)
      for (const x of [3.4, 4.5]) bar('white', at(x, 26.6, 11.8), at(x, 26.6, 19.5), 0.5)
    } else { box('steel', 1.6, 4.8, 28.8, 31.2, 17.6, 19.2); bar('white', at(4.2, 26.6, 11.8), at(4.2, 26.6, 19.4), 0.8) }
  }

  // ---- The east range: a two-storey block at the north end, and a raised deck under a steel awning.
  const FX = 15.6
  box('white', EAST - 0.1, FX, 12.2, 28.3, BASE, 11)
  box('steel', EAST, FX + 0.2, 12, 28.5, 11, 11.25, { top: 'tan', foot: true })
  const wN = east(FX)
  for (const [a, b, c, d] of [[13.9, 16.1, 7.7, 10.2], [23.9, 26.1, 7.9, 10.4], [17.4, 20.3, 5.9, 8.9], [13.9, 16.1, 2.7, 4.9]]) {
    panel('window', wN, a, b, c, d, 0.05)
    if (detail) { ledge('white', wN, a - 0.1, b + 0.1, c - 0.18, c, 0.12); panel('steel', wN, (a + b) / 2 - 0.04, (a + b) / 2 + 0.04, c, d, 0.08); panel('steel', wN, a, b, (c + d) / 2 - 0.04, (c + d) / 2 + 0.04, 0.08) }
  }
  box('white', EAST - 0.1, FX, -3.7, 12.3, BASE, 5.6, { top: 'tan' })
  const wM = east(EAST)
  panel('window', wM, -2.4, 1.6, 5.6, 8.9, 0.05)
  for (const y of [4.8, 10]) sash(wM, y - 1.15, y + 1.15, 5.6, 9.8)
  // The awning is an open steel frame, which leaves the deck in the sun.
  const ys = [-3.6, 2, 7.2, 12], t = detail ? 0.24 : 0.36
  for (const x of [EAST + 0.2, FX - 0.2]) bar('steel', at(x, ys[0] - 0.4, 10), at(x, ys[3], 10), t, 0.36)
  for (const y of ys) { bar('steel', at(EAST, y, 9.95), at(FX - 0.1, y, 9.95), t, 0.3); if (y < 12) bar('steel', at(FX - 0.25, y, 5.6), at(FX - 0.25, y, 10), t) }
  if (detail) {
    for (let y = -1.7; y < 12; y += 1.75) bar('steel', at(EAST + 0.1, y, 10.05), at(FX - 0.2, y, 10.05), 0.1)
    for (const h of [6.15, 6.7]) { bar('steel', at(FX - 0.1, -2.2, h), at(FX - 0.1, 12.2, h), 0.08); bar('steel', at(EAST, -3.6, h), at(FX - 0.1, -3.6, h), 0.08) }
    for (let i = 0; i <= 8; i++) bar('steel', at(FX - 0.1, -2.2 + i * 1.8, 5.6), at(FX - 0.1, -2.2 + i * 1.8, 6.72), 0.08)
    bar('steel', at(FX - 0.1, -3.6, 5.6), at(FX - 0.1, -3.6, 6.72), 0.08)
  }
  // The stairs down from the deck, past the foot of the stack.
  {
    const x0 = 16.4, x1 = 17.8, y0 = -3.7, y1 = -11.2, n = detail ? 14 : 5, g = 0.6
    box('steel', FX, x1, -3.7, -2.3, 5.35, 5.6, { foot: true })
    for (const x of [FX + 1.95]) bar('steel', at(x, -2.6, BASE), at(x, -2.6, 5.4), 0.2)
    for (let i = 0; i < n; i++) {
      const ya = y0 + (y1 - y0) * (i + 1) / n, yb = y0 + (y1 - y0) * i / n, h = 5.6 - (5.6 - g) * (i + 0.5) / n
      box('steel', x0, x1, ya, yb, h - (detail ? 0.22 : 1), h, { foot: true })
    }
    if (detail) for (const x of [x0, x1]) { bar('steel', at(x, y0, 6.6), at(x, y1, g + 1.05), 0.08); for (const k of [0, 0.33, 0.66, 1]) { const h = 5.6 - (5.6 - g) * k, y = y0 + (y1 - y0) * k; bar('steel', at(x, y, h - 0.2), at(x, y, h + 1.02), 0.08) } }
  }

  // ---- The tan-brick terrace, and the glazed way in between it and the hall.
  block('tan', [[0.6, -27.8], [19.5, -27.8], [19.5, -18.2], [0.6, -18.2]], BASE, 11.6, 1.1, 'tan', [[1, 19.1, -27.4, -18.6]])
  if (detail) for (const [a, b] of [[[19.3, -27.6], [19.3, -18.4]], [[1, -27.6], [19.3, -27.6]], [[9.6, -18.4], [19.3, -18.4]]] as [Pt, Pt][]) bar('steel', at(...a, 11.95), at(...b, 11.95), 0.08)
  box('white', 0.6, 8.9, -18.3, -15.8, BASE, 11, { top: 'tan' })
  const wG = east(8.9)
  panel('window', wG, -18.1, -15.9, 0.7, 10.7, 0.05)
  for (const y of [-18.05, -16.6]) ledge('steel', wG, y - 0.1, y + 0.1, BASE, 10.8, 0.2)
  ledge('steel', wG, -18.2, -15.9, 10.6, 11.2, 0.25); ledge('steel', wG, -18.1, -16.6, 3.1, 3.35, 0.2)
  if (detail) { panel('steel', wG, -17.38, -17.28, 0.7, 3.1, 0.1); for (const h of [5.8, 8.3]) panel('steel', wG, -18.1, -15.9, h - 0.05, h + 0.05, 0.1) }

  // ---- The smokestack.
  const radius = (h: number) => { for (let i = 1; i < TAPER.length; i++) if (h <= TAPER[i][0]) { const [a, r] = TAPER[i - 1], [b, q] = TAPER[i]; return r + (q - r) * (h - a) / (b - a) } return TAPER[TAPER.length - 1][1] }
  const sides = detail ? 32 : 20
  const tube = (m: Mat, rings: [number, number][], smooth = true) => {
    for (let k = 1; k < rings.length; k++) for (let i = 0; i < sides; i++) {
      const [h0, r0] = rings[k - 1], [h1, r1] = rings[k], a = 2 * Math.PI * i / sides, b = 2 * Math.PI * (i + 1) / sides
      const p = (t: number, r: number, h: number): V3 => at(STACK.x + r * Math.cos(t), STACK.y + r * Math.sin(t), h)
      const na: V3 = [Math.cos(a), Math.sin(a), 0], nb: V3 = [Math.cos(b), Math.sin(b), 0]
      if (smooth) { P[m].tri(p(a, r0, h0), p(b, r0, h0), p(b, r1, h1), undefined, undefined, undefined, [na, nb, nb]); P[m].tri(p(a, r0, h0), p(b, r1, h1), p(a, r1, h1), undefined, undefined, undefined, [na, nb, na]) }
      else P[m].quad(p(a, r0, h0), p(b, r0, h0), p(b, r1, h1), p(a, r1, h1))
    }
  }
  const RIM = STACK.top - 0.2, rr = radius(RIM)
  tube('brick', [...TAPER.slice(0, -1), [RIM, rr]])
  tube('steel', [[RIM, rr], [RIM, rr + 0.07]], false); tube('steel', [[RIM, rr + 0.07], [STACK.top, rr + 0.07]])
  // The flue is closed by a pale cover, as the orthophotos show.
  tube('white', [[STACK.top, rr + 0.07], [STACK.top + 0.3, 0.02]], false)
  if (detail) for (const h of [58.9, 54.7, 50.5, 38.5]) {
    const r = radius(h)
    tube('steel', [[h - 0.09, r - 0.05], [h - 0.09, r + 0.08]], false); tube('steel', [[h - 0.09, r + 0.08], [h + 0.09, r + 0.08]]); tube('steel', [[h + 0.09, r + 0.08], [h + 0.09, r - 0.05]], false)
  }

  // Slab-serif letters of white brick, wrapped round the stack; units are metres.
  const glyph: Record<string, Pt[][]> = {
    R: [[[-0.58, -0.92], [-0.58, 0.92]], [[-1, 0.92], [0.35, 0.92], [0.74, 0.66], [0.74, 0.3], [0.35, 0.02], [-0.58, 0.02]], [[0.08, 0.02], [0.62, -0.92]], [[-1, -0.92], [-0.12, -0.92]], [[0.28, -0.92], [1.02, -0.92]]],
    J: [[[0.16, 0.92], [1, 0.92]], [[0.6, 0.92], [0.6, -0.55], [0.25, -0.92], [-0.35, -0.92], [-0.76, -0.62], [-0.76, -0.25]]],
    T: [[[-0.94, 0.5], [-0.8, 0.92], [0.8, 0.92], [0.94, 0.5]], [[0, 0.92], [0, -0.92]], [[-0.5, -0.92], [0.5, -0.92]]],
    O: [[[-0.36, 0.92], [0.36, 0.92], [0.76, 0.46], [0.76, -0.46], [0.36, -0.92], [-0.36, -0.92], [-0.76, -0.46], [-0.76, 0.46], [-0.36, 0.92]]],
    B: [[[-0.58, -0.92], [-0.58, 0.92]], [[-1, 0.92], [0.4, 0.92], [0.7, 0.7], [0.7, 0.28], [0.42, 0.04], [-0.58, 0.04]], [[0.42, 0.04], [0.78, -0.22], [0.78, -0.66], [0.42, -0.92], [-1, -0.92]]],
    C: [[[0.68, 0.4], [0.68, 0.66], [0.36, 0.92], [-0.3, 0.92], [-0.7, 0.5], [-0.7, -0.5], [-0.3, -0.92], [0.36, -0.92], [0.68, -0.6]]],
    o: [[[-0.2, 0.5], [0.2, 0.5], [0.44, 0.26], [0.44, -0.26], [0.2, -0.5], [-0.2, -0.5], [-0.44, -0.26], [-0.44, 0.26], [-0.2, 0.5]]],
    '.': [[[-0.31, 0], [0.31, 0]]],
  }
  const word: [string, number, number][] = [['R', 60.5, 0], ['.', 58.4, 0], ['J', 56.2, 0], ['.', 54.2, 0], ['R', 52, 0], ['.', 50, 0], ['T', 47, 0], ['O', 44.4, 0], ['B', 41.6, 0], ['.', 39.6, 0], ['C', 36.9, -0.55], ['o', 36.5, 1.25]]
  const K = 0.93
  /** Splits long runs so that they follow the curve. */
  const wrap = (p: Pt[]) => p.flatMap((q, i): Pt[] => { if (!i) return [q]; const a = p[i - 1], n = Math.ceil(Math.abs(q[0] - a[0]) / (detail ? 0.5 : 0.85)) || 1; return Array.from({ length: n }, (_, k) => [a[0] + (q[0] - a[0]) * (k + 1) / n, a[1] + (q[1] - a[1]) * (k + 1) / n]) })
  for (const side of STACK.letters) for (const [ch, h, du] of word) {
    const pen = new Pen(), a0 = side * Math.PI / 180
    pen.paths = glyph[ch].map(wrap)
    strokes(P.white, pen.paths, {
      width: ch === '.' ? 0.5 : ch === 'o' ? 0.36 : 0.46, depth: detail ? 0.07 : 0.1,
      place: (u, v, w) => { const z = h + v * K, r = radius(z), t = a0 - (u * K + du) / r; return at(STACK.x + (r + w) * Math.sin(t), STACK.y + (r + w) * Math.cos(t), z) },
    })
  }

  const M: Record<Mat, ReturnType<typeof finish>> = {
    brick: finish('bailey-brick', 0xb06a55), brown: finish('brown-brick', 0x8a7565), white: finish('white-brick', 0xf5f1e8),
    window: { ...PALETTE.window, color: 0x7f9eb1 }, tan: finish('tan-brick', 0xc9b39d), steel: finish('dark-steel', 0x646c74),
  }
  return writeGlb('wsnc-bailey-south', (Object.keys(P) as Mat[]).map((k) => ({ part: P[k], material: M[k] })))
}

if (import.meta.main) {
  await Bun.write(new URL('../models/wsnc-bailey-south.glb', import.meta.url), build(false))
  await Bun.write(new URL('../models/wsnc-bailey-south.detail.glb', import.meta.url), build(true))
}
