/**
 * Darwineum, Zoo Rostock (Barnstorfer Ring 2, in the Barnstorfer Wald):
 * original procedural geometry, CC0-1.0, no textures.
 * bun generators/rostock-darwineum.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/rostock-darwineum.glb, the low model;
 * - models/rostock-darwineum.detail.glb: rounder foil cushions and the full
 *   frames of their vent flaps, all sixteen panes of the entrance front and
 *   the canopy over its doors, the smaller ducts and fans on the roofs.
 *
 * Map frame: x east, y north, z up, metres, bearing 0 (every wall runs
 * east-west or north-south, to 0.1 degrees). Anchor = the centroid of the
 * OSM outline way/177828402, lng 12.0775067, lat 54.0790955. z = 0 is the
 * ground under the building; the site is flat (the bare-earth model varies
 * by 0.3 m round the outline), so elevation 0.
 *
 * One building: the exhibition and animal house opened on 7 September 2012,
 * everything under one roof and meeting above ground: the low west block of
 * the evolution exhibition, the Tropenhalle (the great-ape house) in the
 * middle, the service strip along its north side, and the round east wing
 * (the "Rotunde", foyer and entrance). The round pavilion in the enclosure
 * (way/177828401), the wooden hut (way/177828403) and the carport roof north
 * of the service road (way/1340800112) stand apart and are left out.
 *
 * Identity, in order: the long tan Tropenhalle with its pale roof of
 * foil cushions, two shallow slopes meeting in a rounded crown that shows as a hump on the
 * gable ends; the big DARWiNEUM letters on the curved wall of the drum,
 * which is how people know it, their stroke growing from a thin D to the
 * heaviest i and N and dropping back to a thin EUM; the drum itself, with
 * the taller screen wall that carries the letters round its east side; the
 * entrance front beside it, 20 m of glass under a band of light timber; the
 * free wall with the painted trees and orang-utans running east from its
 * corner; the long low west block.
 *
 * Evidence
 *  - OSM (© OpenStreetMap contributors, ODbL): the outline way/177828402
 *    (building, name Darwineum, height 8, wikidata Q18019233), its parts
 *    way/177828400 (Tropenhalle, height 20, roof gabled, roof:height 3,
 *    glass roof), way/599434003 (the east wing, 6 m) and way/599434004 (the
 *    raised part of the west block, 10 m).
 *  - Surface model and bare earth, 1 m: © GeoBasis-DE/M-V 2024, DOM1 (WCS
 *    https://www.geodaten-mv.de/dienste/dom_wcs) and DGM (WCS
 *    https://www.geodaten-mv.de/dienste/dgm_wcs). Over the ground: the
 *    Tropenhalle's eaves 13.8 to 14.1 and its crown 17.3 to 17.5 at y = -3
 *    (OSM's 20 m is too high); the drum's roof 6.1, its rim 6.4; the
 *    entrance front 7.4 to 7.8; the service strip 7.1 to 7.3; the west block
 *    4.0 to 4.3 and its raised part 6.1 to 6.4 (OSM's 10 m is too high); the
 *    glass-roofed walks 2.7 to 3.0; the painted wall 5.7 to 5.9.
 *  - Orthophoto: © GeoBasis-DE/M-V 2024, 20 cm DOP (WMS
 *    https://www.geodaten-mv.de/dienste/adv_dop), turned by the 2.36 degrees
 *    between grid and true north (all walls then run square, the north wall in
 *    one straight line) and shifted by (0.9, -5.0) m onto the surface model
 *    and OSM, which agree with each other. The whole plan is read from it: the
 *    hall; the drum, the screen wall and the notch as fitted circles (9 to 15
 *    points, 0.1 to 0.2 m residual); the west block, its raised L and the two
 *    walks. So are the roof's lines: 22 foil cushions across the hall from
 *    eave to eave, three 2.5 m wide at each end and sixteen of 3.75 m between;
 *    a thin ridge line; nine vent flaps on each side of it, 4.6 m deep, in
 *    every other cushion and staggered north against south, four a side
 *    standing open; the pale copings round every flat roof and across the
 *    service strip; every rooflight, air handler and duct.
 *  - Photos (Wikimedia Commons, licences checked with the Commons API):
 *    Zoo Rostock, "Darwineum Außen 16.08.13 Gohlke 02.jpg", 2013, CC BY-SA 3.0,
 *      https://commons.wikimedia.org/wiki/File:Darwineum_Au%C3%9Fen_16.08.13_Gohlke_02.jpg
 *      (from the east: the letters, traced from the full 4,716 px file; the
 *      screen wall's end and the lower wall beside it; the entrance's panes
 *      and timber band; the painted wall, which stands free of the front);
 *    Geoprofi Lars, "2017-05-26 Zoo Rostock 11.jpg", CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:2017-05-26_Zoo_Rostock_11.jpg
 *      (from the east: the drum, the hall's gable and crown behind it,
 *      the entrance with its door canopy, the info panels, the mural
 *      wall; matched with an eye-level render from (115, 0));
 *    Jed, "Rostock Zoo - 14.JPG", 2013, CC BY-SA 3.0 de,
 *      https://commons.wikimedia.org/wiki/File:Rostock_Zoo_-_14.JPG
 *      (from the east: the hall's east gable, straight slopes meeting in a
 *      rounded crown, its grey coping; the drum's coping);
 *    Kerstin Breitlow, "Rostocker Zoo - Darwineum - geo.hlipp.de -
 *      28403.jpg", CC BY-SA 2.0,
 *      https://commons.wikimedia.org/wiki/File:Rostocker_Zoo_-_Darwineum_-_geo.hlipp.de_-_28403.jpg
 *      (the letters' height on the wall: cap top a cap height under the
 *      wall's top);
 *    Geoprofi Lars, "02 Darwineum.jpg", CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:02_Darwineum.jpg
 *      (from the ape enclosure, south-west: the hall's south wall, tan, and
 *      the tall glazed bay at its west end).
 *  - Published: de.wikipedia.org/wiki/Darwineum (opened 7 September 2012;
 *    the Tropenhalle 4,000 m2).
 *
 * The letters, measured: each one's outline in units of its own cap height,
 * laid back over the photo to check. Stem widths as a share of the cap height:
 * D 0.17, A 0.20, R 0.29, W 0.33, i 0.40, N 0.37, E 0.15, U 0.13, M 0.12; the
 * caps are all one height, the i's dot stands 1.56 caps high, the word is 9.8
 * caps long. One red throughout: the darker DARWiN in Gohlke 02 is the shade of
 * a tree (its own sunlit patches are the same red as EUM, and Zoo Rostock 11
 * shows one colour). The word's place and size come from fitting a camera to
 * Zoo Rostock 14, Zoo Rostock 11 and Gohlke 02 at once (wall ends, hall
 * corners, word ends): 1.2 to 1.4 m caps, 1.3 drawn, the word 12.7 m long,
 * its cap top one cap under the wall's top.
 *
 * Other numbers from the photos: the screen wall half a metre over the wall
 * in the notch; the front's glazing to 5.2 m; the glazed bay on the hall's
 * south wall (8 m wide, 1.5 to 11 m). Estimated: how far the foil bulges
 * (0.75 m) and the open flaps stand up (0.6 m), the heights of rooflights
 * and ducts (0.5 to 1.6 m), the walks' walls, the info panels' outline.
 *
 * Doubts: no licensed photo shows the north and west faces or the west
 * block's south face, so they are plain tan render; the hall's south wall
 * is known only from one photo, at its west end. No night photo: the
 * letters are not drawn lit. The foil roof is drawn opaque and pale, and
 * the copings, ducts and rooflights share its finish, to keep to six
 * materials. The grass berm in front of the drum is ground and not drawn,
 * nor is the painting on the free wall. The orthophoto and OSM differ by 5 m
 * north to south; the model follows OSM and the surface model.
 * Look-only, not used for shape: "Tropenhalle 16.08.13 Gohlke 03.jpg"
 * (licence "Attribution", not an open licence listed in docs/evidence.md;
 * an interior view).
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { saveLods } from './rostock-rathaus'
import { faceBox, panel, poly, prism, rect, type Face, type Mat, type XY } from './rostock-steintor'

// ---------------------------------------------------------------- kit

/** Signed area of a ring (positive = counter-clockwise from above). */
const area = (r: XY[]) => r.reduce((s, [x, y], i) => { const [u, v] = r[(i + 1) % r.length]; return s + x * v - u * y }, 0) / 2

