/**
 * Mountain Gliders, Carowinds: procedural, CC0-1.0.
 * bun generators/carowinds-mountain-gliders.ts
 * writes models/carowinds-mountain-gliders.glb and models/carowinds-mountain-gliders.detail.glb
 *
 * Map frame: x east, y north, z up, metres; bearing 0. The origin is the
 * ride's axis. A Bisch-Rocco Flying Scooters of 1940 (Coney Island, Ohio, then
 * Kings Island; at Carowinds since 2005, here since 2019): ten latticed arms on
 * a painted pyramid, and ten tubs between two canvas-and-ply wings, whose
 * riders steer with the front one. Drawn at rest, loading.
 *
 * Measured
 * - Lidar USGS_LPC_SC_Northern_D24 (9 December 2024, public domain), with the
 *   ride parked: axis; ten arms (phase 7.6 degrees, coherence 0.93); both chords
 *   (upper 6.2 m at the mast to 7.7 m at the tip, 8.1 m out; lower from 4.5 m);
 *   the pyramid (square, turned 34 degrees, half 2.70 m less 0.58 per metre of
 *   height); the cars, which hang half-way between two tips, 7.65 m out, 3 m
 *   long, up to 1.95 m; the roofs of the queue and both booths, each a plane.
 * - The camera of photo 53007067540 was fitted to the arms' tips, the pyramid
 *   and the booth (6 px of 1024): it places the sign, its size (1.8 m wide) and
 *   its turn, and gives the booth's walls.
 * - OSM (ODbL): the queue roof (way/888031924) and south booth (way/888032283).
 * - Published (the park's page): the cars fly up to 28 ft.
 *
 * Photos (evidence)
 * - Jeremy Thompson, Carowinds, 14 June 2023, Flickr 53007067540, CC BY 2.0:
 *   the ride from the north-west, running.
 * - Stills of two CC BY videos: "Blue Ridge Junction at Carowinds Opening Day
 *   2021" (C0vjf8BNPj0: cars, wings, pyramid, sign) and "Carowinds New Mountain
 *   Gliders 2019" (lrpNdCqQxHc: the sign's artwork, from which the letters are
 *   traced).
 * - NC OneMap and NAIP (28 April and 23 June 2025): roofs, and that it stands.
 *
 * Odd cars have copper tubs, even ones plum, each with roundels to match (green
 * and blue). Their numbers are left out: 0.3 m high, lost at any zoom.
 *
 * Estimated: the painted hills on the two faces of the pyramid no photo shows
 * (they repeat the front); the south booth's walls (as the north-west one); the
 * tubs' inner form. The second name sign of 2021, by the fence, is left out: no
 * photo places it.
 *
 * Night: white bulbs run in two rows under every arm and down the pyramid's
 * corners (both are plain in the photos). No open night photo was found.
 *
 * It moves (see "Animation" in STYLE.md), in the close-up model only: a 60 s
 * loop from the loading pose and back. The head with its arms is a node on the
 * axis and turns counter-clockwise, the way the cars face; each car is a node
 * on the line between its two arm tips, and swings out about that line as far as
 * its speed flings it. Known: the direction, and that the ride was sold as a 35
 * mph one (Coasterpedia); a new one by Larson turns at 10 a minute at most.
 * Estimated: 8.8 turns a minute, which hangs the cables at 47 degrees, as in photo
 * 53007067540, and takes the cars round at 26 mph; the ride is cut short. The
 * riders steer, and the cars in the photo fly at different heights, so each
 * glides up and down by up to 5 degrees in its own time. The 28 ft of the park's
 * page is what a skilled rider reaches; these cars stay lower. No bare
 * metal: everything is painted. Left out: fences, gates, planting, riders.
 */
import { Part, axisAngle, sub, writeGlb, type ChannelSpec, type NodeSpec, type Quat, type V3 } from './mesh'
import { finish } from './palette'
import { P, TAU, add, bar, deg, hoop, lathe, mul, poly, prism, setRotations, unit } from './carowinds-windseeker'
import { cutout } from './carowinds-fury-325'
import { both, flungOut, keyTimes, pace, topRate, turned, type Run } from './ride-motion'

/**
 * Height (NAVD88) of y = 0 and the ride's floor above it. The map's terrain is
 * older than the ride's level pad (196.05 m in the 2024 lidar): it lies at the
 * pad's height in the north and falls 1.5 m to the south, so the footing, walls
 * and posts run on down to its lowest ground.
 */
const DATUM = 194.45, G = 196.05 - DATUM
const O = [70.45, -165.55]                      // the axis in the lidar's park frame; OSM is 0.55 m north of it
const W = (x: number, y: number, z: number): V3 => [x - O[0], y - O[1], z + G]
const N = 10, STEP = TAU / N, PHASE = deg(7.55)
const TIP = 8.1, TIP_Z = 7.68                   // over the floor
const MID = TIP * Math.cos(STEP / 2), HALF = TIP * Math.sin(STEP / 2)

