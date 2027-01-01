/**
 * City-Hochhaus Leipzig ("Panorama Tower", "Weisheitszahn"), Augustusplatz 9: Hermann Henselmann, 1968-1972,
 * new granite cladding 1999-2002. Original procedural geometry, CC0-1.0.
 *
 *   bun generators/leipzig-city-hochhaus.ts   writes models/leipzig-city-hochhaus.glb and .detail.glb
 *
 * SOURCES
 *   OSM way/35462506 and its parts (ODbL): the plan. dl-de/by-2-0 GeoSN DOM1, DGM1, LoD2, DOP20 (geodaten.sachsen.de): heights, roofs.
 *   de.wikipedia.org/wiki/City-Hochhaus_Leipzig: 142.5 m, 155 m with the aerial, 34 floors, restaurant on the 29th, viewing deck on the
 *   31st, granite renovation 1999-2002 with taller windows on the upper ten floors, eex and mdr as tenants.
 *   Photos (Wikimedia Commons):
 *   p1: "Leipzig - Augustusplatz - City-Hochhaus 04 ies.jpg", Frank Vincentz, CC BY-SA 3.0: the roofs behind the tip, coping, rails, mast
 *      https://commons.wikimedia.org/wiki/File:Leipzig_-_Augustusplatz_-_City-Hochhaus_04_ies.jpg
 *   p2: "Leipzig, Weisheitszahn vom VSD aus, 2.jpeg", Aisano, CC0: telephoto from the south-east: parapet curve, window rows, mdr sign, east end (measured)
 *      https://commons.wikimedia.org/wiki/File:Leipzig,_Weisheitszahn_vom_VSD_aus,_2.jpeg
 *   p3: "Uniriese südwest2020.JPG", Webbildproduzent, CC BY 3.0: west face and south-west end at dusk: what is lit
 *      https://commons.wikimedia.org/wiki/File:Uniriese_s%C3%BCdwest2020.JPG
 *   p5: "City-Hochhaus Leipzig EEX.jpg", Dirk Bindmann, CC BY-SA 4.0: glazed south-west end and the eex sign
 *      https://commons.wikimedia.org/wiki/File:City-Hochhaus_Leipzig_EEX.jpg
 *   p7: "20200912 City Hochhaus Leipzig 01.jpg", Flocci Nivis, CC BY 4.0: from the east: east end, both long faces, both mdr signs
 *      https://commons.wikimedia.org/wiki/File:20200912_City_Hochhaus_Leipzig_01.jpg
 *   p8: "2007120401 Cityhochhaus Leipzig mit Vordach 2007.jpg", VSchagow, CC BY-SA 4.0: north-east face from below at night
 *      https://commons.wikimedia.org/wiki/File:2007120401_Cityhochhaus_Leipzig_mit_Vordach_2007.jpg
 *   p9: "City-Hochhaus Leipzig (3).jpg", Aagnverglaser, CC BY-SA 4.0: from the north, 2023: both signs on that side
 *      https://commons.wikimedia.org/wiki/File:City-Hochhaus_Leipzig_(3).jpg
 *   p10: "City-Hochhaus Leipzig 03.JPG", Dr. Bernd Gross, CC BY-SA 3.0: from the north: north-east face, north-west end
 *      https://commons.wikimedia.org/wiki/File:City-Hochhaus_Leipzig_03.JPG
 *   p11: "City-Hochhaus Leipzig (von der Brüderstraße aus).jpg", Giorno2, CC BY-SA 4.0: from the south, overcast: colours
 *      https://commons.wikimedia.org/wiki/File:City-Hochhaus_Leipzig_(von_der_Br%C3%BCderstra%C3%9Fe_aus).jpg
 *   p13: "Leipzig-Kurt-Masur-Platz-und-Moritzbastei-vNordOst-IMG 2256-8x3B-360x180G-PanoS-28-03-2025.jpg", Joachim Köhler, CC BY-SA 4.0: foot of the south face: joints, courses, doors, stone cube
 *      https://commons.wikimedia.org/wiki/File:Leipzig-Kurt-Masur-Platz-und-Moritzbastei-vNordOst-IMG_2256-8x3B-360x180G-PanoS-28-03-2025.jpg
 *   p14: "Panorama Tower Leipzig 2 (117494013).jpeg", Mario Schreiber, CC BY 3.0: west face from its foot
 *      https://commons.wikimedia.org/wiki/File:Panorama_Tower_Leipzig_2_(117494013).jpeg
 *   p15: "Leipzig-Kurt-Masur-Platz-und-Moritzbastei-vSüdWest-IMG 2346-8x3B-360x180G-PanoS-28-03-2025.jpg", Joachim Köhler, CC BY-SA 4.0: foot of the south-west end, lowest window rows
 *      https://commons.wikimedia.org/wiki/File:Leipzig-Kurt-Masur-Platz-und-Moritzbastei-vS%C3%BCdWest-IMG_2346-8x3B-360x180G-PanoS-28-03-2025.jpg
 *
 * NUMBERS
 *   Published: 142.5 m (roof edge at the tip) and 155 m (mast), so the often quoted 142 m is WITHOUT the mast.
 *   Measured: the plan (OSM); low parapet 118.4, viewing deck 121, core 126, steps 129 / 132 / 136 (DOM1); the parapet curve, every window
 *     row and the sign panels (pixels of p2, scaled between the DOM1 heights of tip and corner, about 0.15 m). Over the north face DOM1 has the parapet
 *     up to 1.8 m higher than that at the same joints; there DOM1 is followed, and p10 agrees.
 *     LoD2's roof is a made-up pyramid of 116.6-123.5 m and was not used; OSM gives the core 129 and the deck 126, DOM1 disagrees.
 *   Counted: ten bays of 3.6 m, twelve windows in the middle six, 27 rows, eight panes at the glazed ends, four at the east end.
 *   Estimated: the two lowest rows (from p13, p15); west windows 1.95 m high on all floors with heads level with the others (p3);
 *     door 3.5 m (three stone courses); stone cube 3 m deep; mast fittings, davit and rails placed by eye from p1, p3, p10, the orthophoto.
 *   Invented: nothing on purpose. The lobby (OSM way/35462507, 5 m, glass) is plain: no photo shows it. The west face's bays are assumed
 *     to be ten like the others. The dark box at the foot of the west face (p14) is left out: its size is not known.
 *
 * GROUND: the map's street round the tower lies 0 to 0.8 m above y = 0 (lowest at the south face, highest in the west), a gentle true
 *   slope. The doors are in the south face and start at LIFT = 0.2; all walls run down to y = 0.
 * NIGHT: windows, the blue mdr signs and the cream eex signs are lit (p3, p8); red lights on the mast and the tip (p3). The granite is dark.
 * SIGN LETTERS: mdr is traced from p2, eex drawn after p5.
 * LEFT OUT: the MDR block and its canopy, the Gewandhaus bridge, the university buildings (neighbours); vents, cables, aerial wires.
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { closeUp, roomFor } from './close-backs'
import { Pen, strokes, type Pt } from './lettering'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

type P2 = [number, number]
const ID = 'leipzig-city-hochhaus'

// ---- plan, metres east and north of 12.379073, 51.337961 (OSM way/35462506, true north), counter-clockwise
const NW: P2 = [-17.16, 18.93], SW: P2 = [-23.99, -13.68], SE0: P2 = [-13.05, -22.74], E0: P2 = [21.55, -9.82], E1: P2 = [23.12, -2.31], N0: P2 = [-3.44, 23.0]
const westLine: P2[] = [NW, [-17.1, 18.21], [-17.0, 14.64], [-17.08, 11.06], [-17.39, 7.49], [-17.89, 3.94], [-18.62, 0.4], [-19.6, -3.05], [-20.75, -6.45], [-22.1, -9.81], [-23.67, -13.05], SW]
const swLine: P2[] = [SW, [-21.83, -14.89], [-20.49, -15.68], [-19.24, -16.59], [-18.01, -17.53], [-16.86, -18.6], [-15.71, -19.66], [-14.69, -20.84], SE0]
const southLine: P2[] = [SE0, [-9.59, -20.21], [-6.55, -18.28], [-3.39, -16.52], [-0.12, -14.97], [3.22, -13.59], [6.65, -12.42], [10.12, -11.48], [13.63, -10.74], [17.22, -10.19], E0]
const eastLine: P2[] = [E0, [21.63, -7.44], [21.78, -5.94], [22.25, -4.54], E1]
const northLine: P2[] = [E1, [19.31, -0.3], [16.28, 1.56], [13.33, 3.6], [10.48, 5.89], [7.83, 8.24], [5.32, 10.77], [2.97, 13.47], [0.77, 16.34], [-1.25, 19.32], N0]
const nwLine: P2[] = [N0, [-5.7, 21.88], [-7.11, 21.2], [-8.59, 20.67], [-10.06, 20.17], [-11.59, 19.79], [-13.11, 19.44], [-14.64, 19.21], NW]
const LOBBY: P2[] = [[0.54, 16.68], [3.98, 12.32], [6.68, 14.45], [3.23, 18.8]]

const outline = [westLine, swLine, southLine, eastLine, northLine, nwLine].flatMap((l) => l.slice(0, -1))
/** The anchor: the outline's centroid. */
export const C: P2 = (() => {
  let a = 0, x = 0, y = 0
  outline.forEach((p, i) => { const q = outline[(i + 1) % outline.length], k = p[0] * q[1] - q[0] * p[1]; a += k; x += (p[0] + q[0]) * k; y += (p[1] + q[1]) * k })
  return [x / (3 * a), y / (3 * a)]
})()

