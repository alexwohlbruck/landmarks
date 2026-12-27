/**
 * Kiddy Hawk (Rugrats Runaway Reptar until 2009, Flying Ace Aerial Chase until
 * 2017), Carowinds: procedural, CC0-1.0.
 * bun generators/carowinds-kiddy-hawk.ts
 * Writes models/carowinds-kiddy-hawk.glb and its .detail.glb.
 *
 * Vekoma Suspended Family Coaster, opened in 2003, renamed and repainted blue on
 * beige for 2018. The trains hang under the rails, the spine tube runs over
 * them. Frame: x east, y north, z up, metres; bearing 0. Park frame about
 * 80.943 W, 35.103 N (carowinds-fury-325.ts); heights in the data are NAVD88
 * metres, DATUM is the model's y = 0.
 *
 * MEASURED in USGS 3DEP lidar, USGS_LPC_SC_Northern_D24 (flown 2024-12-09) and
 * USGS_LPC_NC_Phase4_Mecklenburg_2016_LAS_2019, both public domain: the rails and
 * their bank every 3 m, by fitting the section (two rails, spine) to the
 * returns; the columns, beams, raking legs, the three fans of braces, the mast
 * of the double helix with its struts and stays; the stair's line and heights;
 * the station roof; the place and height of the sign. The lidar lies 0.55 m
 * south of OSM; ANCHOR takes that up, so the catalog's place stays.
 * ESTIMATED: 12 m of track under the stair's head and the station's 20 m, where
 * the returns are not the track's; the stair's own trestles; the lower ends of
 * the struts on the mast's hidden side; the station's back wall and floor.
 * PUBLISHED (Wikipedia "Woodstock's Air Rail", its twin; RCDB 1897): 48.6 ft
 * (14.8 m) high, 1,122 ft (342 m) long, 26 mph (42 km/h). The model has 14.5 m
 * from the ground to the rails at the crest, 328 m and 50 km/h without the
 * trims' and wheels' real losses.
 *
 * The ride in order, rails over the ground: station 2.8, right turn, lift 14.5,
 * a tight left turn down to 7.6 and a wide one from 10.7 round the mast, under
 * the lift at 4.4, right turn beside the station 8.4 dipping to 5.7, hill 8.2,
 * right turn 4.8, hill 6, low left turn from 2.6 up to 4.9, brakes, right turn
 * into the station.
 *
 * AERIALS: NC OneMap orthoimagery (latest), NC OneMap terms, free and
 * unrestricted use: colours, the supports from above, the station roof. OSM
 * (ODbL): order and direction of the track, the station's outline.
 *
 * SIGN (beyond STYLE.md "Famous signs", as the coaster rework asks): KIDDY HAWK on
 * its propeller plaque and tapering blue panel, traced from the entrance photo.
 * The low model keeps two yellow bars for the words. No lights: no open photo
 * shows the ride at night.
 *
 * Photos
 *   Wikimedia Commons "Kiddy Hawk 1.jpg", Jeremy Thompson, June 2023, CC BY 2.0,
 *     and "A View of Kiddy Hawk from Carolina Skytower.jpg", ZackyWacky, April
 *     2025, CC BY-SA 4.0: the whole ride from the north
 *   Flickr 53006091197 (sign and entrance), 53006091242 (the double helix from
 *     the plaza), 53006678521 (station and last turn), Jeremy Thompson, June
 *     2023, CC BY 2.0
 *   Wikimedia Commons "Carowinds 037 (3144267965).jpg" and "Carowinds 038
 *     (3144269883).jpg", Jeremy Thompson, 2008, CC BY 2.0: track and stair close to
 *
 * The close-up model moves (STYLE.md, "Animation"): the ride's one train, ten cars of two
 * seats side by side, hangs under the measured track and runs it empty. Lift, station and
 * brakes are paced by estimate. The wheels' losses are set so that it reaches the published
 * 26 mph, more than the energy check above takes. Frame 0 stands in the station. Its form is
 * from "Carowinds 037" and "038"; red seat shells and black restraints as in Flickr
 * 53006678521 (2023); the black hangers are read from the same dark photo.
 */
import { train, type CarParts } from './coaster-train'
import { cutout, measured, report, toPark } from './carowinds-fury-325'
import { add, clearOf, dot, mul, poly, slab, tube, unit, walls, type P2 } from './heidepark-krake'
import { strokes, type Pt } from './lettering'
import { Part, cross, sub, writeGlb, type V3 } from './mesh'
import { finish } from './palette'

/** The catalog's anchor in the lidar's frame, which lies 0.55 m south of OSM's. */
const ANCHOR = add([...toPark([-80.9406942, 35.1020866]), 0], [0, -0.55, 0])
/** The model's y = 0: the lowest foot, sunk 0.4 m. */
const DATUM = 195.4
const O: V3 = [ANCHOR[0], ANCHOR[1], DATUM]
const M = (x: number, y: number, z = DATUM): V3 => sub([x, y, z], O)