const M = {
  frame: finish('frame-blue', 0x93c3d9),        // arms, mast; sky on the pyramid
  cream: finish('wing-cream', 0xf0e2b6),        // wings, letters, queue roof
  copper: finish('tub-copper', 0xbf6a35),       // odd tubs
  plum: finish('tub-plum', 0x64313f),           // even tubs, the pyramid's boards, the sign
  ridge: finish('ridge-blue', 0x4c86b5),        // painted ridges, even roundels
  neon: finish('neon-bulbs', 0xfbf6e6),
  patch: finish('wing-patch', 0xdcbb84),
  green: finish('hill-green', 0x6fa58a),
  roundel: finish('roundel-green', 0x2f7257),
  timber: finish('booth-timber', 0xa5734a),
  red: finish('roof-red', 0xb9594f),
  white: finish('roof-white', 0xf3f2ec),        // queue roof, painted clouds, bulb strips
}
type K = keyof typeof M
type Set = Record<K, Part>
const newSet = () => Object.fromEntries(Object.keys(M).map((k) => [k, new Part()])) as Set
/** The low model keeps six. */
const LOW: Partial<Record<K, K>> = { patch: 'cream', green: 'ridge', roundel: 'ridge', timber: 'copper', red: 'copper', white: 'cream' }

type Pt = [number, number]
const mix = (a: V3, b: V3, t: number): V3 => add(mul(a, 1 - t), mul(b, t))
/** Bulbs along a line: flat diamonds facing `out`. */
function bulbs(p: Part, a: V3, b: V3, out: V3, n: number, r: number) {
  const d = unit(sub(b, a)), s = unit([d[1] * out[2] - d[2] * out[1], d[2] * out[0] - d[0] * out[2], d[0] * out[1] - d[1] * out[0]])
  for (let i = 0; i < n; i++) { const c = mix(a, b, (i + 0.5) / n); poly(p, [add(c, mul(d, r)), add(c, mul(s, r)), add(c, mul(d, -r)), add(c, mul(s, -r))], out) }
}

// -------------------------------------------------------------- pyramid ----
const PYR = 3.62                                // its top
function pyramid(S: Set, detail: boolean) {
  const half = (z: number) => 2.7 - 0.58 * z
  for (let k = 0; k < 4; k++) {
    const a = deg(34 + 90 * k), o: V3 = [Math.cos(a), Math.sin(a), 0], t: V3 = [-o[1], o[0], 0], out = unit([o[0], o[1], 0.58])
    /** u from -1 to 1 across the face at height z over the floor, `w` proud of it. */
    const at = (u: number, z: number, w = 0): V3 => add(add(mul(o, half(z)), mul(t, half(z) * u)), add([0, 0, z + G], mul(out, w)))
    const face = (p: Part, ring: Pt[], w: number) => poly(p, ring.map(([u, z]) => at(u, z, w)), out)
    poly(S.plum, [at(-1, 0), at(1, 0), at(1, PYR), at(-1, PYR)], out)
    poly(S.white, [at(-1, 0), at(1, 0), [at(1, 0)[0], at(1, 0)[1], 0], [at(-1, 0)[0], at(-1, 0)[1], 0]], o)   // a plain footing, down to the map's ground
    const e = (z: number) => 1 - 0.24 / half(z)   // the boards keep their width as the face narrows
    const band = (z0: number, z1: number): Pt[] => [[-e(z0), z0], [e(z0), z0], [e(z1), z1], [-e(z1), z1]]
    const B = 0.16, T = 3.4
    face(S.frame, band(B, T), 0.02)
    // far ridge, near ridge, hills; each a row of crests cut off at the boards
    const range = (p: Part, crest: Pt[], w: number, foot = B) => { for (let i = 0; i < crest.length - 1; i++) { const [u0, z0] = crest[i], [u1, z1] = crest[i + 1]; face(p, [[u0 * e(foot), foot], [u1 * e(foot), foot], [u1 * e(z1), z1], [u0 * e(z0), z0]], w) } }
    if (detail) {
      face(S.white, [[-0.5, 2.18], [0.55, 2.14], [0.62, 2.3], [0.3, 2.44], [-0.05, 2.36], [-0.36, 2.4]], 0.03)
      range(S.ridge, [[-1, 1.5], [-0.62, 1.86], [-0.25, 1.62], [0.15, 1.98], [0.55, 1.66], [1, 1.82]], 0.035)
      range(S.frame, [[-1, 1.28], [-0.4, 1.46], [0.2, 1.3], [0.7, 1.5], [1, 1.36]], 0.045)
      range(S.ridge, [[-1, 1.02], [-0.5, 1.24], [0.1, 1.04], [0.6, 1.22], [1, 1.05]], 0.055)
      range(S.green, [[-1, 1.0], [-0.72, 1.04], [-0.3, 0.8], [0.2, 0.66], [0.7, 0.82], [1, 0.74]], 0.065)
      for (const [u, h] of [[0.34, 0.9], [0.5, 0.7], [0.72, 0.8]] as Pt[]) face(S.roundel, [[u - 0.075, 0.3], [u + 0.075, 0.3], [u, 0.3 + h]], 0.075)
    } else {
      range(S.ridge, [[-1, 1.45], [-0.45, 1.85], [0, 1.5], [0.45, 1.9], [1, 1.5]], 0.04)
      range(S.frame, [[-1, 1.0], [-0.4, 0.8], [0.3, 1.1], [1, 0.8]], 0.06)
    }
    // the corner's bulbs, on this face's side of both boards
    for (const s of [-1, 1]) {
      const p = (z: number, f: number): V3 => at(s * (1 - f / half(z)), z, 0.025)
      if (detail) {
        poly(S.white, [p(0.1, 0.02), p(0.1, 0.09), p(3.55, 0.09), p(3.55, 0.02)], out)
        bulbs(S.neon, add(p(0.1, 0.055), mul(out, 0.01)), add(p(3.55, 0.055), mul(out, 0.01)), out, 22, 0.045)
      } else poly(S.neon, [p(0.1, 0.01), p(0.1, 0.11), p(3.55, 0.11), p(3.55, 0.01)], out)
    }
  }
}

