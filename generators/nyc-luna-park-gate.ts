/**
 * Luna Park entrance gate, 1000 Surf Avenue, Coney Island: procedural, CC0-1.0.
 *   bun generators/nyc-luna-park-gate.ts      (writes the low and the detail model)
 *
 * Map frame: x east along the park's front, y north toward Surf Avenue, z
 * up, metres, turned by bearing 5. The origin is where OSM's entrance
 * footway (way/1210681894) crosses the frontage line, on the ground.
 *
 * The gate (2010) recalls that of the first Luna Park (1903): four red
 * pinwheels with blue hubs, each cradled in a gold crescent moon that spells
 * LUNA in red bulb letters, between red-brown towers with gold globes. The
 * crescents are one design turned four ways. Behind it stands the striped
 * entrance tent between two more towers.
 *
 * MEASURED
 * - Towers: USGS lidar NY_NewYorkCity (flown 2014), ground 2.03 m: four tall
 *   towers topped at 15.1 m, two outer ones at 10.7 m, at the places below;
 *   the tent's
 *   centre, its rim at 4.9 m and its curve up to 9.8 m.
 * - Everything on the front: the 2022 photo, its camera fitted to the six
 *   globes (4.6 px rms of 3840, about 4 cm), then rectified onto the plane of
 *   the wheels. Hubs, crescents, rings, scrolls and letters are read off it.
 *   The LUNA letters are checked on all four crescents and on the 2011
 *   close-up.
 * ESTIMATED: depths of the wheels and scrolls (20 cm); the gates' bars (drawn
 *   fewer and thicker than real, and shut, as in the 2011 photo); the tent's
 *   posts; the back of the gate, which no open photo shows.
 *
 * The earlier model had five wheels, no letters, and was 13 m high and
 * centred on the anchor; the real gate is 15.1 m high and centred 1.4 m west.
 *
 * LETTERING: LUNA is drawn although STYLE.md letters only famous signs: it is
 * the gate's own name sign (sign rework of December 2026). The street number
 * and the notices on the towers are left out.
 *
 * NIGHT (2011 dusk photo): blades and letters glow red; clear bulbs along the
 * gold rims, scrolls and tower edges shine
 * warm white; they are seen by day too, so they are a light, not lamp*. The 2022 photo
 * shows the blade bulbs in magenta, so their colour changes; red is drawn.
 * No bare metal: the gold is matte paint in every photo.
 *
 * PHOTOS
 *   "Coney Island May 2026 05", Kidfly182, CC BY 4.0: the gate today, in sun
 *   "06 18 2022 Mermaid Parade pink Luna Park", wil540, CC BY-SA 4.0 (2022)
 *   "Luna Park" (Flickr 6920230386), Loozrboy, CC BY-SA 2.0 (2011)
 *   "LunaParkConeyIsland", BuickCenturyDriver, CC0 (2011)
 *   "Entrance to Luna Park Coney Island", Eliedion, CC BY-SA 3.0 (2010)
 *   "LUNA PARK - CONEY ISLAND, BROOKLYN, NY August 6, 2010" (Flickr
 *     6513133855), ronc-photography, CC BY 2.0
 */
import { strokes, type Pt } from './lettering'
import { Part, type V3, cross, sub, writeGlb } from './mesh'
import { finish } from './palette'

type Place = (u: number, v: number, w: number) => V3

