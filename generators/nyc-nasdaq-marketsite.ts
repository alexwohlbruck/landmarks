/**
 * Nasdaq MarketSite (1999-2000), the cylindrical LED screen on the north-west
 * corner of 4 Times Square, Broadway at West 43rd Street, Times Square,
 * Manhattan, as in May 2026. Procedural, CC0-1.0.
 *   bun generators/nyc-nasdaq-marketsite.ts   (writes the low and the detail GLB)
 *
 * Signage only: replaces nothing. 4 Times Square stays the map's own OSM
 * building: outline way/86121620 and its parts, of which this corner is
 *   way/259054247  the drum, a circle of radius 8.44 m, min_height 10, height 40;
 *   way/259054246  the studio drum under it, radius about 7.2 m, height 10;
 *   way/259054245, way/259054248  the 35 m podium either side, hugging the drum;
 *   way/259051450  the 80 m block behind it.
 * The origin is the centre of the OSM drum (-73.9859953, 40.7563467, fitted
 * to way/86121620's rounded corner within 0.06 m), bearing 0: x east, y
 * north, z up, metres, y = 0 the street. The screen's back stands 0.3 m
 * outside the drum and runs from bearing 275 to 39 degrees, where it meets
 * the podium. Above the drum part's 40 m the real screen goes on to 48 m, so
 * the model closes and roofs the drum there itself.
 *
 * Lettering: STYLE.md letters only famous signs. The exception the user asked
 * for in the sign sweep of December 2026: Nasdaq's own mark and name, there in
 * every photo from 2021 to May 2026. What the screen shows above them changes
 * all day and is one plain Nasdaq blue (p3, Nasdaq's own content).
 *
 * Measured in 2026 with one joint camera fit of p3, p4 and z40 on the drum
 * (69 window positions, the rims, the logo; 1 to 8 px in 1280 px wide
 * copies; focal lengths from EXIF, the pavement as datum). Old values in
 * brackets:
 * - the windows: FIVE rows (six) 4.35 m apart, 27.2 degrees apart in a row,
 *   each row stepping round by a third of that, so they run in slanting lines
 *   (a chequerboard). Wikipedia: "thirty square windows ... five rows";
 * - the foot of the screen 10.95 m, the top of the black band 15.4 m (11.0 and
 *   16.2), the top 47.8 m (lidar 48.1);
 * - the logo: baseline 12.65 m, cap height 1.6 m, 60 degrees wide with the mark.
 * Published (Wikipedia "Nasdaq MarketSite", "4 Times Square"): the display
 * 120 ft (37 m) high, 18 in thick; office windows 5 x 7 ft (1.5 x 2.1 m); a
 * three-storey glass studio below.
 * From p4: the studio's bands: ground glazing to 2.75 m, a grey band to 3.6,
 * glass to 7.5 with a rail at 4.05-4.85, a projecting ledge, a grey spandrel
 * to 8.3 and glass above, which the model stops at the map's drum (10 m).
 * Estimated: the joints between the studio's panes (one in 8 degrees), the
 * windows' reveal (0.35 m; they sit back behind the LEDs in p1 and p3).
 *
 * The logo is the outline of the real letters, traced by computer from p4
 * after unrolling the drum with the fitted camera; straight edges are then
 * squared. It keeps its angular place and is drawn at 0.95 of its size,
 * since the map's drum is a little narrower than the fitted one.
 *
 * Night: the screen, mark and name glow (n1, n3, n4); the studio is `window`
 * and glows, as its lit rooms do in n4; the office windows are `glass-office`,
 * which reflects the sky by day (z40) and stays dark, as they are in p4 and n3.
 * Bare metal: none. The cabinet is black LED panel, the studio's bands are
 * matt grey in p4.
 *
 * Photos (EVIDENCE):
 * - p1 "Nasdaq MarketSite (51494550508).jpg", Ajay Suresh, CC BY 2.0.
 *   https://commons.wikimedia.org/wiki/File:Nasdaq_MarketSite_(51494550508).jpg
 * - p3 "Nasdaq Tower May 2026.jpg", Nielsoncaetanosalmeron, CC BY 4.0.
 *   https://commons.wikimedia.org/wiki/File:Nasdaq_Tower_May_2026.jpg
 * - p4 "NASA Mars Perseverance on Nasdaq MarketSite (NHQ202102180119).jpg",
 *   NASA/Emma Howells, public domain: the logo's trace, the studio.
 *   https://commons.wikimedia.org/wiki/File:NASA_Mars_Perseverance_on_Nasdaq_MarketSite_(NHQ202102180119).jpg
 * - z40 "NASA Artemis II Crew Rings Nasdaq Closing Bell (NHQ202604300040).jpg",
 *   NASA/Bill Ingalls, public domain, 30 April 2026.
 *   https://commons.wikimedia.org/wiki/File:NASA_Artemis_II_Crew_Rings_Nasdaq_Closing_Bell_(NHQ202604300040).jpg
 * - p6 "NASA Mars Perseverance on Nasdaq MarketSite (NHQ202102180118).jpg",
 *   NASA/Emma Howells, public domain.
 *   https://commons.wikimedia.org/wiki/File:NASA_Mars_Perseverance_on_Nasdaq_MarketSite_(NHQ202102180118).jpg
 * - p5 "Times sqare Nasdaq.jpg", Kerrbenj, CC BY-SA 1.0.
 *   https://commons.wikimedia.org/wiki/File:Times_sqare_Nasdaq.jpg
 * - n1 "NASDAQ Times Square - panoramio.jpg", Roman SUZUKI, CC BY 3.0: dusk.
 *   https://commons.wikimedia.org/wiki/File:NASDAQ_Times_Square_-_panoramio.jpg
 * - n3 "Naava nasdaq times square.jpg", Aavikkovarpunen, CC BY-SA 4.0: dusk.
 *   https://commons.wikimedia.org/wiki/File:Naava_nasdaq_times_square.jpg
 * - n4 "4 & 1 Times Square", edenpictures (Flickr), CC BY 2.0: night.
 *   https://www.flickr.com/photos/10485077@N06/49575783063
 *
 * Doubts: the fit gives the windows and logo relative to each other; where
 * they stand by the compass rests on the logo facing the corner's bisector
 * (bearing 338), as before. The real screen wraps about 35 degrees further
 * than OSM's podium leaves room for, so its sixth window in each row is lost.
 */
import { Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { outlines, type Glyph } from './outline-letters'
import { save } from './nyc-two-times-square-signs'

const R_HOST = 8.44 // OSM drum (way/259054247)
const RB = R_HOST + 0.3 // screen back
const RF = RB + 0.6 // screen face
const Z0 = 10.95, ZB = 15.4, Z1 = 48.0 // screen foot, band top, screen top
const A0 = 275, A1 = 399 // screen arc, bearings (clockwise through north)
const MID = 338 // the corner's bisector, where the logo is centred

const rad = (d: number) => (d * Math.PI) / 180
/** A point at bearing b (degrees), radius r, height z. */
const at = (b: number, r: number, z: number): V3 => [r * Math.sin(rad(b)), r * Math.cos(rad(b)), z]
const radial = (b: number, s = 1): V3 => [s * Math.sin(rad(b)), s * Math.cos(rad(b)), 0]

/** A smooth cylindrical band, bearings b0..b1, facing out (s = 1) or in (s = -1). */
function band(p: Part, r: number, b0: number, b1: number, z0: number, z1: number, n: number, s = 1) {
  for (let i = 0; i < n; i++) {
    const c0 = b0 + ((b1 - b0) * i) / n, c1 = b0 + ((b1 - b0) * (i + 1)) / n
    const a = at(c0, r, z0), b = at(c1, r, z0), c = at(c1, r, z1), d = at(c0, r, z1)
    const N = [radial(c0, s), radial(c1, s), radial(c1, s), radial(c0, s)]
    p.tri(a, b, c, [0, 0], [0, 0], [0, 0], [N[0], N[1], N[2]])
    p.tri(a, c, d, [0, 0], [0, 0], [0, 0], [N[0], N[2], N[3]])
  }
}
/** A flat annulus sector at height z, facing up or down. */
function ring(p: Part, r0: number, r1: number, b0: number, b1: number, z: number, n: number, up: boolean) {
  for (let i = 0; i < n; i++) {
    const c0 = b0 + ((b1 - b0) * i) / n, c1 = b0 + ((b1 - b0) * (i + 1)) / n
    qf(p, at(c0, r0, z), at(c0, r1, z), at(c1, r1, z), at(c1, r0, z), [0, 0, up ? 1 : -1])
  }
}
/** A quad wound to face `want`. */
function qf(p: Part, a: V3, b: V3, c: V3, d: V3, want: V3) {
  const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
  const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]
  if (n[0] * want[0] + n[1] * want[1] + n[2] * want[2] >= 0) p.quad(a, b, c, d)
  else p.quad(d, c, b, a)
}
/** A radial end face at bearing b, from r0 to r1, facing along the arc (+1 clockwise, -1 back). */
function end(p: Part, b: number, r0: number, r1: number, z0: number, z1: number, dir: number) {
  qf(p, at(b, r0, z0), at(b, r1, z0), at(b, r1, z1), at(b, r0, z1), [dir * Math.cos(rad(b)), -dir * Math.sin(rad(b)), 0])
}

