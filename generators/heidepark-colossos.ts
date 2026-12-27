/**
 * Colossos - Kampf der Giganten, Heide Park, Soltau: procedural, CC0-1.0.
 * bun generators/heidepark-colossos.ts   (REPORT=1 for the element table)
 * Writes models/heidepark-colossos.glb and models/heidepark-colossos.detail.glb.
 *
 * Map frame: x east, y north, z up, metres; bearing 0. The origin is the
 * middle of the track's footprint (ANCHOR), on the ground. The park frame is
 * metres from 9.8785, 53.0244 (111195 m per degree of latitude).
 *
 * Intamin prefabricated wooden coaster (Stengel, Ing.-Holzbau Cordes), opened
 * 13 April 2001, rebuilt track and new theme 19 April 2019.
 *
 * PUBLISHED (de.wikipedia article "Colossos - Kampf der Giganten", infobox and text):
 * 1344 m long, about 52 to 53 m high, 61 degree first drop, 110 km/h, and the
 * ride in order: lift, 120 degree turn, first drop, two airtime hills,
 * turnaround, a long floater hill, a 480 degree descending helix, three bunny
 * hops, the Gigant on the third, a 180 degree turn, brakes.
 *
 * MEASURED: plan and heights from LGLN DOM1 minus DGM1 (1 m grid, flown
 * 2017-03-22, height above ground), traced along the ridge of the track and
 * checked on LGLN DOP20 (0.2 m, 2026-05-02), both CC BY 4.0,
 * https://ni-lgln-opengeodata.hub.arcgis.com. The surface grid catches the
 * handrails, so the running surface is taken 0.8 to 1 m lower. The ground is
 * level (69.8 m +- 0.1). OSM's track ways (way/279248576, way/279248578,
 * way/279248574, way/279248575, way/279248577, way/39363115, way/39363116)
 * are tagged inaccurate and were only used for the station straight.
 * Also measured on the same grid: the raking outer legs of the trestle. They
 * drop 2.4 m for every metre out from the track, start no higher than 33 m,
 * and stand on both sides of the lift, the crest turn and the first drop, but
 * only on the left (east) side of the outbound and floater hills.
 * Station: outline way/129108250, roof and turret heights from the grid.
 *
 * ESTIMATED: where two tracks lie side by side only the higher one shows in
 * the grid, so the valleys beside the hills (and the climb to the helix) are
 * drawn as smooth curves through what is visible. The lower lap of the helix
 * is under the upper one; its height comes from the two visible ends.
 * The Gigant (2019, after the height flight): plan from the 2026 aerial;
 * heights (head about 14 m, long horn about 22 m) scaled in the photos from
 * the track beside it and checked against its shadow in the aerial. The track
 * bends about 4 m aside from its 2017 line there, as the aerial shows; its
 * course inside the body is hidden and interpolated.
 *
 * Photos (Wikimedia Commons), used for shape and colour:
 *   "Colossos - Kampf der Giganten Gigant.jpg" and "... Gigant mit
 *     Flammen.jpg", Keno Drosdatis, 2019, CC BY-SA 4.0
 *   "Colossos Kampf der Giganten Gigant.jpg" and "Colossos Kampf der
 *     Giganten.jpg", Trifonneke, 2019, CC BY-SA 4.0
 *   "Colossos, prefab Woodie von Intamin.jpg", 3coastersde, 2020, CC BY-SA 4.0
 *   "Colossos Lift.JPG" (2011, from the tower), "Colossos Lift 2012.JPG",
 *     "Colossos Liberty.JPG", YanCoasterman, CC BY-SA 3.0
 *   "Colossos Gesamtüberblick.jpg", Joydealer / Sven Hunzinger, 2004, public domain
 *   "HePa Colossos Panorama.jpg", Stefan Scheer, 2003, CC BY-SA 3.0
 *   "Heide Park Resort , Soltau. - panoramio (78).jpg", Sami The Jaguar, CC BY 3.0
 *   "Heide-Park Soltau Colossos.JPG", Dirk Thierfelder, 2003, CC BY-SA 2.5
 * Station photos are from 2003 to 2012; the 2026 aerial shows the same roof
 * and turrets. The roof shares the grey-brown of the running surface, so that
 * the sixth material can be the dark of the Gigant's mouth and eye sockets.
 * Timber and Gigant colours are from the 2019-2020 photos and the 2026 aerial,
 * lightened from the photos' shaded tones.
 *
 * Structure: coaster-kit.ts draws the low track, checks the energy and gives
 * the track's frames. Its own trestle is a straight wall, and Colossos' is a
 * tower that flares to the ground, so the trestle is drawn here, in the same
 * manner: broad bents and ledgers with large regular openings, no lattice.
 * Bents stand closest on the lift and first drop, a dense dark wall in every
 * photo (7 m apart, 4.35 m in the detail model), and wider along the hills and
 * the brake run. A sill ties the feet of the raking legs. The detail model has
 * the bents as pairs of posts, handrails and separate rails. The real X-bracing is left out on purpose.
 *
 * Night: the Gigant's eyes are lit orange-red (neon). The flames it throws as
 * a train passes are an effect, not modelled. No night photo of the trestle
 * was found; it stays dark.
 *
 * Clearance (estimated): Where the track passes under itself, the bents straddle the lower
 * run under a wider head. The hollow through the Gigant is shaped after the
 * track's course; only its mouth beside the head shows in a photo.
 *
 * The close-up model moves (STYLE.md, "Animation"): one of the ride's two
 * trains, five cars of three rows of two, runs round the track, empty, at the
 * speed the energy check gives; the paces of the station, the chain and the
 * brakes are estimates, and the magnetic trims on the first three drops, which
 * the park switches as needed, are left out. Frame 0 stands in the station. Form
 * and colours are from "Colossos Lift 2012.JPG" and "Colossos Liberty.JPG"
 * (YanCoasterman), the trains that came in 2012. No open photo shows a train
 * since the 2019 rebuild, so whether it was repainted is not known. The cars'
 * length is an estimate. In the close-up model the station's soffit lies 0.23 m higher than
 * in the low one, clear of the seats.
 */
