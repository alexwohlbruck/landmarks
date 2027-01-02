/**
 * Madison Avenue Bridge (1910; Alfred P. Boller, engineer) - procedural, CC0-1.0,
 * no textures. Low and detail models.
 * bun generators/nyc-madison-avenue-bridge.ts
 *
 * The whole of its OSM outline as one placement: the swing span over the Harlem
 * River, its pivot pier and the long fender it swings over, the two rest piers, and
 * the first 13 m of deck beyond each, where the outline ends in the air and the map
 * goes on. Closed to the river, as it nearly always is. The helpers at the top are
 * shared with nyc-145th-street-bridge.ts and nyc-macombs-dam-bridge.ts, so merge
 * this one first; it uses nyc-roosevelt-island-bridge.ts in its turn.
 *
 * What makes it itself, beside its two neighbours: three trusses, not two, with a
 * roadway either side of the middle one; a top chord that sags from the middle to
 * the ends; portals with a latticed bow over each roadway and a lettered pediment
 * with a lantern between them (its letters too small to draw); at each rest pier one
 * slim stone tower and, across the road, one broad sheeted cabin, the two swapped
 * over from bank to bank; silvery grey paint.
 *
 * Frame: x across (+x south), y along it towards the Bronx, z up, metres; origin
 * over the pivot, midway between the end panel points, on the water. Bearing 92.31,
 * the line of the three top chords in the lidar (within 0.05 degree of each other),
 * in the map's own mercator frame (src/roadways.ts, planFrame).
 *
 * Heights: z = NAVD88 + 1.55 (`nav`), the river as the map lays it. The map owns the
 * roads, the model the footways' surfaces. Roadway built to (NAVD88, lidar): `road`,
 * 9.78 at midspan, 9.77 at the rest piers, 9.66 at the outline's Bronx end, 9.76 at
 * its Manhattan end.
 *
 * Measured (USGS 3DEP lidar, NY_NewYorkCity, flown March-April 2014): the top chord
 * at every panel point, the same on all three trusses within 0.15 m; the trusses'
 * places, -9.25, 0 and 9.2; portals' bows, 17.5 at the crown; lower struts, 15; the
 * cabin's platform, 15.5, and ridge, 19.1; deck edges, kerbs; the towers' and
 * cabins' plans, eaves and tips; the plant cabinet; the gates' platforms.
 * From the aerial (USGS NAIP): the fender's plan, its cribs and middle walk.
 * Published (https://en.wikipedia.org/wiki/Madison_Avenue_Bridge): opened 1910, main
 * span 300 ft. Scaled from photos: members, girders' depths, the drum, the arched
 * approach girders, windows, the pediment. Estimated: what is under the deck.
 *
 * OSM: outline way/576006514; piers way/1016692329 to 1016692333.
 *
 * Night: no open photo shows it lit. Its lanterns are lit; nothing is floodlit.
 *
 * Left out: lettering, the road sign on the portal, signs on the fender, lattice of
 * the posts (drawn solid), the red rack under the drum. Doubts: the fender's walls
 * are 3.9 m over the map's water, which lies about a metre under the river's level in
 * photos; the undersides of the approaches, seen only from the river.
 *
 * Photos (https://commons.wikimedia.org/wiki/File:<title>), all evidence, seen from the title's own page:
 * - "Madison Avenue Bridge NY1.jpg", Acroterion, CC BY-SA 4.0: the south flank;
 * - "Madison Avenue Bridge 20060916-jag9889.jpg", Jag9889, CC BY-SA 4.0: from the south-
 *   west;
 * - "Madison Av Bridge fr NW cloudy jeh.jpg", Jim.henderson, CC0: from the north-west: a
 *   tower and a cabin;
 * - "Madison Avenue Bridge.jpg", Beyond My Ken, CC BY-SA 4.0: the south flank;
 * - "Madison Avenue Bridge View from West.jpg", Ronavni, CC BY-SA 4.0: the portals from
 *   the road;
 * - "Madisonavbr5bbtjeh.JPG", Jim.henderson, Public domain: the portal close up;
 * - "NYC Madison Avenue Bridge.jpg", Arnoldius, CC BY-SA 3.0: from the river.
 * No look-only source was used.
 */
import { Part, type V3 } from './mesh'
import { finish, FLOODLIGHT, type Swatch } from './palette'
import { beam } from './nyc-manhattan-bridge'
import { bead, piecewise, stations, strip } from './bridge-kit'
import { block, poly, solid } from './nyc-triborough-bridge'
import { member, save, type Kit } from './nyc-roosevelt-island-bridge'

export type P2 = [number, number]
export const UP: V3 = [0, 0, 1], DOWN: V3 = [0, 0, -1]

