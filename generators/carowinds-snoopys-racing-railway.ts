/**
 * Snoopy's Racing Railway, Carowinds: procedural, CC0-1.0.
 * bun generators/carowinds-snoopys-racing-railway.ts
 * Writes models/carowinds-snoopys-racing-railway.glb and .detail.glb.
 *
 * An ART Engineering Family Launch Coaster, 245 m model, opened in May 2025:
 * tyres push the train out of the station into a tall right-hand turn; it dips
 * through a shed, weaves east and back, is pushed again in the long shed, and
 * climbs over its own track past the station to the brakes. Two tube rails on
 * bent plate ties, without a spine, stand on round columns with raking legs.
 *
 * The ride is a twin of Snoopy's Racing Railway at Canada's Wonderland (2023):
 * the maker used the same track plan, with supports made for this site
 * (Coaster101, 7 March 2025). OSM's plan of this ride, turned by 89.6 degrees,
 * lies on the twin's rails all the way round, and OSM's outline of this station
 * is the twin's too. So the height and bank of the rails, the station and the
 * long shed are MEASURED ON THE TWIN, and placed here by OSM.
 *
 * Frame: x east, y north, z up, metres; bearing 0. Park frame and helpers from
 * ./carowinds-fury-325.ts and ./carowinds-vortex.ts; model origin at ANCHOR;
 * heights in the data are NAVD88 metres, DATUM is the model's y = 0.
 *
 * Sources
 * - Natural Resources Canada, CanElevation point clouds, TRCA GTA 2023 (flown
 *   May 2023, 30 returns per m2), Open Government Licence - Canada: both rails
 *   of the twin, its columns, station and shed roofs.
 * - OpenStreetMap (ODbL): plan, station, sheds and stairs of this ride.
 * - USGS 3DEP lidar, USGS_LPC_SC_Northern_D24 (December 2024, before the ride
 *   was built), public domain: the ground, flat to 0.3 m.
 * - Published (RCDB 22011): 803.8 ft (245 m) long, 31.1 mph (50 km/h), 39.4 ft
 *   (12 m) high. Drawn: 254 m; the top rail is 8.4 m over the ground. The twin
 *   is published as 29.5 ft (9 m) high, which its lidar bears out.
 *
 * Photos of the twin (none of this ride has an open licence)
 * - Bigtime Boy, Wikimedia Commons, 2023-24: "Snoopy's Racing Railway Offside",
 *   "Plaza", "Station" and "Launch" (CC BY-SA 4.0), "Snoopy's Racing Railway 01"
 *   (CC BY 4.0): track, ties, columns, station timber, siding and roofs.
 * - Jeremy Thompson, Flickr, August 2025, CC BY 4.0: five photos, "Canada's
 *   Wonderland": the brakes, the turn before them, the first shed.
 * Colours: grey track and brown supports are reported for Carowinds; those of
 * the station and sheds are the twin's.
 *
 * Estimated: how high the whole ride stands over this flat ground (the lowest
 * rail 0.7 m up; that puts the platform 3.1 m up, which suits the 6 m flights
 * of stairs OSM maps); columns, at the twin's places, moved clear of the stairs;
 * the walls and roof of the first shed, from photos.
 *
 * The close-up model moves (STYLE.md, "Animation"): the train of seven cars, one
 * bench for two each, runs the measured track, empty. The tyres are drawn as two
 * even pushes, out of the station and in the long shed; between them and to the
 * brakes the speed is the energy check's. Frame 0 stands in the station. The
 * train is the twin's, since no open photo shows this one: the engine, the
 * plank wagons with arched backs and the engineer on a barrel at the end are from
 * "Snoopy's Racing Railway Train" and "Station" (Bigtime Boy, 2024, CC BY-SA 4.0)
 * and Jeremy Thompson's five; seven cars are counted there. Their length is
 * estimated from the riders.
 *
 * Left out: tyres and motors, fences, nets, planting, set pieces, and
 * the name sign, since no open photo shows the one at Carowinds.
 */
import { Part, cross, sub, writeGlb, type V3 } from './mesh'
import { finish, type Swatch } from './palette'
import type { TrackFrame } from './coaster-kit'
import { add, clearOf, dot, mul, openWalls, poly, slab, tube, unit, type P2 } from './heidepark-krake'
import { driveThrough } from './coaster-doorway'
import { train, type CarParts } from './coaster-train'
import { broadTrack, cutout, measured, report, toPark } from './carowinds-fury-325'
import { on, rail } from './carowinds-vortex'

/** The catalog's anchor in the lidar's frame; the 2024 flight lies 0.55 m south of OSM. */
const ANCHOR = add([...toPark([-80.9390691, 35.101969]), 0], [0, -0.55, 0])
/** How far the legs run on under their ground: the map's terrain is smoother than the lidar's. */
const SUNK = 0.4
const GROUND = 195.8, DATUM = GROUND - SUNK
const O: V3 = [ANCHOR[0], ANCHOR[1], DATUM]
const M = (x: number, y: number, z: number): V3 => sub([x, y, z], O)

