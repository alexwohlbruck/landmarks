/**
 * Chesterfield Building, 701 (formerly 705) West Main Street, Durham, North
 * Carolina: Liggett & Myers' "New Cigarette Factory", 1948-49, laboratories
 * and offices since 2017. Original procedural geometry, CC0-1.0.
 *
 *   bun generators/dur-chesterfield-building.ts
 *
 * Writes the low model and, from the same massing, the detail model.
 *
 * IDENTITY: OSM way/148477541, checked against the National Register entry
 *   (705 W. Main St.), Open Durham's coordinates and the photos' street signs.
 * Frame: x along West Main Street towards downtown, y towards West Main Street
 *   (34 degrees), z up; placement bearing 34.38. South Duke Street is at -x.
 *
 * MEASURED, by solving six photos' cameras together (1, 2, 3, 4, 5, 8; errors of
 *   2-5 px in 1920) on the OSM outline and the terrain grid's ground: parapet
 *   34.7 m over the lowest pavement (+/- 0.35), towers 42.55 and 43.85, corner
 *   blocks 38.1, storeys 4.88, every window and band, the towers' plan (it
 *   agrees with the aerials to 0.5 m), the roof sign 25.1 x 6.05 m with its foot
 *   3.3 m over the parapet. The published height, 34.1 m (Emporis, SKYDB), agrees.
 * PUBLISHED, Bright Leaf Historic District nomination (1999), entry 18,
 *   https://files.nc.gov/ncdcr/nr/DH0071.pdf: 1948, steel frame, bands of black
 *   brick between the windows, sawtoothed yellow brick between limestone,
 *   limestone and black marble round the doors, a transom of glass brick.
 * ARCHITECTS: no source names the factory's (nomination, Open Durham). The
 *   renovation of 2017, with the street doors, new windows and the atrium, is
 *   by EwingCole (their project page).
 * PHOTOS (evidence), https://commons.wikimedia.org/wiki/File:...
 *   Warren LeMay, CC0, September 2019, "Liggett_&_Myers_Chesterfield_Cigarette_
 *   Factory,_Brightleaf,_Durham,_NC_(n).jpg":
 *    1 49139735843 (corner of Duke Street)   2 49140441037 (the same, upright)
 *    3 49139757333 (north-east corner)       4 49140487207 (from the south-east)
 *    6 49140248386 (main entrance)           7 49140486637 (south-east corner)
 *   Discover Durham, CC BY 4.0, October 2019:
 *    5 STRT092_Chesterfield_Building_DiscoverDurham.jpg (Duke Street, sign)
 *    8 SKYL057_Chesterfield_Building_DiscoverDurham.jpg (the sign, straight on)
 *   Aerials: NC OneMap, https://services.nconemap.gov, "free and unrestricted use".
 *
 * SIGNS, beyond STYLE.md "Famous signs", as the user asked for real lettering:
 *   the roof sign of October 2019 is traced from photo 8. On the alley side the
 *   "City Blend" trademark is drawn over photo 3 flattened; the words "Liggett &
 *   Myers Tobacco Company, Quality Products, Quality People" have their measured
 *   places and heights from photo 4, but it shows them too obliquely to trace, so
 *   their letters are a plain condensed sans. Photos show them in September 2019;
 *   nothing later shows that wall.
 * NIGHT: no night photo was found, so the roof sign is not drawn as lit. The
 *   opal tubes beside the doors are lanterns. The atrium's glass roof stays dark.
 * LOW MODEL: plaster, limestone, buff brick, roof and sign letters share one
 *   pale finish there; the detail model has each in its own.
 * BARE METAL: none. The letters are painted silver, the canopies weathered.
 * ESTIMATED: heights of the skylight, tank, cooling towers and dock; the lowest
 *   row of Duke Street windows behind the trees (as in the rows above).
 * LEFT OUT: aerials on the towers (tenants'), the flag, ducts, terrace railings,
 *   umbrellas, window bars finer than three lights, the plaques' small lines.
 */
import { Kit, type Wall, type XY } from './dur-hill-building'
import { ink, type Loops } from './dur-yuille-warehouse'
import { finish, PALETTE } from './palette'
import type { Part, V3 } from './mesh'

