/**
 * Hard Rock Stadium (Joe Robbie Stadium, 1987; canopy 2016 by Arquitectonica
 * with Thornton Tomasetti), 347 Don Shula Drive, Miami Gardens — procedural,
 * CC0-1.0. Writes the map model and the detail model from one set of
 * dimensions.
 * bun generators/mia-hard-rock-stadium.ts
 *
 * What makes it Hard Rock Stadium: the huge, almost flat white canopy, nearly
 * square, with a knife edge and an outer soffit that slopes down inwards;
 * the rectangular opening with a strip of pale glazing and a white arch on
 * each side; four white masts through the canopy, cables fanning down from
 * them; the round "Hard Rock Stadium" signs, two of them painted on the
 * roof; under it the old concrete bowl with teal seats, bare concrete super
 * columns, spiral ramps at the corners, bulging glass drums on the long
 * sides and an office block on each end.
 *
 * Frame: bearing 31.5 (the axes of canopy and field; model +x, called "east"
 * here, points to compass 121.5, the field's long axis; +y, "north", to
 * 31.5). The anchor is the area centroid of OSM way/171419981 (outer of
 * relation/2278785, building=stadium), -80.2388366 25.9579200. y = 0 is the
 * parking-lot grade; gates and field lie close to it, so elevation is 0. The
 * field is not modelled.
 *
 * HOW THE CANOPY'S HEIGHT WAS MEASURED. There is NO usable lidar: the EPT of
 * USGS_LPC_FL_Southeast_B2_2018_LAS_2019 has no points over the stadium.
 * Five photos (P1, P2, P3, P4, P5 below) were solved together for their
 * cameras and one symmetric set of structure points (mast tips and feet,
 * canopy corners, band corners, super columns). The scale comes only from
 * the masts' spacing in the NAIP orthophoto. Residuals are typically 2-10 px,
 * at most about 14, on images 3,000-3,800 px wide. Check: the mast tips came
 * out at 106.9 m, against 350 ft = 106.7 m published. A sixth photo (P6),
 * solved on the football field's corners and the opening, fits within 4 px.
 * Result: canopy edge 46.9 m, glazed strip 48.3-49.3 m, soffit's lowest line
 * 42.0-42.4 m. Uncertainty about ±1 m in height, ±2-3 m in plan. (The first
 * model had the edge at 30.5-34.5 m, scaled by eye from one photo.)
 *
 * Other measurements
 * - published: masts 350 ft (STRUCTURE magazine, "Hard Rock Stadium").
 * - kept from the first model, from NAIP corrected for the canopy's lean:
 *   outer edge x ±135, y ±125; masts (±96, ±82.5). The photo solve gives
 *   133.9 x 120.6 and 94.3 x 80-81; within its uncertainty except for y.
 * - NAIP: opening ±67 x ±40; glazed strip 12-14 m wide outside it; plates
 *   round the masts 24 m across; the two roof logos, 36 m discs.
 * - photo rays, P1 and P2: hanging trusses (31-42 m high), signs (10.5 m
 *   discs), office block (y ±45, 11-22 m), ramps and their three levels,
 *   mast struts, cable anchors of the south-east mast.
 * - photo rays, P6: the bowl's tiers (field wall 2.6 m, lower tier to 10,
 *   club tier 11.6-14.9, upper deck 20.8-33, rim 35), aisles, portals, video
 *   boards (about 35 x 15 m on the corners' diagonals).
 * - OpenStreetMap (ODbL): the curved outline of the glass drums.
 *
 * Lettering: "Hard Rock" and "STADIUM" are traced from P7 (27 Jan 2020) and
 * drawn only where a dated photo shows them legibly:
 * - outside, east: P1, P2, P7, 27 Jan 2020; south and west: P3, 19 Jan 2026;
 *   north: P9, 7 May 2023;
 * - inside, on the opening's west edge, facing the field: P1, 27 Jan 2020,
 *   and P8b, 19 Jan 2026; on the east edge: P6 and P8a, 19 Jan 2026. The
 *   long edges have none (P8c, P8d);
 * - on the roof: south one, read from the south, and north one, read from
 *   the north: NAIP; P5 (Sept 2016) shows both half painted.
 *
 * Photos (Wikimedia Commons)
 * - P1 200127-H-PX819-0092, P2 200127-H-AT513-071, also -070 and -072, P7
 *   200127-H-AT513-073: CBP Photography, public domain, 27 Jan 2020, from
 *   the east, dressed for Super Bowl LIV;
 * - P3 2026-0119 CFP National Championship pregame, exterior from the
 *   south-west; P6 the same from the press box; P8a-d from the west end
 *   zone, the east end zone and both sidelines: Bobak Ha'Eri, CC BY 3.0,
 *   19 Jan 2026;
 * - P4 "Hard Rock Stadium-depuis l'autoroute en février 2022 (2)", Benoît
 *   Prieur, CC0, 3 Feb 2022, from the west;
 * - P5 "Hard Rock Stadium Prior to first NFL game", Eisenthesky Productions,
 *   CC BY-SA 4.0, Sept 2016, from the air;
 * - P9 "Miami Grand Prix startfinish", Bassfish22, CC BY-SA 4.0, 7 May 2023;
 * - seats only: "Hard Rock Stadium 2017" (2 photos), TheSoccerBoy, CC BY-SA
 *   4.0, 28 Jul 2017; "Hard Rock Stadium Club World Cup", Ven-Lib, CC BY-SA
 *   4.0, 16 Jun 2025.
 * Orthophoto: USGS NAIP Plus, public domain (winter, about 2022-23; the
 * exact date was not established).
 *
 * Seats: plain teal. P5, P6, P8a-d and the 2017 and 2025 photos show the
 * empty or nearly empty stands; no lettering or pattern was seen in them.
 *
 * Estimated or drawn from one place and repeated: the cables of the other
 * three masts copy the south-east one; ramps and escalators were measured at
 * the south-east corner and repeated at all four; the bowl is drawn
 * symmetric; each drawn row stands for several real ones; the drums' height
 * and panes, the trusses under the roof, the light racks, the wall
 * behind the ramps and its windows, and the blocks on the drums' roofs are
 * simplified. The rise of the long-side arches (about 11 m) is the least
 * certain height of the roof.
 *
 * Left out: everything temporary (Super Bowl, Formula 1, football
 * championship and World Cup dressing, adverts; the video boards are blank),
 * the dark loge seating and roofed terrace in the south stand, the level
 * numbers on the escalators, the small lettering over the east entrance, the
 * gate canopies and ticket offices (mostly outside the OSM outline) and the
 * separate Paddock building in the north.
 */
import { Part, cross, sub, writeGlb, type V3 } from './mesh'
import { PALETTE, finish, FLOODLIGHT } from './palette'

type XY = [number, number]
type Kit = { white: Part; grey: Part; seats: Part; win: Part; navy: Part; gold: Part; lamp: Part }

// ---------------------------------------------------------------- helpers
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const mix = (a: number, b: number, t: number) => a + (b - a) * t
const mix3 = (a: V3, b: V3, t: number): V3 => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)]
const unit = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
/** A planar convex polygon, wound so that it faces `hint`. */
function face(p: Part, P: V3[], hint: V3) {
  let n: V3 = [0, 0, 0]
  for (let i = 1; i < P.length - 1; i++) {
    const c = cross(sub(P[i], P[0]), sub(P[i + 1], P[0]))
    n = [n[0] + c[0], n[1] + c[1], n[2] + c[2]]
  }
  const flip = dot(n, hint) < 0
  for (let i = 1; i < P.length - 1; i++) {
    const a = P[0], b = P[i], c = P[i + 1]
    if (Math.hypot(...cross(sub(b, a), sub(c, a))) < 1e-6) continue
    if (flip) p.tri(a, c, b)
    else p.tri(a, b, c)
  }
}
/** A closed hexahedron from its bottom and top quads (same order). `skip` leaves out hidden sides: 'b', 't' or a side index. */
function hexa(p: Part, B: V3[], T: V3[], skip: (string | number)[] = []) {
  const c: V3 = [0, 0, 0]
  for (const v of [...B, ...T]) for (const k of [0, 1, 2]) c[k] += v[k] / 8
  const out = (F: V3[]) => {
    const m: V3 = [0, 0, 0]
    for (const v of F) for (const k of [0, 1, 2]) m[k] += v[k] / F.length
    face(p, F, sub(m, c))
  }
  if (!skip.includes('b')) out(B)
  if (!skip.includes('t')) out(T)
  for (let i = 0; i < 4; i++) if (!skip.includes(i)) out([B[i], B[(i + 1) % 4], T[(i + 1) % 4], T[i]])
}
const box = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, skip: (string | number)[] = []) =>
  hexa(p, [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], skip)