// ---- heights above y = 0
const LIFT = 0.2 // the street at the doors
const LOW_TOP = 118.4, TIP = 142.5
/** The parapet over the south face, at its eleven joints from the west (measured in p2). */
const SAIL = [118.4, 118.1, 118.2, 118.7, 120.3, 122.8, 125.7, 128.9, 132.9, 137.1, 142.1]
/** The same over the north face: DOM1 has it up to 1.8 m higher at the middle joints. */
const SAIL_N = [118.4, 118.2, 118.5, 119.3, 121.3, 124.3, 127.5, 130.6, 134.2, 137.9, 142.1]
/** [sill, head] of the 27 window rows, from the top: the upper ten were enlarged in the renovation, and the last stands lower than the pitch. */
const TALL: P2[] = [[110.3, 114], [106.7, 109.5], [102.4, 105.9], [98.15, 101.6], [94.5, 97.4], [90.9, 93.7], [87.25, 90.05], [83.6, 86.4], [80, 82.85], [76.3, 79.15]]
const SHORT: P2[] = [...Array.from({ length: 16 }, (_, i) => [73.57 - i * 3.635, 75.52 - i * 3.635] as P2), [14.25, 16.2]]
const ROWS: P2[] = [...TALL, ...SHORT]
/** The west face kept the small windows on every floor. */
const WEST_ROWS: P2[] = [[111.45, 113.4], ...TALL.slice(1).map(([, h]) => [h - 1.95, h] as P2), ...SHORT]

type Face = { P: P2[]; top: number[] }
const lerp2 = (a: P2, b: P2, t: number): P2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
function along(line: P2[], s: number): P2 {
  for (let i = 1; i < line.length; i++) {
    const d = Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1])
    if (s <= d || i === line.length - 1) return lerp2(line[i - 1], line[i], Math.min(1, s / d))
    s -= d
  }
  return line[0]
}
const lengthOf = (l: P2[]) => l.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - l[i][0], p[1] - l[i][1]), 0)
/** A face cut at its joints: a strip `e0` and `e1` at the ends and `n` equal bays between. */
function face(line: P2[], n: number, e0: number, e1: number, top: number[]): Face {
  const L = lengthOf(line), w = (L - e0 - e1) / n
  const s = [0, ...Array.from({ length: n + 1 }, (_, i) => e0 + i * w), L]
  return { P: s.map((x, i) => { const p = i === 0 ? line[0] : i === s.length - 1 ? line[line.length - 1] : along(line, x); return [p[0] - C[0], p[1] - C[1]] }), top }
}

