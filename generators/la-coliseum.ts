/**
 * Los Angeles Memorial Coliseum (1923; John and Donald Parkinson), CC0-1.0.
 * bun generators/la-coliseum.ts
 *
 * One measured plan, two models: `build(false)` writes la-coliseum.glb (drawn
 * from zoom 14), `build(true)` la-coliseum.detail.glb (from zoom 16).
 *
 * What makes it the Coliseum: a long oval of cardinal seats in a pit dug
 * thirteen metres into Exposition Park, closed on the east by the peristyle,
 * an arc of round arches either side of one great arch with the Olympic torch
 * above it; the low outer wall of piers and openings under an oversailing rim;
 * and since 2019 the white suite and press tower in the south stand.
 *
 * Map frame: x east, y north, z up; anchor -118.287924, 34.0140415, bearing 0.
 *
 * Base: y = 0 is the field, elevation 0. The field is at 42.4 m (NAVD88,
 * lidar), the street round the stadium at 55.0-55.4 m. The model before this
 * one put y = 0 on the street; the map stands a model on the lowest ground
 * under it, which here is the pit, so it sank about 12 m and 8,900 m2 of it
 * lay under the drawn ground, up to 5.4 m deep. Here the field is y 0.3, the
 * lower walkway and the peristyle's floor y 13.1, the outer walls run down to
 * y 0 everywhere, and the first row stands on a 1.5 m wall round the field.
 * The map's terrain (Mapterhorn) has the pit; tools/terrain.ts check: nothing
 * buried, no foot over the ground, in both models.
 *
 * Sources
 * - Lidar: USGS 3DEP CA_LosAngeles_1_B23 (2023), 0.75 m grid: the rake of the
 *   three tiers, rim, suite tower levels, arch block, torch, boards, masts.
 * - Plan: USGS NAIP orthophoto, 0.25 m a pixel (aisles, walkways, portals,
 *   tower fronts, tunnel); OpenStreetMap relation/6100581 and its members
 *   (clock towers, entrance blocks, the tunnel's outline).
 * - Photos (Wikimedia Commons): "Los Angeles Memorial Coliseum" from a drone
 *   in the east, Quintin Soloviev, CC BY 4.0, 18 August 2025; its camera was
 *   solved (residuals under 7 px at 3840 px) and most heights and places east
 *   of the axis come from it. The front square on: CanonStarGal, CC BY-SA
 *   4.0, December 2022 (arch block, lettering, rings, plaques). The clock and dial on the clock towers: Alexis
 *   Doine, CC0, 4 July 2026. The outer wall and rim: MikeJiroch, CC BY-SA 3.0,
 *   2012.
 *
 * Lettering, each from the 2025 drone photo and legible there
 * - "LOS ANGELES / MEMORIAL / COLISEUM" and the five Olympic rings on the
 *   arch's outside (also December 2022). The real letters are pale and stand
 *   out by their shadows; drawn dark so that they read. The rings are really
 *   blue, yellow, black, green, red: with six materials, green is bronze.
 * - The gold interlocked "SC" and "FIGHT ON!" on the north wall of the
 *   players' tunnel. The stair and ramp in front of them is not drawn.
 * - Seat lettering: none seen (18 August 2025, December 2022, 12 June and
 *   4 July 2026).
 *
 * Counts: seven arches each side of the great one; aisles as NAIP shows them.
 * Each step of the stands stands for about three real rows.
 *
 * Estimated: the outer wall's opening heights and bay width (10-11 m, from
 * photos of the north and west); the tower's street side, for which no licensed
 * photo was found, is plain wall at lidar height; the number of loge seat
 * blocks, stairheads and canopy lamps; flagpoles at about half their number.
 * Left out: sponsor names on the tower, the press box name (too small), what
 * the boards show, the Olympic Gateway statues (15 m outside the outline),
 * planting, the field's markings, the event stages in the 2026 photos.
 * The planted beds inside the peristyle are in the concrete's tone.
 */
import { Pen, strokes } from './lettering'
import { Part, cross, sub, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish, FLOODLIGHT } from './palette'

type XY = [number, number]
const DEG = Math.PI / 180
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const mix = (a: number, b: number, t: number) => a + (b - a) * t
const mix2 = (a: XY, b: XY, t: number): XY => [mix(a[0], b[0], t), mix(a[1], b[1], t)]
const mix3 = (a: V3, b: V3, t: number): V3 => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)]
const at = (p: XY, z: number): V3 => [p[0], p[1], z]
const UP: V3 = [0, 0, 1], DOWN: V3 = [0, 0, -1]

/** A convex face wound to look along `hint`. */
function face(p: Part, pts: V3[], hint: V3, round = false) {
  const q = pts.filter((a, i) => Math.hypot(...sub(a, pts[(i + 1) % pts.length])) > 1e-4)
  if (q.length < 3) return
  let n: V3 = [0, 0, 0]
  for (let i = 1; i + 1 < q.length; i++) { const c = cross(sub(q[i], q[0]), sub(q[i + 1], q[0])); n = [n[0] + c[0], n[1] + c[1], n[2] + c[2]] }
  if (Math.hypot(...n) < 1e-5) return
  const r = dot(n, hint) >= 0 ? q : [...q].reverse()
  // risers of the stands: their direction to the nearest 9 degrees, so that neighbours share their corners
  const w = (Math.round(Math.atan2(hint[1], hint[0]) / (9 * DEG)) * 9 * DEG), m: V3 = [Math.cos(w), Math.sin(w), 0]
  for (let i = 1; i + 1 < r.length; i++) if (Math.hypot(...cross(sub(r[i], r[0]), sub(r[i + 1], r[0]))) > 1e-6) p.tri(r[0], r[i], r[i + 1], undefined, undefined, undefined, round ? [m, m, m] : undefined)
}

/** Split a face by the vertical plane over a -> b: [left of it, right of it]. */
function split(poly: V3[], a: XY, b: XY): [V3[], V3[]] {
  const L: V3[] = [], R: V3[] = [], l = Math.hypot(b[0] - a[0], b[1] - a[1])
  const d = poly.map((p) => ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])) / l)
  poly.forEach((p, i) => {
    const j = (i + 1) % poly.length
    if (d[i] >= -1e-3) L.push(p)
    if (d[i] <= 1e-3) R.push(p)
    if ((d[i] > 1e-3 && d[j] < -1e-3) || (d[i] < -1e-3 && d[j] > 1e-3)) { const c = mix3(p, poly[j], d[i] / (d[i] - d[j])); L.push(c); R.push(c) }
  })
  return [L, R]
}
const size = (p: V3[]) => { let s = 0; for (let i = 1; i + 1 < p.length; i++) s += Math.hypot(...cross(sub(p[i], p[0]), sub(p[i + 1], p[0]))); return s }
/** A face against a convex counter-clockwise plan ring: [the part inside, the parts outside]. */
function against(poly: V3[], hole: XY[]): [V3[] | null, V3[][]] {
  let cur = poly
  const out: V3[][] = []
  for (let i = 0; i < hole.length; i++) {
    const [l, r] = split(cur, hole[i], hole[(i + 1) % hole.length])
    if (r.length > 2 && size(r) > 1e-3) out.push(r)
    if (l.length < 3 || size(l) < 1e-3) return [null, [poly]]
    cur = l
  }
  return [cur, out]
}
const area = (r: XY[]) => r.reduce((s, p, i) => { const q = r[(i + 1) % r.length]; return s + p[0] * q[1] - q[0] * p[1] }, 0)
const ccw = (r: XY[]) => (area(r) < 0 ? [...r].reverse() : r)

/** An upright prism on a convex plan ring, open or closed underneath. */
function prism(p: Part, ring: XY[], z0: number, z1: number | ((q: XY) => number), top: Part | null = p, under = false) {
  const r = ccw(ring), zt = (q: XY) => (typeof z1 === 'number' ? z1 : z1(q))
  r.forEach((a, i) => { const b = r[(i + 1) % r.length]; face(p, [at(a, z0), at(b, z0), at(b, zt(b)), at(a, zt(a))], [b[1] - a[1], a[0] - b[0], 0]) })
  if (top) face(top, r.map((q) => at(q, zt(q))), UP)
  if (under) face(p, r.map((q) => at(q, z0)), DOWN)
}
/** A wall of thickness w on the line a -> b, to its left when w > 0. */
function wall(p: Part, a: XY, b: XY, w: number, z0: number, z1: number | ((q: XY) => number), under = false) {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n: XY = [(-(b[1] - a[1]) / l) * w, ((b[0] - a[0]) / l) * w]
  prism(p, [a, b, [b[0] + n[0], b[1] + n[1]], [a[0] + n[0], a[1] + n[1]]], z0, z1, p, under)
}
/** A round (or many-sided) shaft from radius r0 at z0 to r1 at z1. */
function shaft(p: Part, c: XY, r0: number, z0: number, r1: number, z1: number, n: number, cap = true, turn = 0) {
  const q = (i: number, r: number, z: number): V3 => [c[0] + r * Math.cos(((i + turn) / n) * 2 * Math.PI), c[1] + r * Math.sin(((i + turn) / n) * 2 * Math.PI), z]
  for (let i = 0; i < n; i++) { const m = ((i + 0.5 + turn) / n) * 2 * Math.PI; face(p, [q(i, r0, z0), q(i + 1, r0, z0), q(i + 1, r1, z1), q(i, r1, z1)], [Math.cos(m), Math.sin(m), 0]) }
  if (cap) face(p, Array.from({ length: n }, (_, i) => q(i, r1, z1)), UP)
}

// ---------------------------------------------------------------------------
// Plan, digitised on the NAIP orthophoto (0.25 m a pixel, 1520 px across,
// centred on the anchor). High things lean in it: measured against the lidar,
// 0.11 m a metre of height to the west and 0.02 m to the south, put back here.
const MID = 0.5 // the long axis lies half a metre north of the anchor
const M = (px: number, py: number, z: number): XY => [px / 4 - 190 + 0.11 * z, 190 - py / 4 - 0.02 * z]
const Z1 = 13.1, Z2 = 23.1, Z3 = 34.6 // the lower walkway (street level), the upper walkway, the top row
type Ray = { f: XY; a: XY; b?: XY; r?: XY; w: number; major: boolean }
const ray = (f: XY, a: XY, b: XY | null, r: XY | null, w: number, major: boolean): Ray => ({
  f: M(f[0], f[1], 1.5), a: M(a[0], a[1], Z1), b: b ? M(b[0], b[1], Z2) : undefined, r: r ? M(r[0], r[1], Z3) : undefined, w, major,
})
// The aisles of the north half from the peristyle round to the west end:
// field wall, lower walkway, upper walkway, rim. The south half mirrors them.
const NORTH: Ray[] = [
  { ...ray([1130, 665], [1231, 580], null, null, 1.5, false), a: [120.4, 44.6], b: [134.5, 54.5], r: [141.6, 77.3] }, // the stair at the stands' end
  ray([1094, 633], [1163, 527], [1205, 460], [1238, 400], 0.6, true),
  ray([1055, 622], [1092, 490], [1112, 415], [1130, 345], 0.6, true),
  ray([998, 612], [1013, 472], [1026, 395], [1031, 323], 0.6, true),
  ray([964, 605], [978, 468], [985, 392], null, 0.5, false),
  ray([930, 605], [938, 465], [944, 385], [946, 310], 0.6, true),
  ray([892, 600], [901, 463], [905, 382], null, 0.5, false),
  ray([857, 599], [862, 460], [863, 380], [859, 303], 0.6, true),
  ray([822, 598], [823, 458], [821, 379], null, 0.5, false),
  ray([784, 598], [786, 458], [780, 377], [773, 301], 0.6, true),
  ray([751, 599], [747, 459], [740, 379], null, 0.5, false),
  ray([715, 599], [706, 461], [698, 380], [687, 305], 0.6, true),
  ray([680, 600], [668, 464], [657, 383], null, 0.5, false),
  ray([645, 602], [630, 467], [615, 386], [599, 312], 0.6, true),
  ray([609, 606], [591, 471], [577, 392], null, 0.5, false),
  ray([571, 613], [553, 478], [537, 398], [513, 325], 0.6, true),
  ray([542, 617], [517, 485], [495, 408], null, 0.5, false),
  ray([515, 622], [479, 496], [450, 415], [417, 345], 0.6, true),
  ray([497, 631], [440, 512], [402, 433], null, 0.5, false),
  ray([475, 637], [408, 525], [355, 458], [307, 398], 0.75, true),
  ray([450, 665], [350, 577], [283, 523], [215, 478], 0.75, true),
  ray([430, 697], [308, 647], [227, 610], [150, 580], 0.75, true),
  ray([423, 735], [285, 718], [197, 711], [115, 698], 0.75, true),
  ray([421, 755], [282, 755], [195, 755], [110, 755], 0, false), // the long axis: no aisle
]
const flip = (p: XY): XY => [p[0], 2 * MID - p[1]]
const last = NORTH.length - 1
const RAYS: Ray[] = [
  ...NORTH,
  ...NORTH.slice(0, last).reverse().map((q) => ({ ...q, f: flip(q.f), a: flip(q.a), b: q.b && flip(q.b), r: q.r && flip(q.r) })),
  // inside the peristyle: stair, the marathon tunnel's ramp, stair
  { f: flip(M(1155, 703, 1.5)), a: flip(M(1264, 667, 12)), w: 1.5, major: false },
  { f: M(1150, 755, 1.5), a: M(1285, 755, 12), w: 3.4, major: false },
  { f: M(1155, 703, 1.5), a: M(1264, 667, 12), w: 1.5, major: false },
]
RAYS[last].f[1] = RAYS[last].a[1] = RAYS[last].b![1] = RAYS[last].r![1] = MID
RAYS[RAYS.length - 2].f[1] = RAYS[RAYS.length - 2].a[1] = MID
const LOOP = RAYS.length, END = 2 * last // tiers two and three run from ray 0 to ray END
type Curve = (u: number) => XY
/** A Hermite curve through the rays' points at one level; rays without a point there are bridged. */
function curve(key: 'f' | 'a' | 'b' | 'r', loop: boolean): Curve {
  const k = RAYS.map((q, i) => ({ u: i, p: q[key] })).filter((q) => q.p) as { u: number; p: XY }[]
  const n = k.length
  const get = (i: number) => (loop ? { u: k[((i % n) + n) % n].u + Math.floor(i / n) * LOOP, p: k[((i % n) + n) % n].p } : k[Math.max(0, Math.min(n - 1, i))])
  const slope = (i: number, j: 0 | 1) => {
    const a = get(i - 1), b = get(i), c = get(i + 1)
    if (a.u === b.u) return (c.p[j] - b.p[j]) / (c.u - b.u)
    if (b.u === c.u) return (b.p[j] - a.p[j]) / (b.u - a.u)
    const s0 = (b.p[j] - a.p[j]) / (b.u - a.u), s1 = (c.p[j] - b.p[j]) / (c.u - b.u)
    return (s0 * (c.u - b.u) + s1 * (b.u - a.u)) / (c.u - a.u)
  }
  return (u0) => {
    const u = loop ? ((u0 % LOOP) + LOOP) % LOOP : Math.max(0, Math.min(END, u0))
    let i = 0
    while (i < n - (loop ? 0 : 2) && get(i + 1).u <= u) i++
    const a = get(i), b = get(i + 1), h = b.u - a.u, t = (u - a.u) / h
    return [0, 1].map((j) => {
      const m0 = slope(i, j as 0 | 1) * h, m1 = slope(i + 1, j as 0 | 1) * h
      return (2 * t ** 3 - 3 * t * t + 1) * a.p[j] + (t ** 3 - 2 * t * t + t) * m0 + (3 * t * t - 2 * t ** 3) * b.p[j] + (t ** 3 - t * t) * m1
    }) as XY
  }
}
const CF = curve('f', true), CA = curve('a', true), CB = curve('b', false), CR0 = curve('r', false)
/** The rim; past its ends (inside the peristyle) the lower walkway stands in for it. */
const CR: Curve = (u) => (((u % LOOP) + LOOP) % LOOP > END ? CA(u) : CR0(u))

