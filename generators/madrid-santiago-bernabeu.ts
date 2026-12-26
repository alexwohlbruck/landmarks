/**
 * Estadio Santiago Bernabéu, Madrid, as rebuilt in 2019-2024 (GMP
 * Architekten, L35, Ribas & Ribas): original procedural geometry, CC0-1.0.
 * bun generators/madrid-santiago-bernabeu.ts
 * Writes the low model and the detail (from zoom 16); both come from one
 * outline, section and set of heights, so nothing jumps between them.
 *
 * Modelled as it stands at the end of 2026, the retractable roof parked open.
 *
 * Identity, in order (with the photo that shows it):
 *  1. the skin of horizontal steel blades, widest about a third of the way
 *     up and drawing in above and below (MottaW b; Zaqarbal);
 *  2. the blades standing open over a dark inside along the lower part and
 *     the long sides, shut like scales at the corners (MottaW a, b, c);
 *  3. the rounded plan with the east side's bulge, skin and roof edge
 *     following it (PNOA orthophoto; OSM);
 *  4. the ribbed roof, its opening over the pitch and the parked white
 *     trusses filling the opening's ends (PNOA);
 *  5. the 360 degree video ring and five decks of blue seats (Arieleisenhammer).
 *
 * Frame: built turned to the pitch, BEARING 4.25 (the pitch's long sides
 * in OSM way/1446479375): x across the pitch (east), y along it (north),
 * z up, metres. Origin = the area centroid of the OSM outline way/1507411898
 * (40.4530548, -3.6882858); the centre spot is at (-5.8, -0.8). z = 0 is the
 * pitch. `elevation` 0: the map's terrain already holds the bowl (the pitch
 * 6 m below the street to the south, 12 m to the north, about 10 m on
 * Castellana to the west), as at Camp Nou.
 *
 * Evidence
 * - OSM (ODbL): way/1507411898 (leisure=stadium, Q164027), the outer of
 *   relation/21041481; the pitch way/1446479375.
 * - PNOA orthophoto (IGN / CNIG, pnoa-ma WMS, CC BY 4.0), flown during the
 *   works: the outline agrees with OSM within half a metre. The skin's top
 *   edge, and so the roof's, follows the east bulge out to x 118 (the low
 *   had cut it straight at x 102) and lies 10 to 15 m inside the outline
 *   there, about 3 m elsewhere. Building lean: hardly any wall face shows on
 *   the west and south sides or on the neighbours, so it is taken as under
 *   2 m and not corrected; the edge is good to about that. The opening:
 *   x -42..+31, y -55..+52, corners about 8 m; the parked trusses fill its
 *   ends flush, 8 m deep in the north, 14 m in the south, with zigzag
 *   folding gear in four rows. No newer photo of the parked state was found.
 * - Heights are ESTIMATES. Outside, from "Estadio Santiago Bernabéu 39.jpg"
 *   by proportion: ground floor to about 20 above the pitch, widest at 31,
 *   roof edge at 57. Inside, from two photos with a camera fitted to the
 *   pitch lines: "Bernabéu 2026.png" (a hand estimate) and "... Real
 *   Madrid-Real Sociedad.jpg" (12 points, 5 px rms in 3840). Video ring at
 *   the ends: 41.3-52.3 and 41.8-51.6; on the sides 45.8-52.3 (the second
 *   photo, at its distorted edge, gives 47-54). Deck fronts and backs agree
 *   within about 1.5 m. Published (es.wikipedia): 60 m in all, the ring 6.5 m
 *   deep on the sides and 11 m at the ends, tilted 8 degrees, 12 moving
 *   trusses. The roof's top at the opening (64 above the pitch, about 54
 *   over Castellana) is estimated against those 60 m.
 * - Mapterhorn terrain: pitch at 0, the streets at 6 (south) to 12 (north).
 * - Photos (Wikimedia Commons, all EVIDENCE):
 *   - "Estadio Santiago Bernabéu 39.jpg", Luis García (Zaqarbal), CC BY-SA
 *     4.0: west facade, heights, the dark gap under the roof's lip;
 *   - "M-estadio-santiago-bernabeu-diciembre-2024-a.jpg", -b, -c, MottaW,
 *     CC BY 4.0: corners, section, soffit, the ground floor's fins;
 *   - "Árbol de Navidad junto al Estadio Santiago Bernabéu.jpg" (15 Nov
 *     2026) and "Árbol de Navidad encendido junto al Estadio Santiago
 *     Bernabéu.jpg" (4 Dec 2026), Badefa, CC0: the raised white sign, crest,
 *     bar and "Bernabéu", on the west skin near its south corner;
 *   - "Bernabéu 2026.png", Arieleisenhammer, CC BY 4.0: the empty west stand;
 *   - "Estadio Santiago Bernabéu - Real Madrid-Real Sociedad.jpg" (14 Feb
 *     2026) and "2026 NFL Madrid Game 2.jpg" (8 Nov 2026), Badefa, CC0: the
 *     ends, the raking walls, the ring;
 *   - "Estadio Santiago Bernabéu Madrid.jpg", Zoser, CC BY 4.0: ring, trusses.
 *   No look-only sources, no commercial imagery, no 3D tiles.
 *
 * Seats: plain blue. "Bernabéu 2026.png" shows the west stand empty with no
 * letters or crest in the seats; the other stands were only seen full, so
 * nothing is claimed for them. "Real Madrid" and "Bernabéu" on the fourth
 * deck's front change from photo to photo: a display, left plain, as are the
 * ring and the ribbon. No large screen on the facade shows in any photo.
 *
 * Night: ground-floor glazing, the gaps behind the lower blades, boxes and
 * stair mouths are `window`; ring and ribbons are `neon-videoboard`; the
 * skin's own lighting is drawn as floodlight on the steel.
 *
 * Simplified or estimated: 21 blades for the real 30 or so; two or
 * three real rows to a step; 44 blocks of seats (the photo's spacing, not a
 * count); the roof's ribs 15 for about 25; truss spacing; the sign's size
 * and place to about 3 m, its crest reduced to ring, band and crown; which
 * long side has the raking walls (west, taken from the benches). Left out:
 * the "B" on the ground floor (there in 2024, gone in November 2026), the
 * closing membrane, lights and loudspeakers, signs, adverts. The low has
 * four blades low and five high, plain decks and no sign.
 */
