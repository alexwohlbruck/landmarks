/**
 * Optimist Hall, 1115 N. Brevard St, Optimist Park, Charlotte — procedural,
 * CC0-1.0.
 * bun generators/clt-optimist-hall.ts
 *
 * The Gibbs Manufacturing Company's 1892 mill (later Charlotte Pipe and
 * Foundry's), reopened in 2019 as a food hall and offices. A long red-brick
 * mill under one flat white roof, cut open by a courtyard at its south-west
 * end; at that end the two-storey block with stepped parapets on both its
 * end walls (El Thrifty Social), and beside the drive the square brick stack,
 * lettered "OPTIMIST HALL" in pale aqua down its Brevard Street face. Along the railway side runs a taller
 * pale corrugated-metal shed, its north-east end re-clad as the charcoal
 * Duke Energy Innovation Center; at the north-east end the one-storey brick
 * annex with steel windows (Duke Energy). Black steel canopies over the
 * courtyard bar and the porch on the Parkwood side.
 *
 * Lettering: STYLE.md letters famous signs only; the owner asked for the
 * building's own signs here, so the stack, the two OPTIMIST HALL ground signs
 * and Duke Energy's mark are drawn (the last three in the detail model).
 * Tenants' signs (el Thrifty Social, Fonta Flora) and the small signs on the
 * Innovation Center are left out.
 *
 * Evidence:
 *  - Signs and stack, 2026: cameras fitted to three of the photos below
 *    ("Sign Main Entrance", "main entrance ... October 2025", "Sign along
 *    Parkwood"; 1-3 px on most points), scaled to the lidar's stack top. The
 *    letters are on the +x face only, centred; the first top is at 33.95 m,
 *    the last foot at 16.9 m, cap height 1.25 m, pitch 1.42 m with a wider gap
 *    between the words. Stack 2.5 m wide under the cap, 3.4 m at the foot
 *    (was 3.0 and 4.3). El Thrifty's parapet steps 0.45 and 0.8 m (was 0.9 and
 *    1.9), as OSM's 0.5 m steps. NC OneMap orthophoto, latest (NC OneMap terms:
 *    free and unrestricted use): the plinth on the Parkwood side, the stack.
 *  - OSM: way/323198228 (the outline, height 9) and its building:parts
 *    way/1502058328–1502058351 (heights 5–15 m, the stepped parapets mapped
 *    part by part), way/1196692782 (Billy Sunday, in the courtyard),
 *    way/1196692830 (the porch roof), node/10000428241 (the stack).
 *  - Lidar, USGS 3DEP NC Phase 4 Mecklenburg 2016, 1 m (ground_min 206.13 m
 *    NAVD88). Flown before the 2018–19 renovation, which demolished bays on
 *    the railway side, opened the courtyard and cleared the Parkwood side;
 *    the model follows today's OSM outline and takes heights only from roofs
 *    still standing. Base (lowest ground under the footprint) 2.4 m above
 *    ground_min, at the south-west end; the ground rises ~5 m to the
 *    north-east (plane fit below). Heights above base: main roof 8.6–8.9,
 *    El Thrifty block 9.7–10.0, the metal shed 14.2, the roof monitor
 *    (way/1502058336) 10.1, the north-east annex 9.3–10.2, the zig-zag
 *    lean-to 7.9, the stack 39.5 (lidar maximum 41.92 m above ground_min).
 *  - Photos: City Dweller 2, CC BY-SA 4.0 (Wikimedia Commons):
 *    "Optimist Hall Sign Main Entrance Late March 2024" (the stepped block
 *    and the stack), "Optimist Hall main entrance on North Brevard St
 *    Mid-October 2025", "Optimist Hall Sign along Parkwood Late March 2024"
 *    and "Optimist Hall Porch on Parkwood Late March 2024" (the long Parkwood
 *    side, eaves, porch canopy), "Fonta Flora Brewery Optimist Hall Mid-April
 *    2025" (the east wing's end), "Optimist Hall Main Level Courtyard Late
 *    March 2024" (courtyard canopy), "16th St Duke Innovation Center at
 *    Optimist Hall Late March 2024" and "Duke Energy Optimist Hall Innovation
 *    Center November 2022" (the north-east annex, the charcoal box, the
 *    corrugated shed beside it). Flickr "20211030_optimist_hall" by
 *    denton.harryman, CC0 (the Parkwood elevation, all three blocks). USGS
 *    NAIP (plan, white roofs, canopies).
 *  - Look-only: AdamChandler86 on Flickr, CC BY-NC-ND 2.0 (the stack's top:
 *    four recessed slots per face under a corbelled cap); a dusk photo in
 *    Northeastern Global News, 2025-06-13 (warm uplights at the stack's foot
 *    reach about a third of the way up; the letters themselves are unlit).
 *
 * Estimated: window counts and pitch (photos: ~2.6 m on the stepped block,
 * ~3.8 m elsewhere), storey heights, the eave depth on the Parkwood side,
 * where the ground signs stand to about 1 m (the entrance sign is newer than
 * the aerial), how their HALL's navy is drawn (as charcoal, for six materials),
 * the reach of the stack's uplights,
 * the canopies' heights, how far the charcoal Innovation Center runs back
 * into the shed (no photo shows where it ends), the courtyard bar's
 * form (OSM heights only), the faces no photo shows (north-east wall, the
 * shed's railway side, assumed blank corrugated metal).
 *
 * Model frame: bearing 53 (model +y runs along the mill to the north-east,
 * +x to the south-east, Parkwood side); metres above the base.
 */
