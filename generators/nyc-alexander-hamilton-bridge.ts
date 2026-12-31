/**
 * Alexander Hamilton Bridge (1963), Interstate 95 over the Harlem River - procedural,
 * CC0-1.0, no textures. Low and detail models. bun generators/nyc-alexander-hamilton-bridge.ts
 *
 * OSM's man_made=bridge outline, way/848668096, 217 m: the arch span, its two piers, and the
 * first approach span at each end as far as the outline runs, with the one viaduct bent
 * (y = 106) inside it. The viaducts and interchange ramps beyond are other outlines
 * (way/1300664653, way/1300664654 and more) and stay the map's.
 *
 * The road surfaces are the map's. Frame: x across (south positive), y along toward the
 * Bronx, z up, metres; origin on the axis near the crown. Bearing 107.80, fitted to the
 * deck's lidar edges in the map's mercator frame (rms 0.1 m). y = 0 is the lowest ground it
 * stands on, 1.1 m NAVD88; the river is 2.2 m lower.
 *
 * Measured, NOAA Digital Coast survey 9306 (2017 NYC Topobathy Lidar, GPS times here 4 to 16
 * May 2017; https://noaa-nos-coastal-lidar-pds.s3.amazonaws.com/entwine/geoid18/9306/),
 * read against USGS NY_NewYorkCity (flown March-April 2014), which agrees within 0.13 m:
 * - both roadways, their crowns and parapets; deck width; the Bronx pier's gantry blocks
 *   (32.2 m); lamp posts; both gantries; the ground, the drive and its retaining wall.
 * Solved from the photo taken off the Washington Bridge (camera found from ten lamp posts and
 *   parapet points in the lidar, 3 px of 4032): the ribs' upper and lower edges, fitted to
 *   0.1 and 0.2 m; 16 lines of columns 9.65 m apart; the fascia's foot. The ribs' distance from
 *   the axis (17.6 and 4 m) comes from the column spacing and a photo from below.
 * Published (Wikipedia): main span 555 ft (piers here 166 m apart), 103 ft clear.
 * Estimated: rib width, bracing, floor beams, girders, pier shafts, the bent at y = 106 (from the High Bridge photo, within 1.5 m).
 * Left out: safety rails along the ribs, sign lettering, a bent at the Manhattan end that no
 * photo shows for the trees.
 * Night: no openly licensed night photo was found; only the street lamps are lit.
 *
 * Photos (Wikimedia Commons, https://commons.wikimedia.org/wiki/File:...), evidence:
 * - 2024-05-30_13_45_41_View_south_along_the_Harlem_River_from_the_Washington_Bridge_along_the_border_of_Manhattan_and_the_Bronx_in_New_York_City,_New_Yor,
 *   Famartin, CC BY-SA 4.0: the arch from the Washington Bridge, camera solved and compared;
 * - 2024-05-30_12_51_23_View_north_along_the_Harlem_River_from_the_High_Bridge_along_the_border_of_Manhattan_and_the_Bronx_in_New_York_City,_New_York.jpg,
 *   Famartin, CC BY-SA 4.0: the arch from the High Bridge, camera solved and compared;
 * - Alexander_Hamilton_Bridge_20090530-jag9889.jpg,
 *   Jag9889, CC BY-SA 4.0: from the river;
 * - Alexander_Hamilton_Bridge_from_river_jeh.jpg,
 *   Jim.henderson at English Wikipedia, CC BY-SA 3.0: whole span;
 * - Hamilton_Br_Circle_Line_boat_jeh.JPG,
 *   Jim.henderson, Public domain: ribs, bracing and Bronx pier;
 * - Hamilton_Br_Harlem_bottom_jeh.JPG,
 *   Jim.henderson, Public domain: under the ribs;
 * - Under_Hamilton_Br_Harlem_jeh.JPG,
 *   Jim.henderson, Public domain: pier shafts and columns;
 * - Bridge_Park_south.jpg,
 *   Doodle77, CC BY-SA 4.0: pier, gantry block and parapet;
 * - Hambritrafficjeh.jpg,
 *   User:Jim.henderson, Public domain: from the ramps;
 * Look-only: none.
 */