const loops = (text: string, unit: number): Loops => text.split('|').map((l) => l.split(' ').map((p) => p.split(',').map((v) => Number(v) / unit) as XY))
/** The roof sign, traced from photo 8, in metres from the board's lower left corner. */
const NAME = loops('253,532 200,520 148,493 90,432 58,352 58,253 77,197 100,162 128,130 168,102 233,78 343,80 412,107 452,145 383,217 333,182 295,173 255,178 220,195 192,223 172,270 172,338 192,385 237,423 298,435 348,420 383,395 453,467 422,495 358,525|612,418 605,412 602,327 532,330 532,417 478,417 472,410 473,187 530,188 537,282 602,280 602,190 663,190 667,415|740,418 712,413 712,188 842,188 843,232 772,235 770,278 842,280 843,323 772,327 770,367 842,370 843,415|948,423 918,415 887,387 883,330 887,317 908,297 975,270 988,247 968,230 938,238 933,255 882,255 877,242 888,213 912,192 972,182 1012,193 1037,218 1045,243 1042,283 1022,308 943,343 935,362 943,373 968,377 980,370 987,350 1035,348 1042,365 1030,395 1015,410 975,423|1088,420 1057,410 1057,372 1110,367 1108,190 1165,187 1172,192 1168,367 1220,372 1223,415|1257,420 1245,413 1245,190 1377,190 1377,235 1303,238 1308,283 1378,287 1377,327 1307,330 1308,372 1377,375 1377,417|1468,420 1422,412 1422,192 1485,190 1487,277 1530,187 1598,185 1590,212 1543,277 1575,292 1590,310 1590,378 1560,408 1528,418|1533,328 1512,310 1487,310 1485,368 1498,373 1523,365 1533,352|1645,418 1633,413 1633,192 1692,188 1695,280 1767,285 1763,327 1695,327 1695,372 1763,372 1765,417|1817,418 1805,413 1805,185 1865,190 1867,413|1998,420 1915,415 1915,188 2030,185 2047,193 2045,235 1975,238 1977,280 2047,283 2043,328 1975,328 1977,370 2047,373 2043,418|2095,417 2088,190 2203,187 2210,192 2208,235 2152,237 2155,415|2242,418 2235,412 2235,190 2328,187 2382,203 2412,232 2430,272 2430,335 2413,373 2387,402 2357,415|2298,363 2302,372 2318,372 2345,362 2362,345 2370,322 2365,268 2330,237 2295,238', 100)
const NAME_LOW = loops('253,532 148,493 90,432 58,352 58,253 100,162 168,102 233,78 343,80 412,107 452,145 383,217 333,182 295,173 220,195 192,223 172,270 172,338 192,385 237,423 298,435 383,395 453,467 358,525|612,418 602,327 532,330 532,417 472,410 473,187 530,188 537,282 602,280 602,190 663,190 667,415|740,418 712,413 712,188 842,188 843,232 772,235 770,278 842,280 843,323 772,327 770,367 842,370 843,415|948,423 918,415 887,387 883,330 908,297 975,270 988,247 968,230 938,238 933,255 882,255 877,242 912,192 972,182 1012,193 1037,218 1042,283 1022,308 943,343 935,362 968,377 987,350 1035,348 1042,365 1015,410|1088,420 1057,410 1057,372 1110,367 1108,190 1165,187 1168,367 1220,372 1223,415|1257,420 1245,413 1245,190 1377,190 1377,235 1303,238 1308,283 1378,287 1377,327 1307,330 1308,372 1377,375 1377,417|1468,420 1422,412 1422,192 1485,190 1487,277 1530,187 1598,185 1543,277 1590,310 1590,378 1560,408|1533,328 1512,310 1487,310 1485,368 1523,365|1645,418 1633,413 1633,192 1692,188 1695,280 1767,285 1763,327 1695,327 1695,372 1763,372 1765,417|1817,418 1805,413 1805,185 1865,190 1867,413|1998,420 1915,415 1915,188 2047,193 2045,235 1975,238 1977,280 2047,283 2043,328 1975,328 1977,370 2047,373 2043,418|2095,417 2088,190 2203,187 2208,235 2152,237 2155,415|2242,418 2235,190 2328,187 2382,203 2412,232 2430,272 2430,335 2413,373 2357,415|2298,363 2318,372 2345,362 2370,322 2365,268 2330,237 2295,238', 100)
const SMALL = loops('583,575 577,567 575,503 592,500 623,503 638,523 638,552 633,562 617,573|597,552 602,558 613,555 618,543 618,530 613,520 608,517 602,518 598,513 595,515 598,525|700,575 688,570 687,522 682,517 675,517 668,523 668,570 648,570 648,513 665,498 685,498 708,512 708,573|725,573 722,572 722,503 737,500 742,507 740,523 745,525 753,502 773,502 775,508 770,512 768,520 760,525 760,530 767,532 775,542 775,558 770,562 770,567 762,568 758,573|748,103 745,102 745,83 750,80 755,67 760,37 765,30 783,30 785,38 790,40 793,65 800,72 808,100 792,103 783,97 780,63 772,62 770,97 763,103|792,573 785,570 785,502 803,500 805,525 812,530 823,530 828,525 825,520 827,502 843,500 847,505 848,570 827,572 827,545 807,545 805,572|822,102 818,100 818,30 837,28 842,35 838,40 842,100|878,107 855,97 848,82 855,65 860,65 863,60 875,60 887,50 885,47 873,47 868,52 850,52 852,35 860,33 863,28 885,28 888,33 898,35 900,47 905,52 897,70 868,80 870,88 883,85 888,78 898,78 903,83 898,98|885,575 873,565 873,557 863,538 863,527 858,523 853,505 862,498 875,502 878,512 892,512 900,510 903,502 923,500 922,522 917,525 903,572|923,105 910,98 910,35 913,32 935,33 935,103|1000,575 983,568 983,560 973,540 965,547 960,567 953,573 932,572 933,500 948,500 952,505 950,540 960,530 960,520 965,515 967,505 980,510 983,530 990,538 993,538 992,502 1002,500 1013,505 1013,572|948,105 940,98 940,88 957,85 955,33 977,32 977,85 990,87 993,90 993,102|1020,103 1003,92 993,73 993,58 998,53 998,45 1018,30 1055,33 1070,50 1070,87 1053,102|1018,58 1017,78 1032,87 1042,85 1050,73 1047,52 1043,48 1025,48|1090,105 1080,100 1080,32 1090,28 1103,35 1100,43 1102,57 1108,48 1108,38 1115,32 1137,33 1133,45 1123,57 1133,67 1133,95 1113,105|1160,105 1143,93 1143,73 1152,63 1173,57 1177,47 1163,45 1162,55 1145,55 1143,42 1160,30 1185,32 1197,47 1197,63 1187,73 1165,78 1162,87 1172,90 1178,82 1193,82 1197,90 1182,105|1258,107 1248,102 1248,97 1255,90 1258,60 1268,35 1288,33 1292,37 1292,68 1300,72 1302,37 1323,32 1330,40 1335,75 1340,78 1340,95 1345,103 1328,105 1322,100 1320,72 1313,70 1310,103 1290,105 1283,100 1282,72 1278,72 1273,77 1270,103|1353,105 1350,103 1350,33 1383,32 1393,38 1393,48 1372,50 1370,57 1375,63 1392,63 1393,75 1372,78 1370,88 1392,90 1393,103|1408,105 1403,102 1403,38 1408,32 1438,32 1445,37 1445,47 1425,50 1427,102|1473,107 1460,100 1450,88 1445,75 1447,55 1462,35 1492,30 1510,38 1512,45 1507,52 1482,48 1468,60 1468,78 1477,88 1493,88 1497,83 1502,83 1512,97 1500,107|1532,575 1513,570 1512,545 1495,547 1495,573 1477,572 1475,505 1480,500 1492,500 1500,507 1493,523 1500,532 1513,530 1515,500 1535,502 1538,570|1557,107 1533,102 1522,90 1518,57 1522,48 1537,33 1573,32 1593,52 1595,78 1590,93 1582,102|1575,62 1570,58 1568,50 1547,52 1542,58 1543,85 1563,88 1575,73|1583,575 1560,568 1547,555 1547,518 1563,502 1588,498 1592,502 1603,502 1617,513 1625,537 1618,558 1608,570|1567,537 1567,547 1582,557 1597,552 1605,540 1605,533 1600,532 1593,520 1573,520 1567,528|1615,105 1603,102 1605,32 1620,32 1627,38 1623,70 1628,68 1632,52 1637,48 1642,35 1647,35 1657,47 1660,63 1667,70 1670,70 1670,60 1665,57 1665,33 1680,30 1690,37 1688,102 1662,103 1650,73 1643,72 1633,102|1697,575 1685,567 1682,550 1675,540 1670,543 1668,555 1662,560 1657,573 1633,572 1633,500 1647,500 1652,505 1650,537 1658,533 1667,507 1675,505 1682,510 1685,530 1695,538 1695,502 1707,500 1715,505 1715,573|1707,107 1698,102 1698,33 1703,30 1735,30 1742,35 1742,45 1718,47 1717,60 1737,60 1742,65 1742,75 1720,75 1717,87 1740,88 1742,103 1735,107|1732,575 1728,573 1728,500 1733,498 1737,503 1770,502 1772,517 1750,517 1748,528 1768,532 1772,545 1750,547 1748,555 1753,562 1763,557 1768,558 1772,572', 100)
const CROWN = loops('1240,773 1207,733 1212,692 1192,673 1190,653 1163,658 1148,653 1145,677 1125,697 1102,697 1080,720 1043,720 1042,713 1067,697 1097,653 1110,598 1210,595 1238,615 1262,597 1352,593 1373,598 1385,647 1403,678 1445,717 1427,723 1402,720 1380,697 1363,698 1345,687 1330,653 1310,658 1293,650 1293,663 1283,680 1270,688 1278,712 1275,737 1248,772|1113,573 1100,563 1100,557 1112,545 1120,545 1132,552 1133,562|1152,518 1108,512 1102,482 1375,480 1385,487 1370,517|1175,575 1153,562 1170,545 1192,555|1240,592 1212,568 1212,562 1237,538 1258,547 1273,563|1312,573 1293,557 1317,545 1332,555 1332,562 1320,573|1365,575 1348,558 1370,543 1385,553 1385,560', 100)
const CROWN_LOW = loops('1240,773 1207,733 1212,692 1192,673 1190,653 1148,653 1145,677 1125,697 1102,697 1080,720 1043,720 1097,653 1110,598 1210,595 1238,615 1262,597 1373,598 1403,678 1445,717 1402,720 1380,697 1345,687 1330,653 1293,650 1270,688 1275,737|1113,573 1100,557 1120,545 1133,562|1152,518 1108,512 1102,482 1385,487 1370,517|1175,575 1153,562 1170,545 1192,555|1240,592 1212,568 1237,538 1273,563|1312,573 1293,557 1317,545 1332,562|1365,575 1348,558 1370,543 1385,560', 100)

