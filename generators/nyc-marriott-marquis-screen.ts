/**
 * The New York Marriott Marquis screen (2014) with the hotel's own signs: the
 * LED wall round the podium of 1535 Broadway, Times Square, between West 45th
 * and West 46th Streets, the MARRIOTT MARQUIS logos on its cap, and the red
 * blade over the hotel's drive on 46th Street. Procedural, CC0-1.0.
 *   bun generators/nyc-marriott-marquis-screen.ts   (writes the low and the detail GLB)
 *
 * Signage only: replaces nothing. The hotel stays the map's OSM extrusion
 * (way/163474780, with Broadway parts of 35 and 40 m). The cabinet follows
 * that outline just outside it, back 0.35 m off and face 1.2 m off.
 *
 * Lettering: the exception the user asked for in the sign sweep of December
 * 2026. The hotel's logo is there in the same places in 2018, 2024 and 2025
 * (m3, m1, n1). The screens show passing pictures and stay plain blocks.
 *
 * Map frame: x east, y north, z up, metres; bearing 0. The origin is the
 * middle of the Broadway face (-73.9856282, 40.7584116); the outline below is
 * the OSM way in that frame. y = 0 is the cabinet's (and the blade's) foot,
 * 9.3 m above the street, so `elevation` is 9.3.
 *
 * Published: the display is 23.7 by 100.5 m, on the whole block front (Clear
 * Channel Outdoor, November 2014); made by Mitsubishi Electric (Wikipedia,
 * "New York Marriott Marquis").
 *   https://investor.clearchannel.com/news/detail/181/
 * Measured in 2026 with a camera fit of m1 tied to OSM and that height (about
 * 10 px rms; old values in brackets):
 * - the 46th Street wing ends 16 m from the corner (24);
 * - the dark band between the screens is 1.2 m high (0.7), the lower screens
 *   part 8, 26 and 48 m along Broadway from 45th Street;
 * - the logos on the cap are 6.4 m long, those on the band 4.4 m;
 * - the blade stands 26 m along 46th Street, 1.1 m wide, 9.3 to 23.2 m up.
 * Kept from the first model: the cabinet from 9.3 to 35.0 m (the fit gives
 * 10.0 to 35.6), the 45th Street wing, and the bow round the drum. The real
 * screen runs flat under the drum, but OSM carries the drum to the ground.
 *
 * Photos (all EVIDENCE):
 * - m1 "New York Marriott Marquis (54077363060).jpg", ajay_suresh, CC BY 2.0,
 *   17 October 2024: every sign from the north-east.
 *   https://commons.wikimedia.org/wiki/File:New_York_Marriott_Marquis_(54077363060).jpg
 * - n1 "Times Square, NYC at night - August 2025.jpg", Nielsoncaetanosalmeron,
 *   CC BY 4.0: the logo, rectified and traced; night.
 *   https://commons.wikimedia.org/wiki/File:Times_Square,_NYC_at_night_-_August_2025.jpg
 * - m3 "W 46th St Duffy Square 11 - Marriott Marquis.jpg", Tdorante10, CC
 *   BY-SA 4.0, 2018: the logos on the cap and the band.
 *   https://commons.wikimedia.org/wiki/File:W_46th_St_Duffy_Square_11_-_Marriott_Marquis.jpg
 * - p1 "Marriott Marquis Hotel", Prayitno, CC BY 2.0, 2017: square on.
 *   https://www.flickr.com/photos/34128007@N04/38358498371
 * - p4 "Times Sq Nov 2021 23.jpg", Epicgenius, CC BY-SA 4.0: drum and cap.
 *   https://commons.wikimedia.org/wiki/File:Times_Sq_Nov_2021_23.jpg
 * - n2 "Times Square - New York, NY, USA - August 2015 13.jpg", Giorgio
 *   Galeotti, CC BY 4.0: night.
 *   https://commons.wikimedia.org/wiki/File:Times_Square_-_New_York,_NY,_USA_-_August_2015_13.jpg
 *
 * Night: screens, logos and blade glow; cap, band and cabinet are dark (n1).
 * The colour blocks are stand-ins; T-Mobile's end has been magenta since 2017.
 * Doubts: the band is a screen too, and pictures sometimes run over it (n1).
 * The blade's west side is in no photo and is left plain. Its height rests on
 * one photo (+-1 m).
 */
