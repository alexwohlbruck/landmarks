/**
 * Hell Gate Bridge, Queens viaduct (1917; Gustav Lindenthal) — procedural,
 * CC0-1.0, no textures. Low and detail models.
 * bun generators/nyc-hell-gate-bridge-queens-viaduct.ts
 *
 * The 1.83 km approach through Astoria, from the abutment south of the Grand
 * Central Parkway to the bridge's Queens tower: deck-truss spans over the
 * parkway, Steinway Street and 35th Street, concrete walls between them with
 * the streets passing under round arches (the widest, at 31st Street, has the
 * elevated subway in it), and then plate girders on tall concrete piers, each
 * two battered legs joined over an arched opening.
 *
 * Where it ends. OSM's outline way/1257919846 (man_made=bridge) ends at
 * station 70, and so does the structure: the lidar's ground class is at track
 * level from there south, an embankment between retaining walls, crossed by
 * short street bridges OSM maps one by one. The other end is the tower.
 *
 * Frame: the bridge model's, turned to the same bearing, 314.6°, with the
 * origin on the centre line at station 994. Stations are metres along the
 * crossing from its Queens end.
 *
 * Why it is flat-based. The map's terrain (Mapterhorn) keeps the solid
 * concrete stretches as ground, a mound up to track level. The map fills the
 * terrain under a flat-based model from the ground outside it, which takes
 * that mound away, but not under one whose feet follow the DEM. So every wall
 * and pier here runs down to y = 0, into the hill where the ground is higher.
 * `D0` is the height at which the map then stands y = 0 (`tools/terrain.ts`):
 * 0.3 m under the lowest ground beneath the model. With it the deck meets the
 * bridge's at the tower.
 *
 * Sources:
 * - OSM: the outline; streets for the arches' places; no supports mapped.
 * - Lidar (USGS 3DEP NY_NewYorkCity, flown March–April 2014), returns within 32 m of the centre
 *   line. Measured: the centre line (the deck's edges, smoothed), the track
 *   bed every 20 m, the deck's width (17 m on steel, 19 m on concrete, which
 *   shows where each begins), every pier's station from its cornice, the
 *   cornice 4.45 m under the tracks, the arches at 36th, 33rd, 31st and 29th
 *   Streets, the trusses' depth over the parkway, the catenary portals.
 * - Terrain: Mapterhorn, for `D0`.
 * - Photos (Wikimedia Commons), all evidence:
 *   - the Queens viaduct whole, from the air (HAER, Public domain):
 *     https://commons.wikimedia.org/wiki/File:New_York_Connecting_RR_viaduct_approaching_Hell_Gate_Bridge_from_S._Queens,_Queens_Co.,_NY._Sec._4207,_MP_7.29._-_Northeast_Railroad_Corridor,_Amtrak_Route_between_New_Jersey_HAER_NY,31-NEYO,167-10.tif
 *   - the three deck-truss spans at 35th Street (HAER, Public domain):
 *     https://commons.wikimedia.org/wiki/File:NEW_YORK_CONNECTING_RR_VIADUCT_CROSSING_35TH_STREET._QUEENS,_QUEENS_CO.,_NY._Sec._4207,_MP_6.31._-_Northeast_Railroad_Corridor,_Amtrak_Route_between_New_Jersey-New_York_and_New_HAER_NY,31-NEYO,167-6.tif
 *   - the concrete stretch and its arches at 31st and 29th Streets (HAER,
 *     Public domain):
 *     https://commons.wikimedia.org/wiki/File:NEW_YORK_CONNECTING_RR_VIADUCT_CROSSING_31ST_STREET._QUEENS,_QUEENS_CO.,_NY._Sec._4207,_MP_6.45._-_Northeast_Railroad_Corridor,_Amtrak_Route_between_New_Jersey-New_York_and_New_HAER_NY,31-NEYO,167-7.tif
 *   - the piers and girders at 27th Street (HAER, Public domain):
 *     https://commons.wikimedia.org/wiki/File:New_York_Connecting_RR_viaduct_crossing_27th_Street._Queens,_Queens_Co.,_NY._Sec._4207,_MP_6.62._-_Northeast_Railroad_Corridor,_Amtrak_Route_between_New_Jersey-New_York_and_New_HAER_NY,31-NEYO,167-8.tif
 *   - the piers at 25th Street (HAER, Public domain):
 *     https://commons.wikimedia.org/wiki/File:New_York_Connecting_RR_viaduct_crossing_25th_Street._Queens,_Queens_Co.,_NY._Sec._4207,_MP_6.71._-_Northeast_Railroad_Corridor,_Amtrak_Route_between_New_Jersey-New_York_and_New_HAER_NY,31-NEYO,167-9.tif
 *   - the truss spans over the Grand Central Parkway (Famartin, CC BY-SA
 *     4.0):
 *     https://commons.wikimedia.org/wiki/File:2024-05-24_13_57_10_View_west_along_the_Grand_Central_Parkway_and_east_along_Interstate_278_from_the_overpass_for_43rd_Street_in_Queens,_New_York_City,_New_York.jpg
 *   - the same from the other side (Famartin, CC BY-SA 4.0):
 *     https://commons.wikimedia.org/wiki/File:2024-05-24_14_04_43_View_southeast_along_the_westbound_lanes_of_Grand_Central_Parkway_and_the_eastbound_lanes_of_Interstate_278_from_the_overpass_for_Steinway_Street_in_Queens,_New_York_City,_New_York.jpg
 *
 * Scaled from photos: the piers' batter and openings, the girders' depth, the
 * trusses' panels, the bents. Estimated: the supports between the truss spans
 * at the parkway and Steinway Street (stations 123, 163, 207, 307), which no
 * photo shows clearly; the arches at 38th and 37th Streets, placed at the
 * streets with 36th Street's size, as houses hide them from the lidar.
 * The concrete is drawn paler and cleaner than its stained surface.
 */