/** A flat face turned to look along `want`. */
function face(p: Part, pts: V3[], want: V3) {
  const g = cross(sub(pts[1], pts[0]), sub(pts[2], pts[0]))
  const q = g[0] * want[0] + g[1] * want[1] + g[2] * want[2] >= 0 ? pts : [...pts].reverse()
  for (let i = 1; i < q.length - 1; i++) p.tri(q[0], q[i], q[i + 1])
}
/** An upright square shaft from half-width h0 at z0 to h1 at z1. */
function shaft(p: Part, x: number, y: number, h0: number, z0: number, h1: number, z1: number, top = true) {
  const c = [[-1, -1], [1, -1], [1, 1], [-1, 1]]
  for (let i = 0; i < 4; i++) {
    const [a, b] = [c[i], c[(i + 1) % 4]]
    face(p, [[x + a[0] * h0, y + a[1] * h0, z0], [x + b[0] * h0, y + b[1] * h0, z0], [x + b[0] * h1, y + b[1] * h1, z1], [x + a[0] * h1, y + a[1] * h1, z1]], [a[0] + b[0], a[1] + b[1], 0])
  }
  if (top) face(p, c.map(([a, b]) => [x + a * h1, y + b * h1, z1] as V3), [0, 0, 1])
}
function globe(p: Part, c: V3, r: number, seg: number, rings: number) {
  const at = (i: number, j: number): V3 => {
    const t = (j / rings) * Math.PI, f = (i / seg) * 2 * Math.PI
    return [Math.sin(t) * Math.cos(f), Math.sin(t) * Math.sin(f), Math.cos(t)]
  }
  const P = (n: V3): V3 => [c[0] + n[0] * r, c[1] + n[1] * r, c[2] + n[2] * r]
  for (let j = 0; j < rings; j++) for (let i = 0; i < seg; i++) {
    const a = at(i, j), b = at(i + 1, j), d = at(i, j + 1), e = at(i + 1, j + 1)
    if (j > 0) p.tri(P(a), P(d), P(b), undefined, undefined, undefined, [a, d, b])
    if (j < rings - 1) p.tri(P(b), P(d), P(e), undefined, undefined, undefined, [b, d, e])
  }
}
const arcOf = (cx: number, cy: number, r: number, a0: number, a1: number, n: number): Pt[] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const t = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180
    return [cx + r * Math.cos(t), cy + r * Math.sin(t)]
  })
/** A smooth curve through the points, k steps between each pair. */
function smooth(p: Pt[], k: number): Pt[] {
  const out: Pt[] = [p[0]]
  for (let i = 0; i < p.length - 1; i++) {
    const [a, b, c, d] = [p[Math.max(0, i - 1)], p[i], p[i + 1], p[Math.min(p.length - 1, i + 2)]]
    for (let j = 1; j <= k; j++) {
      const t = j / k
      out.push([0, 1].map((n) => 0.5 * (2 * b[n] + (c[n] - a[n]) * t + (2 * a[n] - 5 * b[n] + 4 * c[n] - d[n]) * t * t + (3 * b[n] - a[n] - 3 * c[n] + d[n]) * t ** 3)) as Pt)
    }
  }
  return out
}
/** Points along a path, `step` apart. */
function along(path: Pt[], step: number): Pt[] {
  const out: Pt[] = []
  let left = step / 2
  for (let i = 1; i < path.length; i++) {
    const [a, b] = [path[i - 1], path[i]], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    let s = left
    for (; s < L; s += step) out.push([a[0] + ((b[0] - a[0]) * s) / L, a[1] + ((b[1] - a[1]) * s) / L])
    left = s - L
  }
  return out
}