/** The office windows: bearing and height of each centre. */
const WW = (1.5 / RF) * (180 / Math.PI), WH = 2.1
const ROWS: [z: number, off: number][] = [[45.1, 12.6], [40.75, -5.4], [36.4, 3.5], [32.05, 12.6], [27.7, -5.4]]
const HOLES = ROWS.map(([z, off]) => ({ z, at: [-3, -2, -1, 0, 1, 2].map((j) => MID + off + 27.2 * j).filter((b) => b - WW / 2 > A0 + 2 && b + WW / 2 < A1 - 2) }))

/** The mark and the name, in metres on the unrolled drum: u from the middle, v from the baseline (p4). */
const WORD: Glyph[] = [
  { ring: [[-0.448, 0.005], [-0.448, 1.598], [-0.717, 1.598], [-0.717, 0.4], [-1.42, 1.598], [-1.785, 1.598], [-1.785, 0.005], [-1.516, 0.005], [-1.516, 1.22], [-0.805, 0.005]] },
  { ring: [[0.845,0.036],[0.845,0.882],[0.823,1.023],[0.766,1.13],[0.682,1.2],[0.596,1.232],[0.364,1.264],[0.145,1.255],[-0.155,1.2],[-0.155,0.99],[0.209,1.036],[0.427,1.027],[0.525,0.988],[0.564,0.882],[0.564,0.787],[0.125,0.775],[-0.055,0.718],[-0.148,0.648],[-0.213,0.54],[-0.236,0.445],[-0.236,0.345],[-0.208,0.219],[-0.139,0.106],[0.013,0.022],[0.218,-0.009],[0.664,0.009]], holes: [[[0.58,0.59],[0.58,0.21],[0.418,0.191],[0.197,0.206],[0.129,0.229],[0.056,0.301],[0.036,0.391],[0.044,0.447],[0.079,0.512],[0.121,0.543],[0.264,0.582]]] },
  { ring: [[1.074,0.056],[1.382,0.009],[1.723,0.031],[1.899,0.11],[1.999,0.21],[2.051,0.378],[2.038,0.51],[1.994,0.603],[1.897,0.688],[1.795,0.731],[1.41,0.829],[1.361,0.861],[1.338,0.919],[1.366,0.988],[1.482,1.036],[1.745,1.045],[1.965,1.014],[1.965,1.235],[1.621,1.275],[1.351,1.249],[1.21,1.19],[1.101,1.081],[1.069,1.004],[1.055,0.882],[1.091,0.745],[1.134,0.688],[1.192,0.638],[1.296,0.587],[1.688,0.479],[1.747,0.429],[1.764,0.373],[1.708,0.283],[1.555,0.236],[1.445,0.227],[1.074,0.277]] },
  { ring: [[3.3,1.745],[3.022,1.745],[3.022,1.273],[2.736,1.282],[2.557,1.243],[2.397,1.157],[2.296,1.049],[2.239,0.952],[2.182,0.718],[2.182,0.555],[2.216,0.397],[2.325,0.206],[2.503,0.075],[2.736,0.009],[3.064,0.018],[3.3,0.05]], holes: [[[3.022,1.045],[3.022,0.245],[2.955,0.227],[2.827,0.227],[2.665,0.274],[2.579,0.334],[2.487,0.505],[2.473,0.691],[2.521,0.888],[2.588,0.975],[2.714,1.04],[2.782,1.055]]] },
  { ring: [[4.614,0.06],[4.614,0.927],[4.586,1.068],[4.521,1.175],[4.425,1.243],[4.236,1.291],[3.864,1.291],[3.598,1.236],[3.598,1.022],[3.955,1.073],[4.213,1.058],[4.3,1.0],[4.335,0.9],[4.335,0.823],[4.018,0.827],[3.832,0.804],[3.73,0.77],[3.613,0.696],[3.555,0.618],[3.518,0.491],[3.522,0.331],[3.597,0.161],[3.742,0.069],[3.973,0.027],[4.4,0.036]], holes: [[[4.342,0.245],[4.155,0.227],[3.984,0.239],[3.882,0.273],[3.839,0.303],[3.797,0.379],[3.791,0.436],[3.812,0.516],[3.873,0.582],[3.962,0.61],[4.138,0.626],[4.342,0.62]]] },
  { ring: [[5.69,-0.478],[5.98,-0.345],[5.98,1.27],[5.645,1.3],[5.242,1.268],[5.103,1.216],[5.006,1.148],[4.882,0.991],[4.818,0.782],[4.823,0.523],[4.875,0.357],[4.929,0.265],[4.995,0.186],[5.1,0.109],[5.216,0.061],[5.382,0.027],[5.69,0.035]], holes: [[[5.675,1.06],[5.675,0.27],[5.618,0.255],[5.436,0.255],[5.321,0.284],[5.216,0.352],[5.125,0.534],[5.113,0.714],[5.157,0.897],[5.216,0.975],[5.351,1.049],[5.418,1.064]]] },
]
const MARK: Glyph[] = [
  { ring: [[-6.02,-0.9],[-5.047,-0.9],[-4.149,1.549],[-4.039,1.66],[-4.982,1.66],[-5.088,1.606],[-5.178,1.414]] },
  { ring: [[-4.1,0.009],[-4.003,0.021],[-3.927,0.091],[-3.595,1.004],[-3.782,1.536],[-3.836,1.6],[-3.939,1.634],[-4.008,1.617],[-4.082,1.545],[-4.413,0.634],[-4.227,0.1],[-4.157,0.025]] },
  { ring: [[-3.973,-0.021],[-3.045,-0.021],[-2.974,0.001],[-2.925,0.043],[-2.02,2.525],[-2.977,2.525],[-3.851,0.123],[-3.903,0.03]] },
]