function build(detail: boolean) {
  const granite = new Part(), slate = new Part(), win = new Part(), blue = new Part(), white = new Part(), red = new Part()
  const quad = (p: Part, a: V3, b: V3, c: V3, d: V3) => p.quad(a, b, c, d)

  const south = face(southLine, 10, 0.75, 0.75, [LOW_TOP, ...SAIL, TIP])
  const north = face(northLine, 10, 0.75, 0.75, [TIP, ...[...SAIL_N].reverse(), LOW_TOP])
  const west = face(westLine, 10, 0.75, 0.75, Array(13).fill(LOW_TOP))
  const nEnd = detail ? 8 : 3
  const sw = face(swLine, nEnd, 0.75, 0.75, Array(nEnd + 3).fill(LOW_TOP)), nw = face(nwLine, nEnd, 0.75, 0.75, Array(nEnd + 3).fill(LOW_TOP))
  const nEast = detail ? 4 : 1, east = face(eastLine, nEast, 0.7, 1.3, Array(nEast + 3).fill(TIP))

  /** A point on strip k of a face: t along it, z up, d out of the wall. */
  const at = (f: Face, k: number, t: number, z: number, d = 0): V3 => {
    const a = f.P[k], b = f.P[k + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1])
    return [a[0] + (b[0] - a[0]) * t + ((b[1] - a[1]) / l) * d, a[1] + (b[1] - a[1]) * t - ((b[0] - a[0]) / l) * d, z]
  }
  const topAt = (f: Face, k: number, t: number) => f.top[k] + (f.top[k + 1] - f.top[k]) * t
  const wall = (p: Part, f: Face, k: number, t0: number, t1: number, z0: number, z1: number, d = 0) => quad(p, at(f, k, t0, z0, d), at(f, k, t1, z0, d), at(f, k, t1, z1, d), at(f, k, t0, z1, d))
  const wallToTop = (p: Part, f: Face, k: number, t0: number, t1: number, z0: number) => quad(p, at(f, k, t0, z0), at(f, k, t1, z0), at(f, k, t1, topAt(f, k, t1)), at(f, k, t0, topAt(f, k, t0)))
  /** The four sides of an opening from the wall in to the depth d. */
  const reveal = (p: Part, f: Face, k: number, t0: number, t1: number, z0: number, z1: number, d: number) => {
    quad(p, at(f, k, t0, z0), at(f, k, t1, z0), at(f, k, t1, z0, -d), at(f, k, t0, z0, -d))
    quad(p, at(f, k, t0, z1, -d), at(f, k, t1, z1, -d), at(f, k, t1, z1), at(f, k, t0, z1))
    quad(p, at(f, k, t0, z0), at(f, k, t0, z0, -d), at(f, k, t0, z1, -d), at(f, k, t0, z1))
    quad(p, at(f, k, t1, z0, -d), at(f, k, t1, z0), at(f, k, t1, z1), at(f, k, t1, z1, -d))
  }
  /** A box standing on the wall of strip k, open to the wall. */
  const plate = (p: Part, f: Face, k: number, t0: number, t1: number, z0: number, z1: number, d0: number, d1: number, sides = 15) => {
    wall(p, f, k, t0, t1, z0, z1, d1)
    if (sides & 1) quad(p, at(f, k, t0, z0, d0), at(f, k, t1, z0, d0), at(f, k, t1, z0, d1), at(f, k, t0, z0, d1))
    if (sides & 2) quad(p, at(f, k, t0, z1, d1), at(f, k, t1, z1, d1), at(f, k, t1, z1, d0), at(f, k, t0, z1, d0))
    if (sides & 4) quad(p, at(f, k, t0, z0, d0), at(f, k, t0, z0, d1), at(f, k, t0, z1, d1), at(f, k, t0, z1, d0))
    if (sides & 8) quad(p, at(f, k, t1, z0, d1), at(f, k, t1, z0, d0), at(f, k, t1, z1, d0), at(f, k, t1, z1, d1))
  }
  /** An axis-free box from a to b (V3), w wide and h high about its axis. */
  const beam = (p: Part, a: V3, b: V3, w: number, h = w) => {
    const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(d[0], d[1], d[2]), g = Math.hypot(d[0], d[1])
    const s: V3 = g < 1e-6 ? [1, 0, 0] : [d[1] / g, -d[0] / g, 0], f = d.map((x) => x / l)
    const u: V3 = [s[1] * f[2] - s[2] * f[1], s[2] * f[0] - s[0] * f[2], s[0] * f[1] - s[1] * f[0]]
    const c = (q: V3, i: number, j: number): V3 => [0, 1, 2].map((k) => q[k] + (s[k] * i * w) / 2 + (u[k] * j * h) / 2) as V3
    const A = [c(a, -1, -1), c(a, 1, -1), c(a, 1, 1), c(a, -1, 1)], B = [c(b, -1, -1), c(b, 1, -1), c(b, 1, 1), c(b, -1, 1)]
    const mid = (q: V3[]) => q.reduce((m, v) => [m[0] + v[0] / q.length, m[1] + v[1] / q.length, m[2] + v[2] / q.length] as V3, [0, 0, 0] as V3)
    const o = mid([a, b])
    const add = (q: V3[]) => {
      const m = mid(q), n = [(q[1][1] - q[0][1]) * (q[2][2] - q[0][2]) - (q[1][2] - q[0][2]) * (q[2][1] - q[0][1]), (q[1][2] - q[0][2]) * (q[2][0] - q[0][0]) - (q[1][0] - q[0][0]) * (q[2][2] - q[0][2]), (q[1][0] - q[0][0]) * (q[2][1] - q[0][1]) - (q[1][1] - q[0][1]) * (q[2][0] - q[0][0])]
      const out = n[0] * (m[0] - o[0]) + n[1] * (m[1] - o[1]) + n[2] * (m[2] - o[2]) > 0
      if (out) p.quad(q[0], q[1], q[2], q[3]); else p.quad(q[3], q[2], q[1], q[0])
    }
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; add([A[i], A[j], B[j], B[i]]) }
    add(A); add(B)
  }
  /** A flat polygon (any simple outline, counter-clockwise from above). */
  const cap = (p: Part, ring: P2[], z: number) => { for (const [a, b, c] of ears(ring)) p.tri([...a, z] as V3, [...b, z] as V3, [...c, z] as V3) }
  /** Walls of a polygon seen from outside (or, turned, from inside). */
  const sides = (p: Part, ring: P2[], z0: number, z1: number, inside = false) => ring.forEach((a, i) => {
    const b = ring[(i + 1) % ring.length], [q, r] = inside ? [b, a] : [a, b]
    p.quad([...q, z0] as V3, [...r, z0] as V3, [...r, z1] as V3, [...q, z1] as V3)
  })

  // ---- the three granite faces
  const G = detail ? 0.016 : 0 // half a joint, as a share of a bay
  const openings: Record<string, { t0: number; t1: number; z1: number; f: Face; k: number }> = {}
  const doors: { f: Face; k: number; t0: number; t1: number; leaves: number }[] = [
    { f: south, k: 3, t0: 0.08, t1: 0.9, leaves: 2 }, { f: south, k: 5, t0: 0.46, t1: 0.8, leaves: 1 }, { f: south, k: 7, t0: 0.1, t1: 0.92, leaves: 2 },
  ]
  for (const d of doors) openings[`${d.k}`] = { ...d, z1: LIFT + 3.5 }
  const SPANS: P2[] = detail ? [[0.09, 0.41], [0.59, 0.91]] : [[0.09, 0.91]]
  for (const [f, rows] of [[south, ROWS], [north, ROWS], [west, WEST_ROWS]] as [Face, P2[]][]) {
    // the low model joins three storeys to a panel, four on the west
    const R: P2[] = detail ? rows : Array.from({ length: f === west ? 7 : 9 }, (_, i) => { const m = f === west ? 4 : 3, g = rows.slice(i * m, i * m + m); return g.length < 2 ? g[0] : [g[g.length - 1][0], g[0][1]] as P2 })
    const sorted = [...R].sort((a, b) => a[0] - b[0])
    const n = f.P.length - 1
    for (let k = 0; k < n; k++) {
      const g0 = k === 0 ? 0 : G * (k === n - 1 ? 4.6 : 1), g1 = k === n - 1 ? 0 : G * (k === 0 ? 4.6 : 1), bay = k - 1
      let base = 0
      const door = f === south ? openings[`${k}`] : undefined
      if (door) {
        wall(granite, f, k, g0, door.t0, 0, door.z1); wall(granite, f, k, door.t1, 1 - g1, 0, door.z1)
        base = door.z1
      }
      if (bay < 2 || bay > 7) { wallToTop(granite, f, k, g0, 1 - g1, base); continue }
      let z = base
      const T = [g0, ...SPANS.flat(), 1 - g1]
      for (const [z0, z1] of sorted) {
        wall(granite, f, k, g0, 1 - g1, z, z0)
        for (let i = 0; i < T.length; i += 2) wall(granite, f, k, T[i], T[i + 1], z0, z1)
        for (const [t0, t1] of SPANS) { reveal(granite, f, k, t0, t1, z0, z1, 0.28); wall(win, f, k, t0, t1, z0, z1, -0.28) }
        z = z1
      }
      wallToTop(granite, f, k, g0, 1 - g1, z)
    }
    if (detail) for (let k = 1; k < n; k++) { // the open joints between the bays
      const a = G * (k === 1 ? 4.6 : 1), b = G * (k === n - 1 ? 4.6 : 1), d = 0.09, T = f.top[k]
      const L0 = at(f, k - 1, 1 - a, 0), L1 = at(f, k - 1, 1 - a, 0, -d), R1 = at(f, k, b, 0, -d), R0 = at(f, k, b, 0), up = (v: V3): V3 => [v[0], v[1], T]
      quad(granite, L0, L1, up(L1), up(L0)); quad(slate, L1, R1, up(R1), up(L1)); quad(granite, R1, R0, up(R0), up(R1))
    }
  }

  // ---- the doors: slate leaves with glass, set back in the wall
  for (const { f, k, t0, t1, leaves } of doors) {
    const h = LIFT + 3.5, d = 0.3
    reveal(granite, f, k, t0, t1, 0, h, d)
    wall(slate, f, k, t0, t1, 0, h, -d)
    const w = (t1 - t0) / leaves
    for (let i = 0; i < leaves; i++) plate(win, f, k, t0 + w * (i + 0.12), t0 + w * (i + 0.88), LIFT + 0.12, h - 0.14, -d, -d + 0.08)
  }

  // ---- the glazed ends: bands of glass between slate parapets, behind pale mullions
  const glazed = (f: Face, rows: P2[], blankTop: number, frame = granite) => {
    const n = f.P.length - 1, sorted = [...rows].sort((a, b) => a[0] - b[0]), D = 0.1, F = 0.08
    for (let k = 0; k < n; k++) {
      if (k === 0 || k === n - 1) { wallToTop(slate, f, k, 0, 1, 0); continue }
      let z = 0
      for (const [z0, z1] of sorted) {
        wall(slate, f, k, 0, 1, z, z0)
        if (detail) {
          quad(slate, at(f, k, 0, z0), at(f, k, 1, z0), at(f, k, 1, z0, -D), at(f, k, 0, z0, -D))
          quad(slate, at(f, k, 0, z1, -D), at(f, k, 1, z1, -D), at(f, k, 1, z1), at(f, k, 0, z1))
          wall(win, f, k, 0, 1, z0, z1, -D)
          if (frame === granite) plate(frame, f, k, 0, 1, z0 - 0.1, z0, 0, 0.05, 3) // the line at each floor
        } else wall(win, f, k, 0, 1, z0, z1)
        z = z1
      }
      wallToTop(slate, f, k, 0, 1, z)
    }
    if (!detail) return
    for (let k = 1; k < n; k++) { // mullions, from behind the glass to in front of the slate
      const l0 = Math.hypot(f.P[k][0] - f.P[k - 1][0], f.P[k][1] - f.P[k - 1][1]), l1 = Math.hypot(f.P[k + 1][0] - f.P[k][0], f.P[k + 1][1] - f.P[k][1]), h = 0.055
      const a0 = at(f, k - 1, 1 - h / l0, 0, -D), a1 = at(f, k - 1, 1 - h / l0, 0, F), b1 = at(f, k, h / l1, 0, F), b0 = at(f, k, h / l1, 0, -D), up = (v: V3): V3 => [v[0], v[1], k === 1 || k === n - 1 ? Math.max(blankTop, f.top[k] - 0.4) : blankTop]
      quad(frame, a0, a1, up(a1), up(a0)); quad(frame, a1, b1, up(b1), up(a1)); quad(frame, b1, b0, up(b0), up(b1))
      quad(frame, up(a0), up(a1), up(b1), up(b0))
    }
  }
  const signFloor = 114.75
  const END_ROWS: P2[] = [...ROWS, [8.85, 10.8]] // the glazed ends have one row more
  glazed(sw, END_ROWS, signFloor); glazed(nw, END_ROWS, signFloor)
  glazed(east, [[132.5, 134.2], [129.1, 130.7], [125.4, 127.2], ...END_ROWS], 141.9, slate)

  // ---- the parapet: a dark coping that climbs to the tip, its inner wall and the roofs inside
  const ring: { p: P2; t: number }[] = [west, sw, south, east, north, nw].flatMap((f) => f.P.slice(0, -1).map((p, i) => ({ p, t: f.top[i] })))
  const R = ring.map((x) => x.p)
  const lip = offset(R, -0.14), inner = offset(R, 0.95)
  const v = (q: P2, z: number): V3 => [q[0], q[1], z]
  const FLOOR = 117.2
  R.forEach((_, i) => {
    const j = (i + 1) % R.length, a = ring[i].t, b = ring[j].t, h = 0.32
    quad(slate, v(lip[i], a - h), v(lip[j], b - h), v(lip[j], b), v(lip[i], a))
    quad(slate, v(lip[i], a), v(lip[j], b), v(inner[j], b), v(inner[i], a))
    quad(slate, v(R[i], a - h), v(R[j], b - h), v(lip[j], b - h), v(lip[i], a - h))
    quad(granite, v(inner[j], FLOOR), v(inner[i], FLOOR), v(inner[i], a), v(inner[j], b))
  })
  cap(slate, inner, FLOOR)
  // the stepped roofs behind the tip
  const sh = (q: P2): P2 => [q[0] - C[0], q[1] - C[1]]
  let below = FLOOR
  for (const [x, z] of [[9.2, 129.2], [13.1, 132.3], [17.0, 136.0]] as P2[]) {
    const X = x - C[0], c = clip(inner, X), cut = c.filter((q) => Math.abs(past(q) - X) < 1e-6).sort((a, b) => b[1] - a[1])
    quad(granite, v(cut[0], below), v(cut[1], below), v(cut[1], z), v(cut[0], z))
    c.forEach((a, i) => { const b = c[(i + 1) % c.length]; if (Math.abs(past(a) - X) > 1e-6 || Math.abs(past(b) - X) > 1e-6) quad(granite, v(a, below), v(b, below), v(b, z), v(a, z)) })
    cap(slate, c, z)
    if (detail) { // a pale edge along each step
      beam(granite, v([cut[0][0] + 0.1, cut[0][1] - 0.02], z + 0.06), v([cut[1][0] + 0.1, cut[1][1] + 0.02], z + 0.06), 0.3, 0.16)
    }
    below = z
  }
  // the viewing deck round the core
  const DECK: P2[] = ([[9.2, -0.2], [9.2, -6.05], [8.83, -6.13], [5.02, -7.15], [1.27, -8.45], [-2.36, -9.95], [-5.92, -11.64], [-9.38, -13.56], [-12.23, -15.35], [-18.45, -10.12], [-17.46, -7.65], [-16.26, -4.08], [-15.21, -0.43], [-14.43, 3.34], [-13.91, 7.09], [-13.57, 10.87], [-13.58, 13.86], [-5.9, 16.36], [-3.71, 13.14], [-1.3, 9.99], [1.28, 7.03], [4.03, 4.26], [6.92, 1.69]] as P2[]).map(sh).reverse()
  const deck = ccw(DECK), RIM = 120.9, WALK = 119.9
  const rim = offset(deck, 0.3)
  sides(granite, deck, FLOOR, RIM)
  deck.forEach((a, i) => { const j = (i + 1) % deck.length; quad(granite, v(a, RIM), v(deck[j], RIM), v(rim[j], RIM), v(rim[i], RIM)) })
  sides(granite, rim, WALK, RIM, true); cap(slate, rim, WALK)
  // the core and the two stair heads
  const box = (r: P2[], z0: number, z1: number, parapet = 0) => {
    const q = ccw(r.map(sh))
    sides(granite, q, z0, z1)
    if (!parapet) { cap(granite, q, z1); return }
    const i = offset(q, 0.35)
    q.forEach((a, k) => { const j = (k + 1) % q.length; quad(granite, v(a, z1), v(q[j], z1), v(i[j], z1), v(i[k], z1)) })
    sides(granite, i, z1 - parapet, z1, true); cap(slate, i, z1 - parapet)
  }
  box([[-3.96, 4.68], [9.2, 1.99], [9.2, -8.4], [-6.02, -5.34]].map((p) => p as P2), FLOOR, 126.1, 0.7)
  box([[-9.3, 13.3], [-4.6, 13.1], [-4.8, 8.6], [-9.5, 8.8]], WALK, 123.1)
  box([[-11.6, 2.8], [-7.2, 2.6], [-7.6, -3.2], [-12, -3.0]], WALK, 123.0)

  // ---- the mast on the top step
  const M = sh([20.6, -5.8]), MT = 155
  if (!detail) beam(slate, v(M, 136), v(M, MT), 0.75)
  else {
    beam(slate, v(M, 136), v(M, MT - 1.4), 0.5); beam(slate, v(M, MT - 1.4), v(M, MT), 0.16)
    for (const [dx, dy] of [[-1.5, 1.6], [-1.5, -1.6], [1.4, 0]] as P2[]) beam(slate, v([M[0] + dx, M[1] + dy], 136), v(M, 139.6), 0.2)
    for (let i = 0; i < 7; i++) { // cross arms with upright aerials
      const z = 143.4 + i * 1.55, a = 0.3
      const arm: P2 = [Math.sin(a) * 1.15, Math.cos(a) * 1.15]
      beam(slate, v([M[0] - arm[0], M[1] - arm[1]], z), v([M[0] + arm[0], M[1] + arm[1]], z), 0.12)
      for (const s of [-1, 1]) beam(slate, v([M[0] + s * arm[0], M[1] + s * arm[1]], z - 0.1), v([M[0] + s * arm[0], M[1] + s * arm[1]], z + 0.75), 0.12)
    }
    for (const [dx, dy] of [[0.45, 0.2], [-0.35, 0.4], [-0.2, -0.45]] as P2[]) beam(slate, v([M[0] + dx, M[1] + dy], 146.6), v([M[0] + dx, M[1] + dy], 148.2), 0.36)
    drum(granite, [M[0] - 0.75, M[1] - 0.75, 143.0], [-0.7, -0.7, 0], 0.75, 0.5) // the dish
    beam(slate, v([M[0] - 0.75, M[1] - 0.75], 143.0), v(M, 143.0), 0.2)
  }
  // red obstruction lights: the mast and the ends of the tip
  const bead = (q: P2, z: number, r: number) => { if (detail) beam(red, v(q, z), v(q, z + 2 * r), 2 * r) }
  bead(M, MT - 0.02, 0.22)
  bead(lerp2(inner[ringAt(east, 0)], R[ringAt(east, 0)], 0.5), TIP - 0.05, 0.2)
  bead(lerp2(inner[ringAt(north, 0)], R[ringAt(north, 0)], 0.5), TIP - 0.05, 0.2)
  function ringAt(f: Face, i: number) { return R.findIndex((q) => Math.hypot(q[0] - f.P[i][0], q[1] - f.P[i][1]) < 1e-6) }

  if (detail) {
    // the cradle rails: a frame between the parapet and the deck, and two rails up the steps
    const RZ = 118.0, mid = offset(R, 2.6)
    const keep = R.map((q, i) => ring[i].t < 121 && q[0] < 4 - C[0])
    R.forEach((_, i) => {
      const j = (i + 1) % R.length
      if (!keep[i]) return
      if (dist(R[i], R[j]) > 1) beam(granite, v(inner[i], RZ), v(mid[i], RZ), 0.2)
      beam(granite, v(mid[i], FLOOR), v(mid[i], RZ), 0.16)
      if (keep[j]) beam(granite, v(mid[i], RZ), v(mid[j], RZ), 0.24)
    })
    for (const y of [0, 1.15]) {
      const p = ([[7.3, y - 10.25, FLOOR], [8.9, y - 9.9, 129.6], [13.1, y - 9, 132.75], [16.9, y - 8.1, 136.4], [18.5, y - 7.6, 138.6]] as V3[]).map((q) => [q[0] - C[0], q[1] - C[1], q[2]] as V3)
      for (let i = 1; i < p.length; i++) beam(granite, p[i - 1], p[i], 0.22, 0.3)
      beam(granite, [p[4][0], p[4][1], 136], p[4], 0.2)
    }
    // the davit at the north-west corner
    const D = sh([-14.3, 15.4])
    beam(granite, v(D, FLOOR), v(D, 124.6), 0.5)
    beam(granite, v([D[0] - 1.2, D[1] - 0.5], 124.9), v([D[0] + 6.2, D[1] + 2.7], 123.9), 0.4, 0.5)
    beam(slate, v([D[0] - 1.9, D[1] - 0.8], 124.9), v([D[0] - 0.7, D[1] - 0.3], 124.8), 0.9, 0.8)
  }

  // ---- the lobby between the tower and the MDR block
  {
    const q = ccw(LOBBY.map(sh)), H = 5.3
    if (!detail) { sides(win, q, 0, H - 0.6); sides(slate, q, H - 0.6, H); cap(slate, q, H) } else {
      const i = offset(q, 0.12)
      sides(slate, q, 0, LIFT + 0.6); sides(win, i, LIFT + 0.6, H - 0.6); sides(slate, q, H - 0.6, H); cap(slate, q, H)
      q.forEach((a, k) => { const j = (k + 1) % q.length; quad(slate, v(a, LIFT + 0.6), v(q[j], LIFT + 0.6), v(i[j], LIFT + 0.6), v(i[k], LIFT + 0.6)); quad(slate, v(i[k], H - 0.6), v(i[j], H - 0.6), v(q[j], H - 0.6), v(a, H - 0.6)) })
      q.forEach((a, k) => { const b = q[(k + 1) % 4], n = Math.round(dist(a, b) / 1.4); for (let m = 0; m < n; m++) { const o = lerp2(lerp2(a, b, m / n), [(q[0][0] + q[2][0]) / 2, (q[0][1] + q[2][1]) / 2], 0.03); beam(granite, v(o, LIFT + 0.55), v(o, H - 0.55), 0.14) } })
    }
  }
  // ---- the dark stone cube by the south-west door
  {
    const f = south, H = 3.9 + LIFT
    const a = at(f, 1, 0.35, 0, -0.1), b = at(f, 2, 0.9, 0, -0.1), n = [b[1] - a[1], a[0] - b[0]], l = Math.hypot(n[0], n[1]), o = 3
    const q: P2[] = ccw([[a[0], a[1]], [b[0], b[1]], [b[0] + (n[0] / l) * o, b[1] + (n[1] / l) * o], [a[0] + (n[0] / l) * o, a[1] + (n[1] / l) * o]])
    sides(slate, q, 0, H); cap(slate, q, H)
  }

  // ---- the signs
  /** Lays (u in metres along strips k0.., v up, w out) on a face. */
  const onFace = (f: Face, k0: number, z: number) => (u: number, vv: number, w: number): V3 => {
    let k = k0
    for (;;) { const l = dist(f.P[k], f.P[k + 1]); if (u <= l || k >= f.P.length - 2) return at(f, k, u / l, z + vv, w); u -= l; k++ }
  }
  const span = (f: Face, k0: number, k1: number) => { let s = 0; for (let k = k0; k < k1; k++) s += dist(f.P[k], f.P[k + 1]); return s }
  const mdr = (f: Face, k0: number) => {
    const z0 = 116.55, z1 = 120.45, W = span(f, k0, k0 + 3)
    for (let k = k0; k < k0 + 3; k++) {
      const s = 3 | (k === k0 ? 4 : 0) | (k === k0 + 2 ? 8 : 0)
      if (detail) plate(granite, f, k, 0, 1, z0 - 0.75, z1 + 0.75, -0.05, 0.12, s)
      plate(blue, f, k, 0, 1, z0, z1, 0.12, 0.24, s)
    }
    const put = onFace(f, k0, z0), px = W / 1410, py = (z1 - z0 - 0.2) / 560
    for (const g of MDR) {
      const poly = ccw(g.map(([x, y]) => [(x - 70) * px, 0.1 + (765 - y) * py] as P2)), D = detail ? 0.34 : 0.32
      for (const [a, b, c] of ears(poly)) white.tri(put(a[0], a[1], D), put(b[0], b[1], D), put(c[0], c[1], D))
      if (detail) poly.forEach((a, i) => { const b = poly[(i + 1) % poly.length]; white.quad(put(a[0], a[1], 0.2), put(b[0], b[1], 0.2), put(b[0], b[1], D), put(a[0], a[1], D)) })
    }
  }
  mdr(south, 6); mdr(north, 3)
  const eex = (f: Face) => {
    const k0 = detail ? 2 : 1, k1 = detail ? 8 : 4, z0 = 114.85, z1 = 118.0, W = span(f, k0, k1)
    for (let k = k0; k < k1; k++) plate(white, f, k, 0, 1, z0, z1, -0.05, 0.2, 3 | (k === k0 ? 4 : 0) | (k === k1 - 1 ? 8 : 0))
    const h = z1 - z0, put = onFace(f, k0, z0), place = (u: number, vv: number, w: number) => put(u, vv, 0.06 + w)
    const dark = new Pen()
    for (const c of [0.245, 0.465]) {
      const x = W * c, y = h * 0.47, rx = 0.78, ry = 0.82, p: Pt[] = [[x - rx, y], [x + rx, y]]
      const n = detail ? 14 : 6
      for (let i = 1; i <= n; i++) { const a = (i / n) * Math.PI * 1.78; p.push([x + rx * Math.cos(a), y + ry * Math.sin(a)]) }
      dark.paths.push(p)
    }
    const cx = W * 0.715, cy = h * 0.5
    dark.moveTo([W * 0.83, h * 0.9]).lineTo([cx + 0.12, cy]).lineTo([W * 0.83, h * 0.1])
    // cut the long strokes, so that they follow the face's folds
    const cut = (p: Pt[]): Pt[] => !detail ? p : p.flatMap((q, i) => { if (!i) return [q]; const o = p[i - 1], n = Math.ceil(Math.hypot(q[0] - o[0], q[1] - o[1]) / 0.45); return Array.from({ length: n }, (_, j): Pt => [o[0] + ((q[0] - o[0]) * (j + 1)) / n, o[1] + ((q[1] - o[1]) * (j + 1)) / n]) })
    strokes(slate, dark.paths.map(cut), { width: 0.36, depth: 0.4, figure: true, place })
    strokes(red, [cut([[W * 0.6, h * 0.9], [cx - 0.12, cy], [W * 0.6, h * 0.1]])], { width: 0.38, depth: 0.47, figure: true, place })
  }
  eex(sw); eex(nw)

  const mats: { part: Part; material: MaterialSpec }[] = [
    { part: granite, material: finish('stone-granite', 0xd2d3d1) },
    { part: slate, material: finish('slate-glazing', 0x566874, 0.6) },
    { part: win, material: PALETTE.window },
    { part: blue, material: finish('neon-mdr-blue', 0x2f74c4) },
    { part: white, material: finish('neon-white', 0xf4f1ea) },
    { part: red, material: finish('neon-red', 0xe8705a) },
  ]
  return mats.filter((m) => m.part.triangles > 0)
}

