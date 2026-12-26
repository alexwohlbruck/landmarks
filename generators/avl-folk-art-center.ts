/**
 * Folk Art Center, Blue Ridge Parkway milepost 382, Asheville, NC (opened
 * 1980; Southern Highland Craft Guild and National Park Service) —
 * procedural, CC0-1.0, no textures.  bun generators/avl-folk-art-center.ts
 *
 * A long shingle-roofed building bent round its entrance: one high ridge runs
 * the whole length, and the roof drops 2.2 m beside it as a clerestory, on
 * the south side of the gallery wing and on the north-east side of the
 * auditorium wing. Over the entrance the roofs step down in three tiers on
 * round concrete columns, to a terrace, steps and dry-stone walls.
 *
 * Frame: x east, y north, z up, metres. Plan coordinates are the lidar's,
 * about 0.4 m east and 0.9 m south of the OSM outline, so the catalog anchor
 * is moved by that much to stand the model on OSM. `Z0` is the height of
 * z = 0; heights in this file are written above 684.46 m (NAVD88), the
 * lowest ground in the terrain table round the site.
 *
 * Sources:
 * - OSM way/269011373 (API, 2026-12-26): building=yes, "Folk Art Center",
 *   Q3075008. Its east side runs up to 12 m past the lidar roof, over the
 *   entrance terrace and a wooded bank where there is no building.
 * - USGS 3DEP lidar NC_Phase5_Buncombe_2017, raw returns classed as roof:
 *   every ridge, eave and step below, to about 0.2 m.
 * - USGS NAIP (public domain): plan, footbridge, roof colour.
 * - Photos: "Folk Art Center exterior.jpg", Doug Coldwell, CC BY-SA 4.0,
 *   https://commons.wikimedia.org/wiki/File:Folk_Art_Center_exterior.jpg ;
 *   "Asheville-2011-08-12-006", Perry Quan, CC BY-SA 2.0,
 *   https://www.flickr.com/photos/pquan/6064241126/ . Both look west at the
 *   entrance.
 *
 * Measured: all roof planes and the ground. From photos: the entrance glazing,
 * louvres, clerestory glass, columns, siding, stone, six steps. Estimated:
 * wall lines (0.7 m inside the eaves), roof thickness, column spacing, the
 * footbridge's rails.
 * Doubts: no open photo shows the north, west or south sides, so their walls
 * are plain siding without windows or doors, and the south clerestory is
 * plain too. The small stair at the south-east end (NAIP) is left out: no
 * photo shows its form.
 *
 * Night: the entrance glazing and clerestory glow as windows.
 */
