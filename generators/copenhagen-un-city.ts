/**
 * UN City (FN Byen), Copenhagen (3XN, 2013): an eight-pointed star of five white
 * office floors on a set-back ground floor of rust-red steel and glass.
 * bun generators/copenhagen-un-city.ts
 *
 * Frame: anchor 55.7047227 N, 12.5975957 E, near the star's middle; bearing 0;
 * elevation 0. The outline is OSM way 215357647, corner by corner.
 *
 * PUBLISHED: six storeys, eight wings round an atrium, eight-pointed star,
 * inaugurated 4 July 2013 (Wikipedia en and da, citing By & Havn and 3XN). No
 * height is published; OSM has only 5 levels.
 *
 * MEASURED: the cameras of 11 photographs from all round the island were solved
 * together on OSM's corners (misfit mostly 1 to 5 pixels). They give 24.0 m to
 * the eaves above the quay, a 4.0 m ground floor, a 1 m skirt and five floors
 * of 3.73 m. Each facade was then straightened out of its photograph, and the
 * windows read off it: they sit on a module of about 1 m, 1.36 m wide with a
 * lighter bar 0.8 m below the head, and that order is WINDOWS below. Where two
 * photographs disagree the open window is taken, since the white perforated
 * shutters fold shut by motor on whichever side the sun is. Also measured: the
 * three sloping hall roofs seen in three or more photographs (peaks 7.7, 8.9
 * and 7.6 m), the V columns under five tips, the south deck, the plant room.
 *
 * ESTIMATED: the fourth hall (between the west and south-west wings; two part
 * views), how far the base stops short under each tip, the V columns under the
 * north-west, west and south-west tips (their number is seen, not their feet), how far the
 * four flues stand behind the south wing's tip (one photograph, of 2020), the solar panels' spacing, the depth of the
 * shutters, the podium's sloping east end.
 *
 * PLAIN BECAUSE NO PHOTO SHOWS THEM: the west wing's south side, the inner 30 m
 * of the east wing's north side, the inner 13 m of the south-west wing's north
 * side, the first 9 m of the north-east wing's south side, three of the short
 * walls in the notches, much of the ground floor there, the roof's middle.
 *
 * EXTENT: way 243383167, the one-storey podium in the north-east notch, shares
 * its walls and is part of the building. The brick house on the quay (way
 * 151766112) and the steel gatehouse canopy to the south-west (way 652511725)
 * stand apart and are left out. LEFT OUT too: the facade ladders of 2013-16,
 * masts, railings, parasols, flags, the fine ribs of the shutter panels.
 *
 * TERRAIN: Mapterhorn is flat at street level round the star, with a pit under
 * its middle and slopes where the canal's quay wall stands beside the wing tips.
 * Walls run FOOT below the street, and each tip's columns stand on a piece of
 * quay, so nothing hangs in the air there.
 *
 * NIGHT: no night photograph was found; the windows simply glow.
 *
 * Photographs, all Wikimedia Commons (https://commons.wikimedia.org/wiki/...):
 *   File:20200815_FN_byen_Nordhavn_Kobenhavn_001-2_(50233702263).jpg (Johan Wessman / News Oresund, CC BY 2.0)
 *   File:FN_Byen_Kobenhavn_20130420_0095_(15166728160).jpg (Johan Wessman / News Oresund, CC BY 2.0)
 *   File:UN_Building_(Copenhagen).JPG (Ramblersen, CC BY-SA 4.0)
 *   File:UN_City,_Copenhagen_2.jpg (Leif Jørgensen, CC BY-SA 3.0)
 *   File:UN_City,_Copenhagen_3.jpg (Leif Jørgensen, CC BY-SA 3.0)
 *   File:Behind_the_Ferry_(16721383719).jpg (Susanne Nilsson, CC BY-SA 2.0)
 *   File:Marmormolen,_kbh_2015.jpg (Susanne Nilsson, CC BY-SA 2.0)
 *   File:Entering_the_port_of_Copenhagen_09.jpg (Leif Jørgensen, CC BY-SA 4.0)
 *   File:FN_Byen_01.jpg (Leif Jørgensen, CC BY-SA 4.0)
 *   File:Views_from_L%C3%BCders_-_UN_City.jpg (Leif Jørgensen, CC BY-SA 4.0)
 *   File:Marmorbyen_12.JPG (Leif Jørgensen, CC BY-SA 4.0)
 *   File:Nordhavnen_FN_Byen.jpg (Ernst Poulsen, CC BY-SA 3.0)
 *   File:FN_Byen_byggeri,_2013-09-04.jpg (Finn Årup Nielsen, CC BY-SA 3.0)
 *   File:K%C3%B8benhavn_%C3%98,_2100_K%C3%B8benhavn,_Denmark_-_panoramio_(2).jpg (logopop, CC BY-SA 3.0)
 *   File:UN_City,_Copenhagen_4.jpg (Leif Jørgensen, CC BY-SA 3.0)
 *   File:UN_City_seen_from_Nordhavn_Station.jpg (Leif Jørgensen, CC BY-SA 4.0)
 *   File:UN_City.jpg (heb, CC BY-SA 3.0)
 * OSM (c) OpenStreetMap contributors. No look-only sources were used.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, face, grow, ship } from './copenhagen-rosenborg'

/** Heights above the street: underside of the white storeys, their five floors, eaves. */
const Z0 = 4, F0 = 5, F = 3.73, TOP = 24
/** OSM corners, metres east and north of the anchor. */
const C: Record<number, XY> = {
  0: [-53.87, -81.56], 1: [-16.8, -28.99], 2: [-9.7, -28.69], 3: [-9.56, -67.61], 4: [5.92, -50.58], 5: [5.92, -22.82], 6: [10.82, -23.19], 8: [25.45, -36.38], 9: [36.58, -24.46],
  11: [17.68, -6.8], 12: [20.19, -3], 14: [73.29, 15.64], 15: [98.94, 43.69], 18: [29.74, 17], 19: [28.4, 20.3], 22: [61.82, 61.91], 23: [38.25, 57.86], 25: [6.35, 16.88], 26: [1.81, 16.44],
  28: [-2.72, 49.38], 29: [-19.22, 46.5], 32: [-13.25, 15.28], 33: [-19.62, 14.3], 35: [-63.73, 39.59], 36: [-62.08, 19.66], 37: [-30.09, 2.01], 38: [-32.3, -2.26], 39: [-60.13, -4.58], 40: [-58.85, -20.28], 41: [-32.36, -18.36], 42: [-31.44, -22.51], 43: [-55.96, -57.1],
}
const IDS = Object.keys(C).map(Number), RING = IDS.map((i) => C[i])

