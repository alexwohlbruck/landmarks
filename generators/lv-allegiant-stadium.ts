/**
 * Allegiant Stadium, Las Vegas (2020, Manica Architecture with HNTB): the
 * black glass drum that flares outward as it rises, the white light lines
 * sweeping round it, the pale ETFE roof, and the lanai, the great glass wall
 * at the north that opens towards the Strip. Procedural, CC0-1.0.
 * bun generators/lv-allegiant-stadium.ts
 * Writes the overview model and the close-up one (.detail.glb).
 *
 * Map frame: x east, y north, z up, metres. Bearing 0. The origin is the
 * published map anchor, which is not the building's centre: the drum's centre
 * lies 22.0 m west and 0.2 m south of it, and the drum is drawn there. (The
 * anchor was once read from the middle of the roof in the NAIP orthophoto.
 * That picture shows the roof 14 to 18 m too far east, because it is taken
 * at a slant and a roof 50 m up leans over; OSM's outline, way/691478555, is
 * within 1 to 3.5 m of the lidar and is right.)
 *
 * Measured, from the airborne lidar of the USGS (NV_ClarkCo_2_B22, public
 * domain), heights over y = 0, which is 664.0 m NAVD88, the east plaza:
 * - the roof's edge, an oval of 298.6 by 250.8 m with its long axis at
 *   compass 25; it rises from 47.8 m at the ends to 55.4 m on the long sides;
 * - the roof: a gutter a metre deep behind the edge, the membrane from 6 m
 *   inside, a kerb at 41 m, the fabric's crown at 63.0 m.
 * Measured in photos whose cameras were solved against that edge: the wall's
 * lean, 9 m from foot to edge; the light lines; the lanai; the signs; the
 * torch; the masts. The fabric's 33 to 36 cushions (34 drawn) and its two
 * cross gutters were counted and placed in the NAIP orthophoto.
 *
 * Photos (Wikimedia Commons), and what each gave:
 * - "Allegiant Stadium (cropped).jpg", Tomás Del Coro, CC BY-SA 2.0,
 *   2021-05-14: the lines on the south and south-east, the flare, the masts;
 * - "Las Vegas (51526599009).jpg", Jeffrey Hayes, CC BY 2.0, 2021-09-20, and
 *   "Las Vegas, Nevada - Allegiant Stadium as seen from highway.jpg", Alexis
 *   Jazz, CC BY 4.0, 2024-08-29: the lines on the east and the south;
 * - "Allegiant Stadium, view from Interstate 15 (2024-02-04).jpg", Amin
 *   Eshaiker, CC BY-SA 4.0: the lines on the east and north-east, the pale
 *   louvres there;
 * - "Allegiant Stadium Street View on Super Bowl LVIII.jpg", US Customs and
 *   Border Protection, public domain, 2024-02-10: the east side close up,
 *   its doors, the panel joints, the louvred strips under the short lines;
 * - "Allegiantstadiumjune2020.jpg", JediRich, CC BY 3.0, 2020-06-24, and
 *   "Allegiant Stadium, Las Vegas, Nevada (51426794436).jpg", Ken Lund,
 *   CC BY-SA 2.0, 2021-09-04: the north side, the lanai's columns, the
 *   terrace, its stairs and columns, the welcome sign;
 * - the same (52258484667 and 52258484672), at night: the lanai's glazing
 *   bars and the torch behind them, the lit lines;
 * - "Al Davis Memorial Torch Allegiant Stadium 2022.jpg", Frogis, CC BY-SA
 *   4.0, 2022-12-17: the torch's shape;
 * - "Allegiant-Stadium-Aerial-4K.ogg", Day 2 Films, CC BY-SA 4.0,
 *   2023-07-06, a night flight: the lines on the west and south-west, the
 *   only source there, so their heights may be 1.5 to 3 m out; the west doors.
 *
 * Lettering: "allegiant stadium" with its orange sun stands on the east
 * front (2021-05-14 to 2024-08-29, five of the photos above), on the west
 * front (the film, 2023-07-06) and twice on the roof (the film and NAIP).
 * Letter shapes: "Allegiant stadium logo image.svg", Commons, public domain.
 * The logo's yellow inner sun is drawn orange with the rest. Over the north
 * doors: "WELCOME TO ALLEGIANT STADIUM" (2020-06-24, 2021-09-04), in plain
 * strokes, not the real typeface. The overview has the east sign alone.
 *
 * Estimated: the depth of the bands over the glass (1.4 m and more) and which
 * passes in front, the glass's and panels' joint grid, the terrace's steps, the
 * number and width of the doors, the torch's unseen foot, the plain lit wall behind
 * the lanai's glass. The light lines are drawn thicker than they are.
 * The black is lifted to charcoal, per STYLE.md, and the clear glass a step
 * lighter so the bands still read.
 *
 * Left out: the bowl and pitch, of which the photos show only glimpses; the
 * media mesh's pictures and all adverts and sponsor signs (the mesh is drawn
 * switched off); the name on the north band in June 2020, gone by September
 * 2021; signs at the south that no photo shows legibly; the entry canopies
 * and tents, separate roofs in OSM; the field tray's ramp, which lies below
 * the map's ground.
 */