/** A straight bar of w by h section between two points, h measured upwards. */
function bar(p: Part, a: V3, b: V3, w: number, h = w, caps = true) {
  const t = unit(sub(b, a))
  let u = cross(t, [0, 0, 1])
  u = Math.hypot(...u) < 1e-4 ? [1, 0, 0] : unit(u)
  const v = cross(u, t)
  const at = (c: V3, s: number, r: number): V3 => [0, 1, 2].map((k) => c[k] + (u[k] * s * w) / 2 + (v[k] * r * h) / 2) as V3
  const ring = (c: V3) => [at(c, -1, -1), at(c, 1, -1), at(c, 1, 1), at(c, -1, 1)]
  hexa(p, ring(a), ring(b), caps ? [] : ['b', 't'])
}
/** A square tube along a curve that lies in an upright plane; `o` is the plane's horizontal normal. */
function tube(p: Part, C: V3[], o: V3, w: number) {
  const ring = (c: V3) => [[1, 1], [1, -1], [-1, -1], [-1, 1]].map(([a, b]) => [c[0] + (o[0] * a * w) / 2, c[1] + (o[1] * a * w) / 2, c[2] + (b * w) / 2] as V3)
  const N: V3[] = [o, [0, 0, -1], [-o[0], -o[1], 0], [0, 0, 1]], n = C.length - 1
  for (let i = 0; i < n; i++) {
    const a = ring(C[i]), b = ring(C[i + 1])
    for (let k = 0; k < 4; k++) face(p, [a[k], b[k], b[(k + 1) % 4], a[(k + 1) % 4]], N[k])
  }
  face(p, ring(C[0]), sub(C[0], C[1])); face(p, ring(C[n]), sub(C[n], C[n - 1]))
}
/** A vertical prism over a convex polygon. */
function prism(p: Part, q: XY[], z0: number, z1: number, bottom = false) {
  const n = q.length, cx = q.reduce((s, a) => s + a[0], 0) / n, cy = q.reduce((s, a) => s + a[1], 0) / n
  for (let i = 0; i < n; i++) {
    const a = q[i], b = q[(i + 1) % n]
    face(p, [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]], [(a[0] + b[0]) / 2 - cx, (a[1] + b[1]) / 2 - cy, 0])
  }
  face(p, q.map(([x, y]) => [x, y, z1] as V3), [0, 0, 1])
  if (bottom) face(p, q.map(([x, y]) => [x, y, z0] as V3), [0, 0, -1])
}
/** A six-sided frustum (the masts' plated section), open at both ends. */
function hexFrustum(p: Part, x: number, y: number, z0: number, z1: number, r0: number, r1: number, n = 6) {
  for (let k = 0; k < n; k++) {
    const a = (2 * Math.PI * k) / n, b = (2 * Math.PI * (k + 1)) / n, m = (a + b) / 2
    const P = (r: number, t: number, z: number): V3 => [x + r * Math.cos(t), y + r * Math.sin(t), z]
    face(p, [P(r0, a, z0), P(r0, b, z0), P(r1, b, z1), P(r1, a, z1)], [Math.cos(m), Math.sin(m), 0])
  }
}

// ---------------------------------------------------------------- the sign, traced from photo 073
// Outlines in pixels of a crop of 200127-H-AT513-073.jpg (crop origin 1040,540, 2.879 px per photo pixel); the slight
// climb of the baseline in the photo is taken out in `sgn`.
type Glyph = { o: number[]; h?: number[] }
const NAME: Glyph[] = [
  { o: [118, 380, 180, 335, 243, 333, 207, 462, 262, 460, 302, 330, 370, 326, 275, 660, 210, 660, 250, 522, 188, 524, 150, 662, 82, 665, 162, 404, 105, 420] },
  { o: [497, 435, 556, 432, 522, 590, 536, 598, 528, 650, 490, 655, 455, 640, 445, 625, 400, 655, 350, 635, 330, 580, 340, 510, 375, 450, 425, 428, 470, 440, 482, 455], h: [440, 490, 420, 490, 395, 535, 385, 585, 398, 600, 425, 580, 450, 535, 458, 500] },
  { o: [598, 430, 660, 427, 655, 450, 700, 425, 728, 425, 715, 490, 690, 488, 650, 520, 613, 648, 545, 648] },
  { o: [890, 308, 965, 312, 872, 638, 808, 640, 812, 620, 775, 643, 725, 635, 700, 580, 712, 500, 750, 440, 800, 418, 852, 434], h: [835, 490, 805, 490, 780, 535, 772, 590, 790, 612, 822, 580, 845, 520] },
  { o: [1015, 388, 1022, 345, 1080, 305, 1180, 298, 1235, 325, 1252, 380, 1235, 440, 1190, 480, 1160, 490, 1185, 530, 1195, 590, 1195, 630, 1210, 650, 1232, 650, 1230, 690, 1190, 695, 1140, 680, 1112, 640, 1115, 590, 1110, 540, 1085, 505, 1052, 632, 985, 633, 1060, 383], h: [1130, 345, 1160, 345, 1185, 375, 1180, 420, 1150, 450, 1102, 455] },
  { o: [1345, 397, 1395, 420, 1413, 470, 1400, 540, 1360, 600, 1300, 628, 1245, 612, 1218, 560, 1220, 500, 1250, 440, 1300, 403], h: [1335, 455, 1310, 475, 1288, 530, 1290, 570, 1315, 565, 1338, 530, 1350, 480] },
  { o: [1590, 395, 1592, 445, 1555, 455, 1520, 455, 1490, 490, 1480, 540, 1495, 565, 1530, 560, 1555, 555, 1550, 600, 1500, 618, 1445, 605, 1420, 560, 1425, 490, 1460, 425, 1510, 397, 1550, 392] },
  { o: [1648, 283, 1728, 287, 1695, 400, 1745, 390, 1790, 410, 1798, 450, 1775, 490, 1740, 520, 1715, 530, 1730, 560, 1733, 610, 1745, 628, 1768, 628, 1765, 670, 1730, 682, 1690, 665, 1668, 630, 1668, 580, 1655, 555, 1635, 612, 1560, 612], h: [1710, 445, 1725, 450, 1715, 480, 1685, 505, 1675, 505, 1690, 455] },
]
const WORD: Glyph[] = [
  { o: [722, 808, 718, 835, 690, 828, 675, 838, 680, 848, 710, 858, 718, 880, 700, 903, 665, 908, 643, 898, 650, 875, 680, 885, 692, 877, 655, 855, 650, 825, 675, 805] },
  { o: [728, 805, 805, 803, 803, 828, 778, 829, 775, 898, 748, 898, 750, 830, 726, 830] },
  { o: [820, 803, 848, 803, 885, 895, 855, 896, 849, 876, 815, 877, 806, 898, 776, 898], h: [832, 835, 841, 857, 823, 857] },
  { o: [893, 800, 935, 798, 970, 815, 980, 845, 965, 880, 930, 893, 890, 893], h: [918, 822, 918, 870, 940, 866, 952, 846, 942, 825] },
  { o: [992, 798, 1019, 798, 1018, 891, 990, 892] },
  { o: [1030, 797, 1058, 797, 1057, 855, 1072, 868, 1086, 855, 1087, 795, 1115, 795, 1113, 862, 1095, 885, 1070, 892, 1042, 884, 1029, 860] },
  { o: [1138, 793, 1160, 793, 1183, 840, 1210, 792, 1238, 790, 1237, 885, 1210, 886, 1211, 835, 1190, 868, 1175, 868, 1156, 837, 1152, 888, 1126, 888] },
]
/** Photo pixels to sign units: disc centre at 0, disc radius 1, v up. */
const sgn = (a: number[]): XY[] => {
  const r: XY[] = []
  for (let i = 0; i < a.length; i += 2) r.push([(a[i] - 960) / 514, (603 - a[i + 1] - (a[i] - 960) * 0.032) / 514])
  return r
}
const area = (q: XY[]) => q.reduce((s, a, i) => { const b = q[(i + 1) % q.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0) / 2
/** Ear clipping, with one hole joined to the outline by a slit. */
function triangulate(o: XY[], h?: XY[]): [XY, XY, XY][] {
  let P = area(o) < 0 ? [...o].reverse() : [...o]
  if (h) {
    const H = area(h) > 0 ? [...h].reverse() : [...h]
    const hits = (a: XY, b: XY, Q: XY[]) => Q.some((c, i) => {
      const d = Q[(i + 1) % Q.length]
      const s = (p: XY, q: XY, r: XY) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0])
      return s(a, b, c) * s(a, b, d) < -1e-12 && s(c, d, a) * s(c, d, b) < -1e-12
    })
    let best: [number, number, number] = [Infinity, 0, 0]
    P.forEach((a, i) => H.forEach((b, j) => {
      const d = Math.hypot(a[0] - b[0], a[1] - b[1])
      if (d < best[0] && !hits(a, b, P) && !hits(a, b, H)) best = [d, i, j]
    }))
    const [, i, j] = best
    P = [...P.slice(0, i + 1), ...H.slice(j), ...H.slice(0, j + 1), ...P.slice(i)]
  }
  const out: [XY, XY, XY][] = []
  const s = (p: XY, q: XY, r: XY) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0])
  while (P.length > 3) {
    let done = false
    for (let i = 0; i < P.length; i++) {
      const a = P[(i + P.length - 1) % P.length], b = P[i], c = P[(i + 1) % P.length]
      if (s(a, b, c) <= 1e-12) continue
      if (P.some((q) => q !== a && q !== b && q !== c && s(a, b, q) > 1e-12 && s(b, c, q) > 1e-12 && s(c, a, q) > 1e-12)) continue
      out.push([a, b, c]); P.splice(i, 1); done = true; break
    }
    if (!done) { P.splice(0, 1); }
  }
  out.push([P[0], P[1], P[2]])
  return out
}
/** A flat shape in sign units through `at(u, v, w)`: the front at w1 and, when w0 < w1, its sides and back. */
function plate(p: Part, o: XY[], h: XY[] | undefined, at: (u: number, v: number, w: number) => V3, w0: number, w1: number, back: Part | null = p) {
  const n = unit(sub(at(0, 0, 1), at(0, 0, 0)))
  const T = triangulate(o, h)
  for (const t of T) face(p, t.map(([u, v]) => at(u, v, w1)), n)
  if (w0 >= w1) return
  if (back) for (const t of T) face(back, t.map(([u, v]) => at(u, v, w0)), [-n[0], -n[1], -n[2]])
  for (const [q, s] of [[o, 1], [h ?? [], -1]] as [XY[], number][]) {
    const k = Math.sign(area(q)) * s
    q.forEach((a, i) => {
      const b = q[(i + 1) % q.length], du = (b[1] - a[1]) * k, dv = -(b[0] - a[0]) * k
      face(p, [at(a[0], a[1], w0), at(b[0], b[1], w0), at(b[0], b[1], w1), at(a[0], a[1], w1)], sub(at(du, dv, 0), at(0, 0, 0)))
    })
  }
}
const arc = (r: number, a0: number, a1: number, n: number): XY[] =>
  Array.from({ length: n + 1 }, (_, i) => { const t = (mix(a0, a1, i / n) * Math.PI) / 180; return [r * Math.cos(t), r * Math.sin(t)] as XY })
