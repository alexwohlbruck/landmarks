/**
 * Wassertor, Wismar: the last of the town's five medieval gates, about 1450,
 * Brick Gothic, at the old harbour: original procedural geometry, CC0-1.0.
 * bun generators/wismar-wassertor.ts
 * Writes models/wismar-wassertor.glb (Low) and .detail.glb (High).
 *
 * Model frame: -x looks out to the harbour (north-west), +x up the street
 * into the town, y across the street to the north-east, z up, metres;
 * bearing 28.8 (the cadastre's fronts; OSM's edges read 27.5 to 31). Origin = the centre of the gate house, 11.4613608 E,
 * 53.8963581 N. z = 0 is the lowest ground, at the harbour front; the town
 * side lies about 0.4 m higher.
 *
 * What makes it the Wassertor, and how each is drawn
 * 1. Two different gables. To the harbour a steep gable with corner
 *    pinnacles, a stepped finial and three tall white blind niches.
 * 2. To the town a gable in three steps with merlons and six recessed
 *    niches, each with two white lights under a white roundel, and rows of
 *    small windows and hatches in them.
 * 3. The pointed passage, open right through, with a room and a timber
 *    ceiling between the two arches.
 * 4. The black openwork frieze under four windows (harbour); the white band
 *    (town); two painted coats of arms on each front.
 * 5. The stubs of the town wall on the north-east with their slanting tops,
 *    the plinth and the buttress with a brick slope on the harbour front.
 * 6. The steep orange tiled roof between the gables.
 * Detail model only: arch and niche hoods, frieze openings, the arms' bars,
 * wall anchors, gutters, downpipes, ridge tiles, ceiling beams.
 * Left out: plaques, street signs, bollards, the flagpole, snow guards.
 * The low brick cafe against the south-west side (OSM way/95798545) is a
 * separate building and is not modelled.
 *
 * Night: no licensed night photo found, so nothing is floodlit; the
 * windows glow.
 *
 * Sources
 * - OSM, (c) OpenStreetMap contributors, ODbL: way/95798547.
 * - (c) GeoBasis-DE/M-V: ALKIS cadastral map,
 *   https://www.geodaten-mv.de/dienste/alkis_wms; DOM1 surface model,
 *   https://www.geodaten-mv.de/dienste/dom_wcs; DGM bare earth,
 *   https://www.geodaten-mv.de/dienste/dgm_wcs; digital orthophoto 20 cm,
 *   https://www.geodaten-mv.de/dienste/adv_dop.
 * - Date and history: the OSM tags; https://de.wikipedia.org/wiki/Wassertor_(Wismar)
 * - Photos (Wikimedia Commons), opened and compared:
 *   "Wismar Wassertor 15" (the harbour front square on; its measures), J.-H. Janßen, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Wismar_Wassertor_15.jpg
 *   "Wassertor (Wismar) 2026" (the harbour front, close, 2026), Андрей Романенко, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Wassertor_(Wismar)_2026.jpg
 *   "Wismar - Wassertor - 20200816154803" (the harbour front from the north-west, sunlit), QCA7, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Wismar_-_Wassertor_-_20200816154803.jpg
 *   "Wismar 2012 (10)" (the town front square on; its measures), Soluvo, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Wismar_2012_(10).jpg
 *   "Wismar Wassertor 12" (the town front, close; niches and merlons), J.-H. Janßen, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Wismar_Wassertor_12.jpg
 *   "Wismar Wassertor 2017-08" (the town front, close), Zinneke, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Wismar_Wassertor_2017-08.jpg
 *   "Wismar Wassertor 08" (from the west, sunlit; harbour front, side and roof), J.-H. Janßen, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Wismar_Wassertor_08.jpg
 *   "Wismar Wassertor 13" (from the south; town front, roof, the harbour gable's back), J.-H. Janßen, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Wismar_Wassertor_13.jpg
 *   "2012.02.25.135139 Wassertor Wismar" (from the north-west; the side over the wall stubs), Hermann Luyken, CC0
 *     https://commons.wikimedia.org/wiki/File:2012.02.25.135139_Wassertor_Wismar.jpg
 *   "Wismar Wassertor 14" (inside the passage: timber ceiling, arch, side walls), J.-H. Janßen, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Wismar_Wassertor_14.jpg
 *
 * Measured / estimated
 * - Plan: ALKIS, gate house 7.9 x 8.4 m, wall stubs 1.65 m further, buttress
 *   0.8 m deep, passage 4.4 m wide. OSM has the gate house without the stubs.
 * - Heights: roof ridge 15.55 m, slopes, town gable 16.1 m: DOM1. Harbour
 *   finial 17.6 m, shoulders, eaves, openings: pixels of the two square-on
 *   photos, scaled by the 8.4 m width.
 * - Estimated: the gables' thickness (0.55 m), the recesses' depth, the
 *   arches' thickness (1.2-1.3 m), the window in the north-east side.
 * - The south-west wall is hidden behind the cafe below 8 m and kept plain.
 */
