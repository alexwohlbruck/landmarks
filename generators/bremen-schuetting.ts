/**
 * Schütting, Bremen (53.0755827, 8.8064900; OSM relation 3335570, Q1245040).
 *
 * The merchants' guildhall of 1537-1538 on the market, now the Chamber of
 * Commerce. The front block stands between two gables that differ: a stepped
 * one to the north-west and one of scrolls and pilasters to the south-east.
 * It is gabled, not hipped. Three plain rendered wings run back round a court.
 * On the front: nine axes of three-light windows, gilded coats of arms below
 * and gilded gables above, a cornice with a balustrade, a great dormer with a
 * ship and Neptune, six small ogee dormers, a portal of four columns with the
 * two-headed eagle, and steps up both sides.
 *
 * Frame: metres, x along the front to the right seen from the market, y into
 * the building, z up. Written about 53.07557, 8.80646 and moved by (OX, OY)
 * to the centroid. Bearing 227.6. z = 0 is the lowest drawn ground, at the
 * rear; the market pavement is at 1.4. The kit of faces, cuts and bands is
 * imported from bremen-liebfrauenkirche.ts.
 *
 * Measured
 *   Plan: OSM outline and parts (c) OpenStreetMap contributors, ODbL. OSM's
 *     height of 3 is wrong and not used.
 *   Eaves (17.0), ridges (26.8 and 23.1), roof slopes, sheds, court roof:
 *     LoD2 building model; roof layout and colours: DOP20 orthophoto 2023;
 *     both Landesamt GeoInformation Bremen, CC BY 4.0.
 *     https://gdi2.geo.bremen.de/inspire/download/LoD/data/LOD2_CITYGML_HB.zip
 *     https://geodienste.bremen.de/wms_dop20_2023
 *   The market front, dormers and portal: scaled from the frontal photo
 *     "Bremen Schuetting.jpg", its heights set by the LoD2 eaves and ridge.
 *   South-east gable: scaled from the oblique photos below.
 * Estimated: relief depths; steps and piers of the north-west gable.
 * Invented: the windows of the north-west wall (three axes, after an engraving
 *   of 1734), of the north-west wing, the rear and the court. No open photo
 *   shows them.
 * Simplified: statues, lions and coats of arms are plain solids; the motto is
 *   two gilded lines; the glazing bars are one bar a light; doors, dormers and
 *   casements share the brown of the copper roof (six materials).
 * Low model: flat windows with bars, no reveals, seams, ridge finials,
 *   scrolls or gilded vanes; fewer and plainer balusters.
 * Left out: way 164333539, a small link at the rear, and way 188150250, the
 *   office house behind.
 *
 * Older photos (to about 2012) show a tiled roof and a green dormer roof; both
 * have been brown sheet metal since. Night photos show the front floodlit.
 *
 * Photos, https://commons.wikimedia.org/wiki/File:<title>
 *   AlexdeMad, CC BY-SA 4.0:
 *     House on Marktplatz.jpg
 *   Andrzej Otrębski, CC BY-SA 4.0:
 *     Bremen Schutting 1.jpg
 *     Bremen Schutting 2.jpg
 *     Bremen Schutting 3.jpg
 *   AwOiSoAk KaOsIoWa, CC BY-SA 3.0:
 *     Bremen - panoramio (19).jpg
 *   Gerd Eichmann, CC BY-SA 4.0:
 *     Bremen-1760-Schuetting-Giebel-2008-gje.jpg
 *     Bremen-1720-Schuetting-2008-gje.jpg
 *     Bremen-1730-Schuetting-2008-gje.jpg
 *     Bremen-1740-Schuetting-2008-gje.jpg
 *     Bremen-1750-Schuetting-2008-gje.jpg
 *   JoachimKohler-HB, CC BY-SA 4.0:
 *     "Schütting" am Markt 13, Sitz der Handelskammer Bremen (2023).jpg
 *   Jürgen Howaldt, CC BY-SA 2.0 de:
 *     Bremen 1734 Schütting.jpg
 *   Rami Tarawneh, CC BY-SA 2.5:
 *     Bremen aerial view 10.JPG
 *   Thomlange, CC BY-SA 4.0:
 *     Bremen Schuetting.jpg
 *   Ulamm, CC BY-SA 4.0:
 *     Bremen Markt Westseite 903.jpg
 *     Bremen Markt Südseite914.jpg
 *   Wilhelmine Wulff, CC BY-SA 3.0:
 *     Der Schütting.jpg
 * Looked at only (Free Art Licence): HB 2016-0607 photo02 Schuetting.jpg,
 *   A.Savin.
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type Cut, type Face, type XY, at, band, bar, box, disc, ext, facing, lathe, north, open, plane, plate, post, quadRing, relief, rect, rim, round, save, south, strip, up } from './bremen-liebfrauenkirche'

// ================================================================ plan and levels (metres; x along the market front to the right, y into the building)
const OX = -0.31, OY = -2.43
const YF = -20.8, XL = -15.0, XR = 11.75 // market front
const YR = -15.0, YB = -9.0 // ridge and back eave of the front block
const G = 1.38 // pavement on the market
const Z1 = 3.7, Z2 = 6.8, Z3 = 10.4, Z4 = 12.9 // string courses: sill, transom, floor, transom
const ZE = 17.0, ZT = 26.8, ZW = 23.1 // front eaves and ridge, wing ridges
const K = (ZT - ZE) / (YR - YF) // slope of the front roof
const CX = -1.4 // axis of the portal and the great dormer

type Mats = { stone: Part; dark: Part; roof: Part; win: Part; gold: Part; plaster: Part }

/** A wall face from a to b, left to right seen from outside; u runs from 0 at a. */
function wall(a: XY, b: XY): Face & { l: number } {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1])
  return { x: a[0], y: a[1], nx: (b[1] - a[1]) / l, ny: -(b[0] - a[0]) / l, l }
}
const off = (f: Face, d: number): Face => ({ ...f, x: f.x + f.nx * d, y: f.y + f.ny * d })
const mirror = (p: XY[], c: number, s: number): XY[] => (s > 0 ? p.map(([u, z]: XY): XY => [c + u, z]) : p.map(([u, z]: XY): XY => [c - u, z]).reverse())