import { Part, writeGlb, cross, sub, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

const ID = 'madrid-santiago-bernabeu'
const ANCHOR: [number, number] = [40.4530548, -3.6882858]
const BEARING = 4.25
type XY = [number, number]

// --- Plan -----------------------------------------------------------------
/** OSM way/1507411898 in the pitch frame (metres), counter-clockwise. */
const OUTLINE: XY[] = [
  [-112.6, 66.6], [-113.2, 59.7], [-113.9, 42.2], [-113.9, 34.4], [-113.8, 28.0], [-113.7, 19.0], [-113.1, -11.9],
  [-112.4, -43.1], [-111.9, -65.8], [-111.4, -72.7], [-111.0, -77.1], [-109.8, -81.1], [-108.2, -85.6], [-106.2, -88.6],
  [-103.3, -92.7], [-101.4, -95.1], [-97.1, -98.7], [-94.5, -100.4], [-90.2, -102.9], [-83.1, -105.5], [-76.6, -106.6],
  [-69.7, -107.6], [-63.5, -108.0], [-55.1, -108.3], [-47.6, -108.6], [-25.1, -109.0], [11.5, -109.5], [67.7, -109.1],
  [73.6, -108.7], [77.6, -107.9], [81.4, -106.6], [85.1, -104.8], [88.4, -102.6], [91.1, -100.1], [93.8, -96.9],
  [96.0, -93.5], [97.7, -89.7], [98.6, -86.3], [99.4, -82.3], [100.3, -78.1], [101.1, -72.9], [102.0, -66.6],
  [103.0, -57.9], [106.5, -43.3], [109.7, -32.6], [112.8, -26.9], [118.5, -22.8], [121.4, -18.7], [122.8, -15.4],
  [124.2, -12.3], [126.2, -5.0], [127.8, 3.3], [128.6, 10.6], [126.1, 21.6], [124.3, 25.5], [118.5, 38.4],
  [109.9, 56.0], [101.6, 73.4], [93.4, 90.1], [89.7, 97.5], [88.3, 100.3], [86.1, 102.8], [83.5, 105.2],
  [82.1, 106.2], [79.7, 107.0], [74.2, 108.2], [60.5, 108.8], [39.2, 109.3], [13.1, 109.6], [-10.2, 109.6],
  [-37.1, 108.8], [-58.0, 107.5], [-75.2, 105.6], [-78.6, 104.9], [-82.4, 103.7], [-86.9, 101.7], [-92.4, 98.7],
  [-97.7, 94.9], [-101.2, 91.4], [-104.5, 87.6], [-107.5, 82.7], [-110.7, 75.7], [-112.1, 69.6],
]
const C: XY = [-5.8, -0.8] // centre spot

/** Distance from C along the unit ray `u` to the polygon (first crossing). */
function rayHit(poly: XY[], u: XY): number {
  let best = Infinity
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length]
    const ex = b[0] - a[0], ey = b[1] - a[1]
    const den = u[0] * ey - u[1] * ex
    if (Math.abs(den) < 1e-9) continue
    const wx = a[0] - C[0], wy = a[1] - C[1]
    const t = (wx * ey - wy * ex) / den, s = (wx * u[1] - wy * u[0]) / den
    if (t > 0 && s >= 0 && s <= 1) best = Math.min(best, t)
  }
  return best
}

type Facing = 'out' | 'in' | 'up' | 'down'
type Loop = V3[]
type Pick = Part | ((i: number) => Part | null)

/** The skin's top edge on the east, traced from the orthophoto; elsewhere it lies EDGE_IN inside the outline. */
const EAST_RIM: XY[] = [
  [-500, 500], [-500, -500], [60, -108], [88, -105], [100, -80], [101.7, -63.3], [106.7, -43.3], [115, -15], [118.3, -1.7],
  [115, 21.7], [105, 45], [95, 63.3], [88.3, 77.5], [80, 90], [71.7, 97.5], [60, 105],
]
const EDGE_IN = 3.2
const Z0 = 20, CREASE = 31, ZT = 56.6 // the skin's foot, widest line and top
const OPEN_A = 36.3, OPEN_B = 53.3, OPEN_N = 7, Z_OPEN = 64, EAVE = 58 // the roof's opening
const RING_TOP = 52.3