/** Triangulate a simple polygon (any winding) by ear clipping. */
function earcut(ring: XY[]): [XY, XY, XY][] {
  const r = area(ring) < 0 ? [...ring].reverse() : [...ring]
  const out: [XY, XY, XY][] = []
  const cr = (a: XY, b: XY, c: XY) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  const inside = (p: XY, a: XY, b: XY, c: XY) => cr(a, b, p) > 1e-9 && cr(b, c, p) > 1e-9 && cr(c, a, p) > 1e-9
  let guard = 0
  while (r.length > 3 && guard++ < 10000) {
    let cut = false
    for (let i = 0; i < r.length; i++) {
      const a = r[(i + r.length - 1) % r.length], b = r[i], c = r[(i + 1) % r.length]
      if (cr(a, b, c) <= 1e-9) continue
      if (r.some((p) => p !== a && p !== b && p !== c && inside(p, a, b, c))) continue
      out.push([a, b, c]); r.splice(i, 1); cut = true; break
    }
    if (!cut) break
  }
  if (r.length === 3) out.push([r[0], r[1], r[2]])
  return out
}
/** A flat cap over any simple polygon at z, facing up (or down). */
function cap(p: Part, ring: XY[], z: number, up = true) {
  for (const [a, b, c] of earcut(ring)) {
    if (up) poly(p, [[a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z]], [0, 0, 1])
    else poly(p, [[a[0], a[1], z], [c[0], c[1], z], [b[0], b[1], z]], [0, 0, -1])
  }
}
/** Walls round any simple ring, outward, from z0 to z1. */
function walls(p: Part, ring: XY[], z0: number, z1: number) {
  const r = area(ring) < 0 ? [...ring].reverse() : ring
  prism(p, r, z0, z1, false)
}
/**
 * A parapet coping along a wall line (outward side on the right of travel): `out` proud of the wall, `inn`
 * wide behind it, from z0 to z1, its top, both sides and (open lines) its ends.
 */
function coping(p: Part, line: XY[], closed: boolean, z0: number, z1: number, out = 0.07, inn = 0.42) {
  const n = line.length
  const at = (i: number, d: number): XY => {
    const q = line[i], a = line[(i + n - 1) % n], b = line[(i + 1) % n]
    const e1 = norm([q[0] - a[0], q[1] - a[1]]), e2 = norm([b[0] - q[0], b[1] - q[1]])
    const n1: XY = !closed && i === 0 ? [e2[1], -e2[0]] : [e1[1], -e1[0]], n2: XY = !closed && i === n - 1 ? n1 : [e2[1], -e2[0]]
    const m = norm([n1[0] + n2[0], n1[1] + n2[1]]), k = d / Math.max(0.35, m[0] * n1[0] + m[1] * n1[1])
    return [q[0] + m[0] * k, q[1] + m[1] * k]
  }
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const j = (i + 1) % n, A = at(i, out), B = at(j, out), C = at(j, -inn), D = at(i, -inn)
    const e = norm([B[0] - A[0], B[1] - A[1]]), N: V3 = [e[1], -e[0], 0], M: V3 = [-e[1], e[0], 0]
    poly(p, [[...A, z0], [...B, z0], [...B, z1], [...A, z1]], N)
    poly(p, [[...C, z0 - 0.15], [...D, z0 - 0.15], [...D, z1], [...C, z1]], M)
    poly(p, [[...A, z1], [...B, z1], [...C, z1], [...D, z1]], [0, 0, 1])
    poly(p, [[...D, z0], [...C, z0], [...B, z0], [...A, z0]], [0, 0, -1])
  }
  if (!closed) for (const [i, g] of [[0, -1], [n - 1, 1]]) {
    const A = at(i, out), D = at(i, -inn), e = norm([A[0] - D[0], A[1] - D[1]]), t: V3 = [-e[1] * g, e[0] * g, 0]
    const q: V3[] = [[...A, z0], [...D, z0 - 0.15], [...D, z1], [...A, z1]]
    poly(p, g > 0 ? q : [...q].reverse(), t)
  }
}
/** A flat-roofed block: walls, a roof sunk 0.3 m behind the parapet, the pale coping along `rim` (default: all round). */
function block(wall: Part, roof: Part, pale: Part, ring: XY[], z0: number, z1: number, rim?: XY[]) {
  prism(wall, ring, z0, z1 - 0.2, false)
  cap(roof, ring, z1 - 0.3)
  coping(pale, rim ?? ring, !rim, z1 - 0.2, z1)
}
/** Offset a counter-clockwise ring outward by d (mitred). */
function outset(r: XY[], d: number): XY[] {
  const n = r.length
  return r.map((p, i) => {
    const a = r[(i + n - 1) % n], b = r[(i + 1) % n]
    const e1 = norm([p[0] - a[0], p[1] - a[1]]), e2 = norm([b[0] - p[0], b[1] - p[1]])
    const n1: XY = [e1[1], -e1[0]], n2: XY = [e2[1], -e2[0]]
    const m = norm([n1[0] + n2[0], n1[1] + n2[1]])
    const k = d / Math.max(0.3, m[0] * n1[0] + m[1] * n1[1])
    return [p[0] + m[0] * k, p[1] + m[1] * k] as XY
  })
}
const norm = (v: XY): XY => { const l = Math.hypot(v[0], v[1]) || 1; return [v[0] / l, v[1] / l] }
/** The face of wall a→b of a counter-clockwise ring (outward normal), u from a. */
function faceOf(a: XY, b: XY): { f: Face; L: number } {
  const d = norm([b[0] - a[0], b[1] - a[1]])
  return { f: { o: [a[0], a[1], 0], U: [d[0], d[1], 0], n: [d[1], -d[0], 0] }, L: Math.hypot(b[0] - a[0], b[1] - a[1]) }
}

