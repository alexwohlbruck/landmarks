// The Commandant's House (Kommandantgården), Kastellet, Copenhagen: a two-storey yellow-washed baroque house of 1725 by
// Elias David Häusser on the east side of the parade square, with a tile roof hipped at both ends, a pediment with the arms
// of Frederik IV in the middle of an eight-window front, a wing to the east and a low outbuilding behind.
//
// FRAME. Author x east, y north, turned by the placement bearing 359.56 so the front (west) runs along y. Heights are over the
// ground at the house and lifted by G; every wall runs down to 0.
//
// ONE BUILDING. OSM has one building, relation/5688884, with two outer rings: the house with its wing (way/27128492) and the
// outbuilding (way/157470214). A wall with a door joins them above ground on the north side (Vågen's photos), and the map can
// only hide the relation whole, so both are in this model. The church and prison across the square stand apart: not here.
//
// SOURCES
//   OpenStreetMap relation/5688884, ODbL: the plan. Mapterhorn terrain: the ground.
//   en.wikipedia "Kastellet, Copenhagen": date, architect, material, two floors, pediment, use.
//   Wikimedia Commons; one camera model fitted to five of them with the OSM plan (about 0.2 m):
//     Dietmar Rabich, "Kopenhagen (DK), Kastell von Kopenhagen, Kommandantgården -- 2017 -- 1757 / 1594", CC BY-SA 4.0: front
//     Ib Rasmussen, "Kastellet Kommandantboligen Copenhagen", public domain: front, south end, gate
//     Albert Jankowski, "Kastellet bag Kommandantgården, Copenhagen 275", public domain: from the east, courtyard dormer
//     Arild Vågen, "Kommandantgården October 2017 01-03", CC BY-SA 4.0: from the north-east
//     Christine und Hagen Graf, "Kommandantgården, Kastellet buildings", CC BY 2.0: north side
//     Wolfgang Sauber, "Citadellet - Kommandantur", CC BY-SA 3.0: the arms and the glazing
//     Daderot DSC07236, CC0; krysi@, CC BY 3.0; Reinhard Kraasch 2025, CC BY-SA 4.0: corners, gate, present colours
//     CucombreLibre, "Kastellet aerial", CC BY 2.0: the roofs from above
//
// FITTED TO PHOTOS: eaves 7.0, ridge 13.65, gable eaves 10.4, outbuilding 2.95 / 7.4, every window drawn, the pediment, the
// chimneys, the gate. The photos put the
// outbuilding 1 to 2 m further east than OSM; it is drawn between the two, x 21.6 to 27.7 against OSM's 20.7 to 27.6.
// PUBLISHED: no height was found. ESTIMATED: chimney depth, both dormers' depth, length of the gate, south end of the outbuilding.
// NOT SEEN, left plain: the courtyard walls, the outbuilding's west and south walls, the ground floor of the south end.
// COLOURS are those of 2017-2025: yellow ground-floor surrounds (white until about 2016) and yellow chimneys.
// NIGHT. No licensed night photo found: windows only, no floodlight.
//
// PHOTO LINKS
//   Kopenhagen (DK), Kastell von Kopenhagen, Kommandantgården -- 2017 -- 1757 | Dietmar Rabich | CC BY-SA 4.0
//     https://commons.wikimedia.org/wiki/File:Kopenhagen_(DK),_Kastell_von_Kopenhagen,_Kommandantg%C3%A5rden_--_2017_--_1757.jpg
//   Kopenhagen (DK), Kastell von Kopenhagen, Kommandantgården -- 2017 -- 1594 | Dietmar Rabich | CC BY-SA 4.0
//     https://commons.wikimedia.org/wiki/File:Kopenhagen_(DK),_Kastell_von_Kopenhagen,_Kommandantg%C3%A5rden_--_2017_--_1594.jpg
//   Kastellet Kommandantboligen Copenhagen | Ib Rasmussen | Public domain
//     https://commons.wikimedia.org/wiki/File:Kastellet_Kommandantboligen_Copenhagen.jpg
//   Kastellet bag Kommandantgården, Copenhagen 275 | Albertyanks - Albert Jankowski | Public domain
//     https://commons.wikimedia.org/wiki/File:Kastellet_bag_Kommandantg%C3%A5rden,_Copenhagen_275.jpg
//   Kommandantgården October 2017 01 | Arild Vågen | CC BY-SA 4.0
//     https://commons.wikimedia.org/wiki/File:Kommandantg%C3%A5rden_October_2017_01.jpg
//   Kommandantgården October 2017 02 | Arild Vågen | CC BY-SA 4.0
//     https://commons.wikimedia.org/wiki/File:Kommandantg%C3%A5rden_October_2017_02.jpg
//   Kommandantgården October 2017 03 | Arild Vågen | CC BY-SA 4.0
//     https://commons.wikimedia.org/wiki/File:Kommandantg%C3%A5rden_October_2017_03.jpg
//   Kommandantgården, Kastellet buildings | Christine und Hagen Graf from Fitou, France | CC BY 2.0
//     https://commons.wikimedia.org/wiki/File:Kommandantg%C3%A5rden,_Kastellet_buildings.jpg
//   Citadellet - Kommandantur | Wolfgang Sauber | CC BY-SA 3.0
//     https://commons.wikimedia.org/wiki/File:Citadellet_-_Kommandantur.jpg
//   Kastellet Kommandantboligen Copenhagen - DSC07236 | Daderot | CC0
//     https://commons.wikimedia.org/wiki/File:Kastellet_Kommandantboligen_Copenhagen_-_DSC07236.JPG
//   Kommandantgården, Kastellet - (4) | krysi@ | CC BY 3.0
//     https://commons.wikimedia.org/wiki/File:Kommandantg%C3%A5rden,_Kastellet_-_(4).jpg
//   RK 2508 2160546 Kopenhagen Kastell | Reinhard Kraasch | CC BY-SA 4.0
//     https://commons.wikimedia.org/wiki/File:RK_2508_2160546_Kopenhagen_Kastell.jpg
//   Kastellet aerial | CucombreLibre | CC BY 2.0
//     https://commons.wikimedia.org/wiki/File:Kastellet_aerial.jpg
import { Part, type V3 } from './mesh'
import { finish } from './palette'
import { Wall, type XY, face, rectRing, ship } from './copenhagen-rosenborg'

