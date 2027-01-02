/**
 * Haus der Kultur und Bildung (HKB), Neubrandenburg, Germany: the 1965
 * "Kulturfinger" high-rise on the market square and the low cultural centre
 * joined to it, as rebuilt in the 2010s with the big flat canopy.
 *
 *   bun generators/neubrandenburg-haus-der-kultur-und-bildung.ts
 *
 * Frame: x east, y north, z up, metres; bearing 0; anchor 53.558080, 13.260349.
 * z = 0 is the lowest map terrain under the footprint (the street west of the
 * shop block), about 18.35 m above sea level, so z = DOM1 height - 18.35. The
 * square in front of the tower is at z 0.6, the terrace of the HKB at 1.25.
 *
 * One building: OSM ways 110528605 (tower), 110528600 (link, shares an edge
 * with the tower and with the foyer), 110528603 (foyer, hall, east wing),
 * 110528608 (shop block, shares a wall with the hall), 1534422974 (canopy, the
 * same roof as the hall's). Nothing stands free, so all five are here.
 *
 * Sources
 * - OpenStreetMap (ODbL): outlines.
 * - (c) GeoBasis-DE/M-V, DOM1/DGM1 1 m surface and ground model and 20 cm
 *   orthophoto DOP (geodaten-mv.de WCS/WMS): every roof height, plant rooms,
 *   roof lights, the folded round roof, the hip lines of the hall roof.
 * - Wikimedia Commons, all evidence:
 *   "Haus der Kultur und Bildung Neubrandenburg(c)Dorfmueller Klier.jpg",
 *     Dorfmueller Klier, CC BY-SA 4.0 (south front after the rebuild: main source)
 *   "Neubrandenburg Kulturfinger.JPG", Anaconda74, CC0, 2018 (tower from the south-east)
 *   "Neubrandenburg-kulturfinger.jpg" and "Neubrandenburg-marktplatz.jpg",
 *     Mboesch, CC BY-SA 4.0, 2016 (lattice front; canopy)
 *   "Neubrandenburg Marktplatz panorama 2016.jpg", Soeren from Neustadt-Glewe, CC BY-SA 2.0
 *   "Neubrandenburg HKB-Turm Sanierung 2012.jpg", LasseG, CC0 (east wing)
 *   "20030708250DR Neubrandenburg Hochhaus der Kultur und Bildung.jpg",
 *     Joerg Blobelt, CC BY-SA 4.0 (lattice, storey count)
 *   Bundesarchiv, CC BY-SA 3.0 de, massing only: Bild 183-N0912-0301 (Horst
 *     Sturm, 1974: north front, folded roof), 183-N0417-0029 (Benno Bartocha,
 *     1974: blind brick west wall), 183-1982-0623-019 (Benno Bartocha, 1982:
 *     closed east end), 183-G1230-0004-001 (Thomas Lehmann, 1968: at night)
 *
 * Measured: plan (OSM), heights (DOM1); storey height 3.29 m, bays, columns,
 * glazing lines and letter sizes scaled from the Dorfmueller Klier photo.
 * Estimated: colours; the ground-floor room under the tower; the east wing's
 * window heights; depth of the lattice ribs (about 0.3 m).
 * Simplified: in the low model two storeys make one window group and the
 * lattice is drawn at twice its pitch; the detail model has all 14 storeys.
 * Not shown by any photo since the rebuild, so left plain: the hall's upper east wall, the north and west
 * walls. Left out: the tenants' shop and cafe signs, awnings, planters, the
 * terrace steps (the map's terrain already stands at terrace height).
 * Lettering: the rooftop Nordkurier sign (the tower's skyline), TURMCAFE, HKB
 * and the building's own name; only the first is in the low model.
 */