/** Lit lanterns, glass by day. */
export const LANTERN: Swatch = { ...FLOODLIGHT, name: 'neon-lantern' }

// ---- Shared with nyc-145th-street-bridge and nyc-macombs-dam-bridge ------------------------------------------

/** The road's middle line: a place `s` metres along it, `o` to the right and `dz` over the road's crown. */
export type Way = { q: (s: number, o: number, dz: number) => V3; n: (s: number) => V3; road: (s: number) => number }

/** A way along the y axis. */
export const straightWay = (road: (y: number) => number): Way => ({ q: (y, o, dz) => [o, y, road(y) + dz], n: () => [1, 0, 0], road })

type Off = number | ((s: number) => number)
const off = (o: Off, s: number) => (typeof o === 'number' ? o : o(s))

/** A strip along the way between two lines, each an offset and a height over the road; `hint` is which way it faces, [right, up]. */
export function rib(p: Part, w: Way, ss: number[], a: [Off, Off], b: [Off, Off], hint: P2) {
  for (let i = 0; i + 1 < ss.length; i++) {
    const [s, t] = [ss[i], ss[i + 1]], n = w.n((s + t) / 2)
    poly(p, [w.q(s, off(a[0], s), off(a[1], s)), w.q(t, off(a[0], t), off(a[1], t)), w.q(t, off(b[0], t), off(b[1], t)), w.q(s, off(b[0], s), off(b[1], s))], [n[0] * hint[0], n[1] * hint[0], hint[1]])
  }
}

/** A railing: rails on posts, and in the detail model a screen's posts bending in over the footway where `screen` is its height. */
export function rail(k: Kit, p: Part, w: Way, s0: number, s1: number, o: Off, { base = 0, h = 1.1, post = 2.4, screen = 0, step = k.detail ? 9 : 20 } = {}) {
  const ss = stations(s0, s1, step), up = (d: number): Off => base + d
  if (!k.detail) {
    rib(p, w, ss, [o, up(h - 0.65)], [o, up(h)], [Math.sign(off(o, s0)), 0])
    for (const s of stations(s0, s1, 7)) strip(p, w.q(s, off(o, s), base), w.q(s, off(o, s), base + (screen || h)), 0.24, w.n(s))
    return
  }
  for (const z of [0.4, 0.75, h]) rib(p, w, ss, [o, up(z - 0.13)], [o, up(z)], [Math.sign(off(o, s0)), 0])
  for (const s of stations(s0, s1, post)) {
    const x = off(o, s), e = Math.sign(x)
    if (!screen) { strip(p, w.q(s, x, base - 0.2), w.q(s, x, base + h), 0.15, w.n(s)); continue }
    strip(p, w.q(s, x, base - 0.2), w.q(s, x, base + screen * 0.7), 0.14, w.n(s))
    strip(p, w.q(s, x, base + screen * 0.7), w.q(s, x - e * 0.45, base + screen), 0.14, [w.n(s)[0], w.n(s)[1], e * 0.6])
  }
  if (screen) rib(p, w, ss, [(s) => off(o, s) - Math.sign(off(o, s)) * 0.45, up(screen)], [(s) => off(o, s) - Math.sign(off(o, s)) * 0.33, up(screen - 0.12)], [1, 1])
}

/** A footway between two offsets, its surface `rise` over the road's crown, with the slab's edge outside. */
export function footway(k: Kit, w: Way, ss: number[], inner: Off, outer: Off, rise: number, edge: Part, depth = 0.5) {
  const e = Math.sign(off(outer, ss[0]))
  rib(k.walk, w, ss, [inner, rise], [outer, rise], [0, 1])
  rib(k.shade, w, ss, [inner, rise - 0.3], [outer, rise - 0.3], [0, -1])
  rib(edge, w, ss, [outer, rise + 0.12], [outer, rise - depth], [e, 0])
  rib(edge, w, ss, [(s) => off(outer, s) - e * 0.25, rise + 0.12], [outer, rise + 0.12], [0, 1])
  rib(edge, w, ss, [inner, rise], [inner, rise - 0.6], [-e, 0])
}

/** The roadway's slab, half hidden by the map's road, with longitudinal girders under it. */
export function floor(k: Kit, w: Way, ss: number[], o0: Off, o1: Off, girders: Off[] = [], depth: Off = 1.6, top = -0.45) {
  rib(k.shade, w, ss, [o0, top], [o1, top], [0, 1])
  rib(k.shade, w, ss, [o0, top - 0.4], [o1, top - 0.4], [0, -1])
  for (const g of girders) rib(k.shade, w, ss, [g, top - 0.4], [g, (s) => -off(depth, s)], [1, 0])
}