// The middle of the rail tops, every 1.5 m from the station in the direction of travel: x, y, z, bank in degrees (positive leans left).
const ROWS = [
  338.62,-110.14,198.91,0, 338.62,-108.64,198.91,0, 338.62,-107.14,198.91,0, 338.62,-105.64,198.91,0, 338.62,-104.14,198.91,-0, 338.62,-102.63,198.91,-0,
  338.62,-101.13,198.89,-0.01, 338.63,-99.63,198.9,-0.09, 338.64,-98.13,198.94,-0.29, 338.66,-96.63,199.02,-0.61, 338.67,-95.14,199.19,-1.47, 338.66,-93.66,199.48,-3.3,
  338.66,-92.21,199.87,-6.01, 338.68,-90.79,200.35,-9.57, 338.79,-89.39,200.89,-14.22, 339.02,-88.02,201.46,-20, 339.4,-86.69,202.04,-26.14, 339.97,-85.41,202.59,-31.26,
  340.73,-84.22,203.1,-34.23, 341.71,-83.17,203.52,-35.05, 342.9,-82.33,203.85,-34.98, 344.28,-81.79,204.06,-35.54, 345.76,-81.58,204.16,-36.77, 347.25,-81.73,204.13,-37.71,
  348.66,-82.22,203.96,-37.95, 349.89,-83.01,203.64,-37.75, 350.92,-84.01,203.2,-36.65, 351.72,-85.15,202.65,-34.17, 352.3,-86.39,202.04,-30.58, 352.67,-87.69,201.39,-26.09,
  352.84,-89.03,200.73,-20.67, 352.85,-90.39,200.09,-14.65, 352.73,-91.76,199.49,-8.8, 352.53,-93.16,198.99,-4.22, 352.29,-94.59,198.61,-1.74, 352.03,-96.05,198.38,-1.19,
  351.77,-97.53,198.29,-1.5, 351.53,-99.01,198.31,-1.38, 351.29,-100.49,198.4,-0.14, 351.04,-101.97,198.48,2.03, 350.79,-103.45,198.52,4.62, 350.54,-104.93,198.49,7.45,
  350.31,-106.41,198.41,10.59, 350.1,-107.9,198.32,14.25, 349.93,-109.39,198.26,18.79, 349.86,-110.89,198.24,24.46, 349.93,-112.39,198.28,30.47, 350.2,-113.86,198.39,35.17,
  350.7,-115.26,198.56,37.44, 351.45,-116.54,198.8,37.95, 352.43,-117.63,199.11,38, 353.62,-118.49,199.43,38, 354.96,-119.1,199.73,38, 356.4,-119.43,199.98,38,
  357.88,-119.45,200.17,37.97, 359.35,-119.17,200.29,37.48, 360.74,-118.59,200.33,34.73, 362,-117.79,200.29,28.18, 363.16,-116.84,200.18,18.93, 364.24,-115.81,200.02,8.8,
  365.3,-114.76,199.83,-1.02, 366.38,-113.74,199.62,-9.87, 367.52,-112.79,199.4,-17.23, 368.75,-111.95,199.18,-22.78, 370.07,-111.27,198.96,-26.16, 371.46,-110.76,198.76,-26.77,
  372.92,-110.46,198.58,-24.21, 374.41,-110.35,198.45,-18.75, 375.91,-110.41,198.38,-11.04, 377.4,-110.59,198.38,-1.91, 378.89,-110.82,198.48,7.65, 380.37,-111,198.64,16.82,
  381.85,-111.06,198.86,24.65, 383.32,-110.91,199.11,29.31, 384.75,-110.52,199.36,29.09, 386.08,-109.86,199.58,24.85, 387.21,-108.91,199.76,20.05, 388.05,-107.67,199.91,17.24,
  388.5,-106.25,199.99,16.08, 388.51,-104.75,200.01,15.72, 388.09,-103.32,199.97,16.75, 387.28,-102.07,199.88,20.3, 386.14,-101.11,199.77,25.81, 384.79,-100.48,199.61,30.33,
  383.33,-100.19,199.41,31.05, 381.84,-100.18,199.2,27.37, 380.37,-100.39,199.01,19.79, 378.92,-100.75,198.87,10.51, 377.49,-101.19,198.78,3.65, 376.06,-101.66,198.74,0.69,
  374.64,-102.14,198.73,0.06, 373.22,-102.64,198.73,0, 371.81,-103.15,198.73,0, 370.39,-103.65,198.73,0, 368.98,-104.15,198.73,0, 367.55,-104.63,198.73,0,
  366.13,-105.1,198.73,0, 364.69,-105.55,198.73,0, 363.26,-105.99,198.73,0, 361.83,-106.44,198.72,0, 360.4,-106.92,198.72,0, 358.98,-107.4,198.76,0.03,
  357.56,-107.87,198.87,0.39, 356.14,-108.32,199.1,2.29, 354.76,-108.79,199.45,7.16, 353.43,-109.3,199.91,14.37, 352.17,-109.91,200.46,20.91, 350.99,-110.65,201.03,24.95,
  349.91,-111.52,201.59,26.92, 348.94,-112.54,202.11,27.24, 348.11,-113.71,202.55,26.04, 347.45,-115.02,202.87,23.41, 346.98,-116.44,203,19.47, 346.69,-117.91,202.93,14.27,
  346.53,-119.38,202.69,8.06, 346.44,-120.83,202.3,1.74, 346.37,-122.24,201.79,-3.99, 346.28,-123.62,201.2,-9.36, 346.11,-124.97,200.57,-14.77, 345.84,-126.29,199.91,-19.84,
  345.43,-127.59,199.27,-23.54, 344.86,-128.83,198.66,-25.19, 344.1,-130,198.1,-24.66, 343.16,-131.06,197.61,-22.44, 342.02,-131.96,197.22,-19.25, 340.74,-132.67,196.92,-14.6,
  339.35,-133.21,196.71,-7.17, 337.92,-133.63,196.58,1.79, 336.46,-134,196.54,9.33, 335.01,-134.39,196.6,15.1, 333.58,-134.82,196.75,20.28, 332.19,-135.33,196.97,24.29,
  330.86,-135.98,197.22,25.43, 329.64,-136.81,197.49,23.16, 328.6,-137.86,197.76,19.22, 327.83,-139.1,198.06,16.26, 327.39,-140.5,198.37,15.29, 327.31,-141.97,198.67,15.59,
  327.62,-143.41,198.94,16.97, 328.3,-144.72,199.19,20.58, 329.31,-145.79,199.42,26.58, 330.59,-146.55,199.62,32.24, 332.03,-146.92,199.74,34.22, 333.53,-146.87,199.78,31.32,
  334.95,-146.4,199.75,24.79, 336.17,-145.53,199.71,18.89, 337.14,-144.39,199.71,17.54, 337.83,-143.06,199.75,18.68, 338.27,-141.63,199.77,16.9, 338.52,-140.15,199.76,10.93,
  338.62,-138.65,199.73,4.84, 338.65,-137.15,199.68,1.4, 338.64,-135.65,199.62,0.22, 338.63,-134.15,199.57,0.01, 338.63,-132.65,199.55,0, 338.63,-131.14,199.57,0,
  338.62,-129.64,199.59,0, 338.62,-128.14,199.56,0, 338.62,-126.64,199.48,0, 338.62,-125.14,199.36,0, 338.62,-123.65,199.21,0, 338.62,-122.15,199.05,0,
  338.62,-120.66,198.94,0, 338.62,-119.16,198.91,0, 338.62,-117.65,198.91,0, 338.62,-116.15,198.91,0, 338.62,-114.65,198.91,0, 338.62,-113.15,198.91,0,
  338.62,-111.65,198.91,0,
]
/** The columns: metres along the track, and how far to the left the foot of the raking leg stands (negative is right, 0 is none). */
const COLUMNS: P2[] = [
  [6, 0], [10, 0], [14, 0], [18, 0], [21, 0], [24.7, -2.2], [28.5, -2.4], [33, -2.4], [36.8, -2.4], [40.6, -2], [45.5, 0], [50, 0], [55, 0], [60, 0], [64, 0], [73.8, 0], [78, 0], [82, -1.9], [86, 0], [91.5, -1.3], [96, 0], [101, 0], [106, 0], [110, 0],
  [113, -1.6], [116, -1.8], [119, -2.2], [122, -1.2], [125, -1], [129.3, 0], [132.8, 0], [149.2, 0], [153.5, 0], [156.6, 0], [159, -1], [163.7, -2.1], [166.4, -2.2], [170.6, -1.8], [173.8, -1.6], [177.5, 0], [181.8, 0.9], [185, 0.8], [189, 0], [194.5, 0], [197.5, 0],
  [200.5, -2], [203.5, -2.4], [206, 0], [209, -2], [211.5, -2.4], [214.2, -1.5], [217.3, -1.3], [219.3, -2], [221.5, -1.7], [224, -1.5], [227.6, 0], [232.5, 0], [237.5, 0],
]
/** The first shed and the launch shed, in the park frame: corner to corner of their OSM outlines, eaves and ridge. */
const SHEDS: { ring: P2[]; eave: number; ridge: number }[] = [
  { ring: [[353.4, -113.45], [348.7, -119.75], [352.7, -122.75], [357.4, -116.55]], eave: 201.8, ridge: 203.1 },
  { ring: [[361.8, -103.55], [374.6, -99.15], [376.7, -105.55], [364, -109.85]], eave: 200.7, ridge: 202.45 },
]