/** The sign's navy field on its gold disc: it leaves the gold ring free, and runs out to the edge where the name breaks the ring, as in the photo. */
const field = (n: number): XY[] => [...arc(0.89, 20, 156, n), ...arc(0.97, 157, 187, 2), ...arc(0.89, 188, 354, n), ...arc(0.97, 355, 379, 2)]

// ---------------------------------------------------------------- dimensions (metres; see the header for each source)
const OX = 135, OY = 125 // the canopy's outer edge
const RX = 117.5, RY = 106.5, ZR = 42.2 // the ridge under the outer slope
const DX = 113.5, DY = 102.5, ZD = 45.8 // where the inner deck starts
const BX = 84.2, BY = 54.5 // outer edge of the translucent band
const WX = 72.7 // the white strip between the end bands and the opening
const HX = 67.3, HY = 40.3 // the opening
const ZE = 47.1, ZL = 46.6, ZT = 49.2, ZH = 47.6, ZG = 47.1 // edge top, edge lip, top at the opening, soffit at the opening and at the band's edge
const MX = 96, MY = 82.5, MTOP = 106.7
const FL = 18.6 // the upper concourse
/** The canopy's top at (x, y). */
const topZ = (x: number, y: number) => ZT - (ZT - ZE) * Math.max(0, (Math.abs(x) - BX) / (OX - BX), (Math.abs(y) - BY) / (OY - BY))
/** The underside of the inner deck. */
const deckZ = (x: number, y: number) => {
  const a = Math.abs(x), b = Math.abs(y), o = Math.max((a - BX) / (DX - BX), (b - BY) / (DY - BY))
  return o > 0 ? mix(ZG, ZD, Math.min(1, o)) : mix(ZH, ZG, Math.max(0, (a - HX) / (BX - HX), (b - HY) / (BY - HY)))
}
/** The underside of the outer slope. */
const slopeZ = (x: number, y: number) => ZR + (ZL - ZR) * Math.max(0, Math.min(1, Math.max((Math.abs(x) - RX) / (OX - RX), (Math.abs(y) - RY) / (OY - RY))))
const QUAD: XY[] = [[1, 1], [-1, 1], [-1, -1], [1, -1]]
/** Four sides, given as a turn and the half-lengths: E, N, W, S. `at(s, d)` runs along the side and outwards. */
const SIDES = [
  { x: 1, at: (s: number, d: number): XY => [d, s] },
  { x: 0, at: (s: number, d: number): XY => [-s, d] },
  { x: 1, at: (s: number, d: number): XY => [-d, -s] },
  { x: 0, at: (s: number, d: number): XY => [s, -d] },
]
const P3 = (q: XY, z: number): V3 => [q[0], q[1], z]

function canopy(k: Kit, detail: boolean) {
  const R = (x: number, y: number, z: number): V3[] => QUAD.map(([a, b]) => [a * x, b * y, z] as V3)
  const loop = (p: Part, A: V3[], B: V3[], hint: (o: V3) => V3) => {
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4, o = unit([A[i][0] / Math.abs(A[i][0]) + A[j][0] / Math.abs(A[j][0]), A[i][1] / Math.abs(A[i][1]) + A[j][1] / Math.abs(A[j][1]), 0])
      face(p, [A[i], A[j], B[j], B[i]], hint(o))
    }
  }
  loop(k.white, R(OX, OY, ZE), R(BX, BY, ZT), () => [0, 0, 1])
  loop(k.white, R(OX, OY, ZL), R(OX, OY, ZE), (o) => o)
  loop(k.grey, R(OX, OY, ZL), R(RX, RY, ZR), () => [0, 0, -1])
  loop(k.grey, R(RX, RY, ZR), R(DX, DY, ZD), (o) => [-o[0], -o[1], 0])
  loop(k.grey, R(DX, DY, ZD), R(BX, BY, ZG), () => [0, 0, -1])
  loop(k.white, R(BX, BY, ZG), R(HX, HY, ZH), () => [0, 0, -1])
  loop(k.white, R(HX, HY, ZH), R(HX, HY, ZT), (o) => [-o[0], -o[1], 0])
  const flat = (p: Part, x0: number, x1: number, y0: number, y1: number) => face(p, [[x0, y0, ZT], [x1, y0, ZT], [x1, y1, ZT], [x0, y1, ZT]], [0, 0, 1])
  for (const s of [1, -1]) {
    flat(k.grey, s * WX, s * BX, -BY, BY)
    flat(k.white, s * HX, s * WX, -BY, BY)
    flat(k.grey, -HX, HX, s * HY, s * BY)
    if (!detail) continue
    // the band's ribs (about every second one)
    for (let i = 0; i <= 20; i++) { const x = mix(-HX + 0.3, HX - 0.3, i / 20); box(k.white, x - 0.22, x + 0.22, s * HY, s * BY, ZT, ZT + 0.3, ['b']) }
    for (let i = 0; i <= 16; i++) { const y = mix(-BY + 0.3, BY - 0.3, i / 16); box(k.white, s * WX, s * BX, y - 0.22, y + 0.22, ZT, ZT + 0.3, ['b']) }
  }
  // the arches over the four edges of the opening
  for (const { x, at } of SIDES) {
    const d = x ? 70 : 56, L = x ? 40 : 56, rise = x ? 8 : 11, n = detail ? 11 : 6
    const H = (s: number) => ZT + rise * (1 - (s / L) ** 2)
    const S = Array.from({ length: n + 1 }, (_, i) => -L + (2 * L * i) / n)
    tube(k.white, S.map((a) => P3(at(a, d), Math.max(H(a), ZT + 0.2))), P3(at(0, 1), 0), detail ? 1 : 1.4)
    if (detail) for (const a of S.slice(1, -1)) for (const e of [-1.3, 1.3]) bar(k.white, P3(at(a, d + e), ZT - 0.2), P3(at(a, d), H(a)), 0.45, 0.45, false)
  }
}

