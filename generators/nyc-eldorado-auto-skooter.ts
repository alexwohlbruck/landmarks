/**
 * Eldorado Auto Skooter, bumper cars and arcade, 1216 Surf Avenue, Coney
 * Island: procedural, CC0-1.0, no textures.
 *   bun generators/nyc-eldorado-auto-skooter.ts   (writes the low and the detail model)
 *
 * Map frame: x east, y north, z up, metres; bearing 0. Anchor: area centroid
 * of OSM way/405892190. The hall runs through the block from Surf Avenue
 * (north) to the Bowery (south); the Fitlin and Buxbaum families opened the
 * arcade in 1971 and the bumper cars in 1973.
 *
 * MEASURED
 * - Outline: OSM way/405892190.
 * - Heights: USGS lidar NY_NewYorkCity (flown 2014), ground 1.9 m: the
 *   marquee's top 6.1 m and about 1 m deep, the roof 4.5 m rising to 4.9 m,
 *   four plant boxes of 6.4 to 7.0 m, the Bowery parapet 5.45 m and its light
 *   trough 4.4 m. A shape 3.2 m wide with an arched top at 8.2 m stands on the
 *   Bowery front, which is the pole sign of the 2006 and 2007 photos.
 *   The earlier model had the marquee at 7.45 m and the back hall at 6.6 m.
 * - Signs, traced from photos, rectified: Steve Powers' painted boards (2005
 *   and 2010 photos), Peter Paid's black donkey panel (2008), the pole sign's
 *   bulb letters (2007), its beacons (2006).
 * ESTIMATED: where the three painted boards stand along the front (their
 *   order and spacing are from the 2010 photo, whose ends are cut); the west
 *   pier, drawn plain; the donkey panels' height; wall colours; that the marquee's bulbs
 *   are lit at night (written, not in an open photo).
 * LEFT OUT: the big bulb letters in the middle of the marquee. Sources say it
 *   reads "Eldorado Auto Skooter", but no openly licensed photo shows it, so
 *   its field is blank. Also the painted letters on the Bowery wall, of which
 *   the 2006 photo shows only fragments, and price and rule boards.
 * TODAY: the ride was open in summer 2026; the newest open photo of its signs
 *   is from 2010 and the newest lidar from 2014.
 *
 * LETTERING: these are the building's own signs, drawn although STYLE.md
 * letters only famous signs (sign rework of December 2026).
 *
 * NIGHT (2010 photo): fluorescent tubes light the painted boards from above,
 * under clusters of warm bulbs in the marquee's soffit.
 *
 * PHOTOS
 *   "pumps and a bump" (Flickr 34795758), Jeffrey (brainware3000), CC BY 2.0 (2005)
 *   "At Coney Island" (Flickr 4847523015), Richard (rxb), CC BY-SA 2.0 (2010)
 *   "Bump Your Ass Off", Dane Unknoen, CC BY-SA 3.0 (2008)
 *   "2008-05-17 Coney Island, Long Island 008 Coney Island, Surf Avenue",
 *     Allie_Caulfield, CC BY 2.0: the east pier and the twin donkey panel
 *   "Eldorado Arcade" (Flickr 533506912), Benjamin Ragheb, CC BY-SA 2.0 (2007)
 *   "eldorado" (Flickr 113939462), Graeme Maclean, CC BY 2.0 (2006)
 */
import { Pen, strokes, type Pt } from './lettering'
import { Part, type V3, cross, sub, writeGlb } from './mesh'
import { arc, outlines, type Glyph } from './outline-letters'
import { FLOODLIGHT, finish } from './palette'

type XY = [number, number]
type Place = (u: number, v: number, w: number) => V3

