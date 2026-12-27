/**
 * La Bombonera, Estadio Alberto J. Armando (Club Atlético Boca Juniors, La
 * Boca, Buenos Aires; opened 25 May 1940, the Palcos side built 1996) —
 * procedural, CC0-1.0, no textures.  bun generators/buenos-aires-la-bombonera.ts
 *
 * Map frame: x across the pitch (+x the Palcos side, east-north-east), y
 * along it (+y north-north-west), z up, metres. Placed at bearing 333.3: the
 * pitch's long side (OSM leisure=pitch way/105653198, 104.1 x 67.3 m, runs at
 * 153.3 / 333.3 deg). Anchor -58.364665, -34.635625: the pitch centre.
 *
 * What makes it itself: three steep, stacked stands in a U (a "D" in plan)
 * round the west side and both ends, closed on the east by the flat,
 * near-vertical wall of stacked boxes (the Palcos, OSM way/503647155, 6
 * levels); the blue and yellow paint: since 2023 a deep blue outside with
 * the curved knee-braces of the frames picked out in yellow, blue seats
 * with a yellow middle tier at the ends.
 *
 * Plan (OSM building=stadium way/369948707, in this frame), corrected in Dec
 * 2026: the stands' inner and outer edges are traced from OSM as point pairs
 * and joined by a smooth curve (PLAN below). The first version used one
 * offset superellipse, which cut the north-west corner by 10.4 m (OSM -62, 87
 * and -69, 79), the south-west by 5 m and overshot the south end by 4-7 m;
 * the curve now stays within about 1.5 m of every OSM point. OSM's Palcos
 * rectangle is 10 x 113 m, x 35-45, y -56..57.
 *
 * Section, ESTIMATED from the aerials (aer01-aer11) and delso, scaled to a
 * rim of 36 m (no published height found; the planned 4th tier would take
 * it to "about 40 m", Minuto Uno 2026; the facade reads as about ten
 * storeys beside two-storey neighbours and cars in delso and aer01):
 *   lower tier  d 0-13,  z 1-11;  middle tier d 12-23, z 12-23;
 *   upper tier  d 22-36, z 24-35 (steep: about 38 deg, the famous rake);
 *   outer wall  d 37, frames every 4.5 deg, the yellow knee-brace band
 *   z 13-20, the dark open concourse band under it; Palcos 33 m.
 * Elevation 0: the field taken at street level (no published field level).
 *
 * Low model, corrected Dec 2026 against the aerials of 8 Oct 2025 (aer01-12):
 *  - the canopy over the back rows is gone: no photo shows a roof, the rim is
 *    an open blue walkway with a parapet (aer01, aer05, aer09, aer11);
 *  - the crest tower stands at the north-west corner (aer01, aer03, aer05,
 *    aer07), not in the middle of the west side; the invented stair blocks at
 *    the two ends, outside the OSM outline, are gone (aer10, aer01);
 *  - the Palcos have a tower with a screen at both ends, each with a lattice
 *    mast (aer03, aer09, aer10), a pale roof strip and no lamp poles;
 *  - the scoreboard stands on the rim of the north end, centred on the goal
 *    (aer11, aer12), not mapped in OSM;
 *  - the yellow band is continuous: a strip on the wall, a parapet carried 2 m
 *    out, a curved rib at each of the 60 frames between them (aer01, pk2025);
 *  - floodlights are racks on raking arms: two long ones on the west side with
 *    the press cabin between them, one at each end of both end stands.
 *
 * Detail model (same frame, plan, section and masses), what it adds:
 *  - 9, 12 and 13 stepped rows with a shadow line under the blue seats, the
 *    dark gangways between the tiers, stairs, vomitories, standing-terrace
 *    barriers (drawn pale, really yellow) and fences at the ends;
 *  - the "12" (for the supporters' La Doce) in dark blue across the steps of
 *    the north end's middle tier, 9.4 m wide, x -4.6..4.8, ten of twelve steps
 *    (aer11, aer12 of 8 Oct 2025; also field22, 2022, and arz19, 2019). The
 *    "BOCA" and star that arz19 shows in yellow seats in the upper tier in
 *    2019 are gone in field22 (Nov 2022) and in every 2025 aerial: left out;
 *  - outside, per bay: ribs, blue piers, two galleries, stair flights as raking
 *    parapets near the corners and the east ends, level landings, the closed
 *    yellow wall of the south-west corner, windows, gates, ledge and canopies;
 *    which bay is which is read off the aerials to about one bay;
 *  - the crest tower with the CABJ shield, legs, entrance roof; the scoreboard
 *    with "CLUB ATLETICO BOCA JUNIORS" and the shield on its back; the Palcos'
 *    seats, awning, glazed boxes, four balconies, "LA BOMBONERA" on the roof
 *    edge, camera cages; the lattice masts.
 *  - Its navy is darker than the low one's, for the recesses and the "12".
 * Estimated from the aerials: tower heights (37 m), masts (67 m), scoreboard
 * (22 x 12.5 m, top 50 m), racks, crest tower (panel z 12-23.6), Palcos depth.
 * Left out: adverts (Adidas, DIRECTV, Betsson, on boards and fascias), loose
 * street murals, the entrance gate roof in the club grounds, air conditioners.
 * The east (street) side of the Palcos is seen only in shadow (aer10, aer11);
 * its window rhythm is invented.
 *
 * Evidence (all EVIDENCE):
 *  - OSM: stadium way/248598885 (leisure, Q499855), building way/369948707,
 *    Palcos way/503647155, pitch way/105653198.
 *  - Photos, Wikimedia Commons:
 *    - aer01, aer03, aer05, aer07, aer09, aer11: ProtoplasmaKid, "Vista aérea
 *      del Estadio Alberto J. Armando "La Bombonera" 01..12.jpg", CC BY-SA
 *      4.0 (2024-25): plan, tiers, colours, Palcos, floodlights, outside.
 *      https://commons.wikimedia.org/wiki/File:Vista_a%C3%A9rea_del_Estadio_Alberto_J._Armando_%22La_Bombonera%22_01.jpg
 *    - pk2025: ProtoplasmaKid, "La Bombonera 2025.jpg", CC BY-SA 4.0.
 *      https://commons.wikimedia.org/wiki/File:La_Bombonera_2025.jpg
 *    - delso: Diego Delso, "La Bombonera - Buenos Aires - Argentina.jpg", CC
 *      BY-SA 3.0 (before the 2023 repaint: the frames and knee-braces).
 *      https://commons.wikimedia.org/wiki/File:La_Bombonera_-_Buenos_Aires_-_Argentina.jpg
 *    - palcos: Nandofer18, "Palcos en 2012.JPG", CC BY-SA 4.0.
 *      https://commons.wikimedia.org/wiki/File:Palcos_en_2012.JPG
 *    - field22: Ministerio de Cultura de la Nacion, "Estadio Alberto J. Armando
 *      field view.jpg", 7 Nov 2022, CC BY-SA 2.0.
 *      https://commons.wikimedia.org/wiki/File:Estadio_Alberto_J._Armando_field_view.jpg
 *    - arz19: Arzam879, "Estadio La Bombonera.jpg", 26 Nov 2019, CC BY-SA 4.0.
 *      https://commons.wikimedia.org/wiki/File:Estadio_La_Bombonera.jpg
 *  - Published: es.wikipedia "Estadio Alberto J. Armando" (1940, Palcos
 *    1996, capacity 54,000).
 *  - No lidar, NAIP or Mapterhorn z13-15 tiles here. No commercial imagery.
 *
 * Doubts: every height (no published section); the field level.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'
import { strokes, type Pt } from './lettering'
import { face, tube } from './seoul-world-cup-stadium'

type XY = [number, number]

/**
 * The bowl's plan: pairs of a point on the seat front (d = 0) and the point
 * behind it on the outer wall (d = 37), traced from OSM's inner and outer
 * edge of way/369948707, from the Palcos line at the north-east round the
 * north-west and south-west corners to the south-east.
 */
