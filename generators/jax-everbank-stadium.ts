/**
 * EverBank Stadium, Jacksonville (NFL, Jacksonville Jaguars; built 1995 on
 * the site of the Gator Bowl, keeping parts of its west stand; earlier names
 * Jacksonville Municipal Stadium, Alltel Stadium, EverBank Field, TIAA Bank
 * Field) — procedural, CC0-1.0, no textures.
 *   bun generators/jax-everbank-stadium.ts   (writes the model and its .detail.glb)
 *
 * STATE: drawn as it stood up to 2024, before the "Stadium of the Future"
 * rebuild that began in February 2025 and is due to end in 2028: 2018 lidar,
 * 2023 NAIP and photos of 2023 and 2024. The newest open aerial (13 January
 * 2026) shows the bowl, both sideline stands, the end decks and both boards
 * still standing, but the corner light masts at the north-west, south-west
 * and north-east are gone, and the ground along the east side (gates, the
 * lower ramps' feet, the plaza) is dug up for the new shell. All eight masts
 * and all ramps are drawn here. The Daily's Place amphitheatre (OSM way/628324216),
 * whose white roof touches the south board's towers, is another building and
 * is not drawn.
 *
 * Map frame: x across the field (+x the east-south-east sideline), y along
 * it (+y the north-north-east end), z up, metres. Bearing 17 degrees, the
 * field's long axis in the NAIP aerial and the lidar. Anchor: the area
 * centroid of the outline way/27258894 (outer of building=stadium
 * relation/2305417), -81.637312, 30.323922. The two sidelines mirror about
 * x = -3 in the lidar.
 *
 * z = 0 is the field. The plazas lie 0-1.1 m above it, so `elevation` is 0.
 *
 * What makes it read as itself: an open bowl of turquoise seats with light
 * grey club seats at midfield on both sidelines (the 2023 aerial shows both);
 * two sideline upper decks that lean out over open concourses with ramps
 * along the front; low ends with party decks behind the rows; a 110 m video
 * board at each end on white steel towers; eight white lattice light masts
 * leaning in over the rims; a glazed club block at the middle of each side;
 * two turquoise-roofed escalator towers at the north corners.
 *
 * MEASURED, USGS 3DEP lidar FL_Peninsular_FDEM_Duval_2018 (0.5 m grid,
 * heights above the field):
 * - sideline decks from x 94 to 121.5 of the axis on arcs of 200 and 206 m
 *   radius; rows 26.2-38.9 m (east) and 28.0-40.2 m (west), and the sign band
 *   half a metre higher;
 * - lower bowl 1.7-8.7 m, a cross aisle at 9.2 m, rows behind it to
 *   14.9-17.8 m (north and sides) and 20.9 m (south corners);
 * - north deck 20.1 m, terrace 24.2 m; south deck 13.9 m, terraces 19 m,
 *   shelter ridge 24.3 m; footbridges 22.8 m; club blocks 28 m;
 * - boards: north x -61..50, y 122-128.4; south x -55..56, y -126..-131.4;
 *   top 50 m, light frames on them 54.4 m; their towers, eight at each end;
 * - masts: sideline heads 58.4 m (east) and 60.4 m (west), corners 55 m;
 * - parapets of the concourse levels 6.3, 14.2 and 24.1 m.
 * FROM PHOTOS: the boards' undersides (31.5 m), lattices, ramps, suites'
 * glass, stair mouths, the shelter, canopies and cabanas, all lettering.
 * ESTIMATED: row and aisle counts are thinned out; the depth of the
 * concourses; the footing of the masts; the outer face of the end decks (not
 * photographed); the footbridge columns; the east club block's grid (taken
 * from the west one); the lattice pattern of the masts.
 *
 * LETTERING (detail model): "EverBank Stadium" with the bank's three bars on
 * both rims, both club blocks and both boards, and the fixed team line
 * "HOME OF THE JACKSONVILLE JAGUARS" at both ends of both rims, after
 * photos of January 2024 and April 2025. No lettering or pattern in the
 * seats: none in the 2023 and 2026 aerials or the 2023 photos from inside.
 * NOT DRAWN: advertising (on the boards, under them, on the ramps), board
 * pictures, the jaguar eyes on the west rim, the field, gates and gate roofs
 * outside the outline, railings, furniture.
 *
 * SOURCES
 * - OSM: relation/2305417, way/27258894, way/628324216 (ODbL).
 * - USGS 3DEP lidar 2018 and USGS NAIP orthophoto 2023 (public domain).
 * - https://en.wikipedia.org/wiki/EverBank_Stadium (history, works).
 * - Photos, Wikimedia Commons:
 *   Quintin Soloviev, CC BY 4.0, 2026-01-13, from the south-east above
 *     https://commons.wikimedia.org/wiki/File:EverBank_Stadium_aerial_view.jpg
 *   Excel23, CC BY 4.0, 2024-01-20, the west side across the water
 *     https://commons.wikimedia.org/wiki/File:Everbank_Stadium_2024.jpg
 *   Keiteay, CC0, 2025-04-12, the south-west rim, a mast, the south board
 *     https://commons.wikimedia.org/wiki/File:JAX_Jags_stadium_1.jpg
 *     https://commons.wikimedia.org/wiki/File:JAX_Jags_stadium_2.jpg
 *   elisfkc2, CC BY-SA 2.0, 2023-09-17, inside
 *     https://commons.wikimedia.org/wiki/File:Chiefs_at_Jaguars_(53314548454).jpg
 *     https://commons.wikimedia.org/wiki/File:Chiefs_at_Jaguars_(53314666155).jpg
 *   Michael Rivera, CC BY-SA 3.0, 2012, gates, ramps, escalator tower
 *     https://commons.wikimedia.org/wiki/File:Everbank_Field,_Gate_1.JPG
 *
 * NIGHT: the masts' lamp heads are `floodlight-glass`, floodlit; suites, club
 * glass and the shelter are `window`.
 */
import { Part, cross, sub, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { Pen, type Pt } from './lettering'

type XY = [number, number]
type P3 = V3
const unit = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const mix = (a: number, b: number, t: number) => a + (b - a) * t
const mixXY = (a: XY, b: XY, t: number): XY => [mix(a[0], b[0], t), mix(a[1], b[1], t)]
const dirXY = (a: XY, b: XY): XY => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l] }
const seq = (a: number, b: number, n: number) => Array.from({ length: n + 1 }, (_, i) => mix(a, b, i / n))

// ---------------------------------------------------------------------------
// Plan. The bowl and the two sideline stands mirror about x = CX (lidar);
// u is the distance from that axis, v runs north along the pitch.
const CX = -3
/** The upper decks' front edge and rim: two arcs, and the sections' lines between them. t = -1 south end, +1 north end. */
const front = (t: number): XY => { const v = 87 * t; return [94 - 200 + Math.sqrt(200 ** 2 - v * v), v] }
const rim = (t: number): XY => { const v = 101 * t; return [121.5 - 206 + Math.sqrt(206 ** 2 - v * v), v] }
const lineLen = (t: number) => Math.hypot(rim(t)[0] - front(t)[0], rim(t)[1] - front(t)[1])
/** A point on section line t, d metres out from the front edge. */
const fr = (t: number, d: number): XY => { const a = front(t), q = dirXY(a, rim(t)); return [a[0] + q[0] * d, a[1] + q[1] * d] }
/** The same line, d metres out from the rim. */
const rm = (t: number, d: number): XY => fr(t, lineLen(t) + d)

/** The stands are built in eleven straight sections: points on their chords, from the front edge or the rim. */
const chord = (f: (t: number, d: number) => XY, t: number, d: number): XY => { const k = Math.max(0, Math.min(10, Math.floor(((t + 1) * 11) / 2))), a = -1 + (2 * k) / 11; return mixXY(f(a, d), f(a + 2 / 11, d), ((t - a) * 11) / 2) }

/** Stations round the lower bowl, north to south: field wall, front of the cross aisle, top row, its height. */
type Stn = { f: XY; a: XY; t: XY; z: number }
const B = (f: XY, a: XY, t: XY, z: number): Stn => ({ f, a, t, z })
/** Back of the lower rows at y = v: well in under the suites, whose front bends less often than the rows. */
const top = (v: number): XY => fr(v / 87, 1.75)
const NORTH: Stn[] = [
  B([0, 60], [0, 86], [0, 101.3], 14.9), B([8.5, 60], [9.5, 86], [10, 101.3], 14.9), B([17, 60], [19, 86], [20, 101.2], 14.9),
  B([25, 60], [27.5, 85.7], [29.5, 100.8], 14.9), B([30, 59.6], [37.5, 82.6], [41.5, 98.3], 15.2), B([31.6, 55.5], [45.8, 77.3], [61, 87.8], 16.6),
  B([33, 49.5], [51.6, 69.8], top(86.6), 17.7), B([34.6, 42.5], [57.2, 59.5], top(74), 17.8), B([36.3, 35.5], [61, 47], top(55), 17.8),
  B([39, 27.5], [64.6, 31.8], top(36), 17.8),
]
const SOUTH: Stn[] = [
  B([39, -27.5], [64.6, -31.8], top(-36), 17.8), B([37.4, -35.5], [63, -46], top(-53), 17.8), B([36, -43], [60.2, -57], top(-70), 17.9),
  B([34.6, -50], [56, -68], top(-86.5), 18.6), B([32.8, -56.5], [51.2, -76.6], [73, -98.6], 20), B([31, -61.5], [45, -83], [62.5, -109], 20.9),
  B([27.5, -62.5], [36.5, -87.4], [38.5, -98.5], 14.6), B([19, -62.5], [25, -88.5], [26, -98.5], 14.6), B([9, -62.5], [11.5, -88.5], [12, -98.5], 14.6),
  B([0, -62.5], [0, -88.5], [0, -98.5], 14.6),
]
const AISLE_Z = 9.2, AISLE_W = 2.9
const past = (s: Stn): XY => { const q = dirXY(s.a, s.t); return [s.a[0] + q[0] * AISLE_W, s.a[1] + q[1] * AISLE_W] }

/** The upper decks: east and west differ by a metre in height (lidar). */
const DECK = { 1: { zf: 24.7, walk: 23.9, z0: 26.2, z1: 38.9 }, [-1]: { zf: 27.6, walk: 26.8, z0: 28.0, z1: 40.2 } } as Record<number, { zf: number; walk: number; z0: number; z1: number }>

