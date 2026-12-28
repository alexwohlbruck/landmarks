/**
 * JFK Airport Terminal 4, Queens: low and detail models. Procedural, CC0-1.0, no textures.
 * bun generators/nyc-jfk-terminal-4.ts
 *
 * Map frame: x = model east, y = model north, z up, metres over the apron. Placed at
 * bearing −29.2°, the grid of the central terminal area; model north is the landside.
 * Anchor kept from the first model: the centroid of OSM way/284907688.
 *
 * Reworked December 2026 from the 2025 model: the signs, the hall's roof and glass, and the plan.
 *
 * Signs (STYLE.md letters only famous signs; the user asked for these). All on the west gable:
 * - "Departures", white letters standing in front of the glass near the canopy. Letterforms from
 *   "Departues.jpg"; size and place from "Airtrain Terminal 4" through a fitted camera: 6.2 m long,
 *   capitals 0.83 m, baseline 17.2 m up. Drawn a quarter larger in the low model.
 * - "T4" with a thin rule beside it, pale letters 4.7 m tall high on the glass. It is in the November
 *   2025 aerial and not in the 2016 and 2021 photos. Traced there after rectifying it with points
 *   measured in the 2016 photo; about 0.24 m a pixel, so its corners are good to about 0.2 m.
 * - Not drawn: two or three lines of small text beside the T4 (too small to read in any open photo);
 *   the airlines' signs and the yellow signs over the doors (they change). Large letters on the
 *   landside glass are left out: the only photos of them carry no sign of a camera and look like
 *   screenshots of a street-imagery service, so they were set aside and rest on nothing here.
 * - Night: no open night photo shows either sign. They are drawn unlit.
 *
 * Measured
 * - Lidar: USGS 3DEP NY_NewYorkCity, flown 2014, 1 m grid, apron at 3.54 m. The roof's profile
 *   (ROOF, WING, RIB) is read straight from it: 21 m at the airside edge, 25.4 at the first crest,
 *   29.0 at the second (29.45 on the ribs), 20.1 over the canopy. Five raised ribs 9 m wide on
 *   35 m centres. The hall spans x −52.7 to 104, the lower wings −141 to 148, the canopy to y 233.
 *   West concourse 12.5 m, its lounge 17; east concourse 16.9; arrivals hall 9.8 to 14.7.
 *   The 2025 model had the wings end at −121 and 146, the big vault at 30.7 m and the ribs elsewhere.
 * - New York State orthoimagery 2024: the skylights along the middle three ribs and across between
 *   them, the vents, the boxes on the canopy, the bar beyond its edge.
 * - "Airtrain Terminal 4" (fitted camera, 1.5 px on the roof's edge): the foot of the ribbed panels
 *   over the gable's glass (LUNE), the mullions, the glass leaning out 5 m over the kerb.
 * - OSM relation/22764807 (Terminal 4) gives the outline. OSM has since split the parking garage and
 *   the walkway off as their own buildings, so the model no longer draws them. The arrivals hall,
 *   way/284907757, is drawn: it is the terminal's lower front.
 *
 * Estimated: the lounges against the airside (built after the flight; plan from the 2024 aerial and
 * the 2025 photo, 17 and 18 m); the east concourse beyond y −45 at the height of the older part; the
 * airside glass from 9.5 m; the concourses' window band; the end of the west concourse (not in the
 * lidar). The east gable mirrors the west one: "JFKNewYorkTerm4 1" shows the same form.
 *
 * Photos: see the catalog's references. No bare metal: the roof is a pale matt membrane, the panels
 * and the mullions are painted.
 */
import { Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { capPoly, quadN, unit } from './nyc-570-lexington'
import { Pen, strokes } from './lettering'
import { type Pt } from './outline-letters'
import { type At, type XY, bar, raised, rect, rod, save, shape, wall } from './coney-kit'

// --- The low buildings, from OSM relation/22764807's outer way (model frame, bearing −29.2°) ---
const WEST: XY[] = [[-120.2, 161.1], [-134.7, 161.1], [-134.9, 168.8], [-149, 168.6], [-148.7, 154.2], [-151.2, 156.7], [-171.7, 163.5], [-171.6, 176.6], [-208.3, 177.1], [-208.5, 155.4], [-178.4, 155.6], [-153.9, 147.6], [-148.4, 147.7], [-148.6, 145.3], [-176.4, 146.1], [-176.2, 138], [-148.4, 137.9], [-148.8, 73.2], [-176.4, 73.5], [-176.4, 65.8], [-149.1, 65.7], [-149.3, 6.4], [-176.4, 6.4], [-176.4, -1.1], [-149.1, -1.1], [-149.4, -74.3], [-176.5, -74], [-176.7, -81.5], [-149.3, -81.8], [-149.3, -141.1], [-176.8, -141.3], [-176.6, -148.9], [-149.2, -149.2], [-149.4, -220.1], [-176.9, -220], [-176.6, -227.9], [-149.4, -228.2], [-149.4, -245.5], [-154.8, -257.8], [-161.7, -254.9], [-182.2, -306.1], [-175.3, -308.8], [-176.1, -310.9], [-202.1, -300.1], [-205.2, -306.8], [-179.1, -317.9], [-190.4, -344.9], [-194.9, -343.1], [-199.7, -354.7], [-194.8, -356.6], [-201.5, -372.8], [-227.8, -362.2], [-230.8, -369.5], [-204.5, -380], [-227, -434.9], [-253.1, -424.3], [-256.2, -431.5], [-229.9, -442.3], [-232, -447.5], [-236.7, -445.5], [-241.5, -457.1], [-236.6, -459], [-252.2, -497.2], [-277.9, -486.7], [-280.9, -493.5], [-258.1, -501.9], [-261.5, -510.5], [-266.3, -512.6], [-274.8, -542.6], [-269.1, -547.2], [-300.1, -622.9], [-305.4, -621], [-314.7, -643.3], [-307.9, -646.2], [-319.4, -675.3], [-325.1, -680.4], [-327.9, -680.6], [-340.8, -713.7], [-334.1, -716.4], [-331.1, -709.1], [-307.8, -717.3], [-312.3, -729.2], [-309, -730.7], [-293.9, -694], [-300.9, -690.6], [-295.5, -677.4], [-301.8, -675.1], [-292.5, -652.8], [-285, -655.6], [-276, -633.9], [-281.8, -631.2], [-250.7, -553], [-240.7, -557.7], [-239.8, -555.6], [-216.9, -565.8], [-214.2, -558.2], [-239, -547.8], [-216.6, -490.9], [-191.1, -501.3], [-188.3, -494.3], [-213.5, -483.8], [-190.8, -429.1], [-165.8, -439.4], [-162.9, -432.2], [-187.9, -421.7], [-160.5, -354.7], [-135.4, -364.7], [-132.4, -357.7], [-157.5, -347.3], [-146.8, -320.9], [-140, -323.6], [-133.9, -308.4], [-109, -319.1], [-106, -311.9], [-131.1, -301.7], [-119.1, -272], [-126.6, -269.1], [-122.1, -258.4], [-121.4, -245.3], [-88.4, -254], [-87, -248.8], [-91.1, -245.3], [-121.8, -239.2], [-121.4, -179.3], [-94.3, -179.3], [-94.2, -171.3], [-121.3, -171.4], [-121, -112.2], [-94.5, -111.4], [-94.4, -103.4], [-121, -103.8], [-120.9, -13.3], [-88.9, -13], [-88.9, -8], [-93.7, -5.6], [-121.1, -5.4], [-120.7, 51.6], [-97.1, 50.9], [-97.1, 44], [-84.9, 44], [-84.9, 79.2], [-96.6, 79.1], [-96.5, 60.6], [-121.5, 60.5], [-121.6, 96.9], [-141, 96.9], [-141, 152], [-120.2, 152]]
const EAST: XY[] = [[104, 97.5], [146.9, 97.5], [146.7, 96], [123.8, 82.4], [127, 76.4], [150.5, 88.1], [189.8, 23.2], [163.1, 4.7], [165.7, 2.9], [193.8, 16.6], [226, -38.7], [196.8, -55.7], [186.6, -70.5], [192, -70.2], [198.7, -57.9], [206.2, -59.3], [229.6, -45.5], [236.8, -57.8], [236.5, -89.7], [231.9, -89.6], [231.8, -122.2], [221.2, -122.2], [221.1, -126.8], [237.3, -126.9], [237.3, -156.7], [231, -156.7], [211.6, -189.5], [184.3, -189.4], [184.1, -192.6], [237.5, -194.8], [237.3, -191.6], [221.5, -191.5], [233, -171.4], [237.2, -171.4], [237.3, -176.6], [267.1, -176.5], [267.1, -170.6], [277.1, -170.7], [293.3, -190.2], [301.8, -183.2], [276.6, -155.2], [267.6, -155], [267.5, -142.7], [277.2, -142.6], [307.8, -129.5], [309.9, -118], [303, -111.8], [303, -126.5], [276.5, -137.8], [267.4, -137.7], [268.2, -54], [253.4, -30.5], [286.1, -21.3], [280, -15.4], [250.6, -25.5], [226.8, 15.3], [244.6, 49.3], [237.6, 51.1], [214.1, 37.3], [193.4, 73], [218.6, 94], [211.8, 95.8], [188.2, 82.3], [171.4, 110.6], [155, 138.7], [155, 202.3], [104, 202.6]]
const NORTHWEST: XY[] = [[-52.7, 152], [-52.7, 202.7], [-70.3, 202.7], [-70.3, 191], [-78.8, 191], [-78.7, 158.4], [-120.2, 158], [-120.2, 152]]
/** Taller parts standing on them: the east concourse, and the lounge on the west one. */
const EAST_HIGH: XY[] = [[149, 119], [149, 95], [151, 87.4], [226.2, -39.2], [237.3, -58.4], [237.1, -156.2], [231.4, -157.2], [236.8, -170.9], [266.6, -170.9], [267.6, -54.2], [253, -31], [170.9, 110.3], [166, 119]]
const LOUNGE: XY[] = [[-161.5, -255.4], [-122.4, -248], [-122.6, -258.4], [-119.8, -272], [-140.6, -322.4], [-181.8, -306.4]]
/** The arrivals hall below the departures road: OSM way/284907757. Its roof climbs to the curved edge. */
const ARR: XY[] = [[-61.2, 256.9], [-45.6, 261.6], [-25.7, 266.1], [-9.6, 268.6], [2.6, 269.9], [14.8, 270.6], [27, 270.8], [39.2, 270.4], [59.5, 268.6], [83.6, 264.4], [112, 257.4]]
const ARR_Y = 247.7

// --- The hall, from the lidar (metres above the apron) ---
/** Roof between the ribs, by y. */
const ROOF: XY[] = [[97, 21], [101, 22.1], [105, 23.1], [109, 24], [114, 24.8], [119, 25.2], [124, 25.4], [131, 25.1], [131.4, 25.2], [139, 26.9], [147, 27.7], [155, 28.7], [163, 29], [169, 29], [175, 28.6], [183, 27.6], [189, 26.6], [195, 25.1], [201, 23.3], [207, 21.6], [213, 20.6], [219, 20.1], [229.5, 20.1]]
/** The ribs' own line where they stand over it, and the roof's line at both gables. */
const RIB: XY[] = [[121.7, 25.6], [131, 27], [139, 27.95], [147, 28.75], [155, 29.2], [163, 29.45], [169, 29.45], [175, 29.05], [183, 28], [189, 27], [195, 25.5], [201, 23.6], [203.5, 22.75]]
const WING: XY[] = [[97, 21], [101, 22.1], [105, 23.1], [109, 24], [114, 24.8], [119, 25.2], [124, 25.4], [131, 25.1], [137, 24.4], [144, 23.3], [148, 22.3], [152, 21.4]]
const X = { west: -141, w: -52.7, e: 104, east: 148 }
const RIBS = [-43, -9, 26, 60, 94], RIB_W = 9
const FLOOR = 12.5
/** Where the leaning landside glass passes the gable's floor line. */
const LEAN = 220.1
/** The foot of the pale panels over the gable's glass (photo "Airtrain Terminal 4"), by y. */
const LUNE: XY[] = [[150, 24.2], [157, 24.75], [164, 24.9], [171, 24.75], [181.5, 24.05], [188.3, 23.4], [195, 22.4], [201.7, 20.9], [208.2, 19.85], [214.7, 19.05], [223, 18.8]]

/** The roof's edge at the gables, at the end ribs' height. */
const SIDE: XY[] = [...ROOF.filter((r) => r[0] < 121), ...RIB, ...ROOF.filter((r) => r[0] > 204)]

const at1 = (t: XY[], y: number) => {
  if (y <= t[0][0]) return t[0][1]
  for (let i = 1; i < t.length; i++) if (y <= t[i][0]) return t[i - 1][1] + ((t[i][1] - t[i - 1][1]) * (y - t[i - 1][0])) / (t[i][0] - t[i - 1][0])
  return t[t.length - 1][1]
}

// --- "Departures", traced from "Departues.jpg": cap height 1, strokes 0.2 wide; [letter, left edge] ---
const LOWER: Record<string, (p: Pen, n: number) => Pen> = {
  D: (p, n) => p.moveTo([0.1, 0.1]).lineTo([0.1, 0.9]).lineTo([0.3, 0.9]).cubicTo([0.88, 0.9], [0.88, 0.1], [0.3, 0.1], n).lineTo([0.1, 0.1]),
  e: (p, n) => p.moveTo([0.12, 0.39]).lineTo([0.62, 0.39]).cubicTo([0.62, 0.74], [0.1, 0.78], [0.1, 0.36], n).cubicTo([0.1, 0.04], [0.42, 0.03], [0.62, 0.13], n),
  p: (p, n) => p.moveTo([0.1, -0.3]).lineTo([0.1, 0.74]).moveTo([0.1, 0.44]).cubicTo([0.2, 0.78], [0.64, 0.74], [0.64, 0.36], n).cubicTo([0.64, -0.02], [0.2, -0.02], [0.1, 0.22], n),
  a: (p, n) => p.moveTo([0.1, 0.62]).cubicTo([0.34, 0.7], [0.54, 0.7], [0.54, 0.42], n).lineTo([0.54, 0]).moveTo([0.54, 0.4]).cubicTo([0.2, 0.42], [0.1, 0.34], [0.1, 0.22], n).cubicTo([0.12, 0.02], [0.46, 0.04], [0.54, 0.24], n),
  r: (p, n) => p.moveTo([0.1, 0]).lineTo([0.1, 0.74]).moveTo([0.1, 0.42]).cubicTo([0.16, 0.62], [0.28, 0.66], [0.44, 0.64], n),
  t: (p, n) => p.moveTo([0.22, 0.95]).lineTo([0.22, 0.24]).cubicTo([0.23, 0.06], [0.36, 0.08], [0.46, 0.1], n).moveTo([0, 0.65]).lineTo([0.46, 0.65]),
  u: (p, n) => p.moveTo([0.1, 0.74]).lineTo([0.1, 0.3]).cubicTo([0.1, -0.02], [0.5, 0.02], [0.56, 0.3], n).moveTo([0.57, 0.74]).lineTo([0.57, 0]),
  s: (p, n) => p.moveTo([0.5, 0.62]).cubicTo([0.3, 0.7], [0.1, 0.68], [0.12, 0.52], n).cubicTo([0.14, 0.36], [0.5, 0.4], [0.5, 0.22], n).cubicTo([0.48, 0.04], [0.22, 0.06], [0.06, 0.12], n),
}
const DEPARTURES: [string, number][] = [['D', 0], ['e', 0.92], ['p', 1.77], ['a', 2.63], ['r', 3.46], ['t', 3.94], ['u', 4.56], ['r', 5.41], ['e', 5.93], ['s', 6.76]]
const DEP = { cap: 0.83, y: 222.1, z: 17.2 }

// --- "T4", traced from the November 2025 aerial, rectified on the gable: metres to the reader's right of the T, and height ---
const T: Pt[] = [[0, 21], [0, 22.1], [4.3, 22.1], [4.3, 21], [3.15, 21], [3.15, 17.4], [1.15, 17.4], [1.15, 21]]
const FOUR: Pt[] = [[3.65, 18.5], [3.65, 19.5], [6.3, 22.1], [8.1, 22.1], [8.1, 19.5], [8.7, 19.5], [8.7, 18.5], [8.1, 18.5], [8.1, 17.4], [6.4, 17.4], [6.4, 18.5]]
const FOUR_EYE: Pt[] = [[5.05, 19.5], [6.4, 19.5], [6.4, 20.85]]
const T4_Y = 181.5

function build(det: boolean) {
  const panel = new Part(), win = new Part(), roof = new Part(), vault = new Part(), trim = new Part(), sign = new Part()
  const glass = det ? new Part() : roof, dark = det ? new Part() : win, bars = det ? new Part() : trim

  /** A low building: walls, one band of glass behind the panels, a roof with a pale edge. */
  const low = (ring0: XY[], z0: number, z1: number, g0: number, g1: number) => {
    const ring = ring0.reduce((s, p, i) => { const q = ring0[(i + 1) % ring0.length]; return s + p[0] * q[1] - q[0] * p[1] }, 0) > 0 ? ring0 : [...ring0].reverse()
    for (let i = 0; i < ring.length; i++) {
      const { L, at } = wall(ring[i], ring[(i + 1) % ring.length])
      rect(panel, at, 0, L, z0, z1, 0)
      if (L < 6 || g1 <= g0) continue
      if (!det) { rect(win, at, 0.6, L - 0.6, g0, g1, 0.06); continue }
      const n = Math.max(1, Math.round(L / 9)), w = (L - 1.2) / n
      for (let k = 0; k < n; k++) rect(win, at, 0.6 + k * w + 0.12, 0.6 + (k + 1) * w - 0.12, g0, g1, 0.06)
      bar(trim, at, 0, L, z1 - 0.5, z1, 0, 0.25, 'tb')
    }
    capPoly(roof, ring, z1)
  }
  low(WEST, 0, FLOOR, 5.6, 10.6)
  low(EAST, 0, FLOOR, 5.6, 10.6)
  low(NORTHWEST, 0, FLOOR, 0, 0)
  low(EAST_HIGH, FLOOR, 16.9, 13.3, 15.9)
  low(LOUNGE, FLOOR, 17, 13.3, 16)
  low([[155, 138.7], [183, 138.7], [183, 202.2], [155, 202.2]], 0, 6.6, 0, 0)
  low([[-60, 206.5], [-52.8, 206.5], [-52.8, 213.6], [-60, 213.6]], 0, 17.4, 0, 0)

  // --- The hall's roof ---
  const top = (p: Part, x0: number, x1: number, t: XY[], y0 = -1e9, y1 = 1e9) => {
    const Y = [...new Set([Math.max(y0, t[0][0]), ...t.map((q) => q[0]).filter((y) => y > y0 && y < y1), Math.min(y1, t[t.length - 1][0])])]
    const N = (y: number): V3 => unit([0, -(at1(t, y + 1.5) - at1(t, y - 1.5)), 3])
    for (let k = 0; k < Y.length - 1; k++) {
      const a = Y[k], b = Y[k + 1]
      quadN(p, [x0, a, at1(t, a)], [x1, a, at1(t, a)], [x1, b, at1(t, b)], [x0, b, at1(t, b)], [N(a), N(a), N(b), N(b)])
    }
  }
  top(vault, X.west, X.w, WING); top(vault, X.e, X.east, WING)
  // the main roof, whole up to the cross skylights, then in strips between the ribs
  const x0 = RIBS[0] - RIB_W / 2, x1 = RIBS[4] + RIB_W / 2
  top(vault, x0, x1, ROOF, -1e9, 131.4); top(vault, x0, x1, ROOF, 139.4)
  // outside the end ribs the roof stays at their height out to the gables
  top(vault, X.w, x0, SIDE); top(vault, x1, X.e, SIDE)
  const gaps = RIBS.slice(1).map((r, i): [number, number] => [RIBS[i] + RIB_W / 2, r - RIB_W / 2])
  for (const [a, b] of gaps) top(glass, a, b, ROOF, 131.4, 139.4)
  // the raised ribs, with the skylight that tapers along the middle three
  for (const [i, x] of RIBS.entries()) {
    const Y = RIB.map((r) => r[0]), h = RIB_W / 2, lit = i > 0 && i < 4
    top(vault, x - h, x + h, RIB)
    const g = (y: number) => (y < 131 ? 2.9 : 1.6 + 2.2 * Math.max(0, (y - 163) / 40) + 0.7 * Math.max(0, (163 - y) / 32))
    for (let k = 0; k < Y.length - 1; k++) {
      const a = Y[k], b = Y[k + 1]
      for (const s of [-1, 1]) {
        const e = x + s * h, q: V3[] = [[e, a, at1(ROOF, a) - 0.05], [e, b, at1(ROOF, b) - 0.05], [e, b, at1(RIB, b)], [e, a, at1(RIB, a)]]
        if (s > 0) trim.quad(q[0], q[1], q[2], q[3]); else trim.quad(q[1], q[0], q[3], q[2])
      }
      if (lit || b <= 131) glass.quad([x - g(a), a, at1(RIB, a) + 0.08], [x + g(a), a, at1(RIB, a) + 0.08], [x + g(b), b, at1(RIB, b) + 0.08], [x - g(b), b, at1(RIB, b) + 0.08])
    }
    trim.quad([x - h, Y[0], at1(ROOF, Y[0]) - 0.05], [x + h, Y[0], at1(ROOF, Y[0]) - 0.05], [x + h, Y[0], RIB[0][1]], [x - h, Y[0], RIB[0][1]])
  }
  // smoke vents and the boxes at the front (aerial)
  if (det) for (const x of [-26, 8.5, 42.5, 76.5]) for (const [y0, y1, z0, z1, w] of [[148.3, 152, 27.5, 29.3, 3.2], [218.6, 225.6, 20, 21.2, 4.2]]) {
    const r: XY[] = [[x - w, y0], [x + w, y0], [x + w, y1], [x - w, y1]]
    for (let k = 0; k < 4; k++) { const f = wall(r[k], r[(k + 1) % 4]); rect(trim, f.at, 0, f.L, z0, z1, 0) }
    capPoly(vault, r, z1)
  }

  /** A gable: the roof's pale edge, ribbed panels under it, glass below them. s runs along y. */
  const gable = (x: number, q: -1 | 1, t: XY[], y0: number, y1: number, foot: (y: number) => number, floor: number, inset: number, mull: number[]) => {
    const Y = [...new Set([y0, ...t.map((r) => r[0]).filter((y) => y > y0 && y < y1), ...(y1 > 220 ? [LEAN] : []), y1])].sort((a, b) => a - b), xi = x - q * inset
    const face = (p: Part, xx: number, a: number, b: number, za: [number, number], zb: [number, number]) => {
      const v: V3[] = [[xx, a, za[0]], [xx, b, zb[0]], [xx, b, zb[1]], [xx, a, za[1]]]
      if (q > 0) p.quad(v[0], v[1], v[2], v[3]); else p.quad(v[1], v[0], v[3], v[2])
    }
    for (let k = 0; k < Y.length - 1; k++) {
      const a = Y[k], b = Y[k + 1], za = at1(t, a), zb = at1(t, b), e = 0.95
      face(trim, x, a, b, [za - e, za], [zb - e, zb])
      const s: V3[] = [[x, a, za - e], [x, b, zb - e], [xi, b, zb - e], [xi, a, za - e]]
      if (q > 0) panel.quad(s[3], s[2], s[1], s[0]); else panel.quad(s[0], s[1], s[2], s[3])
      if (b < 224) face(panel, xi, a, b, [foot(a), za - e], [foot(b), zb - e])
      if (b <= LEAN) face(dark, xi, a, b, [floor, foot(a)], [floor, foot(b)])
    }
    const at: At = (s, z, d = 0) => [xi + q * d, s, z]
    const strip = (p: Part, a: number, b: number, za: number, zb: number, d: number) => face(p, xi + q * d, a, b, [za, zb], [za, zb])
    const yw = Math.min(y1, 218.7)
    rect(panel, q > 0 ? at : (s, z, d) => at(y0 + yw - s, z, d), y0, yw, 0, floor, 0)
    if (y1 > 220) { // the gable's glass runs on to the leaning landside front
      const v: V3[] = [[xi, LEAN, floor], [xi, 223.7, foot(223.7)], [xi, LEAN, foot(LEAN)]], w: V3[] = [[xi, yw, 10], [xi, LEAN, floor], [xi, yw, floor]]
      for (const [a, b, c] of [v, w]) if (q > 0) dark.tri(a, b, c); else dark.tri(b, a, c)
    }
    if (!det) return
    const leanZ = (y: number) => floor + ((y - LEAN) * (foot(223.7) - floor)) / (223.7 - LEAN) // the leaning front's line on the gable
    for (const y of mull) strip(bars, y - 0.13, y + 0.13, y1 > 220 && y > LEAN ? leanZ(y + 0.13) : floor, foot(y), 0.08)
    for (let z = floor + 2.4; z < 25; z += 2.4) {
      const ys = Array.from({ length: 121 }, (_, k) => y0 + ((y1 - y0) * k) / 120).filter((y) => foot(y) > z + 0.2 && (y1 < 220 || leanZ(y) < z))
      if (ys.length > 2) strip(bars, ys[0], ys[ys.length - 1], z - 0.07, z + 0.07, 0.06)
    }
    if (inset > 1) for (let y = 146; y < 206; y += 4.5) { // the ribs of the panels
      const z0 = foot(y), z1 = at1(t, y) - 0.95
      if (z1 - z0 > 0.6) strip(trim, y - 0.16, y + 0.16, z0, z1, 0.1)
    }
  }
  const lune = (y: number) => (y < 150 ? Math.min(at1(LUNE, 150), at1(SIDE, y) - 1.4) : at1(LUNE, y))
  const mull = [159.8, 169.7, 179.5, 188.8, 198.2, 207.2, 215.9, 221.6]
  for (const [x, q] of [[X.w, -1], [X.e, 1]] as [number, -1 | 1][]) gable(x, q, SIDE, 121.7, 229.5, lune, FLOOR, 2, mull)
  for (const [x, q] of [[X.west, -1], [X.east, 1]] as [number, -1 | 1][]) gable(x, q, WING, 97, 152, (y) => at1(WING, y) - 1.5, FLOOR, 0.6, [106, 115.2, 124.4, 133.6, 142.8])

  /** A tall glass front between two heights, leaning by the offsets given. */
  const front = (a: XY, b: XY, z0: number, z1: number, lean: number, bay: number, rows: number) => {
    const { L, at } = wall(a, b), P = (s: number, z: number, d = 0): V3 => at(s, z, d + (lean * (z - z0)) / (z1 - z0))
    dark.quad(P(0, z0), P(L, z0), P(L, z1), P(0, z1))
    const n = Math.round(L / bay)
    for (let i = 0; i <= n; i++) {
      if (!det && i % 2) continue
      const s = (L * i) / n, w = det ? 0.12 : 0.3
      bars.quad(P(s - w, z0, 0.1), P(s + w, z0, 0.1), P(s + w, z1, 0.1), P(s - w, z1, 0.1))
    }
    if (det) for (let i = 1; i < rows; i++) { const z = z0 + ((z1 - z0) * i) / rows; bars.quad(P(0, z - 0.07, 0.08), P(L, z - 0.07, 0.08), P(L, z + 0.07, 0.08), P(0, z + 0.07, 0.08)) }
  }
  // Airside: the glass over the apron, pale panels below it.
  {
    const f = wall([X.west, 97.4], [X.east, 97.4])
    rect(panel, f.at, 0, f.L, 0, 9.5, 0)
    front([X.west, 97.4], [X.east, 97.4], 9.5, 20.1, 0, 9.03, 5)
    bar(trim, f.at, 0, f.L, 20.1, 21, 0, 0.4, 'b')
  }
  // The wings' landside walls over the low roofs.
  for (const [a, b] of [[X.w, X.west], [X.east, X.e]]) { const f = wall([a, 152], [b, 152]); rect(panel, f.at, 0, f.L, FLOOR, 21.4, 0); rect(dark, f.at, 0.6, f.L - 0.6, 14, 20.3, 0.06) }
  // Landside: the glass leans out over the departures kerb, under the deep canopy.
  const Y0 = 218.7, Y1 = 223.7
  {
    const f = wall([X.e - 2, Y0], [X.w + 2, Y0])
    rect(panel, f.at, 0, f.L, 0, 10, 0)
    front([X.e - 2, Y0], [X.w + 2, Y0], 10, 18.9, Y1 - Y0, 9.56, 4)
    const c = wall([X.e, 229.5], [X.w, 229.5])
    bar(trim, c.at, 0, c.L, 19.2, 20.1, 0, 0.02, '')
    panel.quad([X.w, Y1, 18.8], [X.w, 229.5, 19.2], [X.e, 229.5, 19.2], [X.e, Y1, 18.8]) // the soffit, facing down
    // the free bar beyond the canopy's edge, held on outriggers
    bar(trim, c.at, 0, c.L, 19.85, 20.25, 2.9, 3.4)
    if (det) for (let s = 0.3; s < c.L; s += 11.15) {
      const v = (d: number, z: number, k: number): V3 => c.at(s + k * 0.22, z, d)
      for (const k of [-1, 1]) { const g = [v(0, 19.2, k), v(3, 19.9, k), v(3, 20.15, k), v(0, 20.1, k)]; if (k > 0) trim.quad(g[3], g[2], g[1], g[0]); else trim.quad(g[0], g[1], g[2], g[3]) }
      trim.quad(v(0, 20.1, -1), v(3, 20.15, -1), v(3, 20.15, 1), v(0, 20.1, 1)); trim.quad(v(0, 19.2, 1), v(3, 19.9, 1), v(3, 19.9, -1), v(0, 19.2, -1))
    }
  }

  // --- The airside lounges of 2013 to 2015 against the hall: dark glass boxes on columns ---
  for (const [x0, x1, y0, y1, z0, z1] of [[-112, -18, 86.5, 97.3, 7, 16.9], [-79, -51, 79.5, 86.6, 7, 16.9], [58.6, 102.6, 88, 97.3, 7, 18]]) {
    const r: XY[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
    for (const k of [0, 1, 3]) {
      const f = wall(r[k], r[(k + 1) % 4])
      rect(panel, f.at, 0, f.L, z0, z1, 0); rect(dark, f.at, 0.3, f.L - 0.3, z0 + 0.8, z1 - 0.8, 0.06)
      if (det) for (let s = 9; s < f.L - 4; s += 9) rect(bars, f.at, s - 0.1, s + 0.1, z0 + 0.8, z1 - 0.8, 0.12)
    }
    capPoly(roof, r, z1); capPoly(panel, r, z0, false)
    for (let x = x0 + 3; x < x1; x += det ? 11 : 22) for (const y of [y0 + 1.2]) {
      const c: XY[] = [[x - 0.45, y - 0.45], [x + 0.45, y - 0.45], [x + 0.45, y + 0.45], [x - 0.45, y + 0.45]]
      for (let k = 0; k < 4; k++) { const f = wall(c[k], c[(k + 1) % 4]); rect(panel, f.at, 0, f.L, 0, z0, 0) }
    }
  }

  // --- The arrivals hall: a roof that climbs to its curved edge over a leaning glass front ---
  {
    const zr = (y: number) => 9.8 + (y - ARR_Y) * 0.21, W: XY = [-58.7, ARR_Y], E2: XY = [109.1, ARR_Y]
    const inner = ARR.map(([x, y]): XY => [x, y - 2.2]), foot = ARR.map(([x, y]): XY => [x, y - 5.2])
    const y0 = (x: number): V3 => [x, ARR_Y, zr(ARR_Y)]
    for (let i = 0; i < ARR.length - 1; i++) {
      const [a, b] = [ARR[i], ARR[i + 1]], [c, d] = [inner[i], inner[i + 1]], [e, g] = [foot[i], foot[i + 1]]
      vault.quad(y0(a[0]), y0(b[0]), [...b, zr(b[1])], [...a, zr(a[1])])
      trim.quad([...b, zr(b[1]) - 0.7], [...a, zr(a[1]) - 0.7], [...a, zr(a[1])], [...b, zr(b[1])])
      const h = (p: XY) => zr(p[1]) - 0.7
      panel.quad([...a, zr(a[1]) - 0.7], [...b, zr(b[1]) - 0.7], [...d, h(d)], [...c, h(c)])
      dark.quad([...g, 0.2], [...e, 0.2], [...c, h(c)], [...d, h(d)])
      // the white struts that lean in front of the glass
      const n = det ? 3 : 1
      for (let k = 0; k < n; k++) { const t = (k + 0.5) / n, m = (p: XY, q: XY): XY => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]; const u = m(e, g), v = m(c, d); rod(trim, [u[0], u[1] + 0.9, 0.3], [v[0], v[1] + 0.9, h(v)], det ? 0.35 : 0.6) }
    }
    for (const [p, q, s] of [[W, foot[0], -1], [E2, foot[foot.length - 1], 1]] as [XY, XY, number][]) {
      const z = (y: number) => zr(y) - 0.1
      const [a, b] = s < 0 ? [q, p] : [p, q]
      panel.quad([...a, 0], [...b, 0], [...b, z(b[1])], [...a, z(a[1])])
      const o = s < 0 ? inner[0] : inner[inner.length - 1], tip: V3 = [...o, zr(o[1]) - 0.7], g0: V3 = [...q, 0.2], g1: V3 = [...q, z(q[1])] // out to the leaning glass
      if (s < 0) panel.tri(tip, g0, g1); else panel.tri(g0, tip, g1)
    }
    const back = wall(W, E2); rect(panel, back.at, 0, back.L, 0, 9.8, 0)
  }

  // --- The signs on the west gable's glass, read from the west: the reader's right is −y ---
  {
    const x = X.w + 2
    const on = (y: number, z: number): At => (s, v, d = 0) => [x - 0.35 - d, y - s, z + v]
    const pen = new Pen(), n = det ? 8 : 3
    for (const [c, u] of DEPARTURES) pen.add(LOWER[c](new Pen(), n), u)
    const k = det ? 1 : 1.25, at = on(DEP.y + (k - 1) * 3, DEP.z - (k - 1) * 0.3)
    strokes(sign, pen.paths, { width: 0.2, depth: det ? 0.3 : 0.05, flat: !det, place: (u, v, w) => at(u * DEP.cap * k, v * DEP.cap * k, w * DEP.cap * 0.9) })
    const t = on(T4_Y, 0)
    for (const [r, h] of [[T, undefined], [FOUR, [FOUR_EYE]]] as [Pt[], Pt[][] | undefined][]) if (det) raised(sign, t, r, 0, 0.25, h); else shape(sign, t, r, 0.05, h)
    if (det) raised(sign, t, [[9.2, 17.6], [9.42, 17.6], [9.42, 22.1], [9.2, 22.1]], 0, 0.15) // the rule between the T4 and the small text
  }
  return { panel, win, roof, vault, trim, sign, glass, dark, bars }
}

for (const det of [false, true]) {
  const g = build(det)
  await save('JFK Airport Terminal 4', 'nyc-jfk-terminal-4', det, [
    { part: g.panel, material: finish('t4-panel', 0xd3d5d3) },
    { part: g.win, material: { ...PALETTE.window, color: 0x7f9f9b } },
    { part: g.roof, material: PALETTE.roof },
    { part: g.vault, material: finish('t4-roof', 0xe0e1de) },
    { part: g.trim, material: finish('t4-white', 0xf4f4f0) },
    { part: g.sign, material: finish('t4-sign', 0xf5f7ef) },
    ...(det ? [
      { part: g.glass, material: finish('glass-roof', 0x8ba4ae, 0.24) },
      { part: g.dark, material: finish('window-hall', 0x98b5af, 0.35) },
      { part: g.bars, material: finish('t4-mullion', 0xb9c4c1) },
    ] : []),
  ], { bearing: -29.2, osm: 'relation/22764807', height: 29.5 }, 6500)
}
