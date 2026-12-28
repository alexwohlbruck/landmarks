/**
 * Carolina Skytower, Carowinds: procedural, CC0-1.0.
 * bun generators/carowinds-skytower.ts
 * writes models/carowinds-skytower.glb and models/carowinds-skytower.detail.glb
 *
 * Map frame: x east, y north, z up, metres; bearing 0. The origin is the
 * shaft's axis. An Intamin Gyro Tower (1973): a ring-shaped cabin that turns
 * as it climbs a plain shaft to a drum-shaped head, all in the flag's colours.
 *
 * GROUND. The shaft stands in a round pit, 5.2 m in radius and 2.3 m deep,
 * which the cabin's underside sinks into for boarding. The map's terrain
 * shows the pit, so y = 0 is its floor and the ground is G above it. Heights
 * below are above the ground.
 *
 * Measured
 * - Lidar USGS_LPC_SC_Northern_D24 (9 December 2024) and
 *   USGS_LPC_NC_Phase4_Mecklenburg_2016_LAS_2019 (2016), both public domain:
 *   the shaft (1.4 m), the head (2.45 m, 74 to 77.6 m) and its crown of lamps
 *   (79.3 m), the pole (98.9 m), the flag (4.5 by 7.6 m, hung at 96.8 m), the
 *   cabin (5.1 m, roof at 71.9 m where both flights caught it parked, open
 *   round the shaft down to its floor), and the pit.
 * - Published: 262 ft (79.86 m), which is the head with its lamps.
 * - The stripes: four, in two opposite pairs, stepping sideways together at
 *   57.5, 39.7, 28.3 and 12 m, fitted over six photos (about 0.5 m); their
 *   compass directions from "WindSeeker (Carowinds) 01" (about 10 degrees).
 * - The stars on the head: seven columns, from the same photos.
 *
 * Photos (evidence; links in the catalog)
 * - Jeremy Thompson, "Carowinds" (Flickr 53007170103 and 53007072550), 2023,
 *   CC BY 2.0: the whole tower; the cabin and head from below.
 * - ThrillZing, "A Vortex train on the lift ...", "Nighthawk's yellow vertical
 *   loop ...", "A Thunder Striker train heading into the hills ...", October
 *   2024, CC BY 4.0: the paint, flag and lamps today.
 * - Martin Lewison, "WindSeeker (Carowinds) 01" and "WindSeeker, Nighthawk, &
 *   Carolina Skytower at Carowinds" (Flickr 7504156650), 2012, CC BY-SA 2.0:
 *   the cabin's flags and windows from nearly level.
 *
 * Estimated from photos: the cabin's bands, 32 window panes, the three flags
 * round its sloping top (each 55 degrees of stars and 65 of stripes), the
 * count of lamps and loudspeakers. Simplified: the painted flags' waves.
 * Invented: the wind's direction.
 *
 * The cabin moves (see "Animation" in STYLE.md): one node, its pivot on the
 * axis at the cabin's floor. Frame 0 is up under the head, where it parks.
 *
 * Night: no open night photo of the tower was found. The cabin's windows are
 * real glazing and glow as `window`; nothing else is lit. No bare metal:
 * everything is painted.
 *
 * Neither the shaft nor the fence ring is an OSM building, so the model
 * replaces nothing.
 */