// ---------------------------------------------------------------------------
// Letters, as centre lines in capital heights: the thin face of the stadium's
// name and the condensed capitals of the rim sign, both after the photos.
let CURVE = 3 // chords per curve: fewer in the small signs
const THIN: Record<string, [number, (p: Pen) => void]> = {
  E: [0.62, (p) => p.moveTo([0.52, 0.95]).lineTo([0.1, 0.95]).lineTo([0.1, 0.05]).lineTo([0.52, 0.05]).moveTo([0.1, 0.5]).lineTo([0.48, 0.5])],
  v: [0.52, (p) => p.moveTo([0.05, 0.68]).lineTo([0.26, 0.04]).lineTo([0.47, 0.68])],
  e: [0.58, (p) => p.moveTo([0.12, 0.36]).lineTo([0.47, 0.36]).cubicTo([0.47, 0.76], [0.1, 0.76], [0.1, 0.34], CURVE).cubicTo([0.1, -0.02], [0.34, -0.04], [0.46, 0.13], CURVE)],
  r: [0.38, (p) => p.moveTo([0.1, 0]).lineTo([0.1, 0.7]).moveTo([0.1, 0.46]).lineTo([0.2, 0.62]).lineTo([0.35, 0.65])],
  B: [0.68, (p) => p.moveTo([0.1, 0.5]).lineTo([0.1, 0.95]).lineTo([0.3, 0.95]).cubicTo([0.56, 0.95], [0.56, 0.54], [0.3, 0.52], CURVE).cubicTo([0.63, 0.52], [0.63, 0.05], [0.3, 0.05], CURVE).lineTo([0.1, 0.05]).lineTo([0.1, 0.5]).lineTo([0.3, 0.51])],
  a: [0.58, (p) => p.moveTo([0.46, 0.55]).cubicTo([0.28, 0.76], [0.08, 0.62], [0.09, 0.34], CURVE).cubicTo([0.1, 0.03], [0.32, -0.04], [0.46, 0.16], CURVE).moveTo([0.47, 0]).lineTo([0.47, 0.68])],
  n: [0.58, (p) => p.moveTo([0.1, 0]).lineTo([0.1, 0.7]).moveTo([0.1, 0.5]).cubicTo([0.2, 0.72], [0.46, 0.72], [0.46, 0.46], CURVE).lineTo([0.46, 0])],
  k: [0.52, (p) => p.moveTo([0.1, 0]).lineTo([0.1, 1]).moveTo([0.44, 0.68]).lineTo([0.14, 0.34]).moveTo([0.22, 0.43]).lineTo([0.47, 0])],
  S: [0.64, (p) => p.moveTo([0.53, 0.82]).cubicTo([0.38, 1.02], [0.08, 0.98], [0.1, 0.72], CURVE).cubicTo([0.14, 0.48], [0.54, 0.54], [0.54, 0.27], CURVE).cubicTo([0.5, -0.02], [0.18, 0], [0.07, 0.17], CURVE)],
  t: [0.36, (p) => p.moveTo([0.15, 0.88]).lineTo([0.15, 0.18]).lineTo([0.21, 0.05]).lineTo([0.34, 0.05]).moveTo([0.01, 0.64]).lineTo([0.33, 0.64])],
  d: [0.6, (p) => p.moveTo([0.48, 0]).lineTo([0.48, 1]).moveTo([0.48, 0.55]).cubicTo([0.28, 0.76], [0.08, 0.62], [0.09, 0.34], CURVE).cubicTo([0.1, 0.03], [0.32, -0.04], [0.48, 0.16], CURVE)],
  i: [0.22, (p) => p.moveTo([0.1, 0]).lineTo([0.1, 0.68]).moveTo([0.1, 0.84]).lineTo([0.1, 0.97])],
  u: [0.58, (p) => p.moveTo([0.1, 0.68]).lineTo([0.1, 0.24]).cubicTo([0.1, -0.02], [0.36, -0.02], [0.46, 0.2], CURVE).moveTo([0.46, 0.68]).lineTo([0.46, 0])],
  m: [0.9, (p) => p.moveTo([0.1, 0]).lineTo([0.1, 0.7]).moveTo([0.1, 0.5]).cubicTo([0.18, 0.72], [0.44, 0.72], [0.44, 0.46], CURVE).lineTo([0.44, 0]).moveTo([0.44, 0.5]).cubicTo([0.52, 0.72], [0.78, 0.72], [0.78, 0.46], CURVE).lineTo([0.78, 0])],
  ' ': [0.3, () => {}],
}
const BOLD: Record<string, [number, (p: Pen) => void]> = {
  H: [0.56, (p) => p.moveTo([0.1, 0]).lineTo([0.1, 1]).moveTo([0.42, 0]).lineTo([0.42, 1]).moveTo([0.1, 0.5]).lineTo([0.42, 0.5])],
  O: [0.56, (p) => p.moveTo([0.1, 0.08]).lineTo([0.1, 0.92]).lineTo([0.42, 0.92]).lineTo([0.42, 0.08]).lineTo([0.1, 0.08])],
  M: [0.72, (p) => p.moveTo([0.1, 0]).lineTo([0.1, 0.95]).lineTo([0.34, 0.3]).lineTo([0.58, 0.95]).lineTo([0.58, 0])],
  E: [0.48, (p) => p.moveTo([0.42, 0.92]).lineTo([0.1, 0.92]).lineTo([0.1, 0.08]).lineTo([0.42, 0.08]).moveTo([0.1, 0.5]).lineTo([0.38, 0.5])],
  F: [0.46, (p) => p.moveTo([0.42, 0.92]).lineTo([0.1, 0.92]).lineTo([0.1, 0]).moveTo([0.1, 0.5]).lineTo([0.38, 0.5])],
  T: [0.48, (p) => p.moveTo([0.02, 0.92]).lineTo([0.46, 0.92]).moveTo([0.24, 0.92]).lineTo([0.24, 0])],
  J: [0.48, (p) => p.moveTo([0.36, 1]).lineTo([0.36, 0.08]).lineTo([0.06, 0.08]).lineTo([0.06, 0.32])],
  A: [0.58, (p) => p.moveTo([0.05, 0]).lineTo([0.28, 0.96]).lineTo([0.51, 0]).moveTo([0.14, 0.24]).lineTo([0.42, 0.24])],
  C: [0.52, (p) => p.moveTo([0.42, 0.66]).lineTo([0.42, 0.92]).lineTo([0.1, 0.92]).lineTo([0.1, 0.08]).lineTo([0.42, 0.08]).lineTo([0.42, 0.34])],
  K: [0.55, (p) => p.moveTo([0.1, 0]).lineTo([0.1, 1]).moveTo([0.46, 1]).lineTo([0.14, 0.42]).moveTo([0.24, 0.58]).lineTo([0.47, 0])],
  S: [0.52, (p) => p.moveTo([0.42, 0.7]).lineTo([0.42, 0.92]).lineTo([0.1, 0.92]).lineTo([0.1, 0.66]).lineTo([0.42, 0.36]).lineTo([0.42, 0.08]).lineTo([0.1, 0.08]).lineTo([0.1, 0.3])],
  N: [0.58, (p) => p.moveTo([0.1, 0]).lineTo([0.1, 0.95]).lineTo([0.44, 0.05]).lineTo([0.44, 1])],
  V: [0.56, (p) => p.moveTo([0.05, 1]).lineTo([0.28, 0.05]).lineTo([0.51, 1])],
  I: [0.24, (p) => p.moveTo([0.12, 0]).lineTo([0.12, 1])],
  L: [0.46, (p) => p.moveTo([0.1, 1]).lineTo([0.1, 0.08]).lineTo([0.44, 0.08])],
  G: [0.54, (p) => p.moveTo([0.42, 0.68]).lineTo([0.42, 0.92]).lineTo([0.1, 0.92]).lineTo([0.1, 0.08]).lineTo([0.42, 0.08]).lineTo([0.42, 0.46]).lineTo([0.26, 0.46])],
  U: [0.56, (p) => p.moveTo([0.1, 1]).lineTo([0.1, 0.08]).lineTo([0.42, 0.08]).lineTo([0.42, 1])],
  R: [0.56, (p) => p.moveTo([0.1, 0]).lineTo([0.1, 0.92]).lineTo([0.42, 0.92]).lineTo([0.42, 0.48]).lineTo([0.1, 0.48]).moveTo([0.27, 0.48]).lineTo([0.45, 0])],
  ' ': [0.28, () => {}],
}
function word(font: typeof THIN, s: string, curve: number): { paths: Pt[][]; w: number } {
  const pen = new Pen(); let x = 0; CURVE = curve
  for (const c of s) { const g = new Pen(); font[c][1](g); pen.add(g, x); x += font[c][0] + (font === BOLD ? 0.05 : 0) }
  return { paths: pen.paths, w: x }
}