/** The rake of each tier over its depth: lidar medians between the aisles, eight rays. */
const table = (v: number[]) => (t: number) => { const x = Math.max(0, Math.min(1, t)) * (v.length - 1), i = Math.min(v.length - 2, Math.floor(x)); return mix(v[i], v[i + 1], x - i) }
const H1 = table([1.5, 2.3, 3.3, 4.6, 6.1, 7.7, 9.4, 11.2, Z1]), H2 = table([Z1, 14.3, 15.6, 16.9, 18.2, 19.5, 20.8, 22, Z2]), H3 = table([Z2 + 0.3, 24.9, 26.4, 27.8, 29.2, 30.6, 32, 33.4, Z3])
/** Inside the peristyle the lower tier rises a little less (lidar: 11.6 m at the axis). */
const east = (u: number) => { const d = Math.abs(((u + 1 + LOOP / 2) % LOOP) - LOOP / 2 + 0.0); return d <= 0 ? 0.89 : d >= 2 ? 1 : 0.89 + 0.11 * (d / 2) }

/** A place along the ring: a ray, and metres along the ring from it (an aisle's edge). */
type Node = { u: number; w: number; pale: boolean; section: number; between?: number }
const on = (c: Curve, n: Node, loop: boolean): XY => {
  if (n.between) return mix2(on(c, { ...n, between: 0, w: n.between }, loop), on(c, { ...n, between: 0, w: -n.between }, loop), 0.5)
  if (!n.w) return c(n.u)
  loop ||= c === CA
  const e = 0.02, lo = loop ? n.u - e : Math.max(0, n.u - e), hi = loop ? n.u + e : Math.min(END, n.u + e), a = c(lo), b = c(hi)
  return c(n.u + (n.w * (hi - lo)) / Math.hypot(b[0] - a[0], b[1] - a[1]))
}
/** Columns of the stands: aisle edges, and points between them. `pale`: the column after this node is an aisle. */
function ring(from: number, to: number, step: number, keep: (q: Ray) => boolean, ref: Curve): Node[] {
  const out: Node[] = [], used: number[] = []
  for (let i = from; i <= to; i++) if (keep(RAYS[i % LOOP]) || i === from || i === to) used.push(i)
  used.forEach((i, k) => {
    const q = RAYS[i % LOOP], w = keep(q) ? q.w : 0, first = k === 0, end = k === used.length - 1
    if (w && !first) out.push({ u: i, w: -w, pale: true, section: i })
    if (end) { if (!w) out.push({ u: i, w: 0, pale: false, section: i }); else out.push({ u: i, w: 0, pale: false, section: i }); return }
    out.push({ u: i, w, pale: false, section: i })
    if (first && w) { out.pop(); out.push({ u: i, w: 0, pale: true, section: i }, { u: i, w, pale: false, section: i }) }
    const j = used[k + 1], a = ref(i), b = ref(j), n = Math.max(1, Math.round(Math.hypot(a[0] - b[0], a[1] - b[1]) / step))
    for (let m = 1; m < n; m++) out.push({ u: mix(i, j, m / n), w: 0, pale: false, section: i })
  })
  return out
}

// ---------------------------------------------------------------------------
// The suite tower of 2019. Its fronts (lidar), west to east; the back is the rim.
const UPPER: XY[] = [[-83, -78.8], [-74, -79.27], [-66, -79.68], [-60, -80], [-50, -83], [-42, -84.6], [-34, -86], [-26, -87.2], [-18, -87.9], [-9, -88.4], [0, -88.6], [10, -88.3], [20, -87.7], [30, -87], [36, -86.6], [48, -86.3], [59.6, -86.2]]
const LOWER: XY[] = [[-60, -73], [-50, -72.4], [-42, -73.4], [-34, -74.7], [-26, -75.7], [-18, -76.3], [-9, -76.6], [0, -76.7], [10, -76.6], [20, -76.4], [30, -76], [36, -75], [48, -80.7], [59.6, -86.2]]
const LOW0 = 3 // the lower front starts at the fourth station
const BACK_X = [-98.6, -86, -76, -68, -56, -46.5, -37, -28, -19, -9.5, 0, 10, 20, 30, 36, 48, 59.6]
const TOWER_HOLES: XY[][] = [
  [[-83, -78.86], [-98.8, -101.56], [-95, -126], [59.54, -126], [59.54, -86.26]], // six centimetres inside the tower's faces
  [[-60, -60], [-60, -80], [59.6, -86.2], [36, -84.95], [36, -60]].filter((_, i) => i !== 3) as XY[],
  [[36, -75.06], [36, -88], [59.5, -86.26]],
].map(ccw as any) as XY[][]
TOWER_HOLES[1] = ccw([[-59.94, -60], [-59.94, -80.06], [35.94, -85.06], [35.94, -60]])
// The players' tunnel in the south-west corner (OSM, NAIP): a pit cut through the lower tier.
const PIT: XY[] = (() => {
  const p: XY[] = [[-81.9, -21.4], [-99.7, -31.7], [-90.2, -43.1], [-80, -43.1], [-70.6, -29]]
  // both side walls run on to the field wall
  const reach = (a: XY, b: XY): XY => {
    let best = b, d = 1e9
    const l = Math.hypot(b[0] - a[0], b[1] - a[1])
    for (let s = -2; s < 8; s += 0.05) for (let u = 19; u < 32; u += 0.05) { const q: XY = [b[0] + ((b[0] - a[0]) * s) / l, b[1] + ((b[1] - a[1]) * s) / l], f = CF(u), e = Math.hypot(q[0] - f[0], q[1] - f[1]); if (e < d) { d = e; best = [q[0] + ((b[0] - a[0]) * 0.3) / l, q[1] + ((b[1] - a[1]) * 0.3) / l] } }
    return best
  }
  return [reach(p[1], p[0]), p[1], p[2], p[3], reach(p[3], p[4])]
})()
// The opening under the lowest rows on the axis at the west end.
const WEST: XY[] = [[-93, MID - 6.8], [-82, MID - 6.8], [-82, MID + 6.8], [-93, MID + 6.8]]
// Behind the zigzag end walls of the upper tiers.
const NOTCH: XY[] = ccw([[135.7, 64.8], [140.2, 60.2], [152, 66], [142.4, 77.1], [135.7, 70.3]])
const ZIG: XY[] = [[141.7, 77.4], [135.7, 70.3], [135.7, 64.8], [140.2, 60.2], [133.6, 53.6]]
const PLAIN = 0.66 // the rim's last stretch beside the peristyle is a plain wall without the fascia
const PYLON: XY[] = [[132.9, 55.4], [127.1, 50.6], [132.3, 44.2], [138.3, 48.9]]

