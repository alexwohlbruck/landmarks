/**
 * Electro Spin, Luna Park, Coney Island: a Zamperla Disk'O, a round
 * platform of outward-facing seats that spins as it rolls back and forth
 * along a half-pipe track. Procedural, CC0-1.0.
 * bun generators/nyc-electro-spin.ts
 *
 * Map frame: x east, y north, z up, metres. Built with the track along +y;
 * the placement's bearing (4°) turns it to the real track, whose north end
 * stands a few metres east of its south end. The origin is the track's low
 * point, on the ground. Luna Park is level here, so elevation 0.
 *
 * Evidence and what rests on it:
 *   position and plan: USGS lidar (NY_NewYorkCity, flown 2017) shows the
 *     track as a ridge running from (park frame, metres from lon -73.9785,
 *     lat 40.5742) x -25.5, y -18 to x -22.4, y 23: 41 m long, turned about
 *     4° east of north, centred at lon -73.978784, lat 40.574223. The 2024
 *     NYS orthophoto shows the same red track, with the disc parked at its
 *     middle and the sign at its north end. The OSM node node/8816101458
 *     (Electro Spin, attraction=amusement_ride) is 1.5 m from the centre;
 *   the track's profile: measured, lidar, along its length: 1.8 m at the
 *     bottom, 4.6 m at 10 m out, 6.7 m at 14 m, 15.8 m at both ends. A
 *     circular arc of radius 22 m through the low point at 1.5 m (the rail
 *     top) fits every reading within 0.5 m;
 *   the disc, 7.4 m across: orthophoto (7 m ring of seats) and Zamperla's
 *     24-seat Disk'O; its height over the rail, the seats, the centre ball:
 *     estimated from the photos;
 *   the supports: an A-frame at each end and two pairs of legs between,
 *     from the orthophoto's shadows and the 2011 photo; their exact number
 *     is estimated;
 *   colours: a maroon-red track and legs, a red disc with a gold rim, red
 *     seats, an orange-red ball in the middle, and a round purple sign with a
 *     gold rim at the track's end, from the photos.
 *
 * Photos (EVIDENCE):
 *   "Luna Park Coney Island 3", Eliedion, CC BY-SA 3.0 (Wikimedia Commons,
 *     2011, the ride from above, from the Tickler)
 *   "Electro Spin", Loozrboy, CC BY-SA 2.0
 *     (flickr.com/photos/30624156@N00/6928438110, the disc tilted at a track
 *     end, and the sign)
 *   "Electro Spin", Studio Sarah Lou, CC BY 2.0
 *     (flickr.com/photos/86665756@N00/5857580296, the seats and the sign)
 *   "Luna Park", Roller Coaster Philosopher, CC BY 2.0
 *     (flickr.com/photos/32916425@N04/53159341193, 2023, the sign still up)
 * NYS ITS orthoimagery 2024 (orthos.its.ny.gov), public: the plan.
 * Look-only: none.
 *
 * Style: the track's lattice girder is drawn as one solid maroon box with
 * the rails as a broad band on top, not lattice; the legs are square tubes;
 * the sign is a plain disc with no lettering (not a landmark sign).
 *
 * It moves (see "Animation" in STYLE.md), one ride in 72 s from its parking
 * place at the low point: the carriage rolls up one side and then the other,
 * higher each time, to 56 degrees of the arc (10 m up), and back to rest, while the
 * disc spins on it. The rolling has the period gravity gives on a 22 m arc, 9.4 to
 * 10 s to and fro, so it passes the bottom at about 50 km/h. The disc turns at 13.9 rpm (Zamperla's
 * page for the Mega Disk'O 24 says 14 rpm and 120 s a ride). Estimated: how
 * near the ends it goes, the way it spins, and the shorter ride.
 *
 * Doubts: no recent ground-level photo of the track was found; the 2024
 * orthophoto and the 2023 photo of the sign show the ride is still there and
 * unchanged in plan. The sign's height and the leg layout are estimated.
 */
import { Part, writeGlb, type ChannelSpec, type NodeSpec, type V3 } from './mesh'
import { finish } from './palette'
import { about, keyTimes, smooth, topRate, turned } from './ride-motion'
import { add, beam, mul, prism, sphere, unit } from './nyc-brooklyn-flyer'

// ------------------------------------------------------------------ track ---
const R = 22, LOW = 1.5, HALF = 20.5   // arc radius, rail top at the bottom, half-length (lidar)
const railZ = (s: number) => LOW + R - Math.sqrt(R * R - s * s)
const TW = 2.4, GIRDER = 1.2           // track width; girder depth under the rail top

