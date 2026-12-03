/**
 * Ryugyong Hotel, Pyongyang — original procedural geometry, CC0-1.0.
 * bun generators/pyongyang-ryugyong-hotel.ts
 *
 * Map frame, bearing 0: +x east, +y north, z up, metres. Origin = centroid of
 * the OSM outline way/407995274 (125.7307951, 39.0365792), which takes in the
 * whole podium; the tower's centre (the centroid of the OSM core part
 * way/407995272) sits at (6.33, -6.80) from it.
 *
 * Evidence
 * - OSM (ODbL), the detailed 3D mapping of the building (516 ways: the outline
 *   and 515 parts, all in `replaces`; five south-west pavilion parts were
 *   fetched from the OSM API after the overlap check found them). Read in each wing's own frame (u out
 *   along the wing, v across it, from the core centre):
 *   - three wings at compass 77, 197 and 317 (120 degrees apart), each
 *     18.1 m wide (v -9.2 to 8.9) and split in three bands: two side strips
 *     (|v| 4.1-9.05, skillion 72 m at u 76 up to 250 m at u 22.2), two
 *     central strips (|v| 1-4.1, 76 m at u 76 up to 311 m at u 5.1) and a
 *     spine (|v| < 1, 4 m below the central strips, to 307 m). The slope is
 *     3.31 m up per metre in: 73 degrees;
 *   - each wing tip (u 76-112): a notch at 72/76 m to u 82.3, a riser to
 *     82/88 m at u 86.7, a flat to u 89.9, then the outer face sloping down to
 *     the ground at u 110.3 (sides) and 112 (centre), 76 degrees;
 *   - the core between the wings: 0-250 m, radius 21 m, filleted out to 24 m
 *     where it meets the wing walls, with two 1 m grooves 5.5 degrees either
 *     side of each bisector (way/1279085955 and the #adadad parts);
 *   - the crown: a ring at 250-254 m, radius 22.6, then nine 2.5-3 m steps in
 *     to radius 14.5 at 278.5 m, a band sloping to 12.4 m at 286 m, three
 *     glass wedges between the wing strips sloping to 6.5 m at 311 m;
 *   - the finial: a shaft 311-326 m with rings at 316-318 (r 4), 320-322
 *     (r 3) and 324-326 (r 2), and a tip to 330 m;
 *   - the podium: 26 parts, 10-30 m high (OSM polygons drawn as they are,
 *     skillion and pyramidal roofs as tagged; way/1279085930 is a roof
 *     canopy, drawn as a slab).
 * - Published (Wikipedia, CTBUH): 330 m, 105 storeys, three wings 100 m long
 *   and 18 m wide, faces at 75 degrees; glass and metal cladding fitted
 *   2008-2011; LED display on the south-east face since 2018.
 * - Commons photos (daylight), all compared with renders:
 *   - "Ryugyong Hotel - 07.jpg", Jan Engelhardt, CC BY-SA 4.0: square on to
 *     the south-east face, the podium's pyramid entrance in front;
 *   - "Ryugyong Hotel - 03.jpg" and "- 04.jpg", Jan Engelhardt, CC BY-SA 4.0:
 *     the same face from further off;
 *   - "Ryugyong Hotel - 10.jpg" and "- 09.jpg", Jan Engelhardt, CC BY-SA 4.0:
 *     close below a wing, the strips, the ringed crown and its lip, the pale
 *     stepped wing tip;
 *   - "Ryugyong Hotel - 05.jpg", "- 02.jpg", "- 01.jpg", "- 08.jpg", Jan
 *     Engelhardt, CC BY-SA 4.0: from the south-east and south at a distance;
 *   - "0815 - Nordkorea 2015 - Pjöngjang - Ryugyong Hotel (22790363900).jpg",
 *     Uwe Brodrecht, CC BY-SA 2.0: from far off over the city;
 *   - "Laika ac Ryugyong Hotel (12144946124).jpg", Laika ac, CC BY-SA 2.0:
 *     winter light, the glass reading pale;
 *   - "North Korea - Top of Ryugyong Hotel (5821761213).jpg", Roman Harak,
 *     CC BY-SA 2.0 (2011, cladding unfinished): the crown's banding and lip.
 * - Night: "Ryugyong Hotel - 11 - At night.jpg" and "- 13 - At night.jpg",
 *   Jan Engelhardt, CC BY-SA 4.0: the LED display fills the south-east face
 *   between the wing edges and the crown band above it; the wing edges stay
 *   dark; the podium is floodlit warm.
 *
 * Drawn as: the glass is one blue-grey (photos in sun read #4f6f99 to
 * #8aa3bd; pulled to #7391b2); the wing tops, the risers between the wing
 * strips, the wing tips below the notch (pale tile in "- 10.jpg"), the crown
 * rings, the grooves and the finial are pale aluminium; above the crown band
 * (286-311 m) the top is a dark grey spire, as distant photos show it; the
 * podium is pale grey stone with a glazed band (in `glass`). Glass facing
 * the south-east (within 52 degrees of compass 137) is `neon-led`, the LED
 * display; the crown band on that side is `neon-led-crown`. Neon is drawn
 * in its own colour by day too, so both keep the day colours (blue glass,
 * aluminium) and glow at night; the real display's violet pictures would
 * turn the face violet by day, which no daylight photo shows. The rest of
 * the glass is `glass`, dark at night. The hotel has never opened, so no
 * window glows.
 *
 * Estimated or invented: the crown's banding (two thin glass stripes in
 * aluminium, after the photos; OSM's nine steps are merged), the crown drawn
 * 0.8 m inside OSM's radii so the wing strips read as ribs on it, the finial
 * rings 25% bolder than OSM's for phone size, the spire drawn 1-2 m inside
 * OSM's wedges (radius 10.4 to 5.4 m) so the wing strips stand proud of it,
 * the podium window band (3 m up to 2.5 m below each roof). Not drawn: the two rows of square service
 * openings across the faces (a dot grid), the stepped pyramid's tiers.
 *
 * Doubts: the map's terrain here is Mapterhorn z12 only (about 30 m a pixel)
 * and shows a mound to the west of the site up to 23 m above the lowest
 * ground under the outline; the photos show a level plaza, so the podium is
 * built level, and the terrain check finds up to 3.6 m of the west podium
 * (392 m² of its 10 m roof) under that mound. A ground sheet over the
 * outline does not change it (the mound runs on outside the outline); one
 * over the plan's bounding box clears it but takes in six separate
 * buildings (way/362490020 and others) and paints a 320 m pale square in
 * readers without terrain, so neither is drawn. OSM's far corner
 * pavilions (the six skillion wedges at the north-east, six at the
 * south-west) are drawn from OSM alone. The north and west sides have no
 * close photo; they are drawn by the three-fold symmetry.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

const ANCHOR = { lng: 125.7307951, lat: 39.0365792 }
const BEARING = 0
const CX = 6.33, CY = -6.8 // tower centre
const WINGS = [77, 197, 317]
const LED_AZ = 137 // the LED face
const TIP = 330

type Podium = { id: string; h: number; roof: string; rh: number; dir: number; pts: number[][] }
const PODIUM: Podium[] = [
  { id: '509227129', h: 20, roof: 'flat', rh: 0, dir: 0, pts: [[-137,-26.1],[-130.7,-55.7],[-93,-67.7],[-70.6,-47.6],[-78.8,-9.2],[-107.7,0.1]] },
  { id: '509227130', h: 30, roof: 'pyramidal', rh: 15, dir: 0, pts: [[59.9,-79.9],[76.7,-64.7],[71.8,-42.7],[50.1,-35.9],[33.4,-51.1],[38.3,-73.1]] },
  { id: '509239228', h: 20, roof: 'flat', rh: 0, dir: 0, pts: [[16.8,120.1],[21.7,101],[18.4,97.9],[23.8,78.4],[61.5,67.2],[83,87.4],[73.7,125.5],[54.3,131.8],[50.9,128.6],[32,134.4]] },
  { id: '1279085926', h: 10, roof: 'flat', rh: 0, dir: 0, pts: [[105.8,156.1],[104.2,163.4],[91.4,168.1],[66.2,145.1],[68.8,144.3],[91.9,165.3],[102.1,161.6],[103.1,157],[112.1,115.9],[115.1,102],[72.7,63.2],[101.8,-69.3],[64.4,-105.3],[-66.2,-65.4],[-108.3,-102.1],[-122.5,-97.6],[-165.1,-84.1],[-166.8,-83.6],[-169.2,-73.1],[-145.5,-51.5],[-146.1,-48.7],[-172.5,-72.8],[-169.4,-86],[-164.4,-87.5],[-125.1,-99.9],[-107,-105.7],[-64.3,-68.5],[-39.9,-76],[13.5,-92.3],[65.9,-108.3],[104,-71.7],[102.1,-63.2],[92.8,-20.9],[81.2,31.9],[74.8,61.2],[117.9,100.7],[114.2,117.7]] },
  { id: '1279085928', h: 13, roof: 'flat', rh: 0, dir: 0, pts: [[104.2,-88.9],[105.2,-89.5],[106.3,-89.3],[107.1,-88.6],[107.3,-87.5],[106.9,-86.5],[105.9,-86],[104.8,-86.1],[104,-86.9],[103.8,-87.9]] },
  { id: '1279085929', h: 13, roof: 'flat', rh: 0, dir: 0, pts: [[80.6,-112.4],[81.6,-112.9],[82.7,-112.8],[83.5,-112.1],[83.7,-111],[83.2,-110],[82.3,-109.5],[81.2,-109.6],[80.4,-110.3],[80.1,-111.4]] },
  { id: '1279085930', h: 10, roof: 'canopy', rh: 0, dir: 0, pts: [[65.9,-108.3],[80.3,-112.7],[80.6,-112.4],[80.1,-111.4],[80.4,-110.3],[81.2,-109.6],[82.3,-109.5],[83.2,-110],[104.2,-88.9],[103.8,-87.9],[104,-86.9],[104.8,-86.1],[105.9,-86],[106.9,-86.5],[107.2,-86.2],[104,-71.7]] },
  { id: '1279085931', h: 20, roof: 'flat', rh: 0, dir: 0, pts: [[85.5,140],[88.9,124.1],[104.5,119],[116.7,129.9],[113.4,145.8],[97.7,150.9]] },
  { id: '1279085932', h: 25, roof: 'skillion', rh: 25, dir: 78.05, pts: [[113.4,145.8],[116.7,129.9],[124.9,127.2],[119.8,151.6]] },
  { id: '1279085933', h: 25, roof: 'skillion', rh: 25, dir: 18.17, pts: [[96,159.3],[97.7,150.9],[113.4,145.8],[119.8,151.6],[105.8,156.1],[103.1,157]] },
  { id: '1279085934', h: 25, roof: 'skillion', rh: 25, dir: 318.24, pts: [[85.5,140],[97.7,150.9],[96,159.3],[77.4,142.7]] },
  { id: '1279085935', h: 25, roof: 'skillion', rh: 25, dir: 258.23, pts: [[85.5,140],[77.4,142.7],[82.5,118.4],[88.9,124.1]] },
  { id: '1279085936', h: 25, roof: 'skillion', rh: 25, dir: 198.08, pts: [[88.9,124.1],[82.5,118.4],[106.3,110.7],[104.5,119]] },
  { id: '1279085937', h: 25, roof: 'skillion', rh: 25, dir: 137.97, pts: [[104.5,119],[106.3,110.7],[112.1,115.9],[114.2,117.7],[124.9,127.2],[116.7,129.9]] },
  { id: '1279085938', h: 10, roof: 'flat', rh: 0, dir: 0, pts: [[-59.4,-138.8],[-6,-155.1],[13.5,-92.3],[-39.9,-76]] },
  { id: '1279085939', h: 12, roof: 'flat', rh: 0, dir: 0, pts: [[147.2,-9.1],[135.6,43.7],[81.2,31.9],[92.8,-20.9]] },
  { id: '1279085944', h: 25, roof: 'skillion', rh: 25, dir: 137.97, pts: [[-139.1,-102.5],[-137.4,-110.8],[-125.1,-99.9],[-122.5,-97.6],[-118.7,-94.2],[-126.9,-91.6]] },
  { id: '1279085945', h: 25, roof: 'skillion', rh: 25, dir: 78.05, pts: [[-130.3,-75.6],[-126.9,-91.6],[-118.7,-94.2],[-123.9,-69.9]] },
  { id: '1279085947', h: 10, roof: 'flat', rh: 0, dir: 0, pts: [[8.5,89.2],[7.9,92],[-23,63.8],[-21.3,62]] },
  { id: '1279085948', h: 10, roof: 'flat', rh: 0, dir: 0, pts: [[-55.8,30.4],[-57.5,32.2],[-88.5,4],[-85.7,3.1]] },
  { id: '1279085950', h: 15, roof: 'flat', rh: 0, dir: 0, pts: [[-122.5,-97.6],[-108.3,-102.1],[-66.2,-65.4],[64.4,-105.3],[101.8,-69.3],[72.7,63.2],[115.1,102],[112.1,115.9],[103.1,157],[102.1,161.6],[91.9,165.3],[68.8,144.3],[66.2,145.1],[7.1,163.7],[-4.9,152.8],[7.9,92],[8.5,89.2],[-21.3,62],[-23,63.8],[-40.8,83],[-44.5,86.2],[-48.7,88.6],[-53.4,90.1],[-58.3,90.5],[-63.2,90],[-67.8,88.4],[-72,85.9],[-75.6,82.6],[-78.5,78.7],[-80.4,74.2],[-81.4,69.4],[-81.3,64.5],[-80.3,59.8],[-78.2,55.3],[-75.3,51.4],[-57.5,32.2],[-55.8,30.4],[-85.7,3.1],[-88.5,4],[-147.5,22.5],[-159.2,11.8],[-146.1,-48.7],[-145.5,-51.5],[-169.2,-73.1],[-166.8,-83.6],[-165.1,-84.1]] },
  { id: '1279085940', h: 20, roof: 'flat', rh: 0, dir: 0, pts: [[-158.1,-81.4],[-154.7,-97.4],[-139.1,-102.5],[-126.9,-91.6],[-130.3,-75.6],[-145.9,-70.5]] },
  { id: '1279085941', h: 25, roof: 'skillion', rh: 25, dir: 318.24, pts: [[-158.1,-81.4],[-145.9,-70.5],[-147.6,-62.2],[-166.3,-78.8]] },
  { id: '1279085942', h: 25, roof: 'skillion', rh: 25, dir: 258.23, pts: [[-158.1,-81.4],[-166.3,-78.8],[-165.1,-84.1],[-164.4,-87.5],[-161.1,-103.1],[-154.7,-97.4]] },
  { id: '1279085946', h: 25, roof: 'skillion', rh: 25, dir: 18.17, pts: [[-147.6,-62.2],[-145.9,-70.5],[-130.3,-75.6],[-123.9,-69.9]] },
  { id: '1279085943', h: 25, roof: 'skillion', rh: 25, dir: 198.08, pts: [[-154.7,-97.4],[-161.1,-103.1],[-137.4,-110.8],[-139.1,-102.5]] },
]

const rad = (d: number) => (d * Math.PI) / 180
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const crs = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const sub3 = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]

const glass = new Part(), led = new Part(), silver = new Part(), stone = new Part(), spire = new Part(), ledCrown = new Part()

/** A triangle wound to face `want`. */
function tri(p: Part, a: V3, b: V3, c: V3, want: V3) {
  if (dot(crs(sub3(b, a), sub3(c, a)), want) < 0) p.tri(a, c, b)
  else p.tri(a, b, c)
}
function quad(p: Part, a: V3, b: V3, c: V3, d: V3, want: V3) {
  tri(p, a, b, c, want)
  tri(p, a, c, d, want)
}
/** Glass facing the LED face is the display; the rest stays dark at night. */
function glassPart(a: V3, b: V3, c: V3, want: V3): Part {
  let n = crs(sub3(b, a), sub3(c, a))
  if (dot(n, want) < 0) n = [-n[0], -n[1], -n[2]]
  const h = Math.hypot(n[0], n[1]), l = Math.hypot(h, n[2])
  if (l === 0 || h / l < 0.3 || (a[2] + b[2] + c[2]) / 3 < 12) return glass
  const az = (Math.atan2(n[0], n[1]) * 180) / Math.PI
  const diff = Math.abs((((az - LED_AZ) % 360) + 540) % 360 - 180)
  return diff < 52 ? led : glass
}
function gtri(a: V3, b: V3, c: V3, want: V3) {
  tri(glassPart(a, b, c, want), a, b, c, want)
}
function gquad(a: V3, b: V3, c: V3, d: V3, want: V3) {
  gtri(a, b, c, want)
  gtri(a, c, d, want)
}