export function build(detail: boolean) {
  const pale = new Part(), white = new Part(), red = new Part(), gold = new Part(), glass = new Part(), lamp = new Part(), dark = new Part()
  const loops = ring(0, LOOP, detail ? 13 : 22, detail ? (q) => q.w > 0 : (q) => q.w > 0 && (q.major || q.w > 1), CR).slice(0, -1)
  const arcs = ring(0, END, detail ? 13 : 22, detail ? (q) => q.w > 0 && q.w < 1 : (q) => q.major, CR)

  // one set of corners for all three tiers, so that no walkway opens a crack
  for (const nodes of [loops, arcs]) for (const u of [PLAIN, END - PLAIN]) { const k = nodes.findIndex((n) => n.u > u); nodes.splice(k, 0, { u, w: 0, pale: nodes[k - 1].pale, section: Math.floor(u) }) }
  for (const [u, w] of [[0, 1.5], [END, -1.5]]) arcs.splice(arcs.findIndex((n) => n.u === u) + (u ? 0 : 1), 0, { u, w, pale: false, section: u ? END - 1 : 0 })
  // the top tier has the main aisles only; the others stay as plain corners
  const upper: Node[] = []
  for (const n of arcs) { if (!n.w || RAYS[n.u].major || n.u === 0 || n.u === END) upper.push(n); else if (!n.pale) upper.push({ ...n, w: 0, between: n.w }) }

  // -------------------------------------------------------------------------
  // The stands. Holes are cut out of every step; round the portals the seats give way to a pale landing.
  type Portal = { hole: XY[]; rim: XY[]; o: XY; d: XY; s: XY; z: number; slope: number }
  const portals: Portal[] = []
  if (detail) RAYS.forEach((q, i) => {
    if (!q.major || i > END) return
    for (const [lo, hi, z] of [[q.a, q.b!, Z1], [q.b!, q.r!, Z2]] as [XY, XY, number][]) {
      const l = Math.hypot(hi[0] - lo[0], hi[1] - lo[1]), d: XY = [(hi[0] - lo[0]) / l, (hi[1] - lo[1]) / l], s: XY = [-d[1], d[0]]
      const box = (h: number, a: number, b: number): XY[] => ccw([[-h, a], [h, a], [h, b], [-h, b]].map(([x, y]) => [lo[0] + s[0] * x + d[0] * y, lo[1] + s[1] * x + d[1] * y] as XY))
      const g = z === Z1 ? 2.6 : 1.3
      const c = box(1.3, g - 0.5, g + 4.7)
      if (TOWER_HOLES.some((h) => c.some((p) => against([at(p, 0), at([p[0] + 0.1, p[1]], 0), at([p[0], p[1] + 0.1], 0)], h)[0]))) continue
      portals.push({ hole: c, rim: box(2.4, g - 0.3, g + 6), o: [lo[0] + d[0] * g, lo[1] + d[1] * g], d, s, z, slope: (z === Z1 ? Z2 - Z1 : Z3 - Z2) / l })
    }
  })
  const near = (f: V3[], h: XY[]) => { // boxes apart: nothing to cut
    let a = [1e9, 1e9, -1e9, -1e9], b = [1e9, 1e9, -1e9, -1e9]
    for (const p of f) a = [Math.min(a[0], p[0]), Math.min(a[1], p[1]), Math.max(a[2], p[0]), Math.max(a[3], p[1])]
    for (const p of h) b = [Math.min(b[0], p[0]), Math.min(b[1], p[1]), Math.max(b[2], p[0]), Math.max(b[3], p[1])]
    return a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3]
  }
  const cut = (f: V3[], holes: XY[][]) => { let fs = [f]; for (const h of holes) if (near(f, h)) fs = fs.flatMap((g) => against(g, h)[1]); return fs }
  /** A piece of the stands: holes cut away, the portals' landings in concrete. */
  const step = (part: Part, f: V3[], holes: XY[][], hint: V3) => {
    for (const g of cut(f, holes)) {
      let rest = [g]
      if (part !== pale) for (const q of portals) if (near(g, q.rim)) rest = rest.flatMap((r) => { const [i, o] = against(r, q.rim); if (i) face(pale, i, hint, hint !== UP); return o })
      for (const r of rest) face(part, r, hint, hint !== UP)
    }
  }
  const LOWHOLES = [PIT, WEST], HIGHHOLES = [...TOWER_HOLES, NOTCH, NOTCH.map(flip).reverse() as XY[], ...portals.map((q) => q.hole)]
  const tier = (nodes: Node[], loop: boolean, lo: Curve, hi: Curve, h: (u: number, t: number) => number, rows: number, t0: (n: XY, m: XY) => number, holes: XY[][], bare: (n: Node) => number) => {
    const count = loop ? nodes.length : nodes.length - 1
    for (let k = 0; k < count; k++) {
      const n = nodes[k], m = nodes[(k + 1) % nodes.length], a0 = on(lo, n, loop), b0 = on(lo, m, loop), a1 = on(hi, n, loop), b1 = on(hi, m, loop)
      const s = t0(a0, a1), e = t0(b0, b1), inn: V3 = [a0[0] - a1[0], a0[1] - a1[1], 0], mu = m.u < n.u - 1 ? m.u + LOOP : m.u
      const colour = bare(n), T = (i: number, from: number) => from + ((1 - from) * i) / rows
      if (detail) for (let i = 0; i < rows; i++) {
        const stair = loop && n.pale && n.u >= END - 0.01 || (loop && n.pale && n.u < 0.5), slope = stair && Math.abs(n.section - END - 2) < 0.1
        const lawn = colour === 2 && (i + 0.5) / rows < 0.36
        const part = stair ? white : n.pale || colour === 1 || lawn ? pale : red
        const za = i ? h(n.u, T(i, s)) : h(n.u, 0), zb = i ? h(mu, T(i, e)) : h(mu, 0), ya = h(n.u, T(i + 1, s)), yb = h(mu, T(i + 1, e))
        const A = mix2(a0, a1, T(i, s)), B = mix2(b0, b1, T(i, e)), C = mix2(b0, b1, T(i + 1, e)), D = mix2(a0, a1, T(i + 1, s))
        if ((lawn && !n.pale) || slope) {
          const o = nodes[(k - 1 + nodes.length) % nodes.length], d: V3 = [B[0] - A[0], B[1] - A[1], 0]
          if (slope || o.pale || bare(o) !== 2) face(pale, [at(A, za), at(A, ya), at(D, ya)], d) // the steps beside it, seen from the side
          if (slope || m.pale || bare(m) !== 2) face(pale, [at(B, zb), at(B, yb), at(C, yb)], [-d[0], -d[1], 0])
          step(part, [at(A, za), at(B, zb), at(C, yb), at(D, ya)], holes, UP); continue } // a planted bank, no steps
        const t: XY = [B[0] - A[0], B[1] - A[1]], g = t[1] * inn[0] - t[0] * inn[1] > 0 ? 1 : -1, riser: V3 = [t[1] * g, -t[0] * g, 0]
        step(part, [at(A, za), at(B, zb), at(B, yb), at(A, ya)], holes, riser)
        step(part, [at(A, ya), at(B, yb), at(C, yb), at(D, ya)], holes, UP)
      } else {
        const cuts = loop ? [0, 0.36, 1] : [0, 1]
        for (let i = 0; i + 1 < cuts.length; i++) {
          const p = (o: XY, q: XY, f: number, u: number, c: number) => at(mix2(o, q, mix(f, 1, c)), h(u, c))
          step(n.pale || colour === 1 || (colour === 2 && i === 0) ? pale : red, [p(a0, a1, s, n.u, cuts[i]), p(b0, b1, e, mu, cuts[i]), p(b0, b1, e, mu, cuts[i + 1]), p(a0, a1, s, n.u, cuts[i + 1])], holes, UP)
        }
      }
    }
  }
  /** The stands' side at an end of the ring, down to the ground. */
  const side = (n: Node, lo: Curve, hi: Curve, h: (t: number) => number, rows: number, w: number) => {
    const a = on(lo, n, false), b = on(hi, n, false), s = w / Math.hypot(a[0] - b[0], a[1] - b[1]), d: V3 = [b[1] - a[1], a[0] - b[0], 0], sg = d[0] > 0 ? 1 : -1
    for (const f of cut([at(a, 0), at(mix2(a, b, s), 0), at(mix2(a, b, s), h(0)), at(a, h(0))], HIGHHOLES)) face(pale, f, [d[0] * sg, d[1] * sg, 0])
    for (let i = 0; i < rows; i++) {
      const t0 = s + ((1 - s) * i) / rows, t1 = s + ((1 - s) * (i + 1)) / rows, p = mix2(a, b, t0), q = mix2(a, b, t1), z1 = h(detail ? t1 : 1), z0 = detail ? z1 : h(0)
      for (const f of cut([at(p, 0), at(q, 0), at(q, z1), at(p, z0)], HIGHHOLES)) face(pale, f, [d[0] * sg, d[1] * sg, 0])
    }
  }
  const metres = (d: number) => (a: XY, b: XY) => d / Math.hypot(a[0] - b[0], a[1] - b[1])
  const W1 = 2.6, W2 = 1.3 // the walkways' widths (NAIP)
  // seats end where the peristyle's concrete steps begin; planted beds in front of the first sections
  const kind = (n: Node) => { const u = n.u; return u >= END || u < 1 || (u >= END - 1 && n.section >= END - 1) ? (n.w || n.pale || detail ? 2.5 : 2.5) : u < 3 || (u >= END - 3 && n.section >= END - 3) ? 2 : 0 }
  tier(loops, true, CF, CA, (u, t) => H1(t) * mix(1, east(u), Math.min(1, t * 4)), 11, () => 0, LOWHOLES, (n) => (kind(n) === 2.5 ? 1 : kind(n)))
  // the wall round the field
  loops.forEach((n, k) => {
    const m = loops[(k + 1) % loops.length], a = on(CF, n, true), b = on(CF, m, true)
    for (const f of cut([at(a, 0), at(b, 0), at(b, H1(0)), at(a, H1(0))], LOWHOLES)) face(pale, f, [-a[0], -a[1], 0])
  })
  tier(arcs, false, CA, CB, (_, t) => H2(t), 6, metres(W1), HIGHHOLES, () => 0)
  tier(upper, false, CB, CR, (_, t) => H3(t), 7, metres(W2), HIGHHOLES, () => 0)

  for (const n of [arcs[0], arcs[arcs.length - 1]]) { side(n, CA, CB, H2, detail ? 6 : 1, W1); side(n, CB, CR, H3, detail ? 7 : 1, W2) }

  // Walkways, the rim with its painted fascia, and the outer wall under it.
  const OVER = 4, ZW = 29.6 // the rim oversails the wall by about four metres
  const plain = (n: Node) => n.u < PLAIN - 1e-6 || n.u >= END - PLAIN - 1e-6
  const inset = (n: Node, d: number): XY => { const r = on(CR, n, false), b = on(CB, n, false), l = Math.hypot(r[0] - b[0], r[1] - b[1]); return mix2(r, b, d / l) }
  const outerHoles = [TOWER_HOLES[0]]
  const put = (p: Part, f: V3[], hint: V3) => { for (const g of cut(f, outerHoles)) face(p, g, hint) }
  for (const [nodes, c, up, w, z, below] of [[arcs, CA, CB, W1, Z1, 0], [upper, CB, CR, W2, Z2 + 0.3, Z2]] as [Node[], Curve, Curve, number, number, number][]) for (let k = 0; k + 1 < nodes.length; k++) {
    const n = nodes[k], m = nodes[k + 1], a = on(c, n, false), b = on(c, m, false), a1 = on(up, n, false), b1 = on(up, m, false)
    const A = mix2(a, a1, metres(w)(a, a1)), B = mix2(b, b1, metres(w)(b, b1)), zz = below || z
    const end = (e: Node, s: number) => on(c, { ...e, between: 0, w: s * e.between! }, false)
    step(pale, [at(n.between ? end(n, 1) : a, zz), at(m.between ? end(m, -1) : b, zz), at(B, zz), at(A, zz)], HIGHHOLES, UP)
    if (n.between) step(pale, [at(end(n, -1), zz), at(end(n, 1), zz), at(A, zz)], HIGHHOLES, UP)
    if (!below) { // inside the peristyle the lower tier ends a little under the walkway
      const [ya, yb] = [n, m].map((e) => H1(1) * east(e.u))
      if (Z1 - Math.min(ya, yb) > 0.02) step(pale, [at(a, ya), at(b, yb), at(b, z), at(a, z)], HIGHHOLES, [a[0] - a1[0], a[1] - a1[1], 0])
    }
    if (below) step(pale, [at(A, zz), at(B, zz), at(B, z), at(A, z)], HIGHHOLES, [a[0] - a1[0], a[1] - a1[1], 0])
  }
  for (let k = 0; k + 1 < upper.length; k++) {
    const n = upper[k], m = upper[k + 1]
    const r = on(CR, n, false), q = on(CR, m, false), o: V3 = [q[1] - r[1], r[0] - q[0], 0]
    const out = dot(o, [r[0], r[1], 0]) > 0 ? o : ([-o[0], -o[1], 0] as V3), inn: V3 = [-out[0], -out[1], 0]
    const ri = inset(n, 0.35), qi = inset(m, 0.35), zp = Z3 + 1.1
    if (plain(n)) {
      face(pale, [at(ri, Z3 - 0.4), at(qi, Z3 - 0.4), at(qi, zp), at(ri, zp)], inn); face(pale, [at(ri, zp), at(qi, zp), at(q, zp), at(r, zp)], UP); face(pale, [at(r, 0), at(q, 0), at(q, zp), at(r, zp)], out)
      continue
    }
    for (const [e, hit] of [[n, Math.abs(n.u - PLAIN) < 1e-6], [m, Math.abs(m.u - END + PLAIN) < 1e-6]] as [Node, boolean][]) if (hit) { const w = inset(e, OVER), x = on(CR, e, false), d: XY = e === n ? [q[0] - r[0], q[1] - r[1]] : [r[0] - q[0], r[1] - q[1]]; face(pale, [at(w, 0), at(x, 0), at(x, 33.3), at(w, ZW)], [d[0], d[1], 0]) }
    put(red, [at(ri, Z3 - 0.4), at(qi, Z3 - 0.4), at(qi, zp), at(ri, zp)], inn)
    put(red, [at(ri, zp), at(qi, zp), at(q, zp), at(r, zp)], UP)
    put(red, [at(r, 34), at(q, 34), at(q, zp), at(r, zp)], out)
    put(gold, [at(r, 33.3), at(q, 33.3), at(q, 34), at(r, 34)], out)
    const w = inset(n, OVER), v = inset(m, OVER)
    put(pale, [at(r, 33.3), at(q, 33.3), at(v, ZW), at(w, ZW)], [out[0], out[1], -20])
    put(pale, [at(w, 0), at(v, 0), at(v, ZW), at(w, ZW)], out)
    const L = Math.hypot(w[0] - v[0], w[1] - v[1]), on1 = Math.hypot(out[0], out[1])
    const W = (s: number, z: number, d: number): V3 => [mix(w[0], v[0], s / L) + (out[0] / on1) * d, mix(w[1], v[1], s / L) + (out[1] / on1) * d, z]
    if (L < 3 || n.u < 1 || n.u >= END - 1) continue
    const panel = (p: Part, s0: number, s1: number, z0: number, z1: number) => put(p, [W(s0, z0, 0.08), W(s1, z0, 0.08), W(s1, z1, 0.08), W(s0, z1, 0.08)], out)
    if (!detail) { const b = Math.max(1, Math.round(L / 10)); for (let i = 0; i < b; i++) panel(dark, ((i + 0.16) * L) / b, ((i + 0.84) * L) / b, 21.5, 28); continue }
    // Bays of three openings, tall over short, between piers; a bracket to the rim over every pier and post.
    const g = L / 3
    for (let i = 0; i < 3; i++) {
      const s = i * g + (i === 0 ? 0.24 : i === 1 ? 0.15 : 0.06) * g, e = s + 0.7 * g
      panel(dark, s, e, 23.6, 28); panel(dark, s, e, 21.4, 22.7)
    }
    for (const s of [0.35, g + 0.1, 2 * g - 0.1]) { // brackets
      const x = (ss: number, z: number, d: number) => W(ss, z, d)
      const A = [x(s, 27.4, 0), x(s, ZW, 0), x(s, 33.1, OVER - 0.2)], B = [x(s + 0.5, 27.4, 0), x(s + 0.5, ZW, 0), x(s + 0.5, 33.1, OVER - 0.2)]
      const dir: V3 = [v[0] - w[0], v[1] - w[1], 0]
      put(pale, A, [-dir[0], -dir[1], 0]); put(pale, B, dir)
      put(pale, [A[0], B[0], B[2], A[2]], [out[0], out[1], -on1])
    }
    put(pale, [W(-0.2, 0, 0), W(0.9, 0, 0), W(0.9, 29, 0), W(-0.2, 29, 0)].map((p, i) => W([-0.2, 0.9, 0.9, -0.2][i], p[2], 0.35)), out) // the main pier, proud of the wall
    for (const s of [-0.2, 0.9]) put(pale, [W(s, 0, 0), W(s, 0, 0.35), W(s, 28.2, 0.35), W(s, 28.2, 0)], s < 0 ? [w[0] - v[0], w[1] - v[1], 0] : [v[0] - w[0], v[1] - w[1], 0])
  }

  { // the rim's parapet stops square against the suite tower's east end
    let e: XY = [0, 0], d = 1e9
    for (let u = END - 10; u < END; u += 0.01) { const p = CR(u); if (Math.abs(p[0] - 59.75) < d) { d = Math.abs(p[0] - 59.75); e = p } }
    if (!detail) { // the low's plain tower: ends of the glass band and of the west wall
      face(glass, [[59.6, -86.2, 33], [59.6, -86.1, 33], [59.6, -86.1, 35.6], [59.6, -86.2, 35.6]], [1, 0, 0])
      face(white, [[-60.35, -77.06, 24.2], [-60, -77.06, 24.2], [-60, -77.06, 26.9], [-60.35, -77.06, 26.9]], [0, 1, 0])
      face(white, [[-60.35, -77.06, 24.2], [-60, -77.06, 24.2], [-60, -80, 24.2], [-60.35, -80, 24.2]], DOWN)
    }
    // and the same at its west end; the clock towers' corner walls get their inner side
    face(red, [[-95.71, -97.12, 34], [-95.51, -96.83, 34.2], [-95.51, -96.83, 35.7], [-95.71, -97.12, 35.7]], [0.8, -0.5, 0])
    for (const [a, b] of [[[134.5, -53.5], [134.89, -54.74]], [[134.5, 54.5], [134.89, 55.74]]] as XY[][])
      face(pale, [[a[0], a[1], 23.05], [b[0], b[1], 23.05], [b[0], b[1], 23.4], [a[0], a[1], 23.4]], [-1, 0, 0])
    prism(red, [[59.45, e[1] - 0.3], [60.1, e[1] - 0.3], [60.1, e[1] + 0.6], [59.45, e[1] + 0.6]], 33.2, Z3 + 1.14, red, true)
  }

  // Portals: cardinal parapets round a stair that comes up from under the stands.
  for (const q of portals) {
    const P = (x: number, y: number): XY => [q.o[0] + q.s[0] * x + q.d[0] * y, q.o[1] + q.s[1] * x + q.d[1] * y]
    const g = q.z === Z1 ? 2.6 : 1.3, top = (y: number) => q.z + Math.max(q.z === Z1 ? 2.75 : 2.9, (y + g) * q.slope + 1.7)
    // its back wall ends clear of the risers and treads beside it
    const l = q.z === Z1 ? (Z2 - Z1) / q.slope : (Z3 - Z2) / q.slope, rows = q.z === Z1 ? 6 : 7, h = q.z === Z1 ? H2 : H3
    const off = (e: number) => Math.min(...Array.from({ length: rows }, (_, i) => Math.min(Math.abs(((l - g) * i) / rows - e), Math.abs(h((g + ((l - g) * i) / rows) / l) - top(e)))))
    const E = [4.95, 5.1, 5.25, 5.4, 5.55].reduce((a, b) => (off(b) > off(a) ? b : a))
    for (const x of [-1.52, 1.3]) {
      const r = [P(x, -0.5), P(x + 0.22, -0.5), P(x + 0.22, E), P(x, E)]
      prism(red, r, q.z - 0.4, (p) => top((p[0] - q.o[0]) * q.d[0] + (p[1] - q.o[1]) * q.d[1]))
    }
    prism(red, [P(-1.3, 4.7), P(1.3, 4.7), P(1.3, E), P(-1.3, E)], q.z - 0.4, top(E))
    face(pale, [at(P(-1.35, -0.56), q.z), at(P(1.35, -0.56), q.z), at(P(1.35, 2.2), q.z), at(P(-1.35, 2.2), q.z)], UP)
    face(dark, [at(P(-1.35, 2.2), q.z), at(P(1.35, 2.2), q.z), at(P(1.35, 4.75), q.z), at(P(-1.35, 4.75), q.z)], UP)
    face(dark, [at(P(-1.3, 4.62), q.z), at(P(1.3, 4.62), q.z), at(P(1.3, 4.62), q.z + 2.2), at(P(-1.3, 4.62), q.z + 2.2)], [-q.d[0], -q.d[1], 0])
  }

  // The players' tunnel: side walls to the seats, the dark mouth, and (detail) the lettering on its north wall.
  {
    const seat = (p: XY): number => { // the seats' height over a plan point of the lower tier
      let best = 1e9, z = 0
      for (let u = 18; u < 30; u += 0.05) { const f = CF(u), a = CA(u); const l2 = (a[0] - f[0]) ** 2 + (a[1] - f[1]) ** 2, t = ((p[0] - f[0]) * (a[0] - f[0]) + (p[1] - f[1]) * (a[1] - f[1])) / l2; const c = mix2(f, a, Math.max(0, Math.min(1, t))), d = Math.hypot(c[0] - p[0], c[1] - p[1]); if (d < best) { best = d; z = H1(t) } }
      return z
    }
    const MOUTH = 10.6
    // walls as their own thickness outside the pit
    PIT.forEach((a, i) => {
      if (i === 4) return
      const b = PIT[i + 1], n = detail ? 5 : 2, l = Math.hypot(b[0] - a[0], b[1] - a[1]), o: XY = [((b[1] - a[1]) / l) * 0.35, ((a[0] - b[0]) / l) * 0.35]
      const south = i > 1, part = south ? pale : red
      for (let k = 0; k < n; k++) {
        const p = mix2(a, b, k / n), q = mix2(a, b, (k + 1) / n), zp = Math.min(MOUTH, seat(p) + 1.9), zq = Math.min(MOUTH, seat(q) + 1.9)
        const po: XY = [p[0] + o[0] * (area(PIT) > 0 ? 1 : -1), p[1] + o[1] * (area(PIT) > 0 ? 1 : -1)], qo: XY = [q[0] + o[0] * (area(PIT) > 0 ? 1 : -1), q[1] + o[1] * (area(PIT) > 0 ? 1 : -1)]
        const inn: V3 = [p[0] - po[0], p[1] - po[1], 0]
        if (i === 1) { // the mouth: a dark opening under a beam
          face(dark, [at(p, 0), at(q, 0), at(q, 7.7), at(p, 7.7)], inn); face(red, [at(p, 7.7), at(q, 7.7), at(q, MOUTH), at(p, MOUTH)], inn)
          face(red, [at(p, MOUTH), at(q, MOUTH), at(qo, MOUTH), at(po, MOUTH)], UP); face(red, [at(po, 6), at(qo, 6), at(qo, MOUTH), at(po, MOUTH)], [-inn[0], -inn[1], 0])
        } else {
          face(part, [at(p, 0), at(q, 0), at(q, zq), at(p, zp)], inn); face(part, [at(p, zp), at(q, zq), at(qo, zq), at(po, zp)], UP)
          face(part, [at(po, 0), at(qo, 0), at(qo, zq), at(po, zp)], [-inn[0], -inn[1], 0])
        }
      }
      if (i === 0 || i === 3) { const e = i === 0 ? a : b, z = seat(e) + 1.9, x: XY = [e[0] + o[0] * (area(PIT) > 0 ? 1 : -1), e[1] + o[1] * (area(PIT) > 0 ? 1 : -1)]; face(part, [at(e, 0), at(x, 0), at(x, z), at(e, z)], i === 0 ? [a[0] - b[0], a[1] - b[1], 0] : [b[0] - a[0], b[1] - a[1], 0]) }
    })
    for (const c of [PIT[1], PIT[2]]) prism(red, [[c[0] - 0.4, c[1] - 0.4], [c[0] + 0.1, c[1] - 0.4], [c[0] + 0.1, c[1] + 0.1], [c[0] - 0.4, c[1] + 0.1]], 5, MOUTH + 0.03)
    { const c = PIT[3]; prism(pale, [[c[0] - 0.15, c[1] - 0.42], [c[0] + 0.42, c[1] - 0.42], [c[0] + 0.42, c[1] + 0.12], [c[0] - 0.15, c[1] + 0.12]], 0, seat(c) + 1.93) }
    if (detail) tunnelLetters(gold)
    // the low opening on the axis: a pale roof slab over a dark front
    const [a, b, c, d] = WEST
    face(pale, [at(a, 3.6), at([-85.6, b[1]], 3.6), at([-85.6, c[1]], 3.6), at(d, 3.6)], UP)
    face(dark, [at([-85.6, b[1]], 0), at([-85.6, c[1]], 0), at([-85.6, c[1]], 3), at([-85.6, b[1]], 3)], [1, 0, 0])
    face(pale, [at([-85.6, b[1]], 3), at([-85.6, c[1]], 3), at([-85.6, c[1]], 3.6), at([-85.6, b[1]], 3.6)], [1, 0, 0])
    for (const y of [a[1], d[1]]) prism(pale, [[-93, y - 0.25], [-82.6, y - 0.25], [-82.6, y + 0.25], [-93, y + 0.25]], 0, 4.2)
    prism(pale, [[-93.3, a[1]], [-93, a[1]], [-93, d[1]], [-93.3, d[1]]], 0, 4.8)
  }

  // Stands' upper ends: the zigzag walls beside the peristyle, the clock towers and the parapet of the lower tier.
  for (const sg of [1, -1]) {
    const f = (p: XY): XY => (sg > 0 ? p : flip(p))
    const tops = [35.7, 32.4, 29.4, 29.4], parts = [pale, white, white, white]
    ZIG.slice(0, -1).forEach((a, i) => wall(parts[i], f(a), f(ZIG[i + 1]), sg * 1.1, 0, tops[i]))
    // round the corners
    for (const i of [1, 2, 3]) { const c = ZIG[i], z = Math.max(tops[i - 1], tops[i]) + 0.02; prism(z > 35 ? pale : white, [[c[0] - 0.75, c[1] - 0.75], [c[0] + 0.75, c[1] - 0.75], [c[0] + 0.75, c[1] + 0.75], [c[0] - 0.75, c[1] + 0.75]].map((p) => f(p as XY)), 0, z) }
    prism(white, PYLON.map(f), 0, 27.2)
    if (detail) { // a sunk roof, the clock (north) and the dial (south) towards the field, small windows
      PYLON.forEach((p, i) => wall(white, f(p), f(PYLON[(i + 1) % 4]), sg * 0.4, 27.15, 28))
      const a = PYLON[1], b = PYLON[2], l = Math.hypot(b[0] - a[0], b[1] - a[1]), d: XY = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], n: XY = [d[1], -d[0]]
      const N: XY = n[0] < 0 ? n : [-n[0], -n[1]], cc = mix2(a, b, 0.5)
      const pl = (u: number, v: number, w: number): V3 => at(f([cc[0] - d[0] * sg * -u * 1 + N[0] * (w + 0.08), cc[1] - d[1] * sg * -u + N[1] * (w + 0.08)]), 23.9 + v)
      const pen = new Pen().circle([0, 0], 1.75, 1.75, 20)
      strokes(dark, pen.paths, { width: 0.22, depth: 0.12, place: pl })
      const hands = sg > 0 ? [[[0, 0], [0.75, 1.1]], [[0, 0], [-0.75, -0.55]]] : [[[-0.35, -0.9], [0.45, 1.15]]]
      strokes(dark, hands as XY[][], { width: 0.2, depth: 0.12, place: pl })
      for (let i = 0; i < 12; i++) { if (sg < 0 && (i > 7 && i < 11)) continue; const t = (i / 12) * 2 * Math.PI; strokes(dark, [[[1.2 * Math.sin(t), 1.2 * Math.cos(t)], [1.5 * Math.sin(t), 1.5 * Math.cos(t)]]], { width: 0.16, depth: 0.12, place: pl }) }
    }
  }
  {
    const e = loops.filter((n) => n.u >= END || n.u === 0).sort((a, b) => (a.u === 0 ? a.u + LOOP : a.u) + a.w * 0.01 - ((b.u === 0 ? b.u + LOOP : b.u) + b.w * 0.01))
    for (let k = 0; k + 1 < e.length; k++) { const a = on(CA, e[k], true), b = on(CA, e[k + 1], true); wall(pale, a, b, -0.4, 0, 13.9) }
  }

  peristyle(detail, { pale, white, red, gold, glass, lamp, dark })
  // the south edge of the lower tier, along its own corners
  const edge = arcs.map((n) => on(CA, n, false)).filter((p) => p[1] < 0)
  const front = (x: number) => { for (let i = 0; i + 1 < edge.length; i++) { const [a, b] = [edge[i], edge[i + 1]]; if ((a[0] - x) * (b[0] - x) <= 0 && a[1] < -40 && a[0] !== b[0]) return mix(a[1], b[1], (x - a[0]) / (b[0] - a[0])) } return -73 }
  tower(detail, front, { pale, white, red, gold, glass, lamp, dark })
  boards(detail, { pale, white, red, gold, glass, lamp, dark })

  // Flagpoles round the rim, and the light masts behind it (lidar).
  if (detail) for (let k = 0; k + 1 < upper.length; k++) {
    const n = upper[k], m = upper[k + 1]
    if (n.pale || n.u < 2 || n.u > END - 2) continue
    for (const t of [0.5]) {
      const p = mix2(inset(n, 0.17), inset(m, 0.17), t)
      if (p[1] < -75 && p[0] > -99 && p[0] < 61) continue
      if (p[0] < -150 && Math.abs(p[1]) < 29) continue
      shaft(pale, p, 0.15, Z3 + 1, 0.12, Z3 + 7, 3)
    }
  }
  for (const [x, y, z, w, h] of [[23.2, 118.2, 59.7, 7, 5.4], [-41, 115.6, 59.7, 7, 5.4], [101, 106.8, 43.6, 6, 2.6], [-114, 91.6, 43.6, 6, 2.6], [-114, -91.4, 43.6, 6, 2.6], [101, -106.4, 43.6, 6, 2.6]]) {
    if (!detail && z < 50) continue
    const l = Math.hypot(x, y), n: XY = [-x / l, -y / l], s: XY = [-n[1], n[0]], q = (a: number, b: number): XY => [x + s[0] * a + n[0] * b, y + s[1] * a + n[1] * b]
    shaft(pale, [x, y], 0.75, 0, 0.45, z - 0.3, detail ? 10 : 6)
    prism(dark, [q(-w / 2, 0.45), q(w / 2, 0.45), q(w / 2, 0.95), q(-w / 2, 0.95)], z - h, z, dark, true)
    if (!detail) lamp.lens(at(q(0.35 - w / 2, 0.95), z - h / 2), at(q(w / 2 - 0.35, 0.95), z - h / 2), h - 0.7, [n[0], n[1], 0])
    const rows = detail ? (h > 3 ? 5 : 2) : 0
    for (let i = 0; i < rows; i++) for (let j = 0; j < 6; j++) { const a = -w / 2 + ((j + 0.5) * w) / 6, zz = z - ((i + 0.5) * h) / rows; face(lamp, [at(q(a - 0.38, 1.04), zz - 0.36), at(q(a + 0.38, 1.04), zz - 0.36), at(q(a + 0.38, 1.04), zz + 0.36), at(q(a - 0.38, 1.04), zz + 0.36)], [n[0], n[1], 0]) }
  }

  const all = { pale, white, red, gold, glass, lamp, dark }
  for (const p of Object.values(all)) { // corners that should be one are written once
    p.pos = p.pos.map((v) => Math.round(v * 1000) / 1000 + 0)
    p.nrm = p.nrm.map((v) => Math.round(v * 1000) / 1000 + 0)
  }
  return all
}
type Parts = Record<'pale' | 'white' | 'red' | 'gold' | 'glass' | 'lamp' | 'dark', Part>