import { Part, type V3 } from './mesh'
import { extrudeRings, svgRings } from './clt-duke-energy-plaza'
import { CONDENSED, glaze, letter, ship, word } from './mill-signs'
import { PALETTE, finish } from './palette'
import {
  type Block, type Kit, type XY,
  BRICK, MILL_ROOF, build, cap, centroid, prism, quad, rect, softBox, tri, window,
} from './clt-highland-park-mill-3'

/** The signs' pale aqua. */
const AQUA = finish('optimist-aqua', 0x93dcdb)
/** Black steel canopies and the Innovation Center's cladding, held at charcoal. */
const CHARCOAL = finish('optimist-charcoal', 0x4f555c)

/** Ground above base: a plane fitted to the lidar ground round the complex (sd 0.5 m). */
const ground = (p: XY) => Math.max(0, 1.91 - 0.0149 * p[0] + 0.0225 * p[1])

/** way/323198228 in the model frame, for the anchor. */
const OUTLINE: XY[] = [[48.6, 38.6], [48.6, 34.1], [48.6, 12.6], [48.6, 6.2], [48.7, -11.9], [48.7, -19.8], [48.6, -62.7], [48.6, -65.4], [48.6, -65.9], [42.2, -65.9], [39.1, -65.9], [23.2, -66.0], [23.2, -65.5], [23.2, -49.4], [23.2, -23.1], [23.2, -12.0], [13.5, -12.1], [4.5, -12.2], [4.6, -16.8], [4.6, -35.3], [4.5, -56.1], [4.4, -66.8], [4.4, -68.8], [4.4, -71.4], [4.4, -75.0], [4.4, -77.5], [4.4, -79.7], [-19.6, -79.9], [-20.0, -79.9], [-20.0, -77.8], [-20.0, -75.2], [-20.1, -72.4], [-20.1, -71.6], [-20.1, -69.1], [-20.1, -67.0], [-20.1, -66.6], [-20.1, -53.7], [-20.1, -38.8], [-19.8, -38.8], [-19.8, -35.1], [-19.9, -23.4], [-19.8, -13.8], [-19.8, -12.2], [-20.5, -12.2], [-20.5, -8.3], [-20.5, -4.3], [-38.5, -4.5], [-38.5, 9.0], [-42.9, 11.7], [-39.7, 17.1], [-43.0, 19.0], [-39.6, 24.8], [-43.3, 27.0], [-41.7, 30.0], [-41.6, 33.6], [-43.5, 33.7], [-43.5, 36.0], [-38.6, 36.0], [-38.8, 71.5], [-28.3, 71.6], [-28.3, 65.6], [-24.3, 65.7], [-20.6, 65.7], [-20.6, 73.4], [0.6, 73.6], [0.6, 75.2], [4.2, 75.9], [1.6, 87.9], [9.6, 89.7], [9.3, 91.0], [14.4, 92.2], [14.7, 90.8], [25.8, 93.2], [28.4, 81.3], [27.6, 81.1], [27.6, 79.5], [27.7, 78.8], [27.8, 73.8], [48.6, 73.9]]