// The rails, every 3 m from the station's exit in the direction of travel: x, y, z (NAVD88), bank in degrees (see `measured`).
const ROWS = [
  187.17,-99.9,199.77,-0.3, 186.67,-97.06,199.78,-2.2, 188.28,-94.68,199.79,-1.5, 191.05,-93.67,199.86,-1.1, 193.98,-94.01,200.22,-1.1,
  196.9,-94.74,200.26,-0.7, 199.69,-95.35,201.02,-0.3, 202.34,-95.9,202.31,-0.7, 205.04,-96.38,203.52,-1.5, 207.69,-96.89,204.83,-1.5,
  210.33,-97.49,206.12,-1.4, 212.93,-98.24,207.41,-1.7, 215.64,-98.7,208.6,-1.7, 218.26,-99.32,209.9,-0, 220.9,-99.99,211.14,1.3,
  223.81,-100.55,211.47,1.9, 226.72,-101.14,211.17,3.1, 229.52,-101.71,210.26,4.8, 232.32,-101.74,209.28,8.8, 234.91,-100.97,208.05,17.3,
  236.77,-99,206.96,20.2, 237.2,-96.22,206.04,15.7, 236.3,-93.46,205.36,11.3, 234.15,-91.47,204.91,8.4, 231.27,-91.02,204.57,4.5,
  228.58,-92.19,204.61,4.8, 226.8,-94.54,204.75,5.6, 225.87,-97.17,205.02,5.1, 226.3,-99.77,205.45,5.4, 227.96,-102.01,205.99,5.9,
  230.43,-103.53,206.51,7.3, 233.25,-104.35,206.98,16.2, 236.18,-104.03,207.33,21.5, 238.7,-102.52,207.67,19.6, 240.44,-100.09,207.74,20.3,
  241.26,-97.23,207.73,19.1, 241.08,-94.25,207.59,15.2, 239.92,-91.53,207.31,12.7, 237.88,-89.4,206.86,12.7, 235.33,-87.95,206.32,12.2,
  232.48,-87.47,205.62,15.5, 229.6,-87.74,204.85,16.7, 226.82,-88.58,204.14,10.9, 224.26,-89.81,203.25,9.3, 221.86,-91.45,202.55,9.1,
  219.62,-93.35,201.94,5.2, 217.57,-95.5,201.51,-1.6, 215.54,-97.7,201.44,-7.7, 213.46,-99.85,201.59,-4.8, 211.46,-102.03,202.06,-1,
  209.43,-104.11,202.81,-2.6, 207.42,-106.12,203.76,-7.6, 205.34,-108.09,204.58,-11.6, 202.94,-109.83,205.07,-16.8, 200.19,-110.94,205.35,-22,
  197.24,-111.03,205.19,-23.7, 194.69,-109.69,204.73,-19.3, 193.27,-107.44,203.91,-17.7, 193.07,-104.6,203.21,-17, 194.45,-102.09,202.81,-12.5,
  196.86,-100.33,202.65,-12.1, 199.72,-99.52,202.87,-11.9, 202.66,-99.5,203.39,-5.1, 205.56,-99.95,204.01,-0.8, 208.44,-100.51,204.63,-1.4,
  211.34,-101.12,205.1,-2.7, 214.23,-101.85,205.23,-5, 217.07,-102.77,204.96,-6.9, 219.67,-104.1,204.33,-10.5, 221.8,-106,203.4,-15.3,
  223.03,-108.55,202.56,-14.4, 222.88,-111.48,202.04,-11.1, 221.34,-113.94,201.75,-8.7, 218.6,-115,201.95,-7.5, 215.71,-114.63,202.42,-11.7,
  213.45,-112.79,202.9,-11.8, 212.6,-109.96,203.01,-11.7, 213.06,-107.04,202.75,-11.1, 214.4,-104.4,202.35,-5.5, 215.99,-101.98,201.59,-1.7,
  217.93,-99.81,200.88,2.6, 219.81,-97.57,200.22,7, 221.47,-95.12,199.78,11.6, 222.58,-92.34,199.6,13.8, 222.93,-89.41,199.8,9,
  221.64,-86.8,200.3,5.2, 219.54,-84.8,200.94,5.1, 216.74,-84.19,201.53,5.6, 214,-85.14,201.86,9.8, 211.81,-87.13,201.93,12.5,
  210.15,-89.59,201.75,8.8, 209.06,-92.36,201.37,6.4, 208.08,-95.18,201.3,5.1, 207.28,-98.01,201.2,3.9, 206.85,-100.95,200.84,3.3,
  206.15,-103.87,200.8,6.6, 205.42,-106.77,200.66,6.6, 204.79,-109.7,200.52,4.8, 204.13,-112.62,200.39,4, 203.44,-115.54,200.32,-0.9,
  202.57,-118.41,200.32,-8.4, 200.62,-120.56,200.15,-7.1, 197.71,-121.15,200.02,-3.1, 195.12,-119.99,199.86,-1.1, 193.89,-117.35,199.84,-0,
  192.86,-114.58,199.83,-0, 191.8,-111.83,199.82,-0, 190.74,-109.08,199.81,-0, 189.68,-106.33,199.8,-0, 188.63,-103.57,199.79,-0,
]
const F = measured(ROWS, O, 3), N = F.length
/** Frame numbers, about metres from the station's exit. */
const LIFT: P2 = [13, 41], BRAKES = 311

