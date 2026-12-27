/**
 * Hotel Stadt Hamburg, Westerland, Sylt: procedural, CC0-1.0.
 * bun generators/sylt-hotel-stadt-hamburg.ts
 *
 * A whitewashed brick house under a slate saddle roof: the middle gable with a
 * stepped parapet, trefoil window and the name in gold, a blue door between
 * pilasters, blue-framed white casements, flat-roofed dormers; a gabled west
 * wing, a low flat-roofed restaurant wing round the corner to the square, and
 * a saddle-roofed north wing, all joined by flat roofs round a small court.
 *
 * Frame: bearing 357.8 (Strandstrasse runs along x), origin at the OSM
 * outline's centroid. Authored in the survey's frame in metres NHN, then moved
 * (SHIFT) onto the OSM outline, 1.7 m south of the survey. y = 0 is 2 m NHN:
 * the map's terrain has a pit at 2.3 m under the north wing, and the street
 * lies at 4.6 m, so walls run well below the pavement.
 *
 * The wall kit comes from sylt-st-severin.ts, roofs and boards
 * from sylt-rathaus.ts.
 *
 * Sources
 * - Surface model bDOM20 (2024), terrain DGM1, LoD2 building model, aerial:
 *   (c) GeoBasis-DE/LVermGeo SH/CC BY 4.0, https://geodaten.schleswig-holstein.de
 * - OSM way/200199699 (ODbL), identity and place. Wikidata Q111388511.
 * - Photos, all on https://commons.wikimedia.org/wiki/File:...
 *   Hotel_Stadt_Hamburg,_Westerland_(Sylt).jpg, Gerd Fahrenhorst, CC BY 4.0 (south front, 2022)
 *   Sylt_26.08.2013_10-55-29.jpg, Dirk Ingo Franke, CC BY 3.0 (south front, 2013)
 *   Strandstr,_Westerland,_Sylt_(LRM_20220313_085521).jpg, Matti Blume, CC BY-SA 4.0 (east side, 2022)
 *
 * Lettering traced from the 2013 photo as roman capitals.
 *
 * Measured (surface model): plan, ridges at 12 to 13 m NHN, slopes, flat roofs
 *   at 8.35, long dormers of the back part, roof plant. Measured by a joint
 *   camera fit of the two front photos (0.1 to 0.2 m): the whole middle gable,
 *   door, front windows, dormers, eaves, chimney; from the east photo (0.3 m):
 *   the restaurant wing's windows and gutter, the east gable.
 * Estimated: the third window of each group behind the poster column and the
 *   trees, the restaurant wing's south windows, the rear dormers' windows.
 * Invented: windows on the lane, on the yard and court sides and on the north
 *   wing, in the visible sides' rhythm; no photo shows them.
 * Left out: hedge, fence, sunshades, lamps, flower boxes, trees.
 */
import { Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { archBand, box, flat, outline, poly, rect, relief, wall, write, type Face, type Layer, type Opening, type UZ } from './sylt-st-severin'
import { inset } from './sylt-st-niels'
import { bar, plate, sheet, slab, verge, zAt, type Prof } from './sylt-rathaus'

// Built in the survey's frame (x along Strandstraße, y to the back, heights in metres NHN), then moved to the anchor.
const SHIFT: V3 = [2.68, 6.1, -2]
const FLAT = 8.35 // the flat roofs behind and beside the old house

const MAIN: Prof = [[-28.2, 7.3], [-22.1, 12.15], [-16.9, 8.02]]
const WING: Prof = [[-20.25, 7.56], [-14.45, 12.25], [-8.65, 7.56]]
const HIGH: Prof = [[-21.05, 8.3], [-15.2, 13], [-9.35, 8.3]]
const SIDE: Prof = [[-20.95, 10.1], [-18.7, 11.9], [-16.45, 10.1]]
const GABLE: Prof = [[-2.8, 9.98], [-0.28, 12], [2.24, 9.98]]
const NORTH: Prof = [[-6.15, 7.5], [0, 12], [6.15, 7.5]]

type Nib = [u: number, v: number, w: number]
const STEM = 0.21, HAIR = 0.095, SERIF = 0.08
const stem = (u: number, l = 0.13, r = 0.13): Nib[][] => [[[u, 0, STEM], [u, 1, STEM]], ...[SERIF / 2, 1 - SERIF / 2].map((v): Nib[] => [[u - STEM / 2 - l, v, SERIF], [u + STEM / 2 + r, v, SERIF]])]
const foot = (u: number, v: number, e: number): Nib[] => [[u - e, v, SERIF], [u + e, v, SERIF]]
const line = (a: UZ, b: UZ, w: number): Nib[] => [[...a, w], [...b, w]]
/** Part of an ellipse whose stroke swells at its sides. */
const bowl = (u: number, v: number, a: number, b: number, d0: number, d1: number, n: number): Nib[] => Array.from({ length: n + 1 }, (_, i): Nib => { const t = ((d0 + ((d1 - d0) * i) / n) * Math.PI) / 180, c = Math.cos(t); return [u + a * c, v + b * Math.sin(t), HAIR + (STEM + 0.02 - HAIR) * c * c] })
/** Roman capitals after the photo, in cap heights: advance and strokes. */
const ROMAN: Record<string, [number, Nib[][]]> = {
  H: [1, [...stem(0.24), ...stem(0.76), line([0.24, 0.52], [0.76, 0.52], HAIR)]],
  O: [1.03, [bowl(0.515, 0.5, 0.41, 0.465, 0, 360, 18)]],
  T: [0.86, [...stem(0.43).filter((_, i) => i !== 2), line([0.03, 0.955], [0.83, 0.955], HAIR), line([0.07, 0.99], [0.07, 0.72], 0.075), line([0.79, 0.99], [0.79, 0.72], 0.075)]],
  E: [0.82, [...stem(0.24), line([0.24, 0.955], [0.73, 0.955], HAIR), line([0.24, 0.52], [0.6, 0.52], HAIR), line([0.24, 0.045], [0.77, 0.045], HAIR), line([0.71, 0.99], [0.71, 0.76], 0.075), line([0.59, 0.66], [0.59, 0.38], 0.07), line([0.76, 0.01], [0.76, 0.27], 0.075)]],
  L: [0.8, [...stem(0.24), line([0.24, 0.045], [0.74, 0.045], HAIR), line([0.74, 0.01], [0.74, 0.3], 0.075)]],
  S: [0.7, [[[0.58, 0.8, 0.07], [0.5, 0.91, 0.09], [0.34, 0.955, 0.1], [0.19, 0.87, 0.16], [0.18, 0.7, 0.2], [0.35, 0.55, 0.22], [0.52, 0.41, 0.22], [0.55, 0.22, 0.18], [0.44, 0.09, 0.13], [0.3, 0.045, 0.1], [0.16, 0.1, 0.09], [0.09, 0.22, 0.07]], line([0.59, 0.98], [0.59, 0.68], 0.07), line([0.08, 0.02], [0.08, 0.33], 0.07)]],
  A: [1, [line([0.17, 0.04], [0.48, 0.98], HAIR), line([0.49, 0.99], [0.8, 0.04], STEM), line([0.27, 0.33], [0.72, 0.33], HAIR), foot(0.17, 0.04, 0.16), foot(0.81, 0.04, 0.19)]],
  D: [1.03, [...stem(0.24, 0.13, 0), line([0.24, 0.955], [0.5, 0.955], HAIR), line([0.24, 0.045], [0.5, 0.045], HAIR), bowl(0.48, 0.5, 0.42, 0.455, -90, 90, 9)]],
  M: [1.24, [line([0.2, 0.04], [0.26, 0.96], HAIR), line([0.27, 0.97], [0.6, 0.1], STEM), line([0.6, 0.06], [0.95, 0.96], HAIR), line([0.96, 0.98], [1.03, 0.04], STEM), foot(0.2, 0.04, 0.15), foot(1.03, 0.04, 0.2), foot(0.2, 0.96, 0.12), foot(1.02, 0.96, 0.13)]],
  B: [0.83, [...stem(0.24, 0.13, 0), line([0.24, 0.955], [0.45, 0.955], HAIR), line([0.24, 0.53], [0.48, 0.53], HAIR), line([0.24, 0.045], [0.45, 0.045], HAIR), bowl(0.43, 0.745, 0.22, 0.21, -90, 90, 6), bowl(0.43, 0.285, 0.29, 0.24, -90, 90, 7)]],
  U: [0.98, [[[0.24, 1, STEM], [0.24, 0.36, STEM], [0.29, 0.16, 0.18], [0.41, 0.06, 0.12], [0.55, 0.05, HAIR], [0.69, 0.13, HAIR], [0.76, 0.3, HAIR], [0.77, 1, HAIR]], foot(0.24, 0.96, 0.23), foot(0.77, 0.96, 0.17)]],
  R: [0.97, [...stem(0.24), line([0.24, 0.955], [0.46, 0.955], HAIR), line([0.24, 0.5], [0.5, 0.5], HAIR), bowl(0.44, 0.73, 0.26, 0.225, -90, 90, 7), line([0.46, 0.5], [0.83, 0.05], STEM), foot(0.85, 0.04, 0.12)]],
  G: [1.05, [bowl(0.53, 0.5, 0.42, 0.455, 48, 318, 13), line([0.84, 0.98], [0.84, 0.7], 0.07), line([0.83, 0.02], [0.83, 0.44], STEM), foot(0.83, 0.43, 0.2)]],
  ' ': [0.42, []],
}
/** Raised letters with closed sides, spaced to run from u0 to u1. */
function roman(part: Part, P: Face, text: string, u0: number, u1: number, z: number, h: number) {
  const sum = [...text].reduce((n, c) => n + ROMAN[c][0], 0), gap = ((u1 - u0) / h - sum) / (text.length - 1), D = 0.07
  let at = 0
  for (const c of text) {
    for (const path of ROMAN[c][1]) {
      const n = path.length, loop = n > 3 && Math.hypot(path[0][0] - path[n - 1][0], path[0][1] - path[n - 1][1]) < 1e-6
      const edge = path.map(([u, v, w], i) => {
        const a = path[i ? i - 1 : loop ? n - 2 : 0], b = path[i < n - 1 ? i + 1 : loop ? 1 : n - 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), x = (-(b[1] - a[1]) / l) * (w / 2), y = ((b[0] - a[0]) / l) * (w / 2)
        const p = (s: number, d: number) => P(u0 + (at + u + s * x) * h, z + (v + s * y) * h, d)
        return { L: p(1, -D), R: p(-1, -D), l: p(1, 0.02), r: p(-1, 0.02) }
      })
      for (let i = 0; i < n - 1; i++) { const a = edge[i], b = edge[i + 1]; part.quad(a.R, b.R, b.L, a.L); part.quad(a.L, b.L, b.l, a.l); part.quad(b.R, a.R, a.r, b.r) }
      if (!loop) { const a = edge[0], b = edge[n - 1]; part.quad(a.R, a.L, a.l, a.r); part.quad(b.L, b.R, b.r, b.l) }
    }
    at += ROMAN[c][0] + gap
  }
}

function build(detail: boolean): Layer[] {
  const white = new Part(), slate = new Part(), blue = new Part(), glass = new Part(), brick = new Part(), gold = new Part()
  const W = [{ part: white, to: () => 1e6 }]
  const under = (p: Prof) => (u: number) => zAt(p, u) - 0.12

  /** White casements in a blue frame, set back in the wall; a panel with closed sides from afar. */
  const win = (P: Face, u: number, w: number, z0: number, z1: number, head: Opening['head'] = 'segment', cols = 2): Opening[] => {
    if (!detail) {
      relief(blue, P, outline(u, w, z0, z1, head, 4), 0.05); relief(glass, P, rect(u - w / 2 + 0.12, u + w / 2 - 0.12, z0 + 0.12, z1 - (head === 'segment' ? w * 0.2 : 0) - 0.06), 0.12)
      return []
    }
    const D = 0.17, Q = inset(P, D), top = head === 'segment' ? z1 - w * 0.2 : z1, zt = z0 + (top - z0) * 0.52, f = 0.075, cw = w / cols
    const arc = (x: number) => (head === 'segment' ? z1 - w * 0.2 * ((2 * (x - u)) / w) ** 2 : z1)
    // blue: the frame, its posts and the transom
    for (const s of [-1, 1]) bar(blue, Q, rect(Math.min(u + s * w / 2, u + s * (w / 2 - f)), Math.max(u + s * w / 2, u + s * (w / 2 - f)), z0, top + 0.02), 0.14)
    for (let i = 1; i < cols; i++) bar(blue, Q, rect(u - w / 2 + i * cw - f / 2, u - w / 2 + i * cw + f / 2, z0, arc(u - w / 2 + i * cw) - 0.02), 0.13)
    bar(blue, Q, rect(u - w / 2, u + w / 2, zt - f / 2, zt + f / 2), 0.135); bar(blue, Q, rect(u - w / 2, u + w / 2, z0, z0 + f), 0.14)
    if (head === 'segment') relief(blue, Q, [[u - w * 0.44, top + 0.04], [u + w * 0.44, top + 0.04], ...[0.44, 0.23, 0, -0.23, -0.44].map((k): UZ => [u + k * w, arc(u + k * w) + 0.02])], 0.14)
    else bar(blue, Q, rect(u - w / 2, u + w / 2, z1 - f, z1), 0.14)
    // white sashes and glazing bars
    for (let i = 0; i < cols; i++) {
      const a = u - w / 2 + i * cw + (i ? f / 2 : f), b = u - w / 2 + (i + 1) * cw - (i < cols - 1 ? f / 2 : f)
      for (const [c, d, rows] of [[z0 + f, zt - f / 2, 2], [zt + f / 2, head === 'segment' ? top + 0.06 : top - f, 2]]) {
        for (const [p, q] of [[a, a + 0.05], [b - 0.05, b]]) bar(white, Q, rect(p, q, c, d), 0.08)
        for (const [p, q] of [[c, c + 0.05], [d - 0.05, d]]) bar(white, Q, rect(a, b, p, q), 0.08)
        bar(white, Q, rect((a + b) / 2 - 0.013, (a + b) / 2 + 0.013, c, d), 0.065)
        for (let k = 1; k < rows; k++) bar(white, Q, rect(a, b, c + ((d - c) * k) / rows - 0.013, c + ((d - c) * k) / rows + 0.013), 0.065)
      }
    }
    relief(white, P, rect(u - w / 2 - 0.04, u + w / 2 + 0.04, z0 - 0.09, z0 + 0.03), 0.07, D)
    return [{ u, w, z0, z1, head, n: 8, fill: glass, depth: D, reveal: white }]
  }
  /** Trefoil window in a round frame. */
  const rose = (P: Face, u: number, z: number, r: number) => {
    const n = detail ? 16 : 8, disc = (q: number): UZ[] => Array.from({ length: n }, (_, i): UZ => [u + q * Math.cos((2 * Math.PI * i) / n), z + q * Math.sin((2 * Math.PI * i) / n)])
    relief(glass, P, disc(r), 0.065)
    if (!detail) return
    archBand(white, P, u, z, r - 0.02, r + 0.14, 0.13, 20, 0, 360)
    for (let k = 0; k < 3; k++) { const a = Math.PI / 2 + (k * 2 * Math.PI) / 3; archBand(white, P, u + 0.13 * Math.cos(a), z + 0.13 * Math.sin(a), 0.14, 0.18, 0.13, 10, 0, 360) }
  }
  const MX = (a: number, c: number, z: number): V3 => [a, c, z], MY = (a: number, c: number, z: number): V3 => [c, a, z]

  // ================================================================ the old house on the street
  const S = flat(0, -27.7, 1, 0)
  const GW = [-7.72, -5.26, -2.78, 1.83, 3.82, 5.81, 7.8]
  const REAR = MAIN.slice(1), FRONT = MAIN.slice(0, 2)
  slab(slate, MX, REAR, () => -14.6, () => 10.05); slab(slate, MX, FRONT, () => -14.6, () => -2.6); slab(slate, MX, FRONT, () => 2.05, () => 10.05)
  slab(slate, MX, [[-27.5, zAt(MAIN, -27.5)], MAIN[1]], () => -2.6, () => 2.05)
  // the gable rises flush from the front wall
  const lo = -2.86, hi = 2.3, GX = [lo, -2.58, -0.63, 0.07, 2.02, hi]
  const crest = (x: number) => (x < -2.58 || x > 2.02 ? 10.45 : x < -0.63 ? 10.5 + (x + 2.58) * 0.759 : x > 0.07 ? 10.5 + (2.02 - x) * 0.759 : 11.98) - 0.06
  wall(S, [-9.3, lo - 0.01, ...GX, hi + 0.01, 9.85], (u) => (u > lo - 0.005 && u < hi + 0.005 ? crest(u) : 7.62), W, [...[-1.08, 0.52].flatMap((u) => win(S, u, 0.96, 8.32, 9.78)), ...GW.flatMap((u) => win(S, u, 1.05, 5.25, 6.98)), { u: -0.27, w: 1.4, z0: 4.45, z1: 6.95, head: 'flat', fill: blue, depth: 0.3, reveal: white }])
  { // doorway: blue leaves with white-edged lights, a transom, pilasters and an entablature
    const Q = inset(S, 0.3), c = -0.27
    if (detail) {
      relief(blue, Q, rect(c - 0.7, c + 0.7, 6.42, 6.54), 0.12); relief(blue, Q, rect(c - 0.035, c + 0.035, 4.45, 6.42), 0.1)
      for (const k of [-1, 0, 1]) { relief(white, Q, rect(c + k * 0.44 - 0.19, c + k * 0.44 + 0.19, 6.6, 6.88), 0.065); relief(glass, Q, rect(c + k * 0.44 - 0.16, c + k * 0.44 + 0.16, 6.63, 6.85), 0.13) }
      for (const s of [-1, 1]) {
        const skew = (a: number, b: number, z0: number, z1: number, d: number): UZ[] => { const q: UZ[] = [[c + s * a, z0], [c + s * b, z0 + d], [c + s * b, z1 + d], [c + s * a, z1]]; return s > 0 ? q : q.reverse() }
        relief(white, Q, skew(0.13, 0.57, 5.2, 6.12, 0.16), 0.065); relief(white, Q, skew(0.13, 0.57, 4.6, 5.02, 0.12), 0.065); relief(blue, Q, skew(0.16, 0.54, 4.64, 4.98, 0.12), 0.13)
        for (const i of [0, 1, 2]) for (const [a, b] of [[0.16, 0.335], [0.365, 0.54]]) relief(glass, Q, skew(a, b, 5.24 + i * 0.29 + (a - 0.13) * 0.36, 5.5 + i * 0.29 + (a - 0.13) * 0.36, (b - a) * 0.36), 0.13)
      }
    } else relief(glass, Q, rect(c - 0.55, c + 0.55, 5.2, 6.3), 0.08)
    relief(brick, S, rect(c - 0.8, c + 0.8, 0, 4.52), 0.32, 0.3)
    for (const s of [-1, 1]) {
      const x = c + s * 0.95
      relief(white, S, rect(x - 0.22, x + 0.22, 0, 7.05), 0.13)
      if (detail) { relief(white, S, rect(x - 0.27, x + 0.27, 0, 4.85), 0.18); relief(white, S, rect(x - 0.27, x + 0.27, 6.42, 6.52), 0.18); relief(white, S, rect(x - 0.28, x + 0.28, 6.92, 7.05), 0.19) }
    }
    relief(white, S, rect(c - 1.28, c + 1.28, 7.05, 7.36), 0.17); relief(white, S, rect(c - 1.4, c + 1.4, 7.36, 7.52), 0.32)
  }
  // stepped brick frieze below the eaves
  if (detail) for (const [a, b] of [[-9.2, -1.75], [1.2, 9.8]]) {
    relief(white, S, rect(a, b, 7.14, 7.3), 0.07)
    const n = Math.round((b - a) / 0.25); for (let i = 0; i < n; i++) relief(white, S, rect(a + ((b - a) * (i + 0.25)) / n, a + ((b - a) * (i + 0.75)) / n, 7.02, 7.15), 0.07)
  }
  // ---- the middle gable, its parapet stepped to a block at the top
  {
    const G = S, c = -0.28
    const line: UZ[] = [[-2.95, 10.5], [-2.58, 10.5], [-0.63, 11.98], [0.07, 11.98], [2.02, 10.5], [2.39, 10.5]]
    // back and cheeks of the parapet
    wall(flat(0, -27.4, -1, 0), GX.map((x) => -x).reverse(), (u) => crest(-u), W)
    for (const [x, n] of [[lo, -1], [hi, 1]]) poly(white, [[x, -27.7, 7.3], [x, -27.4, 7.3], [x, -27.4, 10.4], [x, -27.7, 10.4]], [n, 0, 0])
    const cap = (a: UZ, b: UZ, t: number, y0: number, y1: number) => plate(white, [[a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y0, b[1] - t], [a[0], y0, a[1] - t]], [0, y1 - y0, 0])
    for (const i of [0, 1, 3, 4]) { cap(line[i], line[i + 1], 0.26, -27.95, -27.3); if (detail) cap([line[i][0], line[i][1] - 0.26], [line[i + 1][0], line[i + 1][1] - 0.26], 0.24, -27.88, -27.5) }
    box(white, -0.63, 0.07, -27.95, -27.3, 11.55, 12.4, true)
    if (detail) { box(white, -0.68, 0.12, -28, -27.25, 12.27, 12.42, true); relief(white, G, rect(-0.45, -0.11, 11.6, 12.05), 0.24) }
    rose(G, c, 10.72, 0.27)
    // name board between two mouldings
    relief(white, G, rect(lo, hi, 8.14, 8.24), 0.12); relief(white, G, rect(lo - 0.04, hi + 0.04, 7.53, 7.66), 0.16)
    if (detail) roman(gold, G, 'HOTEL STADT HAMBURG', -2.62, 2.06, 7.77, 0.25)
    slab(slate, MY, GABLE, () => -27.4, () => -16.65)
    for (const [x, n] of [[-2.7, -1], [2.14, 1]]) poly(slate, [[x, -27.4, 7.9], [x, -16.8, 7.9], [x, -16.8, 9.95], [x, -27.4, 9.95]], [n, 0, 0])
    const R = flat(0, -16.8, -1, 0)
    wall(R, [-2.14, 0.28, 2.7], (u) => zAt(GABLE, -u) - 0.12, W, win(R, 0.28, 1, 9, 10.3, 'flat'))
  }
  // ---- dormers with flat, far-reaching roofs, and two rooflights
  const dormer = (x: number, w: number, y0: number, z1: number, back: boolean) => {
    const s = back ? 1 : -1, z0 = zAt(MAIN, y0), P = back ? flat(0, y0, -1, 0) : flat(0, y0, 1, 0), u = back ? -x : x, len = (z1 - z0) / 0.795 + 0.3
    relief(blue, P, rect(u - w / 2, u + w / 2, z0 - 0.2, z1), 0, 0.2)
    relief(white, P, rect(u - w / 2 + 0.14, u + w / 2 - 0.14, z0 + 0.1, z1 - 0.12), 0.06)
    if (detail) {
      for (const k of [-1, 1]) for (const p of [0, 1]) for (const e of [0, 1]) { const m = (w - 0.28) / 2 - 0.05, h = (z1 - z0 - 0.32) / 2, a = u + (k < 0 ? -m : 0.05) + e * ((m - 0.05) / 2 + 0.012), b = z0 + 0.15 + p * h; relief(glass, P, rect(a, a + (m - 0.05) / 2 - 0.012, b, b + h - 0.025), 0.125) }
      relief(white, P, rect(u - w / 2 - 0.06, u + w / 2 + 0.06, z0 - 0.06, z0 + 0.06), 0.14)
    } else relief(glass, P, rect(u - w / 2 + 0.24, u + w / 2 - 0.24, z0 + 0.2, z1 - 0.22), 0.125)
    for (const e of [-1, 1]) poly(slate, [[x + (e * w) / 2, y0 - s * 0.2, z0 - 0.2], [x + (e * w) / 2, y0 - s * 0.2, z1], [x + (e * w) / 2, y0 - s * len, z1]], [e, 0, 0])
    box(slate, x - w / 2 - 0.36, x + w / 2 + 0.36, Math.min(y0 + s * 0.42, y0 - s * len), Math.max(y0 + s * 0.42, y0 - s * len), z1, z1 + 0.16, true)
    if (detail) relief(white, back ? flat(0, y0 + 0.42, -1, 0) : flat(0, y0 - 0.42, 1, 0), rect(u - w / 2 - 0.43, u + w / 2 + 0.43, z1 - 0.07, z1 + 0.09), 0.07, 0.1)
  }
  dormer(-6.8, 1.75, -26.65, 9.75, false); dormer(4.95, 1.65, -26.65, 9.7, false)
  dormer(-7.5, 1.9, -17.7, 10.2, true); dormer(-4.7, 1.7, -17.7, 10.2, true); dormer(4.4, 2.6, -17.9, 10.1, true)
  for (const x of [-4.85, -3.45]) {
    const at = (a: number, y: number, d: number): V3 => [a, y, zAt(MAIN, y) + d]
    const lift = (k: number, y0: number, y1: number, d: number) => [at(x - k, y0, d), at(x + k, y0, d), at(x + k, y1, d), at(x - k, y1, d)]
    sheet(slate, lift(0.33, -25.4, -24.7, 0.1), 0.2); sheet(glass, lift(0.24, -25.31, -24.79, 0.17), 0.2)
  }
  box(brick, -2.42, -1.98, -22.35, -21.85, 11, 13.1); box(brick, -2.47, -1.93, -22.4, -21.8, 13.1, 13.28, true)
  { // east gable, over the flat wing
    const E = flat(9.85, 0, 0, 1), V = flat(10.05, 0, 0, 1)
    wall(E, [-27.7, -22.1, -16.95], under(MAIN), W, [win(E, -23.4, 1.05, 8.55, 9.5, 'flat'), win(E, -20.8, 1.05, 8.55, 9.5, 'flat')].flat())
    rose(E, -22.1, 10.85, 0.3)
    for (const [a, b] of [[MAIN[0], MAIN[1]], [MAIN[1], MAIN[2]]]) verge(white, V, a, b, 0.24)
  }

  // ================================================================ west wing with its gable to the street
  {
    const G = flat(0, -27.95, 1, 0), V = flat(0, -28.3, 1, 0), c = -14.45, w = flat(-19.95, 0, 0, -1)
    slab(slate, MY, WING, () => -28.3, () => -10)
    wall(G, [-19.95, c, -9.0], under(WING), W, [win(G, c, 1.1, 8.3, 9.7), ...[-17.4, c, -11.5].map((u) => win(G, u, 1.05, 5.25, 6.98))].flat())
    poly(white, [[-9.0, -27.95, 0], [-9.0, -27.6, 0], [-9.0, -27.6, 7.75], [-9.0, -27.95, 7.75]], [1, 0, 0])
    for (const [a, b] of [[WING[0], WING[1]], [WING[1], WING[2]]]) verge(white, V, a, b, 0.24)
    wall(w, [10, 27.95], () => 7.7, W, [win(w, 25, 1.05, 5.5, 7.1), win(w, 22.8, 1.05, 5.5, 7.1), win(w, 13.2, 1.05, 5.5, 7.1)].flat())
    // small cross wing to the lane
    slab(slate, MX, SIDE, () => -22.45, () => -14.5)
    const L = flat(-22.2, 0, 0, -1), VL = flat(-22.45, 0, 0, -1)
    wall(L, [16.6, 18.7, 20.8], (u) => zAt(SIDE, -u) - 0.12, W, [win(L, 18.7, 1.05, 5.5, 7.1), win(L, 18.7, 1.05, 8.6, 10, 'flat')].flat())
    wall(flat(0, -20.8, 1, 0), [-22.2, -15], () => 10.15, W); wall(flat(0, -16.6, -1, 0), [15, 22.2], () => 10.15, W)
    for (const [a, b] of [[SIDE[0], SIDE[1]], [SIDE[1], SIDE[2]]]) verge(white, VL, [-b[0], b[1]], [-a[0], a[1]], 0.22)
  }
  { // the higher back part, with long dormers on both sides
    slab(slate, MY, HIGH, () => -10.2, () => 2)
    const N = flat(0, 1.8, -1, 0)
    wall(N, [9.6, 15.2, 20.8], (u) => zAt(HIGH, -u) - 0.12, W, [win(N, 14, 1.05, 9.2, 10.6, 'flat'), win(N, 16.4, 1.05, 9.2, 10.6, 'flat')].flat())
    poly(slate, [[-20.4, -10.15, 8.6], [-10, -10.15, 8.6], [-15.2, -10.15, 12.85]], [0, -1, 0])
    for (const [a, b] of [[HIGH[0], HIGH[1]], [HIGH[1], HIGH[2]]]) verge(white, flat(0, 2, -1, 0), [-b[0], b[1]], [-a[0], a[1]], 0.22)
    for (const [x, s, y0, y1] of [[-20.6, -1, -8.3, -0.7], [-9.8, 1, -9, -0.7]]) {
      const P = flat(x, 0, 0, s), a = s > 0 ? y0 : -y1, b = s > 0 ? y1 : -y0, t = 10.5, q = x - s * 3.4
      wall(P, [a, b], () => t + 0.05, W, [0.2, 0.5, 0.8].flatMap((k) => win(P, a + (b - a) * k, 1.1, 8.95, 10.2, 'flat')))
      for (const [y, n] of [[y0, -1], [y1, 1]]) poly(slate, [[x, y, 8.3], [x, y, t + 0.05], [q, y, t + 0.55], [q, y, 8.3]], [0, n, 0])
      sheet(slate, [[x + s * 0.3, y0 - 0.2, t], [x + s * 0.3, y1 + 0.2, t], [q, y1 + 0.2, t + 0.5], [q, y0 - 0.2, t + 0.5]].map(([a, b, c]) => [a, b, c + 0.18] as V3), 0.18)
    }
  }

  // ================================================================ the flat-roofed parts: round a small court, and the restaurant wing
  const roofBox = (x0: number, x1: number, y0: number, y1: number) => box(slate, x0, x1, y0, y1, FLAT - 0.35, FLAT, true)
  roofBox(-9.8, -6.45, -17.2, 5); roofBox(-6.7, -0.8, -17.2, -10.85); roofBox(-6.7, -0.8, -7.15, 2.8); roofBox(-0.95, 12, -17.2, 2.8); roofBox(9.7, 12, -28.1, -17)
  roofBox(-21.95, -6.55, -10.4, 8.1)
  plate(slate, [[-6.8, 2.7, FLAT - 0.35], [1.2, 2.7, FLAT - 0.35], [-3.7, 4.95, FLAT - 0.35], [-6.8, 4.95, FLAT - 0.35]], [0, 0, 0.35])
  for (const [P, a, b] of [[flat(-6.6, 0, 0, 1), -11, -7], [flat(-0.8, 0, 0, -1), 7, 11], [flat(0, -7, 1, 0), -6.6, -0.8], [flat(0, -11, -1, 0), 0.8, 6.6]] as [Face, number, number][]) wall(P, [a, b], () => FLAT - 0.2, W, win(P, (a + b) / 2, 1.05, 5.9, 7.3, 'flat'))
  poly(brick, [[-6.6, -11, 5.2], [-0.8, -11, 5.2], [-0.8, -7, 5.2], [-6.6, -7, 5.2]], [0, 0, 1])
  // outer walls of the back
  const X2 = 20.2
  const lane = flat(-21.6, 0, 0, -1), back = flat(0, 2.5, -1, 0)
  wall(lane, [-7.5, 10.1], () => FLAT - 0.2, W, [-3.6, -1, 1.6, 4.2, 6.8].flatMap((u) => win(lane, u, 1.05, 5.7, 7.2, 'flat')))
  wall(flat(0, -10.1, 1, 0), [-21.6, -19.9], () => FLAT - 0.2, W)
  wall(back, [-X2, -12, -11.99, -1], (u) => (u < -11.995 ? 7.58 : FLAT - 0.2), W, [-17, -14.5, -9, -6.5].flatMap((u) => win(back, u, 1.2, 5.1, 6.75, 'flat')))
  { const a: V3 = [1, 2.5, 0], b: V3 = [-3.75, 4.7, 0]; poly(white, [a, b, [b[0], b[1], FLAT - 0.2], [a[0], a[1], FLAT - 0.2]], [2.2, 4.75, 0]) }
  wall(flat(0, 4.7, -1, 0), [3.75, 6.7], () => FLAT - 0.2, W); wall(flat(-6.7, 0, 0, 1), [4.7, 8.3], () => FLAT - 0.2, W); poly(white, [[-6.85, 4.7, 0], [-6.85, 8.3, 0], [-6.85, 8.3, 8.15], [-6.85, 4.7, 8.15]], [-1, 0, 0])
  // restaurant wing: a slate rim falling to the gutters
  const RIM = 1.6, EV = 7.42, X1 = 21.4, Y0 = -28.05, YS = -13.9, Y1 = 2.5, o = 0.42
  const E1 = flat(X1, 0, 0, 1), E2 = flat(X2, 0, 0, 1), SE = flat(0, Y0, 1, 0)
  roofBox(11.9, X1 - RIM, Y0 + RIM, YS + o - 0.02); roofBox(11.9, X2 - RIM, YS - 0.1, Y1 - RIM); roofBox(9.7, 12, Y0 + RIM, -17)
  const rim = (q: number[][]) => sheet(slate, q as V3[], 0.2)
  rim([[9.7, Y0 - o, EV], [X1 + o, Y0 - o, EV], [X1 - RIM, Y0 + RIM, FLAT], [9.7, Y0 + RIM, FLAT]])
  rim([[X1 + o, Y0 - o, EV], [X1 + o, YS + o, EV], [X1 - RIM, YS + o, FLAT], [X1 - RIM, Y0 + RIM, FLAT]])
  rim([[X2 + o, YS - 0.3, EV], [X2 + o, Y1 + o, EV], [X2 - RIM, Y1 - RIM, FLAT], [X2 - RIM, YS - 0.3, FLAT]])
  rim([[11.9, Y1 + o, EV], [X2 + o, Y1 + o, EV], [X2 - RIM, Y1 - RIM, FLAT], [11.9, Y1 - RIM, FLAT]])
  wall(SE, [9.8, X1], () => 7.6, W, [17.3, 18.45, 19.6].flatMap((u) => win(SE, u, 0.95, 4.95, 6.65, 'flat')))
  wall(flat(9.8, 0, 0, -1), [27.6, -Y0], () => 7.6, W)
  wall(E1, [Y0, YS], () => 7.6, W, [-25.4, -23.85, -22.3, -19.45, -17.9, -16.35].flatMap((u) => win(E1, u, 1.25, 4.95, 6.65, 'flat')))
  wall(E2, [YS - 0.1, Y1], () => 7.6, W, [-12.1, -10.55, -9, -6.3, -4.75, -3.2].flatMap((u) => win(E2, u, 1.25, 4.95, 6.65, 'flat')))
  wall(flat(0, YS, -1, 0), [-X1, -X2 + 0.1], () => 7.6, W)
  poly(slate, [[11.9, YS + o, 7.3], [X1 - 0.02, YS + o, 7.3], [X1 - RIM, YS + o, FLAT - 0.1], [11.9, YS + o, FLAT - 0.1]], [0, 1, 0])
  plate(slate, [[11.95, Y1 - RIM, 7.4], [11.95, Y1 + 0.3, 7.4], [11.95, Y1 + 0.3, 8.3], [11.95, Y1 - RIM, 8.3]], [0.1, 0, 0])
  // plant on the roof: the long grey screen and a white shaft
  box(slate, 12.4, 14.8, -18.8, -7.6, FLAT - 0.1, 9.6); box(white, -4.35, -2.45, -13.2, -11.5, FLAT - 0.1, 12.6)
  if (detail) for (const x of [-3.9, -3.3]) box(slate, x - 0.08, x + 0.08, -12.5, -12.34, 12.5, 13.3)

  // ================================================================ north wing, turned eight degrees
  {
    const t = (8 * Math.PI) / 180, C = Math.cos(t), D = Math.sin(t), ox = -21.7, oy = 11.7, at = (a: number, c: number): [number, number] => [ox + a * C - c * D, oy + a * D + c * C]
    const M = (a: number, c: number, z: number): V3 => [...at(a, c), z], L = 31.2
    const face = (a: number, c: number, dx: number, dy: number): Face => flat(...at(a, c), dx * C - dy * D, dx * D + dy * C)
    slab(slate, M, NORTH, () => -0.2, () => L + 0.2)
    const s = face(0, -5.7, 1, 0), n = face(L, 5.7, -1, 0), e = face(L, 0, 0, 1), w = face(0, 0, 0, -1), low = (u: number) => zAt(NORTH, u) - 0.12
    wall(s, [0, L], () => 7.7, W, [19.2, 21.9, 24.6, 27.3].flatMap((u) => win(s, u, 1.05, 5.3, 6.9, 'flat')))
    wall(n, [0, L], () => 7.7, W, [3.5, 6.5, 9.5, 12.5].flatMap((u) => win(n, u, 1.05, 5.3, 6.9, 'flat')))
    wall(e, [-5.7, 0, 5.7], low, W, [-1.4, 1.4].flatMap((u) => win(e, u, 1.05, 8.8, 10.2, 'flat')))
    wall(w, [-5.7, 0, 5.7], (u) => low(-u), W, [win(w, -1.4, 1.05, 8.8, 10.2, 'flat'), win(w, 1.4, 1.05, 8.8, 10.2, 'flat'), win(w, 0, 1.05, 5.6, 7.1, 'flat')].flat())
    const ve = face(L + 0.2, 0, 0, 1), vw = face(-0.2, 0, 0, -1)
    for (const [a, b] of [[NORTH[0], NORTH[1]], [NORTH[1], NORTH[2]]]) { verge(white, ve, a, b, 0.22); verge(white, vw, [-b[0], b[1]], [-a[0], a[1]], 0.22) }
    // low bay on the street
    const b = face(L + 3, 0, 0, 1)
    wall(b, [-5.4, 5.4], () => 7.2, W, [-3.6, -1.2, 1.2, 3.6].flatMap((u) => win(b, u, 1.25, 4.95, 6.65, 'flat')))
    wall(face(0, -5.4, 1, 0), [L, L + 3], (u) => 7.98 - 0.235 * (u - L), W); wall(face(L, 5.4, -1, 0), [-3, 0], (u) => 7.98 + 0.235 * u, W)
    sheet(slate, [M(L - 0.05, -5.8, 8.1), M(L + 3.4, -5.8, 7.3), M(L + 3.4, 5.8, 7.3), M(L - 0.05, 5.8, 8.1)])
  }

  const layers = [
    { part: white, material: finish('white', 0xf6f3ea) }, { part: slate, material: finish('slate', 0x5c5d61) }, { part: blue, material: finish('blue', 0x35506f) },
    { part: glass, material: PALETTE.window }, { part: brick, material: finish('brick', 0xa8614f) }, { part: gold, material: finish('gold', 0xc9a14c) },
  ]
  for (const { part } of layers) for (let i = 0; i < part.pos.length; i += 3) { part.pos[i] += SHIFT[0]; part.pos[i + 2] -= SHIFT[1]; part.pos[i + 1] = Math.max(0, part.pos[i + 1] + SHIFT[2]) }
  return layers
}

if (import.meta.main) for (const detail of [false, true]) await write('sylt-hotel-stadt-hamburg', 'Hotel Stadt Hamburg, Westerland', detail, build(detail), { bearing: 357.8, elevation: 0, height: 11.3 })
