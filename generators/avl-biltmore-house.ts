/**
 * Biltmore House, Asheville, North Carolina (Richard Morris Hunt, 1889-95):
 * the Chateauesque house, without its stable court. OSM way/225453264.
 *
 * Frame: turned 15 degrees, so local +x is the entrance front (east) and
 * local -x the deer park (west). Heights in the code are metres above the
 * lidar's lowest return (657.59 m); y = 0 is 13.1 of those, the foot of the
 * west basement where the model stands (0.9 m below the lidar's own foot,
 * as the outline lies further down the slope), which puts the entrance court,
 * 24, level with the map's. The east walls run 11 m down into the hill and
 * no detail there starts below 24.
 *
 * Where the house ends: the stable (way/225453265) is another model. This
 * one stops at the chimney gable of the north-east wing (local y = 54) and
 * the north wall of the gatehouse (y = 50.7). The low flat link north of
 * y = 54, about 5 m long, that leads on to the stable is left out.
 *
 * Measured, lidar NC_Phase5_Buncombe_2017 (USGS 3DEP, flown 2017): every
 * plan rectangle, eaves, ridge, tower and chimney position, the winter
 * garden's glass octagon, the stair tower. Lidar and the USGS NAIP aerial
 * agree on the shape and were followed for it.
 * Position: the OSM outline sits about 2.4 m west of the lidar. The anchor is
 * moved by that much (best overlap of the two footprints) so the model stands
 * on its outline: local (0, 0) was measured at -82.55301, 35.54078 in the
 * lidar and is placed at -82.553035, 35.5407873. What is left, up to about 4 m at the
 * library bay, the loggia and the gatehouse, is OSM's simpler tracing.
 * Measured on photos, scaled by the lidar: window and storey heights, the
 * slate top (60), cresting and finials (66) of the entrance tower, which
 * lidar missed, the arcades and dormers.
 * Published (Wikipedia, "Biltmore Estate"): Indiana limestone over a
 * rusticated base, slate roofs, sixteen chimneys (all sixteen are here), the
 * east front, the three south dormers and the polygonal south-west bay.
 * Estimated: the kitchen court's north walls and windows and the north face
 * of the gatehouse (no open photo shows them), windows behind the trees in
 * the west range, and the hidden sides of roof valleys.
 * Simplified: statues, tracery, crockets, gargoyles beyond the tower's front
 * corners, glazing bars, the wisteria pergola and terraces, the flag.
 *
 * Night: no openly licensed night photo was found; only the windows glow.
 *
 * Photos (author, licence):
 * - Biltmore House front facade Asheville North Carolina - May 2026: WillThomas, CC-BY-4.0
 *   https://commons.wikimedia.org/wiki/File:Biltmore_House_front_facade_Asheville_North_Carolina_-_May_2026.jpg
 * - Biltmore Estate from the Lagoon - panoramio: Will Thomas, CC-BY-SA-3.0
 *   https://commons.wikimedia.org/wiki/File:Biltmore_Estate_from_the_Lagoon_-_panoramio.jpg
 * - View from Deer Park. LCCN2016650636: T. H. Lindsey (Library of Congress), Public domain
 *   https://commons.wikimedia.org/wiki/File:View_from_Deer_Park._LCCN2016650636.jpg
 * - Biltmore Estate - side lawn: Daderot, Public domain
 *   https://commons.wikimedia.org/wiki/File:Biltmore_Estate_-_side_lawn.JPG
 * - Weathered Rooftop: Axolotlquestionnaire7, CC-BY-SA-4.0
 *   https://commons.wikimedia.org/wiki/File:Weathered_Rooftop.jpg
 * - Biltmore House, Biltmore Estate, Asheville, NC (32852510828): Warren LeMay, CC0-1.0
 *   https://commons.wikimedia.org/wiki/File:Biltmore_House,_Biltmore_Estate,_Asheville,_NC_(32852510828).jpg
 * - Biltmore House, Biltmore Estate, Asheville, NC (32852506598): Warren LeMay, CC0-1.0
 *   https://commons.wikimedia.org/wiki/File:Biltmore_House,_Biltmore_Estate,_Asheville,_NC_(32852506598).jpg
 * - Biltmore House, Biltmore Estate, Asheville, NC (46727511461): Warren LeMay, CC0-1.0
 *   https://commons.wikimedia.org/wiki/File:Biltmore_House,_Biltmore_Estate,_Asheville,_NC_(46727511461).jpg
 * - Biltmore House, Biltmore Estate, Asheville, NC (46727590161): Warren LeMay, CC0-1.0
 *   https://commons.wikimedia.org/wiki/File:Biltmore_House,_Biltmore_Estate,_Asheville,_NC_(46727590161).jpg
 * - Biltmore House, Biltmore Estate, Asheville, NC (46727483831): Warren LeMay, CC0-1.0
 *   https://commons.wikimedia.org/wiki/File:Biltmore_House,_Biltmore_Estate,_Asheville,_NC_(46727483831).jpg
 * - Biltmore House, Biltmore Estate, Asheville, NC (46727485691): Warren LeMay, CC0-1.0
 *   https://commons.wikimedia.org/wiki/File:Biltmore_House,_Biltmore_Estate,_Asheville,_NC_(46727485691).jpg
 * - Biltmore House, Biltmore Estate, Asheville, NC (46727581641): Warren LeMay, CC0-1.0
 *   https://commons.wikimedia.org/wiki/File:Biltmore_House,_Biltmore_Estate,_Asheville,_NC_(46727581641).jpg
 * - Biltmore back 1: Baseball Bugs, Public domain
 *   https://commons.wikimedia.org/wiki/File:Biltmore_back_1.jpg
 * - Biltmore Estate, Asheville, NC - 51107580701: Sergiy Galyonkin, CC-BY-SA-2.0
 *   https://commons.wikimedia.org/wiki/File:Biltmore_Estate,_Asheville,_NC_-_51107580701.jpg
 * - Biltmore House (Teemu008): Teemu008, CC-BY-SA-2.0
 *   https://www.flickr.com/photos/43943756@N07/7867896948
 * - Biltmore House (colros): colros, CC-BY-SA-2.0
 *   https://www.flickr.com/photos/73416633@N00/15598949258
 * - Biltmore House (jimbowen0306): jimbowen0306, CC-BY-2.0
 *   https://www.flickr.com/photos/82538566@N00/541906975
 * No look-only source shaped the model.
 */
import { writeFileSync } from 'node:fs'
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

type P2 = [number, number]
type Frame = { o: P2; u: P2; n: P2 }

/** All heights are authored in lidar metres; y = 0 is this one. */
const DATUM = 13.1
const COURT = 24 // the entrance court, east
const PLINTH = 25 // top of the rubble basement, west

