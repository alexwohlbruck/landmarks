/**
 * Coney Island USA (Sideshows by the Seashore and the Coney Island Museum),
 * 1208 Surf Avenue at West 12th Street, Coney Island: the Childs Restaurant
 * of 1917, John C. Westervelt, architect. Procedural, CC0-1.0, no textures.
 *   bun generators/nyc-coney-island-usa.ts      (writes the low and the detail model)
 * Not the 1923 Childs on the Boardwalk (`nyc-childs-coney-island`).
 *
 * Lettering: STYLE.md's "Famous signs" exception, for the building's own
 * painted words: MUSEUM across the frieze, CURIOSITIES and LIVE SHOWS under
 * the bar's windows (traced from A and B), and the neon FREAK BAR and MUSEUM in the
 * arches. Left out: ENTER 1208, the gift shop's window words, and SIDESHOWS,
 * which a car hides in the only open photo. The banners are artists' work and
 * are drawn in broad colours only, with none of their pictures or words.
 *
 * Map frame: x = east, y = north, z up, metres, placed at bearing 1.5.
 * Anchor: area centroid of OSM way/405892193 (-73.9798443, 40.5752473), whose
 * outline is used as drawn: 17.8 m on Surf Avenue, 33.5 m on West 12th Street.
 *
 * Measured
 * - Lidar (USGS 3DEP NY_NewYorkCity, flown 2014, 0.5 m): eave edge 10.2 m, 1.2 m
 *   out; tile ridge 11.0 m; roof 9.95 m; the rendered roof house over the
 *   south-east corner 12.75 m; the chimney behind it 13.0 m.
 * - Surf Avenue: photo A rectified on the front. Its own perspective gives a
 *   height of 8.63 m to the band under the frieze, which agrees with the lidar.
 *   Arches: flat ellipses 5.0 m wide and 1.25 m high from 3.92 m; windows
 *   2.45 m wide, 6.9 to 8.9 m; cornice 5.94 to 6.3 m; bracket pairs every 2.8 m.
 * - West 12th Street: photo C, by cross-ratio along the wall: six bays of
 *   5.47 m and the banners' real widths.
 * - Published: three bays by six, paired metal brackets, mosaic spandrels, red
 *   Spanish tile (Landmarks Preservation Commission, LP-2410, 2011,
 *   http://s-media.nyc.gov/agencies/lpc/lp/2410.pdf).
 * - NAIP: a pale grey roof.
 * Corrected from the first model: the arches were semicircles; West 12th
 * Street had seven square shops and eleven upper bays; the brackets were
 * single; the eave was 0.6 m too low and 0.3 m short; the roof house was missing.
 * Estimated: the depth of brackets and hoods. The south and west walls are in
 * no photo and stay plain. The eave stops short along the yard side.
 *
 * State shown: 2011 to 2018, the newest open photos. The bannerline is Marie
 * Roberts's of May 2011 (Amusing the Zillion, 2011-05-18), still up in B. The
 * museum's own site says some banners have been added since; no open photo
 * shows them.
 *
 * Night: no open photo after dark. The banners are floodlit by the lamps on
 * the cornice and hoods, some alight at dusk in D; the arches' neon is lit in
 * A and B. The frieze is left dark. No bare metal: brackets are painted.
 *
 * Photos (Wikimedia Commons; all evidence)
 * - A "Coney Island USA.JPG", Peter Greenberg, CC BY-SA 3.0, 2013
 * - B "The Freak Bar.jpg", Lanagaballa7, CC BY-SA 4.0, 2018
 * - C "Coney Island USA east sunny jeh.jpg", Jim.henderson, CC0, 2011
 * - D "CONEY ISLAND MUSEUM.jpg", FilmPens, CC0, 2007
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { prism, capPoly, insetRing, type XY } from './nyc-570-lexington'
import { offsetEdges } from './nyc-dime-savings-bank'
import { outlines, arc, type Glyph, type Pt } from './outline-letters'
import { strokes } from './lettering'

/** A traced word in millimetres from its left foot: each glyph is its outline, then its holes, as s, z, s, z, … */
type Trace = number[][][]