import { Part, cross, sub, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { Pen, strokes } from './lettering'

type XY = [number, number]
/** Control points of a curve round the drum: [compass degrees, height, band width above it]. */
type Curve = number[][]

const rad = (d: number) => (d * Math.PI) / 180
const CX = -22, CY = -0.2 // the drum's centre, from the lidar

// ---------------------------------------------------- measured: the lidar ---
// Fourier series in the compass angle, [mean, cos 1, sin 1, cos 2, ...]:
// the roof edge's radius and height, and the roof's height at distances (m)
// inside the edge. Heights above y = 0.
const RIM_R = [136.61, -0.07, -0.31, 7.58, 9.09, 0.19, 0.03, -0.17, 1.31, -0.03, -0.04, 0.13, -0.06, -0.01, 0.02, 0.17, 0.04]
const RIM_Z = [51.99, -0.01, 0.01, -2.38, -2.94, -0.05, 0, 0.06, -0.39, -0.01, 0, 0.01, -0.01, 0.01, 0, -0.04, -0.01]
const ROOF: [number, number[]][] = [
  [6, [52.27, -0.01, 0.02, -2.28, -2.79, -0.03, 0.01, 0.07, -0.39]],
  [20, [53.72, -0.01, 0.01, -1.93, -2.35, -0.03, 0, 0.07, -0.39]],
  [39, [55.61, -0.01, 0.01, -1.44, -1.76, -0.03, -0.01, 0.06, -0.32]],
  [44, [57.11, -0.01, -0.01, -1.36, -1.69, -0.02, -0.01, 0.06, -0.32]],
  [55, [58.44, 0, 0, -1.17, -1.41, -0.04, 0, 0.04, -0.3]],
  [70, [59.94, 0.01, 0.01, -0.91, -1.11, -0.02, 0, 0.04, -0.22]],
  [90, [61.41, -0, 0.02, -0.64, -0.78, -0, 0.01, 0.02, -0.11]],
  [108, [62.29, 0.01, 0.01, -0.43, -0.52, -0.01, -0, 0.03, -0.16]],
]
const four = (c: number[], d: number) => {
  const a = rad(d)
  let v = c[0]
  for (let k = 1; 2 * k < c.length; k++) v += c[2 * k - 1] * Math.cos(k * a) + c[2 * k] * Math.sin(k * a)
  return v
}
const COPING = 0.9 // the roof edge's lip, which is the lidar's outermost line
const rimR = (d: number) => four(RIM_R, d) - COPING
const rimZ = (d: number) => four(RIM_Z, d)
const CROWN = 63
const LEAN = 0.00147 // the foot (at 4 m) lies about 9 m inside the roof edge
/** The wall's radius at height z: a straight lean, every level the same shape, so each facet is a true plane. */
const wallR = (d: number, z: number) => (rimR(d) * (1 + LEAN * z)) / (1 + LEAN * rimZ(d))
const at = (d: number, r: number, z: number): V3 => [CX + r * Math.sin(rad(d)), CY + r * Math.cos(rad(d)), z]

// ------------------------------------------------- traced from the photos ---
/** The great line: over the south, down the south-west, up the west, over the lanai, down the north-east, over the sign, down the south-east. */
const S1: Curve = [[262, 48.2, 6], [266, 48.4, 6], [278, 49, 6], [288, 49, 6], [291, 48, 6.5], [294, 45.6, 7], [296, 42.9, 7.5], [297.5, 40.1, 8], [301, 31.5, 8], [304.5, 22.8, 8], [306.5, 19.8, 7.5], [309.5, 16.8, 7], [312, 16.2, 6.5], [319, 15.9, 6.5], [327, 15.9, 6.5], [331, 17.3, 7], [333.6, 22.5, 7.5], [336.8, 28.2, 8], [340, 35.5, 8], [343, 41.8, 8], [347, 44, 8], [350, 44, 8], [358, 42.7, 8], [368, 41.5, 8], [380, 41, 8], [392, 41.2, 8], [402, 42, 9], [406, 42.2, 10], [408, 41.7, 10], [410, 40, 10], [413, 35.5, 10], [416, 29.3, 9.5], [419, 24, 9], [421.5, 20.8, 8], [423, 19.1, 7], [425, 18.2, 6.5], [429, 18.2, 6.5], [430.5, 19.2, 7], [433, 22, 7.5], [436, 25.8, 8], [439, 28.4, 8], [443, 32.8, 8], [447, 37, 8], [452, 41.8, 8], [456, 46, 8], [459.5, 47.9, 7.5], [464, 48.5, 7], [486, 48.6, 6.5], [494.5, 47.9, 7], [497, 46.4, 8], [499, 44.5, 8], [503, 40.3, 8], [507, 36, 8], [515, 26.8, 8], [519, 22.4, 7.5], [522, 19.3, 7], [523.5, 18.1, 6.8], [529, 18, 6.8], [531, 20, 7.2], [533, 22.8, 7.5], [536, 28, 8], [539, 32.7, 8], [541, 36.4, 8], [544, 40.2, 8], [546, 41.5, 7.5], [548, 41.8, 7], [568, 41.3, 7], [572, 41.1, 7]]
/** The west arch, which starts from the trough's floor and ends on the next one's flank. */
const S3: Curve = [[240, 45, 6], [244, 45.7, 6], [250.5, 46.6, 6], [260, 46.7, 6], [263.7, 46.3, 6.5], [267.3, 44.7, 7.5], [272.2, 39.2, 8], [277, 29.8, 8], [281.6, 20.3, 7.5], [283.3, 18.2, 7], [286, 15.9, 6.5], [308, 16.2, 6.5], [314, 16.2, 6.5]]
/** The south-west arch; its line starts at 201, before that only the band's foot fades into the ledge. */
const S4: Curve = [[186, 17.7, 0.6], [191, 17.7, 1.1], [195, 17.7, 2.8], [198.5, 17.7, 5.6], [201, 17.9, 7.6], [202, 20.6, 8], [205, 28.5, 8], [209, 35.8, 8], [211, 39.1, 8], [214, 41.1, 7], [229, 42.4, 6.5], [236, 41, 6.5], [239, 39.2, 7], [244, 36, 8], [248.6, 32.6, 8], [252.2, 26.4, 8], [256, 20.2, 7.5], [259.8, 15.7, 6.5], [262, 15.3, 6.5], [276, 15.5, 6.5], [286, 15.9, 6.5], [298, 15.9, 6.5]]
/** Over the grey louvres at the north-east. */
const S5: Curve = [[50, 43, 8], [53.5, 43.2, 8], [62, 43.9, 8], [68, 44.3, 8], [70.5, 44.2, 8], [73, 43, 8], [76, 40.4, 8], [80.6, 36.4, 8], [84, 33.6, 8]]
/** The lower ring; on the east it climbs over the media mesh. Third value: the ledge at its band's top. */
const S8: Curve = [[-20, 10.7, 17.2], [-11, 11, 17.4], [-9, 11.3, 17.4], [-6, 12.3, 17.4], [-2, 12.8, 17.4], [12, 13.1, 17.1], [28, 13.6, 16.9], [30, 13.6, 16.9], [33, 13.7, 17.8], [36, 13.8, 19.5], [38, 13.9, 20.1], [41, 13.8, 20.2], [44, 13.1, 20.1], [46, 11.2, 19.4], [48, 8.5, 18.6], [49.5, 6.6, 17.6], [52, 6.4, 17.4], [54.5, 7.5, 17.4], [58, 9.7, 17.4], [61, 11.4, 17.4], [64, 13.4, 17.4], [66.5, 14.1, 17.4], [73, 14.5, 17.5], [81.5, 14.6, 17.8], [84, 16.5, 21.5], [87, 19.4, 25.6], [92, 24.2, 30.4], [96, 29.3, 34.2], [100.5, 34.5, 37.2], [104, 36.3, 38.3], [126, 36.5, 38.4], [130.5, 35.8, 38.6], [132.5, 34, 37.8], [135, 31.5, 36.4], [139, 26.9, 33], [143, 22.4, 28.6], [147, 18.2, 23.6], [151, 14.8, 19], [153, 13.9, 17.4], [176, 13.5, 17.2], [194, 13.4, 17], [210, 13.4, 16.8], [220, 12.4, 15.8], [230, 11, 14.8], [240, 9.6, 14.6], [260, 9.2, 14.5], [290, 9.4, 14.7], [312, 9.7, 14.9], [328, 10.3, 14.9], [331, 10.4, 15.6], [340, 10.7, 17.2]]
/** Under the media mesh. */
const S9: Curve = [[82, 14.9, 2.6], [88.5, 14.9, 2.6], [92.5, 13.9, 2.6], [96, 12, 2.6], [99, 10.9, 2.6], [122, 10.4, 2.6], [137, 10.4, 2.6], [139.5, 11.3, 2.6], [142, 12.8, 2.6], [145.5, 14.4, 2.6], [152, 14.6, 2.6]]
/** Where the top band's lower edge shows between the arches, with its own short line: [from, to, metres under the roof edge]. */
const SHORT = [[143.8, 183.7, 7], [76.3, 90, 7], [295, 346, 5.7]]

const curve = (c: Curve, d: number, k: 1 | 2): number => {
  while (d < c[0][0] - 1e-6) d += 360
  while (d > c[c.length - 1][0] + 1e-6) d -= 360
  if (d < c[0][0] - 1e-6) return NaN
  for (let i = 1; i < c.length; i++) if (d <= c[i][0] + 1e-6) {
    // a monotone cubic: smooth bends, and no overshoot past a traced point
    const m = (j: number) => {
      if (j < 1 || j >= c.length - 1) return 0
      const u = (c[j][k] - c[j - 1][k]) / (c[j][0] - c[j - 1][0]), v = (c[j + 1][k] - c[j][k]) / (c[j + 1][0] - c[j][0])
      return u * v <= 0 ? 0 : (2 * u * v) / (u + v)
    }
    const w = c[i][0] - c[i - 1][0], t = Math.min(1, Math.max(0, (d - c[i - 1][0]) / w)), t2 = t * t, t3 = t2 * t
    return c[i - 1][k] * (2 * t3 - 3 * t2 + 1) + m(i - 1) * w * (t3 - 2 * t2 + t) + c[i][k] * (3 * t2 - 2 * t3) + m(i) * w * (t3 - t2)
  }
  return NaN
}
/** The top band's lower edge. Behind the arches it is hidden and only has to clear their lines. */
const topBand = (d: number) => {
  const x = ((d % 360) + 360) % 360
  for (const [a, b, h] of SHORT) if (x > a - 4 && x < b + 4) return rimZ(d) - h
  return rimZ(d) - 4.6
}
const OFF = { glass: -1.4, top: 0, s9: 0.15, s5: 0.25, s1: 0.5, s8: 0.8, s3: 0.75, s4: 1 }
const TUCK = 0.35 // how far under the roof edge every band stops, inside the lip

const L0 = 3, L1 = 47 // the lanai's glass, in compass degrees
const LANAI_D = 15 // its glass stands this far inside the roof edge

// ------------------------------------------------------- the letter shapes ---
// "allegiant stadium" and the sun over its i, from the stadium's own logo
// (public domain, Commons): outlines in hundredths of the word's length,
// the baseline at 0.
const LETTERS: number[][][] = [
  [[3.9,2.48,3.67,1.83,3.14,1.53,2.56,1.58,2.26,1.95,2.36,2.58,2.87,2.92,3.9,3.07], [6.1,1.75,6.03,4.9,5.67,5.95,5.2,6.51,4.12,7.04,3.12,7.15,1.55,6.94,0.49,6.49,0.9,4.99,1.8,5.32,2.76,5.47,3.64,5.22,3.83,4.74,1.86,4.44,1.1,4.09,0.51,3.56,0.13,2.88,0,2.04,0.27,0.97,0.59,0.52,1.58,-0.07,2.23,-0.16,3.25,0.03,4.06,0.57,4.23,0,6.11,0,6.2,0.12]],
  [[9.24,9.72,7.1,9.63,7.09,0.1,7.18,-0.01,9.35,0.07,9.35,9.6]],
  [[12.4,9.72,10.26,9.63,10.25,0.1,10.34,-0.01,12.51,0.07,12.51,9.6]],
  [[35.38,2.48,35.14,1.83,34.61,1.53,34.04,1.58,33.74,1.95,33.84,2.58,34.35,2.92,35.38,3.07], [37.57,1.75,37.51,4.9,37.14,5.95,36.68,6.51,35.59,7.04,34.6,7.15,33.02,6.94,31.97,6.49,32.38,4.99,33.28,5.32,34.24,5.47,35.11,5.22,35.31,4.74,33.34,4.44,32.58,4.09,31.98,3.56,31.61,2.88,31.48,2.04,31.75,0.97,32.07,0.52,33.06,-0.07,33.7,-0.16,34.72,0.03,35.54,0.57,35.71,0,37.58,0,37.68,0.12]],
  [[30.59,6.96,28.37,6.91,28.36,0.11,28.45,0,30.62,0.08]],
  [[44.76,5.17,44.22,6.17,43.72,6.58,43.13,6.82,42.46,6.9,41.59,6.76,40.94,6.41,40.49,5.99,40.34,6.75,38.48,6.72,38.51,0.03,40.73,0.05,40.77,4.21,41.14,4.81,41.74,5.02,42.26,4.87,42.63,4.11,42.67,0.05,44.87,0.01,44.91,4.16]],
  [[45.16,5.06,46.11,5.03,46.18,1.63,46.37,0.96,46.71,0.45,47.4,0.02,47.99,-0.12,48.87,-0.12,49.71,0.06,49.71,1.75,48.78,1.77,48.4,2.16,48.33,5.03,49.75,5.06,49.79,6.65,49.67,6.75,48.33,6.75,48.3,8.49,46.14,7.93,46.11,6.75,45.13,6.68]],
  [[15.54,4.23,15.87,4.96,16.35,5.27,16.68,5.32,17.01,5.27,17.46,4.95,17.69,4.23], [19.12,5.83,18.18,6.61,16.78,6.9,15.72,6.75,14.5,6.06,13.73,4.99,13.46,4.16,13.37,3.3,13.61,1.88,14.31,0.79,15.45,0.1,16.42,-0.11,18.25,-0.04,19.42,0.31,19.12,1.86,17.91,1.63,16.84,1.63,15.86,2.05,15.55,2.61,19.7,2.64,19.81,3.35,19.74,4.35,19.51,5.13]],
  [[25.13,3.02,24.99,2.3,24.54,1.87,23.75,1.82,23.22,2.23,22.93,2.94,22.94,3.92,23.06,4.36,23.5,4.94,23.79,5.08,24.35,5.11,24.89,4.75,25.12,4.21], [27.41,6.71,25.54,6.75,25.41,6.14,24.98,6.54,24.41,6.8,23.27,6.87,22.14,6.46,21.25,5.6,20.72,4.35,20.61,3.34,20.82,2.02,21.41,0.97,22.33,0.29,23.08,0.07,24.13,0.12,24.7,0.35,25.16,0.72,25.16,0.59,24.95,-0.34,24.4,-0.86,23.21,-1,21.62,-0.54,21.17,-2.16,21.23,-2.29,22.94,-2.74,24.79,-2.73,25.98,-2.26,26.7,-1.6,27.17,-0.68,27.37,0.44]],
  [[81.56,6.96,79.33,6.91,79.33,0.11,79.42,0,81.59,0.08]],
  [[80.44,7.64,81.27,7.95,81.58,8.7,81.27,9.47,80.45,9.77,79.63,9.47,79.33,8.7,79.63,7.95]],
  [[54.05,1.69,54.17,1.78,55.31,1.38,56.2,1.33,56.61,1.47,56.82,1.89,56.61,2.31,54.68,3.23,54.06,3.94,53.87,4.72,53.96,5.33,54.22,5.87,54.63,6.32,55.18,6.66,55.86,6.88,57.37,6.91,58.52,6.59,58.18,5.16,57.23,5.44,56.48,5.47,56.12,5.34,55.91,4.93,56.15,4.53,58.07,3.63,58.67,2.94,58.87,2.04,58.79,1.44,58.54,0.9,58.12,0.46,57.55,0.13,56.81,-0.09,55.91,-0.16,54.72,-0.04,53.73,0.32]],
  [[76.36,3.91,76.23,4.57,75.67,5.19,75.08,5.33,74.28,5.07,73.99,4.77,73.66,3.91,73.67,2.85,74.01,2.02,74.66,1.57,75.07,1.51,75.87,1.79,76.32,2.61], [78.39,9.89,78.48,9.79,78.52,0.02,76.69,-0.02,76.55,0.98,75.97,0.34,74.82,-0.15,73.61,-0.07,72.91,0.26,72.32,0.78,71.87,1.47,71.57,2.33,71.47,3.32,71.58,4.39,71.89,5.29,72.38,6,73,6.52,73.73,6.85,74.53,6.95,75.3,6.86,75.91,6.6,76.36,6.19,76.37,9.84]],
  [[88.86,2.17,88.85,-0.02,87.11,-0.02,86.97,0.94,86.22,0.22,85.36,-0.13,84.14,-0.11,83.56,0.12,83.08,0.52,82.71,1.09,82.48,1.84,82.41,6.76,84.52,6.76,84.56,2.67,84.78,1.96,84.99,1.73,85.59,1.54,86.29,1.78,86.69,2.42,86.73,6.76,88.81,6.79]],
  [[59.25,5.06,60.21,5.03,60.27,1.63,60.47,0.96,60.8,0.45,61.49,0.02,62.09,-0.12,62.96,-0.12,63.81,0.06,63.81,1.75,62.87,1.77,62.5,2.16,62.43,5.03,63.85,5.06,63.88,6.65,63.77,6.75,62.43,6.75,62.4,8.49,60.23,7.93,60.21,6.75,59.23,6.68]],
  [[68.51,2.48,68.28,1.83,67.75,1.53,67.17,1.58,66.87,1.95,66.97,2.58,67.48,2.92,68.51,3.07], [70.81,0.14,70.65,4.9,70.44,5.63,70.07,6.25,69.14,6.91,68.26,7.13,66.63,7.05,65.12,6.51,65.51,4.99,66.41,5.32,67.37,5.47,68.25,5.22,68.45,4.74,66.48,4.44,65.72,4.09,65.12,3.56,64.74,2.88,64.61,2.04,64.88,0.97,65.21,0.52,66.19,-0.07,66.84,-0.16,67.86,0.03,68.67,0.57,68.84,0,70.7,0]],
  [[89.68,4.62,89.71,6.8,91.37,6.79,91.55,5.88,91.96,6.35,92.63,6.77,93.08,6.9,94.04,6.92,94.78,6.64,95.49,5.8,96.24,6.51,97,6.87,97.7,6.95,98.32,6.88,98.88,6.64,99.34,6.24,99.69,5.67,99.92,4.92,99.99,0.03,97.95,0.03,97.91,4.15,97.69,4.84,97.49,5.07,96.93,5.25,96.31,5.03,95.9,4.34,95.85,0.03,93.85,-0.01,93.78,4.21,93.38,5.07,92.82,5.25,92.17,5,91.78,4.31,91.73,0.03,89.74,-0.01]],
]
const SUN: number[][] = [[37.91,7.87,34.09,8.46,37.59,10.23,37.57,10.44,33.64,9.84,36.42,12.6,36.42,12.77,32.81,11,34.56,14.46,34.45,14.63,31.63,11.81,32.27,15.69,32.14,15.82,30.26,12.24,29.66,16.07,29.55,16.16,29.44,16.07,28.83,12.24,27.05,15.77,26.85,15.78,27.48,11.78,24.69,14.63,24.5,14.6,26.32,10.96,22.64,12.78,22.63,12.61,25.49,9.82,21.46,10.45,21.47,10.25,25.02,8.47,21.1,7.87,21,7.75,21.12,7.64,37.89,7.64,38.01,7.75]]
type P2 = [number, number]
const pairs = (f: number[]): P2[] => Array.from({ length: f.length / 2 }, (_, i) => [f[2 * i], f[2 * i + 1]] as P2)
const area = (p: P2[]) => p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + (a[0] * b[1] - b[0] * a[1]) / 2 }, 0)
/** Triangles of a polygon with holes, bridged and ear-clipped. */
function fill(contours: P2[][]): [P2, P2, P2][] {
  const cs = [...contours].sort((a, b) => Math.abs(area(b)) - Math.abs(area(a)))
  let ring = area(cs[0]) > 0 ? cs[0] : [...cs[0]].reverse()
  const crs = (a: P2, b: P2, c: P2) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  const cuts = (a: P2, b: P2, r: P2[]) => r.some((p, i) => {
    const q = r[(i + 1) % r.length]
    return crs(a, b, p) * crs(a, b, q) < -1e-9 && crs(p, q, a) * crs(p, q, b) < -1e-9
  })
  for (const h0 of cs.slice(1)) {
    const h = area(h0) < 0 ? h0 : [...h0].reverse()
    let best = { d: Infinity, i: 0, j: 0 }
    ring.forEach((a, i) => h.forEach((b, j) => {
      const d = Math.hypot(a[0] - b[0], a[1] - b[1])
      if (d < best.d && !cuts(a, b, ring) && !cuts(a, b, h)) best = { d, i, j }
    }))
    const { i, j } = best
    ring = [...ring.slice(0, i + 1), ...h.slice(j), ...h.slice(0, j + 1), ...ring.slice(i)]
  }
  const idx = ring.map((_, i) => i), out: [P2, P2, P2][] = []
  let guard = 0
  while (idx.length > 3 && guard++ < 4000) {
    let done = false
    for (let k = 0; k < idx.length && !done; k++) {
      const a = ring[idx[(k + idx.length - 1) % idx.length]], b = ring[idx[k]], c = ring[idx[(k + 1) % idx.length]]
      if (crs(a, b, c) <= 1e-9) continue
      if (idx.some((o) => { const p = ring[o]; return p !== a && p !== b && p !== c && crs(a, b, p) > -1e-9 && crs(b, c, p) > -1e-9 && crs(c, a, p) > -1e-9 && !(p[0] === a[0] && p[1] === a[1]) && !(p[0] === b[0] && p[1] === b[1]) && !(p[0] === c[0] && p[1] === c[1]) })) continue
      out.push([a, b, c]); idx.splice(k, 1); done = true
    }
    if (!done) { idx.splice(idx.findIndex((_, k) => crs(ring[idx[(k + idx.length - 1) % idx.length]], ring[idx[k]], ring[idx[(k + 1) % idx.length]]) <= 1e-9), 1) }
  }
  if (idx.length === 3) out.push([ring[idx[0]], ring[idx[1]], ring[idx[2]]])
  return out
}

