/**
 * Staten Island Ferry Whitehall Terminal, 4 South Street, Manhattan — procedural, CC0-1.0, no textures.
 * bun generators/nyc-whitehall-terminal.ts
 *
 * Reworked by Claude Opus 5.6 (December 2026): the sign's real letterforms at their
 * real places, the plaza front's glazing, the slip canopies and the open roof terrace.
 *
 * The 2005 terminal (Frederic Schwartz Architects with TAMS): a glass hall
 * whose roof rises towards Peter Minuit Plaza, behind a long stainless
 * canopy that carries the STATEN ISLAND FERRY letters; on the harbour side a
 * concrete slip building over the ferry slips, a glazed upper band and a
 * south-facing solar roof.
 *
 * Map frame: x east, y north, z up, metres (bearing 0: the outline is a fan
 * with no dominant axis, so the model is built on the OSM coordinates
 * directly). Anchor: area centroid of the OSM outline way/38868195.
 * z = 0 is the harbour (lidar water surface, -0.5 m NAVD88), the lowest
 * ground under the footprint; the plaza is 3.0 m above it, so on the plaza
 * side the bottom 3 m of the walls sit under the pavement.
 * Not modelled: the water, the ferries, the fender racks and the slips'
 * ramps and gangways. The canopies over the three slips are included (they
 * are OSM parts of the building).
 *
 * Evidence
 * - OSM: building relation/2848024: outline way/38868195 (height 15),
 *   parts way/213853441 (the slip building, 20), 213853440 (its south
 *   strip, 23), 213853442 / 213853443 / 213853444 (west tower, roof block,
 *   east tower, 24), 213847694 / 213847696 / 213847698 (the slip houses,
 *   building=roof, 12), 213847700 (the plaza canopy, 4.5…5).
 * - Lidar: USGS 3DEP NY_NewYorkCity (flown 2017), 0.5 m grid, heights above
 *   the water: plaza 3.0; canopy top 8.3; the hall roof one plane, 15.3 m
 *   at its south-west corner to 26.6 m along the plaza front
 *   (z = 19.55 + 0.0138 x + 0.1375 y); the slip building's flat roof 22.3;
 *   the slip canopies' tops 18.0…18.6, projecting ~7 m beyond the outline's
 *   south edge (lidar and NAIP agree; OSM's 12 m is too low); the glazed
 *   band's top 27.6 and the solar roof rising from it to 31.5 about 9 m
 *   back; the towers 27.2 (east) and 27.5 (west); a roof block to 26.5.
 * - Published: opened 2005 (Wikipedia "Whitehall Terminal"; Frederic
 *   Schwartz Architects); three slips in service.
 * - Photos (Wikimedia Commons, all EVIDENCE):
 *   plaza front: "Staten Island Ferry Whitehall Terminal (48126534661).jpg", Ajay Suresh, CC BY 2.0,
 *     https://commons.wikimedia.org/wiki/File:Staten_Island_Ferry_Whitehall_Terminal_(48126534661).jpg
 *   plaza front at dusk: "Whitehall Terminal vc.jpg", Charles Smith, CC BY-SA 2.0,
 *     https://commons.wikimedia.org/wiki/File:Whitehall_Terminal_vc.jpg
 *   plaza front and canopy: "South Ferry td (2019-07-18) 09 - Whitehall Terminal.jpg", Tdorante10, CC BY-SA 4.0,
 *     https://commons.wikimedia.org/wiki/File:South_Ferry_td_(2019-07-18)_09_-_Whitehall_Terminal.jpg
 *   north-west corner: "South Ferry td (2019-07-07) 03 - Whitehall Terminal.jpg", Tdorante10, CC BY-SA 4.0,
 *     https://commons.wikimedia.org/wiki/File:South_Ferry_td_(2019-07-07)_03_-_Whitehall_Terminal.jpg
 *   west side: "Staten Island Ferry Whitehall Terminal.jpg", Kidfly182, CC BY-SA 4.0,
 *     https://commons.wikimedia.org/wiki/File:Staten_Island_Ferry_Whitehall_Terminal.jpg
 *   harbour side from above: "Staten Island Ferry Whitehall Terminal photo Don Ramey Logan.jpg" and
 *     "Manhattan Island Ferry Terminals photo Don Ramey Logan.jpg", Don Ramey Logan, CC BY 4.0,
 *     https://commons.wikimedia.org/wiki/File:Staten_Island_Ferry_Whitehall_Terminal_photo_Don_Ramey_Logan.jpg
 *     https://commons.wikimedia.org/wiki/File:Manhattan_Island_Ferry_Terminals_photo_Don_Ramey_Logan.jpg
 *   harbour side from the water: "Andrew J. Barberi at Staten Island Ferry Whitehall Terminal.JPG", Opencooper, CC0,
 *     https://commons.wikimedia.org/wiki/File:Andrew_J._Barberi_at_Staten_Island_Ferry_Whitehall_Terminal.JPG
 *   from the harbour: "Staten Island Ferry terminal.jpg", Daniel Schwen, CC BY-SA 4.0,
 *     https://commons.wikimedia.org/wiki/File:Staten_Island_Ferry_terminal.jpg
 *   the sign from close up (2013): "ING New York City Marathon 2013 | 131103-1441-jikatu", Jimmy Baikovicius, CC BY-SA 2.0,
 *     https://www.flickr.com/photos/jikatu/10689230615/
 *   the sign at night (October 2024): "Staten Island Ferry terminal at night, New York City, October 2024.jpg", NevinThompson, CC BY-SA 4.0,
 *     https://commons.wikimedia.org/wiki/File:Staten_Island_Ferry_terminal_at_night,_New_York_City,_October_2024.jpg
 *   harbour side from the water (October 2026): "South Ferry 20261002.jpg", VynedJ, CC BY 4.0,
 *     https://commons.wikimedia.org/wiki/File:South_Ferry_20261002.jpg
 *   harbour side from the air: "Whitehall Terminal, South Ferry, Manhattan", David Jones, CC BY 2.0,
 *     https://www.flickr.com/photos/davidcjones/7225173978/
 *   Aerial plan: USGS NAIP (public domain); New York State orthophotos of 2022 and 2024
 *     (5 cm, orthos.its.ny.gov, public), which show each letter of the sign from above.
 *
 * Numbers
 * - Measured: footprint (OSM), every height above (lidar), the slip houses'
 *   depth (lidar, NAIP).
 * - The sign: every letter's place is read from the 2022 and 2024 orthophotos,
 *   and the tops from lidar (12.25 m, on a canopy top of 8.35, so 3.9 m high). The letters
 *   follow the canopy's edge round the bay, 41 m from the S in the east to the Y in
 *   the west; each is a flat box about 0.8 m deep.
 * - The plaza front's grid (bays of 3.65 m, a heavier post every second one, rails every
 *   1.5 m) from a camera fitted to the Ajay Suresh photo by the letters and the hall's corners.
 * - Estimated from the photos: the slip openings, the canopies' wedge section, the glazed
 *   band 18…22.6 with its photovoltaic strip along the top, the terrace's posts,
 *   the canopy's fascia, the doors under it. Its columns stand where OSM maps them.
 *
 * Shape corrected in the rework (old → new): the letters stood on an arc of 60 m radius, now on
 * the canopy's real edge; the slip houses were boxes 13 to 18.3 m, now thin canopies with an
 * orange edge over tall openings; the storey between the glazed band and the solar roof was
 * solid to 27.6 m, now an open terrace on posts.
 *
 * Colours from daylight photos: pale grey metal panels and concrete, a near-white roof,
 * teal reflective glass, brushed stainless steel on the canopy's fascia and the letters' sides
 * (bare metal: it mirrors the plaza in the 2019 photo), dark mesh letter faces, orange slip
 * canopies, blue-black solar panels.
 *
 * Night: only the double blue tubes round each letter's edge are lit; the faces are dark
 * (2009, 2013 and 2024 photos agree on the blue).
 *
 * Lettering, an exception to "no lettering" (STYLE.md, famous signs), which the user asked for.
 * The small door signs under the canopy are left out.
 *
 * Doubts: the canopy's far north-west arm follows OSM and the orthophotos; no photo shows it
 * whole from the ground. The third slip opening is mostly hidden by ferries.
 */