/** Ear clipping of a simple polygon (any winding); returns index triples. */
function earclip(pts: number[][]): number[][] {
  let area = 0
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length]
    area += a[0] * b[1] - b[0] * a[1]
  }
  const idx = pts.map((_, i) => i)
  if (area < 0) idx.reverse()
  const a2 = (a: number[], b: number[], c: number[]) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  const out: number[][] = []
  while (idx.length > 3) {
    let found = false
    for (let i = 0; i < idx.length && !found; i++) {
      const ia = idx[(i + idx.length - 1) % idx.length], ib = idx[i], ic = idx[(i + 1) % idx.length]
      const a = pts[ia], b = pts[ib], c = pts[ic]
      if (a2(a, b, c) <= 1e-6) continue
      let inside = false
      for (const j of idx) {
        if (j === ia || j === ib || j === ic) continue
        const p = pts[j]
        if (a2(a, b, p) >= -1e-9 && a2(b, c, p) >= -1e-9 && a2(c, a, p) >= -1e-9) { inside = true; break }
      }
      if (inside) continue
      out.push([ia, ib, ic])
      idx.splice(i, 1)
      found = true
    }
    if (!found) {
      // Only collinear or reflex corners are left: drop the flattest one.
      let best = 0, bestA = Infinity
      for (let i = 0; i < idx.length; i++) {
        const v = Math.abs(a2(pts[idx[(i + idx.length - 1) % idx.length]], pts[idx[i]], pts[idx[(i + 1) % idx.length]]))
        if (v < bestA) { bestA = v; best = i }
      }
      idx.splice(best, 1)
    }
  }
  if (idx.length === 3) out.push([...idx])
  return out
}