// ----------------------------------------------------------- the track -----
const at = (i: number, l: number, u: number): V3 => { const f = F[((i % N) + N) % N]; return add(f.p, add(mul(f.left, l), mul(f.up, u))) }
function sections(deg: number, far: number) {
  const out = [0], c = Math.cos((deg * Math.PI) / 180)
  for (let i = 1; i < N; i++) { const a = F[out[out.length - 1]], b = F[i]; if (i - out[out.length - 1] >= far || dot(a.t, b.t) < c || dot(a.up, b.up) < c) out.push(i) }
  return [...out, 0]
}
/** Sweeps a closed ring of section points (left, up), clockwise seen along the track, with soft edges. */
function sweep(p: Part, keep: number[], ring: P2[], soft: boolean) {
  const c = mul(ring.reduce((s, q) => add(s, [...q, 0]), [0, 0, 0] as V3), 1 / ring.length)
  for (let k = 0; k + 1 < keep.length; k++) ring.forEach((a, e) => {
    const i = keep[k], j = keep[k + 1], b = ring[(e + 1) % ring.length], m: P2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
    const dir = (f: number, q: P2): V3 => unit(add(mul(F[f].left, q[0] - c[0]), mul(F[f].up, q[1] - c[1])))
    const flat = (f: number): V3 => { const g: P2 = [b[1] - a[1], a[0] - b[0]], s = g[0] * (m[0] - c[0]) + g[1] * (m[1] - c[1]) < 0 ? -1 : 1; return unit(add(mul(F[f].left, g[0] * s), mul(F[f].up, g[1] * s))) }
    const [na, nb, ma, mb] = soft ? [dir(i, a), dir(i, b), dir(j, a), dir(j, b)] : [flat(i), flat(i), flat(j), flat(j)]
    const A = at(i, ...a), B = at(i, ...b), C = at(j, ...b), D = at(j, ...a), flip = dot(cross(sub(B, A), sub(C, A)), add(na, nb)) < 0
    if (flip) { p.tri(A, C, B, undefined, undefined, undefined, [na, mb, nb]); p.tri(A, D, C, undefined, undefined, undefined, [na, ma, mb]) }
    else { p.tri(A, B, C, undefined, undefined, undefined, [na, nb, mb]); p.tri(A, C, D, undefined, undefined, undefined, [na, mb, ma]) }
  })
}
type Parts = Record<'blue' | 'tan' | 'grey' | 'white' | 'yellow' | 'dark', Part>
const SPINE = 0.12
function track(P: Parts, fine: boolean) {
  const p = P.blue, ring = (n: number, r: number, l: number, u: number): P2[] => Array.from({ length: n }, (_, k) => { const g = ((k + 0.5) / n) * 2 * Math.PI; return [l + r * Math.cos(g), u + r * Math.sin(g)] })
  if (!fine) sweep(p, sections(17, 14), [[0.58, 0.02], [0.2, 0.3], [-0.2, 0.3], [-0.58, 0.02]], false)
  else {
    const keep = sections(10, 8)
    sweep(p, keep, ring(5, 0.18, 0, SPINE), true)
    for (const s of [0.46, -0.46]) sweep(p, keep, ring(3, 0.075, s, -0.02), true)
    // A plate from the spine out to both rails.
    for (let i = 1; i < N; i++) if (i % 5 !== 0 && i % 5 !== 2) continue; else for (const s of [1, -1]) { const q = [at(i, s * 0.14, 0.22), at(i, s * 0.46, 0.02), at(i, s * 0.4, -0.06), at(i, s * 0.1, -0.1)]; poly(p, q, F[i].t, true) }
  }
  // The deep beam over the lift.
  const [a, b] = LIFT, w = 0.6
  for (let i = a; i < b; i += 14) { const j = Math.min(b, i + 14); for (const [q, r, n] of [[[w, 0.32], [-w, 0.32], 1], [[w, 0.32], [w, 0.08], 2], [[-w, 0.32], [-w, 0.08], 3]] as [P2, P2, number][]) poly(p, [at(i, ...q), at(i, ...r), at(j, ...r), at(j, ...q)], n === 1 ? F[i].up : mul(F[i].left, n === 2 ? 1 : -1)) }
  for (const [i, s] of [[a, -1], [b, 1]]) poly(p, [at(i, w, 0.32), at(i, -w, 0.32), at(i, -w, 0.08), at(i, w, 0.08)], mul(F[i].t, s))
}

