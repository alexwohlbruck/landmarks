/**
 * 8 Tallet (8 House), Ørestad, Copenhagen — procedural, CC0-1.0, no textures.
 * Writes the low model and the detail model.
 * bun generators/copenhagen-8-tallet.ts
 *
 * BIG's block of 2010, bent into a figure eight round two courts. A ramped
 * street climbs from the ground past terraced houses to the tenth floor and
 * back, the wings cross over a passage in the middle, and at the south-west
 * corner the roof falls from eleven storeys to a café in two sedum slopes.
 *
 * Map frame: x = east, y = north, z up, metres, bearing 0. Anchor 12.57157,
 * 55.617413, the outline's centroid. The tables are metres east and north of
 * 12.5715, 55.6175, heights over the café square.
 *
 * Evidence
 * - OSM relation/910959 (outline and both courts, 11 levels) and
 *   way/994959866 (the sedum roof): the whole plan.
 * - Published: roof slopes of 30 and 32 degrees, 1,700 m2 of sedum, eleven
 *   storeys at the slope, 476 homes (Dezeen, 20 August 2010; Architectural
 *   Record; archiweb). No height in metres was found.
 * - Photos, all Wikimedia Commons, all EVIDENCE:
 *   - News Oresund, "8Tallet Orestad 20100810 0096F (8367968130)", CC BY 2.0 — from across the water, south: both slopes, stair, balconies.
 *     https://commons.wikimedia.org/wiki/File:8Tallet_Orestad_20100810_0096F_(8367968130).jpg
 *   - Susanne Nilsson, "8-tallet (16288173813)", CC BY-SA 2.0 — the café corner, south-west.
 *     https://commons.wikimedia.org/wiki/File:8-tallet_(16288173813).jpg
 *   - cjreddaway, "8 House (Ørestad)", CC BY 2.0 — from the south-west.
 *     https://commons.wikimedia.org/wiki/File:8_House_(%C3%98restad).jpg
 *   - Orf3us, "Ottetallet (Amager)", CC BY-SA 3.0 — the south front.
 *     https://commons.wikimedia.org/wiki/File:Ottetallet_(Amager).JPG
 *   - Rob Deutscher from Melbourne, Australia, "Ørestad - 8 House", CC BY 2.0 — the north-east corner.
 *     https://commons.wikimedia.org/wiki/File:%C3%98restad_-_8_House.jpg
 *   - cjreddaway, "110914 BIG 8 house 10 (7146248267)", CC BY 2.0 — the north front.
 *     https://commons.wikimedia.org/wiki/File:110914_BIG_8_house_10_(7146248267).jpg
 *   - seier+seier, "Bjarke ingels group, BIG, bighouse, copenhagen 2006-2010 (4309862079)", CC BY 2.0 — from the north-west, unfinished: the west side.
 *     https://commons.wikimedia.org/wiki/File:Bjarke_ingels_group,_BIG,_bighouse,_copenhagen_2006-2010_(4309862079).jpg
 *   - Susanne Nilsson, "8-tallet (16720752420)", CC BY-SA 2.0 — the west stair and terraces.
 *     https://commons.wikimedia.org/wiki/File:8-tallet_(16720752420).jpg
 *   - Mykyta Nikiforov, "8 House", CC BY-SA 2.0 — north court, looking north.
 *     https://commons.wikimedia.org/wiki/File:8_House.jpg
 *   - cjreddaway, "110914 BIG 8 house 03 (7146250515)", CC BY 2.0 — north court, looking south.
 *     https://commons.wikimedia.org/wiki/File:110914_BIG_8_house_03_(7146250515).jpg
 *   - Susanne Nilsson, "8-tallet (16285837964)", CC BY-SA 2.0 — north court from the ground.
 *     https://commons.wikimedia.org/wiki/File:8-tallet_(16285837964).jpg
 *   - Thomas_Scholz, "8-tallet in Ørestaden - panoramio", CC BY-SA 3.0 — south court, the west slope.
 *     https://commons.wikimedia.org/wiki/File:8-tallet_in_%C3%98restaden_-_panoramio.jpg
 *   - Orf3us, "Ørestaden 8-tallet2", CC0 — south court between the slopes.
 *     https://commons.wikimedia.org/wiki/File:%C3%98restaden_8-tallet2.JPG
 *   - cjreddaway, "110914 BIG 8 house 05 (7146249507)", CC BY 2.0 — south court from the crossing.
 *     https://commons.wikimedia.org/wiki/File:110914_BIG_8_house_05_(7146249507).jpg
 *   - Susanne Nilsson, "8-tallet (16285793604)", CC BY-SA 2.0 — the walkway into the south court.
 *     https://commons.wikimedia.org/wiki/File:8-tallet_(16285793604).jpg
 *   - seier+seier, "View. bjarke ingels group, BIG, bighouse or 8-tallet, copenhagen 2006-2010 (4584463086)", CC BY 2.0 — the west street side.
 *     https://commons.wikimedia.org/wiki/File:View._bjarke_ingels_group,_BIG,_bighouse_or_8-tallet,_copenhagen_2006-2010_(4584463086).jpg
 *   - 準建築人手札網站 Forgemind ArchiMedia from Taichung, Taiwan, Taiwan, "BIG - 8 House", CC BY 2.0 — at night: lit stairs, café.
 *     https://commons.wikimedia.org/wiki/File:BIG_-_8_House.jpg
 *
 * Measured, by fitting cameras to the OSM corners in eight of the photos
 * (0-5 px for most points, 13 px at worst): the tops of both slopes (34.6 and
 * 33.5 m), every corner of the roof line, the bands, the glazed base on the
 * north, the café, the stairs' ends. Good to about 1 m.
 *
 * Estimated: the depths of the set-back floors, decks and terraces (from the
 * photos, about 1 m), levels in the courts, the width of the passages, the
 * inner corners of the roof, and most of the vents' places.
 *
 * Simplified: windows, balconies and row houses repeat in regular bays where
 * the real ones shift from flat to flat; the hanging balconies on the south
 * front end in a straight line under the stair, not in stepped boxes. Glass
 * balustrades are posts and rails. The upper street's paving pattern, the
 * plants, the café's parasols, its sign and the offices' names are left out.
 * The low model leaves out recesses, rails, garden walls and vents.
 *
 * In doubt: the court side of the north-west leg and the drive through the
 * east wing are seen in few photos.
 *
 * One building: Parkhuset to the west (way/316954513) stands apart.
 *
 * Ground: the square at the café lies 2.4 m over the lowest ground, the
 * streets on the north and east about 1.2 m over it, so every wall runs down
 * FOOT = 2.4 m below the square. Elevation 0. Terrain and water are the map's.
 *
 * Night: windows and café glow; the stairs up both slopes and the terraces
 * beside them are lit, as in the night photo.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, Wall, face, ship, up } from './copenhagen-rosenborg'

/** Depth of the foot below the café square (see "Ground" above). */
const FOOT = 2.4
/** The outline's centroid, metres east and north of 12.5715, 55.6175, where the tables below are measured from. */
const CX = 4.388, CY = -9.657

type Edge = {
  /** F: a flush two-storey band outside; G: balcony grid with the upper street and set-back penthouses on top. */
  kind: 'F' | 'G' | 'S'
  /** Depths behind the outline of the base, the row houses, the middle floors and the top. */
  base: number; town: number; mid: number; top: number
  /** No deck: glass or houses straight from the ground. */
  noDoors?: boolean; fins?: number; plain?: boolean
  /** Slopes only: the roof edge from the edge's start to its end, and whether it climbs that way. */
  roof?: [XY, XY]; below?: 'grid' | 'flat'
  /** Stacks of angled balconies, by position along the edge. */
  bays?: number[]
  /** Slopes: the stair's height at its foot, when it does not start on the deck. */
  stair?: number
  /** Slopes: the stair's height at its head, when it does not meet the upper street. */
  top1?: number
  /** The deck's level where this edge ends, if not the next edge's. */
  dEnd?: number
  dStart?: number
}
/** Plan, roof, deck (or ground-floor) level, and where the middle floors start. */
type Node = { p: XY; r: number; d: number; g?: number; e: Edge; tp?: XY }
const n = (x: number, y: number, r: number, d: number, e: Edge, g?: number, tp?: XY): Node => ({ p: [x - CX, y - CY], r, d, e, g, tp })
const F = (base: number, town: number, mid: number, top: number, o: Partial<Edge> = {}): Edge => ({ kind: 'F', base, town, mid, top, ...o })
const G = (base: number, town: number, mid: number, top: number, o: Partial<Edge> = {}): Edge => ({ kind: 'G', base, town, mid, top, ...o })
const Sl = (base: number, town: number, mid: number, roof: [XY, XY], o: Partial<Edge> = {}): Edge => ({ kind: 'S', base, town, mid, top: 0, roof, ...o })

const STOREY = 3.1, BAND = 6.6, PATH = 6.3

