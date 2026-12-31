/**
 * Triborough Bridge, Manhattan viaduct (1936) - procedural, CC0-1.0, no
 * textures. Low and detail models.
 * bun generators/nyc-triborough-bridge-manhattan-viaduct.ts
 *
 * West of the lift bridge: the loop down to Second Avenue, the ramps to 125th and
 * 126th Streets and the stub of the ramp to the Harlem River Drive, on steel
 * columns under arched beams.
 *
 * It stands flat on y = 0, `D0`, which is where the map puts it
 * (`tools/terrain.ts`), so every column and wall runs into the hill where the
 * ground is higher.
 *
 * Sources:
 * - OSM: the outline relation/5891266, whose edges the decks follow, and the
 *   roads under it, which no column or wall stands in.
 * - Lidar (USGS 3DEP NY_NewYorkCity, flown March–April 2014), every return within 14 m of the OSM
 *   outline, heights in m NAVD88.
 *   Measured: all decks every 12 m, the lamps.
 * - Photos (Wikimedia Commons), all evidence:
 *   - the steel columns, arched beams and brackets (Metropolitan Transportation Authority of the State of New York, CC BY 2.0):
 *     https://commons.wikimedia.org/wiki/File:RFK_Bridge_01_(6303545062).jpg
 *   - the ramps from the ground (Metropolitan Transportation Authority of the State of New York, CC BY 2.0):
 *     https://commons.wikimedia.org/wiki/File:New_beam_support_(6192318199).jpg
 *   - the loop from the air (HAER, 1991) (Lowe, Jet, Public domain):
 *     https://commons.wikimedia.org/wiki/File:MANHATTAN_APPROACH_TO_TRIBOROUGH_LIFT_BRIDGE._EXCHANGE-TOLL_PLAZA_IN_BACKGROUND._-_Triborough_Bridge,_Passing_through_Queens,_Manhattan_and_the_Bronx,_Queens_(subdivision),_Queens_HAER_NY,41-QUE,2-25.tif
 * - Estimated: the columns' places, 16 to 20 m apart and clear of the streets;
 *   the height of the Harlem River Drive ramp, opened after the lidar was flown.
 */
import { approaches, newKit, save, type BentKind, type Row } from './nyc-triborough-bridge'

/** NAVD88 height of y = 0, where the map stands the model. */
const D0 = 1.97
/** The model's origin in the survey's frame, metres east and north of -73.9243, 40.7874. */
const SITE = { e: -515, n: 1530, d0: D0 }

/**
 * The decks as surveyed, a row about every 12 m: the left edge's east and north,
 * the right edge's, the road's height at the left, the middle and the right
 * (m NAVD88), and 1 where another deck joins on at the left or the right.
 */