/** "SC" interlocked and "FIGHT ON!" on the tunnel's north wall, read on the drone photo. */
function tunnelLetters(p: Part) {
  const a = PIT[1], b = PIT[0], l = Math.hypot(b[0] - a[0], b[1] - a[1]), d: XY = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], n: XY = [d[1], -d[0]]
  // u runs along the wall from the mouth towards the field, which is left to right for a reader in the pit
  const place = (u: number, v: number, w: number): V3 => [a[0] + d[0] * u + n[0] * (w + 0.02), a[1] + d[1] * u + n[1] * (w + 0.02), v]
  // the C first, 5 cm flatter than the S that runs over it
  strokes(p, [[[5.1, 3.5], [5.1, 4.1], [4.5, 4.6], [3.5, 4.6], [2.9, 4.1], [2.9, 1.4], [3.5, 0.85], [4.5, 0.85], [5.1, 1.35], [5.1, 2]]], { width: 0.62, depth: 0.08, place: (u, v, w) => place(u, v + 1.25, w) })
  strokes(p, [[[4.1, 5.9], [4.1, 6.4], [3.5, 7], [2.5, 7], [1.9, 6.4], [1.9, 5.7], [4.1, 4.1], [4.1, 3.4], [3.5, 2.8], [2.5, 2.8], [1.9, 3.4], [1.9, 3.9]]], { width: 0.62, depth: 0.16, place: (u, v, w) => place(u, v + 1.25, w) })
  let u = 10.2
  for (const c of 'FIGHT ON!') { const g = GLYPH[c]; if (g) strokes(p, g.p.map((q) => q.map(([x, y]) => [u + x * 0.62, 1.35 + y * 1.25] as XY)), { width: 0.17, depth: 0.1, place }); u += (g ? g.w * 0.62 : 0.3) + 0.27 }
}
/** Block capitals on a unit height: centre-lines of the condensed sans on the arch. */
const GLYPH: Record<string, { w: number; p: XY[][] }> = {
  A: { w: 0.72, p: [[[0, 0], [0.36, 1], [0.72, 0]], [[0.13, 0.33], [0.59, 0.33]]] },
  C: { w: 0.6, p: [[[0.6, 0.76], [0.55, 0.92], [0.4, 1], [0.2, 1], [0.05, 0.9], [0, 0.72], [0, 0.28], [0.05, 0.1], [0.2, 0], [0.4, 0], [0.55, 0.08], [0.6, 0.24]]] },
  E: { w: 0.5, p: [[[0.5, 1], [0, 1], [0, 0], [0.5, 0]], [[0, 0.52], [0.42, 0.52]]] },
  F: { w: 0.5, p: [[[0.5, 1], [0, 1], [0, 0]], [[0, 0.52], [0.42, 0.52]]] },
  G: { w: 0.62, p: [[[0.6, 0.78], [0.55, 0.92], [0.4, 1], [0.2, 1], [0.05, 0.9], [0, 0.72], [0, 0.28], [0.05, 0.1], [0.2, 0], [0.42, 0], [0.62, 0.14], [0.62, 0.46], [0.36, 0.46]]] },
  H: { w: 0.6, p: [[[0, 0], [0, 1]], [[0.6, 0], [0.6, 1]], [[0, 0.52], [0.6, 0.52]]] },
  I: { w: 0.06, p: [[[0.03, 0], [0.03, 1]]] },
  L: { w: 0.48, p: [[[0, 1], [0, 0], [0.48, 0]]] },
  M: { w: 0.8, p: [[[0, 0], [0, 1], [0.4, 0.2], [0.8, 1], [0.8, 0]]] },
  N: { w: 0.62, p: [[[0, 0], [0, 1], [0.62, 0], [0.62, 1]]] },
  O: { w: 0.62, p: [[[0.2, 0], [0.42, 0], [0.57, 0.1], [0.62, 0.28], [0.62, 0.72], [0.57, 0.9], [0.42, 1], [0.2, 1], [0.05, 0.9], [0, 0.72], [0, 0.28], [0.05, 0.1], [0.2, 0]]] },
  R: { w: 0.58, p: [[[0, 0], [0, 1], [0.4, 1], [0.55, 0.9], [0.58, 0.75], [0.52, 0.58], [0.38, 0.5], [0, 0.5]], [[0.34, 0.5], [0.58, 0]]] },
  S: { w: 0.58, p: [[[0.56, 0.8], [0.48, 0.95], [0.32, 1], [0.12, 0.96], [0.02, 0.8], [0.06, 0.63], [0.29, 0.52], [0.52, 0.4], [0.57, 0.22], [0.47, 0.05], [0.28, 0], [0.1, 0.04], [0.01, 0.2]]] },
  T: { w: 0.58, p: [[[0, 1], [0.58, 1]], [[0.29, 1], [0.29, 0]]] },
  U: { w: 0.6, p: [[[0, 1], [0, 0.26], [0.06, 0.08], [0.2, 0], [0.4, 0], [0.54, 0.08], [0.6, 0.26], [0.6, 1]]] },
  '!': { w: 0.06, p: [[[0.03, 1], [0.03, 0.32]], [[0.03, 0.12], [0.03, 0]]] },
}

