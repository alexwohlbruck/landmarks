/**
 * Drhumor Building (1895, Allen L. Melton; carving by Frederick B. Miles),
 * 48 Patton Avenue, Asheville, North Carolina — original procedural geometry,
 * CC0-1.0. bun generators/avl-drhumor-building.ts writes
 * models/avl-drhumor-building.glb (low) and .detail.glb (detail) from one
 * builder. Uses `Face`, `settle` and `save` from avl-city-hall.ts and
 * `wallFace` from avl-flat-iron-building.ts.
 *
 * Map frame: x east, y north, z up, metres. Anchor = centroid of OSM
 * way/381826065, -82.553665 35.594466; bearing -13 (its Patton Avenue wall).
 * y = 0 is the lowest ground the building touches, on Patton Avenue; Church
 * Street climbs 0.6 m to the south. Elevation 0.
 *
 * Identity, in order: the rounded corner bay, taller than the walls beside
 * it; rough pale stone arches on red brick, on the second and fourth floors;
 * the carved limestone frieze over the ground floor, on paired stone columns;
 * the limestone entrance bay with its deep round arch.
 *
 * Evidence
 * - OSM way/381826065: plan, with the corner's curve. "levels" 4.
 * - USGS 3DEP lidar NC_Phase5_Buncombe_2017 (2017 flight), 0.5 m, read in
 *   this frame; z here = lidar - (ground_min + 2.2). MEASURED: Patton Avenue
 *   parapet 19.9, the corner and the raised pair of bays 21.1, the south part
 *   of Church Street 18.9, west parapet 19.9 to 18.4, roof falling from 19.6
 *   to 17.2. It lies 1.5 m south of OSM; the model follows OSM.
 * - Photos (Wikimedia Commons), storeys scaled against the lidar heights:
 *   "Drhumor Building Asheville 1.jpg", "... 2.jpg" (Stilfehler,
 *   CC BY-SA 4.0): both fronts, and the corner close up;
 *   "Drhumor Building curved corner detail, Asheville NC May 2019.jpg"
 *   (John Brighenti, CC BY 2.0): the corner from below;
 *   "ART (Asheville, NC) Route N5 - Gillig Low Floor 29' - Patton Ave at
 *   College St.jpg" (Han Zheng, CC BY-SA 2.0): the entrance bay, west bays.
 * - Published: 1895, Melton, Miles; the corner once carried a tower, and the
 *   door moved to Patton Avenue (NC Architects & Builders, B001586, P000423;
 *   National Register form BN0003).
 * - ESTIMATED: the five southern bays on Church Street are half hidden by
 *   trees; their count is from the spacing of the visible ones.
 * - Doubts: no photo shows the south or west wall; both are plain. The bank's
 *   lettering over the arch is left out. The frieze is drawn as scrolls,
 *   medallion and winged figures in bold masses, not figure by figure.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { block, inset, rect, walls, type XY } from './chi-aon-center'
import { Face, save, settle } from './avl-city-hall'
import { wallFace } from './avl-flat-iron-building'

/** The rounded corner as a Face: t is the distance round the curve from its middle. */
class Curve extends Face {
  constructor(readonly o: XY, readonly r: number) { super(o, [1, 0]) }
  override P(t: number, z: number, out = 0): V3 {
    const a = Math.PI / 4 + t / this.r
    return [this.o[0] + (this.r + out) * Math.cos(a), this.o[1] + (this.r + out) * Math.sin(a), z]
  }
}
type Fn = (t: number) => number
const flat = (z: number): Fn => () => z