function build(D: boolean): Mats {
  const M: Mats = { stone: new Part(), dark: new Part(), roof: new Part(), win: new Part(), gold: new Part(), plaster: new Part() }
  const { stone, dark, roof, win, gold, plaster } = M
  const P = 0.07

  // ---------------------------------------------------------------- pieces
  /** A string course or moulded ledge. */
  const string = (f: Face, u0: number, u1: number, z: number, out = 0.18, m = dark, h = 0.08) => ext(m, f, [[0, z - h * 1.4], [out, z - h * 0.4], [out, z + h * 0.6], [0, z + h * 1.2]], u0, u1, D ? [3] : [3])
  /** A tall mullioned window: n lights in two rows, the string course at zm running through as its transom. */
  function tall(f: Face, c: number, hw: number, z0: number, zm: number, zt: number, n = 3): Cut[] {
    const w = (2 * hw) / n
    if (!D) {
      plane(win, f, rect(c - hw, c + hw, z0, zt), P)
      for (let k = 1; k < n; k++) plane(stone, f, rect(c - hw + w * k - 0.07, c - hw + w * k + 0.07, z0, zt), 2 * P)
      return []
    }
    const inn: Cut[] = []
    for (let k = 0; k < n; k++) for (const [a, b] of [[z0 + 0.05, zm - 0.14], [zm + 0.14, zt - 0.05]]) {
      const l = c - hw + w * k + 0.07, r = c - hw + w * (k + 1) - 0.07
      inn.push({ p: rect(l, r, a, b), d: -0.26, m: roof })
      plane(win, f, rect(l + 0.05, r - 0.05, a + 0.05, b - 0.05), -0.19)
      strip(roof, f, [l + 0.05, a + (b - a) * 0.52], [r - 0.05, a + (b - a) * 0.52], 0.07, -0.12)
    }
    if (f.ny < -0.99) for (const u of [c - hw, c + hw]) { const q = at(f, u, 0, 0.07); post(gold, q[0], q[1], 0.05, 0.05, z0 + 0.12, z0 + 0.55, Math.atan2(f.ny, f.nx)) }
    return [{ p: rect(c - hw, c + hw, z0, zt), d: -0.1, in: inn }]
  }
  /** A small mullioned window in a gable or a plain casement in a wing. */
  function small(f: Face, c: number, hw: number, z0: number, zt: number, n = 2, wallM = stone, frame = wallM): Cut[] {
    if (!D) { plane(win, f, rect(c - hw, c + hw, z0, zt), P); if (n > 1 && wallM !== plaster) plane(frame, f, rect(c - 0.06, c + 0.06, z0, zt), 2 * P); return [] }
    for (let k = 1; k < n; k++) strip(frame, f, [c - hw + (2 * hw * k) / n, z0], [c - hw + (2 * hw * k) / n, zt], 0.12, -0.08)
    strip(roof, f, [c - hw, z0 + (zt - z0) * 0.6], [c + hw, z0 + (zt - z0) * 0.6], 0.07, -0.085)
    return [{ p: rect(c - hw, c + hw, z0, zt), d: -0.16, m: win }]
  }
  /** A ledge on the window head with a gilded triangular or ogee gable (upper floor). */
  function pediment(f: Face, c: number, hw: number, z: number, ogee: boolean) {
    const w = hw + 0.18, tri: XY[] = ogee ? [[-w, 0], [w, 0], [w, 0.14], [w * 0.72, 0.42], [w * 0.4, 0.46], [w * 0.17, 0.66], [0, 1.0], [-w * 0.17, 0.66], [-w * 0.4, 0.46], [-w * 0.72, 0.42], [-w, 0.14]] : [[-w, 0], [w, 0], [0, 0.78]]
    const o = tri.map(([u, v]: XY): XY => [c + u, z + 0.18 + v])
    box(stone, f, c - w - 0.1, c + w + 0.1, z, z + 0.2, 0, 0.24)
    if (!D) { if (!ogee) plate(stone, f, o, 0, 0.09); plane(gold, f, ogee ? [o[0], o[1], o[3], o[6], o[9]] : o.map(([u, v]: XY): XY => [c + (u - c) * 0.66, z + 0.26 + (v - z - 0.18) * 0.66]), ogee ? 0.1 : 0.16); return }
    const k = (s: number): XY[] => o.map(([u, v]: XY): XY => [c + (u - c) * s, z + 0.27 + (v - z - 0.18) * s])
    plate(stone, f, o, 0, 0.12); plane(gold, f, k(0.62), 0.19)
    if (ogee) band(stone, f, [...o.slice(1), o[0]], 0.08, 0, 0.24, true); else for (const [a, b] of [[o[0], o[2]], [o[2], o[1]]]) bar(stone, f, a, b, 0.14, 0, 0.24, true)
    for (const [u, v] of [[-w, 0.2], [w, 0.2], [0, ogee ? 1.12 : 0.92]]) { const q = at(f, c + u, 0, 0.14); lathe(gold, q[0], q[1], [[0.04, z + v - 0.02], [0.12, z + v + 0.16], [0, z + v + 0.33]], 5) }
    strip(gold, f, [c - w, z + 0.05], [c + w, z + 0.05], 0.08, 0.3)
  }
  /** A ledge with a scrolled coat of arms (lower floor). */
  function cartouche(f: Face, c: number, hw: number, z: number) {
    const w = hw + 0.18, o: XY[] = ([[-w, 0], [w, 0], [w * 0.95, 0.24], [w * 0.68, 0.34], [w * 0.55, 0.68], [w * 0.32, 0.8], [w * 0.2, 1.06], [0, 1.16], [-w * 0.2, 1.06], [-w * 0.32, 0.8], [-w * 0.55, 0.68], [-w * 0.68, 0.34], [-w * 0.95, 0.24]] as XY[]).map(([u, v]: XY): XY => [c + u, z + 0.16 + v])
    box(dark, f, c - w - 0.08, c + w + 0.08, z, z + 0.16, 0, 0.24)
    if (!D) { plane(gold, f, o, 0.09); plane(stone, f, disc(c, z + 0.72, 0.3, 6), 0.16); return }
    plate(gold, f, o, 0, 0.1)
    plate(stone, f, disc(c, z + 0.68, 0.34, 10), 0.1, 0.22); plane(dark, f, disc(c, z + 0.7, 0.2, 6), 0.29)
    for (const s of [-1, 1]) { plate(stone, f, disc(c + s * w * 0.74, z + 0.34, 0.15, 8), 0.1, 0.2); bar(stone, f, [c + s * w * 0.62, z + 0.42], [c + s * w * 0.36, z + 0.82], 0.1, 0.1, 0.2, true) }
  }
  /** A standing robed or armoured figure, h tall. */
  function figure(m: Part, x: number, y: number, z: number, h: number, a = -Math.PI / 2, arm = 1) {
    const r = h / 1.8
    if (!D) { lathe(m, x, y, [[0.27 * r, z], [0.25 * r, z + h * 0.68], [0, z + h * 1.05]], 4, Math.PI / 4); return }
    lathe(m, x, y, [[0.24 * r, z], [0.19 * r, z + h * 0.26], [0.27 * r, z + h * 0.7], [0.1 * r, z + h * 0.82], [0.14 * r, z + h * 0.91], [0, z + h]], arm ? 6 : 5)
    const t: XY = [-Math.sin(a), Math.cos(a)]
    if (arm) for (const s of [-1, 1]) { const q: V3 = [x + t[0] * s * 0.33 * r, y + t[1] * s * 0.33 * r, 0]; post(m, q[0] + Math.cos(a) * 0.06, q[1] + Math.sin(a) * 0.06, 0.08 * r, 0.08 * r, z + h * 0.42, z + h * 0.76, a) }
  }
  /** Something lying along the ledge beside the great dormer. */
  function reclining(c: number, s: number) {
    const f = south(YF - 0.12), z = 18.3
    const o: XY[] = [[0, 0], [2.15, 0], [2.2, 0.16], [1.5, 0.34], [1.15, 0.72], [0.85, 0.5], [0.66, 0.6], [0.62, 1.15], [0.3, 1.2], [0.02, 0.6]]
    const m = mirror(o, c, s).map(([u, v]: XY): XY => [u, v + z]); plate(dark, f, m, -0.55, 0); plane(dark, f, m, -0.55, [], true)
    const hd: V3 = at(f, c + s * 0.46, 0, -0.27)
    lathe(dark, hd[0], hd[1], [[0.09, z + 1.12], [0.17, z + 1.32], [0.15, z + 1.5], [0, z + 1.62]], D ? 6 : 4)
    if (D) { bar(dark, f, [c + s * 0.6, z + 1.0], [c + s * 1.0, z + 0.75], 0.14, -0.4, -0.2 + 0.32, true, true) }
  }
  /** Half an ogee dome outline, from its foot up: [half width, height], both 0..1. */
  const OG: XY[] = D ? [[1, 0], [1.03, 0.15], [1.02, 0.3], [0.95, 0.43], [0.82, 0.55], [0.62, 0.66], [0.4, 0.76], [0.22, 0.87], [0.11, 1]] : [[1, 0], [1.02, 0.28], [0.86, 0.52], [0.4, 0.76], [0.11, 1]]
  const ogee = (c: number, w: number, z: number, h: number): XY[] => [...OG.map(([u, v]: XY): XY => [c + u * w, z + v * h]), ...OG.map(([u, v]: XY): XY => [c - u * w, z + v * h]).reverse()]
  /** A wooden dormer under an ogee hood on the front roof. */
  function dormer(c: number, s: number, w: number, h: number, hh: number) {
    const y = YF + s, zb = ZE + K * s, ze = zb + h, f = south(y), cuts: Cut[] = [], zw = zb + h * 0.56
    if (D) {
      for (let k = 0; k < 3; k++) cuts.push({ p: rect(c - w * 0.78 + w * 0.52 * k + 0.03, c - w * 0.78 + w * 0.52 * (k + 1) - 0.03, zw, ze - 0.12), d: -0.09, m: win })
      for (const e of [-1, 1]) plate(roof, f, rect(c + e * w * 0.4 - w * 0.3, c + e * w * 0.4 + w * 0.3, zb + 0.12, zw - 0.12), 0, 0.05)
    } else plane(win, f, rect(c - w * 0.72, c + w * 0.72, zw - 0.04, ze - 0.1), P)
    relief(roof, f, rect(c - w, c + w, zb - 0.3, ze), 0, cuts)
    const back = -(h + hh) / K - 0.2
    for (const e of [-1, 1]) facing(roof, [[c + e * w, y, zb - 0.3], [c + e * w, y - back, zb - 0.3], [c + e * w, y - back, ze], [c + e * w, y, ze]], [c + e * 99, y, ze])
    const o = ogee(c, w * 1.25, ze, hh)
    plane(roof, f, o, 0.1); rim(roof, f, o, back, 0.1)
    if (D) { box(roof, f, c - w * 1.33, c + w * 1.33, ze - 0.05, ze + 0.07, -0.4, 0.17); plane(roof, f, rect(c - w * 1.25, c + w * 1.25, ze - 0.05, ze), 0.1); band(roof, f, o.slice(0, -1), 0.05, -0.1, 0.17, true) }
    lathe(D ? gold : roof, c, y - 0.02, [[0.06, ze + hh - 0.08], [0.09, ze + hh + 0.1], [0, ze + hh + 0.42]], 4)
  }

  // ================================================================ MARKET FRONT
  const AX: [number, number][] = [[-13.11, 0.88], [-10.09, 0.97], [-6.86, 1.0], [-4.08, 0.9], [-1.41, 0.9], [1.48, 0.9], [4.28, 0.89], [6.92, 0.88], [9.53, 0.9]]
  {
    const f = south(YF), cuts: Cut[] = []
    AX.forEach(([c, hw]: [number, number], i: number) => {
      cuts.push(...tall(f, c, hw, 10.56, Z4, 14.65)); pediment(f, c, hw, 14.95, i % 2 === 1)
      if (i < 3 || i > 5) { cuts.push(...tall(f, c, hw, 3.86, Z2, 8.6)); cartouche(f, c, hw, 8.98) }
    })
    // the cellar: a round-arched door at each end, pairs of small windows
    for (const [c, hw] of [[-13.1, 0.72], [9.5, 0.82]]) {
      if (D) { cuts.push({ p: round(c, hw + 0.2, G + 0.16, 3.12, 6), d: -0.18, in: [{ p: round(c, hw, G + 0.161, 2.94, 6), d: -0.5, m: roof }] }); band(stone, f, open(round(c, hw + 0.2, G + 0.16, 3.12, 6)), 0.16, 0, 0.12, true); strip(dark, f, [c, G + 0.2], [c, 2.8], 0.05, -0.43) }
      else { plate(stone, f, round(c, hw + 0.25, 0.9, 3.2, 3), 0, 0.09); plane(roof, f, round(c, hw, G, 2.94, 3), 0.16) }
      if (D) for (const s of [-1, 1]) { const u = c + s * (hw + 0.62); plate(stone, f, s > 0 ? [[u - 0.2, 1], [u + 0.25, 1], [u + 0.25, 1.75], [u - 0.2, 2.3]] : [[u - 0.25, 1], [u + 0.2, 1], [u + 0.2, 2.3], [u - 0.25, 1.75]], 0, 0.5) }
    }
    for (const c of [-10.6, -9.62, 6.4, 7.38]) {
      if (D) { cuts.push({ p: rect(c - 0.38, c + 0.38, 1.6, 2.35), d: -0.3, m: win }); strip(roof, f, [c, 1.6], [c, 2.35], 0.05, -0.23); band(stone, f, [[c + 0.4, 2.37], [c + 0.1, 2.44], [c, 2.6], [c - 0.1, 2.44], [c - 0.4, 2.37]], 0.09, 0, 0.1, true) }
      else plane(win, f, rect(c - 0.38, c + 0.38, 1.6, 2.35), P)
    }
    // the portal's openings: arched door, two side windows, two round windows
    if (D) {
      cuts.push({ p: round(CX, 1.02, 2.75, 7.78, 10), d: -0.35, in: [{ p: rect(CX - 0.98, CX + 0.98, 2.76, 6.55), d: -0.62, m: roof }, { p: round(CX, 0.98, 6.75, 7.76, 10), d: -0.5, m: win }] })
      for (const s of [-1, 1]) {
        const u = CX + s * 0.48; plane(win, f, round(u, 0.27, 4.0, 5.9, 4), -0.55); band(roof, f, open(round(u, 0.27, 4.0, 5.9, 4)), 0.07, -0.62, -0.49, true); plate(roof, f, rect(u - 0.33, u + 0.33, 3.0, 3.75), -0.62, -0.55); plate(roof, f, [[u - 0.42, 6.08], [u + 0.42, 6.08], [u, 6.36]], -0.62, -0.53)
        for (const r of [0.33, 0.66]) strip(dark, f, [CX, 6.8], [CX + s * 0.9 * Math.sin(r * 1.5), 6.8 + 0.88 * Math.cos(r * 1.5)], 0.05, -0.43)
        const v = CX + s * 2.52
        cuts.push({ p: rect(v - 0.52, v + 0.52, 3.0, 6.4), d: -0.35, m: win }); strip(stone, f, [v, 3.0], [v, 6.4], 0.13, -0.27); for (const z of [4.1, 5.25]) strip(dark, f, [v - 0.5, z], [v + 0.5, z], 0.06, -0.285)
        cuts.push({ p: disc(v, 7.45, 0.5, 14), d: -0.28, m: win }); band(stone, f, disc(v, 7.45, 0.52, 14), 0.13, 0, 0.12, true, true); for (const a of [0, 0.25, 0.5, 0.75]) strip(dark, f, [v - 0.48 * Math.cos(a * Math.PI), 7.45 - 0.48 * Math.sin(a * Math.PI)], [v + 0.48 * Math.cos(a * Math.PI), 7.45 + 0.48 * Math.sin(a * Math.PI)], 0.05, -0.21)
      }
      strip(dark, f, [CX, 2.8], [CX, 6.5], 0.05, -0.55)
    } else {
      plane(roof, f, rect(CX - 1.0, CX + 1.0, 2.75, 6.6), 0.13); plane(win, f, round(CX, 0.95, 6.72, 7.67, 4), 0.13)
      for (const s of [-1, 1]) { plane(win, f, rect(CX + s * 0.48 - 0.25, CX + s * 0.48 + 0.25, 4.0, 5.9), 0.2); const v = CX + s * 2.52; plane(win, f, rect(v - 0.5, v + 0.5, 3.0, 6.4), P); plane(stone, f, rect(v - 0.06, v + 0.06, 3, 6.4), 2 * P); plane(win, f, disc(v, 7.45, 0.5, 8), P) }
    }
    band(stone, f, open(round(CX, 1.04, 6.2, 7.8, D ? 10 : 4)), 0.32, 0, D ? 0.16 : 0.2, true)
    if (D) for (const a of [0.5, 0.16, 0.84]) { const u = CX + 1.22 * Math.cos(a * Math.PI), z = 6.78 + 1.22 * Math.sin(a * Math.PI); plate(dark, f, rect(u - 0.17, u + 0.17, z - 0.2, z + 0.26), 0.1, 0.34) }
    for (const s of [-1, 1]) plate(gold, f, s > 0 ? [[CX + 0.72, 8.2], [CX + 1.3, 7.55], [CX + 1.3, 8.35], [CX + 0.6, 8.35]] : [[CX - 1.3, 7.55], [CX - 0.72, 8.2], [CX - 0.6, 8.35], [CX - 1.3, 8.35]], 0, 0.1)
    relief(stone, f, rect(XL, XR, 0, ZE + 0.3), 0, cuts)
    string(f, XL, CX - 4.1, Z1, 0.2); string(f, CX + 4.1, XR, Z1, 0.2)
    string(f, XL, CX - 4.0, Z2, 0.2); string(f, CX + 4.0, XR, Z2, 0.2)
    string(f, XL, XR, Z3, 0.2); string(f, XL, XR, Z4, 0.2)
    if (D) { box(dark, f, XL + 0.1, XL + 0.26, 1.0, 16.1, 0, 0.22); const q = at(f, XL + 0.18, 0, 0.16); lathe(dark, q[0], q[1], [[0.12, 15.9], [0.3, 16.35], [0.3, 16.65]], 8) }
  }

  // ================================================================ PORTAL: four columns, entablature, crest
  {
    const f = south(YF), xs = [-3.55, -1.52, 1.52, 3.55].map((u: number) => CX + u), n = D ? 10 : 5
    for (const x of xs) {
      const q = at(f, x, 0, 0.62)
      post(stone, q[0], q[1], 0.34, 0.5, 2.7, 4.35, 0, ''); post(dark, q[0], q[1], 0.4, 0.54, 4.38, 4.6)
      if (D) {
        plate(gold, off(f, 1.12), disc(x, 3.9, 0.17, 6), 0, 0.06)
        lathe(dark, q[0], q[1], [[0.3, 4.6], [0.3, 4.72], [0.25, 4.84]], n); lathe(dark, q[0], q[1], [[0.26, 4.84], [0.28, 5.2], [0.26, 5.58]], n); for (const [u, v] of [[0, 5.0], [0, 5.36], [-0.14, 5.18], [0.14, 5.18]]) box(gold, off(f, 0.62), x + u - 0.05, x + u + 0.05, v - 0.07, v + 0.07, 0.1, 0.33); lathe(dark, q[0], q[1], [[0.29, 5.58], [0.29, 5.7], [0.24, 5.76]], n)
        lathe(stone, q[0], q[1], [[0.24, 5.76], [0.215, 7.75]], n); lathe(stone, q[0], q[1], [[0.24, 7.75], [0.22, 7.88], [0.33, 8.2]], n); box(gold, off(f, 0.62), x - 0.09, x + 0.09, 7.95, 8.1, 0.1, 0.36); post(stone, q[0], q[1], 0.36, 0.36, 8.2, 8.32)
      } else { lathe(dark, q[0], q[1], [[0.29, 4.62], [0.29, 5.6]], n, 0, false); lathe(stone, q[0], q[1], [[0.26, 5.6], [0.23, 7.75]], n, 0, false); lathe(stone, q[0], q[1], [[0.24, 7.75], [0.36, 8.32]], n) }
      box(stone, f, x - 0.36, x + 0.36, 8.32, 9.22, 0, 1.0) // entablature block with a head
      if (D) { plate(gold, off(f, 1.0), disc(x, 8.86, 0.26, 8), 0, 0.12); const h = at(f, x, 0, 1.1); lathe(stone, h[0], h[1], [[0.1, 8.68], [0.19, 8.8], [0.17, 9.02], [0, 9.12]], 6) } else plane(gold, f, disc(x, 8.82, 0.25, 6), 1.07)
      box(dark, f, x - 0.56, x + 0.56, 9.22, 9.52, 0, 1.3)
    }
    box(stone, f, xs[0] + 0.3, xs[3] - 0.3, 8.42, 9.22, 0, 0.55)
    box(dark, f, xs[0] - 0.3, xs[3] + 0.3, 9.25, 9.49, 0, 0.95)
    plane(gold, f, rect(CX - 1.0, CX + 1.0, 8.66, 8.74), 0.62); plane(gold, f, rect(CX - 1.0, CX + 1.0, 8.92, 9.0), 0.62) // the motto, as two lines
    if (D) { for (const s of [-1, 1]) { plate(gold, f, disc(CX + s * 2.52, 8.82, 0.32, 8), 0.55, 0.65); plane(stone, f, disc(CX + s * 2.52, 8.82, 0.22, 8), 0.72) } const l = at(f, CX, 0, 0.5); lathe(dark, l[0], l[1], [[0.02, 6.35], [0.12, 6.5], [0.2, 6.95], [0.05, 7.1], [0.02, 8.45]], 6) }
    // the crest: scrollwork, the eagle's shield, two warriors, two lions
    const c = south(YF - 0.75), z = 9.5
    const o: XY[] = [[-3.0, 0], [3.0, 0], [3.0, 0.45], [2.55, 0.75], [2.2, 0.5], [1.7, 1.15], [1.15, 0.9], [0.95, 1.5], [0.6, 1.95], [0, 2.1], [-0.6, 1.95], [-0.95, 1.5], [-1.15, 0.9], [-1.7, 1.15], [-2.2, 0.5], [-2.55, 0.75], [-3.0, 0.45]].map(([u, v]: number[]): XY => [CX + u, z + v])
    plate(stone, c, o, 0, 0.22); plane(stone, c, o, 0, [], true)
    if (D) {
      band(gold, c, [...o.slice(2), o[0]].slice(0, -1), 0.06, 0.05, 0.3, true)
      plate(gold, c, disc(CX, z + 1.02, 0.68, 16), 0.22, 0.34); plate(gold, c, disc(CX, z + 1.02, 0.5, 14), 0.34, 0.41); plane(dark, c, [[CX, z + 0.62], [CX + 0.4, z + 0.98], [CX + 0.34, z + 1.3], [CX + 0.1, z + 1.14], [CX, z + 1.4], [CX - 0.1, z + 1.14], [CX - 0.34, z + 1.3], [CX - 0.4, z + 0.98]], 0.48); plane(stone, c, rect(CX - 0.1, CX + 0.1, z + 0.88, z + 1.12), 0.55)
      for (const s of [-1, 1]) for (const [u, v, r] of [[2.6, 0.38, 0.24], [2.0, 0.42, 0.22], [1.55, 0.72, 0.24], [1.05, 0.5, 0.22], [0.78, 1.7, 0.14]]) { const p = Array.from({ length: 10 }, (_: unknown, i: number): XY => { const a = -0.6 + i * 0.52, q = r * (1 - i * 0.055); return [CX + s * (u + q * Math.cos(a)), z + v + q * Math.sin(a)] }); band(gold, c, s > 0 ? p : p.reverse(), 0.07, 0.22, 0.32, true) }
    } else { plate(gold, c, disc(CX, z + 1.02, 0.66, 8), 0.22, 0.32); plane(dark, c, disc(CX, z + 1.02, 0.36, 6), 0.39); for (const s of [-1, 1]) { plane(gold, c, disc(CX + s * 2.4, z + 0.36, 0.28, 5), 0.29); plane(gold, c, disc(CX + s * 1.65, z + 0.66, 0.28, 5), 0.29) } }
    for (const s of [-1, 1]) {
      const w = at(f, CX + s * 1.52, 0, 1.24); figure(dark, w[0], w[1], 9.52, 1.95); if (D) { bar(dark, off(f, 1.3), [CX + s * 1.95, 9.55], [CX + s * 2.05, 12.0], 0.05, -0.03, 0.03, true, true); plate(gold, off(f, 1.32), rect(w[0] - 0.14, w[0] + 0.14, 10.6, 10.95), 0, 0.1) }
      const l = at(f, CX + s * 3.55, 0, 0.8) // a seated lion with a shield
      if (D) { lathe(dark, l[0], l[1], [[0.36, 9.52], [0.33, 9.95], [0.25, 10.25], [0.29, 10.45], [0.2, 10.75], [0, 10.85]], 8); post(dark, l[0], l[1] - 0.33, 0.1, 0.12, 10.35, 10.55); post(gold, l[0] - s * 0.05, l[1] - 0.36, 0.2, 0.06, 9.6, 10.15) } else lathe(dark, l[0], l[1], [[0.38, 9.52], [0.26, 10.3], [0, 10.85]], 4, Math.PI / 4)
    }
  }

  // ================================================================ STEPS up both sides to a balustraded landing
  {
    const x0 = CX - 3.95, x1 = CX + 3.95, y = -23.3, zp = 2.75, f = south(y), cuts: Cut[] = [], bz = 3.62
    for (const u of [-3.35, -2.5, -1.25, -0.4, 0.45, 1.75, 2.6]) if (D) cuts.push({ p: rect(CX + u - 0.23, CX + u + 0.23, 1.62, 2.24), d: -0.22, m: win }); else plane(win, f, rect(CX + u - 0.23, CX + u + 0.23, 1.62, 2.24), P)
    relief(stone, f, rect(x0, x1, 0, zp - 0.1), 0, cuts)
    ext(dark, f, [[-0.4, zp - 0.1], [0.1, zp - 0.1], [0.16, zp + 0.02], [0.1, zp + 0.1], [-0.4, zp + 0.1]], x0 - 0.09, x1 + 0.09)
    up(stone, [[x0, y + 0.3, zp], [x1, y + 0.3, zp], [x1, YF, zp], [x0, YF, zp]])
    ext(stone, f, [[0, 0.9], [0.14, 0.9], [0.14, 1.5], [0, 1.56]], x0 - 2.0, x1 + 2.0, [3])
    const baluster = (u: number, z: number, h: number) => lathe(stone, u, y + 0.12, D ? [[0.09, z], [0.05, z + h * 0.12], [0.1, z + h * 0.4], [0.045, z + h * 0.78], [0.08, z + h]] : [[0.12, z], [0.12, z + h]], D ? 6 : 4, Math.PI / 4, false)
    for (const u of [x0 + 0.24, CX - 1.55, CX + 1.55, x1 - 0.24]) { post(stone, u, y + 0.12, 0.24, 0.17, zp + 0.1, bz, 0, ''); if (D) plate(dark, off(f, 0.05), [[u, zp + 0.22], [u + 0.08, zp + 0.5], [u, zp + 0.76], [u - 0.08, zp + 0.5]], 0, 0.07) }
    for (const [a, b, n] of [[x0 + 0.48, CX - 1.79, 6], [CX - 1.31, CX + 1.31, 9], [CX + 1.79, x1 - 0.48, 6]]) for (let i = 0; i < n; i++) if (D || i % 3 === 1) baluster(a + ((b - a) * (i + 0.5)) / n, zp + 0.1, bz - zp - 0.1)
    post(dark, CX, y + 0.12, x1 - CX + 0.08, 0.2, bz, bz + 0.13)
    for (const s of [-1, 1]) {
      const xi = s < 0 ? x0 : x1, xo = xi + s * 2.0, n = D ? 8 : 6, X = (t: number) => xi + (xo - xi) * t // t 0 at the landing, 1 at the street
      for (let i = 0; i < n; i++) { const a = X(i / n), b = X((i + 1) / n), rise = (zp - G) / (n + 1), zq = zp - (i + 1) * rise; up(stone, [[a, y + 0.2, zq], [b, y + 0.2, zq], [b, YF, zq], [a, YF, zq]]); facing(stone, [[a, y + 0.2, zq], [a, YF, zq], [a, YF, zq + rise], [a, y + 0.2, zq + rise]], [a + s * 99, y, zq]) }
      const poly: XY[] = [[xi, 0], [xo, 0], [xo, G + 0.2], [xi, zp + 0.12]]
      plane(stone, f, s < 0 ? [...poly].reverse() : poly, 0); plane(stone, south(y + 0.3), s < 0 ? [...poly].reverse() : poly, 0, [], true)
      bar(dark, f, s < 0 ? [xo, G + 0.12] : [xi, zp + 0.05], s < 0 ? [xi, zp + 0.05] : [xo, G + 0.12], 0.16, -0.38, 0.1, true, true)
      bar(dark, f, s < 0 ? [xo, G + 1.0] : [xi, bz + 0.06], s < 0 ? [xi, bz + 0.06] : [xo, G + 1.0], 0.15, -0.3, 0.06, true, true)
      for (let i = 0; i < 6; i++) if (D || i % 3 === 1) { const t = (i + 0.5) / 6; baluster(X(t), zp + 0.1 - (zp - G) * t, 0.86) }
      const e = xo + s * 0.34
      post(stone, e, y + 0.15, 0.36, 0.36, 0, 2.42, 0, ''); post(dark, e, y + 0.15, 0.44, 0.44, 2.42, 2.56); lathe(dark, e, y + 0.15, [[0.16, 2.56], [0.12, 2.68], [0.3, 2.85], [0.34, 3.05], [0.24, 3.28], [0, 3.38]], D ? 10 : 5)
      if (D) plate(dark, south(y + 0.15 - 0.36), disc(e, 1.95, 0.2, 8), 0, 0.07)
      facing(stone, [[xo + s * 0.02, y + 0.3, 0], [xo + s * 0.02, YF, 0], [xo + s * 0.02, YF, G + 0.2], [xo + s * 0.02, y + 0.3, G + 0.2]], [xo + s * 99, y, 1])
    }
  }

  // ================================================================ CORNICE AND BALUSTRADE
  {
    const f = south(YF), a = XL - 0.25, b = XR + 0.25, out = 0.85, zs = 17.25, zr = 18.2
    string(f, XL, XR, 16.45, 0.2, stone, 0.12)
    box(gold, f, XL + 0.1, XR - 0.1, 17.08, 17.2, 0, 0.3)
    const N = D ? 13 : 6
    for (let i = 0; i < N; i++) {
      const u = XL + 0.35 + ((XR - XL - 0.7) * i) / (N - 1)
      if (D) { ext(dark, f, [[0, 16.6], [0.35, 16.75], [0.72, 17.31], [0, 17.31]], u - 0.17, u + 0.17, [3]); const q = at(f, u, 0, 0.52); lathe(gold, q[0], q[1], [[0.06, 16.62], [0.17, 16.78], [0.17, 16.95], [0.06, 17.08]], 6) } else box(gold, f, u - 0.2, u + 0.2, 16.65, 17.25, 0, 0.55)
      if (D && i + 1 < N) for (const k of [0.3, 0.5, 0.7]) { const v = u + ((XR - XL - 0.7) / (N - 1)) * k; if (k === 0.5) plate(gold, f, rect(v - 0.2, v + 0.2, 16.72, 16.92), 0, 0.08); else plate(gold, f, disc(v, 16.82, 0.09, 6), 0, 0.1) }
    }
    // the ledge, returning a little round both corners
    const y1 = YF + 0.5
    const slab = (z0: number, z1: number, o: number, m: Part) => { const r = (z: number): V3[] => [[a - o + 0.6, YF - o, z], [b + o - 0.6, YF - o, z], [b + o - 0.6, y1, z], [a - o + 0.6, y1, z]]; m.loft([r(z0), r(z1)]); m.cap(r(z0), false); m.cap(r(z1), true) }
    slab(zs + 0.06, zs + 0.24, out + 0.05, dark); box(gold, off(f, out + 0.05), a - 0.2, b + 0.2, zs + 0.1, zs + 0.18, 0, 0.06)
    const g = off(f, out - 0.12), zb = zs + 0.24, L0 = CX - 2.15, L1 = CX + 2.15
    const piers = [XL + 0.05, -12.6, -10.35, -8.1, -5.85, L0, L1, 3.05, 5.25, 7.45, 9.6, XR - 0.05]
    piers.forEach((u: number, i: number) => {
      const q = at(g, u, 0, -0.13); post(dark, q[0], q[1], 0.16, 0.15, zb, zr, 0, ''); if (D) plate(gold, g, [[u - 0.1, zb + 0.08], [u + 0.1, zb + 0.08], [u + 0.13, zr - 0.12], [u - 0.13, zr - 0.12]], 0.02, 0.09); else plane(gold, g, rect(u - 0.1, u + 0.1, zb + 0.08, zr - 0.1), 0.08)
      if (i === 5 || i + 1 === piers.length) return
      const w = piers[i + 1] - u - 0.32, k = D ? Math.round(w / 0.34) : Math.round(w / 1.3)
      for (let j = 0; j < k; j++) { const v = at(g, u + 0.16 + (w * (j + 0.5)) / k, 0, -0.13); lathe(dark, v[0], v[1], D ? [[0.08, zb], [0.045, zb + 0.09], [0.1, zb + 0.3], [0.04, zb + 0.56], [0.07, zr]] : [[0.12, zb], [0.12, zr]], 4, Math.PI / 4, false) }
    })
    post(dark, (XL + XR) / 2, YF - out + 0.25, (XR - XL) / 2 + 0.3, 0.19, zr, zr + 0.14)
    for (const x of [XL - 0.05, XR + 0.05]) { post(dark, x, YF - 0.05, 0.13, 0.55, zr, zr + 0.14); if (D) for (const d of [-0.35, 0, 0.32]) lathe(dark, x, YF + d - 0.05, [[0.08, zb], [0.045, zb + 0.09], [0.1, zb + 0.3], [0.04, zb + 0.56], [0.07, zr]], 5, 0, false); else post(stone, x, YF + 0.12, 0.08, 0.3, zb, zr, 0, '') }
    // two carved panels in front of the great dormer
    box(stone, g, L0 + 0.16, L1 - 0.16, zb, zr, -0.35, 0)
    facing(stone, [at(g, L0, zb, -0.35), at(g, L1, zb, -0.35), at(g, L1, zr, -0.35), at(g, L0, zr, -0.35)], [CX, 99, 18])
    for (const s of [-1, 1]) { const u = CX + s * 1.02; if (D) { plate(gold, g, [[u - 0.72, zb + 0.08], [u + 0.72, zb + 0.08], [u + 0.62, zb + 0.5], [u + 0.2, zb + 0.62], [u - 0.2, zb + 0.62], [u - 0.62, zb + 0.5]], 0, 0.08); plate(roof, g, disc(u, zb + 0.36, 0.2, 8), 0.08, 0.16) } else plane(gold, g, rect(u - 0.65, u + 0.65, zb + 0.12, zr - 0.12), P) }
    if (D) post(gold, g.x + CX, g.y + 0.02, 0.13, 0.1, zb, zr, 0, '')
    // small beasts on the corners
    for (const x of [XL + 0.05, XR - 0.05]) lathe(dark, x, YF - out + 0.3, [[0.2, zr + 0.14], [0.17, zr + 0.55], [0.2, zr + 0.75], [0, zr + 1.0]], D ? 6 : 4)
  }

  // ================================================================ THE GREAT DORMER with the ship
  {
    const y = YF - 0.1, f = south(y), z0 = 17.45, z1 = 20.15, z2 = 20.85, w = 2.05, cuts: Cut[] = [], yb = YF + 4.6
    for (const s of [-1, 1]) for (const k of [0, 1]) {
      const c = CX + s * (0.52 + 0.68 * k)
      if (D) { cuts.push({ p: rect(c - 0.29, c + 0.29, 18.35, z1 - 0.12), d: -0.25, m: win }); strip(roof, f, [c - 0.28, 19.2], [c + 0.28, 19.2], 0.06, -0.18) } else plane(win, f, rect(c - 0.29, c + 0.29, 18.3, z1 - 0.1), P)
    }
    relief(stone, f, rect(CX - w, CX + w, z0, z1), 0, cuts)
    for (const s of [-1, 1]) facing(stone, [[CX + s * w, y, z0], [CX + s * w, yb - 2, z0], [CX + s * w, yb, z2], [CX + s * w, y, z2]], [CX + s * 99, y, 19])
    for (const s of [-1, 0, 1]) { const u = CX + s * (w - 0.24); if (D) { plate(gold, f, [[u - 0.08, 18.3], [u + 0.08, 18.3], [u + 0.15, 19.7], [u - 0.15, 19.7]], 0, 0.14); const q = at(f, u, 0, 0.14); lathe(stone, q[0], q[1], [[0.1, 19.55], [0.14, 19.75], [0.1, 20.0], [0, 20.08]], 6) } else plate(gold, f, rect(u - 0.12, u + 0.12, 18.4, 19.9), 0, 0.1) }
    // entablature
    box(stone, f, CX - w - 0.08, CX + w + 0.08, z1, z2 - 0.16, -1, 0.14); box(dark, f, CX - w - 0.32, CX + w + 0.32, z2 - 0.16, z2, -1, 0.36)
    facing(dark, [[CX - w - 0.32, y + 1, z2 - 0.16], [CX + w + 0.32, y + 1, z2 - 0.16], [CX + w + 0.32, y + 1, z2], [CX - w - 0.32, y + 1, z2]], [CX, 99, z2])
    if (D) for (const u of [-1.5, -0.9, -0.35, 0.35, 0.9, 1.5]) plate(gold, f, rect(CX + u - 0.16, CX + u + 0.16, 20.32, 20.5), 0.14, 0.22); else plane(gold, f, rect(CX - 1.8, CX + 1.8, 20.3, 20.5), 0.21)
    if (D) for (const s of [-1, 1]) { band(gold, south(y + 0.1), disc(CX + s * (w + 0.3), 19.75, 0.2, 9), 0.1, -0.2, 0.08, true, true); bar(stone, south(y + 0.1), [CX + s * (w + 0.12), 19.6], [CX + s * (w + 0.12), 18.5], 0.2, -0.2, 0, true, true) } // side scrolls
    // the onion gable and its curved copper roof
    const o = ogee(CX, 1.95, z2, 3.0), g = south(y + 0.05)
    plane(stone, g, o, 0); rim(stone, g, o, -0.4, 0); plane(stone, g, o, -0.4, [], true)
    band(D ? gold : dark, g, o.slice(0, -1).concat([o[o.length - 1]]), D ? 0.07 : 0.1, -0.46, 0.09, true)
    { const c = ogee(CX, 2.1, z2 - 0.05, 3.0); plane(roof, g, c, -0.4); rim(roof, g, c, -5.3, -0.4) }
    { // the ship on its waves
      const F = g, m = dark, d = 0.09, zz = 21.62
      if (D) {
        plate(m, F, [[CX - 0.85, zz + 0.2], [CX - 0.55, zz - 0.12], [CX + 0.5, zz - 0.12], [CX + 0.95, zz + 0.4], [CX + 0.6, zz + 0.2], [CX - 0.5, zz + 0.14], [CX - 0.9, zz + 0.42]], 0, 0.16)
        for (const [u, h, s] of [[-0.5, 0.85, 0.2], [0.05, 1.25, 0.3], [0.52, 0.8, 0.18]]) { strip(m, F, [CX + u, zz + 0.1], [CX + u, zz + h], 0.05, d); plate(m, F, [[CX + u - s, zz + 0.35], [CX + u + s, zz + 0.35], [CX + u + s * 0.75, zz + h * 0.8], [CX + u - s * 0.75, zz + h * 0.8]], 0, 0.13) }
        for (let i = 0; i < 8; i++) strip(m, F, [CX - 1.5 + i * 0.38, 21.12 + (i % 2) * 0.12], [CX - 1.12 + i * 0.38, 21.12 + ((i + 1) % 2) * 0.12], 0.08, 0.07)
      } else { plane(m, F, [[CX - 0.9, zz + 0.3], [CX - 0.5, zz - 0.1], [CX + 0.5, zz - 0.1], [CX + 0.95, zz + 0.35]], 0.08); for (const [u, h, s] of [[-0.45, 0.95, 0.25], [0.25, 1.25, 0.32]]) plane(m, F, [[CX + u - s, zz + 0.42], [CX + u + s, zz + 0.42], [CX + u, zz + h]], 0.08) }
    }
    for (const s of [-1, 1]) figure(D ? dark : dark, CX + s * (w + 0.05), y - 0.05, z2, 1.62)
    post(dark, CX, y + 0.2, 0.32, 0.36, 23.74, 24.02); post(dark, CX, y + 0.2, 0.2, 0.2, 24.02, 24.5, 0, ''); post(dark, CX, y + 0.2, 0.3, 0.28, 24.5, 24.62)
    figure(dark, CX, y + 0.2, 24.62, 1.75)
    { const t = CX - 0.42, q = south(y + 0.1), e = D ? 0.04 : 0.07; bar(dark, q, [t, 24.62], [t, 26.55], 2 * e, -e, e, true, true); bar(dark, q, [t - 0.18, 26.5], [t + 0.18, 26.5], 0.07, -e, e, true, true); if (D) { for (const s of [-1, 1]) bar(dark, q, [t + s * 0.16, 26.5], [t + s * 0.16, 26.85], 0.06, -e, e, true, true); bar(dark, q, [t, 26.5], [t, 26.95], 0.06, -e, e, true, true); bar(dark, q, [t - 0.02, 25.85], [CX - 0.2, 25.8], 0.12, -0.06, 0.06, true, true) } }
    reclining(CX - w - 0.3, -1); reclining(CX + w + 0.3, 1)
  }

  // ================================================================ FRONT ROOF
  {
    const a = XL + 0.75, b = XR - 0.25, N: XY = [ZE, ZT]
    const lf = (y: number) => XL + 0.3 + (y - YF) / 12 // the south-east gable stands askew
    up(roof, [[lf(YF), YF, N[0]], [b, YF, N[0]], [b, YR, N[1]], [lf(YR), YR, N[1]]]); up(roof, [[lf(YB), YB, N[0]], [b, YB, N[0]], [b, YR, N[1]], [lf(YR), YR, N[1]]])
    plane(stone, north(YB), rect(-XR - 0.05, 14.02, 10, ZE + 0.02), 0); plane(stone, north(YB), rect(13.5, 14.02, 0, 10), 0)
    ext(roof, { x: a, y: YR, nx: 0, ny: -1 }, [[-0.16, ZT - 0.12], [0.16, ZT - 0.12], [0.1, ZT + 0.1], [-0.1, ZT + 0.1]], 0, b - a, [0])
    if (D) {
      for (let i = 0; i < 24; i++) lathe(gold, a + 0.8 + ((b - a - 1.6) * i) / 23, YR, [[0.03, ZT], [0.09, ZT + 0.24], [0, ZT + 0.5]], 4)
      // standing seams
      const l = (y: number, z: number, x: number): V3 => [x, y, z]
      for (let i = 1; i < 34; i++) { const x = a + ((b - a) * i) / 34, h = 0.09, w = 0.045; for (const [y0, z0] of [[YF + 0.35, ZE + 0.35 * K], [YB, ZE]]) { facing(roof, [l(y0, z0, x - w), l(y0, z0 + h, x), l(YR, ZT + h, x), l(YR, ZT, x - w)], [x - 99, y0, 40]); facing(roof, [l(y0, z0, x + w), l(y0, z0 + h, x), l(YR, ZT + h, x), l(YR, ZT, x + w)], [x + 99, y0, 40]); } }
    }
    for (const c of [-10.8, -6.8, 3.75, 7.75]) dormer(c, 2.0, 0.6, 1.5, 1.05)
    for (const c of [-8.85, 5.85]) dormer(c, 3.65, 0.43, 1.0, 0.8)
  }

  // ================================================================ THE TWO GABLE WALLS
  const wing = (a: XY, b: XY) => wall(a, b)
  { // the lower walls: three axes on the same levels as the front
    for (const [f, w] of [[wing([-14.02, YB], [XL, YF]), 0], [wing([XR, YF], [XR + 0.05, YB]), 1]] as [Face & { l: number }, number][]) {
      const cuts: Cut[] = []
      for (const t of [0.17, 0.5, 0.83]) {
        const c = f.l * t; cuts.push(...tall(f, c, 1.1, 3.86, Z2, 8.6), ...tall(f, c, 1.1, 10.56, Z4, 14.65))
        cuts.push(...small(f, c, 0.55, 1.6, 2.5, 2))
      }
      relief(stone, f, rect(0, f.l, 0, ZE + 0.02), 0, cuts)
      for (const [z, o] of [[Z1, 0.2], [Z2, 0.2], [Z3, 0.2], [Z4, 0.2], [16.95, 0.24]]) string(f, 0, f.l, z, o)
    }
  }
  for (const [a, b] of [[-14.05, -13.4], [XR - 0.5, XR + 0.05]]) up(stone, [[a, -9.4, ZE + 0.02], [b, -9.4, ZE + 0.02], [b, YB, ZE + 0.02], [a, YB, ZE + 0.02]])
  /** A wind vane: pole and gilded flag. */
  function vane(f: Face, u: number, z: number, h: number, m = gold) {
    if (!D && m === gold) return
    const q = at(f, u, 0, -0.25), e = D ? 0.035 : 0.06; post(dark, q[0], q[1], e, e, z, z + h)
    const y = south(q[1]); if (D) { box(m, y, q[0] + e, q[0] + 0.5, z + h - 0.35, z + h - 0.12, -0.03, 0.03); facing(m, [[q[0] + e, q[1] + 0.03, z + h - 0.35], [q[0] + 0.5, q[1] + 0.03, z + h - 0.35], [q[0] + 0.5, q[1] + 0.03, z + h - 0.12], [q[0] + e, q[1] + 0.03, z + h - 0.12]], [q[0], 99, z]) }
  }
  { // south-east: three storeys of pilasters and volutes
    const f = wing([-14.0, YB + 0.1], [XL, YF]), c = f.l - (YR - YF) * 1.0035, cuts: Cut[] = [], za = 17.0, zb = 20.35, zc = 23.65, zd = 26.5
    const half: XY[] = [[5.75, za], [5.55, 17.7], [5.36, 18.1], [5.05, 18.7], [4.75, 19.3], [4.45, 19.5], [4.45, zb], [4.35, zb], [4.1, 21.0], [3.5, 21.35], [3.4, 21.9], [3.0, 22.3], [2.85, 22.5], [2.85, zc], [2.7, zc], [2.45, 24.2], [1.95, 24.5], [1.9, 25.0], [1.45, 25.4], [1.35, 25.6], [1.35, zd], [1.0, zd], [0.85, 27.0], [0.45, 27.3], [0.35, 27.75]]
    const low = half.filter((_: XY, i: number) => D || ![2, 4, 5, 9, 10, 11, 16, 17, 18].includes(i))
    const o: XY[] = [...low.map(([u, z]: XY): XY => [c + u, z]), ...low.map(([u, z]: XY): XY => [c - u, z]).reverse()]
    const axis = (u: number, z0: number, hw: number, h: number) => {
      cuts.push(...small(f, u, hw, z0, z0 + h, hw > 0.3 ? 2 : 1))
      const zm = z0 + h + 0.72
      if (D) { cuts.push({ p: round(u, hw + 0.22, z0 + h + 0.2, z0 + h + 1.28, 6), d: -0.12 }); plate(dark, f, disc(u, zm, 0.3, 9), -0.12, -0.02); plane(stone, f, disc(u, zm, 0.19, 8), 0.05); box(dark, f, u - hw - 0.08, u + hw + 0.08, z0 + h + 0.06, z0 + h + 0.16, 0, 0.1) } else { plane(dark, f, disc(u, zm, 0.34, 6), P) }
    }
    for (const u of [-3.3, 0, 3.3]) axis(c + u, 17.45, 0.5, 1.5)
    axis(c, 20.95, 0.46, 1.25); axis(c, 24.15, 0.24, 0.95)
    relief(stone, f, o, 0, cuts); const back = off(f, -0.5); plane(stone, back, o, 0, [], true); rim(stone, f, o, -0.5, 0, false, (p: XY, q: XY) => p[1] === za && q[1] === za)
    const pil = (u: number, z0: number, z1: number) => { if (!D) plane(dark, f, rect(u - 0.12, u + 0.12, z0, z1), P); else { box(stone, f, u - 0.13, u + 0.13, z0 + 0.1, z1 - 0.1, 0, 0.12); box(dark, f, u - 0.2, u + 0.2, z0, z0 + 0.2, 0, 0.2); box(dark, f, u - 0.2, u + 0.2, z1 - 0.2, z1, 0, 0.2) } }
    for (const u of [-4.08, -2.3, -1.15, 1.15, 2.3, 4.08]) pil(c + u, 17.15, 19.6)
    for (const u of [-2.3, -1.0, 1.0, 2.3]) pil(c + u, 20.55, 22.95)
    for (const u of [-1.05, 1.05]) pil(c + u, 23.85, 25.95)
    for (const [z, w, r] of [[zb, 4.45, 0.72], [zc, 2.85, 0.68], [zd, 1.35, 0.52]]) {
      box(dark, f, c - w - 0.25, c + w + 0.25, z - 0.12, z + 0.12, -0.6, 0.3); facing(dark, [at(f, c - w - 0.25, z - 0.12, -0.6), at(f, c + w + 0.25, z - 0.12, -0.6), at(f, c + w + 0.25, z + 0.12, -0.6), at(f, c - w - 0.25, z + 0.12, -0.6)], at(f, c, z, -99))
      if (D) { box(stone, f, c - w, c + w, z - r, z - r + 0.12, 0, 0.16); for (let i = 0; i < w * 3; i++) { const u = c - w + 0.35 + ((2 * w - 0.7) * i) / (Math.ceil(w * 3) - 1); plane(dark, f, disc(u, z - r / 2 + 0.02, 0.1, 5), 0.08) } }
      for (const s of [-1, 1]) { const q = at(f, c + s * (w - 0.02), 0, -0.2); figure(dark, q[0], q[1], z + 0.12, z === zd ? 0.95 : 1.15, Math.PI, 0); vane(f, c + s * (w - 0.02), z + 0.9, 1.5) }
    }
    if (D) for (const s of [-1, 1]) for (const [u, z, r] of [[5.2, 17.55, 0.28], [4.6, 18.95, 0.2], [3.85, 20.85, 0.26], [2.85, 22.1, 0.18], [2.25, 24.1, 0.22], [1.55, 25.1, 0.15]]) { band(dark, f, disc(c + s * u, z, r, 8), 0.08, 0, 0.19, true, true); plane(stone, f, disc(c + s * u, z, r * 0.5, 6), 0.12) }
    if (D) for (const s of [-1, 1]) { const q = at(f, c + s * 5.5, 0, -0.2); figure(dark, q[0], q[1], 17.55, 1.0, Math.PI, 0) }
    const q = at(f, c, 0, -0.25); post(dark, q[0], q[1], 0.36, 0.45, 27.75, 27.9, 0); figure(dark, q[0], q[1], 27.9, 1.5, Math.PI); vane(f, c + 0.05, 28.6, 2.1, dark)
    if (D) band(dark, f, disc(c, 27.0, 0.3, 8), 0.08, 0, 0.1, true, true)
  }
  { // north-west: the stepped gable of 1565, its piers topped with figures
    const f = wing([XR, YF], [XR + 0.05, YB]), c = YR - YF, cuts: Cut[] = []
    const half: XY[] = [[0.45, 28.55], [0.45, 27.3], [1.15, 27.3], [1.15, 27.9], [1.8, 27.9], [1.8, 24.95], [2.2, 24.95], [2.2, 24.25], [2.6, 24.25], [2.6, 23.55], [3.0, 23.55], [3.0, 24.85], [3.62, 24.85], [3.62, 21.95], [4.0, 21.95], [4.0, 21.25], [4.4, 21.25], [4.4, 20.55], [4.75, 20.55], [4.75, 21.75], [5.35, 21.75], [5.35, 18.9], [5.8, 18.9], [5.8, ZE]]
    const o: XY[] = [...half.map(([u, z]: XY): XY => [c - u, z]), ...half.map(([u, z]: XY): XY => [c + u, z]).reverse()]
    for (const u of [-3.6, -1.2, 1.2, 3.6]) cuts.push(...small(f, c + u, 0.46, 17.5, 19.1))
    for (const u of [-1.35, 1.35]) cuts.push(...small(f, c + u, 0.42, 20.6, 22.0))
    cuts.push(...small(f, c, 0.36, 23.6, 24.8))
    relief(stone, f, o, 0, cuts); plane(stone, off(f, -0.45), o, 0, [], true); rim(stone, f, o, -0.45, 0, false, (p: XY, q: XY) => p[1] === ZE && q[1] === ZE)
    for (const [z, w] of [[20.0, 4.75], [23.1, 3.0]]) string(f, c - w, c + w, z, 0.22)
    const cap = (u0: number, u1: number, z: number, e = 0.1) => { box(dark, f, c + u0 - e, c + u1 + e, z, z + 0.14, -0.55, 0.12); facing(dark, [at(f, c + u0 - e, z, -0.55), at(f, c + u1 + e, z, -0.55), at(f, c + u1 + e, z + 0.14, -0.55), at(f, c + u0 - e, z + 0.14, -0.55)], at(f, c, z, -99)) }
    cap(-0.45, 0.45, 28.55)
    for (const s of [-1, 1]) {
      const C = (a: number, b: number, z: number, e = 0.1) => (s > 0 ? cap(a, b, z, e) : cap(-b, -a, z, e))
      C(1.15, 1.8, 27.9); C(3.0, 3.62, 24.85); C(4.75, 5.35, 21.75)
      for (const [a, b, z] of [[1.8, 2.2, 24.95], [2.2, 2.6, 24.25], [2.6, 3.0, 23.55], [3.62, 4.0, 21.95], [4.0, 4.4, 21.25], [4.4, 4.75, 20.55], [5.35, 5.8, 18.9]]) if (D) C(a + 0.02, b - 0.02, z, 0)
      for (const [u, z] of [[1.475, 28.04], [3.31, 24.99], [5.05, 21.89]]) { const q = at(f, c + s * u, 0, -0.22); figure(dark, q[0], q[1], z, 1.05, 0, 0) }
      if (D) for (const [u, z0, z1] of [[1.475, 20.2, 27.9], [3.31, 17.2, 24.85], [5.05, 17.2, 21.75]]) box(stone, f, c + s * u - 0.2, c + s * u + 0.2, z0, z1, 0, 0.14)
    }
    const q = at(f, c, 0, -0.22); figure(dark, q[0], q[1], 28.69, 1.7, 0); vane(f, c, 29.6, 2.0, dark)
  }

  // ================================================================ THE WINGS round the court, rendered, under metal roofs
  {
    const zE = 14.7
    const S0: XY = [-13.95, YB], S1: XY = [-11.3, 18.4], N1: XY = [12.7, 17.1], N2: XY = [12.7, 4.6], N3: XY = [11.6, 4.6], N4: XY = [11.6, YB]
    const storeys: XY[] = [[12.3, 13.8], [9.1, 10.9], [6.0, 7.8], [2.9, 4.7]]
    const flank = (a: XY, b: XY, n: number, rows: XY[], z0 = 0, z1 = zE) => {
      const f = wall(a, b), cuts: Cut[] = []
      for (let i = 0; i < n; i++) for (const [q, r] of rows) cuts.push(...small(f, (f.l * (i + 0.5)) / n, 0.55, q, r, 2, plaster, plaster))
      relief(plaster, f, rect(0, f.l, z0, z1), 0, cuts)
      return f
    }
    const e = [flank(S1, S0, 8, storeys), flank(N1, S1, 7, storeys), flank(N2, N1, 4, storeys), flank(N4, N3, 4, [storeys[0]], 10)]
    flank(N3, N2, 0, [], 0)
    // the low strip along the lane
    const T0: XY = [13.35, YB], T1: XY = [13.4, 4.5]
    flank(T0, T1, 5, storeys.slice(1).map(([a, b]: XY): XY => [a - 0.45, b - 0.45]), 0, 10.8); relief(plaster, wall([11.5, YB], T0), rect(0, T0[0] - 11.5, 0, 10.8), 0, []); relief(plaster, wall(T1, [11.5, 4.5]), rect(0, T1[0] - 11.5, 0, 10.8), 0, [])
    up(roof, [[11.5, YB, 10.8], [T0[0], YB, 10.8], [T1[0], T1[1], 10.8], [11.5, T1[1], 10.8]])
    { const g = wall(T0, T1); box(dark, g, 0, g.l, 10.62, 10.84, 0, 0.12) }
    // eaves gutters
    for (const [i, f] of e.entries()) { ext(dark, f, [[-0.1, zE - 0.3], [0.2, zE - 0.12], [0.36, zE - 0.02], [0.36, zE + 0.12], [-0.1, zE + 0.12]], i === 0 ? -0.3 : i === 2 ? -0.1 : 0, f.l + (i === 3 ? 0 : 0.3)) }
    const g = wall(N3, N2); ext(dark, g, [[-0.1, zE - 0.3], [0.2, zE - 0.12], [0.36, zE - 0.02], [0.36, zE + 0.12], [-0.1, zE + 0.12]], 0, g.l + 0.3)
    // roofs: outer slopes from the eaves, inner ones down to the flat court roof
    const o = 0.3, ze = zE + 0.02, A: V3 = [-8.7, -13.2, ZW], B: V3 = [-6.1, 11.3, ZW], C: V3 = [6.1, 10.7, ZW], E: V3 = [6.0, -13.2, ZW]
    up(roof, [[S0[0] - o, YB, ze], A, B, [S1[0] - o, S1[1] + o, ze]]); up(roof, [[S0[0] - o, YB, ze], [S0[0] + 0.6, YB - 3, ze + 2], A]) 
    up(roof, [[S1[0] - o, S1[1] + o, ze], B, C, [N1[0] + o, N1[1] + o, ze]])
    up(roof, [[N1[0] + o, N1[1] + o, ze], C, [N2[0] + o, N2[1] - o, ze]]); up(roof, [[N2[0] + o, N2[1] - o, ze], C, [N3[0] + o, N3[1] - o, ze]]); up(roof, [[N3[0] + o, N3[1] - o, ze], C, E, [N4[0] + o, YB - 0.1, ze]])
    const c0: V3 = [-3.9, -13.2, 17], c1: V3 = [-2.4, 7.8, 17], c2: V3 = [3.1, 7.5, 17], c3: V3 = [3.0, -13.2, 17]
    up(roof, [A, c0, c1, B]); up(roof, [B, c1, c2, C]); up(roof, [C, c2, c3, E])
    // the court's flat roof with its light well and the lift house
    const w: XY[] = [[-3.0, -2.6], [2.2, -2.6], [2.2, 1.7], [-3.0, 1.7]]
    const q = (a: XY, b: XY) => up(plaster, [[a[0], a[1], 17.02], [b[0], a[1], 17.02], [b[0], b[1], 17.02], [a[0], b[1], 17.02]])
    q([-4.2, -9.2], [3.4, w[0][1]]); q([-4.2, w[2][1]], [3.4, 8]); q([-4.2, w[0][1]], [w[0][0], w[2][1]]); q([w[1][0], w[0][1]], [3.4, w[2][1]])
    w.forEach((a: XY, i: number) => { const b = w[(i + 1) % 4]; facing(plaster, [[a[0], a[1], 13.6], [b[0], b[1], 13.6], [b[0], b[1], 17.02], [a[0], a[1], 17.02]], [-0.4, -0.4, 15]) })
    up(dark, w.map(([x, y]: XY): V3 => [x, y, 13.6]))
    post(plaster, 0.6, 5.2, 2.7, 1.9, 17.02, 19.4, 0, ''); up(roof, quadRing(0.6, 5.2, 2.7, 1.9, 19.4))
    if (D) { post(dark, 0.6, 5.2, 2.78, 1.98, 19.25, 19.5); post(dark, -1.6, -6.2, 1.1, 0.7, 17.02, 18.2); post(dark, 1.4, -6.4, 0.6, 0.6, 17.02, 18.6) }
    // shed dormers on the outer slopes
    /** u0..u1 along an eave face, its front at zf, its top meeting the roof at zt. */
    const shed = (f: Face, u0: number, u1: number, zf: number, zt: number, k: number, n: number) => {
      const d = -0.35, back = -(zt - zE) / k - 0.35, F = off(f, d), cuts: Cut[] = [], zs = zf - 0.08 + ((zt - zf) * 0.3) / (d + 0.2 - back)
      for (let i = 0; i < n; i++) cuts.push(...small(F, u0 + ((u1 - u0) * (i + 0.5)) / n, Math.min(0.5, (u1 - u0) / n / 2 - 0.15), zf - 1.25, zf - 0.3, 2, roof, plaster))
      relief(roof, F, rect(u0, u1, zE - 0.1, zf), 0, cuts)
      for (const [u, s] of [[u0, -1], [u1, 1]]) facing(roof, [at(f, u, zE - 0.1, d), at(f, u, zE - 0.1, back), at(f, u, zt, back), at(f, u, zf, d)], at(f, u + s * 99, zf, d))
      up(roof, [at(f, u0 - 0.12, zf + 0.06, d + 0.2), at(f, u1 + 0.12, zf + 0.06, d + 0.2), at(f, u1 + 0.12, zt + 0.06, back), at(f, u0 - 0.12, zt + 0.06, back)])
      facing(dark, [at(f, u0 - 0.12, zf - 0.08, d + 0.2), at(f, u1 + 0.12, zf - 0.08, d + 0.2), at(f, u1 + 0.12, zf + 0.06, d + 0.2), at(f, u0 - 0.12, zf + 0.06, d + 0.2)], at(f, u0, zf, 99))
      facing(dark, [at(f, u0 + 0.04, zf - 0.08, d + 0.2), at(f, u1 - 0.04, zf - 0.08, d + 0.2), at(f, u1 - 0.04, zs, d - 0.1), at(f, u0 + 0.04, zs, d - 0.1)], at(f, u0, -99, 0))
      for (const [u, s] of [[u0 - 0.12, -1], [u1 + 0.12, 1]]) { facing(roof, [at(f, u, zf - 0.08, d + 0.2), at(f, u, zf + 0.06, d + 0.2), at(f, u, zt + 0.06, back), at(f, u, zt - 0.08, back)], at(f, u + s * 99, zf, d)); facing(roof, [at(f, u, zf - 0.08, d + 0.2), at(f, u, zt - 0.08, back), at(f, u - s * 0.16, zt - 0.08, back), at(f, u - s * 0.16, zf - 0.08, d + 0.2)], at(f, u, -999, d)) }
    }
    const ks = (ZW - zE) / 5.2
    shed(e[0], 8.0, 12.9, 17.0, 18.8, ks, 4); shed(e[0], 15.6, 23.0, 17.1, 18.7, ks, 5)
    shed(e[1], 2.6, 12.6, 16.6, 18.5, (ZW - zE) / 6.4, 6); shed(e[1], 15.4, 19.4, 16.7, 18.6, (ZW - zE) / 6.6, 3)
    for (const u of [1.6, 6.0, 10.6]) shed(e[3], u, u + 2.1, 16.6, 17.8, ks, 2)
  }
  return M
}

const spec = (m: Mats): [Part, MaterialSpec][] => {
  // Floodlit at night: the market front, brightest low down, with the great dormer and a little on the two gables.
  const flood = (p: V3, n: V3) => {
    if (p[1] > -11 - OY - 3) return 0
    if (n[1] < -0.3) return p[2] < 17.3 ? 0.85 - p[2] * 0.02 : 0.55
    return Math.abs(n[0]) > 0.7 && p[2] > 17 ? 0.3 : 0.12
  }
  return [
    [m.stone, { ...finish('schuetting-sandstone', 0xd6c6a9), floodlight: flood }],
    [m.dark, { ...finish('weathered-stone', 0x7f7466), floodlight: (p: V3, n: V3) => flood(p, n) * 0.6 }],
    [m.roof, finish('brown-copper', 0x7b625e)],
    [m.win, PALETTE.window],
    [m.gold, { ...finish('gilding', 0xbb9c5a), floodlight: flood }],
    [m.plaster, finish('render', 0xe6e0d5)],
  ]
}
if (import.meta.main) {
  const id = 'bremen-schuetting'
  save(`models/${id}.glb`, id, spec(build(false)), [OX, OY])
  save(`models/${id}.detail.glb`, id, spec(build(true)), [OX, OY])
}