/**
 * Windows read off rectified photographs, facade by facade, left to right from
 * outside. [first line, module, floor 1 ... floor 5]: the numbers count modules
 * of about 1 m along the wall; n is a half-width window.
 */
const WINDOWS: Record<string, [number, number, string, string, string, string, string]> = {
  '0-1': [0.46, 0.988, '4n 9 12 19 21 24 31 33 36 40 43 45 48 52 55 57 60 63', '2 4n 7 9 13 15 25 27 31 33 37 39 43 51 55 57 61 63', '6 15 18 25 27 30 34 37 39 42 46 49 51 54 58 63', '2 4n 6 10 12 15 18 22 24 27 30 34 36 39 42 48 51 54 58 60 63', '2 4n 7 9 13 16 19 21 25 28 31 33 37 40 43 45 52 57 61 63'],
  '2-3': [0.92, 1.058, '1 5 8 10 17 20 22 25 29 32n 34', '2 4 8 10 14 16 20 22 26 28 34', '2 4 7 11 14 16 19 23 26 29 31 34', '1 4 7 11 13 16 19 23 25 29 31 34', '1 4 8 10 14 17 20 22 26 29 33'],
  '3-4': [0.18, 0.998, '2 5 13 17 20 22', '2 4 14 16 20 22', '2 4 11 14 16 19 22', '2 4 7 11 13 16 19 22', '2 5 8 10 14 17 20 22'],
  '4-5': [0.92, 1.05, '1 3 20', '1', '1 4 6 9 13 16', '1 13 15', '1 4 7 10 12 16'],
  '6-8': [0.82, 1.008, '4 8 11 13 17', '1 5 7 11 13 17', '2 5 10 14 17', '2 4 7 10 14 17', '1 5 8 11 13 17'],
  '8-9': [0.84, 1.008, '1 5 7 10 14', '1 5 7 11 14', '1 4 8 11 14', '1 4 8 10 14', '1 5 7 11 14'],
  '9-11': [0.32, 1.028, '1 4 7 11 14 16 19 23', '1 4 8 10 14 16 20 22', '1 5 8 10 13 17 20 22', '1 5 7 10 13 17 19 22', '1 4 8 11 14 16 20 23'],
  '12-14': [0.96, 1.008, '18 20 23 27 30 32 35 39 41 44 47 51n 52', '0 2 6 8 12 14 18 20 24 26 30 32 36 38 41 44 48 50n 52', '2 5 9 12 14 17 21 24 26 29 33 36 38 41 45 48 50n 52', '2 5 9 11 14 17 21 23 26 29 33 35 38 41 45 47 50n 52', '0 3 6 8 12 15 18 20 24 27 30 32 36 39 41 44 48 51n 52'],
  '14-15': [0.62, 1.006, '1 3 7 11 13 16 20 24 26 29 32n 35', '1 4 6 11 13 17 19 24 26 30 32n 35', '1 4 6 10 14 17 19 23 27 30 32n 35', '1 3 6 9 14 16 19 23 27 29 33n 35', '1 4 7 11 13 17 20 24 26 30 33n 35'],
  '15-18': [0.16, 1.004, '2 5n 8 11 13 16 20 23 31 35 37 40', '2 5n 7 11 13 17 19 23 31 35 37 41', '2 4n 7 10 14 17 19 23 31 34 38 41', '2 4n 7 10 14 16 19 23 31 34 38 40', '2 5n 8 11 13 17 20 23 31 35 37 41'],
  '19-22': [0.52, 1.032, '10 14 17 19 22 26 29 31 34 38 41 43 46 49', '11 13 17 19 23 25 29 31 35 37 41 43 47 49', '11 13 16 20 23 25 28 32 35 37 40 44 47 49', '10 13 16 20 22 25 28 32 34 37 40 44 46 49', '11 14 17 19 23 26 29 31 35 38 41 43 47 49'],
  '22-23': [0.84, 1.008, '1 3 6 10 13 15 18 21', '1 3 7 9 13 15 19 21', '1 4 7 9 12 16 19 21', '1 4 6 9 12 16 18 21', '1 3 7 10 13 15 19 21'],
  '23-25': [0.66, 1.016, '2 4 7 11 14 16 19 23 26 28 31 35 38 40 43 47 49', '2 4 8 10 14 16 20 22 26 28 32 34 38 40 44 46 49', '2 5 8 10 13 17 20 22 25 29 32 34 37 41 44 46 49', '2 5 7 10 13 17 19 22 25 29 31 34 37 41 43 46 49', '2 4 8 11 14 16 20 23 26 28 32 35 38 40 44 47 49'],
  '26-28': [0.82, 1.03, '0 3 5 8 12 15 17 20 24 27 29', '3 5 9 11 15 17 21 23 27 29', '2 6 9 11 14 18 21 23 26 29', '2 6 11 14 18 20 23 26 29', '0 3 5 9 12 15 17 21 24 27 29'],
  '28-29': [0.54, 1.056, '1 5 8 10 14', '1 5 8 11 14', '1 4 7 11 14', '1 4 7 11 14', '1 5 8 10 14'],
  '29-32': [0.08, 0.988, '2 5 7 10 22 26', '2 5 7 11 13 17 19 23 25', '2 4 8 11 13 16 20 23 25', '2 4 8 10 13 16 20 22 25', '2 5 7 11 14 17 19 23 26'],
  '33-35': [0.8, 1.006, '1 5 15 26 29 33 36 38 41 45 48', '1 5 7 11 13 17 20 24 26 32 36 38 42 44 48', '2 5 7 10 14 17 20 23 27 30 32 35 39 42 44 48', '2 4 7 10 14 16 20 23 27 29 32 35 39 41 44 48', '1 5 8 11 13 17 21 24 26 30 33 36 38 42 45 48'],
  '35-36': [0.18, 0.996, '2 6 8 12 15 18', '2 6 8 11 15 18', '2 5 9 12 14 18', '2 5 9 11 14 18', '2 6 8 12 15 18'],
  '36-37': [0.02, 1.032, '6 12 14 17 21 24 26 29 33 35', '12 14 18 20 24 26 30 32 35', '15 18 20 23 27 30 32 35', '11 15 17 20 23 27 29 32 35', '9 12 14 18 21 24 26 30 33 35'],
  '38-39': [1.0, 1.03, '1 4 6 9 13 16 18 21 25', '0 4 6 10 12 16 18 22 25', '0 3 7 12 15 19 22 25', '0 3 7 9 15 19 21 25', '1 4 6 10 13 16 18 22 25'],
  '39-40': [0.7, 0.976, '1 4 8 10 14', '1 4 10 14', '1 5 8 11 14', '1 5 7 10 14', '1 4 8 11 14'],
  '42-43': [0.56, 0.996, '16 19 21 24 28 31 33 36 40', '15 19 21 25 27 31 33 37 40', '15 18 22 25 27 30 34 37 40', '15 18 22 24 27 30 34 36 40', '16 19 21 25 28 31 33 37 40'],
  '43-0': [0.78, 0.998, '1 4 6n 9 12 14 20 22', '1 4 8 12 14 17n 19', '1 3 6n 8 12 15 19 22', '1 6n 8 11 15 17n 19 22', '1 4 9 12 15 17n 20 22'],
}
/** The short walls between the wings: middle and width of each light, per floor. */
const PAIR: [number, number][] = [[1.65, 0.8], [3.1, 1.5]]
const CORE: Record<string, [number, number][][]> = {
  '5-6': [[[3.55, 0.8]], [[3.55, 0.8]], PAIR, PAIR, PAIR],
  '11-12': [PAIR, PAIR, PAIR, PAIR, PAIR].map((r) => r.map(([c, w]) => [c - 0.2, w] as [number, number])),
  '25-26': [[[1.8, 1.3]], [[2.6, 1]], [[2.7, 1.3]], [[1.8, 1.2]], [[1.8, 1.1]]],
  '37-38': [[[1.3, 0.8], [2.9, 1.5]], [], [[1.3, 0.8], [2.9, 1.5]], [[1.3, 0.8], [2.9, 1.5]], [[1.3, 0.8], [2.9, 1.5]]],
  '1-2': [PAIR, PAIR, PAIR, PAIR, PAIR].map((r) => r.map(([c, w]) => [c + 0.8, w] as [number, number])),
}
/** Wings with V columns under a cut-back base: tip corners, V count, how far each side of the base stops short. */
const WINGS: { t: [number, number]; n: number; back: [number, number]; roots: [number, number] }[] = [
  { t: [43, 0], n: 3, back: [8, 8], roots: [42, 1] }, { t: [3, 4], n: 0, back: [0.2, 0.2], roots: [2, 5] }, { t: [8, 9], n: 2, back: [1.5, 4], roots: [6, 11] }, { t: [14, 15], n: 4, back: [2, 16], roots: [12, 18] },
  { t: [22, 23], n: 3, back: [8, 8], roots: [19, 25] }, { t: [28, 29], n: 2, back: [6, 6], roots: [26, 32] }, { t: [35, 36], n: 2, back: [12, 5], roots: [33, 37] }, { t: [39, 40], n: 2, back: [6, 6], roots: [38, 41] },
]
/** Four slender flues on the south wing's roof, seen in one photograph only: on its sight lines, where their tops agree on one height. */
const FLUES: XY[] = [[-6.8, -62.2], [-4.2, -58.95], [-1.4, -55.9], [1.4, -52.85]]
/** Ground-floor glazing in the rust-red base: facade, from, to. */
const GLAZED: [string, number, number][] = [['0-1', 9, 38], ['0-1', 41, 58], ['2-3', 2, 17], ['2-3', 31, 37.5], ['3-4', 1, 13], ['6-8', 10, 17.5], ['12-14', 46, 52], ['23-25', 14, 37], ['26-28', 20, 26], ['29-32', 7, 12], ['36-37', 6, 10], ['36-37', 13.5, 34], ['38-39', 3, 20], ['42-43', 4, 20]]