// ----------------------------------------------------------------- head ----
/** Mast and arms, authored about the axis at the floor's height. */
function head(S: Set, detail: boolean) {
  const k = detail ? 12 : 6
  lathe([[0.46, 3.55], [0.46, 3.72], [0.3, 3.78], [0.3, 4.3]], () => S.plum, k)
  lathe([[0.3, 4.28], [0.62, 4.32], [0.62, 4.42], [0.33, 4.5], [0.33, 6.22], [0, 6.24]], () => S.frame, k)
  const top = (r: number): V3 => [r, 0, 6.17 + (TIP_Z - 6.17) * (r / TIP)], low = (r: number): V3 => [r, 0, 4.4 + (TIP_Z - 0.06 - 4.4) * (r / TIP)]
  const posts = detail ? [0.7, 1.5, 2.45, 3.55, 4.8, 6.3] : [1.9, 4.2]
  for (let i = 0; i < N; i++) {
    const a = PHASE + i * STEP, c = Math.cos(a), s = Math.sin(a), at = ([x, y, z]: V3): V3 => [x * c - y * s, x * s + y * c, z], sides = detail ? 4 : 3
    bar(S.frame, at(top(0.3)), at(top(TIP)), detail ? 0.045 : 0.075, sides)
    bar(S.frame, at(low(0.3)), at(low(TIP)), detail ? 0.055 : 0.085, sides)
    posts.forEach((r, j) => {
      bar(S.frame, at(low(r)), at(top(r)), detail ? 0.028 : 0.05, 3)
      const n = posts[j + 1]
      if (n) bar(S.frame, at(top(r)), at(low(n)), detail ? 0.024 : 0.045, 3)
    })
    // the strip of bulbs under the lower chord
    const w = detail ? 0.08 : 0.12, d = unit(sub(low(TIP), low(0))), dn: V3 = [d[2], 0, -d[0]], q = (r: number, y: number, h: number): V3 => at(add([low(r)[0], y, low(r)[2]], mul(dn, h)))
    const down = at(dn)
    poly(detail ? S.white : S.neon, [q(0.9, -w, 0.08), q(0.9, w, 0.08), q(7.9, w, 0.08), q(7.9, -w, 0.08)], down)
    poly(detail ? S.white : S.neon, [q(0.9, -w, 0.07), q(0.9, w, 0.07), q(7.9, w, 0.07), q(7.9, -w, 0.07)], mul(down, -1))
    if (detail) {
      for (const y of [-0.115, 0.115]) for (const v of [1, -1]) bulbs(S.neon, q(0.95, y, 0.09), q(7.85, y, 0.09), mul(down, v), 17, 0.055)
      prism(S.plum, [at([TIP - 0.12, -0.08, TIP_Z - 0.12]), at([TIP + 0.1, -0.08, TIP_Z - 0.12]), at([TIP + 0.1, 0.08, TIP_Z - 0.12]), at([TIP - 0.12, 0.08, TIP_Z - 0.12])], [at([TIP - 0.12, -0.08, TIP_Z + 0.1]), at([TIP + 0.1, -0.08, TIP_Z + 0.1]), at([TIP + 0.1, 0.08, TIP_Z + 0.1]), at([TIP - 0.12, 0.08, TIP_Z + 0.1])])
    }
  }
  // the stays that tie each arm to its neighbours
  if (detail) for (const [r, z] of [[TIP, TIP_Z], [4.8, top(4.8)[2]]]) hoop(S.frame, r, z, 0.018, N, 3, PHASE)
}

// ------------------------------------------------------------------ car ----
/**
 * A car hanging from the middle of the line between two arm tips; +x is out,
 * +y the way it flies (counter-clockwise from above).
 */
