/**
 * Werfthalle Wismar: the covered building dock of the Wismar shipyard, 395 m
 * long and 72 m high, in its pattern of white, aqua and grey stripes.
 * Original procedural geometry, CC0-1.0.
 *
 *   bun generators/wismar-werfthalle.ts
 *
 * writes models/wismar-werfthalle.glb (low) and .detail.glb (detail).
 *
 * Frame: y along the hall to the dock gate (north-east), x to the south-east,
 * z up, metres; bearing 58.8 (the long sides of the OSM outline). Origin
 * 11.44004 E, 53.89845 N. Heights below are over the yard, 3.3 m in the state
 * grid and level to 0.2 m round the hall. The map stands a model on the lowest
 * ground under it, and here its terrain dips to the water at the dock gate, so
 * the finished model is raised by LIFT and every foot runs down to y = 0: in
 * the GLB the yard is at y = 2.4. Elevation 0.
 *
 * Features
 * 1. One huge plain box under a very flat gable.
 * 2. The cladding: vertical stripes in white, pale aqua, aqua and grey, which
 *    change colour 50 m up. Every face is transcribed from photos.
 * 3. The dock gate, off centre in the harbour end, in a frame standing 3 m
 *    proud under a deep header; its own weathered stripes.
 * 4. The low aisle along the town side with its windows and rooflights, and
 *    the four-storey office block at its end.
 * Secondary: 24 rooflight strips on each slope, the ridge vent, chimneys, the
 * window band and plinth of both ends, the service doors, the screen on the
 * north-west side, louvres, the sign board. Detail only: gate slats, window
 * bays, small louvres, roof pods, office windows bay by bay.
 *
 * Sources
 * - OSM, (c) OpenStreetMap contributors, ODbL: way/89375270 (Halle 60, the
 *   hall), way/89375265 (Halle 70, the aisle with the office block).
 * - (c) GeoBasis-DE/M-V: DOM1 surface model and DGM bare earth, 1 m,
 *   https://www.geodaten-mv.de/dienste/dom_wcs , .../dgm_wcs ; digital
 *   orthophoto, .../adv_dop ; cadastre (ALKIS), .../alkis_wms . The cadastre
 *   draws hall, aisle and gate frame in one outline.
 * - Published: 72 m high, 155 m wide, over 395 m long; yard sold to
 *   Thyssenkrupp Marine Systems (TKMS) on 10 June 2022,
 *   https://de.wikipedia.org/wiki/MV_Werften_Wismar ,
 *   https://www.thyssenkrupp.com/en/newsroom/press-releases/pressdetailpage/thyssenkrupp-marine-systems-acquires-mv-werften-228887
 * - Photos (https://commons.wikimedia.org/wiki/File:<name>), opened and used:
 *   "Disney Adventure (54735682746).jpg", Steffen Zahn, August 2025, CC BY 4.0
 *     (E; the newest, cladding unchanged, sign board in place)
 *   "Wismar Werfthalle 2024-12.jpg", Mussklprozz, 2024, CC BY-SA 4.0 (W)
 *   "Wismar Kuhweide 2024-12.jpg", Mussklprozz, 2024, CC BY-SA 4.0 (SE)
 *   "Wismar Marienkirche Panorama Heiligengeistkirche Hafen.jpg",
 *     Mussklprozz, 2024, CC BY-SA 4.0 (SE)
 *   "Wismar Werfthalle.jpg", E-W, 2018, CC BY-SA 4.0 (E)
 *   "MVW Wismar kl.jpg", Sebastian Krauleidis, CC BY-SA 4.0 (S, aerial; its
 *     date 2014 is wrong, the MV Werften board is later)
 *   "Wismar Hafen Werft. 2.JPG", Siegfried von Brilon, 2013, CC BY-SA 3.0 (NE)
 *   "Wismarer Werft.JPG", Dolos, 2005, CC BY-SA 3.0 (NW)
 *
 * Measured (DOM): hall 157 by 395 m, 3 m wider to the south-east than OSM's
 * way; eaves 66.7 m and ridge 72.8 m over the yard, parapets 1.1 m more;
 * aisle 12.5 falling to 11.4 m, office 14.2 m; the gate frame, every rooflight
 * and chimney. Stripe edges, gate, window bands and louvres were read from
 * photos rectified on those edges, to about 1 m. Estimated: chimney tops,
 * office window sizes, the door heights.
 *
 * Simplified: hairline shades between neighbouring stripes are merged to four
 * tones; the gate's rust streaks are left out.
 * The sign board on the town side still carried the former yard's name in
 * August 2025. It is drawn blank (SIGN below removes it).
 * Not modelled: the pipe bridge to the next hall, the quay and the dock's
 * floating gate, the neighbouring Halle 50 and the hall beside it.
 * Doubts: the north-west stripes beyond the neighbouring halls rest on a 2005
 * photo; the foot of that side is hidden behind boats and stays plain. No
 * night photo was found, so only the windows glow. One plain
 * dark tone serves the board, the ridge vent, the doors and the brown louvres.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

type XY = [number, number]
type Tone = 'W' | 'P' | 'A' | 'G'
/** Stripes as [end, tone], in the units of the photo they were read from. */
type Stripes = Array<[number, Tone]>

