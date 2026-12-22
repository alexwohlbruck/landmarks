/**
 * Haus der Stadtsparkasse, Bremen (Am Markt 12): a brick bank house of
 * 1957-1958 by Eberhard Gildemeister. Its market front reuses what was left of
 * the rococo sandstone facade by Theophilus Wilhelm Frese (about 1755) from the
 * destroyed house Schlachte 31 (de.wikipedia, Haus der Stadtsparkasse (Bremen)
 * and Bremer Marktplatz).
 * Behind the gable: a brick wing on the side street with a stone window bay,
 * a corner oriel over the entrance, a wing on the Langenstraße, and a glass
 * roof over the banking hall in the yard.
 *
 * Frame: origin 53.07595 N 8.80646 E, bearing 323.1: the market front faces
 * -y (compass 143), +y runs away from the market.
 *
 * Sources
 *   OpenStreetMap (ODbL): way/163740905, the plan, the window bay, the stone
 *     bay on the side street, the steps; way/163740904 is the neighbour.
 *   LoD2 building model, Landesamt GeoInformation Bremen, CC BY 4.0 (2026):
 *     https://gdi2.geo.bremen.de/inspire/download/LoD/data/LOD2_CITYGML_HB.zip
 *   DOP20 orthophoto 2023, Landesamt GeoInformation Bremen, CC BY 4.0:
 *     https://geodienste.bremen.de/wms_dop20_2023
 * Photos (evidence)
 *   Sparkasse am Markt O FHB0071.JPG, Sparkasse am Markt SW FHB0071.jpg:
 *     Quarz, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Sparkasse_am_Markt_O_FHB0071.JPG
 *     https://commons.wikimedia.org/wiki/File:Sparkasse_am_Markt_SW_FHB0071.jpg
 *   Bremen, Haus Am Markt 12.JPG: Dguendel, CC BY 4.0
 *     https://commons.wikimedia.org/wiki/File:Bremen,_Haus_Am_Markt_12.JPG
 *   Am Markt 12 in Bremen - Sparkasse (2007).jpg: JoachimKohler-HB, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Am_Markt_12_in_Bremen_-_Sparkasse_(2007).jpg
 *   Haus der Sparkasse, Eingang Langenstraße mit Reliefs.jpg: Gerd
 *     Fahrenhorst, CC BY 4.0
 *     https://commons.wikimedia.org/wiki/File:Haus_der_Sparkasse,_Eingang_Langenstra%C3%9Fe_mit_Reliefs.jpg
 *   Schütting - Kontorhaus - Sparkasse - Raths-Apotheke LfD0065.jpg: Godewind,
 *     CC BY-SA 3.0 (night: the stone front softly lit)
 *     https://commons.wikimedia.org/wiki/File:Sch%C3%BCtting_-_Kontorhaus_-_Sparkasse_-_Raths-Apotheke_LfD0065.jpg
 *
 * Measured (LoD2): ridge 18.5, eaves 12.7-13.1, window bay 5.6, inner roof
 *   edge 17.5, yard roof 9.7-11.9; plan from OSM.
 * Scaled from photos: every cornice, window and door, gable top 19.5.
 * Estimated: the last two of the five window axes on the Langenstraße, the
 *   shape of the yard's glass roof (from the aerial), depths of relief.
 * The wall to the Raths-Apotheke is held 0.65 m back from the shared line;
 *   it is a party wall and has no windows.
 * The railing is black iron in reality; it has the stone's colour because all
 *   six materials are used and the only dark one is the windows', which glows.
 * Left out: the leaded glazing, the word "Sparkasse", the hanging sign.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { box, face, fbox, flat, orient, plate, poly, rect, triangulate, type Face, type XY } from './bremen-buergerschaft'

type Win = { s: number; w: number; h0: number; h1: number; rise?: number; tr?: number[]; mull?: number; blank?: boolean; dep?: number }

const F0: XY = [-1.5, -8.9], F1: XY = [7.1, -8.9], A: XY = [-9.3, 9.6], B: XY = [-7.9, 11.9], C: XY = [3.25, 14.9]
const C1 = 5.7, C2 = 9.75, C3 = 12.85, C4 = 15.4, C5 = 17.7, S0 = 4.35, PITCH = 2.45

function build(detail: boolean) {
  const stone = new Part(), brick = new Part(), tile = new Part(), win = new Part(), white = new Part(), gilt = new Part()

  // ----- openings ---------------------------------------------------------------
  /** Outline of an opening grown by g, with a low arched head where it has one. */
  function shape(o: Win, g = 0): XY[] {
    const a = o.w / 2 + g, r = o.rise ?? 0
    if (!r) return rect(o.s - a, o.s + a, o.h0 - g, o.h1 + g)
    const n = detail ? 6 : 4, pts: XY[] = [[o.s - a, o.h0 - g], [o.s + a, o.h0 - g]]
    for (let i = 0; i <= n; i++) { const u = 1 - (2 * i) / n; pts.push([o.s + a * u, o.h1 + g - r * Math.abs(u) ** 2.2]) }
    return pts
  }
  /** A wall skin with its windows: real openings close up, flat panels far away. */
  function wall(part: Part, F: Face, outline: XY[], opens: Win[], dep = 0.2) {
    if (!detail) flat(part, F, orient(outline, true), 0)
    else {
      const holes = opens.map((o: Win) => shape(o))
      for (const t of triangulate(outline, holes)) poly(part, t.map(([s, h]: XY) => F.P(s, h, 0)), F.N)
      holes.forEach((h: XY[], j: number) => h.forEach((p: XY, i: number) => { const e = opens[j].dep ?? dep, q = h[(i + 1) % h.length], ds = q[0] - p[0], dh = q[1] - p[1]; poly(part, [F.P(p[0], p[1], 0), F.P(q[0], q[1], 0), F.P(q[0], q[1], -e), F.P(p[0], p[1], -e)], [-F.t[0] * dh, -F.t[1] * dh, ds]) }))
    }
    for (const o of opens) glaze(F, o, detail ? -dep : 0)
  }
  function glaze(F: Face, o: Win, d: number) {
    if (o.blank) return
    const a = o.w / 2, tr = o.tr ?? [], nm = o.mull ?? 1
    if (!detail) {
      flat(white, F, shape(o, 0.05), 0.06)
      const hs = [o.h0 + 0.06, ...tr, o.h1 - (o.rise ?? 0) * 0.6 - 0.06]
      for (let k = 0; k + 1 < hs.length; k++) for (let i = 0; i <= nm; i++) flat(win, F, rect(o.s - a + 0.05 + (i * o.w) / (nm + 1), o.s - a - 0.05 + ((i + 1) * o.w) / (nm + 1), hs[k] + 0.05, hs[k + 1] - 0.05), 0.12)
      return
    }
    flat(win, F, shape(o), d)
    const out = shape(o), inn = shape(o, -0.09), n = out.length // the white frame, following the head
    for (let i = 0; i < n; i++) { const j = (i + 1) % n, P = F.P, e = d + 0.09
      poly(white, [P(out[i][0], out[i][1], e), P(out[j][0], out[j][1], e), P(inn[j][0], inn[j][1], e), P(inn[i][0], inn[i][1], e)], F.N)
      const ds = inn[j][0] - inn[i][0], dh = inn[j][1] - inn[i][1]
      poly(white, [P(inn[i][0], inn[i][1], e), P(inn[j][0], inn[j][1], e), P(inn[j][0], inn[j][1], d), P(inn[i][0], inn[i][1], d)], [-F.t[0] * dh, -F.t[1] * dh, ds])
    }
    for (let i = 1; i <= nm; i++) fbox(white, F, o.s - a + (i * o.w) / (nm + 1) - 0.045, o.s - a + (i * o.w) / (nm + 1) + 0.045, o.h0 + 0.08, o.h1 - (nm % 2 && i === (nm + 1) / 2 ? 0.08 : 0.08 + (o.rise ?? 0) * 0.3), d, d + 0.09, 'ktb')
    for (const h of tr) fbox(white, F, o.s - a + 0.08, o.s + a - 0.08, h - 0.05, h + 0.05, d, d + 0.12, 'klr')
  }
  /** A moulded cornice. */
  function cornice(F: Face, s0: number, s1: number, top: number, d = 0.4, d0 = 0, part = stone) {
    if (!detail) { fbox(part, F, s0 - d * 0.7, s1 + d * 0.7, top - 0.3, top, d0, d, d0 ? '' : ''); return }
    fbox(part, F, s0 - d * 0.35, s1 + d * 0.35, top - 0.42, top - 0.26, d0, d * 0.4, '')
    fbox(part, F, s0 - d * 0.65, s1 + d * 0.65, top - 0.26, top - 0.12, d0, d * 0.72, '')
    fbox(part, F, s0 - d * 0.9, s1 + d * 0.9, top - 0.12, top, d0, d, '')
  }
  const circle = (s: number, h: number, r: number, n = detail ? 14 : 8): XY[] => Array.from({ length: n }, (_: unknown, i: number): XY => [s + r * Math.cos((2 * Math.PI * i) / n), h + r * Math.sin((2 * Math.PI * i) / n)])
  // ----- carving: ridged leaves, stems and bosses that rise out of the wall ---------
  /** A leaf with a raised spine, from its base along angle a. */
  function leaf(part: Part, F: Face, s: number, h: number, a: number, l: number, w: number, d = 0, e = 0.13, bend = 0, sink = 0.02) {
    const c = Math.cos(a), n = Math.sin(a), P = (u: number, v: number, z: number) => F.P(s + c * u - n * v, h + n * u + c * v, d + z), b = bend * l
    const B = P(0, 0, -sink), T = P(l, b, -sink), L = P(l * 0.42, w / 2 + b * 0.2, -sink), R = P(l * 0.42, -w / 2 + b * 0.2, -sink), m = P(l * 0.45, b * 0.25, e)
    for (const [x, y] of [[B, L], [L, T], [T, R], [R, B]]) poly(part, [x, y, m], F.N)
  }
  /** A rounded stem along a line, tapering from w0 to w1. */
  function stem(part: Part, F: Face, pts: XY[], w0: number, w1: number, d = 0, e = 0.11, sink = 0.02, closed = false) {
    const n = pts.length, at = (i: number) => pts[closed ? (i + n) % n : Math.max(0, Math.min(n - 1, i))]
    const rows = pts.map((p: XY, i: number) => {
      const a = at(i - 1), b = at(i + 1), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, u: XY = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], w = (w0 + ((w1 - w0) * i) / (n - 1)) / 2
      const k = closed ? 0 : i === 0 ? w : i === n - 1 ? -w : 0
      return [F.P(p[0] - u[1] * w, p[1] + u[0] * w, d - sink), F.P(p[0] + u[0] * k, p[1] + u[1] * k, d + e), F.P(p[0] + u[1] * w, p[1] - u[0] * w, d - sink)]
    })
    for (let i = 0; i + (closed ? 0 : 1) < n; i++) { const A = rows[i], B = rows[(i + 1) % n]; for (const g of [0, 1]) { poly(part, [A[g], B[g], B[g + 1]], F.N); poly(part, [A[g], B[g + 1], A[g + 1]], F.N) } }
    if (!closed) for (const q of [rows[0], rows[n - 1]]) poly(part, [q[0], q[1], q[2]], F.N)
  }
  /** Points of a spiral winding in from radius r. */
  const coil = (s: number, h: number, r: number, turns: number, a0: number, dir: number, step = 8): XY[] => { const n = Math.round(turns * step); return Array.from({ length: n + 1 }, (_: unknown, i: number): XY => { const q = r * (1 - (0.86 * i) / n), a = a0 + (dir * 2 * Math.PI * i) / step; return [s + q * Math.cos(a), h + q * Math.sin(a)] }) }
  /** A low rounded boss. */
  function boss(part: Part, F: Face, s: number, h: number, rx: number, ry: number, d = 0, e = 0.14, n = 8, sink = 0.02) {
    const ring = (q: number, z: number) => Array.from({ length: n }, (_: unknown, i: number): V3 => F.P(s + rx * q * Math.cos((2 * Math.PI * i) / n), h + ry * q * Math.sin((2 * Math.PI * i) / n), d + z)), a = ring(1, -sink), b = ring(0.6, e)
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; poly(part, [a[i], a[j], b[j], b[i]], F.N) }
    poly(part, b, F.N)
  }
  const DN = -Math.PI / 2, UP = Math.PI / 2
  /** A carved spray hanging down a strip: a winding stem, paired leaves, a flower. */
  function spray(F: Face, s: number, top: number, l: number, w: number, d: number, part = stone, m = 1) {
    const at = (t: number): XY => [s + m * w * 0.2 * Math.sin(t * 7.5), top - 0.1 * l - t * l * 0.75]
    stem(part, F, Array.from({ length: 8 }, (_: unknown, i: number) => at(i / 7)), Math.min(0.09, w * 0.3), 0.03, d, 0.1)
    const n = l > 1 ? 7 : 5
    for (let i = 0; i < n; i++) { const t = (i + 0.4) / n, p = at(t), g = (i % 2 ? 1 : -1) * m; leaf(part, F, p[0], p[1], DN + g * 1.0, w * (0.62 - 0.2 * t), w * 0.46, d, 0.13, -g * 0.3) }
    for (const g of [-1, 1]) leaf(part, F, s, top - 0.12 * l, UP + g * 0.75, w * 0.5, w * 0.34, d, 0.12, g * 0.3)
    leaf(part, F, ...at(0.98), DN, l * 0.14, w * 0.34, d, 0.11)
    if (w > 0.24) { const f = at(0.42); boss(part, F, f[0], f[1], w * 0.2, w * 0.2, d, 0.16, 6) }
  }
  /** Carved panel under a window: a shield between two scrolls with leaves. */
  function panel(F: Face, s: number, h: number, w: number, t: number, d = 0, part = stone) {
    boss(part, F, s, h, t * 0.42, t * 0.4, d, 0.15, 10)
    for (const a of [UP - 0.6, UP, UP + 0.6]) leaf(part, F, s, h + t * 0.25, a, t * 0.42, t * 0.24, d, 0.15)
    for (const g of [-1, 1]) {
      const r = t * 0.3, x = s + g * (t * 0.42 + r * 1.25)
      stem(part, F, [[s + g * t * 0.3, h - t * 0.34], [x, h - r * 1.15], ...coil(x, h, r, 1.25, g > 0 ? -0.7 : Math.PI + 0.7, g)], 0.09, 0.05, d, 0.12)
      const e = s + g * (w / 2), b = x + g * r
      stem(part, F, [[b, h - t * 0.2], [(b + e) / 2, h + t * 0.12], [e - g * 0.05, h - t * 0.12]], 0.08, 0.04, d, 0.11)
      for (const [k, a, q] of [[0.1, 1.15, 0.5], [0.45, 0.85, 0.5], [0.3, -0.7, 0.45], [0.75, -0.5, 0.4], [0.85, 0.35, 0.42]]) leaf(part, F, b + (e - b) * k * 0.8, h, g > 0 ? a : Math.PI - a, t * q, t * 0.24, d, 0.13)
    }
  }
  /** Crest over a window: a shell in the middle, a leafy arm to each side. */
  function crest(F: Face, s: number, h: number, w: number, t: number, d = 0, part = gilt) {
    for (let i = -2; i <= 2; i++) leaf(part, F, s, h - t * 0.35, UP + i * 0.52, t * (1.0 - Math.abs(i) * 0.1), t * 0.42, d, 0.2)
    boss(part, F, s, h - t * 0.3, t * 0.3, t * 0.36, d, 0.24, 7)
    for (const g of [-1, 1]) {
      const X = (k: number) => s + g * (t * 0.35 + k * (w / 2 - t * 0.35)), Y = (k: number) => h + t * 0.18 * Math.sin(k * 6 + 0.6) - t * 0.12 * k
      stem(part, F, [0, 0.25, 0.5, 0.75, 1].map((k: number): XY => [X(k), Y(k)]), 0.09, 0.04, d, 0.16)
      for (const [k, a] of [[0.15, 0.9], [0.35, -0.6], [0.55, 0.8], [0.72, -0.5], [0.9, 0.55]]) leaf(part, F, X(k), Y(k), g > 0 ? a : Math.PI - a, t * 0.72, t * 0.44, d, 0.18)
    }
  }
  /** A flower with four leaves, for the blocks above the pilasters. */
  const rosette = (F: Face, s: number, h: number, r: number, d: number, part = stone) => { for (const a of [0.5, Math.PI - 0.5, 0.5 - Math.PI, -0.5]) leaf(part, F, s, h, a, r * 1.5, r * 0.75, d, 0.1); boss(part, F, s, h, r * 0.5, r * 0.5, d, 0.14, 6) }
  /** A flat leafy cartouche, wider than high. */
  const cartouche = (F: Face, s: number, h: number, w: number, t: number, d: number, part = stone, th = 0.13) => {
    const q: XY[] = [[0, -1], [0.18, -0.6], [0.4, -0.85], [0.55, -0.35], [0.85, -0.55], [1, 0.1], [0.72, 0.15], [0.6, 0.7], [0.38, 0.35], [0.2, 1]]
    plate(part, F, [...q, ...[...q].reverse().map(([a, b]: XY): XY => [-a, b])].filter((p: XY, i: number, r: XY[]) => { const n = r[(i + 1) % r.length]; return Math.hypot(p[0] - n[0], p[1] - n[1]) > 1e-6 }).map(([a, b]: XY): XY => [s + (a * w) / 2, h + (b * t) / 2]), d, d + th)
  }

  // ===== market front ===============================================================
  const M = face(F0, F1), L = M.L
  {
    const g = 1.32, W3 = [-1, 0, 1].map((k: number) => S0 + k * PITCH), T = 0.45
    const w1: Win[] = W3.map((s: number) => ({ s, w: g, h0: 6.6, h1: 9.15, rise: 0.16, tr: [7.95] }))
    const w2: Win[] = W3.map((s: number) => ({ s, w: g, h0: 10.62, h1: 12.18, rise: 0.14 }))
    const w3: Win[] = [-2.28, 0, 2.28].map((k: number) => ({ s: S0 + k, w: k ? 1.0 : 1.28, h0: 13.62, h1: 14.95, rise: 0.12 }))
    const w4: Win[] = [{ s: S0, w: 1.28, h0: 15.9, h1: 17.15, rise: 0.12 }]
    const w0: Win[] = [{ s: 6.05, w: 1.08, h0: 2.15, h1: 5.15, rise: 0.14, tr: [3.75] }, { s: 7.45, w: 1.08, h0: 2.15, h1: 5.15, rise: 0.14, tr: [3.75] }]
    const door: Win = { s: 4.36, w: 1.35, h0: 1.65, h1: 5.15, rise: 0.14, blank: true, dep: 0.4 }
    // the skin, storey by storey
    wall(stone, M, rect(0, L, 0, C2), [...w0, door, ...w1]); wall(stone, M, rect(0, L, C2, C3), w2)
    wall(stone, M, rect(S0 - 3.1, S0 + 3.1, C3, C4), w3); wall(stone, M, rect(S0 - 1.75, S0 + 1.75, C4, C5), w4)
    // its ends, back and shoulders (the roof starts behind it)
    const sil: XY[] = [[0, 0], [L, 0], [L, C3], [S0 + 3.1, C3], [S0 + 3.1, C4], [S0 + 1.75, C4], [S0 + 1.75, C5], [S0 - 1.75, C5], [S0 - 1.75, C4], [S0 - 3.1, C4], [S0 - 3.1, C3], [0, C3]]
    flat(stone, M, sil, -T, -1)
    sil.forEach((p: XY, i: number) => { const q = sil[(i + 1) % sil.length], ds = q[0] - p[0], dh = q[1] - p[1]; if (p[1] === 0 && q[1] === 0) return; poly(stone, [M.P(p[0], p[1], -T), M.P(q[0], q[1], -T), M.P(q[0], q[1], 0), M.P(p[0], p[1], 0)], [M.t[0] * dh, 0, -ds]) })
    // cornices of the five storeys
    cornice(M, 3.3, L - 0.02, C1, 0.34); if (detail) cornice(M, 0, 0.35, C1, 0.34)
    cornice(M, 0, L, C2 + 0.02, 0.36); cornice(M, 0, L, C3 + 0.05, 0.42, -T - 0.12)
    cornice(M, S0 - 3.35, S0 + 3.35, C4 + 0.05, 0.38, -T - 0.12); cornice(M, S0 - 1.8, S0 + 1.8, C5 + 0.05, 0.38, -T - 0.12)
    // pilasters: outer pairs and those between the windows
    const levels: [number, number, Win[], number][] = [[C1, C2, w1, L / 2 - 0.05], [C2, C3, w2, L / 2 - 0.05], [C3, C4, w3, 3.05], [C4, C5, w4, 1.72]]
    levels.forEach(([a, b, ws, half]: [number, number, Win[], number], k: number) => {
      const lo = a + 0.05, hi = b - (detail ? 0.42 : 0.3), arch = ws[0].h1 + 0.06
      const strips: [number, number][] = []
      if (k < 2) for (const m of [-1, 1]) strips.push([S0 + (m * PITCH) / 2, 0.62], [S0 + m * (half - 0.42), 0.76])
      else if (k === 2) for (const m of [-1, 1]) strips.push([S0 + m * 1.18, 0.62], [S0 + m * 2.96, 0.24])
      else for (const m of [-1, 1]) strips.push([S0 + m * 1.22, 0.62])
      for (const [s, w] of strips) {
        fbox(stone, M, s - w / 2, s + w / 2, lo, hi, 0, 0.13)
        if (!detail) { leaf(stone, M, s, arch - 0.1, DN, (arch - lo) * 0.66, w * 0.72, 0.13, 0.17); if (w > 0.4) leaf(stone, M, s, arch - 0.45, DN, (arch - lo) * 0.3, w * 0.95, 0.13, 0.2); continue }
        fbox(stone, M, s - w / 2 - 0.05, s + w / 2 + 0.05, arch - 0.1, arch, 0, 0.24)
        if (w > 0.7) for (const g2 of [-0.19, 0.19]) { spray(M, s + g2, arch - 0.16, k ? 1.15 : 1.75, 0.32, 0.13, stone, Math.sign(g2)); rosette(M, s + g2, (arch + hi) / 2, 0.11, 0.13) }
        else if (w > 0.4) { spray(M, s, arch - 0.16, [1.75, 1.15, 1.1, 1.05][k], 0.46, 0.13, stone, s < S0 ? -1 : 1); rosette(M, s, (arch + hi) / 2, 0.15, 0.13) }
        else spray(M, s, arch - 0.16, 1.1, 0.24, 0.13)
      }
      for (const o of ws) {
        const sw = o.w / 2 + 0.24
        fbox(stone, M, o.s - sw, o.s + sw, o.h0 - 0.18, o.h0 - 0.04, 0, 0.28, '') // sill
        if (!detail) { if (k < 3) for (const g of [-1, 1]) leaf(stone, M, o.s, o.h0 - 0.44, g > 0 ? 0 : Math.PI, o.w * 0.55, 0.32, 0, 0.18) }
        else if (k < 3) panel(M, o.s, o.h0 - 0.46, o.w * 1.12, k === 2 ? 0.38 : 0.46)
        if (!detail) { if (k < 2) fbox(gilt, M, o.s - 0.42, o.s + 0.42, o.h1 + 0.1, o.h1 + 0.24, 0, 0.12); continue }
        // the moulding that lifts over each head, with its crest
        const top = shape(o, 0.1).slice(2), out2 = shape(o, 0.2).slice(2)
        for (let i = 0; i + 1 < top.length; i++) { const q = [top[i], out2[i], out2[i + 1], top[i + 1]]; plate(stone, M, q, 0, 0.16) }
        crest(M, o.s, o.h1 + [0.3, 0.24, 0.24, 0.2][k], k < 2 ? 1.65 : 1.3, k < 2 ? 0.32 : 0.26, 0.14)
        boss(gilt, M, o.s, o.h0 - 0.14, 0.12, 0.09, 0.28, 0.1, 7); for (const g of [-1, 1]) leaf(gilt, M, o.s + g * 0.06, o.h0 - 0.14, g > 0 ? 0 : Math.PI, 0.26, 0.13, 0.28, 0.09)
        for (const g2 of [-1, 1]) if (k < 2 || o.w > 1.2) spray(M, o.s + g2 * (o.w / 2 + 0.17), o.h1 - 0.2, k ? 0.95 : 1.5, 0.2, 0, stone, g2)
      }
    })
    // ground floor strips beside the right-hand windows and the door
    for (const [s, w] of [[5.27, 0.3], [6.75, 0.2], [8.23, 0.34]]) { fbox(stone, M, s - w / 2, s + w / 2, 2.0, 5.2, 0, 0.13); if (detail) spray(M, s, 5.0, 1.9, w * 0.9, 0.13) }
    if (detail) { spray(M, 3.45, 4.95, 1.9, 0.24, 0); panel(M, 6.76, 1.62, 2.6, 0.4) }
    fbox(stone, M, 5.15, 8.4, 1.92, 2.06, 0, 0.26, '')
    for (const o of [...w0, door]) { if (detail) { crest(M, o.s, o.h1 + 0.2, 1.2, 0.26, 0.1); const top = shape(o, 0.04).slice(2), out2 = shape(o, 0.12).slice(2); for (let i = 0; i + 1 < top.length; i++) plate(stone, M, [top[i], out2[i], out2[i + 1], top[i + 1]], 0, 0.12) } }
    // volutes: a big scroll below, a small one above, a hollow curve between
    const volute = (m: number, sIn: number, sOut: number, h0: number, h1: number, r: number) => {
      const X = (q: number) => S0 + m * q, c = sOut - r, n = detail ? 5 : 3, pts: XY[] = [[X(sIn), h0]]
      for (let i = 0; i <= n; i++) { const a = -Math.PI / 2 + (Math.PI * 1.12 * i) / n; pts.push([X(c + r * Math.cos(a)), h0 + r + r * Math.sin(a)]) }
      const e: XY = [c + r * Math.cos(Math.PI * 0.62), h0 + r + r * Math.sin(Math.PI * 0.62)], u: XY = [sIn + 0.34, h1 - 0.3]
      for (let i = 1; i <= n; i++) { const t = i / n, a = (1 - t) ** 2, b = 2 * t * (1 - t), cc = t * t; pts.push([X(a * e[0] + b * (sIn + 0.3) + cc * u[0]), a * e[1] + b * (h0 + 1.85 * r) + cc * u[1]]) }
      pts.push([X(sIn + 0.3), h1 - 0.08], [X(sIn), h1])
      plate(stone, M, pts.filter((p: XY, i: number) => !i || Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) > 0.01), -0.32, 0.04, true)
      if (!detail) { plate(stone, M, circle(X(c), h0 + r, r * 0.82), 0.04, 0.17); plate(stone, M, circle(X(c), h0 + r, r * 0.42, 6), 0.17, 0.32); leaf(stone, M, X(sIn + 0.17), h0 + 0.1, m > 0 ? 1.52 : Math.PI - 1.52, (h1 - h0) * 0.76, 0.34, 0.04, 0.24); return }
      const A = (a: number) => (m > 0 ? a : Math.PI - a), cy = h0 + r, H = h1 - h0
      plate(stone, M, circle(X(c), cy, r * 0.9, 16), 0.04, 0.1)
      stem(stone, M, coil(X(c), cy, r * 0.84, 2.6, A(2.2), -m, 11), 0.15, 0.08, 0.1, 0.15); boss(stone, M, X(c), cy, r * 0.2, r * 0.2, 0.1, 0.22)
      // a plume of leaves breaking out of the scroll, climbing to a curl at the top
      stem(stone, M, [[X(c - r * 0.75), cy + r * 0.72], [X(sIn + 0.42), h0 + H * 0.62], [X(sIn + 0.17), h0 + H * 0.72], ...coil(X(sIn + 0.17), h1 - 0.24, 0.13, 1.4, A(-1.2), m)], 0.13, 0.05, 0.04, 0.16)
      for (const [q, k, a, l, w] of [[0.1, 0.06, 1.0, 0.5, 0.26], [0.08, 0.2, 1.35, 0.55, 0.26], [0.1, 0.42, 0.9, 0.5, 0.24], [0.3, 0.42, 1.9, 0.45, 0.22], [0.08, 0.62, 1.2, 0.36, 0.18], [0.32, 0.05, 0.75, 0.34, 0.2]]) leaf(stone, M, X(sIn + q), h0 + H * k, A(a), l * (H / 2.1), w, 0.04, 0.2, 0.2 * m)
      for (let i = 0; i < 4; i++) { const a = 1.75 + i * 0.36; leaf(stone, M, X(c + r * 0.62 * Math.cos(a)), cy + r * 0.62 * Math.sin(a), A(a + 0.35), r * 0.55, 0.2, 0.04, 0.26) }
    }
    for (const m of [-1, 1]) { volute(m, 3.1, 4.28, C3 + 0.05, C4 - 0.3, 0.62); volute(m, 1.75, 3.45, C4 + 0.05, C5 - 0.3, 0.52) }
    // the crowning piece: scrolled base, swan-neck moulding, gilt shell, finial
    const z = C5 + 0.05, half: XY[] = [[1.62, 0], [1.68, 0.2], [1.5, 0.38], [1.22, 0.4], [0.98, 0.58], [0.84, 0.86], [0.82, 1.2]]
    const mir = (p: XY[]): XY[] => [...p.map(([a, b]: XY): XY => [S0 + a, z + b]), ...[...p].reverse().map(([a, b]: XY): XY => [S0 - a, z + b])]
    plate(stone, M, mir(half), -0.36, 0.02, true)
    const cap: XY[] = [[0, 1.66], [0.28, 1.6], [0.6, 1.34], [0.88, 1.22], [1.16, 1.26]], cb: XY[] = [[1.1, 1.02], [0.86, 0.98], [0.56, 1.1], [0.26, 1.32], [0, 1.38]]
    for (const m of [-1, 1]) plate(stone, M, [...cap, ...cb].map(([a, b]: XY): XY => [S0 + m * a, z + b]), -0.44, 0.3, true)
    fbox(stone, M, S0 - 0.8, S0 + 0.8, z + 0.9, z + 1.1, -0.34, 0.02, 'b'); plate(stone, M, [[S0 - 0.8, z + 1.1], [S0 + 0.8, z + 1.1], [S0, z + 1.5]], -0.34, 0.02, true)
    if (detail) {
      // the crowning cartouche: a framed shield under a shell, scrolls and leaves around
      const sy = z + 0.46, oval = (rx: number, ry: number): XY[] => Array.from({ length: 16 }, (_: unknown, i: number): XY => { const a = (Math.PI * i) / 8, q = 1 + 0.09 * Math.cos(4 * a); return [S0 + rx * q * Math.cos(a), sy + ry * q * Math.sin(a)] })
      boss(stone, M, S0, sy, 0.25, 0.2, 0.02, 0.18, 12); stem(stone, M, oval(0.36, 0.31), 0.13, 0.13, 0.02, 0.22, 0.02, true)
      for (let i = -3; i <= 3; i++) leaf(stone, M, S0, sy + 0.26, UP + i * 0.36, 0.44 - Math.abs(i) * 0.03, 0.17, 0.02, 0.25)
      for (const m of [-1, 1]) {
        const A = (a: number) => (m > 0 ? a : Math.PI - a), X = (q: number) => S0 + m * q
        stem(stone, M, [[X(0.3), z + 0.1], [X(0.55), z + 0.12], ...coil(X(0.62), z + 0.34, 0.19, 1.5, A(-1.2), m)], 0.11, 0.06, 0.02, 0.18)
        stem(stone, M, [[X(0.42), sy + 0.3], [X(0.55), z + 0.84], ...coil(X(0.6), z + 0.72, 0.12, 1.2, A(1.3), -m)], 0.09, 0.05, 0.02, 0.16)
        for (const [q, h, a, l] of [[0.84, 0.12, 0.9, 0.36], [0.92, 0.1, 0.35, 0.34], [0.78, 0.5, 1.4, 0.34], [0.34, 0.88, 0.7, 0.3], [0.3, 0.14, 3.6, 0.26]]) leaf(stone, M, X(q), z + h, A(a), l, 0.17, 0.02, 0.18)
        stem(stone, M, coil(X(1.42), z + 0.2, 0.16, 1.7, A(2.4), -m), 0.09, 0.05, 0.02, 0.16)
        stem(stone, M, coil(X(0.2), z + 1.43, 0.13, 1.4, A(0.2), m), 0.08, 0.05, 0.3, 0.12)
      }
    }
    if (detail) { boss(gilt, M, S0, z + 1.42, 0.09, 0.15, 0.3, 0.16); for (const g of [-1, 0, 1]) leaf(gilt, M, S0, z + 1.42, UP + g * 0.6, 0.24, 0.12, 0.3, 0.14) } else
    cartouche(M, S0, z + 1.52, 0.5, 0.36, 0.3, gilt, 0.07)
    const fx = F0[0] + S0, fy = F0[1] + 0.12, sp = (r0: number, r1: number, h0: number, h1: number) => { for (let i = 0; i < 6; i++) { const p = (j: number, r: number, h: number): V3 => [fx + r * Math.cos((j * Math.PI) / 3), fy + r * Math.sin((j * Math.PI) / 3), h], n: V3 = [Math.cos(((i + 0.5) * Math.PI) / 3), Math.sin(((i + 0.5) * Math.PI) / 3), (r0 - r1) / (h1 - h0)]; poly(stone, r1 > 0.001 ? [p(i, r0, h0), p(i + 1, r0, h0), p(i + 1, r1, h1), p(i, r1, h1)] : [p(i, r0, h0), p(i + 1, r0, h0), p(i, 0, h1)], n) } }
    sp(0.06, 0.17, z + 1.6, z + 1.78); sp(0.17, 0.07, z + 1.78, z + 2.15); sp(0.07, 0, z + 2.15, z + 3.35)

    // ----- entrance: recessed door under a white scrolled grille -------------------
    const P = M.P, a = door.s - 0.675, b = door.s + 0.675
    if (detail) {
      flat(win, M, shape(door), -0.4)
      fbox(gilt, M, a, a + 0.12, 1.65, 3.7, -0.4, -0.3, 'k'); fbox(gilt, M, b - 0.12, b, 1.65, 3.7, -0.4, -0.3, 'k'); fbox(gilt, M, a + 0.12, b - 0.12, 3.58, 3.7, -0.4, -0.3, 'k'); fbox(gilt, M, door.s - 0.05, door.s + 0.05, 1.65, 3.58, -0.4, -0.3, 'k')
      fbox(white, M, a, b, 3.68, 3.84, -0.14, 0.04, '')
      const D = -0.1, wh = (p: XY[], w = 0.065) => stem(white, M, p, w, w * 0.8, D, 0.07)
      for (const m of [-1, 1]) {
        const X = (q: number) => door.s + m * q, A = (q: number) => (m > 0 ? q : Math.PI - q)
        wh([[X(0.02), 5.02], [X(0.2), 4.78], [X(0.1), 4.5], [X(0.24), 4.25], [X(0.2), 4.02], [X(0.03), 3.9]])
        for (const [q, h, rr, a0, g] of [[0.45, 4.84, 0.16, 3.6, 1], [0.44, 4.44, 0.18, 2.6, -1], [0.44, 4.04, 0.17, 3.6, 1]]) wh([...coil(X(q), h, rr, 1.4, A(a0), g * m)])
        wh([[X(0.2), 4.78], [X(0.32), 4.72]]); wh([[X(0.12), 4.5], [X(0.27), 4.5]]); wh([[X(0.23), 4.12], [X(0.3), 4.1]])
        fbox(white, M, X(0.645) - 0.03, X(0.645) + 0.03, 3.84, 5.0, -0.12, -0.05, '')
      }
      wh([[door.s, 3.84], [door.s, 4.5], [door.s, 5.1]]); wh(coil(door.s, 4.3, 0.1, 1, 0, 1)); leaf(white, M, door.s, 4.62, UP, 0.3, 0.14, D, 0.08)
    } else { flat(win, M, rect(a, b, 1.7, 3.62), 0.06); flat(white, M, shape({ ...door, h0: 3.78, w: 1.3 }), 0.06); flat(win, M, circle(door.s, 4.4, 0.42), 0.12) }

    // ----- window bay on its plinth, landing and steps ---------------------------------
    const bx0 = -1.15, bx1 = 1.7, by = -10.4, BT = 5.62
    const E = [face([bx0, by], [bx1, by]), face([bx1, by], [bx1, -8.85]), face([bx0, -8.85], [bx0, by])]
    const bw: Win[][] = [[-0.68, 0.68].map((k: number) => ({ s: E[0].L / 2 + k, w: 1.12, h0: 2.2, h1: 5.02, rise: 0.14, tr: [3.75] })), [{ s: E[1].L / 2 - 0.06, w: 1.08, h0: 2.2, h1: 5.02, rise: 0.14, tr: [3.75] }], [{ s: E[2].L / 2 + 0.06, w: 1.08, h0: 2.2, h1: 5.02, rise: 0.14, tr: [3.75] }]]
    E.forEach((Q: Face, i: number) => {
      wall(stone, Q, rect(0, Q.L, 0, BT - 0.3), bw[i])
      fbox(stone, Q, i === 1 ? -0.12 : 0, i === 2 ? Q.L + 0.12 : Q.L, 0, 1.35, 0, 0.12, 'k')
      fbox(stone, Q, i ? 0 : -0.1, i ? Q.L : Q.L + 0.1, 1.98, 2.12, 0, 0.16, '')
      if (!detail) return
      for (const o of bw[i]) { crest(Q, o.s, o.h1 + 0.17, 1.2, 0.24, 0.02); const top = shape(o, 0.03).slice(2), out2 = shape(o, 0.1).slice(2); for (let k = 0; k + 1 < top.length; k++) plate(stone, Q, [top[k], out2[k], out2[k + 1], top[k + 1]], 0, 0.1) }
      panel(Q, Q.L / 2, 1.66, i ? 1.0 : 2.0, 0.34)
      const ps = i ? [0.12, Q.L - 0.1] : [0.09, Q.L / 2, Q.L - 0.09]
      for (const s of ps) { spray(Q, s, 4.95, 1.45, 0.17, 0, gilt); fbox(gilt, Q, s - 0.06, s + 0.06, 2.2, 3.45, 0, 0.07) }
    })
    box(stone, bx0 - 0.16, bx1 + 0.16, by - 0.16, -8.8, BT - 0.34, BT - 0.17, 'n'); box(stone, bx0 - 0.32, bx1 + 0.32, by - 0.32, -8.8, BT - 0.17, BT, 'n')
    const FL = 1.65, lx = 3.95, n = 6
    box(stone, bx1, lx, -10.3, -8.9, 0, FL, 'bwn'); if (detail) box(stone, bx1 + 0.02, lx + 0.06, -10.38, -10.3 + 0.2, FL, FL + 0.08, 'w')
    for (let i = 0; i < n - 1; i++) box(stone, lx + i * 0.32, lx + (i + 1) * 0.32, -10.3, -8.9, 0, FL - (i + 1) * 0.17, 'bwn')
    if (detail) { // wrought-iron railing
      const y = -10.2, seg = (p: V3, q: V3, w: number) => { const u: V3[] = [[0, -w, -w], [0, w, -w], [0, w, w], [0, -w, w]], at = (v: V3, o: V3): V3 => [v[0], v[1] + o[1], v[2] + o[2]]; for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; poly(stone, [at(p, u[i]), at(p, u[j]), at(q, u[j]), at(q, u[i])], [0, u[i][1] + u[j][1], u[i][2] + u[j][2]]) } poly(stone, u.map((o: V3) => at(p, o)), [-1, 0, 0]); poly(stone, u.map((o: V3) => at(q, o)), [1, 0, 0]) }
      const x2 = lx + (n - 1) * 0.32 - 0.1, zf = (x: number) => (x < lx ? FL + 0.08 : FL + 0.02 - ((x - lx) / 0.32) * 0.17)
      seg([bx1 + 0.12, y, FL + 1.0], [lx, y, FL + 1.0], 0.04); seg([lx, y, FL + 1.0], [x2, y, zf(x2) + 0.92], 0.04); seg([bx1 + 0.12, y, FL + 0.2], [lx, y, FL + 0.2], 0.03)
      for (let i = 0; i <= 10; i++) { const x = bx1 + 0.2 + ((x2 - bx1 - 0.25) * i) / 10, h = zf(x); box(stone, x - 0.025, x + 0.025, y - 0.025, y + 0.025, h - 0.25, h + 0.92, 'tb') }
      const R = face([bx1, y], [x2, y]), R2 = face([x2, y], [bx1, y]), Lr = R.L // both sides of the ironwork
      for (let i = 0; i < 5; i++) {
        const s = 0.42 + i * 0.68, h = zf(bx1 + s) + 0.55, g = i % 2 ? 1 : -1
        for (const [G, X, m] of [[R, (q: number) => q, 1], [R2, (q: number) => Lr - q, -1]] as [Face, (q: number) => number, number][]) {
          const mir = (p: XY[]): XY[] => p.map(([a, b]: XY): XY => [X(a), b])
          stem(stone, G, mir(coil(s, h + 0.13, 0.17, 1.2, -1.57, g)), 0.05, 0.04, 0, 0.03, 0); stem(stone, G, mir(coil(s, h - 0.2, 0.15, 1.2, 1.57, g)), 0.05, 0.04, 0, 0.03, 0)
          leaf(gilt, G, X(s), h + 0.1, m * g > 0 ? 0.6 : Math.PI - 0.6, 0.2, 0.09, 0, 0.06, 0, 0); leaf(gilt, G, X(s), h - 0.22, m * g > 0 ? -2.4 : -0.74, 0.18, 0.09, 0, 0.06, 0, 0)
        }
      }
    }
  }

  // ===== brick wings ==================================================================
  const RI = 18.45, IN = 17.5, EV = 12.85, YD = 9.7
  const W = face(A, F0), N = face(C, B), K = face(B, A)
  const back = 0.45
  {
    // side street: seven small windows, one axis by the corner, the stone window bay
    const at = (s: number) => W.L - s // measured from the market corner
    const ow: Win[] = Array.from({ length: 7 }, (_: unknown, i: number) => ({ s: at(2.75 + 2.06 * i), w: 0.98, h0: 10.6, h1: 11.95 }))
    ow.push({ s: at(3.1), w: 1.02, h0: 6.3, h1: 8.5, tr: [7.5] }, { s: at(3.1), w: 1.02, h0: 2.3, h1: 4.6, tr: [3.5] })
    wall(brick, W, rect(0, W.L, 0, EV - 0.3), ow)
    const lengths: [Face, number][] = [[W, W.L], [N, N.L]]
    for (const [F, len] of lengths) {
      const e = F === W ? len - 0.02 : len
      fbox(stone, F, 0, e, 0, 1.55, 0, 0.09); fbox(stone, F, 0, e, C1 - 0.12, C1 + 0.12, 0, 0.07); fbox(stone, F, 0, e, C2 - 0.1, C2 + 0.12, 0, 0.07)
      fbox(stone, F, 0, e, EV - 0.62, EV - 0.32, 0, 0.16); fbox(stone, F, 0, e, EV - 0.32, EV, -0.1, 0.36, '')
    }
    const b0 = at(14.5), b1 = at(6.3), D = 0.5, BW = b1 - b0, Q = face([W.a[0] + W.t[0] * b0 + W.o[0] * D, W.a[1] + W.t[1] * b0 + W.o[1] * D], [W.a[0] + W.t[0] * b1 + W.o[0] * D, W.a[1] + W.t[1] * b1 + W.o[1] * D])
    const qs: Win[] = []
    for (let i = 0; i < 6; i++) { const s = 0.95 + (i * (BW - 1.9)) / 5; qs.push({ s, w: 0.98, h0: 6.35, h1: 8.75, rise: 0.12, tr: [7.75] }, { s, w: 0.98, h0: 2.1, h1: 5.3, tr: [4.1] }) }
    wall(stone, Q, rect(0, BW, 0, 9.7), qs)
    for (const s of [b0, b1]) poly(stone, [W.P(s, 0, 0), W.P(s, 0, D), W.P(s, 9.7, D), W.P(s, 9.7, 0)], [W.t[0] * (s === b0 ? -1 : 1), W.t[1] * (s === b0 ? -1 : 1), 0])
    fbox(stone, Q, 0, BW, 0, 1.75, 0, 0.12); fbox(stone, Q, 0, BW, 5.62, 5.92, 0, 0.08); fbox(stone, Q, -0.12, BW + 0.12, 9.45, 9.62, -D, 0.14, ''); fbox(stone, Q, -0.25, BW + 0.25, 9.62, 9.85, -D, 0.28, '')
    if (detail) for (const o of qs) if (o.rise) fbox(stone, Q, o.s - 0.12, o.s + 0.12, 8.8, 9.45, 0, 0.14)
    // Langenstraße: five axes
    const on: Win[] = []
    for (let i = 0; i < 5; i++) { const s = N.L - 2.3 - 2.05 * i; on.push({ s, w: 1.0, h0: 10.6, h1: 11.95 }, { s, w: 1.02, h0: 6.2, h1: 8.7, tr: [7.6] }, { s, w: 1.02, h0: 2.1, h1: 4.9, tr: [3.8] }) }
    wall(brick, N, rect(0, N.L, 0, EV - 0.3), on)
  }
  { // the corner: stone, with a door and an oriel of paired lights
    const m = K.L / 2, dr: Win = { s: m, w: 1.75, h0: 0.12, h1: 2.6, rise: 0.22, blank: true }
    wall(stone, K, rect(0, K.L, 0, EV), [dr], 0.4)
    if (detail) { flat(white, K, shape(dr), -0.4); for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) { const s = m - 0.73 + i * 0.292, h = 0.5 + j * 0.4; fbox(win, K, s - 0.06, s + 0.06, h - 0.12, h + 0.12, -0.4, -0.34) } fbox(gilt, K, m - 0.03, m + 0.03, 0.12, 2.55, -0.4, -0.33) } else { flat(white, K, shape(dr), 0.06); fbox(win, K, m - 0.06, m + 0.06, 0.15, 2.3, 0.06, 0.12) }
    fbox(stone, W, 0, 0.42, 0, EV - 0.3, 0, 0.12); fbox(stone, N, N.L - 0.42, N.L, 0, EV - 0.3, 0, 0.12)
    const w = 1.08, D = 0.5, O = face(K.P(m - w, 0, D).slice(0, 2) as XY, K.P(m + w, 0, D).slice(0, 2) as XY)
    const ol: Win[] = []
    for (const [h0, h1] of [[4.85, 6.45], [6.6, 8.25], [8.42, 10.02], [11.1, 12.5]]) for (const g of [-0.5, 0.5]) ol.push({ s: w + g, w: 0.88, h0, h1, mull: 1 })
    wall(stone, O, rect(0, 2 * w, 3.75, 13.7), ol, 0.14)
    for (const g of [-1, 1]) poly(stone, [K.P(m + g * w, 3.75, 0), K.P(m + g * w, 3.75, D), K.P(m + g * w, 13.7, D), K.P(m + g * w, 13.7, 0)], [K.t[0] * g, K.t[1] * g, 0])
    fbox(stone, K, m - w - 0.16, m + w + 0.16, 3.55, 3.78, 0, D + 0.16, ''); fbox(stone, K, m - w - 0.14, m + w + 0.14, 10.1, 10.26, 0, D + 0.14, ''); fbox(stone, K, m - w - 0.24, m + w + 0.24, 12.7, 13.05, 0, D + 0.26, '')
    fbox(stone, K, m - w - 0.1, m + w + 0.1, 13.62, 13.78, -0.4, D + 0.1, '')
    for (const g of [-1, 1]) { poly(stone, [K.P(m + g * w, 12.8, 0), K.P(m + g * w, 13.7, 0), K.P(m + g * w, 13.7, -0.6), K.P(m + g * w, 12.8, -0.6)], [K.t[0] * g, K.t[1] * g, 0]) }
    if (detail) {
      for (const g of [-1, 1]) { const s = m + g * 0.88; fbox(stone, K, s - 0.13, s + 0.13, 2.85, 3.55, 0, 0.3, 'kt'); fbox(stone, K, s - 0.13, s + 0.13, 3.2, 3.55, 0.3, 0.52, 'kt') }
      // reliefs as plain massed figures
      for (const [h, n] of [[4.3, 3], [10.68, 3]]) for (const g of [-0.5, 0.5]) for (let i = 0; i < n; i++) { const s = w + g + (i - 1) * 0.26; plate(stone, O, [[s - 0.1, h - 0.33], [s + 0.12, h - 0.33], [s + 0.09, h + 0.12], [s + 0.05, h + 0.3], [s - 0.05, h + 0.3], [s - 0.08, h + 0.12]], 0, 0.1) }
      panel(O, w, 13.33, 1.9, 0.44); panel(K, m, 3.08, 1.5, 0.4); fbox(stone, K, m - 0.16, m + 0.16, 2.75, 3.4, 0, 0.16)
    }
    const top = K.P(m, 15.9, -2.3), e = [K.P(m - w - 0.1, 13.78, D + 0.1), K.P(m + w + 0.1, 13.78, D + 0.1), K.P(m + w + 0.1, 13.78, -0.6), K.P(m - w - 0.1, 13.78, -0.6)]
    poly(tile, [e[0], e[1], top], [K.N[0], K.N[1], 1]); poly(tile, [e[1], e[2], top], [K.t[0], K.t[1], 0.4]); poly(tile, [e[3], e[0], top], [-K.t[0], -K.t[1], 0.4]); poly(tile, [e[2], e[3], top], [-K.N[0], -K.N[1], 0.2])
  }

  // ===== roof =============================================================================
  {
    const v = (p: XY, h: number): V3 => [p[0], p[1], h], up: V3 = [0, 0, 1]
    const yf = F0[1] + back, R0: XY = [2.86, yf], R1: XY = [-1.4, 1.45], R2: XY = [-4.6, 8.5], R3: XY = [3.85, 10.78]
    const I0: XY = [4.0, yf], I1: XY = [2.25, -4.15], I2: XY = [1.7, -2.85], I3: XY = [-0.2, 1.75], I4: XY = [-2.6, 7.1], I5: XY = [1.0, 8.2], I6: XY = [4.05, 9.05]
    const ov = 0.3, Ao: XY = [A[0] + W.o[0] * ov, A[1] + W.o[1] * ov], Fo: XY = [F0[0] + W.o[0] * ov + 0.19, yf], Bo: XY = [B[0] + N.o[0] * ov, B[1] + N.o[1] * ov], Co: XY = [C[0] + N.o[0] * ov, C[1] + N.o[1] * ov]
    const EE = EV
    poly(brick, [v(Fo, EE), v([6.95, yf], EE), v([6.95, yf], 15.2), v(I0, IN), v(R0, RI)], [0, -1, 0]) // the roof's end behind the gable
    poly(tile, [v(Fo, EE), v(R0, RI), v(R1, RI)], [-1, 0, 1]); poly(tile, [v(Fo, EE), v(R1, RI), v(Ao, EE)], [-1, 0, 1]); poly(tile, [v(Ao, EE), v(R1, RI), v(R2, RI)], [-1, 0, 1])
    poly(tile, [v(Ao, EE), v(R2, RI), v(Bo, EE)], [-1, 1, 1]); poly(tile, [v(Bo, EE), v(R2, RI), v(R3, RI)], [0, 1, 1]); poly(tile, [v(Bo, EE), v(R3, RI), v(Co, EE)], [0, 1, 1])
    poly(stone, [v(A, EE), v(Ao, EE), v(Bo, EE), v(B, EE)], [0, 0, -1])
    poly(tile, [v(R0, RI), v(I0, IN), v(I1, IN)], up); poly(tile, [v(R0, RI), v(I1, IN), v(R1, RI)], up); poly(tile, [v(R1, RI), v(I1, IN), v(I2, IN)], up); poly(tile, [v(R1, RI), v(I2, IN), v(I3, IN)], up)
    poly(tile, [v(R1, RI), v(I3, IN), v(I4, IN)], up); poly(tile, [v(R1, RI), v(I4, IN), v(R2, RI)], up); poly(tile, [v(R2, RI), v(I4, IN), v(I5, IN)], up); poly(tile, [v(R2, RI), v(I5, IN), v(R3, RI)], up); poly(tile, [v(R3, RI), v(I5, IN), v(I6, IN)], up)
    // cross roof towards the neighbour
    const X0: XY = [6.95, yf], X1: XY = [6.72, -4.65], X2: XY = [6.5, -3.15]
    poly(tile, [v(I0, IN), v(X0, 15.2), v(I1, IN)], up); poly(tile, [v(X0, 15.2), v(X1, IN), v(I1, IN)], up); poly(tile, [v(I1, IN), v(X1, IN), v(X2, 14.2)], up); poly(tile, [v(I1, IN), v(X2, 14.2), v(I2, 14.2)], [0, 1, 1])
    poly(brick, [v(I1, IN), v(I2, 14.2), v(I2, IN)], [1, 0.4, 0])
    // walls to the yard and to the neighbour
    const wl = (p: XY, q: XY, h0: number, hp: number, hq: number) => { const f = face(p, q); poly(brick, [v(p, h0), v(q, h0), v(q, hq), v(p, hp)], f.N) }
    const E1: XY = [4.25, 7.3], E2: XY = [5.2, 2.8]
    poly(brick, [v(X0, 0), v(X1, 0), v(X1, IN), v(X0, 15.2)], [1, 0, 0]); wl(X1, X2, 0, IN, 14.2)
    wl(X2, I2, YD, 14.2, 14.2); wl(I2, I3, YD, IN, IN); wl(I3, I4, YD, IN, IN); wl(I4, I5, YD, IN, IN); wl(I5, I6, YD, IN, IN)
    poly(brick, [v(I6, 0), v(R3, 0), v(R3, RI), v(I6, IN)], [1, 0, 0]); poly(brick, [v(R3, 0), v(C, 0), v(C, EV), v(Co, EE), v(R3, RI)], [1, 0.1, 0])
    // low front of the yard along the party line, its flat roof and the glass vault
    wl(X2, E2, 0, YD + 0.35, YD + 0.35); wl(E2, E1, 0, YD + 0.35, YD + 0.35); wl(E1, I6, 0, YD + 0.35, YD + 0.35)
    const inn = (p: XY): XY => [p[0] - 0.3, p[1]]
    const par: [XY, XY][] = [[X2, E2], [E2, E1], [E1, I6]]
    for (const [p, q] of par) { poly(stone, [v(p, YD + 0.35), v(q, YD + 0.35), v(inn(q), YD + 0.35), v(inn(p), YD + 0.35)], up); poly(brick, [v(inn(p), YD), v(inn(q), YD), v(inn(q), YD + 0.35), v(inn(p), YD + 0.35)], [-1, 0, 0]) }
    const yard: XY[] = [X2, E2, E1, I6, I5, I4, I3, I2]
    for (const t of triangulate(yard)) poly(stone, t.map((p: XY) => v(p, YD)), up)
    const nS = detail ? 20 : 12, egg = (a: number, k: number): XY => { const y = Math.sin(a), wd = 2.3 + 0.42 * y - (y < -0.4 ? 0.9 * (y + 0.4) ** 2 : 0), cy = 3.1 + 4.75 * y * k; return [1.72 - 0.115 * (cy - 3.1) * 1.9 + wd * Math.cos(a) * k + 0.5, cy] }
    const lv: [number, number][] = [[1, 10.05], [0.8, 10.95], [0.48, 11.6], [0, 11.9]]
    for (let i = 0; i < nS; i++) {
      const a = (2 * Math.PI * i) / nS, b = (2 * Math.PI * (i + 1)) / nS, m: V3 = [Math.cos((a + b) / 2), Math.sin((a + b) / 2), 0.3]
      poly(white, [v(egg(a, 1.03), YD), v(egg(b, 1.03), YD), v(egg(b, 1.03), 10.05), v(egg(a, 1.03), 10.05)], [m[0], m[1], 0]); poly(white, [v(egg(a, 1.03), 10.05), v(egg(b, 1.03), 10.05), v(egg(b, 0.97), 10.05), v(egg(a, 0.97), 10.05)], up)
      for (let k = 0; k < 3; k++) {
        const [q0, h0] = lv[k], [q1, h1] = lv[k + 1]
        poly(win, q1 ? [v(egg(a, q0), h0), v(egg(b, q0), h0), v(egg(b, q1), h1), v(egg(a, q1), h1)] : [v(egg(a, q0), h0), v(egg(b, q0), h0), v(egg(0, 0), h1)], [m[0], m[1], 1.5])
        if (!detail && i % 2) continue
        const w = (detail ? 0.05 : 0.1) / (2.7 * Math.max(q0, 0.4)), w1 = q1 ? (detail ? 0.05 : 0.1) / (2.7 * q1) : w, e = 0.08, p = [v(egg(a - w, q0), h0 + e), v(egg(a + w, q0), h0 + e), v(egg(a + w1, q1), h1 + e), v(egg(a - w1, q1), h1 + e)]
        poly(white, q1 ? p : [p[0], p[1], p[2]], [m[0], m[1], 1.5])
        for (const [x, y, g] of [[p[0], p[3], -1], [p[1], p[2], 1]] as [V3, V3, number][]) poly(white, [x, y, [y[0], y[1], y[2] - e], [x[0], x[1], x[2] - e]], [-Math.sin(a) * g, Math.cos(a) * g, 0])
      }
    }
    // ridge tiles and the chimney
    if (detail) for (const [p, q, h0, h1] of [[R0, R1, RI, RI], [R1, R2, RI, RI], [R2, R3, RI, RI], [Ao, R2, EE, RI], [Bo, R2, EE, RI]] as [XY, XY, number, number][]) {
      const f = face(p, q), w = 0.13, e = 0.1, P = (s: XY, h: number, d: number, u: number): V3 => [s[0] + f.o[0] * d, s[1] + f.o[1] * d, h + u]
      for (const g of [-1, 1]) poly(tile, [P(p, h0, g * w, -0.12), P(q, h1, g * w, -0.12), P(q, h1, 0, e), P(p, h0, 0, e)], [f.o[0] * g, f.o[1] * g, 0.8])
    }
    const c = N.t, cx = -2.7, cy = 9.55, q = (a: number, b: number): XY => [cx + c[0] * a - c[1] * b, cy + c[1] * a + c[0] * b]
    const ch = (a: number, b: number, h0: number, h1: number, part: Part) => { const r = [q(-a, -b), q(a, -b), q(a, b), q(-a, b)]; part.loft([r.map((p: XY) => v(p, h0)), r.map((p: XY) => v(p, h1))]); part.cap(r.map((p: XY) => v(p, h1)), true); part.cap(r.map((p: XY) => v(p, h0)), false) }
    ch(0.75, 0.42, 16.5, 19.7, brick); ch(0.88, 0.55, 19.7, 19.9, stone)
  }

  /** The market front is softly lit at night, up to its finial. */
  const flood = (p: V3, n: V3) => (p[1] < -8.3 && p[2] > 1.9 && n[1] < 0.4 && n[2] > -0.5 ? 0.35 : 0)
  const S = (part: Part, material: MaterialSpec) => ({ part, material })
  return [
    S(stone, { ...finish('sandstone', 0xb7b2a5), floodlight: flood }),
    S(brick, finish('brick-red', 0xa97e66)),
    S(tile, finish('roof-tile', 0xb6654f)),
    S(win, PALETTE.window),
    S(white, finish('white-paint', 0xf1efe8)),
    S(gilt, finish('gilt', 0xb0935a)),
  ]
}

if (import.meta.main) {
  for (const detail of [false, true]) {
    const parts = build(detail)
    const n = parts.reduce((s: number, p: { part: Part }) => s + p.part.triangles, 0)
    const glb = writeGlb('bremen-haus-der-stadtsparkasse', parts)
    const f = new URL(`../models/bremen-haus-der-stadtsparkasse${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
    await Bun.write(f, glb)
    console.log(f, n, 'tris', glb.length, 'bytes', parts.map((p: { part: Part; material: MaterialSpec }) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
