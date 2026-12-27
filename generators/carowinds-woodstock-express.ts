/**
 * Woodstock Express (Scooby Doo, later Scooby-Doo's Ghoster Coaster, until 2004;
 * Fairly Odd Coaster until 2009), Carowinds: procedural, CC0-1.0.
 * bun generators/carowinds-woodstock-express.ts
 * Writes models/carowinds-woodstock-express.glb and its .detail.glb.
 *
 * Wooden family coaster by the Philadelphia Toboggan Company, designed by John
 * C. Allen, opened in 1975, running under this name today. Frame: x east, y
 * north, z up, metres; bearing 0. Park frame about 80.943 W, 35.103 N
 * (carowinds-fury-325.ts); heights in the data are NAVD88 metres, DATUM is the
 * model's y = 0.
 *
 * MEASURED in USGS 3DEP lidar, USGS_LPC_SC_Northern_D24 (flown 2024-12-09) and,
 * for the half it covers, USGS_LPC_NC_Phase4_Mecklenburg_2016_LAS_2019, both
 * public domain: rails and bank every 3 m, by fitting the track's section
 * (rails, walkways, two handrails) to the returns; the ground under it; which
 * bents have raking legs, on which side, how high they start and how they slope;
 * the levels of the ledgers; the station roofs and the train shed. The lidar
 * lies 0.55 m south of OSM; ANCHOR takes that up, so the catalog's place stays.
 * ESTIMATED: the bents' even spacing of 2.6 m (the lidar and the 2008 photo show
 * 2.4 to 3.4), the platforms' height, the walls of the low white building.
 * PUBLISHED (Wikipedia "Woodstock Express (Carowinds)", RCDB 82): 40 ft (12.2 m)
 * high, 1,356 ft (413 m) long, 36 mph (58 km/h). The model has 11.5 m from the
 * ground to the rails at the crest, 415 m and 52 km/h.
 *
 * The ride in order, rails over the ground: station 2.5, low turnaround to the
 * right, lift 11.5 under the elevated north turn, straight first drop to 1,
 * south-west turnaround 8, dip, elevated north turnaround 7, two low hills, a
 * second south-west turnaround 4 right under the first, a dip and the brakes.
 * The first model of this ride had the lift on the south-west turnaround.
 * A spur leads from the first turnaround to the shed of the spare train.
 *
 * AERIALS: NC OneMap orthoimagery (latest), NC OneMap terms, free and
 * unrestricted use: today's colours, roofs, ramp, spur. OSM (ODbL): order and
 * direction of the track, outlines of the station and the shed.
 *
 * STYLE: the timber is drawn about half as thick again as it is, so that it reads
 * as beams. No lights or sign: no open photo shows today's sign.
 *
 * The close-up model moves (STYLE.md, "Animation"): one train of four cars, each
 * two benches for two, runs the measured track, empty, at the speed the energy
 * check gives; lift, station and brakes are paced by estimate. Frame 0 stands in
 * the station. The cars are those of 2008 ("Carowinds 032", "034" and "035"): a
 * flat nose, a side panel and a back to each bench, a black floor with running
 * boards. The benches are numbered 1 to 8 there. The ride had a green and a pink
 * train; this is the green one, and no open photo shows today's colour.
 *
 * Photos (Wikimedia Commons), all from 2008, in the darker blue before the 2015
 * repaint; used for shape, the colours being checked in the aerial
 *   "Woodstock Express Carowinds.jpg", Jeremy Thompson, CC BY 2.0: the lift under
 *     the elevated turn, the raking legs, the yellow handrails, the ramp
 *   "Carowinds 032 (3144256481).jpg", "Carowinds 034 (3144262131).jpg", "Carowinds
 *     035 (3145091900).jpg", Jeremy Thompson, CC BY 2.0: the station
 */
import { train, type CarParts } from './coaster-train'
import { cutout, measured, report, toPark } from './carowinds-fury-325'
import { add, clearOf, dot, mul, poly, slab, tube, unit, walls, type P2 } from './heidepark-krake'
import { Part, cross, sub, writeGlb, type V3 } from './mesh'
import { finish } from './palette'

/** The catalog's anchor in the lidar's frame, which lies 0.55 m south of OSM's. */
const ANCHOR = add([...toPark([-80.9393765, 35.101137]), 0], [0, -0.55, 0])
/** The model's y = 0: the lowest foot, sunk 0.4 m. */
const DATUM = 195.9
const O: V3 = [ANCHOR[0], ANCHOR[1], DATUM]
const M = (x: number, y: number, z = DATUM): V3 => sub([x, y, z], O)

