/**
 * Radiator Springs Racers and the Cadillac Range, Cars Land, Disney California Adventure: procedural, CC0-1.0.
 * bun generators/dlr-radiator-springs-racers.ts [low|detail]
 * Writes models/dlr-radiator-springs-racers.glb and .detail.glb. The rock is meshed by dlr-big-thunder-rock.ts.
 *
 * Ornament Valley: a slot-car road over about 500 m between made cliffs, under six rocks shaped like the tails of
 * Cadillacs of 1957 to 1962 (2012). One model: the range, the butte over the show building, the west wall with its
 * arch over Cross Street, the hood-ornament rock, the Radiator Cap, the road with its bridges, the falls, the finish
 * banner, the sign at the entrance and the show building. The shops of Radiator Springs, Flo's and Stanley's Oasis are not in it.
 *
 * Frame: x east, y north, z up, metres about the catalog's anchor, bearing 0. In the code, places are metres from
 * -117.9181, 33.8047 and heights NAVD88; DATUM (37.5 m) is y = 0, at the lowest edge of the road.
 * The park outside lies at 39.5 to 40.2 m: the valley floor is dug below it, and the map's terrain shows it so.
 *
 * MEASURED
 * - USGS 3DEP lidar (public domain), CA_CaliforniaGaps_B23, flown 10 November 2023: the rock every 0.6 m (RELIEF), the
 *   road's height at its left, middle and right every 2 m with its banking, the profile of the hood-ornament rock and
 *   of the cap, the crest and ledge of the range, the roofs, the trestle, the banner's place, the sign's place, width
 *   (4.8 m) and top. Highest return 78.96 m, on the fins of 1959: 38.8 m over the park's ground.
 * - One photograph of 2012 with a camera fit (10 points tied to the lidar, 3 pixels rms of 1920): the outlines of the
 *   Cadillacs, to about 0.3 m. Two of 2015 from the wheel, fitted alike (4 and 7 pixels), for the check.
 * - OpenStreetMap (ODbL): the outlines, the road's two edges. They agree with the lidar to under a metre. OSM calls the
 *   hood-ornament rock Willy's Butte. The building's outline, way/753161662, also takes in the corner of the range; there the lidar is followed.
 * - USGS NAIP aerial (public domain): the solar panels, the canyon road, the stone bridge at the falls.
 * PUBLISHED: about 125 ft (38 m) to the highest peak; the six years of the fins; opened 15 June 2012 (Disney release, Wikipedia).
 *
 * ESTIMATED
 * - The beds' heights and colours over the whole rock, from the photos: real rock is painted much finer. The columns of the butte
 *   stand where the lidar is highest, not one for one. The bedding of the pale range between the cars.
 * - The falls' width and the stone bridge's arches (one photo; its place from the aerial, its height from the lidar).
 * - The trestle's bracing; the banner's height (photo and a few returns); the sign's piers below the parasols.
 * - The backs to the service roads, in no close photo: plain ochre. The walls of the show building: plain, from their roofs' edges down.
 * LETTERING, which goes beyond "Famous signs" in STYLE.md: RADIATOR SPRINGS RACERS on the entrance arch, traced from the photo of
 * July 2022, and FINISH on the banner. The low model has RACERS only. The small words on the wheels, the badges and the
 * rhyme on the red boards by the path (LOOKED LIKE ...) are left out as too small.
 * LEFT OUT: cars and riders, cactus and trees (the map plants its own), the little firs, fences, lamp posts, the queue's sheds.
 * TERRAIN: the road lies on the map's own ground to a few centimetres and stands 0.1 m proud of it (0.35 m in the low model); at the foot of steep
 * banks, which the terrain blurs over 2 m, about 2 % of the detail model's tops stay under it. Two sheds that OSM maps beside the rock
 * (way/170564787, way/336247900) are neighbours, not part of it.
 * NIGHT: the rock is floodlit in red and orange from below; a map lights it in its own colours. RACERS is neon in the detail model; the low one has no room for a seventh material.
 *
 * Photographs:
 * - Radiator Springs Racers landscape, HarshLight, 2012-06-10, CC BY 2.0: https://commons.wikimedia.org/wiki/File:Radiator_Springs_Racers_landscape.jpg (measured)
 * - View of Cars Land from Mickeys Fun Wheel, Paradise Pier, Disney California Adventure, Anaheim, California, Ken Lund, 2015-05-05, CC BY-SA 2.0: https://www.flickr.com/photos/kenlund/16773717574/ (measured: from the wheel)
 * - View of Cars Land from Mickeys Fun Wheel, Paradise Pier, Disney California Adventure, Anaheim, California, Ken Lund, 2015-05-05, CC BY-SA 2.0: https://www.flickr.com/photos/kenlund/16773728344/ (measured: from the wheel)
 * - View of Cars Land from Mickeys Fun Wheel, Paradise Pier, Disney California Adventure, Anaheim, California, Ken Lund, 2015-05-05, CC BY-SA 2.0: https://www.flickr.com/photos/kenlund/17394261302/ (from the wheel: the back of the butte)
 * - Cadillac Range, HarshLight, 2015-09-12, CC BY 2.0: https://www.flickr.com/photos/harshlight/22494617511/ (the hood-ornament rock and the falls)
 * - Cadillac Range, HarshLight, 2015-09-12, CC BY 2.0: https://www.flickr.com/photos/harshlight/22483586935/ (the butte, the trestle and the banner)
 * - Cadillac Range, HarshLight, 2015-09-12, CC BY 2.0: https://www.flickr.com/photos/harshlight/22494610471/ (the range and the road)
 * - Cadillac Range, HarshLight, 2015-09-12, CC BY 2.0: https://www.flickr.com/photos/harshlight/22295636830/ (the falls and the stone bridge)
 * - Cadillac Range, HarshLight, 2015-09-12, CC BY 2.0: https://www.flickr.com/photos/harshlight/21862427983/ (the arch)
 * - Cadillac Range, HarshLight, 2014-02-16, CC BY 2.0: https://www.flickr.com/photos/harshlight/12872945514/ (the hood-ornament rock)
 * - Radiator Springs Racers at Cars Land, RyanJWilmot, 2013 or later, CC BY-SA 4.0: https://commons.wikimedia.org/wiki/File:Radiator_Springs_Racers_at_Cars_Land.jpg (the range at sunset)
 * - Radiator Springs Racers July 2022 (2), Benoît Prieur, 2022-07-18, CC0: https://commons.wikimedia.org/wiki/File:Radiator_Springs_Racers_July_2022_(2).JPG (the butte, 2022)
 * - Radiator Springs Racers July 2022 (7), Benoît Prieur, 2022-07-18, CC0: https://commons.wikimedia.org/wiki/File:Radiator_Springs_Racers_July_2022_(7).JPG (2022)
 * - Cars Land, 2025, Contributor19, 2025-10-27, CC BY 4.0: https://commons.wikimedia.org/wiki/File:Cars_Land,_2025.jpg (the newest: October 2025)
 * - Radiator Springs Racers sign (July 2022), Benoît Prieur, 2022-07-18, CC0: https://commons.wikimedia.org/wiki/File:Radiator_Springs_Racers_sign_(July_2022).JPG (the sign, traced)
 * - Radiator Springs Racers entrance sign, HarshLight, 2012-06-10, CC BY 2.0: https://commons.wikimedia.org/wiki/File:Radiator_Springs_Racers_entrance_sign.jpg (the sign)
 * - Radiator Springs Racers at Night 2012, HarshLight, 2012-06-10, CC BY 2.0: https://commons.wikimedia.org/wiki/File:Radiator_Springs_Racers_at_Night_2012.jpg (night)
 */
import { finish } from './palette'
import { Part, cross, len, sub, writeGlb, type V3 } from './mesh'
import { Pen, strokes, type Pt } from './lettering'
import { bedAt, columnField, cutBands, heights, pack, paint, rockMesh, type Bed, type Relief, type RockOptions } from './dlr-big-thunder-rock'

const fine = (process.argv[2] ?? 'low') === 'detail'

/** Working coordinates are metres east and north of -117.9181, 33.8047, and heights in NAVD88; the output moves to the anchor and to y = 0. */
const ANCHOR: [number, number] = [-62, 4], DATUM = 37.5
const Z = (h: number) => h - DATUM

// ---------------------------------------------------------------------------------------------- materials
const red = new Part(), tan = new Part(), cream = new Part(), road = new Part(), wall = new Part(), dark = new Part(), light = fine ? new Part() : cream
const deep = fine ? new Part() : red, pale = fine ? new Part() : cream, solar = fine ? new Part() : dark, steel = fine ? new Part() : dark, car = fine ? new Part() : red, water = fine ? new Part() : cream

