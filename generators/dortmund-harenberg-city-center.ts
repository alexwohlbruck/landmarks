/**
 * Harenberg City-Center, Dortmund (1994, Eckhard Gerber): a slab tower with
 * a square window grid, glass lift shafts, a glass hall and a podium that ends
 * in a sharp point. Low and detail models.
 *
 * Frame while drawing: x along the tower to the east, y to the railway (north),
 * z up, metres; bearing 348.2. Origin 7.45557 E 51.51632 N. Heights are given
 * above sea level and lowered by DATUM (79.7 m, about the lowest map terrain
 * under the footprint; the ground rises 5 m to the south and east).
 *
 * Sources
 *  - OpenStreetMap, ODbL: way/56831527 and parts way/698924131 to 698924134,
 *    way/1311222583. The seven-storey office joined to the south-west
 *    (way/56831734) is another building and is left out.
 *  - Geobasis NRW, dl-de/zero-2-0: DOM and DGM (1 m), laser points, true
 *    orthophoto, LoD2. https://www.opengeodata.nrw.de/produkte/geobasis/
 *  - German Wikipedia, "Harenberg City-Center": 1994, 19 storeys, 70 m.
 *    https://de.wikipedia.org/wiki/Harenberg_City-Center
 *  - Photos:
 *  - HarenbergCityCenter2017 1.jpg — Eurext, CC BY-SA 4.0, 2017-10-14
 *    https://commons.wikimedia.org/wiki/File:HarenbergCityCenter2017_1.jpg
 *  - Harenberg City Center IV.jpg — Bardewyk, Public domain, 06.12.2005
 *    https://commons.wikimedia.org/wiki/File:Harenberg_City_Center_IV.jpg
 *  - Harenberg City-Center Dortmund.jpg — The original uploader was Sven2512 at German Wikipedia., CC BY-SA 2.0 de, 2005-07-11
 *    https://commons.wikimedia.org/wiki/File:Harenberg_City-Center_Dortmund.jpg
 *  - Dortmund Harenbergcenter Sonnenuntergang 201706.jpg — Matthias Nonnenmacher, CC BY-SA 4.0, 2017-06-04
 *    https://commons.wikimedia.org/wiki/File:Dortmund_Harenbergcenter_Sonnenuntergang_201706.jpg
 *  - Dortmund Fußballmuseum.jpg — Lucas Kaufmann, CC BY-SA 4.0, 2015-09-30
 *    https://commons.wikimedia.org/wiki/File:Dortmund_Fu%C3%9Fballmuseum.jpg
 *  - Liebfrauen-002 Kopie.jpg — Mathias Bigge, CC BY-SA 3.0, 2007-08
 *    https://commons.wikimedia.org/wiki/File:Liebfrauen-002_Kopie.jpg
 *  - Liebfrauen-003 Kopie.jpg — Mathias Bigge, CC BY-SA 3.0, 2007-08
 *    https://commons.wikimedia.org/wiki/File:Liebfrauen-003_Kopie.jpg
 *  - Liebfrauen-013.JPG — Mathias Bigge, CC BY-SA 3.0, 2007-08
 *    https://commons.wikimedia.org/wiki/File:Liebfrauen-013.JPG
 *  - Liebfrauen-014.JPG — Mathias Bigge, CC BY-SA 3.0, 2007-08
 *    https://commons.wikimedia.org/wiki/File:Liebfrauen-014.JPG
 *  - Liebfrauen-016.JPG — Mathias Bigge, CC BY-SA 3.0, 2007-08
 *    https://commons.wikimedia.org/wiki/File:Liebfrauen-016.JPG
 *  - Liebfrauen-020.JPG — Mathias Bigge, CC BY-SA 3.0, 2007-08
 *    https://commons.wikimedia.org/wiki/File:Liebfrauen-020.JPG
 *  - Liebfrauen-022.JPG — Mathias Bigge, CC BY-SA 3.0, 2007-08
 *    https://commons.wikimedia.org/wiki/File:Liebfrauen-022.JPG
 *  - Liebfrauen-027.JPG — Mathias Bigge, CC BY-SA 3.0, 2007-08
 *    https://commons.wikimedia.org/wiki/File:Liebfrauen-027.JPG
 *  - Liebfrauen-028.JPG — Mathias Bigge, CC BY-SA 3.0, 2007-08
 *    https://commons.wikimedia.org/wiki/File:Liebfrauen-028.JPG
 *  - Liebfrauen-037.JPG — Mathias Bigge, CC BY-SA 3.0, 2007-08
 *    https://commons.wikimedia.org/wiki/File:Liebfrauen-037.JPG
 *  - Liebfrauen-038.JPG — Mathias Bigge, CC BY-SA 3.0, 2007-08
 *    https://commons.wikimedia.org/wiki/File:Liebfrauen-038.JPG
 *  - Liebfrauen-039.JPG — Mathias Bigge, CC BY-SA 3.0, 2007-08
 *    https://commons.wikimedia.org/wiki/File:Liebfrauen-039.JPG
 *  - Liebfrauen-041.JPG — Mathias Bigge, CC BY-SA 3.0, 2007-08
 *    https://commons.wikimedia.org/wiki/File:Liebfrauen-041.JPG
 *  - Liebfrauen-044.JPG — Mathias Bigge, CC BY-SA 3.0, 2007-08
 *    https://commons.wikimedia.org/wiki/File:Liebfrauen-044.JPG
 *  - View from Dortmunder U to Harenberg City Center and main station. - panoramio.jpg — Sebastian "sebrem" B…, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:View_from_Dortmunder_U_to_Harenberg_City_Center_and_main_station._-_panoramio.jpg
 *  - Dortmund City Panorama.jpg — DerMische, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Dortmund_City_Panorama.jpg
 *  - Dortmund - Harenberg City-Center — onnola, CC BY-SA 2.0
 *    https://www.flickr.com/photos/30845644@N04/41003480961
 *  The GFDL files of the Commons category were not used for any shape.
 *
 * Measured (laser points, surface model, orthophoto)
 *  - Tower plan 70.5 x 13 m. OSM draws the west end 4.5 m too far out; laser and
 *    orthophoto agree on the end used here.
 *  - Roofs, parapets, raised middle, plant, crane, both shafts, the lower glass
 *    front, hall, podium, terrace, decks in the pointed end, its two walls.
 *    End parapet 70.3 m over the west ground (published 70 m), shafts 73.2 m.
 *  - From photos through fitted cameras: ribbon windows, loggia, slot, the three
 *    square openings, hall glazing, columns, balcony, porch, west end.
 * Counted: 21 rows of windows (published 19 storeys: two rows are more than
 *    that, among them the closed plant storey at the top), 20 bays north and
 *    south, 4 at the ends.
 * Estimated: window reveal 0.32 m, size and depth of the glazed rooms under the
 *    point, rib spacing (the real ribs are far finer), top edge of the concrete
 *    foot on the street side.
 * Not seen in any photo: the street front below 94 m (behind trees; the lowest
 *    row of windows there repeats the ones above), the wall towards the
 *    south-west neighbour, tower windows below the hall roof.
 * Lettering: "Harenberg" on the east parapet, last seen in the photo of
 *    2017-06-04; the undated orthophoto shows a row of posts there.
 * Left out: red lift machinery behind the shaft glass, galleries in the hall,
 *    text on the white sign box, sculptures, pool, lamps, thin aerials.
 *
 * Night: tower and podium windows glow; hall and shaft glass stay dark (no
 *    night photo found).
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { Pen, strokes } from './lettering'
import { type XY, type Rect, type Face, at, bar, block, box, face, flat, panel, poly, railing, reveal, roofed, wall } from './dortmund-opernhaus'
import { writeFileSync } from 'node:fs'

const DATUM = 79.7
const Z = (asl: number) => asl - DATUM

// ===== The tower: 21 storeys, one square window grid ========================
const X0 = -39.8, X1 = 30.7, Y0 = 6.2, Y1 = 19.2
const STOREY = 3.33, WIN_H = 2.25, DEEP = 0.32
const head = (k: number) => Z(82.85 + STOREY * (k - 1)), sill = (k: number) => head(k) - WIN_H
const TOP = Z(150.35), END_ROOF = Z(149.55), MID_ROOF = Z(150.35), MID_TOP = Z(151.6), MX0 = -32, MX1 = 23.2
type Span = [number, number]
/** Windows along each side, as distances from its left end. */
const SOUTH: Span[] = Array.from({ length: 20 }, (_: unknown, i: number): Span => [0.85 + 3.48 * i, 0.85 + 3.48 * i + 2.7])
const NORTH: Span[] = (() => {
  const end: Span[] = [[0.78, 3.55], [4.33, 7.1], [8.77, 10.54], [11.3, 13.12]], L = X1 - X0
  const mid = Array.from({ length: 12 }, (_: unknown, i: number): Span => [14.74 + 3.48 * i, 14.74 + 3.48 * i + 2.73])
  return [...end, ...mid, ...end.map(([a, b]: Span): Span => [L - b, L - a]).reverse()]
})()
const SIDE: Span[] = [0, 1, 2, 3].map((i: number): Span => [0.8 + 3 * i, 3.2 + 3 * i])

