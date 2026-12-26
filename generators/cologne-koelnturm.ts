/**
 * KölnTurm, MediaPark, Köln: procedural, CC0-1.0.
 * bun generators/cologne-koelnturm.ts
 *
 * Jean Nouvel's office tower with Kohl & Kohl (1999-2001). Three glass volumes
 * that slide past each other: the tower, a slab half a metre off its line round
 * the north and west sides up to 105 m, and an L-shaped low wing turned 14
 * degrees, whose south end hangs two storeys above the square. The outer glass
 * of the tower and of the wing's south end is printed with clouds, a pale
 * "bubble" high on the south side and the cathedral's twin spires, a slice of
 * the picture repeated on every storey, so it reads as pale and dark bands.
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 5.9 (the tower's
 * axis in OSM). Origin 6.94303 50.94806. y = 0 is the paving round the tower,
 * 50.1 m a.s.l. The map's terrain is flat here within 0.2 m, so there is no
 * LIFT; a plain 0.25 m plinth takes up the rest.
 *
 * The low wing IS part of the building: it is in the OSM outline, shares the
 * tower's floor lines, glass and print, and opens into it (photos g, f, h).
 * The hotel west of it (way/252267628 with its parts) and KOMED to the north
 * stand apart and are not modelled.
 *
 * Published (https://de.wikipedia.org/wiki/K%C3%B6lnTurm): 148.1 m to the roof,
 * 165.48 m with the mast, 43 storeys.
 * Measured:
 * - plan: OSM way/23113718 and its parts, checked on the NRW orthophoto;
 * - heights: NRW surface model: tower roof 147.4, parapet 148.3, slab roof 104.2,
 *   parapet 105, wing roof 29.3, coping 30.2, roof house 150.7, mast 165.3, portal
 *   8.45. OSM gives the wing 47 m and its overhang 12 m: both are wrong, the
 *   surface model and photo h have 30.2 and 8.6;
 * - storeys: photo h rectified with a camera fitted to 11 known corners (0.5-6 px):
 *   41 storeys of 3.38 m over two tall ones to 8.75 m, 43 in all as published;
 *   17 bays a side on the tower;
 * - the print: read storey by storey off the same rectified view (south and east
 *   sides, wing) and off photo l (north and west sides above the slab).
 * Simplified on purpose: every storey's print is one pale edge hanging from the
 * top and one standing on the floor line. Small clouds in mid-pane, the
 * fighter-jet shapes in the bubble, the photographic brickwork and the soft
 * print edges are left out. The print's north side is in shade on its only
 * photo and is a rough reading.
 * Estimated: bay counts of the slab (21) and of the wing's long side (26); the
 * depth of glass behind the floor bands (0.16 m); roof plant sizes.
 * Invented within a photographed pattern: which panes are lit at night.
 * No open photo shows the foot of the wing's west side (the hotel hides it); it
 * repeats the storeys above.
 * Left out: the free-standing "8", flags and planters on the square, Heinz
 * Mack's light installation (2022, temporary) and the green lamps in the 2016
 * dusk photo, of which nothing shows that they are still there.
 *
 * Night: photo m: single runs of lit offices, a red light on the mast. Only the
 * `window` panes glow; the others are `glass` in nearly the same colour.
 *
 * Sources: OpenStreetMap (ODbL); Geobasis NRW surface model, bare earth and
 * orthophoto, dl-de/zero-2-0 (https://www.wcs.nrw.de/geobasis/wcs_nw_dom,
 * https://www.wcs.nrw.de/geobasis/wcs_nw_dgm, https://www.wms.nrw.de/geobasis/wms_nw_dop).
 * Photos (Wikimedia Commons, https://commons.wikimedia.org/wiki/File:...):
 * a 2020-04-21-Mediapark_Drone-0504.jpg, b ..._Drone-0518.jpg, d ..._Drone-0508.jpg,
 *   i ..._Drone-002.jpg, Superbass, CC BY-SA 4.0 (east and north-east, from the air)
 * c Cologne_Germany_KölnTurm-01.jpg, CEphoto, Uwe Aranas, CC BY-SA 3.0 (south-east)
 * e Mediapark_KölnTurm_(0508-10).jpg, Raimond Spekking, CC BY-SA 3.0 (south)
 * f MediaPark_Köln_with_Kölnturm.jpg, Robert von Oliva, CC0 (south, the base)
 * g 14-02-16_MediaPark_Cologne_27.jpg, Achim Raschka, CC BY-SA 4.0 (south, from below)
 * h Mediapark_(Köln)_jm26123.jpg, joergens.mi, CC BY-SA 3.0 (south-east, the print)
 * j MediaPark_und_KölnTurm-4293.jpg, Raimond Spekking, CC BY-SA 4.0 (east)
 * l MediaPark_mit_KölnTurm-0612.jpg, Raimond Spekking, CC BY-SA 4.0 (north-west, from the air)
 * m Colonius_und_KölnTurm_in_der_Abenddämmerung-2036.jpg, Raimond Spekking, CC BY-SA 4.0 (dusk)
 * Look-only: none.
 */
