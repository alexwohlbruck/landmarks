/**
 * Fernmeldeturm Rostock (Stadtweide, Am Richtfunkturm): procedural, CC0-1.0.
 * bun generators/rostock-fernmeldeturm.ts
 *
 * Writes the low model and the detail model (from zoom 16). The detail model
 * is the same tower with the radial brackets under its five platforms, the
 * small satellite dishes and the dishes' posts, the panel antennas on the
 * shaft and the mast,
 * the cable stubs on the shaft, the scaffold cage round the mast's foot and
 * the cross arm near the tip. No railings, ladders or cables (STYLE.md).
 * Both models carry the seven big drum dishes that break the platforms'
 * outline in every photo, turned as the 2011 photo shows them.
 *
 * The 1968-69 telecom tower of the Deutsche Post (now Deutsche Funkturm),
 * Rostock's tallest structure: a slim sixteen-sided concrete shaft on a
 * concrete cone at its foot, five thin round antenna platforms in pairs
 * (two, two and one), a round equipment cabin on top, and a red-and-white
 * steel mast: a banded drum in a scaffold cage, a dark disc, then a slim
 * tube mast and a rod to 140 m.
 *
 * Map frame: x east, y north, z up, metres; bearing 0 (the tower is round).
 * Origin: the shaft's axis, the centre of the OSM shaft and platform parts
 * (way/203984881 and its stacked parts), 12.077955 54.071450; y = 0 is the
 * ground at the foot (flat: the bare earth varies 0.6-0.9 m over 30 m).
 *
 * Published (German Wikipedia, "Fernmeldeturm Rostock",
 * https://de.wikipedia.org/wiki/Fernmeldeturm_Rostock; Wikidata Q1393075):
 * - 140 m total height; built 1968-69; concrete and reinforced concrete;
 * - a public platform at 100 m (102 m in the article's text), closed in the
 *   1980s; the tower was rebuilt in the 1990s and repainted in Telekom grey;
 * - two lit magenta "T" signs on the north and south sides, taken down in the
 *   mid-2010s. They are not modelled (no longer there).
 *
 * Measured, surface model and bare earth, 1 m: © GeoBasis-DE/M-V 2024, DOM1
 * (WCS https://www.geodaten-mv.de/dienste/dom_wcs) and DGM (WCS
 * https://www.geodaten-mv.de/dienste/dgm_wcs):
 * - the cabin roof at 108 m over the ground, about 7.5 m across;
 * - the conical foot: about 5 m high 6.5 m from the axis, 3.5 m at 7 m,
 *   1 m at 7.8 m; it meets the shaft under the lowest platform, where the
 *   surface model can't see (estimated 11.6 m, from its slope and OSM's
 *   20 m "pyramidal" part way/206309447 of radius 7.3);
 * - the entrance hall on the north-west, 4.5 m high, flat.
 * Orthophoto: © GeoBasis-DE/M-V 2024, 20 cm DOP (WMS
 * https://www.geodaten-mv.de/dienste/adv_dop): the top platform's dark deck
 * 12.9 m across round the spoked cabin roof, the pale concrete cone 15.3 m
 * across at the foot, and the entrance hall's light frame and dark roof.
 *
 * Measured off An-d's 2011 photo (from the south-south-west, nearly level,
 * telephoto, verticals parallel), at 46.9 px/m across (shaft taken as 7.4 m,
 * OSM and the surface model) and 40 px/m up (foreshortened; fixed by the
 * 108 m cabin roof): platform decks at 81.2, 84.8, 91.8, 95.3 and 102.3 m
 * (OSM's parts say 81, 84, 91, 94 and 101); platforms 12.6 m across (OSM
 * says 10.6; the photo and the orthophoto agree on 12.4-12.9); the cabin
 * 4.7 m tall with a dark roof rim; the mast's banded drum 1.6 m across to
 * 114.4 m, the disc 4.2 m across to 115.8 m, an orange collar to 117.1 m,
 * the tube mast's red and white bands at 120.1, 124.0, 128.2 and 132.6 m,
 * the cross arm at 132.6 m; the shaft's sixteen facets; two rings of cable
 * stubs 5.5 and 11.8 m under the lowest platform.
 * Estimated: the platforms' 0.65 m white fascia and the depth of their
 * brackets (1.1 m under the fascia, from the photo's view from below); the
 * rod from 133.7 m to the published 140 m (the photo's tip reads 137.8 m);
 * the slight taper of the shaft (7.7 m at the foot to 7.5 m at the top, from
 * the photo's 4%); the dish and panel positions round the tower (only one
 * side is photographed; they are placed from the photo and repeated
 * sparsely, alternating sides); the obstruction light on the tip (no night
 * photo; the tower must carry one at 140 m).
 *
 * Doubts:
 * - Only two licensed photos exist (2009 and 2011), both from about the
 *   south-south-west and both with the foot behind trees. The cone at the
 *   foot rests on the surface model, the orthophoto and OSM only, and the
 *   entrance hall (OSM part way/204515959) on the orthophoto and the surface
 *   model: drawn as a plain glazed hall with a light frame and grey roof.
 * - The antennas change often; the detail model shows the 2011 set, minus
 *   the T signs.
 * - The tower is unlit at night apart from the obstruction light; the
 *   entrance hall's glazing is drawn as `window`.
 *
 * Colours (daylight photos): pale grey concrete on the shaft, cone and
 * cabin; white platform fascias; grey brackets and decks; signal orange-red
 * and white on the mast; a dark slate disc on the mast.
 *
 * Photos (evidence, Wikimedia Commons):
 * - "Fernmeldeturm Rostock.jpg", An-d, 21 October 2011, CC BY-SA 3.0
 *   https://commons.wikimedia.org/wiki/File:Fernmeldeturm_Rostock.jpg
 * - "Fernsehturm Rostock.jpg", Ch. Pagenkopf, 1 March 2009, CC BY-SA 3.0
 *   https://commons.wikimedia.org/wiki/File:Fernsehturm_Rostock.jpg
 * Look-only: none.
 *
 * OSM (© OpenStreetMap contributors, ODbL): outline way/203984889
 * (building=yes, man_made=communications_tower, height 140), the shaft
 * way/203984881, the platform parts way/203984883, 203984884, 203984886,
 * 203984887, 203984888, the mast parts way/203984882 and 203984885, the
 * cone way/206309447 and the entrance hall way/204515959.
 */