// -------------------------------------------------------- the supports ----
const FREE = clearOf(F.map((f) => ({ ...f, up: mul(f.up, -1), left: mul(f.left, -1) })), { hw: 0.75, hi: 2.4, w: 1, depth: 0.3 })
const nearest = (q: V3) => F.reduce((m, f, i) => (Math.hypot(...sub(f.p, q)) < Math.hypot(...sub(F[m].p, q)) ? i : m), 0)
const low = (x: number, y: number, g: number) => M(x, y, Math.max(DATUM, g - 0.4))
function supports(P: Parts, fine: boolean) {
  const p = P.tan, hit: string[] = [], n = fine ? 7 : 4, k = fine ? 1 : 1.25
  const pipe = (name: string, a: V3, b: V3, r: number, cap: boolean | 'both' = false) => {
    tube(p, [a, b], [r * k, r * k], r < 0.16 ? (fine ? 5 : 3) : n, fine ? cap : false)
    if (!fine || FREE([a, b], r, nearest(b), 3)) return
    const e = Array.from({ length: 41 }, (_, j) => add(a, mul(sub(b, a), j / 40))).filter((c) => !FREE([c, add(c, [0, 0, 0.01])], r, nearest(b), 3)).map((c) => nearest(c))
    hit.push(`${name} (${e[0]} to ${e[e.length - 1]})`)
  }
  /** Blue hangers from a beam to every track right under it. */
  const hang = (a: V3, b: V3, only?: number[]) => {
    const d = sub(b, a), L = Math.hypot(d[0], d[1])
    const off = F.map((f) => Math.abs((f.p[0] - a[0]) * d[1] - (f.p[1] - a[1]) * d[0]) / L)
    F.forEach((f, i) => {
      const v = sub(f.p, a), s = (v[0] * d[0] + v[1] * d[1]) / L, o = off[i], z = a[2] + (d[2] * s) / L
      if (s < 0.1 || s > L - 0.02 || o > 0.55 || off[(i + 1) % N] < o || off[(i + N - 1) % N] <= o || z - f.p[2] < 0.15 || z - f.p[2] > 2.6 || (only && !only.some((e) => Math.abs(e - i) < 6))) return
      const c: V3 = [a[0] + (d[0] * s) / L, a[1] + (d[1] * s) / L, z]
      tube(P.blue, [c, [c[0], c[1], f.p[2] + SPINE]], [0.13 * k, 0.13 * k], fine ? 5 : 3)
    })
  }
  const G = 196.9
  /** A column with its foot. */
  const column = (name: string, x: number, y: number, z: number, r = 0.2, g = G) => {
    pipe(name, low(x, y, g), M(x, y, z), r, true)
    if (fine) { const c = M(x, y, g + 0.12), h = 0.38; walls(P.grey, [[c[0] - h, c[1] - h], [c[0] + h, c[1] - h], [c[0] + h, c[1] + h], [c[0] - h, c[1] + h]], Math.max(0, g - 0.4 - DATUM), c[2]); poly(P.grey, [[c[0] - h, c[1] - h, c[2]], [c[0] + h, c[1] - h, c[2]], [c[0] + h, c[1] + h, c[2]], [c[0] - h, c[1] + h, c[2]]], [0, 0, 1]) }
  }
  /** A beam over the track with a column under its first end. */
  const arm = (name: string, a: [number, number], b: [number, number], z: number, g = G) => { column(name, ...a, z - 0.15, 0.22, g); const d = unit(sub(M(...b, z), M(...a, z))), A = sub(M(...a, z), mul(d, 0.3)), B = add(M(...b, z), mul(d, 0.25)); pipe(name + ' beam', A, B, 0.22, 'both'); hang(A, B) }
  arm('exit', [185.7, -92.1], [187.75, -94.8], 200.8, 195.5)
  arm('lift 1', [194.4, -90.4], [193.45, -94.2], 201.2, 196.5)
  arm('lift 2', [200.4, -91.8], [199.4, -95.9], 201.95)
  arm('lift 3', [206.7, -92], [205.4, -97.2], 204.7)
  arm('entry 1', [199.6, -115.2], [203.6, -116.15], 201.35, 197.1)
  arm('entry 2', [198.4, -117.5], [199, -121.2], 201.3, 197.1)

  // The two portals over the lift, each with a column at one end and a raking leg at the other.
  const portal = (name: string, col: P2, top: P2, foot: P2, z: number, knee?: V3) => { column(name, ...col, z, 0.22); const a = M(...col, z), b = M(...top, z), d = unit(sub(b, a)); pipe(name + ' beam', sub(a, mul(d, 0.35)), add(b, mul(d, 0.35)), 0.24, 'both'); const j = knee ? M(...knee) : b; if (knee) pipe(name + ' leg', j, b, 0.18); pipe(name + ' leg', low(...foot, G), j, 0.18, !!knee); hang(a, b, [27, 38]) }
  portal('portal 1', [208.4, -102.4], [214.7, -95.6], [217, -93.1], 208.1)
  portal('portal 2', [222.2, -98.1], [219.2, -101.3], [215.1, -105.4], 212.1, [216.3, -104.4, 207.4])
  // The beam between them, over the returning track.
  pipe('tie', M(204.2, -101.7, 202), M(208.4, -102.4, 203.4), 0.18, 'both'); pipe('tie', M(208.4, -102.4, 203.6), M(215.9, -104.8, 203.6), 0.2, true); hang(M(204.2, -101.7, 202), M(208.4, -102.4, 203.3)); hang(M(208.4, -102.4, 203.6), M(215.7, -104.7, 203.6))
  // The double frame where the climbing turn crosses the brake run.
  for (const [x, y, fx, fy] of [[202.9, -107.2, 202.1, -110.3], [208.9, -108.6, 208.3, -111.4]]) { column('frame', x, y, 205.6, 0.2, 197.2); pipe('frame leg', low(fx, fy, 197.2), M(x, y, 204.2), 0.13) }
  for (const z of [205.4, 201.6]) { const a = M(202.7, -107.15, z), b = M(209.1, -108.65, z); pipe('frame beam', a, b, 0.2, 'both'); hang(a, b) }
  // The beam under the lift's foot of the big turn.
  column('swing', 218.8, -91, 203.6, 0.18); pipe('swing beam', M(218.6, -90.75, 203.6), M(222, -94.4, 203.6), 0.18, 'both'); pipe('swing leg', low(224.1, -96.7, 197), M(221.6, -94, 203.5), 0.14); hang(M(218.8, -91, 203.6), M(222, -94.4, 203.6))

  /** A turn carried on columns just inside it, each braced from one foot in the middle. */
  const fan = (name: string, hx: number, hy: number, g: number, spots: number[]) => {
    const h = low(hx, hy, g)
    for (const i of spots) {
      const f = F[i], d = unit([h[0] - f.p[0], h[1] - f.p[1], 0]), z = f.p[2] + 0.75, c = add(f.p, mul(d, 1.3))
      column(`${name} ${i}`, c[0] + O[0], c[1] + O[1], z + DATUM - 0.1, 0.16, g)
      const A: V3 = add([f.p[0], f.p[1], z], mul(d, 1.75)), B: V3 = add([f.p[0], f.p[1], z], mul(d, -0.3))
      pipe(`${name} arm ${i}`, A, B, 0.18, 'both'); hang(A, B)
      pipe(`${name} brace ${i}`, h, add([f.p[0], f.p[1], z - 0.1], mul(d, 1.4)), 0.12)
    }
  }
  fan('north turn', 217.1, -90.5, 197.1, [254, 259, 265, 270])
  fan('station turn', 198.9, -105.2, 197.4, [163, 170, 176, 181, 189])
  fan('south turn', 218.3, -110, 197.1, [208, 214, 219, 224, 230])

  // The mast of the double helix, its struts and its stays.
  const m = (z: number) => M(232.75, -96.5, z)
  tube(p, [m(196.6), m(197.6), m(203), m(215.3)], fine ? [0.62, 0.45, 0.42, 0.4] : [0.6, 0.5, 0.48, 0.46], fine ? 10 : 6)
  tube(p, [m(214.7), m(215.6)], [0.62, 0.62], fine ? 10 : 6, true)
  if (fine) for (const z of [203.6, 207.6]) tube(p, [m(z - 0.35), m(z + 0.35)], [0.56, 0.56], 10, true)
  // End of each strut, its height there and at the mast, and the ground if a column stands under the end.
  const ARMS: [string, number, number, number, number, number?][] = [
    ['N', 232.3, -87.3, 206.75, 204.2], ['NE', 240, -87.8, 209.3, 203.7, 196.9], ['E', 241.6, -95.7, 208.95, 205.1], ['SE', 241.8, -104.3, 209.05, 207.5, 197.1],
    ['W', 225.8, -96.7, 205.8, 204], ['NW', 226.75, -90, 206.1, 204.1, 196.9],
  ]
  for (const [name, x, y, z, zm, g] of ARMS) {
    const e = M(x, y, z), d = unit(sub(m(zm), e)), a = sub(e, mul(d, name === 'NW' ? 1.2 : 0.25))
    pipe(`strut ${name}`, a, sub(m(zm), mul(d, 0.3)), 0.2, true); hang(a, m(zm)); pipe(`stay ${name}`, add(e, [0, 0, 0.1]), m(214.6), 0.12)
    if (g) column(`strut ${name}`, x, y, z - 0.1, 0.21, g)
  }
  // The southern arm rises from its column straight to the masthead, over the head of the lift.
  const so = M(233.35, -107.3, 206.6)
  column('south arm', 233.35, -107.3, 206.6, 0.2, 197.1); pipe('south arm', so, m(214.4), 0.18); hang(so, m(214.4))
  // The south-west one reaches over the platform at the head of the lift on a column and a raking leg.
  const sw = M(225.2, -104.3, 212.1), top = M(230.2, -99, 212.1)
  pipe('head beam', sw, top, 0.24, 'both'); hang(sw, top, [45, 47, 49]); pipe('head stay', top, m(214.6), 0.13)
  column('head', 225.6, -103.9, 212, 0.21, 197); pipe('head leg', low(230.6, -108.4, 197.1), M(225.6, -103.9, 209.8), 0.15)
  if (hit.length) console.log('in the way:', hit.join(', '))
}