/** Cross-beams under the floor at each of `at`. */
export function crossBeams(p: Part, w: Way, at: number[], o0: Off, o1: Off, top: number, bot: number, width = 0.4) {
  for (const s of at) {
    const [a, b] = [off(o0, s), off(o1, s)], h = width / 2
    for (const e of [-1, 1]) poly(p, [w.q(s + e * h, a, top), w.q(s + e * h, b, top), w.q(s + e * h, b, bot), w.q(s + e * h, a, bot)], [-w.n(s)[1] * e, w.n(s)[0] * e, 0])
    poly(p, [w.q(s - h, a, bot), w.q(s - h, b, bot), w.q(s + h, b, bot), w.q(s + h, a, bot)], DOWN)
  }
}

/** Where a swing span's trusses stand and how they are framed. Half the span is given, from the middle out. */
export type Swing = {
  xs: number[]                        // the planes of the trusses
  nodes: P2[]                         // panel points of the top chord: y, height of the chord's top
  foot: number                        // y of the end posts' feet
  low: number                         // height of the bottom chord's middle
  chord?: number; web?: number; end?: number
}

/** One line of a swing span's top chord, with its posts, its diagonals falling outward and its inclined end posts. */
export function swingTruss(k: Kit, t: Swing, x: number, skip: (i: number) => boolean = () => false) {
  const c = t.chord ?? 0.62, wb = t.web ?? 0.44, e = t.end ?? 0.75, side: V3 = [1, 0, 0]
  const top = (i: number, s: number): V3 => [x, s * t.nodes[i][0], t.nodes[i][1] - c / 2], bot = (y: number): V3 => [x, y, t.low]
  const last = t.nodes.length - 1
  beam(k.steel, top(0, -1), top(0, 1), c, c, side)
  for (const s of [-1, 1]) {
    for (let i = 0; i < last; i++) {
      beam(k.steel, top(i, s), top(i + 1, s), c, c, side)
      if (!skip(i)) member(k, k.steel, top(i, s), bot(s * t.nodes[i + 1][0]), wb, side, 0.42)
    }
    for (let i = 0; i <= last; i++) member(k, k.steel, top(i, s), bot(s * t.nodes[i][0]), wb * (i ? 0.95 : 1.25), side, 0.45)
    beam(k.steel, top(last, s), bot(s * t.foot), e, c, side)
  }
}

/** Two lines of zigzag between a top and a bottom member across the bridge. */
export function lattice(p: Part, a0: V3, a1: V3, b0: V3, b1: V3, n: number, w: number, face: V3) {
  const at = (u: V3, v: V3, t: number): V3 => [u[0] + (v[0] - u[0]) * t, u[1] + (v[1] - u[1]) * t, u[2] + (v[2] - u[2]) * t]
  for (let i = 0; i < n; i++) { strip(p, at(a0, a1, i / n), at(b0, b1, (i + 1) / n), w, face); strip(p, at(b0, b1, i / n), at(a0, a1, (i + 1) / n), w, face) }
}

/** An upright drum: `n` sides round (0, 0). */
export function drum(p: Part, r0: number, r1: number, z0: number, z1: number, n: number, ends: [boolean, boolean] = [true, true], x = 0, y = 0) {
  const ring = (r: number, z: number): V3[] => Array.from({ length: n }, (_, i) => [x + r * Math.cos((2 * Math.PI * i) / n), y + r * Math.sin((2 * Math.PI * i) / n), z])
  solid(p, ring(r0, z0), ring(r1, z1), ends)
}

/** A hipped roof to a point or a ridge along x, with its eaves turned under. */
export function hip(p: Part, x: number, y: number, eaves: number, apex: number, hx: number, hy: number, ridge = 0) {
  const c: V3[] = [[x - hx, y - hy, eaves], [x + hx, y - hy, eaves], [x + hx, y + hy, eaves], [x - hx, y + hy, eaves]]
  const a: V3 = [x - ridge, y, apex], b: V3 = [x + ridge, y, apex]
  poly(p, ridge ? [c[0], c[1], b, a] : [c[0], c[1], a], [0, -1, 1]); poly(p, ridge ? [c[2], c[3], a, b] : [c[2], c[3], a], [0, 1, 1])
  poly(p, [c[1], c[2], b], [1, 0, 1]); poly(p, [c[3], c[0], a], [-1, 0, 1]); poly(p, c, DOWN)
}