import { Part, type V3 } from './mesh'
import { finish } from './palette'
import { bead, groundAt, piecewise, stations, type GroundGrid } from './bridge-kit'
import { poly } from './nyc-triborough-bridge'
import { ACROSS, ALONG, DOWN, UP, bar, plate, writeLevel } from './nyc-henry-hudson-bridge'
import { Arc, pier, rib, run } from './nyc-high-bridge'

const STEEL = finish('steel', 0x93a9b9), SHADE = finish('steel-shade', 0x6b7e8c), CONCRETE = finish('concrete', 0xcbc3b3), SIGN = finish('sign-green', 0x6d9a83), LAMP = { name: 'lamp', color: 0x93a9b9 }
type Kit = { steel: Part; shade: Part; stone: Part; sign: Part; lamp: Part; detail: boolean }

/** y = 0 is the lowest ground the bridge stands on, 1 m NAVD88 on the Bronx shore; the river is 2.1 m lower. */
const W = -1.1
/** The two roadways (NAVD88, lidar 2017), as heights along the bridge. */
const line = (s: string) => piecewise(s.split(' ').map((v) => v.split(':').map(Number) as [number, number]).map(([y, z]) => [y, z + W]))
const NORTH = line('-127:34.95 -107:35.28 -88:35.74 -69:36.12 -49:36.44 -30:36.64 -10:36.74 9:36.74 19:36.69 38:36.53 58:36.27 77:35.9 97:35.47 116:35.02')
const SOUTH = line('-127:34.85 -107:35.27 -91:35.68 -72:36.09 -53:36.41 -33:36.62 -14:36.74 5:36.76 24:36.67 42:36.49 61:36.21 80:35.84 98:35.44 116:35')
/** Each roadway has its crown some 10 m from the middle and falls 0.15 m to either side. */
const deck = (x: number, y: number) => piecewise([[-10, NORTH(y)], [9, SOUTH(y)]])(x) - 0.0014 * (Math.abs(x) - 10) ** 2

