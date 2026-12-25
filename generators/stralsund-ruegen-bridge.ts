/**
 * Rügenbrücke, Stralsund (2007; Schüßler-Plan with André Keipke) —
 * procedural, CC0-1.0.
 * bun generators/stralsund-ruegen-bridge.ts
 *
 * The whole 2,831 m road bridge of the second Strelasund crossing, from the
 * mainland abutment over the Ziegelgraben and Dänholm to the causeway at
 * Altefähr: the cable-stayed main bridge with its pylon, and the five approach
 * viaducts with their piers. Writes a low model and a detail model (railing
 * posts, wind screens, crash barriers, stay sockets, rounder columns).
 *
 * What makes it the Rügenbrücke:
 *  1. one pale pylon of two upright, teardrop-shaped legs, 127.75 m high,
 *     their tops cut on a slant, tied by three round bars and nothing else;
 *  2. 32 stays in two parallel harps, eight each way from each leg, steeper on
 *     the short (mainland) side;
 *  3. the slim blue steel box that climbs over the water on twin concrete
 *     columns, with a pale edge and a blue railing along all of it;
 *  4. the long S on plan: a curve up from the mainland, then a straight fall;
 *  5. the piers: blue Y struts where 72 m are spanned near the station, and
 *     the two pairs of concrete "cheeks" that rise beside the road where the
 *     main bridge starts and ends.
 *
 * Frame: x east, y north, z up, metres; origin on the road's axis at the
 * pylon, on the water. Bearing 0. Everything is laid out along the axis as
 * (s, o, z): s metres from the south end of OSM way/29315157, o to the right
 * of travel to Rügen (southeast).
 *
 * Plan. The axis is OSM's road (ways 29315157 and 241169598), because that is
 * where the map draws the road the model carries. In the curve (s = 0..750)
 * OSM had it up to 7.4 m southeast of the real deck; the axis here is the
 * corrected line, on the deck's middle in the surface model and the
 * orthophoto to 0.35 m, as corrected in OSM changeset 193710406. On it the two
 * mainland viaducts measure 328.3 and 317.5 m, against 327.5 and 317 published.
 *
 * Roadway heights (ROAD): measured, metres above DHHN2016, which is what the
 * map's terrain uses here and within a few centimetres of EGM96's zero: 9.6 m
 * at the south abutment, 45.8 m at the crest (s = 987), 8.6 m at the north one.
 * The same readings are in catalog/roadways/stralsund-ruegen-bridge.json.
 * y = 0 is the water of the Strelasund.
 *
 * Sources:
 * - © GeoBasis-DE/M-V (CC BY 4.0): DOM1 surface model, 1 m (road heights, rms
 *   3 cm off the profile; the deck's 16 m width; the cheeks, 3.1 m over the
 *   road at s = 643 and 1226); DGM (the ground under every pier); orthophoto,
 *   0.2 m (expansion joints, sign gantries, stay anchors, pier shadows).
 * - OSM: the axis; outlines way/1251128364, 1251128369, 696903103; pylon parts
 *   way/697273397..697273402 (legs 3.1 m thick, a pier 4.3 m by 22 m).
 * - Published: de.wikipedia "Strelasundquerung": lengths 327.5 + 317 + 583.3 +
 *   532.3 + 532.2 + 539 m with 10, 6, 6, 10, 10 and 10 spans, main spans 126
 *   and 198 m, pylon 127.75 m on a base of about 40 m, 32 stays 180 mm thick,
 *   72 m between the Y piers. Structurae "Ziegelgrabenbrücke": spans 54, 72,
 *   126, 198, 72, 59.2 m; deck 15.0 m, pylon 20.586 m wide.
 * - Photos, Wikimedia Commons: "Stralsund, Rügenbrücke, Detail, a..j" and
 *   "Stralsund, Rügenbrücke, vom Dänholm aus, a, b" (Klugschnacker, CC BY-SA
 *   3.0; pylon, box, stays, railing); "Neue Rügenbrücke Stralsund-20170927- MG
 *   7871" (CC BY-SA 4.0) and "Rügenbrücke04" (public domain; the piers and a
 *   cheek); "Most w Stralsundzie - panoramio - 7alaskan (1)" (CC BY-SA 3.0) and
 *   "Rügenbrücke von Mahnkesche Wiese" (CC0; the Y piers); "Rügenbrücke von
 *   Dänholm Richtung Rügen Bild 1" (CC BY-SA 4.0) and "Stralsund, Rügenbrücke,
 *   Pfeiler, 1, 2 (2007-03-12)" (CC BY-SA 2.5; the piers in the Strelasund);
 *   "Rügendamm - panoramio (4)" (CC BY-SA 3.0; the cheeks from the road).
 *
 * Measured from photos: the first Y pier at s = 424, by resecting the panoramio
 * photo against the pylon, a gantry and the pier at the joint.
 * Estimated: the box's depth (3.5 m) and the viaducts' (2.1, 3.5, 3.3 m); the
 * columns' sizes; equal spans within the 532 and 539 m viaducts (two pier
 * shadows at 53 m from the joint and from each other bear this out) and within
 * the first one; the piers at s = 545 and 594.
 * Doubts: no photo shows the piers of the first viaduct (s = 0..326) clearly:
 * they are plain pairs of columns under its two webs. The abutments are plain
 * walls. The road's crossfall (1 to 2 %) is left out, as the map draws it flat.
 *
 * Night: the deck and the pylon are left dark, since the only night photo is of
 * the opening's light show; the red warning lights on the pylon's tips glow.
 */