// The rail tops, every 3 m from the station's exit in the direction of travel: x, y, z (NAVD88), bank in degrees (see `measured`).
const ROWS = [
  350.34,-168.9,198.38,-0, 352.17,-166.52,198.26,0, 354.44,-164.62,198.18,0.9, 357.26,-163.74,198.08,1.9, 360.22,-163.93,197.99,1.9,
  362.86,-165.31,197.95,1.2, 364.81,-167.55,197.91,0.7, 365.68,-170.39,197.82,1, 365.43,-173.34,197.76,1.4, 364.12,-176,197.69,2.1,
  362.09,-178.2,197.56,2.2, 360.02,-180.38,197.52,0.4, 357.91,-182.5,197.54,-0.9, 355.68,-184.51,197.65,-1.3, 353.43,-186.48,197.94,-0.9,
  351.29,-188.51,198.44,-0.7, 349.23,-190.51,199.3,-0.4, 347.26,-192.5,200.34,0.2, 345.17,-194.35,201.45,0, 343.2,-196.31,202.57,-0.5,
  341.18,-198.24,203.67,-1, 339.13,-200.11,204.81,-0.6, 337.06,-201.96,205.94,0.1, 335.08,-203.88,207.1,-0, 333.08,-205.91,208.04,-0.1,
  330.85,-207.87,208.33,0.4, 328.7,-209.84,207.79,0.7, 326.76,-211.63,206.43,0.1, 325.02,-213.39,204.72,-1.4, 323.46,-215.09,202.81,-1.6,
  321.85,-216.78,200.93,-0.7, 319.96,-218.59,199.48,-0.2, 317.86,-220.49,198.52,0.5, 315.77,-222.55,197.99,0.5, 313.6,-224.56,198.22,0.2,
  311.52,-226.58,198.97,0.3, 309.61,-228.49,200.26,0, 307.82,-230.24,201.9,-0.6, 306.02,-231.92,203.62,0.7, 304.07,-233.76,204.87,3.3,
  301.98,-235.76,205.65,6, 299.8,-237.77,205.93,9.2, 297.74,-239.89,205.83,10.8, 296.31,-242.49,205.6,9.9, 296.2,-245.42,205.42,8.7,
  297.33,-248.19,205.29,8.6, 299.37,-250.32,205.17,9, 302.19,-251.28,205.02,8.9, 305.15,-251.09,204.92,8.1, 307.72,-249.61,204.82,6.7,
  309.53,-247.25,204.69,5.2, 310.97,-244.62,204.56,4, 312.25,-241.98,204.03,2.1, 313.4,-239.53,202.77,0.5, 314.51,-237.27,201.14,0.4,
  315.76,-234.91,199.8,0, 316.96,-232.26,199.13,-0.5, 318.3,-229.58,199,-0.2, 319.65,-226.9,199.01,0, 320.97,-224.21,198.89,-0.2,
  322.18,-221.5,198.53,-1.2, 323.48,-218.82,198.15,-1.6, 324.82,-216.15,197.92,-1.3, 326.09,-213.47,198.2,-1.3, 327.33,-210.89,199.07,-1.7,
  328.5,-208.44,200.36,-1.8, 329.7,-206.11,201.81,-0.7, 330.91,-203.65,203.04,-1.7, 332.22,-201.05,203.69,-4.8, 333.51,-198.34,203.84,-7.3,
  334.76,-195.61,203.75,-10, 336.11,-192.94,203.58,-12.4, 337.71,-190.41,203.49,-13.4, 339.84,-188.4,203.45,-13.2, 342.66,-187.49,203.37,-12.5,
  345.65,-187.71,203.35,-11.7, 348.19,-189.21,203.24,-11, 349.88,-191.69,203.18,-10.8, 350.43,-194.6,203.14,-10.5, 349.73,-197.46,203.08,-9.7,
  348.1,-199.99,203.04,-7.7, 346.19,-202.29,202.9,-6, 344.29,-204.59,202.59,-4.7, 342.51,-206.9,201.93,-2.5, 340.63,-209.03,200.96,-0.2,
  338.9,-211.17,199.77,0.3, 337.13,-213.33,198.68,0.4, 335.25,-215.6,198.22,0.5, 333.42,-217.96,198.23,0.2, 331.57,-220.29,198.66,0.4,
  329.73,-222.61,199.09,1.1, 327.81,-224.9,199.18,1.6, 325.87,-227.17,198.89,0.8, 324.04,-229.52,198.45,-0.1, 322.12,-231.79,198.1,0.9,
  320.29,-234.14,198.18,1.3, 318.51,-236.46,198.84,1.2, 316.83,-238.67,199.95,0.9, 315.08,-240.85,201,-2, 313.3,-243.2,201.5,-7,
  311.42,-245.54,201.58,-10.5, 309.49,-247.83,201.44,-12, 307.32,-249.9,201.35,-12.6, 304.69,-251.27,201.29,-13.2, 301.74,-251.25,201.23,-13.7,
  299.02,-250.03,201.17,-13.7, 296.99,-247.88,201.1,-13.2, 296.17,-245.03,201.04,-13.2, 296.52,-242.1,200.96,-12.2, 298.03,-239.53,200.79,-9.2,
  299.75,-237.07,200.74,-7.6, 301.5,-234.71,200.23,-7.5, 303.19,-232.42,199.25,-6.5, 304.8,-230.06,198.37,-4.5, 306.6,-227.7,197.97,-2.5,
  308.47,-225.38,198.11,-2.2, 310.22,-223,198.63,-2.4, 311.97,-220.63,199.18,-1.1, 313.75,-218.26,199.62,-0.3, 315.51,-215.85,199.92,-0.1,
  317.33,-213.46,199.94,0.4, 319.17,-211.1,199.93,0.8, 320.96,-208.69,199.95,0.7, 322.71,-206.26,199.86,0.5, 324.45,-203.82,199.75,0,
  326.24,-201.41,199.66,-0, 328.03,-199,199.56,-0, 329.81,-196.6,199.47,-0, 331.6,-194.19,199.37,-0, 333.38,-191.78,199.28,-0,
  335.17,-189.37,199.18,-0, 336.95,-186.96,199.09,-0, 338.74,-184.56,198.99,-0, 340.53,-182.15,198.9,-0, 342.31,-179.74,198.81,-0,
  344.1,-177.33,198.71,-0, 345.88,-174.92,198.62,-0, 347.67,-172.51,198.52,-0,
]
/** The ground under each of those rows, in decimetres over 190 m. */
const GROUND = [
  66, 66, 65, 65, 64, 64, 64, 64, 65, 64, 64, 64, 64, 65, 65, 65, 65, 65, 65, 65, 65, 65, 65, 66, 67, 68, 69, 69, 69, 69, 70, 70, 70, 71, 71, 72, 72, 73, 74, 76,
  78, 80, 82, 83, 82, 81, 79, 77, 74, 72, 71, 71, 71, 70, 70, 69, 69, 68, 68, 68, 69, 69, 69, 69, 69, 69, 68, 68, 67, 67, 66, 66, 65, 65, 65, 65, 65, 64, 64, 63,
  64, 64, 64, 64, 65, 65, 65, 66, 66, 66, 67, 66, 66, 66, 66, 67, 68, 69, 69, 70, 71, 71, 73, 74, 77, 80, 82, 82, 83, 81, 80, 78, 76, 76, 75, 73, 72, 72, 71, 71,
  70, 70, 69, 68, 68, 68, 68, 67, 67, 67, 67, 67, 66, 66, 66, 67, 67, 68,
]
const F = measured(ROWS, O, 3), N = F.length
const wrap = (i: number) => ((Math.round(i) % N) + N) % N
const ground = (i: number) => { const a = wrap(i) / 3, k = Math.floor(a), g = (j: number) => GROUND[j % GROUND.length]; return 190 + (g(k) + (g(k + 1) - g(k)) * (a - k)) / 10 - DATUM }
/** Frame numbers, about metres from the station's exit. */
const LIFT: P2 = [44, 72], STATION = 392