import { buildCoaster, type TrackFrame } from './coaster-kit'
import { train, type CarParts } from './coaster-train'
import { bore, clearOf, measured, nearest, poly, slab } from './heidepark-krake'
import { Part, cross, sub, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

// The circuit in ride order from the middle of the station (see the header).
const CHAIN: [number, number][] = [
  [326, -128], [331.8, -123.7], [353.8, -107.3], [365.6, -97.6], [379.9, -87.3], [391.7, -78.3], [402.8, -70.1], [410, -65],
  [414.9, -62], [420, -61.9], [425, -63], [429.4, -66.2], [432.5, -71.3], [434.1, -78], [433.4, -86], [432.8, -95],
  [431.9, -106], [430.6, -118], [429.2, -132], [427.8, -148], [426.3, -165], [424.2, -180], [423, -195], [421.1, -210],
  [419.3, -225], [417.5, -240], [416.6, -255.1], [415.5, -268.1], [413.9, -282.1], [412.6, -296.1], [411, -310], [409.4, -325],
  [408, -342], [406.9, -355], [405.6, -368], [404.5, -378.1], [402.9, -386.6], [399, -393.8], [392.2, -398.9], [384.5, -400.5],
  [377.5, -398.4], [372.4, -393.4], [369.3, -386.6], [369.5, -378.8], [373.5, -371.5], [380.7, -363.7], [388.2, -355.7], [395.7, -348.7],
  [402.4, -341.8], [406.1, -333.1], [407.1, -322], [407.8, -310], [408.7, -297], [410.3, -280], [412.5, -262], [414, -245],
  [416.1, -225], [419, -205], [421, -185], [423, -165.2], [424.4, -148], [425.6, -133], [425.1, -116.6], [423.2, -111.3],
  [419.7, -106.8], [414.5, -104.4], [409, -102.7], [403.5, -104.3], [398, -106.4], [395, -111.4], [393.1, -116.7], [392.6, -122.4],
  [394.3, -128], [397.8, -132.8], [403.1, -135.8], [409, -136.5], [414.8, -135.5], [419.9, -132.5], [423.7, -128], [425.7, -122.5],
  [425.7, -116.5], [423.7, -111], [419.9, -106.5], [414.8, -103.5], [409, -102.5], [403.2, -103.5], [389, -114], [378.2, -122.8],
  [362.1, -135.2], [346.3, -147.7], [329.9, -159.8], [321, -166.7], [314.5, -172], [310.5, -176], [307, -180], [303.5, -184.2],
  [300.2, -188.4], [295, -191.8], [288, -194.9], [281, -198], [275.5, -202], [266.5, -208], [256.7, -208.1], [249.5, -203.5],
  [245.8, -196.1], [246.5, -188], [250.7, -180.7], [261.7, -172.4], [280, -160], [300, -146],
]
const ANCHOR: [number, number] = [340, -231]
// The station roof (way/129108250): north, west, south, east corners.
const STATION: [number, number][] = [[326.1, -105.6], [308.8, -118.4], [324, -139.2], [341.4, -127.2]]

// Weathered timber; the running surface, a shade lighter, also covers the station roof.
const DECK = finish('colossos-track', 0x8b857c), TIMBER = finish('colossos-timber', 0x736d65)
const WOOD = finish('colossos-dark-wood', 0x62564d), DARK = finish('colossos-hollow', 0x38332f)
const EYES = finish('neon-gigant-eyes', 0xff6a26)

// ------------------------------------------------------------- vectors -----
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k]
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const unit = (a: V3): V3 => mul(a, 1 / (Math.hypot(...a) || 1))
const mix = (a: V3, b: V3, t: number): V3 => add(a, mul(sub(b, a), t))
const M = ([x, y]: [number, number], z = 0): V3 => [x - ANCHOR[0], y - ANCHOR[1], z]