function masts(k: Kit, detail: boolean) {
  for (const [sx, sy] of QUAD) {
    const x = sx * MX, y = sy * MY, zr = topZ(x, y)
    // plated shaft: a spike under the canopy, 6.4 m wide at the roof, 2.6 m at the cable head
    face(k.white, Array.from({ length: 6 }, (_, i) => [x + 0.8 * Math.cos((i * Math.PI) / 3), y + 0.8 * Math.sin((i * Math.PI) / 3), 23.6] as V3), [0, 0, -1])
    hexFrustum(k.white, x, y, 23.6, 44, 0.8, 3.2)
    hexFrustum(k.white, x, y, 44, 94.5, 3.2, 1.3)
    if (detail) {
      hexFrustum(k.white, x, y, 94.5, 96.2, 1.3, 2.0); hexFrustum(k.white, x, y, 96.2, 99.5, 2.0, 0.75)
      hexFrustum(k.white, x, y, 99.5, MTOP - 1, 0.75, 0.3); hexFrustum(k.white, x, y, MTOP - 1, MTOP, 0.3, 0.02)
    } else hexFrustum(k.white, x, y, 94.5, MTOP, 1.5, 0.02)
    // the shallow glazed cone round its foot
    const n = detail ? 24 : 8
    for (let i = 0; i < n; i++) {
      const a = (2 * Math.PI * i) / n, b = (2 * Math.PI * (i + 1)) / n
      const P = (r: number, t: number, z: number): V3 => [x + r * Math.cos(t), y + r * Math.sin(t), z]
      const m: V3 = [Math.cos((a + b) / 2), Math.sin((a + b) / 2), 0]
      face(k.white, [P(11.8, a, zr - 0.8), P(11.8, b, zr - 0.8), P(11.8, b, zr + 0.45), P(11.8, a, zr + 0.45)], m)
      face(k.grey, [P(11.8, a, zr + 0.45), P(11.8, b, zr + 0.45), P(2.9, b, zr + 1.7), P(2.9, a, zr + 1.7)], [0, 0, 1])
      if (detail && i % 3 === 0) bar(k.white, P(11.7, a, zr + 0.28), P(3, a, zr + 1.85), 0.3, 0.25, false)
    }
    // stays: four to the outer corner, one over each super column, two to the band's corner, one to each arch
    const T: XY[] = detail
      ? [[112, 108.5], [114.5, 108.5], [121.5, 100.5], [121.5, 98], [118, 57], [71.5, 105], [68, 59.5], [71, 58], [70, 22], [22, 56]]
      : [[113, 108.5], [121.5, 99], [118, 57], [71.5, 105], [70, 59], [70, 22], [22, 56]]
    const w = detail ? 0.25 : 0.45
    for (const [tx, ty] of T) bar(k.grey, [x + sx * (tx > MX ? 1 : -1) * 0.8, y + sy * (ty > MY ? 1 : -1) * 0.8, 95.4], [sx * tx, sy * ty, topZ(tx, ty) - 0.1], w, w, false)
    // the four corner stays go on below the canopy as ties to two concrete blocks
    if (detail) for (const [tx, ty] of T.slice(0, 4)) bar(k.grey, [sx * tx, sy * ty, 4], [sx * tx, sy * ty, slopeZ(tx, ty) + 0.3], 0.3, 0.3, false)
    if (detail) {
      box(k.grey, sx * 110.8, sx * 115.7, sy * 107.6, sy * 109.4, 0, 4.6)
      box(k.grey, sx * 120.6, sx * 122.4, sy * 96.8, sy * 101.7, 0, 4.6)
    }
    // two pairs of struts from the mast's foot to the two super columns
    const st = (to: XY) => {
      const dx = to[0] - MX, dy = to[1] - MY, l = Math.hypot(dx, dy), nx = -dy / l, ny = dx / l
      for (const e of detail ? [-0.9, 0.9] : [0]) bar(k.white, [sx * (MX + nx * e * 0.5), sy * (MY + ny * e * 0.5), 27.6], [sx * (to[0] + nx * e), sy * (to[1] + ny * e), 44.5], detail ? 0.8 : 1.4, detail ? 0.8 : 1.4, false)
    }
    st([115, 61.5]); st([75.5, 101.5])
    // the super columns: bare concrete, the foot spread from 14 m down
    const col = (x0: number, x1: number, y0: number, y1: number, ex: number, ey: number) => {
      const r = (e: number, z: number): V3[] => [[sx * (x0 - e * ex), sy * (y0 - e * ey), z], [sx * (x1 + e * ex * 0.2), sy * (y0 - e * ey), z], [sx * (x1 + e * ex * 0.2), sy * (y1 + e * ey * 0.2), z], [sx * (x0 - e * ex), sy * (y1 + e * ey * 0.2), z]]
      const top = ZD + 0.2
      hexa(k.grey, r(1, 0), r(0, 14), ['b', 't']); hexa(k.grey, r(0, 14), r(0, top), ['b'])
    }
    col(114.6, 118.8, 54.2, 57.6, 2.6, 0); col(69.6, 73, 101.8, 106, 0, 2.6)
  }
}

/** The hanging trusses under the outer slope, one on each side. */
function lens(k: Kit, detail: boolean) {
  const S = [-1, -0.735, -0.437, -0.15, 0.15, 0.437, 0.735, 1], Z = [1, 0.42, 0.16, 0, 0, 0.16, 0.42, 1]
  for (const { x, at } of SIDES) {
    const L = x ? 43.6 : 62, d = x ? 119.8 : 108.8, zt = x ? slopeZ(d, 0) : slopeZ(0, d), z0 = 31.2
    const H = (s: number) => { let i = 0; while (i < 6 && s > S[i + 1]) i++; return z0 + (zt - z0) * mix(Z[i], Z[i + 1], (s - S[i]) / (S[i + 1] - S[i])) }
    tube(k.white, S.map((a) => P3(at(a * L, d), H(a))), P3(at(0, 1), 0), detail ? 0.8 : 1.1)
    if (detail) for (let i = 1; i < 12; i++) {
      const s = -1 + i / 6
      for (const e of [-1.3, 1.3]) bar(k.white, P3(at(s * L, d), H(s)), P3(at(s * L, d + e), zt + 0.45), 0.4, 0.4, false)
    }
  }
}

function signs(k: Kit, detail: boolean) {
  const r = 5.25, zc = 36.9, m = detail ? 30 : 16
  const hang = (at: (u: number, v: number, w: number) => V3) => {
    plate(k.gold, arc(1, 0, 360 - 360 / m, m - 1), undefined, at, -0.35, 0.1, k.grey)
    plate(k.navy, field(detail ? 11 : 6), undefined, at, 0.17, 0.17)
    if (!detail) return
    for (const g of NAME) plate(k.gold, sgn(g.o), g.h && sgn(g.h), at, 0.12, 0.6, k.grey)
    for (const g of WORD) plate(k.gold, sgn(g.o), g.h && sgn(g.h), at, 0.26, 0.26)
  }
  for (const { x, at } of SIDES) {
    const d = x ? 121 : 110
    // outside, facing away from the bowl: `at` runs left to right as read
    hang((u, v, w) => P3(at(u * r, d + w), zc + v * r))
    // inside, on the end trusses only, facing the field
    if (x) hang((u, v, w) => P3(at(-u * r * 0.96, 66.7 - w), 44.4 + v * r * 0.96))
  }
  // the two roof logos, each read from its own long side
  for (const s of [1, -1]) {
    const R = 18.2
    const at = (u: number, v: number, w: number): V3 => { const X = -s * u * R, Y = s * (82 - v * R); return [X, Y, topZ(X, Y) + w] }
    plate(k.gold, arc(1, 0, 360 - 360 / m, m - 1), undefined, at, 0.1, 0.1)
    plate(k.navy, field(detail ? 11 : 6), undefined, at, 0.2, 0.2)
    for (const g of NAME) plate(k.gold, sgn(g.o), g.h && sgn(g.h), at, 0.3, 0.3)
    if (detail) for (const g of WORD) plate(k.gold, sgn(g.o), g.h && sgn(g.h), at, 0.3, 0.3)
  }
}