/** The channel's own letterforms, traced from the sign on the south face in p2 (pixels, y down). */
const MDR: P2[][] = [
  [[70, 338], [205, 338], [213, 372], [240, 348], [285, 332], [330, 332], [370, 350], [400, 385], [430, 352], [470, 332], [520, 332], [560, 352], [585, 400], [607, 500], [583, 497], [560, 430], [535, 390], [500, 375], [460, 378], [425, 405], [385, 462], [372, 425], [340, 385], [305, 372], [265, 378], [230, 405], [200, 460], [180, 510], [148, 575], [140, 545], [140, 392], [70, 386]],
  [[805, 208], [942, 208], [942, 510], [920, 508], [890, 440], [860, 400], [820, 378], [775, 375], [735, 395], [715, 430], [705, 490], [703, 565], [620, 565], [620, 490], [635, 430], [660, 385], [700, 345], [745, 325], [795, 322], [840, 335], [875, 358], [875, 265], [862, 246], [810, 243]],
  [[950, 340], [1088, 340], [1092, 390], [1120, 350], [1160, 328], [1205, 322], [1240, 338], [1262, 375], [1265, 425], [1250, 460], [1215, 478], [1185, 462], [1170, 430], [1175, 395], [1195, 380], [1160, 378], [1125, 400], [1095, 440], [1070, 510], [1035, 578], [1028, 550], [1028, 395], [962, 390]],
]