/** The map's terrain on both banks, metres over y = 0. Columns are x = -24, -22, ... 24. */
const GROUND: Record<string, GroundGrid> = {
  west: { y0: -90, x0: -24, step: 2, z: [
    [13.2, 11.9, 11.8, 11.8, 11.8, 11.8, 11.9, 11.9, 11.9, 11.9, 11.9, 11.9, 11.9, 11.9, 11.9, 12, 11.9, 12, 11.9, 11.8, 11.8, 11.6, 11.5, 11.2, 10.6],
    [10.8, 9.5, 9.5, 9.5, 9.5, 9.5, 9.5, 9.5, 9.5, 9.5, 9.4, 9.5, 9.5, 9.4, 9.4, 9.3, 9.2, 9.2, 9, 9, 8.9, 9.1, 9.8, 9.8, 8.3],
    [8, 7.3, 7.2, 7.1, 7.1, 7.1, 7, 7, 7, 6.7, 6.8, 6.7, 6.5, 6.5, 6.4, 6.2, 6.2, 6.1, 5.9, 5.9, 5.8, 5.8, 6.6, 5.9, 5],
    [6.2, 6, 5.9, 5.7, 5.7, 5.6, 5.5, 5.5, 5.3, 5.3, 5.2, 5.1, 5, 5, 4.8, 4.8, 4.7, 4.6, 4.5, 4.5, 4.4, 4.4, 4.3, 4, 4],
    [5.8, 5.6, 5.5, 5.4, 5.3, 5.2, 5.1, 5, 5, 4.9, 4.8, 4.7, 4.7, 4.6, 4.5, 4.5, 4.4, 4.3, 4.3, 4.2, 4.2, 4.1, 4.1, 3.9, 3.8],
    [5.4, 5.2, 5.1, 5.1, 5, 4.9, 4.8, 4.8, 4.7, 4.7, 4.6, 4.5, 4.5, 4.4, 4.4, 4.3, 4.3, 4.2, 4.2, 4.1, 4.1, 4, 3.9, 3.8, 3.7],
    [5.1, 4.9, 4.9, 4.8, 4.7, 4.7, 4.7, 4.6, 4.5, 4.5, 4.4, 4.4, 4.3, 4.2, 4.2, 4.2, 4.1, 4, 4, 3.9, 3.9, 3.8, 3.8, 3.7, 3.6],
    [4.8, 4.7, 4.6, 4.6, 4.5, 4.5, 4.4, 4.3, 4.3, 4.3, 4.2, 4.2, 4.1, 4.1, 4, 3.9, 3.9, 3.8, 3.8, 3.7, 3.7, 3.7, 3.6, 3.6, 3.6],
    [4.5, 4.5, 4.5, 4.5, 4.4, 4.4, 4.3, 4.3, 4.2, 4.1, 4.1, 4, 4, 3.9, 3.9, 3.9, 3.8, 3.7, 3.7, 3.7, 3.6, 3.5, 3.4, 3.4, 3.3],
    [4.3, 4.3, 4.4, 4.4, 4.4, 4.3, 4.3, 4.3, 4.2, 4.1, 4.1, 4, 4, 3.9, 3.9, 3.8, 3.8, 3.7, 3.7, 3.6, 3.5, 3.4, 3.3, 3.2, 3.1],
    [4.1, 4.1, 4.2, 4.3, 4.3, 4.3, 4.2, 4.2, 4.2, 4.1, 4, 4, 3.9, 3.9, 3.8, 3.8, 3.7, 3.7, 3.6, 3.6, 3.5, 3.3, 3.2, 3.2, 3.1],
  ] },
  east: { y0: 72, x0: -24, step: 2, z: [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0.2, 0.2, 0.6, 0.6, 0.7, 1, 0.9, 1, 1.2, 1.2, 1.2, 1.1, 1.1, 1.2, 1.2],
    [0.2, 0.3, 0.4, 0.5, 0.7, 0.7, 0.8, 0.9, 0.9, 1, 1, 1, 1.1, 1.1, 1.2, 1.2, 1.2, 1.2, 1.2, 1.2, 1.2, 1.2, 1.1, 1.2, 1.2],
    [1.3, 1.2, 1.1, 1.1, 1, 1, 1.1, 1.1, 1.1, 1.1, 1.1, 1.1, 1.1, 1.1, 1.2, 1.2, 1.3, 1.2, 1.3, 1.3, 1.2, 1.2, 1.3, 1.3, 1.3],
    [1.6, 1.5, 1.3, 1.2, 1.1, 1.2, 1.1, 1.1, 1.1, 1.1, 1.1, 1.1, 1.1, 1.2, 1.2, 1.2, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.4, 1.4],
    [1.7, 1.5, 1.4, 1.3, 1.2, 1.2, 1.2, 1.2, 1.2, 1.2, 1.2, 1.2, 1.2, 1.2, 1.2, 1.3, 1.3, 1.4, 1.4, 1.3, 1.3, 1.3, 1.4, 1.4, 1.4],
    [1.7, 1.6, 1.4, 1.4, 1.3, 1.3, 1.2, 1.2, 1.2, 1.2, 1.2, 1.2, 1.2, 1.2, 1.3, 1.3, 1.3, 1.4, 1.4, 1.4, 1.4, 1.4, 1.5, 1.5, 1.5],
    [1.8, 1.6, 1.5, 1.4, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.4, 1.4, 1.4, 1.5, 1.5, 1.5, 1.6, 1.5, 1.5],
    [1.7, 1.6, 1.5, 1.4, 1.4, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.4, 1.4, 1.4, 1.5, 1.5, 1.5, 1.6, 1.6, 1.6],
    [1.7, 1.6, 1.5, 1.4, 1.4, 1.4, 1.4, 1.4, 1.4, 1.4, 1.4, 1.4, 1.4, 1.4, 1.4, 1.4, 1.4, 1.4, 1.5, 1.5, 1.5, 1.6, 1.8, 1.7, 1.7],
    [1.7, 1.6, 1.5, 1.4, 1.4, 1.5, 1.4, 1.5, 1.5, 1.4, 1.5, 1.5, 1.4, 1.4, 1.5, 1.4, 1.4, 1.5, 1.5, 1.5, 1.6, 1.7, 1.8, 1.8, 1.7],
    [1.7, 1.6, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.6, 1.7, 1.7, 1.7, 1.7],
    [1.6, 1.6, 1.5, 1.6, 1.6, 1.6, 1.6, 1.6, 1.5, 1.5, 1.5, 1.5, 1.6, 1.5, 1.5, 1.6, 1.5, 1.5, 1.6, 1.5, 1.6, 1.7, 1.7, 1.7, 1.7],
    [1.6, 1.6, 1.6, 1.6, 1.6, 1.6, 1.6, 1.6, 1.6, 1.6, 1.6, 1.6, 1.6, 1.6, 1.6, 1.6, 1.6, 1.6, 1.6, 1.6, 1.6, 1.6, 1.6, 1.7, 1.7],
    [1.7, 1.7, 1.7, 1.7, 1.7, 1.7, 1.7, 1.7, 1.7, 1.7, 1.7, 1.7, 1.7, 1.7, 1.7, 1.7, 1.7, 1.7, 1.7, 1.7, 1.7, 1.6, 1.7, 1.7, 1.7],
    [1.7, 1.7, 1.7, 1.7, 1.7, 1.7, 1.7, 1.7, 1.7, 1.7, 1.7, 1.7, 1.8, 1.7, 1.7, 1.8, 1.7, 1.7, 1.8, 1.7, 1.7, 1.7, 1.7, 1.7, 1.7],
    [1.7, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.7],
    [1.7, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.9, 2, 1.9],
    [1.7, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.9, 1.8, 1.8, 1.9, 1.8, 1.9, 1.9, 1.9],
    [1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.9, 1.8, 1.9, 1.9, 1.8, 1.9, 1.9, 1.9, 1.8, 1.8],
  ] },
}
const ground = (x: number, y: number) => Math.max(0, groundAt(GROUND[y < -100 + 100 ? 'west' : 'east'], x, y))


