/**
 * Fernmeldeturm Kiel, telecommunications tower in Vieburg wood (Kreisel and Mueller for the Deutsche Bundespost, 1973-75), procedural
 * geometry, CC0-1.0.
 *
 * Frame: x east, y north, z up, metres; origin on the tower's axis. The axis is from the state's LoD2 and orthophoto, which agree; OSM's
 *   outlines were traced from a leaning picture and lie 12 m to the west-south-west. z = 0 is 33.6 m NHN, where the map puts
 *   it: 0.3 m under the lowest ground below the platform. The hill rises about 7 m to the west across the foot; the shaft just runs down into it.
 *
 * Published: 226.9 m high (Structurae, de.wikipedia; 230 m is the height before the antenna was changed in 2004), antenna 19.4 m,
 *   platform 40 m across, its roof at 113 m; shaft 13.5 m thick at the foot, 7.04 m under the platform, 3.2 m at the top (de.wikipedia).
 * Measured: top at 268.0 m NHN, foot 12.9 m across, top disc at 175.4 m NHN (LoD2, 2024). So the published heights count from about
 *   41 m NHN, the yard beside the tower, and the top stands 234.4 m over this model's z = 0.
 *   All other heights and widths are read from Fabian Horst's drone photo of 8 June 2018, taken level with the platform: widths with the
 *   40 m platform as the scale (0.1384 m a pixel), heights with 0.1417 m a pixel, which joins the LoD2's top, its top disc and the platform.
 *   With the widths' scale the photo gives 113.8 m from the platform's roof to the top (published 113.9) and 19.3 m of antenna.
 *   The two scales differ by 2.4 %: heights in the middle of the tower are good to about 3 m, widths to 0.3 m.
 * Present state, from DYVER's photos of July and August 2026: the platform's two rims have been painted white, the two large dishes of 2018 are
 *   gone, the discs above are still bare concrete. The top disc was wrapped in scaffolding and sheets for its repair then; that
 *   is temporary and not modelled, the disc is drawn as in 2018.
 * Estimated: directions of dishes, masts and mobile-phone antennas (placed as the photos show them, not surveyed), the roofs' edges, the core
 *   behind the platform's open strip, the crown's bars.
 * Left out: the low buildings and the passage at the foot (under trees, no photo), ladders' cages, cables, the many small antennas.
 *
 * Night: nothing is lit. The platform is floodlit on New Year's Eve and rare occasions only (de.wikipedia).
 *
 * Photos (Wikimedia Commons), for proportions and colours only; the list is in the placement's references.
 * State data: GeoBasis-DE/LVermGeo SH, CC BY 4.0 (LoD2, DOP20).
 */