// ===== Glass lift shafts, hall, podium and its pointed east end =============
const HALL = { x0: -8.7, x1: 20.5, y0: -7.95, top: Z(103.4) }
const SHAFT = { y0: 0.5, top: Z(153.3), w: [-2.5, 0.7] as Span, e: [11.8, 14.8] as Span, front: 0.9, frontTop: Z(145.8) }
const PTOP = Z(105.1), UNDER = Z(92.5), DECK1 = Z(100.2), DECK2 = Z(93.5), LOW = Z(94.2)
/** South wall, west to east (laser returns and the orthophoto; the long runs are very slightly bent). */
const S: XY[] = [[-3.5, -30.2], [5.75, -26.47], [20.6, -19.35], [29.5, -15.4], [37.5, -12.35], [47, -8.25]]
const N0 = -7.95, N1 = -8.4, THICK = 0.45

/** What is left of a window once the parts of the building in front of it are taken away. */
function clip(r: Rect, hidden: Rect[]): Rect[] {
  let out = [r]
  for (const h of hidden) out = out.flatMap((q: Rect): Rect[] => {
    if (q.s1 <= h.s0 || q.s0 >= h.s1 || q.z1 <= h.z0 || q.z0 >= h.z1) return [q]
    return [{ ...q, s1: h.s0 }, { ...q, s0: h.s1 }].filter((p: Rect) => p.s1 - p.s0 > 0.5)
  })
  return out
}