// ---- the traced words, millimetres
const L: Record<string, Trace> = {
  museum: [
    [[13,600,0,53,280,53,293,453,573,273,760,467,793,453,800,60,1113,73,1087,613,820,613,600,387,307,607]],
    [[2833,593,2860,227,2960,113,3100,60,3813,47,4027,113,4120,233,4120,607,3893,600,3840,220,3707,107,3240,127,3080,313,3073,593]],
    [[5600,240,5767,113,5967,53,6480,47,6700,127,6747,193,6727,267,6613,327,6293,347,6180,400,6433,433,6700,347,6827,487,6520,600,5920,600,5767,540,5720,427,6260,253,6073,247,5707,360]],
    [[8580,573,8560,273,8593,53,9633,33,9673,67,9667,193,9567,240,9547,353,8747,373,8813,427,9620,420,9607,593,8833,607]],
    [[11267,567,11267,380,11320,213,11407,107,11560,47,11933,0,12353,40,12507,113,12587,267,12587,580,12393,600,12347,580,12320,280,12227,113,11747,107,11573,227,11500,593]],
    [[14240,587,14247,100,14287,33,14547,33,14553,460,14840,260,15107,453,15147,53,15387,33,15420,67,15393,520,15353,600,15107,580,14860,367,14580,580]],
  ],
  curios: [
    [[107,393,60,373,7,293,0,167,20,93,67,40,107,20,173,20,240,67,247,100,220,127,140,87,113,93,67,147,67,247,80,287,120,320,167,320,227,287,247,327,187,387]],
    [[407,387,387,367,393,100,413,60,460,27,560,27,613,73,633,133,627,380,573,367,573,133,553,107,507,93,453,140,447,373]],
    [[807,367,807,27,860,27,867,140,887,160,940,160,967,133,980,33,1027,20,1040,33,1033,147,1007,193,1033,247,1020,333,973,373], [867,287,887,307,927,307,960,287,967,247,927,213,887,213,867,233]],
    [[1273,380,1253,360,1253,47,1300,27,1320,47,1313,367]],
    [[1607,387,1520,320,1493,173,1520,80,1567,27,1607,7,1667,7,1713,33,1747,80,1767,147,1767,253,1740,320,1693,367], [1620,313,1653,307,1687,273,1700,220,1693,127,1647,80,1607,87,1573,120,1560,173,1567,260]],
    [[1973,380,1913,340,1893,273,1900,240,1960,173,2060,140,2073,100,2047,73,1993,73,1920,107,1900,47,1987,7,2067,7,2133,53,2147,147,2093,207,1980,247,1960,287,1993,320,2100,287,2127,313,2127,347,2060,380]],
    [[2320,380,2300,347,2300,53,2347,33,2367,87,2360,367]],
    [[2500,380,2480,327,2573,287,2573,47,2620,33,2633,47,2633,287,2653,307,2713,313,2720,360,2673,380]],
    [[2953,373,2933,353,2933,40,2987,20,3000,33,2993,360]],
    [[3180,367,3167,340,3173,33,3187,20,3373,20,3387,33,3373,93,3253,93,3233,113,3233,153,3253,173,3327,173,3340,187,3333,227,3253,233,3233,280,3253,300,3373,300,3380,360,3347,373]],
    [[3633,380,3567,347,3540,253,3593,180,3707,140,3720,100,3687,67,3560,100,3547,60,3620,7,3680,0,3767,47,3787,140,3747,193,3633,240,3607,280,3647,320,3693,320,3740,287,3773,320,3707,373]],
  ],
  live: [
    [[10,407,0,393,70,67,117,77,147,63,307,393,240,397,130,160,87,397]],
    [[473,390,433,60,660,53,667,103,640,90,627,117,507,120,500,157,520,207,627,203,637,220,630,243,527,247,527,320,693,327,700,383]],
    [[1283,383,1183,377,1133,340,1110,297,1120,233,1153,200,1277,157,1277,110,1243,87,1197,87,1107,120,1090,67,1180,33,1247,33,1293,53,1340,103,1347,163,1313,207,1170,270,1173,307,1217,333,1270,330,1337,300,1353,350]],
    [[1510,367,1480,40,1540,43,1560,173,1687,160,1680,40,1710,37,1740,353,1700,357,1683,223,1583,227,1557,237,1563,357]],
    [[2087,367,2027,337,1980,277,1967,150,2017,47,2110,17,2167,40,2220,103,2240,227,2190,333,2140,363], [2090,300,2147,293,2180,243,2167,120,2120,80,2067,83,2027,137,2030,240]],
    [[2350,350,2420,33,2477,30,2547,220,2563,233,2613,27,2667,23,2763,337,2717,337,2677,173,2647,123,2593,337,2543,347,2473,140,2457,127,2403,347]],
    [[2860,63,2867,37,2930,7,3000,0,3033,13,3030,73,2973,57,2880,97]],
    [[2940,343,2877,290,2870,223,2917,167,3030,127,3033,190,2940,217,2920,267,2970,300,3030,293,3033,343]],
  ],
}

