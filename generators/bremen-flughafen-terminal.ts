/**
 * Flughafen Bremen, Terminal 1 (main building of Bremen Airport), 1991-1998,
 * architect Gert Schulze, Bremen.
 *
 * One curved building about 230 m long: a street front of violet-brown brick
 * with a ribbon of office windows, a two-storey glazed arrivals hall and a long
 * glass canopy; behind it a raised planted roof strip, the saw-tooth skylight
 * over the hall, two barrel-vaulted roof halls with a flat link, the viewing
 * terrace with a tall green hall on it, and a lounge on the south-east corner.
 * A glazed upper floor runs along the apron, with five fixed bridges.
 *
 * What belongs to it: OSM way/23189848 with its parts, the canopy
 * way/334347895 on the front and the shop way/374019075 inside. Left on the
 * map: Terminal 2 (way/641646059), a former maintenance hangar about 10 m to
 * the west, joined only by a low passage that stops 0.7 m short here;
 * the Lufthansa training hall (way/23189849), 10 m off to the east; the
 * footbridge roofs way/185018111-113 that meet the canopy; the tram stop, the
 * car parks and the Airport Center across the street. The swinging outer arms
 * of the passenger bridges are machines and are not drawn.
 *
 * Sources
 * - Plan, roof heights and levels: LoD2 (gdi2.geo.bremen.de, Landesamt
 *   GeoInformation Bremen, CC BY 4.0) and DOP20 orthophoto 2023 (same, CC BY
 *   4.0); parts, entrances and canopy: OpenStreetMap (ODbL).
 * - Wikimedia Commons, for shape and colour:
 *   2012-08-08-fotoflug-bremen zweiter flug 0200, 0240, 1366.JPG, Bin im
 *   Garten, CC BY-SA 3.0, 8 August 2012 (apron side, ends, roofs);
 *   Flug -Nordholz-Hammelburg 2015 by-RaBoe 0200 - Bremen Flughafen.jpg,
 *   Ra Boe, CC BY-SA 3.0 de, 24 July 2015 (roofs without the aircraft);
 *   Flughafen Bremen 1, 3, 8.JPG, Rami Tarawneh, CC BY-SA 2.5, 5 July 2006
 *   (front); FlughafenBremen-01, -02, -05.jpg, Juergen Howaldt, CC BY-SA 2.0
 *   de, May 2008 (front, terrace); Flughafen Bremen - panoramio.jpg, qwesy
 *   qwesy, CC BY 3.0, 23 November 2011 (front, square on); Bremen Airport
 *   Animawings Airbus A320-232 YR-AGA (DSC01842).jpg, MarcelX42, CC BY-SA
 *   4.0, 8 October 2023 (the letters BREMEN still stand).
 * - History: de.wikipedia "Flughafen Bremen" and "Gert Schulze", and the
 *   information board on site.
 *
 * Measured: plan, roof levels, skylight (69 teeth; 24 in the low model), rooflights, canopies,
 * bridges (LoD2, orthophoto); office windows at 3.55 m, storey levels and the
 * lettering on the front (photo of 2011 scaled to the parapet).
 * Estimated: window positions west and east of the arrivals hall, openings
 * under the bus-gate canopies and on the west wall, depth of the recessed
 * doors, thickness of all steel.
 * Changed since the photos and left out: the VFW 614 aircraft (taken down in
 * 2014), the hoarding on the tall hall and the banners (advertising, present
 * state not known), shop signs.
 *
 * Copyright: Gert Schulze (born 1935) is named as living, so the building is
 * protected. This is a simplified rendering of its outside, which stands
 * permanently on a public place (section 59 UrhG). CC0 covers only our
 * modelling.
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'
import { face, makeKit, orient, poly, save, triangulate, type XY } from './bremen-baumwollboerse'

// ===== Plan: x metres east, y metres north of 8.7855, 53.0525 ===================
/** The street front, from the east corner to the west corner. */
const FRONT: XY[] = [[123.9, -68.7], [98.5, -41.6], [75.5, -17.1], [68.4, -9.6], [60.1, -0.7], [54.2, 5.1], [48.1, 10.6], [41.7, 15.9], [35.1, 20.9], [28.4, 25.6], [21.4, 30.0], [9.6, 36.9], [-27.4, 58.35], [-64.9, 80.1]]
const WEST: XY[] = [[-64.9, 80.1], [-100.5, 18.6]]
/** The apron side, from west to east. */
const SOUTH: XY[] = [[-100.5, 18.6], [-60.6, -4.6], [-17.9, -29.4], [-13.4, -32.1], [-7.6, -36.0], [0.8, -42.6], [7.5, -48.7], [19.8, -61.6], [62.0, -106.6], [73.0, -118.3]]
const EAST: XY[] = [[73.0, -118.3], [123.9, -68.7]]
/** Middle line of the skylight over the hall, west to east; it measures -5.6 (north) to 6.4 m (south) across. */
const HALL: XY[] = [[-69.3, 60.2], [-11.8, 27.0], [6.3, 16.5], [15.4, 11.3], [21.9, 6.8], [28.0, 2.5], [34.8, -3.2], [43.2, -10.8], [52.8, -20.7], [67.4, -36.2], [101.0, -72.1]]

// Heights over 3.75 m above sea level, the level of the forecourt. The lowest
// ground of the map under the plan is LIFT below that and becomes y = 0.
// The map's terrain swells to 1.9 m over y = 0 under the street front; no door or
// window there begins below DOOR, so that none of them sinks into it.
const LIFT = 0.7, FOOT = -LIFT, DOOR = 1.27, ROOF = 10.65, WALL = 10.9, HIGH = 12.1, HWALL = 12.35, BOX = 19.4

/** A line of wall seen from its right: at(s, d) is s metres along it and d out, mitred at the bends. */
function curve(pts: XY[]) {
  const F = pts.slice(1).map((b: XY, i: number) => face(pts[i], b)), S = [0]
  for (const f of F) S.push(S[S.length - 1] + f.L)
  const M: XY[] = pts.map((_: XY, i: number): XY => {
    const a = F[Math.max(0, i - 1)].o, b = F[Math.min(F.length - 1, i)].o, k = 1 + a[0] * b[0] + a[1] * b[1]
    return [(a[0] + b[0]) / k, (a[1] + b[1]) / k]
  })
  const L = S[S.length - 1]
  const seg = (s: number) => { for (let i = 0; i < F.length; i++) if (s <= S[i + 1] + 1e-9) return i; return F.length - 1 }
  const inSeg = (i: number, s: number, d: number): XY => {
    const t = (s - S[i]) / F[i].L, a = pts[i], b = pts[i + 1]
    return [a[0] + M[i][0] * d + (b[0] + M[i + 1][0] * d - a[0] - M[i][0] * d) * t, a[1] + M[i][1] * d + (b[1] + M[i + 1][1] * d - a[1] - M[i][1] * d) * t]
  }
  const at = (s: number, d: number): XY => inSeg(seg(s), s, d)
  const N = (s: number): V3 => { const o = F[seg(s)].o; return [o[0], o[1], 0] }
  const T = (s: number): V3 => { const t = F[seg(s)].t; return [t[0], t[1], 0] }
  /** The distance along the line nearest to a point. */
  const near = (p: XY) => {
    let best = 1e9, r = 0
    F.forEach((f: ReturnType<typeof face>, i: number) => {
      const t = Math.max(0, Math.min(f.L, (p[0] - f.a[0]) * f.t[0] + (p[1] - f.a[1]) * f.t[1])), D = Math.hypot(f.a[0] + f.t[0] * t - p[0], f.a[1] + f.t[1] * t - p[1])
      if (D < best) { best = D; r = S[i] + t }
    })
    return r
  }
  const cuts = (s0: number, s1: number) => [s0, ...S.slice(1, -1).filter((v: number) => v > s0 + 1e-6 && v < s1 - 1e-6), s1]
  return { L, at, N, T, near, cuts, frame: (s: number, w: number) => face(at(s - w / 2, 0), at(s + w / 2, 0)) }
}
type Curve = ReturnType<typeof curve>
type Hole = { s0: number; s1: number; z0: number; z1: number; d: number; back?: boolean }