/** The stack's centre, half widths and top. */
const STACK: XY = [-29.5, -84.8], S0 = 1.74, S1 = 1.25, STOP = 39.5, SCAP = 0.8
const stackHalf = (z: number) => S0 + ((S1 - S0) * z) / (STOP - SCAP)

const TOP = 8.7 // main roof (lidar 8.6–8.9)

/** A post: a small square prism from the ground to `z1`. */
function post(p: Part, c: XY, z1: number, w = 0.45) {
  prism(p, rect(c[0] - w / 2, c[1] - w / 2, c[0] + w / 2, c[1] + w / 2), -0.3, z1)
}
/** A flat canopy on posts: a slab with posts at the corners and every ~8 m. */
function canopy(p: Part, R: XY[], z1: number, t = 0.45, inset = 0.6) {
  softBox(p, R, z1 - t, z1, 0.12)
  const xs = R.map((q) => q[0]), ys = R.map((q) => q[1])
  const x0 = Math.min(...xs) + inset, x1 = Math.max(...xs) - inset, y0 = Math.min(...ys) + inset, y1 = Math.max(...ys) - inset
  const nx = Math.max(1, Math.round((x1 - x0) / 8)), ny = Math.max(1, Math.round((y1 - y0) / 8))
  for (let i = 0; i <= nx; i++) for (let j = 0; j <= ny; j++) {
    if (i > 0 && i < nx && j > 0 && j < ny) continue
    post(p, [x0 + ((x1 - x0) * i) / nx, y0 + ((y1 - y0) * j) / ny], z1 - t)
  }
}

/**
 * The square stack: a tapered shaft with chamfered corners, a band of four
 * recessed slots per face near the top, and a corbelled cap.
 */
