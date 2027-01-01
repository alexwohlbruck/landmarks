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
 * Frame: the bridge model's, turned to the same bearing, 314.79°, with the
 * origin on the centre line at station 994. Stations are metres along the
 * crossing from its Queens end.
 *
 * Placement, corrected 31 December 2026. The survey is cast in the map's own mercator
 * plane (as src/roadways.ts, planFrame), which the first version got up to 5.4 m wrong at
 * the ends of the long models by taking 110,574 m to a degree of latitude. The lidar is in
 * NAD83(2011), which lies 0.4 m east and 1.0 m south of the WGS84 the map and OSM use here;
 * the anchors carry that shift (OSM's deck outline fits the lidar with 0.9 and 1.4 m).
 *
 * What passes under it, checked against every OSM way (31 December 2026):
 * - the street arches follow their streets, 11 to 24 degrees off square to the track. Each
 *   opening is fitted in the west and the east wall apart, from where the lidar's returns off
 *   the wall stop; the two differ by 3 to 9 m, and the sidewalks run through the middle. The
 *   first version had them square, so the sidewalks cut their corners;
 * - the walls end on the skew at 43rd Street and 23rd Avenue, as the lidar has them;
 * - at the parkway one truss span clears both carriageways, and its concrete piers stand
 *   beside the road in line with it ("... from the overpass for 43rd Street ...");
 * - the bents at Steinway and 35th Streets are two columns each. The bent at 697.5 stands
 *   clear of 23rd Avenue, where the lidar has returns off it.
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
 * trusses' panels, the bents. Estimated, within 2 m or so: the stations
 * of the supports between the truss spans at the parkway and Steinway Street (126,
 * 169, 208, 308); the crowns of the arches at 38th and 37th Streets, taken from
 * 36th Street's.
 * The concrete is drawn paler and cleaner than its stained surface.
 */
import { Part, type V3 } from './mesh'
import { beam } from './nyc-manhattan-bridge'
import { deckRun, kitParts, member, newKit, pier, poly, portal, save, skewed, slab, Viaduct, type Kit, type LinePoint } from './nyc-hell-gate-bridge'

// The centre line in the Hell Gate Bridge's frame: station, x, y, the track bed's height (m NAVD88).
const LINE: LinePoint[] = [
  [70, -301.72, -1967.68, 31.39], [90.1, -294.88, -1948.69, 31.49], [110.2, -288.03, -1929.69, 31.62], [130.2, -281.15, -1910.71, 31.77], [150.3, -274.25, -1891.74, 31.91],
  [170.4, -267.36, -1872.75, 32.06], [190.5, -260.44, -1853.78, 32.21], [210.6, -253.5, -1834.82, 32.36], [230.7, -246.55, -1815.86, 32.5], [250.7, -239.61, -1796.91, 32.62],
  [270.8, -232.72, -1777.92, 32.77], [290.9, -225.85, -1758.93, 32.94], [311, -218.99, -1739.95, 33.08], [331.1, -212.09, -1720.97, 33.22], [351.2, -205.15, -1702.01, 33.35],
  [371.2, -198.19, -1683.05, 33.47], [391.3, -191.25, -1664.09, 33.62], [411.4, -184.34, -1645.11, 33.78], [431.5, -177.45, -1626.14, 33.94], [451.6, -170.57, -1607.16, 34.1],
  [471.6, -163.68, -1588.16, 34.25], [491.7, -156.81, -1569.18, 34.4], [511.8, -149.94, -1550.19, 34.54], [531.9, -143.08, -1531.2, 34.68], [552, -136.26, -1512.2, 34.83],
  [572.1, -129.53, -1493.16, 34.99], [592.1, -122.96, -1474.07, 35.13], [612.2, -116.62, -1454.91, 35.26], [632.3, -110.49, -1435.68, 35.38], [652.4, -104.55, -1416.4, 35.52],
  [672.5, -98.72, -1397.07, 35.66], [692.6, -92.98, -1377.73, 35.81], [712.6, -87.32, -1358.36, 35.96], [732.7, -81.79, -1338.95, 36.12], [752.8, -76.42, -1319.5, 36.26],
  [772.9, -71.24, -1299.99, 36.36], [793, -66.27, -1280.43, 36.46], [813, -61.49, -1260.83, 36.58], [833.1, -56.92, -1241.18, 36.71], [853.2, -52.55, -1221.48, 36.86],
  [873.3, -48.34, -1201.76, 37.03], [893.4, -44.33, -1181.99, 37.18], [913.5, -40.49, -1162.19, 37.3], [933.5, -36.81, -1142.37, 37.42], [953.6, -33.31, -1122.5, 37.55],
  [973.7, -29.98, -1102.62, 37.7], [993.8, -26.84, -1082.7, 37.88], [1013.9, -23.9, -1062.77, 38.05], [1034, -21.16, -1042.8, 38.21], [1054, -18.58, -1022.8, 38.36],
  [1074.1, -16.17, -1002.8, 38.5], [1094.2, -13.88, -982.78, 38.64], [1114.3, -11.74, -962.74, 38.8], [1134.4, -9.74, -942.69, 38.96], [1154.5, -7.92, -922.61, 39.11],
  [1174.5, -6.26, -902.53, 39.24], [1194.6, -4.8, -882.43, 39.38], [1214.7, -3.5, -862.33, 39.53], [1234.8, -2.39, -842.2, 39.68], [1254.9, -1.45, -822.08, 39.82],
  [1274.9, -0.67, -801.96, 39.96], [1295, -0.07, -781.83, 40.11], [1315.1, 0.37, -761.7, 40.25], [1335.2, 0.66, -741.55, 40.39], [1355.3, 0.83, -721.41, 40.52],
  [1375.4, 0.89, -701.28, 40.66], [1395.4, 0.9, -681.13, 40.79], [1415.5, 0.86, -660.99, 40.94], [1435.6, 0.8, -640.83, 41.08], [1455.7, 0.74, -620.67, 41.22],
  [1475.8, 0.68, -600.53, 41.37], [1495.9, 0.62, -580.38, 41.51], [1515.9, 0.58, -560.23, 41.65], [1536, 0.53, -540.07, 41.78], [1556.1, 0.47, -519.92, 41.92],
  [1576.2, 0.38, -499.78, 42.06], [1596.3, 0.3, -479.63, 42.2], [1616.3, 0.22, -459.47, 42.34], [1636.4, 0.18, -439.32, 42.48], [1656.5, 0.16, -419.18, 42.63],
  [1676.6, 0.16, -399.03, 42.77], [1696.7, 0.15, -378.88, 42.91], [1716.8, 0.14, -358.72, 43.05], [1736.8, 0.11, -338.57, 43.19], [1756.9, 0.09, -318.42, 43.34],
  [1777, 0.07, -298.28, 43.48], [1797.1, 0.05, -278.11, 43.63], [1817.2, 0.02, -257.96, 43.77], [1837.3, 0.02, -237.82, 43.91], [1857.3, 0.07, -217.67, 44.05],
  [1877.4, 0.2, -197.51, 44.2], [1897.5, 0.39, -177.36, 44.35],
]
/** The anchor, on the centre line, in that frame. */
const ANCHOR: [number, number] = [-26.84, -1082.7]
/** NAVD88 height of y = 0: where the map stands the model, 0.3 m under the lowest ground beneath it. */
const D0 = 10.37
const v = new Viaduct(LINE, ANCHOR, D0, () => 0)

const END = 70, TOWER = 1897.5
/** The concrete stretches: where each wall starts and ends, left (west) and right. */
const SOLID: [[number, number], [number, number]][] = [[[END, END], [71.2, 75.4]], [[251, 251], [272, 272]], [[342, 342], [616, 616]], [[743.5, 736], [1029, 1029]]]
/** The street arches through them, whose barrels follow the streets on the skew: middle in the left wall and in the right, span, crown (m NAVD88). */
const ARCHES: [number, number, number, number][] = [[410, 417.9, 22.8, 29], [496, 504.6, 22, 29.6], [584, 591.4, 22.6, 30.8], [757.5, 763.1, 23, 30], [887, 891.4, 31.5, 33.6], [1003.9, 1007.5, 17.7, 34.2]]
/** The deck trusses between them, pier to pier: station on the centre line, and skew, metres along for each metre across. */
const TRUSSES: [number, number][][] = [[[73.3, 0.22], [126, -0.56], [169, -0.56], [208, -0.76], [251, 0]], [[272, 0], [308, 0], [342, 0]], [[616, 0], [656, 0], [697.5, 0], [739.7, -0.39]]]
const PIERS = [1050.5, 1072, 1099, 1126, 1152, 1178.5, 1205, 1231.5, 1258, 1285, 1312, 1338.5, 1364.5, 1390.5, 1417, 1443, 1469, 1496.5, 1525, 1550.5, 1577.5,
  1617.5, 1642, 1666.5, 1691.5, 1715, 1742, 1769, 1796, 1821.5, 1848, 1874.5]
const PORTALS = [115, 170, 252, 343, 430, 514, 608, 696, 775, 859, 943, 1027, 1099, 1178, 1258, 1338, 1417, 1495, 1577, 1666, 1741, 1821, 1874]

const HALF = 9.5
const nav = (z: number) => z - D0

/** A concrete stretch: a wall either side, open where the streets pass through under round arches. */
function solid(k: Kit, starts: [number, number], ends: [number, number]) {
  const seg = k.detail ? 16 : 8, top = (s: number) => v.deck(s) - 0.9, s0 = Math.min(...starts), s1 = Math.max(...ends)
  const wall = (e: number, a: number, b: number, za: number, zb: number) =>
    poly(k.stone, [v.at(a, e * HALF, za), v.at(b, e * HALF, zb), v.at(b, e * HALF, top(b)), v.at(a, e * HALF, top(a))], v.across((a + b) / 2).map((q) => q * e) as V3)
  const plain = (e: number, a: number, b: number) => { const c = v.cut(a, b, 0.3); for (let i = 0; i + 1 < c.length; i++) wall(e, c[i], c[i + 1], 0, 0) }
  const from = [...starts]
  for (const [cl, cr, span, crown] of ARCHES.filter(([c]) => c > s0 && c < s1)) {
    const r = span / 2, spring = nav(crown) - r, mid = [cl, cr]
    const arc = Array.from({ length: seg + 1 }, (_, i) => { const a = Math.PI - (Math.PI * i) / seg; return [r * Math.cos(a), spring + r * Math.sin(a)] })
    for (const [j, e] of [[0, -1], [1, 1]]) {
      plain(e, from[j], mid[j] - r)
      from[j] = mid[j] + r
      for (let i = 0; i < seg; i++) {
        wall(e, mid[j] + arc[i][0], mid[j] + arc[i + 1][0], arc[i][1], arc[i + 1][1])
        // The arch's ring, a shallow band round it.
        if (!k.detail) continue
        const R = r + 0.9, t = e * (HALF + 0.12), o = [i, i + 1].map((q) => { const w = Math.PI - (Math.PI * q) / seg; return v.at(mid[j] + R * Math.cos(w), t, spring + R * Math.sin(w)) })
        poly(k.stone, [v.at(mid[j] + arc[i][0], t, arc[i][1]), v.at(mid[j] + arc[i + 1][0], t, arc[i + 1][1]), o[1], o[0]], v.across(cl).map((q) => q * e) as V3)
      }
    }
    // The barrel, from the opening in one wall to the opening in the other.
    const along = v.along(cl), through = (d: number, z: number, d2: number, z2: number, hint: V3) =>
      poly(k.stone, [v.at(cl + d, -HALF, z), v.at(cr + d, HALF, z), v.at(cr + d2, HALF, z2), v.at(cl + d2, -HALF, z2)], hint)
    for (let i = 0; i < seg; i++) { const m = (arc[i][0] + arc[i + 1][0]) / 2; through(arc[i][0], arc[i][1], arc[i + 1][0], arc[i + 1][1], [-along[0] * m, -along[1] * m, spring - (arc[i][1] + arc[i + 1][1]) / 2]) }
    for (const d of [-1, 1]) through(d * r, 0, d * r, spring, along.map((q) => -q * d) as V3)
  }
  for (const [j, e] of [[0, -1], [1, 1]]) plain(e, from[j], ends[j])
  for (const [[a, b], d] of [[starts, -1], [ends, 1]] as [[number, number], number][]) poly(k.stone, [v.at(a, -HALF, 0), v.at(b, HALF, 0), v.at(b, HALF, top(b)), v.at(a, -HALF, top(a))], v.along(a).map((q) => q * d) as V3)
  // The coping, proud of the walls, with the track bed on it.
  deckRun(k, v, s0, s1, { left: () => -HALF - 0.25, right: () => HALF + 0.25, depth: 0.95, raise: 0.25, side: k.stone, ends: [true, true], walks: [false, false] })
  if (k.detail) for (const e of [-1, 1]) for (let s = s0 + 1; s < s1; s += 4.5) {
    beam(k.steel, v.at(s, e * HALF, v.deck(s)), v.at(s, e * HALF, v.deck(s) + 1.2), 0.14, 0.14, v.along(s))
    if (s + 4.5 < s1) for (const z of [0.65, 1.2]) beam(k.steel, v.at(s, e * HALF, v.deck(s) + z), v.at(s + 4.5, e * HALF, v.deck(s + 4.5) + z), 0.12, 0.12, [0, 0, 1])
  }
}

/** A deck truss span: Warren webs under the plate girders, their bottom chords 7.4 m under the tracks. Each plane runs from support to support, on the skew where they are. */
function truss(k: Kit, [s0, k0]: [number, number], [s1, k1]: [number, number]) {
  const planes = k.detail ? [-8.2, -2.8, 2.8, 8.2] : [-8.2, 8.2], n = 8
  const up = (s: number) => v.deck(s) - 1.9, dn = (s: number) => v.deck(s) - 7.1
  const node = (t: number, i: number) => { const a = s0 + k0 * t, b = s1 + k1 * t; return a + 0.8 + ((b - a - 1.6) * i) / n }
  for (const t of planes) {
    const s = (i: number) => node(t, i), w = k.detail ? 0.6 : 0.95, a = s(0), b = s(n)
    for (let i = 0; i < n; i++) member(k.steel, v.at(s(i), t, i % 2 ? dn(s(i)) : up(s(i))), v.at(s(i + 1), t, i % 2 ? up(s(i + 1)) : dn(s(i + 1))), w, v.across(a), k.detail)
    const c = (q: number, h: number) => [[-0.4, -0.4], [0.4, -0.4], [0.4, 0.4], [-0.4, 0.4]].map(([x, z]) => v.at(q, t + x, h + z))
    // The chords, and the posts at the span's ends.
    for (const q of [a, b]) member(k.steel, v.at(q, t, up(q)), v.at(q, t, dn(q)), w, v.across(a), k.detail)
    for (const [A, B] of [[c(a - 0.4, dn(a)), c(b + 0.4, dn(b))], [c(a - 0.4, up(a) - 0.4), c(b + 0.4, up(b) - 0.4)]]) for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, m = v.across(a), h: V3 = i === 0 ? [0, 0, -1] : i === 2 ? [0, 0, 1] : i === 1 ? m : [-m[0], -m[1], 0]; poly(k.steel, [A[i], A[j], B[j], B[i]], h) }
  }
  if (k.detail) for (let i = 1; i < n; i += 2) { const [a, b] = [node(-8.2, i), node(8.2, i)]; beam(k.steel, v.at(a, -8.2, dn(a)), v.at(b, 8.2, dn(b)), 0.5, 0.5, [0, 0, 1]) }
}