function car(S: Set, tub: K, disc: K, detail: boolean) {
  const z = (h: number) => h - TIP_Z
  const c = S[tub]
  // tub: seat back, sill and cowl on one keel, with the way in between
  const plan = (y0: number, y1: number, w0: number, w1: number, h: number): V3[] => [[-w0, y0, z(h)], [w0, y0, z(h)], [w1, y1, z(h)], [-w1, y1, z(h)]]
  if (detail) {
    prism(c, plan(-0.5, 0.02, 0.32, 0.45, 0.34), plan(-0.56, 0.02, 0.32, 0.45, 1.0))
    prism(c, plan(0.02, 0.38, 0.45, 0.45, 0.34), plan(0.02, 0.38, 0.45, 0.45, 0.58), 'a')
    prism(c, plan(0.38, 0.8, 0.45, 0.3, 0.34), plan(0.38, 0.86, 0.45, 0.3, 0.95))
    poly(S.patch, [[-0.36, -0.3, z(0.72)], [0.36, -0.3, z(0.72)], [0.36, 0.02, z(0.72)], [-0.36, 0.02, z(0.72)]].map(([x, y, h]): V3 => [x, y + 0.33, h]), [0, 0, 1])
  } else prism(c, plan(-0.5, 0.82, 0.38, 0.38, 0.34), plan(-0.54, 0.86, 0.38, 0.38, 0.92))
  // the wings: upright plates on the centre line
  const rear: Pt[] = detail ? [[-0.38, 0.46], [-0.42, 1.92], [-0.85, 1.87], [-1.25, 1.68], [-1.5, 1.36], [-1.56, 1.05], [-1.42, 0.76], [-1.1, 0.54], [-0.75, 0.45]] : [[-0.38, 0.46], [-0.42, 1.92], [-1.0, 1.82], [-1.5, 1.35], [-1.5, 0.85], [-1.0, 0.5]]
  const front: Pt[] = detail ? [[0.45, 0.92], [0.24, 1.94], [0.7, 1.9], [1.12, 1.72], [1.42, 1.42], [1.54, 1.08], [1.44, 0.76], [1.18, 0.54], [0.88, 0.46]] : [[0.5, 0.8], [0.24, 1.94], [0.8, 1.88], [1.42, 1.42], [1.5, 0.9], [1.0, 0.48]]
  const w = detail ? 0.035 : 0.04
  const plate = (r: Pt[]) => prism(S.cream, r.map(([y, h]): V3 => [-w, y, z(h)]), r.map(([y, h]): V3 => [w, y, z(h)]))
  plate(rear); plate(front)
  for (const s of [-1, 1]) {
    const on = (p: Part, r: Pt[], d: number) => poly(p, r.map(([y, h]): V3 => [s * (w + d), y, z(h)]), [s, 0, 0])
    const n = detail ? 14 : 6, R = 0.33, cy = 0.86, ch = 1.32
    if (detail) {
      on(S.patch, [[-0.41, 1.5], [-0.42, 1.9], [-0.85, 1.85], [-0.85, 1.5]], 0.005)
      on(S.patch, [[-0.95, 0.5], [-0.95, 0.95], [-1.42, 0.95], [-1.4, 0.77], [-1.1, 0.55]], 0.005)
      on(S.patch, [[1.12, 0.98], [1.12, 1.7], [1.4, 1.42], [1.51, 1.08], [1.5, 0.98]], 0.005)
      on(S.white, [[0.32, 1.66], [0.26, 1.92], [0.66, 1.88], [0.66, 1.66]], 0.005)
      on(S[disc], [[cy - 0.62, ch + 0.07], [cy + 0.62, ch + 0.07], [cy + 0.52, ch - 0.09], [cy - 0.52, ch - 0.09]], 0.008)
      on(S.cream, Array.from({ length: n }, (_, i): Pt => [cy + (R + 0.035) * Math.cos((i / n) * TAU), ch + (R + 0.035) * Math.sin((i / n) * TAU)]), 0.012)
      on(S.roundel, [[-0.62, 0.86], [-1.3, 0.86], [-1.3, 0.98], [-0.62, 0.98]], 0.008)
    }
    on(S[disc], Array.from({ length: n }, (_, i): Pt => [cy + R * Math.cos((i / n) * TAU), ch + R * Math.sin((i / n) * TAU)]), 0.018)
  }
  // the hanger and the bars that hold the wings' tops
  prism(c, [[-0.1, -0.11, z(1.98)], [0.1, -0.11, z(1.98)], [0.1, 0.11, z(1.98)], [-0.1, 0.11, z(1.98)]], [[-0.13, -0.19, z(2.32)], [0.13, -0.19, z(2.32)], [0.13, 0.19, z(2.32)], [-0.13, 0.19, z(2.32)]])
  if (detail) for (const x of [-0.1, 0.1]) {
    bar(c, [x, -0.12, z(2.2)], [0, -1.05, z(1.86)], 0.025, 3)
    bar(c, [x, 0.12, z(2.2)], [0, 0.72, z(1.93)], 0.025, 3)
    bar(c, [x * 3.4, -0.3, z(0.95)], [x, -0.05, z(2.0)], 0.022, 3)      // the stays down to the seat back
  } else bar(c, [0, -0.6, z(1.98)], [0, 0.6, z(1.98)], 0.04, 3)
  // the cables to both arm tips
  for (const s of [-1, 1]) for (const x of detail ? [-0.11, 0.11] : [0]) bar(S.frame, [x, s * 0.17, z(2.3)], [x * 0.5 + TIP * Math.cos(STEP / 2) - MID, s * (HALF - 0.03), 0], detail ? 0.016 : 0.03, 3)
}

