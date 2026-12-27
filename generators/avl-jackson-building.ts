/**
 * Jackson Building (1923-24, Ronald Greene for L. B. Jackson), 22 South Pack
 * Square, Asheville, North Carolina — original procedural geometry, CC0-1.0.
 * bun generators/avl-jackson-building.ts writes models/avl-jackson-building.glb
 * (low) and .detail.glb (detail) from one builder. The small helpers at the
 * top are shared with avl-westall-building.ts, the tower wall to wall with it.
 *
 * Map frame: x east, y north, z up, metres; bearing -13.86 (its OSM walls).
 * The front looks north over Pack Square, the long side east on Market Street.
 *
 * WHICH OUTLINE: OSM way/379487347 (14.9 x 18.8 m, "13 levels", unnamed) holds
 * BOTH towers: the Jackson Building is its eastern 8.7 m and the Westall
 * Building its western 6.2 m. Lidar has 30-60 m of building over that outline
 * and nothing else, and the photos give the same 0.74 ratio of the two fronts.
 * The next outline, way/379487346 ("8 levels"), is the separate three-storey
 * "Commerce" building of 1904, still standing, and is not replaced. The two
 * models meet on the party wall, x = -4.35 here and x = +3.1 in the other.
 * Only this placement lists the shared outline in `replaces`: the website map
 * draws one landmark per OSM ref, so listing it twice would drop a tower. Both
 * placements have the same minzoom, so the outline is hidden whenever they show.
 *
 * Identity, in order: the slim tower on the west side with its open belfry,
 * pierced parapet and four tall pinnacles; the pierced Gothic parapet with
 * pinnacles and corner gargoyles; the red tile hipped roof behind it; the
 * narrow two-bay, twelve-storey shaft of buff brick; the cream base with
 * pointed windows and door.
 *
 * Evidence
 * - OSM way/379487347: footprint and position.
 * - USGS 3DEP lidar NC_Phase5_Buncombe_2017 (2017 flight), 0.5 m, read in this
 *   frame. Heights in this code are L = NAVD88 - 669.75, shifted at the end.
 *   MEASURED: parapet 44.8-46, main roof ridge 48.1 and eaves 45.8, tower
 *   parapet 57.4, belfry corners 4.8 m apart, stair turret 54.1, its shed
 *   48.4, chimney 48.3, fire-escape top landing about 42.3. The lidar sits
 *   1.4 m south of the OSM outline; the model follows OSM.
 * - Photos (Wikimedia Commons). Storey heights come from a projective fit of
 *   "(45829086795)" to three lidar heights (3.0-3.2 m a storey):
 *   "Jackson Building and Westall Building, Asheville, NC (45829086795).jpg",
 *   "(45829086915)", "(45829087065)", "(45829087225)", "(45829087335)",
 *   "(45829087855)", "Jackson Building, Asheville, NC (46019894334).jpg",
 *   "(46691736562)", "(45829086295)" (Warren LeMay, CC0): front, north-west
 *   and east sides, the door;
 *   "Jackson Building, Asheville, October 2016.jpg" (Thomson200, CC0): the
 *   crown, turret, chimney, gable and fire escape from the south-west;
 *   "Square and Jackson Bldg, Asheville NC 2020.jpg" (Han Zheng, CC BY-SA
 *   2.0): the west side; "Jackson Building, Asheville (March 2023).jpg" and
 *   "(March 2023) 6.jpg" (DiscoA340, CC BY-SA 4.0): the crown from the
 *   north-east, and at night; "Jackson Building - Asheville, NC.jpg"
 *   (Upstateherd, CC BY-SA 4.0) and "Jackson Building, Asheville North
 *   Carolina - panoramio.jpg" (Will Thomas, CC BY-SA 3.0): east side, base;
 *   "Jackson Building and Westall Building, Pack Square and Market Street,
 *   Asheville, NC Dec 2023.jpg" (Warren LeMay, CC BY-SA 2.0): a level distant
 *   view, for the tower's width and the pinnacle tips (60.6).
 * - USGS NAIP: plan, red roof.
 * - ESTIMATED: moulding depths, tracery pattern, fire-escape stair pitch.
 * - Doubts: no photo shows the south face below the ninth floor (a neighbour
 *   covers most of it), so it is left plain there. The belfry is open; its
 *   openings are drawn as recessed dark panels so they glow at night, as the
 *   lit belfry does.
 */