// ------------------------------------------------------------------------------------------------- shapes
const unit = (v: V3): V3 => { const l = len(v) || 1; return [v[0] / l, v[1] / l, v[2] / l] }
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]
/** Triangles of a simple polygon given in the plane, by ears. */
function ears(P: Pt[]): [number, number, number][] {
  const area = P.reduce((s, p, i) => { const q = P[(i + 1) % P.length]; return s + p[0] * q[1] - q[0] * p[1] }, 0), idx = P.map((_, i) => i), out: [number, number, number][] = []
  if (area < 0) idx.reverse()
  const turn = (a: Pt, b: Pt, c: Pt) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  while (idx.length > 3) {
    let cut = -1
    for (let i = 0; i < idx.length && cut < 0; i++) {
      const [a, b, c] = [idx[(i + idx.length - 1) % idx.length], idx[i], idx[(i + 1) % idx.length]]
      if (turn(P[a], P[b], P[c]) <= 1e-9) continue
      if (idx.every((k) => k === a || k === b || k === c || turn(P[a], P[b], P[k]) < 0 || turn(P[b], P[c], P[k]) < 0 || turn(P[c], P[a], P[k]) < 0)) cut = i
    }
    if (cut < 0) cut = 0
    out.push([idx[(cut + idx.length - 1) % idx.length], idx[cut], idx[(cut + 1) % idx.length]]); idx.splice(cut, 1)
  }
  out.push([idx[0], idx[1], idx[2]])
  return out
}
/** A face wound to look along `want`. */
function facing(p: Part, q: V3[], want: V3) {
  const r = dot(cross(sub(q[1], q[0]), sub(q[2], q[0])), want) < 0 ? [...q].reverse() : q
  for (let i = 1; i < r.length - 1; i++) if (len(cross(sub(r[i], r[0]), sub(r[i + 1], r[0]))) > 1e-6) p.tri(r[0], r[i], r[i + 1])
}
/** A plate: the outline `P` in the plane of `place`, from w0 to w1, with a flat front, and a back if asked for. */
function plate(p: Part, P: Pt[], w0: number, w1: number, place: (u: number, v: number, w: number) => V3, back = true, sides = true) {
  const out = unit(sub(place(0, 0, 1), place(0, 0, 0))), into: V3 = [-out[0], -out[1], -out[2]]
  for (const t of ears(P)) { facing(p, t.map((i) => place(P[i][0], P[i][1], w1)), out); if (back) facing(p, t.map((i) => place(P[i][0], P[i][1], w0)), into) }
  if (!sides) return
  const area = P.reduce((s, a, i) => { const q = P[(i + 1) % P.length]; return s + a[0] * q[1] - q[0] * a[1] }, 0)
  P.forEach((a, i) => { const b = P[(i + 1) % P.length], n = area > 0 ? [b[1] - a[1], a[0] - b[0]] : [a[1] - b[1], b[0] - a[0]]; facing(p, [place(a[0], a[1], w0), place(b[0], b[1], w0), place(b[0], b[1], w1), place(a[0], a[1], w1)], sub(place(n[0], n[1], 0), place(0, 0, 0))) })
}
/** A straight member of square section between two points. */
function bar(p: Part, a: V3, b: V3, w: number, h = w) {
  const d = unit(sub(b, a)), s = unit(Math.abs(d[2]) > 0.95 ? [1, 0, 0] : cross(d, [0, 0, 1])), t = cross(s, d)
  const c = (q: V3) => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => add(add(q, s, (i * w) / 2), t, (j * h) / 2)), A = c(a), B = c(b)
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, m = add(add(add(A[i], A[j]), a, -2), [0, 0, 0]); facing(p, [A[i], A[j], B[j], B[i]], m) }
  facing(p, A, [-d[0], -d[1], -d[2]]); facing(p, B, d)
}
/** A building: its outline straight up from h0 to h1, a parapet's lip and its roof. */
function block(p: Part, P: Pt[], h0: number, h1: number, roof: Part | undefined, lip = 0) {
  const at = (u: number, v: number, w: number): V3 => [u, v, w]
  P.forEach((a, i) => { const b = P[(i + 1) % P.length], ar = P.reduce((s, q, k) => { const r = P[(k + 1) % P.length]; return s + q[0] * r[1] - r[0] * q[1] }, 0), n: V3 = ar > 0 ? [b[1] - a[1], a[0] - b[0], 0] : [a[1] - b[1], b[0] - a[0], 0]
    facing(p, [at(a[0], a[1], Z(h0)), at(b[0], b[1], Z(h0)), at(b[0], b[1], Z(h1 + lip)), at(a[0], a[1], Z(h1 + lip))], n)
    if (lip) facing(p, [at(a[0], a[1], Z(h1)), at(b[0], b[1], Z(h1)), at(b[0], b[1], Z(h1 + lip)), at(a[0], a[1], Z(h1 + lip))], [-n[0], -n[1], 0]) })
  if (roof) for (const t of ears(P)) facing(roof, t.map((i) => at(P[i][0], P[i][1], Z(h1))), [0, 0, 1])
}