// ------------------------------------------------------- booths and queue ----
function site(S: Set, detail: boolean) {
  /** A timber booth under a lean-to roof of red sheet: `c` its roof corners in order, `z` their heights. */
  const booth = (c: V3[], open: number) => {
    const m = mul(c.reduce(add, [0, 0, 0] as V3), 0.25), ins = c.map((p): V3 => [m[0] + (p[0] - m[0]) * 0.84, m[1] + (p[1] - m[1]) * 0.84, m[2] + (p[2] - m[2]) * 0.84 - 0.1])
    prism(S.timber, ins.map(([x, y]): V3 => [x, y, 0]), ins, 'ab')
    prism(S.red, c.map((p) => add(p, [0, 0, -0.1])), c)
    for (let i = 0; i < 4; i++) {
      const a = ins[i], b = ins[(i + 1) % 4], l = Math.hypot(b[0] - a[0], b[1] - a[1]), o: V3 = [(b[1] - a[1]) / l, (a[0] - b[0]) / l, 0]
      const g = (u: number, h: number, w: number): V3 => add([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, h + G], mul(o, w))
      if (i === open) poly(S.plum, [g(0.18, 0.95, 0.02), g(0.94, 0.95, 0.02), g(0.94, 2.05, 0.02), g(0.18, 2.05, 0.02)], o)   // the hatch
      if (detail && i === open) {                 // a barn lamp over the hatch
        const h = g(0.55, 2.32, 0.24)
        bar(S.plum, g(0.55, 2.5, 0), add(h, [0, 0, 0.12]), 0.02, 3)
        prism(S.plum, [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => add(h, [x * 0.13, y * 0.13, 0])), [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => add(h, [x * 0.04, y * 0.04, 0.13])))
        prism(S.neon, [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => add(h, [x * 0.05, y * 0.05, -0.07])), [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => add(h, [x * 0.05, y * 0.05, 0])))
      }
    }
    if (detail) for (let j = 1; j < 9; j++) {      // the sheet's ribs, down the slope
      const level = Math.abs(c[0][2] - c[1][2]) < Math.abs(c[1][2] - c[2][2]), [p, q, r, s] = level ? c : [c[1], c[2], c[3], c[0]], u0 = mix(p, q, j / 9), u1 = mix(s, r, j / 9)
      bar(S.red, add(u0, [0, 0, 0.01]), add(u1, [0, 0, 0.01]), 0.02, 3)
    }
  }
  const nw = (x: number, y: number) => W(x, y, 2.807 + 0.178 * (x - 55.7) - 0.194 * (y + 152.7))
  booth([nw(55.7, -152.7), nw(57.5, -154.5), nw(59.1, -153), nw(57.4, -151.1)], 0)
  const so = (x: number, y: number) => W(x, y, 2.784 - 0.03 * (x - 71.4) + 0.228 * (y + 185.8))
  booth([so(71.62, -185.72), so(73.98, -185.5), so(73.68, -182.45), so(71.36, -182.66)], 3)
  // the queue's white roof, higher at the back, on timber posts; 0.4 m east of OSM in the lidar
  const back: Pt[] = [[56.19, -180.78], [60.49, -183.99], [63.33, -185.36], [67.13, -185.95], [69.29, -186.24]]
  const fore: Pt[] = [[59.22, -177.25], [61.76, -179.21], [64.89, -180.88], [67.62, -181.46], [69.38, -181.37]]
  const q = ([x, y]: Pt, d = 0): V3 => W(x + 0.4, y, 3.213 - 0.078 * (x + 0.4 - 56.19) - 0.183 * (y + 180.78) + d)
  for (let i = 0; i < 4; i++) {
    const r = [back[i], back[i + 1], fore[i + 1], fore[i]]
    poly(S.white, r.map((p) => q(p)), [0, 0, 1])
    poly(S.white, r.map((p) => q(p, -0.16)), [0, 0, -1])
  }
  const edge: Pt[] = [...back, ...[...fore].reverse()]
  edge.forEach((a, i) => { const b = edge[(i + 1) % edge.length]; poly(S.timber, [q(a), q(b), q(b, -0.2), q(a, -0.2)], [a[1] - b[1], b[0] - a[0], 0].map((v) => -v) as V3) })
  for (const row of [back, fore]) row.forEach((p, i) => {
    if (!detail && i % 2) return
    const o = row === back ? fore[i] : back[i], t: Pt = [p[0] + (o[0] - p[0]) * 0.07, p[1] + (o[1] - p[1]) * 0.07], h = q(t, -0.16)
    bar(S.timber, [h[0], h[1], 0], h, 0.08, detail ? 4 : 3)
  })
}