// ------------------------------------------------------------- measured ---
/** Towers: x, y, ground half-width, top half-width, shaft top, globe radius. */
const TOWERS = [
  [-7.55, -1.41, 0.72, 0.3, 13.9, 0.6], [4.61, -1.6, 0.72, 0.3, 13.9, 0.6],
  [-7.34, -7.87, 0.72, 0.3, 13.9, 0.6], [4.62, -8.03, 0.72, 0.3, 13.9, 0.6],
  [-11.93, -1.29, 0.65, 0.65, 9.45, 0.64], [9.16, -1.46, 0.65, 0.65, 9.45, 0.64],
]
/** Wheels as seen from Surf Avenue (u to the reader's right = -x): hub u, z; direction of the crescent's thick side; angle of one blade. */
const WHEELS = [[-7.36, 6.07, -21.1, 90], [-1.24, 8.47, -63.8, 81], [5.64, 9.75, -138.5, 88], [9.36, 5.79, 8, 86]]
/** Rings in the crescent, its thick side down, from the hub: x, y, outer radius. */
const RINGS = [[-1.71, -2.62, 0.45], [-2.22, -1.99, 0.35], [-2.37, -1.54, 0.18], [-2.56, -1.21, 0.2], [1.95, -2.4, 0.45], [2.39, -1.75, 0.32], [2.75, -1.38, 0.18], [2.74, -0.87, 0.27], [2.75, -0.5, 0.17]]
/** LUNA's centre-lines, in pixels of the rectified 2022 photo (300 to the metre). */
const px = (p: number[][]): Pt[] => p.map(([x, y]) => [-1.967 + x / 300, 0.2 - y / 300])
const LUNA: Pt[][] = [
  // L: stem with its serif, foot with the curl
  [[262, 795], [240, 865], [212, 950], [180, 1030]], [[238, 790], [292, 802]],
  [[138, 1030], [195, 1045], [232, 1076], [275, 1094], [318, 1074], [338, 1035], [328, 1000], [295, 984], [264, 1000], [262, 1026], [282, 1034]],
  // U: flag, bowl, stem
  [[405, 898], [388, 893], [386, 874], [404, 860], [442, 876], [492, 873]],
  [[470, 885], [425, 925], [390, 975], [378, 1030], [390, 1085], [425, 1130], [475, 1145], [525, 1126], [562, 1090]],
  [[573, 880], [568, 1168]], [[546, 879], [600, 881]], [[546, 1170], [594, 1162]],
  // N: stem, the swash that curls through the second stem
  [[640, 880], [655, 1030], [672, 1172]], [[612, 880], [666, 878]], [[648, 1174], [696, 1170]],
  [[650, 905], [698, 948], [755, 968], [803, 990], [817, 1030], [800, 1070], [770, 1076], [755, 1052], [772, 1032]],
  [[781, 860], [805, 960], [842, 1150]], [[754, 864], [806, 850]], [[820, 1156], [864, 1144]],
  // A: legs, the looped bar
  [[1008, 762], [955, 800], [930, 850], [920, 905], [928, 960], [952, 1025], [990, 1086]], [[972, 1096], [1012, 1078]],
  [[1012, 764], [1050, 850], [1116, 1012]], [[1096, 1026], [1140, 1000]],
  [[1080, 922], [1022, 890], [960, 880], [900, 896], [857, 930], [848, 965], [870, 988], [896, 974], [888, 950]],
].map(px)
/** The gold scrolls under the wheels, left half as read on the rectified photo (77 px to the metre); the right half mirrors it. */
const gx = (p: number[][]): Pt[] => p.map(([x, y]) => [x / 76.92 - 12, 16.13 - y / 76.92])
const MIRROR = 1.78
const HALF = [
  [[728, 860], [716, 846], [701, 858], [708, 882], [750, 893], [820, 888], [885, 868], [940, 830], [980, 775], [1006, 712], [1000, 672], [982, 666], [978, 684]],
  [[596, 1020], [584, 1034], [568, 1022], [576, 996], [600, 970], [645, 935], [700, 908], [760, 902], [815, 912], [848, 930], [850, 948], [836, 950]],
  [[876, 936], [864, 944], [874, 956], [890, 942], [900, 908], [925, 876], [965, 848], [1010, 828], [1060, 822]],
].map(gx)
const SCROLLS = [...HALF, ...HALF.map((s) => s.map(([u, v]) => [2 * MIRROR - u, v] as Pt))]