import { Part, type V3 } from './mesh'
import { finish } from './palette'
import { Pen, strokes } from './lettering'
import { arc, outlines, type Glyph } from './outline-letters'
import { box, on, wall } from './nyc-two-times-square-signs'
import { hang } from './nyc-tsx-broadway-screen'

export type P2 = [number, number]

/** Arc length at every chain vertex. */
function chainLengths(chain: P2[]) {
  const s = [0]
  for (let i = 1; i < chain.length; i++) s.push(s[i - 1] + Math.hypot(chain[i][0] - chain[i - 1][0], chain[i][1] - chain[i - 1][1]))
  return s
}

/** The chain with extra vertices at the given arc lengths (no turn there). */
export function splitChain(chain: P2[], cuts: number[]): P2[] {
  const s = chainLengths(chain)
  const out: P2[] = [chain[0]]
  for (let i = 1; i < chain.length; i++) {
    for (const c of [...cuts].sort((a, b) => a - b)) {
      if (c > s[i - 1] + 0.05 && c < s[i] - 0.05) {
        const t = (c - s[i - 1]) / (s[i] - s[i - 1])
        out.push([chain[i - 1][0] + (chain[i][0] - chain[i - 1][0]) * t, chain[i - 1][1] + (chain[i][1] - chain[i - 1][1]) * t])
      }
    }
    out.push(chain[i])
  }
  return out
}

/**
 * An open chain of a counter-clockwise outline (so its outside is on the
 * right), offset outward by `d`: round joins at convex corners, mitred at
 * concave ones, so every point is at least `d` outside the outline. The
 * vertex count depends only on the chain, so offsets at two distances pair
 * up point for point. `s` is each point's arc length along the chain.
 */
export function offsetChain(chain: P2[], d: number, stepDeg = 15): { pts: P2[]; s: number[] } {
  const sc = chainLengths(chain)
  const pts: P2[] = [], s: number[] = []
  const tan = (i: number): P2 => {
    const a = chain[i], b = chain[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1])
    return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
  }
  const right = (t: P2): P2 => [t[1], -t[0]]
  const n = chain.length
  for (let i = 0; i < n; i++) {
    const c = chain[i]
    if (i === 0 || i === n - 1) {
      const r = right(tan(i === 0 ? 0 : n - 2))
      pts.push([c[0] + r[0] * d, c[1] + r[1] * d]); s.push(sc[i])
      continue
    }
    const t0 = tan(i - 1), t1 = tan(i)
    const cr = t0[0] * t1[1] - t0[1] * t1[0], dot = t0[0] * t1[0] + t0[1] * t1[1]
    const turn = Math.atan2(cr, dot)
    const n0 = right(t0), n1 = right(t1)
    if (turn > 1e-4) {
      // convex: an arc about the corner, from n0 round to n1
      const a0 = Math.atan2(n0[1], n0[0])
      const k = Math.max(1, Math.ceil(turn / ((stepDeg * Math.PI) / 180)))
      for (let j = 0; j <= k; j++) {
        const a = a0 + (turn * j) / k
        pts.push([c[0] + Math.cos(a) * d, c[1] + Math.sin(a) * d]); s.push(sc[i])
      }
    } else {
      // concave or straight: where the two offset lines meet
      const m: P2 = [n0[0] + n1[0], n0[1] + n1[1]], ml = Math.hypot(m[0], m[1])
      const cosHalf = Math.cos(turn / 2)
      pts.push([c[0] + (m[0] / ml) * (d / cosHalf), c[1] + (m[1] / ml) * (d / cosHalf)]); s.push(sc[i])
    }
  }
  return { pts, s }
}

/** One horizontal band of a cabinet's face; `pick` chooses its part by chain position. */
export type Band = { z0: number; z1: number; pick: (s: number) => Part }

