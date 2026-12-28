/**
 * Reliant Stadium, Houston (2002, HOK Sport with Houston Stadium Consultants;
 * Walter P Moore, structure; NRG Stadium from 2014 to August 2026): the first
 * NFL stadium with a retractable roof. Procedural, CC0-1.0, no textures.
 *   bun generators/hou-nrg-stadium.ts   (writes the low and the detail GLB)
 *
 * What makes it read as itself: two white supertrusses running its full
 * length and cantilevering past both ends; between them the white fabric
 * roof, two retractable panels folded into flat crests and V valleys, closed
 * here, with lower fixed vaults over the end zones; the grey sideline roofs,
 * bowed out in plan, with a curved white lip over the bowed glass walls;
 * open balconies on tall columns either side of a glass bay that comes down
 * to the ground; glazed end facades between pale precast stair shafts and
 * grey corner towers; and four open ramps under metal canopies. The field
 * and the ground are the map's. The bowl is hidden by the closed roof and is
 * not modelled.
 *
 * Roof pose: closed, as in the 2018 lidar and the USGS NAIP orthophoto.
 *
 * Frame: the placement is at bearing 0 with the anchor 3 m west of the area
 * centroid of OSM way/119422708. The geometry is written in the stadium's own
 * axis and then turned 1.25 degrees counter-clockwise and moved 3.4 m east
 * (TURN, SHIFT): in the lidar the truss centres run from x = 0.25 at y = +144
 * to x = 6.5 at y = -144 and the roof edges give the same line, and in that
 * axis the four quarters agree within 0.5 m. (The first version took that
 * offset with the wrong sign and stood 3.4 m too far west, unturned.)
 * z = 0 is the street, flat all round (lidar and Mapterhorn). Elevation 0.
 *
 * Measured, USGS 3DEP lidar TX_Coastal_B1_2018 (2018 flight), 0.5 m grid,
 * median of the four mirrored quarters, metres above the street:
 * - truss decks |x| 52.3 to 64.2, top 69.3, |y| to 151;
 * - retractable panels to |x| 60.5, |y| 74: 82.2 on the axis, 75.4 at the
 *   edge, valleys centred at |y| 13.1, 28.6, 43.8, 59.2, 0.3 m deep on the axis and
 *   2.3 m at the edge; rounded ends from |y| 70;
 * - end vaults |y| 74 to 101.5: 71.8 on the axis, 66.9 at the trusses;
 * - end blocks 54.6; facade |y| 131.7 with a roof strip at 46.0; stair shafts
 *   |x| 51.4 to 65.2, |y| to 142.8, 50.0; corner towers |x| to 81.5, 54.8;
 * - sideline roofs: a circle of radius 166.1 m centred 53.6 m across the
 *   axis, 57.1 at y = 0 falling to 51.5 at |y| 96, 0.9 m lower at the edge;
 * - terrace behind the pale side walls 40.4, wall top 43.5; ramp canopies
 *   33.3 and their plan.
 * Measured by fitting a camera to photo n1 (15 lidar points, 2 to 5 px of
 * 2212, about 0.5 m) and drawing the planes over it: balcony slabs at 30, 20.5 and
 * 9.5 m, the glass bay |y| < 8.7, the balconies to 37, the recess to 52, the
 * strip windows, the ramp levels and their slope, the truss posts (pairs
 * 5.6 m wide every 15.55 m) with bottoms leaning 2.4 m in, the end facade's
 * storeys and bays.
 *
 * Published (Wikipedia, "NRG Stadium"): dates, architects, the panels split
 * at the 50-yard line, ten tri-chord trusses on rails on two supertrusses.
 * The name went back to Reliant Stadium in August 2026
 * (https://www.businesswire.com/news/home/20260415537284/en/).
 *
 * Photos (Wikimedia Commons), compared against the renders:
 * - n1 "NRG Stadium, Houston, Texas, United States.jpg", U.S. Customs and
 *   Border Protection, public domain (2017, aerial from the north-west);
 * - "170131-H-NI589-0597.jpg", CBP Photography, public domain (2017, an end
 *   facade head-on);
 * - "NRG Park in Houston, Texas (The 2026 Houston Livestock Show and
 *   Rodeo).jpg", Alexis Doine, CC0 (2026, north end);
 * - "Reliant Stadium Aerial.JPG", LoneStarMike, CC BY-SA 3.0 (2009, above);
 * - "Nrgstadium0.jpg" and "NRGStadium1.jpg", WhisperToMe, CC0 (2018, the
 *   Kirby Drive side; the north end and the truss tips);
 * - "Reliant Stadium (3436384600).jpg", Mark Hodgins, CC BY 2.0 (2009, the
 *   south end);
 * - "NRG Stadium SBLI Outside.jpg", VOA News, B Allen, public domain (2017).
 *
 * Estimated: the east side, which no photo found shows, is the west side's
 * mirror (plan and heights agree in the lidar); depth of the balconies
 * (8 m); inner ramp flights; glazing bars at about half their real number;
 * doors behind the ramps and at the ends; every second panel joint. Colours
 * from the photos: blue-grey metal panels, warm precast, green-grey glass.
 *
 * Left out: name signs (the nrg signs came down in April 2026 and no open
 * photo shows the new ones; the roof lettering likewise), banners and event
 * graphics, light masts, gate canopies and ticket buildings (freestanding), planters,
 * the pedestrian bridge, seats and the field.
 */
import { Part, cross, sub, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

type XY = [number, number]
const unit = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]

// The stadium's own axis in the placement's frame (bearing 0): turned 1.25
// degrees counter-clockwise, its centre 3.4 m east of the anchor (lidar).
const TURN = (1.25 * Math.PI) / 180, SHIFT = 3.4

// Measured dimensions in the stadium's axis (header).
const DECK = 69.3, TX0 = 52.3, TX1 = 64.2, TEND = 151
const PHW = 60.5, PE = 75.1, PC = 82.2, PY = 74
const EHW = 52.6, EE = 66.9, EC = 71.8, EY1 = 101.5, SKIRT = 61.6
const BLOCK = 54.6, FRONT = 46, YF = 131.7
const SETG = 3, LENS = 101
const edgeR = (y: number) => -53.6 + Math.sqrt(166.1 ** 2 - y * y)
const roofZ = (y: number) => 57.1 - 5.3 * (y / 96) ** 2
/** Ring points of the sideline curve: every wall, slab and roof strip shares them. */
const RY = [0, 8.7, 14.3, 20, 28.5, 37, 44.5, 52, 58, 64, 73, 82, 91, LENS]
const edge = (y: number) => {
  for (let i = 1; i < RY.length; i++) if (y <= RY[i] + 1e-9) { const a = RY[i - 1], b = RY[i], t = (y - a) / (b - a); return edgeR(a) + (edgeR(b) - edgeR(a)) * t }
  return edgeR(y)
}
/** Outer line of the pale side walls, from the tower to the glass. */
const wallX = (y: number) => (y <= 64 ? edge(y) - 2.8 : 76.5 + ((118 - y) / 54) * (edge(64) - 2.8 - 76.5))
const archZ = (x: number, hw: number, e: number, c: number) => { const s = c - e, R = (hw * hw + s * s) / (2 * s); return c - R + Math.sqrt(R * R - x * x) }

