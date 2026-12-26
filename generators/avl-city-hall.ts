/**
 * Asheville City Hall (1926-28, Douglas D. Ellington), 70 Court Plaza,
 * Asheville, North Carolina — original procedural geometry, CC0-1.0.
 * bun generators/avl-city-hall.ts writes models/avl-city-hall.glb (low) and
 * models/avl-city-hall.detail.glb (detail) from one builder.
 *
 * Map frame: x east, y north, z up, metres. Anchor = centroid of OSM
 * way/380236113, -82.54843 35.595473; bearing -14.8 (its walls, and lidar's).
 * The front looks west over Pack Square Park. y = 0 is the ground at the
 * south-east corner, the lowest the building touches; the park front stands
 * 13 m higher, on the uphill side. Elevation 0.
 *
 * Identity, in order: the stepped octagonal crown in rose-pink tile (two
 * roofs, two bands of green feathers, the open belfry of sixteen piers and
 * its frieze, the copper vent); the buff-to-rose brick shaft, cross-shaped at
 * the top with low chamfered corners; the three feathered stone buttresses
 * between pointed window pairs on each face; the pink marble base with its
 * three-arched loggia.
 *
 * Evidence
 * - OSM way/380236113 (34.5 x 37.4 m, no height).
 * - USGS 3DEP lidar NC_Phase5_Buncombe_2017 (2017 flight), 0.5 m, read in
 *   this frame; z in this code = NAVD88 - 655.78, and `settle` then lowers
 *   all but the feet 0.76 m to the map's own lowest ground. MEASURED: base parapet 23.0, its
 *   roof 21.6, half-width 18.5; corner blocks 42.0, roof 40.5; the four arms'
 *   parapets 48.0, half-width 15.5; the crown is a regular octagon: eaves
 *   50.5 at apothem 14.7, 53.3 at 9.7, band to 55.5, 57.3 at 6.1, band to
 *   59.7, belfry top 65.1 at 5.2, its roof 66.1 at 2.7, vent 68.1, tip 69.3.
 *   The lidar sits 1.8 m south of the OSM outline; the anchor follows OSM.
 *   OSM's outline is 2.5 m narrower east-west than lidar's base (37 m):
 *   lidar followed.
 * - Photos (Wikimedia Commons), window positions scaled from them against
 *   the lidar heights:
 *   "Asheville City Hall Top.jpg", "... Top 2.jpg", "... Top 3.jpg" and
 *   "Asheville City Hall 3.jpg" (Stilfehler, CC BY-SA 4.0): the crown close
 *   up, its tile colours, feathers, piers, buttresses and pointed windows;
 *   "Asheville City Hall, Asheville, NC (46691736032).jpg", "(46744658531)",
 *   "(46691727512)", "(46019891594)" (Warren LeMay, CC0): the front, the
 *   loggia and its lamps, the south-west and north-west sides;
 *   "Asheville City Hall, Court Plaza, Asheville, NC - 53418382957.jpg"
 *   (w_lemay, CC BY-SA 2.0): front elevation, used for the bay widths;
 *   "Asheville City Hall from Charlotte Street, Asheville, NC
 *   (28287225668)" (Warren LeMay, CC0): the south and east sides;
 *   "Asheville City Hall (March 2023).jpg", "(March 2023) 2.jpg" (DiscoA340,
 *   CC BY-SA 4.0): the floodlighting.
 * - USGS NAIP: the crown's plan and rose roof.
 * - Published: Ellington, 1926-28 (National Register, NRHP 76001307).
 * - ESTIMATED: loggia depth, moulding depths, the base's lower windows.
 * - Doubts: the north base is behind trees in every photo and repeats the
 *   south; the parking deck south of the base (which the map's terrain
 *   already carries as ground) is left out.
 *
 * Night: the brick is floodlit from the base's roof and the attic from the
 * setbacks; the belfry and the windows glow.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { cap, inset, parapetRoof, walls, type XY } from './chi-aon-center'

/** A wall seen from outside: t metres to the right of its centre, z up, `out` metres proud. */
export class Face {
  /** Low model: mouldings under 0.2 m deep are drawn as their front face and top only. */
  static lite = false
  constructor(readonly c: XY, readonly n: XY) {}
  P(t: number, z: number, out = 0): V3 {
    return [this.c[0] - this.n[1] * t + this.n[0] * out, this.c[1] + this.n[0] * t + this.n[1] * out, z]
  }
  panel(p: Part, t0: number, t1: number, z0: number, z1: number, out = 0.05) {
    p.quad(this.P(t0, z0, out), this.P(t1, z0, out), this.P(t1, z1, out), this.P(t0, z1, out))
  }
  /** A convex outline (t, z), counter-clockwise from outside, flat on the wall. */
  poly(p: Part, pts: XY[], out = 0.05) {
    for (let i = 1; i < pts.length - 1; i++) p.tri(this.P(...pts[0], out), this.P(...pts[i], out), this.P(...pts[i + 1], out))
  }
  /** The same outline as a solid from `o0` to `o1` out, open at the back. */
  prism(p: Part, pts: XY[], o0: number, o1: number, back = false) {
    this.poly(p, pts, o1)
    const shallow = Face.lite && !back && o1 - o0 <= 0.2
    pts.forEach((a, i) => {
      const b = pts[(i + 1) % pts.length]
      if (shallow && b[0] >= a[0] - 1e-6) return
      p.quad(this.P(...a, o0), this.P(...b, o0), this.P(...b, o1), this.P(...a, o1))
    })
    if (back) for (let i = 1; i < pts.length - 1; i++) p.tri(this.P(...pts[0], o0), this.P(...pts[i + 1], o0), this.P(...pts[i], o0))
  }
  box(p: Part, t0: number, t1: number, z0: number, z1: number, o0: number, o1: number, back = false) {
    this.prism(p, [[t0, z0], [t1, z0], [t1, z1], [t0, z1]], o0, o1, back)
  }
}

