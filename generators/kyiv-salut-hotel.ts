/**
 * Hotel Salut, Square of Glory (Ploshcha Slavy), Kyiv, built 1984.
 *
 * A drum of hotel rooms on a concrete stem: five storeys of white balconies
 * between fins, a grey drum with round portholes, a glazed top floor under an
 * overhanging concrete disc, and a turret that carries the sign.
 *
 * FRAME: x east, y north, z up, metres, bearing 0. The anchor is the stem's
 * axis, 50.441284 N 30.549988 E (centre of OSM way/311692528).
 * LIFT: the square in front is flat, the map's smoothed ground is not. The
 * square's level stands LIFT above y = 0; below it is plain light grey base.
 *
 * SOURCES (photos, all Wikimedia Commons)
 * [A] Пам'ятник Пушкіну О.С., Суворова 1-20.JPG, Nick Grapsy, CC BY-SA 4.0, 1 July 2012: whole front from the south
 * [B] Salute Hotel, Kiev (43004122884).jpg, Andrew Milligan sumo, CC BY 2.0, about 2018: stem, wings and signs from the south-west
 * [C] Pechers'kyi district, Kiev, Ukraine - panoramio (30).jpg, Maksym Kozlenko, CC BY-SA 3.0, 10 July 2008: from the east-south-east
 * [D] Готель Салют, Київ.jpg, Стоялов Максим, CC BY-SA 4.0, 24 August 2018: from the west, at dusk
 * [E] Pechers'kyi district, Kiev, Ukraine - panoramio (364).jpg, Karl Karalyaka, CC BY 3.0: porthole drum and disc close up
 * Plan: OSM way/80722909 (wings), way/311692528 and its parts (tower).
 * Facts: uk.wikipedia.org/wiki/Салют_(готель,_Київ) (1984, Avraam Miletskyi, seven storeys, 88 rooms);
 * uk.wikipedia.org/wiki/Мілецький_Авраам_Мойсейович (with N. Slohotska and Volodymyr Shevchenko).
 *
 * MEASURED FROM PHOTOS (no height is published): camera of [A] fitted to the
 * corners of the wings in OSM and the lens in its EXIF data, 128 m south of the
 * tower; [C] from the footbridge 244 m away. Both give a storey of 2.9 m. Tower
 * radius 16.2 m (fins 17.2), where OSM's circles are about 15 % smaller;
 * portholes, fins and storeys are at their real count. Seen from [C] the tower
 * is 9 m wider than from [A]: it is no circle but a horseshoe, round to the
 * south, with flatter flanks that run on to a rear wall. That wall then
 * stands where OSM's outline ends. Disc, glazed floor and turret lie on the
 * north-south axis, 3.5 m and 2 m south and 1.7 m north of the centre.
 *
 * ESTIMATED: depth of the balconies, the recesses under the wings, the height
 * of the long wing's roof behind its street wall.
 * NEVER SEEN: the rear (north) of the tower, the roof and the north and east
 * sides of the long wing. The west flank copies the east one, but for the
 * parapet, which climbs at the rear only on the east. The rear is kept
 * plain: a flat wall with a narrow stair shaft, whose edge shows in [C].
 *
 * NOT MODELLED: adverts on the screen, air conditioners, cables, parasols.
 * STATE: bankrupt and for sale since 2024/25 (forbes.ua, 14 August 2025); no
 * report of war damage found. No open photo after 2018.
 * NIGHT: no licensed night photo found, so nothing glows; panes are `glass`.
 */
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'
import { strokes, type Pt } from './lettering'
import { closeUp, roomFor } from './close-backs'

export const LIFT = 2
const D = Math.PI / 180, K = 24, BAY = 18 * D, FLANK = (BAY * 14.5) / (14.5 + K), END = 8.5
type P2 = [number, number]

/** Normal and point of the tower's plan: bays from the south, positive to the east; the offset curves share their normals. */
const nrm = (t: number): P2 => { const s = Math.sign(t) || 1, a = Math.abs(t), th = a <= 5 ? a * BAY : 90 * D + (a - 5) * FLANK; return [s * Math.sin(th), -Math.cos(th)] }
const at = (t: number, r: number, z: number): V3 => {
  const n = nrm(t), s = Math.sign(t) || 1
  return Math.abs(t) <= 5 ? [n[0] * r, n[1] * r, z] : [-s * K + n[0] * (r + K), n[1] * (r + K), z]
}
const n3 = (t: number): V3 => [nrm(t)[0], nrm(t)[1], 0]
const range = (a: number, b: number, n: number) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n)

/** A curved wall or band on the tower; `f` names its faces: o out, i in, t top, b bottom, e ends. */
function band(p: Part, t0: number, t1: number, n: number, r0: number, r1: number, z0: number | ((t: number) => number), z1: number | ((t: number) => number), f = 'otb') {
  const lo = typeof z0 === 'number' ? () => z0 : z0, hi = typeof z1 === 'number' ? () => z1 : z1, T = range(t0, t1, n)
  for (let k = 0; k < n; k++) {
    const a = T[k], b = T[k + 1], A = n3(a), B = n3(b), neg = (v: V3): V3 => [-v[0], -v[1], 0]
    if (f.includes('o')) { const q = [at(a, r1, lo(a)), at(b, r1, lo(b)), at(b, r1, hi(b)), at(a, r1, hi(a))]; p.tri(q[0], q[1], q[2], undefined, undefined, undefined, [A, B, B]); p.tri(q[0], q[2], q[3], undefined, undefined, undefined, [A, B, A]) }
    if (f.includes('i')) { const q = [at(a, r0, lo(a)), at(b, r0, lo(b)), at(b, r0, hi(b)), at(a, r0, hi(a))]; p.tri(q[0], q[1], q[2], undefined, undefined, undefined, [neg(A), neg(B), neg(B)]); p.tri(q[0], q[2], q[3], undefined, undefined, undefined, [neg(A), neg(B), neg(A)]) }
    if (f.includes('t')) p.quad(at(a, r0, hi(a)), at(a, r1, hi(a)), at(b, r1, hi(b)), at(b, r0, hi(b)))
    if (f.includes('b')) p.quad(at(a, r0, lo(a)), at(b, r0, lo(b)), at(b, r1, lo(b)), at(a, r1, lo(a)))
  }
  if (f.includes('e')) { p.quad(at(t0, r1, lo(t0)), at(t0, r1, hi(t0)), at(t0, r0, hi(t0)), at(t0, r0, lo(t0))); p.quad(at(t1, r0, lo(t1)), at(t1, r0, hi(t1)), at(t1, r1, hi(t1)), at(t1, r1, lo(t1))) }
}

