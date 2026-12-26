/**
 * Estadio Centenario and the Torre de los Homenajes (Parque Batlle,
 * Montevideo; architect Juan Antonio Scasso, opened 18 July 1930 for the
 * first World Cup) — procedural, CC0-1.0, no textures.
 * bun generators/montevideo-estadio-centenario.ts
 *
 * Map frame: x across the pitch (+x the Olímpica stand and the tower,
 * east-north-east), y along it (+y the Colombes end, north-north-west), z
 * up, metres. Placed at bearing 329: the pitch's long side (OSM
 * leisure=pitch way/179533172, 104.5 x 68.0 m, runs at 149 / 329 deg).
 * Anchor -56.152820, -34.894512: the pitch centre.
 *
 * Plan (OSM building=stadium relation/8725753 in this frame): four separate
 * stands (Olímpica relation/8725750, Colombes 8725751, América 8725752,
 * Amsterdam 8725754) with open gaps of about 6-9 m between them, the inner
 * edge a rounded rectangle about 106 x 146 m, the outer radius 131-136 m
 * (drawn 133), América 105-113 m (drawn 109). Each stand is drawn between
 * the mean angles of its OSM ends: Olímpica +-47.3 deg from +x, Colombes
 * 51.5-128.3, América 131.8-227.3, Amsterdam the mirror of Colombes.
 *
 * Section, ESTIMATED from the photos, no published section found: the low
 * bank at the pitch wall, then the seat tiers from 7.6 m to the rim at 21 m
 * over the field; América at 0.81 of that height, its roof at 20 m.
 *
 * Corrected in December 2026, in the low model and the detail alike:
 *  - The tower is grey-white concrete, with no blue: a slim blade to 89 m on
 *    the pitch side, a lower ribbed body to 75 m behind it, nine balconies up
 *    each side in the shaded slot between them (torre, torre2, ob2004). The
 *    earlier model had a broad shaft with blue stripes. Heights unchanged:
 *    100 m "coronada por un asta" (es.wikipedia); OSM way/1552527230 height
 *    75, 1552527231 height 100, 1552527232 and 1552527233 height 15 (the
 *    winged base). Drawn 6 x 6 m, a little over OSM.
 *  - The América roof is trimmed to OSM relation/8725772 (157-202 deg, from
 *    r 92 to the outer wall) and grey (aer, v94459).
 *  - The corner gaps are open, as in OSM, and the floodlight masts stand in
 *    them (aer, c2021, v94459), about 47 m tall (estimated in v94459).
 *  - The Olímpica's seats are blue like the others (c2021, ob2004, rec26);
 *    they were white until the works of 2021 (aer 2017, torre2).
 *  - The América's outside wall is plain blue; its mural is left out.
 *  - The scoreboard stands on the Colombes rim (dentro, v52852).
 *  - The blue stair block stands out of the América's outer wall at the
 *    entrance, x -113..-106, y 5..15 (the bump in OSM relation/8725752).
 *
 * Detail (.detail.glb): the three seat tiers of each stand (two on América)
 * as stepped rows, fewer than the real count; blue seat fronts and white seat
 * tops; the sections in three tones (celeste, a deeper blue, grey-white) as
 * read off ob2004 (Olímpica), dentro (Colombes), c2021 (Amsterdam) and
 * v94459 (América, with the mixed blue blocks round the tunnel). No lettering
 * is seen in the seats in any photo listed here, so none is drawn. Aisles,
 * walled stairs, upper gates, the gallery and press block, the sign
 * "ESTADIO CENTENARIO 1930" (v94459), the scoreboard on the Colombes (dentro),
 * the small windows of the outer wall (c2021), lattice floodlight heads.
 * INVENTED or estimated: the exact number and spacing of windows and piers,
 * the outside of the América and its entrance canopy, row counts, the depth
 * of the press block, the flag poles' spacing. Left out: adverts, event
 * covers, murals, fences, dugouts, the pitch and its surround.
 *
 * Elevation 0: the bowl is set into the ground (the outside walls read
 * about 10-15 m high against a 21 m rim in aer and cordero; the ends carry
 * earth banks, "taludes"), and the map's terrain already carries that pit:
 * Mapterhorn (z12 only here) reads the field about 1 m and the ground round
 * the bowl 5 m (west, América) to 15-20 m (east, Olímpica) above the lowest
 * point, as for Nippert Stadium. No published field level found; doubt.
 *
 * Evidence (all EVIDENCE):
 *  - OSM: relations above, leisure=stadium relation/2512517 (Q498245).
 *  - Photos, Wikimedia Commons:
 *    - aer: Marcelo Campi, "Estadio Centenario (vista aérea).jpg", CC BY-SA 2.0.
 *      https://commons.wikimedia.org/wiki/File:Estadio_Centenario_(vista_a%C3%A9rea).jpg
 *    - c2021: Marcelo Campi, "Estadio Centenario 2021.jpg", CC BY-SA 2.0 (night).
 *      https://commons.wikimedia.org/wiki/File:Estadio_Centenario_2021.jpg
 *    - torre: rodoluca, "El Estadio Centenario y la Torre de los Homenajes,
 *      Montevideo, Uruguay - panoramio.jpg", CC BY-SA 3.0.
 *      https://commons.wikimedia.org/wiki/File:El_Estadio_Centenario_y_la_Torre_de_los_Homenajes,_Montevideo,_Uruguay_-_panoramio.jpg
 *    - torre2: Uwebart, "Torre de los Homenajes (Estadio Centenario,
 *      Montevideo) above Tribuna Olimpica.jpg", CC BY-SA 3.0.
 *      https://commons.wikimedia.org/wiki/File:Torre_de_los_Homenajes_(Estadio_Centenario,_Montevideo)_above_Tribuna_Olimpica.jpg
 *    - titi: TitiNicola, "Estadio Centenario Montevideo Uruguay.jpg", CC BY-SA 4.0.
 *      https://commons.wikimedia.org/wiki/File:Estadio_Centenario_Montevideo_Uruguay.jpg
 *    - cordero: Ismael Cordero, "Estadio Centenario, Montevideo, Uruguay.JPG", CC BY-SA 3.0.
 *      https://commons.wikimedia.org/wiki/File:Estadio_Centenario,_Montevideo,_Uruguay.JPG
 *    - dentro: JohnnyLBDP, "Estadio Centenario por dentro.png", CC BY-SA 4.0.
 *      https://commons.wikimedia.org/wiki/File:Estadio_Centenario_por_dentro.png
 *    - v94459: Alebasi24, "Visita ao estádio do Nacional em Montevidéu (94459).jpg", CC BY-SA 4.0, 26 July 2025.
 *      https://commons.wikimedia.org/wiki/File:Visita_ao_est%C3%A1dio_do_Nacional_em_Montevid%C3%A9u_(94459).jpg
 *    - v52852: Alebasi24, "Visita ao estádio do Nacional em Montevidéu (52852).jpg", CC BY-SA 4.0.
 *      https://commons.wikimedia.org/wiki/File:Visita_ao_est%C3%A1dio_do_Nacional_em_Montevid%C3%A9u_(52852).jpg
 *    - ob2004: Intendencia de Montevideo (source montevideo.gub.uy), "Recorrida por obras del Estadio Centenario - 20211207dicimouysm2004.jpg", CC BY-SA 4.0.
 *      https://commons.wikimedia.org/wiki/File:Recorrida_por_obras_del_Estadio_Centenario_-_20211207dicimouysm2004.jpg
 *    - rec26: Intendencia de Montevideo (source montevideo.gub.uy), "Recorrida por Estadio Centenario por previa de final de copa Libertadores - 20261127dicimouypd7354.jpg", CC BY-SA 4.0.
 *      https://commons.wikimedia.org/wiki/File:Recorrida_por_Estadio_Centenario_por_previa_de_final_de_copa_Libertadores_-_20261127dicimouypd7354.jpg
 *  - Published: es.wikipedia "Estadio Centenario" (tower 100 m, nine
 *    balconies, three rings on the Olímpica, capacity 60,235).
 *  - No lidar or usable terrain here. No commercial imagery.
 *
 * Simplified: the taludes are left to the map's terrain. Doubts: every tier height, the field level.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'
import { strokes, type Pt } from './lettering'
import { face, tube } from './seoul-world-cup-stadium'

const RAD = Math.PI / 180
/** The pitch wall: a rounded rectangle 53 x 73 m (OSM relation/8725753's inner ring). */
const rin = (t: number) => Math.pow(Math.pow(Math.abs(Math.cos(t) / 53), 4) + Math.pow(Math.abs(Math.sin(t) / 73), 4), -0.25)