import { Part, writeGlb, type V3, type MaterialSpec } from './mesh'
import { finish, windowVariant, materialLimit } from './palette'
import { type XY, prism, area, circle } from './nyc-570-lexington'
import { block, wallFrame, grow } from './nyc-city-hall'
import { outlines, arc, type Glyph, type Pt } from './outline-letters'

const PLAZA = 3.0
const roofZ = (x: number, y: number) => 19.55 + 0.0138 * x + 0.1375 * y

/** Ear-clipping triangles of a simple polygon, as index triples (counter-clockwise). */
function earClip(ring: XY[]): [number, number, number][] {
  const pts = area(ring) < 0 ? [...ring].reverse() : ring
  const flip = area(ring) < 0
  const idx = pts.map((_, i) => i), tris: [number, number, number][] = []
  const cr = (a: XY, b: XY, c: XY) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  let guard = 0
  while (idx.length > 3 && guard++ < 20000) {
    let cut = false
    for (let k = 0; k < idx.length; k++) {
      const i0 = idx[(k + idx.length - 1) % idx.length], i1 = idx[k], i2 = idx[(k + 1) % idx.length]
      if (cr(pts[i0], pts[i1], pts[i2]) <= 1e-9) continue
      if (idx.some((j) => j !== i0 && j !== i1 && j !== i2 && cr(pts[i0], pts[i1], pts[j]) >= 0 && cr(pts[i1], pts[i2], pts[j]) >= 0 && cr(pts[i2], pts[i0], pts[j]) >= 0)) continue
      tris.push([i0, i1, i2]); idx.splice(k, 1); cut = true; break
    }
    if (!cut) idx.splice(0, 1)
  }
  if (idx.length === 3) tris.push([idx[0], idx[1], idx[2]])
  const n = ring.length
  return flip ? tris.map(([a, b, c]) => [n - 1 - a, n - 1 - b, n - 1 - c]) : tris
}