import { Part, type V3 } from './mesh'
import { beam } from './nyc-manhattan-bridge'
import { deckRun, kitParts, member, newKit, pier, poly, portal, save, slab, Viaduct, type Kit, type LinePoint } from './nyc-hell-gate-bridge'

// The centre line in the Hell Gate Bridge's frame: station, x, y, the track bed's height (m NAVD88).
const LINE: LinePoint[] = [
  [70.0, -300.7, -1959.18, 31.39], [90.1, -293.88, -1940.29, 31.49], [110.2, -287.05, -1921.4, 31.62], [130.2, -280.19, -1902.53, 31.77], [150.3, -273.32, -1883.66, 31.91],
  [170.4, -266.45, -1864.79, 32.06], [190.5, -259.56, -1845.92, 32.21], [210.6, -252.64, -1827.07, 32.36], [230.7, -245.71, -1808.22, 32.5], [250.7, -238.8, -1789.37, 32.62],
  [270.8, -231.93, -1770.5, 32.77], [290.9, -225.08, -1751.62, 32.94], [311.0, -218.24, -1732.74, 33.08], [331.1, -211.36, -1713.87, 33.22], [351.2, -204.44, -1695.02, 33.35],
  [371.2, -197.51, -1676.17, 33.47], [391.3, -190.59, -1657.32, 33.62], [411.4, -183.7, -1638.45, 33.78], [431.5, -176.83, -1619.58, 33.94], [451.6, -169.97, -1600.71, 34.1],
  [471.6, -163.12, -1581.83, 34.25], [491.7, -156.27, -1562.95, 34.4], [511.8, -149.42, -1544.07, 34.54], [531.9, -142.58, -1525.19, 34.68], [552.0, -135.78, -1506.29, 34.83],
  [572.1, -129.08, -1487.37, 34.99], [592.1, -122.53, -1468.38, 35.13], [612.2, -116.21, -1449.33, 35.26], [632.3, -110.1, -1430.2, 35.38], [652.4, -104.18, -1411.02, 35.52],
  [672.5, -98.37, -1391.8, 35.66], [692.6, -92.64, -1372.56, 35.81], [712.6, -87.0, -1353.29, 35.96], [732.7, -81.49, -1333.98, 36.12], [752.8, -76.14, -1314.63, 36.26],
  [772.9, -70.98, -1295.23, 36.36], [793.0, -66.03, -1275.77, 36.46], [813.0, -61.27, -1256.26, 36.58], [833.1, -56.71, -1236.71, 36.71], [853.2, -52.35, -1217.11, 36.86],
  [873.3, -48.16, -1197.48, 37.03], [893.4, -44.16, -1177.8, 37.18], [913.5, -40.33, -1158.09, 37.3], [933.5, -36.67, -1138.36, 37.42], [953.6, -33.18, -1118.59, 37.55],
  [973.7, -29.86, -1098.79, 37.7], [993.8, -26.73, -1078.96, 37.88], [1013.9, -23.8, -1059.11, 38.05], [1034.0, -21.07, -1039.23, 38.21], [1054.0, -18.5, -1019.32, 38.36],
  [1074.1, -16.09, -999.4, 38.5], [1094.2, -13.81, -979.46, 38.64], [1114.3, -11.68, -959.5, 38.8], [1134.4, -9.69, -939.53, 38.96], [1154.5, -7.87, -919.54, 39.11],
  [1174.5, -6.22, -899.53, 39.24], [1194.6, -4.76, -879.51, 39.38], [1214.7, -3.47, -859.48, 39.53], [1234.8, -2.36, -839.44, 39.68], [1254.9, -1.42, -819.39, 39.82],
  [1274.9, -0.65, -799.34, 39.96], [1295.0, -0.05, -779.28, 40.11], [1315.1, 0.39, -759.22, 40.25], [1335.2, 0.68, -739.15, 40.39], [1355.3, 0.85, -719.08, 40.52],
  [1375.4, 0.91, -699.01, 40.66], [1395.4, 0.92, -678.93, 40.79], [1415.5, 0.88, -658.85, 40.94], [1435.6, 0.82, -638.77, 41.08], [1455.7, 0.76, -618.68, 41.22],
  [1475.8, 0.7, -598.6, 41.37], [1495.9, 0.64, -578.52, 41.51], [1515.9, 0.6, -558.44, 41.65], [1536.0, 0.55, -538.35, 41.78], [1556.1, 0.49, -518.27, 41.92],
  [1576.2, 0.4, -498.19, 42.06], [1596.3, 0.32, -478.11, 42.2], [1616.3, 0.24, -458.02, 42.34], [1636.4, 0.19, -437.94, 42.48], [1656.5, 0.17, -417.86, 42.63],
  [1676.6, 0.17, -397.78, 42.77], [1696.7, 0.16, -377.7, 42.91], [1716.8, 0.15, -357.61, 43.05], [1736.8, 0.12, -337.53, 43.19], [1756.9, 0.1, -317.45, 43.34],
  [1777.0, 0.08, -297.37, 43.48], [1797.1, 0.06, -277.28, 43.63], [1817.2, 0.03, -257.2, 43.77], [1837.3, 0.03, -237.12, 43.91], [1857.3, 0.08, -217.04, 44.05],
  [1877.4, 0.21, -196.95, 44.2], [1897.5, 0.4, -176.87, 44.35],
]
/** The anchor, on the centre line, in that frame. */
const ANCHOR: [number, number] = [-26.73, -1078.96]
/** NAVD88 height of y = 0: where the map stands the model, 0.3 m under the lowest ground beneath it. */
const D0 = 10.65
const v = new Viaduct(LINE, ANCHOR, D0, () => 0)

