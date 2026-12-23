/**
 * Belvedere, Neubrandenburg, Germany: the open Greek-temple pavilion above the
 * Tollensesee at Broda, by Friedrich Wilhelm Buttel, 1823, rebuilt as a war
 * memorial by Heinrich Tessenow in 1934/35, restored 1995 and 2023-2025.
 *
 *   bun generators/neubrandenburg-belvedere.ts
 *
 * Frame: metres, z up, +y along the bearing (125.5 degrees): the lake front with
 * its four fluted Doric columns is at +y, the land front with four square
 * pillars at -y. Anchor: centroid of OSM way/263943782. The terrace is
 * level under the whole building in the map's terrain and in the state DGM1
 * (47.2 m). The map sets a model 0.3 m under the lowest ground it finds around
 * the footprint, so z = 0 is the feet of the steps and plinth, 0.44 m under the
 * terrace; heights in this file are over the terrace, all lifted at the end.
 *
 * Sources
 * - OpenStreetMap (ODbL), way/263943782: position. Its outline is 23.6 m x
 *   10.1 m at 122.4 degrees and drawn too long: the orthophoto and the surface
 *   model both give a 20.7 m x 9.45 m roof at 125.5 degrees, used here. The
 *   survey's roof centre lies 2.4 m west-north-west of the OSM centroid; the
 *   mapped stairs in front are off by the same amount, so the OSM centre stays.
 * - (c) GeoBasis-DE/M-V, DOM1/DGM1 (1 m) and orthophoto DOP, geodaten-mv.de:
 *   roof length and width, bearing, ridge 8.5-8.6 m over the terrace, roof
 *   pitch 0.31, the step blocks along the south-west side.
 * - Wikimedia Commons photos:
 *   https://commons.wikimedia.org/wiki/File:NB-Belvedere-15-09-2008-098.jpg
 *     Botaurus stellaris, public domain, 2008 (land front, square on)
 *   https://commons.wikimedia.org/wiki/File:NB-Belvedere-15-09-2008-100.jpg
 *     Botaurus, public domain, 2008 (land front and north-east side)
 *   https://commons.wikimedia.org/wiki/File:Broda%27s_Belvedere.jpg
 *     Accessfalk, CC BY-SA 3.0, 2009 (lake front from the terrace stairs)
 *   https://commons.wikimedia.org/wiki/File:NB-Belvedere-15-09-2008-104.jpg
 *     Botaurus stellaris, public domain, 2008 (inside the hall, towards the land front)
 *   https://commons.wikimedia.org/wiki/File:NB-Belvedere-15-09-2008-111.jpg
 *     Botaurus-stellaris, public domain, 2008 (lake front from the stairs)
 * - https://de.wikipedia.org/wiki/Belvedere_(Neubrandenburg): dates, architects.
 * - Nordkurier, 2024-11-19, "Beliebter Aussichtspunkt Belvedere wechselt nach
 *   Sanierung die Farbe" (text only): since 2024 the building is "eher in
 *   erdbraun", no longer white.
 *
 * Measured: roof size, bearing, ridge. Measured in the photos, whose cameras
 * were solved against those (within 2 px): 7 bays of 2.75 m by 3 of 2.68 m,
 * pillars 0.66 m square, column and entablature heights, 1.4 m wide openings to
 * z 4.1, 10 x 22 triglyphs (the 22 from three to a bay, as the front has), the
 * raking cornices, five step blocks on the north-east side.
 * The hall's inner pilasters, its high ceiling and the coffers with lozenges are
 * from photo 104 (heights scaled from it; the number of coffers along the hall
 * is estimated). The set-back walls are really a shade darker than the pilasters.
 * Estimated: floor 0.6 m above the terrace (three risers), wall thickness, the
 * porch ceilings' height.
 * Assumed: the south-west side equals the north-east one (its step blocks show
 * in the orthophoto). The lake front has the land front's three risers; the
 * orthophoto shows them running along the sides to its corners.
 *
 * Look-only, nothing measured from it: Neubrandenburg-belvedere03.jpg, Ruchhoeft-
 * Plau, 2007, "copyrighted free use" (lake front, near). It agrees with the
 * steps; it also shows a low grey foot under each column, left out here.
 * Not used: NB-Belvedere-1976.jpg (roof off, under repair).
 *
 * Doubts
 * - Colour. Every open photo shows the cream coat of 2008/09, used here. The
 *   coat of 2024 is only known from the newspaper's words. PLASTER below is the
 *   one value to change once an open photo shows it.
 * - The yellower lower half of the 2008 walls is wear or a protective coat and
 *   is left out. The terrace, its walls and its stairs are ground, not drawn.
 */
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { closeBacks } from './close-backs'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'