const S = -108.2, N = 108.4, C = -1                      // the ends of the outline; the middle between the piers
const PIERS = [-84, 82], PANEL = 9.65
const RIBS = [-17.6, -4, 4, 17.6], PAIRS: [number, number][] = [[-17.6, -4], [4, 17.6]], HALF = 0.55
const ARC = new Arc(C, 34.8 + W, 128.2, 76.8, (u) => 2.26 + 1.25 * (u / 70) ** 2)
const COLS = Array.from({ length: 16 }, (_, i) => C + (i - 7.5) * PANEL)
const EDGE = 21.35, SHELL = 1.2, BEAM = 2.3

function arch(k: Kit) {
  const d = k.detail, st = k.steel, sh = k.shade
  for (const x of RIBS) {
    const e = Math.abs(x) > 10 ? Math.sign(x) : -Math.sign(x), o = x + e * HALF
    rib(st, sh, ARC, x - e * HALF, o, d ? 40 : 18, { lip: d ? 0.14 : 0 })
    // Longitudinal stiffeners draw three lines round the webs.
    const ts = stations(-ARC.T, ARC.T, (2 * ARC.T) / (d ? 40 : 18))
    for (const f of d ? [0.25, 0.5, 0.75] : Math.abs(x) > 10 ? [0.5] : []) for (let i = 0; i + 1 < ts.length; i++) { const [a, b] = [ts[i], ts[i + 1]], w = d ? 0.07 : 0.16, X = o + e * 0.09; poly(sh, [ARC.at(X, a, ARC.d(a) * f - w), ARC.at(X, b, ARC.d(b) * f - w), ARC.at(X, b, ARC.d(b) * f + w), ARC.at(X, a, ARC.d(a) * f + w)], [e, 0, 0]); if (d) poly(sh, [ARC.at(o, a, ARC.d(a) * f + w), ARC.at(o, b, ARC.d(b) * f + w), ARC.at(X, b, ARC.d(b) * f + w), ARC.at(X, a, ARC.d(a) * f + w)], DOWN) }
  }
  COLS.forEach((y, i) => {
    const f = ARC.top(y) - 0.05
    for (const x of RIBS) { const t = deck(x, y) - BEAM; if (t - f > 0.4) { if (d) bar(st, [x, y, f], [x, y, t], 0.62, 0.8, ACROSS); else bar(st, [x, y, f], [x, y, t], 0.7, 0.85, ACROSS) } }
    // Crossed frames between the paired columns.
    for (const [a, b] of PAIRS) {
      const t = deck(a, y) - BEAM, h = t - f
      if (h > 3.2) { const m = h > 13 ? 2 : 1; for (let j = 0; j < m; j++) { const [p, q] = [f + (h * j) / m, f + (h * (j + 1)) / m]; if (d) for (const s of [0, 1]) plate(sh, [s ? a : b, y, p + 0.3], [s ? b : a, y, q - 0.2], 0.24, ALONG); else if (i % 3 === 0) for (const s of [0, 1]) plate(sh, [s ? a : b, y, p + 0.3], [s ? b : a, y, q - 0.2], 0.4, ALONG); if (j && d) bar(sh, [a, y, p], [b, y, p], 0.34, 0.3, ALONG) } }
    }
  })
  // Between each pair of ribs: struts, and laterals that meet at the middle of the next strut.
  const n = 32, step = (2 * ARC.T - 0.02) / n
  for (let i = 0; i <= n; i += d ? 1 : 2) {
    const t = -ARC.T + 0.01 + i * step, u = t + step * (d ? 1 : 2), up: V3 = [0, Math.sin(t), Math.cos(t)]
    for (const [a, b] of PAIRS) for (const low of d ? [true, false] : [true]) {
      const D = (v: number) => (low ? ARC.d(v) - 0.25 : 0.25), m = (a + b) / 2
      if (d) bar(sh, ARC.at(a, t, D(t)), ARC.at(b, t, D(t)), 0.34, 0.34, ALONG); else plate(sh, ARC.at(a, t, D(t)), ARC.at(b, t, D(t)), 0.55, up)
      if (i < n) for (const x of [a, b]) plate(sh, ARC.at(m, t, D(t)), ARC.at(x, u, D(u)), d ? 0.36 : 0.5, up)
      if (d && low && i % 2 === 0) for (const x of [a, b]) plate(sh, ARC.at(x, t, D(t)), ARC.at(m, t, 0.25), 0.26, ALONG)
    }
  }
}