/** Outlines traced from the photos, millimetres from the sign's lower left: outline, then holes. */
const T: Record<string, number[][][]> = {
  bumpBlue: [
    [[253,868,220,863,182,845,155,815,142,765,150,693,230,417,357,442,472,483,522,525,538,557,543,588,532,667,497,717,455,735,400,733,368,803,338,835,295,860]],
    [[832,892,697,862,738,675,730,658,718,665,672,862,518,828,572,608,597,568,640,535,693,518,757,518,812,537,852,577,873,627,875,660]],
    [[1183,898,1147,912,1107,907,1077,890,1050,860,1003,893,957,897,923,885,897,862,880,825,878,775,918,573,1012,590,997,722,1007,730,1023,718,1042,595,1122,603,1108,732,1117,748,1128,747,1137,733,1157,608,1245,625,1222,838,1205,877]],
    [[1452,903,1408,918,1345,915,1303,900,1275,875,1257,827,1257,780,1277,630,1402,643,1402,697,1453,717,1485,750,1498,782,1495,828,1480,873]],
    [[1712,910,1700,883,1685,788,1688,753,1718,703,1702,627,1802,600,1825,673,1875,695,1902,725,1925,782,1943,857,1842,880,1808,753,1795,743,1788,757,1822,883,1777,900]],
    [[2080,892,2018,872,1972,833,1948,788,1942,725,1955,668,1988,623,2047,592,2108,585,2167,603,2213,642,2243,702,2248,780,2230,832,2195,868,2147,888], [2085,818,2085,785,2140,768,2142,752,2115,675,2060,683,2047,672,2023,758]],
    [[2332,903,2278,723,2273,645,2290,603,2323,568,2382,548,2425,550,2485,575,2520,617,2543,668,2590,833,2475,870,2410,658,2397,647,2392,668,2457,872]],
    [[2687,872,2640,845,2613,807,2542,513,2667,478,2698,572,2720,575,2730,565,2745,448,2878,398,2882,408,2837,595,2878,635,2895,670,2902,702,2895,782,2865,828,2817,863,2750,878]],
  ],
  bumpRed: [
    [[685,467,655,477,583,472,535,448,510,417,500,365,502,320,530,140,633,162,622,260,633,270,647,267,653,255,672,167,770,183,740,395,723,435], [612,388,627,387,638,368,643,325,627,312,612,320,603,378]],
    [[1022,530,858,502,837,488,815,458,815,395,882,293,877,283,832,275,843,172,850,167,1008,182,1037,193,1067,232,1073,277,1065,307,1043,345,980,410,983,417,1042,427,1030,513]],
    [[1370,595,1193,572,1158,552,1135,518,1128,473,1137,433,1157,390,1228,280,1220,272,1147,258,1167,127,1275,133,1347,152,1385,172,1413,212,1422,237,1413,320,1385,368,1322,447,1325,453,1383,460,1390,467]],
    [[1870,572,1798,542,1752,490,1720,387,1725,295,1768,213,1815,170,1898,138,1990,143,2060,180,2110,247,2130,312,2130,377,2122,418,2088,495,2027,547,1947,573], [1962,453,2010,318,1912,237,1917,278,1858,297,1842,310,1872,423,1883,427,1940,410]],
    [[2277,502,2235,480,2212,447,2180,327,2148,153,2180,138,2317,112,2353,222,2428,210,2452,313,2370,342,2383,352,2455,335,2487,453,2330,500]],
    [[2622,425,2565,415,2537,392,2525,370,2470,137,2475,128,2608,95,2632,175,2687,165,2698,170,2717,255,2657,272,2653,283,2662,290,2710,278,2725,282,2750,387]],
  ],
  bumpStar: [
    [[1468,647,1447,613,1413,608,1430,577,1417,537,1458,543,1492,513,1495,560,1527,597,1487,605]],
    [[1578,517,1510,460,1458,482,1465,415,1417,362,1507,338,1570,247,1583,348,1652,388,1575,432]],
    [[1573,738,1567,668,1520,648,1563,613,1560,553,1618,588,1695,568,1648,640,1677,690,1617,683]],
  ],
  donkey: [
    [[75,865,43,855,37,830,100,422,117,417,160,448,145,518,152,532,200,547,237,487,275,505,282,520,105,858], [105,733,152,648,132,630,117,640]],
    [[68,1360,37,1283,37,1200,225,1042,243,1042,273,1117,257,1183,210,1242,163,1257,152,1303,113,1357,95,1365], [177,1182,187,1182,207,1155,200,1127,167,1155], [98,1262,120,1237,112,1207,87,1230]],
    [[247,1613,195,1575,185,1557,288,1353,290,1307,277,1303,253,1325,147,1497,122,1488,93,1428,242,1228,280,1198,315,1195,348,1218,363,1247,368,1335,265,1602]],
    [[265,950,225,933,202,907,193,838,208,775,230,732,303,673,300,640,258,628,257,617,285,540,320,530,343,545,362,577,372,612,370,668,340,760,318,783,277,800,265,815,268,842,308,858,285,942]],
    [[540,1700,438,1700,450,1508,392,1687,332,1670,283,1635,355,1428,413,1295,447,1305,450,1320,402,1485,470,1317,487,1317,512,1332,500,1508,530,1332,558,1325,570,1333]],
    [[398,1033,365,1017,335,982,325,905,357,808,422,760,420,730,400,715,375,713,397,622,422,615,445,625,472,660,488,738,465,842,443,868,407,882,393,897,397,925,435,947,417,1027]],
    [[540,520,507,495,477,447,467,408,468,340,485,282,558,125,578,27,590,15,610,13,623,28,648,193,608,252,578,332,572,422,590,483]],
    [[617,1160,573,1132,545,1083,532,1013,533,938,550,863,580,797,625,758,660,755,700,785,725,837,735,893,733,977,717,1065,690,1123,657,1153], [622,1050,648,1032,668,972,667,890,648,863,622,878,600,937,598,1013,605,1035]],
    [[702,745,685,712,670,723,657,695,558,587,555,537,585,497,603,497,615,508,638,573,695,605,730,642,738,693,732,702,713,700,713,727]],
    [[565,1700,585,1332,608,1322,625,1335,623,1435,663,1440,683,1477,695,1537,695,1605,685,1650,665,1678,612,1700], [627,1595,647,1578,647,1538,637,1525,622,1533]],
    [[975,633,945,633,917,652,902,647,908,613,932,592,910,582,883,503,930,412,938,332,930,338,913,427,885,477,832,530,767,557,718,560,662,542,632,518,590,452,585,368,600,297,623,248,702,137,732,32,748,17,830,23,835,88,895,238,900,318,910,298,905,232,917,227,905,160,930,92,942,93,947,277,983,435,928,450,907,483,907,512,917,512,913,492,927,465,987,452,1017,395,1032,395,1015,412,1008,438,1045,403,1063,405,1073,418,1072,440,1055,433,1037,457,1052,470,1067,455,1068,472,1047,492,1032,523,1013,610,993,612], [967,548,992,555,1002,538,982,528], [917,640,940,622,940,608,915,625]],
    [[740,1627,718,1398,708,1390,675,1405,668,1395,773,1220,793,1213,992,1268,995,1280,952,1295,945,1307,1010,1487,873,1580,773,1625], [750,1543,767,1540,765,1488,803,1545,815,1542,817,1522,833,1527,848,1513,855,1463,878,1497,892,1488,847,1342,913,1482,927,1472,922,1453,945,1452,960,1437,960,1397,937,1350,907,1320,908,1277,900,1262,888,1265,887,1308,865,1277,867,1310,833,1297,823,1338,803,1317,790,1322,780,1358,787,1437,768,1422,752,1340,740,1340]],
    [[848,1190,782,1192,725,1178,762,828,773,783,823,788,813,928,865,938,860,1030,808,1038,800,1065,808,1083,868,1087,863,1182]],
    [[832,1460,812,1447,795,1382,797,1353,822,1403]],
    [[902,607,888,597,870,512,905,593]],
    [[885,1185,877,1180,900,782,945,768,958,775,953,912,1000,912,1007,942,1005,1003,952,1022,947,1062,962,1067,1008,1057,1017,1063,1017,1153,982,1168]],
  ],
  arcade: [
    [[227,347,252,295,274,286,278,274,244,245,249,214,204,198,201,130,140,64,134,32,170,26,205,37,259,25,284,32,291,42,288,86,264,108,267,124,280,132,380,122,395,113,392,96,361,81,362,41,372,32,406,23,455,36,501,25,552,31,552,82,518,102,502,124,514,188,478,197,459,216,455,265,507,296,508,318,499,334,487,337,459,323,439,332,420,357,345,354,311,373], [338,243,352,236,366,210,367,196,358,188,324,190,313,200]],
    [[617,334,623,273,656,236,654,203,630,186,628,172,660,124,656,111,612,74,621,30,652,24,700,33,807,28,807,84,762,103,758,116,768,126,812,112,886,50,943,22,998,20,1040,46,1051,68,1045,86,1028,90,1008,113,972,88,961,88,954,122,917,158,946,199,959,252,952,267,922,276,913,306,898,310,868,296,854,316,829,317,814,299,796,296,766,310,766,329,758,337,680,326,631,349], [822,263,852,231,855,216,836,192,807,188,773,204,762,230,784,250]],
    [[1220,342,1208,336,1225,314,1220,290,1197,283,1164,298,1128,281,1100,259,1036,158,1076,127,1108,82,1153,43,1227,22,1273,24,1331,47,1353,64,1356,78,1342,101,1320,117,1280,98,1227,103,1208,125,1220,164,1196,198,1200,223,1234,251,1268,251,1286,233,1284,196,1314,175,1356,200,1362,236,1350,269,1326,285,1304,315,1282,310,1251,337]],
    [[1390,60,1395,41,1418,31,1476,40,1499,28,1548,28,1560,41,1558,82,1538,102,1535,116,1580,128,1633,126,1654,108,1626,70,1630,49,1645,35,1699,31,1716,37,1802,26,1818,37,1811,73,1781,90,1758,124,1769,175,1725,195,1692,232,1709,289,1708,316,1697,329,1661,309,1617,325,1592,309,1580,313,1568,333,1548,333,1519,296,1534,260,1530,237,1501,197,1452,170,1464,111,1434,95,1420,78,1397,74], [1596,228,1607,227,1617,209,1607,189,1580,198]],
    [[1858,321,1858,276,1921,220,1914,200,1878,168,1907,149,1913,127,1908,97,1875,70,1881,40,1892,30,1936,26,1971,39,2072,25,2148,42,2185,65,2235,131,2268,155,2263,176,2215,235,2194,276,2175,289,2143,285,2136,307,2124,315,2061,319,2048,327,1943,321,1924,310,1868,328], [2056,265,2082,259,2117,220,2114,196,2090,175,2109,143,2111,116,2100,100,2042,94,2012,127,2036,161,2017,205,2015,230,2033,254]],
    [[2312,350,2295,302,2324,276,2366,272,2382,244,2374,202,2340,180,2371,133,2372,111,2327,77,2324,41,2356,29,2385,29,2414,41,2448,29,2620,28,2634,36,2642,52,2643,102,2633,124,2580,119,2553,96,2507,89,2476,108,2472,134,2480,157,2536,164,2545,172,2532,212,2511,228,2473,239,2471,261,2482,286,2504,304,2535,310,2545,304,2556,271,2583,258,2599,260,2622,280,2634,304,2620,356,2535,358,2517,373,2500,368,2481,379,2481,346,2469,343,2458,356,2446,335,2426,325,2348,340,2326,353]],
  ],
}
/** The script's centre-lines, millimetres. */
const SCRIPT: number[][] = [
  [560,427,512,501,400,517,304,453,288,357,357,304,432,301],
  [400,304,253,280,149,187,165,91,288,59,448,125,619,320,768,501,864,491,853,400,731,277,597,187,576,107,645,69,773,123],
  [992,267,896,283,816,203,827,96,912,85,1008,192],
  [1173,464,1035,224,992,117,1056,77,1152,128],
  [1285,288,1200,267,1152,165,1189,80,1285,85,1349,187,1328,277,1285,288],
  [1328,267,1413,256,1488,315,1616,309,1547,192,1520,101,1589,69,1712,123],
  [1925,267,1819,283,1733,203,1749,96,1845,91,1941,192],
  [1979,304,1920,165,1941,77,2032,117],
  [2272,256,2176,267,2096,176,2123,83,2208,85,2304,192],
  [2496,464,2352,208,2309,112,2373,77,2459,128],
  [2603,288,2517,256,2469,155,2523,72,2619,91,2688,187,2667,272,2603,288],
]