const sub = (a: XY, b: XY): XY => [a[0] - b[0], a[1] - b[1]]
const len = (a: XY) => Math.hypot(a[0], a[1])
const toward = (a: XY, b: XY, d: number): XY => { const v = sub(b, a), l = len(v); return [a[0] + (v[0] / l) * d, a[1] + (v[1] / l) * d] }
const mix = (a: XY, b: XY, t: number): XY => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
/** A wall seen from outside: metres from its left end, height, metres out. */
type At = { at: (u: number, z: number, d?: number) => V3; n: V3; L: number }
function wallOf(a: XY, b: XY): At {
  const v = sub(b, a), L = len(v), t: XY = [v[0] / L, v[1] / L], n: V3 = [t[1], -t[0], 0]
  return { L, n, at: (u, z, d = 0) => [a[0] + t[0] * u + n[0] * d, a[1] + t[1] * u + n[1] * d, z] }
}
const rect = (p: Part, w: At, u0: number, u1: number, z0: number, z1: number, d = 0) => face(p, [w.at(u0, z0, d), w.at(u1, z0, d), w.at(u1, z1, d), w.at(u0, z1, d)], w.n)
/** Ear clipping for a plan polygon, either way round. */
function plan(p: Part, ring: XY[], z: number | ((x: number, y: number) => number), up = true) {
  const zz = typeof z === 'number' ? () => z : z, X = (a: XY, b: XY, c: XY) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  const area = ring.reduce((s, a, i) => { const b = ring[(i + 1) % ring.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0), r = area > 0 ? [...ring] : [...ring].reverse()
  while (r.length > 2) {
    let done = false
    for (let i = 0; i < r.length && !done; i++) {
      const a = r[(i + r.length - 1) % r.length], b = r[i], c = r[(i + 1) % r.length]
      if (X(a, b, c) <= 1e-9 || r.some((q) => q !== a && q !== b && q !== c && X(a, b, q) >= 0 && X(b, c, q) >= 0 && X(c, a, q) >= 0)) continue
      face(p, [a, b, c].map(([x, y]) => [x, y, zz(x, y)] as V3), [0, 0, up ? 1 : -1]); r.splice(i, 1); done = true
    }
    if (!done) throw new Error('plan: not a simple ring')
  }
}

function build(detail: boolean) {
  const FOOT = detail ? FOOT_DETAIL : FOOT_LOW
  const white = new Part(), win = new Part(), rust = new Part(), roof = new Part(), solar = new Part(), grey = new Part()

  // ---- the white storeys
  const lights = (key: string, k: number): [number, number][] => {
    if (CORE[key]) return CORE[key][k]
    const w = WINDOWS[key]
    return w ? (w[k + 2] as string).split(' ').map((s) => [w[0] + parseInt(s) * w[1], s.endsWith('n') ? 0.75 : 1.36]) : []
  }
  IDS.forEach((id, i) => {
    const nx = IDS[(i + 1) % IDS.length], key = `${id}-${nx}`, w = wallOf(C[id], C[nx])
    if (!detail) rect(white, w, 0, w.L, Z0, TOP)
    else { rect(white, w, 0, w.L, Z0, F0 + 0.12); rect(white, w, 0, w.L, F0 + 5 * F - 0.12, TOP) }
    for (let k = 0; k < 5; k++) {
      const z0 = F0 + k * F + 0.12, z1 = F0 + (k + 1) * F - 0.12, zt = z1 - 0.82, R = 0.16
      if (detail && k) { rect(white, w, 0, w.L, z0 - 0.24, z0); rect(grey, w, 0, w.L, z0 - 0.15, z0 - 0.09, 0.035) }
      let u = 0
      for (const [c, b] of lights(key, k)) {
        const a = Math.max(0.12, c - b / 2), e = Math.min(w.L - 0.12, c + b / 2)
        if (!detail) { rect(win, w, a, e, z0 + 0.05, z1 - 0.05, 0.05); continue }
        rect(white, w, u, a, z0, z1); u = e
        rect(win, w, a, e, z0, z1, -R); rect(white, w, a, e, zt, zt + 0.09, -R + 0.04)
        const q = (p0: V3, p1: V3, p2: V3, p3: V3, out: V3) => face(white, [p0, p1, p2, p3], out), t: V3 = [-w.n[1], w.n[0], 0]
        q(w.at(a, z0), w.at(a, z1), w.at(a, z1, -R), w.at(a, z0, -R), t); q(w.at(e, z0), w.at(e, z1), w.at(e, z1, -R), w.at(e, z0, -R), [-t[0], -t[1], 0])
        q(w.at(a, z1), w.at(e, z1), w.at(e, z1, -R), w.at(a, z1, -R), [0, 0, -1]); q(w.at(a, z0), w.at(e, z0), w.at(e, z0, -R), w.at(a, z0, -R), [0, 0, 1])
        // the opened shutter, folded back beside the window
        for (const [s, o] of [[e, 0.4]]) {
          if (s + o < 0.05 || s + o > w.L - 0.05) continue
          face(white, [w.at(s, z0), w.at(s, z1), w.at(s + o * 0.3, z1, 0.24), w.at(s + o * 0.3, z0, 0.24)], o < 0 ? t : [-t[0], -t[1], 0])
          face(white, [w.at(s + o, z0), w.at(s + o, z1), w.at(s + o * 0.3, z1, 0.24), w.at(s + o * 0.3, z0, 0.24)], w.n)
          for (const [z, d] of [[z0, -1], [z1, 1]]) face(white, [w.at(s, z), w.at(s + o, z), w.at(s + o * 0.3, z, 0.24)], [0, 0, d])
        }
      }
      if (detail) rect(white, w, u, w.L, z0, z1)
    }
  })
  plan(grey, RING, Z0, false)
  if (detail) {
    const inner = grow(RING, -0.35)
    plan(roof, inner, TOP - 0.25)
    RING.forEach((a, i) => { const j = (i + 1) % RING.length, b = RING[j], c = inner[i], d = inner[j]; face(white, [[...a, TOP], [...b, TOP], [...d, TOP], [...c, TOP]], [0, 0, 1]); face(white, [[...c, TOP], [...d, TOP], [...d, TOP - 0.25], [...c, TOP - 0.25]], [a[1] - b[1], b[0] - a[0], 0]) })
  } else plan(roof, RING, TOP)

  // ---- roof: rows of tilted solar panels along every wing, plant room, four flues
  for (const { t: [b, c], roots: [a, d] } of WINGS) {
    const ax = mix(C[a], C[d], 0.5), tip = mix(C[b], C[c], 0.5), L = len(sub(tip, ax)), step = detail ? 2.9 : 5.8, dir = sub(tip, ax)
    for (let s = L * 0.1; s < L - 5; s += step) {
      const k = s / L, k1 = (s + step * 0.62) / L, inset = 0.14, z = TOP + 0.1
      const p0 = mix(mix(C[a], C[b], k), mix(C[d], C[c], k), inset), p1 = mix(mix(C[a], C[b], k), mix(C[d], C[c], k), 1 - inset), q0 = mix(mix(C[a], C[b], k1), mix(C[d], C[c], k1), inset), q1 = mix(mix(C[a], C[b], k1), mix(C[d], C[c], k1), 1 - inset)
      const south = dir[1] < 0, [lo0, lo1, hi0, hi1] = south ? [q0, q1, p0, p1] : [p0, p1, q0, q1]
      face(solar, [[...lo0, z], [...lo1, z], [...hi1, z + 0.55], [...hi0, z + 0.55]], [0, 0, 1])
      // a closed wedge standing on the roof
      const foot = TOP - (detail ? 0.3 : 0.05), away = (a: XY, b: XY): V3 => [a[0] - b[0], a[1] - b[1], 0]
      face(solar, [[...hi0, foot], [...hi1, foot], [...hi1, z + 0.55], [...hi0, z + 0.55]], away(hi0, lo0))
      face(solar, [[...lo0, foot], [...lo1, foot], [...lo1, z], [...lo0, z]], away(lo0, hi0))
      face(solar, [[...lo0, foot], [...hi0, foot], [...hi0, z + 0.55], [...lo0, z]], away(lo0, lo1)); face(solar, [[...lo1, foot], [...hi1, foot], [...hi1, z + 0.55], [...lo1, z]], away(lo1, lo0))
    }
  }
  const block = (p: Part, r: XY[], z0: number, z1: number) => { r.forEach((a, i) => { const b = r[(i + 1) % r.length]; face(p, [[...a, z0], [...b, z0], [...b, z1], [...a, z1]], [b[1] - a[1], a[0] - b[0], 0]) }); plan(p, r, z1) }
  const box = (x: number, y: number, a: number, b: number): XY[] => [[x - a, y - b], [x + a, y - b], [x + a, y + b], [x - a, y + b]]
  block(grey, box(-2.1, -21.1, 2.1, 2), TOP - 0.3, 28.3)
  for (const [x, y] of FLUES) block(grey, box(x, y, 0.2, 0.2), TOP - 0.3, 26.8)

  // ---- the ground floor: rust-red steel, set back, cut away under the wing tips
  const D = 1.3, base = Object.fromEntries(grow(RING, -D).map((p, i) => [IDS[i], p])) as Record<number, XY>, bent = { ...base }
  for (const { t: [b, c], back, roots: [a, d] } of WINGS) { bent[b] = toward(base[b], base[a], back[0]); bent[c] = toward(base[c], base[d], back[1]) }
  const BASE = IDS.map((i) => bent[i])
  BASE.forEach((a, i) => { const w = wallOf(a, BASE[(i + 1) % BASE.length]); rect(rust, w, 0, w.L, -FOOT, Z0) })
  const strip = (w: At, u0: number, u1: number, z0: number, z1: number, d: number, lean = 0.9) => {
    face(win, [w.at(u0 + lean * 0.2, z0, d), w.at(u1 + lean, z0, d), w.at(u1, z1, d), w.at(u0, z1, d)], w.n)
    if (detail) { const n = Math.max(2, Math.round((u1 - u0) / 1.9)); for (let i = 1; i < n; i++) { const u = u0 + ((u1 - u0) * i) / n; rect(grey, w, u - 0.05, u + 0.05, z0, z1, d + 0.03) } }
  }
  for (const [key, a, b] of GLAZED) { const [i, j] = key.split('-').map(Number); 
    // the glass ends where the base stops short under a tip
    const w = wallOf(C[i], C[j]), on = (q: XY) => ((q[0] - C[i][0]) * (C[j][0] - C[i][0]) + (q[1] - C[i][1]) * (C[j][1] - C[i][1])) / w.L
    strip(w, Math.max(a, on(bent[i]) + 0.3), Math.min(b, on(bent[j]) - 1.2), 0.25, 3.7, -D + 0.05)
  }
  strip(wallOf(bent[14], bent[15]), 4, 26, 0.25, 3.7, 0.05); strip(wallOf(bent[22], bent[23]), 4, 12, 0.25, 3.7, 0.05); strip(wallOf(bent[39], bent[40]), 2, 11, 0.25, 3.7, 0.05)

  // ---- V columns
  const leg = (w: At, top: number, bot: number) => {
    const h = 0.38, d = [-0.6, -1.25], r = (u: number, z: number): V3[] => [w.at(u - h, z, d[0]), w.at(u + h, z, d[0]), w.at(u + h, z, d[1]), w.at(u - h, z, d[1])]
    grey.loft([r(bot, 0), r(top, Z0)])
  }
  const quay = grow(RING, -0.4)
  for (const { t: [b, c], n } of WINGS) {
    // the quay the columns stand on: the drawn ground slumps to the canal here
    if (n) block(grey, [quay[IDS.indexOf(b)], quay[IDS.indexOf(c)], bent[c], bent[b]], -FOOT, -0.02)
    const w = wallOf(C[b], C[c]), span = Math.min(6.8, w.L / Math.max(1, n) - 0.4), m = (w.L - span * n) / 2
    for (let i = 0; i < n; i++) { const u = m + i * span; leg(w, u + 0.5, u + 2.7); leg(w, u + span - 0.5, u + span - 2.7) }
  }

  // ---- the glazed stair halls between the wings: a sloping rust-red roof over a glass front
  const cheek = (a: XY, b: XY, za: number, zb: number) => { const w = wallOf(a, b); face(rust, [w.at(0, -FOOT), w.at(w.L, -FOOT), w.at(w.L, zb), w.at(0, za)], w.n) }
  /** ring: plan; first `n` edges are the outside front. */
  const hall = (front: V3[], back: V3[]) => {
    const all = [...front, ...back]
    const z = (x: number, y: number) => all.find((v) => v[0] === x && v[1] === y)![2]
    plan(roof, all.map((v) => [v[0], v[1]] as XY), z)
    // its sides under the wings, where the base is set back and one can look in
    for (const [a, b] of [[front[front.length - 1], back[0]], [back[back.length - 1], front[0]]]) cheek([a[0], a[1]], [b[0], b[1]], Math.min(Z0, a[2]), Math.min(Z0, b[2]))
    for (let i = 0; i < front.length - 1; i++) {
      const p = front[i], q = front[i + 1], w0 = wallOf([p[0], p[1]], [q[0], q[1]]), w = w0, zt = (u: number) => p[2] + ((q[2] - p[2]) * u) / w.L, B = 1
      face(rust, [w.at(0, -FOOT), w.at(w.L, -FOOT), w.at(w.L, q[2]), w.at(0, p[2])], w.n)
      if (w.L < 6) continue
      const a = 0.9, b = w.L - 0.9, lo = (u: number) => Math.max(0.3, zt(u) - B)
      const pts: V3[] = [w.at(a, 0.15, 0.05), w.at(b, 0.15, 0.05), w.at(b, lo(b), 0.05), w.at(a, lo(a), 0.05)]
      face(win, pts, w.n)
      if (detail) { const n = Math.round(w.L / 1.7); for (let k = 1; k < n; k++) { const u = a + ((b - a) * k) / n; face(grey, [w.at(u - 0.05, 0.15, 0.08), w.at(u + 0.05, 0.15, 0.08), w.at(u + 0.05, lo(u), 0.08), w.at(u - 0.05, lo(u), 0.08)], w.n) } }
    }
  }
  // each front runs with its outside on the right
  hall([[18.7, 32.8, 3.4], [1.8, 40.5, 7.7], [-1.1, 39.9, 7.7]], [[1.81, 16.44, 5.1], [6.35, 16.88, 4.2]])
  hall([[-16.6, 32.6, 3.2], [-27.7, 37.2, 8.9], [-49.4, 31.4, 3.5]], [[-19.62, 14.3, 5], [-13.25, 15.28, 5]])
  hall([[30.6, -18.9, 3.7], [46.7, -2.6, 7.6], [45.5, 5.88, 8.4]], [[20.19, -3, 5.1], [17.68, -6.8, 4.2]])
  hall([[-52, -19.8, 7.6], [-52, -24.6, 7.6], [-45.5, -42.4, 3.4]], [[-31.44, -22.51, 4.6], [-32.36, -18.36, 5.4]])

  // ---- terraces: the south deck beside its hall, and the podium in the north-east notch
  {
    const deck: XY[] = [[46.7, -2.6], [66.7, 13.33], [45.5, 5.88]], w = wallOf(deck[0], deck[1])
    plan(roof, deck, 4.2); rect(rust, w, 0, w.L, -FOOT, 4.2); cheek(deck[1], deck[2], Z0, Z0); strip(w, 1, 19, 0.2, 3.1, 0.05)
    const T1: XY = [94.8, 58.38], T2: XY = [89.6, 40], G1: XY = [99.4, 59.2], G2: XY = [101.9, 55], Z = 4.2
    const r: XY[] = [[29.7, 17], T2, T1, [56.7, 51.6], [52, 48.9], [28.4, 20.3]]
    plan(roof, r, Z)
    cheek([29.7, 17], T2, Z0, Z0); cheek([52, 48.9], [28.4, 20.3], Z0, Z0)
    const f = wallOf(T1, [56.7, 51.6]); rect(rust, f, 0, f.L, -FOOT, Z); strip(f, 1, 17, 0.2, 3.1, 0.05)
    const g = wallOf([56.7, 51.6], [52, 48.9]); rect(rust, g, 0, g.L, -FOOT, Z)
    face(rust, [[...G1, 0], [...T1, 0], [...T1, Z]], [-0.17, 0.98, 0]); face(rust, [[...T2, 0], [...G2, 0], [...T2, Z]], [0.77, -0.63, 0])
    face(grey, [[...G1, 0], [...T1, Z], [...T2, Z]], [1, 0, 1]); face(grey, [[...G1, 0], [...G2, 0], [...T2, Z]], [1, 0, 1])
    for (const [a, b] of [[T2, G2], [G2, G1], [G1, T1]] as [XY, XY][]) { const s = wallOf(a, b); rect(rust, s, 0, s.L, -FOOT, 0) }
  }

  for (const p of [white, win, rust, roof, solar, grey]) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] += FOOT
  ship('UN City', detail ? 'copenhagen-un-city.detail' : 'copenhagen-un-city', [
    { part: white, material: finish('white-shutter', 0xeeefec, 0.6) },
    { part: win, material: { ...PALETTE.window, color: 0x4c5b64 } },
    { part: rust, material: finish('weathering-steel', 0x6f3b27, 0.85) },
    { part: roof, material: PALETTE.roof },
    { part: solar, material: finish('solar-panel', 0x4d565f, 0.5) },
    { part: grey, material: finish('concrete', 0xb3b1ab) },
  ], { bearing: 0, osm: 'way/215357647', height: 24 }, detail ? 40000 : 5000, detail ? 1_500_000 : 250_000)
}
const FOOT_LOW = 3.15, FOOT_DETAIL = 3.25

if (import.meta.main) { build(false); build(true) }