const PLAN: Array<[XY, XY]> = [
  [[35, 58], [35, 94.3]], [[21, 59.5], [21, 96]], [[6, 60.3], [6, 97]], [[-9, 60.5], [-11, 97]],
  [[-22, 59], [-30, 94.8]], [[-31, 57], [-48, 91.6]], [[-36.3, 53.5], [-61.5, 86.8]], [[-38.6, 46.5], [-69, 78.5]],
  [[-40, 38], [-73.2, 63]], [[-41.2, 24], [-77.6, 39]], [[-42, 10], [-79, 18]], [[-42, -8], [-79, -9]],
  [[-41.2, -26], [-77.8, -34]], [[-39.4, -40], [-74.3, -52]], [[-37.8, -48.5], [-70.6, -66]], [[-35, -54.5], [-63.8, -77]],
  [[-27, -57], [-54, -84.2]], [[-14, -59], [-34, -89.4]], [[0, -59.3], [-9, -91.3]], [[13, -59.2], [10, -91.8]],
  [[24, -58.6], [23, -91]], [[35, -57], [35, -89.3]],
]
const NB = 60 // bays round the U: one frame about every 6 m (counted on aer01, aer03, aer12)
const DOUT = 37

/** The plan resampled at NB + 1 stations, evenly spaced along the outer wall. */
const ST: Array<{ i: XY; o: XY }> = (() => {
  const cr = (a: number, b: number, c: number, d: number, t: number) =>
    0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t)
  const fine: Array<{ i: XY; o: XY }> = []
  for (let k = 0; k < PLAN.length - 1; k++) {
    const q = [Math.max(0, k - 1), k, k + 1, Math.min(PLAN.length - 1, k + 2)].map((j) => PLAN[j])
    for (let s = 0; s < 16; s++) {
      const at = (e: 0 | 1, c: 0 | 1) => cr(q[0][e][c], q[1][e][c], q[2][e][c], q[3][e][c], s / 16)
      fine.push({ i: [at(0, 0), at(0, 1)], o: [at(1, 0), at(1, 1)] })
    }
  }
  const last = PLAN[PLAN.length - 1]
  fine.push({ i: last[0], o: last[1] })
  const len = [0]
  for (let k = 1; k < fine.length; k++) len.push(len[k - 1] + Math.hypot(fine[k].o[0] - fine[k - 1].o[0], fine[k].o[1] - fine[k - 1].o[1]))
  return Array.from({ length: NB + 1 }, (_, n) => {
    const L = (len[len.length - 1] * n) / NB
    let k = 0
    while (k < fine.length - 2 && len[k + 1] < L) k++
    const t = Math.min(1, (L - len[k]) / (len[k + 1] - len[k])), a = fine[k], b = fine[k + 1]
    const mix = (u: XY, v: XY): XY => [u[0] + (v[0] - u[0]) * t, u[1] + (v[1] - u[1]) * t]
    return { i: mix(a.i, b.i), o: mix(a.o, b.o) }
  })
})()

/** Outward normal at a whole station. */
const NRM: XY[] = ST.map((_, k) => {
  const a = ST[Math.max(0, k - 1)].o, b = ST[Math.min(NB, k + 1)].o, l = Math.hypot(b[0] - a[0], b[1] - a[1])
  return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]
})
/** A point at station p (fractions run along the bay's chord), d out from the seat front, height z. */
function at(p: number, d: number, z: number): V3 {
  const k = Math.min(NB - 1, Math.max(0, Math.floor(p))), f = p - k, w = d / DOUT
  const s = (q: { i: XY; o: XY }, c: 0 | 1) => q.i[c] + (q.o[c] - q.i[c]) * w
  return [s(ST[k], 0) + (s(ST[k + 1], 0) - s(ST[k], 0)) * f, s(ST[k], 1) + (s(ST[k + 1], 1) - s(ST[k], 1)) * f, z]
}
/** Outward normal at any p: the bay's own inside a bay, the station's at a pier. */
function out(p: number): XY {
  const k = Math.round(p)
  if (Math.abs(p - k) < 1e-6) return NRM[k]
  const a = ST[Math.floor(p)].o, b = ST[Math.floor(p) + 1].o, l = Math.hypot(b[0] - a[0], b[1] - a[1])
  return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]
}
/** The station whose outer wall is nearest a plan point. */
const nearest = (x: number, y: number) => {
  let best = 0, bd = 1e9
  for (let p = 0; p <= NB; p += 0.05) { const q = at(p, DOUT, 0), dd = (q[0] - x) ** 2 + (q[1] - y) ** 2; if (dd < bd) { bd = dd; best = p } }
  return best
}

/** Lofts a (d, z) profile between two stations; side +1 shows the left of an outgoing, rising profile. */
function loft(p: Part, prof: XY[], side: 1 | -1, p0 = 0, p1 = NB, step = 1) {
  const ks: number[] = []
  for (let k = p0; k < p1 - 1e-6; k += step) ks.push(k)
  ks.push(p1)
  for (let i = 0; i < prof.length - 1; i++) {
    const [d0, z0] = prof[i], [d1, z1] = prof[i + 1], l = Math.hypot(d1 - d0, z1 - z0)
    const nd = (-(z1 - z0) * side) / l, nz = ((d1 - d0) * side) / l
    const n = (k: number): V3 => [out(k)[0] * nd, out(k)[1] * nd, nz]
    for (let j = 0; j < ks.length - 1; j++) {
      const a = at(ks[j], d0, z0), b = at(ks[j + 1], d0, z0), c = at(ks[j + 1], d1, z1), e = at(ks[j], d1, z1), na = n(ks[j]), nb = n(ks[j + 1])
      p.tri(a, b, c, undefined, undefined, undefined, [na, nb, nb])
      p.tri(a, c, e, undefined, undefined, undefined, [na, nb, na])
    }
  }
}