// ============================================================== the model ===
export function build(detail: boolean) {
  const N = detail ? 240 : 72, STEP = 360 / N
  const black = new Part(), glass = new Part(), white = new Part(), lanai = new Part(), etfe = new Part(), sun = new Part()

  /** A point on the wall's polygon (so every layer has the same facets), `off` metres proud. */
  const wall = (d: number, z: number, off: number): V3 => {
    const i = Math.floor(d / STEP + 1e-9), t = d / STEP - i
    const k = 1 + off / 130, a = at(i * STEP, wallR(i * STEP, z) * k, z)
    if (t < 1e-9) return a
    const b = at((i + 1) * STEP, wallR((i + 1) * STEP, z) * k, z)
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, z]
  }
  const out = (d: number, up = -0.17): V3 => { const l = Math.hypot(1, up); return [Math.sin(rad(d)) / l, Math.cos(rad(d)) / l, up / l] }
  const UP: V3 = [0, 0, 1], DOWN: V3 = [0, 0, -1]
  /** Smooth quad with a normal per side; `n` also says which side is out. */
  const face = (p: Part, a: V3, b: V3, c: V3, na: V3, nb: V3, nc: V3) => {
    const g = cross(sub(b, a), sub(c, a)), s = g[0] * (na[0] + nb[0] + nc[0]) + g[1] * (na[1] + nb[1] + nc[1]) + g[2] * (na[2] + nb[2] + nc[2])
    if (s >= 0) p.tri(a, b, c, undefined, undefined, undefined, [na, nb, nc])
    else p.tri(a, c, b, undefined, undefined, undefined, [na, nc, nb])
  }
  const q = (p: Part, a: V3, b: V3, c: V3, e: V3, n0: V3, n1: V3 = n0) => {
    const same = (u: V3, v: V3) => Math.abs(u[0] - v[0]) + Math.abs(u[1] - v[1]) + Math.abs(u[2] - v[2]) < 1e-6
    if (!same(a, b) && !same(b, c) && !same(a, c)) face(p, a, b, c, n0, n1, n1)
    if (!same(a, c) && !same(c, e) && !same(a, e)) face(p, a, c, e, n0, n1, n0)
  }
  /** Every facet edge from d0 to d1, with `extra` angles between them. */
  const steps = (d0: number, d1: number, extra: number[] = []) => {
    const s = [d0, d1]
    for (let i = Math.ceil(d0 / STEP); i * STEP < d1; i++) s.push(i * STEP)
    for (const e of extra) if (e > d0 && e < d1) s.push(e)
    s.sort((a, b) => a - b)
    const kept = s.filter((v, i) => i === 0 || v - s[i - 1] > 0.12)
    if (kept.length > 1) kept[kept.length - 1] = d1 // the far end always counts
    else kept.push(d1)
    return kept
  }
  /** A flat strip on the wall between two heights. */
  const strip = (p: Part, d0: number, d1: number, lo: (d: number) => number, hi: (d: number) => number, off_: number | ((d: number) => number), extra: number[] = []) => {
    const s = steps(d0, d1, extra), off = (d: number) => (typeof off_ === 'number' ? off_ : off_(d))
    for (let i = 1; i < s.length; i++) {
      const a = s[i - 1], b = s[i]
      if (hi(a) - lo(a) < 0.02 && hi(b) - lo(b) < 0.02) continue
      q(p, wall(a, lo(a), off(a)), wall(b, lo(b), off(b)), wall(b, Math.max(lo(b), hi(b)), off(b)), wall(a, Math.max(lo(a), hi(a)), off(a)), out(a), out(b))
    }
  }
  /** A level shelf (soffit or ledge) between two depths. */
  const shelf = (p: Part, d0: number, d1: number, z: (d: number) => number, o0_: number | ((d: number) => number), o1_: number | ((d: number) => number), n: V3, extra: number[] = []) => {
    const s = steps(d0, d1, extra), f = (o: number | ((d: number) => number), d: number) => (typeof o === 'number' ? o : o(d))
    for (let i = 1; i < s.length; i++) {
      const a = s[i - 1], b = s[i]
      q(p, wall(a, z(a), f(o0_, a)), wall(b, z(b), f(o0_, b)), wall(b, z(b), f(o1_, b)), wall(a, z(a), f(o1_, a)), n)
    }
  }
  const BACK = OFF.glass - 0.15
  const LINE = detail ? 0.85 : 1.2
  const PROUD = 0.14

  /** An arch: its white line, the black band over it, and the band's soffit and ledge. */
  const ribbon = (c: Curve, off: (d: number) => number, top?: (d: number) => number, from = c[0][0]) => {
    const d0 = c[0][0], d1 = c[c.length - 1][0], ex = c.map((p) => p[0])
    const z = (d: number) => curve(c, d, 1)
    const h = (d: number) => { const s = Math.abs(z(Math.min(d + 0.4, d1)) - z(Math.max(d - 0.4, d0))) / (0.8 * rad(1) * rimR(d)); return (LINE / 2) * Math.min(1.5, Math.hypot(1, s)) }
    const PF = (d: number) => off(d) + PROUD
    const lo = (d: number) => z(d) - h(d), mid = (d: number) => z(d) + h(d)
    const hi = (d: number) => Math.min(rimZ(d) - TUCK, top ? top(d) : z(d) + curve(c, d, 2))
    if (from > d0) strip(black, d0, from, lo, mid, off, ex)
    strip(white, from, d1, lo, mid, PF, ex)
    shelf(white, from, d1, mid, PF, (d) => off(d) - 0.05, UP, ex)
    shelf(black, d0, d1, lo, PF, BACK, DOWN, ex)
    strip(black, d0, d1, (d) => (detail ? mid(d) - 0.1 : lo(d)), hi, off, ex)
    shelf(black, d0, d1, hi, off, (d) => (detail && hi(d) > rimZ(d) - 1.3 ? -0.6 : BACK), UP, ex)
    // closed ends
    for (const [d, s] of [[d0, -1], [d1, 1]] as const) {
      const n: V3 = [Math.cos(rad(d)) * s, -Math.sin(rad(d)) * s, 0]
      const m = detail ? Math.max(lo(d), Math.min(hi(d), rimZ(d) - 1.3)) : hi(d) // above this the roof's gutter lies behind
      q(black, wall(d, lo(d), BACK), wall(d, lo(d), off(d)), wall(d, m, off(d)), wall(d, m, BACK), n)
      if (hi(d) - m > 0.01) q(black, wall(d, m, -0.6), wall(d, m, off(d)), wall(d, hi(d), off(d)), wall(d, hi(d), -0.6), n)
    }
    return { lo, hi, d0, d1 }
  }

  // ---------------------------------------------------- the glass behind ---
  // One leaning wall from the ground to the roof, 1.4 m behind the bands,
  // open at the lanai.
  const sill = (d: number) => curve(S8, d, 2)
  const inLanai = (d: number) => { const x = ((d % 360) + 360) % 360; return x > L0 - 1e-6 && x < L1 + 1e-6 }
  const s1z = (d: number) => curve(S1, d, 1)
  for (const [a, b, open] of [[L0, L1, true], [L1, 360 + L0, false]] as const) {
    if (!open) strip(glass, a, b, () => 0, (d) => rimZ(d) - (detail ? 1.3 : 0.2), OFF.glass)
    else strip(glass, a, b, () => 0, (d) => sill(d) - 0.3, OFF.glass)
  }

  // ---------------------------------------------------------- the bands ---
  {
    const lo = topBand
    const cuts = SHORT.flatMap(([a, b]) => [a - 4, a - 3.9, b + 3.9, b + 4])
    strip(black, 0, 360, lo, (d) => rimZ(d) - TUCK, OFF.top, cuts)
    const ends = [0, ...SHORT.flatMap(([a, b]) => [a, b]).sort((a, b) => a - b), 360]
    for (let i = 1; i < ends.length; i++) shelf(black, ends[i - 1], ends[i], lo, OFF.top + (i % 2 ? 0 : PROUD), BACK, DOWN, cuts)
    for (const [a, b, h] of SHORT) {
      const z = (d: number) => rimZ(d) - h
      strip(white, a, b, (d) => z(d), (d) => z(d) + LINE, OFF.top + PROUD)
      shelf(white, a, b, (d) => z(d) + LINE, OFF.top + PROUD, OFF.top - 0.05, UP)
      for (const [d, s] of [[a, -1], [b, 1]]) q(white, wall(d, z(d), 0), wall(d, z(d), PROUD), wall(d, z(d) + LINE, PROUD), wall(d, z(d) + LINE, 0), [Math.cos(rad(d)) * s, -Math.sin(rad(d)) * s, 0])
    }
  }
  // each arch starts under its neighbour and ends on top of the next one
  const flat = (o: number) => () => o
  const o3 = (d: number) => OFF.s3 - 0.5 * Math.min(1, Math.max(0, (d - 288) / 10)), o4 = (d: number) => OFF.s4 - 0.7 * Math.min(1, Math.max(0, (d - 268) / 12))
  const r1 = ribbon(S1, flat(OFF.s1)), r3 = ribbon(S3, o3), r4 = ribbon(S4, o4, undefined, 201), r5 = ribbon(S5, flat(OFF.s5))
  const r9 = ribbon(S9, flat(OFF.s9))
  const r8 = ribbon(S8, flat(OFF.s8), sill)
  const ribs = [r1, r3, r4, r5, r8, r9]

  // -------------------------------------------------------- the media mesh ---
  // Dark when it is off: a black field with pale rows.
  {
    const lo = (d: number) => curve(S9, d, 1) + 2.2, hi = (d: number) => curve(S8, d, 1)
    const ex = [...S9, ...S8].map((p) => p[0])
    strip(black, 83, 150.5, lo, hi, OFF.glass + 0.25, ex)
    if (detail) for (let z = 15; z < 36; z += 2.1)
      strip(glass, 83, 150.5, (d) => Math.min(Math.max(z, lo(d)), hi(d)), (d) => Math.min(Math.max(z + 0.35, lo(d)), hi(d)), OFF.glass + 0.4)
  }
  // ----------------------------------- the dark cladding in the two troughs ---
  // Behind the arches, with a louvred strip under the short lines.
  for (const [a, b] of [[75, 95], [141, 187], [290, 348]]) {
    const west = a > 200, z0 = (d: number) => Math.max(r1.hi(d >= r1.d0 ? d : d + 360), a < 100 && d <= r5.d1 ? r5.hi(d) : 0, west && d <= r3.d1 ? r3.hi(d) : 0) - 0.4, z1 = (d: number) => topBand(d) + 0.3
    strip(black, a, b, (d) => Math.min(z0(d), z1(d)), z1, OFF.glass + 0.2, S1.map((p) => p[0] % 360))
    if (detail) for (const h of [0.5, 1.1, 1.7]) strip(glass, a, b, (d) => Math.max(z0(d), topBand(d) - h - 0.25), (d) => Math.max(z0(d), topBand(d) - h), OFF.glass + 0.3)
  }
  // ------------------------------------------------- the grey louvres, north-east ---
  {
    const lo = (d: number) => r1.hi(d + 360) - 0.3, hi = (d: number) => curve(S5, d, 1)
    if (!detail) strip(etfe, 51, 81.5, (d) => Math.min(lo(d), hi(d)), hi, OFF.glass + 0.5)
    else {
      strip(black, 51, 82, (d) => Math.min(lo(d), hi(d)), hi, OFF.glass + 0.2)
      for (let d = 52; d < 81.5; d += 0.6) {
        const e = d + 0.33, l0 = Math.min(lo(d), hi(d)), l1 = Math.min(lo(e), hi(e))
        if (hi(d) - l0 < 0.4 || hi(e) - l1 < 0.4) continue
        const f = OFF.glass + 0.6, k = OFF.glass + 0.15
        q(etfe, wall(d, l0, f), wall(e, l1, f), wall(e, hi(e), f), wall(d, hi(d), f), out(d))
        q(etfe, wall(d, l0, k), wall(d, l0, f), wall(d, hi(d), f), wall(d, hi(d), k), [-Math.cos(rad(d)), Math.sin(rad(d)), 0])
        q(etfe, wall(e, l1, k), wall(e, l1, f), wall(e, hi(e), f), wall(e, hi(e), k), [Math.cos(rad(e)), -Math.sin(rad(e)), 0])
      }
      for (const z of [29, 35, 40.5]) strip(etfe, 52, 81.5, (d) => Math.min(Math.max(z, lo(d)), hi(d)), (d) => Math.min(Math.max(z + 0.4, lo(d)), hi(d)), OFF.glass + 0.75)
    }
  }

  // ------------------------------------------------------------ the lanai ---
  {
    const g = (d: number, z: number, back = 0): V3 => at(d, rimR(d) - LANAI_D - back, z)
    const D = steps(L0, L1, detail ? [] : [])
    const head = (d: number) => s1z(d) + 0.4
    const DEPTH = detail ? 9 : 0
    const inn = (d: number): V3 => [-Math.sin(rad(d)), -Math.cos(rad(d)), 0]
    for (let i = 1; i < D.length; i++) {
      const a = D[i - 1], b = D[i], za = sill(a) - 0.35, zb = sill(b) - 0.35
      // what shows through the glass (or, in the low model, the glass itself)
      q(lanai, g(a, za, DEPTH), g(b, zb, DEPTH), g(b, head(b), DEPTH), g(a, head(a), DEPTH), out(a, 0), out(b, 0))
      // the deck behind the sill and the deep soffit
      q(black, wall(a, za, OFF.s8), wall(b, zb, OFF.s8), g(b, zb, DEPTH + 0.1), g(a, za, DEPTH + 0.1), UP)
      q(black, wall(a, head(a), 0), wall(b, head(b), 0), g(b, head(b), 0), g(a, head(a), 0), DOWN)
      if (detail) q(lanai, g(a, head(a), 0), g(b, head(b), 0), g(b, head(b), DEPTH + 0.1), g(a, head(a), DEPTH + 0.1), DOWN)
    }
    // the inner face of the arch over the opening, so the lanai's ceiling has no way out behind it
    {
      const s = steps(Math.floor(L0 / STEP) * STEP, Math.ceil(L1 / STEP) * STEP, S1.flatMap((p) => [p[0], p[0] - 360])), at1 = (d: number) => (d >= r1.d0 ? d : d + 360), lo = (d: number) => r1.lo(at1(d)), hi = (d: number) => Math.min(r1.hi(at1(d)) + 0.1, rimZ(d) - (detail ? 1.3 : 0))
      for (let i = 1; i < s.length; i++) {
        const a = s[i - 1], b = s[i]
        q(black, wall(a, lo(a), BACK), wall(b, lo(b), BACK), wall(b, hi(b), BACK), wall(a, hi(a), BACK), inn(a), inn(b))
      }
      for (const [d, k] of [[L0, 1], [L1, -1]] as const) q(black, wall(d, lo(d) - 0.1, BACK - 0.05), wall(d, lo(d) - 0.1, OFF.glass + 0.15), wall(d, hi(d), OFF.glass + 0.15), wall(d, hi(d), BACK - 0.05), [Math.cos(rad(d)) * k, -Math.sin(rad(d)) * k, 0])
    }
    // the jambs
    for (const [d, s] of [[L0, 1], [L1, -1]] as const) {
      const n: V3 = [Math.cos(rad(d)) * s, -Math.sin(rad(d)) * s, 0]
      q(black, wall(d, sill(d) - 0.4, OFF.glass + 0.12), g(d, sill(d) - 0.4, 0), g(d, head(d) + 0.1, 0), wall(d, head(d) + 0.1, OFF.glass + 0.12), n)
      if (detail) q(lanai, g(d, sill(d) - 0.4, 0), g(d, sill(d) - 0.4, DEPTH + 0.1), g(d, head(d) + 0.1, DEPTH + 0.1), g(d, head(d) + 0.1, 0), n)
      q(black, wall(d + s * -0.3, sill(d) - 0.4, OFF.glass + 0.12), wall(d, sill(d) - 0.4, OFF.glass + 0.12), wall(d, head(d) + 0.1, OFF.glass + 0.12), wall(d + s * -0.3, head(d) + 0.1, OFF.glass + 0.12), out(d))
    }
    /** An upright box on the glass line. */
    const post = (d: number, w: number, depth: number, back = 0) => {
      const h = (w / 2 / (rimR(d) - LANAI_D)) * (180 / Math.PI), z0 = sill(d) - 0.6, z1 = head(d) + 0.2
      const a = d - h, b = d + h
      q(black, g(a, z0, back - depth), g(b, z0, back - depth), g(b, z1, back - depth), g(a, z1, back - depth), out(d, 0))
      for (const [e, s] of [[a, -1], [b, 1]] as const) q(black, g(e, z0, back - depth), g(e, z0, back + 0.3), g(e, z1, back + 0.3), g(e, z1, back - depth), [Math.cos(rad(d)) * s, -Math.sin(rad(d)) * s, 0])
      if (detail) q(black, g(a, z0, back + 0.3), g(b, z0, back + 0.3), g(b, z1, back + 0.3), g(a, z1, back + 0.3), inn(d))
    }
    const COLS = [9.7, 16.9, 24.6, 32.2, 40]
    for (const c of COLS) post(c, c === 24.6 ? 0.7 : 1.5, 1)
    if (detail) {
      const edges = [L0, ...COLS, L1]
      for (let i = 1; i < edges.length; i++) for (let k = 1; k < 5; k++) post(edges[i - 1] + ((edges[i] - edges[i - 1]) * k) / 5, 0.32, 0.15)
      // the glazing's rails, and the truss that crosses behind its top
      const rail = (z: number, hgt: number, out0: number, back: number) => {
        for (let i = 1; i < D.length; i++) {
          const a = D[i - 1], b = D[i]
          if (z < Math.max(sill(a), sill(b))) continue
          q(black, g(a, z, -out0), g(b, z, -out0), g(b, z + hgt, -out0), g(a, z + hgt, -out0), out(a, 0), out(b, 0))
          q(black, g(a, z + hgt, -out0), g(b, z + hgt, -out0), g(b, z + hgt, back), g(a, z + hgt, back), UP)
          q(black, g(a, z, -out0), g(b, z, -out0), g(b, z, back), g(a, z, back), DOWN)
        }
      }
      for (let z = 20.5; z < 40; z += 2.9) rail(z, 0.26, 0.1, 0.15)
      rail(35.4, 1.7, -2.5, 3.6)
      // the Al Davis torch: a shaft that swells to the flame's bowl
      const ta = 25.6, tr = rimR(ta) - LANAI_D - 6.5, [tx, ty] = at(ta, tr, 0)
      const prof: [number, number][] = [[1.9, 15], [1.55, 19], [1.5, 22.5], [1.8, 24.5], [2.35, 26.5], [2.6, 28.5], [2.35, 30.5], [1.5, 32], [0, 32.8]]
      const M = 14
      for (let i = 1; i < prof.length; i++) for (let k = 0; k < M; k++) {
        const pt = (j: number, m: number): V3 => { const t = (m / M) * 2 * Math.PI; return [tx + prof[j][0] * Math.cos(t), ty + prof[j][0] * Math.sin(t), prof[j][1]] }
        const nn = (m: number): V3 => { const t = (m / M) * 2 * Math.PI; return [Math.cos(t), Math.sin(t), 0] }
        q(black, pt(i - 1, k), pt(i - 1, k + 1), pt(i, k + 1), pt(i, k), nn(k), nn(k + 1))
      }
    }
  }

  // ------------------------------------------------------------- the roof ---
  const K = 41 // the fabric's edge, this far inside the roof edge all round
  const roofAt = (e: number, n: number) => {
    const x = e - CX, y = n - CY, d = (Math.atan2(x, y) * 180) / Math.PI, r = Math.hypot(x, y), R = rimR(d) + COPING, dd = R - r
    const tab: XY[] = [...ROOF.map(([k, c]) => [k, four(c, d)] as XY), [R, CROWN]]
    if (dd <= tab[0][0]) return tab[0][1]
    for (let i = 1; i < tab.length; i++) if (dd <= tab[i][0]) return tab[i - 1][1] + ((tab[i][1] - tab[i - 1][1]) * (dd - tab[i - 1][0])) / (tab[i][0] - tab[i - 1][0])
    return CROWN
  }
  const inside = (d: number, dist: number): XY => { const p = at(d, rimR(d) + COPING - dist, 0); return [p[0], p[1]] }
  const ringAt = (dist: number, z: (d: number) => number) => (d: number): V3 => [...inside(d, dist), z(d)] as V3
  const hoop = (p: Part, a: (d: number) => V3, b: (d: number) => V3, n: (d: number) => V3) => {
    for (let i = 0; i < N; i++) { const s = i * STEP, t = (i + 1) * STEP; q(p, a(s), a(t), b(t), b(s), n(s), n(t)) }
  }
  const up = () => UP
  const inward = (d: number): V3 => [-Math.sin(rad(d)), -Math.cos(rad(d)), 0]
  const LIP = 0.6
  const edgeIn = detail ? 1.7 : 2.4
  // the lip at the roof's edge
  hoop(black, (d) => wall(d, rimZ(d) - LIP, COPING), (d) => wall(d, rimZ(d), COPING), (d) => out(d, 0))
  hoop(black, (d) => wall(d, rimZ(d) - LIP, COPING), (d) => wall(d, rimZ(d) - LIP, detail ? -0.6 : BACK), () => DOWN)
  const lipIn = ringAt(edgeIn, rimZ)
  hoop(black, (d) => wall(d, rimZ(d), COPING), lipIn, up)
  const z6 = (d: number) => four(ROOF[0][1], d), z20 = (d: number) => four(ROOF[1][1], d), z39 = (d: number) => four(ROOF[2][1], d), z44 = (d: number) => four(ROOF[3][1], d)
  if (detail) {
    // the gutter behind it, a metre deep (lidar)
    hoop(black, lipIn, ringAt(edgeIn, (d) => rimZ(d) - 1.1), inward)
    hoop(black, ringAt(edgeIn, (d) => rimZ(d) - 1.1), ringAt(4.2, (d) => rimZ(d) - 1.1), up)
    hoop(black, ringAt(4.2, (d) => rimZ(d) - 1.1), ringAt(4.2, (d) => z6(d) - 0.2), (d) => out(d, 0))
    hoop(glass, ringAt(4.2, (d) => z6(d) - 0.2), ringAt(6, z6), up)
  } else hoop(glass, lipIn, ringAt(6, z6), up)
  hoop(glass, ringAt(6, z6), ringAt(20, z20), up)
  hoop(glass, ringAt(20, z20), ringAt(39, z39), up)
  // the kerb round the fabric
  const kz = (d: number) => z44(d) + 0.45
  hoop(black, ringAt(39, z39), ringAt(39, kz), (d) => out(d, 0))
  hoop(black, ringAt(39, kz), ringAt(K + 0.6, kz), up)
  const zf = (e: number, n: number) => roofAt(e, n)
  if (!detail) {
    hoop(black, ringAt(K + 0.6, kz), ringAt(K + 0.6, (d) => kz(d) - 2.4), inward)
    const radii = [K + 0.6, 55, 70, 90]
    const R = radii.map((k) => ringAt(k, (d) => { const [e, n] = inside(d, k); return zf(e, n) + (k < 50 ? 0.1 : 0) }))
    for (let i = 1; i < R.length; i++) hoop(etfe, R[i - 1], R[i], up)
    for (let i = 0; i < N; i++) face(etfe, R[3](i * STEP), [CX, CY, CROWN], R[3]((i + 1) * STEP), UP, UP, UP)
  } else {
    hoop(black, ringAt(K + 0.6, kz), ringAt(K + 0.6, (d) => kz(d) - 2.4), inward)
    // a lining under the fabric's edge, so no gap opens at the ends of the cushions
    hoop(glass, ringAt(K, (d) => z44(d) - 1.2), ringAt(56, (d) => { const [e, n] = inside(d, 56); return zf(e, n) - 1.2 }), up)
    // 34 air cushions along the building's axis, valleys and crowns
    const AX = rad(24.5), ux = Math.cos(AX), uy = -Math.sin(AX), vx = Math.sin(AX), vy = Math.cos(AX)
    const P = (u: number, v: number): XY => [CX + ux * u + vx * v, CY + uy * u + vy * v]
    const free = (u: number, v: number) => { const [e, n] = P(u, v), d = (Math.atan2(e - CX, n - CY) * 180) / Math.PI; return rimR(d) + COPING - K - Math.hypot(e - CX, n - CY) }
    const root = (f: (t: number) => number) => { let a = 0, b = 130; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (f(m) > 0) a = m; else b = m } return a }
    const U1 = root((t) => free(t, 0)) - 0.4, U0 = -(root((t) => free(-t, 0)) - 0.4), C = 34, M = 12
    const line = (u: number, crown: number): V3[] => {
      const v1 = root((t) => free(u, t)), v0 = -root((t) => free(u, -t))
      return Array.from({ length: M + 1 }, (_, i) => { const v = v0 + ((v1 - v0) * i) / M, [e, n] = P(u, v); return [e, n, zf(e, n) + crown * Math.min(1, Math.max(0, free(u, v)) / 5)] as V3 })
    }
    const w = (U1 - U0) / C
    let prev = line(U0, 0)
    for (let c = 0; c < C; c++) {
      const a = U0 + c * w, m1 = line(a + w * 0.3, 0.75), m2 = line(a + w * 0.7, 0.75), end = line(a + w, 0)
      const ns: [V3[], V3[], V3][] = [[prev, m1, [-ux * 0.45, -uy * 0.45, 0.89]], [m1, m2, UP], [m2, end, [ux * 0.45, uy * 0.45, 0.89]]]
      for (const [l, r, n] of ns) for (let i = 0; i < M; i++) q(etfe, l[i], r[i], r[i + 1], l[i + 1], n)
      // the cable in the valley
      if (c < C - 1) {
        const s = line(a + w - 0.28, 0), t = line(a + w + 0.28, 0)
        for (let i = 0; i < M; i++) q(glass, [s[i][0], s[i][1], s[i][2] + 0.22], [t[i][0], t[i][1], t[i][2] + 0.22], [t[i + 1][0], t[i + 1][1], t[i + 1][2] + 0.22], [s[i + 1][0], s[i + 1][1], s[i + 1][2] + 0.22], UP)
      }
      prev = end
    }
    // the two gutters across them
    for (const v of [41, -40]) {
      const a = -root((t) => free(-t, v)), b = root((t) => free(t, v)), J = 24
      for (let i = 0; i < J; i++) {
        const s = a + ((b - a) * i) / J, t = a + ((b - a) * (i + 1)) / J
        const pt = (u: number, k: number, dz: number): V3 => { const [e, n] = P(u, v + k); return [e, n, zf(...P(u, v)) + dz] }
        q(glass, pt(s, -0.6, 0.95), pt(t, -0.6, 0.95), pt(t, 0.6, 0.95), pt(s, 0.6, 0.95), UP)
        for (const k of [-0.6, 0.6]) q(glass, pt(s, k, -0.3), pt(t, k, -0.3), pt(t, k, 0.95), pt(s, k, 0.95), [vx * Math.sign(k), vy * Math.sign(k), 0])
      }
    }
    // the eight masts round the fabric
    for (const d of [21, 77, 114, 165, 207, 242, 293.5, 343]) {
      const [x, y] = inside(d, 40), z = z39(d) + 0.5, r = 0.32
      const f = (zz: number, h: number): V3[] => [[x - h, y - h, zz], [x + h, y - h, zz], [x + h, y + h, zz], [x - h, y + h, zz]]
      black.loft([f(z, r), f(z + 13.5, r * 0.6)])
      black.cap(f(z + 13.5, r * 0.6), true)
    }
  }

  // ------------------------------------------------------------ the signs ---
  /** The name: `place` maps the logo's units (u along, v up, w proud) onto the building. */
  const sign = (place: (u: number, v: number, w: number) => V3, front: number, back: number, n: (u: number) => V3) => {
    // long edges are halved until they are short, in the faces and the sides alike, so the letters follow the building's curve
    const LONG = 4, half = (a: P2, b: P2): P2 => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], len = (a: P2, b: P2) => Math.hypot(b[0] - a[0], b[1] - a[1])
    const run = (a: P2, b: P2): P2[] => (!detail || len(a, b) <= LONG ? [a] : [...run(a, half(a, b)), ...run(half(a, b), b)])
    const bend = (c: P2[]) => c.flatMap((a, i) => run(a, c[(i + 1) % c.length]))
    const fine = (a: P2, b: P2, c: P2): [P2, P2, P2][] => {
      const l = [len(a, b), len(b, c), len(c, a)], m = Math.max(...l)
      if (!detail || m <= LONG) return [[a, b, c]]
      if (m === l[0]) { const h = half(a, b); return [...fine(a, h, c), ...fine(h, b, c)] }
      if (m === l[1]) { const h = half(b, c); return [...fine(a, b, h), ...fine(a, h, c)] }
      const h = half(c, a)
      return [...fine(a, b, h), ...fine(h, b, c)]
    }
    const draw = (p: Part, raw: P2[][]) => {
      const cs = raw.map(bend)
      for (const [a, b, c] of fill(raw).flatMap((t) => fine(...t))) face(p, place(a[0], a[1], front), place(b[0], b[1], front), place(c[0], c[1], front), n(a[0]), n(b[0]), n(c[0]))
      if (!detail) return
      const big = cs.reduce((m, c) => (Math.abs(area(c)) > Math.abs(area(m)) ? c : m))
      for (const c of cs) {
        const ccw = area(c) > 0, solid = c === big
        for (let i = 0; i < c.length; i++) {
          const a = c[i], b = c[(i + 1) % c.length]
          // the side's outward direction in the sign's plane
          const s = ccw === solid ? 1 : -1, ou = (b[1] - a[1]) * s, ov = -(b[0] - a[0]) * s
          const p0 = place(a[0], a[1], back), p1 = place(a[0] + ou, a[1] + ov, back)
          const nn: V3 = [p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]], l = Math.hypot(...nn) || 1
          const m: V3 = [nn[0] / l, nn[1] / l, nn[2] / l]
          face(p, p0, place(b[0], b[1], back), place(b[0], b[1], front), m, m, m)
          face(p, p0, place(b[0], b[1], front), place(a[0], a[1], front), m, m, m)
        }
      }
    }
    for (const l of LETTERS) draw(white, l.map(pairs))
    draw(sun, SUN.map(pairs))
  }
  const onWall = (d0: number, d1: number, base: number) => {
    const S = (rad(Math.abs(d1 - d0)) * wallR((d0 + d1) / 2, base + 3)) / 100
    const D = (u: number) => d0 + ((d1 - d0) * u) / 100
    sign((u, v, w) => wall(D(u), base + v * S, w), OFF.glass + 1, OFF.glass + 0.05, (u) => out(D(u)))
  }
  onWall(128.3, 105.2, 39.7)
  if (detail) {
    onWall(331, 307.8, 36.9)
    // the two on the roof, laid out along the edge
    for (const [d0, d1] of [[339.5, 251], [158.5, 71.5]]) {
      const cum: XY[] = [[0, d0]]
      for (let i = 1; i <= 90; i++) {
        const d = d0 + ((d1 - d0) * i) / 90, a = inside(cum[i - 1][1], 12), b = inside(d, 12)
        cum.push([cum[i - 1][0] + Math.hypot(b[0] - a[0], b[1] - a[1]), d])
      }
      const len = cum[90][0], S = len / 100
      const D = (u: number) => { const s = Math.max(0, Math.min(len, u * S)); const i = Math.max(1, cum.findIndex((c) => c[0] >= s - 1e-9)); const [a, b] = [cum[i - 1], cum[i]]; return a[1] + ((b[1] - a[1]) * (s - a[0])) / (b[0] - a[0]) }
      sign((u, v, w) => { const [e, n] = inside(D(u), 12 + v * S); return [e, n, roofAt(e, n) + w] }, 0.55, -0.3, up)
    }
  }

  if (detail) {
    // --------------------------------------------- joints and glazing bars ---
    /** Heights at angle d where the recessed glass shows, from the ground up. */
    const open = (d: number): XY[] => {
      const x = ((d % 360) + 360) % 360, hidden: XY[] = [[topBand(d), 99]]
      for (const r of ribs) for (const e of [x - 360, x, x + 360, x + 720]) if (e >= r.d0 && e <= r.d1) hidden.push([r.lo(e) - 0.1, r.hi(e)])
      if ((x > 75 && x < 95) || (x > 141 && x < 187) || (x > 290 && x < 348)) hidden.push([r1.hi(x >= r1.d0 ? x : x + 360) - 0.3, 99])
      if (inLanai(x)) hidden.push([sill(x) - 1, s1z(x) + 1])
      if (x > 82 && x < 151.5) hidden.push([curve(S9, x, 1), curve(S8, x, 1)])
      if (x > 50 && x < 84) hidden.push([Math.min(r1.hi(x + 360), curve(S5, x, 1)), curve(S5, x, 1)])
      hidden.sort((a, b) => a[0] - b[0])
      const o: XY[] = []
      let z = 0
      for (const [a, b] of hidden) { if (a > z + 0.3) o.push([z, a]); z = Math.max(z, b) }
      return o
    }
    const G = OFF.glass + 0.1
    const bar = (d: number, w: number, p: Part, a: number, b: number, off: number) => {
      const h = (w / 2 / rimR(d)) * (180 / Math.PI)
      q(p, wall(d - h, a, off), wall(d + h, a, off), wall(d + h, b, off), wall(d - h, b, off), out(d))
    }
    for (let d = 1.5; d < 360; d += 3) for (const [a, b] of open(d)) if (b - a > 1) bar(d, 0.24, black, a, b + 0.3, G)
    const cols = Array.from({ length: N + 1 }, (_, i) => open(i * STEP))
    for (const z of [4, 7.2, 10.4, 20, 23.5, 27, 30.5, 34, 37.5, 41, 44.5, 48]) for (let i = 0; i < N; i++) {
      const has = (c: XY[]) => c.some(([a, b]) => z > a - 0.4 && z + 0.2 < b + 0.6)
      if (!has(cols[i]) || !has(cols[i + 1])) continue
      const a = i * STEP, b = a + STEP
      q(black, wall(a, z, G), wall(b, z, G), wall(b, z + 0.2, G), wall(a, z + 0.2, G), out(a), out(b))
    }
    // the bands' panels: a joint every six degrees, and two courses on the top band
    for (const [r, off] of [[r1, flat(OFF.s1)], [r3, o3], [r4, o4], [r5, flat(OFF.s5)], [r8, flat(OFF.s8)]] as const)
      for (let d = Math.ceil((r.d0 + 1) / 3) * 3; d < r.d1 - 1; d += 3) if (r.hi(d) - r.lo(d) > 2.4) {
        const h = (0.07 / rimR(d)) * (180 / Math.PI), z = Math.min(r.hi(Math.max(d - h, r.d0)), r.hi(d), r.hi(Math.min(d + h, r.d1))) - 0.4, o = off(d) + 0.08
        bar(d, 0.14, glass, r.lo(d) + 1.6, z, o)
        q(glass, wall(d - h, z, o), wall(d + h, z, o), wall(d + h, z, o - 0.1), wall(d - h, z, o - 0.1), UP) // closed on top
      }
    for (let d = 1.5; d < 360; d += 3) bar(d, 0.14, glass, topBand(d) + 1.4, rimZ(d) - LIP - 0.05, OFF.top + 0.08)
    strip(glass, 0, 360, (d) => rimZ(d) - 2.7, (d) => rimZ(d) - 2.56, OFF.top + 0.08)

    // ----------------------------------------------- entrances, at grade ---
    // North: a terrace on the overhang's line between two flights of steps,
    // the doors behind four columns, and the welcome sign over them.
    const TZ = 5.5
    const box = (p: Part, d0: number, d1: number, o0: number, o1: number, z0: number, z1: number, sides = true) => {
      const s = steps(d0, d1), g = (d: number, o: number, z: number): V3 => at(d, rimR(d) + COPING + o, z)
      for (let i = 1; i < s.length; i++) {
        const a = s[i - 1], b = s[i]
        q(p, g(a, o1, z0), g(b, o1, z0), g(b, o1, z1), g(a, o1, z1), out(a, 0), out(b, 0))
        if (o0 > -5) q(p, g(a, o0, z0), g(b, o0, z0), g(b, o0, z1), g(a, o0, z1), inward(a), inward(b))
        q(p, g(a, o0, z1), g(b, o0, z1), g(b, o1, z1), g(a, o1, z1), UP)
        if (z0 > 0.1) q(p, g(a, o0, z0), g(b, o0, z0), g(b, o1, z0), g(a, o1, z0), DOWN)
      }
      if (sides) for (const [d, k] of [[d0, -1], [d1, 1]] as const) q(p, g(d, o0, z0), g(d, o1, z0), g(d, o1, z1), g(d, o0, z1), [Math.cos(rad(d)) * k, -Math.sin(rad(d)) * k, 0])
    }
    // the deck stands on columns in front of the lower doors
    box(glass, 21, 33, -12.8, 0, 0, TZ - 0.8)
    box(etfe, 21, 33, -12.8, 3.5, TZ - 0.8, TZ)
    for (let i = 0; i < 4; i++) box(etfe, 21.8 + i * 3.3, 22.3 + i * 3.3, 2.2, 3.3, 0, TZ - 0.75)
    for (let i = 0; i < 9; i++) box(lanai, 21.7 + i * 1.22, 22.7 + i * 1.22, -0.1, 0.12, 0, 3.4)
    box(black, 21, 33, 3.3, 3.62, TZ, TZ + 1.05)
    const ST = 12
    for (let i = 0; i < ST; i++) {
      const z = 0.95 + ((TZ - 0.95) * (i + 1)) / (ST + 1)
      box(etfe, 10.5 + (10.5 * i) / ST, 10.5 + (10.5 * (i + 1)) / ST, -1, 3.5, 0, z)
      box(etfe, 40 - (7 * (i + 1)) / ST, 40 - (7 * i) / ST, -1, 3.5, 0, z)
    }
    /** Glazed doors in a dark frame on the recessed wall, from the ground. */
    const doors = (d0: number, d1: number, top: number, n: number, z0 = 0) => {
      strip(black, d0 - 0.3, d1 + 0.3, () => z0, () => top + 0.5, OFF.glass + 0.2)
      for (let i = 0; i < n; i++) {
        const a = d0 + ((d1 - d0) * i) / n, w = (d1 - d0) / n
        strip(lanai, a + w * 0.1, a + w * 0.9, () => z0, () => top, OFF.glass + 0.32)
      }
    }
    doors(22, 32, TZ + 3, 8, TZ)
    doors(112.3, 123.2, 5.1, 8)
    doors(268.4, 273.9, 7, 4)
    doors(315.2, 320.9, 6.4, 4)
    // "WELCOME TO ALLEGIANT STADIUM"
    const F: Record<string, (p: Pen, x: number) => number> = {
      W: (p, x) => { p.moveTo([x, 1]).lineTo([x + 0.28, 0]).lineTo([x + 0.55, 1]).lineTo([x + 0.82, 0]).lineTo([x + 1.1, 1]); return 1.1 },
      E: (p, x) => { p.moveTo([x + 0.5, 1]).lineTo([x, 1]).lineTo([x, 0]).lineTo([x + 0.5, 0]); p.moveTo([x, 0.5]).lineTo([x + 0.45, 0.5]); return 0.5 },
      L: (p, x) => { p.moveTo([x, 1]).lineTo([x, 0]).lineTo([x + 0.48, 0]); return 0.48 },
      C: (p, x) => { p.moveTo([x + 0.78, 0.82]).lineTo([x + 0.5, 1]).lineTo([x + 0.15, 0.85]).lineTo([x, 0.5]).lineTo([x + 0.15, 0.15]).lineTo([x + 0.5, 0]).lineTo([x + 0.78, 0.18]); return 0.78 },
      O: (p, x) => { p.moveTo([x + 0.5, 0.5]).circle([x + 0.5, 0.5], 0.5); return 1 },
      M: (p, x) => { p.moveTo([x, 0]).lineTo([x + 0.08, 1]).lineTo([x + 0.45, 0.25]).lineTo([x + 0.82, 1]).lineTo([x + 0.9, 0]); return 0.9 },
      T: (p, x) => { p.moveTo([x, 1]).lineTo([x + 0.6, 1]); p.moveTo([x + 0.3, 1]).lineTo([x + 0.3, 0]); return 0.6 },
      A: (p, x) => { p.moveTo([x, 0]).lineTo([x + 0.38, 1]).lineTo([x + 0.76, 0]); p.moveTo([x + 0.14, 0.32]).lineTo([x + 0.62, 0.32]); return 0.76 },
      G: (p, x) => { p.moveTo([x + 0.8, 0.82]).lineTo([x + 0.5, 1]).lineTo([x + 0.15, 0.85]).lineTo([x, 0.5]).lineTo([x + 0.15, 0.15]).lineTo([x + 0.5, 0]).lineTo([x + 0.82, 0.15]).lineTo([x + 0.82, 0.48]).lineTo([x + 0.5, 0.48]); return 0.85 },
      I: (p, x) => { p.moveTo([x, 0]).lineTo([x, 1]); return 0 },
      N: (p, x) => { p.moveTo([x, 0]).lineTo([x, 1]).lineTo([x + 0.7, 0]).lineTo([x + 0.7, 1]); return 0.7 },
      S: (p, x) => { p.moveTo([x + 0.5, 0.85]).lineTo([x + 0.28, 1]).lineTo([x + 0.04, 0.78]).lineTo([x + 0.5, 0.27]).lineTo([x + 0.28, 0]).lineTo([x, 0.15]); return 0.5 },
      D: (p, x) => { p.moveTo([x, 0]).lineTo([x, 1]).lineTo([x + 0.35, 1]).lineTo([x + 0.7, 0.72]).lineTo([x + 0.7, 0.28]).lineTo([x + 0.35, 0]).lineTo([x, 0]); return 0.7 },
      U: (p, x) => { p.moveTo([x, 1]).lineTo([x, 0.25]).lineTo([x + 0.2, 0]).lineTo([x + 0.48, 0]).lineTo([x + 0.68, 0.25]).lineTo([x + 0.68, 1]); return 0.68 },
    }
    const pen = new Pen()
    let x = 0
    for (const ch of 'WELCOME TO ALLEGIANT STADIUM') { if (ch === ' ') x += 0.45; else x += F[ch](pen, x) + 0.36 }
    const D = (u: number) => 29.7 - (10.3 * u) / x
    strokes(white, pen.paths, { width: 0.2, depth: 0.25, place: (u: number, v: number, w: number) => wall(D(u), 9.4 + v * 1.35, OFF.glass + 0.4 + w) })
  }

  return [
    { part: black, material: finish('allegiant-black', 0x4a4f57, 0.4) },
    { part: glass, material: { ...finish('glass-2', 0x5f6b77, 0.24) } },
    { part: white, material: finish('neon-white', 0xfaf6ee) },
    { part: lanai, material: PALETTE.window },
    // The fabric reads silver-grey from above (NAIP), not sky blue; still `glass`.
    { part: etfe, material: { ...PALETTE.glass, color: 0xc3cbd2 } },
    { part: sun, material: finish('neon-orange', 0xf0943a) },
  ]
}

if (import.meta.main) {
  for (const detail of [false, true]) {
    const parts = build(detail)
    const tris = parts.reduce((s, { part }) => s + part.triangles, 0)
    console.log(parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
    const glb = writeGlb('Allegiant Stadium', parts, {
      license: 'CC0-1.0', height: CROWN, bearing: 0, elevation: 0,
      frame: 'Y up, -Z north, +X east, metres; origin at the map anchor (-115.18307, 36.090734), 22 m east of the drum\'s centre; bearing 0',
    })
    if (tris > (detail ? 40000 : 6500) || glb.length > (detail ? 1.5e6 : 250000)) throw new Error(`over budget: ${tris} triangles, ${glb.length} bytes`)
    const out = new URL(`../models/lv-allegiant-stadium${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
    await Bun.write(out, glb)
    console.log(`${out}: ${tris} triangles, ${glb.length} bytes`)
  }
}