/**
 * A sign cabinet along an outline chain: its back `d0` and face `d1`
 * outside the outline, from z0 to z1, the face in `bands`, the back, top,
 * underside and ends in `body`.
 */
export function cabinet(chain: P2[], d0: number, d1: number, z0: number, z1: number, bands: Band[], body: Part) {
  const B = offsetChain(chain, d0), F = offsetChain(chain, d1)
  const at = (p: P2, z: number): V3 => [p[0], p[1], z]
  const m = B.pts.length
  for (let i = 0; i < m - 1; i++) {
    const b0 = B.pts[i], b1 = B.pts[i + 1], f0 = F.pts[i], f1 = F.pts[i + 1]
    const sm = (B.s[i] + B.s[i + 1]) / 2
    for (const band of bands) band.pick(sm).quad(at(f0, band.z0), at(f1, band.z0), at(f1, band.z1), at(f0, band.z1))
    body.quad(at(b1, z0), at(b0, z0), at(b0, z1), at(b1, z1)) // back, facing the wall
    body.quad(at(f0, z1), at(f1, z1), at(b1, z1), at(b0, z1)) // top
    body.quad(at(b0, z0), at(b1, z0), at(f1, z0), at(f0, z0)) // underside
  }
  const e0b = B.pts[0], e0f = F.pts[0], e1b = B.pts[m - 1], e1f = F.pts[m - 1]
  body.quad(at(e0b, z0), at(e0f, z0), at(e0f, z1), at(e0b, z1))
  body.quad(at(e1f, z0), at(e1b, z0), at(e1b, z1), at(e1f, z1))
}

// ------------------------------------------------------------ the host outline
/** OSM way/163474780 in the model frame (vertex 0 = 30, closed). */
export const MARRIOTT_OUTLINE: P2[] = [[-8.37, -28.51], [-4.71, -16.03], [-2.34, -7.98], [-0.14, -6.93], [2.07, -5.31], [3.44, -3.79],
  [4.47, -2.19], [5.41, 0.13], [5.80, 2.29], [5.78, 4.69], [5.31, 6.88], [4.37, 8.94], [3.24, 10.74], [4.49, 15.30], [8.37, 28.51],
  [5.89, 30.22], [-58.91, 65.64], [-67.00, 70.00], [-73.73, 57.71], [-78.66, 60.35], [-85.96, 47.20], [-106.78, 58.67],
  [-108.45, 55.67], [-114.89, 44.06], [-103.98, 38.03], [-110.84, 25.70], [-88.38, 13.39], [-46.17, -9.68], [-16.82, -25.74],
  [-15.96, -24.24], [-8.37, -28.51]]

/** The cabinet's chain: vertex 29 on 45th St, round to 16 m along 46th St. */
function marriottChain(): P2[] {
  const O = MARRIOTT_OUTLINE
  const along = (a: P2, b: P2, d: number): P2 => {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1])
    return [a[0] + ((b[0] - a[0]) / l) * d, a[1] + ((b[1] - a[1]) / l) * d]
  }
  // start 0.6 m past the jog at vertex 29, so the cabinet's end clears the jog's wall
  return [along(O[29], O[0], 0.6), ...O.slice(0, 16), along(O[15], O[16], 13)]
}

