/**
 * St. Philip's Episcopal Church, 403 East Main Street, Durham, NC (Ralph Adams
 * Cram, 1907) with its Parish House (George Watts Carr, 1940s; enlarged about
 * 2000 and in 2007), a contributing building of the Downtown Durham Historic
 * District: procedural, CC0-1.0, no textures.
 *   bun generators/dur-st-philips-church.ts
 *
 * Frame: x along Main Street, y away from it, z up, metres, turned 34.4
 * degrees (the aerials show the OSM outline turned 0.9 degrees too far); the
 * origin is the area centroid of OSM way/119077455. Heights are written above
 * the paving at the tower's steps and stored 1.6 m higher: the ground falls
 * that much to the back of the lot.
 *
 * Identity: a square tower of rough red-brown sandstone with a stepped buttress
 * set diagonally on every corner, a dark cornice under a plain parapet, a square
 * traceried belfry window on each side; the round-arched stone door with oak
 * leaves and a hanging lantern; a steep blue-slate nave of two-light windows.
 *
 * Heights: no lidar covers Durham and no height is published. The tower comes
 * from three photos whose cameras were solved together (2 to 4 px) with the
 * tower's 5.45 m width, from the aerials, as the scale; the solved door is
 * 1.8 by 2.3 m. The rest follows from a fourth photo placed on the nave.
 * - tower: parapet 15.1, cornice 13.5 to 14.05, belfry 10.1 to 12.5, band 8.2 to
 *   8.6, string 9.9, small window 6.55 to 7.85 (about 0.35 m)
 * - nave eave 5.5, ridge 10.7, chancel gable 11.4 (two sight lines agree to 0.1 m)
 * - Parish House: eaves 7.2, ridges 12 (one sight line each, about 0.6 m)
 * Estimated: the north hall, eave 5.0 and ridge 6.9 (from shadows, 1.5 m); side
 * aisles 3.7, breezeway 3.6, covered walk 3.3 to 5.4.
 * Plan: the NC OneMap orthophotos of 2017 and 2025, corrected for their lean.
 * Doubts: no photo shows the east side of the nave, the chancel end, the north
 * hall or Queen Street: those walls are plain, but for the nave's two windows,
 * mirrored to the east side. The Parish House's street windows beyond the four
 * a photo shows repeat their pattern.
 * The wall plaque and the lawn sign go beyond STYLE.md "Famous signs": the
 * building's own name in its real letters, detail model only.
 * The lawn sign's place is read from that same photo, to about 2 m.
 * Left out: the columbarium's round garden wall (seen from above only), wreaths,
 * leading, the small lines on the lawn sign, the red cross on its shield, handrails, roof plant, bollards.
 *
 * Sources
 * - OSM (ODbL): way/119077455
 * - Tower from the south-west (camera fit): Willthacheerleader18, CC0
 *   https://commons.wikimedia.org/wiki/File:St._Philip%E2%80%99s_Episcopal_Church,_Durham,_NC_1.jpg
 * - Tower front (camera fit): Willthacheerleader18, CC0
 *   https://commons.wikimedia.org/wiki/File:St._Philip%E2%80%99s_Episcopal_Church,_Durham,_NC_2.jpg
 * - Tower from the south-east (camera fit): Willthacheerleader18, CC0
 *   https://commons.wikimedia.org/wiki/File:St._Philip%E2%80%99s_Episcopal_Church,_Durham,_NC_3.jpg
 * - Door and lantern: Willthacheerleader18, CC0
 *   https://commons.wikimedia.org/wiki/File:St._Philip%E2%80%99s_Episcopal_Church,_Durham,_NC_4.jpg
 * - Nave, Parish House and lawn sign (camera fit): Willthacheerleader18, CC0
 *   https://commons.wikimedia.org/wiki/File:LSt._Philip%E2%80%99s_Episcopal_Church,_Durham,_NC_5.jpg
 * - NC OneMap orthophotos, Orthoimagery_Latest and Orthoimagery_2016_2019: NC OneMap terms: free and unrestricted use
 *   https://services.nconemap.gov/secure/rest/services/Imagery/Orthoimagery_Latest/ImageServer
 *   https://services.nconemap.gov/secure/rest/services/Imagery/Orthoimagery_2016_2019/ImageServer
 * - Downtown Durham Historic District Additional Documentation (National Register, 2012): Cynthia de Miranda, public record, cited for facts
 *   https://files.nc.gov/ncdcr/nr/DH1692ad.pdf
 * - Open Durham: St. Philip's Episcopal: cited for facts
 *   https://www.opendurham.org/buildings/st-philips-episcopal
 */
import { finish, PALETTE } from './palette'
import type { V3 } from './mesh'
import { Pen, type Pt } from './lettering'
import { arc, bars, beam, block, box, disc, emit, gabled, gableEnd, pane, poly, reveal, sheet, sides, Sunk, surround, undersides, Wall, type Open, type P2 } from './dur-duke-memorial-church'
import { ink, line } from './dur-immaculate-conception'

/** The height datum above the model's base, and the foot of every wall. */
const G = -1.6, LOW = G
const UP: V3 = [0, 0, 1]
/** The church's axis; the tower's half width and front and back faces. */
const A = 20.8, TH = 2.85, PH = 2.73, YF = -26.12, YB = YF + 2 * TH