/** An upright plate along the normal at t: a convex outline of [radius, z], counter-clockwise, `th` thick. */
function fin(p: Part, t: number, poly: P2[], th: number, skip: number[] = []) {
  const n = nrm(t), u: P2 = [-n[1], n[0]], P = ([r, z]: P2, s: number): V3 => { const q = at(t, r, z); return [q[0] + (u[0] * th * s) / 2, q[1] + (u[1] * th * s) / 2, z] }
  const a = poly.map((q) => P(q, -1)), b = poly.map((q) => P(q, 1))
  p.cap(a, true); p.cap(b, false)
  a.forEach((_, i) => { if (!skip.includes(i)) { const j = (i + 1) % a.length; p.quad(a[j], a[i], b[i], b[j]) } })
}

/** Smooth turned solid about a vertical axis, closed top and bottom where asked; `prof` runs foot first. */
function turned(p: Part, c: P2, prof: P2[], n: number, top = true, foot = true, a0 = 0, a1 = 2 * Math.PI) {
  const A = range(a0, a1, n), P = (a: number, q: P2): V3 => [c[0] + q[0] * Math.sin(a), c[1] - q[0] * Math.cos(a), q[1]]
  for (let k = 0; k + 1 < prof.length; k++) {
    const [q, s] = [prof[k], prof[k + 1]], l = Math.hypot(s[0] - q[0], s[1] - q[1]) || 1, nr = (s[1] - q[1]) / l, nz = (q[0] - s[0]) / l
    const N = (a: number): V3 => [Math.sin(a) * nr, -Math.cos(a) * nr, nz]
    for (let i = 0; i < n; i++) {
      const a = A[i], b = A[i + 1]
      if (q[0] > 0) p.tri(P(a, q), P(b, q), P(b, s), undefined, undefined, undefined, [N(a), N(b), N(b)])
      if (s[0] > 0) p.tri(P(a, q), P(b, s), P(a, s), undefined, undefined, undefined, [N(a), N(b), N(a)])
    }
  }
  const ring = (q: P2) => A.slice(0, n).map((a) => P(a, q))
  if (top) p.cap(ring(prof[prof.length - 1]), true)
  if (foot) p.cap(ring(prof[0]), false)
}

function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) { prism(p, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], z0, z1) }
/** Upright prism over any simple outline, counter-clockwise from above. */
function prism(p: Part, o: P2[], z0: number, z1: number, top = true, foot = true, skip: number[] = []) {
  o.forEach((a, i) => { const b = o[(i + 1) % o.length]; if (!skip.includes(i)) p.quad([...a, z0], [...b, z0], [...b, z1], [...a, z1]) })
  if (top) ears(o).forEach(([a, b, c]) => p.tri([...a, z1], [...b, z1], [...c, z1]))
  if (foot) ears(o).forEach(([a, b, c]) => p.tri([...a, z0], [...c, z0], [...b, z0]))
}
function ears(o: P2[]): P2[][] {
  const v = [...o], out: P2[][] = [], cr = (a: P2, b: P2, c: P2) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  for (let guard = 0; v.length > 3 && guard < 500; guard++) for (let i = 0; i < v.length; i++) {
    const a = v[(i + v.length - 1) % v.length], b = v[i], c = v[(i + 1) % v.length]
    if (cr(a, b, c) <= 1e-9 || v.some((q) => q !== a && q !== b && q !== c && cr(a, b, q) >= 0 && cr(b, c, q) >= 0 && cr(c, a, q) >= 0)) continue
    out.push([a, b, c]); v.splice(i, 1); break
  }
  out.push(v); return out
}
/** A thin square bar between two points. */
function bar(p: Part, a: V3, b: V3, w: number) {
  const d: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d), up = Math.abs(d[2]) / l > 0.9 ? [1, 0, 0] : [0, 0, 1]
  const c = (x: number[], y: number[]): V3 => { const q = [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]], m = Math.hypot(...q); return q.map((v) => v / m) as V3 }
  const u = c(up, d), v = c(d, u), R = (o: V3): V3[] => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([s, t]) => o.map((q, i) => q + ((u[i] * s + v[i] * t) * w) / 2) as V3)
  const r = R(a), s = R(b); p.loft([r, s]); p.cap(s, true); p.cap(r, false)
}