import { Part, axisAngle, cross, writeGlb, type ChannelSpec, type NodeSpec, type Quat, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { P, TAU, add, bar, box, deg, dot, hoop, lathe, mul, poly, prism, runUp, unit } from './carowinds-windseeker'

// ------------------------------------------------------------ measured ----
/** Ground round the pit, above y = 0 (the pit's floor on the map's terrain). */
const G = 2.4
const R = 1.4                                   // the shaft
const PIT = 5.2                                 // the pit the cabin's underside sinks into
const HEAD_R = 2.45, HEAD0 = 74, HEAD1 = 77.6   // the starred drum, up to its roof deck
const TIP = 98.9                                // the flagpole's ball
const CAB_R = 5.1
const CAB_UP = 69                               // the cabin's floor when it is up, as both lidar flights caught it
const JOGS = [57.5, 39.7, 28.3, 12]             // where all four stripes step sideways together
const JOG = 26                                  // by how many degrees

const M = {
  white: finish('flag-white', 0xf4f1ea),
  red: finish('flag-red', 0xc4403c),
  navy: finish('flag-blue', 0x3f5486),
  grey: PALETTE.roof,
  window: { ...PALETTE.window, color: 0x3f4953 }, // the cabin's dark glass
}
type K = keyof typeof M
const newSet = () => Object.fromEntries(Object.keys(M).map((k) => [k, new Part()])) as Record<K, Part>

/** A flat five-pointed star at `c`, in the plane of `right` and `up`, facing `n`. */
function star(p: Part, c: V3, right: V3, up: V3, n: V3, size: number) {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const a = Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? size * 0.42 : size
    return add(c, add(mul(right, r * Math.cos(a)), mul(up, r * Math.sin(a))))
  })
  for (let i = 0; i < 10; i++) poly(p, [c, pts[i], pts[(i + 1) % 10]], n)
}