// ---------------------------------------------------------------- wings
const SLOPE = 3.309 // metres up per metre in (OSM: 178 m over 53.8 m)
const zSide = (u: number) => 72 + (76 - u) * SLOPE
const TIP_SIDE: number[][] = [[76, 72], [82.3, 72], [86.7, 82], [89.9, 82], [110.3, 0]]
const TIP_MID: number[][] = [[76, 76], [82.3, 76], [86.7, 88], [89.9, 88], [112, 0]]
const SIDE = [[20, 250], [22.2, 250], ...TIP_SIDE]
const SPIRE_Z = 286 // above the crown band the top reads as a dark spire
const TIP_U = 76 // the wing tips: notch, shoulder and foot
const zMid = (u: number) => 76 + (76 - u) * SLOPE
const uAt = (z: number, z76: number) => 76 - (z - z76) / SLOPE
const SPINE = [[5.1, zSide(5.1)], [uAt(SPIRE_Z, 72), SPIRE_Z], ...TIP_SIDE]
const MID = [[5.1, 311], [uAt(SPIRE_Z, 76), SPIRE_Z], ...TIP_MID]
void zMid

/** Keep the part of a polygon where f >= 0 (Sutherland-Hodgman, one line). */
function clip(poly: number[][], f: (q: number[]) => number): number[][] {
  const out: number[][] = []
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length], fa = f(a), fb = f(b)
    if (fa >= 0) out.push(a)
    if ((fa >= 0) !== (fb >= 0)) {
      const t = fa / (fa - fb)
      out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t])
    }
  }
  return out.filter((q, i) => i === 0 || Math.hypot(q[0] - out[i - 1][0], q[1] - out[i - 1][1]) > 1e-6)
}
// Each band's top: glass, with pale aluminium strips (as [from, to] across v).
const BANDS: Array<{ v0: number; v1: number; prof: number[][]; pale: number[][] }> = [
  { v0: -9.05, v1: -4.1, prof: SIDE, pale: [] },
  { v0: -4.1, v1: -1, prof: MID, pale: [[-4.1, -1]] },
  { v0: -1, v1: 1, prof: SPINE, pale: [[-1, 1]] },
  { v0: 1, v1: 4.1, prof: MID, pale: [[1, 4.1]] },
  { v0: 4.1, v1: 9.05, prof: SIDE, pale: [] },
]