const FG = 0.3 // the sidewalk over the lowest ground
const BAND0 = 8.96, BAND1 = 9.17, SOFFIT = 9.95, EAVE = 10.2, RIDGE = 11.0, ROOF = 9.95
const OUT = 1.2, IN = 1.1 // the eave's overhang, and the ridge behind the wall
const CORNICE0 = 5.94, CORNICE1 = 6.3
const WIN0 = 6.9, WIN1 = 8.88
// The outline, counter-clockwise from the south-west corner of the main block.
const RING: XY[] = [[-8.72, -11.6], [0.21, -11.6], [0.21, -18.43], [8.37, -18.58], [8.09, 14.87], [-9.66, 15.24]]

// ---- the arches: flat ellipses 5 m wide, 1.25 m high, on straight jambs
const HALF = 2.48, RISE = 1.25, SPRING = 3.92
const SURF = [3.2, 9.0, 14.66], PAIRS_N = [0.4, 3.2, 6.08, 8.94, 11.79, 14.7, 17.55]
const SIDE = [2.8, 8.27, 13.74, 19.21, 24.68, 30.15] // West 12th Street's bays, from the south

/** A frame along a wall a→b (counter-clockwise): s to the reader's right, z up, d out. */
function along(a: XY, b: XY) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: XY = [u[1], -u[0]]
  const at = (s: number, z: number, d = 0): V3 => [a[0] + u[0] * s + n[0] * d, a[1] + u[1] * s + n[1] * d, z]
  return { L, at }
}
type At = (s: number, z: number, d?: number) => V3
const rect = (p: Part, at: At, s0: number, s1: number, z0: number, z1: number, d: number) =>
  p.quad(at(s0, z0, d), at(s1, z0, d), at(s1, z1, d), at(s0, z1, d))
/** A box standing d0…d1 off a wall, open behind. */
function wallBox(p: Part, at: At, s0: number, s1: number, z0: number, z1: number, d0: number, d1: number) {
  rect(p, at, s0, s1, z0, z1, d1)
  p.quad(at(s0, z1, d0), at(s0, z1, d1), at(s1, z1, d1), at(s1, z1, d0))
  p.quad(at(s0, z0, d0), at(s1, z0, d0), at(s1, z0, d1), at(s0, z0, d1))
  p.quad(at(s0, z0, d0), at(s0, z0, d1), at(s0, z1, d1), at(s0, z1, d0))
  p.quad(at(s1, z0, d1), at(s1, z0, d0), at(s1, z1, d0), at(s1, z1, d1))
}
const flat = (p: Part, at: At, d: number, ring: Pt[], holes: Pt[][] = []) => outlines(p, [{ ring, holes }], { depth: 0, flat: true, place: (s, z, w) => at(s, z, d + w) })
const words = (t: Trace, k = 1): Glyph[] => t.map((g) => { const [ring, ...holes] = g.map((r) => Array.from({ length: r.length / 2 }, (_, i): Pt => [(r[2 * i] / 1000) * k, (r[2 * i + 1] / 1000) * k])); return { ring, holes } })
const set = (p: Part, at: At, d: number, g: Glyph[], s0: number, z0: number) => outlines(p, g, { depth: 0, flat: true, place: (u, v, w) => at(s0 + u, z0 + v, d + w) })