// ----------------------------------------------------------- the track -----
const at = (i: number, l: number, u: number): V3 => add(F[i].p, add(mul(F[i].left, l), mul(F[i].up, u)))
function sections(deg: number, far: number) {
  const out = [0], c = Math.cos((deg * Math.PI) / 180)
  for (let i = 1; i < N; i++) { const a = F[out[out.length - 1]], b = F[i]; if (i - out[out.length - 1] >= far || dot(a.t, b.t) < c || dot(a.up, b.up) < c) out.push(i) }
  return [...out, 0]
}
/** Sweeps a ring of section points (left, up), running from the left over the top to the right and back underneath; each edge goes to its own part. */
function sweep(keep: number[], ring: P2[], parts: (Part | null)[]) {
  for (let k = 0; k + 1 < keep.length; k++) parts.forEach((p, e) => {
    if (!p) return
    const i = keep[k], j = keep[k + 1], a = ring[e], b = ring[(e + 1) % ring.length], nrm = (m: number) => unit(add(mul(F[m].left, b[1] - a[1]), mul(F[m].up, a[0] - b[0])))
    const A = at(i, ...a), B = at(i, ...b), C = at(j, ...b), D = at(j, ...a), n = nrm(i), m = nrm(j), flip = dot(cross(sub(B, A), sub(C, A)), n) < 0
    if (flip) { p.tri(A, C, B, undefined, undefined, undefined, [n, m, n]); p.tri(A, D, C, undefined, undefined, undefined, [n, m, m]) }
    else { p.tri(A, B, C, undefined, undefined, undefined, [n, n, m]); p.tri(A, C, D, undefined, undefined, undefined, [n, m, m]) }
  })
}
type Parts = Record<'track' | 'deck' | 'timber' | 'yellow' | 'roof' | 'dark', Part>