/** What stands under the joint of two truss spans: a concrete pier in line with the road at the parkway, a steel bent elsewhere. */
function support(k: Kit, [s, skew]: [number, number], concrete: boolean) {
  const z = v.deck(s) - 7.5
  if (concrete) { skewed(k.stone, v, s, skew, -9, 9, 1.3, 0, z, false); return }
  // The left-hand column stands in from the edge, clear of 23rd Avenue, as the lidar has it at 697.5.
  const edge = s > 690 ? -7 : -8.2
  for (const t of [edge, 8.2]) slab(k.steel, v, s, t - 0.55, t + 0.55, 0.55, 0, z + 5.6, false)
  slab(k.steel, v, s, -8.7, 8.7, 0.5, z - 0.7, z + 0.2)
}

if (import.meta.main) for (const detail of [false, true]) {
  const k = newKit(detail)
  for (const [a, b] of SOLID) solid(k, a, b)
  for (const run of TRUSSES) {
    const [a, b] = [run[0], run[run.length - 1]]
    deckRun(k, v, a[0] + 9.5 * Math.abs(a[1]), b[0] - 9.5 * Math.abs(b[1]), { depth: 2 })
    for (let i = 0; i + 1 < run.length; i++) truss(k, run[i], run[i + 1])
    for (const s of run.slice(1, -1)) support(k, s, a[0] < 80)
  }
  deckRun(k, v, 1029, TOWER, {})
  for (const s of PIERS) pier(k, v, s, {})
  if (detail) for (const s of PORTALS) portal(k, v, s)
  await save('nyc-hell-gate-bridge-queens-viaduct', 'Hell Gate Bridge, Queens viaduct', kitParts(k), detail, {
    frame: 'Y up, -Z north, +X east, metres; origin on the viaduct\'s centre line', bearing: 314.79, elevation: 0,
  })
}
