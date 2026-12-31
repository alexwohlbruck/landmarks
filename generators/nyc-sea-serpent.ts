/**
 * Sea Serpent, Deno's Wonder Wheel Amusement Park, Coney Island, New York:
 * procedural, CC0-1.0.
 * bun generators/nyc-sea-serpent.ts
 * Writes models/nyc-sea-serpent.glb and models/nyc-sea-serpent.detail.glb.
 *
 * E&F Miler family coaster. In ride order: station under a canopy, the chain
 * lift straight out of it to a crest over the south turn, down, up over the
 * bridge, down round the ring and up again on its west side, under the bridge,
 * a rise at the north-east, the north side with a small hump, brakes.
 *
 * Frame: x east, y north, z up, metres; bearing 0; origin at the anchor
 * (40.5737701 N, 73.97903 W). z = 0 here is the ground the ride stands on; the
 * written model stands LOW higher, its feet run down to y = 0.
 *
 * Measured. The lidar of 2014 (USGS 3DEP, NY_NewYorkCity, public domain) holds
 * the whole track, about nine returns a square metre in every class; it gives
 * the plan and every height, to about 0.2 m, and the roof. The plan agrees with
 * the aerials of 2016 and 2024 (New York State ITS orthoimagery, public). Rails
 * at 4.1 m on the lift's crest, 3.0 on the bridge, 2.1 on the ring, 1.5 at the
 * north-east. Track drawn 92 m. No height or length is published (rcdb.com/672).
 *
 * Against the old model: the lift is at the station's end, not on the east
 * side, so there is a fourth high place, over the south turn; the ring dips to
 * 0.4 m and climbs again; the track is two box beams with flat ties, on braced
 * frames, not a ribbon on posts; the canopy is a low grey-green gable.
 *
 * The ground. Lidar shows the ride on Deno's upper level, about 2.7 m over West
 * 12th Street and reached by a ramp. Neither OpenStreetMap nor the map's terrain
 * has that deck, and the map draws its other rides and the boardwalk at ground
 * level, so the ride stands on the map's ground too.
 *
 * Estimated: where each frame stands (the photos show about this spacing), the
 * lean in the bends, the platform's height and railing.
 *
 * Night: no lights show in the photos; it stays unlit. No sign was found.
 *
 * Plan checked against OpenStreetMap (ODbL), way/952516017 and way/1065967700.
 * Photos (Flickr), all evidence: "Sea Serpent" (3960757287, 2009, and
 * 7917653006, 2012) and "Sabena & Eden" (7917607510), edenpictures, CC BY 2.0.
 * They are old; the 2024 aerial still shows the same track, in the same colour.
 *
 * The close-up model moves (STYLE.md, "Animation"): the serpent, six cars for two,
 * runs the measured track, empty, at the speed the energy check gives; lift,
 * station and brakes are paced by estimate. Frame 0 stands in the station. Head
 * and tubs are from 7917653006 and 3960757287, the curled tail, the bogies and
 * the colours from "Sea Serpent (Deno's Wonder Wheel Amusement Park) 2024 01",
 * Cometman46, CC BY-SA 4.0, Coasterpedia, which also gives the number of cars.
 * The tubs are Miler's, as on ./carowinds-wilderness-run.ts; the scales are
 * drawn fewer and larger. The cars' length is estimated.
 *
 * Left out: fences, planters.
 */
import { add, clearOf, mul, poly, slab, tube, unit, type P2 } from './heidepark-krake'
import { PITCH, body, tub } from './carowinds-wilderness-run'
import { train, type CarParts } from './coaster-train'
import { hang, off, raise, save, sections, type Hang } from './nyc-soarin-eagle'
import { pipe, report, type Ride } from './nyc-tonys-express'
import { Part, sub, type V3 } from './mesh'
import { finish } from './palette'