const SIGN = true
const X0 = -77.4, X1 = 79.6, Y0 = -197.8, Y1 = 197.4, XR = (X0 + X1) / 2
const TIER = 49.7, BEV = 0.5
const LIFT = 2.4 // the yard over the dip at the dock gate in the map's terrain
const roofAt = (x: number): number => 72.8 - Math.abs(x - XR) * (6.1 / 78.5)
const topAt = (x: number): number => roofAt(x) + 1.1

function build(detail: boolean) {
  const tone: Record<Tone, Part> = { W: new Part(), P: new Part(), A: new Part(), G: new Part() }
  const win = new Part(), dark = new Part()

  // ----- solids --------------------------------------------------------------
  function poly(part: Part, q: V3[], out: V3) {
    let n: V3 = [0, 0, 0]
    q.forEach((a: V3, i: number) => {
      const b = q[(i + 1) % q.length]
      n = [n[0] + (a[1] - b[1]) * (a[2] + b[2]), n[1] + (a[2] - b[2]) * (a[0] + b[0]), n[2] + (a[0] - b[0]) * (a[1] + b[1])]
    })
    const pts = n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0 ? [...q].reverse() : q
    for (let i = 1; i < pts.length - 1; i++) part.tri(pts[0], pts[i], pts[i + 1])
  }
  /** A convex prism from outline a to the like outline b. */
  function prism(part: Part, a: V3[], b: V3[]) {
    const c = [0, 1, 2].map((k: number) => [...a, ...b].reduce((s: number, p: V3) => s + p[k], 0) / (2 * a.length))
    const face = (q: V3[]) => {
      const m = [0, 1, 2].map((k: number) => q.reduce((s: number, p: V3) => s + p[k], 0) / q.length)
      poly(part, q, [m[0] - c[0], m[1] - c[1], m[2] - c[2]])
    }
    face(a); face(b)
    a.forEach((_: V3, i: number) => { const j = (i + 1) % a.length; face([a[i], a[j], b[j], b[i]]) })
  }
  function box(part: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) {
    const r = (z: number): V3[] => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]
    prism(part, r(z0), r(z1))
  }

  /** The wall from a to b seen from outside (its right-hand side): s along it, h up, d out. */
  function wall(a: XY, b: XY) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), T: V3 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L, 0], N: V3 = [T[1], -T[0], 0]
    const P = (s: number, h: number, d = 0): V3 => [a[0] + T[0] * s + N[0] * d, a[1] + T[1] * s + N[1] * d, h]
    const quad = (part: Part, s0: number, s1: number, h0: number, h1: number, d = 0.06) => poly(part, [P(s0, h0, d), P(s1, h0, d), P(s1, h1, d), P(s0, h1, d)], N)
    const block = (part: Part, s0: number, s1: number, h0: number, h1: number, d: number, from = -0.3) =>
      prism(part, [P(s0, h0, from), P(s1, h0, from), P(s1, h1, from), P(s0, h1, from)], [P(s0, h0, d), P(s1, h0, d), P(s1, h1, d), P(s0, h1, d)])
    /** Cladding in two tiers; both share every joint, so no seam opens. */
    const clad = (upper: Stripes, lower: Stripes, from: number, to: number, z0: number, top: (p: V3) => number, d = 0, tier = TIER) => {
      const cuts = [from, to, ...[...upper, ...lower].map((e: [number, Tone]) => e[0])]
      const ridge = Math.abs(T[0]) > 0.5 ? (XR - a[0]) / T[0] : NaN
      if (ridge > from && ridge < to) cuts.push(ridge)
      const ss = [...new Set(cuts.filter((s: number) => s >= from && s <= to).map((s: number) => Math.round(s * 20) / 20))].sort((p: number, q: number) => p - q)
      const at = (list: Stripes, s: number): Tone => (list.find((e: [number, Tone]) => e[0] > s) ?? list[list.length - 1])[1]
      for (let i = 0; i < ss.length - 1; i++) {
        const s0 = ss[i], s1 = ss[i + 1], m = (s0 + s1) / 2
        if (s1 - s0 < 0.04) continue
        const t0 = top(P(s0, 0)), t1 = top(P(s1, 0))
        if (z0 < tier) poly(tone[at(lower, m)], [P(s0, z0, d), P(s1, z0, d), P(s1, tier, d), P(s0, tier, d)], N)
        const b = Math.max(z0, tier)
        poly(tone[at(upper, m)], [P(s0, b, d), P(s1, b, d), P(s1, t1, d), P(s0, t0, d)], N)
      }
    }
    return { P, N, T, L, quad, block, clad }
  }
  const map = (list: Stripes, f: (px: number) => number): Stripes => list.map(([px, t]: [number, Tone]): [number, Tone] => [f(px), t])
  /** Stripes read right to left become left to right. */
  const flip = (list: Stripes, L: number): Stripes => list.map(([s]: [number, Tone], i: number): [number, Tone] => [i === 0 ? L : L - list[i - 1][0], list[i][1]]).reverse()

  // ===== The stripes =========================================================
  // Town side, south end to north end; the rectified photo is 2000 px long.
  const seUp: Stripes = [[30, 'W'], [48, 'G'], [132, 'W'], [150, 'G'], [272, 'W'], [297, 'A'], [400, 'P'], [442, 'A'], [478, 'W'], [502, 'A'], [598, 'P'], [625, 'W'], [655, 'G'], [677, 'W'], [707, 'A'], [727, 'W'], [748, 'P'], [855, 'W'], [917, 'G'], [1037, 'A'], [1097, 'P'], [1207, 'W'], [1230, 'A'], [1250, 'W'], [1286, 'A'], [1310, 'P'], [1332, 'G'], [1362, 'W'], [1470, 'P'], [1490, 'A'], [1530, 'W'], [1577, 'A'], [1685, 'W'], [1713, 'A'], [1843, 'W'], [1868, 'G'], [1965, 'W'], [1985, 'G'], [2001, 'W']]
  const seLo: Stripes = [[30, 'W'], [48, 'G'], [132, 'W'], [150, 'G'], [188, 'W'], [240, 'P'], [272, 'W'], [297, 'G'], [400, 'P'], [442, 'G'], [478, 'P'], [540, 'A'], [557, 'P'], [582, 'A'], [625, 'W'], [677, 'P'], [707, 'G'], [727, 'P'], [748, 'A'], [820, 'P'], [855, 'W'], [917, 'P'], [1037, 'G'], [1097, 'P'], [1138, 'W'], [1207, 'P'], [1230, 'A'], [1250, 'P'], [1286, 'G'], [1332, 'P'], [1362, 'W'], [1385, 'P'], [1408, 'A'], [1425, 'P'], [1505, 'A'], [1530, 'P'], [1577, 'G'], [1667, 'P'], [1685, 'W'], [1713, 'G'], [1753, 'W'], [1803, 'P'], [1843, 'W'], [1868, 'G'], [1965, 'W'], [1985, 'G'], [2001, 'W']]
  // Harbour end, south-east corner to north-west corner, 1792 px.
  const neUp: Stripes = [[74, 'W'], [120, 'A'], [158, 'W'], [1057, 'P'], [1121, 'G'], [1165, 'P'], [1229, 'A'], [1277, 'P'], [1416, 'W'], [1482, 'A'], [1671, 'W'], [1707, 'A'], [1793, 'W']]
  const neLo: Stripes = [[74, 'W'], [120, 'G'], [158, 'P'], [1057, 'A'], [1165, 'A'], [1229, 'G'], [1277, 'A'], [1380, 'P'], [1416, 'W'], [1482, 'G'], [1671, 'W'], [1707, 'G'], [1793, 'W']]
  const header: Stripes = [[220, 'P'], [288, 'A'], [345, 'P'], [385, 'W'], [433, 'P'], [510, 'A'], [548, 'W'], [595, 'A'], [930, 'P'], [1041, 'A'], [1057, 'P']]
  const gate: Stripes = [[290, 'G'], [348, 'A'], [387, 'G'], [437, 'A'], [510, 'G'], [550, 'W'], [1057, 'G']]
  // Land end, north-west corner to south-east corner, 1792 px.
  const swUp: Stripes = [[72, 'W'], [104, 'A'], [214, 'W'], [244, 'P'], [323, 'A'], [383, 'P'], [422, 'W'], [470, 'P'], [548, 'A'], [587, 'W'], [636, 'G'], [972, 'W'], [1073, 'A'], [1165, 'G'], [1212, 'P'], [1275, 'A'], [1320, 'P'], [1456, 'W'], [1518, 'A'], [1695, 'W'], [1730, 'A'], [1793, 'W']]
  const swLo: Stripes = [[72, 'W'], [104, 'G'], [152, 'W'], [213, 'P'], [244, 'A'], [323, 'G'], [383, 'A'], [422, 'P'], [470, 'A'], [548, 'G'], [587, 'W'], [972, 'P'], [1073, 'G'], [1100, 'A'], [1165, 'P'], [1212, 'A'], [1275, 'G'], [1320, 'A'], [1420, 'P'], [1456, 'W'], [1518, 'G'], [1695, 'W'], [1730, 'G'], [1793, 'W']]
  // North-west side from the harbour end, px of the 2005 photo, as far as the
  // screen; then from the land corner, px of the 2024 photo.
  const nwUpA: Stripes = [[118, 'P'], [154, 'W'], [179, 'A'], [258, 'W'], [287, 'A'], [330, 'W'], [382, 'P'], [416, 'W'], [450, 'A'], [550, 'W'], [588, 'A'], [608, 'P'], [636, 'A'], [715, 'P'], [745, 'W'], [777, 'G'], [795, 'W'], [826, 'A'], [840, 'P'], [860, 'A'], [962, 'W'], [1018, 'G'], [1104, 'A'], [1190, 'G'], [1275, 'W']]
  const nwLoA: Stripes = [[118, 'P'], [154, 'W'], [179, 'G'], [258, 'W'], [287, 'G'], [330, 'P'], [382, 'A'], [416, 'P'], [450, 'G'], [472, 'W'], [550, 'P'], [588, 'G'], [608, 'P'], [636, 'A'], [672, 'P'], [715, 'A'], [745, 'W'], [777, 'P'], [795, 'W'], [826, 'G'], [840, 'P'], [860, 'A'], [925, 'P'], [962, 'W'], [1018, 'P'], [1104, 'G'], [1190, 'P'], [1275, 'W']]
  const nwUpB: Stripes = [[30, 'W'], [53, 'A'], [130, 'W'], [165, 'A'], [297, 'W'], [329, 'A'], [427, 'W'], [451, 'A'], [470, 'W'], [500, 'A'], [585, 'P'], [606, 'W'], [627, 'P'], [647, 'W'], [678, 'A'], [704, 'P']]
  const nwLoB: Stripes = [[30, 'W'], [53, 'G'], [130, 'W'], [165, 'G'], [297, 'W'], [329, 'G'], [427, 'P'], [451, 'G'], [470, 'P'], [500, 'G'], [585, 'P'], [606, 'W'], [627, 'P'], [647, 'W'], [678, 'G'], [704, 'P']]

  // ===== The hall ============================================================
  const LY = Y1 - Y0, LX = X1 - X0
  const SE = wall([X1, Y0], [X1, Y1]), NE = wall([X1, Y1], [X0, Y1]), NW = wall([X0, Y1], [X0, Y0]), SW = wall([X0, Y0], [X1, Y0])
  const t = (p: V3): number => topAt(p[0])
  SE.clad(map(seUp, (p: number) => p * LY / 2000), map(seLo, (p: number) => p * LY / 2000), BEV, LY - BEV, 0, () => topAt(X1))
  NE.clad(map(neUp, (p: number) => p * LX / 1792), map(neLo, (p: number) => p * LX / 1792), BEV, LX - BEV, 0, t)
  SW.clad(map(swUp, (p: number) => p * LX / 1792), map(swLo, (p: number) => p * LX / 1792), BEV, LX - BEV, 0, t)
  {
    const fa = (px: number): number => { const u = px - 97; return u / (5.135 - 0.00021 * u) }
    const fb = (u: number): number => u / (4.82 - 0.00035 * u)
    const join = (a: Stripes, b: Stripes): Stripes => [...map(a, fa), ...flip(map(b, fb), LY)]
    NW.clad(join(nwUpA, nwUpB), join(nwLoA, nwLoB), BEV, LY - BEV, 0, () => topAt(X0))
    // Louvres: the brown row under the eaves at the land end, the pale row lower down.
    for (const u of [155, 232, 306, 376]) { const s = LY - fb(u); NW.block(dark, s - 4, s + 4, 48.0, 51.4, 0.1) }
    for (const px of [233, 306, 452, 524, 667, 740, 882, 952]) { const s = fa(px); NW.block(tone.G, s - 3.4, s + 3.4, 26.9, 30.4, 0.15) }
    // The screen on the north-west side, over the neighbouring hall.
    NW.block(tone.P, Y1 + 28, Y1 + 44, 20, 69.9, 0.9, -1.4)
  }
  // Softened corners.
  for (const [x, y] of [[X0, Y0], [X1, Y0], [X1, Y1], [X0, Y1]] as XY[]) {
    const sx = Math.sign(x), sy = Math.sign(y), T = topAt(x)
    poly(tone.W, [[x - sx * BEV, y, 0], [x, y - sy * BEV, 0], [x, y - sy * BEV, T], [x - sx * BEV, y, T]], [sx, sy, 0])
  }
  // Roof, and the flashing round its edge.
  for (const [a, b] of [[X0, XR], [XR, X1]]) poly(tone.G, [[a, Y0, roofAt(a)], [b, Y0, roofAt(b)], [b, Y1, roofAt(b)], [a, Y1, roofAt(a)]], [0, 0, 1])
  const rim = (x0: number, x1: number, y0: number, y1: number) => {
    const r = (dz: number): V3[] => [[x0, y0, topAt(Math.min(X1, Math.max(X0, x0))) + dz], [x1, y0, topAt(Math.min(X1, Math.max(X0, x1))) + dz], [x1, y1, topAt(Math.min(X1, Math.max(X0, x1))) + dz], [x0, y1, topAt(Math.min(X1, Math.max(X0, x0))) + dz]]
    prism(tone.G, r(-1.5), r(0.1))
  }
  const O = 0.15, D = 1.1
  for (const [y0, y1] of [[Y0 - O, Y0 + D], [Y1 - D, Y1 + O]]) { rim(X0 - O, XR, y0, y1); rim(XR, X1 + O, y0, y1) }
  for (const [x0, x1] of [[X0 - O, X0 + D], [X1 - D, X1 + O]]) {
    const T = topAt(X0)
    box(tone.G, x0, x1, Y0 + D, Y1 - D, T - 1.5, T + 0.1)
  }
  // Rooflights across both slopes.
  const strip = (part: Part, xa: number, xb: number, y: number, z: (x: number) => number, w: number, h: number) => {
    const e = (x: number, dx: number): V3[] => [[x, y - w / 2, z(x) - 0.2], [x, y + w / 2, z(x) - 0.2], [x + dx, y + w * 0.34, z(x) + h], [x + dx, y - w * 0.34, z(x) + h]]
    prism(part, e(xa, 1.2), e(xb, -1.2))
  }
  const ys = [-185.7, 174.5]
  for (let k = 0; k < 11; k++) ys.push(-158.7 + 30 * k, -153 + 30 * k)
  for (const y of ys) { strip(tone.W, -68, -7, y, roofAt, 4.2, 1.1); strip(tone.W, 8.5, 69.5, y, roofAt, 4.2, 1.1) }
  box(dark, XR - 2.2, XR + 2.2, -178.5, 181.5, 72.3, 73.95)
  // Chimneys.
  for (const y of [-12.5, 59.5]) box(tone.G, 75.2, 77.2, y - 1, y + 1, 66, 76.7)
  box(tone.G, -43.2, -40.8, -195.9, -193.5, 68.5, 77.2)
  for (const x of [-50.4, -48.2]) box(tone.G, x - 0.5, x + 0.5, -195.6, -194.6, 68, 75.2)
  if (detail) for (const [x, y] of [[75.6, -194.6], [75.6, 194.2], [-55.5, 190.5]] as XY[]) {
    const z = roofAt(x), r = (w: number, h: number): V3[] => [[x - w, y - w, h], [x + w, y - w, h], [x + w, y + w, h], [x - w, y + w, h]]
    prism(tone.P, r(1.7, z - 0.3), r(1.7, z + 1.5)); prism(tone.P, r(1.7, z + 1.5), r(0.5, z + 3.1))
  }

  // ===== The dock gate =======================================================
  const px = (p: number): number => p * LX / 1792
  {
    const g0 = px(203), g1 = px(1057), j = px(22), HB = 62.7, F = 3.2
    const F0 = wall([X1, Y1 + F], [X0, Y1 + F])
    // Header and jambs: the front carries stripes, the rest is one colour.
    const top = (p: V3): number => topAt(p[0]) + 0.6
    F0.clad(map(header, px), map(header, px), g0, g1, HB, top, 0, 0)
    const cut = [g0, (X1 - XR), g1]
    for (let i = 0; i < 2; i++) {
      const [a, b] = [cut[i], cut[i + 1]], za = top(F0.P(a, 0)), zb = top(F0.P(b, 0))
      poly(tone.G, [F0.P(a, za), F0.P(b, zb), F0.P(b, zb, -F - 2), F0.P(a, za, -F - 2)], [0, 0, 1])
      poly(tone.G, [F0.P(a, za, -F - 2), F0.P(b, zb, -F - 2), F0.P(b, 68, -F - 2), F0.P(a, 68, -F - 2)], [0, -1, 0])
    }
    poly(tone.G, [F0.P(g0, HB), F0.P(g1, HB), F0.P(g1, HB, -F), F0.P(g0, HB, -F)], [0, 0, -1])
    for (const [s, k] of [[g0, 1], [g1, -1]]) {
      const zt = top(F0.P(s, 0))
      poly(tone.A, [F0.P(s, 0), F0.P(s, zt), F0.P(s, zt, -F - 2), F0.P(s, 0, -F - 2)], [k, 0, 0])
      F0.quad(tone.A, Math.min(s, s + k * j), Math.max(s, s + k * j), 0, HB, 0)
      poly(tone.A, [F0.P(s + k * j, 0), F0.P(s + k * j, HB), F0.P(s + k * j, HB, -F), F0.P(s + k * j, 0, -F)], [-k, 0, 0])
    }
    const Gt = wall([X1, Y1 + 1.4], [X0, Y1 + 1.4])
    Gt.clad(map(gate, px), map(gate, px), g0 + j, g1 - j, 0, () => HB, 0, 0)
    if (detail) for (let h = 5.6; h < HB - 3; h += 5.2) Gt.block(tone.P, g0 + j, g1 - j, h, h + 0.45, 0.35, 0)
  }

  // ===== Feet of the two ends ================================================
  /** A window band over the plinth, and doors through both. */
  const foot = (f: ReturnType<typeof wall>, bands: XY[], doors: Array<[number, number, number]>, from: number, to: number) => {
    const cuts = [...doors].sort((a: [number, number, number], b: [number, number, number]) => a[0] - b[0])
    let s = from
    for (const [a, b, h] of cuts) { if (a > s) f.block(tone.G, s, a, 0, 2.3, 0.12); f.quad(dark, a, b, 0, h, 0.06); s = b }
    if (to > s) f.block(tone.G, s, to, 0, 2.3, 0.12)
    for (const [a, b] of bands) {
      const n = Math.max(1, Math.round((b - a) / (detail ? 10 : 24)))
      for (let i = 0; i < n; i++) f.quad(win, a + (b - a) * i / n + (i ? 0.35 : 0), a + (b - a) * (i + 1) / n - (i < n - 1 ? 0.35 : 0), 2.45, 6.4)
    }
  }
  foot(NE, [[px(1124), px(1694)]], [[px(1066), px(1113), 3.5], [px(1716), px(1763), 3.5]], px(1057) + 0.1, LX - 0.6)
  foot(NE, [], [[px(136), px(200), 5.1]], 0.6, px(203) - 0.1)
  foot(SW, [[24, 51.3], [57.7, 135.5], [142.5, 151]], [[52.5, 56.5, 4.2], [137, 141, 5]], 18, LX - 0.6)

  // ===== The aisle and the office block ======================================
  {
    const AX = 109.2, ya = -143.5, yo = -184.3, zi = 12.5, zo = 11.4
    const za = (x: number): number => zi + (zo - zi) * (x - X1) / (AX - X1)
    const A = wall([AX, ya], [AX, Y1]), B = wall([AX, Y1], [X1, Y1])
    poly(tone.P, [A.P(0, 0), A.P(A.L, 0), A.P(A.L, zo), A.P(0, zo)], A.N)
    poly(tone.P, [B.P(0, 0), B.P(B.L, 0), B.P(B.L, zi), B.P(0, zo)], B.N)
    poly(tone.G, [[X1, ya, zi], [AX, ya, zo], [AX, Y1, zo], [X1, Y1, zi]], [0, 0, 1])
    prism(tone.G, [[AX - 0.5, ya, zo - 0.3], [AX + 0.2, ya, zo - 0.3], [AX + 0.2, ya, zo + 0.25], [AX - 0.5, ya, zo + 0.25]], [[AX - 0.5, Y1 + 0.12, zo - 0.3], [AX + 0.2, Y1 + 0.12, zo - 0.3], [AX + 0.2, Y1 + 0.12, zo + 0.25], [AX - 0.5, Y1 + 0.12, zo + 0.25]])
    for (let i = 0; i < 33; i++) strip(tone.W, 84.5, 105.8, -135.8 + 10.02 * i, za, 3.8, 0.8)
    // Windows, read off the aerial photo along the wall's vanishing line.
    const q = (p: number): number => (2180 / (2632 - p) - 1) / 0.00256
    for (const [a, b] of [[457, 478], [490, 518], [545, 572], [583, 637], [650, 720], [730, 797], [806, 868], [878, 897], [916, 936], [946, 998], [1008, 1058], [1080, 1113], [1122, 1165], [1175, 1200], [1224, 1264], [1272, 1308], [1316, 1352], [1357, 1370], [1383, 1402], [1409, 1441]] as XY[]) {
      const s0 = q(a), s1 = q(b), n = detail ? Math.max(1, Math.round((s1 - s0) / 7)) : 1
      for (let i = 0; i < n; i++) A.quad(win, s0 + (s1 - s0) * i / n + (i ? 0.25 : 0), s0 + (s1 - s0) * (i + 1) / n - (i < n - 1 ? 0.25 : 0), 2.6, 6.9)
    }
    A.block(tone.G, 0, A.L - 0.1, 0, 2.1, 0.12)
    B.quad(win, 2, 12.5, 2.6, 6.9); B.quad(win, 18.5, 27.5, 2.6, 6.9)
    B.quad(tone.W, 13.5, 17.5, 0, 4.8)

    const zt = 14.2
    box(tone.W, X1 - 0.5, AX, yo, ya, 0, zt)
    for (const [x0, x1, y0, y1] of [[X1, AX + 0.2, yo - 0.2, yo + 0.5], [X1, AX + 0.2, ya - 0.5, ya + 0.2], [AX - 0.5, AX + 0.2, yo + 0.5, ya - 0.5]]) box(tone.W, x0, x1, y0, y1, zt - 0.3, zt + 0.5)
    box(tone.G, X1 + 0.1, AX - 0.6, yo + 0.6, ya - 0.6, zt - 0.2, zt + 0.12)
    const S = wall([X1, yo], [AX, yo]), E = wall([AX, yo], [AX, ya])
    for (const [f, n] of [[S, detail ? 8 : 4], [E, detail ? 12 : 6]] as Array<[ReturnType<typeof wall>, number]>) {
      const w = (f.L - 1.6) / n
      for (let i = 0; i < n; i++) for (const h of [1.2, 4.6, 8.0, 11.4]) {
        if (f === S && h < 2 && 0.8 + w * i < 6) continue
        f.quad(win, 0.8 + w * i + 0.35, 0.8 + w * (i + 1) - 0.35, h, h + 1.6)
      }
    }
    // The entrance in the corner by the hall, under its canopy.
    S.quad(dark, 1.6, 4.4, 0, 2.6)
    S.block(tone.A, 0.8, 5.4, 3.0, 3.5, 3.6, 0)
    for (const s of [1.1, 4.8]) S.block(tone.A, s, s + 0.3, 0, 3.0, 3.4, 3.1)
  }

  // ===== The board and the small louvres on the town side ====================
  if (SIGN) SE.block(dark, 55 * LY / 2000, 152 * LY / 2000, 45.8, 57.4, 0.4)
  if (detail) for (const p of [158, 306, 455, 640, 862, 1090, 1319, 1549, 1704, 1858]) { const s = p * LY / 2000; SE.block(tone.G, s - 1.4, s + 1.4, 26, 29.2, 0.25) }

  // Raise everything but the feet (positions are stored glTF-wise: y is up).
  for (const p of [tone.W, tone.P, tone.A, tone.G, dark, win]) for (let i = 1; i < p.pos.length; i += 3) if (p.pos[i] > 0.001) p.pos[i] += LIFT

  const parts: Array<{ part: Part; material: MaterialSpec }> = [
    { part: tone.W, material: finish('cladding-white', 0xeef1ef) },
    { part: tone.P, material: finish('cladding-pale-aqua', 0xcce1e5) },
    { part: tone.A, material: finish('cladding-aqua', 0x98c5cc) },
    { part: tone.G, material: finish('cladding-grey', 0xb7c2c6) },
    { part: dark, material: finish('louvre-dark', 0x5a6673) },
    { part: win, material: PALETTE.window },
  ]
  return parts
}

if (import.meta.main) {
  const id = 'wismar-werfthalle'
  await Bun.write(`models/${id}.glb`, writeGlb(id, build(false)))
  await Bun.write(`models/${id}.detail.glb`, writeGlb(id, build(true)))
}