import { writeFileSync } from 'node:fs'
import { Part, writeGlb, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { Pen, strokes, type Pt } from './lettering'

type Wall = (u: number, z: number, w: number) => V3
const S = (y: number): Wall => (u, z, w) => [u, y - w, z]
const E = (x: number): Wall => (u, z, w) => [x + w, u, z]
const N = (y: number): Wall => (u, z, w) => [-u, y + w, z] // u = -x
const W = (x: number): Wall => (u, z, w) => [x - w, -u, z] // u = -y

function build(detail: boolean) {
  const stone = new Part(), white = new Part(), brick = new Part(), dark = new Part(), roof = new Part(), win = new Part()

  const box = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, o: { top?: Part; bottom?: boolean } = {}) => {
    const r = (z: number): V3[] => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]
    p.loft([r(z0), r(z1)])
    ;(o.top ?? p).cap(r(z1), true)
    if (o.bottom) p.cap(r(z0), false)
  }
  const panel = (p: Part, f: Wall, u0: number, u1: number, z0: number, z1: number, w = 0.07) =>
    p.quad(f(u0, z0, w), f(u1, z0, w), f(u1, z1, w), f(u0, z1, w))
  /** A raised strip: front and four sides. */
  const bar = (p: Part, f: Wall, u0: number, u1: number, z0: number, z1: number, w1: number, w0 = 0) => {
    p.quad(f(u0, z0, w1), f(u1, z0, w1), f(u1, z1, w1), f(u0, z1, w1))
    p.quad(f(u0, z0, w0), f(u1, z0, w0), f(u1, z0, w1), f(u0, z0, w1))
    p.quad(f(u0, z1, w1), f(u1, z1, w1), f(u1, z1, w0), f(u0, z1, w0))
    p.quad(f(u0, z0, w0), f(u0, z0, w1), f(u0, z1, w1), f(u0, z1, w0))
    p.quad(f(u1, z0, w1), f(u1, z0, w0), f(u1, z1, w0), f(u1, z1, w1))
  }
  /** Flat roof behind a low parapet, over a box whose walls stop at z1. */
  const flatRoof = (wall: Part, x0: number, x1: number, y0: number, y1: number, z: number, z1: number, t = 0.35) => {
    const o = (h: number): V3[] => [[x0, y0, h], [x1, y0, h], [x1, y1, h], [x0, y1, h]]
    const i = (h: number): V3[] => [[x0 + t, y0 + t, h], [x1 - t, y0 + t, h], [x1 - t, y1 - t, h], [x0 + t, y1 - t, h]]
    wall.loft([i(z).reverse(), i(z1).reverse()])
    for (let k = 0; k < 4; k++) { const l = (k + 1) % 4; white.quad(i(z1)[k], o(z1)[k], o(z1)[l], i(z1)[l]) }
    roof.cap(i(z), true)
  }
  const open = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) =>
    p.loft([[[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]]])

  // ---------------------------------------------------------------- tower
  const TX0 = 25.2, TC = 31.1, TX1 = 42, TY0 = -43, TY1 = -34.8, ST = 3.29
  const C0 = 4.85, TOP = 52.1
  // stair core: pebble-faced concrete, a little above the office slab
  box(stone, TX0, TC, TY0, TY1, 0, 55.6, { top: roof })
  if (detail) for (const f of [S(TY0), N(TY1)]) { // storey-high courses of the facing
    const s = f(1, 0, 0)[0] > 0 ? 1 : -1, a = s > 0 ? TX0 : -TC, b = s > 0 ? TC : -TX0
    for (let k = 0; k < 16; k++) bar(stone, f, a, b, C0 + k * ST + 0.08, Math.min(55.6, C0 + (k + 1) * ST - 0.08), 0.09)
  }
  // office part: white frame, dark green spandrels, window bands
  const CY0 = TY0 - 0.3, CY1 = TY1 + 0.3
  box(white, TC, TX1, CY0, CY1, 4.15, TOP, { top: roof, bottom: true })
  bar(stone, E(TX1), CY0 + 0.15, CY1 - 0.15, C0 - 0.1, TOP + 0.15, 0.14) // closed east end
  if (detail) for (let k = 1; k < 14; k += 1) bar(stone, E(TX1), CY0 + 0.15, CY1 - 0.15, C0 + k * ST + 0.06, C0 + (k + 1) * ST - 0.06, 0.2, 0.14)
  for (const [f, s] of [[S(CY0), 1], [N(CY1), -1]] as [Wall, number][]) {
    const U0 = s > 0 ? TC + 0.12 : -TX1 + 0.12, U1 = s > 0 ? TX1 - 0.12 : -TC - 0.12
    bar(white, f, U0 - 0.12, U1 + 0.12, 4.15, 4.7, 0.2) // pale lip over the open ground floor
    const bays = detail ? 6 : 3, rows = detail ? 14 : 7, h = detail ? ST : 2 * ST
    const sp = detail ? 1.07 : 2.0, g = detail ? 0.22 : 0.42, bw = (U1 - U0) / bays
    for (let k = 0; k <= rows; k++) for (let b = 0; b < bays; b++) {
      const u0 = U0 + b * bw + g / 2, u1 = U0 + (b + 1) * bw - g / 2, z = C0 + k * h + 0.1
      const last = k === rows
      panel(dark, f, u0, u1, z, last ? z + 0.95 : z + sp)
      if (last) continue
      if (detail) { // two lights either side of a broad mullion
        const m = (u0 + u1) / 2
        if (s > 0 && k === 12 && b > 0 && b < 5) { panel(win, f, u0, u1, z + sp + g, z + h - g); continue } // behind TURMCAFE: plain lights, so it reads
        panel(win, f, u0, m - 0.13, z + sp + g, z + h - g)
        panel(win, f, m + 0.13, u1, z + sp + g, z + h - g)
      } else panel(win, f, u0, u1, z + sp + g, z + h - g)
    }
    if (detail) {
      for (let b = 0; b <= bays; b++) { const u = U0 + b * bw; bar(white, f, Math.max(U0 - 0.12, u - 0.09), Math.min(U1 + 0.12, u + 0.09), C0 - 0.1, TOP, 0.24) }
      for (let k = 0; k <= rows; k++) bar(white, f, U0, U1, C0 + k * h - 0.1, C0 + k * h + 0.07, 0.17)
    }
  }
  // roof terrace under a projecting dark slab on posts
  box(dark, TC, 33.8, -41.6, -36.2, TOP, 53.85)
  const SL = { x0: TC - 0.25, x1: TX1 + 0.45, y0: CY0 - 0.35, y1: CY1 + 0.35 }
  open(dark, SL.x0, SL.x1, SL.y0, SL.y1, 53.85, 54.8)
  roof.cap([[SL.x0, SL.y0, 54.8], [SL.x1, SL.y0, 54.8], [SL.x1, SL.y1, 54.8], [SL.x0, SL.y1, 54.8]], true)
  white.cap([[SL.x0, SL.y0, 53.85], [SL.x1, SL.y0, 53.85], [SL.x1, SL.y1, 53.85], [SL.x0, SL.y1, 53.85]], false)
  for (const x of [34.4, 37.9, 41.4]) for (const y of [CY0 + 0.45, CY1 - 0.45]) box(white, x - 0.13, x + 0.13, y - 0.13, y + 0.13, TOP, 53.85)
  if (detail) { // fascia in folded sheets; parapet rail
    for (const [f, a, b] of [[S(SL.y0), SL.x0, SL.x1], [N(SL.y1), -SL.x1, -SL.x0], [E(SL.x1), SL.y0, SL.y1]] as [Wall, number, number][]) {
      const n = Math.round((b - a) / 0.96), d = (b - a) / n
      for (let i = 0; i < n; i++) bar(dark, f, a + i * d + 0.05, a + (i + 1) * d - 0.05, 53.95, 54.72, 0.06)
    }
    for (const y of [CY0 + 0.12, CY1 - 0.12]) {
      box(white, TC, TX1, y - 0.05, y + 0.05, 52.55, 52.65, { bottom: true })
      for (let i = 1; i <= 6; i++) box(white, TC + i * 1.8 - 0.05, TC + i * 1.8 + 0.05, y - 0.05, y + 0.05, TOP, 52.55)
    }
    box(white, TX1 - 0.17, TX1 - 0.07, CY0 + 0.12, CY1 - 0.12, 52.55, 52.65, { bottom: true })
  }

  // west face: white lattice over window bands, on a dark granite base
  const L = W(TX0), LU0 = -TY1, LU1 = -TY0, LC = (LU0 + LU1) / 2, LZ0 = C0 - 0.05, LZ1 = C0 + 15 * ST
  bar(dark, L, LU0 + 0.02, LU1 - 0.02, 0, LZ0, 0.1)
  bar(white, L, LU0 + 0.02, LU1 - 0.02, LZ0, LZ1, 0.06)
  {
    const q = detail ? 1 : 2, pitch = detail ? 1.62 : 2.7, H = ST * q, hw = detail ? 2.95 : 2.9
    for (let k = 0; k < 14 / q; k++) {
      const z = C0 + k * H
      panel(win, L, LC - hw, LC + hw, z + 0.6 * q, z + H - 0.32 * q, 0.13)
      if (detail) { // posts and transom of the windows behind the lattice
        for (let i = -3; i <= 3; i++) bar(white, L, LC + i * 0.81 - 0.07, LC + i * 0.81 + 0.07, z + 0.6, z + H - 0.32, 0.2, 0.06)
        bar(white, L, LC - hw, LC + hw, z + 1.72, z + 1.86, 0.2, 0.06)
      }
    }
    if (detail) for (const z of [C0 + 14 * ST + 0.65, C0 + 14 * ST + 1.95]) panel(win, L, LU1 - 1.75, LU1 - 1.25, z, z + 0.85, 0.13)
    // crossing ribs, node on every half pitch
    const uA = LU0 + 0.22, uB = LU1 - 0.22, zA = LZ0 + 0.14, zB = LZ1 - 0.14, sl = H / pitch
    const zn = C0 + H - 0.3 * q, paths: Pt[][] = []
    for (const s of [1, -1]) for (let n = -8; n < 70; n++) {
      const at = (u: number) => zn + (n - 6) * H + s * sl * (u - LC)
      let a = uA, b = uB
      const ua = LC + (zA - zn - (n - 6) * H) / (s * sl), ub = LC + (zB - zn - (n - 6) * H) / (s * sl)
      a = Math.max(a, Math.min(ua, ub)); b = Math.min(b, Math.max(ua, ub))
      if (b - a > 0.15) paths.push([[a, at(a)], [b, at(b)]])
    }
    strokes(white, paths, { width: detail ? 0.22 : 0.42, depth: detail ? 0.28 : 0.26, place: (u, v, w) => L(u, v, 0.05 + w) })
    for (const u of [LU0 + 0.02, LU1 - 0.24]) bar(white, L, u, u + 0.22, LZ0, LZ1, 0.34, 0.05) // frame
    for (const z of [LZ0, LZ1 - 0.2]) bar(white, L, LU0 + 0.24, LU1 - 0.24, z, z + 0.2, 0.34, 0.05)
  }

  // open ground floor: granite pillars in front of and behind a set-back room
  for (const x of [34.05, 37.6, 41.2]) for (const [a, b] of [[CY0 + 0.1, CY0 + 1.2], [CY1 - 1.2, CY1 - 0.1]]) box(dark, x, x + 0.7, a, b, 0, 4.15)
  box(dark, 34.75, 40.9, -40.7, -37.1, 0, 2.05, { top: dark })
  box(win, 34.75, 40.1, -40.55, -37.25, 2.05, 4.15)
  box(brick, 40.1, 40.9, -40.7, -37.1, 2.05, 4.15)
  if (detail) for (const f of [S(-40.55), N(-37.25)]) {
    const s = f(1, 0, 0)[0] > 0 ? 1 : -1
    for (const x of [34.9, 37.4, 39.95]) bar(dark, f, s * x - 0.12, s * x + 0.12, 2.05, 4.15, 0.1)
  }
  bar(dark, E(TC), CY0 + 0.35, CY1 - 0.35, 0, 4.14, 0.08)
  if (detail) { panel(win, E(TC), -40.9, -38.9, 0.75, 3.1, 0.16); bar(dark, E(TC), -39.96, -39.84, 0.75, 3.1, 0.24); bar(dark, E(TC), -41, -38.8, 3.1, 3.25, 0.24) }

  // aerials on the core and slab
  const mast = (x: number, y: number, z0: number, z1: number, r: number) => box(white, x - r, x + r, y - r, y + r, z0, z1)
  for (const [x, y] of [[25.9, -42.4], [26, -35.6]]) {
    mast(x, y, 55.6, 58, 0.09)
    if (detail) { for (const d of [-0.35, 0.35]) { box(white, x + d - 0.13, x + d + 0.13, y - 0.12, y + 0.12, 56.5, 58.2, { bottom: true }); box(white, x - 0.35, x + 0.35, y - 0.05, y + 0.05, 57.1 + d * 0.5, 57.2 + d * 0.5, { bottom: true }) } }
    else box(white, x - 0.4, x + 0.4, y - 0.15, y + 0.15, 56.5, 58.2, { bottom: true })
  }
  mast(29.6, -41.6, 55.6, 59, detail ? 0.07 : 0.11)
  if (detail) { mast(41.6, -42.6, 54.8, 56.9, 0.06); box(white, 41.75, 41.95, -42.7, -42.5, 55.5, 56.9, { bottom: true }); box(white, 41.6, 41.8, -42.65, -42.55, 56, 56.15, { bottom: true }); mast(26, -39, 55.6, 57.4, 0.07) }

  // ------------------------------------------------ Nordkurier rooftop sign
  {
    const n = detail ? 6 : 3, k = detail ? 1.43 : 1.48, word = new Pen()
    let u = 0
    const bowl = (p: Pen, c: Pt, rx: number, ry: number) => p.circle(c, rx, ry, detail ? 14 : 10)
    const R = (p: Pen) => p.moveTo([0.1, 0]).lineTo([0.1, 0.74]).moveTo([0.1, 0.4]).quadTo([0.14, 0.66], [0.42, 0.64], n)
    const glyph: [number, (p: Pen) => void][] = [
      [0.98, (p) => { p.moveTo([0.1, 0]).lineTo([0.1, 1]).moveTo([0.12, 0.92]).lineTo([0.7, 0.08]).moveTo([0.72, 0]).lineTo([0.72, 1]) }],
      [0.82, (p) => { bowl(p, [0.36, 0.36], 0.28, 0.28) }],
      [0.6, (p) => { R(p) }],
      [0.86, (p) => { bowl(p, [0.35, 0.36], 0.27, 0.28); p.moveTo([0.64, 0]).lineTo([0.64, 1.05]) }],
      [0.78, (p) => { p.moveTo([0.1, 0]).lineTo([0.1, 1.05]).moveTo([0.6, 0.74]).lineTo([0.2, 0.38]).lineTo([0.62, 0]) }],
      [0.82, (p) => { p.moveTo([0.1, 0.74]).lineTo([0.1, 0.3]).quadTo([0.12, 0.08], [0.34, 0.08], n).quadTo([0.56, 0.1], [0.6, 0.3], n).moveTo([0.62, 0]).lineTo([0.62, 0.74]) }],
      [0.6, (p) => { R(p) }],
      [0.36, (p) => { p.moveTo([0.12, 0]).lineTo([0.12, 0.74]) }],
      [0.8, (p) => { p.moveTo([0.1, 0.38]).lineTo([0.62, 0.38]).quadTo([0.6, 0.64], [0.36, 0.65], n).quadTo([0.1, 0.62], [0.09, 0.36], n).quadTo([0.1, 0.08], [0.38, 0.08], n).lineTo([0.6, 0.12]) }],
      [0.5, (p) => { R(p) }],
    ]
    let iu = 0
    glyph.forEach(([adv, draw], i) => { const p = new Pen(); draw(p); word.add(p, u); if (i === 7) iu = u; u += adv })
    const x0 = 36.75 - (u * k) / 2, y = SL.y0 + 0.35, z0 = 54.95
    strokes(dark, word.paths, { width: detail ? 0.19 : 0.17, depth: 0.35 / k, back: true, place: (a, v, w) => [x0 + a * k, y - w * k, z0 + v * k] })
    box(dark, x0, x0 + u * k - 0.2, y + 0.02, y + 0.14, 54.8, 55.0)
    if (detail) { // the striped sail over the dotless i
      const sx = x0 + iu * k - 1.0
      for (let i = 0; i < 3; i++) box(white, sx + [0.55, 0.2, 0][i], sx + 1.5, y - 0.25, y - 0.05, 56.2 + i * 0.28, 56.38 + i * 0.28, { bottom: true })
      box(white, sx + 1.3, sx + 1.42, y - 0.2, y - 0.1, 55.95, 56.2)
    }
  }

  // ------------------------------------------------ hall and canopy roof
  const HX0 = -19.4, HX1 = 12.7, HY1 = 42.5
  open(brick, HX0, HX1, -19.6, HY1, 0, 13.45)
  const RX0 = -19.4, RX1 = 13.4, RY0 = -43.2, RY1 = 42.9, RS = 13.45, RF = 14.15, RD = 15.8
  const ring = (z: number, d = 0): V3[] => [[RX0 + d, RY0 + d, z], [RX1 - d, RY0 + d, z], [RX1 - d, RY1 - d, z], [RX0 + d, RY1 - d, z]]
  // soffit: the canopy, and the narrow eaves past the hall's east and north walls
  for (const [x0, x1, y0, y1] of [[RX0, RX1, RY0, -19.6], [HX1, RX1, -19.6, RY1], [RX0, HX1, HY1, RY1]]) white.cap([[x0, y0, RS], [x1, y0, RS], [x1, y1, RS], [x0, y1, RS]], false)
  dark.loft([ring(RS, 0), ring(RS + 0.16, 0)])
  for (const [a, b] of [[ring(RS + 0.16), ring(RS + 0.16, -0.12)]]) for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; white.quad(a[j], a[i], b[i], b[j]) }
  white.loft([ring(RS + 0.16, -0.12), ring(RF - 0.12, -0.12), ring(RF, 0)])
  const e = ring(RF), hw = (RX1 - RX0) / 2, rx = RX0 + hw, g0: V3 = [rx, RY0 + hw, RD], g1: V3 = [rx, RY1 - hw, RD]
  white.tri(e[0], e[1], g0); white.quad(e[1], e[2], g1, g0); white.tri(e[2], e[3], g1); white.quad(e[3], e[0], g0, g1)
  const slope = (x: number) => RF + (RD - RF) * (1 - Math.abs(x - rx) / hw)
  // roof light along the west slope, over the hall's edge
  {
    const n = detail ? 10 : 5, a = -20.0 + 0.9, b = -16.6, Y0 = -16.6, Y1 = 31.2, d = (Y1 - Y0) / n, G = detail ? 0.16 : 0.35
    const P = (x: number, y: number, h: number): V3 => [x, y, slope(x) + h]
    for (let i = 0; i < n; i++) {
      const y0 = Y0 + i * d + G, y1 = Y0 + (i + 1) * d - G
      const r0 = [P(a, y0, -0.02), P(b, y0, -0.02), P(b, y1, -0.02), P(a, y1, -0.02)], r1 = [P(a, y0, 0.14), P(b, y0, 0.14), P(b, y1, 0.14), P(a, y1, 0.14)]
      dark.loft([r0, r1]); dark.cap(r1, true)
    }
  }
  if (detail) {
    for (const [x, y] of [[-6.2, 36.6], [-6.2, 24], [-6.2, 13], [-6.4, 2.2], [9.6, 36.8]]) box(roof, x - 0.7, x + 0.7, y - 0.6, y + 0.6, slope(x) - 0.2, slope(x) + 0.75)
    for (const [a, b] of [[e[0], g0], [e[1], g0], [e[2], g1], [e[3], g1], [g0, g1]] as [V3, V3][]) { // hip and ridge caps
      const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), nx = -dy / l * 0.16, ny = dx / l * 0.16, t = 0.09
      const A: V3 = [a[0], a[1], a[2] - 0.03], B: V3 = [b[0], b[1], b[2] - 0.03]
      const q = (p: V3, s: number, h: number): V3 => [p[0] + nx * s, p[1] + ny * s, p[2] + h]
      white.quad(q(A, -1, 0), q(B, -1, 0), q(B, 0, t + 0.03), q(A, 0, t + 0.03)); white.quad(q(A, 0, t + 0.03), q(B, 0, t + 0.03), q(B, 1, 0), q(A, 1, 0))
    }
    for (const y of [-40.7, -32.4]) for (let i = 0; i < 8; i++) { const x = -17.6 + i * 4.15; win.cap([[x - 0.2, y - 0.2, RS - 0.07], [x + 0.2, y - 0.2, RS - 0.07], [x + 0.2, y + 0.2, RS - 0.07], [x - 0.2, y + 0.2, RS - 0.07]], false) }
  }
  // clerestory above the foyer, under the canopy
  const cl = S(-19.6)
  {
    const a = HX0 + 0.3, b = HX1 - 0.15, n = detail ? 16 : 6, d = (b - a) / n, G = detail ? 0.07 : 0.2
    bar(dark, cl, a, b, 9.15, 13.44, 0.06)
    for (let i = 0; i < n; i++) panel(win, cl, a + i * d + G, a + (i + 1) * d - G, 9.5, 13.2, 0.13)
    if (detail) for (let i = 0; i <= n; i++) bar(dark, cl, a + i * d - 0.06, a + i * d + 0.06, 9.2, 13.4, 0.2)
  }
  // five slender columns
  for (let i = 0; i < 5; i++) {
    const x = -12.3 + 4.7 * i, n = detail ? 14 : 8, r = detail ? 0.21 : 0.26
    const c = (z: number): V3[] => Array.from({ length: n }, (_: unknown, j: number): V3 => { const t = 2 * Math.PI * j / n; return [x + r * Math.cos(t), -36.4 + r * Math.sin(t), z] })
    roof.loft([c(0), c(RS)])
  }

  // ---------------------------------------------------------------- foyer
  const FX0 = -19.3, FX1 = 38.3, FY0 = -27.9, FY1 = -15.5, FT = 9.45
  open(stone, FX0, FX1, FY0, FY1, 0, FT)
  flatRoof(stone, FX0, FX1, FY0, FY1, 9.2, FT)
  /** Glazed front: lower lights, dark band, tall lights. */
  const glazed = (f: Wall, a: number, b: number, n: number, rows: [Part, number, number][], G: number, mull: number, w = 0.07) => {
    const d = (b - a) / n
    for (let i = 0; i < n; i++) for (const [p, z0, z1] of rows) panel(p, f, a + i * d + G, a + (i + 1) * d - G, z0, z1, w)
    if (mull) for (let i = 0; i <= n; i++) bar(white, f, a + i * d - mull / 2, a + i * d + mull / 2, 0, rows[rows.length - 1][2], w + 0.11)
  }
  {
    const f = S(FY0), a = -19.3, b = FX1 - 0.2, n = detail ? 31 : 12
    glazed(f, a, b, n, [[win, 1.3, 3.62], [dark, 3.72, 4.55], [win, 4.65, 7.5]], detail ? 0.04 : 0.17, detail ? 0.1 : 0)
    if (detail) for (const z of [3.62, 4.55, 7.5]) bar(white, f, a, b, z, z + 0.1, 0.13)
    for (const x of [-9.86, 4.06]) { // the two double doors
      if (detail) {
        bar(roof, f, x - 1.5, x + 1.5, 3.5, 3.9, 0.45)
        for (const u of [x - 1.5, x - 0.08, x + 1.34]) bar(roof, f, u, u + 0.16, 0, 3.5, 0.45)
        for (const u of [x - 1.34, x + 0.08]) { panel(win, f, u, u + 1.26, 1.2, 3.5, 0.28); bar(roof, f, u, u + 1.26, 0.1, 1.35, 0.38); bar(roof, f, u, u + 1.26, 2.1, 2.2, 0.4) }
      } else { bar(roof, f, x - 1.7, x + 1.7, 1.1, 3.95, 0.3); panel(win, f, x - 1.35, x - 0.15, 1.1, 3.55, 0.37); panel(win, f, x + 0.15, x + 1.35, 1.1, 3.55, 0.37) }
    }
    bar(stone, f, a - 0.1, FX1, 7.65, FT - 0.06, 0.25)
  }
  // ribbed east end of the foyer, on the street
  {
    const f = E(FX1), n = detail ? 20 : 6, d = (FY1 - FY0) / n
    for (let i = 0; i < n; i++) bar(white, f, FY0 + i * d + d * 0.25, FY0 + i * d + d * 0.75, 0.9, 7.45, 0.18)
    bar(dark, f, FY0, FY1, 0, 0.9, 0.2)
    bar(stone, f, FY0, FY1, 7.65, FT - 0.06, 0.25)
  }
  // link to the tower
  box(dark, 27.1, 31.1, TY1, FY0, 0, 4.3, { top: roof })
  for (const f of [W(27.1)]) { glazed(f, 28.6, 34.1, detail ? 3 : 2, [[win, 1.3, 3.6]], 0.15, 0) }

  // ------------------------------------------------ east wing
  const EY1 = 25.1, ET = 6.45
  open(brick, HX1 - 0.3, FX1, FY1, EY1, 0, ET)
  flatRoof(stone, HX1 - 0.3, FX1, FY1, EY1, 6.2, ET)
  {
    const f = E(FX1), n = detail ? 22 : 9
    bar(white, f, FY1, EY1, 0, 4.95, 0.06)
    glazed(f, FY1 + 0.2, EY1 - 0.3, n, [[win, 1.05, 4.85]], detail ? 0.1 : 0.4, detail ? 0.16 : 0, 0.13)
    bar(stone, f, FY1, EY1, 4.95, ET - 0.06, 0.2)
    panel(dark, f, FY1, EY1, 0, 0.9, 0.13)
    const q = N(EY1); bar(stone, q, -FX1, -HX1, 4.95, ET - 0.06, 0.2)
  }
  box(stone, 18.2, 33.2, FY1 - 0.3, 10, 6.1, 7.95, { top: roof })
  for (const x of [22.3, 28.2]) for (const y of [8, 1.1, -6.2]) {
    box(white, x - 0.75, x + 0.75, y - 1, y + 1, 7.95, 8.35)
    dark.cap([[x - 0.6, y - 0.85, 8.42], [x + 0.6, y - 0.85, 8.42], [x + 0.6, y + 0.85, 8.42], [x - 0.6, y + 0.85, 8.42]], true)
    dark.loft([[[x - 0.6, y - 0.85, 8.35], [x + 0.6, y - 0.85, 8.35], [x + 0.6, y + 0.85, 8.35], [x - 0.6, y + 0.85, 8.35]], [[x - 0.6, y - 0.85, 8.42], [x + 0.6, y - 0.85, 8.42], [x + 0.6, y + 0.85, 8.42], [x - 0.6, y + 0.85, 8.42]]])
  }
  if (detail) {
    for (const y of [-12.8, -9.3, -5.8, -2.3]) { box(white, 14.2, 16, y - 1.2, y + 1.2, 6.1, 7.6); dark.cap([[14.5, y - 0.9, 7.67], [15.7, y - 0.9, 7.67], [15.7, y + 0.9, 7.67], [14.5, y + 0.9, 7.67]], true); dark.loft([[[14.5, y - 0.9, 7.6], [15.7, y - 0.9, 7.6], [15.7, y + 0.9, 7.6], [14.5, y + 0.9, 7.6]], [[14.5, y - 0.9, 7.67], [15.7, y - 0.9, 7.67], [15.7, y + 0.9, 7.67], [14.5, y + 0.9, 7.67]]]) }
    box(roof, 17.4, 21.6, -19.4, -17.8, 9.2, 10.5)
    box(white, 31.6, 33, -18.6, -17.2, 9.2, 9.7)
  }
  // the round room with its folded roof
  {
    const c: Pt = [28, 17], R = 5.2, folds = 12, n = folds * 2
    const at = (i: number, r: number, z: number): V3 => { const t = Math.PI * 2 * i / n; return [c[0] + r * Math.cos(t), c[1] + r * Math.sin(t), z] }
    const hi = 9.55, lo = 8.45, mid: V3 = [c[0], c[1], 9.2]
    for (let i = 0; i < n; i++) {
      const j = i + 1, zi = i % 2 ? hi : lo, zj = j % 2 ? hi : lo
      white.quad(at(i, R - 0.5, 6.1), at(j, R - 0.5, 6.1), at(j, R - 0.5, lo - 0.1), at(i, R - 0.5, lo - 0.1))
      win.quad(at(i, R - 0.42, lo - 0.1), at(j, R - 0.42, lo - 0.1), at(j, R - 0.42, zj - 0.05), at(i, R - 0.42, zi - 0.05))
      white.quad(at(j, R - 0.5, lo - 0.1), at(j, R - 0.42, lo - 0.1), at(i, R - 0.42, lo - 0.1), at(i, R - 0.5, lo - 0.1))
      roof.tri(mid, at(i, R, zi), at(j, R, zj))
      roof.quad(at(i, R, zi - 0.16), at(j, R, zj - 0.16), at(j, R, zj), at(i, R, zi)) // eave edge
      roof.quad(at(j, R, zj - 0.16), at(i, R, zi - 0.16), at(i, R - 0.5, zi - 0.16), at(j, R - 0.5, zj - 0.16))
    }
  }

  // ------------------------------------------------ shop block
  const BX0 = -41.7, BX1 = -19.5, BY0 = -33.1, BY1 = 32.6, BT = 13.35
  open(brick, BX0, BX1, BY0, BY1, 0, BT)
  flatRoof(brick, BX0, BX1, BY0, BY1, 12.95, BT)
  {
    const f = S(BY0), a = BX0 + 0.65, b = BX1 - 0.6, n = detail ? 12 : 6
    glazed(f, a, b, n, [[win, 1.3, 3.5], [dark, 3.62, 4.5], [win, 4.65, 7.4], [dark, 7.55, 8.5], [win, 8.65, 11.45]], detail ? 0.04 : 0.17, detail ? 0.1 : 0, 0.13)
    if (detail) {
      for (const z of [4.52, 7.42, 8.52, 11.45]) bar(white, f, a, b, z, z + 0.12, 0.2)
      bar(dark, f, a + 0.06, b - 0.06, 3.5, 4.52, 0.28) // the band with the building's name
      for (let i = 1; i < n - 1; i += 2) bar(white, f, a + (i + 1) * (b - a) / n - 0.18, a + (i + 1) * (b - a) / n + 0.18, 0, 3.5, 0.26)
    }
    bar(stone, f, a, b, 11.62, BT - 0.05, 0.16)
    bar(white, f, a, b, 0, 11.62, 0.06)
    panel(dark, f, a, b, 0, 1.15, 0.13)
    for (const [u0, u1] of [[BX0, a], [b, BX1]]) bar(brick, f, u0, u1, 0, BT - 0.02, 0.3)
  }
  box(white, -34.4, -23.4, -9.3, 17.2, 12.9, 15.75, { top: roof })
  const unit = (x0: number, x1: number, y0: number, y1: number, z1: number, cols: number, rows: number) => {
    box(white, x0, x1, y0, y1, 12.9, z1)
    if (!detail) return
    const dx = (x1 - x0) / cols, dy = (y1 - y0) / rows
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
      const cx = x0 + (i + 0.5) * dx, cy = y0 + (j + 0.5) * dy, r = Math.min(dx, dy) * 0.36
      const o = (z: number): V3[] => Array.from({ length: 8 }, (_: unknown, k: number): V3 => [cx + r * Math.cos(k * Math.PI / 4), cy + r * Math.sin(k * Math.PI / 4), z])
      dark.loft([o(z1), o(z1 + 0.1)]); dark.cap(o(z1 + 0.1), true)
    }
  }
  unit(-38.6, -36.2, 2.2, 14, 14.5, 2, 6)
  unit(-22.6, -20.9, -5.3, 16.3, 14.3, 1, 11)
  for (const [px, py] of detail ? [[208, 385], [236, 415], [292, 378], [202, 657], [230, 668], [235, 765], [307, 765], [271, 790], [328, 792]] : [[208, 385], [292, 378], [235, 765], [307, 765]]) {
    const x = (px - 600) * 0.125 + 10.4, y = (600 - py) * 0.125 + 2.2
    if (x > -35 && x < -23 && y > -9.5 && y < 17.5) continue
    box(white, x - 0.75, x + 0.75, y - 0.75, y + 0.75, 12.9, 13.5)
    dark.cap([[x - 0.55, y - 0.55, 13.57], [x + 0.55, y - 0.55, 13.57], [x + 0.55, y + 0.55, 13.57], [x - 0.55, y + 0.55, 13.57]], true)
    const q = (z: number): V3[] => [[x - 0.55, y - 0.55, z], [x + 0.55, y - 0.55, z], [x + 0.55, y + 0.55, z], [x - 0.55, y + 0.55, z]]
    dark.loft([q(13.5), q(13.57)])
  }

  // ------------------------------------------------ lettering (detail)
  if (detail) {
    type G = [number, (p: Pen) => void]
    const caps: Record<string, G> = {
      ' ': [0.45, () => {}],
      A: [0.82, (p) => { p.moveTo([0, 0]).lineTo([0.33, 0.97]).lineTo([0.66, 0]).moveTo([0.13, 0.32]).lineTo([0.53, 0.32]) }],
      B: [0.72, (p) => { p.moveTo([0.06, 0.5]).lineTo([0.3, 0.5]).quadTo([0.52, 0.52], [0.5, 0.74]).quadTo([0.5, 0.96], [0.28, 0.96]).lineTo([0.06, 0.96]).lineTo([0.06, 0.04]).lineTo([0.32, 0.04]).quadTo([0.57, 0.04], [0.57, 0.28]).quadTo([0.56, 0.5], [0.3, 0.5]) }],
      C: [0.8, (p) => { p.moveTo([0.66, 0.88]).quadTo([0.45, 1.0], [0.26, 0.9]).quadTo([0.05, 0.76], [0.05, 0.5]).quadTo([0.05, 0.2], [0.26, 0.08]).quadTo([0.46, 0], [0.66, 0.12]) }],
      D: [0.84, (p) => { p.moveTo([0.06, 0.04]).lineTo([0.28, 0.04]).quadTo([0.68, 0.06], [0.68, 0.5]).quadTo([0.68, 0.94], [0.28, 0.96]).lineTo([0.06, 0.96]).lineTo([0.06, 0.04]) }],
      E: [0.66, (p) => { p.moveTo([0.52, 0.96]).lineTo([0.06, 0.96]).lineTo([0.06, 0.04]).lineTo([0.54, 0.04]).moveTo([0.06, 0.5]).lineTo([0.46, 0.5]) }],
      F: [0.64, (p) => { p.moveTo([0.52, 0.96]).lineTo([0.06, 0.96]).lineTo([0.06, 0]).moveTo([0.06, 0.5]).lineTo([0.46, 0.5]) }],
      G: [0.84, (p) => { p.moveTo([0.66, 0.88]).quadTo([0.45, 1.0], [0.26, 0.9]).quadTo([0.05, 0.76], [0.05, 0.5]).quadTo([0.05, 0.2], [0.26, 0.08]).quadTo([0.48, 0], [0.66, 0.12]).lineTo([0.66, 0.46]).lineTo([0.44, 0.46]) }],
      H: [0.82, (p) => { p.moveTo([0.06, 0]).lineTo([0.06, 1]).moveTo([0.66, 0]).lineTo([0.66, 1]).moveTo([0.06, 0.5]).lineTo([0.66, 0.5]) }],
      I: [0.28, (p) => { p.moveTo([0.06, 0]).lineTo([0.06, 1]) }],
      K: [0.76, (p) => { p.moveTo([0.06, 0]).lineTo([0.06, 1]).moveTo([0.6, 1]).lineTo([0.1, 0.46]).moveTo([0.2, 0.56]).lineTo([0.64, 0]) }],
      L: [0.6, (p) => { p.moveTo([0.06, 1]).lineTo([0.06, 0.04]).lineTo([0.5, 0.04]) }],
      M: [0.98, (p) => { p.moveTo([0.04, 0]).lineTo([0.12, 0.97]).lineTo([0.42, 0.1]).lineTo([0.72, 0.97]).lineTo([0.8, 0]) }],
      N: [0.86, (p) => { p.moveTo([0.06, 0]).lineTo([0.06, 0.95]).lineTo([0.68, 0.05]).lineTo([0.68, 1]) }],
      R: [0.74, (p) => { p.moveTo([0.06, 0]).lineTo([0.06, 0.96]).lineTo([0.3, 0.96]).quadTo([0.54, 0.94], [0.53, 0.7]).quadTo([0.52, 0.48], [0.28, 0.47]).lineTo([0.06, 0.47]).moveTo([0.3, 0.45]).lineTo([0.6, 0]) }],
      S: [0.64, (p) => { p.moveTo([0.48, 0.88]).quadTo([0.1, 1.08], [0.07, 0.74]).quadTo([0.08, 0.58], [0.28, 0.5]).quadTo([0.52, 0.42], [0.5, 0.24]).quadTo([0.44, -0.08], [0.05, 0.12]) }],
      T: [0.68, (p) => { p.moveTo([0, 0.96]).lineTo([0.6, 0.96]).moveTo([0.3, 0.96]).lineTo([0.3, 0]) }],
      U: [0.82, (p) => { p.moveTo([0.06, 1]).lineTo([0.06, 0.34]).quadTo([0.08, 0.03], [0.35, 0.03]).quadTo([0.62, 0.03], [0.64, 0.34]).lineTo([0.64, 1]) }],
    }
    const write = (p: Part, text: string, f: Wall, uc: number, width: number, z: number, h: number, w: number, stroke: number, depth: number, serif = false) => {
      const total = [...text].reduce((s: number, c: string) => s + caps[c][0], -0.16), k = width / total
      let u = 0
      for (const c of text) {
        const q = new Pen(); caps[c][1](q)
        if (serif) {
          const feet: Record<string, Pt[]> = { H: [[0.06, 0.04], [0.06, 0.96], [0.66, 0.04], [0.66, 0.96]], K: [[0.06, 0.04], [0.06, 0.96], [0.58, 0.96], [0.63, 0.04]], B: [[0.04, 0.04], [0.04, 0.96]] }
          for (const [a, b] of feet[c] ?? []) q.moveTo([a - 0.13, b]).lineTo([a + 0.13, b])
        }
        strokes(p, q.paths, { lines: [0.05, 0.95], width: stroke, depth, place: (a, v, o) => f(uc - width / 2 + (u + a) * k, z + v * h, w + o) })
        u += caps[c][0]
      }
    }
    write(white, 'TURMCAFE', S(CY0), 36.4, 6.8, C0 + 12 * ST + 1.98, 0.9, 0.2, 0.21, 0.12)
    write(dark, 'HKB', S(FY0), -2.9, 3.75, 7.95, 1.2, 0.25, 0.13, 0.14, true)
    write(white, 'HAUS DER KULTUR UND BILDUNG', S(BY0), -30.6, 11.4, 3.76, 0.5, 0.28, 0.13, 0.08)
  }

  return [
    { part: stone, material: finish('pebble-concrete', 0xcdc6ba, 0.95) },
    { part: white, material: finish('white-concrete', 0xf1efe9) },
    { part: brick, material: finish('yellow-red-brick', 0xb08066, 0.9) },
    { part: dark, material: finish('dark-granite', 0x4a5552) },
    { part: roof, material: PALETTE.roof },
    { part: win, material: { ...PALETTE.window, color: 0x7b93a5 } },
  ]
}

for (const detail of [false, true]) {
  const parts = build(detail)
  const glb = writeGlb('Haus der Kultur und Bildung', parts, {
    license: 'CC0-1.0', elevation: 0,
    frame: 'Y up, -Z north, +X east, metres; origin at the anchor on the ground',
  })
  const file = `models/neubrandenburg-haus-der-kultur-und-bildung${detail ? '.detail' : ''}.glb`
  writeFileSync(new URL(`../${file}`, import.meta.url), glb)
  console.log(file, parts.reduce((s: number, p: { part: Part }) => s + p.part.triangles, 0), 'triangles', glb.length, 'bytes')
}