/** The four stands: the angles their ends stand at, the outer radius, the height factor (all but the factor from OSM). */
type Stand = { t0: number; t1: number; R: number; h: number; name: 'O' | 'C' | 'A' | 'M' }
const OLIMPICA: Stand = { name: 'O', t0: -47.3 * RAD, t1: 47.3 * RAD, R: 133, h: 1 }
const COLOMBES: Stand = { name: 'C', t0: 51.5 * RAD, t1: 128.3 * RAD, R: 133, h: 1 }
const AMERICA: Stand = { name: 'A', t0: 131.8 * RAD, t1: 227.3 * RAD, R: 109, h: 0.81 }
const AMSTERDAM: Stand = { name: 'M', t0: 231.6 * RAD, t1: 308.4 * RAD, R: 133, h: 1 }
const STANDS = [OLIMPICA, COLOMBES, AMERICA, AMSTERDAM]

/** Radius at s: -1 the pitch wall, 0 the front of the seat tiers, 1 the outer wall; e more metres out. */
const radius = (S: Stand, s: number, t: number, e = 0) => {
  const a = rin(t), b = a + 0.33 * (133 - a)
  return (s < 0 ? b + s * (b - a) : b + s * (S.R - b)) + e
}
type PP = [number, number, number?] // s, z, extra metres outward
const exact = (S: Stand, q: PP, t: number): V3 => { const r = radius(S, q[0], t, q[2] ?? 0); return [r * Math.cos(t), r * Math.sin(t), q[1]] }
/** Every ring of a stand is one polygon with its corners at the same angles, so pieces that meet share their edges. */
const CELL = 7.5
const cells = (S: Stand) => Math.round(((S.t1 - S.t0) * 115) / CELL)
const at = (S: Stand, q: PP, t: number): V3 => {
  const n = cells(S), d = (S.t1 - S.t0) / n, i = Math.min(n - 1, Math.max(0, Math.floor((t - S.t0) / d + 1e-9)))
  const a = exact(S, q, S.t0 + i * d), b = exact(S, q, S.t0 + (i + 1) * d), u = (t - S.t0) / d - i
  return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, q[1]]
}
/** Outward normal in plan of the ring s at angle t. */
const out = (S: Stand, s: number, t: number): [number, number] => {
  const a = exact(S, [s, 0], t - 0.004), b = exact(S, [s, 0], t + 0.004), l = Math.hypot(b[0] - a[0], b[1] - a[1])
  return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]
}
/** Lofts a profile from t0 to t1; side +1 shows the left of an outgoing, rising profile. */
function loft(p: Part, S: Stand, prof: PP[], side: 1 | -1, t0 = S.t0, t1 = S.t1) {
  const d = (S.t1 - S.t0) / cells(S), T = [t0]
  for (let i = 1; i < cells(S); i++) { const t = S.t0 + i * d; if (t > t0 + 1e-6 && t < t1 - 1e-6) T.push(t) }
  T.push(t1)
  for (let i = 0; i < prof.length - 1; i++) {
    const A = prof[i], B = prof[i + 1], tm = (t0 + t1) / 2
    const dr = radius(S, B[0], tm, B[2] ?? 0) - radius(S, A[0], tm, A[2] ?? 0), dz = B[1] - A[1], l = Math.hypot(dr, dz) || 1
    const N = (t: number): V3 => { const o = out(S, A[0], t), k = (-dz * side) / l; return [o[0] * k, o[1] * k, (dr * side) / l] }
    for (let j = 0; j + 1 < T.length; j++) {
      const a = T[j], b = T[j + 1]
      const p0 = at(S, A, a), p1 = at(S, A, b), p2 = at(S, B, b), p3 = at(S, B, a), na = N(a), nb = N(b)
      p.tri(p0, p1, p2, undefined, undefined, undefined, [na, nb, nb]); p.tri(p0, p2, p3, undefined, undefined, undefined, [na, nb, na])
    }
  }
}
/** A block between two angles and two rings. Faces: f inner, b outer, t top, u under, l low-t end, r high-t end. */
function block(p: Part, S: Stand, t0: number, t1: number, A: [number, number?], B: [number, number?], z0: number, z1: number, faces: string) {
  const q = (t: number, a: [number, number?], z: number) => at(S, [a[0], z, a[1]], t), o = out(S, A[0], (t0 + t1) / 2), T: V3 = [-o[1], o[0], 0]
  if (faces.includes('f')) face(p, [q(t0, A, z0), q(t1, A, z0), q(t1, A, z1), q(t0, A, z1)], [-o[0], -o[1], 0])
  if (faces.includes('b')) face(p, [q(t0, B, z0), q(t1, B, z0), q(t1, B, z1), q(t0, B, z1)], [o[0], o[1], 0])
  if (faces.includes('t')) face(p, [q(t0, A, z1), q(t1, A, z1), q(t1, B, z1), q(t0, B, z1)], [0, 0, 1])
  if (faces.includes('u')) face(p, [q(t0, A, z0), q(t1, A, z0), q(t1, B, z0), q(t0, B, z0)], [0, 0, -1])
  if (faces.includes('l')) face(p, [q(t0, A, z0), q(t0, B, z0), q(t0, B, z1), q(t0, A, z1)], [-T[0], -T[1], 0])
  if (faces.includes('r')) face(p, [q(t1, A, z0), q(t1, B, z0), q(t1, B, z1), q(t1, A, z1)], T)
}
/** A radial wall of half-width w (m) at angle t, its foot at zb, its top following (s, z) points. */
function rib(p: Part, S: Stand, t: number, w: number, top: PP[], zb: (i: number) => number, faces = 'lrtfb') {
  const q = (k: number, s: PP, z: number): V3 => { const c = at(S, s, t); return [c[0] - Math.sin(t) * w * k, c[1] + Math.cos(t) * w * k, z] }, T: V3 = [-Math.sin(t), Math.cos(t), 0], O: V3 = [Math.cos(t), Math.sin(t), 0]
  for (let i = 0; i + 1 < top.length; i++) {
    const A = top[i], B = top[i + 1]
    if (faces.includes('t')) face(p, [q(-1, A, A[1]), q(1, A, A[1]), q(1, B, B[1]), q(-1, B, B[1])], [-O[0] * (B[1] - A[1]), -O[1] * (B[1] - A[1]), Math.abs(radius(S, B[0], t, B[2] ?? 0) - radius(S, A[0], t, A[2] ?? 0)) + 1e-6])
    if (Math.abs(radius(S, B[0], t, B[2] ?? 0) - radius(S, A[0], t, A[2] ?? 0)) < 1e-6) continue
    for (const [k, f] of [[-1, 'l'], [1, 'r']] as [number, string][]) if (faces.includes(f)) face(p, [q(k, A, zb(i)), q(k, B, zb(i + 1)), q(k, B, B[1]), q(k, A, A[1])], [T[0] * k, T[1] * k, 0])
  }
  const F = top[0], L = top[top.length - 1]
  if (faces.includes('f')) face(p, [q(-1, F, zb(0)), q(1, F, zb(0)), q(1, F, F[1]), q(-1, F, F[1])], [-O[0], -O[1], 0])
  if (faces.includes('b')) face(p, [q(-1, L, zb(top.length - 1)), q(1, L, zb(top.length - 1)), q(1, L, L[1]), q(-1, L, L[1])], O)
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
type Sign = { c: V3; r: [number, number]; n: [number, number] }
const onSign = (s: Sign, u: number, v: number, w: number): V3 => [s.c[0] + s.r[0] * u + s.n[0] * w, s.c[1] + s.r[1] * u + s.n[1] * w, s.c[2] + v]
const arc = (cx: number, cy: number, rx: number, ry: number, a0: number, a1: number, n: number): Pt[] =>
  Array.from({ length: n + 1 }, (_, k) => { const a = ((a0 + ((a1 - a0) * k) / n) * Math.PI) / 180; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)] })
