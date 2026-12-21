/**
 * Baumhaus ("barrier house"), Alter Hafen, Wismar: the small baroque brick
 * house of the first half of the 18th century from which the harbour chain was
 * drawn, with the two "Schwedenköpfe" (Swedish heads) at its door: original
 * procedural geometry, CC0-1.0.
 * bun generators/wismar-baumhaus.ts
 * Writes models/wismar-baumhaus.glb (Low) and .detail.glb (High).
 *
 * Model frame: y along the ridge to the north-east, x to the south-east (the
 * front with the Schwedenköpfe), z up, metres; bearing 46.6 (OSM outline and
 * cadastre agree). Origin = the centre of the cadastral outline,
 * 11.457970 E, 53.898983 N. z = 0 is the flat quay, 1.8 m a.s.l.
 *
 * What makes it the Baumhaus, and how each is drawn
 * 1. The tall red mansard roof: a flared lower slope, a grey timber cornice at
 *    the break and a hipped upper roof with two brick chimneys on a short ridge.
 * 2. Eight dormers, two to a side, segment-headed under swept grey cornices;
 *    wide ones on the long fronts, narrow ones on the short ones.
 * 3. Orange-brown brick walls, two storeys, five bays by three, large white
 *    casement windows on tile sills. The house is not white: only the window
 *    frames and door surrounds are.
 * 4. The white ear-shouldered door surrounds on three sides.
 * 5. The two Schwedenköpfe on their tripods by the south-east door: moustached
 *    busts with lion-mask caps, one with red, one with blue (drawn grey) plumes.
 * 6. The grey moulded eaves cornice, dark gutter and boulder plinth.
 * Detail model only: glazing bars, the weather vane, downpipes, the old ship's
 * anchor beside the door, the north-west stair's rails, ridge tiles.
 * Left out: the two pollarded limes at the front (trees; not in OSM either),
 * the cannons, benches, notice boards, posts and chains, the buoy of 2026
 * (movable), the flagpole of 2010 (gone), the brick pattern.
 *
 * Night: a dusk photo of 2018 shows no floodlight; only the windows glow.
 *
 * Sources
 * - OSM, (c) OpenStreetMap contributors, ODbL: way/63691530.
 * - (c) GeoBasis-DE/M-V: ALKIS cadastral map,
 *   https://www.geodaten-mv.de/dienste/alkis_wms; DOM1 surface model,
 *   https://www.geodaten-mv.de/dienste/dom_wcs; DGM bare earth,
 *   https://www.geodaten-mv.de/dienste/dgm_wcs; digital orthophoto 20 cm,
 *   https://www.geodaten-mv.de/dienste/adv_dop.
 * - Photos (Wikimedia Commons), opened and compared:
 *   "Baumhaus Wismar 2026a" (2026, square on to the south-east front), Whgler, CC BY 4.0
 *     https://commons.wikimedia.org/wiki/File:Baumhaus_Wismar_2026a.jpg
 *   "Wismar-2026-09-msu-1-9044" (2026, square on to the north-west side), Matthias Süßen, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Wismar-2026-09-msu-1-9044.jpg
 *   "Wismar-2026-09-msu-1-9039" (2026, from the west; the new stair), Matthias Süßen, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Wismar-2026-09-msu-1-9039.jpg
 *   "Wismar Alter Hafen Baumhaus 17" (2019, from the west), J.-H. Janßen, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Wismar_Alter_Hafen_Baumhaus_17.jpg
 *   "Wismar Alter Hafen Baumhaus 2010-01-26 049" (2010, sunlit, from the south), Niteshift, CC BY 3.0
 *     https://commons.wikimedia.org/wiki/File:Wismar_Alter_Hafen_Baumhaus_2010-01-26_049.jpg
 *   "Wismar Alter Hafen Baumhaus 2010-01-26 051" (2010, from the west), Niteshift, CC BY 3.0
 *     https://commons.wikimedia.org/wiki/File:Wismar_Alter_Hafen_Baumhaus_2010-01-26_051.jpg
 *   "Wismar, Hafengebäude" (2013, the south-east front from further off), Siegfried von Brilon, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Wismar,_Hafengeb%C3%A4ude.JPG
 *   ""Schwedenköpfe" & Stockanker vorm Baumhaus Wismar (2018)" (2018, door, Schwedenköpfe and anchor), JoachimKohler-HB, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:%22Schwedenk%C3%B6pfe%22_%26_Stockanker_vorm_Baumhaus_Wismar_(2018).jpg
 *   "Wismar Baumhaus Schwedenkopf" (2015, a Schwedenkopf close), Assenmacher, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Wismar_Baumhaus_Schwedenkopf.JPG
 *   "Baumhaus Wismar im letzten Sonnenlicht (2018)" (2018, dusk: no floodlight), JoachimKohler-HB, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Baumhaus_Wismar_im_letzten_Sonnenlicht_(2018).jpg
 *   "Wismar Kutterpuller 2023-06 a" (2023, sunlit, from the west; roof and dormers), Mussklprozz, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Wismar_Kutterpuller_2023-06_a.jpg
 *   "Wismar Ostsee (49837214706)" (2019, aerial from the north-east; the only view of that side), Federal Waterways Engineering and Research Institute, CC BY 2.0
 *     https://commons.wikimedia.org/wiki/File:Wismar_Ostsee_(49837214706).jpg
 *
 * Measured / estimated
 * - Plan: ALKIS, 11.56 x 15.93 m. OSM draws it 11.1 x 13.8 m, 2 m too short;
 *   the orthophoto and DOM1 agree with the cadastre.
 * - Heights: ridge 14.3, break 10.7, eaves 7.5 m: DOM1 (16.3-16.4, 12.8 and
 *   about 9.5 m a.s.l. over ground at 1.8) and the square-on photo of 2026.
 * - Windows, doors and dormers: scaled from the square-on photos by the 15.93 m
 *   front; the dormers of the south-east front really sit off the symmetry.
 * - Estimated: the Schwedenköpfe's height (2.4 m with tripod), the anchor.
 * - North-east side: no ground photo found. An aerial of 2019 shows two narrow
 *   dormers, one upper window in the middle and otherwise bare brick as far as
 *   it can be seen; it is drawn so and the ground floor is left plain.
 */
