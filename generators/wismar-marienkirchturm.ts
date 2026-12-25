/**
 * St.-Marien-Kirchturm, Wismar: the Brick Gothic west tower of the Marienkirche
 * with its two side halls, left standing when the war-damaged nave was blown
 * up in 1960: original procedural geometry, CC0-1.0.
 * bun generators/wismar-marienkirchturm.ts
 * Writes models/wismar-marienkirchturm.glb (Low) and
 * models/wismar-marienkirchturm.detail.glb (High).
 *
 * Model frame: x across the tower towards the east (where the nave stood),
 * y along the halls to the north, z up, metres; bearing 5 (the sides of OSM
 * part way/688045891 run 5.0 degrees east of north). Origin = the centroid
 * of the OSM outline way/91845321, 11.462853 E, 53.891197 N.
 *
 * What makes it St. Marien, and how each is drawn
 * 1. The square tower's three stages, each face with two twin-light windows
 *    under white plastered tracery heads with dark oculi; some lights are
 *    boarded, some bricked up, the top ones glazed over louvres, as they are
 *    today.
 * 2. White plastered corner blocks, the white string courses, the white
 *    pointed frieze over the halls, the trefoil frieze under the gables.
 * 3. Four brick gables with black glazed ornament and a black clock each,
 *    the crossed copper roof, a pole and ball on every gable; the bell
 *    canopy hanging on the east gable.
 * 4. The side halls under steep tiled lean-to roofs, with buttresses, stair
 *    turrets, bricked-up windows and medallions (south), glazed windows
 *    (north), black glazed arch friezes on the west gables, and portals.
 * 5. The east side where the nave was torn off: three tall arches closed
 *    with grey panels, the great blind arch (red above, whitewashed below)
 *    between two wall piers, and the scar of the nave's roof.
 * Left out: the low brick walls and pillar stumps that mark the lost nave on
 * the square (ground markings, OSM ways 1409247859-1409247863, not part of
 * the tower), clock lettering, downpipes, the broken masonry's raggedness.
 *
 * Sources
 * - OSM, (c) OpenStreetMap contributors, ODbL: outline way/91845321, parts
 *   way/688045891 (halls) and way/688045892 (tower, 82 m).
 * - (c) GeoBasis-DE/M-V: DOM1 surface model, https://www.geodaten-mv.de/dienste/dom_wcs;
 *   DGM bare earth, https://www.geodaten-mv.de/dienste/dgm_wcs; digital
 *   orthophoto 20 cm, https://www.geodaten-mv.de/dienste/adv_dop.
 * - Published: the tower 80.5 m, the nave blown up in 1960
 *   (https://de.wikipedia.org/wiki/Marienkirche_(Wismar)).
 * - Photos (Wikimedia Commons), opened and compared:
 *   "Wismar-St-Marien-Kirchturm" (east), Störfix, CC BY-SA 3.0 de
 *     https://commons.wikimedia.org/wiki/File:Wismar-St-Marien-Kirchturm.jpg
 *   "Wismar-2026-09-msu-1-9289" (east, 2026), Matthias Süßen, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Wismar-2026-09-msu-1-9289.jpg
 *   "Wismar - Marienkirche - 2020" (east), Avda, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Wismar_-_Marienkirche_-_2020.jpg
 *   "Wismar - Marienkirche - 2020 - Süden" (south and east), Avda, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Wismar_-_Marienkirche_-_2020_-_Süden.jpg
 *   "Wismar, St.-Marien-Kirche, Kirchturm -- 2024 -- 4795" (south hall), Dietmar Rabich, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Wismar,_St.-Marien-Kirche,_Kirchturm_--_2024_--_4795.jpg
 *   "Saint Mary church in Wismar (1)" (west and south), Krzysztof Golik, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Saint_Mary_church_in_Wismar_(1).jpg
 *   "Saint Mary church in Wismar (2)" (south-west), Krzysztof Golik, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Saint_Mary_church_in_Wismar_(2).jpg
 *   "Saint Mary church in Wismar (3)" (south-west), Krzysztof Golik, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Saint_Mary_church_in_Wismar_(3).jpg
 *   "Wismar, St.-Marien-Kirche, Kirchturm -- 2024 -- 4798" (south-west, the portal), Dietmar Rabich, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Wismar,_St.-Marien-Kirche,_Kirchturm_--_2024_--_4798.jpg
 *   "Saint Mary church in Wismar (4)" (north-west), Krzysztof Golik, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Saint_Mary_church_in_Wismar_(4).jpg
 *   "Wismar Marienturm von NW921" (north-west), Ulamm (talk), CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Wismar_Marienturm_von_NW921.jpg
 *   "Turm der Marienkirche-4029" (west), Herbert Weber, Hildesheim, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Turm_der_Marienkirche-4029.jpg
 *   "Wismar, St.-Marien-Kirche, Kirchturm -- 2024 -- 4787" (south-east, the nave arches), Dietmar Rabich, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Wismar,_St.-Marien-Kirche,_Kirchturm_--_2024_--_4787.jpg
 *
 * Measured / published / estimated (z = 0 is the lowest ground, at the
 * north-west; the square on the east lies 0.8 m higher)
 * - Plan: OSM for the halls, buttresses, turrets and nave piers. The tower
 *   is OSM's 15 m square widened to the DOM: 15.8 by 16.4 m at the foot.
 * - Measured from the DOM: the four ridges 79.9 m (equal; the published
 *   80.5 m fits), the roofs' slopes,
 *   the gables' feet 65.2 m, the hall roofs 25.4 m at the tower and 17 m at
 *   the eaves, the bell canopy's projection 2.5 m.
 * - Scaled from upright photos on those heights: string courses 38.6 and
 *   51.0 m, windows, friezes, clocks (4.9 m square), the east side's arches
 *   (14.7 m high), piers (32.4 m) and roof scar.
 * - Estimated: the west front's lower windows and portals (the only photos
 *   look up at them past fences and trees), buttress steps, the bells.
 * - Colours sampled from sunlit photos: brick, orange tiles, verdigris
 *   copper (still green in 2026 photos), plaster. Six materials: the red
 *   infill, the nave's remains and bricked-up panels share the tile colour,
 *   the grey panels in the nave arches share the copper, the clocks' gold
 *   figures the plaster.
 * - Night: no licensed night photo was found. Floodlighting of the tower is
 *   planned, not matched; the glazed windows glow.
 *
 * Doubts: the north wall behind its trees; the canopy's bells and frame are
 * simplified; the quoins are fewer and bolder than the real ones.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

type XY = [number, number]

// ===== Plan and heights ======================================================
/** The tower's three stages: west, east, half width north-south, top. */
const STAGES = [
  { w: -8.05, e: 7.75, n: 8.2, z0: 0, z1: 38.6 },
  { w: -7.95, e: 7.65, n: 8.1, z0: 38.6, z1: 51.0 },
  { w: -7.9, e: 7.6, n: 8.05, z0: 51.0, z1: 65.2 },
] as const
const CX = -0.15 // the tower's axis
const EAVE = 65.2, RIDGE = 79.9
/** The side halls: outer wall, east wall, roof at the tower and at the wall. */
const HALL_Y = 18.1, HALL_E = 7.4, HALL_W = -8.05
const ROOF_IN = 25.4, ROOF_OUT = 17.0
const roofZ = (y: number) => ROOF_IN + (ROOF_OUT - ROOF_IN) * (Math.abs(y) - 8.2) / (HALL_Y - 8.2)

