/**
 * Scream, Heide Park (Soltau): procedural, CC0-1.0.
 * bun generators/heidepark-scream.ts
 * writes models/heidepark-scream.glb and models/heidepark-scream.detail.glb
 *
 * Map frame: x east, y north, z up, metres; bearing 0. The origin is the
 * tower's axis. An Intamin Gyro Drop (2003) on a themed, ring-shaped station.
 *
 * GROUND. The station stands on a plateau whose west edge drops about 3.3 m
 * (LGLN DGM1 2017: 88.9 m on the plateau, 85.6 m at its foot). y = 0 is the
 * lowest map terrain under the footprint, the plateau is G above it, and
 * the walls and legs run down to y = 0. Heights below are above the plateau.
 *
 * Sources
 * - OpenStreetMap (ODbL), relation/16382342: the ring building (outer
 *   way/129220881, inner way/1211000507), height=103; way/1211000508, the
 *   roofed stair running south from it. Plan and radii are measured from these.
 * - LGLN Niedersachsen, CC BY 4.0, https://ni-lgln-opengeodata.hub.arcgis.com
 *   "LGLN (2017)": DOM1 minus DGM1, 1 m, flown 2017-03-22. "LGLN (2026)":
 *   aerial DOP20 of 2026-05-02 (and the one of 2024-09-06): the current
 *   roofs, their colours, and the plan of the towers and gates.
 * - Photos (Wikimedia Commons), all evidence:
 *   - Sami The Jaguar, "Heide Park Resort , Soltau. - panoramio (6)" and
 *     "(7)", 2011, CC BY 3.0, from the south-east: the whole tower, the
 *     gear tower, the trident gates and the ring gallery.
 *     https://commons.wikimedia.org/wiki/File:Heide_Park_Resort_,_Soltau._-_panoramio_(6).jpg
 *     https://commons.wikimedia.org/wiki/File:Heide_Park_Resort_,_Soltau._-_panoramio_(7).jpg
 *   - Stefan Scheer, "HeideParkScream", 2003, CC BY-SA 3.0: the gondola, the
 *     banner roof with its arrows, and the gallery.
 *     https://commons.wikimedia.org/wiki/File:HeideParkScream.jpg
 *   - YanCoasterman, "FFTScream" (CC BY-SA 3.0 de), "Scream 2010" and
 *     "ScreamHP" (CC BY-SA 3.0), 2010 to 2013: the head, its emblems and
 *     aerials, the shaft's rails, the gondola from below.
 *     https://commons.wikimedia.org/wiki/File:FFTScream.JPG
 *     https://commons.wikimedia.org/wiki/File:Scream_2010.JPG
 *     https://commons.wikimedia.org/wiki/File:ScreamHP.JPG
 *   - Martin Lewison, "Scream at Heide Park", 2010, CC BY-SA 2.0: the seats.
 *     https://commons.wikimedia.org/wiki/File:Scream_at_Heide_Park.jpg
 *   - frankenwagen, "Heidepark, Soltau - panoramio", 2006, CC BY 3.0, and
 *     Sven Hunzinger (joydealer), "Big Loop und Scream im Hintergrund,
 *     Heide-Park", 2004, public domain: the whole tower from afar, for the
 *     proportions of mast, head and shaft.
 *     https://commons.wikimedia.org/wiki/File:Heidepark,_Soltau_-_panoramio.jpg
 *     https://commons.wikimedia.org/wiki/File:Big_Loop_und_Scream_im_Hintergrund,_Heide-Park.jpg
 *
 * Measured (LGLN 2017): mast tip at least 99 m, head roof about 82.5 m; ring
 * roof 6 to 6.5 m at the eaves and 8.3 m at the crest; inner deck 3.5 m; gear
 * tower 15 m; trident gates 14 to 15 m; stair roof falling from 7 to 4.4 m.
 * OSM's 103 m agrees with the 99 m counted from the foot of the plateau
 * (102.4 m here); the far photos put the tip at 97 to 101 m. Kept at 99 m.
 *
 * Estimated from photos (about 10%): shaft 3 m across, head 6.9 m across and
 * 5.5 m tall, gondola 10 m across, the stone paint up to 24 m, the wheels,
 * gears and spearheads. The seat count in the detail model (40) is counted
 * round the ring in "ScreamHP" and is approximate.
 *
 * Invented: which bays of the gallery have a solid wall behind them, and the
 * exact pattern of the painted stones.
 *
 * The gondola is its own node ("gondola"), pivot on the axis at the
 * gondola's underside,
 * 55 m up in its fall. The lift carriage
 * it was let go from is a second node ("lift-carriage") and waits under the
 * head, as in "panoramio (7)" and "FFTScream". When the gondola climbs, the
 * two are together and the shaft under the head is bare ("ScreamHP").
 *
 * The close-up model moves (see "Animation" in STYLE.md), one ride in 84 s. The
 * loop begins and ends in that same pose, in mid-fall, so nothing stops there:
 * the gondola falls on, is braked and stands in the station; the carriage comes
 * down to it, takes hold, and lifts it to the head while the ring of seats
 * (a child node, "seats") turns once round; after 3 s at the top it is let go.
 * Published (Mathias Arp, http://www.mathias-arp.de/scream-01-inhalt.html):
 * 66 m of travel, 38 m of them in free fall and 28 m braked in about 5.5 s,
 * 98 km/h, one turn on the way up, 3 s at the top, 82 s a ride. The travel drawn
 * is 65.5 m, from the deck to the carriage's hooks. Estimated: which way the
 * seats turn (counter-clockwise from above), the climb's 52 s, the carriage's
 * pace on its way down, and the shortened stand in the station.
 *
 * Left out: the lift cables; the open queue ramp curling round the north
 * (a path on the map, no photo); the shop at the stair's foot
 * (way/129220885), a separate building with no photo.
 *
 * Night: no night photo found, so nothing is lit.
 *
 * Doubts: the close photos are from 2003 to 2013; only the aerials show the
 * present state (roofs, gates and gear tower unchanged). The north and west
 * sides are known from the aerials alone; the north gate is taken to match
 * the south one, whose plan and height it repeats.
 */
import { Part, cross, sub, writeGlb, type AnimationSpec, type NodeSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { about, keyTimes, smooth } from './ride-motion'

const TAU = Math.PI * 2
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k]
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const unit = (a: V3): V3 => mul(a, 1 / (Math.hypot(...a) || 1))
const mix = (a: V3, b: V3, t: number): V3 => add(mul(a, 1 - t), mul(b, t))
/** Radius, angle counter-clockwise from east, height. */
const P = (r: number, a: number, z: number): V3 => [r * Math.cos(a), r * Math.sin(a), z]
/** Compass bearing in degrees to an angle here. */
const az = (deg: number) => ((90 - deg) * Math.PI) / 180

