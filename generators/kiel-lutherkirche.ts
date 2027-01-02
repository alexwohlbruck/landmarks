/**
 * Lutherkirche, Schillerstrasse, Kiel: the tower of Wilhelm Voigt's church of
 * 1910-1912 and the nave of Peter Neve and Klaus von Spreckelsen, 1956-1958. Low and
 * detail GLB.
 *
 *   bun generators/kiel-lutherkirche.ts
 *
 * Sources: LoD2, DGM1 and DOP20 (GeoBasis-DE/LVermGeo SH, CC BY 4.0); OSM
 * way/90393644 and its parts (ODbL); de.wikipedia "Lutherkirche (Kiel)" for the dates and
 * the cross of 10.5 x 4 m; Wikimedia Commons:
 *   "Schillerstrasse 26-27 Kiel Lutherkirche.jpg", Siegbert Brey, CC BY-SA 4.0, 2015 (NE)
 *   "Lutherkirche Kiel (01) (19302067305)", 2015 (spire), and "Ueber den Daechern (07)
 *   (36467286645)", 2017, Ruediger Stehn, CC BY-SA 2.0
 *   "Kiel, Lutherkirche, Kirchturm.JPG", Bastian Holst, CC BY-SA 3.0, 2012 (east)
 *   "Lutherkirche Kiel2008.jpg" (SE) and "Lutherkirche Montage Kiel2008.jpg" (E),
 *   VollwertBIT, CC BY-SA 3.0
 *   "Schreventeich 2021.jpg", Michael Brandtner, CC BY-SA 4.0 (copper, the newest)
 *   "Lutherkirche in der Schillerstrasse 26-27 (Kiel 29.976 / 29.977 / 29.978 / 31.279 /
 *   54.630)", Friedrich Magnussen, CC BY-SA 3.0 DE (NE and gable)
 *
 * Measured from LoD2/OSM: plan; nave ridge 19.4, eaves 11.6 (north), 12.6 (south) and 8.1
 * (north-east bay); wing 11.1/14.7; annex 5.1/6.2. Measured in four photos solved
 * together: brick shaft to 29.7, white cornice 30.4, clocks 33.7, copper cornice 37,
 * onion, lantern, ball 60.0, cross 62.8 (+-0.7 m), every window, door and the cross.
 * LoD2 gives the tower as a 39.7 m block. No height was found in print. Heights
 * are above 24.04 m (LoD2's zero); B is taken off at the end.
 * Estimated: the link's west slope and the windows on the wing's west side (as on the
 * east), window spacing of the wing's northern half.
 * The tower's south face is blank (2008; the first church's roof stood against it).
 * Estimated too: the tower's west face, like the east one without its low window.
 * Not seen in any licensed photo and left plain: the nave's south and west walls, the
 * annex west of the tower.
 * Colours: copper light green (2015, 2017, 2021), nave tiles near black-brown (2015),
 * wing and annex tiles red-brown (2008, 2012; DOP20 shows their sunlit slope orange).
 *
 * Features: tall square brick tower, louvred openings, white dentilled cornice, copper
 * clock storey with four corner obelisks and pediments, onion, lantern with gallery,
 * second bulb and needle spire; nave with one long asymmetric roof, stepped at the
 * north-east bay; street gable set with staggered pairs of projecting
 * bricks (coarser in the low model), the great dark cross
 * and a steel window; six tall slots in white frames; two wreath reliefs over the side
 * door; glazed link between nave and tower; wing and annex that belong to the OSM way.
 * Left out: the virginia creeper on the tower (thick in 2012, bare in 2008), gutters,
 * notice boxes, the two low kerbs at the pavement.
 * The house north of y = 24 (OSM way/95804698) is another building and stays.
 *
 * Frame: x along the nave, bearing 25.55, anchor 10.12375 E 54.33046 N.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type P2, type Face, type Hole, face, faceAB, pt, wall, rect, circle, arch, plate, box, bar, slab, solid, ngon, ball, finishModel } from './kiel-nikolaikirche'

const B = 1.9
const X0 = -10.4, XB = 12.5, X1 = 17.9, YS = -19.5, YN = -5.4, YB = -2.1, YR = -12.9, RIDGE = 19.4
const TX = -5.8, TY = 3.6, TH = 3
const T = 0.32
const roofZ = (y: number) => RIDGE - (y > YR ? 1.043 * (y - YR) : 1.03 * (YR - y))

function build(detail: boolean) {
  const brick = new Part(), dark = new Part(), copper = new Part(), white = new Part(), win = new Part(), tile = new Part()
  const under = (y: number) => roofZ(y) - T / 2
  /** Glass in a white frame of width `w`, `rows` panes high and `cols` wide. */
  const framed = (a: number, b: number, z0: number, z1: number, w: number, rows: number, cols: number, d = 0.12): Hole => {
    const panes: Hole[] = [], c = detail ? cols : 1, r = detail ? rows : 1, dw = (b - a - w * (c + 1)) / c, dz = (z1 - z0 - w * (r + 1)) / r
    for (let i = 0; i < c; i++) for (let j = 0; j < r; j++) { const x = a + w + i * (dw + w), z = z0 + w + j * (dz + w); panes.push({ ring: rect(x, x + dw, z, z + dz), depth: detail ? 0.07 : 0, side: white, back: win }) }
    return { ring: rect(a, b, z0, z1), depth: d, side: brick, back: white, holes: panes }
  }

  /** The same with thin dark steel bars inside the white frame. */
  const steel = (a: number, b: number, z0: number, z1: number, rows: number, cols: number): Hole => {
    if (!detail) return framed(a, b, z0, z1, 0.12, 1, 1)
    const e = 0.1, w = 0.045, dw = (b - a - 2 * e - w * (cols + 1)) / cols, dz = (z1 - z0 - 2 * e - w * (rows + 1)) / rows, panes: Hole[] = []
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) { const x = a + e + w + i * (dw + w), z = z0 + e + w + j * (dz + w); panes.push({ ring: rect(x, x + dw, z, z + dz), depth: 0, back: win }) }
    return { ring: rect(a, b, z0, z1), depth: 0.12, side: brick, back: white, holes: [{ ring: rect(a + e, b - e, z0 + e, z1 - e), depth: 0.07, side: white, back: dark, holes: panes }] }
  }
  // ---- nave
  const N = face(0, YN, 0, 1), E = face(X1, 0, 1, 0)
  const slots = [11.2, 8.6, 5.92, 3.24, 0.5, -2.24].map((x) => framed(-x - 0.44, -x + 0.44, 6.02, 11.08, detail ? 0.08 : 0.1, 5, 1))
  wall(brick, N, rect(-XB - 0.1, -X0, B, under(YN)), [...slots, { ring: rect(-1.65, -0.45, 2.62, 4.93), depth: 0.35, side: brick, back: dark }])
  wall(brick, face(0, YS, 0, -1), rect(X0, X1, B, under(YS)))
  wall(brick, face(X0, 0, -1, 0), [[-YN, B], [-YS, B], [-YS, under(YS)], [-YR, RIDGE - T / 2], [-YN, under(YN)]])
  wall(brick, E, [[YS, B], [YB, B], [YB, under(YB)], [YR, RIDGE - T / 2], [YS, under(YS)]], [steel(-5.95, -3.68, 4.35, 7.42, 7, 6)])
  wall(brick, face(0, YB, 0, 1), rect(-X1, -XB, B, under(YB)))
  wall(brick, face(XB, 0, -1, 0), [[-YB, B], [-YN + 0.1, B], [-YN + 0.1, under(YN - 0.1)], [-YB, under(YB)]])
  { const w0 = X0 - 0.12, w1 = X1 + 0.14, a = YN + 0.28, b = YB + 0.28, s = YS - 0.28, wb = XB - 0.14
    slab(dark, [[wb, a, roofZ(a)], [w0, a, roofZ(a)], [w0, YR, RIDGE], [wb, YR, RIDGE]], T, [0, 1])
    slab(dark, [[w1, b, roofZ(b)], [wb, b, roofZ(b)], [wb, a, roofZ(a)], [wb, YR, RIDGE], [w1, YR, RIDGE]], T, [0, 1, 4])
    slab(dark, [[w0, s, roofZ(s)], [w1, s, roofZ(s)], [w1, YR, RIDGE], [w0, YR, RIDGE]], T, [0, 1, 3]) }
  // the cross on the street gable
  box(dark, E, -13.05, -12.75, 5.15, 15.5, 0.34); box(dark, E, -14.9, -10.9, 11.55, 11.85, 0.42)
  // wreaths over the side door
  for (const x of [2.33, -0.35]) for (let i = 0, n = detail ? 14 : 8; i < n; i++) { const O = circle(-x, 5.42, 0.36, n), I = circle(-x, 5.42, 0.17, n), j = (i + 1) % n; plate(dark, N, [O[i], O[j], I[j], I[i]], 0.12) }
  // The gable's staggered pairs of projecting bricks, every 0.53 m in rows 0.275 m apart (2008 and
  // 1963 photos); each a wedge leaning back below, which, with the red-brown of the wing's tiles, gives its shadow. Low: one bigger wedge for four pairs.
  { const dx = detail ? 0.53 : 1.06, dz = detail ? 0.275 : 0.55, w = detail ? 0.125 : 0.24, h = detail ? 0.075 : 0.16, d = 0.095, m = detail ? 0.35 : 0.45
    const near = (s: number, z: number) => (s > -5.95 - m && s < -3.68 + m && z > 4.35 - m && z < 7.42 + m * 0.6) || (Math.abs(s + 12.9) < 0.15 + w + 0.04 && z > 4.9 && z < 15.6) || (s > -14.9 - w && s < -10.9 + w && z > 11.3 && z < 11.9)
    for (let r = 0; r * dz < 17; r++) for (let q = 0; q < 40; q++) {
      const s = YS + 0.5 + (q + (r % 2) / 2) * dx, z = 2.95 + r * dz
      if (s > YB - 0.6 || Math.min(under(s - w), under(s + w)) < z + 0.55 || near(s, z + 0.1)) continue
      for (const o of detail ? [0, 0.155] : [0]) {
        const a = z + o, A = pt(E, s - w, a, 0), C = pt(E, s + w, a, 0), D = pt(E, s + w, a + h, d), F = pt(E, s - w, a + h, d), G = pt(E, s + w, a + h, 0), H = pt(E, s - w, a + h, 0)
        tile.quad(A, C, D, F); brick.quad(F, D, G, H); brick.tri(A, F, H); brick.tri(C, G, D)
      } } }

  // ---- link between nave and tower
  { const xe = -2.55, zr = 10.1, ze = 5.55, x = -5.92, xw = 2 * x - xe, k = (zr - ze) / (xe - x), y0 = YN - 0.15, y1 = TY - TH + 0.15
    slab(dark, [[xe, y0, ze], [xe, y1, ze], [x, y1, zr], [x, y0, zr]], 0.28, [0]); slab(dark, [[xw, y1, ze], [xw, y0, ze], [x, y0, zr], [x, y1, zr]], 0.28, [0])
    const f = face(-2.88, 0, 1, 0), z = 2.95, top = 5.18
    void k
    wall(brick, f, rect(y0, y1, B, 5.5), [framed(-4.1, -2.5, z, top, 0.09, 1, 1), { ring: rect(-2.4, -0.42, z, top), depth: 0.12, side: brick, back: dark, holes: detail ? [framed(-1.35, -0.55, z + 0.15, 5.0, 0.06, 1, 1, 0.03)] : [] }, framed(-0.32, 0.42, z, top, 0.09, 1, 1)])
    wall(brick, face(2 * x + 2.88, 0, -1, 0), rect(-y1, -y0, B, 5.5))
    solid(dark, [2, 2.9].map((q) => [[-3, -4.2, q], [-1.9, -4.2, q], [-1.9, 0.5, q], [-3, 0.5, q]] as V3[]))
  }

  // ---- tower
  const sq = (h: number, z: number): V3[] => [[TX - h, TY - h, z], [TX + h, TY - h, z], [TX + h, TY + h, z], [TX - h, TY + h, z]]
  const four = (h: number) => [face(TX + h, TY, 1, 0), face(TX, TY - h, 0, -1), face(TX, TY + h, 0, 1), face(TX - h, TY, -1, 0)]
  for (const [i, f] of four(TH).entries()) {
    const slit = (z: number): Hole => ({ ring: rect(-0.16, 0.16, z, z + 1.4), depth: 0.25, side: brick, back: dark })
    wall(brick, f, rect(-TH, TH, B, 29.8), i === 1 ? [] : [{ ring: rect(-0.83, 0.83, 25.6, 29.2), depth: 0.4, side: brick, back: dark }, slit(20.95), ...(i === 2 ? [slit(15.6)] : []), ...(i === 0 ? [steel(-0.42, 0.42, 6.5, 7.48, 3, 3)] : [])])
    if (detail) { if (i !== 1) for (let j = 0; j < 10; j++) { const z = 25.75 + j * 0.34, L = [-0.8, 0.8].map((s) => [pt(f, s, z + 0.2, -0.38), pt(f, s, z, -0.08), pt(f, s, z + 0.06, -0.08), pt(f, s, z + 0.26, -0.38)]); for (let q = 0; q < 3; q++) dark.quad(L[0][q], L[1][q], L[1][q + 1], L[0][q + 1]) }
      for (let j = 0; j < 13; j++) { const s = (j - 6) * 0.51; box(white, f, s - 0.11, s + 0.11, 29.86, 30.03, 0.36, 0) } }
  }
  white.loft([sq(TH - 0.02, 29.6), sq(TH + 0.12, 29.7), sq(TH + 0.12, 29.92), sq(TH + 0.2, 30.02), sq(TH + 0.44, 30.04), sq(TH + 0.56, 30.2), sq(TH + 0.56, 30.42)])
  const H = 2.5
  copper.loft([sq(TH + 0.56, 30.42), sq(H + 0.02, 30.75), sq(H, 30.8)])
  for (const f of four(H)) {
    const cz = 33.65, r = 0.92, n = detail ? 28 : 14
    wall(copper, f, rect(-H, H, 30.6, 36.4), [{ ring: rect(-0.34, 0.34, 30.85, 31.95), depth: 0.3, side: copper, back: dark }])
    box(copper, f, -H - 0.1, H + 0.1, 35.02, 35.2, 0.1); plate(copper, f, [[-1.5, 35.18], [1.5, 35.18], [0, 35.95]], 0.12)
    for (const g of [-1, 1]) { if (detail) box(copper, f, g * 1.35 - 0.12, g * 1.35 + 0.12, 32.2, 35.05, 0.07)
    }
    plate(white, f, circle(0, cz, r, n), 0.14)
    if (detail) for (let j = 0; j < 12; j++) { const a = (j * Math.PI) / 6, d: P2 = [Math.sin(a), Math.cos(a)]; bar(dark, f, [d[0] * 0.62, cz + d[1] * 0.62], [d[0] * 0.84, cz + d[1] * 0.84], j % 3 ? 0.07 : 0.12, 0.21, 0.1) }
    bar(dark, f, [-0.02, cz - 0.18], [0.03, cz + 0.72], 0.09, 0.22, 0.1); bar(dark, f, [-0.12, cz - 0.08], [0.45, cz + 0.28], 0.13, 0.24, 0.1)
  }
  for (const [sx, sy] of [[1, 1], [-1, 1], [-1, -1], [1, -1]]) { // obelisks on the cornice
    const x = TX + sx * 2.72, y = TY + sy * 2.02, r = (h: number, z: number): V3[] => [[x - h, y - h, z], [x + h, y - h, z], [x + h, y + h, z], [x - h, y + h, z]]
    solid(copper, detail ? [r(0.42, 30.45), r(0.42, 31.55), r(0.46, 31.6), r(0.46, 31.7), r(0.36, 31.74), r(0.07, 33.7)] : [r(0.42, 30.45), r(0.42, 31.65), r(0.34, 31.72), r(0.07, 33.7)])
  }
  copper.loft([sq(H, 36.2), sq(H + 0.1, 36.35), sq(H + 0.36, 36.62), sq(H + 0.4, 37.0), sq(2.1, 37.42)]); copper.cap(sq(2.1, 37.42), true)
  { // onion: a square with broad chamfers
    const o8 = (h: number, z: number): V3[] => { const q = h * 0.6; return ([[h, -q], [h, q], [q, h], [-q, h], [-h, q], [-h, -q], [-q, -h], [q, -h]] as P2[]).map(([x, y]) => [TX + x, TY + y, z]) }
    const on: P2[] = detail ? [[2.02, 37.35], [2.12, 37.7], [2.42, 38.05], [2.64, 38.5], [2.72, 39.05], [2.66, 39.55], [2.42, 40.05], [2.0, 40.55], [1.55, 40.95], [1.3, 41.35], [1.24, 41.75]] : [[2.02, 37.35], [2.5, 38.15], [2.72, 39.05], [2.45, 40.0], [1.55, 40.95], [1.24, 41.75]]
    copper.loft(on.map(([h, z]) => o8(h, z)))
    const o = (h: number, z: number) => ngon(TX, TY, z, h / Math.cos(Math.PI / 8), 8, Math.PI / 8)
    solid(dark, [o(1.3, 41.62), o(1.82, 41.95), o(1.82, 42.25)])
    const R = o(1.24, 0)
    for (let i = 0; i < 8; i++) { const a = R[i], b = R[(i + 1) % 8], f = faceAB([a[0], a[1]], [b[0], b[1]]), l = 1.24 * Math.tan(Math.PI / 8)
      wall(copper, f, rect(-l, l, 42.2, 44.65), [i % 2 ? { ring: arch(0, 0.27, 42.4, 43.75, 0.27, detail ? 5 : 2), depth: 0.2, side: copper, back: dark } : { ring: rect(-0.19, 0.19, 42.9, 43.75), depth: 0.2, side: copper, back: dark }]) }
    if (detail) { // gallery railing
      const Q = o(1.74, 0)
      for (let i = 0; i < 8; i++) { const a = Q[i], b = Q[(i + 1) % 8]
        for (const [z, w] of [[43.2, 0.035], [42.36, 0.025]]) { const u: V3 = [a[0], a[1], z], v: V3 = [b[0], b[1], z]; rod(dark, u, v, w) }
        for (let j = 0; j < 5; j++) { const q = j / 5, x = a[0] + (b[0] - a[0]) * q, y = a[1] + (b[1] - a[1]) * q; dark.loft([ngon(x, y, 42.2, j ? 0.025 : 0.04, 3), ngon(x, y, 43.2, j ? 0.025 : 0.04, 3)]) } } }
    solid(copper, [o(1.26, 44.5), o(1.45, 44.62), o(1.66, 44.9), o(1.66, 45.05), o(1.28, 45.35)])
    const bu: P2[] = detail ? [[1.2, 45.3], [1.4, 45.5], [1.62, 45.85], [1.67, 46.25], [1.55, 46.7], [1.2, 47.15], [0.9, 47.6], [0.82, 47.95]] : [[1.2, 45.3], [1.6, 45.8], [1.62, 46.4], [0.95, 47.45], [0.82, 47.95]]
    copper.loft(bu.map(([h, z]) => o(h, z)))
    solid(copper, [o(0.82, 47.9), o(0.92, 48.05), o(0.9, 48.2), o(0.76, 48.5), ...(detail ? [o(0.4, 55)] : []), o(0.12, 59.7)], true, false)
    ball(tile, TX, TY, 59.98, 0.32, detail ? 12 : 6)
    solid(dark, [ngon(TX, TY, 60.2, 0.06, 4), ngon(TX, TY, 62.8, 0.035, 4)])
    const f = face(TX, TY, 1, 0); box(dark, f, -0.55, 0.55, 61.35, 61.45, 0.05, -0.05)
    if (detail) for (const s of [-0.55, 0.55]) box(dark, f, s - 0.05, s + 0.05, 61.25, 61.55, 0.06, -0.06)
  }

  // ---- wing north of the tower and the annex to the west
  { const xe = -2.75, xw = -8.85, x = -5.8, y0 = TY + TH - 0.1, y1 = 24.1, zr = 14.7, k = 1.18, z = (d: number) => zr - k * Math.abs(d - x)
    const ys = Array.from({ length: 9 }, (_, i) => 7.75 + i * 1.83)
    const row = (s: (y: number) => number, front: boolean) => ys.flatMap((y, i) => [framed(s(y) - 0.45, s(y) + 0.45, 8.65, 10.2, 0.07, 3, 2), front && i === 0 ? { ring: rect(s(y) - 0.5, s(y) + 0.5, 2.7, 5.2), depth: 0.2, side: brick, back: white, holes: detail ? [{ ring: rect(s(y) - 0.38, s(y) + 0.38, 4.4, 5.0), depth: 0.05, side: white, back: win }] : [] } : framed(s(y) - 0.45, s(y) + 0.45, 4.2, 6.0, 0.07, 3, 2)])
    const e = face(xe, 0, 1, 0), w = face(xw, 0, -1, 0)
    wall(brick, e, rect(y0, y1, B, 10.95), row((y) => y, true)); wall(brick, w, rect(-y1, -y0, B, 10.95), row((y) => -y, false))
    for (const [f, a, b] of [[e, y0, y1 + 0.07], [w, -y1 - 0.07, -y0]] as [Face, number, number][]) box(white, f, a, b, 10.5, 10.72, 0.16)
    wall(brick, face(0, y1, 0, 1), [[-xe, B], [-xw, B], [-xw, z(xw) - 0.15], [-x, zr - 0.15], [-xe, z(xe) - 0.15]])
    const o = 0.32
    slab(tile, [[xe + o, y0, z(xe + o)], [xe + o, y1 + 0.1, z(xe + o)], [x, y1 + 0.1, zr], [x, y0, zr]], 0.28, [0, 1]); slab(tile, [[xw - o, y1 + 0.1, z(xw - o)], [xw - o, y0, z(xw - o)], [x, y0, zr], [x, y1 + 0.1, zr]], 0.28, [0, 3])
    solid(brick, [[-6.9, 13.2], [-6.9, 15.3]].map(([q, h]) => [[q, 11.5, h], [q + 0.75, 11.5, h], [q + 0.75, 12.4, h], [q, 12.4, h]] as V3[]))
    const ax = -18.8, ay0 = 0.75, ay1 = 5.95, ym = 3.35, az = (y: number) => 6.2 - 0.42 * Math.abs(y - ym)
    wall(brick, face(0, ay0, 0, -1), rect(ax, -8.7, B, az(ay0) - 0.1)); wall(brick, face(0, ay1, 0, 1), rect(8.7, -ax, B, az(ay1) - 0.1))
    wall(brick, face(ax, 0, -1, 0), [[-ay1, B], [-ay0, B], [-ay0, az(ay0) - 0.1], [-ym, 6.1], [-ay1, az(ay1) - 0.1]])
    const s = ay0 - 0.25, n = ay1 + 0.25, a = ax - 0.15, b = -8.7
    slab(tile, [[a, s, az(s)], [b, s, az(s)], [b, ym, 6.2], [a, ym, 6.2]], 0.22, [0, 3]); slab(tile, [[b, n, az(n)], [a, n, az(n)], [a, ym, 6.2], [b, ym, 6.2]], 0.22, [0, 1])
  }

  for (const p of [brick, dark, copper, white, win, tile]) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] -= B
  finishModel('kiel-lutherkirche', detail, [
    { part: brick, material: finish('luther-brick', 0xb2644a) },
    { part: dark, material: finish('luther-dark', 0x544c49) },
    { part: copper, material: finish('luther-copper', 0x7cb5a0) },
    { part: white, material: finish('luther-white', 0xe9e6de) },
    { part: win, material: PALETTE.window },
    { part: tile, material: finish('luther-brown-tile', 0x9c5f47) },
  ], detail ? 40000 : 5000, detail ? 1_490_000 : 245_000)
}

/** A thin square rod between two points of one height. */
function rod(p: Part, a: V3, b: V3, w: number) {
  const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), n = [(-dy / l) * w, (dx / l) * w]
  const c = (q: V3): V3[] => [[q[0] + n[0], q[1] + n[1], q[2] - w], [q[0] - n[0], q[1] - n[1], q[2] - w], [q[0] - n[0], q[1] - n[1], q[2] + w], [q[0] + n[0], q[1] + n[1], q[2] + w]]
  const A = c(a), D = c(b)
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; p.quad(A[i], D[i], D[j], A[j]) }
}

if (import.meta.main) { build(false); build(true) }