// ---------------------------------------------------------------- the bowl
/** A ring round the bowl: the end faces at x = a for |y| < y1, the long faces at y = b for |x| < x1, round corners. */
type Ring = [a: number, y1: number, x1: number, b: number, round: number]
const KC = 4, NR = 4 * (KC + 1)
/** Points counter-clockwise from (a, -y1): index 0-1 the east face, 1-5 the corner, 5-6 the north face, and so on. */
function ringPts([a, y1, x1, b, round]: Ring): XY[] {
  const q: XY[] = []
  for (let i = 0; i <= KC; i++) {
    const t = i / KC, cx = mix((a + x1) / 2, a, round), cy = mix((b + y1) / 2, b, round)
    q.push([(1 - t) ** 2 * a + 2 * t * (1 - t) * cx + t * t * x1, (1 - t) ** 2 * y1 + 2 * t * (1 - t) * cy + t * t * b])
  }
  const m = (sx: number, sy: number, rev: boolean) => { const r = q.map(([x, y]) => [x * sx, y * sy] as XY); return rev ? r.reverse() : r }
  return [...m(1, 1, false), ...m(-1, 1, true), ...m(-1, -1, false), ...m(1, -1, true)]
}
const mixRing = (A: XY[], B: XY[], t: number): XY[] => A.map((a, i) => [mix(a[0], B[i][0], t), mix(a[1], B[i][1], t)])
/** Is ring segment i (from point i to i + 1) one of the four corners? */
const isCorner = (i: number) => i % (KC + 1) !== KC
const centre = (a: XY, b: XY): V3 => [-(a[0] + b[0]) / 2, -(a[1] + b[1]) / 2, 0]
/** The vertical or sloping strip between two rings; facing: in, out, up or down. */
function strip(p: Part, A: XY[], za: number, B: XY[], zb: number, facing: 'in' | 'out' | 'up' | 'down', only: (i: number) => boolean = () => true) {
  for (let i = 0; i < NR; i++) {
    if (!only(i)) continue
    const j = (i + 1) % NR, c = centre(A[i], A[j])
    const h: V3 = facing === 'in' ? c : facing === 'out' ? [-c[0], -c[1], 0] : [0, 0, facing === 'up' ? 1 : -1]
    face(p, [P3(A[i], za), P3(A[j], za), P3(B[j], zb), P3(B[i], zb)], h)
  }
}
const R0 = ringPts([63, 33, 50, 40, 0.35]) // field wall
const R1 = ringPts([82, 40, 58, 58.5, 0.45]) // back of the lower tier
const R2 = ringPts([82.5, 40.3, 58.3, 59, 0.45]) // front of the club tier
const R3 = ringPts([90, 46, 66, 70, 0.4]) // back of the club tier, the suites' glass
const U0 = ringPts([82, 46, 70, 79.5, 0]) // front of the upper deck
const WR = ringPts([97, 51.475, 74.47, 95, 0]) // the wall behind the upper concourse
const BO = ringPts([113, 57, 78, 104, 0]) // the old bowl's outer wall
const ZF = 2.6, Z1 = 10.3, Z2 = 11.7, Z3 = 14.9, ZS = 19.5, ZU = 20.8, ZB = 33, ZO = 28.2
/** Aisles across the end and the long stands, as distances from the middle. */
const AISLE = { lowEnd: [6, 18, 30], lowSide: [5.8, 17.3, 28.8, 43], upEnd: [6, 18, 30, 42], upSide: [6.7, 20, 33.4, 46.8, 60.2] }
const both = (a: number[]) => [...a.map((v) => -v).reverse(), ...a]
const TUNNEL = 1 // the corner bay (of four) with the field tunnel

/** A stepped tier with seat blocks between the aisles. */
function tier(k: Kit, A: XY[], B: XY[], za: number, zb: number, n: number, tunnel: boolean) {
  const dz = (zb - za) / n, CUT = 4, zc = za
  for (let j = 0; j < n; j++) {
    const a = mixRing(A, B, j / n), b = mixRing(A, B, (j + 1) / n), z = za + j * dz
    for (let i = 0; i < NR; i++) {
      const i2 = (i + 1) % NR, inTunnel = tunnel && j < CUT && isCorner(i) && i % (KC + 1) === TUNNEL
      const zt = inTunnel ? zc : z, inward = centre(a[i], a[i2])
      face(inTunnel ? k.seats : k.grey, [P3(a[i], zt), P3(a[i2], zt), P3(b[i2], zt), P3(b[i], zt)], [0, 0, 1])
      if (inTunnel) {
        // the cut's side walls, up to the steps on either hand
        if (z > zc) for (const [e, f] of [[i, i2], [i2, i]]) face(k.grey, [P3(a[e], zc), P3(b[e], zc), P3(b[e], z), P3(a[e], z)], [a[f][0] - a[e][0], a[f][1] - a[e][1], 0])
        if (j === CUT - 1) face(k.grey, [P3(b[i], zc), P3(b[i2], zc), P3(b[i2], z + dz), P3(b[i], z + dz)], inward)
        continue
      }
      face(k.grey, [P3(b[i], z), P3(b[i2], z), P3(b[i2], z + dz), P3(b[i], z + dz)], inward)
      // seat blocks
      const end = i % (2 * KC + 2) === NR - 1 || (i + 1) % (2 * (KC + 1)) === 0
      const L = (P: XY[], s: number): XY => [mix(P[i][0], P[i2][0], s), mix(P[i][1], P[i2][1], s)]
      const cuts: [number, number][][] = [] // front and back parameters of every block
      if (isCorner(i)) cuts.push([[0, 0], [1, 1]])
      else {
        const half = (P: XY[]) => Math.hypot(P[i2][0] - P[i][0], P[i2][1] - P[i][1]) / 2
        const ha = half(a), hb = half(b), S = both(end ? AISLE.lowEnd : AISLE.lowSide).filter((s) => Math.abs(s) < ha - 2)
        const t = (s: number): [number, number] => [0.5 + s / (2 * ha), 0.5 + s / (2 * hb)]
        const E = [-1e3, ...S, 1e3]
        for (let e = 0; e + 1 < E.length; e++) cuts.push([E[e] < -999 ? [0, 0] : t(E[e] + 0.6), E[e + 1] > 999 ? [1, 1] : t(E[e + 1] - 0.6)])
      }
      const f = mixRing(a, b, 0.2), top = z + dz * 0.72
      for (const [[f0, b0], [f1, b1]] of cuts) {
        const g = isCorner(i) ? 0.55 / Math.hypot(f[i2][0] - f[i][0], f[i2][1] - f[i][1]) : 0
        const q = [L(f, f0 + g), L(f, f1 - g), L(b, b1 - g), L(b, b0 + g)]
        hexa(k.seats, q.map((v) => P3(v, z)), q.map((v) => P3(v, top)), ['b', 2])
      }
    }
  }
}
/** A way out through the stand: a white surround with a dark opening, `at(s, d)` on one of the sides. */
function portal(k: Kit, at: (s: number, d: number) => XY, s: number, d0: number, d1: number, z0: number, z1: number, w = 1.5) {
  const q = [at(s - w, d0), at(s + w, d0), at(s + w, d1), at(s - w, d1)]
  hexa(k.white, q.map((v) => P3(v, z0)), q.map((v) => P3(v, z1)), ['b'])
  const o = at(0, -1), g = [at(s - w + 0.35, d0 - 0.08), at(s + w - 0.35, d0 - 0.08)]
  face(k.win, [P3(g[0], z0 + 0.2), P3(g[1], z0 + 0.2), P3(g[1], z1 - 0.35), P3(g[0], z1 - 0.35)], [o[0], o[1], 0])
}

