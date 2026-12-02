/**
 * Washington Dulles International Airport (IAD): Midfield Concourses A and
 * B — the 1998 Concourse B (Hellmuth, Obata + Kassabaum) with its 2003
 * eastward extension, joined at its east end to Concourse A, whose low
 * regional wing reaches the ground-boarding fingers — procedural, CC0-1.0,
 * no textures.
 *
 *   bun generators/dc-iad-concourses-a-b.ts
 *
 * Writes models/dc-iad-concourses-a-b.glb (low) and .detail.glb (mullions,
 * clerestory piers, every jet-bridge leg with its rotunda and cab). Uses the
 * Dulles kit in dc-iad-main-terminal.ts and the LAX jet-bridge helpers.
 *
 * One model: OSM maps A and B as one multipolygon (relation/17640353,
 * "Concourse A & B") and Concourse A's ground-level wing (way/91649399) as a
 * second outline touching it at x = 424; they meet above ground.
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 0.6 (the
 * airport grid; the concourse runs 90.6/270.6). Anchor = centroid of the
 * relation's outer ring (-77.4492948, 38.9487601).
 *
 * y = 0 is the lowest apron under the footprint, 87.4 m NAVD88 at the west
 * end (lidar ground); the apron rises 2 m to the east, so the walls run down
 * into it. Every height is lidar above that datum.
 *
 * Identity (aerials, NAIP, the interior views): a 870 m two-level concourse
 * 43 m wide under a white roof, with a raised central nave carrying
 * clerestory windows its whole length; two taller hubs (x -224..-175 and the
 * centre hub x 100..135, with the ramp-control tower standing up beside
 * it); square gate pods on both sides; jet bridges along both faces; at the
 * east end a tall link to the long low A wing and its thin covered fingers.
 *
 * Evidence
 * - OSM: relation/17640353 (outer ways 43194328, 1286911153, 1286911154,
 *   1286911155), way/91649399 (Concourse A, ground level), way/334216235 and
 *   way/334216237 (two pods mapped as their own buildings), way/1286911152
 *   (the ramp control tower, man_made=tower), 41 aeroway=jet_bridge ways.
 * - Lidar: USGS 3DEP VA_NorthernVA_1_B22 (2022), three 1 m grids, read in
 *   this frame: west of x -226 wings 10.6, nave 13.4; hub x -224..-175 16.4;
 *   east of it wings 11.9, nave 14.6 (y -9.5..9.5); centre hub 16.0 with
 *   its lantern 17.7; pods 9.1-9.2 (the two by the centre hub 11.9); end
 *   block x 412..424 11.6; the link to A 14.9; A wing 6.9 (its west block
 *   7.7-11.0); fingers 4.3-4.8; ramp tower 36.6.
 * - Photos: Wikimedia Commons, EVIDENCE: Dulles_International_Airport_(IAD),
 *   _aerial_2024-08-22.jpg, Ifly6, CC BY-SA 4.0 (both concourses from the
 *   north-west, above: the white roof, the nave line, the pods);
 *   Dulles_Airport_Concourse_B_2008_January.jpg, Morio, CC BY-SA 3.0, and
 *   2015-10-27_09_28_52_Concourse_B_at_Washington_Dulles_International_
 *   Airport,_Virginia.jpg, Famartin, CC BY-SA 4.0 (inside: the raised nave
 *   with its clerestory bands over the gate level);
 *   Daedalus_87_Dulles_Terminal_B.jpg, Acroterion, CC BY-SA 4.0 (inside the
 *   centre hub: the glazed hub lantern). USGS NAIP for the plan and roof
 *   colour.
 * Estimated: window bands (the gate level glazed over 2.5 m of base, from
 *   the aerial and the interior views), the clerestory band on the nave
 *   walls, jet-bridge floor 5.2 m (apron + 4.5), the ramp tower's cab band.
 * Doubts: no open close-up photo of the exterior was found; the facades are
 *   drawn from the aerials and the interior and kept plain. Concourse A's
 *   fingers are drawn as low covered walkways (lidar 4.3-4.8 m).
 */
import { Part, type V3 } from './mesh'
import { finish } from './palette'
import { walls, cap, clean, area, type XY } from './clt-terminal'
import { clipBox, runs, cross, orient } from './la-lax-tom-bradley-terminal'
import { wallBridges } from './airport-jet-bridge'
import { IAD, newParts, materials, solid, band, writeModel, type Parts } from './dc-iad-main-terminal'

export const ANCHOR = { lng: -77.4492948, lat: 38.9487601 }
export const BEARING = 0.6