/** Drops points closer than eps to the line between their neighbours (Douglas–Peucker). */
function simplify(r: Pt[], eps: number): Pt[] {
  const cut = (p: Pt[]): Pt[] => {
    const [a, b] = [p[0], p[p.length - 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
    let far = 0, at = 0
    for (let i = 1; i < p.length - 1; i++) {
      const d = Math.abs((b[0] - a[0]) * (p[i][1] - a[1]) - (b[1] - a[1]) * (p[i][0] - a[0])) / L
      if (d > far) { far = d; at = i }
    }
    return far <= eps ? [a, b] : [...cut(p.slice(0, at + 1)).slice(0, -1), ...cut(p.slice(at))]
  }
  const h = Math.floor(r.length / 2)
  return [...cut(r.slice(0, h + 1)).slice(0, -1), ...cut([...r.slice(h), r[0]]).slice(0, -1)]
}
const pairs = (r: number[], k: number): Pt[] => Array.from({ length: r.length / 2 }, (_, i) => [r[2 * i] * k, r[2 * i + 1] * k])
function glyphs(name: string, k: number, eps: number): Glyph[] {
  return T[name].flatMap((g) => {
    const [ring, ...holes] = g.map((r) => (eps ? simplify(pairs(r, k), eps) : pairs(r, k)))
    return ring.length > 2 ? [{ ring, holes: holes.filter((h) => h.length > 2) }] : []
  })
}

/** The painted ELDORADO board in units of its height / 600, y down, read off the 2010 photo: the letters, their shadow, the driver and the car. */
const flip = (p: number[][]): Pt[] => p.map(([x, y]) => [x / 600, 1 - y / 600])
const ELDORADO: Glyph[] = [
  { ring: flip([[70, 55], [238, 55], [238, 118], [155, 120], [155, 145], [232, 145], [232, 200], [155, 202], [155, 235], [232, 235], [232, 302], [120, 302], [70, 255]]) },
  { ring: flip([[270, 55], [350, 55], [350, 178], [425, 178], [425, 255], [330, 258], [285, 235], [268, 190]]) },
  { ring: flip([[455, 52], [560, 55], [600, 95], [608, 150], [590, 205], [545, 235], [455, 238]]), holes: [flip([[505, 115], [550, 115], [550, 170], [505, 170]])] },
  { ring: arc([730 / 600, 1 - 137 / 600], 0.142, 0.142, 0, 330, 11), holes: [flip([[706, 110], [750, 110], [750, 158], [706, 158]])] },
  { ring: flip([[860, 215], [862, 115], [885, 65], [925, 55], [965, 70], [970, 125], [1005, 125], [1010, 215], [960, 220], [960, 185], [915, 185], [915, 215]]), holes: [flip([[908, 100], [935, 100], [935, 130], [908, 130]])] },
  { ring: flip([[1085, 235], [1088, 130], [1115, 70], [1165, 53], [1215, 65], [1248, 110], [1250, 238], [1190, 238], [1190, 200], [1150, 200], [1150, 235]]), holes: [flip([[1150, 105], [1190, 105], [1190, 150], [1150, 150]])] },
  { ring: flip([[1294, 60], [1400, 60], [1455, 90], [1475, 150], [1455, 220], [1400, 258], [1294, 262]]) },
  { ring: arc([1640 / 600, 1 - 184 / 600], 0.21, 0.21, 0, 330, 11) },
]
const SHADOW: Glyph[] = [
  { ring: flip([[110, 60], [260, 60], [440, 95], [455, 60], [610, 80], [650, 130], [700, 90], [860, 90], [860, 225], [735, 250], [660, 215], [655, 240], [600, 288], [470, 292], [470, 328], [385, 328], [385, 375], [195, 375], [90, 270]]) },
  { ring: flip([[1000, 130], [1060, 110], [1100, 65], [1240, 65], [1300, 70], [1480, 130], [1560, 70], [1740, 260], [1560, 360], [1480, 385], [1400, 365], [1360, 325], [1360, 305], [1250, 300], [1250, 245], [1200, 285], [1155, 270], [1100, 270], [1040, 265], [1000, 230]]) },
]
/** YOUR, black in the donkey panel's arrow: pixels of the rectified photo, 600 to the metre. */
const YOUR = [[[455, 98], [468, 150], [492, 95]], [[468, 150], [460, 205]], [[507, 110], [490, 130], [480, 175], [484, 206], [500, 195], [512, 150], [507, 110]], [[532, 118], [512, 200], [520, 228], [535, 215], [556, 130]], [[545, 245], [572, 140], [592, 146], [588, 176], [562, 190], [574, 252]]]
  .map((l) => l.map(([x, y]) => [x / 600, (1020 - y) / 600] as Pt))
const CAR = flip([[180, 562], [215, 490], [260, 474], [1540, 480], [1600, 500], [1630, 557]])
/** Hair, lips and steering wheel of the driver on the right-hand board. */
const WOMAN = {
  hair: flip([[735, 250], [800, 212], [870, 215], [930, 230], [978, 268], [970, 315], [920, 330], [885, 318], [862, 275], [830, 240]]),
  lips: flip([[725, 378], [760, 362], [790, 378], [760, 408]]),
  lines: [[[715, 255], [705, 330], [715, 400], [760, 418], [850, 412], [920, 390], [932, 330]], [[545, 340], [572, 385], [585, 470]], [[665, 448], [780, 440], [880, 400], [960, 392], [1008, 425], [1015, 474]]].map(flip),
}
/** Cap and steering wheel of the one on the left-hand board. */
const MAN = {
  hair: flip([[728, 325], [735, 270], [790, 212], [850, 200], [905, 225], [945, 265], [860, 285], [790, 325], [735, 350]]),
  lips: flip([[870, 370], [955, 362], [945, 392], [885, 398]]),
  lines: [[[735, 350], [760, 375], [870, 415], [960, 400], [965, 300]], [[1130, 340], [1175, 385], [1195, 480]], [[590, 470], [592, 420], [650, 375], [760, 372], [1000, 450], [1010, 478]]].map(flip),
}

// OSM way/405892190, metres east/north of (-73.98147, 40.57522), recentred on its area centroid.
const RAW: XY[] = [
  [101.86, 19.31], [117.10, 18.75], [117.23, -7.86], [119.11, -8.06],
  [118.04, -41.61], [101.30, -41.43], [101.55, -17.69], [101.68, -5.72],
]
const C = (() => {
  let a = 0, x = 0, y = 0
  RAW.forEach(([x0, y0], i) => { const [x1, y1] = RAW[(i + 1) % RAW.length], k = x0 * y1 - x1 * y0; a += k; x += (x0 + x1) * k; y += (y0 + y1) * k })
  return [x / (3 * a), y / (3 * a)]
})()
const RING = RAW.map(([x, y]) => [x - C[0], y - C[1]] as XY)

function face(p: Part, pts: V3[], want: V3) {
  const g = cross(sub(pts[1], pts[0]), sub(pts[2], pts[0]))
  const q = g[0] * want[0] + g[1] * want[1] + g[2] * want[2] >= 0 ? pts : [...pts].reverse()
  for (let i = 1; i < q.length - 1; i++) p.tri(q[0], q[i], q[i + 1])
}
/** A box in a sign's own frame; `skip` names faces nobody sees: b(ack), d(own), t(op), l(eft), r(ight). */
function box(p: Part, at: Place, u0: number, u1: number, v0: number, v1: number, w0: number, w1: number, skip = 'b') {
  const o = at(0, 0, 0), dir = (u: number, v: number, w: number) => sub(at(u, v, w), o)
  face(p, [at(u0, v0, w1), at(u1, v0, w1), at(u1, v1, w1), at(u0, v1, w1)], dir(0, 0, 1))
  if (!skip.includes('b')) face(p, [at(u0, v0, w0), at(u1, v0, w0), at(u1, v1, w0), at(u0, v1, w0)], dir(0, 0, -1))
  if (!skip.includes('l')) face(p, [at(u0, v0, w0), at(u0, v0, w1), at(u0, v1, w1), at(u0, v1, w0)], dir(-1, 0, 0))
  if (!skip.includes('r')) face(p, [at(u1, v0, w0), at(u1, v0, w1), at(u1, v1, w1), at(u1, v1, w0)], dir(1, 0, 0))
  if (!skip.includes('t')) face(p, [at(u0, v1, w0), at(u1, v1, w0), at(u1, v1, w1), at(u0, v1, w1)], dir(0, 1, 0))
  if (!skip.includes('d')) face(p, [at(u0, v0, w0), at(u1, v0, w0), at(u1, v0, w1), at(u0, v0, w1)], dir(0, -1, 0))
}
/** A small bulb: a diamond lying on a sign's face. */
function bead(p: Part, at: Place, u: number, v: number, w: number, r: number) {
  face(p, [at(u - r, v, w), at(u, v - r, w), at(u + r, v, w), at(u, v + r, w)], sub(at(0, 0, 1), at(0, 0, 0)))
}
/** The pole sign's outline, its top swelling to an arch, inset by m. */
const poleTop = (m: number): Pt[] => [[0, 1.35], [0.45, 1.42], [0.95, 1.64], [1.35, 1.74], [1.85, 1.74], [2.25, 1.64], [2.75, 1.42], [3.2, 1.35]].map(([u, v]) => [Math.min(3.2 - m, Math.max(m, u)), v - m] as Pt)

function build(det: boolean) {
  const shell = new Part(), pink = new Part(), yellow = new Part(), black = new Part(), red = new Part(), blue = new Part(), light = new Part()
  const pale = det ? new Part() : pink, gold = det ? new Part() : yellow, navy = det ? new Part() : black, white = det ? new Part() : shell, lamp = det ? new Part() : light
  const flat = (p: Part, g: Glyph[], at: Place, w: number) => outlines(p, g, { depth: w, place: at, flat: true })
  const line = (p: Part, paths: Pt[][], at: Place, width: number, w: number) => strokes(p, paths, { width, depth: w, place: at, flat: true })

  // ---- Surf Avenue: s from the east corner to the reader's right, d out over the sidewalk
  const [NW, NE] = RING, L = Math.hypot(NE[0] - NW[0], NE[1] - NW[1]), U: XY = [(NW[0] - NE[0]) / L, (NW[1] - NE[1]) / L], N: XY = [U[1], -U[0]]
  const surf = (s0: number, z0: number, d0 = 0): Place => (u, v, w) => [NE[0] + U[0] * (s0 + u) + N[0] * (d0 + w), NE[1] + U[1] * (s0 + u) + N[1] * (d0 + w), z0 + v]
  const DEEP = 1 // the marquee's depth, over an entrance set back as far
  const S = surf(0, 0)

  // ---- the hall: walls, a roof falling to the front, plant
  const back = (p: XY): XY => [p[0] - N[0] * DEEP, p[1] - N[1] * DEEP]
  const hall = RING.map((p, i) => (i < 2 ? back(p) : p)), top = (y: number) => 4.9 - (0.4 * (y + 29.7)) / 61
  const mid = [hall.reduce((a, p) => a + p[0], 0) / 8, hall.reduce((a, p) => a + p[1], 0) / 8]
  hall.forEach((a, i) => {
    if (i === 0) return // behind the marquee and the boards
    const b = hall[(i + 1) % 8], n: V3 = [b[1] - a[1], a[0] - b[0], 0], s = n[0] * ((a[0] + b[0]) / 2 - mid[0]) + n[1] * ((a[1] + b[1]) / 2 - mid[1]) > 0 ? 1 : -1
    const south = i === 4
    face(shell, [[...a, 0], [...b, 0], [...b, south ? 5.45 : top(b[1])], [...a, south ? 5.45 : top(a[1])]], [n[0] * s, n[1] * s, 0])
  })
  // the roof in three convex pieces, along the OSM outline's two small steps
  const [h0, h1, h2, h3, h4, h5, h6, h7] = hall.map((p) => [...p, top(p[1])] as V3)
  for (const q of [[h0, h1, h2, h7], [h6, h7, h2, h3], [h6, h3, h4, h5]]) face(shell, q, [0, 0, 1])
  const ground: Place = (u, v, w) => [u, w, v]
  box(shell, ground, -8.5, 8.3, 4.8, 5.45, -29.62, -29.3, 'd')
  for (const [x0, x1, y0, y1, z] of [[-2.25, 0.5, 18.2, 23, 6.6], [3.2, 6, -5.3, -2.8, 6.4], [-1, 2, -17, -14.7, 6.7], [-6.2, -3.2, -28, -24, 7]]) box(shell, ground, x0, x1, 4.4, z, y0, y1, 'd')

  // ---- the marquee: a pink face in a frame of bulbs
  const M0 = 3.45, M1 = 6.12, FR = 0.33
  box(pink, S, FR, L - FR, M0 + FR, M1 - FR, -DEEP, -0.08, 'bdtlr')
  for (const [u0, u1, v0, v1] of [[0, L, M0, M0 + FR], [0, L, M1 - FR, M1], [0, FR, M0 + FR, M1 - FR], [L - FR, L, M0 + FR, M1 - FR]]) box(gold, S, u0, u1, v0, v1, -DEEP, 0, u1 - u0 > 1 ? 'b' : 'bdt')
  face(shell, [S(0, M0, -DEEP), S(L, M0, -DEEP), S(L, M1, -DEEP), S(0, M1, -DEEP)], [-N[0], -N[1], 0])
  const step = det ? 0.3 : 1.2
  for (let s = step / 2; s < L; s += step) for (const z of [M0 + FR / 2, M1 - FR / 2]) for (const o of det ? [-0.08, 0.08] : [0]) bead(lamp, S, Math.min(L - 0.08, s + (o > 0 ? step / 2 : 0)), z + o, 0.03, det ? 0.055 : 0.09)
  for (let z = M0 + FR; z < M1 - FR; z += det ? 0.3 : 0.9) for (const s of [FR / 2, L - FR / 2]) bead(lamp, S, s, z + 0.12, 0.03, det ? 0.055 : 0.09)
  // Peter Paid's donkey panels, one at each end
  for (const s0 of [0.45, L - 0.45 - 1.22]) {
    const at = surf(s0, 3.86, -0.08)
    if (det) box(shell, at, 0, 1.22, 0, 1.86, 0, 0.06)
    box(black, at, 0.03, 1.19, 0.03, 1.83, 0, det ? 0.075 : 0.05, det ? 'bdtlr' : 'b')
    // the arrow is whole, its word laid over it
    const arrow = (g: Glyph) => { const x = g.ring.map((p) => p[0]), y = g.ring.map((p) => p[1]); return Math.min(...x) > 0.62 && Math.min(...y) > 1.15 }
    const text = surf(s0 + 0.06, 3.93, -0.08)
    flat(yellow, glyphs('donkey', 0.001, det ? 0.004 : 0.015).map((g) => (arrow(g) ? { ring: g.ring } : g)), text, det ? 0.1 : 0.09)
    if (det) line(black, YOUR, text, 0.022, 0.115)
  }

  // ---- under it: boards, tubes and bulbs over the grilles of the entrance
  box(black, S, 0, L, 0, M0, -DEEP - 0.2, -DEEP, 'bdt')
  box(red, S, 0, 1, 0, M0, -DEEP, -0.12, 'bdt')
  box(shell, S, L - 0.6, L, 0, M0, -DEEP, -0.12, 'bdt')
  if (det) { // BUMPER CARS, white, letter under letter
    const pen: Record<string, (p: Pen) => Pen> = {
      B: (p) => p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.38, 1]).quadTo([0.62, 0.98], [0.6, 0.76], 2).quadTo([0.58, 0.54], [0, 0.53], 2).moveTo([0.3, 0.53]).quadTo([0.68, 0.5], [0.66, 0.26], 2).quadTo([0.64, 0], [0.38, 0], 2).lineTo([0, 0]),
      U: (p) => p.moveTo([0, 1]).lineTo([0, 0.25]).quadTo([0.02, 0], [0.33, 0], 2).quadTo([0.64, 0], [0.66, 0.25], 2).lineTo([0.66, 1]),
      M: (p) => p.moveTo([0, 0]).lineTo([0.04, 1]).lineTo([0.38, 0.2]).lineTo([0.72, 1]).lineTo([0.76, 0]),
      P: (p) => p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.38, 1]).quadTo([0.66, 0.97], [0.64, 0.72], 2).quadTo([0.62, 0.45], [0, 0.45], 2),
      E: (p) => p.moveTo([0.6, 1]).lineTo([0, 1]).lineTo([0, 0]).lineTo([0.6, 0]).moveTo([0, 0.52]).lineTo([0.5, 0.52]),
      R: (p) => p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.38, 1]).quadTo([0.66, 0.97], [0.64, 0.74], 2).quadTo([0.62, 0.5], [0, 0.5], 2).moveTo([0.32, 0.5]).lineTo([0.66, 0]),
      C: (p) => p.moveTo([0.66, 0.78]).quadTo([0.6, 1], [0.34, 1], 2).quadTo([0, 1], [0, 0.5], 3).quadTo([0, 0], [0.34, 0], 3).quadTo([0.6, 0], [0.66, 0.22], 2),
      A: (p) => p.moveTo([0, 0]).lineTo([0.35, 1]).lineTo([0.7, 0]).moveTo([0.14, 0.34]).lineTo([0.56, 0.34]),
      S: (p) => p.moveTo([0.62, 0.8]).quadTo([0.56, 1], [0.32, 1], 2).quadTo([0.02, 0.98], [0.04, 0.75], 2).quadTo([0.06, 0.55], [0.33, 0.5], 2).quadTo([0.64, 0.44], [0.62, 0.24], 2).quadTo([0.6, 0], [0.32, 0], 2).quadTo([0.04, 0], [0, 0.22], 2),
    }
    ;[...'BUMPER CARS'].forEach((c, i) => {
      if (c === ' ') return
      const at = surf(0.42, 2.72 - i * 0.235, -0.12)
      line(white, pen[c](new Pen()).paths, (u, v, w) => at(u * 0.17, v * 0.17, w), 0.24, 0.02)
    })
  }
  const H = 0.87, W = H * 3.02, Z = 1.95, x0 = L / 2 - 1.5 * W - 0.31
  const spots: [number, 'man' | 'bump' | 'woman'][] = [[x0, 'man'], [x0 + W + 0.11, 'bump'], [x0 + 2 * W + 0.62, 'woman']]
  for (const [s0, kind] of spots) {
    const b = surf(s0, Z, -DEEP), at: Place = (u, v, w) => b(u * H, v * H, w)
    box(yellow, b, 0, W, 0, H, 0, 0.05, det ? 'b' : 'bdtlr')
    if (kind === 'bump') {
      const e = det ? 0 : 0.018
      flat(blue, glyphs('bumpBlue', 0.001, e), at, 0.065)
      flat(red, glyphs('bumpRed', 0.001, e), at, 0.065)
      if (det) flat(navy, glyphs('bumpStar', 0.001, 0), at, 0.065)
      continue
    }
    flat(navy, SHADOW, at, 0.06)
    flat(red, ELDORADO.map((g) => (det && kind === 'woman' ? g : { ring: g.ring })), at, 0.075)
    flat(blue, [{ ring: CAR }], at, 0.06)
    if (det) {
      const who = kind === 'man' ? MAN : WOMAN
      flat(navy, [{ ring: who.hair }], at, 0.082)
      flat(red, [{ ring: who.lips }], at, 0.07)
      line(navy, who.lines, at, 0.02, 0.068)
    }
  }
  box(light, S, 1.1, L - 0.7, 3.12, 3.24, -DEEP, -DEEP + 0.14, 'bt')
  face(black, [S(0, M0 - 0.005, -DEEP), S(L, M0 - 0.005, -DEEP), S(L, M0 - 0.005, 0), S(0, M0 - 0.005, 0)], [0, 0, -1])
  const under: Place = (u, v, w) => S(u, M0 - 0.02 - w, -v)
  for (let s = 1.5; s < L - 0.8; s += det ? 1.04 : 2.08) for (const v of det ? [0.3, 0.45, 0.6] : [0.45]) for (let i = 0; i < (det ? 4 : 1); i++) bead(lamp, under, s + (det ? i * 0.15 + (v === 0.45 ? 0.07 : 0) : 0.25), v, 0, det ? 0.045 : 0.13)
  if (det) for (const z of [0.35, 0.7, 1.05, 1.4, 1.75]) box(shell, S, 1.05, L - 0.65, z, z + 0.02, -DEEP, -DEEP + 0.03, 'bdtlr')

  // ---- the Bowery: a light trough on the parapet and the arcade's sign on its pole
  const bow = (u0: number, z0: number, y: number): Place => (u, v, w) => [u0 + u, y - w, z0 + v]
  box(shell, bow(0, 0, -30.6), -8.3, 8.1, 4.3, 4.46, 0, 0.22, '')
  face(light, [[-8.2, -30.63, 4.29], [8, -30.63, 4.29], [8, -30.79, 4.29], [-8.2, -30.79, 4.29]], [0, 0, -1])
  if (det) for (let x = -7.5; x < 8; x += 3) box(shell, bow(x, 0, -29.62), 0, 0.08, 4.36, 4.44, 0, 1, '')
  const X = -1.85, ZB = 6.45, P = bow(X, 0, -31.1), sign = bow(X, ZB, -31.1)
  const pole = arc([1.6, 0], 0.15, 0.15, 0, 360, det ? 10 : 5)
  for (let i = 0; i < pole.length - 1; i++) { const [a, b] = [pole[i], pole[i + 1]], q = (p: Pt, z: number) => P(p[0], z, p[1] - 0.25); face(shell, [q(a, 0), q(b, 0), q(b, ZB), q(a, ZB)], [a[0] + b[0] - 3.2, -(a[1] + b[1]), 0]) }
  const rim: Pt[] = [[0, 0], ...poleTop(0), [3.2, 0]], field: Pt[] = [[0.13, 0.13], ...poleTop(0.13), [3.07, 0.13]]
  for (const [w, dir] of [[0, 1], [-0.5, -1]] as const) {
    const at: Place = (u, v, e) => sign(u, v, w + dir * e)
    flat(gold, [{ ring: rim }], (u, v, e) => at(u, v, e), 0)
    flat(pale, [{ ring: field }], (u, v, e) => at(u, v, e), 0.03)
  }
  rim.forEach((a, i) => { const b = rim[(i + 1) % rim.length], m = [(a[0] + b[0]) / 2 - 1.6, (a[1] + b[1]) / 2 - 0.75]; face(gold, [sign(a[0], a[1], 0), sign(b[0], b[1], 0), sign(b[0], b[1], -0.5), sign(a[0], a[1], -0.5)], (() => { const n: Pt = [b[1] - a[1], a[0] - b[0]], k = n[0] * m[0] + n[1] * m[1] > 0 ? 1 : -1; return [n[0] * k, 0, n[1] * k] as V3 })()) })
  // the letters, as deep as they look in the 2006 photo
  const sc = SCRIPT.map((r) => pairs(r, 0.001)), script = bow(X + 0.16, 7.8 - 0.603, -31.13), caps = bow(X + 0.16, 7.8 - 1.045, -31.13)
  if (det) {
    strokes(black, sc, { width: 0.125, depth: 0.07, place: (u, v, w) => script(u, v, w) })
    line(white, sc, script, 0.12, 0.078)
    const g = glyphs('arcade', 0.001, 0.006)
    outlines(black, g, { depth: 0.07, place: caps })
    flat(white, g, caps, 0.078)
    for (const [i, p] of sc.entries()) if (i > 0) for (const [u, v] of p.slice(1)) bead(lamp, script, u, v, 0.09, 0.02)
    const edge = [...poleTop(0.065), [3.135, 0.065], [0.065, 0.065], [0.065, 1.28]] as Pt[]
    for (let i = 0; i < edge.length - 1; i++) { const [a, b] = [edge[i], edge[i + 1]], n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.17)); for (let j = 0; j < n; j++) bead(lamp, sign, a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n, 0.03, 0.035) }
  } else {
    line(white, sc, script, 0.12, 0.04)
    flat(white, glyphs('arcade', 0.001, 0.03), caps, 0.04)
  }
  // a red and a blue beacon on its shoulders
  for (const [u, p] of [[0.12, red], [3.08, blue]] as const) {
    box(shell, sign, u - 0.025, u + 0.025, 1.35, 1.6, -0.28, -0.22, 'd')
    box(p, sign, u - 0.09, u + 0.09, 1.6, 1.78, -0.34, -0.16, '')
  }
  return { shell, pink, yellow, black, red, blue, light, pale, gold, navy, white, lamp }
}