/** A surface t in ts between two curves, following a flat or rounded wall. */
function strip(p: Part, f: Face, ts: number[], lo: Fn, hi: Fn, out: number) {
  for (let i = 0; i < ts.length - 1; i++) {
    const a = ts[i], b = ts[i + 1]
    p.quad(f.P(a, lo(a), out), f.P(b, lo(b), out), f.P(b, hi(b), out), f.P(a, hi(a), out))
  }
}
/** The same as a solid from o0 to o1 out, open at the back. */
function slab(p: Part, f: Face, ts: number[], lo: Fn, hi: Fn, o0: number, o1: number) {
  strip(p, f, ts, lo, hi, o1)
  for (let i = 0; i < ts.length - 1; i++) {
    const a = ts[i], b = ts[i + 1]
    p.quad(f.P(a, hi(a), o1), f.P(b, hi(b), o1), f.P(b, hi(b), o0), f.P(a, hi(a), o0))
    p.quad(f.P(a, lo(a), o0), f.P(b, lo(b), o0), f.P(b, lo(b), o1), f.P(a, lo(a), o1))
  }
  const a = ts[0], b = ts[ts.length - 1]
  p.quad(f.P(a, lo(a), o0), f.P(a, lo(a), o1), f.P(a, hi(a), o1), f.P(a, hi(a), o0))
  p.quad(f.P(b, lo(b), o1), f.P(b, lo(b), o0), f.P(b, hi(b), o0), f.P(b, hi(b), o1))
}

const Z = { band: 4.3, frieze: 4.6, frieze1: 5.4, two: 5.55, three: 9.5, four: 13.9, corbel: 18.0 }
const PAR = 19.9, HIGH = 21.1, SOUTH = 18.9 // parapets
const BAY = 3.7, W0 = -10.67, NY = 14.33 // Patton Avenue: five bays from the west end
const R = 3.75, CX = 7.87, CY = NY - R // the rounded corner
const SETTLE = 0