function deckwork(k: Kit) {
  const d = k.detail, st = k.steel, sh = k.shade, ys = [S, ...stations(-100, 100, d ? 10 : 20), N], z = deck
  run(sh, ys, -20.6, -0.45, 0, -0.45, z, UP); run(sh, ys, 0, -0.45, 20.6, -0.45, z, UP)
  run(sh, ys, -EDGE, -SHELL, 0, -SHELL, z, DOWN); run(sh, ys, 0, -SHELL, EDGE, -SHELL, z, DOWN)
  for (const e of [-1, 1]) {
    const n: V3 = [e, 0, 0], E = (_: number, y: number) => z(e * 20.6, y)
    run(st, ys, e * EDGE, -SHELL - 0.1, e * EDGE, -0.35, E, n)
    // The parapet: concrete, with sunk lines along its face.
    run(k.stone, ys, e * (EDGE + 0.12), -0.35, e * (EDGE + 0.12), 1.05, E, n); run(k.stone, ys, e * 20.62, -0.45, e * 20.95, 1.05, E, [-e, 0, 0]); run(k.stone, ys, e * 20.95, 1.05, e * (EDGE + 0.12), 1.05, E, UP); run(k.stone, ys, e * EDGE, -0.35, e * (EDGE + 0.12), -0.35, E, DOWN)
    if (d) for (const h of [0.1, 0.42, 0.74]) run(sh, ys, e * (EDGE + 0.14), h, e * (EDGE + 0.14), h + 0.07, E, n)
  }
  run(k.stone, ys, -0.36, -0.45, -0.2, 0.95, z, [-1, 0, 0]); run(k.stone, ys, 0.36, -0.45, 0.2, 0.95, z, ACROSS); run(k.stone, ys, -0.2, 0.95, 0.2, 0.95, z, UP)
  // Floor beams over every column, their brackets reaching out under the edge.
  for (const y of [...COLS, ...(d ? [-103, -96, -90, 89, 97, 106] : [])]) for (const e of [-1, 1]) {
    const q: V3[] = [[e * 0.8, y, z(0, y) - SHELL], [e * 21.2, y, z(e * 21, y) - SHELL], [e * 21.2, y, z(e * 21, y) - SHELL - 0.35], [e * 18.2, y, z(e * 18, y) - BEAM], [e * 3.4, y, z(e * 3, y) - BEAM], [e * 0.8, y, z(0, y) - SHELL - 0.4]]
    if (d) { for (const o of [-0.17, 0.17]) poly(sh, q.map(([x, v, h]) => [x, v + o, h]), [0, o, 0]); for (let i = 2; i < 5; i++) poly(sh, [[q[i][0], y - 0.3, q[i][2]], [q[i][0], y + 0.3, q[i][2]], [q[i + 1][0], y + 0.3, q[i + 1][2]], [q[i + 1][0], y - 0.3, q[i + 1][2]]], DOWN) } else poly(sh, q, ALONG)
  }
  if (d) for (const x of [-17.6, -13, -8.6, -4, 4, 8.6, 13, 17.6]) run(sh, ys, x, -SHELL - 0.75, x, -SHELL, z, ACROSS)
  // Past the piers the deck rides on deep plate girders.
  for (const [a, b] of [[S, PIERS[0] + 1.4], [PIERS[1] - 1.4, N]]) for (const x of d ? [-18.9, -13.8, -8.8, -3.8, 3.8, 8.8, 13.8, 18.9] : [-18.9, -3.8, 3.8, 18.9]) {
    const e = Math.sign(x), v = stations(a, b, 13)
    for (const s of d ? [-1, 1] : [e]) run(st, v, x + s * 0.12, -3.35, x + s * 0.12, -SHELL, z, [s, 0, 0])
    run(sh, v, x - 0.4, -3.35, x + 0.4, -3.35, z, DOWN)
    if (d) { run(sh, v, x - 0.4, -3.25, x + 0.4, -3.25, z, UP); if (Math.abs(x) > 18) for (const y of stations(a + 0.5, b - 0.5, 2)) plate(st, [x + e * 0.2, y, z(x, y) - 3.3], [x + e * 0.2, y, z(x, y) - SHELL], 0.14, ACROSS) }
    for (const y of [a, b]) poly(st, [[x - 0.4, y, z(x, y) - 3.35], [x + 0.4, y, z(x, y) - 3.35], [x + 0.4, y, z(x, y) - SHELL], [x - 0.4, y, z(x, y) - SHELL]], [0, y > 0 ? 1 : -1, 0])
  }
}