import { closeBacks } from './close-backs'
import { Part, writeGlb, cross, len, sub, type V3 } from './mesh'
import { finish } from './palette'
import { lathe } from './berlin-fernsehturm'
import { save } from './atl-flatiron-building'

const ID = 'rostock-fernmeldeturm'
const NAME = 'Fernmeldeturm Rostock'
const HEIGHT = 140
const TAU = Math.PI * 2

type RZ = [number, number]

// ── Measured and estimated heights ──
const CONE: RZ[] = [[7.35, 0], [7.3, 0.8], [6.6, 4.2], [5.6, 7.6], [4.65, 10.1], [3.95, 11.6], [3.7, 11.6]]
const SHAFT_FOOT = 11.6
const SHAFT_R0 = 3.85, SHAFT_R1 = 3.75
const DECKS = [81.2, 84.8, 91.8, 95.3, 102.3]
const PLAT_R = 6.3
const FASCIA = 0.65
const BRACKET = 1.1
const CABIN_TOP = 107.05
const ROOF = 108
const DRUM = { r: 0.8, top: 114.4 }
const DISC = { r: 2.1, z0: 114.4, z1: 115.8 }
const COLLAR_TOP = 117.1
const TUBE_TOP = 133.7

/** Shaft circumradius at height z (a straight taper). */
const shaftR = (z: number) => SHAFT_R0 + ((SHAFT_R1 - SHAFT_R0) * (z - SHAFT_FOOT)) / (ROOF - SHAFT_FOOT)