// ---------------------------------------------------------------------------
export function build(detail: boolean) {
  const D = detail
  const conc = new Part(), seat = new Part(), win = new Part(), white = new Part(), dark = new Part(), lamp = new Part()
  let last = 0
  const tick = (n: string) => { const t = [conc, seat, win, white, dark, lamp].reduce((a, p) => a + p.triangles, 0); if (process.env.PROF) console.log(D ? 'det' : 'low', n, t - last); last = t }
  // Everything is emitted through m(): local [u, v, z] -> model. mx mirrors a side, cx is its axis.
  let mx = 1, cx = CX
  const m = ([u, v, z]: V3): V3 => [cx + mx * u, v, Math.max(0, z)] // the feet of leaning struts stop at the ground
  const side = (s: number, f: () => void) => { mx = s; cx = CX; f(); mx = 1; cx = 0 }
  const both = (f: (s: number) => void) => { side(1, () => f(1)); side(-1, () => f(-1)) }
  cx = 0
  /** A convex polygon facing `hint` (local); ns are optional corner normals. */
  const face = (p: Part, P: V3[], hint: V3, ns?: V3[]) => {
    const n: V3 = [0, 0, 0]
    for (let i = 1; i < P.length - 1; i++) { const g = cross(sub(P[i], P[0]), sub(P[i + 1], P[0])); n[0] += g[0]; n[1] += g[1]; n[2] += g[2] }
    let o = P.map((_, i) => i)
    if (dot(n, hint) * mx < 0) o = o.reverse()
    const Q = o.map((i) => m(P[i])), N = ns && o.map((i) => unit([ns[i][0] * mx, ns[i][1], ns[i][2]]))
    for (let i = 1; i < Q.length - 1; i++) {
      if (Math.hypot(...cross(sub(Q[i], Q[0]), sub(Q[i + 1], Q[0]))) < 1e-5) continue
      p.tri(Q[0], Q[i], Q[i + 1], undefined, undefined, undefined, N && [N[0], N[i], N[i + 1]])
    }
  }
  const solid = (p: Part, A: V3[], C: V3[], o: { a?: boolean; b?: boolean; pb?: Part; skip?: number[]; round?: boolean } = {}) => {
    const k = A.length, c: V3 = [0, 0, 0]
    for (const q of [...A, ...C]) for (let i = 0; i < 3; i++) c[i] += q[i] / (2 * k)
    const out = (P: V3[]): V3 => { const g: V3 = [0, 0, 0]; for (const q of P) for (let i = 0; i < 3; i++) g[i] += q[i] / P.length; return sub(g, c) }
    const ca = A.reduce((s, q) => [s[0] + q[0] / k, s[1] + q[1] / k, s[2] + q[2] / k] as V3, [0, 0, 0] as V3), cb = C.reduce((s, q) => [s[0] + q[0] / k, s[1] + q[1] / k, s[2] + q[2] / k] as V3, [0, 0, 0] as V3)
    // soft: small parts share one normal per corner, a rounded edge at half the vertices
    const ax = unit(sub(cb, ca)), cn = (q: V3, c0: V3, e: number): V3 => { const r = unit(sub(q, c0)); return [r[0] + ax[0] * e, r[1] + ax[1] * e, r[2] + ax[2] * e] }
    const ea = o.a === false ? 0 : -0.6, eb = o.b === false ? 0 : 0.6, S = o.round
    for (let i = 0; i < k; i++) if (!o.skip?.includes(i)) { const j = (i + 1) % k, P = [A[i], A[j], C[j], C[i]]; face(p, P, out(P), S ? [cn(A[i], ca, ea), cn(A[j], ca, ea), cn(C[j], cb, eb), cn(C[i], cb, eb)] : undefined) }
    if (o.a !== false) face(p, A, out(A), S ? A.map((q) => cn(q, ca, ea)) : undefined)
    if (o.b !== false) face(o.pb ?? p, C, out(C), S ? C.map((q) => cn(q, cb, eb)) : undefined)
  }
  const at = (r: XY[], z: number): V3[] => r.map(([x, y]) => [x, y, z])
  const prism = (p: Part, r: XY[], z0: number, z1: number, topPart: Part | null = p) => solid(p, at(r, z0), at(r, z1), { a: z0 > 0.01 && topPart !== null, b: topPart !== null, pb: topPart ?? p, round: r.length === 4 && (!D || (p !== conc && (p !== dark || z1 - z0 < 2.6))) && Math.max(Math.hypot(r[1][0] - r[0][0], r[1][1] - r[0][1]), Math.hypot(r[2][0] - r[1][0], r[2][1] - r[1][1])) < (D ? 16 : 24) && Math.min(Math.hypot(r[1][0] - r[0][0], r[1][1] - r[0][1]), Math.hypot(r[2][0] - r[1][0], r[2][1] - r[1][1])) < (D ? 1.3 : 4.5) })
  const box = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, topPart: Part | null = p) => prism(p, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], z0, z1, topPart)
  /** An upright box about c, half length hl along e, half depth hd. */
  const block = (p: Part, c: XY, e: XY, hl: number, hd: number, z0: number, z1: number, topPart: Part | null = p) =>
    prism(p, ([[-1, -1], [1, -1], [1, 1], [-1, 1]] as XY[]).map(([i, j]) => [c[0] + e[0] * hl * i - e[1] * hd * j, c[1] + e[1] * hl * i + e[0] * hd * j] as XY), z0, z1, topPart)
  /** A square bar from a to b; thin bars get soft edges, and no ends where `caps` is false (they end inside something). */
  const bar = (p: Part, a: V3, b: V3, w: number, h = w, up: V3 = [0, 0, 1], caps = true) => {
    const d = unit(sub(b, a)); let r = cross(d, up); if (Math.hypot(...r) < 1e-3) r = cross(d, [0, 1, 0]); r = unit(r); const u = cross(r, d)
    const R = (q: V3): V3[] => ([[-1, -1], [1, -1], [1, 1], [-1, 1]] as XY[]).map(([i, j]) => [0, 1, 2].map((k) => q[k] + (i * w * r[k] + j * h * u[k]) / 2) as V3)
    solid(p, R(a), R(b), { a: caps, b: caps, round: Math.max(w, h) < (D ? 0.75 : 1.4) })
  }
  /** A thin three-sided lattice rod, open at its hidden ends. */
  const rod = (p: Part, a: V3, b: V3, w: number) => {
    const d = unit(sub(b, a)); let r = cross(d, [0, 0, 1]); if (Math.hypot(...r) < 1e-3) r = [1, 0, 0]; r = unit(r); const u = cross(r, d)
    const R = (q: V3): V3[] => [90, 210, 330].map((g) => { const c = Math.cos((g * Math.PI) / 180) * w * 0.62, s = Math.sin((g * Math.PI) / 180) * w * 0.62; return [0, 1, 2].map((k) => q[k] + c * r[k] + s * u[k]) as V3 })
    solid(p, R(a), R(b), { a: false, b: false, round: true })
  }
  type Z = number | number[]
  const zat = (z: Z, i: number) => (typeof z === 'number' ? z : z[i])
  /**
   * A closed band between an outer line O and an inner line I (same points),
   * from z0 to z1. Letters in `skip` leave out faces: o i t b, s and e for
   * the two ends. `paint` can give a face its own part.
   */
  const band = (p: Part, O: XY[], I: XY[], z0: Z, z1: Z, skip = '', paint: { o?: Part; i?: Part; t?: Part; b?: Part } = {}) => {
    const n = O.length, has = (k: string) => !skip.includes(k)
    const nr = (i: number): V3 => { const a = O[Math.max(0, i - 1)], b = O[Math.min(n - 1, i + 1)], q: XY = [b[1] - a[1], a[0] - b[0]], s = q[0] * (O[i][0] - I[i][0]) + q[1] * (O[i][1] - I[i][1]) < 0 ? -1 : 1; return unit([q[0] * s, q[1] * s, 0]) }
    const neg = (a: V3): V3 => [-a[0], -a[1], 0]
    for (let i = 0; i + 1 < n; i++) {
      const j = i + 1, a0 = zat(z0, i), a1 = zat(z0, j), b0 = zat(z1, i), b1 = zat(z1, j), h: V3 = [O[i][0] - I[i][0] + O[j][0] - I[j][0], O[i][1] - I[i][1] + O[j][1] - I[j][1], 0]
      const ni = nr(i), nj = nr(j), S = dot(ni, nj) > 0.8 ? [ni, nj, nj, ni] : undefined
      if (has('o')) face(paint.o ?? p, [[...O[i], a0], [...O[j], a1], [...O[j], b1], [...O[i], b0]], h, S)
      if (has('i')) face(paint.i ?? p, [[...I[i], a0], [...I[j], a1], [...I[j], b1], [...I[i], b0]], neg(h), S && (S.map(neg) as V3[]))
      if (has('t')) face(paint.t ?? p, [[...O[i], b0], [...O[j], b1], [...I[j], b1], [...I[i], b0]], [0, 0, 1])
      if (has('b')) face(paint.b ?? p, [[...O[i], a0], [...O[j], a1], [...I[j], a1], [...I[i], a0]], [0, 0, -1])
    }
    for (const [k, i, j] of [['s', 0, 1], ['e', n - 1, n - 2]] as [string, number, number][]) if (has(k)) face(p, [[...O[i], zat(z0, i)], [...I[i], zat(z0, i)], [...I[i], zat(z1, i)], [...O[i], zat(z1, i)]], [O[i][0] + I[i][0] - O[j][0] - I[j][0], O[i][1] + I[i][1] - O[j][1] - I[j][1], 0])
  }
  /** A wall along a line, w thick, from z0 up to z1 (per point). */
  const wall = (p: Part, L: XY[], w: number, z0: Z, z1: Z, skip = 'b') => {
    const e = L.map((_, i): XY => { const q = dirXY(L[Math.max(0, i - 1)], L[Math.min(L.length - 1, i + 1)]); return [-q[1], q[0]] })
    band(p, L.map((q, i) => [q[0] + (e[i][0] * w) / 2, q[1] + (e[i][1] * w) / 2] as XY), L.map((q, i) => [q[0] - (e[i][0] * w) / 2, q[1] - (e[i][1] * w) / 2] as XY), z0, z1, skip)
  }

  // -------------------------------------------------------------------------
  // Stepped rows between section lines. Row k: a riser at k/n of the line and
  // its tread; the first riser starts at zb.
  type Line = { a: XY; b: XY; zb: number; z0: number; z1: number }
  const rows = (L: Line[], n: number, paint: (cell: number, k: number) => Part | null, first: Part = conc) => {
    for (let c = 0; c + 1 < L.length; c++) {
      const A = L[c], C = L[c + 1], da = dirXY(A.b, A.a), dc = dirXY(C.b, C.a), na: V3 = [da[0], da[1], 0], nc: V3 = [dc[0], dc[1], 0]
      let open = true
      for (let k = 0; k < n; k++) {
        const p = paint(c, k); if (!p) { open = true; continue }
        const P = (S: Line, f: number, z: number): V3 => [...mixXY(S.a, S.b, f), z], zr = (S: Line, j: number) => mix(S.z0, S.z1, n > 1 ? j / (n - 1) : 0)
        const S0 = (S: Line) => S.zb, low = (S: Line) => (open ? S.zb : zr(S, k - 1))
        if (!D && n > 1) { // the low model draws each flight as a slope
          const zq = (S: Line, j: number) => mix(S.z0, S.z1, j / n)
          if (open) face(k === 0 ? first : dark, [P(A, k / n, S0(A)), P(C, k / n, S0(C)), P(C, k / n, zq(C, k)), P(A, k / n, zq(A, k))], [na[0] + nc[0], na[1] + nc[1], 0], [na, nc, nc, na])
          face(p, [P(A, k / n, zq(A, k)), P(C, k / n, zq(C, k)), P(C, (k + 1) / n, zq(C, k + 1)), P(A, (k + 1) / n, zq(A, k + 1))], [0, 0, 1])
          open = false; continue
        }
        face(k === 0 ? first : open ? dark : p, [P(A, k / n, low(A)), P(C, k / n, low(C)), P(C, k / n, zr(C, k)), P(A, k / n, zr(A, k))], [na[0] + nc[0], na[1] + nc[1], 0], [na, nc, nc, na])
        face(p, [P(A, k / n, zr(A, k)), P(C, k / n, zr(C, k)), P(C, (k + 1) / n, zr(C, k)), P(A, (k + 1) / n, zr(A, k))], [0, 0, 1])
        open = false
      }
    }
  }
  /** Split lines at the aisles: every inner line becomes two, 1.3 m apart. */
  const withAisles = (L: Line[], ends = [false, false], w = 1.3): { L: Line[]; aisle: boolean[]; sec: number[] } => {
    const o: Line[] = [], aisle: boolean[] = [], sec: number[] = []
    L.forEach((l, i) => {
      const e = dirXY(l.a, l.b), s: XY = [-e[1], e[0]], g = L[Math.min(L.length - 1, i + 1)], h = L[Math.max(0, i - 1)]
      const sg = (g.a[0] - h.a[0]) * s[0] + (g.a[1] - h.a[1]) * s[1] < 0 ? -1 : 1
      const mv = (d: number): Line => ({ ...l, a: [l.a[0] + s[0] * d * sg, l.a[1] + s[1] * d * sg], b: [l.b[0] + s[0] * d * sg, l.b[1] + s[1] * d * sg] })
      const plain = !D || (i === 0 && !ends[0]) || (i === L.length - 1 && !ends[1])
      if (plain) o.push(l); else { o.push(i === 0 ? l : mv(-w / 2), i === L.length - 1 ? l : mv(w / 2)); aisle.push(true); sec.push(-1) }
      if (i < L.length - 1) { aisle.push(false); sec.push(i) }
    })
    return { L: o, aisle, sec }
  }
  const N1 = D ? 9 : 2, N2 = D ? 7 : 2
  /** A stair mouth: a dark opening between concrete cheeks, set over the first rows of a flight. */
  const mouth = (l: Line, n: number, k: number, w = 2.6) => {
    const e = dirXY(l.a, l.b), s: XY = [-e[1], e[0]], len = Math.hypot(l.b[0] - l.a[0], l.b[1] - l.a[1]), d1 = (len * k) / n
    const P = (d: number, x: number): XY => [l.a[0] + e[0] * d + s[0] * x, l.a[1] + e[1] * d + s[1] * x], zt = mix(l.z0, l.z1, k / (n - 1)) + 0.35, zl = l.zb - 0.05
    for (const x of [-w / 2, w / 2]) wall(conc, [P(-0.5, x), P(d1 + 0.39, x)], 0.3, zl, zt)
    wall(conc, [P(d1 + 0.25, -w / 2 + 0.1), P(d1 + 0.25, w / 2 - 0.1)], 0.3, zl + 0.5, zt - 0.02, 'bse')
    band(dark, [P(-0.12, -w / 2 + 0.1), P(-0.12, w / 2 - 0.1)], [P(d1 + 0.12, -w / 2 + 0.1), P(d1 + 0.12, w / 2 - 0.1)], zl, zt - 0.62, 'bise')
  }

  tick('start')
  // The lower bowl. East keeps the tunnel at its north corner, and one at the south corner; both ends of the club block have slots.
  both((sx) => {
    const flightA = (s: Stn): Line => ({ a: s.f, b: s.a, zb: 0, z0: 1.7, z1: 8.7 }), flightB = (s: Stn): Line => ({ a: past(s), b: s.t, zb: AISLE_Z, z0: 10.6, z1: s.z })
    for (const S of [NORTH, SOUTH]) {
      const isN = S === NORTH
      // the axis stations are shared by both sides: no aisle there is lost, each side draws its half
      const A = withAisles(S.map(flightA), [isN, !isN])
      const hole = (sec: number, k: number) => {
        const f = (k + 0.5) / N1
        if (isN) return sx > 0 && sec === 4 && f < 0.72
        if (sx > 0 && sec === 5) return f < 0.66
        return sec === 8 && f < 0.45 // half of the players' tunnel in the middle of the south end
      }
      rows(A.L, N1, (c, k) => (A.aisle[c] ? (hole(A.sec[c - 1] ?? -9, k) && hole(A.sec[c + 1] ?? -9, k) ? null : !isN && c === A.aisle.length - 1 && k / N1 < 0.42 ? null : conc) : hole(A.sec[c], k) ? null : seat))
      // cheeks and floors of the tunnels
      const cheek = (l: Line, g: Line, f1: number) => wall(conc, [-0.015, f1].map((f) => { const p = mixXY(l.a, l.b, f), q = mixXY(g.a, g.b, f), t = dirXY(l.a, l.b), k = (q[0] - p[0]) * -t[1] + (q[1] - p[1]) * t[0] < 0 ? -1 : 1, e: XY = [-t[1] * k, t[0] * k], d = D ? 0.83 : 0; return [p[0] + e[0] * d, p[1] + e[1] * d] as XY }), 0.4, 0, [l.z0 + 0.9, mix(l.z0, l.z1, f1) + 1.1])
      const FL = S.map(flightA)
      if (isN && sx > 0) { cheek(FL[4], FL[5], 0.76); cheek(FL[5], FL[4], 0.76) }
      if (!isN && sx > 0) { cheek(FL[5], FL[6], 0.7); cheek(FL[6], FL[5], 0.7) }
      if (!isN) cheek(FL[8], FL[9], 0.5)
      // the cross aisle
      const G = S.map((s): Line => { const e = dirXY(s.a, s.t), g = dirXY(s.f, s.a); return { a: [s.a[0] - g[0] * 0.3, s.a[1] - g[1] * 0.3], b: [past(s)[0] + e[0] * 0.3, past(s)[1] + e[1] * 0.3], zb: 8.6, z0: AISLE_Z, z1: AISLE_Z } })
      rows(D ? withAisles(G, [isN, !isN]).L : G, 1, () => conc)
      // the rows behind it; the south end has only a short tier on a wall
      const T = isN ? S : S.slice(0, 6), W = withAisles(T.map(flightB), [isN, false])
      rows(W.L, N2, (c) => (W.aisle[c] ? conc : seat))
      if (D) T.forEach((s, i) => { if (i > 0 && i < T.length - 1 && i % 2 === (isN ? 1 : 0)) mouth(flightB(s), N2, 3) })
      if (!isN) {
        const U = withAisles(S.slice(6).map((s): Line => ({ a: past(s), b: s.t, zb: AISLE_Z, z0: 12.9, z1: s.z })), [false, true])
        rows(U.L, 3, (c) => (U.aisle[c] ? conc : seat))
        band(conc, U.L.map((l) => mixXY(l.a, l.b, 1.06)), U.L.map((l) => l.b), 13, 15.4, 'bi')
        band(conc, U.L.map((l) => mixXY(l.a, l.b, 1.06)), U.L.map((l) => l.b), 14.2, 15.4, 'tbose')
      }
    }
    // The club block at midfield: three flights of light seats with terraces between them.
    const n = D ? 6 : 2, cl = seq(1, -1, n).map((q): { p: XY; t: XY } => ({ p: [42.2 - 3.2 * q * q, 27.5 * q], t: top(36 * q) }))
    const F = (f0: number, f1: number, zb: number, z0: number, z1: number): Line[] => cl.map(({ p, t }) => ({ a: mixXY(p, t, f0), b: mixXY(p, t, f1), zb, z0, z1 }))
    const club = (f0: number, f1: number, zb: number, z0: number, z1: number, k: number, r: Part) => { const w = withAisles(F(f0, f1, zb, z0, z1)); rows(w.L, D || k === 1 ? k : 2, (c) => (w.aisle[c] ? white : conc), r) }
    club(0, 0.24, 0, 1.6, 4.3, 5, dark); club(0.24, 0.42, 4.3, 4.6, 4.6, 1, conc)
    club(0.42, 0.665, 4.6, 7.6, 12.2, 5, dark); club(0.665, 0.805, 12.2, 12.6, 12.6, 1, conc)
    club(0.805, 1, 12.6, 14.9, 17.8, 3, dark)
    if (D) for (const [f, z] of [[0.27, 4.6], [0.695, 12.6]]) for (let i = 0; i < n; i++) { // the counters at the back of each flight
      const P = (g: number, h: number) => { const a = cl[i], b = cl[i + 1]; return mixXY(mixXY(a.p, a.t, h), mixXY(b.p, b.t, h), g) }
      band(white, [P(0.14, f + 0.012), P(0.86, f + 0.012)], [P(0.14, f), P(0.86, f)], z - 0.1, z + 1.1, 'b')
      band(dark, [P(0.12, f + 0.075), P(0.88, f + 0.075)], [P(0.12, f + 0.05), P(0.88, f + 0.05)], z - 0.1, z + 0.85, 'b')
    }
    // its side walls, down to the pitch, with the slots of the sideline tunnels
    for (const [s, q] of [[NORTH[9], 0], [SOUTH[0], n]] as [Stn, number][]) {
      const L = seq(-0.012, 1, 4).map((f) => mixXY(s.f, s.t, f))
      wall(conc, L, 0.7, 0, [2.9, 6.6, 11.6, 15.7, 18.6])
      if (D) { const g = dirXY(s.f, s.t), e: XY = [0, q ? -1 : 1]; block(dark, [s.f[0] + g[0] * 4 + e[0] * 1.6, s.f[1] + g[1] * 4 + e[1] * 1.6], g, 4.4, 1.2, 0, 5.2) }
    }
    prism(conc, [past(SOUTH[5]), past(SOUTH[6]), SOUTH[6].t, [61, -108.4]], 0, 13.9)
    wall(conc, [past(SOUTH[6]), mixXY(past(SOUTH[6]), SOUTH[6].t, 1.06)], 0.35, 9, [13.4, 15.4], '')
    // the free south edge of the corner rows, and the wall under their back
    { const s = SOUTH[5], L = [s.a, past(s), s.t], e = dirXY(past(s), s.t); wall(conc, L.map((q, i) => (i === 2 ? [q[0] + e[0] * 0.5, q[1] + e[1] * 0.5] as XY : q)), 0.7, 0, [9.9, 11.7, 22.1]) }
    { const L = [SOUTH[3], SOUTH[4], SOUTH[5]].map((s) => { const e = dirXY(s.a, s.t); return [s.t[0] + e[0] * 0.1, s.t[1] + e[1] * 0.1] as XY }); wall(conc, L, 0.7, 0, [19.6, 21, 22]) }
  })

  // -------------------------------------------------------------------------
  tick('bowl')
  // The two sideline stands.
  both((sx) => {
    const K = DECK[sx], n = D ? 11 : 7, ts = seq(-1, 1, n), zr = K.z1 + 0.5, zs = zr - 4.3, zb = K.zf - 2.4
    const line = (t: number): Line => ({ a: fr(t, 2.4), b: rm(t, -0.3), zb: K.walk, z0: K.z0, z1: K.z1 })
    const under = (t: number, d: number) => mix(zb, zs, (d - 1) / (lineLen(t) - 1.3)) // the deck's underside, d from the front edge
    // rows: eleven sections, ten aisles
    const secs = 11, W = withAisles(seq(-1, 1, secs).map(line)), nr = D ? 10 : 2
    const LL = D ? W.L : ts.map(line), ai = D ? W.aisle : ts.map(() => false)
    rows(LL, nr, (c) => (ai[c] ? conc : seat))
    if (D) for (let i = 1; i < secs; i++) mouth(line(-1 + (2 * i) / secs), nr, 2, 2.4)
    const P = ts
    // walkway and front: the ribbon board on the deck's edge
    const mk = (d: number) => P.map((t) => fr(t, d)), mr = (d: number) => P.map((t) => rm(t, d))
    const A2 = LL.map((l) => l.a), A0 = LL.map((l) => { const e = dirXY(l.b, l.a); return [l.a[0] + e[0] * 2.1, l.a[1] + e[1] * 2.1] as XY })
    band(conc, A0, A2, 0, K.walk, 'oibse')
    band(dark, LL.map((l) => { const e = dirXY(l.b, l.a); return [l.a[0] + e[0] * 2.4, l.a[1] + e[1] * 2.4] as XY }), A0, zb, K.zf, 'b', { t: conc, i: conc })
    band(conc, LL.map((l) => { const e = dirXY(l.b, l.a); return [l.a[0] + e[0] * 2.4, l.a[1] + e[1] * 2.4] as XY }), A2, zb, K.walk, 'oitse')
    // the soffit, from the front edge out to the rim
    { const R = LL.map((l) => { const e = dirXY(l.a, l.b); return [l.b[0] + e[0] * 0.1, l.b[1] + e[1] * 0.1] as XY })
      for (let i = 0; i + 1 < LL.length; i++) face(conc, [[...A2[i], zb], [...A2[i + 1], zb], [...R[i + 1], zs], [...R[i], zs]], [0, 0, -1]) }
    // the rim: the dark sign band and its concrete cap
    { const e = LL.map((l) => dirXY(l.a, l.b)), O = LL.map((l, i) => [l.b[0] + e[i][0] * 0.6, l.b[1] + e[i][1] * 0.6] as XY), I = LL.map((l) => l.b)
      band(dark, O, I, zs, zr, '', { t: conc, i: conc, b: conc }) }
    // the ends: a plate in the shape of the raker
    for (const s of [-1, 1]) {
      const L = lineLen(s), ds = D ? [-0.1, 2.4, L * 0.55, L * 0.88, L + 0.35] : [-0.1, 2.4, L * 0.55, L + 0.35], q = ds.map((d) => fr(s, d)), e = dirXY(front(s), rim(s)), o: XY = [-e[1] * s, e[0] * s]
      const zt = [K.zf + 0.25, K.z0 + 0.7, mix(K.z0, K.z1, (L * 0.55 - 2.4) / (L - 2.7)) + (D ? 1.6 : 1.2), ...(D ? [K.z1 + 0.6] : []), zr + 0.25]
      band(conc, q.map((p): XY => [p[0] + o[0] * 0.55, p[1] + o[1] * 0.55]), q.map((p): XY => [p[0] - o[0] * 0.05, p[1] - o[1] * 0.05]), ds.map((d, i) => (i === 0 ? zb - 0.1 : under(s, Math.max(1, d)) - 0.7)), zt)
    }
    // The body under the deck: suites towards the pitch, dark concourses behind the columns.
    const face0 = 0.95, back = -13, tops = P.map((t) => under(t, lineLen(t) + back) + 0.4)
    const zc = 17.75, F0 = mk(face0), lv = sx > 0 ? [zc - 4, zc + 0.5, zc + 2.1, zc + 2.9, zb] : [zc - 4, zc + 0.8, zc + 3.1, zc + 4.4, zb]
    const paints = [conc, win, dark, win]
    for (let i = 0; i < 4; i++) band(paints[i], F0, mk(face0 + 1), lv[i], lv[i + 1], 'ise')
    if (D) { // bars between the suites
      const c = 16
      for (let i = 0; i <= c; i++) { const t = mix(-0.995, 0.995, i / c), p = chord(fr, t, face0 - 0.12), e = dirXY(front(t), rim(t)); for (const j of [1, 3]) block(white, p, e, 0.12, i % 4 ? 0.1 : 0.3, lv[j] - 0.02, lv[j + 1] + (j > 1 ? -0.02 : 0.02)) }
    }
    band(dark, mr(back), F0, 0, tops, 'itbse')
    for (const s of [-1, 1]) { // end walls of the body, with a dark opening on each floor
      const a = fr(s, 0.8), b = rm(s, back + 0.15), e = dirXY(a, b), o: XY = [-e[1] * s, e[0] * s], L = Math.hypot(b[0] - a[0], b[1] - a[1])
      band(conc, [a, b].map((p): XY => [p[0] + o[0] * 0.3, p[1] + o[1] * 0.3]), [a, b].map((p): XY => [p[0] - o[0] * 0.5, p[1] - o[1] * 0.5]), 0, [zb + 0.2, tops[0]], 'b')
      if (D && s < 0) for (const [z0, z1] of [[0.9, 3.4], [6.6, 11.4], [14.6, 20.4]]) block(dark, [mix(a[0], b[0], 0.6) + o[0] * 0.32, mix(a[1], b[1], 0.6) + o[1] * 0.32], e, L * 0.3, 0.1, z0, z1)
    }
    tick('deck')
    // Columns and rakers: twenty-two bays between twenty-three frames.
    const cols = seq(-0.985, 0.985, D ? 22 : 11)
    for (const t of cols) {
      const c = rm(t, -1.5), e = dirXY(front(t), rim(t)), L = lineLen(t), hw = D ? 0.5 : 0.75
      block(conc, c, e, 0.75, hw, 0, under(t, L - 1.5) + 0.3)
      const a = rm(t, -13.4), z = (d: number) => under(t, L + d)
      if (D) band(conc, [[a[0] - e[1] * 0.35, a[1] + e[0] * 0.35], [rm(t, 0.2)[0] - e[1] * 0.35, rm(t, 0.2)[1] + e[0] * 0.35]], [[a[0] + e[1] * 0.35, a[1] - e[0] * 0.35], [rm(t, 0.2)[0] + e[1] * 0.35, rm(t, 0.2)[1] - e[0] * 0.35]], [z(-13.4) - 1.3, z(0) - 0.7], [z(-13.4) + 0.2, z(0) + 0.2], 's')
    }
    // floors with their parapets, and the beam under the soffit
    for (const [z0, z1, f] of [[4, 6.3, 4.6], [12.2, 14.2, 12.8], [21.5, 24.1, 22.3]]) {
      band(conc, mr(-0.3), mr(-0.8), z0, z1); if (!D) continue
      band(conc, mr(-0.7), mr(back - 0.2), f - 0.5, f, 'oise')
      for (const s of [-1, 1]) band(conc, [rm(s, -0.6), rm(s, back)], [rm(s * 0.996, -0.6), rm(s * 0.996, back)], z0 + 0.1, z1 - 0.1)
    }
    band(conc, mr(-0.4), mr(-1), 29.2, 30.5)

    tick('frame')
    // Ramps: on each side of the club block three flights zigzag along the front.
    const mid = sx > 0 ? 1 : -4 // the club block is centred there, 43.5 m long
    for (const s of [-1, 1]) {
      const t0 = 0.9 * s, t1 = (mid + s * 21.4) / 101, k = D ? 5 : 2
      const flight = (ta: number, tb: number, za: number, zb2: number, d0: number, d1: number, round: boolean) => {
        const T = seq(ta, tb, k), O = T.map((t) => rm(t, d1)), I = T.map((t) => rm(t, d0)), zf = T.map((_, i) => mix(za, zb2, i / k)), O2 = T.map((t) => rm(t, d1 - 0.4))
        if (round) { const q = seq(0, 90, D ? 3 : 1).slice(1); for (const a of q) { const r = (a * Math.PI) / 180, w = d1 - d0; const dt = (Math.sin(r) * 2.6 * s) / 101; O.unshift(rm(ta + dt, d0 + 0.45 + Math.cos(r) * (w - 0.45))); O2.unshift(rm(ta + dt * 0.86, d0 + 0.05 + Math.cos(r) * (w - 0.45) * 0.86)); I.unshift(rm(ta + dt * 0.8, d0)); zf.unshift(za) } }
        if (!D) { band(conc, O, I, zf.map((z) => Math.max(0, z - 1.3)), zf.map((z) => z + 0.9)); return }
        band(conc, O, O2, zf.map((z) => Math.max(0, z - 1.5)), zf.map((z) => z + 1.2)) // parapet
        band(conc, O2, I, zf.map((z) => Math.max(0, z - 0.55)), zf, 'o')
      }
      flight(t0, t1, 22.5, 18.9, 0.95, 4, true)
      flight(t0, t1, 13.4, 9.8, 0.95, 4, true)
      flight(t0, mix(t0, t1, 0.62), 4.9, 1.2, 0.95, 4, true)
      if (D) { flight(t0, t1, 13.4, 18.6, -3.6, -1.9 + 0.9, false); flight(t0, t1, 4.9, 9.6, -3.6, -1.9 + 0.9, false) }
    }

    tick('ramps')
    // The club block: a glass front between piers under a plain band with the name.
    {
      const v0 = mid - 21.8, v1 = mid + 21.8, u1 = 131.6, ub = 119, g1 = 22.2, zt = 28
      box(conc, ub, u1, v0, v1, g1, zt); box(conc, ub, u1 - 0.1, v0, v1, 0, 1.4)
      box(win, 123, u1 - 0.5, v0 + 0.5, v1 - 0.5, 1.3, g1 + 0.1)
      box(conc, ub, ub + 5, v0 - 0.4, v1 + 0.4, 0, zt + 1) // the stair shafts behind
      const vs = [v0 + 0.6, mid - 13, mid + 13, v1 - 0.6]
      for (const v of vs) box(dark, u1 - 1.1, u1 - 0.05, v - 0.55, v + 0.55, 1.36, g1 + 0.04)
      box(dark, 122.5, u1 - 0.15, v0 + 0.1, v1 - 0.1, 8.9, 9.9)
      if (D) {
        const zz = [3.4, 5.9, 12.2, 14.6, 17.1, 19.6]
        for (const z of zz) box(white, u1 - 0.7, u1 - 0.28, v0 + 0.3, v1 - 0.3, z - 0.09, z + 0.09)
        for (let j = 0; j < 3; j++) { const c = Math.round((vs[j + 1] - vs[j]) / 2.3); for (let i = 1; i < c; i++) { const v = mix(vs[j], vs[j + 1], i / c); box(white, u1 - 0.7, u1 - 0.32, v - 0.09, v + 0.09, 1.36, g1 + 0.05, null) } }
        for (const s of [v0, v1]) { for (const u of [126, 128]) box(white, u - 0.09, u + 0.09, s === v0 ? s + 0.3 : s - 0.7, s === v0 ? s + 0.7 : s - 0.3, 1.36, g1 + 0.05); for (const z of zz) box(white, 124, u1 - 0.6, s === v0 ? s + 0.32 : s - 0.7, s === v0 ? s + 0.7 : s - 0.32, z - 0.09, z + 0.09) }
        // parapet and plant on the roof
        band(conc, [[u1, v0], [u1, v1]], [[u1 - 0.4, v0], [u1 - 0.4, v1]], zt - 0.1, zt + 0.7, 'b')
        for (const [a, b] of [[-12, 2], [-5, 1.4], [3, 1.8], [11, 1.5]]) box(white, 126.6, 128.8, mid + a - b, mid + a + b, zt - 0.1, zt + 1.2)
      }
      // the round canopy over the club door
      const rg = seq(-90, 90, D ? 12 : 4).map((a): XY => [u1 - 0.4 + 8.6 * Math.cos((a * Math.PI) / 180), mid - 1 + 9 * Math.sin((a * Math.PI) / 180)])
      band(dark, rg, rg.map((q): XY => [u1 - 0.4, q[1]]), 4.6, 5.3, 'i', { t: conc, b: conc })
      for (const s of [-1, 1]) block(white, [u1 + 5.6, mid - 1 + 4.2 * s], [1, 0], 0.3, 0.3, 0, 4.7)
    }
    tick('club')
    // floodlights on poles along the rim, and the camera box over midfield on the west
    if (D) for (let i = 0; i < 10; i++) {
      const t = -0.9 + (1.8 * i) / 9; if (Math.abs(Math.abs(t * 101) - 34) < 6) continue
      const p = chord(rm, t, 0.75), e = dirXY(front(t), rim(t))
      bar(white, [...p, zr - 2.6], [...p, zr + 4.4], 0.3); block(lamp, [p[0] - e[0] * 0.7, p[1] - e[1] * 0.7], e, 0.75, 0.55, zr + 3.4, zr + 4.6); block(white, chord(rm, t, 0.5), e, 0.5, 0.25, zr - 2.7, zr - 2.2)
    }
    if (sx < 0) { box(conc, 118.2, 122.6, -9, 1, zr - 1.6, zr + 1.5); box(seat, 117.6, 123, -9.6, 1.6, zr + 1.45, zr + 1.95); if (D) box(dark, 118, 118.5, -8, 0, zr + 0.2, zr + 1.2) }
  })

  // -------------------------------------------------------------------------
  tick('stands')
  // North end: an open deck at 20 m over the rows, a raised terrace round its back.
  both(() => {
    const inn: XY[] = [[0, 101.3], [20, 101.2], [29.5, 100.8], [41.5, 98.3], [54.5, 91], [61, 87.6], [73.5, 87.6]]
    const mid: XY[] = [[0, 121.4], [20, 121.4], [30, 119.8], [44, 115.4], [57, 108], [66, 100.6], [74.5, 94]]
    const out: XY[] = [[0, 126], [20, 126], [32, 125.3], [49, 122.6], [63, 116.6], [72, 110.6], [80, 103]]
    band(conc, mid, inn, 0, 20.1, 'bois')
    { const L = inn.slice(0, 6), q = L.map((p, i): XY => { const o = mid[i], e = dirXY(p, o); return [p[0] + e[0] * 0.4, p[1] + e[1] * 0.4] }); band(conc, q, L, 14.3, 20.95, 'bs') }
    wall(conc, [[60.6, 87.6], [73.5, 87.6], [76.4, 88.6]], 0.5, 0, 20.95)
    for (const [p, a, b] of [[dark, 0, 8], [conc, 8, 11.4], [dark, 11.4, 15.6]] as [Part, number, number][]) band(p, out, mid, a, b, 'bsti')
    band(conc, out, mid, 15.6, [22.4, 23.6, 24.2, 24.2, 24.2, 24.2, 24.2], 'bs')
    if (D) for (let i = 0; i < 6; i++) for (const f of i < 5 ? [0.02, 0.5] : [0.02, 0.5, 0.98]) { const p = mixXY(out[i], out[i + 1], f), e = dirXY(out[i], out[i + 1]); block(conc, [p[0] - e[1] * -0.2, p[1] + e[0] * 0.2], e, 0.5, 0.35, 0, 15.7) }
    band(conc, out, out.map((p, i): XY => { const e = dirXY(p, mid[i]); return [p[0] + e[0] * 0.4, p[1] + e[1] * 0.4] }), [22.3, 23.5, 24.1, 24.1, 24.1, 24.1, 24.1], [23.4, 24.6, 25.3, 25.3, 25.3, 25.3, 25.3], 'bs')
    const lip = (d: number) => mid.slice(1).map((p, i): XY => { const e = dirXY(p, inn[i + 1]); return [p[0] + e[0] * d, p[1] + e[1] * d] })
    band(dark, lip(0.25), lip(-0.2), [22.6, 23.2, 23.2, 23.2, 23.2, 23.2], [24.5, 25.1, 25.1, 25.1, 25.1, 25.1], '', { t: conc })
    // the ribbon board on the deck's front wall
    { const L = inn.slice(0, 5), o = (d: number) => L.map((p, i): XY => { const e = dirXY(mid[i], p); return [p[0] + e[0] * d, p[1] + e[1] * d] }); band(dark, o(0.3), o(-0.1), 16.9, 19.2, 's') }
    const along = (L: XY[], s: number): { p: XY; e: XY } => { const i = Math.min(L.length - 2, Math.floor(s)); return { p: mixXY(L[i], L[i + 1], s - i), e: dirXY(L[i], L[i + 1]) } }
    if (D) {
      // canopies on the terrace: tilted white panels on posts
      for (let i = 0; i < 6; i++) {
        const s = 1.75 + i * 0.62, a = along(mid, s), b = along(out, s), e = a.e, c0 = mixXY(a.p, b.p, 0.12), c1 = mixXY(a.p, b.p, 0.78), h = 2.6
        const q = (c: XY, d: number, z: number): V3 => [c[0] + e[0] * d, c[1] + e[1] * d, z]
        solid(white, [q(c0, -h, 26.1), q(c0, h, 27), q(c1, h, 27), q(c1, -h, 26.1)], [q(c0, -h, 26.35), q(c0, h, 27.25), q(c1, h, 27.25), q(c1, -h, 26.35)])
        for (const [c, d, z] of [[c0, -h + 0.3, 26.2], [c0, h - 0.3, 27], [c1, -h + 0.3, 26.2], [c1, h - 0.3, 27]] as [XY, number, number][]) rod(white, q(c, d, 24.1), q(c, d, z), 0.26)
      }
      // cabanas on the deck, a pool and its wall at the deck's corner
      for (let i = 0; i < 5; i++) {
        const s = 2.75 + i * 0.52, a = along(mid, s), g = dirXY(a.p, along(inn, s).p), c: XY = [a.p[0] + g[0] * 3.2, a.p[1] + g[1] * 3.2], e = a.e
        const C = (r: number, z: number): V3[] => ([[-1, -1], [1, -1], [1, 1], [-1, 1]] as XY[]).map(([x, y]) => [c[0] + e[0] * 2.1 * r * x + g[0] * 2 * r * y, c[1] + e[1] * 2.1 * r * x + g[1] * 2 * r * y, z])
        solid(white, C(1, 22.4), C(0.12, 23.6)); for (const k of [0, 1, 2, 3]) bar(white, [...C(0.92, 0)[k].slice(0, 2), 20] as unknown as V3, [...C(0.92, 0)[k].slice(0, 2), 22.5] as unknown as V3, 0.2, 0.2, [1, 0, 0], false)
        block(dark, [c[0] - g[0] * 1.2, c[1] - g[1] * 1.2], e, 1.7, 0.5, 20.05, 20.9)
      }
    }
    { const e = dirXY(inn[3], inn[4]), c: XY = [mix(inn[3][0], inn[4][0], 0.62) - e[1] * 2.2, mix(inn[3][1], inn[4][1], 0.62) + e[0] * 2.2]; block(conc, c, e, 4.3, 1.9, 20, 20.95); block(seat, c, e, 3.7, 1.35, 20.9, 21.05) }
    // the corner screen beside the upper deck
    { const e = dirXY([71, 99], [78.5, 91]), c: XY = [74.6, 95]; block(dark, c, e, 5.4, 0.7, 23.2, 30); block(seat, c, e, 5.6, 0.9, 30, 30.8); for (const s of [-3, 3]) block(white, [c[0] + e[0] * s, c[1] + e[1] * s], e, 0.5, 0.4, 0, 23.3) }
  })

  // -------------------------------------------------------------------------
  tick('north')
  // South end: a lower deck behind the short tier, side terraces and the glazed shelter between them.
  mx = 1; cx = -1
  {
    for (const s of [1, -1]) {
      mx = s
      // deck at 13.9 m and the terrace at 19 m
      band(conc, [[0, -108], [34, -108], [47, -104.5], [57, -100.5]], [[0, -98.4], [36.6, -98.4], [41.5, -96.8], [46.5, -86]], 0, 13.9, 'bos')
      prism(conc, [[33.6, -126], [33.6, -108.1], [47, -104.6], [57, -100.6], [64, -110.2], [68, -121], [68, -126]].reverse() as XY[], 0, 19)
      band(conc, [[33.9, -108.4], [47.1, -104.9], [56.9, -100.9]], [[33.9, -108], [47, -104.5], [57, -100.5]], 13, 20.1, 'b')
      // the white shelter at the corner of the short tier
      { const e = dirXY([39.5, -91.5], [46.5, -89]), c: XY = [44.6, -94.6]; block(conc, c, e, 4.2, 4.4, 0, 14.2); block(white, c, e, 4.4, 4.6, 16.2, 16.6); if (D) for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1], [0, -1], [0, 1]]) block(white, [c[0] + e[0] * 4 * a - e[1] * 4.2 * b, c[1] + e[1] * 4 * a + e[0] * 4.2 * b], e, 0.18, 0.18, 14.2, 16.3); else block(white, c, e, 3.4, 3.6, 14.1, 16.3) }
      // dark openings under the terraces (their outer face is not photographed)
      if (D) for (const [z0, z1] of [[0.8, 6.2], [9.6, 14]]) { box(dark, 35, 56, -126.12, -125.8, z0, z1); if (s > 0) box(dark, -32, 32, -126.12, -125.8, z0, z1) }
      // lift tower, and the block beside the board
      box(conc, 57.5, 64.5, -118.5, -109.4, 0, 32); box(dark, 56.9, 57.6, -115.5, -111.5, 20, 23)
      box(conc, 57.2, 67.6, -129.2, -121.2, 0, 25.6)
      if (D) { box(white, 57.2, 64.8, -118.8, -109.1, 31.9, 32.6); band(white, [[34, -126], [57, -126]], [[34, -125.7], [57, -125.7]], 19, 20.2, 'b') }
      if (D) for (let i = 0; i < 4; i++) { const x = 38 + i * 4.6; box(dark, x, x + 2.6, -119, -117.6, 18.9, 20) } // counters
    }
    mx = 1
    // the shelter: a ridge roof on a glass front
    const x0 = -33.4, x1 = 33.4
    box(conc, x0, x1, -126, -108, 0, 19)
    box(win, x0 + 0.4, x1 - 0.4, -123.6, -108.6, 18.9, 22.1)
    for (const [a, b, za, zb] of [[-107.6, -116.5, 22, 24.3], [-116.5, -124.4, 24.3, 22]] as number[][]) solid(white, [[x0, a, za], [x1, a, za], [x1, b, zb], [x0, b, zb]], [[x0, a, za + 0.3], [x1, a, za + 0.3], [x1, b, zb + 0.3], [x0, b, zb + 0.3]], { skip: a > -110 ? [2] : [0] })
    for (const x of [x0 + 0.3, x1 - 0.3]) { const g = (q: number): V3[] => [[q, -108.6, 22], [q, -116.5, 24.3], [q, -123.6, 22.2]]; solid(white, g(x), g(x - Math.sign(x) * 0.3)) }
    if (D) {
      for (let i = 0; i <= 9; i++) { const x = mix(x0 + 0.25, x1 - 0.25, i / 9); bar(conc, [x, -107.7, 22.36], [x, -116.5, 24.63], 0.25, 0.2); bar(conc, [x, -116.5, 24.63], [x, -124.3, 22.36], 0.25, 0.2); box(white, x - 0.12, x + 0.12, -108.7, -108.35, 18.96, 22.04) }
      box(white, x0 + 0.3, x1 - 0.3, -108.7, -108.3, 20.3, 20.5)
    }
    // the footbridges round the two open corners
    for (const s of [1, -1]) {
      mx = s
      const O: XY[] = [[101.5, -94.5], [98.6, -103], [90.6, -114.6], [77.6, -129.3], [67.5, -129.3]], I: XY[] = [[96.8, -96.5], [94.4, -101.6], [87, -111.6], [75, -124.6], [67.5, -124.6]]
      band(conc, O, I, 21.6, D ? 22.8 : 23.6)
      const o2 = O.map((p, i) => mixXY(p, I[i], 0.06)), i2 = I.map((p, i) => mixXY(p, O[i], 0.06))
      if (D) { band(white, O, o2, 22.8, 24.12, 'b'); band(white, i2, I, 22.8, 24.12, 'b') }
      for (let i = 1; i < 4; i++) for (const [p, q] of [[O[i], I[i]], [I[i], O[i]]]) { const c = mixXY(p, q, 0.12); block(white, c, dirXY(p, q), 0.45, 0.45, 0, 21.7) }
      // the block with the turquoise roof at the foot of the mast
      { const e = dirXY([74, -96], [90, -106]), c: XY = [82.6, -104.2]; block(conc, c, e, 5.4, 3.6, 0, 27.4); block(seat, c, e, 5.6, 3.8, 27.3, 28.1) }
    }
    mx = 1; cx = 0
  }

  // -------------------------------------------------------------------------
  tick('south')
  // The end boards: 110.8 m wide, 31.5 to 50 m high, each on eight white towers.
  const board = (xc: number, yi: number, yo: number, tip: number, s: 1 | -1, xs: number[], lights: number[], z0 = 31.5) => {
    const y0 = Math.min(yi, yo), y1 = Math.max(yi, yo), z1 = 50, h = 55.4, lo = (a: number, b: number): [number, number] => [Math.min(a, b), Math.max(a, b)]
    box(white, xc - h, xc + h, ...lo(yi + s * 0.5, yo), z0, z1 - 0.5)
    box(dark, xc - h + 0.4, xc + h - 0.4, ...lo(yi, yi + s * 0.6), z0 + 0.4, z1 - 0.57)
    box(seat, xc - h + 0.08, xc + h - 0.08, y0 + 0.3, y1 - 0.3, z1 - 0.6, z1 - 0.25)
    for (const y of [y0 - 0.1, y1 - 0.25]) box(white, xc - h - 0.1, xc + h + 0.1, y, y + 0.35, z1 - 0.7, z1 + 0.25)
    if (D) {
      box(conc, xc - h + 4, xc + h - 4, (y0 + y1) / 2 - 0.6, (y0 + y1) / 2 + 0.6, z1 - 0.3, z1 - 0.12)
      for (const e of [-1, 1]) for (let i = 0; i < 5; i++) box(dark, ...lo(xc + e * (h - 0.05), xc + e * (h + 0.1)), (y0 + y1) / 2 - 0.9, (y0 + y1) / 2 + 0.9, z0 + 1.8 + i * 3.4, z0 + 3.6 + i * 3.4)
    }
    const yf = yi + s * 1.6, yb = yo - s * 0.4
    for (const x of xs) {
      const W = 2.5, F = [-1, 1].flatMap((q) => [[x + q * W, yf], [x + q * W, yb]] as XY[]), w = D ? 0.62 : 1
      for (const [a, b] of D ? F : [[x, yf] as XY]) block(white, [a, b], [1, 0], w / (D ? 2 : 0.8), w / 2, 0, z0 + 0.1, null)
      block(white, [x, tip], [1, 0], w / 2, w / 2, 0, 38)
      bar(white, [x, tip, 37.8], [x, yo - s * 0.2, z1 - 1.2], w * 0.8, w * 0.8, [0, 0, 1], false)
      const lv = D ? (s < 0 ? [12.4, 24.8, 37.6] : [18.6, 37.6]) : [25]
      lv.forEach((z, i) => {
        if (!D) { bar(white, [x, tip, z], [x, yf, z], 0.7, 0.7, [0, 0, 1], false); return }
        for (const q of [-1, 1]) {
          rod(white, [x, tip, z], [x + q * W, yb, z], 0.44)
          { const zl = i ? lv[i - 1] : 0.4; rod(white, i % 2 ? [x, tip, zl] : [x + q * W, yb, zl], i % 2 ? [x + q * W, yb, z] : [x, tip, z], 0.34) }
        }
        if (D && z < z0) { rod(white, [x - W, yb, z], [x + W, yb, z], 0.36); bar(white, [x - W, yf, z], [x + W, yf, z], 0.36, 0.36, [0, 0, 1], false); const zl = i ? lv[i - 1] : 0.4; bar(white, [x - W, yf, i % 2 ? zl : z], [x + W, yf, i % 2 ? z : zl], 0.34) }
      })
      if (D) rod(white, [x - W, yf, 24.5], [x + W, yf, z0], 0.34)
    }
    // light frames standing on the board and reaching over its front
    for (const x of lights) {
      const w = D ? 0.42 : 0.8, a = yi - s * 3.4, b = yi + s * 2.4
      if (!D) block(white, [x, (a + b) / 2], [1, 0], 2.3, 2.8, 53.6, 54.4); if (!D) block(white, [x, b], [1, 0], 2.3, 0.4, z1 - 0.4, 53.7)
      if (D) for (const q of [-2.1, 2.1]) { bar(white, [x + q, b, z1 - 0.4], [x + q, b, 54.4], w, w, [1, 0, 0]); bar(white, [x + q, b, 54.2], [x + q, a, 54.2], w); if (D) { bar(white, [x + q, b - s * 0.1, z1 + 0.4], [x + q, a + s * 0.6, 54.1], 0.3); bar(white, [x + q, yi + s * 0.3, z1], [x + q, yi + s * 0.3, 54.1], 0.3, 0.3, [1, 0, 0], false) } }
      if (D) bar(white, [x - 2.1, b, 54.2], [x + 2.1, b, 54.2], w); block(white, [x, a], [1, 0], 2.6, 0.3, 52.4, 54.4)
      if (D) for (const q of [-1.7, 0, 1.7]) for (const z of [52.6, 53.6]) box(lamp, x + q - 0.6, x + q + 0.6, ...lo(a - s * 0.75, a - s * 0.25), z, z + 0.75)
      else box(lamp, x - 2.3, x + 2.3, ...lo(a - s * 0.75, a - s * 0.25), 52.6, 54.2)
    }
  }
  board(-5.5, 122.2, 128.4, 136.4, 1, [-54, -39, -26, -13, 2, 15, 27.5, 42.5], [-33.5, 22.5])
  board(0.5, -126, -131.4, -139.2, -1, [-48, -31.3, -18.6, -6, 7, 19.6, 32.3, 49], [-28.4, 28.6])
  // the sign hung under the north board, without its advertiser
  box(dark, -18, 7, 121.6, 122.1, 25.6, 30.4); for (const x of [-15, 4]) box(white, x - 0.35, x + 0.35, 122, 122.6, 24, 32)

  // -------------------------------------------------------------------------
  tick('boards')
  // Light masts: lattice booms leaning in over the rims.
  const lattice = (a: V3, b: V3, wa: number, wb: number, out: V3, n: number) => {
    const d = unit(sub(b, a)), r = unit(cross(d, out)), u = cross(r, d)
    const C = (t: number, k: number): V3 => { const w = mix(wa, wb, t) / 2, [i, j] = [[-1, -1], [1, -1], [1, 1], [-1, 1]][k & 3]; return [0, 1, 2].map((q) => mix(a[q], b[q], t) + i * w * r[q] + j * w * u[q]) as V3 }
    if (!D) { solid(white, [0, 1, 2, 3].map((k) => { const p = C(0, k); return [0, 1, 2].map((q) => mix(a[q], p[q], 0.55)) as V3 }), [0, 1, 2, 3].map((k) => { const p = C(1, k); return [0, 1, 2].map((q) => mix(b[q], p[q], 0.55)) as V3 }), { round: true }); return }
    for (let k = 0; k < 4; k++) {
      bar(white, C(0, k), C(1, k), 0.32, 0.32, out)
      for (let i = 0; i < n; i++) rod(white, C(i / n, i % 2 ? k + 1 : k), C((i + 1) / n, i % 2 ? k : k + 1), 0.24)
    }
  }
  /** The lamp rack: centre, unit direction along it, facing direction, half length. */
  const rack = (c: V3, e: XY, f: XY, hl: number) => {
    const P = (s: number, d: number): XY => [c[0] + e[0] * s + f[0] * d, c[1] + e[1] * s + f[1] * d]
    const n = Math.round(hl / 1.25)
    if (!D) { block(white, P(0, 0), e, hl, 0.9, c[2] - 1.9, c[2] + 1.9); block(lamp, P(0, 1.1), e, hl - 0.4, 0.4, c[2] - 1.6, c[2] + 1.6); return }
    for (const z of [-1.9, 1.75]) for (const d of [-1.1, 0.7]) block(white, P(0, d), e, hl, 0.15, c[2] + z - 0.15, c[2] + z + 0.15)
    for (let i = 0; i <= 2; i++) { const s = mix(-hl + 0.15, hl - 0.15, i / 2); for (const d of i % 2 ? [0.7] : [-1.1, 0.7]) block(white, P(s, d), e, 0.14, 0.14, c[2] - 1.9, c[2] + 1.75, null); for (const z of [-1.9, 1.75]) if (i % 2 === 0) block(white, P(s, -0.2), f, 0.85, 0.12, c[2] + z - 0.12, c[2] + z + 0.12) }
    for (const z of [-1, 0.85]) for (let i = 0; i < n; i++) { const s = mix(-hl + 0.8, hl - 0.8, i / (n - 1)); block(lamp, P(s, 1.12), e, 0.9, 0.42, c[2] + z - 0.66, c[2] + z + 0.66) }
  }
  both((sx) => {
    const zr = DECK[sx].z1 + 0.5
    for (const vh of sx > 0 ? [34.5, -33.5] : [30, -38]) { // sideline masts: twin legs
      const t = vh / 101 * 1.04, e = dirXY(front(t), rim(t)), a: XY = [-e[1], e[0]], ztop = sx > 0 ? 58.4 : 60.4
      const hd = rm(t, -13.4), G = (s: number, d: number, z: number): V3 => { const p = rm(t, d); return [p[0] + a[0] * s, p[1] + a[1] * s, z] }
      for (const s of [-4.9, 4.9]) {
        lattice(G(s, 2, zr - 1), G(s, -12.6, ztop - 3.4), 2.2, 1.5, [e[0], e[1], 0], 5)
        // the bracket down the outside of the sign band to the column
        const w = D ? 0.4 : 0.8
        bar(white, G(s, 2.4, zr + 0.2), G(s, 2.4, zr - 5.2), w, w, [1, 0, 0]); bar(white, G(s, 2.4, zr - 5), G(s, -0.9, zr - 10.6), w, w)
        if (D) { bar(white, G(s, 0.7, zr - 5), G(s, 2.4, zr - 5), w, w); bar(white, G(s, 0.8, zr + 0.1), G(s, 2.4, zr + 0.1), w); bar(white, G(s, 2.4, zr - 0.2), G(s, 0.8, zr - 4.9), 0.25) }
      }
      if (D) { for (const z of [zr + 1.4, zr - 2.4, zr - 5]) bar(white, G(-4.9, 2.4, z), G(4.9, 2.4, z), 0.34); for (let i = 0; i < 4; i++) bar(white, G(-4.9 + i * 2.45, 2.4, i % 2 ? zr - 2.4 : zr + 1.4), G(-2.45 + i * 2.45, 2.4, i % 2 ? zr + 1.4 : zr - 2.4), 0.24, 0.24, [0, 0, 1], false); bar(white, G(-4.6, -7, zr + 8.6), G(4.6, -7, zr + 8.6), 0.2) }
      else bar(white, G(-5, 2.2, zr - 1), G(5, 2.2, zr - 1), 1.2, 3.4)
      rack([...hd, ztop - 1.9], a, [-e[0], -e[1]], 7.6)
    }
    for (const s of [1, -1]) { // corner masts: one lattice tower, its head bent in over the deck's end
      const f: XY = s > 0 ? [89.4, 103.4] : [91.4, -104.6], h: XY = s > 0 ? [80.2, 95] : [82.4, -97.6], q = dirXY(f, h), zt = s > 0 ? 55 : 55.6, k = 41
      lattice([...f, 0], [...f, k], 3, 2.4, [q[0], q[1], 0], 7)
      lattice([f[0], f[1], k], [h[0] - q[0] * 0.4, h[1] - q[1] * 0.4, zt - 3.2], 2.4, 1.5, [q[0], q[1], 0], 4)
      rack([...h, zt - 1.9], [-q[1], q[0]], q, 5.2)
    }
  })

  // -------------------------------------------------------------------------
  tick('masts')
  // The escalator towers at the two north corners, joined to the stands by bridges.
  both(() => {
    const o: XY = [97, 112.6], e = dirXY([94.5, 101], [113, 117.6]), g: XY = [-e[1], e[0]]
    const P = (a: number, b: number): XY => [o[0] + e[0] * a + g[0] * b, o[1] + e[1] * a + g[1] * b], P3 = (a: number, b: number, z: number): V3 => [...P(a, b), z]
    const R = (z: number, k: number): V3[] => [P3(-9.4, -7.6, z), P3(10.6, -7.6, z), P3(10.6, 7.6, z + k), P3(-9.4, 7.6, z + k)]
    solid(seat, R(27.9, 0.9), R(28.3, 0.9))
    for (const a of D ? [-7.6, -4.2, 5.4, 8.8] : [-6, 7]) for (const b of [-5.6, 5.6]) block(white, P(a, b), e, 0.3, 0.3, 0, 27.9 + 0.9 * (b + 7.6) / 15.2)
    for (const z of D ? [7.4, 14.8, 22.2] : [22.2]) for (const [a0, a1] of [[-8, -3.8], [5, 9.2]]) prism(conc, [P(a0, -6), P(a1, -6), P(a1, 6), P(a0, 6)], z - 0.5, z)
    // crossing flights
    for (let i = 0; i < 3; i++) for (const b of [-2.9, 2.9]) { if (!D && b > 0) continue; const up = (i + (b > 0 ? 1 : 0)) % 2, z0 = i * 7.4 + 0.2, a0 = up ? 5.4 : -4.2, a1 = up ? -4.2 : 5.4; bar(conc, P3(a0, b, z0 + 0.4), P3(a1, b, z0 + 7.6), 2.2, 1.7) }
    if (D) {
      for (const [a0, a1] of [[-7.6, -4.2], [5.4, 8.8]]) for (const b of [-5.6, 5.6]) for (let i = 0; i < 4; i++) { const z = [0.2, 7.2, 14.6, 22][i], z2 = [7, 14.4, 21.8, 27.6][i]; bar(white, P3(i % 2 ? a1 : a0, b, z), P3(i % 2 ? a0 : a1, b, z2), 0.2, 0.2, [0, 0, 1], false) }
      for (const z of [7.4, 14.8, 22.2]) for (const [a0, a1] of [[-8, -3.8], [5, 9.2]]) for (const b of [-5.95, 5.95]) wall(white, [P(a0, b), P(a1, b)], 0.12, z, z + 1.1)
      for (let i = 0; i < 7; i++) { const a = -9 + i * 3.2; bar(white, P3(a, -7.5, 27.85), P3(a, 7.5, 28.73), 0.22, 0.3) }
    }
    // bridge to the stand's end at each upper level
    for (const z of D ? [14.2, 22.6] : [22.6]) { band(conc, [P(-4, -5.7), [98.4, 97.4]], [P(-7.9, -5.7), [94.8, 97.8]], z - 0.6, z); if (D) { band(white, [P(-4, -5.7), [98.4, 97.4]], [P(-4.15, -5.7), [98.25, 97.4]], z, z + 1.1, 'b'); band(white, [P(-7.75, -5.7), [94.95, 97.8]], [P(-7.9, -5.7), [94.8, 97.8]], z, z + 1.1, 'b') } }
  })

  // -------------------------------------------------------------------------
  tick('esc')
  // Names. The rim sign runs along the arc; u is metres along it for a reader outside.
  if (D) {
    const LOGO: Pt[][] = [[[0.16, 1], [0.72, 1], [0.6, 0.76], [0.04, 0.76]], [[-0.02, 0.62], [0.54, 0.62], [0.42, 0.38], [-0.14, 0.38]], [[0.16, 0.24], [0.72, 0.24], [0.6, 0], [0.04, 0]]]
    /** Centre lines drawn as raised strokes: mitred, with closed sides and ends; corner normals are shared, so edges look soft. */
    const letters = (paths: Pt[][], r: number, depth: number, place: (u: number, v: number, w: number) => V3, back: boolean) => {
      const o = place(0, 0, 0), ax = (u: number, v: number, w: number) => unit(sub(place(u, v, w), o)), U = ax(1, 0, 0), V = ax(0, 1, 0), F = ax(0, 0, 1)
      const nrm = (a: number, b: number, c: number): V3 => [0, 1, 2].map((k) => a * U[k] + b * V[k] + c * F[k]) as V3
      for (const raw of paths) {
        const shut = raw.length > 2 && Math.hypot(raw[0][0] - raw[raw.length - 1][0], raw[0][1] - raw[raw.length - 1][1]) < 1e-6, q = shut ? raw.slice(0, -1) : raw, n = q.length
        const S = q.map((p, i) => {
          const a = shut ? q[(i + n - 1) % n] : q[Math.max(0, i - 1)], b = shut ? q[(i + 1) % n] : q[Math.min(n - 1, i + 1)]
          const d0 = i || shut ? dirXY(a, p) : dirXY(p, b), d1 = i < n - 1 || shut ? dirXY(p, b) : dirXY(a, p), t = dirXY([0, 0], [d0[0] + d1[0], d0[1] + d1[1]])
          const l: XY = [-t[1], t[0]], k = Math.min(1.45, 1 / Math.max(0.5, -l[0] * d0[1] + l[1] * d0[0]))
          const q0 = shut || (i > 0 && i < n - 1) ? 0 : i ? 0.4 : -0.4 // free ends lean outwards, so their caps face out
          return [1, -1].map((s) => ({ f: place(p[0] + s * l[0] * r * k, p[1] + s * l[1] * r * k, depth), g: place(p[0] + s * l[0] * r * k, p[1] + s * l[1] * r * k, 0), nf: nrm(s * l[0] * 0.35 + q0 * t[0], s * l[1] * 0.35 + q0 * t[1], 1), ng: nrm(s * l[0] + q0 * t[0], s * l[1] + q0 * t[1], 0) }))
        })
        for (let i = 0; i < (shut ? n : n - 1); i++) {
          const [a, b] = [S[i], S[(i + 1) % n]]
          face(white, [a[0].f, b[0].f, b[1].f, a[1].f], F, [a[0].nf, b[0].nf, b[1].nf, a[1].nf])
          if (back) face(white, [a[0].g, b[0].g, b[1].g, a[1].g], [-F[0], -F[1], -F[2]])
          for (const j of [0, 1]) face(white, [a[j].g, b[j].g, b[j].f, a[j].f], a[j].ng, [a[j].ng, b[j].ng, b[j].nf, a[j].nf])
        }
        if (!shut) for (const [e, g] of [[S[0], S[1]], [S[n - 1], S[n - 2]]]) face(white, [e[0].g, e[1].g, e[1].f, e[0].f], sub(e[0].f, g[0].f), [e[0].ng, e[1].ng, e[1].nf, e[0].nf])
      }
    }
    /** Text of cap height h, `len` long, its left end at u0. */
    const text = (font: typeof THIN, s: string, h: number, len: number, place: (u: number, v: number, w: number) => V3, weight: number, depth: number, back = false, coarse = false) => {
      const g = word(font, s, coarse ? 2 : 3), k = len / g.w
      letters(g.paths.map((q) => q.map(([a, b]): Pt => [a * k, b * h])), weight / 2, depth, place, back);
    }
    const mark = (h: number, place: (u: number, v: number, w: number) => V3, depth: number, back = false) => { // the bank's three bars
      for (const q of LOGO) { const f = (w: number) => q.map(([a, b]) => place(a * h, b * h, w)); solid(seat, f(0), f(depth), { a: back }) }
    }
    for (const s of [1, -1]) {
      const zr = DECK[s].z1 + 0.5
      // reader outside the east side has north on the right, on the west side south
      const rimAt = (y: number) => (u: number, z: number, w: number): V3 => { const t = (s * (y + u)) / 107.4, r = chord(rm, t, 0.27 + w); return [CX + s * r[0], r[1], zr - 4.3 + z] }
      // arc length against v: 101 m of v are about 107.4 m of rim
      for (const y of [-104, 74]) text(BOLD, 'HOME OF THE JACKSONVILLE JAGUARS', 2.15, 30, (u, v, w) => rimAt(y)(u, v + 1.05, w), 0.3, 0.2)
      for (const y of [-64.5, s > 0 ? 45.5 : 50]) { text(THIN, 'EverBank Stadium', 1.75, 16.6, (u, v, w) => rimAt(y)(u + 1.9, v + 1.2, w), 0.24, 0.2, false, true); mark(1.7, (u, v, w) => rimAt(y)(u + 0.3, v + 1.2, w), 0.2) }
      // the club block's name
      const mid = s > 0 ? 1 : -4, front2 = (u: number, v: number, w: number): V3 => [CX + s * (131.55 + w), mid + s * u, 23.2 + v]
      text(THIN, 'EverBank Stadium', 3.5, 30.6, (u, v, w) => front2(u - 13.6, v, w), 0.46, 0.35); mark(3.3, (u, v, w) => front2(u - 17, v, w), 0.35)
      // the name standing on the end board, read from the pitch
      const y = s > 0 ? 123.6 : -127.4, xc = s > 0 ? -6 : 0.5, up = (u: number, v: number, w: number): V3 => [xc + s * u, y - s * w, 50.6 + v]
      text(THIN, 'EverBank Stadium', 2.5, 23.4, (u, v, w) => up(u - 9.6, v, w), 0.34, 0.4, true, true); mark(2.4, (u, v, w) => up(u - 13, v, w), 0.4, true)
      for (const z of [51.2, 52.4]) box(white, xc - 14, xc + 14, y + (s > 0 ? 0.02 : -0.42), y + (s > 0 ? 0.42 : -0.02), z, z + 0.2)
      for (let i = 0; i <= 6; i++) { const x = xc - 13.8 + i * 4.6; box(white, x - 0.12, x + 0.12, y + (s > 0 ? 0.1 : -0.5), y + (s > 0 ? 0.5 : -0.1), 49.5, 52.5) }
    }
  }
  tick('names')
  return { conc, seat, win, white, dark, lamp }
}