/** relation/17640353's outer ring in this frame. */
const AB: XY[] = [[114.0, -21.1], [61.7, -21.3], [58.8, -21.3], [49.3, -21.3], [46.8, -21.3], [42.7, -21.3], [42.8, -37.1], [36.3, -37.2], [24.5, -37.2], [24.5, -21.3], [-29.2, -20.9], [-30.3, -20.9], [-33.4, -20.9], [-40.8, -20.9], [-41.8, -20.9], [-82.4, -20.9], [-85.4, -20.9], [-95.1, -21.0], [-99.6, -21.1], [-116.8, -21.2], [-147.5, -21.0], [-150.7, -21.0], [-167.3, -21.3], [-174.6, -21.3], [-174.8, -36.3], [-185.6, -40.6], [-213.7, -40.6], [-213.8, -36.4], [-222.5, -36.5], [-224.3, -36.4], [-224.4, -21.2], [-246.7, -21.2], [-281.4, -21.2], [-299.2, -21.2], [-376.6, -21.2], [-394.6, -21.2], [-435.5, -21.1], [-445.0, -21.1], [-445.0, -20.1], [-445.0, -13.3], [-444.9, 0.5], [-444.9, 22.2], [-439.1, 22.2], [-420.9, 22.3], [-349.7, 22.2], [-332.0, 22.4], [-274.9, 22.3], [-261.0, 22.2], [-242.5, 22.2], [-224.5, 22.3], [-224.5, 26.5], [-174.9, 26.2], [-174.8, 22.3], [-167.4, 22.2], [-134.7, 22.1], [-122.7, 22.0], [-119.5, 22.1], [-103.0, 22.1], [-59.6, 21.6], [-47.3, 21.6], [22.0, 21.8], [35.8, 21.8], [40.7, 21.9], [40.8, 25.7], [38.9, 25.7], [39.0, 37.8], [45.8, 37.8], [57.0, 37.9], [57.1, 21.7], [93.1, 21.8], [114.1, 21.8], [114.1, 26.8], [111.6, 26.8], [111.6, 42.3], [117.5, 42.3], [117.5, 45.2], [128.0, 45.2], [130.6, 45.2], [130.6, 42.3], [136.4, 42.3], [136.5, 26.8], [134.4, 26.8], [134.4, 21.7], [192.2, 21.7], [197.1, 21.7], [197.1, 25.8], [195.2, 25.9], [195.2, 37.7], [205.4, 37.7], [215.5, 37.7], [215.6, 25.9], [214.6, 25.9], [214.7, 21.7], [250.5, 21.8], [268.8, 21.6], [347.1, 21.7], [351.4, 21.7], [351.3, 25.4], [349.4, 25.4], [349.3, 37.6], [356.6, 37.7], [367.4, 37.7], [367.4, 21.6], [405.2, 21.6], [408.4, 21.6], [408.4, 34.2], [412.7, 34.3], [412.7, 36.0], [424.5, 36.1], [424.4, 3.1], [424.4, -4.7], [424.5, -19.4], [424.5, -38.1], [412.6, -38.2], [412.5, -34.5], [407.2, -34.5], [407.3, -24.8], [412.4, -24.8], [412.4, -21.5], [373.9, -21.1], [364.8, -21.0], [357.2, -21.0], [357.3, -25.3], [359.5, -25.3], [359.4, -37.4], [352.7, -37.4], [341.0, -37.3], [341.0, -21.3], [296.6, -21.2], [279.0, -21.3], [232.6, -21.4], [222.0, -21.4], [211.3, -21.4], [211.4, -25.1], [213.1, -25.1], [213.2, -37.3], [206.5, -37.3], [194.9, -37.3], [195.0, -21.4], [145.4, -21.6], [134.2, -21.5], [134.3, -24.9], [130.3, -24.9], [130.2, -28.8], [130.2, -41.1], [117.7, -41.0], [117.8, -28.7], [117.7, -24.9], [114.0, -24.8]]
/** way/91649399, Concourse A. */
const A: XY[] = [[424.4, -4.7], [424.4, 3.1], [443.6, 3.1], [453.2, 3.0], [464.6, 3.2], [464.6, 9.2], [469.1, 9.3], [514.1, 9.4], [514.0, 18.8], [529.9, 18.8], [529.8, 69.6], [532.8, 69.6], [536.3, 69.6], [536.5, 19.0], [551.4, 19.1], [551.5, 9.9], [596.9, 10.0], [596.9, 19.1], [614.1, 19.1], [613.9, 68.7], [617.1, 68.8], [620.1, 68.8], [620.3, 19.1], [634.8, 19.2], [634.8, 10.4], [680.9, 10.5], [680.9, 19.0], [698.0, 19.1], [697.9, 68.4], [700.6, 68.4], [704.0, 68.5], [704.1, 19.3], [717.8, 19.4], [717.8, 16.9], [731.2, 16.9], [731.3, 6.7], [731.3, -8.0], [731.3, -17.0], [703.8, -17.1], [703.9, -71.0], [700.2, -71.0], [697.0, -71.1], [696.9, -17.2], [680.9, -17.3], [680.8, -8.5], [634.5, -8.7], [634.6, -16.8], [620.0, -16.8], [620.2, -71.3], [617.3, -71.3], [613.9, -71.3], [613.8, -16.7], [597.6, -16.8], [597.5, -8.9], [551.6, -9.0], [551.6, -16.6], [536.2, -16.7], [536.3, -69.3], [533.0, -69.4], [529.7, -69.4], [529.6, -16.6], [514.8, -16.6], [514.8, -30.7], [477.9, -30.8], [477.8, -9.3], [469.1, -9.3], [465.1, -9.3], [465.1, -4.6], [453.3, -4.8], [443.5, -4.8]]
/** The two pods mapped apart (way/334216235, way/334216237). */
const PODS: XY[][] = [[[-116.8, -21.2], [-116.9, -37.4], [-106.1, -37.3], [-99.2, -37.2], [-99.6, -21.1]], [[-119.5, 22.1], [-119.6, 26.0], [-121.5, 25.9], [-121.4, 38.1], [-114.7, 38.1], [-103.0, 38.1], [-103.0, 22.1]]]
/** aeroway=jet_bridge ways. */
const JB: XY[][] = [[[-222.5, -36.5], [-222.4, -42.6], [-199.8, -59.0], [-196.9, -59.2]], [[-246.7, -21.2], [-246.7, -23.2], [-243.4, -50.2], [-240.7, -51.0]], [[-281.4, -21.2], [-279.1, -51.7], [-276.7, -53.2]], [[-299.2, -21.2], [-307.3, -52.1], [-304.8, -53.6]], [[-376.6, -21.2], [-376.6, -23.0], [-350.3, -45.6], [-347.7, -45.7]], [[-394.6, -21.2], [-395.6, -45.9], [-392.7, -46.3]], [[-435.5, -21.1], [-438.3, -52.0], [-434.3, -52.8]], [[-445.0, -20.1], [-451.6, -20.0], [-451.5, -27.6], [-468.3, -42.2], [-466.3, -44.4]], [[-439.1, 22.2], [-439.2, 23.1], [-467.6, 36.1], [-470.7, 36.2]], [[-420.9, 22.3], [-422.3, 49.4], [-425.6, 49.4]], [[-349.7, 22.2], [-349.7, 22.8], [-377.2, 37.6], [-380.2, 37.7]], [[-332.0, 22.4], [-332.0, 23.4], [-335.0, 50.1], [-338.7, 50.4]], [[-274.9, 22.3], [-274.8, 23.1], [-285.8, 42.0], [-288.9, 42.4]], [[-261.0, 22.2], [-260.9, 23.0], [-249.8, 55.6], [-252.7, 57.1]], [[-242.5, 22.2], [-242.6, 23.0], [-224.0, 39.3], [-225.8, 41.6]], [[-147.5, -21.0], [-146.8, -48.4], [-143.6, -48.5]], [[-41.8, -20.9], [-41.7, -36.0], [-25.7, -49.3], [-23.0, -49.7]], [[-29.2, -20.9], [-29.0, -31.4], [-17.3, -43.2], [-14.5, -43.3]], [[49.3, -21.3], [49.4, -24.9], [61.1, -47.9], [63.2, -49.9]], [[61.7, -21.3], [61.8, -24.5], [74.1, -42.8], [76.5, -43.6]], [[-82.4, -20.9], [-82.8, -47.6], [-79.5, -48.8]], [[-134.7, 22.1], [-134.8, 26.3], [-146.1, 45.2], [-148.7, 46.0]], [[-122.7, 22.0], [-122.7, 26.1], [-133.1, 43.9], [-135.9, 44.9]], [[-59.6, 21.6], [-59.7, 26.2], [-76.1, 38.8], [-78.2, 39.5]], [[-47.3, 21.6], [-47.4, 26.3], [-63.2, 40.1], [-65.7, 41.3]], [[93.1, 21.8], [93.0, 23.5], [87.6, 42.8], [84.9, 43.6]], [[22.0, 21.8], [22.0, 23.7], [6.8, 36.1], [4.1, 36.5]], [[35.8, 21.8], [35.7, 24.3], [18.5, 39.2], [16.0, 40.6]], [[373.9, -21.1], [376.9, -24.9], [390.4, -39.2], [392.8, -39.5]], [[364.8, -21.0], [366.6, -25.4], [372.9, -44.0], [375.5, -44.7]], [[296.6, -21.2], [297.5, -25.0], [306.1, -42.1], [308.5, -43.6]], [[279.0, -21.3], [280.8, -26.1], [296.7, -41.3], [298.6, -42.8]], [[232.6, -21.4], [234.7, -24.6], [248.5, -38.7], [251.3, -39.7]], [[222.0, -21.4], [222.4, -24.9], [227.0, -62.5], [229.6, -62.8]], [[145.4, -21.6], [145.5, -23.1], [160.8, -39.6], [163.3, -40.0]], [[192.2, 21.7], [192.0, 23.8], [171.4, 37.9], [169.0, 38.1]], [[236.0, 39.5], [238.2, 37.5], [250.5, 21.8]], [[253.7, 42.1], [256.0, 40.3], [268.8, 21.6]], [[347.1, 21.7], [335.7, 49.0], [333.0, 49.5]], [[405.2, 21.6], [396.4, 44.7], [393.6, 45.7]], [[-95.1, -21.0], [-91.3, -48.7]]]