const track = new Part(), legs = track   // one maroon material for the track and its legs
{
  // The girder: a box swept along the arc, its section square to the track.
  const N = 24
  const rings: V3[][] = []
  for (let i = 0; i <= N; i++) {
    const s = -HALF + (2 * HALF * i) / N, z = railZ(s)
    const slope = s / Math.sqrt(R * R - s * s)
    const up = unit([0, -slope, 1])                         // normal to the track, upward
    const c: V3 = [0, s, z]
    const lo = add(c, mul(up, -GIRDER))
    // CCW seen from +y (the direction of travel): +x up, -x up, -x down, +x down.
    rings.push([add(c, [TW / 2, 0, 0]), add(c, [-TW / 2, 0, 0]), add(lo, [-TW / 2 + 0.35, 0, 0]), add(lo, [TW / 2 - 0.35, 0, 0])].map((p) => [p[0], p[1], p[2]] as V3))
  }
  // loft wants rings CCW from "above" along the sweep; the sweep runs along +y.
  for (let k = 0; k < rings.length - 1; k++) {
    const a = rings[k], b = rings[k + 1]
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4
      track.quad(a[i], b[i], b[j], a[j])
    }
  }
  track.quad(rings[0][0], rings[0][1], rings[0][2], rings[0][3])
  const L = rings[N]
  track.quad(L[0], L[3], L[2], L[1])
}
// End towers: an A-frame across the track at each end, legs splayed east and west.
for (const sgn of [-1, 1]) {
  const s = sgn * (HALF - 0.6), z = railZ(s) - GIRDER + 0.2
  for (const x of [-1, 1]) {
    beam(legs, [x * 3.4, s + sgn * 0.6, 0], [x * 0.8, s, z], 0.7)
    beam(legs, [x * 2.6, s - sgn * 3.2, 0], [x * 0.8, s, z], 0.55)
  }
  beam(legs, [-2.2, s, z * 0.45], [2.2, s, z * 0.45], 0.3)
}
// Two pairs of legs under each slope, and a low cradle under the middle.
for (const s of [-12.5, 12.5, -6.5, 6.5]) {
  const z = railZ(s) - GIRDER + 0.2
  for (const x of [-1, 1]) beam(legs, [x * 2.2, s, 0], [x * 0.8, s, z], 0.55)
}
for (const x of [-1, 1]) beam(legs, [x * 1.6, 0, 0], [x * 0.7, 0, LOW - GIRDER + 0.2], 0.4)

// The sign: a round purple board with a gold rim on a post beyond the north end.
const sign = new Part(), gold = new Part()
{
  const sy = HALF + 1.4, cz = 15.2, r = 2.0
  beam(legs, [0, sy, 0], [0, sy, cz - r + 0.2], 0.4)
  const ring = (rad: number, y: number) => Array.from({ length: 16 }, (_, i): V3 => {
    const a = (-2 * Math.PI * i) / 16   // counter-clockwise seen from +y (north)
    return [rad * Math.cos(a), y, cz + rad * Math.sin(a)]
  })
  // A disc facing south and north: rings CCW seen from +y.
  const f = ring(r, sy - 0.2), b = ring(r, sy + 0.2)
  sign.loft([f, b])
  sign.cap(b, true)
  sign.cap(f, false)
  // Gold rims on both faces.
  for (const [y0, y1] of [[sy - 0.3, sy - 0.18], [sy + 0.18, sy + 0.3]]) {
    const o0 = ring(r + 0.15, y0), o1 = ring(r + 0.15, y1), i0 = ring(r - 0.25, y0), i1 = ring(r - 0.25, y1)
    gold.loft([o0, o1])
    gold.loft([i1.slice().reverse(), i0.slice().reverse()])
    for (let k = 0; k < 16; k++) {
      const l = (k + 1) % 16
      gold.quad(o1[k], i1[k], i1[l], o1[l])
      gold.quad(o0[k], o0[l], i0[l], i0[k])
    }
  }
}