const GREY = finish('racing-grey', 0x7d838b), BROWN = finish('racing-brown', 0x8f6f5c), TIMBER = finish('station-timber', 0x9c5138), CREAM = finish('station-siding', 0xe0cb95), WHITE = finish('shed-siding', 0xdcdeda), CONCRETE = finish('station-concrete', 0xbdb8ae), ROOF = finish('station-roof', 0x77716d), RED = finish('shed-roof', 0xc0474c), LAMP = finish('lamp-station', 0xffe9bd)
type Parts = Record<'grey' | 'brown' | 'timber' | 'cream' | 'white' | 'concrete' | 'roof' | 'red' | 'lamp', Part>
const MATS: [keyof Parts, Swatch][] = [['grey', GREY], ['brown', BROWN], ['timber', TIMBER], ['cream', CREAM], ['white', WHITE], ['concrete', CONCRETE], ['roof', ROOF], ['red', RED], ['lamp', LAMP]]
const parts = () => Object.fromEntries(MATS.map(([k]) => [k, new Part()])) as Parts
const Z: V3 = [0, 0, 1], DOWN: V3 = [0, 0, -1]
/** Half the gauge and the rails' radius. */
const HALF = 0.39, RAIL = 0.075
const FEET = GROUND - SUNK - DATUM, FLOOR = GROUND - DATUM
/** The station's platform, level with the rails. */
const DECK = 198.92 - DATUM

const frameAt = (F: TrackFrame[], s: number) => F.reduce((m, f, i) => (Math.abs(f.s - s) < Math.abs(F[m].s - s) ? i : m), 0)

