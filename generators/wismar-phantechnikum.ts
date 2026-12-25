/**
 * phanTECHNIKUM (Technisches Landesmuseum Mecklenburg-Vorpommern), Zum
 * Festplatz 3, Wismar: the state museum of technology in an older three-winged
 * brick building around a court, converted with two metal-clad annexes: original procedural geometry, CC0-1.0.
 * bun generators/wismar-phantechnikum.ts
 * Writes models/wismar-phantechnikum.glb (Low) and .detail.glb (High).
 *
 * Model frame: x along the long front to the north-east, y into the court to
 * the north-west, z up, metres; bearing 316.45. OSM's long edges scatter from
 * 315.5 to 316.7 round that value (its east wing is drawn 2.5 deg askew); the
 * cadastre and the orthophoto lie square on it. Origin = the centroid of the
 * OSM outline, 11.4310484 E, 53.8936189 N. z = 0 is 23.4 m a.s.l., the level of
 * the forecourt and the court. The west wing stands in a bank: the street
 * beside it lies 3.4 m higher, so there only the upper storey shows.
 *
 * What makes it the phanTECHNIKUM, and how each is drawn
 * 1. The long, low red brick block, its white four-light windows in one even
 *    row under a tall anthracite tiled roof, hipped at the south corners.
 * 2. The open arcade under the front: eleven concrete posts, a white beam,
 *    blind windows and doors on the brick wall behind.
 * 3. The entrance box and the cafe box behind it in grey metal, glazed on
 *    their south-west sides.
 * 4. 35 zinc dormers with slanted cheeks (counted on the orthophoto).
 * 5. The solar field with a strip of skylight in the middle of the front slope;
 *    the strip is drawn in zinc grey, which is as light as it and unlit.
 * 6. The court side: pale half-panels beside narrow glass above, tall
 *    shop-like glass doors below; a big ten-light window on the west corner.
 * Detail model only: window frames and bars, glazing bars, panel joints,
 * gutters, downpipes, dormer eaves, panel lines of the solar field.
 * Left out: the bronze ship's propeller of the 2013 and 2015 photos (gone by
 * September 2024: the orthophoto shows its bare plinth); the concrete blocks,
 * bollards, light-well fence and terrace (ground); exhibits in the court
 * (movable); the letters "phan TECHNIKUM" (brand lettering; STYLE.md keeps
 * lettering for signs that are the landmark).
 *
 * Night: no night photo found; windows and glazed boxes glow, nothing is
 * floodlit, the solar field and its skylight stay dark.
 *
 * Sources
 * - OSM, (c) OpenStreetMap contributors, ODbL: way/184056040 (outline),
 *   way/390476052 and way/390476054 (the two boxes).
 * - (c) GeoBasis-DE/M-V: ALKIS cadastral map,
 *   https://www.geodaten-mv.de/dienste/alkis_wms; DOM1 surface model,
 *   https://www.geodaten-mv.de/dienste/dom_wcs; DGM bare earth,
 *   https://www.geodaten-mv.de/dienste/dgm_wcs; digital orthophoto 20 cm,
 *   flown 2024-09-05, https://www.geodaten-mv.de/dienste/adv_dop
 * - Identity: https://de.wikipedia.org/wiki/PhanTECHNIKUM, Wikidata Q2399460.
 * - Photos (Wikimedia Commons), opened and compared:
 *   "Verwaltunggebäude des Museums" (2013, sunlit, the front from the south), Wismarczyk, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Verwaltunggeb%C3%A4ude_des_Museums.JPG
 *   "Mecklenburg-Vorpommern, Wismar, PhanTECHNIKUM NIK 4639" (2015, from the south; front and west side), Nightflyer, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Mecklenburg-Vorpommern,_Wismar,_PhanTECHNIKUM_NIK_4639.JPG
 *   "... PhanTECHNIKUM NIK 4642" (2015, the front's west end), Nightflyer, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Mecklenburg-Vorpommern,_Wismar,_PhanTECHNIKUM_NIK_4642.JPG
 *   "... PhanTECHNIKUM NIK 4649" (2015, the court from the north), Nightflyer, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Mecklenburg-Vorpommern,_Wismar,_PhanTECHNIKUM_NIK_4649.JPG
 *
 * Measured / estimated
 * - Plan: ALKIS, to 0.1 m. It still draws the east wing at its old length; the
 *   orthophoto, the DOM and OSM all end it at y = 13.8.
 * - Boxes, dormers, hips, solar field: orthophoto.
 * - Heights: DOM1: ridge 37.5, wall head 31.0, boxes 27.35 m a.s.l.
 * - Front: window pitch 3.02 m and post positions by fitting the two street
 *   photos to the plan; heights scaled between ground and eaves.
 * - Court and west side: the same from NIK 4649 and 4639, seen at a slant, so
 *   positions there are good to about half a metre.
 * - Arcade depth 6.2 m: from how much closer the bays of its back wall stand in
 *   NIK 4639 than the posts before them; good to about half a metre.
 * - Estimated: the cafe box's glazing beyond the
 *   5 m the photo shows (OSM tags the box as glass).
 * - Doubts: no open photo shows the east side, the north ends of both wings,
 *   the court side of the east wing, the court front east of the cafe, or the
 *   front's ground floor beside the entrance box. They are plain brick here
 *   though real windows are likely. The single ground-floor window at the
 *   front's east end is real (NIK 4639).
 */