// ------------------------------------------------------------------------------------------- the racetrack
/** The road every 2 m in the cars' order: x, y and the height of its left, middle and right, 2.4 m apart. */
const TRACK: [number, number, number, number, number][] = [[-45.5,-36.0,40.29,40.28,40.29],[-44.5,-34.2,40.32,40.31,40.32],[-43.6,-32.5,40.37,40.36,40.36],[-42.5,-30.7,40.42,40.42,40.41],[-41.4,-29.1,40.48,40.48,40.46],[-40.3,-27.5,40.53,40.52,40.51],[-39.2,-25.9,40.58,40.57,40.56],[-38.1,-24.2,40.63,40.62,40.62],[-37.1,-22.5,40.67,40.68,40.69],[-36.1,-20.7,40.66,40.71,40.77],[-35.1,-19.0,40.56,40.71,40.88],[-34.1,-17.1,40.39,40.65,41.00],[-33.2,-15.3,40.23,40.62,41.14],[-32.4,-13.5,40.13,40.55,41.28],[-31.8,-11.5,40.12,40.63,41.40],[-31.3,-9.5,40.15,40.73,41.47],[-31.1,-7.4,40.17,40.86,41.57],[-31.0,-5.4,40.19,40.96,41.65],[-31.0,-3.4,40.21,41.00,41.79],[-31.3,-1.5,40.22,41.02,41.86],[-31.8,0.4,40.22,41.07,41.96],[-32.5,2.2,40.21,41.07,42.14],[-33.3,4.0,40.20,41.15,42.26],[-34.3,5.6,40.20,41.20,42.42],[-35.3,7.1,40.20,41.21,42.54],[-36.4,8.4,40.21,41.29,42.62],[-37.7,9.7,40.24,41.35,42.69],[-39.1,10.8,40.29,41.42,42.77],[-40.7,12.0,40.34,41.48,42.78],[-42.3,13.0,40.40,41.50,42.83],[-44.0,13.8,40.51,41.70,42.93],[-45.9,14.5,40.67,41.84,43.00],[-47.8,15.1,40.91,42.00,42.94],[-49.6,15.6,41.17,42.07,42.79],[-51.6,15.9,41.47,42.12,42.59],[-53.5,16.3,41.75,42.15,42.45],[-55.5,16.6,41.97,42.18,42.35],[-57.5,17.0,42.13,42.22,42.30],[-59.5,17.3,42.23,42.27,42.29],[-61.4,17.5,42.28,42.31,42.31],[-63.4,17.5,42.32,42.33,42.33],[-65.4,17.6,42.30,42.32,42.32],[-67.4,17.8,42.22,42.27,42.24],[-69.4,17.8,42.08,42.17,42.10],[-71.4,17.9,41.91,42.07,41.92],[-73.4,18.2,41.78,41.98,41.79],[-75.4,18.4,41.68,41.90,41.69],[-77.4,18.5,41.61,41.81,41.62],[-79.4,18.8,41.53,41.73,41.54],[-81.4,18.9,41.45,41.64,41.46],[-83.4,19.1,41.38,41.56,41.38],[-85.4,19.3,41.30,41.47,41.30],[-87.4,19.4,41.22,41.39,41.23],[-89.4,19.6,41.14,41.30,41.15],[-91.4,19.7,41.07,41.22,41.07],[-93.4,19.8,40.99,41.13,40.99],[-95.4,20.0,40.91,41.05,40.92],[-97.4,20.2,40.83,40.96,40.84],[-99.4,20.4,40.76,40.88,40.76],[-101.3,20.7,40.68,40.79,40.68],[-103.3,21.0,40.60,40.71,40.60],[-105.3,21.3,40.52,40.62,40.53],[-107.3,21.6,40.49,40.58,40.49],[-109.3,21.8,40.53,40.60,40.53],[-111.3,22.0,40.69,40.74,40.70],[-113.3,22.2,40.85,40.89,40.86],[-115.3,22.3,40.97,41.00,40.98],[-117.3,22.4,41.01,41.03,41.01],[-119.3,22.6,40.99,41.01,40.99],[-121.3,22.7,40.95,40.97,40.94],[-123.3,22.9,40.93,40.91,40.86],[-125.3,23.0,40.95,40.86,40.76],[-127.2,23.2,41.00,40.80,40.60],[-129.2,23.6,41.11,40.74,40.36],[-131.2,23.9,41.27,40.60,40.04],[-133.2,24.2,41.54,40.54,39.65],[-135.1,24.7,41.74,40.36,39.33],[-137.0,25.3,41.83,40.32,38.99],[-139.0,25.9,41.78,40.19,38.73],[-140.8,26.9,41.60,40.12,38.53],[-142.5,28.0,41.47,40.04,38.39],[-144.1,29.2,41.37,39.97,38.31],[-145.5,30.8,41.30,40.00,38.24],[-146.6,32.5,41.25,40.01,38.19],[-147.6,34.3,41.20,39.97,38.13],[-148.3,36.2,41.14,39.91,38.09],[-148.5,38.3,41.09,39.93,38.03],[-148.5,40.3,41.05,40.02,37.98],[-148.3,42.2,41.00,40.11,37.92],[-147.7,44.2,40.95,40.19,37.88],[-147.1,46.1,40.91,40.23,37.83],[-146.2,47.9,40.86,40.21,37.79],[-145.0,49.4,40.81,40.12,37.75],[-143.4,50.8,40.75,39.97,37.70],[-141.7,51.9,40.69,39.81,37.65],[-139.9,52.8,40.63,39.55,37.60],[-138.0,53.3,40.56,39.37,37.56],[-136.0,53.6,40.48,39.28,37.56],[-134.0,53.8,40.37,39.25,37.60],[-132.0,53.7,40.25,39.17,37.70],[-130.1,53.5,40.12,39.23,37.85],[-128.1,53.1,39.98,39.30,38.05],[-126.2,52.6,39.82,39.26,38.29],[-124.2,52.1,39.67,39.20,38.55],[-122.3,51.5,39.45,39.14,38.76],[-120.5,50.8,39.28,39.11,38.90],[-118.5,50.4,39.14,39.07,38.97],[-116.5,49.9,39.05,39.03,38.98],[-114.6,49.4,38.98,38.98,38.95],[-112.7,48.9,38.93,38.94,38.91],[-110.7,48.5,38.90,38.91,38.88],[-108.8,47.8,38.91,38.93,38.90],[-107.0,47.1,39.00,39.02,38.98],[-105.0,46.5,39.20,39.23,39.18],[-103.1,45.8,39.48,39.54,39.51],[-101.2,45.2,39.92,40.00,39.95],[-99.4,44.6,40.42,40.48,40.44],[-97.5,43.9,40.99,41.04,40.94],[-95.6,43.3,41.53,41.54,41.48],[-93.7,42.6,42.01,42.04,42.02],[-91.8,42.0,42.47,42.47,42.46],[-89.9,41.4,42.89,42.84,42.76],[-88.0,40.7,43.09,42.96,42.84],[-86.1,40.1,43.04,42.93,42.80],[-84.2,39.5,42.79,42.74,42.65],[-82.3,38.9,42.36,42.38,42.32],[-80.3,38.3,41.93,41.88,41.88],[-78.4,37.7,41.39,41.37,41.33],[-76.5,37.1,40.91,40.88,40.87],[-74.6,36.5,40.49,40.47,40.48],[-72.7,36.0,40.20,40.19,40.18],[-70.8,35.4,40.07,40.07,40.05],[-68.9,34.8,40.10,40.11,40.08],[-66.9,34.2,40.28,40.30,40.26],[-65.0,33.6,40.57,40.59,40.55],[-63.1,32.9,40.89,40.92,40.88],[-61.3,32.2,41.25,41.28,41.25],[-59.4,31.5,41.60,41.61,41.57],[-57.5,30.7,41.93,41.93,41.88],[-55.7,30.0,42.14,42.15,42.12],[-53.8,29.4,42.26,42.27,42.24],[-51.8,28.8,42.26,42.25,42.22],[-49.9,28.3,42.14,42.10,42.08],[-48.0,27.6,41.91,41.86,41.85],[-46.1,27.0,41.61,41.58,41.56],[-44.2,26.3,41.30,41.29,41.25],[-42.4,25.7,41.02,41.03,41.01],[-40.5,25.0,40.88,40.90,40.88],[-38.6,24.3,40.89,40.91,40.90],[-36.7,23.6,41.02,41.04,41.03],[-34.8,22.9,41.23,41.25,41.22],[-32.9,22.3,41.45,41.47,41.44],[-31.1,21.6,41.69,41.69,41.65],[-29.2,21.0,41.90,41.90,41.87],[-27.3,20.2,42.10,42.09,42.07],[-25.5,19.3,42.24,42.23,42.23],[-23.8,18.4,42.31,42.31,42.32],[-21.8,17.9,42.32,42.34,42.34],[-19.9,17.5,42.28,42.31,42.32],[-18.0,17.0,42.23,42.26,42.27],[-16.1,16.6,42.15,42.20,42.23],[-14.2,16.3,42.04,42.14,42.24],[-12.4,15.5,41.86,42.08,42.32],[-10.5,14.8,41.63,42.04,42.49],[-8.6,14.4,41.35,41.96,42.63],[-6.6,14.1,41.06,41.89,42.70],[-4.6,14.0,40.84,41.72,42.73],[-2.6,14.0,40.71,41.65,42.72],[-0.6,14.3,40.62,41.56,42.67],[1.4,14.7,40.56,41.43,42.61],[3.3,15.3,40.49,41.28,42.47],[5.1,16.1,40.43,41.23,42.28],[6.9,17.0,40.36,41.16,42.09],[8.6,18.0,40.30,41.06,41.93],[10.1,19.3,40.24,40.98,41.85],[11.5,20.7,40.18,40.86,41.79],[12.7,22.3,40.12,40.71,41.73],[13.8,24.0,40.06,40.55,41.62],[14.7,25.8,40.00,40.34,41.48],[15.3,27.6,39.93,40.20,41.29],[15.9,29.5,39.87,40.07,41.23],[16.4,31.4,39.80,40.01,41.17],[16.6,33.4,39.74,39.93,41.15],[16.6,35.3,39.67,39.86,41.00],[16.5,37.3,39.61,39.78,40.87],[16.2,39.2,39.55,39.73,40.78],[15.7,41.1,39.48,39.71,40.73],[14.9,43.0,39.42,39.67,40.71],[13.9,44.7,39.36,39.61,40.70],[12.8,46.3,39.30,39.56,40.68],[11.5,47.9,39.25,39.52,40.64],[10.2,49.3,39.18,39.55,40.57],[8.7,50.6,39.11,39.50,40.57],[7.2,51.8,39.04,39.51,40.59],[5.5,52.9,38.97,39.49,40.54],[3.8,53.8,38.91,39.53,40.52],[2.0,54.6,38.86,39.58,40.46],[0.1,55.2,38.82,39.56,40.49],[-1.8,55.5,38.77,39.60,40.61],[-3.8,55.6,38.70,39.54,40.68],[-5.8,55.6,38.63,39.51,40.68],[-7.7,55.3,38.56,39.45,40.57],[-9.7,55.0,38.51,39.54,40.52],[-11.6,54.3,38.46,39.60,40.44],[-13.5,53.6,38.44,39.66,40.44],[-15.2,52.5,38.40,39.63,40.44],[-16.9,51.4,38.40,39.62,40.43],[-18.4,50.0,38.37,39.57,40.40],[-19.8,48.6,38.39,39.50,40.42],[-21.2,47.1,38.36,39.46,40.47],[-22.4,45.5,38.30,39.44,40.44],[-23.4,43.7,38.23,39.41,40.36],[-24.2,41.9,38.19,39.43,40.24],[-24.8,39.9,38.15,39.42,40.16],[-25.2,38.0,38.13,39.37,40.09],[-25.4,36.0,38.13,39.24,39.99],[-25.4,34.0,38.18,39.12,39.84],[-25.4,32.0,38.30,39.01,39.64],[-25.3,30.0,38.43,38.91,39.45],[-24.9,28.1,38.52,38.78,39.30],[-24.6,26.1,38.55,38.68,39.18],[-24.2,24.1,38.55,38.60,39.07],[-23.8,22.2,38.55,38.57,38.96],[-23.5,20.2,38.55,38.55,38.85],[-23.6,18.2,38.55,38.54,38.75],[-23.1,16.2,38.55,38.53,38.65],[-22.6,14.3,38.55,38.53,38.59],[-22.3,12.3,38.57,38.54,38.58],[-21.8,10.3,38.60,38.59,38.61],[-21.0,8.5,38.65,38.64,38.64],[-20.8,6.5,38.73,38.67,38.66],[-20.5,4.5,38.82,38.69,38.63],[-20.3,2.5,38.93,38.68,38.55],[-20.0,0.5,39.04,38.66,38.47],[-19.7,-1.5,39.14,38.65,38.42],[-19.6,-3.5,39.19,38.67,38.43],[-19.5,-5.5,39.24,38.74,38.47],[-19.6,-7.5,39.31,38.76,38.53],[-19.8,-9.5,39.38,38.82,38.59],[-20.0,-11.5,39.44,38.87,38.64],[-20.2,-13.5,39.49,38.97,38.70],[-20.6,-15.5,39.58,39.03,38.77],[-21.0,-17.5,39.64,39.11,38.83],[-21.6,-19.5,39.73,39.18,38.88],[-22.2,-21.5,39.79,39.21,38.94],[-23.0,-23.4,39.86,39.24,39.00],[-23.9,-25.2,39.90,39.31,39.08],[-24.9,-27.0,39.91,39.40,39.20],[-25.9,-28.7,39.92,39.54,39.36],[-26.9,-30.4,39.93,39.67,39.55],[-28.0,-32.1,39.95,39.80,39.74],[-29.1,-33.8,39.97,39.91,39.89],[-30.1,-35.5,40.01,40.00,40.01],[-31.0,-37.3,40.07,40.07,40.09],[-31.8,-39.1,40.12,40.12,40.15],[-32.6,-40.9,40.15,40.16,40.20]]
const HALF = 3.6
/** The road stands a little proud, or the map's terrain, which has the same road in it 2 m a pixel, would show through. */
const LIFT = fine ? 0.1 : 0.35
const side = (i: number): [number, number] => { const a = TRACK[Math.max(0, i - 1)], b = TRACK[Math.min(TRACK.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, (a[0] - b[0]) / l] }
/** A point on the road `o` metres to the right of its middle. */
const onRoad = (i: number, o: number, up = 0): V3 => { const t = TRACK[i], n = side(i), k = Math.min(1, Math.abs(o) / 2.4), h = t[3] + ((o < 0 ? t[2] : t[4]) - t[3]) * k; return [t[0] + n[0] * o, t[1] + n[1] * o, Math.max(0, Z(h)) + LIFT + up] }
/** Where the road stands free: over the queue, on the Rusty Ridge Bridge, and where it crosses over itself. */
const free = (i: number) => (i >= 36 && i < 41) || (i >= 139 && i < 145) || (i >= 152 && i < 160)
const inTunnel = (i: number) => i > 42 && i < 60
{
  const step = fine ? 1 : 3, last = TRACK.length - 1
  for (let i = 0; i < last; i += step) {
    const j = Math.min(last, i + step), up: V3 = [0, 0, 1], n = side(i)
    for (const [a, b] of fine ? [[-HALF, -2.4], [-2.4, 0], [0, 2.4], [2.4, HALF]] : [[-HALF, 0], [0, HALF]]) facing(road, [onRoad(i, a), onRoad(i, b), onRoad(j, b), onRoad(j, a)], up)
    if (fine) for (const lane of [-1.75, 1.75]) facing(dark, [onRoad(i, lane - 0.19, 0.08), onRoad(i, lane + 0.19, 0.08), onRoad(j, lane + 0.19, 0.08), onRoad(j, lane - 0.19, 0.08)], up)
    if (inTunnel(i)) continue
    for (const s of [-1, 1]) {
      const foot = (k: number): V3 => { const q = onRoad(k, s * HALF); return free(i) ? [q[0], q[1], q[2] - 0.7] : [q[0], q[1], 0] }
      facing(free(i) ? steel : red, [onRoad(i, s * HALF), onRoad(j, s * HALF), foot(j), foot(i)], [n[0] * s, n[1] * s, 0])
    }
    if (free(i)) facing(steel, [onRoad(i, -HALF, -0.7), onRoad(i, HALF, -0.7), onRoad(j, HALF, -0.7), onRoad(j, -HALF, -0.7)], [0, 0, -1])
  }
  // The banks end under the bridges in a face of their own.
  for (let i = step; i < last; i += step) if (free(i) !== free(i - step)) { const s = free(i) ? 1 : -1, n = side(i), a = onRoad(i, -HALF, -0.05), b = onRoad(i, HALF, -0.05); facing(red, [a, b, [b[0], b[1], 0], [a[0], a[1], 0]], [-n[1] * s, n[0] * s, 0]) }
}
/** The slow road through the canyon to the show building, with the cars from the story. */
const LANE: [number, number, number][] = [[-155, 10, 43.4], [-155, 4, 43.5], [-153.6, -1, 43.7], [-151, -5.5, 44], [-148, -9.8, 44.3], [-145, -12.6, 44.6], [-140, -13.7, 44.8], [-133, -13.6, 45.1], [-126, -12.9, 44.8], [-121, -12.4, 44.5]]
{
  const e = LANE.map(([x, y, h], i) => { const a = LANE[Math.max(0, i - 1)], b = LANE[Math.min(LANE.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = [(b[1] - a[1]) / l, (a[0] - b[0]) / l]; return [-1.7, 1.7].map((o): V3 => [x + n[0] * o, y + n[1] * o, Z(h) + 0.25]) })
  for (let i = 0; i + 1 < e.length; i++) facing(road, [e[i][0], e[i][1], e[i + 1][1], e[i + 1][0]], [0, 0, 1])
}

// ----------------------------------------------------------------------------------------------- the rock
/** The rock's top every 0.6 m, from the lidar, without the trees and without what is modelled on its own. */
const RELIEF: Relief = { x0: -169.2, y0: -55.2, step: 0.6, nx: 360, ny: 222, base: 37.0, q: 0.13, b64: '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' }
/** The range's own frame: u along it to the north-east, v away from the valley. */
const RA = (43.5 * Math.PI) / 180, RS = Math.sin(RA), RC = Math.cos(RA)
const uv = (x: number, y: number): [number, number] => [(x - 3) * RS + (y + 3) * RC, (x - 3) * RC - (y + 3) * RS]
const onRange = (u: number, h: number, v: number): V3 => [3 + u * RS + v * RC, -3 + u * RC - v * RS, Z(h)]
/** The ledge at the foot of the pale range, and the range's crest; both along u, measured. */
const along = (u: number, T: [number, number][]) => { let i = 0; while (i + 2 < T.length && T[i + 1][0] < u) i++; const [a, b] = [T[i], T[i + 1]], t = Math.max(0, Math.min(1, (u - a[0]) / (b[0] - a[0]))); return a[1] + (b[1] - a[1]) * t }
const ledge = (u: number) => along(u, [[-66, 54.5], [-50, 55], [-38, 56], [-20, 57.5], [-5, 59.5], [4, 59.5], [20, 57.8], [34, 57.5], [46, 58.5], [62, 58], [66, 56]])
/** Beds from the bottom up: thickness, how far each stands out, and its colour (0 red, 1 deep red, 2 tan). */
const BEDS: Bed[] = fine
  ? [[4.6, 0, 0], [0.8, -0.35, 1], [5.2, 0.2, 0], [1.5, 0.35, 2], [2.4, -0.1, 0], [32, 0.2, 2]]
  : [[13.6, 0, 0], [32, 0.2, 2]]
{
  const H = heights(RELIEF, DATUM)
  // The range above its ledge is drawn by itself, below; here the rock stops at the ledge.
  const at = (i: number): [number, number] => [RELIEF.x0 + (i % RELIEF.nx) * RELIEF.step, RELIEF.y0 + Math.floor(i / RELIEF.nx) * RELIEF.step]
  for (let i = 0; i < H.length; i++) { const [u, v] = uv(...at(i)); if (u > -63 && u < 66 && v > -14 && v < 15) H[i] = Math.min(H[i], Z(ledge(u) + (v > 6 ? -1.5 : 0))) }
  // The buttes over the show building are packs of free-standing columns.
  const butte = H.map((h, i) => { const [x, y] = at(i); return x > -112 && x < -46 && y > -37 && y < -6 ? h : -99 }), before = butte.slice()
  const pillars = columnField(pack(RELIEF, butte, Z(53.4), fine ? 2.7 : 4.4, fine ? 3.4 : 2.6), { knob: 9, ledges: [], spread: [0.03, 1.25] })
  butte.forEach((h, i) => { if (before[i] > -90) H[i] = h })
  const box = (x: number, y: number, a: number, b: number) => Math.hypot(Math.max(0, Math.abs(x) - a), Math.max(0, Math.abs(y) - b)) + Math.min(0, Math.max(Math.abs(x) - a, Math.abs(y) - b))
  // The cars' way: clear above the road, and 4.6 m high where it runs into the rock.
  const cells = new Map<string, number[]>(), S = 6
  TRACK.forEach((t, i) => { for (let p = -1; p <= 1; p++) for (let q = -1; q <= 1; q++) { const k = `${Math.floor(t[0] / S) + p},${Math.floor(t[1] / S) + q}`; cells.set(k, [...(cells.get(k) ?? []), i]) } })
  const ends: [number, number, number, number][] = [[-47.4, -39.2, 40.3, 0], [-34, -43.4, 40, 0]]
  const way = (x: number, y: number, z: number) => {
    let m = 9
    for (const i of cells.get(`${Math.floor(x / S)},${Math.floor(y / S)}`) ?? []) { const t = TRACK[i], shut = i < 4 || i > TRACK.length - 5 || inTunnel(i), h = Z(t[3]); m = Math.min(m, Math.max(Math.hypot(x - t[0], y - t[1]) - 3.75, h - 0.2 - z, z - h - (shut ? 4.6 : 12))) }
    for (const [ex, ey, eh] of ends) m = Math.min(m, Math.max(Math.hypot(x - ex, y - ey) - 3.6, Z(eh) - 0.2 - z, z - Z(eh) - 4.4))
    return m
  }
  const lane = (x: number, y: number, z: number) => { let m = 9; for (let i = 0; i + 1 < LANE.length; i++) { const [a, b] = [LANE[i], LANE[i + 1]], dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy))), h = Z(a[2] + (b[2] - a[2]) * t); m = Math.min(m, Math.max(Math.hypot(x - a[0] - dx * t, y - a[1] - dy * t) - 1.7, h - z, z - h - 9)) } return m }
  // The arch over Cross Street: along the arm, which runs to 47 degrees from (-148, 65).
  const arch = (x: number, y: number, z: number) => { const c = Math.cos((47 * Math.PI) / 180), s = Math.sin((47 * Math.PI) / 180), u = (x + 148) * s + (y - 65) * c, w = (x + 148) * c - (y - 65) * s, k = Math.max(0, z - Z(43.5)); return Math.max(Math.hypot((u + 0.3) / 7.2, k / 4.7) * 4.7 - 4.7, Math.abs(w) - 9) }
  // The notch the falls come down.
  const notch = (x: number, y: number, z: number) => { const a = (x + 157.9) * 0.77 - (y + 10.7) * 0.64, b = (x + 157.9) * 0.64 + (y + 10.7) * 0.77; return Math.max(box(a, b - 1.5, 1.9 - 0.05 * Math.max(0, z - Z(50)), 3.7), Z(47.5) - z) }
  const o: RockOptions = {
    foot: 0.9, top: Z(69), h: fine ? 0.75 : 1.2, hz: fine ? 0.65 : 1.1, beds: BEDS, strength: fine ? 1 : 0.6, column: 3.4, block: 6.5, cut: fine ? 0.75 : 0.35, knob: fine ? 8 : 12, swell: fine ? 0.25 : 0.15, rise: [Z(45), Z(48)], columns: pillars.d,
    weight: ([x, y, z]) => (x > -112 && x < -46 && y > -37 && y < -4 && z > Z(52) ? (fine ? 5 : 3) : 1), faces: fine ? 10500 : 1750, smooth: fine ? 0 : 1, bore: (x, y, z) => Math.min(way(x, y, z), lane(x, y, z), arch(x, y, z), notch(x, y, z)),
  }
  const mesh = rockMesh(RELIEF, H, o)
  paint(cutBands(mesh, BEDS, fine ? 5 : 8), (c, n) => {
    const [u, v] = uv(c[0], c[1])
    // The faces to the service roads, behind it all, are plain ochre.
    if ((u > -61 && u < 62 && v > 6 && n[2] < 0.4) || (c[0] > 22 && n[0] > 0.3 && v > -14) || (c[0] < -160 && n[0] < -0.3)) return tan
    if (u > -61 && u < 64 && v > -13 && v > -1 && c[2] > Z(ledge(u)) - 1.6 && n[2] > 0.5) return cream
    if (fine) { const k = pillars.tone(c[0], c[1], c[2]); if (k !== undefined && c[2] > Z(53)) return k === 1 ? deep : k === 0 && c[2] < Z(56) ? red : tan }
    const t = bedAt(BEDS, c[0], c[1], c[2]).tone
    return t === 2 ? tan : t === 1 ? deep : red
  }, fine ? 40 : 52)
}