// ---------------------------------------------------------------------------
// The peristyle: two arcades of seven round arches a side on an arc, front and
// back, with a covered walk between; the arch block in the middle.
const ARC: XY = [67.6, MID], RF = 87, RB = 78.6, FLOOR = 0
const FIRST = 11.1, PITCH = 6.35, HALF = 2.1, SPRING = 18.8, ROOF = 23.3, PARAPET = 25.5
function peristyle(detail: boolean, { pale, white, red, gold, glass, dark }: Parts) {
  const round = (s: number, r: number): XY => [ARC[0] + r * Math.cos(s / RF), ARC[1] + r * Math.sin(s / RF)]
  /** Along the arc, but straight across each opening: every arch is flat. */
  const q = (s: number, r: number): XY => {
    const c = FIRST + Math.round((Math.abs(s) - FIRST) / PITCH) * PITCH, d = Math.abs(s) - c
    if (Math.abs(d) >= HALF || c < FIRST || c > FIRST + 6 * PITCH) return round(s, r)
    return mix2(round(Math.sign(s) * (c - HALF), r), round(Math.sign(s) * (c + HALF), r), (d + HALF) / (2 * HALF))
  }
  const segs = 8
  const arch = (sg: number, i: number, r: number, n: 1 | -1, top: number) => {
    const c = FIRST + i * PITCH, lo = i === 0 ? 7.7 : c - PITCH / 2, hi = i === 6 ? 53 : c + PITCH / 2, m: V3 = [n * Math.cos((sg * c) / RF), n * Math.sin((sg * c) / RF), 0]
    const P = (s: number, z: number) => at(q(sg * s, r), z)
    face(white, [P(lo, FLOOR), P(c - HALF, FLOOR), P(c - HALF, top), P(lo, top)], m)
    face(white, [P(c + HALF, FLOOR), P(hi, FLOOR), P(hi, top), P(c + HALF, top)], m)
    for (let j = 0; j < segs; j++) { const a = (j / segs) * Math.PI, b = ((j + 1) / segs) * Math.PI, x = (t: number) => c - HALF * Math.cos(t), z = (t: number) => SPRING + HALF * Math.sin(t); face(white, [P(x(a), z(a)), P(x(b), z(b)), P(x(b), top), P(x(a), top)], m) }
  }
  const soffit = (sg: number, i: number, r0: number, r1: number) => {
    const c = FIRST + i * PITCH, P = (s: number, r: number, z: number) => at(q(sg * s, r), z), t: V3 = [-Math.sin((sg * c) / RF) * sg, Math.cos((sg * c) / RF) * sg, 0]
    face(white, [P(c - HALF, r0, FLOOR), P(c - HALF, r1, FLOOR), P(c - HALF, r1, SPRING), P(c - HALF, r0, SPRING)], t)
    face(white, [P(c + HALF, r0, FLOOR), P(c + HALF, r1, FLOOR), P(c + HALF, r1, SPRING), P(c + HALF, r0, SPRING)], [-t[0], -t[1], 0])
    for (let j = 0; j < segs; j++) { const a = (j / segs) * Math.PI, b = ((j + 1) / segs) * Math.PI, x = (u: number) => c - HALF * Math.cos(u), z = (u: number) => SPRING + HALF * Math.sin(u), k = Math.cos((a + b) / 2); face(white, [P(x(a), r0, z(a)), P(x(b), r0, z(b)), P(x(b), r1, z(b)), P(x(a), r1, z(a))], [t[0] * k, t[1] * k, -Math.sin((a + b) / 2)]) }
  }
  for (const sg of [1, -1]) {
    for (let i = 0; i < 7; i++) {
      const c = FIRST + i * PITCH, lo = i === 0 ? 7.7 : c - PITCH / 2, hi = i === 6 ? 53 : c + PITCH / 2, P = (s: number, r: number, z: number) => at(q(sg * s, r), z)
      arch(sg, i, RF, 1, PARAPET); arch(sg, i, RB, -1, PARAPET)
      if (detail) {
        const t = 2.2, ceil = 22.4
        arch(sg, i, RF - t, -1, ceil); arch(sg, i, RB + t, 1, ceil); soffit(sg, i, RF - t, RF); soffit(sg, i, RB, RB + t)
        const S = [lo, c - HALF, c + HALF, hi]
        for (let k = 0; k < 3; k++) face(white, [P(S[k], RB + t, ceil), P(S[k + 1], RB + t, ceil), P(S[k + 1], RF - t, ceil), P(S[k], RF - t, ceil)], DOWN)
        // the bronze plaque on the pier, and its flagpole
        const s = c + PITCH / 2, u = (x: number, z: number) => P(s + x, RF + 0.09, z)
        if (i < 6) { face(dark, [u(-0.5, 14.9), u(0.5, 14.9), u(0.5, 16.5), u(-0.5, 16.5)], [Math.cos((sg * s) / RF), Math.sin((sg * s) / RF), 0]); { const o: XY = i ? q(sg * s, RF + 0.35) : [154.92, q(sg * s, RF)[1]]; shaft(dark, o, 0.13, 21, 0.09, 31.5, 4); face(dark, [0, 1, 2, 3].map((k) => [o[0] + 0.13 * Math.cos((k * Math.PI) / 2), o[1] + 0.13 * Math.sin((k * Math.PI) / 2), 21] as V3), DOWN) } }
      } else soffit(sg, i, RB, RF)
      for (const [r0, r1] of [[RF - 0.5, RF], [RB, RB + 0.5]]) {
        const inner = r0 === RB ? r1 : r0, d = r0 === RB ? 1 : -1, m: V3 = [d * Math.cos((sg * c) / RF), d * Math.sin((sg * c) / RF), 0]
        const cut = [lo, c - HALF, c + HALF, hi]
        for (let k = 0; k + 1 < cut.length; k++) face(white, [P(cut[k], r0, PARAPET), P(cut[k + 1], r0, PARAPET), P(cut[k + 1], r1, PARAPET), P(cut[k], r1, PARAPET)], UP)
        for (let k = 0; k < 3; k++) face(white, [P(cut[k], inner, ROOF), P(cut[k + 1], inner, ROOF), P(cut[k + 1], inner, PARAPET), P(cut[k], inner, PARAPET)], m)
      }
      for (const [a, b] of [[lo, c - HALF], [c - HALF, c + HALF], [c + HALF, hi]]) face(pale, [P(a, RB + 0.5, ROOF), P(b, RB + 0.5, ROOF), P(b, RF - 0.5, ROOF), P(a, RF - 0.5, ROOF)], UP)
    }
    // its far end, against the clock tower
    face(white, [at(q(sg * 53, RB), FLOOR), at(q(sg * 53, RF), FLOOR), at(q(sg * 53, RF), PARAPET), at(q(sg * 53, RB), PARAPET)], [-Math.sin((sg * 53) / RF) * sg, Math.cos((sg * 53) / RF) * sg, 0])
    wall(white, q(sg * 52.6, RF - 0.5), q(sg * 52.6, RB + 0.5), sg * -0.35, ROOF - 0.05, PARAPET)
    // the low office block outside the clock tower, seven metres high (lidar, OSM)
    const f = (p: XY): XY => (sg > 0 ? p : flip(p))
    const block: XY[] = sg > 0 ? [[139.4, 50], [146.6, 55.4], [150.2, 58.4], [142.6, 68.6], [135.4, 62.4]] : [[139.4, 50], [143, 52.6], [153.8, 59.6], [152.6, 63.4], [147.6, 67.2], [144.2, 70.6], [136, 63.6]]
    prism(white, block.map(f), FLOOR, 20, pale)
    if (detail) { // the plaques (dark panels) along its front, a door
      const a = f(sg > 0 ? [139.4, 50] : [143, 52.6]), b = f(sg > 0 ? [146.6, 55.4] : [153.8, 59.6]), l = Math.hypot(b[0] - a[0], b[1] - a[1]), d: XY = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
      const n: XY = d[1] * a[0] - d[0] * a[1] > 0 && sg > 0 ? [d[1], -d[0]] : sg > 0 ? [d[1], -d[0]] : [-d[1], d[0]]
      const count = sg > 0 ? 6 : 4, w = l / (count + 1)
      for (let i = 0; i < count; i++) { const s0 = (i + (sg > 0 ? 0.3 : 0.75)) * w, s1 = s0 + w * 0.78, u = (s: number, z: number): V3 => [a[0] + d[0] * s + n[0] * 0.08, a[1] + d[1] * s + n[1] * 0.08, z]; face(dark, [u(s0, 14.6), u(s1, 14.6), u(s1, 17.4), u(s0, 17.4)], [n[0], n[1], 0]) }
      block.forEach((p, i) => wall(white, f(p), f(block[(i + 1) % block.length]), sg * 0.35, 19.95, 20.7))
    }
  }

  // The arch block: 11.5 m deep; its outline read on the square-on photo of December 2022.
  const X0 = 143.8, X1 = 155.3, AW = 3.36, AS = 23.1
  const bow = (y0: number, z0: number, y1: number, z1: number, n: number): XY[] => Array.from({ length: n + 1 }, (_, i) => { const t = (i / n) * (Math.PI / 2); return [y1 - (y1 - y0) * Math.cos(t), z0 - (z0 - z1) * Math.sin(t)] as XY }) // concave, from upright to level
  const n = detail ? 5 : 3
  const outline: XY[] = [[0, 36], [5, 36], ...bow(5, 36, 6.6, 34.7, n).slice(1), [8.4, 34.7]]
  const wing: XY[] = [[8.4, 31], [9.2, 31], ...bow(9.2, 31, 14.2, PARAPET, n + 1).slice(0)]
  const heads: XY[] = Array.from({ length: segs + 1 }, (_, i) => [AW * Math.sin((i / segs) * (Math.PI / 2)), AS + AW * Math.cos((i / segs) * (Math.PI / 2))] as XY)
  const topAt = (y: number) => { for (let i = 0; i + 1 < outline.length; i++) if (y <= outline[i + 1][0] + 1e-9) { const a = outline[i], b = outline[i + 1]; return b[0] === a[0] ? b[1] : mix(a[1], b[1], (y - a[0]) / (b[0] - a[0])) } return 34.7 }
  const cols = [...new Set([...heads.map((h) => h[0]), ...outline.map((o) => o[0]), 4.2])].sort((a, b) => a - b)
  const headAt = (y: number) => { if (y >= AW - 1e-9) return FLOOR; for (let i = 0; i < segs; i++) if (y <= heads[i + 1][0] + 1e-9) return mix(heads[i][1], heads[i + 1][1], (y - heads[i][0]) / (heads[i + 1][0] - heads[i][0])); return AS }
  for (const sg of [1, -1]) {
    const Y = (y: number) => MID + sg * y
    for (const x of [X0, X1]) for (let i = 0; i + 1 < cols.length; i++) {
      const a = cols[i], b = cols[i + 1], solid = a >= AW - 1e-9
      face(white, [[x, Y(a), solid ? FLOOR : headAt(a)], [x, Y(b), solid ? FLOOR : b >= AW - 1e-9 ? AS : headAt(b)], [x, Y(b), topAt(b)], [x, Y(a), topAt(a)]], [x === X0 ? -1 : 1, 0, 0])
    }
    for (let i = 0; i < segs; i++) { const a = heads[i], b = heads[i + 1]; face(white, [[X0, Y(a[0]), a[1]], [X1, Y(a[0]), a[1]], [X1, Y(b[0]), b[1]], [X0, Y(b[0]), b[1]]], [0, -sg * (a[0] + b[0]), -2 * ((a[1] + b[1]) / 2 - AS)]) }
    face(white, [[X0, Y(AW), FLOOR], [X1, Y(AW), FLOOR], [X1, Y(AW), AS], [X0, Y(AW), AS]], [0, -sg, 0])
    // the top: a sunk roof behind parapets
    const inset = 1.2
    for (let i = 0; i + 1 < cols.length; i++) {
      const a = cols[i], b = cols[i + 1], za = topAt(a), zb = topAt(b), up: V3 = [0, sg * (za - zb), b - a]
      const spans: [number, number][] = b <= 4.2 + 1e-9 ? [[X0, X0 + inset], [X1 - inset, X1]] : [[X0, X1]]
      for (const [x0, x1] of spans) face(white, [[x0, Y(a), za], [x1, Y(a), za], [x1, Y(b), zb], [x0, Y(b), zb]], up)
    }
    face(white, [[X0 + inset, Y(4.2), 34.4], [X1 - inset, Y(4.2), 34.4], [X1 - inset, Y(4.2), 36], [X0 + inset, Y(4.2), 36]], [0, -sg, 0])
    for (const [x, d] of [[X0 + inset, 1], [X1 - inset, -1]]) face(white, [[x, Y(0), 34.4], [x, Y(4.2), 34.4], [x, Y(4.2), 36], [x, Y(0), 36]], [d, 0, 0])
    face(white, [[X0 + inset, Y(0), 34.4], [X1 - inset, Y(0), 34.4], [X1 - inset, Y(4.2), 34.4], [X0 + inset, Y(4.2), 34.4]], UP)
    face(white, [[X0, Y(8.4), FLOOR], [X1, Y(8.4), FLOOR], [X1, Y(8.4), 34.7], [X0, Y(8.4), 34.7]], [0, sg, 0])
    // the curved shoulders down to the arcades, one over the front wall, one over the back
    for (const [x0, x1] of [[X1 - 2.6, X1 - 0.5], [X0 + 0.4, X0 + 2.4]]) for (let i = 0; i + 1 < wing.length; i++) {
      const a = wing[i], b = wing[i + 1], lo = PARAPET - 3.4
      if (b[0] - a[0] < 1e-6) continue
      for (const x of [x0, x1]) face(white, [[x, Y(a[0]), lo], [x, Y(b[0]), lo], [x, Y(b[0]), b[1]], [x, Y(a[0]), a[1]]], [x === x0 ? -1 : 1, 0, 0])
      face(white, [[x0, Y(a[0]), a[1]], [x1, Y(a[0]), a[1]], [x1, Y(b[0]), b[1]], [x0, Y(b[0]), b[1]]], [0, sg * (a[1] - b[1]), b[0] - a[0]])
      face(white, [[x0, Y(a[0]), lo], [x1, Y(a[0]), lo], [x1, Y(b[0]), lo], [x0, Y(b[0]), lo]], DOWN)
      if (i + 2 === wing.length) face(white, [[x0, Y(b[0]), lo], [x1, Y(b[0]), lo], [x1, Y(b[0]), b[1]], [x0, Y(b[0]), b[1]]], [0, sg, 0])
    }
    // shallow piers either side of the arch, their pedestals and the two great bronze plaques
    if (detail) {
      prism(white, [[X1 - 0.1, Y(3.9)], [X1 + 0.45, Y(3.9)], [X1 + 0.45, Y(7.4)], [X1 - 0.1, Y(7.4)]], FLOOR, 29.4)
      face(dark, [[X1 + 0.54, Y(4.7), 15.5], [X1 + 0.54, Y(6.5), 15.5], [X1 + 0.54, Y(6.5), 18.1], [X1 + 0.54, Y(4.7), 18.1]], [1, 0, 0])
      prism(white, [[X1 + 0.3, Y(4.5)], [159.2, Y(4.5)], [159.2, Y(6.6)], [X1 + 0.3, Y(6.6)]], FLOOR, 14.3)
      prism(white, [[X1 + 0.3, Y(4.8)], [158.2, Y(4.8)], [158.2, Y(6.3)], [X1 + 0.3, Y(6.3)]], 14.2, 15.2)
      face(dark, [[159.28, Y(5), 13.4], [159.28, Y(6.1), 13.4], [159.28, Y(6.1), 14], [159.28, Y(5), 14]], [1, 0, 0])
    }
  }
  if (detail) {
    // "LOS ANGELES MEMORIAL COLISEUM" and the five rings on the outside
    const words: [string, number, number][] = [['LOS ANGELES', 32.75, 11.9], ['MEMORIAL', 31.1, 9.3], ['COLISEUM', 29.45, 8.7]]
    for (const [w, z, width] of words) {
      const h = 1.2
      const raw = [...w].reduce((s, c) => s + (GLYPH[c] ? GLYPH[c].w * h : 0.35), 0), k = (width - raw) / (w.length - 1)
      let u = -width / 2
      for (const c of w) { const g = GLYPH[c]; if (g) strokes(dark, g.p.map((l) => l.map(([x, y]) => [u + x * h, z + y * h] as XY)), { width: 0.17, depth: 0.42, place: (a, b, d) => [X1 + 0.02 + d, MID + a, b] }); u += (g ? g.w * h : 0.35) + k }
    }
    // the rings' real blue, yellow, black, green and red in the nearest of the six materials
    const R = 0.68
    for (const [i, part] of [[0, glass], [2, dark], [4, red], [1, gold], [3, dark]] as [number, Part][]) {
      const y = (i - 2) * 0.82, z = i % 2 ? 27.65 : 28.35, w0 = i % 2 ? 0.1 : 0.02
      strokes(part, new Pen().circle([y, z], R, R, 16).paths, { width: 0.2, depth: 0.12 + w0, place: (a, b, d) => [X1 + 0.02 + d, MID + a, b] })
    }
    // the small video board over the arch, towards the field (July 2026)
    prism(dark, [[X0 - 0.7, MID - 3.4], [X0 + 0.1, MID - 3.4], [X0 + 0.1, MID + 3.4], [X0 - 0.7, MID + 3.4]], 28, 31.6, dark, true)
  }
  // the torch: a stepped base, a tapering shaft and the bronze bowl
  const c: XY = [149.5, MID], sq = (h: number): XY[] => [[c[0] - h, c[1] - h], [c[0] + h, c[1] - h], [c[0] + h, c[1] + h], [c[0] - h, c[1] + h]]
  prism(white, sq(2.9), 34.3, 37.4); prism(white, sq(2), 37.3, 38.4)
  const s = detail ? 12 : 8
  shaft(white, c, 1.5, 38.3, 0.98, 45.4, s, true, 0.5)
  shaft(dark, c, 0.82, 45.4, 0.74, 46.4, s, false, 0.5); shaft(dark, c, 0.74, 46.4, 1.02, 47.7, s, false, 0.5); shaft(dark, c, 1.25, 47.7, 1.25, 48.2, s, true, 0.5)
  face(dark, Array.from({ length: s }, (_, i) => [c[0] + 1.25 * Math.cos(((i + 0.5) / s) * 2 * Math.PI), c[1] + 1.25 * Math.sin(((i + 0.5) / s) * 2 * Math.PI), 47.7] as V3), DOWN)
  if (detail) for (let i = 0; i < 4; i++) { // flutes as proud ribs
    for (const k of [-0.42, 0, 0.42]) { const a = (i * Math.PI) / 2, d: XY = [Math.cos(a), Math.sin(a)], t: XY = [-d[1], d[0]], q2 = (u: number, v: number): XY => [c[0] + d[0] * v + t[0] * (k + u), c[1] + d[1] * v + t[1] * (k + u)]
      const r0 = 1.62, r1 = 1.08, A = [q2(-0.12, r0), q2(0.12, r0)], B = [q2(-0.12, r1), q2(0.12, r1)], I = [q2(-0.12, 1.3), q2(0.12, 1.3)], J = [q2(-0.12, 0.8), q2(0.12, 0.8)]
      face(white, [at(A[0], 38.4), at(A[1], 38.4), at(B[1], 44.8), at(B[0], 44.8)], [d[0], d[1], 0])
      face(white, [at(A[0], 38.4), at(I[0], 38.4), at(J[0], 44.8), at(B[0], 44.8)], [-t[0], -t[1], 0]); face(white, [at(A[1], 38.4), at(I[1], 38.4), at(J[1], 44.8), at(B[1], 44.8)], [t[0], t[1], 0])
      face(white, [at(B[0], 44.8), at(B[1], 44.8), at(J[1], 44.8), at(J[0], 44.8)], UP) }
  }
}

