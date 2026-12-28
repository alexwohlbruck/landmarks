/**
 * Chapel St. Georg, Neubrandenburg, Germany: a small Brick Gothic hospital
 * chapel outside the Treptower Tor, first half of the 15th century, with a
 * hipped tile roof and a timber-framed roof turret with an open octagonal
 * lantern (second half of the 18th century, replaced by a copy in 1994).
 *
 *   bun generators/neubrandenburg-st-georg.ts
 *
 * Frame: metres, z up, +y along the bearing (0.8 degrees, about north), +x
 * east. Anchor: centroid of OSM way/139352893. z = 0 is about 15.2 m above sea
 * level, 0.3 m under the lowest ground at the walls (the map sinks a model by
 * that much); the lawn stands at z 0.35 in the east and 0.65 in the west.
 *
 * Sources
 * - OpenStreetMap (ODbL), way/139352893: position, bearing, 12.91 x 7.33 m.
 *   way/106294100 (Hotel St. Georg, which carries the chapel's name) and
 *   way/106294105 (the hotel's second house) stand 21 m and 16 m away with
 *   open ground between in OSM, orthophoto and surface model: not in the model.
 * - (c) GeoBasis-DE/M-V, DOM1/DGM1 (1 m) and orthophoto DOP, geodaten-mv.de:
 *   ground, roof pitch (1.12), ridge 26.3 m a.s.l., roof 13.6 x 7.9 m, hips.
 * - Wikimedia Commons photos:
 *   https://commons.wikimedia.org/wiki/File:Neubrandenburg_Georgskapelle.jpg
 *     Uwe Barghaan, CC BY 3.0, 2012 (south and east sides)
 *   https://commons.wikimedia.org/wiki/File:Neubrandenburg_Georgskapelle_2.jpg
 *     Uwe Barghaan, CC BY 3.0, 2012 (the east wall, square on; its caption
 *     says "southern wall", the other photos and Wikipedia say east)
 *   https://commons.wikimedia.org/wiki/File:NB-St.-Georg-04-07-2008-164b.jpg
 *     Botaurus stellaris, public domain, 2008 (east and north sides)
 *   https://commons.wikimedia.org/wiki/File:NB-St.-Georg-Kapelle-02-06-2008-074b.jpg
 *     Botaurus stellaris, public domain, 2008 (turret)
 * - https://de.wikipedia.org/wiki/St._Georg_(Neubrandenburg) (CC BY-SA 4.0):
 *   dates, the friezes running round the building, the pointed portals in the
 *   north AND west walls. Its 10.90 x 5.70 m must be the inside: OSM and the
 *   orthophoto both give 12.9 x 7.3 m outside.
 * - Background only, a former state: Caspar David Friedrich's drawing, 1806.
 *
 * Measured: both 2008/2012 photos were solved as cameras against the OSM plan
 * and the surveyed ridge (all points within 3 px); every height, window,
 * niche, turret stage and the dome's profile is read off them that way, to
 * about 0.05 m on the walls and 0.1 m on the turret.
 * Estimated: depths of reveals and niches; the head of the north door and the
 * west half of the north wall, which hang behind a tree (a niche shows there,
 * and a scrap of a window's white reveal; the window follows the rhythm).
 * Doubts: no photo shows the west side. The friezes and the plinth run on as
 * Wikipedia says, and its portal repeats the north one in the middle of the
 * wall; its place and size are guesses, the rest is left plain. The slate and
 * the turret's dark timber share one colour, as do the plinth's fieldstone,
 * the weathered lantern, the shutters and the doors; the gilt ball, vane and
 * star are cream, to stay within six materials.
 */
import { ShapeUtils, Vector2 } from 'three'
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { closeBacks } from './close-backs'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish, PALETTE } from './palette'

const ID = 'neubrandenburg-st-georg'
type XY = [number, number]
type Face = { x: number; y: number; nx: number; ny: number }
/** A hole in a wall; its sides run back to depth d, where a panel closes it unless `open`. */
type Cut = { p: XY[]; d: number; m?: Part; side?: Part; open?: boolean }
type Mats = { brick: Part; white: Part; tile: Part; dark: Part; grey: Part; win: Part }

