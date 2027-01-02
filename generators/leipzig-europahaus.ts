/**
 * Europahaus, Augustusplatz 7, Leipzig (1928-1929, Otto Paul Burghardt; top and ground-floor arcade changed 1965), OSM relation/6294045, Wikidata Q1375330.
 *
 * FRAME: bearing 22.4, the line of the ring front in OSM. The front faces -x (west-north-west, to the ring); y north along it; z up.
 * y = 0 is the lowest ground the map draws under the footprint (yard side, about 115.9 m a.s.l.). The pavement at the ring is 1.2 m higher: L.
 *
 * MEASURED: plan from OSM (22.5 x 33.6 m, tower 15.1 x 17.85 m); GeoSN DOM1 / DGM1 over the pavement (117.1 m a.s.l.): tower parapet 47.4 m (LoD2: 47.3 over its
 * ground), roof house 49.3 m, wings 27.7 m, rear lift shafts 42 and 43.5 m, the open notch in the rear. The published 56 m fits no edge in the surface model,
 * the roof signs included (about 52 m), so the measured heights stand. LoD2 and DOM1 turn the block 2.4 degrees further than OSM; the model keeps OSM's line, which the
 * neighbours drawn by the map share.
 * WHAT BELONGS TO IT: tower and both seven-storey wings. Separate neighbours: Radisson Blu (glass, north) and the 1950s Rossplatz range (south-east).
 * FROM PHOTOS: 12 rows of windows over the arcade (6 in the wings), bays 2 + 5 + 2 on the ring, 6 on the south, 4 on the tower's sides; piers, sills, string
 * courses, arcade, letters, roof signs (as in November 2025: the yellow L with "Leipziger", twice "Leipziger Stadtwerke").
 *
 * PHOTOS (Wikimedia Commons)
 *  R Leipzig (Rathausturm, Neues Rathaus) 66 ies.jpg, Frank Vincentz, CC BY-SA 3.0 (from the south-west above; bays and roof)
 *  H Leipzig, het Europahaus IMG 7011 2025-05-11 15.22.jpg, Michielverbeek, CC BY 4.0 (south-west corner, arcade, colours by day)
 *  A Leipzig - Augustusplatz - Europahaus 02, 03, 04 and 05 ies.jpg, Frank Vincentz, CC BY-SA 3.0 (arcade straight on, letters, tower, north side with the escape stairs)
 *  Y Europahaus (Leipzig).jpg, Aagnverglaser, CC BY-SA 4.0 (north-west, 2023); G Europahaus Leipzig 2013.JPG, Dr. Bernd Gross, CC BY-SA 3.0 (north-west)
 *  S Europahaus - Leipzig (DED5) - 2025-11-25 - 1.jpg, Chabe01, CC BY-SA 4.0 (roof signs today)
 *
 * NOT SEEN IN ANY PHOTO: the rear (east). Its walls are plain render; windows, the lower end of the escape stairs and the shafts' fronts are estimated from
 * the orthophoto and the surface model. No open night photo was found, so only the windows glow. The orange letters and the yellow L share one colour (six materials).
 * LEFT OUT: small shop signs, blinds, rooflights and plants on the south wing, antennas other than the two on the roof house.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { strokes, type Pt } from './lettering'
import { walls, plate, fill, reveal, rect, pane, quad, moulding, type Contour, type Facet, type XY } from './leipzig-thomaskirche'
import { bx, cube, lights, limb, write } from './leipzig-kroch-hochhaus'

const L = 1.2, H = (z: number) => z + L
const XF = -11.2, XW = -10.95, XT = 3.9, XE = 11.3, YN = 15.15, YS = -18.46, TN = 7.05, TS = -10.8 // ring front, wings' front, tower's back, rear; north, south; tower
const TOP = 47.4, WING = 27.7, BASE = 4.95
const ROWS = [...Array(6)].map((_, k) => 6.2 + 3.72 * k), UP = [...Array(6)].map((_, k) => 28.1 + 3.34 * k)
const BAY = [2.08, 5.5, 8.925, 12.35, 15.77]

const A = (cx: number, cy: number, rx: number, ry: number, a0: number, a1: number, n = 6): Pt[] => Array.from({ length: n + 1 }, (_, i) => { const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)] })
/** Centre lines of the letters on the building: [advance, paths], cap height 1. */
const GLYPH: Record<string, [number, Pt[][]]> = {
  E: [0.6, [[[0.06, 0], [0.06, 1]], [[0.06, 0.93], [0.55, 0.93]], [[0.06, 0.5], [0.5, 0.5]], [[0.06, 0.07], [0.55, 0.07]]]],
  U: [0.72, [[[0.06, 1], [0.06, 0.32], ...A(0.35, 0.32, 0.29, 0.25, 180, 360, 5), [0.64, 1]]]],
  R: [0.68, [[[0.06, 0], [0.06, 1]], [[0.06, 0.93], [0.36, 0.93], ...A(0.38, 0.7, 0.22, 0.23, 90, -90, 4), [0.06, 0.47]], [[0.36, 0.47], [0.64, 0]]]],
  O: [0.84, [A(0.42, 0.5, 0.36, 0.44, 0, 360, 10)]], P: [0.64, [[[0.06, 0], [0.06, 1]], [[0.06, 0.93], [0.34, 0.93], ...A(0.36, 0.69, 0.22, 0.24, 90, -90, 4), [0.06, 0.45]]]],
  A: [0.78, [[[0.02, 0], [0.39, 1], [0.76, 0]], [[0.17, 0.32], [0.61, 0.32]]]], H: [0.74, [[[0.06, 0], [0.06, 1]], [[0.68, 0], [0.68, 1]], [[0.06, 0.52], [0.68, 0.52]]]],
  S: [0.62, [[...A(0.31, 0.71, 0.24, 0.22, 30, 270, 5), ...A(0.31, 0.27, 0.25, 0.22, 90, -150, 5)]]], L: [0.56, [[[0.07, 1], [0.07, 0.07], [0.52, 0.07]]]],
  e: [0.6, [[[0.05, 0.36], [0.53, 0.36], ...A(0.29, 0.36, 0.24, 0.3, 0, 315, 7).slice(1)]]], i: [0.2, [[[0.08, 0], [0.08, 0.68]], [[0.08, 0.82], [0.08, 0.95]]]],
  p: [0.62, [[[0.07, 0.68], [0.07, -0.28]], A(0.3, 0.35, 0.23, 0.29, 150, -150, 6)]], z: [0.5, [[[0.04, 0.62], [0.42, 0.62], [0.08, 0.06], [0.46, 0.06]]]],
  g: [0.62, [[[0.53, 0.68], [0.53, -0.08], ...A(0.3, -0.08, 0.23, 0.18, 0, -150, 4).slice(1)], A(0.3, 0.35, 0.23, 0.29, 30, 330, 6)]], r: [0.38, [[[0.07, 0], [0.07, 0.68]], [[0.07, 0.45], [0.18, 0.62], [0.36, 0.63]]]],
  t: [0.4, [[[0.15, 0.9], [0.15, 0.12], [0.36, 0.06]], [[0.02, 0.63], [0.36, 0.63]]]], a: [0.58, [[[0.08, 0.58], [0.28, 0.64], [0.48, 0.52], [0.48, 0]], A(0.27, 0.2, 0.2, 0.16, 60, 330, 5)]],
  d: [0.62, [[[0.53, 1], [0.53, 0]], A(0.3, 0.33, 0.23, 0.29, 30, 330, 6)]], w: [0.84, [[[0.03, 0.67], [0.2, 0]], [[0.22, 0], [0.4, 0.62]], [[0.42, 0.62], [0.58, 0]], [[0.6, 0], [0.79, 0.67]]]],
  k: [0.54, [[[0.07, 0], [0.07, 1]], [[0.46, 0.67], [0.12, 0.33], [0.5, 0]]]], ' ': [0.35, []],
}
/** A word of free-standing letters along a facet from s0, fitted to `len`: closed on all sides. */
function word(p: Part, f: Facet, s: string, s0: number, len: number, z: number, h: number, w: number, d0: number, d1: number, low = false) {
  const adv = [...s].reduce((a, c) => a + GLYPH[c][0] * h, 0), gap = (len - adv) / (s.length - 1), all: Pt[][] = []; let u = s0
  for (const c of s) { all.push(...GLYPH[c][1].map((q) => q.map(([x, y]): Pt => [u + x * h, z + y * h]))); u += GLYPH[c][0] * h + gap }
  if (low && d0 < 0) strokes(p, all, { width: w, depth: 0, flat: true, place: (a, b, o) => f.at(a, b, d1 - 0.005 - o) }) // the low model's letters are thin: face and back
  strokes(p, all, { width: w, depth: d1 - d0, back: true, flat: low, place: (a, b, o) => f.at(a, b, d0 + o) })
}