function bowl(k: Kit, detail: boolean) {
  strip(k.seats, R0, 0, R0, ZF, 'in')
  if (detail) {
    tier(k, R0, R1, ZF, Z1, 6, true)
    tier(k, R2, R3, Z2, Z3, 3, false)
    // the tunnels' mouths
    for (let i = 0; i < NR; i++) if (isCorner(i) && i % (KC + 1) === TUNNEL) {
      const a = R0[i], b = R0[(i + 1) % NR], c = unit(centre(a, b)), P = (t: number, z: number): V3 => [mix(a[0], b[0], t) + c[0] * 0.062, mix(a[1], b[1], t) + c[1] * 0.062, z]
      face(k.win, [P(0.08, 1.1), P(0.92, 1.1), P(0.92, ZF - 0.3), P(0.08, ZF - 0.3)], c)
    }
  } else {
    strip(k.seats, R0, ZF, R1, Z1, 'up')
    strip(k.seats, R2, Z2, R3, Z3, 'up')
  }
  strip(k.seats, R1, Z1, R1, Z2, 'in')
  strip(k.grey, R1, Z2, R2, Z2, 'up')
  // the suites: dark glass with a ribbon board
  strip(k.win, R3, Z3, R3, ZS, 'in')
  if (detail) {
    const A = mixRing(R3, R2, 0.06)
    strip(k.navy, A, 17.2, A, 18.9, 'in'); strip(k.navy, A, 18.9, R3, 18.9, 'up'); strip(k.navy, A, 17.2, R3, 17.2, 'down')
    strip(k.white, mixRing(R3, R2, 0.02), Z3, mixRing(R3, R2, 0.02), Z3 + 0.8, 'in'); strip(k.white, mixRing(R3, R2, 0.02), Z3 + 0.8, R3, Z3 + 0.8, 'up')
  }
  // slab between the suites and the upper deck: it juts in over the ends and lies back on the long sides
  strip(k.grey, R3, ZS, U0, ZS, 'down'); strip(k.grey, R3, ZS, U0, ZS, 'up')
  strip(k.seats, U0, ZS, U0, ZU, 'in')
  // corners: a low deck under the video boards, with a parapet
  const cor = (i: number) => isCorner(i)
  const C1 = mixRing(U0, WR, 0.45)
  if (detail) {
    for (let j = 0; j < 3; j++) {
      const a = mixRing(U0, C1, j / 3), b = mixRing(U0, C1, (j + 1) / 3), z = ZU + j * 0.55
      strip(k.grey, a, z, b, z, 'up', cor); strip(k.grey, b, z, b, z + 0.55, 'in', cor)
      for (let i = 0; i < NR; i++) if (cor(i) && (i % (KC + 1) === 0 || i % (KC + 1) === KC - 1)) {
        const m = (i + 1) % NR, f = mixRing(a, b, 0.34), L = (P: XY[], s: number): XY => [mix(P[i][0], P[m][0], s), mix(P[i][1], P[m][1], s)]
        const q = [L(f, 0.12), L(f, 0.88), L(b, 0.88), L(b, 0.12)]
        hexa(k.seats, q.map((v) => P3(v, z)), q.map((v) => P3(v, z + 0.36)), ['b', 2])
      }
    }
    strip(k.grey, C1, ZU + 1.65, WR, ZU + 1.65, 'up', cor)
  } else { strip(k.seats, U0, ZU, C1, ZU + 1.65, 'up', cor); strip(k.grey, C1, ZU + 1.65, WR, ZU + 1.65, 'up', cor) }
  // the wall behind the upper concourse
  strip(k.white, WR, FL, WR, ZU + 1.65, 'out', cor)
  // the upper deck: four straight blocks
  for (const { x, at } of SIDES) {
    const d0 = x ? 82 : 79.5, d1 = x ? 102 : 101, h0 = x ? 46 : 70, h1 = x ? 53.3 : 76.2, dw = x ? 97 : 95
    const S = both(x ? AISLE.upEnd : AISLE.upSide), n = 7, dz = (ZB - ZU) / n
    const D = (t: number) => mix(d0, d1, t), Hf = (t: number) => mix(h0, h1, t), und = (d: number) => mix(ZS, ZO, (d - d0) / (d1 - d0))
    const V = (s: number, d: number, z: number): V3 => P3(at(s, d), z)
    const o = (s: number, d: number): V3 => P3(at(s, d), 0)
    const hw = mix(h0, h1, (dw - d0) / (d1 - d0))
    // underside, the wall below it, its ends
    face(k.grey, [V(-h0, d0, ZS), V(h0, d0, ZS), V(h1, d1, ZO), V(-h1, d1, ZO)], [0, 0, -1])
    face(k.white, [V(-hw, dw, FL), V(hw, dw, FL), V(hw, dw, und(dw)), V(-hw, dw, und(dw))], o(0, 1))
    for (const e of [1, -1]) face(k.grey, [V(e * h0, d0, ZS), V(e * hw, dw, ZS), V(e * hw, dw, und(dw))], o(e, -0.4))
    // rim: outer face, coping, inner face
    face(k.grey, [V(-h1, d1, ZO), V(h1, d1, ZO), V(h1, d1, 35), V(-h1, d1, 35)], o(0, 1))
    const ti = 1 - 0.9 / (d1 - d0), di = D(ti), hi = Hf(ti)
    face(k.grey, [V(-h1, d1, 35), V(h1, d1, 35), V(hi, di, 35), V(-hi, di, 35)], [0, 0, 1])
    face(k.white, [V(-hi, di, ZB - dz), V(hi, di, ZB - dz), V(hi, di, 35), V(-hi, di, 35)], o(0, -1))
    if (detail) {
      for (let j = 0; j < n; j++) {
        const t0 = j / n, t1 = Math.min(ti, (j + 1) / n), z = ZU + j * dz, a = Hf(t0), b = Hf(t1)
        face(k.grey, [V(-a, D(t0), z), V(a, D(t0), z), V(b, D(t1), z), V(-b, D(t1), z)], [0, 0, 1])
        if (j < n - 1) face(k.grey, [V(-b, D(t1), z), V(b, D(t1), z), V(b, D(t1), z + dz), V(-b, D(t1), z + dz)], o(0, -1))
        for (const e of [1, -1]) face(k.grey, [V(e * a, D(t0), und(D(t0))), V(e * b, D(t1), und(D(t1))), V(e * b, D(t1), z), V(e * a, D(t0), z)], o(e, -0.4))
        const tf = mix(t0, t1, 0.2), E = [-1e3, ...S, 1e3]
        for (let e = 0; e + 1 < E.length; e++) {
          const q = [Math.max(E[e], -Hf(tf)) + 0.75, Math.min(E[e + 1], Hf(tf)) - 0.75, Math.min(E[e + 1], b) - 0.75, Math.max(E[e], -b) + 0.75]
          const Q = [at(q[0], D(tf)), at(q[1], D(tf)), at(q[2], D(t1)), at(q[3], D(t1))]
          hexa(k.seats, Q.map((v) => P3(v, z)), Q.map((v) => P3(v, z + dz * 0.68)), ['b', 2])
        }
      }
      for (const e of [1, -1]) face(k.grey, [V(e * hi, di, und(di)), V(e * h1, d1, ZO), V(e * h1, d1, 35), V(e * hi, di, 35)], o(e, -0.4))
      for (const s of S) {
        portal(k, at, s, d0 + 1.6, d0 + 4.6, ZU, ZU + 3, 1.3)
        // rakers under the deck and the way in behind each of them
        bar(k.grey, V(s, dw - 0.2, 23.6), V(s, d1 - 0.6, 27.8), 0.9, 1.1)
      }
      // concession fronts and the aqua band over them
      for (let i = 0; i + 1 < S.length; i++) {
        const a = S[i] + 1.6, b = S[i + 1] - 1.6
        face(k.win, [V(a, dw + 0.08, FL + 0.4), V(b, dw + 0.08, FL + 0.4), V(b, dw + 0.08, FL + 3.6), V(a, dw + 0.08, FL + 3.6)], o(0, 1))
        face(k.seats, [V(a - 1, dw + 0.08, FL + 4.4), V(b + 1, dw + 0.08, FL + 4.4), V(b + 1, dw + 0.08, FL + 5.6), V(a - 1, dw + 0.08, FL + 5.6)], o(0, 1))
      }
      for (const s of both(x ? AISLE.lowEnd : AISLE.lowSide)) portal(k, at, s, (x ? 82 : 58.5) - 1.9, (x ? 82 : 58.5) + 0.2, Z1 - 1.4, Z2 + 0.9, 1.3)
      if (x) {
        // the booth over the middle of each end stand
        hexa(k.white, [V(-5, 98.4, 31), V(5, 98.4, 31), V(5, 102.4, 31), V(-5, 102.4, 31)], [V(-3.6, 98.4, 37.6), V(3.6, 98.4, 37.6), V(3.6, 102.4, 37.6), V(-3.6, 102.4, 37.6)])
        face(k.win, [V(-3.6, 98.3, 34.4), V(3.6, 98.3, 34.4), V(3.4, 98.3, 36.6), V(-3.4, 98.3, 36.6)], o(0, -1))
      }
    } else {
      face(k.seats, [V(-h0, d0, ZU), V(h0, d0, ZU), V(hi, di, ZB), V(-hi, di, ZB)], [0, 0, 1])
      for (const e of [1, -1]) face(k.grey, [V(e * h0, d0, ZS), V(e * h1, d1, ZO), V(e * h1, d1, 35), V(e * hi, di, 35), V(e * hi, di, ZB), V(e * h0, d0, ZU)], o(e, -0.4))
    }
  }
  // the old bowl's outer wall and the open concourse on top of it
  strip(k.white, BO, 0, BO, FL + 1.1, 'out')
  const BI = mixRing(BO, WR, 0.03)
  strip(k.white, BO, FL + 1.1, BI, FL + 1.1, 'up'); strip(k.white, BI, FL, BI, FL + 1.1, 'in'); strip(k.grey, WR, FL, BI, FL, 'up')
}