for (const az of WINGS) {
  const d = [Math.sin(rad(az)), Math.cos(rad(az))], n = [-Math.cos(rad(az)), Math.sin(rad(az))]
  const W = (u: number, v: number, z: number): V3 => [CX + d[0] * u + n[0] * v, CY + d[1] * u + n[1] * v, z]
  for (const b of BANDS) {
    const top = b.prof
    // The two walls of the band: its profile, closed down to the ground.
    const poly = [[top[0][0], 0], ...top]
    for (const [v, s] of [[b.v1, 1], [b.v0, -1]] as [number, number][]) {
      const want: V3 = [n[0] * s, n[1] * s, 0]
      // The outer walls are glass; the 4 m risers between the strips are pale
      // ribs; the tips below the notch are pale tile; above 286 m all is spire.
      const outer = Math.abs(v) > 9
      const tip = clip(poly, (q) => q[0] - TIP_U)
      const body = clip(poly, (q) => TIP_U - q[0])
      const pieces: Array<[number[][], 'body' | 'tip' | 'spire']> = [
        [clip(body, (q) => SPIRE_Z - q[1]), 'body'], [clip(body, (q) => q[1] - SPIRE_Z), 'spire'], [tip, 'tip']]
      for (const [pc, kind] of pieces) {
        if (pc.length < 3) continue
        for (const [i, j, k] of earclip(pc)) {
          const a = W(pc[i][0], v, pc[i][1]), bb = W(pc[j][0], v, pc[j][1]), c = W(pc[k][0], v, pc[k][1])
          if (kind === 'spire') tri(spire, a, bb, c, want)
          else if (kind === 'tip' || !outer) tri(silver, a, bb, c, want)
          else gtri(a, bb, c, want)
        }
      }
    }
    // The top: the long slope, the notch and the tip.
    for (let i = 0; i < top.length - 1; i++) {
      const [u0, z0] = top[i], [u1, z1] = top[i + 1]
      const du = u1 - u0, dz = z1 - z0
      const want: V3 = [-d[0] * dz, -d[1] * dz, du]
      // Split the band's width into its pale and glass strips.
      const cuts = [...new Set([b.v0, b.v1, ...b.pale.flat()])].sort((x, y) => x - y)
      for (let c = 0; c < cuts.length - 1; c++) {
        const va = cuts[c], vb = cuts[c + 1]
        const pale = b.pale.some(([x, y]) => va >= x - 1e-6 && vb <= y + 1e-6)
        const q: V3[] = [W(u0, va, z0), W(u0, vb, z0), W(u1, vb, z1), W(u1, va, z1)]
        if (Math.min(z0, z1) >= SPIRE_Z - 1e-6) quad(spire, q[0], q[1], q[2], q[3], want)
        else if (pale || u0 >= TIP_U - 1e-6) quad(silver, q[0], q[1], q[2], q[3], want)
        else gquad(q[0], q[1], q[2], q[3], want)
      }
    }
  }
}