// ---------------------------------------------------------------- the plan
// Read off the orthophoto turned upright (grid north lies 2.36 degrees west of true north), in metres from its
// centre, then moved by (+0.9, -5.0): the orthophoto sits that far from the surface model and OSM, which agree.
const at = (x: number, y: number): XY => [x + 0.9, y - 5.0]
const N = 27.4 // the straight north wall of the whole building

// The Tropenhalle
const HX0 = -39.5, HX1 = 36.4, HY0 = -25.5, HY1 = 19.7, HYC = -3
const EAVE = 13.7, CROWN = 17.0, PAR = 0.35
/** The roof's height at y: straight slopes to a round crown 6 m either side of y = -3 (DOM, photo). */
function roofZ(y: number) {
  const d = Math.abs(y - HYC), half = (HY1 - HY0) / 2, a = 6, k = (CROWN - EAVE) / (half - a / 2)
  if (d >= a) return EAVE + (half - Math.min(d, half)) * k
  const zs = EAVE + (half - a) * k, t = d / a
  return zs + (CROWN - zs) * (1 - t * t)
}
const ROOF_YS = [HY0, -16, -9, -7.6, -5.3, HYC, -0.7, 1.7, 3, 11, HY1]
/** The edges of the 22 foil cushions along the hall: three narrow (2.5 m), sixteen wide (3.75 m), three narrow. */
const CUSHIONS = [HX0 + 0.35, -36.6, -34.05, ...Array.from({ length: 17 }, (_, i) => -31.5 + 3.75 * i), 31.0, 33.5, HX1 - 0.35]
/** The vent flaps at the crown, by cushion: [cushion, side (+1 north), lifted]. */
const FLAPS: [number, 1 | -1, boolean][] = [
  [2, 1, false], [4, 1, false], [6, 1, true], [8, 1, true], [10, 1, false], [12, 1, true], [14, 1, true], [16, 1, false], [18, 1, false],
  [3, -1, false], [5, -1, true], [7, -1, true], [9, -1, false], [11, -1, true], [13, -1, true], [15, -1, false], [17, -1, false], [19, -1, false],
]

// The east wing: the round drum, the taller screen wall that carries the letters round its east side, the
// lower wall in the notch beside the entrance (three fitted circles), the entrance front.
const DEG = Math.PI / 180
const arcPts = (c: XY, r: number, a0: number, a1: number, n: number): XY[] => Array.from({ length: n + 1 }, (_, i) => { const a = (a0 + ((a1 - a0) * i) / n) * DEG; return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)] })
const DRUM_C = at(60, -4.85), DRUM_R = 19.18
const SCREEN_C = at(60.81, -5.03), SCREEN_R = 23.89, SCREEN_A0 = -41, SCREEN_A1 = 29
const NOTCH_C = at(62.11, -2.6), NOTCH_R = 18.04, NOTCH_A0 = 23.3, NOTCH_A1 = 63.5
const ROOF_E = 6.4, SCREEN = 6.9
const FRONT_A = at(68.9, 13.9), FRONT_B: XY = [at(78.05, 32.4)[0], N]

// The letters: cap height, place and base, fitted to three photos (see the header)
const CAP = 1.3, BASE = SCREEN - 2 * CAP, WORD_AT = 5.7

