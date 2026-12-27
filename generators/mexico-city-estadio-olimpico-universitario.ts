/**
 * Estadio Olímpico Universitario (1950-52, Augusto Pérez Palacios with Raúl
 * Salinas Moro and Jorge Bravo Jiménez; the 1968 Olympic stadium), Ciudad
 * Universitaria, UNAM, Mexico City — procedural, CC0-1.0, no textures.
 *   bun generators/mexico-city-estadio-olimpico-universitario.ts
 * writes the low model and the detail model from the same measurements.
 *
 * Map frame: x east, y north, z up, metres, z = 0 the field (INEGI 2283.42 m).
 * The catalogue bearing is 8. The building's real axis points to 353.7°
 * (measured on the plan and the elevation model), so everything is built on
 * axes u (to the east gate) and v (to the north end) and turned 14.3°
 * anticlockwise when written. The anchor is the middle of the field wall.
 *
 * What makes it read as itself: a bowl dug into the lava field whose rim
 * follows a swinging line, 26 m above the field in the west, 22 in the east,
 * 12 at both ends; taludes of black lava stone outside it, a red terrace all
 * round, kiosks with red roofs over the tunnels; Diego Rivera's stone relief
 * over the east gate; El Palomar, the press box over the west rim; the four
 * floodlight towers of 1968; the sign wall on pilotis at the north end.
 *
 * Measured
 * - Fuente: INEGI, Modelo Digital de Elevación de alta resolución, superficie
 *   y terreno, 1.5 m, hoja E14A39e1 (photogrammetric, images of 2017 and
 *   2019, published 2020; Términos de Libre Uso, free with credit). Heights
 *   and curves here are our own reading of it, not INEGI's: rim, seat slope,
 *   terrace (9.2 above the field, 15 in the west), plaza (4.1 in the east,
 *   5 to 7 at the ends, 10 in the west), taludes, roofs, towers.
 * - OSM (ODbL): plan of rim, walkway, field wall with its tunnels, terrace,
 *   kiosks, ramps, planted beds, press box, sign wall, cauldron
 *   (relation/14549034 and the ways in the catalogue's "replaces").
 * - Three aerial photos whose cameras were solved together on corners of the
 *   plan: front edge and rows of the upper tier, stair mouths of the west
 *   stand, towers' heads, press box, sign wall, the relief's drawing.
 *
 * Photos (Wikimedia Commons)
 * - ProtoplasmaKid, "Estadio Olímpico Universitario - 2026 - 01, 03, 07, 09,
 *   12, 16.jpg" (CC BY 4.0, 14 May 2026): all sides, the relief, the sign.
 * - Arne Müseler, "Mexico city Estadio Olímpico Universitario 2.JPG" (CC BY-SA
 *   3.0 de, 29 January 2026): east stand, back of the press box, kiosks.
 * - Luisalvaz, "Interior vacío del Estadio Olímpico Universitario de la UNAM
 *   03, 06.jpg" (CC BY-SA 4.0, January 2025): inside, no seat lettering.
 * - ProtoplasmaKid, "Entrada al túnel 29 ..." (CC BY-SA 3.0, 2011): a kiosk.
 *
 * Estimated: the mast and plant on the press box, the south-west and
 * south-east stair mouths' exact places, kiosk roofs' slope, depth of the
 * boxes under the upper tier, the cauldron's stem, flagpoles' height (11 m).
 * Simplified: rows about 2 m deep for benches 0.8 m apart; aisles as dark
 * strips; floodlights as 24 blocks per head; the relief as its large shapes
 * in stone tones; the arms without their mottoes.
 * Left out: flags and flagpoles round the rim, fences between sectors, signs
 * and tunnel numbers, club banners, railings, the pitch and paving, and the
 * sunken steps on the south plaza with the small gate beside them
 * (way/1344622402, way/1174428581), which lie at or under the ground.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { Pen, strokes as rawStrokes, type Pt, type StrokeOptions } from './lettering'
import { PALETTE, finish, FLOODLIGHT } from './palette'
import { quad, triangulate } from './dc-nationals-park'
import { hexa } from './mexico-city-estadio-azteca'

export const ANCHOR: [number, number] = [-99.192125, 19.331933]
export const BEARING = 8

/** The building's own axes stand 14.3° anticlockwise of the catalogue bearing: u to the east gate, v to the north end. */
const PHI = (14.3 * Math.PI) / 180
const D = Math.PI / 180

type R = (t: number) => number
/** Radius from the origin along t of a superellipse centred at (cu, cv). */
const ring = (cu: number, cv: number, a: number, b: number, n = 2): R => {
  const memo = new Map<number, number>()
  return (t) => {
    const hit = memo.get(t)
    if (hit !== undefined) return hit
    let lo = 20, hi = 220
    for (let i = 0; i < 44; i++) {
      const m = (lo + hi) / 2, u = m * Math.cos(t), v = m * Math.sin(t)
      if (Math.abs((u - cu) / a) ** n + Math.abs((v - cv) / b) ** n < 1) lo = m
      else hi = m
    }
    memo.set(t, lo)
    return lo
  }
}
const edges = new Map<number, R>()
/** The upper tier's front edge moved outward by d. */
const edge = (d: number): R => {
  const k = Math.round(d * 1000) / 1000
  if (!edges.has(k)) edges.set(k, ring(-0.3, 1.1, 76.8 + k, 108.5 + k, 2.27))
  return edges.get(k)!
}
const RIM = ring(-5.9, 0.9, 120.1, 119.6) // outer face of the rim
const FOOT = ring(-8.3, 0.75, 130.8, 119.3, 1.96) // foot of the upper talud
const TERR = ring(-8.3, 0.6, 138.5, 128.6, 1.93) // edge of the terrace

/** Piecewise linear by angle, degrees, closed. */
const table = (rows: [number, number][]) => (t: number) => {
  const a = (((t / D) % 360) + 360) % 360
  for (let i = 0; i < rows.length; i++) {
    const [a0, z0] = rows[i], [a1, z1] = i + 1 < rows.length ? rows[i + 1] : [rows[0][0] + 360, rows[0][1]]
    if (a >= a0 && a <= a1) return z0 + ((z1 - z0) * (a - a0)) / (a1 - a0)
  }
  return rows[0][1]
}
const PLAZA = table([[0, 4.1], [20, 4.1], [30, 4.4], [45, 5], [60, 5.3], [80, 5.7], [100, 6.1], [115, 6.1], [130, 6.6], [143, 7.2], [149, 10], [214, 10], [220, 6.3], [250, 6.2], [270, 5.6], [285, 5.3], [300, 5.1], [330, 4.4], [345, 4.1]])
const TZ = table([[0, 9.2], [70, 9.3], [100, 9.7], [110, 9.9], [120, 11], [130, 13], [140, 14.8], [150, 15.1], [220, 15], [230, 13.6], [240, 11.4], [250, 10.3], [262, 9.4], [330, 9.2]])

const zs = (d: number) => 7.3 + 0.33 * d + 0.0011 * d * d // seats of the upper tier
const zl = (d: number) => 3.7 - 0.19 * d // seats of the lower tier, d inward from the same edge
/** Depth of the upper tier along t. */
const deep = new Map<number, number>()
const depth: R = (t) => {
  const hit = deep.get(t)
  if (hit !== undefined) return hit
  let lo = 0, hi = 70
  for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (ring(-0.3, 1.1, 76.8 + m, 108.5 + m, 2.27)(t) < RIM(t) - 0.5) lo = m; else hi = m }
  deep.set(t, lo)
  return lo
}
const zRim: R = (t) => zs(depth(t)) + 0.8
/** Top of the talud against the rim, and its foot. */
const tal = (t: number) => {
  const foot = Math.max(FOOT(t), RIM(t) + 0.08), run = foot - RIM(t)
  return { r0: RIM(t) - 0.12, z0: Math.min(zRim(t) - 2, TZ(t) + run * 1.45), r1: foot + 0.2, z1: TZ(t) - 0.25 }
}

const P = (t: number, r: number, z: number): V3 => [Math.cos(t) * r, Math.sin(t) * r, z]
const toLocal = ([x, y]: Pt): Pt => [x * Math.cos(PHI) + y * Math.sin(PHI), -x * Math.sin(PHI) + y * Math.cos(PHI)]
const ang = (p: Pt) => Math.atan2(p[1], p[0])
const norm = (t: number) => ((t % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI)

/** The wall round the field, OSM relation/1341431807's inner line, without the tunnels cut into the stand. */
const WALL = ([[31.8, -88.4], [40.3, -84.4], [48.4, -78.7], [55, -71], [60.7, -61.5], [64.2, -51.9], [66.5, -39.7], [66.9, -26.1], [66.3, -15.7], [64.8, -5.4], [62.5, 6.7], [60.6, 14.2], [59.3, 19.2], [56, 30.7], [52.4, 40.3], [48.7, 48.6], [38.9, 65.6], [31.2, 76.1], [21.6, 85.5], [12, 90.7], [2.8, 93.9], [-7.3, 95.6], [-18.5, 94.9], [-29.5, 92], [-35.2, 89.6], [-39.6, 87.5], [-47, 82.3], [-55.4, 74], [-61, 63.8], [-67.7, 62], [-64.6, 49.4], [-66, 41.9], [-66.5, 24.9], [-65.4, 8.7], [-63.6, -1], [-60.7, -14], [-60, -17.4], [-57.9, -24.8], [-52.7, -39.1], [-46.2, -53.3], [-38.7, -65.5], [-31.3, -76.1], [-28.8, -85.2], [-21.5, -83.9], [-9.9, -89.5], [0.4, -91.4], [9, -92.2], [16.3, -91.2]] as Pt[]).map(toLocal)
const wallAt: R = (t) => {
  const c = Math.cos(t), s = Math.sin(t)
  for (let i = 0; i < WALL.length; i++) {
    const a = WALL[i], b = WALL[(i + 1) % WALL.length], da = c * a[1] - s * a[0], db = c * b[1] - s * b[0]
    if (da <= 1e-9 && db >= -1e-9 && db - da > 1e-9) { const f = -da / (db - da), r = c * (a[0] + (b[0] - a[0]) * f) + s * (a[1] + (b[1] - a[1]) * f); if (r > 0) return r }
  }
  throw new Error('no field wall at ' + t / D)
}
/** Tunnels cut into the lower tier: two angles and the radius where the roof begins. */
const slot = (a: Pt, b: Pt, c: Pt, d: Pt) => {
  const [A, B, C, E] = [a, b, c, d].map(toLocal)
  let t0 = (ang(A) + ang(B)) / 2, t1 = (ang(C) + ang(E)) / 2
  if (t0 > t1) [t0, t1] = [t1, t0]
  return { t0: norm(t0), t1: norm(t1), r: (Math.hypot(...B) + Math.hypot(...C)) / 2 }
}
const SLOTS = [slot([16.3, -91.2], [21.5, -109.2], [35.9, -105.3], [31.8, -88.4]), slot([60.6, 14.2], [72.5, 17.5], [70.8, 22.8], [59.3, 19.2]), slot([-35.2, 89.6], [-40.6, 101.1], [-45.3, 99], [-39.6, 87.5]), slot([-60.7, -14], [-68, -15.8], [-67.1, -19.1], [-60, -17.4])]

/** A closed ring band between two curves; `flip` faces it down or inward. */
type Pt2 = { r: number; z: number }
function band(part: Part, T: number[], A: (t: number) => Pt2, B: (t: number) => Pt2, up: number, out: number, keep?: (tm: number, k: number) => boolean, smooth = true) {
  const n = T.length
  for (let k = 0; k < n; k++) {
    const t0 = T[k], t1 = T[(k + 1) % n] + (k + 1 === n ? 2 * Math.PI : 0), tm = (t0 + t1) / 2
    if (keep && !keep(norm(tm), k)) continue
    const a0 = A(t0), a1 = A(t1), b0 = B(t0), b1 = B(t1)
    if (Math.hypot(a0.r - b0.r, a0.z - b0.z) + Math.hypot(a1.r - b1.r, a1.z - b1.z) < 0.03) continue
    const nv = (t: number, a: Pt2, b: Pt2): V3 => {
      const dr = b.r - a.r, dz = b.z - a.z
      let h = -dz, w = dr
      if (h * out + w * up < 0) { h = -h; w = -w }
      return [Math.cos(t) * h, Math.sin(t) * h, w]
    }
    const n0 = nv(t0, a0, b0), n1 = nv(t1, a1, b1)
    const ok = smooth && Math.hypot(...n0) > 0.05 && Math.hypot(...n1) > 0.05
    quad(part, [P(t0, a0.r, a0.z), P(t1, a1.r, a1.z), P(t1, b1.r, b1.z), P(t0, b0.r, b0.z)], [Math.cos(tm) * out, Math.sin(tm) * out, up], ok ? [n0, n1, n1, n0] : undefined)
  }
}
/** An upright-sided block along a ray: angles as offsets in metres from t at radius r. */
const box = (part: Part, c: V3, half: V3, dir: number, bottom = true) => {
  const [cu, cv, cz] = c, e: Pt = [Math.cos(dir), Math.sin(dir)], q = (a: number, b: number, z: number): V3 => [cu + e[0] * a - e[1] * b, cv + e[1] * a + e[0] * b, z]
  const f = (z: number) => [q(-half[0], -half[1], z), q(half[0], -half[1], z), q(half[0], half[1], z), q(-half[0], half[1], z)]
  hexa(part, f(cz - half[2]), f(cz + half[2]), bottom)
}
/** A square bar between two points, closed at both ends. */
function bar(part: Part, a: V3, b: V3, w: number) {
  const d: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d), h = Math.hypot(d[0], d[1])
  const s: V3 = h > 1e-6 ? [-d[1] / h, d[0] / h, 0] : [1, 0, 0]
  const o: V3 = [(d[1] * s[2] - d[2] * s[1]) / l, (d[2] * s[0] - d[0] * s[2]) / l, (d[0] * s[1] - d[1] * s[0]) / l]
  const f = (p: V3) => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => [0, 1, 2].map((k) => p[k] + ((s[k] * i + o[k] * j) * w) / 2) as V3)
  hexa(part, f(a), f(b), true)
}
/** A solid with a flat outline and heights per corner: sides and top. */
function prism(side: Part, top: Part, ring: Pt[], z0: number, z1: number[]) {
  const n = ring.length
  let a2 = 0
  ring.forEach((a, i) => { const b = ring[(i + 1) % n]; a2 += a[0] * b[1] - b[0] * a[1] })
  const s = a2 > 0 ? 1 : -1
  ring.forEach((a, i) => {
    const j = (i + 1) % n, b = ring[j]
    quad(side, [[...a, z0], [...b, z0], [...b, z1[j]], [...a, z1[i]]] as V3[], [s * (b[1] - a[1]), -s * (b[0] - a[0]), 0])
  })
  for (const [i, j, k] of triangulate(ring)) top.tri([...ring[i], z1[i]] as V3, [...ring[j], z1[j]] as V3, [...ring[k], z1[k]] as V3)
}