/** A flat pane or door on each asked side of a square house: half width w, from z0 to z1. */
export function panes(p: Part, x: number, y: number, hx: number, hy: number, w: number, z0: number, z1: number, sides: ('n' | 's' | 'e' | 'w')[]) {
  const e = 0.04
  for (const s of sides) {
    const along = s === 'n' || s === 's', d = s === 'n' || s === 'w' ? -1 : 1
    poly(p, [[-1, z0], [1, z0], [1, z1], [-1, z1]].map(([t, z]) => (along ? [x + d * (hx + e), y + t * w, z] : [x + t * w, y + d * (hy + e), z]) as V3), along ? [d, 0, 0] : [0, d, 0])
  }
}

/** A fender: a wall round a ring of corners (counter-clockwise), open inside, `w` thick, with timber rails on top in the detail model. */
export function fender(k: Kit, ring: P2[], w: number, top: number, { closed = true, rails = true } = {}) {
  const n = ring.length, norm = (a: P2, b: P2): P2 => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l] }
  // Mitred inner corners.
  const inner = ring.map((p, i): P2 => {
    const u = !closed && i === 0 ? norm(p, ring[1]) : norm(ring[(i + n - 1) % n], p), v = !closed && i === n - 1 ? u : norm(p, ring[(i + 1) % n]), m = 1 + u[0] * v[0] + u[1] * v[1]
    return [p[0] + ((u[0] + v[0]) / m) * w, p[1] + ((u[1] + v[1]) / m) * w]
  })
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const j = (i + 1) % n, [a, b, c, d] = [ring[i], ring[j], inner[j], inner[i]], u = norm(a, b)
    poly(k.stone, [[...a, 0], [...b, 0], [...b, top], [...a, top]], [-u[0], -u[1], 0])
    poly(k.stone, [[...d, 0], [...c, 0], [...c, top], [...d, top]], [u[0], u[1], 0])
    poly(k.stone, [[...a, top], [...b, top], [...c, top], [...d, top]], UP)
    if (!k.detail || !rails) continue
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), at = (t: number, z: number): V3 => [a[0] + u[0] * 0.3 + (b[0] - a[0]) * t, a[1] + u[1] * 0.3 + (b[1] - a[1]) * t, top + z]
    for (const z of [0.55, 1.05]) strip(k.shade, at(0, z), at(1, z), 0.18, [u[0], u[1], 0])
    for (const t of stations(0, 1, 3 / l)) strip(k.shade, at(t, 0), at(t, 1.1), 0.18, [u[0], u[1], 0])
  }
}

/** A cluster of piles in the water. */
export function dolphin(k: Kit, x: number, y: number, r: number, top: number) { drum(k.shade, r, r * 0.82, 0, top, k.detail ? 10 : 6, [false, true], x, y) }

// ---- Measured ---------------------------------------------------------------------------------------------

const NAV = 1.55, nav = (h: number) => h + NAV
/** The roadways' crowns, the same on both, NAVD88. */
const road = piecewise(([[-88, 9.7], [-63, 9.76], [-47, 9.77], [0, 9.78], [47, 9.76], [56, 9.71], [63, 9.66], [71, 9.5]] as P2[]).map(([y, z]) => [y, nav(z)]))
const way = straightWay(road)

const SPAN: Swing = {
  xs: [-9.25, 0, 9.2], nodes: ([[3.55, 22.2], [10.55, 20.4], [17.65, 18.79], [24.65, 17.57], [31.65, 16.69], [38.6, 16.25]] as P2[]).map(([y, z]) => [y, nav(z)]),
  foot: 45.2, low: nav(9.5),
}
const END = 44.4, OUT = 61.5
/** Half widths of the deck: the swing span's and the approaches'. */
const WIDE = 12.75, APP = 13.75

// ---- The swing span -----------------------------------------------------------------------------------------