/** A band round a counter-clockwise ring, `out` proud of it, closed above and below. */
export function band(p: Part, ring: XY[], z0: number, z1: number, out: number) {
  const o = inset(ring, -out)
  walls(p, o, z0, z1)
  ring.forEach((a, i) => {
    const j = (i + 1) % ring.length, b = ring[j]
    p.quad([...o[i], z1], [...o[j], z1], [...b, z1], [...a, z1])
    p.quad([...a, z0], [...b, z0], [...o[j], z0], [...o[i], z0])
  })
}

/** Wall t0..t1 x z0..z1 pierced by round arches rising from z0, with reveals `deep`. */
function arcade(p: Part, f: Face, t0: number, t1: number, z0: number, z1: number, arches: { t: number; r: number; spring: number }[], deep: number, seg: number) {
  let at = t0
  for (const a of arches) {
    f.panel(p, at, a.t - a.r, z0, z1, 0)
    at = a.t + a.r
    const pts: XY[] = [[a.t - a.r, z0]]
    for (let i = 0; i <= seg; i++) pts.push([a.t - a.r * Math.cos((i / seg) * Math.PI), a.spring + a.r * Math.sin((i / seg) * Math.PI)])
    pts.push([a.t + a.r, z0])
    for (let i = 0; i < pts.length - 1; i++) {
      const [ta, za] = pts[i], [tb, zb] = pts[i + 1]
      if (tb - ta > 1e-6) p.quad(f.P(ta, za), f.P(tb, zb), f.P(tb, z1), f.P(ta, z1))
      p.quad(f.P(ta, za, 0), f.P(ta, za, -deep), f.P(tb, zb, -deep), f.P(tb, zb, 0))
    }
  }
  f.panel(p, at, t1, z0, z1, 0)
}

const FACES: XY[] = [[-1, 0], [0, -1], [1, 0], [0, 1]] // west (front), south, east, north
const K = Math.cos(Math.PI / 8)
const HALF = Math.tan(Math.PI / 8) // half a side of an octagon, per metre of apothem
/** A regular octagon with a face to each compass point of the frame. */
const oct = (ap: number): XY[] => Array.from({ length: 8 }, (_, i) => {
  const a = Math.PI / 8 + (i * Math.PI) / 4
  return [(ap / K) * Math.cos(a), (ap / K) * Math.sin(a)] as XY
})
const octFace = (i: number, ap: number) => {
  const a = (i * Math.PI) / 4, n: XY = [Math.cos(a), Math.sin(a)]
  return new Face([n[0] * ap, n[1] * ap], n)
}