export function build(det: boolean) {
  const stucco = new Part(), blue = new Part(), tile = new Part(), win = new Part(), yellow = new Part(), red = new Part()
  // The low model draws the banners' blue pictures in the trim's blue, and the pale roof with the walls.
  const sea = det ? new Part() : blue, dark = det ? new Part() : blue, teal = det ? new Part() : blue, roof = det ? new Part() : stucco
  const neonR = new Part(), neonB = new Part()
  const n = det ? 14 : 8

  // ---- the walls, and the pent roof of red tile on its blue eave; no eave on the party wall to the west
  prism({ wall: stucco, win: null, roof: null, ring: RING, z0: 0, z1: SOFFIT, facade: null, bevel: 0 })
  const out = offsetEdges(RING, [OUT * 0.3, OUT * 0.3, OUT * 0.3, OUT, OUT, 0]), inn = insetRing(RING, IN)
  const r3 = (r: XY[], z: number): V3[] => r.map(([x, y]) => [x, y, z])
  tile.loft([r3(out, EAVE), r3(inn, RIDGE)])
  blue.loft([r3(RING, SOFFIT), r3(out, SOFFIT)]); blue.loft([r3(out, SOFFIT), r3(out, EAVE)])
  roof.loft([r3(inn, RIDGE), r3(inn, ROOF)]); capPoly(roof, inn, ROOF)
  // the rendered roof house on the south-east corner and the chimney behind it
  prism({ wall: stucco, win: null, roof: stucco, ring: [[5.5, -18.5], [8.15, -18.55], [8.13, -16.2], [5.5, -16.2]], z0: ROOF, z1: 12.75, facade: null, bevel: 0 })
  prism({ wall: stucco, win: null, roof: stucco, ring: [[0.5, -18.2], [2.9, -18.2], [2.9, -14.2], [0.5, -14.2]], z0: ROOF - 0.2, z1: 13.0, facade: null, bevel: 0 })

  const N = along(RING[4], RING[5]), E = along(RING[3], RING[4])

  // ---- both fronts: the band under the frieze, the floor cornice, and paired scroll brackets
  const scroll: Pt[] = [[0, 9.17], [0.16, 9.02], [0.3, 9.1], [0.34, 9.3], [0.42, 9.55], [0.66, 9.66], [0.92, 9.74], [0.96, 9.95], [0, 9.95]] // d, z
  const bracket = (at: At, s: number, w = 0.17) => {
    const pr = det ? scroll : ([[0, 9.1], [0.3, 9.1], [0.92, 9.74], [0.92, 9.95], [0, 9.95]] as Pt[])
    for (const e of [-1, 1]) outlines(blue, [{ ring: pr }], { depth: 0, flat: true, place: (d, z, w2) => at(s + e * (w / 2 + w2), z, d) })
    for (let i = 0; i + 1 < pr.length - 1; i++) blue.quad(at(s - w / 2, pr[i][1], pr[i][0]), at(s + w / 2, pr[i][1], pr[i][0]), at(s + w / 2, pr[i + 1][1], pr[i + 1][0]), at(s - w / 2, pr[i + 1][1], pr[i + 1][0]))
  }
  const front = (F: { L: number; at: At }, pairs: number[]) => {
    wallBox(blue, F.at, 0, F.L, BAND0, BAND1, 0, 0.1)
    wallBox(blue, F.at, -0.1, F.L + 0.1, CORNICE0, CORNICE1, 0, 0.28)
    for (const c of pairs) if (det) for (const e of [-0.24, 0.24]) bracket(F.at, c + e); else bracket(F.at, c, 0.42)
  }
  front(N, PAIRS_N)
  front(E, Array.from({ length: 13 }, (_, i) => 0.4 + i * 2.72))

  const ellipse = (c: number, a: number, b: number): Pt[] => arc([c, SPRING], a, b, 0, 180, n)
  /** An arched opening: glass, a blue reveal round the head, the shutter housing across the springing. */
  const opening = (at: At, c: number) => {
    flat(win, at, 0.03, [[c - HALF, FG], [c + HALF, FG], ...ellipse(c, HALF, RISE)])
    flat(blue, at, 0.05, [...ellipse(c, HALF + 0.14, RISE + 0.14), ...ellipse(c, HALF, RISE).reverse()])
    if (det) wallBox(dark, at, c - HALF - 0.15, c + HALF + 0.15, 3.68, 3.95, 0, 0.3)
    else rect(blue, at, c - HALF, c + HALF, 3.7, 3.95, 0.06)
    for (const e of [-1, 1]) rect(blue, at, Math.min(c + e * HALF, c + e * (HALF - 0.32)), Math.max(c + e * HALF, c + e * (HALF - 0.32)), FG, 3.7, 0.06)
    if (!det) return
    for (const x of [-0.85, 0.85]) rect(dark, at, c + x - 0.05, c + x + 0.05, FG + 0.7, SPRING + RISE * Math.sqrt(1 - (x / HALF) ** 2) - 0.03, 0.05)
    rect(blue, at, c - HALF + 0.32, c + HALF - 0.32, 3.4, 3.68, 0.06)
  }
  /** The mosaic triangles between the arches: whole ones on the piers, halves at the corners. */
  const mosaic = (at: At, c: number, side: -1 | 0 | 1) => {
    const h = 0.76, T: Pt[] = side ? [[c, 5.5], [c + side * h, 5.5], [c, 4.86]] : [[c - h, 5.5], [c, 4.86], [c + h, 5.5]]
    flat(yellow, at, 0.03, T)
  }
  /** An upper window: a blue frame in the wall, two sashes and a sill. */
  const upper = (at: At, c: number) => {
    const w = 1.23
    rect(blue, at, c - w, c + w, WIN0, WIN1, 0.03)
    for (const [a, b] of [[c - w + 0.09, c - 0.07], [c + 0.07, c + w - 0.09]]) rect(win, at, a, b, WIN0 + 0.08, WIN1 - 0.09, 0.05)
    if (!det) return
    wallBox(blue, at, c - w - 0.07, c + w + 0.07, WIN0 - 0.15, WIN0, 0, 0.12)
    for (const e of [-0.64, 0.64]) for (const z of [7.55, 8.2]) rect(blue, at, c + e - 0.5, c + e + 0.5, z - 0.025, z + 0.025, 0.06)
  }

  // ---- Surf Avenue
  for (const c of SURF) { opening(N.at, c); upper(N.at, c) }
  mosaic(N.at, 0.42, 1); mosaic(N.at, 6.1, 0); mosaic(N.at, 11.83, 0); mosaic(N.at, N.L - 0.42, -1)
  set(red, N.at, 0.04, words(L.museum), 1.17, 9.23)
  if (det) {
    // the bar's window: a teal film cut in waves, the blue panel lettered CURIOSITIES
    const waves = (at: At, c: number, a: number, b: number) => {
      const r: Pt[] = [[c + b, 0.97], [c + b, 1.6]], k = Math.round((b - a) / 0.28), w = (b - a) / k
      for (let i = k - 1; i >= 0; i--) r.push([c + a + (i + 0.35) * w, 1.72], [c + a + i * w, 1.6])
      flat(teal, at, 0.045, [[c + a, 0.97], ...r])
      rect(blue, at, c + a, c + b, FG, 0.97, 0.06)
    }
    waves(N.at, SURF[0], -HALF + 0.32, HALF - 0.32); waves(N.at, SURF[1], -0.4, HALF - 0.32); waves(E.at, SIDE[5], -HALF + 0.32, HALF - 0.32)
    set(stucco, N.at, 0.08, words(L.curios), 1.3, 0.44)
    const live = words(L.live, 0.98)
    live.push({ ring: [[-0.86, 0], [-0.58, 0], [-0.58, 0.08], [-0.76, 0.08], [-0.76, 0.41], [-0.86, 0.41]] }, { ring: [[-0.4, 0], [-0.3, 0], [-0.3, 0.41], [-0.4, 0.41]] })
    set(stucco, E.at, 0.08, live, 29.3, 0.44)
    // the door in the middle arch
    rect(dark, N.at, SURF[1] - HALF + 0.32, SURF[1] - 0.45, FG, 2.55, 0.05); rect(win, N.at, SURF[1] - HALF + 0.5, SURF[1] - 0.65, FG + 0.1, 2.4, 0.07)
    // the two neon words in the arches, their tubes' centre-lines traced from A
    const tubes = (p: Part, paths: Pt[][], at: At, c: number) => {
      const xs = paths.flat().map((q) => q[0]), mid = (Math.min(...xs) + Math.max(...xs)) / 2
      strokes(p, paths, { width: 24, depth: 0, flat: true, place: (u, v, w) => at(c + (u - mid) / 771, 4.33 + (385 - v) / 771, 0.07 + w) })
    }
    const shift = (paths: Pt[][], dx: number) => paths.map((q) => q.map(([x, y]): Pt => [x + dx, y]))
    const A: Pt[][] = [[[430, 380], [435, 295], [428, 245], [442, 125], [460, 112], [475, 125], [495, 245], [488, 295], [495, 380]], [[435, 295], [488, 295]]]
    const R: Pt[][] = [[[248, 380], [243, 245], [248, 125], [268, 112], [298, 114], [315, 130], [318, 215], [300, 243], [243, 245]], [[300, 243], [318, 380]]]
    tubes(neonR, [
      [[165, 380], [158, 245], [165, 125], [185, 112], [215, 118], [222, 215]], [[158, 245], [212, 245]], ...R,
      [[400, 210], [405, 125], [385, 112], [355, 115], [345, 130], [340, 245], [348, 370], [375, 378], [405, 370], [412, 295]], [[340, 245], [392, 245]], ...A,
      [[525, 380], [520, 245], [525, 120]], [[603, 120], [528, 275]], [[563, 225], [603, 375]],
      [[665, 375], [655, 245], [665, 120], [695, 112], [710, 130], [710, 215], [690, 243], [655, 245]], [[690, 243], [728, 270], [730, 350], [705, 378], [665, 375]],
      ...shift(A, 327), ...shift(R, 602),
    ], N.at, SURF[0])
    const M: Pt[][] = [[[1268, 395], [1258, 250], [1270, 130], [1290, 128], [1310, 370], [1328, 130], [1348, 128], [1358, 250], [1355, 395]]]
    const U: Pt[][] = [[[1380, 130], [1385, 250], [1392, 375], [1415, 390], [1440, 375], [1445, 250], [1437, 130]]]
    tubes(neonB, [...M, ...U,
      [[1508, 210], [1505, 135], [1480, 125], [1455, 135], [1455, 190], [1520, 320], [1518, 380], [1490, 398], [1465, 380], [1462, 300]],
      [[1600, 200], [1598, 130], [1570, 122], [1542, 135], [1537, 250], [1545, 380], [1570, 395], [1600, 380], [1602, 300]], [[1537, 255], [1590, 255]],
      ...shift(U, 233), ...shift(M, 449),
    ], N.at, SURF[1])
    // vents in the frieze's two Us
    for (const s of [4.63, 13.06]) rect(dark, N.at, s - 0.3, s + 0.3, 9.42, 9.64, 0.05)
  }

  // ---- West 12th Street: six bays, the arch open only at the corner, the rest behind the banners
  SIDE.forEach((c, i) => {
    upper(E.at, c)
    if (i === 5) return opening(E.at, c)
    if (i === 0) { // the show's own door, blue, beside a painted banner
      rect(blue, E.at, 1.75, 2.75, FG, 2.6, 0.05); banner(E.at, 3.0, 5.4, FG + 0.1, 2.6, 'blue'); return
    }
    rect(win, E.at, c - HALF, c + HALF, FG, 3.2, 0.04)
    if (det) { wallBox(dark, E.at, c - HALF - 0.1, c + HALF + 0.1, 3.2, 3.6, 0, 0.45); for (const x of [-0.85, 0.85]) rect(dark, E.at, c + x - 0.05, c + x + 0.05, FG, 3.2, 0.06) } else rect(blue, E.at, c - HALF, c + HALF, 3.2, 3.55, 0.06)
  })
  mosaic(E.at, E.L - 0.42, -1); if (det) flat(yellow, E.at, 0.03, [[27.35, 5.5], [28.1, 5.5], [27.35 + 0.25, 4.95]])
  /** A painted banner, in its broad colours only: a red border, a yellow or pictured field, a white roundel. */
  function banner(at: At, s0: number, s1: number, z0: number, z1: number, field: 'yellow' | 'blue' | 'teal') {
    const m = 0.13, H = z1 - z0
    rect(red, at, s0, s1, z0, z1, 0.05)
    rect(field === 'teal' ? teal : yellow, at, s0 + m, s1 - m, z0 + m, z1 - m, 0.065)
    if (field === 'blue') rect(sea, at, s0 + m, s1 - m, z0 + m + H * 0.13, z1 - m - H * 0.17, 0.08)
    if (det && s1 - s0 > 1.4) flat(stucco, at, 0.095, arc([s1 - m - 0.42, z0 + m + 0.45], 0.25, 0.27, 0, 330, 11))
  }
  for (let i = 0; i < 5; i++) banner(E.at, SIDE[i] + 1.5, SIDE[i] + 3.97, 6.68, 8.9, i === 4 ? 'teal' : 'yellow')
  banner(E.at, 31.55, 33.05, 6.68, 8.9, 'yellow')
  // the bannerline over the shops, its nine real widths
  const cuts = [0.45, 1.98, 3.82, 5.42, 7.22, 8.83, 10.78, 15.5, 22.9, 27.2]
  for (let i = 0; i < 9; i++) banner(E.at, cuts[i] + 0.04, cuts[i + 1] - 0.04, 4.0, 5.86, 'blue')
  return { stucco, blue, tile, win, yellow, red, sea, dark, teal, roof, neonR, neonB }
}

