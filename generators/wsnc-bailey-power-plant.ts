/**
 * Bailey Power Plant, Innovation Quarter, Winston-Salem, NC: the steam and
 * power station of the R. J. Reynolds Tobacco Company (Building 23-2, J. E.
 * Sirrine and Company, 1947-50, extended 1963; closed 2000, converted by
 * Wexford Science + Technology and opened in 2018). Red-brick boxes with tall
 * ribbon windows on a concrete base, coal silos on the back, and beside the
 * door a brick smokestack lettered R.J.R. TOB. Co. in white brick.
 *
 * WHICH PARTS: OSM way/601147646. The two stacks (nodes 3471463179 and
 * 3471463180) are freestanding, one beside each of two separate buildings. The
 * north one (3471463180) stands in the notch of this building, inside its
 * entrance canopy, and is modelled here. The south one stands 53 m away beside
 * Bailey South (way/601147649, Building 23-1), another building, and is left
 * out with it. The covered footbridge to Bailey South is drawn up to that
 * building's wall. The coal trestles run on past both buildings: left out.
 *
 * SOURCES
 * - OSM: the outline, for position and bearing (352.3; the lidar walls agree).
 * - USGS lidar, USGS_LPC_NC_Phase4_Forsyth_2017_LAS_2019 (flown 2017), 0.5 m
 *   grid. The plant was being rebuilt: its north half had holes in the roof.
 * - NC OneMap orthophotos, 2018, 2022 and 28 February 2026
 *   (https://services.nconemap.gov/secure/rest/services/Imagery/Orthoimagery_Latest/ImageServer;
 *   "NC OneMap terms: free and unrestricted use"): the finished roofs, the
 *   north annex, the canopy's plan, silos and steel frame.
 * - National Register nomination, Winston-Salem Tobacco Historic District,
 *   2009 (https://files.nc.gov/ncdcr/nr/FY3151.pdf): dates, parts, materials,
 *   ribbon windows, four on the east front, silos of tile brick on concrete
 *   stilts, aluminium-clad switch-gear room on the east side.
 * - Photos, Wikimedia Commons (https://commons.wikimedia.org/wiki/File:...):
 *   "Winston-Salem - Downtown.jpg", P. Hughes, CC BY 4.0, 2025: the south and
 *     east sides, both stacks, footbridge, canopy. The letters are drawn from it.
 *   "RJR Tobacco.JPG", Alexisrael, CC BY-SA 3.0, 2014: the south stack from
 *     the west, which carries the same letters on that side.
 *   "R. J. R. Tob. Co. (30881830864).jpg", Paul Sableman, CC BY 2.0, 2016: a
 *     stack from the west along Fourth Street.
 *
 * FRAME: heights are lidar metres over 263.31 m, lowered by BASE, the lowest
 * ground round the walls, at the entrance. The street climbs 4 m to the north.
 *
 * MEASURED: all blocks and heights but those below; the stack, 61.9 m high and
 * 5.7 m across the top. FROM THE PHOTO, scaled on the stack: letters, iron
 * bands, taper, windows of the south sides and the first two on the east, top
 * of the concrete, canopy, footbridge depth. Three ribbon windows show on the
 * tall south side; their spacing, 4.7 m, makes six across it.
 * ESTIMATED: the raised roof of the north half (24.5, from its shadows in the
 * 2026 orthophoto; 19.6 in the 2017 lidar, before the rebuild); the north annex
 * (one storey over Fifth Street); the silos under their caps; ribbon windows
 * on the west side (the nomination has them, not their number); the second set
 * of letters on the stack's far side, as on the south stack.
 * CORRECTED with wsnc-bailey-south: the letters and bands follow that stack's
 * camera fit to the 2025 photo, in which both stacks carry them at one level
 * (Co about 37 m up); the letters face 130 degrees in plan.
 * DOUBTS: no open photo shows the west and north sides, so they are plain.
 * The stack is lettered because the letters are what it is known by. No open
 * night photo was found, so only the windows light.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { Pen, strokes, type Pt } from './lettering'

type Mat = 'brick' | 'concrete' | 'window' | 'white' | 'roof' | 'steel'

const BASE = 0.6
/** The stack: its centre, radii by height, the compass side (in plan) its letters face. */
const STACK = { x: 14.2, y: -32.6, top: 62.5, letters: 130 }
const TAPER: [number, number][] = [[BASE, 3.85], [8, 3.7], [25, 3.35], [62.5, 2.82]]