import { Part, cross, sub, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { cap, chamfer, inset, lathe, spire, walls, type XY } from './chi-aon-center'
import { Face, save } from './avl-city-hall'

/** An upright box in plan coordinates; `ch` chamfers its corners. */
export function box3(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, o: { ch?: number; bottom?: boolean; top?: boolean } = {}) {
  let r: XY[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
  if (o.ch) r = chamfer(r, o.ch)
  walls(p, r, z0, z1)
  if (o.top !== false) cap(p, r, z1)
  if (o.bottom) cap(p, r, z0, false)
}

/** A straight bar from A to B, w wide and h deep at each end. */
export function beam(p: Part, A: V3, B: V3, w0: number, h0: number, w1 = w0, h1 = h0) {
  const unit = (v: V3): V3 => { const l = Math.hypot(...v); return [v[0] / l, v[1] / l, v[2] / l] }
  const d = unit(sub(B, A)), s = unit(cross(d, [0, 0, 1])), u = cross(s, d)
  const ring = (c: V3, w: number, h: number): V3[] => ([[-1, -1], [1, -1], [1, 1], [-1, 1]] as XY[]).map(([a, b]) =>
    [0, 1, 2].map((k) => c[k] + (s[k] * a * w) / 2 + (u[k] * b * h) / 2) as V3)
  const a = ring(A, w0, h0), b = ring(B, w1, h1)
  p.quad(a[0], a[1], a[2], a[3]); p.quad(b[3], b[2], b[1], b[0])
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; p.quad(a[j], a[i], b[i], b[j]) }
}

/** A segmental arch from (t-w, z) to (t+w, z), `rise` high, left to right. */
export function segArc(t: number, w: number, z: number, rise: number, seg: number): XY[] {
  const R = (w * w + rise * rise) / (2 * rise), c = z + rise - R, a = Math.asin(w / R)
  return Array.from({ length: seg + 1 }, (_, i) => { const q = -a + (2 * a * i) / seg; return [t + R * Math.sin(q), c + R * Math.cos(q)] as XY })
}

/** A pointed (two-centred) arch, left to right. */
export function pointArc(t: number, w: number, z: number, rise: number, seg: number): XY[] {
  const d = (rise * rise - w * w) / (2 * w), R = w + d, a = Math.atan2(rise, d)
  const half = Array.from({ length: seg + 1 }, (_, i) => { const q = (a * i) / seg; return [R * Math.cos(q) - d, z + R * Math.sin(q)] as XY })
  return [...half.map(([x, y]) => [t - x, y] as XY), ...half.slice(0, -1).reverse().map(([x, y]) => [t + x, y] as XY)]
}

/** An opening with this arch over it, standing on z0, counter-clockwise from outside. */
export const under = (arc: XY[], z0: number): XY[] => [[arc[0][0], z0], [arc[arc.length - 1][0], z0], ...[...arc].reverse()]

/** Wall filling from an arch up to z1, at `out`, with its soffit running back to `back`. */
export function overArch(p: Part, f: Face, arc: XY[], z1: number, out: number, back: number) {
  for (let i = 0; i < arc.length - 1; i++) {
    const [a, za] = arc[i], [b, zb] = arc[i + 1]
    p.quad(f.P(a, za, out), f.P(b, zb, out), f.P(b, z1, out), f.P(a, z1, out))
    p.quad(f.P(a, za, out), f.P(a, za, back), f.P(b, zb, back), f.P(b, zb, out))
  }
}

/** A moulding of width m round the outside of an arch. */
export function archMould(p: Part, f: Face, arc: XY[], m: number, o0: number, o1: number) {
  const outer = arc.map((c, i) => {
    const a = arc[Math.max(0, i - 1)], b = arc[Math.min(arc.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1])
    return [c[0] - ((b[1] - a[1]) / l) * m, c[1] + ((b[0] - a[0]) / l) * m] as XY
  })
  for (let i = 0; i < arc.length - 1; i++) f.prism(p, [arc[i], arc[i + 1], outer[i + 1], outer[i]], o0, o1)
}

/** Flat-sided octagonal rings lofted up a profile of (apothem, height), closed on top. */
export function octagon(p: Part, x: number, y: number, prof: XY[]) {
  const ring = (a: number): XY[] => Array.from({ length: 8 }, (_, i) => { const q = Math.PI / 8 + (i * Math.PI) / 4, R = a / Math.cos(Math.PI / 8); return [x + R * Math.cos(q), y + R * Math.sin(q)] as XY })
  for (let i = 0; i < prof.length - 1; i++) {
    const [a, z0] = prof[i], [b, z1] = prof[i + 1]
    if (b < 1e-6) spire(p, ring(a), z0, [x, y, z1]); else walls(p, ring(a), z0, z1, ring(b))
  }
  const [a, z] = prof[prof.length - 1]
  if (a > 1e-6) cap(p, ring(a), z)
}

/** Lowers a finished part, so the lidar heights it was written in start at y = 0. */
export function lower(parts: Part[], dz: number) {
  for (const p of parts) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] -= dz
}