// The tip on the arch's back, which reaches out over the street like the hood ornament it copies.
{
  const c = Math.cos((47 * Math.PI) / 180), k = Math.sin((47 * Math.PI) / 180), at = (u: number, w: number, h: number): V3 => [-148 + u * k + w * c, 65 + u * c - w * k, Z(h)]
  const top = [at(-3, -1.6, 54.5), at(5, -1.2, 54.2), at(10.4, -0.5, 54.2), at(11, 0, 54.2), at(10.4, 0.5, 54.2), at(5, 1.2, 54.2), at(-3, 1.6, 54.5)], low = [at(-3, -1.8, 51.5), at(6, -1.3, 52.4), at(10.2, -0.4, 53.4), at(10.7, 0, 53.5), at(10.2, 0.4, 53.4), at(6, 1.3, 52.4), at(-3, 1.8, 51.5)]
  for (let i = 0; i < 6; i++) facing(tan, [low[i], low[i + 1], top[i + 1], top[i]], sub(add(top[i], top[i + 1]), add(at(3, 0, 54.3), at(3, 0, 54.3))))
  facing(tan, top, [0, 0, 1]); facing(red, low, [0, 0, -1])
}

// ------------------------------------------------------------------------------- the pale range behind them
{
  // Sections across the range: the front edge on the ledge, the crest, and the straight back. The crest stands on v = `top`.
  const crest = (u: number) => along(u, [[-65, 60.5], [-62, 62], [-50, 63.4], [-40, 66.4], [-30, 68], [-22, 67.2], [-10, 67.6], [-3, 68.7], [4, 68.2], [12, 67.6], [20, 69], [27, 67.8], [33, 65.4], [40, 64.8], [47, 63.2], [58, 62.8], [65, 58.6]])
  const foot = (u: number) => along(u, [[-65, 0.5], [-57, 1.4], [-50, 4], [-40, 4.6], [-30, 5.2], [-20, 2.2], [-10, 1.8], [0, 0], [10, 0], [20, 1.4], [30, -1.6], [40, -2.6], [48, -5.5], [56, -10], [65, -14]])
  const back = (u: number) => along(u, [[-65, 9.5], [-58, 12.6], [-48, 11.6], [-20, 9.8], [20, 7.4], [38, 6.3], [48, 1.2], [58, -5.4], [65, -10.5]])
  const N = fine ? 72 : 19, M = fine ? 9 : 3, G: V3[][] = []
  for (let i = 0; i <= N; i++) {
    const u0 = -64 + (128 * i) / N, row: V3[] = [], lo = ledge(u0) - 1, f = foot(u0) - 0.6, b = back(u0) - 1.6
    for (let k = 0; k <= M; k++) {
      const t = k / M, top = crest(u0) + (fine ? 0.5 * Math.sin(u0 * 0.8 + 1) * Math.sin(u0 * 0.31) : 0), h = lo + (top - lo) * Math.pow(t, 0.92)
      // Bedding: every other bed stands proud, and all of them wander up and down along the range.
      const inner = k > 0 && k < M, saw = fine && inner ? (k % 2 ? 0.45 : -0.3) : 0, wave = inner ? (fine ? 0.75 : 0.5) * Math.sin(u0 * 0.42 + 0.9 + k * 0.5) : 0
      row.push(onRange(u0 - 0.35 * (h - lo) * (fine ? 0.6 : 0.3), h + wave, f + (Math.max(f + 2.2, b) - f) * Math.pow(t, 1.15) - saw))
    }
    row.push(onRange(u0 - 0.35 * (crest(u0) - lo) * (fine ? 0.6 : 0.3), crest(u0) - 0.5, back(u0) + 0.1));
    row.push(onRange(u0, ledge(u0) - 3, back(u0) + 0.1))
    G.push(row)
  }
  // Smooth along the beds, creased between them.
  const nrm = (i: number, k: number): V3 => { const a = G[Math.max(0, i - 1)][k], b = G[Math.min(N, i + 1)][k], c = G[i][k], d = G[i][k + 1]; return unit(cross(sub(d, c), sub(b, a))) }
  for (let i = 0; i < N; i++) for (let k = 0; k <= M + 1; k++) {
    const q = [G[i][k], G[i + 1][k], G[i + 1][k + 1], G[i][k + 1]], outward: V3 = k < M ? [-RC, RS, 0.6] : k === M ? [0, 0, 1] : [RC, -RS, 0]
    const p = k > M ? tan : fine && k < M && Math.sin(i * 0.24 + k * 2.3) + 0.4 * Math.sin(i * 0.6 + k) > 0.62 ? pale : cream
    let n0 = k < M ? nrm(i, k) : undefined, n1 = k < M ? nrm(i + 1, k) : undefined
    if (n0 && n1) { if (dot(n0, outward) < 0) n0 = [-n0[0], -n0[1], -n0[2]]; if (dot(n1, outward) < 0) n1 = [-n1[0], -n1[1], -n1[2]]; p.tri(q[0], q[1], q[2], undefined, undefined, undefined, [n0, n1, n1]); p.tri(q[0], q[2], q[3], undefined, undefined, undefined, [n0, n1, n0]) }
    else facing(p, q, outward)
  }
  for (const [i, s] of [[0, -1], [N, 1]]) { const r = G[i]; facing(cream, r, [RS * s, RC * s, 0]) }
}