/** A flat convex polygon turned to face `out`. */
function poly(p: Part, pts: V3[], out: V3) {
  const n = cross(sub(pts[1], pts[0]), sub(pts[2], pts[0]))
  p.cap(pts, dot(n, out) >= 0)
}
/** A convex solid between two matching polygons; `skip` drops the end caps. */
function prism(p: Part, a: V3[], b: V3[], skip = '') {
  const all = [...a, ...b], c = mul(all.reduce(add, [0, 0, 0] as V3), 1 / all.length)
  const f = (pts: V3[]) => poly(p, pts, sub(mul(pts.reduce(add, [0, 0, 0] as V3), 1 / pts.length), c))
  if (!skip.includes('a')) f(a)
  if (!skip.includes('b')) f(b)
  a.forEach((_, i) => { const j = (i + 1) % a.length; f([a[i], a[j], b[j], b[i]]) })
}
/** A square bar from a to b, `w` and `h` its half-widths. */
function bar(p: Part, a: V3, b: V3, w: number, h = w, skip = '') {
  const d = unit(sub(b, a))
  const s = unit(Math.abs(d[2]) > 0.95 ? [-Math.sin(ROLL), Math.cos(ROLL), 0] : cross(d, [0, 0, 1])), u = cross(s, d)
  const ring = (c: V3) => [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([i, j]) => add(c, add(mul(s, i * w), mul(u, j * h))))
  prism(p, ring(a), ring(b), skip)
}
let ROLL = 0
/** Surface of revolution; the left of the profile is the outside. `flat` facets it. */
function lathe(prof: [number, number][], pick: (b: number, s: number) => Part | null, k: number, flat = false, a0 = 0) {
  for (let b = 0; b < prof.length - 1; b++) {
    const [r0, z0] = prof[b], [r1, z1] = prof[b + 1], l = Math.hypot(r1 - r0, z1 - z0)
    const nr = (z1 - z0) / l, nz = -(r1 - r0) / l
    for (let s = 0; s < k; s++) {
      const part = pick(b, s)
      if (!part) continue
      const a = a0 + (s / k) * TAU, c = a0 + ((s + 1) / k) * TAU, m = (a + c) / 2
      const N = (x: number): V3 => flat ? [nr * Math.cos(m), nr * Math.sin(m), nz] : [nr * Math.cos(x), nr * Math.sin(x), nz]
      const q = [P(r0, a, z0), P(r0, c, z0), P(r1, c, z1), P(r1, a, z1)]
      if (r0 > 0) part.tri(q[0], q[1], q[2], undefined, undefined, undefined, [N(a), N(c), N(c)])
      if (r1 > 0) part.tri(q[0], q[2], q[3], undefined, undefined, undefined, [N(a), N(c), N(a)])
    }
  }
}

/** A flat ring from d0 to d1 along `n`, in the plane of `x` and `y`; no back face unless asked. */
function annulus(p: Part, c: V3, x: V3, y: V3, n: V3, r0: number, r1: number, d0: number, d1: number, k: number, back = false) {
  const at = (r: number, i: number, d: number): V3 => add(add(c, mul(n, d)), add(mul(x, r * Math.cos((i / k) * TAU)), mul(y, r * Math.sin((i / k) * TAU))))
  for (let i = 0; i < k; i++) {
    const o = sub(at(1, i + 0.5, 0), c), j = i + 1
    poly(p, [at(r0, i, d1), at(r1, i, d1), at(r1, j, d1), at(r0, j, d1)], n)
    if (back) poly(p, [at(r0, i, d0), at(r1, i, d0), at(r1, j, d0), at(r0, j, d0)], mul(n, -1))
    poly(p, [at(r1, i, d0), at(r1, j, d0), at(r1, j, d1), at(r1, i, d1)], o)
    poly(p, [at(r0, i, d0), at(r0, j, d0), at(r0, j, d1), at(r0, i, d1)], mul(o, -1))
  }
}

const M = {
  concrete: finish('concrete-cream', 0xd8d0b4),  // shaft, rails, banners
  rock: finish('painted-stone', 0x8a867b),       // the stone-painted foot, retaining wall, the head's emblems
  steel: finish('dark-steel', 0x55524f),         // gondola, spearheads, rails
  red: finish('scream-red', 0xa35945),           // tiles, gear tower, seats, mast
  timber: finish('oak-brown', 0x75543f),         // gallery, gates, head cladding
  brass: finish('gear-brass', 0xb08f55),         // gears
}
type K = keyof typeof M
const newSet = () => Object.fromEntries(Object.keys(M).map((k) => [k, new Part()])) as Record<K, Part>

/** Height of the plateau above y = 0. */
const G = 3.4
const FACE = az(138)              // the direction one emblem face looks (photo 7)
const RAILS = [az(48), az(228)]
const SHAFT = 1.5, HEAD0 = 77, HEAD1 = 82.5, TIP = 99
const RING = 16, A0 = az(138) - TAU / 32 // a roof bay faces the photo

/** Heights of the seats' base over the plateau: in the station, as drawn, and hung on the carriage under the head. */
const LOW = 3.95, DRAWN = 55, HIGH = 69.45
const CARRIAGE = 71.4

