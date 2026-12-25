/**
 * Schabbellhaus, Wismar: the brewer and mayor Hinrich Schabbell's house of
 * 1569-71 by Philipp Brandin, now the town's history museum, on the corner of
 * Schweinsbrücke and the Frische Grube canal. Red-painted brick with
 * sandstone: the scrolled gable faces the canal (north), the long eaves side
 * with two arched portals faces Schweinsbrücke (east), and a lower two-storey
 * wing, in the same OSM outline and joined roof to roof, runs west along the
 * canal. The glazed yard and the other museum houses stand outside that outline.
 *
 * Model frame: x east, y north along the canal front's normal (bearing
 * 349.86), z up, metres; anchor 11.4663644, 53.8950488 (the OSM outline's
 * centroid); z = 0 is the lowest ground, at the wing's north-west corner
 * (2.6 m a.s.l. DGM; the street corner lies 1.1 m higher, the south end 1.6 m).
 *
 * Sources
 * - OpenStreetMap, way 96437469 (outline, start_date 1571), © OpenStreetMap
 *   contributors, ODbL. It carries wikidata Q2327176, the museum in this house.
 * - © GeoBasis-DE/M-V: DOM1 1 m surface model and DGM bare earth,
 *   https://www.geodaten-mv.de/dienste/dom_wcs , .../dgm_wcs ; 20 cm
 *   orthophoto, https://www.geodaten-mv.de/dienste/adv_dop
 * - Wikipedia (de), "Schabbellhaus (Wismar)", for builder and dates.
 * - Photos (https://commons.wikimedia.org/wiki/File:<name>), all opened:
 *   "Wunderschöne Gotik der Wismarer Hanse.jpg" (the gable head on), Ellafranziska, CC BY-SA 4.0
 *   "Wismar Schabbellhaus 30.jpg", "... 31.jpg" (corner and wing), J.-H. Janßen, CC BY-SA 4.0
 *   "Schabbellhaus in Wismar.jpg", "Schabbelhaus in Wismar.jpg", JoachimKohler-HB, CC BY-SA 4.0
 *   "Schabbellhaus und Nikolaikirche (48591244076).jpg" (street side), Rolf Dietrich Brecher, CC BY-SA 2.0
 *   "Schweinsbruecke 8 in Wismar (1).jpg" (portal), "... (2).jpg", Krzysztof Golik, CC BY-SA 4.0
 *   "Wismar-2026-09-msu-1-8779.jpg", "...-8808.jpg", "...-8819.jpg" (the wing's west half), Matthias Süßen, CC BY-SA 4.0
 *   "Wismar 2010-by-RaBoe-006.jpg", "...-012.jpg" (portals), "...-013.jpg", Ra Boe / Wikipedia, CC BY-SA 3.0 de
 *
 * Measured: the plan (OSM; the street front stands 9 degrees off square to the
 * gable); ridges, roof slopes and eaves (DOM: 18.3 and 14.9, eaves 9.75 and 9.4).
 * From photos: four cameras were solved together on the OSM corners, the ground
 * and the eaves, then every opening, string course and the gable's outline read
 * off the two street planes (+-0.15 m on the gable, +-0.25 m on the wing and street).
 * Estimated: the gable's thickness. The courtyard sides and the wing's party
 * wall are blank: no photo shows them, so no openings were made up.
 * Simplified: the carved bands of the orders are plain blocks, the statues
 * posed figures, the lions' heads bosses; the panes' leading, the wall anchors,
 * the "Schabbellhaus" lettering, the street lamp and floodlights are left out, as is
 * the slight dip of the wing's cornice in its west half.
 * Doubts: the south wall leans on the neighbour's roof and is drawn as a plain gable.
 * No licensed night photo was found: only the windows glow.
 */
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { type MaterialSpec, Part, type V3, writeGlb } from './mesh'
import { finish, PALETTE } from './palette'

type XY = [number, number]

// ===== Plan (OSM, in the model frame) ========================================
const N = 7.27 // the canal front: the big gable and the wing, one line
const NE: XY = [12.99, N], NW: XY = [0.18, N], SE: XY = [16.0, -11.75], SW: XY = [3.37, -12.57]
const WW: XY = [-22.3, N], INNER: XY = [1.4, -0.34], WSW: XY = [-23.24, -0.58]
const GC = 6.4 // the gable's axis, measured from the corner on Schweinsbrücke
/** The street front is not square to the gable: the ridge follows the house's middle line. */
const mid = (y: number) => 6.585 + 0.1597 * (N - y)
/** Where the south wall stands, `o` across from that middle line. */
const southAt = (o: number): XY => { let x = 9.7 + o; for (let i = 0; i < 4; i++) x = mid(SE[1] - 0.0649 * (SE[0] - x)) + o; return [x, SE[1] - 0.0649 * (SE[0] - x)] }
/** The wing's west end and its courtyard wall. */
const westX = (y: number) => WW[0] - 0.1197 * (N - y)
const yardY = (x: number) => INNER[1] - 0.00974 * (INNER[0] - x)

// ===== Heights above y = 0, the lowest ground (2.6 m a.s.l., north-west corner) =
const EAVE = 9.75, RIDGE = 18.3, SLOPE = 1.45, KICK = 5.5 // the front house
const WE = 9.42, WR = 14.9, RY = 4.28 // the wing: eave, ridge and the ridge's line

/** [height, half width]: the gable's outline up its scrolls. */
const PROFILE: XY[] = [
  [9.6, 6.4], [10.44, 6.4], [10.44, 6.12], [10.72, 6.2], [10.96, 6.0], [11.16, 5.72], [11.42, 5.72],
  [11.42, 5.3], [11.62, 5.42], [11.88, 5.42], [12.1, 5.25], [12.34, 4.72], [12.73, 4.06], [13.16, 3.83], [13.57, 3.86], [13.9, 4.2], [14.06, 4.25],
  [14.06, 3.27], [14.46, 3.2], [14.76, 2.96], [14.94, 2.42], [15.5, 2.42], [15.72, 2.6], [15.9, 2.66],
  [15.9, 2.2], [16.12, 1.66], [16.47, 1.5], [17.07, 1.47], [17.46, 1.32], [17.7, 1.02], [19.2, 1.02],
]

