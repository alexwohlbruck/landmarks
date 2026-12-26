/**
 * Thomas Wolfe House, the "Old Kentucky Home" boarding house (1883, enlarged
 * 1885-89 and 1916), 48 Spruce Street / 52 North Market Street, Asheville,
 * North Carolina — original procedural geometry, CC0-1.0.
 * bun generators/avl-thomas-wolfe-house.ts writes
 * models/avl-thomas-wolfe-house.glb (low) and .detail.glb (detail).
 *
 * Map frame: x east, y north, z up, metres. Anchor = area centroid of OSM
 * way/422041790, -82.550888 35.597675; bearing -14.39 (its walls). The front
 * faces east. y = 0 is the ground at the west (rear) side, the lowest the
 * house touches; the front lawn stands about 2.2 m higher. Elevation 0.
 *
 * Identity: the rambling slate roofs (a tall hip, gables to the south and
 * over the front bay, low hipped wings behind); the wraparound front porch;
 * the yellow clapboard with cream trim; the two-storey bay under its gable
 * and the open balcony beside it; the rear standing on tall brick posts.
 *
 * Evidence
 * - OSM way/422041790 (this house only; the visitor centre behind it is
 *   way/490448522 and is not modelled).
 * - USGS 3DEP lidar NC_Phase5_Buncombe_2017 (2017 flight), classed building
 *   returns read in this frame. z in this code = NAVD88 - 664.84. The lidar
 *   sits about 1.4 m south and 0.4 m east of the outline; positions follow
 *   OSM. MEASURED: every ridge and eave: hip 13.9, south gables 12.8, front
 *   bay gable 12.65, main eaves 10.2, rear wings 9.8 rising to 11, sunroom
 *   9.1, porch 6.2, chimney tops, and the ground round the house.
 * - North Carolina Orthoimagery Program aerial (NC OneMap, public): the plan
 *   of ridges and valleys, chimney positions, slate colour.
 * - Terrain: Mapterhorn z15, 665.4 m at the rear, 667.4 m in front.
 * - Photos (Wikimedia Commons), storey, window and porch heights scaled from
 *   them against the lidar's eaves (ESTIMATED, about 0.2 m):
 *   "Thomas Wolfe Memorial, Asheville, NC (...)", Warren LeMay, CC0:
 *     39779387013 east front, 39779386643 north-east, 39779386343 south-east,
 *     39779386213 south, 39779385883 south-west;
 *   "Thomas Wolfe Memorial Asheville 3 / 6 / 7 / 8.jpg", Stilfehler,
 *     CC BY-SA 4.0: south-east, north-west, west, south-west.
 *
 * Doubts: the open undercroft's inner walls, and the court between the two
 * rear wings, are half hidden by a tree and drawn plain.
 * Left out: stained-glass sashes, scroll brackets on window frames, rocking
 * chairs, the wheelchair lift, gutters, and the porch's green ceiling (it
 * would take a seventh material and is only seen from below).
 * Night: windows glow; no floodlighting is known.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { Face, save } from './avl-city-hall'
import { quadO, triO } from './nash-tennessee-state-capitol'

export type XY = [number, number]
export type Side = 'E' | 'W' | 'N' | 'S'

/** A closed box; `open` leaves out its underside. */
export function bx(p: Part, x0: number, y0: number, x1: number, y1: number, z0: number, z1: number, open = false) {
  const r: XY[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
  poly(p, r, z0, z1, open)
}
/** A convex counter-clockwise outline as a solid. */
export function poly(p: Part, r: XY[], z0: number, z1: number, open = false) {
  r.forEach((a, i) => { const b = r[(i + 1) % r.length]; p.quad([...a, z0], [...b, z0], [...b, z1], [...a, z1]) })
  p.cap(r.map(([x, y]) => [x, y, z1] as V3), true)
  if (!open) p.cap(r.map(([x, y]) => [x, y, z0] as V3), false)
}

/** The wall of side `s` standing at coordinate `at`; `t` on it is the world x or y. */
export class Wall {
  readonly f: Face
  private readonly k: number
  constructor(s: Side, at: number) {
    const n: XY = s === 'E' ? [1, 0] : s === 'W' ? [-1, 0] : s === 'N' ? [0, 1] : [0, -1]
    this.f = new Face(s === 'E' || s === 'W' ? [at, 0] : [0, at], n)
    this.k = s === 'E' || s === 'S' ? 1 : -1
  }
  panel(p: Part, a: number, b: number, z0: number, z1: number, out: number) {
    const [u, v] = [a * this.k, b * this.k].sort((x, y) => x - y)
    this.f.panel(p, u, v, z0, z1, out)
  }
  box(p: Part, a: number, b: number, z0: number, z1: number, o0: number, o1: number) {
    const [u, v] = [a * this.k, b * this.k].sort((x, y) => x - y)
    this.f.box(p, u, v, z0, z1, o0, o1, o0 > 0.01)
  }
}

export type Roof = {
  axis: 'x' | 'y'
  /** Extent along the ridge, eave edge to eave edge. */
  a0: number; a1: number
  /** The cross-section, one eave over the ridge to the other: (across, height). */
  prof: XY[]
  /** At each end: `hip` draws the ridge in by that much, `gable` sets the wall back under the verge, neither leaves it open inside another roof. */
  e0: { hip?: number; gable?: number }; e1: { hip?: number; gable?: number }
  /** Depth of the eave board. */
  t?: number
}
/** A pitched roof with its eave boards, soffit and gable walls. */
export function roof(slate: Part, trim: Part, wall: Part, o: Roof) {
  const t = o.t ?? 0.25, P = (a: number, b: number, z: number): V3 => (o.axis === 'x' ? [a, b, z] : [b, a, z])
  const dir = (a: number, b: number, z: number) => P(a, b, z)
  const top = o.prof.reduce((m, q, i) => (q[1] > o.prof[m][1] ? i : m), 0), n = o.prof.length
  const at = (i: number, end: 0 | 1) => {
    const e = end ? o.e1 : o.e0, d = i === top ? e.hip ?? 0 : 0
    return end ? o.a1 - d : o.a0 + d
  }
  for (let i = 0; i < n - 1; i++) {
    const [b0, z0] = o.prof[i], [b1, z1] = o.prof[i + 1]
    quadO(slate, P(at(i, 0), b0, z0), P(at(i, 1), b0, z0), P(at(i + 1, 1), b1, z1), P(at(i + 1, 0), b1, z1), dir(0, z0 < z1 ? -0.5 : 0.5, 1))
  }
  // eave boards along both long sides
  for (const [[b, z], s] of [[o.prof[0], -1], [o.prof[n - 1], 1]] as [XY, number][]) quadO(trim, P(o.a0, b, z - t), P(o.a1, b, z - t), P(o.a1, b, z), P(o.a0, b, z), dir(0, s, 0))
  const [bl, zl] = o.prof[0], [br, zr] = o.prof[n - 1]
  quadO(trim, P(o.a0, bl, zl - t), P(o.a1, bl, zl - t), P(o.a1, br, zr - t), P(o.a0, br, zr - t), [0, 0, -1])
  for (const [e, a, s] of [[o.e0, o.a0, -1], [o.e1, o.a1, 1]] as [Roof['e0'], number, number][]) {
    if (e.hip !== undefined) {
      quadO(trim, P(a, bl, zl - t), P(a, br, zr - t), P(a, br, zr), P(a, bl, zl), dir(s, 0, 0))
      for (let i = 0; i < n - 1; i++) if (i !== top && i + 1 !== top) throw new Error('a hip end needs a three-point section')
      triO(slate, P(a, bl, zl), P(a, br, zr), P(a - s * e.hip, ...o.prof[top]), dir(s, 0, 1))
      continue
    }
    if (e.gable === undefined) continue // buried in another roof
    const back = a - s * e.gable, base = Math.min(zl, zr) - t
    for (let i = 0; i < n - 1; i++) {
      const [b0, z0] = o.prof[i], [b1, z1] = o.prof[i + 1]
      quadO(trim, P(a, b0, z0 - t), P(a, b1, z1 - t), P(a, b1, z1), P(a, b0, z0), dir(s, 0, 0)) // verge board
      quadO(trim, P(a, b0, z0 - t), P(a, b1, z1 - t), P(back, b1, z1 - t), P(back, b0, z0 - t), dir(0, 0, -1)) // its soffit
      quadO(wall, P(back, b0, base), P(back, b1, base), P(back, b1, z1 - t), P(back, b0, z0 - t), dir(s, 0, 0))
    }
  }
}

/** A brick chimney with a corbelled cap. */
export function chimney(p: Part, x: number, y: number, w: number, d: number, z0: number, z1: number, flues = false) {
  bx(p, x - w / 2, y - d / 2, x + w / 2, y + d / 2, z0, z1 - 0.75, true)
  bx(p, x - w / 2 - 0.12, y - d / 2 - 0.12, x + w / 2 + 0.12, y + d / 2 + 0.12, z1 - 0.95, z1 - 0.7)
  if (!flues) return bx(p, x - w / 2, y - d / 2, x + w / 2, y + d / 2, z1 - 0.7, z1, true)
  const g = 0.05, alongX = w > d
  for (const s of [-1, 1]) {
    const [cx, cy] = alongX ? [x + s * (w / 4 + g / 2), y] : [x, y + s * (d / 4 + g / 2)]
    const [hw, hd] = alongX ? [w / 4 - g, d / 2 - 0.04] : [w / 2 - 0.04, d / 4 - g]
    bx(p, cx - hw, cy - hd, cx + hw, cy + hd, z1 - 0.7, z1, true)
  }
}

/** A handrail on balusters from a to b, floor at z. */
export function railing(p: Part, a: XY, b: XY, z: number, detail: boolean, h = 0.85) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L
  const bar = (s0: number, s1: number, z0: number, z1: number, w: number) => {
    const q = (s: number, o: number): XY => [a[0] + ux * s - uy * o, a[1] + uy * s + ux * o]
    poly(p, [q(s0, -w), q(s1, -w), q(s1, w), q(s0, w)], z0, z1)
  }
  const e = detail ? 0.05 : 0.08
  bar(0, L, z + h - 0.12, z + h, e + 0.01)
  bar(0, L, z + 0.1, z + 0.2, e)
  const n = Math.max(2, Math.round(L / (detail ? 0.26 : 0.75)))
  for (let i = 1; i < n; i++) bar((L * i) / n - e * 0.6, (L * i) / n + e * 0.6, z + 0.2, z + h - 0.12, e * 0.6)
}