const ACROSS = 44 // seating blocks round the bowl, from the spacing of the west aisles
/** Aisles of the upper tier, one of them at (-77, 6.8), the rest evenly along the front edge. */
const AISLES = (() => {
  const M = 3600, t0 = Math.atan2(6.8, -77), acc = [0], at = (i: number): Pt => { const t = t0 + (i / M) * 2 * Math.PI, r = edge(0)(t); return [Math.cos(t) * r, Math.sin(t) * r] }
  for (let i = 1; i <= M; i++) { const a = at(i - 1), b = at(i); acc.push(acc[i - 1] + Math.hypot(b[0] - a[0], b[1] - a[1])) }
  const out: number[] = []
  for (let k = 0, j = 0; k < ACROSS; k++) { while (acc[j + 1] < (k / ACROSS) * acc[M]) j++; out.push(norm(t0 + ((j + ((k / ACROSS) * acc[M] - acc[j]) / (acc[j + 1] - acc[j])) / M) * 2 * Math.PI)) }
  return out
})()
/** Sorted angles without near doubles; the first list wins. */
const rays = (keepAll: number[], more: number[], gap: number) => {
  const out = keepAll.map(norm)
  for (const t of more.map(norm)) if (!out.some((o) => Math.abs(Math.sin((o - t) / 2)) * 2 * 100 < gap)) out.push(t)
  return out.sort((a, b) => a - b)
}
const near = (deg: number) => AISLES.reduce((b, t) => (Math.abs(Math.sin((t - deg * D) / 2)) < Math.abs(Math.sin((b - deg * D) / 2)) ? t : b), AISLES[0])

type Kiosk = Pt[]
/** Tunnel kiosks at the plaza and on the terrace, OSM building parts. */
const LOWER: Kiosk[] = [
  [[-101.1, -122.3], [-93, -126.9], [-90.5, -121.1], [-97.4, -117.6]], [[-83.8, -124.4], [-75.6, -127.9], [-73.5, -121.2], [-80.2, -118.3]], [[-42, -129.2], [-43.5, -135.9], [-33.7, -137.3], [-33.1, -130.5]],
  [[-5.2, -130], [3, -129.6], [3.8, -136.6], [-5, -137.4]], [[58.4, -112], [64.9, -107.6], [69, -113.1], [62.1, -117.7]], [[83.7, -92.1], [89.6, -86.1], [94.8, -90.6], [88, -97.4]],
  [[107.7, -63.6], [111.7, -57.3], [118.4, -60.6], [113.3, -68]], [[124.3, -30.7], [126.4, -22.5], [132.3, -23.7], [129.9, -32.5]], [[128.7, 11.6], [129.2, 3.5], [135.3, 3.5], [135, 12.4]],
  [[114.4, 61.5], [117.9, 54.3], [124.3, 57], [120.5, 64.7]], [[93.6, 88.5], [99.2, 82.9], [104.2, 87.4], [97.8, 93.3]], [[64.5, 116], [73.3, 111.4], [69.4, 106], [61.9, 109.8]], [[28.7, 122.5], [36, 120.3], [38.7, 127], [29.8, 129.5]],
  [[-4.5, 128], [3.5, 127.4], [4.5, 134.3], [-4.7, 134.7]], [[-67.8, 112.8], [-59.5, 116.5], [-61.7, 122.3], [-70.7, 118.1]], [[-93.2, 99], [-99.2, 94.3], [-103.3, 98.7], [-96.3, 104.1]], [[-119.6, 84.1], [-112.8, 90.8], [-109, 86.2], [-115.2, 80.3]],
  [[-132.9, 68], [-127.3, 74.6], [-123.2, 70.8], [-128, 64.8]], [[-149.4, 59.8], [-144.3, 67.6], [-139.9, 64.4], [-144.7, 56.9]], [[-146.1, 33.3], [-141, 32.1], [-142.7, 24.8], [-147.9, 26]], [[-145.7, 13.6], [-150.6, 14.3], [-151.7, 7], [-146.8, 6.3]],
  [[-152.8, -5.4], [-152.3, -12.6], [-147.2, -12.3], [-147.7, -5]], [[-139, -61.9], [-134.4, -59.7], [-131.2, -66.4], [-135.8, -68.6]], [[-129.7, -79.9], [-125.3, -76.3], [-120.9, -81.7], [-125.3, -85.3]], [[-117.4, -94.3], [-113.6, -90.5], [-108.5, -95.4], [-112.3, -99.3]],
  [[-64.7, -131.9], [-61.3, -124.6], [-54, -126.8], [-55.7, -134.4]], [[-157.4, -33.1], [-153.6, -47.8], [-141.9, -44.7], [-145.7, -30]],
]
const UPPER: Kiosk[] = [
  [[-135, -30.6], [-130.6, -29.5], [-128.7, -37.1], [-133.1, -38.3]], [[-136.1, 15.2], [-131.5, 14.4], [-132.8, 6.8], [-137.3, 7.5]], [[-120.3, 52.3], [-116.3, 49.9], [-120.1, 43.8], [-124.1, 46.3]], [[54.1, 102.1], [55.8, 104.9], [62.3, 101.1], [60.7, 98.3]],
  [[85.8, 85.1], [83.4, 82.4], [88.5, 77.8], [90.9, 80.5]], [[107.4, 58.2], [103.2, 56.1], [106.2, 50.3], [110.4, 52.4]], [[121.6, 9.8], [117.2, 9.8], [117.2, 2.2], [121.5, 2.2]], [[115.6, -31.9], [112.1, -30.9], [114.3, -23.5], [117.8, -24.6]],
  [[99.5, -63.3], [97.2, -61.8], [100.6, -55.7], [103.3, -57.6]], [[-85.8, -100.4], [-83.9, -96.7], [-77.2, -100.3], [-79.1, -104]], [[-116.3, -72.4], [-113.2, -69.9], [-108.5, -75.4], [-111.6, -78]],
]
/** Beds of lava stone at the foot of the terrace wall, OSM way/1523069256 to 287: outlines. */
const BEDS: Pt[][] = [
  [[-139.1, 85.9], [-126.1, 73.5], [-118.4, 83.1], [-131.2, 94.4]], [[-122.4, 102.7], [-112, 89.8], [-102.1, 97.4], [-113.4, 109.7]], [[-41.7, 143.3], [-37.5, 127.3], [-52.7, 123.3], [-61, 120.4], [-66.8, 135.2], [-57.9, 138.8]],
  [[-95.3, 102.4], [-103.6, 116.2], [-85.4, 127], [-77.6, 130.5], [-69.9, 116.6], [-87.7, 107.2]], [[-33.1, 145.3], [-28.9, 129.3], [-21.8, 130.9], [-4.6, 132.7], [-5.1, 149.2]], [[4.2, 132.5], [6.4, 147.7], [23.1, 145], [31.7, 143], [29.4, 127.2], [21.8, 129.5]],
  [[37.7, 124.7], [43.4, 139.3], [53.1, 135.5], [61.6, 131.3], [69.2, 126.7], [63.6, 113.9], [46.4, 121.8]], [[71.8, 109.3], [79.4, 119.7], [84.8, 114], [77.9, 105.5]], [[92.3, 99.2], [97.2, 95.8], [97.8, 93.3], [96.1, 91.4], [90.3, 96.3]],
  [[102.1, 85.5], [104.2, 87.4], [106, 87.7], [121, 67], [120.5, 64.7], [117.6, 63.2], [108.4, 77.9]], [[121.5, 55.8], [124.3, 57], [126.1, 56.3], [128.4, 49.9], [124.6, 48.7]], [[128, -31.9], [129.9, -32.5], [130.8, -34.2], [129.2, -39.7], [125.6, -39.8]],
  [[-91.4, -123.2], [-96, -133.4], [-90.8, -136.3], [-82.2, -121.7]], [[-74.5, -124.6], [-79.6, -141.3], [-70.6, -144.3], [-63.1, -128.4]], [[-54.8, -130.5], [-42.8, -132.8], [-46.4, -149.9], [-58.5, -147.5]],
  [[-33.4, -134.3], [-34.8, -150.9], [-24.6, -151.7], [-4.6, -151], [-5.1, -135.5], [-19, -135.9]], [[67, -110.4], [76.7, -123.3], [90.8, -112.4], [96.2, -107.2], [86.5, -95.6]], [[93, -89], [104.7, -99], [111.1, -91.3], [121.8, -74.8], [111.7, -66.8], [97.9, -83.8]],
  [[116.4, -59.6], [126.6, -64.6], [130.8, -56.3], [120.6, -51.9]], [[132.1, 19.5], [136.2, 20.3], [136.9, 14.4], [135, 12.4], [132.9, 12.1]], [[133.1, 3.5], [135.3, 3.5], [137.1, 2], [137, -5], [134.5, -22.2], [132.3, -23.7], [129.9, -23.3], [132.7, -5.9]],
  [[-148, -46.3], [-143.8, -45.2], [-141, -53], [-137.2, -61], [-139, -61.9], [-142.6, -60.3]], [[-150.3, -12.5], [-152.3, -12.6], [-153.8, -15.1], [-151.6, -31.5], [-148, -30.6]], [[-151.7, 7], [-149.5, 6.7], [-150.5, -5.2], [-152.8, -5.4], [-154.5, -2.6], [-154.1, 4.5]],
  [[-150.6, 14.3], [-148.5, 14], [-145.8, 25.5], [-147.9, 26], [-150.5, 24.3], [-152, 17.6]], [[-135.8, -68.6], [-136.6, -71.6], [-132.6, -79.5], [-129.7, -79.9], [-127.4, -77.9], [-133.8, -67.6]], [[-125.3, -85.3], [-123.2, -83.6], [-115.3, -92.2], [-117.4, -94.3], [-120, -93.5], [-125.5, -88.1]],
]
/** Ramps from the terrace down to the plaza: the two edges, terrace end first. */
const RAMPS: { a: Pt[]; b: Pt[]; z: number[] }[] = [
  { a: [[117.7, -47.3], [143, -58.8], [152.9, -37.2]], b: [[120.9, -40.6], [139, -48.6], [145.5, -34]], z: [0, 6.5, 4.3] },
  { a: [[79.6, 99.7], [96.2, 122.1], [113, 109.7]], b: [[85.5, 95], [97.5, 110.9], [108.2, 102.8]], z: [0, 6.6, 4.5] },
  { a: [[-36.6, 123.6], [-42.9, 148.1]], b: [[-27.9, 125.3], [-34.4, 150.3]], z: [0, 6] },
  { a: [[-138.5, 34.5], [-174.3, 50]], b: [[-135.3, 49.9], [-171.1, 57.7]], z: [0, 10.1] },
  { a: [[-103.7, -96.4], [-127.2, -126.6]], b: [[-97.4, -101.3], [-121.3, -131.4]], z: [0, 10.1] },
]
/** Where the line from p to q crosses the terrace's edge, moved in by d. */
const onEdge = (p: Pt, q: Pt, d = 0): Pt => {
  let lo = -0.6, hi = 1
  const at = (f: number): Pt => [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f]
  for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2, x = at(m); if (Math.hypot(...x) < TERR(ang(x)) - d) lo = m; else hi = m }
  return at(lo)
}

type Parts = Record<'conc' | 'seat' | 'lava' | 'red' | 'win' | 'dark' | 'lamp', Part>