function track(P: Parts, fine: boolean) {
  const { track: t, deck: d, timber: w, yellow: y } = P
  if (!fine) {
    // The handrails become the raised yellow edges of one broad trough.
    sweep(sections(20, 20), [[1.5, 0.6], [1.1, 0], [-1.1, 0], [-1.5, 0.6], [-1.5, -0.6], [1.5, -0.6]], [y, d, y, w, w, w])
    return
  }
  const keep = sections(9, 9)
  // Two laminated rails with the bed between them, a walkway outside each, and the underside.
  sweep(keep, [[1.35, -0.02], [0.62, 0.05], [0.4, 0.05], [0.4, -0.16], [-0.4, -0.16], [-0.4, 0.05], [-0.62, 0.05], [-1.35, -0.02], [-1.35, -0.32], [1.35, -0.32]], [d, t, t, t, t, t, d, w, t, w])
  // The yellow handrails, 1 m over the walkways.
  for (const s of [1.27, -1.27]) sweep(keep, [[s + 0.13, 1.05], [s - 0.13, 1.05], [s, 0.86]], [y, y, y])
  for (let i = 1; i < N; i += 2) { const c = (a: number, b: number) => add(at(i, a, -0.14), mul(F[i].t, b)); poly(d, [c(-0.4, -0.12), c(0.4, -0.12), c(0.4, 0.12), c(-0.4, 0.12)], F[i].up) }
  for (let i = LIFT[0]; i < LIFT[1]; i += 7) { const j = i + 7; poly(P.dark, [at(i, 0.1, -0.12), at(i, -0.1, -0.12), at(j, -0.1, -0.12), at(j, 0.1, -0.12)], F[i].up) }
}