// ------------------------------------------------------------ the hotel's logo, in metres on the cap (n1)
const M_LOGO: Glyph[] = [{ ring: [[1.36, 1.81], [1.5, 1.61], [1.85, 0.94], [1.94, 1.15], [1.71, 1.68], [1.9, 1.78], [2.0, 1.8], [2.71, 0.35], [2.7, 0.3], [2.35, 0.29], [2.0, 0.96], [1.93, 0.73], [2.1, 0.37], [2.1, 0.3], [1.77, 0.3], [1.43, 0.92], [1.26, 0.51], [1.08, 0.25], [0.86, 0.16], [0.7, 0.2], [0.82, 0.51], [1.07, 0.59], [1.17, 0.68], [1.32, 0.91], [1.37, 1.13], [1.14, 1.71]] }]
/** The name's wide bold capitals, one high: width, centre-lines inset by half a stroke. */
const SANS: Record<string, [number, (p: Pen, n: number) => unknown]> = {
  M: [1.0, (p) => p.moveTo([0.1, 0]).lineTo([0.17, 0.9]).lineTo([0.5, 0.3]).lineTo([0.83, 0.9]).lineTo([0.9, 0])],
  A: [1.0, (p) => { p.moveTo([0.08, 0]).lineTo([0.5, 0.92]).lineTo([0.92, 0]); p.moveTo([0.26, 0.28]).lineTo([0.74, 0.28]) }],
  R: [0.76, (p, n) => { p.moveTo([0.1, 0]).lineTo([0.1, 0.9]).lineTo([0.36, 0.9]).quadTo([0.63, 0.9], [0.63, 0.65], n).quadTo([0.63, 0.4], [0.36, 0.4], n).lineTo([0.1, 0.4]); p.moveTo([0.36, 0.4]).lineTo([0.68, 0]) }],
  I: [0.2, (p) => p.moveTo([0.1, 0]).lineTo([0.1, 1])],
  O: [1.06, (p, n) => p.circle([0.53, 0.5], 0.43, 0.41, n * 4)],
  Q: [1.06, (p, n) => { p.circle([0.53, 0.5], 0.43, 0.41, n * 4); p.moveTo([0.56, 0.24]).lineTo([0.86, -0.08]) }],
  T: [0.82, (p) => { p.moveTo([0, 0.9]).lineTo([0.82, 0.9]); p.moveTo([0.41, 0.9]).lineTo([0.41, 0]) }],
  U: [0.84, (p, n) => p.moveTo([0.1, 1]).lineTo([0.1, 0.4]).quadTo([0.1, 0.1], [0.42, 0.1], n).quadTo([0.74, 0.1], [0.74, 0.4], n).lineTo([0.74, 1])],
  S: [0.7, (p, n) => p.moveTo([0.62, 0.8]).quadTo([0.5, 0.92], [0.34, 0.91], n).cubicTo([0.02, 0.9], [0.02, 0.58], [0.34, 0.52], n + 1).cubicTo([0.68, 0.46], [0.68, 0.1], [0.34, 0.09], n + 1).quadTo([0.18, 0.09], [0.06, 0.21], n)],
  N: [0.86, (p) => p.moveTo([0.1, 0]).lineTo([0.1, 0.96]).lineTo([0.76, 0.04]).lineTo([0.76, 1])],
  E: [0.64, (p) => { p.moveTo([0.62, 0.1]).lineTo([0.1, 0.1]).lineTo([0.1, 0.9]).lineTo([0.62, 0.9]); p.moveTo([0.1, 0.5]).lineTo([0.56, 0.5]) }],
  W: [1.4, (p) => p.moveTo([0.06, 1]).lineTo([0.36, 0.1]).lineTo([0.7, 0.88]).lineTo([1.04, 0.1]).lineTo([1.34, 1])],
  Y: [0.9, (p) => { p.moveTo([0.06, 1]).lineTo([0.45, 0.46]).lineTo([0.84, 1]); p.moveTo([0.45, 0.46]).lineTo([0.45, 0]) }],
  K: [0.8, (p) => { p.moveTo([0.1, 0]).lineTo([0.1, 1]); p.moveTo([0.72, 1]).lineTo([0.14, 0.42]); p.moveTo([0.3, 0.56]).lineTo([0.74, 0]) }],
}
type Place = (u: number, v: number, w: number) => V3
/** A word `long` wide and `cap` high, its foot's left end at the origin of `place`. */
function word(part: Part, text: string, long: number, cap: number, n: number, place: Place) {
  const w = [...text].map((c) => (c === ' ' ? 0.3 : SANS[c][0]) * cap), gap = (long - w.reduce((a, b) => a + b, 0)) / (text.length - 1)
  let u0 = 0
  ;[...text].forEach((c, i) => {
    if (c !== ' ') { const pen = new Pen(), at = u0; SANS[c][1](pen, n); strokes(part, pen.paths, { lines: [0.1, 0.9], width: 0.2, depth: 0, flat: true, place: (u, v, d) => place(at + u * cap, v * cap, d) }) }
    u0 += w[i] + gap
  })
}