// ---------------------------------------------------------------- core
// Radius 21 between the wings, filleted out to 24 at the wing walls.
const FILLET: number[][] = [[-38, 24], [-34, 22.6], [-30, 21.6], [-26, 21.1]]
const coreRing: number[][] = [] // [azimuth, radius]
for (const az of WINGS) {
  const b = az + 60
  for (const [o, r] of FILLET) coreRing.push([b + o, r])
  for (let o = -22; o <= 22; o += 4) coreRing.push([b + o, 21])
  for (const [o, r] of [...FILLET].reverse()) coreRing.push([b - o, r])
}
const polar = (azd: number, r: number, z: number): V3 => [CX + Math.sin(rad(azd)) * r, CY + Math.cos(rad(azd)) * r, z]
{
  const CORE_TOP = 250
  for (let i = 0; i < coreRing.length; i++) {
    const [a0, r0] = coreRing[i], [a1, r1] = coreRing[(i + 1) % coreRing.length]
    const p0 = polar(a0, r0, 0), p1 = polar(a1, r1, 0), q0 = polar(a0, r0, CORE_TOP), q1 = polar(a1, r1, CORE_TOP)
    const mid = polar((a0 + a1) / 2, 1, 0)
    gquad(p0, p1, q1, q0, [mid[0] - CX, mid[1] - CY, 0])
  }
  // The pale grooves either side of each bisector, full height.
  for (const az of WINGS) {
    for (const o of [-6, 6]) {
      const a = az + 60 + o, w = 0.85 / 21 * 180 / Math.PI
      const p0 = polar(a - w, 21.08, 0), p1 = polar(a + w, 21.08, 0)
      quad(silver, p0, p1, polar(a + w, 21.08, CORE_TOP), polar(a - w, 21.08, CORE_TOP), [Math.sin(rad(a)), Math.cos(rad(a)), 0])
    }
  }
}