// ----------------------------------------------------------- the timber ----
/** A square beam with soft edges, open at the ends; three-sided in the low model. */
let SIDES = 4
function beam(p: Part, a: V3, b: V3, side: V3, w: number, sides = SIDES) {
  const ax = unit(sub(b, a)), u = unit(sub(side, mul(ax, dot(side, ax)))), v = cross(ax, u), r = w * (sides === 4 ? 0.707 : 0.6)
  const n = Array.from({ length: sides }, (_, k) => { const g = ((k + 0.5) / sides) * 2 * Math.PI; return add(mul(u, Math.cos(g)), mul(v, Math.sin(g))) })
  n.forEach((x, k) => {
    const y = n[(k + 1) % sides], A = add(a, mul(x, r)), B = add(a, mul(y, r)), C = add(b, mul(y, r)), D = add(b, mul(x, r))
    p.tri(A, B, C, undefined, undefined, undefined, [x, y, y]); p.tri(A, C, D, undefined, undefined, undefined, [x, y, x])
  })
}
const UP: V3 = [0, 0, 1]
const within = (s: number, a: number, b: number) => s >= a && s <= b
/** The raking legs outside the tall bents, from the lidar's cross-sections: the side, how far under the deck they start, and their slope. */
function rake(s: number, sg: number): P2 | undefined {
  if (sg > 0 ? within(s, 62, 88) : false) return [2.4, 0.36]
  if (sg > 0 ? within(s, 113, 127) || within(s, 146, 156) : within(s, 127, 156)) return [1.4, 0.36]
  if (sg > 0 && within(s, 206, 246)) return [2.3, 0.42]
}
interface Bent { mid: (V3 | undefined)[]; i: number; g: number; top: number; cols: { o: number; hi: number; own: boolean }[] }
function timber(P: Parts, fine: boolean) {
  const p = P.timber, free = clearOf(F, { hw: 0.95, hi: 2, w: 1.5, depth: 0.35 }), W = fine ? { post: 0.28, ledger: 0.25, brace: 0.22 } : { post: 0.45, ledger: 0.4, brace: 0.38 }
  const step = fine ? 2.6 : 7.8, LV = fine ? 1.85 : 3.7, posts: { x: number; y: number; top: number }[] = [], bents: Bent[] = [], lost: string[] = []
  const spots: number[] = []
  for (let s = 1.5; s < STATION; s += step) spots.push(wrap(s))
  const dir = (i: number) => unit([F[i].left[0], F[i].left[1], 0])
  const q = (i: number, o: number, z: number): V3 => { const l = dir(i); return [F[i].p[0] + l[0] * o, F[i].p[1] + l[1] * o, z] }
  for (const i of [...spots].sort((a, b) => F[b].p[2] - F[a].p[2])) {
    const f = F[i], g = ground(i), foot = Math.max(0, g - 0.4), mid: Bent['mid'] = [], cols: Bent['cols'] = [], along: V3 = [f.t[0], f.t[1], 0]
    for (const sg of [1, -1]) {
      const deck = at(i, sg * 1.35, fine ? -0.3 : -0.55)[2], rail = at(i, sg * 1.35, 0.95)[2], under = deck - 0.25
      const near = posts.find((e) => e.top > deck + 0.6 && Math.hypot(e.x - q(i, sg * 1.45, 0)[0], e.y - q(i, sg * 1.45, 0)[1]) < 1)
      if (near) { cols.push({ o: sg * 1.45, hi: deck, own: false }); if (fine) beam(p, q(i, sg * 1.42, deck), q(i, sg * 1.42, rail), along, 0.15, 3); continue }
      const o = [1.45, 1.9, 2.4, 3, 3.6, 4.3, 5, 5.8].find((o) => free([q(i, sg * o, foot + 0.2), q(i, sg * o, o > 1.5 ? under : deck)], W.post / 2, i, 4))
      if (!o) { lost.push(`${i}${sg > 0 ? 'L' : 'R'}`); continue }
      const top = o > 1.5 ? under : fine ? rail : deck, c = q(i, sg * o, 0)
      beam(p, q(i, sg * o, foot), q(i, sg * o, top), along, W.post)
      posts.push({ x: c[0], y: c[1], top }); cols.push({ o: sg * o, hi: o > 1.5 ? under : deck, own: true })
      if (o > 1.5 && free([q(i, sg * 1.2, under), q(i, sg * o, under)], 0.1, i, 4)) beam(p, q(i, 0, under), q(i, sg * o, under), UP, W.post)
      const r = rake(i, sg)
      if (r && o < 1.5) {
        const z = deck - r[0], h = z - foot
        if (h > 1.2) { const a = q(i, sg * 1.5, z), b = q(i, sg * (1.5 + h * r[1]), foot); if (free([a, b], W.post / 2, i, 4)) { beam(p, a, b, along, W.post); if (fine && h > 3) { const m = q(i, sg * (1.5 + h * r[1] * 0.55), z - h * 0.55); if (free([q(i, sg * 1.45, m[2]), m], 0.1, i, 4)) { beam(p, q(i, sg * 1.45, m[2]), m, UP, W.ledger, 3); mid[sg > 0 ? 0 : 1] = m } } } }
      }
    }
    if (fine) beam(p, at(i, 1.4, -0.42), at(i, -1.4, -0.42), UP, 0.25, 3)
    const top = Math.min(...cols.map((c) => c.hi))
    const b: Bent = { mid, i, g, top, cols }; bents.push(b)
    if (cols.length < 2 || !cols.some((c) => c.own)) continue
    const lv = [0]
    for (let z = LV; z < top - g - 0.7; z += LV) { lv.push(z); if (fine && free([q(i, cols[0].o, g + z), q(i, cols[1].o, g + z)], 0.12, i, 4)) beam(p, q(i, cols[0].o, g + z), q(i, cols[1].o, g + z), UP, W.ledger, 3) }
    if (fine) lv.forEach((z, m) => { const t = Math.min(g + z + LV, top), s = (m + Math.round(i / step)) % 2, A = q(i, cols[s].o, g + z), B = q(i, cols[1 - s].o, t); if (t - g - z > 1 && Math.round(i / step) % 2 && free([A, B], 0.1, i, 4)) beam(p, A, B, along, W.brace, 3) })
  }
  // Ledgers from bent to bent, and the long diagonals.
  bents.sort((a, b) => a.i - b.i)
  bents.forEach((b, k) => {
    const c = bents[k + 1]
    if (!c || c.i - b.i > step * 1.5) return
    // The rail that ties the raking legs together.
    for (const e of [0, 1]) { const A = b.mid[e], B = c.mid[e]; if (A && B && free([A, B], 0.12, b.i, 5)) beam(p, A, B, UP, W.ledger, 3) }
    for (const x of b.cols) {
      const y = c.cols.find((e) => e.o * x.o > 0 && Math.abs(e.o - x.o) < 1.2)
      if (!y || !(x.own && y.own)) continue
      const top = Math.min(x.hi, y.hi) - (fine ? 0.7 : 1.4), line = (z0: number, z1: number): [V3, V3] => [q(b.i, x.o, b.g + z0), q(c.i, y.o, c.g + z1)]
      for (let z = LV; b.g + z < top; z += LV) { if (!fine && b.i > 250 && x.o < 0) continue; const [A, B] = line(z, z); if (free([A, B], 0.12, b.i, 5)) beam(p, A, B, UP, W.ledger, 3) }
      for (let z = 0; b.g + z + LV < top + 0.7; z += LV) {
        if (!fine || (k + Math.round(z / LV) + (x.o > 0 ? 1 : 0)) % 3) continue
        const [A, B] = k % 2 ? line(z, z + LV) : line(z + LV, z)
        if (free([A, B], 0.1, b.i, 5)) beam(p, A, B, UP, W.brace, 3)
      }
    }
  })
  console.log(`${fine ? 'detail' : 'low'}: ${bents.length} bents, ${posts.length} columns${lost.length ? '; no clear column at ' + lost.join(' ') : ''}`)
}