const XW = -445, XE = 424.5, YS = -21.6, YN = 22.4
/** Wing and nave heights by x band (lidar). */
const ZONES: { x0: number; x1: number; wing: number; nave: number }[] = [
  { x0: XW, x1: -224.4, wing: 10.6, nave: 13.4 },
  { x0: -224.4, x1: -174.8, wing: 16.4, nave: 16.4 },
  { x0: -174.8, x1: 100, wing: 11.9, nave: 14.6 },
  { x0: 100, x1: 136, wing: 16.0, nave: 16.0 },
  { x0: 136, x1: 412.4, wing: 11.9, nave: 14.6 },
  { x0: 412.4, x1: XE, wing: 11.6, nave: 11.6 },
]
const NAVE = 9.6
/** Gate-level glazing (floor ~4.5 m over the apron). */
const G0 = 4.6

/** Glazed long walls of a block: ribbon windows on the gate level and, on tall blocks, a second band. */
function glaze(P: Parts, r: XY[], z1: number, detail: boolean, skip: (a: XY, b: XY) => boolean = () => false) {
  for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length]
    if (Math.hypot(b[0] - a[0], b[1] - a[1]) < 6 || skip(a, b)) continue
    band(P.win, a, b, G0, Math.min(z1 - 1.2, G0 + 4.2), { bay: detail ? 6 : 12, gap: 1.0 })
  }
}

