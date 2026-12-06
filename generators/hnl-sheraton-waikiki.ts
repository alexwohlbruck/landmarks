/**
 * Sheraton Waikiki, 2255 Kalākaua Avenue, Waikīkī, Honolulu (1971; Wimberly,
 * Whisenand, Allison, Tong & Goo) — original procedural geometry, CC0-1.0,
 * no textures.
 *   bun generators/hnl-sheraton-waikiki.ts
 * writes models/hnl-sheraton-waikiki.glb and .detail.glb.
 *
 * Frame: x east, y north (catalog bearing 0). Anchor = area centroid of the
 * OSM hotel outline way/1115388332: -157.8303878, 21.2775176. The beach is
 * to the south; the Royal Hawaiian is east, 6 m clear of the nearest part.
 *
 * Identity, in order: the huge cream slab of two crescent wings, each
 * concave toward the sea, meeting at a prow on the beach: the west wing
 * curving along the shore, the north-east wing curving up toward Kalākaua;
 * stacked balconies (white slab edges over dark glass) along every long
 * face; the deep white fascia slab capping the tower over a dark top
 * storey; two taller blocks at the junction, one with a round plant drum;
 * the three-storey podium and ballroom block inside the V, the low beach
 * lanai along the sea front.
 *
 * Evidence
 * - OSM way/1115388332 (outline, 28 levels) and its parts way/245567956
 *   (tower, 28 levels), way/245567930 and way/245567936 (the 32-level
 *   junction blocks), way/1115388333 (podium, 3 levels), way/497168069
 *   (8 levels, height 23), way/1115388326 and way/1115388331 (1 level).
 * - Lidar: USGS 3DEP / NOAA HI_NOAAMauiOahu_2_B20 (2020) for heights; it
 *   has no returns west of x = -47, so the plan of the west wing is read
 *   from USGS_LPC_HI_Oahu_2012_LAS_2015 (2012, 0.7 m lower datum offset,
 *   same roofs). Base: the lowest ground at the footprint, the mauka side,
 *   NAVD88 2.0 m (z = 0); the beach terrace lies 2-3 m higher. Measured
 *   above z = 0: tower roof edge 87.7; the junction blocks 93.5 and 96.0
 *   (the drum); ballroom block 19.5; podium 12.3; the 8-level part 21;
 *   the beach lanai 7.7. The plan: circles fitted to the lidar faces —
 *   west wing sea face centre (-49, -100) r 73.3, mauka face centre
 *   (-49, -76.6) r 73.2; north-east wing inner face centre (81.6, -35.1)
 *   r 73.1, outer face centre (122.8, -59.5) r 96.9 (residuals under
 *   1.7 m); the prow and the crotch traced from the lidar.
 * - Published: opened 1971, 31 storeys, about 1,600 rooms (Wikipedia
 *   "Sheraton Waikiki").
 * - Colours sampled from sunlit photos: wall #ebdcc1 in full sun (#998c76
 *   in shade), drawn #e2d4ba; fascia #d4d5d9, drawn trim #eceae4.
 *
 * Photos (evidence):
 *  - Sheraton Waikiki from Waikiki Beach.jpg, Coolcaesar, CC BY 4.0 (the
 *    sea front: the north-east wing face on, the junction, the drum)
 *    https://commons.wikimedia.org/wiki/File:Sheraton_Waikiki_from_Waikiki_Beach.jpg
 *  - Sheraton-waikiki-beach.jpg, Sheraton-waikiki.JPG and
 *    Sheraton-waikiki-diamondheadview.JPG, moore, CC BY-SA 3.0 (the
 *    concave face of the north-east wing from the beach; the wing ends)
 *    https://commons.wikimedia.org/wiki/File:Sheraton-waikiki-beach.jpg
 *    https://commons.wikimedia.org/wiki/File:Sheraton-waikiki.JPG
 *    https://commons.wikimedia.org/wiki/File:Sheraton-waikiki-diamondheadview.JPG
 *  - Sheraton Waikiki in the evening - panoramio.jpg, verygreen,
 *    CC BY-SA 3.0 (the west wing's sea face)
 *    https://commons.wikimedia.org/wiki/File:Sheraton_Waikiki_in_the_evening_-_panoramio.jpg
 *  - Sheraton Waikiki Hotel Resort, Honolulu, Hawaii (49538927683), Tony
 *    Webster, CC BY 2.0 (balconies and piers, from below)
 *    https://commons.wikimedia.org/wiki/File:Sheraton_Waikiki_Hotel_Resort,_Honolulu,_Hawaii_(49538927683).jpg
 *  - Sheraton Waikiki Hotel - panoramio - kajikawa (2) and (4), kajikawa,
 *    CC BY 3.0 (the lanai roofs and pool from the tower)
 *    https://commons.wikimedia.org/wiki/File:Sheraton_Waikiki_Hotel_-_panoramio_-_kajikawa_(2).jpg
 * No commercial imagery.
 *
 * Estimated: storey height 2.75 m (26 balcony storeys from 12.6 m, a top
 * storey and the fascia above); balcony depth 1.6 m; the fascia's
 * overhang; the drum radius (8.5 m, from the lidar blob); the podium's
 * split into blocks from the lidar steps.
 *
 * Low model: the tower with white balcony bands over a dark recess on every long
 * face, the end walls, top storey and fascia; the junction blocks and drum;
 * the podium, ballroom block, the 8-level block, the lanai, the prow
 * terrace (the low tail of the tower part, estimated 7.7 m) and the
 * one-storey parts (balcony bands two storeys to a band). Detail model
 * adds: a band per storey with balcony floors and soffits, podium window bays.
 * The bays' thin dividers are left off so the faces read as continuous bands.
 * Left out: the pools, the tent canopies on the terrace, signs.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { cap, walls, lathe, type XY } from './chi-aon-center'
import { face, fbox, frame, P, N } from './hnl-royal-hawaiian-hotel'

const ID = 'hnl-sheraton-waikiki'
const ANCHOR: [number, number] = [21.2775176, -157.8303878]
const BEARING = 0

type M = { wall: Part; trim: Part; roof: Part; win: Part; door: Part }
const mats = (): M => ({ wall: new Part(), trim: new Part(), roof: new Part(), win: new Part(), door: new Part() })
const deg = Math.PI / 180

/** Points on a circle (centre c, radius r) from angle a0 to a1 (degrees), about `step` metres apart, ends included. */
function arc(c: XY, r: number, a0: number, a1: number, step = 9): XY[] {
  const n = Math.max(1, Math.round((Math.abs(a1 - a0) * deg * r) / step))
  return Array.from({ length: n + 1 }, (_, i) => {
    const a = (a0 + ((a1 - a0) * i) / n) * deg
    return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)] as XY
  })
}