type Faces = string // f inner, b outer, t top, u under, l low-p end, r high-p end
/** A block in bay coordinates, p0-p1 within one bay. */
function block(p: Part, p0: number, p1: number, d0: number, d1: number, z0: number, z1: number, faces: Faces) {
  const o = out((p0 + p1) / 2), O: V3 = [o[0], o[1], 0], I: V3 = [-o[0], -o[1], 0], T: V3 = [-o[1], o[0], 0]
  const q = (u: number, d: number, z: number) => at(u, d, z)
  if (faces.includes('f')) face(p, [q(p0, d0, z0), q(p1, d0, z0), q(p1, d0, z1), q(p0, d0, z1)], I)
  if (faces.includes('b')) face(p, [q(p0, d1, z0), q(p1, d1, z0), q(p1, d1, z1), q(p0, d1, z1)], O)
  if (faces.includes('t')) face(p, [q(p0, d0, z1), q(p1, d0, z1), q(p1, d1, z1), q(p0, d1, z1)], [0, 0, 1])
  if (faces.includes('u')) face(p, [q(p0, d0, z0), q(p1, d0, z0), q(p1, d1, z0), q(p0, d1, z0)], [0, 0, -1])
  if (faces.includes('l')) face(p, [q(p0, d0, z0), q(p0, d1, z0), q(p0, d1, z1), q(p0, d0, z1)], [-T[0], -T[1], 0])
  if (faces.includes('r')) face(p, [q(p1, d0, z0), q(p1, d1, z0), q(p1, d1, z1), q(p1, d0, z1)], T)
}
/** A fin at station k: half-width w, its outer edge following (d, z) points from the wall at d = back. */
function fin(p: Part, k: number, w: number, back: number, prof: XY[], cap = false, inner = false) {
  const o = out(k), t: XY = [-o[1], o[0]]
  const q = (s: number, d: number, z: number): V3 => { const c = at(k, d, z); return [c[0] + t[0] * w * s, c[1] + t[1] * w * s, z] }
  for (let i = 0; i < prof.length - 1; i++) {
    const [d0, z0] = prof[i], [d1, z1] = prof[i + 1]
    face(p, [q(-1, d0, z0), q(1, d0, z0), q(1, d1, z1), q(-1, d1, z1)], [o[0] * (z1 - z0), o[1] * (z1 - z0), -(d1 - d0)])
    for (const s of [-1, 1]) face(p, [q(s, back, z0), q(s, d0, z0), q(s, d1, z1), q(s, back, z1)], [t[0] * s, t[1] * s, 0])
  }
  if (inner) face(p, [q(-1, back, prof[0][1]), q(1, back, prof[0][1]), q(1, back, prof[prof.length - 1][1]), q(-1, back, prof[prof.length - 1][1])], [-o[0], -o[1], 0])
  if (cap) { const [d, z] = prof[prof.length - 1]; face(p, [q(-1, back, z), q(1, back, z), q(1, d, z), q(-1, d, z)], [0, 0, 1]) }
}
/** An axis-aligned box; `skip` names faces left out: w e s n t u. */
function box(p: Part, xa: number, xb: number, ya: number, yb: number, za: number, zb: number, skip = '') {
  const f = (k: string, pts: V3[], n: V3) => { if (!skip.includes(k)) face(p, pts, n) }
  f('t', [[xa, ya, zb], [xb, ya, zb], [xb, yb, zb], [xa, yb, zb]], [0, 0, 1])
  f('u', [[xa, ya, za], [xb, ya, za], [xb, yb, za], [xa, yb, za]], [0, 0, -1])
  f('w', [[xa, ya, za], [xa, yb, za], [xa, yb, zb], [xa, ya, zb]], [-1, 0, 0])
  f('e', [[xb, ya, za], [xb, yb, za], [xb, yb, zb], [xb, ya, zb]], [1, 0, 0])
  f('s', [[xa, ya, za], [xb, ya, za], [xb, ya, zb], [xa, ya, zb]], [0, -1, 0])
  f('n', [[xa, yb, za], [xb, yb, za], [xb, yb, zb], [xa, yb, zb]], [0, 1, 0])
}
const rod = (p: Part, a: V3, b: V3, r: number, caps = false) => tube(p, a, b, r, r, 3, caps, caps)

/** A sign plane: c its centre, r the reader's right, n toward the reader. */
type Sign = { c: V3; r: XY; n: XY }
const onSign = (s: Sign, u: number, v: number, w: number): V3 => [s.c[0] + s.r[0] * u + s.n[0] * w, s.c[1] + s.r[1] * u + s.n[1] * w, s.c[2] + v]
/** A raised flat shape on a sign (star-shaped about its middle), with its edge. */
function plate(p: Part, s: Sign, poly: Pt[], w0: number, w1: number) {
  const n: V3 = [s.n[0], s.n[1], 0], m: Pt = [poly.reduce((a, q) => a + q[0], 0) / poly.length, poly.reduce((a, q) => a + q[1], 0) / poly.length]
  poly.forEach((a, i) => {
    const b = poly[(i + 1) % poly.length], e: Pt = [(a[0] + b[0]) / 2 - m[0], (a[1] + b[1]) / 2 - m[1]]
    face(p, [onSign(s, m[0], m[1], w1), onSign(s, a[0], a[1], w1), onSign(s, b[0], b[1], w1)], n)
    face(p, [onSign(s, a[0], a[1], w0), onSign(s, b[0], b[1], w0), onSign(s, b[0], b[1], w1), onSign(s, a[0], a[1], w1)], [s.r[0] * e[0], s.r[1] * e[0], e[1]])
  })
}
const arc = (cx: number, cy: number, rx: number, ry: number, a0: number, a1: number, n: number): Pt[] =>
  Array.from({ length: n + 1 }, (_, k) => { const a = ((a0 + ((a1 - a0) * k) / n) * Math.PI) / 180; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)] })
/** Plain sans capitals as centre lines, 1 high: width and strokes (the signs' own letters are a plain grotesque). */
const GLYPH: Record<string, [number, Pt[][]]> = {
  A: [0.72, [[[0, 0], [0.36, 1], [0.72, 0]], [[0.14, 0.32], [0.58, 0.32]]]],
  B: [0.58, [[[0, 0], [0, 1], [0.3, 1], ...arc(0.3, 0.76, 0.22, 0.24, 70, -90, 4), [0, 0.52]], [[0.3, 0.52], ...arc(0.32, 0.26, 0.26, 0.26, 70, -90, 4), [0, 0]]]],
  C: [0.7, [arc(0.38, 0.5, 0.38, 0.5, 48, 312, 8)]],
  E: [0.5, [[[0.5, 1], [0, 1], [0, 0], [0.5, 0]], [[0, 0.5], [0.44, 0.5]]]],
  I: [0.02, [[[0.01, 0], [0.01, 1]]]],
  J: [0.42, [[[0.42, 1], [0.42, 0.26], ...arc(0.2, 0.24, 0.22, 0.24, 0, -170, 5)]]],
  L: [0.46, [[[0, 1], [0, 0], [0.46, 0]]]],
  M: [0.8, [[[0, 0], [0, 1], [0.4, 0.3], [0.8, 1], [0.8, 0]]]],
  N: [0.64, [[[0, 0], [0, 1], [0.64, 0], [0.64, 1]]]],
  O: [0.8, [arc(0.4, 0.5, 0.4, 0.5, 0, 360, 12)]],
  R: [0.6, [[[0, 0], [0, 1], [0.32, 1], ...arc(0.32, 0.74, 0.24, 0.26, 70, -90, 4), [0, 0.48]], [[0.3, 0.48], [0.6, 0]]]],
  S: [0.56, [[...arc(0.28, 0.75, 0.26, 0.25, 35, 270, 6), ...arc(0.28, 0.25, 0.28, 0.25, 80, -145, 6)]]],
  T: [0.6, [[[0, 1], [0.6, 1]], [[0.3, 1], [0.3, 0]]]],
  U: [0.62, [[[0, 1], [0, 0.3], ...arc(0.31, 0.3, 0.31, 0.3, 180, 360, 6), [0.62, 1]]]],
  '´': [0, [[[-0.26, 1.12], [-0.12, 1.28]]]],
  ' ': [0.2, []],
}
/** A line of capitals centred at (u0, v0) on a sign, h high, strokes `weight` of the height. */
function write(p: Part, s: Sign, text: string, u0: number, v0: number, h: number, weight: number, w0: number, depth: number, space = 0.2) {
  const gap = space + weight, W = [...text].reduce((a, c) => a + (GLYPH[c][0] + (c === '´' ? 0 : gap)), -gap)
  let u = u0 - (W * h) / 2
  for (const c of text) {
    const [gw, paths] = GLYPH[c]
    if (paths.length) strokes(p, paths.map((q) => q.map(([x, y]): Pt => [u + x * h, v0 + (y - 0.5) * h])), { width: weight * h, depth, place: (a, b, w) => onSign(s, a, b, w0 + w) })
    if (c !== '´') u += (gw + gap) * h
  }
}
/** The club shield (traced from aer01big): yellow edge, dark field, CABJ across it. */
const SHIELD: Pt[] = [[-0.5, 0.44], [-0.4, 0.38], [-0.24, 0.42], [0, 0.52], [0.24, 0.42], [0.4, 0.38], [0.5, 0.44], [0.47, 0.05], [0.38, -0.2], [0.22, -0.4], [0, -0.55], [-0.22, -0.4], [-0.38, -0.2], [-0.47, 0.05]]
function crest(yellow: Part, dark: Part, s: Sign, u: number, v: number, W: number, w0: number, tall = 1) {
  const sh = (k: number): Pt[] => SHIELD.map(([x, y]) => [u + x * W * k, v + y * W * k * tall])
  plate(yellow, s, sh(1), w0 - 0.05, w0 + 0.12)
  plate(dark, s, sh(0.88), w0 + 0.1, w0 + 0.22)
  write(yellow, s, 'CABJ', u, v + 0.06 * W * tall, 0.23 * W, 0.22, w0 + 0.2, 0.12, -0.02)
}