// ---------------------------------------------------------------------------
// The suite and press tower.
function tower(detail: boolean, front: (x: number) => number, { pale, white, red, glass, lamp, dark }: Parts) {
  const back = (x: number): XY => { let best: XY = [x, -114], d = 1e9; for (let u = END - 22; u <= END; u += 0.05) { const p = CR(u); if (Math.abs(p[0] - x) < d && p[1] < 0) { d = Math.abs(p[0] - x); best = p } } return [x, best[1] - 0.35] }
  const B = BACK_X.map(back), N = UPPER.length
  const pick = detail ? UPPER.map((_, i) => i) : [0, 3, 5, 8, 10, 12, 14, 16]
  /** A point behind (d > 0) the upper front at station i, or in front of it (the lower front is d = -1). */
  const U = (i: number, d: number): XY => { const l = Math.hypot(B[i][0] - UPPER[i][0], B[i][1] - UPPER[i][1]); return mix2(UPPER[i], B[i], Math.min(1, d / l)) }
  const deep = (i: number) => Math.hypot(B[i][0] - UPPER[i][0], B[i][1] - UPPER[i][1])
  const L = (i: number, q: number): XY => mix2(LOWER[i - LOW0], UPPER[i], q)
  type At = (i: number, d: number) => XY
  /** A body swept along stations: front at d0, back at d1, from z0 to z1. */
  const sweep = (p: Part, P: At, st: number[], d0: number | ((i: number) => number), d1: number | ((i: number) => number), z0: number, z1: number, o: { top?: Part | null; under?: boolean; back?: boolean; front?: boolean; ends?: boolean } = {}) => {
    const D = (d: number | ((i: number) => number), i: number) => (typeof d === 'number' ? d : d(i))
    for (let k = 0; k + 1 < st.length; k++) {
      const i = st[k], j = st[k + 1], a = P(i, D(d0, i)), b = P(j, D(d0, j)), c = P(j, D(d1, j)), e = P(i, D(d1, i)), m: V3 = [a[0] - e[0] + b[0] - c[0], a[1] - e[1] + b[1] - c[1], 0]
      if (o.front !== false) face(p, [at(a, z0), at(b, z0), at(b, z1), at(a, z1)], m)
      if (o.back !== false) face(p, [at(e, z0), at(c, z0), at(c, z1), at(e, z1)], [-m[0], -m[1], 0])
      if (o.top !== null) face(o.top ?? p, [at(a, z1), at(b, z1), at(c, z1), at(e, z1)], UP)
      if (o.under) face(p, [at(a, z0), at(b, z0), at(c, z0), at(e, z0)], DOWN)
    }
    if (o.ends !== false) for (const [i, s] of [[st[0], -1], [st[st.length - 1], 1]]) { const a = P(i, D(d0, i)), e = P(i, D(d1, i)); face(p, [at(a, z0), at(e, z0), at(e, z1), at(a, z1)], [s, 0, 0]) }
  }
  const all = pick, low = pick.filter((i) => i >= LOW0), REAR = (i: number) => deep(i)
  const upto = (x: number) => low.filter((i) => UPPER[i][0] <= x)
  const mid = upto(30.1), seats = upto(36.1)

  // below the seats' line: the body that stands in the bowl
  sweep(white, U, all, 0, REAR, 0, 29.6, { top: null })
  // lower storeys: two dark loge decks under a pale canopy
  const ql = (m: number) => (i: number) => { const l = Math.hypot(L(i, 0)[0] - L(i, 1)[0], L(i, 0)[1] - L(i, 1)[1]); return l < 1 ? 1 : Math.min(1, m / l) }
  if (detail) {
    sweep(dark, L, low, (i) => (UPPER[i][0] > 30.1 ? 0 : ql(2.6)(i)), 1, 0, 24.2, { back: false, top: null })
    for (const [z0, z1] of [[16.2, 17.5], [19.2, 20.5]]) {
      sweep(dark, L, low, (i) => ql(UPPER[i][0] > 30.1 ? -0.12 : 0.02)(i), ql(0.3), z0, z1 - 0.25, { top: null, under: true })
      sweep(white, L, low, (i) => ql(UPPER[i][0] > 30.1 ? -0.12 : 0.02)(i), ql(0.3), z1 - 0.25, z1)
      sweep(dark, L, low, ql(0.3), ql(2.6), z0, z0 + 0.35, { under: true, front: false, back: false })
    }
    for (let k = 0; k + 1 < mid.length; k++) for (const [z, m] of [[16.55, 0.9], [19.55, 0.8], [19.55, 1.7]]) for (const t of [0.05]) { // loge seats
      const i = mid[k], j = mid[k + 1], P = (s: number, d: number): XY => mix2(L(i, ql(d)(i)), L(j, ql(d)(j)), s)
      const zz = z + (m > 1 ? 0.5 : 0)
      prism(red, [P(t, m), P(t + 0.88, m), P(t + 0.88, m + 0.7), P(t, m + 0.7)], z - 0.2, zz + 0.85)
    }
    sweep(pale, L, mid, 0, ql(2.6), 23, 23.35, { under: true, back: false })
    for (let k = 0; k + 1 < mid.length; k++) for (let s = 0; s < 2; s++) { // its ribs
      const i = mid[k], j = mid[k + 1], P = (t: number, d: number): XY => mix2(L(i, ql(d)(i)), L(j, ql(d)(j)), t), t = (s + 0.4) / 2
      prism(white, [P(t, 0.1), P(t + 0.03, 0.1), P(t + 0.03, 2.55), P(t, 2.55)], 23.3, 23.55)
    }
  } else {
    sweep(dark, L, low, 0, 1, 0, 24.2, { back: false, top: null })
  }
  // the terrace and its parapet
  sweep(white, L, low, detail ? ql(2.2) : 0, 1, 24.2, 24.8, { top: pale, back: false, under: detail })
  const far = low.filter((i) => UPPER[i][0] >= 29.9)
  if (detail) {
    sweep(white, L, mid, ql(5.4), ql(5.7), 24.75, 25.7, {})
    sweep(white, L, far, ql(-0.1), ql(0.35), 23.9, 25.9, { under: true })
    sweep(white, L, far, ql(0.35), ql(2.3), 23.9, 24.75, { under: true, front: false })
  }
  // the club seats climb from the terrace to the slab of the loges
  const rows = detail ? 5 : 1, q0 = 0.58
  for (let r = 0; r < rows; r++) {
    const a = mix(q0, 1, r / rows), b = mix(q0, 1, (r + 1) / rows), z0 = mix(25.9, 30, r / rows), z1 = mix(25.9, 30, (r + 1) / rows)
    for (let k = 0; k + 1 < seats.length; k++) {
      const i = seats[k], j = seats[k + 1]
      if (!detail) { face(white, [at(L(i, a), 24.8), at(L(j, a), 24.8), at(L(j, a), z0), at(L(i, a), z0)], [0, 1, 0]); face(red, [at(L(i, a), z0), at(L(j, a), z0), at(L(j, b), z1), at(L(i, b), z1)], UP); continue }
      const cols: [number, number, Part][] = [[0, 0.09, pale], [0.09, 0.5, red], [0.5, 0.59, pale], [0.59, 1, red]]
      for (const [s, t, p] of cols) {
        const P = (x: number, q: number, z: number) => at(mix2(L(i, q), L(j, q), x), z)
        face(r === 0 ? white : p, [P(s, a, r === 0 ? 24.8 : z0), P(t, a, r === 0 ? 24.8 : z0), P(t, a, z1), P(s, a, z1)], [0, 1, 0]); face(p, [P(s, a, z1), P(t, a, z1), P(t, b, z1), P(s, b, z1)], UP)
      }
    }
  }
  for (const [i, s] of [[seats[0], -1], [seats[seats.length - 1], 1]]) { // the raking walls that end them
    const a = L(i, q0), b = L(i, 1), w = 0.35 * s
    for (const x of [0, w]) face(white, [[a[0] + x, a[1], 24.2], [b[0] + x, b[1], 24.2], [b[0] + x, b[1], 31], [a[0] + x, a[1], 26.9]], [x === 0 ? -s : s, 0, 0])
    face(white, [[a[0], a[1], 26.9], [b[0], b[1], 31], [b[0] + w, b[1], 31], [a[0] + w, a[1], 26.9]], UP)
    face(white, [[a[0], a[1], 24.2], [a[0] + w, a[1], 24.2], [a[0] + w, a[1], 26.9], [a[0], a[1], 26.9]], [0, 1, 0])
  }
  if (detail) for (let k = 1; k + 2 < seats.length; k++) { // little stairheads among the seats, and white benches on the terrace
    const i = seats[k], j = seats[k + 1], P = (x: number, q: number): XY => mix2(L(i, q), L(j, q), x)
    const ring2 = [P(0.44, 0.62), P(0.65, 0.62), P(0.65, 0.78), P(0.44, 0.78)]
    ring2.forEach((p, m) => wall(white, p, ring2[(m + 1) % 4], ccw(ring2) === ring2 ? 0.2 : -0.2, 25, 28.3))
    face(dark, ring2.map((p) => at(p, 27.6)), UP)
    for (const x of [0.15, 0.6]) prism(white, [P(x, 0.51), P(x + 0.2, 0.51), P(x + 0.2, 0.54), P(x, 0.54)], 24.7, 25.8)
  }

  // the loge level: a white slab edge, seats, glass behind, under the press box
  sweep(white, U, all, 0, REAR, 29.6, 32.3, { top: pale })
  const box = detail ? 3.6 : 0.1
  if (detail) {
    sweep(dark, U, all, box, 6.95, 32.3, 35.9, { back: false, top: null })
    for (let k = 0; k + 1 < all.length; k++) {
      const i = all[k], j = all[k + 1], P = (x: number, d: number): XY => mix2(U(i, d), U(j, d), x)
      for (const [y, z] of [[0.5, 33.3], [1.7, 33.7]]) prism(red, [P(0.08, y), P(0.86, y), P(0.86, y + 0.8), P(0.08, y + 0.8)], 32.2, z)
      for (const x of [0.04, 0.37, 0.7]) face(glass, [at(P(x, box - 0.08), 32.5), at(P(x + 0.26, box - 0.08), 32.5), at(P(x + 0.26, box - 0.08), 35.4), at(P(x, box - 0.08), 35.4)], [0, 1, 0])
    }
  } else for (let k = 0; k + 1 < all.length; k++) face(glass, [at(U(all[k], -0.1), 33), at(U(all[k + 1], -0.1), 33), at(U(all[k + 1], -0.1), 35.6), at(U(all[k], -0.1), 35.6)], [0, 1, 0])
  // the press box, its long window, the roof terrace behind a parapet and rail
  sweep(white, U, all, 0, detail ? 7 : REAR, 35.9, detail ? 40.2 : 41.2, { top: pale, under: detail, back: !detail })
  if (!detail) sweep(white, U, all, 0, REAR, 32.3, 35.9, { top: null })
  if (detail) sweep(white, U, all, 0, 0.35, 40.1, 41.2, {})
  for (let k = 0; k + 1 < all.length; k++) {
    const i = all[k], j = all[k + 1], P = (x: number, d: number): XY => mix2(U(i, d), U(j, d), x), n = detail ? 3 : 1
    for (let s = 0; s < n; s++) { const a = detail ? (s + 0.06) / n : 0.02, b = detail ? (s + 0.94) / n : 0.98; face(glass, [at(P(a, -0.08), 37.2), at(P(b, -0.08), 37.2), at(P(b, -0.08), 39.2), at(P(a, -0.08), 39.2)], [0, 1, 0]) }
    if (detail) { // the rail
      const p = P(0, 0.17), q = P(1, 0.17)
      wall(dark, p, q, 0.08, 42.1, 42.25, true)
      for (const x of [0, 0.5]) shaft(dark, P(x, 0.17), 0.08, 41.15, 0.08, 42.15, 3, false)
    }
  }
  // behind it: bar level, light canopy, roof houses, stepping down to the rim
  const easter = all.filter((i) => UPPER[i][0] >= 29.9 && UPPER[i][0] < 50)
  const houses = detail ? [all.filter((i) => i > 0 && UPPER[i][0] <= -25.9), all.filter((i) => UPPER[i][0] >= -26.1 && UPPER[i][0] <= 30.1), easter] : [all, [], []]
  if (detail) {
    sweep(white, U, all, 7, 14.5, 32.3, 40.2, { front: false, top: pale })
    sweep(dark, U, all.slice(1, -1), 7, 14.5, 40.2, 43.9, { top: null })
    const cover = all.filter((i) => i > 0 && i < N - 1)
    sweep(pale, U, cover, 1.4, 7.4, 43.9, 44.3, { under: true })
    for (let k = 0; k + 1 < cover.length; k++) {
      const i = cover[k], j = cover[k + 1], P = (x: number, d: number): XY => mix2(U(i, d), U(j, d), x)
      shaft(pale, P(0, 6.2), 0.22, 40.1, 0.22, 44, 6, false)
      if (UPPER[i][0] < -34 || UPPER[i][0] > 19) for (const x of [0.05, 0.38, 0.71]) { // flood lamps along the canopy's edge
        prism(dark, [P(x, 1.5), P(x + 0.24, 1.5), P(x + 0.24, 1.95), P(x, 1.95)], 44.25, 45.9)
        face(lamp, [at(P(x + 0.02, 1.42), 44.45), at(P(x + 0.22, 1.42), 44.45), at(P(x + 0.22, 1.42), 45.7), at(P(x + 0.02, 1.42), 45.7)], [0, 1, 0])
      }
    }
    for (const [h, z] of [[houses[0], 46.3], [houses[1], 44], [houses[2], 46.3]] as [number[], number][]) {
      sweep(white, U, h, 7.4, 14.5, 43.9, z, { top: pale })
      if (z > 45) { sweep(white, U, h, 7.4, 7.8, z - 0.05, z + 0.6); sweep(white, U, h, 14.1, 14.5, z - 0.05, z + 0.6) }
      else for (let k = 0; k + 1 < h.length; k++) for (const x of [0.2, 0.7]) { const P = (t: number, d: number): XY => mix2(U(h[k], d), U(h[k + 1], d), t); prism(dark, [P(x, 7.5), P(x + 0.04, 7.5), P(x + 0.04, 14.4), P(x, 14.4)], 43.95, 44.2) }
    }
    sweep(white, U, all, 14.4, 21, 32.3, 39.6, { top: pale, front: false })
    sweep(white, U, all, 20.9, REAR, 32.3, 35, { top: pale, front: false })
    // plant on the lower roof, as low boxes (lidar 41 m)
    for (const [i, x, w] of [[2, 0.2, 0.5], [5, 0.2, 0.6], [8, 0.1, 0.5], [11, 0.3, 0.55], [12, 0.3, 0.5]]) { const P = (t: number, d: number): XY => mix2(U(i, d), U(i + 1, d), t); prism(white, [P(x, 15.6), P(x + w, 15.6), P(x + w, 19.6), P(x, 19.6)], 39.5, 41) }
    // the east end: the corner window of the press box, the lounge's glass, the terrace over it
    const e = N - 1, E = (d: number, z: number): V3 => { const p = U(e, d); return [p[0] + 0.08, p[1], z] }
    for (const [a, b, z0, z1] of [[0.4, 3, 37.2, 39.2], [3.2, 5.6, 37.2, 39.2], [15.2, 17, 32.7, 35.3], [17.2, 19, 32.7, 35.3], [19.2, 20.8, 32.7, 35.3], [1, 2.8, 26, 29], [3, 4.8, 26, 29]]) face(glass, [E(a, z0), E(b, z0), E(b, z1), E(a, z1)], [1, 0, 0])
  } else {
    sweep(white, U, all, 2.2, 14.5, 41.1, 45, { top: pale })
  }
  // the stair and lift tower behind (lidar 49.3 m), with its square grille
  const tw: XY[] = [[-4.6, -120], [0.2, -120], [0.2, -111.5], [-4.6, -111.5]]
  prism(white, tw, 0, 49.3)
  if (detail) for (let a = 0; a < 3; a++) for (let b = 0; b < 4; b++) face(dark, [[0.28, -117.4 + a * 1.15, 42 + b * 1.15], [0.28, -116.5 + a * 1.15, 42 + b * 1.15], [0.28, -116.5 + a * 1.15, 42.9 + b * 1.15], [0.28, -117.4 + a * 1.15, 42.9 + b * 1.15]], [1, 0, 0])
  // the concourse in front, level with the street
  const ZC = Z1 + 0.07
  for (let k = 0; k + 1 < low.length; k++) {
    const i = low[k], j = low[k + 1]
    if (UPPER[j][0] > 36.1) break
    const f = (x: number): XY => [x, front(x) + (detail ? 0.2 : 0.4)]
    const X = (t: number): number => mix(LOWER[i - LOW0][0], LOWER[j - LOW0][0], t)
    for (const [s, t] of detail ? [[0, 0.5], [0.5, 1]] : [[0, 1]]) { face(pale, [at(f(X(s)), Z1 - 0.3), at(f(X(t)), Z1 - 0.3), at(f(X(t)), ZC), at(f(X(s)), ZC)], [0, 1, 0]); face(pale, [at(f(X(s)), ZC), at(f(X(t)), ZC), at(mix2(L(i, ql(2.6)(i)), L(j, ql(2.6)(j)), t), ZC), at(mix2(L(i, ql(2.6)(i)), L(j, ql(2.6)(j)), s), ZC)], UP) }
  }
  for (const [x, y0, y1, s] of [[-60, -66.5, -73.2, -1], [36, -72.6, -75.2, 1]]) prism(pale, [[x, y0], [x + 0.35 * s, y0], [x + 0.35 * s, y1 - 6], [x, y1 - 6]], 0, 18.4 + (s > 0 ? -2.4 : 0))
}