// --------------------------------------------- the stair beside the lift ----
/** Its floor under the rails: frame, height. */
const FLOOR: P2[] = [[16.9, 197.45], [42, 208.75], [45, 207.25], [49.5, 207.2], [54.5, 206]]
function stair(P: Parts, fine: boolean) {
  const g = (i: number, z: number, l: number, h: number): V3 => { const a = Math.floor(i), f = F[a], n = F[a + 1], c = add(mul(f.p, 1 - (i - a)), mul(n.p, i - a)), s = unit([f.left[0], f.left[1], 0]); return [c[0] + s[0] * l, c[1] + s[1] * l, z - DATUM + h] }
  for (let k = 0; k + 1 < FLOOR.length; k++) {
    const [[a, y], [b, z]] = [FLOOR[k], FLOOR[k + 1]], w = 1.55, d = 0.3, e = k ? d : 0.95 // the foot runs on into the ground
    poly(P.grey, [g(a, y, w, 0), g(a, y, -w, 0), g(b, z, -w, 0), g(b, z, w, 0)], [0, 0, 1]); poly(P.grey, [g(a, y, w, -e), g(a, y, -w, -e), g(b, z, -w, -d), g(b, z, w, -d)], [0, 0, -1])
    for (const s of [w, -w]) {
      const out = mul(F[Math.floor(a)].left, s)
      poly(P.tan, [g(a, y, s, 0.05), g(b, z, s, 0.05), g(b, z, s, -d), g(a, y, s, -e)], out, true)
      if (!fine) continue
      const n = Math.max(1, Math.round((b - a) / 2.4))
      for (const h of [0.55, 1.05]) tube(P.tan, [g(a, y, s, h), g(b, z, s, h)], [0.05, 0.05], 3)
      for (let j = 0; j <= n; j++) { const i = a + ((b - a) * j) / n, q = y + ((z - y) * j) / n; tube(P.tan, [g(i, q, s, 0), g(i, q, s, 1.05)], [0.05, 0.05], 3) }
    }
    // Treads, as lines across the flight.
    if (fine && k === 0) for (let i = a + 0.5; i < b; i += 1) { const q = y + ((z - y) * (i - a)) / (b - a); poly(P.tan, [g(i - 0.09, q - 0.04, 0.95, 0.06), g(i - 0.09, q - 0.04, -0.95, 0.06), g(i + 0.09, q + 0.04, -0.95, 0.06), g(i + 0.09, q + 0.04, 0.95, 0.06)], [0, 0, 1]) }
  }
  for (const s of [1.55, -1.55]) if (!fine) for (const [a, b] of [[0, 1], [2, 4]]) poly(P.tan, [g(FLOOR[a][0], FLOOR[a][1], s, 1), g(FLOOR[b][0], FLOOR[b][1], s, 1), g(FLOOR[b][0], FLOOR[b][1], s, 0.7), g(FLOOR[a][0], FLOOR[a][1], s, 0.7)], mul(F[30].left, s), true)
  // The slab at its foot.
  const foot = [[15.6, 1.9], [15.6, -1.9], [18.2, -1.9], [18.2, 1.9]].map(([i, l]) => g(i, 197.45, l, 0))
  poly(P.grey, foot, [0, 0, 1]); walls(P.grey, foot.map((q) => [q[0], q[1]] as P2), 196.1 - DATUM, foot[0][2])
  // Its trestles, spread like the photo's, wherever the track leaves room.
  for (const i of [21, 27, 33, 39, 46, 52.5]) {
    const k = FLOOR.findIndex((q) => q[0] > i), [[a, y], [b, z]] = [FLOOR[k - 1], FLOOR[k]], h = y + ((z - y) * (i - a)) / (b - a)
    for (const s of [1, -1]) {
      const spot = [0, 0.6, -0.6, 1.2, -1.2, 1.8, -1.8].flatMap((o) => [0.4, 0, 1].map((e) => [g(i + o, h, s * 1.4, -0.3 - Math.abs(o) * 0.45), g(i + o, 196.9, s * (1.4 + e), -0.4)])).find(([t, f]) => FREE([f, t], 0.12, -99, 0))
      if (spot) tube(P.tan, [spot[1], spot[0]], [fine ? 0.12 : 0.17, fine ? 0.12 : 0.17], fine ? 5 : 3)
    }
  }
}