function build(detail: boolean) {
  const brick = new Part(), tile = new Part(), stone = new Part(), win = new Part(), frame = new Part(), dark = new Part()
  const hi = <T>(a: T, b: T): T => (detail ? a : b)

  /** A planar convex polygon, its winding chosen to face `out`. */
  function poly(part: Part, q: V3[], out: V3) {
    let n: V3 = [0, 0, 0]
    q.forEach((a: V3, i: number) => {
      const b = q[(i + 1) % q.length]
      n = [n[0] + (a[1] - b[1]) * (a[2] + b[2]), n[1] + (a[2] - b[2]) * (a[0] + b[0]), n[2] + (a[0] - b[0]) * (a[1] + b[1])]
    })
    const p = n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0 ? [...q].reverse() : q
    for (let i = 1; i < p.length - 1; i++) part.tri(p[0], p[i], p[i + 1])
  }
  const UP: V3 = [0, 0, 1], DOWN: V3 = [0, 0, -1]

  /** A wall's frame: s from its left end seen from outside, d out of it. */
  function face(a: XY, b: XY) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], o: XY = [t[1], -t[0]]
    const P = (s: number, h: number, d = 0): V3 => [a[0] + t[0] * s + o[0] * d, a[1] + t[1] * s + o[1] * d, h]
    const dir = (u: number, h: number, d = 0): V3 => [t[0] * u + o[0] * d, t[1] * u + o[1] * d, h]
    const flat = (part: Part, pts: XY[], d = 0) => poly(part, pts.map(([s, h]: XY) => P(s, h, d)), dir(0, 0, 1))
    const quad = (part: Part, s0: number, s1: number, h0: number, h1: number, d = 0) => flat(part, [[s0, h0], [s1, h0], [s1, h1], [s0, h1]], d)
    /** An outline standing out of the wall from d0 to d1, its sides included; `skip` leaves out edges. */
    const solid = (part: Part, pts: XY[], d1: number, d0 = 0, skip: number[] = []) => {
      flat(part, pts, d1)
      const c: XY = [pts.reduce((v: number, p: XY) => v + p[0], 0) / pts.length, pts.reduce((v: number, p: XY) => v + p[1], 0) / pts.length]
      pts.forEach((p: XY, i: number) => {
        if (skip.includes(i)) return
        const q = pts[(i + 1) % pts.length], e: XY = [q[1] - p[1], p[0] - q[0]]
        const k = e[0] * (p[0] - c[0]) + e[1] * (p[1] - c[1]) < 0 ? -1 : 1
        poly(part, [P(...p, d0), P(...q, d0), P(...q, d1), P(...p, d1)], dir(k * e[0], k * e[1]))
      })
    }
    /** A box on the wall; `skip` leaves out hidden sides (b, r, t, l). */
    const block = (part: Part, s0: number, s1: number, h0: number, h1: number, d: number, skip = '', d0 = 0) =>
      solid(part, [[s0, h0], [s1, h0], [s1, h1], [s0, h1]], d, d0, ['b', 'r', 't', 'l'].flatMap((c: string, i: number) => (skip.includes(c) ? [i] : [])))
    /** A cushion with sloping sides, for relief that should catch the light. */
    const boss = (part: Part, s: number, h: number, rx: number, ry: number, d0: number, d1: number, n = 6, k = 0.5, turn = 0) => {
      const ring = (f: number): XY[] => Array.from({ length: n }, (_: unknown, i: number): XY => { const a = (2 * Math.PI * (i + 0.5)) / n + turn; return [s + rx * f * Math.cos(a), h + ry * f * Math.sin(a)] })
      const a = ring(1), b = ring(k)
      flat(part, b, d1)
      a.forEach((p: XY, i: number) => { const j = (i + 1) % n; poly(part, [P(...p, d0), P(...a[j], d0), P(...b[j], d1), P(...b[i], d1)], dir(p[0] + a[j][0] - 2 * s, p[1] + a[j][1] - 2 * h, 0.5 * (rx + ry))) })
    }
    const arc = (part: Part, s: number, h: number, r0: number, r1: number, a0: number, a1: number, d: number, n: number) => {
      const p = (r: number, i: number): XY => { const v = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180; return [s + r * Math.cos(v), h + r * Math.sin(v)] }
      for (let i = 0; i < n; i++) flat(part, [p(r0, i), p(r1, i), p(r1, i + 1), p(r0, i + 1)], d)
    }
    return { L, P, dir, flat, quad, solid, block, boss, arc }
  }
  type Face = ReturnType<typeof face>

  /** A moulding along a path whose outside is on the right, mitred at the corners. */
  function band(part: Part, path: XY[], z0: number, z1: number, d: number, opt: { top?: Part | null; ends?: boolean; bottom?: boolean } = {}) {
    const dirs = path.slice(1).map((b: XY, i: number): XY => { const a = path[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, (a[0] - b[0]) / l] })
    const out = path.map((p: XY, i: number): XY => {
      const a = dirs[Math.max(0, i - 1)], b = dirs[Math.min(dirs.length - 1, i)], k = d / (1 + a[0] * b[0] + a[1] * b[1])
      return [p[0] + k * (a[0] + b[0]), p[1] + k * (a[1] + b[1])]
    })
    const v = (p: XY, z: number): V3 => [p[0], p[1], z]
    dirs.forEach((o: XY, i: number) => {
      poly(part, [v(out[i], z0), v(out[i + 1], z0), v(out[i + 1], z1), v(out[i], z1)], [o[0], o[1], 0])
      if (opt.top !== null) poly(opt.top ?? part, [v(path[i], z1), v(path[i + 1], z1), v(out[i + 1], z1), v(out[i], z1)], UP)
      if (opt.bottom !== false) poly(part, [v(path[i], z0), v(path[i + 1], z0), v(out[i + 1], z0), v(out[i], z0)], DOWN)
    })
    if (opt.ends !== false) for (const [i, j, k] of [[0, 0, -1], [path.length - 1, dirs.length - 1, 1]]) {
      const o = dirs[j]
      poly(part, [v(path[i], z0), v(out[i], z0), v(out[i], z1), v(path[i], z1)], [-o[1] * k, o[0] * k, 0])
    }
  }

  /** The outline of a round-headed opening, sill z0, crown z1. */
  const arched = (s: number, z0: number, z1: number, w: number): XY[] => {
    const n = hi(10, 6), r = w / 2
    return [[s - r, z0], [s + r, z0], ...Array.from({ length: n + 1 }, (_: unknown, i: number): XY => [s + r * Math.cos((Math.PI * i) / n), z1 - r + r * Math.sin((Math.PI * i) / n)])]
  }
  /** A casement: blue-grey frame on the wall (or on its surround, at d0), the panes a step in front, `nx` lights wide, split at `rows`. */
  function casement(f: Face, s: number, z0: number, z1: number, w: number, nx = 2, rows: number[] = [], d0 = 0, b = 0.11) {
    f.block(frame, s - w / 2, s + w / 2, z0, z1, d0 + 0.07, '', d0)
    const m = 0.045, zs = [z0 + b - m, ...rows, z1 - b + m], cols = hi(nx, w > 1.3 ? 2 : 1), iw = w - 2 * b + 2 * m
    for (let i = 0; i < cols; i++) for (let j = 0; j < zs.length - 1; j++)
      f.quad(win, s - iw / 2 + (iw * i) / cols + m, s - iw / 2 + (iw * (i + 1)) / cols - m, zs[j] + m, zs[j + 1] - m, d0 + 0.135)
  }
  /** The small upper windows: two lights in an eared stone frame on a dark sill. */
  function upper(f: Face, s: number, z0: number, z1: number, w: number) {
    f.block(stone, s - w / 2, s + w / 2, z0 + 0.08, z1, 0.09, 'b')
    if (detail) { f.block(stone, s - w / 2 - 0.07, s + w / 2 + 0.07, z1 - 0.16, z1, 0.15); f.block(dark, s - w / 2 - 0.12, s + w / 2 + 0.12, z0, z0 + 0.1, 0.2) }
    casement(f, s, z0 + 0.14, z1 - 0.2, w - 0.34, 2, [], 0.09, 0.09)
  }
  /** A round-headed window in a banded stone surround with a keystone. */
  function archWindow(f: Face, s: number, z0: number, z1: number, w: number, e: number, weathered = true) {
    f.solid(stone, arched(s, z0, z1, w + 2 * e), 0.09, 0, [0])
    f.flat(frame, arched(s, z0 + 0.06, z1 - e, w), 0.15)
    const r = w / 2 - 0.08, zs = z1 - e - w / 2
    if (!detail) { f.flat(win, arched(s, z0 + 0.14, z1 - e - 0.08, 2 * r), 0.21); return }
    for (const k of [-1, 1]) {
      f.quad(win, s + (k < 0 ? -r : 0.045), s + (k < 0 ? -0.045 : r), z0 + 0.14, zs - 0.06, 0.21)
      const a: XY[] = [[s + k * 0.045, zs + 0.04], ...Array.from({ length: 6 }, (_: unknown, i: number): XY => [s + k * Math.max(0.045, r * Math.cos((Math.PI * i) / 10)), zs + Math.max(0.04, r * Math.sin((Math.PI * i) / 10))])]
      f.flat(win, a, 0.21)
    }
    const R = w / 2 + e
    for (const a of [38, 90, 142]) { // the rusticated voussoirs
      const c = Math.cos((a * Math.PI) / 180), q = Math.sin((a * Math.PI) / 180), h = a === 90 ? 0.13 : 0.12, r0 = w / 2 + 0.01, r1 = R + 0.06
      f.solid(a === 90 && weathered ? dark : stone, [[s + r0 * c - h * q, zs + r0 * q + h * c], [s + r0 * c + h * q, zs + r0 * q - h * c], [s + r1 * c + h * q, zs + r1 * q - h * c], [s + r1 * c - h * q, zs + r1 * q + h * c]], 0.2, 0.09)
    }
    for (const k of [-1, 1]) for (const z of [0.18, 0.5]) f.block(stone, s + k * (w / 2 + e / 2) - e / 2 - 0.02, s + k * (w / 2 + e / 2) + e / 2 + 0.02, z0 + (zs - z0) * z, z0 + (zs - z0) * (z + 0.22), 0.17, '', 0.09)
  }
  /** A grated cellar opening under a small arch. */
  function cellar(f: Face, s: number, z0: number, z1: number, w: number) {
    f.solid(dark, arched(s, z0, z1, w), 0.07, 0, [0])
    if (detail) { f.block(stone, s - 0.09, s + 0.09, z1 + 0.01, z1 + 0.2, 0.1); for (const k of [-1, 1]) f.block(stone, s + k * (w / 2 + 0.12) - 0.1, s + k * (w / 2 + 0.12) + 0.1, z1 - w / 2 - 0.08, z1 - w / 2 + 0.08, 0.1) }
  }
  /** A four-sided spike standing on the gable's edge. */
  function spike(s: number, z0: number, z1: number, r: number, y: number) {
    const x = NE[0] - s, q: XY[] = [[-1, -1], [1, -1], [1, 1], [-1, 1]]
    q.forEach((a: XY, i: number) => { const b = q[(i + 1) % 4]; poly(dark, [[x + a[0] * r, y + a[1] * r, z0], [x + b[0] * r, y + b[1] * r, z0], [x, y, z1]], [a[0] + b[0], a[1] + b[1], 0.2]) })
  }
  /** A turned or square post on the gable, rings of [radius, height]. */
  function post(part: Part, s: number, y: number, rings: XY[], n: number, squash = 1, turn = 0) {
    const x = NE[0] - s
    const at = (r: number, z: number): V3[] => Array.from({ length: n }, (_: unknown, i: number): V3 => { const a = (2 * Math.PI * (i + turn)) / n; return [x + r * Math.cos(a), y + squash * r * Math.sin(a), z] })
    part.loft(rings.map(([r, z]: XY) => at(r, z)))
    part.cap(at(...rings[rings.length - 1]), true)
    part.cap(at(...rings[0]), false)
  }
  const spiral = (f: Face, s: number, z: number, r: number, d: number) => { // a volute: a disc, its rim and its eye
    f.boss(stone, s, z, r, r, 0.05, d, 12, 0.94)
    f.arc(dark, s, z, r * 0.5, r * 0.64, 0, 360, d + 0.07, 12)
    f.boss(stone, s, z, r * 0.3, r * 0.3, d, d + 0.1, 8, 0.6)
  }

  /** A round shaft standing in front of a wall. */
  function shaft(part: Part, f: Face, s: number, d: number, rings: XY[], n: number) {
    const at = (r: number, z: number): V3[] => Array.from({ length: n }, (_: unknown, i: number): V3 => { const a = (2 * Math.PI * (i + 0.5)) / n; return f.P(s + r * Math.cos(a), z, d - r * Math.sin(a)) })
    part.loft(rings.map(([r, z]: XY) => at(r, z)))
    part.cap(at(...rings[rings.length - 1]), true)
  }
  /** An arch ring standing out of the wall. */
  function archRing(part: Part, f: Face, s: number, z: number, r0: number, r1: number, a0: number, a1: number, d: number, n: number, e0 = 0) {
    f.arc(part, s, z, r0, r1, a0, a1, d, n)
    for (let i = 0; i < n; i++) for (const [r, k] of [[r0, -1], [r1, 1]]) {
      const v = [i, i + 1].map((j: number) => ((a0 + ((a1 - a0) * j) / n) * Math.PI) / 180), q = (a: number, h: number) => f.P(s + r * Math.cos(a), z + r * Math.sin(a), h)
      poly(part, [q(v[0], e0), q(v[1], e0), q(v[1], d), q(v[0], d)], f.dir(k * Math.cos((v[0] + v[1]) / 2), k * Math.sin((v[0] + v[1]) / 2)))
    }
  }

  /** A slab between two four-cornered rings, counter-clockwise from above. */
  const part4 = (part: Part, a: V3[], b: V3[]) => { part.loft([a, b]); part.cap(b, true); part.cap(a, false) }

  // ===== Walls ===============================================================
  const gable = face(NE, NW), east = face(SE, NE), wing = face(NW, WW)
  const end = face(WW, WSW), yard = face(WSW, INNER), back = face(INNER, SW), party = face(SW, SE)
  const zk = RIDGE - SLOPE * KICK, HALF = 6.68
  const zn = (y: number) => WR - 1.65 * (y - RY), zs = (y: number) => WR - 1.25 * (RY - y)
  gable.quad(brick, 0, gable.L, 0, 9.6)
  east.quad(brick, 0, east.L, 0, 9.86)
  wing.quad(brick, 0, wing.L, 0, 9.9)
  back.quad(brick, 0, back.L, 0, 9.86)
  yard.flat(brick, [[0, 0], [yard.L, 0], [yard.L, zs(INNER[1])], [0, zs(WSW[1])]])
  end.flat(brick, [[0, 0], [end.L, 0], [end.L, zs(WSW[1])], [((N - RY) / (N - WSW[1])) * end.L, WR], [0, zn(N)]])
  {
    const q = (o: number, z: number): XY => [Math.hypot(southAt(o)[0] - SW[0], southAt(o)[1] - SW[1]), z]
    party.flat(brick, [[0, 0], [party.L, 0], [party.L, 9.88], q(KICK, zk), q(0, RIDGE), q(-KICK, zk), [0, 9.88]])
  }

  // ===== Roofs ===============================================================
  const yR = N - 0.35
  for (const k of [-1, 1]) {
    const n = (o: number, z: number): V3 => [mid(yR) + o, yR, z], s = (o: number, z: number): V3 => [...southAt(o), z]
    poly(tile, [n(0, RIDGE), s(0, RIDGE), s(k * KICK, zk), n(k * KICK, zk)], [k, 0, 1])
    poly(tile, [n(k * KICK, zk), s(k * KICK, zk), s(k * HALF, EAVE), n(k * HALF, EAVE)], [k, 0, 1])
  }
  const yn = N + 0.33, x0 = NW[0] - 0.01, yb = N - 0.5, ey = (x: number) => yardY(x) - 0.34
  poly(tile, [[westX(yn), yn, zn(yn)], [x0, yn, zn(yn)], [x0, RY, WR], [westX(RY), RY, WR]], [0, 1, 1])
  poly(tile, [[x0, yb, zn(yb)], [3.2, yb, zn(yb)], [5.2, RY, WR], [x0, RY, WR]], [0, 1, 1])
  {
    const a = westX(ey(WSW[0])), b = 2.6, e = (x: number, y = ey(x), z = zs(ey(x))): V3 => [x, y, z]
    poly(tile, [e(a), e(b), [5.2, RY, WR], [westX(RY), RY, WR]], [0, -1, 1])
    poly(stone, [e(a), e(b), e(b, yardY(b)), e(a, yardY(a))], DOWN)
    poly(brick, [e(a), e(a, yardY(a)), [a, yardY(a), zs(yardY(a))]], [-1, 0, 0])
  }
  band(stone, [SE, NE], 9.3, 9.55, 0.2, { top: null }); band(dark, [SE, NE], 9.55, EAVE, 0.29, { top: null })
  band(stone, [INNER, SW], 9.35, 9.55, 0.15, { top: null }); band(dark, [INNER, SW], 9.55, EAVE, 0.28, { top: null })
  band(brick, [NW, WW], 8.98, 9.2, 0.18, { top: null }); band(dark, [NW, WW], 9.2, WE, 0.33, { top: null })
  if (detail) for (let s = 0.75; s < wing.L; s += 0.44) if (Math.abs(s - 11.53) > 0.25) wing.block(brick, s - 0.1, s + 0.1, 8.74, 8.98, 0.16, 't')
  // the wing's west verge, its coping and the stack on its ridge
  for (const [ya, yz, za, zz] of [[yn, RY, zn(yn), WR], [ey(WSW[0]), RY, zs(ey(WSW[0])), WR]]) {
    const p = (x: number, y: number, z: number): V3 => [westX(y) + x, y, z], o: V3 = [0, Math.sign(ya - yz), 1], h = 0.24
    poly(dark, [p(0.34, ya, za + h), p(0.34, yz, zz + h), p(-0.07, yz, zz + h), p(-0.07, ya, za + h)], o)
    poly(dark, [p(0.34, ya, za), p(0.34, yz, zz), p(0.34, yz, zz + h), p(0.34, ya, za + h)], [1, 0, 0])
    poly(dark, [p(-0.07, ya, za - 0.15), p(-0.07, yz, zz - 0.15), p(-0.07, yz, zz + h), p(-0.07, ya, za + h)], [-1, 0, 0])
    poly(dark, [p(0.34, ya, za - 0.15), p(-0.07, ya, za - 0.15), p(-0.07, ya, za + h), p(0.34, ya, za + h)], [0, o[1], 0])
    poly(dark, [p(-0.07, ya, za - 0.15), p(-0.07, yz, zz - 0.15), p(0, yz, zz - 0.15), p(0, ya, za - 0.15)], [0, 0, -1])
  }
  const box = (part: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) => {
    const r = (z: number): V3[] => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]
    part.loft([r(z0), r(z1)]); part.cap(r(z1), true)
  }
  box(brick, -22.7, -22.05, RY - 0.4, RY + 0.4, 14.2, 15.75); box(dark, -22.78, -21.97, RY - 0.48, RY + 0.48, 15.75, 15.87)

  // ===== The gable ===========================================================
  const T = 0.58 // its thickness
  const gp = (z: number, h: number, k: number, d: number) => gable.P(GC + k * h, z, d)
  /** Close up the scrolls are curves through the same points; the ledges between them stay sharp. */
  const smooth = (p: XY[]): XY[] => p.flatMap((a: XY, i: number): XY[] => {
    const b = p[i + 1]
    if (!b || a[0] === b[0] || a[0] < 10.44 || a[0] >= 17.7) return [a]
    const q = p[i - 1][0] === a[0] ? a : p[i - 1], c = p[i + 2][0] === b[0] ? b : p[i + 2]
    return [0, 1 / 3, 2 / 3].map((t: number): XY => [0, 1].map((k: number) => 0.5 * (2 * a[k] + (b[k] - q[k]) * t + (2 * q[k] - 5 * a[k] + 4 * b[k] - c[k]) * t * t + (3 * a[k] - q[k] - 3 * b[k] + c[k]) * t * t * t)) as XY)
  })
  const prof = hi(smooth(PROFILE), PROFILE.filter((_: XY, i: number) => ![3, 8, 14, 15, 22].includes(i)))
  const inset = (j: number): XY => {
    const n = (u: XY, v: XY): XY => { const l = Math.hypot(v[0] - u[0], v[1] - u[1]) || 1; return u[0] === v[0] ? [0, 0] : [(v[1] - u[1]) / l, -(v[0] - u[0]) / l] }
    const p = prof[j], m1 = n(prof[j - 1], p), m2 = n(p, prof[j + 1]), l = Math.hypot(m1[0] + m2[0], m1[1] + m2[1]) || 1
    return [p[0] + (0.24 * (m1[0] + m2[0])) / l, p[1] + (0.24 * (m1[1] + m2[1])) / l]
  }
  for (let i = 0; i < prof.length - 1; i++) {
    const [z0, h0] = prof[i], [z1, h1] = prof[i + 1], scroll = z0 >= 10.44 && z0 < 17.7, d = scroll ? 0.09 : 0
    for (const k of [-1, 1]) {
      if (z0 === z1) { poly(dark, [gp(z0, h0, k, 0.09), gp(z0, h1, k, 0.09), gp(z0, h1, k, -T), gp(z0, h0, k, -T)], UP); continue }
      poly(scroll ? dark : brick, [gp(z0, h0, k, d), gp(z1, h1, k, d), gp(z1, h1, k, -T), gp(z0, h0, k, -T)], gable.dir(k * (z1 - z0), h0 - h1))
      if (!scroll) continue
      const a = inset(i), b = inset(i + 1) // the stone edging of the scrolls, a little proud
      gable.flat(stone, [[GC + k * h0, z0], [GC + k * h1, z1], [GC + k * b[1], b[0]], [GC + k * a[1], a[0]]], 0.09)
      poly(stone, [gp(a[0], a[1], k, 0.09), gp(b[0], b[1], k, 0.09), gp(b[0], b[1], k, 0), gp(a[0], a[1], k, 0)], gable.dir(-k * (z1 - z0), h1 - h0))
    }
    if (z1 > z0) for (const back of [false, true]) poly(brick, [gp(z0, h0, -1, back ? -T : 0), gp(z0, h0, 1, back ? -T : 0), gp(z1, h1, 1, back ? -T : 0), gp(z1, h1, -1, back ? -T : 0)], gable.dir(0, 0, back ? -1 : 1))
  }
  const G = (o: number) => GC + o, yc = N - T / 2 + 0.05 // the gable's middle, for what stands on it
  for (const k of [-1, 1]) {
    gable.block(stone, G(k * 6.4) - (k > 0 ? 0.95 : 0), G(k * 6.4) + (k > 0 ? 0 : 0.95), 10.36, 10.5, 0.16)
    gable.block(stone, G(k * 5.42) - 0.45, G(k * 5.42) + 0.45, 11.26, 11.5, 0.18)
    gable.block(stone, G(k * 3.75) - 0.62, G(k * 3.75) + 0.62, 13.92, 14.14, 0.18)
    gable.block(stone, G(k * 2.4) - 0.17, G(k * 2.4) + 0.12, 14.96, 15.7, 0.17)
    for (const [o, z0, z1] of [[5.7, 11.46, 13.15], [2.28, 15.88, 17.2]]) {
      const x = NE[0] - G(k * o)
      box(dark, x - 0.2, x + 0.2, yc - 0.2, yc + 0.2, z0, z0 + 0.22)
      spike(G(k * o), z0 + 0.22, z1, 0.15, yc)
    }
    // the statues: plain standing figures
    const sx = G(k * 3.68)
    post(stone, sx, yc, [[0.3, 14.08], [0.3, 14.24]], 4, 1, 0.5)
    post(dark, sx, yc, hi([[0.21, 14.24], [0.17, 14.65], [0.15, 14.9], [0.2, 15.12], [0.19, 15.24], [0.07, 15.32]], [[0.2, 14.24], [0.16, 14.85], [0.2, 15.15], [0.07, 15.32]]), hi(8, 5), 0.75)
    post(dark, sx, yc, [[0.06, 15.3], [0.11, 15.4], [0.1, 15.52], [0.04, 15.6]], hi(6, 4))
    if (detail) {
      for (const [o, z, r] of [[5.02, 11.75, 0.3], [5.98, 10.74, 0.23], [5.4, 10.74, 0.23], [1.12, 17.52, 0.27]]) spiral(gable, G(k * o), z, r, 0.2)
      gable.boss(stone, G(k * 4.92), 11.3, 0.13, 0.15, 0.17, 0.28, 6); gable.boss(stone, G(k * 3.1), 14.0, 0.16, 0.18, 0.17, 0.28, 6)
      gable.boss(stone, G(k * 2.28), 14.84, 0.16, 0.15, 0.05, 0.2, 6)
      gable.boss(stone, G(k * 5.7), 11.0, 0.16, 0.2, 0.08, 0.2, 6)
    }
  }
  // the crowning aedicule: piers, entablature and segmental pediment
  {
    const f = gable, w = 1.02
    for (const k of [-1, 1]) f.block(stone, G(k * 0.92) - 0.1, G(k * 0.92) + 0.1, 17.78, 18.56, 0.1, 'bt')
    const ring = (h: number, z: number, d: number): V3[] => [f.P(G(-h), z, -T - d), f.P(G(h), z, -T - d), f.P(G(h), z, d), f.P(G(-h), z, d)].reverse()
    const course = (part: Part, h: number, z0: number, z1: number, d: number) => {
      const a = ring(h, z0, d), b = ring(h, z1, d)
      part.loft([a, b]); part.cap(b, true); part.cap(a, false)
    }
    course(stone, w + 0.07, 18.56, 18.74, 0.09); course(stone, w + 0.16, 18.96, 19.1, 0.2); course(dark, w + 0.26, 19.1, 19.24, 0.3)
    f.block(stone, G(-w - 0.01), G(w + 0.01), 18.74, 18.96, 0.07, 'tb')
    const n = hi(10, 6), W2 = w + 0.26, H = 0.54, rad = (W2 * W2 + H * H) / (2 * H), am = Math.asin(W2 / rad)
    const arch = (r: number, a: number): XY => [G(r * Math.sin(a)), 19.24 + H - rad + r * Math.cos(a)]
    const pts = Array.from({ length: n + 1 }, (_: unknown, i: number): XY => arch(rad, am - (2 * am * i) / n))
    for (let i = 0; i < n; i++) poly(dark, [f.P(...pts[i], 0.3), f.P(...pts[i + 1], 0.3), f.P(...pts[i + 1], -T - 0.1), f.P(...pts[i], -T - 0.1)], f.dir(0, 0.5, 0).map((v: number, j: number) => (j === 2 ? 1 : v)) as V3)
    f.flat(brick, pts, 0.08)
    poly(brick, pts.map((p: XY) => f.P(...p, -T - 0.1)), f.dir(0, 0, -1))
    for (let i = 0; i < n; i++) {
      const a = am - (2 * am * i) / n, b = am - (2 * am * (i + 1)) / n, lo = (v: number): XY => { const p = arch(rad - 0.17, v); return [p[0], Math.max(19.24, p[1])] }
      f.flat(stone, [arch(rad, a), arch(rad, b), lo(b), lo(a)], 0.3)
      poly(stone, [f.P(...lo(a), 0.3), f.P(...lo(b), 0.3), f.P(...lo(b), 0.08), f.P(...lo(a), 0.08)], DOWN)
    }
    if (detail) { f.boss(stone, G(0), 19.46, 0.13, 0.17, 0.08, 0.26, 4, 0.7, Math.PI / 4); f.block(stone, G(-0.05), G(0.05), 16.95, 18.56, 0.08, 'bt') }
  }

  // ===== The gable's front ===================================================
  const U = [-3.2, 0, 3.2], g = gable
  const corner = (dy: number): XY => [NE[0] + ((SE[0] - NE[0]) * dy) / (NE[1] - SE[1]), N - dy]
  const ledge = (path: XY[], z0: number, z1: number, d: number) => { band(stone, path, z0, z1 - 0.08, d * 0.6, { top: null }); band(dark, path, z1 - 0.08, z1, d) }
  ledge([SE, NE, NW], 6.7, 6.96, 0.3) // the cornice round the corner, then along the wing
  ledge([NW, WW], 6.7, 6.92, 0.22)
  band(stone, [SE, NE, NW], 6.18, 6.32, 0.08)
  band(stone, [corner(0.5), NE, NW], 9.3, 9.48, 0.2, { top: null }); band(dark, [corner(0.5), NE, NW], 9.48, 9.6, 0.36)
  band(stone, [SE, NE, NW], 8.88, 9.02, 0.08)
  wing.block(stone, 0, 9.4, 6.14, 6.28, 0.08); wing.block(stone, 11.0, wing.L, 6.02, 6.16, 0.08)
  // string courses of the upper storeys, broken by the windows
  for (const [a, b] of [[0.95, G(-3.92)], [G(-2.48), G(-1.27)], [G(1.27), G(2.48)], [G(3.92), g.L - 0.95]]) g.block(stone, a, b, 10.36, 10.48, 0.09)
  for (const k of [-1, 1]) g.block(stone, G(k * 2.96) - 1.74, G(k * 2.96) + 1.74, 11.9, 12.02, 0.1)
  // the paired orders at the corners
  for (const k of [-1, 1]) {
    const c = G(k * 5.45)
    g.block(stone, c - 0.36, c + 0.36, 0, 1.75, 0.44, 'b'); g.block(stone, c - 0.31, c + 0.31, 1.75, 2.85, 0.34, 'b'); g.block(stone, c - 0.38, c + 0.38, 2.85, 3.05, 0.46)
    g.block(stone, c - 0.23, c + 0.23, 3.05, 6.1, 0.24, 'b')
    g.block(stone, c - 0.3, c + 0.3, 5.98, 6.16, 0.34); g.block(stone, c - 0.2, c + 0.2, 6.16, 6.7, 0.26, 'bt')
    g.block(stone, c - 0.16, c + 0.16, 6.96, 8.9, 0.16, 'b')
    g.block(stone, c - 0.22, c + 0.22, 8.72, 8.9, 0.25); g.block(stone, c - 0.16, c + 0.16, 9.02, 9.3, 0.17, 'bt')
    g.block(dark, c - 0.34, c + 0.34, 6.82, 6.96, 0.44)
    if (detail) {
      for (const z of [3.75, 4.55, 5.35]) g.block(stone, c - 0.26, c + 0.26, z, z + 0.3, 0.31)
      for (const z of [7.3, 7.85, 8.4]) g.block(stone, c - 0.19, c + 0.19, z, z + 0.22, 0.23)
      g.block(stone, c - 0.27, c + 0.27, 3.05, 3.25, 0.31); g.block(stone, c - 0.22, c + 0.22, 1.95, 2.65, 0.41, '', 0.3)
      g.boss(stone, c, 10.06, 0.14, 0.34, 0, 0.16, 6, 0.6)
    }
  }
  if (detail) for (const o of U) g.block(stone, G(o) - 0.12, G(o) + 0.12, 6.32, 6.7, 0.1, 'bt')
  // ground floor: three tall windows in broad pale frames
  for (const o of U) {
    const s = G(o)
    g.block(stone, s - 1.04, s + 1.04, 2.14, 5.1, 0.08)
    if (detail) { g.block(stone, s - 1.17, s + 1.17, 2.12, 2.28, 0.14); g.block(stone, s - 1.17, s + 1.17, 4.92, 5.1, 0.14) }
    casement(g, s, 2.32, 4.86, 1.7, 2, [3.95], 0.08, 0.15)
  }
  for (const o of [-1, 0, 1]) { // the middle one is crowned by three painted finials
    const s = G(o)
    g.block(stone, s - 0.13, s + 0.13, 5.1, 5.42, 0.08, 'bt')
    if (detail) g.block(stone, s - 0.26, s + 0.26, 5.3, 5.46, 0.08)
    g.solid(stone, [[s, 5.42], [s + 0.14, 5.6], [s, 5.9], [s - 0.14, 5.6]], 0.08)
  }
  for (const o of [-3.3, 3.3]) cellar(g, G(o), 0.55, 1.85, 0.75)
  for (const o of U) { upper(g, G(o), 7.36, 8.6, 1.66); archWindow(g, G(o), 9.6, 11.2, 1.0, 0.22, o !== 0) }
  // the stone canopy on two columns, a balcony to the window above
  g.block(stone, G(-1.12), G(1.12), 11.96, 12.18, 0.72); g.block(dark, G(-1.24), G(1.24), 12.18, 12.32, 0.84)
  for (const o of [-1.0, 1.0]) {
    shaft(stone, g, G(o), 0.46, hi([[0.2, 9.6], [0.2, 9.74], [0.15, 9.78], [0.13, 11.36], [0.2, 11.6]], [[0.17, 9.6], [0.14, 11.6]]), hi(10, 5))
    g.block(dark, G(o) - 0.17, G(o) + 0.17, 11.6, 11.96, 0.66, 't')
    g.block(dark, G(o) - 0.24, G(o) + 0.24, 9.44, 9.6, 0.7); g.block(stone, G(o) - 0.16, G(o) + 0.16, 9.06, 9.44, 0.46, 't')
  }
  archWindow(g, G(0), 12.32, 13.6, 0.78, 0.2); archWindow(g, G(0), 14.08, 15.62, 0.8, 0.2)
  g.block(stone, G(-0.6), G(0.6), 14.0, 14.1, 0.15)
  for (const k of [-1, 1]) {
    const s = G(k * 2.42)
    g.block(stone, s - 0.52, s + 0.52, 12.02, 13.2, 0.09, 'b'); g.block(dark, s - 0.62, s + 0.62, 13.2, 13.33, 0.22)
    casement(g, s, 12.04, 12.92, 0.74, 2, [], 0.09, 0.08)
    if (detail) g.solid(stone, [[s - 0.24, 13.33], [s + 0.24, 13.33], [s + 0.24, 13.52], [s + 0.12, 13.68], [s - 0.12, 13.68], [s - 0.24, 13.52]], 0.14, 0, [0])
    // the round windows and their four little leaves
    const o = G(k * 1.3), n = hi(14, 8), disc = (R: number): XY[] => Array.from({ length: n }, (_: unknown, i: number): XY => [o + R * Math.cos((2 * Math.PI * i) / n), 14.82 + R * Math.sin((2 * Math.PI * i) / n)])
    g.solid(stone, disc(0.43), 0.09); g.flat(win, disc(0.28), 0.15)
    if (detail) { archRing(stone, g, o, 14.82, 0.28, 0.4, 0, 360, 0.21, 14, 0.09); for (const [a, b] of [[0, 0.5], [0, -0.5], [0.5, 0], [-0.5, 0]]) g.boss(stone, o + a * 1.05, 14.82 + b * 1.05, 0.12, 0.12, 0, 0.14, 6, 0.6) }
  }
  g.block(stone, G(-0.5), G(0.5), 15.98, 16.9, 0.09); casement(g, G(0), 16.06, 16.74, 0.66, 2, [], 0.09, 0.08)
  if (detail) { g.block(stone, G(-0.58), G(0.58), 16.8, 16.92, 0.16); for (const k of [-1, 1]) g.block(stone, G(k * 0.6) - 0.28, G(k * 0.6) + 0.28, 17.5, 17.6, 0.08) }
  g.boss(stone, G(0), 17.56, 0.37, 0.37, 0, 0.17, hi(14, 8), 0.8)
  if (detail) g.boss(stone, G(0), 17.56, 0.16, 0.2, 0.16, 0.28, 8, 0.5)

  // ===== Schweinsbrücke ======================================================
  const e = east
  for (const s of [2.05, 5.35, 8.2, 11.05, 14.15, 16.9]) upper(e, s, 7.36, 8.6, 1.6)
  upper(e, 1.95, 2.8, 4.2, 1.75); upper(e, 1.95, 4.75, 6.0, 1.75)
  casement(e, 8.2, 2.62, 4.9, 2.15, 3, [3.95], 0, 0.14)
  for (const s of [14.35, 16.95]) casement(e, s, 2.32, 4.86, 1.65, 2, [3.95], 0, 0.14)
  if (detail) for (const [s, w] of [[8.2, 2.4], [14.35, 1.95], [16.95, 1.95]]) e.block(frame, s - w / 2, s + w / 2, 4.87, 4.99, 0.18)
  cellar(e, 8.2, 1.0, 1.75, 0.8); cellar(e, 14.6, 0.95, 1.95, 0.7); cellar(e, 17.15, 0.9, 1.95, 0.7); cellar(e, 1.95, 1.2, 1.9, 0.7)
  /** One of the two arched doors between columns on pedestals, a cartouche on top. */
  function portal(s: number) {
    const z = 3.9, r0 = 0.97, r1 = 1.24
    e.flat(dark, arched(s, 1.62, z + r0, 2 * r0), 0.07)
    e.block(stone, s - 1.0, s + 1.0, 0, 1.62, 0.34, 'b')
    archRing(stone, e, s, z, r0, r1, 0, 180, 0.2, hi(14, 8))
    for (const k of [-1, 1]) {
      const c = s + k * 1.42
      e.block(stone, s + k * 1.1 - 0.14, s + k * 1.1 + 0.14, 0, z, 0.2, 'b')
      e.block(stone, c - 0.37, c + 0.37, 0, 1.75, 0.58, 'b'); e.block(stone, c - 0.28, c + 0.28, 1.75, 2.6, 0.5, 'b'); e.block(stone, c - 0.34, c + 0.34, 2.6, 2.76, 0.6)
      shaft(stone, e, c, 0.28, hi([[0.22, 2.76], [0.22, 2.9], [0.16, 2.94], [0.15, 4.95], [0.23, 5.16]], [[0.18, 2.76], [0.16, 5.16]]), hi(10, 6))
      e.block(stone, c - 0.2, c + 0.2, 5.16, 5.62, 0.42); e.block(dark, c - 0.31, c + 0.31, 5.62, 5.78, 0.54)
      if (detail) {
        for (const y of [3.42, 3.96, 4.5]) shaft(stone, e, c, 0.28, [[0.21, y], [0.21, y + 0.2]], 10)
        e.block(stone, s + k * 1.1 - 0.17, s + k * 1.1 + 0.17, z - 0.12, z + 0.08, 0.28)
        e.boss(stone, s + k * 0.98, 4.98, 0.18, 0.18, 0, 0.14, 10, 0.75)
        e.block(stone, c - 0.2, c + 0.2, 1.88, 2.48, 0.57, '', 0.48)
        for (let i = 0; i < 6; i++) { // the boarded leaf's chevrons
          const y = 1.74 + i * 0.4, a = s + k * 0.06, b = s + k * 0.9
          e.solid(dark, [[a, y], [b, y + 0.46], [b, y + 0.68], [a, y + 0.22]], 0.13, 0.07)
        }
      }
    }
    if (detail) for (const a of [38, 66, 114, 142]) archRing(stone, e, s, z, r0 - 0.04, r1 + 0.04, a - 6, a + 6, 0.29, 1, 0.19)
    e.block(stone, s - 1.22, s + 1.22, 5.14, 5.28, 0.12, 'lr'); e.block(stone, s - 1.22, s + 1.22, 5.52, 5.71, 0.34, 'lr')
    e.solid(stone, [[s - 0.1, 4.78], [s + 0.1, 4.78], [s + 0.15, 5.52], [s - 0.15, 5.52]], 0.36)
    if (detail) e.block(dark, s - 0.25, s + 0.25, 5.62, 5.78, 0.46)
    e.solid(stone, [[s - 0.52, 5.78], [s + 0.52, 5.78], [s + 0.46, 6.36], [s - 0.46, 6.36]], 0.26, 0, [0])
    if (detail) {
      e.block(stone, s - 0.34, s + 0.34, 5.92, 6.2, 0.34)
      for (const k of [-1, 1]) { e.boss(stone, s + k * 0.74, 5.92, 0.16, 0.15, 0, 0.24, 8, 0.7); e.boss(stone, s + k * 0.6, 6.16, 0.15, 0.14, 0, 0.22, 6, 0.7) }
      e.solid(stone, [[s - 0.17, 6.36], [s + 0.17, 6.36], [s + 0.2, 6.52], [s, 6.66], [s - 0.2, 6.52]], 0.22, 0, [0])
    }
  }
  portal(5.45); portal(11.05)

  // ===== The canal wing ======================================================
  const X = (x: number) => NW[0] - x, w = wing
  for (const [x, b] of [[-2.9, 1.5], [-5.3, 1.5], [-9.25, 1.6], [-13.0, 1.5], [-16.25, 1.3], [-18.65, 1.2], [-20.75, 1.2]]) upper(w, X(x), 7.1, 8.4, b)
  w.block(stone, X(-5.05) - 1.0, X(-5.05) + 1.0, 5.3, 5.66, 0.08); w.block(stone, X(-9.05) - 1.25, X(-9.05) + 1.25, 5.3, 5.56, 0.08)
  casement(w, X(-2.55), 3.1, 5.45, 1.7, 3, [4.35]); casement(w, X(-5.05), 3.1, 5.28, 1.6, 3, [4.35])
  casement(w, X(-9.05), 3.4, 5.28, 2.0, 4)
  w.block(dark, X(-9.05) - 1.06, X(-9.05) + 1.06, 2.62, 3.5, 0.24) // its railing
  for (const x of [-12.8, -15.9, -18.3, -20.35]) casement(w, X(x), 3.25, 5.3, 1.0, 2, [4.4])
  w.solid(stone, arched(X(-3.9), 0.95, 2.1, 0.66), 0.08, 0, [0]); w.flat(win, arched(X(-3.9), 1.08, 1.95, 0.36), 0.14)
  w.flat(dark, [[X(-9.5) - 0.55, 0.1], [X(-9.5) + 0.55, 0.1], [X(-9.5) + 0.55, 2.0], [X(-9.5) - 0.55, 2.0]], 0.06)
  for (const x of [-12.4, -18.15]) cellar(w, X(x), 0.1, 2.1, 1.05)
  w.block(stone, X(-15.2) - 0.65, X(-15.2) + 0.65, 0, 2.1, 0.08, 'b'); w.flat(dark, [[X(-15.2) - 0.48, 0], [X(-15.2) + 0.48, 0], [X(-15.2) + 0.48, 1.95], [X(-15.2) - 0.48, 1.95]], 0.14)
  w.block(stone, X(-20.4) - 0.55, X(-20.4) + 0.55, 0.75, 1.9, 0.08); casement(w, X(-20.4), 0.85, 1.75, 0.8, 1, [], 0.08, 0.1)
  // three zinc dormers
  for (const x of [-6.9, -12.4, -18.3]) {
    const y1 = 7.2, z1 = 11.0, a = 0.52, y0 = RY + (WR - z1 - 0.3) / 1.65 - 0.1, zb = zn(y1) - 0.05
    const f = face([x + a, y1], [x - a, y1])
    f.quad(dark, 0, f.L, zb, z1)
    casement(f, a, zb + 0.18, z1 - 0.06, 0.84, 1, [], 0, 0.1)
    for (const k of [-1, 1]) poly(dark, [[x + k * a, y1, zb], [x + k * a, y1, z1], [x + k * a, y0, z1 + 0.2], [x + k * a, y0, zn(y0) - 0.05]], [k, 0, 0])
    const r = (z: number, yz: number): V3[] => [[x - a - 0.14, y0 - 0.3, z + 0.26], [x + a + 0.14, y0 - 0.3, z + 0.26], [x + a + 0.14, yz, z], [x - a - 0.14, yz, z]]
    part4(dark, r(z1, y1 + 0.16), r(z1 + 0.14, y1 + 0.16))
  }

  // ===== Close up: quoins, rainwater pipes, roof lights, the museum's sign ====
  if (detail) {
    for (let i = 0; i < 23; i++) {
      const z = 0.75 + i * 0.4
      if ([[6.0, 7.05], [8.75, 9.7]].some(([a, b]: number[]) => z + 0.17 > a && z < b)) continue
      const l = i % 2 ? 0.28 : 0.4
      band(stone, [corner(l), NE, [NE[0] - l, N]], z, z + 0.16, 0.07); g.block(stone, g.L - l, g.L, z, z + 0.16, 0.07)
    }
    for (const k of [0, 1]) g.block(stone, k ? g.L - 0.4 : 0, k ? g.L : 0.4, 9.9, 10.1, 0.07)
    e.block(dark, e.L - 0.67, e.L - 0.56, 0, 9.4, 0.36, '', 0.2); e.block(dark, 0.06, 0.17, 0, 9.4, 0.36, '', 0.2)
    w.block(dark, 0.14, 0.26, 0, 9.0, 0.36, '', 0.2); w.block(dark, 0.07, 0.33, 8.9, 9.34, 0.42); w.block(dark, 11.46, 11.58, 0, 9.2, 0.36, 't', 0.15)
    for (const [x, y] of [[10.15, 1.7], [10.7, -1.4], [11.1, -4.75], [11.75, -8.6], [5.2, 0.8], [5.5, -2.2], [5.98, -5.3], [6.4, -9.0]]) {
      const o = x - mid(y), k = Math.sign(o), p = (a: number, yy: number, up: number): V3 => [mid(yy) + o + k * a, yy, RIDGE - SLOPE * (Math.abs(o) + a) + up]
      const q = (up: number) => [p(-0.28, y - 0.3, up), p(0.28, y - 0.3, up), p(0.28, y + 0.3, up), p(-0.28, y + 0.3, up)]
      part4(dark, k > 0 ? q(-0.05) : q(-0.05).reverse(), k > 0 ? q(0.16) : q(0.16).reverse())
    }
    for (const x of [-5.6, -11.2]) {
      const q = (up: number): V3[] => [[x - 0.3, 5.5, zn(5.5) + up], [x + 0.3, 5.5, zn(5.5) + up], [x + 0.3, 6.0, zn(6.0) + up], [x - 0.3, 6.0, zn(6.0) + up]]
      part4(dark, q(-0.05), q(0.16))
    }
    const s = e.L - 1.05, ring = (o: number): V3[] => Array.from({ length: 12 }, (_: unknown, i: number): V3 => e.P(s + o, 4.75 + 0.38 * Math.sin((Math.PI * i) / 6), 0.86 + 0.5 * Math.cos((Math.PI * i) / 6)))
    poly(dark, ring(-0.05), e.dir(-1, 0)); poly(dark, ring(0.05), e.dir(1, 0))
    for (let i = 0; i < 12; i++) { const a = ring(-0.05), b = ring(0.05), j = (i + 1) % 12, v = (Math.PI * (i + 0.5)) / 6; poly(dark, [a[i], a[j], b[j], b[i]], e.dir(0, Math.sin(v), Math.cos(v))) }
    e.block(dark, s - 0.04, s + 0.04, 5.24, 5.34, 1.4); e.block(dark, s - 0.04, s + 0.04, 5.1, 5.26, 0.9, '', 0.82)
  }

  return { brick, tile, stone, win, frame, dark }
}

const MATERIALS: Record<string, MaterialSpec> = {
  brick: finish('schabbellhaus-red', 0xc65c40),
  tile: finish('schabbellhaus-tile', 0xc08566),
  stone: finish('schabbellhaus-sandstone', 0xdfcaa8),
  win: PALETTE.window,
  frame: finish('schabbellhaus-frames', 0x9babb5),
  dark: finish('schabbellhaus-weathered', 0x665850),
}

if (import.meta.main) for (const detail of [false, true]) {
  const parts = build(detail) as Record<string, Part>
  const glb = writeGlb('wismar-schabbellhaus', Object.entries(parts).map(([k, part]: [string, Part]) => ({ part, material: MATERIALS[k] })))
  const file = join(import.meta.dir, '..', 'models', `wismar-schabbellhaus${detail ? '.detail' : ''}.glb`)
  writeFileSync(file, glb)
  console.log(file, Object.values(parts).reduce((n: number, p: Part) => n + p.triangles, 0), 'triangles', glb.length, 'bytes')
}