/** The angle of a point of the relief, degrees, from its pixel in the photo (camera solved on the plan's corners). */
const reliefAngle = (x: number, up: number) => { const a = (x - 1300) / 250, b = (-up - 925) / 75; return 0.5406 + 9.576 * a - 0.091 * b - 0.4336 * a * b + 0.0234 * a * a + 0.0028 * b * b }
/** A point of Rivera's relief: pixels of the photo from the east, on the talud's own faces. */
function reliefPlace(T: number[]) {
  return (x: number, up: number, w: number): V3 => {
    const y = -up, a = (x - 1300) / 250, b = (y - 925) / 75
    const t = norm(reliefAngle(x, up) * D), h = 0.4146 + 0.0239 * a + 0.4475 * b - 0.0016 * a * b + 0.0389 * a * a - 0.0064 * b * b
    let k = T.findIndex((q, i) => { const n = T[(i + 1) % T.length]; return q <= n ? t >= q && t <= n : t >= q || t <= n })
    if (k < 0) k = 0
    const t0 = T[k], t1 = T[(k + 1) % T.length], c = (tt: number): [V3, V3] => { const s = tal(tt); return [P(tt, s.r0, s.z0), P(tt, s.r1, s.z1)] }
    const [A, B] = c(t0), [C, E] = c(t1), mix = (p: V3, q: V3, f: number): V3 => [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f, p[2] + (q[2] - p[2]) * f]
    const p0 = mix(A, B, h), p1 = mix(C, E, h), det = (p1[0] - p0[0]) * Math.sin(t) - (p1[1] - p0[1]) * Math.cos(t), f = Math.abs(det) < 1e-9 ? 0 : (p0[1] * Math.cos(t) - p0[0] * Math.sin(t)) / det
    const p = mix(p0, p1, Math.max(0, Math.min(1, f))), s = tal(t), l = Math.hypot(s.r1 - s.r0, s.z0 - s.z1), nr = (s.z0 - s.z1) / l, nz = (s.r1 - s.r0) / l
    return [p[0] + Math.cos(t) * nr * w, p[1] + Math.sin(t) * nr * w, p[2] + nz * w]
  }
}
type Place = (u: number, v: number, w: number) => V3
/** Strokes laid out from their own first point, so a bent place() keeps its directions. */
const strokes = (part: Part, paths: Pt[][], o: StrokeOptions) => {
  for (const p of paths) { const [x, y] = p[0]; rawStrokes(part, [p.map(([u, v]) => [u - x, v - y] as Pt)], { ...o, place: (u, v, w) => o.place(u + x, v + y, w) }) }
}
/** A flat shape raised off a face: its outline in (u, v), closed sides. */
function raise(part: Part, pts: Pt[], place: Place, w: number, w0 = -0.12, cuts?: number[]) {
  const c = pts.reduce((s, p) => [s[0] + p[0] / pts.length, s[1] + p[1] / pts.length] as Pt, [0, 0] as Pt), o = place(c[0], c[1], 0), q = place(c[0], c[1], 1), n: V3 = [q[0] - o[0], q[1] - o[1], q[2] - o[2]]
  if (cuts) { for (const q of onFaces(pts, cuts)) for (let i = 1; i + 1 < q.length; i++) quad(part, [place(...q[0], w), place(...q[i], w), place(...q[i + 1], w), place(...q[i + 1], w)], n) }
  else for (const [i, j, k] of triangulate(pts)) quad(part, [place(...pts[i], w), place(...pts[j], w), place(...pts[k], w), place(...pts[k], w)], n)
  if (cuts) pts = atCuts([...pts, pts[0]], cuts).slice(0, -1)
  let a2 = 0
  pts.forEach((a, i) => { const b = pts[(i + 1) % pts.length]; a2 += a[0] * b[1] - b[0] * a[1] })
  const s = a2 > 0 ? 1 : -1
  pts.forEach((a, i) => {
    const b = pts[(i + 1) % pts.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]), m: Pt = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], e = place(m[0] + (s * (b[1] - a[1])) / l, m[1] - (s * (b[0] - a[0])) / l, 0), g = place(m[0], m[1], 0)
    quad(part, [place(...a, w0), place(...b, w0), place(...b, w), place(...a, w)], [e[0] - g[0], e[1] - g[1], e[2] - g[2]])
  })
}
/** The same outline cut along the talud's edges, so that each piece lies on one face. */
function onFaces(pts: Pt[], cuts: number[]): Pt[][] {
  let out = triangulate(pts).map((t) => t.map((i) => pts[i]))
  for (const c of cuts) out = out.flatMap((p) => {
    const f = p.map(([x, y]) => reliefAngle(x, y) - c)
    if (f.every((v) => v > -0.01) || f.every((v) => v < 0.01)) return [p]
    return [1, -1].map((s) => p.flatMap((a, i) => {
      const j = (i + 1) % p.length, b = p[j], o: Pt[] = f[i] * s >= 0 ? [a] : []
      if (f[i] * f[j] < 0) { const k = f[i] / (f[i] - f[j]); o.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]) }
      return o
    })).filter((q) => q.length > 2)
  })
  return out
}
/** Extra points where a line crosses the talud's edges. */
const atCuts = (p: Pt[], cuts: number[]) => p.flatMap((a, i) => {
  if (i + 1 === p.length) return [a]
  const b = p[i + 1], fa = reliefAngle(...a), fb = reliefAngle(...b), k = cuts.map((c) => (c - fa) / (fb - fa || 1)).filter((f) => f > 0.03 && f < 0.97).sort((x, y) => x - y)
  return [a, ...k.map((f) => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f] as Pt)]
})
/** Points along a polyline at even steps. */
const along = (p: Pt[], n: number): Pt[] => {
  const acc = [0]
  for (let i = 1; i < p.length; i++) acc.push(acc[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]))
  return Array.from({ length: n + 1 }, (_, k) => {
    const s = (k / n) * acc[acc.length - 1]
    let j = 1
    while (j < p.length - 1 && acc[j] < s) j++
    const f = (s - acc[j - 1]) / (acc[j] - acc[j - 1] || 1)
    return [p[j - 1][0] + (p[j][0] - p[j - 1][0]) * f, p[j - 1][1] + (p[j][1] - p[j - 1][1]) * f] as Pt
  })
}
/** A band between two lines of equal length, raised off a face in short pieces that follow its bend. */
function ribbon(part: Part, A: Pt[], B: Pt[], place: Place, w: number, sides = true) {
  const n = A.length, up = (p: Pt) => { const a = place(p[0], p[1], 0), b = place(p[0], p[1], 1); return [b[0] - a[0], b[1] - a[1], b[2] - a[2]] as V3 }
  const away = (p: Pt, q: Pt) => { const l = Math.hypot(p[0] - q[0], p[1] - q[1]) || 1, a = place(...q, 0), b = place(q[0] + (p[0] - q[0]) / l, q[1] + (p[1] - q[1]) / l, 0); return [b[0] - a[0], b[1] - a[1], b[2] - a[2]] as V3 }
  for (let i = 0; i + 1 < n; i++) {
    quad(part, [place(...A[i], w), place(...A[i + 1], w), place(...B[i + 1], w), place(...B[i], w)], up(A[i]))
    if (!sides) continue // closed by the strokes along both edges
    quad(part, [place(...A[i], -0.12), place(...A[i + 1], -0.12), place(...A[i + 1], w), place(...A[i], w)], away(A[i], B[i]))
    quad(part, [place(...B[i], -0.12), place(...B[i + 1], -0.12), place(...B[i + 1], w), place(...B[i], w)], away(B[i], A[i]))
  }
  for (const [i, j] of [[0, 1], [n - 1, n - 2]]) quad(part, [place(...A[i], -0.12), place(...B[i], -0.12), place(...B[i], w), place(...A[i], w)], away(A[i], A[j]))
}

/** Diego Rivera's relief, traced from ProtoplasmaKid's photo 01 of 2026 in its own pixels. */
function relief(g: Parts, T: number[], detail: boolean) {
  const place = reliefPlace(T), cuts = T.map((t) => (t > Math.PI ? t / D - 360 : t / D)).filter((t) => Math.abs(t) < 14), px = (p: Pt[]) => p.map(([x, y]) => [x, -y] as Pt)
  const line = (part: Part, paths: Pt[][], o: StrokeOptions) => strokes(part, paths.map((p) => atCuts(p, cuts)), o)
  const fill = (part: Part, p: Pt[], pl: Place, w: number) => raise(part, p, pl, w, -0.12, cuts)
  const sheet = (part: Part, A: Pt[], B: Pt[], pl: Place, w: number) => {
    const X: Pt[] = [], Y: Pt[] = []
    A.forEach((a, i) => {
      X.push(a); Y.push(B[i])
      if (i + 1 === A.length) return
      const fa = reliefAngle(...a), fb = reliefAngle(...A[i + 1]), ga = reliefAngle(...B[i]), gb = reliefAngle(...B[i + 1])
      for (const c of cuts.slice().sort((p, q) => (fb > fa ? p - q : q - p))) {
        const f = (c - fa) / (fb - fa || 1), k = (c - ga) / (gb - ga || 1)
        if (f > 0.03 && f < 0.97 && k > 0.03 && k < 0.97) { X.push([a[0] + (A[i + 1][0] - a[0]) * f, a[1] + (A[i + 1][1] - a[1]) * f]); Y.push([B[i][0] + (B[i + 1][0] - B[i][0]) * k, B[i][1] + (B[i + 1][1] - B[i][1]) * k]) }
      }
    })
    ribbon(part, X, Y, pl, w, !detail || part === g.red)
  }
  const wings = [
    { o: px([[1243, 861], [1222, 861], [1200, 866], [1180, 873], [1160, 884], [1145, 899], [1133, 914], [1129, 930], [1134, 942]]), i: px([[1240, 877], [1218, 878], [1200, 885], [1184, 896], [1172, 908], [1164, 920], [1158, 930], [1156, 936], [1153, 941]]) },
    { o: px([[1357, 860], [1380, 857], [1405, 859], [1430, 868], [1450, 879], [1466, 896], [1478, 910], [1483, 926], [1478, 940]]), i: px([[1368, 873], [1395, 878], [1412, 882], [1423, 890], [1432, 900], [1443, 912], [1452, 922], [1458, 931], [1463, 941]]) },
  ]
  const n = detail ? 9 : 3
  for (const W of wings) {
    const O = along(W.o, n), I = along(W.i, n)
    sheet(detail ? g.dark : g.conc, O, I, place, detail ? 0.16 : 0.22)
    if (detail) for (let k = 0; k <= 5; k++) {
      const f = k / 5
      line(g.conc, [O.map((p, j) => [p[0] + (I[j][0] - p[0]) * f, p[1] + (I[j][1] - p[1]) * f] as Pt)], { width: k === 0 ? 3.8 : k === 5 ? 3.4 : 2.1, depth: k ? 0.34 : 0.4, place })
    }
  }
  // the two figures' bodies that lean over the mestizo child, and its trunk
  const bodies: Pt[][] = [
    [[1240, 879], [1262, 873], [1270, 886], [1245, 898], [1215, 897], [1190, 901], [1204, 887]], [[1270, 886], [1300, 905], [1300, 914], [1270, 911], [1245, 898]],
    [[1190, 901], [1215, 897], [1196, 912], [1190, 925], [1166, 939], [1164, 950], [1156, 945], [1158, 934], [1179, 921]], [[1215, 897], [1231, 914], [1245, 938], [1259, 948], [1241, 948], [1225, 925], [1203, 906]],
    [[1366, 875], [1345, 873], [1336, 888], [1358, 898], [1400, 895], [1426, 897], [1410, 885]], [[1336, 888], [1311, 905], [1312, 914], [1340, 908], [1358, 898]],
    [[1426, 897], [1400, 895], [1420, 906], [1425, 924], [1442, 943], [1455, 946], [1452, 931], [1436, 915]], [[1400, 895], [1384, 912], [1366, 938], [1352, 946], [1372, 948], [1388, 928], [1412, 903]],
    [[1301, 914], [1315, 914], [1318, 950], [1298, 950]],
  ]
  bodies.forEach((b) => fill(g.dark, px(b), place, 0.24))
  if (detail) sheet(g.red, along(px([[1150, 946], [1230, 949], [1300, 951], [1390, 948], [1466, 945]]), 13), along(px([[1150, 966], [1230, 972], [1300, 975], [1390, 966], [1466, 963]]), 13), place, 0.17)
  // the plumed serpent along the foot
  const U = px([[1068, 966], [1078, 949], [1095, 941], [1115, 942], [1140, 948], [1160, 959], [1175, 952], [1195, 950], [1215, 953], [1228, 967], [1245, 965], [1258, 955], [1275, 952], [1292, 958], [1302, 970], [1322, 969], [1330, 958], [1350, 954], [1365, 957], [1375, 964], [1400, 958], [1422, 948], [1438, 950], [1455, 959], [1475, 959], [1483, 943], [1500, 939], [1520, 938], [1535, 936], [1545, 950]])
  const L = px([[1072, 980], [1085, 990], [1110, 992], [1140, 994], [1165, 994], [1185, 987], [1205, 992], [1240, 993], [1260, 990], [1290, 994], [1325, 994], [1345, 987], [1360, 989], [1400, 988], [1415, 986], [1445, 985], [1490, 982], [1535, 979], [1546, 964]])
  const m = detail ? 26 : 9, u = along(U, m), l = along(L, m)
  sheet(g.seat, u, l, place, detail ? 0.33 : 0.36)
  const vest1: Pt[] = [[1083, 864], [1090, 870], [1098, 862], [1099, 878], [1089, 892], [1094, 898], [1084, 904], [1071, 900], [1072, 888], [1078, 872]]
  const vest2: Pt[] = [[1500, 873], [1507, 878], [1512, 870], [1520, 880], [1532, 899], [1522, 904], [1514, 892], [1503, 881]]
  fill(g.conc, px(vest1), place, 0.3); fill(g.conc, px(vest2), place, 0.3)
  const limb = (p: Pt[], w = 7, d = 0.22) => line(g.red, [px(p)], { width: w, depth: d, place })
  if (detail) {
    limb([[1080, 870], [1066, 880], [1055, 897]]); limb([[1097, 866], [1115, 867], [1132, 866]]); limb([[1077, 902], [1073, 914], [1058, 925], [1052, 941]], 9); limb([[1091, 899], [1097, 912], [1098, 931], [1107, 938]], 8)
    limb([[1502, 871], [1482, 863], [1465, 860]]); limb([[1514, 872], [1530, 881], [1541, 894]], 6); limb([[1516, 897], [1504, 905], [1507, 918], [1500, 929]], 8); limb([[1526, 902], [1537, 914], [1555, 924], [1550, 936]], 9)
    fill(g.red, px([[1084, 853], [1094, 851], [1098, 859], [1089, 863]]), place, 0.27); fill(g.red, px([[1494, 858], [1502, 854], [1508, 862], [1501, 869]]), place, 0.27); fill(g.dark, px([[1503, 853.5], [1513, 855], [1518, 865], [1509, 868]]), place, 0.33)
    // condor and eagle, the dove between the hands
    fill(g.conc, px([[1262, 857], [1268, 854], [1283, 861], [1281, 868], [1264, 865]]), place, 0.3); fill(g.seat, px([[1284, 860], [1294, 859], [1297, 881], [1284, 881]]), place, 0.22)
    line(g.conc, [px([[1277, 872], [1277, 881], [1282, 889], [1291, 891], [1299, 885], [1300, 874]])], { width: 5, depth: 0.31, place })
    fill(g.conc, px([[1311, 866], [1315, 852], [1330, 850], [1342, 852], [1343, 860], [1332, 859], [1339, 866], [1331, 870], [1338, 888], [1326, 886], [1318, 876]]), place, 0.3)
    fill(g.conc, px([[1296, 906], [1306, 901], [1315, 897], [1319, 903], [1309, 910], [1298, 910]]), place, 0.36)
    // breast feathers of both birds, as one band each
    for (const f of [[[1222, 902], [1238, 910], [1256, 919], [1280, 921], [1292, 917]], [[1392, 902], [1372, 910], [1350, 914], [1336, 916], [1322, 920]]] as Pt[][]) line(g.conc, [px(f)], { width: 4.5, depth: 0.36, place })
    // the serpent's drawing: outlines, the rings of its tail, the scrolls of its body, jaw and eye
    line(g.conc, [[...u, ...l.slice().reverse(), u[0]]], { width: 3.6, depth: 0.58, place })
    for (const x of [1114, 1131, 1147]) line(g.conc, [px([[x + 6, 970], [x, 977], [x + 3, 984], [x - 2, 990]])], { width: 2, depth: 0.46, place })
    line(g.conc, [px([[1074, 962], [1092, 960], [1115, 964], [1140, 969], [1160, 971], [1180, 975], [1205, 973], [1225, 982], [1250, 980], [1262, 970], [1280, 969], [1300, 981], [1325, 982], [1345, 973], [1362, 974], [1382, 980], [1400, 972], [1420, 966], [1440, 972], [1465, 973], [1500, 969], [1532, 966]])], { width: 2.2, depth: 0.52, place })
    for (const [x, y] of [[1202, 961], [1272, 961], [1348, 961], [1423, 958]] as Pt[]) fill(g.red, px([[x - 10, y], [x - 5, y - 5], [x + 5, y - 5], [x + 10, y], [x + 5, y + 5], [x - 5, y + 5]]), place, 0.42)
    fill(g.dark, px([[1494, 951], [1520, 954], [1512, 960], [1497, 958]]), place, 0.44); fill(g.dark, px([[1522, 946], [1529, 942], [1534, 947], [1528, 952]]), place, 0.44)
  }
}