/** A flat-roofed block with a parapet lip (trim band) and glazing. */
function blockOf(P: Parts, ring: XY[], z1: number, detail: boolean, skip?: (a: XY, b: XY) => boolean) {
  const r = solid(P.concrete, P.roof, ring, 0, z1)
  if (r.length < 3) return r
  glaze(P, r, z1, detail, skip)
  return r
}

export function build(detail: boolean) {
  const P = newParts()
  const onLine = (v: number, k: 0 | 1) => (a: XY, b: XY) => Math.abs(a[k] - v) < 0.3 && Math.abs(b[k] - v) < 0.3
  // --- Concourse B: the body in x bands, its wings and raised nave
  const body = clean(clipBox(AB, XW - 1, YS, XE + 1, YN), 0.2)
  for (const z of ZONES) {
    const piece = clean(clipBox(body, z.x0, YS, z.x1, YN), 0.2)
    if (piece.length < 3) continue
    const inner = (a: XY, b: XY) => onLine(z.x0, 0)(a, b) && z.x0 > XW || onLine(z.x1, 0)(a, b) && z.x1 < XE
    solid(P.concrete, P.roof, piece, 0, z.wing)
    walls(P.concrete, piece, z.wing, z.wing + 0.7) // the white parapet over the grey membrane
    glaze(P, piece, z.wing, detail, inner)
    if (z.nave > z.wing + 0.5) {
      const n = clean(clipBox(piece, z.x0 + (z.x0 === XW ? 14 : 0), -NAVE, z.x1, NAVE), 0.2)
      solid(P.concrete, P.roof, n, z.wing, z.nave)
      walls(P.concrete, n, z.nave, z.nave + 0.6)
      // the clerestory: a window band along both nave walls
      const xa = z.x0 + (z.x0 === XW ? 14 : 0), xb = z.x1
      band(P.win, [xa, -NAVE], [xb, -NAVE], z.wing + 0.5, z.nave - 0.5, { bay: detail ? 5 : 14, gap: detail ? 0.5 : 0.9 })
      band(P.win, [xb, NAVE], [xa, NAVE], z.wing + 0.5, z.nave - 0.5, { bay: detail ? 5 : 14, gap: detail ? 0.5 : 0.9 })
    }
  }
  // the centre hub's lantern (lidar 17.7) and the west hub's roof monitor
  solid(P.glass, P.roof, [[110, -8], [126, -8], [126, 8], [110, 8]], 16.0, 17.7)
  // --- gate pods and the two mapped apart
  const pods = [...runs(AB, (p) => p[1] > YN + 0.2, cross(YN, true), 20), ...runs(AB, (p) => p[1] < YS - 0.2, cross(YS, true), 20), ...PODS]
  for (const pod of pods) {
    const xs = pod.map((p) => p[0]), xc = (Math.min(...xs) + Math.max(...xs)) / 2
    const z = xc > -225 && xc < -174 ? (pod[0][1] > 0 ? 16.4 : 11.9) : xc > 110 && xc < 137 ? 11.9 : xc > 405 ? 11.6 : 9.2
    blockOf(P, pod, z, detail, (a, b) => onLine(YN, 1)(a, b) || onLine(YS, 1)(a, b))
  }
  // the ramp control tower by the centre hub (way/1286911152, lidar 36.6)
  const T: XY[] = [[117.8, -28.7], [117.7, -41.0], [130.2, -41.1], [130.2, -28.8]]
  solid(P.concrete, null, T, 11.9, 31.4)
  solid(P.win, null, T.map(([x, y]) => [x + (x < 124 ? -0.3 : 0.3), y + (y < -35 ? -0.3 : 0.3)] as XY), 31.4, 35.4)
  solid(P.dark, P.roof, T.map(([x, y]) => [x + (x < 124 ? -0.6 : 0.6), y + (y < -35 ? -0.6 : 0.6)] as XY), 35.4, 36.6, true)
  // the cab's floor slab, closing the step from the shaft out to the glass
  solid(P.concrete, P.concrete, T.map(([x, y]) => [x + (x < 124 ? -0.3 : 0.3), y + (y < -35 ? -0.3 : 0.3)] as XY), 31.0, 31.4, true)
  // --- Concourse A: the tall link, the west block, the long low wing, the fingers
  blockOf(P, clipBox(A, 424.4, -6, 465, 4), 14.9, detail, onLine(424.4, 0))
  blockOf(P, clipBox(A, 465, -31, 514.5, 19), 7.7, detail, onLine(514.5, 0))
  const wing = clean(clipBox(A, 514.5, -17.4, 732, 19.5), 0.2)
  blockOf(P, wing, 6.9, detail, (a, b) => onLine(514.5, 0)(a, b))
  for (const f of [...runs(A, (p) => p[1] > 19.6, cross(19.5, true), 20), ...runs(A, (p) => p[1] < -17.5, cross(-17.4, true), 20)]) {
    const xs = f.map((p) => p[0]); if (Math.min(...xs) < 514) continue
    solid(P.concrete, P.roof, f, 0, 4.6)
    const r = clean(f, 0.2)
    for (let i = 0; i < r.length; i++) { const a = r[i], b = r[(i + 1) % r.length]; if (Math.hypot(b[0] - a[0], b[1] - a[1]) > 12) band(P.win, a, b, 2.6, 3.9, { bay: detail ? 5 : 10, gap: 0.8 }) }
  }
  // --- jet bridges (floor at the gate level)
  wallBridges(P.dark, orient(JB, [AB, A]), [AB, A], 5.4, detail)
  return materials(P, { dark: finish('iad-jet-bridge', 0x5d6267, 0.6), concrete: finish('iad-concourse-wall', 0xe3e1db), roof: finish('iad-concourse-roof', 0xbcbfc0) })
}

if (import.meta.main) {
  const o = { bearing: BEARING, height: 36.6 }
  await writeModel('dc-iad-concourses-a-b.glb', 'Washington Dulles Concourses A and B', build(false), { ...o, maxTris: 6500, maxBytes: 250_000 })
  await writeModel('dc-iad-concourses-a-b.detail.glb', 'Washington Dulles Concourses A and B', build(true), { ...o, maxTris: 40_000, maxBytes: 1536 * 1024 })
}