import { writeFileSync } from 'node:fs'
import { Part, writeGlb, cross, sub, type MaterialSpec, type V3 } from './mesh'
import { bead, face, rod, tube } from './bridge-kit'
import { finish, PALETTE } from './palette'

export const ANCHOR: [number, number] = [13.1098638, 54.3077084]

/** OSM's road, south to north: way/166260495's start, then 29315157 and 241169598. */
const AXIS: [number, number][] = [[13.1011508, 54.3012555], [13.1017881, 54.3015299], [13.1020873, 54.3016845], [13.1022339, 54.3017683], [13.1023678, 54.3018467], [13.1025661, 54.3019768], [13.1027222, 54.3020846], [13.1028794, 54.3022028], [13.103019, 54.3023184], [13.103143, 54.3024286], [13.1032362, 54.30252], [13.1033415, 54.3026301], [13.1034295, 54.3027278], [13.1035311, 54.3028476], [13.103617, 54.3029663], [13.103709, 54.3030988], [13.1037764, 54.3032113], [13.1038859, 54.3034205], [13.1039425, 54.3035492], [13.1040922, 54.30391], [13.1042357, 54.3042702], [13.1043366, 54.3044894], [13.1044952, 54.3047656], [13.1046769, 54.3050101], [13.1048885, 54.3052471], [13.105107, 54.3054511], [13.1052877, 54.3055943], [13.1055253, 54.3057579], [13.1057476, 54.305899], [13.1060732, 54.3060768], [13.1064049, 54.306234], [13.1066806, 54.3063555], [13.1084811, 54.3071202], [13.1088516, 54.3072794], [13.111517, 54.3084092], [13.1118855, 54.3085623], [13.1123945, 54.3087757], [13.1130719, 54.3090648], [13.1143619, 54.3096194], [13.1147012, 54.3097747], [13.115274, 54.3100492], [13.1324024, 54.3191885], [13.1328826, 54.3194442]]