// ── Small solids ──
const toward = (deg: number): V3 => [Math.sin((deg * Math.PI) / 180), Math.cos((deg * Math.PI) / 180), 0]
const add = (a: V3, b: V3, s = 1): V3 => [a[0] + b[0] * s, a[1] + b[1] * s, a[2] + b[2] * s]
const at = (deg: number, r: number, z: number): V3 => add([0, 0, z], toward(deg), r)

/** A prism or frustum about the axis, flat sides, optional caps. */
function prism(p: Part, z0: number, z1: number, r0: number, r1 = r0, sides = 16, caps = true, phase = 0) {
  const ring = (r: number, z: number): V3[] =>
    Array.from({ length: sides }, (_, i) => [r * Math.cos(phase + (i / sides) * TAU), r * Math.sin(phase + (i / sides) * TAU), z])
  const a = ring(r0, z0), b = ring(r1, z1)
  p.loft([a, b])
  if (caps) {
    p.cap(b, true)
    p.cap(a, false)
  }
}
function basis(d: V3): [V3, V3] {
  const l = len(d) || 1, n: V3 = [d[0] / l, d[1] / l, d[2] / l]
  const c = cross(Math.abs(n[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1], n)
  const cl = len(c), u: V3 = [c[0] / cl, c[1] / cl, c[2] / cl]
  return [u, cross(n, u)]
}
const circle = (c: V3, u: V3, v: V3, r: number, n: number): V3[] =>
  Array.from({ length: n }, (_, i) => add(add(c, u, r * Math.cos((i / n) * TAU)), v, r * Math.sin((i / n) * TAU)))
/** A thin closed member from a to b, n sides, w from axis to edge. */
function strut(p: Part, a: V3, b: V3, w: number, n = 4) {
  const [u, v] = basis(sub(b, a))
  const ra = circle(a, u, v, w, n), rb = circle(b, u, v, w, n)
  p.loft([ra, rb])
  p.cap(rb, true)
  p.cap(ra, false)
}
/** A box standing at bearing `deg`, centred `r` out: `w` across, `t` deep, z0 to z1. */
function box(p: Part, deg: number, r: number, w: number, t: number, z0: number, z1: number) {
  const out = toward(deg), side = toward(deg + 90)
  const ring = (z: number): V3[] => {
    const c = at(deg, r, z)
    const q = ([[-1, -1], [1, -1], [1, 1], [-1, 1]] as const).map(([i, j]) => add(add(c, side, (i * w) / 2), out, (j * t) / 2))
    const turn = (q[1][0] - q[0][0]) * (q[2][1] - q[0][1]) - (q[1][1] - q[0][1]) * (q[2][0] - q[0][0])
    return turn > 0 ? q : q.reverse()
  }
  const lo = ring(z0), hi = ring(z1)
  p.loft([lo, hi])
  p.cap(hi, true)
  p.cap(lo, false)
}
/** A drum dish centred at c facing along d: face, rim and back. */
function drum(face: Part, back: Part, c: V3, d: V3, r: number, depth: number, n = 12) {
  const [u, v] = basis(d)
  const rear = circle(add(c, d, -depth / 2), u, v, r * 0.8, n)
  const front = circle(add(c, d, depth / 2), u, v, r, n)
  back.loft([rear, front])
  for (let i = 1; i < n - 1; i++) {
    face.tri(front[0], front[i], front[i + 1])
    back.tri(rear[0], rear[i + 1], rear[i])
  }
}
/** An obstruction light bead. */
function bead(p: Part, c: V3, s: number) {
  const [x, y, z] = c
  const e: V3[] = [[x + s, y, z], [x, y + s, z], [x - s, y, z], [x, y - s, z]]
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4
    p.tri(e[i], e[j], [x, y, z + s])
    p.tri(e[j], e[i], [x, y, z - s])
  }
}

// ── The entrance hall (OSM way/204515959, north-west), in the model frame ──
const HALL: [number, number][] = [
  [-6.47, 1.38], [-0.54, 6.4], [-1.16, 7.19], [-2.9, 9.42], [-4.53, 8.93], [-6.48, 7.75], [-8.04, 6.24], [-9.06, 4.63], [-7.04, 2.13],
]
const HALL_TOP = 4.5

