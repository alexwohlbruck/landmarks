/**
 * The Inn on Biltmore Estate, Asheville, North Carolina: procedural, CC0-1.0.
 * bun generators/avl-inn-on-biltmore.ts  (writes the low and the detail GLB)
 *
 * The estate's hotel above Antler Hill Village, opened 2001 (Thompson, Ventulett,
 * Stainback & Associates): cream stucco
 * walls with white window surrounds under grey-brown slate roofs with
 * bell-cast eaves, three wings in a zigzag, a tall battered fieldstone
 * chimney with balconies beside a round corner, and a low round-ended
 * pavilion at the west end.
 *
 * Frame: x along the main front (south-east), y north-east, z up, metres.
 * Bearing 37.5, anchor -82.580664, 35.557912 (centroid of the OSM outline).
 * z = 0 is 660.92 m NAVD88, the lowest ground at the walls (south front). The
 * entrance side stands about 5 m higher and the east end about 8.5 m; walls
 * run down to z = 0 and sink into the hill there. Elevation 0.
 *
 * OSM: way/435580899 (one outline, no parts, no heights). Replaced. It covers
 * this building only. The lidar sits 1 m south of it and is moved to match.
 * The outline is drawn loosely: the south front measures 2 m inside it, the
 * octagonal bay is missing from it, and so is the entrance canopy.
 *
 * Measured (USGS 3DEP lidar NC_Phase5_Buncombe_2017, 0.5 m grid): every eave,
 * ridge, gable, tier and chimney height and extent; the canopy; the ground.
 * Measured (USGS NAIP aerial): the plan of the roofs, the flat roofs.
 * Published (National Register nomination, 2005, entry 88,
 * https://files.nc.gov/historic-preservation/nr/BN1835.pdf): architect, date,
 * the porte-cochere on the north side, scored stucco over stone foundations.
 * From photos: storey heights (3.2 m), bays (3.95 m) and window sizes, the
 * loggia, the stone base and its arches, the chimney's profile and balconies,
 * the pavilion's columns, colours.
 * Estimated: the window rows of the entrance side (north-west arm's back, the
 * middle arm's west side, the east wing's back and end), which no open photo
 * shows and which repeat the seen fronts' bays; the canopy's posts and the
 * entrance doors behind it.
 * Left out: the garden terrace east of the round corner and its retaining
 * wall and stairs, which are ground in the map's terrain and in the lidar.
 * Invented: nothing.
 *
 * Photos (evidence):
 * - Warren LeMay, CC BY-SA 2.0, https://www.flickr.com/photos/warrenlemay/51318993130/ (south-west front)
 *   and https://www.flickr.com/photos/warrenlemay/51317986751/ (from the south-east)
 * - Mr. Blue MauMau, CC BY 2.0, https://www.flickr.com/photos/bluemaumau/24338694188/ (south-west front and pavilion)
 * - Pauline Kenny, CC BY 2.0, https://www.flickr.com/photos/cohenkenny/499683987/ (octagonal bay and east wing)
 *   and https://www.flickr.com/photos/cohenkenny/499636044/ (round corner's base, pavilion)
 * - pquan, CC BY-SA 2.0, https://commons.wikimedia.org/wiki/File:Asheville-2011-08-13-070.jpg (front, close)
 * - HumongoNationphotogallery, CC BY-SA 2.0, https://www.flickr.com/photos/9382228@N08/4836038911/ (from the winery, south)
 * - H. Michael Miley, CC BY-SA 2.0, https://www.flickr.com/photos/mike_miley/3378446586/ (from far off, south-east)
 *
 * Night: the windows glow. No open night photo was found, so no floodlighting.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish, PALETTE, type Swatch } from './palette'
import { earcut, type XY } from './sf-de-young'

/** x0, y0, x1, y1, z */
export type Level = [number, number, number, number, number]