function build(detail: boolean) {
  Face.lite = !detail
  const brick = new Part(), stone = new Part(), win = new Part(), sash = new Part(), roof = new Part(), ground = new Part()
  const seg = detail ? 12 : 8
  const steps = (f: Face, a: number, b: number) => {
    const n = f instanceof Curve ? Math.max(1, Math.ceil((b - a) / (detail ? 0.5 : 0.85))) : 1
    return Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n)
  }
  const box = (p: Part, f: Face, a: number, b: number, z0: number, z1: number, o0: number, o1: number) => slab(p, f, steps(f, a, b), flat(z0), flat(z1), o0, o1)
  const pane = (p: Part, f: Face, a: number, b: number, z0: number, z1: number, out: number) => strip(p, f, steps(f, a, b), flat(z0), flat(z1), out)

  // --- the shell ---------------------------------------------------------------
  const arcN = detail ? 14 : 10
  const arc: XY[] = Array.from({ length: arcN + 1 }, (_, i) => { const a = (i / arcN) * (Math.PI / 2); return [CX + R * Math.cos(a), CY + R * Math.sin(a)] })
  const SE: XY = [10.25, -14.08], SW: XY = [-11.1, -14.92], NW: XY = [W0, NY]
  const north = new Face([W0, NY], [0, 1]) // t runs west, from 0 at the west end: t = -(x - W0)
  const N = (x: number) => W0 - x
  const east = wallFace(SE, arc[0]), corner = new Curve([CX, CY], R)
  const HALF = (R * Math.PI) / 4
  const step = 7.8 // Church Street's first two bays, before the lower southern part
  const eastT = (s: number) => east.L - s // measured back from the corner
  const K: XY = [arc[0][0] + ((SE[0] - arc[0][0]) * step) / east.L, arc[0][1] + ((SE[1] - arc[0][1]) * step) / east.L]
  // the entrance opening is cut out of the Patton Avenue wall
  const DX0 = W0 + 2 * BAY, DX1 = W0 + 4 * BAY, DC = (DX0 + DX1) / 2 // the limestone bay
  const ring: XY[] = [NW, SW, SE, K, ...arc]
  brick.quad([...NW, 0], [...SW, 0], [...SW, 18.4], [...NW, PAR])
  brick.quad([...SW, 0], [...SE, 0], [...SE, 18.4], [...SW, 18.4])
  brick.quad([...SE, 0], [...K, 0], [...K, SOUTH], [...SE, SOUTH])
  brick.quad([...K, 0], [...arc[0], 0], [...arc[0], PAR], [...K, PAR])
  for (let i = 0; i < arcN; i++) brick.quad([...arc[i], 0], [...arc[i + 1], 0], [...arc[i + 1], HIGH], [...arc[i], HIGH])
  const wallN = (x0: number, x1: number, z0: number, z1: number) => north.panel(brick, N(x1), N(x0), z0, z1, 0)
  wallN(DX1, CX, 0, PAR); wallN(DX0, DX1, 9.2, PAR); wallN(W0, DX0, 0, PAR)

  // roof deck, falling to the south, and the backs of the parapets
  {
    const r = inset(ring, 0.45), h = (y: number) => 17.3 + ((y + 14) / 28) * 2.0
    const q = r.map((c): V3 => [...c, h(c[1])])
    for (let i = 1; i < q.length - 1; i++) roof.tri(q[1], q[(i + 1) % q.length], q[(i + 2) % q.length])
    const top = (i: number) => (i >= 4 ? HIGH : i === 3 ? PAR : i === 2 ? SOUTH : i === 1 ? 18.4 : PAR)
    ring.forEach((a, i) => {
      const j = (i + 1) % ring.length, b = ring[j]
      // each wall's own height; the west wall slopes
      const [za, zb] = i === 0 ? [PAR, 18.4] : i === 1 ? [18.4, 18.4] : i === 2 ? [SOUTH, SOUTH] : i === 3 ? [PAR, PAR] : j === 0 ? [PAR, PAR] : [top(i), top(i)]
      stone.quad([...a, za], [...b, zb], [...r[j], zb], [...r[i], za])
      brick.quad([...r[j], h(r[j][1])], [...r[i], h(r[i][1])], [...r[i], za], [...r[j], zb])
    })
  }
  { // the south part's step, and the raised pair of bays over the entrance side
    const f = wallFace(SE, arc[0]).f
    brick.quad(f.P(eastT(step), SOUTH, -0.45), [...K, SOUTH], [...K, PAR], f.P(eastT(step), PAR, -0.45))
    brick.quad(f.P(0, 18.4, -0.45), [...SE, 18.4], [...SE, SOUTH], f.P(0, SOUTH, -0.45))
    north.box(brick, N(W0 + 3 * BAY), N(W0 + BAY), PAR - 0.02, HIGH - 0.15, -0.5, 0.12, true)
    north.box(stone, N(W0 + 3 * BAY) - 0.06, N(W0 + BAY) + 0.06, HIGH - 0.15, HIGH, -0.56, 0.2, true)
    // the ends of the taller corner, turned back into the roof
    const back = CY + R - 0.7
    block(brick, stone, rect(CX - 0.75, back - 1.6, CX, NY + 0.16), PAR - 1.5, HIGH, 0)
    const e = f.P(east.L, 0), g = f.P(east.L - 0.75, 0)
    block(brick, stone, [[e[0] - 2.2, g[1]], [g[0] + 0.16, g[1]], [e[0] + 0.16, e[1]], [e[0] - 2.2, e[1]]], PAR - 1.5, HIGH, 0)
    brick.quad([CX, back - 1.6, 18], [CX, NY, 18], [CX, NY, HIGH], [CX, back - 1.6, HIGH])
    // inside of the corner's drum
    const inn = arc.map(([x, y]): XY => [CX + (x - CX) * 0.88, CY + (y - CY) * 0.88])
    for (let i = 0; i < arcN; i++) brick.quad([...inn[i + 1], 18], [...inn[i], 18], [...inn[i], HIGH], [...inn[i + 1], HIGH])
  }

  // --- shared pieces -------------------------------------------------------------
  /** A round-headed window under a rough stone arch, divided into `lights`. */
  const arch = (f: Face, t: number, r: number, sill: number, spring: number, lights: number, w = 0.42, blind = false) => {
    const pts = Array.from({ length: seg + 1 }, (_, i) => { const a = Math.PI - (i / seg) * Math.PI; return [Math.cos(a), Math.sin(a)] as XY })
    const ts = pts.map(c => t + r * c[0]), head: Fn = x => spring + Math.sqrt(Math.max(0, r * r - (x - t) ** 2))
    strip(win, f, ts, flat(sill), head, 0.05)
    if (blind) strip(sash, f, ts, flat(spring + 0.05), x => Math.max(spring + 0.05, head(x)), 0.08) // a painted panel fills the head
    // the stone ring: front, crown and underside
    const out = 0.2, q = r + w
    for (let i = 0; i < seg; i++) {
      const [a, b] = [pts[i], pts[i + 1]], P = (c: XY, k: number, o: number) => f.P(t + c[0] * k, spring + c[1] * k, o)
      stone.quad(P(a, r, out), P(b, r, out), P(b, q, out), P(a, q, out))
      stone.quad(P(a, q, out), P(b, q, out), P(b, q, 0), P(a, q, 0))
      stone.quad(P(b, r, out), P(a, r, out), P(a, r, 0), P(b, r, 0))
    }
    for (const s of [-1, 1]) { // the ring stands on stone blocks
      const [a, b] = s < 0 ? [t - q, t - r] : [t + r, t + q]
      box(stone, f, a, b, spring - 0.3, spring, 0, 0.24)
    }
    // mullions and the transom at the springing
    const m = lights === 2 ? [0] : [-r * 0.36, r * 0.36]
    if (detail || r > 1.5) for (const x of m) box(sash, f, t + x - 0.09, t + x + 0.09, sill, head(t + x) - 0.02, 0.05, 0.16)
    if (detail) box(sash, f, t - r + 0.04, t + r - 0.04, spring - 0.45, spring - 0.35, 0.05, 0.12)
    box(stone, f, t - r - 0.1, t + r + 0.1, sill - 0.2, sill, 0, 0.2)
  }
  /** Square-headed windows side by side under rough lintels. */
  const lintelled = (f: Face, t: number, z0: number, z1: number, w: number, at: number[]) => {
    for (const x of at) {
      pane(win, f, t + x - w / 2, t + x + w / 2, z0, z1, 0.05)
      box(stone, f, t + x - w / 2 - 0.12, t + x + w / 2 + 0.12, z1, z1 + 0.38, 0, 0.16)
      if (detail) {
        box(stone, f, t + x - w / 2 - 0.1, t + x + w / 2 + 0.1, z0 - 0.18, z0, 0, 0.18)
        box(sash, f, t + x - w / 2, t + x + w / 2, (z0 + z1) / 2 - 0.04, (z0 + z1) / 2 + 0.04, 0.05, 0.1)
      }
    }
  }
  /** Stepped brick corbels hanging under the parapet between two piers. */
  const corbels = (f: Face, a: number, b: number, z: number) => {
    box(brick, f, a, b, z + 0.45, z + 0.85, 0, 0.2)
    if (!detail) return
    box(brick, f, a, b, z + 1.15, z + 1.35, 0, 0.14)
    pane(sash, f, a, b, z + 0.12, z + 0.45, 0.02) // the shadow between them
    const n = Math.round((b - a) / 0.42)
    for (let i = 0; i < n; i++) { const t = a + ((i + 0.5) * (b - a)) / n; box(brick, f, t - 0.1, t + 0.1, z + 0.1, z + 0.45, 0, 0.16) }
  }
  /** A brick pier from the frieze to the parapet, with its rough stone blocks. */
  const pier = (f: Face, t: number, z0: number, top: number, w = 0.34) => {
    box(brick, f, t - w, t + w, z0, top - 0.12, 0, 0.18)
    f.panel(brick, t + w, t - w, SOUTH - 0.2, top - 0.12, 0) // its back, where it clears the parapet beside it
    for (const z of [6.6, 9.0, 13.2, 15.7]) if (detail || z === 9.0 || z === 13.2) box(stone, f, t - w - 0.02, t + w + 0.02, z, z + 0.42, 0, 0.24)
  }
  /** Paired stone columns on a pedestal, with the carved figure block over them. */
  const column = (f: Face, t: number) => {
    box(stone, f, t - 0.42, t + 0.42, 0, 1.65, 0, 0.5)
    if (detail) {
      box(stone, f, t - 0.48, t + 0.48, 1.5, 1.7, 0, 0.56)
      for (const s of [-1, 1]) {
        const c = f.P(t + s * 0.19, 0, 0.3), q: XY[] = Array.from({ length: 8 }, (_, i) => [c[0] + 0.17 * Math.cos((i * Math.PI) / 4), c[1] + 0.17 * Math.sin((i * Math.PI) / 4)])
        walls(stone, q, 1.7, 3.95)
      }
      box(stone, f, t - 0.38, t + 0.38, 1.7, 4, 0, 0.12)
    } else box(stone, f, t - 0.34, t + 0.34, 1.65, 3.95, 0, 0.42)
    box(stone, f, t - 0.45, t + 0.45, 3.95, 4.35, 0, 0.52)
    box(stone, f, t - 0.38, t + 0.38, 4.35, 5.75, 0, 0.44)
    if (detail) { // a draped figure: body, shoulders, head
      f.prism(stone, [[t - 0.2, 4.5], [t + 0.2, 4.5], [t + 0.28, 5.2], [t - 0.28, 5.2]], 0.44, 0.58)
      f.prism(stone, [[t - 0.13, 5.25], [t + 0.13, 5.25], [t + 0.16, 5.5], [t, 5.66], [t - 0.16, 5.5]], 0.44, 0.62)
    }
  }
  /** White lintel, carved frieze and its cornice over one bay of the ground floor. */
  const frieze = (f: Face, a: number, b: number) => {
    box(stone, f, a, b, Z.band, Z.frieze, 0, 0.2)
    box(ground, f, a, b, Z.frieze, Z.frieze1, 0, 0.22) // in its own shadow, so the carving reads
    box(stone, f, a, b, Z.frieze1, Z.frieze1 + 0.17, 0, 0.42)
    // scrollwork: rosettes with a pair of leaves curling out of each
    const n = Math.max(2, Math.round((b - a) / (detail ? 0.74 : 1.15))), w = (b - a) / n, z = 5.0
    for (let i = 0; i < n; i++) {
      const t = a + (i + 0.5) * w
      if (f instanceof Curve && (Math.abs(t) < 0.6 || Math.abs(t) > HALF - 1.6)) continue // the medallion's and the figures' places
      const k = detail ? 8 : 6, q = detail ? 0.2 : 0.27
      f.prism(stone, Array.from({ length: k }, (_, m): XY => [t + q * Math.cos((m * 2 * Math.PI) / k), z + q * Math.sin((m * 2 * Math.PI) / k)]), 0.22, 0.36)
      if (detail) for (const e of [-1, 1]) {
        const v: XY[] = [[0.17, -0.02], [0.33, -0.3], [0.5, -0.12], [0.3, 0.06]] // under one side, over the other
        f.prism(stone, v.map(([x, y]): XY => [t + e * x, z + e * y])  , 0.22, 0.33)
        const u: XY[] = [[0.14, 0.12], [0.3, 0.1], [0.42, 0.24], [0.22, 0.32]]
        f.prism(stone, u.map(([x, y]): XY => [t + e * x, z + e * y]), 0.22, 0.31)
      }
    }
  }
  /** Shop glass in its brown frame, over a brick sill. */
  const shop = (f: Face, a: number, b: number, foot = 0.85) => {
    pane(sash, f, a, b, 0.85, Z.band, 0.04)
    const w = b - a, m = [0.22, 0.78].map(k => a + w * k), e = 0.09
    for (const [x0, x1] of [[a + e, m[0] - e], [m[0] + e, m[1] - e], [m[1] + e, b - e]]) {
      pane(win, f, x0, x1, 1.0, 3.05, 0.08); pane(win, f, x0, x1, 3.25, Z.band - 0.1, 0.08)
    }
    if (detail) { box(stone, f, a, b, 0.72, 0.85, 0, 0.16); for (const t of m) box(sash, f, t - 0.07, t + 0.07, foot, Z.band, 0.04, 0.2) }
  }
  /** One full bay of the principal fronts, centred on t. */
  const bay = (f: Face, t: number, w: number, ground = true) => {
    const h = w / 2 - 0.42
    if (ground) { shop(f, t - h, t + h); frieze(f, t - w / 2, t + w / 2); arch(f, t, w / 2 - 0.7, Z.two + 0.1, 6.8, w > 3.8 ? 3 : 2, 0.36) }
    lintelled(f, t, Z.three, 12.1, 0.92, [-0.68, 0.68])
    arch(f, t, w / 2 - 0.7, Z.four, 15.95, 2, 0.36, true)
    corbels(f, t - h - 0.08, t + h + 0.08, Z.corbel - 0.2)
  }

  // --- Patton Avenue --------------------------------------------------------------
  for (let i = 0; i < 5; i++) bay(north, N(W0 + (i + 0.5) * BAY), BAY, i < 2 || i > 3)
  for (let i = 0; i <= 5; i++) {
    const x = Math.min(CX - 0.3, Math.max(W0 + 0.36, W0 + i * BAY))
    pier(north, N(x), i === 3 ? 9.2 : 5.55, i === 1 || i === 2 || i === 3 ? HIGH - 0.15 : i === 5 ? HIGH : PAR)
    if (i !== 3) column(north, N(Math.max(x, W0 + 0.58)))
  }
  { // the limestone entrance bay: a deep splayed arch over the doors
    const f = north, c = N(DC), a = N(DX1) + 0.34, b = N(DX0) - 0.34, O = 0.3, TOP = 9.2
    const r1 = 1.95, r0 = 1.35, s1 = 5.0, deep = -0.55
    const pts = Array.from({ length: seg + 1 }, (_, i) => { const q = Math.PI - (i / seg) * Math.PI; return [Math.cos(q), Math.sin(q)] as XY })
    f.panel(stone, a, c - r1, 0, TOP, O); f.panel(stone, c + r1, b, 0, TOP, O)
    for (let i = 0; i < seg; i++) {
      const [p, q] = [pts[i], pts[i + 1]]
      stone.quad(f.P(c + p[0] * r1, s1 + p[1] * r1, O), f.P(c + q[0] * r1, s1 + q[1] * r1, O), f.P(c + q[0] * r1, TOP, O), f.P(c + p[0] * r1, TOP, O))
    }
    const full: XY[] = [[-1, 0], ...pts, [1, 0]], z = (i: number, k: number) => (i === 0 || i === full.length - 1 ? 0 : s1 + full[i][1] * k)
    for (let i = 0; i < full.length - 1; i++) { // the splay
      const p = full[i], q = full[i + 1]
      stone.quad(f.P(c + p[0] * r1, z(i, r1), O), f.P(c + p[0] * r0, z(i, r0), deep), f.P(c + q[0] * r0, z(i + 1, r0), deep), f.P(c + q[0] * r1, z(i + 1, r1), O))
      if (detail || (i > 0 && i < full.length - 2)) { // the rope moulding round it
        const w = 0.2, P = (g: XY, j: number, k: number, o: number) => f.P(c + g[0] * k, j === 0 || j === full.length - 1 ? 1.2 : s1 + g[1] * k, o)
        const m = i === 0 ? 0 : i, n2 = i + 1
        stone.quad(P(p, m, r1, O + 0.12), P(q, n2, r1, O + 0.12), P(q, n2, r1 + w, O + 0.12), P(p, m, r1 + w, O + 0.12))
        stone.quad(P(p, m, r1, O), P(q, n2, r1, O), P(q, n2, r1, O + 0.12), P(p, m, r1, O + 0.12))
        stone.quad(P(p, m, r1 + w, O + 0.12), P(q, n2, r1 + w, O + 0.12), P(q, n2, r1 + w, O), P(p, m, r1 + w, O))
      }
    }
    f.poly(win, [[c - r0, 0], [c + r0, 0], ...[...pts].reverse().map((p): XY => [c + p[0] * r0, s1 + p[1] * r0])], deep)
    f.box(sash, c - r0, c + r0, 0, 2.75, deep, deep + 0.08) // the doors
    if (detail) { f.panel(win, c - 1.0, c - 0.1, 0.6, 2.55, deep + 0.12); f.panel(win, c + 0.1, c + 1.0, 0.6, 2.55, deep + 0.12); f.box(sash, c - r0, c + r0, 5.0, 5.12, deep, deep + 0.1) }
    f.box(sash, c - 1.75, c + 1.75, 2.95, 3.6, deep, 1.3, true) // the flat canopy
    // edges of the slab, and its carved crest
    stone.quad(f.P(a, TOP, O), f.P(b, TOP, O), f.P(b, TOP, 0), f.P(a, TOP, 0))
    stone.quad(f.P(a, 0, 0), f.P(a, 0, O), f.P(a, TOP, O), f.P(a, TOP, 0)); stone.quad(f.P(b, 0, O), f.P(b, 0, 0), f.P(b, TOP, 0), f.P(b, TOP, O))
    f.box(stone, c - 2.7, c + 2.7, 8.4, 8.95, O, O + 0.1)
    if (detail) {
      for (const s of [-1, 1]) {
        f.prism(stone, [[c + s * 1.4 - 0.9, 8.55], [c + s * 1.4, 8.45], [c + s * 1.4 + 0.9, 8.55], [c + s * 1.4, 8.9]], O + 0.1, O + 0.2)
        f.box(stone, c + s * 2.75 - 0.18, c + s * 2.75 + 0.18, 6.4, 8.4, O, O + 0.1)
      }
      f.prism(stone, [[c - 0.3, 8.5], [c + 0.3, 8.5], [c + 0.3, 8.9], [c, 9.05], [c - 0.3, 8.9]], O + 0.1, O + 0.24)
    }
  }

  // --- the rounded corner ------------------------------------------------------------
  {
    const f = corner, h = HALF - 0.42
    shop(f, 0.12 - HALF, HALF - 0.12, 0) // its mullions run down over the sill to the pavement
    frieze(f, -HALF, HALF)
    f.prism(stone, [[-0.32, 4.72], [0, 4.6], [0.32, 4.72], [0.36, 5.2], [0, 5.55], [-0.36, 5.2]], 0.26, 0.5) // the medallion
    for (const s of [-1, 1]) { // a winged figure at each side, reaching in
      const q = (v: XY[]): XY[] => (s < 0 ? v.map(([x, y]): XY => [-x, y]).reverse() : v)
      f.prism(stone, q([[1.55, 4.75], [2.3, 4.35], [2.5, 4.55], [1.95, 5.15], [1.6, 5.2]]), 0.26, 0.46)
      f.prism(stone, q([[1.9, 5.0], [2.55, 4.85], [2.6, 5.35], [2.1, 5.35]]), 0.26, 0.42)
      f.prism(stone, q([[1.45, 5.2], [1.62, 5.12], [1.74, 5.3], [1.62, 5.45], [1.48, 5.42]]), 0.26, 0.5)
    }
    arch(f, 0, 1.95, Z.two, 6.15, 3)
    // three lights side by side on the third floor
    pane(sash, f, -2.12, 2.12, Z.three, 12.3, 0.02)
    for (const t of [-1.42, 0, 1.42]) pane(win, f, t - 0.6, t + 0.6, Z.three, 12.3, 0.05)
    box(stone, f, -2.2, 2.2, 12.3, 12.7, 0, 0.18); box(stone, f, -2.2, 2.2, Z.three - 0.22, Z.three, 0, 0.22)
    arch(f, 0, 1.3, Z.four, 16.0, 2, 0.48, true)
    box(brick, f, -h, h, 8.85, 9.05, 0, 0.14)
    corbels(f, -h, h, Z.corbel)
    box(brick, f, -HALF, HALF, 19.55, 19.8, 0, 0.14)
    box(stone, f, -HALF, HALF, HIGH - 0.02, HIGH + 0.16, -0.5, 0.14)
    for (const [a, b] of steps(f, -HALF, HALF).slice(1).map((t, i, v) => [i ? v[i - 1] : -HALF, t])) f.panel(stone, b, a, HIGH - 0.02, HIGH + 0.16, -0.5)
  }

  // --- Church Street --------------------------------------------------------------------
  {
    const f = east.f, w = step / 2
    for (const i of [0, 1]) bay(f, eastT((i + 0.5) * w), w)
    for (const [i, s] of [0.3, w, step - 0.1].entries()) { column(f, eastT(s)); pier(f, eastT(s), 5.55, i === 0 ? HIGH : PAR) }
    // the plainer southern part: rough stone piers below, paired windows above
    const n = 5, b = (east.L - step) / n
    for (let i = 0; i < n; i++) {
      const t = eastT(step + (i + 0.5) * b), h = b / 2 - 0.3
      pane(sash, f, t - h, t + h, 0.85, 4.0, 0.04)
      for (const q of [-1, 1]) { pane(win, f, t + q * h / 2 - h / 2 + 0.08, t + q * h / 2 + h / 2 - 0.08, 1.0, 2.9, 0.08); pane(win, f, t + q * h / 2 - h / 2 + 0.08, t + q * h / 2 + h / 2 - 0.08, 3.05, 3.9, 0.08) }
      for (const [z0, z1] of [[5.6, 8.0], [9.5, 12.0], [13.9, 16.2]]) lintelled(f, t, z0, z1, 0.85, [-0.62, 0.62])
      corbels(f, t - h, t + h, 17.0)
      if (i < n) pier(f, eastT(step + (i + 1) * b) + (i === n - 1 ? 0.32 : 0), 5.0, SOUTH, 0.26)
      box(stone, f, eastT(step + (i + 1) * b) + (i === n - 1 ? 0 : -0.3), eastT(step + (i + 1) * b) + (i === n - 1 ? 0.6 : 0.3), 0, 4.3, 0, 0.26)
    }
    box(stone, f, 0, eastT(step), 4.75, 5.0, 0, 0.26)
  }

  // --- roof plant and the old chimney, from the lidar -------------------------------------
  block(brick, stone, rect(-3.4, 8.6, -0.6, 11.6), 17, 22.1, 0.12)
  block(roof, roof, rect(-5.4, -12.2, -2.8, -9.6), 17, 20.6, 0.12)
  if (detail) for (const [x, y] of [[5.6, 3.6], [-5, 5], [-6.5, -4]]) block(roof, roof, rect(x - 0.9, y - 0.9, x + 0.9, y + 0.9), 17, 19.9, 0.1)
  return { brick, stone, win, sash, roof, ground }
}

export const ANCHOR: [number, number] = [35.594466, -82.553665]

if (import.meta.main) {
  for (const detail of [false, true]) {
    const k = build(detail)
    const parts = [
      { part: k.brick, material: finish('avl-dr-red-brick', 0xa46356) }, { part: k.stone, material: PALETTE.stone },
      { part: k.win, material: PALETTE.window }, { part: k.sash, material: finish('avl-dr-brown-sash', 0x74524a) }, { part: k.roof, material: PALETTE.roof }, { part: k.ground, material: finish('avl-dr-frieze-ground', 0xbfae97) },
    ]
    settle(parts, SETTLE)
    await save('avl-drhumor-building', 'Drhumor Building', ANCHOR, -13, parts, detail)
  }
}
