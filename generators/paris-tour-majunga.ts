/**
 * Tour Majunga, Puteaux (La Défense) — original procedural geometry, CC0-1.0.
 * bun generators/paris-tour-majunga.ts
 *
 * Jean-Paul Viguier, 2014: a pale silver-grey glass slab whose south-east
 * end leans out from the foot to a kink about two-thirds up and then cuts
 * back to the top, so the tower reads as stacked, slipped blocks; a column
 * of staggered two-storey loggias (dark recessed slots) runs up the middle
 * of each long face; a pale screen band above the glass, its top sloping
 * up to the south-east.
 *
 * Uses the helpers exported by generators/paris-tour-hekla.ts (merge that
 * one first).
 *
 * Frame: BEARING 125 (OSM minimum rectangle, 33.6 x 74.7 m), +y compass 125
 * (south-east), +x compass 215 (south-west), z up, metres. Origin =
 * centroid of OSM way/158760559 (2.2436794, 48.8888394). y = 0 is the
 * lowest ground under the plan; elevation 0.
 *
 * Evidence
 * - OSM way/158760559 (name Tour Majunga, building=office, height 195,
 *   wikidata Q3533127). No building:part inside. The plan is drawn as given,
 *   simplified to six corners (a 1.5 m notch on the north-west end
 *   dropped); the photos show the glass walls running to the ground, no
 *   podium.
 * - Published (Wikipedia FR/EN): 194-195 m, 44 storeys, completed 2014.
 * - Photos, in ~/landmarks-scratch/paris/work/paris-tour-majunga/photos/:
 *   - flickr 49579339792 "Tour Majunga", Arthur Weidmann, CC BY-SA 2.0
 *     (weidmann-flickr.jpg): the south-west long face in near elevation,
 *     ~0.2 m/px (195 m over the visible height): the end edge's lean and
 *     kink, the loggias, the screen band.
 *   - "Sun reflection in high rises (Unsplash).jpg", Edouard Ki, CC0
 *     (unsplash.jpg): high oblique of the north-east long face and the
 *     north-west end: the loggia column on the other long face, the same
 *     kink.
 *
 * Estimated (from weidmann-flickr.jpg at 0.2 m/px): the south-east end's
 * lean (5 m in at the foot, on the outline at 135 m, 11 m back at the top);
 * the glass roof 179 m; the screen band from 179 m to 184 m (north-west)
 * and 195 m (south-east); the loggias (15, pitch 9.4 m from 30 m, 7 m tall,
 * 18 m wide, staggered 4 m either side of the face centre).
 * Not photographed: the base (behind trees); no doors drawn.
 * Doubts: the published floor plate (~1,500 m2) is smaller than the OSM
 * outline (2,300 m2), but no photo shows a podium; the outline is kept.
 *
 * Night: offices glow (`window-2`), the loggias glow too (`window-3`).
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish, windowVariant } from './palette'
import { save } from './dc-white-house'
import { type XY, ccw, prism, face, strip } from './paris-tour-hekla'

const BEARING = 125
const ANCHOR = { lng: 2.2436794, lat: 48.8888394 }
const ROOF = 179, KINK = 135

// OSM way/158760559 in the turned frame, simplified.
const NW = -35.5
const PLAN: XY[] = [[-16.4, NW], [15.5, NW], [16.5, 19.8], [16.8, 38.0], [-16.8, 32.1], [-16.7, 13.9]]
const SE = new Set([3, 4]) // the leaning south-east end
const LEVELS = [0, 60, KINK, 160, ROOF]

function lean(z: number) {
  // how far the south-east end stands back (towards -y) at height z
  if (z <= KINK) return 5 * (1 - z / KINK)
  return (11 * (z - KINK)) / (ROOF - KINK)
}
const ring = (z: number): V3[] => PLAN.map(([x, y], i) => [x, SE.has(i) ? y - lean(z) : y, z])
/** The screen top: 184 m at the north-west end rising to 195 m at the south-east. */
const screenTop = (y: number) => 184 + (11 * (y - NW)) / (38 - 11 - NW)