// ---------------------------------------------------------------- the letters
// Outlines in cap units, traced from Gohlke 02 at full size (4,716 px wide, the word 1,130 px) and checked by
// laying them back over it. The stroke grows from letter to letter up to the i and falls off after the N:
// stems D 0.17, A 0.20, R 0.29, W 0.33, i 0.40, N 0.37, E 0.15, U 0.13, M 0.12 of the cap height.
type Glyph = { w: number; loops: XY[][] }
const GLYPHS: Record<string, Glyph> = {
  D: { w: 0.99, loops: [[[0,0],[0.5,0.0],[0.717,0.033],[0.865,0.128],[0.958,0.279],[0.99,0.5],[0.958,0.721],[0.865,0.872],[0.717,0.967],[0.5,1.0],[0,1]],[[0.165,0.135],[0.165,0.865],[0.5,0.865],[0.644,0.841],[0.742,0.772],[0.804,0.661],[0.825,0.5],[0.804,0.339],[0.742,0.228],[0.644,0.159],[0.5,0.135]]] },
  A: { w: 1.16, loops: [[[0,0],[0.21,0],[0.3,0.22],[0.855,0.22],[0.945,0],[1.16,0],[0.745,1],[0.475,1]],[[0.37,0.4],[0.6,0.85],[0.785,0.4]]] },
  R: { w: 1.09, loops: [[[0,0],[0.285,0],[0.285,0.36],[0.62,0.36],[0.76,0.3],[0.79,0.12],[0.82,0],[1.09,0],[1.06,0.1],[1.05,0.3],[0.98,0.42],[0.87,0.475],[1.0,0.55],[1.07,0.72],[1.03,0.88],[0.92,0.97],[0.76,1],[0,1]],[[0.285,0.55],[0.285,0.81],[0.68,0.81],[0.77,0.765],[0.79,0.68],[0.76,0.59],[0.68,0.55]]] },
  W: { w: 1.63, loops: [[[0,1],[0.31,0],[0.655,0],[0.81,0.6],[0.985,0],[1.33,0],[1.63,1],[1.32,1],[1.16,0.33],[0.975,1],[0.67,1],[0.49,0.33],[0.31,1]]] },
  i: { w: 0.4, loops: [[[0,0],[0.4,0],[0.4,1],[0,1]],[[0,1.17],[0.4,1.13],[0.4,1.56],[0,1.56]]] },
  N: { w: 1.21, loops: [[[0,0],[0.37,0],[0.37,0.66],[0.83,0],[1.21,0],[1.21,1],[0.86,1],[0.86,0.42],[0.45,1],[0,1]]] },
  E: { w: 0.79, loops: [[[0,0],[0.79,0],[0.79,0.135],[0.145,0.135],[0.145,0.44],[0.75,0.44],[0.75,0.565],[0.145,0.565],[0.145,0.87],[0.78,0.87],[0.78,1],[0,1]]] },
  U: { w: 0.81, loops: [[[0,1],[0.0,0.36],[0.028,0.202],[0.109,0.085],[0.234,0.011],[0.405,-0.015],[0.576,0.011],[0.701,0.085],[0.782,0.202],[0.81,0.36],[0.81,1],[0.68,1],[0.68,0.36],[0.661,0.255],[0.606,0.177],[0.521,0.127],[0.405,0.11],[0.289,0.127],[0.204,0.177],[0.149,0.255],[0.13,0.36],[0.13,1]]] },
  M: { w: 1.03, loops: [[[0,0],[0.115,0],[0.115,0.78],[0.445,0],[0.585,0],[0.915,0.78],[0.915,0],[1.03,0],[1.03,1],[0.84,1],[0.515,0.22],[0.19,1],[0,1]]] },
}
/** The gap after each letter of DARWiNEUM, in cap units. */
const GAPS = [-0.05, 0.09, 0.02, 0.095, 0.16, 0.14, 0.11, 0.13, 0]

function letters(red: Part, depth: number) {
  const word = [...'DARWiNEUM'], R = SCREEN_R
  const len = word.reduce((s, ch, i) => s + GLYPHS[ch].w + GAPS[i], 0)
  let u0 = -len / 2
  word.forEach((ch, i) => {
    const { w, loops } = GLYPHS[ch], o = u0
    // u runs to the reader's right: counter-clockwise round the drum, seen from outside
    const place = ([u, v]: XY, d: number): V3 => {
      const a = WORD_AT * DEG + ((o + u) * CAP) / R, r = R + d
      return [SCREEN_C[0] + r * Math.cos(a), SCREEN_C[1] + r * Math.sin(a), BASE + v * CAP]
    }
    const front = (ring: XY[]) => {
      const mid = WORD_AT * DEG + ((o + w / 2) * CAP) / R, n: V3 = [Math.cos(mid), Math.sin(mid), 0]
      for (const t of earcut(ring)) poly(red, t.map((q) => place(q, depth)), n)
    }
    // the second loop of the D, A and R is a hole: join it to the outline by its nearest corner
    const hole = ch === 'D' || ch === 'A' || ch === 'R' ? loops[1] : null
    if (hole) {
      let best = [0, 0, Infinity]
      loops[0].forEach((p, j) => hole.forEach((q, k) => { const d = Math.hypot(p[0] - q[0], p[1] - q[1]); if (d < best[2]) best = [j, k, d] }))
      const [j, k] = best
      const turn = (r: XY[], m: number) => [...r.slice(m), ...r.slice(0, m + 1)].map(([x, y]) => [x, y] as XY)
      front([...turn(loops[0], j), ...turn(hole, k)])
    } else for (const l of loops) front(l)
    // the letters' edges
    for (const l of loops) l.forEach((p, j) => { const q = l[(j + 1) % l.length]; poly(red, [place(p, -0.06), place(q, -0.06), place(q, depth), place(p, depth)]) })
    u0 += w + GAPS[i]
  })
}

// ---------------------------------------------------------------- build