/** Building blocks in a frame turned `deg` counter-clockwise about (ox, oy). Shared with the winery. */
export class Kit {
  private c: number
  private s: number
  constructor(public ox = 0, public oy = 0, deg = 0) {
    this.c = Math.cos((deg * Math.PI) / 180)
    this.s = Math.sin((deg * Math.PI) / 180)
  }
  P(x: number, y: number, z: number): V3 {
    return [this.ox + x * this.c - y * this.s, this.oy + x * this.s + y * this.c, z]
  }
  /** A flat convex polygon, counter-clockwise from outside; empty triangles are dropped. */
  poly(p: Part, pts: V3[]) {
    const q = pts.map((v) => this.P(...v))
    for (let i = 1; i < q.length - 1; i++) {
      const [a, b, c] = [q[0], q[i], q[i + 1]]
      const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
      if (Math.hypot(u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]) > 1e-4) p.tri(a, b, c)
    }
  }
  cap(p: Part, ring: XY[], z: number, up = true) {
    for (const t of earcut(ring)) this.poly(p, (up ? t : [t[0], t[2], t[1]]).map((i) => [...ring[i], z] as V3))
  }
  /** Walls round a counter-clockwise ring, with a flat top if `top` is given. */
  prism(p: Part, ring: XY[], z0: number, z1: number, top?: Part) {
    ring.forEach((a, i) => {
      const b = ring[(i + 1) % ring.length]
      this.poly(p, [[...a, z0], [...b, z0], [...b, z1], [...a, z1]])
    })
    if (top) this.cap(top, ring, z1)
  }
  box(p: Part, x0: number, y0: number, x1: number, y1: number, z0: number, z1: number, top?: Part) {
    this.prism(p, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], z0, z1, top)
  }
  /** Rectangles at rising levels joined by sloping faces: hips, skirts, battered walls. */
  loft(p: Part, levels: Level[], cap?: Part) {
    const ring = ([x0, y0, x1, y1, z]: Level): V3[] => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]
    for (let k = 0; k < levels.length - 1; k++) {
      const a = ring(levels[k]), b = ring(levels[k + 1])
      for (let i = 0; i < 4; i++) this.poly(p, [a[i], a[(i + 1) % 4], b[(i + 1) % 4], b[i]])
    }
    if (cap) this.poly(cap, ring(levels[levels.length - 1]))
  }
  /** A hipped roof with a dark gutter line round its eave and a closed soffit. */
  hip(p: Part, gutter: Part, levels: Level[], cap?: Part, t = 0.35) {
    const [x0, y0, x1, y1, z] = levels[0]
    this.box(gutter, x0, y0, x1, y1, z - t, z)
    this.poly(gutter, [[x0, y0, z - t], [x0, y1, z - t], [x1, y1, z - t], [x1, y0, z - t]])
    this.loft(p, levels, cap)
  }
  /**
   * A gabled roof with the cross-section `prof` ([across, z] from left to
   * right), run from `a` to `b`. The ridge runs along y, or along x when
   * `alongX` (then `across` is y). The end walls go down to `z0` in `wall`,
   * edged with a band of `verge`.
   */
  gable(p: Part, prof: XY[], a: number, b: number, alongX: boolean, ends: { wall: Part; verge?: Part; z0: number; a?: boolean; b?: boolean; w?: number }) {
    const V = (q: number, r: number, z: number): V3 => (alongX ? [r, q, z] : [q, r, z])
    const face = (part: Part, pts: V3[], flip: boolean) => this.poly(part, flip ? [...pts].reverse() : pts)
    for (let i = 0; i < prof.length - 1; i++) {
      const [q0, z0] = prof[i], [q1, z1] = prof[i + 1]
      face(p, [V(q0, a, z0), V(q1, a, z1), V(q1, b, z1), V(q0, b, z0)], alongX)
      for (const [r, on, flip, out] of [[a, ends.a, alongX, -0.04], [b, ends.b, !alongX, 0.04]] as [number, boolean | undefined, boolean, number][]) {
        if (!on) continue
        face(ends.wall, [V(q0, r, ends.z0), V(q1, r, ends.z0), V(q1, r, z1), V(q0, r, z0)], flip)
        const w = ends.w ?? 0.45
        if (ends.verge) face(ends.verge, [V(q0, r + out, z0 - w), V(q1, r + out, z1 - w), V(q1, r + out, z1), V(q0, r + out, z0)], flip)
      }
    }
  }
  /** A regular ring of points round a centre, from angle a0 to a1 in degrees. */
  static arc(cx: number, cy: number, r: number, a0: number, a1: number, n: number, closed = false): XY[] {
    return Array.from({ length: closed ? n : n + 1 }, (_, i) => {
      const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180
      return [cx + r * Math.cos(a), cy + r * Math.sin(a)] as XY
    })
  }
  /** Sloping faces between two rings of the same count. */
  skin(p: Part, lo: V3[], hi: V3[], closed = true) {
    for (let i = 0; i < lo.length - (closed ? 0 : 1); i++) {
      const j = (i + 1) % lo.length
      this.poly(p, [lo[i], lo[j], hi[j], hi[i]])
    }
  }
}