/** Points on the cabinet's face by the distance s along its chain, `d` proud of it. */
function faceOf(chain: P2[], d1: number) {
  const { pts } = offsetChain(chain, d1, 6), S = chainLengths(pts)
  const at = (s: number): { p: P2; n: P2 } => {
    let i = 0
    while (i < S.length - 2 && S[i + 1] < s) i++
    const a = pts[i], b = pts[i + 1], l = S[i + 1] - S[i], f = (s - S[i]) / l
    return { p: [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f], n: [(b[1] - a[1]) / l, (a[0] - b[0]) / l] }
  }
  const nearest = (q: P2) => { let best = 0, m = Infinity; for (let s = 0; s < S[S.length - 1]; s += 0.05) { const { p } = at(s), e = Math.hypot(p[0] - q[0], p[1] - q[1]); if (e < m) { m = e; best = s } } return best }
  return { at, nearest }
}

const ZB = 9.3 // the cabinet's underside above the street = the placement's elevation
const D0 = 0.35, D1 = 1.2

function build(det: boolean) {
  const frame = new Part(), white = new Part(), magenta = new Part(), blue = new Part(), red = new Part(), pale = new Part()
  const O = MARRIOTT_OUTLINE, base = marriottChain()
  // where a point `s` metres along Broadway from 45th Street falls on the chain, which bows round the drum
  const BW: P2 = [(O[14][0] - O[0][0]) / Math.hypot(O[14][0] - O[0][0], O[14][1] - O[0][1]), 0]
  BW[1] = Math.sqrt(1 - BW[0] ** 2)
  const cs = chainLengths(base)
  const onChain = (s: number) => {
    for (let i = 1; i < base.length; i++) {
      const f = (p: P2) => (p[0] - O[0][0]) * BW[0] + (p[1] - O[0][1]) * BW[1], a = f(base[i - 1]), b = f(base[i])
      if (i > 1 && a <= s && b >= s) return cs[i - 1] + (cs[i] - cs[i - 1]) * (s - a) / (b - a)
    }
    throw new Error('off Broadway')
  }
  const MULL = 0.3, cuts = [8.2, 25.8, 47.7].map(onChain)
  const chain = splitChain(base, cuts.flatMap((c) => [c - MULL, c + MULL]))
  const z = (h: number) => h - ZB
  const lower = (s: number) => (cuts.some((c) => Math.abs(s - c) < MULL) ? frame : s < cuts[1] ? blue : s < cuts[2] ? white : magenta)
  cabinet(chain, D0, D1, z(9.3), z(35), [
    { z0: z(9.3), z1: z(9.5), pick: () => frame },
    { z0: z(9.5), z1: z(19), pick: lower },
    { z0: z(19), z1: z(20.2), pick: () => frame },
    { z0: z(20.2), z1: z(33.2), pick: () => white },
    { z0: z(33.2), z1: z(35), pick: () => frame },
  ], frame)

  // ---- the logos: on the cap, and smaller on the band between the screens
  const F = faceOf(base, D1), logo = (s0: number, z0: number, k: number) => {
    const place: Place = (u, v, w) => { const { p, n } = F.at(s0 + (u - 0.7) * k); return [p[0] + n[0] * (w + 0.04), p[1] + n[1] * (w + 0.04), z(z0) + v * k] }
    outlines(red, M_LOGO, { depth: 0, flat: true, place })
    const at = (du: number, dv: number): Place => (u, v, w) => place(u + du, v + dv, w), n = det ? 4 : 2
    word(pale, 'MARRIOTT', 4.06, 0.5, n, at(3.11, 1.19))
    word(pale, 'MARQUIS', 3.6, 0.5, n, at(3.16, 0.4))
    if (det) strokes(red, [[[3.04, 0.27], [6.87, 0.27], [6.87, 1.06], [3.04, 1.06], [3.04, 0.27]]], { width: 0.05, depth: 0, flat: true, place })
  }
  const bway = (s: number) => F.nearest([O[0][0] + BW[0] * s, O[0][1] + BW[1] * s]), corner = F.nearest(O[15])
  const drum = F.nearest([5.8, 2.29])
  for (const s of [bway(5.9), drum - 7.4, bway(47.4), corner + 3.6]) logo(s, 33.17, 0.95)
  if (det) for (const s of [bway(3.6), bway(26), bway(48.3), corner + 5.4]) logo(s, 18.98, 0.64)

  // ---- the blade over the drive on 46th Street, its east side lettered downwards
  const l = Math.hypot(O[16][0] - O[15][0], O[16][1] - O[15][1]), t: P2 = [(O[16][0] - O[15][0]) / l, (O[16][1] - O[15][1]) / l]
  const out: P2 = [t[1], -t[0]], q = (s: number, d: number): P2 => [O[15][0] + t[0] * s + out[0] * d, O[15][1] + t[1] * s + out[1] * d]
  const w46 = wall(q(0, 0), q(1, 0)), S = 23, Z1 = 23.2 - ZB
  box(red, w46, S, S + 0.45, 0, Z1 - 1.3, 0.45, 1.55)
  box(frame, w46, S, S + 0.45, Z1 - 1.3, Z1, 0.45, 1.55)
  for (const h of [1.5, Z1 - 2.5]) box(frame, w46, S + 0.12, S + 0.33, h, h + 0.3, 0.02, 0.45, 'bf')
  const east = wall(q(S, 0.45), q(S, 1.55))
  const down = (u0: number, top: number): Place => (u, v, w) => on(east, u0 + v, top - u, w + 0.03)
  if (det) {
    outlines(red, M_LOGO, { depth: 0, flat: true, place: (u, v, w) => on(east, 0.1 + (u - 0.7) * 0.44, Z1 - 1.12 + v * 0.5, w + 0.03) })
    word(pale, 'MARRIOTT', 2.65, 0.29, 3, down(0.68, Z1 - 2.6))
    word(pale, 'MARQUIS', 2.3, 0.29, 3, down(0.68, Z1 - 5.55))
    word(pale, 'NEW YORK', 2.65, 0.29, 3, down(0.2, Z1 - 2.6))
    outlines(pale, [{ ring: arc([0, 0], 0.42, 0.42, 0, 337.5, 15) }], { depth: 0, flat: true, place: (u, v, w) => on(east, 0.55 + u, 0.95 + v, w + 0.03) })
    const P = new Pen().moveTo([-0.12, -0.25]).lineTo([-0.12, 0.22]).lineTo([0.03, 0.22]).quadTo([0.19, 0.22], [0.19, 0.09], 3).quadTo([0.19, -0.04], [0.03, -0.04], 3).lineTo([-0.12, -0.04])
    strokes(frame, P.paths, { width: 0.1, depth: 0, flat: true, place: (u, v, w) => on(east, 0.55 + u, 0.95 + v, w + 0.06) })
  }
  return { frame, white, magenta, blue, red, pale }
}

if (import.meta.main) for (const det of [false, true]) {
  const m = build(det)
  // everything is drawn from y = 0 already, so lift it for `hang`, which takes the elevation off
  for (const p of Object.values(m)) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] += ZB
  await hang('nyc-marriott-marquis-screen', 'New York Marriott Marquis Screen', det, [
    { part: m.frame, material: finish('screen-frame', 0x4a4f57) },
    { part: m.white, material: finish('neon-marquis-white', 0xeef1f5) },
    { part: m.magenta, material: finish('neon-marquis-magenta', 0xe0479a) },
    { part: m.blue, material: finish('neon-marquis-blue', 0x4a86e0) },
    { part: m.red, material: finish('neon-marriott-red', 0xd9293a) },
    { part: m.pale, material: finish('neon-marriott-pale', 0xf3eccb) },
  ], 0, ZB)
}