// ---------------------------------------------------------- the station ----
const HALL: P2[] = [[178.9, -105.3], [180.3, -109], [184, -107.6], [188.6, -120.2], [195.3, -117.7], [188.5, -99.4], [181.9, -101.8], [182.7, -103.9]]
function station(P: Parts, fine: boolean) {
  const ring = HALL.map(([x, y]) => M(x, y).slice(0, 2) as P2), top = 201.6 - DATUM, eave = 200.45 - DATUM
  for (const [a, b] of [[[0, 1, 2, 7], 0], [[2, 3, 4, 5, 6, 7], 0]] as [number[], number][]) {
    const r = a.map((i) => ring[i])
    poly(P.white, r.map(([x, y]): V3 => [x, y, top]), [0, 0, 1]); poly(P.white, r.map(([x, y]): V3 => [x, y, eave + b]), [0, 0, -1])
  }
  walls(P.blue, ring, eave, top)
  // The hut behind, and the back wall; the front stands open on blue posts.
  walls(P.tan, [ring[0], ring[1], ring[2], ring[7]], 0, eave)
  const E: V3 = unit(sub([...ring[4], 0], [...ring[3], 0])), S: V3 = unit(sub([...ring[3], 0], [...ring[2], 0])), c = (u: number, v: number, z: number): V3 => add([...ring[3], z] as V3, add(mul(E, u), mul(S, -v)))
  poly(P.tan, [c(0.3, 0.3, 0), c(0.3, 13, 0), c(0.3, 13, eave), c(0.3, 0.3, eave)], mul(E, -1), true)
  const posts: [number, number][] = []
  for (let k = 0; k <= (fine ? 5 : 2); k++) posts.push([6.8, 0.35 + (18.7 * k) / (fine ? 5 : 2)])
  for (const [u, v] of [...posts, [0.35, 19] as P2]) { const q = c(u, v, 0), w = fine ? 0.14 : 0.2; walls(P.blue, [[q[0] - w, q[1] - w], [q[0] + w, q[1] - w], [q[0] + w, q[1] + w], [q[0] - w, q[1] + w]], 0, eave) }
  // The floor.
  const z = 197.5 - DATUM, fl = [c(0.3, 0.3, 0), c(6.9, 0.3, 0), c(6.9, 19.2, 0), c(0.3, 19.2, 0)].map((q) => q.slice(0, 2) as P2)
  poly(P.grey, fl.map(([x, y]): V3 => [x, y, z]), [0, 0, 1]); walls(P.grey, fl, 0, z)
}