import { type MaterialSpec, Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { type Face, face, head, type Op, poly, save, type XY } from './wismar-alter-schwede'

const W = 5.78, L = 7.965
const EAVE = 7.0, BREAK = 10.42, RIDGE = 14.3, RY = 1.7

/** A square bar between two points. */
function bar(part: Part, a: V3, b: V3, h: number, h2 = h) {
  const d: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d)
  const t: V3 = [d[0] / l, d[1] / l, d[2] / l], flat = Math.hypot(t[0], t[1])
  const u: V3 = flat < 0.05 ? [1, 0, 0] : [-t[1] / flat, t[0] / flat, 0]
  const v: V3 = [t[1] * u[2] - t[2] * u[1], t[2] * u[0] - t[0] * u[2], t[0] * u[1] - t[1] * u[0]]
  const at = (p: V3, i: number, j: number, k: number): V3 => [0, 1, 2].map((m: number) => p[m] + (u[m] * i + v[m] * j) * k) as V3
  const C: XY[] = [[-1, -1], [1, -1], [1, 1], [-1, 1]]
  C.forEach((c: XY, i: number) => {
    const e = C[(i + 1) % 4], m = [(c[0] + e[0]) / 2, (c[1] + e[1]) / 2]
    poly(part, [at(a, c[0], c[1], h), at(a, e[0], e[1], h), at(b, e[0], e[1], h2), at(b, c[0], c[1], h2)], [0, 1, 2].map((k: number) => u[k] * m[0] + v[k] * m[1]) as V3)
  })
  poly(part, C.map((c: XY) => at(a, c[0], c[1], h)), [-t[0], -t[1], -t[2]])
  poly(part, C.map((c: XY) => at(b, c[0], c[1], h2)), t)
}

/** A turned form: [radius, z] rings about a vertical axis, closed at both ends. */
function turned(part: Part, x: number, y: number, n: number, prof: XY[], base = true) {
  const ring = (r: number, z: number): V3[] => Array.from({ length: n }, (_: unknown, i: number): V3 => { const a = (2 * Math.PI * (i + 0.5)) / n; return [x + r * Math.cos(a), y + r * Math.sin(a), z] })
  const R = prof.map(([r, z]: XY) => ring(r, z))
  part.loft(R); part.cap(R[R.length - 1], true); if (base) part.cap(R[0], false)
}