const R = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
const W = 0.15
const GLYPH: Record<string, [number, XY[][]]> = {
  F: [0.52, [R(0, W, 0, 1), R(W, 0.52, 0.85, 1), R(W, 0.46, 0.44, 0.58)]],
  L: [0.5, [R(0, W, 0, 1), R(W, 0.5, 0, W)]],
  U: [0.58, [R(0, W, W, 1), R(0.43, 0.58, W, 1), [[0, W], [0.12, 0], [0.46, 0], [0.58, W]]]],
  G: [0.6, [R(0, W, W, 0.85), R(0.45, 0.6, W, 0.5), R(0.3, 0.45, 0.36, 0.5), [[0, W], [0.13, 0], [0.47, 0], [0.6, W]], [[0.6, 0.85], [0.47, 1], [0.13, 1], [0, 0.85]]]],
  H: [0.6, [R(0, W, 0, 1), R(0.45, 0.6, 0, 1), R(W, 0.45, 0.43, 0.57)]],
  A: [0.64, [[[0, 0], [0.16, 0], [0.32, 0.7], [0.32, 1], [0.24, 1]], [[0.64, 0], [0.4, 1], [0.32, 1], [0.32, 0.7], [0.48, 0]], [[0.21, 0.22], [0.43, 0.22], [0.4, 0.35], [0.24, 0.35]]]],
  E: [0.52, [R(0, W, 0, 1), R(W, 0.52, 0.85, 1), R(W, 0.46, 0.43, 0.57), R(W, 0.52, 0, W)]],
  N: [0.62, [R(0, W, 0, 1), R(0.47, 0.62, 0, 1), [[W, 1], [W, 0.68], [0.47, 0], [0.47, 0.32]]]],
  B: [0.57, [R(0, W, 0, 1), R(W, 0.42, 0.85, 1), R(W, 0.42, 0.43, 0.57), R(W, 0.42, 0, W), R(0.42, 0.57, 0.06, 0.94)]],
  R: [0.58, [R(0, W, 0, 1), R(W, 0.42, 0.85, 1), R(W, 0.42, 0.42, 0.56), R(0.42, 0.57, 0.46, 0.94), [[0.25, 0.42], [0.42, 0], [0.58, 0], [0.41, 0.42]]]],
  M: [0.8, [R(0, W, 0, 1), R(0.65, 0.8, 0, 1), [[W, 1], [W, 0.68], [0.4, 0.2], [0.4, 0.52]], [[0.65, 1], [0.4, 0.52], [0.4, 0.2], [0.65, 0.68]]]],
}