function build(D: boolean) {
  const lime = new Part(), worn = new Part(), slate = new Part()
  const green = new Part(), win = new Part(), glass = new Part()

  // ---------------------------------------------------------------- helpers
  /** A flat convex polygon facing `n`; `Part.tri` winds it to the normal. */
  const face = (p: Part, pts: V3[], n: V3) => {
    const l = Math.hypot(...n), m: V3 = [n[0] / l, n[1] / l, n[2] / l]
    for (let i = 1; i < pts.length - 1; i++) {
      const [a, b, c] = [pts[0], pts[i], pts[i + 1]]
      const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2]
      if (Math.hypot(uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx) < 1e-5) continue
      p.tri(a, b, c, undefined, undefined, undefined, [m, m, m])
    }
  }
  /** A triangle or quad with its own normal, turned to face away from `from`. */
  const away = (p: Part, pts: V3[], from: V3) => {
    for (let i = 1; i < pts.length - 1; i++) {
      const a = pts[0], b = pts[i], c = pts[i + 1]
      const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
      const n: V3 = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]
      if (Math.hypot(...n) < 1e-5) continue
      const s = n[0] * (a[0] - from[0]) + n[1] * (a[1] - from[1]) + n[2] * (a[2] - from[2])
      if (s >= 0) p.tri(a, b, c)
      else p.tri(a, c, b)
    }
  }
  const ring = (poly: P2[], z: number): V3[] => poly.map(([x, y]) => [x, y, z])
  /** Walls (and lids) of a counter-clockwise convex plan. */
  const prism = (p: Part, poly: P2[], z0: number, z1: number, top = true, bottom = false) => {
    p.loft([ring(poly, z0), ring(poly, z1)])
    if (top) p.cap(ring(poly, z1), true)
    if (bottom) p.cap(ring(poly, z0), false)
  }
  const rect = (x0: number, x1: number, y0: number, y1: number): P2[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
  const box = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, bottom = false) =>
    prism(p, rect(x0, x1, y0, y1), z0, z1, true, bottom)
  /** Push a convex counter-clockwise plan outward by `d`. */
  const grow = (poly: P2[], d: number): P2[] => poly.map((v, i) => {
    const a = poly[(i + poly.length - 1) % poly.length], b = poly[(i + 1) % poly.length]
    const n1 = unit([v[1] - a[1], a[0] - v[0]]), n2 = unit([b[1] - v[1], v[0] - b[0]])
    const k = d / (1 + n1[0] * n2[0] + n1[1] * n2[1])
    return [v[0] + (n1[0] + n2[0]) * k, v[1] + (n1[1] + n2[1]) * k]
  })
  const unit = ([x, y]: P2): P2 => { const l = Math.hypot(x, y); return [x / l, y / l] }

  // A wall to hang things on. Positions along it are absolute: y on the east
  // and west walls, x on the north and south ones.
  const east = (x: number): Frame => ({ o: [x, 0], u: [0, 1], n: [1, 0] })
  const west = (x: number): Frame => ({ o: [x, 0], u: [0, 1], n: [-1, 0] })
  const north = (y: number): Frame => ({ o: [0, y], u: [1, 0], n: [0, 1] })
  const south = (y: number): Frame => ({ o: [0, y], u: [1, 0], n: [0, -1] })
  /** The wall from a to b, counter-clockwise, measured from its middle. */
  const between = (a: P2, b: P2): Frame => {
    const u = unit([b[0] - a[0], b[1] - a[1]])
    return { o: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], u, n: [u[1], -u[0]] }
  }
  const at = (f: Frame, c: number, z: number, d: number): V3 => [f.o[0] + f.u[0] * c + f.n[0] * d, f.o[1] + f.u[1] * c + f.n[1] * d, z]
  const fn = (f: Frame): V3 => [f.n[0], f.n[1], 0]
  const panel = (p: Part, f: Frame, pts: [number, number][], d: number) => face(p, pts.map(([c, z]) => at(f, c, z, d)), fn(f))
  /** A block standing on a wall, from depth d0 to d1; sloped if za/zb differ. */
  const block = (p: Part, f: Frame, c0: number, c1: number, z0: number, z1: number, d0: number, d1: number, slope = 0) => {
    const q = (c: number, z: number, d: number) => at(f, c, z + (c === c1 ? slope : 0), d)
    const m = at(f, (c0 + c1) / 2, (z0 + z1 + slope) / 2, (d0 + d1) / 2)
    away(p, [q(c0, z0, d1), q(c1, z0, d1), q(c1, z1, d1), q(c0, z1, d1)], m)
    away(p, [q(c0, z1, d0), q(c1, z1, d0), q(c1, z1, d1), q(c0, z1, d1)], m)
    if (D) away(p, [q(c0, z0, d0), q(c1, z0, d0), q(c1, z0, d1), q(c0, z0, d1)], m)
    away(p, [q(c0, z0, d0), q(c0, z1, d0), q(c0, z1, d1), q(c0, z0, d1)], m)
    away(p, [q(c1, z0, d0), q(c1, z1, d0), q(c1, z1, d1), q(c1, z0, d1)], m)
  }
  /** A pyramid over a square, for pinnacles, spikes and caps. */
  const spike = (p: Part, x: number, y: number, r: number, z0: number, z1: number) => {
    const q = rect(x - r, x + r, y - r, y + r)
    for (let i = 0; i < 4; i++) p.tri([...q[i], z0], [...q[(i + 1) % 4], z0], [x, y, z1])
  }

  const SEG = D ? 10 : 8
  /** The points of a round head, left to right, springing at z. */
  const arc = (c: number, r: number, z: number, n = SEG): [number, number][] =>
    Array.from({ length: n + 1 }, (_, i) => [c - r * Math.cos((Math.PI * i) / n), z + r * Math.sin((Math.PI * i) / n)])

  type Win = { round?: boolean; cross?: boolean; lights?: number; ogee?: boolean; blind?: boolean }
  /** A window: slate panel, and in the detail model its stone cross and hood. */
  const window = (f: Frame, c: number, w: number, z0: number, z1: number, o: Win = {}) => {
    const r = w / 2, spring = o.round ? z1 - r : z1
    if (o.round && !o.blind) panel(win, f, [[c - r, z0], [c + r, z0], ...arc(c, r, spring).reverse()], 0.04)
    else panel(win, f, [[c - r, z0], [c + r, z0], [c + r, spring], [c - r, spring]], 0.04)
    const bar = 0.17, lights = o.lights ?? 2
    if (lights > 2 || (D && o.cross !== false && w > 1.1)) {
      for (let i = 1; i < lights; i++) {
        const m = c - r + (w * i) / lights, h = o.round && !o.blind ? spring + Math.sqrt(Math.max(0, r * r - (m - c) ** 2)) - 0.05 : spring
        panel(lime, f, [[m - bar / 2, z0], [m + bar / 2, z0], [m + bar / 2, h], [m - bar / 2, h]], 0.07)
      }
      const t = o.round && !o.blind ? spring - 0.1 : z0 + (z1 - z0) * 0.6
      panel(lime, f, [[c - r, t], [c + r, t], [c + r, t + bar], [c - r, t + bar]], 0.08)
      if (D && z1 - z0 > 4.4) panel(lime, f, [[c - r, z0 + 1.9], [c + r, z0 + 1.9], [c + r, z0 + 1.9 + bar], [c - r, z0 + 1.9 + bar]], 0.08)
    }
    if (D) block(worn, f, c - r - 0.2, c + r + 0.2, z0 - 0.22, z0, 0, 0.18)
    if (o.round || o.ogee) hood(f, c, r, spring, !!o.ogee)
    else if (D) block(worn, f, c - r - 0.15, c + r + 0.15, z1, z1 + 0.18, 0, 0.14)
  }
  /** A round hood mould, drawn up into an ogee point and a cross where the house has one. */
  const hood = (f: Frame, c: number, r: number, z: number, ogee: boolean) => {
    if (!D && !ogee) return
    const n = D ? SEG : 4, a = arc(c, r + 0.05, z, n), b = arc(c, r + 0.4, z, n), k = n / 2
    if (ogee) { b[k][1] += r * 0.75; if (D) { b[k - 1][1] += r * 0.12; b[k + 1][1] += r * 0.12 } }
    for (let i = 0; i < n; i++) {
      panel(worn, f, [a[i], a[i + 1], b[i + 1], b[i]], 0.2)
      if (!D) continue
      const p0 = at(f, b[i][0], b[i][1], 0), p1 = at(f, b[i + 1][0], b[i + 1][1], 0)
      const q0 = at(f, b[i][0], b[i][1], 0.2), q1 = at(f, b[i + 1][0], b[i + 1][1], 0.2)
      away(worn, [p0, p1, q1, q0], at(f, c, z, 0.1))
      away(worn, [at(f, ...a[i], 0), at(f, ...a[i + 1], 0), at(f, ...a[i + 1], 0.2), at(f, ...a[i], 0.2)], at(f, c, z + 3 * r, 0.1))
    }
    if (ogee && D) {
      const t = b[k][1]
      block(worn, f, c - 0.12, c + 0.12, t - 0.2, t + 1.1, 0, 0.22)
      block(worn, f, c - 0.38, c + 0.38, t + 0.4, t + 0.66, 0, 0.24)
      for (const s of [-1, 1]) block(worn, f, c + s * (r + 0.4) - 0.22, c + s * (r + 0.4) + 0.22, z - 0.2, z + 0.12, 0, 0.24)
    }
  }

  /** A wall pierced by round-headed openings, with its reveals and soffits. */
  const arcade = (f: Frame, c0: number, c1: number, z0: number, z1: number, holes: { c: number; w: number; crown: number; sill?: number }[], depth = 0.9) => {
    let left = c0
    const flat = (a: number, b: number, za: number, zb: number) => {
      if (b - a < 1e-3) return
      panel(lime, f, [[a, za], [b, za], [b, zb], [a, zb]], 0)
      if (D) face(lime, [at(f, a, za, -depth), at(f, b, za, -depth), at(f, b, zb, -depth), at(f, a, zb, -depth)], [-f.n[0], -f.n[1], 0])
    }
    for (const h of holes) {
      const r = h.w / 2, sp = h.crown - r, a = arc(h.c, r, sp), sill = h.sill ?? z0
      flat(left, h.c - r, z0, z1)
      if (sill > z0) flat(h.c - r, h.c + r, z0, sill)
      for (let i = 0; i < SEG; i++) {
        panel(lime, f, [a[i], a[i + 1], [a[i + 1][0], z1], [a[i][0], z1]], 0)
        if (D) away(lime, [at(f, ...a[i], 0), at(f, ...a[i + 1], 0), at(f, ...a[i + 1], -depth), at(f, ...a[i], -depth)], at(f, h.c, sp + 9, -depth / 2))
      }
      for (const s of [-1, 1]) away(lime, [at(f, h.c + s * r, sill, 0), at(f, h.c + s * r, sp, 0), at(f, h.c + s * r, sp, -depth), at(f, h.c + s * r, sill, -depth)], at(f, h.c + s * (r + 5), sp, -depth / 2))
      hood(f, h.c, r, sp, false)
      left = h.c + r
    }
    flat(left, c1, z0, z1)
  }

  /** A balustrade: a solid band far off, a rail on posts close up. */
  const balustrade = (f: Frame, c0: number, c1: number, z: number, d0 = -0.25, d1 = 0.05, h = 1.05) => {
    if (!D) return block(worn, f, c0, c1, z, z + h, d0, d1)
    block(worn, f, c0, c1, z + h - 0.24, z + h, d0 - 0.05, d1 + 0.05)
    block(worn, f, c0, c1, z, z + 0.18, d0, d1)
    const n = Math.max(1, Math.round((c1 - c0) / 0.8))
    for (let i = 0; i <= n; i++) {
      const c = c0 + ((c1 - c0) * i) / n, w = i % 4 === 0 ? 0.22 : 0.11
      block(worn, f, Math.max(c0, c - w), Math.min(c1, c + w), z + 0.18, z + h - 0.24, d0 + 0.03, d1 - 0.03)
    }
  }
  /** Cornice round a plan, its top edge carrying the eaves. */
  const cornice = (poly: P2[], z: number, out = 0.45, h = 0.8) => {
    const o = grow(poly, out)
    worn.loft(D ? [ring(poly, z - h), ring(grow(poly, out * 0.35), z - h * 0.6), ring(o, z - h * 0.35), ring(o, z)] : [ring(poly, z - h), ring(o, z)])
    worn.cap(ring(o, z), true)
  }
  /** A thin string course, close up only. */
  const string = (poly: P2[], z: number) => {
    if (!D) return
    const o = grow(poly, 0.16)
    worn.loft([ring(poly, z - 0.16), ring(o, z - 0.1), ring(o, z + 0.08), ring(poly, z + 0.16)])
  }

  /** Copper along a hip or ridge, from a to b, standing `t` proud of the slates. */
  const lead = (a: V3, b: V3, w = 0.2, t = 0.1) => {
    const d = [b[0] - a[0], b[1] - a[1]], l = Math.hypot(d[0], d[1])
    const s: P2 = l > 0.05 ? [-d[1] / l, d[0] / l] : [1, 0]
    const p = (v: V3, k: number, up: number): V3 => [v[0] + s[0] * w * k, v[1] + s[1] * w * k, v[2] + up]
    const low: V3 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2 - 1]
    if (!D) return away(green, [p(a, 1, t), p(b, 1, t), p(b, -1, t), p(a, -1, t)], low)
    away(green, [p(a, 1, -0.05), p(b, 1, -0.05), p(b, 0, t * 2), p(a, 0, t * 2)], low)
    away(green, [p(a, -1, -0.05), p(b, -1, -0.05), p(b, 0, t * 2), p(a, 0, t * 2)], low)
  }
  type Rect = [number, number, number, number] // x0 x1 y0 y1
  /**
   * A steep hipped roof from a plan up to a ridge or deck, flared at the
   * eaves. `steps` are [share of the way in, share of the way up].
   */
  const hip = (poly: P2[], z0: number, z1: number, r: Rect, steps: P2[] = [[0.2, 0.13]], leads = true) => {
    const end = poly.map(([x, y]): P2 => [Math.min(r[1], Math.max(r[0], x)), Math.min(r[3], Math.max(r[2], y))])
    const rings = [[0, 0] as P2, ...(D ? steps : steps.slice(0, 1)), [1, 1] as P2].map(([t, h]) =>
      poly.map(([x, y], i): V3 => [x + (end[i][0] - x) * t, y + (end[i][1] - y) * t, z0 + (z1 - z0) * h]))
    const m: V3 = [(r[0] + r[1]) / 2, (r[2] + r[3]) / 2, z0 - 4]
    for (let k = 0; k < rings.length - 1; k++) for (let i = 0; i < poly.length; i++) {
      const j = (i + 1) % poly.length
      away(slate, [rings[k][i], rings[k][j], rings[k + 1][j], rings[k + 1][i]], m)
      if (leads && (D || k > 0)) lead(rings[k][i], rings[k + 1][i])
    }
  }
  /** A ridged roof with plain gable ends of stone; `axis` is the ridge's. */
  const gable = (axis: 'x' | 'y', x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, ends: number[] = []) => {
    const g = 0.45, p = (along: number, across: number, z: number): V3 => (axis === 'x' ? [along, across, z] : [across, along, z])
    const [a0, a1, c0, c1] = axis === 'x' ? [x0, x1, y0, y1] : [y0, y1, x0, x1], c = (c0 + c1) / 2, h = z1 - z0
    for (const [s, e] of [[-1, c0 - g], [1, c1 + g]]) {
      const k = c + s * (c1 - c0) * 0.41, zk = z0 + h * 0.13
      const m = p((a0 + a1) / 2, c, z0 - 4)
      away(slate, [p(a0, e, z0), p(a1, e, z0), p(a1, k, zk), p(a0, k, zk)], m)
      away(slate, [p(a0, k, zk), p(a1, k, zk), p(a1, c, z1), p(a0, c, z1)], m)
      for (const o of ends) { const a = o < 0 ? a0 : a1; face(lime, [p(a, e, z0), p(a, k, zk), p(a, c, z1), p(a, c, z0)], p(o, 0, 0)) }
    }
    // The copper ridge roll with its pierced frieze.
    const q = axis === 'x' ? rect(a0, a1, c - 0.22, c + 0.22) : rect(c - 0.22, c + 0.22, a0, a1)
    prism(green, q, z1 - 0.35, z1 + 0.5)
  }

  /** Copper cresting with a finial at each end, over a deck or short ridge. */
  const cresting = (r: Rect, z: number, h: number, tip: number) => {
    const [x0, x1, y0, y1] = r, q = rect(x0, x1, y0, y1)
    const wide = grow(q, 0.22)
    green.loft(D ? [ring(wide, z - 0.25), ring(q, z + 0.35), ring(q, z + h * 0.5)] : [ring(wide, z - 0.25), ring(q, z + h * 0.5)])
    green.cap(ring(q, z + h * 0.5), true)
    const walls: Frame[] = [south(y0), east(x1), north(y1), west(x0)]
    const spans: P2[] = [[x0, x1], [y0, y1], [x0, x1], [y0, y1]]
    if (D) walls.forEach((f, i) => {
      const [a, b] = spans[i]
      if (b - a < 0.6) return
      block(green, f, a, b, z + h - 0.12, z + h, -0.12, 0)
      const n = Math.max(2, Math.round((b - a) / 0.55))
      for (let k = 0; k <= n; k++) {
        const c = a + ((b - a) * k) / n
        block(green, f, c - 0.06, c + 0.06, z + h * 0.5, z + h + (k % 2 ? 0.3 : 0), -0.12, 0)
      }
    })
    else {
      const long = y1 - y0 > x1 - x0
      box(green, long ? (x0 + x1) / 2 - 0.12 : x0, long ? (x0 + x1) / 2 + 0.12 : x1, long ? y0 : (y0 + y1) / 2 - 0.12, long ? y1 : (y0 + y1) / 2 + 0.12, z + h * 0.5, z + h)
    }
    const long = y1 - y0 > x1 - x0, mx = (x0 + x1) / 2, my = (y0 + y1) / 2
    for (const [x, y] of long ? [[mx, y0], [mx, y1]] : [[x0, my], [x1, my]]) finial(x, y, z + h * 0.5, tip)
  }
  const finial = (x: number, y: number, z0: number, z1: number) => {
    spike(green, x, y, D ? 0.16 : 0.24, z0, z1)
    if (D) for (const t of [0.35, 0.55]) box(green, x - 0.26, x + 0.26, y - 0.26, y + 0.26, z0 + (z1 - z0) * t, z0 + (z1 - z0) * t + 0.16, true)
  }

  /**
   * A stone wall dormer: a cross window under a steep gable between two
   * pinnacled buttresses, its own slate roof running back into the slope.
   */
  const dormer = (f: Frame, c: number, z: number, o: { w?: number; h?: number; peak?: number; back?: number; lights?: number } = {}) => {
    const w = (o.w ?? 2.5) / 2, h = o.h ?? 3.3, peak = o.peak ?? 6, back = o.back ?? 4, d = 0.12
    const top = z + h, tip = z + peak
    panel(lime, f, [[c - w, z - 0.6], [c + w, z - 0.6], [c + w, top], [c - w, top]], d)
    panel(worn, f, [[c - w, top], [c + w, top], [c, tip]], d)
    const m = at(f, c, z, -back / 2)
    for (const s of [-1, 1]) {
      away(slate, [at(f, c + s * w, z - 0.6, d), at(f, c + s * w, top, d), at(f, c + s * w, top, -back), at(f, c + s * w, z - 0.6, -back)], m)
      away(slate, [at(f, c + s * w, top, d), at(f, c, tip - 0.25, d), at(f, c, tip - 0.25, -back), at(f, c + s * w, top, -back)], m)
      // buttress and pinnacle
      const p1 = top + (peak - h) * 0.55
      if (D) block(worn, f, c + s * w - 0.24, c + s * w + 0.24, z - 2.2, p1, d - 0.5, d + 0.3)
      else { // far off, a pointed pier
        const a = c + s * w - 0.28, b = c + s * w + 0.28, o = s < 0 ? a : b
        const pm = at(f, c, z, -1), apex = at(f, c + s * w, p1 + 0.7, d - 0.1)
        away(worn, [at(f, a, z - 0.6, d + 0.3), at(f, b, z - 0.6, d + 0.3), at(f, b, p1, d + 0.3), at(f, a, p1, d + 0.3)], pm)
        away(worn, [at(f, o, z - 0.6, d + 0.3), at(f, o, p1, d + 0.3), at(f, o, p1, d - 0.5), at(f, o, z - 0.6, d - 0.5)], pm)
        away(worn, [at(f, a, p1, d + 0.3), at(f, b, p1, d + 0.3), apex], pm)
        away(worn, [at(f, o, p1, d + 0.3), at(f, o, p1, d - 0.5), apex], pm)
      }
      const q = at(f, c + s * w, 0, d - 0.1)
      if (D) spike(worn, q[0], q[1], 0.27, top + (peak - h) * 0.55, top + (peak - h) * 0.55 + 0.8)
    }
    const g: Frame = { o: [f.o[0] + f.n[0] * d, f.o[1] + f.n[1] * d], u: f.u, n: f.n }
    const ww = w * 2 - 0.95
    window(g, c, ww, z + 0.35, top - 0.35, { lights: o.lights })
    if (D) {
      // blind tympanum, copper ridge and cross
      panel(lime, g, arc(c, ww * 0.42, top - 0.05, 8), 0.05)
      block(green, f, c - 0.09, c + 0.09, tip - 0.3, tip - 0.12, -back, d - 0.1)
      block(worn, f, c - 0.13, c + 0.13, tip - 0.35, tip + 1.25, d - 0.22, d + 0.04)
      block(worn, f, c - 0.42, c + 0.42, tip + 0.45, tip + 0.72, d - 0.22, d + 0.04)
      for (const s of [-1, 1]) block(worn, f, c + s * w * 0.55 - Math.abs(w * 0.38), c + s * w * 0.55 + Math.abs(w * 0.38), top + (peak - h) * 0.5, top + (peak - h) * 0.5 + 0.16, d - 0.2, d)
    } else {
      const q = at(f, c, 0, d - 0.1)
      spike(worn, q[0], q[1], 0.26, tip - 0.4, tip + 1.2)
    }
  }
  /** A little copper-capped dormer sitting on the slates; d is its front, back from the wall. */
  const lucarne = (f: Frame, c: number, z: number, d: number, w = 1.15) => {
    const r = w / 2, h = 1.45, back = 1.9
    const m = at(f, c, z, -d - back / 2)
    away(slate, [at(f, c - r, z, -d), at(f, c + r, z, -d), at(f, c + r, z + h, -d), at(f, c - r, z + h, -d)], m)
    for (const s of [-1, 1]) away(slate, [at(f, c + s * r, z, -d), at(f, c + s * r, z + h, -d), at(f, c + s * r, z + h, -d - back)], m)
    const g: Frame = { o: [f.o[0] - f.n[0] * d, f.o[1] - f.n[1] * d], u: f.u, n: f.n }
    panel(win, g, [[c - r * 0.62, z + 0.25], [c + r * 0.62, z + 0.25], [c + r * 0.62, z + h - 0.12], [c - r * 0.62, z + h - 0.12]], 0.04)
    const e = 0.14, zt = z + h, k = at(f, c, zt + 1, -d - r)
    const o = [at(f, c - r - e, zt, -d + e), at(f, c + r + e, zt, -d + e), at(f, c + r + e, zt, -d - back), at(f, c - r - e, zt, -d - back)]
    const lid: V3[] = D ? [at(f, c - r * 0.75, zt + 0.55, -d - 0.12), at(f, c + r * 0.75, zt + 0.55, -d - 0.12), at(f, c + r * 0.75, zt + 0.55, -d - back), at(f, c - r * 0.75, zt + 0.55, -d - back)] : o
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4
      if (D && i !== 2) away(green, [o[i], o[j], lid[j], lid[i]], m)
      if (i !== 2) away(green, [lid[i], lid[j], k], m)
    }
    if (D) {
      spike(green, k[0], k[1], 0.1, k[2] - 0.1, k[2] + 0.9)
      block(green, g, c - r - 0.3, c + r + 0.3, z - 0.12, z + 0.08, -0.2, 0.12)
    }
  }
  /** A panelled stone chimney, square or round, with a corbelled cap. */
  const chimney = (x: number, y: number, sx: number, sy: number, z0: number, z1: number, round = false) => {
    const plan = (k: number): P2[] => round
      ? Array.from({ length: D ? 14 : 8 }, (_, i, ) => { const a = (2 * Math.PI * i) / (D ? 14 : 8); return [x + (sx / 2 + k) * Math.cos(a), y + (sx / 2 + k) * Math.sin(a)] as P2 })
      : rect(x - sx / 2 - k, x + sx / 2 + k, y - sy / 2 - k, y + sy / 2 + k)
    worn.loft(D ? [ring(plan(0.15), z0), ring(plan(0.15), z1 - 5), ring(plan(0), z1 - 4.7), ring(plan(0), z1 - 1)] : [ring(plan(0.05), z0), ring(plan(0.05), z1 - 1)])
    if (D) {
      worn.loft([ring(plan(0), z1 - 1), ring(plan(0.25), z1 - 0.7), ring(plan(0.25), z1 - 0.15), ring(plan(0.1), z1)])
      worn.cap(ring(plan(0.1), z1), true)
      slate.cap(ring(plan(-0.4), z1 + 0.02), true)
      if (!round) for (const [f, c, s] of [[east(x + sx / 2), y, sy], [west(x - sx / 2), y, sy], [north(y + sy / 2), x, sx], [south(y - sy / 2), x, sx]] as [Frame, number, number][]) {
        const n = Math.max(2, Math.round(s / 0.9))
        for (let i = 0; i < n; i++) {
          const a = c - s / 2 + (s * i) / n + 0.16, b = c - s / 2 + (s * (i + 1)) / n - 0.16
          panel(lime, f, [[a, z1 - 4.4], [b, z1 - 4.4], [b, z1 - 1.5], [(a + b) / 2, z1 - 1.2], [a, z1 - 1.5]], 0.03)
        }
      }
    } else {
      worn.loft([ring(plan(0.25), z1 - 1), ring(plan(0.25), z1)])
      worn.cap(ring(plan(0.25), z1), true)
    }
  }

  // ----------------------------------------------------------------- massing
  // The west side stands on a tall rubble basement down to the deer park; the
  // same walls run on down behind the east court.
  const body = (poly: P2[], eave: number, base: Part | null = worn) => {
    if (base) prism(base, poly, DATUM, PLINTH, false)
    prism(lime, poly, PLINTH, eave, false)
    cornice(poly, eave)
  }
  /** The battered foot of a bay on the west. */
  const batter = (poly: P2[], out = 1.1) => {
    worn.loft([ring(grow(poly, out), DATUM), ring(grow(poly, 0.12), 21.5), ring(grow(poly, 0.12), PLINTH)])
    worn.cap(ring(grow(poly, 0.12), PLINTH), true)
  }

  // South pavilion: the library, and the taller bay on its west end.
  const libW: P2[] = [[-20.5, -51.3], [-17.8, -55.3], [-14.2, -55.3], [-11.5, -51.9], [-11.5, -38.4], [-20.5, -38.4]]
  body(libW, 42.3, null); batter(libW, 0.7)
  hip(grow(libW, 0.45), 42.3, 53.4, [-16.1, -14.3, -51, -42.2], [[0.16, 0.08], [0.55, 0.45]])
  cresting([-16.1, -14.3, -51, -42.2], 53.4, 2, 58)
  const libE = rect(-12.5, 12.2, -51.7, -38.8)
  body(libE, 39.4, lime)
  hip(grow(libE, 0.45), 39.4, 50.2, [-12.5, 5.6, -45.2, -45.2])
  box(green, -12.5, 5.6, -45.42, -44.98, 49.9, 50.8)

  // South wing, its ground floor open to the court behind an arcade.
  // The back walls of the arcade and the loggia stand in shade: the darker stone.
  prism(worn, rect(-12.7, -1.6, -39, -10), DATUM, 30.6, false)
  prism(lime, rect(-12.7, -1.6, -39, -10), 30.6, 36.6, false)
  prism(lime, rect(-1.6, 1.6, -39, -10), 30.1, 36.6, false, true)
  cornice(rect(-12.7, 1.6, -39, -10), 36.6)
  gable('y', -12.7, 1.6, -45, -6, 36.6, 49.3)
  arcade(east(1.6), -35, -21.6, COURT - 0.6, 30.1, [
    { c: -32.9, w: 2.5, crown: 29.2 }, { c: -29.4, w: 2.9, crown: 29.2 }, { c: -25.7, w: 2.5, crown: 29.2 }, { c: -22.9, w: 2.1, crown: 29.2 },
  ])
  // The porch where the wing meets the library.
  arcade(east(6.6), -38.4, -35, COURT - 0.6, 32, [{ c: -36.7, w: 2.3, crown: 29.2 }], 0.7)
  arcade(north(-35), 1.6, 6.6, COURT - 0.6, 32, [{ c: 4, w: 2.6, crown: 29.2 }], 0.7)
  worn.cap(ring(rect(1.6, 6.7, -38.4, -34.9), 32), true)
  lime.cap(ring(rect(1.6, 6.6, -38.4, -35), 30.2), false)
  // Pale back wall of the arcade, already the wing's own; give it its floor.
  worn.cap(ring(rect(-1.6, 1.6, -38.4, -21), COURT + 0.15), true)

  // The loggia over the deer park: six arches in three pairs.
  const LW = -18.5
  prism(worn, rect(LW, -12.7, -39, -11), DATUM, PLINTH, true)
  const loggia = [-14.2, -18.2, -23.1, -27.1, -32, -36]
  arcade(west(LW), -38.4, -11.7, PLINTH, 32.2, [...loggia].reverse().map((c) => ({ c, w: 3.1, crown: 30, sill: PLINTH })))
  lime.cap(ring(rect(LW, -12.7, -38.4, -11.7), 30.6), false)
  worn.cap(ring(rect(LW, -12.7, -38.4, -11.7), 32.2), true)
  block(worn, west(LW), -38.4, -11.7, 32, 33, -0.4, 0.2)
  for (const c of loggia) {
    balustrade(west(LW), c - 1.55, c + 1.55, PLINTH, -0.6, -0.3, 1)
    for (const z of D ? [c] : []) window(west(-12.7), z, 1.9, PLINTH + 0.1, 29.3, { round: true })
  }
  if (!D) for (const c of loggia) panel(win, west(-12.7), [[c - 0.95, PLINTH], [c + 0.95, PLINTH], [c + 0.95, 29], [c - 0.95, 29]], 0.04)
  for (const c of [-12.1, -20.6, -29.5, -37.9]) block(worn, west(LW), c - 0.35, c + 0.35, DATUM, 33.1, 0, 0.35)

  // The middle range, from the grand staircase to the south-west tower.
  body(rect(-20, 9, -12.2, 0.8), 37.8)
  gable('x', -20, 9, -12.2, 0.8, 37.8, 49.6)
  // The west range behind the winter garden.
  body(rect(-27.4, -13.4, -3, 20), 38.6)
  gable('y', -27.4, -13.4, -5.6, 25.4, 38.6, 50.8)
  // The north range: the banquet hall, with its tall stone gable.
  body(rect(-20, 5.6, 17.6, 33.2), 38)
  gable('x', -20, 5.6, 17.6, 33.2, 38, 50.7, [-1, 1])
  for (const s of [-1, 1]) {
    // coping of the gable
    const a: V3 = [5.6, 25.4 + s * 8.3, 38.2], b: V3 = [5.6, 25.4, 51.6]
    away(worn, [[5.1, a[1], a[2] + .3], [6.1, a[1], a[2] + .3], [6.1, b[1], b[2]], [5.1, b[1], b[2]]], [5.6, 25.4, 38])
    if (D) face(worn, [[6.1, a[1], a[2] - .6], [6.1, a[1], a[2] + .3], [6.1, b[1], b[2]], [6.1, b[1], b[2] - 1]], [1, 0, 0])
  }
  // North pavilion on the court.
  const banq = rect(3, 17.1, 18, 29.9)
  body(banq, 38.4, lime)
  hip(grow(banq, 0.45), 38.4, 49.2, [3, 11.2, 23.9, 23.9])
  box(green, 6, 11.2, 23.7, 24.1, 48.9, 49.7)
  finial(11.2, 23.9, 49.4, 52)

  // The two octagonal towers over the deer park, their roofs drawn up to a
  // short crested ridge.
  const towers: P2[][] = []
  for (const cy of [21.4, -5.6]) {
    const h = 6.1, c = 3.6, x0 = -31.6, x1 = -14.6
    const poly: P2[] = [[x0 + c, cy - h], [x1 - c, cy - h], [x1, cy - h + c], [x1, cy + h - c], [x1 - c, cy + h], [x0 + c, cy + h], [x0, cy + h - c], [x0, cy - h + c]]
    towers.push(poly)
    body(poly, 42.3, null); batter(poly)
    const r: Rect = [-25.4, -20.4, cy - 0.45, cy + 0.45]
    hip(grow(poly, 0.45), 42.3, 57.2, r, [[0.13, 0.07], [0.6, 0.5]])
    cresting(r, 57.2, 1.7, 61.6)
  }

  // The entrance tower.
  const TX = 17.3, tower = rect(5.6, TX, -12.1, 0.3)
  body(tower, 45.1, lime)
  hip(rect(6.3, 16.7, -11.5, -0.3), 45.1, 59.9, [10.4, 13, -7.4, -4.5], [[0.1, 0.05], [0.22, 0.15]])
  cresting([10.4, 13, -7.4, -4.5], 59.9, 2.8, 66.3)
  for (const [f, a, b] of [[east(TX + 0.4), -12.5, 0.7], [north(0.7), 5.2, 17.7], [south(-12.5), 5.2, 17.7]] as [Frame, number, number][]) balustrade(f, a, b, 45.1, -0.3, 0, 1.15)

  // The staircase tower: an octagon wound round by the stair's balustrades.
  const SC: P2 = [2.5, -16], SR = 6.6, k8 = SR * Math.tan(Math.PI / 8)
  const oct = (cx: number, cy: number, r: number): P2[] => Array.from({ length: 8 }, (_, i) => {
    const a = (Math.PI / 4) * i - Math.PI / 8, q = r / Math.cos(Math.PI / 8)
    return [cx + q * Math.cos(a), cy + q * Math.sin(a)]
  })
  const stair = oct(...SC, SR)
  prism(lime, stair, DATUM, 45, false)
  cornice(stair, 45, 0.4, 0.7)
  const lid = oct(...SC, 4.6)
  worn.loft([ring(lid, 45), ring(lid, 45.6)]); worn.cap(ring(lid, 45.6), true); green.loft([ring(oct(...SC, 3.2), 45.6), ring(oct(...SC, 2.6), 46.5), ring(oct(...SC, 0.9), 47.1)]); green.cap(ring(oct(...SC, 0.9), 47.1), true)
  // Turret between the stair and the tower, with a stone cupola.
  const cup = rect(7.4, 10.5, -14.7, -11.6)
  prism(lime, cup, DATUM, 47.2, false); cornice(cup, 47.4, 0.25, 0.6)
  {
    const c: P2 = [8.95, -13.15], prof: P2[] = D ? [[1.5, 47.4], [1.55, 48], [1.3, 48.8], [0.8, 49.4], [0.3, 50], [0.18, 50.8]] : [[1.5, 47.4], [1.45, 48.4], [0.6, 49.6], [0.18, 50.8]]
    worn.loft(prof.map(([r, z]) => ring(oct(...c, r), z)))
    worn.cap(ring(oct(...c, 0.18), 50.8), true)
    box(worn, c[0] - 0.15, c[0] + 0.15, c[1] - 0.15, c[1] + 0.15, 50.6, 52.2)
    box(worn, c[0] - 0.15, c[0] + 0.15, c[1] - 0.55, c[1] + 0.55, 51.1, 51.5, true)
  }

  // The winter garden: an arcaded front, a flat stone roof and the glass
  // octagon with its raised lantern.
  const gard: P2[] = [[-13.6, 0.6], [7.2, 0.6], [6.2, 2], [6.2, 18.2], [-13.6, 18.2]]
  prism(lime, gard, DATUM, 32.6, false)
  const wing = rect(6.2, 13.8, 14.6, 18.2)
  prism(lime, wing, DATUM, 32.6, false)
  for (const p of [gard, wing]) { cornice(p, 33, 0.25, 0.7); string(p, 30.7) }
  {
    const c: P2 = [-6.2, 7.6]
    const o = [6.7, 3.9, 4.35, 1.3].map((r) => oct(...c, r))
    glass.loft([ring(o[0], 33.1), ring(o[1], 35.9)])
    win.loft([ring(o[1], 35.9), ring(o[1], 36.9)])
    green.loft([ring(o[2], 36.75), ring(o[2], 37)])
    green.cap(ring(o[2], 36.75), false)
    glass.loft([ring(o[2], 37), ring(o[3], 39.6)])
    for (let i = 0; i < 8; i++) {
      lead([...o[0][i], 33.1], [...o[1][i], 35.9], 0.16, 0.06)
      lead([...o[2][i], 37], [...o[3][i], 39.6], 0.16, 0.06)
      if (D) {
        const j = (i + 1) % 8
        for (const t of [1 / 3, 2 / 3]) {
          const q = (r: P2[], z: number): V3 => [r[i][0] + (r[j][0] - r[i][0]) * t, r[i][1] + (r[j][1] - r[i][1]) * t, z]
          lead(q(o[0], 33.1), q(o[1], 35.9), 0.07, 0.04)
          lead(q(o[2], 37), q(o[3], 39.6), 0.07, 0.04)
        }
        const f = between(o[1][i], o[1][j])
        for (const s of [-0.8, 0, 0.8]) block(green, f, s - 0.08, s + 0.08, 35.9, 36.8, 0, 0.08)
      }
    }
    green.loft([ring(oct(...c, 1.35), 39.55), ring(oct(...c, 0.25), 40.6)])
    finial(c[0], c[1], 40.5, 42.6)
  }

  // North-west service wing, with its end gable and chimney.
  body(rect(-25.9, -16.3, 26, 47.8), 34.2)
  gable('y', -25.9, -16.3, 26, 47.8, 34.2, 41.7, [1])
  // Flat-roofed service blocks round the kitchen court.
  for (const [a, b, z] of [[-18, -10.5, 41.6], [-1, 6.8, 42.3]]) { const p = rect(a, b, 32, 38.4); prism(lime, p, DATUM, z, false); cornice(p, z, 0.25, 0.6) }
  box(lime, -10.5, -1, 32, 35.6, DATUM, 31)
  // North-east wing, and the low front between the two pavilions.
  body(rect(4.2, 12.9, 28, 54), 34.4, lime)
  gable('y', 4.2, 12.9, 28, 54, 34.4, 42.4, [1])
  const front = rect(12, 17.3, 30, 38.6)
  prism(lime, front, DATUM, 32.6, false)
  cornice(front, 32.7)
  away(slate, [[17.75, 30, 32.7], [17.75, 39.05, 32.7], [11.5, 39.05, 37], [11.5, 30, 37]], [12, 34, 20])
  face(slate, [[17.75, 39.05, 32.7], [11.5, 39.05, 37], [11.5, 39.05, 32.7]], [0, 1, 0])
  // The gatehouse over the way to the stable court.
  body(rect(12, 22, 40.2, 50), 34.2, lime)
  gable('x', 12, 22, 40.2, 50, 34.2, 40.4)
  const GX0 = 21.3, GX1 = 29.7, GY0 = 39, GY1 = 50.7, GC = 25.5
  prism(lime, rect(GX0, 23.4, GY0, GY1), DATUM, 31, false)
  prism(lime, rect(27.6, GX1, GY0, GY1), DATUM, 31, false)
  prism(lime, rect(GX0, GX1, GY0, GY1), 31, 34.9, false, true)
  for (const f of [south(GY0), north(GY1)]) {
    const a = arc(GC, 2.1, 27.9)
    for (let i = 0; i < SEG; i++) panel(lime, f, [a[i], a[i + 1], [a[i + 1][0], 31], [a[i][0], 31]], 0)
    hood(f, GC, 2.1, 27.9, true)
  }
  {
    // the vault between the two arches
    const a = arc(GC, 2.1, 27.9)
    for (let i = 0; i < SEG; i++) away(lime, [[a[i][0], GY0, a[i][1]], [a[i + 1][0], GY0, a[i + 1][1]], [a[i + 1][0], GY1, a[i + 1][1]], [a[i][0], GY1, a[i][1]]], [GC, 45, 60])
  }
  const gate = rect(GX0, GX1, GY0, GY1)
  cornice(gate, 35)
  hip(grow(gate, 0.45), 35, 46.6, [25, 26, 44.4, 45.3], [[0.2, 0.1], [0.6, 0.47]])
  cresting([25, 26, 44.4, 45.3], 46.6, 1.2, 50)

  // ---------------------------------------------------------------- chimneys
  chimney(7.6, -6, 1.8, 3.4, 44, 55.3)
  chimney(-21, 0.3, 3.4, 1.7, 44, 56)
  chimney(-20.8, 14.9, 3.4, 1.7, 44, 56)
  chimney(-16.7, 25.4, 2.2, 4.2, 44, 54.2)
  chimney(5.3, 25.4, 2, 4.4, 44, 54.4)
  chimney(-20.6, 46.6, 4, 1.8, 38, 49)
  chimney(-20.8, 35.2, 4, 1.8, 36, 46)
  chimney(9, 52.8, 3, 1.8, 36, 44.8)
  chimney(9.6, 35.2, 3, 2, 36, 45.2)
  chimney(13.6, 45, 1.7, 3.2, 36, 44.2)
  chimney(21.2, 45, 1.7, 3.2, 35, 45.2)
  chimney(-6.5, -11, 3.6, 2, 38, 52.2)
  chimney(-1.8, -20.8, 2, 3.6, 38, 52.4)
  chimney(-2.2, -37.4, 2, 2.6, 36, 52)
  chimney(-10.6, -46.4, 2.4, 2.4, 42, 54.4, true)
  chimney(4, -46.4, 2.4, 2.4, 42, 54.4, true)

  // ------------------------------------------------------- the entrance front
  // Tower: the great door, two tiers of paired lights, the small trefoils
  // and the big gabled dormer in front of the roof.
  const T = east(TX), C = -5.9
  window(T, C, 3.6, COURT, 30, { round: true, ogee: true, cross: false })
  if (D) {
    for (const s of [-1, 1]) {
      block(worn, T, C + s * 3.05 - 0.22, C + s * 3.05 + 0.22, COURT - 1, 44.4, 0, 0.4)
      block(worn, T, C + s * 5.8 - 0.35, C + s * 5.8 + 0.35, COURT - 1, 44.4, -0.2, 0.25)
      window(T, C + s * 1.25, 0.6, 42.2, 43.6, { round: true })
    }
    for (const c of [-0.6, 0.6]) panel(worn, T, [[C + c - 0.06, COURT], [C + c + 0.06, COURT], [C + c + 0.06, 28.4], [C + c - 0.06, 28.4]], 0.07)
    balustrade(T, C - 1.7, C + 1.7, 31.4, 0, 0.35, 1)
  } else for (const s of [-1, 1]) block(worn, T, C + s * 5.8 - 0.35, C + s * 5.8 + 0.35, COURT - 1, 44.4, -0.2, 0.25)
  for (const s of [-1, 1]) {
    window(T, C + s * 0.8, 1.25, 32.6, 35.9, {})
    window(T, C + s * 0.8, 1.25, 38, 41, { round: true })
  }
  if (D) hood(T, C, 1.65, 40, false)
  block(worn, T, C - 0.16, C + 0.16, 32.4, 41, 0, 0.12)
  string(tower, 32.5); string(tower, 42)
  // Side lights climbing the tower's south and north walls.
  if (D) for (const f of [south(-12.1), north(0.3)]) for (const z of [30.5, 35.5, 40.5]) window(f, 14.6, 0.95, z, z + 1.9, { cross: false })
  // Dormer: it stands on the parapet walk before the slates.
  dormer(east(16.1), C, 45.6, { w: 3.5, h: 3.9, peak: 8.6, back: 4.5, lights: 2 })
  if (D) for (const s of [-1, 1]) {
    const y = C + s * 3.2
    box(worn, 16.2, 16.9, y - 0.35, y + 0.35, 45.1, 50); spike(worn, 16.55, y, 0.36, 50, 52.6)
    const c = C + s * 0.95; box(worn, 16.2, 16.6, c - 0.2, c + 0.2, 50.5, 53.6); spike(worn, 16.4, c, 0.22, 53.6, 55)
  }
  if (D) for (const [x, y, dx, dy] of [[17.7, 0.7, 1, 1], [17.7, -12.5, 1, -1]]) { // gargoyles at the corners
    const f: Frame = { o: [x, y], u: [-dy * Math.SQRT1_2, dx * Math.SQRT1_2], n: [dx * Math.SQRT1_2, dy * Math.SQRT1_2] }
    block(worn, f, -0.16, 0.16, 44.4, 44.75, -0.2, 1.5)
  }
  for (const f of [south(-11), north(-0.8)]) dormer(f, 11.7, 45.6, { w: 2.6, h: 3.2, peak: 6, back: 3 })

  // Staircase tower: sloping windows between the climbing balustrades.
  {
    const faces = [0, 7, 6].map((i) => between(stair[i], stair[(i + 1) % 8])) // east, south-east, south
    const rise = 1.5, pitch = 4.8, k = k8 - 0.75
    faces.forEach((f, n) => {
      for (let t = 0; t < 4; t++) {
        const zN = 41.6 - pitch * t - rise * n // rail height at the north end of this face
        const z0 = zN - rise
        if (z0 < 25.6) continue
        if (t < 3) block(worn, f, -k8 + 0.1, k8 - 0.1, z0 - 1, z0, 0, 0.42, rise)
        if (D && t < 3) for (let i = 0; i < 6; i++) {
          const c = -k + (2 * k * (i + 0.5)) / 6, z = z0 + (rise * (c + k8)) / (2 * k8)
          panel(lime, f, [[c - 0.24, z - 0.72], [c + 0.24, z - 0.6], [c + 0.24, z - 0.26], [c - 0.24, z - 0.38]], 0.45)
        }
      }
      for (let t = -1; t < 3; t++) { // window above rail t + 1
        const lo = 41.6 - pitch * (t + 1) - rise * n - rise + 0.35, hi = t < 0 ? 43.2 : 41.6 - pitch * t - rise * n - rise - 1.55
        const s = (rise * 2 * k) / (2 * k8)
        const a = Math.max(lo, 27.2), top: P2 = t < 0 ? [hi, hi] : [hi, hi + s]
        if (top[0] - a < 1) continue
        panel(win, f, [[-k, a], [k, lo < 27.2 ? a : a + s], [k, top[1]], [-k, top[0]]], 0.04)
        for (const m of D ? [-k / 3, k / 3] : []) panel(lime, f, [[m - 0.1, a], [m + 0.1, a], [m + 0.1, top[0] + s], [m - 0.1, top[0] + s / 2]], 0.07)
      }
      balustrade({ ...f, o: [f.o[0] + f.n[0] * 0.4, f.o[1] + f.n[1] * 0.4] }, -k8 - 0.15, k8 + 0.15, 45, -0.3, 0, 1.2)
    })
    for (const i of [0, 7, 1]) { // the corner shafts
      const v = stair[i], a = Math.atan2(v[1] - SC[1], v[0] - SC[0]), f: Frame = { o: v, u: [-Math.sin(a), Math.cos(a)], n: [Math.cos(a), Math.sin(a)] }
      block(worn, f, -0.32, 0.32, COURT - 1, 43.6, -0.3, 0.5)
    }
  }
  for (const z of [26.5, 31, 36, 41]) window(east(10.5), -13.7, 0.7, z, z + 1.7, { round: true })

  // South wing to the court.
  const SW = east(1.6)
  for (const c of [-33, -25.5]) { window(SW, c, 1.75, 32.3, 35, {}); dormer(SW, c, 36.7) }
  for (const c of [-36, -29.2, -23]) lucarne(SW, c, 40.6, 2.4)
  if (D) { string(rect(-12.7, 1.6, -38.6, -11), 32); string(rect(-12.7, 1.6, -38.6, -11), 30.3); for (const c of [-31.2, -27.4]) block(worn, SW, c - 0.12, c + 0.12, COURT, 36, 0, 0.18) }
  if (D) window(SW, -35.6, 0.9, 32.3, 34, {})

  // Library pavilion to the court: oriel, balcony and the great dormer.
  const LE = east(12.2)
  for (const c of [-49.6, -40.8]) window(LE, c, 1.4, 25.6, 29.3, { round: true, blind: true, ogee: true })
  window(LE, -45.2, 3.1, 34, 37.6, { lights: 3 })
  balustrade(LE, -47.6, -42.8, 32.9, 0, 0.75, 1.05)
  block(worn, LE, -47.2, -43.2, 32.3, 32.9, 0, 0.6)
  if (D) for (const s of [-1, 1]) block(worn, LE, -45.2 + s * 2.2 - 0.25, -45.2 + s * 2.2 + 0.25, 33, 39, 0, 0.35)
  dormer(LE, -45.2, 39.6, { w: 4.2, h: 4, peak: 8, back: 5, lights: 3 })
  string(libE, 32.9)
  dormer(north(-38.8), 8.2, 39.6)
  lucarne(north(-38.8), 5.4, 42.8, 1.8); lucarne(north(-38.8), 10.6, 40.4, 0.7)

  // Library to the south, over the terrace.
  const LS = south(-51.7)
  for (const c of [-7.6, -0.6, 6.4]) { window(LS, c, 1.9, 34, 36.8, {}); dormer(LS, c, 39.6); window(LS, c, 3, 25.4, 30.6, { round: true, lights: 3 }) }
  for (const c of [-4.1, 2.9]) lucarne(LS, c, 43.6, 2.6)

  // Banquet-hall pavilion to the court.
  const NE = east(17.1)
  window(NE, 23.9, 3.8, 25.4, 30.4, { round: true, ogee: true, lights: 3 })
  window(NE, 23.9, 1.9, 33.2, 36.1, {})
  dormer(NE, 23.9, 38.6)
  string(banq, 32.8)
  dormer(south(18), 12.6, 38.6); window(south(18), 12.6, 1.7, 34, 36.6, {})
  for (const c of [9.2, 6.2]) window(south(18), c, 2.1, 34, 36.6, {})

  // Winter garden front: glazed arches down to the floor.
  const G = east(6.2)
  for (const [c, w] of [[3.2, 1.9], [6.2, 3.3], [10, 3.3], [13.1, 2.3]] as [number, number][]) window(G, c, w, COURT + 0.3, 28.4 + w * 0.4, { round: true, lights: w > 3 ? 3 : 2 })
  window(east(13.8), 16.4, 2.3, COURT + 0.8, 29.6, { round: true })
  window(south(14.6), 9.9, 2.3, COURT + 0.8, 29.6, { round: true })
  if (D) for (const c of [4.35, 8.1, 11.8]) block(worn, G, c - 0.16, c + 0.16, COURT, 32.4, 0, 0.3)
  // West range over the winter garden.
  const WE = east(-13.4)
  for (const c of [4.6, 11.4]) { window(WE, c, 1.7, 33.7, 36.4, {}); dormer(WE, c, 38.6) }
  for (const c of [1.9, 8, 14]) lucarne(WE, c, 42.4, 2.4)
  for (const c of [-10, -4, 2]) { window(north(0.8), c, 1.7, 33.8, 36.4, {}); dormer(north(0.8), c, 37.9) }
  for (const c of [-7, -1]) lucarne(north(0.8), c, 41.6, 2.2)
  for (const c of [-8, 0]) lucarne(south(17.6), c, 42.4, 2.5)
  {
    // The banquet hall's gabled window over the garden roof.
    const f = south(17.6)
    dormer(f, -4, 38, { w: 4.6, h: 2.6, peak: 7.5, back: 5, lights: 3 })
    window(f, -4, 3.4, 33.6, 37, { lights: 3 })
  }

  // North-east wing and gatehouse to the court.
  const F = east(17.3)
  for (const c of [32.4, 36.2]) window(F, c, 1.9, 26, 28.6, {})
  dormer(F, 34.3, 32.8, { w: 4.4, h: 2.3, peak: 4.4, back: 2.6, lights: 3 })
  lucarne(east(12.9), 33, 37.2, 1.2); lucarne(east(12.9), 37.6, 37.2, 1.2)
  const GS = south(GY0)
  for (const c of [15.6, 19]) { window(south(40.2), c, 1.7, 30, 32.8, {}); window(south(40.2), c, 1.7, 26, 28.4, {}); lucarne(south(40.2), c, 36, 0.9) }
  window(GS, GC, 2, 31.6, 34, {})
  dormer(GS, GC, 35.2)
  const GE = east(GX1)
  window(GE, 45, 1.9, 31.4, 34, {}); window(GE, 45, 1.9, 26, 29, {}); dormer(GE, 45, 35.2)
  dormer(north(GY1), GC, 35.2); window(north(GY1), GC, 2, 31.6, 34, {})
  for (const c of [15.6, 19]) { window(north(50), c, 1.7, 30, 32.8, {}); lucarne(north(50), c, 36, 0.9) }

  // ----------------------------------------------------------- the west front
  for (const poly of towers) {
    const cy = (poly[0][1] + poly[5][1]) / 2
    // Faces round from the north-west to the south-west, and the return walls.
    const w = between(poly[6], poly[7]), nw = between(poly[5], poly[6]), sw = between(poly[7], poly[0])
    for (const f of [w, nw, sw]) {
      const wide = f === w ? 1.9 : 1.6
      window(f, 0, wide, PLINTH + 0.5, 29.6, { round: true, ogee: f === w && cy > 0 })
      window(f, 0, wide * 0.92, 32, 35.6, {})
      window(f, 0, wide * 0.88, 38.2, 40.7, {})
      const low: Frame = { ...f, o: [f.o[0] + f.n[0] * 0.14, f.o[1] + f.n[1] * 0.14] }
      if (D) for (const c of f === w ? [-1.3, 0, 1.3] : [0]) window(low, c, 0.55, 22.4, 24, { cross: false })
    }
    dormer(w, 0, 42.4, { back: 3.4 })
    for (const f of [south(cy - 6.1), north(cy + 6.1)]) {
      // The west range covers both inner faces to the eaves, and the
      // north-west wing the lower half of the north one.
      const south = f.n[1] < 0, free = south === cy < 0
      if (free) window(f, -25.2, 1.6, 38.2, 40.7, {})
      if (free && south) window(f, -25.2, 1.7, 32, 35.6, {})
      if (free && south) window(f, -25.2, 2.9, 25.7, 29.9, { round: true, ogee: true, lights: D ? 3 : 2 })
      if (D && free && south) for (const c of [-27, -25.2, -23.4]) window({ ...f, o: [f.o[0], f.o[1] + f.n[1] * 0.14] }, c, 0.6, 22, 23.8, { round: true, cross: false })
      dormer(f, -25.2, 42.4, { back: 3.4 })
      lucarne(f, -21.4, 44.6, 1.3)
    }
    string(poly, PLINTH + 0.1); string(poly, 30.9); string(poly, 36.6)
  }
  {
    const f = south(-12.2)
    dormer(f, -15.8, 37.9)
    window(f, -15.8, 2.6, 33.2, 35.4, { round: true })
  }
  const WW = west(-27.4)
  for (const c of [4.9, 11.3]) { window(WW, c, 1.8, 32.2, 35.6, {}); dormer(WW, c, 38.7) }
  for (const c of [4.4, 8, 11.6]) window(WW, c, 2, 25.6, 29.6, { round: true })
  for (const c of [2.3, 8.1, 13.9]) lucarne(WW, c, 42.6, 2.4)
  if (D) { string(rect(-27.4, -13.4, 0.5, 15.3), 30.9); for (const c of [4.4, 8, 11.6]) window(WW, c, 0.8, 21.6, 23.4, { cross: false }) }

  // South wing over the loggia.
  const S = west(-12.7)
  for (const c of [-15.6, -24.8, -29.2, -37]) { window(S, c, 1.7, 33.4, 35.3, {}); dormer(S, c, 36.7) }
  for (const c of [-18.8, -21.8, -32, -34.4]) lucarne(S, c, 38.4, 1)
  for (const c of [-18.5, -23.5, -28.5, -33.5]) lucarne(S, c, 42, 2.9)

  // Library bay, with its balcony over the slope.
  const LW2 = west(-20.5)
  for (const c of [-49.4, -45, -40.6]) { window(LW2, c, 1.15, PLINTH + 0.4, 29.6, { round: true, blind: true, ogee: true }); window(LW2, c, 1.15, 34.4, 37.2, { cross: false }) }
  for (const c of [-49.3, -41]) dormer(LW2, c, 42.5, { w: 2.2 })
  for (const c of [-46.6, -43.7]) lucarne(LW2, c, 45.4, 1.6)
  for (const [i, j] of [[0, 1], [1, 2], [2, 3]]) {
    const f = between(libW[i], libW[j])
    window(f, 0, 1.4, PLINTH + 0.4, 29.6, { round: true, blind: true, ogee: true })
    window(f, 0, 1.4, 34.4, 37.2, { cross: false })
    if (i === 1) dormer(f, 0, 42.5, { w: 2.2, back: 3 })
  }
  string(libW, 33.4)
  {
    const o = grow(libW, 1.5)
    // the balcony's slab along the west and south-west faces, on brackets
    const slab: P2[][] = [[libW[5], [o[5][0], libW[5][1]], o[0], libW[0]], [libW[0], o[0], o[1], libW[1]], [libW[1], o[1], [libW[2][0], o[2][1]], libW[2]]]
    for (const q of slab) prism(worn, q, PLINTH - 0.45, PLINTH, true, true)
    const rails: [P2, P2][] = [[[o[5][0], libW[5][1]], o[0]], [o[0], o[1]], [o[1], [libW[2][0], o[2][1]]]]
    for (const [a, b] of rails) {
      const f = between(a, b), h = Math.hypot(b[0] - a[0], b[1] - a[1]) / 2
      balustrade(f, -h, h, PLINTH, -0.3, 0, 1)
      if (D) for (let c = -h + 0.6; c < h; c += 1.7) block(worn, f, c - 0.2, c + 0.2, PLINTH - 1.3, PLINTH - 0.45, -1.4, -0.5)
    }
  }

  // North-west wing to the park, its end wall and the kitchen court.
  const NW = west(-25.9)
  for (const c of [43.6, 37.6, 30.4]) { window(NW, c, 1.6, 30.8, 33, {}); if (c > 31) window(NW, c, 1.6, 26, 28.6, {}); else window(NW, c, 1.8, 25.6, 29.2, { round: true }); if (D) window(NW, c, 1.4, 21.4, 23.4, {}) }
  for (const c of [43.6, 37.6]) lucarne(NW, c, 36, 1)
  dormer(NW, 30.4, 34.4, { w: 2.2, h: 2.8, peak: 5, back: 3 })
  for (const c of [-23.6, -18.6]) for (const z of [30.4, 25.8]) window(north(47.8), c, 1.4, z, z + 2.3, {})
  if (D) for (const c of [44.5, 41.5]) for (const z of [30.4, 25.8]) window(east(-16.3), c, 1.4, z, z + 2.3, {})
  for (const c of [-15.1, -12.4]) for (const z of D ? [36.6, 31.6, 26] : [36.6, 31.6]) window(north(38.4), c, 1.4, z, z + 2.4, {})
  for (const c of [1, 4.6]) for (const z of D ? [36.6, 31.6, 26] : [36.6, 31.6]) window(north(38.4), c, 1.4, z, z + 2.4, {})
  for (const c of [-8.4, -5.7, -3]) window(north(33.2), c, 1.4, 33.4, 36.2, {})
  for (const c of [42, 46, 50]) { for (const z of [30.4, 26]) window(west(4.2), c, 1.4, z, z + 2.3, {}); lucarne(west(4.2), c, 36.4, 1) }

  // Move the datum to y = 0.
  const parts = [lime, worn, slate, green, win, glass]
  for (const p of parts) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] -= DATUM
  return [
    { part: lime, material: finish('biltmore-limestone', 0xe8d9bd) },
    { part: worn, material: finish('biltmore-weathered-stone', 0xcdbea3) },
    { part: slate, material: finish('biltmore-slate', 0x737b88) },
    { part: green, material: finish('biltmore-verdigris', 0x86b9a4) },
    { part: win, material: PALETTE.window },
    { part: glass, material: PALETTE.glass },
  ]
}

const about = { source: 'generators/avl-biltmore-house.ts', license: 'CC0-1.0' }
for (const [file, detail] of [['avl-biltmore-house', false], ['avl-biltmore-house.detail', true]] as const) {
  const parts = build(detail)
  const glb = writeGlb('avl-biltmore-house', parts, about)
  writeFileSync(new URL(`../models/${file}.glb`, import.meta.url), glb)
  console.log(file, parts.reduce((n, p) => n + p.part.triangles, 0), 'triangles', (glb.length / 1024).toFixed(0), 'KB')
}