import { type MaterialSpec, Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { type Face, face, poly, prism, rect, save, type XY } from './wismar-alter-schwede'

const W0 = -41.1, E1 = 47.5, S = -14.34 // outer walls
const WC = -24.5, EC = 32.45, C = 0.64 // the walls to the court
const WN = 31.7, EN = 13.8 // the ends of the wings
const RW = -32.8, RE = 39.97, RS = -6.85, HIP = 24.7 // ridges
const EAVE = 7.7, WALL = 7.52, RIDGE = 14.1, KINK = 9.05 // the roof breaks at a fifth of its run
const A0 = -24.3, A1 = 9.4, BEAM = 3.1, AD = 6.2 // the arcade
const BX1 = 19.95, BS = -22.56, BN = 21.8, BZ = 3.95 // the two boxes

const mix = (a: XY, b: XY, t: number): XY => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
const at = (p: XY, z: number): V3 => [p[0], p[1], z]
/** Roof height at a fraction of the way from wall to ridge. */
const OUT = -0.053
const roofZ = (t: number) => (t < 0.2 ? EAVE + ((t - OUT) / (0.2 - OUT)) * (KINK - EAVE) : KINK + ((t - 0.2) / 0.8) * (RIDGE - KINK))

function build(detail: boolean): Array<{ part: Part; material: MaterialSpec }> {
  const brick = new Part(), tile = new Part(), zinc = new Part(), pale = new Part(), win = new Part(), solar = new Part()
  const hi = <X>(a: X, b: X): X => (detail ? a : b)
  const FS = face([W0, S], [E1, S]), FE = face([E1, S], [E1, EN]), FW = face([W0, WN], [W0, S]), FN = face([WC, WN], [W0, WN])
  const CS = face([EC, C], [WC, C]), CW = face([WC, C], [WC, WN]), CE = face([EC, EN], [EC, C])
  const fx = (x: number) => x - W0, cx = (x: number) => EC - x, wy = (y: number) => WN - y, cy = (y: number) => y - C

  // ----- walls ----------------------------------------------------------------------
  FS.quad(brick, 0, fx(A0), 0, WALL, 0); FS.quad(brick, fx(A0), fx(A1), BEAM, WALL, 0); FS.quad(brick, fx(A1), FS.L, 0, WALL, 0)
  for (const f of [FE, FW, FN, CS, CW, CE]) f.quad(brick, 0, f.L, 0, WALL, 0)
  // the square gable end of the east wing, cut off where the demolished part stood
  {
    const g = face([E1, EN], [EC, EN]), m = E1 - RE, e = 0.4
    const line: XY[] = [[-e, EAVE], [m * 0.2, KINK], [m, RIDGE], [g.L - (g.L - m) * 0.2, KINK], [g.L + e, EAVE]]
    g.flat(brick, [[0, 0], [g.L, 0], [g.L, WALL], ...[...line].reverse(), [0, WALL]].slice(0, 3) as XY[], 0)
    g.flat(brick, [[0, 0], [g.L, WALL], [0, WALL]], 0)
    g.flat(brick, [[-e, WALL], [g.L + e, WALL], line[4], line[3], line[1], line[0]], 0)
    g.flat(brick, [line[1], line[3], line[2]], 0)
    for (let i = 0; i < 4; i++) { // the verge
      const [a, b] = [line[i], line[i + 1]]
      g.plate(tile, [a, b, [b[0], b[1] - 0.28], [a[0], a[1] - 0.28]].map(([s, z]: number[]): XY => [s, Math.max(z, WALL)]), 0.1)
    }
  }
  // undersides
  for (const r of [rect(W0, WC, S, WN), rect(EC, E1, S, EN), rect(WC, EC, S + AD, C), rect(A1, EC, S, S + AD)]) poly(brick, r.map((p: XY): V3 => at(p, 0)), [0, 0, -1])

  // ----- the arcade -------------------------------------------------------------------
  {
    const back = face([A0, S + AD], [A1, S + AD])
    back.quad(brick, 0, back.L, 0, BEAM, 0)
    face([A0, S], [A0, S + AD]).quad(brick, 0, AD, 0, BEAM, 0)
    poly(pale, rect(A0, A1, S, S + AD).map((p: XY): V3 => at(p, BEAM)), [0, 0, -1])
    FS.block(pale, fx(A0), fx(A1) - 0.02, BEAM, BEAM + 0.34, 0.1)
    for (let i = 0; i < 11; i++) prism(pale, rect(-21.95 + 3.02 * i, -21.3 + 3.02 * i, S + 0.08, S + 0.75), 0, BEAM, '')
    const b = (x: number) => x - A0
    for (const x of [-14, -10.95, -7.95, -1.95, 1.05, 4.05]) back.block(pale, b(x) - 0.7, b(x) + 0.7, 1.55, BEAM, 0.06, 'kt') // blind windows
    for (const x of [-17.2, -4.6, 7.4]) { back.block(zinc, b(x) - 0.57, b(x) + 0.57, 0, 2.4, 0.07, 'kb'); back.quad(win, b(x) - 0.57, b(x) + 0.57, 2.4, BEAM, 0.06) } // doors under their transoms
    const foyer = face([A1, S + AD], [A1, S]) // the glazed wall of the foyer
    foyer.quad(win, 0, AD, 0, BEAM, 0)
    for (let i = 0; i <= hi(4, 2); i++) { const s = 0.06 + ((AD - 0.12) * i) / hi(4, 2); foyer.block(zinc, s - 0.06, s + 0.06, 0, BEAM, 0.08, 'ktb') }
  }

  // ----- the roof -----------------------------------------------------------------------
  const SW: XY = [W0, S], SE: XY = [E1, S], NE: XY = [E1, EN], NI: XY = [EC, EN], IE: XY = [EC, C], IW: XY = [WC, C], NC: XY = [WC, WN], NW: XY = [W0, WN]
  const J1: XY = [RW, RS], J2: XY = [RE, RS], G: XY = [RE, EN], H: XY = [RW, HIP]
  const slopes: [XY, XY, XY, XY, V3][] = [
    [SW, SE, J1, J2, [0, -1, 1]], [SE, NE, J2, G, [1, 0, 1]], [NI, IE, G, J2, [-1, 0, 1]], [IE, IW, J2, J1, [0, 1, 1]],
    [IW, NC, J1, H, [1, 0, 1]], [NC, NW, H, H, [0, 1, 1]], [NW, SW, H, J1, [-1, 0, 1]],
  ]
  for (const [a, b, ra, rb, n] of slopes) {
    const p = (t: number): [XY, XY] => [mix(a, ra, t), mix(b, rb, t)], [e0, e1] = p(OUT), [k0, k1] = p(0.2)
    poly(tile, [at(e0, EAVE), at(e1, EAVE), at(k1, KINK), at(k0, KINK)], n)
    poly(tile, ra === rb ? [at(k0, KINK), at(k1, KINK), at(ra, RIDGE)] : [at(k0, KINK), at(k1, KINK), at(rb, RIDGE), at(ra, RIDGE)], n)
    const side: V3 = [n[0], n[1], 0]
    poly(zinc, [at(e0, WALL), at(e1, WALL), at(e1, EAVE), at(e0, EAVE)], side) // the gutter board
    poly(zinc, [at(e0, WALL), at(e1, WALL), at(b, WALL), at(a, WALL)], [0, 0, -1])
    if (detail) { // a half-round gutter, as three facets, mitred by running along the eave
      const o = (q: XY, d: number): XY => [q[0] + n[0] * d, q[1] + n[1] * d]
      const prof: XY[] = [[0, EAVE - 0.16], [0.07, EAVE - 0.14], [0.13, EAVE - 0.02], [0, EAVE - 0.02]]
      for (let i = 0; i < 3; i++) { const [u, v] = [prof[i], prof[i + 1]]; poly(zinc, [at(o(e0, u[0]), u[1]), at(o(e1, u[0]), u[1]), at(o(e1, v[0]), v[1]), at(o(e0, v[0]), v[1])], i === 2 ? [0, 0, 1] : [n[0], n[1], i ? -0.5 : -1]) }
      for (const q of [e0, e1]) { const s = q === e0 ? -1 : 1, d = Math.hypot(e1[0] - e0[0], e1[1] - e0[1]); poly(zinc, prof.map(([k, z]: XY): V3 => at(o(q, k), z)), [(s * (e1[0] - e0[0])) / d, (s * (e1[1] - e0[1])) / d, 0]) }
    }
  }

  // ----- dormers ------------------------------------------------------------------------
  /** On face f at s; `half` the run from wall to ridge; `apron` a zinc sheet down to the eave. */
  const dormer = (f: Face, s: number, half: number, apron = false) => {
    const w = 0.8, i0 = 0.95, z0 = roofZ(i0 / half), z1 = 10.95, zb = 11.2, ib = (0.2 + (0.8 * (zb - KINK)) / (RIDGE - KINK)) * half, k = 0.2 * half
    poly(zinc, [f.P(s - w, z0 - 0.1, -i0), f.P(s + w, z0 - 0.1, -i0), f.P(s + w, z1, -i0), f.P(s - w, z1, -i0)], f.N)
    for (const d of [-1, 1]) poly(zinc, [f.P(s + d * w, z0 - 0.1, -i0), f.P(s + d * w, KINK - 0.1, -k), f.P(s + d * w, zb, -ib), f.P(s + d * w, z1, -i0)], [f.t[0] * d, f.t[1] * d, 0])
    const o = hi(0.08, 0)
    poly(zinc, [f.P(s - w - o, z1, -i0 + o), f.P(s + w + o, z1, -i0 + o), f.P(s + w + o, zb, -ib), f.P(s - w - o, zb, -ib)], [0, 0, 1])
    if (detail) {
      poly(zinc, [f.P(s - w - o, z1 - 0.1, -i0 + o), f.P(s + w + o, z1 - 0.1, -i0 + o), f.P(s + w + o, z1, -i0 + o), f.P(s - w - o, z1, -i0 + o)], f.N)
      for (const d of [-1, 1]) poly(zinc, [f.P(s + d * (w + o), z1 - 0.1, -i0 + o), f.P(s + d * (w + o), zb - 0.1, -ib), f.P(s + d * (w + o), zb, -ib), f.P(s + d * (w + o), z1, -i0 + o)], [f.t[0] * d, f.t[1] * d, 0])
      poly(zinc, [f.P(s - w - o, z1 - 0.1, -i0 + o), f.P(s + w + o, z1 - 0.1, -i0 + o), f.P(s + w + o, zb - 0.1, -ib), f.P(s - w - o, zb - 0.1, -ib)], [0, 0, -1])
    }
    const g = { z0: z0 + 0.2, z1: z1 - 0.28, w: 0.47 }
    f.block(pale, s - g.w, s + g.w, g.z0, g.z1, -i0 + 0.06, 'k', -i0)
    if (detail) for (const d of [-1, 1]) f.quad(win, s + d * 0.22 - 0.16, s + d * 0.22 + 0.16, g.z0 + 0.1, g.z1 - 0.1, -i0 + 0.12)
    else f.quad(win, s - 0.34, s + 0.34, g.z0 + 0.12, g.z1 - 0.12, -i0 + 0.12)
    if (apron) {
      const a = OUT * half, b = i0 - 0.02, q = (i: number, e: number, x: number) => f.P(s + x, roofZ(i / half) + e, -i)
      poly(zinc, [q(a, 0.07, -w), q(a, 0.07, w), q(b, 0.07, w), q(b, 0.07, -w)], [0, 0, 1])
      poly(zinc, [q(a, 0, -w), q(a, 0, w), q(a, 0.07, w), q(a, 0.07, -w)], f.N)
      for (const d of [-1, 1]) poly(zinc, [q(a, 0, w * d), q(b, 0, w * d), q(b, 0.07, w * d), q(a, 0.07, w * d)], [f.t[0] * d, f.t[1] * d, 0])
    }
  }
  const HM = RS - S, HW = RW - W0
  ;[-27.16, -19.06, -14.09, -7.14, -2.3, 3.89, 22.06, 28.2, 34.2, 40.5].forEach((x: number, i: number) => dormer(FS, fx(x), HM, i > 4))
  ;[-19.06, -14.15, -7.27, -2.1, 3.89, 9.94, 15.9, 21.9, 27.7].forEach((x: number, i: number) => dormer(CS, cx(x), HM, i > 3))
  const ys = [18.17, 13.83, 8.93, 4.97]
  for (const y of [...ys, -1.34, -7.08]) dormer(FW, wy(y), HW)
  for (const y of ys) dormer(CW, cy(y), HW)
  for (const y of [9.8, 4.6]) dormer(CE, EN - y, RE - EC, true)
  for (const y of [9.95, 4.6, -0.7, -6.0]) dormer(FE, y - S, E1 - RE, true)

  // ----- the solar field and its skylight, on the upper front slope -------------------------
  {
    const T = (y: number) => (y - S) / HM, q = (x: number, y: number, e: number): V3 => [x, y, roofZ(T(y)) + e]
    const slab = (part: Part, x0: number, x1: number, y0: number, y1: number, e: number) => {
      poly(part, [q(x0, y0, e), q(x1, y0, e), q(x1, y1, e), q(x0, y1, e)], [0, -1, 1])
      poly(part, [q(x0, y0, 0), q(x1, y0, 0), q(x1, y0, e), q(x0, y0, e)], [0, -1, 0]); poly(part, [q(x0, y1, 0), q(x1, y1, 0), q(x1, y1, e), q(x0, y1, e)], [0, 1, 0])
      poly(part, [q(x0, y0, 0), q(x0, y1, 0), q(x0, y1, e), q(x0, y0, e)], [-1, 0, 0]); poly(part, [q(x1, y0, 0), q(x1, y1, 0), q(x1, y1, e), q(x1, y0, e)], [1, 0, 0])
    }
    const y0 = S + 0.21 * HM, y1 = -7.75
    slab(solar, 5.5, 11.75, y0, y1, 0.12); slab(solar, 14.2, 20.5, y0, y1, 0.12); slab(zinc, 11.75, 14.2, y0, y1, 0.16)
    if (detail) { for (let i = 1; i < 3; i++) slab(zinc, 11.77, 14.18, y0 + ((y1 - y0) * i) / 3 - 0.04, y0 + ((y1 - y0) * i) / 3 + 0.04, 0.23); slab(zinc, 12.94, 13.01, y0 + 0.02, y1 - 0.02, 0.245) }
    if (detail) for (const x of [5.5, 14.2]) { // joints between the rows and columns of panels
      for (let i = 1; i < 4; i++) { const y = y0 + ((y1 - y0) * i) / 4; slab(tile, x + 0.02, x + 6.22, y - 0.03, y + 0.03, 0.17) }
      for (let i = 1; i < 4; i++) slab(tile, x + (6.25 * i) / 4 - 0.03, x + (6.25 * i) / 4 + 0.03, y0 + 0.02, y1 - 0.02, 0.185)
    }
    if (detail) for (const y of [28.1, 26.4]) { // two small roof windows at the north end of the west wing
      const r = (a: number, e: number): number => roofZ((a - W0) / HW) + e, a = -38.9, b = -38.2
      poly(zinc, [[a, y, r(a, 0.12)], [a, y + 0.7, r(a, 0.12)], [b, y + 0.7, r(b, 0.12)], [b, y, r(b, 0.12)]], [-1, 0, 1])
      poly(zinc, [[a, y, r(a, 0)], [a, y + 0.7, r(a, 0)], [a, y + 0.7, r(a, 0.12)], [a, y, r(a, 0.12)]], [-1, 0, 0])
      for (const [v, d] of [[y, -1], [y + 0.7, 1]]) poly(zinc, [[a, v, r(a, 0)], [b, v, r(b, 0)], [b, v, r(b, 0.12)], [a, v, r(a, 0.12)]], [0, d, 0])
      poly(zinc, [[b, y, r(b, 0)], [b, y + 0.7, r(b, 0)], [b, y + 0.7, r(b, 0.12)], [b, y, r(b, 0.12)]], [1, 0, 0])
    }
  }

  // ----- windows ---------------------------------------------------------------------------------
  /** A white window `n` lights wide and two high. */
  const cross = (f: Face, c: number, w: number, z0: number, z1: number, n = 2) => {
    if (!detail) { // a bold white surround with an upper and a lower pane
      f.block(pale, c - w, c + w, z0, z1, 0.06)
      const m = (z0 + z1) / 2, b = 0.15, k = n > 2 ? 2 : 1, p = (2 * w - b * (k + 1)) / k
      for (let i = 0; i < k; i++) for (const [a, e] of [[z0 + b, m - 0.08], [m + 0.08, z1 - b]]) f.quad(win, c - w + b + i * (p + b), c - w + b + i * (p + b) + p, a, e, 0.12)
      return
    }
    f.quad(win, c - w, c + w, z0, z1, 0.06)
    const b = 0.13, e = 0.14, m = (z0 + z1) / 2
    for (const [p, q, r, s] of [[c - w, c - w + b, z0, z1], [c + w - b, c + w, z0, z1], [c - w + b, c + w - b, z0, z0 + b], [c - w + b, c + w - b, z1 - b, z1]]) f.block(pale, p, q, r, s, e)
    for (let i = 1; i < n; i++) { const s = c - w + (2 * w * i) / n; f.block(pale, s - 0.06, s + 0.06, z0 + b, z1 - b, e, 'ktb', 0.06) }
    f.block(pale, c - w + b, c + w - b, m - 0.055, m + 0.055, e - 0.04, 'klr', 0.06)
    f.block(zinc, c - w - 0.04, c + w + 0.04, z0 - 0.09, z0, 0.17) // the sill
  }
  const front = [...Array.from({ length: 20 }, (_: unknown, i: number) => -26.1 + 3.02 * i), 35.75, 38.75, 41.75, 44.65]
  for (const x of front) cross(FS, fx(x), 0.7, 4.42, 6.27)
  cross(FS, fx(44.65), 0.7, 1.02, 2.87)
  for (let i = 0; i < 13; i++) cross(FW, wy(-5.25 + 2.7 * i), 0.66, 4.35, 6.9)
  cross(FW, wy(-10.8), 1.95, 4.35, 6.9, 5)
  /** A court window: a pale panel and beside it a narrow pane. */
  const half = (f: Face, c: number) => {
    f.block(pale, c - 0.68, c + 0.1, 4.36, 6.2, 0.06); f.quad(win, c + 0.1, c + 0.68, 4.36, 6.2, 0.06)
    if (detail) for (const [p, q, r, s] of [[c + 0.1, c + 0.18, 4.36, 6.2], [c + 0.6, c + 0.68, 4.36, 6.2], [c + 0.18, c + 0.6, 4.36, 4.44], [c + 0.18, c + 0.6, 6.12, 6.2]]) f.block(zinc, p, q, r, s, 0.13)
  }
  const tall = (f: Face, c: number, w = 0.68) => {
    f.quad(win, c - w, c + w, 0, 2.97, 0.06)
    if (detail) for (const [p, q, r, s] of [[c - w, c - w + 0.09, 0, 2.97], [c + w - 0.09, c + w, 0, 2.97], [c - w + 0.09, c + w - 0.09, 2.88, 2.97]]) f.block(zinc, p, q, r, s, 0.13, 'kb')
    else f.block(zinc, c - w - 0.06, c + w + 0.06, 2.97, 3.12, 0.12)
  }
  for (let i = 0; i < 13; i++) half(CS, cx(-23.2 + 3.05 * i))
  for (let i = 0; i < 11; i++) tall(CS, cx(-23.2 + 3.05 * i))
  for (let i = 0; i < 4; i++) half(CW, cy(2.75 + 4.75 * i))
  for (let i = 0; i < 6; i++) tall(CW, cy(5.5 + 2.7 * i))
  CW.block(zinc, cy(1.55), cy(2.55), 0, 2.6, 0.07) // the door in the corner

  // ----- the two boxes ------------------------------------------------------------------------------
  /** Walls to the outside only; a rim round a sunk roof. */
  const boxOf = (y0: number, y1: number, south: boolean) => {
    const r = 0.45, low = BZ - 0.25, w = face([A1, y1], [A1, y0]), e = face([BX1, y0], [BX1, y1]), n = south ? face([A1, y0], [BX1, y0]) : face([BX1, y1], [A1, y1])
    for (const f of [w, e, n]) f.quad(zinc, 0, f.L, 0, BZ, 0)
    const i0 = south ? y0 + r : y0, i1 = south ? y1 : y1 - r
    poly(zinc, rect(A1 + r, BX1 - r, i0, i1).map((p: XY): V3 => at(p, low)), [0, 0, 1]); poly(zinc, rect(A1, BX1, y0, y1).map((p: XY): V3 => at(p, 0)), [0, 0, -1])
    for (const [x0, x1, d, x] of [[A1, A1 + r, 1, A1 + r], [BX1 - r, BX1, -1, BX1 - r]]) { poly(pale, rect(x0, x1, y0, y1).map((p: XY): V3 => at(p, BZ)), [0, 0, 1]); poly(zinc, [[x, i0, low], [x, i1, low], [x, i1, BZ], [x, i0, BZ]], [d, 0, 0]) }
    const y = south ? i0 : i1
    poly(pale, rect(A1 + r, BX1 - r, south ? y0 : i1, south ? i0 : y1).map((p: XY): V3 => at(p, BZ)), [0, 0, 1]); poly(zinc, [[A1 + r, y, low], [BX1 - r, y, low], [BX1 - r, y, BZ], [A1 + r, y, BZ]], [0, south ? 1 : -1, 0])
    return { w, e, n }
  }
  /** Glazing from s0 to s1 in `cuts`, a double door in bay `door`. */
  const glaze = (f: Face, cuts: number[], door: number) => {
    const a = cuts[0], b = cuts[cuts.length - 1], Z = 2.93
    f.quad(win, a, b, 0, Z, 0.06)
    const k = hi(0.05, 0.08)
    cuts.forEach((s: number) => f.block(zinc, s - k, s + k, 0, Z, 0.14, 'kb'))
    if (!detail) return
    for (let i = 0; i < cuts.length - 1; i++) {
      const p = cuts[i] + k, q = cuts[i + 1] - k
      if (i === door) { const m = (p + q) / 2; f.block(zinc, m - 0.07, m + 0.07, 0, 2.62, 0.14, 'kb', 0.06); f.block(zinc, p, q, 2.62, 2.72, 0.13, 'klr', 0.06) } else for (const z of [0.98, 1.95]) f.block(zinc, p, q, z - 0.035, z + 0.035, 0.12, 'klr', 0.06)
    }
  }
  const a = boxOf(BS, S, true), b = boxOf(C, BN, false)
  glaze(a.w, [0.12, 1.1, 3.25, 5.4, 7.5], 3)
  const bl = b.w.L // s runs from the far end to the house
  glaze(b.w, [...Array.from({ length: 9 }, (_: unknown, i: number) => bl - 2.1 - 2.15 * (8 - i)), bl - 0.12], 7)
  if (detail) {
    // panel joints of the cladding, as fine raised seams
    for (const [f, n] of [[a.n, 5], [b.n, 5], [a.e, 4], [b.e, 10]] as [Face, number][]) for (let i = 1; i < n; i++) f.block(zinc, (f.L * i) / n - 0.025, (f.L * i) / n + 0.025, 0, BZ - 0.1, 0.035, 'kb')
    // downpipes
    for (const [f, s, z0] of [[FS, fx(-24.75), 0], [FS, fx(9.0), BEAM + 0.34], [FS, fx(34.3), 0], [CS, cx(-18.35), 0], [CS, cx(2.75), 0], [FW, wy(-13.6), 0], [FW, wy(12.3), 0], [CW, 0.45, 0]] as [Face, number, number][]) f.block(zinc, s - 0.07, s + 0.07, z0, WALL, 0.2, 'ktb', 0.04)
  }

  return [
    { part: brick, material: finish('phantechnikum-brick', 0xa67362) },
    { part: tile, material: finish('phantechnikum-tile', 0x5f6167) },
    { part: zinc, material: finish('phantechnikum-zinc', 0x8d989f) },
    { part: pale, material: finish('phantechnikum-pale', 0xe0dbce) },
    { part: win, material: PALETTE.window },
    { part: solar, material: { name: 'glass-2', color: 0x414d61, roughness: 0.4 } },
  ]
}

if (import.meta.main) save('wismar-phantechnikum', 'phanTECHNIKUM, Wismar', build)