const DECKS: Record<string, Row[]> = {
  'm-fan': [
    [-420, 1492, -415.1, 1521.7, 17.56, 17.61, 17.27, 0, 0], [-431.2, 1498.3, -425, 1528.5, 17.13, 17.2, 16.8, 0, 0], [-442.7, 1504.2, -434.2, 1536.3, 16.69, 16.74, 16.32, 0, 0], [-456.6, 1509, -443.7, 1546.2, 16.12, 16.21, 15.74, 0, 0],
    [-469.2, 1511.9, -452, 1555, 15.63, 15.74, 15.28, 0, 1],
  ],
  'm-north': [
    [-463, 1544.4, -455, 1560, 15.37, 15.33, 15.23, 0, 0], [-471.9, 1554.6, -464.5, 1566.5, 14.89, 15, 14.9, 0, 1], [-479.6, 1563.3, -472.9, 1574.3, 14.61, 14.76, 14.82, 0, 1], [-489.5, 1572.7, -482.4, 1583.9, 14.42, 14.62, 14.67, 0, 0],
    [-498.3, 1580.2, -491.2, 1591.1, 14.29, 14.48, 14.52, 0, 0], [-507.9, 1586.8, -500.8, 1597.6, 14.17, 14.34, 14.38, 0, 0], [-517.8, 1592.9, -512.3, 1604.5, 14.07, 14.17, 14.16, 0, 0], [-529.6, 1599.5, -524, 1611, 13.81, 13.84, 13.77, 0, 0],
    [-539.8, 1605.2, -534, 1616.6, 13.47, 13.45, 13.32, 0, 0], [-549.9, 1610.9, -544.1, 1622.2, 12.96, 12.91, 12.8, 0, 0], [-561.7, 1617.6, -555.8, 1628.8, 12.37, 12.34, 12.18, 0, 0], [-571.9, 1623.3, -565.9, 1634.4, 11.81, 11.77, 11.64, 0, 0],
    [-583.7, 1629.9, -577.6, 1640.9, 11.22, 11.18, 11.02, 0, 0], [-593.8, 1635.6, -587.6, 1646.5, 10.77, 10.75, 10.6, 0, 0],
  ],
  'm-stub': [
    [-462, 1566, -451, 1556, 15.9, 15.9, 15.9, 0, 0], [-465, 1568.2, -460.5, 1569.7, 15.47, 15.47, 15.47, 1, 0], [-473.5, 1575.3, -467.1, 1579.4, 15.05, 15.05, 15.05, 1, 0], [-478.9, 1583.6, -472.2, 1588, 14.62, 14.62, 14.62, 0, 0],
    [-485, 1593, -477, 1596.8, 14.2, 14.2, 14.2, 0, 0],
  ],
  'm-loop': [
    [-474.2, 1526.2, -463, 1544.4, 15.39, 15.55, 15.4, 1, 0], [-482.9, 1530.9, -471.7, 1549.2, 15.24, 15.45, 15.24, 0, 0], [-491.5, 1535.6, -480.4, 1554.1, 15.26, 15.47, 15.26, 0, 0], [-499.1, 1539.7, -490.8, 1559.9, 15.47, 15.68, 15.53, 0, 0],
    [-505.6, 1543.3, -501.2, 1565.7, 15.69, 16.13, 15.95, 0, 0], [-512.2, 1546.7, -511.7, 1571.5, 15.9, 16.15, 16.36, 0, 0], [-519.1, 1549.3, -522, 1577.5, 16.11, 16.33, 16.55, 0, 0], [-526.2, 1551.5, -532.4, 1583.4, 16.4, 16.7, 16.56, 0, 0],
    [-533.5, 1552.9, -542.7, 1589.4, 16.71, 17.13, 16.92, 0, 0], [-542.1, 1552.5, -554.6, 1595.1, 17.12, 17.19, 17.19, 0, 0], [-549.4, 1551.2, -566.8, 1601.6, 17.44, 17.61, 17.29, 0, 0], [-555.8, 1547.7, -574, 1590.1, 17.66, 18, 17.28, 0, 0],
    [-562.3, 1544, -579.9, 1579.8, 17.73, 18.01, 17.29, 0, 0], [-568.2, 1539.6, -586.1, 1567.3, 17.65, 17.89, 17.29, 0, 0], [-570.3, 1536.6, -590.4, 1554.2, 17.62, 17.73, 18.13, 0, 0], [-574, 1530.2, -596, 1543.6, 17.37, 17.56, 17.82, 0, 0],
    [-576.7, 1522.2, -600.9, 1530.6, 16.95, 17.5, 17.42, 0, 0], [-577.6, 1514.8, -603.1, 1518.9, 16.61, 17.26, 17.05, 0, 0], [-577.5, 1507.5, -603.6, 1507.1, 16.24, 16.97, 16.67, 0, 0], [-576.5, 1500.1, -601.1, 1495.4, 15.87, 16.42, 16.28, 0, 0],
    [-573.6, 1493.4, -598, 1483.9, 15.5, 16.02, 15.94, 0, 0], [-570.2, 1486.8, -592.4, 1473.4, 15.13, 15.71, 15.57, 0, 0], [-566.5, 1480.5, -585.2, 1463.9, 14.81, 15.56, 15.22, 0, 0], [-560.1, 1474.7, -574.9, 1454.6, 14.48, 15.06, 14.79, 0, 0],
    [-554.5, 1469.9, -564.9, 1448.2, 14.26, 14.68, 14.37, 0, 0], [-548, 1466.3, -554.3, 1442.7, 14.02, 14.15, 13.92, 0, 0], [-541.5, 1462.8, -544, 1436.6, 13.71, 13.89, 13.49, 0, 0],
  ],
  'm-south': [
    [-469.2, 1511.9, -474.2, 1526.2, 15.56, 15.53, 15.41, 0, 1], [-482.3, 1514.2, -484.6, 1528.1, 15.11, 15.08, 14.95, 0, 0], [-493.6, 1515.7, -493.6, 1529.7, 14.71, 14.69, 14.55, 0, 0], [-506.7, 1518.2, -504, 1532, 14.26, 14.21, 14.11, 0, 0],
    [-517.8, 1520.8, -512.8, 1534.3, 13.86, 13.84, 13.7, 0, 0], [-530.2, 1525.4, -522.9, 1537.8, 13.33, 13.37, 13.3, 0, 0], [-542.1, 1531.4, -532.7, 1541.8, 12.89, 12.92, 12.82, 0, 0], [-552.2, 1536.8, -540.7, 1546.1, 12.35, 12.45, 12.48, 0, 0],
    [-563.9, 1543.1, -550.1, 1551.1, 11.76, 12.04, 11.93, 0, 0],
  ],
  'm-west': [
    [-589.2, 1556.5, -585, 1570.9, 11.1, 11.27, 11.3, 0, 0], [-601.6, 1563.8, -596.6, 1577.4, 10.94, 11.1, 11.13, 0, 0], [-612.4, 1570.2, -606.7, 1583.1, 10.76, 10.87, 10.88, 0, 0], [-624.7, 1577.5, -618.2, 1589.6, 10.33, 10.39, 10.38, 0, 0],
  ],
}
/** What stands under each deck: [station, columns' places across]. */
const BENTS: Record<string, [BentKind, number[][]]> = {
  'm-fan': ['steel', [[0.8, 0.08, 0.5, 0.92], [1.77, 0.08, 0.36, 0.64, 0.92], [3.61, 0.36, 0.64, 0.92]]],
  'm-north': ['steel', [[0.97, 0.88], [5.31, 0.12, 0.88], [7.12, 0.12, 0.88], [8.76, 0.12, 0.88], [10.24, 0.12, 0.88], [11.42, 0.12, 0.88]]],
  'm-stub': ['steel', [[1.56, 0.12, 0.88]]],
  'm-loop': ['steel', [[3.4, 0.08, 0.5, 0.92], [7.03, 0.08, 0.36, 0.92], [8.92, 0.08, 0.36, 0.92], [10.79, 0.29, 0.5, 0.71], [12.73, 0.08], [14.78, 0.08, 0.5, 0.92], [16.59, 0.08, 0.5, 0.92], [18.56, 0.08, 0.5, 0.92], [20.53, 0.08, 0.5, 0.92], [22.43, 0.08, 0.5, 0.92], [24.31, 0.08, 0.5, 0.92]]],
  'm-south': ['steel', [[1.39, 0.12, 0.88], [2.31, 0.12, 0.88], [4.29, 0.12, 0.88], [5.88, 0.12, 0.88], [7.61, 0.12, 0.88]]],
  'm-west': ['steel', [[1.68, 0.12, 0.88], [2.44, 0.12, 0.88]]],
}
/** Street lamps, from the lidar: east, north, deck, height over it, the arms' direction, their reach. */
const LAMPS: [number, number, string, number, number, number][] = [
  [-421.9, 1520.7, 'm-fan', 7.8, 32, 3.1], [-460, 1513.1, 'm-fan', 7.7, 18, 3.1], [-582.4, 1639.6, 'm-north', 7.7, 28, 2.8], [-508.2, 1598.2, 'm-north', 8, 32, 3.7],
  [-558.3, 1625.4, 'm-north', 7.7, 20, 3], [-463.7, 1547.8, 'm-north', 8.1, 43, 3.9], [-465.7, 1562.7, 'm-north', 7.9, 52, 3.7], [-485, 1582.2, 'm-north', 8, 39, 3.7],
  [-516.5, 1560, 'm-loop', 8.1, 22, 6.4], [-488.2, 1546, 'm-loop', 7.7, 28, 6.8], [-561.4, 1559.5, 'm-loop', 7.8, 158, 7], [-538.9, 1565.2, 'm-loop', 8, 176, 6.5],
  [-578.3, 1546.6, 'm-loop', 8.1, 131, 6.4], [-583, 1480.1, 'm-loop', 7.7, 57, 6.6], [-590.2, 1501.6, 'm-loop', 7.9, 77, 6.7], [-589.8, 1525.6, 'm-loop', 7.7, 105, 5.8],
  [-491.3, 1518.8, 'm-south', 8, 9, 3.5], [-544.2, 1537.2, 'm-south', 8.1, 26, 2.7], [-520.4, 1525.4, 'm-south', 7.7, 21, 3.2], [-592.9, 1563.4, 'm-west', 7.8, 28, 3.2],
]

if (import.meta.main) for (const detail of [false, true]) {
  const k = newKit(detail)
  approaches(k, { decks: DECKS, bents: BENTS, lamps: LAMPS, site: SITE, shallow: { 'm-loop': [8, 15] } }, { 'm-loop': [false, true], 'm-west': [false, true], 'm-north': [false, true], 'm-stub': [false, true], 'm-south': [false, true] })
  await save('nyc-triborough-bridge-manhattan-viaduct', 'Triborough Bridge, Manhattan viaduct', k, {
    frame: 'Y up, -Z north, +X east, metres; origin inside the loop at East 125th Street', bearing: 0, elevation: 0,
  })
}