function build(detail: boolean) {
  const P: Record<Mat, Part> = { brick: new Part(), concrete: new Part(), window: new Part(), white: new Part(), roof: new Part(), steel: new Part() }
  const Z = (h: number) => Math.max(0, h - BASE)
  const rect = (x0: number, x1: number, y0: number, y1: number, h: number): V3[] => [[x0, y0, Z(h)], [x1, y0, Z(h)], [x1, y1, Z(h)], [x0, y1, Z(h)]]
  const box = (m: Mat, x0: number, x1: number, y0: number, y1: number, h0: number, h1: number, o: { top?: Mat; foot?: boolean } = {}) => {
    P[m].loft([rect(x0, x1, y0, y1, h0), rect(x0, x1, y0, y1, h1)])
    P[o.top ?? m].cap(rect(x0, x1, y0, y1, h1), true)
    if (o.foot) P[m].cap(rect(x0, x1, y0, y1, h0), false)
  }
  /** A block with a bevelled parapet round a sunk roof. */
  const block = (m: Mat, x0: number, x1: number, y0: number, y1: number, h0: number, h1: number, sink = 0.9, rim = 0.5) => {
    const r = (d: number, h: number) => rect(x0 + d, x1 - d, y0 + d, y1 - d, h)
    P[m].loft([r(0, h0), r(0, h1 - 0.2), r(0.18, h1), r(rim, h1), r(rim, h1 - sink)])
    P.roof.cap(r(rim, h1 - sink), true)
  }
  /** A square bar between two points, `up` keeping its sides upright. */
  const bar = (m: Mat, a: V3, b: V3, w: number, h = w) => {
    const d: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d), f = Math.hypot(d[0], d[1])
    const s: V3 = f > 1e-6 ? [d[1] / f, -d[0] / f, 0] : [1, 0, 0]
    const t: V3 = [(s[1] * d[2] - s[2] * d[1]) / l, (s[2] * d[0] - s[0] * d[2]) / l, (s[0] * d[1] - s[1] * d[0]) / l]
    const ring = (p: V3) => ([[-1, -1], [1, -1], [1, 1], [-1, 1]] as Pt[]).map(([i, j]) => [0, 1, 2].map((k) => p[k] + s[k] * i * w / 2 + t[k] * j * h / 2) as V3)
    const r0 = ring(a), r1 = ring(b)
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; P[m].quad(r0[j], r0[i], r1[i], r1[j]) }
    P[m].quad(r0[0], r0[1], r0[2], r0[3]); P[m].quad(r1[3], r1[2], r1[1], r1[0])
  }
  const at = (x: number, y: number, h: number): V3 => [x, y, Z(h)]

  /** Walls seen from outside: u runs to the reader's right, `out` off the wall. */
  type Face = (u: number, h: number, out?: number) => V3
  const south = (x: number, y: number): Face => (u, h, o = 0) => [x + u, y - o, Z(h)]
  const east = (x: number, y: number): Face => (u, h, o = 0) => [x + o, y + u, Z(h)]
  const west = (x: number, y: number): Face => (u, h, o = 0) => [x - o, y - u, Z(h)]
  const panel = (m: Mat, f: Face, u0: number, u1: number, h0: number, h1: number, out: number) => P[m].quad(f(u0, h0, out), f(u1, h0, out), f(u1, h1, out), f(u0, h1, out))
  const ledge = (m: Mat, f: Face, u0: number, u1: number, h0: number, h1: number, out: number) => {
    panel(m, f, u0, u1, h0, h1, out)
    P[m].quad(f(u0, h0), f(u0, h0, out), f(u0, h1, out), f(u0, h1)); P[m].quad(f(u1, h0, out), f(u1, h0), f(u1, h1), f(u1, h1, out))
    P[m].quad(f(u0, h1, out), f(u1, h1, out), f(u1, h1), f(u0, h1)); P[m].quad(f(u0, h0), f(u1, h0), f(u1, h0, out), f(u0, h0, out))
  }
  /** A steel ribbon window: dark glass, a sill, and in the detail model its heavier transoms. */
  const ribbon = (f: Face, u: number, w: number, h0: number, h1: number) => {
    panel('window', f, u - w / 2, u + w / 2, h0, h1, 0.05)
    if (!detail) return
    ledge('concrete', f, u - w / 2 - 0.15, u + w / 2 + 0.15, h0 - 0.25, h0, 0.15)
    const n = Math.round((h1 - h0) / 2.4)
    for (let i = 1; i < n; i++) { const h = h0 + (h1 - h0) * i / n; panel('steel', f, u - w / 2, u + w / 2, h - 0.07, h + 0.07, 0.09) }
  }
  /** The parapet's brick courses, as two shallow bands. */
  const courses = (f: Face, len: number, top: number) => { if (detail) for (const d of [1.5, 2.6]) ledge('brick', f, 0, len, top - d - 0.22, top - d, 0.1) }

  // ---- Concrete base and brick blocks.
  const T = { w: -21, e: 7, s: -38.2, n: 0.7, h: 26.8 }, B = { e: 24.9, s: -26.7, n: 14, h: 20.6 }, SPLIT = 9.4
  box('concrete', T.w - 0.12, T.e + 0.12, T.s - 0.12, T.n, BASE, SPLIT)
  box('concrete', T.e, B.e + 0.12, B.s - 0.12, B.n + 0.12, BASE, SPLIT)
  block('brick', T.w, T.e, T.s, T.n, SPLIT, T.h)
  block('brick', T.e - 0.6, B.e, B.s, B.n, SPLIT, B.h, 0.8)
  // The north half, raised in the conversion, with the old wall's ledge beyond it.
  box('concrete', T.w + 0.2, 6.5, T.n - 0.1, 28.1, BASE, SPLIT)
  box('brick', T.w + 0.3, 6.4, 24.5, 28, SPLIT, B.h, { top: 'roof' })
  block('brick', T.w + 0.3, 6.4, T.n - 0.6, 24.5, SPLIT, 24.5, 0.4)
  // The low blocks on Fifth Street and the switch-gear room.
  block('concrete', T.w + 0.4, 6.5, 27.9, 34, BASE, 11.9, 0.4)
  block('concrete', 6.3, 14.5, 13.9, 36, BASE, 9, 0.5)
  box('concrete', 14.4, 15.9, 25.5, 36, BASE, 7.6, { top: 'roof' })
  block('roof', B.e - 0.1, 27.7, -0.4, 14.3, 7.6, 13.6, 0.3, 0.3)
  box('concrete', B.e, 27.3, 0, 13.9, BASE, 7.6)
  P.roof.cap(rect(B.e - 0.1, 27.7, -0.4, 14.3, 7.6), false)

  // ---- Roofs: the monitors, and the plant set on the new roofs.
  box('roof', -14, 0.4, -13.7, -0.6, T.h - 0.9, 28.5)
  box('roof', -14, 0.4, -33, -18.5, T.h - 0.9, 28.5)
  box('roof', 11.2, 18.8, -20, -5.8, B.h - 0.8, 22.2)
  for (const x of [-15, -5]) {
    box('steel', x, x + 3.4, 7.6, 21.6, 24.1, 26.7, { top: 'roof' })
    if (detail) { box('roof', x - 3.2, x - 2, 5.2, 17, 24.1, 25.4); box('roof', x - 3.2, x, 17, 18.2, 24.1, 25.4) }
  }
  if (detail) box('roof', -18.2, -1.6, 4, 5.4, 24.1, 25.4)
  box('steel', 9.8, 20, 5, 8, B.h - 0.8, 22.3, { top: 'roof' })

  // ---- Ribbon windows and blank panels.
  const sT = south(T.w, T.s), sB = south(T.e, B.s), eB = east(B.e, B.s), eT = east(T.e, T.s), wT = west(T.w, T.n)
  for (let i = 0; i < 6; i++) ribbon(sT, 2.4 + i * 4.65, 1.6, 10.4, 23.2)
  for (let i = 0; i < 4; i++) ribbon(eB, 4 + i * 5.6, 1.7, 11, 16.6)
  ribbon(sB, 15.1, 1.9, 11, 16.6)
  for (let i = 0; i < 4; i++) ribbon(wT, 5 + i * 9.6, 1.8, 16.6, 23.2)
  courses(sT, T.e - T.w, T.h); courses(eB, B.n - B.s, B.h); courses(sB, B.e - T.e, B.h); courses(wT, T.n - T.s, T.h)
  if (detail) {
    courses(eT, B.s - T.s, T.h); courses(east(T.e, B.s), T.n - B.s, T.h)
    // Bricked-in openings, framed by a shallow edge: one beside the stack, one on the tall block's end.
    const blank = (f: Face, u0: number, u1: number, h0: number, h1: number) => { for (const [a, b, c, d] of [[u0, u0 + 0.2, h0, h1], [u1 - 0.2, u1, h0, h1], [u0, u1, h1 - 0.2, h1], [u0, u1, h0, h0 + 0.2]]) ledge('brick', f, a, b, c, d, 0.1) }
    blank(sB, 9, 10.8, 11, 16.6); blank(eT, 3, 5.2, 14.6, 23.2)
  }
  // The entrance: doors and glazing in the concrete behind the stack.
  panel('window', sB, 4.4, 8, BASE, 4.2, 0.2); panel('window', sB, 9.6, 15.2, BASE, 4.2, 0.2)
  panel('window', sT, 3, 7, 1.4, 5.4, 0.2); panel('window', sT, 10, 14, 1.4, 5.4, 0.2)
  panel('window', eB, 4, 8, 2.6, 5.4, 0.2); panel('window', eB, 13.4, 17.4, 3, 5.8, 0.2)

  // ---- The smokestack.
  const radius = (h: number) => { for (let i = 1; i < TAPER.length; i++) if (h <= TAPER[i][0]) { const [a, r] = TAPER[i - 1], [b, q] = TAPER[i]; return r + (q - r) * (h - a) / (b - a) } return TAPER[TAPER.length - 1][1] }
  const sides = detail ? 32 : 20
  const tube = (m: Mat, rings: [number, number][], smooth = true) => {
    for (let k = 1; k < rings.length; k++) for (let i = 0; i < sides; i++) {
      const [h0, r0] = rings[k - 1], [h1, r1] = rings[k], a = 2 * Math.PI * i / sides, b = 2 * Math.PI * (i + 1) / sides
      const p = (t: number, r: number, h: number): V3 => [STACK.x + r * Math.cos(t), STACK.y + r * Math.sin(t), Z(h)]
      const na: V3 = [Math.cos(a), Math.sin(a), 0], nb: V3 = [Math.cos(b), Math.sin(b), 0]
      if (smooth) { P[m].tri(p(a, r0, h0), p(b, r0, h0), p(b, r1, h1), undefined, undefined, undefined, [na, nb, nb]); P[m].tri(p(a, r0, h0), p(b, r1, h1), p(a, r1, h1), undefined, undefined, undefined, [na, nb, na]) }
      else P[m].quad(p(a, r0, h0), p(b, r0, h0), p(b, r1, h1), p(a, r1, h1))
    }
  }
  const RIM = STACK.top - 0.5
  tube('brick', [...TAPER.slice(0, -1), [RIM, radius(RIM)]])
  tube('steel', [[RIM, radius(RIM)], [RIM, radius(RIM) + 0.14]], false)
  tube('steel', [[RIM, radius(RIM) + 0.14], [STACK.top, radius(RIM) + 0.14]])
  // The rim closes over the flue with a pale cover, as the orthophotos show.
  tube('steel', [[STACK.top, radius(RIM) + 0.14], [STACK.top, 2.2]], false)
  tube('roof', [[STACK.top, 2.2], [STACK.top + 0.35, 0.02]], false)
  if (detail) for (const h of [58.9, 54.7, 50.5, 38.5]) {
    const r = radius(h)
    tube('steel', [[h - 0.1, r - 0.05], [h - 0.1, r + 0.1]], false); tube('steel', [[h - 0.1, r + 0.1], [h + 0.1, r + 0.1]]); tube('steel', [[h + 0.1, r + 0.1], [h + 0.1, r - 0.05]], false)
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
  const word: [string, number, number][] = [['R', 60.1, 0], ['.', 58.2, 0], ['J', 56.2, 0], ['.', 54.2, 0], ['R', 52, 0], ['.', 50, 0], ['T', 47, 0], ['O', 44.4, 0], ['B', 41.6, 0], ['.', 39.6, 0], ['C', 36.9, -0.55], ['o', 36.5, 1.25]]
  const K = 0.93 // as on the south stack (wsnc-bailey-south): in the photo the two match, Co level on both
  /** Splits long runs so that they follow the curve. */
  const wrap = (p: Pt[]) => p.flatMap((q, i): Pt[] => { if (!i) return [q]; const a = p[i - 1], n = Math.ceil(Math.abs(q[0] - a[0]) / (detail ? 0.5 : 0.85)) || 1; return Array.from({ length: n }, (_, k) => [a[0] + (q[0] - a[0]) * (k + 1) / n, a[1] + (q[1] - a[1]) * (k + 1) / n]) })
  for (const side of [0, 180]) for (const [ch, h, du] of word) {
    const pen = new Pen()
    pen.paths = glyph[ch].map(wrap)
    const a0 = (STACK.letters + side) * Math.PI / 180
    strokes(P.white, pen.paths, {
      width: ch === '.' ? 0.5 : ch === 'o' ? 0.36 : 0.46, depth: detail ? 0.07 : 0.1,
      place: (u, v, w) => { const z = h + v * K, r = radius(z), t = a0 - (u * K + du) / r; return [STACK.x + (r + w) * Math.sin(t), STACK.y + (r + w) * Math.cos(t), Z(z)] },
    })
  }

  // ---- The covered footbridge to Bailey South: a white metal tube that slopes down to the south.
  {
    const x0 = 7.3, x1 = 10.6, deep = 3.1, line: [number, number][] = [[B.s, 11], [-35, 11], [-47.3, 8.3]]
    for (let k = 1; k < line.length; k++) {
      const [ya, a] = line[k - 1], [yb, b] = line[k]
      P.roof.quad(at(x0, yb, b), at(x1, yb, b), at(x1, ya, a), at(x0, ya, a))
      P.roof.quad(at(x1, yb, b - deep), at(x1, ya, a - deep), at(x1, ya, a), at(x1, yb, b)); P.roof.quad(at(x0, ya, a - deep), at(x0, yb, b - deep), at(x0, yb, b), at(x0, ya, a))
      P.roof.quad(at(x0, ya, a - deep), at(x1, ya, a - deep), at(x1, yb, b - deep), at(x0, yb, b - deep))
    }
    P.roof.quad(at(x0, -47.3, 8.3 - deep), at(x1, -47.3, 8.3 - deep), at(x1, -47.3, 8.3), at(x0, -47.3, 8.3))
    panel('window', east(x1, -41.6), 0, 1.3, 7.3, 8.5, 0.05)
  }

  // ---- The entrance canopy: a steel arc on masts, curving from the east block round the stack.
  {
    const c: Pt = [15, -28.7], n = detail ? 16 : 8, a0 = 0.16, a1 = -1.32, p = (i: number, r: number, h: number, k = n): V3 => { const t = a0 + (a1 - a0) * i / k; return at(c[0] + r * Math.cos(t), c[1] + r * Math.sin(t), h) }
    const [r0, r1, h0, h1] = [8.7, 10.8, 5.2, detail ? 5.55 : 5.7]
    for (let i = 0; i < n; i++) {
      P.steel.quad(p(i + 1, r1, h1), p(i, r1, h1), p(i, r0, h1), p(i + 1, r0, h1)); P.steel.quad(p(i + 1, r0, h0), p(i, r0, h0), p(i, r1, h0), p(i + 1, r1, h0))
      P.steel.quad(p(i + 1, r1, h0), p(i, r1, h0), p(i, r1, h1), p(i + 1, r1, h1)); P.steel.quad(p(i, r0, h0), p(i + 1, r0, h0), p(i + 1, r0, h1), p(i, r0, h1))
    }
    P.steel.quad(p(0, r1, h0), p(0, r0, h0), p(0, r0, h1), p(0, r1, h1)); P.steel.quad(p(n, r0, h0), p(n, r1, h0), p(n, r1, h1), p(n, r0, h1))
    const masts = detail ? 6 : 3
    for (let i = 0; i <= masts; i++) {
      const foot = p(i, 8.9, BASE, masts)
      bar('steel', foot, p(i, 8.9, 8.2, masts), detail ? 0.32 : 0.45)
      if (detail) bar('steel', p(i, 8.9, 8, masts), p(i, 10.7, 5.5, masts), 0.1)
    }
    // The open trellis beyond it, over the terrace.
    if (detail) {
      for (const x of [12, 16.4]) { bar('steel', at(x, -40.4, 4.9), at(x, -36.8, 4.9), 0.25); for (const y of [-40.2, -37]) bar('steel', at(x, y, BASE), at(x, y, 4.8), 0.3) }
      for (let i = 0; i < 6; i++) bar('steel', at(11.6, -40 + i * 0.6, 5.1), at(16.8, -40 + i * 0.6, 5.1), 0.14)
    }
  }

  // ---- The back: two coal silos on stilts, the conveyor's steel frame, the hoist tower.
  for (const y of [-9.8, -23.6]) {
    const x = -25.6, k = detail ? 16 : 10, ring = (r: number, h: number) => Array.from({ length: k }, (_, i): V3 => [x + r * Math.cos(2 * Math.PI * i / k), y + r * Math.sin(2 * Math.PI * i / k), Z(h)])
    P.brick.loft([ring(3.9, 6), ring(3.9, 14.1)])
    box('concrete', x - 4.2, x + 4.5, y - 4.2, y + 4.2, 14.1, 14.8, { foot: true })
    box('concrete', x - 4.2, x + 4.5, y - 4.2, y + 4.2, 5.3, 6, { foot: true })
    for (const dx of [-3.7, 3.7]) for (const dy of [-3.7, 3.7]) box('concrete', x + dx - 0.4, x + dx + 0.4, y + dy - 0.4, y + dy + 0.4, BASE, 5.3)
  }
  {
    const w = detail ? 0.3 : 0.5, xs = detail ? [-37.6, -33.8, -30, -26, -21.6] : [-37.6, -29.6, -21.6], ys = detail ? [-38.6, -35.6, -32, -28.8] : [-38.6, -29]
    for (const h of detail ? [14, 15.6] : [14.8]) {
      for (const y of ys) bar('steel', at(xs[0], y, h), at(T.w, y, h), w, detail ? w : 0.8)
      for (const x of xs) bar('steel', at(x, ys[0], h), at(x, ys[ys.length - 1], h), w, detail ? w : 0.8)
    }
    if (detail) for (const y of ys) for (let i = 1; i < xs.length; i++) bar('steel', at(xs[i - 1], y, i % 2 ? 14 : 15.6), at(xs[i], y, i % 2 ? 15.6 : 14), 0.18)
    for (const x of [xs[0], -29.8]) for (const y of [ys[0], ys[ys.length - 1]]) bar('steel', at(x, y, BASE), at(x, y, 14.8), w + 0.05)
    // The hoist tower at the north-west corner.
    const tx = [-25, -21.2], ty = [28.4, 34]
    for (const x of tx) for (const y of ty) bar('steel', at(x, y, BASE), at(x, y, 20.4), w)
    for (const h of detail ? [6, 9.6, 13.2, 16.8, 20.4] : [11, 20.4]) { for (const y of ty) bar('steel', at(tx[0], y, h), at(tx[1], y, h), w); for (const x of tx) bar('steel', at(x, ty[0], h), at(x, ty[1], h), w) }
  }

  const M: Record<Mat, ReturnType<typeof finish>> = {
    brick: finish('bailey-brick', 0xb06a55), concrete: finish('bailey-concrete', 0xc4b8a5), window: PALETTE.window,
    white: finish('white-brick', 0xf5f1e8), roof: finish('white-roof', 0xd9dcdb), steel: finish('painted-steel', 0x8e9599),
  }
  return writeGlb('wsnc-bailey-power-plant', (Object.keys(P) as Mat[]).map((k) => ({ part: P[k], material: M[k] })))
}

await Bun.write(new URL('../models/wsnc-bailey-power-plant.glb', import.meta.url), build(false))
await Bun.write(new URL('../models/wsnc-bailey-power-plant.detail.glb', import.meta.url), build(true))