// ------------------------------------------------------- the disc (a node) ---
// Authored in place, parked at the low point. The carriage runs along the
// track's arc, tipping with it, so its wheels keep to the rails; the disc
// spins on it.
const bogie = new Part(), disc = new Part(), rim = new Part(), seat = new Part(), ball = new Part()
const DZ = LOW + 0.35, DR = 3.7
prism(bogie, 0, 0, LOW, DZ, 1.2, 1.2, 12)                // the bogie on the rails
prism(disc, 0, 0, DZ, DZ + 0.45, DR - 0.3, DR, 24)      // the dish
prism(rim, 0, 0, DZ + 0.45, DZ + 0.62, DR + 0.05, DR + 0.05, 24)
prism(disc, 0, 0, DZ + 0.45, DZ + 1.0, 1.5, 1.3, 12)    // the centre drum
for (let k = 0; k < 24; k++) {
  const a = (2 * Math.PI * k) / 24, c = Math.cos(a), s = Math.sin(a)
  const out: V3 = [c, s, 0], tan: V3 = [-s, c, 0]
  const at = (u: number, v: number, z: number): V3 => add(add(mul(out, u), mul(tan, v)), [0, 0, z])
  const box = (u0: number, u1: number, w: number, z0: number, z1: number) => {
    const ring = (z: number) => [at(u1, w, z), at(u0, w, z), at(u0, -w, z), at(u1, -w, z)]
    seat.loft([ring(z0), ring(z1)])
    seat.cap(ring(z1), true)
  }
  // Outward-facing seats: a back toward the middle, the pan outside it.
  box(2.35, 2.65, 0.32, DZ + 0.45, DZ + 1.65)
  box(2.65, 3.25, 0.3, DZ + 0.45, DZ + 0.95)
}
sphere(ball, [0, 0, DZ + 1.9], 0.95, 12, 6)

// ------------------------------------------------------------------ output ---
const maroon = finish('electro-maroon', 0x9c3a4b)
const red = finish('electro-red', 0xc8413d)
const GOLD = finish('electro-gold', 0xd6ae4c)
const parts = [
  { part: track, material: maroon },
  { part: sign, material: finish('neon-electro-spin', 0x8d58a6) },
  { part: gold, material: GOLD },
]
// The ride: a pendulum on the arc, its swing growing and dying away.
const LOOP = 72, PEAK = (56 * Math.PI) / 180, TURNS = 13
const spin = { start: 5, up: 9, down: 9, end: 70 }
const swing = (t: number) => PEAK * Math.min(smooth((t - 4) / 26), smooth((69 - t) / 24))
const STEP = 0.05, phase = [0]
for (let i = 0; i < LOOP / STEP; i++) phase.push(phase[i] + STEP * Math.sqrt(9.81 / R) * (1 - swing((i + 0.5) * STEP) ** 2 / 16))
const roll = (t: number) => swing(t) * Math.sin(phase[Math.round(t / STEP)])
const angle = (t: number) => turned(spin, TURNS, t)
const CENTRE = LOW + R
const along = (t: number): V3 => [0, CENTRE * Math.sin(roll(t)), CENTRE * (1 - Math.cos(roll(t)))]
const times = keyTimes(LOOP, STEP, 0.04, [(t) => roll(t) * 5, (t) => angle(t) * 5], [(t) => along(t)[1], (t) => along(t)[2]])
const channels: ChannelSpec[] = [
  { node: 0, path: 'rotation', values: times.map((t) => about([1, 0, 0], roll(t))) },
  { node: 0, path: 'translation', values: times.map(along) },
  { node: 1, path: 'rotation', values: times.map((t) => about([0, 0, 1], angle(t))) },
]
const nodes: NodeSpec[] = [{ name: 'carriage', translation: [0, 0, 0], parts: [{ part: bogie, material: red }] }, {
  name: 'disc',
  parent: 0,
  parts: [
    { part: rim, material: GOLD },
    { part: disc, material: red },
    { part: seat, material: finish('electro-seat', 0xb8333b) },
    { part: ball, material: finish('electro-ball', 0xe07b45) },
  ],
}]
const all = [...parts, ...nodes.flatMap((n) => n.parts)]
const triangles = all.reduce((s, { part }) => s + part.triangles, 0)
if (triangles > 5000) throw new Error(`Triangle budget exceeded: ${triangles}`)
const glb = writeGlb('Electro Spin', parts, {
  license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor',
  bearing: 4, elevation: 0, height: 17.4, osm: 'node/8816101458',
}, { nodes, animation: { name: 'ride', times, channels } })
if (glb.length > 256000) throw new Error(`File budget exceeded: ${glb.length}`)
const out = new URL('../models/nyc-electro-spin.glb', import.meta.url).pathname
await Bun.write(out, glb)
console.log(`${out}: ${triangles} triangles, ${glb.length} bytes, ${times.length} keys, disc ${((topRate(spin, TURNS) * 30) / Math.PI).toFixed(1)} rpm`)
console.log(all.map(({ part, material }) => `  ${material.name}: ${part.triangles}`).join('\n'))
