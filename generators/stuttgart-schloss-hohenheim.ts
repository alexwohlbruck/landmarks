/**
 * Schloss Hohenheim, Stuttgart (Reinhard Heinrich Ferdinand Fischer, 1785-93): the
 * palace, its wings round the farm courts and the north gate, which all meet above
 * ground and so are one model.
 *
 *   bun generators/stuttgart-schloss-hohenheim.ts
 *     -> models/stuttgart-schloss-hohenheim.glb and .detail.glb
 *
 * Frame: anchor 9.2139305, 48.7123429 on the palace's axis, bearing -9.35 (350.65):
 * model south is the garden front. y = 0 is 388.4 m a.s.l., about 0.3 m under the
 * lowest map terrain below the footprint; the ground rises some 5 m to the north gate.
 *
 * Sources
 * - OSM (ODbL): relations 7201678 and 1189016, the outlines. Relation 7201679
 *   (building=castle) is a type=site relation that only groups the two.
 * - DOM1, DGM1, LoD2, DOP20: LGL-BW (2026), www.lgl-bw.de, Datenlizenz Deutschland -
 *   Namensnennung - Version 2.0, https://opengeodata.lgl-bw.de. The DOM1 tile sheets
 *   give 2016, updated February 2023. The orthophoto carries no date.
 * - Photos, all commons.wikimedia.org/wiki/File:...
 *   "Schloss Hohenheim 2013 01 before dawn.jpg", Julian Herzog, CC BY 4.0
 *   "SchlossHohenheim-pjt.jpg", pjt56, CC BY-SA 3.0
 *   "Landappbw 773450 1818 Schloss Hohenheim Stuttgart.jpg", Martin Hahn, CC0
 *   "Schloss Hohenheim - Nordeingang.jpg", 51Nico, CC BY-SA 4.0
 *   "Schloss Hohenheim 2013 08 dawn.jpg", Julian Herzog, CC BY 4.0
 *   "Schloss Hohenheim 2026a.jpg", Whgler, CC BY 4.0
 *   "Schloss Hohenheim IMG 3765.jpg", Alexander Migl, CC BY-SA 4.0
 *   "Schloss Hohenheim IMG 3767.jpg", Alexander Migl, CC BY-SA 4.0
 *   "Schloss Hohenheim IMG 3768.jpg", Alexander Migl, CC BY-SA 4.0
 *   "Schloss Hohenheim Südseite.jpg", CatalpaSpirit, CC BY-SA 4.0
 *   "SchlossHohenheim pan-pjt1.jpg", pjt56, CC BY-SA 3.0
 *   "SchlossHohenheim-(Stuttgart)-2025-09-msu--4154.jpg", Matthias Süßen, CC BY-SA 4.0
 *   "SchlossHohenheim-(Stuttgart)-2025-09-msu--4162.jpg", Matthias Süßen, CC BY-SA 4.0
 *   "Stuttgart Schloss Hohenheim - 1.jpg", MSeses, CC BY-SA 3.0
 *   "Stuttgart Schloss Hohenheim - 10.jpg", MSeses, CC BY-SA 3.0
 *   "Stuttgart Schloss Hohenheim - 11.jpg", MSeses, CC BY-SA 3.0
 *   "Stuttgart Schloss Hohenheim - 2.jpg", MSeses, CC BY-SA 3.0
 *   "Stuttgart Schloss Hohenheim - 3.jpg", MSeses, CC BY-SA 3.0
 *   "Stuttgart Schloss Hohenheim - 4.jpg", MSeses, CC BY-SA 3.0
 *   "Stuttgart Schloss Hohenheim - 5.jpg", MSeses, CC BY-SA 3.0
 *   "Stuttgart Schloss Hohenheim - 6.jpg", MSeses, CC BY-SA 3.0
 *   "Stuttgart Schloss Hohenheim - 7.jpg", MSeses, CC BY-SA 3.0
 *   "Stuttgart Schloss Hohenheim - 8.jpg", MSeses, CC BY-SA 3.0
 *   "Gebäude Nordseite.jpg", 51Nico, CC BY-SA 4.0
 *   "Staatsschule für Gartenbau, Westseite.jpg", 51Nico, CC BY-SA 4.0
 *   "HohenheimSchlossfront03.jpg", Ziegler175, CC0
 *   "Schloss Hohenheim - panoramio (2).jpg", qwesy qwesy, CC BY 3.0
 *
 * Measured: plan (OSM, LoD2), eaves, mansard breaks, ridges, dome and drum (DOM1),
 * roof folds, light wells and chimneys (DOP20).
 * Counted from photos: 5 bays and three storeys in the centre, 7 in each inner wing,
 * 11 in the garden fronts of the corner pavilions, four pairs of portico columns, the
 * gate and gatehouse, the arched gateway in the north-east wing, the three arches of
 * the east cross wing (night photo of the court).
 * Scaled from photos: window sizes and sills, cornices, balustrade, gallery railing.
 * Estimated or inferred: window counts on the pavilions' east, west and north sides
 * and in the light wells; the outer wings' windows, set at one pitch of 3.2 m; their
 * lower row where the ground falls away; the rows on the tiled west cross wing; the
 * heights of the flagpole and ball finials; the rear columns of the portico.
 * Simplified: the carved festoons and keystones. Left out: basement windows,
 * downpipes, lightning rods, garden steps and balustrades, trees.
 * The far GLB draws fewer, wider windows and no glazing bars.
 * Night: a photo taken before dawn shows no floodlit palace, so only windows glow.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { face, makeKit, offset, poly, rect, writeModel, type Face, type XY } from './stuttgart-neues-schloss'

// ===== Levels (y = 0 is 388.4 m above sea level) ==================================
const Z = {
  plinth: 2.95, // the palace's plinth; the lawn lies at 1.5 (pavilions) to 2.65 (centre)
  g0: 3.3, g1: 6.0, // ground floor windows, sill and springing of the flat arch
  str0: 7.3, str1: 7.75,
  f0: 8.8, f1: 11.4, // first floor: sill and springing of the round heads
  arch: 13.25, cor: 13.85, eave: 14.5,
  a0: 15.5, a1: 18.0, top: 20.0,
}
const K1 = 0.69 // pitch of the palace's tiled roofs
const OV = 0.45 // cornice projection
// the outer wings: gutter, mansard break and ridge are level all round (DOM1, LoD2)
const G = { eave: 8.5, knee: 10.9, ridge: 14.3, w: 10.3 }

export function build(detail: boolean) {
  const K = makeKit(detail)
  const { fbox, box, lathe, cyl, column } = K
  const render = new Part(), stone = new Part(), tile = new Part(), slate = new Part(), win = new Part(), pale = new Part()
  const both = (f: (g: number) => void) => { f(1); f(-1) }

  // ----- helpers ---------------------------------------------------------------------
  /** A plane polygon over plan points, its height from f. */
  const roof = (part: Part, pts: XY[], f: (x: number, y: number) => number) => {
    const t = new Part()
    K.cap(t, pts, [], 0)
    for (let i = 0; i < t.pos.length; i += 9) {
      const v = (k: number): V3 => { const x = t.pos[i + k * 3], y = -t.pos[i + k * 3 + 2]; return [x, y, f(x, y)] }
      poly(part, [v(0), v(1), v(2)], [0, 0, 1])
    }
  }
  /** The opening's outline, right foot first: flat head (n 0), or an arc of the given rise. */
  const outline = (s: number, w: number, h0: number, hs: number, rise: number, n: number): XY[] => {
    const p: XY[] = [[s - w / 2, h0], [s + w / 2, h0]]
    if (rise <= 0 || n < 2) return [...p, [s + w / 2, hs + Math.max(rise, 0) * 0.7], [s - w / 2, hs + Math.max(rise, 0) * 0.7]]
    const hw = w / 2, R = (hw * hw) / 2 / rise + rise / 2, a0 = rise >= hw - 1e-6 ? Math.PI / 2 : Math.asin(hw / R)
    for (let i = 0; i <= n; i++) { const a = a0 - (2 * a0 * i) / n; p.push([s + R * Math.sin(a), hs + rise - R + R * Math.cos(a)]) }
    return p
  }
  const quad = (part: Part, F: Face, s0: number, s1: number, h0: number, h1: number, d: number) =>
    poly(part, [F.P(s0, h0, d), F.P(s1, h0, d), F.P(s1, h1, d), F.P(s0, h1, d)], F.N)
  /**
   * A palace window. rise: 0 square, small = flat arch, w/2 = round. `sh`: louvred shutters stand open beside it.
   * Low: one pale panel behind the glass. High: two leaves, the curved ones highest outside, glazing bars, sill, architrave.
   */
  const window = (F: Face, s: number, w: number, h0: number, hs: number, rise: number, sh: boolean, orn = false, bars = 2) => {
    const round = rise > 0.5
    if (!detail) {
      if (sh) quad(pale, F, s - w / 2 - 0.62, s + w / 2 + 0.62, h0, hs + rise * 0.75, 0.06)
      poly(win, outline(s, w, h0, hs, rise, round ? 4 : 0).map(([a, b]: XY) => F.P(a, b, sh ? 0.12 : 0.06)), F.N)
      return
    }
    poly(win, outline(s, w, h0, hs, rise, round ? 6 : rise > 0 ? 4 : 0).map(([a, b]: XY) => F.P(a, b, 0.06)), F.N)
    const lw = w / 2 - 0.06
    if (sh) for (const g of [-1, 1]) {
      const a = s + g * (w / 2 + 0.02), b = a + g * lw
      fbox(pale, F, Math.min(a, b), Math.max(a, b), h0, hs, 0, 0.13, rise > 0 ? 'kt' : 'k')
      if (rise > 0) { // the curved top of the open leaf
        const n = round ? 3 : 2, hd = (t: number) => hs + (round ? rise * Math.sqrt(Math.max(0, 1 - (1 - t) ** 2)) : rise * (1 - (1 - t) ** 2))
        const pts: XY[] = [[a, hs], [b, hs]]
        for (let i = 0; i < n; i++) { const t = 1 - i / n; pts.push([a + g * lw * t, hd(t)]) }
        poly(pale, pts.map(([x, z]: XY) => F.P(x, z, 0.13)), F.N)
        poly(pale, [F.P(b, hs, 0), F.P(b, hs, 0.13), F.P(b, hd(1), 0.13), F.P(b, hd(1), 0)], [g * F.t[0], g * F.t[1], 0])
        for (let i = 0; i < n; i++) { const t0 = 1 - i / n, t1 = 1 - (i + 1) / n; poly(pale, [F.P(a + g * lw * t0, hd(t0), 0.13), F.P(a + g * lw * t1, i === n - 1 ? hs : hd(t1), 0.13), F.P(a + g * lw * t1, i === n - 1 ? hs : hd(t1), 0), F.P(a + g * lw * t0, hd(t0), 0)], [0, 0, 1]) }
      }
    }
    // glazing: a mullion and transoms, bold
    quad(pale, F, s - 0.05, s + 0.05, h0, hs + rise * 0.92, 0.12)
    const T = rise > 0 ? [hs] : []
    for (let i = 1; i < bars; i++) T.push(h0 + ((hs - h0) * i) / bars)
    for (const z of T) quad(pale, F, s - w / 2, s + w / 2, z - 0.05, z + 0.05, 0.12)
    fbox(stone, F, s - w / 2 - 0.12, s + w / 2 + 0.12, h0 - 0.24, h0 - 0.02, 0, 0.24, 'k')
    if (round && orn) K.archBand(stone, F, s, w + 0.06, hs, 0.24, 0.2, 6)
  }
  /** Both storeys of a palace bay. */
  const bay = (F: Face, s: number, w = 1.55, sh = true) => {
    window(F, s, w, Z.g0, Z.g1, 0.28, sh)
    window(F, s, w, Z.f0, Z.f1, w / 2, sh)
  }

  // ===== The palace's wings and corner pavilions, mirrored ==============================
  both((g) => {
    const X = (u: number, y: number): XY => [g * u, y]
    /** The wall from a to b, counter-clockwise on the right-hand side; P(point) gives s. */
    const wall = (a: XY, b: XY) => { const F = g > 0 ? face(X(...a), X(...b)) : face(X(...b), X(...a)); return { F, at: (u: number, y: number) => (g * u - F.a[0]) * F.t[0] + (y - F.a[1]) * F.t[1] } }
    const U0 = 12.0, U1 = 41.1, U2 = 80.1, S = -58.5, N = -36.7, PS = -46.2, PN = -18.3
    const ring: XY[] = ([[U0, S], [U1, S], [U1, PS], [U2, PS], [U2, PN], [U1, PN], [U1, N], [U0, N]] as XY[]).map(([u, y]: XY) => X(u, y))
    const R = g > 0 ? ring : [...ring].reverse()
    R.forEach((a: XY, i: number) => {
      const b = R[(i + 1) % R.length]
      if (Math.abs(a[0]) < 12.5 && Math.abs(b[0]) < 12.5) return
      const F = face(a, b)
      quad(render, F, 0, F.L, 0, Z.eave - 0.3, 0)
    })
    K.band(stone, R, 0, 0.16, 0, Z.plinth)
    K.band(stone, R, 0, 0.2, Z.str0, Z.str1)
    if (detail) K.band(stone, R, 0, 0.18, Z.arch, Z.cor, { top: null })
    K.band(stone, R, 0, detail ? 0.32 : OV, detail ? Z.cor : Z.cor - 0.35, detail ? Z.cor + 0.25 : Z.eave, { top: null })
    if (detail) K.band(stone, R, 0, OV, Z.cor + 0.25, Z.eave, { top: null })
    // corner strips of dressed stone
    const strip = (a: XY, b: XY, u: number, y: number, w = 1.7) => { const { F, at } = wall(a, b), s = at(u, y); fbox(stone, F, Math.max(0, s - w / 2), Math.min(F.L, s + w / 2), Z.plinth, detail ? Z.arch : Z.cor - 0.35, 0, 0.12, detail ? 'ktb' : 'ktb') }
    const Sw: [XY, XY] = [[U0, S], [U1, S]], Ew: [XY, XY] = [[U1, S], [U1, PS]], Sp: [XY, XY] = [[U1, PS], [U2, PS]], Ep: [XY, XY] = [[U2, PS], [U2, PN]], Np: [XY, XY] = [[U2, PN], [U1, PN]], Wp: [XY, XY] = [[U1, PN], [U1, N]], Nw: [XY, XY] = [[U1, N], [U0, N]]
    strip(...Sw, U1 - 0.85, S); strip(...Ew, U1, S + 0.6, 1.2)
    strip(...Sp, U2 - 0.85, PS); strip(...Ep, U2, PS + 0.85); strip(...Np, U1 + 0.85, PN); strip(...Wp, U1, PN - 0.85)
    const row = (w: [XY, XY], pts: XY[], ww = 1.55) => { const { F, at } = wall(...w); for (const p of pts) bay(F, at(...p), ww) }
    const seq = (n: number, f: (i: number) => XY): XY[] => Array.from({ length: n }, (_: unknown, i: number) => f(i))
    row(Sw, seq(7, (i: number) => [14.35 + 3.9 * i, S])); row(Nw, seq(7, (i: number) => [14.35 + 3.9 * i, N]))
    row(Ew, seq(3, (i: number) => [U1, S + 2.75 + 3.65 * i]))
    row(Sp, seq(11, (i: number) => [76.85 - 3.3 * i, PS]))
    row(Ep, seq(7, (i: number) => [U2, PS + 3.35 + 3.65 * i]))
    row(Np, seq(7, (i: number) => [44.4 + 3.65 * i, PN]))
    row(Wp, seq(4, (i: number) => [U1, PN - 3.35 - 3.9 * i]))

    // the roofs: one pitch, meeting in the valleys the orthophoto shows
    const e = OV, yS = S - e, yN = N + e, uE = U1 + e, pS = PS - e, pW = U1 - e, pN = PN + e, pE = U2 + e
    const h1 = (yN - yS) / 2, yR = (yN + yS) / 2, yC = (yN + pS) / 2, hc = (yN - pS) / 2, H = 7.15
    const E = Z.eave
    const r = (pts: XY[], f: (u: number, y: number) => number) => roof(tile, pts.map(([u, y]: XY) => X(u, y)), (x: number, y: number) => f(Math.abs(x), y))
    // the wings' ridge runs on until it meets the centre's skirt roof (5.2 m in, 2.9 m up)
    const zU = Z.top + ((12.95 - U0) * 2.9) / 5.2, uM = 12.95 - ((E + K1 * h1 - Z.top) * 5.2) / 2.9, dk = (zU - E) / K1
    r([[U0, yS], [uE, yS], [uE - h1, yR], [uM, yR], [U0, yS + dk]], (_u: number, y: number) => E + K1 * (y - yS))
    r([[uE, yS], [uE, pS], [uE - hc, yC], [uE - h1, yR]], (u: number) => E + K1 * (uE - u))
    r([[uM, yR], [uE - h1, yR], [uE - hc, yC], [pW + hc, yC], [pW, yN], [U0, yN], [U0, yN - dk]], (_u: number, y: number) => E + K1 * (yN - y))
    r([[uE, pS], [pE, pS], [pE - H, pS + H], [pW + H, pS + H], [pW + hc, yC], [uE - hc, yC]], (_u: number, y: number) => E + K1 * (y - pS))
    r([[pW, yN], [pW + hc, yC], [pW + H, pS + H], [pW + H, pN - H], [pW, pN]], (u: number) => E + K1 * (u - pW))
    r([[pW, pN], [pW + H, pN - H], [pE - H, pN - H], [pE, pN]], (_u: number, y: number) => E + K1 * (pN - y))
    r([[pE, pN], [pE - H, pN - H], [pE - H, pS + H], [pE, pS]], (u: number) => E + K1 * (pE - u))
    // the light well: roofs falling inward to a small open court
    const w0 = 54.7, w1 = 64.5, v0 = -35.8, v1 = -30.5, zt = E + K1 * H, zi = 13.9
    const A: V3[] = ([[pW + H, pS + H], [pE - H, pS + H], [pE - H, pN - H], [pW + H, pN - H]] as XY[]).map(([u, y]: XY): V3 => [g * u, y, zt])
    const B: V3[] = ([[w0, v0], [w1, v0], [w1, v1], [w0, v1]] as XY[]).map(([u, y]: XY): V3 => [g * u, y, zi])
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4
      poly(tile, [A[i], A[j], B[j], B[i]], [0, 0, 1])
      const c: V3 = [g * (w0 + w1) / 2 - (B[i][0] + B[j][0]) / 2, (v0 + v1) / 2 - (B[i][1] + B[j][1]) / 2, 0]
      poly(render, [B[i], B[j], [B[j][0], B[j][1], 0], [B[i][0], B[i][1], 0]], c)
    }
    if (detail) { // two plain window rows in the well (inferred), its pale eaves edge
      for (const y of [v0, v1]) { const F = y === v0 ? face([g * (g > 0 ? w1 : w0), y], [g * (g > 0 ? w0 : w1), y]) : face([g * (g > 0 ? w0 : w1), y], [g * (g > 0 ? w1 : w0), y]); for (const s of [2, 4.9, 7.8]) for (const z of [4.3, 9.2]) quad(win, F, s - 0.55, s + 0.55, z, z + 2.2, 0.06) }
    }
    // the ball and spike over the outer hip
    const fx = g * (pE - H), fy = pS + H
    cyl(slate, fx, fy, detail ? 0.16 : 0.2, 0.12, zt - 0.3, zt + 2.2, detail ? 8 : 4)
    lathe(slate, fx, fy, [[0.05, zt + 2.05], [0.42, zt + 2.45], [0.42, zt + 2.7], [0.05, zt + 3.1]], detail ? 8 : 4)
    cyl(slate, fx, fy, detail ? 0.08 : 0.12, 0.04, zt + 3.0, zt + 6.2, 4)
    // chimneys and roof hatches the orthophoto shows on the ridges
    if (detail) for (const [u, y] of [[52, -24.6], [60, -24.9]] as XY[]) box(stone, g * u - 0.45, g * u + 0.45, y - 0.5, y + 0.5, zt - 1, zt + 0.9, 'b')
  })

  // ===== The centre: three storeys of bare sandstone under the dome =====================
  const CW = 12.45, CS = -58.85, CN = -36.35
  const Fs = face([-CW, CS], [CW, CS]), Fn = face([CW, CN], [-CW, CN])
  {
    quad(stone, Fs, 0, Fs.L, 0, Z.top, 0); quad(stone, Fn, 0, Fn.L, 0, Z.top, 0)
    both((g) => { // its flanks: rendered above the wings' roofs, the corners in stone
      const F = g > 0 ? face([CW, CS], [CW, CN]) : face([-CW, CN], [-CW, CS])
      quad(stone, F, 0, F.L, 0, Z.eave + 0.4, 0)
      quad(render, F, 0, F.L, Z.eave + 0.4, Z.top, 0)
    })
    const xs = [-9.85, -5.35, 0, 5.35, 9.85]
    for (const F of [Fs, Fn]) {
      const south = F === Fs, m = CW
      // plinth, pilasters in pairs of storeys, string course, main cornice, crowning cornice
      fbox(stone, F, 0, F.L, 0, Z.plinth, 0, 0.3, 'kb')
      const PX: [number, number][] = [[-11.65, 1.6], [-7.65, 1.15], [-2.85, 1.15], [2.85, 1.15], [7.65, 1.15], [11.65, 1.6]]
      for (const [x, w] of PX) {
        fbox(stone, F, m + x - w / 2, m + x + w / 2, Z.plinth, Z.cor - 0.35, 0, 0.26, 'kb')
        fbox(stone, F, m + x - w / 2, m + x + w / 2, Z.eave + 0.4, Z.top - 0.75, 0, 0.2, 'ktb')
      }
      fbox(stone, F, 0.8, F.L - 0.8, Z.str0, Z.str1, 0, 0.14, 'k')
      if (detail) {
        fbox(stone, F, -0.2, F.L + 0.2, Z.cor - 0.35, Z.cor + 0.15, 0, 0.42)
        fbox(stone, F, -0.4, F.L + 0.4, Z.cor + 0.15, Z.eave + 0.05, 0, 0.62)
        fbox(stone, F, -0.2, F.L + 0.2, Z.eave + 0.05, Z.eave + 0.45, 0, 0.3)
        fbox(stone, F, -0.15, F.L + 0.15, Z.top - 0.75, Z.top - 0.35, 0, 0.32)
      } else {
        fbox(stone, F, -0.4, F.L + 0.4, Z.cor - 0.35, Z.eave + 0.05, 0, 0.6, 'k')
      }
      xs.forEach((x: number, i: number) => {
        const s = m + x, mid = i > 0 && i < 4
        const w = mid ? 1.85 : 1.3
        // ground floor: three glazed arches in the middle, windows at the sides
        if (mid && !detail) poly(win, outline(s, i === 2 ? 4.0 : 1.9, 2.98, i === 2 ? 6.0 : 5.95, i === 2 ? 0.75 : 0.95, 5).map(([a, b]: XY) => F.P(a, b, 0.06)), F.N)
        else if (mid) {
          const W = i === 2 ? 4.0 : 1.9, sp = i === 2 ? 6.0 : 5.95, ri = i === 2 ? 0.75 : 0.95, zb = south ? 3.05 : 2.75
          poly(win, outline(s, W, zb, sp, ri, detail ? 10 : 5).map(([a, b]: XY) => F.P(a, b, 0.36)), F.N)
          if (detail) {
            quad(pale, F, s - 0.05, s + 0.05, zb, sp + ri * 0.95, 0.415)
            quad(pale, F, s - W / 2, s + W / 2, sp - 0.06, sp + 0.06, 0.415)
            for (const z of [zb + 1.1, zb + 2.1]) quad(pale, F, s - W / 2, s + W / 2, z - 0.04, z + 0.04, 0.415)
            for (const k of i === 2 ? [-1.0, 1.0] : []) quad(pale, F, s + k - 0.05, s + k + 0.05, zb, sp + ri * 0.7, 0.415)
          }
          // a raised stone surround carries the arch out to the plinth's face
          const o = outline(s, W, zb, sp, ri, detail ? 10 : 5), hw = W / 2 + 0.28
          const top = Math.min(Z.str0 - 0.06, sp + ri + 0.35), fr = (p: XY): XY => [Math.max(s - hw, Math.min(s + hw, p[0])), p[1]]
          const c = o.slice(2) // head, right to left
          poly(stone, [F.P(s + W / 2, zb, 0.36), F.P(s + hw, zb, 0.36), F.P(s + hw, sp, 0.36), F.P(s + W / 2, sp, 0.36)], F.N)
          poly(stone, [F.P(s - W / 2, zb, 0.36), F.P(s - hw, zb, 0.36), F.P(s - hw, sp, 0.36), F.P(s - W / 2, sp, 0.36)], F.N)
          const ot = c.map((p: XY, k: number): XY => fr([s + (p[0] - s) * (hw / (W / 2)), k === 0 || k === c.length - 1 ? sp : top - (top - sp) * (Math.abs(p[0] - s) / (W / 2)) ** 3]))
          for (let k = 0; k < c.length - 1; k++) {
            poly(stone, [F.P(c[k][0], c[k][1], 0.36), F.P(ot[k][0], ot[k][1], 0.36), F.P(ot[k + 1][0], ot[k + 1][1], 0.36), F.P(c[k + 1][0], c[k + 1][1], 0.36)], F.N)
            const dx = ot[k][0] - ot[k + 1][0], dz = ot[k][1] - ot[k + 1][1]
            poly(stone, [F.P(ot[k][0], ot[k][1], 0), F.P(ot[k + 1][0], ot[k + 1][1], 0), F.P(ot[k + 1][0], ot[k + 1][1], 0.36), F.P(ot[k][0], ot[k][1], 0.36)], [-dz * F.t[0], -dz * F.t[1], Math.abs(dx) + 1e-3])
          }
          both((g) => poly(stone, [F.P(s + g * hw, zb, 0), F.P(s + g * hw, sp, 0), F.P(s + g * hw, sp, 0.36), F.P(s + g * hw, zb, 0.36)], [g * F.t[0], g * F.t[1], 0]))
        } else window(F, s, 1.25, Z.g0, Z.g1, 0.28, south)
        // the great room's round-headed windows, on the court side taller in the middle
        window(F, s, w, south ? (mid ? 8.45 : Z.f0) : mid ? 8.4 : 9.1, (mid ? 12.35 : 12.15) - w / 2, w / 2, south, true)
        // the attic storey; its middle window to the garden is round-headed
        if (south && i === 2) window(F, s, 1.5, Z.a0, 17.45, 0.75, true, true)
        else window(F, s, 1.4, Z.a0, Z.a1, 0, south)
        if (detail) { // carved heads: a festoon on consoles over the middle, keystones elsewhere
          if (south && i === 2) { both((g) => fbox(stone, F, s + g * 1.05 - 0.17, s + g * 1.05 + 0.17, 18.0, 19.2, 0, 0.3, 'k')); fbox(stone, F, s - 0.7, s + 0.7, 18.6, 18.85, 0, 0.2, 'k'); fbox(stone, F, s - 0.25, s + 0.25, 18.35, 18.75, 0, 0.3, 'k') }
          else both((g) => fbox(stone, F, s + g * 0.6 - 0.11, s + g * 0.6 + 0.11, 18.2, 18.85, 0, 0.18, 'k'))
          if (mid) fbox(stone, F, s - 0.2, s + 0.2, 12.5, 12.98, 0, 0.28, 'k')
        }
      })
      if (detail && south) { both((g) => fbox(stone, F, m + g * 1.35 - 0.16, m + g * 1.35 + 0.16, 12.2, 12.75, 0, 0.3, 'k')); fbox(stone, F, m - 1.75, m + 1.75, 12.98, 13.2, 0, 0.4, 'k') }
    }

    // --- the skirt roof and the dome
    const o = 0.5, ring: XY[] = [[-CW - o, CS - o], [CW + o, CS - o], [CW + o, CN + o], [-CW - o, CN + o]]
    K.band(stone, rect(-CW, CW, CS, CN), 0, o, Z.top - 0.35, Z.top, { top: null })
    const I = offset(ring, -5.2)
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; poly(slate, [[...ring[i], Z.top], [...ring[j], Z.top], [...I[j], Z.top + 2.9], [...I[i], Z.top + 2.9]] as V3[], [0, 0, 1]) }
    poly(slate, I.map(([x, y]: XY): V3 => [x, y, Z.top + 2.9]), [0, 0, 1]) // the square's corners reach past the round dome
    const cy = (CS + CN) / 2, n = detail ? 32 : 20
    lathe(slate, 0, cy, detail
      ? [[9.75, 20.3], [9.5, 21.6], [9.0, 22.75], [8.2, 23.95], [7.1, 25.15], [5.8, 26.2], [4.4, 27.05], [3.2, 27.55]]
      : [[9.75, 20.3], [9.2, 22.4], [7.7, 24.55], [5.6, 26.35], [3.2, 27.55]], n)
    lathe(slate, 0, cy, detail ? [[3.2, 27.3], [3.65, 27.55], [3.65, 27.75], [3.25, 27.95], [3.1, 28.7], [3.35, 28.85], [3.35, 29.0]] : [[3.65, 27.35], [3.65, 27.75], [3.2, 28.2], [3.3, 29.0]], detail ? 24 : 12, { bottom: false })
    if (detail) { // the gallery's iron railing
      const m = 20, at = (i: number, r: number, z: number): V3 => [r * Math.cos((2 * Math.PI * i) / m), cy + r * Math.sin((2 * Math.PI * i) / m), z]
      for (const [z0, z1] of [[29.98, 30.1], [29.45, 29.53]] as XY[]) for (let i = 0; i < m; i++) {
        const c = 3.2, d = 3.1, a: V3 = [Math.cos((2 * Math.PI * (i + 0.5)) / m), Math.sin((2 * Math.PI * (i + 0.5)) / m), 0]
        poly(slate, [at(i, c, z0), at(i + 1, c, z0), at(i + 1, c, z1), at(i, c, z1)], a)
        poly(slate, [at(i, d, z0), at(i + 1, d, z0), at(i + 1, d, z1), at(i, d, z1)], [-a[0], -a[1], 0])
        poly(slate, [at(i, d, z1), at(i + 1, d, z1), at(i + 1, c, z1), at(i, c, z1)], [0, 0, 1])
        poly(slate, [at(i, d, z0), at(i + 1, d, z0), at(i + 1, c, z0), at(i, c, z0)], [0, 0, -1])
      }
      for (let i = 0; i < m; i++) { const p = at(i, 3.15, 0); box(slate, p[0] - 0.05, p[0] + 0.05, p[1] - 0.05, p[1] + 0.05, 28.95, 30.0, 'b') }
    } else { // a plain rim stands for it
      const R = Array.from({ length: 12 }, (_: unknown, i: number): XY => [3.05 * Math.cos((Math.PI * (i + 0.5)) / 6), cy + 3.05 * Math.sin((Math.PI * (i + 0.5)) / 6)])
      K.walls(slate, R, 28.95, 29.9); K.walls(slate, [...offset(R, -0.3)].reverse(), 28.95, 29.9)
      K.cap(slate, R, [offset(R, -0.3)], 29.9)
    }
    cyl(pale, 0, cy, detail ? 0.13 : 0.2, detail ? 0.07 : 0.12, 28.9, 39.8, detail ? 8 : 4)
    both((g) => box(slate, g > 0 ? 9.0 : -11.6, g > 0 ? 11.6 : -9.0, cy - 0.9, cy + 0.9, Z.top + 0.4, 22.7, 'b'))

    // --- the garden portico: four pairs of Tuscan columns under a balustraded balcony
    const px = 8.55, y0 = -63.6, y1 = CS
    box(stone, -px - 0.35, px + 0.35, y0 - 0.35, y1, 0, 3.0, 'bn')
    if (detail) { box(stone, -px - 0.8, px + 0.8, y0 - 0.8, y1, 0, 2.86, 'bn') ; box(stone, -px - 1.25, px + 1.25, y0 - 1.25, y1, 0, 2.72, 'bn') }
    const cr = 0.4
    for (const x of [-7.75, -6.85, -3.45, -2.55, 2.55, 3.45, 6.85, 7.75]) {
      if (detail) box(stone, x - 0.56, x + 0.56, y0 + 0.15, y0 + 1.27, 3.0, 3.35, 'b')
      column(stone, x, y0 + 0.71, cr, detail ? 3.35 : 3.0, 7.2, 'tuscan')
      if (detail || Math.abs(x) > 5) fbox(stone, Fs, CW + x - 0.36, CW + x + 0.36, 3.0, 7.2, 0, 0.42, 'ktb') // the responds on the wall
    }
    if (detail) for (const x of [-7.75, 7.75]) { column(stone, x, y0 + 2.5, cr, 3.0, 7.2, 'tuscan') }
    // entablature: a flat slab with a coffered soffit
    box(stone, -px + 0.15, px - 0.15, y0 + 0.15, y1, 7.2, 7.75, 'tn')
    box(stone, -px - 0.2, px + 0.2, y0 - 0.2, y1, 7.75, 8.1, 'n')
    const zb = 8.1, zr = 9.15
    const posts = [-px + 0.15, -4.95, -1.75, 1.75, 4.95, px - 0.15]
    const Fb = face([-px, y0], [px, y0]), side = [face([px, y0], [px, y1]), face([-px, y1], [-px, y0])]
    const bal = (F: Face, s0: number, s1: number, cnt: number) => {
      fbox(stone, F, s0, s1, zr - 0.18, zr, -0.4, 0, 'k'); fbox(stone, F, s0, s1, zr - 0.18, zr, -0.4, 0, 'flrtb')
      if (!detail) { fbox(stone, F, s0, s1, zb, zr - 0.18, -0.32, -0.08, 'tb'); return }
      fbox(stone, F, s0, s1, zb, zb + 0.16, -0.36, -0.04, 'b')
      for (let i = 0; i < cnt; i++) { const p = F.P(s0 + ((s1 - s0) * (i + 0.5)) / cnt, 0, -0.2); lathe(stone, p[0], p[1], [[0.09, zb + 0.16], [0.14, zb + 0.4], [0.07, zr - 0.18]], 4) }
    }
    if (detail) {
      for (let i = 0; i < 5; i++) bal(Fb, posts[i] + px + 0.3, posts[i + 1] + px - 0.3, 7)
      for (const x of posts) box(stone, x - 0.32, x + 0.32, y0 - 0.04, y0 + 0.46, zb, zr + 0.04, 'b')
      for (const F of side) bal(F, F === side[0] ? 0.46 : 0, F === side[0] ? F.L : F.L - 0.46, 8)
    } else { bal(Fb, 0, 2 * px, 0); for (const F of side) bal(F, F === side[0] ? 0.4 : 0, F === side[0] ? F.L : F.L - 0.4, 0) }
  }

  // ===== The outer wings round the two farm courts and up to the north gate ============
  const inn = (z: number) => 0.3 - (1.2 * (z - G.eave)) / (G.knee - G.eave) // the steep slope's stand-off from the wall
  const kn = -0.9
  /** Windows, dormers along one wall. lo: also a lower row where the ground falls away. */
  type Run = { lo?: [number, number]; pitch?: number; gap?: [number, number][]; skip?: boolean; from?: number; to?: number; shut?: boolean; plate?: Part; dorm?: boolean }
  const wingWall = (F: Face, mat: Part, o: Run) => {
    const from = o.from ?? 0, to = o.to ?? F.L, len = to - from, pt = o.pitch ?? (detail ? 3.2 : 5.2)
    const n = Math.max(1, Math.round((len - 1.2) / pt)), clear = (s: number) => !(o.gap ?? []).some(([a, b]: [number, number]) => s > a && s < b)
    for (let i = 0; i < n; i++) {
      const s = from + (len * (i + 0.5)) / n
      if (!clear(s)) continue
      const w = detail ? 1.1 : 1.35
      const opening = (h0: number, h1: number) => {
        if (detail) {
          if (o.shut && !o.plate) quad(pale, F, s - w / 2 - 0.55, s + w / 2 + 0.55, h0, h1, 0.058)
          else quad(o.plate ?? pale, F, s - w / 2 - (o.plate ? 0.24 : 0.12), s + w / 2 + (o.plate ? 0.24 : 0.12), h0 - 0.14, h1 + 0.12, 0.058)
          quad(win, F, s - w / 2, s + w / 2, h0, h1, 0.116)
          quad(pale, F, s - 0.045, s + 0.045, h0, h1, 0.174)
        } else quad(win, F, s - w / 2, s + w / 2, h0, h1, 0.058)
      }
      opening(5.45, 7.4)
      if (o.lo && s > o.lo[0] && s < o.lo[1]) opening(2.3, 4.1)
      if (o.dorm === false) continue
      // the mansard window
      if (!detail) {
        const a = 9.15, b = 10.5, k = 0.06
        poly(win, [F.P(s - 0.6, a, inn(a) + k), F.P(s + 0.6, a, inn(a) + k), F.P(s + 0.6, b, inn(b) + k), F.P(s - 0.6, b, inn(b) + k)], F.N)
        continue
      }
      const hw = 0.72, d = 0.12, zb = G.eave + ((0.3 - d) / 1.2) * (G.knee - G.eave), zt = 10.68, T: V3 = [F.t[0], F.t[1], 0]
      quad(mat, F, s - hw, s + hw, zb, zt, d)
      for (const g of [-1, 1]) poly(mat, [F.P(s + g * hw, zb, d), F.P(s + g * hw, zt, d), F.P(s + g * hw, zt, inn(zt))], [g * T[0], g * T[1], 0])
      poly(mat, [F.P(s - hw - 0.08, zt, d + 0.1), F.P(s + hw + 0.08, zt, d + 0.1), F.P(s + hw + 0.08, zt + 0.12, kn + 0.04), F.P(s - hw - 0.08, zt + 0.12, kn + 0.04)], [0, 0, 1])
      quad(pale, F, s - (o.shut ? 1.05 : 0.56), s + (o.shut ? 1.05 : 0.56), 9.05, 10.55, d + 0.045)
      // open shutters stand out past the dormer's cheeks: give them a back and edges
      if (o.shut) for (const g of [-1, 1]) fbox(pale, F, s + (g > 0 ? hw : -1.05), s + (g > 0 ? 1.05 : -hw), 9.05, 10.55, d, d + 0.045, g > 0 ? 'fl' : 'fr')
      quad(win, F, s - 0.42, s + 0.42, 9.18, 10.42, d + 0.1)
    }
  }
  const zu = (d: number) => G.knee + ((G.ridge - G.knee) * (d - 0.9)) / (G.w / 2 - 0.9) // upper slope, d in from the wall
  both((g) => {
    const X = (u: number, y: number): XY => [g * u, y]
    const west = g < 0
    // the band of wings as one ring, every arm G.w deep, so its offsets meet in the ridges
    const base: XY[] = [[4.2, 36.0], [69.6, 36.0], [69.6, -26], [79.9, -26], [79.9, 48.2], [147.9, 48.2], [147.9, -24.5], [190.3, -24.5], [190.3, -14.2], [158.2, -14.2], [158.2, 58.5], [69.6, 58.5], [69.6, 46.3], [14.5, 46.3], [14.5, 58.6], [4.2, 58.6]]
    const isTile = (i: number) => west && (i === 0 || i >= 12)
    const mapped = base.map(([u, y]: XY) => X(u, y))
    // walk the ring counter-clockwise on either side; edge k of the walk is edge i of `base`
    const m = base.length, ring = west ? [...mapped].reverse() : mapped
    const idx = (k: number) => (west ? (2 * m - 2 - k) % m : k)
    const e0 = offset(ring, 0.3), e1 = offset(ring, kn), e2 = offset(ring, -G.w / 2)
    for (let k = 0; k < m; k++) {
      const j = (k + 1) % m, i = idx(k), F = face(ring[k], ring[j]), mat = isTile(i) ? tile : slate
      const hid = i === 2 // the end inside the corner pavilion
      const out: V3 = [F.o[0], F.o[1], 1]
      if (!hid) {
        quad(render, F, 0, F.L, 0, G.eave - 0.2, 0)
        const fas = isTile(i) ? stone : pale
        poly(fas, [[...e0[k], G.eave - 0.3], [...e0[j], G.eave - 0.3], [...e0[j], G.eave], [...e0[k], G.eave]] as V3[], F.N)
        poly(fas, [[...ring[k], G.eave - 0.3], [...ring[j], G.eave - 0.3], [...e0[j], G.eave - 0.3], [...e0[k], G.eave - 0.3]] as V3[], [0, 0, -1])
        poly(mat, [[...e0[k], G.eave], [...e0[j], G.eave], [...e1[j], G.knee], [...e1[k], G.knee]] as V3[], out)
      }
      poly(mat, [[...e1[k], G.knee], [...e1[j], G.knee], [...e2[j], G.ridge], [...e2[k], G.ridge]] as V3[], [F.o[0], F.o[1], 1])
      // openings
      const at = (u: number, y: number) => (g * u - F.a[0]) * F.t[0] + (y - F.a[1]) * F.t[1]
      const span = (a: number, b: number): [number, number] => [Math.min(a, b), Math.max(a, b)]
      const lowS: [number, number] = span(at(0, 12), at(0, -30)) // for the walls running north to south
      const o: Run = { shut: isTile(i) }
      if (hid) continue
      if (i === 1) { const s = span(at(0, 35.2), at(0, -17.6)); o.from = s[0]; o.to = s[1] }
      else if (i === 3) { const s = span(at(0, -7.4), at(0, 47.6)); o.from = s[0]; o.to = s[1]; o.lo = lowS }
      else if (i === 4) { if (west) o.lo = [0, 999] }
      else if (i === 5) { const s = span(at(0, 47.6), at(0, west ? -4.2 : -7.4)); o.from = s[0]; o.to = s[1]; o.lo = lowS }
      else if (i === 6 || i === 7 || i === 8) o.lo = [0, 999]
      else if (i === 9) { const s = span(at(0, -13.6), at(0, 50.8)); o.from = s[0]; o.to = s[1]; o.lo = lowS }
      else if (i === 15 && !west) { o.from = 1.3; o.to = F.L - 1.3 }
      else if (i === 10 && !west) { const s = at(83, 0); o.gap = [[s - 1.7, s + 1.7]] }
      else if (i === 15 && west) { const s = at(0, 48.3); o.gap = [[s - 2.6, s + 2.6]]; o.from = 1.3; o.to = F.L - 1.3 }
      if (i === 10) { const s = span(at(157.6, 0), at(69.6, 0)); o.from = s[0]; o.to = s[1] }
      if (i === 14) { o.from = 1.2; o.to = F.L - 1.2; if (west) o.plate = stone }
      if (i === 13) { const s = span(at(0, 57.3), at(0, 46.6)); o.from = s[0]; o.to = s[1] }
      if (i === 0) { const s = span(at(5.6, 0), at(69, 0)); o.from = s[0]; o.to = s[1] }
      wingWall(F, mat, o)
      if (i === 5) { // the short piece south of the cross wing
        const s = span(at(0, west ? -19.2 : -18.5), at(0, -24.3)); wingWall(F, mat, { from: s[0], to: s[1], lo: [0, 999] })
      }
      // dressed corners at the gate, plinth
      if (i === 0 || i >= 13) {
        const c = i === 0 ? [at(4.8, 0)] : i === 15 ? [at(0, 36.6), at(0, 58)] : i === 14 ? [at(4.8, 0), at(13.9, 0)] : [at(0, 58)]
        for (const s of c) fbox(stone, F, Math.max(0, s - 0.65), Math.min(F.L, s + 0.65), 0, G.eave - 0.3, 0, 0.1, 'ktb')
        if (detail && west) fbox(stone, F, 0, F.L, 0, 5.0, 0, 0.06, i === 14 ? 'ktb' : 'kb')
      }
      if (i === 10 && !west) { // the arched gateway in the north front
        const s = at(83, 0)
        poly(slate, outline(s, 2.3, 0, 6.3, 1.1, detail ? 8 : 4).map(([a, b]: XY) => F.P(a, b, 0.058)), F.N)
        if (detail) K.archBand(pale, F, s, 2.36, 6.35, 0.2, 0.16, 8)
      }
      if (i === 15 && west) { // the gatehouse: a rendered bay breaking the mansard, a door under it
        const s = at(0, 48.3), hw = 1.75, zt = 11.55, T: V3 = [F.t[0], F.t[1], 0], bk = -(0.9 + ((zt - G.knee) / (G.ridge - G.knee)) * (G.w / 2 - 0.9))
        quad(render, F, s - hw, s + hw, 8.9, zt, 0.1)
        for (const q of [-1, 1]) poly(render, [F.P(s + q * hw, 8.9, 0.1), F.P(s + q * hw, zt, 0.1), F.P(s + q * hw, zt, bk), F.P(s + q * hw, G.knee, kn)], [q * T[0], q * T[1], 0])
        // its small hipped roof runs back into the main slope
        const zr = 13.1, br = -(0.9 + ((zr - G.knee) / (G.ridge - G.knee)) * (G.w / 2 - 0.9)), ee = 0.35
        const a = F.P(s - hw - ee, zt, 0.1 + ee), b = F.P(s + hw + ee, zt, 0.1 + ee), c = F.P(s + hw + ee, zt, bk - 0.2), d = F.P(s - hw - ee, zt, bk - 0.2), p = F.P(s, zr, -1.3), q = F.P(s, zr, br - 0.2)
        poly(tile, [a, b, p], [F.o[0], F.o[1], 1]); poly(tile, [b, c, q, p], [T[0], T[1], 1]); poly(tile, [d, a, p, q], [-T[0], -T[1], 1])
        poly(stone, [a, b, c, d], [0, 0, -1])
        if (detail) for (const h of [-1, 1]) fbox(pale, F, h > 0 ? s + 0.47 : s - 0.97, h > 0 ? s + 0.97 : s - 0.47, 9.2, 10.75, 0.1, 0.2, 'k')
        else quad(pale, F, s - 1.05, s + 1.05, 9.2, 10.9, 0.16)
        poly(win, outline(s, 0.9, 9.2, 10.45, 0.45, detail ? 8 : 4).map(([x, z]: XY) => F.P(x, z, detail ? 0.16 : 0.22)), F.N)
        fbox(stone, F, s - 0.95, s + 0.95, 0, 7.35, 0, 0.12, 'kb')
        quad(win, F, s - 0.6, s + 0.6, 4.75, 7.1, 0.174)
      }
    }

    // --- the outermost northern arms, set 3 m forward
    {
      const u0 = 158.2, u1 = 190.3, y0 = 51.2, y1 = 61.5, yn = 58.5, ym = (y0 + yn) / 2
      const W = (a: XY, b: XY) => (g > 0 ? face(X(...a), X(...b)) : face(X(...b), X(...a)))
      const rp = (pts: V3[], o: XY) => poly(slate, pts.map(([u, y, z]: V3): V3 => [g * u, y, z]), [g * o[0], o[1], 1])
      const fas = (F: Face, a: number, b: number, l: number, r: number) => { poly(pale, [F.P(a - l, G.eave - 0.3, 0.3), F.P(b + r, G.eave - 0.3, 0.3), F.P(b + r, G.eave, 0.3), F.P(a - l, G.eave, 0.3)], F.N); poly(pale, [F.P(a - l, G.eave - 0.3, 0), F.P(b + r, G.eave - 0.3, 0), F.P(b + r, G.eave - 0.3, 0.3), F.P(a - l, G.eave - 0.3, 0.3)], [0, 0, -1]) }
      const sides: [XY, XY, number][] = [[[u0, y0], [u1, y0], 0], [[u1, y0], [u1, y1], 1], [[u1, y1], [u0, y1], 2], [[u0, y1], [u0, yn], 3]]
      for (const [a, b, i] of sides) {
        const F = W(a, b); quad(render, F, 0, F.L, 0, G.eave - 0.2, 0)
        fas(F, 0, F.L, i === 0 && g > 0 ? 0 : 0.3, i === 0 && g < 0 ? 0 : 0.3)
        if (i < 3) wingWall(F, slate, i === 0 ? (g > 0 ? { from: 1.2 } : { to: F.L - 1.2 }) : {})
      }
      const E0 = 0.3, q = 0.9, H = G.w / 2, yr = (y0 + y1) / 2
      rp([[u0 - 1, y0 - E0, G.eave], [u1 + E0, y0 - E0, G.eave], [u1 - q, y0 + q, G.knee], [u0 - 1, y0 + q, G.knee]], [0, -1])
      rp([[u1 + E0, y0 - E0, G.eave], [u1 + E0, y1 + E0, G.eave], [u1 - q, y1 - q, G.knee], [u1 - q, y0 + q, G.knee]], [1, 0])
      rp([[u1 + E0, y1 + E0, G.eave], [u0 - E0, y1 + E0, G.eave], [u0 + q, y1 - q, G.knee], [u1 - q, y1 - q, G.knee]], [0, 1])
      rp([[u0 - E0, y1 + E0, G.eave], [u0 - E0, yn + E0, G.eave], [u0 + q, yn - q, G.knee], [u0 + q, y1 - q, G.knee]], [-1, 0])
      rp([[u0, yn, G.eave + 0.6], [u0 + q, yn - q, G.knee], [u0 - q, yn - q, G.knee]], [0, 1]) // the valley behind the ring's hip
      const zm = zu(ym - y0), um = u0 + (ym - y0)
      // the south slope runs on to the side wing's ridge, the north wing's slope comes to meet it
      const S2: V3[] = [[153.05, y0 + q, G.knee], [u1 - q, y0 + q, G.knee], [u1 - H, yr, G.ridge], [u0 + H, yr, G.ridge], [um, ym, zm], [153.05, ym, zm]]
      roof(slate, S2.map(([u, y]: V3) => X(u, y)), (_x: number, y: number) => zu(y - y0))
      rp([[u1 - q, y0 + q, G.knee], [u1 - q, y1 - q, G.knee], [u1 - H, yr, G.ridge]], [1, 0])
      rp([[u1 - q, y1 - q, G.knee], [u0 + q, y1 - q, G.knee], [u0 + H, yr, G.ridge], [u1 - H, yr, G.ridge]], [0, 1])
      rp([[u0 + q, y1 - q, G.knee], [u0 + q, yn - q, G.knee], [um, ym, zm], [u0 + H, yr, G.ridge]], [-1, 0])
      rp([[153.05, yn - q, G.knee], [u0 + q, yn - q, G.knee], [um, ym, zm], [153.05, ym, zm]], [0, 1])
    }

    // --- the wing that closes each court to the south
    if (!west) {
      const y0 = -18.1, y1 = -7.8, u0 = 79.9, u1 = 147.9, a = 74.75, b = 153.05, yr = (y0 + y1) / 2
      for (const [F, s] of [[face([u0, y0], [u1, y0]), -1], [face([u1, y1], [u0, y1]), 1]] as [Face, number][]) {
        quad(render, F, 0, F.L, 0, G.eave - 0.2, 0)
        quad(pale, F, 0, F.L, G.eave - 0.3, G.eave, 0.3)
        poly(pale, [F.P(0, G.eave - 0.3, 0), F.P(F.L, G.eave - 0.3, 0), F.P(F.L, G.eave - 0.3, 0.3), F.P(0, G.eave - 0.3, 0.3)], [0, 0, -1])
        const y = s < 0 ? y0 : y1
        poly(slate, [[a, y + s * 0.3, G.eave], [b, y + s * 0.3, G.eave], [b, y - s * 0.9, G.knee], [a, y - s * 0.9, G.knee]], [0, s, 1])
        poly(slate, [[a, y - s * 0.9, G.knee], [b, y - s * 0.9, G.knee], [b, yr, G.ridge], [a, yr, G.ridge]], [0, s, 1])
        // three glazed arches in the middle of the ground floor (night photo of the court)
        const c = s < 0 ? 114 - u0 : u1 - 114
        wingWall(F, slate, { from: 0.4, to: F.L - 0.4, lo: [0, c - 5.2] }); if (detail) wingWall(F, slate, { from: 0.4, to: F.L - 0.4, lo: [c + 5.2, 999], dorm: false })
        else { for (let i = 0; i < 6; i++) quad(win, F, c + 7 + i * 4.6 - 0.67, c + 7 + i * 4.6 + 0.67, 2.3, 4.1, 0.058) }
        for (const k of [-3.4, 0, 3.4]) { poly(win, outline(c + k, 2.3, 1.0, 3.2, 1.15, detail ? 8 : 4).map(([x, z]: XY) => F.P(x, z, 0.058)), F.N); if (detail) { K.archBand(stone, F, c + k, 2.36, 3.2, 0.2, 0.15, 8); quad(pale, F, c + k - 0.05, c + k + 0.05, 1.0, 4.2, 0.116) } }
      }
    } else {
      // the west one is a deeper, taller, tiled building without a mansard
      const y0 = -18.9, y1 = -5.0, u0 = 79.9, u1 = 147.9, yr = (y0 + y1) / 2, ze = 10.6, zr = 16.1, A = 76.5, B = 151.5, t = (zr - ze) / 1.5
      for (const [F, s] of [[face([-u1, y0], [-u0, y0]), -1], [face([-u0, y1], [-u1, y1]), 1]] as [Face, number][]) {
        quad(render, F, 0, F.L, 0, ze - 0.25, 0)
        for (const e of [-1.3, F.L]) quad(render, F, e, e + 1.3, G.eave - 0.3, ze - 0.25, 0) // on to the wings' leaning mansards
        fbox(stone, F, -1.3, F.L + 1.3, ze - 0.4, ze, 0, 0.35, 'kt')
        if (detail) fbox(stone, F, 0, F.L, 0, 1.75, 0, 0.12, 'kb')
        const y = (s < 0 ? y0 : y1) + s * 0.35
        poly(tile, [[-A + t, y, ze], [-B - t, y, ze], [-B, yr, zr], [-A, yr, zr]], [0, s, 1])
        const n = detail ? 21 : 14
        for (let i = 0; i < n; i++) {
          const c = (F.L * (i + 0.5)) / n, w = detail ? 1.15 : 1.4
          for (const [z0, z1] of [[2.4, 4.6], [6.2, 8.8]] as XY[]) {
            if (detail) quad(pale, F, c - w / 2 - 0.13, c + w / 2 + 0.13, z0 - 0.14, z1 + 0.13, 0.058)
            quad(win, F, c - w / 2, c + w / 2, z0, z1, detail ? 0.116 : 0.058)
            if (detail) { quad(pale, F, c - 0.045, c + 0.045, z0, z1, 0.174); quad(pale, F, c - w / 2, c + w / 2, z0 + 1.35, z0 + 1.44, 0.174) }
          }
        }
      }
      poly(slate, [[-A + t, y0 - 0.35, ze], [-A + t, y1 + 0.35, ze], [-A, yr, zr]], [1, 0, 1])
      poly(slate, [[-B - t, y0 - 0.35, ze], [-B - t, y1 + 0.35, ze], [-B, yr, zr]], [-1, 0, 1])
    }
  })
  // chimneys, where the orthophoto shows them
  const ch: [number, number, number][] = [[-148.6, 53.35, 1], [-153.05, 33.7, 0], [-153.05, -1.8, 0], [-159, -19.35, 0], [-80.5, 53.35, 1], [-74.75, 41, 0], [-74.75, -3.2, 0], [75.7, 50, 0], [137, 53.35, 1], [153.05, 19.5, 0], [153.05, -8.5, 0], [84, -12.95, 1], [173.6, 56.35, 1]]
  for (const [x, y, a] of ch) { const w = a ? 0.9 : 0.5, d = a ? 0.5 : 0.9; box(a && x < 0 ? pale : stone, x - w, x + w, y - d, y + d, 13.4, 15.3, 'b') }
  return { render, stone, tile, slate, win, pale }
}

if (import.meta.main) {
  const RENDER = finish('hohenheim-yellow-render', 0xefdca4)
  const STONE = finish('hohenheim-sandstone', 0xd5c2a2)
  const TILE = finish('hohenheim-tile', 0x966a5b)
  const SLATE = finish('hohenheim-slate', 0x707a84)
  const PALE = finish('hohenheim-shutters', 0xe6e5de)
  for (const detail of [false, true]) {
    const m = build(detail)
    writeModel(`models/stuttgart-schloss-hohenheim${detail ? '.detail' : ''}.glb`, 'stuttgart-schloss-hohenheim', [
      { part: m.render, material: RENDER }, { part: m.stone, material: STONE }, { part: m.tile, material: TILE },
      { part: m.slate, material: SLATE }, { part: m.pale, material: PALE }, { part: m.win, material: PALETTE.window },
    ])
  }
}