/** A quad wound to face along n. */
function face(p: Part, pts: V3[], n: V3) {
  const [a, b, c] = pts
  const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
  const k = (u[1] * v[2] - u[2] * v[1]) * n[0] + (u[2] * v[0] - u[0] * v[2]) * n[1] + (u[0] * v[1] - u[1] * v[0]) * n[2]
  const q = k < 0 ? [...pts].reverse() : pts
  for (let i = 1; i < q.length - 1; i++) p.tri(q[0], q[i], q[i + 1])
}
const edgesOf = (r: XY[]) => r.map((a, i) => [a, r[(i + 1) % r.length]] as [XY, XY])
const L = (a: XY, b: XY) => Math.hypot(b[0] - a[0], b[1] - a[1])

const HALL: XY[] = [
  [-37.7, -27.2], [-10.0, -24.0], [18.9, -21.3], [25.9, -20.4], [46.5, -14.3], [44.9, -6.4],
  [18.2, 49.3], [-3.7, 51.6], [-25.4, 53.9], [-27.0, 51.1], [-39.3, 30.0], [-40.7, 9.6], [-41.3, 4.4],
]
const SOUTH: XY[] = [[-41.1, -47.3], [-37.8, -47.0], [-17.9, -45.2], [-6.8, -43.7], [13.3, -41.7], [16.6, -41.2], [36.0, -35.6], [55.6, -29.7]]
const SLIP_BLD: XY[] = [
  ...SOUTH, [58.6, -28.5], [56.7, -24.0], [53.1, -12.4], [46.5, -14.3], [25.9, -20.4], [18.9, -21.3], [-10.0, -24.0], [-37.7, -27.2],
  [-37.1, -32.1], [-42.7, -32.8], [-41.5, -43.5],
]
const CANOPY: XY[] = [
  [39.4, 19.9], [34.7, 29.3], [32.1, 34.6], [30.8, 37.1], [28.3, 42.6], [20.1, 58.5], [19.2, 61.2], [18.8, 62.4], [18.4, 66.0], [18.5, 70.0],
  [17.9, 72.9], [16.5, 75.1], [14.7, 77.0], [12.1, 78.4], [10.9, 78.8], [9.6, 79.1], [7.7, 79.1], [5.3, 78.9], [3.3, 78.0], [0.9, 76.2],
  [-0.9, 74.1], [2.1, 70.9], [3.7, 72.3], [5.4, 73.5], [7.5, 74.2], [9.1, 74.1], [11.6, 73.3], [13.0, 71.4], [13.6, 68.8], [12.8, 66.6],
  [11.5, 64.6], [9.9, 62.9], [8.9, 62.2], [8.0, 61.5], [5.3, 60.9], [2.8, 60.7], [-2.8, 61.0], [-16.4, 62.1], [-19.4, 62.9], [-21.3, 64.4],
  [-21.7, 65.5], [-22.2, 66.9], [-22.2, 69.1], [-21.2, 71.3], [-16.9, 76.8], [-15.1, 79.8], [-13.8, 83.1], [-13.3, 86.3], [-13.5, 89.7],
  [-14.1, 93.2], [-15.5, 96.8], [-17.3, 99.5], [-19.7, 102.2], [-25.5, 107.3], [-51.7, 130.3], [-53.9, 127.8], [-54.8, 126.9], [-55.2, 126.4],
  [-24.4, 99.5], [-22.0, 97.1], [-19.9, 94.1], [-18.6, 90.4], [-18.5, 85.7], [-19.2, 82.5], [-20.7, 79.6], [-22.8, 77.0], [-37.0, 58.4],
  [-44.8, 47.7], [-50.9, 39.5], [-51.6, 37.3], [-51.3, 34.4], [-46.6, 23.3], [-44.3, 18.0], [-42.3, 13.3], [-40.7, 9.6], [-39.3, 30.0],
  [-27.0, 51.1], [-25.4, 53.9], [-3.7, 51.6], [18.2, 49.3], [44.9, -6.4], [50.7, -4.6], [42.2, 18.7], [41.5, 20.6],
]
const FLAT = 22.3, BAND0 = 18.0, GLASS_TOP = 22.6, BAND1 = 27.6, SOLAR_TOP = 31.5, SOLAR_D = 9.0
const C0 = 7.4, C1 = 8.35

