/**
 * Red Bull Arena (former Zentralstadion), Leipzig: the football stadium of 2004 inside the bank of the old bowl, as it stood in 2025.
 * Original procedural geometry, CC0-1.0.
 *
 *   bun generators/leipzig-red-bull-arena.ts   writes models/leipzig-red-bull-arena.glb and .detail.glb
 *   (--draft skips the closing step, which takes some minutes; --low or --detail writes one file)
 *
 * Frame: x east, y north, z up, turned to the long axis of the pitch (bearing 341.12, from OSM). The origin is the middle of the roof ring; the middle of the pitch lies at (-0.5, 2.2).
 *
 * MEASURED
 *   OSM way/8015060, relation/1532141 and the footway bridges (ODbL): outline of deck and annex, axis, position, line of the bridges.
 *   DL-DE-BY-2.0 GeoSN DOM1 and DGM1 (geodaten.sachsen.de), survey of 2023-01-09, and DOP20: roof surfaces, ring, arches, opening, annex, decks of the bridges, ground. The heights in the
 *     tables below are metres over 105.90 m DHHN2016; the map stands y = 0 at about 105.35 m. The four quarters agree within 0.3 m and share one table.
 *     OSM's height of 46.5 m is the ridge of the side roofs; the arches rise to 56.4 m.
 *   The camera of the 2022 aerial was solved on roof points. It gave the gallery, the glass front, the tiers' rows and the columns (about 0.5 m).
 * PHOTOS (Wikimedia Commons)
 *   "Leipzig stadium.jpg", Arne Müseler, CC BY-SA 3.0 de, 2022: roof, east front, annex. "Red Bull arena, Leipzig von oben Zentralstadion.jpg", Philipp, CC BY 2.0, 2011: the open west side.
 *   "Red Bull Arena Leipzig (1 von 1).jpg", Alexander Rumpel, CC BY-SA 4.0, 2024: from the south. "Red Bull Arena Panorama cropped.jpg", Markus Unger, CC BY 2.5, 2017: inside.
 *   "Red Bull Arena - Leipzig (DED5) - 2025-11-25 - 5, 7, 8, 10.jpg", Chabe01, CC BY-SA 4.0: east front from the bank.
 *   "Leipzig Elsterbecken Sportforum Red-Bull-Arena.jpg", Dirk Bindmann, CC BY-SA 4.0, 2023: from the south-west.
 *   "RB Leipzig vs Hamburger SV, 18 October 2025.jpg" and "(b)", Thomas Dahlstrøm Nielsen, CC BY 4.0: the seats as they are now, red with pale fields.
 *   "RB Leipzig- Union Berlin 31, 2020 08 46 44 543000.jpeg" and "08 47 42 779000.jpeg", Berlinschneid, CC BY-SA 4.0: the open north deck; arches and ring lit at night.
 * PUBLISHED  de.wikipedia "Red Bull Arena (Leipzig)": architects, designers of the roof, two leaning arches braced by cables.
 * ESTIMATED  rows and slope of the upper tier (from its rim and foot), lower chords and girders under the roof, depth of the west rooms, kiosks, boxes in the east stand, thickness of decks and roof.
 * INVENTED   doors at the bridges, plant on the annex, the exact edges of the pale seat fields, benches, place of the lamps along the chords.
 *   The annex's wall is plain: no photo shows it close by.
 *
 * Signs on arches and south roof are blank and the seats carry no letters: no club or sponsor marks. The pitch is drawn with its lines, on a closed floor just over the terrain, as in
 * the other stadiums, since the map's own ground there is only grass. The bank, its stairs, the old main building and the bell tower are not part of the model; the
 * stay cables are thin rods in the detail model only.
 *
 * BRIDGES. Fourteen footbridges from the gallery decks to the bank are the model's, walking surface and rails, and end where their deck meets the drawn terrain, at places some metres past
 * the end of the OSM way. The short links are tongues of the deck. catalog/roadways holds the profile in EGM96: the geoid lies 44.07 m over the ellipsoid here in GCG2016 (DHHN2016, BKG) and
 * 44.49 m in EGM96 (15' grid, NGA), so EGM96 heights are 0.43 m less than DHHN2016, good to a few decimetres at best because of the coarse EGM96 grid.
 */
import { writeFileSync } from 'node:fs'
import { closeUp, roomFor } from './close-backs'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish, FLOODLIGHT, PALETTE } from './palette'

const LIFT = 0.55 // the map stands y = 0 at 105.35 m a.s.l.; all heights below are over 105.90 m
type XY = [number, number]
const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]
const sub = (a: V3, b: V3): V3 => add(a, b, -1)
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const crs = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const unit = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
const mix = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
/** Straight lines through a table of [x, y]. */
const table = (t: XY[]) => (x: number) => {
  if (x <= t[0][0]) return t[0][1]
  for (let i = 1; i < t.length; i++) if (x <= t[i][0]) return t[i - 1][1] + ((t[i][1] - t[i - 1][1]) * (x - t[i - 1][0])) / (t[i][0] - t[i - 1][0])
  return t[t.length - 1][1]
}
const range = (a: number, b: number, n: number) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n)

// ---------------------------------------------------------------- plan: azimuth a in degrees clockwise from the model's north (-z), radius r
const rad = Math.PI / 180
const pol = (a: number, r: number, z: number): V3 => [r * Math.sin(a * rad), r * Math.cos(a * rad), z]
const out = (a: number): V3 => [Math.sin(a * rad), Math.cos(a * rad), 0]
/** 0 at the north and south ends, 90 at the sides: roof and ring are symmetrical about both axes. */
const fold = (a: number) => { const q = ((a % 180) + 180) % 180; return Math.min(q, 180 - q) }
const edgeT = table([[0, 113], [15, 112.6], [24, 111.2], [30, 110.2], [45, 107.8], [60, 105.4], [75, 104.3], [90, 104.2]])
const roofR = (a: number) => edgeT(fold(a))

// ---------------------------------------------------------------- roof heights (DOM1)
const HX = 44.5, HY = 62.3 // half the opening
const crown = table([[0, 45.8], [8, 45.7], [16, 45.4], [24, 45], [32, 44.4], [40, 43.6], [48, 42.5], [56, 41.2], [64, 39.6], [72, 37.9], [80, 36], [88, 33.8], [96, 31.4], [104, 28.9]])
const fall = table([[0, 0.044], [32, 0.04], [48, 0.034], [56, 0.028], [64, 0.014], [72, 0], [104, 0]])
const sideZ = (x: number, y: number) => crown(Math.abs(y)) - fall(Math.abs(y)) * (Math.abs(x) - 64)
const endZ = (y: number) => 38.72 - 0.249 * (Math.abs(y) - HY)
const roofZ = (x: number, y: number) => (Math.abs(x) < HX && Math.abs(y) > HY - 1 ? endZ(y) : sideZ(x, y))
const edgeZ = (a: number) => { const p = pol(a, roofR(a), 0), f = fold(a); return f < 22 ? endZ(p[1]) : f > 25 ? sideZ(p[0], p[1]) : (endZ(p[1]) * (25 - f) + sideZ(p[0], p[1]) * (f - 22)) / 3 }
const chordZ = (a: number) => edgeZ(a) - 2.1 - 1.7 * Math.sin(fold(a) * rad) ** 2 // lower chord of the ring truss
/** Where the ray from the axis point through the edge crosses a line of constant y (x of the roof's edge there). */
const edgeX = (y: number) => { let x = 60; for (let i = 0; i < 60; i++) { const a = Math.atan2(x, Math.abs(y)) / rad, r = edgeT(Math.min(90, a)); x = 0.5 * x + 0.5 * Math.sqrt(Math.max(1, r * r - y * y)) } return x }
const edgeY = (x: number) => { let y = 100; for (let i = 0; i < 60; i++) { const a = Math.atan2(Math.abs(x), y) / rad, r = edgeT(Math.min(90, a)); y = 0.5 * y + 0.5 * Math.sqrt(r * r - x * x) } return y }
const YT = edgeY(HX)

// ---------------------------------------------------------------- arches: nodes at the struts, straight tubes between them
const ARCH: V3[] = ([[57.9, 8.75, 55.5], [57.1, 26.2, 54], [55.5, 43.7, 50.8], [53.4, 61.2, 46.1], [50.3, 78.6, 39.6], [47, 92, 33.5]] as V3[])
const FOOT: V3 = [43.6, YT + 0.4, 28.5]
const archX = table([...ARCH.map((p): XY => [p[1], p[0]]), [FOOT[1], FOOT[0]]])
/** The line under each arch where the translucent strip along the opening ends and the metal roof begins. */
const stripX = (y: number) => HX + Math.max(0, archX(Math.abs(y)) - 43.6) * 0.56
const lowZ = table([[0, 41.2], [8.75, 41.1], [26.2, 40.2], [43.7, 38.6], [HY, 35.8]]) // lower chord inside the opening

// ---------------------------------------------------------------- bowl: a rounded rectangle round the pitch and a distance d from it
const PC: XY = [-0.5, 2.2], BX = 45.6, BY = 63.6, BR = 9
type St = { c: XY; n: XY; side: 'E' | 'N' | 'W' | 'S' | 'C'; k: number; aisle?: boolean }
const at = (s: St, d: number, z: number): V3 => [s.c[0] + s.n[0] * d, s.c[1] + s.n[1] * d, z]
/** Distance d at which a station's ray meets a polar curve. */
const reach = (s: St, R: (a: number) => number) => {
  let lo = 0, hi = 90
  for (let i = 0; i < 40; i++) { const d = (lo + hi) / 2, p = at(s, d, 0), a = Math.atan2(p[0], p[1]) / rad; if (Math.hypot(p[0], p[1]) < R(a)) lo = d; else hi = d }
  return lo
}
const norm = (a: number) => ((a % 360) + 360) % 360
const DL = 25, FRONT = 2.9, DECK = 15.1, SLAB = 14.2, HU = 17, SLOPE = 0.5625
const lowRow = (d: number) => FRONT + (d * (DECK - FRONT)) / DL
const upRow = (d: number) => HU + (d - DL) * SLOPE