/** The road's height every 30 m from s = -10, metres above the water. */
const ROAD = [9.42, 10.63, 11.81, 12.99, 14.19, 15.4, 16.59, 17.8, 19.0, 20.2, 21.42, 22.65, 23.9, 25.11, 26.28, 27.49, 28.71, 29.91, 31.11, 32.3, 33.51, 34.71, 35.9, 37.08, 38.27, 39.46, 40.68, 41.89, 43.08, 44.06, 44.79, 45.27, 45.66, 45.84, 45.84, 45.6, 45.15, 44.47, 43.6, 42.54, 41.35, 40.18, 38.97, 37.76, 36.57, 35.38, 34.18, 32.97, 31.73, 30.52, 29.32, 28.12, 26.94, 25.73, 24.53, 23.33, 22.13, 20.97, 19.83, 18.95, 18.13, 17.3, 16.59, 16.0, 15.48, 15.05, 14.69, 14.44, 14.22, 13.99, 13.79, 13.58, 13.36, 13.14, 12.95, 12.77, 12.55, 12.36, 12.12, 11.9, 11.7, 11.48, 11.28, 11.07, 10.85, 10.63, 10.44, 10.2, 10.01, 9.84, 9.62, 9.4, 9.18, 8.97, 8.72]
/** The ground (DGM) every 25 m from s = 0, metres above the water. */
const GROUND = [6.0, 5.9, 4.5, 3.9, 3.5, 2.9, 2.7, 2.6, 2.5, 2.4, 2.3, 2.5, 2.7, 2.9, 2.7, 2.9, 3.1, 3.1, 3.2, 2.9, 3.1, 2.7, 2.7, 3.0, 3.6, 4.1, 3.9, 3.9, 3.6, 3.7, 3.1, 2.2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1.7, 0, 0, 1.8, 1.9, 2.3, 2.7, 2.9, 3.1, 3.2, 3.0, 2.6, 2.8, 2.6, 3.8, 4.9, 2.5, 2.5, 2.5, 2.2, 2.1, 2.2, 2.2, 2.3, 2.2, 2.4, 2.1, 1.7, 1.5, 1.4]

const table = (v: number[], from: number, step: number) => (s: number) => {
  const f = Math.min(Math.max((s - from) / step, 0), v.length - 1.0001), i = Math.floor(f)
  return v[i] + (v[i + 1] - v[i]) * (f - i)
}
export const road = (s: number) => s > 2810 ? 8.72 - (s - 2810) * 0.0065 : table(ROAD, -10, 30)(s)
const ground = (s: number) => s > 1840 ? 0 : table(GROUND, 0, 25)(s)
/** Where a pier's shaft ends: on the ground; the one at s = 1439 stands on a bank and goes down to its low side. */
const footing = (s: number) => ground(s) - (Math.abs(s - 1439) < 1 ? 0.8 : 0)

// ---- The axis ----------------------------------------------------------------

export const NODES = (() => {
  // Metres as the map scales a model at its anchor (Web Mercator, planFrame in src/roadways.ts).
  const merc = (lat: number) => { const q = Math.sin((lat * Math.PI) / 180); return Math.log((1 + q) / (1 - q)) / (4 * Math.PI) }
  const k = 40_075_016.686 * Math.cos((ANCHOR[1] * Math.PI) / 180)
  const p = AXIS.map(([lng, lat]) => [((lng - ANCHOR[0]) / 360) * k, (merc(lat) - merc(ANCHOR[1])) * k])
  const s = [0]
  for (let i = 1; i < p.length; i++) s.push(s[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]))
  return p.map(([x, y], i) => ({ x, y, s: s[i] - s[1] }))
})()
const raw = (s: number): [number, number] => {
  let i = 1
  while (i < NODES.length - 1 && NODES[i].s < s) i++
  const a = NODES[i - 1], b = NODES[i], t = (s - a.s) / (b.s - a.s)
  return [a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t]
}
/** The point o to the right of the axis at s, at height z; the axis is eased over its nodes. */
export const at = (s: number, o: number, z: number): V3 => {
  const [ax, ay] = raw(s - 7), [bx, by] = raw(s + 7), [mx, my] = raw(s)
  const l = Math.hypot(bx - ax, by - ay)
  return [mx * 0.5 + (ax + bx) * 0.25 + (o * (by - ay)) / l, my * 0.5 + (ay + by) * 0.25 - (o * (bx - ax)) / l, z]
}
/** A unit vector in the map frame for a direction (along, right, up) at s. */
const dir = (s: number, along: number, right: number, up: number): V3 => {
  const [ax, ay] = raw(s - 7), [bx, by] = raw(s + 7), h = Math.hypot(bx - ax, by - ay), l = Math.hypot(along, right, up) || 1
  const [ux, uy] = [(bx - ax) / h, (by - ay) / h]
  return [(ux * along + uy * right) / l, (uy * along - ux * right) / l, up / l]
}