// ---- the tower plan (counter-clockwise), each edge flagged balcony or plain --
const W_S = arc([-49, -100], 73.3, 122.1, 67.5) // west wing, sea face, west to east
const E_O = arc([122.8, -59.5], 96.9, 156.3, 124.4) // north-east wing, outer face, south-west to north-east
const E_I = arc([81.6, -35.1], 73.1, 106.0, 152.2) // north-east wing, inner face, back south-west
const W_N = arc([-49, -76.6], 73.2, 74.1, 118.7) // west wing, mauka face, east to west
const PROW: XY[] = [[-9, -48.5], [-1, -62.5], [5, -66.5], [19, -65.5], [21, -58.5], [26, -51.5], [30, -40.5], [33, -31.5]]
const NE_END: XY[] = [[67, 29]]
const CROTCH: XY[] = [[18, -12], [9, -21.5], [-1, -22.5], [-8, -16.5], [-26, -13.5]]
type Edge = { a: XY; b: XY; balc: boolean }
function plan(): { ring: XY[]; edges: Edge[] } {
  const ring: XY[] = []
  const plain = new Set<number>()
  const add = (pts: XY[], isPlain = false) => { for (const p of pts) { if (isPlain) plain.add(ring.length); ring.push(p) } }
  add(W_S)
  add(PROW)
  add(E_O)
  add(NE_END, true)
  plain.add(ring.length - 2) // the outer arc's last edge runs into the end wall
  add(E_I)
  add(CROTCH)
  add(W_N)
  plain.add(ring.length - 1) // west end wall back to the start
  const edges = ring.map((a, i) => {
    const b = ring[(i + 1) % ring.length]
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    return { a, b, balc: !plain.has(i) && L > 4.5 }
  })
  // the end-wall edges: from the outer arc's end to NE_END and from NE_END to the inner arc's start
  const iEnd = W_S.length + PROW.length + E_O.length - 1
  edges[iEnd].balc = false; edges[iEnd + 1].balc = false
  // the prow's end and the plain pier where it meets the north-east wing (photos)
  for (const i of [1, 2, 3, 7]) edges[W_S.length + i].balc = false
  return { ring, edges }
}