const ID = 'neubrandenburg-belvedere'
const PLASTER = 0xebe3cc, RECESS = 0xdad0b6 // the coat, and the same coat on the set-back walls, tympana and ceilings

const BX = 2.68, BY = 2.75 // bays across and along
const P = 0.33 // half a pillar
const X = 1.5 * BX + P, Y = 3.5 * BY + P // the entablature's faces
const YW = 2.5 * BY // axis of the cross walls
const F = 0.6, CAP = 5.41, CEIL = 5.94, HALL = 6.5, TAEN = 5.955, FRZ = 6.04, SOF = 6.64, COR = 6.93
const K = 0.328, RIDGE = 8.55, OUT = 0.39
const HEAD = 4.1, DW = 1.4 / 2
const REC = 0.12 // how far the walls lie behind the pilasters
const TW = 0.32, TD = 0.09 // a triglyph's width and depth
const G = 0.44 // how far the feet run on below the terrace

function build(D: boolean) {
  const m = { plaster: new Part(), grey: new Part(), red: new Part(), granite: new Part(), field: new Part(), shade: new Part() }

  /** An axis-aligned box; `skip` names faces left out: x X y Y z Z (capital = the high side). */
  const box = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, skip = '') => {
    if (x0 > x1) [x0, x1] = [x1, x0]
    if (y0 > y1) [y0, y1] = [y1, y0]
    const v = (i: number, j: number, k: number): V3 => [i ? x1 : x0, j ? y1 : y0, k ? z1 : z0]
    if (!skip.includes('z')) p.quad(v(0, 1, 0), v(1, 1, 0), v(1, 0, 0), v(0, 0, 0))
    if (!skip.includes('Z')) p.quad(v(0, 0, 1), v(1, 0, 1), v(1, 1, 1), v(0, 1, 1))
    if (!skip.includes('y')) p.quad(v(0, 0, 0), v(1, 0, 0), v(1, 0, 1), v(0, 0, 1))
    if (!skip.includes('Y')) p.quad(v(1, 1, 0), v(0, 1, 0), v(0, 1, 1), v(1, 1, 1))
    if (!skip.includes('X')) p.quad(v(1, 0, 0), v(1, 1, 0), v(1, 1, 1), v(1, 0, 1))
    if (!skip.includes('x')) p.quad(v(0, 1, 0), v(0, 0, 0), v(0, 0, 1), v(0, 1, 1))
  }
  /** A box about the centre, grown by `e` on every side. */
  const about = (p: Part, hx: number, hy: number, z0: number, z1: number, skip = '') => box(p, -hx, hx, -hy, hy, z0, z1, skip)

  // ---- plinth, floor and steps
  about(m.field, X - 0.09, Y - 0.09, -G, 0.5, 'zZ')
  about(m.granite, X - 0.03, Y - 0.03, 0.48, F)
  const steps = (side: 'x' | 'y', s: number, at: number, low: number, mid: number, top: number) => {
    const face = (side === 'x' ? X : Y) - 0.03
    const put = (half: number, reach: number, z: number) => {
      const a = s * (face - 0.12), b = s * (face + reach), k = side === 'x' ? (s > 0 ? 'x' : 'X') : s > 0 ? 'y' : 'Y'
      if (side === 'x') box(m.granite, a, b, at - half, at + half, -G, z, 'z' + k)
      else box(m.granite, at - half, at + half, a, b, -G, z, 'z' + k)
    }
    put(low, 0.54, 0.2); put(mid, 0.27, 0.4)
    put(top, 0, 0.5)
  }
  // land front: a flight across it; lake front: one flight round both corners
  steps('y', -1, 0, 4.3, 4.0, 1.5 * BX - P)
  for (const [out, from, z] of [[0.6, 6.97, 0.2], [0.34, 7.2, 0.4], [0.08, 7.3, F]]) box(m.granite, -X - out, X + out, from, Y + out, -G, z, 'z')
  for (const s of [-1, 1]) {
    steps('x', s, -3 * BY, 1.28, 1.02, BY / 2 - P)
    for (const t of [-1, 0, 1]) steps('x', s, t * BY, 1.02, 0.75, DW)
  }

  // ---- square pillars, and pilasters and antae, all one order: base, shaft, capital
  const order = (x0: number, x1: number, y0: number, y1: number, skip = '') => {
    const g = (e: number, a: number, b: number, part: Part, sk: string) => box(part, x0 - (skip.includes('x') ? 0 : e), x1 + (skip.includes('X') ? 0 : e), y0 - (skip.includes('y') ? 0 : e), y1 + (skip.includes('Y') ? 0 : e), a, b, sk + skip)
    g(0, F, CAP, m.plaster, 'zZ')
    if (D) {
      g(0.09, F - 0.05, 0.77, m.plaster, ''); g(0.045, 0.77, F + 0.26, m.plaster, 'z')
      g(0.035, CAP - 0.21, CAP - 0.1, m.plaster, 'Z'); g(0.08, CAP - 0.1, CAP, m.plaster, '')
    } else { g(0.09, F - 0.05, F + 0.26, m.plaster, ''); g(0.07, CAP - 0.16, CAP, m.plaster, '') }
  }
  for (const i of [-1.5, -0.5, 0.5, 1.5]) {
    const x = i * BX
    order(x - P, x + P, -Y, -Y + 2 * P)
    // the rough stone each stands on, breaking the top step
    box(m.field, x - P - 0.03, x + P + 0.03, -Y - 0.03, -Y + 0.5, -G, F - 0.03, 'zZ')
  }

  // ---- the lake front's fluted Doric columns
  const N = D ? 40 : 16
  const ring = (cx: number, cy: number, r: number, z: number, flute: number): V3[] =>
    Array.from({ length: N }, (_, i) => { const a = (2 * Math.PI * i) / N, q = flute && i % 2 ? r * flute : r; return [cx + q * Math.cos(a), cy + q * Math.sin(a), z] })
  const turned = (cx: number, cy: number, prof: [number, number][], flute = 0) => {
    const rs = prof.map(([r, z]) => ring(cx, cy, r, z, flute))
    if (flute) { m.plaster.loft(rs); return }
    for (let k = 0; k + 1 < rs.length; k++) for (let i = 0; i < N; i++) {
      const j = (i + 1) % N, dr = prof[k][0] - prof[k + 1][0], dz = prof[k + 1][1] - prof[k][1], l = Math.hypot(dr, dz)
      const n = (t: number): V3 => { const a = (2 * Math.PI * t) / N; return [(Math.cos(a) * dz) / l, (Math.sin(a) * dz) / l, dr / l] }
      m.plaster.tri(rs[k][i], rs[k][j], rs[k + 1][j], undefined, undefined, undefined, [n(i), n(j), n(j)])
      m.plaster.tri(rs[k][i], rs[k + 1][j], rs[k + 1][i], undefined, undefined, undefined, [n(i), n(j), n(i)])
    }
  }
  for (const i of [-1.5, -0.5, 0.5, 1.5]) {
    const cx = i * BX, cy = 3.5 * BY
    turned(cx, cy, [[0.39, F - 0.02], [0.375, 2.6], [0.325, 5.05]], D ? 0.91 : 0)
    turned(cx, cy, D ? [[0.32, 5.0], [0.345, 5.05], [0.42, 5.15], [0.455, 5.22], [0.44, 5.28]] : [[0.33, 5.02], [0.45, 5.22], [0.44, 5.28]])
    box(m.plaster, cx - 0.47, cx + 0.47, cy - 0.47, cy + 0.47, 5.26, CAP)
  }

  // ---- the hall: walls with openings between pilasters
  const zc = HALL + 0.02, wo = X - REC, wi = X - 2 * P + 0.08 // outer and inner faces of the long walls
  /** A wall along y (or x) between two faces, with 1.4 m openings centred at `at`. */
  const wall = (along: 'x' | 'y', f0: number, f1: number, a0: number, a1: number, at: number[]) => {
    const put = (a: number, b: number, z0: number, z1: number, ends: boolean) => {
      if (along === 'y') box(m.shade, f0, f1, a, b, z0, z1, ends ? 'zZ' : 'yYZ')
      else box(m.shade, a, b, f0, f1, z0, z1, ends ? 'zZ' : 'xXZ')
    }
    let a = a0
    for (const c of at) { put(a, c - DW, F, zc, true); put(c - DW, c + DW, HEAD, zc, false); a = c + DW }
    put(a, a1, F, zc, true)
  }
  const co = YW + P - REC, ci = YW - P + 0.08
  for (const s of [-1, 1]) {
    wall('y', s * wo, s * wi, -co, co, [-BY, 0, BY])
    wall('x', s * co, s * ci, -wi, wi, [-2.72, 0, 2.72])
    // pilasters outside: the antae at the corners, then one on every axis
    for (const t of [-1, 1]) {
      order(s > 0 ? X - 2 * P : -X, s > 0 ? X : -X + 2 * P, t > 0 ? YW - P : -YW - P, t > 0 ? YW + P : -YW + P)
      order(s * BX / 2 - P, s * BX / 2 + P, t > 0 ? co - 0.05 : -YW - P, t > 0 ? YW + P : -co + 0.05, t > 0 ? 'y' : 'Y')
      if (D) order(s * BX / 2 - P, s * BX / 2 + P, t > 0 ? ci - 0.1 : -ci - 0.05, t > 0 ? ci + 0.05 : -ci + 0.1, t > 0 ? 'Y' : 'y')
    }
    for (const j of [-1.5, -0.5, 0.5, 1.5]) {
      order(s > 0 ? wo - 0.05 : -X, s > 0 ? X : -wo + 0.05, j * BY - P, j * BY + P, s > 0 ? 'x' : 'X')
      // and inside, seen through the openings
      if (D) order(s > 0 ? wi - 0.1 : -wi - 0.05, s > 0 ? wi + 0.05 : -wi + 0.1, j * BY - P, j * BY + P, s > 0 ? 'X' : 'x')
    }
  }

  // ---- architrave, beams over the porches, ceilings
  const bi = X - 2 * P + 0.02, by = Y - 2 * P + 0.02
  for (const s of [-1, 1]) {
    box(m.plaster, s * X, s * bi, -Y, Y, CAP, CEIL, 'yYZ')
    box(m.plaster, -X, X, s * Y, s * by, CAP, CEIL, 'xXZ')
    for (const t of [-1, 1]) box(m.plaster, (s * BX) / 2 - 0.3, (s * BX) / 2 + 0.3, t * (by + 0.05), t * (YW + 0.1), CAP, CEIL, 'yYZ')
  }
  for (const t of [-1, 1]) box(m.plaster, -bi - 0.02, bi + 0.02, t * (co - 0.05), t * (YW + P), CAP, CEIL, t > 0 ? 'xXyZ' : 'xXYZ')
  if (D) {
    // the band over the hall's own pilasters
    for (const s of [-1, 1]) {
      box(m.plaster, s * (wi - 0.1), s * (wi + 0.05), -ci, ci, CAP, CEIL, s > 0 ? 'yYX' : 'yYx')
      box(m.plaster, -wi, wi, s * (ci - 0.1), s * (ci + 0.05), CAP, CEIL, s > 0 ? 'xXY' : 'xXy')
    }
    // the cornice under its ceiling, and the ceiling's 3 x 5 coffers, each with a lozenge
    for (const s of [-1, 1]) {
      box(m.plaster, s * (wi - 0.2), s * (wi + 0.05), -ci, ci, HALL - 0.14, HALL, s > 0 ? 'yYZX' : 'yYZx')
      box(m.plaster, -wi, wi, s * (ci - 0.2), s * (ci + 0.05), HALL - 0.14, HALL, s > 0 ? 'xXZY' : 'xXZy')
      box(m.plaster, (s * wi) / 3 - 0.13, (s * wi) / 3 + 0.13, -ci + 0.1, ci - 0.1, HALL - 0.12, HALL, 'yYZ')
    }
    const cy = (2 * ci) / 5, cx = (2 * wi) / 3
    for (const j of [-1.5, -0.5, 0.5, 1.5]) box(m.plaster, -wi + 0.1, wi - 0.1, j * cy - 0.13, j * cy + 0.13, HALL - 0.12, HALL, 'xXZ')
    for (const i of [-1, 0, 1]) for (const j of [-2, -1, 0, 1, 2]) {
      const loz = (e: number, z: number): V3[] => [[1, 0], [0, 1], [-1, 0], [0, -1]].map(([a, b]) => [i * cx + a * (cx / 2 - 0.13 - e), j * cy + b * (cy / 2 - 0.13 - e), z])
      const o0 = loz(0.02, HALL - 0.08), o1 = loz(0.02, HALL), n0 = loz(0.2, HALL - 0.08), n1 = loz(0.2, HALL)
      m.plaster.loft([o0, o1]); m.plaster.loft([[...n0].reverse(), [...n1].reverse()])
      for (let k = 0; k < 4; k++) { const l = (k + 1) % 4; m.plaster.quad(o0[l], o0[k], n0[k], n0[l]) }
    }
  }
  about(m.plaster, X, Y, CEIL, SOF + 0.02, 'zZ')
  for (const t of [-1, 1]) box(m.shade, -bi - 0.02, bi + 0.02, t * (co - 0.05), t * (by + 0.02), CEIL, CEIL + 0.1, 'xXyYZ')
  box(m.shade, -wi - 0.02, wi + 0.02, -ci - 0.02, ci + 0.02, HALL, HALL + 0.1, 'xXyYZ')

  // ---- red taenia, blue-grey triglyphs, red soffit with its mutules
  for (const s of [-1, 1]) {
    box(m.red, s * (X - 0.1), s * (X + 0.12), -Y - 0.12, Y + 0.12, TAEN, FRZ, s > 0 ? 'x' : 'X')
    box(m.red, -X + 0.1, X - 0.1, s * (Y - 0.1), s * (Y + 0.12), TAEN, FRZ, s > 0 ? 'xXy' : 'xXY')
  }
  about(m.red, X + 0.3, Y + 0.3, SOF, SOF + 0.08, 'Z')
  /** A slab on a face of the frieze: `u` along it, `h` half width, `e` its depth. */
  const onFace = (side: 'x' | 'y', s: number, u: number, h: number, e0: number, e1: number, z0: number, z1: number, skip: string) => {
    if (side === 'y') box(m.grey, u - h, u + h, s * (Y + e0), s * (Y + e1), z0, z1, skip + (s > 0 ? 'y' : 'Y'))
    else box(m.grey, s * (X + e0), s * (X + e1), u - h, u + h, z0, z1, skip + (s > 0 ? 'x' : 'X'))
  }
  for (const side of ['x', 'y'] as const) for (const s of [-1, 1]) {
    const n = side === 'y' ? 9 : 21, end = side === 'y' ? X : Y, step = (2 * end - TW) / n
    for (let i = 0; i <= n; i++) {
      const u = -end + TW / 2 + i * step, corner = i === 0 ? -1 : i === n ? 1 : 0
      const lo = u - TW / 2 - (corner < 0 ? TD : 0), hi = u + TW / 2 + (corner > 0 ? TD : 0)
      onFace(side, s, (lo + hi) / 2, (hi - lo) / 2, -0.02, D ? 0.065 : TD, FRZ, SOF, 'zZ')
      if (!D) continue
      // three upright bars with the two channels between them, a cap across, the regula below
      for (const c of [-1, 0, 1]) {
        const a = c === -1 ? lo : u + c * 0.115 - 0.045, b = c === 1 ? hi : u + c * 0.115 + 0.045
        onFace(side, s, (a + b) / 2, (b - a) / 2, 0.05, TD, FRZ, SOF - 0.08, 'zZ')
      }
      onFace(side, s, (lo + hi) / 2, (hi - lo) / 2, 0.05, TD, SOF - 0.08, SOF, 'Z')
      onFace(side, s, u, TW / 2, -0.02, 0.1, TAEN - 0.06, TAEN, 'Z')
      onFace(side, s, u, TW / 2, 0.11, 0.28, SOF - 0.05, SOF, 'Z')
      if (i < n) onFace(side, s, u + step / 2, TW / 2, 0.11, 0.28, SOF - 0.05, SOF, 'Z')
    }
  }

  // ---- cornice, gables, roof
  if (D) { about(m.plaster, X + 0.33, Y + 0.33, SOF + 0.08, COR - 0.09); about(m.plaster, X + OUT, Y + OUT, COR - 0.09, COR) }
  else about(m.plaster, X + 0.36, Y + 0.36, SOF + 0.08, COR)
  /** Both slopes of a raking band: top and bottom at the ridge, half width, from y0 to y1. Cut off level at `z`. */
  const rake = (p: Part, zt: number, zb: number, wide: number, y0: number, y1: number, z: number) => {
    const half = Math.min(wide, (zt - z) / K)
    for (const s of [-1, 1]) {
      const cut = (zb - z) / K, foot = Math.min(half, cut)
      const pt: [number, number][] = [[0, zb], [foot, Math.max(z, zb - K * half)], [half, Math.max(z, zb - K * half)], [half, zt - K * half], [0, zt]]
      const q = pt.filter((a, i) => i === 0 || Math.hypot(a[0] - pt[i - 1][0], a[1] - pt[i - 1][1]) > 1e-6)
      const A = q.map(([x, h]): V3 => [s * x, y0, h]), B = q.map(([x, h]): V3 => [s * x, y1, h])
      // seen from -y the outline runs counter-clockwise on the +x side
      const flip = s < 0
      for (let i = 1; i + 1 < q.length; i++) {
        if (flip) { p.tri(A[0], A[i + 1], A[i]); p.tri(B[0], B[i], B[i + 1]) } else { p.tri(A[0], A[i], A[i + 1]); p.tri(B[0], B[i + 1], B[i]) }
      }
      for (let i = 0; i + 1 < q.length; i++) flip ? p.quad(A[i], A[i + 1], B[i + 1], B[i]) : p.quad(A[i + 1], A[i], B[i], B[i + 1])
    }
  }
  rake(m.granite, RIDGE, RIDGE - 0.07, X + OUT + 0.05, -(Y + OUT + 0.05), Y + OUT + 0.05, 0)
  // the tympana are the ends of the roof body
  rake(m.shade, RIDGE - 0.05, COR - 0.01, X + 0.3, -Y, Y, COR - 0.02)
  for (const s of [-1, 1]) {
    const band = (zt: number, zb: number, reach: number) => rake(m.plaster, zt, zb, X + OUT - 0.02, Math.min(s * (Y - 0.05), s * (Y + reach)), Math.max(s * (Y - 0.05), s * (Y + reach)), COR - 0.02)
    if (D) { band(RIDGE - 0.05, RIDGE - 0.2, OUT); band(RIDGE - 0.19, RIDGE - 0.42, OUT - 0.08); band(RIDGE - 0.4, RIDGE - 0.54, 0.07) }
    else band(RIDGE - 0.05, RIDGE - 0.42, OUT - 0.03)
  }
  // heights above are over the terrace; the feet are the model's zero
  for (const part of Object.values(m)) for (let i = 1; i < part.pos.length; i += 3) part.pos[i] += G
  return m
}

function save(file: string, D: boolean) {
  const m = build(D)
  const spec: { part: Part; material: MaterialSpec }[] = [
    { part: m.plaster, material: finish('cream-plaster', PLASTER) },
    { part: m.grey, material: finish('triglyph-grey', 0x82939a) },
    { part: m.red, material: finish('taenia-red', 0xa9503f) },
    { part: m.granite, material: finish('granite-zinc', 0xaab0b1) },
    { part: m.field, material: finish('fieldstone-dark', 0x8d8174) },
    { part: m.shade, material: finish('cream-plaster-recess', RECESS) },
  ]
  if (D && !process.env.FAST) closeBacks(spec, 1500)
  const bytes = writeGlb('Belvedere, Neubrandenburg', spec)
  writeFileSync(join(import.meta.dir, '..', 'models', `${file}.glb`), bytes)
  console.log(file, spec.map(({ part, material }) => `${material.name} ${part.triangles}`).join(', '), 'total', spec.reduce((a, { part }) => a + part.triangles, 0), `${(bytes.length / 1000).toFixed(0)} KB`)
}
if (import.meta.main) { save(ID, false); save(`${ID}.detail`, true) }
