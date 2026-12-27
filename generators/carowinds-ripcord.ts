/**
 * RipCord, Carowinds: procedural, CC0-1.0.
 * bun generators/carowinds-ripcord.ts
 * writes models/carowinds-ripcord.glb and models/carowinds-ripcord.detail.glb
 *
 * Map frame: x east, y north, z up, metres; bearing 0. The origin is under the
 * crown of the arch. A Dual Swing Skycoaster (opened 1995, moved here beside
 * Nighthawk's lake in 2014): flyers hang from the arch on cables, are winched
 * back to the top of one of two rear towers, and pull the cord. Drawn at rest,
 * the loading lifts down and the flight cables hanging over them.
 * y = 0 is the lowest map terrain under the model; the lawn is G above it.
 *
 * It stands today: arch and towers are in the NAIP aerials of 28 April and 23
 * June 2025, on the same feet, and Six Flags lists the ride under this name
 * (December 2026). The lidar of 9 December 2024 covers the site and has
 * neither, so the steel was down that winter; heights are therefore from 2016.
 *
 * Measured
 * - Lidar USGS_LPC_NC_Phase4_Mecklenburg_2016_LAS_2019 (2016, public domain):
 *   the arch (crown 52.9 m, 38 m across its feet), its three-chord section
 *   (one chord outside, two inside, 2.9 m deep at the foot and 0.9 m at the
 *   crown), the two arms at 46.7 m; both rear towers (46.5 m), leaning apart,
 *   three chords each; the lifts, the winches. USGS_LPC_SC_Northern_D24
 *   (December 2024, public domain): the booth's roof, 2.5 to 3.7 m.
 * - FAA Digital Obstacle File (22 December 2026): no entry, as fits a
 *   structure under 200 ft (52.9 m is 174 ft).
 * - OSM (ODbL): the booth (way/241410483); the arch itself is mapped as a
 *   building (way/894785862).
 * - Published: 153 ft (46.6 m, Coasterpedia), "150 feet above the ground" (Six
 *   Flags). That is the height of the arms and towers; the crown is higher.
 *
 * Photos (evidence; Wikimedia Commons, links in the catalog)
 * - Jeremy Thompson, "RipCord (Carowinds) 1", 14 June 2023, CC BY 2.0: the
 *   whole ride from the Skytower. Lattice, weathered colours, lifts, booth.
 * - The same ride elsewhere: Andrevruas, "Xtreme SkyFlyer 02", "03" and "05",
 *   CC BY-SA 3.0; Coasterman1234, "Xtreme Skyflyer (Arch Tower)", CC BY-SA
 *   3.0; Yelderberry, "Xtreme Skyflyer (California's Great America)
 *   2024-07-16 1", CC BY-SA 4.0: arms, flight and tow cables.
 *
 * Estimated: the bracing's spacing, how low the cables hang, the tow lines'
 * lower ends. Invented: the booth's south and east sides, drawn as its north.
 *
 * Look-only, nothing drawn from them: C. E. Beavers, "RipCord (Carowinds) 2014
 * 01" and "02" (CC BY-NC-SA), the viewing area and the sign.
 *
 * No open photo shows the ride at night, so nothing is lit. No bare metal: the
 * steel is weathered and rusting. Left out: the sign, whose only photo is not
 * open; the pier over the lake, fences and paving, which are the map's.
 */
import { lerp, Part, writeGlb, type V3 } from './mesh'
import { add, bar, box, poly, prism } from './carowinds-windseeker'
import { tube } from './heidepark-krake'
import { cable, lattice, line } from './carowinds-slingshot'
import { finish } from './palette'

const G = 1.1
const z = (h: number) => h + G

/** The arch in elevation: [half-width, height] of the inner chords, then of the outer one, foot to crown. */
const ARCH: [number, number, number, number][] = [
  [15.85, 0.07 - G, 19.05, 0.07 - G], [15.7, 5, 18.7, 5], [15.35, 10, 18.15, 10.2], [15, 15, 17.6, 15.3], [14.45, 20, 16.95, 20.4], [13.8, 25, 16.15, 25.5],
  [13.05, 30, 15.2, 30.6], [12, 35, 14, 35.6], [10.7, 40, 12.5, 40.7], [8.95, 45, 10.45, 45.7], [7.3, 48.2, 8.5, 49], [5.2, 50.4, 6, 51.3],
  [2.7, 51.7, 3.1, 52.5], [0, 52, 0, 52.9],
]
/** Length along the arch, and the arch sampled evenly by it, from the south foot (0) to the north one (1). */
const full = [...ARCH.map(([a, b, c, d]) => [-a, b, -c, d]), ...ARCH.slice(0, -1).reverse()]
const run = full.reduce((s: number[], q, i) => [...s, i ? s[i - 1] + Math.hypot(q[0] - full[i - 1][0], q[1] - full[i - 1][1]) : 0], [])
function arch(t: number): V3[] {
  const s = t * run[run.length - 1]
  let i = run.findIndex((v) => v >= s) - 1
  i = Math.min(full.length - 2, Math.max(0, i))
  const k = (s - run[i]) / (run[i + 1] - run[i]), q = full[i].map((_, c) => { // Catmull-Rom, so the sides are true curves
    const [a, b, d, e] = [full[Math.max(0, i - 1)][c], full[i][c], full[i + 1][c], full[Math.min(full.length - 1, i + 2)][c]]
    return b + 0.5 * k * (d - a + k * (2 * a - 5 * b + 4 * d - e + k * (3 * (b - d) + e - a)))
  })
  const w = lerp(1.45, 0.6, Math.min(1, Math.max(0, q[1] / 52)))
  return [[0, q[2], z(q[3])], [-w, q[0], z(q[1])], [w, q[0], z(q[1])]]
}