/** The ride's ground over the lowest map ground under it (tools/terrain.ts check). */
const LOW = 0.5
/** The rails' top about every 2.2 m in ride order: x, y and height over the ride's own ground, from the lidar. */
const KEYS: number[][] = [
  [-7.6, 4.9, 0.6], [-6.4, 2.8, 0.6], [-5.2, 0.6, 0.6], [-4, -1.6, 0.6], [-2.85, -3.75, 0.72], [-1.75, -5.75, 1.5], [-0.65, -7.65, 2.7], [0.7, -9.35, 3.7], [2.45, -10.6, 4.1],
  [4.4, -10.95, 3.3], [6.1, -9.9, 1.75], [6.85, -7.95, 0.6], [6.95, -5.8, 0.5], [6.8, -3.6, 1.2], [6.45, -1.4, 2.2], [6.05, 0.9, 2.9], [5.8, 3, 3], [5.2, 4.9, 2.35], [3.9, 6.2, 1.4],
  [2.1, 6.8, 0.6], [0.2, 6.6, 0.4], [-1.6, 5.5, 0.5], [-2.75, 3.6, 0.95], [-2.95, 1.5, 1.6], [-2.3, -0.45, 2.05], [-0.9, -1.9, 2.1], [1, -2.5, 1.75], [2.95, -2.25, 1], [4.75, -1.4, 0.45],
  [6.45, 0, 0.35], [7.8, 1.8, 0.4], [8.5, 4, 0.75], [8.25, 6.2, 1.3], [7.05, 7.8, 1.5], [5.3, 8.6, 0.9], [3.2, 8.75, 0.45], [0.9, 8.8, 0.4], [-1.2, 8.95, 0.6], [-3, 9.1, 0.75], [-5, 8.85, 0.5],
  [-6.55, 8.1, 0.4], [-7.55, 6.6, 0.45],
]
const WAY: Ride = { half: 0.5, high: 1.2, wide: 0.5, deep: 0.25 }, LOST = 0.015
const S = KEYS.reduce((o, k, i) => { const n = KEYS[(i + 1) % KEYS.length]; o.push(o[i] + Math.hypot(n[0] - k[0], n[1] - k[1], n[2] - k[2])); return o }, [0])
/** The keys where the brakes begin, where the chain lets go, and where the station ends. */
const BRAKE = 39, CREST = 7.8, GAUGE = 0.8

interface Parts { mauve: Part; charcoal: Part; timber: Part; roof: Part }
const rod = (p: Part, a: V3, b: V3, r: number, n: number, cap: boolean | 'both' = false) => tube(p, [a, b], [r, r], n, cap)