// ----------------------------------------------------------------- sign ----
// Traced from the sign's artwork (1280 px still): letters, each an outline and its counters.
const FINE: Pt[][][] = [
  [[[238,133],[243,133],[250,144],[247,154],[251,161],[265,163],[270,275],[253,275],[250,286],[241,287],[230,218],[223,213],[196,271],[187,273],[185,263],[180,262],[185,274],[183,284],[176,278],[161,236],[155,234],[147,284],[136,275],[130,289],[121,293],[124,228],[140,164],[155,154],[175,158],[180,217],[182,225],[188,227],[217,150]]],
  [[[358,140],[382,142],[379,149],[388,158],[374,162],[378,173],[391,172],[407,159],[414,163],[421,182],[419,216],[405,245],[377,274],[353,286],[320,289],[306,274],[296,279],[282,262],[276,239],[279,213],[289,190],[313,161],[334,147]],[[354,177],[371,179],[384,189],[390,205],[389,221],[379,242],[365,256],[347,264],[329,264],[310,249],[308,219],[318,199],[331,186]]],
  [[[521,141],[540,151],[547,142],[552,145],[523,261],[507,276],[486,284],[460,285],[439,278],[425,258],[439,160],[450,158],[459,166],[466,154],[484,154],[461,233],[465,249],[483,252],[498,236],[507,147]]],
  [[[650,141],[657,143],[657,154],[662,154],[667,144],[674,154],[657,269],[646,264],[639,276],[629,280],[588,227],[574,270],[566,266],[557,277],[549,278],[553,215],[565,147],[582,145],[589,153],[596,144],[604,143],[621,201],[630,212],[637,157]]],
  [[[780,136],[792,143],[792,149],[781,156],[788,163],[787,169],[753,175],[725,283],[707,276],[700,284],[709,184],[683,184],[688,154]]],
  [[[834,131],[860,136],[866,158],[876,162],[876,216],[884,223],[873,249],[873,274],[861,284],[844,284],[840,249],[831,246],[803,252],[790,277],[780,282],[772,277],[763,286],[768,256],[802,157],[815,140]],[[832,175],[837,175],[839,181],[839,219],[819,226],[815,219]]],
  [[[917,143],[923,145],[926,160],[937,144],[945,144],[948,154],[924,285],[919,287],[915,274],[910,273],[905,289],[899,289],[904,151]]],
  [[[1068,141],[1077,155],[1067,211],[1064,271],[1050,268],[1047,278],[1039,282],[1001,235],[992,230],[981,273],[967,274],[963,268],[961,275],[965,279],[956,284],[957,228],[966,152],[983,147],[986,154],[991,154],[1004,144],[1025,204],[1035,213],[1039,157],[1051,142],[1058,144],[1058,153],[1063,155]]],
  [[[106,347],[257,349],[257,385],[229,385],[221,371],[195,371],[189,375],[189,478],[195,483],[226,479],[227,449],[223,441],[212,436],[214,416],[258,415],[260,509],[175,509],[156,498],[152,485],[152,391],[147,386],[118,380],[106,362]]],
  [[[291,348],[345,350],[347,369],[335,380],[337,479],[343,483],[364,482],[369,453],[399,453],[399,509],[288,508],[287,486],[299,477],[300,378],[289,369]]],
  [[[425,348],[479,350],[480,369],[470,378],[470,403],[471,477],[481,484],[480,509],[422,507],[422,485],[434,477],[435,378],[423,369]]],
  [[[509,348],[597,348],[622,358],[628,381],[628,485],[618,503],[603,509],[507,509],[506,485],[518,475],[519,380],[507,369]],[[560,371],[586,371],[592,377],[591,478],[585,483],[561,483],[555,478],[554,377]]],
  [[[658,348],[767,350],[767,390],[741,390],[739,375],[732,371],[703,375],[704,412],[739,417],[737,436],[704,440],[703,478],[709,483],[733,483],[739,478],[740,462],[768,461],[769,509],[654,507],[654,485],[666,476],[667,379],[655,369]]],
  [[[797,348],[891,348],[911,358],[916,377],[915,406],[895,429],[914,444],[917,478],[928,485],[926,509],[888,509],[881,505],[879,444],[874,439],[848,439],[843,443],[840,509],[793,507],[793,485],[805,478],[806,378],[794,368]],[[849,371],[879,375],[880,407],[876,416],[849,417],[843,413],[841,379]]],
  [[[988,348],[1086,349],[1079,372],[1060,385],[1023,386],[1013,371],[988,371],[981,377],[984,412],[1036,415],[1053,428],[1055,488],[1049,501],[1036,508],[948,508],[950,466],[979,466],[988,483],[1012,483],[1018,478],[1016,440],[960,436],[951,429],[946,416],[951,358],[961,350]]],
]
const COARSE: Pt[][][] = [
  [[[238,133],[251,161],[265,163],[270,275],[241,287],[223,213],[196,271],[180,262],[183,284],[155,234],[147,284],[136,275],[121,293],[140,164],[175,158],[188,227],[217,150]]],
  [[[358,140],[382,142],[378,173],[414,163],[419,216],[377,274],[320,289],[282,262],[279,213],[313,161]],[[354,177],[384,189],[389,221],[365,256],[329,264],[310,249],[308,219],[331,186]]],
  [[[521,141],[552,145],[523,261],[486,284],[439,278],[425,258],[439,160],[459,166],[484,154],[461,233],[465,249],[483,252],[498,236],[507,147]]],
  [[[650,141],[657,154],[667,144],[674,154],[657,269],[646,264],[629,280],[588,227],[574,270],[549,278],[565,147],[589,153],[604,143],[630,212],[637,157]]],
  [[[780,136],[792,143],[781,156],[787,169],[753,175],[725,283],[700,284],[709,184],[683,184],[688,154]]],
  [[[834,131],[860,136],[876,162],[884,223],[873,274],[844,284],[831,246],[803,252],[790,277],[763,286],[802,157]]],
  [[[917,143],[926,160],[937,144],[948,154],[924,285],[910,273],[899,289],[904,151]]],
  [[[1068,141],[1077,155],[1064,271],[1050,268],[1039,282],[992,230],[981,273],[963,268],[956,284],[966,152],[1004,144],[1035,213],[1039,157],[1051,142],[1063,155]]],
  [[[106,347],[257,349],[257,385],[229,385],[221,371],[189,375],[189,478],[226,479],[214,416],[258,415],[260,509],[175,509],[156,498],[152,391],[118,380]]],
  [[[291,348],[345,350],[335,380],[337,479],[364,482],[369,453],[399,453],[399,509],[288,508],[287,486],[299,477]]],
  [[[425,348],[479,350],[470,403],[480,509],[422,507],[422,485],[434,477]]],
  [[[509,348],[622,358],[628,485],[618,503],[507,509],[506,485],[518,475]],[[560,371],[592,377],[585,483],[555,478]]],
  [[[658,348],[767,350],[767,390],[741,390],[732,371],[703,375],[704,412],[739,417],[737,436],[704,440],[703,478],[733,483],[740,462],[768,461],[769,509],[654,507],[666,476]]],
  [[[797,348],[891,348],[911,358],[915,406],[895,429],[914,444],[926,509],[881,505],[874,439],[843,443],[840,509],[793,507],[793,485],[805,478]],[[849,371],[879,375],[876,416],[843,413]]],
  [[[988,348],[1086,349],[1060,385],[1023,386],[1013,371],[981,377],[984,412],[1036,415],[1053,428],[1055,488],[1036,508],[948,508],[950,466],[979,466],[988,483],[1018,478],[1016,440],[960,436],[946,416],[951,358]]],
]