// --------------------------------------------------------------------------------------- the six Cadillacs
/** A leaning slab: its outline seen from the valley, u and height; its middle and half its thickness; how much its faces are bevelled. */
function slab(P: Pt[], v: number, half: number, bevel: number) {
  const n = P.length, area = P.reduce((s, a, i) => { const q = P[(i + 1) % n]; return s + a[0] * q[1] - q[0] * a[1] }, 0), sg = Math.sign(area)
  const norm = (i: number): Pt => { const a = P[(i + n - 1) % n], b = P[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(sg * (b[1] - a[1])) / l, (-sg * (b[0] - a[0])) / l] }
  // Drawn in from the edge by the bevel, but never across a thin tip.
  const cx = P.reduce((s, q) => s + q[0], 0) / n, cy = P.reduce((s, q) => s + q[1], 0) / n
  const I = P.map((q, i): Pt => { const m = norm(i), a = P[(i + n - 1) % n], b = P[(i + 1) % n], w = Math.min(bevel, 0.35 * Math.min(Math.hypot(a[0] - q[0], a[1] - q[1]), Math.hypot(b[0] - q[0], b[1] - q[1]))), l = Math.hypot(cx - q[0], cy - q[1]) || 1; return [q[0] - m[0] * w * 0.7 + ((cx - q[0]) / l) * w * 0.5, q[1] - m[1] * w * 0.7 + ((cy - q[1]) / l) * w * 0.5] })
  const lean = (h: number) => v + 0.1 * (h - 70), F = (q: Pt, k: number) => onRange(q[0], q[1], lean(q[1]) + k), front: V3 = [-RC, RS, 0], back: V3 = [RC, -RS, 0]
  const B = fine ? I : P, T = ears(I)
  for (const t of T) facing(cream, t.map((i) => F(I[i], -half)), front)
  for (const t of fine ? T : ears(P)) facing(cream, t.map((i) => F(B[i], half * (fine ? 1 : 0.6))), back)
  P.forEach((a, i) => {
    const j = (i + 1) % n, b = P[j]
    if (a[1] < 59.5 && b[1] < 59.5) return
    const m = [(sg * (b[1] - a[1])), (-sg * (b[0] - a[0]))], out: V3 = sub(onRange(m[0], m[1], 0), onRange(0, 0, 0)), p = fine && i % 3 === 1 ? pale : cream
    facing(p, [F(a, -half * 0.45), F(b, -half * 0.45), F(I[j], -half), F(I[i], -half)], add(unit(out), front))
    if (fine) facing(p, [F(a, half * 0.45), F(b, half * 0.45), F(I[j], half), F(I[i], half)], add(unit(out), back))
    const w = half * (fine ? 0.45 : 0.6)
    facing(cream, [F(a, -half * 0.45), F(b, -half * 0.45), F(b, w), F(a, w)], out)
  })
  // Bedding that runs with the lean, on the face to the valley: long flakes standing a little proud.
  if (!fine) return
  const top = I.filter((q) => q[1] > 64).sort((a, b) => b[0] - a[0]), feet = P.filter((q) => q[1] < 59.5).map((q) => q[0]), a = Math.max(...feet), b = Math.min(...feet)
  for (const [t0, w, e] of half > 1.25 ? [[0.16, 0.1, 0.86], [0.44, 0.13, 0.72], [0.72, 0.09, 0.9]] : []) {
    const head = (t: number): Pt => { const x = t * (top.length - 1), i = Math.min(top.length - 2, Math.floor(x)); return [top[i][0] + (top[i + 1][0] - top[i][0]) * (x - i), top[i][1] + (top[i + 1][1] - top[i][1]) * (x - i)] }
    const g = (t: number, k: number): Pt => { const h = head(0.12 + t * 0.7), f: Pt = [a + (b - a) * (0.08 + t * 0.84), 58.5]; return [f[0] + (h[0] - f[0]) * k, f[1] + (h[1] - f[1]) * k] }
    const A = g(t0, 0), B = g(t0 + w, 0), C = g(t0 + w * 0.6, e), D = g(t0 + w * 0.3, e * 0.5), O = -half - 0.02
    facing(pale, [F(A, O), F(B, O - 0.3), F(C, O)], front); facing(cream, [F(A, O), F(D, O - 0.12), F(C, O)], front)
  }
}
const CARS: [Pt[], number, number][] = [
  // From the north-east, as they stand from left to right in the valley: the body, then its tail fins.
  [[[60.5, 58], [58.2, 63], [57, 67.4], [55.5, 68.3], [51, 68.5], [48.6, 66.9], [47.3, 66.2], [48.2, 62], [50, 57.5]], -8.8, 1.5],
  [[[37, 58], [34.6, 66], [32.6, 70.6], [30.4, 71.2], [28.3, 69.6], [27.3, 67.9], [25.9, 66.8], [26.6, 64], [28.8, 58]], 0.7, 2],
  [[[40, 58], [38, 64], [36.5, 69], [34.4, 73.6], [33.1, 70.2], [33.8, 64], [35, 58]], 1.6, 1.2],
  [[[17.6, 58], [14.6, 66], [11.6, 71.5], [8.4, 75.1], [6.6, 75.4], [4.1, 76], [1.9, 75.2], [0.6, 73.5], [-0.3, 71.8], [0, 70.4], [1.5, 67.7], [3, 64], [5.2, 58]], 3.4, 2.1],
  [[[20.6, 58], [18.4, 64.4], [16.7, 68], [14.3, 73], [12.4, 76.7], [10.7, 79], [10, 75.8], [11.6, 71], [14, 64], [15.6, 58]], 3.6, 1.3],
  [[[14, 68], [11.6, 73.5], [10, 76.4], [8.2, 77.9], [7.8, 76.3], [8.4, 74], [10.6, 68]], 2.4, 0.9],
  [[[-11.5, 58], [-14.3, 66], [-16.6, 70.4], [-18.6, 71.3], [-20.9, 72.1], [-23.9, 71.2], [-26, 69.4], [-26.1, 67.8], [-25.2, 65.1], [-24.4, 62.1], [-22.8, 58]], 6.6, 1.9],
  [[[-6.8, 58], [-8.1, 61.1], [-10.3, 65.4], [-12.1, 68.8], [-14.3, 72.7], [-15.9, 74.6], [-16.8, 70.2], [-15.6, 65], [-13, 58]], 7, 1.2],
  [[[-37, 58], [-38.4, 66], [-40.2, 67.2], [-41.6, 69.5], [-43.1, 69.9], [-45.2, 68.8], [-45.8, 67.7], [-48.9, 68.4], [-48.3, 65.2], [-46.8, 62.3], [-44.6, 57.5]], 6.7, 1.5],
  [[[-32.3, 58], [-33.5, 62.5], [-34.4, 65.5], [-35.6, 67.9], [-37, 70.7], [-38.4, 66.1], [-38.4, 58]], 6.8, 1],
  [[[-53.6, 57], [-54.8, 64], [-56.6, 65.5], [-58.6, 64.8], [-61.8, 64.9], [-61, 61], [-59.2, 57]], 4, 1.3],
  [[[-50.4, 57], [-51.8, 61.4], [-53.5, 66.6], [-54.6, 63.5], [-54.8, 57]], 5.4, 0.9],
]
for (const [P, v, half] of CARS) slab(P, v, half, 0.9)