import { Part, writeGlb, cross, sub, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'
import { closeUp, roomFor } from './close-backs'

const ID = 'cologne-koelnturm'
type P2 = [number, number]
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const UP: V3 = [0, 0, 1], DOWN: V3 = [0, 0, -1]

/** A flat convex polygon turned to face `n`. */
function face(p: Part, q: V3[], n: V3) {
  for (let k = 1; k + 1 < q.length; k++) {
    const c = cross(sub(q[k], q[0]), sub(q[k + 1], q[0]))
    if (Math.hypot(...c) < 1e-5) continue
    if (dot(c, n) < 0) p.tri(q[0], q[k + 1], q[k]); else p.tri(q[0], q[k], q[k + 1])
  }
}
/** An upright prism over a convex plan. */
function prism(p: Part, q: P2[], z0: number, z1: number, top = true, bottom = true) {
  const c = q.reduce((s, v) => [s[0] + v[0] / q.length, s[1] + v[1] / q.length] as P2, [0, 0] as P2)
  q.forEach((a, i) => {
    const b = q[(i + 1) % q.length], m: V3 = [(a[0] + b[0]) / 2 - c[0], (a[1] + b[1]) / 2 - c[1], 0], n: V3 = [b[1] - a[1], a[0] - b[0], 0]
    face(p, [[...a, z0], [...b, z0], [...b, z1], [...a, z1]], dot(n, m) < 0 ? [-n[0], -n[1], 0] : n)
  })
  if (top) face(p, q.map((v) => [...v, z1] as V3), UP)
  if (bottom) face(p, q.map((v) => [...v, z0] as V3), DOWN)
}
const rect = (x0: number, x1: number, y0: number, y1: number): P2[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
/** Clip a convex polygon in (s, z) to the side of the line where a*s + b*z <= c. */
function clip(q: P2[], a: number, b: number, c: number): P2[] {
  const o: P2[] = [], f = (p: P2) => a * p[0] + b * p[1] - c
  q.forEach((p, i) => {
    const r = q[(i + 1) % q.length], u = f(p), v = f(r)
    if (u <= 0) o.push(p)
    if (u * v < 0) { const t = u / (u - v); o.push([p[0] + (r[0] - p[0]) * t, p[1] + (r[1] - p[1]) * t]) }
  })
  return o
}
const area = (q: P2[]) => Math.abs(q.reduce((s, a, i) => { const b = q[(i + 1) % q.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0)) / 2

// ── Heights ──
const Z = (k: number) => (k <= -2 ? 0.25 : k === -1 ? 4.4 : 8.75 + 3.38 * k)
const TOP = 148.3, MID = 105, LOW = 30.2

// ── The print: one digit per bay edge, tenths of a storey, at key storeys; [storey, hanging, standing] ──
type Print = [number, string, string][]
const SOUTH: Print = [
  [40, '444400000000000002', '110000000233333334'], [37, '344400000000000003', '211000000033333333'], [36, '344400000000000003', '321122000033333334'],
  [33, '342200000000000003', '332333200033333334'], [31, '200000000000000004', '333333000002333334'], [29, '200000000003333334', '333333000000333334'],
  [28, '223322000022233333', '222222334320333333'], [27, '333322000003333333', '220000788870022333'], [26, '221000555554022333', '000000555554003333'],
  [25, '100000555554033333', '000000555554003333'], [24, '000000555554333333', '000000555554000022'], [23, '000000576653222222', '000000000022000233'],
  [22, '000000001332000222', '221110000022000023'], [18, '000000001332000233', '333331000011001333'], [14, '000000000033200233', '333333100000013333'],
  [12, '100000000032001334', '333333200000013334'], [11, '333320000000022333', '333333200000013333'], [8, '333333200000023333', '333333200000001223'],
  [6, '444444200000002333', '333333200000001110'], [5, '000000000000000011', '000000022100000000'], [4, '000000000000000000', '000000044430000000'],
  [3, '000000022200000000', '000000033320000000'], [2, '000000044430000000', '000000022220000000'], [1, '000000044420000000', '000000033200000000'], [0, '000000033320000000', '000000000000000000'],
]
const EAST: Print = [
  [40, '444432123100002333', '333100000000022233'], [38, '333321332000001223', '333100000000012233'], [36, '333321221000000123', '222100000000022333'],
  [34, '333331220000000122', '110000000000123333'], [32, '333332210000000000', '000000000022233333'], [29, '333321000000000000', '000000000112333333'],
  [28, '222211000000022333', '000000000122222333'], [27, '000000000000033333', '000023333333333333'], [26, '000000000033333333', '000023333323333320'],
  [25, '000233333333333333', '000003333320000000'], [24, '000033333333333320', '110000333320000000'], [23, '100003333330023330', '100000023330000012'],
  [21, '100000033330000000', '210000000000000022'], [18, '100000002333000000', '222100111000000022'], [14, '000000002333000000', '332212110000000123'],
  [12, '221001100110000023', '332211110000001222'], [11, '222111222100000133', '333322222100012333'], [9, '322222222100000233', '333333333200013333'],
  [7, '333333333210012333', '222333333331233333'], [6, '222222222222012333', '011333333332233333'], [5, '022233333332022333', '002333333333333333'],
  [4, '022233333322222233', '002333333333333333'], [3, '011333333333333333', '001233333333333333'], [2, '011333333332333333', '000222222222333330'],
  [1, '001333333333333332', '000111111111222111'], [0, '000222222222333332', '000111100000011110'],
]
const NORTH: Print = [[40, '333200000022221000', '221100000033330000'], [34, '222100000022220000', '333322000022220000'], [28, '111100000033320000', '333332000011110000']]
const WEST: Print = [[40, '877741000000000001', '000000000000011222'], [34, '777752100000000000', '111100000001223333'], [29, '444443100000000000', '000000000001233333']]
const WING: Print = [[5, '0000000000000', '0000000000000'], [4, '0000000000000', '0000000001222'], [3, '4444000000000', '3333200022223'], [2, '3333200033334', '3333300022224'], [1, '4444200022224', '2222200000004'], [0, '3333200002224', '2222000000003']]
const WINGEND: Print = [[5, '0000', '0000'], [4, '0000', '0000'], [3, '3333', '2222'], [0, '3333', '2222']]
/** The slab's plain storeys: a pale spandrel across each floor line. */
const PLAIN: Print = [[40, '11', '33']]
const CLEAR: Print = [[40, '00', '00']]

// ── The cathedral in the print, metres along the side: [bottom from, to, top from, to] per storey ──
type Dark = Record<number, number[][]>
const spires = (a: number, b: number): number[][] => [5.5, 7.66].map((c) => [c - a, c + a, c - b, c + b])
const CATHEDRAL: Dark = {
  13: spires(0.16, 0.06), 12: spires(0.22, 0.08), 11: spires(0.32, 0.1), 10: spires(0.38, 0.12), 9: spires(0.44, 0.15), 8: spires(0.5, 0.18), 7: spires(0.72, 0.25), 6: spires(1.06, 0.35),
  5: [[4.4, 6.6, 5.05, 5.95], [6.6, 9.2, 7.2, 8.1]], 4: [[4.4, 6.75, 4.85, 6.25], [6.75, 9.2, 7.1, 8.6]], 3: [[4.35, 9.25, 4.35, 9.25]], 2: [[4.35, 10.6, 4.35, 9.25]], 1: [[4.3, 12.2, 4.3, 12.0]], 0: [[4.2, 12.3, 4.2, 12.3]],
}
const MARTIN: Dark = { 4: [[13.35, 14.05, 13.6, 13.8]], 3: [[12.2, 15.1, 13.1, 14.3]], 2: [[12.2, 15.1, 13.1, 14.3]], 1: [[12.2, 15.1, 13.1, 14.3]], 0: [[12.2, 15.1, 12.2, 15.1]] }

function profile(print: Print, k: number): [number[], number[]] {
  let i = print.findIndex((r) => r[0] <= k)
  if (i < 0) i = print.length - 1
  const lo = print[i], hi = print[Math.max(0, i - 1)], t = hi[0] === lo[0] ? 0 : Math.min(1, Math.max(0, (k - lo[0]) / (hi[0] - lo[0])))
  const mix = (a: string, b: string) => [...a].map((c, j) => (Number(c) + (Number(b[j]) - Number(c)) * t) / 10)
  return [mix(lo[1], hi[1]), mix(lo[2], hi[2])]
}

function build(hi: boolean): { part: Part; material: MaterialSpec }[] {
  const glass = new Part(), lit = new Part(), pale = new Part(), metal = new Part(), dark = new Part(), neon = new Part()
  let seed = 77
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  // the floor band stands in front, the upright bars half-way back, the glass behind them
  const SHEET = hi ? 0.49 : 0.4, PANE = hi ? 0.16 : 0.3, BAR = hi ? 0.07 : 0.15, BAND = hi ? 0.34 : 0.5

  /** Outer corners that carry a bar, from storey k up. */
  const CORNERS = [[-6.4, -12.6, -2], [16.11, -12.6, -2], [16.11, 10.03, -2], [-6.4, 10.03, 28], [15.5, 16.15, -2], [-12.6, 16.15, 6], [-12.6, -12.04, 6], [-12.03, -20, 0], [3.65, -16.24, 0], [-4.88, 19.21, -2], [-20.58, 15.41, -2], [-14.05, -11.62, -2]]

  /**
   * A glass side from a to b (outside on the right), between floor lines k0 and k1.
   * The low model draws two storeys as one.
   */
  function side(a: P2, b: P2, k0: number, k1: number, bays: number, print: Print, art: Dark = {}, share = 0.15) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), d: P2 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: V3 = [d[1], -d[0], 0]
    const at = (s: number, z: number, inset: number): V3 => [a[0] + d[0] * s - n[0] * inset, a[1] + d[1] * s - n[1] * inset, z]
    const ks: number[] = []
    for (let k = k0; k <= k1; k++) if (hi || k === k0 || k === k1 || k < 0 || k % 2 !== 0) ks.push(k)
    // panes stop just inside the corner bars, so that none sticks out past the neighbouring side
    const outer = (c: P2) => CORNERS.some(([x, y, k]) => k0 >= k && Math.hypot(x - c[0], y - c[1]) < 0.01), g = BAR + 0.03, g2 = SHEET * 0.8
    const e = outer(a) ? g : 0, f = L - (outer(b) ? g : 0)
    // in an inner corner the dark sheet runs on behind the neighbouring side, or daylight shows between the two
    const on = (c: P2) => (outer(c) ? g2 : Math.hypot(c[0] + 12.6, c[1] + 12.04) < 0.01 ? -0.1 : -0.7), e2 = on(a), f2 = L - on(b)
    const put = (p: Part, whole: P2[]) => { const q = clip(clip(whole, -1, 0, -e), 1, 0, f); if (q.length > 2 && area(q) > 0.004) face(p, q.map(([s, z]) => at(s, z, PANE)), n) }
    // a dark sheet behind the panes, so that no hairline between two tones shows daylight
    face(glass, [at(e2, Z(k0), SHEET), at(f2, Z(k0), SHEET), at(f2, Z(k1), SHEET), at(e2, Z(k1), SHEET)], n)
    for (let i = 0; i + 1 < ks.length; i++) {
      const k = ks[i], z0 = Z(k) + BAND / 2 - 0.02, z1 = Z(ks[i + 1]) - BAND / 2 + 0.02, H = z1 - z0
      const [T, B] = k < 0 ? profile(CLEAR, 0) : profile(print, ks[i + 1] - k > 1 ? k + 0.5 : k), m = T.length - 1
      for (let j = 0; j <= m; j++) if (T[j] + B[j] > 0.94) { const f = T[j] / (T[j] + B[j]); T[j] = f; B[j] = 1 - f }
      // keep only the bay edges where the outline bends
      const keep = [0]
      for (let j = 1; j < m; j++) {
        const l = keep[keep.length - 1]; let bend = false
        for (let q = l + 1; q <= j; q++) for (const X of [T, B]) if (Math.abs(X[l] + ((X[j + 1] - X[l]) * (q - l)) / (j + 1 - l) - X[q]) > (hi ? 0.035 : 0.09)) bend = true
        if (bend) keep.push(j)
      }
      keep.push(m)
      const list = art[k] ?? [], up = art[ks[i + 1] - 1] ?? list
      const cuts = list.map((c, j) => (up.length === list.length ? [c[0], c[1], up[j][2], up[j][3]] : c)).filter((c) => hi || c[1] - c[0] > 0.8)
      /** Everything beside the dark figures. */
      const beside = (p: Part, q: P2[]) => {
        let rest = q
        for (const [b0, b1, t0, t1] of cuts) {
          const l = (t0 - b0) / H, r = (t1 - b1) / H
          put(p, clip(rest, 1, -l, b0 - l * z0))
          rest = clip(rest, -1, r, -(b1 - r * z0))
          if (rest.length < 3) return
        }
        put(p, rest)
      }
      for (const [b0, b1, t0, t1] of cuts) put(dark, [[b0, z0], [b1, z0], [t1, z1], [t0, z1]])
      // offices are lit in runs of four bays or so
      const runs = Math.max(1, Math.round(bays / 4.3)), on = Array.from({ length: runs }, () => rnd() < share)
      for (let j = 0; j + 1 < keep.length; j++) {
        const u = keep[j], v = keep[j + 1], s0 = (L * u) / m, s1 = (L * v) / m
        if (T[u] + T[v] > 0.02) beside(pale, [[s0, z1 - T[u] * H], [s1, z1 - T[v] * H], [s1, z1], [s0, z1]])
        if (B[u] + B[v] > 0.02) beside(pale, [[s0, z0], [s1, z0], [s1, z0 + B[v] * H], [s0, z0 + B[u] * H]])
        const mid: P2[] = [[s0, z0 + B[u] * H], [s1, z0 + B[v] * H], [s1, z1 - T[v] * H], [s0, z1 - T[u] * H]]
        for (let r = 0; r < runs; ) {
          let e = r + 1
          while (e < runs && on[e] === on[r]) e++
          beside(on[r] ? lit : glass, clip(clip(mid, -1, 0, (-L * r) / runs), 1, 0, (L * e) / runs))
          r = e
        }
      }
    }
    // floor bands
    for (const k of ks) {
      const z0 = k === -2 ? 0 : Z(k) - BAND / 2, z1 = Z(k) + BAND / 2, back = PANE + 0.02
      face(metal, [at(0, z0, 0), at(L, z0, 0), at(L, z1, 0), at(0, z1, 0)], n)
      face(metal, [at(0, z1, 0), at(L, z1, 0), at(L, z1, back), at(0, z1, back)], UP)
      if (k > -2) face(metal, [at(0, z0, 0), at(L, z0, 0), at(L, z0, back), at(0, z0, back)], DOWN)
    }
    // upright bars
    const N = hi ? bays : Math.max(1, Math.round(bays / 2.4)), w = hi ? 0.06 : 0.13
    for (let i = 1; i < N; i++) {
      const s = (L * i) / N, z0 = Z(k0), z1 = Z(k1), b1 = PANE + 0.02
      face(pale, [at(s - w, z0, BAR), at(s + w, z0, BAR), at(s + w, z1, BAR), at(s - w, z1, BAR)], n)
      face(pale, [at(s - w, z0, BAR), at(s - w, z0, b1), at(s - w, z1, b1), at(s - w, z1, BAR)], [-d[0], -d[1], 0])
      face(pale, [at(s + w, z0, BAR), at(s + w, z0, b1), at(s + w, z1, b1), at(s + w, z1, BAR)], [d[0], d[1], 0])
    }
  }
  /** A bar that closes an outer corner, behind the floor bands; (ix, iy) points into the building. */
  function corner(c: P2, ix: number, iy: number, k0: number, k1: number) {
    const w = hi ? 0.3 : 0.45, q: P2 = [c[0] + ix * BAR, c[1] + iy * BAR]
    prism(pale, [q, [q[0] + ix * w, q[1]], [q[0] + ix * w, q[1] + iy * w], [q[0], q[1] + iy * w]], k0 === -2 ? 0 : Z(k0) - 0.1, Z(k1), false, false)
  }
  /** Parapet over the top floor line: a pale glass strip under a metal coping, and the coping's inner side down to the roof. */
  function parapet(ring: P2[], k: number, top: number, roof: number, wide: number, strip: Part) {
    const c = ring.reduce((s, v) => [s[0] + v[0] / ring.length, s[1] + v[1] / ring.length] as P2, [0, 0] as P2)
    const off = (m: number) => ring.map((v, i) => { // the ring moved inwards by m
      const p = ring[(i + ring.length - 1) % ring.length], q = ring[(i + 1) % ring.length]
      const e = Math.hypot(v[0] - p[0], v[1] - p[1]), f = Math.hypot(q[0] - v[0], q[1] - v[1])
      const n1 = [-(v[1] - p[1]) / e, (v[0] - p[0]) / e], n2 = [-(q[1] - v[1]) / f, (q[0] - v[0]) / f], g = 1 + n1[0] * n2[0] + n1[1] * n2[1]
      return [v[0] + (m * (n1[0] + n2[0])) / g, v[1] + (m * (n1[1] + n2[1])) / g] as P2
    })
    const A = ring, P = off(PANE), I = off(wide), z = top - (hi ? 0.28 : 0.4)
    ring.forEach((_, i) => {
      const j = (i + 1) % ring.length, n: V3 = [A[j][1] - A[i][1], A[i][0] - A[j][0], 0], m: V3 = [-n[0], -n[1], 0]
      face(strip, [[...P[i], Z(k)], [...P[j], Z(k)], [...P[j], z], [...P[i], z]], n)
      face(metal, [[...A[i], z], [...A[j], z], [...A[j], top], [...A[i], top]], n)
      face(metal, [[...A[i], z], [...A[j], z], [...P[j], z], [...P[i], z]], DOWN)
      face(metal, [[...A[i], top], [...A[j], top], [...I[j], top], [...I[i], top]], UP)
      face(metal, [[...I[i], roof], [...I[j], roof], [...I[j], top], [...I[i], top]], m)
      // upright bars across the strip
      const L = Math.hypot(n[0], n[1]), N = hi ? Math.round(L / 1.33) : 0, d = [(A[j][0] - A[i][0]) / L, (A[j][1] - A[i][1]) / L], o = [n[0] / L, n[1] / L]
      for (let q = 1; q < N; q++) { const s = (L * q) / N, x = A[i][0] + d[0] * s - o[0] * (BAR + 0.06), y = A[i][1] + d[1] * s - o[1] * (BAR + 0.06)
        prism(metal, [[x - d[0] * 0.06 - o[0] * 0.06, y - d[1] * 0.06 - o[1] * 0.06], [x + d[0] * 0.06 - o[0] * 0.06, y + d[1] * 0.06 - o[1] * 0.06], [x + d[0] * 0.06 + o[0] * 0.06, y + d[1] * 0.06 + o[1] * 0.06], [x - d[0] * 0.06 + o[0] * 0.06, y - d[1] * 0.06 + o[1] * 0.06]], Z(k), z, false, false) }
    })
    void c
    face(metal, I.map((v) => [...v, roof] as V3), UP)
  }

  // ── The tower ──
  const X0 = -6.4, X1 = 16.11, Y0 = -12.6, Y1 = 10.03
  side([X0, Y0], [X1, Y0], -2, 41, 17, SOUTH)
  side([X1, Y0], [X1, Y1], -2, 41, 17, EAST, CATHEDRAL)
  side([X1, Y1], [X0, Y1], 28, 41, 17, NORTH)
  side([X0, Y1], [X0, Y0], 28, 41, 17, WEST)
  corner([X1, Y0], -1, 1, -2, 41)
  corner([X1, Y1], -1, -1, -2, 41)
  corner([X0, Y1], 1, -1, 28, 41)
  corner([X0, Y0], 1, 1, -2, 41)
  parapet([[X0, Y0], [X1, Y0], [X1, Y1], [X0, Y1]], 41, TOP, 147.1, 0.7, pale)

  // the tower's east side stands 0.6 m proud of the slab: its return
  prism(metal, rect(15.3, X1, Y1 - BAR - 0.12, Y1), 0, Z(28), false, false)
  // and its south-west corner stands 0.56 m in front of the slab
  prism(glass, rect(X0 + PANE, X0 + 1, Y0 + 0.45, -11.4), 0, Z(28), false, false)
  for (let k = -1; k < 28; k++) if (hi || k % 2 !== 0) face(metal, [[X0, Y0, Z(k) - BAND / 2], [X0, Y0 + 0.4, Z(k) - BAND / 2], [X0, Y0 + 0.4, Z(k) + BAND / 2], [X0, Y0, Z(k) + BAND / 2]], [-1, 0, 0])

  // ── The slab round its north and west sides ──
  const S0 = -12.6, S1 = 15.5, T0 = -12.04, T1 = 16.15
  side([S1, Y1 - 0.4], [S1, T1], -2, 28, 5, PLAIN)
  side([S1, T1], [-4.09, T1], -2, 6, 15, PLAIN)
  side([S1, T1], [S0, T1], 6, 28, 21, PLAIN)
  side([S0, T1], [S0, T0], 6, 28, 21, PLAIN)
  side([S0, T0], [X0 + 0.4, T0], 6, 28, 5, PLAIN)
  corner([S1, T1], -1, -1, -2, 28)
  corner([S0, T1], 1, -1, 6, 28)
  corner([S0, T0], 1, 1, 6, 28)
  {
    // its parapet, an L open towards the tower
    const roof = 104.2, z = MID - 0.4, w = 0.7
    const out: P2[] = [[S1, Y1 - 0.1], [S1, T1], [S0, T1], [S0, T0], [X0 + 0.1, T0]], inn: P2[] = [[S1 - w, Y1 - 0.1], [S1 - w, T1 - w], [S0 + w, T1 - w], [S0 + w, T0 + w], [X0 + 0.1, T0 + w]]
    for (let i = 0; i < 4; i++) {
      const [a, b, c, d] = [out[i], out[i + 1], inn[i + 1], inn[i]], n: V3 = [b[1] - a[1], a[0] - b[0], 0]
      const P = [[S1 - PANE, Y1 - 0.1], [S1 - PANE, T1 - PANE], [S0 + PANE, T1 - PANE], [S0 + PANE, T0 + PANE], [X0 + 0.1, T0 + PANE]] as P2[]
      face(pale, [[...P[i], Z(28)], [...P[i + 1], Z(28)], [...P[i + 1], z], [...P[i], z]], n)
      face(metal, [[...a, z], [...b, z], [...b, MID], [...a, MID]], n)
      face(metal, [[...a, z], [...b, z], [...c, z], [...d, z]], DOWN)
      face(metal, [[...a, MID], [...b, MID], [...c, MID], [...d, MID]], UP)
      face(metal, [[...d, roof], [...c, roof], [...c, MID], [...d, MID]], [-n[0], -n[1], 0])
    }
    face(metal, [[inn[2][0], inn[2][1], roof], [X0 + 0.3, inn[2][1], roof], [X0 + 0.3, inn[3][1], roof], [inn[3][0], inn[3][1], roof]], UP)
    face(metal, [[X0 + 0.3, inn[1][1], roof], [inn[1][0], inn[1][1], roof], [inn[1][0], Y1 - 0.3, roof], [X0 + 0.3, Y1 - 0.3, roof]], UP)
    // the window-cleaning crane on the north side (orthophoto) and the short aerials that photo c shows
    prism(metal, rect(-1.6, 0.6, 12.2, 13.8), roof - 0.05, roof + 1.7)
    if (hi) {
      prism(metal, rect(0.5, 5.2, 12.8, 13.1), roof + 1.2, roof + 1.5)
      for (let i = 0; i < 5; i++) { prism(dark, rect(S1 - 0.45, S1 - 0.3, 11 + i * 1.05, 11.15 + i * 1.05), MID - 0.1, MID + 1.5); prism(dark, rect(S0 + 0.8 + i * 1.05, S0 + 0.95 + i * 1.05, T0 + 0.25, T0 + 0.4), MID - 0.1, MID + 1.5) }
    }
  }

  // ── The low wing: its south end hangs over the square ──
  const W: P2[] = [[-12.03, -20], [3.65, -16.24], [2.82, -12.45], [-4.09, 16.14], [-4.88, 19.21], [-20.58, 15.41]], E1: P2 = [-14.05, -11.62]
  side(W[0], W[1], 0, 6, 12, WING, MARTIN)
  side(W[1], W[2], 0, 6, 3, WINGEND)
  side(W[3], W[4], -2, 6, 2, CLEAR)
  side(W[4], W[5], -2, 6, 12, CLEAR)
  side(W[5], E1, -2, 0, 20, CLEAR)
  side(W[5], W[0], 0, 6, 26, CLEAR)
  side(E1, [S0, T0], -2, 0, 1, CLEAR)
  side([S0, T0], [X0, T0], -2, 0, 5, CLEAR)
  {
    // corner bars of the turned plan
    const post = (c: P2, k0: number, far: P2, top = 6) => { const l = Math.hypot(far[0] - c[0], far[1] - c[1]), u: P2 = [(far[0] - c[0]) / l, (far[1] - c[1]) / l], v: P2 = [-u[1], u[0]], r = hi ? 0.14 : 0.22, q: P2 = [c[0] + u[0] * (BAR * 1.42 + r), c[1] + u[1] * (BAR * 1.42 + r)]
      prism(pale, [[q[0] - u[0] * r, q[1] - u[1] * r], [q[0] + v[0] * r, q[1] + v[1] * r], [q[0] + u[0] * r, q[1] + u[1] * r], [q[0] - v[0] * r, q[1] - v[1] * r]], k0 < 0 ? 0 : Z(k0) - 0.1, Z(top), false, false) }
    post(W[0], 0, [-10, -14]); post(W[1], 0, [0, -14]); post(W[4], -2, [-8, 15]); post(W[5], -2, [-16, 12]); post(E1, -2, [-10, -5], 0)
    // the soffit
    const z = Z(0) - BAND / 2 + 0.01
    face(metal, [[...W[0], z], [...W[1], z], [2.82, Y0 + 0.4, z], [X0, Y0 + 0.4, z], [X0, T0 + 0.3, z], [S0, T0 + 0.3, z], [E1[0] + 0.2, E1[1] + 0.3, z], [...E1, z]], DOWN)
    // the roof: a broad pale coping and beams across darker gravel (orthophoto)
    const roof = 29.25
    parapet(W, 6, LOW, roof, 1.0, glass)
    const beam = (a: P2, b: P2, w: number) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), v: P2 = [(-(b[1] - a[1]) / l) * w, ((b[0] - a[0]) / l) * w]; prism(pale, [[a[0] - v[0], a[1] - v[1]], [b[0] - v[0], b[1] - v[1]], [b[0] + v[0], b[1] + v[1]], [a[0] + v[0], a[1] + v[1]]], roof - 0.05, LOW - 0.25, true, false) }
    beam([-17.6, 7.2], [-12.4, 8.5], 0.45); beam([-16.1, 0.9], [-12.4, 1.8], 0.45); beam([-5.9, -17.5], [-6.7, -12.4], 0.45); beam([-13.2, -11.3], [-12.0, -11.0], 0.45)
  }

  // ── The portal round the south-east corner: two storeys high, 1.7 m in front of the glass ──
  {
    const xa = 8.1, xb = 17.85, ya = -14.25, yb = -4.6, z0 = 7.95, z1 = 8.6, t = 0.45
    // one slab, L-shaped: two boxes that meet on the corner's diagonal
    prism(pale, [[xa, ya], [xb, ya], [X1 - 0.1, Y0 + 0.1], [xa, Y0 + 0.1]], z0, z1)
    prism(pale, [[xb, ya], [xb, yb], [X1 - 0.1, yb], [X1 - 0.1, Y0 + 0.1]], z0, z1)
    prism(pale, rect(xa, xa + t, ya, Y0 + 0.1), 0, z0 + 0.01, false, false)
    prism(pale, rect(X1 - 0.1, xb, yb - t, yb), 0, z0 + 0.01, false, false)
    // the drum of the revolving door, which OSM also has
    const n = hi ? 8 : 4, r = 1.6, c: P2 = [X1 - 0.1, -8]
    const ring = (q: number): P2[] => Array.from({ length: n + 1 }, (_, i) => { const g = -Math.PI / 2 + (Math.PI * i) / n; return [c[0] + Math.cos(g) * q * 0.95, c[1] + Math.sin(g) * q] as P2 })
    prism(lit, ring(r - 0.12), 0, 2.6, false, false)
    prism(metal, ring(r).map((p) => [p[0] - (p[0] < c[0] + 0.01 ? 0.09 : 0), p[1]] as P2), 2.5, 3.0)
    prism(metal, ring(r).map((p) => [p[0] - (p[0] < c[0] + 0.01 ? 0.09 : 0), p[1]] as P2), 0, 0.32, true, false)
    for (const p of ring(r - 0.06).filter((_, i) => i % (hi ? 2 : 4) === 0)) prism(metal, rect(p[0] - (p[0] < c[0] + 0.01 ? 0.22 : 0.09), p[0] + 0.09, p[1] - 0.09, p[1] + 0.09), 0.3, 2.52, false, false)
  }

  // ── On the roof ──
  {
    const r = 147.1
    // the roof house, open on top behind its walls
    const q = rect(-2.9, 5.9, -0.75, 5.45), z = 150.75, w = 0.4, i = rect(-2.9 + w, 5.9 - w, -0.75 + w, 5.45 - w)
    prism(pale, q, r - 0.05, z, false, false)
    q.forEach((_, k) => { const j = (k + 1) % 4, n: V3 = [-(q[j][1] - q[k][1]), q[j][0] - q[k][0], 0]; face(pale, [[...q[k], z], [...q[j], z], [...i[j], z], [...i[k], z]], UP); face(pale, [[...i[k], z - 0.8], [...i[j], z - 0.8], [...i[j], z], [...i[k], z]], n) })
    face(metal, i.map((v) => [...v, z - 0.8] as V3), UP)
    // the cooling plant: three units in a pale frame
    for (const [x0, x1, y0, y1] of [[-3.1, 10.7, -9.5, -9], [-3.1, 10.7, -5.7, -5.2], [-3.1, -2.6, -9.02, -5.68], [10.2, 10.7, -9.02, -5.68]]) prism(pale, rect(x0, x1, y0, y1), r - 0.05, r + 0.75, true, false)
    for (const x of [-1.9, 2.0, 5.9]) {
      prism(dark, rect(x, x + 3.3, -8.6, -6.1), r - 0.05, r + 0.5, true, false)
      if (hi) for (const fx of [0.6, 1.65, 2.7]) for (const fy of [-7.95, -6.75]) prism(metal, Array.from({ length: 8 }, (_, a) => [x + fx + 0.42 * Math.cos((a * Math.PI) / 4), fy + 0.42 * Math.sin((a * Math.PI) / 4)] as P2), r + 0.4, r + 0.58, true, false)
    }
    // the rail of the window-cleaning cranes, and the cranes
    for (const [x0, x1, y0, y1] of [[-4.2, 14, -10.75, -10.5], [-4.2, 14, 7.9, 8.15], [-4.2, -3.95, -10.52, 7.92], [13.75, 14, -10.52, 7.92]]) prism(pale, rect(x0, x1, y0, y1), r - 0.05, r + 0.3, true, false)
    prism(pale, rect(12.6, 14.6, -0.6, 1), r + 0.2, r + 1.7)
    if (hi) { prism(pale, rect(13.4, 13.7, 0.8, 4.6), r + 1.4, r + 1.65); prism(pale, rect(7.4, 9, 2.6, 4.4), r - 0.05, r + 1.1); prism(dark, rect(7.4, 9.2, -1.6, 0.4), r - 0.05, r + 0.8) }
    // the mast: a slim post with short aerials, a dish and a red light
    const mx = 1.24, my = 2.48, m0 = z - 0.85, m1 = 164.6, wide = (t: number) => (hi ? 0.42 : 0.5) - 0.2 * t
    const lvl = [0, 0.55, 1], zz = (t: number) => m0 + (m1 - m0) * t
    for (let s = 0; s < 2; s++) { const a = wide(lvl[s]), b = wide(lvl[s + 1])
      for (const [u, v] of [[1, 0], [0, 1], [-1, 0], [0, -1]]) { const c = (h: number, e: number, t: number): V3 => [mx + u * h - v * h * e, my + v * h + u * h * e, zz(t)]; face(metal, [c(a, -1, lvl[s]), c(a, 1, lvl[s]), c(b, 1, lvl[s + 1]), c(b, -1, lvl[s + 1])], [u, v, 0]) } }
    face(metal, rect(mx - wide(1), mx + wide(1), my - wide(1), my + wide(1)).map((v) => [...v, m1] as V3), UP)
    const arms = hi ? 9 : 4
    for (let i = 0; i < arms; i++) {
      const h = 152.6 + (i * 11) / (arms - 1), l = (hi ? 1.25 : 1.35) - i * (hi ? 0.05 : 0.1), t = hi ? 0.07 : 0.12
      prism(metal, i % 2 ? rect(mx - l, mx + l, my - t, my + t) : rect(mx - t, mx + t, my - l, my + l), h - t, h + t)
      if (hi) for (const s of [-1, 1]) { const x = mx + (i % 2 ? s * l : 0), y = my + (i % 2 ? 0 : s * l); prism(metal, rect(x - 0.08, x + 0.08, y - 0.08, y + 0.08), h - 0.5, h + 0.5) }
    }
    if (hi) for (const [x, y] of [[-2, 4.6], [4.9, 0.2]]) { prism(metal, rect(x - 0.08, x + 0.08, y - 0.08, y + 0.08), z - 0.85, z + 2); prism(pale, Array.from({ length: 8 }, (_, a) => [x + 0.55 * Math.cos((a * Math.PI) / 4), y + 0.55 * Math.sin((a * Math.PI) / 4)] as P2), z + 0.5, z + 0.95) }
    prism(neon, rect(mx - 0.2, mx + 0.2, my - 0.2, my + 0.2), m1 + 0.07, 165.3)
    prism(metal, rect(mx - 0.12, mx + 0.12, my - 0.12, my + 0.12), m1, m1 + 0.08, false, false)
  }

  return [
    { part: glass, material: { name: 'glass', color: 0x465a6d, roughness: 0.3 } },
    { part: lit, material: { name: 'window', color: 0x546b81, roughness: 0.3 } },
    { part: pale, material: finish('koelnturm-print', 0xb9c5cc, 0.5) },
    { part: metal, material: finish('koelnturm-metal', 0xa8abab) },
    { part: dark, material: finish('koelnturm-cathedral', 0x3c3d42) },
    { part: neon, material: finish('neon-red', 0xe02a20) },
  ]
}

// DRAFT=1 skips the slow closing pass while the shape is being worked on
if (import.meta.main) for (const hi of process.env.LOW ? [false] : [false, true]) {
  const parts = build(hi), maxT = hi ? 38000 : 6200, maxB = hi ? 1420000 : 237000
  const extras = { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; origin at the ground anchor' }
  const count = () => parts.reduce((s, p) => s + p.part.triangles, 0)
  const before = count()
  if (!process.env.DRAFT) closeUp(parts, roomFor(before, maxT, writeGlb('KölnTurm', parts, extras).length, maxB))
  const glb = writeGlb('KölnTurm', parts, extras)
  await Bun.write(new URL(`../models/${ID}${hi ? '.detail' : ''}.glb`, import.meta.url).pathname, glb)
  console.log(hi ? 'detail' : 'low', before, '->', count(), 'triangles', glb.length, 'bytes', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
}