/** A flat quad facing `out`. */
function face(p: Part, P: V3[], out: V3) {
  const n = unit(cross(sub(P[2], P[0]), sub(P[3], P[1])))
  const [a, b, c, d] = dot(n, out) >= 0 ? P : [P[0], P[3], P[2], P[1]]
  p.tri(a, b, c)
  p.tri(a, c, d)
}
/** A flat triangle facing `out`. */
function tri(p: Part, a: V3, b: V3, c: V3, out: V3) {
  if (dot(cross(sub(b, a), sub(c, a)), out) >= 0) p.tri(a, b, c)
  else p.tri(a, c, b)
}
/** A flat quad facing `out` with a normal at each corner. */
function soft(p: Part, P: V3[], nn: V3[], out: V3) {
  const o = dot(cross(sub(P[2], P[0]), sub(P[3], P[1])), out) >= 0 ? [0, 1, 2, 3] : [0, 3, 2, 1]
  p.tri(P[o[0]], P[o[1]], P[o[2]], undefined, undefined, undefined, [nn[o[0]], nn[o[1]], nn[o[2]]])
  p.tri(P[o[0]], P[o[2]], P[o[3]], undefined, undefined, undefined, [nn[o[0]], nn[o[2]], nn[o[3]]])
}
/** A closed or open band of quads between two rings of corners, its edges shaded soft, as rounded timber (and at half the file size of hard edges). `open` leaves out faces by number. */
function band(p: Part, A: V3[], B: V3[], out: V3[], skip: number[] = []) {
  const n = A.length, on = (i: number) => !skip.includes(i)
  const nrm = (i: number) => { const j = (i - 1 + n) % n; return unit(add(on(i) ? out[i] : [0, 0, 0], on(j) ? out[j] : [0, 0, 0])) }
  for (let i = 0; i < n; i++) if (on(i)) { const j = (i + 1) % n; soft(p, [A[i], A[j], B[j], B[i]], [nrm(i), nrm(j), nrm(j), nrm(i)], out[i]) }
}
/** A rectangular beam a to b, `w` wide along `side`, `h` across it. `skip`: 0 +side, 1 +other, 2 -side, 3 -other. */
function beam(p: Part, a: V3, b: V3, side: V3, w: number, h: number, skip: number[] = [], ends = false) {
  const ax = unit(sub(b, a)), u = unit(sub(side, mul(ax, dot(side, ax)))), v = cross(ax, u)
  const at = (q: V3, i: number, j: number) => add(q, add(mul(u, (i * w) / 2), mul(v, (j * h) / 2)))
  const ring = (q: V3) => [at(q, 1, -1), at(q, 1, 1), at(q, -1, 1), at(q, -1, -1)]
  band(p, ring(a), ring(b), [u, v, mul(u, -1), mul(v, -1)], skip)
  if (ends) for (const [q, s] of [[a, -1], [b, 1]] as const) face(p, ring(q), mul(ax, s))
}
/** A tapered limb through points with radii, closed at the tip, and at the root from six sides up or when asked. */
function limb(p: Part, pts: V3[], r: number[], sides: number, root = sides > 5) {
  const rings = pts.map((q, i) => {
    const t = unit(sub(pts[Math.min(i + 1, pts.length - 1)], pts[Math.max(i - 1, 0)]))
    const u = unit(cross(t, Math.abs(t[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0])), v = cross(t, u)
    return Array.from({ length: sides }, (_, k) => {
      const a = (k / sides) * 2 * Math.PI
      return add(q, add(mul(u, r[i] * Math.cos(a)), mul(v, r[i] * Math.sin(a))))
    })
  })
  for (let i = 0; i + 1 < rings.length; i++) for (let k = 0; k < sides; k++) {
    const j = (k + 1) % sides, c = mix(pts[i], pts[i + 1], 0.5), m = mix(rings[i][k], rings[i + 1][j], 0.5)
    const N = (a: number, b: number) => unit(sub(rings[a][b], pts[a]))
    soft(p, [rings[i][k], rings[i][j], rings[i + 1][j], rings[i + 1][k]], [N(i, k), N(i, j), N(i + 1, j), N(i + 1, k)], sub(m, c))
  }
  const L = rings.length - 1, t = sub(pts[L], pts[L - 1])
  for (let k = 1; k + 1 < sides; k++) { tri(p, rings[L][0], rings[L][k], rings[L][k + 1], t); if (root) tri(p, rings[0][0], rings[0][k], rings[0][k + 1], sub(pts[0], pts[1])) }
}

// ------------------------------------------------------------- trestle -----
const W = 2.8, DEPTH = 1
/** Which sides the raking outer legs stand on, by distance along the track. */
function rakes(s: number, z: number): { left: number; right: number } {
  // Tiers of 8 m, up to 32 m, starting at least 5 m under the track.
  const top = Math.min(32, 8 * Math.floor((z - 5) / 8))
  if (s > 34 && s < 163) return { left: top, right: s > 45 ? top : 0 }
  if (s > 425 && s < 490) return { left: top, right: Math.min(16, top) }
  if (s < 425 || (s > 545 && s < 612)) return { left: top, right: 0 }
  return { left: 0, right: 0 }
}

function trestle(p: Part, frames: TrackFrame[], detail: boolean) {
  const n = frames.length
  // The lift, the crest turn and the first drop are a dense dark wall in every
  // photo, so their bents stand closest; the low brake run needs the fewest.
  const tall = (s: number) => s > 20 && s < 178
  const every = (q: TrackFrame) => tall(q.s) ? (detail ? 4.35 : 7) : q.p[2] > 6 ? (detail ? 8.8 : 16) : detail ? 11 : 20
  const levelOf = (s: number) => tall(s) ? (detail ? 4 : 7) : detail ? 5 : 9
  const LOW = 0.9 // the sill that ties the raking legs' feet
  const free = clearOf(frames, { hw: 1.5, hi: 2, w: 3, depth: DEPTH }), lost: string[] = []
  type Bent = { o: [number, number]; wide: boolean; own: number; q: TrackFrame; l: V3; d: V3; z: number; floor: number; at: (o: number, z: number) => V3; top: (o: number) => V3; e: number; rake: { sg: number; foot: V3; head: V3; tier: number }[] }
  const bents: Bent[] = []
  for (let pos = 0; pos < n - 5; pos += every(frames[Math.floor(pos)])) {
    // Where another stretch passes below, the posts straddle it under a wider
    // head, or the bent moves along: whichever changes least.
    const here = (i: number) => {
      const q = frames[i], l = unit([q.left[0], q.left[1], 0]), base = add(q.p, mul(q.up, -DEPTH + 0.15)), flat = Math.hypot(q.left[0], q.left[1])
      const at = (o: number, z: number): V3 => [base[0] + l[0] * o, base[1] + l[1] * o, z]
      const top = (o: number): V3 => add(add(base, mul(q.up, 0.3)), mul(q.left, o / (flat || 1))) // well into the stringer, whose underside rises to its edge
      const e = (W / 2 - 0.2) * flat, head = Math.min(top(e)[2], top(-e)[2]) - 0.65
      const side = (s: number) => { for (let o = e; o < 6; o += 0.35) if (free([at(s * o, 0), at(s * o, head)], 0.25, i)) return s * o }
      return { q, l, at, top, e, head, a: side(1), b: side(-1) }
    }
    const p0 = Math.floor(pos), low = frames[p0].p[2] < DEPTH + 0.6
    let pick = here(p0), best = Infinity
    if (!low) for (const m of [0, 1, -1, 2, -2, 3, -3]) {
      const h = here((p0 + m + n) % n)
      if (h.a === undefined || h.b === undefined) continue
      const extra = h.a - h.b - 2 * h.e, cost = extra + Math.abs(m) * 0.5
      if (extra > 0.01 && !free([h.at(h.a, h.head), h.at(h.b, h.head)], 0.3, frames.indexOf(h.q))) continue
      if (cost < best) { best = cost; pick = h }
    }
    if (!low && best === Infinity) { lost.push(String(p0)); continue }
    const { q, l, at, top } = pick, d = unit([q.t[0], q.t[1], 0]), floor = 0, own = frames.indexOf(q)
    const rk = rakes(q.s, q.p[2])
    const rake = ([[1, rk.left], [-1, rk.right]] as const).filter(([, t]) => t >= 8)
      .map(([sg, tier]) => ({ sg, tier, head: at(sg * (W / 2), tier), foot: at(sg * (W / 2 + tier / 2.4), 0) })).filter((r) => free([r.foot, r.head], 0.25, own))
    // A banked track is narrower in plan, so its posts stand closer together.
    bents.push({ o: low ? [pick.e, -pick.e] : [pick.a!, pick.b!], wide: !low && pick.a! - pick.b! > 2 * pick.e + 0.01, own, q, l, d, z: q.p[2], floor, at, top, e: (W / 2 - 0.2) * Math.hypot(q.left[0], q.left[1]), rake })
  }
  bents.forEach((b, k) => {
    const E = b.e
    const c = bents[(k + 1) % bents.length], LEVEL = levelOf(b.q.s)
    const inStation = (s: number) => s < 10 || s > n - 9
    if (b.z - DEPTH - b.floor > 0.5 && !inStation(b.q.s)) {
      if (detail) {
        const hz = Math.min(b.top(E)[2], b.top(-E)[2]) - 0.65
        for (const o of b.o) beam(p, at0(b, o), b.wide ? b.at(o, hz) : b.top(o), b.d, 0.4, 0.4)
        if (b.wide) { beam(p, b.at(b.o[1] - 0.3, hz), b.at(b.o[0] + 0.3, hz), b.d, 0.5, 0.5, [], true); for (const o of [E, -E]) beam(p, b.at(o, hz), b.top(o), b.d, 0.36, 0.36) }
        for (let z = b.floor + LEVEL; z < hz - 0.65; z += LEVEL) if (free([b.at(b.o[1], z), b.at(b.o[0], z)], 0.2, b.own)) beam(p, b.at(b.o[1], z), b.at(b.o[0], z), b.d, 0.3, 0.4)
      } else if (b.wide) {
        const hz = Math.min(b.top(E)[2], b.top(-E)[2]) - 0.65
        for (const o of b.o) beam(p, at0(b, o), b.at(o, hz), b.d, 0.9, 0.5)
        beam(p, b.at(b.o[1] - 0.3, hz), b.at(b.o[0] + 0.3, hz), b.d, 0.9, 0.7, [], true)
      } else {
        // One broad wall across the track, its top following the bank and the slope.
        const rise = b.q.t[2] / Math.hypot(b.q.t[0], b.q.t[1])
        const P = (o: number, a: number, up: boolean) => add(up ? b.top(o) : at0(b, o), [b.d[0] * a, b.d[1] * a, up ? rise * a : 0])
        const A = 0.55
const ring = (up: boolean) => [P(E, -A, up), P(E, A, up), P(-E, A, up), P(-E, -A, up)]
        band(p, ring(false), ring(true), [b.l, b.d, mul(b.l, -1), mul(b.d, -1)])
      }
    }
    // Ledgers to the next bent at common levels, clear of the deck and the floor.
    const lo = Math.max(b.floor, c.floor), hi = Math.min(b.z, c.z) - DEPTH - 0.9
    for (let z = LEVEL; z < hi; z += LEVEL) {
      if (z < lo + 1.5 || inStation(b.q.s) || inStation(c.q.s)) continue
      if (detail) { for (const o of [0, 1]) if (free([b.at(b.o[o], z), c.at(c.o[o], z)], 0.2, b.own)) beam(p, b.at(b.o[o], z), c.at(c.o[o], z), [0, 0, 1], tall(b.q.s) ? 0.5 : 0.36, 0.3) }
      else if (!b.wide && !c.wide && free([b.at(0, z), c.at(0, z)], 1, b.own)) beam(p, b.at(0, z), c.at(0, z), [0, 0, 1], 1.3, W - 0.6, [2])
    }
    // Raking outer legs, tied back to the trestle at each tier and to each other.
    for (const r of b.rake) {
      beam(p, r.foot, r.head, b.d, detail ? 0.45 : 1.3, detail ? 0.45 : 0.7)
      const next = c.rake.find((x) => x.sg === r.sg)
      const on = (x: typeof r, z: number) => mix(x.foot, x.head, z / x.tier)
      if (!next) continue
      // Ledgers along the slope: the sill at the feet, then a band at each tier, so the flare reads as one wall.
      for (const z of detail ? [LOW, 4, 8, 12, 16, 20, 24, 28] : [LOW, 8, 16, 24]) {
        if (z >= r.tier) break
        if (detail && z !== LOW) beam(p, on(r, z), b.at((r.sg * W) / 2, z), [0, 0, 1], 0.35, 0.3)
        if (z < next.tier) beam(p, on(r, z), on(next, z), [0, 0, 1], detail ? (z === LOW ? 0.7 : 0.5) : 1.2, detail ? 0.3 : 0.5, detail ? [] : [2])
      }
    }
  })
  if (lost.length) console.log('no clear footing for the bents at', lost.join(', '))
  function at0(b: Bent, o: number) { return b.at(o, b.floor) }
}

/** The detail track: a planked deck, two running rails, and handrails on posts. */
function detailTrack(deck: Part, timber: Part, frames: TrackFrame[]) {
  const n = frames.length, keep: TrackFrame[] = [frames[0]]
  for (const q of frames.slice(1)) {
    const l = keep[keep.length - 1]
    if (Math.hypot(...sub(q.p, l.p)) >= 8.2 || dot(q.t, l.t) < Math.cos(0.14) || dot(q.up, l.up) < Math.cos(0.18)) keep.push(q)
  }
  const on = (q: TrackFrame, o: number, u: number) => add(q.p, add(mul(q.left, o), mul(q.up, u)))
  /** A swept strip: section points (offset, up) joined pairwise, each with its own facing. */
  const sweep = (p: Part, sec: [[number, number], [number, number], [number, number]][]) => {
    for (let i = 0; i < keep.length; i++) {
      const a = keep[i], b = keep[(i + 1) % keep.length]
      for (const [s, e, [no, nu]] of sec) {
        const N = (q: TrackFrame) => unit(add(mul(q.left, no), mul(q.up, nu)))
        const P = [on(a, ...s), on(a, ...e), on(b, ...e), on(b, ...s)], nn = [N(a), N(a), N(b), N(b)]
        const f = dot(cross(sub(P[1], P[0]), sub(P[2], P[0])), nn[0]) >= 0
        const o = f ? [0, 1, 2, 3] : [0, 3, 2, 1]
        p.tri(P[o[0]], P[o[1]], P[o[2]], undefined, undefined, undefined, [nn[o[0]], nn[o[1]], nn[o[2]]])
        p.tri(P[o[0]], P[o[2]], P[o[3]], undefined, undefined, undefined, [nn[o[0]], nn[o[2]], nn[o[3]]])
      }
    }
  }
  const H = 1.5
  // Walkways and stringers in timber; the track bed between the rails in brown.
  sweep(timber, [
    [[H, 0], [0.95, 0], [0, 1]], [[-H, 0], [-0.95, 0], [0, 1]],
    [[H, 0], [H, -0.5], [1, 0]], [[-H, 0], [-H, -0.5], [-1, 0]],
    [[H, -0.5], [0.9, -DEPTH], [0.4, -1]], [[-H, -0.5], [-0.9, -DEPTH], [-0.4, -1]], [[0.9, -DEPTH], [-0.9, -DEPTH], [0, -1]],
  ])
  sweep(deck, [
    [[0.95, 0.22], [0.5, 0.22], [0, 1]], [[-0.95, 0.22], [-0.5, 0.22], [0, 1]],
    [[0.95, 0.22], [0.95, 0], [1, 0]], [[-0.95, 0.22], [-0.95, 0], [-1, 0]],
    [[0.5, 0.05], [-0.5, 0.05], [0, 1]], [[0.5, 0.22], [0.5, 0.05], [-1, 0]], [[-0.5, 0.22], [-0.5, 0.05], [1, 0]],
  ])
  for (const sg of [1, -1]) sweep(timber, [[[sg * H, 1.15], [sg * H, 0.93], [sg, 0]], [[sg * (H - 0.18), 1.15], [sg * H, 0.93], [-sg * 0.77, -0.63]], [[sg * H, 1.15], [sg * (H - 0.18), 1.15], [0, 1]]])
  for (let i = 0; i < n; i += 6) {
    const q = frames[i]
    if (q.s < 10 || q.s > n - 9) continue
    for (const sg of [1, -1]) beam(timber, on(q, sg * (H - 0.09), -0.3), on(q, sg * (H - 0.05), 1.05), q.t, 0.2, 0.07)
  }
}

// ------------------------------------------------------------- station -----
/** The hip roof with its five pointed turrets, plank walls open where the track runs through, windows, and the transfer track beside the brakes. */
function station(parts: { roof: Part; wood: Part; timber: Part; deck: Part; window: Part }, detail: boolean) {
  const { roof, wood, timber, deck, window } = parts
  const [N, Wc, S, Ec] = STATION
  const EAVE = 5, RIDGE = 8.3
  const c: V3 = M([325.1, -122.6])
  const ridge = [M([330.6, -124.1], RIDGE), M([324.9, -128.2], RIDGE)]
  const e = [N, Wc, S, Ec].map((q) => M(q, EAVE))
  const up: V3 = [0, 0, 1]
  face(roof, [e[0], e[1], ridge[1], ridge[0]], up)
  face(roof, [e[2], e[3], ridge[0], ridge[1]], up)
  tri(roof, e[1], e[2], ridge[1], up)
  tri(roof, e[3], e[0], ridge[0], up)
  const along = unit(sub(M([353.8, -107.3]), M([331.8, -123.7]))), across: V3 = [-along[1], along[0], 0]
  // Turrets: a louvred box, a flared skirt, a tall spike.
  const turrets: [[number, number], number, number, number][] = [
    [[330.2, -124.3], 8, 14, 1.6], [[325, -128], 8, 14, 1.6],
    [[319.7, -115.2], 6, 11.8, 1.35], [[314, -119.4], 6, 11.4, 1.25], [[325.3, -111.4], 5.8, 11.2, 1.25],
  ]
  for (const [at, z, top, r] of turrets) {
    const sq = (k: number, h: number) => [[1, 1], [1, -1], [-1, -1], [-1, 1]].map(([i, j]) => { const m = M(at, h); return add(m, add(mul(along, i * k), mul(across, j * k))) })
    const rings = [sq(r * 1.75, z + 1.4), sq(r * 0.85, z + 2.4)]
    const o = M(at)
    const box = [sq(r, z - 1.6), sq(r, z + 1.6)]
    for (let k = 0; k < 4; k++) {
      const j = (k + 1) % 4, out = (a: V3, b: V3): V3 => { const m = mix(a, b, 0.5); return [m[0] - o[0], m[1] - o[1], 0.3] }
      face(wood, [box[0][k], box[0][j], box[1][j], box[1][k]], out(box[0][k], box[0][j]))
      face(roof, [rings[0][k], rings[0][j], rings[1][j], rings[1][k]], out(rings[0][k], rings[0][j]))
      tri(roof, rings[1][k], rings[1][j], M(at, top), out(rings[1][k], rings[1][j]))
      if (detail) face(roof, [rings[0][k], rings[0][j], box[1][j], box[1][k]], [0, 0, -1])
    }
  }
  // Walls, 1.4 m inside the eaves, open 10 m wide where the tracks run through.
  const inset = [N, Wc, S, Ec].map((q) => { const m = M(q); const d = unit(sub(c, m)); return add(m, mul([d[0], d[1], 0], 1.9)) })
  const wall = (a: V3, b: V3, z0 = 0) => beam(wood, [a[0], a[1], (EAVE + z0) / 2 - 0.4], [b[0], b[1], (EAVE + z0) / 2 - 0.4], [0, 0, 1], EAVE - z0 - 0.8, 0.4, [], true)
  const [n, w, s, ea] = inset
  wall(n, w); wall(s, ea)
  for (const [a, b, t0, t1] of [[w, s, 0.42, 0.93], [ea, n, 0.07, 0.4]] as const) { wall(a, mix(a, b, t0)); wall(mix(a, b, t1), b) }
  // Low window bands under the eaves on the front and the back; no open photo
  // shows the end towards the brake run, so its wall stays plain.
  const panes = (a: V3, b: V3, ts: number[], half: number, z0: number, z1: number) => {
    const d = unit(sub(b, a)), nrm: V3 = [d[1], -d[0], 0], out = dot(nrm, sub(mix(a, b, 0.5), c)) > 0 ? nrm : mul(nrm, -1)
    for (const t of ts) {
      const m = add(mix(a, b, t), mul(out, 0.25)), P = (k: number, z: number): V3 => [m[0] + d[0] * k, m[1] + d[1] * k, z]
      face(window, [P(-half, z0), P(half, z0), P(half, z1), P(-half, z1)], out)
    }
  }
  if (detail) {
    panes(n, w, [0.12, 0.27, 0.42, 0.73, 0.88], 0.9, 1.5, 3); panes(s, ea, [0.15, 0.32, 0.5, 0.68, 0.85], 0.9, 1.5, 3)
  } else { panes(n, w, [0.25, 0.75], 2.4, 1.4, 3.1); panes(s, ea, [0.25, 0.75], 2.6, 1.4, 3.1) }
  // The transfer track (way/279248575), level with the brake run.
  const a = M([290, -159.5], 2.4), b = M([318.4, -139], 2.4)
  beam(deck, a, b, [0, 0, 1], 0.8, 2.8, [], true)
  const cnt = detail ? 8 : 4
  for (let k = 0; k <= cnt; k++) {
    const m = mix(a, b, (k + 0.15) / (cnt + 0.4))
    beam(timber, [m[0], m[1], 0], [m[0], m[1], 2.1], along, detail ? 0.4 : 0.9, 2.4)
  }
}

// -------------------------------------------------------------- Gigant -----
/** The root giant the track runs through: head with horns, brow and open mouth, one hand gripping the track, one raised, and a mound of roots behind. */
const HOLLOW = [1055, 1078.5]
function gigant(wood: Part, dark: Part, eyes: Part, detail: boolean) {
  const F: V3 = unit([0.79, 0.61, 0]), L: V3 = [-F[1], F[0], 0] // forward (at the oncoming train) and its left
  const HEAD: [number, number] = [294, -184.8]
  const at = (f: number, l: number, z: number): V3 => add(M(HEAD, z), add(mul(F, f), mul(L, l)))
  // Body: a mound over the plan seen in the aerial, starting behind the neck.
  // [x, y, height]: high at the shoulders, low over the track on the south
  // side, running out at the tail; its skirt is uneven, as the roots are.
  const outline: V3[] = [[293.2, -186.6, 0.62], [287.6, -184.2, 0.98], [282.6, -185.2, 0.92], [279.5, -188, 0.84], [275, -192, 0.66], [271.6, -198.4, 0.42], [276.5, -200.2, 0.5], [283.5, -199, 0.72], [290.5, -199.4, 0.78], [297, -197.2, 0.7], [300.5, -193, 0.66], [297.6, -188.4, 0.6]]
  const cx = 286.4, cy = -191.8, NB = detail ? 36 : 18
  const lv: [number, number][] = detail ? [[1.03, 0], [0.98, 2.4], [0.92, 5], [0.82, 7.4], [0.66, 9.2], [0.4, 10.4]] : [[1.03, 0], [0.95, 4.6], [0.78, 8], [0.42, 10.4]]
  const heave = (t: number) => 1 + 0.09 * Math.sin(t * 5.1 + 0.6) + 0.07 * Math.sin(t * 9.7 + 2)
  /** A point on the mound: t runs round the outline (0 to 12), `sc` from the crown out. */
  const skin = (t: number, sc: number, z: number, lift = 0): V3 => {
    const N = outline.length, tt = ((t % N) + N) % N, i = Math.floor(tt), u = tt - i, q = mix(outline[i], outline[(i + 1) % N], u)
    return M([cx + (q[0] - cx) * sc, cy + (q[1] - cy) * sc], Math.max(0, z * (0.35 * (1 - Math.min(1, sc)) + q[2] * (0.65 + 0.35 * Math.min(1, sc))) * heave(tt) + lift))
  }
  const rings = lv.map(([sc, z], i) => Array.from({ length: NB }, (_, k) => skin((k / NB) * outline.length, sc * (1 + (i ? (k % 2 ? 0.05 : -0.05) : 0)), z)))
  const mid = M([cx, cy])
  for (let i = 0; i + 1 < rings.length; i++) for (let k = 0; k < NB; k++) {
    const j = (k + 1) % NB, m = sub(rings[i][k], mid), out: V3 = [m[0], m[1], 4]
    tri(wood, rings[i][k], rings[i][j], rings[i + 1][j], out)
    tri(wood, rings[i][k], rings[i + 1][j], rings[i + 1][k], out)
  }
  const crown = rings[rings.length - 1], apex = M([cx - 1, cy + 0.6], 9)
  for (let k = 0; k < NB; k++) tri(wood, crown[k], crown[(k + 1) % NB], apex, [0, 0, 1])
  // Thick roots twisting down over it at uneven heights: [start, twist, radius, lift].
  const roots: [number, number, number, number][] = [
    [1.3, 0.35, 1.25, 1.3], [3.1, -0.4, 1.35, 1], [4.5, 0.3, 1.2, 1.5], [8.3, -0.3, 1.2, 1.1], [2.3, 0.3, 0.95, 0.5],
    [0.5, 0.25, 0.9, 0.9], [3.8, 0.35, 0.8, 0.5], [5.4, -0.3, 1, 0.8], [6.7, 0.35, 0.95, 0.9], [9.5, 0.3, 0.9, 0.7], [1.9, -0.4, 0.75, 1.1], [2.8, 0.45, 0.7, 1.2],
  ]
  for (const [t, tw, rad, lift] of detail ? roots : roots.slice(0, 5)) {
    const st: [number, number, number][] = detail ? [[0.3, 10.2, 0.2], [0.55, 9.8, 1], [0.76, 8.2, 0.5], [0.92, 5, 0.9], [1.04, 2, 0.3], [1.16, 0, 0]] : [[0.3, 10, 0.3], [0.62, 9.4, 1], [0.9, 5.4, 0.7], [1.14, 0, 0]]
    limb(wood, st.map(([sc, z, l], i) => skin(t + tw * Math.sin(i * 1.7) + tw * i * 0.4, sc, z, l * lift * (detail ? 1 : 0.6))), st.map((_, i) => rad * (i ? (1.05 - (i / st.length) * 0.6) * (i % 2 ? 1.1 : 0.9) : 0.35)), detail ? 6 : 4)
  }

  // Head: a gaunt skull of wood, as rings of [f, l, z]. Half of the front is
  // given from the middle outwards and mirrored: heavy brow, sunk eye sockets, a
  // long bony nose, hollow cheeks, an upper jaw with a ragged edge, and the
  // open mouth cut back under it. `side` and `back` close the ring behind.
  const LS = [0, 0.65, 1.4, 2.4, 3.2]
  type Row = { z: number; f: number[]; dz?: number[]; w?: number; side: number; back: number }
  const brow = [-0.75, -0.5, 0, 0.45, 0.35]
  const rows: Row[] = [
    { z: 0, f: [-1.2, -1.2, -1.2, -1, 0.4], w: 0.8, side: 2.4, back: 2.6 },
    { z: 3.4, f: [-1.2, -1.2, -1.2, -1, 0.9], w: 0.85, side: 2.6, back: 2.8 },
    { z: 6.9, f: [-1, -1, -1, -0.8, 1.2], w: 0.95, side: 3.2, back: 3 },
    { z: 6.6, f: [3.7, 3.6, 3.3, 2.7, 1.5], dz: [-0.35, 0.25, -0.45, 0.25, -0.8], side: 3.4, back: 3.2 },
    { z: 7.5, f: [3.7, 3.7, 3.5, 2.9, 1.7], side: 3.5, back: 3.3 },
    { z: 8.4, f: [4.6, 3.9, 2.3, 1.9, 1.6], side: 3.4, back: 3.4 },
    { z: 9.2, f: [4.4, 3.7, 3.1, 3.1, 2], side: 3.6, back: 3.5 },
    { z: 9.8, f: [4, 3.1, 1.5, 1.7, 1.8], side: 3.6, back: 3.5 },
    { z: 11.1, f: [3.7, 2.9, 1.4, 1.6, 1.8], dz: brow, side: 3.6, back: 3.5 },
    { z: 11.4, f: [4.3, 4.5, 4.4, 3.8, 2.2], dz: brow, side: 3.8, back: 3.5 },
    { z: 12.6, f: [2.9, 3, 2.6, 2.3, 1.2], w: 0.92, side: 3.3, back: 3 },
    { z: 13.8, f: [1.4, 1.2, 1.2, 0.8, 0.1], w: 0.55, side: 1.8, back: 2 },
  ]
  const hr = rows.map(({ z, f, dz, w = 1, side, back }) => {
    const front = [...LS.keys()].map((i): V3 => [f[i], LS[i] * w, z + (dz?.[i] ?? 0)])
    const half: V3[] = [...front, [-1.2, side, z], [-back * 0.8, side * 0.7, z]]
    // From the middle of the face round by the giant's left: counter-clockwise from above.
    return [...half, [-back, 0, z] as V3, ...half.slice(1).reverse().map(([a, l, h]): V3 => [a, -l, h])].map((q) => at(...q))
  })
  const RN = hr[0].length
  for (let i = 0; i + 1 < hr.length; i++) for (let k = 0; k < RN; k++) {
    const j = (k + 1) % RN, [A, B, C, D] = [hr[i][k], hr[i][j], hr[i + 1][j], hr[i + 1][k]]
    const col = Math.min(k, RN - 1 - k) // the front column this face lies in, 0 at the middle
    const hollow = (i <= 2 && col <= 3) || ((i === 7 || i === 8) && (col === 1 || col === 2))
    const p = hollow ? dark : wood
    p.tri(A, B, C)
    p.tri(A, C, D)
  }
  const tp = hr[hr.length - 1]
  for (let k = 1; k + 1 < RN; k++) tri(wood, tp[0], tp[k], tp[k + 1], [0, 0, 1])
  for (const s of [1, -1]) {
    // Eyes, glowing deep under the brow, and the nostrils.
    beam(eyes, at(2, s * 0.95, 10.2), at(1.95, s * 1.95, 10.45), F, 0.9, 0.62, [], true)
    beam(dark, at(4, s * 0.5, 8.25), at(3.95, s * 0.6, 8.95), F, 0.5, 0.5, [], true)
    // The jaws: roots hanging from the cheeks either side of the mouth.
    limb(wood, [at(1.2, s * 3, 8), at(1.5, s * 3.1, 5), at(1.1, s * 2.7, 2.2), at(1.5, s * 2.6, 0)], [0.75, 0.8, 0.7, 0.9], detail ? 6 : 4)
  }

  const n = detail ? 7 : 5
  const pts = (...q: [number, number, number][]) => q.map((v) => at(...v))
  // Horns: the long one on the giant's left, swept back; the shorter on its right.
  limb(wood, pts([0.6, 1.5, 12.8], [0.2, 2.2, 15.4], [-1.4, 2.5, 17.6], [-2.4, 3, 19.6], [-5.6, 3.2, 21.8]), [0.95, 0.75, 0.6, 0.5, 0.28], n)
  limb(wood, pts([0.8, -1.7, 12.8], [0.9, -2.8, 15], [0.3, -2.7, 17], [-0.6, -2.4, 18.8]), [0.8, 0.55, 0.45, 0.25], n)
  // The raised hand behind the giant's left cheek: an arm and three fingers.
  limb(wood, pts([-3, 1.5, 7.5], [-3.2, 3.4, 10.4], [-3.8, 4, 13]), [1.7, 1.4, 1.1], n)
  limb(wood, pts([-3.7, 3.8, 12.4], [-5, 4.1, 14.8], [-7.6, 4.3, 15.4]), [0.9, 0.7, 0.35], n)
  limb(wood, pts([-3.7, 4.2, 12.2], [-5.4, 4.9, 13.4], [-8, 5, 13.7]), [0.9, 0.65, 0.35], n)
  limb(wood, pts([-3.4, 3.6, 12.4], [-3.2, 3.8, 14.8], [-4, 3.8, 16.4]), [0.8, 0.55, 0.3], n)
  // The gripping hand: an arm along the far side of the track, fingers over it.
  const g = (x: number, y: number, z: number): V3 => M([x, y], z)
  limb(wood, [g(299, -195, 3.5), g(303.4, -192, 5.5), g(305.6, -188.4, 7)], [2, 1.6, 1.4], n)
  limb(wood, [g(305.4, -188.6, 7), g(305.9, -186.9, 9.8), g(304.4, -185.6, 11), g(302.6, -185.4, 10.6)], [0.95, 0.85, 0.65, 0.4], n)
  limb(wood, [g(305.2, -189.4, 7), g(304.6, -189.2, 10.2), g(302.8, -188.2, 11.2), g(301, -187.6, 10.6)], [0.95, 0.8, 0.6, 0.35], n)
  if (detail) {
    limb(wood, [g(305.6, -187.6, 6.6), g(306.8, -185, 8.4), g(306, -183.4, 10)], [0.9, 0.7, 0.35], n)
    // Branches at the temples and crown, twigs on the horns.
    limb(wood, pts([0.5, 3.3, 11.6], [0.2, 4.4, 13], [0, 4.3, 14.6]), [0.5, 0.35, 0.18], 5)
    limb(wood, pts([0.8, -3.2, 11.6], [0.6, -4.3, 12.6], [0.7, -4.4, 14.6]), [0.5, 0.35, 0.18], 5)
    limb(wood, pts([0.9, -2.8, 15.6], [1.2, -3.6, 17], [1, -3.9, 17.8]), [0.35, 0.28, 0.15], 5)
    limb(wood, pts([-1.4, 2.5, 17.4], [-2.2, 1.6, 18.6], [-3, 1.5, 19.2]), [0.4, 0.28, 0.15], 5)
    for (const [f, l] of [[1.8, 0], [1.4, 1], [1.4, -1], [0.2, 0.4]]) limb(wood, pts([f, l, 13], [f + 0.2, l * 1.3, 14.4], [f - 0.3, l * 1.6, 15.2]), [0.5, 0.3, 0.12], 5)
    for (const s of [1, -1]) {
      // Brow ridges, cheekbones, teeth on the ragged edge, a beard of roots, and hair swept back over the neck.
      limb(wood, [at(4.3, s * 0.3, 10.8), at(4.6, s * 1.4, 11.7), at(3.5, s * 2.7, 12.3), at(1.6, s * 3.7, 12.9)], [0.35, 0.55, 0.5, 0.2], 6)
      limb(wood, [at(3.4, s * 1.1, 9.3), at(3, s * 2.4, 9.4), at(1.4, s * 3.6, 10.2), at(-1, s * 3.9, 10.8)], [0.2, 0.42, 0.45, 0.3], 6)
      for (const [l, z] of [[0.35, 5.7], [1, 5.9], [1.7, 5.5], [2.4, 5.6]]) limb(wood, [at(3.45 - l * 0.3, s * l, 7.2), at(3.5 - l * 0.3, s * l, z)], [0.32, 0.1], 5)
      for (const [f, l, z] of [[0.4, 3.5, 9], [-0.8, 3.6, 10], [-1.8, 3.3, 8.6]]) limb(wood, [at(f, s * l, z), at(f - 0.4, s * (l + 0.5), z - 3), at(f + 0.3, s * l, z - 6), at(f - 0.2, s * (l + 0.7), 0)], [0.55, 0.7, 0.5, 0.55], 5)
      limb(wood, [at(0.5, s * 2.6, 12.8), at(-2, s * 3.2, 12.4), at(-4.4, s * 3.1, 10.6), at(-6.6, s * 3.8, 8.6)], [0.4, 0.7, 0.75, 0.5], 6)
    }
    limb(wood, [at(4.1, 0, 10.9), at(4.65, 0, 9.4), at(4.8, 0, 8.3)], [0.3, 0.32, 0.4], 6)
  }
  // Neck and shoulders: two thick roots from the back of the skull to the mound.
  limb(wood, [at(-1.8, 1.2, 11.6), at(-4.4, 1.6, 9.6), at(-7, 2.6, 9.8), at(-9.6, 2.2, 7)], [1.5, 1.35, 1.7, 0.8], detail ? 7 : 5, true)
  limb(wood, [at(-1.8, -1.4, 10.8), at(-4.6, -1.8, 8.6), at(-7.2, -3.4, 8.8), at(-9.4, -5, 6.4)], [1.4, 1.25, 1.5, 0.7], detail ? 7 : 5, true)
  // The hollow the trains run through, from beside the neck to the tail.
  const run = frames.filter((f) => f.s >= HOLLOW[0] && f.s <= HOLLOW[1]), step = detail ? 3 : 10
  bore([wood], wood, dark, run.filter((_, i) => i % step === 0 || i === run.length - 1).filter((_, i, a) => i !== a.length - 2 || a.length < 3), [[-1.8, -1.15], [1.8, -1.15], [1.8, 1.6], [1, 2.5], [-1, 2.5], [-1.8, 1.6]], 0.4)
}

/** Nothing under the ground: raking legs and round limbs end flat on it. */
function level(...parts: Part[]) { for (const p of parts) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] = Math.max(0, p.pos[i]) }