function track(P: Parts, F: Hang[], fine: boolean) {
  const K = sections(F, fine ? 11 : 13, 3)
  if (!fine) { pipe(P.mauve, K, 0, -0.11, 0.7, 0.16, 4); return }
  // Two box beams with flat ties between them.
  for (const s of [1, -1]) pipe(P.mauve, K, (s * GAUGE) / 2, -0.09, 0.085, 0.127, 4)
  for (let i = 1; i < F.length; i += 2) { const f = F[i], c = off(f, 0, -0.08), l = mul(f.left, GAUGE / 2 - 0.05), t = mul(f.t, 0.06), q = [add(add(c, l), t), add(sub(c, l), t), sub(sub(c, l), t), sub(add(c, l), t)]; poly(P.mauve, q, f.up, true) }
}
/** Charcoal frames about every 2.4 m: two splayed legs under a cross-beam, braced where they are tall. */
function supports(P: Parts, F: Hang[], fine: boolean) {
  const free = clearOf(F, { hw: WAY.half + 0.08, hi: WAY.high, w: 1, depth: 0.25 }), T = F.length * F[1].s, held: number[] = [], n = fine ? 4 : 3, gap = fine ? 2.4 : 3.6
  const stand = (i: number) => {
    const f = F[i], l = unit([f.left[0], f.left[1], 0]), z = f.p[2] - 0.3, r = fine ? 0.06 : 0.09
    if (z < 0.12) return true
    for (const spread of [0.45 + 0.13 * z, 0.45, 0.75, 1.05]) {
      const h = [1, -1].map((s) => off(f, s * 0.42, -0.27)), g = [1, -1].map((s): V3 => { const q = add(f.p, mul(l, s * spread)); return [q[0], q[1], 0] })
      if (!g.every((q, k) => free([q, h[k]], r, i, 1.2))) continue
      g.forEach((q, k) => rod(P.charcoal, [q[0], q[1], -LOW], h[k], r, n))
      rod(P.charcoal, off(f, 0.5, -0.27), off(f, -0.5, -0.27), r, n, fine ? 'both' : false)
      if (fine && z > 0.9) { const m = (k: number, u: number) => add(mul(g[k], 1 - u), mul(h[k], u)); rod(P.charcoal, m(0, 0.12), m(1, 0.8), 0.04, 3); if (z > 1.7) rod(P.charcoal, m(1, 0.12), m(0, 0.8), 0.04, 3) }
      return true
    }
    return false
  }
  let d = gap
  F.forEach((f, i) => { if ((d += F[1].s) < gap) return; for (const k of [0, 1, -1, 2, -2]) if (stand((i + k + F.length) % F.length)) { held.push(f.s); d = 0; return } })
  console.log(`${held.length} places held, widest gap ${Math.max(...held.map((s, i) => (i ? s - held[i - 1] : s + T - held[held.length - 1]))).toFixed(1)} m`)
}
/** Roof corners, from the lidar: north-west, north-east, south-east, south-west. */
const NW: P2 = [-7.9, 2.6], NE: P2 = [-5.3, 4.2], SE: P2 = [-0.4, -4.9], SW: P2 = [-2.9, -6.4], EAVE = 3.95, RIDGE = 4.3, FLOOR = 0.75
function station(P: Parts, F: Hang[], fine: boolean) {
  const v = (q: P2, z: number): V3 => [q[0], q[1], z], mix = (a: P2, b: P2, k: number): P2 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k], N = mix(NW, NE, 0.5), Z = mix(SW, SE, 0.5), e = unit([SW[0] - NW[0], SW[1] - NW[1], 0]), w = unit([NW[0] - NE[0], NW[1] - NE[1], 0])
  for (const [a, b, s] of [[NW, SW, 1], [NE, SE, -1]] as [P2, P2, number][]) {
    const r = [v(a, EAVE), v(b, EAVE), v(Z, RIDGE), v(N, RIDGE)], d = r.map((q) => add(q, [0, 0, -0.16]))
    poly(P.roof, r, add(mul(w, s), [0, 0, 4])); poly(P.timber, d, add(mul(w, -s), [0, 0, -4])); poly(P.timber, [r[0], r[1], d[1], d[0]], mul(w, s)); poly(P.timber, [r[0], r[3], d[3], d[0]], mul(e, -1)); poly(P.timber, [r[1], r[2], d[2], d[1]], e)
    // Timber posts under both eaves, and beams between each two.
    const m = fine ? 4 : 3, t = fine ? 0.08 : 0.1
    for (let k = 0; k < m; k++) { const q = mix(mix(a, N, 0.1), mix(b, Z, 0.1), 0.05 + (0.9 * k) / (m - 1)); slab(P.timber, v(q, 1.9), [t, 0, 0], [0, t, 0], [0, 0, 1.9], 'dD'); if (fine && s > 0) { const o = mix(mix(NE, N, 0.1), mix(SE, Z, 0.1), 0.05 + (0.9 * k) / (m - 1)); rod(P.timber, v(q, 3.7), v(o, 3.7), 0.07, 4) } }
  }
  // The boarded platform on the riders' right, out to the queue's railing, with steps down at its south end.
  const A = mix(NW, SW, 0.02), B = mix(NW, SW, 1.12), I = [F.filter((f) => f.p[2] < 0.8 && f.p[0] < -3).reduce((m, f) => (Math.abs(f.p[1] - A[1]) < Math.abs(m.p[1] - A[1]) ? f : m)), F.filter((f) => f.p[0] < -1 && f.p[1] < 0 && f.p[1] > -7).reduce((m, f) => (Math.abs(f.p[1] + 4.6) < Math.abs(m.p[1] + 4.6) ? f : m))]
  const near = (f: Hang): P2 => [f.p[0] - f.left[0] * 0.62, f.p[1] - f.left[1] * 0.62], R = [near(I[0]), near(I[1]), B, A], out = [mul(w, -1), e, w, mul(e, -1)]
  poly(P.timber, R.map((q) => v(q, FLOOR)), [0, 0, 1])
  R.forEach((q, i) => { const o = R[(i + 1) % 4]; poly(P.timber, [v(q, 0), v(o, 0), v(o, FLOOR), v(q, FLOOR)], out[i]) })
  if (fine) { for (const h of [0.55, 1]) rod(P.timber, v(A, FLOOR + h), v(B, FLOOR + h), 0.05, 4); for (let k = 0; k <= 6; k++) rod(P.timber, v(mix(A, B, k / 6), FLOOR), v(mix(A, B, k / 6), FLOOR + 1), 0.05, 4) }
}