const BASE = 18.5, ARM = 15.5, ARM_HALF = 10, WALL = 15.2 // half-widths; WALL is the recessed bay plane
const BAYS = [-4.9, 0, 4.9]
const WEST = 13.9 // the park front's ground
/** The map stands y = 0 at 656.54 m (tools/terrain.ts check), 0.76 above the datum the heights here are read from. */
const SETTLE = -0.76

function build(detail: boolean) {
  Face.lite = !detail
  const brick = new Part(), stone = new Part(), win = new Part(), tile = new Part(), leaf = new Part(), copper = new Part()

  // --- the base: painted walls below the park's level, marble above, notched in front for the loggia
  const N = 9.3, NX = -15.75 // clear of the shaft's shoulders above
  const base: XY[] = [[-BASE, -BASE], [BASE, -BASE], [BASE, BASE], [-BASE, BASE], [-BASE, N], [NX, N], [NX, -N], [-BASE, -N]]
  const MARBLE = 13.2
  walls(stone, base, 0, MARBLE)
  base.forEach((a, i) => { // marble, leaving the loggia's wall to the arcade
    const b = base[(i + 1) % base.length]
    if (i === 5) return
    stone.quad([...a, MARBLE], [...b, MARBLE], [...b, 23], [...a, 23])
  })
  parapetRoof(stone, stone, base, 23, 0.7, 1.4)
  if (detail) band(stone, base, MARBLE - 0.3, MARBLE, 0.12)
  band(stone, base, 21.0, 21.5, 0.35)
  band(stone, base, 22.55, 22.95, 0.25)

  const front = new Face([NX, 0], [-1, 0])
  const FLOOR = 14.4
  front.panel(stone, -N, N, MARBLE, FLOOR, 0)
  arcade(stone, front, -N, N, FLOOR, 23, BAYS.map(t => ({ t, r: 1.55, spring: FLOOR + 4.05 })), 0.9, detail ? 12 : 8)
  { // inside the loggia: back wall with the arched doors, floor, ceiling
    const back = new Face([NX + 4.2, 0], [-1, 0])
    back.panel(brick, -7.6, 7.6, FLOOR, 20.4, 0)
    stone.quad(front.P(-7.6, FLOOR, 0), front.P(7.6, FLOOR, 0), front.P(7.6, FLOOR, -4.2), front.P(-7.6, FLOOR, -4.2))
    brick.quad(front.P(-7.6, 20.4, -4.2), front.P(7.6, 20.4, -4.2), front.P(7.6, 20.4, -0.9), front.P(-7.6, 20.4, -0.9))
    for (const s of [-1, 1]) {
      const a = front.P(s * 7.6, FLOOR, -0.9), b = front.P(s * 7.6, FLOOR, -4.2)
      const [p, q] = s < 0 ? [b, a] : [a, b]
      // each end wall looks back into the loggia
      brick.quad(q, p, [p[0], p[1], 20.4], [q[0], q[1], 20.4])
    }
    for (const t of BAYS) {
      const r = 1.3, sp = FLOOR + 3.4, pts: XY[] = [[t - r, FLOOR], [t + r, FLOOR]]
      for (let i = 0; i <= 8; i++) pts.push([t + r * Math.cos((i / 8) * Math.PI), sp + r * Math.sin((i / 8) * Math.PI)])
      back.poly(win, pts, 0.05)
      if (detail) back.box(stone, t - r, t + r, FLOOR + 2.5, FLOOR + 2.7, 0.05, 0.15)
    }
  }
  // steps, and the two great lanterns on their pedestals
  for (let i = 0; i < 3; i++) front.box(stone, -N + 0.02, N - 0.02, WEST - 0.7, FLOOR - 0.16 * i - 0.02, 0, 1.5 + 0.45 * i)
  for (const s of [-1, 1]) {
    const t = s * 8.1
    front.box(stone, t - 0.95, t + 0.95, FLOOR - 0.5, FLOOR + 1.5, 0.1, 2.0)
    const c = front.P(t, 0, 1.05)
    const ring = (r: number, seg = 8): XY[] => Array.from({ length: seg }, (_, i) => [c[0] + r * Math.cos((i / seg) * 2 * Math.PI), c[1] + r * Math.sin((i / seg) * 2 * Math.PI)] as XY)
    walls(copper, ring(0.8), FLOOR + 1.5, FLOOR + 1.75); cap(copper, ring(0.8), FLOOR + 1.75)
    walls(win, ring(0.6), FLOOR + 1.75, FLOOR + 3.1)
    walls(copper, ring(0.72), FLOOR + 3.1, FLOOR + 3.45, ring(0.05))
  }

  /** A window in a pale surround with a flat hood. */
  const framed = (f: Face, t: number, w: number, z0: number, z1: number) => {
    f.box(stone, t - w / 2 - 0.45, t + w / 2 + 0.45, z0 - 0.35, z1 + 0.45, 0, 0.18)
    f.box(stone, t - w / 2 - 0.65, t + w / 2 + 0.65, z1 + 0.45, z1 + 0.8, 0, 0.35)
    f.panel(win, t - w / 2, t + w / 2, z0, z1, 0.23)
  }

  FACES.forEach((n, k) => {
    const wall = (d: number) => new Face([n[0] * d, n[1] * d], n)
    const b = wall(BASE)
    // --- base windows
    for (const s of [-1, 1]) framed(b, s * 14.1, 1.9, 15.1, 18.9)
    if (k !== 0) {
      for (const t of BAYS) {
        if (detail) {
          b.panel(win, t - 1.2, t + 1.2, 14.6, 17.1); b.panel(win, t - 1.2, t + 1.2, 17.9, 20.2)
          b.panel(brick, t - 1.2, t + 1.2, 17.1, 17.9, 0.05)
        } else b.panel(win, t - 1.2, t + 1.2, 14.6, 20.2)
      }
      // the storeys below the park show on the downhill sides only
      if (k === 2) for (const t of [-12.6, -7.6, -2.5, 2.5, 7.6, 12.6]) b.panel(win, t - 0.75, t + 0.75, 9.6, 11.4)
      if (k === 1) for (const t of [8.5, 13.5]) b.panel(win, t - 0.8, t + 0.8, 9.9, 11.6)
    }
    if (detail) for (let t = -BASE + 0.7; t < BASE - 0.4; t += 1.15) {
      if (k === 0 && Math.abs(t) < N + 0.4) continue
      b.box(stone, t - 0.2, t + 0.2, 20.7, 21.0, 0, 0.3)
    }

    // --- the shaft's arm on this side
    const arm = wall(WALL)
    const Z0 = 21.6, LOW = 46.9, TOP = 48
    // recessed bay wall, shoulders and the piers between bays
    arm.panel(brick, -7.3, 7.3, Z0, LOW, 0)
    for (const s of [-1, 1]) {
      const [a, c] = s < 0 ? [-ARM_HALF, -7.3] : [7.3, ARM_HALF]
      arm.box(brick, a, c, Z0, TOP, -0.35, ARM - WALL, detail)
      arm.box(stone, a, c, TOP - 0.3, TOP + 0.05, -0.45, ARM - WALL + 0.1, detail)
      arm.box(stone, a, c, TOP - 1.65, TOP - 1.15, 0, ARM - WALL + 0.12)
      arm.box(brick, s * 2.45 - 0.7, s * 2.45 + 0.7, Z0, TOP - 0.1, -0.35, 0.2, detail)
      arm.box(stone, s * 2.45 - 0.75, s * 2.45 + 0.75, TOP - 0.35, TOP, -0.45, 0.3, detail)
    }
    BAYS.forEach((t) => {
      // the feathered buttress, from the pointed windows' sills to over the parapet
      arm.prism(stone, [[t - 0.55, 41.8], [t + 0.55, 41.8], [t + 0.45, 48.9], [t, 49.5], [t - 0.45, 48.9]], -0.4, 0.75, true)
      if (detail) arm.prism(stone, [[t - 0.18, 41.8], [t + 0.18, 41.8], [t + 0.14, 49.0], [t - 0.14, 49.0]], 0.75, 0.95)
      for (const s of [-1, 1]) {
        const near = t + s * 0.6, far = t + s * 1.72
        const flip = (q: XY[]) => (s < 0 ? [...q].reverse() : q)
        // pointed window, its head rising to the buttress
        arm.poly(win, flip([[near, 41.85], [far, 41.85], [far, 44.55], [near, 45.15]]))
        // stone chevron over it, and the parapet folded down from the buttress
        arm.prism(stone, flip([[near, 45.15], [far, 44.55], [far, 44.9], [near, 45.6]]), 0, 0.14)
        arm.prism(brick, flip([[t + s * 0.45, LOW], [t + s * 1.75, LOW], [t + s * 1.75, LOW + 0.05], [t + s * 0.45, LOW + 0.75]]), -0.35, 0, detail)
        arm.prism(stone, flip([[t + s * 0.45, LOW + 0.45], [t + s * 1.75, LOW - 0.25], [t + s * 1.75, LOW + 0.2], [t + s * 0.45, LOW + 0.9]]), -0.4, 0.14, detail)
      }
      arm.box(stone, t - 1.8, t + 1.8, 41.5, 41.8, 0, 0.16)
      // the wide windows, three storeys of them, and a fourth except in front
      for (const z of k === 0 ? [38.9, 35.05, 31.2] : [38.9, 35.05, 31.2, 27.35]) {
        arm.panel(win, t - 1.25, t + 1.25, z - 1.15, z + 1.15)
        if (detail) arm.box(stone, t - 1.4, t + 1.4, z - 1.4, z - 1.15, 0, 0.12)
      }
      if (k !== 0) arm.panel(win, t - 1.25, t + 1.25, 22.9, 24.6)
      else { // the pedimented marble windows over the loggia
        arm.box(stone, t - 1.5, t + 1.5, 23.0, 28.2, 0, 0.22)
        arm.prism(stone, [[t - 1.65, 28.2], [t + 1.65, 28.2], [t + 1.65, 28.8], [t, 29.6], [t - 1.65, 28.8]], 0, 0.36)
        arm.panel(win, t - 0.8, t + 0.8, 23.7, 27.1, 0.27)
        if (detail) for (const s of [-1, 1]) arm.box(stone, t + s * 1.15 - 0.2, t + s * 1.15 + 0.2, 23.5, 27.4, 0.22, 0.38)
      }
    })
    if (detail) for (const z of [29.4, 33.25, 37.1]) for (const s of [-1, 1]) {
      const [a, c] = s < 0 ? [-ARM_HALF, -7.3] : [7.3, ARM_HALF]
      arm.box(stone, a, c, z, z + 0.16, 0, ARM - WALL + 0.05)
    }

    // --- the arm's return walls, each filleted into the next arm
    const side = (x: number, y: number): XY => [n[0] * x - n[1] * y, n[1] * x + n[0] * y] // x out, y along +t
    const F = 2 // fillet
    const path: XY[] = [side(ARM, ARM_HALF), side(ARM_HALF + F, ARM_HALF), side(ARM_HALF, ARM_HALF + F), side(ARM_HALF, ARM)]
    for (let i = 0; i < 3; i++) {
      const a = path[i], c = path[i + 1], L = Math.hypot(c[0] - a[0], c[1] - a[1])
      const m: XY = [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2], w = new Face(m, [(c[1] - a[1]) / L, -(c[0] - a[0]) / L])
      w.box(brick, -L / 2, L / 2, 40.4, TOP, -0.4, 0, detail)
      w.box(stone, -L / 2, L / 2, TOP - 0.3, TOP + 0.05, -0.5, 0.1, detail)
      w.box(stone, -L / 2, L / 2, TOP - 1.65, TOP - 1.15, 0, 0.12)
    }

    // --- the corner block to the right of this arm, chamfered, with its broached foot
    const C = 1.3, E = 15.4
    const corner = [side(ARM_HALF, ARM_HALF), side(E, ARM_HALF), side(E, E - C), side(E - C, E), side(ARM_HALF, E)]
    for (let i = 1; i < 4; i++) {
      const a = corner[i], c = corner[i + 1]
      brick.quad([...a, Z0], [...c, Z0], [...c, 42], [...a, 42])
    }
    parapetRoof(stone, stone, corner, 42, 0.45, 1.5)
    for (let i = 1; i < 4; i++) {
      const a = corner[i], c = corner[i + 1], L = Math.hypot(c[0] - a[0], c[1] - a[1])
      const w = new Face([(a[0] + c[0]) / 2, (a[1] + c[1]) / 2], [(c[1] - a[1]) / L, -(c[0] - a[0]) / L])
      w.box(stone, -L / 2, L / 2, 41.6, 42.02, -0.02, 0.12)
      if (detail) for (const z of [29.4, 33.25, 37.1, 40.3]) w.box(stone, -L / 2, L / 2, z, z + 0.16, 0, 0.06)
    }
    {
      const q = side(E, E), a = corner[2], c = corner[3], z0 = 23, z1 = 25
      brick.tri([...a, z0], [...q, z0], [...a, z1]); brick.tri([...q, z0], [...c, z0], [...c, z1]); brick.tri([...q, z0], [...c, z1], [...a, z1])
      for (const [pa, pb] of [[a, q], [q, c]] as [XY, XY][]) brick.quad([...pa, Z0], [...pb, Z0], [...pb, z0], [...pa, z0])
    }
    const cw = wall(E)
    for (const s of [-1, 1]) {
      const t = s * 12.35
      for (const z of [38.9, 35.05, 31.2, 27.35]) {
        cw.panel(win, t - 0.8, t + 0.8, z - 1.15, z + 1.15)
        if (detail) cw.box(stone, t - 0.92, t + 0.92, z - 1.38, z - 1.15, 0, 0.12)
      }
      cw.panel(win, t - 0.8, t + 0.8, 22.9, 24.4)
    }
  })

  // --- roof of the cross, below the parapets
  const cross: XY[] = []
  FACES.map(([x, y]) => [x, y] as XY).forEach((n) => {
    const side = (x: number, y: number): XY => [n[0] * x - n[1] * y, n[1] * x + n[0] * y]
    cross.push(side(WALL - 0.1, -ARM_HALF), side(WALL - 0.1, ARM_HALF), side(ARM_HALF + 2, ARM_HALF), side(ARM_HALF, ARM_HALF + 2))
  })
  cap(stone, cross, 46.0)

  // --- the crown -----------------------------------------------------------
  // the brick attic with its clerestory, and the pale eaves slab
  walls(brick, oct(14.2), 46, 50.1)
  walls(stone, oct(14.2), 49.95, 50.2, oct(14.85)); walls(stone, oct(14.85), 50.2, 50.55)
  cap(stone, oct(14.85), 50.55)
  for (let i = 0; i < 8; i++) {
    const f = octFace(i, 14.2)
    for (const s of [-1, 1]) {
      if (detail) for (const t of [0.95, 1.75, 2.55]) f.panel(win, s * t - 0.3, s * t + 0.3, 48.15, 49.2)
      else f.panel(win, Math.min(s * 0.65, s * 2.85), Math.max(s * 0.65, s * 2.85), 48.15, 49.2)
    }
    if (detail) f.box(stone, -14.2 * HALF, 14.2 * HALF, 49.3, 49.45, 0, 0.08)
  }

  /** A tiled skirt between two octagons, with raised hips. */
  const skirt = (a0: number, z0: number, a1: number, z1: number) => {
    walls(tile, oct(a0), z0, z1, oct(a1))
    if (detail) for (let i = 0; i < 8; i++) { // the tile rolls, at half their real density
      const f = octFace(i, 0), m = Math.round((a0 * HALF - 0.5) / 0.85), h = 0.1, w = 0.13
      for (let q = -m; q <= m; q++) {
        const t = q * 0.85, top = Math.max(a1, (Math.abs(t) + 0.35) / HALF)
        if (top > a0 - 0.6) continue
        const zt = z0 + ((a0 - top) / (a0 - a1)) * (z1 - z0)
        const A = f.P(t - w, z0, a0), B = f.P(t + w, z0, a0), C = f.P(t + w, zt, top), D = f.P(t - w, zt, top), E = f.P(t, z0 + h, a0), G = f.P(t, zt + h, top)
        tile.quad(A, E, G, D); tile.quad(E, B, C, G); tile.tri(A, B, E)
      }
    }
    const lo = oct(a0), hi = oct(a1)
    for (let i = 0; i < 8; i++) {
      const r = Math.hypot(...lo[i]), d: XY = [lo[i][0] / r, lo[i][1] / r], e: XY = [-d[1] * 0.24, d[0] * 0.24]
      const A = lo[i], B = hi[i], h = 0.28
      const p = (q: XY, s: number, z: number): V3 => [q[0] + e[0] * s, q[1] + e[1] * s, z]
      tile.quad(p(A, -1, z0 + h), p(A, 1, z0 + h), p(B, 1, z1 + h), p(B, -1, z1 + h))
      tile.quad(p(A, 1, z0 - 0.1), p(B, 1, z1 - 0.1), p(B, 1, z1 + h), p(A, 1, z0 + h))
      tile.quad(p(B, -1, z1 - 0.1), p(A, -1, z0 - 0.1), p(A, -1, z0 + h), p(B, -1, z1 + h))
      tile.quad(p(A, -1, z0 - 0.1), p(A, 1, z0 - 0.1), p(A, 1, z0 + h), p(A, -1, z0 + h))
    }
  }
  /** A pier at angle `a`, `r` out to its middle, with a pointed top. */
  const pier = (a: number, r: number, w: number, d: number, z0: number, z1: number, tip: number) => {
    const n: XY = [Math.cos(a), Math.sin(a)], f = new Face([n[0] * r, n[1] * r], n), h = w / 2
    f.prism(tile, [[-h, z0], [h, z0], [h, z1], [0, z1 + tip], [-h, z1]], -d / 2, d / 2, true)
  }
  /** One feather, or a plain strip in the low model. */
  const feather = (f: Face, t: number, w: number, z0: number, z1: number, out: number) => {
    if (!detail) { f.panel(leaf, t - w / 2, t + w / 2, z0, z1, out); return }
    const n = 3, h = (z1 - z0) / n
    for (let i = 0; i < n; i++) {
      const b = z0 + i * h
      f.poly(leaf, [[t - w * 0.22, b], [t + w * 0.22, b], [t + w / 2, b + h * 0.96], [t - w / 2, b + h * 0.96]], out)
    }
  }

  skirt(14.7, 50.5, 9.7, 53.25)
  for (let i = 0; i < 8; i++) pier(Math.PI / 8 + (i * Math.PI) / 4, 14.35 / K, 0.6, 0.6, 50.5, 50.95, 0.25)
  // the lower feather band
  walls(tile, oct(9.6), 52.9, 55.5); cap(tile, oct(9.6), 55.5)
  skirt(9.15, 55.45, 6.1, 57.25)
  // the upper one, a pier at each corner and each middle
  walls(tile, oct(5.9), 56.9, 59.7); cap(tile, oct(5.9), 59.7)
  for (let i = 0; i < 8; i++) {
    const c = Math.PI / 8 + (i * Math.PI) / 4, m = (i * Math.PI) / 4
    pier(c, 9.6 / K - 0.1, 0.95, 0.9, 52.8, 55.75, 0.4)
    pier(c, 5.9 / K - 0.1, 0.8, 0.8, 57.0, 60.0, 0.4)
    pier(m, 5.85, 0.7, 0.7, 57.0, 60.0, 0.4)
    const f = octFace(i, 9.6), W = 9.6 * HALF - 0.75, n1 = detail ? 9 : 5
    for (let q = 0; q < n1; q++) {
      const t = -W + ((q + 0.5) * 2 * W) / n1
      feather(f, t, detail ? 0.52 : 0.8, 53.45, 55.3, 0.06)
      if (detail && q) f.box(tile, t - W / n1 - 0.09, t - W / n1 + 0.09, 53.2, 55.65, 0, 0.16)
    }
    const g = octFace(i, 5.9), w = 5.9 * HALF
    for (const s of [-1, 1]) {
      const mid = s * (0.35 + w - 0.4) / 2
      for (const t of detail ? [mid - 0.45, mid + 0.45] : [mid]) feather(g, t, detail ? 0.5 : 0.95, 57.7, 59.5, 0.06)
      if (detail) g.box(tile, mid - 0.09, mid + 0.09, 57.4, 59.85, 0, 0.16)
    }
    // --- the belfry: sixteen piers under a deep lintel with its green and gold frieze
    pier(c, 5.15 / K, 0.72, 0.72, 59.7, 65.35, 0.45)
    pier(m, 5.1, 0.66, 0.66, 59.7, 65.35, 0.45)
    const h = octFace(i, 5.1), hw = 5.1 * HALF
    h.box(tile, -hw, hw, 62.9, 65.1, -0.55, 0, true)
    for (const s of [-1, 1]) {
      const a = 0.38, z = hw - 0.42, m2 = s * (a + z) / 2
      if (detail) for (const q of [-1, 0, 1]) h.panel(leaf, m2 + q * 0.48 - 0.15, m2 + q * 0.48 + 0.15, 63.85, 64.95, 0.06)
      else h.panel(leaf, m2 - (z - a) / 2 + 0.12, m2 + (z - a) / 2 - 0.12, 63.9, 64.9, 0.06)
    }
  }
  walls(win, oct(2.9), 59.7, 63.2) // the lit bell chamber
  cap(tile, oct(4.6), 62.95, false)
  skirt(4.95, 65.05, 2.05, 66.8)
  // the bronze vent and its copper cap
  walls(copper, oct(1.85), 66.6, 67.45)
  walls(copper, oct(1.85), 67.45, 67.5, oct(2.35)); walls(copper, oct(2.35), 67.5, 67.75)
  walls(copper, oct(2.35), 67.75, 68.05, oct(0.7))
  cap(copper, oct(0.7), 68.05)
  walls(copper, oct(0.55), 68.05, 68.75)
  walls(copper, oct(0.55), 68.75, 68.8, oct(1.0)); walls(copper, oct(1.0), 68.8, 69.3, oct(0.12)); cap(copper, oct(0.12), 69.3)

  return { brick, stone, win, tile, leaf, copper }
}