// ------------------------------------------------------------- the sign ----
// Traced in pixels from the 2023 photo of the entrance (see the header).
type Quad = [number, number][]
const LETTERS: Quad[] = [
  [[139, 275], [152, 271], [154, 285], [159, 285], [170, 266], [179, 262], [181, 265], [166, 286], [177, 300], [175, 305], [168, 306], [159, 293], [155, 294], [154, 312], [142, 315], [143, 281], [138, 281]], // K
  [[182, 262], [198, 257], [199, 262], [195, 265], [195, 289], [199, 289], [199, 295], [183, 300], [182, 295], [186, 292], [186, 268], [182, 269]], // I
  [[201, 256], [226, 250], [236, 255], [238, 266], [234, 281], [222, 289], [205, 293], [206, 265], [202, 264]], // D
  [[235, 247], [258, 240], [268, 244], [271, 254], [266, 269], [256, 277], [240, 280], [241, 256], [236, 256]], // D
  [[270, 237], [278, 233], [285, 247], [290, 231], [297, 227], [300, 230], [289, 251], [288, 266], [279, 267], [280, 253], [271, 241]], // Y
  [[176, 327], [187, 322], [188, 335], [202, 331], [202, 319], [212, 313], [214, 317], [211, 322], [211, 350], [202, 354], [202, 340], [188, 344], [187, 358], [180, 361], [180, 333], [177, 332]], // H
  [[227, 309], [235, 306], [248, 333], [247, 339], [240, 341], [235, 334], [226, 336], [221, 347], [213, 349]], // A
  [[241, 303], [249, 300], [257, 320], [264, 295], [272, 292], [279, 318], [286, 287], [294, 282], [300, 279], [289, 325], [278, 329], [268, 306], [260, 333], [252, 336], [246, 310]], // W
  [[298, 281], [306, 278], [308, 291], [313, 290], [324, 273], [333, 269], [331, 274], [320, 293], [329, 304], [332, 306], [330, 311], [323, 313], [313, 297], [308, 298], [307, 319], [299, 322]], // K
]
const HOLES: Quad[] = [[[215, 262], [225, 261], [228, 267], [225, 277], [215, 281]], [[250, 250], [257, 247], [261, 253], [258, 264], [250, 267]], [[231, 320], [234, 327], [228, 329]]]
const PLAQUE: Quad = [[134, 276], [140, 269], [154, 267], [162, 271], [172, 260], [200, 251], [234, 246], [262, 236], [269, 231], [280, 229], [295, 224], [306, 223], [318, 228], [329, 239], [335, 251], [335, 268], [331, 282], [328, 295], [339, 304], [336, 314], [322, 319], [302, 327], [280, 334], [250, 343], [212, 355], [192, 362], [178, 366], [160, 353], [145, 342], [138, 330], [140, 318], [138, 300], [138, 285]]
const PANEL: Quad = [[150, 224], [172, 209], [200, 198], [230, 194], [260, 193], [292, 196], [297, 345], [304, 490], [215, 490], [180, 330]]
const CLOUDS: Quad = [[188, 372], [205, 368], [222, 370], [238, 380], [248, 372], [272, 366], [280, 350], [297, 341], [304, 489], [215, 489]]
function sign(P: Parts, fine: boolean) {
  // It stands in the bed by the entrance and faces the plaza to the east.
  const C = M(228.92, -114.02), k = 88, zt = 200.72 - DATUM, put = (u: number, v: number, w: number): V3 => [C[0] + w, C[1] + u, v]
  const px = (q: Quad): Pt[] => q.map(([x, y]) => [(x - 238) / k, zt - (y - 193) / k])
  const face = (p: Part, q: Quad, w: number, w0?: number) => cutout(p, px(q), put, w, w0)
  face(P.blue, PANEL, 0.09, -0.09)
  tube(P.blue, [[C[0], C[1], 0], [C[0], C[1], zt - 3.2]], [0.14, 0.14], fine ? 6 : 4)
  if (!fine) { face(P.dark, [[134, 276], [172, 260], [306, 223], [335, 251], [337, 308], [178, 366], [138, 330]], 0.2); for (const q of [[[140, 292], [297, 247]], [[178, 341], [330, 294]]] as Quad[]) strokes(P.yellow, [px(q)], { width: 0.28, depth: 0.02, place: (u, v, w) => put(u, v, 0.22 + w), flat: true }); return }
  face(P.white, CLOUDS, 0.1)
  face(P.dark, PLAQUE, 0.24, 0.09)
  // The propeller between the words, its hub.
  face(P.tan, [[142, 322], [225, 294], [238, 288], [260, 283], [326, 246], [332, 252], [332, 262], [262, 288], [250, 294], [236, 300], [222, 300], [150, 339], [143, 334]], 0.26)
  for (const q of LETTERS) face(P.yellow, q, 0.3)
  for (const q of HOLES) face(P.dark, q, 0.305)
}