function squareStack(brick: Part, dark: Part) {
  const c = STACK, ch = 0.15, zs = STOP - SCAP
  const ring = (h: number, z: number): V3[] => {
    const pts: XY[] = [[h, -h + ch], [h, h - ch], [h - ch, h], [-h + ch, h], [-h, h - ch], [-h, -h + ch], [-h + ch, -h], [h - ch, -h]]
    return pts.map((q) => [c[0] + q[0], c[1] + q[1], z] as V3)
  }
  const band = (ra: V3[], rb: V3[], p: Part) => {
    for (let i = 0; i < ra.length; i++) { const j = (i + 1) % ra.length; quad(p, ra[i], ra[j], rb[j], rb[i]) }
  }
  // Rings at 5 and 14 m let the uplights fade up the shaft.
  const zz = [-0.6, 5, 14, zs]
  for (let i = 0; i < 3; i++) band(ring(stackHalf(zz[i]), zz[i]), ring(stackHalf(zz[i + 1]), zz[i + 1]), brick)
  // Corbelled cap: a step out, a band to the top and the dark mouth.
  const C1 = ring(S1 + 0.17, STOP), M = ring(S1 - 0.25, STOP)
  band(ring(S1, zs), ring(S1 + 0.17, zs + 0.3), brick); band(ring(S1 + 0.17, zs + 0.3), C1, brick); band(C1, M, brick)
  for (let i = 1; i < M.length - 1; i++) tri(dark, M[0], M[i], M[i + 1], [0, 0, 1])
  // Four recessed slots per face, above a string course.
  const za = 34.9, zb = zs - 0.15
  for (const [u, o] of [[[0, 1], [1, 0]], [[-1, 0], [0, 1]], [[0, -1], [-1, 0]], [[1, 0], [0, -1]]] as [XY, XY][]) {
    for (let k = 0; k < 4; k++) {
      const s = (k - 1.5) * 0.54, w = 0.24
      const P = (ss: number, z: number): V3 => { const h = stackHalf(z) + 0.03; return [c[0] + o[0] * h + u[0] * ss, c[1] + o[1] * h + u[1] * ss, z] }
      quad(dark, P(s - w / 2, za), P(s + w / 2, za), P(s + w / 2, zb), P(s - w / 2, zb), [o[0], o[1], 0])
    }
  }
}
/** OPTIMIST HALL down the stack's +x face, a letter to a line. */
function stackLetters(aqua: Part, detail: boolean) {
  const H = 1.25, first = 33.95 - H, pitch = 1.42
  ;[...'OPTIMIST HALL'].forEach((ch, i) => {
    if (ch === ' ') return
    // The gap between the words is 0.55 m, not a whole line.
    const z = first - pitch * (i < 8 ? i : i - 1) - (i < 8 ? 0 : 0.18), g = CONDENSED[ch]
    letter(aqua, g, (u, v, w) => [STACK[0] + stackHalf(z + v * H) + 0.03 + w, STACK[1] + (u - g[0] / 2) * H, z + v * H], { width: detail ? 0.17 : 0.2, depth: detail ? 0.03 : 0.02, detail })
  })
}
/** A ground sign's word standing on its plinth, read along `u` from `a`. */
function standing(p: Part, text: string, a: XY, u: XY, z: number, h: number, len: number) {
  const n: XY = [u[1], -u[0]], wide = word(new Part(), CONDENSED, text, () => [0, 0, 0], { width: 0.17, depth: 0, detail: false })
  word(p, CONDENSED, text, (x, v, w) => { const s = x * len / wide; return [a[0] + u[0] * s + n[0] * w, a[1] + u[1] * s + n[1] * w, z + v * h] }, { width: 0.17, depth: 0.12, detail: true, back: true })
}
/** "Duke Energy logo.svg" (public domain), as in clt-duke-energy-plaza; 593.7 wide, 195.2 high. */
const DUKE = [
  'm 229.29954,10.798378 -17.2025,0 0,80.29751 16.90875,0 c 27.88125,0 45.225,-15.55625 45.225,-40.58621 0,-24.1063 -17.6375,-39.7113 -44.93125,-39.7113 z',
  ' m -5.36625,10.9663 2.3675,0 c 16.475,0 36.09375,4.8287 36.09375,28.9887 0,24.15626 -19.61875,28.98501 -36.09375,28.98501 l -2.3675,0 0,-57.97371 z m 104.59875,36.1862',
  ' c 0,15.84501 -5.795,23.53001 -17.8275,23.53001 -12.03,0 -17.875,-7.63625 -17.875,-23.53001 l 0,-47.1525 -11.83625,0 0,50.4875 c 0,18.79376 11.885,31.45001',
  ' 29.6625,31.45001 17.78375,0 29.66875,-12.6075 29.66875,-31.45001 l 0,-50.4875 -11.7925,0 0,47.1525 z m 45.415,-10.9175 36.23625,-36.2837 -15.70375,0 -31.69,32.4162',
  ' 0,-32.4162 -11.84,0 0,80.34621 11.84,0 0,-33.14501 2.755,-2.6562 28.98375,35.94246 16.1375,0 -36.71875,-44.20376 m 85.035,33.04626 -32.2275,0 0,-27.48996',
  ' 31.3575,0 0,-11.015 -31.3575,0 0,-19.81 32.2275,0 0,-11.015 -44.01375,0 0,80.34621 44.01375,0 0,-11.01625 m -246.885,113.437512 43.965,0 0,-11.015 -32.12875,0',
  ' 0,-27.49 31.3075,0 0,-10.9675 -31.3075,0 0,-19.85375 32.12875,0 0,-10.97125 -43.965,0 0,80.2975 m 134.36,0 44.11125,0 0,-11.015 -32.275,0 0,-27.49 31.3575,0',
  ' 0,-10.9675 -31.3575,0 0,-19.85375 32.275,0 0,-10.97125 -44.11125,0 0,80.2975 m -22.12875,-80.2975 0,56.24 -51.40125,-56.24 -7.2025,0 0,80.2975 11.83625,0',
  ' 0,-56.7675 50.97125,56.7675 7.53875,0 0,-80.2975 -11.7425,0 m 121.41625,23.34 c 0.01,-7.905 -4.11625,-15.235 -10.87375,-19.32625 -6.61625,-3.04625 -13.9025,-4.34125',
  ' -21.1625,-3.77 l -12.705,0 0,80.05375 11.83625,0 0,-33.095 2.66,0 22.99375,33.095 14.4975,0 -25.22,-34.10625 c 10.835,-2.09875 18.48625,-11.83125 17.97375,-22.85125',
  ' z m -11.21125,0.435 c 0,9.17875 -6.08875,13.28625 -19.7125,13.28625 l -2.075,0 0,-26.285 1.54375,0 c 13.8175,0 20.24375,4.155 20.24375,12.95 l 0,0.0488',
  ' z m 63.09625,25.99125 20.195,0 c -1.10875,12.03125 -13.81375,21.16125 -24.54125,21.16125 -16.48,-0.8 -29.43875,-14.375 -29.4725,-30.87375 -0.4,-13.09125',
  ' 7.7925,-24.9125 20.195,-29.13625 12.4025,-4.21875 26.10375,0.15625 33.77,10.7775 l 0.7275,0.96625 8.115,-8.0175 -0.58125,-0.77625 c -12.13875,-14.99 -32.96375,-19.72125',
  ' -50.39,-11.45 -17.4275,8.27125 -26.92875,27.3975 -22.99375,46.28375 3.93625,18.8825 20.28875,32.6225 39.565,33.2425 20.58125,0.43 37.6225,-15.89875 38.07125,-36.48',
  ' l 0,-6.665 -32.66,0 0,10.9675 z m 82.475,-49.76625 -18.60375,32.37375 -18.55,-32.37375 -13.6275,0 26.28375,45.5125 0,34.785 11.83625,0 0,-34.785 26.28375,-45.5125',
  ' -13.6225,0 M 119.67454,171.4859 c -4.41875,4.6975 -10.2925,7.75875 -16.67,8.69625 -9.662497,0.58125 -19.081247,-5.36125 -21.933747,-26.9575 l -39.0375,-11.49875',
  ' c 17.05625,60.7325 64.257497,58.60375 80.493747,32.1775 1.1075,-1.73875 0.77125,-2.6075 0,-3.0425 -0.7775,-0.43375 -1.73875,-0.43375 -2.8525,0.625 z m',
  ' 0,-159.432522 c -15.7025,-31.4025 -71.357497,-0.3862 -81.019997,80.68251 -0.80125,3.72125 0.9525,7.520012 4.29625,9.326262 4.94125,2.69125 10.3275,4.4725',
  ' 15.89875,5.26375 4.2675,1.00125 8.6625,1.3725 13.0425,1.11375 3.925,-0.17125 7.1775,-3.115 7.72875,-7.0075 8.31125,-86.962472 28.168747,-106.6737718 37.397497,-87.977472',
  ' 1.06,2.1725 3.77,1.015 2.6075,-1.4013 l 0.0487,0 z M 110.06079,39.494678 c -3.90625,-0.62 -7.8175,1.0987 -10,4.3987 -2.304997,4.1463 -3.808747,8.6813',
  ' -4.448747,13.3838 -1.03,4.7562 -1.3425,9.6437 -0.9175,14.49246 0.75125,2.5875 3.105,4.375 5.801247,4.395 17.7775,1.1125 69.955,8.55375 77.29875,23.725',
  ' 4.835,10.435012 -9.6625,13.091262 -20.385,15.845012 -3.57,0.64375 -6.3625,3.4375 -7.0075,7.00625 -1.22,5.39625 -0.17,11.05 2.90125,15.655 1.3575,2.29',
  ' 4.32125,3.04625 6.61625,1.68875 l 0.63,-0.43375 c 5.52625,-3.6425 10.42375,-8.16 14.49125,-13.38375 34.88375,-48.652512 -38.26125,-86.241272 -64.98,-86.772472',
  ' z M 127.98579,119.16215 C 40.490793,128.82465 -28.552957,88.824638 23.723293,79.113388 c 0,0 6.66875,-1.5475 7.92375,-5.3175 1.255,-3.765 1.64125,-4.82871',
  ' 3.09125,-10.38621 0.9175,-3.4275 1.73875,-5.3613 2.6125,-8.0175 1.39625,-4.1063 -1.21125,-6.5713 -7.0075,-3.72 -47.7825,23.33496 -33.8175,66.913722 5.17125,88.749972',
  ' 25.5275,14.92125 55.645,19.96125 84.643747,14.155 4.815,-0.9125 9.00875,-3.8275 11.5475,-8.0175 3.93125,-5.90375 5.645,-13.0075 4.83,-20.05375 0.0725,-2.1825',
  ' -0.855,-4.2775 -2.525,-5.68875 -1.665,-1.41125 -3.88625,-1.9875 -6.025,-1.5575 l 0,-0.0975 z',
].join('')