/** Superellipse radius about C along angle t: |x/a|^n + |y/b|^n = 1. */
const seR = (a: number, b: number, n: number, t: number) => (Math.abs(Math.cos(t) / a) ** n + Math.abs(Math.sin(t) / b) ** n) ** (-1 / n)
const unit = (v: V3): V3 => { const l = Math.hypot(...v) || 1; return [v[0] / l, v[1] / l, v[2] / l] }
const uv: [number, number] = [0, 0]

function build(fine: boolean) {
  const N_OUT = fine ? 92 : 52
  const steel = new Part(), dark = new Part(), pale = new Part(), blue = new Part(), glass = new Part(), video = new Part()
  /** Normals of the strip a-b, smooth around it, turned to `f`. */
  const normals = (a: Loop, b: Loop, f: Facing): V3[] => a.map((P, i) => {
    const n = a.length, v = unit(cross(sub(a[(i + 1) % n], a[(i + n - 1) % n]), sub(b[i], P)))
    const radial = v[0] * (P[0] - C[0]) + v[1] * (P[1] - C[1])
    const flip = f === 'up' ? v[2] < 0 : f === 'down' ? v[2] > 0 : f === 'out' ? radial < 0 : radial > 0
    return flip ? [-v[0], -v[1], -v[2]] : v
  })
  const strip = (pick: Pick, a: Loop, b: Loop, na: V3[], nb: V3[]) => {
    for (let i = 0; i < a.length; i++) {
      const j = (i + 1) % a.length, p = pick instanceof Part ? pick : pick(i)
      if (!p) continue
      p.tri(a[i], a[j], b[j], uv, uv, uv, [na[i], na[j], nb[j]])
      p.tri(a[i], b[j], b[i], uv, uv, uv, [na[i], nb[j], nb[i]])
    }
  }
  const flat = (pick: Pick, a: Loop, b: Loop, f: Facing) => { const n = normals(a, b, f); strip(pick, a, b, n, n) }
  const quad = (p: Part, a: V3, b: V3, c: V3, d: V3, n: V3) => { p.tri(a, b, c, uv, uv, uv, [n, n, n]); p.tri(a, c, d, uv, uv, uv, [n, n, n]) }
  /** A round-shaded bar of three sides, its ends standing inside other parts. */
  const bar = (p: Part, a: V3, b: V3, w: number) => {
    const d = sub(b, a), s = unit(Math.hypot(d[0], d[1]) < 1e-3 ? [1, 0, 0] : [d[1], -d[0], 0]), q = unit(cross(d, s))
    const N3 = [0, 1, 2].map((i) => { const t = (2 * Math.PI * (i + 0.25)) / 3; return [0, 1, 2].map((m) => s[m] * Math.cos(t) + q[m] * Math.sin(t)) as V3 })
    const v = (o: V3, i: number): V3 => [0, 1, 2].map((m) => o[m] + N3[i][m] * w * 0.6) as V3
    for (let i = 0; i < 3; i++) {
      const j = (i + 1) % 3
      p.tri(v(a, i), v(a, j), v(b, j), uv, uv, uv, [N3[i], N3[j], N3[j]])
      p.tri(v(a, i), v(b, j), v(b, i), uv, uv, uv, [N3[i], N3[j], N3[i]])
    }
  }
  /** A box from corner lo to corner hi, without the faces in `skip`. */
  const box = (p: Part, lo: V3, hi: V3, skip: string[] = []) => {
    for (let ax = 0; ax < 3; ax++) for (const e of [-1, 1]) {
      if (skip.includes((e < 0 ? '-' : '+') + 'xyz'[ax])) continue
      const u = (ax + 1) % 3, v = (ax + 2) % 3, n: V3 = [0, 0, 0]
      n[ax] = e
      const k = (a: number, b: number): V3 => { const o: V3 = [0, 0, 0]; o[ax] = e < 0 ? lo[ax] : hi[ax]; o[u] = a ? hi[u] : lo[u]; o[v] = b ? hi[v] : lo[v]; return o }
      quad(p, k(0, 0), k(1, 0), k(1, 1), k(0, 1), n)
    }
  }

  // --- the skin: steel blades on a dark backing ---
  const T = (() => { // directions spaced along the outline, closer at its bends
    const M = 720, r = Array.from({ length: M }, (_, i) => rayHit(OUTLINE, [Math.cos((2 * Math.PI * i) / M), Math.sin((2 * Math.PI * i) / M)]))
    const P = r.map((q, i): XY => [q * Math.cos((2 * Math.PI * i) / M), q * Math.sin((2 * Math.PI * i) / M)])
    const cost = P.map((p, i) => {
      const q = P[(i + 6) % M], o = P[(i + M - 6) % M], a = [q[0] - p[0], q[1] - p[1]], b = [p[0] - o[0], p[1] - o[1]]
      return Math.hypot(P[(i + 1) % M][0] - p[0], P[(i + 1) % M][1] - p[1]) * (1 + 6 * Math.min(0.35, Math.abs(Math.atan2(a[0] * b[1] - a[1] * b[0], a[0] * b[0] + a[1] * b[1]))))
    })
    const all = cost.reduce((s, c) => s + c, 0), out: number[] = []
    let s = 0
    for (let i = 0; i < M; i++) { while (out.length < N_OUT && s + cost[i] > (out.length * all) / N_OUT) out.push(((i + ((out.length * all) / N_OUT - s) / cost[i]) * 2 * Math.PI) / M); s += cost[i] }
    return out
  })()
  const U = T.map((a): XY => [Math.cos(a), Math.sin(a)]), RB = U.map((u) => rayHit(OUTLINE, u)), RR = U.map((u, i) => Math.min(RB[i] - EDGE_IN, rayHit(EAST_RIM, u)))
  type F = number | ((i: number) => number)
  const val = (f: F, i: number) => (typeof f === 'number' ? f : f(i))
  const loop = (r: (i: number) => number, z: F): Loop => U.map((u, i) => [C[0] + u[0] * r(i), C[1] + u[1] * r(i), val(z, i)] as V3)
  /** 1 in the middle of each side, 0 at the corners: there the blades close into scales. */
  const side = T.map((t) => Math.min(1, Math.max(0, (0.94 - Math.abs(Math.sin(2 * t))) / 0.25)))
  const zTop = (i: number) => ZT - 2 * side[i] // the gap under the roof's lip is deeper along the sides
  const wall = (i: number, z: number) => (z > CREASE ? RB[i] - (RB[i] - RR[i]) * Math.min(1, (z - CREASE) / (ZT - CREASE)) ** 1.7 : RB[i] - 2.4 * ((CREASE - z) / (CREASE - Z0)) ** 2)
  const DEEP = fine ? 1.15 : 2.4 // the backing behind is coarser in the low
  const blade = (z0: F, z1: F, open: (i: number) => number) => {
    const lo = (i: number) => val(z0, i), hi = (i: number) => val(z1, i) - (val(z1, i) - val(z0, i)) * open(i)
    const a = loop((i) => wall(i, lo(i)) - DEEP, lo), b = loop((i) => wall(i, lo(i)) + 0.3, lo), c = loop((i) => wall(i, hi(i)), hi), d = loop((i) => wall(i, hi(i)) - DEEP, hi)
    const f = normals(b, c, 'out'), low = f.map((n) => unit([n[0], n[1], n[2] - 0.5])), high = f.map((n) => unit([n[0], n[1], n[2] + 0.35]))
    strip(steel, a, b, f.map((): V3 => [0, 0, -1]), low); strip(steel, b, c, low, high); strip(steel, c, d, high, f.map((): V3 => [0, 0, 1]))
  }
  const LOW = fine ? 8 : 4, HIGH = fine ? 13 : 5, up = (k: number) => (i: number) => CREASE + ((zTop(i) - CREASE) * k) / HIGH
  for (let k = 0; k < LOW; k++) blade(Z0 + ((CREASE - Z0) * k) / LOW, Z0 + ((CREASE - Z0) * (k + 1)) / LOW, () => 0.46)
  for (let k = 0; k < HIGH; k++) blade(up(k), up(k + 1), (i) => 0.07 + (fine ? 0.38 : 0.28) * side[i])
  const BZ = fine ? [Z0, 25.5, CREASE, 39, 47, 52, 57.1] : [Z0, CREASE, 45, 57.1], back = (z: number) => loop((i) => wall(i, z) - 1, z)
  for (let k = 0; k < BZ.length - 1; k++) flat(BZ[k] < CREASE ? glass : dark, back(BZ[k]), back(BZ[k + 1]), 'out')
  // the soffit, deeper and lower along the sides, and the set-back ground floor: closed at the corners, glazed between
  const inset = (i: number) => RB[i] - 7 - 3 * side[i], foot = (i: number) => 18 - 2.5 * side[i]
  const soffit = [loop((i) => wall(i, Z0) + 0.3, Z0), ...(fine ? [loop((i) => (RB[i] - 2.4) * 0.6 + inset(i) * 0.4, (i) => 20 - (20 - foot(i)) * 0.55)] : []), loop(inset, foot)]
  for (let k = 0; k < soffit.length - 1; k++) flat(steel, soffit[k], soffit[k + 1], 'down')
  const base = loop(inset, 0)
  flat((i) => (side[i] + side[(i + 1) % N_OUT] > 1 ? glass : dark), base, loop(inset, foot), 'out')
  if (fine) for (let i = 0; i < N_OUT; i++) for (const f of [0.5]) { // the ground floor's upright fins
    const j = (i + 1) % N_OUT, x = base[i][0] + (base[j][0] - base[i][0]) * f, y = base[i][1] + (base[j][1] - base[i][1]) * f
    bar(dark, [x, y, 0], [x, y, Math.max(foot(i), foot(j)) + 0.25], 0.8)
  }

  // --- the rim and the fixed roof: overlapping ribs rising to the opening ---
  const lip = (d: number, z: number) => loop((i) => RR[i] + d, z)
  flat(steel, lip(-1.1, 57.1), lip(0.35, 57.1), 'down'); flat(pale, lip(0.35, 57.1), lip(0.2, 57.8), 'out'); flat(pale, lip(0.2, 57.8), lip(-1.2, 58), 'up')
  const hole = (g: number) => (i: number) => seR(OPEN_A + g, OPEN_B + g, OPEN_N, T[i]), RIBS = fine ? 15 : 4, RISE = fine ? 0.28 : 0.5
  const roofAt = (k: number, d: number) => { const t = k / RIBS; return loop((i) => (RR[i] - 1.2) * (1 - t) + hole(0)(i) * t, 58 + (Z_OPEN - 58) * (1 - (1 - t) ** 1.6) + d) }
  for (let k = 0; k < RIBS; k++) {
    flat(steel, roofAt(k, k ? RISE : 0), roofAt(k + 1, 0), 'up')
    if (k < RIBS - 1) flat(fine ? dark : steel, roofAt(k + 1, 0), roofAt(k + 1, RISE), 'out')
  }
  flat(pale, loop(hole(0), Z_OPEN), loop(hole(0), EAVE), 'in')
  const wallTop = (g: number) => (i: number) => seR(101 + g, 103 + g, 4.2, T[i])
  flat(pale, loop(hole(0), EAVE), loop(wallTop(1.5), 54.5), 'down')
  // the retractable roof parked open: a flush pack at each end, 8 m deep in the north, 14 m in the south
  for (const [e, y0] of [[1, 44.6], [-1, 39.7]]) {
    const tuck = fine ? 0.5 : 1.3, y1 = OPEN_B + tuck, half = (y: number) => (OPEN_A + tuck) * Math.max(0, 1 - Math.min(1, y / y1) ** OPEN_N) ** (1 / OPEN_N) // its edge runs in under the roof
    const ys = [0, 0.35, 0.6, 0.78, 0.9, 0.97, 1].filter((_, i) => fine || i % 2 === 0).map((f) => y0 + (y1 - y0) * f), at = (x: number, y: number, z: number): V3 => [C[0] + x, C[1] + e * y, z]
    for (let k = 0; k < ys.length - 1; k++) {
      const a = half(ys[k]), b = half(ys[k + 1])
      quad(pale, at(-a, ys[k], 63.8), at(a, ys[k], 63.8), at(b, ys[k + 1], 63.8), at(-b, ys[k + 1], 63.8), [0, 0, 1])
      quad(pale, at(-a, ys[k], 61), at(a, ys[k], 61), at(b, ys[k + 1], 61), at(-b, ys[k + 1], 61), [0, 0, -1])
    }
    quad(pale, at(-half(y0), y0, 61), at(half(y0), y0, 61), at(half(y0), y0, 63.8), at(-half(y0), y0, 63.8), [0, -e, 0])
    const M = fine ? 6 : 3, w = (OPEN_B - 0.3 - y0) / M
    for (let k = 0; k < M; k++) { // the trusses' backs
      const a = y0 + w * (k + 0.12), b = a + w * 0.5, x = half(b) - tuck - 0.5
      box(pale, [C[0] - x, C[1] + Math.min(e * a, e * b), 63.7], [C[0] + x, C[1] + Math.max(e * a, e * b), 64.7], ['-z'])
    }
    if (fine) for (const dx of [-24.2, -10.9, 12.5, 25.8]) for (let k = 0; k < M - 1; k++) for (const s of [-1, 1]) if (half(y0 + w * (k + 1.4)) - tuck > Math.abs(dx) + 3) // the folding gear, where the trusses are long enough
      bar(steel, at(dx - 2, y0 + w * (k + 0.37), 64.55), at(dx + 2, y0 + w * (k + 0.87 + 0.5 * s), 64.55), 0.35)
  }

  // --- the video ring, deeper at the ends ---
  const depth = U.map((u, i) => { const r = hole(0)(i), x = Math.abs(u[0] * r), y = Math.abs(u[1] * r); return y > OPEN_B * 0.9 ? 6.5 + 4.5 * Math.min(1, Math.max(0, (32 - x) / 6)) : 6.5 })
  const lean = Math.tan((8 * Math.PI) / 180), ringZ = (i: number) => RING_TOP - depth[i], hung = (g: number) => (i: number) => hole(g)(i) + lean * depth[i]
  const v0 = loop(hole(0.6), RING_TOP), v1 = loop(hung(0.6), ringZ), v2 = loop(hung(2), ringZ), v3 = loop(hole(2), RING_TOP)
  flat(video, v0, v1, 'in'); flat(pale, v1, v2, 'down'); flat(pale, v3, v2, 'out'); flat(pale, v0, v3, 'up')
  const RAD = fine ? 56 : 20
  for (let k = 0; k < RAD; k++) { // the truss it hangs from, and radial trusses out over the stands
    const at = (t: number, r: number, z: number): V3 => [C[0] + Math.cos(t) * r, C[1] + Math.sin(t) * r, z], o = (t: number) => seR(OPEN_A + 1.3, OPEN_B + 1.3, OPEN_N, t)
    const t = (q: number) => (2 * Math.PI * q) / RAD, a = at(t(k), o(t(k)), RING_TOP - 0.3), b = at(t(k + 0.5), o(t(k + 0.5)), EAVE + 0.4), c = at(t(k + 1), o(t(k + 1)), RING_TOP - 0.3)
    bar(pale, a, b, fine ? 0.5 : 0.8)
    if (!fine) continue
    bar(pale, b, c, 0.5)
    if (k % 2) continue
    const r0 = o(t(k)), r1 = seR(101, 103, 4.2, t(k)) + 0.6, low = (f: number) => at(t(k), r0 + (r1 - r0) * f, RING_TOP - 0.4 - 1.2 * f), roof = (f: number) => at(t(k), r0 + (r1 - r0) * f, EAVE + 0.5 - 3.5 * f)
    bar(pale, low(0), low(1), 0.7)
    for (let m = 0; m < 4; m++) { bar(pale, low(m / 4), roof((m + 0.5) / 4), 0.45); bar(pale, roof((m + 0.5) / 4), low((m + 1) / 4), 0.45) }
  }

  // --- the bowl: five decks of blue seats, one sealed section swept round ---
  const BAYS = fine ? 44 : 36
  const inR = (r: number): [number, number, number] => [r, 56 + ((r - 37.5) * 47) / 63.5, 8 - (3.8 * (r - 37.5)) / 63.5]
  const aisle: boolean[] = [], TI = (() => {
    const M = 1440, s = inR(70), P = Array.from({ length: M + 1 }, (_, i): XY => { const t = (2 * Math.PI * i) / M, r = seR(...s, t); return [r * Math.cos(t), r * Math.sin(t)] }), cum = [0]
    for (let i = 1; i <= M; i++) cum.push(cum[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]))
    const L = cum[M], ang = (d: number) => { let i = 0; while (cum[i + 1] < d) i++; return ((i + (d - cum[i]) / (cum[i + 1] - cum[i])) * 2 * Math.PI) / M }, out: number[] = []
    for (let k = 0; k < BAYS; k++) {
      const d = ((k + 0.5) * L) / BAYS, e = L / BAYS
      if (!fine) { out.push(ang(d)); aisle.push(false); continue }
      out.push(ang(d - 0.75), ang(d + 0.75)); aisle.push(true, false)
      const p = ang(d + 0.75), q = d + e - 0.75 < L ? ang(d + e - 0.75) : p, g = (t: number): XY => { const r = seR(...s, t); return [r * Math.cos(t), r * Math.sin(t)] }, A = g(p), B = g(q)
      if (Math.min(Math.abs(A[0] - B[0]), Math.abs(A[1] - B[1])) > 0.9) { out.push(ang(d + e / 2)); aisle.push(false) } // a bend
    }
    return out
  })()
  const ringAt = (r: number, z: number): Loop => TI.map((t) => { const q = seR(...inR(r), t); return [C[0] + Math.cos(t) * q, C[1] + Math.sin(t) * q, z] as V3 })
  const seat = (i: number) => (aisle[i] ? steel : blue)
  const west = (i: number) => { const t = (TI[i] + TI[(i + 1) % TI.length]) / 2; return Math.cos(t) < 0 && Math.abs(Math.tan(t)) < 0.76 }
  /** Rows of seats from (r0,z0) to (r1,z1), `n` risers and treads; one slope in the low. */
  const deck = (r0: number, z0: number, r1: number, z1: number, n: number) => {
    if (!fine) return flat(blue, ringAt(r0, z0), ringAt(r1, z1), 'up')
    for (let k = 0; k < n; k++) {
      const r = (q: number) => r0 + ((r1 - r0) * q) / n, z = (q: number) => z0 + ((z1 - z0) * q) / n
      flat(seat, ringAt(r(k), z(k)), ringAt(r(k), z(k + 1)), 'in'); flat(seat, ringAt(r(k), z(k + 1)), ringAt(r(k + 1), z(k + 1)), 'up')
    }
  }
  const face = (p: Pick, r: number, z0: number, z1: number) => flat(p, ringAt(r, z0), ringAt(r, z1), 'in')
  const under = (p: Part, r0: number, z0: number, r1: number, z1: number) => flat(p, ringAt(r0, z0), ringAt(r1, z1), 'down')
  const ledge = (r0: number, r1: number, z: number) => flat(pale, ringAt(r0, z), ringAt(r1, z), 'up')
  const board = (i: number) => (west(i) ? pale : video)
  if (fine) {
    face(pale, 37.5, 0, 1.7); ledge(37.5, 38.6, 1.7)
    deck(38.6, 1.7, 52, 6.3, 4); ledge(52, 53.2, 6.3); deck(53.2, 6.3, 57.5, 7.6, 1)
    face(dark, 57.5, 7.6, 9); under(dark, 54, 8.7, 57.5, 9)
    face(video, 54, 8.7, 9.7); face(pale, 54, 9.7, 10.1); ledge(54, 55, 10.1)
    deck(55, 10.1, 62.5, 12.8, 2); face(dark, 62.5, 12.8, 14.5); under(pale, 60.6, 14.1, 62.5, 14.5)
    face(pale, 60.6, 14.1, 15.2); ledge(60.6, 61.6, 15.2)
    deck(61.6, 15.2, 68, 17.8, 2); ledge(68, 69.2, 17.8); deck(69.2, 17.8, 76.5, 21, 2)
    face(dark, 76.5, 21, 23.2); under(pale, 74, 22.6, 76.5, 23.2)
    face(board, 74, 22.6, 23.6); face(pale, 74, 23.6, 24.1); ledge(74, 75, 24.1)
    deck(75, 24.1, 83, 28.8, 3); ledge(83, 84.2, 28.8); deck(84.2, 28.8, 91, 33.3, 3)
    face(glass, 91, 33.3, 35.6); under(pale, 88, 35.2, 91, 35.6)
    face(pale, 88, 35.2, 36.9); ledge(88, 89, 36.9)
    deck(89, 36.9, 101, 44.8, 4)
    face(dark, 101, 44.8, 48); face(glass, 101, 48, 50.8); face(pale, 101, 50.8, 55.3)
  } else {
    face(pale, 37.5, 0, 1.7); deck(37.5, 1.7, 57.5, 7.6, 1); face(dark, 57.5, 7.6, 9); under(dark, 54, 8.7, 57.5, 9)
    face(video, 54, 8.7, 10.1); deck(54, 10.1, 62.5, 12.8, 1); face(pale, 62.5, 12.8, 15.2)
    deck(62.5, 15.2, 76.5, 21, 1); face(dark, 76.5, 21, 23.2); under(pale, 74, 22.6, 76.5, 23.2)
    face(board, 74, 22.6, 24.1); deck(74, 24.1, 91, 33.3, 1); face(glass, 91, 33.3, 35.6); under(pale, 88, 35.2, 91, 35.6)
    face(pale, 88, 35.2, 36.9); deck(88, 36.9, 101, 44.8, 1); face(dark, 101, 44.8, 55.3)
  }

  // the west side's raking walls beside its upper decks
  for (const e of [-1, 1]) {
    const y0 = C[1] + e * 62 - 0.9, y1 = y0 + 1.8, pr: [number, number][] = [[73.6, 21], [73.6, 27.5], [101.2, 47.5], [101.2, 21]], q = (k: number, y: number): V3 => [C[0] - pr[k][0], y, pr[k][1]]
    quad(dark, q(0, y0), q(1, y0), q(2, y0), q(3, y0), [0, -1, 0]); quad(dark, q(0, y1), q(1, y1), q(2, y1), q(3, y1), [0, 1, 0])
    quad(dark, q(0, y0), q(0, y1), q(1, y1), q(1, y0), [1, 0, 0]); quad(dark, q(1, y0), q(1, y1), q(2, y1), q(2, y0), unit([20, 0, 27.6])); quad(dark, q(0, y0), q(0, y1), q(3, y1), q(3, y0), [0, 0, -1])
  }
  if (fine) {
    // the mouths of the stairways in the two big decks: a lit doorway in a pale frame
    const mouth = (r0: number, r1: number, z: number, t: number, w: number, h: number) => {
      const u: XY = [Math.cos(t), Math.sin(t)], at = (r: number, d: number, s: number, zz: number): V3 => { const q = seR(...inR(r), t) - d; return [C[0] + u[0] * q - u[1] * s, C[1] + u[1] * q + u[0] * s, zz] }, inn: V3 = [-u[0], -u[1], 0]
      quad(pale, at(r0, 0, -w, z), at(r0, 0, w, z), at(r0, 0, w, z + h), at(r0, 0, -w, z + h), inn)
      quad(pale, at(r0, 0, -w, z + h), at(r0, 0, w, z + h), at(r1, 0, w, z + h), at(r1, 0, -w, z + h), [0, 0, 1])
      for (const e of [-1, 1]) quad(pale, at(r0, 0, e * w, z), at(r1, 0, e * w, z), at(r1, 0, e * w, z + h), at(r0, 0, e * w, z + h), [-u[1] * e, u[0] * e, 0])
      quad(glass, at(r0, 0.1, -w + 0.4, z + 0.3), at(r0, 0.1, w - 0.4, z + 0.3), at(r0, 0.1, w - 0.4, z + h - 0.4), at(r0, 0.1, -w + 0.4, z + h - 0.4), inn)
    }
    let k = 0
    TI.forEach((a, i) => { if (aisle[i] && k++ % 2) { const t = (a + TI[(i + 1) % TI.length]) / 2; mouth(69, 76, 17.7, t, 1.9, 2.45); mouth(84, 90, 28.7, t, 1.9, 2.6) } })
    // the box of honour's side walls and the benches with their roof
    for (const e of [-1, 1]) box(pale, [C[0] - 54.2, C[1] + e * 12.6 - 0.35, 0.4], [C[0] - 38, C[1] + e * 12.6 + 0.35, 8.2], ['-z'])
    box(pale, [C[0] - 39.4, C[1] - 9, 0.2], [C[0] - 36.4, C[1] + 9, 3.6], ['-z'])
    for (const [a, b] of [[-8.6, -1.6], [-1.1, 1.1], [1.6, 8.6]]) { const x = C[0] - 36.3; quad(dark, [x, C[1] + a, 0.4], [x, C[1] + b, 0.4], [x, C[1] + b, 3], [x, C[1] + a, 3], [1, 0, 0]) }

    // --- the sign on the west skin: crest, bar and "Bernabéu", raised white letters ---
    const H = 6, NORTH = -27, FOOT = 44.2
    /** A point of the sign, `s` to the viewer's right (south), `v` up, `d` off the skin. */
    const on = (s: number, v: number, d: number): V3 => {
      const z = FOOT + v, y = NORTH - s, r = loop((i) => wall(i, z) + d, z)
      for (let i = 0; i < N_OUT; i++) { const a = r[i], b = r[(i + 1) % N_OUT]; if (a[0] < -50 && b[0] < -50 && a[1] >= y && b[1] < y) return [a[0] + ((b[0] - a[0]) * (a[1] - y)) / (a[1] - b[1]), y, z] }
      throw new Error('sign off the west skin')
    }
    /** A stroke along `pts` (unit: the capital's height), mitred, standing out from the skin. */
    const stroke = (x: number, pts: XY[], w: number, closed = false) => {
      const n = pts.length, dir = (i: number): XY => { const a = pts[i], b = pts[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l] }
      const edge = pts.map((p, i) => {
        const a = dir(closed ? (i + n - 1) % n : Math.max(0, i - 1)), b = dir(closed ? i : Math.min(n - 2, i)), m: XY = [-(a[1] + b[1]), a[0] + b[0]], l = Math.hypot(...m), k = w / 2 / Math.max(0.5, (-m[0] * a[1] + m[1] * a[0]) / l)
        return [1, -1].map((e): XY => [(x + p[0] + (e * m[0] * k) / l) * H, (p[1] + (e * m[1] * k) / l) * H])
      })
      for (let i = 0; i < (closed ? n : n - 1); i++) {
        const [a, b] = edge[i], [d, c] = edge[(i + 1) % n], o = dir(i), P = (q: XY, off: number) => on(q[0], q[1], off)
        quad(pale, P(a, 1.1), P(b, 1.1), P(c, 1.1), P(d, 1.1), [-1, 0, 0])
        quad(pale, P(a, 0), P(a, 1.1), P(d, 1.1), P(d, 0), [0, o[1], o[0]]); quad(pale, P(b, 0), P(b, 1.1), P(c, 1.1), P(c, 0), [0, -o[1], -o[0]])
      }
      if (!closed) for (const [i, e] of [[0, -1], [n - 1, 1]]) { const o = dir(Math.min(i, n - 2)), [a, b] = edge[i]; quad(pale, on(...a, 0), on(...a, 1.1), on(...b, 1.1), on(...b, 0), [0, -o[0] * e, o[1] * e]) }
    }
    const arc = (cx: number, cy: number, rx: number, ry: number, a0: number, a1: number, n: number) => Array.from({ length: n + 1 }, (_, i): XY => { const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)] })
    const W = 0.15, X = 0.36, R = 0.25 // stroke, half the small letters' height, their bowls' half width
    const small = X - W / 2, bowl = (x: number) => stroke(x, arc(R, X, R, small, 0, 330, 10), W, true)
    stroke(0, arc(0.42, 0.42, 0.36, 0.42, 0, 330, 11), 0.1, true) // the crest: ring, band and crown
    stroke(0, [[0.2, 0.68], [0.64, 0.16]], 0.14)
    stroke(0, [[0.22, 1.16], [0.28, 0.96], [0.56, 0.96], [0.62, 1.16], [0.42, 1.26]], 0.09, true)
    stroke(0, [[1.05, -0.05], [1.05, 1.15]], 0.05)
    let x = 1.42
    stroke(x, [[W / 2, 0], [W / 2, 1]], W); stroke(x, [[W, 1 - W / 2], [0.36, 1 - W / 2], ...arc(0.36, 0.735, 0.19, 0.19, 70, -70, 4), [0.36, 0.545], [W, 0.545]], W); stroke(x, [[0.36, 0.53], ...arc(0.38, 0.305, 0.21, 0.225, 70, -70, 4), [0.36, W / 2], [W, W / 2]], W); x += 0.76
    const ee = (q: number) => { stroke(q, [[0.03, X], [2 * R - 0.05, X]], 0.12); stroke(q, arc(R, X, R, small, 0, 315, 9), W) }
    ee(x); x += 0.7
    stroke(x, [[0, 0], [0, 0.72]], W); stroke(x, [[0.05, 0.45], [0.14, 0.6], [0.3, 0.645]], W); x += 0.46
    const nn = (q: number) => { stroke(q, [[0, 0], [0, 0.72]], W); stroke(q, [[0.04, 0.45], ...arc(0.23, 0.44, 0.2, 0.205, 150, 0, 4), [0.43, 0]], W) }
    nn(x); x += 0.66
    bowl(x); stroke(x, [[2 * R + 0.02, 0], [2 * R + 0.02, 0.72]], W); x += 0.74
    stroke(x, [[0, 0], [0, 1]], W); bowl(x); x += 0.7
    ee(x); stroke(x, [[0.22, 0.82], [0.36, 1.02]], 0.13); x += 0.72
    stroke(x, [[0, 0.72], ...arc(0.2, 0.28, 0.2, 0.205, 180, 330, 4), [0.4, 0.3]], W); stroke(x, [[0.43, 0], [0.43, 0.72]], W)
  }

  const lit = (_p: V3, n: V3) => (n[2] > 0.6 ? 0.1 : n[2] < -0.5 ? 0.3 : 0.55)
  return [
    { part: steel, material: { ...finish('bernabeu-steel', 0xbfc5cb, 0.45), floodlight: lit } },
    { part: dark, material: finish('bernabeu-dark', 0x525a63, 0.6) },
    { part: pale, material: finish('bernabeu-white', 0xeeece7) },
    { part: blue, material: finish('bernabeu-seats', 0x5b73a2) },
    { part: glass, material: PALETTE.window },
    { part: video, material: finish('neon-videoboard', 0x5f7cbc, 0.5) },
  ] as Array<{ part: Part; material: MaterialSpec }>
}

if (import.meta.main) {
  for (const fine of [false, true]) {
    const parts = build(fine), triangles = parts.reduce((t, { part }) => t + part.triangles, 0)
    const glb = writeGlb('Estadio Santiago Bernabéu', parts, {
      license: 'CC0-1.0',
      frame: 'Y up, -Z north, +X east, metres; origin at ground anchor',
      anchor: ANCHOR,
      bearing: BEARING,
      elevation: 0,
      height: 64.7,
    })
    console.log(`${ID}${fine ? '.detail' : ''}: ${triangles} triangles, ${glb.length} bytes`)
    if (triangles > (fine ? 40_000 : 6500) || glb.length > (fine ? 1_460_000 : 250_000)) throw new Error('over budget')
    await Bun.write(new URL(`../models/${ID}${fine ? '.detail' : ''}.glb`, import.meta.url).pathname, glb)
  }
}
