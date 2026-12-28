/**
 * The Silvercup sign on the roof of Silvercup Studios, the old Silvercup
 * bakery, Long Island City, Queens: made by Artkraft Strauss in 1961-62 and
 * relettered by them for the studios about twenty years later. Procedural,
 * CC0-1.0.
 *   bun generators/nyc-silvercup-sign.ts      (writes the low and the detail model)
 *
 * Lettering: STYLE.md's "Famous signs" exception; the sign is the landmark.
 * SILVERCUP is traced letter by letter, by hand, from the square-on photo A
 * at 37.2 px per metre: flared Latin capitals with level tops over a smile of
 * feet, the S and P longest. STUDIOS is an even-stroked sans, its shapes from
 * B and C, its places from A.
 *
 * Frame: x to the reader's right, y behind the sign, z up from the roof,
 * metres; bearing 124.7 turns the face to 304.7. Only the sign is modelled.
 * The building is OSM way/281332373 (height 23.2 m), which the map draws, so
 * nothing is replaced and `elevation` 23.1 stands the sign on that roof: the
 * lidar roof (28.5 m) less the street (5.4 m).
 *
 * Measured (USGS NY_NewYorkCity lidar): the sign 45.6 m long at 34.8 degrees
 * from north, its top 20.0 m over the roof, the letters 0.3 to 0.6 m in front
 * of the frame, the frame 1.8 to 2 m deep, rails at 8.2, 10.0, 13.8, 15.8 and
 * 17.3 m. The same rails in A fall at the same scale as its width, which
 * proves the heights: the letters run from 8.7 to 19.4 m. The first model
 * had stretched them to 13 m tall; that is corrected here.
 * From photos: six towers 8.4 m apart with two uprights between (A), crosses
 * in the bays below, raking legs behind only and a rail out over the heads
 * (D, E). Estimated: members' thickness, drawn thicker than real; the
 * lacing's count, thinned; the rakes' feet (4.2 m behind the front plane).
 *
 * Night (C, F): the whole faces glow orange-red, STUDIOS a purer red; the
 * frame catches only a little light and stays dark here. The July 2026 photo
 * D shows the sign unchanged, by day; no later night photo was found.
 * No bare metal: painted faces, dull grey backs, near-black steel.
 *
 * Photos (Wikimedia Commons, all evidence):
 * - A "Silvercup sign 20190519 130130.jpg", CaptJayRuffins, CC BY-SA 4.0, 2019: the trace.
 * - B "Silvercup Studios and Citicorp Building from Queensboro Bridge.jpg", AAK, CC BY 3.0: STUDIOS, frame, colour.
 * - C "Arkaden at Silvercup Studios.jpg", Dynamiiclabel, CC BY-SA 4.0, 2020: night, square on.
 * - D "Newell Reinvention Silver Spider Web (55398786908).jpg", Newell Reinvention, CC BY-SA 4.0, July 2026: the back.
 *   Its net is a separate artwork tied to the frame that summer, left out.
 * - E "Silvercup Studios sign.jpg", MacdaddyCk, CC BY-SA 4.0: from below, the rakes.
 * - F "Silvercup Studios.jpg", Brooklyn4083, CC BY-SA 4.0, 2009: night.
 * - G "Silvercup Queens NYC (17303174930).jpg", Tony Webster, CC BY 2.0, 2012: the back.
 * Maker and dates: T. Rinaldi, http://nyneon.blogspot.com/2012/03/artkraft-files.html
 */
import { Part, writeGlb, cross, len, sub, type V3 } from './mesh'
import { finish } from './palette'
import { outlines, type Glyph, type Pt } from './outline-letters'
import { Pen, strokes } from './lettering'