// ---------------------------------------------------------------- build ----
const frames: TrackFrame[] = []
let DZ = 0
await buildCoaster({
  name: 'Colossos - Kampf der Giganten',
  out: '../models/heidepark-colossos.glb',
  origin: [9.8785, 53.0244],
  chain: CHAIN,
  anchor: ANCHOR,
  ground: { x0: 200, y0: -450, step: 300, rows: [[0, 0], [0, 0]], base: 69.8 },
  // Heights of the running surface above the ground; s along the chain.
  profile: [
    { name: 'station', s: 0, z: 3 },
    { name: 'foot of the lift', s: 14, z: 3, r: 14 },
    { name: 'lift crest', s: 99, z: 52.6, r: 16 },
    { name: 'end of the crest turn', s: 142, z: 49.8, r: 16, pitch: 61 },
    { name: 'first drop, foot', s: 191, z: 3.6, r: 26 },
    { name: 'first airtime hill', s: 250, z: 33.8 },
    { name: 'valley', s: 301, z: 3 },
    { name: 'second airtime hill', s: 350, z: 30.2 },
    { name: 'valley', s: 403, z: 2.4 },
    { name: 'turnaround', s: 454, z: 30.6, r: 26 },
    { name: 'valley', s: 520, z: 2.2, r: 30 },
    { name: 'floater hill', s: 577, z: 24.8, r: 42 },
    { name: 'valley', s: 638, z: 3.2 },
    { name: 'entry to the helix', s: 750, z: 19, r: 60 },
    { name: 'helix, first half lap', s: 795, z: 17.2, r: 200 },
    { name: 'helix, foot', s: 918, z: 3, r: 28 },
    { name: 'bunny hop 1', s: 951, z: 11.6, r: 16 },
    { name: 'valley', s: 977, z: 2.1, r: 16 },
    { name: 'bunny hop 2', s: 1005, z: 9.9, r: 16 },
    { name: 'valley', s: 1030, z: 2.2, r: 18 },
    { name: 'bunny hop 3, the Gigant', s: 1053, z: 8.6, r: 14 },
    { name: 'valley', s: 1077, z: 2.4, r: 20 },
    { name: 'last turn', s: 1111, z: 8.2 },
    { name: 'brakes', s: 1144, z: 3, r: 30 },
  ],
  lift: [14, 99],
  brakes: [{ from: 1150, to: 14, z: 3, head: 0.6 }],
  losses: [0.012, 0.0004],
  track: { W, RAIL: 0.4, DEPTH, SPINE: 2.2 },
  station: { ring: STATION, posts: [], roofZ: 5 },
  bents: [{ from: 0, to: 1221, at: [] }], // no tubular supports: the trestle is drawn below
  sampleDeg: 16,
  colours: { deck: [DECK.name, DECK.color], spine: 'deck', supports: [TIMBER.name, TIMBER.color], station: [WOOD.name, WOOD.color], stationRoof: [DARK.name, DARK.color] },
  supportR: [0.5, 0.6, 0.7],
  meta: { height: 52, trackLength: 1344 },
  // The kit's roof is only its flat slab, hidden under the station's hip roof, so its material is free for the Gigant's hollows.
  extras: (kit) => {
    const seen = new Set<number>()
    for (let s = 0; s < 1240; s += 0.5) {
      const q = kit.at(s)
      if (!seen.has(q.s)) { seen.add(q.s); frames.push(q) }
    }
    frames.sort((a, b) => a.s - b.s)
    const window = new Part(), eyes = new Part()
    trestle(kit.parts.supports, frames, false)
    station({ roof: kit.parts.deck, wood: kit.parts.stone, timber: kit.parts.supports, deck: kit.parts.deck, window }, false)
    gigant(kit.parts.stone, kit.parts.roof, eyes, false)
    level(kit.parts.supports, kit.parts.stone)
    return [{ part: window, material: PALETTE.window }, { part: eyes, material: EYES }]
  },
})