const dist = (a: P2, b: P2) => Math.hypot(a[0] - b[0], a[1] - b[1])
const area = (r: P2[]) => r.reduce((s, a, i) => { const b = r[(i + 1) % r.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0) / 2
const ccw = (r: P2[]): P2[] => (area(r) > 0 ? r : [...r].reverse())
/** A ring moved inwards by d (outwards when negative), corners mitred. */
function offset(r: P2[], d: number): P2[] {
  return r.map((p, i) => {
    const a = r[(i + r.length - 1) % r.length], b = r[(i + 1) % r.length]
    const u: P2 = [(p[0] - a[0]) / dist(a, p), (p[1] - a[1]) / dist(a, p)], w: P2 = [(b[0] - p[0]) / dist(b, p), (b[1] - p[1]) / dist(b, p)]
    const n: P2 = [-(u[1] + w[1]), u[0] + w[0]], k = d / (n[0] * -u[1] + n[1] * u[0])
    return [p[0] + n[0] * k, p[1] + n[1] * k]
  })
}
/** How far east a point lies of the step line's south end: the step lines lean 0.12 m east per metre north. */
const past = (q: P2) => q[0] - 0.12 * (q[1] + 9.5 + C[1])
/** The part of a ring east of the step line at x. */
function clip(r: P2[], x: number): P2[] {
  const o: P2[] = []
  r.forEach((a, i) => {
    const b = r[(i + 1) % r.length], u = past(a) - x, w = past(b) - x
    if (u >= 0) o.push(a)
    if (u >= 0 !== w >= 0) { const t = u / (u - w); o.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]) }
  })
  return o
}
/** Triangles of a simple counter-clockwise polygon, by cutting ears. */
function ears(ring: P2[]): [P2, P2, P2][] {
  const q = [...ring], out: [P2, P2, P2][] = []
  const x = (a: P2, b: P2, c: P2) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  while (q.length > 3) {
    let done = false
    for (let i = 0; i < q.length && !done; i++) {
      const a = q[(i + q.length - 1) % q.length], b = q[i], c = q[(i + 1) % q.length]
      if (x(a, b, c) <= 1e-9) { if (Math.abs(x(a, b, c)) <= 1e-9) { q.splice(i, 1); done = true } continue }
      if (q.some((p) => p !== a && p !== b && p !== c && x(a, b, p) >= -1e-9 && x(b, c, p) >= -1e-9 && x(c, a, p) >= -1e-9)) continue
      out.push([a, b, c]); q.splice(i, 1); done = true
    }
    if (!done) throw new Error('polygon is not simple')
  }
  out.push([q[0], q[1], q[2]])
  return out
}
/** A short round drum along a level direction. */
function drum(p: Part, at: V3, dir: V3, r: number, h: number) {
  const l = Math.hypot(dir[0], dir[1]), d: V3 = [dir[0] / l, dir[1] / l, 0], s: V3 = [d[1], -d[0], 0], n = 12
  const q = (i: number, w: number): V3 => { const a = (i / n) * 2 * Math.PI; return [at[0] + s[0] * r * Math.cos(a) + d[0] * w, at[1] + s[1] * r * Math.cos(a) + d[1] * w, at[2] + r * Math.sin(a)] }
  const f: V3[] = [], b: V3[] = []
  for (let i = 0; i < n; i++) { p.quad(q(i, 0), q(i, h), q(i + 1, h), q(i + 1, 0)); f.push(q(i, h)); b.push(q(i, 0)) }
  for (let i = 1; i + 1 < n; i++) { p.tri(f[0], f[i + 1], f[i]); p.tri(b[0], b[i], b[i + 1]) }
}

if (import.meta.main) {
  mkdirSync('models', { recursive: true })
  for (const [detail, maxTris, maxBytes] of [[false, 6200, 238e3], [true, 38000, 1.42e6]] as [boolean, number, number][]) {
    const parts = build(detail), tris = () => parts.reduce((s, p) => s + p.part.triangles, 0)
    const before = tris(), added = process.env.DRAFT ? 0 : closeUp(parts, roomFor(before, maxTris, writeGlb(ID, parts).length, maxBytes))
    const glb = writeGlb(ID, parts, { license: 'CC0-1.0' })
    writeFileSync(`models/${ID}${detail ? '.detail' : ''}.glb`, glb)
    console.log(detail ? 'detail' : 'low', tris(), 'triangles,', added, 'closing,', glb.length, 'bytes')
  }
  const lat = 51.337961 + C[1] / 111250, lng = 12.379073 + C[0] / 69645
  console.log('anchor', lng.toFixed(6), lat.toFixed(6), C)
}