type Parts = ReturnType<typeof build>
const materials = (p: Parts) => [
  { part: p.conc, material: finish('everbank-concrete', 0xd2cdc3) },
  { part: p.seat, material: finish('jaguars-teal', 0x4f9fbd) },
  { part: p.win, material: PALETTE.window },
  { part: p.white, material: finish('everbank-white', 0xf4f3ee) },
  { part: p.dark, material: finish('video-board', 0x4a4f57) },
  { part: p.lamp, material: { ...finish('floodlight-glass', 0xc3cbd0), floodlight: () => 1 } },
]
if (import.meta.main) {
  for (const [detail, file, maxTris, maxBytes] of [[false, 'jax-everbank-stadium.glb', 6500, 250_000], [true, 'jax-everbank-stadium.detail.glb', 40000, 1_500_000]] as const) {
    const parts = materials(build(detail)), tris = parts.reduce((n, { part }) => n + part.triangles, 0)
    for (const { part, material } of parts) console.log(material.name.padEnd(18), part.triangles)
    const glb = writeGlb('EverBank Stadium', parts, {
      license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
      bearing: 17, osm: 'relation/2305417', height: 60.4,
    })
    const out = new URL(`../models/${file}`, import.meta.url).pathname
    await Bun.write(out, glb)
    console.log(`${out}: ${tris} triangles, ${glb.length} bytes`)
    if (tris > maxTris || glb.length > maxBytes) console.error('BUDGET EXCEEDED')
  }
}