// ===========================================================================
// The sign's alphabet: a condensed grotesque, cap height 1, stroke 0.18
// ===========================================================================
/** The outline of a stroke of width w along a centre line, square ends. */
function thick(path: Pt[], w: number): Pt[] {
  const side = (k: number) => path.map((p, i) => {
    const a = path[Math.max(0, i - 1)], b = path[Math.min(path.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1])
    return [p[0] - (k * w * (b[1] - a[1])) / l / 2, p[1] + (k * w * (b[0] - a[0])) / l / 2] as Pt
  })
  return [...side(-1), ...side(1).reverse()]
}
const alphabet = (n: number): Record<string, { w: number; g: Glyph }> => ({
  S: { w: 0.64, g: { ring: thick([[0.56, 0.79], ...arc([0.33, 0.72], 0.21, 0.2, 40, 205, n), [0.32, 0.52], ...arc([0.32, 0.285], 0.23, 0.2, 38, -148, n), [0.05, 0.2]], 0.175) } },
  T: { w: 0.62, g: { ring: [[0.22, 0], [0.4, 0], [0.4, 0.83], [0.62, 0.83], [0.62, 1], [0, 1], [0, 0.83], [0.22, 0.83]] } },
  A: { w: 0.72, g: { ring: [[0, 0], [0.18, 0], [0.225, 0.2], [0.495, 0.2], [0.54, 0], [0.72, 0], [0.47, 1], [0.25, 1]], holes: [[[0.26, 0.35], [0.46, 0.35], [0.36, 0.76]]] } },
  E: { w: 0.52, g: { ring: [[0, 0], [0.52, 0], [0.52, 0.17], [0.18, 0.17], [0.18, 0.42], [0.45, 0.42], [0.45, 0.59], [0.18, 0.59], [0.18, 0.83], [0.52, 0.83], [0.52, 1], [0, 1]] } },
  N: { w: 0.6, g: { ring: [[0, 0], [0.17, 0], [0.17, 0.6], [0.4, 0], [0.6, 0], [0.6, 1], [0.43, 1], [0.43, 0.42], [0.21, 1], [0, 1]] } },
  I: { w: 0.18, g: { ring: [[0, 0], [0.18, 0], [0.18, 1], [0, 1]] } },
  L: { w: 0.5, g: { ring: [[0, 0], [0.5, 0], [0.5, 0.17], [0.18, 0.17], [0.18, 1], [0, 1]] } },
  D: { w: 0.6, g: { ring: [[0, 0], ...arc([0.24, 0.42], 0.36, 0.42, -90, 0, n), ...arc([0.24, 0.58], 0.36, 0.42, 0, 90, n), [0, 1]], holes: [[[0.18, 0.16], ...arc([0.23, 0.4], 0.2, 0.24, -90, 0, n), ...arc([0.23, 0.6], 0.2, 0.24, 0, 90, n), [0.18, 0.84]]] } },
  F: { w: 0.48, g: { ring: [[0, 0], [0.18, 0], [0.18, 0.41], [0.42, 0.41], [0.42, 0.58], [0.18, 0.58], [0.18, 0.83], [0.48, 0.83], [0.48, 1], [0, 1]] } },
  R: { w: 0.62, g: { ring: [[0, 0], [0.18, 0], [0.18, 0.41], [0.25, 0.41], [0.42, 0], [0.62, 0], [0.42, 0.45], ...arc([0.31, 0.71], 0.28, 0.29, -55, 90, n), [0, 1]], holes: [[[0.18, 0.57], ...arc([0.29, 0.7], 0.13, 0.13, -90, 90, n), [0.18, 0.83]]] } },
  Y: { w: 0.68, g: { ring: [[0.25, 0], [0.43, 0], [0.43, 0.42], [0.68, 1], [0.49, 1], [0.34, 0.6], [0.19, 1], [0, 1], [0.25, 0.42]] } },
})
/** A ring moved `d` towards its left-hand (inner) side if counter-clockwise. */
function inset(ring: Pt[], d: number): Pt[] {
  let a2 = 0
  ring.forEach((a, i) => { const b = ring[(i + 1) % ring.length]; a2 += a[0] * b[1] - b[0] * a[1] })
  const k = a2 > 0 ? d : -d
  return ring.map((b, i) => {
    const a = ring[(i + ring.length - 1) % ring.length], c = ring[(i + 1) % ring.length]
    const l0 = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, l1 = Math.hypot(c[0] - b[0], c[1] - b[1]) || 1
    const n0 = [-(b[1] - a[1]) / l0, (b[0] - a[0]) / l0], n1 = [-(c[1] - b[1]) / l1, (c[0] - b[0]) / l1]
    const m = Math.max(0.4, 1 + n0[0] * n1[0] + n0[1] * n1[1])
    return [b[0] + ((n0[0] + n1[0]) * k) / m, b[1] + ((n0[1] + n1[1]) * k) / m]
  })
}
/** Where each letter's middle stands on the canopy's edge, east to west (the reader's left to right). */
const LETTERS: [string, number, number][] = [
  ['S', 12.2, 64.95], ['T', 10.95, 63.25], ['A', 9.35, 61.95], ['T', 7.45, 60.8], ['E', 5.15, 59.8], ['N', 2.9, 59.45],
  ['I', 0.05, 59.5], ['S', -1.8, 59.65], ['L', -4.3, 59.95], ['A', -6.45, 60.25], ['N', -8.95, 60.5], ['D', -11.45, 60.75],
  ['F', -15.1, 61.2], ['E', -17.35, 61.5], ['R', -19.45, 62.35], ['R', -21.35, 63.85], ['Y', -22.55, 66.2],
]