// ---------------------------------------------------------------------------
// Video boards: the wide one behind the west rim, two on the rim beside the peristyle. All blank.
function boards(detail: boolean, { pale, white, red, glass, dark }: Parts) {
  const box = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) => prism(p, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], z0, z1, p, true)
  box(pale, -166, -162, -28.1, 27.9, 38.3, 49.6)
  box(red, -166.1, -162.1, -28.6, -28.1, 38.3, 49.6); box(red, -166.1, -162.1, 27.9, 28.4, 38.3, 49.6)
  const F = (p: Part, x: number, y0: number, y1: number, z0: number, z1: number) => face(p, [[x, y0, z0], [x, y1, z0], [x, y1, z1], [x, y0, z1]], [1, 0, 0])
  F(glass, -161.9, -22.8, 22.6, 38.9, 49)
  for (const [a, b] of [[-27.9, -23.3], [23.1, 27.7]]) F(pale, -161.9, a, b, 38.7, 49.2)
  box(dark, -164.6, -162.4, -13, 12.6, 49.5, 50.5)
  for (const y of [-20.1, 19.4]) box(pale, -165, -163, y - 0.9, y + 0.9, 0, 38.4)
  // the black hut on the rim below it
  box(dark, -160.6, -154.6, -4.2, 5.2, 32, 37.2)
  // the two end boards: white cases, blank screens towards the bowl
  for (const sg of [1, -1]) {
    const f = (p: XY): XY => (sg > 0 ? p : flip(p))
    const a: XY = [107.6, 95.4], b: XY = [134.2, 79.2], l = Math.hypot(b[0] - a[0], b[1] - a[1]), d: XY = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], n: XY = [d[1], -d[0]]
    const q = (s: number, w: number): XY => f([a[0] + d[0] * s + n[0] * w, a[1] + d[1] * s + n[1] * w])
    prism(white, [q(0, -1.3), q(l, -1.3), q(l, 1.3), q(0, 1.3)], 32.4, 41.9, white, true)
    const N3: V3 = [...((sg > 0 ? n : [n[0], -n[1]]) as XY), 0]
    face(glass, [at(q(1, 1.4), 33.8), at(q(l - 1, 1.4), 33.8), at(q(l - 1, 1.4), 40.6), at(q(1, 1.4), 40.6)], N3)
    for (const s of detail ? [2, 9, 16, 23, l - 2] : [4, l - 4]) prism(dark, [q(s - 0.3, -0.6), q(s + 0.3, -0.6), q(s + 0.3, 0.6), q(s - 0.3, 0.6)], 31.5, 32.45, null, true)
  }
}