function span(k: Kit) {
  const { xs, nodes } = SPAN, [W0, M, E0] = xs
  for (const x of xs) {
    swingTruss(k, SPAN, x)
    // The crossed panel over the pivot.
    for (const s of [-1, 1]) member(k, k.steel, [x, s * 3.55, nodes[0][1] - 0.5], [x, -s * 3.55, nav(9.8)], 0.42, [1, 0, 0], 0.35)
  }
  const low = nav(14.95)
  for (const s of [-1, 1]) nodes.forEach(([Y, z], i) => {
    const y = s * Y, t = z - 0.3, last = i === nodes.length - 1
    for (const [a, b] of [[W0, M], [M, E0]]) {
      member(k, k.steel, [a, y, t], [b, y, t], 0.42, UP, 0.42)
      if (!last) {
        if (i) member(k, k.steel, [a, y, low], [b, y, low], 0.36, k.detail ? UP : [0, 1, 0], 0.36)
        // Sway frames: crossed where they are deep, a zigzag where they are shallow.
        if (k.detail && i) lattice(k.steel, [a, y, t - 0.2], [b, y, t - 0.2], [a, y, low + 0.15], [b, y, low + 0.15], Math.max(2, Math.round(9.2 / Math.max(1.4, t - low) / 1.1)), 0.2, [0, 1, 0])
        else if (i && i < 4) for (const [u, v] of [[a, b], [b, a]]) strip(k.steel, [u, y, t], [v, y, low], 0.3, [0, 1, 0])
      }
      // Top laterals, an X in every panel over each roadway.
      const [Y2, z2] = last ? [0, 0] : nodes[i + 1]
      if (!last) for (const [u, v] of k.detail ? [[a, b], [b, a]] : i % 2 ? [[a, b]] : [[b, a]]) member(k, k.steel, [u, y, t], [v, s * Y2, z2 - 0.3], 0.3, UP, 0.24)
    }
  })
  for (const [a, b] of [[W0, M], [M, E0]]) for (const [u, v] of [[a, b], [b, a]]) member(k, k.steel, [u, -3.55, nodes[0][1] - 0.3], [v, 3.55, nodes[0][1] - 0.3], 0.3, UP, 0.24)
  for (const s of [-1, 1]) portal(k, s)
  // The floor: a deep girder in each truss, the slab, cross-beams carried out as brackets under the footways.
  const ys = stations(-END, END, k.detail ? 7.4 : 15)
  floor(k, way, ys, W0, E0, k.detail ? [-6.2, -3, 3, 6.2] : [], 1.5)
  for (const x of xs) {
    for (const e of [-1, 1]) if (k.detail || e === Math.sign(x)) rib(k.shade, way, ys, [x + e * 0.3, 0.05], [x + e * 0.3, -2.05], [e, 0])
    rib(k.shade, way, ys, [x - 0.3, -2.05], [x + 0.3, -2.05], [0, -1])
    // The kerbs and barriers along the trusses.
    for (const e of x === 0 ? [-1, 1] : [-Math.sign(x)]) { rib(k.steel, way, ys, [x + e * 0.45, -0.1], [x + e * 0.3, 0.8], [e, 0]); rib(k.steel, way, ys, [x + e * 0.3, 0.8], [x, 0.8], [0, 1]) }
    if (x) rib(k.steel, way, ys, [x, 0.8], [x + Math.sign(x) * 0.02, 0], [Math.sign(x), 0])
  }
  for (const e of [-1, 1]) {
    footway(k, way, ys, e * 9.5, e * WIDE, 0.06, k.steel, 0.45)
    rail(k, k.steel, way, -END, END, e * (WIDE - 0.08), { base: 0.06, screen: 2.4 })
    for (const s of stations(-41.5, 41.5, k.detail ? 7.05 : 14.1)) for (const d of k.detail ? [-0.12, 0.12] : [0])
      poly(k.shade, [[9.4, -0.3], [WIDE - 0.15, -0.3], [WIDE - 0.15, -0.6], [9.4, -1.7]].map(([o, z]) => way.q(s + d, e * o, z)), [0, d || 1, 0])
  }
  if (k.detail) crossBeams(k.shade, way, stations(-42.3, 42.3, 7.05), W0, E0, -0.85, -1.7)
  house(k)
}