export function build(detail: boolean) {
  const conc = new Part(), window = new Part(), glass = new Part(), clad = new Part(), trim = new Part(), roof = new Part()

  // ----- tower walls ---------------------------------------------------------
  // the plain model joins two storeys and two bays into one opening
  const rows: [number, number][] = detail
    ? Array.from({ length: 21 }, (_: unknown, i: number): [number, number] => [i + 1, i + 1])
    : [[1, 1], ...Array.from({ length: 9 }, (_: unknown, i: number): [number, number] => [2 * i + 2, 2 * i + 3]), [20, 20], [21, 21]]
  const bays = (w: Span[]) => detail ? w : Array.from({ length: w.length / 2 }, (_: unknown, i: number): Span => [w[2 * i][0] + 0.2, w[2 * i + 1][1] - 0.2])
  const facade = (F: Face, spans: Span[], o: { hidden?: Rect[]; blank?: boolean; from?: (s: number) => number } = {}) => {
    const b = bays(spans), holes: Rect[] = []
    for (const [lo, hi] of rows) b.forEach(([s0, s1]: Span, i: number) => {
            for (const r of clip({ s0, s1, z0: sill(lo) + (!detail ? 0.2 : lo === 1 ? 0.15 : 0) /* the lowest sills stay above the map's terrain */, z1: head(hi) - (detail ? 0 : 0.2) }, o.hidden ?? [])) {
        if (o.from && o.from(r.s0 + 0.5) > r.z0) continue
        holes.push(r); reveal(conc, F, r, -DEEP, 0)
        const j = detail ? i : i * 2, blank = o.blank && lo === 21 && j > 1 && j < 18
        if (!blank) { panel(window, F, r, -DEEP); if (detail) box(trim, F, r.s0, r.s1, r.z0, r.z0 + 0.09, -DEEP, -0.05, 'lrb'); continue }
        // top storey: closed panels, most with one small window
        const small = detail && j > 4 && j < 15 && r.s1 - r.s0 > 1.7, m = (r.s0 + r.s1) / 2, h: Rect = { s0: m - 0.33, s1: m + 0.33, z0: r.z0 + 0.75, z1: r.z0 + 1.45 }
        if (small) { wall(clad, F, r.s0, r.s1, r.z0, r.z1, [h], -0.2); reveal(conc, F, h, -DEEP - 0.08, -0.2); panel(window, F, h, -DEEP - 0.08) } else panel(clad, F, r, -0.2)
      }
    })
    wall(conc, F, 0, F.L, 0, TOP, holes)
  }
  const sx = (x: number) => x - X0
  facade(face([X0, Y0], [X1, Y0]), SOUTH, {
    blank: true,
    hidden: [
      { s0: sx(HALL.x0 - 0.15), s1: sx(HALL.x1 + 0.15), z0: 0, z1: HALL.top },
      { s0: sx(SHAFT.w[0] - 0.08), s1: sx(SHAFT.e[1] + 0.08), z0: 0, z1: Z(146.7) },
      { s0: sx(SHAFT.w[0] - 0.08), s1: sx(SHAFT.w[1] + 0.08), z0: 0, z1: SHAFT.top },
      { s0: sx(SHAFT.e[0] - 0.08), s1: sx(SHAFT.e[1] + 0.08), z0: 0, z1: SHAFT.top },
    ],
    from: (s: number) => (s > sx(20) ? Z(83.3) : 0),
  })
  facade(face([X1, Y1], [X0, Y1]), NORTH, { blank: true })
  facade(face([X0, Y1], [X0, Y0]), SIDE)
  facade(face([X1, Y0], [X1, Y1]), SIDE, { from: (s: number) => (s < 2 ? Z(83.3) : 0) })

  // ----- tower roof ----------------------------------------------------------
  {
    const w = 0.35, up: V3 = [0, 0, 1]
    const ring: XY[] = [[X0, Y0], [X1, Y0], [X1, Y1], [X0, Y1]], inn: XY[] = [[X0 + w, Y0 + w], [X1 - w, Y0 + w], [X1 - w, Y1 - w], [X0 + w, Y1 - w]]
    ring.forEach((a: XY, i: number) => { const j = (i + 1) % 4; poly(trim, [at(a, TOP), at(ring[j], TOP), at(inn[j], TOP), at(inn[i], TOP)], up) })
    for (const [a, b] of [[X0 + w, MX0], [MX1, X1 - w]] as Span[]) {
      block(roof, a, b, Y0 + w, Y1 - w, END_ROOF - 0.05, END_ROOF, 'blrfK')
      for (const y of [Y0 + w, Y1 - w]) { const n = y < 10 ? 1 : -1; poly(conc, [[a, y, END_ROOF], [b, y, END_ROOF], [b, y, TOP], [a, y, TOP]], [0, n, 0]) }
      const e = a < 0 ? a : b; poly(conc, [[e, Y0 + w, END_ROOF], [e, Y1 - w, END_ROOF], [e, Y1 - w, TOP], [e, Y0 + w, TOP]], [a < 0 ? 1 : -1, 0, 0])
    }
    // the raised middle, a metal band just behind the wall line
    const q: XY[] = [[MX0, Y0 + 0.12], [MX1, Y0 + 0.12], [MX1, Y1 - 0.12], [MX0, Y1 - 0.12]]
    roofed(clad, roof, q, END_ROOF, MID_TOP, { h: MID_TOP - MID_ROOF, w: 0.3, rim: trim })
    // plant
    block(clad, -23, 14, 13.5, 15.3, MID_ROOF, Z(152.4), 'b')
    if (detail) {
      for (const x of [-15.8, -10.7, -5.8, -0.8, 4.2, 9.1]) block(trim, x - 1, x + 1, 15.3, 16.5, MID_ROOF, Z(152.75), 'b')
      for (const m of [-1, 1]) {
        const e = m < 0 ? -37.5 : 28.8, i = m < 0 ? MX0 : MX1
        block(trim, e - 0.45, e + 0.45, 9, 16, END_ROOF, Z(150.75), 'b')
        block(trim, Math.min(e + 0.45 * -m, i), Math.max(e + 0.45 * -m, i), 14, 15, END_ROOF, Z(150.6), 'b')
        block(trim, m < 0 ? MX0 + 0.3 : 14, m < 0 ? -23 : MX1 - 0.3, 14, 15, MID_ROOF, Z(151.2), 'b')
      }
      // cable frame
      for (const y of [10.5, 13]) bar(trim, [-30.5, y, Z(151.15)], [22.3, y, Z(151.15)], 0.14)
      for (let k = 0; k <= 14; k++) { const x = -30.5 + (52.8 * k) / 14; bar(trim, [x, 10.5, Z(151.13)], [x, 13, Z(151.13)], 0.12); if (k % 2 === 0) for (const y of [10.5, 13]) bar(trim, [x, y, MID_ROOF - 0.02], [x, y, Z(151.15)], 0.1, false) }
      block(trim, -17, -12, 7.1, 8.6, MID_ROOF, Z(151.9), 'b'); block(trim, 11.4, 13.1, 7.1, 8.6, MID_ROOF, Z(151.9), 'b'); block(trim, 4, 5.4, 8.2, 9.4, MID_ROOF, Z(151.5), 'b')
    }
    // window-cleaning crane
    block(trim, -1.1, 0.1, 10.9, 12.1, MID_ROOF, Z(154.7), 'b')
    bar(trim, [0.9, 11.5, Z(154.95)], [-17, 11.5, Z(154.95)], detail ? 0.5 : 0.8)
    if (detail) { bar(roof, [-0.5, 11.5, Z(154.6)], [-0.5, 11.5, Z(156)], 0.25); bar(roof, [-0.5, 11.5, Z(155.9)], [-12, 11.5, Z(155.1)], 0.1); bar(roof, [-16.8, 11.5, Z(155)], [-16.8, 11.5, Z(153.6)], 0.3) }
  }
  // ----- the name on the east parapet, serif letters on short posts -----
  if (detail) {
    const F = face([X1, Y0], [X1, Y1]), z = Z(150.95), pen = new Pen()
    const curve = (p: XY[]) => { pen.moveTo(p[0]); for (const q of p.slice(1)) pen.lineTo(q) }
    const oval = (cx: number, cy: number, rx: number, ry: number, a: number, b: number, n = 8) => curve(Array.from({ length: n + 1 }, (_: unknown, i: number): XY => { const t = ((a + ((b - a) * i) / n) * Math.PI) / 180; return [cx + rx * Math.cos(t), cy + ry * Math.sin(t)] }))
    const foot = (x: number, y: number, w = 0.17) => curve([[x - w, y], [x + w, y]])
    const G: Record<string, [number, (o: number) => void]> = {
      H: [0.95, (o: number) => { for (const x of [0.17, 0.78]) { curve([[o + x, 0], [o + x, 1]]); foot(o + x, 0); foot(o + x, 1) } curve([[o + 0.17, 0.5], [o + 0.78, 0.5]]) }],
      a: [0.6, (o: number) => { curve([[o + 0.06, 0.56], [o + 0.16, 0.66], [o + 0.32, 0.66], [o + 0.42, 0.54], [o + 0.42, 0.08], [o + 0.56, 0]]); oval(o + 0.24, 0.19, 0.18, 0.19, 0, 360) }],
      r: [0.5, (o: number) => { curve([[o + 0.16, 0], [o + 0.16, 0.66]]); foot(o + 0.16, 0); curve([[o + 0.16, 0.45], [o + 0.28, 0.64], [o + 0.44, 0.62]]) }],
      e: [0.58, (o: number) => { curve([[o + 0.06, 0.36], [o + 0.5, 0.36]]); oval(o + 0.28, 0.33, 0.23, 0.33, 0, 310) }],
      n: [0.74, (o: number) => { curve([[o + 0.16, 0], [o + 0.16, 0.66]]); foot(o + 0.16, 0, 0.13); curve([[o + 0.16, 0.48], [o + 0.3, 0.64], [o + 0.46, 0.63], [o + 0.56, 0.5], [o + 0.56, 0]]); foot(o + 0.56, 0, 0.13) }],
      b: [0.66, (o: number) => { curve([[o + 0.02, 1], [o + 0.14, 1], [o + 0.14, 0]]); oval(o + 0.35, 0.33, 0.22, 0.33, 150, -150) }],
      g: [0.62, (o: number) => { oval(o + 0.26, 0.43, 0.2, 0.23, 0, 360); curve([[o + 0.4, 0.6], [o + 0.58, 0.66]]); curve([[o + 0.14, 0.24], [o + 0.1, 0.1], [o + 0.46, 0.04], [o + 0.52, -0.12], [o + 0.36, -0.26], [o + 0.12, -0.24], [o + 0.05, -0.1], [o + 0.12, 0.02]]) }],
    }
    let x = 0
    for (const c of 'Harenberg') { G[c][1](x); x += G[c][0] + 0.05 }
    const k = 11.3 / x
    strokes(trim, pen.paths, { width: 0.17, depth: 0.22, back: true, place: (u: number, v: number, w: number): V3 => F.P(0.85 + u * k, z + v * 1.75, w - 0.32) })
    bar(roof, F.P(0.7, z - 0.02, -0.2), F.P(12.3, z - 0.02, -0.2), 0.09)
    for (let i = 0; i <= 14; i++) { const s = 0.85 + (11.3 * i) / 14; bar(roof, F.P(s, TOP - 0.02, -0.2), F.P(s, z, -0.2), 0.09, false) }
  }

  // ----- framed glass: posts and transoms on a pane -----
  const frame = (F: Face, z0: number, z1: number, posts: number[], bars: number[], w = 0.12) => {
    panel(glass, F, { s0: 0, s1: F.L, z0, z1 }, 0)
    for (const s of posts) { const a = Math.max(0, s - w / 2), b = Math.min(F.L, s + w / 2); box(trim, F, a, b, z0, z1, 0, 0.14) }
    for (const z of bars) box(trim, F, 0.02, F.L - 0.02, z - 0.08, z + 0.08, 0, 0.08)
  }
  const even = (L: number, n: number) => Array.from({ length: n + 1 }, (_: unknown, i: number) => (L * i) / n)
  const storeys = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_: unknown, i: number) => a + i).filter((k: number) => detail || (k - a) % 5 === 0).map(head)

  // ----- the two lift shafts and the glass front between them -----
  for (const [x0, x1, m] of [[...SHAFT.w, -1], [...SHAFT.e, 1]] as [number, number, number][]) {
    const base = HALL.top - 0.02, L = Y0 - SHAFT.y0
    const out = m < 0 ? face([x0, Y0], [x0, SHAFT.y0]) : face([x1, SHAFT.y0], [x1, Y0]), front = face([x0, SHAFT.y0], [x1, SHAFT.y0])
    frame(out, base, SHAFT.top, detail ? [0.17, L / 3, (2 * L) / 3, L - 0.17] : [L / 3, (2 * L) / 3], storeys(8, 21), detail ? 0.26 : 0.34)
    frame(front, base, SHAFT.top, detail ? [0.15, (x1 - x0) / 2, x1 - x0 - 0.15] : [(x1 - x0) / 2], storeys(8, 21), detail ? 0.2 : 0.34)
    const inner = m < 0 ? face([x1, SHAFT.y0], [x1, Y0]) : face([x0, Y0], [x0, SHAFT.y0])
    panel(conc, inner, { s0: 0, s1: L, z0: base, z1: SHAFT.top }, 0)
    // above the tower's parapet the shaft's north side shows
    panel(conc, face([x1, Y0], [x0, Y0]), { s0: 0, s1: x1 - x0, z0: TOP - 0.1, z1: SHAFT.top }, 0)
    block(trim, x0 - 0.16, x1 + 0.16, SHAFT.y0 - 0.16, Y0 + 0.06, SHAFT.top, SHAFT.top + 0.14)
    if (detail) for (const [a, b] of [[head(20) - 1.8, head(20) - 0.14], [Z(103.7), Z(105.3)]] as Span[]) for (let i = 0; i < 3; i++) {
      const s0 = (L * i) / 3 + (i ? 0.16 : 0.34), s1 = (L * (i + 1)) / 3 - (i < 2 ? 0.16 : 0.34)
      for (let j = 0; j < 5; j++) { const z = a + ((b - a) * (j + 0.25)) / 5; box(trim, out, s0, s1, z, z + 0.16, 0, 0.07) }
    }
  }
  {
    const x0 = SHAFT.w[1], x1 = SHAFT.e[0], y = SHAFT.front, F = face([x0, y], [x1, y]), t = SHAFT.frontTop, t2 = Z(146.6)
    frame(F, HALL.top - 0.02, t, detail ? even(F.L, 7).slice(1, -1) : [F.L / 3, (2 * F.L) / 3], storeys(8, 19), detail ? 0.1 : 0.2)
    poly(glass, [[x0, y, t], [x1, y, t], [x1, Y0, t2], [x0, Y0, t2]], [0, 0, 1])
    box(trim, F, 0, F.L, t - 0.14, t + 0.12, -0.12, 0.16, 'lrK')
    // steel truss between the shaft heads, over a dark walkway
    block(roof, x0, x1, 1, 2.8, Z(147.35), Z(147.5), 'lr')
    const T = Z(149.9), B = Z(147.6)
    for (const yy of [1.1, 2.7]) {
      bar(roof, [x0, yy, T], [x1, yy, T], detail ? 0.18 : 0.3, false)
      const n = detail ? 8 : 4
      if (detail || yy < 2) for (let i = 0; i < n; i++) { const a = x0 + ((x1 - x0) * i) / n, b = x0 + ((x1 - x0) * (i + 1)) / n; bar(roof, [a, yy, i % 2 ? T : B], [b, yy, i % 2 ? B : T], detail ? 0.13 : 0.22, false) }
    }
    if (detail) for (let i = 1; i < 8; i++) { const a = x0 + ((x1 - x0) * i) / 8; bar(roof, [a, 1.1, T], [a, 2.7, T], 0.1, false) }
  }

  // ----- the glass hall --------------------------------------------------------
  {
    const { x0, x1, y0, top } = HALL, W = face([x0, Y0], [x0, y0]), E = face([x1, y0], [x1, Y0]), g = [Z(80.1), Z(83.3)]
    const b = W.L / 8, tr = [100.1, 96.8, 93.45, 90.15, 86.8, 83.45].map(Z)
    ;[W, E].forEach((F: Face, e: number) => {
      const z0 = g[e], bars = tr.filter((z: number) => z > z0 + 0.5)
      panel(conc, F, { s0: 0, s1: F.L, z0: 0, z1: z0 }, 0)
      frame(F, z0, top, detail ? even(F.L, 8) : [0, F.L / 3, (2 * F.L) / 3, F.L], detail ? bars : bars.filter((_: number, i: number) => i % 2 === 0), detail ? 0.12 : 0.24)
      if (!detail) return
      const at8 = (i: number) => (e === 0 ? i : 7 - i) // bays counted from the tower
      const cell = (i: number, za: number, zb: number) => { const s = at8(i) * b; for (let j = 0; j < 4; j++) { const z = za + ((zb - za) * (j + 0.2)) / 4; box(trim, F, s + 0.12, s + b - 0.12, z, z + 0.12, 0, 0.06) } }
      for (const i of [1, 2, 5, 6]) cell(i, Z(100.3), Z(101.9))
      for (const i of [1, 2, 5, 6]) if (e === 0) cell(i, Z(86.95), Z(88.6))
    })
    // west doors: a framed pair under a panel two bays wide
    const door = (F: Face, s: number, z: number) => {
      box(trim, F, s - 1.25, s - 1.13, z, z + 2.45, 0, 0.2); box(trim, F, s + 1.13, s + 1.25, z, z + 2.45, 0, 0.2); box(trim, F, s - 1.13, s + 1.13, z + 2.33, z + 2.45, 0, 0.2, 'lr')
      panel(window, F, { s0: s - 1.13, s1: s + 1.13, z0: z, z1: z + 2.33 }, 0.1)
      box(trim, F, s - 0.05, s + 0.05, z, z + 2.33, 0.1, 0.18, 'tb')
    }
    door(W, 6 * b, g[0])
    // the concrete porch at the east doors
    block(conc, x1, x1 + 1.2, -5.2, -0.5, 0, Z(88.5), 'bl')
    const P = face([x1 + 1.2, -5.2], [x1 + 1.2, -0.5])
    panel(window, P, { s0: 1.25, s1: 3.2, z0: g[1], z1: Z(85.8) }, 0.06)
    if (detail) { box(trim, P, 1.13, 1.25, g[1], Z(85.92), 0, 0.1); box(trim, P, 3.2, 3.32, g[1], Z(85.92), 0, 0.1); box(trim, P, 1.25, 3.2, Z(85.8), Z(85.92), 0, 0.1, 'lr') }
    // roof: glass along three sides, a grey deck in the middle
    const lie = (part: Part, a: number, c: number, d: number, f: number, z: number) => poly(part, [[a, d, z], [c, d, z], [c, f, z], [a, f, z]], [0, 0, 1])
    lie(glass, x0, x1, y0, Y0, top)
    block(roof, x0 + 2.6, x1 - 2.6, y0 + 2.4, SHAFT.y0, top, top + 0.12, 'bK')
    for (const F of [W, E]) box(trim, F, 0, F.L, top - 0.12, top + 0.16, -0.18, 0.2, 'K')
    if (detail) for (let i = 1; i < 16; i++) { const x = x0 + ((x1 - x0) * i) / 16; block(trim, x - 0.05, x + 0.05, y0, y0 + 2.4, top, top + 0.08, 'bfK') }
  }

  // ----- cladding with horizontal ribs, cut round the openings -----
  const ribs = (F: Face, s0: number, s1: number, z0: number, z1: number, holes: Rect[], d = 0) => {
    if (!detail) return
    const n = Math.round((z1 - z0) / 0.62), h = (z1 - z0) / n
    for (let i = 0; i < n; i++) {
      const a = z0 + h * (i + 0.25), b = a + h * 0.5
      let cut: Span[] = [[s0, s1]]
      for (const q of holes) if (q.z0 - 0.08 < b && q.z1 + 0.08 > a) cut = cut.flatMap(([u, v]: Span): Span[] => ([[u, Math.min(v, q.s0 - 0.1)], [Math.max(u, q.s1 + 0.1), v]] as Span[]).filter(([p, r]: Span) => r - p > 0.15 && (u < q.s1 && v > q.s0 || p === u)))
      for (const [u, v] of cut) box(clad, F, u + 0.07, v - 0.07, a, b, d, d + 0.05)
    }
  }
  const sheet = (F: Face, s0: number, s1: number, z0: number, z1: number, holes: Rect[] = [], from = z0) => { wall(clad, F, s0, s1, z0, z1, holes); ribs(F, s0, s1, from, z1, holes) }
  const pane = (F: Face, r: Rect, n: number) => {
    reveal(clad, F, r, -0.3, 0); panel(window, F, r, -0.3)
    if (detail) for (let i = 1; i < n; i++) { const s = r.s0 + ((r.s1 - r.s0) * i) / n; box(trim, F, s - 0.05, s + 0.05, r.z0, r.z1, -0.3, -0.2, 'tb') }
  }

  // ----- podium ----------------------------------------------------------------
  const wf = S.slice(0, -1).map((p: XY, i: number) => face(p, S[i + 1])), sAt = (i: number, x: number) => (x - S[i][0]) / wf[i].t[0]
  const TOPROW: Span[][] = [[[-1.3, 5.1]], [[6.5, 12.5], [13.3, 19.3]], []]
  const ROW: Span[][] = [[[-1.1, 1.6], [2.8, 5.1]], [[6.5, 9], [9.9, 12.6], [13.6, 16.5], [17.5, 19.9]], [[21, 23.2], [23.8, 26.2]]]
  const WEST_BASE: XY = [-5.3, -31]
  wf.forEach((F: Face, i: number) => {
    const r = ([a, b]: Span, z0: number, z1: number): Rect => ({ s0: sAt(i, a), s1: sAt(i, b), z0: Z(z0), z1: Z(z1) })
    const open: Rect[] = [], z0 = i < 2 ? 0 : UNDER
    if (i < 3) {
      const join = (w: Span[]): Span[] => detail || !w.length ? w : w.length > 2 ? [[w[0][0], w[1][1]], [w[2][0], w[3][1]]] : [[w[0][0], w[w.length - 1][1]]]
      for (const w of TOPROW[i]) { const q = r(w, 100.95, 102.5); open.push(q); pane(F, q, 5) }
      for (const [a, b] of [[97.9, 99.5], [94.45, 96], ...(i < 2 ? [[91, 92.55]] : [])] as Span[]) for (const w of join(ROW[i])) { const q = r(w, a, b); open.push(q); pane(F, q, 2) }
    }
    const through = i === 2 ? [r([20.95, 26.3], 101.05, 102.55)] : i === 4 ? [r([39, 39.9], 98.8, 102.2)] : []
    for (const q of through) reveal(clad, F, q, -THICK, 0)
    const nose = i === 4 ? F.L - 1.8 : F.L, base = i < 2 ? Z(88) : z0
    if (i < 2) panel(conc, F, { s0: 0, s1: F.L, z0: 0, z1: base }, 0)
    sheet(F, 0, nose, base, PTOP, [...open, ...through])
    if (i === 4) {
      panel(trim, F, { s0: nose, s1: F.L, z0, z1: PTOP }, 0)
      if (detail) for (let k = 1; k < 9; k++) { const z = UNDER + ((PTOP - UNDER) * k) / 9; box(clad, F, nose, F.L - 0.02, z - 0.025, z + 0.025, 0, 0.06) }
    }
  })
  {
    // main block: its roof, and the walls that are not the south front
    const A: XY[] = [S[0], S[1], S[2], [20.6, N0], [-8, N0], [-8, -26.35], WEST_BASE]
    roofed(clad, roof, A, 0, PTOP, { h: PTOP - Z(104.25), w: 0.4, skip: [0, 1, 2, 3, 4, 5, 6], rim: trim })
    panel(clad, face(WEST_BASE, S[0]), { s0: 0, s1: face(WEST_BASE, S[0]).L, z0: 0, z1: PTOP }, 0)
    const e = face(A[2], A[3]) // east side, over and under the pointed end
    panel(clad, e, { s0: 0, s1: e.L, z0: DECK1, z1: PTOP }, 0); panel(conc, e, { s0: 0, s1: e.L, z0: 0, z1: UNDER }, 0)
    const w = face([-8, N0], [-8, -26.35]), o: Rect[] = [{ s0: 5.6, s1: 8.6, z0: Z(95.5), z1: Z(97.6) }, ...(detail ? [{ s0: 7, s1: 7.8, z0: Z(100.5), z1: Z(101.3) }] : [])]
    sheet(w, 0.45, w.L, LOW, PTOP, o); for (const q of o) pane(w, q, q.s1 - q.s0 > 2 ? 3 : 1)
    const j = face([-8, -26.35], WEST_BASE); panel(clad, j, { s0: 0, s1: j.L, z0: 0, z1: PTOP }, 0)
    // low west part, with its terrace
    const x = -19.6, yS = -11.9, B: XY[] = [[-8, N1], [x, N1], [x, yS], [-16.25, yS], [-8, -26.35]]
    flat(roof, B, LOW)
    for (const [p, q] of [[B[2], B[3]], [B[3], B[4]]]) panel(clad, face(p, q), { s0: 0, s1: face(p, q).L, z0: 0, z1: LOW }, 0)
    // west end: floors between the blade wall and a concrete pier, two with glazed doors
    const V = face([x, N1], [x, yS]), doors: Rect[] = [[83.6, 86], [87.2, 89.6]].map(([a, b]: number[]): Rect => ({ s0: 0.35, s1: 2.7, z0: Z(a), z1: Z(b) }))
    sheet(V, 0, V.L, 0, LOW, doors, Z(80.3)); doors.forEach((q: Rect) => pane(V, q, 2))
    for (const z of detail ? [83.4, 87, 90.4, 94.1] : [83.4, 94.1]) {
      block(conc, -20.3, x, yS + 0.45, N1 - 0.13, Z(z) - 0.3, Z(z), 'r')
      if (detail && z !== 90.4) railing(trim, [[-20.2, N1 - 0.14], [-20.2, yS + 0.55]], Z(z), 1, 1.8, 3)
    }
    block(conc, -20.3, x, yS, yS + 0.45, 0, Z(95.3), 'b')
    // service block on the terrace, with three bent exhaust pipes
    const small = (q: Rect[]) => (detail ? q : [])
    const c: XY[] = [[-11, -12.9], [-5, -12.9], [-5, N0], [-11, N0]]
    roofed(clad, roof, c, LOW, Z(107.4), { h: 0.3, w: 0.25, rim: trim, skip: [3] })
    const cw = face(c[3], c[0]), sq: Rect = { s0: 0.75, s1: 1.65, z0: Z(105.6), z1: Z(106.5) }
    sheet(cw, 0, cw.L, LOW, Z(107.4), small([sq])); if (detail) pane(cw, sq, 1)
    for (const y of detail ? [-9.2, -10.05, -10.9] : [-10]) {
      const g = detail ? 0.5 : 1.2
      bar(roof, [-11.55, y, LOW - 0.02], [-11.55, y, Z(97)], g); bar(roof, [-11.55, y, Z(96.85)], [-12.1, y, Z(97.35)], g)
    }
  }
  // the north blade wall: west of the hall with a two-storey opening, east of it over the plaza
  {
    const W = face([HALL.x0, N0], [-20.3, N0]), s = (x: number) => HALL.x0 - x, big: Rect = { s0: s(-12.8), s1: s(-19.5), z0: Z(94.3), z1: Z(98.6) }
    const low: Rect = { s0: s(-16.4), s1: s(-19.4), z0: Z(83.5), z1: Z(85.9) }, dr: Rect = { s0: s(-16.4), s1: s(-17.5), z0: Z(80.6), z1: Z(82.6) }
    sheet(W, 0, W.L, 0, PTOP, [big, low, dr], Z(80.3)); pane(W, low, 3); pane(W, dr, 1); reveal(conc, W, big, -THICK, 0)
    box(conc, W, big.s0, big.s1, Z(96.2), Z(96.55), -THICK, 0, 'lrK')
    if (detail) for (const z of [Z(94.3), Z(96.55)]) railing(trim, [[-12.85, N0 - 0.22], [-19.45, N0 - 0.22]], z, 1, 2.2, 2)
    const back = face([-20.3, N1], [-11, N1]); wall(clad, back, 0, back.L, LOW, PTOP, [{ s0: 0.8, s1: 7.5, z0: Z(94.3), z1: Z(98.6) }])
    poly(trim, [[-20.3, N1, PTOP], [-8, N1, PTOP], [-8, N0, PTOP], [-20.3, N0, PTOP]], [0, 0, 1])
    panel(conc, face([-20.3, N0], [-20.3, N1]), { s0: 0, s1: THICK, z0: 0, z1: PTOP }, 0)
    panel(clad, face([-20.3, N1], [-19.6, N1]), { s0: 0, s1: 0.7, z0: 0, z1: LOW }, 0)
    // over the hall roof
    panel(clad, face([20.6, N0], [HALL.x0, N0]), { s0: 0, s1: 20.6 - HALL.x0, z0: HALL.top - 0.1, z1: PTOP }, 0)
  }
  // ----- the pointed end: two thin walls that meet, open inside -----
  {
    // inner line of the south wall
    const off = (i: number): [XY, XY] => { const F = wf[i], p = F.P(0, 0, -THICK), q = F.P(F.L, 0, -THICK); return [[p[0], p[1]], [q[0], q[1]]] }
    const yi = (x: number) => { const i = x < 29.4 ? 2 : x < 37.4 ? 3 : 4, [p, q] = off(i); return p[1] + ((q[1] - p[1]) * (x - p[0])) / (q[0] - p[0]) }
    const yo = (x: number) => { const i = x < 29.5 ? 2 : x < 37.5 ? 3 : 4, a = S[i], b = S[i + 1]; return a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0]) }
    const [e0, e1] = off(4), xt = e0[0] + ((e1[0] - e0[0]) * (N1 - e0[1])) / (e1[1] - e0[1]) // where the inner faces meet
    const D1 = 28, D2 = 34.5, up: V3 = [0, 0, 1], dn: V3 = [0, 0, -1], floor = (x: number) => (x < D1 ? DECK1 : x < D2 ? DECK2 : UNDER)
    const xs = [20.6, D1, 29.4, D2, 37.4, xt]
    const back = (i: number) => -THICK * wf[i].t[1] // the inner face lies this far west of the outer one
    const loggia: Rect = { s0: 20.95 + back(2), s1: 26.3 + back(2), z0: Z(101.05), z1: Z(102.55) }, slot: Rect = { s0: 39 + back(4), s1: 39.9 + back(4), z0: Z(98.8), z1: Z(102.2) }
    const N = face([47, N0], [20.6, N0]), sq: Rect[] = [22.5, 26, 29.5].map((x: number): Rect => ({ s0: 47 - x - 0.6, s1: 47 - x + 0.6, z0: Z(101.2), z1: Z(102.6) }))
    sheet(N, 0, N.L, UNDER, PTOP, sq); for (const q of sq) reveal(trim, N, q, -THICK, 0)
    for (let i = 0; i + 1 < xs.length; i++) {
      const a = xs[i], b = xs[i + 1], z = floor(a + 0.01), F = face([b, yi(b)], [a, yi(a)]), G = face([a, N1], [b, N1])
      const m = (x: number) => (b - x) / (b - a) * F.L, hs = [loggia, slot].filter((q: Rect) => q.s0 >= a && q.s1 <= b).map((q: Rect): Rect => ({ s0: m(q.s1), s1: m(q.s0), z0: q.z0, z1: q.z1 }))
      wall(clad, F, 0, F.L, z, PTOP, hs)
      // the square openings, seen from inside
      const cuts = sq.map((q: Rect): Rect => ({ s0: Math.max(a, 47 - q.s1) - a, s1: Math.min(b, 47 - q.s0) - a, z0: q.z0, z1: q.z1 })).filter((q: Rect) => q.s1 - q.s0 > 0.01)
      wall(clad, G, 0, b - a, z, PTOP, cuts)
      poly(trim, [[a, yo(a), PTOP], [b, yo(b), PTOP], [b, yi(b), PTOP], [a, yi(a), PTOP]], up)
      poly(trim, [[a, N1, PTOP], [b, N1, PTOP], [b, N0, PTOP], [a, N0, PTOP]], up)
      if (a >= D2) { poly(conc, [[a, yo(a), UNDER], [b, yo(b), UNDER], [b, yi(b), UNDER], [a, yi(a), UNDER]], dn); poly(conc, [[a, N1, UNDER], [b, N1, UNDER], [b, N0, UNDER], [a, N0, UNDER]], dn) } else {
        poly(conc, [[a, yo(a), UNDER], [b, yo(b), UNDER], [b, N0, UNDER], [a, N0, UNDER]], dn)
        poly(roof, [[a, yi(a), z], [b, yi(b), z], [b, N1, z], [a, N1, z]], up)
      }
    }
    for (const [z, n] of [[PTOP, up], [UNDER, dn]] as [number, V3][]) poly(z > UNDER ? trim : conc, [[xt, yo(xt), z], [47, yo(47), z], [47, N0, z], [xt, N0, z], [xt, N1, z]], n)
    panel(trim, face([47, yo(47)], [47, N0]), { s0: 0, s1: N0 - yo(47), z0: UNDER, z1: PTOP }, 0)
    const c1 = face([D1, yi(D1)], [D1, N1]), c2 = face([D2, yi(D2)], [D2, N1])
    panel(clad, c1, { s0: 0, s1: c1.L, z0: DECK2, z1: DECK1 }, 0); panel(conc, c2, { s0: 0, s1: c2.L, z0: UNDER, z1: DECK2 }, 0)
    // columns under it
    const drum = (part: Part, x: number, y: number, r: number, z0: number, z1: number, cap: boolean) => {
      const n = detail ? 14 : r > 1 ? 8 : 6, p = Array.from({ length: n }, (_: unknown, i: number): XY => [x + r * Math.cos((2 * Math.PI * i) / n), y + r * Math.sin((2 * Math.PI * i) / n)])
      p.forEach((a: XY, i: number) => { const F = face(a, p[(i + 1) % n]); panel(part, F, { s0: 0, s1: F.L, z0, z1 }, 0) })
      if (cap) flat(roof, p, z1)
    }
    drum(conc, 33.7, -12.1, 0.55, 0, UNDER, false); drum(conc, 27.6, -14.9, 0.55, 0, UNDER, false)
    block(conc, 27.75, 28.55, N1 - 0.2, N0 - 0.05, 0, UNDER, 'tb'); block(conc, 20.6, 21.3, N1 - 0.2, N0 - 0.05, 0, UNDER, 'tbl')
    // rooflight drum through the roof
    drum(trim, 20.2, -14.8, 2.4, DECK1, Z(106.2), true)
    // glazed rooms set back under the soffit, and the balcony in front of them
    const y = -11.4, x1 = 26.4, R = face([x1, y], [20.6, y]), plinth = Z(83.35), bal = Z(90.45)
    panel(conc, R, { s0: 0, s1: R.L, z0: 0, z1: plinth }, 0)
    panel(window, R, { s0: 0, s1: R.L, z0: plinth, z1: UNDER }, 0)
    for (const s of detail ? even(R.L, 4) : [0, R.L / 2]) box(trim, R, Math.max(0, s - 0.06), Math.min(R.L, s + 0.06), plinth, UNDER, 0, 0.12, 'tb')
    for (const F of [face([20.6, -17], [x1, -17]), face([x1, -17], [x1, y])]) panel(conc, F, { s0: 0, s1: F.L, z0: 0, z1: UNDER }, 0)
    block(conc, 20.6, 28.9, y, N1 - 0.2, Z(90.15), bal, 'l')
    block(trim, 28.6, 28.95, y - 0.05, N1 - 0.15, Z(90.1), Z(91.6))
    if (detail) railing(trim, [[21.3, N1 - 0.26], [27.75, N1 - 0.26]], bal, 1.05, 1.1, 4)
  }

  const specs: [Part, MaterialSpec][] = [
    [conc, finish('harenberg-concrete', 0xc8bfae)],
    [window, { ...PALETTE.window, color: 0x5f7486 }],
    [glass, { ...PALETTE.glass, color: 0xa6bfc3 }],
    [clad, finish('harenberg-cladding', 0xa3a7a9, 0.6)],
    [trim, { ...PALETTE.trim, color: 0xdcdedb }],
    [roof, { ...PALETTE.roof, color: 0x7f868b }],
  ]
  return specs
}

if (import.meta.main) {
  for (const [file, detail] of [['dortmund-harenberg-city-center.glb', false], ['dortmund-harenberg-city-center.detail.glb', true]] as [string, boolean][]) {
    const parts = build(detail), glb = writeGlb('dortmund-harenberg-city-center', parts.filter(([p]: [Part, MaterialSpec]) => p.triangles).map(([part, material]: [Part, MaterialSpec]) => ({ part, material })), { license: 'CC0-1.0' })
    writeFileSync(new URL(`../models/${file}`, import.meta.url), glb)
    console.log(file, parts.reduce((n: number, [p]: [Part, MaterialSpec]) => n + p.triangles, 0), 'triangles', glb.length, 'bytes', parts.map(([p, m]: [Part, MaterialSpec]) => `${m.name} ${p.triangles}`).join(', '))
  }
}