// ---------------------------------------------------------- the station ----
// Its south-west corner; U runs along the track towards the exit, V to the right of that.
const C0 = M(317, -199.1), U: V3 = [0.595, 0.8037, 0], V: V3 = [0.8037, -0.595, 0]
const st = (u: number, v: number, z: number): V3 => { const c = add(C0, add(mul(U, u), mul(V, v))); return [c[0], c[1], z - DATUM] }
/** A thin roof over a plan ring, its height falling across: white under, fascia in the timber's colour. */
function roof(P: Parts, top: Part, ring: P2[], z: (u: number, v: number) => number, fine: boolean) {
  const r = ring.map(([u, v]) => st(u, v, z(u, v))), d = fine ? 0.28 : 0.4, low = r.map((c): V3 => [c[0], c[1], c[2] - d])
  poly(top, r, UP); poly(P.roof, low, [0, 0, -1])
  r.forEach((a, i) => { const j = (i + 1) % r.length, b = r[j], e = sub(b, a), n: V3 = [e[1], -e[0], 0], mid = mul(r.reduce((s, c) => add(s, c), [0, 0, 0] as V3), 1 / r.length); poly(P.timber, [a, b, low[j], low[i]], dot(n, sub(a, mid)) > 0 ? n : mul(n, -1)) })
}
function station(P: Parts, fine: boolean) {
  const G = 196.6, w = fine ? 0.24 : 0.4
  const post = (u: number, v: number, z: number, lo = G) => beam(P.timber, st(u, v, lo - 0.3), st(u, v, z), U, w)
  // The low white building beside the brakes.
  const hall: P2[] = [[0, 0], [19.6, 0], [19.6, 6.5], [0, 6.5]], hz = (_: number, v: number) => 200.65 - v * 0.055
  walls(P.track, hall.map(([u, v]) => st(u + (u ? -0.3 : 0.3), v + (v ? -0.3 : 0.3), 0).slice(0, 2) as P2), 0, hall.map(([u, v]) => hz(u, v) - 0.2 - DATUM))
  roof(P, P.roof, hall, hz, fine)
  // The white canopy over the track, narrower where the elevated turn swings past.
  const cz = (u: number, v: number) => 202.65 - u * 0.03 - (v - 6.7) * 0.03, edge = (u: number) => (u < 9 ? 9.9 + u * 0.11 : 10.9)
  roof(P, P.roof, [[-0.3, 6.7], [24.6, 6.7], [24.6, 10.9], [9, 10.9], [-0.3, 9.9]], cz, fine)
  for (let u = 0.3; u < 24; u += fine ? 3.4 : 11.5) for (const v of [6.95, edge(u) - 0.25]) post(u, v, cz(u, v) - 0.2)
  // The dark roof over the platforms.
  const dz = (_: number, v: number) => 202.9 - (v - 4.4) * 0.065
  roof(P, P.dark, [[24.4, 4.4], [44.4, 4.4], [44.4, 13.2], [24.4, 13.2]], dz, fine)
  for (let k = 0; k <= (fine ? 6 : 2); k++) { const u = 24.8 + (19.2 * k) / (fine ? 6 : 2); for (const v of [4.7, 12.9]) post(u, v, dz(u, v) - 0.2) }
  // The platforms either side of the track, boarded down to the ground, with purple railings.
  const z = 198.75
  for (const [a, b, out] of [[4.7, 7.45, -1], [10.15, 12.9, 1]] as [number, number, number][]) {
    const ring = ([[24.8, a], [44, a], [44, b], [24.8, b]] as P2[]).map(([u, v]) => st(u, v, z))
    poly(P.deck, ring, UP); walls(P.track, ring.map((c) => [c[0], c[1]] as P2), 0, z - DATUM)
    if (!fine) continue
    const e = out < 0 ? a : b
    for (const h of [0.55, 1.05]) beam(P.timber, st(24.8, e, z + h), st(44, e, z + h), UP, 0.14)
    for (let u = 25.6; u < 44; u += 0.8) if ((u - 24.8) % 3.2 > 0.1) poly(P.timber, [st(u - 0.05, e, z), st(u + 0.05, e, z), st(u + 0.05, e, z + 1), st(u - 0.05, e, z + 1)], V, true)
  }
  if (!fine) return
  // The knee braces under the platform roof.
  for (let k = 1; k < 6; k++) { const u = 24.8 + 3.2 * k; for (const [v, s] of [[4.7, 1], [12.9, -1]] as P2[]) beam(P.timber, st(u, v, dz(u, v) - 1.4), st(u, v + s * 1.1, dz(u, v + s * 1.1) - 0.25), U, 0.16, 3) }
  // The ramp inside the north turnaround.
  const way = [M(350.5, -176.6, 197.7), M(355.6, -168.4, 197.8), M(362, -173, 197.6), M(352.2, -181.7, 197.3), M(348.2, -179.3, 197.2)]
  for (let k = 0; k + 1 < way.length; k++) {
    const [a, b] = [way[k], way[k + 1]], t = unit(sub(b, a)), l = unit(cross(UP, t)), h = 0.75, A = sub(a, mul(t, k ? h : 0)), B = add(b, mul(t, h)), g = (c: V3, s: number, y: number): V3 => { const e = add(c, mul(l, s * h)); return [e[0], e[1], c[2] + y] }
    poly(P.deck, [g(A, 1, 0), g(A, -1, 0), g(B, -1, 0), g(B, 1, 0)], UP)
    for (const s of [1, -1]) {
      // The inner side stops short at the corners.
      const X = s > 0 ? A : k ? add(a, mul(t, h)) : A, Y = s > 0 ? B : k + 2 < way.length ? sub(b, mul(t, h)) : B, low = (c: V3): V3 => [c[0], c[1], 0.2]
      poly(P.track, [g(X, s, 0), g(Y, s, 0), low(g(Y, s, 0)), low(g(X, s, 0))], mul(l, s)); beam(P.track, g(X, s, 0.95), g(Y, s, 0.95), UP, 0.14, 3)
    }
  }
}
/**
 * The shed the spare train stands in: a gabled roof on boarded walls. The lidar's roof is 4.3 m wide and its north
 * end reaches over the edge of the first turnaround, so the walls and the dark way in stand back from the track.
 */