function build(det: boolean) {
  const brown = new Part(), gold = new Part(), navy = new Part(), glow = new Part(), red = new Part(), white = new Part(), lamp = new Part(), bulb = new Part(), iron = det ? new Part() : navy, hub = det ? new Part() : navy
  /** A small bulb lying on a face, seen from along n. */
  const bead = (p: Part, c: V3, r: number, n: V3) => {
    const a: V3 = Math.abs(n[2]) > 0.9 ? [1, 0, 0] : [-n[1], n[0], 0], l = Math.hypot(...a) || 1
    const s = a.map((v) => (v / l) * r) as V3, t = cross(n, s)
    face(p, [sub(c, s), sub(c, t), [c[0] + s[0], c[1] + s[1], c[2] + s[2]], [c[0] + t[0], c[1] + t[1], c[2] + t[2]]], n)
  }
  const front = (y: number): Place => (u, v, w) => [-u, y + w, v]
  /** Bands seen from both sides: solid close up, two faces from afar. */
  const band = (p: Part, paths: Pt[][], width: number, y0: number, y1: number, at: (y: number) => Place, solid = det, back = true) => {
    if (solid) return strokes(p, paths, { width, depth: y1 - y0, place: at(y0), back })
    strokes(p, paths, { width, depth: 0, place: at(y1), flat: true })
    const f = at(y0)
    strokes(p, paths, { width, depth: 0, place: (u, v, w) => f(u, v, -w), flat: true })
  }

  // ---- towers
  for (const [x, y, h0, h1, top, r] of TOWERS) {
    shaft(navy, x, y, h0 + 0.05, 0, h0 + 0.05, 0.6)
    shaft(brown, x, y, h0, 0.6, h1, top)
    globe(gold, [x, y, top + r], r, det ? 12 : 8, det ? 7 : 5)
    // the bulbs down the middle of each side, and on the globe
    for (let z = det ? 1.2 : 2; z < top - 0.2; z += det ? 0.6 : 1.6) {
      const h = h0 + ((h1 - h0) * (z - 0.6)) / (top - 0.6) + 0.03
      bead(lamp, [x, y + h, z], det ? 0.06 : 0.1, [0, 1, 0])
      if (det) for (const s of [-1, 1]) bead(lamp, [x + s * h, y, z], 0.06, [s, 0, 0])
    }
    if (det) for (const t of [0.9, 1.7]) for (let i = 0; i < 8; i++) {
      const f = ((i + t) * Math.PI) / 4, n: V3 = [Math.sin(t) * Math.cos(f), Math.sin(t) * Math.sin(f), Math.cos(t)], q = r + 0.03
      bead(lamp, [x + n[0] * q, y + n[1] * q, top + r + n[2] * q], 0.05, n)
    }
  }

  // ---- the steel behind the wheels, the beam over the gates
  band(navy, [gx([[420, 770], [650, 692], [860, 632], [1060, 615], [1250, 638], [1450, 692], [1640, 790]])], 0.3, -0.95, -0.7, front, true)
  band(navy, [[[-9.1, 4.33], [11.9, 4.33]]], 0.55, -1.6, -1.3, front, true)

  // ---- pinwheels in their crescents
  const Y0 = -0.65, Y1 = -0.45
  for (const [hu, hz, thick, phase] of WHEELS) {
    const a = ((thick + 90) * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a)
    const moon = (y: number): Place => (u, v, w) => [-(hu + c * u - s * v), y + w, hz + s * u + c * v]
    const outer = arcOf(0, -0.74, 3, 146, 394, det ? 26 : 18), inner = arcOf(0, 0, 2.73, 162, 378, det ? 20 : 14)
    band(gold, [outer], det ? 0.13 : 0.17, Y0, Y1, moon, true)
    band(gold, [inner], det ? 0.13 : 0.17, Y0, Y1, moon)
    band(gold, RINGS.filter((r) => det || r[2] > 0.25).map(([x, y, r]) => arcOf(x, y, r - 0.05, 0, 360, det ? (r > 0.25 ? 11 : 8) : 8)), det ? 0.1 : 0.13, Y0, Y1, moon, det, false)
    if (det) strokes(glow, LUNA, { width: 0.08, depth: 0.16, place: moon(Y0 + 0.02) })
    else strokes(glow, LUNA.filter((l) => Math.hypot(l[0][0] - l[l.length - 1][0], l[0][1] - l[l.length - 1][1]) > 0.35), { width: 0.1, depth: 0, place: moon(Y1 + 0.04), flat: true })
    for (const q of along(outer, det ? 0.4 : 0.9)) bead(lamp, moon(Y1 + 0.03)(q[0], q[1], 0), det ? 0.05 : 0.09, [0, 1, 0])
    if (det) for (const q of along(inner, 0.4)) bead(lamp, moon(Y1 + 0.03)(q[0], q[1], 0), 0.05, [0, 1, 0])
    // hub and twelve blades, a little in front of the crescent
    const wheel = (y: number): Place => (u, v, w) => [-(hu + u), y + w, hz + v]
    const disc = arcOf(0, 0, 0.68, 0, 360, det ? 24 : 12).slice(1), W = wheel(Y1)
    face(hub, disc.map(([u, v]) => W(u, v, 0.22)), [0, 1, 0])
    face(hub, disc.map(([u, v]) => W(u, v, -0.2)), [0, -1, 0])
    if (det) {
      disc.forEach(([u, v], i) => { const [p, q] = disc[(i + 1) % disc.length]; face(hub, [W(u, v, -0.2), W(p, q, -0.2), W(p, q, 0.22), W(u, v, 0.22)], [-(u + p), 0, v + q]) })
      for (const [r, n] of [[0.2, 5], [0.5, 11]]) for (const [u, v] of arcOf(0, 0, r, 0, 360, n).slice(1)) bead(lamp, W(u, v, 0.25), 0.04, [0, 1, 0])
    }
    for (let k = 0; k < 12; k++) {
      const t = ((phase + 30 * k) * Math.PI) / 180, e: Pt = [Math.cos(t), Math.sin(t)], f: Pt = [-e[1], e[0]]
      const at = (r: number, q: number, w: number) => W(e[0] * r + f[0] * q, e[1] * r + f[1] * q, w)
      const b: [number, number][] = [[0.66, -0.12], [2.57, -0.31], [2.57, 0.31], [0.66, 0.12]]
      face(glow, b.map(([r, q]) => at(r, q, 0.18)), [0, 1, 0])
      face(glow, b.map(([r, q]) => at(r, q, 0)), [0, -1, 0])
      for (let i = 0; i < 3; i++) { const [p, q] = [b[i], b[i + 1]], z = at(0, 0, 0); face(glow, [at(...p, 0), at(...q, 0), at(...q, 0.18), at(...p, 0.18)], i === 1 ? sub(at(1, 0, 0), z) : sub(at(0, p[1] + q[1], 0), z))}
      if (det) for (let i = 0; i < 6; i++) for (const j of i < 3 ? [0] : [-0.8, 0.8]) {
        const r = 0.85 + i * 0.32
        bead(bulb, at(r, j * (0.12 + ((r - 0.66) / 1.96) * 0.19 - 0.06), 0.2), 0.045, [0, 1, 0])
      }
    }
  }

  // ---- scrolls
  band(gold, SCROLLS.map((q) => (det ? smooth(q, 2) : smooth(q.slice(2), 2).filter((_, i, r) => i % 3 === 0 || i === r.length - 1))), det ? 0.24 : 0.28, -0.78, -0.6, front)
  if (det) for (const q of SCROLLS) for (const [u, v] of [q[0], q[q.length - 1]]) { // the round ends of the curls
    if (Math.abs(u - MIRROR) < 0.05) continue
    for (const [y, n] of [[-0.6, 1], [-0.78, -1]]) face(gold, arcOf(-u, v, 0.16, 0, 360, 10).slice(1).map(([x, z]) => [x, y, z] as V3), [0, n, 0])
  }
  for (const q of SCROLLS) for (const [u, v] of along(q, det ? 0.35 : 1)) bead(lamp, [-u, -0.57, v], det ? 0.05 : 0.09, [0, 1, 0])

  // ---- iron gates between the towers
  const BAYS = [[-11.28, -8.27], [-6.83, -3.26], [-3.26, 0.31], [0.31, 3.89], [5.33, 8.51]]
  for (const [x0, x1] of BAYS) {
    const m = (x0 + x1) / 2, L = x1 - x0, u = (x: number) => -x
    const top = arcOf(u(m), 3.2, 1, 180, 0, det ? 10 : 6).map(([a, z]) => [u(m) + (a - u(m)) * (L / 2), 3.2 + (z - 3.2) * 0.75] as Pt)
    const posts: Pt[][] = [[[u(x0), 0], [u(x0), 4.1]], [[u(x1), 0], [u(x1), 4.1]]]
    band(iron, posts, 0.14, -1.5, -1.36, front, true)
    band(iron, [top, [[u(x0), 3], [u(x1), 3]], [[u(x0), 0.25], [u(x1), 0.25]], ...(det ? [[[u(x0), 1.2], [u(x1), 1.2]] as Pt[]] : [])], det ? 0.09 : 0.12, -1.47, -1.4, front, false)
    const n = Math.round(L / (det ? 0.5 : 0.9)), bars: Pt[][] = []
    for (let i = 1; i < n; i++) bars.push([[u(x0 + (L * i) / n), 0.1], [u(x0 + (L * i) / n), i * 2 === n ? 3.95 : 3]])
    band(iron, bars, det ? 0.06 : 0.09, -1.46, -1.41, front, false)
    if (det) band(iron, [-1, 1].flatMap((k) => [arcOf(u(m) + k * 0.55, 3.36, 0.28, 0, 360, 10), arcOf(u(m) + k * 1.1, 3.22, 0.17, 0, 360, 8)]), 0.06, -1.46, -1.41, front, false)
  }

  // ---- the striped entrance tent
  const TX = -1.1, TY = -8.2, N = det ? 32 : 16, prof = det ? [[4.6, 4.2], [4.6, 4.95], [3.4, 5.2], [2.3, 6.05], [1.3, 7.3], [0.7, 8.2], [0.1, 9.6]] : [[4.6, 4.2], [4.6, 4.95], [2.9, 5.45], [1.3, 7.3], [0.1, 9.6]]
  for (let i = 0; i < N; i++) {
    const at = (k: number, j: number): V3 => { const t = ((i + j) / N) * 2 * Math.PI; return [TX + prof[k][0] * Math.cos(t), TY + prof[k][0] * Math.sin(t), prof[k][1]] }
    const t = ((i + 0.5) / N) * 2 * Math.PI
    const lip = (j: number, z: number): V3 => { const v = at(0, j); return [v[0], v[1], z] }
    face(navy, [lip(0, 3.95), lip(1, 3.95), lip(1, 4.2), lip(0, 4.2)], [Math.cos(t), Math.sin(t), 0])
    for (let k = 0; k < prof.length - 1; k++) face(i % 2 ? red : white, [at(k, 0), at(k, 1), at(k + 1, 1), at(k + 1, 0)], [Math.cos(t), Math.sin(t), 0.3])
  }
  face(navy, arcOf(TX, TY, 4.6, 0, 360, N).slice(1).map(([x, y]) => [x, y, 3.95] as V3), [0, 0, -1])
  shaft(gold, TX, TY, 0.12, 9.5, 0.03, 9.95)
  for (let i = 0; i < 6; i++) { const t = ((i + 0.5) / 6) * 2 * Math.PI; shaft(navy, TX + 4.1 * Math.cos(t), TY + 4.1 * Math.sin(t), 0.09, 0, 0.09, 3.95, false) }
  return { brown, gold, navy, glow, red, white, lamp, bulb, iron, hub }
}