const glass = new Part(), loggia = new Part(), lines = new Part(), screen = new Part(), roof = new Part()
const rings = LEVELS.map(ring)
prism(glass, roof, rings)

// The screen band over the glass roof, both sides.
{
  const top = ccw(rings[rings.length - 1].map((p) => [p[0], p[1]] as XY))
  for (let i = 0; i < top.length; i++) {
    const a = top[i], b = top[(i + 1) % top.length]
    const out: V3 = [b[1] - a[1], -(b[0] - a[0]), 0]
    const q: V3[] = [[a[0], a[1], ROOF], [b[0], b[1], ROOF], [b[0], b[1], screenTop(b[1])], [a[0], a[1], screenTop(a[1])]]
    face(screen, q, out)
    face(screen, q.map((p): V3 => [p[0] - out[0] * 0.02, p[1] - out[1] * 0.02, p[2]]), [-out[0], -out[1], 0])
  }
}

// Pale trim: the corner arrises, and a floor line at the kink.
for (let i = 0; i < PLAN.length; i++) {
  if (i === 5 || i === 2) continue // the slight plan bends read as nothing
  const line = rings.map((r) => r[i])
  const outs = line.map((p): V3 => [p[0], p[1] - 1, 0])
  strip(lines, line, outs, 0.8, 0.08)
}
{
  const r = rings[LEVELS.indexOf(KINK)]
  for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length]
    const n: V3 = [b[1] - a[1], -(b[0] - a[0]), 0]
    const s = ccw(PLAN) === PLAN ? 1 : -1
    strip(lines, [a, b], [[n[0] * s, n[1] * s, 0], [n[0] * s, n[1] * s, 0]], 0.9, 0.08)
  }
}

// The pale vertical fins, drawn as a few trim lines about 9 m apart on every
// face (clear of the loggia column), following the faces' lean.
for (let i = 0; i < PLAN.length; i++) {
  const j = (i + 1) % PLAN.length, a = PLAN[i], b = PLAN[j]
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(L / 9)
  if (n < 2) continue
  for (let k = 1; k < n; k++) {
    const t = k / n
    const line = rings.map((r): V3 => [r[i][0] + (r[j][0] - r[i][0]) * t, r[i][1] + (r[j][1] - r[i][1]) * t, r[i][2]])
    if (i === 1 && Math.abs(line[0][1] - 1) < 14) continue
    const o: V3 = [b[1] - a[1], -(b[0] - a[0]), 0]
    strip(lines, line, line.map(() => o), 0.5, 0.06)
  }
}

// The loggias: a staggered column of dark two-storey slots on the south-west face
// with the pale slab edge under each.
for (const side of [1]) {
  // the long face between the north-west end and the plan bend, at x(y)
  const [p, q] = side > 0 ? [PLAN[1], PLAN[2]] : [PLAN[0], PLAN[5]]
  const xAt = (y: number) => p[0] + ((q[0] - p[0]) * (y - p[1])) / (q[1] - p[1]) + side * 0.05
  for (let k = 0; k < 15; k++) {
    const z0 = 30 + 9.4 * k, z1 = z0 + 7
    const c = 1 + (k % 2 ? 4 : -4) * side, y0 = c - 9, y1 = c + 9
    const out: V3 = [side, 0, 0]
    face(loggia, [[xAt(y0), y0, z0], [xAt(y1), y1, z0], [xAt(y1), y1, z1], [xAt(y0), y0, z1]], out)
    face(lines, [[xAt(y0) + side * 0.03, y0, z0 - 0.7], [xAt(y1) + side * 0.03, y1, z0 - 0.7], [xAt(y1) + side * 0.03, y1, z0], [xAt(y0) + side * 0.03, y0, z0]], out)
  }
}

await save('paris-tour-majunga', 'Tour Majunga', [
  { part: glass, material: windowVariant(2, 0xa9bccb) },
  { part: loggia, material: windowVariant(3, 0x5e6c79) },
  { part: lines, material: PALETTE.trim },
  { part: screen, material: finish('majunga-screen', 0xc4ced6) },
  { part: roof, material: PALETTE.roof },
], { bearing: BEARING, elevation: 0, anchor: [ANCHOR.lat, ANCHOR.lng], height: 195 })