function build(detail: boolean) {
  const brick = new Part(), tile = new Part(), copper = new Part(), white = new Part(), dark = new Part(), win = new Part()
  const hi = <T>(a: T, b: T): T => (detail ? a : b)

  /** A planar convex polygon, its winding chosen to face `out`. */
  function poly(part: Part, q: V3[], out: V3) {
    let n: V3 = [0, 0, 0]
    q.forEach((a, i) => {
      const b = q[(i + 1) % q.length]
      n = [n[0] + (a[1] - b[1]) * (a[2] + b[2]), n[1] + (a[2] - b[2]) * (a[0] + b[0]), n[2] + (a[0] - b[0]) * (a[1] + b[1])]
    })
    const p = n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0 ? [...q].reverse() : q
    for (let i = 1; i < p.length - 1; i++) {
      const [a, b, c] = [p[0], p[i], p[i + 1]]
      const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
      if (Math.hypot(u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]) > 1e-5) part.tri(a, b, c)
    }
  }
  /** A vertical prism over a convex counter-clockwise ring; `top` gives the height at a point. */
  function prism(part: Part, ring: XY[], z0: number, top: number | ((p: XY) => number), caps = { top: true, bottom: false }, topPart = part) {
    const h = (p: XY) => (typeof top === 'number' ? top : top(p))
    ring.forEach((a, i) => {
      const b = ring[(i + 1) % ring.length]
      poly(part, [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], h(b)], [a[0], a[1], h(a)]], [b[1] - a[1], a[0] - b[0], 0])
    })
    if (caps.top) poly(topPart, ring.map((p): V3 => [p[0], p[1], h(p)]), [0, 0, 1])
    if (caps.bottom) poly(part, ring.map((p): V3 => [p[0], p[1], z0]), [0, 0, -1])
  }
  const rect = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]

  /** A wall's frame: s from its centre, left to right seen from outside; d out of it. */
  function face(a: XY, b: XY) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], o: XY = [t[1], -t[0]]
    const c: XY = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
    const P = (s: number, h: number, d = 0): V3 => [c[0] + t[0] * s + o[0] * d, c[1] + t[1] * s + o[1] * d, h]
    const N: V3 = [o[0], o[1], 0]
    const flat = (part: Part, pts: [number, number][], d: number) => poly(part, pts.map(([s, h]) => P(s, h, d)), N)
    const quad = (part: Part, s0: number, s1: number, h0: number, h1: number, d = 0.06) => flat(part, [[s0, h0], [s1, h0], [s1, h1], [s0, h1]], d)
    /** A straight bar between two points on the wall. */
    const bar = (part: Part, p: [number, number], q: [number, number], w: number, d: number) => {
      const l = Math.hypot(q[0] - p[0], q[1] - p[1]), nx = -(q[1] - p[1]) / l * w / 2, ny = (q[0] - p[0]) / l * w / 2
      flat(part, [[p[0] - nx, p[1] - ny], [q[0] - nx, q[1] - ny], [q[0] + nx, q[1] + ny], [p[0] + nx, p[1] + ny]], d)
    }
    /** A block standing out of the wall, closed on its five free sides. */
    const block = (part: Part, s0: number, s1: number, h0: number, h1: number, d: number, skip = '') => {
      quad(part, s0, s1, h0, h1, d)
      if (!skip.includes('l')) poly(part, [P(s0, h0, 0), P(s0, h0, d), P(s0, h1, d), P(s0, h1, 0)], [-t[0], -t[1], 0])
      if (!skip.includes('r')) poly(part, [P(s1, h0, 0), P(s1, h0, d), P(s1, h1, d), P(s1, h1, 0)], [t[0], t[1], 0])
      if (!skip.includes('t')) poly(part, [P(s0, h1, 0), P(s1, h1, 0), P(s1, h1, d), P(s0, h1, d)], [0, 0, 1])
      if (!skip.includes('b')) poly(part, [P(s0, h0, 0), P(s1, h0, 0), P(s1, h0, d), P(s0, h0, d)], [0, 0, -1])
    }
    const disc = (part: Part, s: number, h: number, r: number, d: number, n = hi(12, 8)) =>
      flat(part, Array.from({ length: n }, (_, i): [number, number] => [s + r * Math.cos(2 * Math.PI * (i + 0.5) / n), h + r * Math.sin(2 * Math.PI * (i + 0.5) / n)]), d)
    const ring = (part: Part, s: number, h: number, r0: number, r1: number, d: number, n = hi(16, 12)) => {
      for (let i = 0; i < n; i++) {
        const u = 2 * Math.PI * i / n, v = 2 * Math.PI * (i + 1) / n
        flat(part, [[s + r0 * Math.cos(u), h + r0 * Math.sin(u)], [s + r1 * Math.cos(u), h + r1 * Math.sin(u)], [s + r1 * Math.cos(v), h + r1 * Math.sin(v)], [s + r0 * Math.cos(v), h + r0 * Math.sin(v)]], d)
      }
    }
    return { L, P, N, t, flat, quad, bar, block, disc, ring }
  }
  type Face = ReturnType<typeof face>

  /** Height of a pointed (or, with rise = w/2, round) arch over its springing, at x from its centre. */
  const arch = (x: number, w: number, rise: number) => {
    const h = w / 2, R = (h * h + rise * rise) / (2 * h)
    return Math.sqrt(Math.max(0, R * R - (Math.abs(x) + R - h) ** 2))
  }
  /** The outline of an arched opening, counter-clockwise from the lower left. */
  const opening = (s: number, w: number, sill: number, spring: number, rise: number, n = hi(5, 3)): [number, number][] => {
    const pts: [number, number][] = [[s - w / 2, sill], [s + w / 2, sill]]
    for (let i = 0; i <= 2 * n; i++) {
      // even steps along the arc, so the head stays round near the springing
      const u = i <= n ? i / n : (2 * n - i) / n, x = (w / 2) * Math.cos(u * Math.PI / 2)
      pts.push([s + (i <= n ? x : -x), spring + arch(x, w, rise)])
    }
    return pts
  }
  const arched = (f: Face, part: Part, s: number, w: number, sill: number, spring: number, rise: number, d = 0.06, n = hi(5, 3)) =>
    f.flat(part, opening(s, w, sill, spring, rise, n), d)
  /** A band of width b round an opening, standing d out, with its inner reveal. */
  function surround(f: Face, part: Part, s: number, w: number, sill: number, spring: number, rise: number, b: number, d: number, n = hi(5, 3)) {
    const i = opening(s, w, sill, spring, rise, n), o = opening(s, w + 2 * b, sill, spring, rise * (w + 2 * b) / w, n)
    for (let k = 1; k < i.length; k++) {
      const l = (k + 1) % i.length
      f.flat(part, [i[k], o[k], o[l], i[l]], d)
      if (d > 0.15) {
        const m: XY = [(i[k][0] + i[l][0]) / 2 - s, 0]
        const dir: V3 = k === i.length - 1 || Math.abs(m[0]) > 1e-6 ? [-Math.sign(m[0]) * f.t[0], -Math.sign(m[0]) * f.t[1], -0.2] : [0, 0, -1]
        poly(part, [f.P(...i[k], 0), f.P(...i[l], 0), f.P(...i[l], d), f.P(...i[k], d)], dir)
        poly(part, [f.P(...o[k], 0), f.P(...o[l], 0), f.P(...o[l], d), f.P(...o[k], d)], [-dir[0], -dir[1], 0.2])
      }
    }
    if (d > 0.15) poly(part, [f.P(...i[1], 0), f.P(...o[1], 0), f.P(...o[1], d), f.P(...i[1], d)], [0, 0, -1])
    if (d > 0.15) poly(part, [f.P(...i[i.length - 1], 0), f.P(...o[o.length - 1], 0), f.P(...o[o.length - 1], d), f.P(...i[i.length - 1], d)], [0, 0, -1])
  }

  type Kind = 'glass' | 'boards' | 'blind'
  /**
   * One of the tower's twin-light windows: the white plastered tracery head
   * with its dark foiled oculus, two lights either side of a brick shaft.
   */
  function twin(f: Face, s: number, sill: number, apex: number, kind: Kind) {
    const W = 2.1, rise = 2.1, spring = apex - rise, ls = spring - 0.55, lw = W / 2, lr = 0.62
    const fill = kind === 'blind' ? tile : dark
    if (kind === 'glass') {
      const m = sill + (ls - sill) * 0.55
      f.quad(dark, s - W / 2, s + W / 2, sill, m)
      f.quad(win, s - W / 2, s + W / 2, m, spring + 0.1)
    } else f.quad(fill, s - W / 2, s + W / 2, sill, spring + 0.1)
    // The head: from the two lights' arches up to the window's own.
    const n = hi(4, 2)
    const xs: number[] = []
    for (const c of [-lw / 2, lw / 2]) for (let k = 0; k <= 2 * n; k++) xs.push(c + (lw / 2) * (k / n - 1))
    const up = (x: number) => spring + arch(x, W, rise)
    const lo = (x: number) => ls + arch(Math.abs(x) - lw / 2, lw, lr)
    for (let k = 0; k < xs.length - 1; k++) {
      const [a, b] = [xs[k], xs[k + 1]]
      if (b - a < 1e-6) continue
      f.flat(white, [[s + a, lo(a)], [s + b, lo(b)], [s + b, up(b)], [s + a, up(a)]], 0.13)
    }
    f.disc(dark, s, spring + 0.62, 0.46, 0.19, hi(10, 6))
    f.block(brick, s - 0.17, s + 0.17, sill, ls, hi(0.2, 0.13), hi('tb', 'tblr'))
    if (detail) {
      f.ring(white, s, spring + 0.62, 0.1, 0.2, 0.25, 6)
      surround(f, dark, s, W, sill, spring, rise, 0.2, 0.12)
      f.block(dark, s - W / 2 - 0.2, s + W / 2 + 0.2, sill - 0.3, sill, 0.28)
    }
  }
  /** A row of white pointed (or small) frieze arches between s0 and s1. */
  function frieze(f: Face, s0: number, s1: number, h0: number, h1: number, n: number, part = white) {
    const p = (s1 - s0) / n
    for (let i = 0; i < n; i++) {
      const s = s0 + p * (i + 0.5), w = p * 0.62
      if (detail && h1 - h0 > 1) f.flat(dark, [[s - p * 0.46, h0 + 0.25], [s, h0 - 0.0], [s + p * 0.46, h0 + 0.25], [s + p * 0.46, h0 + (h1 - h0) * 0.5], [s, h1 + 0.2], [s - p * 0.46, h0 + (h1 - h0) * 0.5]], 0.06)
      f.flat(part, [[s - w / 2, h0 + 0.12], [s + w / 2, h0 + 0.12], [s + w / 2, h0 + (h1 - h0) * 0.42], [s + w * 0.31, h0 + (h1 - h0) * 0.7], [s, h1], [s - w * 0.31, h0 + (h1 - h0) * 0.7], [s - w / 2, h0 + (h1 - h0) * 0.42]], detail && h1 - h0 > 1 ? 0.13 : 0.06)
    }
  }
  /** A running line of black glazed arches from (s0, h0) to (s1, h1), each `drop` high. */
  function arcade(f: Face, s0: number, h0: number, s1: number, h1: number, n: number, drop: number) {
    const p = (s1 - s0) / n, b = hi(0.16, 0.22), m = hi(3, 1)
    for (let i = 0; i < n; i++) {
      const c = s0 + p * (i + 0.5), base = h0 + (h1 - h0) * ((i + 0.5) / n) - drop
      const pts: [number, number][] = []
      for (let k = 0; k <= 2 * m; k++) {
        const x = (Math.abs(p) / 2) * (k / m - 1)
        pts.push([c + x, base + (m === 1 ? (k === 1 ? drop : 0) : arch(x, Math.abs(p), drop))])
      }
      for (let k = 0; k < pts.length - 1; k++) {
        const [u, v] = [pts[k], pts[k + 1]]
        f.flat(dark, [[u[0], u[1] - b], [v[0], v[1] - b], [v[0], v[1] + b], [u[0], u[1] + b]], 0.06)
      }
    }
  }

  // ===== The tower's body ====================================================
  for (const S of STAGES) prism(brick, rect(S.w, S.e, -S.n, S.n), S.z0, S.z1)
  const facesOf = (S: { w: number; e: number; n: number }) => ({
    w: face([S.w, S.n], [S.w, -S.n]), s: face([S.w, -S.n], [S.e, -S.n]), e: face([S.e, -S.n], [S.e, S.n]), n: face([S.e, S.n], [S.w, S.n]),
  })
  const F = STAGES.map(facesOf)
  /** A moulded string course round the tower. */
  const string = (part: Part, S: { w: number; e: number; n: number }, z0: number, z1: number, d: number) =>
    prism(part, rect(S.w - d, S.e + d, -S.n - d, S.n + d), z0, z1, { top: true, bottom: true })
  string(white, STAGES[0], 38.5, 38.78, 0.2)
  string(white, STAGES[1], 50.9, 51.18, 0.2)
  string(white, STAGES[2], 64.45, 64.75, 0.2)
  if (detail) for (const [f, n] of [[F[0].w, 15], [F[0].s, 15], [F[0].n, 15], [F[0].e, 15]] as [Face, number][]) {
    // the black glazed pattern band under the lower string course
    for (let i = 0; i < n; i++) f.quad(dark, -f.L / 2 + f.L * (i + 0.14) / n, -f.L / 2 + f.L * (i + 0.86) / n, 37.75, 38.15)
  }
  // The frieze over the side halls' roofs and the trefoil frieze under the gables.
  for (const f of [F[0].w, F[0].s, F[0].n]) {
    frieze(f, -f.L / 2 + 0.3, f.L / 2 - 0.3, 25.6, 27.1, hi(13, 8))
    f.block(white, -f.L / 2, f.L / 2, 27.35, 27.6, 0.14)
  }
  for (const f of Object.values(F[2])) frieze(f, -f.L / 2 + 1, f.L / 2 - 1, 63.35, 64.2, hi(13, 8))

  // The windows: two per face and stage; which are glazed, boarded or bricked up follows the photos.
  const KINDS: Record<'w' | 's' | 'e' | 'n', [Kind, Kind][]> = {
    w: [['blind', 'boards'], ['boards', 'blind']],
    s: [['boards', 'blind'], ['blind', 'boards']],
    n: [['blind', 'boards'], ['boards', 'blind']],
    e: [['boards', 'boards'], ['boards', 'boards']],
  }
  for (const k of ['w', 's', 'e', 'n'] as const) for (const i of [0, 1]) {
    const s = i ? 2.2 : -2.2
    if (k !== 'e') twin(F[0][k], s, 28.1, 37.1, KINDS[k][0][i])
    twin(F[1][k], s, 39.8, 49.6, KINDS[k][1][i])
    twin(F[2][k], s, 51.9, 62.6, 'glass')
  }

  // White corner blocks, long and short in turn; none at the east corners of the lowest stage.
  STAGES.forEach((S, i) => {
    const f = F[i], z0 = i ? S.z0 + 0.7 : 28.0, z1 = [37.6, 50.5, 63.2][i], n = hi(i === 2 ? 14 : 12, i === 2 ? 10 : 8)
    const corners: [Face, Face][] = i ? [[f.w, f.s], [f.s, f.e], [f.e, f.n], [f.n, f.w]] : [[f.w, f.s], [f.n, f.w]]
    for (const [a, b] of corners) for (let k = 0; k < n; k++) {
      const p = (z1 - z0) / n, h0 = z0 + p * k, h1 = h0 + p * 0.45, d = 0.07
      const la = k % 2 ? 1.25 : 0.75, lb = k % 2 ? 0.75 : 1.25
      a.block(white, a.L / 2 - la, a.L / 2 + d, h0, h1, d, 'r')
      b.block(white, -b.L / 2 - d, -b.L / 2 + lb, h0, h1, d, 'l')
    }
  })

  // ===== The crown: four brick gables and the crossed copper roof ============
  const T = STAGES[2], hx = (T.e - T.w) / 2, hy = T.n
  for (const f of Object.values(F[2])) f.flat(brick, [[-f.L / 2, EAVE], [f.L / 2, EAVE], [0, RIDGE]], 0)
  {
    const k = 1.04, up = 0.12, th = 0.28, zc = RIDGE - (RIDGE - EAVE) * k
    for (const [dz, sg] of [[up, 1], [up - th, -1]] as [number, number][]) for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
      const C: V3 = [CX, 0, RIDGE + dz], K: V3 = [CX + sx * hx * k, sy * hy * k, zc + dz]
      poly(copper, [C, [CX + sx * hx * k, 0, RIDGE + dz], K], [0, sy * sg, sg])
      poly(copper, [C, [CX, sy * hy * k, RIDGE + dz], K], [sx * sg, 0, sg])
    }
    // The verges' edges.
    for (const s1 of [-1, 1]) for (const s2 of [-1, 1]) {
      const K = (dz: number): V3 => [CX + s1 * hx * k, s2 * hy * k, zc + dz]
      const X = (dz: number): V3 => [CX + s1 * hx * k, 0, RIDGE + dz], Y = (dz: number): V3 => [CX, s2 * hy * k, RIDGE + dz]
      poly(copper, [K(up - th), X(up - th), X(up), K(up)], [s1, 0, 0])
      poly(copper, [K(up - th), Y(up - th), Y(up), K(up)], [0, s2, 0])
    }
    // Finials: a pole and a ball on each gable.
    for (const [x, y] of [[CX - hx, 0], [CX + hx, 0], [CX, -hy], [CX, hy]] as XY[]) {
      const n = hi(6, 4), r = 0.11
      prism(white, Array.from({ length: n }, (_, i): XY => [x + r * Math.cos(2 * Math.PI * i / n), y + r * Math.sin(2 * Math.PI * i / n)]), RIDGE - 0.2, RIDGE + 1.4, { top: false, bottom: false })
      const m = hi(8, 6), R = 0.42, zb = RIDGE + 1.6
      const rg = (a: number) => Array.from({ length: m }, (_, i): V3 => [x + R * Math.cos(a) * Math.cos(2 * Math.PI * i / m), y + R * Math.cos(a) * Math.sin(2 * Math.PI * i / m), zb + R * Math.sin(a)])
      const rows = hi([-1, -0.35, 0.35, 1], [-0.7, 0.7]).map(rg)
      copper.loft(rows); copper.cap(rows[0], false); copper.cap(rows[rows.length - 1], true)
    }
    // The gutter spouts at the corners.
    if (detail) for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
      const x = CX + sx * (hx - 0.1), y = sy * (hy + 0.1)
      prism(copper, sy > 0 ? rect(x - 0.17, x + 0.17, y, y + 1.2) : rect(x - 0.17, x + 0.17, y - 1.2, y), 64.8, 65.15, { top: true, bottom: true })
    }
  }

  // The gables' black glazed ornament, the clocks and the dials.
  const halfAt = (h: number, L: number) => (L / 2) * (RIDGE - h) / (RIDGE - EAVE)
  const CLOCK_S = 2.45, CLOCK_Z = 69.15
  for (const key of ['w', 's', 'e', 'n'] as const) {
    const f = F[2][key], d = 0.22
    f.block(dark, -CLOCK_S, CLOCK_S, CLOCK_Z - CLOCK_S, CLOCK_Z + CLOCK_S, d)
    f.ring(white, 0, CLOCK_Z, 1.42, 1.56, d + 0.06, hi(20, 12))
    for (let i = 0; i < 12; i++) {
      const a = Math.PI * i / 6, u = [Math.sin(a), Math.cos(a)]
      f.bar(white, [u[0] * 1.72, CLOCK_Z + u[1] * 1.72], [u[0] * 2.22, CLOCK_Z + u[1] * 2.22], i % 3 ? 0.2 : 0.34, d + 0.06)
    }
    f.bar(white, [-0.5, CLOCK_Z + 0.55], [1.35, CLOCK_Z - 1.0], 0.17, d + 0.13)
    f.bar(white, [0.35, CLOCK_Z - 0.15], [-0.95, CLOCK_Z + 0.5], 0.24, d + 0.2)
    if (detail) f.disc(white, 0, CLOCK_Z, 0.42, d + 0.27, 10)
    // The pattern band at the gable's foot.
    if (detail) for (let i = 0; i < 22; i++) f.quad(dark, -6.6 + 0.6 * i + 0.1, -6.6 + 0.6 * i + 0.5, 65.45, 65.85)
    if (key !== 'e') {
      // A great tracery circle over the clock with four wheels in it, one more above.
      const c = 73.9
      f.ring(dark, 0, c, hi(1.72, 1.5), 1.95, 0.06, hi(20, 12))
      for (const [s, h] of [[-0.85, 0.75], [0.85, 0.75], [-0.85, -0.75], [0.85, -0.75]]) {
        if (detail) { f.ring(dark, s, c + h, 0.38, 0.62, 0.06, 10); f.disc(dark, s, c + h, 0.2, 0.06, 6) }
        else f.disc(dark, s, c + h, 0.55, 0.06, 6)
      }
      if (detail) f.ring(dark, 0, 76.75, 0.22, 0.62, 0.06, 10)
      else f.disc(dark, 0, 76.75, 0.5, 0.06, 6)
    } else if (detail) {
      f.ring(dark, 0, 77.1, 0.18, 0.42, 0.06, 8)
    }
    // Beside the clock: wheels (west, north, east) and a lattice of glazed bars.
    if (detail) {
      const wheels = key === 's' ? [] : key === 'e'
        ? [[3.2, 67.4], [4.6, 67.4], [3.2, 69.4], [4.5, 69.4], [3.0, 71.4]]
        : [[3.3, 70.2], [3.0, 72.0], [4.9, 67.2]]
      for (const sg of [-1, 1]) {
        for (const [s, h] of wheels) f.ring(dark, sg * s, h, 0.24, 0.52, 0.06, 8)
        const step = key === 's' ? 0.75 : 1.5, lim = (h: number) => halfAt(h, f.L) - 0.5
        // Bars of both slopes over the triangle right of the clock, cut to it and kept off the wheels.
        for (const up of [1, -1]) for (let q = -12; q <= 30; q++) {
          const c0 = 60 + q * step // h = c0 + up * s (s measured outward)
          const N = 64, pts: ([number, number] | null)[] = []
          for (let i = 0; i <= N; i++) {
            const s = 2.65 + (7.6 - 2.65) * i / N, h = c0 + up * 1.15 * s
            const ok = h > 66.1 && h < 74 && s < lim(h) && wheels.every(([a, b]) => Math.hypot(a - s, b - h) > 0.6)
            pts.push(ok ? [sg * s, h] : null)
          }
          let a: [number, number] | null = null, b: [number, number] | null = null
          for (const p of [...pts, null]) {
            if (p) { a ??= p; b = p }
            else { if (a && b && Math.hypot(b[0] - a[0], b[1] - a[1]) > 0.35) f.bar(dark, sg > 0 ? a : b, sg > 0 ? b : a, 0.13, 0.06); a = b = null }
          }
        }
      }
    }
  }

  // The bell canopy on the east gable: a half octagon under a copper roof, the bells hanging inside.
  {
    const x0 = T.e, half = 2.8, dep = 2.5, c = 1.25, B = 72.3, E = 74.6
    const ringAt = (k: number): XY[] => [[x0, -half * k], [x0 + dep * 0.35 * k, -half * k], [x0 + dep * k, -c * k], [x0 + dep * k, c * k], [x0 + dep * 0.35 * k, half * k], [x0, half * k]]
    if (detail) {
      const R = ringAt(0.92)
      prism(dark, R, B, B + 0.35, { top: true, bottom: true })
      F[2].e.quad(dark, -2.45, 2.45, B + 0.35, E - 0.05, 0.06)
      for (const [x, y] of R.slice(1, 5)) prism(dark, rect(x - 0.28, x - 0.04, y - 0.12, y + 0.12), B + 0.3, E, { top: false, bottom: false })
      for (let i = 0; i < 5; i++) {
        // the lower rail of the timber frame
        const a = R[i], b = R[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n: XY = [-(b[1] - a[1]) / l * 0.16, (b[0] - a[0]) / l * 0.16]
        prism(dark, [a, b, [b[0] + n[0], b[1] + n[1]], [a[0] + n[0], a[1] + n[1]]], E - 0.45, E - 0.02, { top: true, bottom: true })
      }
      for (const [y, r, x] of [[0, 0.72, 1.35], [-1.55, 0.45, 0.8], [1.55, 0.45, 0.8]]) {
        const rg = (k: number, z: number) => Array.from({ length: 8 }, (_, i): V3 => [x0 + x + r * k * Math.cos(Math.PI * i / 4), y + r * k * Math.sin(Math.PI * i / 4), z])
        const top = E - 0.1, h = r * 1.7, rows = [rg(1, top - h), rg(0.72, top - h * 0.7), rg(0.55, top - h * 0.2), rg(0.2, top)]
        copper.loft(rows); copper.cap(rows[0], false)
      }
    } else prism(dark, ringAt(0.92), B, E, { top: false, bottom: true })
    const R = ringAt(1.04), A: V3 = [x0, 0, 76.7]
    for (let i = 0; i < 5; i++) {
      const [a, b] = [R[i], R[i + 1]]
      poly(copper, [[a[0], a[1], E], [b[0], b[1], E], A], [b[1] - a[1], a[0] - b[0], 1])
    }
    poly(copper, R.map(([x, y]): V3 => [x, y, E]), [0, 0, -1])
    if (detail) prism(white, rect(x0 + 0.1, x0 + 0.26, -0.08, 0.08), 76.4, 77.4, { top: true, bottom: true })
  }

  // ===== The side halls ======================================================
  for (const sg of [-1, 1]) {
    const Y = (y: number) => sg * y
    const gable = (x: number, out: number) => poly(brick, [[x, Y(8.2), 0], [x, Y(HALL_Y), 0], [x, Y(HALL_Y), ROOF_OUT], [x, Y(8.2), ROOF_IN]], [out, 0, 0])
    gable(HALL_E, 1)
    // The west gable stands up over the roof as a tile-coped parapet.
    const PW = HALL_W + 0.55, rise = 0.45
    poly(brick, [[HALL_W, Y(8.2), 0], [HALL_W, Y(HALL_Y), 0], [HALL_W, Y(HALL_Y), ROOF_OUT + rise], [HALL_W, Y(8.2), ROOF_IN + rise]], [-1, 0, 0])
    poly(brick, [[PW, Y(8.2), ROOF_IN - 0.2], [PW, Y(HALL_Y), ROOF_OUT - 0.2], [PW, Y(HALL_Y), ROOF_OUT + rise], [PW, Y(8.2), ROOF_IN + rise]], [1, 0, 0])
    poly(tile, [[HALL_W, Y(8.2), ROOF_IN + rise], [HALL_W, Y(HALL_Y), ROOF_OUT + rise], [PW, Y(HALL_Y), ROOF_OUT + rise], [PW, Y(8.2), ROOF_IN + rise]], [0, sg, 1])
    const side: [XY, XY] = sg < 0 ? [[HALL_W, -HALL_Y], [HALL_E, -HALL_Y]] : [[HALL_E, HALL_Y], [HALL_W, HALL_Y]]
    poly(brick, [[HALL_W, Y(HALL_Y), 0], [HALL_E, Y(HALL_Y), 0], [HALL_E, Y(HALL_Y), ROOF_OUT], [HALL_W, Y(HALL_Y), ROOF_OUT]], [0, sg, 0])
    poly(brick, [[HALL_W, Y(HALL_Y), ROOF_OUT - 0.01], [PW, Y(HALL_Y), ROOF_OUT - 0.01], [PW, Y(HALL_Y), ROOF_OUT + rise], [HALL_W, Y(HALL_Y), ROOF_OUT + rise]], [0, sg, 0])
    // The roof slab.
    const y1 = HALL_Y + 0.45, xe = HALL_E + 0.3, t = 0.14, u = -0.2
    const q = (x: number, y: number, dz: number): V3 => [x, Y(y), roofZ(y) + dz]
    poly(tile, [q(PW, 8.2, t), q(xe, 8.2, t), q(xe, y1, t), q(PW, y1, t)], [0, sg, 1])
    poly(dark, [q(PW, 8.2, u), q(xe, 8.2, u), q(xe, y1, u), q(PW, y1, u)], [0, -sg, -1])
    poly(dark, [q(PW, y1, u), q(xe, y1, u), q(xe, y1, t), q(PW, y1, t)], [0, sg, 0])
    poly(tile, [q(xe, 8.2, u), q(xe, y1, u), q(xe, y1, t), q(xe, 8.2, t)], [1, 0, 0])
    poly(dark, [q(PW, y1, u), q(PW, HALL_Y, u), q(PW, HALL_Y, t), q(PW, y1, t)], [-1, 0, 0])

    const f = face(...side), X = (x: number) => (sg < 0 ? 1 : -1) * (x - (HALL_W + HALL_E) / 2) // x on this wall
    // Two tall windows between the buttresses: bricked up on the south, glazed on the north.
    for (const x of [-4.25, 1.85]) {
      const w = sg < 0 ? 2.9 : 2.3, spring = 13.0, rise = sg < 0 ? 2.7 : 2.5, sill = 5.6
      arched(f, sg < 0 ? tile : win, X(x), w, sill, spring, rise)
      surround(f, detail ? dark : brick, X(x), w, sill, spring, rise, hi(0.22, 0.3), hi(0.12, 0.2))
      f.block(dark, X(x) - w / 2 - 0.3, X(x) + w / 2 + 0.3, sill - 0.3, sill, 0.25)
      if (sg > 0) {
        f.block(brick, X(x) - 0.14, X(x) + 0.14, sill, spring + 0.2, 0.16, 'tb')
        if (detail) for (const k of [-1, 1]) f.bar(brick, [X(x), spring + 0.2], [X(x) + k * 0.62, spring + 1.45], 0.2, 0.14)
      } else {
        // the blind medallions under the south windows
        f.disc(tile, X(x), 3.3, 1.05, 0.06, hi(16, 10))
        f.ring(dark, X(x), 3.3, 1.05, 1.28, 0.12, hi(16, 10))
      }
    }
    // Stepped buttresses with tiled weatherings.
    const buttress = (g: Face, s: number, w: number, deps: number[], tops: number[]) => {
      let z = 0
      deps.forEach((d, i) => {
        const next = deps[i + 1] ?? 0, top = tops[i], cap = top + (d - next) * 1.0
        g.block(brick, s - w / 2, s + w / 2, z, top, d, 'tb')
        poly(dark, [g.P(s - w / 2, top, d), g.P(s + w / 2, top, d), g.P(s + w / 2, cap, next), g.P(s - w / 2, cap, next)], [g.N[0], g.N[1], 1])
        for (const k of [-1, 1]) poly(brick, [g.P(s + k * w / 2, top, next), g.P(s + k * w / 2, top, d), g.P(s + k * w / 2, cap, next)], [k * g.t[0], k * g.t[1], 0])
        z = top
      })
    }
    buttress(f, X(-0.95), 1.25, [1.75, 1.35, 1.0], [5.2, 10.4, 14.9])
    buttress(f, X(-7.3), 1.5, [1.75, 1.35, 1.0], [5.2, 10.4, 14.4])
    const wf = face([HALL_W, HALL_Y], [HALL_W, -HALL_Y]) // the whole west front
    buttress(wf, -sg * 17.3, 1.6, [1.8, 1.4, 1.0], [5.2, 10.4, 14.4])
    // The polygonal stair turret by the east bay.
    const TUR: XY = [4.95, HALL_Y], n = 8, r = 1.35
    const tr = Array.from({ length: n }, (_, i): XY => [TUR[0] + r * Math.cos(Math.PI / 8 + Math.PI * i / 4), Y(TUR[1] + 0.05) + r * Math.sin(Math.PI / 8 + Math.PI * i / 4)])
    prism(brick, tr, 0, 15.6, { top: false, bottom: false })
    for (let i = 0; i < n; i++) poly(dark, [[...tr[i], 15.6], [...tr[(i + 1) % n], 15.6], [TUR[0], Y(TUR[1]), 16.5]], [Math.cos(Math.PI * (i + 1) / 4), Math.sin(Math.PI * (i + 1) / 4), 1])
    const tf = sg < 0 ? face(tr[5], tr[6]) : face(tr[1], tr[2])
    for (const h of [6.2, 10.2, 13.4]) tf.quad(dark, -0.16, 0.16, h, h + 1.3)

    // ---- East: the hall's nave-side arch, closed with grey panels, and the broken outer walls.
    const ef = face([HALL_E, -HALL_Y], [HALL_E, HALL_Y]) // s = y
    arched(ef, copper, sg * 11.75, 5.5, 0, 9.4, 5.2, 0.06, hi(7, 4))
    if (detail) {
      for (const s of [10.4, 11.75]) ef.bar(dark, [sg * s, 0.1], [sg * s, s < 11 ? 12.4 : 14.2], 0.09, 0.13)
      for (const h of [1.7, 3.4, 5.1, 6.8, 8.5, 10.2]) ef.quad(dark, Math.min(sg * 9.2, sg * 13.1), Math.max(sg * 9.2, sg * 13.1), h, h + 0.09, 0.2)
    }
    surround(ef, brick, sg * 11.75, 5.5, 0, 9.4, 5.2, 0.55, 0.3, hi(7, 4))
    ef.quad(dark, sg * 10.6 - 0.32, sg * 10.6 + 0.32, 17.1, 19.0)
    ef.quad(dark, sg * 11.3 - 0.22, sg * 11.3 + 0.22, 21.1, 21.7)
    const mk = (a: number, b: number, x1: number, top: number) => prism(brick, sg < 0 ? rect(HALL_E - 0.1, x1, -b, -a) : rect(HALL_E - 0.1, x1, a, b), 0, (p) => top - 0.35 * (p[0] - HALL_E), { top: true, bottom: false }, dark)
    mk(13.1, 14.2, 10.25, 16.5)
    mk(14.2, 18.35, 9.25, 16.2)

    // ---- West: portal, bricked-up window, the black glazed arch friezes on the gable.
    const c = -sg * 12.5
    for (const [k, w, sp, ri] of hi([[0, 4.3, 2.4, 3.1], [1, 3.4, 2.4, 2.5]], [[0, 3.9, 2.4, 2.8]])) {
      surround(wf, brick, c, w - 0.5, 0, sp, ri * (w - 0.5) / w, 0.25, k ? 0.2 : 0.35)
    }
    arched(wf, dark, c, hi(2.9, 3.4), 0, 2.4, hi(2.2, 2.45))
    surround(wf, dark, c, 3.2, 6.0, 10.6, 2.8, hi(0.2, 0.3), hi(0.12, 0.2))
    if (detail) wf.block(dark, c - 1.8, c + 1.8, 5.75, 6.0, 0.22)
    const at = (y: number, h: number): [number, number] => [-sg * y, h]
    arcade(wf, ...at(8.6, 15.9), ...at(16.4, 15.9), hi(8, 5), 1.0)
    const K = hi(9, 6)
    arcade(wf, ...at(8.5, roofZ(8.5) - 0.2), ...at(17.2, roofZ(17.2) - 0.2), K, 1.1)
  }

  // ===== The west front's middle =============================================
  {
    const f = F[0].w
    frieze(f, -7.8, 7.8, 14.7, 16.0, hi(13, 8))
    f.block(white, -8.1, 8.1, 16.2, 16.45, 0.16)
    arched(f, dark, 0, 2.2, 17.3, 20.0, 1.25)
    surround(f, brick, 0, 2.2, 17.3, 20.0, 1.25, 0.4, 0.25)
    surround(f, dark, 0, 2.6, 6.6, 10.9, 2.2, hi(0.2, 0.3), hi(0.12, 0.2))
    arched(f, win, 0, 2.2, 0, 2.3, 1.7)
    surround(f, brick, 0, 2.2, 0, 2.3, 1.7, 0.4, 0.25)
    // the few white blocks at the tower's old corners
    if (detail) for (const sg of [-1, 1]) for (const [h, w, o] of [[24.4, 1.3, 0.1], [22.0, 1.3, 0.1], [19.2, 1.6, 0.1]]) f.quad(white, sg * 8.2 - (sg > 0 ? w + o : -o), sg * 8.2 - (sg > 0 ? o : -(w + o)), h, h + 0.4)
  }

  // ===== The east front: traces of the nave ==================================
  {
    const f = F[0].e // s = y
    // The nave's wall piers either side, up to the springing of its roof.
    for (const sg of [-1, 1]) {
      f.block(tile, sg * 5.85 - 0.8, sg * 5.85 + 0.8, 0, 32.4, 0.85, 'b')
      if (detail) {
        f.block(brick, sg * 5.85 - 1.05, sg * 5.85 + 1.05, 12.6, 13.2, 1.1)
        f.block(brick, sg * 8.05 - 0.55, sg * 8.05 + 0.45, 22.6, 27.0, 0.45)
      }
    }
    f.block(brick, -5.05, 5.05, 32.0, 32.35, 0.5, 'lr')
    // The great blind arch: whitewashed below, the red infill above.
    const W = 9.0, spring = 25.4, rise = 5.5, base = 15.7, m = 23.6
    f.quad(white, -W / 2, W / 2, base, m)
    arched(f, tile, 0, W, m, spring, rise, 0.06, hi(8, 5))
    surround(f, brick, 0, W, base, spring, rise, 0.5, 0.4, hi(8, 5))
    f.block(brick, -5.05, 5.05, 15.2, 15.7, 0.5, 'lr')
    // The arch to the nave, closed with grey panels under two beams.
    arched(f, copper, 0, 6.6, 0, 9.6, 5.1, 0.06, hi(7, 4))
    if (detail) {
      for (const s of [-1.65, 0, 1.65]) f.bar(dark, [s, 0.1], [s, 13.9 - Math.abs(s) * 1.1], 0.09, 0.13)
      for (const h of [1.7, 3.4, 5.1, 6.8, 10.6]) { const w = h < 9.6 ? 3.25 : 3.0; f.quad(dark, -w, w, h, h + 0.09, 0.2) }
    }
    surround(f, brick, 0, 6.6, 0, 9.6, 5.1, 0.7, 0.35, hi(7, 4))
    f.block(tile, -3.3, 3.3, 8.6, 8.95, 0.3)
    if (detail) f.block(tile, -2.0, 2.0, 12.4, 12.65, 0.3)
    // The scar of the nave's roof: a brick gable rising between the windows.
    const d = 0.42, scars: [number, number][][] = [[[-6.2, 32.35], [6.2, 32.35], [2.7, 38.3], [-2.7, 38.3]], [[-0.95, 38.3], [0.95, 38.3], [0.7, 39.9], [-0.35, 41.8], [-0.7, 41.0]]]
    for (const g of scars) {
      f.flat(tile, g, d)
      for (let i = 1; i < g.length; i++) {
        const a = g[i], b = g[(i + 1) % g.length]
        poly(brick, [f.P(...a, -0.2), f.P(...b, -0.2), f.P(...b, d), f.P(...a, d)], [f.t[0] * (a[0] + b[0]), f.t[1] * (a[0] + b[0]), 1])
      }
    }
    if (detail) f.quad(dark, 1.1, 1.75, 33.4, 35.0, d + 0.06)
  }

  const flood = (p: V3, n: V3) => {
    const side = n[2] > 0.7 ? 0.15 : 1
    const h = p[2] < 24 ? 0.35 : p[2] < 52 ? 0.75 : p[2] < 66 ? 0.85 : 0.7
    return side * h
  }
  const parts: { part: Part; material: MaterialSpec }[] = [
    { part: brick, material: { ...finish('marien-brick', 0x996f5d), floodlight: flood } },
    { part: tile, material: { ...finish('marien-tile', 0xbd765d), floodlight: flood } },
    { part: copper, material: { ...finish('marien-copper', 0x8ca6a0), floodlight: (p, n) => 0.6 * flood(p, n) } },
    { part: white, material: { ...finish('marien-plaster', 0xe9dfd0), floodlight: flood } },
    { part: dark, material: finish('marien-glazed', 0x55575a) },
    { part: win, material: PALETTE.window },
  ]
  return parts
}

if (import.meta.main) {
  for (const detail of [false, true]) {
    const name = `wismar-marienkirchturm${detail ? '.detail' : ''}`
    const parts = build(detail)
    await Bun.write(new URL(`../models/${name}.glb`, import.meta.url).pathname, writeGlb('wismar-marienkirchturm', parts))
    console.log(`${name}: ${parts.reduce((n, p) => n + p.part.triangles, 0)} triangles`)
  }
}