/** The ride of the close-up model: heights of the gondola and the carriage and the turn of the seats, from the drawn pose round to it again. */
function ride() {
  const g = 9.81, FREE = 38, DT = 0.005
  // The fall from the head: free for 38 m, then the magnets, whose drag grows with speed, down to a crawl.
  const fall = [HIGH]
  for (let v = 0, h = HIGH; h > LOW + 1e-4;) {
    const into = HIGH - FREE - h, k = 1.38 * smooth(into / 3)
    v = Math.max(0.02, Math.min(v + (g - (into > 0 ? k * v + (g - k * CRAWL) * smooth(into / 3) : 0)) * DT, h - LOW < 0.7 ? Math.sqrt(2 * 1.5 * (h - LOW)) + 0.02 : Infinity))
    h = Math.max(LOW, h - v * DT); fall.push(h)
  }
  const i0 = fall.findIndex((h) => h <= DRAWN), t0 = (i0 - (DRAWN - fall[i0]) / (fall[i0 - 1] - fall[i0])) * DT, down = (fall.length - 1) * DT
  const falling = (t: number) => { const x = Math.min(fall.length - 1.001, Math.max(0, t / DT)), i = Math.floor(x); return fall[i] + (fall[i + 1] - fall[i]) * (x - i) }
  // Times from the drawn pose. Travel at an even pace with 4 s to gather and to lose it.
  const travel = (t: number, T: number, ramp = 4) => { const x = Math.min(T, Math.max(0, t)), way = (y: number) => (y < ramp ? (y * y) / (2 * ramp) : y - ramp / 2); return (x <= T - ramp ? way(x) : T - ramp - way(T - x)) / (T - ramp) }
  const fetch = 3, fetched = 21, off = 27, up = 79, go = up + 3, loop = go + t0, reach = HIGH - LOW
  const gondola = (t: number) => (t >= go ? falling(t - go) : t < off ? falling(t + t0) : LOW + reach * travel(t - off, up - off))
  const carriage = (t: number) => CARRIAGE - reach * (t < off ? travel(t - fetch, fetched - fetch) : 1 - travel(t - off, up - off))
  const seats = (t: number) => TAU * travel(t - off, up - off)
  const times = keyTimes(loop, 0.05, 0.03, [seats], [gondola, carriage])
  let top = 0
  for (let i = 1; i < fall.length; i++) top = Math.max(top, (fall[i - 1] - fall[i]) / DT)
  return { times, gondola, carriage, seats, report: `loop ${loop.toFixed(1)} s, ${times.length} keys; ${(top * 3.6).toFixed(0)} km/h at most, down in ${down.toFixed(1)} s, braked for ${(down - Math.sqrt((2 * FREE) / g)).toFixed(1)}; climb ${(reach / (up - off - 4)).toFixed(1)} m/s` }
}
/** The speed the magnets let the gondola sink at, m/s. */
const CRAWL = 1.4