/** The glazed gallery round the rim of the upper tier: floor height by azimuth. */
const galT = table([[33, 22.9], [47, 28], [60, 31], [77, 34.2], [90, 35.7]])
const gal = (a: number) => galT(fold(a))
const GAL0 = 33
/** Outer edge of the concourse deck (OSM outline), and the glass front of the east side. */
const deckT = table([[0, 114.6], [15, 113.8], [26, 112.6], [39, 110.7], [45, 109.8], [57.5, 107.6], [64, 106.4], [75, 106], [90, 106.2]])
const glassT = table([[17, 111.6], [24, 110.2], [45, 106.7], [60, 104.4], [68, 103.6], [76, 101.4], [90, 100.6], [102, 100.7], [116, 101.3], [126, 102.6], [147, 108]])
const G0 = 17.5, G1 = 126, AN0 = 124.5, AN1 = 235.5
const inGlass = (a: number) => a > G0 - 0.01 && a < G1 + 0.01
export const deckR = (a: number) => { const q = norm(a), f = deckT(fold(q)); return q > 64 && q < 124.4 ? Math.min(f, glassT(q) + 0.7) : f }
/** Outer wall of the southern annex (OSM outline). */
export const annexR = table([[124.5, 114.4], [133.9, 116.7], [141, 118.5], [146, 119.8], [152.6, 122.5], [165.1, 124.7], [172, 125.6], [180, 126.2], [186.7, 125.9], [195, 124.3], [201.7, 123.3], [207.4, 122], [213.6, 120.8], [219.5, 118.5], [226.3, 116.5], [235.5, 113.4]])
const ANZ = 23.6
/** The west gallery at the upper bridges' level; it dips to the lower bridge in the middle. */
const westZ = table([[238, 22.95], [256, 22.95], [265, 21.25], [275, 21.25], [284, 22.95], [303, 22.95]])
const WG0 = 238, WG1 = 303

// ---------------------------------------------------------------- bridges: OSM way, start and end [azimuth, radius], width, deck heights along it [m from the start, z], length to the ground
export type Bridge = { way: number; a: XY; b: XY; w: number; z: XY[]; len: number }
export const BRIDGES: Bridge[] = [
  { way: 1219657150, a: [243.2, 107.9], b: [244.5, 132.3], w: 4.2, z: [[0, 22.95], [20, 22.7], [40, 22.7]], len: 22.5 },
  { way: 1219657151, a: [269.7, 106.3], b: [269.6, 125], w: 4.2, z: [[0, 21.25], [15.5, 22.72], [40, 22.72]], len: 15.5 },
  { way: 1219657152, a: [296.2, 107.8], b: [295.1, 131.7], w: 4.2, z: [[0, 22.95], [20, 22.65], [40, 22.65]], len: 21 },
  { way: 35466353, a: [320.6, 111.4], b: [320.2, 124.5], w: 6, z: [[0, 15.1], [40, 15.05]], len: 14 },
  { way: 35466354, a: [344.8, 114.1], b: [344.4, 132], w: 5, z: [[0, 15.1], [40, 15.05]], len: 23.2 },
  { way: 35466355, a: [14.5, 113.7], b: [14.9, 133.6], w: 5, z: [[0, 15.1], [40, 15.05]], len: 23.2 },
  { way: 35466356, a: [38.9, 110.6], b: [39.5, 122.7], w: 5.6, z: [[0, 15.1], [40, 15]], len: 13.6 },
  { way: 1068358066, a: [63.6, 106.1], b: [64.5, 125.2], w: 4.4, z: [[0, 23], [40, 23.05]], len: 22 },
  { way: 1068358067, a: [116, 101.2], b: [115.4, 125], w: 4.4, z: [[0, 23], [40, 23.05]], len: 26 },
  { way: 1068358064, a: [152.6, 122.5], b: [151.6, 141.3], w: 4, z: [[0, 19.25], [40, 19.1]], len: 18.3 },
  { way: 35466344, a: [165.1, 124.7], b: [164.8, 137.4], w: 5, z: [[0, 15.1], [40, 15]], len: 13 },
  { way: 1068358057, a: [179.7, 126.2], b: [179.7, 136.7], w: 6.5, z: [[0, 15.15], [40, 15.25]], len: 12.6 },
  { way: 35466345, a: [195, 124.3], b: [195.2, 133], w: 4.6, z: [[0, 15.1], [40, 14.95]], len: 12.5 },
  { way: 1068358063, a: [207.4, 122], b: [208.3, 138.3], w: 4, z: [[0, 19.25], [40, 19]], len: 17.6 },
]
/** Short links over the gap between the deck and the bank, part of the gangway: azimuth, metres past the edge. */
export const LINKS: XY[] = [[45, 10.4], [57.5, 5.6], [122.4, 9.8], [133.9, 4], [141, 6.4], [219.5, 6.2], [226.4, 3.4], [237.8, 5.9], [302, 6.4], [313.7, 10.6]]