const SIGN = { cu: -5.9, cv: 0.9, r0: 119.9, r1: 123.35, a0: 74.4 * D, a1: 91.1 * D, z0: 14.1, z1: 22.3 }
const signAt = (a: number, r: number, z: number): V3 => [SIGN.cu + Math.cos(a) * r, SIGN.cv + Math.sin(a) * r, z]
/** Metres from the sign's left end (as read from outside), height, distance off its face. */
const signPlace: Place = (s, z, w) => signAt(SIGN.a0 + s / SIGN.r1, SIGN.r1 + w, z)

/** Wide sans capitals of the sign as strokes, cap height 1: glyph and width. */
const GLYPH: Record<string, [number, () => Pen]> = {
  E: [0.95, () => new Pen().moveTo([0.95, 1]).lineTo([0, 1]).lineTo([0, 0]).lineTo([0.95, 0]).moveTo([0.02, 0.5]).lineTo([0.88, 0.5])],
  S: [1.05, () => new Pen().moveTo([1.02, 0.78]).quadTo([1, 1], [0.8, 1], 3).lineTo([0.24, 1]).quadTo([0.02, 1], [0.02, 0.76], 3).quadTo([0.02, 0.54], [0.26, 0.52], 3).lineTo([0.8, 0.48]).quadTo([1.05, 0.46], [1.05, 0.24], 3).quadTo([1.05, 0], [0.82, 0], 3).lineTo([0.24, 0]).quadTo([0.02, 0], [0, 0.24], 3)],
  T: [1.05, () => new Pen().moveTo([0, 1]).lineTo([1.05, 1]).moveTo([0.525, 0.98]).lineTo([0.525, -0.08])],
  A: [1.15, () => new Pen().moveTo([0, -0.07]).lineTo([0.55, 1.05]).moveTo([0.6, 1.05]).lineTo([1.15, -0.07]).moveTo([0.2, 0.3]).lineTo([0.95, 0.3])],
  D: [1.1, () => new Pen().moveTo([0, 0]).lineTo([0, 1]).lineTo([0.7, 1]).quadTo([1.1, 1], [1.1, 0.6], 3).lineTo([1.1, 0.4]).quadTo([1.1, 0], [0.7, 0], 3).lineTo([0, 0])],
  I: [0.02, () => new Pen().moveTo([0.01, -0.08]).lineTo([0.01, 1.08])],
  O: [1.15, () => new Pen().moveTo([0.3, 0]).quadTo([0, 0], [0, 0.32], 3).lineTo([0, 0.68]).quadTo([0, 1], [0.3, 1], 3).lineTo([0.85, 1]).quadTo([1.15, 1], [1.15, 0.68], 3).lineTo([1.15, 0.32]).quadTo([1.15, 0], [0.85, 0], 3).lineTo([0.3, 0])],
  L: [0.9, () => new Pen().moveTo([0, 1.08]).lineTo([0, 0]).lineTo([0.9, 0])],
  M: [1.3, () => new Pen().moveTo([0, -0.08]).lineTo([0, 1.08]).moveTo([0.05, 1.04]).lineTo([0.63, 0]).moveTo([0.67, 0]).lineTo([1.25, 1.04]).moveTo([1.3, 1.08]).lineTo([1.3, -0.08])],
  P: [1.05, () => new Pen().moveTo([0, -0.08]).lineTo([0, 1]).lineTo([0.76, 1]).quadTo([1.05, 1], [1.05, 0.68], 3).quadTo([1.05, 0.38], [0.76, 0.38], 3).lineTo([0.02, 0.38])],
  C: [1.1, () => new Pen().moveTo([1.1, 0.72]).quadTo([1.1, 1], [0.82, 1], 3).lineTo([0.3, 1]).quadTo([0, 1], [0, 0.68], 3).lineTo([0, 0.32]).quadTo([0, 0], [0.3, 0], 3).lineTo([0.82, 0]).quadTo([1.1, 0], [1.1, 0.28], 3)],
  U: [1.1, () => new Pen().moveTo([0, 1.08]).lineTo([0, 0.32]).quadTo([0, 0], [0.3, 0], 3).lineTo([0.8, 0]).quadTo([1.1, 0], [1.1, 0.32], 3).lineTo([1.1, 1.08])],
  N: [1.1, () => new Pen().moveTo([0, -0.08]).lineTo([0, 1.08]).moveTo([0.05, 1.04]).lineTo([1.05, -0.04]).moveTo([1.1, -0.08]).lineTo([1.1, 1.08])],
  V: [1.15, () => new Pen().moveTo([0, 1.07]).lineTo([0.55, -0.05]).moveTo([0.6, -0.05]).lineTo([1.15, 1.07])],
  R: [1.08, () => new Pen().moveTo([0, -0.08]).lineTo([0, 1]).lineTo([0.78, 1]).quadTo([1.05, 1], [1.05, 0.7], 3).quadTo([1.05, 0.42], [0.78, 0.42], 3).lineTo([0.02, 0.42]).moveTo([0.72, 0.42]).lineTo([1.08, -0.08])],
}
function word(part: Part, text: string, s0: number, s1: number, z: number, cap: number) {
  const W = 0.16, sum = [...text].reduce((s, c) => s + GLYPH[c][0] + W, 0), gap = ((s1 - s0) / cap - sum) / (text.length - 1)
  let x = W / 2
  for (const c of text) {
    const [w, make] = GLYPH[c]
    strokes(part, make().paths, { width: W, depth: 0.16, place: (u, v, d) => signPlace(s0 + (x + u) * cap, z + v * cap, d < 0.001 ? -0.12 : d) })
    x += w + W + gap
  }
}

/** The university's coat of arms on the sign, its large lines, traced from photo 09 of 2026 in its own pixels; the mottoes are left out. */
function crest(g: Parts) {
  const S = 5.1 / 152, place: Place = (x, up, w) => signPlace(21.6 + (x - 1668) * S, 16.4 + (800 + up - 0.15 * (x - 1680)) / 34.7, w < 0.001 ? -0.04 : w)
  const px = (p: Pt[]) => p.map(([x, y]) => [x, -y] as Pt), line = (p: Pt[], w = 2.6, d = 0.12) => strokes(g.dark, [px(p)], { width: w, depth: d, place }), fill = (p: Pt[], d = 0.1) => raise(g.red, px(p), place, d, -0.04)
  line([[1680, 647], [1700, 638], [1730, 631], [1760, 627], [1790, 627], [1816, 633], [1813, 646], [1790, 641], [1760, 641], [1730, 645], [1705, 652], [1686, 660], [1680, 647]])
  line([[1715, 677], [1781, 672], [1780, 715], [1772, 735], [1758, 753], [1744, 764], [1728, 753], [1716, 735], [1714, 715], [1715, 677]])
  line([[1723, 685], [1772, 681], [1771, 715], [1764, 731], [1744, 753], [1729, 735], [1722, 718], [1723, 685]], 2, 0.15)
  fill([[1723, 687], [1734, 687], [1741, 696], [1748, 701], [1758, 702], [1769, 711], [1760, 727], [1750, 734], [1747, 750], [1741, 749], [1742, 728], [1746, 721], [1740, 712], [1742, 702], [1730, 695]])
  // the eagle left, the condor right: heads, wing blocks, long feathers
  fill([[1718, 657], [1724, 652], [1734, 649], [1739, 660], [1739, 674], [1727, 675], [1731, 662], [1721, 661]])
  line([[1757, 671], [1764, 660], [1759, 650], [1772, 646], [1781, 650], [1773, 656], [1776, 670]], 3)
  for (let i = 0; i < 6; i++) {
    const x = 1680 + i * 5.6, X = 1788 + i * 5.6
    line([[x + 3, 676], [x - 5 + i, 704 - i * 1.6]], 2, 0.12); line([[X, 672 - i * 2.4], [X - 2, 692 - i]], 2, 0.12)
    if (i && i < 5) { fill([[x - 1, 705], [x + 2, 705], [x + 1, 738 - i * 5], [x - 3, 738 - i * 5]]); fill([[X - 3, 697], [X, 697], [X - 5, 712 + i * 5], [X - 8, 712 + i * 5]]) }
  }
  line([[1675, 704], [1679, 684], [1688, 676], [1713, 681]], 2.4, 0.17); line([[1784, 672], [1800, 664], [1819, 657], [1817, 690]], 2.4, 0.17)
  fill([[1674, 707], [1681, 706], [1679, 735], [1681, 760], [1673, 745], [1671, 727]]); fill([[1809, 693], [1816, 691], [1815, 712], [1806, 738], [1802, 737], [1809, 712]])
  line([[1684, 672], [1692, 666], [1702, 663], [1703, 672], [1714, 678]], 3.4); line([[1786, 668], [1796, 656], [1808, 651], [1820, 654]], 3)
  fill([[1705, 740], [1718, 742], [1720, 758], [1701, 757]]); fill([[1773, 736], [1784, 737], [1785, 749], [1764, 751], [1768, 744]])
  // volcanoes and the prickly pear
  line([[1691, 770], [1696, 761], [1700, 767], [1705, 760], [1720, 773], [1730, 764], [1737, 768], [1743, 776], [1751, 767], [1757, 778]], 2.4)
  for (const [x, y, a, b] of [[1682, 772, 8, 6], [1691, 790, 9, 7], [1713, 787, 9, 6], [1765, 768, 7, 8], [1783, 757, 8, 8], [1799, 751, 9, 6], [1768, 779, 10, 5], [1790, 775, 9, 6], [1745, 785, 8, 4]]) strokes(g.dark, [Array.from({ length: 8 }, (_, i) => [x + a * Math.cos((i / 7) * 2 * Math.PI), -y + b * Math.sin((i / 7) * 2 * Math.PI)] as Pt)], { width: 2.4, depth: 0.12, place })
  fill([[1722, 782], [1735, 782], [1736, 788], [1722, 787]], 0.14)
}