// ------------------------------------------------------------------ letters, one high, traced from [B], [C] and [D]
const arc = (cx: number, cy: number, rx: number, ry: number, a0: number, a1: number, n: number): Pt[] => range(a0, a1, n).map((a) => [cx + rx * Math.cos(a * D), cy + ry * Math.sin(a * D)])
/** The letters' centre-lines and their width; `slab` adds the feet of the blue signs on the wings. */
function glyph(ch: string, slab: boolean): { w: number; p: Pt[][] } {
  const S = (x: number, y: number, h = 0.17): Pt[][] => slab ? [[[x - h, y], [x + h, y]]] : [], a = 0.08, b = 0.92
  switch (ch) {
    case 'С': return { w: 0.86, p: [arc(0.45, 0.5, 0.37, 0.42, 48, 312, 9)] }
    case 'О': return { w: 0.9, p: [arc(0.45, 0.5, 0.37, 0.42, 0, 360, 12)] }
    case 'А': return { w: 0.95, p: [[[0.12, a], [0.47, b], [0.83, a]], [[0.28, 0.36], [0.66, 0.36]], ...S(0.12, a), ...S(0.83, a)] }
    case 'Л': return { w: 0.92, p: slab ? [[[0.14, a], [0.3, 0.3], [0.34, b], [0.78, b], [0.78, a]], ...S(0.78, a), ...S(0.14, a, 0.1)] : [[[0.1, a], [0.47, b], [0.84, a]]] }
    case 'Ю': return { w: 1.14, p: [[[0.1, a], [0.1, b]], [[0.1, 0.5], [0.36, 0.5]], arc(0.72, 0.5, 0.34, 0.42, 0, 360, 12)] }
    case 'Т': return { w: 0.84, p: [[[0.42, a], [0.42, b]], [[0.04, b], [0.8, b]], ...S(0.42, a), ...(slab ? [[[0.06, 0.72], [0.06, b]], [[0.78, 0.72], [0.78, b]]] as Pt[][] : [])] }
    case 'Г': return { w: 0.76, p: [[[0.16, a], [0.16, b], [0.7, b]], ...S(0.16, a), ...(slab ? [[[0.7, 0.68], [0.7, b]]] as Pt[][] : [])] }
    case 'Е': return { w: 0.8, p: [[[0.72, 0.3], [0.72, a], [0.16, a], [0.16, b], [0.72, b], [0.72, 0.72]].slice(slab ? 0 : 1, slab ? 6 : 5) as Pt[], [[0.16, 0.5], [0.56, 0.5]]] }
    case 'Ь': return { w: 0.82, p: [[[0.16, b], [0.16, a], [0.48, a], ...arc(0.48, 0.3, 0.24, 0.22, -90, 90, 5), [0.16, 0.52]], ...S(0.16, b)] }
    case 'Р': return { w: 0.82, p: [[[0.18, a], [0.18, b], [0.48, b], ...arc(0.48, 0.69, 0.25, 0.23, 90, -90, 5), [0.18, 0.46]], ...S(0.18, a)] }
    default: return { w: 0.96, p: [[[0.18, a], [0.18, b]], [[0.78, a], [0.78, b]], [[0.18, 0.5], [0.78, 0.5]], ...S(0.18, a), ...S(0.78, a), ...S(0.18, b), ...S(0.78, b)] } // Н
  }
}
/** A word along a baseline of `len` metres centred on `u = 0`; `place` takes metres. */
function word(p: Part, text: string, h: number, len: number, weight: number, depth: number, slab: boolean, fine: boolean, place: (u: number, v: number, w: number) => V3) {
  const g = [...text].map((c) => glyph(c, slab)), sum = g.reduce((s, q) => s + q.w * h, 0), gap = (len - sum) / (g.length - 1)
  // one call for the word, in letter heights, so every letter ends up equally tall
  let x = -len / 2
  const paths = g.flatMap((q) => { const x0 = x / h; x += q.w * h + gap; return q.p.map((l) => l.map(([u, v]): Pt => [x0 + u, v])) })
  strokes(p, paths, { width: weight, depth, back: true, flat: !fine, place: (u, v, w) => place(u * h, v * h, w) })
}
/** Place metres round an upright cylinder; `mid` is the bearing it faces. */
const round = (c: P2, r: number, mid: number, z: number) => (u: number, v: number, w: number): V3 => { const a = mid * D - u / r; return [c[0] + Math.sin(a) * (r + w), c[1] + Math.cos(a) * (r + w), z + v] }

/** A five-pointed star standing out of a wall: centre, outward normal, size and turn. */
function star(p: Part, c: V3, n: V3, s: number, turn: number, deep: number) {
  const l = Math.hypot(n[0], n[1]), u: V3 = [-n[1] / l, n[0] / l, 0], v: V3 = [n[1] * u[2] - n[2] * u[1], n[2] * u[0] - n[0] * u[2], n[0] * u[1] - n[1] * u[0]]
  const P = (a: number, r: number, d: number): V3 => c.map((q, i) => q + u[i] * r * Math.cos(a) + v[i] * r * Math.sin(a) + n[i] * d) as V3
  const ring = Array.from({ length: 10 }, (_, k) => P(turn + k * 36 * D, k % 2 ? s * 0.45 : s, 0)), tip = P(0, 0, deep), back = P(0, 0, -deep)
  ring.forEach((q, k) => { const r = ring[(k + 1) % 10]; p.tri(q, r, tip); p.tri(r, q, back) })
}

// ------------------------------------------------------------------ heights above the square
const FL = 3, S0 = 20.5, ROOF = 35.5, DRUM = 41.1, CAP0 = 43.3, CAP1 = 45.1, TOP = 53.4
const R_GLASS = 14.2, R_SLAB = 16.2, R_TIP = 17.2, R_DRUM = 14.5, R_NECK = 10, R_STEM = 5.7
const CAP: P2 = [0, -3.5], GLAZ: P2 = [0, -2], TUR: P2 = [0, 1.7]
/** The portholes' places in bays, read from [A] and [C]; the rear ones on the west are spaced like those on the east. */
const PORTS = [-7, -6, -4.95, -3.85, -2.65, -1.5, -0.35, 0.75, 1.72, 2.65, 3.8, 4.95, 6.03, 6.96]
const parapet = (t: number) => DRUM + Math.max(0, t - 6.2) * 1.05       // it climbs to the rear corner on the east, [C], not on the west, [D]