if (import.meta.main) for (const det of [false, true]) {
  const m = build(det)
  const parts = [
    { part: m.brown, material: finish('luna-tower', 0xa0544a) },
    { part: m.gold, material: finish('luna-gold', 0xad9155) },
    { part: m.navy, material: finish('luna-navy', det ? 0x2a3d6e : 0x2b478a) },
    { part: m.glow, material: finish('neon-luna-red', 0xc53f4a) },
    { part: m.white, material: finish('luna-tent-white', 0xeee7dc) },
    { part: m.red, material: finish('luna-tent-red', 0xbd4a4c) },
    { part: m.lamp, material: finish('neon-lantern-bulbs', 0xf0dfb4) },
    ...(det ? [
      { part: m.bulb, material: finish('neon-luna-bulbs', 0xf0a49c) },
      { part: m.hub, material: finish('luna-hub-blue', 0x2c53a4) },
      { part: m.iron, material: finish('luna-iron', 0x35505f) },
    ] : []),
  ]
  const id = `nyc-luna-park-gate${det ? '.detail' : ''}`
  const triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
  const glb = writeGlb('Luna Park entrance gate', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor',
    bearing: 5, elevation: 0, height: 15.1,
  })
  console.log(`${id}: ${triangles} triangles, ${glb.length} bytes; ${parts.map((x) => `${x.material.name} ${x.part.triangles}`).join(', ')}`)
  if (triangles > (det ? 40000 : 5000) || glb.length > (det ? 1_500_000 : 250_000)) throw new Error('budget exceeded')
  await Bun.write(new URL(`../models/${id}.glb`, import.meta.url).pathname, glb)
}