// --------------------------------------------------------------- train -----
const YELLOW = finish('colossos-yellow', 0xdfa01d), SEAT = finish('colossos-seat', 0x26272a)
/** Metres from one car to the next. */
const PITCH = 2.9
/**
 * The train: five cars of three rows of two, a yellow tub with a brown board
 * along each side and black seats, each row 0.1 m over the one before it; the
 * first has a flat, leaning front. Kept to 60 triangles a car: the trestle
 * leaves about 300 of the model's 40,000. x forward, y left, z up from the rails.
 */
function trainCars(): CarParts[] {
  const make = (first: boolean): CarParts => {
    const yellow = new Part(), seat = new Part(), wood = new Part()
    slab(yellow, [0, 0, 0.56], [1.38, 0, 0], [0, 0.74, 0], [0, 0, 0.26], 'd')
    slab(seat, [0, 0, 0.16], [1.2, 0, 0], [0, 0.7, 0], [0, 0, 0.15], 'aAdD') // the wheels, one dark line a side
    for (const s of [1, -1]) poly(wood, [[1.3, s * 0.75, 0.38], [1.3, s * 0.75, 0.64], [-1.3, s * 0.75, 0.64], [-1.3, s * 0.75, 0.38]], [0, s, 0])
    for (const i of [0, 1, 2]) {
      const x = 0.9 - 0.92 * i, h = 0.1 * i
      // The seats' backs, their cushions and the lap bars.
      slab(seat, [x - 0.33, 0, 1.12 + h], [0.08, 0, 0], [0, 0.64, 0], [-0.07, 0, 0.3], 'd')
      poly(seat, [[x - 0.28, 0.64, 0.9 + h], [x - 0.28, -0.64, 0.9 + h], [x + 0.24, -0.64, 0.92 + h], [x + 0.24, 0.64, 0.92 + h]], [0, 0, 1])
      poly(yellow, [[x + 0.06, 0.6, 1.16 + h], [x + 0.06, -0.6, 1.16 + h], [x + 0.17, -0.6, 1.08 + h], [x + 0.17, 0.6, 1.08 + h]], [0.6, 0, 1])
    }
    if (first) poly(yellow, [[1.46, 0.78, 0.3], [1.46, -0.78, 0.3], [1.38, -0.78, 1.14], [1.38, 0.78, 1.14]], [1, 0, 0.1], true)
    return [{ part: yellow, material: YELLOW }, { part: seat, material: SEAT }, { part: wood, material: WOOD }]
  }
  const first = make(true), rest = make(false)
  return Array.from({ length: 5 }, (_, i) => (i ? rest : first))
}