/** Plain sans capitals as centre lines, 1 high: width and strokes (the signs' own letters are a plain grotesque). */
const GLYPH: Record<string, [number, Pt[][]]> = {
  A: [0.72, [[[0, 0], [0.36, 1], [0.72, 0]], [[0.14, 0.32], [0.58, 0.32]]]],
  B: [0.58, [[[0, 0], [0, 1], [0.3, 1], ...arc(0.3, 0.76, 0.22, 0.24, 70, -90, 4), [0, 0.52]], [[0.3, 0.52], ...arc(0.32, 0.26, 0.26, 0.26, 70, -90, 4), [0, 0]]]],
  C: [0.7, [arc(0.38, 0.5, 0.38, 0.5, 48, 312, 8)]],
  D: [0.62, [[[0, 0], [0, 1], [0.24, 1], ...arc(0.24, 0.5, 0.38, 0.5, 75, -75, 6), [0.24, 0], [0, 0]]]],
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
  '-': [0.3, [[[0, 0.5], [0.3, 0.5]]]],
  '1': [0.2, [[[0, 0.8], [0.2, 1], [0.2, 0]]]],
  '9': [0.6, [arc(0.3, 0.68, 0.3, 0.32, 0, 360, 8), [[0.6, 0.68], [0.5, 0.3], [0.2, 0]]]],
  '3': [0.54, [[...arc(0.27, 0.75, 0.25, 0.25, 140, -80, 6), ...arc(0.27, 0.26, 0.27, 0.26, 80, -140, 6)]]],
  '0': [0.6, [arc(0.3, 0.5, 0.3, 0.5, 0, 360, 10)]],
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

// Seat sections, read off c2021, ob2004 (Olimpica), dentro (Colombes) and v94459 (America): b the
// deeper blue, a the pale celeste, g grey-white. Lists run with the angle; a number is a section's
// relative width. "|" is one of the walled stairs between groups of the middle tier.
const rev = (s: string) => s.split(' ').reverse().join(' ')
const OL3 = 'b a b a b a b a b a b', OL2 = 'b2 g | g b2 g | g b2 g | g b2 g | g b2 g | g b2', OL1 = 'a1.4 b a b a a b a b a1.4'
const END3 = 'g.7 b g b1.9 g a1.9 g b1.5 g b1.2', END2 = 'b.6 b | a a | b b | a a | b b'
const COLOR: Record<string, [string, string, string]> = {
  O: [OL1, OL2, OL3], C: ['a a b b b b b b a a', END2, END3], M: [rev('a a b b b b a b a a'), rev(END2), rev(END3)],
}

function build(detail: boolean) {
  const concrete = new Part(), white = new Part(), celeste = new Part(), blue = new Part(), glazing = new Part(), lamps = new Part()
  const seat: Record<string, Part> = { a: celeste, b: blue, g: concrete }
  type Tier = { s0: number; z0: number; s1: number; z1: number; n: number }
  const sect = (list: string, S: Stand, a = S.t0, b = S.t1) => {
    const it = list.split(' ').filter((x) => x !== '|').map((x) => ({ c: x[0], w: x.length > 1 ? Number(x.slice(1)) : 1 })), W = it.reduce((q, x) => q + x.w, 0)
    let t = a
    const res = it.map((x) => { const r = { c: x.c, a: t, b: t + ((b - a) * x.w) / W }; t = r.b; return r })
    const walls: number[] = []
    let i = -1
    for (const x of list.split(' ')) if (x === '|') walls.push(res[i].b); else i++
    return { res, walls }
  }
  /** Stepped rows: the seat fronts in the section's colour, a pale strip of seat tops, the step behind. */
  const rows = (S: Stand, T: Tier, a: number, b: number, col: Part) => {
    for (let k = 0; k < T.n; k++) {
      const ds = (T.s1 - T.s0) / T.n, dz = (T.z1 - T.z0) / T.n, s = T.s0 + k * ds, z = T.z0 + k * dz
      loft(col, S, [[s, z], [s, z + dz]], 1, a, b)
      loft(white, S, [[s, z + dz], [s + ds * 0.32, z + dz]], 1, a, b)
      loft(col, S, [[s + ds * 0.32, z + dz], [s + ds, z + dz]], 1, a, b)
    }
  }
  const stair = (S: Stand, T: Tier, t: number, w = 0.55) => {
    const ds = (T.s1 - T.s0) / T.n, dz = (T.z1 - T.z0) / T.n, r = (T.s1 - T.s0) * 0.002
    const base = [T.z0 + 0.02, T.z1 - dz]
    rib(concrete, S, t, w, [[T.s0 - r, T.z0 + dz + 0.1, -0.08], [T.s1 - ds, T.z1 + 0.1]], (i) => base[i], 'lrtfb')
  }
  const span = (S: Stand, m: number) => m / S.R // metres along the wall to radians

  for (const S of STANDS) {
    const h = S.h, am = S.name === 'A', wallPart = am ? celeste : concrete
    // the pitch wall and the lowest bank, with its own seats on the two long sides
    const bank: Tier = { s0: -1, z0: 1.2 * h, s1: -0.12, z1: (detail ? 4.8 : 7) * h, n: 4 }
    loft(concrete, S, [[-1, 0], [-1, 1.2 * h]], 1)
    if (!detail) {
      loft(concrete, S, [[-1, 1.2 * h], [-0.09, 7 * h], [0, 7 * h], [0, 7.6 * h], ], 1)
      loft(celeste, S, [[0, 7.6 * h], [0.49, 14 * h]], 1)
      loft(concrete, S, [[0.49, 14 * h], [0.535, 14 * h], [0.535, 14.6 * h]], 1)
      loft(celeste, S, [[0.535, 14.6 * h], [0.985, 20.5 * h]], 1)
      loft(concrete, S, [[0.985, 20.5 * h], [0.985, 21.2 * h], [1, 21.2 * h]], 1)
      loft(wallPart, S, [[1, 0], [1, 21.2 * h]], -1)
      for (const [a, b] of [[4, 7], [13, 16]]) loft(glazing, S, [[1, a * h, 0.1], [1, b * h, 0.1]], -1, S.t0 + 0.03, S.t1 - 0.03)
      for (let k = 1; k < 7; k++) { const t = S.t0 + ((S.t1 - S.t0) * k) / 7; for (const [s0, z0, s1, z1] of [[0, 7.6, 0.49, 14], [0.535, 14.6, 0.985, 20.5]]) rib(concrete, S, t, 0.6, [[s0, z0 * h + 0.2], [s1, z1 * h + 0.2]], (i) => (i ? z1 : z0) * h - 0.1, 'lrtf') }
      const top: PP[] = [[-1, 1.7 * h], [-0.09, 7.5 * h], [0, 8.1 * h], [0.49, 14.5 * h], [0.535, 15.1 * h], [0.985, 21.2 * h], [1, 21.2 * h]]
      for (const [t, k] of [[S.t0, -1], [S.t1, 1]]) rib(concrete, S, t + (k * 0.3) / 133, 0.4, top, () => 0)
      continue
    }
    if (am || S.name === 'O') {
      const { res } = sect('a a a a', S, S.t0 + 0.09, S.t1 - 0.09)
      const B: Tier = { ...bank, s0: -0.86, z0: 1.2 * h }
      loft(concrete, S, [[-1, 1.2 * h], [-0.86, 1.2 * h]], 1)
      for (const q of res) rows(S, B, q.a, q.b, celeste)
      for (const q of res.slice(1)) stair(S, B, q.a, 0.8)
      // plain concrete aprons at both ends, a low wall between them and the seats
      const ds = (B.s1 - B.s0) / B.n, dz = (B.z1 - B.z0) / B.n
      for (const [a, b, e] of [[S.t0, res[0].a, res[0].a], [res[3].b, S.t1, res[3].b]]) {
        loft(concrete, S, [[B.s0, B.z0], [B.s1, B.z1]], 1, a, b)
        rib(concrete, S, e, 0.25, [[B.s0 - 0.004, B.z0 + dz + 0.3], [B.s1 - ds, B.z1 + 0.3], [B.s1 + 0.01, B.z1 + 0.3]], (i) => [B.z0 - 0.2, B.z1 - dz - 0.2, B.z1 - 0.2][i])
      }
    } else for (let k = 0; k < bank.n; k++) { // bare concrete steps at the two ends
      const ds = (bank.s1 - bank.s0) / bank.n, dz = (bank.z1 - bank.z0) / bank.n
      loft(concrete, S, [[bank.s0 + k * ds, bank.z0 + k * dz], [bank.s0 + k * ds, bank.z0 + (k + 1) * dz], [bank.s0 + (k + 1) * ds, bank.z0 + (k + 1) * dz]], 1)
    }
    loft(concrete, S, [[-0.12, 4.8 * h], [0, 4.8 * h]], 1)
    loft(glazing, S, [[0, 4.8 * h], [0, 6.2 * h]], 1); loft(concrete, S, [[0, 6.2 * h], [0, 6.2 * h, -0.4], [0, 8 * h, -0.4], [0, 8 * h]], 1)
    for (let t = S.t0 + 0.05; t < S.t1 - 0.03; t += 0.07) rib(concrete, S, t, 0.3, [[0, 6.3 * h, -0.3], [0, 6.3 * h, 0.1]], () => 4.7 * h, 'lrf')

    if (!am) {
      const T1: Tier = { s0: 0, z0: 7.6, s1: 0.3, z1: 11.4, n: 6 }, T2: Tier = { s0: 0.335, z0: 12, s1: 0.62, z1: 15.5, n: 6 }, T3: Tier = { s0: 0.68, z0: 17, s1: 0.985, z1: 20.7, n: 7 }
      ;[T1, T2, T3].forEach((T, i) => {
        const { res, walls } = sect(COLOR[S.name][i], S)
        for (const q of res) rows(S, T, q.a, q.b, seat[q.c])
        for (const q of res.slice(1)) if (!walls.some((w) => Math.abs(w - q.a) < 1e-6)) stair(S, T, q.a)
        // the walled stairs between the middle tier's groups
        for (const w of walls) { stair(S, T, w, 0.9); for (const k of [-1, 1]) { const e = span(S, 1.25) * k; rib(concrete, S, w + e, 0.2, [[T.s0 - 0.02, T.z0 + 0.6], [T.s0 + 0.02, T.z0 + 1.5], [T.s1, T.z1 + 0.9]], (j) => [T.z0 - 0.5, T.z0 - 0.4, T.z1 - 0.7][j]) } }
      })
      // walkways and fronts between the tiers
      loft(concrete, S, [[0.3, 11.4], [0.335, 11.4, -0.25], [0.335, 12.5, -0.25], [0.335, 12.5]], 1)
      loft(concrete, S, [[0.62, 15.5], [0.7, 15.5]], 1); loft(glazing, S, [[0.7, 15.5], [0.7, 16.2]], 1)
      loft(concrete, S, [[0.7, 16.2], [0.675, 16.2], [0.675, 17.5], [0.68, 17.5]], 1)
      // the gates of the upper tier: a dark opening between low walls
      const gates = S.name === 'O' ? [1, 3, 5, 7, 9].map((k) => (k + 0.5) / 11) : [2.2, 5.1, 8, 10.4].map((k) => (S.name === 'C' ? k / 12.2 : 1 - k / 12.2))
      for (const g of gates) {
        const t = S.t0 + (S.t1 - S.t0) * g, w = span(S, 2.6), e = span(S, 0.5)
        block(glazing, S, t - w, t + w, [0.672], [0.69], 15.5, 18, 'f')
        block(concrete, S, t - w - e, t + w + e, [0.672], [0.79], 18, 18.7, 'fbtulr')
        for (const k of [-1, 1]) block(concrete, S, Math.min(t + k * w, t + k * (w + e)), Math.max(t + k * w, t + k * (w + e)), [0.66], [0.79], 15.4, 18.13, 'flrt')
      }
      // the rim and the outer wall: piers, three rows of small windows, a coping
      loft(concrete, S, [[0.985, 20.7], [0.985, 21.2], [1, 21.2, 0.35], [1, 20.6, 0.35], [1, 20.6]], 1)
      loft(concrete, S, [[1, 0], [1, 20.6]], -1)
      const n = cells(S), d = (S.t1 - S.t0) / n
      for (let k = 0; k <= n; k++) block(concrete, S, S.t0 + k * d - span(S, 0.45), S.t0 + k * d + span(S, 0.45), [1, -0.1], [1, 0.4], 0, 20.65, 'blr')
      for (let k = 0; k < n; k++) for (const z of [9.6, 13.2, 17]) for (const f of [0.28, 0.72]) block(glazing, S, S.t0 + (k + f - 0.13) * d, S.t0 + (k + f + 0.13) * d, [1], [1, 0.08], z, z + 1.1, 'b')
      for (let k = 1; k < 9; k++) { const c = at(S, [0.993, 21.1], S.t0 + ((S.t1 - S.t0) * k) / 9); if (Math.hypot(c[0] - 128, c[1]) > 9) rod(concrete, c, [c[0], c[1], 27.5], 0.12, true) }
      const top: PP[] = [[-1, 2.5], [-0.34, 5.2], [-0.12, 5.6], [0, 8.6], [0.3, 12.4], [0.335, 13], [0.62, 16.5], [0.66, 18], [0.985, 21.7], [1, 21.7, 0.4]]
      for (const [t, k] of [[S.t0, -1], [S.t1, 1]]) rib(concrete, S, t + (k * 0.3) / 133, 0.4, top, () => 0)
    } else {
      // --- America: one seat tier, a glazed gallery over it, an upper tier either side of the press block.
      const T1: Tier = { s0: 0, z0: 7.6 * h, s1: 0.5, z1: 11.3, n: 7 }, T2: Tier = { s0: 0.52, z0: 13.5, s1: 0.93, z1: 16.6, n: 5 }
      const K0 = 157.2 * RAD, K1 = 202.2 * RAD, M0 = 166.5 * RAD, M1 = 193.5 * RAD
      const lo = [...sect('b b a', S, S.t0, M0).res, ...sect('a b b', S, M1, S.t1).res]
      // the angle runs clockwise as seen from the pitch: S.t0 is the Colombes end
      for (const q of lo) rows(S, T1, q.a, q.b, seat[q.c])
      const m = 5
      for (let j = 0; j < m; j++) { // the middle blocks: single seats of both blues, mixed, round the tunnel
        const a = M0 + ((M1 - M0) * j) / m, b = M0 + ((M1 - M0) * (j + 1)) / m
        for (let k = 0; k < T1.n; k++) {
          const ds = (T1.s1 - T1.s0) / T1.n, dz = (T1.z1 - T1.z0) / T1.n, U: Tier = { s0: k * ds, z0: T1.z0 + k * dz, s1: (k + 1) * ds, z1: T1.z0 + (k + 1) * dz, n: 1 }
          for (let c = 0; c < 4; c++) rows(S, U, a + ((b - a) * c) / 4, a + ((b - a) * (c + 1)) / 4, (j * 7 + k * 5 + c * 3 + ((k * c) % 3)) % 5 < 2 ? celeste : blue)
        }
      }
      for (const q of [...lo.slice(1, 3).map((x) => x.a), ...[0, 1, 2, 3, 4, 5].map((j) => M0 + ((M1 - M0) * j) / m), ...lo.slice(4).map((x) => x.a)]) stair(S, T1, q)
      { const t = 180 * RAD, w = span(S, 1.7) // the players' tunnel in the middle block
        block(glazing, S, t - w, t + w, [0.13], [0.15], 7.6, 9.9, 'f'); block(concrete, S, t - w * 1.3, t + w * 1.3, [0.12], [0.42], 9.9, 10.4, 'ftulr')
        for (const k of [-1, 1]) block(concrete, S, t + Math.min(k * w, k * w * 1.3), t + Math.max(k * w, k * w * 1.3), [0.12], [0.42], 7, 9.95, 'flr') }
      loft(concrete, S, [[0.5, 11.3], [0.56, 11.3]], 1); loft(glazing, S, [[0.56, 11.3], [0.56, 12.7]], 1)
      loft(concrete, S, [[0.56, 12.7], [0.5, 12.7], [0.5, 14], [0.52, 14]], 1)
      for (let k = 0; k <= 30; k++) rib(concrete, S, S.t0 + 0.01 + ((S.t1 - S.t0 - 0.02) * k) / 30, 0.13, [[0.5, 12.75, 0.9], [0.5, 12.75, 1.9]], () => 11.2, 'lrf')
      for (const [a, b, l] of [[S.t0, K0, 'b a b'], [K1, S.t1, 'a a a']] as [number, number, string][]) {
        const { res } = sect(l, S, a, b)
        for (const q of res) rows(S, T2, q.a, q.b, seat[q.c])
        for (const q of res.slice(1)) stair(S, T2, q.a)
        loft(concrete, S, [[0.93, 16.6], [0.95, 16.6], [0.95, 17.2], [1, 17.2]], 1, a, b)
      }
      // the press block under the roof: a terrace, two dark window bands, posts
      loft(concrete, S, [[0.52, 14], [0.52, 13.5], [0.64, 13.5], [0.64, 14.3]], 1, K0, K1); loft(glazing, S, [[0.64, 14.3], [0.64, 16.2]], 1, K0, K1)
      loft(concrete, S, [[0.64, 16.2], [0.6, 16.2], [0.6, 16.7], [0.64, 16.7]], 1, K0, K1); loft(glazing, S, [[0.64, 16.7], [0.64, 19.5]], 1, K0, K1)
      for (let k = 0; k <= 22; k++) rib(concrete, S, K0 + 0.004 + ((K1 - K0 - 0.008) * k) / 22, 0.16, [[0.64, 19.5, -0.22], [0.64, 19.5, 0.1]], () => 14.2, 'lrf')
      for (const [t, k] of [[K0, -1], [K1, 1]]) rib(celeste, S, t + k * 0.002, 0.3, [[0.51, 19.45], [0.999, 19.45]], () => 13.3)
      loft(celeste, S, [[1, 17.1], [1, 19.5]], -1, K0, K1)
      // outside: blue walls, window bands, piers
      loft(celeste, S, [[1, 0], [1, 17.2]], -1)
      const n = cells(S), d = (S.t1 - S.t0) / n
      for (let k = 0; k < n; k++) for (const [a, b] of [[3, 4.6], [7.6, 9.2], [12, 13.6]]) block(glazing, S, S.t0 + (k + 0.15) * d, S.t0 + (k + 0.85) * d, [1], [1, 0.08], a, b, 'b')
      for (let k = 0; k <= n; k++) block(celeste, S, S.t0 + k * d - span(S, 0.25), S.t0 + k * d + span(S, 0.25), [1, -0.1], [1, 0.3], 0, 17.1, 'blrt')
      const top: PP[] = [[-1, 1.5], [-0.12, 4.6], [0, 7.1], [0.49, 12.2], [0.495, 14.4], [0.93, 17.6], [1, 17.6, 0.3]]
      for (const [t, k] of [[S.t0, -1], [S.t1, 1]]) rib(concrete, S, t + (k * 0.3) / 109, 0.4, top, () => 0)
    }
  }

  // --- The America roof (OSM relation/8725772): a grey slab over the press block, r 92 to the outer wall.
  {
    const S = AMERICA, K0 = 157.2 * RAD, K1 = 202.2 * RAD, s0 = 0.4
    loft(concrete, S, [[s0, 19.4], [s0, 20.2], [1, 20.2, 0.5], [1, 19.4, 0.5], [s0, 19.4]], 1, K0, K1)
    for (const [t, f] of [[K0, 'l'], [K1, 'r']] as [number, string][]) block(concrete, S, f === 'l' ? t : t - 0.001, f === 'l' ? t + 0.001 : t, [s0], [1, 0.5], 19.4, 20.2, f)
    if (detail) {
      for (let k = 0; k <= 10; k++) rib(white, S, K0 + 0.006 + ((K1 - K0 - 0.012) * k) / 10, 0.16, [[s0 + 0.01, 20.6], [0.7, 21], [1, 20.6, 0.4]], () => 20.1)
      const endsOf = (s: number, e: number, za: number, zb: number) => { block(white, S, K0 + 0.01, K0 + 0.011, [s], [s, e], za, zb, 'l'); block(white, S, K1 - 0.011, K1 - 0.01, [s], [s, e], za, zb, 'r') }
      for (const s of [0.52, 0.66, 0.8, 0.93]) { loft(white, S, [[s, 20.2], [s, 20.42], [s, 20.42, 0.25], [s, 20.2, 0.25]], 1, K0 + 0.01, K1 - 0.01); endsOf(s, 0.25, 20.2, 20.42) }
      for (let k = 0; k < 9; k++) { const s = s0 + 0.03 + k * 0.024; loft(white, S, [[s, 19.4], [s, 19.12], [s, 19.12, 0.3], [s, 19.4, 0.3]], -1, K0 + 0.01, K1 - 0.01); endsOf(s, 0.3, 19.12, 19.4) }
      // the name over the press block, white on a dark board (v94459)
      const x = -radius(S, s0, Math.PI) + 0.75
      box(glazing, x - 0.9, x, -9.5, 9.5, 19.3, 21)
      write(white, { c: [x, 0, 20.1], r: [0, 1], n: [1, 0] }, 'ESTADIO CENTENARIO - 1930', 0, 0, 0.8, 0.16, 0, 0.1)
    } else { // closed under the roof, on the terrace of the ring
      loft(glazing, S, [[0.64, 12], [0.64, 19.4]], 1, K0, K1); loft(celeste, S, [[1, 17], [1, 19.4]], -1, K0, K1)
      for (const [t, k] of [[K0, -1], [K1, 1]]) rib(celeste, S, t + k * 0.002, 0.3, [[0.6, 19.4], [1, 19.4]], () => 12)
    }
    // the stair block at the entrance (OSM: y 5-15, x to -113), plain blue; its roof slab beside it
    box(celeste, -113, -106, 5, 15, 0, 19, 'ue')
    if (detail) {
      for (const z of [6, 14]) box(glazing, -113.08, -112.9, 7, 13, z, z + 1, 'e')
      box(concrete, -114, -108.4, -5, 4.9, 4.2, 4.7); for (const y of [-4.5, 0, 4.4]) box(concrete, -113.8, -113.4, y - 0.2, y + 0.2, 0, 4.3, 'ut')
    }
  }

  // --- The scoreboard on the Colombes rim (dentro, v52852).
  {
    const c = at(COLOMBES, [0.99, 0], 92.7 * RAD), dz = detail ? 0 : 0
    box(glazing, c[0] - 5.8, c[0] + 5.8, c[1] - 0.6, c[1] + 0.2, 23.4 + dz, 31.4)
    box(concrete, c[0] - 5.8, c[0] + 5.8, c[1] + 0.2, c[1] + 0.8, 23.4, 31.4, 's')
    for (const x of [-4, 4]) box(concrete, c[0] + x - 0.3, c[0] + x + 0.3, c[1] - 0.2, c[1] + 0.4, 20.8, 23.5, 'tu')
    if (detail) for (const x of [-4, 0, 4]) rod(concrete, [c[0] + x, c[1] + 0.7, 28], [c[0] + x, c[1] + 2.3, 20.7], 0.13)
  }

  // --- Floodlight masts, one in each gap (aer, c2021).
  for (const [deg, r] of [[49.4, 127], [130.1, 114], [229.4, 114], [310, 127]]) {
    const t = deg * RAD, c: V3 = [r * Math.cos(t), r * Math.sin(t), 0], n: [number, number] = [-Math.cos(t), -Math.sin(t)], R: [number, number] = [n[1] * -1, n[0]]
    const Q = (u: number, w: number, z: number): V3 => [c[0] + R[0] * u + n[0] * w, c[1] + R[1] * u + n[1] * w, z]
    const slab = (p: Part, u0: number, u1: number, w0: number, w1: number, z0: number, z1: number, back = true) => {
      face(p, [Q(u0, w1, z0), Q(u1, w1, z0), Q(u1, w1, z1), Q(u0, w1, z1)], [n[0], n[1], 0])
      if (back) face(p, [Q(u0, w0, z0), Q(u1, w0, z0), Q(u1, w0, z1), Q(u0, w0, z1)], [-n[0], -n[1], 0])
      face(p, [Q(u0, w0, z1), Q(u1, w0, z1), Q(u1, w1, z1), Q(u0, w1, z1)], [0, 0, 1]); face(p, [Q(u0, w0, z0), Q(u1, w0, z0), Q(u1, w1, z0), Q(u0, w1, z0)], [0, 0, -1])
      for (const [u, k] of [[u0, -1], [u1, 1]]) face(p, [Q(u, w0, z0), Q(u, w1, z0), Q(u, w1, z1), Q(u, w0, z1)], [R[0] * k, R[1] * k, 0])
    }
    if (!detail) { tube(concrete, c, [c[0], c[1], 40], 0.9, 0.6, 5, false, false); slab(concrete, -3.4, 3.4, -0.3, 0.3, 39.4, 47); slab(lamps, -3, 3, 0.3, 0.6, 39.9, 46.5, false); continue }
    tube(concrete, c, [c[0], c[1], 46.6], 0.8, 0.45, 8, true, false, 0, true)
    for (const u of [-3.4, 3.4]) { slab(concrete, u - 0.12, u + 0.12, 0.35, 0.6, 39.6, 47); rod(concrete, Q(u, 0.45, 39.7), Q(0, 0, 36), 0.12) }
    for (let k = 0; k < 6; k++) {
      const z = 39.6 + k * 1.45
      slab(concrete, -3.5, 3.5, 0.3, 0.65, z - 0.1, z + 0.12)
      if (k < 5) for (let j = 0; j < 5; j++) slab(lamps, -3.1 + j * 1.3, -2.1 + j * 1.3, 0.6, 1, z + 0.3, z + 1.1)
    }
    rod(concrete, [c[0], c[1], 46.5], [c[0], c[1], 51], 0.1, true)
  }

  // --- The Torre de los Homenajes: a slim blade on the pitch side to 89 m, a lower body behind it to 75 m
  // with ribs down its two sides and nine balconies up each, the winged base, the pole to 100 m.
  {
    const X = 128.4, Y = -0.7, W = 2.9
    for (const s of [1, -1]) { // the two wings of the base
      const y0 = Y + s * 2.5, y1 = Y + s * 10.5, top = (y: number) => 15 - (13 * Math.abs(y - y0)) / 8, xa = X - 2.2, xb = X + 2.2
      face(concrete, [[xa, y0, top(y0)], [xb, y0, top(y0)], [xb, y1, top(y1)], [xa, y1, top(y1)]], [0, s * 13, 8])
      face(concrete, [[xa, y0, 0], [xa, y1, 0], [xa, y1, top(y1)], [xa, y0, top(y0)]], [-1, 0, 0]); face(concrete, [[xb, y0, 0], [xb, y1, 0], [xb, y1, top(y1)], [xb, y0, top(y0)]], [1, 0, 0])
      face(concrete, [[xa, y1, 0], [xb, y1, 0], [xb, y1, top(y1)], [xa, y1, top(y1)]], [0, s, 0])
    }
    box(concrete, X - 3.1, X - 0.7, Y - 1.5, Y + 1.5, 0, 89, 'u') // the blade
    box(concrete, X + 0.95, X + 3, Y - W, Y + W, 0, 75, 'u') // the body
    box(glazing, X - 0.8, X + 1.05, Y - 2, Y + 2, 15, 74.7, 'u') // the shaded slot of the balconies
    box(concrete, X - 0.8, X + 1.05, Y - 2.6, Y + 2.6, 74.6, 75.4)
    for (const s of [-1, 1]) {
      const yy = (a: number, b: number): [number, number] => (s > 0 ? [Y + a, Y + b] : [Y - b, Y - a])
      for (let k = 0; k < 9; k++) { const z = 19.5 + k * 6; box(concrete, X - 0.75, X + 1, ...yy(1.9, 3.2), z, z + 2.2, s > 0 ? 's' : 'n') }
      for (let k = 0; k < (detail ? 5 : 3); k++) { const w = detail ? 0.2 : 0.35, x = X + 1.15 + k * (detail ? 0.4 : 0.68); box(white, x, x + w, ...yy(W - 0.05, W + 0.3), 17, 71.2, s > 0 ? 'su' : 'nu') }
      if (!detail) { box(concrete, X - 0.7, X + 3.2, ...yy(1.9, 3.45), 71.5, 74.6, s > 0 ? 's' : 'n'); continue }
      for (let k = 0; k < 4; k++) box(concrete, X - 0.7, X + 3.3, ...yy(1.9, 3.5), 71.4 + k * 0.95, 71.95 + k * 0.95, s > 0 ? 's' : 'n') // the louvres at the top
      for (let k = 0; k < 14; k++) box(glazing, X - 2.2, X - 1.6, ...yy(1.45, 1.58), 18 + k * 4, 21 + k * 4, s > 0 ? 's' : 'n') // the stair windows in the blade
      for (let k = 0; k < 4; k++) box(concrete, X - 2.4, X - 0.6, ...yy(1.45, 1.75), 83.2 + k * 0.8, 83.65 + k * 0.8, s > 0 ? 's' : 'n')
      for (let k = 0; k < 3; k++) box(concrete, X - 2.6 + k * 0.3, X + 3.6 - k * 0.2, ...yy(1.4, 4.9 - k * 0.6), 22.4 - k * 0.5, 22.9 - k * 0.5, '')
    }
    if (detail) { box(glazing, X - 3.18, X - 3, Y - 0.3, Y + 0.3, 60, 81, 'e'); box(concrete, X - 0.7, X + 3.2, Y - 1.2, Y + 1.2, 76.6, 76.95); for (const y of [-1, 1]) for (const x of [0.4, 2.4]) box(concrete, X + x - 0.12, X + x + 0.12, Y + y - 0.12, Y + y + 0.12, 74.9, 76.7, 'ut') }
    tube(concrete, [X - 1.9, Y, 88.8], [X - 1.9, Y, 100], detail ? 0.18 : 0.35, detail ? 0.1 : 0.15, 4, true, false)
  }

  const lit = (_p: V3, n: V3) => (n[2] > 0.6 ? 0.1 : 0.7)
  const parts: Array<{ part: Part; material: MaterialSpec }> = [
    { part: concrete, material: { ...finish('centenario-concrete', 0xd6d3cc), floodlight: lit } },
    { part: white, material: { ...finish('centenario-white', 0xf3f1eb), floodlight: (_p: V3, n: V3) => (n[2] < 0.6 ? 0.6 : 0.3) } },
    { part: celeste, material: { ...finish('centenario-celeste', 0x84b4da), floodlight: () => (detail ? 0.45 : 0.35) } },
    { part: blue, material: { ...finish('centenario-blue', 0x5b8cca), floodlight: () => 0.45 } },
    { part: glazing, material: { name: 'window', color: detail ? 0x56687a : 0x64798a, roughness: 0.35 } },
    { part: lamps, material: { name: 'lamp', color: 0xe8e6e0, roughness: 0.5 } },
  ]
  return parts.filter((p) => p.part.triangles)
}

if (import.meta.main) {
  for (const detail of [false, true]) {
    const parts = build(detail), triangles = parts.reduce((t, { part }) => t + part.triangles, 0)
    console.log(parts.map((p) => `${p.material.name}:${p.part.triangles}`).join(' '), triangles)
    if (triangles > (detail ? 40_000 : 6500)) throw new Error(`triangle budget exceeded: ${triangles}`)
    const glb = writeGlb('Estadio Centenario', parts, {
      license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor',
      bearing: 329, elevation: 0, height: 100,
    })
    const file = new URL(`../models/montevideo-estadio-centenario${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
    console.log(`${file}: ${triangles} triangles, ${glb.length} bytes`)
    if (glb.length > (detail ? 1_500_000 : 250_000)) throw new Error(`size budget exceeded: ${glb.length}`)
    await Bun.write(file, glb)
  }
}