export function materials(p: Parts): { part: Part; material: MaterialSpec }[] {
  // the peristyle is floodlit after dark
  const lit = (v: V3, n?: V3) => (v[0] > 125 && Math.abs(v[1] - MID) < 73 ? (n && n[2] > 0.8 ? 0.15 : 0.8) : 0)
  return [
    { part: p.pale, material: finish('coliseum-concrete', 0xd8d2c7) },
    { part: p.white, material: { ...PALETTE.trim, floodlight: lit } as MaterialSpec },
    { part: p.red, material: finish('coliseum-cardinal', 0xa8434a) },
    { part: p.gold, material: finish('coliseum-gold', 0xe0b85a) },
    { part: p.glass, material: PALETTE.window },
    { part: p.lamp, material: FLOODLIGHT },
    { part: p.dark, material: finish('coliseum-bronze', 0x4a544f) },
  ]
}

if (import.meta.main) {
  for (const [file, detail, tris, bytes] of [['la-coliseum.glb', false, 6500, 250000], ['la-coliseum.detail.glb', true, 40000, 1500000]] as [string, boolean, number, number][]) {
    const parts = materials(build(detail)), n = parts.reduce((s, { part }) => s + part.triangles, 0)
    for (const { part, material } of parts) console.log(material.name.padEnd(20), part.triangles)
    const glb = writeGlb('Los Angeles Memorial Coliseum', parts, {
      license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
      bearing: 0, osm: 'relation/6100581',
    })
    const out = `${process.env.OUT ?? new URL('../models', import.meta.url).pathname}/${file}`
    await Bun.write(out, glb)
    console.log(`${out}: ${n} triangles, ${glb.length} bytes`)
    if (n > tris) throw new Error(`Triangle budget exceeded: ${n}`)
    if (glb.length > bytes) throw new Error(`File budget exceeded: ${glb.length}`)
  }
}