if (import.meta.main) {
  await build(true)
  await build(false)
}

async function build(low: boolean) {
  const concrete = new Part() // shaft, cone, cabin
  const white = new Part()    // platform fascias, mast white, hall frame
  const grey = new Part()     // decks, brackets, roof rims, disc, hall roof, cage
  const red = new Part()      // mast orange-red
  const lamps = new Part()    // obstruction light
  const glazing = new Part()  // entrance hall glazing

  const ROUND = low ? 32 : 48

  // ── The conical foot ──
  lathe(CONE, () => concrete, ROUND, 30)

  // ── The shaft: sixteen flat facets, a slight straight taper ──
  prism(concrete, SHAFT_FOOT - 0.4, DECKS[4], shaftR(SHAFT_FOOT - 0.4), shaftR(DECKS[4]), 16, false, Math.PI / 16)

  // ── Platforms: white fascia, grey deck, a grey underside (low) or brackets (detail) ──
  for (const d of DECKS) {
    const r = shaftR(d) * Math.cos(Math.PI / 16) - 0.02
    if (low) {
      lathe([
        [r, d - FASCIA - BRACKET], [PLAT_R - 0.25, d - FASCIA],
      ], () => grey, ROUND, 10)
    } else {
      // The thin slab's underside and radial brackets.
      lathe([[r, d - 0.35], [PLAT_R - 0.2, d - 0.35], [PLAT_R - 0.25, d - FASCIA]], () => grey, ROUND, 10)
      const n = 16
      for (let i = 0; i < n; i++) {
        const a = (i + 0.5) * (360 / n)
        const w = 0.14
        const side = toward(a + 90)
        const p0 = at(a, r, d - 0.35), p1 = at(a, PLAT_R - 0.25, d - 0.35), p2 = at(a, r, d - FASCIA - BRACKET)
        for (const s of [-1, 1]) {
          const q0 = add(p0, side, s * w), q1 = add(p1, side, s * w), q2 = add(p2, side, s * w)
          // (q0, q1, q2) faces -side: wound so each side faces outward
          if (s < 0) grey.tri(q0, q1, q2)
          else grey.tri(q0, q2, q1)
        }
        // bottom edge of the bracket
        const b0 = add(p1, side, -w), b1 = add(p1, side, w), b2 = add(p2, side, w), b3 = add(p2, side, -w)
        grey.quad(b0, b1, b2, b3) // facing down and out
      }
    }
    // Fascia and deck.
    lathe([
      [PLAT_R - 0.25, d - FASCIA], [PLAT_R, d - FASCIA + 0.05], [PLAT_R, d - 0.08], [PLAT_R - 0.1, d],
    ], () => white, ROUND, 30)
    lathe([[PLAT_R - 0.1, d], [r, d]], () => grey, ROUND, 10)
  }

  // ── The cabin: round, a dark rim, the roof ──
  const cabinR = shaftR(DECKS[4]) - 0.05
  lathe([[cabinR, DECKS[4]], [cabinR, CABIN_TOP]], () => concrete, ROUND, 10)
  lathe([[cabinR, CABIN_TOP], [cabinR + 0.25, CABIN_TOP + 0.1], [cabinR + 0.25, ROOF], [DRUM.r, ROOF]], () => grey, ROUND, 30)

  // ── The mast: banded drum, disc, collar, tube, rod ──
  const DRUM_K = low ? 12 : 16
  const banded = (z0: number, r: number, bands: [Part, number][], k: number) => {
    for (const [p, z1] of bands) {
      prism(p, z0, z1, r, r, k, false)
      z0 = z1
    }
  }
  banded(ROOF, DRUM.r, [[white, 110.65], [red, 113.0], [white, DRUM.top]], DRUM_K)
  // Disc: a cone underneath, a rim, a flat top.
  lathe([[DRUM.r, DISC.z0], [DISC.r - 0.1, DISC.z1 - 0.45], [DISC.r, DISC.z1 - 0.4], [DISC.r, DISC.z1], [0.75, DISC.z1]], () => grey, low ? 16 : 24, 30)
  // Orange collar.
  prism(red, DISC.z1, COLLAR_TOP, 0.78, 0.72, DRUM_K, true)
  // The tube mast (drawn bolder in the low model).
  const tubeR = low ? 0.45 : 0.32
  const TK = low ? 8 : 12
  banded(COLLAR_TOP, tubeR, [[white, 120.1], [red, 124.0], [white, 128.2], [red, 132.6], [white, TUBE_TOP]], TK)
  prism(white, TUBE_TOP - 0.01, TUBE_TOP, tubeR, tubeR, TK, true) // the tube's top, closed
  // Rod to the tip.
  prism(grey, TUBE_TOP - 0.2, HEIGHT - (low ? 0.5 : 0.35), low ? 0.16 : 0.08, low ? 0.12 : 0.06, 6, true)
  // Cross arm at 132.6 m.
  box(red, 90, 0, 1.6, 0.22, 132.45, 132.75)

  // Obstruction light on the tip.
  bead(lamps, [0, 0, HEIGHT - (low ? 0.5 : 0.35)], low ? 0.5 : 0.35)

  // ── Entrance hall: glazed walls between a light frame, a grey roof ──
  {
    const ring = HALL.map(([x, y]) => [x, y] as [number, number])
    // counter-clockwise from above
    const area = ring.reduce((s, p, i) => s + p[0] * ring[(i + 1) % ring.length][1] - ring[(i + 1) % ring.length][0] * p[1], 0)
    const ccwRing = area < 0 ? [...ring].reverse() : ring
    const lvl = (z: number): V3[] => ccwRing.map(([x, y]) => [x, y, z])
    white.loft([lvl(0), lvl(0.35)])
    glazing.loft([lvl(0.35), lvl(HALL_TOP - 0.45)])
    white.loft([lvl(HALL_TOP - 0.45), lvl(HALL_TOP)])
    // Roof: fan from the centroid (the ring is star-shaped about it).
    const cx = ccwRing.reduce((s, p) => s + p[0], 0) / ccwRing.length, cy = ccwRing.reduce((s, p) => s + p[1], 0) / ccwRing.length
    for (let i = 0; i < ccwRing.length; i++) {
      const a = ccwRing[i], b = ccwRing[(i + 1) % ccwRing.length]
      grey.tri([cx, cy, HALL_TOP], [a[0], a[1], HALL_TOP], [b[0], b[1], HALL_TOP])
    }
    // Corner posts on the glazing.
    if (!low) {
      for (const [x, y] of ccwRing) {
        const r = Math.hypot(x, y)
        if (r < 7.2) continue
        const deg = (Math.atan2(x, y) * 180) / Math.PI
        box(white, deg, r - 0.12, 0.3, 0.3, 0.35, HALL_TOP - 0.45)
      }
    }
  }

  // ── The big drum dishes that break the platforms' outline (both models);
  // the photographed (south-south-west) side, repeated sparsely round. ──
  const dish = (i: number, deg: number, rad: number, lift: number, aim = deg) => {
    const z = DECKS[i] + lift
    const rr = PLAT_R - 0.2
    const c = at(deg, rr, z)
    drum(white, grey, c, toward(aim), rad, rad * 0.7, low ? 10 : 12)
    if (!low) strut(grey, at(deg, rr - rad * 0.6, DECKS[i]), at(deg, rr - rad * 0.6, z + rad * 0.3), 0.08)
  }
  dish(4, 290, 1.15, 1.4, 245)
  dish(4, 115, 1.15, 1.4, 160)
  dish(4, 20, 0.95, 1.3)
  dish(3, 288, 1.0, 1.0, 245)
  dish(3, 112, 1.0, 0.9, 160)
  dish(2, 80, 0.85, 1.0, 120)
  dish(2, 250, 0.8, 1.0)

  // ── Detail only ──
  if (!low) {
    // Cable stubs on the shaft, two rings under the lowest platform.
    for (const z of [DECKS[0] - 5.5, DECKS[0] - 11.8]) {
      for (let i = 0; i < 8; i++) {
        const deg = i * 45 + 11.25
        const r = shaftR(z) * Math.cos(Math.PI / 16)
        strut(grey, at(deg, r - 0.1, z), at(deg, r + 0.9, z), 0.28, 8)
      }
    }
    // The scaffold cage round the drum: four posts and rings.
    const C = 2.05
    for (let i = 0; i < 4; i++) {
      const deg = 45 + i * 90
      strut(grey, at(deg, C * Math.SQRT2, ROOF), at(deg, C * Math.SQRT2, DRUM.top), 0.09)
    }
    for (const z of [109.6, 111.2, 112.8, DRUM.top - 0.1]) {
      for (let i = 0; i < 4; i++) {
        const a = at(45 + i * 90, C * Math.SQRT2, z), b = at(135 + i * 90, C * Math.SQRT2, z)
        strut(grey, a, b, 0.07)
      }
    }
    // Flared foot of the tube mast: four white legs.
    for (let i = 0; i < 4; i++) strut(white, at(i * 90 + 45, 0.7, COLLAR_TOP), at(i * 90 + 45, 0.3, 120.1), 0.1)
    // Panel antennas on the tube mast.
    for (const deg of [20, 140, 260]) box(white, deg, tubeR + 0.25, 0.4, 0.2, 120.6, 123.4)
    for (const deg of [80, 200]) box(white, deg, tubeR + 0.25, 0.4, 0.2, 128.8, 131.0)
    // Small lattice head above the cross arm.
    for (let i = 0; i < 4; i++) strut(white, at(i * 90 + 45, 0.3, 132.75), at(i * 90 + 45, 0.2, TUBE_TOP), 0.06)

    // Small satellite dishes on the second platform.
    dish(1, 185, 0.5, 1.2, 200)
    dish(1, 205, 0.6, 1.6, 200)
    dish(1, 225, 0.4, 1.0, 220)
    dish(1, 60, 0.6, 1.4)
    // Panel antennas and cabinets on the shaft between platforms.
    const onShaft = (deg: number, z0: number, z1: number) => {
      const r = shaftR(z0) * Math.cos(Math.PI / 16)
      box(white, deg, r + 0.25, 0.55, 0.45, z0, z1)
    }
    for (const [deg, z0, z1] of [
      [150, 86.2, 87.4], [150, 88.0, 89.2], [150, 96.5, 97.8], [150, 98.4, 99.6], [158, 92.6, 93.8],
      [330, 86.2, 87.4], [330, 96.5, 97.8], [330, 98.4, 99.6], [60, 87.0, 88.6], [240, 97.0, 98.6],
    ] as [number, number, number][]) onShaft(deg, z0, z1)
  }

  const used = [
    { part: concrete, material: finish('fmt-concrete', 0xdcdbd6) },
    { part: white, material: finish('fmt-white', 0xf2f1ed) },
    { part: grey, material: finish('fmt-grey', 0x868e94) },
    { part: red, material: finish('fmt-mast-red', 0xd9633d) },
    { part: lamps, material: finish('neon-obstruction-red', 0xe5382c) },
    { part: glazing, material: finish('window', 0x64798a) },
  ].filter((p) => p.part.triangles > 0)
  const extras = { bearing: 0, elevation: 0, height: HEIGHT }
  closeBacks(used)
  if (low) return save(ID, NAME, used, extras, 5000)
  const triangles = used.reduce((n, p) => n + p.part.triangles, 0)
  const glb = writeGlb(NAME, used, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; origin at the ground anchor', ...extras })
  if (triangles > 40000 || glb.length > 1_500_000) throw new Error(`detail over budget: ${triangles} triangles, ${glb.length} bytes`)
  const out = new URL(`../models/${ID}.detail.glb`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(used.map((p) => `${p.material.name}: ${p.part.triangles}`).join(', '))
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}