// Night: lamps on the base's roof wash the brick from below, brighter ones on
// the setbacks light the attic; the tile crown is only touched.
const wash = (p: V3, n: V3) => {
  const [x, y] = p, z = p[2] - SETTLE
  if (z < 21.55 || Math.abs(x) > 16.5 || Math.abs(y) > 16.5) return z > WEST && z < 21.55 && x < -11 && x > -16.5 ? 0.25 : 0
  if (Math.hypot(x, y) < 15.4 && z >= 45.9) return n[2] > 0.7 ? 0.3 : 1
  return (n[2] > 0.7 ? 0.25 : 1) * Math.max(0.4, 0.95 - ((z - 23) / 25) * 0.5)
}
const BRICK: MaterialSpec = { ...finish('avl-ch-brick', 0xcfa98e), floodlight: wash }
const MARBLE: MaterialSpec = { ...finish('avl-ch-marble', 0xebd8c9), floodlight: wash }
const TILE: MaterialSpec = { ...finish('avl-ch-rose-tile', 0xb98c92), floodlight: (p, n) => (n[2] > 0.7 ? 0.1 : p[2] > 57 ? 0.35 : 0.15) }
const FEATHER = finish('avl-ch-feather-tile', 0x93a85c)
const VENT = finish('avl-ch-vent-copper', 0x586b66)