/** A wall from a to b with the outside on its right; d is metres from a. */
export class Face {
  len: number
  u: XY
  constructor(public k: Kit, public a: XY, b: XY) {
    this.len = Math.hypot(b[0] - a[0], b[1] - a[1])
    this.u = [(b[0] - a[0]) / this.len, (b[1] - a[1]) / this.len]
  }
  P(d: number, z: number, out = 0.05): V3 {
    return [this.a[0] + this.u[0] * d + this.u[1] * out, this.a[1] + this.u[1] * d - this.u[0] * out, z]
  }
  /** d of a point given by its x or y, whichever the wall runs along. */
  at(v: number) {
    return Math.abs(this.u[0]) > Math.abs(this.u[1]) ? (v - this.a[0]) / this.u[0] : (v - this.a[1]) / this.u[1]
  }
  panel(p: Part, d: number, w: number, z0: number, z1: number, out = 0.05) {
    this.k.poly(p, [this.P(d - w / 2, z0, out), this.P(d + w / 2, z0, out), this.P(d + w / 2, z1, out), this.P(d - w / 2, z1, out)])
  }
  /** A panel under a segmental or round head: z1 is the crown, `rise` its height. */
  arch(p: Part, d: number, w: number, z0: number, z1: number, rise: number, n: number, out = 0.05) {
    const r = (w * w) / 4 / (2 * rise) + rise / 2, h = Math.asin(Math.min(1, w / 2 / r)), full = rise >= w / 2 - 1e-6 ? Math.PI / 2 : h
    const pts = Array.from({ length: n + 1 }, (_, i) => {
      const t = full - (2 * full * i) / n
      return this.P(d + r * Math.sin(t), z1 - r + r * Math.cos(t), out)
    })
    this.k.poly(p, [this.P(d - w / 2, z0, out), this.P(d + w / 2, z0, out), ...pts])
  }
  /** A box standing out from the wall by `out`. */
  block(p: Part, d: number, w: number, z0: number, z1: number, out: number) {
    const A = this.P(d - w / 2, 0, 0), B = this.P(d + w / 2, 0, 0), C = this.P(d + w / 2, 0, out), D = this.P(d - w / 2, 0, out)
    const at = (v: V3, z: number): V3 => [v[0], v[1], z]
    for (const [q, r] of [[A, D], [D, C], [C, B]]) this.k.poly(p, [at(q, z0), at(r, z0), at(r, z1), at(q, z1)])
    this.k.poly(p, [at(D, z1), at(C, z1), at(B, z1), at(A, z1)])
    this.k.poly(p, [at(A, z0), at(B, z0), at(C, z0), at(D, z0)])
  }
}

export const spec = (s: Swatch): MaterialSpec => ({ name: s.name, color: s.color, roughness: s.roughness })