function build(detail: boolean): Array<{ part: Part; material: MaterialSpec }> {
  const brick = new Part(), tile = new Part(), white = new Part(), win = new Part(), grey = new Part(), dark = new Part()
  const hi = <X>(a: X, b: X): X => (detail ? a : b)
  const SE = face([W, -L], [W, L]), NW = face([-W, L], [-W, -L]), SW = face([-W, -L], [W, -L]), NE = face([W, L], [-W, L])

  // ----- walls and the shell above them: a profile (out, z) carried round the plan
  for (const f of [SE, NW, SW, NE]) f.quad(brick, 0, f.L, 0, EAVE, 0)
  poly(brick, [[-W, -L, 0], [W, -L, 0], [W, L, 0], [-W, L, 0]], [0, 0, -1])
  const round = (part: Part, prof: XY[]) => {
    for (let i = 0; i < prof.length - 1; i++) {
      const [o0, z0] = prof[i], [o1, z1] = prof[i + 1], A = (o: number, z: number): V3[] => [[W + o, -L - o, z], [W + o, L + o, z], [-W - o, L + o, z], [-W - o, -L - o, z]]
      const a = A(o0, z0), b = A(o1, z1), N: XY[] = [[1, 0], [0, 1], [-1, 0], [0, -1]]
      for (let k = 0; k < 4; k++) poly(part, [a[k], a[(k + 1) % 4], b[(k + 1) % 4], b[k]], [N[k][0] * (z1 - z0), N[k][1] * (z1 - z0), o0 - o1])
    }
  }
  round(dark, [[0.06, 0], [0.06, 0.24], [0, 0.24]])
  round(grey, [[0, EAVE], [0.09, EAVE], [0.09, 7.16], [0.16, 7.2], [0.31, 7.4]])
  round(dark, [[0.31, 7.4], [0.39, 7.4], [0.39, 7.52], [0.33, 7.52]])
  round(tile, [[0.33, 7.52], [-0.16, 8.0], [-0.42, 8.55], [-0.63, 9.15], [-0.98, BREAK]])
  round(grey, [[-0.98, BREAK], [-0.86, BREAK], [-0.86, 10.52], [-0.76, 10.64]])
  round(tile, [[-0.76, 10.64], [-0.66, 10.64], [-0.66, 10.76], [-1.75, 11.42]])
  {
    const o = -1.75, z = 11.42, a = W + o, b = L + o, p: V3 = [0, RY, RIDGE], q: V3 = [0, -RY, RIDGE]
    poly(tile, [[a, -b, z], [a, b, z], p, q], [1, 0, 1]); poly(tile, [[-a, -b, z], [-a, b, z], p, q], [-1, 0, 1])
    poly(tile, [[-a, b, z], [a, b, z], p], [0, 1, 1]); poly(tile, [[-a, -b, z], [a, -b, z], q], [0, -1, 1])
    if (detail) { // ridge and hip tiles
      bar(tile, [0, -RY, RIDGE], [0, RY, RIDGE], 0.1)
      for (const i of [-1, 1]) for (const j of [-1, 1]) {
        bar(tile, [i * a, j * b, z], [0, j * RY, RIDGE], 0.09)
        bar(tile, [i * (W - 0.7), j * (L - 0.7), 10.78], [i * a, j * b, z], 0.09)
        const P: XY[] = [[0.28, 7.56], [-0.16, 8.0], [-0.42, 8.55], [-0.63, 9.15], [-0.96, 10.28]]
        for (let k = 0; k < 4; k++) bar(tile, [i * (W + P[k][0]), j * (L + P[k][0]), P[k][1]], [i * (W + P[k + 1][0]), j * (L + P[k + 1][0]), P[k + 1][1]], 0.08)
      }
    }
  }
  for (const y of [-1.45, 1.35]) { // the chimneys
    const f = face([0.36, y - 0.4], [0.36, y + 0.4])
    f.block(brick, 0, 0.8, 13.7, 15.1, 0, 'b', -0.72); f.block(brick, -0.07, 0.87, 15.1, 15.27, 0.07, '', -0.79)
    f.block(dark, 0.1, 0.7, 15.27, 15.33, -0.1, 'b', -0.62)
  }

  // ----- windows: a pane in a white frame with a cross of bars, on a tile sill -------
  const casement = (f: Face, c: number, z0: number, z1: number, w = 0.76) => {
    const s0 = c - w, s1 = c + w, b = hi(0.09, 0.11), m = z0 + (z1 - z0) * 0.57, e = 0.12
    f.quad(win, s0 + b, s1 - b, z0 + b, z1 - b, 0.06)
    for (const [a, q, p, r] of [[s0, s0 + b, z0, z1], [s1 - b, s1, z0, z1], [s0 + b, s1 - b, z0, z0 + b], [s0 + b, s1 - b, z1 - b, z1]]) f.block(white, a, q, p, r, e)
    f.block(white, c - 0.06, c + 0.06, z0 + b, z1 - b, e, 'ktb', 0.06)
    for (const [a, q] of [[s0 + b, c - 0.06], [c + 0.06, s1 - b]]) f.block(white, a, q, m - 0.06, m + 0.06, e, 'klr', 0.06)
    f.block(tile, s0 - 0.07, s1 + 0.07, z0 - 0.13, z0, 0.16)
    if (detail) for (const q of [-1, 1]) { // the panes: two across, two over three high
      const g = c + (q * (w - b + 0.06)) / 2
      f.block(white, g - 0.018, g + 0.018, z0 + b, z1 - b, 0.1, 'ktb', 0.06)
      const [l, r] = q < 0 ? [s0 + b, c - 0.06] : [c + 0.06, s1 - b]
      for (const [p, u, n] of [[z0 + b, m - 0.06, 3], [m + 0.06, z1 - b, 2]]) for (let i = 1; i < n; i++) { const z = p + ((u - p) * i) / n; f.block(white, l, r, z - 0.018, z + 0.018, 0.1, 'klr', 0.06) }
    }
  }
  const LO: XY = [1.16, 3.18], UP: XY = [4.67, 6.57]
  for (const f of [SE, NW]) for (const x of [-5.95, -3.43, 0, 3.4, 5.95]) { if (x) casement(f, f.L / 2 + x, ...LO); casement(f, f.L / 2 + x, ...UP) }
  for (const x of [-3.15, 0.05, 3.2]) { if (x !== 0.05) casement(SW, W + x, ...LO, 0.74); casement(SW, W + x, ...UP, 0.74) }
  casement(NE, W, ...UP, 0.74)

  // ----- the white door surrounds with their shouldered heads ------------------------
  const portal = (f: Face, w: number, sill: number, wo: number, wt: number, zsh: number, crown: number, top: number) => {
    const c = f.L / 2, o: Op = { c, w, z0: sill, zs: 2.55, za: top, n: 4, round: true }, A = head(o)
    const half: XY[] = [[wo, zsh - 0.5], [wt, zsh], [wt * 0.68, zsh + (crown - zsh) * 0.28], [wt * 0.36, zsh + (crown - zsh) * 0.78], [0, crown]]
    const O: XY[] = [[c + wo, 0], ...half.map(([x, z]: XY): XY => [c + x, z]), ...half.slice(0, 4).reverse().map(([x, z]: XY): XY => [c - x, z]), [c - wo, 0]]
    const I: XY[] = [[c + w, 0], ...A, [c - w, 0]], D = 0.22, DD = 0.13 // the door stands out past the plinth
    for (let i = 0; i < I.length - 1; i++) {
      // each piece as two triangles, so a concave one still fills
      f.flat(white, [I[i], O[i], O[i + 1]], D); f.flat(white, [I[i], O[i + 1], I[i + 1]], D)
      const n = (p: XY, q: XY, k: number): V3 => [f.t[0] * (q[1] - p[1]) * k, f.t[1] * (q[1] - p[1]) * k, (p[0] - q[0]) * k]
      poly(white, [f.P(...O[i], 0), f.P(...O[i + 1], 0), f.P(...O[i + 1], D), f.P(...O[i], D)], n(O[i], O[i + 1], 1))
      poly(white, [f.P(...I[i], 0), f.P(...I[i + 1], 0), f.P(...I[i + 1], D), f.P(...I[i], D)], n(I[i], I[i + 1], -1))
    }
    for (const m of [-1, 1]) f.block(white, c + m * (w + wo) / 2 - (wo - w) / 2 - 0.05, c + m * (w + wo) / 2 + (wo - w) / 2 + 0.05, 0, 0.7, 0.29, 'kb') // the pilasters' feet
    f.quad(grey, c - w, c + w, sill, 2.5, DD)
    f.fill(win, { ...o, z0: 2.5 }, DD)
    f.block(grey, c - w, c + w, 2.45, 2.57, DD + 0.06, 'klr', DD)
    if (detail) {
      const leaf = w > 0.7 ? [-1, 1] : [0]
      if (w > 0.7) f.block(grey, c - 0.04, c + 0.04, sill, 2.45, DD + 0.06, 'ktb', DD)
      for (const m of leaf) for (const [z, h] of [[sill + 0.35, 1], [sill + 0.8, 1], [sill + 1.4, -1], [sill + 1.85, -1]]) { // the boards laid to a lozenge
        const u = m ? w - 0.06 : w, x = m ? c + (m * w) / 2 : c, k = u / 2 - 0.04
        for (const q of m ? [m * h] : [1, -1]) { const a = m ? x - k : c, b = m ? x + k : c + q * (w - 0.04), za = q > 0 ? z : m ? z + 0.34 : z, zb = q > 0 ? z + 0.34 : m ? z : z + 0.34; f.plate(grey, [[a, za], [b, zb], [b, zb + 0.05], [a, za + 0.05]], DD + 0.04, DD) }
      }
      for (const q of [-0.34, 0.34]) f.block(white, c + q * w - 0.025, c + q * w + 0.025, 2.57, 2.57 + (top - 2.6) * 0.86, DD + 0.06, 'kb', DD)
    }
  }
  portal(SE, 0.85, 0.34, 1.2, 1.36, 3.18, 3.55, 3.02)
  portal(SW, 0.55, 0.16, 0.95, 1.1, 3.1, 3.42, 2.94)
  portal(NW, 0.6, 0.8, 1.0, 1.16, 3.14, 3.48, 2.95)
  SE.block(grey, L - 1.15, L + 1.15, 0, 0.17, 0.95, 'kb'); SE.block(grey, L - 0.76, L + 0.76, 0.17, 0.34, 0.6, 'kb')
  SW.block(grey, W - 0.75, W + 0.75, 0, 0.16, 0.5, 'kb')
  for (let i = 0; i < 4; i++) NW.block(grey, L - 1.12, L + 1.12, 0.2 * i, 0.2 * (i + 1), 2.0 - 0.32 * i, 'kb')
  if (detail) for (const m of [-1, 1]) { // the stair's rails
    const s = L + m * 1.05, p = (d: number, z: number) => NW.P(s, z, d)
    for (const [d, z] of [[0.3, 0.8], [1.0, 0.8], [1.9, 0.2]]) bar(dark, p(d, z), p(d, z + 0.95), 0.025)
    bar(dark, p(0.3, 1.75), p(1.0, 1.75), 0.03); bar(dark, p(1.0, 1.75), p(1.9, 1.15), 0.03); bar(dark, p(0.3, 1.3), p(1.0, 1.3), 0.02); bar(dark, p(1.0, 1.3), p(1.9, 0.7), 0.02)
  }

  // ----- dormers ------------------------------------------------------------------------
  const dormer = (f: Face, c: number, w: number) => {
    const D = -0.1, Z0 = 7.9, ZT = 9.8, up = w > 0.7 ? 0.22 : 0.17, zs = w > 0.7 ? 9.5 : 9.56, za = 9.7
    const line: XY[] = [[-w - 0.24, ZT], [-w * 0.86, ZT + 0.02], [-w * 0.45, ZT + up * 0.8], [0, ZT + up], [w * 0.45, ZT + up * 0.8], [w * 0.86, ZT + 0.02], [w + 0.24, ZT]]
    f.block(tile, c - w, c + w, Z0, ZT + 0.05, D - 0.08, 'kb', -1.0)
    f.plate(grey, [[c - w, Z0], [c + w, Z0], [c + w, ZT + 0.04], ...line.slice(1, 6).reverse().map(([x, z]: XY): XY => [c + x, z + 0.04]), [c - w, ZT + 0.04]], D, D - 0.08)
    // the swept cornice: front, top, soffit and ends
    for (let i = 0; i < line.length - 1; i++) {
      const [a, b] = [line[i], line[i + 1]], h = 0.16, e = 0.12, n: XY = [a[1] - b[1], b[0] - a[0]]
      f.flat(grey, [[c + a[0], a[1]], [c + b[0], b[1]], [c + b[0], b[1] + h], [c + a[0], a[1] + h]], e)
      poly(grey, [f.P(c + a[0], a[1] + h, e), f.P(c + b[0], b[1] + h, e), f.P(c + b[0], b[1] + h, -1.05), f.P(c + a[0], a[1] + h, -1.05)], [f.t[0] * n[0], f.t[1] * n[0], n[1]])
      poly(grey, [f.P(c + a[0], a[1], e), f.P(c + b[0], b[1], e), f.P(c + b[0], b[1], -1.05), f.P(c + a[0], a[1], -1.05)], [-f.t[0] * n[0], -f.t[1] * n[0], -n[1]])
    }
    for (const m of [0, 6]) { const [x, z] = line[m], k = m ? 1 : -1; poly(grey, [f.P(c + x, z, 0.12), f.P(c + x, z + 0.16, 0.12), f.P(c + x, z + 0.16, -1.05), f.P(c + x, z, -1.05)], [f.t[0] * k, f.t[1] * k, 0]) }
    const g = w - 0.2, o: Op = { c, w: g, z0: 8.14, zs, za, n: 3, round: true }
    f.fill(win, o, D + 0.06); f.hood(white, o, 0.1, D + 0.13, { d0: D, inner: true, drop: zs - 8.14 })
    f.block(white, c - g - 0.1, c + g + 0.1, 8.04, 8.14, D + 0.13, 'k', D)
    f.block(white, c - 0.05, c + 0.05, 8.14, za - 0.03, D + 0.13, 'kb', D + 0.06)
    if (detail) {
      for (const z of [8.46, 8.79, 9.12, 9.45]) for (const [a, b] of [[c - g, c - 0.05], [c + 0.05, c + g]]) f.block(white, a, b, z - 0.018, z + 0.018, D + 0.11, 'klr', D + 0.06)
      if (w > 0.7) for (const m of [-1, 1]) f.block(white, c + (m * g) / 2 - 0.018, c + (m * g) / 2 + 0.018, 8.14, za - 0.08, D + 0.11, 'kb', D + 0.06)
    }
  }
  for (const s of [-3.65, 3.0]) dormer(SE, L + s, 0.86)
  for (const s of [-3.95, 3.8]) dormer(NW, L + s, 0.86)
  for (const s of [-2.65, 2.1]) dormer(SW, W + s, 0.62)
  for (const s of [-3.2, 3.4]) dormer(NE, W + s, 0.62)

  // ----- the gravel beds either side of the door, and what stands in them -------------------
  // The map sinks the model 0.3 m below its lowest ground, so on this flat quay the ground lies
  // at z = 0.3 all round. The beds' tops stand just over it, and the heads and the anchor stand
  // on the beds, not on z = 0, so they don't sink into the paving.
  const BED = 0.32
  for (const [a, b] of [[-3.3, -1.45], [1.45, 7.05]] as XY[]) SE.block(grey, L + a, L + b, 0, BED, 2.5, 'kb')
  const parts = [brick, tile, white, win, grey, dark]
  const onBed = (draw: () => void) => {
    const from = parts.map((p: Part) => p.pos.length)
    draw()
    parts.forEach((p: Part, i: number) => { for (let k = from[i] + 1; k < p.pos.length; k += 3) p.pos[k] += BED })
  }
  // ----- the Schwedenköpfe ------------------------------------------------------------------
  onBed(() => {
    for (const [y, plume] of [[-2.3, tile], [2.15, grey]] as [number, Part][]) {
      const x = W + 1.55, n = hi(10, 8)
      turned(dark, x, y, 6, [[0.11, 0], [0.11, 1.12]])
      for (const a of [0.2, 2.3, 4.2]) bar(dark, [x + 0.5 * Math.cos(a), y + 0.5 * Math.sin(a), 0], [x + 0.14 * Math.cos(a), y + 0.14 * Math.sin(a), 1.12], 0.065)
      turned(white, x, y, n, [[0.32, 1.12], [0.32, 1.18], [0.29, 1.19], [0.25, 1.33], [0.16, 1.42]]) // plate and shoulders
      turned(plume, x, y, n, [[0.2, 1.36], [0.21, 1.45], [0.15, 1.52]]) // the neckerchief
      turned(white, x, y, n, [[0.15, 1.5], [0.21, 1.6], [0.24, 1.78], [0.235, 1.94]]) // the face
      const f = face([x + 0.22, y - 1], [x + 0.22, y + 1]) // looks to the south-east
      if (detail) f.block(plume, 0.93, 1.05, 1.2, 1.42, 0.1, 'k', -0.1)
      f.block(dark, 0.86, 1.14, 1.64, 1.7, 0.08, '', -0.06) // moustache
      for (const s of [0.9, 1.1]) f.block(dark, s - 0.035, s + 0.035, 1.8, 1.85, 0.07, '', -0.05)
      face([x - 0.14, y + 0.25], [x - 0.14, y - 0.25]).block(dark, 0, 0.5, 1.55, 2.0, 0.13, '', -0.12) // the hair
      turned(brick, x, y, n, [[0.26, 1.89], [0.3, 1.95], [0.29, 2.1], [0.17, 2.24]]) // the lion-mask cap
      for (const s of [-0.13, 0.13]) turned(plume, x, y + s, 6, [[0.06, 2.18], [0.095, 2.28], [0.085, 2.41], [0.045, 2.45]])
    }
  })

  if (detail) {
    // the weather vane on its stayed mast
    const y = 0.75, g = 0.035
    bar(dark, [0, y, RIDGE - 0.1], [0, y, 17.0], 0.04)
    for (const [dx, dy] of [[0.7, -0.9], [0, 1.0], [-0.7, -0.9]]) bar(dark, [0, y, 15.6], [dx, y + dy, RIDGE - 0.03 - Math.abs(dx) * 0.72], 0.022)
    bar(dark, [0, y - 1.0, 16.7], [0, y + 0.12, 16.7], g); bar(dark, [0, y - 1.18, 16.7], [0, y - 0.95, 16.7], 0.01, 0.09)
    face([0.03, y + 0.12], [0.03, y + 0.92]).block(white, 0, 0.8, 16.42, 16.98, 0.01, '', -0.07)
    // downpipes beside the corners
    for (const [f, s] of [[SE, 0.22], [SE, 2 * L - 0.22], [SW, 0.35], [NW, 2 * L - 0.25]] as [Face, number][]) { f.block(dark, s - 0.05, s + 0.05, 0.24, 7.05, 0.2, 'kb', 0.09); bar(dark, f.P(s, 7.02, 0.15), f.P(s, 7.44, 0.33), 0.045) }
    // the boulder at the west corner
    turned(dark, -W - 0.1, -L - 0.1, 6, [[0.48, 0], [0.42, 0.3], [0.2, 0.55]], false)
    // the old stock anchor, leaning beside the door
    onBed(() => {
      const A = (s: number, z: number, d: number): V3 => [W + d, s, z]
      bar(dark, A(4.45, 1.3, 1.5), A(6.75, 0.22, 1.5), 0.09, 0.12); bar(dark, A(4.15, 0.08, 1.35), A(5.55, 2.05, 1.65), 0.055)
      turned(dark, W + 1.65, 5.55, 6, [[0.06, 1.95], [0.13, 2.03], [0.06, 2.14]])
      for (const m of [-1, 1]) { bar(dark, A(6.75, 0.22, 1.5), A(6.45, 0.4, 1.5 + m * 0.75), 0.1, 0.07); bar(dark, A(6.62, 0.2, 1.5 + m * 0.6), A(6.3, 0.55, 1.5 + m * 0.85), 0.17, 0.03) }
      for (const [a, b] of [[[4.5, 1.25], [4.75, 0.5]], [[4.75, 0.5], [5.2, 0.14]], [[5.2, 0.14], [5.5, 0.5]], [[5.5, 0.5], [5.5, 1.85]]] as [XY, XY][]) bar(dark, A(a[0], a[1], 1.78), A(b[0], b[1], 1.78), 0.06) // its chain
    })
  }

  return [
    { part: brick, material: finish('baumhaus-brick', 0xb07a5c) },
    { part: tile, material: finish('baumhaus-tile', 0xb9654c) },
    { part: white, material: finish('baumhaus-white', 0xf4f1ea) },
    { part: win, material: PALETTE.window },
    { part: grey, material: finish('baumhaus-grey', 0x9a9890) },
    { part: dark, material: finish('baumhaus-dark', 0x4f4a47) },
  ]
}

if (import.meta.main) save('wismar-baumhaus', 'Baumhaus, Wismar', build)