// ---------------------------------------------------------------- what stands outside the bowl
function outside(k: Kit, detail: boolean) {
  const W = (p: Part, at: (s: number, d: number) => XY, d: number, s0: number, s1: number, z0: number, z1: number) => {
    const o = at(0, 1); face(p, [P3(at(s0, d), z0), P3(at(s1, d), z0), P3(at(s1, d), z1), P3(at(s0, d), z1)], [o[0], o[1], 0])
  }
  for (const { x, at } of SIDES) {
    const V = (s: number, d: number, z: number): V3 => P3(at(s, d), z)
    if (x) {
      const east = at(0, 1)[0] > 0
      // the office block on piers, with its white frame
      const F = 128.4, h = 45, z0 = 11.2, z1 = 21.4
      hexa(k.white, [V(-h, 112, z0), V(h, 112, z0), V(h, F, z0), V(-h, F, z0)], [V(-h, 112, z1), V(h, 112, z1), V(h, F, z1), V(-h, F, z1)])
      if (detail) {
        for (const [a, b] of [[z0 + 1.1, 15.7], [16.3, z1 - 1.2]]) for (let i = 0; i < 10; i++) W(k.win, at, F + 0.08, mix(-h + 1.2, h - 1.2, i / 10) + 0.25, mix(-h + 1.2, h - 1.2, (i + 1) / 10) - 0.25, a, b)
        for (let i = 0; i <= 20; i++) { const s = mix(-h + 1.2, h - 1.2, i / 20), q = [at(s - 0.1, F), at(s + 0.1, F), at(s + 0.1, F + 0.45), at(s - 0.1, F + 0.45)]; hexa(k.white, q.map((v) => P3(v, z0 + 0.9)), q.map((v) => P3(v, z1 - 1)), [0]) }
      } else W(k.win, at, F + 0.08, -h + 1.4, h - 1.4, z0 + 1.2, z1 - 1.3)
      const P = [-43, -34, -25, -15.5, 15.5, 25, 34, 43, ...(east ? [] : [-6, 6])]
      for (const s of detail ? P : [-43, -25, 25, 43]) { const q = [at(s - 0.7, F - 2), at(s + 0.7, F - 2), at(s + 0.7, F - 0.6), at(s - 0.7, F - 0.6)]; hexa(k.grey, q.map((v) => P3(v, 0)), q.map((v) => P3(v, z0)), ['b', 't']) }
      // dark ground floor behind the piers
      for (const [a, b] of [[-54, -44], [-42, -26], [-24, -9], [9, 24], [26, 42], [44, 54]]) W(k.win, at, 113.08, a, b, 1.2, 9.8)
      // the east entrance: a glazed porch
      if (east) {
        hexa(k.white, [V(-7, 112, 0), V(7, 112, 0), V(7, F + 0.5, 0), V(-7, F + 0.5, 0)], [V(-7, 112, 11.1), V(7, 112, 11.1), V(7, F + 0.5, 11.1), V(-7, F + 0.5, 11.1)], ['b'])
        for (const [a, b] of detail ? [[1.0, 4.6], [5.1, 7.4], [7.8, 9.6]] : [[1, 9.6]]) for (let i = 0; i < (detail ? 4 : 1); i++) {
          const n = detail ? 4 : 1; W(k.win, at, F + 0.58, mix(-6, 6, i / n) + 0.2, mix(-6, 6, (i + 1) / n) - 0.2, a, b)
        }
      }
      // the sloping metal roof over the middle of the terrace
      hexa(k.grey, [V(-5.5, 111, FL), V(5.5, 111, FL), V(5.5, 122, FL), V(-5.5, 122, FL)], [V(-5.5, 111, 28), V(5.5, 111, 28), V(5.5, 122, 24.2), V(-5.5, 122, 24.2)], ['b'])
      if (detail) W(k.win, at, 122.08, -3, 3, 21.7, 23.4)
    } else {
      // the bulging glazed drum
      const n = detail ? 12 : 6, L = 60, Y = (s: number) => 130 - (s * s) / 215
      const PR: XY[] = detail ? [[3.4, 4.5], [1.1, 8], [0, 11.5], [1.2, 15.6], [4.6, 19.6]] : [[3.4, 4.5], [0, 11.5], [4.6, 19.6]]
      const base = 6
      for (let i = 0; i < n; i++) {
        const a = mix(-L, L, i / n), b = mix(-L, L, (i + 1) / n), o = at((a + b) / 215, 1), out: V3 = [o[0], o[1], 0]
        const G = (s: number, [d, z]: XY) => V(s, Y(s) - d, z)
        for (let j = 0; j + 1 < PR.length; j++) {
          const q = [G(a, PR[j]), G(b, PR[j]), G(b, PR[j + 1]), G(a, PR[j + 1])]
          face(k.white, q, out)
          // panes: clear glass below, the frosted silver panels above
          let nn = unit(cross(sub(q[1], q[0]), sub(q[3], q[0]))); if (dot(nn, out) < 0) nn = [-nn[0], -nn[1], -nn[2]]
          const pane = (u: number, v: number): V3 => { const w = mix3(mix3(q[0], q[1], u), mix3(q[3], q[2], u), v); return [w[0] + nn[0] * 0.065, w[1] + nn[1] * 0.065, w[2] + nn[2] * 0.065] }
          const g = detail ? 0.06 : 0.04
          face(j < (detail ? 2 : 1) ? k.win : k.grey, [pane(g, g * 1.6), pane(1 - g, g * 1.6), pane(1 - g, 1 - g * 1.6), pane(g, 1 - g * 1.6)], nn)
          if (detail && j > 1) face(k.white, [pane(g, g * 1.6), pane(1 - g, g * 1.6), mix3(q[0], q[3], g * 1.6), mix3(q[1], q[2], g * 1.6)].map((v, i) => (i < 2 ? v : mix3(mix3(q[0], q[1], i === 2 ? 1 - g : g), mix3(q[3], q[2], i === 2 ? 1 - g : g), g * 1.6))), [0, 0, -1])
        }
        face(k.grey, [G(a, PR[0]), G(b, PR[0]), V(b, Y(b) - base, 4.5), V(a, Y(a) - base, 4.5)], [0, 0, -1])
        face(k.white, [V(a, Y(a) - base, 0), V(b, Y(b) - base, 0), V(b, Y(b) - base, 4.5), V(a, Y(a) - base, 4.5)], out)
        const u = at(0, 1), e = 0.08, dw = (s: number) => Y(s) - base + e
        if (detail) face(k.win, [V(a + 0.4, dw(a + 0.4) + 0.1, 0.9), V(b - 0.4, dw(b - 0.4) + 0.1, 0.9), V(b - 0.4, dw(b - 0.4) + 0.1, 4.1), V(a + 0.4, dw(a + 0.4) + 0.1, 4.1)], [u[0], u[1], 0])
        const top = PR[PR.length - 1]
        face(k.grey, [G(a, top), G(b, top), V(b, 103.7, 19.6), V(a, 103.7, 19.6)], [0, 0, 1])
      }
      for (const e of [1, -1]) {
        const o = at(e, 0), hint: V3 = [o[0], o[1], 0]
        const s = e * L, y = Y(s)
        face(k.grey, [V(s, y - base, 0), V(s, y - base, 4.5), ...PR.map(([d, z]) => V(s, y - d, z)), V(s, 103.7, 19.6), V(s, 103.7, 0)], hint)
      }
    }
  }
  if (detail) {
    // plant and stair blocks on the south drum's roof
    box(k.grey, -44, -31, -114, -106, 19.55, 23.4, ['b']); box(k.grey, 6, 19, -116, -106, 19.55, 23.2, ['b'])
    box(k.grey, 22, 46, 106, 114, 19.55, 23.4, ['b'])
  }
  // the corners: window bands in the cut wall, two ramps, the covered escalator between them
  for (const [sx, sy] of QUAD) {
    const M = (x: number, y: number, z: number): V3 => [sx * x, sy * y, z]
    const A: XY = [113, 57], B: XY = [78, 104], nx = 0.802, ny = 0.597
    const cut = (t0: number, t1: number, z0: number, z1: number) => {
      const p = (t: number, z: number) => M(mix(A[0], B[0], t) + nx * 0.08, mix(A[1], B[1], t) + ny * 0.08, z)
      face(k.win, [p(t0, z0), p(t1, z0), p(t1, z1), p(t0, z1)], [sx * nx, sy * ny, 0])
    }
    if (detail) for (let i = 0; i < 6; i++) { cut(i / 6 + 0.02, (i + 1) / 6 - 0.02, 1.2, 9); cut(i / 6 + 0.02, (i + 1) / 6 - 0.02, 11.4, 16.6) }
    else { cut(0.04, 0.96, 1.2, 9); cut(0.04, 0.96, 11.4, 16.6) }
    for (const [cx, cy, a0, a1, flip] of [[117.5, 74, -72, 172, 0], [91, 103, -72, 152, 1]] as number[][]) {
      const Ro = 17.6, Ri = 10.4
      // height of the deck: level round the outside, falling towards the far end
      const lev = (t: number, turn: number) => Math.max(0.5, 19.3 - 8.2 * turn - 3.6 * Math.max(0, (55 - t) / 125))
      const Q = (r: number, t: number, z: number): V3 => {
        // the second ramp mirrors the first about the corner's diagonal, so that both fall away from the escalator
        const g = flip ? 90 - t : t, v = (g * Math.PI) / 180
        return M(cx + r * Math.cos(v), cy + r * Math.sin(v), z)
      }
      for (let turn = 0; turn < 3; turn++) {
        const s0 = turn === 2 ? 0 : flip ? -62 : a0, s1 = flip ? 162 : a1, n = detail ? (turn === 2 ? 6 : 9) : turn === 2 ? 3 : 5
        const sec: [number, number][] = detail
          ? [[Ri, -0.45], [Ro, -0.45], [Ro, 1.15], [Ro - 0.35, 1.15], [Ro - 0.35, 0], [Ri, 0], [Ri, 1.05]]
          : [[Ri, -0.45], [Ro, -0.45], [Ro, 1.15], [Ri, 1.05]]
        const nrm: [number, number][] = detail ? [[0, -1], [1, 0], [0, 1], [-1, 0], [0, 1], [1, 0], [-1, 0]] : [[0, -1], [1, 0], [0, 1], [-1, 0]]
        for (let i = 0; i < n; i++) {
          const t0 = mix(s0, s1, i / n), t1 = mix(s0, s1, (i + 1) / n), l0 = lev(t0, turn), l1 = lev(t1, turn), tm = (t0 + t1) / 2
          const c = sub(Q(1, tm, 0), Q(0, tm, 0))
          sec.forEach((p, e) => {
            const q = sec[(e + 1) % sec.length], [nr, nz] = nrm[e]
            face(e === 1 || (detail && e === 2) ? k.white : k.grey, [Q(p[0], t0, l0 + p[1]), Q(q[0], t0, l0 + q[1]), Q(q[0], t1, l1 + q[1]), Q(p[0], t1, l1 + p[1])], [c[0] * nr, c[1] * nr, nz])
          })
        }
        for (const [t, e] of [[s0, -1], [s1, 1]]) {
          const l = lev(t, turn), hint = sub(Q(Ro, t + e, 0), Q(Ro, t, 0))
          const cap = (q: [number, number][]) => face(k.grey, q.map(([r, z]) => Q(r, t, l + z)), hint)
          if (detail) { cap([[Ri, -0.45], [Ro, -0.45], [Ro, 0], [Ri, 0]]); cap([[Ro - 0.35, 0], [Ro, 0], [Ro, 1.15], [Ro - 0.35, 1.15]]); } else cap(sec)
        }
      }
      if (detail) for (const [r, c] of [[Ro - 0.75, 6], [Ri + 0.75, 4]]) for (let i = 0; i < c; i++) {
        const t = mix(flip ? -55 : -65, flip ? 150 : 160, i / (c - 1)), p = Q(r, t, 0), z = lev(t, 0) - 0.2
        box(k.grey, p[0] - 0.35, p[0] + 0.35, p[1] - 0.35, p[1] + 0.35, 0, z, ['b', 't'])
      }
    }
    // the escalator: a dark truss under a white folded roof
    const D: XY = [0.74, 0.673], w = 1.7
    const E = (d: number, s: number, z: number) => M(97 + D[0] * d - D[1] * s, 82 + D[1] * d + D[0] * s, z)
    const slab = (p: Part, d0: number, z0: number, d1: number, z1: number, t: number, hw: number, skip: (string | number)[] = []) =>
      hexa(p, [E(d0, -hw, z0 - t), E(d1, -hw, z1 - t), E(d1, hw, z1 - t), E(d0, hw, z0 - t)], [E(d0, -hw, z0), E(d1, -hw, z1), E(d1, hw, z1), E(d0, hw, z0)], skip)
    slab(k.white, 1, 23.4, 10, 23.4, 0.6, w); slab(k.white, 10, 23.4, 44, 5.2, 0.6, w); slab(k.white, 44, 5.2, 48, 5.2, 0.6, w)
    slab(k.win, 9, 19.6, 44, 1.75, 1.7, 1.2)
    if (detail) for (const d of [4, 13, 24, 35, 46]) for (const s of [-1.3, 1.3]) {
      const roof = d < 10 ? 23 : d < 44 ? 23 - (18.2 * (d - 10)) / 34 : 4.8, foot = d < 9 ? FL : d < 44 ? 18.4 - (18.7 * (d - 9)) / 35 : 0
      bar(k.white, E(d, s, Math.max(0, foot)), E(d, s, roof), 0.35)
    }
  }
}