// ------------------------------------------------------------------------------- the hood ornament and the cap
/** Rings joined up into one weathered stack; each band has its own colour. */
function rings(R: V3[][], bands: Part[], top: Part) {
  const n = R[0].length
  for (let k = 0; k + 1 < R.length; k++) for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, c = R[k].reduce((s, q) => add(s, q, 1 / n), [0, 0, 0] as V3), m = add(R[k][i], R[k][j]), out: V3 = [m[0] / 2 - c[0], m[1] / 2 - c[1], 0], rise = R[k + 1][i][2] - R[k][i][2], grow = Math.hypot(R[k + 1][i][0] - c[0], R[k + 1][i][1] - c[1]) - Math.hypot(R[k][i][0] - c[0], R[k][i][1] - c[1])
    const l = unit(out), want: V3 = [l[0] * Math.max(0.05, rise), l[1] * Math.max(0.05, rise), -grow]
    facing(bands[k], [R[k][i], R[k][j], R[k + 1][j]], want); facing(bands[k], [R[k][i], R[k + 1][j], R[k + 1][i]], want)
  }
  const last = R[R.length - 1], c = last.reduce((s, q) => add(s, q, 1 / n), [0, 0, 0] as V3)
  for (let i = 0; i < n; i++) facing(top, [c, last[i], last[(i + 1) % n]], [0, 0, 1])
}
const wob = (i: number, k: number) => { const t = Math.sin(i * 12.99 + k * 78.23) * 43758.55; return t - Math.floor(t) }
{
  // Its axis runs from the blunt end in the east to the tip in the west. Height, tip end, blunt end, half its width, and how much it is a drop (1) or an oval (0).
  const seg = fine ? 26 : 14
  const L: [number, number, number, number, number, Part][] = fine
    ? [[42, -7, 14.5, 6.2, 0, red], [44.4, -2.6, 10.8, 4.3, 0, deep], [45.3, 0.2, 9.4, 3.5, 0, red], [46.1, 0.6, 9, 3.3, 0, deep], [46.9, 1.8, 8.1, 2.8, 0, red], [47.5, 1.9, 8.2, 2.8, 0.1, deep], [48, 0.9, 9.8, 3.1, 0.4, red], [48.8, -1.4, 10.9, 3.4, 0.8, red], [49.3, -2.6, 11.2, 3.4, 1, deep], [49.6, -4.6, 11.7, 3.7, 1, red], [50.3, -6.6, 11.9, 3.6, 1, deep], [50.6, -8, 12.3, 3.8, 1, tan], [51.3, -9.8, 12.3, 3.7, 1, tan], [51.6, -10, 12.6, 3.85, 1, tan], [52.1, -10.1, 12.4, 3.6, 1, tan]]
    : [[42, -7, 14.5, 6.2, 0, red], [45.3, 0.2, 9.4, 3.5, 0, red], [47.3, 1.8, 8.1, 2.8, 0.1, red], [48.6, -1, 10.9, 3.4, 0.8, red], [50.2, -6.4, 12.1, 3.75, 1, tan], [51.4, -10, 12.5, 3.8, 1, tan], [52.1, -10.1, 12.3, 3.5, 1, tan]]
  const R = L.map(([h, s0, s1, w, drop], k) => Array.from({ length: seg }, (_, i): V3 => {
    const a = (i / seg) * 2 * Math.PI, t = 0.5 + 0.5 * Math.cos(a), oval = Math.sin(a), tear = Math.sign(Math.sin(a)) * Math.min(1, Math.pow(t / 0.62, 0.8)) * Math.min(1, Math.sqrt(Math.max(0, 1 - t)) * 3.1) + 0
    const e = 1 + (fine ? 0.05 * (wob(i, k >> 1) - 0.5) * 2 : 0), s = s0 + (s1 - s0) * t, y = w * e * (oval * (1 - drop) + tear * drop), tilt = k >= L.length - (fine ? 5 : 3) ? 0.072 * (s - 1.5) * (k === L.length - 1 ? 1.15 : 0.7) : 0
    return [-131 + 0.992 * s + 0.126 * y, 37 - 0.126 * s + 0.992 * y, Z(h) + tilt]
  }))
  rings(R, L.map((l) => l[5]), tan)
}
{
  // The Radiator Cap: a drum with a hollow top, crossed by its handle, on a fluted neck.
  const seg = fine ? 32 : 16, C: Pt = [-3.4, 33.4]
  const prof: [number, number, Part][] = fine
    ? [[10.2, 45.2, deep], [9.2, 47, red], [8.8, 49, deep], [8.9, 50.4, deep], [10.6, 51.2, red], [11, 51.5, tan], [10.8, 52.3, tan], [11.1, 52.5, tan], [11, 53.6, red], [10.7, 53.9, red], [9.2, 54.1, red], [7.7, 54.7, red], [7.5, 52.8, red]]
    : [[10.2, 45.2, red], [8.8, 49.5, red], [11, 51.4, tan], [11, 53.7, red], [7.7, 54.7, red], [7.5, 52.8, red]]
  const ring = (r: number, h: number, k: number) => Array.from({ length: seg }, (_, i): V3 => { const a = (i / seg) * 2 * Math.PI, e = r * (1 + (fine ? 0.028 : 0) * (wob(i, k < 4 ? 1 : 2) - 0.5) * 2 * (h > 54.4 || h === 52.8 ? 0 : 1)); return [C[0] + e * Math.cos(a), C[1] + e * Math.sin(a), Z(h)] })
  const R = prof.map(([r, h], k) => ring(r, h, k))
  for (let k = 0; k + 1 < R.length; k++) for (let i = 0; i < seg; i++) {
    const j = (i + 1) % seg, a = ((i + 0.5) / seg) * 2 * Math.PI, dr = prof[k + 1][0] - prof[k][0], dh = prof[k + 1][1] - prof[k][1], want: V3 = [dh * Math.cos(a), dh * Math.sin(a), -dr]
    facing(prof[k][2], [R[k][i], R[k][j], R[k + 1][j]], want); facing(prof[k][2], [R[k][i], R[k + 1][j], R[k + 1][i]], want)
  }
  const f = R[R.length - 1]; for (let i = 0; i < seg; i++) facing(road, [[C[0], C[1], Z(52.8)], f[i], f[(i + 1) % seg]], [0, 0, 1])
  // The handle rises to the north and has sloping sides.
  const q = (y: number, h: number, w: number, b: number): V3[] => [[C[0] - b, y, Z(52.8)], [C[0] - w, y, Z(h)], [C[0] + w, y, Z(h)], [C[0] + b, y, Z(52.8)]]
  const A = q(22.7, 54.7, 1.4, 2.6), B = q(42.2, 56.6, 1.7, 2.6), E = q(44, 54.3, 1.5, 2.4)
  for (const [a, b] of [[A, B], [B, E]]) { facing(red, [a[0], a[1], b[1], b[0]], [-1, 0, 0.3]); facing(tan, [a[1], a[2], b[2], b[1]], [0, 0, 1]); facing(red, [a[2], a[3], b[3], b[2]], [1, 0, 0.3]) }
  facing(red, A, [0, -1, 0])
}

// ---------------------------------------------------------------------------------------- the show building
{
  const main: Pt[] = [[-126.4, -83.6], [-63.9, -83.6], [-63.9, -17], [-111.8, -17.2], [-111.8, -24.5], [-126.4, -24.5]]
  block(wall, main, 39.6, 51.8, wall, 0.45)
  block(wall, [[-153.2, -51.7], [-126.4, -51.6], [-126.4, -26], [-153.4, -26]], 39.6, 47.4, wall, 0.5)
  block(wall, [[-138.7, -59.2], [-126.4, -59.2], [-126.4, -51.6], [-138.7, -51.6]], 39.6, 44, wall)
  block(wall, [[-143, -84.2], [-126.4, -84], [-126.4, -59.2], [-143.1, -59.2]], 39.6, 44.7, wall, 0.5)
  block(wall, [[-63.9, -77.3], [-52.1, -77.2], [-35.2, -54.9], [-38, -53], [-62, -34], [-63.9, -33]], 39.8, 47.5, wall, 0.5)
  const box = (x0: number, x1: number, y0: number, y1: number, h0: number, h1: number, p: Part = wall) => block(p, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], h0, h1, p)
  // The roof's solar panels, in their six fields round the walkways.
  const f = (q: Pt[]) => { for (const t of ears(q)) facing(solar, t.map((i): V3 => [q[i][0], q[i][1], Z(52.15)]), [0, 0, 1]) }
  f([[-126.4 + 1.8, -30], [-126.4 + 1.8, -49.4], [-104.6, -49.4], [-104.6, -27.2], [-110.5, -27.2], [-110.5, -30]]); f([[-102.8, -27.2], [-102.8, -49.4], [-90.6, -49.4], [-90.6, -27.2]])
  f([[-86.6, -27.2], [-86.6, -49.4], [-71.8, -49.4], [-71.8, -40], [-76.5, -36], [-81, -32], [-81, -27.2]])
  f([[-124.6, -52.8], [-124.6, -81.4], [-104.6, -81.4], [-104.6, -52.8]]); f([[-102.8, -52.8], [-102.8, -81.4], [-90.6, -81.4], [-90.6, -52.8]]); f([[-86.6, -52.8], [-86.6, -81.4], [-69.4, -81.4], [-69.4, -52.8]])
  if (fine) { box(-150, -144, -48, -30, 47.4, 49.1); box(-140, -131, -36, -32.5, 47.4, 49.6); box(-140, -131, -46, -40, 47.4, 49.6); box(-57.4, -54.2, -73, -54, 47.5, 50.8); box(-61, -58, -50, -40, 47.5, 49.4); box(-134, -130, -80, -68, 44.7, 47.5); box(-109, -74, -22.5, -18.2, 51.8, 52.8) }
}