import { type MaterialSpec, Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { type Face, face, head, ngon, type Op, poly, save, type XY } from './wismar-alter-schwede'
import { across } from './wismar-gewoelbe'

// -x = the harbour (north-west), +x = the town, y = across the street to the north-east
const H = 3.97, B = 4.21 // half depth along the street, half width
const T = 0.55 // the gables' thickness above the roof
const WING = 5.87 // the wall stubs' north-east end
const RIDGE = 15.55, EAVE: XY = [4.55, 9.35]
const ARCH_Y = 0.12

function build(detail: boolean): Array<{ part: Part; material: MaterialSpec }> {
  const brick = new Part(), white = new Part(), tile = new Part(), dark = new Part(), deep = new Part(), win = new Part()
  const red = new Part(), gold = new Part() // the arms' paint
  const hi = <X>(a: X, b: X): X => (detail ? a : b)
  const F = face([-H, B], [-H, -B]), G = face([H, -B], [H, B]) // the harbour front (s = B - y) and the town front (s = B + y)
  const N = face([H, B], [-H, B]), S = face([-H, -B], [H, -B])
  const n = hi(6, 4)

  /** A column of wall from zb up to a sloping top, pierced by one opening. */
  const column = (f: Face, s0: number, s1: number, zb: number, t0: number, t1: number, o: Op) => {
    const top = (s: number) => t0 + ((t1 - t0) * (s - s0)) / (s1 - s0), l = o.c - o.w, r = o.c + o.w, A = head(o)
    f.flat(brick, [[s0, zb], [l, zb], [l, top(l)], [s0, t0]], 0); f.flat(brick, [[r, zb], [s1, zb], [s1, t1], [r, top(r)]], 0)
    f.quad(brick, l, r, zb, o.z0, 0)
    for (let i = 0; i < A.length - 1; i++) f.flat(brick, [A[i + 1], A[i], [A[i][0], top(A[i][0])], [A[i + 1][0], top(A[i + 1][0])]], 0)
  }
  const shape = (c: number, w: number, z0: number, zs: number, za: number, k: number, round = false): Op => ({ c, w, z0, zs, za, n: k, round })
  const disc = (part: Part, f: Face, c: number, z: number, r: number, d1: number, d0: number, k = hi(12, 8)) => f.plate(part, ngon(r, k).map(([a, b]: XY): XY => [c + a, z + b]), d1, d0)
  /**
   * A painted roundel: a white disc with a shield on it. Wismar's arms are red and white bars; the
   * other shows Mecklenburg's black bull on yellow beside the bars (`bull`).
   */
  const arms = (f: Face, c: number, z: number, r: number, bull: boolean) => {
    disc(white, f, c, z, r, 0.07, 0)
    const w = r * 0.6, top = z + r * 0.55, mid = c - (bull ? 0 : w)
    const shield = (a: number, b: number): XY[] => [[a, top], [b, top], [b, z - r * 0.05], [(a + b) / 2 + (b - a) * 0.25, z - r * 0.5], [(a + b) / 2 - (b - a) * 0.25, z - r * 0.5], [a, z - r * 0.05]]
    f.plate(red, shield(c - w, c + w), 0.12, 0.07)
    if (bull) f.plate(gold, [[c - w, top], [c, top], [c, z - r * 0.62], [c - w * 0.5, z - r * 0.5], [c - w, z - r * 0.05]], 0.17, 0.12)
    // white bars over the red, across the half the bull leaves
    const bars = hi([[0.3, 0.12], [-0.06, -0.24]], [[0.12, -0.1]])
    for (const [h0, h1] of bars) f.plate(white, [[mid, z + r * h1], [c + w, z + r * h1], [c + w, z + r * h0], [mid, z + r * h0]], 0.17, 0.12)
    if (bull && detail) disc(dark, f, c - w * 0.5, z + r * 0.15, r * 0.16, 0.22, 0.17, 6)
  }

  // ----- the passage: an arch in each front, a wider room with a timber ceiling between them
  const DF = 1.3, DG = 1.2, RN = 2.32, RS = -2.12, CEIL = 5.6
  const af = shape(B - ARCH_Y, 2.17, 0, 2.25, 5.3, hi(8, 5)), ag = shape(B + ARCH_Y, 2.19, 0, 2.45, 5.42, hi(8, 5))
  for (const [f, a, d, l, r] of [[F, af, DF, B - RN, B - RS], [G, ag, DG, B + RS, B + RN]] as [Face, Op, number, number, number][]) {
    f.cell(brick, 0, 2 * B, 0, 5.9, a); f.reveal(deep, a, 0, -d, false); f.cell(deep, l, r, 0, CEIL, a, -d, true)
    if (detail) { // the arch's soldier course and its chamfer
      f.hood(brick, a, 0.36, 0.07, { inner: true, drop: 0 })
    }
  }
  const xf = -H + DF, xg = H - DG
  face([xg, RS], [xf, RS]).quad(deep, 0, xg - xf, 0, CEIL, 0); face([xf, RN], [xg, RN]).quad(deep, 0, xg - xf, 0, CEIL, 0)
  poly(dark, [[xf, RS, CEIL], [xg, RS, CEIL], [xg, RN, CEIL], [xf, RN, CEIL]], [0, 0, -1])
  if (detail) for (let x = xf + 0.5; x < xg; x += 0.75) face([x - 0.12, RS], [x + 0.12, RS]).block(dark, 0, 0.24, CEIL - 0.22, CEIL, -0.01, 'tk', RS - RN + 0.01)

  // ----- side walls and roof -----------------------------------------------------
  const WT = 9.7
  for (const f of [N, S]) {
    f.quad(brick, 0, 2 * H, 0, WT, 0)
  }
  const R = face([0, -H + T], [0, H - T]) // a frame with s along the street; built turned, so map it
  const roofFace: Face = { ...R, P: (s: number, h: number, d = 0): V3 => [-H + T + s, d, h], t: [1, 0], o: [0, 1] }
  for (const m of [-1, 1]) across(tile, roofFace, 0, 2 * (H - T), [[0, RIDGE], [m * EAVE[0], EAVE[1]], [m * EAVE[0], EAVE[1] - 0.18], [0, RIDGE - 0.28]])

  // ----- the harbour front ---------------------------------------------------------
  {
    const s = (y: number) => B - y // left is north-east
    const row = [2.55, 0.87, -0.8, -2.48], cut = [B, 1.7, 0.03, -1.64, -B]
    row.forEach((y: number, i: number) => {
      const o = shape(s(y), 0.4, 6.68, 7.7, 7.96, hi(3, 2), true)
      F.cell(brick, s(cut[i]), s(cut[i + 1]), 5.9, 8.6, o); F.reveal(deep, o, 0, -0.14); F.fill(win, o, -0.14)
      if (detail) { F.hood(brick, o, 0.2, 0.06, { inner: true }); F.block(dark, o.c - 0.46, o.c + 0.46, 6.6, 6.68, 0.09) }
    })
    // the glazed frieze: black openwork tiles
    F.block(dark, 0.42, 7.95, 5.93, 6.42, 0.09)
    if (detail) for (let i = 0; i < 25; i++) { const c = 0.42 + ((i + 0.5) * 7.53) / 25; F.plate(brick, [[c - 0.085, 6.175], [c, 6.065], [c + 0.085, 6.175], [c, 6.285]], 0.15, 0.09) }
    // the gable: three tall blind niches, white inside, with small dark openings
    const PY = 3.61, FY = 0.9, z0 = 11.6, z1 = 15.3
    const niches: [number, number, number, number, number, number][] = [[1.62, PY, FY, z0, z1, 13.3], [0, FY, -FY, z1, z1, 15.0], [-1.62, -FY, -PY, z1, z0, 13.3]]
    for (const [y, a, b, ta, tb, za] of niches) {
      const o = shape(s(y), 0.48, 9.6, za - 0.62, za, n)
      column(F, s(a), s(b), 8.6, ta, tb, o); F.reveal(deep, o, 0, -0.15); F.fill(white, o, -0.15)
      const holes: XY[] = y ? [[10.6, 11.42]] : [[10.6, 11.42], [12.5, 13.5]]
      for (const [p, q] of holes) F.plate(dark, F.outline(shape(s(y), 0.25, p, q - 0.16, q, hi(3, 2), true)), -0.08, -0.15)
      if (detail) F.hood(brick, o, 0.17, 0.07, { inner: true })
    }
    for (const [a, b] of [[B, PY], [-PY, -B]] as XY[]) F.quad(brick, s(a), s(b), 8.6, 12.4, 0)
    // its back over the roof, the sloping edges, the corner pinnacles and the stepped top
    F.flat(brick, [[s(PY), 9.0], [s(-PY), 9.0], [s(-PY), z0], [s(-FY), z1], [s(FY), z1], [s(PY), z0]], -T, true)
    for (const m of [-1, 1]) {
      poly(brick, [F.P(s(m * PY), z0, 0), F.P(s(m * FY), z1, 0), F.P(s(m * FY), z1, -T), F.P(s(m * PY), z0, -T)], [0, m * 0.6, 0.5])
      const [a, b] = m > 0 ? [s(B), s(PY)] : [s(-PY), s(-B)]
      F.quad(brick, a, b, 9.0, 12.4, -T, true)
      for (const [q, k] of [[m * B, m], [m * PY, -m]] as XY[]) poly(brick, [F.P(s(q), k === m ? WT - 0.4 : 11.0, 0), F.P(s(q), k === m ? WT - 0.4 : 11.0, -T), F.P(s(q), 12.4, -T), F.P(s(q), 12.4, 0)], [0, k, 0])
      F.block(brick, a - 0.05, b + 0.05, 12.4, 12.52, 0.07, '', -T - 0.07)
    }
    F.block(brick, s(FY), s(-FY), z1, 16.78, 0, 'b', -T); F.block(brick, s(0.46), s(-0.46), 16.78, 17.5, 0, 'b', -T)
    for (const m of [-1, 1]) { const [a, b] = m > 0 ? [s(FY) - 0.05, s(0.5)] : [s(-0.5), s(-FY) + 0.05]; F.block(brick, a, b, 16.78, 16.9, 0.07, '', -T - 0.07) }
    F.block(brick, s(0.5), s(-0.5), 17.5, 17.62, 0.07, '', -T - 0.07)
    if (detail) {
      // the string courses, the ridge stones down the edges
      F.block(brick, 0, 2 * B, 8.56, 8.68, 0.07)
      for (const m of [-1, 1]) F.plate(brick, [[s(m * PY), z0 - 0.02], [s(m * PY), z0 - 0.2], [s(m * FY), z1 - 0.2], [s(m * FY), z1 - 0.02]], 0.08, 0)
      for (const y of [-3.05, -0.8, 0.8, 3.05]) F.block(dark, s(y) - 0.035, s(y) + 0.035, y * y > 4 ? 10.9 : 12.1, y * y > 4 ? 11.55 : 12.75, 0.1)
      for (const y of [3.1]) { F.block(dark, s(y) - 0.04, s(y) + 0.04, 4.1, 4.9, 0.1); F.block(dark, s(y) - 0.3, s(y) + 0.3, 4.16, 4.24, 0.1) }
    }
    // the two coats of arms
    for (const y of [2.22, -1.72]) {
      arms(F, s(y), 5.32, 0.36, y > 0)
    }
    // the battered plinth under the north-east half, and the buttress with its brick slope
    const p0 = s(WING), p1 = s(ARCH_Y + 2.17)
    across(brick, F, p0, p1, [[0, 0], [0.24, 0], [0.2, 1.66], [0, 1.86]])
    across(brick, F, s(-2.16), s(-B), [[0, 0], [0.8, 0], [0.8, 2.92], [0, 3.72]])
    if (detail) across(brick, F, s(-2.16) - 0.04, s(-B) + 0.04, [[0.86, 2.86], [0.86, 2.98], [0, 3.84], [0, 3.72]])
  }

  // ----- the town front --------------------------------------------------------------
  {
    const Z = 6.85, tiers: [number, number][] = [[B, 12.15], [2.95, 14.2], [1.67, 16.0]]
    const PITCH = 1.27, topOf = [15.5, 13.8, 11.8]
    G.quad(brick, 0, 2 * B, 5.9, Z, 0)
    for (let i = 0; i < 6; i++) {
      const u = i - 2.5, k = Math.abs(u) - 0.5, c = B + u * PITCH, za = topOf[k], o = shape(c, 0.47, Z, za - 0.62, za, n)
      // the outer columns run on to the corner
      const s0 = i === 0 ? 0 : i === 1 ? B - 2.95 : i === 5 ? B + 2.95 : i === 2 ? B - 1.67 : i === 4 ? B + 1.67 : c - PITCH / 2
      const s1 = i === 5 ? 2 * B : i === 4 ? B + 2.95 : i === 0 ? B - 2.95 : i === 3 ? B + 1.67 : i === 1 ? B - 1.67 : c + PITCH / 2
      const zt = tiers[2 - k][1]
      column(G, s0, s1, Z, zt, zt, o); G.reveal(deep, o, 0, -0.2); G.fill(deep, o, -0.2)
      if (detail) G.hood(brick, o, 0.15, 0.07, { inner: true })
      // two white lights to a niche and a white roundel over them
      disc(white, G, c, za - 0.55, hi(0.19, 0.2), -0.13, -0.2, hi(10, 8))
      for (const m of [-1, 1]) {
        const l = c + m * 0.22, w = 0.14, zl = za - 0.85
        G.plate(white, G.outline(shape(l, w, Z + 0.05, zl - 0.24, zl, hi(3, 2))), -0.13, -0.2)
        const pane = (part: Part, p: number, q: number) => G.plate(part, G.outline(shape(l, w + 0.04, p, q - 0.26, q, hi(3, 2))), -0.06, -0.2)
        if (k < 2) pane(win, Z, 8.45)
        if (k === 0) pane(dark, 10.65, 11.7)
        if (k === 0 && Math.sign(m) === -Math.sign(u)) pane(dark, 12.55, 13.65)
      }
    }
    // copings and merlons, the steps' ends and the back over the roof
    const steps: [number, number, number][] = [[-B, -2.95, 12.15], [-2.95, -1.67, 14.2], [-1.67, 1.67, 16.0], [1.67, 2.95, 14.2], [2.95, B, 12.15]]
    for (const [a, b, z] of steps) {
      G.quad(brick, B + a, B + b, 9.0, z, -T, true)
      const e = 0.08, l = a <= -1.67 ? a - e : a, r = b >= 1.67 ? b + e : b
      G.block(brick, B + l, B + r, z - 0.02, z + 0.14, e, '', -T - e)
      const m = z > 15 ? [-1.5, -0.75, 0, 0.75, 1.5] : [a < 0 ? a + 0.17 : b - 0.17, a < 0 ? a + 0.83 : b - 0.83]
      for (const y of m) across(brick, G, B + y - 0.17, B + y + 0.17, [[0.02, z + 0.14], [0.02, z + 0.42], [-0.12, z + 0.56], [-T + 0.12, z + 0.56], [-T - 0.02, z + 0.42], [-T - 0.02, z + 0.14]])
    }
    for (const [y, p, q] of [[B, WT - 0.4, 12.15], [2.95, 12.15, 14.2], [1.67, 14.2, 16.0]]) for (const m of [-1, 1]) poly(brick, [G.P(B + m * y, p, 0), G.P(B + m * y, p, -T), G.P(B + m * y, q, -T), G.P(B + m * y, q, 0)], [0, m, 0])
    // the moulded sill, the white band under it, the two roundels with the city's arms
    G.block(dark, 0.48, 2 * B - 0.48, Z - 0.28, Z - 0.1, 0.1)
    G.block(white, 0.52, 2 * B - 0.52, Z - 0.72, Z - 0.32, 0.07)
    for (const y of [-2.2, 2.3]) arms(G, B + y, 5.4, 0.37, false)
    if (detail) for (const y of [-2.9, 2.9]) G.block(dark, B + y - 0.04, B + y + 0.04, 4.95, 5.65, 0.1)
  }

  // ----- the stubs of the town wall on the north-east -----------------------------------
  for (const [x0, x1, zt, zb] of [[-H, -H + 1.45, 6.35, 4.1], [H - 1.15, H, 6.7, 4.4]]) {
    const W: Face = { ...R, P: (s: number, h: number, d = 0): V3 => [x0 + s, B + d, h], t: [1, 0], o: [0, 1] }
    across(brick, W, 0, x1 - x0, [[0, 0], [WING - B + 0.05, 0], [WING - B, zb], [0, zt]])
    across(x0 > 0 ? tile : brick, W, -0.06, x1 - x0 + 0.06, [[-0.1, zt + 0.11], [WING - B + 0.08, zb - 0.1], [WING - B + 0.08, zb + 0.06], [-0.1, zt + 0.28]])
  }
  // the narrow window in the side over them
  {
    const o = shape(3.9, 0.3, 6.9, 7.85, 8.15, hi(3, 2), true)
    N.plate(win, N.outline(o), 0.06); N.hood(brick, o, 0.14, 0.12, { inner: true, drop: 0.95 }); N.block(brick, 3.5, 4.3, 6.78, 6.9, 0.12)
  }

  if (detail) {
    // ridge tiles, gutters and downpipes
    for (const m of [-1, 1]) across(tile, roofFace, 0, 2 * (H - T), [[0, RIDGE + 0.1], [m * 0.18, RIDGE - 0.16], [0, RIDGE - 0.16]], false)
    for (const m of [-1, 1]) across(dark, roofFace, 0.02, 2 * (H - T) - 0.02, [[m * (EAVE[0] - 0.02), EAVE[1]], [m * (EAVE[0] + 0.14), EAVE[1]], [m * (EAVE[0] + 0.1), EAVE[1] - 0.13], [m * (EAVE[0] - 0.02), EAVE[1] - 0.13]])
    N.block(dark, 2 * H - 1.0, 2 * H - 0.88, 6.2, 9.25, 0.22, 'k', 0.08); S.block(dark, 2 * H - 0.8, 2 * H - 0.68, 0, 9.25, 0.22, 'k', 0.08)
  }

  return [
    { part: brick, material: finish('wassertor-brick', 0xaa6950) },
    { part: deep, material: finish('wassertor-recess', 0x885746) },
    { part: white, material: finish('wassertor-plaster', 0xddd2c4) },
    { part: tile, material: finish('wassertor-tile', 0xc26f50) },
    { part: dark, material: finish('wassertor-glaze', 0x4c4542, 0.6) },
    { part: win, material: PALETTE.window },
    { part: red, material: finish('wassertor-arms-red', 0xa8463f) },
    { part: gold, material: finish('wassertor-arms-yellow', 0xd2b25a) },
  ]
}

if (import.meta.main) save('wismar-wassertor', 'Wassertor, Wismar', build)