function build(detail: boolean) {
  const S = newSet(), C = newSet(), z = (h: number) => h + G

  // ------------------------------------------------------------- shaft ----
  // White, with four red stripes in two opposite pairs. Every boundary steps
  // sideways together at the jogs, so the whole shaft is cut into the same
  // columns, which turn by JOG and back.
  const cols: [number, K][] = []
  for (const half of [0, 180])
    for (const [from, to, k, n] of [[-15, 15, 'red', 2], [15, 99, 'white', 4], [99, 129, 'red', 2], [129, 165, 'white', 2]] as [number, number, K, number][]) {
      const m = detail ? n : Math.ceil(n * 0.7)
      for (let i = 0; i < m; i++) cols.push([half + from + ((to - from) * i) / m, k])
    }
  const knots: [number, number][] = [[-G, 0], ...[...JOGS].reverse().flatMap((h, i): [number, number][] => [[h - 1.1, i % 2 ? JOG : 0], [h + 1.1, i % 2 ? 0 : JOG]]), [HEAD0 + 0.1, 0]]
  for (let b = 0; b < knots.length - 1; b++) cols.forEach(([d, k], i) => {
    const e = i + 1 < cols.length ? cols[i + 1][0] : cols[0][0] + 360, [h0, s0] = knots[b], [h1, s1] = knots[b + 1]
    const q = [P(R, deg(d + s0), z(h0)), P(R, deg(e + s0), z(h0)), P(R, deg(e + s1), z(h1)), P(R, deg(d + s1), z(h1))]
    const n = [d + s0, e + s0, e + s1, d + s1].map((x) => P(1, deg(x), 0))
    S[k].tri(q[0], q[1], q[2], undefined, undefined, undefined, [n[0], n[1], n[2]])
    S[k].tri(q[0], q[2], q[3], undefined, undefined, undefined, [n[0], n[2], n[3]])
  })
  if (detail) {
    for (const d of [55, 145, 235, 325]) bar(S.white, P(R + 0.09, deg(d), 0), P(R + 0.09, deg(d), z(HEAD0)), 0.09)  // guide rails
    for (const d of [72, 252]) for (let h = 8; h < 72; h += 9.8) { // the portholes up the plain faces
      const o = P(1, deg(d), 0), t: V3 = [-o[1], o[0], 0]
      poly(S.grey, Array.from({ length: 8 }, (_, i) => add(add(mul(o, R + 0.03), [0, 0, z(h)]), add(mul(t, 0.2 * Math.cos((i / 8) * TAU)), [0, 0, 0.26 * Math.sin((i / 8) * TAU)]))), o)
    }
  }

  // -------------------------------------------------------------- head ----
  const KH = detail ? 56 : 16
  lathe([[R - 0.05, z(HEAD0)], [HEAD_R, z(HEAD0)]], () => S.navy, KH)
  if (detail) for (let i = 0; i < KH; i++) { // ribbed sheeting
    const r = (k: number) => (k % 2 ? HEAD_R - 0.05 : HEAD_R), a = (i / KH) * TAU, b = ((i + 1) / KH) * TAU
    poly(S.navy, [P(r(i), a, z(HEAD0)), P(r(i + 1), b, z(HEAD0)), P(r(i + 1), b, z(HEAD1)), P(r(i), a, z(HEAD1))], P(1, (a + b) / 2, 0))
  } else lathe([[HEAD_R, z(HEAD0)], [HEAD_R, z(HEAD1)]], () => S.navy, KH)
  lathe([[HEAD_R + 0.04, z(HEAD1 - 0.12)], [HEAD_R + 0.04, z(HEAD1)], [0, z(HEAD1)]], () => S.grey, detail ? 28 : KH)
  // Seven columns of stars, four or three to a column.
  const count = [3, 4, 3, 3, 4, 4, 4]
  for (let c = 0; c < 7; c++) {
    const a = (c / 7) * TAU, n = P(1, a, 0), t: V3 = [-n[1], n[0], 0], at = (h: number) => add(mul(n, HEAD_R + 0.04), [0, 0, z(h)])
    for (let j = 0; j < count[c]; j++) star(S.white, at(HEAD1 - 0.62 - j * 0.8), t, [0, 0, 1], n, detail ? 0.3 : 0.36)
  }
  // The crown of lamps and loudspeakers on the deck's railing.
  if (detail) {
    for (const h of [0.55, 1.05]) hoop(S.white, 2.38, z(HEAD1 + h), 0.035, 14)
    for (let i = 0; i < 14; i++) {
      const a = ((i + 0.5) / 14) * TAU, o = P(1, a, 0), t: V3 = [-o[1], o[0], 0], c = P(2.6, a, z(HEAD1 + 1.3 + (i % 3) * 0.08))
      bar(S.white, P(2.38, a, z(HEAD1)), add(P(2.38, a, 0), [0, 0, c[2]]), 0.035, 3)
      const disc = (r: number, d: number) => Array.from({ length: 7 }, (_, k) => add(add(c, mul(o, d)), add(mul(t, r * Math.cos((k / 7) * TAU)), [0, 0, r * Math.sin((k / 7) * TAU)])))
      prism(i % 4 ? S.grey : S.white, disc(0.12, -0.22), disc(0.27, 0.1))
    }
    for (const [d, h] of [[20, 2.3], [130, 1.9], [250, 2.6]]) bar(S.white, P(2.4, deg(d), z(HEAD1)), P(2.4, deg(d), z(HEAD1 + h)), 0.04, 3)
  } else {
    lathe([[2.4, z(HEAD1)], [2.4, z(HEAD1 + 0.6)], [2.25, z(HEAD1 + 0.6)], [2.25, z(HEAD1)]], () => S.white, KH)
    for (let i = 0; i < 10; i++) {
      const c = P(2.5, (i / 10) * TAU, 0)
      box(S.grey, c[0] - 0.2, c[0] + 0.2, c[1] - 0.2, c[1] + 0.2, z(HEAD1 + 0.6), z(HEAD1 + 1.35))
    }
  }

  // -------------------------------------------------- flagpole and flag ----
  const KP = detail ? 8 : 5
  lathe([[detail ? 0.5 : 0.4, z(HEAD1)], [0.23, z(HEAD1 + 0.8)], [0.21, z(89)], [0.16, z(89.1)], [0.13, z(TIP - 0.4)]], () => S.white, KP)
  lathe([[0.02, z(TIP - 0.45)], [0.24, z(TIP - 0.2)], [0, z(TIP)]], () => S.white, KP)
  // It flies in soft folds on a west wind, side-on to the usual south view
  // (both lidar flights caught it further round, to the north-east).
  const FL = 7.6, FH = 4.5, F1 = 96.8, out = P(1, deg(5), 0), side: V3 = [-out[1], out[0], 0]
  const cloth = (u: number, v: number): V3 => { // u from the pole out, v from the top down, both 0 to 1
    const wave = 0.5 * u * Math.sin(u * 7.5 + v * 0.8)
    return add(add(mul(out, 0.18 + u * FL * 0.96), mul(side, wave)), [0, 0, z(F1 - v * FH - 0.9 * u * u)])
  }
  const rows = detail ? 13 : 7, wide = detail ? 10 : 5, canton = Math.ceil(rows / 2), cu = 0.4
  for (let j = 0; j < rows; j++) for (let i = 0; i < wide; i++) {
    const p = i / wide < cu - 1e-6 && j < canton ? S.navy : j % 2 ? S.white : S.red
    const q = [cloth(i / wide, j / rows), cloth((i + 1) / wide, j / rows), cloth((i + 1) / wide, (j + 1) / rows), cloth(i / wide, (j + 1) / rows)]
    for (const t of [[q[0], q[1], q[2]], [q[0], q[2], q[3]]]) { poly(p, t, side); poly(p, t, mul(side, -1)) }
  }
  if (detail) for (let j = 0; j < 4; j++) for (let i = 0; i < 5; i++) for (const s of [1, -1]) {
    const u = (cu * (i + 0.5)) / 5, v = ((canton / rows) * (j + 0.5)) / 4, c = cloth(u, v), r = unit(add(cloth(u + 0.02, v), mul(cloth(u - 0.02, v), -1)))
    const n = mul(unit(cross(r, [0, 0, 1])), Math.sign(dot(cross(r, [0, 0, 1]), side)) * s), e = 0.17, f = add(c, mul(n, 0.05))
    poly(S.white, [add(f, mul(r, -e)), add(f, [0, 0, -e]), add(f, mul(r, e)), add(f, [0, 0, e])], n)
  }

  // --------------------------------------------------------------- pit ----
  // The kerb round the pit and its wall; the ground outside is the map's.
  lathe([[PIT + 0.35, z(-0.6)], [PIT + 0.35, z(0.15)], [PIT, z(0.15)], [PIT, 0]], () => S.grey, detail ? 32 : 20)

  // ------------------------------------------------------------- cabin ----
  // Authored about its pivot: the axis, at the cabin's floor.
  const KC = 32, BASE = -0.6, SILL = 0.3, HEADER = 1.65, ROOF = 2.9, TR = 4.8, HUB = 2
  lathe([[HUB, -1.3], [CAB_R - 0.05, BASE], [CAB_R, BASE + 0.1], [CAB_R, SILL]], () => C.navy, KC)
  lathe([[R + 0.15, -1.7], [HUB, -1.7], [HUB, -1.3]], () => C.navy, detail ? 24 : 12)
  lathe([[CAB_R - 0.04, SILL], [CAB_R - 0.04, HEADER]], () => C.window, KC)
  if (detail) {
    for (let i = 0; i < KC; i++) bar(C.navy, P(CAB_R - 0.02, (i / KC) * TAU, SILL), P(CAB_R - 0.02, (i / KC) * TAU, HEADER), 0.045, 3)
    for (let i = 0; i < 24; i++) bar(C.navy, P(2.1, (i / 24) * TAU, -1.36), P(CAB_R - 0.15, (i / 24) * TAU, BASE - 0.04), 0.04, 3) // the underside's ribs
  }
  // The flat roof, open in the middle down to the floor by the shaft.
  lathe([[TR, ROOF], [TR - 0.25, ROOF], [3.7, ROOF - 0.5]], () => C.white, KC)
  lathe([[3.7, ROOF - 0.5], [3.7, 0], [R + 0.15, 0.15], [R + 0.15, -1.7]], () => C.navy, detail ? 24 : 12)
  /**
   * The sloping band above the windows wears three waving flags, each a navy
   * canton (55 degrees) and stripes (65 degrees) broken into four panels
   * whose stripes are offset, as the paint suggests the waves.
   */
  const on = (d: number, v: number, lift = 0): V3 => { // v from the header (0) to the roof's edge (1)
    const r = CAB_R + (TR - CAB_R) * v + lift
    return P(r, deg(d), HEADER + (ROOF - HEADER) * v + lift * 0.24)
  }
  const nrm = (d: number): V3 => unit([Math.cos(deg(d)) * 1.25, Math.sin(deg(d)) * 1.25, 0.3])
  const patch = (p: Part, d0: number, d1: number, v: [number, number, number, number]) => { // v: low and high at d0, low and high at d1
    const q = [on(d0, v[0]), on(d1, v[2]), on(d1, v[3]), on(d0, v[1])], n = [d0, d1, d1, d0].map(nrm)
    p.tri(q[0], q[1], q[2], undefined, undefined, undefined, [n[0], n[1], n[2]])
    p.tri(q[0], q[2], q[3], undefined, undefined, undefined, [n[0], n[2], n[3]])
  }
  const bands = detail ? 5 : 3, wave = detail ? 0.09 : 0.06
  for (let f = 0; f < 3; f++) {
    const d0 = f * 120
    for (let i = 0; i < 5; i++) patch(C.navy, d0 + i * 11, d0 + (i + 1) * 11, [0, 1, 0, 1])
    const stars: [number, number][] = detail
      ? [[6, 0.78], [18, 0.8], [31, 0.78], [44, 0.8], [11, 0.5], [24, 0.5], [37, 0.5], [49, 0.52], [6, 0.2], [18, 0.2], [31, 0.2], [44, 0.2]]
      : [[9, 0.7], [27, 0.7], [45, 0.7], [18, 0.28], [36, 0.28]]
    for (const [d, v] of stars) {
      const n = nrm(d0 + d), t: V3 = [-Math.sin(deg(d0 + d)), Math.cos(deg(d0 + d)), 0]
      star(C.white, on(d0 + d, v, 0.04), t, cross(n, t), n, detail ? 0.21 : 0.32)
    }
    for (let c = 0; c < 4; c++) for (let j = 0; j < bands; j++) {
      const a = d0 + 55 + c * 16.25, edge = (k: number, s: number) => (k === 0 || k === bands ? k / bands : k / bands + s * wave)
      patch((c + j) % 2 ? C.white : C.red, a, a + 8.125, [edge(j, 1), edge(j + 1, 1), edge(j, 0), edge(j + 1, 0)])
      patch((c + j) % 2 ? C.white : C.red, a + 8.125, a + 16.25, [edge(j, 0), edge(j + 1, 0), edge(j, -1), edge(j + 1, -1)])
    }
  }
  return { S, C }
}