// --------------------------------------------------------------------------- Rusty Ridge Bridge and its trusses
{
  const mid = 142, n = side(mid), t: Pt = [-n[1], n[0]], c = TRACK[mid], P = (s: number, o: number, h: number): V3 => [c[0] + t[0] * s + n[0] * o, c[1] + t[1] * s + n[1] * o, Z(h)]
  for (const o of [-HALF - 0.25, HALF + 0.25]) {
    const top = 44.95, low = 42.1, w = fine ? 0.24 : 0.42, X = [-5.2, -2.6, 0, 2.6, 5.2]
    bar(steel, P(-5.4, o, low), P(5.4, o, low), w, 0.4); bar(steel, P(-2.8, o, top), P(2.8, o, top), w, 0.3)
    bar(steel, P(-5.3, o, low), P(-2.7, o, top), w); bar(steel, P(5.3, o, low), P(2.7, o, top), w)
    if (fine) { for (const x of X.slice(1, 4)) bar(steel, P(x, o, low), P(x, o, top), 0.16); bar(steel, P(-2.6, o, low), P(0, o, top), 0.14); bar(steel, P(2.6, o, low), P(0, o, top), 0.14) }
  }
}

// ------------------------------------------------------------------------------------------- the falls and bridge
{
  const at = (a: number, b: number, h: number): V3 => [-157.9 + 0.77 * a + 0.64 * b, -10.7 - 0.64 * a + 0.77 * b, Z(h)]
  // The water: down its cleft in two leaps.
  for (const [b0, h0, b1, h1, w0, w1] of [[-1.95, 57.6, -1.8, 54, 0.75, 0.6], [-1.8, 54, -1.1, 47.8, 0.6, 1]]) facing(water, [at(-w0, b0, h0), at(w0, b0, h0), at(w1, b1, h1), at(-w1, b1, h1)], [0.64, 0.77, 0.4])
  const place = (u: number, v: number, w: number) => at(u, 0.6 + w, v), top = 53.4, r = 2.05
  if (fine) {
    // An open-spandrel arch of concrete, a third of the size it looks.
    const arc = (k: number, d: number): Pt => { const a = Math.PI * (k / 10); return [-(r + d) * Math.cos(a), 51.2 + (1.25 + d) * Math.sin(a)] }
    const band: Pt[] = [...Array.from({ length: 11 }, (_, k) => arc(k, 0.26)), ...Array.from({ length: 11 }, (_, k) => arc(10 - k, 0))]
    plate(fine ? steel : tan, band, -0.45, 0.45, place); plate(fine ? steel : tan, [[-2.7, top - 0.28], [2.7, top - 0.28], [2.7, top], [-2.7, top]], -0.55, 0.55, place)
    for (const x of [-2.4, -1.85, -1.3, 1.3, 1.85, 2.4]) { const foot = Math.abs(x) > 2.2 ? 50.6 : 51.2 + 1.45 * Math.sqrt(Math.max(0, 1 - (x / 2.31) ** 2)); plate(fine ? steel : tan, [[x - 0.09, foot], [x + 0.09, foot], [x + 0.09, top - 0.2], [x - 0.09, top - 0.2]], -0.4, 0.4, place) }
  } else plate(fine ? steel : tan, [[-2.7, 50.6], [-2, 51.4], [-1, 52.5], [0, 52.8], [1, 52.5], [2, 51.4], [2.7, 50.6], [2.7, top], [-2.7, top]], -0.45, 0.45, place)
}

// ------------------------------------------------------------------------------------------------- the finish
{
  // Over the road at x -55.5; its face looks east, to the cars coming home.
  const place = (u: number, v: number, w: number): V3 => [-55.5 + w, 17 + u, Z(43.9) + v]
  for (const u of [-3.9, 3.9]) bar(steel, place(u, -3.9, 0), place(u, 1.4, 0), fine ? 0.22 : 0.3)
  plate(cream, [[-3.8, 0], [3.8, 0], [3.8, 1.05], [-3.8, 1.05]], -0.05, 0.05, place)
  if (fine) for (const s of [1, -1]) {
    const face = (u: number, v: number, w: number) => place(s * u, v, s * w)
    for (let i = 0; i < 28; i++) for (const row of [0, 1, 6, 7]) if ((i + row) % 2) facing(dark, ([[0, 0], [1, 0], [1, 1], [0, 1]] as Pt[]).map(([a, b]) => face(-3.8 + ((i + a) * 7.6) / 28, 0.02 + (row + b) * 0.127, 0.07)), sub(face(0, 0, 1), face(0, 0, 0)))
    // FINISH in slanted capitals.
    const pen = new Pen()
    let x = 0
    const L = (d: (x: number) => void, w: number) => { d(x); x += w }
    L((a) => pen.moveTo([a, 0]).lineTo([a, 1]).lineTo([a + 0.6, 1]).moveTo([a, 0.52]).lineTo([a + 0.5, 0.52]), 0.86)
    L((a) => pen.moveTo([a, 0]).lineTo([a, 1]), 0.32)
    L((a) => pen.moveTo([a, 0]).lineTo([a, 1]).lineTo([a + 0.6, 0]).lineTo([a + 0.6, 1]), 0.92)
    L((a) => pen.moveTo([a, 0]).lineTo([a, 1]), 0.32)
    L((a) => pen.moveTo([a + 0.6, 0.82]).quadTo([a + 0.5, 1], [a + 0.3, 1], 3).quadTo([a, 1], [a, 0.76], 3).quadTo([a, 0.56], [a + 0.3, 0.5], 3).quadTo([a + 0.62, 0.44], [a + 0.62, 0.24], 3).quadTo([a + 0.62, 0], [a + 0.3, 0], 3).quadTo([a + 0.1, 0], [a, 0.18], 3), 0.92)
    L((a) => pen.moveTo([a, 0]).lineTo([a, 1]).moveTo([a + 0.6, 0]).lineTo([a + 0.6, 1]).moveTo([a, 0.5]).lineTo([a + 0.6, 0.5]), 0.6)
    strokes(car, pen.paths, { width: 0.2, depth: 0.04, flat: true, place: (u, v, w) => face(-1.7 + (u + v * 0.22) * 0.86, 0.33 + v * 0.4, 0.07 + w) })
  }
}