/** Two tube rails joined from below by bent plates: down and in from each rail, and flat between. */
function rails(p: Part, F: TrackFrame[]) {
  const keep = [F[0]], n = 4
  for (const f of F) { const l = keep[keep.length - 1]; if (Math.hypot(...sub(f.p, l.p)) > 9 || dot(f.t, l.t) < Math.cos(0.14) || dot(f.up, l.up) < Math.cos(0.2)) keep.push(f) }
  keep.push(F[0])
  for (const g of [HALF, -HALF]) {
    const N = (f: TrackFrame, k: number) => { const a = (k / n) * 2 * Math.PI; return add(mul(f.left, Math.cos(a)), mul(f.up, Math.sin(a))) }, Q = (f: TrackFrame, k: number) => add(on(f, g, -RAIL), mul(N(f, k), RAIL))
    for (let i = 0; i + 1 < keep.length; i++) for (let k = 0; k < n; k++) {
      const f = keep[i], h = keep[i + 1]
      p.tri(Q(f, k), Q(f, k + 1), Q(h, k + 1), undefined, undefined, undefined, [N(f, k), N(f, k + 1), N(h, k + 1)]); p.tri(Q(f, k), Q(h, k + 1), Q(h, k), undefined, undefined, undefined, [N(f, k), N(h, k + 1), N(h, k)])
    }
  }
  let last = -9
  for (const f of F) {
    if (f.s - last < 1.1) continue
    last = f.s
    const up: P2[] = [[HALF, -0.08], [0.2, -0.36], [-0.2, -0.36], [-HALF, -0.08]], low: P2[] = [[HALF, -0.2], [0.23, -0.46], [-0.23, -0.46], [-HALF, -0.2]]
    for (let k = 0; k < 3; k++) poly(p, [on(f, ...up[k]), on(f, ...up[k + 1]), on(f, ...low[k + 1]), on(f, ...low[k])], f.t, true)
  }
}