// ------------------------------------------------------------------ geometry kit
const at = (f: Face, u: number, z: number, d = 0): V3 => [f.x - f.ny * u + f.nx * d, f.y + f.nx * u + f.ny * d, z]
const faceAt = (x: number, y: number, a: number): Face => ({ x, y, nx: Math.round(Math.cos(a) * 1e9) / 1e9, ny: Math.round(Math.sin(a) * 1e9) / 1e9 })
/** A flat fan, leaving out corners that fall together. */
const poly = (p: Part, pts: V3[]) => {
  const q = pts.filter((a: V3, i: number) => { const b = pts[(i + 1) % pts.length]; return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) > 1e-5 })
  for (let i = 1; i + 1 < q.length; i++) p.tri(q[0], q[i], q[i + 1])
}
const rect = (u0: number, u1: number, z0: number, z1: number): XY[] => [[u0, z0], [u1, z0], [u1, z1], [u0, z1]]
const disc = (u: number, z: number, r: number, n: number): XY[] => Array.from({ length: n }, (_: unknown, i: number): XY => { const a = (2 * Math.PI * (i + 0.5)) / n; return [u + r * Math.cos(a), z + r * Math.sin(a)] })
/** A two-centred pointed arch on its jambs, n segments a side. */
function arch(c: number, hw: number, z0: number, zs: number, zt: number, n: number): XY[] {
  const r = zt - zs, R = (hw * hw + r * r) / (2 * hw), top = Math.atan2(r, R - hw), right: XY[] = []
  for (let i = 0; i < n; i++) { const a = (top * i) / n; right.push([hw - R + R * Math.cos(a), zs + R * Math.sin(a)]) }
  return [[c - hw, z0], [c + hw, z0], ...right.map(([x, z]: XY): XY => [c + x, z]), [c, zt], ...right.reverse().map(([x, z]: XY): XY => [c - x, z])]
}
/** A plane outline at depth d with holes. */
function plane(m: Part, f: Face, p: XY[], d: number, holes: XY[][] = [], back = false) {
  const v = (q: XY[]) => q.map(([u, z]: XY) => new Vector2(u, z)), all = [p, ...holes].flat()
  for (const t of ShapeUtils.triangulateShape(v(p), holes.map(v))) {
    const [a, b, c] = t.map((i: number) => all[i]) as [XY, XY, XY]
    const s = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
    if (Math.abs(s) < 1e-7) continue
    const q = s > 0 !== back ? [a, b, c] : [a, c, b]
    m.tri(at(f, q[0][0], q[0][1], d), at(f, q[1][0], q[1][1], d), at(f, q[2][0], q[2][1], d))
  }
}
/** The strip between two like outlines, from depth d0 to d1: running inwards it lines a hole, running outwards it is the edge of a slab. */
function splay(m: Part, f: Face, p: XY[], q: XY[], d0: number, d1: number, from = 0, to = p.length) {
  for (let i = from; i < to; i++) {
    const j = (i + 1) % p.length
    poly(m, [at(f, p[i][0], p[i][1], d0), at(f, p[j][0], p[j][1], d0), at(f, q[j][0], q[j][1], d1), at(f, q[i][0], q[i][1], d1)])
  }
}
/** A face with its holes and niches. */
function relief(m: Part, f: Face, p: XY[], cuts: Cut[]) {
  plane(m, f, p, 0, cuts.map((c: Cut) => c.p))
  for (const c of cuts) if (!c.open) { splay(c.side ?? m, f, c.p, c.p, 0, c.d); plane(c.m ?? m, f, c.p, c.d) }
}
/** A box standing on a face, without its back. */
function box(m: Part, f: Face, u0: number, u1: number, z0: number, z1: number, d0: number, d1: number) {
  const p = rect(u0, u1, z0, z1)
  plane(m, f, p, d1); splay(m, f, p, p, d0, d1)
}
/** A bar between two points of a face: front, long sides and ends. */
function bar(m: Part, f: Face, a: XY, b: XY, w: number, d0: number, d1: number, ends = true) {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]), x = (-(b[1] - a[1]) / l) * (w / 2), y = ((b[0] - a[0]) / l) * (w / 2)
  const p: XY[] = [[a[0] - x, a[1] - y], [b[0] - x, b[1] - y], [b[0] + x, b[1] + y], [a[0] + x, a[1] + y]]
  plane(m, f, p, d1); splay(m, f, p, p, d0, d1, 0, 1); splay(m, f, p, p, d0, d1, 2, 3)
  if (ends) { splay(m, f, p, p, d0, d1, 1, 2); splay(m, f, p, p, d0, d1, 3, 4) }
}
/** A square of half-width h with its corners cut by c, about the turret's axis. */
const cham = (h: number, c: number, z: number): V3[] => ([[h, -h + c], [h, h - c], [h - c, h], [-h + c, h], [-h, h - c], [-h, -h + c], [-h + c, -h], [h - c, -h]] as XY[]).map(([x, y]: XY): V3 => [TX + x, y, z])
/** A regular octagon, r to the middle of its sides. */
const oct = (r: number, z: number): V3[] => cham(r, r * (2 - Math.SQRT2), z)
const loft = (m: Part, rings: V3[][]) => { for (let k = 0; k + 1 < rings.length; k++) rings[k].forEach((a: V3, i: number) => { const j = (i + 1) % rings[k].length; poly(m, [a, rings[k][j], rings[k + 1][j], rings[k + 1][i]]) }) }
/** A ring round the building, `o` outside its walls. */
const round = (o: number, z: number): V3[] => [[-HX - o, -HY - o, z], [HX + o, -HY - o, z], [HX + o, HY + o, z], [-HX - o, HY + o, z]]