const ROOF = 87.0, FASCIA0 = 84.9, FASCIA1 = 87.7
const Z0 = 12.6, FL = 2.75, NF = 26, BD = 1.6, TOPW0 = 81.9, TOPW1 = 84.4

function tower(m: M, det: boolean) {
  const { ring, edges } = plan()
  for (const { a, b, balc } of edges) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    const f = frame(a, [(b[0] - a[0]) / L, (b[1] - a[1]) / L])
    const q = (s0: number, s1: number, o: number, z0: number, z1: number, p: Part) => face(p, [P(f, s0, o, z0), P(f, s1, o, z0), P(f, s1, o, z1), P(f, s0, o, z1)], N(f, 0, 1, 0))
    if (!balc) {
      q(0, L, 0, 0, FASCIA0, m.wall)
      if (L > 6 && det) for (let k = 0; k < NF; k++) q(L / 2 - 0.6, L / 2 + 0.6, 0.04, Z0 + k * FL + 0.9, Z0 + k * FL + 2.3, m.win)
      continue
    }
    // podium storeys, the dark glass wall behind the balconies, the top storey
    q(0, L, 0, 0, Z0 - 0.4, m.wall)
    q(0, L, 0, Z0 - 0.4, TOPW1, m.win)
    q(0, L, 0, TOPW1, FASCIA0, m.wall)
    if (det) q(0, L, 0.02, TOPW0, TOPW0 + 0.5, m.wall)
    // continuous white bands over the dark recess: slab edge and solid
    // balustrade per storey in detail (1.35 m of 2.75), two storeys to a band
    // in the low model so the faces read as stripes at 200 and 80 px
    for (let k = 0; k < NF; k += det ? 1 : 2) {
      const z = Z0 + k * FL
      if (det) {
        fbox(m.trim, f, 0, L, 0, BD, z - 0.35, z, 'lrk')
        fbox(m.trim, f, 0, L, BD - 0.15, BD, z, z + 1.0, 'lrb')
      } else {
        q(0, L, BD, z - 0.35, z + 2.2, m.trim)
      }
    }
  }
  // the fascia slab, overhanging the balconies
  const out = offset(ring, 1.9)
  walls(m.trim, out, FASCIA0, FASCIA1)
  ringBand(m.trim, ring, out, FASCIA0, false)
  const inn = offset(ring, -0.6)
  ringBand(m.trim, inn, out, FASCIA1, true)
  walls(m.trim, [...inn].reverse(), ROOF, FASCIA1)
  cap(m.roof, inn, ROOF)
}