/** The ground at the house over the model's zero, and the foot of every wall seen from it. */
const G = 0.72, F = -G
const W = -6.86, S = -7.45, N = 18.4, E = 6.26, WE = 16.65, WS = 8.0, XR = -0.3, YW = 13.2
const EAVE = 7.0, BRK = 8.27, TOP = 13.65, HIP = 10.4

function build(detail: boolean) {
  const yellow = new Part(), white = new Part(), tile = new Part(), glass = new Part(), grey = new Part(), dark = new Part()
  const UP: V3 = [0, 0, 1]
  const roof = (...q: V3[]) => face(tile, q, UP)
  /** Offset an open run (outside on its right) by d. */
  const off = (r: XY[], d: number): XY[] => {
    const w = r.slice(1).map((b, i) => new Wall(r[i], b))
    return r.map((p, i) => { const a = w[Math.max(0, i - 1)].n, b = w[Math.min(w.length - 1, i)].n, k = 1 + a[0] * b[0] + a[1] * b[1]; return [p[0] + ((a[0] + b[0]) * d) / k, p[1] + ((a[1] + b[1]) * d) / k] })
  }
  /** A moulding along a run: [z, d] steps from below upwards. */
  const mould = (p: Part, r: XY[], st: XY[]) => {
    const L = st.map(([z, d]) => off(r, d).map(([x, y]): V3 => [x, y, z]))
    for (let i = 0; i < r.length - 1; i++) {
      const n = new Wall(r[i], r[i + 1]).n
      for (let k = 0; k < st.length - 1; k++) { const dz = st[k + 1][0] - st[k][0], dd = st[k + 1][1] - st[k][1]; face(p, [L[k][i], L[k][i + 1], L[k + 1][i + 1], L[k + 1][i]], [n[0] * dz, n[1] * dz, -dd]) }
    }
    for (const [i, s] of [[0, -1], [r.length - 1, 1]]) { const w = new Wall(r[i ? i - 1 : 0], r[i ? i : 1]); for (let k = 1; k < st.length - 1; k++) face(p, [L[0][i], L[k][i], L[k + 1][i]], [w.t[0] * s, w.t[1] * s, 0]); if (!st[0][1]) face(p, [L[0][i], L[st.length - 1][i], [r[i][0], r[i][1], st[st.length - 1][0]]], [w.t[0] * s, w.t[1] * s, 0]) }
  }
  /** A round-backed ridge or hip tile line. */
  const cap = (a: V3, b: V3, r = 0.13) => {
    if (!detail) return
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n: XY = [(b[1] - a[1]) / l * r, -(b[0] - a[0]) / l * r]
    const P = (q: V3, s: number, z: number): V3 => [q[0] + n[0] * s, q[1] + n[1] * s, q[2] + z]
    const O: [number, number][] = [[1.15, -0.1], [0.75, 0.1], [-0.75, 0.1], [-1.15, -0.1]]
    for (let i = 0; i < 3; i++) face(tile, [P(a, ...O[i]), P(b, ...O[i]), P(b, ...O[i + 1]), P(a, ...O[i + 1])], [n[0] * (O[i][0] + O[i + 1][0]), n[1] * (O[i][0] + O[i + 1][0]), 0.1])
    for (const [q, s] of [[a, -1], [b, 1]] as [V3, number][]) face(tile, O.map((o) => P(q, ...o)), [s * (b[0] - a[0]), s * (b[1] - a[1]), 0])
  }
  /** A casement window: `cols` leaves, a transom at 0.56 of the height if `tall`, leaded sill. */
  const window = (w: Wall, u: number, hw: number, z0: number, z1: number, cols = 2, tall = true, d = 0) => {
    const fr = d + (detail ? 0.03 : 0.05), gl = fr + (detail ? 0.03 : 0.05)
    w.box(grey, u - hw, u + hw, z0, z1, d, fr)
    const f = 0.07, m = 0.05, tr = z0 + (z1 - z0) * 0.57
    const rows = tall ? [[z0 + f, tr - m, 3], [tr + m, z1 - f, 2]] : [[z0 + f, z1 - f, 2]]
    for (let c = 0; c < cols; c++) {
      const a = u - hw + f + (c * (2 * hw - 2 * f)) / cols + (c ? m : 0), b = u - hw + f + ((c + 1) * (2 * hw - 2 * f)) / cols - (c < cols - 1 ? m : 0)
      for (const [r0, r1, k] of rows) {
        if (!detail) { w.rect(glass, a, b, r0, r1, gl); continue }
        const g = 0.015
        for (let i = 0; i < 2; i++) for (let j = 0; j < k; j++) w.rect(glass, a + ((b - a) * i) / 2 + g, a + ((b - a) * (i + 1)) / 2 - g, r0 + ((r1 - r0) * j) / k + g, r0 + ((r1 - r0) * (j + 1)) / k - g, gl)
      }
      if (detail && c) w.box(grey, a - 2 * m + 0.015, a - 0.015, z0 + f, z1 - f, fr, d + 0.09)
    }
    if (detail) { if (tall) w.box(grey, u - hw + 0.03, u + hw - 0.03, tr - 0.045, tr + 0.045, fr, d + 0.095); w.box(dark, u - hw - 0.03, u + hw + 0.03, z0 - 0.06, z0, d, d + 0.09) }
  }

  // ---- walls
  const west = new Wall([W, N], [W, S]), south = new Wall([W, S], [E, S]), court = new Wall([E, S], [E, WS]), wingS = new Wall([E, WS], [WE, WS]), gable = new Wall([WE, WS], [WE, N]), north = new Wall([WE, N], [W, N])
  for (const w of [west, south, court, wingS, north]) w.rect(yellow, 0, w.L, F, 6.95)
  {
    const c = gable.uy(YW), z = EAVE + (0.47 / 1.47) * (BRK - EAVE)
    for (const q of [[[0, F], [gable.L, F], [gable.L, z], [0, z]], [[0, z], [gable.L, z], [c + 4.2, BRK], [c - 4.2, BRK]], [[c - 4.2, BRK], [c + 4.2, BRK], [c + 2.54, HIP], [c - 2.54, HIP]]] as XY[][]) gable.poly(yellow, q)
  }
  // The verge's foot, between the gable and the eaves moulding.
  for (const [y, e] of [[N, N + 0.47], [WS, WS - 0.47]]) face(yellow, [[WE, y, EAVE], [WE, e, EAVE], [WE, y, EAVE + 0.41]], [1, 0, 0])
  // Granite footing.
  for (const w of [west, south, north, court, wingS]) w.box(grey, 0, w.L, F, 0.14, 0, 0.05)
  const run: XY[] = [[WE, N], [W, N], [W, S], [E, S], [E, WS], [WE, WS]]
  mould(white, run, detail ? [[6.4, 0], [6.42, 0.08], [6.6, 0.1], [6.66, 0.2], [6.8, 0.26], [6.88, 0.4], [6.94, 0.44], [EAVE, 0.47]] : [[6.4, 0], [6.62, 0.14], [EAVE, 0.47]])
  if (detail) mould(dark, run, [[6.92, 0.47], [6.94, 0.57], [7.03, 0.57], [7.03, 0.45]])
  // Quoins, toothed blocks limewashed white.
  const quoin = (w: Wall, u: number, s: number, z1 = 6.4) => {
    if (!detail) { w.box(white, Math.min(u, u + s * 0.66), Math.max(u, u + s * 0.66), 0.14, z1, 0, 0.04); return }
    const n = 15, h = (z1 - 0.14) / n
    for (let i = 0; i < n; i++) { const l = i % 2 ? 0.58 : 0.74; w.box(white, Math.min(u, u + s * l), Math.max(u, u + s * l), 0.14 + i * h, 0.14 + (i + 1) * h, 0, 0.04) }
  }
  quoin(west, 0, 1); quoin(west, west.L, -1); quoin(south, south.L, -1)
  { const u = north.ux(5.25); if (detail) { for (let i = 0; i < 15; i++) north.box(white, u, u + (i % 2 ? 0.2 : 0.36), 0.14 + i * 0.417, 0.14 + (i + 1) * 0.417, 0, 0.04); north.box(dark, u - 0.16, u - 0.06, 0, 6.9, 0, 0.12) } else north.box(white, u, u + 0.3, 0.14, 6.4, 0, 0.04) }

  // ---- windows
  for (let i = 0; i < 8; i++) {
    const u = west.uy(15.97 - 2.997 * i)
    if (detail) west.box(yellow, u - 0.92, u + 0.92, 0.5, 2.74, 0, 0.03)
    window(west, u, 0.67, 0.68, 2.56, 2, true, detail ? 0.03 : 0); window(west, u, 0.67, 3.94, 6.0)
  }
  const blind = (w: Wall, u: number, hw: number) => { if (detail) for (const [a, b, c, d] of [[-hw, hw, 6.02, 6.1], [-hw, hw, 3.94, 4.0], [-hw, -hw + 0.06, 4, 6.02], [hw - 0.06, hw, 4, 6.02]]) w.box(yellow, u + a, u + b, c, d, 0, 0.05) }
  for (const x of [15.15, 12.3, 9.45, 6.65, 3.15, -2.83]) window(north, north.ux(x), 0.67, 0.7, 2.58)
  for (const x of [9.42, 6.6]) window(north, north.ux(x), 0.67, 3.95, 5.97)
  window(north, north.ux(2.8), 0.92, 3.95, 5.97, 3)
  for (const x of [15.1, 12.26, -2.83]) blind(north, north.ux(x), 0.68)
  window(south, south.ux(2.75), 0.67, 3.95, 6.0); blind(south, south.ux(-2.97), 0.73)
  window(gable, gable.uy(YW), 0.88, 8.0, 9.85, 3); window(gable, gable.uy(14.58), 0.7, 4.2, 6.22); window(gable, gable.uy(16.6), 0.7, 4.2, 6.22)
  { // The door on the north side, with its light above.
    const u = north.ux(0.95)
    north.box(grey, u - 0.55, u + 0.55, -0.02, 2.44, 0, 0.05); north.rect(dark, u - 0.45, u + 0.45, 0, 2.02, 0.1); north.rect(glass, u - 0.43, u + 0.43, 2.1, 2.36, 0.1)
    north.box(grey, u - 0.7, u + 0.7, F, 0.0, 0, 0.35)
    if (detail) { for (const z of [0.25, 0.85, 1.45]) north.box(dark, u - 0.34, u + 0.34, z, z + 0.42, 0.1, 0.13); const l = north.ux(-0.87); north.box(dark, l - 0.03, l + 0.03, 2.62, 2.68, 0, 0.6); north.box(dark, l - 0.13, l + 0.13, 2.2, 2.6, 0.45, 0.72) }
  }

  // ---- the roof: one ridge along the house, one over the wing, all planes breaking to a flatter foot
  const eN = N + 0.47, eS = S - 0.47, eW = W - 0.47, eE = E + 0.47, bW = XR - 5.56, bE = XR + 5.56, bN = YW + 4.2, bS = S + 1.0, V = WE + 0.06, yS = YW - 4.2, yE = WS - 0.47
  const r1: V3 = [XR, YW, TOP], r2: V3 = [XR, bS + 4.2, TOP], r3: V3 = [WE - 3.24, YW, TOP]
  // The front slope stops at the pediment roof's valleys: half width `py` at height z, meeting the slope at PV.
  const PA = 10.29, PY = 5.5, pk = (PA - EAVE) / 4.6, py = (z: number) => (PA - z) / pk, PV: V3 = [XR - ((TOP - PA) * 5.56) / (TOP - BRK), PY, PA]
  roof([eW, eN, EAVE], [eW, PY + py(EAVE), EAVE], [bW, PY + py(BRK), BRK], [bW, bN, BRK]); roof([eW, PY - py(EAVE), EAVE], [eW, eS, EAVE], [bW, bS, BRK], [bW, PY - py(BRK), BRK])
  roof([bW, bN, BRK], [bW, PY + py(BRK), BRK], PV, r1); roof([bW, PY - py(BRK), BRK], [bW, bS, BRK], r2, PV); roof(PV, r2, r1)
  roof([eW, eS, EAVE], [eE, eS, EAVE], [bE, bS, BRK], [bW, bS, BRK]); roof([bW, bS, BRK], [bE, bS, BRK], r2)
  roof([eE, eS, EAVE], [eE, yE, EAVE], [bE, yS, BRK], [bE, bS, BRK]); roof([bE, bS, BRK], [bE, yS, BRK], r1, r2)
  roof([eE, yE, EAVE], [V, yE, EAVE], [V, yS, BRK], [bE, yS, BRK]); roof([bE, yS, BRK], [V, yS, BRK], [V, YW - 2.54, HIP], r3, r1)
  roof([V, eN, EAVE], [eW, eN, EAVE], [bW, bN, BRK], [V, bN, BRK]); roof([V, bN, BRK], [bW, bN, BRK], r1, r3, [V, YW + 2.54, HIP])
  // The half hip, its eaves standing a little out.
  roof([V, YW - 2.54, HIP], [V + 0.2, YW - 2.54, HIP - 0.05], [V + 0.2, YW + 2.54, HIP - 0.05], [V, YW + 2.54, HIP]); roof([V, YW - 2.54, HIP], [V, YW + 2.54, HIP], r3)
  gable.box(dark, gable.uy(YW) - 2.6, gable.uy(YW) + 2.6, HIP - 0.17, HIP - 0.05, 0, 0.28)
  // Verges.
  for (const s of [1, -1]) {
    const q: V3[] = [[V, s > 0 ? eN : yE, EAVE], [V, YW + s * 4.2, BRK], [V, YW + s * 2.54, HIP]]
    for (let i = 0; i < 2; i++) { const a = q[i], b = q[i + 1], lo = (p: V3, x = V): V3 => [x, p[1], p[2] - 0.12]; face(tile, [a, b, lo(b), lo(a)], [1, 0, 0]); face(tile, [lo(a), lo(b), lo(b, WE - 0.05), lo(a, WE - 0.05)], [0, 0, -1]) }
    if (detail) cap(r3, [V + 0.1, YW + s * 2.54, HIP])
  }
  cap(r1, r2); cap(r1, r3)
  for (const [x, X, r] of [[eW, bW, r1], [eW, bW, r2], [eE, bE, r2]] as [number, number, V3][]) { const n = r === r1; cap(r, [X, n ? bN : bS, BRK]); cap([X, n ? bN : bS, BRK], [x, n ? eN : eS, EAVE]) }

  // ---- the pediment
  {
    const c = west.uy(5.5), hw = 4.4, A = 10.14, D = 0.12, y0 = 5.5
    west.poly(yellow, [[c - hw, EAVE], [c + hw, EAVE], [c, A - 0.1]], D)
    west.box(dark, c - hw, c + hw, EAVE - 0.03, EAVE + 0.02, D, 0.56)
    west.box(white, c - hw, c + hw, 6.62, EAVE - 0.03, 0, 0.52)
    for (const s of [1, -1]) {
      west.solid(white, [[c + s * hw, 7.02], [c + s * (hw - 0.72), 7.02], [c, A - 0.52], [c, A]], D, 0.44)
      if (detail) west.solid(white, [[c + s * hw, 7.02], [c + s * (hw - 0.34), 7.02], [c, A - 0.25], [c, A]], 0.44, 0.54)
      // The barge board: its front and underside. The roof itself is its top.
      west.poly(dark, [[c + s * (hw + 0.2), EAVE], [c + s * hw, EAVE], [c, A], [c, A + 0.15]], 0.6)
      face(dark, [west.at(c + s * hw, EAVE, D), west.at(c, A, D), west.at(c, A, 0.6), west.at(c + s * hw, EAVE, 0.6)], [0, -s * west.t[1], -1])
      const k = (A + 0.15 - EAVE) / (hw + 0.2), y = (z: number) => y0 - s * ((A + 0.15 - z) / k), xz = (z: number) => XR - ((TOP - z) * 5.56) / (TOP - BRK), T = A + 0.15
      const f = W - 0.6, a: V3 = [f, y0, T], b: V3 = [f, y(EAVE), EAVE]
      roof(a, b, [eW, y(EAVE), EAVE], [bW, y(BRK), BRK]); roof(a, [bW, y(BRK), BRK], [xz(T), y0, T])
    }
    cap([W - 0.64, y0, A + 0.15], [XR - ((TOP - A - 0.15) * 5.56) / (TOP - BRK), y0, A + 0.15])
    // The arms: trophies either side of a crowned cartouche, on a stone shelf with the year plate.
    const P = (q: XY[], p: Part, d0: number, d1: number) => west.solid(p, q.map(([u, z]) => [c + u, z]), d0, d1)
    P([[-2.2, 7.03], [2.2, 7.03], [2.2, 7.32], [-2.2, 7.32]], grey, D, 0.36)
    const oval = (a: number, b: number, z: number, n: number): XY[] => Array.from({ length: n }, (_, i) => [a * Math.cos((i / n) * 2 * Math.PI), z + b * Math.sin((i / n) * 2 * Math.PI)])
    for (const s of [1, -1]) {
      const q = (r: XY[]): XY[] => r.map(([u, z]) => [s * u, z])
      P(q([[0.2, 7.32], [1.25, 7.32], [1.25, 7.95], [0.85, 8.45], [0.2, 8.7]]), grey, D, 0.24); P(q([[1.2, 7.32], [2.12, 7.32], [2.12, 7.72], [1.2, 7.85]]), grey, D, 0.28)
      if (detail) {
        for (const r of [[[0.55, 8.2], [0.95, 8.1], [0.98, 8.85]], [[0.8, 8.0], [1.2, 7.85], [1.38, 8.5]], [[1.05, 7.8], [1.3, 7.6], [1.75, 8.12]], [[0.35, 8.45], [0.7, 8.4], [0.62, 8.98]]] as XY[][]) P(q(r), grey, D, 0.2 + r[0][0] * 0.05)
        P(oval(0.2, 0.2, 7.55, 8).map(([u, z]) => [u + s * 0.95, z]), grey, D, 0.36); P(q([[1.3, 7.36], [1.62, 7.36], [1.62, 7.7], [1.3, 7.7]]), grey, D, 0.34)
      }
    }
    P(oval(0.68, 0.72, 8.02, detail ? 14 : 8), grey, D, 0.32)
    P(oval(0.52, 0.5, 8.02, detail ? 14 : 8), white, 0.32, 0.36); P(oval(0.44, 0.42, 8.02, detail ? 14 : 8), dark, 0.36, 0.4)
    P(oval(0.5, 0.44, 9.02, 8), grey, D, 0.2)
    if (detail) {
      for (const s of [1, -1]) { P([[s * 0.3, 8.26], [s * 0.2, 8.26], [-s * 0.05, 7.74], [s * 0.05, 7.74]], yellow, 0.4, 0.45); P([[s * 0.34, 8.0], [s * 0.34, 8.07], [0, 8.07], [0, 8.0]], yellow, 0.4, 0.43) }
      P([[-0.36, 7.08], [0.36, 7.08], [0.36, 7.28], [-0.36, 7.28]], dark, 0.36, 0.4)
      P([[-0.3, 8.74], [0.3, 8.74], [0.38, 9.05], [-0.38, 9.05]], yellow, D, 0.42)
      for (const u of [-0.28, 0, 0.28]) P([[u - 0.1, 9.05], [u + 0.1, 9.05], [u, 9.22]], yellow, D, 0.4)
      P(oval(0.13, 0.12, 9.27, 8), dark, D, 0.38); P([[-0.035, 9.36], [0.035, 9.36], [0.035, 9.62], [-0.035, 9.62]], yellow, 0.2, 0.3); P([[-0.11, 9.47], [0.11, 9.47], [0.11, 9.54], [-0.11, 9.54]], yellow, 0.2, 0.3)
    } else P([[-0.3, 8.74], [0.3, 8.74], [0.36, 9.1], [0, 9.35], [-0.36, 9.1]], yellow, D, 0.4)
  }

  // ---- chimneys
  for (const [x, y, a, b, t] of [[XR, 11.05, 0.42, 0.45, 15.05], [XR, -0.13, 0.42, 0.45, 15.05], [10.6, YW, 0.42, 0.4, 14.95]]) {
    const R = (g: number) => rectRing(x - a - g, y - b - g, x + a + g, y + b + g), L = (g: number, z: number) => R(g).map(([X, Y]): V3 => [X, Y, z])
    yellow.loft([L(0, 12.9), L(0, t - 0.3)]); yellow.loft([L(0, t - 0.3), L(0.1, t - 0.22), L(0.1, t - 0.06)]); dark.loft([L(0.1, t - 0.065), L(0.12, t - 0.06), L(0.12, t)]); dark.cap(L(0.12, t), true)
    if (detail) { yellow.loft([L(0.05, 12.9), L(0.05, 13.85), L(0, 13.95)]) }
  }
  // ---- roof lights, each lying on its slope: north, west and south
  if (detail) {
    const light = (o: V3, t: V3, u: V3, hw: number, h: number) => {
      const n: V3 = [t[1] * u[2] - t[2] * u[1], t[2] * u[0] - t[0] * u[2], t[0] * u[1] - t[1] * u[0]], k = n[2] < 0 ? -1 : 1
      const P = (a: number, b: number, d: number): V3 => [0, 1, 2].map((m) => o[m] + t[m] * a + u[m] * b + n[m] * k * d) as V3
      const q = (w: number, v: number, d: number) => [P(-w, -v, d), P(w, -v, d), P(w, v, d), P(-w, v, d)]
      const A = q(hw, h, -0.05), B = q(hw, h, 0.08); face(grey, B, UP); face(glass, q(hw - 0.07, h - 0.07, 0.11), UP)
      for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; face(grey, [A[i], A[j], B[j], B[i]], [A[i][0] + A[j][0] - 2 * o[0], A[i][1] + A[j][1] - 2 * o[1], 0]) }
    }
    const nl = Math.hypot(4.2, TOP - BRK), wl = Math.hypot(5.56, TOP - BRK), cN: V3 = [0, -4.2 / nl, (TOP - BRK) / nl], cW: V3 = [5.56 / wl, 0, (TOP - BRK) / wl]
    for (const x of [13.8, 10.8, 9.1, 6.1, 2.2]) light([x, YW + ((TOP - 8.9) * 4.2) / (TOP - BRK), 8.9], [1, 0, 0], cN, 0.24, 0.32)
    for (const y of [10.8, 1.25]) light([XR - ((TOP - 8.6) * 5.56) / (TOP - BRK), y, 8.6], [0, 1, 0], cW, 0.28, 0.24)
    light([2.2, S + 1.0 + ((8.7 - BRK) * 4.2) / (TOP - BRK), 8.7], [1, 0, 0], [0, -cN[1], cN[2]], 0.28, 0.24)
  }
  /** A box dormer standing on a slope: front wall from a to b, running back `deep`, two windows. */
  const dormer = (w: Wall, z0: number, z1: number, deep: number, rise: number, cheek: Part, lights: number) => {
    w.rect(cheek, 0, w.L, z0 - 0.4, z1)
    const T = (u: number, d: number, z: number) => w.at(u, z, d)
    for (const u of [0, w.L]) face(cheek, [T(u, 0, z0 - 0.4), T(u, 0, z1), T(u, -deep, z1 + rise), T(u, -deep, z0 - 0.4)], [w.t[0] * (u ? 1 : -1), w.t[1] * (u ? 1 : -1), 0])
    const a = -0.12, b = w.L + 0.12, q = [T(a, 0.14, z1 - 0.02), T(b, 0.14, z1 - 0.02), T(b, -deep, z1 + rise + 0.02), T(a, -deep, z1 + rise + 0.02)]
    face(tile, q, UP); face(tile, q.map(([x, y, z]): V3 => [x, y, z - 0.1]), [0, 0, -1])
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; if (i !== 2) face(tile, [q[i], q[j], [q[j][0], q[j][1], q[j][2] - 0.1], [q[i][0], q[i][1], q[i][2] - 0.1]], i === 0 ? w.out : [w.t[0] * (i === 1 ? 1 : -1), w.t[1] * (i === 1 ? 1 : -1), 0]) }
    for (let i = 0; i < lights; i++) window(w, ((i + 0.5) * w.L) / lights, 0.36, z0, z1 - 0.12, 2, false)
  }
  dormer(new Wall([7.9, 8.75], [10.7, 8.75]), 8.35, 9.6, 1.55, 0.35, grey, 2)

  // ---- the outbuilding: low walls under a tall roof, half hipped to the north, hipped to the south, its south end a step wider
  {
    const x0 = 21.6, x1 = 27.7, yn = 18.3, ys = -13.1, ym = -5.05, xc = (x0 + x1) / 2, H = 3.05, st = 0.22, e = 2.95, bk = 3.95, bz = 2.45, hz = 5.3, hh = 1.5, t = 7.4
    const n = new Wall([x1, yn], [x0, yn]), east = new Wall([x1, ym], [x1, yn]), wst = new Wall([x0, yn], [x0, ym])
    east.rect(yellow, 0, east.L, F, e + 0.15); wst.rect(yellow, 0, wst.L, F, e + 0.15)
    n.poly(yellow, [[0, F], [n.L, F], [n.L, 3.18], [0, 3.18]]); n.poly(yellow, [[0, 3.18], [n.L, 3.18], [n.L / 2 + bz, bk], [n.L / 2 - bz, bk]]); n.poly(yellow, [[n.L / 2 - bz, bk], [n.L / 2 + bz, bk], [n.L / 2 + hh, hz], [n.L / 2 - hh, hz]])
    // South end, its walls standing out by `st` and its eaves lower.
    const B: XY[] = [[x0 - st, ym], [x0 - st, ys], [x1 + st, ys], [x1 + st, ym]]
    B.slice(1).forEach((b, i) => { const w = new Wall(B[i], b); w.rect(yellow, 0, w.L, F, 2.75) })
    for (const s of [1, -1]) face(yellow, [[xc + s * (H - 0.1), ym, F], [xc + s * (H + st), ym, F], [xc + s * (H + st), ym, 2.75], [xc + s * (H - 0.1), ym, 3.1]], [0, 1, 0])
    const g = 0.28, k = (bk - e) / (H + g - bz), el = e - k * st, yv = yn + 0.05, yh = ys + 4.6, R1: V3 = [xc, yv - 1.8, t], R2: V3 = [xc, yh, t], ysb = ys - st - g + (H + st + g - bz)
    for (const s of [1, -1]) {
      const X = (d: number) => xc + s * d
      roof([X(H + g), yv, e], [X(H + g), ym, e], [X(bz), ym, bk], [X(bz), yv, bk]); roof([X(H + g + st), ym, el], [X(H + g + st), ys - g, el], [X(bz), ysb + 0.2, bk], [X(bz), ym, bk])
      roof([X(bz), yv, bk], [X(bz), ysb + 0.2, bk], R2, R1, [X(hh), yv, hz])
      face(tile, [[X(H + g), ym, e], [X(H + g + st), ym, el], [X(H + g), ym, el - 0.1]], [0, 1, 0])
      // Tarred eaves boards and verges.
      const w = s > 0 ? new Wall([x1, ym], [x1, yn]) : new Wall([x0, yn], [x0, ym]); w.box(dark, 0, w.L, e - 0.13, e + 0.01, 0, g + 0.02)
      const w2 = s > 0 ? new Wall([x1 + st, ys], [x1 + st, ym]) : new Wall([x0 - st, ym], [x0 - st, ys]); w2.box(dark, 0, w2.L, el - 0.13, el + 0.01, 0, g + 0.02)
      const q: V3[] = [[X(H + g), yv, e], [X(bz), yv, bk], [X(hh), yv, hz]]
      for (let i = 0; i < 2; i++) face(tile, [q[i], q[i + 1], [q[i + 1][0], yv, q[i + 1][2] - 0.1], [q[i][0], yv, q[i][2] - 0.1]], [0, 1, 0])
      for (let i = 0; i < 2; i++) face(tile, [[q[i][0], yv, q[i][2] - 0.1], [q[i + 1][0], yv, q[i + 1][2] - 0.1], [q[i + 1][0], yn, q[i + 1][2] - 0.1], [q[i][0], yn, q[i][2] - 0.1]], [0, 0, -1])
      face(yellow, [[X(H), yn + 0.03, e - 0.13], [X(H + g), yn + 0.03, e - 0.13], [X(H + g), yn + 0.03, e], [X(H), yn + 0.03, 3.22]], [0, 1, 0])
      cap(R1, [X(hh), yv + 0.1, hz]); cap(R2, [X(bz), ysb + 0.2, bk]); cap([X(bz), ysb + 0.2, bk], [X(H + g + st), ys - g, el])
    }
    roof([xc - H - g - st, ys - g, el], [xc + H + g + st, ys - g, el], [xc + bz, ysb + 0.2, bk], [xc - bz, ysb + 0.2, bk]); roof([xc - bz, ysb + 0.2, bk], [xc + bz, ysb + 0.2, bk], R2)
    { const w = new Wall(B[1], B[2]); w.box(dark, 0, w.L, el - 0.13, el + 0.01, 0, g) }
    roof([xc - hh, yv, hz], [xc + hh, yv, hz], R1); roof([xc - hh, yv, hz], [xc - hh, yv + 0.2, hz - 0.05], [xc + hh, yv + 0.2, hz - 0.05], [xc + hh, yv, hz])
    n.box(dark, n.L / 2 - hh - 0.05, n.L / 2 + hh + 0.05, hz - 0.17, hz - 0.05, 0, 0.27)
    cap(R1, R2)
    for (const y of [-0.8, 4.65, 10.15]) window(east, east.uy(y), 0.68, 0.95, 2.02, 2, false)
    for (const x of [26.35, 23.05]) window(n, n.ux(x), 0.62, 1.36, 2.36, 2, false)
    window(n, n.L / 2, 0.6, 3.8, 4.88, 2, false)
    if (detail) { east.box(dark, east.uy(8.4), east.uy(8.5), 0, e - 0.1, 0, 0.1); east.box(dark, 0.02, 0.12, 0, e - 0.1, 0, 0.12) }
    dormer(new Wall([x0 - 0.1, 9.5], [x0 - 0.1, 7.5]), 3.65, 4.8, 1.7, 0.3, yellow, 1)
    // The wall with its door between the wing and the outbuilding.
    const l = new Wall([x0, yn - 0.05], [WE, yn - 0.05]), b = new Wall([WE, yn - 0.35], [x0, yn - 0.35])
    l.rect(yellow, 0, l.L, F, 2.6); b.rect(yellow, 0, b.L, F, 2.6)
    const c = (z: number, d: number) => [l.at(0, z, d), l.at(l.L, z, d)]
    for (const [d0, z0, d1, z1, o] of [[0.12, 2.58, -0.15, 2.8, 1], [-0.42, 2.58, -0.15, 2.8, -1]]) { const [p, q] = c(z0, d0), [r, s] = c(z1, d1); face(tile, [p, q, s, r], [0, o, 1]) }
    for (const [d0, d1] of [[0.12, 0], [-0.42, -0.3]]) { const [p, q] = c(2.58, d0), [r, s] = c(2.58, d1); face(tile, [p, q, s, r], [0, 0, -1]) }
    const u = l.ux(19.1); l.box(dark, u - 0.5, u + 0.5, -0.25, 2.12, 0, detail ? 0.04 : 0.05)
    if (detail) { l.box(yellow, 0, l.L, 2.28, 2.36, 0, 0.05); for (const v of [-0.17, 0.17]) l.box(dark, u + v - 0.02, u + v + 0.02, -0.2, 2.08, 0.04, 0.075) }
  }

  // ---- the painted board gate at the south end of the front
  for (const [y0, y1, z] of [[S, -9.5, 2.6], [-9.5, -12.95, 3.2], [-12.95, -14.5, 2.6]]) {
    const a = new Wall([W, y0], [W, y1]), b = new Wall([W + 0.14, y1], [W + 0.14, y0]), big = z > 3
    const q: XY[] = big ? [[0, F], [a.L, F], [a.L, z], [a.L / 2, z + 0.14], [0, z]] : [[0, F], [a.L, F], [a.L, z], [0, z]]
    a.poly(grey, q); b.poly(grey, q)
    for (const [w, u] of [[a, 0], [a, a.L]] as [Wall, number][]) face(grey, [w.at(u, F, 0), w.at(u, z, 0), w.at(u, z, -0.14), w.at(u, F, -0.14)], [0, u ? -1 : 1, 0])
    const tops: XY[] = big ? [[0, z], [a.L / 2, z + 0.14], [a.L, z]] : [[0, z], [a.L, z]]
    for (let i = 0; i < tops.length - 1; i++) { const [s, t] = [tops[i], tops[i + 1]]; a.solid(grey, [[s[0] - (big ? 0.1 : 0), s[1]], [t[0] + (big ? 0.1 : 0), t[1]], [t[0] + (big ? 0.1 : 0), t[1] + 0.09], [s[0] - (big ? 0.1 : 0), s[1] + 0.09]], -0.24, 0.12); b.poly(grey, [[a.L - t[0] - (big ? 0.1 : 0), t[1]], [a.L - s[0] + (big ? 0.1 : 0), s[1]], [a.L - s[0] + (big ? 0.1 : 0), s[1] + 0.09], [a.L - t[0] - (big ? 0.1 : 0), t[1] + 0.09]], 0.1) }
    if (big) for (const u of [0, a.L]) { a.box(grey, u - 0.13, u + 0.13, F, z, 0, 0.12); if (detail) { a.box(dark, u - 0.02, u + 0.02, 2.62, 2.67, 0.1, 0.5); a.box(dark, u - 0.13, u + 0.13, 2.2, 2.6, 0.36, 0.62) } }
    if (detail) { const m = Math.round(a.L / 0.3); for (let i = 1; i < m; i++) a.box(dark, (i * a.L) / m - 0.012, (i * a.L) / m + 0.012, 0.1, z - 0.15, 0, 0.03); if (big) a.box(grey, a.L / 2 - 0.04, a.L / 2 + 0.04, 0.05, z - 0.1, 0, 0.05) }
  }
  const parts = { yellow, white, tile, glass, grey, dark }
  for (const p of Object.values(parts)) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] += G
  return parts
}

for (const detail of [false, true]) {
  const m = build(detail)
  ship("Commandant's House", `copenhagen-kastellet-commandant${detail ? '.detail' : ''}`, [
    { part: m.yellow, material: finish('yellow-wash', 0xf3c572) },
    { part: m.white, material: finish('white-lime', 0xf2efe8) },
    { part: m.tile, material: finish('red-tile', 0xc86f4c) },
    { part: m.glass, material: finish('window', 0x64798a) },
    { part: m.grey, material: finish('grey-paint', 0xbdbabb) },
    { part: m.dark, material: finish('door-dark', 0x565f5e) },
  ], { bearing: 359.56, osm: 'relation/5688884' }, detail ? 40000 : 5000, detail ? 1.5e6 : 250e3)
  console.log(Object.entries(m).map(([k, p]) => `${k} ${p.triangles}`).join(', '))
}
