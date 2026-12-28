/**
 * Erlebniszentrum Naturgewalten, List, Sylt: procedural, CC0-1.0.
 * bun generators/sylt-naturgewalten.ts
 *
 * Exhibition centre on the North Sea's forces, by the harbour. A
 * leaning, faceted band of planks in several blues, like waves, stands on
 * leaning columns over a set-back ground floor of glass and sand-coloured
 * brick; an orange metal cone with a slanting top rises through it beside a
 * glazed hall under a tilted white roof.
 *
 * Frame: true north (bearing 0). Authored in the survey's frame (metres east
 * and north of 8.4385 55.0194, heights NHN) and moved to the anchor, the OSM
 * outline's centroid. y = 0 is 3.7 m NHN; the paving is at about 5.0 m.
 *
 * Measured, (c) GeoBasis-DE/LVermGeo SH/CC BY 4.0,
 * https://geodaten.schleswig-holstein.de: plan of the band and of the ground
 * floor (LoD2), all roof heights, the cone's circle and slope (0.2 m surface
 * model, 2024), solar panels and fans (20 cm aerial).
 * Measured in photos with cameras fitted to those corners (about +-0.15 m):
 * the band's foot and lean, columns, posts, windows, signs. The planks'
 * pattern is read from the photos too, straightened onto each face; the three
 * blues of the real planks are drawn as two (six materials at most).
 * From OSM (ODbL): way/137402381, identity (node/3160895100, Wikidata Q1355421).
 * Invented: the plank pattern on the west, north and court sides, and
 * where a flag hides it on the south face.
 * Doubts: no photo shows the west, north and court sides, so their walls are
 * plain; whether the court side of the hall is brick is a guess. The Wattlabor
 * in the court (way/1093366745) is a separate shed and is left out, as are
 * flagpoles, lamps and the bistro's tent. Solar panels share the dark blue.
 *
 * Photos (Wikimedia Commons, https://commons.wikimedia.org/wiki/File:...):
 * - 20170409_xl_P1100473cut-Erlebniszentrum-Naturgewalten-List-Sylt.jpg, Molgreen, CC BY-SA 4.0: south
 * - 20170409_xl_P1100497-Erlebniszentrum-Naturgewalten-List-Sylt.jpg, Molgreen, CC BY-SA 4.0: south-east
 * - Erlebniszentrum_Naturgewalten_Sylt.jpg, Thomas Dahlstroem Nielsen, CC BY-SA 4.0: east, 2021 (the newest state)
 * - List_auf_Sylt_2012_PD_01.JPG and List_auf_Sylt_2012_PD_02.JPG, Bin im Garten, CC BY-SA 3.0: entrance, sign
 * - Erlebniszentrum_Sylt_Siding_25-250_3.jpg, MundK, CC BY-SA 3.0: south-east
 */
import { Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { Pen, type Pt, strokes } from './lettering'
import { ears } from './sylt-quermarkenfeuer'
import { plate, sheet } from './sylt-rathaus'
import { type Face, flat, type Layer, poly, rect, relief, type UZ, write } from './sylt-st-severin'
import { type Hole, wall } from './sylt-st-thomas'

/** Survey frame (centre 8.4385 55.0194) to the anchor, and metres NHN to the model's y. */
const CX = 3.7, CY = 5.2, Z0 = 3.7
const m3 = (x: number, y: number, z: number): V3 => [x - CX, y - CY, z - Z0]
type XY = [number, number]

// ---------------------------------------------------------------- cladding
/** Planks read from the straightened photos: slope, height, level of row 0, first row, then per row the first tone (d dark, l light) and run lengths (cells of 0.25 m, low 0.5 m). */
type Planks = [number, number, number, number, string]
const FINE: Record<string, Planks> = {
  w: [-0.19, 0.31, 9.1937, 0, 'l66 l66 l66 l66 l66 d5.61 d12.11.43 d66 d66 d66 d47.19 d44.22 d39.27 l10.28.28 l19.15.32 l66 d3.63 d9.57 d16.50 l66 l66 l66 l66 l66 l66 l66 l66 d66'],
  s1: [0.15, 0.31, 9.0388, -11, 'l97 l97 l97 l97 l97 l97 l97 l94.3 l94.3 d23.68.6 d41.43.13 d43.36.18 d57.13.5.4.18 d97 d97 l7.87.3 l8.85.4 l17.80 l28.69 l36.61 l43.54 l50.47 l57.40 l97 l97 l97 l97 l97 l97 l97'],
  s2: [0.17, 0.32, 9.24, -16, 'd123 l123 l123 l123 d113.10 l89.34 l86.37 l76.47 l65.24.11.23 d83.21.19 d82.24.17 l37.34.39.13 l37.12.74 l35.20.68 l26.25.72 l24.34.65 l22.32.69 l21.40.62 l19.38.66 l11.24.88 l8.24.91 l7.24.92 l3.24.96 d21.102 d21.102 d17.106 d11.112 d6.117 d8.115 d8.115 d3.120 l123 l123'],
  e: [0.17, 0.32, 9.0, -4, 'l41 l41 l41 l36.5 d10.13.18 l14.19.8 l20.15.6 l11.23.7 l12.22.7 l5.36 d31.7.3 d38.3 d38.3 d32.9 d41 d41 d11.5.25 d5.36 l41'],
  n1: [-0.17, 0.32, 9.28, 0, 'd31 l4.27 d12.19 l13.5.13 d31 d31 d31 d31 d31 d31 d31 d31 l13.18 l16.15 l18.13 l22.9 l25.6 l28.3 l31 l31'],
  n2: [-0.17, 0.31, 9.1937, 1, 'l81 l81 d5.76 d11.70 d13.68 d26.12.43 d22.59 d26.55 d41.40 d34.47 d38.24.19 l13.36.12.20 d6.12.3.3.57 l6.12.13.50 l31.50 l34.37.10 l38.39.4 l39.42 l45.36 l50.31 l54.27 l69.12 l73.8 l77.4 l81 l81 d81'],
}
const COARSE: Record<string, Planks> = {
  w: [-0.19, 0.62, 9.1937, 0, 'l33 l33 l33 d33 d33 d23.10 d19.14 l10.6.17 l33 l33 l33 l33 l33 l33'],
  s1: [0.15, 0.62, 9.0388, -6, 'l49 l49 l49 l49 l49 d13.32.4 d22.17.10 d49 l4.45 l12.37 l18.31 l28.21 l49 l49 l49 l49'],
  s2: [0.17, 0.64, 9.24, -8, 'l62 l62 l44.13.5 l39.23 d44.6.12 l18.19.17.8 l18.7.37 l12.16.34 l11.14.37 l9.20.33 l4.12.46 d13.49 d10.52 d6.56 d4.58 l62 l62'],
  e: [0.17, 0.64, 9.0, -2, 'l21 l21 l9.12 l8.9.4 l3.18 d21 d16.5 d21 d21 l21'],
  n1: [-0.17, 0.64, 9.28, 0, 'd16 l16 d16 d16 d16 d16 l8.8 l11.5 l16 l16'],
  n2: [-0.17, 0.62, 9.1937, 0, 'l41 d3.38 d6.35 d12.29 d20.21 d18.15.8 l9.32 l16.25 l17.21.3 l22.19 l27.14 l37.4 l41 l41'],
}

/** Corners of the blue band: at the top edge and at its foot, in survey metres and NHN. */
const T: Record<string, [V3, V3]> = {
  // west block
  W0: [[-38.55, -4.54, 14.3], [-37.79, -4.25, 9.15]], W1: [[-22.34, -7.42, 14.72], [-22.3, -7.2, 9.28]], W2: [[-21.7, -5.63, 14.6], [-21.65, -5.4, 9.3]],
  W5: [[-5.3, 16.96, 14.4], [-5.4, 16.6, 9.35]], W6: [[-25.12, 20.47, 14.5], [-24.6, 20, 9.35]], W7: [[-30.1, 7.51, 14.35], [-29.55, 7.3, 9.3]],
  // south band
  B9: [[-18.4, -6.21, 14.9], [-17.5, -6.1, 9.35]], S0: [[-20.51, -8.3, 14.98], [-19.47, -8.2, 9.35]], S1: [[3.42, -12.44, 14.9], [3.42, -12.17, 9]],
  S2: [[34.09, -12.43, 13.87], [33.75, -12.15, 9.4]], E1: [[34.12, -2.18, 13.87], [33.75, -2.55, 9.4]], E2: [[27.8, -1.46, 13.87], [27.8, -1.8, 9.4]],
  // north-east block
  N9: [[28.85, 4.5, 14.3], [28.9, 4.9, 9.4]], N0: [[31.05, 4.8, 14.3], [30.7, 5.1, 9.4]], NM: [[29.58, 12.42, 14.35], [29.25, 12.4, 9.4]],
  N1: [[31.15, 32.54, 14.44], [30.8, 32.2, 9.4]], N2: [[14.86, 31.29, 14.44], [15.2, 30.95, 9.4]], N3: [[12.12, 13.18, 14.35], [12.5, 13.1, 9.4]],
}
type Clad = { F: Face; L: number; lo: (u: number) => number; hi: (u: number) => number }
/** The face from corner a to b, left to right as seen from outside. */
function clad(a: string, b: string): Clad {
  const [A, a0] = T[a], [B, b0] = T[b], L = Math.hypot(B[0] - A[0], B[1] - A[1]), n: XY = [(B[1] - A[1]) / L, -(B[0] - A[0]) / L]
  const hi = (u: number) => A[2] + ((B[2] - A[2]) * u) / L, lo = (u: number) => a0[2] + ((b0[2] - a0[2]) * u) / L
  const F: Face = (u, z, d = 0) => {
    const t = u / L, s = (hi(u) - z) / (hi(u) - lo(u)), q = [0, 1].map((k) => { const p = A[k] + (B[k] - A[k]) * t; return p + (a0[k] + (b0[k] - a0[k]) * t - p) * s - n[k] * d })
    return m3(q[0], q[1], z)
  }
  return { F, L, lo, hi }
}
/** What is left of a convex outline where f is not negative. */
function clip(q: UZ[], f: (p: UZ) => number): UZ[] {
  const out: UZ[] = []
  q.forEach((a, i) => { const b = q[(i + 1) % q.length], x = f(a), y = f(b); if (x >= 0) out.push(a); if (x > 0 !== y > 0 && x !== y) { const s = x / (x - y); out.push([a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s]) } })
  return out.filter((p, i) => { const r = out[(i + 1) % out.length]; return Math.hypot(p[0] - r[0], p[1] - r[1]) > 1e-4 })
}
/** One face laid in sloping planks of two blues, with a sheet of light blue behind them. */
function planks(c: Clad, light: Part, dark: Part, key: string, detail: boolean) {
  const [k, h, z0, first, text] = (detail ? FINE : COARSE)[key], w = detail ? 0.25 : 0.5, rows = text.split(' '), { F, L, lo, hi } = c
  const k0 = Math.floor((Math.min(lo(0), lo(L) - k * L) - z0) / h) - 1, k1 = Math.ceil((Math.max(hi(0), hi(L) - k * L) - z0) / h) + 1
  for (let r = k0; r <= k1; r++) {
    const row = rows[Math.max(0, Math.min(rows.length - 1, r - first))], lens = row.slice(1).split('.').map(Number), z = (u: number, j: number) => z0 + k * u + j * h
    let u = 0, on = row[0] === 'd'
    lens.forEach((n, i) => {
      const e = i === lens.length - 1 ? L : Math.min(L, u + n * w)
      if (e > u + 1e-6) {
        // the leaning faces are slightly twisted: long runs are cut every 1.25 m so that neighbours stay in line
        const cut = [u, ...(detail ? Array.from({ length: Math.ceil(L / 1.25) }, (_, i) => i * 1.25) : []).filter((x) => x > u + 1e-6 && x < e - 1e-6), e]
        for (let m = 0; m < cut.length - 1; m++) {
          const [a, b] = [cut[m], cut[m + 1]], q = clip(clip([[a, z(a, r)], [b, z(b, r)], [b, z(b, r + 1)], [a, z(a, r + 1)]], (p) => p[1] - lo(p[0])), (p) => hi(p[0]) - p[1])
          if (q.length > 2) (on ? dark : light).cap(q.map((p) => F(p[0], p[1])), true)
        }
      }
      u = e; on = !on
    })
  }
  light.quad(F(0, lo(0), 0.09), F(L, lo(L), 0.09), F(L, hi(L), 0.09), F(0, hi(0), 0.09))
}

/** A ring moved inwards by d (counter-clockwise from above). */
function inset(p: V3[], d: number): V3[] {
  return p.map((q, i) => {
    const a = p[(i + p.length - 1) % p.length], b = p[(i + 1) % p.length], l = Math.hypot(q[0] - a[0], q[1] - a[1]), m = Math.hypot(b[0] - q[0], b[1] - q[1])
    const e: XY = [(q[0] - a[0]) / l, (q[1] - a[1]) / l], f: XY = [(b[0] - q[0]) / m, (b[1] - q[1]) / m], n: XY = [-e[1] - f[1], e[0] + f[0]], s = d / Math.max(0.35, 1 + e[0] * f[0] + e[1] * f[1])
    return [q[0] + n[0] * s, q[1] + n[1] * s, q[2]]
  })
}
function fill(part: Part, ring: V3[], up: boolean) {
  const z = new Map(ring.map((p) => [`${p[0]},${p[1]}`, p[2]])), at = (p: UZ): V3 => m3(p[0], p[1], z.get(`${p[0]},${p[1]}`)!)
  ears(ring.map((p): UZ => [p[0], p[1]]), (a, b, c) => (up ? part.tri(at(a), at(b), at(c)) : part.tri(at(a), at(c), at(b))))
}

// ---------------------------------------------------------------- sign
/** Condensed capitals and small letters as centre lines, in cap heights: [width, strokes]. */
const O = (p: Pen, x0: number, x1: number, y0: number, y1: number, from: number, to: number, n: number) => {
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2
  for (let i = 0; i <= n; i++) { const a = ((from + ((to - from) * i) / n) * Math.PI) / 180, q: Pt = [cx + ((x1 - x0) / 2) * Math.cos(a), cy + ((y1 - y0) / 2) * Math.sin(a)]; if (i) p.lineTo(q); else p.moveTo(q) }
}
const LET: Record<string, [number, (p: Pen, n: number) => void]> = {
  N: [0.5, (p) => { p.moveTo([0.09, 0]).lineTo([0.09, 1]); p.moveTo([0.41, 0]).lineTo([0.41, 1]); p.moveTo([0.12, 0.93]).lineTo([0.38, 0.07]) }],
  A: [0.5, (p) => { p.moveTo([0.09, 0]).lineTo([0.09, 0.75]).quadTo([0.1, 0.91], [0.25, 0.91], 3).quadTo([0.4, 0.91], [0.41, 0.75], 3).lineTo([0.41, 0]); p.moveTo([0.15, 0.36]).lineTo([0.35, 0.36]) }],
  T: [0.48, (p) => { p.moveTo([0, 0.91]).lineTo([0.48, 0.91]); p.moveTo([0.24, 0]).lineTo([0.24, 0.85]) }],
  U: [0.5, (p) => { p.moveTo([0.09, 1]).lineTo([0.09, 0.25]).quadTo([0.1, 0.09], [0.25, 0.09], 3).quadTo([0.4, 0.09], [0.41, 0.25], 3).lineTo([0.41, 1]) }],
  R: [0.5, (p) => { p.moveTo([0.09, 0]).lineTo([0.09, 0.91]).lineTo([0.24, 0.91]).quadTo([0.4, 0.9], [0.4, 0.7], 3).quadTo([0.4, 0.5], [0.24, 0.48], 3).lineTo([0.15, 0.48]); p.moveTo([0.25, 0.45]).lineTo([0.42, 0]) }],
  G: [0.5, (p) => { p.moveTo([0.41, 0.74]).quadTo([0.4, 0.91], [0.25, 0.91], 3).quadTo([0.1, 0.91], [0.09, 0.75], 3).lineTo([0.09, 0.25]).quadTo([0.1, 0.09], [0.25, 0.09], 3).quadTo([0.4, 0.09], [0.41, 0.25], 3).lineTo([0.41, 0.48]).lineTo([0.26, 0.48]) }],
  E: [0.43, (p) => { p.moveTo([0.43, 0.91]).lineTo([0.09, 0.91]).lineTo([0.09, 0.09]).lineTo([0.43, 0.09]); p.moveTo([0.15, 0.51]).lineTo([0.38, 0.51]) }],
  W: [0.76, (p) => { for (const [a, b] of [[0.08, 0.22], [0.38, 0.22], [0.38, 0.54], [0.68, 0.54]]) p.moveTo([a, a === 0.38 ? 0.9 : 1]).lineTo([b, 0.02]) }],
  L: [0.4, (p) => { p.moveTo([0.09, 1]).lineTo([0.09, 0.09]).lineTo([0.4, 0.09]) }],
  S: [0.48, (p) => { p.moveTo([0.4, 0.72]).quadTo([0.4, 0.91], [0.24, 0.91], 3).quadTo([0.08, 0.91], [0.08, 0.72], 3).quadTo([0.08, 0.58], [0.24, 0.49], 2).quadTo([0.4, 0.4], [0.4, 0.27], 2).quadTo([0.4, 0.09], [0.24, 0.09], 3).quadTo([0.08, 0.09], [0.08, 0.28], 3) }],
  Y: [0.52, (p) => { p.moveTo([0.07, 1]).lineTo([0.26, 0.45]).lineTo([0.45, 1]); p.moveTo([0.26, 0.45]).lineTo([0.26, 0]) }],
  r: [0.32, (p) => { p.moveTo([0.08, 0]).lineTo([0.08, 0.73]); p.moveTo([0.08, 0.5]).quadTo([0.12, 0.66], [0.32, 0.67], 3) }],
  l: [0.2, (p) => { p.moveTo([0.1, 1.04]).lineTo([0.1, 0]) }],
  e: [0.52, (p, n) => { p.moveTo([0.1, 0.38]).lineTo([0.44, 0.38]); O(p, 0.08, 0.44, 0.06, 0.68, 0, 310, n) }],
  b: [0.52, (p, n) => { p.moveTo([0.08, 1.04]).lineTo([0.08, 0]); O(p, 0.08, 0.44, 0.06, 0.68, -160, 160, n) }],
  n: [0.5, (p) => { p.moveTo([0.08, 0]).lineTo([0.08, 0.73]); p.moveTo([0.08, 0.5]).quadTo([0.14, 0.67], [0.26, 0.67], 3).quadTo([0.42, 0.67], [0.42, 0.45], 3).lineTo([0.42, 0]) }],
  i: [0.2, (p) => { p.moveTo([0.1, 0]).lineTo([0.1, 0.73]); p.moveTo([0.1, 0.86]).lineTo([0.1, 1.02]) }],
  s: [0.42, (p) => { p.moveTo([0.35, 0.6]).quadTo([0.28, 0.69], [0.2, 0.68], 2).quadTo([0.07, 0.66], [0.08, 0.53], 2).quadTo([0.1, 0.42], [0.2, 0.38], 2).quadTo([0.34, 0.32], [0.34, 0.2], 2).quadTo([0.33, 0.06], [0.2, 0.05], 2).quadTo([0.1, 0.05], [0.04, 0.13], 2) }],
  z: [0.44, (p) => { p.moveTo([0.04, 0.67]).lineTo([0.37, 0.67]).lineTo([0.07, 0.06]).lineTo([0.4, 0.06]) }],
  t: [0.36, (p) => { p.moveTo([0.13, 0.92]).lineTo([0.13, 0.2]).quadTo([0.14, 0.05], [0.33, 0.07], 3); p.moveTo([0, 0.67]).lineTo([0.33, 0.67]) }],
  u: [0.5, (p) => { p.moveTo([0.08, 0.73]).lineTo([0.08, 0.28]).quadTo([0.08, 0.06], [0.24, 0.06], 3).quadTo([0.36, 0.06], [0.42, 0.22], 3); p.moveTo([0.42, 0.73]).lineTo([0.42, 0]) }],
  m: [0.78, (p) => { p.moveTo([0.08, 0]).lineTo([0.08, 0.73]); for (const x of [0.08, 0.39]) p.moveTo([x, 0.5]).quadTo([x + 0.05, 0.67], [x + 0.15, 0.67], 3).quadTo([x + 0.31, 0.67], [x + 0.31, 0.45], 3).lineTo([x + 0.31, 0]) }],
}
/** Letters between u0 and u1, their feet at z, h tall, standing on a rail `off` metres before the wall. */
function word(part: Part, F: Face, text: string, u0: number, u1: number, z: number, h: number, weight: number, off: number, n = 10) {
  const gap = 0.09, total = [...text].reduce((s, c) => s + LET[c][0] + gap, -gap), k = (u1 - u0) / total, pen = new Pen()
  let u = 0
  for (const c of text) { const l = new Pen(); LET[c][1](l, n); pen.add(l, u); u += LET[c][0] + gap }
  strokes(part, pen.paths as Pt[][], { width: weight, depth: 1, back: off > 0, place: (a, b, d) => F(u0 + a * k, z + b * h, -off - d * 0.09) })
}
/** The island in the sign, clockwise in the photo's pixels, 181 to the metre: north spit, bays, the eastern nose, the long south. */
const ISLAND: XY[] = [[1232, 75], [1255, 55], [1288, 57], [1326, 72], [1322, 88], [1288, 80], [1252, 84], [1252, 102], [1280, 108], [1292, 128], [1303, 145], [1268, 170], [1240, 190], [1218, 218], [1205, 250], [1211, 300], [1220, 385], [1238, 415], [1275, 437], [1318, 455], [1376, 444], [1378, 466], [1350, 495], [1325, 516], [1295, 523], [1254, 508], [1232, 472], [1200, 455], [1172, 466], [1160, 505], [1152, 560], [1157, 620], [1160, 700], [1170, 765], [1154, 775], [1140, 735], [1132, 640], [1130, 500], [1137, 390], [1162, 300], [1195, 195], [1220, 105]]
/** The whole sign, `u` where NATURGEWALTEN starts. */
function sign(F: Face, u: number, white: Part, orange: Part, detail: boolean) {
  word(white, F, 'NATURGEWALTEN', u, u + 5.97, 11.8, 0.86, 0.17, 0.05)
  word(white, F, 'SYLT', u + 6.75, u + 8.32, 11.8, 0.86, 0.17, 0.05)
  if (detail) word(white, F, 'Erlebniszentrum', u + 2.05, u + 6.2, 12.79, 0.47, 0.125, 0.05, 8)
  const keep = detail ? ISLAND : ISLAND.filter((_, i) => ![2, 5, 8, 9, 12, 14, 18, 23, 27, 30, 32, 39, 41].includes(i))
  const ring = keep.map(([x, y]): UZ => [u + (x - 50) / 179, 13.68 - (y - 55) / 183.7]).reverse(), D = 0.2
  ears(ring, (a, b, c) => { orange.tri(F(...a, -D), F(...b, -D), F(...c, -D)); orange.tri(F(...a, -0.07), F(...c, -0.07), F(...b, -0.07)) })
  ring.forEach((a, i) => { const b = ring[(i + 1) % ring.length]; orange.quad(F(...a, -0.07), F(...b, -0.07), F(...b, -D), F(...a, -D)) })
}

// ---------------------------------------------------------------- building
const CONE = { x: 20.25, y: 12.9 }
/** The cone's radius at a height, and its slanting top. */
const coneR = (z: number) => 7.35 - 0.0935 * (z - 5), coneTop = (x: number) => 18.72 + 0.118 * (x - CONE.x)

/** A flat wall between two survey points, u from a to b, seen with a on the left; z in NHN. */
const between = (a: XY, b: XY): { F: Face; L: number } => {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), f = flat(a[0] - CX, a[1] - CY, (b[0] - a[0]) / L, (b[1] - a[1]) / L)
  return { F: (u, z, d = 0) => f(u, z - Z0, d), L }
}
/** A round post between two points. */
function post(part: Part, a: V3, b: V3, r: number, n: number) {
  const ring = (p: V3) => Array.from({ length: n }, (_, i): V3 => m3(p[0] + r * Math.cos((2 * Math.PI * i) / n), p[1] + r * Math.sin((2 * Math.PI * i) / n), p[2]))
  part.loft([ring(a), ring(b)]); part.cap(ring(b), true)
}
const block = (part: Part, x: number, y: number, w: number, l: number, z0: number, z1: number, turn = 0) => {
  const c = Math.cos(turn), s = Math.sin(turn), r = (z: number) => ([[-1, -1], [1, -1], [1, 1], [-1, 1]] as XY[]).map(([p, q]) => m3(x + (p * w * c - q * l * s) / 2, y + (p * w * s + q * l * c) / 2, z))
  part.loft([r(z0), r(z1)]); part.cap(r(z1), true)
}