const END = 70, TOWER = 1897.5
/** The concrete stretches, and the street arches through them: middle, span, crown (m NAVD88). */
const SOLID: [number, number][] = [[END, 75], [251, 272], [342, 616], [735, 1029]]
const ARCHES: [number, number, number][] = [[415, 21, 29], [501, 21, 29.6], [587, 23, 30.8], [757, 18, 30], [889, 33, 33.6], [1007, 14, 34.2]]
/** The deck trusses between them, pier to pier. */
const TRUSSES = [[75, 123, 163, 207, 251], [272, 307, 342], [616, 656, 695, 735]]
const PIERS = [1050.5, 1072, 1099, 1126, 1152, 1178.5, 1205, 1231.5, 1258, 1285, 1312, 1338.5, 1364.5, 1390.5, 1417, 1443, 1469, 1496.5, 1525, 1550.5, 1577.5,
  1617.5, 1642, 1666.5, 1691.5, 1715, 1742, 1769, 1796, 1821.5, 1848, 1874.5]
const PORTALS = [115, 170, 252, 343, 430, 514, 608, 696, 775, 859, 943, 1027, 1099, 1178, 1258, 1338, 1417, 1495, 1577, 1666, 1741, 1821, 1874]

const HALF = 9.5
const nav = (z: number) => z - D0