import { Part, cross, sub, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { face, tube } from './bridge-kit'

const Z0 = 3.4
type P2 = [number, number]
type Roof = { tris: [V3, V3, V3][] }

const lower = (p: V3, d: number): V3 => [p[0], p[1], p[2] - d]
const upright = (t: [V3, V3, V3]): [V3, V3, V3] => (cross(sub(t[1], t[0]), sub(t[2], t[0]))[2] >= 0 ? t : [t[0], t[2], t[1]])

/** Height of a roof's top at a plan point; past its edge, the nearest plane carried on. */
function roofZ(roof: Roof, x: number, y: number): number {
  let best = Infinity, z = 0
  for (const [a, b, c] of roof.tris) {
    const d = (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1])
    if (Math.abs(d) < 1e-6) continue
    const u = ((x - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (y - a[1])) / d
    const v = ((b[0] - a[0]) * (y - a[1]) - (x - a[0]) * (b[1] - a[1])) / d
    const out = Math.max(0, -u, -v, u + v - 1)
    if (out < best) { best = out; z = a[2] + u * (b[2] - a[2]) + v * (c[2] - a[2]) }
  }
  return z
}

export function build(detail: boolean) {
  const siding = new Part(), shingle = new Part(), stone = new Part(), trim = new Part(), wood = new Part(), glass = new Part()

  /** A roof slab between a high line and an eave line, point for point. */
  const roof = (high: V3[], eave: V3[], under: Part = siding, t = 0.38): Roof => {
    const up = (p: V3): V3 => [p[0], p[1], p[2] - Z0], h = high.map(up), e = eave.map(up)
    const tris: [V3, V3, V3][] = []
    for (let i = 0; i < h.length - 1; i++) tris.push(upright([h[i], e[i], e[i + 1]]), upright([h[i], e[i + 1], h[i + 1]]))
    for (const [a, b, c] of tris) {
      shingle.tri(a, b, c)
      under.tri(lower(a, t), lower(c, t), lower(b, t))
    }
    let loop = [...h, ...[...e].reverse()]
    const area = loop.reduce((s, p, i) => { const q = loop[(i + 1) % loop.length]; return s + p[0] * q[1] - q[0] * p[1] }, 0)
    if (area < 0) loop = loop.reverse()
    loop.forEach((p, i) => { const q = loop[(i + 1) % loop.length]; trim.quad(lower(p, t), lower(q, t), q, p) })
    return { tris }
  }
  /** A wall along `line` (outside on its right), up into `top`, down to `foot`. */
  const wall = (p: Part, line: P2[], top: Roof | number, foot: Roof | number) => {
    for (let i = 0; i < line.length - 1; i++) {
      const [a, b] = [line[i], line[i + 1]], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 4))
      const pt = (k: number): P2 => [a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n]
      const hi = ([x, y]: P2) => (typeof top === 'number' ? top - Z0 : roofZ(top, x, y) - 0.2)
      const lo = ([x, y]: P2) => (typeof foot === 'number' ? Math.max(0, foot - Z0) : roofZ(foot, x, y) - 0.2)
      for (let k = 0; k < n; k++) {
        const u = pt(k), v = pt(k + 1)
        p.quad([...u, lo(u)], [...v, lo(v)], [...v, Math.max(lo(v), hi(v))], [...u, Math.max(lo(u), hi(u))])
      }
    }
  }
  /** A flat panel on the wall a→b between fractions, `off` proud of it, its head and sill given at each end. */
  const panel = (p: Part, a: P2, b: P2, t0: number, t1: number, z: [number, number, number, number], off = 0.05) => {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = (b[1] - a[1]) / l, ny = -(b[0] - a[0]) / l
    const q = (t: number, h: number): V3 => [a[0] + (b[0] - a[0]) * t + nx * off, a[1] + (b[1] - a[1]) * t + ny * off, h - Z0]
    p.quad(q(t0, z[0]), q(t1, z[1]), q(t1, z[2]), q(t0, z[3]))
  }
  /** A box on the wall a→b, `d` proud. */
  const rib = (p: Part, a: P2, b: P2, t: number, w: number, z0: number, z1: number, d: number) => {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n: V3 = [(b[1] - a[1]) / l, -(b[0] - a[0]) / l, 0], u: V3 = [(b[0] - a[0]) / l, (b[1] - a[1]) / l, 0]
    const q = (s: number, o: number, h: number): V3 => [a[0] + (b[0] - a[0]) * t + u[0] * s + n[0] * o, a[1] + (b[1] - a[1]) * t + u[1] * s + n[1] * o, h - Z0]
    const h = w / 2
    face(p, q(-h, d, z0), q(h, d, z0), q(h, d, z1), q(-h, d, z1), n)
    face(p, q(-h, 0, z0), q(-h, d, z0), q(-h, d, z1), q(-h, 0, z1), [-u[0], -u[1], 0])
    face(p, q(h, 0, z0), q(h, d, z0), q(h, d, z1), q(h, 0, z1), u)
    face(p, q(-h, 0, z1), q(h, 0, z1), q(h, d, z1), q(-h, d, z1), [0, 0, 1])
    face(p, q(-h, 0, z0), q(h, 0, z0), q(h, d, z0), q(-h, d, z0), [0, 0, -1])
  }
  /** A vertical prism over a counter-clockwise convex plan. */
  const prism = (p: Part, plan: P2[], z0: number, z1: number, base = false) => {
    const r = (z: number) => plan.map(([x, y]): V3 => [x, y, Math.max(0, z - Z0)])
    p.loft([r(z0), r(z1)])
    p.cap(r(z1), true)
    if (base) p.cap(r(z0), false)
  }
  const column = ([x, y]: P2, z0: number, top: Roof, r = 0.38) =>
    tube(trim, [[x, y, Math.max(0, z0 - Z0)], [x, y, roofZ(top, x, y) - 0.36]], r, detail ? 14 : 8)

  // ── Roofs, from the lidar ────────────────────────────────────────────────
  const RIDGE = 16.05
  const westS = roof([[-40.1, 13.3, RIDGE], [-28, 11.4, RIDGE]], [[-41.6, -0.6, 11.55], [-28.3, -2.6, 11.6]])
  const westN = roof([[-39.9, 13, 13.9], [-31, 11.6, 13.9]], [[-38.3, 20, 11.3], [-31, 18.9, 11.3]])
  const main = roof(
    [[-26, 10.9, RIDGE], [-10, 8.3, RIDGE], [8, 5.5, RIDGE], [12.5, 4.9, 15.95], [17.3, 3.5, 16.05]],
    [[-25, 23.9, 10.6], [-9, 21.3, 10.75], [7.2, 18.6, 10.85], [12, 17.6, 10.9], [18.3, 15.4, 10.9]])
  const stub = roof([[-31.2, 11.8, RIDGE], [-26, 10.9, RIDGE]], [[-30.6, 28.8, 9.0], [-25, 28, 9.1]])
  const south = roof([[-29.1, 11.5, 13.95], [-26, 11, 13.95], [-10, 8.4, 13.95], [8.1, 5.6, 13.95]], [[-29.1, 2.5, 11.35], [-26, 2, 11.35], [-10, -0.4, 11.3], [5.9, -2.8, 11.3]])
  const wing = roof(
    [[8, 5.5, RIDGE], [12.5, 4.9, 15.95], [17.3, 3.5, 16.05], [19, 0, 16.1], [20.3, -2.5, 16.1], [24.3, -7.4, 16.1],
      [28.4, -13.2, 16.1], [31.5, -17.5, 16.1], [33.3, -20.2, 16.1], [34.7, -21.8, 16.1]],
    [[6.6, -2.6, 13.2], [5, -5.6, 12], [8.8, -8.4, 11.8], [6.2, -11.6, 10.6], [4.2, -15.2, 9.2], [8, -21, 9],
      [14.9, -31, 8.9], [20, -29.9, 10.6], [25.2, -28.7, 12.2], [30.4, -25.3, 14.2]])
  const tier = roof(
    [[17.1, 3.6, 13.9], [18.3, 2.2, 13.8], [19.3, 0, 13.8], [20.6, -2.3, 13.8], [22.9, -5.4, 13.8]],
    [[18.1, 15, 10.75], [21.7, 10.6, 11.4], [23.5, 4.6, 11.6], [25, 2, 11.55], [26.4, -0.2, 11.55]], wood)
  const tierWing = roof([[22.9, -5.4, 13.8], [30.4, -15.6, 13.8]], [[27.5, -5.4, 12.65], [33.3, -13.5, 12.6]])
  const porch = roof([[24.6, -5.6, 10.6], [23.2, 0.5, 10.5], [21.4, 8.1, 10]], [[32.5, 0.5, 7.9], [28.7, 5, 7.9], [24.8, 9.6, 7.8]], wood)
  const porchN = roof([[22, 8.6, 10.1], [18.6, 13.9, 9.7]], [[28.9, 13.2, 7.2], [20.6, 18.6, 7.2]], wood)
  const lobby = roof([[26.6, -6.4, 8.9], [24.2, -2.4, 8.9]], [[30.2, -4.4, 7.6], [27.8, -0.4, 7.6]])

  // ── Walls, counter-clockwise from the west block's south front ───────────
  wall(siding, [[-40.8, 0.1], [-29, -1.7]], westS, 0)
  wall(siding, [[-29, -1.7], [-28.7, 11.4]], westS, 0)
  wall(siding, [[-29.1, 3.2], [6.9, -2.1]], south, 0)
  wall(siding, [[8, 5.55], [7, -2.3], [5.7, -5.3], [9.5, -8.2], [6.9, -11.7], [5, -14.8], [8.7, -20.3], [15.2, -30], [20, -28.9], [25, -27.8], [30, -24.6], [33.8, -21.5]], wing, 0)
  wall(siding, [[33.8, -21.5], [29.3, -15.05]], wing, 0)
  wall(siding, [[29.3, -15.05], [28, -13.2], [24, -7.4], [20.1, -2.4]], wing, 12.8)
  wall(wood, [[20.1, -2.4], [18.7, 0], [17.1, 3.4]], wing, 12.5)
  wall(wood, [[17.1, 3.4], [18, 14.6]], main, 10.6)
  wall(siding, [[29.3, -15.05], [32.6, -13.2]], tierWing, 0)
  // Siding hangs over a recessed stone base beside the entrance.
  wall(siding, [[32.6, -13.2], [27.3, -6]], tierWing, 7.4)
  wall(siding, [[27.3, -6], [22.8, -5.45]], tierWing, 7.4)
  wall(stone, [[31.7, -13.6], [26.8, -6.6], [22.8, -5.45]], 7.5, 0)
  siding.quad([31.7, -13.6, 7.4 - Z0], [26.8, -6.6, 7.4 - Z0], [27.3, -6, 7.4 - Z0], [32.6, -13.2, 7.4 - Z0])
  const front: P2[] = [[22.8, -5.45], [25.2, -1.5], [23.6, 1.8], [22.2, 4.6], [20.5, 9.4], [17.9, 13.2]]
  wall(wood, front, tier, 0)
  wall(siding, [[17.9, 13.2], [17.4, 14.9], [12, 16.8], [7.1, 17.8], [-9, 20.5], [-25.6, 23.2]], main, 0)
  wall(siding, [[-25.6, 23.2], [-25.5, 27.4], [-30.3, 28]], stub, 0)
  wall(siding, [[-30.3, 28], [-30.8, 12]], stub, 0)
  wall(siding, [[-30.8, 18.2], [-37.8, 19.2]], westN, 0)
  wall(siding, [[-37.8, 19.2], [-39, 13.3]], westN, 0)
  wall(siding, [[-39, 13.3], [-40.8, 0.1]], westS, 0)
  wall(siding, [[-30.8, 12], [-39.3, 13.3]], westS, 13.4)
  wall(siding, [[-29, 11.4], [-26, 10.95], [-10, 8.35], [8, 5.55]], main, 13.4)

  // ── Clerestory over the entrance: pilasters, louvres, then glass ─────────
  const cl: P2[] = [[29.3, -15.05], [28, -13.2], [24, -7.4], [20.1, -2.4]]
  for (const t of [0.02, 0.5, 0.98]) rib(siding, cl[1], cl[2], t, 0.8, 13.5, 15.6, 0.16)
  for (const t of [0.42, 0.98]) rib(siding, cl[2], cl[3], t, 0.8, 13.5, 15.6, 0.16)
  for (const [a, b, t] of [[cl[2], cl[3], 0.21], [cl[2], cl[3], 0.7]] as [P2, P2, number][]) {
    panel(shingle, a, b, t - 0.17, t + 0.17, [14.25, 14.25, 15.25, 15.25], 0.06)
    if (detail) {
      rib(trim, a, b, t, 0.1, 14.2, 15.3, 0.1)
      for (const z of [14.18, 15.22]) for (const d of [-0.085, 0.085]) rib(trim, a, b, t + d, 1.15, z, z + 0.08, 0.1)
      for (let k = 1; k < 5; k++) for (const d of [-0.085, 0.085]) rib(stone, a, b, t + d, 1.0, 14.23 + k * 0.2, 14.3 + k * 0.2, 0.1)
    }
  }
  for (const [a, b] of [[[20.1, -2.4], [18.7, 0]], [[18.7, 0], [17.1, 3.4]]] as [P2, P2][]) {
    panel(glass, a, b, 0.03, 0.97, [14.1, 14.1, 14.95, 14.95])
    if (detail) for (const t of [0.03, 0.35, 0.67, 0.97]) rib(trim, a, b, t, 0.1, 14.05, 15, 0.09)
  }

  // ── Entrance front: doors and glazing below, a window band between tiers ─
  for (let i = 0; i < front.length - 1; i++) {
    const [a, b] = [front[i], front[i + 1]]
    // The first bay is the return beside the lobby: glazed only above its roof.
    if (i) panel(glass, a, b, 0.05, 0.95, [5.1, 5.1, 7.9, 7.9])
    const s = (t: number) => roofZ(tier, a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t) + Z0 - 0.85
    const porchTop = i === 0 ? 9.3 : i < 4 ? 10.55 : 10.15
    panel(glass, a, b, 0.05, 0.95, [porchTop, porchTop, s(0.95), s(0.05)])
    if (detail) {
      if (i) for (const t of [0.05, 0.28, 0.5, 0.72, 0.95]) rib(trim, a, b, t, 0.12, 5.05, 7.95, 0.12)
      if (i) rib(trim, a, b, 0.5, Math.hypot(b[0] - a[0], b[1] - a[1]) * 0.9, 7.3, 7.42, 0.1)
      for (const t of [0.36, 0.67]) rib(trim, a, b, t, 0.12, porchTop, Math.min(s(0.05), s(0.95)), 0.09)
    }
  }
  // The glazed lobby under its own small roof, left of the front columns.
  const box: P2[] = [[25.6, -5.9], [29.2, -4.1], [27, -0.7], [24.6, -1.7]]
  wall(siding, box, lobby, 0)
  panel(glass, box[1], box[2], 0.08, 0.92, [5.1, 5.1, 7.15, 7.15])
  if (detail) for (const t of [0.08, 0.36, 0.64, 0.92]) rib(trim, box[1], box[2], t, 0.12, 5.05, 7.2, 0.12)

  // ── Round columns ───────────────────────────────────────────────────────
  for (const c of [[31.2, 0.7], [28.1, 4.4], [25.2, 7.9]] as P2[]) column(c, 5, porch)
  for (const c of [[28, 12.8], [24.3, 15.2], [20.7, 17.5]] as P2[]) column(c, 0, porchN)
  for (const c of [[25.9, -0.5], [24.6, 2], [23, 5], [21.2, 10.2]] as P2[]) column(c, roofZ(porch, ...c) + Z0 - 0.2, tier, 0.33)
  if (detail) column([27.2, -3.3], roofZ(lobby, 27.2, -3.3) + Z0 - 0.2, porch, 0.33)

  // ── Terrace, six steps, dry-stone walls ─────────────────────────────────
  prism(trim, [[24, -6], [32, -6.2], [35.5, 2], [35.8, 7.6], [31, 9.2], [27, 11.6], [19, 13.6]], 0, 5.08)
  const steps = detail ? 6 : 3, rise = 1.08 / steps
  for (let k = 1; k < steps; k++) {
    const x0 = 35.3, x1 = 35.6 + (k * 2.1) / (steps - 1)
    prism(trim, [[x0, 2.3], [x1, 2.2], [x1 + 0.35, 7.5], [x0 + 0.4, 7.6]], 0, 5.08 - k * rise)
  }
  const stones = (line: P2[], w: number, tops: number[]) => {
    for (let i = 0; i < line.length - 1; i++) {
      const [a, b] = [line[i], line[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1])
      const ex = ((b[0] - a[0]) / l) * (w / 2 - 0.02), ey = ((b[1] - a[1]) / l) * (w / 2 - 0.02), nx = ((b[1] - a[1]) / l) * (w / 2), ny = (-(b[0] - a[0]) / l) * (w / 2)
      const p: P2[] = [[a[0] - ex + nx, a[1] - ey + ny], [b[0] + ex + nx, b[1] + ey + ny], [b[0] + ex - nx, b[1] + ey - ny], [a[0] - ex - nx, a[1] - ey - ny]]
      const h = [tops[i], tops[i + 1], tops[i + 1], tops[i]]
      const lo = p.map(([x, y]): V3 => [x, y, 0]), hi = p.map(([x, y], k): V3 => [x, y, h[k] - Z0])
      stone.loft([lo, hi])
      stone.cap(hi, true)
    }
  }
  stones([[31.8, -7], [34.4, -2.6], [35.5, 1.9], [38.2, 1.5]], 0.6, [6.9, 6.3, 5.9, 4.9])
  stones([[30.6, 8.9], [35.8, 8.1], [38.3, 8], [37, 11.4], [31.4, 13]], 0.6, [5.35, 5.35, 5.35, 5.35, 5.35])
  if (detail)
    for (const y of [4.6, 5.05]) {
      tube(trim, [[35.2, y, 5.95 - Z0], [37.8, y, 4.95 - Z0]], 0.06, 5)
      for (const [x, z0, z1] of [[35.3, 5, 5.95], [37.6, 3.9, 5.05]]) tube(trim, [[x, y, z0 - Z0], [x, y, z1 - Z0]], 0.05, 5)
    }

  // ── Footbridge from the south lawn to the upper floor ───────────────────
  const deck: P2[] = [[-5.6, -10.3], [9.3, -7.2], [7, -5.8], [-6, -8.4]]
  prism(trim, deck, 7.8, 8.2, true)
  prism(stone, [[-6.4, -10.6], [-4.8, -10.3], [-5.3, -8.1], [-6.9, -8.4]], 0, 8.19)
  for (const [a, b] of [[deck[0], deck[1]], [deck[3], deck[2]]] as [P2, P2][]) {
    if (!detail) continue
    tube(wood, [[a[0], a[1], 9.25 - Z0], [b[0], b[1], 9.25 - Z0]], 0.08, 5)
    tube(wood, [[a[0], a[1], 8.75 - Z0], [b[0], b[1], 8.75 - Z0]], 0.05, 4)
    for (let k = 0; k <= 6; k++) {
      const x = a[0] + ((b[0] - a[0]) * k) / 6, y = a[1] + ((b[1] - a[1]) * k) / 6
      tube(wood, [[x, y, 8.1 - Z0], [x, y, 9.25 - Z0]], 0.07, 4)
    }
  }

  return writeGlb('Folk Art Center', [
    { part: siding, material: finish('folk-art-siding', 0xd3cdc2) },
    { part: shingle, material: finish('folk-art-shingle', 0x9c9187) },
    { part: stone, material: finish('folk-art-fieldstone', 0xa99a86) },
    { part: trim, material: PALETTE.stone },
    { part: wood, material: finish('folk-art-cedar', 0xc79a6c) },
    { part: glass, material: PALETTE.window },
  ])
}

if (import.meta.main) {
  const out = new URL('../models/', import.meta.url).pathname
  await Bun.write(`${out}avl-folk-art-center.glb`, build(false))
  await Bun.write(`${out}avl-folk-art-center.detail.glb`, build(true))
}