// ---- Shapes on the axis --------------------------------------------------------

type Pt = [o: number, dz: number]
/** Sweeps an open section, walked from the top outside down and in, along stations; o is mirrored for the left half. */
function sweep(p: Part, section: Pt[], ss: number[], sides: number[] = [1, -1], base: (s: number) => number = road) {
  for (const m of sides) for (let i = 0; i + 1 < section.length; i++) {
    const [oa, da] = section[i], [ob, db] = section[i + 1]
    // Outside lies to the left of a walk down the right-hand flank and in under the deck.
    const no = -(db - da) * m, nz = ob - oa
    for (let k = 0; k + 1 < ss.length; k++) {
      const a = ss[k], b = ss[k + 1]
      face(p, at(a, oa * m, base(a) + da), at(b, oa * m, base(b) + da), at(b, ob * m, base(b) + db), at(a, ob * m, base(a) + db), dir((a + b) / 2, 0, no, nz))
    }
  }
}
/** Closes a half section up to `top` at s, both halves, facing back (-1) or on (1). */
function bulkhead(p: Part, section: Pt[], s: number, facing: number, top = -0.3) {
  for (const m of [1, -1]) for (let i = 0; i + 1 < section.length; i++) {
    const [oa, da] = section[i], [ob, db] = section[i + 1]
    if (Math.abs(oa - ob) < 0.01) continue
    face(p, at(s, oa * m, road(s) + da), at(s, ob * m, road(s) + db), at(s, ob * m, road(s) + top), at(s, oa * m, road(s) + top), dir(s, facing, 0, 0))
  }
}
/** A plan ring (along, right) lofted between two heights at s, smooth round its curves, sharp at its corners. */
type Ring = [along: number, right: number][]
function shaft(p: Part, s: number, ring: Ring, z0: number | ((o: number) => number), z1: number | ((o: number) => number), caps: { top?: boolean; bottom?: boolean } = {}) {
  const n = ring.length, lo = typeof z0 === 'number' ? () => z0 : z0, hi = typeof z1 === 'number' ? () => z1 : z1
  const mid = ring.reduce((c, q) => [c[0] + q[0] / n, c[1] + q[1] / n], [0, 0])
  const normal = (i: number): [number, number] => {
    const a = ring[i % n], b = ring[(i + 1) % n], v: [number, number] = [b[1] - a[1], -(b[0] - a[0])], l = Math.hypot(...v) || 1
    const flip = v[0] * ((a[0] + b[0]) / 2 - mid[0]) + v[1] * ((a[1] + b[1]) / 2 - mid[1]) < 0 ? -1 : 1
    return [(v[0] * flip) / l, (v[1] * flip) / l]
  }
  const V = ([a, o]: [number, number], z: number) => at(s + a, o, z)
  for (let i = 0; i < n; i++) {
    const a = ring[i], b = ring[(i + 1) % n], f = normal(i), before = normal(i + n - 1), after = normal(i + 1)
    const soft = (u: [number, number], v: [number, number]) => u[0] * v[0] + u[1] * v[1] > 0.7 ? dir(s, u[0] + v[0], u[1] + v[1], 0) : dir(s, f[0], f[1], 0)
    const na = soft(before, f), nb = soft(f, after)
    const [A, B, C, D] = [V(a, lo(a[1])), V(b, lo(b[1])), V(b, hi(b[1])), V(a, hi(a[1]))]
    p.tri(A, B, C, undefined, undefined, undefined, [na, nb, nb])
    p.tri(A, C, D, undefined, undefined, undefined, [na, nb, na])
  }
  for (const [on, z, up] of [[caps.top, hi, 1], [caps.bottom, lo, -1]] as [boolean | undefined, (o: number) => number, number][]) if (on)
    for (let i = 1; i + 1 < n; i++) {
      const [a, b, c] = [ring[0], ring[i], ring[i + 1]].map((q) => V(q, z(q[1])))
      const g = cross(sub(b, a), sub(c, a))
      if (g[2] * up > 0) p.tri(a, b, c)
      else p.tri(a, c, b)
    }
}
const block = (p: Part, s: number, a0: number, a1: number, o0: number, o1: number, z0: number, z1: number, caps = { top: true, bottom: true }) =>
  shaft(p, s, [[a0, o0], [a1, o0], [a1, o1], [a0, o1]], z0, z1, caps)