export function build(det: boolean) {
  const frame = new Part(), lit = new Part(), white = new Part(), teal = new Part(), glazing = new Part(), office = new Part(), grey = new Part()

  // ---- the screen. One set of bearings for every course, so that no crack opens
  const cuts = [...new Set([
    ...Array.from({ length: (det ? 24 : 20) + 1 }, (_, i) => A0 + ((A1 - A0) * i) / (det ? 24 : 20)),
    ...(det ? HOLES.flatMap((r) => r.at.flatMap((b) => [b - WW / 2, b + WW / 2])) : []),
  ].map((b) => Math.round(b * 1000) / 1000))].sort((a, b) => a - b).filter((b, i, l) => !i || b - l[i - 1] > 0.02)
  const course = (z0: number, z1: number, holes: number[]) => {
    for (let i = 0; i < cuts.length - 1; i++) {
      const m = (cuts[i] + cuts[i + 1]) / 2
      if (!holes.some((b) => Math.abs(m - b) < WW / 2)) band(lit, RF, cuts[i], cuts[i + 1], z0, z1, 1)
    }
  }
  const TOP = Z1 - 0.3
  if (det) {
    let z = TOP
    for (const r of HOLES) { course(r.z + WH / 2, z, []); course(r.z - WH / 2, r.z + WH / 2, r.at); z = r.z - WH / 2 }
    course(ZB, z, [])
    const RG = RF - 0.35
    for (const r of HOLES) for (const b of r.at) {
      const b0 = b - WW / 2, b1 = b + WW / 2, z0 = r.z - WH / 2, z1 = r.z + WH / 2
      band(office, RG, b0, b1, z0, z1, 1)
      end(frame, b0, RG, RF, z0, z1, 1)
      end(frame, b1, RG, RF, z0, z1, -1)
      ring(frame, RG, RF, b0, b1, z0, 1, true)
      ring(frame, RG, RF, b0, b1, z1, 1, false)
      // the sash: a dark border on the pane
      const w = (0.1 / RG) * (180 / Math.PI)
      band(frame, RG + 0.04, b0, b0 + w, z0, z1, 1); band(frame, RG + 0.04, b1 - w, b1, z0, z1, 1)
      band(frame, RG + 0.04, b0 + w, b1 - w, z0, z0 + 0.1, 1); band(frame, RG + 0.04, b0 + w, b1 - w, z1 - 0.1, z1, 1)
    }
  } else {
    course(ZB, TOP, [])
    const k = 0.16 / WH, e = WW * 0.1
    for (const r of HOLES) for (const b of r.at) {
      band(frame, RF + 0.05, b - WW / 2 - e, b + WW / 2 + e, r.z - WH * (0.5 + k), r.z + WH * (0.5 + k), 1)
      band(office, RF + 0.09, b - WW / 2 + e / 2, b + WW / 2 - e / 2, r.z - WH * (0.5 - k / 2), r.z + WH * (0.5 - k / 2), 1)
    }
  }
  const n = cuts.length - 1
  const along = (f: (b0: number, b1: number) => void) => { for (let i = 0; i < n; i++) f(cuts[i], cuts[i + 1]) }
  const RL = RF + 0.1 // the lips at the head and foot
  along((a, b) => {
    band(frame, RF, a, b, Z0 + 0.15, ZB, 1) // the black band
    band(frame, RL, a, b, TOP, Z1 + 0.35, 1)
    ring(frame, RF, RL, a, b, TOP, 1, false)
    band(frame, RL, a, b, Z0 - 0.15, Z0 + 0.15, 1)
    ring(frame, RF, RL, a, b, Z0 + 0.15, 1, true)
    ring(frame, RB, RL, a, b, Z0 - 0.15, 1, false) // soffit
    ring(frame, RB, RL, a, b, Z1 + 0.35, 1, true) // the cabinet's top
  })
  band(frame, RB, A0, A1, Z0 - 0.15, 40, 8, -1) // its back, against the map's drum
  end(frame, A0, RB, RL, Z0 - 0.15, Z1 + 0.35, -1)
  end(frame, A1, RB, RL, Z0 - 0.15, Z1 + 0.35, 1)

  // ---- the drum above the map's 40 m, closed round the back where the 80 m
  // block doesn't (its face crosses the circle at about 93 and 152 degrees)
  const ZT = Z1 + 0.35
  band(frame, RB, A1, 456, 40, ZT, 6)
  band(frame, RB, 149, A0, 40, ZT, 12)
  {
    const c: V3 = [0, 0, ZT], rim = [...cuts, ...Array.from({ length: 6 }, (_, i) => A1 + ((456 - A1) * (i + 1)) / 6), 482.5, ...Array.from({ length: 12 }, (_, i) => 509 + ((A0 + 360 - 509) * i) / 12)]
    rim.forEach((b, i) => frame.tri(c, at(rim[(i + 1) % rim.length], RB, ZT), at(b, RB, ZT)))
  }

  // ---- the logo
  const SC = 0.95, V0 = 12.65
  const place = (u: number, v: number, w: number): V3 => at(MID - ((u * SC) / RF) * (180 / Math.PI), RF + 0.05 + w, V0 + v * SC)
  outlines(white, WORD, { depth: 0.12, place, flat: !det })
  outlines(teal, MARK, { depth: 0.12, place, flat: !det })

  // ---- the studio
  {
    const RS = 7.65, B0 = 266, B1 = 410, k = det ? 18 : 12
    for (const [z0, z1] of [[0.6, 2.75], [3.6, 7.5], [8.3, 9.9]]) band(glazing, RS, B0, B1, z0, z1, k)
    if (det) for (const [z0, z1] of [[2.75, 3.6], [7.5, 8.3]]) band(grey, RS, B0, B1, z0, z1, k)
    else for (const [z0, z1] of [[2.75, 3.6], [7.5, 8.3]]) band(frame, RS, B0, B1, z0, z1, k)
    band(frame, RS + 0.05, B0, B1, 0, 0.6, k)
    ring(frame, RS, RS + 0.05, B0, B1, 0.6, k, true)
    band(frame, RS, B0, B1, 9.9, 10.0, k)
    if (det) {
      const rail = (r: number, z0: number, z1: number, p: Part) => { band(p, r, B0, B1, z0, z1, k); ring(p, RS, r, B0, B1, z1, k, true); ring(p, RS, r, B0, B1, z0, k, false) }
      rail(RS + 0.3, 7.32, 7.5, grey) // the ledge
      rail(RS + 0.12, 4.82, 4.92, grey); rail(RS + 0.12, 4.02, 4.12, grey) // the gallery's rail
      const w = 0.3
      for (let b = B0; b <= B1 + 0.01; b += 8) for (const [z0, z1] of [[0.6, 2.75], [3.6, 7.32], [8.3, 9.9]]) {
        const b0 = Math.max(B0, b - w), b1 = Math.min(B1, b + w)
        band(frame, RS + 0.05, b0, b1, z0, z1, 1)
      }
    }
  }
  return { frame, lit, white, teal, glazing, office, grey }
}

if (import.meta.main) for (const det of [false, true]) {
  const m = build(det)
  await save('nyc-nasdaq-marketsite', 'Nasdaq MarketSite', det, [
    { part: m.lit, material: finish('neon-nasdaq-blue', 0x3f6fd0) },
    { part: m.white, material: finish('neon-nasdaq-white', 0xf3f5f7) },
    { part: m.teal, material: finish('neon-nasdaq-teal', 0x2ec3e8) },
    { part: m.frame, material: finish('sign-frame', 0x4a4f57) },
    { part: m.glazing, material: PALETTE.window },
    { part: m.office, material: finish('glass-office', 0x9fb4c4, 0.24) },
    { part: m.grey, material: finish('studio-band', 0x8b9096) },
  ], 0)
}