export const BEARING = -13.86
export const PARTY = 4.35 // half the front; the party wall is x = -PARTY
const HX = PARTY, HY = 9.4
/** The map's lowest ground under this footprint, as a lidar height (tools/terrain.ts check). */
const BASE = 1.6

/** Centres of the ordinary storeys, third to tenth, and the one over the setback. */
const ROWS = [12.6, 15.65, 18.65, 21.6, 24.65, 27.75, 30.9, 34.0]
const R11 = 37.1

type Side = { f: (inn: number) => Face; half: number; bays: number[]; edges: number[]; name: 'n' | 'e' | 's' | 'w' }
const BW = 2.5 // bay width
const front = [-1.72, 1.72], long = [-6.8, -3.4, 0, 3.4, 6.8]
const SIDES: Side[] = [
  { name: 'n', half: HX, bays: front, edges: [0], f: (i) => new Face([0, HY - i], [0, 1]) },
  { name: 'e', half: HY, bays: long, edges: [-5.1, -1.7, 1.7, 5.1], f: (i) => new Face([HX - i, 0], [1, 0]) },
  { name: 's', half: HX, bays: front, edges: [0], f: (i) => new Face([0, -HY + i], [0, -1]) },
  { name: 'w', half: HY, bays: long, edges: [-5.1, -1.7, 1.7, 5.1], f: (i) => new Face([-HX + i, 0], [-1, 0]) },
]