function sign(S: Set, detail: boolean) {
  const n = P(1, deg(111), 0), right: V3 = [-n[1], n[0], 0], K1 = 0.00156
  const c = add(W(55.6, -151.72, 2.14), mul(n, 0.13))
  // (px right, px down) of the artwork, w metres in front of the post
  const at = (u: number, v: number, w: number): V3 => add(add(add(c, mul(right, (u - 597) * K1)), [0, 0, (118 - v) * K1]), mul(n, w))
  const cut = (p: Part, ring: Pt[], w1: number, w0?: number) => cutout(p, ring.map(([u, v]): Pt => [u, -v]), (u, v, w) => at(u, -v, w), w1, w0)
  const b = add(c, mul(n, -0.13)), pt = (x: number, z: number): V3 => [b[0], b[1], z + x]
  const sq = (h: number, z: number): V3[] => [[1, 1], [1, -1], [-1, -1], [-1, 1]].map(([i, j]) => add([b[0], b[1], z], add(mul(right, i * h), mul(n, j * h))))
  prism(S.timber, sq(0.12, 0), sq(0.12, 2.58 + G), 'ab')
  sq(0.12, 2.58 + G).forEach((p, i, l) => poly(S.timber, [p, l[(i + 1) % 4], pt(G, 2.72)], sub(mul(add(p, l[(i + 1) % 4]), 0.5), pt(G, 2.4))))
  // the shield, its two halves of sky and hill, the two boards
  cut(S.plum, [[155, 20], [330, -20], [470, -68], [597, -80], [724, -68], [864, -20], [1040, 20], [985, 330], [923, 648], [800, 672], [690, 735], [597, 755], [504, 735], [390, 672], [268, 648], [210, 330]], 0.05, 0)
  cut(S.ridge, [[196, 52], [340, 14], [480, -34], [597, -46], [714, -34], [854, 14], [998, 52], [986, 118], [208, 118]], 0.055)
  if (detail) {
    cut(S.patch, [[330, 17], [480, -34], [597, -46], [714, -34], [860, 17], [800, 60], [640, 40], [500, 84], [420, 60]], 0.06)
    cut(S.cream, [[206, 118], [215, 82], [320, 62], [400, 104], [480, 66], [545, 20], [585, 74], [700, 96], [780, 34], [860, 52], [992, 60], [986, 118]], 0.065)
    cut(S.frame, [[288, 528], [906, 528], [888, 620], [790, 640], [680, 700], [597, 712], [514, 700], [400, 640], [306, 620]], 0.055)
    cut(S.plum, [[297, 560], [340, 545], [470, 590], [590, 560], [720, 590], [896, 560], [880, 606], [780, 628], [672, 686], [597, 698], [522, 686], [410, 628], [314, 606]], 0.06)
  }
  cut(S.plum, [[24, 118], [1165, 118], [1150, 215], [1096, 310], [96, 310], [50, 230]], 0.09, 0.05)
  cut(S.plum, [[78, 325], [1112, 325], [1104, 366], [1066, 404], [1074, 490], [1040, 528], [170, 528], [134, 490], [134, 404], [90, 380]], 0.09, 0.05)
  for (const [ring, ...holes] of detail ? FINE : COARSE) {
    cut(S.cream, ring, 0.115, detail ? 0.09 : undefined)
    for (const h of holes) cut(S.plum, h, 0.12)
  }
}