function piers(k: Kit) {
  const d = k.detail, c = k.stone
  for (const y of PIERS) {
    const top = 32.2 + W
    for (const e of [-1, 1]) {
      const s = (a: number, b: number): [number, number] => (e > 0 ? [a, b] : [-b, -a])
      // Two tall shafts joined by a beam under each roadway, with a block outside that carries the sign gantry.
      pier(c, s(17.6, 20.3), [y - 2.1, y + 2.1], ground, top - 1.4, { cap: false, step: d ? 2 : 4 }); pier(c, s(2.9, 5.5), [y - 2.1, y + 2.1], ground, top - 1.4, { cap: false, step: d ? 2 : 4 })
      pier(c, s(2.6, 20.6), [y - 1.7, y + 1.7], top - 2.6, top, { soffit: true, step: 40 })
      pier(c, s(18.6, 22.5), [y - 2.5, y + 2.5], top - 1.6, top, { soffit: true, step: 40 })
    }
    // The wall the ribs thrust against, square to their ends.
    const s = Math.sign(y - C), lo = ARC.at(0, s * ARC.T, ARC.d(ARC.T)), hi = ARC.at(0, s * ARC.T), X = 19.4, f = lo[1] - s * 0.02, foot = (x: number, y: number) => ground(x, y) - 0.3, b = hi[1] + s * 2.6
    const row: [number, number][] = [[f, lo[2] - 1], [lo[1], lo[2]], [hi[1], hi[2]], [b, hi[2] + 0.2]], xs = [...stations(-X, X, 4), ...(d ? RIBS.map((x) => x + Math.sign(4 - Math.abs(x) - 1) * Math.sign(x) * HALF) : [])].sort((a, b) => a - b)
    for (let i = 0; i + 1 < row.length; i++) { const v = i ? [-X, X] : xs; for (let j = 0; j + 1 < v.length; j++) poly(c, [[v[j], ...row[i]], [v[j + 1], ...row[i]], [v[j + 1], ...row[i + 1]], [v[j], ...row[i + 1]]], [0, i === 2 ? 0 : -s, i === 2 ? 1 : 0.6]) }
    for (const [yy, zz, o] of [[f, lo[2] - 1, -s], [b, hi[2] + 0.2, s]]) for (let i = 0; i + 1 < xs.length; i++) poly(c, [[xs[i], yy, Math.min(zz, foot(xs[i], yy))], [xs[i + 1], yy, Math.min(zz, foot(xs[i + 1], yy))], [xs[i + 1], yy, zz], [xs[i], yy, zz]], [0, o, 0])
    for (const e of [-1, 1]) for (let i = 0; i + 1 < row.length; i++) { const [[p, u], [q, v]] = [row[i], row[i + 1]]; poly(c, [[e * X, p, Math.min(u, foot(e * X, p))], [e * X, q, Math.min(v, foot(e * X, q))], [e * X, q, v], [e * X, p, u]], [e, 0, 0]) }
  }
  // The first bent of the Bronx viaduct, inside the outline: round columns under a cap.
  const y = 106, top = 31.8 + W, n = d ? 14 : 8
  for (const e of [-1, 1]) {
    pier(c, e > 0 ? [2.6, 21] : [-21, -2.6], [y - 1.2, y + 1.2], top - 2.2, top, { soffit: true, step: 40 })
    for (const x of [e * 4.2, e * 19]) for (let i = 0; i < n; i++) {
      const p = (j: number): [number, number] => [x + 1.1 * Math.cos((2 * Math.PI * j) / n), y + 1.1 * Math.sin((2 * Math.PI * j) / n)], q = (j: number): V3 => [Math.cos((2 * Math.PI * j) / n), Math.sin((2 * Math.PI * j) / n), 0]
      const [a, b] = [p(i), p(i + 1)], g = (v: [number, number]): V3 => [...v, ground(...v)], t = (v: [number, number]): V3 => [...v, top - 2.2]
      c.tri(g(a), g(b), t(b), undefined, undefined, undefined, [q(i), q(i + 1), q(i + 1)]); c.tri(g(a), t(b), t(a), undefined, undefined, undefined, [q(i), q(i + 1), q(i)])
    }
  }
}