function shed(P: Parts, fine: boolean) {
  const c = M(358.7, -189.14), u: V3 = [-0.135, -0.991, 0], v: V3 = [0.991, -0.135, 0], g = (a: number, b: number, z: number): V3 => { const q = add(c, add(mul(u, a), mul(v, b))); return [q[0], q[1], z - DATUM] }
  const [L, W, R, B, Y] = [5.8, 2.2, 5.5, 3.8, 1.9]
  for (const s of [1, -1]) {
    poly(P.track, [g(-B, s * Y, DATUM), g(R, s * Y, DATUM), g(R, s * Y, 200.1), g(-B, s * Y, 200.1)], mul(v, s))
    for (const [h, n, m] of [[0, 1, P.dark], [0.15, -1, P.roof]] as [number, number, Part][]) if (n > 0 || fine) poly(m, [g(-L, 0, 200.75 - h), g(L, 0, 200.75 - h), g(L, s * W, 200.05 - h), g(-L, s * W, 200.05 - h)], add(mul(v, s * 0.27 * n), [0, 0, n]))
    const e = s > 0 ? R : -B
    poly(s > 0 ? P.track : P.dark, [g(e, -Y, DATUM), g(e, Y, DATUM), g(e, Y, 200.1), g(e, 0, 200.7), g(e, -Y, 200.1)], mul(u, s))
  }
  // The post under the roof's corner away from the track.
  beam(P.track, g(-R, Y, DATUM), g(-R, Y, 200.05), u, fine ? 0.2 : 0.35)
}
/** The spur to the train shed. */
function spur(P: Parts, fine: boolean) {
  const way = [M(360.6, -180.9, 197.3), M(359.2, -185.4, 197.3)]
  for (let k = 0; k + 1 < way.length; k++) {
    const [a, b] = [way[k], way[k + 1]], l = unit(cross(UP, unit(sub(b, a))))
    slab(P.deck, add(mul(add(a, b), 0.5), [0, 0, -0.15]), mul(sub(b, a), 0.5), mul(l, 1.25), [0, 0, 0.15], 'aA')
    for (const s of [1, -1]) { beam(P.timber, [...(add(b, mul(l, s * 1.1)).slice(0, 2) as P2), 0], add(b, mul(l, s * 1.1)), UP.map((_, i) => l[i]) as V3, fine ? 0.28 : 0.45); if (fine) beam(P.track, add(add(a, mul(l, s * 0.5)), [0, 0, 0.05]), add(add(b, mul(l, s * 0.5)), [0, 0, 0.05]), UP, 0.18) }
  }
}