// --------------------------------------------------------------- motion ----
const LOOP = 60, RUN: Run = { start: 4, up: 12, down: 14, end: 58 }, TURNS = 6
const HANG = 6.5                                // from the line between the tips to a loaded car's middle
const spun = (t: number) => turned(RUN, TURNS, t)
/** How far car i flies out: its circle's angle, and its riders' own gliding once it is up to speed. */
const flown = (i: number) => (t: number) => {
  const p = pace(RUN, t)
  return flungOut(topRate(RUN, TURNS) * p, MID, HANG) + deg(5) * p ** 4 * Math.sin((t / [5.5, 7, 6.2][i % 3] + i * 0.37) * TAU)
}

// ---------------------------------------------------------------- output ----
async function write(detail: boolean) {
  const S = newSet(), H = newSet()
  pyramid(S, detail)
  site(S, detail)
  sign(S, detail)
  head(H, detail)
  const list = (s: Set) => {
    if (detail) return (Object.keys(M) as K[]).filter((k) => s[k].triangles).map((k) => ({ part: s[k], material: M[k] }))
    const out = new Map<K, Part>()
    for (const k of Object.keys(M) as K[]) if (s[k].triangles) {
      const to = LOW[k] ?? k, p = out.get(to) ?? new Part()
      p.pos.push(...s[k].pos); p.nrm.push(...s[k].nrm)
      out.set(to, p)
    }
    return [...out].map(([k, part]) => ({ part, material: M[k] }))
  }
  const times = keyTimes(LOOP, 0.1, 0.012, [spun], Array.from({ length: N }, (_, i) => flown(i)))
  const channels: ChannelSpec[] = [{ node: 0, path: 'rotation', values: times.map((t) => axisAngle([0, 0, 1], spun(t))) }]
  const nodes: NodeSpec[] = [{ name: 'head', translation: [0, 0, G], parts: list(H) }], rotations = new Map<string, Quat>()
  const kinds = ([['copper', 'roundel'], ['plum', 'ridge']] as [K, K][]).map(([t, d]) => { const s = newSet(); car(s, t, d, detail); return list(s) })
  for (let i = 0; i < N; i++) {
    const a = PHASE + (i + 0.5) * STEP, name = `car-${i + 1}`
    rotations.set(name, axisAngle([0, 0, 1], a))
    nodes.push({ name, parent: 0, translation: P(MID, a, TIP_Z), parts: kinds[i % 2] })
    channels.push({ node: i + 1, path: 'rotation', values: times.map((t) => both(axisAngle([0, 0, 1], a), axisAngle([0, 1, 0], -flown(i)(t)))) })
  }
  const root = list(S)
  const glb = setRotations(writeGlb('Mountain Gliders', root, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 0, elevation: 0, height: TIP_Z + 0.1 + G,
  }, { nodes, ...(detail ? { animation: { name: 'ride', times, channels } } : {}) }), rotations)
  const all = [...root, ...nodes.flatMap((n) => n.parts)], count = all.reduce((s, { part }) => s + part.triangles, 0), by: Record<string, number> = {}
  for (const { part, material } of all) by[material.name] = (by[material.name] ?? 0) + part.triangles
  if (count > (detail ? 14_000 : 2500)) throw new Error(`Over budget: ${count} triangles ${JSON.stringify(by)}`)
  const out = new URL(`../models/carowinds-mountain-gliders${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${count} triangles, ${glb.length} bytes, ${detail ? times.length : 0} keys`, JSON.stringify(by))
}

if (import.meta.main) {
  await write(false)
  await write(true)
}