/** Warm uplights round the stack's foot, fading out by 14 m; `p` is measured from the anchor. */
const floodlight = (p: V3) => {
  const a = centroid(OUTLINE), near = Math.hypot(p[0] + a[0] - STACK[0], p[1] + a[1] - STACK[1]) < 3.2
  return near ? Math.max(0, Math.min(0.9, 0.9 * (14 - p[2]) / 11)) : 0
}

export function buildOptimist(detail = false) {
  const brick = new Part(), aqua = new Part(), win = new Part(), trim = new Part(), roof = new Part(), dark = new Part()
  const shed = roof // pale corrugated metal, the roofs' own grey
  // Along the Parkwood side, north-east of the Fonta Flora wing, the hall
  // stands on a raised terrace behind a retaining wall, so its wall shows one
  // tall storey (photos): windows start above the terrace there.
  const terrace = (p: XY) => ground(p) + (p[0] > 47 && p[1] > -45 ? 1.6 : 0)
  // Dark metal copings on every parapet, white window frames (2024 photos).
  const kit: Kit = { win, trim: dark, roof, ground: terrace, frame: trim }

  // Two storeys where the ground allows, the upper one tall (photos).
  const millRows = [{ z0: 1.3, z1: 3.5, w: 1.6 }, { z0: 4.5, z1: 8.0, w: 1.75 }]
  const blocks: Block[] = [
    // The mill under one flat roof: west wing, Parkwood hall, east (Fonta Flora) wing.
    {
      poly: [[-20.1, -67.0], [4.4, -66.8], [4.5, -12.2], [23.2, -12.0], [23.2, -65.5], [48.6, -65.4], [48.6, 73.9], [-20.6, 73.4], [-20.5, -4.3]],
      top: TOP, wall: brick, rows: millRows, pitch: 3.4,
      // The Fonta Flora end wall gets its own windows below.
      blank: (o, m) => o[1] < -0.9 && m[0] > 23,
    },
    // El Thrifty Social: two storeys, nine bays by five (photo), 2.4 m pitch.
    {
      poly: rect(-19.6, -79.9, 3.9, -67.0), top: 9.8, wall: brick, pitch: 2.4,
      rows: [{ z0: 1.0, z1: 3.4, w: 1.15 }, { z0: 4.7, z1: 8.4, w: 1.15 }],
    },
    // The metal shed on the railway side (lidar 14.2), blank corrugated walls.
    { poly: [[-38.5, -4.5], [-20.5, -4.3], [-20.6, 65.7], [-28.3, 65.6], [-28.3, 62.0], [-38.7, 62.0]], top: 14.2, wall: shed },
    // The zig-zag lean-to on the railway side (way/1502058333) and its tower (way/1502058332).
    { poly: [[-38.5, 9.0], [-38.6, 30.0], [-41.7, 30.0], [-43.3, 27.0], [-39.6, 24.8], [-43.0, 19.0], [-39.7, 17.1], [-42.9, 11.7]], top: 7.9, wall: shed },
    { poly: [[-43.5, 30.0], [-38.6, 30.0], [-38.6, 36.0], [-43.5, 36.0]], top: 12.6, wall: shed },
    // The north-east annex (Duke Energy): one tall storey of wide steel windows.
    {
      poly: [[4.2, 75.9], [27.6, 81.1], [28.4, 81.3], [25.8, 93.2], [14.7, 90.8], [14.4, 92.2], [9.3, 91.0], [9.6, 89.7], [1.6, 87.9]],
      top: 9.5, wall: brick, rows: [{ z0: 4.6, z1: 7.8, w: 3.0 }], pitch: 4.4,
    },
    // The link between the mill and the annex.
    { poly: [[0.6, 73.6], [27.8, 73.8], [27.6, 81.1], [4.2, 75.9], [0.6, 75.2]], top: 9.0, wall: brick },
    // The roof monitor (way/1502058336), clerestory windows down both sides.
    { poly: rect(31.3, 21.6, 39.9, 71.1), top: 10.1, wall: brick, rows: [{ z0: 8.85, z1: 9.65, w: 2.4 }], pitch: 3.6, blank: (o) => Math.abs(o[1]) > 0.5 },
  ]
  build(blocks, kit)

  // The Innovation Center: the charcoal two-storey box at the shed's
  // north-east corner (the part of way/1502058331 that juts out), its
  // glass corner wrapping the south-east and north-east faces, two tall
  // slit windows on the rest of its front (2022 and 2024 photos). How far
  // back it runs into the shed is estimated.
  {
    const IC: XY[] = [[-38.7, 62.0], [-28.3, 62.0], [-28.3, 71.6], [-38.8, 71.5]]
    build([{ poly: IC, top: 14.2, wall: dark }], kit)
    const g = ground([-30, 71.5])
    for (const [z0, z1] of [[g + 0.6, g + 4.6], [g + 5.2, 12.6]]) {
      window(win, [-28.3, 68.6], [0, 1], [1, 0], { z0, z1, w: 5.4 })
      window(win, [-30.7, 71.58], [-1, 0], [0, 1], { z0, z1, w: 4.0 })
    }
    for (const x of [-34.6, -36.6]) window(win, [x, 71.55], [-1, 0], [0, 1], { z0: g + 5.2, z1: 12.6, w: 0.9 })
  }

  // The stepped parapets on El Thrifty's two end walls (way/1502058342–51):
  // steps of 0.45 and 0.8 m up to the middle (fitted photos).
  const steps: [number, number, number][] = [[-77.8, -75.2, 10.25], [-75.2, -71.6, 10.6], [-71.6, -69.1, 10.25]]
  for (const x of [-19.6, 3.9 - 0.45]) for (const [y0, y1, z] of steps) {
    prism(brick, rect(x, y0, x + 0.45, y1), 9.2, z, dark)
  }
  // The metal coping's face, as deep as it reads in the photos.
  for (const [a, b, z] of [[-79.9, -77.8, 9.8], ...steps, [-69.1, -67, 9.8]] as [number, number, number][])
    window(dark, [3.9, (a + b) / 2], [0, 1], [1, 0], { z0: z - 0.3, z1: z, w: b - a })
  window(dark, [-7.85, -79.9], [1, 0], [0, -1], { z0: 9.5, z1: 9.8, w: 23.5 })
  // The small attic window over the middle one.
  window(win, [3.9, -73.45], [0, 1], [1, 0], { z0: 8.85, z1: 9.85, w: 1.05 }, trim)
  // The Fonta Flora wing's end wall rises a step on its west part (way/1502058339, -41).
  prism(brick, rect(23.2, -65.5, 39.0, -65.05), 8.2, 9.3, dark)
  prism(brick, rect(39.0, -65.5, 42.2, -65.05), 8.2, 9.0, dark)
  // Its windows: two groups of three either side of a blank pier (photo).
  for (const dx of [2.3, 5.7, 8.8, 17.9, 20.7, 23.5]) {
    window(win, [23.2 + dx, -65.5], [1, 0], [0, -1], { z0: 0.4, z1: 3.0, w: 1.8 }, trim)
    window(win, [23.2 + dx, -65.5], [1, 0], [0, -1], { z0: 4.6, z1: 7.7, w: 1.9 }, trim)
  }
  // The raised parapet on the west wing's railway face (way/1502058330, lidar 10.4).
  prism(brick, rect(-20.4, -38.8, -19.6, -12.2), 8.2, 10.4, dark)

  // Deep eaves on white brackets down the Parkwood side (photos): a dark
  // fascia under a roof-coloured top, a pale soffit.
  {
    const x0 = 48.6, x1 = 49.6, y0 = -65.4, y1 = 73.9, za = TOP - 0.45, zb = TOP
    prism(dark, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], za + 0.15, zb, roof)
    cap(trim, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], za + 0.15, false)
    if (detail) for (let y = y0 + 1.7; y < y1; y += 3.4) {
      // A bracket: a quarter-hollow drawn as one slope.
      for (const s of [-1, 1]) tri(trim, [x0, y + s * 0.1, za - 0.5], [x0, y + s * 0.1, za + 0.15], [x0 + 0.85, y + s * 0.1, za + 0.15], [0, s, 0])
      quad(trim, [x0, y - 0.1, za - 0.5], [x0, y + 0.1, za - 0.5], [x0 + 0.85, y + 0.1, za + 0.15], [x0 + 0.85, y - 0.1, za + 0.15], [1, 0, -1])
    }
  }

  // Black steel canopies: the porch on the Parkwood side (way/1196692830)
  // and the courtyard bar (Billy Sunday, way/1196692782) with its kiosk.
  // The porch roof cantilevers past its four posts (2024 photo).
  softBox(dark, rect(53.9, -16.6, 60.6, -0.8), 7.05, 7.5, 0.12)
  cap(dark, rect(53.9, -16.6, 60.6, -0.8), 7.05, false)
  for (const x of [55.4, 59.4]) for (const y of [-13.2, -4.6]) post(dark, [x, y], 7.05)
  canopy(dark, rect(8.6, -59.1, 17.3, -40.6), 8.0)
  // Its glazed front room, under a thin roof on slim posts.
  prism(win, rect(9.4, -70.4, 16.0, -59.1), -0.3, 4.9, null)
  softBox(dark, rect(8.0, -72.9, 16.9, -58.6), 4.9, 5.4, 0.12, roof)
  cap(dark, rect(8.0, -72.9, 16.9, -58.6), 4.9, false)
  for (const x of [8.6, 16.3]) post(dark, [x, -72.3], 4.9, 0.3)

  // The stack (node/10000428241; centred between its lidar returns and the aerial).
  squareStack(brick, dark)
  stackLetters(aqua, detail)

  if (detail) {
    glaze(win, trim, 1.5, 1.3, 0.08)
    // OPTIMIST HALL on its plinth beside the entrance walk, facing Brevard Street.
    const u: XY = [0.713, 0.701], n: XY = [u[1], -u[0]], a: XY = [14, -85.9]
    const at = (s: number, d: number): XY => [a[0] + u[0] * s + n[0] * d, a[1] + u[1] * s + n[1] * d]
    prism(roof, [at(-0.1, -0.15), at(-0.1, 0.35), at(3.85, 0.35), at(3.85, -0.15)], -0.3, 1.0)
    standing(aqua, 'OPTIMIST HALL', at(0, 0.05), u, 1.0, 0.55, 3.75)
    // And on Parkwood: HALL lower and in front, in navy.
    prism(roof, rect(74.1, -9.1, 74.5, -5.9), -0.3, 1.05)
    prism(roof, rect(74.1, -9.1, 74.9, -5.2), -0.3, 0.86)
    standing(aqua, 'OPTIMIST', [74.24, -8.97], [0, 1], 1.05, 0.7, 3.02)
    standing(dark, 'HALL', [74.6, -6.2], [0, 1], 0.86, 0.43, 1.0)
    // Duke Energy's mark on the annex, by its north corner (2024 photo).
    const A: XY = [25.8, 93.2], B: XY = [14.7, 90.8], L = Math.hypot(B[0] - A[0], B[1] - A[1]), e: XY = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], k = 2.2 / 593.7
    extrudeRings(trim, svgRings(DUKE, 3, 6), 0.06, (x, y, w) => [A[0] + e[0] * (1.15 + x * k) + e[1] * w, A[1] + e[1] * (1.15 + x * k) - e[0] * w, 8.7 - y * k])
  }

  return {
    id: 'clt-optimist-hall', name: 'Optimist Hall', anchor: centroid(OUTLINE), height: 39.5,
    parts: [
      { part: brick, material: { ...BRICK, floodlight } },
      { part: roof, material: MILL_ROOF },
      { part: win, material: PALETTE.window },
      { part: trim, material: PALETTE.trim },
      { part: dark, material: CHARCOAL },
      { part: aqua, material: AQUA },
    ],
  }
}

if (import.meta.main) {
  await ship(buildOptimist(), false, 5000)
  await ship(buildOptimist(true), true, 9000)
}