export function build(detail: boolean): Mat[] {
  const render = new Part(), wood = new Part(), roof = new Part(), win = new Part(), pale = new Part(), red = new Part()

  // ------------------------------------------------ the west block (exhibition)
  const W: XY[] = [[-82.5, -22.3], [-66.3, -22.3], [-66.3, -25.2], [-58, -25.2], [-58, -22], [-52.6, -22], [-52.6, -21.4], [HX0, -21.4], [HX0, N], [-82.5, N]]
  block(render, roof, pale, W, 0, 4.3, [[HX0 + 0.12, N], [-82.5, N], ...W.slice(0, 7), [HX0 + 0.12, -21.4]])
  // its raised part, an L
  const WR: XY[] = [[-72.7, -4.5], [-41.6, -4.5], [-41.6, 17.65], [-62.75, 17.65], [-62.75, 9.25], [-72.7, 9.25]]
  block(render, roof, pale, WR, 3.9, 6.4)
  // the glass-roofed walks along its west and south walls, four panes each
  for (const [x0, x1, y0, y1, along] of [[-88.9, -82.5, -22.1, -9.1, 1], [-82.4, -66.9, -28.7, -22.3, 0]]) {
    walls(render, rect(x0, x1, y0, y1), 0, 0.6)
    walls(win, rect(x0, x1, y0, y1), 0.6, 2.6)
    const r = rect(x0 - 0.05, x1, y0 - 0.05, y1 + (along ? 0.05 : 0))
    prism(roof, r, 2.6, 2.9, true)
    for (let i = 0; i < 4; i++) {
      const q = along
        ? rect(x0 + 0.15, x1 - 1.0, y0 + 0.15 + (i * (y1 - y0 - 0.1)) / 4, y0 - 0.05 + ((i + 1) * (y1 - y0 - 0.1)) / 4)
        : rect(x0 + 0.15 + (i * (x1 - x0 - 0.1)) / 4, x0 - 0.05 + ((i + 1) * (x1 - x0 - 0.1)) / 4, y0 + 0.15, y1 - 1.0)
      prism(pale, q, 2.9, 3.0)
    }
  }

  // ------------------------------------------------ the service strip along the north side
  block(render, roof, pale, [[HX0, HY1], [HX1, HY1], [HX1, N], [HX0, N]], 0, 7.3, [[HX1, HY1 + 0.1], [HX1, N], [HX0, N], [HX0, HY1 + 0.1]])
  {
    // the parapet across its roof
    const x = 23.1
    prism(pale, rect(x - 0.22, x + 0.22, HY1 + 0.12, N - 0.42), 7.0, 7.3)
  }

  // ------------------------------------------------ the Tropenhalle
  // gable ends following the roof's section plus the parapet
  for (const [x, s] of [[HX0, -1], [HX1, 1]] as [number, number][]) {
    for (let i = 0; i + 1 < ROOF_YS.length; i++) {
      const y0 = ROOF_YS[i], y1 = ROOF_YS[i + 1]
      const z0 = roofZ(y0) + PAR, z1 = roofZ(y1) + PAR
      const top = s > 0 ? [[x, y0, 0], [x, y1, 0], [x, y1, z1 - 0.25], [x, y0, z0 - 0.25]] : [[x, y1, 0], [x, y0, 0], [x, y0, z0 - 0.25], [x, y1, z1 - 0.25]]
      poly(render, top as V3[], [s, 0, 0])
      // the pale coping on the gable, a little proud
      const xo = x + s * 0.07, xi = x - s * 0.35
      const c = s > 0 ? [[xo, y0, z0 - 0.25], [xo, y1, z1 - 0.25], [xo, y1, z1], [xo, y0, z0]] : [[xo, y1, z1 - 0.25], [xo, y0, z0 - 0.25], [xo, y0, z0], [xo, y1, z1]]
      poly(pale, c as V3[], [s, 0, 0])
      poly(pale, (s > 0 ? [[x, y1, z1 - 0.25], [xo, y1, z1 - 0.25], [xo, y0, z0 - 0.25], [x, y0, z0 - 0.25]] : [[xo, y1, z1 - 0.25], [x, y1, z1 - 0.25], [x, y0, z0 - 0.25], [xo, y0, z0 - 0.25]]) as V3[])
      poly(pale, (s > 0 ? [[xi, y0, z0], [xo, y0, z0], [xo, y1, z1], [xi, y1, z1]] : [[xo, y0, z0], [xi, y0, z0], [xi, y1, z1], [xo, y1, z1]]) as V3[])
      // the parapet's inner face over the roof
      poly(pale, (s > 0 ? [[xi, y1, z1 - PAR - 0.3], [xi, y0, z0 - PAR - 0.3], [xi, y0, z0], [xi, y1, z1]] : [[xi, y0, z0 - PAR - 0.3], [xi, y1, z1 - PAR - 0.3], [xi, y1, z1], [xi, y0, z0]]) as V3[], [-s, 0, 0])
    }
  }
  for (const [y, s] of [[HY0, -1], [HY1, 1]] as [number, number][]) {
    const z = EAVE + PAR, f = s < 0 ? faceOf([HX0, y], [HX1, y]) : faceOf([HX1, y], [HX0, y])
    panel(render, f.f, rect(0, f.L, 0, z - 0.25), 0)
    faceBox(pale, f.f, -0.07, f.L + 0.07, z - 0.25, z, 0.07, -0.35, true)
    const yi = y - s * 0.35
    poly(pale, (s < 0 ? [[HX1, yi, EAVE - 0.3], [HX0, yi, EAVE - 0.3], [HX0, yi, z], [HX1, yi, z]] : [[HX0, yi, EAVE - 0.3], [HX1, yi, EAVE - 0.3], [HX1, yi, z], [HX0, yi, z]]) as V3[], [0, -s, 0])
  }
  // the foil roof: 22 air cushions side by side, each vaulted across its width, running from eave to eave
  // over the crown; the creases between them are the lines seen from above
  {
    const SEG = detail ? 8 : 4
    const rise = (i: number) => (CUSHIONS[i + 1] - CUSHIONS[i] > 3 ? 0.75 : 0.5)
    /** A point on cushion i: t across it (0..1), y along it, lifted by h. */
    const skin = (i: number, t: number, y: number, h = 0): V3 => [CUSHIONS[i] + (CUSHIONS[i + 1] - CUSHIONS[i]) * t, y, roofZ(y) - 0.2 + rise(i) * 4 * t * (1 - t) + h]
    const normal = (i: number, t: number, y: number): V3 => {
      const a = skin(i, t - 0.01, y), b = skin(i, t + 0.01, y), c = skin(i, t, y - 0.1), d = skin(i, t, y + 0.1)
      const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [d[0] - c[0], d[1] - c[1], d[2] - c[2]]
      const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(...n)
      return [n[0] / l, n[1] / l, n[2] / l]
    }
    /** A flat grey bar lying on the foil between t = a and b, y = p and q. */
    const bar = (i: number, a: number, b: number, p: number, q: number, h0: number, h1 = h0) => {
      const r = [skin(i, a, p, h0), skin(i, b, p, h0), skin(i, b, q, h1), skin(i, a, q, h1)]
      poly(roof, q > p ? r : r.reverse())
    }
    const ys = ROOF_YS.map((y) => Math.max(HY0 + 0.35, Math.min(HY1 - 0.35, y)))
    const sheet = (i: number, y0: number, y1: number, t0: number, t1: number, h0 = 0, h1 = 0, seg = SEG) => {
      for (let k = 0; k < seg; k++) {
        const a = t0 + ((t1 - t0) * k) / seg, b = t0 + ((t1 - t0) * (k + 1)) / seg
        const q = [[a, y0, h0], [b, y0, h0], [b, y1, h1], [a, y1, h1]].map(([t, y, h]) => [skin(i, t, y, h), normal(i, t, y)] as [V3, V3])
        for (const [x, y, z] of [[0, 1, 2], [0, 2, 3]]) pale.tri(q[x][0], q[y][0], q[z][0], [0, 0], [0, 0], [0, 0], [q[x][1], q[y][1], q[z][1]])
      }
    }
    for (let i = 0; i + 1 < CUSHIONS.length; i++) {
      for (let j = 0; j + 1 < ys.length; j++) sheet(i, ys[j], ys[j + 1], 0, 1)
      // the cushions' ends at the eaves, closed down behind the parapet
      for (const [y, s] of [[ys[0], -1], [ys[ys.length - 1], 1]]) {
        const arch = Array.from({ length: SEG + 1 }, (_, k) => skin(i, k / SEG, y))
        poly(pale, s < 0 ? [...arch].reverse() : arch, [0, s, 0])
      }
    }
    // the ridge between the two slopes' vents
    for (let i = 0; i + 1 < CUSHIONS.length; i++) for (let k = 0; k < SEG; k++) bar(i, k / SEG, (k + 1) / SEG, HYC - 0.1, HYC + 0.1, 0.22)
    // the vent flaps either side of the ridge, in every other cushion: framed panels, four a side lifted at their outer edge
    for (const [i, s, open] of FLAPS) {
      const y0 = HYC + s * 0.12, y1 = HYC + s * 4.6, h0 = 0.14, h1 = open ? 0.75 : 0.14, seg = detail ? 6 : 3
      const lo = Math.min(y0, y1), hi = Math.max(y0, y1), hl = s > 0 ? h0 : h1, hh = s > 0 ? h1 : h0
      const up = detail ? 0.07 : 0 // the frame's bars stand this far off the foil
      const m = HYC + s * 2.3, hm = (h0 + h1) / 2
      sheet(i, lo, m, 0.03, 0.97, hl, hm, seg); sheet(i, m, hi, 0.03, 0.97, hm, hh, seg)
      // its grey frame: the outer edge, and the two sides
      for (let k = 0; k < seg; k++) {
        const a = 0.03 + (0.94 * k) / seg, b = 0.03 + (0.94 * (k + 1)) / seg
        const q = [skin(i, a, y1, -0.03), skin(i, b, y1, -0.03), skin(i, b, y1, h1 + 0.07), skin(i, a, y1, h1 + 0.07)]
        poly(roof, s < 0 ? q : [...q].reverse(), [0, s, 0])
      }
      for (const [t, g] of [[0.03, -1], [0.97, 1]]) for (const [ya, yb, ha, hb] of [[y0, m, h0, hm], [m, y1, hm, h1]]) {
        const q = [skin(i, t, ya, -0.05), skin(i, t, yb, -0.05), skin(i, t, yb, hb + up), skin(i, t, ya, ha + up)]
        poly(roof, g * s > 0 ? q : [...q].reverse(), [g, 0, 0])
      }
      for (let k = 0; k < seg; k++) {
        // the edge at the ridge, and the outer edge's bar seen from above
        const a = 0.03 + (0.94 * k) / seg, b = 0.03 + (0.94 * (k + 1)) / seg
        const e = [skin(i, a, y0, -0.05), skin(i, b, y0, -0.05), skin(i, b, y0, h0), skin(i, a, y0, h0)]
        poly(roof, s > 0 ? [...e].reverse() : e, [0, -s, 0])
        bar(i, a, b, y1 - s * 0.22, y1, h1 + 0.07)
        // the bar's inner edge, down to the foil: without it the frame's back showed under the bar
        const yi = y1 - s * 0.22, r = [skin(i, a, yi, h1 - 0.1), skin(i, b, yi, h1 - 0.1), skin(i, b, yi, h1 + 0.07), skin(i, a, yi, h1 + 0.07)]
        poly(roof, s > 0 ? r : [...r].reverse(), [0, -s, 0])
      }
      // the side bars' inner edges and their ends at the ridge, closed the same way
      if (detail) for (const [t, o, g] of [[0.08, 0.03, 1], [0.92, 0.97, -1]]) {
        for (const [ya, yb, ha, hb] of [[y0, m, h0, hm], [m, y1 - s * 0.22, hm, h1]]) {
          const q = [skin(i, t, ya, ha - 0.1), skin(i, t, yb, hb - 0.1), skin(i, t, yb, hb + 0.07), skin(i, t, ya, ha + 0.07)]
          poly(roof, g * s > 0 ? q : [...q].reverse(), [g, 0, 0])
        }
        const [a, b] = t < o ? [t, o] : [o, t], e = [skin(i, a, y0, h0 - 0.05), skin(i, b, y0, h0 - 0.05), skin(i, b, y0, h0 + 0.07), skin(i, a, y0, h0 + 0.07)]
        poly(roof, s > 0 ? e : [...e].reverse(), [0, -s, 0])
      }
      if (detail) for (const [a, b] of [[0.03, 0.08], [0.92, 0.97]]) for (const [ya, yb, ha, hb] of [[y0, m, h0, hm], [m, y1 - s * 0.22, hm, h1]]) bar(i, a, b, ya, yb, ha + 0.07, hb + 0.07)
    }
  }
  // the glazed bay at the west end of the south wall (02 Darwineum)
  {
    const f = faceOf([HX0, HY0], [HX1, HY0]).f
    panel(win, f, rect(1.5, 9.5, 1.5, 11.0), 0.07)
    faceBox(render, f, 1.2, 9.8, 4.6, 5.0, 0.21, 0, true)
    if (detail) for (const u of [3.5, 5.5, 7.5]) faceBox(roof, f, u - 0.07, u + 0.07, 1.5, 11.0, 0.14, 0, false)
  }

  // ------------------------------------------------ the east wing: drum, screen, notch, entrance
  const inner = arcPts(DRUM_C, DRUM_R, -155, -41, detail ? 36 : 18)
  const screen = arcPts(SCREEN_C, SCREEN_R, SCREEN_A0, SCREEN_A1, detail ? 28 : 14)
  const notch = arcPts(NOTCH_C, NOTCH_R, NOTCH_A0, NOTCH_A1, detail ? 16 : 9)
  {
    const s0 = at(42.6, -12.95), glassW = at(60.2, 0)[0]
    const EW: XY[] = [[HX1, s0[1]], ...inner, ...screen, ...notch, FRONT_A, FRONT_B, [HX1, N]]
    prism(render, EW, 0, ROOF_E - 0.2, false)
    cap(roof, EW, ROOF_E - 0.3)
    coping(pale, [[HX1 - 0.12, s0[1]], ...inner, screen[0]], false, ROOF_E - 0.2, ROOF_E)
    // the notch's coping, with the short walls that join it to the screen's end (from just inside it) and the front
    const se = screen[screen.length - 1], sd = norm([notch[0][0] - se[0], notch[0][1] - se[1]])
    coping(pale, [[se[0] + sd[0] * 0.34, se[1] + sd[1] * 0.34], ...notch, FRONT_A], false, ROOF_E - 0.2, ROOF_E)
    coping(pale, [[glassW + 0.15, N], [HX1 + 0.4, N]], false, ROOF_E - 0.2, ROOF_E)
    // the screen's wall over the roof, its back and its coping
    for (let i = 0; i + 1 < screen.length; i++) {
      const a = screen[i], b = screen[i + 1], m = Math.atan2((a[1] + b[1]) / 2 - SCREEN_C[1], (a[0] + b[0]) / 2 - SCREEN_C[0])
      const n: V3 = [Math.cos(m), Math.sin(m), 0], k = (SCREEN_R - 0.4) / SCREEN_R
      const A: XY = [SCREEN_C[0] + (a[0] - SCREEN_C[0]) * k, SCREEN_C[1] + (a[1] - SCREEN_C[1]) * k], B: XY = [SCREEN_C[0] + (b[0] - SCREEN_C[0]) * k, SCREEN_C[1] + (b[1] - SCREEN_C[1]) * k]
      poly(render, [[...a, ROOF_E - 0.2], [...b, ROOF_E - 0.2], [...b, SCREEN - 0.2], [...a, SCREEN - 0.2]], n)
      poly(render, [[...B, ROOF_E - 0.35], [...A, ROOF_E - 0.35], [...A, SCREEN - 0.2], [...B, SCREEN - 0.2]], [-n[0], -n[1], 0])
      for (const [p, q, g] of [[a, A, -1], [b, B, 1]] as [XY, XY, number][]) if ((g < 0 && i === 0) || (g > 0 && i + 2 === screen.length)) {
        const r: V3[] = [[...p, ROOF_E - 0.35], [...q, ROOF_E - 0.35], [...q, SCREEN - 0.2], [...p, SCREEN - 0.2]]
        poly(render, g > 0 ? r : r.reverse(), [-n[1] * g, n[0] * g, 0])
      }
    }
    coping(pale, screen, false, SCREEN - 0.2, SCREEN, 0.07, 0.48)
  }
  // the entrance front: sixteen panes of glass under a band of timber, its wall standing over the roof behind
  const FT = 7.8, GZ = 5.2
  {
    const { f, L } = faceOf(FRONT_A, FRONT_B), d = norm([FRONT_B[0] - FRONT_A[0], FRONT_B[1] - FRONT_A[1]])
    const q = (u: number, v: number): XY => [FRONT_A[0] + d[0] * u - d[1] * v, FRONT_A[1] + d[1] * u + d[0] * v]
    const ring: XY[] = [q(0, 0), q(L, 0), q(L, 0.5), q(0, 0.5)]
    prism(render, ring, ROOF_E - 0.35, FT - 0.2, false)
    coping(pale, ring, true, FT - 0.2, FT, 0.2, 0.24)
    prism(pale, ring, FT - 0.2, FT - 0.06) // the coping's middle
    panel(win, f, rect(0.3, L - 0.3, 0.2, GZ), 0.07)
    faceBox(wood, f, -0.05, L - 0.02, GZ, FT - 0.2, 0.14, 0, true)
    const n = detail ? 16 : 8
    for (let k = 0; k <= n; k++) { const u = 0.3 + ((L - 0.6) * k) / n, w = detail ? 0.06 : 0.09; faceBox(roof, f, u - w, u + w, 0.2, GZ, 0.14, 0, false) }
    faceBox(roof, f, 0.3, L - 0.3, 2.75, 2.89, 0.2, 0, false)
    // the flat canopy over the doors (Zoo Rostock 11)
    if (detail) faceBox(roof, f, 2.4, 8.3, 2.95, 3.15, 1.8, 0, true)
    // the spur of the parapet at the notch's end
    prism(pale, [q(0, 0.5), q(0.45, 0.5), q(0.45, 2.2), q(0, 2.2)], ROOF_E - 0.3, ROOF_E)
  }
  // the fan of foil cushions over the corner of the foyer
  {
    const top = 7.35, c0 = at(60.49, -0.19), x0 = at(60.2, 0)[0], n = 6
    const { L } = faceOf(FRONT_A, FRONT_B), d = norm([FRONT_B[0] - FRONT_A[0], FRONT_B[1] - FRONT_A[1]])
    const south = arcPts(c0, 26.04, 90, 63, n), nx = FRONT_B[0] - 0.75
    const north: XY[] = Array.from({ length: n + 1 }, (_, i) => [x0 + ((nx - x0) * i) / n, N - 0.05])
    // the last line runs along the front's wall
    const u = L - 9.9; south[n] = [FRONT_A[0] + d[0] * u - d[1] * 0.45, FRONT_A[1] + d[1] * u + d[0] * 0.45]
    south[0] = [x0, south[0][1]]
    const ring: XY[] = [...south, ...[...north].reverse()]
    prism(render, ring, ROOF_E - 0.35, top - 0.2, false)
    coping(pale, [[x0, N - 0.15], ...south], false, top - 0.2, top + 0.1, 0.06, 0.3)
    coping(pale, [north[n], [x0 + 0.1, N - 0.05]], false, top - 0.2, top + 0.1, 0.06, 0.3)
    for (let i = 0; i < n; i++) {
      // each cushion a ridge between two creases
      const ms: XY = [(south[i][0] + south[i + 1][0]) / 2, (south[i][1] + south[i + 1][1]) / 2], mn: XY = [(north[i][0] + north[i + 1][0]) / 2, N - 0.05]
      const lo = top - 0.2, hi = top + 0.15
      poly(pale, [[...south[i], lo], [...ms, hi], [...mn, hi], [...north[i], lo]])
      poly(pale, [[...ms, hi], [...south[i + 1], lo], [...north[i + 1], lo], [...mn, hi]])
      poly(pale, [[...south[i], lo], [...south[i + 1], lo], [...ms, hi]])
      poly(pale, [[...north[i + 1], lo], [...north[i], lo], [...mn, hi]], [0, 1, 0])
    }
  }
  // the free-standing wall with the painted trees and the orang-utans, running east from the front's corner
  {
    const r = rect(FRONT_B[0] + 0.02, 90, N - 0.4, N)
    prism(render, r, 0, 5.85, false)
    coping(pale, r, true, 5.8, 6.0, 0.07, 0.2)
  }
  // the two dark information panels on the notch's wall (photos)
  for (const [a0, a1, h] of [[26, 36.5, 4.2], [43, 50.5, 3.6]]) {
    const m = 4, r = NOTCH_R + 0.09, tops = [0.72, 0.97, 1, 0.8, 0.55], foot = [0.9, 0.9, 0.9, 0.9, 0.9]
    const q = (k: number, z: number): V3 => { const a = (a0 + ((a1 - a0) * k) / m) * DEG; return [NOTCH_C[0] + r * Math.cos(a), NOTCH_C[1] + r * Math.sin(a), z] }
    for (let k = 0; k < m; k++) { const a = (a0 + ((a1 - a0) * (k + 0.5)) / m) * DEG; poly(roof, [q(k, foot[k]), q(k + 1, foot[k + 1]), q(k + 1, h * tops[k + 1]), q(k, h * tops[k])], [Math.cos(a), Math.sin(a), 0]) }
  }
  // the letters
  letters(red, detail ? 0.1 : 0.13)

  // ------------------------------------------------ rooftop fittings, each where the orthophoto shows it
  {
    const box = ([x, y]: XY, a: number, b: number, z: number, h: number) => prism(pale, rect(x - a, x + a, y - b, y + b), z - 0.02, z + h, true)
    /** A duct: boxes `w` wide along a line of points, corners overlapping. */
    const duct = (pts: XY[], w: number, z: number, h: number) => {
      for (let i = 0; i + 1 < pts.length; i++) {
        const a = pts[i], b = pts[i + 1], d = norm([b[0] - a[0], b[1] - a[1]]), n: XY = [-d[1], d[0]], e = w / 2
        // stop the next leg at this one's flank, so no two tops share a plane
        const s = i === 0 ? -e : e, t = e
        const q = (u: XY, k: number, g: number): XY => [u[0] + d[0] * k + n[0] * g, u[1] + d[1] * k + n[1] * g]
        prism(pale, [q(a, s, -e), q(b, t, -e), q(b, t, e), q(a, s, e)], z - 0.02, z + h, true)
      }
    }
    const R1 = 4.0, R2 = 6.1, RN = 7.0, RE = 6.1
    // rooflights
    for (const [x, y] of [[-51.75, 19.1], [-50.2, 12.35], [-60.3, 10.15], [-68.3, 9.85], [-68.3, 5.1], [-50.25, 4.85]]) box(at(x, y), 0.85, 0.85, R2, 0.5)
    for (const [x, y] of [[-75.05, -6.1], [-67.4, -6.1], [-56.25, -6.65], [-48.1, -9.3], [-78.95, 24.55], [-79.05, 18.1]]) box(at(x, y), 0.8, 0.8, R1, 0.6)
    for (const [x, y] of [[55.55, -0.85], [64.2, -0.85], [55.55, -4.95], [64.2, -4.95], [55.55, -9.15], [64.2, -9.15], [52.45, 16.8], [57.3, 17.9]]) box(at(x, y), 0.85, 0.85, RE, 0.6)
    // air handlers and the ducts between them
    box(at(-53.1, 27.25), 3.1, 1.05, R1, 1.6)
    box(at(-73.35, 23.2), 0.75, 2.6, R1, 1.6)
    box(at(-30.5, 30.8), 3.7, 0.65, RN, 1.0)
    duct([at(-64.1, 23.4), at(-42.4, 23.4), at(-42.4, 29.6), at(-40.6, 29.6)], 1.0, R1, 1.0)
    duct([at(-73.35, 20.1), at(-77.5, 20.1), at(-77.5, 16.5), at(-79.2, 14.2)], 1.0, R1, 0.9)
    // the big tapered duct on the foyer's roof
    prism(pale, [at(42.1, 20.45), at(44.9, 20.45), at(44.9, 29.4), at(42.1, 29.4)], RE - 0.02, RE + 1.2)
    duct([at(42.9, 20), at(42.9, 13), at(40.3, 8.9), at(41, 7.4)], 1.0, RE, 0.9)
    if (detail) {
      duct([at(-65.2, 15.2), at(-65.2, 27.6), at(-56.2, 27.6)], 0.6, R1, 0.8)
      duct([at(-50, 27.6), at(-46.9, 27.6), at(-46.9, 30.2)], 0.6, R1, 0.8)
      duct([at(-76.4, 29.7), at(-73.35, 29.7), at(-73.35, 25.8)], 0.8, R1, 0.9)
      duct([at(45.6, 18.6), at(52, 20.3)], 0.9, RE, 0.8)
      duct([at(37.9, 30.8), at(37.9, 29), at(42.1, 29)], 0.9, RE, 0.8)
      box(at(47.2, 30.2), 2.2, 0.6, RE, 1.1)
      box(at(-36.1, 30.9), 1.0, 0.9, RN, 0.9)
      for (const [x, y] of [[-8.7, 31.2], [-0.4, 30.7], [6.4, 30], [13.7, 30.6]]) box(at(x, y), 0.6, 0.6, RN, 0.8)
      duct([at(-3.2, 31), at(-3.2, 29.2), at(1.7, 29.2)], 0.8, RN, 0.7)
      duct([at(9, 29.5), at(9, 27.7), at(11.2, 27.7)], 0.7, RN, 0.7)
    }
  }

  return [
    { part: render, material: finish('darwineum-render', 0xe6d4ae) },
    { part: wood, material: finish('darwineum-timber', 0xb59878) },
    { part: roof, material: finish('darwineum-roof', 0x8d9294) },
    { part: win, material: PALETTE.window },
    { part: pale, material: finish('darwineum-foil', 0xd9e2e7, 0.5) },
    { part: red, material: finish('darwineum-letters', 0xab3038) },
  ]
}

if (import.meta.main) {
  await saveLods('rostock-darwineum', 'Darwineum', build(false), build(true), {
    frame: 'Y up, -Z north, +X east; metres; ground anchor',
    anchor: [54.0790955, 12.0775067],
    bearing: 0,
  }, 6500)
}