const p = (f: (q: Pen) => Pen) => f(new Pen()).paths
/** The lawn sign's old-style letters, traced from the photo: thick strokes, thin strokes, advance (cap height 1). */
const OLD: Record<string, [Pt[][], Pt[][], number]> = {
  S: [p((q) => q.moveTo([0.46, 0.84]).cubicTo([0.3, 1.02], [0.04, 0.98], [0.06, 0.72], 4).cubicTo([0.08, 0.52], [0.54, 0.5], [0.52, 0.24], 4).cubicTo([0.5, 0], [0.18, -0.02], [0.05, 0.14], 4)), p((q) => q.moveTo([0.47, 0.98]).lineTo([0.47, 0.72]).moveTo([0.04, 0.02]).lineTo([0.04, 0.28])), 0.62],
  t: [p((q) => q.moveTo([0.14, 0.88]).lineTo([0.14, 0.16]).cubicTo([0.14, -0.02], [0.28, -0.02], [0.38, 0.08], 3)), p((q) => q.moveTo([0, 0.64]).lineTo([0.36, 0.64])), 0.42],
  '.': [p((q) => q.moveTo([0.08, 0.0]).lineTo([0.08, 0.13])), [], 0.28],
  P: [p((q) => q.moveTo([0.14, 0]).lineTo([0.14, 1]).moveTo([0.56, 0.9]).cubicTo([0.68, 0.8], [0.68, 0.6], [0.54, 0.5], 3)), p((q) => q.moveTo([0, 0.97]).lineTo([0.4, 0.97]).lineTo([0.56, 0.9]).moveTo([0.54, 0.5]).lineTo([0.38, 0.44]).lineTo([0.14, 0.44]).moveTo([0, 0.03]).lineTo([0.32, 0.03])), 0.7],
  h: [p((q) => q.moveTo([0.12, 0]).lineTo([0.12, 1.02]).moveTo([0.46, 0]).lineTo([0.46, 0.46]).quadTo([0.44, 0.62], [0.32, 0.62], 3)), p((q) => q.moveTo([0.32, 0.62]).lineTo([0.12, 0.48]).moveTo([0, 0.03]).lineTo([0.24, 0.03]).moveTo([0.34, 0.03]).lineTo([0.58, 0.03]).moveTo([0.02, 1]).lineTo([0.12, 1.02])), 0.63],
  i: [p((q) => q.moveTo([0.12, 0]).lineTo([0.12, 0.64]).moveTo([0.12, 0.82]).lineTo([0.12, 0.94])), p((q) => q.moveTo([0, 0.03]).lineTo([0.24, 0.03]).moveTo([0.01, 0.61]).lineTo([0.12, 0.63])), 0.3],
  l: [p((q) => q.moveTo([0.12, 0]).lineTo([0.12, 1.02])), p((q) => q.moveTo([0, 0.03]).lineTo([0.24, 0.03]).moveTo([0.02, 1]).lineTo([0.12, 1.02])), 0.3],
  p: [p((q) => q.moveTo([0.12, -0.32]).lineTo([0.12, 0.62]).moveTo([0.34, 0.63]).cubicTo([0.6, 0.6], [0.6, 0.04], [0.32, 0.02], 5)), p((q) => q.moveTo([0.12, 0.5]).lineTo([0.34, 0.63]).moveTo([0.32, 0.02]).lineTo([0.12, 0.08]).moveTo([0, -0.3]).lineTo([0.26, -0.3]).moveTo([0.01, 0.6]).lineTo([0.12, 0.62])), 0.62],
  "'": [p((q) => q.moveTo([0.1, 1.0]).lineTo([0.06, 0.78])), [], 0.2],
  s: [p((q) => q.moveTo([0.32, 0.52]).cubicTo([0.2, 0.7], [0.0, 0.62], [0.06, 0.44], 3).cubicTo([0.1, 0.34], [0.38, 0.34], [0.36, 0.16], 3).cubicTo([0.32, -0.04], [0.1, -0.02], [0.03, 0.1], 3)), p((q) => q.moveTo([0.33, 0.63]).lineTo([0.33, 0.46]).moveTo([0.03, 0.02]).lineTo([0.03, 0.18])), 0.42],
}