/** A concrete stretch: a wall either side, open where the streets pass through under round arches. */
function solid(k: Kit, s0: number, s1: number) {
  const seg = k.detail ? 16 : 8, top = (s: number) => v.deck(s) - 0.9
  const wall = (a: number, b: number, za: number, zb: number) => {
    for (const e of [-1, 1]) poly(k.stone, [v.at(a, e * HALF, za), v.at(b, e * HALF, zb), v.at(b, e * HALF, top(b)), v.at(a, e * HALF, top(a))], v.across((a + b) / 2).map((q) => q * e) as V3)
  }
  let from = s0
  const plain = (a: number, b: number) => { const c = v.cut(a, b, 0.3); for (let i = 0; i + 1 < c.length; i++) wall(c[i], c[i + 1], 0, 0) }
  for (const [c, span, crown] of ARCHES.filter(([c]) => c > s0 && c < s1)) {
    const r = span / 2, spring = nav(crown) - r
    plain(from, c - r)
    const arc = Array.from({ length: seg + 1 }, (_, i) => { const a = Math.PI - (Math.PI * i) / seg; return [c + r * Math.cos(a), spring + r * Math.sin(a)] })
    for (let i = 0; i < seg; i++) {
      const [[a, za], [b, zb]] = [arc[i], arc[i + 1]], along = v.along(c)
      wall(a, b, za, zb)
      const m = (a + b) / 2 - c
      poly(k.stone, [v.at(a, -HALF, za), v.at(a, HALF, za), v.at(b, HALF, zb), v.at(b, -HALF, zb)], [-along[0] * m, -along[1] * m, spring - (za + zb) / 2])
      // The arch's ring, a shallow band round it.
      if (k.detail) for (const e of [-1, 1]) {
        const R = r + 0.9, o = [i, i + 1].map((q) => { const w = Math.PI - (Math.PI * q) / seg; return [c + R * Math.cos(w), spring + R * Math.sin(w)] })
        poly(k.stone, [v.at(a, e * (HALF + 0.12), za), v.at(b, e * (HALF + 0.12), zb), v.at(o[1][0], e * (HALF + 0.12), o[1][1]), v.at(o[0][0], e * (HALF + 0.12), o[0][1])], v.across(c).map((q) => q * e) as V3)
      }
    }
    for (const d of [-1, 1]) poly(k.stone, [v.at(c + d * r, -HALF, 0), v.at(c + d * r, HALF, 0), v.at(c + d * r, HALF, spring), v.at(c + d * r, -HALF, spring)], v.along(c).map((q) => -q * d) as V3)
    from = c + r
  }
  plain(from, s1)
  for (const [s, d] of [[s0, -1], [s1, 1]]) poly(k.stone, [v.at(s, -HALF, 0), v.at(s, HALF, 0), v.at(s, HALF, top(s)), v.at(s, -HALF, top(s))], v.along(s).map((q) => q * d) as V3)
  // The coping, proud of the walls, with the track bed on it.
  deckRun(k, v, s0, s1, { left: () => -HALF - 0.25, right: () => HALF + 0.25, depth: 0.95, raise: 0.25, side: k.stone, ends: [true, true], walks: [false, false] })
  if (k.detail) for (const e of [-1, 1]) for (let s = s0 + 1; s < s1; s += 4.5) {
    beam(k.steel, v.at(s, e * HALF, v.deck(s)), v.at(s, e * HALF, v.deck(s) + 1.2), 0.14, 0.14, v.along(s))
    if (s + 4.5 < s1) for (const z of [0.65, 1.2]) beam(k.steel, v.at(s, e * HALF, v.deck(s) + z), v.at(s + 4.5, e * HALF, v.deck(s + 4.5) + z), 0.12, 0.12, [0, 0, 1])
  }
}