const M = {
  steel: finish('steel-weathered', 0xa7a9a6),  // chords, heads
  rust: finish('steel-rust', 0x9b8064),        // the arch's bracing and rusted feet
  cable: finish('cable-dark', 0x555b61),       // cables, lift decks, openings
  blue: finish('ride-blue', 0x3f7fc4),         // booth roof, lifts, winches
  tan: finish('booth-tan', 0xc2a67c),          // booth walls
  cream: finish('booth-cream', 0xe6dcc4),      // posts, fascia
}
type K = keyof typeof M

function build(detail: boolean) {
  const S = Object.fromEntries(Object.keys(M).map((k) => [k, new Part()])) as Record<K, Part>

  // -------------------------------------------------------------- arch ----
  const bays = detail ? 56 : 22, st = Array.from({ length: bays + 1 }, (_, i) => i / bays), r = detail ? 0.11 : 0.24
  const cut = detail ? 6 : 3                      // the rusted feet: about 13 m
  for (let c = 0; c < 3; c++) {
    const run = (a: number, b: number) => st.slice(a, b + 1).flatMap((t) => (!detail && t < b / bays && Math.abs(t + 0.5 / bays - 0.5) < 0.2 ? [t, t + 0.5 / bays] : [t])).map((t) => arch(t)[c]), draw = (p: Part, pts: V3[]) => tube(p, pts, pts.map(() => r), detail ? 4 : 3)
    draw(S.rust, run(0, cut)); draw(S.steel, run(cut, bays - cut)); draw(S.rust, run(bays - cut, bays))
  }
  lattice(arch, st, () => S.rust, detail ? 0.05 : 0.11)
  // The arms at 46.7 m that carry the flight cables, over the lifts.
  for (const s of [-1, 1]) {
    const y0 = s * 10, y1 = s * 4.5
    for (const x of detail ? [-0.35, 0.35] : [0]) bar(S.steel, [x, y0, z(46.7)], [x * 0.6, y1, z(46.7)], detail ? 0.07 : 0.16, 3)
    if (detail) for (let i = 0; i <= 5; i++) { const y = lerp(y0, y1, i / 5), w = lerp(0.35, 0.21, i / 5); bar(S.steel, [-w, y, z(46.7)], [w, y, z(46.7)], 0.045, 3) }
  }

  // ------------------------------------------------------- rear towers ----
  const TX = -45.78, MID = -0.7                   // they lean apart about y = MID, the single chord inward
  for (const s of [-1, 1]) {
    const mast = (h: number): V3[] => { const t = h / 46.4, b = MID + s * lerp(3.1, 6.6, t), w = lerp(1.38, 0.35, t); return [[TX + 0.05, MID + s * lerp(0.45, 5.95, t), z(h)], [TX - w, b, z(h)], [TX + w, b, z(h)]] }
    const a = mast(-G), b = mast(46.4)
    for (let i = 0; i < 3; i++) bar(S.steel, a[i], b[i], detail ? 0.09 : 0.18, detail ? 4 : 3)
    lattice(mast, Array.from({ length: (detail ? 22 : 12) + 1 }, (_, i) => (i / (detail ? 22 : 12)) * 46.4), () => S.steel, detail ? 0.045 : 0.08)
    const head = MID + s * 6.2
    box(S.steel, TX - 0.45, TX + 0.45, head - 0.95, head + 0.95, z(46.35), z(46.6))

    // ------------------------------------------- lifts, cables, winches ----
    const X = s > 0 ? 0.05 : 0.4, Y = s > 0 ? 6.6 : -6.45, D = 0.3
    box(S.blue, X - 1.5, X + 1.5, Y - 1.25, Y + 1.25, 0, z(D), 'ab')
    const rim = ring(X, Y, 1.5, 1.25, z(D)), deck = ring(X, Y, 1.35, 1.1, z(D)) // the blue is a frame round the dark deck, not under it
    for (let i = 0; i < 4; i++) poly(S.blue, [rim[i], rim[(i + 1) % 4], deck[(i + 1) % 4], deck[i]], [0, 0, 1])
    poly(S.cable, deck, [0, 0, 1])
    if (detail) for (const [dx, dy, w, d] of [[-1.85, 0, 0.3, 0.9], [1.85, 0, 0.3, 0.9], [0, -1.55, 1.1, 0.25], [0, 1.55, 1.1, 0.25]]) // the folded gates
      box(S.cable, X + dx - w, X + dx + w, Y + dy - d, Y + dy + d, 0, z(0.16), 'a')
    // Flight cables, hanging plumb from the arm in a pair.
    for (const e of detail ? [-0.25, 0.25] : [0]) bar(S.cable, [e * 0.6, Y + e * 0.4, z(46.7)], [X + e, Y, z(2.4)], detail ? 0.03 : 0.09, 3)
    if (detail) bar(S.cable, [X - 0.4, Y, z(2.4)], [X + 0.4, Y, z(2.4)], 0.05, 3, true)
    // The tow line, from the tower's head down to the lift.
    cable(S.cable, [TX + 0.4, head, z(46.3)], [X - 1.4, Y, z(1.2)], detail ? 0.03 : 0.085, detail ? 8 : 4, 2.5)
    const wx = -21.9, wy = s > 0 ? 6.4 : -6.5
    box(S.blue, wx - 1.1, wx + 1.1, wy - 0.8, wy + 0.8, 0, z(1.15), 'a')
    box(S.blue, wx - 1.1, wx - 0.35, wy - 0.4, wy + 0.4, z(1.15), z(2.35), 'a')
    if (detail) box(S.cable, wx - 0.1, wx + 0.9, wy - 0.5, wy + 0.5, z(1.15), z(1.5), 'a')
  }

  // ------------------------------------------------------------- booth ----
  // A shed roof, low to the west, over a tan booth open to its counter.
  const [x0, x1, y0, y1] = [17.1, 24.1, -3.75, 3.85], roof = (x: number) => z(lerp(2.55, 3.75, (x - x0) / (x1 - x0)))
  const slab = (dz: number): V3[] => [[x0, y0, roof(x0) + dz], [x1, y0, roof(x1) + dz], [x1, y1, roof(x1) + dz], [x0, y1, roof(x0) + dz]]
  prism(S.cream, slab(-0.32), slab(-0.06), 'b')
  prism(S.blue, slab(-0.06), slab(0.04), 'a')
  if (detail) for (let i = 1; i < 12; i++) { const y = lerp(y0, y1, i / 12); bar(S.blue, [x0, y, roof(x0) + 0.05], [x1, y, roof(x1) + 0.05], 0.03, 3) }
  const [a0, a1, b0, b1] = [18.5, 23.4, -3.2, 3.3], wall = (x: number, y: number): V3[] => [[x, y, 0], [x, y, roof(x) - 0.3]]
  const ringW: V3[][] = [wall(a0, b0), wall(a1, b0), wall(a1, b1), wall(a0, b1)]
  for (let i = 0; i < 4; i++) {
    const [p, q] = [ringW[i], ringW[(i + 1) % 4]], out: V3 = [[0, -1, 0], [1, 0, 0], [0, 1, 0], [-1, 0, 0]][i] as V3
    poly(S.tan, [p[0], q[0], q[1], p[1]], out)
    if (i === 3) continue                         // the back, towards the lawn, is blank
    const o = 0.05, hole = (t0: number, t1: number) => [line(p[0], q[0], t0), line(p[0], q[0], t1)].map((v) => add(v, [out[0] * o, out[1] * o, 0]))
    for (const [t0, t1] of i === 1 ? [[0.06, 0.47], [0.53, 0.94]] : i === 0 ? [[0.42, 0.95]] : [[0.05, 0.58]]) {
      const [l, m] = hole(t0, t1)
      poly(S.cable, [[l[0], l[1], z(1.05)], [m[0], m[1], z(1.05)], [m[0], m[1], z(2.35)], [l[0], l[1], z(2.35)]], out)
    }
  }
  for (const [x, y] of [[a1 + 0.1, b0 - 0.1], [a1 + 0.1, b1 + 0.1], [x0 + 0.3, y0 + 0.4], [x0 + 0.3, y1 - 0.4], ...(detail ? [[a1 + 0.1, 0.05], [21, b0 - 0.1], [21, b1 + 0.1]] : [])])
    bar(S.cream, [x, y, 0], [x, y, roof(x) - 0.3], 0.15, detail ? 4 : 3)
  return S
}

const ring = (x: number, y: number, a: number, b: number, h: number): V3[] => [[x - a, y - b, h], [x + a, y - b, h], [x + a, y + b, h], [x - a, y + b, h]]

async function write(detail: boolean) {
  const S = build(detail), root = (Object.keys(M) as K[]).map((k) => ({ part: S[k], material: M[k] }))
  const glb = writeGlb('RipCord', root, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 0, elevation: 0, height: 53 + G,
  })
  const count = root.reduce((s, { part }) => s + part.triangles, 0)
  if (count > (detail ? 40_000 : 5000) || glb.length > (detail ? 1_500_000 : 250_000)) throw new Error(`Over budget: ${count} triangles, ${glb.length} bytes`)
  const out = new URL(`../models/carowinds-ripcord${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${count} triangles, ${glb.length} bytes`)
}

if (import.meta.main) {
  await write(false)
  await write(true)
}