/** The street side, anticlockwise from the foot of the southern stair to the foot of the western one. */
const OUTER: Node[] = [
  n(-38.3, -116.9, 3.3, 0.1, Sl(2, 2, 0, [[-41, -112.7], [16.4, -103.3]], { below: 'grid' })),
  n(15.8, -109.6, 34.6, 0.1, G(2, 2, 0, 6.2), 6.2),
  n(33.9, -107.2, 34.3, 0.1, F(1, 5, 2.6, 0, { bays: [31, 42, 53, 64, 75, 86] }), 6.2),
  n(46.3, -10.5, 27.5, 5.4, F(1, 5, 2.6, 0)),
  n(26.2, 6.8, 27.2, 5.4, G(0, 6, 2.2, 7.6)),
  n(50, 34, 28.5, 7, F(5.2, 4.4, 2.6, 0, { noDoors: true, bays: [9, 20, 31, 42, 53] }), 11.6),
  n(59.8, 114.8, 29.5, 10.8, F(3, 5, 1.9, 0, { noDoors: true, fins: 3.2 }), 16.7),
  n(36.3, 111.3, 29.8, 10.8, F(3, 5, 1.9, 0, { noDoors: true, fins: 3.2 }), 16.7),
  n(12.2, 107.7, 20.1, 10.8, F(3, 5, 1.9, 0, { noDoors: true, fins: 3.2, dEnd: 10.8 }), 16.7),
  n(-7.6, 104.7, 20.1, 0.1, G(0, 8.5, 5, 10.8), 3.2),
  n(-30.8, 26.2, 24.4, 3.4, G(0, 8.5, 4, 9.5), 7.8),
  n(-5.2, 5.3, 27, 5.4, F(0, 7.2, 4.6, 3.5, { bays: [14, 30, 46] })),
  n(-43.1, -41.6, 31.4, 2.6, F(0, 7.2, 4.6, 3.5)),
  n(-50.2, -49.9, 33.4, 2.1, F(0, 7.4, 5.2, 3.5), undefined, [-47, -47.5]),
  n(-54.2, -54.6, 28.4, 1.9, F(0, 7.8, 6.6, 5), undefined, [-48.6, -55]),
  n(-56, -60.6, 23.8, 1.7, Sl(0, 2.4, 2.4, [[-50, -61.8], [-56.6, -92.4]], { below: 'flat', top1: 21.6 })),
  n(-64.5, -89, 3.3, 0.1, F(0, 0, 0, 0)),
]
/** The north court, clockwise. */
const NORTH: Node[] = [
  n(9.4, 83.5, 20.2, 10.8, Sl(0, 3.4, 3.4, [[11, 92.9], [34.5, 95.6]], { below: 'flat', fins: 3, stair: 10.8 })),
  n(35.3, 86.6, 29.8, 10.8, G(0, 6.5, 3.4, 9), undefined, [44.2, 96.7]),
  n(30.6, 45.6, 28.2, 7, F(0, 7, 4.4, 3.2)),
  n(10.2, 21.2, 26.8, 5.2, F(3, 2.4, 1.2, 0, { noDoors: true, plain: true, dStart: 4.4 })),
  n(-5.1, 34.1, 24.6, 1.8, F(3, 2.6, 1.4, 0, { noDoors: true, bays: [14, 26, 38], dEnd: 1.6 }), 8.2),
]
/** The south court, clockwise; the first two edges belong to the sloping wings. */
const SOUTH: Node[] = [
  n(-43.6, -100.4, 3.3, -0.5, F(1.4, 1.4, 0.9, 0), 5.4),
  n(-39.3, -70, 22.6, -0.5, Sl(0, 6.5, 0.8, [[-39.3, -70], [-36.8, -52.8]], { below: 'grid', stair: 18.5 }), 5.4),
  n(-24.4, -52.8, 33.6, 1.6, G(0, 6.5, 0.8, 9.6)),
  n(12.1, -10.3, 27, 5.2, G(0, 6.5, 2.6, 8.5)),
  n(23.4, -19.9, 27.8, 5.2, G(0, 7, 4, 9.6)),
  n(15.1, -91.7, 34.3, -1.1, F(2.2, 2.2, 1, 0), 5.4),
  n(13.6, -91.92, 34.3, -1.1, F(2.2, 2.2, 1, 0), 5.4),
]

/** Clip a convex polygon to f(p) >= 0. */
function clip(pts: XY[], f: (p: XY) => number): XY[] {
  const out: XY[] = []
  pts.forEach((a, i) => {
    const b = pts[(i + 1) % pts.length], fa = f(a), fb = f(b)
    if (fa >= 0) out.push(a)
    if (fa * fb < 0) { const t = fa / (fa - fb); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]) }
  })
  return out
}
const area = (p: XY[]) => Math.abs(p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0)) / 2
const rect = (u0: number, u1: number, z0: number, z1: number): XY[] => [[u0, z0], [u1, z0], [u1, z1], [u0, z1]]
const mixP = (a: XY, b: XY, t: number): XY => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
type Line = (u: number) => number
type Layer = 'base' | 'town' | 'mid' | 'top'