/** A deck truss span: Warren webs under the plate girders, their bottom chords 7.4 m under the tracks. */
function truss(k: Kit, a: number, b: number) {
  const planes = k.detail ? [-8.2, -2.8, 2.8, 8.2] : [-8.2, 8.2], n = 8
  const up = (s: number) => v.deck(s) - 1.9, dn = (s: number) => v.deck(s) - 7.1
  for (const t of planes) {
    const s = (i: number) => a + 0.8 + ((b - a - 1.6) * i) / n, w = k.detail ? 0.6 : 0.95
    for (let i = 0; i < n; i++) member(k.steel, v.at(s(i), t, i % 2 ? dn(s(i)) : up(s(i))), v.at(s(i + 1), t, i % 2 ? up(s(i + 1)) : dn(s(i + 1))), w, v.across(a), k.detail)
    const c = (q: number, h: number) => [[-0.4, -0.4], [0.4, -0.4], [0.4, 0.4], [-0.4, 0.4]].map(([x, z]) => v.at(q, t + x, h + z))
    // The chords, and the posts at the span's ends.
    for (const q of [a + 0.8, b - 0.8]) member(k.steel, v.at(q, t, up(q)), v.at(q, t, dn(q)), w, v.across(a), k.detail)
    for (const [A, B] of [[c(a + 0.4, dn(a)), c(b - 0.4, dn(b))], [c(a + 0.4, up(a) - 0.4), c(b - 0.4, up(b) - 0.4)]]) for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, m = v.across(a), h: V3 = i === 0 ? [0, 0, -1] : i === 2 ? [0, 0, 1] : i === 1 ? m : [-m[0], -m[1], 0]; poly(k.steel, [A[i], A[j], B[j], B[i]], h) }
  }
  if (k.detail) for (let i = 1; i < n; i += 2) { const q = a + 0.8 + ((b - a - 1.6) * i) / n; beam(k.steel, v.at(q, -8.2, dn(q)), v.at(q, 8.2, dn(q)), 0.5, 0.5, [0, 0, 1]) }
}

/** What stands under the joint of two truss spans: concrete at the parkway, a steel bent elsewhere. */
function support(k: Kit, s: number, concrete: boolean) {
  const z = v.deck(s) - 7.5
  if (concrete) { slab(k.stone, v, s, -9, 9, 1.3, 0, z, false); return }
  for (const t of k.detail ? [-8.2, -2.8, 2.8, 8.2] : [-8.2, 8.2]) slab(k.steel, v, s, t - 0.55, t + 0.55, 0.55, 0, z + 5.6, false)
  slab(k.steel, v, s, -8.7, 8.7, 0.5, z - 0.7, z + 0.2)
}

if (import.meta.main) for (const detail of [false, true]) {
  const k = newKit(detail)
  for (const [a, b] of SOLID) solid(k, a, b)
  for (const run of TRUSSES) {
    deckRun(k, v, run[0], run[run.length - 1], { depth: 2 })
    for (let i = 0; i + 1 < run.length; i++) truss(k, run[i], run[i + 1])
    for (const s of run.slice(1, -1)) support(k, s, run[0] === 75)
  }
  deckRun(k, v, 1029, TOWER, {})
  for (const s of PIERS) pier(k, v, s, {})
  if (detail) for (const s of PORTALS) portal(k, v, s)
  await save('nyc-hell-gate-bridge-queens-viaduct', 'Hell Gate Bridge, Queens viaduct', kitParts(k), detail, {
    frame: 'Y up, -Z north, +X east, metres; origin on the viaduct\'s centre line', bearing: 314.6, elevation: 0,
  })
}