/** Heights in the survey's frame; GROUND, the lowest ground at the walls, becomes z = 0. */
const GROUND = 0.65, TOP = 35.35, DECK = 34.75, PLASTER = 4.6
const X = 33.7, Y = 35.8
/** The foot of window row k (0 to 5), and the rows' height. */
const row = (k: number) => 6.04 + 4.88 * k
const ROW = 1.55

type Span = [number, number]
type Ribbon = [number, number][]

/** Plain letters as strokes, cap height 1: [width, strokes]. */
const GLYPHS: Record<string, [number, string]> = {
  A: [0.62, '0,0 .31,1 .62,0|.12,.33 .5,.33'], B: [0.5, '0,0 0,1 .32,1 .46,.87 .46,.65 .32,.53 0,.53|.32,.53 .5,.38 .5,.15 .34,0 0,0'],
  C: [0.5, '.5,.75 .42,.95 .25,1 .08,.95 0,.75 0,.25 .08,.05 .25,0 .42,.05 .5,.25'], D: [0.5, '0,0 0,1 .28,1 .44,.88 .5,.65 .5,.35 .44,.12 .28,0 0,0'],
  E: [0.44, '.44,0 0,0 0,1 .44,1|0,.52 .36,.52'], F: [0.42, '0,0 0,1 .42,1|0,.52 .36,.52'], G: [0.52, '.5,.75 .42,.95 .25,1 .08,.95 0,.75 0,.25 .08,.05 .25,0 .44,.05 .52,.2 .52,.45 .3,.45'],
  H: [0.5, '0,0 0,1|.5,0 .5,1|0,.52 .5,.52'], I: [0.04, '.02,0 .02,1'], K: [0.5, '0,0 0,1|.5,1 0,.42|.16,.6 .5,0'], L: [0.42, '0,1 0,0 .42,0'],
  M: [0.66, '0,0 0,1 .33,.3 .66,1 .66,0'], N: [0.52, '0,0 0,1 .52,0 .52,1'], O: [0.52, '.26,0 .08,.05 0,.25 0,.75 .08,.95 .26,1 .44,.95 .52,.75 .52,.25 .44,.05 .26,0'],
  P: [0.5, '0,0 0,1 .32,1 .48,.88 .48,.6 .32,.48 0,.48'], Q: [0.54, '.26,0 .08,.05 0,.25 0,.75 .08,.95 .26,1 .44,.95 .52,.75 .52,.25 .44,.05 .26,0|.3,.25 .54,-.06'],
  R: [0.5, '0,0 0,1 .32,1 .48,.88 .48,.62 .32,.5 0,.5|.26,.5 .5,0'], S: [0.5, '.48,.8 .38,.97 .22,1 .06,.93 .02,.72 .14,.57 .38,.45 .49,.28 .44,.07 .27,0 .1,.03 0,.22'],
  T: [0.52, '0,1 .52,1|.26,1 .26,0'], U: [0.5, '0,1 0,.22 .1,.04 .25,0 .4,.04 .5,.22 .5,1'], Y: [0.56, '0,1 .28,.45 .56,1|.28,.45 .28,0'],
  V: [0.54, '0,1 .27,0 .54,1'], 0: [0.5, '.25,0 .08,.05 0,.25 0,.75 .08,.95 .25,1 .42,.95 .5,.75 .5,.25 .42,.05 .25,0'], 4: [0.52, '.38,0 .38,1 0,.3 .52,.3'], 8: [0.48, '.24,.53 .05,.63 .05,.9 .24,1 .43,.9 .43,.63 .24,.53 .03,.42 0,.15 .24,0 .48,.15 .45,.42 .24,.53'],
  '&': [0.62, '.62,0 .12,.72 .14,.93 .27,1 .4,.93 .4,.76 .06,.38 .02,.15 .16,0 .36,.02 .58,.38'],
  a: [0.4, '.02,.52 .14,.66 .32,.64 .4,.5 .4,0|.4,.36 .1,.34 0,.18 .1,0 .28,.02 .4,.16'], c: [0.38, '.38,.52 .22,.66 .06,.58 0,.33 .06,.08 .22,0 .38,.14'],
  d: [0.42, '.42,1 .42,0|.42,.5 .24,.66 .06,.58 0,.33 .06,.08 .24,0 .42,.16'], e: [0.42, '0,.34 .42,.34 .38,.56 .22,.66 .06,.58 0,.33 .06,.08 .24,0 .4,.12'],
  i: [0.04, '.02,0 .02,.66|.02,.84 .02,.96'], l: [0.04, '.02,0 .02,1'], o: [0.42, '.21,0 .05,.08 0,.33 .05,.58 .21,.66 .37,.58 .42,.33 .37,.08 .21,0'],
  p: [0.42, '0,-.3 0,.66|0,.5 .18,.66 .36,.58 .42,.33 .36,.08 .18,0 0,.16'], r: [0.28, '0,0 0,.66|0,.44 .12,.62 .28,.66'],
  s: [0.36, '.35,.52 .18,.66 .03,.54 .06,.4 .3,.28 .35,.12 .18,0 0,.12'], t: [0.26, '.1,.92 .1,.1 .26,0|0,.66 .26,.66'], u: [0.4, '0,.66 0,.16 .12,0 .28,.02 .4,.16|.4,.66 .4,0'], y: [0.4, '0,.66 .2,.04|.4,.66 .12,-.3 0,-.3'],
}
/** Flat strokes of the given width, each corner filled by running the segments half a width on. */
function ribbon(part: Part, line: Ribbon, width: number, at: (u: number, v: number) => V3) {
  for (let i = 0; i + 1 < line.length; i++) {
    const [a, b] = [line[i], line[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), dx = ((b[0] - a[0]) / l) * width / 2, dy = ((b[1] - a[1]) / l) * width / 2
    const e0 = i ? 0.45 : 1, e1 = i + 2 < line.length ? 0.45 : 1
    const p = [a[0] - dx * e0, a[1] - dy * e0], q = [b[0] + dx * e1, b[1] + dy * e1]
    part.quad(at(p[0] + dy, p[1] - dx), at(q[0] + dy, q[1] - dx), at(q[0] - dy, q[1] + dx), at(p[0] - dy, p[1] + dx))
  }
}
function letter(part: Part, c: string, weight: number, at: (u: number, v: number) => V3) {
  for (const l of GLYPHS[c][1].split('|')) ribbon(part, l.split(' ').map((p) => p.split(',').map(Number) as [number, number]), weight, at)
}
/** A word fitted between s0 and s1, its capitals `h` high. */
export function words(part: Part, text: string, w: Wall, s0: number, s1: number, z: number, h: number, d: number, weight = 0.17) {
  const gap = 0.26, adv = [...text].map((c) => (c === ' ' ? 0.3 : GLYPHS[c][0] + gap)), fit = (s1 - s0) / (h * (adv.reduce((a, b) => a + b, 0) - gap))
  let u = 0
  ;[...text].forEach((c, i) => { if (c !== ' ') { const o = u; letter(part, c, weight, (a, b) => w.p(s0 + (o + a) * h * fit, z + b * h, d)) } u += adv[i] })
}

function build(fine: boolean) {
  const swatches = {
    brick: finish('red-brick', 0xb0705c),
    dark: finish('black-brick', 0x565a62),
    window: PALETTE.window,
    white: finish(fine ? 'white' : 'pale', fine ? 0xf0efeb : 0xebe7da),
    red: finish('sign-red', 0xcc2c49),
    gold: finish('sign-gold', 0xe2b13c),
    ...(fine ? {
      cream: finish('cream-plaster', 0xe5dfca),
      buff: finish('buff-brick', 0xdbc99e),
      stone: finish('limestone', 0xd3cfc6),
      barn: finish('faded-red-paint', 0xb9656a),
      steel: finish('grey-metal', 0xa9afb5),
      lantern: finish('neon-lantern', 0xfff0d2),
    } : {}),
  }
  const k = new Kit(swatches, 'brick', fine)
  const m = (name: string, low: string) => (fine ? name : low)
  const CREAM = m('cream', 'white'), BUFF = m('buff', 'white'), STONE = m('stone', 'white'), BARN = m('barn', 'red')
  const rect = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
  const N = k.wall([X, Y], [-X, Y]), W = k.wall([-X, Y], [-X, -Y]), S = k.wall([-X, -Y], [X, -Y]), E = k.wall([X, -Y], [X, Y])

  // ---- Body
  for (const w of [N, W, S]) { w.rect('brick', 0, w.L, GROUND, TOP - 0.35); w.rect('white', 0, w.L, TOP - 0.35, TOP - 0.15) }
  E.rect(CREAM, 0, E.L, GROUND, TOP - 0.15)
  k.roof(rect(-X, X, -Y, Y), TOP, DECK, 0.45, 'white', 0.15, 'white')
  N.rect(CREAM, 0, N.L, GROUND, PLASTER, 0.03)
  W.rect(CREAM, 0, 12.3, GROUND, PLASTER, 0.03)

  /** A window, or in the detail model its white frame and panes. */
  const glaze = (w: Wall, a: number, b: number, z0: number, z1: number, cols = 0, rows = 1, d = 0.03) => {
    if (!fine) { w.rect('window', a, b, z0, z1, d); return }
    const n = cols || Math.max(1, Math.round((b - a) / 0.55)), g = 0.07, pw = (b - a - g) / n, ph = (z1 - z0 - g) / rows
    w.rect('white', a, b, z0, z1, d)
    for (let i = 0; i < n; i++) for (let j = 0; j < rows; j++) w.rect('window', a + g + i * pw, a + (i + 1) * pw, z0 + g + j * ph, z0 + (j + 1) * ph, d + 0.02)
  }
  /** One row of windows with black brick between them. */
  const band = (w: Wall, k0: number, from: number, to: number, spans: Span[]) => {
    w.rect('dark', from, to, row(k0), row(k0) + ROW, 0.015)
    for (const [a, b] of spans) glaze(w, a, b, row(k0), row(k0) + ROW)
  }
  const wide = (cs: number[], h = 0.75): Span[] => cs.map((c) => [c - h, c + h])

  // ---- West Main Street
  for (let r = 0; r < 6; r++) {
    const mid = r > 0 && r < 5
    band(N, r, 0, 9.3, mid ? [[0.8, 4], [4.9, 6.6], [7.6, 9.3]] : [[0.75, 2.2], [2.9, 4.3], [7.9, 9.3]])
    band(N, r, 25, 53.8, mid
      ? [...wide([25.7, 29.05, 32.7, 35.8, 39.5, 42.95], 0.72), [45.4, 47], [48, 49.7], [50.6, 53.8]]
      : [...wide([25.7, 29.05, 32.7, 35.8, 39.5, 42.95, 46.4], 0.72), [50.4, 51.8], [52.4, 53.8]])
    band(N, r, 61.6, N.L, [[61.6, 63.1]])
    // Duke Street: one spacing on every storey.
    band(W, r, 0, W.L, wide([4.6, 9.15, 14.15, 16.75, 19.8, 23.75, 29.1, 35.1, 41.2, 46.6, 50.45, 53.7, 56.65, 61.4, 66.8]))
    if (!r) continue
    band(S, r, 0, 5.35, [[3.8, 5.35]])
    band(S, r, 12.9, 41.7, [...(mid ? [[12.9, 16.2], [17, 18.9], [19.7, 21.5]] : [[12.9, 14.4], [15, 16.5], [19.7, 21.2]]) as Span[], ...wide([23.8, 27.15, 30.65])])
    if (fine) for (const c of [34.05, 37.55, 40.95]) S.rect('dark', c - 0.78, c + 0.78, row(r), row(r) + ROW, 0.04)
    band(S, r, 57.3, S.L, mid ? [[57.3, 59.1], [60, 61.7], [62.7, 65.95]] : [[57.3, 58.8], [62.3, 63.8], [64.4, 65.95]])
    const z = 11.1 + 4.88 * (r - 1)
    if (fine) { S.rect('white', 43.5, 45.65, z, z + 2.7, 0.03); S.rect('steel', 43.57, 45.58, z + 0.07, z + 2.63, 0.05) } else S.rect('white', 43.5, 45.65, z, z + 2.7, 0.03)
    glaze(S, 53.3, 55.45, z, z + 2.7, 3, 2)
  }

  // ---- The stair and lift towers, their strips of buff brick and glass block
  const tower = (x0: number, x1: number, y0: number, y1: number, top: number) => {
    k.parts.brick.loft([DECK, top - 0.35].map((z) => rect(x0, x1, y0, y1).map(([x, y]) => [x, y, z] as V3)))
    k.parts.white.loft([top - 0.35, top - 0.15].map((z) => rect(x0, x1, y0, y1).map(([x, y]) => [x, y, z] as V3)))
    k.roof(rect(x0, x1, y0, y1), top, top - 0.4, 0.35, 'white', 0.15, 'white')
  }
  tower(8.7, 24.2, 29.3, Y, 43.2); tower(-28.2, -20.8, 19.4, Y, 38.7)
  tower(7.6, 23.6, -Y, -25, 44.5); tower(-28.2, -20.8, -Y, -19.1, 38.8)
  // The towers' street faces stand in the plane of the walls: hide the parapet's lip in front of them.
  for (const [w, a, b, top] of [[N, 9.5, 25, 42.85], [N, 54.5, 61.9, 38.35], [S, 41.3, 57.3, 44.15], [S, 5.5, 12.9, 38.45]] as const) w.block('brick', a, b, TOP - 0.4, top, -0.3, 0.012)

  const strip = (w: Wall, cols: Span[], z0: number, z1: number, rows: number[], solid: number, block = 'window') => {
    for (const [i, [a, b]] of cols.entries()) {
      w.rect(BUFF, a, b, z0, z1, 0.02)
      if (i !== solid) for (const r of rows) {
        w.rect(block, a, b, row(r), row(r) + ROW, 0.04)
        if (fine) for (const z of [row(r) - 0.14, row(r) + ROW]) w.rect('stone', a, b, z, z + 0.14, 0.045)
      }
    }
  }
  for (const [w, s] of [[N, 55.8], [S, 6.95]] as const) {
    strip(w, [[s, s + 1.15], [s + 1.65, s + 2.75], [s + 3.25, s + 4.4]], w === N ? PLASTER + 0.6 : 8.6, row(5) + ROW, w === N ? [0, 1, 2, 3, 4, 5] : [1, 2, 3, 4, 5], 1)
    if (fine) for (const c of [s + 0.55, s + 2.2, s + 3.85]) {
      w.rect('dark', c - 0.6, c + 0.6, 35.75, 36.95, 0.03)
      for (let i = 1; i < 4; i++) { w.rect('brick', c - 0.6, c + 0.6, 35.7 + i * 0.3, 35.8 + i * 0.3, 0.04); w.rect('brick', c - 0.65 + i * 0.3, c - 0.55 + i * 0.3, 35.75, 36.95, 0.04) }
    }
  }
  strip(S, [[47.1, 48.25], [48.65, 50.25], [50.65, 51.8]], 8.6, 39.3, [1, 2, 3, 4, 5, 6], -1)

  // The main entrance: a limestone frame over the portal, black marble round the doors.
  {
    const a = 14.55, b = 20.0, z0 = 10.4, z1 = 35.5, fr = 0.24
    N.block(STONE, a, b, z1, z1 + 0.35, 0, fr, true)
    N.block(STONE, a - 0.35, b + 0.35, z1 + 0.35, z1 + 0.8, 0, 0.6, true)
    strip(N, [[a + 0.42, a + 1.55], [a + 1.9, a + 3.55], [a + 3.9, a + 5.03]], z0, z1, [1, 2, 3, 4, 5], -1)
    for (const [p, q] of [[a, a + 0.42], [a + 1.55, a + 1.9], [a + 3.55, a + 3.9], [a + 5.03, b]]) N.block(STONE, p, q, z0, z1, 0, fr)
    const c = (a + b) / 2, d = 0.75
    for (const s of [-1, 1]) {
      const p = c + s * 3.4, q = c + s * 1.95, [lo, hi] = [Math.min(p, q), Math.max(p, q)]
      N.rect(STONE, lo, hi, GROUND, 9.9, d); N.cross(STONE, p, GROUND, 9.9, 0, d, s > 0)
      // The marble reveal slopes in to the doors.
      const u = c + s * 1.3, face = [N.p(q, GROUND, d), N.p(u, GROUND, 0.1), N.p(u, 8.05, 0.1), N.p(q, 8.8, d)] as const
      if (s < 0) k.parts.dark.quad(...face); else k.parts.dark.quad(face[1], face[0], face[3], face[2])
      if (fine) { const l = c + s * 1.62; for (const e of [-0.09]) k.wall(N.p(l - 0.12, 0).slice(0, 2) as XY, N.p(l + 0.12, 0).slice(0, 2) as XY).block('lantern', 0.12 + e, 0.12 - e, 2.5, 4.1, 0.3, 0.62, true) }
    }
    N.rect(STONE, c - 1.95, c + 1.95, 8.8, 9.9, d)
    k.parts.dark.quad(N.p(c - 1.3, 8.05, 0.1), N.p(c + 1.3, 8.05, 0.1), N.p(c + 1.95, 8.8, d), N.p(c - 1.95, 8.8, d))
    N.block(STONE, c - 3.75, c + 3.75, 9.9, 10.4, 0, d + 0.3, true)
    N.rect('window', c - 1.3, c + 1.3, 3.95, 8.05, 0.1)
    if (fine) { N.rect('steel', c - 1.3, c + 1.3, GROUND, 3.95, 0.1); for (const s of [-0.58, 0.58]) N.rect('window', c + s - 0.46, c + s + 0.46, GROUND + 0.35, 3.35, 0.13) } else N.rect('window', c - 1, c + 1, GROUND, 3.6, 0.12)
    if (fine) {
      // Two plaques beside the door, with their largest lines.
      N.block('dark', 10.4, 12.8, 2.75, 4.15, 0.03, 0.1, true); words(k.parts.buff, 'CHESTERFIELD', N, 10.75, 12.45, 3.05, 0.24, 0.12)
      N.block('gold', 21.4, 23.7, 2.75, 4.15, 0.03, 0.08, true); N.rect('cream', 21.48, 23.62, 2.83, 4.07, 0.1)
      words(k.parts.dark, 'LIGGETT & MYERS TOBACCO CO', N, 21.56, 23.54, 3.8, 0.16, 0.12); words(k.parts.dark, 'MANUFACTURERS', N, 21.9, 23.2, 3.35, 0.13, 0.12)
    }
  }

  // ---- Shop fronts in the plaster base, and their canopies
  const doors: [Wall, number, number, number, number][] = [[N, 1.5, 3.7, 0.95, 4], [N, 34.4, 37.6, 0.75, 3.5], [N, 47.7, 50.5, GROUND, 3.6], [N, 55.3, 59.5, GROUND, 3.4], [N, 61.7, 63.5, GROUND, 3.6], [W, 2.9, 5.3, 0.9, 3.5]]
  for (const [w, a, b, z0, z1] of doors) glaze(w, a, b, z0, z1, 0, fine ? 2 : 1, 0.05)
  for (const [w, a, b] of [[N, 0.4, 6], [N, 46.8, 51.2], [N, 54, 61], [W, 2.4, 7]] as const) w.block(STONE, a, b, 4, 4.2, 0, 1.5, true)
  if (fine) {
    for (const [a, b] of [[8.1, 9.6], [25, 26.5], [39.1, 40.6], [43, 44.5], [45, 46.4], [51.7, 53.2]]) glaze(N, a, b, 2.4, 3.8, 0, 1, 0.05)
    for (const [w, ss] of [[N, [1.25, 3.95, 47.3, 50.9, 54.9, 59.9]], [W, [2.6, 5.6]]] as const) for (const s of ss) w.block('lantern', s - 0.07, s + 0.07, 2.1, 3.6, 0.03, 0.18, true)
    for (const [a, b] of [[19.9, 21.9], [23.6, 26.2], [30.2, 32.1]]) W.rect('white', a, b, 1.3, 3.9, 0.03)
    N.rect('stone', 64.9, 66.1, 5.15, 5.6, 0.03)
    // Belts at the foot of the brick and under the coping.
    for (const w of [N, W]) w.block('brick', 0, w.L, PLASTER, PLASTER + 0.18, 0, 0.07, true)
    for (const [w, spans] of [[N, [[0, 9.5], [25, 54.5], [61.9, N.L]]], [W, [[0, W.L]]], [S, [[0, 5.5], [12.9, 41.3], [57.3, S.L]]]] as const) for (const [a, b] of spans) w.rect('dark', a, b, TOP - 0.75, TOP - 0.63, 0.02)
  }

  // ---- The alley side: cream, with the old painted sign
  E.rect(BARN, 0, E.L, 26.6, 34.1, 0.012)
  E.rect('white', 0, E.L, 26.35, 26.6, 0.014); E.rect('white', 0, E.L, 34.1, 34.35, 0.014)
  /** From the flattened photo: hundredths of a metre right of s = 61 and down from z = 34.4. */
  const mark = (px: number, py: number, d: number): V3 => E.p(61 + px / 100, 34.4 - py / 100, d)
  const oval = (mat: string, cx: number, cy: number, rx: number, ry: number, d: number, n = fine ? 28 : 12) => { const p = Array.from({ length: n }, (_, i) => mark(cx + rx * Math.cos((2 * Math.PI * i) / n), cy - ry * Math.sin((2 * Math.PI * i) / n), d)); for (let i = 1; i < n - 1; i++) k.parts[mat].tri(p[0], p[i], p[i + 1]) }
  const box = (mat: string, x0: number, x1: number, y0: number, y1: number, d: number) => k.parts[mat].quad(mark(x0, y1, d), mark(x1, y1, d), mark(x1, y0, d), mark(x0, y0, d))
  box('dark', 55, 755, 62, 755, 0.016)
  if (fine) {
    for (const [a, b, c, d] of [[78, 400, 90, 118], [78, 330, 136, 174], [78, 330, 192, 216], ...[[525, 562], [582, 622], [642, 680], [697, 736]].map(([a, b]) => [a, b, 82, 395]), ...[[80, 115], [137, 170], [192, 228], [248, 285]].map(([a, b]) => [a, b, 440, 736]), ...[[423, 458], [480, 515], [543, 572], [592, 628], [648, 684], [703, 736]].map(([a, b]) => [420, 736, a, b])]) box('buff', a, b, c, d, 0.02)
    oval('dark', 410, 405, 228, 310, 0.024)
  }
  oval(BUFF, 410, 405, 212, 292, 0.028); oval('dark', 410, 405, 158, 207, 0.032); oval(BUFF, 412, 400, 140, 145, 0.036); oval('dark', 405, 378, 62, 98, 0.04)
  if (fine) {
    oval('buff', 413, 495, 42, 42, 0.044, 16); oval('dark', 413, 495, 18, 18, 0.048, 12)
    ribbon(k.parts.buff, [[425, 528], [455, 556], [500, 572], [535, 558]], 34, (u, v) => mark(u, v, 0.044))
    const round = (text: string, at: Ribbon, up: number) => [...text].forEach((c, i) => {
      const [x, y] = at[i], nx = (x - 410) / 186 ** 2, ny = (y - 405) / 250 ** 2, l = Math.hypot(nx, ny), ux = (up * nx) / l, uy = (up * ny) / l, h = 42, w = GLYPHS[c][0]
      // Reader's right is a quarter turn clockwise from up, in the picture's y-down frame.
      letter(k.parts.dark, c, 0.17, (a, b) => mark(x + (-uy * (a - w / 2) + ux * (b - 0.5)) * h, y + (ux * (a - w / 2) + uy * (b - 0.5)) * h, 0.044))
    })
    round('CITYBLEND', [[307, 178], [333, 162], [357, 151], [391, 143], [459, 152], [492, 173], [523, 205], [552, 241], [576, 286]], 1)
    round('TRADEMARK', [[262, 578], [289, 614], [321, 644], [358, 660], [404, 667], [453, 660], [494, 641], [525, 613], [552, 577]], -1)
    const white = k.parts.white
    words(white, 'LIGGETT', E, 0.3, 6.8, 30.35, 2.75, 0.02, 0.15); words(white, '&', E, 7.9, 9.2, 30.35, 2.75, 0.02, 0.15); words(white, 'MYERS', E, 10.4, 19.7, 30.35, 2.75, 0.02, 0.15)
    words(white, 'TOBACCO', E, 21.2, 34.4, 30.35, 2.75, 0.02, 0.15); words(white, 'COMPANY', E, 35.7, 49.4, 30.35, 2.75, 0.02, 0.15)
    words(white, 'Quality Products', E, 3.6, 21.8, 28.0, 1.6, 0.02, 0.16); words(white, 'Quality People', E, 25.4, 42.4, 28.0, 1.6, 0.02, 0.16)
  }
  for (let r = 0; r < 5; r++) for (let i = 0; i < 9; i++) { const c = 62.6 - 6.71 * i, z = 30 - 4.88 * r; glaze(E, c - 1.6, c + 1.6, z, z + 2.25, 3, fine ? 2 : 1, fine ? 0.055 : 0.05) }

  // ---- The dock along the back, under its long roof
  k.box(rect(-34, 31, -39.4, -Y), 8.05, 8.5, 'white', 'white', true)
  for (let i = 0; i < 8; i++) { const x = -33.7 + i * 9.2; k.box(rect(x, x + 0.3, -39.2, -38.9), GROUND, 8.05, m('steel', 'dark')) }
  k.box(rect(-33.7, 30.8, -38.8, -Y), GROUND, 4.7, m('stone', 'white'))
  if (fine) { S.rect('dark', 0.4, 64, 4.7, 8.05, 0.02); E.block('white', 4.4, 11.2, 9, 9.25, 0, 3.4, true) }

  // ---- On the roof: the skylight over the atrium, the plant
  k.box(rect(-5.6, 14.6, -18.4, 17.3), DECK, 36.6, 'white')
  // Drawn in the dark finish, as `window` would light the whole roof at night.
  k.parts.dark.quad([-4.1, -16.7, 36.65], [13.1, -16.7, 36.65], [13.1, 15.8, 36.65], [-4.1, 15.8, 36.65])
  k.box(rect(-10.5, 7.6, -29.6, -25), DECK, 38.4, m('steel', 'white'), 'white')
  const tank: V3[][] = [[3.6, DECK], [3.6, 36], [3.1, 36.5]].map(([r, z]) => Array.from({ length: fine ? 20 : 12 }, (_, i) => { const t = (2 * Math.PI * i) / (fine ? 20 : 12); return [8.3 + r * Math.cos(t), 21.4 + r * Math.sin(t), z] as V3 }))
  k.parts.white.loft(tank); k.parts.white.cap(tank[2], true)
  k.box(rect(18.2, 24.6, -0.4, 8), DECK, 37.8, m('steel', 'white'))
  if (fine) {
    for (let i = 1; i < 18; i++) { const y = -16.7 + (i * 32.5) / 18; k.parts.white.quad([-4.1, y - 0.06, 36.7], [13.1, y - 0.06, 36.7], [13.1, y + 0.06, 36.7], [-4.1, y + 0.06, 36.7]) }
    for (let i = 0; i < 4; i++) k.box(rect(-18 + 2.6 * i, -16.2 + 2.6 * i, 24.4, 29.2), 35.4, 37.2, 'steel')
    for (const y of [1.7, 6]) { const c = Array.from({ length: 12 }, (_, i) => [21.4 + 1.6 * Math.cos((Math.PI * i) / 6), y + 1.6 * Math.sin((Math.PI * i) / 6), 37.84] as V3); k.parts.dark.cap(c, true) }
    glaze(k.wall([8.7, Y], [8.7, 29.3]), 1.3, 3.1, 38.6, 40.4, 3, 2)
  }

  // ---- The Chesterfield sign, facing Duke Street
  {
    const w = k.wall([-29.5, 13.9], [-29.5, -11.2]), L = 25.1, z0 = 38.65, H = 6.05, c = 12.53, r = 2.98, half = 2.84, t = 0.5, n = fine ? 16 : 8
    const at = (d: number) => (u: number, v: number) => w.p(u, z0 + v, d)
    const a0 = Math.asin(half / r), arch = Array.from({ length: n + 1 }, (_, i) => { const a = a0 - (2 * a0 * i) / n; return [c + r * Math.sin(a), H + 2.1 - r + r * Math.cos(a)] as [number, number] })
    const edge: [number, number][] = [[0, 0], [L, 0], [L, H], ...arch, [0, H]]
    w.rect('red', 0, L, z0, z0 + H); w.behind(m('steel', 'white'), 0, L, z0, z0 + H, -t)
    const mid: [number, number] = [c, H]
    arch.slice(1).forEach((p, i) => { const q = arch[i]; k.parts.red.tri(at(0)(...mid), at(0)(...q), at(0)(...p)); k.parts[m('steel', 'white')].tri(at(-t)(...mid), at(-t)(...p), at(-t)(...q)) })
    edge.forEach((p, i) => { const q = edge[(i + 1) % edge.length]; k.parts.red.quad(at(0)(...p), at(-t)(...p), at(-t)(...q), at(0)(...q)) })
    const d = 0.3
    ink(k.parts.white, fine ? NAME : NAME_LOW, at(fine ? d : 0.05)); ink(k.parts.gold, fine ? CROWN : CROWN_LOW, at(fine ? d : 0.05))
    if (fine) {
      ink(k.parts.white, SMALL, at(0.15))
      // The big letters are boxes with black sides.
      for (const l of [...NAME, ...CROWN]) l.forEach((p, i) => { const q = l[(i + 1) % l.length]; k.parts.dark.quad(at(0)(...p), at(0)(...q), at(d)(...q), at(d)(...p)) })
    }
    // The frame it stands on, braced back to the roof.
    const S1 = 'white', posts = fine ? 9 : 5
    for (let i = 0; i < posts; i++) {
      const s = 0.4 + (i * (L - 0.8)) / (posts - 1), q = 0.11
      w.block(S1, s - q, s + q, DECK, z0, -t, -t + 0.22); w.behind(S1, s - q, s + q, DECK, z0, -t)
      const foot = (z: number, o: number) => [w.p(s - q, z, o), w.p(s + q, z, o)]
      const [a, b] = foot(z0 + H * 0.8, -t), [e, f] = foot(DECK, -t - 5)
      k.parts[S1].quad(b, a, e, f); k.parts[S1].quad(a, b, f, e)
      if (fine && i + 1 < posts) { const g = s + (L - 0.8) / (posts - 1); for (const [p, r] of [[s, g], [g, s]]) { const l = [w.p(p, DECK, -0.3), w.p(p, DECK + 0.16, -0.3), w.p(r, z0, -0.3), w.p(r, z0 - 0.16, -0.3)] as const; k.parts.white.quad(l[0], l[3], l[2], l[1]); k.parts.white.quad(l[1], l[2], l[3], l[0]) } }
    }
  }

  for (const p of Object.values(k.parts)) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] -= GROUND
  return k.write('Chesterfield Building', `dur-chesterfield-building${fine ? '.detail' : ''}.glb`, 0, 0)
}

if (import.meta.main) { await build(false); await build(true) }