/** The portals: a latticed bow over each roadway and a pediment on the middle truss, with a lantern on top. */
function portal(k: Kit, s: number) {
  const y = s * 38.6, z0 = nav(16.05), rise = 1.55, face: V3 = [0, s, 0]
  for (const [a, b] of [[SPAN.xs[0], 0], [0, SPAN.xs[2]]]) {
    const n = k.detail ? 10 : 6, m = (a + b) / 2, h = Math.abs(b - a) / 2
    const bow = (t: number): V3 => [m + (t * 2 - 1) * h, y, z0 + rise * (1 - (t * 2 - 1) ** 2)], base = (t: number): V3 => [a + (b - a) * t, y, z0 - 0.2]
    for (let i = 0; i < n; i++) member(k, k.steel, bow(i / n), bow((i + 1) / n), 0.32, k.detail ? UP : face, 0.32)
    member(k, k.steel, base(0), base(1), 0.32, k.detail ? UP : face, 0.3)
    member(k, k.steel, [a, y + s * 0.65, nav(15)], [b, y + s * 0.65, nav(15)], 0.4, k.detail ? UP : face, 0.34)
    if (!k.detail) { for (const t of [1, 2, 3, 4, 5]) strip(k.steel, base(t / 6), bow((t + (t % 2 ? 0.6 : -0.6)) / 6), 0.2, face); continue }
    for (let i = 0; i < 9; i++) { if (i) strip(k.steel, base(i / 9), bow((i + 1) / 9), 0.16, face); if (i < 8) strip(k.steel, bow(i / 9), base((i + 1) / 9), 0.16, face) }
    lattice(k.steel, [a, y + s * 0.1, z0 - 0.3], [b, y + s * 0.1, z0 - 0.3], [a, y + s * 0.6, nav(15.1)], [b, y + s * 0.6, nav(15.1)], 7, 0.16, face)
    // The curved brackets in the corners.
    for (const [o, d] of [[a, 1], [b, -1]]) for (let i = 0; i < 4; i++) {
      const c = (t: number): V3 => { const g = (t * Math.PI) / 2; return [o + d * (0.35 + 1.6 * (1 - Math.cos(g))), y + s * (0.65 + 1.6 * (1 - Math.sin(g)) * 0.75), nav(14.9) - 1.6 * (1 - Math.sin(g))] }
      strip(k.steel, c(i / 4), c((i + 1) / 4), 0.24, face)
    }
  }
  const ring = (d: number): V3[] => [[-1.75, 16.3], [1.75, 16.3], [1.45, 17.25], [0.55, 17.6], [0.35, 18], [-0.35, 18], [-0.55, 17.6], [-1.45, 17.25]].map(([x, z]) => [x, y + d, nav(z)] as V3)
  solid(k.steel, ring(-0.14), ring(0.14))
  drum(k.steel, 0.16, 0.1, nav(18), nav(18.45), k.detail ? 8 : 4, [false, false], 0, y)
  bead(k.detail ? k.lamp : k.steel, [0, y, nav(18.7)], 0.32, !k.detail)
}

/** The operator's cabin, on a platform between the middle and the south truss, over the pivot. */
function house(k: Kit) {
  const z = nav(15.45), S = 9.0, ring = (x0: number, x1: number, y: number, h: number): V3[] => [[x0, -y, h], [x1, -y, h], [x1, y, h], [x0, y, h]]
  solid(k.steel, ring(0.4, S, 3.5, z - 0.3), ring(0.4, S, 3.5, z))
  solid(k.shade, ring(1.2, 7.6, 2.0, z - 0.65), ring(1.2, 7.6, 3.3, z - 0.3), [true, false])
  solid(k.second, ring(1.75, 7, 1.85, z), ring(1.75, 7, 1.85, nav(18.3)), [false, false])
  hip(k.second, 4.4, 0, nav(18.25), nav(19.1), 2.95, 2.2, 1.6)
  for (const [y, d] of [[-1.88, -1], [1.88, 1]]) for (const [a, b] of k.detail ? [[2.1, 3.5], [3.8, 5.1], [5.4, 6.7]] : [[2.1, 6.7]]) poly(k.window, [[a, y, nav(16.5)], [b, y, nav(16.5)], [b, y, nav(17.8)], [a, y, nav(17.8)]], [0, d, 0])
  for (const [x, d] of [[1.72, -1], [7.03, 1]]) poly(k.window, [[x, -1.3, nav(16.5)], [x, 1.3, nav(16.5)], [x, 1.3, nav(17.8)], [x, -1.3, nav(17.8)]], [d, 0, 0])
  // The strut the other side, at the same level, and the plant cabinet on the south footway.
  for (const s of [-1, 1]) member(k, k.steel, [SPAN.xs[0], s * 3.55, z - 0.2], [0, s * 3.55, z - 0.2], 0.4, k.detail ? UP : [0, 1, 0], 0.4)
  block(k.second, 10.25, 6, road(6) + 0.06, nav(12.75), 0.55, 2.75)
  if (!k.detail) return
  for (const h of [0.55, 1.1]) { for (const e of [-1, 1]) strip(k.steel, [0.4, e * 3.45, z + h], [S, e * 3.45, z + h], 0.12, [0, 1, 0]); strip(k.steel, [S, -3.45, z + h], [S, 3.45, z + h], 0.12, [1, 0, 0]) }
  for (const e of [-1, 1]) for (const x of stations(0.4, S, 1.7)) strip(k.steel, [x, e * 3.45, z], [x, e * 3.45, z + 1.1], 0.12, [0, 1, 0])
  // The mast over the pivot.
  beam(k.steel, [0, 0, nodesTop - 0.3], [0, 0, nodesTop + 1.3], 0.14, 0.14); bead(k.lamp, [0, 0, nodesTop + 1.4], 0.22)
}
const nodesTop = SPAN.nodes[0][1]

// ---- Piers ------------------------------------------------------------------------------------------------------