// ------------------------------------------------------------------ plan and heights
const HX = 6.453, HY = 3.664 // half the outline
const TX = -0.08, TH = 1.49 // the turret's middle and half-width
const PL = 1.08, RL = 1.32 // top of the fieldstone plinth and of the brick course on it
const B: [number, number][] = [[2.28, 2.41], [2.5, 2.64]] // the two rows of the dog-tooth band
const FZ0 = 6.07, FZ1 = 6.53, CO = 6.72 // the diaper frieze, the foot of the cornice
const DOOR = 1.12 // the north door, measured from the middle towards the west

export function build(D: boolean): Mats {
  const M: Mats = { brick: new Part(), white: new Part(), tile: new Part(), dark: new Part(), grey: new Part(), win: new Part() }
  const { brick, white, tile, dark, grey, win } = M
  // u runs to the right as seen from outside: S +x, E +y, N -x, W -y
  const S = faceAt(0, -HY, -Math.PI / 2), E = faceAt(HX, 0, 0), N = faceAt(0, HY, Math.PI / 2), W = faceAt(-HX, 0, Math.PI)
  const hole = (p: XY[]): Cut => ({ p, d: 0, open: true })

  // ---------------------------------------------------------------- openings
  /** A pointed window: splayed white reveal, sloping brick sill, two lights and an eyelet in brick tracery. */
  function windowAt(f: Face, c: number): Cut {
    const n = D ? 5 : 3, out = arch(c, 0.68, 2.86, 4.83, 5.65, n), inn = arch(c, 0.5, 3.13, 4.8, 5.42, n), d = -0.28, dg = -0.4
    splay(brick, f, out, inn, 0, d, 0, 1); splay(white, f, out, inn, 0, d, 1)
    const holes = [-1, 1].map((s: number) => arch(c + s * 0.245, 0.17, 3.2, 4.66, 4.98, D ? 4 : 1))
    if (D) holes.push([[c, 4.92], [c + 0.15, 5.11], [c, 5.32], [c - 0.15, 5.11]])
    plane(brick, f, inn, d, holes)
    for (const h of holes) { splay(brick, f, h, h, d, dg); plane(win, f, h, dg) }
    if (D) for (const s of [-1, 1]) box(dark, f, c + s * 0.245 - 0.17, c + s * 0.245 + 0.17, 4.05, 4.09, dg, dg + 0.06)
    return hole(out)
  }
  /** A blind niche: two white lancets under a white roundel. */
  function niche(f: Face, c: number, hw: number, z0: number): Cut[] {
    const lw = (hw - 0.05) / 2, zr = 5.1
    if (!D) return [...[-1, 1].map((s: number): Cut => ({ p: arch(c + s * (0.05 + lw), lw, z0, 4.45, 4.76, 1), d: -0.08, m: white })), { p: disc(c, zr, 0.27, 8), d: -0.08, m: white }]
    const d0 = -0.14, d1 = -0.06
    box(brick, f, c - 0.05, c + 0.05, z0, 4.5, d0, d1)
    for (const s of [-1, 1]) {
      const h = arch(c + s * (0.05 + lw), lw + 0.03, z0, 4.45, 4.8, 3).slice(2)
      for (let i = 0; i + 1 < h.length; i++) bar(brick, f, h[i], h[i + 1], 0.07, d0, d1)
    }
    const o = disc(c, zr, 0.335, 14), r = disc(c, zr, 0.255, 14)
    plane(brick, f, o, d1, [r]); splay(brick, f, o, o, d0, d1); splay(brick, f, r, r, d1, d0)
    return [{ p: arch(c, hw, z0, 4.95, 5.62, 5), d: d0, m: white }]
  }
  /** The moulded brick diaper: crossing bars before a plastered ground. */
  function diaper(f: Face, u0: number, u1: number, z0: number, z1: number): Cut {
    if (!D) return { p: rect(u0, u1, z0, z1), d: -0.08 }
    const n = Math.max(1, Math.round((u1 - u0) / 0.26)), w = (u1 - u0) / n, run = ((z1 - z0) / 0.3) * w, k = Math.ceil(run / w)
    for (let i = -k; i <= n; i++) for (const s of [1, -1]) {
      // z rises from z0 to z1 over `run`; cut at the ends of the panel
      const a = u0 + i * w, t0 = Math.max(0, (u0 - a) / run), t1 = Math.min(1, (u1 - a) / run)
      if (t1 - t0 < 0.08) continue
      const q = (t: number): XY => { const u = a + run * t; return [s > 0 ? u : u0 + u1 - u, z0 + (z1 - z0) * t] }
      bar(brick, f, q(t0), q(t1), 0.085, -0.12, -0.03, false)
    }
    return { p: rect(u0, u1, z0, z1), d: -0.12, m: white }
  }
  /** A pointed portal in stepped orders, white faces and brick edges; the door stands at the ground there. */
  function portal(f: Face, c: number, z0: number): Cut {
    const hw = [1.0, 0.87, 0.73, 0.6], zs = z0 + 1.35, zt = [z0 + 2.62, z0 + 2.45, z0 + 2.29, z0 + 2.13], n = D ? 6 : 3
    const a = hw.map((h: number, i: number) => arch(c, h, z0, zs, zt[i], n))
    if (D) for (let i = 0; i < 3; i++) {
      const d = -0.17 * i
      splay(brick, f, a[i], a[i], d, d - 0.17); splay(white, f, a[i], a[i + 1], d - 0.17, d - 0.17, 1)
    } else { splay(brick, f, a[0], a[3], 0, -0.5, 0, 1); splay(white, f, a[0], a[3], 0, -0.5, 1) }
    const dl = D ? -0.51 : -0.5
    plane(grey, f, a[3], dl)
    return hole(a[0])
  }

  // ---------------------------------------------------------------- walls
  /** A row of white bricks set on edge, from u0 to u1, its points in the wall's face. */
  function teeth(f: Face, u0: number, u1: number, z0: number, z1: number) {
    if (!D) { plane(white, f, rect(u0, u1, z0, z1), 0); return }
    const n = Math.round((u1 - u0) / 0.235), w = (u1 - u0) / n, d = -0.1
    for (let i = 0; i < n; i++) {
      const a = u0 + i * w, m = a + w / 2, b = a + w
      poly(white, [at(f, a, z0), at(f, m, z0, d), at(f, m, z1, d), at(f, a, z1)])
      poly(white, [at(f, m, z0, d), at(f, b, z0), at(f, b, z1), at(f, m, z1, d)])
      poly(brick, [at(f, a, z0), at(f, b, z0), at(f, m, z0, d)])
      poly(brick, [at(f, b, z1), at(f, a, z1), at(f, m, z1, d)])
    }
  }
  /** Plinth and brick course from u0 to u1; at a corner of the building they run on to the mitre. */
  function foot(f: Face, u0: number, u1: number, l: boolean, r: boolean) {
    const run = (m: Part, sec: XY[]) => {
      for (let i = 0; i + 1 < sec.length; i++) {
        const [a, z0] = sec[i], [b, z1] = sec[i + 1]
        poly(m, [at(f, u0 - (l ? a : 0), z0, a), at(f, u1 + (r ? a : 0), z0, a), at(f, u1 + (r ? b : 0), z1, b), at(f, u0 - (l ? b : 0), z1, b)])
      }
      const e = (u: number) => [at(f, u, sec[0][1]), ...sec.map(([d, z]: XY) => at(f, u, z, d)), at(f, u, sec[sec.length - 1][1])]
      if (!l) poly(m, e(u0))
      if (!r) poly(m, e(u1).reverse())
    }
    run(grey, [[0.07, 0], [0.07, PL]])
    run(brick, [[0.07, PL], [0.12, PL + 0.02], [0.12, PL + 0.13], [0, RL]])
  }
  /** One wall. The bands stop at `bay`, from u0 to u1; with a door in it the plinth stops there too. */
  function wall(f: Face, h: number, cuts: Cut[], bay?: { u0: number; u1: number; door: boolean }) {
    const top = FZ0 - 0.08, side = (u: number, e: number): XY[] => [[e, RL], ...B.flatMap(([z0, z1]: [number, number]): XY[] => [[e, z0], [u, z0], [u, z1], [e, z1]]), [e, top]]
    if (bay) {
      const { u0, u1, door } = bay, low: XY[] = door ? [[u0, RL], [u0, 0], [u1, 0], [u1, RL]] : []
      relief(brick, f, [...low, ...side(u1, h), ...side(u0, -h).reverse()], cuts)
      for (const [z0, z1] of B) { teeth(f, -h, u0, z0, z1); teeth(f, u1, h, z0, z1) }
      if (door) { foot(f, -h, u0, true, false); foot(f, u1, h, false, true) }
    } else {
      plane(brick, f, rect(-h, h, RL, B[0][0]), 0); plane(brick, f, rect(-h, h, B[0][1], B[1][0]), 0)
      relief(brick, f, rect(-h, h, B[1][1], top), cuts)
      for (const [z0, z1] of B) teeth(f, -h, h, z0, z1)
    }
    if (!bay?.door) foot(f, -h, h, true, true)
    relief(brick, f, rect(-h, h, top, CO + 0.1), [diaper(f, -h + 0.28, h - 0.28, FZ0, FZ1)])
  }
  wall(S, HX, [-3.82, -1.23, 1.42, 4.15].map((c: number) => windowAt(S, c)))
  {
    const seg = D ? 6 : 3, p: XY[] = [[-0.42, 1.84], [0.83, 1.84]]
    for (let i = 0; i <= seg; i++) { const t = 1 - (2 * i) / seg; p.push([0.205 + 0.625 * t, 2.74 + 0.15 * (1 - t * t)]) } // the segmental niche that once held a picture
    wall(E, HY, [...niche(E, -2.42, 0.38, 2.75), windowAt(E, -1.03), windowAt(E, 1.79), ...niche(E, 3.07, 0.37, 2.95), { p, d: -0.12, m: white }, ...niche(E, 0.4, 0.45, 3.2)], { u0: -0.56, u1: 0.97, door: false })
  }
  {
    // over the north door: a white field with the door's arch rising into it, framed by the diaper
    const n = D ? 6 : 3, z0 = 0.5, hood = arch(DOOR, 1.13, z0, z0 + 1.35, z0 + 2.79, 12).slice(2).filter(([u]: XY) => Math.abs(u - DOOR) < 0.66)
    const zl = hood[0][1] - 0.05, field: XY[] = [[DOOR + 0.69, zl], [DOOR + 0.69, 4.36], [DOOR - 0.69, 4.36], [DOOR - 0.69, zl], ...(n > 3 ? hood : hood.filter((_: XY, i: number) => i % 2 === 0)).reverse()]
    const frame = D ? [diaper(N, DOOR - 0.98, DOOR + 0.98, 4.45, 4.88), diaper(N, DOOR - 0.98, DOOR - 0.76, 3.65, 4.38), diaper(N, DOOR + 0.76, DOOR + 0.98, 3.65, 4.38)] : []
    wall(N, HX, [...niche(N, -5.38, 0.38, 2.79), windowAt(N, -4.0), ...niche(N, -2.66, 0.38, 2.77), windowAt(N, -1.3), windowAt(N, 3.68), ...niche(N, 5.05, 0.38, 2.77),
      portal(N, DOOR, z0), { p: field, d: -0.1, m: white }, ...frame], { u0: DOOR - 1.12, u1: DOOR + 1.12, door: true })
  }
  wall(W, HY, [portal(W, 0, 0.68)], { u0: -1.12, u1: 1.12, door: true })

  // ---------------------------------------------------------------- cornice and roof
  loft(brick, D ? [round(0, CO), round(0.07, CO + 0.03), round(0.07, CO + 0.13), round(0.14, CO + 0.18), round(0.14, 7.0)] : [round(0, CO), round(0.13, CO + 0.12), round(0.13, 7.0)])
  const o = 0.24, kink = 0.55, ZE = 7.1, ZK = 7.39, ZR = 11.16, RX = 2.66
  loft(tile, [round(D ? 0.14 : 0.13, 7.0), round(o, 7.0), round(o, ZE), round(o - kink, ZK)])
  const k = round(o - kink, ZK), ra: V3 = [-RX, 0, ZR], rb: V3 = [RX, 0, ZR]
  poly(tile, [k[0], k[1], rb, ra]); poly(tile, [k[1], k[2], rb]); poly(tile, [k[2], k[3], ra, rb]); poly(tile, [k[3], k[0], ra])
  if (D) {
    // ridge and hip tiles
    const cap = (p: V3[]) => {
      const v = p.map((q: V3, i: number): V3[] => {
        const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]), x = (b[1] - a[1]) / l, y = -(b[0] - a[0]) / l
        return ([[0.15, -0.1], [0.09, 0.07], [-0.09, 0.07], [-0.15, -0.1]] as XY[]).map(([s, t]: XY): V3 => [q[0] + x * s, q[1] + y * s, q[2] + t])
      })
      for (let i = 0; i + 1 < v.length; i++) for (let j = 0; j < 4; j++) { const n = (j + 1) % 4; poly(tile, [v[i][j], v[i + 1][j], v[i + 1][n], v[i][n]].reverse()) }
      poly(tile, v[0]); poly(tile, [...v[v.length - 1]].reverse())
    }
    const eave = round(o - 0.02, ZE + 0.02)
    ;[ra, rb, rb, ra].forEach((r: V3, i: number) => cap([eave[i], k[i], r]))
    cap([ra, [TX - TH + 0.1, 0, ZR]]); cap([[TX + TH - 0.1, 0, ZR], rb])
  }

  // ---------------------------------------------------------------- turret: timber frame with brick panels
  const T0 = 9.2, T1 = 13.2, h = TH - 0.07
  for (let i = 0; i < 4; i++) {
    const a = (Math.PI / 2) * i, f = faceAt(TX + h * Math.cos(a), h * Math.sin(a), a), side = i % 2 === 0
    const z0 = side ? 10.86 : 10.87
    relief(brick, f, rect(-h, h, T0, T1), [{ p: rect(-0.52, 0.52, z0, 12.99), d: -0.06, m: grey }])
    for (const s of [-1, 1]) {
      box(dark, f, Math.min(s * 0.51, s * 0.69), Math.max(s * 0.51, s * 0.69), T0, 12.97, 0, 0.07)
      for (const [z, w] of [[11.95, 0.09], [10.78, 0.09]]) box(dark, f, Math.min(s * 0.69, s * 1.3), Math.max(s * 0.69, s * 1.3), z - w, z + w, 0, 0.07)
    }
    box(dark, f, -0.51, 0.51, 10.69, 10.87, 0, 0.07)
    box(dark, f, -1.3, 1.3, 12.96, T1, 0, 0.07)
    // the shutters' curved head board
    const n = D ? 6 : 2, head: XY[] = [[0.51, 12.97], [-0.51, 12.97]]
    for (let j = 0; j <= n; j++) { const t = -1 + (2 * j) / n; head.push([0.51 * t, 12.54 + 0.2 * (1 - t * t)]) }
    plane(dark, f, head, 0.01); splay(dark, f, head, head, -0.06, 0.01, 2)
    if (D) box(grey, f, -0.035, 0.035, z0, 12.74, -0.06, -0.02) // where the leaves meet
    // lead at the foot, on the long slopes
    if (!side) box(dark, f, -TH - 0.08, TH + 0.08, T0, 9.62, 0, 0.17)
  }
  for (const x of [-1, 1]) for (const y of [-1, 1]) {
    const c = TH - 0.1, p = (z: number): V3[] => ([[-0.1, -0.1], [0.1, -0.1], [0.1, 0.1], [-0.1, 0.1]] as XY[]).map(([a, b]: XY): V3 => [TX + x * c + a, y * c + b, z])
    loft(dark, [p(T0), p(T1)])
  }

  // ---------------------------------------------------------------- skirt roof, lantern and dome
  loft(dark, [cham(TH - 0.02, 0, 13.12), cham(1.6, 0, 13.2), cham(1.7, 0, 13.26), cham(1.7, 0, 13.34), ...(D ? [cham(1.49, 0.1, 13.51)] : []), cham(1.3, 0.34, 13.79), ...(D ? [cham(1.18, 0.56, 14.1)] : []), oct(1.1, 14.36), oct(1.17, 14.42), oct(1.17, 14.55), oct(1.03, 14.63)])
  loft(dark, [oct(1.0, 15.2), oct(1.03, 15.26), oct(1.13, 15.31), oct(1.13, 15.4), oct(0.8, 15.46)]); dark.cap(oct(0.8, 15.46), true)
  dark.cap(oct(1.0, 16.9), false)
  loft(dark, [oct(1.0, 16.9), oct(1.12, 17.02), oct(1.27, 17.14), oct(1.27, 17.3), oct(1.1, 17.47), ...(D ? [oct(0.97, 17.67)] : []), oct(0.87, 17.95), oct(0.82, 18.33), oct(0.84, 18.77), oct(0.79, 19.12), ...(D ? [oct(0.68, 19.29)] : []), oct(0.52, 19.46), oct(0.32, 19.76), ...(D ? [oct(0.2, 20.12)] : []), oct(0.05, 21.05)])
  const tan = Math.tan(Math.PI / 8), R = 1.02, t = 0.14
  for (let i = 0; i < 8; i++) {
    const a = (Math.PI / 4) * i, f = faceAt(TX + R * Math.cos(a), R * Math.sin(a), a), w = R * tan, wi = (R - t) * tan
    // the balustrade, closed: turned posts before dark boards
    if (D) {
      relief(grey, f, rect(-w, w, 14.6, 15.28), [{ p: rect(-0.29, 0.29, 14.74, 15.17), d: -0.1, m: dark, side: grey }])
      for (const u of [-0.19, 0, 0.19]) box(grey, f, u - 0.04, u + 0.04, 14.74, 15.17, -0.1, -0.02)
    } else plane(grey, f, rect(-w, w, 14.6, 15.28), 0)
    const p = arch(0, 0.28, 15.44, 16.5, 16.72, D ? 4 : 2)
    p.splice(2, p.length - 2, ...Array.from({ length: (D ? 8 : 4) + 1 }, (_: unknown, j: number): XY => { const b = (Math.PI * j) / (D ? 8 : 4); return [0.28 * Math.cos(b), 16.52 + 0.2 * Math.sin(b)] }))
    plane(grey, f, rect(-w, w, 15.38, 16.95), 0, [p]); plane(grey, f, rect(-wi, wi, 15.38, 16.95), -t, [p], true)
    splay(grey, f, p, p, 0, -t)
  }
  {
    // gilt ball, vane and star
    const n = D ? 12 : 6, ring = (r: number, z: number): V3[] => Array.from({ length: n }, (_: unknown, i: number): V3 => [TX + r * Math.cos((2 * Math.PI * i) / n), r * Math.sin((2 * Math.PI * i) / n), z])
    const pr: XY[] = D ? [[0.05, 21.0], [0.15, 21.06], [0.2, 21.17], [0.24, 21.19], [0.24, 21.25], [0.2, 21.27], [0.15, 21.38], [0.05, 21.44]] : [[0.05, 21.02], [0.2, 21.17], [0.2, 21.27], [0.05, 21.42]]
    loft(white, pr.map(([r, z]: XY) => ring(r, z))); white.cap(ring(pr[0][0], pr[0][1]), false); white.cap(ring(0.05, pr[pr.length - 1][1]), true)
    const rod = D ? 0.025 : 0.045, sq = (z: number): V3[] => [[TX - rod, -rod, z], [TX + rod, -rod, z], [TX + rod, rod, z], [TX - rod, rod, z]]
    loft(dark, [sq(21.38), sq(22.98)])
    const v = faceAt(TX, -0.03, -Math.PI / 2), flag: XY[] = [[0, 21.84], [0.5, 21.8], [0.42, 21.98], [0.52, 22.16], [0, 22.12]]
    plane(white, v, flag, 0); plane(white, v, flag, -0.06, [], true); splay(white, v, flag, flag, -0.06, 0)
    const st: XY[] = D ? Array.from({ length: 16 }, (_: unknown, i: number): XY => { const r = i % 2 ? 0.07 : 0.17, a = (Math.PI * i) / 8; return [r * Math.cos(a), 23.05 + r * Math.sin(a)] }) : [[0.16, 23.05], [0, 23.21], [-0.16, 23.05], [0, 22.89]]
    const s = [...st]; plane(white, v, s, 0.02); plane(white, v, s, -0.08, [], true); splay(white, v, s, s, -0.08, 0.02)
  }
  return M
}

if (import.meta.main) for (const D of [false, true]) {
  const m = build(D)
  const parts: { part: Part; material: MaterialSpec }[] = ([
    [m.brick, finish('brick', 0xa96f5a)], [m.white, finish('plaster', 0xeee6d8)], [m.tile, finish('roof-tile', 0xb8694e)],
    [m.dark, finish('slate-timber', 0x605d5d)], [m.grey, finish('fieldstone', 0xa79d90)], [m.win, PALETTE.window],
  ] as [Part, MaterialSpec][]).map(([part, material]) => ({ part, material }))
  if (D && !process.env.FAST) closeBacks(parts, 1500)
  const file = join(import.meta.dir, '..', 'models', `${ID}${D ? '.detail' : ''}.glb`), glb = writeGlb(ID, parts)
  writeFileSync(file, glb)
  console.log(file, parts.reduce((n, p) => n + p.part.triangles, 0), 'triangles', glb.length, 'bytes')
}