/** A column's half of a pier: flat inside at `gap`, its outer end a half ellipse `nose` deep; m picks the side. */
const nosed = (half: number, gap: number, out: number, nose: number, seg: number, m: number): Ring =>
  [[-half, gap * m], ...Array.from({ length: seg + 1 }, (_, i): [number, number] => {
    const t = (Math.PI * i) / seg
    return [-half * Math.cos(t), (out - nose + nose * Math.sin(t)) * m]
  }), [half, gap * m]]

// ---- The six bridges --------------------------------------------------------------

const JOINTS = [-2.5, 325.8, 643.3, 1226.2, 1758.2, 2290.2, 2831.2]
const PYLON = 896.3
const EDGE = 8, KERB = 6.2
/** Under each deck edge; the pale edge beam above is the same on all six. */
const EDGE_BEAM: Pt[] = [[KERB, -0.3], [KERB, 0.15], [EDGE, 0.15], [EDGE, -0.6], [7.7, -0.6]]
const T_BEAM: Pt[] = [[7.7, -0.6], [5, -0.85], [4.6, -2.1], [2.4, -2.1], [2.1, -0.9], [0, -0.9]]
const SLAB: Pt[] = [[7.7, -0.6], [3.8, -1.1]]
const BLUE_BOX: Pt[] = [[3.8, -1.1], [3.4, -3.5], [0, -3.5]]
const STEEL_BOX: Pt[] = [[7.7, -0.6], [7.7, -1.5], [4.3, -3.5], [0, -3.5]]
const HOLLOW_BOX: Pt[] = [[7.7, -0.6], [4.1, -1.1], [3.5, -3.3], [0, -3.3]]
const GANTRIES = [159.2, 375.6, 545.2, 766.2, 1057.8, 1333.2, 1599.2, 1918.2, 2237.2, 2560.2]

/** Harp anchors: height on the leg, and where the stay meets the deck, from the pylon. */
const STAYS = Array.from({ length: 8 }, (_, i) => ({ z: 66.5 + 8 * i, side: -(36 + 12.86 * i), main: 44.2 + 16.07 * i }))

const even = (a: number, b: number, n: number) => Array.from({ length: n - 1 }, (_, i) => a + ((b - a) * (i + 1)) / n)