// ---------------------------------------------------------------- crown
const SEG = 36
const ringAt = (r: number, z: number): V3[] => Array.from({ length: SEG }, (_, i) => polar((i * 360) / SEG + 7, r, z))
/** A band of the crown between two radii and heights, outward facing. */
function band(r0: number, z0: number, r1: number, z1: number, mat: 'silver' | 'glass' | 'spire') {
  const A = ringAt(r0, z0), B = ringAt(r1, z1)
  for (let i = 0; i < SEG; i++) {
    const j = (i + 1) % SEG
    const m: V3 = [(A[i][0] + A[j][0]) / 2 - CX, (A[i][1] + A[j][1]) / 2 - CY, 0]
    const l = Math.hypot(m[0], m[1])
    const want: V3 = [(m[0] / l) * (z1 - z0), (m[1] / l) * (z1 - z0), r0 - r1]
    // The ringed cone carries the display's top band (the flag) on the LED side.
    const shows = z0 >= 254 && z1 <= 286.01 && glassPart(A[i], A[j], B[j], want) === led
    if (mat === 'spire') quad(spire, A[i], A[j], B[j], B[i], want)
    else if (mat === 'silver') quad(shows ? ledCrown : silver, A[i], A[j], B[j], B[i], want)
    else if (shows) quad(ledCrown, A[i], A[j], B[j], B[i], want)
    else gquad(A[i], A[j], B[j], B[i], want)
  }
}
// The lip that curls out over the top of the core (OSM ring 250-254, r 22.6).
band(20.6, 249.6, 22.6, 250.8, 'silver')
band(22.6, 250.8, 22.6, 253.3, 'silver')
band(22.6, 253.3, 21.0, 254.2, 'silver')
// The ringed cone: aluminium rings with three glass stripes (OSM steps merged).
{
  const zr = (z: number) => 21.0 + ((z - 254.2) / (278.5 - 254.2)) * (14.0 - 21.0)
  const cuts: Array<[number, 'silver' | 'glass']> = [[261.4, 'silver'], [263.2, 'glass'], [269.6, 'silver'], [271.4, 'glass'], [278.5, 'silver']]
  let z0 = 254.2
  for (const [z1, m] of cuts) {
    band(zr(z0), z0, zr(z1), z1, m)
    z0 = z1
  }
}
band(14.0, 278.5, 12.0, 286, 'silver')
band(12.0, 286, 10.4, 286.4, 'silver') // the ledge
band(10.4, 286.4, 5.4, 311, 'spire') // the dark spire between the wing strips (OSM 12.4 to 6.5, drawn inside it)
// The cap at 311 over the meeting of the wing strips.
{
  band(6.9, 310.6, 6.9, 311.6, 'silver')
  const top = ringAt(6.9, 311.6)
  silver.cap(top, true)
}