function build(detail: boolean) {
  // `ring` is what turns about the gondola's frame; in the low model the two are one.
  const S = newSet(), g = newSet(), ring = detail ? newSet() : g
  const z = (h: number) => h + G

  // ------------------------------------------------------------- shaft ----
  const KS = detail ? 24 : 12
  lathe([[SHAFT, z(0)], [SHAFT, z(24)], [SHAFT, z(HEAD0 + 0.2)]], (b) => (b ? S.concrete : S.rock), KS)
  for (const h of [24, 35, 46, 57, 68])
    lathe(!detail ? [[SHAFT + 0.03, z(h - 0.2)], [SHAFT + 0.03, z(h + 0.2)]] : [[SHAFT, z(h - 0.16)], [SHAFT + 0.07, z(h - 0.16)], [SHAFT + 0.07, z(h + 0.16)], [SHAFT, z(h + 0.16)]], () => S.steel, KS)
  // Painted stones: a net of pale joints, lying on the facets.
  const seg = TAU / KS
  const joint = (a: number, h: number, c: number, i: number, w: number) => {
    const n = Math.max(1, Math.ceil(Math.abs(c - a) / seg - 1e-6))
    for (let k = 0; k < n; k++) {
      const p0 = mix([a, h, 0], [c, i, 0], k / n), p1 = mix([a, h, 0], [c, i, 0], (k + 1) / n)
      const da = p1[0] - p0[0], dh = p1[1] - p0[1], l = Math.hypot(da * SHAFT, dh) || 1
      const ox = (-dh / l) * w / SHAFT, oy = ((da * SHAFT) / l) * w, R = SHAFT + 0.05
      poly(S.concrete, [P(R, p0[0] - ox, z(p0[1] - oy)), P(R, p1[0] - ox, z(p1[1] - oy)), P(R, p1[0] + ox, z(p1[1] + oy)), P(R, p0[0] + ox, z(p0[1] + oy))], P(1, p0[0], 0))
    }
  }
  const rows = detail ? 13 : 5, cols = detail ? 8 : 4, jw = detail ? 0.055 : 0.1
  const rnd = (i: number, j: number) => { const v = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return v - Math.floor(v) - 0.5 }
  const node = (i: number, j: number): [number, number] => {
    const jj = ((j % cols) + cols) % cols
    return [((j + (i % 2) / 2 + 0.7 * rnd(i, jj)) / cols) * TAU, 5 + ((i + 0.5 + 0.75 * rnd(i + 40, jj)) / rows) * 18.4]
  }
  for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) {
    const [a, h] = node(i, j), [b, hb] = node(i, j + 1)
    joint(a, h, b + (j + 1 === cols && b < a ? TAU : 0), hb, jw)
    if (i + 1 < rows) { const [c, hc] = node(i + 1, j); joint(a, h, c, hc, jw) }
  }
  // The two guide rails, white where the magnetic brakes are.
  for (const a of RAILS) {
    ROLL = a
    bar(S.steel, P(SHAFT + 0.05, a, z(3)), P(SHAFT + 0.05, a, z(HEAD0)), 0.42, 0.16, 'ab')
    bar(S.concrete, P(SHAFT + 0.28, a, z(3)), P(SHAFT + 0.28, a, z(31)), 0.2, 0.12, 'a')
    if (detail) bar(S.steel, P(SHAFT + 0.24, a, z(31)), P(SHAFT + 0.24, a, z(HEAD0)), 0.1, 0.1, 'ab')
    ROLL = 0
  }
  if (detail) { // the yellow cable run beside one rail
    const a = RAILS[1] + 0.42; ROLL = a
    bar(S.brass, P(SHAFT + 0.04, a, z(3)), P(SHAFT + 0.04, a, z(35)), 0.08, 0.06, 'ab'); ROLL = 0
  }

  // -------------------------------------------------------------- head ----
  // A square with cut corners, clad in brown sheeting, open below.
  const f = unit(P(1, FACE, 0)), t: V3 = [-f[1], f[0], 0]
  const oct = (half: number, cut: number, h: number): V3[] =>
    [[1, -1, 0], [1, 1, 0], [1, 1, 1], [-1, 1, 1], [-1, 1, 0], [-1, -1, 0], [-1, -1, 1], [1, -1, 1]].map(([i, j, side]) =>
      add(mul(f, i * (side ? half - cut : half)), add(mul(t, j * (side ? half : half - cut)), [0, 0, z(h)])))
  const H = 3.45, C = 1.35
  S.timber.loft([oct(H, C, HEAD0), oct(H, C, HEAD1 - 0.25)])
  S.steel.loft([oct(H + 0.05, C, HEAD1 - 0.25), oct(H - 0.15, C, HEAD1)])
  S.rock.cap(oct(H - 0.15, C, HEAD1), true)
  S.steel.loft([oct(1.95, 0.75, HEAD0 - 0.35), oct(H - 0.06, C, HEAD0 + 0.25)])
  S.steel.cap(oct(1.95, 0.75, HEAD0 - 0.35), false)
  // Underside frame: beams across, crossing at the shaft.
  if (detail) for (const [u, v] of [[f, t], [t, f]] as [V3, V3][]) for (const s of [-1, 1]) {
    const o = add(mul(v, s * 1.75), [0, 0, z(HEAD0 - 0.2)])
    bar(S.steel, add(o, mul(u, -3.2)), add(o, mul(u, 3.2)), 0.16, 0.3)
  }
  if (detail) // the sheeting's ribs
    for (let e = 0; e < 8; e++) {
      const lo = oct(H, C, HEAD0 + 0.03), hi = oct(H, C, HEAD1 - 0.27), a = lo[e], b = lo[(e + 1) % 8]
      const n = Math.round(Math.hypot(...sub(b, a)) / 0.42), out = unit(cross(sub(b, a), [0, 0, 1]))
      for (let i = 0; i < n; i++) {
        const w0 = mix(a, b, (i + 0.28) / n), w1 = mix(a, b, (i + 0.72) / n), up: V3 = [0, 0, hi[e][2] - a[2]], o = mul(out, 0.09)
        prism(S.timber, [w0, w1, add(w1, o), add(w0, o)], [add(w0, up), add(w1, up), add(add(w1, o), up), add(add(w0, o), up)])
      }
    }
  // The emblem on each wide face: a compass ring, a cross, a long arrow down.
  const emblem = (p: Part, c: V3, r: V3, u: V3, n: V3, s: number, k: number, th: number) => {
    const at = (x: number, y: number, d = 0): V3 => add(c, add(mul(n, d), add(mul(r, x * s), mul(u, y * s))))
    const plate = (pts: [number, number][]) => prism(p, pts.map(([x, y]) => at(x, y)), pts.map(([x, y]) => at(x, y, th)), 'a')
    annulus(p, c, r, u, n, 0.72 * s, s, 0, th, k)
    plate([[-0.36, 0.1], [0, -1.62], [0.36, 0.1], [0, 0.34]])
    plate([[-0.16, 0.2], [0.16, 0.2], [0.05, 1.28], [-0.05, 1.28]])
    for (const q of [-1, 1]) plate([[q * 0.2, 0.2], [q * 0.2, -0.08], [q * 1.3, 0.06]])
  }
  for (let i = 0; i < 4; i++) {
    const a = FACE + (i * TAU) / 4, n = P(1, a, 0), r: V3 = [-n[1], n[0], 0]
    emblem(S.rock, add(P(H + 0.06, a, 0), [0, 0, z(80.1)]), r, [0, 0, 1], n, 1.9, detail ? 20 : 8, 0.14)
  }
  // Mast: red and white, with aerials about the roof.
  const bands = 5, m0 = HEAD1 - 0.02
  for (let i = 0; i < bands; i++) {
    const h0 = m0 + ((TIP - m0) * i) / bands, h1 = m0 + ((TIP - m0) * (i + 1)) / bands, r = 0.34 - i * 0.035
    lathe([[r, z(h0)], [r - 0.03, z(h1)], ...(i === bands - 1 ? [[0, z(h1)] as [number, number]] : [])], () => (i % 2 ? S.concrete : S.red), 8)
  }
  const aer = detail ? 16 : 4
  for (let i = 0; i < aer; i++) {
    const a = FACE + ((i + 0.5) / aer) * TAU, r = 3.05 + 0.25 * rnd(i, 3), h = 1.5 + 1.1 * (rnd(i, 7) + 0.5), w = detail ? 0.1 : 0.15
    bar(S.concrete, P(r, a, z(HEAD1 + (detail ? 0.5 : -0.05))), P(r, a, z(HEAD1 + h)), w, w * 1.3)
    if (detail) bar(S.steel, P(r - 0.16, a, z(HEAD1 - 0.05)), P(r - 0.16, a, z(HEAD1 + h - 0.3)), 0.05)
  }
  if (detail) {
    for (const [i, d] of [[0, 0.5], [3, 0.42], [6, 0.36]]) { // dishes
      const a = FACE + (i / 8) * TAU + 0.15, c = P(3.35, a, z(HEAD1 + 1.05)), n = P(1, a, 0), r: V3 = [-n[1], n[0], 0]
      const disc = (o: number, s: number) => Array.from({ length: 10 }, (_, j) => add(add(c, mul(n, o)), add(mul(r, s * Math.cos((j / 10) * TAU)), [0, 0, s * Math.sin((j / 10) * TAU)])))
      prism(S.concrete, disc(-0.12, d * 0.6), disc(0.12, d))
      bar(S.steel, P(3.15, a, z(HEAD1 - 0.05)), P(3.15, a, z(HEAD1 + 1)), 0.05)
    }
    const top = oct(H - 0.3, C, HEAD1)
    for (let e = 0; e < 8; e++) { // railing
      for (const h of [0.55, 1.05]) bar(S.steel, add(top[e], [0, 0, h]), add(top[(e + 1) % 8], [0, 0, h]), 0.045)
      bar(S.steel, top[e], add(top[e], [0, 0, 1.05]), 0.05)
    }
    for (let i = 0; i < 3; i++) for (const h of [88.4, 92.2]) { // panels on the mast
      const a = (i / 3) * TAU
      bar(S.concrete, P(0.62, a, z(h)), P(0.62, a, z(h + 2)), 0.1, 0.08)
      bar(S.steel, P(0.2, a, z(h + 1)), P(0.62, a, z(h + 1)), 0.05)
    }
  }

  // ------------------------------------------------------ ring station ----
  const bay = (s: number) => A0 + (s / RING) * TAU
  const R0 = 12.15, DECK = 3.4
  const ringL = (prof: [number, number][], pick: (b: number, s: number) => Part | null) =>
    lathe(prof.map(([r, h]) => [r, h <= -G ? 0 : z(h)]), pick, RING, true, A0)
  // Retaining wall, gallery floor, and the inner deck round the gondola pit.
  ringL([[11.1, -G], [11.1, DECK - 0.4]], () => S.rock)
  ringL([[11.1, DECK - 0.4], [R0, DECK - 0.4], [R0, DECK], [8.4, DECK]], () => S.timber)
  ringL([[8.4, DECK], [5.6, DECK]], () => S.concrete)
  ringL([[5.6, DECK], [5.6, 1]], () => S.rock)
  ringL([[5.6, 1], [SHAFT - 0.1, 1]], () => S.steel)
  // Posts, balustrade and the wall behind, open on six bays.
  const opening = (s: number) => { // the bays the stair and the north gate enter by
    const a = bay(s + 0.5), d = (((a * 360) / TAU) % 360 + 360) % 360
    return Math.abs(d - 276) < 11.3 || Math.abs(d - 110) < 11.3
  }
  for (let s = 0; s < RING; s++) {
    const a = bay(s), b = bay(s + 1), m = (a + b) / 2
    ROLL = a
    bar(S.timber, P(11.7, a, z(DECK)), P(11.7, a, z(6.4)), 0.17, 0.17, 'ab')
    ROLL = 0
    const lo = P(R0 - 0.12, a, 0), hi = P(R0 - 0.12, b, 0), at = (u: number, h: number) => add(mix(lo, hi, u), [0, 0, z(h)])
    // Struts from the retaining wall out to the deck's edge.
    if (detail) bar(S.timber, [...P(11.1, a, 0).slice(0, 2), z(0.9)] as V3, P(11.9, a, z(DECK - 0.35)), 0.15, 0.15, 'ab')
    if (!opening(s)) {
      if (detail) {
        bar(S.timber, at(0, 4.45), at(1, 4.45), 0.08, 0.06, 'ab')
        bar(S.timber, at(0, 3.62), at(1, 3.62), 0.05, 0.06, 'ab')
        const n = 14
        for (let i = 0; i < n; i++) bar(S.timber, at((i + 0.5) / n, 3.62), at((i + 0.5) / n, 4.42), 0.045, 0.11, 'ab')
      } else bar(S.timber, at(0, 3.93), at(1, 3.93), 0.06, 0.53, 'ab')
    }
    if (detail) for (const q of [-1, 1]) { // brackets under the eaves
      const d = mul(unit(sub(hi, lo)), q)
      bar(S.timber, P(11.7, a, z(5.3)), add(P(11.7, a, z(6.2)), mul(d, 0.95)), 0.08, 0.1, 'ab')
    }
    if (s % 8 < 5) {
      const q = [P(9.1, a, z(DECK)), P(9.1, b, z(DECK)), P(9.1, b, z(6.9)), P(9.1, a, z(6.9))]
      poly(S.red, q, P(1, m, 0)); poly(S.timber, q, P(-1, m, 0))
    } else { ROLL = a; bar(S.timber, P(9.1, a, z(DECK)), P(9.1, a, z(6.9)), 0.15, 0.15, 'ab'); ROLL = 0 }
  }
  // Roof: tiles, the painted banner band, the crest, and the pale inner slope.
  const E0: [number, number] = [12.5, 6.25], E1: [number, number] = [10.75, 7.5], E2: [number, number] = [9.45, 8.35], E3: [number, number] = [8.0, 6.3]
  ringL([E0, E1, E2, E3], (b) => [S.red, S.concrete, S.concrete][b])
  ringL([[E0[0], E0[1] - 0.3], E0], () => S.timber)
  ringL(detail ? [[E3[0], E3[1] - 0.15], [E2[0], E2[1] - 0.35], [E1[0], E1[1] - 0.35], [E0[0], E0[1] - 0.3]] : [[E3[0], E3[1] - 0.15], [E0[0], E0[1] - 0.3]], () => S.timber)
  ringL([E3, [E3[0], E3[1] - 0.15]], () => S.timber)
  const slope = (s: number, u: number, v: number, lift = 0.05): V3 => { // u across the bay, v down from the crest (0) past the banner's edge (1)
    const q = (r: number, h: number) => mix(P(r, bay(s), z(h)), P(r, bay(s + 1), z(h)), u)
    const up = unit([Math.cos(bay(s + 0.5)) * 0.56, Math.sin(bay(s + 0.5)) * 0.56, 0.83])
    return add(v <= 1 ? mix(q(...E2), q(...E1), v) : mix(q(...E1), q(...E0), v - 1), mul(up, lift))
  }
  for (let s = 0; s < RING; s++) {
    const out: V3 = [Math.cos(bay(s + 0.5)), Math.sin(bay(s + 0.5)), 1], n = detail ? 5 : 3
    for (let i = 0; i < n; i += 1) { // the banner's cut lower edge
      const u0 = (i + 0.14) / n, u1 = (i + 0.86) / n
      poly(S.concrete, [slope(s, u0, 1), slope(s, u1, 1), slope(s, u1, 1.2), slope(s, (u0 + u1) / 2, 1.34), slope(s, u0, 1.2)], out)
    }
    // Inner slope rafters
    if (detail) {
      for (let i = 0; i < 4; i++) {
        const u = (i + 0.5) / 4, q = (e: [number, number], l: number) => add(mix(P(e[0], bay(s), z(e[1])), P(e[0], bay(s + 1), z(e[1])), u), [0, 0, l])
        bar(S.timber, mix(q(E2, 0), q(E3, 0), 0.08), q(E3, 0), 0.06, 0.09, 'b')
      }
      const c = slope(s, 0.5, 0.52, 0.04), r = unit(sub(slope(s, 1, 0.5), slope(s, 0, 0.5))), u = unit(sub(slope(s, 0.5, 0), slope(s, 0.5, 1)))
      emblem(S.steel, c, r, u, unit(out[2] ? cross(r, u)[2] > 0 ? cross(r, u) : cross(u, r) : out), 0.62, 12, 0.05)
    }
    // The arrow lying on each seam, its head past the crest.
    const a = bay(s), p0 = P(E0[0] - 0.1, a, z(E0[1] + 0.18)), d = unit(sub(P(E2[0], a, z(E2[1])), P(E0[0], a, z(E0[1]))))
    const w = detail ? 0.09 : 0.13, tip = add(p0, mul(d, 5.6)), side: V3 = [-Math.sin(a), Math.cos(a), 0], nn = unit(cross(d, side))
    bar(S.steel, p0, add(p0, mul(d, 5)), w, w, 'ab')
    const head = (o: number, l: number, sp: number) => {
      const b0 = add(tip, mul(d, -o))
      const pts = [add(b0, mul(d, l)), add(b0, mul(side, sp)), add(b0, mul(side, -sp))]
      prism(S.steel, pts.map((x) => add(x, mul(nn, -0.07))), pts.map((x) => add(x, mul(nn, 0.07))))
    }
    head(0.75, 0.95, 0.34)
    if (detail) { head(1.15, 0.6, 0.32); head(1.5, 0.6, 0.32) }
  }

  // ------------------------------------------------------- trident gates ----
  const gate = (a: V3, b: V3) => {
    const u = unit(sub(b, a)), v: V3 = [-u[1], u[0], 0], hub = 10.7
    for (const [c, inn] of [[a, 1], [b, -1]] as [V3, number][]) {
      const at = (x: number, y: number, h: number): V3 => add(c, add(add(mul(u, x * inn), mul(v, y)), [0, 0, h <= -G ? 0 : z(h)]))
      const roll = Math.atan2(v[1], v[0])
      for (const s of [-1, 1]) {
        ROLL = roll
        bar(S.timber, at(-0.2, s * 1.55, -G), at(0, s * 0.42, 9.8), 0.3, 0.3, 'ab')
        bar(S.timber, at(0, s * 0.42, 9.6), at(0, s * 0.42, 13.1), 0.28, 0.24, 'a')
        ROLL = 0
        // Twin spearheads: a long point and two horns.
        const Y = s * 0.42, pl = (pts: [number, number][], th = 0.09, sides = true) => {
          const a = pts.map(([y, h]) => at(-th, y + Y, 13.1 + h)), b = pts.map(([y, h]) => at(th, y + Y, 13.1 + h))
          if (sides) prism(S.steel, a, b)
          else { poly(S.steel, a, mul(u, -inn)); poly(S.steel, b, mul(u, inn)) }
        }
        pl([[-0.15, 0], [0.15, 0], [0.34, 1.3], [0, 3.3], [-0.34, 1.3]])
        // The horns sweep out of the neck, over and down to a point.
        for (const q of [-1, 1]) {
          const inside: [number, number][] = [[0.1, 1], [0.62, 1.12], [0.98, 0.8], [1.3, 0.05]], outside: [number, number][] = [[0.1, 1.65], [0.72, 1.6], [1.22, 1.08], [1.3, 0.05]]
          for (let k = 0; k < 3; k++) {
            const c = [inside[k], outside[k], outside[k + 1], inside[k + 1]].map(([y, h]) => [q * y, h] as [number, number])
            pl(k === 2 ? c.slice(0, 3) : c, 0.07, detail)
          }
          if (detail) pl([[q * 0.1, 0.35], [q * 0.1, 0.7], [q * 0.42, 0.2]], 0.07)
        }
      }
      bar(S.timber, at(0, -2.05, hub - 0.35), at(0, 2.05, hub - 0.35), 0.3, 0.28)
      for (const s of [-1, 1]) bar(S.timber, at(0, s * 0.55, hub - 1.7), at(0, s * 1.5, hub - 0.5), 0.2, 0.16)
      // The spoked wheel on the inner side.
      const k = detail ? 20 : 9, W = 1.8, w = 1.38, wx = 0.7
      annulus(S.timber, at(0, 0, hub), v, [0, 0, 1], mul(u, inn), w, W, wx - 0.16, wx + 0.16, k, true)
      bar(S.timber, at(wx, -1.45, hub), at(wx, 1.45, hub), 0.1, 0.14, 'ab')
      ROLL = roll; bar(S.timber, at(wx, 0, hub - 1.45), at(wx, 0, hub + 1.45), 0.14, 0.1, 'ab'); ROLL = 0
      if (detail) for (const s of [-1, 1]) bar(S.steel, at(wx, s * 1.72, hub), at(wx, s * 1.72, 7), 0.05, 0.05, 'ab') // ropes
    }
    bar(S.timber, [a[0], a[1], z(hub)], [b[0], b[1], z(hub)], 0.17, 0.17, 'ab')
  }
  gate([-1.5, -13.7, 0], [4.35, -13.4, 0])
  gate([-7.3, 12.2, 0], [-2.5, 14.5, 0])
  // The north gate's hipped roof between its tridents.
  {
    const c: V3 = [-4.75, 12.9, 0], u = unit([4.8, 2.3, 0]), v: V3 = [-u[1], u[0], 0]
    const sq = (x: number, y: number, h: number): V3[] => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => add(c, add(add(mul(u, i * x), mul(v, j * y)), [0, 0, h <= -G ? 0 : z(h)])))
    const eave = sq(2.1, 2.3, 7.3), ap = add(c, [0, 0, z(10)])
    for (let i = 0; i < 4; i++) S.red.tri(eave[i], eave[(i + 1) % 4], ap)
    S.timber.loft([sq(2.1, 2.3, 7), eave]); S.timber.cap(sq(2.1, 2.3, 7), false)
    for (const p of sq(1.75, 1.9, 0)) { ROLL = Math.atan2(u[1], u[0]); bar(S.timber, [p[0], p[1], 0], [p[0], p[1], z(7.05)], 0.17, 0.17, 'ab'); ROLL = 0 }
    prism(S.timber, sq(1.9, 2.1, DECK - 0.4), sq(1.9, 2.1, DECK))
  }

  // --------------------------------------------------------- gear tower ----
  {
    const c: V3 = [12.9, 3, 0], n0 = az(170), rot = (i: number, j: number, s: number, h: number): V3 => {
      const n = P(1, n0, 0), r: V3 = [-n[1], n[0], 0]
      return add(c, add(add(mul(n, i * s), mul(r, j * s)), [0, 0, h <= -G ? 0 : z(h)]))
    }
    const sq = (s: number, h: number) => [rot(1, -1, s, h), rot(1, 1, s, h), rot(-1, 1, s, h), rot(-1, -1, s, h)]
    S.red.loft([sq(1.7, -G), sq(1.7, 5.9)])
    S.timber.loft([sq(1.75, 5.8), sq(2.0, 6.0), sq(2.0, 6.3), sq(1.6, 6.45)]); S.timber.cap(sq(1.75, 5.8), false)
    S.red.loft([sq(1.6, 6.4), sq(1.5, 12.7)])
    S.timber.loft([sq(1.5, 12.2), sq(1.95, 12.8), sq(2.1, 12.9), sq(2.1, 13.05)])
    const ev = sq(2.1, 13.05), ap = add(c, [0, 0, z(15.4)])
    for (let i = 0; i < 4; i++) S.red.tri(ev[i], ev[(i + 1) % 4], ap)
    for (const [i, j] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) { // corner boards
      ROLL = n0; bar(S.timber, rot(i, j, 1.56, 6.45), rot(i, j, 1.46, 12.5), 0.16, 0.16, 'ab'); ROLL = 0
    }
    // Gears on the two faces the photos show, and on the hidden ones alike.
    for (let q = 0; q < 4; q++) {
      const a = n0 + (q * TAU) / 4, n = P(1, a, 0), r: V3 = [-n[1], n[0], 0], base = add(c, mul(n, 1.62))
      const gear = (x: number, h: number, R: number, teeth: number) => {
        const at = (rr: number, th: number, d: number): V3 => add(base, add(mul(n, d), add(mul(r, x + rr * Math.cos(th)), [0, 0, z(h) + rr * Math.sin(th)])))
        const k = teeth, w = R * 0.76, d0 = 0.02, d1 = 0.24
        annulus(S.brass, add(base, add(mul(r, x), [0, 0, z(h)])), r, [0, 0, 1], n, w, R * 0.93, d0, d1, k)
        for (let i = 0; i < k; i++) {
          const t0 = (i / k) * TAU, t1 = ((i + 1) / k) * TAU, a1 = t0 + (t1 - t0) * 0.3, a2 = t0 + (t1 - t0) * 0.7
          if (!detail && R < 1) continue
          prism(S.brass, [at(R * 0.9, a1, d0 + 0.02), at(R * 1.03, a1, d0 + 0.02), at(R * 1.03, a2, d0 + 0.02), at(R * 0.9, a2, d0 + 0.02)], [at(R * 0.9, a1, d1 - 0.02), at(R * 1.03, a1, d1 - 0.02), at(R * 1.03, a2, d1 - 0.02), at(R * 0.9, a2, d1 - 0.02)], detail ? 'a' : 'a')
        }
        // The star of six spokes and the hub.
        const star = [0, 1]
        for (const s of star) for (let i = 0; i < 3; i++) {
          const t0 = TAU / 4 + (s * TAU) / 6 + (i * TAU) / 3
          bar(S.brass, at(w * 1.02, t0, 0.12), at(w * 1.02, t0 + TAU / 3, 0.12), R * 0.085, 0.07, 'ab')
        }
        const hb = (rr: number, d: number) => Array.from({ length: detail ? 8 : 4 }, (_, i) => at(rr, (i / (detail ? 8 : 4)) * TAU, d))
        if (detail) prism(S.brass, hb(R * 0.3, d0), hb(R * 0.3, d1 + 0.02), 'a'); prism(S.steel, hb(R * 0.15, d1 - 0.06), hb(R * 0.15, d1 + 0.1), 'a')
      }
      if (q > 1 && !detail) continue
      gear(-0.1, 10.5, 1.55, detail ? 24 : 10)
      gear(0.65, 7.85, 0.95, detail ? 16 : 8)
    }
  }

  // -------------------------------------------------------- roofed stair ----
  // Level from the gallery to the bend, then down to the plaza.
  {
    const w = 1.85, st: [V3, number, number][] = [ // centre, floor, ridge
      [[1.25, -11.6, 0], DECK, 7.3], [[1.95, -18.4, 0], DECK, 7.3], [[2.75, -27.6, 0], -0.4, 4.3],
    ]
    const at = (i: number, s: number, h: number): V3 => { const [c] = st[i]; return [c[0] + s * 0.994, c[1] + s * 0.105, h <= -G ? 0 : z(h)] }
    for (let i = 0; i < 2; i++) {
      const [, f0, r0] = st[i], [, f1, r1] = st[i + 1], j = i + 1
      const ev = 1.35, o = w + 0.35
      for (const s of [-1, 1]) {
        const q = [at(i, 0, r0), at(j, 0, r1), at(j, s * o, r1 - ev), at(i, s * o, r0 - ev)]
        poly(S.red, q, [s, 0, 1]); poly(S.timber, q.map((x) => add(x, [0, 0, -0.12])), [-s, 0, -1])
        for (const e of [s, -s]) poly(S.timber, [at(i, s * o, r0 - ev), at(j, s * o, r1 - ev), at(j, s * o, r1 - ev - 0.25), at(i, s * o, r0 - ev - 0.25)], [e, 0, 0])
        // Balustrade and posts.
        const b0 = at(i, s * w, f0 + 0.53), b1 = at(j, s * w, f1 + 0.53)
        if (detail) {
          bar(S.timber, add(b0, [0, 0, 0.5]), add(b1, [0, 0, 0.5]), 0.07, 0.06, 'ab'); bar(S.timber, add(b0, [0, 0, -0.3]), add(b1, [0, 0, -0.3]), 0.05, 0.06, 'ab')
          const n = Math.round(Math.hypot(...sub(b1, b0)) / 0.34)
          for (let k = 0; k < n; k++) { const c = mix(b0, b1, (k + 0.5) / n); bar(S.timber, add(c, [0, 0, -0.3]), add(c, [0, 0, 0.48]), 0.045, 0.1, 'ab') }
        } else bar(S.timber, b0, b1, 0.06, 0.5, 'ab')
        const np = detail ? 4 : 2
        for (let k = i; k <= np; k++) { const u = k / np; bar(S.timber, mix(at(i, s * w, f0), at(j, s * w, f1), u), mix(at(i, s * w, r0 - ev + 0.02), at(j, s * w, r1 - ev + 0.02), u), 0.14, 0.14, 'ab') }
      }
      // Floor on a stone base.
      const top = [at(i, -w, f0), at(i, w, f0), at(j, w, f1), at(j, -w, f1)]
      poly(S.timber, top, [0, 0, 1])
      for (const s of [-1, 1]) { const back = (h: number) => (i ? at(i, s * w, h) : mix(at(0, s * w, h), at(1, s * w, h), -0.2)); poly(S.rock, [back(-G), at(j, s * w, -G), at(j, s * w, f1), back(f0)], [s, 0, 0]) } // in under the gallery
      if (i === 1) poly(S.rock, [at(2, -w, -G), at(2, w, -G), at(2, w, f1), at(2, -w, f1)], [0, -1, 0])
      for (const e of i ? [2] : []) for (const d of [-1, 1]) poly(S.timber, [at(e, -o, r1 - ev), at(e, o, r1 - ev), at(e, 0, r1)], [0, d, 0])
      if (detail) bar(S.red, at(i, 0, r0 + 0.03), at(j, 0, r1 + 0.03), 0.12, 0.1)
    }
    if (detail) for (const s of [-1, 1]) bar(S.red, at(1, 0, 7.33), at(1, s * (w + 0.35), 7.3 - 1.32), 0.14, 0.08)
  }

  // ------------------------------------------------------------- gondola ----
  // About its pivot: on the axis, at the seats' base.
  const KG = detail ? 40 : 16
  const tube = (r0: number, r1: number, h0: number, h1: number, p: Part, k: number) => lathe([[r0, h1], [r0, h0], [r1, h0], [r1, h1], [r0, h1]], () => p, k)
  tube(2.45, 2.95, -0.35, 1.15, ring.steel, KG)
  tube(3.75, 4.3, -0.3, -0.02, ring.steel, KG)
  for (let i = 0; i < KG; i++) {
    const a = ((i + 0.5) / KG) * TAU, hw = detail ? 0.25 : 0.55
    ROLL = a
    if (detail || i % 2 === 0) { bar(ring.steel, P(2.9, a, -0.2), P(3.8, a, -0.2), detail ? 0.05 : 0.12, detail ? 0.05 : 0.1, 'ab') }
    if (detail) bar(ring.steel, P(2.9, a, 1.05), P(4, a, 0.35), 0.04, 0.04, 'ab')
    // Seat: a red back and a pan, facing out.
    bar(ring.red, P(4.05, a, -0.05), P(3.95, a, 1.12), hw, 0.12)
    bar(ring.steel, P(4.05, a, 0.04), P(4.62, a, 0.1), hw, 0.09, 'a')
    if (detail) {
      const t2: V3 = [-Math.sin(a), Math.cos(a), 0]
      for (const s of [-1, 1]) { const o = mul(t2, s * 0.19); bar(ring.red, add(P(3.98, a, 1.1), o), add(P(4.42, a, 0.85), o), 0.06, 0.06); bar(ring.red, add(P(4.42, a, 0.88), o), add(P(4.36, a, 0.38), o), 0.055, 0.055) }
      bar(ring.steel, P(4.6, a, 0.1), P(4.72, a, -0.5), 0.2, 0.05)
    }
    ROLL = 0
  }
  // The frame that joins the ring to its brake shoes on the rails.
  const o8 = az(138) - TAU / 16
  lathe([[2.66, 1.15], [2.05, 1.9], [1.75, 1.9], [1.75, -0.35], [2.66, -0.35]], () => g.steel, 8, true, o8)
  if (detail) for (let i = 0; i < 8; i++) bar(g.steel, P(2.6, o8 + (i / 8) * TAU, 1.1), P(2.05, o8 + ((i + 0.5) / 8) * TAU, 1.95), 0.07, 0.07, 'ab')

  // ------------------------------------------------------ lift carriage ----
  // Waiting under the head, as when the gondola has been let go: a dark
  // platform with two white boxes, and long arms of sheaves down the rails.
  const c = newSet(), CH = (h: number) => h - 71.4
  lathe([[1.7, CH(74)], [2.45, CH(75)], [2.85, CH(75)], [2.85, CH(75.6)], [1.7, CH(75.6)]], () => c.steel, 8, true, o8)
  for (const a of RAILS) {
    ROLL = a
    const side = mul([-Math.sin(a), Math.cos(a), 0], 1)
    for (const q of [-1, 1]) {
      const w = (r: number, off: number, h: number) => add(P(r, a, CH(h)), mul(side, q * off))
      prism(c.steel, [w(1.5, 0.45, 71.6), w(2.35, 0.45, 71.6), w(3, 0.45, 73.6), w(3, 0.45, 75.1), w(1.5, 0.45, 75.1)], [w(1.5, 0.95, 71.6), w(2.35, 0.95, 71.6), w(3, 0.95, 73.6), w(3, 0.95, 75.1), w(1.5, 0.95, 75.1)])
    }
    bar(c.concrete, P(2.55, a, CH(75.6)), P(2.55, a, CH(76.9)), 0.8, 0.4, 'a')
    if (detail) {
      for (const [r, h, R] of [[2.3, 72.6, 0.42], [2.65, 74.2, 0.45]]) { // sheaves between the arms
        const disc = (off: number) => Array.from({ length: 12 }, (_, i) => add(P(r + R * Math.cos((i / 12) * TAU), a, CH(h) + R * Math.sin((i / 12) * TAU)), mul(side, off)))
        prism(c.steel, disc(-0.18), disc(0.18))
      }
      bar(c.steel, P(2.2, a, CH(71.4)), P(2.2, a, CH(72.4)), 0.16, 0.16)
    }
    ROLL = 0
  }
  if (detail) for (let i = 0; i < 8; i++) {
    const a = o8 + (i / 8) * TAU, b = a + TAU / 8
    bar(c.steel, P(2.75, a, CH(75.6)), P(2.75, a, CH(76.6)), 0.05, 0.05, 'ab')
    for (const h of [76.1, 76.6]) bar(c.steel, P(2.75, a, CH(h)), P(2.75, b, CH(h)), 0.04, 0.04, 'ab')
  }

  // Author the node from its lowest point up, so its own floor is 0.
  let low = Infinity
  const own = [...new Set([g, ring])].flatMap((set) => Object.values(set))
  for (const { pos } of own) for (let i = 1; i < pos.length; i += 3) low = Math.min(low, pos[i])
  for (const { pos } of own) for (let i = 1; i < pos.length; i += 3) pos[i] -= low

  const list = (set: Record<K, Part>) => (Object.keys(M) as K[]).filter((k) => set[k].triangles).map((k) => ({ part: set[k], material: M[k] }))
  const nodes: NodeSpec[] = [{ name: 'gondola', translation: [0, 0, z(DRAWN + low)], parts: list(g) }, { name: 'lift-carriage', translation: [0, 0, z(CARRIAGE)], parts: list(c) }]
  if (!detail) return { parts: list(S), nodes }
  nodes.push({ name: 'seats', parent: 0, parts: list(ring) })
  const { times, gondola, carriage, seats, report } = ride()
  console.log(report)
  const animation: AnimationSpec = { name: 'ride', times, channels: [
    { node: 0, path: 'translation', values: times.map((t) => [0, 0, z(gondola(t) + low)]) },
    { node: 1, path: 'translation', values: times.map((t) => [0, 0, z(carriage(t))]) },
    { node: 2, path: 'rotation', values: times.map((t) => about([0, 0, 1], seats(t))) },
  ] }
  return { parts: list(S), nodes, animation }
}

if (import.meta.main)
  for (const [detail, file, tris, bytes] of [[false, 'heidepark-scream', 6500, 250_000], [true, 'heidepark-scream.detail', 40_000, 1_500_000]] as const) {
    const { parts, nodes, animation } = build(detail)
    const n = [...parts, ...nodes.flatMap((x) => x.parts)].reduce((s, { part }) => s + part.triangles, 0)
    const glb = writeGlb('Scream', parts, {
      license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 0, elevation: 0, height: TIP + G,
    }, { nodes, animation })
    console.log(file, n, 'triangles', glb.length, 'bytes', Object.fromEntries([...parts.map((p) => [p.material.name, p.part.triangles])]), nodes[0].parts.map((p) => p.part.triangles))
    if (n > tris || glb.length > bytes) throw new Error('over budget')
    await Bun.write(new URL(`../models/${file}.glb`, import.meta.url).pathname, glb)
  }