/** Lowest map ground under the house, in the lidar datum used below. */
const GROUND = 0.5
const FLOOR = 3.6

function build(detail: boolean) {
  Face.lite = !detail
  const clap = new Part(), trim = new Part(), slate = new Part(), win = new Part(), brick = new Part(), dark = new Part()
  const EAVE = 10.2

  /** Sash windows in a cream frame with a hood. */
  const sash = (w: Wall, t: number, z0: number, z1: number, width = 0.95, lights = 1, hood = true) => {
    const h = (width * lights + 0.18 * (lights - 1)) / 2
    if (detail) {
      w.box(trim, t - h - 0.2, t + h + 0.2, z0 - 0.15, z1 + 0.2, 0, 0.07)
      if (hood) w.box(trim, t - h - 0.32, t + h + 0.32, z1 + 0.2, z1 + 0.36, 0, 0.2)
      w.box(trim, t - h - 0.28, t + h + 0.28, z0 - 0.25, z0 - 0.12, 0, 0.14)
    } else w.panel(trim, t - h - 0.22, t + h + 0.22, z0 - 0.22, z1 + 0.26, 0.05)
    for (let i = 0; i < lights; i++) {
      const c = t - h + width / 2 + i * (width + 0.18)
      w.panel(win, c - width / 2, c + width / 2, z0, z1, detail ? 0.1 : 0.09)
      if (detail) w.box(dark, c - width / 2, c + width / 2, (z0 + z1) / 2 - 0.04, (z0 + z1) / 2 + 0.04, 0.1, 0.13)
    }
  }
  /** A ribbon of steel casements. */
  const ribbon = (w: Wall, a: number, b: number, z0: number, z1: number, n: number) => {
    w.panel(trim, a - 0.12, b + 0.12, z0 - 0.12, z1 + 0.12, 0.04)
    w.panel(win, a, b, z0, z1, 0.08)
    for (let i = 1; i < n; i++) w.box(dark, a + ((b - a) * i) / n - 0.05, a + ((b - a) * i) / n + 0.05, z0, z1, 0.08, 0.12)
    if (detail) w.box(dark, a, b, (z0 + z1) / 2 - 0.03, (z0 + z1) / 2 + 0.03, 0.08, 0.11)
  }
  /** Frieze under an eave with its brackets, and a cream sill board at the floor. */
  const frieze = (w: Wall, a: number, b: number, z: number, out = 0.32, corners = true) => {
    w.box(trim, a, b, z - 0.42, z, 0, 0.08)
    if (!detail) return
    const n = Math.max(1, Math.round((b - a) / 0.95))
    for (let i = 0; i <= n; i++) { const t = a + 0.12 + ((b - a - 0.24) * i) / n; w.box(trim, t - 0.08, t + 0.08, z - 0.36, z, 0.08, out) }
    if (corners) for (const [u, v] of [[a, a + 0.2], [b - 0.2, b]]) w.box(trim, u, v, FLOOR, z - 0.42, 0, 0.06)
  }
  const skirt = (w: Wall, a: number, b: number) => w.box(trim, a, b, FLOOR - 0.25, FLOOR + 0.05, 0, 0.08)
  /** The paired louvres in a gable. */
  const louvre = (w: Wall, t: number, z: number) => {
    w.box(trim, t - 0.72, t + 0.72, z - 0.12, z + 0.95, 0, 0.07)
    for (const s of [-1, 1]) w.panel(dark, t + s * 0.31 - 0.24, t + s * 0.31 + 0.24, z, z + 0.8, 0.1)
    if (detail) w.box(trim, t - 0.8, t + 0.8, z + 0.95, z + 1.07, 0, 0.16)
  }

  // ------------------------------------------------------------ walls on their foundations
  // the front block, solid to the ground
  bx(clap, 0, -5.5, 7.6, 6.7, FLOOR, EAVE, true)
  bx(clap, 7.5, 2.4, 9.8, 6.7, FLOOR, EAVE, true) // the parlour behind the bay
  bx(trim, 0, -5.45, 7.55, 6.65, GROUND, FLOOR, true)
  bx(trim, 7.5, 2.45, 9.75, 6.65, GROUND, FLOOR, true)
  // the dining-room block and its south gable
  bx(clap, -5.9, -7.9, -1.0, 2.3, FLOOR, EAVE, true)
  bx(clap, -1.0, -5.4, 0.1, 2.3, FLOOR, EAVE, true)
  bx(trim, -5.85, -7.85, 0.1, 2.3, GROUND, FLOOR, true)
  // the south-west wing, standing on posts
  bx(clap, -11.6, -7.6, -5.8, -2.2, FLOOR, 9.75)
  // the north wing: a sleeping porch upstairs; its west half stands on posts
  bx(clap, -7.9, 1.4, 5.4, 10.2, FLOOR, 9.7)
  bx(trim, -4.3, 2.2, 5.35, 10.15, GROUND, FLOOR, true)
  // the enclosed south sunroom
  bx(clap, -0.8, -10.6, 3.7, -5.4, FLOOR, 9.0, true)
  bx(trim, -0.75, -10.55, 3.65, -5.4, GROUND, FLOOR, true)
  // the closet in the rear court, down to the ground
  bx(clap, -10.3, -2.25, -5.8, 1.3, FLOOR, 5.95, true)
  bx(trim, -10.25, -2.2, -5.8, 1.25, GROUND, FLOOR, true)
  bx(trim, -10.6, -2.3, -5.8, 1.45, 5.95, 6.15)

  // ------------------------------------------------------------ roofs
  const gab = (c: number, h: number, ze: number, zr: number): XY[] => [[c - h, ze], [c, zr], [c + h, ze]]
  roof(slate, trim, clap, { axis: 'y', a0: -5.2, a1: 7.2, prof: gab(3.7, 4.4, EAVE, 13.9), e0: { hip: 3.6 }, e1: { hip: 3.7 } })
  roof(slate, trim, clap, { axis: 'x', a0: 3, a1: 10.2, prof: gab(2.0, 2.6, EAVE, 12.4), e0: {}, e1: { hip: 2.4 } })
  roof(slate, trim, clap, { axis: 'x', a0: 3, a1: 10.25, prof: gab(4.5, 2.7, EAVE, 12.6), e0: {}, e1: { hip: 0.3 } })
  roof(slate, trim, clap, { axis: 'x', a0: 6, a1: 11.7, prof: gab(4.45, 2.1, 10.3, 12.7), e0: {}, e1: { gable: 0.55 } })
  roof(slate, trim, clap, { axis: 'y', a0: -6.1, a1: -1, prof: gab(4.5, 3.6, EAVE, 12.8), e0: { gable: 0.55 }, e1: {} })
  roof(slate, trim, clap, { axis: 'x', a0: -3.4, a1: 3.6, prof: [[-5.4, 10.53], [-2.6, 12.85], [0.6, EAVE]], e0: {}, e1: {}, t: 0.36 })
  roof(slate, trim, clap, { axis: 'y', a0: -8.5, a1: 2.8, prof: gab(-3.4, 2.9, EAVE, 12.8), e0: { gable: 0.55 }, e1: { gable: 0.45 } })
  roof(slate, trim, clap, { axis: 'x', a0: -12.1, a1: -5.85, prof: gab(-5.0, 3.35, 9.85, 10.95), e0: { hip: 3.3 }, e1: {} })
  roof(slate, trim, clap, { axis: 'x', a0: -8.4, a1: 5.9, prof: gab(5.8, 4.9, 9.8, 11.1), e0: { hip: 4.7 }, e1: { hip: 4.7 } })
  roof(slate, trim, clap, { axis: 'y', a0: -11.1, a1: -4.6, prof: gab(1.45, 2.75, 9.1, 9.85), e0: { hip: 2.6 }, e1: {} })
  chimney(brick, 4.9, -0.8, 0.75, 1.15, 11.5, 14.9)
  chimney(brick, 5.0, 4.3, 1.5, 0.85, 11.5, 14.9)
  chimney(brick, -3.6, -2.8, 1.5, 0.85, 11.5, 14.6)

  // ------------------------------------------------------------ the south gables
  const S1 = new Wall('S', -5.5), S2 = new Wall('S', -7.9)
  frieze(S1, 3.75, 7.6, EAVE - 0.25)
  sash(S1, 5.9, 7.4, 9.1, 0.95)
  louvre(new Wall('S', -5.55), 4.5, 10.75)
  frieze(S2, -5.9, -1.0, EAVE - 0.25)
  skirt(S2, -5.9, -0.8)
  louvre(new Wall('S', -7.95), -3.4, 10.75)
  sash(S2, -2.9, 7.3, 9.1, 0.95, 2)
  // the one-storey bay under it
  bx(clap, -5.2, -8.55, -1.3, -7.85, FLOOR, 6.75)
  bx(trim, -5.15, -8.5, -1.35, -7.8, GROUND, FLOOR, true)
  bx(trim, -5.45, -8.8, -1.05, -7.85, 6.75, 6.98)
  const B = new Wall('S', -8.55)
  frieze(B, -5.2, -1.3, 6.75, 0.22)
  skirt(B, -5.2, -1.3)
  sash(B, -3.25, 4.2, 6.1, 1.0, 2)
  const BF = new Wall('S', -8.5)
  for (const s of [-0.6, 0.6]) BF.panel(dark, -3.25 + s - 0.45, -3.25 + s + 0.45, 1.45, 2.95, 0.05)

  // ------------------------------------------------------------ the south-west wing
  const W1 = new Wall('W', -11.6), S3 = new Wall('S', -7.6), N3 = new Wall('N', -2.2)
  frieze(W1, -7.6, -2.2, 9.62); frieze(S3, -11.6, -5.9, 9.62); frieze(N3, -11.6, -5.9, 9.62)
  skirt(W1, -7.6, -2.2); skirt(S3, -11.6, -5.9); skirt(N3, -11.6, -10.3)
  for (const [a, b] of [[4.3, 6.2], [7.3, 9.0]]) { sash(W1, -5.0, a, b, 1.0); sash(S3, -9.6, a, b, 0.85) }
  sash(S3, -6.75, 7.3, 9.0, 0.85)
  for (const [x, y] of [[-11.3, -7.3], [-11.3, -5.0], [-8.9, -7.3], [-6.6, -7.3]] as XY[]) bx(trim, x - 0.28, y - 0.28, x + 0.28, y + 0.28, GROUND, FLOOR, true)
  bx(trim, -11.58, -3.6, -10.2, -2.25, GROUND, FLOOR, true)

  // ------------------------------------------------------------ the north wing, its bay and its rear porch
  const N1 = new Wall('N', 10.2), E1 = new Wall('E', 5.4), WU = new Wall('W', -7.9)
  frieze(N1, -7.9, 5.4, 9.55); frieze(E1, 6.7, 10.2, 9.55); frieze(WU, 1.4, 10.2, 9.55)
  skirt(N1, -7.9, 5.4); skirt(E1, 6.7, 10.2)
  sash(E1, 8.5, 4.3, 6.2)
  ribbon(E1, 7.1, 9.9, 7.75, 9.0, 4)
  ribbon(N1, 2.7, 5.1, 7.75, 9.0, 3)
  for (const x of [1.7, 0.8, -1.0, -1.9, -4.6]) sash(N1, x, 7.4, 8.95, 0.65, 1, false)
  for (const x of [-1.2, -3.0, -5.9]) sash(N1, x, 4.3, 6.1, 0.8, 1, false)
  for (const y of [2.6, 4.0, 5.2, 7.6]) sash(WU, y, 7.4, 8.95, 0.7, 1, false)
  // the hanging bay
  bx(clap, 0.0, 10.15, 2.9, 11.05, FLOOR, 6.5)
  bx(trim, -0.25, 10.15, 3.15, 11.3, 6.5, 6.75)
  const NB = new Wall('N', 11.05)
  skirt(NB, 0, 2.9); frieze(NB, 0, 2.9, 6.5, 0.2)
  sash(NB, 1.45, 4.2, 6.0, 0.85, 2)
  if (detail) for (const x of [0.15, 2.75]) for (const [d, z] of [[0.75, 3.35], [0.5, 3.1], [0.25, 2.85]]) bx(trim, x - 0.12, 10.14, x + 0.12, 10.15 + d, z - 0.02, z + 0.25)
  // the rear porch on brick posts: glazed at its north end, open to the south
  bx(trim, -10.2, 1.3, -7.8, 10.2, FLOOR - 0.3, FLOOR)
  bx(clap, -10.1, 7.4, -7.8, 10.1, FLOOR, 5.9, true)
  bx(trim, -10.4, 1.3, -7.8, 10.4, 5.9, 6.15)
  { // its roof falls to the west
    slate.quad([-10.4, 1.3, 6.16], [-7.85, 1.3, 6.5], [-7.85, 10.4, 6.5], [-10.4, 10.4, 6.16])
    trim.tri([-10.4, 1.3, 6.15], [-7.85, 1.3, 6.15], [-7.85, 1.3, 6.5])
    trim.tri([-7.85, 10.4, 6.15], [-10.4, 10.4, 6.15], [-7.85, 10.4, 6.5])
  }
  ribbon(new Wall('W', -10.1), 7.65, 9.85, 4.6, 5.65, 3)
  ribbon(new Wall('N', 10.1), -9.85, -8.15, 4.6, 5.65, 3)
  for (const y of [1.55, 4.4]) bx(trim, -10.1, y - 0.1, -9.9, y + 0.1, FLOOR, 5.9, true)
  railing(trim, [-10, 1.55], [-10, 4.4], FLOOR, detail); railing(trim, [-10, 4.4], [-10, 7.4], FLOOR, detail)
  sash(WU, 3.2, 4.2, 5.7, 0.8, 1, false)
  WU.panel(dark, 4.9, 5.8, FLOOR, 5.65, 0.06)
  for (const [x, y] of [[-9.9, 1.7], [-9.9, 4.4], [-9.9, 7.4], [-9.9, 9.9], [-7.6, 9.9], [-7.6, 6.4], [-5.8, 9.9]] as XY[]) bx(trim, x - 0.27, y - 0.27, x + 0.27, y + 0.27, GROUND, FLOOR - 0.1, true)
  // the court
  const WC = new Wall('W', -10.3)
  sash(WC, -0.4, 4.9, 5.5, 0.8, 1, false); WC.panel(win, -0.75, -0.05, 2.3, 3.0, 0.03)
  const WD = new Wall('W', -5.9)
  frieze(WD, -1.7, 0.9, EAVE - 0.25, 0.3, false); sash(WD, -0.4, 7.3, 9.0, 0.9)
  louvre(new Wall('N', 2.35), -3.4, 10.75)

  // ------------------------------------------------------------ the sunroom
  const SS = new Wall('S', -10.6), SE = new Wall('E', 3.7), SW = new Wall('W', -0.8)
  for (const [w, a, b, n] of [[SS, -0.55, 3.45, 5], [SE, -10.35, -6.1, 5], [SW, -10.35, -8.2, 3]] as [Wall, number, number, number][]) ribbon(w, a, b, 7.75, 8.75, n)
  SS.box(trim, -0.8, 3.7, 6.35, 6.65, 0, 0.06); SW.box(trim, -10.6, -7.9, 6.35, 6.65, 0, 0.06)
  ribbon(SS, -0.5, 1.25, 4.5, 6.2, 2); ribbon(SS, 1.65, 3.4, 4.5, 6.2, 2); ribbon(SW, -10.3, -8.3, 4.5, 6.2, 3)
  ribbon(SE, -10.35, -9.5, 4.1, 6.0, 1)
  skirt(SS, -0.8, 3.7); skirt(SW, -10.6, -7.9)

  // ------------------------------------------------------------ the parlour and its two-storey bay
  const N2 = new Wall('N', 6.7), E2 = new Wall('E', 9.8)
  frieze(N2, 5.4, 9.8, EAVE - 0.25); skirt(N2, 5.4, 9.8)
  E2.box(trim, 6.3, 6.7, EAVE - 0.67, EAVE - 0.25, 0, 0.08); if (detail) E2.box(trim, 6.5, 6.7, FLOOR, 9.55, 0, 0.06)
  sash(N2, 7.7, 4.3, 6.2, 0.9); sash(N2, 7.7, 7.4, 9.1, 0.9)
  const bay: XY[] = [[9.7, 2.7], [11.1, 3.4], [11.1, 5.5], [9.7, 6.2]]
  poly(clap, bay, FLOOR, 9.95, true)
  poly(trim, bay.map(([x, y], i) => [i === 1 || i === 2 ? x + 0.03 : x, y] as XY), GROUND, FLOOR, true)
  const ring = (z0: number, z1: number, o: number) => poly(trim, [[9.7, 2.7 - o * 1.1], [11.1 + o, 3.4 - o * 0.7], [11.1 + o, 5.5 + o * 0.7], [9.7, 6.2 + o * 1.1]], z0, z1)
  ring(FLOOR - 0.2, FLOOR + 0.08, 0.1); ring(4.05, 4.18, 0.1); ring(6.45, 6.62, 0.12); ring(7.3, 7.45, 0.1); ring(6.95, 7.08, 0.1)
  for (let i = 0; i < 3; i++) {
    const a = bay[i], b = bay[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    const f = new Face([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], [(b[1] - a[1]) / L, -(b[0] - a[0]) / L])
    const c = i === 1 ? [-0.52, 0.52] : [0], w = i === 1 ? 0.78 : 0.86
    for (const [z0, z1] of [[4.3, 6.25], [7.55, 9.35]]) {
      f.box(trim, -L / 2 + 0.03, L / 2 - 0.03, z0 - 0.12, z1 + 0.18, 0, 0.05)
      for (const t of c) { f.panel(win, t - w / 2, t + w / 2, z0, z1, 0.08); if (detail) f.box(dark, t - w / 2, t + w / 2, z0 + (z1 - z0) * 0.52, z0 + (z1 - z0) * 0.52 + 0.07, 0.08, 0.11) }
    }
  }
  // the square gable over it, its corners bracketed out from the splays
  bx(trim, 9.7, 2.65, 11.13, 6.25, 9.6, 10.1)
  if (detail) {
    for (const y of [2.78, 6.12]) for (const [r, z] of [[0.55, 9.35], [0.3, 9.1]]) bx(trim, 11.1 - r, y - 0.1, 11.12, y + 0.1, z, 9.62)
    const G = new Wall('E', 11.13)
    for (let y = 2.9; y < 6.1; y += 0.29) G.panel(clap, y, y + 0.17, 9.72, 9.98, 0.02)
  }
  louvre(new Wall('E', 11.15), 4.45, 10.55)

  // ------------------------------------------------------------ the front wall, the balcony and the door
  const F = new Wall('E', 7.6)
  frieze(F, -5.5, -0.3, EAVE - 0.25)
  sash(F, -2.9, 7.4, 9.1); sash(F, -2.9, 4.0, 5.85, 1.0, 1, false)
  for (const s of [-1, 1]) F.panel(dark, -2.9 + s * 0.98 - 0.25, -2.9 + s * 0.98 + 0.25, 3.95, 5.9, 0.07)
  F.box(trim, 0.35, 1.75, FLOOR, 5.95, 0, 0.05); F.panel(dark, 0.55, 1.55, FLOOR, 5.75, 0.08)
  bx(trim, 7.6, -0.25, 9.75, 2.4, 6.7, 7.15) // the balcony floor
  bx(trim, 7.6, -0.25, 9.75, 2.4, 9.5, EAVE - 0.2)
  for (const [x, y] of [[9.6, -0.1], [9.6, 1.95], [7.7, -0.1]] as XY[]) bx(trim, x - 0.15, y - 0.15, x + 0.15, y + 0.15, 7.15, 9.5, true)
  bx(clap, 9.45, 2.1, 9.75, 2.4, 7.15, 9.5, true)
  railing(trim, [9.6, -0.1], [9.6, 1.95], 7.15, detail); railing(trim, [7.7, -0.1], [9.6, -0.1], 7.15, detail)
  sash(F, 1.05, 7.2, 9.0, 0.85, 1, false)
  if (detail) { const b = new Wall('E', 9.75), c = new Wall('S', -0.25); for (const y of [0, 0.75, 1.5, 2.2]) b.box(trim, y - 0.07, y + 0.07, 9.6, 9.95, 0, 0.25); for (const x of [8, 8.8, 9.5]) c.box(trim, x - 0.07, x + 0.07, 9.6, 9.95, 0, 0.25) }

  // ------------------------------------------------------------ the wraparound porch
  const PX = 11.3, PY = -9.3, PN = 2.35
  bx(trim, 7.5, PY, PX, PN, GROUND, FLOOR - 0.05, true); bx(trim, 3.7, PY, 7.5, -5.4, GROUND, FLOOR - 0.05, true)
  { // roof: slate falling to the east and south, a deep cream fascia under it
    const zi = 7.0, ze = 6.25, X = 11.75, Y = -9.75
    slate.quad([X, Y, ze], [X, PN + 0.15, ze], [7.6, PN + 0.15, zi], [7.6, -5.5, zi])
    slate.quad([3.7, Y, ze], [X, Y, ze], [7.6, -5.5, zi], [3.7, -5.5, zi])
    trim.quad([X, Y, 6.05], [X, PN + 0.15, 6.05], [X, PN + 0.15, ze], [X, Y, ze])
    trim.quad([3.7, Y, 6.05], [X, Y, 6.05], [X, Y, ze], [3.7, Y, ze])
    trim.quad([X, PN + 0.15, 6.05], [7.6, PN + 0.15, 6.05], [7.6, PN + 0.15, zi], [X, PN + 0.15, ze])
    trim.quad([7.6, Y, 6.05], [7.6, PN + 0.15, 6.05], [X, PN + 0.15, 6.05], [X, Y, 6.05])
    trim.quad([3.7, Y, 6.05], [3.7, -5.4, 6.05], [7.6, -5.4, 6.05], [7.6, Y, 6.05])
    bx(trim, PX - 0.3, PY, PX, PN, 5.75, 6.06); bx(trim, 3.7, PY, PX - 0.3, PY + 0.3, 5.75, 6.06)
  }
  const ex = PX - 0.17, sy = PY + 0.17
  const east = [sy, -5.7, -2.2, -0.35, 2.15], south = [4.0, 7.4]
  const post = (x: number, y: number, alongY: boolean, ends: number[]) => {
    bx(trim, x - 0.16, y - 0.16, x + 0.16, y + 0.16, FLOOR - 0.05, 5.8, true)
    // the curved brackets at the post's head
    for (const s of ends) for (const [d, z] of detail ? [[0.5, 5.6], [0.32, 5.42], [0.2, 5.2]] : [[0.42, 5.5]]) {
      if (alongY) bx(trim, x - 0.08, Math.min(y, y + s * (0.16 + d)), x + 0.08, Math.max(y, y + s * (0.16 + d)), z, 5.78)
      else bx(trim, Math.min(x, x + s * (0.16 + d)), y - 0.08, Math.max(x, x + s * (0.16 + d)), y + 0.08, z, 5.78)
    }
  }
  east.forEach((y, i) => post(ex, y, true, i === 0 ? [1] : i === east.length - 1 ? [-1] : [-1, 1]))
  south.forEach((x) => post(x, sy, false, [-1, 1].filter(s => x + s > 3.7)))
  railing(trim, [ex, -7.4], [ex, -5.7], FLOOR, detail); railing(trim, [ex, -5.7], [ex, -2.2], FLOOR, detail); railing(trim, [ex, -2.2], [ex, -0.95], FLOOR, detail)
  railing(trim, [4.0, sy], [7.4, sy], FLOOR, detail); railing(trim, [7.4, sy], [ex, sy], FLOOR, detail)
  for (const y of [-7.5, -0.95]) bx(trim, ex - 0.14, y - 0.14, ex + 0.14, y + 0.14, FLOOR - 0.05, 4.6, true)
  // two flights of steps down to the lawn, between low brick cheeks
  for (const [a, b] of [[-9.0, -7.7], [-0.7, 1.9]]) for (let i = 0; i < 3; i++) bx(trim, PX - 0.05, a, PX + 0.32 * (3 - i), b, GROUND, 2.98 + 0.2 * i, true)
  for (const y of [-0.95, 2.1]) bx(trim, PX - 0.05, y - 0.22, PX + 1.05, y + 0.22, GROUND, 3.5, true)
  sash(new Wall('S', -5.5), 5.9, 4.0, 5.85, 0.95, 1, false)

  const parts = [
    { part: clap, material: finish('wolfe-yellow-clapboard', 0xf0d588) },
    { part: trim, material: PALETTE.trim },
    { part: slate, material: finish('wolfe-slate', 0x77828d) },
    { part: win, material: PALETTE.window },
    { part: brick, material: finish('wolfe-chimney-brick', 0xb0705c) },
    { part: dark, material: finish('wolfe-dark-joinery', 0x4a4f57) },
  ]
  drop(parts, GROUND)
  return parts
}

/** Lowers a model built in its lidar datum so that `ground` becomes y = 0. */
export function drop(parts: { part: Part }[], ground: number) {
  for (const { part } of parts) for (let i = 1; i < part.pos.length; i += 3) part.pos[i] -= ground
}

if (import.meta.main) for (const detail of [false, true]) await save('avl-thomas-wolfe-house', 'Thomas Wolfe House', [35.597675, -82.550888], -14.39, build(detail), detail)