export function model(fine: boolean) {
  const white = new Part(), grey = new Part(), dark = new Part(), glass = new Part(), brick = new Part(), gold = new Part()
  const base = fine ? new Part() : grey, blue = fine ? new Part() : dark, violet = fine ? new Part() : dark, cloth = fine ? new Part() : brick, frame = fine ? new Part() : dark, roof = fine ? new Part() : grey
  const seg = fine ? 4 : 2, N = 17 * seg, fins = range(-8, 8, 16)

  // ---- rooms: five storeys of recessed glazing behind balconies
  band(fine ? glass : dark, -END, END, N, 0, R_GLASS, S0, ROOF - 0.6, 'o')
  for (let k = 0; k <= 5; k++) {
    const z = S0 + k * FL
    if (fine) {
      band(white, -END, END, N, R_GLASS - 0.1, R_SLAB, z - 0.6, z, k === 5 ? 'ote' : 'ot'); band(base, -END, END, N, R_GLASS - 0.1, R_SLAB, z - 0.6, z, 'b')
      if (k < 5) for (let b = -8; b < 8; b++) { // the rail of each bay hangs between two fins
        band(white, b + 0.02, b + 0.98, seg, R_SLAB - 0.2, R_SLAB, z + 0.3, z + 1.2, 'oitb')
        const Z0 = z, Z1 = z + FL - 0.6
        for (const u of [0.24, 0.72]) band(frame, b + u, b + u + 0.07, 1, R_GLASS, R_GLASS + 0.1, Z0, Z1, 'oe')
        band(frame, b + 0.04, b + 0.96, seg, R_GLASS, R_GLASS + 0.12, Z1 - 0.18, Z1, 'ob')
      }
    } else if (k < 5) band(white, -END, END, N, R_GLASS - 0.1, R_SLAB, z - 0.6, z + 1.2, 'otb')
    else band(white, -END, END, N, R_GLASS - 0.1, R_SLAB, z - 0.6, z, 'otbe')
  }
  // the half bay at each rear corner is a plain wall
  for (const s of [-1, 1]) band(white, s < 0 ? -END : 8, s < 0 ? -8 : END, seg / 2, R_NECK, R_SLAB + 0.05, 16.97, ROOF - 0.6, 'obe')
  // fins: a plate between the balconies with a tab standing out on every storey
  for (const t of fins) for (let k = 0; k < 5; k++) {
    const z = S0 + (k + 1) * FL
    if (fine) {
      fin(white, t, [[R_GLASS - 0.05, z - FL], [R_SLAB + 0.05, z - FL], [R_SLAB + 0.05, z - 1.95], [R_GLASS - 0.05, z - 1.95]], 0.3)
      fin(white, t, [[R_GLASS - 0.05, z - 1.95], [R_SLAB, z - 1.95], [R_TIP, z - 1.7], [R_TIP, z + 0.05], [R_SLAB, z + 0.05], [R_GLASS - 0.05, z - 0.3]], 0.3)
    } else fin(white, t, [[R_GLASS, z - 1.8], [R_TIP, z - 1.7], [R_TIP, z + 0.05], [R_GLASS, z + 0.05]], 0.42, [3])
  }

  // ---- the underside: glass-block band, skirt, soffit and brackets
  band(fine ? dark : dark, -END, END, N, 0, R_SLAB - 0.45, 18.2, S0 - 0.55, 'o')
  band(white, -END, END, N, R_SLAB - 0.6, R_SLAB, 17.1, 18.2, 'ote')
  for (let T = range(-END, END, N), i = 0; i < N; i++) white.quad(at(T[i], R_NECK - 1, 16.65), at(T[i + 1], R_NECK - 1, 16.65), at(T[i + 1], R_SLAB, 17.1), at(T[i], R_SLAB, 17.1))
  white.cap(range(-END, END, N).map((t) => at(t, R_NECK - 1, 16.65)), false)
  for (const t of fins) fin(white, t, [[R_NECK - 0.7, 16.05], [R_TIP, 16.45], [R_TIP, S0 + 0.05], [R_SLAB - 0.5, S0 + 0.05], [R_SLAB - 0.5, 17.05], [R_NECK - 0.7, 16.7]].slice(0, 6) as P2[], fine ? 0.32 : 0.45)

  // ---- stem and the drum on it, with the screen turned to the square
  const M = fine ? 48 : 24
  turned(grey, [0, 0], [[R_STEM, -LIFT], [R_STEM, 0]], M / 2, false, false); turned(base, [0, 0], [[R_STEM, 0], [R_STEM, 12.3]], M / 2, false, false)
  turned(base, [0, 0], [[R_NECK, 12.1], [R_NECK, 16.8]], M, false, true)
  if (fine) for (const z of [2.2, 4.6, 7, 9.4]) turned(dark, [0, 0], [[R_STEM, z], [R_STEM + 0.07, z + 0.01], [R_STEM + 0.07, z + 0.08], [R_STEM, z + 0.09]], 24, false, false, -95 * D, 95 * D)
  { // the LED screen, bearing 129 to 200
    const a0 = -20 * D, a1 = 51 * D, n = fine ? 12 : 6, A = range(a0, a1, n), P = (a: number, r: number, z: number): V3 => [r * Math.sin(a), -r * Math.cos(a), z]
    for (const [r0, r1, z0, z1, q] of (fine ? [[R_NECK - 0.1, R_NECK + 0.55, 11.9, 16.5, dark]] : [[R_NECK - 0.1, R_NECK + 0.55, 11.9, 16.5, dark]]) as [number, number, number, number, Part][]) {
      for (let i = 0; i < n; i++) {
        const [a, b] = [A[i], A[i + 1]], na = P(a, 1, 0), nb = P(b, 1, 0)
        q.tri(P(a, r1, z0), P(b, r1, z0), P(b, r1, z1), undefined, undefined, undefined, [na, nb, nb]); q.tri(P(a, r1, z0), P(b, r1, z1), P(a, r1, z1), undefined, undefined, undefined, [na, nb, na])
        q.quad(P(a, r0, z1), P(a, r1, z1), P(b, r1, z1), P(b, r0, z1)); q.quad(P(a, r0, z0), P(b, r0, z0), P(b, r1, z0), P(a, r1, z0))
        q.quad(P(b, r0, z0), P(a, r0, z0), P(a, r0, z1), P(b, r0, z1))
      }
      q.quad(P(a0, r1, z0), P(a0, r1, z1), P(a0, r0, z1), P(a0, r0, z0)); q.quad(P(a1, r0, z0), P(a1, r0, z1), P(a1, r1, z1), P(a1, r1, z0))
    }
  }

  // ---- porthole drum
  const DECK = 40.2, rim = 0.35
  band(grey, -END, END, N, R_DRUM - rim, R_DRUM, ROOF, parapet, 'oite')
  roof.cap(range(-END, END, N).map((t) => at(t, R_DRUM - rim + 0.02, DECK)), true)
  const [E, W] = [at(END, R_DRUM, 0), at(-END, R_DRUM, 0)], back = E[1]
  const low = (q: V3): V3 => [q[0], q[1], 16.99], n9 = (t: number) => at(t, R_NECK - 1, 16.65)
  white.quad(n9(-END), low(W), low(E), n9(END))          // the underside runs on to the rear wall
  grey.quad(low(E), low(W), [W[0], back, parapet(-END)], [E[0], back, parapet(END)])
  { grey.quad([W[0], back - rim, DECK], [E[0], back - rim, DECK], [E[0], back - rim, parapet(END)], [W[0], back - rim, parapet(-END)]); grey.quad([W[0], back - rim, parapet(-END)], [E[0], back - rim, parapet(END)], [E[0], back, parapet(END)], [W[0], back, parapet(-END)]) }
  for (const t of PORTS) { // fourteen tubes, not quite in step with the bays
    const n = nrm(t), u: P2 = [-n[1], n[0]], c = at(t, R_DRUM, 38.45), q = fine ? 16 : 8
    const P = (a: number, r: number, d: number): V3 => [c[0] + u[0] * r * Math.cos(a) + n[0] * d, c[1] + u[1] * r * Math.cos(a) + n[1] * d, c[2] + r * Math.sin(a)]
    const tube = (r: number, d0: number, d1: number, out: boolean) => range(0, 2 * Math.PI, q).slice(0, q).forEach((a) => {
      const b = a + (2 * Math.PI) / q, s = out ? 1 : -1, N1 = (x: number): V3 => [u[0] * Math.cos(x) * s, u[1] * Math.cos(x) * s, Math.sin(x) * s]
      dark.tri(P(a, r, d0), P(b, r, d0), P(b, r, d1), undefined, undefined, undefined, [N1(a), N1(b), N1(b)]); dark.tri(P(a, r, d0), P(b, r, d1), P(a, r, d1), undefined, undefined, undefined, [N1(a), N1(b), N1(a)])
    })
    const ring = (r0: number, r1: number, d: number, p = dark) => { for (let i = 0; i < q; i++) { const a = (i * 2 * Math.PI) / q, b = a + (2 * Math.PI) / q; if (r0) p.quad(P(a, r0, d), P(a, r1, d), P(b, r1, d), P(b, r0, d)); else p.tri(P(0, 0, d), P(a, r1, d), P(b, r1, d)) } }
    tube(0.85, -0.25, 0.95, true)
    if (!fine) { ring(0, 0.85, 0.95); continue }
    ring(0.68, 0.85, 0.95); tube(0.68, 0.3, 0.95, false); ring(0.42, 0.68, 0.3, frame); tube(0.42, 0.3, 0.75, true); ring(0.28, 0.42, 0.75); tube(0.28, 0.12, 0.75, false); ring(0, 0.28, 0.12, glass)
  }

  // ---- rear stair shaft, known only from its edge in [C]
  box(base, 3.5, E[0] - 0.9, back - 0.5, back + 2.6, -LIFT + 0.3, 38.7)
  if (fine) { // the steel ladder at its corner
    const x = E[0] - 0.4
    for (const y of [back + 1.7, back + 2.5]) bar(dark, [x, y, 9], [x, y, 38.6], 0.12)
    for (let z = 10; z < 38.5; z += 1.5) { bar(dark, [x, back + 1.7, z], [x, back + 2.5, z], 0.1); if (Math.round(z / 1.5) % 4 === 0) bar(dark, [x, back + 2.1, z], [x - 0.8, back + 2.1, z], 0.1) }
  }

  // ---- glazed top floor, disc and turret
  turned(fine ? glass : dark, GLAZ, [[10.4, DECK - 0.1], [10.4, CAP0 + 0.5]], M, false, false)
  if (fine) for (let k = 0; k < 36; k++) { const a = k * 10 * D, s = [Math.sin(a), -Math.cos(a)], P = (r: number): P2 => [GLAZ[0] + s[0] * r, GLAZ[1] + s[1] * r]; bar(frame, [...P(10.45), DECK - 0.1], [...P(10.45), CAP0 + 0.4], k % 3 ? 0.14 : 0.34) }
  turned(base, CAP, [[13.5, CAP0 + 0.35], [13.6, CAP0]], M, false, true); turned(grey, CAP, [[13.55, CAP0], [14, CAP0], [14, CAP1]], M, true, false)
  if (fine) {
    for (let k = 0; k < 18; k++) { // beams under the disc, [B] and [E]
      const a = (k * 20 + 10) * D, s: P2 = [Math.sin(a), -Math.cos(a)], g = (r: number): V3 => [CAP[0] + s[0] * r, CAP[1] + s[1] * r, CAP0 + 0.28]
      const inner = ((): number => { for (let r = 13.4; r > 8; r -= 0.1) { const q = g(r); if (Math.hypot(q[0] - GLAZ[0], q[1] - GLAZ[1]) < 10.4) return r } return 8 })()
      if (inner < 13) bar(base, g(inner - 0.1), g(13.52), 0.36)
    }
    turned(roof, CAP, [[13.5, CAP1 + 0.02], [13.5, CAP1 + 0.08]], M, true, false)
    for (let k = 0; k < 24; k++) { // the low railing on the disc
      const P = (i: number, z: number): V3 => [CAP[0] + 13.3 * Math.sin(i * 15 * D), CAP[1] - 13.3 * Math.cos(i * 15 * D), z]
      bar(dark, P(k, CAP1), P(k, CAP1 + 0.9), 0.08); bar(dark, P(k, CAP1 + 0.9), P(k + 1, CAP1 + 0.9), 0.08)
    }
  }
  turned(grey, TUR, [[5.2, CAP1 - 0.2], [5.2, TOP - 0.55]], M / 2, false, false)
  turned(fine ? white : grey, TUR, [[5.05, TOP - 0.55], [5.35, TOP - 0.5], [5.35, TOP]], M / 2, true, true)

  // ---- signs on the turret: gold САЛЮТ to the east and west on a dark board, violet ГОТЕЛЬ on the disc
  for (const mid of [90, 270]) {
    const c: P2 = [mid === 90 ? -5.7 : 5.7, 2.1], r = 11, z = 48.6, face = mid === 90 ? 83 : 277, n = fine ? 12 : 5, A = range(-35, 35, n), g = (a: number, q: number, zz: number): V3 => [c[0] + q * Math.sin((face + a) * D), c[1] + q * Math.cos((face + a) * D), zz]
    for (let i = 0; i < n; i++) {
      const [a, b] = [A[i], A[i + 1]]
      dark.quad(g(b, r, z), g(a, r, z), g(a, r, z + 2.9), g(b, r, z + 2.9)); dark.quad(g(a, r - 0.3, z), g(b, r - 0.3, z), g(b, r - 0.3, z + 2.9), g(a, r - 0.3, z + 2.9))
      dark.quad(g(a, r - 0.3, z + 2.9), g(b, r - 0.3, z + 2.9), g(b, r, z + 2.9), g(a, r, z + 2.9)); dark.quad(g(b, r - 0.3, z), g(a, r - 0.3, z), g(a, r, z), g(b, r, z))
    }
    for (const [a, s] of [[-35, -1], [35, 1]] as const) { const q = [g(a, r - 0.3, z), g(a, r, z), g(a, r, z + 2.9), g(a, r - 0.3, z + 2.9)]; s > 0 ? dark.quad(q[0], q[1], q[2], q[3]) : dark.quad(q[1], q[0], q[3], q[2]) }
    for (const a of fine ? [-28, -9, 9, 28] : [-26, 26]) bar(dark, g(a, r - 0.15, CAP1 - 0.1), g(a, r - 0.15, z + 0.1), 0.2)
    if (fine) for (const y of [-0.6, 1.7, 4]) { const e = mid === 90 ? 1 : -1, x = Math.sqrt(27 - (y - 1.7) ** 2) - 0.1; bar(dark, [e * x, y, z + 1.4], [e * (Math.sqrt((r - 0.2) ** 2 - (y - 2.1) ** 2) - 5.7), y, z + 1.4], 0.16) }
    word(gold, 'САЛЮТ', 2.4, 11.8, fine ? 0.17 : 0.2, fine ? 0.3 : 0.08, false, fine, round(c, r + 0.02, face, z + 0.25))
  }
  if (fine) word(violet, 'ГОТЕЛЬ', 1.7, 11.2, 0.2, 0.25, false, true, round(CAP, 14.02, 301, CAP0 + 0.1))

  // ---- masts
  if (fine) {
    const m: P2 = [0, 9], s = 0.55, c = [0, 120, 240].map((a) => [m[0] + s * Math.sin(a * D), m[1] + s * Math.cos(a * D)] as P2)
    c.forEach((q, i) => { const r = c[(i + 1) % 3]; bar(dark, [...q, CAP1 - 0.1], [...q, 59], 0.13); for (let z = CAP1 + 1; z < 58; z += 2.4) bar(dark, [...q, z], [...r, z + 2], 0.1) })
    bar(dark, [...m, 58], [...m, 62], 0.12)
    for (const [x, y, h] of [[-3.9, -1.3, 2.9], [-4.3, 3.9, 2], [3.6, -1.6, 2.4], [4.6, 3.6, 2.2]]) { bar(dark, [x, y, TOP - 0.1], [x, y, TOP + h], 0.13); bar(white, [x + 0.2, y, TOP + h - 1.6], [x + 0.2, y, TOP + h - 0.1], 0.28) }
  } else bar(dark, [0, 9, CAP1 - 0.1], [0, 9, 60], 0.55)

  // ---- the wings at the stem's foot
  const YF = -1.8, WX = -21.4, EX = 17.4, B0 = 4.1, B1 = 5.6, W1 = 8.15, P1 = 9.8, IN = 2.6
  // the square's level shows under the recess only in the west; to the east the map's ground stands above it
  box(grey, WX + 0.02, -15, YF + 0.02, YF + IN + 0.3, -LIFT, 0); prism(grey, [[-25.8, 3.05], [-24, -0.5], [WX + 0.02, -0.5], [-21.4, 2.9]], -LIFT, 0)
  const inner: P2[] = [[WX + 0.6, YF + IN], [EX - 1.2, YF + IN], [EX + 1.5, 4.25], [16, 15.5], [3.5, 14.2], [-4.6, 13.5], [-14.1, 15.9], [-25.6, 6.7], [-22, 2.6]]
  prism(fine ? glass : dark, inner, 0, B0, false, false, [2, 3, 4, 5, 6, 7])
  prism(base, inner, 0, B0, false, false, [0, 1, 8]); prism(grey, inner, -LIFT, 0, false, true)
  const upper: P2[] = [[WX, YF], [EX, YF], [17.5, 2.2], [19.6, 4.4], [16, 15.5], [3.5, 14.2], [-4.6, 13.5], [-14.1, 15.9], [-17.4, 13.2], [-17.3, 13.05], [-21.4, 9.85]]
  prism(base, upper, B0, B1, false, true); prism(base, upper, W1, P1 - 0.5, false, false); roof.cap([], true)
  ears(upper).forEach(([a, b, c]) => roof.tri([...a, P1 - 0.5], [...b, P1 - 0.5], [...c, P1 - 0.5]))
  // parapet, closed on both sides, along the front and the west end
  box(base, WX, -R_STEM + 0.2, YF, YF + 0.35, P1 - 0.6, P1); box(base, R_STEM - 0.2, EX, YF, YF + 0.35, P1 - 0.6, P1); box(base, WX, WX + 0.35, YF + 0.35, 9.8, P1 - 0.6, P1)
  const mid: P2[] = [[WX + 0.25, YF + 0.25], [EX - 0.25, YF + 0.25], [17.3, 2.2], [19.5, 4.4], [16, 15.5], [3.5, 14.2], [-4.6, 13.5], [-14.1, 15.9], [-17.4, 13.2], [-17.3, 13.05], [-21.15, 9.85]]
  prism(glass, mid, B1, W1, false, false, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]); prism(base, mid, B1, W1, false, false, [0])
  // piers at the ends of the window bands, glazing bars
  for (const [a, b] of [[WX, WX + 0.9], [EX - 1, EX]]) box(base, a, b, YF + 0.01, YF + 0.6, B1 - 0.05, W1 + 0.05)
  if (fine) for (const [x0, x1, n] of [[WX + 0.9, -5.2, 7], [5.2, EX - 1, 5]] as const) {
    for (const x of range(x0, x1, n)) box(frame, x - 0.08, x + 0.08, YF + 0.08, YF + 0.3, B1 - 0.12, W1 + 0.12)
    for (const z of [B1 - 0.06, B1 + 0.75, W1 - 0.08]) box(frame, x0, x1, YF + 0.1, YF + 0.3, z, z + 0.14)
  }
  // ground floor: doors right of the stem, glazing posts
  if (fine) {
    for (const x of [-19, -16.4, -13.8, -11.2, -8.6, 6.4, 9.2, 12, 14.8]) box(frame, x - 0.09, x + 0.09, YF + IN - 0.14, YF + IN + 0.05, 0, B0 + 0.06)
    box(frame, -20.6, 16, YF + IN - 0.12, YF + IN + 0.05, 2.7, 2.9)
    box(white, 6.5, 9.1, YF + IN - 0.3, YF + IN + 0.12, 2.45, 2.72); box(dark, 7.72, 7.88, YF + IN - 0.1, YF + IN + 0.05, 0, 2.45)
  }
  box(base, EX - 1.4, EX - 0.5, YF + 0.5, YF + 1.5, -LIFT, B0 + 0.05)                  // the pier that carries the east corner
  // awnings
  const awn = (x0: number, x1: number, y: number, out: number, z0: number, z1: number) => { const q: V3[] = [[x0, y, z1], [x0, y - out, z0], [x1, y - out, z0], [x1, y, z1]], d = 0.1; cloth.quad(q[0], q[1], q[2], q[3]); const l = q.map(([a, b, c]) => [a, b, c - d] as V3); cloth.quad(l[3], l[2], l[1], l[0]); q.forEach((a, i) => { const j = (i + 1) % 4; cloth.quad(a, l[i], l[j], q[j]) }); box(cloth, x0, x1, y - out, y - out + 0.06, z0 - 0.35, z0); for (const x of [x0 + 0.1, x1 - 0.1]) bar(fine ? white : base, [x, y - out + 0.21, -LIFT], [x, y - out + 0.21, z0], 0.14) }
  awn(-21, -14.2, YF + 0.05, 3.2, 2.5, 4.3); awn(-14, -7.2, YF + 0.05, 3.2, 2.5, 4.3)

  // the signs on the wings and the small one on the stem, [B]
  if (fine) {
    const flat = (x: number, z: number) => (u: number, v: number, w: number): V3 => [x + u, YF - 0.02 - w, z + v]
    word(blue, 'РЕСТОРАН', 1.1, 10.6, 0.25, 0.16, true, true, flat(-13.2, W1 + 0.3)); word(blue, 'ГОТЕЛЬ', 1.1, 7.8, 0.25, 0.16, true, true, flat(11, W1 + 0.3))
    word(violet, 'САЛЮТ', 1.25, 5.2, 0.17, 0.14, false, true, round([0, 0], R_STEM + 0.02, 172, 7.3))
    for (const a of [1.9, 1.2, 0.5]) { const g = round([0, 0], R_STEM + 0.06, 172, 0)(-a, 9, 0), q = Math.hypot(g[0], g[1]); star(violet, g, [g[0] / q, g[1] / q, 0], 0.27, 90 * D, 0.1) }
    for (const [x0, x1, n] of [[WX + 0.2, -6, 8], [6, EX - 0.4, 6]] as const) { for (const x of range(x0, x1, n)) bar(dark, [x, YF + 0.18, P1 - 0.05], [x, YF + 0.18, P1 + 0.9], 0.08); bar(dark, [x0, YF + 0.18, P1 + 0.9], [x1, YF + 0.18, P1 + 0.9], 0.09) }
  }

  // ---- the block over the passage to the old house: brick below, bare concrete above, [A] and [D]
  const hung: P2[] = [[-24.1, -0.6], [-21.2, -0.6], [-21.2, 0.2], [-17.4, 0.2], [-17.4, 13.2], [-27.4, 5.2], [-25.9, 3]]
  prism(brick, hung, B0 - 0.08, 12.4, false, true, [0, 1, 2, 3, 4]); prism(grey, hung, B0 - 0.08, 12.4, false, false, [0, 1, 5, 6]); prism(brick, hung, B0 - 0.08, 9, false, false, [2, 3, 4, 5, 6]); prism(grey, hung, 9, 12.4, false, false, [2, 3, 4, 5, 6]); prism(grey, hung, 12.4, 14, true, false)

  // ---- the long wing behind: a blank street wall that climbs from the corner, [A]
  const dir: P2 = [55.9 / 72.27, 45.8 / 72.27], on = (s: number): P2 => [17.5 + dir[0] * s, 2.2 + dir[1] * s], HI = 13.2, MID = 11.5
  const rear: P2[] = [[73.4, 48], [62.7, 61.7], [60.4, 59.8], [58.3, 62.5], [84, 82.2], [72.6, 96.6], [56.5, 83.8], [42.2, 73.8], [56.5, 53.3], [3.5, 14.2], [16, 12]]
  const s1 = 11, b = [17.5, 2.2] as P2, c = on(s1), e = rear[0], rest = rear.slice(1), g = rest[rest.length - 1]
  const IN2 = 0.3, n2: P2 = [-dir[1] * IN2, dir[0] * IN2], cc: P2 = [c[0] + n2[0], c[1] + n2[1]], ee: P2 = [e[0] + n2[0], e[1] + n2[1]], all = [b, c, e, ...rest]
  prism(grey, all, -LIFT, MID, false, true, [0, 1, all.length - 1])
  for (const [u, v, z0, z1] of [[b, c, P1, 12.4], [g, b, HI, P1], [c, e, MID, MID]] as [P2, P2, number, number][]) grey.quad([...u, -LIFT], [...v, -LIFT], [...v, z1], [...u, z0])
  grey.quad([...c, MID], [...e, MID], [...ee, MID], [...cc, MID]); grey.quad([...cc, MID], [...ee, MID], [...ee, HI], [...cc, HI])        // the upper band stands back
  grey.tri([...c, MID], [...cc, MID], [...cc, HI]); grey.tri([...c, MID], [...cc, HI], [...c, 12.4]); grey.tri([...ee, MID], [...e, MID], [...ee, HI])
  rest.forEach((q, k) => { const f = k ? rest[k - 1] : e; grey.quad([...f, MID], [...q, MID], [...q, HI], [...(k ? f : ee), HI]) })
  roof.tri([...b, P1], [...c, 12.4], [...g, HI]); roof.tri([...c, 12.4], [...cc, HI], [...g, HI])
  ears([cc, ee, ...rest]).forEach(([x, y, z]) => roof.tri([...x, HI], [...y, HI], [...z, HI]))
  if (fine) for (let k = 0; k < 15; k++) { // the row of small pyramids under the upper band
    const s = s1 + 6 + k * 2.1, [x, y] = on(s), o: P2 = [dir[1], -dir[0]], P = (u: number, w: number, z: number): V3 => [x + dir[0] * u + o[0] * w, y + dir[1] * u + o[1] * w, z]
    const z = MID - 0.75, r = [P(-0.6, -0.02, z), P(0.6, -0.02, z), P(0, -0.02, z + 0.75)], t = P(0, 0.55, z + 0.12)
    dark.tri(r[0], r[1], t); dark.tri(r[1], r[2], t); dark.tri(r[2], r[0], t)
  }
  // the salute: a burst of dark metal stars round the corner
  const o: P2 = [dir[1], -dir[0]], S = (s: number, z: number, out: number, size: number, turn: number) => { const g = s < 0 ? [EX + 0.5 + out * 0.3, YF - out * 0.5] as P2 : [on(s)[0] + o[0] * out, on(s)[1] + o[1] * out] as P2, m = s < 0 ? [0.55, -0.835, 0] as V3 : [o[0], o[1], 0] as V3; star(dark, [...g, z], m, size, turn * D, size * (size > 0.8 ? 0.8 : 0.42)) }
  const big: [number, number, number, number, number][] = [[-1, 8.4, 0.35, 1.15, 90], [-1, 7.1, 0.5, 1.2, 20], [-1, 5.9, 0.4, 1, 60], [0.4, 8.1, 0.5, 1.2, 40], [0.5, 6.4, 0.5, 1.15, 75], [2, 8.9, 0.4, 0.9, 10], [2.2, 7.3, 0.4, 0.95, 50]]
  const small: [number, number, number, number, number][] = [[3.6, 9.5, 0.35, 0.7, 30], [3.8, 8.1, 0.35, 0.7, 80], [4.6, 7, 0.35, 0.7, 15], [5.4, 9, 0.3, 0.65, 60], [6, 7.9, 0.3, 0.6, 0], [7.6, 9.3, 0.3, 0.65, 45], [9.6, 9.3, 0.3, 0.65, 90], [-1, 10.3, 0.1, 0.5, 90]]
  for (const g of fine ? [...big, ...small] : big) S(...g)

  const mats: [Part, MaterialSpec][] = [
    [white, finish('salut-white', 0xe3e2dd, 0.85)], [grey, finish('salut-concrete', 0xb2b2ae, 0.95)], [dark, finish('salut-dark', 0x4b4742, 0.8)],
    [glass, { name: 'glass', color: 0x4c5860, roughness: 0.3 }], [brick, finish('salut-brick', 0xb57f6b, 0.9)], [gold, finish('salut-gold', 0xd8b766, 0.6)],
  ]
  if (fine) mats.push([base, finish('salut-base', 0x98958f, 0.95)], [blue, finish('salut-blue', 0x4d8cc4, 0.6)], [violet, finish('salut-violet', 0x55509c, 0.6)], [cloth, finish('salut-awning', 0xdab8b0, 0.9)], [frame, finish('salut-frame', 0x54463a, 0.8)], [roof, finish('salut-roof', 0x9a9b9a, 0.95)])
  return mats.map(([part, material]) => ({ part, material }))
}

if (import.meta.main) for (const fine of [false, true]) {
  const parts = model(fine).filter((p) => p.part.triangles), id = 'kyiv-salut-hotel', name = 'Hotel Salut'
  for (const { part } of parts) for (let i = 1; i < part.pos.length; i += 3) part.pos[i] += LIFT
  const tris = () => parts.reduce((s, p) => s + p.part.triangles, 0), before = tris()
  const n = closeUp(parts, roomFor(before, fine ? 38000 : 4980, writeGlb(name, parts).length, fine ? 1.48e6 : 243000)), glb = writeGlb(name, parts)
  writeFileSync(join(import.meta.dir, `../models/${id}${fine ? '.detail' : ''}.glb`), glb)
  console.log(`${id} ${fine ? 'detail' : 'low'}: ${tris()} triangles (${n} closing), ${(glb.length / 1000).toFixed(0)} KB, ${parts.length} materials`)
}