export function build(detail: boolean): Layer[] {
  const light = new Part(), dark = new Part(), orange = new Part(), white = new Part(), brick = new Part(), glass = new Part()
  const FLOOR = Z0

  // ---- the blue band
  const faces: [string, string, string?][] = [
    ['W0', 'W1', 'w'], ['S0', 'S1', 's1'], ['S1', 'S2', 's2'], ['S2', 'E1', 'e'], ['N0', 'NM', 'n1'], ['NM', 'N1', 'n2'],
    // in no photo: patterns of the seen faces again
    ['N1', 'N2', 's1'], ['N2', 'N3', 'w'], ['W5', 'W6', 'n2'], ['W6', 'W7', 'e'], ['W7', 'W0', 's1'],
    ['W1', 'W2'], ['B9', 'S0'], ['E1', 'E2'], ['N9', 'N0'],
  ]
  for (const [a, b, key] of faces) {
    const c = clad(a, b)
    if (key) planks(c, light, dark, key, detail)
    else light.quad(c.F(0, c.lo(0)), c.F(c.L, c.lo(c.L)), c.F(c.L, c.hi(c.L)), c.F(0, c.hi(0)))
  }
  // its underside
  fill(dark, ['W0', 'W1', 'W2', 'B9', 'S0', 'S1', 'S2', 'E1', 'E2', 'N9', 'N0', 'NM', 'N1', 'N2', 'N3', 'W5', 'W6', 'W7'].map((k) => T[k][1]), false)
  // the slot between west block and south band
  { const w = between([-21.75, -5.5], [-17.4, -6.25]); dark.quad(w.F(0, 9.2), w.F(w.L, 9.2), w.F(w.L, 13.8), w.F(0, 13.8)) }

  // ---- roofs behind their light blue copings
  const deck = (ring: [string | V3, boolean][]) => {
    const o = ring.map(([k]) => (typeof k === 'string' ? T[k][0] : k)), i = inset(o, 0.32), d = 0.16
    ring.forEach(([, edge], j) => {
      if (!edge) return
      const k = (j + 1) % o.length, low = (p: V3) => m3(p[0], p[1], p[2] - d)
      light.quad(m3(...o[j]), m3(...o[k]), m3(...i[k]), m3(...i[j])); light.quad(m3(...i[j]), m3(...i[k]), low(i[k]), low(i[j]))
    })
    fill(white, i.map((p): V3 => [p[0], p[1], p[2] - d]), true)
  }
  deck([['W0', true], ['W1', true], ['W2', true], [[-16.2, 2.6, 14.5], false], [[-6, 16, 14.4], false], ['W5', true], ['W6', true], ['W7', true]])
  deck([['B9', true], ['S0', true], ['S1', true], ['S2', true], ['E1', true], [[27.98, -1.46, 13.87], true], [[29.03, 5.1, 13.87], false], [[20, 6, 13.95], false], [[-13, 4, 14.8], true]])
  deck([[[20, 4.55, 14.3], true], ['N9', true], ['N0', true], ['NM', true], ['N1', true], ['N2', true], ['N3', false]])
  { const w = between([20, 4.55], [28.85, 4.5]); light.quad(w.F(0, 13.5), w.F(w.L, 13.5), w.F(w.L, 14.3), w.F(0, 14.3)) }
  for (const [a, b] of [[T.W2[0], [-16.2, 2.6, 14.5]], [[-13, 4, 14.8], T.B9[0]]] as [V3, V3][]) { const w = between([a[0], a[1]], [b[0], b[1]]); light.quad(w.F(0, 13.7), w.F(w.L, 13.7), w.F(w.L, b[2]), w.F(0, a[2])) }
  fill(white, [[-21.75, -5.6, 13.8], [-18.4, -6.3, 13.8], [-12.7, 4.2, 13.8], [-16, 3, 13.8]], true)

  // ---- ground floor
  const from = (a: XY, b: XY, top: number, holes: Hole[] = [], part = brick) => { const w = between(a, b); wall(part, (u, z, d) => w.F(u, z + Z0, d), w.L, () => top - Z0, holes) }
  const hole = (u0: number, u1: number, z0: number, z1: number, fill: Part): Hole => ({ u: [u0, u1], lo: [z0 - Z0, z0 - Z0], hi: [z1 - Z0, z1 - Z0], depth: 0.18, fill, reveal: brick })
  from([-31.84, -3.83], [3.61, -10.1], 9.7, [hole(2.1, 3.2, 5.9, 7.1, glass), hole(6.3, 7.5, 5.9, 7.1, glass), hole(12.3, 13.6, 4.85, 7.15, dark), hole(28.35, 29.7, 6.3, 7.8, glass), hole(33.15, 34.5, 6.3, 7.8, glass)])
  from([-22.9, 19.46], [-27.92, 6.41], 9.7); from([-27.92, 6.41], [-31.84, -3.83], 9.7)
  from([-6.12, 16.5], [-22.9, 19.46], 9.7)
  from([12.6, 13.05], [-6.12, 16.55], 16.6) // the hall's court side
  from([15.53, 30.49], [12.46, 13.12], 9.7); from([23.27, 30.49], [15.53, 30.49], 9.7)
  from([23.27, 18.5], [23.27, 30.49], 9.7, [hole(7.15, 8.5, 5.2, 6.95, dark), hole(8.8, 10, 5.2, 6.95, dark)])
  { // lift and stairs on the court side
    const r = (z: number): V3[] => [m3(0.15, 14.6, z), m3(3.2, 14, z), m3(3.56, 16.47, z), m3(0.29, 17.04, z)]
    brick.loft([r(FLOOR), r(17.55)]); white.cap(r(17.55), true)
  }

  /** A curtain wall: glass behind posts and rails. */
  const curtain = (a: XY, b: XY, z0: number, z1: number, posts: number[], rails: number[], w = 0.12, frame = white) => {
    const { F, L } = between(a, b)
    glass.quad(F(0, z0), F(L, z0), F(L, z1), F(0, z1))
    for (const u of posts) relief(frame, F, rect(u - w / 2, u + w / 2, z0, z1), 0.1, 0)
    for (const z of rails) relief(frame, F, rect(0, L, z - w / 2, z + w / 2), 0.07, 0)
  }
  const pick = (a: number[]) => (detail ? a : a.filter((_, i) => i % 2 === 0))
  curtain([3.61, -10.1], [20.14, -10.1], FLOOR, 9.5, pick([0.1, 1.47, 2.5, 3.9, 5.2, 6.6, 8, 9.4, 10.75, 12.15, 13.5, 14.8, 16.4]), [8.45], detail ? 0.1 : 0.2)
  { // the doors of the main entrance
    const { F } = between([3.61, -10.1], [20.14, -10.1])
    relief(white, F, rect(12.1, 14.85, 7.55, 7.75), 0.12, 0)
    if (detail) for (const u of [12.15, 13.42, 13.58, 14.8]) relief(white, F, rect(u - 0.07, u + 0.07, FLOOR, 7.6), 0.13, 0)
  }
  curtain([20.14, -10.1], [20.14, -1.27], FLOOR, 9.5, pick([1.3, 2.7, 4.1, 5.5, 6.9, 8.3]), [8.45], detail ? 0.1 : 0.2)
  curtain([20.14, -1.27], [18.9, 6], FLOOR, 9.5, detail ? [1.5, 3, 4.5, 6] : [3], [8.45], detail ? 0.1 : 0.2)
  curtain([27.74, -1.86], [28.91, 4.96], 9.43, 13.7, detail ? [0.5, 1.7, 3.1, 4.5, 5.9] : [1.7, 4.5], [9.5, 10.95, 13.55], 0.13)
  if (detail) { const { F } = between([27.74, -1.86], [28.91, 4.96]); relief(white, F, rect(1.7, 4.5, 12.05, 12.18), 0.07, 0) }
  post(white, [20.14, -10.1, FLOOR], [20.14, -10.1, 9.6], 0.24, detail ? 12 : 8)

  // ---- columns under the overhang, most of them leaning
  const cols: [XY, XY][] = [[[26.95, -8.8], [26.45, -9.5]], [[26.55, -3.6], [26.75, -3.35]], [[27.6, 6.85], [27.6, 6.85]], [[26.65, 23.65], [26.65, 23.65]], [[-32.7, -3.95], [-33.15, -3.7]]]
  for (const [a, b] of cols) post(white, [...a, FLOOR], [...b, 9.6], 0.24, detail ? 12 : 8)
  post(dark, [27.7, 29.65, FLOOR], [26.75, 28.8, 9.6], 0.22, detail ? 12 : 8)

  // ---- the orange cone: red frames and glass below, sheet metal above the roof
  const at = (a: number, z: number, d = 0): V3 => m3(CONE.x + (coneR(z) - d) * Math.cos(a), CONE.y + (coneR(z) - d) * Math.sin(a), z)
  const RAD = Math.PI / 180, bays = detail ? 18 : 9, a0 = -112, a1 = 68, step = (a1 - a0) / bays
  for (let i = 0; i <= bays; i++) {
    const a = (a0 + i * step) * RAD, b = a + step * RAD, w = detail ? 0.09 : 0.14
    // posts and rails lie on the chords between the bays
    const F: Face = (u, z, d = 0) => { const p = at(a, z, d), q = at(b, z, d), l = Math.hypot(q[0] - p[0], q[1] - p[1]), t = u / l; return [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2]] }
    const P: Face = (u, z, d = 0) => { const p = at(a, z, d); return [p[0] - Math.sin(a) * u, p[1] + Math.cos(a) * u, p[2]] }
    relief(orange, P, rect(-w, w, FLOOR, 9.6), 0.12, 0.02)
    if (i === bays) break
    glass.quad(at(a, FLOOR), at(b, FLOOR), at(b, 9.6), at(a, 9.6))
    const l = Math.hypot(at(b, 8)[0] - at(a, 8)[0], at(b, 8)[1] - at(a, 8)[1])
    for (const z of detail ? (i % 3 ? [8.2, 7.1] : [8.2, 5.95]) : [7.7]) relief(orange, F, rect(0, l, z - w * 0.8, z + w * 0.8), 0.08, 0.02)
  }
  const N = detail ? 34 : 20, th = (i: number) => (2 * Math.PI * i) / N, rim = (a: number) => { let z = 18.7; for (let k = 0; k < 4; k++) z = coneTop(CONE.x + coneR(z) * Math.cos(a)); return z }
  const slope = 0.0935, nl = Math.hypot(1, slope), nr = (a: number): V3 => [Math.cos(a) / nl, Math.sin(a) / nl, slope / nl]
  for (let i = 0; i < N; i++) {
    const a = th(i), b = th(i + 1), za = rim(a), zb = rim(b), q = [at(a, 13.4), at(b, 13.4), at(b, zb), at(a, za)]
    orange.tri(q[0], q[1], q[2], undefined, undefined, undefined, [nr(a), nr(b), nr(b)]); orange.tri(q[0], q[2], q[3], undefined, undefined, undefined, [nr(a), nr(b), nr(a)])
    const ia = at(a, za, 0.18), ib = at(b, zb, 0.18), dn = (p: V3): V3 => [p[0], p[1], p[2] - 0.2]
    orange.quad(q[3], q[2], ib, ia); orange.quad(ia, ib, dn(ib), dn(ia))
    white.tri(dn(ia), dn(ib), m3(CONE.x, CONE.y, coneTop(CONE.x) - 0.2))
    if (detail) relief(orange, (u, z, d = 0) => { const p = at(a, z, d); return [p[0] - Math.sin(a) * u, p[1] + Math.cos(a) * u, p[2]] }, rect(-0.05, 0.05, 13.5, za - 0.04), 0.05, 0.02)
  }
  block(white, 24, 12.1, 2, 2.1, 18.6, 20.05)
  if (detail) { post(white, [24.7, 12.4, 20], [24.7, 12.4, 21.1], 0.06, 6); block(white, 24.7, 12.4, 0.5, 0.14, 20.75, 20.9); block(white, 24.95, 12.4, 0.2, 0.2, 20.85, 21.15) }

  // ---- the hall: glazed walls under a tilted white roof
  const R: V3[] = [[-17.5, 1.95, 15.95], [1.5, 1.95, 16.85], [19.1, -0.95, 17.45], [20.75, 6.84, 17.52], [13, 14.3, 17.35], [-2.2, 16.95, 16.95], [-7.7, 17.75, 16.1]]
  for (const t of [[0, 1, 5, 6], [1, 2, 4, 5], [2, 3, 4]]) sheet(white, t.map((i) => m3(...R[i])), 0.46)
  const under = (x: number) => (x < 1.5 ? 16.45 + 0.03 * Math.max(-8, x - 1.5) + 0.06 * Math.min(0, x + 6.5) : 16.45 + 0.034 * (x - 1.5))
  const hall = (a: XY, b: XY, part: Part, posts: number[]) => {
    const { F, L } = between(a, b), top = (u: number) => under(a[0] + ((b[0] - a[0]) * u) / L) + 0.15
    part.quad(F(0, 13.6), F(L, 13.6), F(L, top(L)), F(0, top(0)))
    for (const u of posts) relief(white, F, [[u - 0.09, 13.6], [u + 0.09, 13.6], [u + 0.09, top(u)], [u - 0.09, top(u)]], 0.09, 0)
  }
  const every = (n: number, d: number) => Array.from({ length: n }, (_, i) => d * (i + 0.5))
  hall([-14.6, 3.2], [1.5, 3.2], glass, every(detail ? 8 : 4, 16.1 / (detail ? 8 : 4)))
  hall([1.5, 3.2], [19.3, 0.25], glass, every(detail ? 9 : 4, 18.04 / (detail ? 9 : 4)))
  hall([19.3, 0.25], [20.2, 7], glass, detail ? [0.1, 1.5, 3, 4.4] : [0.1, 3])
  hall([-7, 17], [-14.6, 3.2], white, []); hall([-5.9, 16.5], [-7, 17], white, [])

  // ---- solar panels, fans, plant and railing
  const rows: [number, number, number, number, number][] = [ // west end, east end, roof
    [-12, 0.4, 4.25, -2.6, 14.75], [-12.5, -1.25, 3.75, -4.1, 14.72], [-14.75, -4, 2.75, -6.9, 14.7], [-15.25, -5.9, 2.4, -8.75, 14.68],
    [6.75, -2.75, 20, -2.75, 14.2], [6.75, -4.6, 27, -4.6, 14.1], [6.75, -7.25, 30.75, -7.25, 14.05], [6.75, -9.1, 30.75, -9.1, 14.05],
    [-25.1, 19, -12.25, 16.75, 14.3], [-25.5, 17.3, -12.25, 15, 14.3], [-25.75, 15.5, -16, 13.75, 14.3], [-25.75, 13.6, -16, 11.9, 14.3],
    [-32.5, 2, -21.25, 0.1, 14.35], [-33, 0.5, -21.25, -1.5, 14.35], [-33.25, -1.4, -23.25, -3.1, 14.35],
  ]
  for (const [xa, ya, xb, yb, z] of rows) {
    const l = Math.hypot(xb - xa, yb - ya), n: XY = [-(yb - ya) / l, (xb - xa) / l], w = 0.62, cut = detail ? Math.max(2, Math.round(l / 5.2)) : 1
    for (let i = 0; i < cut; i++) {
      const p = (t: number, s: number, h: number): V3 => m3(xa + (xb - xa) * t + n[0] * w * s, ya + (yb - ya) * t + n[1] * w * s, z + h), t0 = i / cut + (i ? 0.1 / l : 0), t1 = (i + 1) / cut
      plate(dark, [p(t0, -1, 0.28), p(t1, -1, 0.28), p(t1, 1, 0.68), p(t0, 1, 0.68)], [0, 0, 0.08])
      if (detail) for (const t of [t0 + 0.4 / l, t1 - 0.4 / l]) plate(white, [p(t - 0.05 / l, -0.9, -0.3), p(t + 0.05 / l, -0.9, -0.3), p(t + 0.05 / l, 0.9, -0.3), p(t - 0.05 / l, 0.9, -0.3)].reverse(), [0, 0, 0.62])
    }
  }
  const fans: [number, number, number][] = [[15.1, -1.75, 15.1], [5.4, 0.1, 15.2], [-17.9, 6.6, 14.4], [-24.9, 7, 14.5], [19.5, 26.8, 14.1], [22.1, 26.6, 14.1], [25.2, 26, 14.1], [16.4, 27, 14.1]]
  for (const [x, y, z] of fans) { block(white, x, y, 1.25, 1.25, z - 1.3, z + 0.62, 0.17); post(white, [x, y, z + 0.5], [x, y, z + 1.15], 0.42, detail ? 12 : 8) }
  if (detail) {
    post(white, [-24.1, 3.1, 14], [-24.1, 3.1, 16.65], 0.12, 8)
    const line = [T.N9[0], T.N0[0], T.NM[0], T.N1[0], T.N2[0], T.N3[0]], r = line.map((p, i): V3 => { const c: XY = [22, 20], l = Math.hypot(p[0] - c[0], p[1] - c[1]); return [p[0] - ((p[0] - c[0]) / l) * 0.8, p[1] - ((p[1] - c[1]) / l) * 0.8, p[2] - 0.25] })
    for (let i = 0; i < r.length - 1; i++) {
      const a = r[i], b = r[i + 1], w = between([a[0], a[1]], [b[0], b[1]]), n = Math.max(1, Math.round(w.L / 2.4)), z = (u: number) => a[2] + ((b[2] - a[2]) * u) / w.L
      for (const h of [1.15, 0.7]) { const q = (u: number, dz: number, d: number) => w.F(u, z(u) + h + dz, d); plate(white, [q(0, 0, -0.03), q(w.L, 0, -0.03), q(w.L, 0, 0.03), q(0, 0, 0.03)], [0, 0, 0.06]) }
      for (let j = 0; j < n; j++) { const u = (w.L * j) / n, p = w.F(u, z(u)); post(white, [p[0] + CX, p[1] + CY, z(u) - 0.1], [p[0] + CX, p[1] + CY, z(u) + 1.16], 0.035, 4) }
    }
  }

  // ---- signs, the corner window and the bistro's board
  const south = clad('S1', 'S2'), east = clad('NM', 'N1'), end = clad('S2', 'E1')
  sign(south.F, 21.35 - 3.42, white, orange, detail)
  sign(east.F, 7.2, white, orange, detail)
  { // window in the east end
    const [u0, u1, z0, z1] = [6.95, 9.5, 10.05, 12.55], F = end.F, w = 0.12
    glass.quad(F(u0, z0, -0.08), F(u1, z0, -0.08), F(u1, z1, -0.08), F(u0, z1, -0.08))
    for (const q of [rect(u0 - w, u0, z0 - w, z1 + w), rect(u1, u1 + w, z0 - w, z1 + w), rect(u0, u1, z0 - w, z0), rect(u0, u1, z1, z1 + w), rect(u0, u1, 11.02, 11.14)]) relief(light, F, q, 0.17, 0.02)
  }
  {
    const { F } = between([23.27, 18.5], [23.27, 30.49])
    relief(light, F, rect(1.3, 10.6, 7.55, 9.05), 0.08, 0.02)
    if (detail) word(white, (u, z, d = 0) => F(u, z, d - 0.08), 'NATURGEWALTEN', 1.7, 10.2, 7.85, 0.9, 0.15, 0)
  }

  return [
    { part: light, material: finish('blue-light', 0x5f9fe0) }, { part: dark, material: finish('blue-dark', 0x3068b4) }, { part: orange, material: finish('orange', 0xee6a35) },
    { part: white, material: finish('white', 0xeef0ee) }, { part: brick, material: finish('sand-brick', 0xd6bd92) }, { part: glass, material: PALETTE.window },
  ]
}

if (import.meta.main) {
  for (const detail of [false, true]) await write('sylt-naturgewalten', 'Erlebniszentrum Naturgewalten', detail, build(detail), {})
}