export function build(hi: boolean) {
  const W = new Part(), R = new Part(), S = new Part(), G = new Part(), D = new Part(), P = new Part(), L = new Part()

  const poly = (p: Part, v: V3[], hint: V3, n?: V3[]) => {
    const flip = (a: V3, b: V3, c: V3) => dot(crs(sub(b, a), sub(c, a)), hint) < 0
    for (let i = 1; i < v.length - 1; i++) {
      const t: V3[] = [v[0], v[i], v[i + 1]], m = n && [n[0], n[i], n[i + 1]]
      if (Math.hypot(...crs(sub(t[1], t[0]), sub(t[2], t[0]))) < 1e-5) continue
      if (m) p.tri(t[0], t[1], t[2], undefined, undefined, undefined, m)
      else if (flip(t[0], t[1], t[2])) p.tri(t[0], t[2], t[1])
      else p.tri(t[0], t[1], t[2])
    }
  }
  /** A round tube along a path, mitred at the bends and shaded round. */
  const tube = (p: Part, path: V3[], r: number, n: number, shut = false, caps = true, turn = 0.5) => {
    const N = path.length, rings: V3[][] = [], dirs: V3[][] = []
    path.forEach((q, i) => {
      const a = shut ? path[(i + N - 1) % N] : path[Math.max(0, i - 1)], b = shut ? path[(i + 1) % N] : path[Math.min(N - 1, i + 1)]
      const t = unit(sub(b, a)), u = unit(crs(t, Math.abs(t[2]) > 0.95 ? [1, 0, 0] : [0, 0, 1])), v = crs(u, t)
      const d = Array.from({ length: n }, (_, k): V3 => { const w = (2 * Math.PI * (k + turn)) / n; return add(add([0, 0, 0], u, Math.cos(w)), v, Math.sin(w)) })
      dirs.push(d); rings.push(d.map((m) => add(q, m, r)))
    })
    for (let i = 0; i < (shut ? N : N - 1); i++) for (let k = 0; k < n; k++) {
      const j = (i + 1) % N, l = (k + 1) % n, v = [rings[i][k], rings[i][l], rings[j][l], rings[j][k]]
      poly(p, v, add(dirs[i][k], dirs[i][l]), [dirs[i][k], dirs[i][l], dirs[j][l], dirs[j][k]])
    }
    if (!shut && caps) { poly(p, rings[0], sub(path[0], path[1])); poly(p, rings[N - 1], sub(path[N - 1], path[N - 2])) }
  }
  const bar = (p: Part, a: V3, b: V3, r: number, n = 3, caps = false, turn = 0.5) => tube(p, [a, b], r, n, false, caps, turn)
  /** A box along a line in plan: from a to b, `w` wide, from z0 to z1 at each end. */
  const beam = (p: Part, a: V3, b: V3, w: number, h: number, faces = 'tbse') => {
    const t = unit([b[0] - a[0], b[1] - a[1], 0]), s: V3 = [-t[1], t[0], 0], q = (o: V3, k: number, z: number): V3 => [o[0] + s[0] * k * w / 2, o[1] + s[1] * k * w / 2, o[2] + z]
    if (faces.includes('t')) poly(p, [q(a, -1, h), q(b, -1, h), q(b, 1, h), q(a, 1, h)], [0, 0, 1])
    if (faces.includes('b')) poly(p, [q(a, -1, 0), q(b, -1, 0), q(b, 1, 0), q(a, 1, 0)], [0, 0, -1])
    if (faces.includes('s')) for (const k of [-1, 1]) poly(p, [q(a, k, 0), q(b, k, 0), q(b, k, h), q(a, k, h)], [s[0] * k, s[1] * k, 0])
    if (faces.includes('e')) for (const [o, k] of [[a, -1], [b, 1]] as [V3, number][]) poly(p, [q(o, -1, 0), q(o, 1, 0), q(o, 1, h), q(o, -1, h)], [t[0] * k, t[1] * k, 0])
  }
  /** A solid between two polar curves, a0 to a1 in steps, from z0 to z1. Faces: t b o(uter) i(nner) e(nds). */
  const arc = (p: Part, as: number[], r0: (a: number) => number, r1: (a: number) => number, z0: (a: number) => number, z1: (a: number) => number, faces = 'tboie', q: Partial<Record<string, Part>> = {}) => {
    const f = (c: string) => (faces.includes(c) ? (q[c] ?? p) : null)
    for (let i = 0; i + 1 < as.length; i++) {
      const a = as[i], b = as[i + 1], n = out((a + b) / 2), P4 = (r: (a: number) => number, z: (a: number) => number): V3[] => [pol(a, r(a), z(a)), pol(b, r(b), z(b))]
      const [ot0, ot1] = P4(r1, z1), [ob0, ob1] = P4(r1, z0), [it0, it1] = P4(r0, z1), [ib0, ib1] = P4(r0, z0)
      const T = f('t'), B = f('b'), O = f('o'), I = f('i')
      const u: V3 = [0, 0, 1], d: V3 = [0, 0, -1], na = out(a), nb = out(b), ma: V3 = [-na[0], -na[1], 0], mb: V3 = [-nb[0], -nb[1], 0] // shaded round
      if (T) poly(T, [it0, ot0, ot1, it1], u, [u, u, u, u])
      if (B) poly(B, [ib0, ob0, ob1, ib1], d, [d, d, d, d])
      if (O) poly(O, [ob0, ob1, ot1, ot0], n, [na, nb, nb, na])
      if (I) poly(I, [ib0, ib1, it1, it0], [-n[0], -n[1], 0], [ma, mb, mb, ma])
    }
    const E = f('e')
    if (E) for (const [a, k] of [[as[0], -1], [as[as.length - 1], 1]] as XY[]) { const n = out(a + 90 * k); poly(E, [pol(a, r0(a), z0(a)), pol(a, r1(a), z0(a)), pol(a, r1(a), z1(a)), pol(a, r0(a), z1(a))], n) }
  }
  const c = (v: number) => () => v
  /** A lamp's lens and, in the detail model, the rim that joins it to its housing, so that it does not vanish seen from above. */
  const lamp = (a: V3, b: V3, h: number, n: V3, o: number) => {
    L.lens(a, b, h, n, o); if (!hi) return
    const t = unit(sub(b, a)), f = unit(add(n, t, -dot(n, t))), v = crs(f, t), q = (p: V3, k: number, d: number): V3 => add(add(p, f, o - d), v, (k * h) / 2)
    for (const k of [-1, 1]) poly(W, [q(a, k, 0), q(b, k, 0), q(b, k, 0.075), q(a, k, 0.075)], [v[0] * k, v[1] * k, v[2] * k])
    for (const [p, k] of [[a, -1], [b, 1]] as [V3, number][]) poly(W, [q(p, -1, 0), q(p, 1, 0), q(p, 1, 0.075), q(p, -1, 0.075)], [t[0] * k, t[1] * k, t[2] * k])
  }
  const steps = (a: number, b: number, d: number) => range(a, b, Math.max(1, Math.round((b - a) / d)))

  // ============================================================== roof skin
  const T = 0.5
  const grad = (f: (x: number, y: number) => number, x: number, y: number): V3 => unit([-(f(x + 0.5, y) - f(x - 0.5, y)), -(f(x, y + 2) - f(x, y - 2)) / 4, 1])
  const ys = range(-YT, YT, hi ? 32 : 12)
  for (const s of [1, -1]) {
    const cols = (y: number) => { const e = Math.abs(y) > YT - 0.01 ? HX : edgeX(y), b = Math.min(e, stripX(y)); return [HX, b, b + (e - b) / 2, e] }
    const v = (x: number, y: number, d = 0): V3 => [s * x, y, sideZ(x, y) - d]
    for (let i = 0; i + 1 < ys.length; i++) {
      const A = cols(ys[i]), B = cols(ys[i + 1]), y0 = ys[i], y1 = ys[i + 1]
      for (let k = 0; k < 3; k++) {
        const x = [A[k], A[k + 1], B[k + 1], B[k]], y = [y0, y0, y1, y1], q = x.map((_, j) => v(x[j], y[j]))
        poly(R, q, [0, 0, 1], x.map((_, j) => { const g = grad(sideZ, x[j], y[j]); return [s * g[0], g[1], g[2]] }))
        poly(D, x.map((_, j) => v(x[j], y[j], T)), [0, 0, -1])
      }
      poly(W, [v(A[3], y0), v(B[3], y1), v(B[3], y1, T), v(A[3], y0, T)], [s, 0, 0]) // eave
      const inner = (y: number) => HX + Math.max(0.05, Math.min(0.9, (YT - Math.abs(y)) * 0.2)), lo = (y: number) => (Math.abs(y) > HY ? Math.min(sideZ(HX, y), endZ(y)) - T - 0.08 : sideZ(HX, y) - 0.9)
      poly(W, [v(HX, y0), v(HX, y1), [s * HX, y1, lo(y1)], [s * HX, y0, lo(y0)]], [-s, 0, 0]) // side towards the opening and the end roofs
      {
        poly(W, [[s * HX, y0, lo(y0)], [s * HX, y1, lo(y1)], [s * inner(y1), y1, lo(y1)], [s * inner(y0), y0, lo(y0)]], [0, 0, -1])
        poly(W, [[s * inner(y0), y0, lo(y0)], [s * inner(y1), y1, lo(y1)], v(inner(y1), y1, T - 0.05), v(inner(y0), y0, T - 0.05)], [s, 0, 0])
      }
    }
    // the strip's border and its ribs
    const line = ys.filter((y) => Math.abs(y) < YT - 4)
    tube(W, line.map((y) => v(stripX(y), y, -0.12)), hi ? 0.24 : 0.34, hi ? 5 : 3)
    tube(W, line.map((y) => v(HX + 0.25, y, -0.1)), hi ? 0.38 : 0.45, hi ? 6 : 3)
    if (hi) for (const y of range(-70, 70, 28)) bar(W, v(HX + 0.3, y, -0.05), v(stripX(y), y, -0.05), 0.13, 3)
    // the joint from the arch's haunch to the ring
    if (hi) for (const k of [1, -1]) { const y = 76 * k, e = edgeX(86); bar(W, v(stripX(y), y, -0.1), v(e - 0.3, 86 * k, -0.1), 0.2, 3, true) }
  }
  const xs = range(-HX, HX, hi ? 16 : 6)
  for (const k of [1, -1]) for (let i = 0; i + 1 < xs.length; i++) {
    const a = xs[i], b = xs[i + 1], ya = edgeY(a), yb = edgeY(b), v = (x: number, y: number, d = 0): V3 => [x, y * k, endZ(y) - d]
    poly(R, [v(a, HY), v(b, HY), v(b, yb), v(a, ya)], [0, 0, 1])
    poly(D, [v(a, HY, T), v(b, HY, T), v(b, yb, T), v(a, ya, T)], [0, 0, -1])
    poly(W, [v(a, HY), v(b, HY), v(b, HY, 1), v(a, HY, 1)], [0, -k, 0]); poly(W, [v(a, HY, 1), v(b, HY, 1), v(b, HY + 0.8, 1), v(a, HY + 0.8, 1)], [0, 0, -1]); poly(W, [v(a, HY + 0.8, 1), v(b, HY + 0.8, 1), v(b, HY + 0.8, T - 0.05), v(a, HY + 0.8, T - 0.05)], [0, k, 0])
    poly(W, [v(a, ya), v(b, yb), v(b, yb, T), v(a, ya, T)], [0, k, 0])
  }
  for (const k of [1, -1]) for (const s of [1, -1]) { const v = (y: number, d: number): V3 => [s * HX, y * k, endZ(y) - d]; poly(W, [v(HY, 0), v(HY, 1), v(HY + 0.8, 1), v(HY + 0.8, 0)], [s, 0, 0]) }
  // the large oval sign on the south roof, kept blank
  {
    const n = hi ? 40 : 12, e = (k: number, dx: number, i: number, h: number): V3 => { const w = (2 * Math.PI * i) / n, x = -1.5 + dx + 19.8 * k * Math.cos(w), y = -80.4 + 8 * (k > 0.99 ? 1 : k - 0.05) * Math.sin(w); return [x, y, endZ(y) + h] }
    for (let i = 0; i < n; i++) {
      poly(D, [e(1, 0, i, 0.12), e(1, 0, i + 1, 0.12), e(0.86, 1.6, i + 1, 0.12), e(0.86, 1.6, i, 0.12)], [0, 0, 1])
      poly(D, [e(1, 0, i, 0.12), e(1, 0, i + 1, 0.12), e(1, 0, i + 1, -0.1), e(1, 0, i, -0.1)], sub(e(1, 0, i + 0.5, 0), [-1.5, -80.4, endZ(80.4)]))
      poly(W, [e(0.86, 1.6, i, 0.12), e(0.86, 1.6, i + 1, 0.12), [0.1, -80.4, endZ(80.4) + 0.12]], [0, 0, 1])
    }
  }

  // ============================================================== ring truss
  const nodes = hi ? 72 : 32, az = (i: number) => (360 * i) / nodes
  const oR = (a: number) => roofR(a) + 2.7, oZ = (a: number) => edgeZ(a) - 1.2
  const Ro = Array.from({ length: nodes }, (_, i) => pol(az(i + 0.5), oR(az(i + 0.5)), oZ(az(i + 0.5))))
  const Ri = Array.from({ length: nodes }, (_, i) => pol(az(i), roofR(az(i)) + 0.05, edgeZ(az(i)) - 0.3))
  const Rl = Array.from({ length: nodes }, (_, i) => pol(az(i), roofR(az(i)) - 0.5, chordZ(az(i))))
  tube(W, Ro, hi ? 0.5 : 0.6, hi ? 7 : 5, true)
  tube(W, Ri, hi ? 0.42 : 0.45, hi ? 6 : 3, true)
  if (hi) tube(W, Rl, 0.28, 4, true)
  for (let i = 0; i < nodes; i++) {
    const j = (i + 1) % nodes, r = hi ? 0.2 : 0.3, n = 3
    bar(W, Ri[i], Ro[i], r, n); bar(W, Ri[j], Ro[i], r, n)
    if (hi) { bar(W, Rl[i + (i % 2) === nodes ? 0 : i + (i % 2)], Ro[i], 0.15, 3) }
  }

  // ============================================================== arches, struts, lower chords, stays, signs
  for (const s of [1, -1]) {
    const half = ARCH.map((p): V3 => [s * p[0], p[1], p[2]]), foot: V3 = [s * FOOT[0], FOOT[1], FOOT[2]], my = (p: V3): V3 => [p[0], -p[1], p[2]]
    const line = [foot, ...[...half].reverse(), ...half.map(my), my(foot)]
    tube(W, line, hi ? 0.78 : 0.85, hi ? 9 : 5)
    const low: V3[] = []
    for (const k of [1, -1]) half.forEach((p, i) => {
      const y = p[1] * k, a: V3 = [p[0], y, p[2]], b: V3 = [s * stripX(y), y, sideZ(stripX(y), y)]
      if (hi || i < 5) bar(W, a, b, hi ? 0.27 : 0.34, hi ? 6 : 3)
      if (i < 4) {
        const n: V3 = [s * (HX + 1.6), y * (i === 3 ? HY / 61.2 : 1), lowZ(Math.abs(y))]
        bar(W, [s * (HX + 0.5), n[1], sideZ(HX, y) - 0.7], n, hi ? 0.24 : 0.32, hi ? 6 : 3, i === 3); low.push(n)
      }
      if (hi) { // stays: down to the ring, and crossed ties between the struts
        const e = edgeX(y) - 1.2
        if (i < 5) bar(D, a, [s * e, y, sideZ(e, y)], 0.09, 3)
        if (i < 5) { const q = half[i + 1], y2 = q[1] * k; bar(D, a, [s * stripX(y2), y2, sideZ(stripX(y2), y2) + 0.3], 0.07, 3); if (i < 4) bar(D, [q[0], y2, q[2]], b, 0.07, 3) }
      }
    })
    low.sort((a, b) => a[1] - b[1])
    tube(W, low, hi ? 0.22 : 0.32, hi ? 6 : 3, false, true)
    // floodlights along the lower chord
    for (let i = 0; i + 1 < low.length; i++) for (const t of hi ? [0.12, 0.5, 0.88] : [0.5]) {
      const m = mix(low[i], low[i + 1], t), d = unit(sub(low[i + 1], low[i])), w = hi ? 1.9 : 4, a = add(add(m, d, -w), [0, 0, -0.55]), b = add(add(m, d, w), [0, 0, -0.55])
      bar(W, a, b, hi ? 0.38 : 0.55, 4, true, 0) // turned so that one flat side looks down at the pitch
      lamp(a, b, hi ? 0.5 : 0.7, [-s, 0, -1], hi ? 0.33 : 0.45)
      if (hi) for (const q of [a, b]) bar(W, add(q, d, q === a ? 0.2 : -0.2), add(add(q, d, q === a ? 0.2 : -0.2), [0, 0, 0.6]), 0.07, 3)
    }
    // the sign between the two middle struts: a plain white sail
    {
      const y = 8.4, f = (p: number, k: number, o: number): V3 => { const top: V3 = [s * 57.6, y * k, 54.4], bot: V3 = [s * (stripX(8.75) + 0.6), y * k, sideZ(stripX(8.75), 8.75) + 1.1]; const n = unit([sub(top, bot)[2] * s, 0, -sub(top, bot)[0] * s]); return add(mix(bot, top, p), n, o + 0.45) }
      const sag = hi ? [-1, -0.5, 0, 0.5, 1] : [-1, 1], edge = (k: number, p: number, o: number) => f(p ? 1 - 0.05 * (1 - k * k) : 0.09 * (1 - k * k), k, o)
      for (let i = 0; i + 1 < sag.length; i++) {
        const a = sag[i], b = sag[i + 1], n = sub(f(0.5, 0, 1), f(0.5, 0, 0)), m: V3 = [-n[0], -n[1], -n[2]]
        poly(W, [edge(a, 0, 0.1), edge(b, 0, 0.1), edge(b, 1, 0.1), edge(a, 1, 0.1)], n); poly(W, [edge(a, 0, -0.1), edge(b, 0, -0.1), edge(b, 1, -0.1), edge(a, 1, -0.1)], m)
        poly(W, [edge(a, 0, -0.1), edge(b, 0, -0.1), edge(b, 0, 0.1), edge(a, 0, 0.1)], [0, 0, -1]); poly(W, [edge(a, 1, -0.1), edge(b, 1, -0.1), edge(b, 1, 0.1), edge(a, 1, 0.1)], [0, 0, 1])
      }
      for (const k of [-1, 1]) poly(W, [f(0, k, -0.1), f(0, k, 0.1), f(1, k, 0.1), f(1, k, -0.1)], [0, k, 0])
    }
    // girders under the side roofs
    for (const k of [1, -1]) (hi ? [8.75, 26.2, 43.7, 61.2] : [26.2]).forEach((y0) => {
      const y = y0 * k, e = edgeX(y) - 0.4, a: V3 = [s * (HX + 1.6), y, lowZ(y0)], b: V3 = [s * e, y, chordZ(Math.atan2(e, y0) / rad)]
      bar(W, a, b, hi ? 0.2 : 0.35, 3, true)
      if (hi) range(0, 1, 5).forEach((t, i, all) => { if (i === 0) return; const p = mix(a, b, all[i - 1]), q = mix(a, b, t), m = (all[i - 1] + t) / 2, x = Math.abs(a[0]) + (e - Math.abs(a[0])) * m, h: V3 = [s * x, y, sideZ(x, y) - T - 0.02]; bar(W, p, h, 0.11, 3); bar(W, h, q, 0.11, 3) })
    })
  }
  // end roofs: the truss along the opening, girders to the ring, raking struts from the deck
  for (const k of [1, -1]) {
    const q = (x: number, z: number): V3 => [x, k * (HY + 0.4), z], xs2 = range(-HX, HX, hi ? 12 : 4)
    bar(W, q(-HX - 1.6, 35.7), q(HX + 1.6, 35.7), hi ? 0.24 : 0.35, hi ? 6 : 3, true)
    xs2.forEach((x, i) => { if (!i) return; const m = (x + xs2[i - 1]) / 2; bar(W, q(xs2[i - 1], 35.7), q(m, 37.8), hi ? 0.15 : 0.25, 3); bar(W, q(m, 37.8), q(x, 35.7), hi ? 0.15 : 0.25, 3) })
    for (const x of hi ? [-37, -22.2, -7.4, 7.4, 22.2, 37] : [-22.2, 22.2]) {
      const e = edgeY(x) - 0.4, a: V3 = [x, k * (HY + 0.4), 35.7], b: V3 = [x, k * e, chordZ(Math.atan2(Math.abs(x), e) / rad)]
      bar(W, a, b, hi ? 0.2 : 0.35, 3, true)
      if (hi) range(0, 1, 4).forEach((t, i, all) => { if (i === 0) return; const m = (all[i - 1] + t) / 2, y = HY + 0.4 + (e - HY - 0.4) * m, h: V3 = [x, k * y, endZ(y) - T - 0.02]; bar(W, mix(a, b, all[i - 1]), h, 0.11, 3); bar(W, h, mix(a, b, t), 0.11, 3) })
      const y1 = k > 0 ? 95 : 91; bar(W, [x, k * y1, DECK - 0.05], mix(a, b, 0.42), hi ? 0.3 : 0.4, hi ? 6 : 3, true)
    }
    for (const x of hi ? [-33, -20, 20, 33] : [-27, 27]) { const a: V3 = [x - 2.6, k * (HY - 0.1), 34.9], b: V3 = [x + 2.6, k * (HY - 0.1), 34.9]; bar(W, a, b, hi ? 0.38 : 0.55, 4, true, 0); lamp(a, b, hi ? 0.5 : 0.7, [0, -k, -1], hi ? 0.33 : 0.45); if (hi) for (const u of [-2, 2]) bar(W, [x + u, k * (HY - 0.1), 35], [x + u, k * (HY + 0.35), 35.7], 0.08, 3) }
    // the video board under each end roof
    const by = k * 88; beam(D, [-5.5, by, 20.5], [5.5, by, 20.5], 0.8, 6.2); if (hi) for (const x of [-4, 4]) bar(W, [x, by, 26.5], [x, by, endZ(88) - T], 0.16, 3)
  }

  // ============================================================== stands
  const aisE = [-41, -24.6, -8.2, 8.2, 24.6, 41], aisN = [-29, -14.5, 0, 14.5, 29], AW = 0.65
  const list: St[] = []
  const straight = (side: 'E' | 'N' | 'W' | 'S', half: number, ais: number[], fine: number, coarse: number, place: (k: number) => { c: XY; n: XY }) => {
    const ks: { k: number; aisle: boolean }[] = []
    const marks = [-half, ...ais.flatMap((v) => [v - AW, v + AW]), half]
    for (let i = 0; i + 1 < marks.length; i++) { const aisle = i % 2 === 1, n = !hi ? coarse : aisle || Math.abs(marks[i] + marks[i + 1]) > 48 ? 1 : Math.max(1, Math.round((marks[i + 1] - marks[i]) / fine)); for (let j = 0; j < n; j++) ks.push({ k: marks[i] + ((marks[i + 1] - marks[i]) * j) / n, aisle }) }
    for (const { k, aisle } of ks) list.push({ ...place(k), side, k, aisle })
  }
  const fan = (cx: number, cy: number, a0: number) => { for (const [i, w] of (hi ? [0, 15, 30, 43, 47, 60, 75] : [0, 30, 60]).entries()) { const t = (a0 + w) * rad; list.push({ c: [PC[0] + cx + BR * Math.cos(t), PC[1] + cy + BR * Math.sin(t)], n: [Math.cos(t), Math.sin(t)], side: 'C', k: a0 + w, aisle: hi && i === 3 }) } }
  const hx = BX - BR, hy = BY - BR
  const aE = hi ? aisE : [], aN = hi ? aisN : []
  straight('E', hy, aE, 15.1, 5, (k) => ({ c: [PC[0] + BX, PC[1] + k], n: [1, 0] })); fan(hx, hy, 0)
  straight('N', hx, aN, 20, 3, (k) => ({ c: [PC[0] - k, PC[1] + BY], n: [0, 1] })); fan(-hx, hy, 90)
  straight('W', hy, aE, 2.6, 5, (k) => ({ c: [PC[0] - BX, PC[1] - k], n: [-1, 0] })); fan(-hx, -hy, 180)
  straight('S', hx, aN, 20, 3, (k) => ({ c: [PC[0] + k, PC[1] - BY], n: [0, -1] })); fan(hx, -hy, 270)
  const each = (fn: (a: St, b: St) => void) => list.forEach((a, i) => fn(a, list[(i + 1) % list.length]))
  const face = (a: St, b: St): V3 => [a.n[0] + b.n[0], a.n[1] + b.n[1], 0]
  const strip = (p: Part, a: St, b: St, q: XY, w: XY, f: XY) => { const n = face(a, b); poly(p, [at(a, ...q), at(b, ...q), at(b, ...w), at(a, ...w)], [n[0] * f[0], n[1] * f[0], 2 * f[1]]) }
  /** The white seats of the west side: two stepped fields either side of the middle; and the pale seats in the middle of the east side. */
  const white = (a: St, b: St, d: number) => {
    const m = a.side === b.side ? Math.abs((a.k + b.k) / 2) : 99
    if (a.side === 'W') return d > DL ? m > 5 + (d - DL) * 0.75 && m < 23 - (d - DL) * 0.75 && d < DL + 11 : d > 11 && m > 3 + (DL - d) * 0.35 && m < 20 - (DL - d) * 0.75
    return a.side === 'E' && d > 10 && d < DL && m < 24.6 && m > 0
  }
  const rim = (a: number) => (norm(a) > 60 && norm(a) < 124 ? glassT(norm(a)) - 1.3 : roofR(a) - 3.2)
  const hasUp = (a: St, b: St) => { const u = (s: St) => s.side === 'E' || s.side === 'W' || (s.side === 'C' && (Math.abs(s.n[0]) > 0.49)); const ends = (s: St, t: St) => (s.side === 'N' || s.side === 'S') || (s.side === 'C' && !u(s)) || !u(t); return !ends(a, b) }
  const nL = 11, nU = 14
  each((a, b) => {
    const seat = (d: number) => (a.aisle ? R : white(a, b, d) ? W : S)
    // lower tier
    strip(R, a, b, [0, 0], [0, FRONT + 0.7], [-1, 0]); strip(R, a, b, [0, FRONT + 0.7], [0.35, FRONT + 0.7], [0, 1]); if (hi) strip(R, a, b, [0.35, FRONT + 0.7], [0.35, FRONT - 0.2], [1, 0])
    if (hi) {
      const w = (DL - 0.35) / nL
      for (let j = 0; j < nL; j++) { const d = 0.35 + j * w, z = lowRow(d + w * 0.5), p = seat(d + w / 2); strip(p, a, b, [d, z], [d + w, z], [0, 1]); if (j) strip(p, a, b, [d, z], [d, lowRow(d - w * 0.5)], [-1, 0]) }
      strip(R, a, b, [DL, DECK], [DL, lowRow(DL - w / 2)], [-1, 0])
    } else strip(S, a, b, [0.35, FRONT + 0.7], [DL, DECK], [-0.5, 1])
    // the concourse behind it
    const ra = reach(a, deckR), rb = reach(b, deckR)
    const pa = at(a, ra, 0), pb = at(b, rb, 0), Z = (p: V3, z: number): V3 => [p[0], p[1], z]
    poly(R, [at(a, DL, DECK), at(b, DL, DECK), Z(pb, DECK), Z(pa, DECK)], [0, 0, 1])
    poly(R, [at(a, 24, SLAB), at(b, 24, SLAB), Z(pb, SLAB), Z(pa, SLAB)], [0, 0, -1])
    poly(R, [Z(pa, SLAB), Z(pb, SLAB), Z(pb, DECK), Z(pa, DECK)], face(a, b))
    strip(R, a, b, [24, 0], [24, SLAB], [1, 0])
    if (!hasUp(a, b)) return
    // upper tier: level rows, cut off by the round rim
    const ma = reach(a, rim), mb = reach(b, rim)
    const cut = (d0: number, d1: number, za: (d: number) => number, off = 0): V3[] => { // the part of a row inside the rim
      const pts: { t: number; d: number }[] = [{ t: 0, d: d0 }, { t: 1, d: d0 }, { t: 1, d: d1 }, { t: 0, d: d1 }], lim = (t: number) => ma + (mb - ma) * t - off, o: { t: number; d: number }[] = []
      pts.forEach((q, i) => { const p = pts[(i + 3) % 4], fp = lim(p.t) - p.d, fq = lim(q.t) - q.d; if (fp < 0 !== fq < 0) { const u = fp / (fp - fq); o.push({ t: p.t + (q.t - p.t) * u, d: p.d + (q.d - p.d) * u }) } if (fq >= 0) o.push(q) })
      return o.map(({ t, d }) => mix(at(a, d, za(d)), at(b, d, za(d)), t))
    }
    const n = face(a, b), back: V3 = [-n[0], -n[1], 0]
    strip(D, a, b, [DL - 0.4, HU - 1.4], [DL - 0.4, HU + 0.9], [-1, 0]); strip(R, a, b, [DL - 0.4, HU + 0.9], [DL, HU + 0.9], [0, 1]); strip(R, a, b, [DL, HU + 0.9], [DL, HU - 0.1], [1, 0]); strip(R, a, b, [DL - 0.4, HU - 1.4], [DL, HU - 1.4], [0, -1])
    if (hi) { const w = 2.35; for (let j = 0; j < nU; j++) { const d = DL + j * w, z = upRow(d + w * 0.5); if (d > Math.max(ma, mb)) break; const p = seat(d + w / 2); poly(p, cut(d, d + w, c(z), 0.2), [0, 0, 1]); if (j) { const e = cut(d, d + 0.001, c(0), 0.2); if (e.length > 2) { const u = e.reduce((m, q) => (dot(sub(q, e[0]), sub(q, e[0])) > dot(sub(m, e[0]), sub(m, e[0])) ? q : m), e[0]); poly(p, [Z(e[0], z), Z(u, z), Z(u, z - w * SLOPE), Z(e[0], z - w * SLOPE)], back) } } } }
    else poly(S, cut(DL, 90, upRow), [-n[0] * 0.5, -n[1] * 0.5, 2])
    // underside and the wall from the last row up to the gallery
    poly(R, cut(DL, 90, (d) => upRow(d) - 1.4), [n[0] * 0.3, n[1] * 0.3, -2])
    const qa = at(a, ma, 0), qb = at(b, mb, 0), azi = (p: V3) => Math.atan2(p[0], p[1]) / rad, up = (p: V3) => Math.max(gal(azi(p)) + 1.1, 0)
    const ia = at(a, ma - 0.3, 0), ib = at(b, mb - 0.3, 0)
    poly(R, [Z(qa, upRow(ma) - 1.4), Z(qb, upRow(mb) - 1.4), Z(qb, up(qb)), Z(qa, up(qa))], n)
    poly(R, [Z(ia, upRow(ma) - 1), Z(ib, upRow(mb) - 1), Z(ib, up(qb)), Z(ia, up(qa))], back)
    poly(R, [Z(ia, up(qa)), Z(ib, up(qb)), Z(qb, up(qb)), Z(qa, up(qa))], [0, 0, 1])
  })
  if (!hi) for (const s of [1, -1]) { // the coarse model's pale fields lie just over its plain slopes
    const plain = (d: number) => DECK - ((DL - d) * (DECK - FRONT - 0.7)) / (DL - 0.35)
    const w = (k: number, d: number): V3 => [PC[0] - BX - d, PC[1] + s * k, (d <= DL ? plain(d) : upRow(d)) + 0.1], e = (k: number, d: number): V3 => [PC[0] + BX + d, PC[1] + s * k, plain(d) + 0.1]
    poly(W, [w(3, DL), w(20, DL), w(9.5, 11), w(7.9, 11)], [0.5, 0, 1]); poly(W, [w(5, DL + 0.1), w(23, DL + 0.1), w(14.5, DL + 11), w(13.4, DL + 11)], [0.5, 0, 1]); poly(W, [e(8.9, DL), e(23.9, DL), e(23.9, 10), e(8.9, 10)], [-0.5, 0, 1])
  }
  // the ends of the upper tier
  list.forEach((s, i) => {
    const b = list[(i + 1) % list.length], a = list[(i + list.length - 1) % list.length], fw = hasUp(s, b), bw = hasUp(a, s)
    if (fw === bw) return
    const m = reach(s, rim), t: V3 = fw ? [s.n[1], -s.n[0], 0] : [-s.n[1], s.n[0], 0]
    const wall = [at(s, DL, HU - 1.4), at(s, m, upRow(m) - 1.4), at(s, m, gal(GAL0) + 1.1), at(s, m - 0.3, gal(GAL0) + 1.1), at(s, m - 0.31, upRow(m) + 0.9), at(s, DL - 0.4, HU + 0.9), at(s, DL - 0.4, HU - 1.4)]
    poly(R, wall, t); poly(R, wall.map((p) => add(p, t, -0.002)), [-t[0], -t[1], 0])
  })
  if (hi) {
    // stair mouths in the upper tier
    for (const s of [1, -1]) for (const y of aisE) {
      const x = (d: number) => PC[0] + s * (BX + d), z = upRow(35), y0 = PC[1] + y
      if (Math.hypot(x(38), y0) > rim(Math.atan2(x(38), y0) / rad) - 1) continue
      for (const k of [-1, 1]) {
        const q = (d: number, h: number, o: number): V3 => [x(d), y0 + k * o, h], f = (o: number) => [q(33.6, upRow(33.6) - 0.6, o), q(39, upRow(39) - 0.6, o), q(39, z + 2.3, o), q(33.6, z + 2.3, o)]
        poly(R, f(1.7), [0, k, 0]); poly(R, f(1.4), [0, -k, 0]); poly(R, [q(33.6, z + 2.3, 1.4), q(39, z + 2.3, 1.4), q(39, z + 2.3, 1.7), q(33.6, z + 2.3, 1.7)], [0, 0, 1]); poly(R, [q(33.6, upRow(33.6) - 0.6, 1.4), q(33.6, z + 2.3, 1.4), q(33.6, z + 2.3, 1.7), q(33.6, upRow(33.6) - 0.6, 1.7)], [-s, 0, 0])
      }
      beam(R, [x(35.8), y0, z + 2], [x(39), y0, z + 2], 3.1, 0.3, 'tbe'); const X = x(35.9); poly(D, [[X, y0 - 1.4, z - 0.4], [X, y0 + 1.4, z - 0.4], [X, y0 + 1.4, z + 2], [X, y0 - 1.4, z + 2]], [-s, 0, 0])
    }
  }
  // the glazed boxes between the tiers of the main (east) stand
  {
    const x = (d: number) => PC[0] + BX + d, y0 = PC[1] - 38, y1 = PC[1] + 38
    beam(R, [x(30.6), y0, HU], [x(30.6), y1, HU], 4.2, 4.3); const X = x(28.42)
    poly(G, [[X, y0 + 0.5, HU + 2], [X, y1 - 0.5, HU + 2], [X, y1 - 0.5, HU + 4.1], [X, y0 + 0.5, HU + 4.1]], [-1, 0, 0])
    if (hi) for (const y of range(y0 + 0.5, y1 - 0.5, 19)) beam(D, [X - 0.08, y - 0.07, HU + 1.9], [X - 0.08, y + 0.07, HU + 1.9], 0.2, 2.3)
    beam(D, [X - 0.1, y0 + 0.4, HU + 4.1], [X - 0.1, y1 - 0.4, HU + 4.1], 0.3, 0.2)
  }

  // ============================================================== the floor of the bowl
  {
    const g = 0.85, ring: V3[] = list.map((s) => at(s, 0.05, g)); for (let i = 0; i < ring.length; i++) poly(R, [[PC[0], PC[1], g], ring[i], ring[(i + 1) % ring.length]], [0, 0, 1])
    const X0 = PC[0] - 38.5, X1 = PC[0] + 38.5, Y0 = PC[1] - 56, Y1 = PC[1] + 56, z = g + 0.1
    poly(P, [[X0, Y0, z], [X1, Y0, z], [X1, Y1, z], [X0, Y1, z]], [0, 0, 1])
    for (const [a, b, n] of [[[X0, Y0], [X1, Y0], [0, -1, 0]], [[X1, Y0], [X1, Y1], [1, 0, 0]], [[X1, Y1], [X0, Y1], [0, 1, 0]], [[X0, Y1], [X0, Y0], [-1, 0, 0]]] as [XY, XY, V3][]) poly(P, [[...a, g - 0.05], [...b, g - 0.05], [...b, z], [...a, z]], n)
    const lw = hi ? 0.16 : 0.32, l = (x0: number, y0: number, x1: number, y1: number) => { const v = Math.abs(x1 - x0) < 0.01; const w = lw / 2, q: V3[] = v ? [[x0 - w, y0, 0], [x0 + w, y0, 0], [x0 + w, y1, 0], [x0 - w, y1, 0]] : [[x0, y0 - w, 0], [x1, y0 - w, 0], [x1, y0 + w, 0], [x0, y0 + w, 0]]; poly(W, q.map((p): V3 => [p[0] + PC[0], p[1] + PC[1], z + 0.065]), [0, 0, 1]) }
    const px = 34, py = 51.1 // the marked pitch as OSM has it, 102.3 m long, with the published width of 68 m
    for (const s of [1, -1]) { l(s * px, -py, s * px, py); l(-px, s * py, px, s * py); for (const [w, d] of [[20.16, 16.5], [9.16, 5.5]] as XY[]) { l(-w, s * (py - d), w, s * (py - d)); for (const k of [1, -1]) l(k * w, Math.min(s * py, s * (py - d)), k * w, Math.max(s * py, s * (py - d))) } }
    l(-px, 0, px, 0)
    const n = hi ? 32 : 12; for (let i = 0; i < n; i++) { const e = (r: number, k: number): V3 => { const t = (2 * Math.PI * k) / n; return [PC[0] + r * Math.cos(t), PC[1] + r * Math.sin(t), z + 0.065] }; poly(W, [e(9.15 - lw, i), e(9.15, i), e(9.15, i + 1), e(9.15 - lw, i + 1)], [0, 0, 1]); if (hi) for (const [r, k] of [[9.15 - lw, -1], [9.15, 1]]) { const p = e(r, i), q = e(r, i + 1), o = sub(e(1, i + 0.5), e(0, 0)); poly(W, [p, q, [q[0], q[1], z - 0.02], [p[0], p[1], z - 0.02]], [o[0] * k, o[1] * k, 0]) } }
    if (hi) {
      for (const s of [1, -1]) { const y = PC[1] + s * (py + 0.05), q = (x: number, h: number): V3 => [PC[0] + x, y, z + h]; bar(W, q(-3.66, -0.05), q(-3.66, 2.5), 0.08, 4); bar(W, q(3.66, -0.05), q(3.66, 2.5), 0.08, 4); bar(W, q(-3.74, 2.44), q(3.74, 2.44), 0.08, 4, true); for (const x of [-3.66, 3.66]) { bar(W, q(x, 2.44), [PC[0] + x, y + s * 1, z + 2.2], 0.06, 3); bar(W, [PC[0] + x, y + s * 1, z + 2.2], [PC[0] + x, y + s * 2, z - 0.05], 0.06, 3) } }
      for (const y of [-11, 11]) beam(S, [PC[0] + 40.8, PC[1] + y - 5, g - 0.05], [PC[0] + 40.8, PC[1] + y + 5, g - 0.05], 1.8, 2.3) // team benches on the east side
      beam(D, [PC[0] - BX + 0.02, PC[1] - 2.4, g], [PC[0] - BX + 0.02, PC[1] + 2.4, g], 0.5, 2.2) // the mouth of the tunnel
    }
  }

  // ============================================================== gallery round the upper rim, east (roofed) and west (open)
  const gs = hi ? 2.5 : 8.2
  for (const [a0, a1, east] of [[GAL0, 180 - GAL0, true], [180 + GAL0, 360 - GAL0, false]] as [number, number, boolean][]) {
    const as = steps(a0, a1, gs), r0 = (a: number) => (east && a > 60 && a < 124 ? glassT(a) - 1.4 : roofR(a) - 3.3), r1 = (a: number) => roofR(a) + 0.7
    arc(R, as, r0, r1, (a) => gal(a) - 0.55, gal)
    const h = 3.2, face0 = (a: number) => r1(a) - 0.25
    if (east) arc(G, as, (a) => face0(a) - 0.12, face0, gal, (a) => gal(a) + h, 'oie')
    else arc(R, as, (a) => face0(a) - 0.1, face0, gal, (a) => gal(a) + 1.15, 'toie')
    if (east) arc(D, as, (a) => r0(a) + 0.3, (a) => r1(a) + 0.15, (a) => gal(a) + h, (a) => gal(a) + h + 0.45)
    for (const a of [a0, a1]) arc(R, [a - 0.05, a + 0.05], r0, (q) => face0(q) - (east ? 0.13 : 0), gal, (q) => gal(q) + 1.1, 'toie')
    if (!east && hi) for (const a of steps(a0, a1, 2.5)) bar(W, pol(a, r1(a) - 0.1, gal(a)), pol(a, r1(a) - 0.1, gal(a) + 1.4), 0.1, 3, true)
    if (east && hi) for (const a of steps(a0, a1, 1.6)) { const w = 0.12; beam(W, pol(a, face0(a) - 0.02, gal(a)), pol(a, r1(a) - 0.04, gal(a)), w, h, 'se') }
    // louvres between the gallery's roof and the eave
    if (east) {
      const n = hi ? 2 : 1
      for (let i = 0; i < n; i++) { const z = (a: number, t: number) => gal(a) + h + 0.4 + (edgeZ(a) - T - 0.1 - gal(a) - h - 0.4) * t; arc(D, as, (a) => roofR(a) - 1.5 - 0.1, (a) => roofR(a) - 1.5 + (hi ? 0.12 * (n - i) : 0), (a) => z(a, i / n), (a) => z(a, (i + 1) / n), 'oibe' + (hi ? 't' : '')) }
    }
  }

  // ============================================================== glass front of the east side
  {
    const as = steps(G0, G1, hi ? 2.5 : 5.4), top = (a: number) => (a < GAL0 - 0.4 ? chordZ(a) : gal(a) - 0.5), r = (a: number) => glassT(a)
    const jump = as.flatMap((a, i) => (i && as[i - 1] < GAL0 - 0.4 && a > GAL0 - 0.4 ? [GAL0 - 0.42, GAL0 - 0.38, a] : [a]))
    arc(G, jump, (a) => r(a) - 0.15, r, c(DECK), top, 'oie')
    let ge = 180 - GAL0; while (gal(ge) - 0.5 < ANZ + 0.1) ge -= 0.1 // over the annex the glass ends where the gallery comes down to its roof
    arc(G, steps(G1, ge, hi ? 3 : 7), (a) => r(a) - 0.15, r, c(ANZ - 0.1), (a) => gal(a) - 0.5, 'tboie')
    arc(R, jump, (a) => r(a) - 0.4, (a) => r(a) + 0.12, top, (a) => top(a) + 0.35, 'tboie')
    for (const a of [G0]) arc(W, [a - 0.25, a + 0.05], (q) => r(G0 + 0 * q) - 0.35, () => r(G0) + 0.25, c(DECK - 0.1), () => top(G0) + 0.3)
    const level = hi ? 2.45 : 6.4
    for (let i = 0; i + 1 < as.length; i++) for (let z = DECK + (hi ? level : level); z < top(as[i]) - 0.8 || z < top(as[i + 1]) - 0.8; z += level) {
      const a = as[i], b = as[i + 1]; if (z > Math.min(top(a), top(b)) - 0.3) continue
      const q = (o: number, h: number, k: number): V3 => pol(k, r(k) + o, z + h), n = out((a + b) / 2), w = hi ? 0.09 : 0.25
      const solid = hi && a > 68 && Math.round((z - DECK) / level) % 2 === 0, u = solid ? 0.5 : w // spandrels on the storeys of the main stand
      poly(solid ? D : D, [q(0.14, -u, a), q(0.14, -u, b), q(0.14, u, b), q(0.14, u, a)], n); if (hi) { poly(D, [q(0, u, a), q(0.14, u, a), q(0.14, u, b), q(0, u, b)], [0, 0, 1]); poly(D, [q(0, -u, a), q(0.14, -u, a), q(0.14, -u, b), q(0, -u, b)], [0, 0, -1]) }
    }
    for (const a of steps(G0 + (hi ? 1.6 : 5.4), G1, hi ? 1.6 : 10.8)) beam(D, pol(a, r(a) - 0.02, DECK), pol(a, r(a) + 0.18, DECK), hi ? 0.13 : 0.35, top(a) - DECK, 'se')
    // three flues in front of the roof
    for (const a of [88.6, 89.8, 91]) tube(W, [pol(a, roofR(a) + 1.2, gal(a) + 3.5), pol(a, roofR(a) + 3.6, gal(a) + 5.2), pol(a, roofR(a) + 3.6, 47.6)], 0.32, hi ? 8 : 3)
  }

  // ============================================================== columns
  const open = (a: number) => a >= AN1 || a <= G0
  for (let a = 2.5; a < 360; a += hi ? 5 : 10) {
    if ((a > AN0 && a < AN1) || a === G0) continue
    const n = hi ? 8 : 3, r = hi ? 0.46 : 0.65, front = a > 68 && a < AN0, q = front ? glassT(a) - 1.2 : roofR(a) - (inGlass(a) ? 0.35 : 1.4)
    const top = front ? SLAB + 0.05 : open(a) || a < GAL0 ? edgeZ(a) - 0.25 : gal(a) - 0.3
    tube(R, [pol(a, q, 0), pol(a, q, top)], r, n, false, false)
  }

  // ============================================================== railings, west gallery, boxes, stair
  const rail = (path: V3[], gap = 2.6, mid = true) => { // posts and two rails
    if (!hi) return
    for (let i = 0; i + 1 < path.length; i++) {
      const a = path[i], b = path[i + 1], n = Math.max(1, Math.round(Math.hypot(...sub(b, a)) / gap))
      beam(D, add(a, [0, 0, 1.05]), add(b, [0, 0, 1.05]), 0.1, 0.1); if (mid) beam(D, add(a, [0, 0, 0.5]), add(b, [0, 0, 0.5]), 0.06, 0.08, 'tbs')
      for (let k = i ? 1 : 0; k <= n; k++) { const p = mix(a, b, k / n); bar(D, p, add(p, [0, 0, 1.06]), 0.07, 3) }
    }
  }
  const gaps = (z: number) => [...BRIDGES.filter((b) => Math.abs(b.z[0][1] - z) < 1.8).map((b): XY => [b.a[0], b.w / 2]), ...(z < 16 ? LINKS.map((l): XY => [l[0], 2]) : [])]
  const edgeRail = (a0: number, a1: number, r: (a: number) => number, z: (a: number) => number) => {
    const cuts = gaps(z((a0 + a1) / 2) > 16 ? 22.9 : 15.1).map(([a, w]): XY => { const q = a < a0 ? a + 360 : a, h = (w / r(q)) / rad; return [q - h, q + h] }).filter(([p, q]) => q > a0 && p < a1).sort((p, q) => p[0] - q[0])
    let s = a0; const run = (p: number, q: number) => { if (q - p > 0.4) rail(steps(p, q, 5).map((a) => pol(a, r(a), z(a))), 3.2, false) }
    for (const [p, q] of cuts) { run(s, p); s = q } run(s, a1)
  }
  edgeRail(AN1 + 0.4, 360 + G0 - 0.4, (a) => deckR(a) - 0.15, c(DECK))
  edgeRail(G0 + 0.6, 63.5, (a) => deckR(a) - 0.15, c(DECK))
  {
    const as = steps(WG0, WG1, hi ? 2.5 : 7), r1 = (a: number) => deckR(a) + 0.35, r0 = (a: number) => roofR(a) - 7
    arc(R, as, r0, r1, (a) => westZ(a) - 0.45, westZ)
    edgeRail(WG0 + 0.1, WG1 - 0.1, (a) => r1(a) - 0.15, westZ)
    for (const a of [WG0, WG1]) rail([pol(a + (a === WG0 ? 0.08 : -0.08), r0(a), westZ(a)), pol(a + (a === WG0 ? 0.08 : -0.08), r1(a) - 0.15, westZ(a))])
    // white rooms behind the columns of the west side
    for (const [p, q] of [[248, 260], [282, 292]] as XY[]) arc(W, steps(p, q, hi ? 4 : 6), (a) => roofR(a) - 9, (a) => roofR(a) - 3, c(DECK - 0.05), (a) => gal(a) - 0.5, 'toie')
    arc(W, steps(261, 281, hi ? 4 : 10), (a) => roofR(a) - 6, (a) => roofR(a) - 3.4, c(DECK - 0.05), c(26))
    // the stair from its north end down to the deck
    {
      const a0 = WG1, zt = 22.95, n = hi ? 16 : 4, da = 6.6, r = (a: number) => deckR(a) - 0.6, w = 2.4
      for (let i = 0; i < n; i++) {
        const p = a0 + (da * i) / n, q = a0 + (da * (i + 1)) / n, z = zt - ((zt - DECK) * (i + 1)) / n
        arc(R, [p, q], (a) => r(a) - w, r, () => Math.max(DECK - 0.05, z - (hi ? 0.9 : 2.2)), c(z), 'tboie'); const u = z + (zt - DECK) / n
        poly(R, [pol(p, r(p) - w, z), pol(p, r(p), z), pol(p, r(p), u), pol(p, r(p) - w, u)], out(a0 + 90))
        if (!i) { const v = z - (hi ? 0.9 : 2.2); poly(R, [pol(p, r(p) - w, v), pol(p, r(p), v), pol(p, r(p), u), pol(p, r(p) - w, u)], out(a0 - 90)) } // the back of the top step, under the gallery
      }
      for (const o of [0.1, w - 0.1]) rail(range(0, 1, 4).map((t) => pol(a0 + da * t, r(a0 + da * t) - o, zt - (zt - DECK) * t)))
    }
    // kiosks on the north deck
    for (const [p, q] of [[3, 10.5], [349.5, 357]] as XY[]) { arc(W, steps(p, q, hi ? 3.75 : 7.5), c(98), c(104), c(DECK - 0.05), c(18.6)); if (hi) arc(D, steps(p + 1, q - 1, 3), c(103.9), c(104.08), c(16.2), c(17.6)) }
    // the stair from the north-west end of the gallery to the deck
    const e = 360 - GAL0, R0 = (a: number) => roofR(a) + 0.4, zt = gal(GAL0), n = hi ? 20 : 5, da = 8.2
    for (let i = 0; i < n; i++) {
      const p = e + (da * i) / n, q = e + (da * (i + 1)) / n, z = zt - ((zt - DECK) * (i + 1)) / n
      arc(R, [p, q], (a) => R0(a) - 3, R0, () => Math.max(DECK - 0.05, z - (hi ? 0.75 : 1.6)), c(z), 'tboie')
      poly(R, [pol(p, R0(p) - 3, z), pol(p, R0(p), z), pol(p, R0(p), z + (zt - DECK) / n), pol(p, R0(p) - 3, z + (zt - DECK) / n)], out(e + 90))
      if (!i) { const v = z - (hi ? 0.75 : 1.6); poly(R, [pol(p, R0(p) - 3, v), pol(p, R0(p), v), pol(p, R0(p), zt), pol(p, R0(p) - 3, zt)], out(e - 90)) }
    }
    for (const o of [0.1, 2.9]) rail(range(0, 1, 6).map((t) => pol(e + da * t, R0(e + da * t) - o, zt - (zt - DECK) * t)))
  }

  // ============================================================== the southern annex
  {
    const as = steps(AN0, AN1, hi ? 3 : 6), r0 = (a: number) => (a < (hi ? 128 : 131) ? 104 : 107), top = ANZ + 0.75
    arc(R, as, r0, annexR, c(DECK), c(ANZ), 'ti'); arc(R, as, r0, annexR, c(0), c(top), 'o')
    arc(R, as, (a) => annexR(a) - 0.45, annexR, c(ANZ), c(top), 'ti')
    for (const [a, k] of [[AN0, -1], [AN1, 1]] as XY[]) {
      const n = out(a + 90 * k), q = (r: number, z: number, o = 0): V3 => add(pol(a, r, z), n, o), ri = k < 0 ? 102.4 : r0(a)
      poly(R, [q(ri, 0), q(annexR(a), 0), q(annexR(a), top), q(ri, top)], n); poly(R, [q(ri, ANZ, -0.4), q(annexR(a), ANZ, -0.4), q(annexR(a), top, -0.4), q(ri, top, -0.4)], [-n[0], -n[1], 0]); poly(R, [q(ri, top), q(annexR(a), top), q(annexR(a), top, -0.4), q(ri, top, -0.4)], [0, 0, 1])
      poly(R, [q(ri, 0), q(ri, top), q(ri, top, -0.4), q(ri, 0, -0.4)], out(a + 180))
      if (k < 0) poly(R, [q(ri, DECK - 0.05, -0.4), q(r0(a) + 0.3, DECK - 0.05, -0.4), q(r0(a) + 0.3, ANZ, -0.4), q(ri, ANZ, -0.4)], [-n[0], -n[1], 0])
      const rw = k < 0 ? 83.7 : 84.9
      poly(R, [q(rw, 0), q(ri, 0), q(ri, SLAB), q(rw, SLAB)], n) // and on under the deck to the wall of the lower tier
    }
    if (hi) {
      arc(D, steps(AN0 - 0.07, AN1 + 0.07, 3), (a) => annexR(a) - 0.05, (a) => annexR(a) + 0.16, c(ANZ + 0.55), c(top + 0.12)) // coping, a little past the end walls
      arc(D, as, (a) => annexR(a) - 0.05, (a) => annexR(a) + 0.1, c(DECK - 0.2), c(DECK + 0.05), 'tbo')
      // plant on its roof
      for (const [a, r, l, w, h] of [[128, 109.5, 7, 3.4, 2.2], [136, 113.4, 4, 2.2, 1.6], [148, 115.5, 5, 2, 1.4], [163, 118.4, 3, 1.8, 1.3], [171, 119, 3, 1.8, 1.3], [190, 119, 3, 1.8, 1.3], [201, 117.8, 6, 3, 1.8], [214, 114.6, 3, 2, 1.3], [224, 112, 4, 2, 1.4]] as number[][]) beam(a % 2 ? D : W, add(pol(a, r, ANZ - 0.05), out(a + 90), -l / 2), add(pol(a, r, ANZ - 0.05), out(a + 90), l / 2), w, h, 'tse')
    }
    // the red front round the south entrance, its doors and the canopy over it
    const y = -annexR(180), box = (p: Part, x0: number, x1: number, d: number, z0: number, z1: number) => beam(p, [x0, y - d * 0.35 + 0.2, z0], [x1, y - d * 0.35 + 0.2, z0], d * 1.3 + 0.4, z1 - z0)
    box(S, -11, 11, 0.35, 11, 21.2); box(W, -13.5, 13.5, 2.4, 21.2, 23.2)
    for (const x of [-7.8, 7.8]) box(D, x - 1.7, x + 1.7, 0.5, 15.6, 20)
  }
  /** The annex's wall as drawn, straight from step to step. */
  const annexW = (a: number) => { const as = steps(AN0, AN1, hi ? 3 : 6), i = Math.max(1, as.findIndex((q) => q >= a)), p = pol(as[i - 1], annexR(as[i - 1]), 0), q = pol(as[i], annexR(as[i]), 0), d = sub(q, p), o = out(a); return (p[0] * d[1] - p[1] * d[0]) / (o[0] * d[1] - o[1] * d[0]) }
  const annexN = (a: number): V3 => { const d = unit(sub(pol(a + 0.2, annexW(a + 0.2), 0), pol(a - 0.2, annexW(a - 0.2), 0))); return [-d[1], d[0], 0] }
  /** A dark doorway where a bridge or a link meets a wall. */
  const door = (a: number, r: number, z: number, w: number, h = 2.9) => { const n = a > AN0 && a < AN1 ? annexN(a) : out(a), s: V3 = [n[1], -n[0], 0], m = pol(a, r, z - 0.05); if (hi) beam(R, add(m, s, -w / 2 - 0.46), add(m, s, w / 2 + 0.46), 1.1, h + 0.35); const q = pol(a, r + (hi ? 0.63 : 0.22), z); poly(D, [add(q, s, -w / 2), add(q, s, w / 2), add(add(q, s, w / 2), [0, 0, h]), add(add(q, s, -w / 2), [0, 0, h])], n); if (hi) beam(D, add(add(q, s, -w / 2), [0, 0, h - 0.05]), add(add(q, s, w / 2), [0, 0, h - 0.05]), 0.12, 0.12) }

  // ============================================================== bridges and links
  const under: [Part, number][] = [] // the undersides of decks and girders: part and triangle
  const span = (a: V3, dir: V3, len: number, w: number, z: (s: number) => number, back: number, foot: boolean, bare = false) => {
    const s: V3 = [-dir[1], dir[0], 0], p = (t: number, k: number, h: number): V3 => { const q = add(add(a, dir, t), s, (k * w) / 2); return [q[0], q[1], z(Math.max(0, t)) + h] }
    const ts = range(-back, len, hi ? Math.max(1, Math.round(len / 6)) : 1)
    for (let i = 0; i + 1 < ts.length; i++) {
      const t = ts[i], u = ts[i + 1]
      poly(R, [p(t, -1, 0), p(u, -1, 0), p(u, 1, 0), p(t, 1, 0)], [0, 0, 1]); under.push([R, R.triangles], [R, R.triangles + 1]); poly(R, [p(u, -1, -0.5), p(u, 1, -0.5), p(t, 1, -0.5), p(t, -1, -0.5)], [0, 0, -1])
      for (const k of [-1, 1]) poly(R, [p(t, k, 0), p(u, k, 0), p(u, k, -0.5), p(t, k, -0.5)], add([0, 0, 0], s, k))
      if (hi && len > 8) for (const k of [-0.55, 0.55]) { under.push([W, W.triangles], [W, W.triangles + 1]); beam(W, p(Math.max(t, 0.5), k, -1.05), p(Math.min(u, len - 0.5), k, -1.05), 0.35, 0.58, 'bse') }
    }
    for (const [t, k] of [[-back, -1], [len, 1]] as XY[]) poly(R, [p(t, -1, 0), p(t, 1, 0), p(t, 1, -0.5), p(t, -1, -0.5)], add([0, 0, 0], dir, k))
    if (foot) { // the abutment in the bank, down to y = 0
      const m = (t: number): V3 => { const q = add(a, dir, t); return [q[0], q[1], 0] }
      const t0 = len - (len > 8 ? 3 : 1.2), h = Math.min(z(t0), z(len)) - 0.45; beam(R, m(t0), m(len - 0.02), w - 0.1, h, 'se')
      if (len > 19) for (const k of [-0.55, 0.55]) { const q = add(add(a, dir, len * 0.5), s, (k * w) / 2); tube(R, [[q[0], q[1], 0], [q[0], q[1], z(len / 2) - (hi ? 1 : 0.45)]], hi ? 0.32 : 0.4, hi ? 8 : 3, false, false) }
    }
    for (const k of [-1, 1]) { const q = ts.filter((t) => t > 0).map((t) => p(Math.min(t, len - 0.1), k * (1 - 0.24 / w), 0)); rail([p(0.05, k * (1 - 0.24 / w), 0), ...q]) }
    if (!hi && len > 8) for (const k of [-1, 1]) beam(R, p(0.05, k * (1 - 0.3 / w), -0.02), p(len, k * (1 - 0.3 / w), -0.02), 0.25, 1.05, 'ts'), poly(R, [p(len, k, 0), p(len, k, 1.03), p(len, k * (1 - 0.55 / w), 1.03), p(len, k * (1 - 0.55 / w), 0)], dir), bare && poly(R, [p(0.05, k * (1 - 0.05 / w), 0), p(0.05, k * (1 - 0.05 / w), 1.03), p(0.05, k * (1 - 0.55 / w), 1.03), p(0.05, k * (1 - 0.55 / w), 0)], [-dir[0], -dir[1], 0])
  }
  for (const b of BRIDGES) {
    const a = pol(...b.a, 0), e = pol(...b.b, 0), f = table(b.z), wall = b.a[0] > AN0 && b.a[0] < AN1, glass = b.a[0] > 60 && b.a[0] < AN0
    const dir = unit(sub(e, a)), start = glass ? glassT(b.a[0]) + 0.1 : wall ? annexR(b.a[0]) : deckR(b.a[0]) + (b.z[0][1] > 20 ? 0.35 : 0)
    span(a, dir, b.len, b.w, f, Math.max(0.3, b.a[1] - start + 0.15), true, !glass && !wall)
    if (glass || wall || (b.a[0] > G0 && b.a[0] < 60)) door(b.a[0], glass || !wall ? glassT(b.a[0]) : annexW(b.a[0]) + (Math.abs(b.a[0] - 180) < 1 ? 0.35 : 0), f(0), Math.min(4.2, b.w - 0.8))
  }
  for (const [a, l] of LINKS) {
    const wall = a > AN0 && a < AN1, r = wall ? annexR(a) : deckR(a)
    span(pol(a, r, 0), out(a), l, 4, c(DECK), 0.3, hi && l > 3, !wall)
    if (wall) door(a, annexW(a), DECK, 3); else if (inGlass(a)) door(a, glassT(a), DECK, 3)
  }

  for (const p of [W, R, S, G, D, P, L]) for (let i = 1; i < p.pos.length; i += 3) if (p.pos[i] > 0.01) p.pos[i] += LIFT
  return { W, R, S, G, D, P, L, under }
}