/** Offset a ring by d (positive outward) — vertices moved along the bisector, mitre clamped. */
function offset(r: XY[], d: number): XY[] {
  const n = r.length
  return r.map((p, i) => {
    const a = r[(i - 1 + n) % n], b = r[(i + 1) % n]
    const e1: XY = [p[0] - a[0], p[1] - a[1]], e2: XY = [b[0] - p[0], b[1] - p[1]]
    const l1 = Math.hypot(...e1), l2 = Math.hypot(...e2)
    const n1: XY = [e1[1] / l1, -e1[0] / l1], n2: XY = [e2[1] / l2, -e2[0] / l2]
    const bx = n1[0] + n2[0], by = n1[1] + n2[1], bl = Math.hypot(bx, by) || 1
    const cos = (bx / bl) * n1[0] + (by / bl) * n1[1]
    const k = d / Math.max(0.35, cos)
    return [p[0] + (bx / bl) * k, p[1] + (by / bl) * k]
  })
}
/** A flat band between two rings of the same length at height z, facing up or down. */
function ringBand(p: Part, a: XY[], b: XY[], z: number, up: boolean) {
  for (let i = 0; i < a.length; i++) {
    const j = (i + 1) % a.length
    face(p, [[a[i][0], a[i][1], z], [a[j][0], a[j][1], z], [b[j][0], b[j][1], z], [b[i][0], b[i][1], z]], [0, 0, up ? 1 : -1])
  }
}
/** A plain block from a counter-clockwise ring: walls, roof and a coping band. */
function block(m: M, r: XY[], z0: number, z1: number, det: boolean, winBand?: [number, number]) {
  walls(m.wall, r, z0, z1)
  cap(m.roof, r, z1)
  for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length]
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (L < 0.5) continue
    const f = frame(a, [(b[0] - a[0]) / L, (b[1] - a[1]) / L])
    // the coping's ends: past a convex corner by its own projection, back from a concave one by the neighbour's, so no end lies in a wall's plane
    const turn = (p: XY, q: XY, t: XY) => (q[0] - p[0]) * (t[1] - q[1]) - (q[1] - p[1]) * (t[0] - q[0]) > 0
    const s0 = turn(r[(i - 1 + r.length) % r.length], a, b) ? -0.3 : 0.3, s1 = turn(a, b, r[(i + 2) % r.length]) ? L + 0.3 : L - 0.3
    fbox(m.trim, f, s0, s1, -0.25, 0.12, z1 - 0.6, z1 + 0.3, det ? 'b' : 'bk')
    if (winBand && L > 5) {
      const [w0, w1] = winBand
      if (!det) face(m.win, [P(f, 1, 0.05, w0), P(f, L - 1, 0.05, w0), P(f, L - 1, 0.05, w1), P(f, 1, 0.05, w1)], N(f, 0, 1, 0))
      else {
        const nb = Math.max(1, Math.round((L - 2) / 3.5)), w = (L - 2) / nb
        for (let k = 0; k < nb; k++) face(m.win, [P(f, 1 + k * w + 0.3, 0.05, w0), P(f, 1 + (k + 1) * w - 0.3, 0.05, w0), P(f, 1 + (k + 1) * w - 0.3, 0.05, w1), P(f, 1 + k * w + 0.3, 0.05, w1)], N(f, 0, 1, 0))
      }
    }
  }
}
const ccw = (r: XY[]) => {
  let a = 0
  for (let i = 0; i < r.length; i++) { const p = r[i], q = r[(i + 1) % r.length]; a += p[0] * q[1] - q[0] * p[1] }
  return a > 0 ? r : [...r].reverse()
}

function junction(m: M, det: boolean) {
  // the 32-storey block west of the drum (OSM way/245567930, lidar 93.5)
  const A: XY[] = ccw([[-14.3, -29.5], [-7.9, -20.2], [2.5, -27.3], [-4.0, -36.6]])
  walls(m.wall, A, ROOF, 92.6)
  walls(m.win, offset(A, 0.08), 90.0, 91.9)
  const Ao = offset(A, 1.0)
  walls(m.trim, Ao, 92.6, 93.5)
  ringBand(m.trim, A, Ao, 92.6, false)
  cap(m.trim, Ao, 93.5)
  // the round plant drum over the east block (way/245567936, lidar 96.0)
  const seg = det ? 24 : 12
  lathe(m.trim, 8, -38.5, [[8.5, ROOF], [8.5, 95.4], [8.9, 95.4], [8.9, 96.0], [0.01, 96.0]], seg)
}