// ---------------------------------------------------------------- finial
function drum(r: number, z0: number, z1: number, bev: number, seg = 16) {
  const R = (rr: number, z: number): V3[] => Array.from({ length: seg }, (_, i) => polar((i * 360) / seg, rr, z))
  const rings = [R(r - bev, z0), R(r, z0 + bev), R(r, z1 - bev), R(r - bev, z1)]
  silver.loft(rings)
  silver.cap(rings[3], true)
  silver.cap(rings[0], false)
}
drum(1.4, 311.6, 326.2, 0.2, 12) // the shaft
drum(4.8, 315.4, 318.4, 0.6)
drum(3.7, 319.8, 322.6, 0.5)
drum(2.6, 324.0, 326.4, 0.4)
{
  const base = Array.from({ length: 12 }, (_, i) => polar((i * 360) / 12, 1.2, 326.2))
  const apex: V3 = [CX, CY, TIP]
  for (let i = 0; i < 12; i++) silver.tri(base[i], base[(i + 1) % 12], apex)
}

// ---------------------------------------------------------------- podium
for (const p of PODIUM) {
  const pts = p.pts
  let z: number[]
  let wallTop: number[]
  if (p.roof === 'skillion') {
    const dv = [Math.sin(rad(p.dir)), Math.cos(rad(p.dir))]
    const s = pts.map((q) => q[0] * dv[0] + q[1] * dv[1])
    const lo = Math.min(...s), hi = Math.max(...s)
    z = s.map((v) => Math.max(0.6, p.h - (p.rh * (v - lo)) / (hi - lo)))
    wallTop = z
  } else if (p.roof === 'pyramidal') {
    z = pts.map(() => p.h - p.rh)
    wallTop = z
  } else {
    z = pts.map(() => p.h)
    wallTop = z
  }
  const z0 = p.roof === 'canopy' ? p.h - 1.4 : 0
  const P = (i: number, h: number): V3 => [pts[i][0], pts[i][1], h]
  for (let i = 0; i < pts.length; i++) {
    const j = (i + 1) % pts.length
    const e = [pts[j][0] - pts[i][0], pts[j][1] - pts[i][1]]
    const len = Math.hypot(e[0], e[1])
    if (len < 0.05) continue
    const out: V3 = [e[1] / len, -e[0] / len, 0]
    quad(stone, P(i, z0), P(j, z0), P(j, wallTop[j]), P(i, wallTop[i]), out)
    // A window band on the flat-roofed halls.
    const wz0 = 3, wz1 = Math.min(wallTop[i], wallTop[j]) - 2.5
    if (p.roof !== 'canopy' && p.roof !== 'skillion' && len > 6 && wz1 - wz0 > 2) {
      const t0 = 1.4 / len, t1 = 1 - t0
      const at = (t: number, h: number): V3 => [pts[i][0] + e[0] * t + out[0] * 0.06, pts[i][1] + e[1] * t + out[1] * 0.06, h]
      quad(glass, at(t0, wz0), at(t1, wz0), at(t1, wz1), at(t0, wz1), out)
    }
  }
  const tris = earclip(pts)
  if (p.roof === 'pyramidal') {
    const c: V3 = [pts.reduce((s, q) => s + q[0], 0) / pts.length, pts.reduce((s, q) => s + q[1], 0) / pts.length, p.h]
    for (let i = 0; i < pts.length; i++) tri(stone, P(i, z[i]), P((i + 1) % pts.length, z[(i + 1) % pts.length]), c, [0, 0, 1])
  } else {
    for (const [a, b, c] of tris) tri(stone, P(a, z[a]), P(b, z[b]), P(c, z[c]), [0, 0, 1])
  }
  if (p.roof === 'canopy') for (const [a, b, c] of tris) tri(stone, P(a, z0), P(b, z0), P(c, z0), [0, 0, -1])
}