// ------------------------------------------------------------------------------------- the sign at the entrance
{
  // Traced from the photo of July 2022, 250 pixels a metre: u to the reader's right, v the height over 42 m. It looks to 53 degrees.
  const place = (u: number, v: number, w: number): V3 => [-51.75 - 0.6 * u + 0.8 * w, 53.9 + 0.8 * u + 0.6 * w, Z(41.95) + v]
  const px = (x: number, y: number): Pt => [(x - 930) / 250, (1205 - y - 0.032 * (x - 930)) / 250]
  // Two stone piers.
  for (const [a, b] of [[-3.1, -2.42], [2.4, 3.05]]) { block(tan, [place(a, 0, -0.35), place(b, 0, -0.35), place(b, 0, 0.35), place(a, 0, 0.35)].map(([x, y]) => [x, y] as Pt), 39, 43.25, tan) }
  // The arch of rusted steel and the boards behind RADIATOR SPRINGS.
  const R = 5.1, oy = 2.62 - R, arc = (u: number, r: number): Pt => [u * (r / R), oy + Math.sqrt(R * R - u * u) * (r / R)]
  const strip = (p: Part, u0: number, u1: number, r0: number, r1: number, w0: number, w1: number, n: number) => { const q: Pt[] = []; for (let i = 0; i <= n; i++) q.push(arc(u0 + ((u1 - u0) * i) / n, r1)); for (let i = n; i >= 0; i--) q.push(arc(u0 + ((u1 - u0) * i) / n, r0)); plate(p, q, w0, w1, place) }
  const m = fine ? 12 : 6
  strip(dark, -2, 2, R - 0.62, R - 0.04, -0.05, 0.05, m)
  if (fine) { strip(steel, -2.5, 2.5, R - 0.04, R + 0.04, -0.1, 0.1, m); strip(steel, -2.5, 2.5, R - 0.7, R - 0.62, -0.1, 0.1, m); for (const u of [-2.45, -2.2, 2.2, 2.45]) bar(steel, place(...arc(u, R - 0.66), 0), place(...arc(u, R), 0), 0.07); for (const s of [-1, 1]) bar(steel, place(s * 2.56, 1.2, 0), place(s * 2.56, 2.1, 0), 0.16) }
  // The car: a red coupe of sheet steel, with its two wheels.
  const body: Pt[] = ([[370, 1010], [385, 985], [420, 930], [470, 890], [560, 868], [630, 855], [690, 805], [760, 762], [850, 742], [1035, 733], [1070, 822], [1250, 818], [1400, 828], [1445, 860], [1445, 960], [1432, 1005], [1438, 1040], [1400, 1080], [1330, 1092], [1080, 1108], [800, 1116], [500, 1112], [410, 1085]] as Pt[]).map(([x, y]) => px(x, y))
  plate(car, body, -0.12, 0.12, place)
  const disc = (p: Part, x: number, y: number, r: number, w0: number, w1: number, back = true) => { const [u, v] = px(x, y), n = fine ? 20 : 10; plate(p, Array.from({ length: n }, (_, i): Pt => [u + r * Math.cos((i / n) * 2 * Math.PI), v + r * Math.sin((i / n) * 2 * Math.PI)]), w0, w1, place, back) }
  for (const [x, y] of [[655, 1085], [1218, 1070]]) { disc(dark, x, y, 0.49, -0.18, 0.18); disc(fine ? road : cream, x, y, 0.26, 0.18, 0.2, false) }
  if (fine) for (const s of [1, -1]) for (const q of [[[740, 848], [752, 805], [790, 778], [843, 772], [845, 848]], [[860, 845], [858, 768], [975, 758], [1008, 830], [1008, 838]], [[1005, 745], [1030, 742], [1066, 822], [1042, 832]], [[645, 850], [690, 806], [716, 800], [700, 838]]] as Pt[][]) plate(light, q.map(([x, y]) => px(x, y)), 0, 0.01, (u, v, w) => place(u, v, s * (0.125 + w)), false, false)
  // RACERS: heavy slanted capitals, white glass tube on white.
  const cap = (d: (p: Pen) => void) => { const p = new Pen(); d(p); return p.paths }
  const n = fine ? 5 : 3
  const racers: [Pt[][], number, number][] = [
    [cap((p) => p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.42, 1]).quadTo([0.78, 1], [0.78, 0.76], n).quadTo([0.78, 0.5], [0.42, 0.5], n).lineTo([0.05, 0.5]).moveTo([0.4, 0.48]).lineTo([0.76, 0])), 0, 1],
    [cap((p) => p.moveTo([-0.12, 0]).lineTo([0.46, 1]).lineTo([0.72, 0]).moveTo([0.16, 0.3]).lineTo([0.6, 0.3])), 1.12, 1],
    [cap((p) => p.moveTo([0.82, 0.74]).quadTo([0.78, 1], [0.44, 1], n).quadTo([0, 0.98], [0, 0.48], n).quadTo([0, 0], [0.42, 0], n).quadTo([0.74, 0], [0.84, 0.26], n)), 2.12, 1],
    [cap((p) => p.moveTo([0.72, 1]).lineTo([0, 1]).lineTo([0, 0]).lineTo([0.72, 0]).moveTo([0, 0.5]).lineTo([0.62, 0.5])), 3.22, 1],
    [cap((p) => p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.42, 1]).quadTo([0.78, 1], [0.78, 0.76], n).quadTo([0.78, 0.5], [0.42, 0.5], n).lineTo([0.05, 0.5]).moveTo([0.4, 0.48]).lineTo([0.76, 0])), 4.2, 1],
    [cap((p) => p.moveTo([0.78, 0.78]).quadTo([0.72, 1], [0.4, 1], n).quadTo([0.02, 1], [0.02, 0.75], n).quadTo([0.02, 0.56], [0.4, 0.5], n).quadTo([0.78, 0.44], [0.78, 0.24], n).quadTo([0.78, 0], [0.38, 0], n).quadTo([0.06, 0], [0, 0.24], n)), 5.26, 1],
  ]
  // The word runs from pixel 570 to 1290, a little larger to the right.
  const word = (u: number, v: number, w: number): V3 => { const [a, b] = px(572 + (u + v * 0.3) * 112 + v * 14, 972 - u * 3.5 - v * (88 + u * 1.5)); return place(a, b, 0.13 + w) }
  for (const [paths, at] of racers) strokes(light, paths, { width: 0.27, depth: 0.04, flat: true, place: (u, v, w) => word(u + at, v, w) })
  if (fine) {
    // RADIATOR SPRINGS in lengths of pipe, each corner cut.
    const G: Record<string, [Pt[][], number]> = {
      R: [cap((p) => p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.42, 1]).lineTo([0.6, 0.86]).lineTo([0.6, 0.64]).lineTo([0.42, 0.5]).lineTo([0, 0.5]).moveTo([0.3, 0.5]).lineTo([0.62, 0])), 0.6], A: [cap((p) => p.moveTo([0, 0]).lineTo([0.33, 1]).lineTo([0.66, 0]).moveTo([0.12, 0.35]).lineTo([0.54, 0.35])), 0.66],
      D: [cap((p) => p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.36, 1]).lineTo([0.6, 0.76]).lineTo([0.6, 0.24]).lineTo([0.36, 0]).lineTo([0, 0])), 0.6], I: [cap((p) => p.moveTo([0, 0]).lineTo([0, 1])), 0], J: [cap((p) => p.moveTo([0.2, 0]).lineTo([0.2, 1]).moveTo([0, 0]).lineTo([0.4, 0]).moveTo([0, 1]).lineTo([0.4, 1])), 0.4],
      T: [cap((p) => p.moveTo([0, 1]).lineTo([0.6, 1]).moveTo([0.3, 1]).lineTo([0.3, 0])), 0.6], O: [cap((p) => p.moveTo([0.2, 0]).lineTo([0, 0.22]).lineTo([0, 0.78]).lineTo([0.2, 1]).lineTo([0.45, 1]).lineTo([0.65, 0.78]).lineTo([0.65, 0.22]).lineTo([0.45, 0]).lineTo([0.2, 0])), 0.65],
      S: [cap((p) => p.moveTo([0.6, 0.8]).lineTo([0.44, 1]).lineTo([0.16, 1]).lineTo([0, 0.84]).lineTo([0, 0.64]).lineTo([0.16, 0.52]).lineTo([0.44, 0.48]).lineTo([0.6, 0.36]).lineTo([0.6, 0.16]).lineTo([0.44, 0]).lineTo([0.16, 0]).lineTo([0, 0.2])), 0.6], P: [cap((p) => p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.42, 1]).lineTo([0.6, 0.86]).lineTo([0.6, 0.62]).lineTo([0.42, 0.48]).lineTo([0, 0.48])), 0.6],
      N: [cap((p) => p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.6, 0]).lineTo([0.6, 1])), 0.6], G: [cap((p) => p.moveTo([0.6, 0.8]).lineTo([0.44, 1]).lineTo([0.18, 1]).lineTo([0, 0.8]).lineTo([0, 0.2]).lineTo([0.18, 0]).lineTo([0.44, 0]).lineTo([0.6, 0.2]).lineTo([0.6, 0.45]).lineTo([0.34, 0.45])), 0.6],
      W: [cap((p) => p.moveTo([0, 1]).lineTo([0.2, 0]).lineTo([0.42, 0.8]).lineTo([0.64, 0]).lineTo([0.84, 1])), 0.84], E: [cap((p) => p.moveTo([0.5, 1]).lineTo([0, 1]).lineTo([0, 0]).lineTo([0.5, 0]).moveTo([0, 0.5]).lineTo([0.42, 0.5])), 0.5], Y: [cap((p) => p.moveTo([0, 1]).lineTo([0.3, 0.45]).lineTo([0.6, 1]).moveTo([0.3, 0.45]).lineTo([0.3, 0])), 0.6],
      M: [cap((p) => p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.36, 0.3]).lineTo([0.72, 1]).lineTo([0.72, 0])), 0.72], V: [cap((p) => p.moveTo([0, 1]).lineTo([0.32, 0]).lineTo([0.64, 1])), 0.64], L: [cap((p) => p.moveTo([0, 1]).lineTo([0, 0]).lineTo([0.5, 0])), 0.5],
    }
    const set = (text: string, u0: number, u1: number, r: number, h: number, gap: number, width: number, part: Part, w0: number) => {
      const all: Pt[][] = []; let x = 0
      for (const ch of text) { if (ch === ' ') { x += 0.45; continue } const [q, w] = G[ch]; all.push(...q.map((l) => l.map(([a, b]): Pt => [a + x, b]))); x += w + gap }
      const k = (u1 - u0) / (x - gap)
      strokes(part, all, { width, depth: 0.03, flat: true, place: (u, v, w) => { const a = (u0 + u * k) / R; return place((r + v * h) * Math.sin(a), oy + (r + v * h) * Math.cos(a), w0 + w) } })
    }
    set('RADIATOR SPRJNGS', -1.84, 1.86, R - 0.54, 0.36, 0.34, 0.15, tan, 0.06)
    set('GATEWAY TO ORNAMENT VALLEY', -1.6, 1.62, R + 0.1, 0.16, 0.24, 0.2, steel, 0)
  }
}

// ------------------------------------------------------------------------------------------------- output
/** After dark the rock is floodlit from the valley floor: brightest low down on the faces that look into it. Positions here are the model's own. */
const lit = (p: V3, n: V3) => { const x = p[0] + ANCHOR[0], y = p[1] + ANCHOR[1]; if (n[2] > 0.8) return 0.06; const to = unit([-75 - x, 28 - y, 0]), f = Math.max(0, n[0] * to[0] + n[1] * to[1]); return y < -50 || (x > 20 && f <= 0) ? 0 : 0.08 + 0.72 * f }
const all = [
  { part: red, material: { ...finish('valley-red', 0xbd7759, 0.95), floodlight: lit } },
  { part: tan, material: { ...finish('valley-tan', 0xcf9f78, 0.95), floodlight: lit } },
  { part: cream, material: { ...finish('range-cream', 0xe0d3bb, 0.95), floodlight: (p: V3, n: V3) => 0.8 * lit(p, n) } },
  { part: road, material: finish('racetrack', 0xa3a5a4, 0.95) },
  { part: wall, material: finish('show-building', 0xdcd9d0) },
  { part: dark, material: finish('slate', 0x525a66, 0.8) },
  ...(fine ? [
    { part: light, material: finish('neon-racers', 0xf0ead8, 0.6) },
    { part: deep, material: { ...finish('valley-deep', 0xa5634c, 0.95), floodlight: lit } },
    { part: pale, material: { ...finish('range-shade', 0xcbbda9, 0.95), floodlight: (p: V3, n: V3) => 0.8 * lit(p, n) } },
    { part: steel, material: finish('rusted-steel', 0x6d6558) },
    { part: car, material: finish('racer-red', 0xb8393a, 0.6) },
    { part: water, material: finish('falls', 0xe4ecec, 0.5) },
  ] : []),
].filter((m) => m.part.triangles)
if (fine) for (let i = 0; i < solar.pos.length; i += 9) { const v = (k: number): V3 => [solar.pos[i + k * 3], -solar.pos[i + k * 3 + 2], solar.pos[i + k * 3 + 1]]; dark.tri(v(0), v(1), v(2)) }
for (const { part } of all) for (let i = 0; i < part.pos.length; i += 3) { part.pos[i] -= ANCHOR[0]; part.pos[i + 2] += ANCHOR[1] }
const triangles = all.reduce((s, m) => s + m.part.triangles, 0)
const glb = writeGlb('Radiator Springs Racers', all, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', height: Z(79) })
const out = new URL(`../models/dlr-radiator-springs-racers${fine ? '.detail' : ''}.glb`, import.meta.url).pathname
console.log(`${out}: ${triangles} triangles, ${glb.length} bytes;`, all.map((m) => `${m.material.name} ${m.part.triangles}`).join(', '))
if (triangles > (fine ? 40000 : 8000) || glb.length > (fine ? 1.5e6 : 250e3)) console.error('OVER BUDGET')
await Bun.write(out, glb)
if (!process.argv[2]) await Bun.$`bun ${import.meta.path} detail`