/** The banners on West 12th Street are lit by the lamps on the cornice and the shops' hoods; the rest is dark. */
const lit = (p: V3, n: V3) => (n[0] > 0.9 && p[0] > 7.9 && (p[2] > 6 || p[1] < 8.7) && p[2] > 3.9 && p[2] < 8.95 ? (p[2] < 5.9 ? 0.8 : 0.5) : 0)

if (import.meta.main) for (const det of [false, true]) {
  const m = build(det)
  const parts = [
    { part: m.stucco, material: finish('ciusa-stucco', 0xe9e3d6) },
    { part: m.blue, material: { ...finish('ciusa-blue', 0x3f93c6), ...(det ? {} : { floodlight: (p: V3, n: V3) => (p[2] < 5.5 && p[0] > 8.1 && p[0] < 8.5 ? lit(p, n) : 0) }) } },
    { part: m.tile, material: finish('ciusa-tile', 0x9c5f4e) },
    { part: m.win, material: PALETTE.window },
    { part: m.yellow, material: { ...finish('ciusa-yellow', 0xe6b93a), floodlight: lit } },
    { part: m.red, material: { ...finish('ciusa-red', 0xc4383a), floodlight: lit } },
    ...(det ? [
      { part: m.sea, material: { ...finish('ciusa-banner-blue', 0x2f55c0), floodlight: lit } },
      { part: m.dark, material: finish('ciusa-dark', 0x4a4f57) },
      { part: m.teal, material: { ...finish('ciusa-teal', 0x86c2b6), floodlight: lit } },
      { part: m.roof, material: finish('ciusa-roof', 0xc9cbca) },
      { part: m.neonR, material: finish('neon-ciusa-red', 0xf0553f) },
      { part: m.neonB, material: finish('neon-ciusa-blue', 0x7fa6f5) },
    ] : []),
  ]
  const triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
  const glb = writeGlb('Coney Island USA', parts, {
    license: 'CC0-1.0', bearing: 1.5, osm: 'way/405892193', height: 13,
    frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
  })
  console.log(`nyc-coney-island-usa${det ? '.detail' : ''}: ${triangles} triangles, ${glb.length} bytes; ${parts.map((x) => `${x.material.name} ${x.part.triangles}`).join(', ')}`)
  if (triangles > (det ? 40000 : 5000) || glb.length > (det ? 1_500_000 : 250_000)) throw new Error('budget exceeded')
  await Bun.write(new URL(`../models/nyc-coney-island-usa${det ? '.detail' : ''}.glb`, import.meta.url).pathname, glb)
}