/** The "12" of the north end's middle tier: dark x ranges per step, lowest first (n12b: 8.5-9.5 m wide, centred on the goal). */
const TWELVE: XY[][] = [
  [[-3.6, -2], [-0.2, 4.8]], [[-3.6, -2], [-0.2, 4.8]], [[-3.6, -2], [0.3, 2.5]], [[-3.6, -2], [1, 3.2]], [[-3.6, -2], [1.7, 3.9]],
  [[-3.6, -2], [2.4, 4.5]], [[-3.6, -2], [3, 4.8]], [[-3.6, -2], [-0.2, 1.4], [3.1, 4.8]], [[-4.6, -2], [0, 4.6]], [[-4.3, -2], [0.6, 4]],
]

function build(detail: boolean) {
  const blue = new Part(), yellow = new Part(), glazing = new Part(), grey = new Part(), lamps = new Part(), navy = new Part()
  const st = detail ? 1 : 2
  const cNW = nearest(-61.5, 86.8), cSW = nearest(-66, -74) // the two corners
  const tw = Math.floor(cNW) + 0.5 // the crest tower's bay

  // --- The three tiers, stepped: lower blue, middle yellow, upper blue, each front over a dark slot.
  type Tier = { d0: number; z0: number; d1: number; z1: number; n: number }
  const L: Tier = { d0: 0, z0: 1, d1: 13, z1: detail ? 9.9 : 10.5, n: detail ? 9 : 5 }
  const M: Tier = { d0: 12, z0: 12.6, d1: 23, z1: detail ? 21.8 : 22.5, n: detail ? 12 : 6 }
  const U: Tier = { d0: 22, z0: 24.8, d1: 33.6, z1: 35, n: detail ? 13 : 7 }
  const row = (T: Tier, k: number): XY[] => {
    const dd = (T.d1 - T.d0) / T.n, dz = (T.z1 - T.z0) / T.n
    return [[T.d0 + k * dd, T.z0 + k * dz], [T.d0 + k * dd, T.z0 + (k + 1) * dz], [T.d0 + (k + 1) * dd, T.z0 + (k + 1) * dz]]
  }
  const pAt = (x: number, d: number) => { // north end: the station with this x at depth d
    let k = 0
    while (k < 25 && at(k + 1, d, 0)[0] > x) k++
    const a = at(k, d, 0)[0], b = at(k + 1, d, 0)[0]
    return k + (x - a) / (b - a)
  }
  loft(grey, [[0, 0], [0, 1]], 1, 0, NB, st)
  for (const [T, part] of [[L, blue], [M, yellow], [U, blue]] as [Tier, Part][]) for (let k = 0; k < T.n; k++) {
    const pr = row(T, k), dark = detail && T === M && k >= 2 ? TWELVE[k - 2] : null
    if (detail && part === blue) { // the shadow line under each row of seats
      const zs = pr[0][1] + (pr[1][1] - pr[0][1]) * 0.4
      loft(navy, [pr[0], [pr[0][0], zs]], 1); loft(blue, [[pr[0][0], zs], pr[1], pr[2]], 1); continue
    }
    if (!dark) { loft(part, pr, 1, 0, NB, st); continue }
    const mid = (pr[0][0] + pr[2][0]) / 2, i0 = Math.floor(pAt(5.2, mid)), i1 = Math.ceil(pAt(-5, mid))
    loft(part, pr, 1, 0, i0); loft(part, pr, 1, i1, NB)
    // the lettered bays: cut at the letters' edges and at the frames
    const cuts = [i0, i1, ...dark.flat().map((x) => pAt(x, mid))]
    for (let i = i0 + 1; i < i1; i++) cuts.push(i)
    cuts.sort((a, b) => a - b)
    for (let i = 0; i + 1 < cuts.length; i++) {
      if (cuts[i + 1] - cuts[i] < 1e-4) continue
      const x = at((cuts[i] + cuts[i + 1]) / 2, mid, 0)[0]
      loft(dark.some(([a, b]) => x > a && x < b) ? navy : part, pr, 1, cuts[i], cuts[i + 1])
    }
  }
  if (detail) {
    // the gangways between the tiers: a dark back wall, a floor, the slab over them
    loft(blue, [[13, 9.9], [14.6, 9.9]], 1); loft(navy, [[14.6, 9.9], [14.6, 11.2]], 1); loft(navy, [[14.6, 11.2], [11.4, 11.2]], 1)
    loft(yellow, [[11.4, 11.2], [11.4, 13.3], [11.75, 13.3], [11.75, 12.6]], 1); loft(yellow, [[11.75, 12.6], [12, 12.6]], 1)
    loft(blue, [[23, 21.8], [24.8, 21.8]], 1); loft(navy, [[24.8, 21.8], [24.8, 23.4]], 1); loft(navy, [[24.8, 23.4], [21.4, 23.4]], 1)
    loft(blue, [[21.4, 23.4], [21.4, 25.5], [21.75, 25.5], [21.75, 24.8]], 1); loft(blue, [[21.75, 24.8], [22, 24.8]], 1)
    for (let k = 1; k < NB; k++) { fin(blue, k, 0.22, 23.7, [[24.1, 21.8], [24.1, 23.4]], false, true) }
  } else {
    loft(navy, [[13, 10.5], [13, 11.2], [12, 11.2]], 1, 0, NB, st)
    loft(blue, [[12, 11.2], [12, 12.6]], 1, 0, NB, st)
    loft(navy, [[23, 22.5], [23, 23.4], [22, 23.4]], 1, 0, NB, st)
    loft(blue, [[22, 23.4], [22, 24.8]], 1, 0, NB, st)
  }

  // --- The rim: an open walkway behind the last row, a parapet either side of it, the fascia outside.
  if (detail) loft(blue, [[33.6, 35], [33.6, 36], [33.9, 36], [33.9, 35], [37.1, 35], [37.1, 36], [37.7, 36]], 1)
  else loft(blue, [[33.6, 35], [37.1, 35], [37.1, 36], [37.7, 36]], 1, 0, NB, st)

  // --- Outside. Blue wall to 11.6 m; the yellow band 11.6-24.2 m, its lower strip on the wall, its
  // upper strip carried 2 m out on curved ribs, one per frame; two open galleries; the blue fascia.
  const rows2 = (p: Part, prof: XY[]) => loft(p, prof, -1, 0, NB, st)
  rows2(blue, [[35, 0], [35, 11.6]])
  rows2(yellow, [[35, 11.6], [35.45, 11.6], [35.45, 14], [35, 14]])
  rows2(navy, [[35, 14], [35, 20.6], [37.2, 20.6]])
  rows2(yellow, [[37.2, 20.6], [37.2, 24.2], [35.6, 24.2]])
  rows2(navy, [[35.6, 24.2], [35.6, 26.6], [37, 26.6]])
  rows2(blue, [[37, 26.6], [37, 29.5], [35.6, 29.5]])
  rows2(navy, [[35.6, 29.5], [35.6, 32.8], [37.7, 32.8]])
  rows2(blue, [[37.7, 32.8], [37.7, 36]])
  // how far a frame stands out of the straight line between its neighbours (the low model's walls skip every second one)
  const bend = (k: number) => { if (k < 1 || k >= NB) return 0; const a = ST[k - 1].o, b = ST[k + 1].o, c = ST[k].o; return Math.hypot(c[0] - (a[0] + b[0]) / 2, c[1] - (a[1] + b[1]) / 2) }
  const inTower = (k: number) => Math.abs(k - tw) < 0.4
  for (let k = 0; k <= NB; k++) {
    if (detail) {
      fin(blue, k, 0.5, 34.9, [[35.9, 0], [35.9, 11.6]])
      fin(yellow, k, 0.42, 34.9, [[35.9, 11.6], [35.9, 13.6], [36.15, 15.4], [36.65, 17.4], [37.2, 19.2], [37.6, 21], [37.6, 24.2]], true)
      fin(blue, k, 0.42, 35.5, [[37.35, 24.2], [37.35, 31], [37.95, 32.6], [37.95, 34.9]]); fin(blue, k, 0.42, 37.3, [[37.95, 34.9], [37.95, 36]], true)
    } else {
      fin(yellow, k, 0.6, 34.9, [[34.96, 11.8], [36.1, 15.5], [36.8, 20.6]], k % 2 === 1 && bend(k) > 0.3)
      if (k % 2 === 0) fin(blue, k, 0.6, 34.9, [[35.9, 0], [35.3, 11.6]])
      if (k % 2 === 0) fin(blue, k, 0.6, 35.5, [[37.1, 24.2], [37.4, 32.8]])
    }
  }
  if (!detail) {
    for (let k = 0; k < NB; k++) for (const [za, zb] of [[4, 6], [7.8, 9.8]]) block(glazing, k + 0.2, k + 0.8, 35, 35.08, za, zb, 'b')
  } else {
    // what fills each bay, read off aer01, aer03, aer09, aer12 and pk2025:
    // r open under the ribs; d stair flights showing as raking parapets; h landings as level bands; c closed wall
    const kind = (k: number) => {
      const a = Math.abs(k + 0.5 - (tw)), b = Math.abs(k + 0.5 - cSW)
      if (a < 1.6) return 'h'
      if (a < 3.6) return 'd'
      if (b < 1.6) return 'c'
      if (b < 2.6) return 'h'
      if (b < 4.6) return 'd'
      if (k < 1 || k === NB - 1) return 'h'
      if (k < 4 || k > NB - 7) return 'd'
      return 'r'
    }
    const rake = (p: Part, k: number, up: boolean, dA: number, dB: number, za: number, zb: number, h: number) => {
      const a = k + 0.075, b = k + 0.925, z0 = up ? za : zb, z1 = up ? zb : za, o = out(k + 0.5), O: V3 = [o[0], o[1], 0]
      face(p, [at(a, dB, z0), at(b, dB, z1), at(b, dB, z1 + h), at(a, dB, z0 + h)], O)
      face(p, [at(a, dA, z0 + h), at(b, dA, z1 + h), at(b, dB, z1 + h), at(a, dB, z0 + h)], [0, 0, 1])
      face(p, [at(a, dA, z0), at(b, dA, z1), at(b, dB, z1), at(a, dB, z0)], [0, 0, -1])
      for (const [u, z, e] of [[a, z0, 1], [b, z1, -1]]) face(p, [at(u, dA, z), at(u, dB, z), at(u, dB, z + h), at(u, dA, z + h)], [o[1] * e, -o[0] * e, 0])
    }
    for (let k = 0; k < NB; k++) {
      const t = kind(k), a = k + 0.075, b = k + 0.925, up = k % 2 === 0
      if (inTower(k + 0.5)) continue
      if (t === 'c') {
        block(yellow, a, b, 35, 36.6, 14, 20.6, 'bulr')
        block(glazing, k + 0.2, k + 0.8, 36.6, 36.68, 14.6, 16.4, 'b')
        block(glazing, k + 0.12, k + 0.88, 37.2, 37.28, 20.9, 21.5, 'b')
      } else if (t === 'h') for (const z of [14.6, 16.9]) block(yellow, a, b, 35, 36.5, z + 0.5, z + 1.9, 'btulr')
      else if (t === 'd') { rake(yellow, k, up, 35, 36.4, 14.3, 17.9, 1.3); rake(blue, k, !up, 35.6, 36.6, 29.6, 31.2, 1.2) }
      // windows: a strip in the yellow, two rows below; closed gates under the ledge by the corners
      if (t === 'r' || t === 'c') block(glazing, k + 0.16, k + 0.84, 35.45, 35.53, 12.2, 13.4, 'b')
      if (t !== 'h') for (const [za, zb] of [[4.5, 6], [8.2, 9.8]]) block(glazing, k + 0.16, k + 0.84, 35, 35.08, za, zb, 'b')
      if (t === 'c' || (t === 'h' && k > 1 && k < NB - 1) || k % 8 === 5) block(navy, k + 0.14, k + 0.86, 35, 35.1, 0, 2.7, 'b')
      if (t === 'c' || t === 'h') for (const f of [0.3, 0.5, 0.7]) block(grey, k + f - 0.012, k + f + 0.012, 36.6, 36.72, 24.1, 26.7, 'blr') // the raking frames of the gallery's mesh (pk2025)
    }
    const endCap = (k: number, e: number, prof: XY[]) => { const o = out(k); face(blue, prof.map(([d, z]) => at(k, d, z)), [-o[1] * e, o[0] * e, 0]) }
    for (const [k, e] of [[0, -1], [NB, 1]]) endCap(k, e, [[34.95, 2.8], [36.5, 2.8], [36.5, 3.15], [34.95, 3.3]])
    loft(blue, [[34.95, 2.8], [36.5, 2.8], [36.5, 3.15]], -1); loft(grey, [[36.5, 3.15], [34.95, 3.3]], -1) // the ledge along the street
    // the deep canopies at the two corners
    for (const [p0, p1] of [[Math.round(cSW) - 3, Math.round(cSW) + 3], [Math.floor(cNW) - 1, Math.floor(cNW) + 2]])
      { loft(navy, [[35, 3.3], [38.6, 3.3]], -1, p0, p1); loft(blue, [[38.6, 3.3], [38.6, 3.75], [35, 3.9]], -1, p0, p1); for (const [k, e] of [[p0, -1], [p1, 1]]) endCap(k, e, [[35, 3.3], [38.6, 3.3], [38.6, 3.75], [35, 3.9]]) }
  }

  // --- The U's two ends at the Palcos line: a wall over the section, blue, yellow at the middle tier.
  for (const [k, s] of [[0, 1], [NB, -1]] as [number, 1 | -1][]) {
    const y = (d: number) => at(k, d, 0)[1], xa = 34.9, xb = 35.7
    const col = (p: Part, d0: number, d1: number, b: number, z0: number, z1: number, ends: string) => {
      const q = (x: number, d: number, z: number): V3 => [x, y(d), z]
      face(p, [q(xb, d0, b), q(xb, d1, b), q(xb, d1, z1), q(xb, d0, z0)], [1, 0, 0])
      if (ends.includes('i')) face(p, [q(xa, d0, b), q(xa, d1, b), q(xa, d1, z1), q(xa, d0, z0)], [-1, 0, 0])
      if (ends.includes('t')) face(p, [q(xa, d0, z0), q(xb, d0, z0), q(xb, d1, z1), q(xa, d1, z1)], [0, -(z1 - z0) * s, (d1 - d0)])
      if (ends.includes('f')) face(p, [q(xa, d0, b), q(xb, d0, b), q(xb, d0, z0), q(xa, d0, z0)], [0, -s, 0])
      if (ends.includes('b')) face(p, [q(xa, d1, b), q(xb, d1, b), q(xb, d1, z1), q(xa, d1, z1)], [0, s, 0])
    }
    // its top runs just over the steps beside it
    const over = (T: Tier, d: number) => T.z0 + (T.z1 - T.z0) * ((d - T.d0) / (T.d1 - T.d0) + 1 / T.n) + 0.2
    col(blue, -0.05, 11.3, 0, over(L, 0), over(L, 11.3), 'ift')
    col(blue, 11.3, 21.3, 0, 11.2, 11.2, 'fi')
    col(blue, 21.3, 35.05, 0, 11.2, 11.2, 'b')
    col(yellow, 11.3, 21.3, 11.2, over(M, 11.3), over(M, 21.3), 'ift')
    col(yellow, 21.3, 37.3, 11.2, 24.2, 24.2, 'ibf')
    col(blue, 21.3, 33.6, 24.2, over(U, 21.3), 36.2, 'ift')
    col(blue, 33.6, 37.8, 24.2, 36.2, 36.2, 'itb')
    face(yellow, [[xa, y(35.05), 11.2], [xb, y(35.05), 11.2], [xb, y(37.3), 11.2], [xa, y(37.3), 11.2]], [0, 0, -1])
    face(blue, [[xa, y(37.3), 24.2], [xb, y(37.3), 24.2], [xb, y(37.8), 24.2], [xa, y(37.8), 24.2]], [0, 0, -1])
    if (detail) for (const d of [15.5, 21, 26.5, 32]) { // the frames' fins on it (aer10)
      const top = (e: number) => (e < 21.3 ? over(M, e) : over(U, 21.3) + ((e - 21.3) / 12.3) * (36.2 - over(U, 21.3)))
      const ya = Math.min(y(d), y(d + 0.8)), yb = Math.max(y(d), y(d + 0.8)), T = top(d) - 0.1
      box(blue, 35.65, 36.7, ya, yb, 0, 11.2, 'wut'); box(yellow, 35.65, 36.7, ya, yb, 11.2, Math.min(24.2, T), d < 21.3 ? 'wu' : 'wut')
      if (d > 21.3) box(blue, 35.65, 36.7, ya, yb, 24.2, T, 'wu')
    }
  }

  // --- The crest tower at the north-west corner: a shaft on two legs, the panel box, the entrance roof.
  {
    const o = out(tw), c = at(tw, DOUT, 0), s: Sign = { c, r: [-o[1], o[0]], n: o }
    const bx = (p: Part, u0: number, u1: number, w0: number, w1: number, z0: number, z1: number, faces: string) => {
      const q = (u: number, w: number, z: number) => onSign(s, u, z, w), R: V3 = [s.r[0], s.r[1], 0], N: V3 = [o[0], o[1], 0]
      if (faces.includes('o')) face(p, [q(u0, w1, z0), q(u1, w1, z0), q(u1, w1, z1), q(u0, w1, z1)], N)
      if (faces.includes('i')) face(p, [q(u0, w0, z0), q(u1, w0, z0), q(u1, w0, z1), q(u0, w0, z1)], [-N[0], -N[1], 0])
      if (faces.includes('t')) face(p, [q(u0, w0, z1), q(u1, w0, z1), q(u1, w1, z1), q(u0, w1, z1)], [0, 0, 1])
      if (faces.includes('u')) face(p, [q(u0, w0, z0), q(u1, w0, z0), q(u1, w1, z0), q(u0, w1, z0)], [0, 0, -1])
      if (faces.includes('l')) face(p, [q(u0, w0, z0), q(u0, w1, z0), q(u0, w1, z1), q(u0, w0, z1)], [-R[0], -R[1], 0])
      if (faces.includes('r')) face(p, [q(u1, w0, z0), q(u1, w1, z0), q(u1, w1, z1), q(u1, w0, z1)], R)
    }
    bx(blue, -3.2, 3.2, -3.6, 4, detail ? 12 : 0, 30, 'olr'); bx(grey, -3.2, 3.2, -2, 4, 29, 30, 't')
    if (detail) { bx(blue, -3.2, -1, -3.6, 4, 0, 12, 'olr'); bx(blue, 1, 3.2, -3.6, 4, 0, 12, 'olr'); bx(navy, -1, 1, -2, 2.6, 0, 12, 'o'); bx(navy, -0.9, 0.9, 3.9, 4.08, 24, 27, 'o') }
    bx(blue, -4.7, 4.7, -0.5, 5.6, 12, 23.6, 'olrtui')
    if (detail) {
      bx(blue, -6.2, 6.2, -1, 8.2, 3.6, 4.1, 'olrtui'); for (const u of [-5.7, 5.7]) bx(blue, u - 0.2, u + 0.2, 7.4, 7.8, 0, 3.6, 'olri')
      for (const u of [-4.55, 4.55]) for (const w of [4.4, 5.45]) rod(blue, onSign(s, u, 23.5, w), onSign(s, u, 24.7, w), 0.08)
      rod(blue, onSign(s, -4.6, 24.7, 5.45), onSign(s, 4.6, 24.7, 5.45), 0.09, true)
      crest(yellow, navy, s, -2.3, 18, 3.4, 5.6)
    } else plate(yellow, s, SHIELD.map(([x, y]): Pt => [-2.1 + x * 4, 18 + y * 4]), 5.55, 5.75)
  }

  // --- The scoreboard over the north end: screen and name panel to the pitch, the club shield on its back.
  {
    const p0 = pAt(0, 36), y = at(p0, 36, 0)[1]
    for (const x of [-7, 7]) box(blue, x - 0.6, x + 0.6, y - 0.6, y + 0.5, 34.9, 38.2, 'u')
    box(blue, -9.5, 9.5, y - 0.9, y + 0.8, 38, 42.4, 't')
    box(blue, -11, 11, y - 0.9, y + 0.8, 42.4, 50.4)
    box(navy, -10.6, 10.6, y - 1.1, y - 0.8, 42.8, 50, 'n')
    const back: Sign = { c: [0, y + 0.8, 45.2], r: [-1, 0], n: [0, 1] }
    box(navy, -3.2, 3.2, y + 0.7, y + 1.05, 39.4, 50, 's')
    if (detail) {
      crest(yellow, navy, back, 0, 0, 4.8, 0.25, 1.5)
      const front: Sign = { c: [0, y - 0.9, 40.2], r: [1, 0], n: [0, -1] }
      write(yellow, front, 'CLUB ATLE´TICO', 0, 1.05, 1.15, 0.13, 0, 0.12)
      write(yellow, front, 'BOCA JUNIORS', 0, -0.85, 1.5, 0.22, 0, 0.12)
      for (const x of [-3, 0, 3]) rod(grey, [x, y, 50.3], [x, y, x ? 52.4 : 54], 0.1)
    } else plate(yellow, back, SHIELD.map(([x, v]): Pt => [x * 5, v * 7.5]), 0.2, 0.4)
  }

  // --- Floodlight racks on raking arms along the rim (aer05, aer09, aer12): two long ones on the west
  // side, one at each end of both end stands; and the press cabin between the west pair.
  const rack = (p0: number, p1: number) => {
    const z0 = 39.6, z1 = 41.6, d = 31.6
    for (let p = p0; p < p1 - 1e-6; p = Math.min(p1, Math.floor(p + 1 + 1e-6))) {
      const q = Math.min(p1, Math.floor(p + 1 + 1e-6)), e = (p === p0 ? 'l' : '') + (q === p1 ? 'r' : '')
      block(grey, p, q, d, d + 0.5, z0, z1, 'fbtu' + e)
      const n = detail ? 4 : 1
      for (let i = 0; i < n; i++) for (const [a, b] of detail ? [[39.8, 40.5], [40.75, 41.45]] : [[39.8, 41.4]])
        block(lamps, p + ((q - p) * (i + 0.15)) / n, p + ((q - p) * (i + 0.85)) / n, d - 0.25, d, a, b, detail ? 'ftulr' : 'f')
    }
    for (let p = Math.ceil(p0 - 0.2); p <= p1 + 0.2; p++) for (const w of detail ? [0] : [0]) tube(grey, at(Math.min(p1 - 0.05, Math.max(p0 + 0.05, p)), 36 + w, 34.9), at(Math.min(p1 - 0.05, Math.max(p0 + 0.05, p)), d + 0.35, 40.2), detail ? 0.2 : 0.3, detail ? 0.2 : 0.3, 4, false, false)
  }
  const pW = (y: number) => nearest(-79, y)
  rack(pAt(30, 36), pAt(23, 36)); rack(pAt(-29, 36), pAt(-38, 36))
  rack(pW(22), pW(2)); rack(pW(-25), pW(-45))
  rack(nearest(-34, -89), nearest(-26, -90)); rack(nearest(22, -91), nearest(30, -90))
  {
    const p0 = Math.round(pW(-4)), p1 = p0 + 3
    for (let k = p0; k < p1; k++) {
      const e = (k === p0 ? 'l' : '') + (k === p1 - 1 ? 'r' : '')
      block(blue, k, k + 1, 32.6, 36.6, 34.8, 38, 'fb' + e); block(grey, k, k + 1, 32.2, 37, 38, 38.5, 'fbtu' + e)
      if (detail) { block(glazing, k + 0.1, k + 0.9, 32.5, 32.6, 36.2, 37.6, 'f'); block(glazing, k + 0.1, k + 0.9, 36.6, 36.7, 36.2, 37.5, 'b') }
    }
  }

  // --- The Palcos: the flat stacked-box wall on the east side, a tower with a screen at each end.
  const X1 = 45, YP = 48.5, YE = 56.8, H = 33
  if (!detail) {
    const x0 = 35
    box(blue, x0 + 1.2, X1, -YE, YE, 0, H - 0.6, 'tu'); box(grey, x0 + 1, X1 + 0.1, -YP, YP, H - 0.6, H, 'ns')
    for (let k = 0; k < 5; k++) { const za = 9 + k * 4.6; box(glazing, x0 + 1.12, x0 + 1.3, -YP + 0.5, YP - 0.5, za, za + 3.4, 'eu') }
    face(blue, [[x0 - 6, -YE, 0], [x0 - 6, YE, 0], [x0 + 1.2, YE, 6.5], [x0 + 1.2, -YE, 6.5]], [-6.5, 0, 7.2])
    for (const s of [-1, 1]) face(blue, [[x0 - 6, s * YE, 0], [x0 + 1.2, s * YE, 0], [x0 + 1.2, s * YE, 6.5]], [0, s, 0])
    for (let k = 0; k < 6; k++) { const za = 3 + k * 4.8; box(glazing, X1 - 0.1, X1 + 0.08, -YE + 2, YE - 2, za, za + 2.4, 'wu') }
  } else {
    const bays = 16, w = (2 * YP) / bays, y = (k: number) => -YP + k * w
    // the seats before the boxes, the roof over the benches and the dark bench wall
    box(navy, 35.7, 36.2, -YP, YP, 0, 2.9, 'tue'); box(blue, 34.4, 36.6, -YP, YP, 2.9, 3.3, 'e')
    for (let k = 0; k < 6; k++) box(blue, 36.2 + k * 0.62, 36.2 + (k + 1) * 0.62, -YP, YP, 3.3, 3.75 + k * 0.6, 'uens')
    for (let k = 1; k < 8; k++) for (let j = 0; j < 6; j++) box(grey, 36.12 + j * 0.62, 36.2 + (j + 1) * 0.62, y(k * 2) - 0.45, y(k * 2) + 0.45, 3.4 + j * 0.6, 3.83 + j * 0.6, 'ue')
    box(navy, 40.2, 40.6, -YP, YP, 6.4, 9.6, 'tuens')
    face(blue, [[39.92, -YP, 6.75], [40.3, -YP, 6.75], [40.3, YP, 6.75], [39.92, YP, 6.75]], [0, 0, 1])
    // the awning over them
    { const a: XY[] = [[36.6, 8.6], [39.4, 9.9], [39.4, 9.5], [36.6, 8.2]], ends = [-YP, YP]
      for (let i = 0; i < 4; i++) { const [p, q] = [a[i], a[(i + 1) % 4]]; if (i === 1) continue; face(blue, [[p[0], ends[0], p[1]], [q[0], ends[0], q[1]], [q[0], ends[1], q[1]], [p[0], ends[1], p[1]]], i === 0 ? [-1.3, 0, 2.8] : i === 2 ? [1.3, 0, -2.8] : [-1, 0, 0]) } }
    // the glazed boxes, a panel per bay, then four open balconies between slabs
    box(blue, 38.6, 41, -YP, YP, 9.3, 14, 'ens')
    for (let k = 0; k < bays; k++) for (const h of [0, 0.5]) box(glazing, 38.5, 38.7, y(k + h) + 0.16, y(k + h + 0.5) - 0.16, 10.2, 12.9, 'e')
    box(navy, 41, 41.5, -YP, YP, 14, 31.6, 'tuens')
    for (let l = 0; l < 4; l++) {
      const z = 14 + l * 4.4
      box(blue, 37.9, 41.1, -YP, YP, z - 0.45, z, 'ens')
      box(grey, 37.9, 38.1, -YP, YP, z, z + 1.05, 'uns')
      for (let k = 0; k < bays; k++) { // each box's own seats: a low dark-blue block behind the rail
        box(blue, 39, 40.3, y(k) + 0.5, y(k + 1) - 0.5, z, z + 0.95, 'ue')
        if (k) box(blue, 38.3, 41.1, y(k) - 0.12, y(k) + 0.12, z, z + (l < 3 ? 3.95 : 4.4), 'tue')
      }
    }
    // the roof: a pale top, a blue fascia, the name on it; lamps and camera cages along its edge
    box(blue, 37.3, 45.2, -YP, YP, 31.6, 32.7, 't'); box(grey, 37.3, 45.2, -YP, YP, 32.7, 33, 'u')
    box(blue, 37, 37.4, -12.5, 12.5, 31.3, 33.9)
    const sign: Sign = { c: [37, 0, 32.6], r: [0, -1], n: [-1, 0] }
    write(yellow, sign, 'LA BOMBONERA', 0, 0, 1.35, 0.19, 0, 0.12)
    for (const u of [-10.6, 10.6]) plate(yellow, sign, SHIELD.map(([a, b]): Pt => [u + a * 1.7, b * 1.8]), -0.05, 0.12)
    for (let k = 0; k < bays; k++) if (Math.abs(y(k) + w / 2) > 13) { const q = y(k) + w / 2; box(grey, 37.5, 37.9, q - 1, q + 1, 32.9, 34, 'u'); box(lamps, 37.3, 37.5, q - 0.85, q + 0.85, 33.15, 33.85, 'e') }
    for (const q of [-32, 15, 34]) { box(navy, 37.6, 39.4, q - 0.9, q + 0.9, 34.4, 37); for (const [a, b] of [[-0.8, 37.7], [0.8, 37.7], [-0.8, 39.3], [0.8, 39.3]]) rod(grey, [b, q + a, 32.9], [b, q + a, 34.5], 0.1) }
    // the street side: floor bands of windows between piers
    box(blue, 41.5, X1, -YP, YP, 0, 31.8, 'tuwns')
    for (let k = 0; k < bays; k++) for (let l = 0; l < 6; l++) box(glazing, X1 - 0.05, X1 + 0.08, y(k) + 0.8, y(k + 1) - 0.8, 3 + l * 4.8, 5.4 + l * 4.8, 'w')
    for (let k = 0; k <= bays; k += 2) box(blue, X1 - 0.05, X1 + 0.5, y(k) - 0.3, y(k) + 0.3, 0, 31.6, 'wu')
  }
  for (const s of [1, -1]) {
    const ya = Math.min(s * YP, s * YE), yb = Math.max(s * YP, s * YE)
    box(blue, 36.2, X1, ya, yb, 0, 37)
    box(navy, 35.7, 36.4, ya + 0.3, yb - 0.3, 30, 36.7, 'e')
    if (detail) {
      box(navy, 36.02, 36.3, ya + 0.6, yb - 0.6, 5, 29, 'e')
      for (let l = 0; l < 6; l++) { const z = 4.6 + l * 4.4; box(blue, 34.9, 36.3, ya + 0.2, yb - 0.2, z, z + 1.4, 'e'); box(blue, 35.4, 36, ya + 1.2, yb - 1.2, z + 1.35, z + 2.1, 'eu') }
      for (let l = 0; l < 6; l++) box(glazing, X1 - 0.05, X1 + 0.08, ya + 1.5, yb - 1.5, 3 + l * 4.8, 5.4 + l * 4.8, 'w')
      for (const [xa, xb, a, b] of [[36.3, 36.5, ya, yb], [44.7, 44.9, ya, yb], [36.3, 44.9, ya + 0.1, ya + 0.3], [36.3, 44.9, yb - 0.3, yb - 0.1]]) box(blue, xa, xb, a, b, 36.9, 38, 'u')
    }
    // the lattice mast on the tower's outer face, its white pointed tip
    const mx = 41, my = s * (YE + 0.85), zb = 28.5, zt = 60, tip = 67
    const half = (z: number) => 0.95 - (0.45 * (z - zb)) / (zt - zb)
    if (detail) {
      const cn = (k: number, z: number): V3 => [mx + (k === 0 || k === 3 ? -1 : 1) * half(z), my + (k < 2 ? -1 : 1) * half(z), z]
      for (let k = 0; k < 4; k++) {
        tube(grey, cn(k, zb), cn(k, zt), 0.15, 0.12, 4, false, true)
        const N = 11
        for (let j = 0; j < N; j++) { const za = zb + ((zt - zb) * j) / N, zc = zb + ((zt - zb) * (j + 1)) / N, l = (k + 1) % 4; rod(grey, cn(j % 2 ? k : l, za), cn(j % 2 ? l : k, zc), 0.09) }
      }
      tube(grey, [mx, my, zt - 0.1], [mx, my, tip], 0.85, 0.06, 4, true, true)
    } else tube(grey, [mx, my, zb], [mx, my, tip], 1.1, 0.25, 4, true, true)
  }

  if (detail) {
    // --- Stairs down the tiers, vomitories near the top of the upper tier, barriers on the end terraces.
    const stair = (p: Part, k: number, T: Tier, w: number) => {
      const o = out(k), t: XY = [-o[1], o[0]], dz = (T.z1 - T.z0) / T.n, dd = (T.d1 - T.d0) / T.n
      const q = (s: number, d: number, z: number): V3 => { const c = at(k, d, z); return [c[0] + t[0] * w * s, c[1] + t[1] * w * s, z] }
      const a: XY = [T.d0 - 0.08, T.z0 + dz + 0.1], b: XY = [T.d1 - dd, T.z1 + 0.1]
      face(p, [q(-1, a[0], a[1]), q(1, a[0], a[1]), q(1, b[0], b[1]), q(-1, b[0], b[1])], [0, 0, 1])
      for (const s of [-1, 1]) face(p, [q(s, a[0], a[1] - dz), q(s, a[0], a[1]), q(s, b[0], b[1]), q(s, b[0], b[1] - dz)], [t[0] * s, t[1] * s, 0])
      face(p, [q(-1, a[0], a[1] - dz), q(1, a[0], a[1] - dz), q(1, a[0], a[1]), q(-1, a[0], a[1])], [-o[0], -o[1], 0])
    }
    const nEnd = Math.floor(pAt(-20, 17)), sEnd = Math.ceil(nearest(-30, -90)) // the end stands are standing terraces
    for (let k = 2; k < NB - 1; k += 3) {
      const end = k <= nEnd || k >= sEnd
      stair(end ? blue : grey, k, L, 0.6); if (!(k < 9)) stair(yellow, k, M, 0.6); stair(navy, k, U, 0.55)
    }
    for (let k = 1; k < NB - 1; k += 3) {
      const d = 28.6, f = 0.17, z = U.z0 + ((d - U.d0) / (U.d1 - U.d0)) * (U.z1 - U.z0)
      block(navy, k + 0.5 - f, k + 0.5 + f, d, d + 0.1, z, z + 2.3, 'f')
      for (const [a, b, e] of [[-f - 0.06, -f, 'lr'], [f, f + 0.06, 'lr']] as [number, number, string][]) block(blue, k + 0.5 + a, k + 0.5 + b, d - 0.3, d + 3.4, z, z + 2.5, 'ft' + e)
      block(blue, k + 0.5 - f, k + 0.5 + f, d, d + 3.2, z + 2.3, z + 2.5, 'ftu')
    }
    for (const [i0, i1] of [[1, nEnd], [sEnd, NB - 1]]) for (let r = 0; r < 4; r++) for (let i = i0; i < i1; i++) {
      const T = M, k = 1 + r * 2, dd = (T.d1 - T.d0) / T.n, dz = (T.z1 - T.z0) / T.n, d = T.d0 + (k + 0.6) * dd, z = T.z0 + (k + 1) * dz
      const a = i + (r % 2 ? 0.5 : 0.08), b = a + 0.42, x = at(a + 0.2, d, 0)
      if (x[1] > 0 && x[0] > -6.5 && x[0] < 7) continue // clear of the lettering
      rod(grey, at(a, d + 0.06, z + 0.96), at(b, d + 0.06, z + 0.96), 0.1, true)
      for (const q of [a + 0.012, b - 0.012]) rod(grey, at(q, d + 0.06, z - 0.05), at(q, d + 0.06, z + 0.92), 0.08)
    }
    // the fence before the end terraces and round the corners
    for (const [p0, p1] of [[0.1, nEnd + 2], [sEnd - 2, NB - 0.1]]) {
      const ks = [p0, ...Array.from({ length: NB }, (_, i) => i).filter((i) => i > p0 && i < p1), p1]
      for (let i = 0; i + 1 < ks.length; i++) {
        rod(navy, at(ks[i], -1.2, 2.9), at(ks[i + 1], -1.2, 2.9), 0.1, i === 0 || i + 2 === ks.length)
        for (const f of [0, 0.5]) { const q = ks[i] + (ks[i + 1] - ks[i]) * f; rod(navy, at(q, -1.2, 0), at(q, -1.2, 2.9), 0.1) }
      }
      const q = ks[ks.length - 1]; rod(navy, at(q, -1.2, 0), at(q, -1.2, 2.9), 0.1)
    }
  }

  const parts: Array<{ part: Part; material: MaterialSpec }> = [
    { part: blue, material: { ...finish('boca-blue', 0x3c5ea6), floodlight: (_p, n) => (n[2] > 0.6 ? 0.1 : 0.7) } },
    { part: yellow, material: { ...finish('boca-yellow', 0xe8c446), floodlight: (_p, n) => (n[2] > 0.6 ? 0.1 : 0.8) } },
    { part: navy, material: finish('boca-navy', detail ? 0x2b3c66 : 0x34497a) },
    { part: glazing, material: { name: 'window', color: 0x64798a, roughness: 0.35 } },
    { part: grey, material: finish('bombonera-grey', 0xb9bcbf) },
    { part: lamps, material: { name: 'lamp', color: 0xe8e6e0, roughness: 0.5 } },
  ]
  return parts
}

if (import.meta.main) {
  for (const detail of [false, true]) {
    const parts = build(detail)
    const triangles = parts.reduce((t, { part }) => t + part.triangles, 0)
    console.log(parts.map((p) => `${p.material.name}:${p.part.triangles}`).join(' '), triangles)
    if (triangles > (detail ? 40_000 : 6500)) throw new Error(`triangle budget exceeded: ${triangles}`)
    const glb = writeGlb('La Bombonera', parts, {
      license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor',
      bearing: 333.3, elevation: 0, height: 67,
    })
    if (glb.length > (detail ? 1_500_000 : 250_000)) throw new Error(`size budget exceeded: ${glb.length}`)
    const file = new URL(`../models/buenos-aires-la-bombonera${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
    await Bun.write(file, glb)
    console.log(`${file}: ${triangles} triangles, ${glb.length} bytes`)
  }
}