function build(detail: boolean) {
  const alu = new Part(), win = new Part(), sedum = new Part(), pave = new Part(), wood = new Part(), dark = new Part()

  /** The stairs lit at night: foot, head, and the direction into the slope. */
  const lit: { a: V3; b: V3; n: XY }[] = []
  /** One boundary of the building, with its walls worked out at every depth. */
  class Ring {
    N: number
    constructor(public v: Node[], public closed: boolean) { this.N = v.length }
    get edges() { return this.closed ? this.N : this.N - 1 }
    wall(i: number) { return new Wall(this.v[i].p, this.v[(i + 1) % this.N].p) }
    /** Where depth k of the edges on both sides of vertex i meet. */
    corner(i: number, k: Layer): XY {
      const j = (i + this.N) % this.N, P = this.v[j].p
      const prev = this.closed || j > 0 ? (j + this.N - 1) % this.N : -1, next = this.closed || j < this.N - 1 ? j : -1
      if (k === 'top') {
        const q = this.v[j].tp; if (q) return [q[0] - CX, q[1] - CY]
        // Penthouses end where the sloping roof begins.
        if (prev >= 0 && this.v[prev].e.kind === 'S' && next >= 0 && this.v[next].e.kind === 'G') { const q = this.v[prev].e.roof![1]; return [q[0] - CX, q[1] - CY] }
        if (next >= 0 && this.v[next].e.kind === 'S' && prev >= 0 && this.v[prev].r > 22) { const q = this.v[next].e.roof![0]; return [q[0] - CX, q[1] - CY] }
      }
      const w0 = this.wall(prev < 0 ? next : prev), w1 = this.wall(next < 0 ? prev : next)
      const d0 = this.v[prev < 0 ? next : prev].e[k], d1 = this.v[next < 0 ? prev : next].e[k]
      const det = w0.n[0] * w1.n[1] - w0.n[1] * w1.n[0]
      if (Math.abs(det) < 0.06) return [P[0] - w1.n[0] * d1, P[1] - w1.n[1] * d1]
      return [P[0] + (-d0 * w1.n[1] + d1 * w0.n[1]) / det, P[1] + (-d1 * w0.n[0] + d0 * w1.n[0]) / det]
    }
    /** The wall of edge i at depth k. */
    at(i: number, k: Layer) {
      if (i === 8 && this.v === OUTER && k !== 'top') {
        // The north front stops at the balconies of the side street.
        const w = this.wall(i), a = this.corner(i, k), m = this.wall(i + 1), d = this.v[i + 1].e.mid, q = m.at(0, 0, -d)
        const den = w.t[0] * m.n[0] + w.t[1] * m.n[1], s = ((q[0] - a[0]) * m.n[0] + (q[1] - a[1]) * m.n[1]) / den
        return new Wall(a, [a[0] + w.t[0] * s, a[1] + w.t[1] * s])
      }
      return new Wall(this.corner(i, k), this.corner(i + 1, k))
    }
    val(i: number, f: (n: Node) => number, w: Wall): Line {
      const e = this.v[i].e, a = e.dStart === undefined ? f(this.v[i]) : f({ ...this.v[i], d: e.dStart }), b = e.dEnd === undefined ? f(this.v[(i + 1) % this.N]) : f({ ...this.v[(i + 1) % this.N], d: e.dEnd, g: e.dEnd + 5.9 })
      return (u) => a + ((b - a) * u) / w.L
    }
  }
  const strip = (p: Part, a: Wall, za: Line, b: Wall, zb: Line, dir: 1 | -1, n = 1) => {
    for (let i = 0; i < n; i++) {
      const [s, t] = [i / n, (i + 1) / n]
      face(p, [a.at(a.L * s, za(a.L * s)), a.at(a.L * t, za(a.L * t)), b.at(b.L * t, zb(b.L * t)), b.at(b.L * s, zb(b.L * s))], [0, 0, dir])
    }
  }
  /** A window: slate glass, and in the detail model its timber-framed side light. */
  const pane = (w: Wall, poly: XY[], d = 0.05, bar = 0.3) => {
    if (poly.length < 3 || area(poly) < 0.5) return
    w.poly(win, poly, d)
    if (!detail || !bar) return
    const us = poly.map((q) => q[0]), a = Math.min(...us), b = Math.max(...us), u = a + (b - a) * bar
    const m = clip(clip(poly, (q) => q[0] - (u - 0.07)), (q) => u + 0.07 - q[0])
    if (m.length > 2) w.poly(bar > 0.99 ? alu : dark, m, d + 0.03)
  }
  const bar = (p: Part, w: Wall, u0: number, u1: number, z0: number, z1: number, d0: number, d1: number, top = true) => {
    w.rect(p, u0, u1, z0, z1, d1)
    if (top) face(p, [w.at(u0, z1, d0), w.at(u1, z1, d0), w.at(u1, z1, d1), w.at(u0, z1, d1)], [0, 0, 1])
    face(p, [w.at(u0, z0, d0), w.at(u0, z1, d0), w.at(u0, z1, d1), w.at(u0, z0, d1)], [-w.t[0], -w.t[1], 0])
    face(p, [w.at(u1, z0, d0), w.at(u1, z1, d0), w.at(u1, z1, d1), w.at(u1, z0, d1)], [w.t[0], w.t[1], 0])
  }
  /** A glass balustrade: its posts and handrail (the glass is left out). */
  const rail = (w: Wall, z: Line, d = 0, u0 = 0, u1 = w.L) => {
    if (!detail) return
    const k = Math.max(1, Math.round((u1 - u0) / 3.2))
    for (let i = 0; i <= k; i++) {
      const u = Math.min(u1 - 0.07, Math.max(u0 + 0.07, u0 + ((u1 - u0) * i) / k))
      for (const s of [0.05, -0.05]) face(alu, [w.at(u - 0.07, z(u), d + s), w.at(u + 0.07, z(u), d + s), w.at(u + 0.07, z(u) + 1.1, d + s), w.at(u - 0.07, z(u) + 1.1, d + s)], [w.n[0] * s, w.n[1] * s, 0])
    }
    const q = (dz: number, s: number): V3[] => [w.at(u0, z(u0) + dz, d + s), w.at(u1, z(u1) + dz, d + s)]
    const [a, b] = q(1, 0.06), [c, e] = q(1.16, 0.06), [f, g] = q(1.16, -0.06), [h, j] = q(1, -0.06)
    face(alu, [a, b, e, c], w.out); face(alu, [c, e, g, f], [0, 0, 1]); face(alu, [f, g, j, h], [-w.n[0], -w.n[1], 0])
  }

  /** Recessed balconies in a white frame, one bay: `lo` its bottom, `hi` the line it is cut to. */
  function grid(w: Wall, u0: number, u1: number, lo: number, hi: Line, h: number, solidTo?: Line) {
    const cut = (r: XY[], k = 0) => clip(r, (q) => hi(q[0]) - k - q[1])
    const zmax = Math.max(hi(u0), hi(u1)), P = 0.3, FA = detail ? 0.5 : 0.8
    if (!detail) {
      w.poly(alu, cut(rect(u0, u1, lo, zmax)))
    } else {
      w.poly(alu, cut(rect(u0, u0 + P, lo, zmax))); w.poly(alu, cut(rect(u1 - P, u1, lo, zmax)))
    }
    for (let z = lo, k = 0; z < zmax - 0.05; z += h, k++) {
      const c0 = u0 + P, c1 = u1 - P
      const o = cut(rect(c0, c1, z + FA, z + h), FA)
      const open = o.length > 2 && area(o) > 1.1
      if (!detail) { if (open) w.poly(win, o, 0.05); continue }
      const f = cut(rect(c0, c1, z, z + FA)); if (f.length > 2) w.poly(alu, f)
      const cell = cut(rect(c0, c1, z + FA, z + h))
      if (!open) { if (cell.length > 2) w.poly(alu, cell); continue }
      const over = clip(cell, (q) => q[1] - (hi(q[0]) - FA)); if (over.length > 2) w.poly(alu, over)
      // The recess, its glazing, and the dividing wall that alternate flats have.
      const D = -1.7
      o.forEach((a, i) => {
        const b = o[(i + 1) % o.length], m: V3 = w.at((o.reduce((s, q) => s + q[0], 0)) / o.length, (o.reduce((s, q) => s + q[1], 0)) / o.length)
        const A = w.at(a[0], a[1]), B = w.at(b[0], b[1])
        face(alu, [A, B, w.at(b[0], b[1], D), w.at(a[0], a[1], D)], [m[0] - (A[0] + B[0]) / 2, m[1] - (A[1] + B[1]) / 2, m[2] - (A[2] + B[2]) / 2])
      })
      const side = (k + Math.round(u0 / 5)) % 3 === 0 ? 0.3 : 0
      w.poly(alu, o, D)
      pane(w, clip(o, (q) => q[0] - (c0 + (c1 - c0) * side)), D + 0.05, 0.5)
      const xs = o.map((q) => q[0]), a = Math.min(...xs), b = Math.max(...xs)
      w.rect(alu, a, b, z + FA + 0.55, z + FA + 0.65, -0.08) // handrail
    }
    void solidTo
  }

  /** The row houses under the overhang: big windows, a timber door each, and garden walls on the deck. */
  function town(w: Wall, bot: Line, topOf: (u: number) => number, doors: boolean) {
    const k = Math.max(1, Math.round(w.L / (!detail ? 10 : doors ? 5.3 : 4.8))), p = w.L / k
    for (let j = 0; j < k; j++) {
      const a = p * j, b = p * (j + 1), c = (a + b) / 2, t = Math.max(topOf(a + 0.1), topOf(c), topOf(b - 0.1)), z = bot(c)
      if (t - Math.min(bot(a), bot(b)) < 0.2) continue
      w.poly(alu, [[a, bot(a)], [b, bot(b)], [b, t], [a, t]])
      if (t - z < 2.6 || p < 3) continue
      const h = Math.min(2.5, t - z - 0.4)
      pane(w, rect(a + 0.5, a + 2.7, z + 0.15, z + h), 0.05, 0.65)
      if (doors) w.rect(wood, a + 2.8, a + 3.8, z + 0.1, z + h, 0.05)
      else if (detail) pane(w, rect(a + 2.9, a + 4.4, z + 0.15, z + h), 0.05, 0)
      if (t - z > 4.8) pane(w, rect(a + (j % 2 ? 0.4 : 1.3), a + (j % 2 ? 3.6 : 4.5), z + 3, t - 0.45), 0.05, 0.3)
    }
  }
  /** Low walls between the front gardens, falling away from the houses. */
  function gardens(w: Wall, bot: Line, len: number, h = 1.5, pitch = 5.3) {
    if (!detail || len < 1.2) return
    const k = Math.max(1, Math.round(w.L / pitch)), p = w.L / k
    for (let j = 1; j < k; j++) {
      const u = p * j, z = bot(u), T = 0.14
      const pr: [number, number][] = [[0, z], [len, z], [len, z + h * 0.55], [0, z + h]]
      for (const s of [T, -T]) face(alu, pr.map(([d, q]) => w.at(u + s, q, d)), [w.t[0] * s, w.t[1] * s, 0])
      face(alu, [w.at(u - T, z + h, 0), w.at(u + T, z + h, 0), w.at(u + T, z + h * 0.55, len), w.at(u - T, z + h * 0.55, len)], [0, 0, 1])
      face(alu, [w.at(u - T, z, len), w.at(u + T, z, len), w.at(u + T, z + h * 0.55, len), w.at(u - T, z + h * 0.55, len)], w.out)
      // The planting bed at the garden's front corner.
      const q: XY[] = [[u + T, len - 0.9], [u + 2.2, len - 0.5], [u + 2.2, len], [u + T, len]]
      face(sedum, q.map(([a, d]) => w.at(a, z + h * 0.5, d)), [0, 0, 1])
      face(alu, [w.at(u + T, z, len), w.at(u + 2.2, z, len), w.at(u + 2.2, z + h * 0.5, len), w.at(u + T, z + h * 0.5, len)], w.out)
      face(alu, [w.at(u + 2.2, z, len), w.at(u + 2.2, z, len - 0.5), w.at(u + 2.2, z + h * 0.5, len - 0.5), w.at(u + 2.2, z + h * 0.5, len)], [w.t[0], w.t[1], 0])
      face(alu, [w.at(u + T, z, len - 0.9), w.at(u + 2.2, z, len - 0.5), w.at(u + 2.2, z + h * 0.5, len - 0.5), w.at(u + T, z + h * 0.5, len - 0.9)], [-w.n[0], -w.n[1], 0])
    }
  }

  /** The glazed ground floors with their steel fins, under the deck. */
  function base(R: Ring, i: number, w: Wall, zd: Line) {
    const e = R.v[i].e
    let u0 = 0, u1 = w.L
    for (const [ring, k, from] of GAPS) if (ring === R.v && k === i) { if (from) u0 = 6; else u1 = w.L - 6 }
    if (Math.max(zd(u0), zd(u1)) < -1.2) return
    const doorless = e.plain
    if (u0) w.poly(alu, [[0, 4.9], [u0, 4.9], [u0, zd(u0)], [0, zd(0)]]); if (u1 < w.L) w.poly(alu, [[u1, 4.9], [w.L, 4.9], [w.L, zd(w.L)], [u1, zd(u1)]])
    w.poly(win, [[u0, -FOOT], [u1, -FOOT], [u1, zd(u1)], [u0, zd(u0)]])
    w.poly(alu, [[u0, zd(u0) - 0.45], [u1, zd(u1) - 0.45], [u1, zd(u1)], [u0, zd(u0)]], 0.06)
    const L = u1 - u0, pitch = e.fins ?? 2.4, k = Math.max(1, Math.round(L / (detail ? pitch : 14)))
    const post = !doorless && !e.fins && !e.noDoors && detail ? 1.1 : 0
    for (let j = 0; j <= k; j++) {
      const u = u0 + (L * j) / k, t = zd(u), hw = detail ? (e.fins ? 0.08 : 0.11) : 0.26
      const a = Math.max(u0, u - hw), b = Math.min(u1, u + hw)
      if (t < -0.6) continue
      if (detail) bar(e.fins ? alu : pave, w, a, b, -FOOT, t + post, 0, e.fins ? 0.16 : 0.45, post > 0)
      else w.rect(e.fins ? alu : pave, a, b, -FOOT, t, 0.11)
    }
    for (let z = 2.3; (detail || e.fins) && z < Math.max(zd(u0), zd(u1)) - 1; z += 3.9) {
      const q = clip(rect(u0, u1, z, z + (e.fins ? 0.6 : 0.22)), (p) => zd(p[0]) - 0.45 - p[1])
      if (q.length > 2) w.poly(e.fins ? dark : alu, q, 0.04)
    }
  }

  /** Undersides of the middle floors at each edge's start and end, to close the corners with. */
  const under = new Map<string, [number, number]>()
  /** Undersides of the flush bands at each edge's start and end, likewise. */
  const bandAt = new Map<string, [number, number]>()
  const key = (R: Ring, i: number) => `${[RO, RN, RS].indexOf(R)}/${i}`
  const both = (p: Part, a: XY, b: XY, z0: number, z1: number) => {
    if (!detail && z1 - z0 < 0.8) return
    if (z1 - z0 < 0.03 || Math.hypot(b[0] - a[0], b[1] - a[1]) < 0.03) return
    const q: V3[] = [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]], n: V3 = [b[1] - a[1], a[0] - b[0], 0]
    face(p, q, n); face(p, q, [-n[0], -n[1], 0])
  }
  /** The end of whichever of two neighbours comes down lower, facing the other. */
  const end = (R: Ring, j: number, i: number, a: XY, b: XY, za: number, zb: number, least?: number) => {
    const [z0, z1] = [Math.min(za, zb), Math.max(za, zb)], t = za > zb ? R.wall(i).t.map((v) => -v) : R.wall(j).t
    if (z1 - z0 < (least ?? (detail ? 0.03 : 0.8)) || Math.hypot(b[0] - a[0], b[1] - a[1]) < 0.03) return
    face(alu, [[...a, z0], [...b, z0], [...b, z1], [...a, z1]], [t[0], t[1], 0])
  }
  /** Close the returns where two edges with different depths or levels meet. */
  function close(R: Ring, i: number) {
    const j = (i + R.N - 1) % R.N, a = R.v[j], b = R.v[i], c = (k: Layer) => R.corner(i, k), ua = under.get(key(R, j)), ub = under.get(key(R, i))
    if (ua && ub) end(R, j, i, c('mid'), c('town'), ua[1], ub[0])
    const da = a.e.dEnd ?? b.d, db = b.e.dStart ?? b.d
    if (R !== RO || i !== 9) both(alu, c('base'), c('town'), Math.min(da, db) - 0.5, Math.max(da, db)); else both(alu, c('base'), c('town'), -FOOT, b.d)
    // The end of a band where the next edge's band, street or stair leaves it open.
    const low = (e: Edge, z?: number) => (e.kind === 'F' ? z : e.kind === 'G' ? b.r - PATH : b.r), za = low(a.e, bandAt.get(key(R, j))?.[1]), zb = low(b.e, bandAt.get(key(R, i))?.[0])
    if (za !== undefined && zb !== undefined && (a.e.kind === 'F' || b.e.kind === 'F')) if (R === RO && i === 15) both(alu, c('mid'), c('top'), za, zb) /* a free-standing screen at the stair's head */; else end(R, j, i, c('mid'), c('top'), za, zb, detail ? 0.03 : 0.25)
    if (a.e.kind === 'S' || b.e.kind === 'S' || (a.e.base === a.e.town) !== (b.e.base === b.e.town)) both(alu, c('base'), c('town'), -FOOT, b.d)
  }

  // ------------------------------------------------------------ one edge
  function edge(R: Ring, i: number) {
    const e = R.v[i].e, B = R.at(i, 'base'), T = R.at(i, 'town'), M = R.at(i, 'mid')
    const dOf = (n: Node) => n.d, gOf = (n: Node) => n.g ?? n.d + 5.9
    const zdB = R.val(i, dOf, B), zdT = R.val(i, dOf, T)
    if (e.base !== e.town) {
      base(R, i, B, zdB)
      if (e.town > e.base) strip(pave, B, zdB, T, zdT, 1, 2); else strip(alu, B, zdB, T, zdT, -1)
      // Its underside shows only in the passages.
      if (e.town > e.base && (detail || GAPS.some(([ring, k]) => ring === R.v && k === i))) strip(dark, B, (u) => zdB(u) - 0.5, T, (u) => zdT(u) - 0.5, -1)
    } else if (!e.roof || e.below === 'grid') T.poly(alu, [[0, -FOOT], [T.L, -FOOT], [T.L, zdT(T.L)], [0, zdT(0)]])
    const doors = !e.noDoors
    if (e.kind === 'S') { slope(R, i); return }

    const A = R.at(i, 'top'), zr = R.val(i, (n) => n.r, A)
    const zgM = R.val(i, gOf, M)
    if (e.kind === 'G') {
      // ---------------------------------------------- grid, street, penthouses
      const zpM = R.val(i, (n) => n.r - PATH, M), zpA = R.val(i, (n) => n.r - PATH, A)
      const k = Math.max(1, Math.round(M.L / (detail ? 7.4 : 12))), p = M.L / k
      const lo = (j: number) => zgM(p * (j + 0.5))
      under.set(key(R, i), [lo(0), lo(k - 1)])
      let prev = NaN
      for (let j = 0; j < k; j++) {
        const a = p * j, b = p * (j + 1), z = lo(j), top = zpM((a + b) / 2)
        const rows = Math.max(1, Math.round((top - 0.8 - z) / STOREY)), h = (top - 0.8 - z) / rows
        const E = detail ? 1.3 : 0, a1 = j ? a : a + E, b1 = j < k - 1 ? b : b - E
        if (E && !j) M.poly(alu, [[a, z], [a1, z], [a1, zpM(a1)], [a, zpM(a)]])
        if (E && j === k - 1) M.poly(alu, [[b1, z], [b, z], [b, zpM(b)], [b1, zpM(b1)]])
        const split = j % 3 === 1 && detail && j < k - 1
        if (split) { grid(M, a, (a + b) / 2, z, zpM, h); grid(M, (a + b) / 2, b, z, zpM, h) } else grid(M, a1, b1, z, zpM, h)
        const ta = T.L * (j / k), tb = T.L * ((j + 1) / k)
        face(dark, [M.at(a, z), M.at(b, z), T.at(tb, z), T.at(ta, z)], [0, 0, -1])
        if (j && Math.abs(z - prev) > 0.01) face(alu, [M.at(a, prev), M.at(a, z), T.at(ta, z), T.at(ta, prev)], z < prev ? [-M.t[0], -M.t[1], 0] : [M.t[0], M.t[1], 0])
        prev = z
      }
      town(T, zdT, (u) => lo(Math.min(k - 1, Math.floor((u / T.L) * k))), doors)
      gardens(T, zdT, Math.min(3.4, (e.town - e.base) * 0.55))
      strip(pave, M, zpM, A, zpA, 1, 2)
      rail(M, zpM, -0.15)
      A.poly(alu, [[0, zpA(0)], [A.L, zpA(A.L)], [A.L, zr(A.L)], [0, zr(0)]])
      const q = Math.max(1, Math.round(A.L / (detail ? 5.3 : 8.5))), s = A.L / q
      for (let j = 0; j < q; j++) {
        const u = s * j, z = zpA(u + s / 2), wide = j % 2 === 0
        if (s < 3.2) continue
        pane(A, [[u + 0.6, z + 2.6], [u + (wide ? 4.2 : 2.4), z + 2.6], [u + (wide ? 4.2 : 2.4), zr(u + 2.4) - 0.8], [u + 0.6, zr(u + 0.6) - 0.8]], 0.05, wide ? 0.5 : 0)
        if (detail) pane(A, rect(u + 0.6, u + 2.4, z + 0.1, z + 2.3), 0.05, 0)
        if (detail) A.rect(wood, u + 2.6, u + 3.7, z + 0.1, z + 2.3, 0.05)
      }
      gardens(A, zpA, Math.min(3, (e.top - e.mid) * 0.5))
      return
    }
    // ------------------------------------------------ flush band over set-back floors
    const slopeE = Math.abs(zr(A.L) - zr(0)) / A.L > 0.2
    const k = Math.max(1, Math.round(A.L / (!detail ? (slopeE ? 5.8 : 7.8) : slopeE ? 4.9 : 4.2)))
    const at = (w: Wall, s: number) => (w.L * s) / k
    type Bay = { bz: number; gz: number; m: boolean; low: boolean }
    const bays: Bay[] = Array.from({ length: k }, (_, j) => {
      const uc = at(A, j + 0.5), zd = zdT(at(T, j + 0.5)), g = zgM(at(M, j + 0.5))
      let bz = zr(uc) - (slopeE ? 8.2 : BAND)
      if (bz < zd + 2.7) bz = zd + (bz < zd + 1 ? 0 : 2.7)
      const m = bz > g + 1.5
      return { bz, gz: m ? g : bz, m, low: bz <= zd }
    })
    under.set(key(R, i), [bays[0].gz, bays[k - 1].gz])
    bandAt.set(key(R, i), [slopeE || bays[0].low ? bays[0].bz : zr(0) - BAND, slopeE || bays[k - 1].low ? bays[k - 1].bz : zr(A.L) - BAND])
    const depth = (j: number, z: number) => (bays[j].m && z > bays[j].gz - 1e-6 ? M : T)
    bays.forEach((b, j) => {
      const a0 = at(A, j), a1 = at(A, j + 1), bot = (s: number) => (b.low ? Math.min(b.bz, zdT(at(T, s))) : slopeE ? b.bz : zr(at(A, s)) - BAND)
      A.poly(alu, [[a0, bot(j)], [a1, bot(j + 1)], [a1, zr(a1)], [a0, zr(a0)]])
      if (b.low) A.poly(alu, [[a0, -FOOT], [a1, -FOOT], [a1, bot(j + 1)], [a0, bot(j)]])
      const W = depth(j, b.bz), soff = (o: Wall, w: Wall, z: number, y = z) => face(dark, [o.at(at(o, j), z), o.at(at(o, j + 1), y), w.at(at(w, j + 1), y), w.at(at(w, j), z)], [0, 0, -1])
      if (!b.low) soff(A, W, bot(j), bot(j + 1))
      // Beside the western stair the floors below stand out past the band.
      if (R === RO && i === 14) face(pave, [A.at(a0, b.bz), A.at(a1, b.bz), W.at(at(W, j + 1), b.bz), W.at(at(W, j), b.bz)], [0, 0, 1])
      if (b.m) {
        M.poly(alu, [[at(M, j), b.gz], [at(M, j + 1), b.gz], [at(M, j + 1), bot(j + 1)], [at(M, j), bot(j)]])
        soff(M, T, b.gz)
      }
      if (j) {
        const c = bays[j - 1], step = (o: Wall, w: Wall, z0: number, z1: number) => {
          if (Math.abs(z1 - z0) < 0.01) return
          face(alu, [o.at(at(o, j), z0), o.at(at(o, j), z1), w.at(at(w, j), z1), w.at(at(w, j), z0)], z1 < z0 ? [-o.t[0], -o.t[1], 0] : [o.t[0], o.t[1], 0])
        }
        if (slopeE) step(A, T, c.bz, b.bz); if (b.m || c.m) step(M, T, c.gz, b.gz)
      }
      // Windows: two staggered rows in the band, the upper one cut to the slope.
      const s = a1 - a0
      if (s > 3) {
        const top = (x: number) => zr(x) - 0.75, lo = b.low ? Math.max(b.bz, zdT(at(T, j + 0.5))) : b.bz
        const down = zr(a1) < zr(a0), ua = down || !slopeE ? a0 + 0.55 : a0 + s - 3.5, ub = down || !slopeE ? a0 + s - (slopeE ? 3.35 : 3.1) : a0 + 0.4
        const mid = Math.min(top(a0 + s / 2) - (slopeE ? 4.4 : 2.4), top(a0 + s / 2) - 2.2)
        const WW = slopeE || !detail ? 2.95 : 2.6
        const pu: XY[] = clip([[ua, Math.max(mid, lo + 0.4)], [ua + WW, Math.max(mid, lo + 0.4)], [ua + WW, top(ua + WW)], [ua, top(ua)]], (q) => q[1] - lo - 0.3)
        pane(A, pu)
        if (detail && slopeE && area(pu) > 8) A.rect(dark, ua, ua + 2.95, mid + 2.2, mid + 2.34, 0.08)
        const m1 = Math.max(mid, lo + 0.4) - (slopeE ? 0.35 : 0.45), m0 = Math.max(lo + 0.45, m1 - 2.3)
        if (m1 - m0 > 1.2) pane(A, rect(ub, ub + WW, m0, m1), 0.05, 0.7)
      }
    })
    // Middle floors: strips of windows shifting from floor to floor.
    if (bays.some((b) => b.m)) {
      const kk = Math.max(1, Math.round(M.L / (detail ? 7.6 : 11.5))), p = M.L / kk
      for (let j = 0; j < kk; j++) {
        const uc = p * (j + 0.5), js = [0.12, 0.5, 0.88].map((f) => bays[Math.min(k - 1, Math.max(0, Math.floor(((p * (j + f)) / M.L) * k)))])
        if (!js[1].m) continue
        const g = Math.max(...js.map((b) => b.gz)), t = js[1].bz, rows = Math.max(1, Math.round((t - js[1].gz) / STOREY)), h = (t - js[1].gz) / rows
        for (let r = 0; r < rows; r++) {
          const z0 = js[1].gz + h * r + 0.55, z1 = z0 + 2, off = r % 2 ? 0.7 : -0.7
          const L = Math.min(5.6, p - 2), x0 = uc - L / 2 + off, x1 = x0 + L
          if (z0 < g + 0.2) continue
          const free = (a: number, b: number) => [a, (a + b) / 2, b].every((u) => { const c = bays[Math.min(k - 1, Math.max(0, Math.floor((u / M.L) * k)))]; return c.m && c.bz > z1 + 0.2 })
          if (free(x0, x1)) pane(M, rect(x0, x1, z0, z1), 0.05, 0.5)
          else for (const [a, b] of [[x0, uc - 0.2], [uc + 0.2, x1]]) if (free(a, b)) pane(M, rect(a, b, z0, z1), 0.05, 0)
        }
      }
    }
    town(T, zdT, (u) => bays[Math.min(k - 1, Math.max(0, Math.floor((u / T.L) * k)))].gz, doors)
    if (e.town > e.base) gardens(T, zdT, Math.min(3.4, (e.town - e.base) * 0.6))
    // Stacks of angled balconies.
    for (const u of e.bays ?? []) {
      const j = bays[Math.min(k - 1, Math.floor((u / M.L) * k))]
      if (!j.m) continue
      const rows = Math.max(1, Math.round((j.bz - j.gz) / STOREY)), h = (j.bz - j.gz) / rows
      for (let r = 0; r < rows; r++) {
        const z = j.gz + h * r, s = r % 2 ? 1 : -1, q: XY[] = [[u - 2.4, 0], [u + 2.4, 0], [u + 2.4, s > 0 ? 2.2 : 1.1], [u - 2.4, s > 0 ? 1.1 : 2.2]]
        const pt = ([a, d]: XY, zz: number) => M.at(a, zz, d)
        for (const [zz, dir, pr] of (detail ? [[z, -1, dark], [z + 0.28, 1, pave]] : [[z, -1, dark], [z + 1.05, 1, pave]]) as [number, number, Part][]) face(pr, q.map((x) => pt(x, zz)), [0, 0, dir])
        for (const [a, b, o] of [[1, 2, [M.t[0], M.t[1], 0]], [2, 3, M.out], [3, 0, [-M.t[0], -M.t[1], 0]]] as [number, number, V3][]) face(alu, [pt(q[a], z), pt(q[b], z), pt(q[b], z + 1.05), pt(q[a], z + 1.05)], o)
        if (!detail) continue
        face(alu, [pt(q[2], z), pt(q[3], z), pt(q[3], z + 1.05), pt(q[2], z + 1.05)], [-M.n[0], -M.n[1], 0])
        // A solid screen on the deeper side of each balcony.
        const [c, o] = s > 0 ? [1, 1] : [0, -1], f = s > 0 ? q[2] : q[3]
        const panel = [pt(q[c], z), pt(f, z), pt(f, z + h - 0.1), pt(q[c], z + h - 0.1)]
        face(alu, panel, [M.t[0] * o, M.t[1] * o, 0]); face(alu, panel, [-M.t[0] * o, -M.t[1] * o, 0])
      }
    }
  }

  // ------------------------------------------------------------ a slope with its stair and gardens
  /** Where the southern stair's solid foot ends and the open quay under it begins. */
  let quayFrom = 0
  function slope(R: Ring, i: number) {
    const e = R.v[i].e, a = R.v[i], b = R.v[(i + 1) % R.N], M = R.at(i, 'mid'), T = R.at(i, 'town')
    const rise = b.r > a.r, roof = e.roof!.map(([x, y]) => [x - CX, y - CY] as XY)
    // Run everything from the low end up.
    const lo = rise ? a : b, hi = rise ? b : a
    const f0 = rise ? M.a : M.b, f1 = rise ? M.b : M.a, r0 = rise ? roof[0] : roof[1], r1 = rise ? roof[1] : roof[0]
    const s0 = e.stair ?? lo.d, s1 = e.top1 ?? hi.r - PATH
    const zs = (t: number) => s0 + (s1 - s0) * t, zr = (t: number) => lo.r + (hi.r - lo.r) * t
    const U = (t: number) => (rise ? t : 1 - t) * M.L, tOf = (u: number) => (rise ? u / M.L : 1 - u / M.L)
    const hiLine: Line = (u) => zs(tOf(u))
    const g0 = e.town, SW = 1.9
    // Front wall below the stair.
    const zd = R.val(i, (n) => n.d, M), zg = R.val(i, (n) => n.g ?? n.d + 5.9, M)
    // The deck's level at the houses, which start and end elsewhere along it than the front wall.
    const zdT = R.val(i, (n) => n.d, T), uT = (T.a[0] - M.a[0]) * M.t[0] + (T.a[1] - M.a[1]) * M.t[1]
    const deckT: Line = (u) => zdT(Math.min(T.L, Math.max(0, u - uT)))
    if (e.below === 'grid') {
      const k = Math.max(1, Math.round(M.L / (detail ? 7.4 : 12))), p = M.L / k
      let was: number | null = null
      for (let j = 0; j < k; j++) {
        const u0 = p * j, u1 = p * (j + 1), g = zg((u0 + u1) / 2), low = Math.min(hiLine(u0), hiLine(u1)) < g + 0.6
        if (low) {
          if (R === RO && i === 0) quayFrom = u1
          M.poly(alu, clip([[u0, -FOOT], [u1, -FOOT], [u1, hiLine(u1)], [u0, hiLine(u0)]], () => 1))
          for (const [x, w] of [[0.6, 2.2], [3.4, 2.8]]) for (const [z0, z1] of [[0.3, 2.6], [3.2, 5.4]])
            pane(M, clip(rect(u0 + x, u0 + x + w, zd(u0) + z0, zd(u0) + z1), (q) => hiLine(q[0]) - 0.8 - q[1]))
          if (was !== null && was !== -1) face(alu, [M.at(u0, -FOOT), M.at(u0, was), M.at(u0, was, -g0), M.at(u0, -FOOT, -g0)], [-M.t[0], -M.t[1], 0])
          was = -1
          continue
        }
        if (was !== null && was !== -1 && Math.abs(was - g) > 0.02) both(alu, [M.at(u0, 0)[0], M.at(u0, 0)[1]], [M.at(u0, 0, -g0 + e.mid)[0], M.at(u0, 0, -g0 + e.mid)[1]], Math.min(was, g), Math.max(was, g))
        if (was === -1) face(alu, [M.at(u0, -FOOT), M.at(u0, g), M.at(u0, g, -g0), M.at(u0, -FOOT, -g0)], [M.t[0], M.t[1], 0])
        grid(M, u0, u1, g, hiLine, STOREY)
        face(dark, [M.at(u0, g), M.at(u1, g), M.at(u1, g, -g0), M.at(u0, g, -g0)], [0, 0, -1])
        const Tw = new Wall([M.at(u0, 0, -g0 + e.mid)[0], M.at(u0, 0, -g0 + e.mid)[1]], [M.at(u1, 0, -g0 + e.mid)[0], M.at(u1, 0, -g0 + e.mid)[1]])
        town(Tw, (u) => deckT(u0 + u), () => g, true)
        if (!e.base) Tw.rect(alu, 0, Tw.L, -FOOT, Math.min(deckT(u0), deckT(u1)))
        was = g
        under.set(key(R, i), [under.get(key(R, i))?.[0] ?? g, g])
      }
    } else {
      M.poly(alu, [[0, e.mid ? zd(0) : -FOOT], [M.L, e.mid ? zd(M.L) : -FOOT], [M.L, hiLine(M.L)], [0, hiLine(0)]])
      // The return beside the row houses round the corner, under their overhang.
      if (R === RN) { const c = R.corner(1, 'town'), W = new Wall(M.b, c), z = R.v[1].d; W.rect(alu, 0, W.L, z, z + 7) }
      const k = Math.max(1, Math.round(M.L / (detail ? 5.3 : 7))), p = M.L / k
      for (let j = 0; j < k; j++) for (let r = 0; r < 9; r++) {
        const z = zd(p * (j + 0.5)) + 0.2 + r * STOREY, x = p * j + (r % 2 ? 1.6 : 0.5)
        pane(M, clip(rect(x, x + 2.9, z, z + 2.4), (q) => hiLine(q[0]) - 0.9 - q[1]))
        if (r === 0 && hiLine(p * j + 4) > z + 3.2) M.rect(wood, p * j + 3.6, p * j + 4.6, z - 0.1, z + 2.3, 0.05)
      }
    }
    // The stair, its side and handrail.
    const P = (t: number, w: number): XY => {
      const f = mixP(f0, f1, t), r = mixP(r0, r1, t), g = Math.hypot(r[0] - f[0], r[1] - f[1]) || 1
      return mixP(f, r, Math.min(w / g, 0.55))
    }
    const E3 = ([x, y]: XY, z: number): V3 => [x, y, z]
    const run = Math.hypot(f1[0] - f0[0], f1[1] - f0[1]), steps = detail ? Math.round((s1 - s0) / 0.52) : R === RS ? 3 : 2
    // The south court's stair narrows at its foot, so the low model cuts it where its beds are cut.
    const cutAt = (j: number) => (detail || R !== RS || j === 3 ? j / steps : j / Math.max(2, Math.round(run / 8)))
    for (let j = 0; j < steps; j++) {
      const t0 = cutAt(j), t1 = cutAt(j + 1)
      if (!detail) { face(pave, [E3(P(t0, 0), zs(t0)), E3(P(t1, 0), zs(t1)), E3(P(t1, SW), zs(t1)), E3(P(t0, SW), zs(t0))], [0, 0, 1]); continue }
      const z = zs(t1), q = [P(t0, 0), P(t1, 0), P(t1, SW), P(t0, SW)], d: V3 = [f0[0] - f1[0], f0[1] - f1[1], 0]
      face(pave, [E3(q[0], z), E3(q[1], z), E3(q[2], z), E3(q[3], z)], [0, 0, 1])
      face(pave, [E3(q[0], zs(t0)), E3(q[3], zs(t0)), E3(q[3], z), E3(q[0], z)], d)
      face(alu, [E3(q[0], zs(t0) - 0.02), E3(q[1], z - 0.02), E3(q[0], z)], M.out)
    }
    lit.push({ a: E3(f0, s0), b: E3(f1, s1), n: [-M.n[0], -M.n[1]] })
    rail(M, (u) => hiLine(u) + 0.1, -0.05)
    if (!e.stair) {
      const d: V3 = [f0[0] - f1[0], f0[1] - f1[1], 0]
      face(alu, [E3(P(0, 0), -FOOT), E3(P(0, SW), -FOOT), E3(P(0, SW), s0), E3(P(0, 0), s0)], d)
      if (e.mid) { const q = (rise ? R.at(i, 'base').a : R.at(i, 'base').b); face(alu, [E3(q, -FOOT), E3(P(0, 0), -FOOT), E3(P(0, 0), s0), E3(q, s0)], d) }
    }
    // Garden terraces stepping up beside it, and the houses' wall under the roof edge.
    const k = Math.max(2, Math.round(run / (detail ? 5.3 : 8))), RW = rise ? new Wall(r0, r1) : new Wall(r1, r0)
    const Ru = (t: number) => (rise ? t : 1 - t) * RW.L
    let last = s0
    for (let j = 0; j < k; j++) {
      const t0 = j / k, t1 = (j + 1) / k, top = Math.min(zs(t1) + 0.4 + (e.top1 ? 0.2 : 1.2) * t1, zr(t0) - 0.1)
      const A = P(t0, SW), B = P(t1, SW), C = mixP(r0, r1, t1), D0 = mixP(r0, r1, t0), D = (D0[0] - A[0]) * M.n[0] + (D0[1] - A[1]) * M.n[1] > 0 ? A : D0, d: V3 = [f0[0] - f1[0], f0[1] - f1[1], 0]
      face(alu, [E3(A, j ? last - 0.8 : -FOOT), E3(D, j ? last - 0.8 : -FOOT), E3(D, top), E3(A, top)], d)
      if (!j && !rise && R === RO) { const q = mixP(A, D, 0.72); face(wood, [E3(q, -FOOT), E3(D, -FOOT), E3(D, 2.9), E3(q, 2.9)].map((x) => [x[0] + d[0] * 0.002, x[1] + d[1] * 0.002, x[2]]) as V3[], d) }
      if (top >= zs(t1)) face(alu, [E3(B, zs(t1)), E3(A, zs(t0)), E3(A, top), E3(B, top)], M.out)
      else { // the stair climbs past the bed: the bed's side below, the stair's above
        const x = E3(mixP(A, B, (top - zs(t0)) / (zs(t1) - zs(t0))), top)
        face(alu, [E3(A, zs(t0)), x, E3(A, top)], M.out); face(alu, [x, E3(B, zs(t1)), E3(B, top)], [-M.n[0], -M.n[1], 0])
      }
      const s = 0.45, A2 = mixP(A, D, s), B2 = mixP(B, C, s), fl = top - 1.2
      if (detail) {
        // A planted bed at the front, the terrace a step lower behind it.
        face(sedum, [E3(A, top), E3(B, top), E3(B2, top), E3(A2, top)], [0, 0, 1])
        face(alu, [E3(A2, fl), E3(B2, fl), E3(B2, top), E3(A2, top)], [-M.n[0], -M.n[1], 0])
        face(pave, [E3(A2, fl), E3(B2, fl), E3(C, fl), E3(D, fl)], [0, 0, 1])
        face(alu, [E3(A2, fl), E3(D, fl), E3(D, top), E3(A2, top)], [-d[0], -d[1], 0])
      } else { face(sedum, [E3(A, top), E3(B, top), E3(B2, top), E3(A2, top)], [0, 0, 1]); face(pave, [E3(A2, top), E3(B2, top), E3(C, top), E3(D, top)], [0, 0, 1]) }
      const ua = Ru(t0), ub = Ru(t1), rl: Line = (u) => zr(rise ? u / RW.L : 1 - u / RW.L), base0 = Math.min(fl, rl(ua) - 0.02, rl(ub) - 0.02)
      if (Math.max(rl(ua), rl(ub)) > base0) RW.poly(alu, clip([[ua, base0], [ub, base0], [ub, rl(ub)], [ua, rl(ua)]].sort((x, y) => 0 * (x[0] - y[0])) as XY[], () => 1))
      const x0 = Math.min(ua, ub), w = Math.abs(ub - ua), xo = rise ? x0 + 1.4 : x0 + w - 1.4 - 2.6
      pane(RW, clip(rect(xo, xo + 2.6, fl + (detail ? 0.1 : 1.5), zr(1)), (q) => rl(q[0]) - 0.6 - q[1]))
      last = fl
    }
    // The end of the top terrace.
    if (R !== RO || i !== 15) { const A = P(1, SW), C = r1, z = zs(1); face(alu, [E3(A, z), E3(C, z), E3(C, z + 1.5), E3(A, z + 1.5)], [f1[0] - f0[0], f1[1] - f0[1], 0]) }
  }

  const GAPS: [Node[], number, boolean][] = [
    [OUTER, 3, false], [OUTER, 4, true], [OUTER, 10, false], [OUTER, 11, true],
    [NORTH, 2, false], [NORTH, 3, true], [SOUTH, 2, false], [SOUTH, 3, true],
  ]
  const RO = new Ring(OUTER, false), RN = new Ring(NORTH, true), RS = new Ring(SOUTH, true)
  for (const R of [RO, RN, RS]) { for (let i = 0; i < R.edges; i++) edge(R, i); for (let i = R.closed ? 0 : 1; i < (R.closed ? R.N : R.N - 1); i++) close(R, i) }
  both(alu, RS.corner(1, 'top'), RS.corner(1, 'mid'), -FOOT, bandAt.get(key(RS, 0))![1])
  { // the wall at the foot of the court stair, under the north-west leg's band
    const a = RN.corner(0, 'mid'), r = RN.corner(0, 'top'), b = mixP(a, r, 1.9 / Math.hypot(r[0] - a[0], r[1] - a[1])), z = bandAt.get(key(RN, 4))![1], t = RN.wall(0).t
    face(alu, [[...a, 10.8], [...b, 10.8], [...b, z], [...a, z]], [t[0], t[1], 0])
  }
  both(alu, RO.at(15, 'mid').a, RO.corner(15, 'town'), -FOOT, 21.6)

  // ------------------------------------------------------------ roofs
  const top = (R: Ring, i: number): V3 => [...R.corner(i, 'top'), R.v[(i + R.N) % R.N].r] as V3
  const o = OUTER.map((_, i) => top(RO, i)), nn = NORTH.map((_, i) => top(RN, i)), ss = SOUTH.map((_, i) => top(RS, i))
  const L = (x: number, y: number, z: number): V3 => [x - CX, y - CY, z]
  const tri = (p: Part, ...q: V3[]) => { for (let i = 1; i < q.length - 1; i++) face(p, [q[0], q[i], q[i + 1]], [0, 0, 1]) }
  const nTop = L(34.5, 95.6, 29.8), nLow = L(11, 92.9, 20.2)
  const sSB = L(-41, -112.7, 3.3), sST = L(16.4, -103.3, 34.6), wB = L(-56.6, -92.4, 3.3), cT = L(-36.8, -52.8, 33.6), cB = L(-43.6, -100.4, 3.3), cM = L(-39.3, -70, 22.6), sNT = L(13.6, -91.92, 34.3)
  const [n0, nE, n3, n2, n1] = nn, [, , s2, s3, s4, s5] = ss, wK2 = o[15], wK = o[14], wT = o[13]
  // The two sedum slopes with their dark kerbs, then the flat roofs.
  tri(sedum, sSB, sST, sNT, cB)
  tri(sedum, wB, cB, cM); tri(sedum, wB, cM, wK2); tri(sedum, wK2, cM, wK); tri(sedum, wK, cM, cT); tri(sedum, wK, cT, wT)
  const kerb = (a: V3, b: V3, inward: XY) => {
    const f = (p: V3, d: number, h: number): V3 => [p[0] + inward[0] * (d - 0.08), p[1] + inward[1] * (d - 0.08), p[2] + h]
    face(dark, [f(a, 0, 0.12), f(b, 0, 0.12), f(b, 0.45, 0.12), f(a, 0.45, 0.12)], [0, 0, 1])
    face(dark, [f(a, 0, -0.3), f(b, 0, -0.3), f(b, 0, 0.12), f(a, 0, 0.12)], [-inward[0], -inward[1], 0])
    face(dark, [f(a, 0.45, -0.05), f(b, 0.45, -0.05), f(b, 0.45, 0.12), f(a, 0.45, 0.12)], [inward[0], inward[1], 0])
  }
  kerb(sSB, sST, [-0.15, 0.99]); kerb(cB, sNT, [0.15, -0.99])
  kerb(wB, wK2, [0.98, -0.17]); kerb(wK2, wK, [0.98, -0.17]); kerb(wK, wT, [0.9, -0.4]); kerb(cB, cM, [-0.98, 0.17]); kerb(cM, cT, [-0.98, 0.17])
  tri(pave, sST, o[2], s5, sNT)
  tri(pave, o[2], o[3], s4, s5)
  tri(pave, o[3], o[4], s3, s4)
  tri(pave, o[4], n2, o[11], s3)
  tri(pave, o[4], o[5], n3, n2)
  tri(pave, o[6], nTop, nE, n3, o[5]); tri(pave, o[6], o[7], nTop)
  { // the head of the court stair, where the flat roof runs on to the east wing
    const w = new Wall([nTop[0], nTop[1]], [nE[0], nE[1]]), z = 29.8 - PATH, m = RN.at(0, 'mid').b
    w.rect(alu, 0, w.L, z - 0.2, 29.8); pane(w, rect(1.5, 4.5, z + 0.8, 29), 0.05, 0.5); pane(w, rect(6, 8.6, z + 0.8, 29), 0.05, 0.5)
    face(pave, [[m[0], m[1], z], [nTop[0], nTop[1], z], [nE[0], nE[1], z]], [0, 0, 1])
  }
  { // the end of the north-west leg beside the foot of the court stair
    const w = new Wall([nLow[0], nLow[1]], [n0[0], n0[1]]), v = new Wall(w.b, w.a)
    for (const q of [w, v]) { q.rect(alu, 0, q.L, 10.8, 20.2); q.rect(wood, q.L / 2 + 1.2, q.L / 2 + 2.3, 10.9, 13.2, 0.05); q.rect(win, q.L / 2 - 2.4, q.L / 2 + 0.6, 11, 13.4, 0.05) }
  }
  tri(pave, o[7], o[8], nLow, nTop); tri(pave, o[8], o[9], n0, nLow)
  tri(pave, o[9], o[10], n1, n0); tri(pave, o[10], o[11], n2, n1)
  tri(pave, o[11], o[12], s2, s3); tri(pave, o[12], wT, cT, s2)

  // ------------------------------------------------------------ the café in the low corner
  {
    const c = [[-60.8, -115.2], [-38.9, -112.3], [-43.6, -100.4], [-56.6, -92.4]].map(([x, y]) => [x - CX, y - CY] as XY)
    pave.cap(up(c, 3.3), true)
    c.forEach((a, i) => {
      const w = new Wall(a, c[(i + 1) % 4])
      // The third side is buried in the western slope.
      if (i !== 2) { w.rect(win, 0, w.L, -0.1, 2.5); w.rect(alu, 0, w.L, -FOOT, -0.1) }
      w.rect(alu, 0, w.L, 2.5, 3.38, 0.05)
      // A low rim round the paved roof.
      face(alu, [w.at(0, 3.38, 0.05), w.at(w.L, 3.38, 0.05), w.at(w.L, 3.38, -0.3), w.at(0, 3.38, -0.3)], [0, 0, 1])
      face(alu, [w.at(0, 3.3, -0.3), w.at(w.L, 3.3, -0.3), w.at(w.L, 3.38, -0.3), w.at(0, 3.38, -0.3)], [-w.n[0], -w.n[1], 0])
      if (i > 2 || i === 0) {
        if (detail) for (let j = 0; j <= 6; j++) w.rect(alu, Math.max(0, (w.L * j) / 6 - 0.07), Math.min(w.L, (w.L * j) / 6 + 0.07), -0.1, 2.5, 0.04)
        rail(w, () => 3.3, -0.15)
      }
      if (i === 0) w.rect(wood, w.L - 2.6, w.L - 0.4, -0.1, 2.4, 0.06)
      if (i === 3) { w.rect(wood, w.L - 3, w.L - 0.3, -0.1, 2.5, 0.06); w.rect(win, w.L - 2.75, w.L - 0.55, 0, 2.3, 0.12) }
    })
  }

  // ------------------------------------------------------------ the passages through the crossing
  {
    const jamb = (R: Ring, i: number, start: boolean): XY => { const w = R.at(i, 'base'), p = w.at(start ? 6 : w.L - 6, 0); return [p[0], p[1]] }
    const a = jamb(RO, 10, false), b = jamb(RO, 11, true), c = jamb(RN, 3, true), d = jamb(RN, 2, false)
    const e = jamb(RO, 3, false), f = jamb(RO, 4, true), g = jamb(RS, 2, false), h = jamb(RS, 3, true)
    const mid: XY = [(a[0] + c[0] + e[0] + g[0]) / 4, (a[1] + c[1] + e[1] + g[1]) / 4]
    for (const [p, q] of [[a, c], [d, f], [e, h], [g, b]]) face(wood, [[...p, -FOOT], [...q, -FOOT], [...q, 5], [...p, 5]], [mid[0] - (p[0] + q[0]) / 2, mid[1] - (p[1] + q[1]) / 2, 0])
    const cor = (R: Ring, i: number): XY => R.corner(i, 'base')
    const ring = [a, cor(RO, 11), b, g, cor(RS, 3), h, e, cor(RO, 4), f, d, cor(RN, 3), c]
    ring.forEach((p, i) => face(wood, [[...mid, 4.95], [...p, 4.95], [...ring[(i + 1) % ring.length], 4.95]], [0, 0, -1]))
    for (const [x, y] of [[4, 6], [15, 5], [9.5, 0]]) {
      const w = [[-0.6, -0.4], [0.6, -0.4], [0.6, 0.4], [-0.6, 0.4]].map(([u, v]) => [x - CX + u, y - CY + v] as XY)
      pave.loft([up(w, -FOOT), up(w, 4.95)])
    }
  }
  for (const i of [0, 1]) { // the quay in front of the south wing
    const w = RO.wall(i), b = RO.at(i, 'town'), z = 0.1
    w.rect(alu, i ? 0 : quayFrom, w.L, -FOOT, z)
    face(pave, [w.at(0, z), w.at(w.L, z), b.at(b.L, z), b.at(0, z)], [0, 0, 1])
    if (i) { rail(w, () => z, -0.15); face(alu, [w.at(w.L, -FOOT), w.at(w.L, z), b.at(b.L, z), b.at(b.L, -FOOT)], [w.t[0], w.t[1], 0]) }
  }
  { // the walkway through the south wing, and the drive through the east wing
    const w = RO.at(1, 'town'); w.rect(dark, 1.4, 4.2, 0.1, 3.4, 0.08); w.rect(wood, 4.2, 5.4, 0.1, 2.6, 0.08)
    const q = RO.at(2, 'base'), r = RS.at(4, 'base')
    q.rect(dark, 72.5, 77.5, -FOOT, 2.2, 0.5); r.rect(dark, 7, 12, -FOOT, 2.2, 0.5)
  }
  if (detail) {
    // Ventilation cowls on the green roofs, and glazed doors in the north front.
    const box = (p: V3, s: number, h: number) => {
      const r = [[-s, -s], [s, -s], [s, s], [-s, s]].map(([u, v]) => [p[0] + u, p[1] + v] as XY)
      dark.loft([up(r, p[2] - 0.7), up(r, p[2] + h)]); dark.cap(up(r, p[2] + h), true)
    }
    const on = (a: V3, b: V3, c: V3, d: V3, s: number, t: number): V3 => [0, 1, 2].map((k) => { const x = a[k] + (b[k] - a[k]) * s, y = d[k] + (c[k] - d[k]) * s; return x + (y - x) * t }) as V3
    for (const [s, t] of [[0.09, 0.4], [0.24, 0.42], [0.34, 0.4], [0.43, 0.36], [0.54, 0.3], [0.56, 0.38], [0.66, 0.4], [0.75, 0.34], [0.84, 0.4], [0.92, 0.3], [0.985, 0.12]]) box(on(sSB, sST, sNT, cB, s, t), 0.4, 0.9)
    for (const [s, t] of [[0.07, 0.25], [0.2, 0.2], [0.32, 0.45], [0.42, 0.55], [0.5, 0.45], [0.6, 0.4], [0.66, 0.6], [0.7, 0.15], [0.78, 0.3], [0.93, 0.3], [0.96, 0.6]]) box(on(wB, wT, cT, cB, s, t), 0.4, 0.9)
  }
  for (const [i, us] of [[6, [6, 18]], [7, [7, 18]]] as [number, number[]][]) {
    const w = RO.at(i, 'base')
    for (const u of us) { w.rect(alu, u - 1.2, u + 1.2, -FOOT, 1.5, 0.18); w.rect(win, u - 0.95, u + 0.95, -1.1, 1.25, 0.23) }
  }
  { // the west end of the glazed north front, beside the balconies of the side street
    const w = RO.at(8, 'base'), q = RO.at(9, 'town').a
    both(win, w.b, q, -FOOT, 10.35); both(alu, w.b, q, 10.35, 10.8)
    face(alu, [w.at(w.L, 6, 0), w.at(w.L - 9, 6, 0), [...w.at(w.L - 9, 6, 0).slice(0, 2), 10.7] as V3, w.at(w.L, 10.7, 0)], [0, -1, 0])
  }

  // y = 0 at the foot.
  for (const p of [alu, win, sedum, pave, wood, dark]) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] += FOOT
  const flood = (p: V3, m: V3) => {
    let f = 0
    for (const { a, b, n } of lit) {
      const dx = b[0] - a[0], dy = b[1] - a[1], t = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy)
      const d = (p[0] - a[0] - dx * t) * n[0] + (p[1] - a[1] - dy * t) * n[1], h = p[2] - FOOT - a[2] - (b[2] - a[2]) * t
      if (t > -0.02 && t < 1.02 && d > -0.1 && d < 5 && h > -0.7 && h < 2.6 && m[2] > -0.5) f = Math.max(f, d < 0.1 && Math.abs(m[2]) < 0.1 ? 0.3 : 0.95 - d * 0.14)
    }
    return f
  }
  return [
    { part: alu, material: { ...finish('aluminium', 0xe3e5e5), floodlight: flood } },
    { part: win, material: PALETTE.window },
    { part: sedum, material: finish('sedum', 0x94824c) },
    { part: pave, material: { ...finish('paving', 0xa6abad), floodlight: flood } },
    { part: wood, material: finish('timber-gold', 0xc68f41) },
    { part: dark, material: finish('dark-steel', 0x5b6166) },
  ]
}

const extras = { title: '8 Tallet (8 House), Copenhagen', generator: 'generators/copenhagen-8-tallet.ts' }
if (import.meta.main) {
  ship('copenhagen-8-tallet', 'copenhagen-8-tallet', build(false), extras, 6500, 250_000)
  ship('copenhagen-8-tallet', 'copenhagen-8-tallet.detail', build(true), extras, 40_000, 1_500_000)
}