export function build(hi: boolean) {
  const st = new Part(), fr = new Part(), gl = new Part(), dk = new Part(), inner = new Part(), back = new Part(), ro = new Part(), or = new Part(), name = new Part(), flat = !hi, m = { wall: st, frame: fr, glass: gl }, IN = -0.28
  const [TW, TSo, , TNo] = walls([[XF, TN], [XF, TS], [XT, TS], [XT, TN]], true)
  /**
   * One front: fields set back 0.2 between piers, a window in every field and row, ledge and parapet on top. `cs` window centres; `a`, `b` the front's ends;
   * piers stand half way between the windows, broad ones at the ends.
   */
  const front = (f: Facet, cs: number[], rows: number[], z0: number, z1: number, o: { a?: number; b?: number; ends?: [number, number] } = {}) => {
    const a = o.a ?? 0, b = o.b ?? f.w, holes: Contour[] = [], e = o.ends ?? [0.85, 0.85]
    for (const r of rows) for (const c of cs) {
      if (H(r + 0.98) < z0) continue
      holes.push(flat ? pane(gl, f, rect(c - 0.74, c + 0.74, H(r - 0.9), H(r + 0.9)), IN) : lights(m, f, c, 1.65, H(r - 0.98), H(r + 0.98), 2, { tr: 0.66, bar: 0.12, in: 0.13, d: IN }))
      if (hi) bx(ro, f, c - 1.06, c + 1.06, H(r - 1.12), H(r - 0.98), IN, 0.03)
    }
    plate(st, f, [[a, z0], [b, z0], [b, z1 - 0.95], [a, z1 - 0.95]], holes.filter((h) => h.length), IN)
    const zt = z1 - 1.12
    bx(st, f, a, a + e[0], z0, z1 - 0.95, IN, 0); bx(st, f, b - e[1], b, z0, z1 - 0.95, IN, 0)
    bx(st, f, a + e[0], b - e[1], zt - 0.22, z1 - 0.95, IN, 0)
    for (let i = 0; i + 1 < cs.length; i++) { const c = (cs[i] + cs[i + 1]) / 2; bx(st, f, c - 0.5, c + 0.5, z0, zt, IN, 0); if (hi) bx(st, f, c - 0.18, c + 0.18, z0, zt, 0, 0.2) }
  }
  const top = (ring: XY[], z1: number, deck: number, skip: (i: number) => boolean) => { // ledge, parapet, its cap and back
    moulding(st, ring, true, [[-0.1, z1 - 0.95], [0.2, z1 - 0.9], [0.2, z1 - 0.8], [0.02, z1 - 0.74], [0.02, z1 - 0.1]] as XY[], false, (i) => !skip(i))
    moulding(dk, ring, true, [[0.02, z1 - 0.1], [0.08, z1 - 0.1], [0.08, z1], [-0.4, z1]] as XY[], false, (i) => !skip(i))
    moulding(st, ring, true, [[-0.4, z1], [-0.4, deck - 0.15]] as XY[], false, (i) => !skip(i))
  }

  // ---- tower
  const [TB] = walls([[XT - 0.07, TS + 0.05], [XT - 0.07, TN - 0.05]]) // render lies 7 cm behind the stone's edge
  const zb = H(BASE), zr = H(WING - 1.4)
  front(TW, BAY, [...ROWS, ...UP], zb, H(TOP))
  front(TSo, [2, 5.7, 9.4, 13.1], UP, zr, H(TOP)); front(TNo, [2, 5.7, 9.4, 13.1], UP, zr, H(TOP))
  const T4: XY[] = [[XF, TN], [XF, TS], [XT, TS], [XT, TN]]
  top(T4, H(TOP), H(46.3), () => false)
  ro.cap(T4.map(([x, y]) => [x, y, H(46.3)] as V3), true)
  for (const [y0, y1] of [[TS, TS + 0.5], [TN - 0.5, TN]]) cube(st, XF + 0.3, XW + 0.4, y0, y1, zb, zr + 0.5) // the tower's 25 cm step in front of the wings
  // rear of the tower: render, windows estimated
  const mr = { wall: fr, frame: fr, glass: gl }
  { const hs = UP.flatMap((z) => [1.6, 14].map((c) => (flat ? pane(gl, TB, rect(c - 0.65, c + 0.65, H(z - 0.8), H(z + 0.9))) : lights(mr, TB, c, 1.3, H(z - 0.8), H(z + 0.9), 2, { bar: 0.1, in: 0.15 })))); plate(fr, TB, rect(0, TB.w, zr, H(TOP - 0.95)), hs.filter((h) => h.length)) }

  // ---- wings
  const [SW] = walls([[XW, TS], [XW, YS]]), [NW] = walls([[XW, YN], [XW, TN]]), [So] = walls([[XW, YS], [XE, YS]]), [No] = walls([[XE, YN], [XW, YN]])
  front(SW, [2.1, 5.36], ROWS, zb, H(WING), { ends: [0.75, 0.95] }); front(NW, [YN - 12.45, YN - 9.15], ROWS, zb, H(WING), { ends: [1, 0.75] })
  front(So, [2.05, 5.7, 9.35, 13, 16.65, 20.3], ROWS, zb, H(WING))
  { const w = No.w; front(No, [w - 5.7, w - 2.2], ROWS, zb, H(WING), { a: w - 8, ends: [0.9, 0.9] }); plate(st, No, rect(0, w - 8, 0, H(WING - 0.95)), [], 0) }
  // rear: rendered, open notch between the two shafts (surface model, orthophoto)
  const N0 = -4.5, N1 = -0.5, XN = 7.5
  const XR = XE - 0.07, R = walls([[XR, YS + 0.05], [XR, N0], [XN, N0], [XN, N1], [XR, N1], [XR, YN - 0.05]])
  const er = R[4], rows = ROWS.filter((z) => z < 27)
  R.forEach((f, i) => { if (i !== 4) plate(fr, f, rect(0, f.w, 0, H(WING - 0.95))) })
  plate(fr, er, rect(0, er.w, 0, H(WING - 0.95)), rows.flatMap((z) => [2.4, 6.1, 9.8, 13.3].map((c) => (flat ? pane(gl, er, rect(c - 0.7, c + 0.7, H(z - 0.85), H(z + 0.9))) : lights(mr, er, c, 1.4, H(z - 0.85), H(z + 0.9), 2, { bar: 0.1, in: 0.15 })))).filter((h) => h.length))
  cube(st, XE - 0.6, XE, YS, YS + 0.3, 0, zb); cube(st, XE - 0.6, XE, YN - 0.3, YN, 0, H(WING - 0.95))
  // roofs of the wings, run on under the tower
  const RS: XY[] = [[XW, TS], [XW, YS], [XE, YS], [XE, N0], [XN, N0], [XN, N1], [XE, N1], [XE, YN], [XW, YN], [XW, TN], [XT, TN], [XT, TS]]
  top(RS, H(WING), H(26.4), (i) => i >= 9)
  for (const [a, b] of [[TS - 0.42, TS + 0.1], [TN - 0.1, TN + 0.42]]) { cube(st, XW + 0.02, XW + 0.4, a, b, H(26.2), H(WING - 0.1)); cube(dk, XW - 0.08, XW + 0.4, a, b, H(WING - 0.1), H(WING)) } // the parapet's ends against the tower
  for (const [x0, x1, y0, y1] of [[XW + 0.36, XE, YS, TS + 0.5], [XT - 0.4, XE, TS + 0.5, N0], [XT - 0.4, XN, N0, N1], [XT - 0.4, XE, N1, TN - 0.5], [XW + 0.36, XE, TN - 0.5, YN]]) ro.cap([[x0, y0], [x1, y0], [x1, y1], [x0, y1]].map(([x, y]) => [x, y, H(26.4)] as V3), true)
  cube(fr, XT - 0.1, 10.6, N1 + 0.1, 2.6, H(26), H(42.1)); cube(fr, XT - 0.1, 8.6, -7.3, N0 - 0.1, H(26), H(43.6)); cube(ro, XT, 10.75, N1 - 0.05, 2.75, H(42), H(42.2)); cube(ro, XT, 8.75, -7.45, N0 + 0.05, H(43.5), H(43.7))
  if (hi) for (const z of UP.slice(0, 4)) for (const f of walls([[10.6, N1 + 0.1], [10.6, 2.6]])) lights(mr, f, f.w / 2, 1.1, H(z - 0.6), H(z + 0.6), 1, { flat: true })
  cube(fr, 5.6, 9.6, 5.6, 9.2, H(26.1), H(28.6)); cube(ro, 6.2, 9.4, 10.2, 12.6, H(26.1), H(28.1)); if (hi) { cube(fr, 3.6, 5, 11, 12.6, H(26.1), H(27.8)); for (let i = 0; i < 4; i++) cube(dk, 5.55, 5.72, 6 + i * 0.8, 6.5 + i * 0.8, H(27), H(28.2)) }

  // ---- arcade: piers at the pavement, a passage 3.5 m deep, shop fronts behind it
  const [G] = walls([[XF, YN], [XF, YS]]), [GS] = walls([[XF, YS], [XE, YS]]), [GN] = walls([[XE, YN], [XF, YN]]), ZO = 3.4, XP = -7.7, ht = 1.3
  const open = [YN - 12.45, YN - 9.15, ...BAY.map((s) => YN - TN + s), YN - TS + 2.1, YN - TS + 5.36], hw = 1.22, edges = [0, ...open.flatMap((c) => [c - hw, c + hw]), G.w]
  for (let i = 0; i < edges.length; i += 2) bx(st, G, edges[i], edges[i + 1], 0, H(ZO), -ht, 0)
  bx(st, G, 0, G.w, H(ZO), zb - 0.05, -ht, 0)
  cube(back, XF + 0.02, XP, YS + 0.02, YN - 0.02, 0, L + 0.04) // its paved floor
  cube(back, XF + ht - 0.05, XP + 0.1, YS + 0.3, YN - 0.3, H(3.6), H(3.9)) // ceiling
  const [C] = walls([[XP, YN - 0.3], [XP, YS + 0.3]]); plate(inner, C, rect(0, C.w, 0, H(3.65)))
  for (const s of open) for (const [a, b] of hi ? [[-1.45, -0.06], [0.06, 1.45]] : [[-1.4, 1.4]]) { bx(gl, C, s - 0.3 + a, s - 0.3 + b, H(0.3), H(2.55), 0, 0.09); if (hi) bx(gl, C, s - 0.3 + a, s - 0.3 + b, H(2.67), H(3.4), 0, 0.09) }
  for (const [f, sign] of [[GS, 1], [GN, -1]] as [Facet, number][]) {
    const u = (x: number) => (sign > 0 ? x - XF : XE - x), box = (p: Part, x0: number, x1: number, z0: number, z1: number, d0: number, d1: number) => bx(p, f, Math.min(u(x0), u(x1)), Math.max(u(x0), u(x1)), z0, z1, d0, d1)
    box(st, -8.1, XP + 0.15, 0, H(ZO), -ht, 0); box(st, XF + ht, XP, H(ZO), zb - 0.05, -ht, 0)
    const xs = sign > 0 ? [-5.25, -1.6, 2.05, 5.7, 9.35] : [-5.25], hs = xs.map((x, i) => { // a deep doorway first, then shop windows over a low sill
      const h = rect(u(x) - (i ? 1.05 : 1.2), u(x) + (i ? 1.05 : 1.2), H(i ? 0.75 : 0.06), H(i ? 3.1 : ZO)), D = i ? -0.35 : -1.1, [p, q, r, s] = [h[0][0], h[1][0], h[0][1], h[2][1]]
      reveal(st, f, h, 0, h, D); fill(dk, f, h, D); for (const [a, b] of hi ? [[p + 0.1, u(x) - 0.05], [u(x) + 0.05, q - 0.1]] : [[p + 0.12, q - 0.12]]) { bx(gl, f, a, b, r + 0.12, s - 0.85, D, D + 0.08); bx(gl, f, a, b, s - 0.75, s - 0.12, D, D + 0.08) }
      return h })
    const e = sign > 0 ? [u(XP), f.w] : [0, u(XP)]; plate(st, f, rect(e[0], e[1], 0, zb - 0.05), hs)
  }
  // string course over the arcade
  moulding(st, [[XE, YN], [XF, YN], [XF, YS], [XE, YS]], false, (hi ? [[0, zb - 0.6], [0.1, zb - 0.55], [0.1, zb - 0.4], [0.24, zb - 0.3], [0.34, zb - 0.14], [0.34, zb], [-0.5, zb + 0.06]] : [[0, zb - 0.6], [0.34, zb - 0.2], [0.34, zb], [-0.5, zb + 0.06]]) as XY[])

  // ---- letters on the ring front, each on a short holder hidden behind a stroke; they skip the culling, or the closing step spans the gap behind them
  if (hi) {
    const NAME = 'EUROPAHAUS', h = 0.88, gap = (15.35 - [...NAME].reduce((a, c) => a + GLYPH[c][0] * h, 0)) / (NAME.length - 1); let u = 1.25
    for (const c of NAME) { const [x, y] = c === 'A' ? [0.39, 0.32] : c === 'S' ? [0.31, 0.49] : [0.06, 0.5]; bx(st, TW, u + x * h - 0.04, u + x * h + 0.04, H(22.35) + y * h - 0.04, H(22.35) + y * h + 0.04, IN, 0.2); u += GLYPH[c][0] * h + gap }
  }
  word(name, TW, 'EUROPAHAUS', 1.25, 15.35, H(22.35), 0.88, 0.17, 0.14, 0.36, flat)
  // ---- roof signs on posts behind the parapet
  const post = (f: Facet, s: number, z: number, d: number) => { limb(dk, [f.at(s, H(46.2), d), f.at(s, z, d)], [0.05, 0.05], 4); if (hi) limb(dk, [f.at(s, H(46.2), d - 1), f.at(s, z - 0.6, d)], [0.045, 0.045], 4) }
  const zs = H(TOP + 0.75)
  { const p = or, d = -0.62; bx(p, TW, 4.6, 5.25, zs - 0.25, zs + 2.9, d - 0.15, d + 0.15); bx(p, TW, 5.25, 6.5, zs - 0.25, zs + 0.38, d - 0.15, d + 0.15); word(hi ? dk : inner, TW, 'Leipziger', 7.1, 7.4, zs + 0.1, 1.72, 0.25, d - 0.12, d + 0.12, flat); bx(dk, TW, 4.7, 14.4, zs + 0.3, zs + 0.38, d - 0.26, d - 0.16); for (const s of hi ? [4.9, 7.4, 9.9, 12.3, 14.2] : [4.9, 9.9, 14.2]) post(TW, s, zs + 0.36, d - 0.21) }
  for (const f of [TSo, TNo]) { const d = -0.62; word(hi ? dk : inner, f, 'Leipziger Stadtwerke', 1.6, 11.9, zs, 1.2, 0.17, d - 0.1, d + 0.1, flat); bx(dk, f, 1.6, 13.4, zs + 0.22, zs + 0.29, d - 0.23, d - 0.13); for (const s of hi ? [2, 4.8, 7.6, 10.4, 13.1] : [2, 13.1]) post(f, s, zs + 0.27, d - 0.18) }
  // ---- roof house with its plant
  cube(fr, -3.6, XT - 1, -9, 3.6, H(46.2), H(49.3)); cube(ro, -3.75, XT - 0.86, -9.15, 3.75, H(49.2), H(49.4))
  if (hi) { cube(fr, -2, 0.6, -5, -2.6, H(49.15), H(50.3)); cube(ro, -0.8, 1.4, 0, 1.6, H(49.15), H(50.1)); for (const y of [-7.5, 1.9]) bx(dk, walls([[-3.6, 3.6], [-3.6, -9]])[0], 3.6 - y - 0.5, 3.6 - y + 0.5, H(47), H(48.6), 0, 0.08) }
  for (const [x, y, h] of [[2.2, 2.6, 52.6], [-2.6, -8, 52.2]]) limb(fr, [[x, y, H(49.3)], [x, y, H(h)]], [0.07, 0.04], 4)

  // ---- escape stairs behind the tower's north side: landings per storey and half storey, their pole
  {
    const x0 = XT, x1 = 6.15, rail = (a: V3, b: V3) => { if (!hi) return; const n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 1.1)), q = (t: number, h: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t + h]; for (const h of [0.5, 1]) limb(dk, [q(0, h), q(1, h)], [0.035, 0.035], 3); for (let i = 0; i <= n; i++) limb(dk, [q(i / n, 0), q(i / n, 1)], [0.035, 0.035], 3) }
    const flight = (y0: number, z0: number, y1: number, z1: number, a: number, b: number) => { const g = (x: number): V3[] => [[x, y0, z0 - 0.16], [x, y1, z1 - 0.16], [x, y1, z1], [x, y0, z0]], P = g(a), Q = g(b), f = y0 < y1; const F = (...v: V3[]) => (f ? quad(dk, v[0], v[1], v[2], v[3]) : quad(dk, v[3], v[2], v[1], v[0])); F(Q[0], Q[1], Q[2], Q[3]); F(P[3], P[2], P[1], P[0]); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; F(P[i], P[j], Q[j], Q[i]) } }
    UP.forEach((c, j) => {
      const z = H(c - 1.9) + (j ? 0 : 0.35)
      cube(dk, x0, x1, 5.9, 7, z - 0.14, z); rail([x1 - 0.04, 5.9, z], [x1 - 0.04, 6.96, z]); rail([x0 + 0.05, 6.96, z], [x1 - 0.04, 6.96, z])
      if (j === 5) return
      const h = z + (H(UP[j + 1] - 1.9) - z) / 2, z2 = H(UP[j + 1] - 1.9)
      cube(dk, x0, x1, 2.8, 3.9, h - 0.14, h); rail([x1 - 0.04, 2.84, h], [x1 - 0.04, 3.9, h]); rail([x0 + 0.05, 2.84, h], [x1 - 0.04, 2.84, h])
      if (hi) { flight(5.95, z, 3.85, h, 5.12, 6.12); rail([6.1, 5.95, z], [6.1, 3.85, h]); flight(3.85, h, 5.95, z2, x0 + 0.05, 5); rail([4.98, 3.85, h], [4.98, 5.95, z2]) }
    })
    cube(dk, x1, x1 + 0.12, 6.9, 7.02, H(26.3), H(44.6))
  }
  return [
    { part: st, after: back, material: finish('europahaus-shell-limestone', 0xc7bdac) },
    { part: fr, material: finish('europahaus-white-frames', 0xe9e3d6) },
    { part: gl, material: { ...PALETTE.window, color: 0x55616d } },
    { part: dk, after: inner, material: finish('europahaus-dark-metal', 0x3f4650) },
    { part: ro, material: finish('europahaus-weathered-grey', 0x837d74) },
    { part: or, after: name, material: finish('europahaus-orange-letters', 0xe2952e) },
  ]
}
if (import.meta.main) await write('leipzig-europahaus', 'Europahaus Leipzig', build)