function supports(P: Parts, F: TrackFrame[], fine: boolean) {
  const free = clearOf(F, { hw: 0.75, hi: 1.7, w: 0.95, depth: 0.45 }), r = fine ? 0.19 : 0.22, n = fine ? 6 : 3, met: string[] = [], bare: number[] = []
  for (const [s, out] of COLUMNS) {
    const i = frameAt(F, s), f = F[i], top = on(f, 0, -0.44), l = unit([f.left[0], f.left[1], 0]), h = top[2] - FLOOR, at = (z: number): V3 => [top[0], top[1], z]
    if (!free([at(FLOOR), add(top, [0, 0, -0.35])], r, i, 3)) { met.push(`column at ${s}`); continue }
    tube(P.brown, [at(FEET), top], [r, r], n)
    if (fine) {
      // The head plate, the joint half way up a tall column, and the round footing.
      slab(P.brown, top, mul(f.t, 0.26), mul(f.left, 0.26), mul(f.up, 0.04))
      if (h > 4) tube(P.brown, [at(FLOOR + h * 0.5 - 0.06), at(FLOOR + h * 0.5 + 0.06)], [r + 0.08, r + 0.08], n, 'both')
      tube(P.concrete, [at(FEET), at(FLOOR + 0.12)], [0.5, 0.5], 6, true)
    }
    if (!out || h < 1.2) continue
    // The raking leg meets the column just under its head; its foot moves in, or to the other side, where a lower track is in the way.
    const head = at(FLOOR + h * 0.86), foot = [1, 0.75, 1.2, -1, -0.75].map((k): V3 => [top[0] + l[0] * out * k, top[1] + l[1] * out * k, FEET]).find((q) => free([[q[0], q[1], FLOOR], head], r * 0.8, i, 3))
    if (!foot) { bare.push(s); continue }
    tube(P.brown, [foot, head], [r * 0.8, r * 0.8], n)
    if (fine) tube(P.concrete, [foot, [foot[0], foot[1], FLOOR + 0.12]], [0.4, 0.4], 6, true)
  }
  console.log(`${COLUMNS.length - met.length} columns${met.length ? `; in the train's way: ${met.join(' | ')}` : ''}${bare.length ? `; no room for a raking leg at ${bare.join(', ')}` : ''}`)
}

/** A thin roof sheet: `skin` above and round its edge, `under` below. */
function sheet(skin: Part, under: Part, q: V3[], th = 0.16) {
  const d = q.map((c) => add(c, [0, 0, -th])), m = mul(q.reduce(add), 1 / q.length)
  poly(skin, q, Z); poly(under, d, DOWN)
  q.forEach((a, i) => { const j = (i + 1) % q.length, o = sub(mul(add(a, q[j]), 0.5), m); poly(skin, [a, q[j], d[j], d[i]], [o[0], o[1], 0]) })
}

/** A gabled shed of white siding with a red roof; the track runs through its walls. */
function shed(P: Parts, F: TrackFrame[], fine: boolean, { ring, eave, ridge }: (typeof SHEDS)[0]) {
  const R = ring.map(([x, y]): P2 => { const q = M(x, y, 0); return [q[0], q[1]] }), e = eave - DATUM, t = ridge - DATUM, long = Math.hypot(R[1][0] - R[0][0], R[1][1] - R[0][1]) > Math.hypot(R[2][0] - R[1][0], R[2][1] - R[1][1]), Q = long ? R : [R[1], R[2], R[3], R[0]]
  // The track leaves the first shed banked and climbing: its door leaves room for the engine's chimney.
  if (fine) driveThrough(P.white, P.brown, R, FEET, e, F, { half: 1.5, under: 1, over: 2.4, lintel: 0 })
  else openWalls(P.white, P.brown, R, FEET, e, F, { half: 1.25, under: 1, over: 2.1 })
  // Q runs along one eave and back along the other; the gables stand on its short sides.
  const c = (q: P2, z: number): V3 => [q[0], q[1], z], a = unit(sub(c(Q[1], 0), c(Q[0], 0))), w = unit(sub(c(Q[3], 0), c(Q[0], 0))), half = Math.hypot(...sub(c(Q[3], 0), c(Q[0], 0))) / 2, ends: [P2, P2, V3][] = [[Q[0], Q[3], mul(a, -1)], [Q[1], Q[2], a]]
  for (const [p, q, n] of ends) poly(P.white, [c(p, e), c(q, e), [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, t - 0.12]], n, true)
  const fall = ((t - e) / half) * 0.35, mid = (p: P2, q: P2, n: V3): V3 => add([(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, t], mul(n, 0.35)), m0 = mid(...ends[0]), m1 = mid(...ends[1])
  for (const [p, q, g] of [[Q[0], Q[1], -1], [Q[3], Q[2], 1]] as [P2, P2, number][]) sheet(P.red, P.white, [add(c(p, e - fall + 0.05), add(mul(w, g * 0.35), mul(a, -0.35))), add(c(q, e - fall + 0.05), add(mul(w, g * 0.35), mul(a, 0.35))), add(m1, [0, 0, 0.05]), add(m0, [0, 0, 0.05])])
}

/** A flight of stairs, from its foot to its head, with handrails. */
function stairs(P: Parts, a: V3, b: V3, w: number, fine: boolean) {
  const d = sub(b, a), n = unit([-d[1], d[0], 0]), s = mul(n, w / 2), k = fine ? Math.max(4, Math.round(d[2] / 0.34)) : 0
  const side = (g: number): V3[] => [add(a, mul(s, g)), add(b, mul(s, g)), add(add(b, mul(s, g)), [0, 0, -0.4]), add(add(a, mul(s, g)), [0, 0, -0.7])], [L, R] = [side(1), side(-1)]
  poly(P.concrete, L, n, true); poly(P.concrete, R, mul(n, -1), true); poly(P.concrete, [L[2], L[3], R[3], R[2]], DOWN)
  if (!fine) poly(P.concrete, [L[0], L[1], R[1], R[0]], Z)
  for (let i = 0; i < k; i++) { const p = add(a, mul(d, i / k)), q = add(a, mul(d, (i + 1) / k)), z = q[2], v = (c: V3, g: number, h: number): V3 => [c[0] + s[0] * g, c[1] + s[1] * g, h]; poly(P.concrete, [v(p, 1, z), v(q, 1, z), v(q, -1, z), v(p, -1, z)], Z); poly(P.concrete, [v(p, 1, p[2]), v(p, -1, p[2]), v(p, -1, z), v(p, 1, z)], mul(unit([d[0], d[1], 0]), -1)) }
  if (fine) for (const g of [0.95, -0.95]) rail(P.brown, [add(a, mul(s, g)), add(b, mul(s, g))], 3)
}

/** The station, square to the map: a timber hall under a gabled roof, a cross gable over the track, and the crew's lean-to on the east. */
function station(P: Parts, fine: boolean) {
  const X0 = 331, X1 = 342, RIDGE = 336.5, Y0 = -123.75, Y1 = -109.1, EAVE = 202.05, TOP = 205.35, S = (x: number, y: number, z: number) => M(x, y, z), E: V3 = [1, 0, 0], N: V3 = [0, 1, 0]
  const box = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, skip = '') => slab(p, [(x0 + x1) / 2 - O[0], (y0 + y1) / 2 - O[1], (z0 + z1) / 2], [(x1 - x0) / 2, 0, 0], [0, (y1 - y0) / 2, 0], [0, 0, (z1 - z0) / 2], skip)
  const pitch = (TOP - EAVE) / (RIDGE - X0), C = -116.4, W = 4, z4 = TOP - W * pitch
  for (const x of [X0, X1]) sheet(P.roof, P.timber, [S(x, Y0, EAVE), S(x, Y1, EAVE), S(RIDGE, Y1, TOP), S(RIDGE, Y0, TOP)])
  // The cross gable runs back into the main slope: its valleys climb from the eave to the ridge.
  for (const g of [1, -1]) sheet(P.roof, P.timber, [S(342.4, C + g * W, z4 + 0.02), S(342.4, C, TOP + 0.02), S(RIDGE, C, TOP + 0.02), S(RIDGE + W, C + g * W, z4 + 0.02)])
  sheet(P.roof, P.timber, [S(341.9, -121.7, 202.95), S(341.9, -112, 202.95), S(344.1, -112, 202.05), S(344.1, -121.7, 202.05)])
  // Siding in the gables, on a timber beam.
  const g0 = 331.5, g1 = 341.5, zg = EAVE + (g0 - X0) * pitch - 0.14
  for (const [y, n] of [[-123.2, -1], [-109.65, 1]]) { poly(P.cream, [S(g0, y, zg), S(g1, y, zg), S(RIDGE, y, TOP - 0.17)], mul(N, n), true); box(P.timber, g0 - 0.1, g1 + 0.1, y - 0.12, y + 0.12, 201.75 - DATUM, 202.1 - DATUM) }
  poly(P.cream, [S(341.85, C - W + 0.3, 202.9), S(341.85, C + W - 0.3, 202.9), S(341.85, C, TOP - 0.17)], E, true)
  // The platform, on walls, with the pit for the track.
  const B0 = -123.45, B1 = -111.05
  box(P.concrete, 331.2, 338.12, B0, B1, 0, DECK, 'd'); box(P.concrete, 339.48, 343.6, -121.9, -112.05, 0, DECK, 'd'); box(P.concrete, 339.48, 341.6, B0, B1, 0, DECK - 0.01, 'd')
  const pit = DECK - 1.1; box(P.concrete, 338.1, 339.5, B0 + 0.05, B1 - 0.05, 0, pit, 'd')
  // The crew's room fills the north end of the lean-to; the rest is open, on posts.
  box(P.cream, 341.7, 343.6, -116.2, -112.2, DECK, 202.15 - DATUM, 'dD')
  for (const y of [-121.4, ...(fine ? [-118.6] : [])]) box(P.timber, 343.3, 343.6, y - 0.15, y + 0.15, DECK, 202.15 - DATUM, 'dD')
  const posts: P2[] = fine ? [331.7, 337.2, 341.4].flatMap((x) => [-123.1, -118.6, -114.2, -109.8].map((y): P2 => [x, y])) : [331.7, 341.4].flatMap((x) => [-123.1, -109.8].map((y): P2 => [x, y]))
  for (const [x, y] of posts) {
    const foot = y > B1 || y < B0 ? FEET : DECK, h = Math.min(TOP, EAVE + (RIDGE - Math.abs(RIDGE - x) - X0) * pitch) - 0.15 - DATUM
    box(P.timber, x - 0.15, x + 0.15, y - 0.15, y + 0.15, foot, x > 336 && x < 338 ? 201.9 - DATUM : h, 'dD')
    if (fine && y !== -118.6) for (const g of y > -112 ? [-1] : y < -122 ? [1] : [1, -1]) tube(P.timber, [M(x, y, 200.9), M(x, y + g * 0.95, 201.8)], [0.09, 0.09], 4)
  }
  if (fine) {
    for (const x of [331.7, 337.2, 341.4]) box(P.timber, x - 0.1, x + 0.1, -123.1, -109.8, 201.75 - DATUM, 202.05 - DATUM)
    for (const y of [-118.6, -114.2]) box(P.timber, 331.7, 341.4, y - 0.1, y + 0.1, 201.75 - DATUM, 202.05 - DATUM)
    // Railings round the open sides.
    rail(P.brown, [M(331.35, -122.2, 198.92), M(331.35, -111.2, 198.92), M(331.8, -111.2, 198.92)], 2.8); rail(P.brown, [M(333.6, -123.3, 198.92), M(337.9, -123.3, 198.92)], 2.2); rail(P.brown, [M(333.6, -111.2, 198.92), M(337.9, -111.2, 198.92)], 2.2)
  }
  // Red enamel lamps hang over the platform.
  for (const y of fine ? [-121, -116.4, -112.2] : [-120, -113]) for (const x of [334.2, 340.3]) {
    if (fine) { tube(P.red, [M(x, y, 202.8), M(x, y, 201.5)], [0.04, 0.04], 3); tube(P.red, [M(x, y, 201.55), M(x, y, 201.35)], [0.08, 0.3], 7) }
    tube(P.lamp, [M(x, y, 201.36), M(x, y, 201.28)], [0.24, 0.24], 5, true)
  }
  // The stairs OSM maps: a double flight on the north, a straight one on the south, and one leaving east under the hill. The north one's foot runs on into the map's lower ground.
  const base = GROUND + 0.3, up = 198.92, half = (base + up) / 2
  stairs(P, M(331.5, -108.5, base - 0.55), M(335.4, -108.5, half), 1.3, fine); stairs(P, M(335.4, -110.05, half), M(332.6, -110.05, up), 1.3, fine)
  box(P.concrete, 335.4, 336.7, -110.7, -107.85, half - DATUM - 0.4, half - DATUM); box(P.concrete, 331.8, 333.4, -111.1, -109.4, DECK - 0.4, DECK)
  for (const y of [-107.95, -110.6]) box(P.concrete, 336.4, 336.6, y - 0.1, y + 0.1, FEET, half - DATUM - 0.4, 'dD')
  stairs(P, M(332.9, -129.6, base), M(332.9, -123.4, up), 1.5, fine)
  stairs(P, M(350.4, -123.1, base), M(346.4, -119.75, up), 1.5, fine); box(P.concrete, 343.5, 347, -120.5, -119, DECK - 0.35, DECK)
}

const IRON = finish('railway-iron', 0x4b423b), PLANK = finish('railway-plank', 0xa9683f), BLUE = finish('railway-blue', 0x4d86c4)
/** From one wagon to the next, and how far the engine's middle stands ahead of its bench. */
const PITCH = 1.1, AHEAD = 0.5
/** A wagon, or the engine with its bench at x = -AHEAD, or the last wagon with the engineer. x forward, y left, z up from the rails. */
function wagon(kind?: 'engine' | 'last'): CarParts {
  const iron = new Part(), plank = new Part(), blue = new Part(), white = new Part(), red = new Part(), lamp = new Part(), o = kind === 'engine' ? -AHEAD : 0
  const prism = (p: Part, q: P2[], x0: number, x1: number) => cutout(p, q, (u, v, w) => [o + w, u, v], x1, x0)
  const strip = (x0: number, x1: number, z: number) => { for (const s of [1, -1]) poly(iron, [[o + x0, s * 0.508, z - 0.012], [o + x1, s * 0.508, z - 0.012], [o + x1, s * 0.508, z + 0.012], [o + x0, s * 0.508, z + 0.012]], [0, s, 0]) }
  // The arched back in its iron edge, the wings beside the bench and the dash with its sides.
  prism(iron, [[-0.52, 0.94], [0.52, 0.94], [0.52, 1.02], [0.36, 1.06], [0.2, 1.17], [-0.2, 1.17], [-0.36, 1.06], [-0.52, 1.02]], -0.5, -0.42)
  slab(plank, [o - 0.46, 0, 0.65], [0.03, 0, 0], [0, 0.5, 0], [0, 0, 0.3], 'dDbB')
  for (const z of [0.55, 0.75]) poly(iron, [[o - 0.498, 0.5, z - 0.012], [o - 0.498, -0.5, z - 0.012], [o - 0.498, -0.5, z + 0.012], [o - 0.498, 0.5, z + 0.012]], [-1, 0, 0])
  for (const s of [1, -1]) {
    slab(plank, [o - 0.3, s * 0.47, 0.65], [0.19, 0, 0], [0, 0.03, 0], [0, 0, 0.3], 'd'); slab(iron, [o - 0.09, s * 0.47, 0.67], [0.025, 0, 0], [0, 0.045, 0], [0, 0, 0.32], 'd')
    if (kind !== 'engine') slab(plank, [0.34, s * 0.47, 0.6], [0.14, 0, 0], [0, 0.03, 0], [0, 0, 0.25], 'dA')
  }
  strip(-0.48, -0.12, 0.55); strip(-0.48, -0.12, 0.75)
  if (kind !== 'engine') { slab(plank, [0.46, 0, 0.6], [0.03, 0, 0], [0, 0.5, 0], [0, 0, 0.25], 'd'); slab(iron, [0.46, 0, 0.86], [0.04, 0, 0], [0, 0.52, 0], [0, 0, 0.02], 'd'); strip(0.2, 0.48, 0.61) }
  slab(iron, [o - 0.22, 0, 0.45], [0.18, 0, 0], [0, 0.44, 0], [0, 0, 0.09], 'dbBa')
  slab(iron, [o, 0, 0.28], [0.53, 0, 0], [0, 0.42, 0], [0, 0, 0.07]); slab(iron, [o + 0.05, 0, 0.27], [0.15, 0, 0], [0, 0.54, 0], [0, 0, 0.06])
  // The spoked wheels are for show, just clear of the rails; the real ones run under them.
  const wheel = (x: number, r: number) => { for (const s of [1, -1]) { tube(iron, [[x, s * 0.5, r + 0.02], [x, s * 0.56, r + 0.02]], [r, r], r > 0.2 ? 10 : 7, true); for (let k = 0; k < 3; k++) { const a = (k * Math.PI) / 3, c = Math.cos(a) * r * 0.8, d = Math.sin(a) * r * 0.8, e = 0.018; poly(plank, [[x - c - (d / r) * e, s * 0.572, r + 0.02 - d + (c / r) * e], [x + c - (d / r) * e, s * 0.572, r + 0.02 + d + (c / r) * e], [x + c + (d / r) * e, s * 0.572, r + 0.02 + d - (c / r) * e], [x - c + (d / r) * e, s * 0.572, r + 0.02 - d - (c / r) * e]], [0, s, 0]) } } }
  wheel(o - 0.36, 0.18); if (kind !== 'engine') wheel(0.36, 0.18)
  slab(iron, [o - 0.36, 0, 0.1], [0.12, 0, 0], [0, 0.44, 0], [0, 0, 0.09], 'D')
  if (kind === 'engine') {
    // The box before the bench, the boiler, the chimney, the lamp, the skirt and the buffers.
    slab(plank, [0.17, 0, 0.72], [0.27, 0, 0], [0, 0.48, 0], [0, 0, 0.4], 'd'); slab(iron, [0.17, 0, 1.13], [0.29, 0, 0], [0, 0.5, 0], [0, 0, 0.025], 'd'); for (const s of [1, -1]) slab(iron, [-0.09, s * 0.48, 0.72], [0.025, 0, 0], [0, 0.03, 0], [0, 0, 0.42], 'd')
    slab(iron, [0.55, 0, 0.27], [0.65, 0, 0], [0, 0.42, 0], [0, 0, 0.1])
    tube(iron, [[0.42, 0, 0.7], [1.12, 0, 0.7], [1.2, 0, 0.7]], [0.4, 0.4, 0.34], 12, true); tube(iron, [[1.2, 0, 0.7], [1.25, 0, 0.7]], [0.06, 0.05], 6, true)
    tube(iron, [[0.86, 0, 1], [0.86, 0, 1.47], [0.86, 0, 1.54], [0.86, 0, 1.73], [0.86, 0, 1.82]], [0.115, 0.115, 0.13, 0.19, 0.16], 9, true)
    slab(plank, [1.1, 0, 1.2], [0.1, 0, 0], [0, 0.1, 0], [0, 0, 0.13]); slab(iron, [1.1, 0, 1.36], [0.05, 0, 0], [0, 0.05, 0], [0, 0, 0.03], 'd'); tube(lamp, [[1.2, 0, 1.18], [1.23, 0, 1.18]], [0.075, 0.06], 7, true)
    for (let k = -3; k <= 3; k++) { const a = (k / 7) * 2.2, b = ((k + 0.8) / 7) * 2.2, q = (g: number, r: number, z: number): V3 => [1 + Math.cos(g - 0.12) * r * 0.72, Math.sin(g - 0.12) * r, z]; poly(iron, [q(a, 0.4, 0.32), q(b, 0.4, 0.32), q(b, 0.52, 0.1), q(a, 0.52, 0.1)], [1, Math.sin(a), 0.4], true) }
    for (const s of [1, -1]) tube(iron, [[1.15, s * 0.36, 0.27], [1.34, s * 0.36, 0.27]], [0.07, 0.07], 6, true)
    wheel(0.42, 0.34); slab(iron, [0.42, 0, 0.1], [0.12, 0, 0], [0, 0.44, 0], [0, 0, 0.09], 'D')
  }
  if (kind === 'last') {
    // The engineer, a white dog in blue overalls and cap, on his barrel.
    tube(plank, [[-0.72, 0, 0.3], [-0.72, 0, 0.5], [-0.72, 0, 0.7]], [0.15, 0.19, 0.15], 8, true); slab(iron, [-0.6, 0, 0.28], [0.2, 0, 0], [0, 0.14, 0], [0, 0, 0.03])
    tube(blue, [[-0.72, 0, 0.7], [-0.7, 0, 0.88], [-0.68, 0, 1.08]], [0.1, 0.12, 0.07], 7)
    for (const s of [1, -1]) { tube(white, [[-0.7, s * 0.08, 1.02], [-0.62, s * 0.2, 1.08], [-0.48, s * 0.18, 1.12]], [0.035, 0.035, 0.035], 4, true); slab(iron, [-0.74, s * 0.15, 1.24], [0.045, 0, 0], [0, 0.02, 0], [0, 0, 0.09]) }
    tube(white, [[-0.82, 0, 1.26], [-0.76, 0, 1.26], [-0.6, 0, 1.24], [-0.48, 0, 1.2], [-0.42, 0, 1.2]], [0.06, 0.14, 0.13, 0.09, 0.03], 8, true); tube(iron, [[-0.43, 0, 1.22], [-0.39, 0, 1.22]], [0.035, 0.025], 5, true)
    tube(red, [[-0.68, 0, 1.07], [-0.68, 0, 1.12]], [0.09, 0.09], 6)
    tube(blue, [[-0.7, 0, 1.33], [-0.7, 0, 1.5]], [0.13, 0.15], 8, true)
  }
  return ([[iron, IRON], [plank, PLANK], [blue, BLUE], [white, WHITE], [red, RED], [lamp, LAMP]] as [Part, Swatch][]).filter(([p]) => p.triangles).map(([part, material]) => ({ part, material }))
}

if (import.meta.main) {
  const F = measured(ROWS, O, 3), top = F.reduce((b, f, i) => (f.p[2] > F[b].p[2] ? i : b), 0)
  // From the first hill to the second push, then from the second hill to the brakes: tyres drive the train in between.
  report(F, top, frameAt(F, 130), [0.012, 0.001]); report(F, F.reduce((b, f, i) => (f.s > 150 && f.p[2] > F[b].p[2] ? i : b), frameAt(F, 152)), frameAt(F, 222), [0.012, 0.001])
  for (const fine of [false, true]) {
    const P = parts()
    if (fine) rails(P.grey, F); else broadTrack(P.grey, P.grey, F, { W: 1, keel: 0.5, depth: 0.4, deg: 14 })
    supports(P, F, fine); for (const s of SHEDS) shed(P, F, fine, s); station(P, fine)
    for (const [k] of MATS) { const q = P[k].pos; for (let i = 1; i < q.length; i += 3) q[i] = Math.max(0, q[i]) }
    if (!fine) for (const [from, to] of [['timber', 'brown'], ['concrete', 'white'], ['roof', 'grey']] as [keyof Parts, keyof Parts][]) { P[to].pos.push(...P[from].pos); P[to].nrm.push(...P[from].nrm); P[to].uv.push(...P[from].uv); P[from] = new Part() }
    const used = MATS.filter(([k]) => P[k].triangles), out = new URL(`../models/carowinds-snoopys-racing-railway${fine ? '.detail' : ''}.glb`, import.meta.url).pathname
    const mid = wagon(), run = fine ? train(F, [wagon('engine'), mid, mid, mid, mid, mid, wagon('last')], { start: 247, lift: 248, crest: 248, brake: 230, creep: 1.5, chain: 1.5, losses: [0.012, 0.001], dwell: 8, drives: [{ from: 248, to: 15, speed: 11.6 }, { from: 133, to: 149, speed: 12.8 }] }, { pitch: PITCH, base: 0.8, off: 0.05, twist: 1.5, ahead: [AHEAD] }) : undefined
    if (run) console.log(run.report)
    const glb = writeGlb("Snoopy's Racing Railway", used.map(([k, material]) => ({ part: P[k], material })), { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 0, height: 12, trackLength: 245 }, run)
    await Bun.write(out, glb)
    console.log(`${fine ? 'detail' : 'low'}: ${MATS.reduce((s, [k]) => s + P[k].triangles, 0)} triangles, ${glb.length} bytes; ${used.map(([k, m]) => `${m.name} ${P[k].triangles}`).join(', ')}`)
  }
}