export function build(detail: boolean) {
  const D = detail
  const panel = new Part(), stone = new Part(), win = new Part(), white = new Part(), roof = new Part(), dark = new Part()
  // ---- emission: mirror (mx, my), then the stadium's axis -> placement frame
  let mx = 1, my = 1
  const c = Math.cos(TURN), s = Math.sin(TURN)
  const T = ([x, y, z]: V3): V3 => [SHIFT + x * mx * c - y * my * s, x * mx * s + y * my * c, z]
  const TN = ([x, y, z]: V3): V3 => [x * mx * c - y * my * s, x * mx * s + y * my * c, z]
  /** A convex polygon facing `hint`. */
  const face = (p: Part, P: V3[], hint: V3, ns?: V3[]) => {
    const n: V3 = [0, 0, 0]
    for (let i = 1; i < P.length - 1; i++) { const g = cross(sub(P[i], P[0]), sub(P[i + 1], P[0])); n[0] += g[0]; n[1] += g[1]; n[2] += g[2] }
    let o = P.map((_, i) => i)
    if (dot(n, hint) * mx * my < 0) o = o.reverse()
    const Q = o.map((i) => T(P[i])), N = ns && o.map((i) => unit(TN(ns[i])))
    for (let i = 1; i < Q.length - 1; i++) {
      if (Math.hypot(...cross(sub(Q[i], Q[0]), sub(Q[i + 1], Q[0]))) < 1e-6) continue
      p.tri(Q[0], Q[i], Q[i + 1], undefined, undefined, undefined, N && [N[0], N[i], N[i + 1]])
    }
  }
  /** A closed convex solid between two matching rings; `open` drops the first ring's cap. */
  const solid = (p: Part, A: V3[], B: V3[], o: { a?: boolean; b?: boolean; pb?: Part; na?: V3[]; nb?: V3[] } = {}) => {
    const k = A.length, m: V3 = [0, 0, 0]
    for (const q of [...A, ...B]) for (let i = 0; i < 3; i++) m[i] += q[i] / (2 * k)
    const out = (P: V3[]): V3 => { const g: V3 = [0, 0, 0]; for (const q of P) for (let i = 0; i < 3; i++) g[i] += q[i] / P.length; return sub(g, m) }
    for (let i = 0; i < k; i++) { const j = (i + 1) % k, P = [A[i], A[j], B[j], B[i]]; face(p, P, out(P), o.na && [o.na[i], o.na[j], o.nb![j], o.nb![i]]) }
    if (o.a !== false) face(p, A, out(A), o.na)
    if (o.b !== false) face(o.pb ?? p, B, out(B), o.nb)
  }
  const at = (r: XY[], z: number): V3[] => r.map(([x, y]) => [x, y, z])
  const prism = (p: Part, r: XY[], z0: number, z1: number, top: Part = p) => solid(p, at(r, z0), at(r, z1), { a: z0 > 0.01, pb: top })
  /** A round column from the ground into the slab over it, smooth-shaded. */
  const column = (x: number, y: number, r: number, z: number, n = D ? 10 : 6) => {
    const c = Array.from({ length: n }, (_, i): XY => [Math.cos((2 * Math.PI * (i + 0.5)) / n), Math.sin((2 * Math.PI * (i + 0.5)) / n)]), N = c.map(([a, b]): V3 => [a, b, 0])
    solid(white, c.map(([a, b]): V3 => [x + a * r, y + b * r, 0]), c.map(([a, b]): V3 => [x + a * r, y + b * r, z]), { a: false, b: false, na: N, nb: N })
  }
  const box = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, top: Part = p) => prism(p, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], z0, z1, top)
  /** A box without the hidden faces named in `skip` (w e s n b t): bars that stand against a wall or end inside a frame. */
  const trim = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, skip: string) => {
    const has = (k: string) => !skip.includes(k)
    if (has('w')) face(p, [[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]], [-1, 0, 0])
    if (has('e')) face(p, [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], [1, 0, 0])
    if (has('s')) face(p, [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [0, -1, 0])
    if (has('n')) face(p, [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], [0, 1, 0])
    if (has('b')) face(p, [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], [0, 0, -1])
    if (has('t')) face(p, [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [0, 0, 1])
  }
  /** A square bar from a to b: `w` wide across, `h` along `up`. */
  const bar = (p: Part, a: V3, b: V3, w: number, h = w, up: V3 = [0, 0, 1], caps = true) => {
    const d = unit(sub(b, a)), r = unit(cross(d, up)), u = cross(r, d)
    const R = (q: V3): V3[] => ([[-1, -1], [1, -1], [1, 1], [-1, 1]] as XY[]).map(([i, j]) => [0, 1, 2].map((k) => q[k] + (i * w * r[k] + j * h * u[k]) / 2) as V3)
    // thin bars share rounded corner normals: soft edges, and half the vertices
    const N = (e: number): V3[] => ([[-1, -1], [1, -1], [1, 1], [-1, 1]] as XY[]).map(([i, j]) => [0, 1, 2].map((k) => i * r[k] + j * u[k] + (caps ? 0.5 * e * d[k] : 0)) as V3)
    solid(p, R(a), R(b), { a: caps, b: caps, ...(Math.max(w, h) < (D ? 0.81 : 1.35) ? { na: N(-1), nb: N(1) } : {}) })
  }
  /** A glazing bar on a wall: back corners A,B and front corners, front face along n; a back only where it stands `free`, no ends. */
  const strip = (p: Part, ring: V3[], end: V3[], n: V3, t: V3, free = false) => {
    const N: V3[] = [[-t[0], -t[1], -t[2]], sub(n, t), [n[0] + t[0], n[1] + t[1], n[2] + t[2]], t]
    for (let k = 0; k < 3; k++) face(p, [ring[k], ring[k + 1], end[k + 1], end[k]], k === 1 ? n : k ? t : N[0], [N[k], N[k + 1], N[k + 1], N[k]])
    if (free) face(p, [ring[3], ring[0], end[0], end[3]], [-n[0], -n[1], -n[2]])
  }
  const quarters = (f: () => void) => { for (const [i, j] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) { mx = i; my = j; f() } mx = my = 1 }
  const ends = (f: () => void) => { for (const j of [1, -1]) { my = j; f() } my = 1 }
  const sides = (f: () => void) => { for (const i of [1, -1]) { mx = i; f() } mx = 1 }

  // -------------------------------------------------------------------------
  // Retractable fabric panels, closed: flat crests between V valleys.
  // The profile along y: [y, dip share].
  const prof: XY[] = [[0, 0], [9.2, 0], [12.4, 1], [13.9, 1], [17.4, 0], [24.4, 0], [27.8, 1], [29.3, 1], [32.9, 0], [40, 0], [43, 1], [44.6, 1], [48.2, 0], [55.2, 0], [58.4, 1], [59.9, 1], [63.4, 0], [70.2, 0]]
  const dip = (x: number) => 0.3 + 2.3 * Math.abs(x / PHW) ** 2.5
  const pz = (x: number, f: number) => archZ(x, PHW, PE, PC) - f * dip(x)
  // the nose at each end panel's outer edge
  const nose: XY[] = [[71.3, 1.2], [72.6, 3.4], [73.5, 6.2], [PY, 9.8]]
  ends(() => {
    const K = D ? 20 : 10, xs = Array.from({ length: K + 1 }, (_, i) => -PHW + (2 * PHW * i) / K)
    const lines: ((x: number) => V3)[] = prof.map(([y, f]) => (x: number) => [x, y, pz(x, f)] as V3)
    const N = D ? nose : [nose[1], nose[3]]
    for (const [y, d] of N) lines.push((x) => [x, y, Math.max(68.2, archZ(x, PHW, PE, PC) - d * (0.72 + 0.28 * (1 - (x / PHW) ** 2)))])
    lines.push((x) => [x, PY, Math.abs(x) > 60 ? 67.9 : 65.5])
    const slope = (x: number) => (archZ(x + 0.1, PHW + 1, PE, PC) - archZ(x - 0.1, PHW + 1, PE, PC)) / 0.2
    for (let j = 0; j + 1 < lines.length; j++) for (let i = 0; i < K; i++) {
      const P = [lines[j](xs[i]), lines[j](xs[i + 1]), lines[j + 1](xs[i + 1]), lines[j + 1](xs[i])]
      const last = j === lines.length - 2
      const g = unit(cross(sub(P[1], P[0]), sub(P[3], P[0])))
      const ny = last ? 1 : g[1] / Math.max(0.05, g[2]), nz = last ? 0.02 : 1
      face(white, P, [0, last ? 1 : 0.2, last ? 0 : 1], [0, 1, 1, 0].map((q) => [-slope(xs[i + q] * 0.995) * nz, ny, nz] as V3))
    }
    // the flat outer ends of the panels, standing on the rail
    for (const sx of [-1, 1]) for (let j = 0; j + 2 < lines.length; j++) {
      const a = lines[j](sx * PHW), b = lines[j + 1](sx * PHW)
      face(white, [[a[0], a[1], DECK - 0.4], [b[0], b[1], DECK - 0.4], b, a], [sx, 0, 0])
    }
    if (D) {
      // the ridge seam and the lines of the crossing trusses under the crests
      for (const [y0, f0, y1, f1] of prof.slice(0, -1).map((p, i) => [...p, ...prof[i + 1]])) bar(panel, [0, y0, pz(0, f0) + 0.03], [0, y1, pz(0, f1) + 0.03], 0.35, 0.3, [0, 0, 1], false)
      for (const y of [9.2, 17.4, 24.4, 32.9, 40, 48.2, 55.2, 63.4, 70.2]) for (let i = 0; i < K; i += 2) bar(panel, [xs[i], y, pz(xs[i], 0)], [xs[i + 2], y, pz(xs[i + 2], 0)], 0.32, 0.34, [0, 0, 1], i === 0 || i === K - 2)
    }
  })
  { // the seam between the two panels at the 50-yard line
    const K = D ? 20 : 10
    for (let i = 0; i < K; i++) { const a = -PHW + (2 * PHW * i) / K, b = -PHW + (2 * PHW * (i + 1)) / K; bar(panel, [a, 0, pz(a, 0) + 0.1], [b, 0, pz(b, 0) + 0.1], D ? 0.7 : 1.2, 0.6) }
  }

  // -------------------------------------------------------------------------
  // Fixed end vaults, their fabric fronts and the panel wall under them.
  ends(() => {
    const K = D ? 20 : 10, xs = Array.from({ length: K + 1 }, (_, i) => -EHW + (2 * EHW * i) / K)
    const z = (x: number, f: number) => archZ(x, EHW, EE, EC) - f * (0.4 + 0.8 * (x / EHW) ** 2)
    const L: ((x: number) => V3)[] = ([[72.5, 0], [85.2, 0], [89.6, 1], [94.2, 0], [99.6, 0]] as XY[]).map(([y, f]) => (x: number) => [x, y, z(x, f)] as V3)
    L.push((x) => [x, 101, z(x, 0) - 1], (x) => [x, EY1, z(x, 0) - 3.2], (x) => [x, EY1, SKIRT])
    for (let j = 0; j + 1 < L.length; j++) for (let i = 0; i < K; i++) {
      const P = [L[j](xs[i]), L[j](xs[i + 1]), L[j + 1](xs[i + 1]), L[j + 1](xs[i])]
      face(white, P, [0, j > 3 ? 1 : 0, j > 5 ? 0 : 1])
    }
    box(panel, -EHW, EHW, 100.4, 101.75, BLOCK - 0.3, SKIRT + 0.15)
    if (D) for (let i = 1; i < K; i++) bar(panel, [xs[i], EY1, SKIRT + 0.1], [xs[i], EY1, z(xs[i], 0) - 3.2], 0.22, 0.2, [0, 1, 0], false)
  })

  // -------------------------------------------------------------------------
  // Supertrusses: a 12 m deck carrying the rails, two faces of paired posts
  // with diagonals leaning in to the bottom chords, cantilevered past the ends.
  const pairs = Array.from({ length: 10 }, (_, k): XY => [2.4 + 15.55 * k, 8 + 15.55 * k])
  const chordZ = (y: number) => 55.7 + Math.max(0, y - 131.7) * 0.31
  const TOP = 67.7
  sides(() => {
    trim(white, TX0, TX1, 50, TEND, TOP, DECK, 'st'); trim(white, TX0, TX1, -50, 50, TOP, DECK, 'nst'); trim(white, TX0, TX1, -TEND, -50, TOP, DECK, 'nt')
    for (const [a, b] of [[-TEND, -50], [-50, 50], [50, TEND]]) trim(roof, TX0, TX1, a, b, TOP, DECK, 'wesnb')
    // the fabric wall closing the roof behind the truss
    box(panel, TX0 + 0.1, 60.4, 0.15 - EY1, EY1 - 0.15, 51, TOP + 0.1)
  })
  const post = (a: V3, b: V3, w: number, lace: boolean) => {
    if (!lace) return bar(white, a, b, w, 0.7, [1, 0, 0], false)
    // a laced post: two rails and a zigzag between them
    const r = w / 2 - 0.14
    for (const d of [-r, r]) bar(white, [a[0], a[1] + d, a[2]], [b[0], b[1] + d, b[2]], 0.3, 0.5, [1, 0, 0], false)
    const n = Math.max(2, Math.round((b[2] - a[2]) / 3.1))
    for (let i = 0; i < n; i++) { const P = (t: number, d: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + d, a[2] + (b[2] - a[2]) * t]; bar(white, P(i / n, i % 2 ? r : -r), P((i + 1) / n, i % 2 ? -r : r), 0.2, 0.24, [1, 0, 0], false) }
  }
  quarters(() => {
    const X = (z: number, inner: boolean) => { const t = (TOP - z) / (TOP - 55.7); return inner ? TX0 + 0.6 + 2.4 * t : TX1 - 0.6 - 2.4 * t }
    const foot = (y: number) => (y < 97 ? roofZ(y) - 0.3 : chordZ(y))
    for (const inner of [false, true]) {
      pairs.forEach(([yi, yo], k) => {
        const free = k >= 6
        if (inner && !free) return
        const big = k === 6
        for (const y of [yi, yo]) { const z = foot(y); post([X(z, inner), y, z], [X(TOP, inner), y, TOP + 0.1], big ? 1.7 : D ? (inner ? 0.8 : 1.15) : 1.3, D && !big && !inner) }
        const zi = foot(yi), zo = foot(yo), zm = 62.6
        if (D) {
          bar(white, [X(zm, inner), yi, zm], [X(zm, inner), yo, zm], 0.7, 0.4)
          if (free) { bar(white, [X(zo, inner), yo, zo + 0.3], [X(zm, inner), yi, zm], 0.32); bar(white, [X(zm, inner), yo, zm], [X(TOP, inner), yi, TOP], 0.32) }
          else bar(white, [X(zi, inner), yi, zi + 0.3], [X(zm, inner), yo, zm], 0.32)
        }
        // the long diagonals between the pairs
        const nx = pairs[k + 1]
        if (nx && (D || !inner)) { const [ya, yb] = k < 6 ? [nx[0], yo] : [yo, nx[0]], zb = foot(yb); bar(white, [X(TOP, inner), ya, TOP], [X(zb, inner), yb, zb + 0.4], D ? 0.5 : 0.8, D ? 0.5 : 0.8, [0, 0, 1], D) }
      })
      // the free bottom chord and the end frame
      const cy = [100.6, 116.9, 131.7, 149.6]
      for (let i = 0; i < 3; i++) { const a = chordZ(cy[i]), b = chordZ(cy[i + 1]); bar(white, [X(a, inner), cy[i], a], [X(b, inner), cy[i + 1] + (i === 2 ? 0 : 0.2), b], 1.1, 1, [0, 0, 1], D || i !== 1) }
      const ze = chordZ(149.4); bar(white, [X(ze, inner), 149.4, ze], [X(TOP, inner), 150.4, TOP + 0.1], 0.8)
      // top chord under the deck's edge
      if (D) bar(white, [inner ? TX0 + 0.5 : TX1 - 0.5, inner ? 101 : 0, TOP - 0.25], [inner ? TX0 + 0.5 : TX1 - 0.5, TEND - 0.3, TOP - 0.25], 0.7, 0.9)
    }
    // ties and crosses between the two faces of the free end
    for (const y of D ? [111.3, 116.9, 126.8, 132.4, 142.4, 149.4] : [116.9, 132.4, 149.4]) { const z = chordZ(y); bar(white, [X(z, true), y, z], [X(z, false), y, z], D ? 0.5 : 0.9, D ? 0.5 : 0.9, [0, 0, 1], false) }
    if (D) {
      for (const [a, b] of [[116.9, 126.8], [132.4, 142.4]]) bar(white, [X(chordZ(a), true), a, chordZ(a)], [X(chordZ(b), false), b, chordZ(b)], 0.32, 0.32, [0, 0, 1], false)
      const ze = chordZ(149.4); bar(white, [X(ze, true), 149.4, ze], [X(TOP, false), 150.4, TOP], 0.35, 0.35, [0, 0, 1], false); bar(white, [X(ze, false), 149.4, ze], [X(TOP, true), 150.4, TOP], 0.35, 0.35, [0, 0, 1], false)
      for (let y = 106; y < 151; y += 5.2) bar(white, [TX0 + 0.4, y, TOP - 0.3], [TX1 - 0.4, y, TOP - 0.3], 0.35, 0.7, [0, 0, 1], false)
      // the rails and edge kerbs the panels run on, and the handrails
      for (const x of [54.4, 60.2]) bar(white, [x, 73, DECK + 0.22], [x, TEND - 1.2, DECK + 0.22], 0.7, 0.5)
      for (const x of [TX0 + 0.15, TX1 - 0.15]) {
        const y0 = x < 60 ? 75 : 0
        bar(white, [x, y0, DECK + 1.05], [x, TEND - 0.1, DECK + 1.05], 0.14)
        for (let y = y0; y < TEND; y += 7.5) bar(white, [x, y + 0.1, DECK - 0.1], [x, y + 0.1, DECK + 1.05], 0.13, 0.13, [0, 1, 0], false)
      }
      box(roof, 54.2, 57.2, 144.6, 147.2, DECK - 0.2, DECK + 1.1)
    }
    // the concrete pylon that carries the truss
    box(stone, 55.6, 60.8, 104.2, 108.6, BLOCK - 0.2, TOP + 0.2)
  })

  // -------------------------------------------------------------------------
  // End blocks and facades.
  /** Mullions on a flat wall facing +y at `y`: vertical bars at xs, horizontal at zs. */
  const grid = (xs: number[], zs: number[], x0: number, x1: number, z0: number, z1: number, y: number, w = 0.2, p = 0.16) => {
    for (const x of xs) { const R = (z: number): V3[] => [[x - w / 2, y - 0.06, z], [x - w / 2, y + p, z], [x + w / 2, y + p, z], [x + w / 2, y - 0.06, z]]; strip(white, R(z0), R(z1), [0, 1, 0], [1, 0, 0]) }
    for (const z of zs) { const R = (x: number): V3[] => [[x, y - 0.06, z - w / 2], [x, y + p * 0.7, z - w / 2], [x, y + p * 0.7, z + w / 2], [x, y - 0.06, z + w / 2]]; strip(white, R(x0), R(x1), [0, 1, 0], [0, 0, 1]) }
  }
  const seq = (a: number, b: number, n: number) => Array.from({ length: n - 1 }, (_, i) => a + ((b - a) * (i + 1)) / n)
  ends(() => {
    box(panel, -64, 64, 101.2, 119.7, 0, BLOCK, roof)
    box(panel, -34, 34, 119.7, 122.5, 0, BLOCK, roof)
    // the upper wall over the glass, and its roof strip
    box(panel, -47.7, 47.7, 119.5, YF, 38.2, FRONT, roof)
    const COL = [6.4, 19.2, 33.9], bays = [-33.9, -19.2, -6.4, 6.4, 19.2, 33.9]
    // the glass body between the wing balconies
    trim(win, -34.2, 34.2, 119.5, YF - 0.3, 19.6, 38.3, 'sbt')
    for (const x of bays) trim(white, x - 0.4, x + 0.4, YF - 0.5, YF + 0.1, 19.6, 38.3, 'sb')
    box(white, -47.7, 47.7, 124.6, YF + 0.2, 28.5, 29.9)
    box(white, -47.7, 47.7, 124.6, YF + 0.2, 18.4, 20.1)
    box(white, -47.7, 47.7, 124.6, YF + 0.2, 8.9, 10.3)
    // set-back walls: glass on the balconies and the middle storey, dark behind the ground columns
    trim(win, -47.7, 47.7, 119.5, 125.2, 9, 38.3, 'swebt')
    trim(dark, -47.7, 47.7, 119.5, 126, 0, 9, 'swebt')
    for (const x of COL) for (const m of [-1, 1]) column(m * x, 130.6, 0.75, 18.6)
    // the strip window
    trim(win, -34.2, 34.2, YF - 0.2, YF + 0.12, 40.1, 42.1, 's')
    if (D) {
      box(white, -34.6, 34.6, YF - 0.1, YF + 0.24, 42.05, 42.35); box(white, -34.6, 34.6, YF - 0.1, YF + 0.24, 39.85, 40.15)
      for (const x of [-34.4, ...bays.slice(1, 5), 34.4]) box(white, x - 0.2, x + 0.2, YF - 0.1, YF + 0.22, 40, 42.2)
      const xs = bays.slice(0, 5).flatMap((a, i) => seq(a, bays[i + 1], i % 4 === 0 ? 6 : 5))
      grid(xs, [...seq(29.9, 38.2, 5)], -34, 34, 29.8, 38.3, YF - 0.3); grid(xs, [...seq(20.1, 28.5, 5)], -34, 34, 20, 28.6, YF - 0.3)
      grid(bays.slice(0, 5).flatMap((a, i) => [a, ...seq(a, bays[i + 1], 3)]).concat(33.9, -40.8, 40.8), seq(10.3, 18.4, 4), -47.6, 47.6, 10.2, 18.5, 125.2)
      for (const m of [-1, 1]) for (const [z0, z1] of [[20, 28.6], [29.8, 38.3]]) {
        const a = m > 0 ? 34.3 : -47.6
        grid([a + 3.3, a + 6.6, a + 9.9], seq(z0, z1, 4), a, a + 13.3, z0, z1, 125.2)
      }
      // balcony and storey rails
      for (const [z, a, b] of [[29.9, 34.6, 47.6], [20.1, 34.6, 47.6], [29.9, -47.6, -34.6], [20.1, -47.6, -34.6], [10.3, -47.6, 47.6]]) {
        box(white, a, b, YF - 0.1, YF + 0.06, z + 1, z + 1.16)
        const n = Math.round((b - a) / 3.3); for (let i = 0; i <= n; i++) { const x = a + 0.08 + ((b - a - 0.16) * i) / n; bar(white, [x, YF - 0.02, z - 0.05], [x, YF - 0.02, z + 1.05], 0.14, 0.14, [0, 1, 0], false) }
      }
      // doors behind the ground columns
      for (const x of [-26.5, -12.8, 0, 12.8, 26.5]) { box(white, x - 3.4, x + 3.4, 125.9, 126.25, 0, 3.5); for (let i = 0; i < 4; i++) box(win, x - 3.05 + i * 1.55, x - 1.6 + i * 1.55, 126.1, 126.36, 0, 3.1) }
      // the louvred wall behind the roof strip
      box(dark, -33, 33, 122.4, 122.62, 46.4, 52)
      for (let i = 0; i < 9; i++) trim(panel, -33, 33, 122.5, 122.85, 46.7 + i * 0.6, 46.95 + i * 0.6, 'swe')
      for (const x of [-33.2, -19.8, -6.6, 6.6, 19.8, 33.2]) box(panel, x - 0.25, x + 0.25, 122.3, 122.95, 46, 52.3)
      box(panel, -33.4, 33.4, 122.3, 122.95, 51.9, 52.3)
      // panel joints
      for (const z of [43.9]) trim(roof, -47.5, 47.5, YF - 0.1, YF + 0.07, z - 0.08, z + 0.08, 's')
      for (let x = -42.4; x < 43; x += 6.4) if (Math.abs(x) > 0) box(roof, x - 0.07, x + 0.07, YF - 0.1, YF + 0.065, 42.5, 45.9)
      for (const x of [-44, 44]) box(roof, x - 1.2, x + 1.2, 107, 109.4, BLOCK - 0.1, BLOCK + 1.3)
    }
    // the roof edge
    for (const m of [-1, 1]) box(panel, m > 0 ? 47.3 : -47.9, m > 0 ? 47.9 : -47.3, 119.7, YF, 0, BLOCK)
  })
  quarters(() => {
    // corner tower
    box(panel, 47.5, 81.5, 118, YF, 0, 54.8, roof)
    // the stair shaft in front of it, its slot with a landing per half storey
    const [a, b, y0, y1] = [51.4, 65.2, YF - 0.3, 142.8], sa = 56.6, sb = 60, zs = 4, ze = 42.4, yb = y1 - 1.6
    if (!D) { box(stone, a, b, y0, y1, 0, 50); trim(win, sa, sb, y1 - 0.1, y1 + 0.25, zs, ze, 's') }
    if (D) {
      box(stone, a, sa, y0, y1, 0, 50); box(stone, sb, b, y0, y1, 0, 50)
      box(stone, sa, sb, y0, yb, 0, 50); box(stone, sa, sb, yb - 0.1, y1, 0, zs); box(stone, sa, sb, yb - 0.1, y1, ze, 50)
      trim(dark, sa, sb, yb - 0.05, yb + 0.1, zs, ze, 'swebt')
      const n = 15, h = (ze - zs) / n
      for (let i = 0; i < n; i++) {
        if (i) trim(stone, sa, sb, yb, y1 - 0.12, zs + i * h - 0.35, zs + i * h + 0.35, 'wes')
        const z = zs + i * h + 0.35, up = i % 2 === 0
        bar(panel, [up ? sa : sb, yb + 0.7, z], [up ? sb : sa, yb + 0.7, z + h - 0.7], 0.8, 0.3)
      }
      // parapet and roof hatch
      for (const [p, q, r, t] of [[a, b, y1 - 0.5, y1], [a, a + 0.5, YF, y1 - 0.5], [b - 0.5, b, YF, y1 - 0.5]]) box(stone, p, q, r, t, 49.9, 50.7)
      // the precast joints, every second one
      for (let z = 6.4; z < 49; z += 6.2) {
        for (const [p, q] of [[a, sa], [sb, b]]) trim(panel, p + (p === a ? -0.07 : 0.1), q + (q === b ? 0.07 : -0.1), y1 - 0.1, y1 + 0.07, z - 0.08, z + 0.08, 's')
        trim(panel, b - 0.1, b + 0.07, YF, y1 + 0.07, z - 0.08, z + 0.08, 'w'); trim(panel, a - 0.07, a + 0.1, YF, y1 + 0.07, z - 0.08, z + 0.08, 'e')
      }
      // tower joints, the ribbed slot in its side, its roof edge and plant
      for (let z = 6.6; z < 54; z += 6) {
        trim(roof, 65.3, 81.57, YF - 0.1, YF + 0.07, z - 0.08, z + 0.08, 's'); trim(roof, 81.4, 81.57, 128.7, YF + 0.07, z - 0.08, z + 0.08, 'w'); trim(roof, 81.4, 81.57, 117.93, 121.7, z - 0.08, z + 0.08, 'w')
      }
      for (const x of [70.7, 76.1]) box(roof, x - 0.07, x + 0.07, YF - 0.1, YF + 0.065, 0, 54.7)
      box(roof, 81.3, 81.75, 122, 128.4, 5, 51); for (const y of [122, 124.1, 126.2, 128.3]) box(panel, 81.4, 81.95, y - 0.2, y + 0.2, 4.8, 51.2)
      for (const [p, q, r, t] of [[64.4, 81.5, YF - 0.5, YF], [81, 81.5, 118, YF - 0.5], [64.4, 81, 118, 118.5]]) box(panel, p, q, r, t, 54.7, 55.4)
      for (const [x, y] of [[69, 122], [72.5, 122], [76, 122.4]]) box(roof, x - 1, x + 1, y - 1, y + 1, 54.7, 56)
    }
    // the block between the tower and the sideline roof, and the plant beside it
    box(panel, 63.8, 71, 99.4, 110.2, 40, 51, roof)
    box(roof, 66.4, 73.6, 112, 116.4, 40.3, D ? 42.6 : 43)
  })

  // -------------------------------------------------------------------------
  // Sidelines: the bowed roof, its white lip, the glass wall and what is
  // open below it, the pale walls toward the corners.
  const bottom = (y: number) => (y < 8.7 ? 0 : y < 37 ? 30.4 : 40)
  const BACK = 11
  const segs = RY.slice(1).map((b, i) => [RY[i], b, (RY[i] + b) / 2])
  /** A strip of balcony slab following the curve from the glass bay to its open end at y = 37, `o0`..`o1` metres inside the roof edge. */
  const arcBox = (p: Part, y0: number, y1: number, o0: number, o1: number, z0: number, z1: number) => {
    const a = edge(y0), b = edge(y1)
    for (const [z, u] of [[z0, -1], [z1, 1]]) face(p, [[a - o1, y0, z], [a - o0, y0, z], [b - o0, y1, z], [b - o1, y1, z]], [0, 0, u])
    face(p, [[a - o0, y0, z0], [b - o0, y1, z0], [b - o0, y1, z1], [a - o0, y0, z1]], [y1 - y0, a - b, 0])
    if (y0 === 8.7) face(p, [[a - o1, y0, z0], [a - o0, y0, z0], [a - o0, y0, z1], [a - o1, y0, z1]], [0, -1, 0])
    if (y1 === 37) face(p, [[b - o1, y1, z0], [b - o0, y1, z0], [b - o0, y1, z1], [b - o1, y1, z1]], [0, 1, 0])
  }
  quarters(() => {
    for (const [y0, y1, ym] of segs) {
      const e0 = edge(y0), e1 = edge(y1), z0 = roofZ(y0), z1 = roofZ(y1), out: V3 = [y1 - y0, e0 - e1, 0]
      const R = (o: number, d: number): [V3, V3] => [[e0 - o, y0, z0 - 0.9 - d], [e1 - o, y1, z1 - 0.9 - d]]
      // roof, falling a little to the edge
      face(roof, [[60, y0, z0], [e0, y0, z0 - 0.9], [e1, y1, z1 - 0.9], [60, y1, z1]], [0, 0, 1])
      // the lip: upright, then curving in to the glass
      const L = D ? [R(0, 0), R(0.25, 2.2), R(1.3, 3.3), R(SETG + 0.2, 4)] : [R(0, 0), R(0.4, 2.8), R(SETG + 0.2, 4)]
      for (let i = 0; i + 1 < L.length; i++) face(white, [L[i][0], L[i][1], L[i + 1][1], L[i + 1][0]], i ? [out[0], out[1], -20 * i] : out)
      const g0 = e0 - SETG, g1 = e1 - SETG, b = bottom(ym), h0 = z0 - 4.6, h1 = z1 - 4.6
      face(win, [[g0, y0, b], [g1, y1, b], [g1, y1, h1], [g0, y0, h0]], out)
      const w0 = wallX(y0), w1 = wallX(y1)
      if (ym > 8.7 && ym < 37) {
        // open balconies between the glass bay and the walls
        arcBox(white, y0, y1, SETG - 0.25, BACK + 0.3, 28.9, 30.4)
        arcBox(white, y0, y1, SETG - 0.1, BACK + 0.3, 19.5, 20.9); arcBox(white, y0, y1, SETG - 0.1, BACK + 0.3, 8.8, 10.2)
        const stoneBack = ym > 28.5, hs = stoneBack ? 20 : 0
        if (hs) face(stone, [[e0 - BACK, y0, 0], [e1 - BACK, y1, 0], [e1 - BACK, y1, hs], [e0 - BACK, y0, hs]], out)
        face(win, [[e0 - BACK, y0, hs], [e1 - BACK, y1, hs], [e1 - BACK, y1, 29], [e0 - BACK, y0, 29]], out)
      } else if (ym > 37 && ym < 52) {
        face(white, [[g0, y0, 40], [g1, y1, 40], [e1 - BACK, y1, 40], [e0 - BACK, y0, 40]], [0, 0, -1])
        face(win, [[e0 - BACK, y0, 0], [e1 - BACK, y1, 0], [e1 - BACK, y1, 40], [e0 - BACK, y0, 40]], out)
      } else if (ym > 52) {
        // pale wall: panels above, precast below the ramps' canopy
        const up = ym < 64 ? 40 : 43.5, o2: V3 = [y1 - y0, w0 - w1, 0]
        face(stone, [[w0, y0, 0], [w1, y1, 0], [w1, y1, 31], [w0, y0, 31]], o2)
        face(panel, [[w0, y0, 31], [w1, y1, 31], [w1, y1, up], [w0, y0, up]], o2)
        if (ym < 64) face(white, [[w0, y0, 40], [w1, y1, 40], [w1 - 0.4, y1, 40], [w0 - 0.4, y0, 40]], [0, 0, 1])
      }
    }
    // floor behind the wall, the wall's inner face and top, on to the tower
    const WY = [64, 73, 82, 91, LENS, 118]
    for (let i = 0; i + 1 < WY.length; i++) {
      const [y0, y1] = [WY[i], WY[i + 1]], a = wallX(y0), b = wallX(y1), o: V3 = [y1 - y0, a - b, 0]
      if (y1 === 118) { face(stone, [[a, y0, 0], [b, y1, 0], [b, y1, 31], [a, y0, 31]], o); face(panel, [[a, y0, 31], [b, y1, 31], [b, y1, 43.5], [a, y0, 43.5]], o) }
      face(panel, [[a - 0.7, y0, 40.3], [b - 0.7, y1, 40.3], [b - 0.7, y1, 43.5], [a - 0.7, y0, 43.5]], [-o[0], -o[1], 0])
      face(panel, [[a - 0.7, y0, 43.5], [b - 0.7, y1, 43.5], [b, y1, 43.5], [a, y0, 43.5]], [0, 0, 1])
      face(roof, [[63, y0, 40.4], [a, y0, 40.4], [b, y1, 40.4], [63, y1, 40.4]], [0, 0, 1])
    }
    { const w = wallX(64); face(panel, [[w - 0.7, 64, 39.9], [w, 64, 39.9], [w, 64, 43.5], [w - 0.7, 64, 43.5]], [0, -1, 0]) }
    // the lens roof's end
    { const e = edge(LENS), z = roofZ(LENS); face(panel, [[60, LENS, 40], [e - SETG, LENS, 40], [e - SETG, LENS, z - 4.9], [60, LENS, z - 4.9]], [0, 1, 0]); face(white, [[60, LENS, z - 4.9], [e - SETG - 0.2, LENS, z - 4.9], ...(D ? [[e - 1.3, LENS, z - 4.2], [e - 0.25, LENS, z - 3.1]] : [[e - 0.4, LENS, z - 3.7]]) as V3[], [e, LENS, z - 0.9], [60, LENS, z]], [0, 1, 0]) }
    // return walls where the glass steps
    const ret = (p: Part, y: number, z0: number, z1: number, dir: number, o = SETG) => face(p, [[edge(y) - o, y, z0], [edge(y) - BACK, y, z0], [edge(y) - BACK, y, z1], [edge(y) - o, y, z1]], [0, dir, 0])
    ret(win, 8.7, 0, 30, 1); ret(win, 37, 30.4, 40, 1); ret(stone, 52, 0, 31, -1, 2.8); ret(panel, 52, 31, 40, -1, 2.8)
    // columns
    for (const [y, top] of [[20, 29], [35.9, 29], [50.4, 40.1]]) column(edge(y) - SETG - 1.2, y, 0.85, top)
    // the ribs across the roof, from the truss posts to the lip
    for (const [yi, yo] of pairs) for (const y of [yi, yo]) if (y < 97 && (D || y === yo)) {
      const e = edge(y) - 0.4, z = roofZ(y); bar(panel, [60.2, y, z + 0.15], [e, y, z - 0.75], D ? 0.5 : 0.9, D ? 0.6 : 0.5)
    }
    // glazing bars: uprights on the curve, floor lines along it
    const upright = (y: number, o: number, z0: number, z1: number, w: number, d: number, free = false) => {
      const i = Math.max(1, RY.findIndex((v) => y <= v + 1e-9)), t = unit([edge(RY[i]) - edge(RY[i - 1]), RY[i] - RY[i - 1], 0]), n: V3 = [t[1], -t[0], 0], x = edge(y) - o
      const P = (a: number, b: number): XY => [x + (t[0] * a * w) / 2 + n[0] * b, y + (t[1] * a * w) / 2 + n[1] * b]
      const r = [P(-1, -0.1), P(-1, d), P(1, d), P(1, -0.1)]
      strip(white, r.map((q): V3 => [...q, z0]), r.map((q): V3 => [...q, z1]), n, t, free)
    }
    const line = (y0: number, y1: number, o: number, z: number, w = 0.2, d = 0.12, free = false, cap = false) => {
      const e0 = edge(y0) - o, e1 = edge(y1) - o, a = z - w / 2, b = z + w / 2
      const R = (e: number, y: number): V3[] => [[e - 0.1, y, a], [e + d, y, a], [e + d, y, b], [e - 0.1, y, b]]
      strip(white, R(e0, y0), R(e1, y1), unit([y1 - y0, e0 - e1, 0]), [0, 0, 1], free)
      if (cap) { face(white, R(e0, y0), [0, -1, 0]); face(white, R(e1, y1), [0, 1, 0]) }
      if (free && y1 === 37) face(white, R(e1, y1), [0, 1, 0])
    }
    for (const y of D ? [8.7, 14.3, 20, 28.5, 37, 44.5, 52, 58, 64, 73, 82, 91] : [8.7, 20, 37, 52, 64, 82]) {
      const main = D ? 0.4 : 0.9
      upright(y, SETG, y < 8.8 ? 0.01 : y === 64 ? 43.45 : bottom(y - 0.1), roofZ(y) - 4.6, main, 0.2, y < 8.8 || y === 37)
    }
    if (D) {
      for (const [y0, y1, ym] of segs) {
        const n = Math.max(1, Math.round((y1 - y0) / 2.9))
        for (let i = 1; i < (ym < 8.7 ? n + 1 : n); i++) { const y = y0 + ((y1 - y0) * (ym < 8.7 ? i - 0.5 : i)) / n; upright(y, SETG, bottom(ym) || 0.01, roofZ(y) - 4.6, 0.18, 0.15) }
        const top = Math.min(roofZ(y0), roofZ(y1)) - 5.2
        for (let z = ym < 8.7 ? 2.4 : ym < 37 ? 32.9 : ym < 64 ? 42.6 : 45; z < top; z += 2.8) line(y0, y1, SETG, z)
        if (ym > 8.7 && ym < 37) {
          for (const z of [20.9, 10.2]) line(y0, y1, SETG, z + 1.1, 0.16, 0.06, true)
          for (const z of [20.9, 10.2]) for (const t of [0.05, 0.5]) { const y = y0 + (y1 - y0) * t; upright(y, SETG, z - 0.05, z + 1.05, 0.14, 0.05, true) }
          for (const [a, b] of ym > 28.5 ? [[20.8, 29]] : [[0.01, 8.9], [10.1, 19.6], [20.8, 29]]) { for (const t of [0, 0.5]) upright(y0 + (y1 - y0) * t + (t ? 0 : 0.15), BACK, a, b, 0.2, 0.15); line(y0, y1, BACK, (a + b) / 2, 0.2, 0.12, false, true); if (ym < 28.5 && b < 19) line(y0, y1, BACK, a + 3, 0.2, 0.12, false, true) }
        }
        if (ym > 37 && ym < 52) { for (const t of [0.03, 0.36, 0.69]) upright(y0 + (y1 - y0) * t, BACK, 0.01, 40, 0.2, 0.15); for (let z = 4; z < 40; z += 4) line(y0, y1, BACK, z, 0.2, 0.12, false, true) }
        if (ym > 52) { // strip window in the pale wall, and doors to the ramps
          const w0 = wallX(y0), w1 = wallX(y1), t = unit([w1 - w0, y1 - y0, 0]), n: V3 = [t[1], -t[0], 0], len = Math.hypot(w1 - w0, y1 - y0)
          const wb = (p: Part, a: number, b: number, z0: number, z1: number, d: number) => { const P = (s: number, o: number): XY => [w0 + t[0] * s + n[0] * o, y0 + t[1] * s + n[1] * o]
            const G = [P(a, -0.15), P(a, d), P(b, d), P(b, -0.15)], Z = (q: XY, z: number): V3 => [...q, z]
            if (b - a < 0.3) return strip(p, G.map((q) => Z(q, z0)), G.map((q) => Z(q, z1)), n, t)
            for (let k = 0; k < 3; k++) face(p, [Z(G[k], z0), Z(G[k + 1], z0), Z(G[k + 1], z1), Z(G[k], z1)], k === 1 ? n : [t[0] * (k - 1), t[1] * (k - 1), 0])
            for (const [z, u] of [[z0, -1], [z1, 1]]) face(p, G.map((q) => Z(q, z)), [0, 0, u])
          }
          if (y1 < 100) {
            wb(win, 0.05, len - 0.05, 35.4, 38.4, 0.08); wb(white, 0, len, 38.3, 38.6, 0.24); wb(white, 0, len, 35.2, 35.5, 0.24); wb(white, 0, len, 36.8, 37, 0.18)
            const k = Math.round(len / 3); for (let i = 0; i <= (y1 === 91 ? k : k - 1); i++) { const q = Math.min(len - 0.1, Math.max(0.1, (len * i) / k)); wb(white, q - 0.1, q + 0.1, 35.4, 38.4, 0.2) }
          }
          if (ym > 55) for (let k = 0; k < 5; k++) if ((k + segs.findIndex((v) => v[2] === ym)) % 2 === 0) { const z = 6.2 + 5.1 * k + (111 - ym) * 0.04; wb(white, len / 2 - 2.6, len / 2 + 2.6, z, z + 3, 0.2); wb(win, len / 2 - 2.3, len / 2 + 2.3, z + 0.15, z + 2.7, 0.3) }
          for (const s of [len]) { wb(roof, s - 0.26, s - 0.12, 31, y1 < 100 ? 35.15 : 43.4, 0.07); if (y1 < 100) wb(roof, s - 0.26, s - 0.12, 38.65, ym < 64 ? 39.9 : 43.4, 0.07) }
        }
      }
    }
  })

  // -------------------------------------------------------------------------
  // Corner ramps: five open flights on posts, under a metal canopy.
  quarters(() => {
    const O = (y: number, o = 0): XY => [116.3 - ((y - 57) / 54) * 14 - o * 0.968, y - o * 0.25]
    const I = (y: number): XY => [wallX(y) - 0.2, y]
    // canopy, and the frame that carries on past it
    const cp: XY[] = [O(56.6, 7.6), O(110.8, 7.6), [wallX(107) - 0.3, 107], [wallX(80) - 0.3, 80], [wallX(64) - 0.3, 64], [wallX(54) - 0.3, 54]]
    prism(roof, cp, 32.7, 33.3)
    const N = 6, zOut = (y: number, k: number) => 5.2 + 5.15 * k + ((111 - y) / 54) * 3.2, zIn = (y: number, k: number) => 8.4 + 5.15 * k + ((y - 57) / 54) * 1.95
    const F = Array.from({ length: N }, (_, i) => 58 + (52 * i) / (N - 1))
    for (const y of F) {
      const a = O(y, 0.4), b = O(y, 7.9)
      if (D || y === F[0] || y === F[N - 1] || y === F[2] || y === F[3]) box(white, a[0] - 0.35, a[0] + 0.35, y - 0.45, y + 0.25, 0, 32.6)
      if (D) { bar(white, [a[0], y - 0.1, 32.35], [b[0], b[1], 32.95], 0.45); box(white, b[0] - 0.6, b[0] - 0.1, b[1] - 0.25, b[1] + 0.25, 0, 32.8) }
    }
    { const a = O(56.8, 0.4), b = O(110.8, 0.4); bar(white, [a[0], a[1], 32.35], [b[0], b[1], 32.35], 0.5) }
    // flights: outer rising toward the middle of the stadium, inner back toward the corner
    const slab = (p: Part, r: XY[], z: number[], t: number) => solid(p, r.map(([x, y], i): V3 => [x, y, z[i] - t]), r.map(([x, y], i): V3 => [x, y, z[i]]))
    const rail = (a: XY, za: number, b: XY, zb: number, n: number) => {
      if (!D) return
      bar(white, [a[0], a[1], za + 1.1], [b[0], b[1], zb + 1.1], 0.14, 0.14, [0, 0, 1], false)
      for (let i = 0; i <= n; i++) { const t = 0.01 + (0.98 * i) / n, x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t, z = za + (zb - za) * t; bar(white, [x, y, z - 0.1], [x, y, z + 1.1], 0.13, 0.13, [0, 1, 0], false) }
    }
    if (!D) { // the low model: a full deck per level
      for (let k = 0; k < 5; k++) { const [z, y] = [zOut(57, k), zOut(111, k)], R = [O(57, 1), O(110.6, 1), I(110.6), I(57)], h = [z, y, y, z]; solid(white, R.map(([a, b], i): V3 => [a, b, h[i] - 1.2]), R.map(([a, b], i): V3 => [a, b, h[i]]), { pb: stone }) }
      return
    }
    for (let k = 0; k < 5; k++) {
      const yS = 64.5, yN = 103.5, zS = zOut(57, k), zN = zOut(111, k)
      // landings at both ends, reaching the building
      slab(stone, [O(57, 1), O(yS, 1), I(yS + 0.01), I(57)], [zS, zS, zS, zS], 0.7)
      slab(stone, [O(yN, 1), O(110.6, 1), I(110.6), I(yN)], [zN, zN, zN, zN], 0.7)
      slab(stone, [O(yS, 1), O(yN, 1), O(yN, 7.4), O(yS, 7.4)], [zS, zN, zN, zS], 0.7)
      // pale edge beams and rails along the open sides
      const e = (a: XY, za: number, b: XY, zb: number) => bar(white, [a[0], a[1], za - 0.4], [b[0], b[1], zb - 0.4], 0.35, 0.95)
      const a = O(57, 0.95), b = O(yS, 0.95), cc = O(yN, 0.95), d = O(110.6, 0.95)
      e(a, zS, b, zS); e(b, zS, cc, zN); e(cc, zN, d, zN)
      const n0 = O(110.6, 1), n1: XY = [wallX(110.6), 110.6], s0 = O(57, 1), s1: XY = [wallX(57), 57]
      e(n0, zN, n1, zN); e(s0, zS, s1, zS)
      rail(a, zS, b, zS, 1); rail(b, zS, cc, zN, 7); rail(cc, zN, d, zN, 1); rail(n0, zN, n1, zN, 3); rail(s0, zS, s1, zS, 3)
      if (k < 4) {
        const i0 = O(yS, 7.9), i1 = O(yN, 7.9)
        slab(stone, [i0, i1, I(yN), I(yS)], [zS, zOut(111, k + 1), zOut(111, k + 1), zS], 0.6)
        if (D) bar(white, [i0[0] + 0.1, i0[1], zS - 0.3], [i1[0] + 0.1, i1[1], zOut(111, k + 1) - 0.3], 0.3, 0.8)
      }
    }
  })
  return { panel, stone, win, white, roof, dark }
}

type Parts = ReturnType<typeof build>
const materials = (p: Parts) => [
  { part: p.panel, material: finish('reliant-panel', 0xcdd2d7) },
  { part: p.stone, material: finish('reliant-precast', 0xdccfbe) },
  { part: p.win, material: { ...PALETTE.window, color: 0x7fa3a6 } },
  { part: p.white, material: finish('reliant-white', 0xf2f2ef) },
  { part: p.roof, material: PALETTE.roof },
  { part: p.dark, material: finish('reliant-shadow', 0x5f676e) },
]
const NAME = 'Reliant Stadium'
if (import.meta.main) {
  for (const [detail, file, maxTris, maxBytes] of [[false, 'hou-nrg-stadium.glb', 6500, 256000], [true, 'hou-nrg-stadium.detail.glb', 40000, 1_500_000]] as const) {
    const parts = materials(build(detail)), tris = parts.reduce((n, { part }) => n + part.triangles, 0)
    for (const { part, material } of parts) console.log(material.name.padEnd(18), part.triangles)
    const glb = writeGlb(NAME, parts, {
      license: 'CC0-1.0', bearing: 0, elevation: 0, anchor: [29.684858, -95.410834], height: PC + 0.4,
      frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
      replaces: ['way/119422708', 'way/1073734303'],
    })
    const out = new URL(`../models/${file}`, import.meta.url).pathname
    await Bun.write(out, glb)
    console.log(`${out}: ${tris} triangles, ${glb.length} bytes`)
    if (tris > maxTris || glb.length > maxBytes) throw new Error('Budget exceeded')
  }
}