// --------------------------------------------------------------- motion ----
/**
 * Up and down in a 120 s loop, turning two full turns (6 degrees a second)
 * the whole time. The real ride takes 5 to 6 minutes a cycle and turns once
 * or twice on the way, too slow to see on a map; this is about three times
 * as fast. From the top: 6 s held, 48 s down, 12 s held with the floor level
 * with the ground and the underside in the pit, 48 s up, 6 s held. Each run
 * starts and stops on a 6 s ramp, sampled every second since keyframes are
 * LINEAR.
 */
const LOOP = 120, TURNS = 2, RAMP = 6, CAB_DOWN = 0.1
const depth = (t: number) => t <= 6 || t >= 114 ? 0 : t < 54 ? runUp(t - 6, 48, RAMP) : t <= 66 ? 1 : 1 - runUp(t - 66, 48, RAMP)
const times = Array.from({ length: LOOP + 1 }, (_, i) => i)
const lift: V3[] = times.map((t) => [0, 0, G + CAB_UP + (CAB_DOWN - CAB_UP) * depth(t)])
const turn: Quat[] = times.map((t) => axisAngle([0, 0, 1], (t / LOOP) * TURNS * TAU)) // one key a second is 6 degrees

// ---------------------------------------------------------------- output ---
async function write(detail: boolean) {
  const { S, C } = build(detail)
  const list = (s: Record<K, Part>) => (Object.keys(M) as K[]).filter((k) => s[k].triangles).map((k) => ({ part: s[k], material: M[k] }))
  const nodes: NodeSpec[] = [{ name: 'cabin', translation: lift[0], parts: list(C) }]
  const channels: ChannelSpec[] = [{ node: 0, path: 'translation', values: lift }, { node: 0, path: 'rotation', values: turn }]
  const root = list(S), count = [...root, ...nodes[0].parts].reduce((s, { part }) => s + part.triangles, 0)
  const glb = writeGlb('Carolina Skytower', root, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 0, elevation: 0, height: TIP + G,
  }, { nodes, animation: { name: 'ride', times, channels } })
  if (count > (detail ? 40_000 : 5000) || glb.length > (detail ? 1_500_000 : 250_000)) throw new Error(`Over budget: ${count} triangles, ${glb.length} bytes`)
  const out = new URL(`../models/carowinds-skytower${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${count} triangles, ${glb.length} bytes`)
}
await write(false)
await write(true)