function build(detail: boolean): Parts {
  const g: Parts = { conc: new Part(), seat: new Part(), lava: new Part(), red: new Part(), win: new Part(), dark: new Part(), lamp: new Part() }
  const at = (r: number, z: number): Pt2 => ({ r, z })

  // ---- angles: aisles as narrow columns, block middles, tunnels, gaps in the coping
  const side = AISLES.flatMap((t) => { const w = 0.65 / edge(0)(t); return [t - w, t + w] })
  const mids = AISLES.map((t, i) => t + norm(AISLES[(i + 1) % ACROSS] - t) / 2)
  type Vom = { t: number; w: number; i0: number; i1: number }
  const E0: number[] = detail
    ? [0.35, ...[1, 2, 3, 4, 5].map((i) => 0.35 + (i * 9.85) / 5), 11.6, ...[1, 2, 3, 4, 5, 6].map((i) => 11.6 + (i * 12.2) / 6), 25.2, ...Array.from({ length: 13 }, (_, i) => 25.2 + (i + 1) * 2.15)]
    : [0.35, 5.2, 10.2, 11.6, 17.7, 23.8, 25.2, 31.5, 38, 44.5, 51]
  const voms: Vom[] = detail ? [
    ...[203, 217, 156, 139.5].map((d) => ({ d, i0: 3, i1: 5 })), ...[-56, -33.5, -11, 11, 33.5, 56].map((d) => ({ d, i0: 3, i1: 5 })),
    ...[216, 180, 158, 142].map((d) => ({ d, i0: 9, i1: 11 })),
  ].map(({ d, i0, i1 }) => { const t = near(d); return { t, w: 2.35 / edge((E0[i0] + E0[i1]) / 2)(t), i0, i1 } }) : []
  const TU = detail ? rays([...voms.flatMap((v) => [v.t - v.w, v.t + v.w]), ...side], [], 1.2) : AISLES.slice().sort((a, b) => a - b)
  const inCol = (tm: number, t: number, w: number) => Math.abs(Math.sin((tm - t) / 2)) * 2 < w
  const isAisle = (tm: number) => detail && AISLES.some((t) => inCol(tm, t, 0.5 / edge(0)(t)))

  // ---- upper tier: front, seats, rim
  const F = (d: number) => (z: number) => (t: number) => at(edge(d)(t), z)
  band(g.conc, TU, F(0)(6.9), F(0)(7.9), 0, -1)
  band(g.conc, TU, F(0)(7.9), F(0.35)(7.9), 1, 0)
  band(g.conc, TU, F(0.35)(7.9), F(0.35)(7.3), 0, 1)
  band(g.seat, TU, F(0)(6.9), F(3.8)(6.9), -1, 0)
  band(g.dark, TU, F(3.8)(6.9), F(3.8)(3.6), 0, -1)
  const rin: R = (t) => RIM(t) - 0.5
  const R0 = E0.map((d) => { const e = edge(d); return (t: number) => (e(t) > rin(t) - (detail ? 0.15 : 1) ? rin(t) : e(t)) })
  const zt = E0.map((d, i) => zs(i + 1 < E0.length ? d + (E0[i + 1] - d) * 0.3 : d))
  const n = TU.length
  const zz = (i: number, t: number) => Math.min(zt[i], zRim(t) - 0.35) // no row above the rim
  for (let k = 0; k < n; k++) {
    const t0 = TU[k], t1 = TU[(k + 1) % n], tm = norm(t0 + norm(t1 - t0) / 2), a = isAisle(tm)
    const inward: V3 = [-Math.cos(tm), -Math.sin(tm), 0], i0: V3 = [-Math.cos(t0), -Math.sin(t0), 0], i1: V3 = [-Math.cos(t1), -Math.sin(t1), 0], soft = [i0, i1, i1, i0]
    const holes = voms.filter((v) => inCol(tm, v.t, v.w * 0.99))
    const hole = (i: number) => holes.some((h) => i >= h.i0 && i < h.i1)
    for (let i = 0; i + 1 < E0.length; i++) {
      const a0 = R0[i](t0), a1 = R0[i](t1), b0 = R0[i + 1](t0), b1 = R0[i + 1](t1)
      if (b0 - a0 < 0.02 && b1 - a1 < 0.02) break
      const dark = a || !detail, last = b0 > rin(t0) - 0.02 && b1 > rin(t1) - 0.02, flat = last || hole(i + 1) || i + 2 >= E0.length || dark || Math.abs(E0[i] - 10.2) < 0.01
      // a bench, then the darker foot space up to the front of the next one
      const s0 = flat || b0 > rin(t0) - 0.02 ? 0 : Math.min(0.85, (b0 - a0) * 0.46), s1 = flat || b1 > rin(t1) - 0.02 ? 0 : Math.min(0.85, (b1 - a1) * 0.46)
      if (!hole(i)) quad(a ? g.seat : g.conc, [P(t0, a0, zz(i, t0)), P(t1, a1, zz(i, t1)), P(t1, b1 - s1, zz(i, t1)), P(t0, b0 - s0, zz(i, t0))], [0, 0, 1])
      if (last) break
      if (!hole(i) && s0 + s1 > 0.05) quad(g.seat, [P(t0, b0 - s0, zz(i, t0)), P(t1, b1 - s1, zz(i, t1)), P(t1, b1, zz(i, t1)), P(t0, b0, zz(i, t0))], [0, 0, 1])
      if (!hole(i) && !hole(i + 1) && i + 2 < E0.length) quad(dark ? g.seat : g.conc, [P(t0, b0, zz(i, t0)), P(t1, b1, zz(i, t1)), P(t1, b1, zz(i + 1, t1)), P(t0, b0, zz(i + 1, t0))], inward, soft)
    }
  }
  for (const v of voms) {
    // a stair mouth sunk into the seats: floor, parapets on three sides, the dark door in the upper one
    const ro = (t: number) => R0[v.i0](t) - 0.8, ri = (t: number) => R0[v.i1](t), zf = zt[v.i0 - 1], ta = v.t - v.w, tb = v.t + v.w, top = zt[v.i1] + 1.15, low = zt[v.i0] + 0.95
    const w = 0.28 / ri(v.t), tc = ta + w, td = tb - w
    quad(g.seat, [P(ta, ro(ta) + 0.08, zf + 0.07), P(tb, ro(tb) + 0.08, zf + 0.07), P(tb, ri(tb), zf + 0.07), P(ta, ri(ta), zf + 0.07)], [0, 0, 1])
    quad(g.seat, [P(ta, ro(ta) + 0.08, zf - 0.05), P(tb, ro(tb) + 0.08, zf - 0.05), P(tb, ro(tb) + 0.08, zf + 0.07), P(ta, ro(ta) + 0.08, zf + 0.07)], [-Math.cos(v.t), -Math.sin(v.t), 0])
    for (const [a, b] of [[ta, tc], [td, tb]]) hexa(g.conc, [P(a, ro(a), zf - 0.6), P(b, ro(b), zf - 0.6), P(b, ri(b) + 0.3, zf - 0.6), P(a, ri(a) + 0.3, zf - 0.6)], [P(a, ro(a), low), P(b, ro(b), low), P(b, ri(b) + 0.3, top), P(a, ri(a) + 0.3, top)])
    hexa(g.conc, [P(tc, ri(tc), zf - 0.6), P(td, ri(td), zf - 0.6), P(td, ri(td) + 0.3, zf - 0.6), P(tc, ri(tc) + 0.3, zf - 0.6)], [P(tc, ri(tc), top), P(td, ri(td), top), P(td, ri(td) + 0.3, top), P(tc, ri(tc) + 0.3, top)])
    const dw = v.w * 0.62, wall = (t: number) => ri(tc) + ((ri(td) - ri(tc)) * (t - tc)) / (td - tc), r1 = ri(v.t), door = (d: number) => ([[-dw, -0.2], [dw, -0.2], [dw, 1.55], [dw * 0.55, 2.05], [-dw * 0.55, 2.05], [-dw, 1.55]] as Pt[]).map(([a, z]) => P(v.t + a, wall(v.t + a) + d, zf + z))
    const q = door(-0.1), hint: V3 = [-Math.cos(v.t), -Math.sin(v.t), 0], bk = door(0.02)
    quad(g.dark, [q[0], q[1], q[2], q[5]], hint); quad(g.dark, [q[5], q[2], q[3], q[4]], hint)
    for (const [i, j] of [[1, 2], [2, 3], [3, 4], [4, 5], [5, 0]]) quad(g.dark, [q[i], q[j], bk[j], bk[i]], [(q[i][0] + q[j][0]) / 2 - Math.cos(v.t) * r1, (q[i][1] + q[j][1]) / 2 - Math.sin(v.t) * r1, (q[i][2] + q[j][2]) / 2 - zf - 1])
  }
  // the rim: a concrete wall whose top follows the depth of the stand
  band(g.conc, TU, (t) => at(rin(t), zRim(t)), (t) => at(rin(t), zRim(t) - (detail ? 2.2 : 4.2)), 0, -1)
  band(g.conc, TU, (t) => at(rin(t), zRim(t)), (t) => at(RIM(t), zRim(t)), 1, 0)
  band(g.conc, TU, (t) => at(RIM(t), zRim(t)), (t) => at(RIM(t), tal(t).z0 - 0.3), 0, 1)

  // ---- lower tier, cut by the field wall, with the tunnels' slots
  const SL = detail ? SLOTS : SLOTS.slice(0, 1)
  const TL = detail
    ? rays([...SL.flatMap((s) => [s.t0, s.t1]), ...side.filter((t) => !SL.some((s) => t > s.t0 - 0.004 && t < s.t1 + 0.004))], WALL.map(ang), 3)
    : rays(SL.flatMap((s) => [s.t0, s.t1]), AISLES, 3)
  const inSlot = (tm: number) => SL.find((s) => tm > s.t0 && tm < s.t1)
  const E1 = detail ? [-4.1, 0.8, 2.8, 4.8, 6.8, 8.2, 10.2, 12.2, 14.2, 16.2, 18.2, 20.2] : [-4.1, 3, 10, 17, 24]
  const zw: R = (t) => { let lo = 0, hi = 30; for (let i = 0; i < 24; i++) { const m = (lo + hi) / 2; if (ring(-0.3, 1.1, 76.8 - m, 108.5 - m, 2.27)(t) > wallAt(t)) lo = m; else hi = m } return Math.max(0.5, zl(lo)) + 0.6 }
  const zwm = new Map(TL.map((t) => [t, zw(t)])), ZW: R = (t) => zwm.get(t) ?? zw(t)
  const free = (tm: number) => !inSlot(tm)
  band(g.conc, TL, (t) => at(wallAt(t), 0), (t) => at(wallAt(t), ZW(t)), 0, -1, free, false)
  band(g.conc, TL, (t) => at(wallAt(t), ZW(t)), (t) => at(wallAt(t) + 0.3, ZW(t)), 1, 0, free)
  band(g.conc, TL, (t) => at(wallAt(t) + 0.3, ZW(t)), (t) => at(wallAt(t) + 0.3, Math.max(0, ZW(t) - 2.4)), 0, 1, free, false)
  const R1 = E1.map((d) => { const e = edge(-d); return (t: number) => (e(t) < wallAt(t) + 0.45 ? wallAt(t) + 0.3 : e(t)) })
  const z1 = E1.map((d, i) => (i === 0 ? 3.6 : Math.max(0.25, zl(i + 1 < E1.length ? (d + E1[i + 1]) / 2 : d))))
  const m = TL.length
  /** Foot space behind the bench of row i, from its back edge b to its front a. */
  const foot = (i: number, b: number, a: number) => (i === 0 ? 0 : Math.min(0.85, Math.max(0, b - a) * 0.46))
  for (let k = 0; k < m; k++) {
    const t0 = TL[k], t1 = TL[(k + 1) % m], tm = norm(t0 + norm(t1 - t0) / 2), a = isAisle(tm), s = inSlot(tm)
    for (let i = 0; i + 1 < E1.length; i++) {
      let b0 = R1[i](t0), b1 = R1[i](t1), a0 = R1[i + 1](t0), a1 = R1[i + 1](t1)
      if (s) { if (b0 < s.r + 0.2) break; a0 = Math.max(a0, s.r); a1 = Math.max(a1, s.r) }
      if (b0 - a0 < 0.02 && b1 - a1 < 0.02) break
      const dark = a || !detail, f0 = dark ? 0 : foot(i, b0, a0), f1 = dark ? 0 : foot(i, b1, a1)
      quad(a ? g.seat : g.conc, [P(t0, a0, z1[i]), P(t1, a1, z1[i]), P(t1, b1 - f1, z1[i]), P(t0, b0 - f0, z1[i])], [0, 0, 1])
      if (f0 + f1 > 0.05) quad(g.seat, [P(t0, b0 - f0, z1[i]), P(t1, b1 - f1, z1[i]), P(t1, b1, z1[i]), P(t0, b0, z1[i])], [0, 0, 1])
      const end = s ? s.r : 0
      if (a0 < Math.max(end, wallAt(t0) + 0.3) + 0.02 && a1 < Math.max(end, wallAt(t1) + 0.3) + 0.02) break
      if (i + 2 < E1.length) quad(dark ? g.seat : g.conc, [P(t0, a0, z1[i + 1]), P(t1, a1, z1[i + 1]), P(t1, a1, z1[i]), P(t0, a0, z1[i])], [-Math.cos(tm), -Math.sin(tm), 0], [t0, t1, t1, t0].map((t): V3 => [-Math.cos(t), -Math.sin(t), 0]))
    }
  }
  for (const s of SL) {
    const zAt = (t: number, r: number) => { let i = 0; while (i + 1 < E1.length && R1[i + 1](t) > r) i++; return z1[i] }
    const deep1 = s.r > 100 && s.t0 > 4 ? Math.min(edge(3)(s.t0), edge(3)(s.t1)) : s.r
    const zb = deep1 === s.r ? zAt((s.t0 + s.t1) / 2, s.r + 0.1) : 6.95, de = deep1 === s.r ? deep1 : deep1 + 1.4
    for (const [t, sg] of [[s.t0, 1], [s.t1, -1]] as [number, number][]) {
      const r0 = wallAt(t), w = (sg * 0.35) / r0, z0 = ZW(t), ze = deep1 === s.r ? zAt(t, deep1 - 0.3) + 0.9 : 7.1
      hexa(g.conc, [P(t, r0, 0), P(t + w, r0, 0), P(t + w, de, 0), P(t, de, 0)], [P(t, r0, z0), P(t + w, r0, z0), P(t + w, de, ze), P(t, de, ze)])
    }
    quad(g.dark, [P(s.t0, deep1, 0), P(s.t1, deep1, 0), P(s.t1, deep1, zb), P(s.t0, deep1, zb)], [-Math.cos(s.t0), -Math.sin(s.t0), 0])
    if (deep1 === s.r) hexa(g.conc, [P(s.t0, deep1 - 0.4, zb - 0.5), P(s.t1, deep1 - 0.4, zb - 0.5), P(s.t1, deep1 + 0.1, zb - 0.5), P(s.t0, deep1 + 0.1, zb - 0.5)], [P(s.t0, deep1 - 0.4, zb + 0.7), P(s.t1, deep1 - 0.4, zb + 0.7), P(s.t1, deep1 + 0.1, zb + 0.7), P(s.t0, deep1 + 0.1, zb + 0.7)], true)
  }
  // posts between the boxes under the upper tier
  if (detail) for (const t of AISLES) if (!SL.some((s) => s.r > 100 && inCol(t, (s.t0 + s.t1) / 2, 0.09))) { const c = P(t, edge(2.6)(t), 5.25); box(g.conc, c, [1.1, 0.12, 1.75], t, false) }

  // ---- talud, terrace, terrace wall
  const gates: { t0: number; t1: number }[] = [{ t0: Math.atan2(-12.2, 129.8), t1: Math.atan2(15.3, 129.2) }]
  const ramps = RAMPS.map((r) => {
    const a = r.a.map(toLocal), b = r.b.map(toLocal)
    a[0] = onEdge(a[0], a[1]); b[0] = onEdge(b[0], b[1])
    let t0 = norm(ang(a[0])), t1 = norm(ang(b[0]))
    if (t0 > t1) [t0, t1] = [t1, t0]
    gates.push({ t0, t1 })
    return { a, b, z: r.z }
  })
  // the terrace is wider by a platform beside the south-west ramp
  const deck = ([[-97.4, -101.3], [-102.7, -108.9], [-87.7, -117.5], [-83.5, -110.4]] as Pt[]).map(toLocal)
  deck[0] = onEdge(deck[0], deck[1]); deck[3] = onEdge(deck[3], deck[2])
  gates.push({ t0: norm(ang(deck[0])), t1: norm(ang(deck[3])) })
  const GA = gates.map((q) => ({ t0: norm(q.t0), t1: norm(q.t1) }))
  // two openings that all but touch are one: no sliver of coping between them
  for (let i = GA.length - 1; i >= 0; i--) { const j = GA.findIndex((q, k) => k !== i && Math.abs(norm(GA[i].t0 - q.t1 + 1) - 1) < 0.004); if (j >= 0) { GA[j].t1 = GA[i].t1; GA.splice(i, 1) } }
  const gap = (tm: number) => GA.some((q) => (q.t0 < q.t1 ? tm > q.t0 && tm < q.t1 : tm > q.t0 || tm < q.t1))
  const TT = detail ? TU : rays([], [...AISLES], 0.1)
  // under the relief each face is cut into strips, so that the relief lies evenly on it
  const carved = (tm: number) => detail && Math.abs(tm > Math.PI ? tm - 2 * Math.PI : tm) < 13 * D
  band(g.lava, TT, (t) => at(tal(t).r0, tal(t).z0), (t) => at(tal(t).r1, tal(t).z1), 1, 1, (tm) => !carved(tm))
  TT.forEach((t0, k) => {
    const t1 = TT[(k + 1) % TT.length], w = norm(t1 - t0), tm = norm(t0 + w / 2)
    if (!carved(tm)) return
    const c = (t: number) => { const q = tal(t); return [P(t, q.r0, q.z0), P(t, q.r1, q.z1)] }, [A, B] = c(t0), [C, E] = c(t1), m = Math.max(1, Math.round(w / (1.3 * D))), mix = (p: V3, q: V3, f: number): V3 => [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f, p[2] + (q[2] - p[2]) * f]
    for (let i = 0; i < m; i++) quad(g.lava, [mix(A, C, i / m), mix(A, C, (i + 1) / m), mix(B, E, (i + 1) / m), mix(B, E, i / m)], [Math.cos(tm), Math.sin(tm), 1])
  })
  const TO = rays(GA.flatMap((q) => [q.t0, q.t1]), detail ? [...mids, ...AISLES] : AISLES, detail ? 2 : 5)
  band(g.red, TO, (t) => at(tal(t).r0, TZ(t)), (t) => at(TERR(t) - 0.65, TZ(t)), 1, 0)
  band(g.red, TO, (t) => at(TERR(t) - 0.65, TZ(t)), (t) => at(TERR(t), TZ(t)), 1, 0, gap)
  const closed = (tm: number) => !gap(tm), ci: R = (t) => TERR(t) - 0.65
  band(g.conc, TO, (t) => at(ci(t), TZ(t)), (t) => at(ci(t), TZ(t) + 0.45), 0, -1, closed)
  band(g.conc, TO, (t) => at(ci(t), TZ(t) + 0.45), (t) => at(TERR(t), TZ(t) + 0.45), 1, 0, closed)
  band(g.conc, TO, (t) => at(TERR(t), TZ(t) + 0.45), (t) => at(TERR(t), TZ(t) - 0.15), 0, 1, closed)
  band(g.lava, TO, (t) => at(TERR(t), TZ(t) - (gap(t) ? 0 : 0.15)), (t) => at(TERR(t) + (TZ(t) - PLAZA(t)) * 0.28, 0), 0, 1)
  for (const q of GA) for (const [t, s] of [[q.t0, 1], [q.t1, -1]]) quad(g.conc, [P(t, ci(t), TZ(t)), P(t, TERR(t), TZ(t) - 0.15), P(t, TERR(t), TZ(t) + 0.45), P(t, ci(t), TZ(t) + 0.45)], [-Math.sin(t) * s, Math.cos(t) * s, 0])

  // ---- ramps and the platform
  const curb = (p0: Pt, q0: Pt, inw: Pt, zp: number, zq: number, base: number, off = 0, h = 0.55) => {
    const l = Math.hypot(q0[0] - p0[0], q0[1] - p0[1]), nx = -(q0[1] - p0[1]) / l, ny = (q0[0] - p0[0]) / l, s = nx * (inw[0] - p0[0]) + ny * (inw[1] - p0[1]) > 0 ? 0.5 : -0.5
    const p: Pt = [p0[0] + nx * s * off, p0[1] + ny * s * off], q: Pt = [q0[0] + nx * s * off, q0[1] + ny * s * off]
    const f = (z0: number, z1: number, e = 0): V3[] => { const a = nx * Math.sign(s) * e, b = ny * Math.sign(s) * e; return [[p[0] - a, p[1] - b, z0], [q[0] - a, q[1] - b, z1], [q[0] + nx * s, q[1] + ny * s, z1], [p[0] + nx * s, p[1] + ny * s, z0]] }
    if (!detail) { hexa(g.lava, f(base, base), f(zp + h, zq + h)); return }
    hexa(g.lava, f(base, base, 0.06), f(zp - 0.12, zq - 0.12, 0.06)); hexa(g.conc, f(zp - 0.12, zq - 0.12), f(zp + h, zq + h))
  }
  /** A strip under the terrace's edge that closes the joint from p to q. */
  const tongue = (p: V3, q: V3, away: Pt) => {
    const u: Pt = [p[0] - away[0], p[1] - away[1]], l = Math.hypot(...u), k = (a: V3): V3 => [a[0] + (u[0] / l) * 0.4, a[1] + (u[1] / l) * 0.4, a[2] - 0.1]
    quad(g.red, [p, q, k(q), k(p)], [0, 0, 1])
  }
  for (const r of ramps) {
    const z = r.z.map((v, i) => (i ? v : TZ(ang(r.a[0])))), base = 0
    for (let i = 0; i + 1 < r.a.length; i++) {
      const inn = (p: Pt, q: Pt): Pt => { const f = 0.36 / Math.hypot(q[0] - p[0], q[1] - p[1]); return [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f] } // the floor ends inside the curbs
      // the last end stands a little back from the curbs' ends, floor and wall alike
      const last = i + 2 === r.a.length, e = (p: Pt, q: Pt): Pt => (last ? [q[0] + (p[0] - q[0]) * 0.004, q[1] + (p[1] - q[1]) * 0.004] : q), A = e(r.a[i], r.a[i + 1]), B = e(r.b[i], r.b[i + 1])
      const Q: V3[] = [[...inn(r.a[i], r.b[i]), z[i]], [...inn(A, B), z[i + 1]], [...inn(B, A), z[i + 1]], [...inn(r.b[i], r.a[i]), z[i]]]
      quad(g.red, Q, [0, 0, 1])
      if (i === 0) tongue(Q[0], Q[3], r.a[1])
      curb(r.a[i], r.a[i + 1], r.b[i], z[i], z[i + 1], base, i * 0.25); curb(r.b[i], r.b[i + 1], r.a[i], z[i], z[i + 1], base)
      if (last) quad(g.lava, [[...inn(A, B), 0], [...inn(B, A), 0], Q[2], Q[1]], [r.a[i + 1][0] - r.a[i][0], r.a[i + 1][1] - r.a[i][1], 0])
    }
  }
  {
    const z = TZ(ang(deck[0])) - 0.02, base = 0
    quad(g.red, deck.map((p) => [...p, z] as V3), [0, 0, 1])
    tongue([...deck[0], z], [...deck[3], z], deck[1])
    curb(deck[1], deck[2], deck[0], z, z, base); curb(deck[2], deck[3], deck[1], z, z, base)
    curb(deck[0], deck[1], deck[2], z, z, base)
  }

  // ---- beds of lava stone in white kerbs
  for (const bed of BEDS) {
    const L = bed.map(toLocal), rr = L.map((p) => Math.hypot(...p) - TERR(ang(p))), r0 = Math.min(...rr), r1 = Math.max(...rr)
    const pz = PLAZA(ang(L.reduce((s, p) => [s[0] + p[0], s[1] + p[1]] as Pt, [0, 0] as Pt)))
    prism(g.conc, g.lava, L, 0, rr.map((r) => pz + 0.55 + (1.3 * (r1 - r)) / Math.max(2, r1 - r0)))
  }

  // ---- kiosks
  const kiosk = (k: Kiosk, upper: boolean) => {
    const p = k.map(toLocal).sort((a, b) => (Math.hypot(...a) - TERR(ang(a))) - (Math.hypot(...b) - TERR(ang(b))))
    let [i0, i1, o0, o1] = p
    if (norm(ang(i1) - ang(i0)) > Math.PI) [i0, i1] = [i1, i0]
    if (norm(ang(o1) - ang(o0)) > Math.PI) [o0, o1] = [o1, o0]
    const c: Pt = [(o0[0] + o1[0]) / 2, (o0[1] + o1[1]) / 2], t = ang(c), big = Math.hypot(o1[0] - o0[0], o1[1] - o0[1]) > 12
    const fl = upper ? TZ(t) : PLAZA(t), back = upper ? fl + 3.75 : big ? 15.3 : Math.min(fl + 4.5, TZ(t) - 0.25), front = back - (big ? 1.2 : upper ? 0.55 : 0.8)
    const o = (a: Pt, b: Pt, f: number, s = 0): Pt => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [a[0] + (b[0] - a[0]) * f + ((b[0] - a[0]) / l) * s, a[1] + (b[1] - a[1]) * f + ((b[1] - a[1]) / l) * s] }
    const f0 = o(i0, o0, 1, 0), f1 = o(i1, o1, 1, 0), eave = detail ? 0.45 : 0, lap = detail ? 0.15 : 0, rf0 = o(i0, o0, 1, eave), rf1 = o(i1, o1, 1, eave), H = 0.38
    const V = (q: Pt, z: number): V3 => [q[0], q[1], z]
    // roof
    const w0 = o(rf1, rf0, 1, lap), w1 = o(rf0, rf1, 1, lap), j0 = o(o0, i0, 1, detail ? 0.12 : 0), j1 = o(o1, i1, 1, detail ? 0.12 : 0), b0 = o(j1, j0, 1, lap), b1 = o(j0, j1, 1, lap)
    hexa(g.red, [V(b0, back - H), V(b1, back - H), V(w1, front - H), V(w0, front - H)], [V(b0, back), V(b1, back), V(w1, front), V(w0, front)], detail)
    if (!detail) {
      const zb = upper ? fl - 0.6 : 0
      // walls straight up to the roof's edge, the open front as its dark face
      const zr = back - H, zf = front - H, c0: V3 = [(i0[0] + f1[0]) / 2, (i0[1] + f1[1]) / 2, 0]
      for (const [part, a, b, za, z9] of [[g.lava, i0, i1, zr, zr], [g.lava, i1, f1, zr, zf], [g.dark, f1, f0, zf, zf], [g.lava, f0, i0, zf, zr]] as [Part, Pt, Pt, number, number][])
        quad(part, [V(a, zb), V(b, zb), V(b, z9), V(a, za)], [(a[0] + b[0]) / 2 - c0[0], (a[1] + b[1]) / 2 - c0[1], 0])
      return
    }
    const th = 0.95, zb = upper ? fl - 0.6 : 0, tz = (f: number) => back + (front - back) * f - H + 0.07
    for (const [a, b, c2, d2] of [[i0, i1, f0, f1], [i1, i0, f1, f0]]) { const a2 = o(a, b, 0, th), f2 = o(c2, d2, 0, th); hexa(g.lava, [V(a, zb), V(a2, zb), V(f2, zb), V(c2, zb)], [V(a, tz(0)), V(a2, tz(0)), V(f2, tz(1)), V(c2, tz(1))]) }
    const g0 = o(f0, f1, 0, th), g1 = o(f1, f0, 0, th), h0 = o(i0, i1, 0, th), h1 = o(i1, i0, 0, th), lz = front - H - 0.45, back2 = (a: Pt, b: Pt, d: number) => o(a, b, 0, d)
    hexa(g.conc, [V(back2(g0, h0, 0.05), lz), V(back2(g1, h1, 0.05), lz), V(back2(g1, h1, 0.4), lz), V(back2(g0, h0, 0.4), lz)], [V(back2(g0, h0, 0.05), tz(0.98)), V(back2(g1, h1, 0.05), tz(0.98)), V(back2(g1, h1, 0.4), tz(0.92)), V(back2(g0, h0, 0.4), tz(0.92))], true)
    const e0 = o(g0, h0, upper ? 0.3 : 0.55), e1 = o(g1, h1, upper ? 0.3 : 0.55)
    quad(g.dark, [V(e0, zb), V(e1, zb), V(e1, tz(0.45)), V(e0, tz(0.45))], [Math.cos(t), Math.sin(t), 0])
    quad(g.lava, [V(i0, zb), V(i1, zb), V(i1, tz(0)), V(i0, tz(0))], [-Math.cos(t), -Math.sin(t), 0]) // some stand clear of the terrace wall
    // gate bars, or the three posts of the wide west gate
    const N = big ? 3 : upper ? 0 : 2, b9 = upper ? fl - 0.3 : 0
    for (let i = 1; i <= N; i++) { const q0 = o(g0, g1, i / (N + 1)), q = o(q0, o(h0, h1, i / (N + 1)), 0, 0.22), s = big ? 0.2 : 0.07; box(big ? g.conc : g.dark, [q[0], q[1], (b9 + lz + 0.1) / 2], [s, s, (lz + 0.1 - b9) / 2], t, false) }
  }
  LOWER.forEach((k) => kiosk(k, false)); UPPER.forEach((k) => kiosk(k, true))

  // ---- the east gate under the relief: a hall with six columns, its roof level with the terrace
  {
    const v0 = -12.5, v1 = 15.6, z = TZ(0), b3 = (p: Part, u0: number, u1: number, a: number, b: number, z0: number, z1: number, bottom = true) => hexa(p, [[u0, a, z0], [u1, a, z0], [u1, b, z0], [u0, b, z0]], [[u0, a, z1], [u1, a, z1], [u1, b, z1], [u0, b, z1]], bottom)
    quad(g.red, [[TERR(ang([129, v0])) * 0.998 - 0.9, v0 + 0.9, z + 0.02], [140.6, v0 + 0.9, z + 0.02], [140.6, v1 - 0.9, z + 0.02], [TERR(ang([129, v1])) * 0.998 - 1.2, v1 - 0.9, z + 0.02]], [0, 0, 1])
    b3(g.conc, 140.6, 141.2, v0 + 0.9, v1 - 0.9, 8.1, z + 0.55) // parapet and fascia
    b3(g.conc, 128.4, 140.6, v0 + 0.9, v1 - 0.9, 8.1, 8.4) // ceiling
    b3(g.red, 140.4, 143.6, v0 + 0.9, v1 - 0.9, 7.45, 7.85); b3(g.conc, 143, 143.6, v0 + 0.9, v1 - 0.9, 7.1, 7.45)
    for (const [a, b] of [[v0, v0 + 0.9], [v1 - 0.9, v1]]) {
      hexa(g.lava, [[127, a, 0], [144, a, 0], [144, b, 0], [127, b, 0]], [[127, a, z - 0.15], [144, a, 8.1], [144, b, 8.1], [127, b, z - 0.15]])
      hexa(g.conc, [[128.75, a + 0.12, z - 0.4], [141.2, a + 0.12, 7.9], [141.2, b - 0.12, 7.9], [128.75, b - 0.12, z - 0.4]], [[128.75, a + 0.12, z + 0.55], [141.2, a + 0.12, z + 0.5], [141.2, b - 0.12, z + 0.5], [128.75, b - 0.12, z + 0.55]])
    }
    quad(g.dark, [[136.5, v0 + 0.9, 0], [136.5, v1 - 0.9, 0], [136.5, v1 - 0.9, 8.1], [136.5, v0 + 0.9, 8.1]], [1, 0, 0])
    for (let i = 1; i <= 6; i++) { const v = v0 + 0.9 + (i * (v1 - v0 - 1.8)) / 7; b3(g.conc, 142.9, 143.5, v - 0.3, v + 0.3, 0, 7.12, false) }
  }

  // ---- Rivera's relief on the talud over the gate
  relief(g, TT, detail)

  // ---- the 1968 cauldron in its box on the east rim
  {
    const [u0, u1, a, b] = [103.9, 109.7, -2.9, 5.1], top = zRim(0) + 0.55, bot = 16, t = 0.35, v = (a + b) / 2, u = 107.6
    for (const [p0, p1, q0, q1] of [[u0, u1, a, a + t], [u0, u1, b - t, b], [u0, u0 + t, a + t, b - t], [u1 - t, u1, a + t, b - t]]) hexa(g.conc, [[p0, q0, bot], [p1, q0, bot], [p1, q1, bot], [p0, q1, bot]], [[p0, q0, top], [p1, q0, top], [p1, q1, top], [p0, q1, top]])
    quad(g.dark, [[u0, a, 21.6], [u1, a, 21.6], [u1, b, 21.6], [u0, b, 21.6]], [0, 0, 1])
    const N = detail ? 16 : 6, c = (r: number, z: number): V3[] => Array.from({ length: N }, (_, i) => [u + r * Math.cos((i / N) * 2 * Math.PI), v + r * Math.sin((i / N) * 2 * Math.PI), z])
    g.dark.loft([c(0.9, 21.5), c(0.75, 22.7)]); g.conc.loft([c(0.7, 22.7), c(2.3, 23.35), c(2.35, 23.6)]); g.conc.loft([c(2.35, 23.6), c(1.5, 23.62)]); g.dark.loft([c(1.5, 23.62), c(0.2, 23.2)]); g.dark.cap(c(0.2, 23.2), true)
  }

  // ---- El Palomar, the press box over the west rim
  {
    const PC = (a: number, r: number, z: number): V3 => [-5.9 + Math.cos(a) * r, 0.9 + Math.sin(a) * r, z]
    const N = detail ? 18 : 5, A0 = Math.PI - 20 * D, dA = (40 * D) / N, r0 = 114, r1 = 124, z0 = 29.3, z1 = 33.7
    const face = (p: Part, i: number, ra: number, za: number, rb: number, zb: number, up: number, out: number, sm = true) => {
      const a = A0 + i * dA, b = a + dA, hint = (x: number): V3 => { const h = Math.abs(zb - za), w = Math.abs(rb - ra); return [Math.cos(x) * h * out, Math.sin(x) * h * out, w * up] }
      quad(p, [PC(a, ra, za), PC(b, ra, za), PC(b, rb, zb), PC(a, rb, zb)], hint((a + b) / 2), sm ? [hint(a), hint(b), hint(b), hint(a)] : undefined)
    }
    for (let i = 0; i < N; i++) {
      face(g.conc, i, r0, z0, r1, z0, -1, 0); face(g.red, i, r0, z1, r1, z1, 1, 0)
      for (const [r, s, za, zb] of [[r0, -1, 30.4, 32.9], [r1, 1, 31.1, 32.6]]) {
        const w = r - s * 0.22, solid = s > 0 && (i === 0 || i === N - 1)
        if (solid) { face(g.conc, i, r, z0, r, z1, 0, s); continue }
        face(g.conc, i, r, z0, r, za, 0, s); face(g.conc, i, r, zb, r, z1, 0, s); face(g.win, i, w, za, w, zb, 0, s)
        face(g.conc, i, r, za, w, za, 1, 0); face(g.conc, i, r, zb, w, zb, -1, 0)
        // a post at each joint, closing the recess
        if (!detail && s > 0) for (const [on, x, k] of [[i === 1, A0 + dA, 1], [i === N - 2, A0 + (N - 1) * dA, -1]] as [boolean, number, number][]) if (on) quad(g.conc, [PC(x, w, za), PC(x, r, za), PC(x, r, zb), PC(x, w, zb)], [-Math.sin(x) * k, Math.cos(x) * k, 0])
        const post = (a: number) => { const t = 0.13 / r, f = (z: number) => [PC(a - t, r - s * 0.24, z), PC(a + t, r - s * 0.24, z), PC(a + t, r - s * 0.04, z), PC(a - t, r - s * 0.04, z)]; hexa(g.conc, f(za - 0.02), f(zb + 0.02)) }
        if (detail) { post(A0 + i * dA + (i === 0 ? 0.13 / r : 0)); if (i === N - (s > 0 ? 2 : 1)) post(A0 + (i + 1) * dA - (s < 0 ? 0.13 / r : 0)) }
      }
    }
    for (const [a, s] of [[A0, -1], [A0 + N * dA, 1]]) {
      const h: V3 = [-Math.sin(a) * s, Math.cos(a) * s, 0], w = 0.22, win = detail ? [115.5, 121, 30.9, 32.6] : [118, 118, 31, 31]
      for (const [ra, rb, za, zb] of [[r0 + w, r1 - w, z0, win[2]], [r0 + w, r1 - w, win[3], z1], [r0 + w, win[0], win[2], win[3]], [win[1], r1 - w, win[2], win[3]], [r0, r0 + w, z0, 30.4], [r0, r0 + w, 32.9, z1], [r1 - w, r1, z0, z1]]) if (zb > za) quad(g.conc, [PC(a, ra, za), PC(a, rb, za), PC(a, rb, zb), PC(a, ra, zb)], h)
      if (detail) {
        const o = a - (s * 0.2) / 118, c: V3 = PC(a, 118.25, 31.75), W4 = [[115.5, 30.9], [121, 30.9], [121, 32.6], [115.5, 32.6]]
        quad(g.win, W4.map(([r, z]) => PC(o, r, z)), h)
        W4.forEach(([r, z], i) => { const [r2, z2] = W4[(i + 1) % 4], m = PC(a, (r + r2) / 2, (z + z2) / 2); quad(g.conc, [PC(a, r, z), PC(a, r2, z2), PC(o, r2, z2), PC(o, r, z)], [c[0] - m[0], c[1] - m[1], c[2] - m[2]]) })
      }
    }
    // short piers through the rim, their feet on the talud
    const M = detail ? 11 : 4
    for (let i = 0; i < M; i++) {
      const a = A0 + 0.6 * D + (i * 38.8 * D) / (M - 1), t = 0.3 / 120, foot = (r: number) => { const p = PC(a, r, 0), th = norm(ang([p[0], p[1]])), s = tal(th), R1 = Math.hypot(p[0], p[1]); return s.z0 - ((R1 - s.r0) / (s.r1 - s.r0)) * (s.z0 - s.z1) - 0.4 }
      const b = [foot(120.3), foot(123.6)]
      hexa(g.conc, [PC(a - t, 119.3, zRim(a) - 0.5), PC(a + t, 119.3, zRim(a) - 0.5), PC(a + t, 123.6, b[1]), PC(a - t, 123.6, b[1])], [PC(a - t, 119.3, z0 + 0.02), PC(a + t, 119.3, z0 + 0.02), PC(a + t, 123.6, z0 + 0.02), PC(a - t, 123.6, z0 + 0.02)])
    }
    // aerial mast, plant and the red box on the roof
    const c = PC(Math.PI + 0.5 * D, 119, 0), f = (h: number, z: number): V3[] => [[-h, -h], [h, -h], [h, h], [-h, h]].map(([x, y]) => [c[0] + x, c[1] + y, z])
    hexa(g.conc, f(1, z1 - 0.1), f(0.9, 41.5)); if (detail) hexa(g.conc, f(2, 39.4), f(2.3, 40.1), true); bar(g.conc, [c[0], c[1], 41.4], [c[0], c[1], 45.5], 0.35)
    if (detail) {
      const q = PC(Math.PI + 17 * D, 118.5, z1 + 1), dk = PC(Math.PI + 9 * D, 119, z1 + 0.6)
      box(g.red, q, [1.6, 2.6, 1.15], Math.PI + 17 * D, false); box(g.conc, dk, [1.7, 4, 0.7], Math.PI + 9 * D, false)
      for (const d of [-14, -6, 5]) box(g.conc, PC(Math.PI + d * D, 121.5, z1 + 0.3), [0.7, 2.2, 0.4], Math.PI + d * D, false)
    }
  }

  // ---- the four floodlight towers of 1968
  for (const [u, v, zt, hb, ht] of [[89.4, 76.6, 35, 42, 50.5], [88.3, -77, 35, 42, 50.5], [-83, 94.9, 38, 43.5, 53.6], [-80.4, -96.4, 38, 43.5, 53.6]]) {
    const t = Math.atan2(v, u), e: Pt = [-Math.cos(t), -Math.sin(t)], s: Pt = [-e[1], e[0]], q = (a: number, b: number, z: number): V3 => [u + e[0] * a + s[0] * b, v + e[1] * a + s[1] * b, z], z0 = TZ(t) - 0.4
    // a blade of concrete, sharpened toward the outside
    const sec = (k: number, z: number): V3[] => [q(1.5 * k, 1.7 * k, z), q(-0.3 * k, 1.7 * k, z), q(-1.8 * k, 0, z), q(-0.3 * k, -1.7 * k, z), q(1.5 * k, -1.7 * k, z)]
    const S = [sec(1.05, z0), sec(0.9, zt)]
    if (cross3(sub3(S[0][1], S[0][0]), sub3(S[0][2], S[0][1])) < 0) S.forEach((r) => r.reverse())
    g.conc.loft(S); g.conc.cap(S[1], true)
    const H = (b: number, f: number, off = 0): V3 => { const a = 1.2 + 7.6 * f, z = hb + (ht - hb) * f, l = Math.hypot(7.6, ht - hb); return q(a - (off * (ht - hb)) / l, b, z + (off * 7.6) / l) }
    if (!detail) {
      for (const [b0, b1] of [[-6.5, -0.5], [0.5, 6.5]]) { const f = (o: number) => [H(b0, 0, o), H(b1, 0, o), H(b1, 1, o), H(b0, 1, o)]; hexa(g.conc, f(0), f(0.45), true); g.lamp.lens(H(b0 + 0.4, 0.5), H(b1 - 0.4, 0.5), Math.hypot(7.6, ht - hb) - 0.8, sub3(H(b0, 0.5, -1), H(b0, 0.5))) }
      hexa(g.conc, [q(-0.9, -1, zt - 0.1), q(1.1, -1, zt - 0.1), q(1.1, 1, zt - 0.1), q(-0.9, 1, zt - 0.1)], [H(-1, 0.02, 0.5), H(-1, 0.12, 0.4), H(1, 0.12, 0.4), H(1, 0.02, 0.5)].sort(() => 0) as V3[])
      continue
    }
    for (const b0 of [-6.5, 0.5]) {
      for (const db of [0, 3, 6]) bar(g.conc, H(b0 + db, -0.03, 0.3), H(b0 + db, 1.02, 0.3), 0.26)
      for (let i = 0; i < 6; i++) {
        const f = i / 5
        bar(g.conc, H(b0 - 0.3, f, 0.05), H(b0 + 6.3, f, 0.05), 0.24)
        for (let j = 0; j < 2; j++) { const b = b0 + 1.5 + j * 3, c = H(b, f, -0.28); box(g.conc, c, [0.32, 1.05, 0.34], t, true); g.lamp.lens([c[0] - s[0] * 0.93, c[1] - s[1] * 0.93, c[2]], [c[0] + s[0] * 0.93, c[1] + s[1] * 0.93, c[2]], 0.52, [e[0], e[1], 0], 0.37) }
      }
      for (const [x0, f0, x1, f1] of [[0, 0, 3, 0.5], [3, 0.5, 6, 0], [0, 1, 3, 0.5], [3, 0.5, 6, 1]]) bar(g.conc, H(b0 + x0, f0, 0.75), H(b0 + x1, f1, 0.75), 0.18)
    }
    for (const b of [-0.9, 0.9]) { bar(g.conc, q(1, b, zt - 0.2), H(b * 0.6, 0.45, 0.6), 0.3); bar(g.conc, q(-0.7, b, zt - 0.2), H(b * 0.6, 0.55, 1.6), 0.3); bar(g.conc, q(1, b, zt + 1), q(-0.2, b * 0.9, zt + 4), 0.18); bar(g.conc, H(b * 0.6, 0.02, 0.3), q(0.2, b * 0.9, zt + 3.2), 0.18) }
    bar(g.conc, H(-6.5, 0.5, 0.75), H(6.5, 0.5, 0.75), 0.24); bar(g.conc, H(-6.5, 1.02, 0.55), H(6.5, 1.02, 0.55), 0.24); bar(g.conc, H(-6.5, 0, 0.55), H(6.5, 0, 0.55), 0.24)
    box(g.conc, H(0, 0.1, 1), [0.9, 1.3, 0.7], t)
  }

  // ---- the sign wall at the north end
  {
    const { a0, a1, r0, r1, z0, z1 } = SIGN, N = detail ? 9 : 5
    for (let i = 0; i < N; i++) {
      const a = a0 + ((a1 - a0) * i) / N, b = a0 + ((a1 - a0) * (i + 1)) / N, c = (a + b) / 2, h = (x: number, s: number): V3 => [Math.cos(x) * s, Math.sin(x) * s, 0], up: V3 = [0, 0, 1]
      quad(g.conc, [signAt(a, r1, z0), signAt(b, r1, z0), signAt(b, r1, z1), signAt(a, r1, z1)], h(c, 1), detail ? undefined : [h(a, 1), h(b, 1), h(b, 1), h(a, 1)])
      quad(g.conc, [signAt(a, r0, z0), signAt(b, r0, z0), signAt(b, r0, z1), signAt(a, r0, z1)], h(c, -1))
      quad(g.red, [signAt(a, r0, z1), signAt(b, r0, z1), signAt(b, r1, z1), signAt(a, r1, z1)], up)
      quad(g.conc, [signAt(a, r0, z0), signAt(b, r0, z0), signAt(b, r1, z0), signAt(a, r1, z0)], [0, 0, -1])
      // the video board toward the field, dark
      const k = 0.01 * (i === 0 ? 1 : 0), l = 0.01 * (i === N - 1 ? 1 : 0), w = r0 - 0.16, zb = z0 + 0.4, zt = z1 - 0.3
      quad(g.dark, [signAt(a + k, w, zb), signAt(b - l, w, zb), signAt(b - l, w, zt), signAt(a + k, w, zt)], h(c, -1))
      quad(g.dark, [signAt(a + k, w, zt), signAt(b - l, w, zt), signAt(b - l, r0, zt), signAt(a + k, r0, zt)], up); quad(g.dark, [signAt(a + k, w, zb), signAt(b - l, w, zb), signAt(b - l, r0, zb), signAt(a + k, r0, zb)], [0, 0, -1])
      for (const [on, x, s] of [[i === 0, a + k, -1], [i === N - 1, b - l, 1]] as [boolean, number, number][]) if (on) {
        const n: V3 = [-Math.sin(x) * s, Math.cos(x) * s, 0], e = s < 0 ? a : b
        quad(g.dark, [signAt(x, w, zb), signAt(x, r0, zb), signAt(x, r0, zt), signAt(x, w, zt)], n)
        quad(g.conc, [signAt(e, r0, z0), signAt(e, r1, z0), signAt(e, r1, z1), signAt(e, r0, z1)], n)
      }
    }
    for (let i = 0; i < 6; i++) {
      const a = a0 + (3.9 + i * 5.25) / r1, w = 0.55 / 122, f = (z: number) => [signAt(a - w, 120.7, z), signAt(a + w, 120.7, z), signAt(a + w, 123, z), signAt(a - w, 123, z)], zf = TZ(norm(a)) - 0.4
      hexa(g.conc, f(zf), f(z0 + 0.03))
    }
    if (detail) {
      for (const s of [17.6, 23, 28.5]) bar(g.conc, signAt(a0 + s / r1, 121.6, z1 - 0.1), signAt(a0 + s / r1, 121.6, z1 + 11), 0.2)
      word(g.red, 'ESTADIO', 3.5, 10, 15.05, 0.86); word(g.red, 'OLIMPICO', 11.6, 18.8, 15.05, 0.86); word(g.red, 'UNIVERSITARIO', 20.4, 31.6, 15.05, 0.86)
      crest(g)
    } else {
      // the three words and the coat of arms as plain masses
      raise(g.dark, [[22, 16.8], [26.2, 16.8], [26.4, 20.8], [24.2, 21.4], [21.9, 20.6]], signPlace, 0.2, -0.05)
      for (const [a, b] of [[3.5, 10], [11.6, 18.8], [20.4, 31.6]]) raise(g.red, [[a, 15.2], [b, 15.2], [b, 15.75], [a, 15.75]], signPlace, 0.2, -0.05)
    }
  }
  return g
}
const sub3 = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const cross3 = (a: V3, b: V3) => a[0] * b[1] - a[1] * b[0]