const GREEN = finish('serpent-green', 0x3f9e4a), YELLOW = finish('serpent-belly', 0xe2cf45), CRIMSON = finish('serpent-crimson', 0xb8304f), BLACK = finish('serpent-black', 0x2b2c2e), WHITE = finish('serpent-eye', 0xf2f0ea)
/** One tub of the serpent; the first carries the neck and head, the last the tail. */
function car(end?: 'head' | 'tail'): CarParts {
  const [green, crimson, yellow, black, white] = Array.from({ length: 5 }, () => new Part()), side = (p: Part, s: number, y: number, ...q: P2[]) => poly(p, q.map(([u, v]): V3 => [u, s * y, v]), [0, s, 0])
  tub(green, crimson, yellow, black, end === 'head')
  // Scales: a crimson crescent under each.
  for (const s of [1, -1]) for (const [u, v] of [[-0.5, 0.82], [-0.34, 0.82], [-0.42, 0.68], [-0.27, 0.68], [0.3, 0.78], [0.45, 0.78], [0.37, 0.65], [0.53, 0.65]]) side(crimson, s, 0.432, [u - 0.06, v + 0.05], [u, v - 0.02], [u + 0.06, v + 0.05], [u, v - 0.055])
  if (end === 'head') {
    // The belly's neck with its rings, and the green mane behind it.
    tube(yellow, [[0.62, 0, 0.34], [0.86, 0, 0.62], [0.88, 0, 0.95], [0.86, 0, 1.3]], [0.3, 0.27, 0.21, 0.19], 8)
    for (const [x, z, r] of [[0.87, 0.66, 0.28], [0.885, 0.84, 0.245], [0.885, 1.02, 0.215]]) tube(crimson, [[x, 0, z - 0.02], [x, 0, z + 0.02]], [r, r], 8)
    body(green, [[0.5, 0.56], [0.74, 0.5], [0.74, 1.3], [0.62, 1.36], [0.56, 1]], 0.2)
    // The upper jaw and skull, the lower jaw, the open mouth between.
    body(green, [[0.62, 1.24], [0.98, 1.3], [1.36, 1.32], [1.46, 1.4], [1.42, 1.54], [1.28, 1.56], [1.08, 1.52], [0.92, 1.68], [0.72, 1.64], [0.6, 1.46]], 0.19)
    body(green, [[0.8, 1.2], [1.02, 1.06], [1.3, 1.02], [1.32, 1.08], [1.04, 1.16], [0.9, 1.29]], 0.16)
    body(crimson, [[0.88, 1.29], [1.02, 1.15], [1.24, 1.09], [1.26, 1.13], [1.08, 1.22], [1, 1.31]], 0.12)
    for (const s of [1, -1]) {
      tube(white, [[0.9, s * 0.1, 1.68], [0.99, s * 0.13, 1.7]], [0.1, 0.09], 7, true); tube(black, [[0.98, s * 0.13, 1.7], [1.01, s * 0.135, 1.705]], [0.045, 0.045], 5, true)
      tube(crimson, [[1.4, s * 0.1, 1.53], [1.4, s * 0.1, 1.58]], [0.05, 0.035], 5, true)
      poly(green, [[0.76, s * 0.17, 1.62], [0.74, s * 0.17, 1.3], [0.5, s * 0.4, 1.36], [0.48, s * 0.36, 1.66]], [0.3, s, 0], true)
    }
  }
  if (end === 'tail') {
    const way: V3[] = [[-0.5, 0, 0.42], [-0.86, 0, 0.52], [-1.08, 0, 0.82], [-1.2, 0, 1.08], [-1.4, 0, 1.2]]
    tube(yellow, way, [0.3, 0.27, 0.18, 0.11, 0.03], 7); tube(green, way.map((q, i): V3 => [q[0] + [0.04, 0.07, 0.08, 0.05, 0.02][i], 0, q[2] + [0.1, 0.09, 0.05, 0.04, 0.02][i]]), [0.3, 0.25, 0.165, 0.1, 0.03], 7)
  }
  return [[green, GREEN], [crimson, CRIMSON], [yellow, YELLOW], [black, BLACK], [white, WHITE]].filter(([p]) => (p as Part).triangles).map(([part, material]) => ({ part, material })) as CarParts
}

const COLOURS = { mauve: finish('serpent-mauve', 0xb97792), charcoal: finish('serpent-charcoal', 0x4f545b), timber: finish('serpent-timber', 0xa08262), roof: finish('serpent-roof', 0x9ba8a0) }
async function build(file: string, fine: boolean, tris: number, bytes: number, F: Hang[]) {
  const P = Object.fromEntries(Object.keys(COLOURS).map((k) => [k, new Part()])) as unknown as Parts
  track(P, F, fine); supports(P, F, fine); station(P, F, fine)
  const parts = (Object.keys(COLOURS) as (keyof Parts)[]).map((k) => ({ part: P[k], material: COLOURS[k] }))
  raise(parts.map((q) => q.part), LOW)
  for (const { part: p } of parts) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] = Math.max(0, p.pos[i])
  const mid = car(), run = fine ? train(F, [car('head'), mid, mid, mid, mid, car('tail')], { start: 5, lift: 8.5, crest: S[7] + (S[8] - S[7]) * (CREST - 7), brake: S[BRAKE], creep: 1.4, chain: 1.6, losses: [LOST, 0], dwell: 8 }, { pitch: PITCH, base: 1, off: 0.05, twist: 1.5, raise: LOW }) : undefined
  if (run) console.log(run.report)
  await save('Sea Serpent', file, parts, tris, bytes, { height: RIDGE + LOW, trackLength: 92 }, run)
}
const F = hang(KEYS, { slow: [[S[BRAKE], S[7] + (S[8] - S[7]) * (CREST - 7)]], ease: 0.6, most: 25, lost: LOST })
if (process.env.DUMP) await Bun.write(process.env.DUMP, JSON.stringify(F))
report(F, WAY, LOST, S[BRAKE], 32)
await build('nyc-sea-serpent.glb', false, 2000, 100_000, F)
await build('nyc-sea-serpent.detail.glb', true, 9000, 400_000, F)