function build(detail: boolean) {
  const brick = new Part(), sedum = new Part(), metal = new Part(), glass = new Part(), teal = new Part(), dark = new Part()
  const { fbox, plate, lathe, limb } = makeKit(detail, brick, glass, metal)
  const v = (p: XY, z: number): V3 => [p[0], p[1], z]
  const plane = (part: Part, pts: XY[], z: number, up = 1) => { for (const t of triangulate(pts)) poly(part, t.map((p: XY): V3 => v(p, z)), [0, 0, up]) }
  /** A strip of surface along a line, between two (d, z) points. */
  function strip(part: Part, C: Curve, s0: number, s1: number, a: XY, b: XY, out: (s: number) => V3) {
    const c = C.cuts(s0, s1)
    for (let i = 0; i < c.length - 1; i++) poly(part, [v(C.at(c[i], a[0]), a[1]), v(C.at(c[i + 1], a[0]), a[1]), v(C.at(c[i + 1], b[0]), b[1]), v(C.at(c[i], b[0]), b[1])], out((c[i] + c[i + 1]) / 2))
  }
  const wallS = (part: Part, C: Curve, s0: number, s1: number, z0: number, z1: number, d = 0) => { if (z1 - z0 > 1e-6 && s1 - s0 > 1e-6) strip(part, C, s0, s1, [d, z0], [d, z1], C.N) }
  const flip = (n: V3): V3 => [-n[0], -n[1], -n[2]]
  /** A box along a line. skip: f k l r t b as in the kit. */
  function bar(part: Part, C: Curve, s0: number, s1: number, z0: number, z1: number, d0: number, d1: number, skip = 'k') {
    if (!skip.includes('f')) strip(part, C, s0, s1, [d1, z0], [d1, z1], C.N)
    if (!skip.includes('k')) strip(part, C, s0, s1, [d0, z0], [d0, z1], (s: number) => flip(C.N(s)))
    if (!skip.includes('t')) strip(part, C, s0, s1, [d0, z1], [d1, z1], () => [0, 0, 1])
    if (!skip.includes('b')) strip(part, C, s0, s1, [d0, z0], [d1, z0], () => [0, 0, -1])
    const end = (s: number, k: number) => { const t = C.T(s); poly(part, [v(C.at(s, d0), z0), v(C.at(s, d1), z0), v(C.at(s, d1), z1), v(C.at(s, d0), z1)], [t[0] * k, t[1] * k, 0]) }
    if (!skip.includes('l')) end(s0, -1)
    if (!skip.includes('r')) end(s1, 1)
  }
  /** A wall with recessed openings, glass at their back. */
  function wall(part: Part, C: Curve, s0: number, s1: number, z0: number, z1: number, all: Hole[]) {
    // the low model lays shallow windows on the wall
    const holes = detail ? all : all.filter((h: Hole) => h.d > 0.6 || h.s1 - h.s0 > 40 && h.d > 0.3)
    for (const h of all) if (!holes.includes(h)) wallS(glass, C, h.s0, h.s1, h.z0, h.z1, 0.1)
    const X = [...new Set([s0, s1, ...holes.flatMap((h: Hole) => [h.s0, h.s1])])].sort((a: number, b: number) => a - b)
    for (let i = 0; i < X.length - 1; i++) {
      const m = (X[i] + X[i + 1]) / 2, over = holes.filter((h: Hole) => h.s0 < m && h.s1 > m).sort((a: Hole, b: Hole) => a.z0 - b.z0)
      let z = z0
      for (const h of over) { wallS(part, C, X[i], X[i + 1], z, h.z0); z = h.z1 }
      wallS(part, C, X[i], X[i + 1], z, z1)
    }
    for (const h of holes) {
      wallS(glass, C, h.s0, h.s1, h.z0, h.z1, -h.d)
      strip(part, C, h.s0, h.s1, [-h.d, h.z0], [0, h.z0], () => [0, 0, 1])
      strip(part, C, h.s0, h.s1, [-h.d, h.z1], [0, h.z1], () => [0, 0, -1])
      for (const [s, k] of [[h.s0, 1], [h.s1, -1]] as XY[]) { const t = C.T(s); poly(part, [v(C.at(s, -h.d), h.z0), v(C.at(s, 0), h.z0), v(C.at(s, 0), h.z1), v(C.at(s, -h.d), h.z1)], [t[0] * k, t[1] * k, 0]) }
    }
  }
  /** Coping over the top of a wall. */
  const cope = (C: Curve, s0: number, s1: number, z: number) => bar(metal, C, s0, s1, z - 0.35, z + 0.08, -0.4, 0.1, '')
  function word(text: string, F: ReturnType<typeof face>, s: number, z: number, h: number, width: number, d0: number, d1: number, back: boolean) {
    const ls = [...text], own = ls.reduce((a: number, c: string) => a + (c === ' ' ? 0.35 : GLYPH[c][0]), 0) * h, gap = (width - own) / (ls.length - 1)
    let x = s - width / 2
    for (const c of ls) {
      if (c === ' ') { x += 0.35 * h + gap; continue }
      const [w, shapes] = GLYPH[c]
      for (const g of shapes) { const p = g.map(([a, b]: XY): XY => [x + a * h, z + b * h]); if (detail) plate(metal, F, p, d0, d1, back); else for (const t of triangulate(orient(p, true))) { const q = t.map(([a, b]: XY): V3 => F.P(a, b, d1)); poly(metal, q, F.N); if (back) poly(metal, q, flip(F.N as V3)) } }
      x += w * h + gap
    }
  }

  const N = curve(FRONT), WW = curve(WEST), S = curve(SOUTH), E = curve(EAST), K = curve(HALL)
  const wStep = 14.5, eStep = 55.6 // where the higher street strip begins on the end walls

  // ===== street front ================================================================
  const RZ0 = 9.1, RZ1 = 10.5, mid = N.near([39.1, 17.6]), depW = N.near([5.4, 39.1]), depE = N.near([72.5, -14.0]), inW = N.near([-28.3, 58.8]), inE = N.near([100.4, -43.5])
  const G0 = mid - 24.3, G1 = mid + 24.3
  const low: Hole[] = [{ s0: G0, s1: G1, z0: DOOR, z1: 7.65, d: 0.35 }]
  const deep: number[] = [depW, depE], doors: number[] = [inW, inE]
  for (const s of deep) low.push({ s0: s - 4.5, s1: s + 4.5, z0: DOOR, z1: 6.9, d: 2.4 })
  for (const s of doors) low.push({ s0: s - 2.6, s1: s + 2.6, z0: DOOR, z1: 3.6, d: 1.2 })
  // small square windows between the glazed middle and the departure doors
  const sq = (a: number) => { for (let i = 0; i < 4; i++) for (const z of detail ? [1.4, 3.1, 5.0] : [1.3, 3.9]) low.push({ s0: a + i * 1.9, s1: a + i * 1.9 + (detail ? 0.85 : 1.1), z0: z, z1: z + (detail ? 0.85 : 1.5), d: 0.2 }) }
  sq((G1 + depW - 4.5) / 2 - 3.3); sq((depE + 4.5 + G0) / 2 - 3.3)
  // two storeys of windows towards both ends
  const pairs: XY[] = [[depW + 6.6, inW - 4.2], [inW + 4.2, N.L - 2.4], [2.4, inE - 4.2], [inE + 4.2, depE - 6.6]], wide: XY[] = []
  for (const [a, b] of pairs) { const n = Math.max(1, Math.round((b - a) / 7.2)), p = (b - a) / n; for (let i = 0; i < n; i++) wide.push([a + p * (i + 0.5) - 2.2, a + p * (i + 0.5) + 2.2]) }
  for (const [a, b] of wide) low.push({ s0: a, s1: b, z0: 1.3, z1: 3.5, d: 0.25 }, { s0: a, s1: b, z0: 4.9, z1: 6.7, d: 0.25 })
  const RB: XY = [3.0, N.L - 3.0]
  wall(brick, N, 0, N.L, FOOT, HWALL, [...low.map((h: Hole) => h), { s0: RB[0], s1: RB[1], z0: RZ0, z1: RZ1, d: 0.25 }])
  // the ribbon of office windows
  const nb = Math.round((RB[1] - RB[0]) / (detail ? 3.55 : 8.9)), pb = (RB[1] - RB[0]) / nb
  for (let i = 1; i < nb; i++) bar(dark, N, RB[0] + i * pb - (detail ? 0.26 : 0.4), RB[0] + i * pb + (detail ? 0.26 : 0.4), RZ0, RZ1, detail ? -0.25 : 0.1, detail ? -0.05 : 0.2, detail ? 'kbt' : 'kb')
  if (detail) {
    for (let i = 0; i < nb; i++) for (const t of [0.35, 0.68]) bar(metal, N, RB[0] + (i + t) * pb - 0.06, RB[0] + (i + t) * pb + 0.06, RZ0, RZ1, -0.25, -0.15, 'kbt')
    bar(teal, N, RB[0] - 0.1, RB[1] + 0.1, RZ1, RZ1 + 0.18, 0, 0.12)
    bar(metal, N, RB[0] - 0.1, RB[1] + 0.1, RZ0 - 0.14, RZ0, 0, 0.12)
    for (const [a, b] of wide) for (const [z0, z1] of [[1.3, 3.5], [4.9, 6.7]] as XY[]) {
      for (let i = 1; i < 3; i++) bar(teal, N, a + ((b - a) * i) / 3 - 0.06, a + ((b - a) * i) / 3 + 0.06, z0, z1, -0.25, -0.12, 'kbt')
      bar(metal, N, a - 0.1, b + 0.1, z0 - 0.14, z0, 0, 0.12)
    }
  }
  // glazed middle: dark band at the first floor, bars, doors
  bar(dark, N, G0, G1, 3.45, 4.35, -0.35, -0.15, 'klr')
  const cols = detail ? 14 : 7
  for (let i = 1; i < cols; i++) { const s = G0 + ((G1 - G0) * i) / cols, w = i % 2 === 0 || !detail ? 0.16 : 0.06; bar(metal, N, s - w, s + w, DOOR, 3.45, -0.35, -0.16, 'kbt'); bar(metal, N, s - w, s + w, 4.35, 7.65, -0.35, -0.16, 'kbt') }
  if (detail) for (const z of [2.0, 2.75, 5.1, 5.9, 6.75]) bar(metal, N, G0, G1, z - 0.05, z + 0.05, -0.35, -0.22, 'klr')
  // glass roofs over the doors, and the doors' frames
  for (const s of [mid, ...deep]) {
    const d0 = s === mid ? -0.1 : -1.2, d1 = 1.5
    bar(teal, N, s - 3.6, s + 3.6, 3.5, 3.7, d0, d1, '')
    for (const o of [-3.3, 3.3]) { const p = N.at(s + o, d1 - 0.25); limb(teal, v(p, FOOT), v(p, 3.52), 0.09, 0.09, 4) }
    if (detail) for (const o of [-2.4, -0.8, 0.8, 2.4]) bar(teal, N, s + o - 0.07, s + o + 0.07, DOOR, 3.4, s === mid ? -0.35 : -2.4, s === mid ? -0.08 : -2.25, 'kbt')
  }
  if (detail) for (const s of deep) for (const z of [4.4, 5.6]) bar(teal, N, s - 4.5, s + 4.5, z - 0.06, z + 0.06, -2.4, -2.28, 'klr')
  // the name
  word('FLUGHAFEN BREMEN', N.frame(mid, 16), 8, 10.93, detail ? 0.92 : 0.95, 14.3, 0.1, detail ? 0.3 : 0.4, false)
  // sunscreen leaning out over the parapet, on struts
  cope(N, -0.1, N.L + 0.1, HWALL)
  const up = (s: number): V3 => { const n = N.N(s); return [-n[0] * 0.45, -n[1] * 0.45, 1] }
  strip(metal, N, 0.3, N.L - 0.3, [0.05, 12.5], [1.45, 13.1], up); strip(dark, N, 0.3, N.L - 0.3, [0.05, 12.44], [1.45, 13.04], (s: number) => flip(up(s)))
  strip(metal, N, 0.3, N.L - 0.3, [1.45, 13.04], [1.45, 13.1], N.N)
  strip(metal, N, 0.3, N.L - 0.3, [0.05, 12.44], [0.05, 12.5], (s: number) => flip(N.N(s)))
  for (const [s, k] of [[0.3, -1], [N.L - 0.3, 1]] as XY[]) { const t = N.T(s); poly(metal, [v(N.at(s, 0.05), 12.44), v(N.at(s, 1.45), 13.04), v(N.at(s, 1.45), 13.1), v(N.at(s, 0.05), 12.5)], [t[0] * k, t[1] * k, 0]) }
  const ns = 60
  if (detail) for (let i = 0; i <= ns; i++) { const s = 1 + ((N.L - 2) * i) / ns; limb(teal, v(N.at(s, -0.05), 12.2), v(N.at(s, 1.3), 13.0), 0.06, 0.05, 3) }

  // ===== the long glass canopy before the front =========================================
  const c0 = 3.5, c1 = N.L - 1.5, D0 = 2.3, D1 = 7.5, BEAM = 3.6
  bar(dark, N, c0, c1, 5.62, 5.7, D0, D1, '')
  bar(teal, N, c0 + 0.1, c1 - 0.1, 5.1, 5.55, BEAM - 0.16, BEAM + 0.16, '')
  const nf = Math.round((c1 - c0) / (detail ? 1.8 : 18))
  for (let i = 0; i <= nf; i++) {
    const s = c0 + 0.3 + ((c1 - c0 - 0.6) * i) / nf, F = N.frame(s, 1), t = detail ? 0.05 : 0.12
    // a fin: deep over the beam, tapering to the street edge, standing up through the glass
    const X = face(F.P(0.5, 0, D0 - 0.1).slice(0, 2) as XY, F.P(0.5, 0, D1 + 0.1).slice(0, 2) as XY)
    plate(teal, X, [[0, 5.5], [1.2, 5.3], [X.L, 5.75], [X.L, 6.0], [0, 5.85]], -t, t, true)
  }
  const np = Math.round((c1 - c0) / (detail ? 7.2 : 22))
  for (let i = 0; i <= np; i++) for (const o of detail ? [-0.35, 0.35] : [0]) { const p = N.at(c0 + 1 + ((c1 - c0 - 2) * i) / np + o, BEAM); limb(teal, v(p, FOOT), v(p, 5.15), detail ? 0.13 : 0.2, detail ? 0.13 : 0.2, detail ? 6 : 4) }

  // ===== west and east ends ================================================================
  const CZ0 = 4.0, CZ1 = 9.7 // the glazed upper floor on the apron
  const corner = 3.2 // it turns both corners by this much
  const row = (n: number, a: number, p: number, w: number, z0: number, z1: number, d = 0.2): Hole[] => Array.from({ length: n }, (_: unknown, i: number): Hole => ({ s0: a + i * p, s1: a + i * p + w, z0, z1, d }))
  const wH: Hole[] = [...row(3, 2.2, 3.5, 2.9, 7.9, 9.4), ...row(3, 2.2, 3.5, 2.9, 4.4, 5.9), ...row(4, 18.6, 2.6, 2.2, 6.9, 8.3), ...row(4, 36.5, 2.6, 2.2, 6.9, 8.3), ...row(3, 44, 6.2, 4.6, 0.4, 3.0, 0.9)]
  const eH: Hole[] = [...row(5, 10.6, 6.45, 5.2, 3.7, 5.1), ...row(2, 11.2, 11.0, 5.4, 0.4, 3.0, 0.5), ...row(2, 30.4, 6.4, 4.0, 0.7, 2.6), ...row(1, 5.4, 1, 1.2, 0.1, 2.4)]
  const ends: [Curve, Hole[], number, number, number][] = [[WW, wH, 0, WW.L - corner, wStep], [E, eH, corner, E.L, eStep]]
  for (const [C, H, a, b, step] of ends) {
    wall(brick, C, a, b, FOOT, WALL, H)
    if (C === WW) wallS(brick, C, 0, step, WALL, HWALL); else wallS(brick, C, step, C.L, WALL, HWALL)
    const g0 = C === WW ? b : 0, g1 = C === WW ? C.L : corner
    wallS(brick, C, g0, g1, FOOT, CZ0); wallS(glass, C, g0, g1, CZ0, CZ1); wallS(metal, C, g0, g1, CZ1, WALL)
    for (const z of detail ? [CZ0, 5.1, 6.2, 7.3, 8.4] : [CZ0, 6.9]) bar(teal, C, g0, g1, z, z + (z === CZ0 ? 0.3 : 0.12), 0, 0.14)
    bar(teal, C, C === WW ? g0 - 0.12 : g1 - 0.12, C === WW ? g0 + 0.12 : g1 + 0.12, CZ0 + 0.3, CZ1, 0, 0.16)
    if (C === WW) { cope(C, -0.1, step, HWALL); cope(C, step, C.L + 0.1, WALL) } else { cope(C, -0.1, step, WALL); cope(C, step, C.L + 0.1, HWALL) }
    if (detail) for (const h of H) if (h.s1 - h.s0 > 2 && h.d < 0.4) for (const t of h.s1 - h.s0 > 4 ? [0.33, 0.66] : [0.5]) bar(metal, C, h.s0 + (h.s1 - h.s0) * t - 0.06, h.s0 + (h.s1 - h.s0) * t + 0.06, h.z0, h.z1, -h.d, -0.08, 'kbt')
  }
  // the round stair tower on the west wall
  lathe(metal, -80.1, 53.9, [[2.0, FOOT], [2.0, 10.2], [0, 10.6]], detail ? 16 : 8, { top: false })
  // the oriels of the east wall: metal boxes that turn out of it
  for (let i = 0; i < 9; i++) {
    const big = i < 5, s = big ? 10.8 + i * 6.45 : 43.3 + (i - 5) * 4.0, w = big ? 5.2 : 3.0, F = E.frame(s + w / 2, w), z0 = 6.0, z1 = 9.0, d = big ? 1.1 : 0.9
    const A: XY[] = [[0, d], [w, 0.12], [w, -0.05], [0, -0.05]], P = (p: XY, z: number): V3 => F.P(p[0], z, p[1])
    for (let k = 0; k < 4; k++) { if (k === 2) continue; const p = A[k], q = A[(k + 1) % 4], n: XY = [q[1] - p[1], p[0] - q[0]]; poly(k === 0 ? metal : glass, [P(p, z0), P(q, z0), P(q, z1), P(p, z1)], [-F.t[0] * n[0] - F.o[0] * n[1], -F.t[1] * n[0] - F.o[1] * n[1], 0]) }
    poly(metal, A.map((p: XY) => P(p, z1)), [0, 0, 1]); poly(metal, A.map((p: XY) => P(p, z0)), [0, 0, -1])
  }
  // the low passage towards the west terminal stops short of it
  {
    const F = face([-83.3, 48.4], [-86.0, 43.7]) // on the west wall, seen from outside
    fbox(brick, F, 0, F.L, FOOT, 3.75, -0.4, 7.6, 'k'); fbox(dark, F, -0.15, F.L + 0.15, 3.75, 4.1, -0.4, 7.75, 'k')
    fbox(glass, F, 0.8, F.L - 0.8, 0.3, 3.0, 7.6, 7.66)
  }

  // ===== apron side ===========================================================================
  const piers = Math.round(S.L / 7.2), pp = S.L / piers, sH: Hole[] = []
  for (let i = 0; i < piers; i++) sH.push({ s0: i * pp + 0.9, s1: (i + 1) * pp - 0.9, z0: 0.5, z1: 3.2, d: 0.6 })
  wall(brick, S, 0, S.L, FOOT, CZ0, sH)
  wallS(glass, S, 0, S.L, CZ0, CZ1); wallS(metal, S, 0, S.L, CZ1, WALL)
  bar(teal, S, 0, S.L, CZ0, CZ0 + 0.3, 0, 0.14)
  for (const z of detail ? [5.1, 6.2, 7.3, 8.4] : [6.9]) bar(teal, S, 0, S.L, z, z + 0.12, 0, 0.14)
  bar(metal, S, 0, S.L, CZ1, CZ1 + 0.35, 0, 0.45, 'k')
  cope(S, -0.1, S.L + 0.1, WALL)
  const feet: XY[] = [[-97.5, 16.8], [-59.5, -5.6], [-6.6, -37.0], [34.6, -78.6], [69.4, -115.0]] // where the bridges meet the wall
  const nv = detail ? piers * 3 : piers
  for (let i = 0; i <= nv; i++) { const s = Math.max(0.12, Math.min(S.L - 0.12, (S.L * i) / nv)), w = i % 3 === 0 || !detail ? 0.12 : 0.05; if (feet.every((p: XY) => Math.abs(S.near(p) - s) > 1.6)) bar(teal, S, s - w, s + w, CZ0 + 0.3, CZ1, 0, 0.18, 'ktb') }
  // glass roofs over the bus gates, between the bridges
  const gates: [XY, XY][] = [[[-88.5, 12.4], [-62.2, -2.9]], [[-50.2, -9.8], [-23.9, -25.2]], [[11.7, -52.0], [19.3, -60.2]], [[38.2, -80.3], [59.0, -102.4]]]
  for (const [a, b] of gates) {
    const s0 = S.near(a), s1 = S.near(b), n = Math.round((s1 - s0) / (detail ? 1.8 : 7.2)), dn = (s: number): V3 => { const o = S.N(s); return [o[0] * 0.15, o[1] * 0.15, 1] }
    strip(dark, S, s0, s1, [0, 3.95], [3.5, 3.5], dn); strip(dark, S, s0, s1, [0, 3.87], [3.5, 3.42], (s: number) => flip(dn(s)))
    for (const [s, k] of [[s0, -1], [s1, 1]] as XY[]) { const t = S.T(s); poly(dark, [v(S.at(s, 0), 3.87), v(S.at(s, 3.5), 3.42), v(S.at(s, 3.5), 3.5), v(S.at(s, 0), 3.95)], [t[0] * k, t[1] * k, 0]) }
    bar(teal, S, s0, s1, 3.36, 3.56, 3.45, 3.6, '')
    for (let i = 0; i <= n; i++) { const s = s0 + 0.1 + ((s1 - s0 - 0.2) * i) / n; limb(teal, v(S.at(s, 0), 3.98), v(S.at(s, 3.5), 3.55), 0.07, 0.07, 3) }
    for (let i = 0; i <= (detail ? 3 : 1); i++) { const p = S.at(s0 + 0.5 + ((s1 - s0 - 1) * i) / (detail ? 3 : 1), 3.3); limb(teal, v(p, FOOT), v(p, 3.45), 0.1, 0.1, 4) }
  }

  // ===== fixed passenger bridges with their stair houses ==========================================
  const bridges: [XY, XY, XY[]][] = [
    [feet[0], [-107.4, -0.2], [[-98.5, -1.2], [-100.5, -4.5], [-104.4, -2.3], [-102.4, 1.1]]],
    [feet[1], [-69.3, -22.3], [[-60.5, -23.3], [-62.4, -26.6], [-66.3, -24.4], [-64.3, -21.1]]],
    [feet[2], [-18.05, -52.85], [[-9.4, -54.7], [-11.7, -57.8], [-15.3, -55.2], [-13.0, -52.0]]],
    [feet[3], [20.75, -91.6], [[28.9, -95.0], [26.1, -97.6], [23.1, -94.4], [25.9, -91.8]]],
    [feet[4], [59.5, -133.0], [[68.1, -136.8], [65.3, -139.5], [62.3, -136.2], [65.1, -133.6]]],
  ]
  const houses: XY[][] = []
  for (const [a, b, h] of bridges) {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], w = 1.3
    const from: XY = [a[0] - t[0] * 0.5, a[1] - t[1] * 0.5], F = face([from[0] - t[1] * -w, from[1] - t[0] * w], [b[0] + t[1] * w, b[1] - t[0] * w])
    // F is the side seen from the west; the bridge lies behind it
    fbox(glass, F, 0, F.L, 4.55, 7.2, -2 * w, 0, 'lrtb')
    fbox(teal, F, 0, F.L, 4.2, 4.55, -2 * w - 0.1, 0.1, 'l'); fbox(metal, F, 0, F.L + 0.3, 7.2, 7.5, -2 * w - 0.25, 0.25, 'l')
    poly(metal, [F.P(F.L, 4.55, 0), F.P(F.L, 4.55, -2 * w), F.P(F.L, 7.2, -2 * w), F.P(F.L, 7.2, 0)], [F.t[0], F.t[1], 0])
    const n = detail ? 9 : 3
    for (const [d0, d1, k] of [[0, 0.1, 'kbt'], [-2 * w - 0.1, -2 * w, 'fbt']] as [number, number, string][]) {
      const sk = d0 === 0 ? 'kbt' : k.replace('f', 'k')
      const G = d0 === 0 ? F : face(F.P(F.L, 0, -2 * w).slice(0, 2) as XY, F.P(0, 0, -2 * w).slice(0, 2) as XY)
      for (let i = 0; i <= n; i++) { const s = 0.7 + ((G.L - 1.4) * i) / n; fbox(teal, G, s - 0.07, s + 0.07, 4.55, 7.2, 0, 0.1, sk) }
      if (detail) for (let i = 0; i < n; i++) { const s0 = 0.77 + ((G.L - 1.4) * i) / n, s1 = 0.63 + ((G.L - 1.4) * (i + 1)) / n, u = i % 2 === 0; plate(teal, G, u ? [[s0, 4.56], [s0 + 0.16, 4.56], [s1, 7.19], [s1 - 0.16, 7.19]] : [[s1 - 0.16, 4.56], [s1, 4.56], [s0 + 0.16, 7.19], [s0, 7.19]], 0, 0.14) }
    }
    // the round head on its column
    lathe(metal, b[0] + t[0] * 0.9, b[1] + t[1] * 0.9, [[1.75, 4.1], [1.75, 7.75], [0, 8.0]], detail ? 14 : 8, { bottom: true, top: false })
    lathe(metal, b[0] + t[0] * 0.9, b[1] + t[1] * 0.9, [[0.55, FOOT], [0.55, 4.15]], detail ? 10 : 6, { top: false })
    // stair house: glass under a roof that falls away from the bridge
    const l1 = Math.hypot(h[2][0] - h[1][0], h[2][1] - h[1][1]), k: XY = [((h[2][0] - h[1][0]) / l1) * 2.35, ((h[2][1] - h[1][1]) / l1) * 2.35]
    const h5: XY[] = [...h, [h[3][0] + k[0], h[3][1] + k[1]], [h[2][0] + k[0], h[2][1] + k[1]]]
    houses.push(h5)
  }
  for (const h6 of houses) {
    const h: XY[] = [h6[0], h6[1], h6[2], h6[5], h6[4], h6[3]]
    const H = orient(h, true), mids = [(h[0][0] + h[1][0] + h[3][0] + h[4][0]) / 4, (h[0][1] + h[1][1] + h[3][1] + h[4][1]) / 4]
    const zr = (p: XY) => (p === h[0] || p === h[1] ? 5.1 : 6.7)
    H.forEach((p: XY, i: number) => {
      const q = H[(i + 1) % 6], out: V3 = [(p[0] + q[0]) / 2 - mids[0], (p[1] + q[1]) / 2 - mids[1], 0], f = face(p, q)
      poly(glass, [v(p, FOOT), v(q, FOOT), v(q, zr(q)), v(p, zr(p))], out)
      if ([h[3], h[4]].includes(p) && [h[3], h[4]].includes(q)) return // the end inside the bridge
      for (const s of detail ? [0.08, f.L / 2, f.L - 0.08] : []) fbox(teal, f, s - 0.07, s + 0.07, FOOT, zr(p) + ((zr(q) - zr(p)) * s) / f.L, 0, 0.08, 'kt')
      if (detail) for (const z of [0.9, 2.3, 3.7]) fbox(teal, f, 0.15, f.L - 0.15, z, z + 0.12, 0, 0.07, 'klr')
    })
    const G = H.map((p: XY): XY => [p[0] + Math.sign(p[0] - mids[0]) * 0.12, p[1] + Math.sign(p[1] - mids[1]) * 0.12]), zg = (i: number) => zr(H[i])
    // two planes: the slope, and the level part beside the bridge
    const i0 = H.indexOf(h[0]), at = (n: number) => (i0 + (H[(i0 + 1) % 6] === h[1] ? n : 6 - n)) % 6
    for (const Q of [[0, 1, 2, 5], [2, 3, 4, 5]]) { const c = Q.map(at); poly(metal, c.map((i: number) => v(G[i], zg(i) + 0.2)), [0, 0, 1]); poly(metal, c.map((i: number) => v(G[i], zg(i))), [0, 0, -1]) }
    G.forEach((p: XY, i: number) => { const j = (i + 1) % 6, q = G[j]; poly(metal, [v(p, zg(i)), v(q, zg(j)), v(q, zg(j) + 0.2), v(p, zg(i) + 0.2)], [(p[0] + q[0]) / 2 - mids[0], (p[1] + q[1]) / 2 - mids[1], 0]) })
  }

  // ===== roofs ====================================================================================
  const inner = HALL.map((_: XY, i: number): XY => K.at(i === HALL.length - 1 ? K.L : K.cuts(0, K.L)[i], -5.9)) // north of the skylight, west to east
  const wTop = WW.at(wStep, 0), eTop = E.at(eStep, 0), last = inner[inner.length - 1], turn: XY = [last[0] + 1.6, last[1] - 1.7]
  const step: XY[] = [wTop, ...inner.slice(1), turn, eTop]
  plane(sedum, [...step, ...FRONT], HIGH)
  const mainRing: XY[] = [...step.slice().reverse(), ...SOUTH.slice(0)].filter((p: XY, i: number, a: XY[]) => i === 0 || Math.hypot(p[0] - a[i - 1][0], p[1] - a[i - 1][1]) > 1e-6)
  plane(sedum, mainRing, ROOF)
  { // the step between the two roofs
    const Q = curve(step)
    wallS(brick, Q, 0, Q.L, ROOF, HWALL); bar(metal, Q, 0.1, Q.L - 0.1, HWALL - 0.35, HWALL + 0.06, -0.3, 0.1, '')
  }
  // walk along the apron edge, the wooden deck and the paved terrace of the viewing area
  const w0 = S.near([-41.0, -16.0]), w1 = S.near([8.0, -49.2]), w2 = S.near([61.0, -105.5])
  const slab = (s0: number, s1: number, d0: number, d1: number, z: number) => bar(dark, S, s0, s1, ROOF, z, d0, d1, 'b')
  slab(0.6, w0, -2.6, -0.5, ROOF + 0.08); slab(w0, w1, -8.0, -0.5, ROOF + 0.16); slab(w1, w2, -7.2, -0.5, ROOF + 0.08)
  {
    const pave: XY[] = [S.at(w1, -7.2), S.at(w1 + 22, -7.2), [24.9, -57.0], [38.0, -43.9], [27.2, -33.3], [17.4, -34.6]]
    const z = ROOF + 0.12, ring = orient(pave, true); plane(dark, ring, z)
    ring.forEach((p: XY, i: number) => { const q = ring[(i + 1) % ring.length], f = face(p, q); poly(dark, [v(p, ROOF), v(q, ROOF), v(q, z), v(p, z)], f.N) })
  }
  if (detail) { // railing and lamp posts of the terrace
    bar(teal, S, w0, w2, 11.95, 12.05, -0.75, -0.63, '')
    const n = Math.round((w2 - w0) / 2.4)
    for (let i = 0; i <= n; i++) { const s = w0 + 0.1 + ((w2 - w0 - 0.2) * i) / n; bar(teal, S, s - 0.04, s + 0.04, ROOF, 11.95, -0.73, -0.65, 'bt') }
    for (let i = 0; i < 12; i++) { const p = S.at(10 + (i * (w2 - 14)) / 11, -3.2); limb(teal, v(p, ROOF), v(p, 15.4), 0.08, 0.05, 4); lathe(teal, p[0], p[1], [[0.28, 15.4], [0.2, 15.6]], 6, { bottom: true, flat: true }) }
  }

  // ----- the saw-tooth skylight over the hall -------------------------------------------------------
  {
    const n = detail ? 69 : 24, p = K.L / n, A = -5.55, B = 6.4, V = 12.65, T = 14.3, rise = 0.72
    const tn = (s: number, k: number): V3 => { const t = K.T(s); return [t[0] * k, t[1] * k, 0.6] }
    for (const [s, k] of [[0, -1], [K.L, 1]] as XY[]) { const t = K.T(s); poly(metal, [v(K.at(s, A), ROOF), v(K.at(s, B), ROOF), v(K.at(s, B), V), v(K.at(s, A), V)], [t[0] * k, t[1] * k, 0]) }
    for (let i = 0; i < n; i++) {
      const s0 = i * p, s1 = s0 + p * rise, s2 = s0 + p, y = (f: number) => V + (T - V) * f
      const q = (part: Part, f0: number, f1: number, d0: number, d1: number) => { const a = s0 + (s1 - s0) * f0, b = s0 + (s1 - s0) * f1; poly(part, [v(K.at(a, d0), y(f0)), v(K.at(a, d1), y(f0)), v(K.at(b, d1), y(f1)), v(K.at(b, d0), y(f1))], tn((s0 + s1) / 2, -1)) }
      if (detail) { // frame and pane share their edges: the bent teeth are not flat
        q(metal, 0, 0.08, A, B); q(metal, 0.86, 1, A, B); q(metal, 0.08, 0.86, A, A + 0.8); q(metal, 0.08, 0.86, B - 1.0, B); q(glass, 0.08, 0.86, A + 0.8, B - 1.0)
      } else { q(metal, 0, 0.1, A, B); q(glass, 0.1, 0.84, A, B); q(metal, 0.84, 1, A, B) }
      poly(metal, [v(K.at(s1, A), T), v(K.at(s1, B), T), v(K.at(s2, B), V), v(K.at(s2, A), V)], tn((s1 + s2) / 2, 1))
      // the side walls run straight from tooth to tooth, as the teeth do, so that no slit opens at the bends
      for (const [d, k] of [[B, 1], [A, -1]] as XY[]) {
        const o = K.N((s0 + s2) / 2), n: V3 = [o[0] * k, o[1] * k, 0], a = K.at(s0, d), b = K.at(s2, d)
        poly(metal, [v(a, V), v(b, V), v(K.at(s1, d), T)], n); poly(metal, [v(a, ROOF), v(b, ROOF), v(b, V), v(a, V)], n)
      }
    }
  }

  // ----- the two barrel roofs, and the lower link between them -----------------------------------------
  const EAVE = 13.75, CROWN = 15.95
  /** A vaulted hall between two lines of matching points (south and north edges, west to east). */
  function barrel(so: XY[], no: XY[]) {
    const n = detail ? 10 : 6, k = so.length - 1, mix = (i: number, f: number): XY => [so[i][0] + (no[i][0] - so[i][0]) * f, so[i][1] + (no[i][1] - so[i][1]) * f]
    const z = (f: number) => EAVE + (CROWN - EAVE) * (1 - (2 * f - 1) ** 2), LOW = EAVE - 0.3
    for (let i = 0; i < k; i++) {
      for (let j = 0; j < n; j++) poly(metal, [v(mix(i, j / n), z(j / n)), v(mix(i + 1, j / n), z(j / n)), v(mix(i + 1, (j + 1) / n), z((j + 1) / n)), v(mix(i, (j + 1) / n), z((j + 1) / n))], [0, 0, 1])
      for (const [a, b] of [[so[i], so[i + 1]], [no[i + 1], no[i]]] as [XY, XY][]) { const f = face(a, b); fbox(metal, f, 0, f.L, LOW, EAVE, 0, 0, 'klrtb') }
      poly(metal, [v(so[i], LOW), v(so[i + 1], LOW), v(no[i + 1], LOW), v(no[i], LOW)], [0, 0, -1])
    }
    for (const [i, a, b] of [[0, no[0], so[0]], [k, so[k], no[k]]] as [number, XY, XY][]) {
      const f = face(a, b), pts: V3[] = [v(so[i], LOW), v(no[i], LOW)]
      for (let j = n; j >= 0; j--) pts.push(v(mix(i, j / n), z(j / n)))
      poly(metal, pts, f.N)
    }
    // the walls stand back under the eaves
    const E0 = 0.45, along = (i: number, f: number, e: number): XY => { const p = mix(i, f), q = mix(e < 0 ? 1 : k - 1, f), l = Math.hypot(q[0] - p[0], q[1] - p[1]), m = i === 0 || i === k ? E0 / l : 0; return [p[0] + (q[0] - p[0]) * m, p[1] + (q[1] - p[1]) * m] }
    const wd = Math.hypot(no[0][0] - so[0][0], no[0][1] - so[0][1]), g = E0 / wd
    const sw = so.map((_: XY, i: number) => along(i, g, i === 0 ? -1 : 1)), nw = no.map((_: XY, i: number) => along(i, 1 - g, i === 0 ? -1 : 1))
    const ring = [...sw, ...nw.slice().reverse()]
    ring.forEach((p: XY, i: number) => { const f = face(p, ring[(i + 1) % ring.length]); fbox(metal, f, 0, f.L, ROOF, LOW, 0, 0, 'klrtb') })
    return { south: curve(sw), west: face(nw[0], sw[0]), east: face(sw[k], nw[k]) }
  }
  const bw = barrel([[-83.3, 36.1], [-40.0, 11.8]], [[-74.0, 52.5], [-30.8, 28.1]])
  const be = barrel([[-6.3, -8.2], [3.2, -14.2], [12.3, -21.0], [26.7, -34.1], [37.3, -45.3], [72.5, -82.7], [86.4, -97.2]], [[2.8, 7.4], [13.0, 1.4], [22.0, -5.7], [39.1, -20.6], [50.7, -32.8], [86.1, -70.0], [99.9, -84.6]])
  const doorsOn = (C: Curve, a: number, b: number, pitch: number) => { const n = Math.round((b - a) / pitch); for (let i = 0; i < n; i++) { const s = a + ((b - a) * (i + 0.5)) / n; bar(dark, C, s - 1.3, s + 1.3, ROOF, 13.1, 0, 0.07, 'kb'); if (detail) for (const o of [-3.6, -2.4, 2.4, 3.6]) bar(dark, C, s + o - 0.03, s + o + 0.03, ROOF, 13.4, 0, 0.07, 'kbt') } }
  doorsOn(bw.south, 1, bw.south.L - 1, 9.6)
  bar(glass, be.south, 1.5, 44, ROOF, 13.0, 0, 0.08, 'kb')
  if (detail) for (let s = 3.6; s < 43; s += 2.1) bar(metal, be.south, s - 0.09, s + 0.09, ROOF, 13.0, 0.08, 0.16, 'kb')
  for (const f of [bw.west, be.west]) { const c = f.L / 2; fbox(dark, f, c - 3, c + 3, ROOF, 13.0, 0, 0.08, 'kb'); if (detail) for (const o of [-1.5, 0, 1.5]) fbox(metal, f, c + o - 0.05, c + o + 0.05, ROOF, 12.95, 0.08, 0.13, 'kb') }
  { // link: flat roof, north edge hidden behind the skylight
    const pts: XY[] = [[-35.4, 20.9], [-1.4, 0.4], [2.2, 6.6], [-31.7, 27.0]]
    pts.forEach((p: XY, i: number) => { const f = face(p, pts[(i + 1) % 4]); fbox(metal, f, 0, f.L, ROOF, 13.3, 0, 0, 'klrtb') })
    plane(metal, pts, 13.3)
  }

  // ----- the tall hall on the terrace --------------------------------------------------------------------
  {
    const pts: XY[] = [[24.6, -57.2], [60.7, -95.2], [75.4, -80.0], [40.0, -42.8]], C = pts.map((p: XY, i: number) => face(p, pts[(i + 1) % 4]))
    plane(sedum, pts, BOX - 0.2)
    C.forEach((f: ReturnType<typeof face>, i: number) => {
      fbox(teal, f, 0, f.L, ROOF, BOX, 0, 0, 'klrtb'); fbox(metal, f, -0.1, f.L + 0.1, BOX - 0.4, BOX + 0.1, -0.4, 0.1, 'lr')
      if (i === 0 && detail) for (let s = 3.2; s < f.L - 1; s += 6.6) fbox(dark, f, s, s + 0.12, ROOF, BOX - 0.4, 0, 0.1, 'kbt')
      if (detail) for (let z = 12.4; z < 18.8; z += 1.1) fbox(dark, f, 0, f.L, z, z + 0.07, 0, 0.07, 'klr')
      if (i === 1) { fbox(glass, f, 5.4, 13.4, 16.2, 17.1, 0, 0.12); fbox(glass, f, 5.4, 11.8, 13.7, 14.5, 0, 0.12); fbox(glass, f, 15.6, 17.6, ROOF, 12.8, 0, 0.12, 'kb') }
      if (i === 3) for (const s of [3.5, 7.0, 10.5, 14.0]) fbox(glass, f, s, s + 1.6, 12.6, 14.6, 0, 0.12)
    })
  }
  // ----- the lounge on the south-east corner ----------------------------------------------------------------
  {
    const pts: XY[] = [[62.2, -105.9], [72.9, -117.4], [85.9, -105.0], [75.4, -93.5]], c: XY = [74.1, -105.45]
    const to = (k: number) => pts.map((p: XY): XY => [c[0] + (p[0] - c[0]) * k, c[1] + (p[1] - c[1]) * k])
    const body = to(0.88), roof = to(1.0)
    body.forEach((p: XY, i: number) => {
      const f = face(p, body[(i + 1) % 4]); fbox(metal, f, 0, f.L, ROOF, 11.5, 0, 0, 'klrtb'); fbox(glass, f, 0, f.L, 11.5, 13.6, 0, 0, 'klrtb')
      const n = detail ? 6 : 3; for (let k = 0; k <= n; k++) { const s = 0.1 + ((f.L - 0.2) * k) / n; fbox(metal, f, s - 0.08, s + 0.08, 11.5, 13.6, 0, 0.1, 'kbt') }
      const g = face(roof[i], roof[(i + 1) % 4]); fbox(metal, g, 0, g.L, 13.6, 14.3, 0, 0, 'klrtb')
    })
    plane(metal, roof, 13.6, -1)
    const ins = to(0.82); plane(sedum, ins, 14.2)
    roof.forEach((p: XY, i: number) => { const j = (i + 1) % 4; poly(metal, [v(p, 14.3), v(roof[j], 14.3), v(ins[j], 14.2), v(ins[i], 14.2)], [0, 0, 1]) })
  }

  // ----- rooflights and the letters over the apron --------------------------------------------------------------
  const ax: XY = [0.503, 0.864], ay: XY = [0.864, -0.503]
  for (const [x, y] of [[-84.3, 26.6], [-73.6, 20.3], [-62.7, 13.9], [-51.9, 7.6], [-40.6, 1.1], [-29.9, -5.1], [-18.7, -11.5]] as XY[]) {
    const at = (a: number, b: number): XY => [x + ax[0] * a + ay[0] * b, y + ax[1] * a + ay[1] * b], r = [at(-5, -1.1), at(-5, 1.1), at(5, 1.1), at(5, -1.1)]
    const cw = orient(r, true); cw.forEach((p: XY, i: number) => { const f = face(p, cw[(i + 1) % 4]); fbox(metal, f, 0, f.L, ROOF, 11.15, 0, 0, 'klrtb') })
    const t0 = v(at(-4.6, 0), 12.0), t1 = v(at(4.6, 0), 12.0), n: V3 = [ay[0], ay[1], 1]
    poly(glass, [v(r[1], 11.15), v(r[2], 11.15), t1, t0], n); poly(glass, [v(r[0], 11.15), v(r[3], 11.15), t1, t0], [-n[0], -n[1], 1])
    poly(metal, [v(r[0], 11.15), v(r[1], 11.15), t0], [-ax[0], -ax[1], 0.3]); poly(metal, [v(r[2], 11.15), v(r[3], 11.15), t1], [ax[0], ax[1], 0.3])
    if (detail) for (const a of [-2.4, 0, 2.4]) for (const b of [-1, 1]) limb(metal, v(at(a, b * 1.05), 11.2), v(at(a, 0), 12.02), 0.06, 0.06, 3)
  }
  { // the long bent rooflight
    const C = curve([[-7.3, -18.0], [3.6, -25.4], [13.7, -33.5]])
    bar(metal, C, 0, C.L, ROOF, 11.1, -0.9, 0.9, 'b')
    const o = (k: number) => (s: number): V3 => { const n = C.N(s); return [n[0] * k, n[1] * k, 1] }
    strip(glass, C, 0.1, C.L - 0.1, [0.85, 11.1], [0, 11.9], o(1)); strip(glass, C, 0.1, C.L - 0.1, [-0.85, 11.1], [0, 11.9], o(-1))
    for (const [s, k] of [[0.1, -1], [C.L - 0.1, 1]] as XY[]) { const t = C.T(s); poly(metal, [v(C.at(s, -0.85), 11.1), v(C.at(s, 0.85), 11.1), v(C.at(s, 0), 11.9)], [t[0] * k, t[1] * k, 0]) }
  }
  {
    const s = S.near([-76.0, 4.4]), F = S.frame(s, 20)
    word('BREMEN', F, 10, 11.75, 1.55, 15.5, -4.3, -4.12, true)
    if (detail) { fbox(teal, F, 2, 18, 11.63, 11.75, -4.3, -4.12, ''); for (let i = 0; i < 6; i++) { const p = F.P(3 + i * 2.8, 0, -4.21); limb(teal, [p[0], p[1], ROOF], [p[0], p[1], 11.65], 0.06, 0.06, 4) } }
    else { fbox(teal, F, 2, 18, ROOF, 11.72, -4.3, -4.12, 'b') }
  }
  if (detail) { // flues and aerials that show in the photos
    for (const [x, y] of [[1.6, -3.3], [36.3, -31.5], [36.9, -32.2], [55.6, -52.0], [56.3, -52.7], [81.4, -79.2], [82.6, -78.0]] as XY[]) lathe(metal, x, y, [[0.38, 15.0], [0.38, 17.2], [0, 17.4]], 8, { top: false })
    for (const f of [0.12, 0.3, 0.47, 0.64, 0.8]) { const x = -80.6 + 43.3 * f, y = 40.8 - 24.3 * f; limb(teal, [x, y, 14.8], [x, y, 18.2], 0.06, 0.04, 3) }
    for (const [x, y] of [[-13.0, 43.5], [44.0, 1.0], [66.0, -20.5], [67.2, -21.6], [68.4, -22.8], [108.0, -66.5], [109.4, -65.2]] as XY[]) lathe(metal, x, y, [[0.55, HIGH], [0.55, HIGH + 0.3], [0, HIGH + 0.6]], 8, { top: false })
  }

  for (const p of [brick, sedum, metal, glass, teal, dark]) for (let k = 1; k < p.pos.length; k += 3) p.pos[k] += LIFT
  const M = (part: Part, material: MaterialSpec) => ({ part, material })
  return [
    M(brick, finish('violet-brick', 0x766868)), M(sedum, finish('planted-roof', 0x74715d)), M(metal, finish('light-metal', 0xc9cdce)),
    M(glass, { name: 'window', color: 0x5a7180, roughness: 0.35 }), M(teal, finish('green-steel', 0x4e706d)), M(dark, finish('grey-deck', 0x6f7679)),
  ]
}
if (import.meta.main) await save('bremen-flughafen-terminal', build)