function pivot(k: Kit) {
  const n = k.detail ? 32 : 16
  drum(k.stone, 9.7, 9.5, 0, nav(3.1), n, [false, true])
  drum(k.shade, 7.9, 7.9, nav(3.1), nav(6.2), n, [false, false])
  drum(k.shade, 8.35, 8.35, nav(5.75), nav(6.2), n, [true, true])
  // The box girders that carry the trusses onto the drum.
  for (const x of SPAN.xs) block(k.shade, x * 0.86, 0, nav(6.2), nav(8), 1, 8.1, 1, 8.1, [1, 0], { bottom: true, top: false })
  for (const y of [-6.4, 0, 6.4]) block(k.shade, 0, y, nav(6.2), nav(8), 9.3, 0.8, 9.3, 0.8, [1, 0], { bottom: true, top: false })
  if (!k.detail) return
  for (let i = 0; i < 32; i++) { const a = (i * Math.PI) / 16, c = Math.cos(a), s = Math.sin(a); strip(k.steel, [7.97 * c, 7.97 * s, nav(3.2)], [7.97 * c, 7.97 * s, nav(5.7)], 0.2, [c, s, 0]) }
  // The rollers' track.
  drum(k.steel, 8.4, 8.4, nav(3.1), nav(3.45), n, [false, true])
}

/** One rest pier: the wall under the deck, a slim stone tower at one end and a broader sheeted cabin at the other. `s` is its side in y. */
function rest(k: Kit, s: number) {
  const y = s * 46.65, e = s  // the slim tower stands south at the Bronx end and north at the Manhattan one
  block(k.stone, 0, y, 0, road(y) - 2.6, 12.6, 1.9, 12.4, 1.7)
  block(k.stone, 0, y, road(y) - 2.6, road(y) - 0.5, 12.4, 0.8)
  // The slim tower.
  const x = e * 13.4, z = nav(9.75)
  block(k.stone, x, y, 0, z - 0.55, 1.95, 1.95, 1.72, 1.72, [1, 0], { top: false })
  block(k.stone, x, y, z - 0.55, z - 0.2, 1.72, 1.72, 1.98, 1.98, [1, 0], { top: false })
  block(k.stone, x, y, z - 0.2, z, 1.98, 1.98); block(k.stone, x, y, z, z + 0.35, 1.8, 1.8, 1.36, 1.36, [1, 0], { top: false })
  block(k.stone, x, y, z + 0.35, nav(13.45), 1.36, 1.36, 1.36, 1.36, [1, 0], { top: false })
  hip(k.second, x, y, nav(13.4), nav(16), 1.62, 1.62)
  panes(k.window, x, y, 1.36, 1.36, 0.33, nav(11.3), nav(12.6), ['n', 's', 'e', 'w'])
  if (k.detail) { panes(k.window, x, y, 1.82, 1.82, 0.22, nav(6.2), nav(7.4), [e > 0 ? 's' : 'n']); beam(k.steel, [x, y, nav(15.9)], [x, y, nav(16.8)], 0.12, 0.12); bead(k.steel, [x, y, nav(16.4)], 0.18) }
  // The cabin.
  const X = -e * 14.1
  block(k.stone, X, y, 0, nav(8.95), 2.15, 1.95, 1.95, 1.75)
  block(k.second, X, y, nav(8.95), nav(13.05), 2.02, 2.02, 2.02, 2.02, [1, 0], { top: false, bottom: true })
  hip(k.second, X, y, nav(13), nav(15.25), 2.3, 2.3)
  panes(k.window, X, y, 2.02, 2.02, k.detail ? 0.4 : 0.6, nav(11), nav(12.3), e > 0 ? ['n', 'e', 'w'] : ['s', 'e', 'w'])
  if (k.detail) panes(k.shade, X, y, 2.02, 2.02, 0.45, road(y) + 0.1, nav(12), [e > 0 ? 's' : 'n'])
  for (const d of [-1, 1]) dolphin(k, d * 18.6, y, 1.35, nav(4.2))
}

// ---- Approaches ------------------------------------------------------------------------------------------------