/** Night photos show the arches with their struts and signs, and the ring round the roof, brightly lit from below; the rest of the white steel stays dark. */
const lit = (p: V3) => {
  const z = p[2] - LIFT, r = Math.hypot(p[0], p[1]), a = Math.atan2(p[0], p[1]) / rad
  if (r > roofR(a) - 0.7 && z > chordZ(a) - 0.6) return 0.7
  return r < roofR(a) && Math.abs(p[0]) > 40 && z > sideZ(p[0], p[1]) + 0.5 ? 0.9 : 0
}

if (import.meta.main) {
  for (const hi of [false, true]) {
    if (process.argv.includes(hi ? '--low' : '--detail')) continue
    const m = build(hi)
    const mats: { part: Part; material: MaterialSpec }[] = [
      { part: m.W, material: { ...finish('white-steel', 0xf0f1ee, 0.6), floodlight: lit } },
      { part: m.R, material: finish('roof-and-concrete', 0xc0c2c1) },
      { part: m.S, material: finish('seats-red', 0xb5344a) },
      { part: m.G, material: { ...PALETTE.window, color: 0x587069 } },
      { part: m.D, material: finish('dark-steel', 0x5c6268) },
      { part: m.P, material: finish('pitch', 0x7da35e) },
      { part: m.L, material: FLOODLIGHT },
    ]
    const size = () => writeGlb('leipzig-red-bull-arena', mats), tris = () => mats.reduce((s, p) => s + p.part.triangles, 0)
    const before = tris(), drawn = [m.R, m.W].map((p): [Part, number] => [p, p.triangles])
    if (!process.argv.includes('--draft')) closeUp(mats, roomFor(before, hi ? 39900 : 6498, size().length, hi ? 1560000 : 255700))
    // The closing step takes a point at the very edge of a closed box for open, and lays a second face on the underside of a bridge or its girders. It is never seen and can lie in the bank, so it goes again.
    const at3 = (p: Part, t: number) => [0, 1, 2].map((k) => (p.pos[t * 9 + k] + p.pos[t * 9 + 3 + k] + p.pos[t * 9 + 6 + k]).toFixed(3)).join(), below = new Set(m.under.map(([p, t]) => at3(p, t)))
    for (const [p, n] of drawn) for (let t = p.triangles - 1; t >= n; t--) if (p.nrm[t * 9 + 1] > 0.9 && below.has(at3(p, t))) { p.pos.splice(t * 9, 9); p.nrm.splice(t * 9, 9); p.uv.splice(t * 6, 6) }
    const glb = size(), path = `models/leipzig-red-bull-arena${hi ? '.detail' : ''}.glb`
    writeFileSync(path, glb)
    console.log(`${path}: ${before} + ${tris() - before} triangles, ${(glb.length / 1024).toFixed(0)} KB, ${mats.map((p) => p.material.name + ' ' + p.part.triangles).join(', ')}`)
  }
}