function build(det: boolean) {
  const pale = new Part(), glass = new Part(), orange = new Part(), solar = new Part(), neon = new Part(), steel = new Part()
  const mesh = new Part(), dark = new Part(), door = new Part(), roofP = new Part(), bars = new Part()
  // Close up, these have materials of their own.
  const letter = det ? mesh : solar, voids = det ? dark : solar, roof = det ? roofP : pale, mull = det ? bars : pale

  // --- The hall: glass walls under one sloping roof ---
  for (const [a, b] of edgesOf(HALL)) {
    const za = roofZ(a[0], a[1]), zb = roofZ(b[0], b[1]), f = wallFrame(a, b, 0), len = L(a, b)
    face(glass, [[a[0], a[1], 0], [b[0], b[1], 0], [b[0], b[1], zb], [a[0], a[1], za]], f.n)
    // The south side is against the slip building: nothing there.
    if (a[1] < -15 && b[1] < -15) continue
    const zAt = (s: number) => za + (zb - za) * (s / len)
    const plaza = Math.min(a[1], b[1]) > 49
    // Posts and rails, at their real spacing in the detail model.
    const post = (s: number, w: number, d: number) => face(mull, [f.at(s - w, PLAZA, d), f.at(s + w, PLAZA, d), f.at(s + w, zAt(s + w), d), f.at(s - w, zAt(s - w), d)], f.n)
    const n = Math.max(1, Math.round(len / (det ? 3.65 : 7.3)))
    for (let k = 1; k < n; k++) post((len * k) / n, det ? (k % 2 ? 0.07 : 0.16) : 0.17, det && k % 2 ? 0.1 : 0.14)
    if (det) for (const s of [0.12, len - 0.12]) post(s, 0.12, 0.14)
    for (let z = det ? 9.9 : 12.4; z < 26; z += det ? 1.5 : 4.5) {
      const top = z + 0.6, ok = (s: number) => zAt(s) > top
      const at = Math.abs(zb - za) < 1e-6 ? 0 : Math.max(0, Math.min(len, ((top - za) / (zb - za)) * len))
      const s0 = ok(0) ? 0 : ok(len) ? at : len, s1 = ok(len) ? len : ok(0) ? at : 0, h = det ? 0.07 : 0.14
      if (s1 - s0 > 1) face(mull, [f.at(s0, z - h, 0.08), f.at(s1, z - h, 0.08), f.at(s1, z + h, 0.08), f.at(s0, z + h, 0.08)], f.n)
    }
    face(pale, [f.at(0, za - 0.6, 0.2), f.at(len, zb - 0.6, 0.2), f.at(len, zb + 0.15, 0.2), f.at(0, za + 0.15, 0.2)], f.n)
    face(pale, [f.at(0, za + 0.15, 0.2), f.at(len, zb + 0.15, 0.2), f.at(len, zb + 0.15, 0), f.at(0, za + 0.15, 0)], [0, 0, 1])
    // A concrete base on the west side, over the water.
    if (Math.max(a[0], b[0]) < -36 && Math.max(a[1], b[1]) < 31) face(pale, [f.at(0, 0, 0.12), f.at(len, 0, 0.12), f.at(len, 7.2, 0.12), f.at(0, 7.2, 0.12)], f.n)
    // The doors along the plaza, under the canopy.
    if (det && plaza) {
      const m = Math.round(len / 3.65)
      for (let k = 0; k < m; k++) {
        const s0 = (len * k) / m, s1 = (len * (k + 1)) / m
        face(door, [f.at(s0 + 0.25, PLAZA, 0.16), f.at(s1 - 0.25, PLAZA, 0.16), f.at(s1 - 0.25, 5.4, 0.16), f.at(s0 + 0.25, 5.4, 0.16)], f.n)
        face(steel, [f.at(s0 - 0.25, PLAZA, 0.22), f.at(s0 + 0.25, PLAZA, 0.22), f.at(s0 + 0.25, C0, 0.22), f.at(s0 - 0.25, C0, 0.22)], f.n)
        for (const u of [0.25, 0.5, 0.75]) { const s = s0 + (s1 - s0) * u; face(steel, [f.at(s - 0.06, PLAZA, 0.2), f.at(s + 0.06, PLAZA, 0.2), f.at(s + 0.06, 5.4, 0.2), f.at(s - 0.06, 5.4, 0.2)], f.n) }
      }
      face(steel, [f.at(0, 5.4, 0.2), f.at(len, 5.4, 0.2), f.at(len, 5.6, 0.2), f.at(0, 5.6, 0.2)], f.n)
    }
  }
  for (const [i, j, k] of earClip(HALL)) {
    const p = (q: XY): V3 => [q[0], q[1], roofZ(q[0], q[1])]
    roof.tri(p(HALL[i]), p(HALL[j]), p(HALL[k]))
  }
  if (det) for (const [x, y, w, d] of [[-20, 18, 1.6, 1], [-26, 7, 1.4, 1.6], [7, 20, 2.4, 1], [12, 18, 1.4, 1.4], [13.5, 8, 1.8, 1.2], [22, 14.5, 1.2, 1.8], [18, 21, 1.4, 1.6], [21, -1, 1.6, 1.4], [28, 5, 1, 2]]) { const z = roofZ(x, y); block(pale, x - w / 2, y - d / 2, x + w / 2, y + d / 2, z - 0.3, z + 1) }

  // --- The slip building on the harbour side ---
  prism({ wall: pale, win: null, roof, ring: SLIP_BLD, z0: 0, z1: FLAT, facade: null, bevel: 0.3 })
  const off = (a: XY, b: XY, d: number): [XY, XY] => {
    const len = L(a, b), nx = -(b[1] - a[1]) / len, ny = (b[0] - a[0]) / len // inward (north) normal
    return [[a[0] + nx * d, a[1] + ny * d], [b[0] + nx * d, b[1] + ny * d]]
  }
  const mitre = (d: number): XY[] => SOUTH.map((p, i) => {
    const a = SOUTH[Math.max(0, i - 1)], b = SOUTH[Math.min(SOUTH.length - 1, i + 1)]
    const len = L(a, b), nx = -(b[1] - a[1]) / len, ny = (b[0] - a[0]) / len
    return [p[0] + nx * d, p[1] + ny * d]
  })
  {
    // The glazed band with its photovoltaic strip, an open terrace over it, and the solar roof on posts.
    const back = mitre(SOLAR_D), front = mitre(-1), T = 0.35
    const up = (q: XY, z: number): V3 => [q[0], q[1], z]
    for (let i = 0; i < SOUTH.length - 1; i++) {
      const a = SOUTH[i], b = SOUTH[i + 1], oa = front[i], ob = front[i + 1], ba = back[i], bb = back[i + 1]
      const f = wallFrame(a, b, 0), len = L(a, b), out: V3 = f.n, inn: V3 = [-out[0], -out[1], 0]
      const pan = (p: Part, s0: number, s1: number, z0: number, z1: number, d: number) => face(p, [f.at(s0, z0, d), f.at(s1, z0, d), f.at(s1, z1, d), f.at(s0, z1, d)], out)
      pan(glass, 0, len, BAND0, GLASS_TOP, 0.06)
      pan(solar, 0, len, GLASS_TOP - 1.75, GLASS_TOP - 0.25, 0.12)
      pan(pale, 0, len, GLASS_TOP - 0.25, GLASS_TOP + 0.15, 0.16)
      pan(pale, 0, len, BAND0 - 0.35, BAND0, 0.16)
      face(pale, [f.at(0, GLASS_TOP + 0.15, 0.16), f.at(len, GLASS_TOP + 0.15, 0.16), f.at(len, GLASS_TOP + 0.15, -0.3), f.at(0, GLASS_TOP + 0.15, -0.3)], [0, 0, 1])
      if (det) {
        const n = Math.max(1, Math.round(len / 1.5))
        for (let k = 1; k <= n; k++) pan(bars, (len * k) / n - 0.05, (len * k) / n + 0.05, BAND0, GLASS_TOP - 0.25, 0.16)
        pan(bars, 0, len, 19.4, 19.5, 0.16)
        // the terrace's rail
        pan(bars, 0, len, 23.45, 23.55, -0.1); face(bars, [f.at(0, 23.45, -0.14), f.at(len, 23.45, -0.14), f.at(len, 23.55, -0.14), f.at(0, 23.55, -0.14)], inn)
      }
      // The solar roof, tilted to the south, from a metre outside the band up to its back line.
      face(solar, [up(oa, BAND1 + T), up(ob, BAND1 + T), up(bb, SOLAR_TOP), up(ba, SOLAR_TOP)], [0, 0, 1])
      face(voids, [up(oa, BAND1), up(ob, BAND1), up(bb, SOLAR_TOP - T), up(ba, SOLAR_TOP - T)], [0, 0, -1])
      face(pale, [up(oa, BAND1 - 0.25), up(ob, BAND1 - 0.25), up(ob, BAND1 + T), up(oa, BAND1 + T)], out)
      face(pale, [up(oa, BAND1 - 0.25), up(ob, BAND1 - 0.25), up(ob, BAND1), up(oa, BAND1)], inn)
      face(pale, [up(ba, SOLAR_TOP - T), up(bb, SOLAR_TOP - T), up(bb, SOLAR_TOP), up(ba, SOLAR_TOP)], inn)
      if (det) { // the panels' joints
        const n = Math.max(1, Math.round(len / 2.4))
        for (let k = i ? 0 : 1; k < n; k++) { const t = k / n, w = 0.06 / len, at = (p: XY, q: XY, u: number, z: number): V3 => [p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u, z + 0.03]; face(bars, [at(oa, ob, t - w, BAND1 + T), at(oa, ob, t + w, BAND1 + T), at(ba, bb, t + w, SOLAR_TOP), at(ba, bb, t - w, SOLAR_TOP)], [0, 0, 1]) }
      }
    }
    // The ends of the solar roof.
    for (const [i, d] of [[0, -1], [SOUTH.length - 1, 1]]) face(pale, [up(front[i], BAND1), up(back[i], SOLAR_TOP - T), up(back[i], SOLAR_TOP), up(front[i], BAND1 + T)], [d, 0, 0])
    // Its posts, a front row on the terrace's edge and a back row.
    const total = SOUTH.slice(1).reduce((q, p, i) => q + L(SOUTH[i], p), 0), n = det ? 11 : 7
    for (let k = 0; k <= n; k++) {
      let s = 1 + ((total - 2) * k) / n, i = 0
      while (i < SOUTH.length - 2 && s > L(SOUTH[i], SOUTH[i + 1])) { s -= L(SOUTH[i], SOUTH[i + 1]); i++ }
      const t = s / L(SOUTH[i], SOUTH[i + 1])
      for (const [d, z] of [[1.2, BAND1 + 0.6], [8, SOLAR_TOP - 0.7]]) { const [p, q] = off(SOUTH[i], SOUTH[i + 1], d), x = p[0] + (q[0] - p[0]) * t, y = p[1] + (q[1] - p[1]) * t, w = det ? 0.3 : 0.4; block(pale, x - w, y - w, x + w, y + w, FLAT, z) }
    }
  }

  // The three slips: tall openings under a dark header, each with a thin canopy, orange along its edge.
  for (const [B, A, D, C] of [
    [[-17.9, -45.2], [-37.8, -47.0], [-17.3, -51.3], [-37.2, -53.1]],
    [[13.3, -41.7], [-6.8, -43.7], [13.9, -48.0], [-6.2, -50.0]],
    [[55.6, -29.7], [36.0, -35.6], [57.5, -35.8], [37.9, -41.7]],
  ] as XY[][]) {
    const len = L(A, B), f = wallFrame(A, B, 0), P = (q: XY, z: number): V3 => [q[0], q[1], z]
    const w0 = 0.3, w1 = len - 0.3, pan = (p: Part, s0: number, s1: number, z0: number, z1: number, d: number) => face(p, [f.at(s0, z0, d), f.at(s1, z0, d), f.at(s1, z1, d), f.at(s0, z1, d)], f.n)
    pan(voids, w0, w1, 13.4, 17.2, 0.08) // the header
    pan(voids, w0 + 2.6, w1 - 2.6, 0, 12.9, 0.08)
    pan(pale, w0, w1, 12.9, 13.4, 0.2)
    if (det) pan(pale, w0, w1, 15.9, 16.2, 0.2)
    face(roof, [P(A, 18.3), P(B, 18.3), P(D, 18.3), P(C, 18.3)], [0, 0, 1])
    face(orange, [P(C, 17.6), P(D, 17.6), P(D, 18.3), P(C, 18.3)], f.n)
    face(voids, [P(A, 16.4), P(B, 16.4), P(D, 17.6), P(C, 17.6)], [0, 0, -1])
    const u: V3 = [(B[0] - A[0]) / len, (B[1] - A[1]) / len, 0]
    face(pale, [P(B, 16.4), P(D, 17.6), P(D, 18.3), P(B, 18.3)], u); face(pale, [P(A, 16.4), P(C, 17.6), P(C, 18.3), P(A, 18.3)], [-u[0], -u[1], 0])
  }

  // Towers at the ends, the plant on the roof.
  prism({ wall: pale, win: null, roof, ring: [[-41.5, -43.5], [-35.8, -42.8], [-37.1, -32.1], [-42.7, -32.8]], z0: 0, z1: 27.5, facade: null, bevel: 0.3 })
  {
    const t: XY[] = [[44.9, -6.4], [50.9, -25.8], [56.7, -24.0], [53.1, -12.4], [50.7, -4.6]]
    // grown 0.12 m so its walls don't share a plane with the slip building's
    prism({ wall: glass, win: null, roof, ring: grow(area(t) < 0 ? [...t].reverse() : t, 0.12), z0: 0, z1: 27.2, facade: null, bevel: 0.3 })
  }
  prism({ wall: pale, win: null, roof, ring: [[-9.5, -35.0], [18.0, -32.4], [18.5, -21.5], [-9.5, -23.7]], z0: FLAT, z1: 26.5, facade: null, bevel: 0.3 })

  // --- The plaza canopy (way/213847700): a stainless edge on columns ---
  for (const [i, j, k] of earClip(CANOPY)) {
    const at = (q: XY, z: number): V3 => [q[0], q[1], z]
    roof.tri(at(CANOPY[i], C1), at(CANOPY[j], C1), at(CANOPY[k], C1))
    pale.tri(at(CANOPY[i], C0), at(CANOPY[k], C0), at(CANOPY[j], C0))
  }
  const ring = area(CANOPY) < 0 ? [...CANOPY].reverse() : CANOPY
  for (const [a, b] of edgesOf(ring)) face(steel, [[a[0], a[1], C0], [b[0], b[1], C0], [b[0], b[1], C1], [a[0], a[1], C1]], wallFrame(a, b, 0).n)
  {
    // Its columns, where OSM maps them (ways 372741485 to 372741499).
    for (const [x, y] of [[-48.6, 34.0], [-44.8, 43.7], [-51.6, 127.2], [-43.6, 120.1], [-38.2, 52.4], [-35.5, 113.1], [-32.0, 61.1], [-27.5, 105.9], [-25.4, 69.9], [-19.5, 98.9], [-19.0, 78.5], [-16.0, 88.8], [2.7, 75.0], [12.3, 76.2], [15.8, 67.9]]) {
      const rs = (z: number) => circle(x, y, 0.4, 8).map(([a, b]) => [a, b, z] as V3)
      steel.loft([rs(PLAZA - 0.5), rs(C0)])
    }
  }

  // --- STATEN ISLAND FERRY, letter by letter along the canopy's edge ---
  const G = alphabet(det ? 7 : 3), H = 3.9, DEEP = 0.8
  LETTERS.forEach(([ch, x, y], i) => {
    const p = LETTERS[Math.max(0, i - 1)], q = LETTERS[Math.min(LETTERS.length - 1, i + 1)], l = Math.hypot(q[1] - p[1], q[2] - p[2])
    const u: XY = [(q[1] - p[1]) / l, (q[2] - p[2]) / l], n: XY = [u[1], -u[0]] // along the line, and towards the reader
    const { w, g } = G[ch]
    const at = (a: number, v: number, d: number): V3 => { const s = (a - w / 2) * H; return [x + u[0] * s + n[0] * (d - DEEP / 2), y + u[1] * s + n[1] * (d - DEEP / 2), C1 + v * H] }
    outlines(letter, [g], { depth: DEEP, place: at, side: steel })
    // the pale back, seen over the hall's own terrace and from the air
    outlines(pale, [{ ring: g.ring.map(([a, b]) => [w - a, b] as Pt), holes: g.holes?.map((h) => h.map(([a, b]) => [w - a, b] as Pt)) }], { depth: 0, flat: true, place: (a, v) => { const c = at(w - a, v, 0); return c } })
    // the tubes, a line of light just inside every edge
    const t0 = det ? 0.018 : 0, t1 = det ? 0.052 : 0.065
    outlines(neon, [{ ring: inset(g.ring, t0), holes: [inset(g.ring, t1)] }, ...(g.holes ?? []).map((h) => ({ ring: inset(h, -t1), holes: [inset(h, -t0)] }))], { depth: DEEP + 0.05, flat: true, place: at })
  })

  const parts: { part: Part; material: MaterialSpec }[] = [
    { part: pale, material: finish('whitehall-panel', 0xdad6cd) },
    { part: glass, material: windowVariant(2, 0x6fa39c) },
    { part: steel, material: finish('stainless', 0xd9dce0, 0.36, 1) },
    { part: neon, material: finish('neon-whitehall-blue', 0x3c46d8) },
    { part: orange, material: finish('ferry-orange', 0xe0743e) },
    { part: solar, material: finish('whitehall-solar', 0x525c74) },
    { part: mesh, material: finish('sign-mesh', 0x7d7f84) },
    { part: roofP, material: finish('whitehall-roof', 0xe6e3dc) },
    { part: bars, material: finish('whitehall-mullion', 0xc6cbcd) },
    { part: dark, material: finish('whitehall-shadow', 0x4a4f57) },
    { part: door, material: { name: 'entrance', color: 0x9fb8b2, roughness: 0.5 } },
  ]
  return parts.filter((x) => x.part.triangles)
}

for (const det of [false, true]) {
  const id = `nyc-whitehall-terminal${det ? '.detail' : ''}`, parts = build(det), triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb('Staten Island Ferry Whitehall Terminal', parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', bearing: 0, osm: 'way/38868195', height: 31.5 })
  console.log(`${id}: ${triangles} triangles, ${glb.length} bytes; ${parts.map((x) => `${x.material.name} ${x.part.triangles}`).join(', ')}`)
  if (parts.length > materialLimit(parts.map((x) => x.material.name), det)) throw new Error('too many materials')
  if (triangles > (det ? 40000 : 6500) || glb.length > (det ? 1_500_000 : 250_000)) throw new Error('budget exceeded')
  await Bun.write(new URL(`../models/${id}.glb`, import.meta.url).pathname, glb)
}