/** Traced letters in centimetres: each is its outline, then its holes, as u, z, u, z, … */
type Trace = number[][][]
/** A closed ring thinned to `eps` metres (Douglas-Peucker), for the low model. */
function thin(ring: Pt[], eps: number): Pt[] {
  const far = ring.reduce((b, p, i) => (Math.hypot(p[0] - ring[0][0], p[1] - ring[0][1]) > Math.hypot(ring[b][0] - ring[0][0], ring[b][1] - ring[0][1]) ? i : b), 0)
  const dp = (p: Pt[]): Pt[] => {
    const a = p[0], b = p[p.length - 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
    let k = 0, d = eps
    for (let i = 1; i < p.length - 1; i++) { const e = Math.abs((p[i][0] - a[0]) * (b[1] - a[1]) - (p[i][1] - a[1]) * (b[0] - a[0])) / l; if (e > d) { d = e; k = i } }
    return k ? [...dp(p.slice(0, k + 1)).slice(0, -1), ...dp(p.slice(k))] : [a, b]
  }
  return [...dp(ring.slice(0, far + 1)).slice(0, -1), ...dp([...ring.slice(far), ring[0]]).slice(0, -1)]
}
const glyphs = (t: Trace, eps: number): Glyph[] => t.map((g) => {
  const [ring, ...holes] = g.map((r) => { const p = Array.from({ length: r.length / 2 }, (_, i): Pt => [r[2 * i] / 100, r[2 * i + 1] / 100]); return eps ? thin(p, eps) : p })
  return { ring, holes: holes.filter((h) => h.length > 2) }
})

// ------------------------------------------------------------ the trace (reader's right, height over the roof; cm)
const SILVERCUP: Trace = [
  [[-1780,1941,-1806,1928,-1839,1925,-1933,1933,-1995,1930,-2075,1914,-2137,1885,-2202,1847,-2245,1793,-2266,1731,-2274,1667,-2272,1597,-2253,1540,-2220,1487,-2169,1430,-2099,1376,-2019,1320,-1957,1264,-1917,1210,-1903,1153,-1914,1100,-1949,1059,-1995,1027,-2051,1019,-2121,1032,-2185,1067,-2226,1110,-2255,1153,-2261,1027,-2263,868,-2218,909,-2153,914,-2075,893,-1981,901,-1901,928,-1823,995,-1766,1075,-1747,1161,-1753,1234,-1774,1296,-1823,1368,-1917,1446,-2011,1511,-2067,1557,-2108,1613,-2118,1667,-2110,1723,-2083,1764,-2035,1790,-1965,1798,-1884,1785,-1831,1764,-1790,1731,-1772,1715,-1774,1780]],
  [[-1616,1925,-1449,1928,-1457,1890,-1454,1186,-1444,1148,-1414,1132,-1465,1100,-1538,1075,-1608,1040,-1594,1124,-1597,1503,-1605,1874]],
  [[-1274,1928,-1105,1928,-1116,1890,-1121,1471,-1116,1347,-1048,1352,-987,1376,-930,1419,-933,1344,-925,1261,-1000,1242,-1121,1212,-1207,1178,-1274,1161,-1261,1218,-1258,1503,-1263,1874]],
  [[-946,1925,-780,1928,-772,1858,-737,1739,-704,1629,-685,1557,-669,1546,-653,1565,-621,1675,-583,1833,-583,1928,-411,1928,-441,1858,-476,1723,-527,1540,-567,1398,-578,1320,-685,1309,-763,1296,-755,1328,-804,1471,-858,1637,-914,1801]],
  [[-315,1928,11,1928,16,1874,22,1790,-32,1809,-180,1815,-180,1704,-73,1699,-24,1715,-30,1645,-22,1578,-48,1589,-175,1589,-175,1462,-32,1471,13,1503,22,1422,30,1352,-113,1347,-309,1344,-298,1422,-301,1874]],
  [[132,1930,409,1928,481,1885,527,1825,543,1747,527,1675,489,1621,433,1581,473,1516,535,1430,599,1352,645,1312,567,1328,441,1344,401,1422,339,1511,290,1565,282,1548,282,1406,298,1347,132,1347,151,1406,151,1890], [280,1807,331,1817,384,1809,414,1780,414,1731,379,1691,280,1683]],
  [[1065,1936,1046,1914,965,1925,911,1928,847,1917,777,1885,720,1823,680,1747,661,1659,659,1565,669,1479,696,1390,745,1328,815,1280,895,1253,973,1237,1022,1231,1078,1204,1067,1304,1073,1414,1022,1363,935,1363,871,1390,820,1454,793,1524,788,1613,804,1715,839,1772,887,1807,944,1817,997,1807,1038,1782,1065,1747,1062,1842]],
  [[1183,1928,1366,1928,1347,1882,1349,1503,1358,1304,1390,1245,1444,1212,1484,1234,1505,1280,1503,1503,1492,1890,1476,1928,1645,1925,1632,1882,1634,1503,1642,1264,1634,1186,1599,1129,1535,1092,1457,1086,1392,1100,1315,1137,1266,1178,1234,1218,1223,1296,1218,1581,1210,1874]],
  [[1780,1930,2067,1928,2148,1909,2210,1847,2253,1755,2269,1645,2266,1532,2242,1438,2185,1355,2108,1304,2046,1296,1962,1301,1970,1121,1978,987,1992,909,2030,850,1949,893,1823,957,1798,973,1820,1027,1815,1503,1806,1874], [1949,1815,2030,1809,2075,1785,2108,1731,2124,1659,2121,1548,2099,1479,2046,1428,1957,1430]],
]
/** An axis-aligned steel member. */
function box(p: Part, x0: number, y0: number, z0: number, x1: number, y1: number, z1: number) {
  const r = (z: number): V3[] => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]
  p.loft([r(z0), r(z1)])
  p.cap(r(z1), true)
  p.cap(r(z0), false)
}
/** A square strut between two points, 2h across, its ends buried in what it joins. */
function strut(p: Part, A: V3, B: V3, h: number) {
  const d = sub(B, A), l = len(d), u: V3 = [d[0] / l, d[1] / l, d[2] / l]
  const c = cross(u, Math.abs(u[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0]), m = len(c), s: V3 = [c[0] / m, c[1] / m, c[2] / m], t = cross(u, s)
  const ring = (P: V3) => [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([a, b]) => [0, 1, 2].map((i) => P[i] + (s[i] * a + t[i] * b) * h) as V3)
  p.loft([ring(A), ring(B)])
}

const FACE = 0.6, BACK = 0.15 // the letters' front and back planes, in front of the frame
const REAR = 1.8, HEEL = 4.2 // the frame's rear plane, and the feet of its raking legs, behind it

export function build(det: boolean) {
  const red = new Part(), small = new Part(), grey = new Part(), steel = new Part()
  const at = (y: number) => (u: number, z: number, w: number): V3 => [u, -(y + w), z]
  const behind = (y: number) => (u: number, z: number, w: number): V3 => [u, -y + w, z]
  const word = glyphs(SILVERCUP, det ? 0 : 0.09)
  if (det) outlines(red, word, { depth: FACE - BACK, side: grey, place: at(BACK) })
  else outlines(red, word, { depth: 0, flat: true, place: at(FACE) })
  outlines(grey, word, { depth: 0, flat: true, place: behind(det ? BACK : FACE - 0.02) })

  // ---- STUDIOS: round-shouldered sans capitals of even stroke, 1.8 m tall
  const pen = new Pen(), W = 0.36, Z0 = 8.2, H = 1.8, a = Z0 + W / 2, b = Z0 + H - W / 2, m = Z0 + H / 2, n = det ? 6 : 3
  const S = (x: number) => pen.moveTo([x + 0.78, b - 0.24]).cubicTo([x + 0.66, b + 0.1], [x + 0.16, b + 0.12], [x + 0.16, b - 0.32], n)
    .cubicTo([x + 0.16, m + 0.04], [x + 0.8, m - 0.04], [x + 0.8, a + 0.36], n).cubicTo([x + 0.8, a - 0.12], [x + 0.2, a - 0.14], [x + 0.04, a + 0.26], n)
  S(-6.0)
  pen.moveTo([-3.92, b]).lineTo([-2.72, b]); pen.moveTo([-3.32, b]).lineTo([-3.32, Z0])
  pen.moveTo([-1.72, Z0 + H]).lineTo([-1.72, a + 0.4]).cubicTo([-1.72, a - 0.12], [-0.88, a - 0.12], [-0.88, a + 0.4], n + 1).lineTo([-0.88, Z0 + H])
  pen.moveTo([0.24, a]).lineTo([0.24, b]).lineTo([0.6, b]).cubicTo([1.14, b], [1.14, a], [0.6, a], n + 2).lineTo([0.24, a])
  pen.moveTo([2.1, Z0]).lineTo([2.1, Z0 + H])
  pen.circle([3.62, m], 0.43, H / 2 - W / 2, det ? 14 : 9)
  S(4.98)
  strokes(small, pen.paths, { width: W, depth: 0, flat: true, place: at(0.55) })
  strokes(grey, pen.paths, { width: W, depth: 0, flat: true, place: behind(0.53) })

  // ---- the frame: six towers with raking legs behind, uprights and rails between, open to the sky
  const TOWERS = [-21.1, -12.7, -4.3, 4.1, 12.5, 20.9], TOP = 19.65
  const h = det ? 0.1 : 0.14, k = det ? 0.07 : 0.1
  for (const x of TOWERS) {
    box(steel, x - h, -h, 0, x + h, h, TOP)
    box(steel, x - h, REAR - h, 0, x + h, REAR + h, TOP - 0.4)
    strut(steel, [x, REAR, 8.2], [x, HEEL, 0], h)
    for (const z of det ? [4.9, 8.2, 10, 13.8, 17.3, TOP - 0.5] : [8.2, TOP - 0.5]) box(steel, x - k, 0, z - k, x + k, REAR, z + k)
    if (det) for (const [z0, z1] of [[0.2, 4.9], [8.2, 4.9], [10, 13.8], [17.3, 13.8]]) strut(steel, [x, 0, z0], [x, REAR, z1], 0.06)
  }
  for (let i = 0; i < 5; i++) {
    const x0 = TOWERS[i], x1 = TOWERS[i + 1]
    for (const t of det ? [1 / 3, 2 / 3] : [0.5]) {
      const x = x0 + (x1 - x0) * t
      box(steel, x - k, -k, det ? 3.3 : 8.2, x + k, k, TOP)
      if (det) { box(steel, x - k, REAR - k, 8.2, x + k, REAR + k, TOP - 0.4); for (const z of [8.2, 17.3]) box(steel, x - 0.06, 0, z - 0.06, x + 0.06, REAR, z + 0.06) }
    }
    // the great crosses under the letters, and the lacing between the double rails
    strut(steel, [x0, 0, 8.2], [x1, 0, 0.3], k)
    strut(steel, [x1, 0, 8.2], [x0, 0, 0.3], k)
    if (det) for (let j = 0; j < 3; j++) {
      const a0 = x0 + ((x1 - x0) * j) / 3, a1 = x0 + ((x1 - x0) * (j + 1)) / 3, f = (i * 3 + j) % 2
      strut(steel, [a0, 0, f ? 8.2 : 10], [a1, 0, f ? 10 : 8.2], 0.06)
      strut(steel, [a0, REAR, f ? 13.8 : 17.3], [a1, REAR, f ? 17.3 : 13.8], 0.06)
    }
  }
  const E = 22.7
  for (const z of det ? [3.3, 8.2, 10, 11.9, 13.8, 15.7, 17.3, TOP - 0.1] : [8.2, 10, 13.8, 16.6, TOP - 0.14]) box(steel, z < 5 ? -21.1 : -E, -k, z - k, E - (z < 11 ? 1.8 : 0), k, z + k)
  for (const z of det ? [4.9, 8.2, 10, 13.8, 17.3, TOP - 0.5] : [8.2, 13.8, TOP - 0.5]) box(steel, z < 6 ? -21.1 : -E, REAR - k, z - k, z < 11 ? 20.9 : E, REAR + k, z + k)
  box(steel, -21.1, -k, 4.9 - k, 20.9, k, 4.9 + k)
  for (const x of [-E, E]) box(steel, x - k, -k, x < 0 ? 8.2 : det ? 11.9 : 13.8, x + k, k, TOP) // the ends, past the last towers
  // the maintenance rail out over the letters' heads
  box(steel, -E, -1.05, TOP + 0.18, E, -0.9, TOP + 0.33)
  for (const x of det ? TOWERS.flatMap((t) => [t, t + 2.8, t + 5.6]).filter((x) => x < E) : TOWERS) box(steel, x - k, -1, TOP - 0.05, x + k, 0.1, TOP + 0.2)
  if (det) for (const x of [-21.45, -20.95]) box(steel, x - 0.04, REAR + 0.12, 0, x + 0.04, REAR + 0.22, TOP - 0.4) // the ladder at the S end
  return { red, small, grey, steel }
}

if (import.meta.main) for (const det of [false, true]) {
  const m = build(det)
  const parts = [
    { part: m.red, material: finish('neon-silvercup-red', 0xd0533b) },
    { part: m.small, material: finish('neon-studios-red', 0xb84a3c) },
    { part: m.grey, material: finish('sign-back', 0x8b8f90) },
    { part: m.steel, material: finish('sign-frame', 0x4a4f57) },
  ].filter((x) => x.part.pos.length)
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  let top = 0
  for (const { part } of parts) for (let i = 1; i < part.pos.length; i += 3) top = Math.max(top, part.pos[i])
  const glb = writeGlb('Silvercup Sign', parts, {
    license: 'CC0-1.0', bearing: 124.7, elevation: 23.1, height: top,
    frame: 'Y up, -Z north, +X east, metres; origin at the anchor on the roof', replaces: [],
  })
  console.log(`nyc-silvercup-sign${det ? '.detail' : ''}: ${triangles} triangles, ${glb.length} bytes, top ${top.toFixed(2)}; ${parts.map((x) => `${x.material.name} ${x.part.triangles}`).join(', ')}`)
  if (triangles > (det ? 40000 : 5000) || glb.length > (det ? 1_500_000 : 250_000)) throw new Error('budget exceeded')
  await Bun.write(new URL(`../models/nyc-silvercup-sign${det ? '.detail' : ''}.glb`, import.meta.url).pathname, glb)
}