// ------------------------------------------------------------ detail GLB ---
{
  const deck = new Part(), timber = new Part(), wood = new Part(), dark = new Part(), window = new Part(), eyes = new Part()
  detailTrack(deck, timber, frames)
  trestle(timber, frames, true)
  station({ roof: deck, wood, timber, deck, window }, true)
  // The eaves' edge and soffit, which the kit draws for the low model; the soffit, and the edge of the two ends the track runs through, lie at 4.93 m, over the seats' tops (4.84).
  const ring = STATION.map((q) => M(q)), c = M([325.1, -122.6])
  ring.forEach((a, i) => { const b = ring[(i + 1) % 4], m = mix(a, b, 0.5); const low = i % 2 ? 4.93 : 4.7; face(wood, [[a[0], a[1], low], [b[0], b[1], low], [b[0], b[1], 5], [a[0], a[1], 5]], [m[0] - c[0], m[1] - c[1], 0]) })
  face(wood, ring.map((q) => [q[0], q[1], 4.93] as V3), [0, 0, -1])
  gigant(wood, dark, eyes, true)
  level(timber, wood)
  const parts = [
    { part: deck, material: DECK }, { part: timber, material: TIMBER }, { part: wood, material: WOOD },
    { part: dark, material: DARK }, { part: window, material: PALETTE.window }, { part: eyes, material: EYES },
  ]
  // The rails' tops stand 0.22 m over the frames (`detailTrack`).
  const L = measured(frames, 0.22), at = (x: number, y: number, z: number) => nearest(L, [x, y, z]).s
  const run = train(L, trainCars(), { start: 0, lift: at(-2.7, 111.3, 3), crest: at(65.9, 163.1, 52.6), brake: at(-76, 60.2, 3), creep: 3, chain: 3.5, losses: [0.012, 0.0004], dwell: 10 }, { pitch: PITCH, base: 1.9, off: 0.05, twist: 1.5 })
  console.log(run.report)
  const triangles = parts.reduce((s, { part }) => s + part.triangles, 0) + run.nodes!.reduce((s, q) => s + q.parts.reduce((k, c) => k + c.part.triangles, 0), 0)
  console.log('detail:', parts.map(({ part, material }) => `${material.name} ${part.triangles}`).join(', '))
  if (triangles > 40000) throw new Error(`detail triangle budget exceeded: ${triangles}`)
  const glb = writeGlb('Colossos - Kampf der Giganten', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor',
    bearing: 0, elevation: 0, height: 52, trackLength: 1344,
  }, run)
  if (glb.length > 1_500_000) throw new Error(`detail file budget exceeded: ${glb.length}`)
  const out = new URL('../models/heidepark-colossos.detail.glb', import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}