function build(detail: boolean) {
  const pale = new Part(), blue = new Part(), concrete = new Part(), dark = new Part(), glass = new Part(), beacon = new Part()
  const SEG = detail ? 10 : 4

  // Stations: at the joints, along the curve every few metres, elsewhere where the grade changes.
  const stations = (a: number, b: number) => {
    const out = [a]
    let s = a
    while (s < b) {
      const step = s < 640 ? (detail ? 10 : 28) : s < 1300 || (s > 1700 && s < 2000) ? (detail ? 20 : 44) : (detail ? 40 : 100)
      s = b - s < step * 1.4 ? b : s + step
      out.push(s)
    }
    return out
  }

  // ---- Decks
  const decks: [Part, Pt[]][][] = [[[concrete, T_BEAM]], [[concrete, SLAB], [blue, BLUE_BOX]], [[blue, STEEL_BOX]], ...Array.from({ length: 3 }, (): [Part, Pt[]][] => [[concrete, HOLLOW_BOX]])]
  decks.forEach((layers, i) => {
    const ss = stations(JOINTS[i], JOINTS[i + 1])
    const edge = i === 2 ? pale : concrete
    sweep(edge, EDGE_BEAM, ss)
    bulkhead(edge, EDGE_BEAM.slice(2, 5), ss[0], -1, 0.15)
    bulkhead(edge, EDGE_BEAM.slice(2, 5), ss[ss.length - 1], 1, 0.15)
    for (const [s, e] of [[ss[0], -1], [ss[ss.length - 1], 1]]) for (const m of [1, -1])
      face(edge, at(s, KERB * m, road(s) - 0.3), at(s, 7.7 * m, road(s) - 0.3), at(s, 7.7 * m, road(s) + 0.15), at(s, KERB * m, road(s) + 0.15), dir(s, e, 0, 0))
    for (const [part, section] of layers) {
      sweep(part, section, ss)
      bulkhead(part, section, ss[0], -1)
      bulkhead(part, section, ss[ss.length - 1], 1)
    }
    // The deck slab the map's road lies on, 0.3 m under it.
    for (let k = 0; k + 1 < ss.length; k++)
      face(dark, at(ss[k], -KERB, road(ss[k]) - 0.3), at(ss[k + 1], -KERB, road(ss[k + 1]) - 0.3), at(ss[k + 1], KERB, road(ss[k + 1]) - 0.3), at(ss[k], KERB, road(ss[k]) - 0.3), [0, 0, 1])

    // ---- Railing, taller and glazed on the main bridge
    const tall = i === 2 ? 1.65 : 1.25
    if (!detail) {
      sweep(blue, [[7.55, 0.15], [7.55, tall], [7.75, tall], [7.75, 0.15]].map(([o, z]) => [o, z] as Pt), ss)
      return
    }
    sweep(blue, [[7.55, tall - 0.16], [7.55, tall], [7.75, tall], [7.75, tall - 0.16], [7.55, tall - 0.16]], ss)
    sweep(blue, [[7.6, 0.3], [7.6, 0.42], [7.7, 0.42], [7.7, 0.3], [7.6, 0.3]], ss)
    for (const m of [1, -1]) {
      for (let k = 0; k + 1 < ss.length; k++) {
        const [a, b] = [ss[k], ss[k + 1]]
        face(glass, at(a, 7.65 * m, road(a) + 0.42), at(b, 7.65 * m, road(b) + 0.42), at(b, 7.65 * m, road(b) + tall - 0.16), at(a, 7.65 * m, road(a) + tall - 0.16), dir(a, 0, m, 0))
      }
      const n = Math.round((JOINTS[i + 1] - JOINTS[i]) / 5)
      for (let k = 0; k <= n; k++) {
        const s = JOINTS[i] + 0.2 + ((JOINTS[i + 1] - JOINTS[i] - 0.4) * k) / n
        block(blue, s, -0.12, 0.12, 7.52 * m, 7.78 * m, road(s) + 0.15, road(s) + tall - 0.05, { top: false, bottom: false })
      }
    }
    sweep(dark, [[6.45, 0.45], [6.45, 0.8], [6.6, 0.8], [6.6, 0.45], [6.45, 0.45]], ss)
  })

  // ---- Piers
  type Pier = { s: number; half: number; gap: number; out: number; nose: number; soffit: number; beam?: number; base?: number }
  const pier = ({ s, half, gap, out, nose, soffit, beam = 0, base = 0 }: Pier) => {
    const z0 = footing(s), z1 = road(s) - soffit
    for (const m of [1, -1]) shaft(concrete, s, nosed(half, gap, out, nose, SEG, m), z0, z1, { top: true })
    // Between the columns: the wall at their foot, and the beam at their head.
    if (base) block(concrete, s, -half, half, -gap, gap, z0, ground(s) + base, { top: true, bottom: false })
    if (beam) block(concrete, s, -half, half, -gap, gap, z1 - beam, z1)
  }
  for (const s of even(JOINTS[0], JOINTS[1], 10)) pier({ s, half: 0.9, gap: 2.5, out: 4.5, nose: 0.9, soffit: 2.1 })
  for (const s of [374.9, 545.1, 594.2]) pier({ s, half: 1.6, gap: 1.1, out: 4.1, nose: 1.4, soffit: 3.5, beam: 1.8 })
  for (const s of [697.8, 769.8, 1094.3, 1166.3]) pier({ s, half: 1.6, gap: 1.5, out: 4.9, nose: 1.5, soffit: 3.5, beam: 1.8, base: 3 })
  for (const s of even(JOINTS[3], JOINTS[4], 10)) pier({ s, half: 1.4, gap: 1.2, out: 4.3, nose: 1.4, soffit: 3.3, base: 2.5 })
  for (const s of even(JOINTS[4], JOINTS[5], 10)) pier({ s, half: 1.15, gap: 1.2, out: 4.2, nose: 1.2, soffit: 3.3, base: 2.6 })
  for (const s of even(JOINTS[5], JOINTS[6], 10)) pier({ s, half: 0.95, gap: 1.2, out: 4.1, nose: 1.1, soffit: 3.3, base: 2.6 })
  for (const s of [JOINTS[4], JOINTS[5]]) pier({ s, half: 1.85, gap: 1.2, out: 4.3, nose: 1.3, soffit: 3.3, base: 2.6 })

  // The joint of the two mainland viaducts: its columns rise past the webs to the slab.
  {
    const s = JOINTS[1], z = road(s)
    pier({ s, half: 2, gap: 2.2, out: 6.9, nose: 1.6, soffit: 3.5, beam: 2.2 })
    for (const m of [1, -1]) shaft(concrete, s, nosed(2, 5.1, 6.9, 1.6, SEG, m), z - 3.5, z - 0.75, { top: true })
  }
  // Both ends of the main bridge: cheeks beside the road, highest at the road and falling away.
  for (const s of [JOINTS[2], JOINTS[3]]) {
    const z = road(s)
    pier({ s, half: 2.2, gap: 3.2, out: 11, nose: 2.6, soffit: 3.5, beam: 3.6, base: 3 })
    for (const m of [1, -1]) {
      const fall = (o: number) => { const t = Math.max(0, (Math.abs(o) - 8.25) / 2.75); return z + 3.1 - 2.6 * t * t }
      shaft(concrete, s, nosed(2.2, 8.25, 11, 2.6, SEG, m), z - 3.5, fall, { top: true })
      // The pale sheeting on the road's side.
      if (detail) block(pale, s, -2.28, 2.28, 8.15 * m, 9.1 * m, z - 0.6, z + 3.2)
    }
  }
  // Y piers: one shaft, and four blue struts that take the box on either side of it.
  for (const s of [424, 496]) {
    const z = road(s) - 3.5, head = z - 6.8, ring: Ring = [...nosed(1.7, 0, 3.5, 1.5, SEG, 1).slice(1, -1), ...nosed(1.7, 0, 3.5, 1.5, SEG, -1).slice(1, -1).reverse()]
    shaft(concrete, s, ring, footing(s), head, { top: true })
    for (const m of [1, -1]) for (const e of [1, -1])
      tube(blue, [at(s + 0.9 * e, 2.1 * m, head - 0.4), at(s + 7 * e, 2.7 * m, z + 0.3)], 0.6, detail ? 12 : 6)
  }

  // Abutments: a plain wall under the deck's end, its flanks running back into the bank.
  for (const [s, e, z0] of [[JOINTS[0], -1, 3], [JOINTS[6], 1, 1.5]])
    block(concrete, s, Math.min(0, 9 * e), Math.max(0, 9 * e), -7.7, 7.7, z0, road(s) - 0.4, { top: true, bottom: false })

  // ---- The pylon
  {
    const s = PYLON, z = road(s), foot = detail ? 40.9 : 40.4
    // Its pier: two nosed columns on one footing, joined by a deep beam.
    for (const m of [1, -1]) shaft(concrete, s, nosed(2.15, 3.5, 11.2, 4.2, detail ? 14 : 8, m), 0, 40.5, { top: true })
    block(concrete, s, -2.15, 2.15, -3.5, 3.5, 0, 3.8, { top: true, bottom: false })
    block(concrete, s, -2.15, 2.15, -3.5, 3.5, 36.3, 40.5)
    // The legs: a teardrop, blunt to the road and drawn out away from it, cut on a slant.
    const n = detail ? 24 : 12
    const top = (o: number) => 127.75 - 2.4 * Math.min(1, Math.max(0, (Math.abs(o) - 7.35) / 3.1))
    for (const m of [1, -1]) {
      const ring = Array.from({ length: n }, (_, i): [number, number] => {
        const t = (2 * Math.PI * i) / n, c = Math.cos(t)
        return [1.5 * Math.sin(t), (8.6 + (c > 0 ? 1.9 : 1.25) * c) * m]
      })
      shaft(pale, s, ring, foot, top, { top: true, bottom: true })
      if (detail) block(dark, s, -1.1, 1.1, 7.6 * m, 9.6 * m, 40.5, foot, { top: false, bottom: false })
      bead(beacon, at(s, 7.75 * m, 127.75), detail ? 0.32 : 0.5, !detail)
    }
    // The cross girder the box rests on, between the feet of the legs.
    block(blue, s, -1.2, 1.2, -7.6, 7.6, foot, z - 1.6, { top: false, bottom: true })
    for (const h of [107.5, 91.5, 75.5]) tube(pale, [at(s, -7.7, h), at(s, 7.7, h)], 0.62, detail ? 14 : 8)

    // ---- Stays
    for (const { z: h, side, main } of STAYS) for (const m of [1, -1]) for (const d of [side, main]) {
      const e = Math.sign(d), from = at(s + 1.2 * e, 9.05 * m, h), q = s + d, to = at(q, 8.35 * m, road(q) - 0.95)
      rod(pale, from, to, detail ? 0.17 : 0.42, detail ? 6 : 3)
      if (!detail) continue
      const l = Math.hypot(...sub(from, to)), on = (t: number): V3 => [0, 1, 2].map((k) => to[k] + ((from[k] - to[k]) * t) / l) as V3
      // Its socket, below the edge beam.
      tube(dark, [on(-0.9), on(0), on(2.6), on(3.4)], 0.33, 8)
      bead(dark, on(-0.9), 0.34)
      block(blue, q, -0.5, 0.5, 7.6 * m, 8.3 * m, road(q) - 1.35, road(q) - 0.75)
    }
  }

  // ---- Sign gantries
  for (const s of GANTRIES) {
    const z = road(s)
    for (const m of [1, -1]) block(pale, s, -0.22, 0.22, 8 * m, 8.45 * m, z - 0.5, z + 7.1, { top: false, bottom: true })
    block(pale, s, -0.25, 0.25, -8.45, 8.45, z + 6.6, z + 7.1)
    if (detail) for (const o of [-3.7, 0, 3.7]) block(dark, s, -0.45, -0.25, o - 0.6, o + 0.6, z + 5.9, z + 7)
  }

  const M: [Part, MaterialSpec][] = [
    [concrete, finish('concrete', 0xd3d0c7)],
    [blue, finish('girder-blue', 0x6f95c9)],
    [pale, finish('pylon-steel', 0xdfe7f1, 0.6)],
    [dark, PALETTE.roof],
    [glass, { ...PALETTE.glass, opacity: 0.35, doubleSided: true }],
    [beacon, finish('neon-beacon', 0xd0463c)],
  ]
  return M.filter(([p]) => p.triangles).map(([part, material]) => ({ part, material }))
}

if (import.meta.main)
  for (const detail of [false, true]) {
    const parts = build(detail), file = `models/stralsund-ruegen-bridge${detail ? '.detail' : ''}.glb`
    const glb = writeGlb('stralsund-ruegen-bridge', parts)
    writeFileSync(new URL(`../${file}`, import.meta.url), glb)
    console.log(file, parts.reduce((n, { part }) => n + part.triangles, 0), 'triangles', (glb.length / 1024).toFixed(0), 'KB', parts.map(({ part, material }) => `${material.name} ${part.triangles}`).join(', '))
  }