// --------------------------------------------------------------- train -----
const SHELL = finish('woodstock-car', 0x5fa845), BLACK = finish('woodstock-black', 0x2b2c2e)
/** Two benches behind a dash; the first car has the flat nose. x forward, y left, z up from the rails. */
function car(first: boolean): CarParts {
  const shell = new Part(), black = new Part()
  slab(black, [0, 0, 0.32], [1.04, 0, 0], [0, 0.64, 0], [0, 0, 0.05])
  for (const x of [0.32, -0.62]) {
    // The side panels beside the bench, leaning back a little, the bench's back between them, the seat and the bar.
    for (const s of [1, -1]) cutout(shell, [[x - 0.28, 0.37], [x + 0.2, 0.37], [x + 0.16, 0.98], [x + 0.06, 1.08], [x - 0.24, 1.08], [x - 0.36, 0.98]], (u, v, w) => [u, s * w, v], 0.56, 0.5)
    slab(shell, [x - 0.3, 0, 0.71], [0.04, 0, 0], [0, 0.5, 0], [-0.04, 0, 0.34], 'bBd')
    slab(black, [x - 0.02, 0, 0.53], [0.2, 0, 0], [0, 0.5, 0], [0, 0, 0.08], 'bBda')
    slab(black, [x - 0.23, 0, 0.84], [0.05, 0, 0], [0, 0.48, 0], [-0.02, 0, 0.18], 'bBda')
    tube(black, [[x + 0.15, 0.5, 0.86], [x + 0.15, -0.5, 0.86]], [0.03, 0.03], 3)
  }
  if (first) { slab(shell, [1, 0, 0.68], [0.04, 0, 0], [0, 0.56, 0], [0, 0, 0.32]); for (const s of [1, -1]) slab(shell, [0.8, s * 0.53, 0.68], [0.17, 0, 0], [0, 0.03, 0], [0, 0, 0.32], 'Ad') }
  else slab(shell, [1, 0, 0.62], [0.03, 0, 0], [0, 0.54, 0], [0, 0, 0.25], 'd')
  for (const x of [0.7, -0.7]) for (const s of [1, -1]) tube(black, [[x, s * 0.44, 0.15], [x, s * 0.56, 0.15]], [0.15, 0.15], 7, true)
  return [{ part: shell, material: SHELL }, { part: black, material: BLACK }]
}

// --------------------------------------------------------------- build -----
const MATS = {
  track: finish('woodstock-track', 0x86684e), deck: finish('woodstock-deck', 0xb7a68c), timber: finish('woodstock-periwinkle', 0x8a90cc),
  yellow: finish('woodstock-yellow', 0xe6c65c), roof: finish('woodstock-roof', 0xe9e6de), dark: finish('woodstock-dark', 0x4a4e57),
}
type Key = keyof typeof MATS
if (import.meta.main) {
  report(F, 73, STATION - 30, [0.014, 0.0004])
  const top = F.reduce((a, b) => (b.p[2] > a.p[2] ? b : a))
  console.log(`crest ${(top.p[2] + DATUM).toFixed(1)} NAVD88, ${(top.p[2] - ground(F.indexOf(top))).toFixed(1)} m over the ground`)
  for (const fine of [false, true]) {
    const keys = Object.keys(MATS) as Key[], P = Object.fromEntries(keys.map((k) => [k, new Part()])) as Parts
    SIDES = fine ? 4 : 3
    track(P, fine); timber(P, fine); station(P, fine); spur(P, fine); shed(P, fine)
    for (const k of keys) for (let i = 1; i < P[k].pos.length; i += 3) P[k].pos[i] = Math.max(0, P[k].pos[i])
    const parts = keys.filter((k) => P[k].triangles).map((k) => ({ part: P[k], material: MATS[k] }))
    const rest = car(false), run = fine ? train(F, [car(true), rest, rest, rest], { start: 402, lift: F[LIFT[0]].s, crest: top.s, brake: F[STATION - 30].s, creep: 2.5, chain: 2.2, losses: [0.014, 0.0004], dwell: 10 }, { pitch: 2.25, base: 1.4, off: 0.05, twist: 1.5 }) : undefined
    if (run) console.log(run.report)
    const glb = writeGlb('Woodstock Express', parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 0, elevation: 0, height: 12.2, trackLength: 414 }, run)
    console.log(`${fine ? 'detail' : 'low'}: ${parts.reduce((s, { part }) => s + part.triangles, 0)} triangles, ${glb.length} bytes; ${parts.map(({ part, material }) => `${material.name} ${part.triangles}`).join(', ')}`)
    await Bun.write(new URL(`../models/carowinds-woodstock-express${fine ? '.detail' : ''}.glb`, import.meta.url).pathname, glb)
  }
}