// ---------------------------------------------------------------- write
const GLASS = 0x7391b2
const LED = GLASS // neon is drawn in its own colour by day too, so keep the glass
const LED_CROWN = 0xd3d8de // the crown's aluminium
const parts: Array<{ part: Part; material: MaterialSpec }> = [
  { part: glass, material: { ...PALETTE.glass, color: GLASS, roughness: 0.3 } },
  { part: led, material: finish('neon-led', LED, 0.3) },
  { part: silver, material: finish('aluminium', 0xd3d8de, 0.5) },
  { part: stone, material: { ...finish('podium-stone', 0xe4e2dc), floodlight: (_p, n) => (n[2] > 0.7 ? 0.15 : 0.85) } },
  { part: spire, material: finish('spire-grey', 0x5f666f, 0.5) },
  { part: ledCrown, material: finish('neon-led-crown', LED_CROWN, 0.5) },
]
const triangles = parts.reduce((t, { part }) => t + part.triangles, 0)
const glb = writeGlb('Ryugyong Hotel', parts, {
  license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
  anchor: [ANCHOR.lat, ANCHOR.lng], bearing: BEARING, elevation: 0, height: TIP,
})
console.log(`pyongyang-ryugyong-hotel.glb: ${triangles} triangles, ${glb.length} bytes`)
if (triangles > 6500 || glb.length > 250_000) throw new Error('over budget')
await Bun.write(new URL('../models/pyongyang-ryugyong-hotel.glb', import.meta.url).pathname, glb)