import { writeFileSync } from 'node:fs'
import { closeUp, roomFor } from './close-backs'
import { cross, len, Part, sub, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'

const ID = 'kiel-fernmeldeturm'
type P2 = [number, number]
const plus = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]
const mid = (q: V3[]): V3 => q.reduce((s, e) => plus(s, e, 1 / q.length), [0, 0, 0] as V3)
function poly(p: Part, q: V3[], out: V3) {
  let c: V3 = [0, 0, 0]
  for (let i = 1; i + 1 < q.length; i++) c = plus(c, cross(sub(q[i], q[0]), sub(q[i + 1], q[0])))
  const w = c[0] * out[0] + c[1] * out[1] + c[2] * out[2] < 0 ? [...q].reverse() : q
  for (let i = 1; i + 1 < w.length; i++) if (len(cross(sub(w[i], w[0]), sub(w[i + 1], w[0]))) > 1e-6) p.tri(w[0], w[i], w[i + 1])
}
/** Rings of the same size joined to a closed, faceted body. */
function body(p: Part, rings: V3[][], caps: [boolean, boolean] = [true, true]) {
  const n = rings[0].length
  for (let k = 0; k + 1 < rings.length; k++) for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, q = [rings[k][i], rings[k][j], rings[k + 1][j], rings[k + 1][i]]
    poly(p, q, sub(mid(q), mid([...rings[k], ...rings[k + 1]])))
  }
  const a = rings[0], b = rings[rings.length - 1]
  if (caps[0]) poly(p, a, sub(mid(a), mid(rings[1]))); if (caps[1]) poly(p, b, sub(mid(b), mid(rings[rings.length - 2])))
}
const T2 = 2 * Math.PI
const ring = (r: number, z: number, n: number): V3[] => Array.from({ length: n }, (_, i) => [r * Math.cos((T2 * i) / n), r * Math.sin((T2 * i) / n), z])
/** A round body, shaded smooth around. The profile [radius, height] runs so that its left side is inside: up along a wall, outwards under a soffit. */
function lathe(p: Part, prof: P2[], n: number) {
  for (let k = 0; k + 1 < prof.length; k++) {
    const [r, z] = prof[k], [s, y] = prof[k + 1], a = ring(r, z, n), b = ring(s, y, n), l = Math.hypot(y - z, r - s) || 1
    const nm = (i: number): V3 => { const t = (T2 * i) / n; return [(Math.cos(t) * (y - z)) / l, (Math.sin(t) * (y - z)) / l, (r - s) / l] }
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; if (r > 1e-6) p.tri(a[i], a[j], b[j], undefined, undefined, undefined, [nm(i), nm(i + 1), nm(i + 1)]); if (s > 1e-6) p.tri(a[i], b[j], b[i], undefined, undefined, undefined, [nm(i), nm(i + 1), nm(i)]) }
  }
}
/** The outline of a ring of `m` flat precast slabs with an open joint between each two. */
const slabs = (r: number, z: number, m: number, joint = 0.07, deep = 0.09): V3[] => Array.from({ length: m }, (_, i) => {
  const a = (T2 * i) / m, b = (T2 * (i + 1)) / m, g = joint / 2 / r, at = (t: number, q: number): V3 => [q * Math.cos(t), q * Math.sin(t), z]
  return [at(a + g, r), at(b - g, r), at(b - g, r - deep), at(b + g, r - deep)]
}).flat()
/** Slabs from one height to another; `up` tells which way the strip looks: 0 out, -1 down (a soffit). */
function slabbed(p: Part, a: V3[], b: V3[], look: V3) {
  for (let i = 0; i < a.length; i++) {
    const j = (i + 1) % a.length, q = [a[i], a[j], b[j], b[i]], c = mid(q), h = Math.hypot(c[0], c[1]) || 1
    const joint = i % 4 === 1 || i % 4 === 3 // the sides of a joint
    if (joint) { const s = i % 4 === 1 ? 1 : -1; poly(p, q, [(-c[1] / h) * s, (c[0] / h) * s, 0]) } else poly(p, q, [(c[0] / h) * look[0], (c[1] / h) * look[0], look[2]])
  }
}
const polar = (r: number, deg: number, z: number): V3 => [r * Math.cos((deg * T2) / 360), r * Math.sin((deg * T2) / 360), z]
/** A straight round bar between two points. */
function bar(p: Part, a: V3, b: V3, r: number, n = 5, caps: [boolean, boolean] = [false, true]) {
  const d = sub(b, a), l = len(d), u = [d[0] / l, d[1] / l, d[2] / l] as V3, h: V3 = Math.abs(u[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1]
  const e = cross(u, h), el = len(e), s = [e[0] / el, e[1] / el, e[2] / el] as V3, t = cross(u, s)
  const at = (c: V3) => Array.from({ length: n }, (_, i) => plus(plus(c, s, r * Math.cos((T2 * i) / n)), t, r * Math.sin((T2 * i) / n)))
  body(p, [at(a), at(b)], caps)
}
/** A box standing at a radius and direction: half width along the ring, thickness outwards. */
const crate = (p: Part, deg: number, r0: number, r1: number, half: number, z0: number, z1: number) => {
  const o = polar(1, deg, 0), s: V3 = [-o[1], o[0], 0], at = (z: number): V3[] => [[r0, -half], [r1, -half], [r1, half], [r0, half]].map(([r, u]) => plus([o[0] * r, o[1] * r, z], s, u))
  body(p, [at(z0), at(z1)])
}

// ---- heights from rows of the 2018 drone photo, widths in its pixels
const TOP = 234.4
const Z = (row: number) => TOP - (row - 228) * 0.1417
const PX = 0.1384 / 2
/** The shaft's radius under the platform. */
const FOOT: P2[] = [[6.75, 0], [6.45, 3.5], [6.0, 9.5], [80 * PX, Z(1760)], [78 * PX, Z(1700)], [69 * PX, Z(1550)], [64 * PX, Z(1480)], [57 * PX, Z(1330)], [52.5 * PX, Z(1200)], [51 * PX, Z(1125)]]

function tower(fine: boolean) {
  const conc = new Part(), under = new Part(), white = new Part(), red = new Part(), steel = new Part(), dark = new Part()
  const n = fine ? 48 : 24, m = 46

  // ---- the shaft up to the platform, a pale collar right under it
  const cone0 = Z(1125), collar = cone0 - 0.9
  lathe(conc, [...FOOT.slice(0, -1), [51.2 * PX, collar]], n)
  lathe(white, [[51.2 * PX, collar], [51 * PX, cone0 + 0.05]], n)

  // ---- the platform: a cone of slabs, two rims with an open strip between them, a roof behind an edge
  const c0 = 51 * PX, B: P2[] = [[269 * PX, Z(1092)], [278 * PX, Z(1076)], [283 * PX, Z(1066)], [20, Z(1050)]], core = 17.2
  if (fine) {
    const flat = (r: number, z: number) => slabs(r, z, m), low = flat(...B[0]), l1 = flat(...B[1]), u0 = flat(...B[2]), u1 = flat(...B[3])
    slabbed(under, slabs(c0 - 0.05, cone0, m, 0.03, 0.03), low, [0.3, 0, -1])
    slabbed(white, low, l1, [1, 0, 0]); slabbed(white, l1, slabs(core - 0.1, B[1][1], m), [0, 0, 1])
    slabbed(under, slabs(core - 0.1, B[2][1], m), u0, [0, 0, -1]); slabbed(white, u0, u1, [1, 0, 0]); slabbed(white, u1, slabs(19.55, B[3][1], m), [0, 0, 1])
  } else {
    lathe(under, [[c0 - 0.05, cone0], B[0]], 46); lathe(white, [B[0], B[1], [core - 0.1, B[1][1]]], 46)
    lathe(under, [[core - 0.1, B[2][1]], B[2]], 46); lathe(white, [B[2], B[3], [19.55, B[3][1]]], 46)
  }
  const roof = B[3][1] - 0.45
  lathe(dark, [[core, B[1][1] - 0.02], [core, B[2][1] + 0.02]], 46)
  if (fine) lathe(white, [[19.55, B[3][1]], [19.55, roof]], 184)
  else lathe(white, [[19.55, B[3][1]], [19.55, roof]], 46)
  // the roof steps up in a broad ring around the shaft, as on the orthophoto
  lathe(conc, [[19.6, roof], [12.6, roof], [12.6, roof + 0.4], [3, roof + 0.4]].map(([r, z]) => [r, z] as P2), 46)
  // piers in the open strip
  if (fine) for (let i = 0; i < 23; i++) crate(conc, (360 * (i * 2 + 0.5)) / m, core - 0.1, core + 0.5, 0.55, B[1][1] - 0.05, B[2][1] + 0.05)
  if (fine) {
    for (let i = 0; i < m; i++) bar(steel, polar(18.7, (360 * (i + 0.5)) / m, B[1][1] - 0.1), polar(18.7, (360 * (i + 0.5)) / m, B[2][1] + 0.1), 0.07, 4, [false, false])
    // hatches in the cone
    const f = 0.55, r = c0 + (B[0][0] - c0) * f, z = cone0 + (B[0][1] - cone0) * f
    for (let i = 0; i < m; i += 2) crate(dark, (360 * (i + 0.5)) / m, r - 0.17, r + 0.17, 0.17, z - 0.1, z + 0.1)
  }

  // ---- three discs above: [half width, top, bottom]
  const D: [number, number, number][] = [[12.7, Z(987), Z(995.5)], [11.15, Z(928), Z(936.5)], [9.6, Z(870), Z(878.5)]]
  const neck: P2[][] = [
    [[45 * PX, roof + 0.3], [43 * PX, D[0][2] + 0.05]],
    [[40 * PX, D[0][1] - 0.4], [38 * PX, D[1][2] + 0.05]],
    [[37 * PX, D[1][1] - 0.4], [36 * PX, D[2][2] + 0.05]],
  ]
  for (const q of neck) lathe(conc, q, fine ? 36 : 16)
  D.forEach(([r, top, bot], i) => {
    const k = [36, 32, 28][i], inner = neck[i][1][0] - 0.05, deck = top - 0.3
    if (fine) {
      const a = slabs(r, bot, k), b = slabs(r - 0.2, top, k)
      slabbed(under, slabs(inner, bot, k, 0.03, 0.03), a, [0, 0, -1]); slabbed(conc, a, b, [1, 0, 0]); slabbed(conc, b, slabs(r - 0.6, top, k), [0, 0, 1])
      lathe(conc, [[r - 0.6, top], [r - 0.6, deck]], k * 4)
    } else { lathe(under, [[inner, bot], [r, bot]], 32); lathe(conc, [[r, bot], [r - 0.2, top], [r - 0.6, top], [r - 0.6, deck]], 32) }
    lathe(conc, [[r - 0.55, deck], [1.8, deck]], fine ? k : 32)
  })

  // ---- the white shaft over them, its steps and clamps
  const w0 = D[2][1] - 0.4, up: P2[] = [[35 * PX, w0], [34 * PX, Z(815)], [28.5 * PX, Z(740)], [27.5 * PX, Z(732)], [25 * PX, Z(688)], [24 * PX, Z(640)], [23.5 * PX, Z(540)], [23.5 * PX, Z(366)]]
  lathe(white, up, fine ? 36 : 18)
  const rad = (z: number) => { let k = 0; while (k + 2 < up.length && up[k + 1][1] < z) k++; const [[r, a], [s, b]] = [up[k], up[k + 1]]; return r + ((s - r) * (z - a)) / (b - a) }
  const hoop = (z: number, w = 0.12, h = 0.24) => { const r = rad(z); lathe(steel, [[r - 0.06, z], [r + w, z], [r + w, z + h], [r - 0.06, z + h]], fine ? 36 : 14) }
  for (const row of fine ? [547, 563, 570, 577, 592, 607, 680, 688, 732] : [547, 577, 607, 684, 732]) hoop(Z(row), fine ? 0.09 : 0.12, fine ? 0.14 : 0.3)

  /** A gallery: a thin deck on a sloping soffit, with a railing in the detail model. */
  const gallery = (row: number, R: number, r: number, h: number, inner: number) => {
    const z = Z(row), g = fine ? 32 : 18
    lathe(under, [[r - 0.05, z - h - 0.35], [R - 0.12, z - h]], g); lathe(conc, [[R - 0.12, z - h], [R, z - h + 0.05], [R, z], [inner, z]], g)
    if (!fine) return
    for (const dz of [0.55, 1.1]) lathe(steel, [[R - 0.14, z + dz - 0.03], [R - 0.07, z + dz - 0.03], [R - 0.07, z + dz + 0.04], [R - 0.14, z + dz + 0.04], [R - 0.14, z + dz - 0.03]], 24)
    for (let i = 0; i < 12; i++) { const a = polar(R - 0.105, i * 30, z - 0.05); bar(steel, a, [a[0], a[1], z + 1.08], 0.04, 4, [false, false]) }
  }
  gallery(363, 2.45, 1.62, 0.3, 0.8); gallery(630, 2.62, 1.66, 0.3, 1.5)
  { const z = Z(826), r = rad(z); lathe(steel, [[r - 0.05, z - 0.45], [2.95, z - 0.12], [2.95, z + 0.05], [r - 0.05, z + 0.05]], fine ? 24 : 14) }

  // ---- the antenna: a white foot, a red, white and red tube, a crown of bars
  const tube = fine ? 24 : 12
  lathe(white, [[14 * PX, Z(363) - 0.1], [12.5 * PX, Z(333)]], tube)
  lathe(red, [[0.8, Z(333) - 0.05], [0.96, Z(333) - 0.05], [0.96, Z(329)], [0.89, Z(329)], [0.89, Z(301)]], tube)
  lathe(white, [[0.89, Z(301)], [0.89, Z(268)]], tube)
  lathe(red, [[0.89, Z(268)], [0.89, Z(237)], [0, Z(237)]], tube)
  { const z0 = Z(237), z1 = TOP - 0.1, k = fine ? 10 : 6, t = fine ? 0.045 : 0.09, g = fine ? 20 : 12
    const hoopAt = (r: number, z: number) => lathe(red, [[r - t, z - t], [r + t, z - t], [r + t, z + t], [r - t, z + t], [r - t, z - t]], g)
    hoopAt(1.55, z1 - t); hoopAt(fine ? 1.28 : 1.22, (z0 + z1) / 2)
    for (let i = 0; i < k; i++) { bar(red, polar(0.8, (360 * i) / k, z0 - 0.1), polar(1.22, (360 * i) / k, (z0 + z1) / 2), t * 0.8, 4, [false, false]); bar(red, polar(1.22, (360 * i) / k, (z0 + z1) / 2), polar(1.55, (360 * i) / k, z1 - t), t * 0.8, 4, [false, false]) } }

  // ---- mobile-phone antennas: on the ring low on the shaft, and four boxes on the white shaft
  { const z = Z(1550), r = 69 * PX, R = 5.6, g = fine ? 40 : 28
    lathe(under, [[r - 0.05, z - 0.5], [R, z - 0.15]], g); lathe(steel, [[R, z - 0.15], [R, z + 0.1], [r - 0.05, z + 0.1]], g)
    const k = fine ? 14 : 9
    for (let i = 0; i < k; i++) { crate(white, (360 * i) / k + 8, R - 0.18, R + 0.06, 0.16, z + (fine ? 0.35 : 0.05), z + 2.5); if (fine) { const a = polar(R - 0.26, (360 * i) / k + 8, z + 0.05); bar(steel, a, [a[0], a[1], z + 2.6], 0.06, 5) ; crate(steel, (360 * i) / k + 8, R - 0.24, R - 0.15, 0.06, z + 1.9, z + 2.05) } }
    if (fine) for (const dz of [0.6, 1.15]) lathe(steel, [[R - 0.34, z + dz - 0.03], [R - 0.24, z + dz - 0.03], [R - 0.24, z + dz + 0.04], [R - 0.34, z + dz + 0.04], [R - 0.34, z + dz - 0.03]], 40)
  }
  for (const deg of [20, 110, 200, 290]) {
    const z = Z(710), r = rad(z), R = r + 0.55, a = polar(R - 0.14, deg, z - 1.8)
    bar(steel, a, [a[0], a[1], z + 2.6], fine ? 0.05 : 0.08, fine ? 6 : 4, [true, true]); for (const dz of [-1.3, 2.1]) crate(steel, deg, r - 0.05, R - 0.12, 0.05, z + dz, z + dz + 0.12)
    crate(white, deg, R - 0.12, R + 0.14, 0.17, z - 0.1, z + 1.6)
  }
  if (fine) {
    // ladder-like FM and DAB antennas in the zone of hoops, and the climbing ladder
    for (const deg of [55, 145, 235, 325]) {
      const z0 = Z(612), z1 = Z(548), r = rad(z0)
      const p0 = polar(r + 0.5, deg, z0); bar(steel, p0, [p0[0], p0[1], z1], 0.05, 5, [true, true])
      for (const row of [607, 577, 563]) crate(steel, deg, r - 0.05, r + 0.48, 0.05, Z(row) + 0.02, Z(row) + 0.12)
      for (let i = 0; i < 9; i++) crate(steel, deg, r + 0.46, r + 0.54, 0.5, z0 + 0.7 + i * 0.95, z0 + 0.77 + i * 0.95)
    }
    { const a = Z(822), b = Z(733); for (const s of [-1, 1]) { const o = (z: number) => { const e = polar(1, 80, 0), r = rad(z) + 0.16; return [e[0] * r - e[1] * 0.22 * s, e[1] * r + e[0] * 0.22 * s, z] as V3 }; bar(steel, o(a), o(b), 0.035, 4, [true, true]) }
      for (let i = 1; i < 40; i++) { const z = a + ((b - a) * i) / 40, r = rad(z); crate(steel, 80, r + 0.14, r + 0.18, 0.22, z - 0.02, z + 0.02); if (i % 8 === 4) for (const s of [-1, 1]) { const w = s * 6.5; crate(steel, 80 + w * (2.1 / r) * 0.85, r - 0.05, r + 0.18, 0.03, z - 0.03, z + 0.03) } } }
  }

  // ---- on the roofs: poles from the platform to the lowest disc, masts, dishes
  const step = roof + 0.4
  for (const deg of [10, 38, 84, 122, 171, 204, 262, 318]) { const a = polar(11, deg, step - 0.05); bar(steel, a, [a[0], a[1], D[0][2] + 0.05], fine ? 0.09 : 0.12, fine ? 6 : 4, [false, false]) }
  const mast = (R: number, deg: number, z: number, h: number, r = 0.1) => { const a = polar(R, deg, z - 0.05); bar(steel, a, [a[0], a[1], z + h], fine ? r : r * 1.3, fine ? 6 : 4) }
  for (const [deg, h] of [[118, 5], [123, 5], [301, 4.2], [215, 4.6]]) mast(18.6, deg, roof, h, 0.13)
  for (const [deg, h] of [[140, 4.4], [318, 5], [30, 3.4]]) mast(11.6, deg, D[0][1] - 0.3, h)
  for (const [deg, h] of [[150, 3], [325, 4], [60, 3]]) mast(10.1, deg, D[1][1] - 0.3, h)
  for (const [deg, h] of [[130, 3.6], [300, 2.6]]) mast(8.6, deg, D[2][1] - 0.3, h)
  /** A drum dish on a post, looking outwards. */
  const dish = (R: number, deg: number, z: number, h: number, r: number) => {
    const a = polar(R, deg, z - 0.05), o = polar(1, deg, 0), s: V3 = [-o[1], o[0], 0], k = fine ? 18 : 8, at = (d: number, q: number): V3[] => Array.from({ length: k }, (_, i) => plus(plus([a[0] + o[0] * d, a[1] + o[1] * d, z + h], s, q * Math.cos((T2 * i) / k)), [0, 0, 1], q * Math.sin((T2 * i) / k)))
    bar(steel, a, [a[0], a[1], z + h + r * 0.4], 0.08, fine ? 6 : 4); body(white, fine ? [at(0.06, r * 0.45), at(0.25, r), at(0.55, r), at(0.63, r * 0.6)] : [at(0.06, r * 0.7), at(0.55, r)])
  }
  for (const [deg, r, h] of [[62, 0.75, 1.9], [70, 0.6, 1.3], [4, 0.7, 1.7], [95, 0.55, 1.5], [255, 0.7, 1.8]]) dish(16.2, deg, roof, h, r)
  dish(4.4, 36, D[0][1] - 0.3, 2.6, 0.8)

  return [
    { part: conc, material: finish('funkturm-concrete', 0xaea492) as MaterialSpec },
    { part: under, material: finish('funkturm-soffit', 0x747167) as MaterialSpec },
    { part: white, material: finish('funkturm-white', 0xdcdedd) as MaterialSpec },
    { part: red, material: finish('funkturm-red', 0xc4432f) as MaterialSpec },
    { part: steel, material: finish('funkturm-steel', 0x6f757a, 0.6) as MaterialSpec },
    { part: dark, material: finish('funkturm-dark', 0x34383a, 0.6) as MaterialSpec },
  ].filter((e) => e.part.triangles)
}

for (const fine of [false, true]) {
  const parts = tower(fine), cap = fine ? [40000, 1.5e6] : [5000, 245000]
  const tris = parts.reduce((t, p) => t + p.part.triangles, 0), bytes = writeGlb(ID, parts).length, add = closeUp(parts, roomFor(tris, cap[0], bytes, cap[1]))
  const o = writeGlb(ID, parts); writeFileSync(`models/${ID}${fine ? '.detail' : ''}.glb`, o)
  console.log(fine ? 'detail' : 'low', tris, '+', add, 'triangles', o.length, 'bytes', parts.map((p) => p.material.name + ' ' + p.part.triangles).join(', '))
}