/** Steel under the canopy, the four video boards and the light racks. */
function steel(k: Kit, detail: boolean) {
  for (const { x, at } of SIDES) {
    const d = x ? 70 : 55, L = x ? 55 : 70, n = x ? 16 : 20, zb = 43.4, zt = 47.5
    const V = (s: number, r: number, z: number): V3 => P3(at(s, r), z)
    if (!detail) { bar(k.white, V(-L, d, 45), V(L, d, 45), 0.9, 3.6); continue }
    bar(k.white, V(-L, d, zb), V(L, d, zb), 0.8); bar(k.white, V(-L, d, zt), V(L, d, zt), 0.8)
    for (let i = 0; i < n; i++) bar(k.white, V(-L + (2 * L * i) / n, d, i % 2 ? zt : zb), V(-L + (2 * L * (i + 1)) / n, d, i % 2 ? zb : zt), 0.45, 0.45, false)
    // radial trusses out to the ridge
    const m = x ? 5 : 8, e = x ? 114 : 103, half = x ? 50 : 64
    for (let i = 0; i < m; i++) {
      const s = mix(-half, half, i / (m - 1)), z = (r: number) => (x ? deckZ(r, 0) : deckZ(0, r)) + 0.1
      bar(k.white, V(s, d, zb), V(s, e, 43.2), 0.5, 0.5, false)
      for (let j = 0; j < 3; j++) { const a = mix(d, e, j / 3), b = mix(d, e, (j + 1) / 3); bar(k.white, V(s, a, j % 2 ? z(a) : zb), V(s, b, j % 2 ? zb - 0.1 : z(b)), 0.35, 0.35, false) }
    }
    const racks = x ? [-37, 37] : [-48, -36, -24, -12, 0, 12, 24, 36, 48]
    for (const s of racks) { const q = [at(s - 4, x ? 93 : 84), at(s + 4, x ? 93 : 84), at(s + 4, x ? 94 : 85), at(s - 4, x ? 94 : 85)]; hexa(k.white, q.map((v) => P3(v, 42.2)), q.map((v) => P3(v, 43.5))); const r0 = x ? 93 : 84, i = at(s, r0 - 1), o = at(s, r0); k.lamp.lens(P3(at(s - 3.7, r0), 42.85), P3(at(s + 3.7, r0), 42.85), 0.9, [i[0] - o[0], i[1] - o[1], 0]) }
  }
  for (const [sx, sy] of QUAD) {
    const A: XY = [94, 54], B: XY = [72, 80], l = Math.hypot(22, 26), nx = 26 / l, ny = 22 / l
    const P = (t: number, o: number, z: number): V3 => [sx * (mix(A[0], B[0], t) + nx * o), sy * (mix(A[1], B[1], t) + ny * o), z]
    const slab = (p: Part, t0: number, t1: number, o0: number, o1: number, z0: number, z1: number) =>
      hexa(p, [P(t0, o0, z0), P(t1, o0, z0), P(t1, o1, z0), P(t0, o1, z0)], [P(t0, o0, z1), P(t1, o0, z1), P(t1, o1, z1), P(t0, o1, z1)])
    slab(k.grey, 0, 1, 0, 1.8, 28.2, 43)
    slab(k.navy, 0.012, 0.988, -0.2, 0.1, 28.6, 42.6)
    if (detail) {
      slab(k.white, 0.17, 0.83, 0.2, 1.2, 25.9, 27.8)
      for (const t of [0.22, 0.5, 0.78]) bar(k.grey, P(t, 0.9, ZU + 1.5), P(t, 0.9, 28.4), 0.5, 0.5, false)
      for (const t of [0.05, 0.35, 0.65, 0.95]) bar(k.white, P(t, 0.9, 42.8), P(t, 0.9, deckZ(...(P(t, 0.9, 0).slice(0, 2) as XY)) + 0.2), 0.6, 0.6, false)
    } else for (const t of [0.15, 0.85]) bar(k.white, P(t, 0.9, 42.8), P(t, 0.9, 47), 1, 1, false)
  }
}

function build(detail: boolean) {
  const k: Kit = { white: new Part(), grey: new Part(), seats: new Part(), win: new Part(), navy: new Part(), gold: new Part(), lamp: new Part() }
  canopy(k, detail); masts(k, detail); lens(k, detail); signs(k, detail); bowl(k, detail); outside(k, detail); steel(k, detail)
  const lit = (p: V3, n: V3) => (p[2] > 50 && Math.abs(n[2]) < 0.7 ? 0.8 : 0)
  return [
    { part: k.white, material: { ...finish('hr-white', 0xf3f4f2), floodlight: lit } },
    { part: k.grey, material: finish('hr-concrete', 0xbfc0be) },
    { part: k.seats, material: finish('hr-seats', 0x2f9899) },
    { part: k.win, material: PALETTE.window },
    { part: k.navy, material: finish('hr-navy', 0x2b3c70) },
    { part: k.gold, material: { ...finish('hr-gold', 0xc9964a), floodlight: (p: V3) => (p[2] < 46 ? 0.8 : 0) } },
    { part: k.lamp, material: FLOODLIGHT },
  ]
}

if (import.meta.main) {
  for (const detail of [false, true]) {
    const out = build(detail)
    const triangles = out.reduce((s, { part }) => s + part.triangles, 0)
    for (const { part, material } of out) console.log(detail ? 'detail' : 'low   ', material.name.padEnd(14), part.triangles)
    const glb = writeGlb('Hard Rock Stadium', out, {
      license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at grade under the way/171419981 centroid; bearing 31.5',
      bearing: 31.5, osm: 'relation/2278785',
    })
    if (triangles > (detail ? 40000 : 6500) || glb.length > (detail ? 1.46e6 : 250000)) throw new Error(`Budget exceeded: ${triangles} triangles, ${glb.length} bytes`)
    const file = new URL(`../models/mia-hard-rock-stadium${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
    await Bun.write(file, glb)
    console.log(`${file}: ${triangles} triangles, ${glb.length} bytes`)
  }
}