function build(detail: boolean) {
  Face.lite = !detail
  const brick = new Part(), trim = new Part(), win = new Part(), tile = new Part(), roof = new Part(), door = new Part()
  const SEG = detail ? 8 : 4

  /** A pinnacle on a square shaft: gablets, then a slim crocketed spike. */
  const pinnacle = (x: number, y: number, z0: number, z1: number, tip: number, w: number) => {
    box3(trim, x - w, x + w, y - w, y + w, z0, z1, { ch: detail ? w * 0.35 : 0 })
    if (detail) {
      const h = tip - z1, prof: XY[] = [[w * 0.95, z1], [w * 0.55, z1 + h * 0.14], [w * 0.42, z1 + h * 0.42]]
      for (let i = 0; i < 3; i++) { const z = z1 + h * (0.48 + i * 0.15); prof.push([w * 0.52, z], [w * 0.22, z + h * 0.06]) }
      prof.push([0, tip])
      lathe(trim, x, y, prof, 8, Math.PI / 8)
    } else spire(trim, [[x - w * 0.6, y - w * 0.6], [x + w * 0.6, y - w * 0.6], [x + w * 0.6, y + w * 0.6], [x - w * 0.6, y + w * 0.6]], z1, [x, y, tip])
  }

  /** Pierced Gothic tracery between two rails; `n` uprights divide it. */
  const tracery = (f: Face, t0: number, t1: number, z0: number, z1: number, n: number, o0: number, o1: number, r = 0.2) => {
    f.box(trim, t0, t1, z0, z0 + r, o0, o1, true)
    f.box(trim, t0, t1, z1 - r, z1, o0, o1, true)
    const pitch = (t1 - t0) / n, a = z0 + r, b = z1 - r, w = detail ? 0.07 : 0.11
    for (let i = 1; i < n; i++) f.box(trim, t0 + i * pitch - w, t0 + i * pitch + w, a, b, o0, o1, true)
    if (detail) for (let i = 0; i < n; i++) { // each light is a heart: two bars leaning out from the foot
      const c = t0 + (i + 0.5) * pitch, g = pitch / 2 - w, m = (a + b) / 2 + 0.1
      f.prism(trim, [[c - 0.09, a], [c + 0.09, a], [c - g + 0.12, m], [c - g, m]], o0 + 0.05, o1 - 0.05, true)
      f.prism(trim, [[c - 0.09, a], [c + 0.09, a], [c + g, m], [c + g - 0.12, m]], o0 + 0.05, o1 - 0.05, true)
      f.prism(trim, [[c - g, b - 0.3], [c - g + 0.12, b - 0.3], [c + 0.06, b], [c - 0.1, b]], o0 + 0.05, o1 - 0.05, true)
      f.prism(trim, [[c + g - 0.12, b - 0.3], [c + g, b - 0.3], [c + 0.1, b], [c - 0.06, b]], o0 + 0.05, o1 - 0.05, true)
    }
  }

  // --- the cream base ------------------------------------------------------
  const B1 = 11.4
  walls(trim, [[-HX, -HY], [HX, -HY], [HX, HY], [-HX, HY]], BASE, B1)
  for (const s of SIDES) {
    if (s.name === 'w' || s.name === 's') continue
    const f = s.f(0), n = s.name === 'n'
    // mouldings turn the north-east corner; the front's stop at the party wall
    const l = (o: number) => (n ? -s.half - o : -s.half), r = (o: number) => (n ? s.half : s.half + (n ? 0 : o))
    const course = (z0: number, z1: number, o: number) => f.box(trim, l(o), r(o), z0, z1, 0, o)
    course(8.5, 8.85, 0.28); course(10.75, 10.95, 0.14)
    if (detail) {
      course(8.02, 8.18, 0.14)
      if (n) { f.box(trim, l(0.16), 0.62, 4.65, 4.95, 0, 0.16); f.box(trim, 2.82, s.half, 4.65, 4.95, 0, 0.16) } else course(4.65, 4.95, 0.16)
    }
    for (const [i, t] of s.bays.entries()) {
      // second floor: a pair of windows in a sunk bay
      for (const q of [-1, 1]) {
        const a = t + q * 0.66
        if (detail) f.panel(win, a - 0.55, a + 0.55, 8.98, 10.6)
        else if (q < 0) { f.panel(win, t - 1.2, t + 1.2, 8.98, 10.6); f.box(trim, t - 0.13, t + 0.13, 8.98, 10.6, 0, 0.12) }
      }
      if (n && i === 1) continue
      const w = n ? 0.85 : 0.8, arc = pointArc(t, w, 6.55, n ? 1.4 : 1.3, SEG)
      f.poly(win, under(arc, 5.0))
      if (detail) {
        archMould(trim, f, pointArc(t, w + 0.02, 6.55, n ? 1.42 : 1.32, SEG), 0.16, 0, 0.14)
        f.box(trim, t - w - 0.1, t + w + 0.1, 4.95, 5.08, 0, 0.12)
        if (!n && i > 0 && i < 5) for (const q of [-0.4, 0.4]) if (t < 5) f.panel(win, t + q - 0.24, t + q + 0.24, 3.45, 4.2)
      }
    }
    for (const t of [...s.edges, -s.half + 0.45, s.half - 0.45]) if (detail) f.box(trim, t - 0.4, t + 0.4, 8.85, 10.75, 0, 0.1)
  }
  { // the front door in its deep pointed surround, and the two big lanterns
    const f = SIDES[0].f(0), t = 1.72
    const rim = pointArc(t, 1.05, 6.35, 1.6, SEG)
    archMould(trim, f, pointArc(t, 0.8, 6.35, 1.38, SEG), detail ? 0.22 : 0.3, 0, 0.22)
    for (const q of [-1, 1]) f.box(trim, t + q * 0.95 - 0.15, t + q * 0.95 + 0.15, 4.0, 6.35, 0, 0.22)
    f.poly(door, under(pointArc(t, 0.8, 6.35, 1.38, SEG), 4.25), 0.06)
    if (detail) {
      archMould(trim, f, rim, 0.12, 0, 0.12)
      f.box(roof, t - 0.8, t + 0.8, 6.3, 6.4, 0.06, 0.14); f.box(roof, t - 0.05, t + 0.05, 4.25, 6.3, 0.06, 0.14)
      f.box(roof, t - 2.05, t - 1.65, 5.2, 5.75, 0, 0.06) // plaque
    }
    for (const q of [-1.42, 1.42]) {
      const [x, y] = f.P(t + q, 0, 0.45), w = 0.26
      box3(roof, x - w, x + w, y - w, y + w, 6.35, 6.55, { bottom: true })
      box3(win, x - w * 0.8, x + w * 0.8, y - w * 0.8, y + w * 0.8, 6.55, 7.35)
      spire(roof, [[x - w - 0.05, y - w - 0.05], [x + w + 0.05, y - w - 0.05], [x + w + 0.05, y + w + 0.05], [x - w - 0.05, y + w + 0.05]], 7.35, [x, y, 8.0])
      f.box(roof, t + q - 0.08, t + q + 0.08, 6.6, 6.8, 0, 0.3)
    }
  }

  // --- the brick shaft: piers in front of sunk bays ------------------------
  const SET0 = 35.25, SET1 = 35.95, IN = 0.35, SUNK = 0.3
  const shaft = (s: Side, inn: number, z0: number, z1: number) => {
    const f = s.f(inn), h = s.half - inn
    const cuts = [-h, ...s.bays.flatMap((t) => [t - BW / 2, t + BW / 2]), h]
    for (let i = 0; i < cuts.length; i += 2) f.box(brick, cuts[i], cuts[i + 1], z0, z1, -SUNK, 0)
    for (const t of s.bays) f.panel(brick, t - BW / 2, t + BW / 2, z0, z1, -SUNK)
    return f
  }
  const single = (s: Side, i: number) => s.name === 'w' && (i === 1 || i === 3)
  /** One storey's windows in one bay: a pair with a stone mullion, on a stone sill. */
  const storey = (f: Face, t: number, z0: number, z1: number, one: boolean) => {
    if (one) f.panel(win, t - 0.6, t + 0.6, z0, z1, -SUNK + 0.05)
    else if (detail) for (const q of [-1, 1]) f.panel(win, t + q * 0.66 - 0.53, t + q * 0.66 + 0.53, z0, z1, -SUNK + 0.05)
    else { f.panel(win, t - 1.19, t + 1.19, z0, z1, -SUNK + 0.05); f.box(trim, t - 0.13, t + 0.13, z0, z1, -SUNK, -SUNK + 0.16) }
    if (detail) {
      f.box(trim, t - BW / 2, t + BW / 2, z0 - 0.2, z0 - 0.02, -SUNK, -SUNK + 0.17)
      f.box(trim, t - BW / 2, t + BW / 2, z1 + 0.05, z1 + 0.2, -SUNK, -SUNK + 0.12)
      if (!one) f.box(trim, t - 0.12, t + 0.12, z0, z1 + 0.05, -SUNK, -SUNK + 0.14)
    }
  }
  walls(trim, [[-HX, -HY], [HX, -HY], [HX, HY], [-HX, HY]], B1, 11.7)
  cap(trim, [[-HX, -HY], [HX, -HY], [HX, HY], [-HX, HY]], 11.7)
  for (const s of SIDES) {
    const f = shaft(s, 0, 11.7, SET0)
    if (s.name === 'n' || s.name === 'e') {
      const n = s.name === 'n'
      f.box(trim, n ? -s.half - 0.24 : -s.half, n ? s.half : s.half + 0.24, 11.4, 11.7, 0, 0.24)
    }
    const from = s.name === 'w' ? 7 : s.name === 's' ? 6 : 0
    for (const [i, t] of s.bays.entries()) {
      if (detail) for (const z of ROWS.slice(from)) storey(f, t, z - 0.85, z + 0.85, single(s, i))
      else if (from % 2) storey(f, t, ROWS[from] - 0.85, ROWS[from] + 0.85, single(s, i))
      else for (let k = from; k < ROWS.length; k += 2) storey(f, t, ROWS[k] - 0.85, ROWS[k + 1] + 0.85, single(s, i))
    }
  }
  // the sloped setback, with its band of ornament
  const low: XY[] = [[-HX, -HY], [HX, -HY], [HX, HY], [-HX, HY]], up = inset(low, IN)
  cap(trim, low, SET0, false); cap(trim, up, SET1)
  walls(trim, low, SET0, SET0 + 0.3); walls(trim, low, SET0 + 0.3, SET1, up)

  // --- the two top storeys, arched, under the pierced parapet --------------
  const DECK = 43.15, RAIL = 44.75
  for (const s of SIDES) {
    const f = shaft(s, IN, SET1, 40.75), h = s.half - IN
    const cuts = [-h, ...s.bays.flatMap((t) => [t - BW / 2, t + BW / 2]), h]
    for (let i = 0; i < cuts.length; i += 2) f.panel(brick, cuts[i], cuts[i + 1], 40.75, DECK, 0)
    for (const [i, t] of s.bays.entries()) {
      storey(f, t, R11 - 0.85, R11 + 0.85, single(s, i))
      const arc = segArc(t, BW / 2, 40.75, 0.6, SEG)
      overArch(brick, f, arc, DECK, 0, -SUNK)
      f.poly(brick, under(arc, 40.7), -SUNK)
      const w = single(s, i) ? 0.6 : 1.19
      if (single(s, i)) f.panel(win, t - w, t + w, 39.35, 41.1, -SUNK + 0.05)
      else f.poly(win, under(segArc(t, w, 40.72, 0.55, SEG), 39.35), -SUNK + 0.05)
      archMould(trim, f, arc, 0.2, 0, 0.12)
      if (!detail && !single(s, i)) f.box(trim, t - 0.13, t + 0.13, 39.35, 41.28, -SUNK, -SUNK + 0.16)
      if (detail) {
        f.box(trim, t - BW / 2, t + BW / 2, 39.15, 39.33, -SUNK, -SUNK + 0.17)
        if (!single(s, i)) f.box(trim, t - 0.12, t + 0.12, 39.35, 41.28, -SUNK, -SUNK + 0.14)
        for (const q of [-0.75, 0, 0.75]) f.box(trim, t + q - 0.06, t + q + 0.06, 42.0, DECK - 0.2, 0, 0.08)
      }
      const e = 0.42
      tracery(f, t - 3.4 / 2 + e, t + 3.4 / 2 - e, DECK, RAIL, detail ? 4 : 3, -0.28, 0.02)
      if (detail) for (const q of [-0.64, 0.64]) lathe(trim, ...(f.P(t + q, 0, -0.13).slice(0, 2) as XY), [[0.11, RAIL], [0.05, RAIL + 0.3], [0.1, RAIL + 0.42], [0, RAIL + 0.75]], 6)
    }
    f.box(trim, -h, h, DECK - 0.2, DECK + 0.02, -0.02, 0.12)
    // piers run up through the parapet; some carry tall pinnacles, the rest are capped
    for (const t of s.edges) {
      const [x, y] = f.P(t, 0, -0.1), tall = s.name === 'n' || s.name === 's' || (s.name === 'e' && Math.abs(t) > 4)
      if (detail) f.box(trim, t - 0.36, t + 0.36, 41.6, DECK, 0, 0.16)
      if (tall) pinnacle(x, y, DECK - 0.4, 45.3, 47.9, 0.36)
      else { box3(trim, x - 0.34, x + 0.34, y - 0.34, y + 0.34, DECK - 0.4, 45.3, { ch: detail ? 0.1 : 0 }); box3(trim, x - 0.42, x + 0.42, y - 0.42, y + 0.42, 45.3, 45.6, { bottom: true, ch: detail ? 0.1 : 0 }) }
      if (detail) f.prism(trim, [[t - 0.3, 36.1], [t + 0.3, 36.1], [t + 0.3, 37.7], [t, 38.5], [t - 0.3, 37.7]], 0, 0.14)
    }
  }
  cap(roof, inset(low, IN + 0.25), DECK + 0.05)
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    const x = sx * (HX - IN), y = sy * (HY - IN)
    box3(trim, Math.min(x, x - sx * 0.9) - 0.04, Math.max(x, x - sx * 0.9) + 0.04, Math.min(y, y - sy * 0.9) - 0.04, Math.max(y, y - sy * 0.9) + 0.04, 42.2, RAIL + 0.1, { ch: 0.15, bottom: true })
    pinnacle(x - sx * 0.42, y - sy * 0.42, RAIL, 45.5, 48.4, 0.42)
    // gargoyle leaning out on the diagonal
    const g: V3 = [x - sx * 0.2, y - sy * 0.2, 42.0], h: V3 = [x + sx * 0.95, y + sy * 0.95, 42.25]
    beam(trim, g, h, 0.42, 0.5, 0.26, 0.28)
    if (detail) beam(trim, h, [x + sx * 1.2, y + sy * 1.2, 42.12], 0.36, 0.38, 0.22, 0.2)
    if (detail) for (const [a, b] of [[0, 1], [1, 0]]) // gabled buttress at the setback
      beam(trim, [x - (a ? sx * 0.6 : 0), y - (b ? sy * 0.6 : 0), 36.0], [x - (a ? sx * 0.6 : 0), y - (b ? sy * 0.6 : 0) + 0.001, 38.3], a ? 0.5 : 0.3, a ? 0.3 : 0.5, 0.1, 0.12)
  }

  // --- the penthouse and its red tile roof ---------------------------------
  const EAVE = 45.75, RIDGE = 48.1, PX = 2.95, PN = 8.05, PS = -7.9
  walls(brick, [[-PX, PS], [PX, PS], [PX, PN], [-PX, PN]], DECK, EAVE)
  { // hipped to the north, gabled to the south
    const o = 0.3, a: V3 = [-PX - o, PS - 0.15, EAVE - 0.05], b: V3 = [PX + o, PS - 0.15, EAVE - 0.05], c: V3 = [PX + o, PN + o, EAVE - 0.05], d: V3 = [-PX - o, PN + o, EAVE - 0.05]
    const r0: V3 = [0, PS - 0.15, RIDGE], r1: V3 = [0, PN - 2.9, RIDGE]
    tile.quad(b, c, r1, r0); tile.quad(d, a, r0, r1); tile.tri(c, d, r1)
    tile.quad(d, c, b, a)
    brick.tri(a, b, r0) // the gable closes the roof at its south edge
    const g = new Face([0, PS - 0.15], [0, -1])
    g.poly(win, under(segArc(0, 0.5, 46.0, 0.48, SEG), 44.7), 0.05)
    if (detail) {
      beam(tile, [0, PS - 0.2, RIDGE], [0, PN - 2.9, RIDGE], 0.24, 0.2)
      for (const s of [-1, 1]) beam(tile, [0, PN - 2.9, RIDGE], [s * (PX + o), PN + o, EAVE], 0.2, 0.16)
      const e = new Face([PX, 0], [1, 0])
      for (const y of [-6.8, -3.4, 0]) e.poly(win, under(segArc(y, 0.42, 45.1, 0.4, 6), 44.6), 0.05)
      for (const y of [3.4, 6.8]) for (const q of [-0.55, 0.55]) e.panel(win, y + q - 0.4, y + q + 0.4, 44.85, 45.5)
      const n = new Face([0, PN], [0, 1])
      for (const t of [-1.7, 1.7]) for (const q of [-0.5, 0.5]) n.panel(win, t + q - 0.38, t + q + 0.38, 44.85, 45.5)
    }
  }
  // west of it the brick rises flush with the wall below
  const WX = -(HX - IN) + 0.18 // behind the parapet's tracery
  box3(brick, WX, -1, -6.1, 1, DECK, 46.0)
  tile.quad([WX - 0.15, -6.25, 45.95], [-1.4, -6.25, 47.05], [-1.4, 1, 47.05], [WX - 0.15, 1, 45.95])
  brick.tri([WX, -6.1, 46], [-1.4, -6.1, 46], [-1.4, -6.1, 47])
  {
    const w = new Face([WX, 0], [-1, 0])
    if (detail) for (const t of [0.6, 1.9, 3.2]) w.panel(win, t - 0.2, t + 0.2, 45.0, 45.8)
  }
  { // chimney, an octagonal turret with a cap
    const c: XY = [-2.95, -4.9]
    octagon(trim, ...c, [[0.92, 45.9], [0.92, 46.5], [0.66, 46.6], [0.66, 47.6], [0.86, 47.72], [0.86, 47.9], [0.42, 48.15]])
    octagon(roof, ...c, [[0.32, 48.15], [0.32, 48.35], [0.55, 48.4], [0, 48.6]])
    if (detail) for (let k = 0; k < 8; k += 2) { const q = (k * Math.PI) / 4, n: XY = [Math.cos(q), Math.sin(q)]; new Face([c[0] + n[0] * 0.66, c[1] + n[1] * 0.66], n).panel(win, -0.1, 0.1, 46.8, 47.35) }
  }

  // --- the tower -----------------------------------------------------------
  const TX = -1.15, TY = 3.5, TH = 2.7
  const sq = (h: number): XY[] => [[TX - h, TY - h], [TX + h, TY - h], [TX + h, TY + h], [TX - h, TY + h]]
  const STR = 51.0
  walls(brick, sq(TH), DECK, STR)
  walls(trim, sq(TH), STR, STR + 0.25, sq(TH + 0.18)); walls(trim, sq(TH + 0.18), STR + 0.25, STR + 0.45); walls(trim, sq(TH + 0.18), STR + 0.45, STR + 1.0, sq(2.3))
  const T: { n: XY; k: string }[] = [{ n: [0, 1], k: 'n' }, { n: [1, 0], k: 'e' }, { n: [0, -1], k: 's' }, { n: [-1, 0], k: 'w' }]
  const tf = (n: XY, d: number) => new Face([TX + n[0] * d, TY + n[1] * d], n)
  // belfry: a dark, lit core behind three arched openings a side
  const SILL = 53.0, SPR = 55.0, TOP = 56.3
  walls(trim, sq(2.3), STR + 1.0, SILL); walls(win, sq(1.95), SILL, 55.6)
  cap(trim, sq(2.3), SILL); cap(roof, sq(2.3), TOP)
  for (const { n, k } of T) {
    const f = tf(n, 2.3), w = 0.36, pitch = 1.02
    const at = [-pitch, 0, pitch], cuts = [-2.3, ...at.flatMap((t) => [t - w, t + w]), 2.3]
    for (let i = 0; i < cuts.length; i += 2) f.box(trim, cuts[i], cuts[i + 1], SILL, SPR, -0.35, 0)
    let last = -2.3
    for (const t of at) {
      f.panel(trim, last, t - w, SPR, TOP, 0)
      overArch(trim, f, segArc(t, w, SPR, 0.28, detail ? 6 : 2), TOP, 0, -0.35)
      last = t + w
      if (detail) f.box(trim, t - 0.36, t + 0.36, 52.2, 52.85, 0, 0.07)
    }
    f.panel(trim, last, 2.3, SPR, TOP, 0)
    f.box(trim, -2.42, 2.42, TOP - 0.3, TOP, -0.02, 0.2)
    tracery(tf(n, 2.4), -2.0, 2.0, TOP, 57.35, detail ? 4 : 3, -0.22, 0, 0.17)
    if (detail) for (const t of [-1, 0, 1]) lathe(trim, ...(tf(n, 2.3).P(t, 0).slice(0, 2) as XY), [[0.12, 57.35], [0.05, 57.7], [0.11, 57.85], [0, 58.3]], 6)
    // shaft: pilaster strips and the three slots under the belfry
    const g = tf(n, TH)
    if (detail) for (const t of [-TH + 0.35, TH - 0.35]) g.box(brick, t - 0.35, t + 0.35, 45.9, STR - 0.1, 0, 0.1)
    if (detail && k !== 's') for (const t of [-0.55, 0.55]) g.box(brick, t - 0.09, t + 0.09, 46.2, STR - 0.1, 0, 0.08)
    if (k === 'n' || k === 'w') for (const t of [-1.05, 0, 1.05]) g.panel(win, t - 0.2, t + 0.2, 49.0, 50.15)
    if (k === 'e') g.panel(win, -0.3, 0.3, 49.6, 50.1)
  }
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    const x = TX + sx * 2.28, y = TY + sy * 2.28
    box3(trim, x - 0.36, x + 0.36, y - 0.36, y + 0.36, STR + 0.6, TOP + 0.1, { ch: 0.16 })
    pinnacle(x - sx * 0.02, y - sy * 0.02, TOP, 57.9, 60.6, 0.34)
  }
  { // the stair turret on its south side, eight-sided, and the shed below it
    const c: XY = [TX - 0.1, 0.35]
    octagon(brick, ...c, [[1.75, DECK], [1.75, STR]])
    octagon(trim, ...c, [[1.75, STR], [1.92, STR + 0.25], [1.92, STR + 0.45], [1.65, STR + 0.9], [1.65, 53.8], [1.72, 53.9], [1.72, 54.1]])
    octagon(roof, ...c, [[1.72, 54.1], [0, 54.6]])
    if (detail) for (const k of [4, 5, 6, 7]) {
      const q = (k * Math.PI) / 4, n: XY = [Math.cos(q), Math.sin(q)], d = 1.65
      new Face([c[0] + n[0] * d, c[1] + n[1] * d], n).panel(win, -0.17, 0.17, 52.75, 53.5, 0.05)
    }
    box3(brick, WX, -1.9, -1.4, 1, 45.9, 48.3)
    box3(roof, WX - 0.12, -1.8, -1.52, 0.95, 48.3, 48.5, { bottom: true })
    const w = new Face([WX, 0], [-1, 0])
    w.panel(win, 0.1, 0.5, 47.0, 48.0)
  }

  // --- the white fire escape on the south end of the west wall -------------
  {
    const x0 = -(HX - IN), xo = x0 - 2.15, S0 = -8.5, S1 = -6.5, N0 = -3.7, N1 = -4.4
    for (let i = 0; i < 4; i++) {
      const z = 42.3 - i * 3.24
      box3(trim, xo, x0 + (i === 3 ? 0 : 0.02), S0, S1, z - 0.2, z, { bottom: true })
      if (i === 3) break
      const mz = z - 1.62
      box3(trim, xo, x0, N1, N0, mz - 0.18, mz, { bottom: true })
      beam(trim, [xo + 0.5, S1 - 0.05, z - 0.12], [xo + 0.5, N1 + 0.05, mz - 0.1], 0.9, 0.2)
      beam(trim, [x0 - 0.55, N1 + 0.05, mz - 0.1], [x0 - 0.55, S1 - 0.05, z - 3.24 - 0.1], 0.9, 0.2)
      if (detail) {
        beam(trim, [xo + 0.05, S1, z + 0.95], [xo + 0.05, N1, mz + 0.95], 0.07, 0.09)
        beam(trim, [xo + 0.05, N1, mz + 0.95], [xo + 0.05, N0, mz + 0.951], 0.07, 0.09)
        beam(trim, [xo + 0.05, S0, z + 0.95], [xo + 0.05, S1, z + 0.951], 0.07, 0.09)
        beam(trim, [xo, S0 + 0.04, z + 0.95], [x0, S0 + 0.04, z + 0.951], 0.07, 0.09)
        for (const y of [S0 + 0.7, S1]) box3(trim, xo + 0.02, xo + 0.08, y - 0.03, y + 0.03, z, z + 0.93)
      }
    }
    const w = detail ? 0.07 : 0.1
    for (const y of [S0 + w, N0 - w]) box3(trim, xo - w + 0.05, xo + w + 0.05, y - w, y + w, 30.85, y < -5 ? 43.3 : 41.7)
  }

  lower([brick, trim, win, tile, roof, door], BASE)
  return { brick, trim, win, tile, roof, door }
}

export const ANCHOR: [number, number] = [35.5949695, -82.5505517]

if (import.meta.main) {
  for (const detail of [false, true]) {
    const p = build(detail)
    await save('avl-jackson-building', 'Jackson Building', ANCHOR, BEARING, [
      { part: p.brick, material: finish('jackson-brick', 0xd9c49c) },
      { part: p.trim, material: finish('jackson-terracotta', 0xefdfc4) },
      { part: p.win, material: PALETTE.window },
      { part: p.tile, material: finish('jackson-tile', 0xb0655a) },
      { part: p.roof, material: PALETTE.roof },
      { part: p.door, material: { ...PALETTE.entrance, color: 0x7f8f9b } },
    ], detail)
  }
}