/** The tubes under the marquee light the painted boards; its bulbs its own face. */
const lit = (p: V3, n: V3) => (p[1] > 29 && n[1] > 0.9 ? (p[2] < 3.2 && p[2] > 1.9 ? 0.95 : p[2] > 3.4 ? 0.35 : p[2] > 1 ? 0.25 : 0) : 0)

if (import.meta.main) for (const det of [false, true]) {
  const m = build(det), glow = (name: string, color: number) => ({ ...finish(name, color), floodlight: lit })
  // the low model has no paint to spare: its white letters go with the pale wall
  const white = { part: m.white, material: finish('eldorado-white', 0xeeebe2) }
  const parts = [
    { part: m.shell, material: finish('eldorado-wall', 0xdedcd4) },
    { part: m.pink, material: glow('eldorado-pink', 0xd8699f) },
    { part: m.yellow, material: glow('eldorado-yellow', 0xeccf33) },
    { part: m.black, material: glow('eldorado-black', 0x3b3843) },
    { part: m.red, material: glow('eldorado-red', 0xc0392f) },
    { part: m.blue, material: glow('eldorado-blue', 0x4fa6e0) },
    { part: m.light, material: FLOODLIGHT },
    ...(det ? [
      { part: m.pale, material: finish('eldorado-pale-pink', 0xe6b4c2) },
      { part: m.gold, material: glow('eldorado-gold', 0xd2ab2c) },
      { part: m.navy, material: glow('eldorado-navy', 0x34367a) },
      white,
      { part: m.lamp, material: finish('neon-lantern-bulbs', 0xf0dfb4) },
    ] : []),
  ]
  const id = `nyc-eldorado-auto-skooter${det ? '.detail' : ''}`
  const triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
  const glb = writeGlb('Eldorado Auto Skooter, Coney Island', parts, {
    license: 'CC0-1.0', bearing: 0, osm: 'way/405892190', height: 8.2,
    frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
  })
  console.log(`${id}: ${triangles} triangles, ${glb.length} bytes; ${parts.map((x) => `${x.material.name} ${x.part.triangles}`).join(', ')}`)
  if (triangles > (det ? 40000 : 5000) || glb.length > (det ? 1_500_000 : 250_000)) throw new Error('budget exceeded')
  await Bun.write(new URL(`../models/${id}.glb`, import.meta.url).pathname, glb)
}