function podium(m: M, det: boolean) {
  // three-storey podium (way/1115388333)
  const POD: XY[] = ccw([
    [37.2, 50.3], [40.9, 53.6], [46.0, 56.0], [51.6, 56.8], [54.4, 57.0], [58.7, 55.3], [62.2, 52.3], [64.5, 48.3], [65.3, 43.8], [64.5, 39.2],
    [62.2, 35.2], [52.6, 26.7], [40.3, 25.1], [26.1, 9.3], [12.7, -10.5], [-17.2, -24.4], [-27.6, -23.2], [-38.0, -13.1], [-53.0, -10.6],
    [-67.9, -10.7], [-82.8, -13.1], [-89.4, -15.5], [-92.7, -9.1], [-77.2, 6.7], [-64.3, 21.1], [-47.8, 8.3], [-44.8, 12.0], [-39.7, 7.7],
    [-36.2, 7.3], [-20.9, 26.0], [-24.4, 30.6], [-17.3, 36.8], [11.5, 60.5], [15.2, 56.4], [17.0, 57.9], [20.3, 45.8],
  ])
  block(m, POD, 0, 12.3, det, [4.8, 7.4])
  // the ballroom block inside the V (lidar 19.5)
  block(m, ccw([[-27, -8], [17, -8], [26, 9], [36, 22], [36, 41], [0, 42], [-12, 36], [-20, 24], [-26, 6]]), 12.3, 19.5, det)
  // the eight-storey block on the mauka side (way/497168069, height 23)
  block(m, ccw([[26.6, 76.5], [29.9, 77.4], [37.2, 50.3], [20.3, 45.8], [17.0, 57.9], [12.8, 73.4], [22.8, 76.1], [22.1, 78.6], [25.8, 79.6]]), 0, 21.0, det, [3.0, 18.5])
  // one-storey parts: the east lanai toward the Royal Hawaiian, the mauka porte-cochère
  block(m, ccw([[36.8, -19.4], [45.6, -36.9], [48.3, -37.6], [50.9, -36.6], [63.2, -27.0], [64.0, -23.3], [63.5, -21.5], [61.9, 10.7], [53.4, 2.8], [45.9, -5.9]]), 0, 7.5, det, [2.6, 5.6])
  block(m, ccw([[54.4, 57.0], [58.7, 55.3], [59.7, 56.2], [67.6, 67.6], [62.4, 71.5], [58.9, 76.9], [57.3, 83.2], [57.9, 89.6], [60.6, 95.5], [50.6, 101.7], [46.9, 94.7], [42.9, 98.0], [36.7, 91.5], [39.8, 88.5], [40.1, 75.5], [44.4, 66.4], [51.2, 58.9]]), 0, 5.0, det)
  // the beach lanai along the sea face of the tower (lidar 7.7)
  const sea = arc([-49, -100], 73.3, 124, 72, 8)
  const front = arc([-49, -100], 64.3, 72, 124, 8)
  block(m, ccw([...sea, [-13, -36], [-14, -42], ...front.map((p) => p)]), 0, 7.7, det, [1.0, 4.2])
  // the low prow terrace beyond the tower's sea end (the tail of OSM way/245567956)
  block(m, ccw([[3, -64], [21, -63], [22.1, -71.7], [17.4, -71.2], [17.9, -78.7], [-1.6, -80.0], [-6, -70]]), 0, 7.7, det, [1.0, 4.2])
  // entrance doors under the porte-cochère and on the lanai
  face(m.door, [[44.6, 72.0, 0], [42.2, 77.5, 0], [42.2, 77.5, 3.4], [44.6, 72.0, 3.4]], [-1, -0.4, 0])
}

function build(det: boolean): M {
  const m = mats()
  tower(m, det)
  junction(m, det)
  podium(m, det)
  return m
}

function write(m: M, det: boolean) {
  const parts = [
    { part: m.wall, material: finish('sheraton-cream', 0xe2d4ba) },
    { part: m.trim, material: { ...PALETTE.trim, color: 0xeceae4 } },
    { part: m.roof, material: { ...PALETTE.roof, color: 0xbdbab2 } },
    { part: m.win, material: PALETTE.window },
    { part: m.door, material: PALETTE.entrance },
  ].filter((x) => x.part.triangles > 0)
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb('Sheraton Waikiki', parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING, height: 96.0 })
  const [maxT, maxB] = det ? [40000, 1_500_000] : [6500, 250_000]
  console.log(parts.map((x) => `${x.material.name}:${x.part.triangles}`).join(' '))
  if (triangles > maxT || glb.length > maxB) throw new Error(`${ID}${det ? ' detail' : ''}: budget exceeded: ${triangles} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url).pathname
  Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}
if (import.meta.main) for (const det of [false, true]) write(build(det), det)