function approach(k: Kit, s: number) {
  const ys = stations(END + 0.3, OUT, k.detail ? 2.2 : 4.3).map((y) => s * y), w0 = -APP + 1.2, w1 = APP - 1.2
  // Girders that arch from the pier to the middle of their span, which lies near the outline's end.
  const arch = (y: number) => 1.05 + 1.75 * Math.max(0, 1 - (Math.abs(y) - 47.5) / 13) ** 2
  const from = stations(47.7, OUT, k.detail ? 2.2 : 4.5).map((y) => s * y)
  floor(k, way, [ys[0], from[0]], w0, w1)
  floor(k, way, from, w0, w1, [-8, -4, 0, 4, 8], arch)
  for (const e of [-1, 1]) {
    rib(k.steel, way, from, [e * (APP - 0.75), -0.35], [e * (APP - 0.75), (y) => -arch(y)], [e, 0])
    rib(k.shade, way, from, [e * (APP - 0.75), (y) => -arch(y)], [e * (APP - 1.35), (y) => -arch(y)], [0, -1])
    footway(k, way, [ys[0], ...from], e * 9.4, e * APP, 0.1, k.stone, 0.6)
    rail(k, k.steel, way, s * 48.6, s * OUT, e * (APP - 0.12), { base: 0.1, screen: 2.4, step: 7 })
    // The barrier between footway and road.
    for (const d of [-1, 1]) rib(k.stone, way, ys, [e * 9 + d * 0.22, 0], [e * 9 + d * 0.15, 0.8], [d, 0])
    rib(k.stone, way, ys, [e * 9 - 0.15, 0.8], [e * 9 + 0.15, 0.8], [0, 1])
    // The platform that the traffic gate stands on.
    const g = s * 57.8, z = road(g) + 0.1, X = e * 14.55
    block(k.stone, X, g, z - 0.7, z, 0.9, 1.5, 0.9, 1.5, [1, 0], { bottom: true })
    if (!k.detail) continue
    rail(k, k.steel, way, g - 1.5, g + 1.5, e * 15.4, { base: 0.1, post: 1.5 })
    block(k.second, e * 11.9, g, z, z + 2, 0.45, 0.4)
    // The gate's arm, raised, and its long tapering frame.
    for (const d of [-0.25, 0.25]) beam(k.steel, [e * 10.6, g + d, z + 1.6], [e * 10.4, g + d * 0.4, nav(19.8)], 0.14, 0.14)
    for (let i = 0; i < 7; i++) strip(k.steel, [e * 10.55, g - 0.2, z + 2 + i], [e * 10.5, g + 0.2, z + 2.9 + i], 0.12, [1, 0, 0])
    beam(k.steel, [e * 10.6, g, z + 1.7], [e * 11.9, g, z + 1.7], 0.3, 0.3)
  }
  // The barrier in the middle of the road.
  for (const e of [-1, 1]) rib(k.stone, way, ys, [e * 0.35, -0.1], [e * 0.2, 0.82], [e, 0])
  rib(k.stone, way, ys, [-0.2, 0.82], [0.2, 0.82], [0, 1])
  if (k.detail) crossBeams(k.shade, way, stations(49.5, 61, 3.8).map((y) => s * y), w0, w1, -0.85, -1.35, 0.3)
}

function make(k: Kit) {
  span(k)
  pivot(k)
  for (const s of [-1, 1]) { rest(k, s); approach(k, s) }
  // The long fender the bridge swings over when it opens, pointed at both ends.
  fender(k, [[-70.8, 1], [-56.6, -13.6], [44.9, -13.1], [57.9, 0.9], [44, 13.2], [-56.6, 13]], 1.3, nav(2.35))
  poly(k.stone, [[-19, -12, nav(2.3)], [19, -12, nav(2.3)], [19, 12, nav(2.3)], [-19, 12, nav(2.3)]], UP)
  for (const x of [-19, 19]) poly(k.stone, [[x, -12, 0], [x, 12, 0], [x, 12, nav(2.3)], [x, -12, nav(2.3)]], [x, 0, 0])
  // The walk down the middle of the open cribs, and in the detail model the timbers of the cribs.
  for (const [a, b] of [[-69, -19], [19, 56]]) {
    block(k.stone, (a + b) / 2, 0.5, nav(1.9), nav(2.35), Math.abs(b - a) / 2, 0.7, Math.abs(b - a) / 2, 0.7, [1, 0], { bottom: true })
    if (k.detail) for (const x of stations(a < 0 ? -55 : 23, a < 0 ? -23 : 43.5, 4)) beam(k.shade, [x, -12.2, nav(1.7)], [x, 12.2, nav(1.7)], 0.35, 0.35)
  }
  if (k.detail) { beam(k.second, [22, -1.6, nav(2.3)], [22, -1.6, nav(14)], 0.16, 0.16) }
}

if (import.meta.main) await save('nyc-madison-avenue-bridge', 'Madison Avenue Bridge',
  { steel: finish('madison-steel', 0xa9b4bd), second: finish('sheet-metal', 0xcbd0d1), shade: finish('steel-shade', 0x5f6a74), stone: finish('pier-stone', 0xbdb2a1), lamp: LANTERN }, make, {
    frame: 'Y up, -Z north, +X east, metres; origin over the pivot pier, on the water', bearing: 92.31, elevation: 0, datum: `z = NAVD88 + ${NAV}`, roadMidspan: road(0),
  })