function build(D: boolean) {
  undersides(D)
  const part = () => new Sunk(G)
  const rock = part(), grey = part(), slate = part(), glass = part(), brick = part(), oak = part(), glow = part()
  const white = D ? part() : grey, dark = D ? part() : grey, rust = D ? part() : oak, blue = part(), gold = part()
  const n = D ? 12 : 8
  const run = (x: number, s: number, y0: number, y1: number) => (s > 0 ? new Wall([x, y0], [x, y1]) : new Wall([x, y1], [x, y0]))

  // ------------------------------------------------------------ the tower
  const four = sides(A - TH, A + TH, YF, YB), door: Open = { u: TH, hw: 0.9, z0: 0.56, zs: 2.95, rise: 0.9, n }
  const bel: Open = { u: TH, hw: 0.85, z0: 10.1, zs: 12.5 }
  four.forEach((w, i) => {
    const holes = i === 0 ? [door] : []
    if (D) holes.push(bel)
    sheet(rock, w, 0, 2 * TH, LOW, 13.5, holes)
    // belfry: stone frame, louvres, two cusped lights under a square label
    if (D) {
      reveal(grey, w, bel, 0, -0.38, true)
      sheet(dark, w, TH - 0.85, TH + 0.85, 10.1, 12.5, [], -0.38)
      for (let k = 0; k < 6; k++) for (const s of [-1, 1]) block(brick, w, TH + (s < 0 ? -0.83 : 0.06), TH + (s < 0 ? -0.06 : 0.83), 10.14 + k * 0.29, 10.24 + k * 0.29, -0.34, -0.22, 0.03)
      block(grey, w, TH - 0.06, TH + 0.06, 10.1, 12.5, -0.3, -0.06, 0, false)
      for (const s of [-1, 1]) { // tracery: an ogee head to each light under a pierced panel
        const c = TH + s * 0.445, o: Open = { u: c, hw: 0.385, z0: 11.55, zs: 11.6, rise: 0.5, n: 6 }
        sheet(grey, w, c - 0.385, c + 0.385, 11.55, 12.5, [o], -0.1)
        for (const t of [-1, 1]) disc(dark, w, c + t * 0.2, 12.28, 0.11, -0.09, 6)
      }
    } else { pane(slate, w, { ...bel, z0: 10.15 }, 0.04) /* louvres, so no window that would glow */; block(grey, w, TH - 0.08, TH + 0.08, 10.1, 12.4, 0, 0.09, 0, false); pane(grey, w, { ...bel, z0: 12.0 }, 0.07) }
    surround(grey, w, bel, D ? 0.24 : 0.3, 0.05, 10.1, D)
    block(grey, w, TH - 1.32, TH + 1.32, 12.78, 12.95, 0, 0.17, 0.06)
    if (D) for (const s of [-1, 1]) { block(grey, w, TH + s * 1.24 - 0.08, TH + s * 1.24 + 0.08, 12.3, 12.8, 0, 0.13); block(grey, w, TH + s * 1.32 - 0.14, TH + s * 1.32 + 0.14, 12.28, 12.42, 0, 0.17) }
    block(grey, w, 0.4, 2 * TH - 0.4, 9.88, 10.0, 0, 0.09, 0.05)
    block(grey, w, 0.3, 2 * TH - 0.3, 8.2, 8.62, 0, 0.12, 0.1)
    if (i !== 2) { // small window under the band, lintel and sill
      const o: Open = { u: TH, hw: 0.28, z0: 6.55, zs: 7.85 }
      pane(glass, w, o, 0.03)
      if (D) { pane(rust, w, { ...o, hw: 0.28, z0: 6.55 }, 0.02); pane(glass, w, { u: TH, hw: 0.2, z0: 6.64, zs: 7.77 }, 0.035); block(grey, w, TH - 0.43, TH + 0.43, 7.86, 8.22, 0, 0.09); block(grey, w, TH - 0.43, TH + 0.43, 6.32, 6.55, 0, 0.09, 0.05) }
    }
    if (i === 1 || i === 3) { // the slim stone-framed light low on each side
      const o: Open = { u: TH, hw: 0.32, z0: 2.55, zs: 4.4 }
      pane(glass, w, { ...o, hw: D ? 0.2 : 0.32 }, 0.06); if (D) pane(grey, w, o, 0.04)
      surround(grey, w, o, 0.2, 0.08, 2.55, D); if (D) block(grey, w, TH - 0.55, TH + 0.55, 2.34, 2.55, 0, 0.1)
    }
    if (i !== 2) for (const [a, b] of i ? [[0, 2 * TH]] : [[0, TH - 1.4], [TH + 1.4, 2 * TH]]) { block(rock, w, a, b, LOW, 1.1, 0, 0.14, 0, false); block(grey, w, a, b, 1.08, 1.42, 0, 0.17, 0.2) }
    // cornice and parapet
    block(grey, w, -0.08, 2 * TH + 0.08, 13.45, 13.68, 0, 0.08)
  })
  const sq = (h: number, z: number): V3[] => [[A - h, YF + TH - h, z], [A + h, YF + TH - h, z], [A + h, YF + TH + h, z], [A - h, YF + TH + h, z]]
  dark.loft([sq(TH + 0.08, 13.68), sq(TH + 0.13, 13.78), sq(TH + 0.2, 13.92), sq(TH + 0.2, 14.05), sq(PH, 14.1)])
  rock.loft([sq(PH, 14.05), sq(PH, 15.1)])
  if (D) { rock.loft([sq(PH - 0.35, 14.5).reverse(), sq(PH - 0.35, 15.1).reverse()]); sq(PH, 15.1).forEach((q, i) => { const o = sq(PH, 15.1), r = sq(PH - 0.35, 15.1), k = (i + 1) % 4; poly(rock, [o[i], o[k], r[k], r[i]], UP) }); grey.cap(sq(PH - 0.35, 14.5), true) } else grey.cap(sq(PH, 15.1), true)
  // the diagonal buttresses: three stages, each under a sloping stone
  for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
    const r = Math.SQRT1_2, c: P2 = [A + sx * TH, YF + TH + sy * TH], t: P2 = [-sy * r, sx * r], hw = 0.36
    const w = new Wall([c[0] - t[0] * hw, c[1] - t[1] * hw], [c[0] + t[0] * hw, c[1] + t[1] * hw]), L = 2 * hw, in_ = -0.45
    block(rock, w, 0, L, LOW, 8.2, in_, 0.82, 0, false); block(grey, w, -0.03, L + 0.03, 8.12, 8.86, in_, 0.86, 0.5)
    block(rock, w, 0, L, 8.4, 11.2, in_, 0.54, 0, false); block(grey, w, -0.02, L + 0.02, 11.15, 11.66, in_, 0.57, 0.42)
    block(rock, w, 0, L, 11.3, 12.65, in_, 0.16, 0, false); block(grey, w, -0.02, L + 0.02, 12.6, 13.1, in_, 0.19, 0.36)
    block(rock, w, -0.09, L + 0.09, LOW, 1.1, in_, 0.93, 0, false); block(grey, w, -0.12, L + 0.12, 1.08, 1.42, in_, 0.96, 0.2)
  }

  // the door: oak leaves, a glazed tympanum, a deep stone arch under a hood
  const S = four[0], IN = -0.45
  reveal(grey, S, door, 0.1, IN)
  sheet(oak, S, TH - 0.9, TH + 0.9, 0.56, 2.92, [], IN)
  pane(glass, S, { ...door, z0: 2.92 }, IN + 0.01)
  block(rust, S, TH - 0.9, TH + 0.9, 2.84, 3.0, IN, IN + 0.12, 0, false)
  surround(grey, S, door, 0.5, 0.1, 0.56, D)
  if (D) {
    bars(rust, S, { ...door, z0: 2.95 }, [-0.33, 0.33], [], 0.09, IN + 0.05); arc(rust, S, TH, 2.95, 0.8, 0.1, IN + 0.05, 10, 0, 180)
    arc(grey, S, TH, 2.95, 1.4, 0.16, 0.2, 14, 0, 180)
    for (let k = 0; k < 14; k++) { const P = (j: number, o: number) => S.at(TH + 1.56 * Math.cos((Math.PI * j) / 14), 2.95 + 1.56 * Math.sin((Math.PI * j) / 14), o), a = (Math.PI * (k + 0.5)) / 14; poly(grey, [P(k, 0), P(k + 1, 0), P(k + 1, 0.2), P(k, 0.2)], S.dir(Math.cos(a), Math.sin(a))) }
    for (const s of [-1, 1]) { block(grey, S, TH + s * 1.52 - 0.18, TH + s * 1.52 + 0.18, 2.74, 2.95, 0, 0.26); block(dark, S, TH - 0.012 + s * 0.09, TH + 0.012 + s * 0.09, 1.35, 1.95, IN, IN + 0.05, 0, false) }
    block(dark, S, TH - 0.015, TH + 0.015, 0.56, 2.84, IN, IN + 0.015, 0, false)
    for (const s of [-1, 1]) for (const c of [0.2, 0.36, 0.52, 0.68]) for (const [a, b] of [[0.95, 1.2], [1.32, 1.6], [1.72, 2.0], [2.12, 2.4], [2.52, 2.75]]) pane(rust, S, { u: TH + s * (c + 0.03), hw: 0.055, z0: a, zs: b }, IN + 0.012) // the leaves' sunk panels
  }
  for (const s of [-1, 1]) block(grey, S, TH + s * 1.18 - 0.28, TH + s * 1.18 + 0.28, LOW, 0.75, 0, 0.12, 0, false)
  // steps between two capped piers
  const N = D ? 3 : 2
  for (let i = 0; i < N; i++) block(grey, S, TH - 1.32, TH + 1.32, LOW, 0.56 - (i * 0.56) / N, IN, 0.42 + i * (0.72 / (N - 1)), 0, false)
  for (const s of [-1, 1]) {
    const x = TH + s * 1.72
    block(rock, S, x - 0.36, x + 0.36, LOW, 1.0, 0, 0.95, 0, false)
    for (const t of [-1, 1]) poly(grey, [S.at(x + t * 0.42, 0.98, 0), S.at(x + t * 0.42, 0.98, 1.0), S.at(x, 1.42, 0.75), S.at(x, 1.42, 0)], [t, 0, 0.8])
    poly(grey, [S.at(x - 0.42, 0.98, 1.0), S.at(x + 0.42, 0.98, 1.0), S.at(x, 1.42, 0.75)], S.n)
    if (D) poly(grey, [S.at(x - 0.42, 0.98, 1), S.at(x + 0.42, 0.98, 1), S.at(x + 0.42, 0.98, 0), S.at(x - 0.42, 0.98, 0)], [0, 0, -1])
  }
  { // the lantern on its bracket: six lit panes under a pointed copper cap, posts at the corners
    const c = S.at(TH, 0, 0.62), k = 6, r = (z: number, h: number, q = 0): V3[] => Array.from({ length: k }, (_, i) => [c[0] + h * Math.cos((Math.PI * (2 * i + q)) / k), c[1] + h * Math.sin((Math.PI * (2 * i + q)) / k), z])
    const b = D ? 0.13 : 0.2
    glow.loft([r(3.5, b * 0.9), r(3.98, b)]); glow.cap(r(3.5, b * 0.9), false)
    dark.loft([r(3.98, b + 0.03), r(4.36, 0.015)]); dark.cap(r(3.98, b + 0.03), false)
    box(dark, c[0] - 0.012, c[0] + 0.012, c[1] - 0.012, c[1] + 0.012, 4.3, 4.72, false)
    if (D) { dark.loft([r(3.46, b), r(3.52, b)]); dark.cap(r(3.46, b), false); for (const q of r(3.5, b)) box(dark, q[0] - 0.012, q[0] + 0.012, q[1] - 0.012, q[1] + 0.012, 3.5, 4.0, false) }
    block(dark, S, TH - 0.03, TH + 0.03, 4.7, 4.76, 0, 0.66, 0, true); if (D) block(dark, S, TH - 0.07, TH + 0.07, 4.6, 4.95, 0, 0.05)
  }
  if (D) { // the plaque by the door
    const u = TH - 1.95
    block(gold, S, u - 0.38, u + 0.38, 1.63, 2.27, 0, 0.05); pane(dark, S, { u, hw: 0.355, z0: 1.66, zs: 2.24 }, 0.055)
    line(gold, S, "ST PHILIPS", u, 1.985, 0.07, 0.013, 0.06, true); line(gold, S, 'EPISCOPAL CHURCH', u, 1.885, 0.053, 0.011, 0.06, true, 0.2); line(gold, S, 'WELCOME', u, 1.72, 0.045, 0.01, 0.06, true)
    ink(gold, S, [[[0, -0.5], [0, 0.5]], [[-0.28, 0.18], [0.28, 0.18]]], u, 2.145, 0.12, 0.012, 0.06)
  }

  // ------------------------------------------------------------ nave and chancel under one ridge
  const RD = 10.7, EV = 5.5, NH = 4.85, WH = 4.45, CH = 3.75, YA = -20.3, YC = 5.7, YE = 11.2, mr = (d: number) => RD - (d * (RD - EV)) / NH
  gabled(slate, 'y', A, YA - 0.25, YC, RD, [NH, EV], [NH, EV], 0.3, 0.5)
  gabled(slate, 'y', A, YC, YE - 0.3, RD, [CH + 0.3, mr(CH + 0.3)], [CH + 0.3, mr(CH + 0.3)], 0.3, 0.4)
  const front = new Wall([A - WH, YA], [A + WH, YA])
  sheet(rock, front, 0, 2 * WH, LOW, [[0, mr(WH) - 0.1], [WH, RD - 0.1], [2 * WH, mr(WH) - 0.1]])
  for (const s of [-1, 1]) {
    beam(rust, [A + s * 2.4, YA - 0.28, mr(2.4) - 0.36], [A + s * NH, YA - 0.28, EV - 0.33], [0, 1, 0], 0.22, 0.34) // dark verge boards
    const f = new Wall([Math.min(A + s * TH, A + s * WH), YA], [Math.max(A + s * TH, A + s * WH), YA]); block(rock, f, 0, f.len, LOW, 1.1, 0, 0.12, 0, false); block(grey, f, 0, f.len, 1.08, 1.42, 0, 0.15, 0.2)
    const w = run(A + s * WH, s, YA, YC), at = (y: number) => (s > 0 ? y - YA : YC - y), end = s > 0 ? -3 : -12
    sheet(rock, w, 0, w.len, LOW, EV)
    { const a = Math.min(at(YA), at(end)), b = Math.max(at(YA), at(end)); block(rock, w, a, b, LOW, 1.1, 0, 0.12, 0, false); block(grey, w, a, b, 1.08, 1.42, 0, 0.15, 0.2) }
    for (const y of s > 0 ? [-18, -13.8, -9.6, -5.4] : [-18, -13.8]) { // two lights and a quatrefoil under one segmental head
      const u = at(y), o: Open = { u, hw: 0.6, z0: 2.45, zs: 4.3, rise: 0.45, n: D ? 8 : 6 }
      pane(glass, w, o, 0.05); surround(grey, w, o, 0.24, 0.12, 2.45, D)
      block(grey, w, u - 0.85, u + 0.85, 2.22, 2.46, 0, 0.16, 0.08)
      if (!D) { bars(grey, w, o, [0], [], 0.16, 0.09); continue }
      bars(grey, w, o, [0], [], 0.12, 0.09, 4.0)
      sheet(grey, w, u - 0.6, u + 0.6, 3.85, [[u - 0.6, 4.3], [u - 0.42, 4.6], [u, 4.75], [u + 0.42, 4.6], [u + 0.6, 4.3]], [-1, 1].map((t) => ({ u: u + t * 0.315, hw: 0.25, z0: 3.8, zs: 3.84, rise: 0.27, n: 6 })), 0.085)
      disc(glass, w, u, 4.4, 0.24, 0.095, 8); for (const t of [-1, 1]) disc(glass, w, u + t * 0.42, 4.28, 0.07, 0.095, 5)
      for (const t of [-1, 1]) for (const z of [2.8, 3.45]) block(grey, w, u + t * 0.91 - 0.12, u + t * 0.91 + 0.12, z, z + 0.32, 0, 0.1, 0, false)
    }
    for (const y of s > 0 ? [-20, -15.9, -11.7, -7.5] : [-20, -15.9]) {
      const u = at(y)
      block(rock, w, u - 0.38, u + 0.38, LOW, 3.75, 0, 0.8, 0, false); block(grey, w, u - 0.42, u + 0.42, 3.7, 4.2, 0, 0.84, 0.4)
      block(rock, w, u - 0.38, u + 0.38, 4.0, 4.8, 0, 0.36, 0, false); block(grey, w, u - 0.41, u + 0.41, 4.75, 5.1, 0, 0.4, 0.25)
      block(grey, w, u - 0.42, u + 0.42, 1.08, 1.42, 0, 0.95, 0.2); block(rock, w, u - 0.4, u + 0.4, LOW, 1.1, 0, 0.92, 0, false)
    }
    block(rust, w, 0, w.len, EV - 0.32, EV - 0.02, 0, 0.42, 0, false)
    const c = run(A + s * CH, s, YC, YE); sheet(rock, c, 0, c.len, LOW, mr(CH))
    const step = s > 0 ? new Wall([A + WH, YC], [A + CH, YC]) : new Wall([A - CH, YC], [A - WH, YC]); sheet(rock, step, 0, step.len, LOW, mr(CH))
  }
  const gn = new Wall([A + CH, YE], [A - CH, YE])
  gableEnd(rock, grey, gn, 0, 2 * CH, LOW, 7.0, 11.05, 0.35, [], 0.35)
  // the lower aisles: long to the west, short to the east, where it runs on past the nave to the chancel wall
  const aisle = (s: number, x: number, y0: number, y1: number, z: number) => {
    const xi = s > 0 ? A + CH : A - WH - 0.2, hr = s > 0 ? 5.56 : EV - 0.35, w = run(x - s * 0.25, s, y0 + 0.2, y1 - 0.2)
    poly(slate, [[xi, y0, hr], [x, y0, z], [x, y1, z], [xi, y1, hr]], [s * 0.2, 0, 1])
    poly(rust, [[x, y0, z], [x, y1, z], [x, y1, z - 0.25], [x, y0, z - 0.25]], [s, 0, 0])
    if (D) poly(rust, [[x, y0, z - 0.25], [x, y1, z - 0.25], [x - s * 0.3, y1, z - 0.25], [x - s * 0.3, y0, z - 0.25]], [0, 0, -1])
    sheet(rock, w, 0, w.len, LOW, z - 0.05); block(grey, w, 0, w.len, 1.08, 1.42, 0, 0.12, 0.2)
    for (const [y, m] of [[y0 + 0.2, -1], [y1 - 0.2, 1]]) {
      const l = Math.min(xi, x - s * 0.25), r = Math.max(xi, x - s * 0.25), e = m < 0 ? new Wall([l, y], [r, y]) : new Wall([r, y], [l, y]), hi = hr - 0.03, up = (m < 0) === (s < 0)
      sheet(rock, e, 0, e.len, LOW, up ? [[0, z - 0.02], [e.len, hi]] : [[0, hi], [e.len, z - 0.02]])
      if (s < 0 && m < 0) { // the side door of leaded glass beside the breezeway
        const o: Open = { u: 14.55 - l, hw: 0.46, z0: 0.95, zs: 2.6, rise: 0.25, n: 6 }
        block(grey, e, 0, e.len, 1.08, 1.42, 0, 0.12, 0.2)
        pane(glass, e, { ...o, z0: 0.7 }, 0.14); surround(grey, e, o, 0.26, 0.18, 0.4, D); block(grey, e, o.u - 0.75, o.u + 0.75, LOW, 0.7, 0, 0.6, 0, false)
      }
    }
  }
  aisle(-1, 11.8, -12, 5.6, 3.7); aisle(1, 28.6, -3, 8.6, 3.7)

  // ------------------------------------------------------------ the Parish House
  const RP = 12, EP = 7.2, B = 5
  gabled(slate, 'x', -6.2, -25.6, 4.05, RP, [B + 0.1, EP], [B + 0.1, EP], 0.28, 0.4)
  const wing = (w: Wall, holes: [number, number, number, number][]) => { // paired casements in white frames over a stone sill
    for (const [u, z0, z1, hw] of holes) {
      pane(white, w, { u, hw, z0, zs: z1 }, 0.05)
      for (const s of [-1, 1]) pane(glass, w, { u: u + s * hw * 0.5, hw: hw * 0.33, z0: z0 + 0.12, zs: z1 - 0.12 }, 0.08)
      if (D) { block(grey, w, u - hw - 0.12, u + hw + 0.12, z0 - 0.17, z0, 0, 0.12); for (const s of [-1, 1]) bars(white, w, { u: u + s * hw * 0.5, hw: hw * 0.33, z0: z0 + 0.12, zs: z1 - 0.12 }, [0], [z0 + (z1 - z0) / 3, z0 + (2 * (z1 - z0)) / 3], 0.035, 0.095) }
    }
  }
  const butt = (w: Wall, u: number, top = 5.6) => {
    block(brick, w, u - 0.27, u + 0.27, LOW, 3.8, 0, 0.62, 0, false); block(grey, w, u - 0.29, u + 0.29, 3.75, 4.1, 0, 0.65, 0.3)
    block(brick, w, u - 0.27, u + 0.27, 3.9, top - 0.2, 0, 0.33, 0, false); block(grey, w, u - 0.29, u + 0.29, top - 0.25, top, 0, 0.36, 0.15)
  }
  const south = new Wall([-25.3, -11], [3.9, -11]), north = new Wall([3.9, -1.4], [-25.3, -1.4]), U: [number, number] = [5.45, 7.0], Lo: [number, number] = [2.25, 3.9]
  sheet(brick, south, 0, south.len, LOW, EP); sheet(brick, north, 0, north.len, LOW, EP)
  if (D) block(brick, south, 0, south.len, EP - 0.4, EP - 0.12, 0, 0.1, 0, false)
  wing(south, [...[-1.1, 2.3].flatMap((x) => [[x + 25.3, ...U, 0.62], [x + 25.3, ...Lo, 0.62]])] as [number, number, number, number][])
  butt(south, 0.45 + 25.3); butt(south, 3.6 + 25.3)
  gableEnd(brick, grey, new Wall([3.9, -11], [3.9, -1.4]), 0, 9.6, LOW, 7.15, 11.85, 0.3, [], 0.26)
  gableEnd(brick, grey, new Wall([-25.4, -1.4], [-25.4, -11]), 0, 9.6, LOW, 7.15, 11.85, 0.3, [], 0.26)
  // the middle cross gable, front and back
  const X = -8
  gabled(slate, 'y', X, -14.4, 1.9, RP, [B, EP], [B, EP], 0.28, 0.4)
  for (const [w, st] of [[new Wall([X - 4.8, -14.6], [X + 4.8, -14.6]), 1], [new Wall([X + 4.8, 2], [X - 4.8, 2]), 0]] as [Wall, number][]) {
    gableEnd(brick, grey, w, 0, 9.6, LOW, 7.1, 11.85, 0.35, [], 0.26)
    pane(glass, w, { u: 4.8, hw: 0.16, z0: 8.1, zs: 9.6 }, 0.05); if (D) surround(white, w, { u: 4.8, hw: 0.16, z0: 8.1, zs: 9.6 }, 0.07, 0.07, 8.1, false), block(grey, w, 4.5, 5.1, 7.93, 8.1, 0, 0.1)
    if (st) { wing(w, [2.1, 4.8, 7.5].flatMap((u) => [[u, 4.35, 6.05, 0.58], [u, 1.4, 3.0, 0.58]]) as [number, number, number, number][]); for (const u of [0.3, 9.3]) butt(w, u) }
  }
  for (const s of [-1, 1]) for (const [a, b] of [[-14.6, -11], [-1.4, 2]]) { const w = run(X + s * 4.75, s, a, b); sheet(brick, w, 0, w.len, LOW, EP + 0.1) }
  // the 2007 wing towards the corner, with its gabled entrance
  const Q = -19.6
  gabled(slate, 'y', Q, -25.5, -6.2, RP - 0.1, [5.75, EP], [5.75, EP], 0.28, 0.4)
  const gs = new Wall([Q - 5.5, -25.7], [Q + 5.5, -25.7])
  gableEnd(brick, grey, gs, 0, 11, LOW, 7.1, 11.8, 0.35, [], 0.26)
  wing(gs, [2.4, 5.5, 8.6].flatMap((u) => [[u, 4.35, 6.05, 0.6], [u, 1.4, 3.0, 0.6]]) as [number, number, number, number][]); for (const u of [0.3, 10.7]) butt(gs, u)
  pane(glass, gs, { u: 5.5, hw: 0.16, z0: 8.1, zs: 9.6 }, 0.05)
  for (const s of [-1, 1]) { const w = run(Q + s * 5.45, s, -25.7, -11); sheet(brick, w, 0, w.len, LOW, EP); for (const y of [-23, -14]) wing(w, [[s > 0 ? y + 25.7 : -11 - y, 4.35, 6.05, 0.6], [s > 0 ? y + 25.7 : -11 - y, 1.4, 3.0, 0.6]]) }
  gabled(slate, 'x', -17.4, -17.2, -11.5, 9.2, [2.4, 6.9], [2.4, 6.9], 0.2, 0.2)
  const ent = new Wall([-11.4, -19.6], [-11.4, -15.2])
  gableEnd(brick, grey, ent, 0, 4.4, LOW, 6.8, 9.05, 0.3, [], 0.24)
  for (const [y, a, b] of [[-19.6, -14.2, -11.4], [-15.2, -11.4, -14.2]]) { const w = new Wall([a, y], [b, y]); sheet(brick, w, 0, 2.8, LOW, 6.9) }
  { const o: Open = { u: 2.2, hw: 0.95, z0: 0.1, zs: 2.55, rise: 0.75, n }; pane(oak, ent, { ...o, z0: 0 }, 0.04); if (D) pane(glass, ent, { ...o, z0: 2.45 }, 0.05); surround(grey, ent, o, 0.36, 0.12, 0, D); wing(ent, [[2.2, 4.6, 6.2, 0.6]]) }
  // chimneys
  for (const [x, y, w, d, z] of [[-2.4, -3.4, 1.3, 1.8, 13.1], [-8.6, 7.8, 1.5, 0.7, 8.8]]) { box(brick, x - w / 2, x + w / 2, y - d / 2, y + d / 2, 5, z, false); box(grey, x - w / 2 - 0.08, x + w / 2 + 0.08, y - d / 2 - 0.08, y + d / 2 + 0.08, z, z + 0.22, true, D) }

  // the lower north hall, its gabled bays on the street side, and the covered walk behind the court
  const H = -9, HR = 6.9, HE = 5
  gabled(slate, 'y', H, 1.9, 31.5, HR, [8, HE], [8, HE], 0.25, 0.3)
  sheet(brick, new Wall([H + 7.7, 31.4], [H - 7.7, 31.4]), 0, 15.4, LOW, [[0, HE], [7.7, HR - 0.05], [15.4, HE]])
  for (const s of [-1, 1]) { const w = run(H + s * 7.7, s, 1.9, 31.4); sheet(brick, w, 0, w.len, LOW, HE) }
  box(brick, -14, -4.2, 31.3, 32.2, LOW, 5.6, false); box(grey, -14.1, -4.1, 31.3, 32.3, 5.55, 5.8, true, D)
  for (const y of [8, 23.8]) {
    gabled(slate, 'x', y, -20.6, -10, HR - 0.1, [2.7, 4.1], [2.7, 4.1], 0.2, 0.25)
    gableEnd(brick, grey, new Wall([-20.4, y + 2.5], [-20.4, y - 2.5]), 0, 5, LOW, 4.2, 6.75, 0.3, [], 0.24)
    for (const m of [-1, 1]) sheet(brick, m < 0 ? new Wall([-20.4, y - 2.5], [-16.7, y - 2.5]) : new Wall([-16.7, y + 2.5], [-20.4, y + 2.5]), 0, 3.7, LOW, 4.2)
  }
  gabled(slate, 'x', 25.4, -4.5, 19, 5.4, [2, 3.3], [2, 3.3], 0.22, 0.4)
  sheet(brick, new Wall([19, 27], [-1.3, 27]), 0, 20.3, LOW, 3.3)
  { // piers of the walk, open to the court, and the pavilion at its end
    const w = new Wall([-1.3, 23.8], [17.9, 23.8]), k = D ? 7 : 5, bay = w.len / k
    const o: Open[] = Array.from({ length: k }, (_, i) => ({ u: bay * (i + 0.5), hw: bay / 2 - 0.3, z0: LOW, zs: 2.2, rise: 0.4, n: 6 }))
    sheet(brick, w, 0, w.len, LOW, 3.3, o); for (const q of o) reveal(brick, w, q, 0, -0.35, false)
    sheet(brick, w, 0, w.len, LOW, 3.2, [], -3)
    const c: P2 = [20.4, 25.3], h = 2.9, e: V3[] = [[-h, -h], [h, -h], [h, h], [-h, h]].map(([x, y]): V3 => [c[0] + x, c[1] + y, 3.4])
    e.forEach((a, i) => { const b = e[(i + 1) % 4], m: V3 = [(a[0] + b[0]) / 2 - c[0], (a[1] + b[1]) / 2 - c[1], 2]; poly(slate, [a, b, [c[0], c[1], 6.2]], m); poly(oak, [a, b, [b[0], b[1], 3.2], [a[0], a[1], 3.2]], [m[0], m[1], 0]) })
    if (D) poly(oak, e.map(([x, y]): V3 => [x, y, 3.2]), [0, 0, -1])
    for (const x of [-1, 1]) for (const y of [-1, 1]) box(brick, c[0] + x * 2.4 - 0.3, c[0] + x * 2.4 + 0.3, c[1] + y * 2.4 - 0.3, c[1] + y * 2.4 + 0.3, LOW, 3.3, false)
  }
  // the brick breezeway between parish house and church: one stone-hooded arch to the street
  { const w = new Wall([4, -10.2], [11.95, -10.2]), a: Open[] = [{ u: 6.55, hw: 0.95, z0: 0.3, zs: 2.5, rise: 0.5, n }, { u: 3.1, hw: 1.1, z0: 0.3, zs: 2.5, rise: 0.5, n }]
    sheet(brick, w, 0, w.len, LOW, 3.4, a); for (const o of a) { reveal(brick, w, o, 0, -0.4, false); surround(grey, w, o, 0.26, 0.1, 1.8, D) }
    sheet(brick, w, 0, w.len, LOW, 3.4, [], -2.6); sheet(brick, new Wall([11.95, -7], [4, -7]), 0, w.len, LOW, 3.4); box(grey, 3.9, 12.05, -10.3, -6.9, 3.4, 3.65, true, D) }

  if (D) { // the lawn sign: gold on blue in a curved brick surround, over a planter
    const w = new Wall([1.45, -25.3], [4.15, -25.3]), c = 1.35, arch = (hw: number, z: number, r: number): P2[] => Array.from({ length: 9 }, (_, i) => { const x = -1 + i / 4; return [c + x * hw, z + r * (0.5 + 0.5 * Math.cos(Math.PI * x))] })
    const t = arch(1.35, 2.3, 0.35), b = arch(0.98, 2.05, 0.3)
    sheet(brick, w, 0, 2.7, LOW, t); sheet(brick, w, 0, 2.7, LOW, t, [], -0.5, true)
    for (let i = 0; i < 8; i++) poly(brick, [w.at(...t[i]), w.at(...t[i + 1]), w.at(...t[i + 1], -0.5), w.at(...t[i], -0.5)], UP)
    for (const [u, s] of [[0, -1], [2.7, 1]]) poly(brick, [w.at(u, LOW), w.at(u, 2.3), w.at(u, 2.3, -0.5), w.at(u, LOW, -0.5)], w.dir(s, 0))
    sheet(blue, w, c - 0.98, c + 0.98, 1.08, b, [], 0.03)
    let u = c - 0.8
    for (const k of "St.Philip's") { const [a, f, adv] = OLD[k]; ink(gold, w, a, u, 1.66, 0.29, 0.042, 0.045); ink(gold, w, f, u, 1.66, 0.29, 0.016, 0.045); u += adv * 0.29 * 0.99 }
    line(gold, w, 'EPISCOPAL CHURCH', c, 1.4, 0.095, 0.015, 0.045, true, 0.24)
    block(white, w, c - 0.14, c + 0.14, 2.08, 2.4, 0.03, 0.06); block(blue, w, c - 0.13, c, 2.25, 2.39, 0.03, 0.065)
    block(brick, w, -0.7, 3.4, LOW, 0.62, 0, 0.75, 0, false); block(grey, w, -0.62, 3.32, 0.6, 0.63, 0, 0.67, 0, false)
  }
  return { rock, grey, slate, glass, brick, oak, glow, white, dark, rust, blue, gold }
}

if (import.meta.main) {
  for (const D of [false, true]) {
    const q = build(D)
    emit('dur-st-philips-church', "St. Philip's Episcopal Church", [
      { part: q.rock, material: finish('red-brown-sandstone', 0xa27b6d) },
      { part: q.grey, material: finish('grey-limestone', 0xd3cec0) },
      { part: q.slate, material: finish('blue-slate', 0x93a0ae) },
      { part: q.glass, material: PALETTE.window },
      { part: q.brick, material: finish('pink-brick', 0xb98f80) },
      { part: q.oak, material: finish('oak', 0xa67a4e) },
      { part: q.glow, material: finish('neon-lantern', 0xf6cf73) },
      ...(D ? [
        { part: q.white, material: finish('white-frames', 0xf0eee6) },
        { part: q.dark, material: finish('dark-metal', 0x5c5b57) },
        { part: q.rust, material: finish('brown-copper', 0x73594c) },
        { part: q.blue, material: finish('sign-blue', 0x34507e) },
        { part: q.gold, material: finish('sign-gold', 0xdcb55c) },
      ] : []),
    ], { osm: 'way/119077455', bearing: 34.4, height: 16.7 }, D)
  }
}