function onDeck(k: Kit) {
  const d = k.detail, sh = k.steel
  for (const [e, y] of [[-1, -101.6], [-1, -59], [-1, -14], [-1, 29.3], [1, -86.7], [1, -42.7], [1, 1.1], [1, 45.1], [1, 89.4]]) {
    const x = e * 21, z = deck(x, y) + 1, t = z + 11.4
    if (d) { bar(sh, [x, y, z], [x, y, t], 0.2, 0.2, ALONG); bar(sh, [x, y, t], [x - e * 0.9, y, t + 0.1], 0.14, 0.3, ALONG) } else plate(sh, [x, y, z], [x, y, t], 0.3, ALONG)
    bead(k.lamp, [x - e * 0.7, y, t - 0.05], d ? 0.26 : 0.45, !d)
  }
  // Sign gantries: one across both roadways on the blocks of the Bronx pier, one over the south roadway.
  for (const [y, h, x0, x1, z0, z1, f0, f1] of [[81.9, 1.5, -21.7, 21.7, 43.1, 45.6, 32.2, 32.2], [-49.6, 1.3, 0, 21.2, 42.7, 45, 37.35, 37.4]]) {
    const m = Math.round((x1 - x0) / (d ? 2.4 : 5)), [a0, a1] = [z0 + W, z1 + W]
    for (const o of [-h, h]) {
      for (const [x, f] of [[x0, f0], [x1, f1]]) if (d) bar(sh, [x, y + o, f + W], [x, y + o, a1 + 1.2], 0.32, 0.32, ALONG); else plate(sh, [x, y + o, f + W], [x, y + o, a1 + 1.2], 0.42, ALONG)
      for (const z of [a0, a1]) if (d) bar(sh, [x0, y + o, z], [x1, y + o, z], 0.22, 0.22, ALONG); else plate(sh, [x0, y + o, z], [x1, y + o, z], 0.32, ALONG)
      for (let i = 0; i < m; i++) { const [a, b] = [x0 + ((x1 - x0) * i) / m, x0 + ((x1 - x0) * (i + 1)) / m]; plate(sh, [a, y + o, i % 2 ? a1 : a0], [b, y + o, i % 2 ? a0 : a1], d ? 0.18 : 0.26, ALONG) }
    }
    if (d) for (const z of [a0, a1]) for (const x of stations(x0, x1, 2.4)) plate(sh, [x, y - h, z], [x, y + h, z], 0.16, UP)
  }
  // Two sign panels to each side of the pier's gantry: for the Bronx over the south roadway, for Manhattan over the north.
  for (const [x0, x1, y, zt] of [[3.2, 9.2, 80.1, 46.3], [9.7, 14.2, 80.1, 47], [-10.8, -4.4, 83.7, 46.3], [-15.4, -11.3, 83.7, 46.9]]) pier(k.sign, [x0, x1], [y - 0.1, y + 0.1], 42.6 + W, zt + W, { soffit: true, step: 40 })
}

if (import.meta.main) for (const detail of [false, true]) {
  const k: Kit = { steel: new Part(), shade: new Part(), stone: new Part(), sign: new Part(), lamp: new Part(), detail }
  arch(k); deckwork(k); piers(k); onDeck(k)
  await writeLevel('nyc-alexander-hamilton-bridge', 'Alexander Hamilton Bridge', detail, [
    { part: k.steel, material: { ...STEEL, doubleSided: true } }, { part: k.shade, material: { ...SHADE, doubleSided: true } }, { part: k.stone, material: { ...CONCRETE, doubleSided: true } },
    { part: k.sign, material: SIGN }, { part: k.lamp, material: LAMP },
  ], { frame: 'Y up, -Z north, +X east, metres; origin on the bridge\'s axis near the crown of the arch, at the level of the shore', bearing: 107.8, elevation: 0 })
}