export async function save(id: string, build: (detail: boolean) => { part: Part; material: MaterialSpec }[]) {
  for (const detail of [false, true]) {
    const parts = build(detail)
    const file = `models/${id}${detail ? '.detail' : ''}.glb`
    const glb = writeGlb(id, parts, { license: 'CC0-1.0' })
    await Bun.write(new URL(`../${file}`, import.meta.url).pathname, glb)
    console.log(file, parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '), '=', parts.reduce((s, p) => s + p.part.triangles, 0), 'triangles', glb.length, 'bytes')
  }
}

const STUCCO = finish('inn-stucco', 0xe3d8c4)
const SLATE = finish('inn-slate', 0x8d8681)
const FIELDSTONE = finish('inn-fieldstone', 0xa29e95)
const DARK = finish('inn-dark', 0x5b5450)

function build(detail: boolean) {
  const wall = new Part(), slate = new Part(), stone = new Part(), dark = new Part(), trim = new Part(), win = new Part()
  const K = new Kit()
  const E = new Kit(24.8, 16.6, 33.1) // the east wing: s along it, t to its back
  const W = new Kit(-50, -36.6, 27.5) // the pavilion, about its round end
  const BAY = 3.95

  // --- facade pieces -------------------------------------------------------
  /** Windows one above another in a white surround, joined by white panels. */
  function stack(f: Face, d: number, zs: number[], w = 1.85, h = 1.95) {
    if (detail) {
      for (const z of zs) {
        f.panel(trim, d, w + 0.42, z - h / 2 - 0.95, z + h / 2 + 0.22, 0.025)
        f.block(trim, d, w + 0.6, z - h / 2 - 0.2, z - h / 2, 0.14)
        // The pierced panel under each sill.
        for (const q of [-0.32, 0, 0.32]) f.panel(wall, d + q * w, w * 0.22, z - h / 2 - 0.78, z - h / 2 - 0.4, 0.045)
        f.panel(win, d, w, z - h / 2, z + h / 2)
      }
      return
    }
    f.panel(trim, d, w + 0.5, Math.min(...zs) - h / 2 - 0.95, Math.max(...zs) + h / 2 + 0.22, 0.025)
    for (const z of zs) f.panel(win, d, w, z - h / 2, z + h / 2)
  }
  /** The recessed top storey: wide windows over a slate skirt. */
  function band(f: Face, ds: number[], z: number) {
    for (const d of ds) {
      f.panel(win, d, 2.65, z - 0.8, z + 0.8)
      if (detail) f.panel(dark, d, 0.12, z - 0.8, z + 0.8, 0.055)
    }
  }
  const pipes = (f: Face, ds: number[], z0: number, z1: number) => { if (detail) for (const d of ds) f.block(dark, d, 0.2, z0, z1, 0.18) }
  /** The horn on a ridge's end. */
  function finial(k: Kit, x: number, y: number, z: number, h = 1.3) {
    const q = 0.32, a: V3[] = [[x - q, y - q, z - 0.5], [x + q, y - q, z - 0.5], [x + q, y + q, z - 0.5], [x - q, y + q, z - 0.5]]
    if (detail) {
      const m = a.map(([u, v]) => [x + (u - x) * 0.42, y + (v - y) * 0.42, z + h * 0.45] as V3)
      k.skin(dark, a, m); k.skin(dark, m, m.map(() => [x, y, z + h] as V3))
    } else k.skin(dark, a, a.map(() => [x, y, z + h] as V3))
  }

  // --- north-west arm: walls ------------------------------------------------
  const yS = -24.7, yN = -4.2
  K.box(wall, -50.4, -21.9, -38.8, yN, 0, 25.4)
  K.box(wall, -38.8, -21.2, -33.8, yN, 0, 22)
  K.box(wall, -38.8, -20.5, -33.8, yN - 0.7, 22, 25.3)
  K.box(wall, -33.8, yS, 13.2, yN, 0, 22)
  K.box(wall, -33.8, yS + 0.7, 13.2, yN - 0.7, 22, 25.3)
  // Slate skirts under the recessed storey.
  K.hip(slate, dark, [[-38.9, -21.9, -33.6, yN + 0.6, 21.7], [-38.9, -20.4, -33.6, yN - 0.8, 22.6]])
  K.hip(slate, dark, [[-19.2, yS - 0.7, 10.2, yN + 0.6, 21.7], [-19.2, yS + 0.8, 10.2, yN - 0.8, 22.6]])
  K.hip(slate, dark, [[-33.8, -15, -19.2, yN + 0.6, 21.7], [-33.8, -15, -19.2, yN - 0.8, 22.6]])

  // Roofs: bell-cast, steep above.
  K.hip(slate, dark, [[-28, yS - 0.2, 15.5, yN - 0.2, 25.5], [-28, -20.2, 15.2, -8.9, 26.9], [-24.6, -14.6, 14, -14.6, 32]])
  K.hip(slate, dark, [[-42, -21.3, -27, yN - 0.2, 25.5], [-42, -17, -27, -8.7, 27], [-42, -14.2, -27, -10.4, 28.5]], slate)
  K.gable(slate, [[-50.9, 25.3], [-46.2, 26.9], [-42.3, 29.2], [-39.2, 26.8], [-37.6, 25.3]], -22.1, yN + 0.1, false, { wall, verge: trim, z0: 24.9, a: true, b: true })
  K.box(wall, -33.8, -25.3, -19.2, -15, 0, 25.4)
  K.gable(slate, [[-34.4, 25.1], [-30.2, 26.8], [-28.2, 28.1], [-24.8, 31], [-21.8, 28.1], [-18.8, 25.3]], -25.5, -14.6, false, { wall, verge: trim, z0: 24.9, a: true })
  finial(K, -23.2, -14.6, 32); finial(K, 14, -14.6, 32)
  // Lift and flue boxes.
  K.box(wall, -40.3, -11, -37.5, -7, 26, 33.3, slate); K.box(wall, -37.5, -11.2, -35.5, -7, 26, 31.1, slate)
  K.box(wall, 8.6, -12.4, 12.6, -8.6, 26, 31, slate)

  // --- the front --------------------------------------------------------------
  const front = new Face(K, [-33.8, yS], [13.2, yS]), big = new Face(K, [-33.8, -25.3], [-19.2, -25.3]), small = new Face(K, [-50.4, -21.9], [-38.8, -21.9])
  const R3 = [13.9, 17.1, 20.3]
  const bays = Array.from({ length: 7 }, (_, i) => 8.1 - i * BAY)
  for (const x of bays) stack(front, front.at(x), R3)
  const upper = new Face(K, [-33.8, yS + 0.7], [13.2, yS + 0.7])
  band(upper, bays.map((x) => upper.at(x)), 23.75)
  pipes(front, bays.slice(0, 6).filter((_, i) => i % 2 === 1).map((x) => front.at(x - BAY / 2)), 0.3, 21.5)
  for (const [x, zs] of [[-20.7, [...R3, 23.5]], [-24.35, [...R3, 23.5]], [-28, R3]] as [number, number[]][]) stack(big, big.at(x), zs)
  stack(small, small.at(-46.6), [13.9, 17.1, 20.3, 23.5]); stack(small, small.at(-43.2), [13.9, 17.1, 20.3, 23.5], 0.8)
  const mid = new Face(K, [-38.8, -21.2], [-33.8, -21.2]), midUp = new Face(K, [-38.8, -20.5], [-33.8, -20.5])
  stack(mid, mid.at(-36.2), R3); band(midUp, [midUp.at(-36.2)], 23.75)
  if (detail) for (const [f, x, z] of [[big, -24.8, 28.4], [small, -42.4, 26.8]] as [Face, number, number][]) for (let i = 0; i < 4; i++) f.panel(dark, f.at(x), 0.4, z + i * 0.35, z + i * 0.35 + 0.18, 0.27)

  // The loggia: a deep porch between square piers, over a stone basement with arches.
  K.box(stone, -33.8, yS - 0.65, 9.4, yS + 1, 0, 6.7, stone)
  const base = new Face(K, [-33.8, yS - 0.65], [9.4, yS - 0.65])
  for (let i = 0; i < 7; i++) {
    const x = i === 6 ? -21.2 : 8.1 - BAY * (i + 1), f = i === 6 ? big : front, d = f.at(x)
    f.panel(trim, d, 3.35, 11.2, 11.6, 0.06)
    f.panel(dark, d, 2.95, 6.7, 11.2)
    f.panel(win, d, 1.9, 6.8, 9.2, 0.06)
  }
  front.panel(trim, front.at(8.1), 3, 9.2, 9.55, 0.06); front.panel(win, front.at(8.1), 2.6, 6.9, 9.2)
  for (const x of [-10, -3.5, 3.2]) {
    base.arch(trim, base.at(x), 5.4, 1.6, 5.7, 0.7, detail ? 10 : 6, 0.03)
    base.arch(win, base.at(x), 4.7, 1.6, 5.2, 0.55, detail ? 10 : 6, 0.06)
  }
  if (detail) {
    K.box(trim, -33.8, yS - 0.75, 9.4, yS - 0.6, 6.55, 6.8, trim)
  }

  // The chimney: battered foot, a column of balconies, a tapering stack.
  const cS = -26.7, cN = -23.4
  K.box(wall, 10, -25.7, 13.3, -20, 0, 25.4); K.hip(slate, dark, [[9.7, -26.1, 13.4, -20, 25.7], [9.7, -21, 13.4, -20, 27]])
  const wide = new Face(K, [10, -25.7], [13.3, -25.7])
  for (const z of [14, 17.2, 20.4, 23.6]) { wide.panel(trim, 1.6, 3.2, z + 1, z + 1.3, 0.025); wide.panel(win, 1.6, 2.9, z - 1, z + 1) }
  K.loft(stone, [[9.2, cS - 0.3, 18.9, cN, 0], [10.1, cS - 0.05, 18.7, cN, 11.8], [10.2, cS, 18.7, cN, 13.1]], stone)
  K.box(stone, 13.1, cS, 18.7, cN, 13, 27, stone)
  K.loft(stone, [[14.2, cS, 18.7, cN, 27], [15, cS + 0.2, 18.5, cN - 0.2, 33.2]], stone)
  const ch = new Face(K, [9.2, cS], [18.7, cS])
  for (const z of [13.4, 16.6, 19.8, 23]) {
    const d = ch.at(15.9)
    ch.panel(dark, d, 2.35, z, z + 2, 0.05); ch.block(trim, d, 2.85, z + 2, z + 2.4, 0.12)
    if (detail) {
      ch.panel(win, d, 1.5, z + 0.1, z + 1.7, 0.06); ch.block(dark, d, 2.35, z + 0.95, z + 1.05, 0.12)
      for (let i = -3; i <= 3; i++) ch.panel(stone, d + i * 0.33, 0.07, z, z + 0.95, 0.08)
    }
  }
  ch.panel(dark, ch.at(11.7), 1.3, 9.8, 11.6, 0.1)
  if (detail) for (const x of [16.2, 17.5]) { K.prism(dark, Kit.arc(x, -25, 0.35, 0, 360, 8, true), 33.2, 33.9); K.prism(dark, Kit.arc(x, -25, 0.55, 0, 360, 8, true), 33.9, 34.05, dark) }

  // --- the round corner -------------------------------------------------------
  const cx = 25.8, cy = -18.2, rw = 7.1, N = detail ? 16 : 12
  // The wall is faceted so that every window lies flat on its own facet.
  const TURN = [-90, -79.5, -55.5, -34.5, -10.5, 10.5, 34.5, 55.5, 79.5, 90]
  const half = (r: number, z: number): V3[] => TURN.map((a) => { const [x, y] = Kit.arc(cx, cy, r, a, a, 1)[0]; return [x, y, z] })
  const sweep = (r: number, z: number): V3[] => Kit.arc(cx, cy, r, -90, 90, N).map(([x, y]) => [x, y, z])
  K.box(wall, 13.2, cy - rw, cx, cy + rw, 0, 22); K.box(stone, 18.6, cy - rw - 0.15, cx, cy, 0, 6.5, stone)
  K.skin(wall, half(rw, 6), half(rw, 22), false); K.skin(stone, half(rw + 0.15, 0), half(rw + 0.15, 6.5), false); K.skin(trim, half(rw + 0.15, 6.5), half(rw, 6.6), false)
  const re = rw + 0.8, eave: V3[] = [[13, cy - re, 0], ...sweep(re, 0), [13, cy + re, 0]]
  const at = (v: V3[], z: number) => v.map(([x, y]) => [x, y, z] as V3)
  K.skin(dark, at(eave, 21.8), at(eave, 22.15), false); K.cap(dark, eave.map(([x, y]) => [x, y] as XY), 21.8, false)
  const ring2: V3[] = [[13, cy - 5, 24.2], ...sweep(5, 24.2), [13, cy + 5, 24.2]]
  K.skin(slate, at(eave, 22.15), ring2, false); K.skin(slate, ring2, ring2.map((_, i) => [i === 0 || i === ring2.length - 1 ? 13 : cx - 0.6, cy, 27.9] as V3), false)
  finial(K, cx - 0.6, cy, 27.9)
  const flat = new Face(K, [13.2, cy - rw], [cx, cy - rw])
  /** The dining room's tall glazing under transoms. */
  const tall = (f: Face, d: number, w: number) => {
    f.panel(win, d, w, 6.8, 9.1); f.panel(win, d, w, 9.35, 10.2); f.panel(win, d, w, 10.45, 11.4); f.panel(trim, d, w + 0.4, 11.4, 11.75, 0.03)
  }
  for (const x of [20.2, 23.9]) { stack(flat, flat.at(x), R3); tall(flat, flat.at(x), 2.1) }
  pipes(flat, [flat.at(22.05)], 0.3, 21.8)
  for (let i = 1; i < 9; i++) {
    const on = (r: number) => new Face(K, ...(half(r, 0).slice(i - 1, i + 1).map(([x, y]) => [x, y]) as [XY, XY]))
    const f = on(rw), g = on(rw + 0.15), m = f.len / 2
    if (i % 2 === 0) {
      for (const z of R3) f.panel(win, m, 2.1, z - 1, z + 1)
      tall(f, m, 2.2)
      g.panel(trim, m, 2.7, 4.7, 5.5, 0.055); g.panel(win, m, 2.1, 1.5, 4.7)
    } else if (i > 1) {
      for (const q of [-0.68, 0.68]) { for (const z of R3) f.panel(win, m + q, 0.65, z - 1, z + 1); f.panel(win, m + q, 0.65, 6.8, 10.2); f.panel(win, m + q, 0.65, 10.45, 11.4) }
      f.panel(trim, m, 2.3, 11.4, 11.75, 0.03)
      if (detail) f.block(dark, m, 0.2, 0.3, 21.8, 0.2)
    }
    if (detail) for (const d of [0, f.len]) f.block(wall, d, 0.34, 6.6, 21.7, 0.24)
  }
  if (detail) for (const z of [11.75, 21.4]) K.skin(trim, half(rw + 0.1, z), half(rw + 0.1, z + 0.25), false)

  // --- middle arm ---------------------------------------------------------------
  const mE = 23.5, mW = 3.6
  K.box(wall, mW, -12, mE, 38.5, 0, 18.7); K.box(wall, mW + 0.7, -12, mE - 0.7, 32, 18.7, 21.9)
  K.hip(slate, dark, [[mW - 0.6, -6.2, mE + 0.6, 39.2, 18.6], [mW + 0.8, -6.2, mE - 0.8, 37, 19.7], [8.5, -6.2, 18.6, 31.5, 23]])
  K.box(wall, 18, -12, mE, -6.2, 0, 21.9)
  K.hip(slate, dark, [[mW - 0.1, -12, mE + 0.3, 32.6, 22.1], [8.4, -12, 18.8, 29.6, 23.9], [13.7, -12, 13.7, 23.5, 28.6]])
  finial(K, 13.7, 23.5, 28.6)
  // Three gabled dormers over the entrance.
  for (const y of [8.9, 4.4, 0.3]) {
    K.box(wall, mW - 0.05, y - 1.35, 8, y + 1.35, 18.6, 23)
    K.gable(slate, [[y - 1.6, 22.9], [y, 24.5], [y + 1.6, 22.9]], mW - 0.35, 10.4, true, { wall, verge: trim, z0: 22.4, a: true, w: 0.3 })
    const f = new Face(K, [mW - 0.05, y + 1.35], [mW - 0.05, y - 1.35]); stack(f, 1.35, [20.9], 1.6, 1.8)
  }
  const east = new Face(K, [mE, -12], [mE, 14.4]), eastUp = new Face(K, [mE - 0.7, -12], [mE - 0.7, 14.4]), eb = [-8.4, -4.4, -0.4, 3.6, 7.6, 11.4]
  for (const y of eb) { stack(east, east.at(y), y < -6 ? R3 : [13.9, 17.1]); east.panel(trim, east.at(y), 3, 9.9, 10.25, 0.06); east.panel(win, east.at(y), 2.5, 5.6, 9.9) }
  band(eastUp, eb.slice(1).map((y) => eastUp.at(y)), 20.55); pipes(east, [east.at(-6.4), east.at(1.6), east.at(9.6)], 5.4, 18.4)
  const west = new Face(K, [mW, 38.5], [mW, yN]), wUp = new Face(K, [mW + 0.7, 32], [mW + 0.7, yN]), wb = [35, 31, 27, 23, 19, 15, 11, 7, 3, -1]
  for (const y of wb) { stack(west, west.at(y), y < 11 && y > 2 ? [14, 17] : [10.7, 13.9, 17.1]) }
  band(wUp, [27, 23, 19, 15].map((y) => wUp.at(y)), 20.55)
  west.panel(trim, west.at(5), 4.6, 5, 9.4, 0.03); west.panel(win, west.at(5), 3.8, 5, 8.6)
  const north = new Face(K, [mE, 38.5], [mW, 38.5])
  for (const x of [6.4, 10.4, 14.4, 18.4]) stack(north, north.at(x), [10.7, 13.9, 17.1])
  // The back of the north-west arm.
  const back = new Face(K, [13.2, yN], [-50.4, yN]), backUp = new Face(K, [13.2, yN - 0.7], [-38.8, yN - 0.7])
  for (let x = 0.8; x > -50; x -= BAY) { stack(back, back.at(x), x < -26 ? R3 : [7.5, 10.7, ...R3]); if (x > -38) band(backUp, [backUp.at(x)], 23.75) }
  const endW = new Face(K, [-50.4, yN], [-50.4, -21.9])
  for (const y of [-7.5, -11.4, -15.3, -19.2]) stack(endW, endW.at(y), [...R3, 23.5])

  // Octagonal bay where the east wing starts.
  const oct = (r: number, z: number): V3[] => Kit.arc(25.2, 18.4, r, 22.5, 382.5, 8, true).map(([x, y]) => [x, y, z])
  K.skin(wall, oct(4.6, 0), oct(4.6, 22)); K.skin(dark, oct(5.4, 21.8), oct(5.4, 22.1)); K.cap(dark, oct(5.4, 0).map(([x, y]) => [x, y] as XY), 21.8, false)
  K.skin(slate, oct(5.4, 22.1), oct(2.7, 23.9)); K.skin(slate, oct(2.7, 23.9), oct(0, 26.4)); finial(K, 25.2, 18.4, 26.3)
  const o = oct(4.6, 0)
  for (const i of [5, 6, 7]) {
    const f = new Face(K, [o[i][0], o[i][1]], [o[(i + 1) % 8][0], o[(i + 1) % 8][1]])
    stack(f, f.len / 2, [10.7, ...R3], i === 6 ? 1.9 : 1.6)
  }

  // --- east wing ------------------------------------------------------------------
  E.box(wall, 0, -0.2, 42.2, 19.3, 0, 15.3); E.box(wall, 0, 0.5, 40, 18.6, 15.3, 18.6)
  E.hip(slate, dark, [[0, -0.9, 42.9, 20, 15.2], [0, 0.6, 41, 18.5, 16.3]])
  E.hip(slate, dark, [[1.5, -0.2, 40.4, 19.3, 18.8], [-1, 5, 38, 15, 20.3], [-4, 9.7, 32.6, 9.7, 25.2]])
  finial(E, 32.6, 9.7, 25.2)
  E.box(wall, 27.6, -0.8, 37, 0.6, 0, 18.6); E.box(wall, 37, -0.8, 42.2, 0.6, 0, 15.2)
  E.box(wall, 31.2, 18.5, 37, 19.9, 0, 18.4); E.box(wall, 37, 18.5, 42.2, 19.9, 0, 15.2)
  E.gable(slate, [[27.4, 18.8], [32, 22.8], [37, 19.4], [42.9, 15.1]], -0.8, 10, false, { wall, verge: trim, z0: 14.9, a: true })
  E.gable(slate, [[31, 18.6], [35.6, 20.7], [42.9, 15.1]], 9, 19.9, false, { wall, verge: trim, z0: 14.9, b: true })
  const sf = new Face(E, [0, -0.2], [42.2, -0.2]), su = new Face(E, [0, 0.5], [42.2, 0.5]), sb = [7.4, 11.1, 14.8, 18.5, 22.2, 25.9]
  for (const s of sb) { stack(sf, s, [13.4]); sf.panel(win, s, 2.2, 8, 10.6) }
  band(su, sb, 17.1); pipes(sf, [9.25, 16.65, 24], 5.4, 15)
  const sg = new Face(E, [0, -0.8], [42.2, -0.8])
  for (const s of [30.2, 34]) { stack(sg, s, [13.4, 16.6]); sg.panel(win, s, 2.2, 8.6, 10.9) }
  stack(sg, 37.8, [13.4]); sg.panel(win, 37.8, 2.2, 8.8, 10.9)
  const nf = new Face(E, [42.2, 19.3], [0, 19.3]), nu = new Face(E, [42.2, 18.6], [0, 18.6])
  for (const s of [3.7, ...sb]) stack(nf, 42.2 - s, [10.2, 13.4])
  band(nu, [3.7, ...sb].map((s) => 42.2 - s), 17.1)
  const ef = new Face(E, [42.2, -0.2], [42.2, 19.3])
  for (const t of [3, 7.4, 11.8, 16.2]) stack(ef, ef.at(t), [13.2])
  stack(new Face(E, [42.2, 19.9], [0, 19.9]), 42.2 - 35.6, [13.4, 16.6])

  // --- pavilion and its link --------------------------------------------------------
  const fl = 7, pe = 12.1, ap = (r: number, z: number, n = N): V3[] => Kit.arc(0, 0, r, 90, 270, n).map(([x, y]) => [x, y, z])
  const plan = (r: number): XY[] => [...ap(r, 0).map(([x, y]) => [x, y] as XY), [12.5, -r], [12.5, r]]
  W.prism(stone, plan(7.4), 0, fl, stone)
  const inner: XY[] = [...ap(5.2, 0, 6).map(([x, y]) => [x, y] as XY), [0, -7.2], [12.3, -7.2], [12.3, 7.2], [0, 7.2]]
  W.prism(wall, inner, fl, pe)
  const roofRing = plan(8.1).map(([x, y]) => [x, y, pe] as V3)
  W.skin(dark, at(roofRing, pe - 0.35), roofRing); W.cap(dark, plan(8.1), pe - 0.35, false)
  W.skin(slate, roofRing, roofRing.map(([x]) => [x > 1 ? 4.2 : -0.4, 0, 18.3] as V3))
  finial(W, -0.4, 0, 18.3); finial(W, 4.2, 0, 18.3)
  // Columns round the open end, tall glazing behind them.
  for (let i = 0; i <= 8; i++) {
    const [x, y] = Kit.arc(0, 0, 6.8, 92, 268, 8)[i], q = 0.42
    if (detail) { W.prism(trim, Kit.arc(x, y, q, 0, 360, 8, true), fl, pe - 0.3); W.box(trim, x - 0.6, y - 0.6, x + 0.6, y + 0.6, fl, fl + 0.4, trim) } else W.box(trim, x - q, y - q, x + q, y + q, fl, pe - 0.3)
  }
  for (const a of [105, 135, 165, 195, 225, 255]) { const [p, q] = Kit.arc(0, 0, 5.2, a - 15, a + 15, 1), f = new Face(W, p, q); f.panel(win, f.len / 2, 1.9, fl + 0.2, 11.2) }
  const pf = new Face(W, [0, -7.2], [12.3, -7.2])
  const tiers = (f: Face, d: number, w: number, z0: number) => {
    f.panel(trim, d, w + 0.5, 11.2, 11.55, 0.03); f.panel(win, d, w, z0, 9); f.panel(win, d, w, 9.25, 10.1); f.panel(win, d, w, 10.35, 11.2)
  }
  for (const d of [2.2, 6.1, 10]) tiers(pf, d, 2.6, fl + 0.2)
  W.box(wall, 12, -4.4, 33, 5, 0, pe - 0.1); W.box(stone, 12, -4.6, 33, 0, 0, 5.4, stone)
  W.hip(slate, dark, [[8, -5.2, 34, 5.8, pe], [8, 0.3, 34, 0.3, 14.9]])
  const lf = new Face(W, [12, -4.4], [33, -4.4])
  for (const d of [2.6, 6.2, 9.8, 13.4]) { tiers(lf, d, 2.6, 5.8); if (detail) for (const q of [-1.8, 1.8]) lf.block(wall, d + q, 0.6, 5.4, 11.7, 0.3) }
  // Flat roofs behind the pavilion and along the service side.
  K.prism(wall, [[-53.1, -18.4], [-58.6, -22.2], [-53.6, -30.2], [-38, -30.2], [-33, -26], [-33, -18.4]], 0, 12.2, trim)
  K.box(wall, -53.1, -19, -50.4, -1.8, 0, 10.2, trim); K.box(wall, -50.4, -4.2, -26, -1.8, 0, 10.2, trim)

  // --- entrance canopy: a hipped roof turned on the drive, and the way in ------------
  const C = new Kit(-11.4, 12.2, 41)
  for (const x of [-4.4, 4.4]) for (const y of [-4.4, 4.4]) C.box(stone, x - 0.7, y - 0.7, x + 0.7, y + 0.7, 4.5, 9.4)
  C.hip(slate, dark, [[-5.9, -5.9, 5.9, 5.9, 9.8], [-3, -3, 3, 3, 12.4], [0, 0, 0, 0, 15]], undefined, 0.6)
  if (detail) finial(C, 0, 0, 14.9)
  K.box(dark, -7.6, 3.6, mW, 6.8, 8.1, 8.5, slate); K.poly(dark, [[-7.6, 3.6, 8.1], [-7.6, 6.8, 8.1], [mW, 6.8, 8.1], [mW, 3.6, 8.1]])
  for (const y of [3.9, 6.2]) K.box(stone, -2.2, y, -1.8, y + 0.4, 4.6, 8.1)

  return [
    { part: wall, material: spec(STUCCO) }, { part: slate, material: spec(SLATE) }, { part: stone, material: spec(FIELDSTONE) },
    { part: dark, material: spec(DARK) }, { part: trim, material: spec(PALETTE.trim) }, { part: win, material: spec(PALETTE.window) },
  ]
}

if (import.meta.main) await save('avl-inn-on-biltmore', build)