// --------------------------------------------------------------- build -----
const MATS = {
  blue: finish('kiddy-blue', 0x3f9ad6), tan: finish('kiddy-tan', 0xdccfb0), grey: finish('kiddy-grey', 0xa9aaa6),
  white: finish('kiddy-white', 0xe8e4da), yellow: finish('kiddy-yellow', 0xe0b64a), dark: finish('kiddy-navy', 0x2f4468),
}
type Key = keyof typeof MATS
const SEAT = finish('kiddy-red', 0xc2402c), BLACK = finish('kiddy-black', 0x2a2b2e)
/** Metres from one car to the next. */
const PITCH = 1.5
/** One car, hanging: wheels round both rails, a plate under them, two seats side by side. x forward, y left, z up to the rails. */
function car(): CarParts {
  const red = new Part(), black = new Part()
  for (const s of [1, -1]) {
    slab(black, [0, s * 0.62, -0.02], [0.24, 0, 0], [0, 0.07, 0], [0, 0, 0.2])
    // The hanger, the restraint over the shoulders and the seat.
    slab(black, [-0.16, s * 0.34, -0.55], [0.06, 0, 0], [0, 0.08, 0], [0, 0, 0.3], 'dD')
    slab(red, [-0.2, s * 0.34, -1.2], [0.08, 0, 0], [0, 0.24, 0], [0.05, 0, 0.42])
    slab(red, [0.1, s * 0.34, -1.62], [0.27, 0, 0.03], [0, 0.24, 0], [0, 0, 0.09])
    for (const e of [0.16, -0.16]) tube(black, [[-0.1, s * 0.34 + e, -0.78], [0.12, s * 0.34 + e, -0.72], [0.24, s * 0.34 + e, -1.0], [0.18, s * 0.34 + e * 0.6, -1.4]], [0.05, 0.05, 0.05, 0.05], 3)
  }
  slab(black, [0, 0, -0.24], [0.42, 0, 0], [0, 0.6, 0], [0, 0, 0.05])
  slab(black, [0.75, 0, -0.24], [0.34, 0, 0], [0, 0.07, 0], [0, 0, 0.04], 'aA')
  return [{ part: red, material: SEAT }, { part: black, material: BLACK }]
}
if (import.meta.main) {
  report(F, 43, BRAKES - 30, [0.012, 0.0004])
  const top = F.reduce((a, b) => (b.p[2] > a.p[2] ? b : a))
  console.log(`rails ${(top.p[2] + DATUM).toFixed(1)} NAVD88 at the crest, ${(top.p[2] + DATUM - 197).toFixed(1)} m over the ground`)
  for (const fine of [false, true]) {
    const keys = Object.keys(MATS) as Key[], P = Object.fromEntries(keys.map((k) => [k, new Part()])) as Parts
    track(P, fine); supports(P, fine); stair(P, fine); station(P, fine); sign(P, fine)
    for (const k of keys) for (let i = 1; i < P[k].pos.length; i += 3) P[k].pos[i] = Math.max(0, P[k].pos[i])
    const parts = keys.filter((k) => P[k].triangles).map((k) => ({ part: P[k], material: MATS[k] }))
    const one = car(), run = fine ? train(F, Array.from({ length: 10 }, () => one), { start: 316, lift: F[LIFT[0]].s, crest: 46, brake: 300, creep: 2, chain: 2, losses: [0.03, 0], dwell: 10 }, { pitch: PITCH, base: 0.8, off: 0.05, twist: 1.5 }) : undefined
    if (run) console.log(run.report)
    const glb = writeGlb('Kiddy Hawk', parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 0, elevation: 0, height: 14.8, trackLength: 329 }, run)
    console.log(`${fine ? 'detail' : 'low'}: ${parts.reduce((s, { part }) => s + part.triangles, 0)} triangles, ${glb.length} bytes; ${parts.map(({ part, material }) => `${material.name} ${part.triangles}`).join(', ')}`)
    await Bun.write(new URL(`../models/carowinds-kiddy-hawk${fine ? '.detail' : ''}.glb`, import.meta.url).pathname, glb)
  }
}