function materials(g: Parts): { part: Part; material: MaterialSpec }[] {
  return [
    { part: g.conc, material: finish('unam-concrete', 0xc9c4b8) },
    { part: g.seat, material: finish('unam-seat-shade', 0x85827b) },
    { part: g.lava, material: finish('unam-lava-stone', 0x716d67) },
    { part: g.red, material: finish('unam-tezontle-red', 0xa85445) },
    { part: g.dark, material: finish('unam-dark', 0x322c2c) },
    { part: g.win, material: PALETTE.window },
    { part: g.lamp, material: FLOODLIGHT },
  ]
}

if (import.meta.main) {
  for (const detail of [false, true]) {
    const parts = materials(build(detail)), c = Math.cos(PHI), s = Math.sin(PHI)
    // from the building's own axes to the catalogue bearing (glTF frame: x, z, -y)
    for (const { part } of parts) for (const a of [part.pos, part.nrm]) for (let i = 0; i < a.length; i += 3) { const u = a[i], v = -a[i + 2]; a[i] = u * c - v * s; a[i + 2] = -(u * s + v * c) }
    const ys = parts.flatMap(({ part }) => part.pos.filter((_, i) => i % 3 === 1)), low = ys.reduce((a, b) => Math.min(a, b), 9), top = ys.reduce((a, b) => Math.max(a, b), 0)
    const tris = parts.reduce((n, { part }) => n + part.triangles, 0)
    const glb = writeGlb('Estadio Olímpico Universitario', parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', bearing: BEARING, osm: 'relation/14549034', height: Math.round(top * 10) / 10 })
    const out = `models/mexico-city-estadio-olimpico-universitario${detail ? '.detail' : ''}.glb`
    console.log(out, tris, 'triangles', glb.length, 'bytes', 'z', low.toFixed(2), top.toFixed(1), parts.map(({ part, material }) => `${material.name} ${part.triangles}`).join(', '))
    if (tris > (detail ? 40000 : 6500) || glb.length > (detail ? 1500000 : 250000)) console.error('OVER BUDGET')
    await Bun.write(new URL(`../${out}`, import.meta.url).pathname, glb)
  }
}