export const ANCHOR: [number, number] = [35.595473, -82.54843]

if (import.meta.main) {
  for (const detail of [false, true]) {
    const k = build(detail)
    const parts = [
      { part: k.brick, material: BRICK }, { part: k.stone, material: MARBLE }, { part: k.win, material: PALETTE.window },
      { part: k.tile, material: TILE }, { part: k.leaf, material: FEATHER }, { part: k.copper, material: VENT },
    ]
    settle(parts, SETTLE)
    await save('avl-city-hall', 'Asheville City Hall', ANCHOR, -14.8, parts, detail)
  }
}

/** Move everything but the feet at z = 0 by `dz`, to stand the model on the map's own reading of its lowest ground. */
export function settle(parts: { part: Part }[], dz: number) {
  for (const { part } of parts) for (let i = 1; i < part.pos.length; i += 3) if (part.pos[i] > 0.01) part.pos[i] += dz
}

/** Write the low or the detail GLB, holding it to its budget. */
export async function save(id: string, name: string, anchor: [number, number], bearing: number, parts: { part: Part; material: MaterialSpec }[], detail: boolean) {
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb(name, parts, { frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor, bearing })
  const [maxTri, maxBytes] = detail ? [40_000, 1_500_000] : [6_500, 250_000]
  if (parts.length > 6 || triangles > maxTri || glb.length > maxBytes) throw new Error(`${id}: over budget: ${triangles} triangles, ${glb.length} bytes, ${parts.length} materials`)
  const file = `models/${id}${detail ? '.detail' : ''}.glb`
  await Bun.write(new URL(`../${file}`, import.meta.url).pathname, glb)
  console.log(`${file}: ${triangles} triangles, ${glb.length} bytes`)
}
