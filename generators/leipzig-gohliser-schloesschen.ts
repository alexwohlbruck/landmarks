/**
 * Gohliser Schlösschen, Leipzig: the rococo summer house of 1755/56 with its
 * taller centre, tower and onion, and the two garden wings with their
 * end pavilions, as it stands today.
 *
 * One model: the wings are single-storey buildings of their own in OSM and the
 * survey (ways 36232479 and 36232481), but they join the house's side walls
 * above ground, so house and wings are one. The garden wall along Poetenweg, its
 * vases and gate, the gate on Menckestraße, the garden's statues, urns and
 * fountain stand apart and are not part of it; nor is the small building that
 * leans on the back of the east wing (way/90794902), which the eaves only touch.
 *
 * Frame: +y up, -z north, metres, before a bearing of 4.9 degrees; the garden
 * front faces the model's south. In the code y runs north, z up.
 *
 * Measured: plan, eaves, breaks, ridges, chimneys, tower and wings from the
 * state survey's surface model, terrain model, LoD2 and 20 cm orthophoto
 * (GeoSN), checked against OSM; windows, dormers, ornament, tower and colours
 * from the photographs below, scaled to the measured widths.
 * Published: Wikipedia calls the tower 56 m high and the house 40 m wide. The
 * width fits (40.5 m). The height does not: the surface model's highest point
 * is about 35.4 m over the garden, and the photographs agree with it against
 * the measured width. The model follows the survey.
 *
 * LIFT: the drawn terrain stands about 0.25 m over the lowest surveyed ground,
 * so everything above the foot is raised by that; the walls run down to y 0.
 * The courtyard lies 3 m above the garden; the court fronts run down behind it.
 *
 * Estimated: the wings' back walls and the outer ends of the house are not
 * shown by any photo and are plain but for the two dormers on each end. Of the
 * east pavilion only the barred windows are seen; its roof and lantern mirror
 * the western one, whose survey shape is equal. The pavilions' glazed door to
 * the garden is a guess. The shellwork is drawn as simple shells and
 * scrolls, the gilding of the finials and clock hands shares the yellow of the
 * walls, the clock has strokes for its Roman numerals.
 *
 * Credit: no document names the designer. Wikipedia reports the attribution to
 * Friedrich Seltendorff from comparison with his other houses, so the credit
 * says "by attribution". Oeser's paintings are indoors and not credited.
 * No photo of the house floodlit was found, so its walls stay dark at night.
 *
 * Sources (title | author | licence | url), all looked up on their file pages:
 * - J27 348 Gohliser Schlösschen, Gartenseite.jpg | Falk2 | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:J27_348_Gohliser_Schl%C3%B6sschen,_Gartenseite.jpg
 * - J27 350e Gohliser Schlösschen, Mittelbau.jpg | Falk2 | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:J27_350e_Gohliser_Schl%C3%B6sschen,_Mittelbau.jpg
 * - J38 266 Gohliser Schlösschen, Gartenfront.jpg | Falk2 | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:J38_266_Gohliser_Schl%C3%B6sschen,_Gartenfront.jpg
 * - J38 265 Gohliser Schlösschen, Gartenmauer.jpg | Falk2 | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:J38_265_Gohliser_Schl%C3%B6sschen,_Gartenmauer.jpg
 * - L00 840 Gohliser Schlösschen, Nordseite.jpg | Falk2 | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:L00_840_Gohliser_Schl%C3%B6sschen,_Nordseite.jpg
 * - L00 841 Gohliser Schlösschen, Nordseite.jpg | Falk2 | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:L00_841_Gohliser_Schl%C3%B6sschen,_Nordseite.jpg
 * - L00 842 Gohliser Schlösschen, Mittelbau Nordseite.jpg | Falk2 | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:L00_842_Gohliser_Schl%C3%B6sschen,_Mittelbau_Nordseite.jpg
 * - L00 843 Gohliser Schlösschen, Mittelbau Nordseite.jpg | Falk2 | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:L00_843_Gohliser_Schl%C3%B6sschen,_Mittelbau_Nordseite.jpg
 * - L00 740 Poetenweg, Gohliser Schlösschen.jpg | Falk2 | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:L00_740_Poetenweg,_Gohliser_Schl%C3%B6sschen.jpg
 * - L00 741 Poetenweg, Gohliser Schlösschen.jpg | Falk2 | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:L00_741_Poetenweg,_Gohliser_Schl%C3%B6sschen.jpg
 * - L00 744 Gohliser Schlösschen.jpg | Falk2 | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:L00_744_Gohliser_Schl%C3%B6sschen.jpg
 * - Leipzig Gohliser Schlösschen 191.jpg | GFreihalter | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Leipzig_Gohliser_Schl%C3%B6sschen_191.jpg
 * - Leipzig Gohliser Schlösschen 193.jpg | GFreihalter | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Leipzig_Gohliser_Schl%C3%B6sschen_193.jpg
 * - Leipzig Gohliser Schlösschen 195.jpg | GFreihalter | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Leipzig_Gohliser_Schl%C3%B6sschen_195.jpg
 * - Leipzig Gohliser Schlösschen 196.jpg | GFreihalter | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Leipzig_Gohliser_Schl%C3%B6sschen_196.jpg
 * - Leipzig Gohliser Schlösschen 197.jpg | GFreihalter | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Leipzig_Gohliser_Schl%C3%B6sschen_197.jpg
 * - Leipzig Gohliser Schlösschen 198.jpg | GFreihalter | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Leipzig_Gohliser_Schl%C3%B6sschen_198.jpg
 * - Leipzig - Poetenweg - Gohliser Schlösschen + Schlosspark 03 ies.jpg | Frank Vincentz | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Leipzig_-_Poetenweg_-_Gohliser_Schl%C3%B6sschen_%2B_Schlosspark_03_ies.jpg
 * - Leipzig, Gohliser Schlößchen, Seitenflügel.jpg | Dguendel | CC BY 3.0 | https://commons.wikimedia.org/wiki/File:Leipzig,_Gohliser_Schl%C3%B6%C3%9Fchen,_Seitenfl%C3%BCgel.jpg
 * - Leipzig, Gohliser Schlößchen, die Gaststätte.jpg | Dguendel | CC BY 3.0 | https://commons.wikimedia.org/wiki/File:Leipzig,_Gohliser_Schl%C3%B6%C3%9Fchen,_die_Gastst%C3%A4tte.jpg
 * - DOM1, DGM1, LoD2 and DOP20 | GeoSN | DL-DE-BY-2.0 | https://www.geodaten.sachsen.de/
 * - OpenStreetMap way 36232476 | OpenStreetMap contributors | ODbL-1.0 | https://www.openstreetmap.org/way/36232476
 * - OpenStreetMap way 36232479 | OpenStreetMap contributors | ODbL-1.0 | https://www.openstreetmap.org/way/36232479
 * - OpenStreetMap way 36232481 | OpenStreetMap contributors | ODbL-1.0 | https://www.openstreetmap.org/way/36232481
 * - Gohliser Schlösschen | Wikipedia contributors | CC BY-SA 4.0 | https://de.wikipedia.org/wiki/Gohliser_Schl%C3%B6sschen
 * - Friedrich Seltendorff | Wikipedia contributors | CC BY-SA 4.0 | https://de.wikipedia.org/wiki/Friedrich_Seltendorff
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { closeUp, roomFor } from './close-backs'
import { limb } from './leipzig-bibliotheca-albertina'
import { type Contour, type Facet, type XY, arch, bar, block, cullHidden, fill, moulding, pane, plate, quad, rect, reveal, ribbon, roundel, tri, walls } from './leipzig-thomaskirche'

const range = (n: number) => Array.from({ length: n }, (_, i) => i)
/** The drawn terrain stands about this much higher over the model's lowest point than the surveyed ground; everything above the foot is raised by it. */
const LIFT = 0.25
/** The courtyard lies this much above the garden. */
const COURT = 3.0

// ---------------------------------------------------------------- helpers
const orient = (c: Contour): Contour => { let a = 0; c.forEach((p, i) => { const q = c[(i + 1) % c.length]; a += p[0] * q[1] - q[0] * p[1] }); return a < 0 ? [...c].reverse() : c }
/** A closed outline pushed from depth d0 to d1, closed behind if `back`. */
function slab(p: Part, f: Facet, c0: Contour, d0: number, d1: number, back = false) {
  const c = orient(c0); plate(p, f, c, [], d1); reveal(p, f, c, d0, c, d1)
  if (back) { const A = new Part(); plate(A, f, c, [], d0); for (let i = 0; i < A.pos.length; i += 9) { const v = [0, 3, 6].map((q): V3 => [A.pos[i + q], -A.pos[i + q + 2], A.pos[i + q + 1]]); tri(p, v[0], v[2], v[1]) } }
}
/** A box standing on a wall. */
const box = (p: Part, f: Facet, s0: number, s1: number, z0: number, z1: number, d1: number, d0 = 0) => { const c = rect(s0, s1, z0, z1); fill(p, f, c, d1); reveal(p, f, c, d0, c, d1) }
/** A rectangle with a shallow arched head of `rise`. */
function segment(c: number, w: number, b: number, t: number, rise: number, n = 5): Contour {
  if (rise <= 0) return rect(c - w / 2, c + w / 2, b, t)
  const h = w / 2, R = (h * h + rise * rise) / (2 * rise), a = Math.asin(h / R)
  return [[c - h, b], [c + h, b], ...range(n + 1).map((i): XY => { const q = a - (2 * a * i) / n; return [c + R * Math.sin(q), t - R + R * Math.cos(q)] })]
}
/** Where on a straight facet the plan point (x, y) lies. */
const along = (f: Facet, x: number, y: number) => { const a = f.at(0, 0, 0), b = f.at(1, 0, 0); return (x - a[0]) * (b[0] - a[0]) + (y - a[1]) * (b[1] - a[1]) }
/** The outline moved out by `o` (in, if negative), with mitred corners. */
const offset = (q: XY[], o: number): XY[] => q.map((p, i) => {
  const a = q[(i + q.length - 1) % q.length], b = q[(i + 1) % q.length], n = (u: XY, v: XY): XY => { const l = Math.hypot(v[0] - u[0], v[1] - u[1]); return [(v[1] - u[1]) / l, -(v[0] - u[0]) / l] }
  const m = n(a, p), k = n(p, b), s = 1 + m[0] * k[0] + m[1] * k[1]; return [p[0] + (o * (m[0] + k[0])) / s, p[1] + (o * (m[1] + k[1])) / s]
})
const at = (q: XY[], z: number): V3[] => q.map(([x, y]) => [x, y, z])
/** Skins rings of equal length, leaving out the sides in `skip`. */
function skin(p: Part, rings: V3[][], skip: (i: number) => boolean = () => false) {
  for (let k = 0; k < rings.length - 1; k++) rings[k].forEach((a, i) => { if (skip(i)) return; const j = (i + 1) % rings[k].length, b = rings[k][j], c = rings[k + 1][j], d = rings[k + 1][i]; if (Math.hypot(a[0] - b[0], a[1] - b[1]) > 1e-4) tri(p, a, b, c); if (Math.hypot(c[0] - d[0], c[1] - d[1]) > 1e-4) tri(p, a, c, d) })
}
/** A turned shape about (x, y); `e` squares the plan (1 round, higher squarer). */
function turned(p: Part, x: number, y: number, prof: XY[], n: number, e = 1, cap = false) {
  const R = prof.map(([r, z]) => range(n).map((i): V3 => { const a = ((i + 0.5) * 2 * Math.PI) / n, c = Math.cos(a), s = Math.sin(a), k = r / (Math.abs(c) ** (2 * e) + Math.abs(s) ** (2 * e)) ** (1 / (2 * e)); return [x + c * k, y + s * k, z] }))
  p.loft(R); if (cap) p.cap(R[R.length - 1], true)
}
type Win = { c: number; w: number; b: number; t: number; rise?: number; arch?: boolean; fr?: number; cols?: number; rows?: number; top?: number; under?: boolean; rail?: boolean; mat?: 'door' }

export function build(hi: boolean) {
  const Y = new Part(), C = new Part(), W = new Part(), T = new Part(), K = new Part(), G = new Part()
  const shape = (o: Win, g = 0, sill = g): Contour => (o.arch ? arch(o.c, o.w + 2 * g, o.b - sill, o.t - o.w / 2, hi ? 8 : 4) : segment(o.c, o.w + 2 * g, o.b - sill, o.t + g, (o.rise ?? 0) * (1 + (2 * g) / o.w), hi ? 5 : 2))
  /** Shellwork: a fan between two rolled leaves. */
  const rocaille = (f: Facet, c: number, z: number, w: number, h: number, d: number, down = false) => {
    if (!hi) return
    const s = down ? -1 : 1, base: XY[] = [[-0.5, 0], [0.5, 0], [0.49, 0.14], [0.4, 0.2], [0.34, 0.4], [0.22, 0.36], [0, 0.62], [-0.22, 0.36], [-0.34, 0.4], [-0.4, 0.2], [-0.49, 0.14]], fan: XY[] = [[-0.09, 0.2], [0.09, 0.2], ...range(5).map((i): XY => { const a = 0.15 + (i * (Math.PI - 0.3)) / 4, k = i % 2 ? 1 : 0.84; return [0.16 * k * Math.cos(a), 0.5 + 0.5 * k * Math.sin(a)] })], P = (q: XY[]): XY[] => q.map(([x, y]) => [c + x * w, z + s * y * h])
    slab(W, f, P(base), 0, d); slab(W, f, P(fan), d, d + 0.07)
    for (const k of [-1, 1]) ribbon(W, f, P([[k * 0.17, 0.2], [k * 0.27, 0.26], [k * 0.44, 0.08]]), 0.05, d, d + 0.06)
  }
  /** A window: white frame standing on the wall, sash and glass set back in it. Returns the hole in the wall. */
  const window = (f: Facet, o: Win, d = 0): Contour[] => {
    const fr = o.fr ?? 0.23, out = shape(o, fr, o.b < 1 || o.mat ? 0 : fr), inn = shape(o, 0)
    if (!hi) { // a raised frame with the glass standing on it; the undersides, six centimetres deep, would only show the wall or frame behind and are left out
      if (o.b < 0.6) for (const q of out) if (q[1] < o.b + 0.01) q[1] = 0
      fill(W, f, out, d + 0.06); reveal(W, f, out, d, out, d + 0.06, false); fill(o.mat ? K : G, f, inn, d + 0.125); reveal(o.mat ? K : G, f, inn, d + 0.06, inn, d + 0.125, !!o.rail); return []
    }
    plate(W, f, out, [inn], d + 0.08); reveal(W, f, out, d, out, d + 0.08)
    if (o.mat) { reveal(W, f, inn, d + 0.08, inn, d - 0.35); plate(K, f, inn, [], d - 0.35); bar(K, f, [o.c + 0.04, o.b], [o.c + 0.04, o.t - 0.02], 0.08, d - 0.35, d - 0.29, 'e'); for (const s of [-1, 1]) for (const [a, b] of [[0.25, 1.1], [1.3, 2.3]]) box(K, f, o.c + s * o.w * 0.25 - 0.2, o.c + s * o.w * 0.25 + 0.2, o.b + a, o.b + b, d - 0.31, d - 0.35) }
    else {
      const e = d - 0.1, g = d - 0.15, x0 = o.c - o.w / 2, zs = o.arch ? o.t - o.w / 2 : o.t - (o.rise ?? 0), cols = o.cols ?? 2, rows = o.rows ?? 3
      reveal(W, f, inn, d + 0.08, inn, g); plate(G, f, inn, [], g)
      for (const i of range(cols - 1)) { const m = x0 + (o.w * (i + 1)) / cols, w = cols === 2 || (cols === 4 && i === 1) ? 0.09 : 0.045, u = m - o.c, top = o.arch ? zs + Math.sqrt(Math.max(0, (o.w / 2) ** 2 - u * u)) : o.t - (o.rise ?? 0) * (2 * u / o.w) ** 2; bar(W, f, [m + w / 2, o.b], [m + w / 2, top - 0.01], w, g, e, 'e') }
      for (const k of range(rows - 1)) { const z = o.b + ((zs - o.b) * (k + 1)) / (o.arch ? rows - 1 : rows), w = k === rows - 2 ? 0.1 : 0.045; bar(W, f, [x0, z - w / 2], [x0 + o.w, z - w / 2], w, g, e + 0.005, 'e') }
      if (o.arch) { const r = o.w * 0.27; ribbon(W, f, range(5).map((i): XY => [o.c - r * Math.cos((Math.PI * i) / 4), zs + r * Math.sin((Math.PI * i) / 4)]), 0.045, g, e, false, false) }
      if (o.b > 1 && !o.rail) box(W, f, x0 - fr - 0.05, x0 + o.w + fr + 0.05, o.b - fr - 0.07, o.b - fr + 0.02, d + 0.14, d)
      if (o.rail) { for (const z of [o.b + 0.04, o.b + 0.86]) bar(K, f, [x0 - 0.02, z], [x0 + o.w + 0.02, z], 0.05, d + 0.1, d + 0.15); for (const i of range(7)) { const s = x0 + (o.w * (i + 0.5)) / 7; bar(K, f, [s + 0.015, o.b + 0.09], [s + 0.015, o.b + 0.86], 0.03, d + 0.11, d + 0.14, 'e') } }
    }
    if (o.top) rocaille(f, o.c, o.t + fr - 0.04, o.w + 0.3, o.top, d + 0.12)
    if (o.under) rocaille(f, o.c, o.b - fr + 0.02, o.w + 0.5, 0.5, d + 0.12, true)
    return [shape(o, 0.02, o.b < 0.6 ? 0 : 0.02)]
  }
  const wall = (p: Part, f: Facet, outer: Contour, os: Win[]) => plate(p, f, outer, os.flatMap((o) => window(f, o)))
  /** A cellar grille in the court's plinth. */
  const grille = (f: Facet, c: number) => { box(K, f, c - 0.44, c + 0.44, COURT + 0.16, COURT + 0.5, 0.17, 0.08) }
  const lesene = (p: Part, f: Facet, c: number, w: number, z0: number, z1: number, d = 0.05) => { if (hi) box(p, f, c - w / 2, c + w / 2, z0, z1, d) }

  // ============================================================== the two main wings
  const X0 = 5.75, XI = 4.75, X1 = 20.25, XP = 12, G0 = -6.2, K0 = 3.95, K1 = 7.4, EV = 8.1, BR = 11.45, RG = 15.05, IN = 1.1
  for (const s of [-1, 1]) {
    const Q0: XY[] = [[XI, G0], [X1, G0], [X1, K1], [XP, K1], [XP, K0], [XI, K0]], q: XY[] = s > 0 ? Q0 : Q0.map(([x, y]): XY => [-x, y]).reverse()
    // the side that runs into the centre block
    const inner = q.findIndex((a, i) => Math.abs(a[0]) < X0 && Math.abs(q[(i + 1) % 6][0]) < X0), F = walls(q, true), only = (i: number) => i !== inner
    const garden = F.find((f) => f.n(0)[1] < -0.9)!, front = F.find((f) => f.n(0)[1] > 0.9 && Math.abs(f.at(0, 0, 0)[1] - K1) < 0.1)!, link = F.find((f) => f.n(0)[1] > 0.9 && Math.abs(f.at(0, 0, 0)[1] - K0) < 0.1)!, side = F.find((f) => f.n(0)[0] * s < -0.9 && Math.abs(f.at(0, 0, 0)[0]) < 13 && Math.abs(f.at(0, 0, 0)[0]) > 11)!, end = F.find((f) => f.n(0)[0] * s > 0.9)!
    const gx = [6.6, 8.45, 10.4, 13.4, 15.72, 18.08], S = (f: Facet, x: number, y = 0) => along(f, s * x, y)
    wall(Y, garden, rect(0, garden.w, 0, EV - 0.07), gx.flatMap((x, i): Win[] => { const c = S(garden, x, G0); return [{ c, w: 1.0, b: 1.28, t: 2.72, rows: 3 }, { c, w: 1.0, b: 4.35, t: 6.68, rows: 4, top: i > 2 ? 0.36 : 0 }] }))
    wall(Y, link, rect(0, link.w, 0, EV - 0.07), [{ c: S(link, 6.85, K0), w: 0.98, b: COURT + 1.2, t: COURT + 3.35, rows: 3 }, { c: S(link, 8.9, K0), w: 1.1, b: COURT + 1.2, t: COURT + 3.45, rise: 0.2, rows: 3 }, { c: S(link, 10.95, K0), w: 0.98, b: COURT + 1.2, t: COURT + 3.35, rows: 3 }])
    wall(Y, front, rect(0, front.w, 0, EV - 0.07), [13.75, 16.2, 18.65].map((x) => ({ c: S(front, x, K1), w: 1.0, b: COURT + 1.2, t: COURT + 3.35, rows: 3, top: 0.34 })))
    wall(Y, side, rect(0, side.w, 0, EV - 0.07), [{ c: side.w / 2, w: 1.0, b: COURT + 1.2, t: COURT + 3.35, rows: 3 }])
    wall(Y, end, rect(0, end.w, 0, EV - 0.07), [])
    if (hi) { for (const x of [7.5, 9.45, 11.9, 14.55, 16.9, 19.95]) lesene(Y, garden, S(garden, x, G0), 0.3, 3.6, 7.45); for (const x of [12.35, 14.97, 17.42, 19.9]) lesene(Y, front, S(front, x, K1), 0.4, COURT + 0.75, 7.45); for (const y of [-5.36, -2.6, 0.7, 4, 7]) lesene(Y, end, along(end, s * X1, y), 0.4, 3.78, 7.45) }
    if (hi) { for (const x of [7.1, 10.9]) grille(link, S(link, x, K0)); for (const x of [13.9, 18.5]) grille(front, S(front, x, K1)); grille(side, side.w / 2) }
    // plinth, string, cornice
    moulding(W, q, true, [[0.08, 0], [0.08, 0.98], [0, 1.02]], false, (i) => F[i] === garden)
    moulding(W, q, true, [[0.08, 0], [0.08, COURT + 0.66], [0, COURT + 0.7]], false, (i) => i !== inner && F[i] !== garden)
    moulding(W, q, true, hi ? [[0, 3.18], [0.09, 3.22], [0.09, 3.5], [0, 3.54]] : [[0, 3.18], [0.1, 3.36], [0, 3.54]], false, (i) => F[i] === garden)
    moulding(W, q, true, hi ? [[0, 7.46], [0.07, 7.5], [0.07, 7.62], [0.2, 7.76], [0.3, 7.92], [0.3, 8.02], [0, 8.04]] : [[0, 7.5], [0.42, 8.06]], false, only)
    // mansard: flared foot, steep lower slope, white lip, hipped upper slope
    const fix = (r: XY[]): XY[] => r.map(([x, y], i) => (i === inner || i === (inner + 1) % 6 ? [s * (XI), y] : [x, y])), R = (o: number) => fix(offset(q, o))
    skin(T, [...(hi ? [at(R(0.1), 8.0), at(R(0.42), 8.02)] : []), at(R(0.42), hi ? 8.14 : 8.06), ...(hi ? [at(R(-0.02), 8.5), at(R(-0.45), 9.6)] : [at(R(-0.05), 8.55)]), at(R(-IN), BR)], (i) => i === inner)
    moulding(W, R(-IN), true, hi ? [[0, BR - 0.12], [0.1, BR - 0.06], [0.16, BR + 0.06], [0.16, BR + 0.14], [-0.1, BR + 0.16]] : [[0, BR - 0.12], [0.16, BR + 0.12]], false, only)
    { const I = hi ? IN : IN - 0.16, z = BR + 0.12, a = s * (XI), b = s * (X1 - I), y0 = G0 + I, y1 = K0 - I, yp = K1 - I, c = s * (XP + I), m = s * (XP + X1) / 2, ry = (y0 + y1) / 2, hw = (X1 - XP) / 2 - I, sl = (RG - z) / ((y1 - y0) / 2), rz = z + hw * sl, xr = s * (X1 - I - (y1 - y0) / 2)
      const up = (...v: V3[]) => { const t = s > 0 ? v : [...v].reverse(); for (let i = 1; i < t.length - 1; i++) tri(T, t[0], t[i], t[i + 1]) }
      up([a, y0, z], [b, y0, z], [xr, ry, RG], [a, ry, RG])
      // where the front wing's ridge meets the back slope of the main range
      const jy = y1 - (rz - z) / sl, hy = yp - hw // ridge ends
      up([b, y0, z], [b, yp, z], [m, hy, rz], [m, jy, rz], [xr, ry, RG]); up([b, yp, z], [c, yp, z], [m, hy, rz]); up([c, yp, z], [c, y1, z], [m, jy, rz], [m, hy, rz]); up([c, y1, z], [a, y1, z], [a, ry, RG], [xr, ry, RG], [m, jy, rz])
      if (hi) { const hip = (p: V3, r: V3) => { const l = Math.hypot(r[0] - p[0], r[1] - p[1]), u = [(-(r[1] - p[1]) / l) * 0.09, ((r[0] - p[0]) / l) * 0.09], v = (e: V3, k: number, h: number): V3 => [e[0] + u[0] * k, e[1] + u[1] * k, e[2] + h]; T.loft([[v(p, -1, -0.05), v(p, 1, -0.05), v(p, 0, 0.1)], [v(r, -1, -0.05), v(r, 1, -0.05), v(r, 0, 0.1)]]) }; hip([b, y0, z], [xr, ry, RG]); hip([a, ry, RG], [xr, ry, RG]); hip([b, yp, z], [m, hy, rz]); hip([c, yp, z], [m, hy, rz]); hip([m, hy, rz], [m, jy, rz]) }
      for (const [x, y, h] of [[6.95, -1.6, 16.75], [14.4, -1.3, 16.9], [16.12, 1.9, 16.8]]) { const g = s * x; block(Y, g - 0.48, g + 0.48, y - 0.4, y + 0.4, 13.2, hi ? h : h + 0.13); if (hi) block(W, g - 0.6, g + 0.6, y - 0.52, y + 0.52, h, h + 0.13); if (hi) block(K, g - 0.52, g + 0.52, y - 0.44, y + 0.44, h + 0.13, h + 0.24) }
    }
    // dormers
    const dormer = (f: Facet, c: number, d: number) => {
      const o = segment(c, 1.26, 8.45, 10.42, 0.3, hi ? 6 : 2), g: Win = { c, w: 0.8, b: 8.74, t: 10.16, rise: 0.18, fr: 0.2, rows: 3 }
      if (!hi) { slab(W, f, o, d - 1.1, d); pane(G, f, rect(c - 0.4, c + 0.4, 8.74, 10.08), d, 0.065); return }
      const inn = shape(g), a: XY[] = o.slice(2).reverse(), h: XY[] = [[c - 0.82, a[0][1] - 0.04], ...a.map(([x, z]): XY => [c + (x - c) * 1.08, z + 0.06]), [c + 0.82, a[0][1] - 0.04]]
      plate(W, f, o, [inn], d); reveal(W, f, o, d - 1.1, o, d); reveal(W, f, inn, d, inn, d - 0.1); plate(G, f, inn, [], d - 0.1)
      bar(W, f, [c + 0.04, g.b], [c + 0.04, g.t - 0.01], 0.08, d - 0.1, d - 0.03, 'e'); for (const [z, w] of [[9.2, 0.04], [9.62, 0.08]]) bar(W, f, [c - 0.4, z], [c + 0.4, z], w, d - 0.1, d - 0.025, 'e')
      ribbon(W, f, h, 0.12, d - 0.9, d + 0.14, false); box(W, f, c - 0.72, c + 0.72, 8.38, 8.5, d + 0.1, d - 0.5); box(W, f, c - 0.1, c + 0.1, 10.14, 10.4, d + 0.07, d)
    }
    /** A round window in the upper slope: white ring on a splayed foot, four panes. */
    const eye = (f: Facet, c: number, d: number, z = 12.72) => {
      const n = hi ? 12 : 8, o: Contour = [[c - 0.66, z - 0.62], [c + 0.66, z - 0.62], [c + 0.6, z - 0.4], ...range(hi ? 9 : 6).map((i): XY => { const m = hi ? 8 : 5, a = -0.25 + ((Math.PI + 0.5) * i) / m; return [c + 0.58 * Math.cos(a), z + 0.58 * Math.sin(a)] }), [c - 0.6, z - 0.4]]
      if (!hi) { slab(W, f, o, d - 2.0, d); pane(G, f, rect(c - 0.28, c + 0.28, z - 0.28, z + 0.28), d, 0.065); return }
      const i = roundel(c, z, 0.35, n); plate(W, f, o, [i], d); reveal(W, f, o, d - 2.0, o, d); reveal(W, f, i, d, i, d - 0.15); plate(G, f, i, [], d - 0.15); ribbon(W, f, [...roundel(c, z, 0.44, n), roundel(c, z, 0.44, n)[0]], 0.09, d, d + 0.06)
      for (const a of [[-0.24, -0.24, 0.24, 0.24], [-0.24, 0.24, 0.24, -0.24]]) ribbon(W, f, [[c + a[0], z + a[1]], [c + a[2], z + a[3]]], 0.05, d - 0.15, d - 0.06, false, false)
    }
    for (const x of gx) dormer(garden, S(garden, x, G0), 0.14)
    for (const x of [8.6, 12.1, 15.65]) eye(garden, S(garden, x, G0), -1.55)
    for (const x of [6.85, 10.75]) dormer(link, S(link, x, K0), 0.14)
    eye(link, S(link, 8.85, K0), -1.55)
    for (const x of [13.8, 18.6]) dormer(front, S(front, x, K1), 0.14)
    eye(front, S(front, 16.15, K1), -1.55)
    dormer(end, along(end, s * X1, 2.0), 0.14); dormer(end, along(end, s * X1, -2.6), 0.14)
  }

  // ============================================================== the centre block
  const CE = 12.45
  {
    const q: XY[] = [[5.75, 4.47], [-5.75, 4.47], [-5.75, -6.2], [-5.72, -6.75], [-4.25, -8.2], [-3.7, -8.4], [3.7, -8.4], [4.25, -8.2], [5.72, -6.75], [5.75, -6.2]], F = walls(q, true)
    const court = F[0], bay = F[5], cm = court.w / 2, bm = bay.w / 2
    wall(Y, court, rect(0, court.w, 0, CE), [
      ...[-4, -2, 2, 3.95].map((x): Win => ({ c: cm + x, w: 1.0, b: COURT + 1.28, t: COURT + 3.48, rows: 3 })), { c: cm, w: 1.3, b: COURT + 0.3, t: COURT + 3.5, rise: 0.28, fr: 0.27, mat: 'door', top: 0.75 },
      ...[-4, -2, 0, 2, 3.95].map((x): Win => ({ c: cm + x, w: 1.0, b: COURT + 5.72, t: COURT + 8.0, rows: 3, top: x ? 0.42 : 0.6, under: !x }))])
    for (const x of [-4, -2, 2, 3.95]) if (hi) box(Y, court, cm + x - 0.65, cm + x + 0.65, COURT + 4.12, COURT + 5.1, 0.07)
    for (const x of [-5.45, -3, -1.1, 1.1, 2.98, 5.45]) lesene(Y, court, cm + x, Math.abs(x) < 2 ? 0.22 : 0.34, COURT + 0.75, CE - 0.7)
    if (hi) for (const x of [-4, -2, 2, 3.95]) grille(court, cm + x)
    block(W, -0.95, 0.95, 4.3, 4.95, 0, COURT + 0.28); block(W, -1.3, 1.3, 4.3, 5.3, 0, COURT + 0.13)
    const tall = (c: number, w: number, top: number): Win[] => [{ c, w, b: 8.0, t: 11.1, arch: true, fr: 0.24, cols: 4, rows: 5, top, under: true, rail: true }, { c, w, b: 3.95, t: 6.5, rise: 0.22, fr: 0.24, cols: 4, rows: 4, top: 0.34 }]
    wall(Y, bay, rect(0, bay.w, 0, CE), [-2.5, 0, 2.5].flatMap((x): Win[] => [...tall(bm + x, 1.42, x ? 0.5 : 0.66), x ? { c: bm + x, w: 1.38, b: 1.25, t: 2.66, rise: 0.3, fr: 0.24, cols: 4, rows: 3 } : { c: bm, w: 1.3, b: 0.42, t: 2.72, rise: 0.3, fr: 0.26, cols: 4, rows: 4, top: 0.36 }]))
    for (const i of [3, 7]) { const f = F[i]; wall(Y, f, rect(0, f.w, 0, CE), [...tall(f.w / 2, 1.3, 0.5), { c: f.w / 2, w: 1.25, b: 1.25, t: 2.66, rise: 0.28, fr: 0.24, cols: 4, rows: 3 }]) }
    for (const i of [1, 2, 4, 6, 8, 9]) plate(Y, F[i], rect(0, F[i].w, 0, CE))
    for (const x of [-1.25, 1.25, -3.6, 3.6]) { lesene(Y, bay, bm + x, 0.18, 3.6, 7.3); lesene(Y, bay, bm + x, 0.18, 7.9, 11.9) }
    const g = (i: number) => i >= 2 && i <= 8
    moulding(W, q, true, [[0.08, 0], [0.08, 0.98], [0, 1.02]], false, g); moulding(W, q, true, [[0.08, 0], [0.08, COURT + 0.66], [0, COURT + 0.7]], false, (i) => i === 0)
    moulding(W, q, true, hi ? [[0, 3.18], [0.09, 3.22], [0.09, 3.5], [0, 3.54]] : [[0, 3.18], [0.1, 3.36], [0, 3.54]], false, g)
    moulding(W, q, true, hi ? [[0, 11.86], [0.07, 11.9], [0.07, 12.02], [0.2, 12.16], [0.32, 12.32], [0.32, 12.42], [0, 12.44]] : [[0, 11.9], [0.44, CE]])
    // copper roof: a bell-shaped lower slope, a lip, a tent up to the tower
    const R = (o: number, z: number) => at(offset(q, o), z), tw: XY = [0, -1.95]
    skin(K, [...(hi ? [R(0.1, CE - 0.06), R(0.44, CE - 0.04)] : []), R(0.44, hi ? CE + 0.08 : CE), ...(hi ? [R(0.08, 12.85), R(-0.35, 13.7), R(-0.72, 14.8), R(-1.05, 16.3)] : [R(-0.25, 13.5), R(-1.05, 16.3)])])
    moulding(K, offset(q, -1.05), true, hi ? [[0, 16.2], [0.14, 16.28], [0.2, 16.4], [0.2, 16.5], [0, 16.54]] : [[0, 16.2], [0.2, 16.5]])
    const top = offset(q, hi ? -1.05 : -0.85), sq = top.map(([x, y]): XY => [Math.max(-1.75, Math.min(1.75, x * 1.2)), Math.max(tw[1] - 1.75, Math.min(tw[1] + 1.75, tw[1] + (y - tw[1]) * 1.2))])
    skin(K, [at(top, 16.5), ...(hi ? [at(top.map(([x, y], i): XY => [x * 0.55 + sq[i][0] * 0.45, y * 0.55 + sq[i][1] * 0.45]), 17.4)] : []), at(sq, 18.65)])
    if (hi) { // standing seams
      const B = offset(q, -1.05), lo = offset(q, 0.08), md = offset(q, -0.35), m2 = offset(q, -0.72)
      for (const i of [0, 5]) { const n = i ? 9 : 13; for (const k of range(n)) { const t = (k + 0.5) / n, P = (r: XY[], z: number): V3 => { const a = r[i], b = r[(i + 1) % 10]; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, z] }, o = i ? -1 : 1, v = [P(lo, 12.85), P(md, 13.7), P(m2, 14.8), P(B, 16.25)]; if (Math.abs(v[0][0]) < 2.6) continue; K.loft(v.map((p): V3[] => [[p[0] - 0.03 * o, p[1] - o * 0.03, p[2]], [p[0], p[1] + o * 0.07, p[2] + 0.03], [p[0] + 0.03 * o, p[1] - o * 0.03, p[2]]].reverse() as V3[])) } }
    }
    for (const [f, m, D] of [[court, cm, 0.22], [bay, bm, 0.12]] as [Facet, number, number][]) pediment(f, m, D)

    // ------------------------------------------------------------ tower
    const [tx, ty] = tw, h = 2.03, c = 0.4, oct = (r: number, k: number): XY[] => [[tx - r + k, ty - r], [tx + r - k, ty - r], [tx + r, ty - r + k], [tx + r, ty + r - k], [tx + r - k, ty + r], [tx - r + k, ty + r], [tx - r, ty + r - k], [tx - r, ty - r + k]], O = oct(h, c), TF = walls(O, true)
    TF.forEach((f, i) => {
      const m = f.w / 2
      if (i % 2) { plate(Y, f, rect(0, f.w, 18.3, 23.3)); return }
      const face = i === 0 || i === 4, w: Win = { c: m, w: 1.16, b: face ? 20.9 : 20.0, t: 22.2, arch: true, fr: 0.26 }
      if (!hi) { slab(W, f, shape(w, w.fr), 0, 0.06); pane(K, f, shape(w), 0.06, 0.065); plate(Y, f, rect(0, f.w, 18.3, 23.3)) }
      else {
        const inn = shape(w), out = shape(w, 0.26); plate(Y, f, rect(0, f.w, 18.3, 23.3), [shape(w, 0.02)]); plate(W, f, out, [inn], 0.1); reveal(W, f, out, 0, out, 0.1); reveal(W, f, inn, 0.1, inn, -0.3); plate(K, f, inn, [], -0.3)
        for (const k of range(face ? 6 : 9)) { const z = w.b + 0.1 + k * 0.2, q = z > 21.62 ? Math.sqrt(Math.max(0, 0.58 ** 2 - (z - 21.62) ** 2)) : 0.58; if (q > 0.12) bar(W, f, [m - q, z], [m + q, z], 0.07, -0.3, -0.16, 'e') }
        rocaille(f, m, 22.28, 1.5, 0.66, 0.16)
        for (const s of [-1, 1]) lesene(Y, f, m + s * 1.32, 0.42, 18.72, 22.95, 0.07)
      }
      if (face) { // clock in its shellwork frame
        const z = 19.98, half: XY[] = [[1.24, 18.92], [1.2, 19.2], [0.98, 19.5], [1.0, 20.05], [1.16, 20.42], [0.8, 20.5], [0.52, 20.78], [0, 20.9]], frame: Contour = [...half, ...half.slice(0, -1).reverse().map(([x, y]): XY => [-x, y])].map(([x, y]): XY => [m + x, y])
        slab(W, f, hi ? frame : [[m - 1.2, 18.92], [m + 1.2, 18.92], [m + 1.02, 20.45], [m, 20.9], [m - 1.02, 20.45]], 0, 0.2)
        if (hi) {
          const n = 20, o = roundel(m, z, 0.66, n), i2 = roundel(m, z, 0.58, n); plate(W, f, o, [i2], 0.28); reveal(W, f, o, 0.2, o, 0.28); reveal(W, f, i2, 0.28, i2, 0.2); slab(G, f, roundel(m, z, 0.3, 12), 0.2, 0.265)
          for (const k of range(12)) { const a = (k * Math.PI) / 6, u: XY = [Math.sin(a), Math.cos(a)], v: XY = [u[1] * 0.025, -u[0] * 0.025], P = (r: number, t: number): XY => [m + u[0] * r + v[0] * t, z + u[1] * r + v[1] * t]; slab(K, f, [P(0.38, 1), P(0.38, -1), P(0.54, -1), P(0.54, 1)], 0.2, 0.25) }
          for (const s of [-1, 1]) { ribbon(W, f, [[m + s * 1.14, 18.98], [m + s * 0.84, 19.1], [m + s * 0.8, 19.45], [m + s * 1.0, 19.42]], 0.11, 0.2, 0.3); ribbon(W, f, [[m + s * 0.78, 20.3], [m + s * 1.0, 20.26], [m + s * 1.04, 20.46]], 0.1, 0.2, 0.3) }
          rocaille(f, m, 20.78, 1.3, 0.36, 0.24)
        } else pane(G, f, roundel(m, z, 0.5, 8), 0.2, 0.065)
        for (const [l, a, w] of [[0.34, 200, 0.07], [0.5, 75, 0.055]]) { const q = (a * Math.PI) / 180, u: XY = [Math.sin(q), Math.cos(q)], v: XY = [u[1] * w / 2, -u[0] * w / 2], P = (r: number, t: number): XY => [m + u[0] * r + v[0] * t, z + u[1] * r + v[1] * t]; if (hi) slab(Y, f, [P(-0.12, 1), P(-0.12, -1), P(l, -1), P(l, 1)], 0.265, 0.39) }
      }
    })
    moulding(W, O, true, hi ? [[0, 18.5], [0.16, 18.6], [0.16, 18.78], [0, 18.9]] : [[0.16, 18.6], [0, 18.9]])
    moulding(W, O, true, hi ? [[0, 22.95], [0.08, 23.0], [0.08, 23.1], [0.24, 23.24], [0.34, 23.38], [0.34, 23.48], [0, 23.5]] : [[0, 22.95], [0.44, 23.5]])
    skin(K, [...(hi ? [at(oct(h + 0.1, c), 23.46), at(oct(h + 0.44, c + 0.1), 23.47), at(oct(h + 0.44, c + 0.1), 23.56)] : [at(offset(O, 0.44), 23.5)]), at(oct(h - 0.1, c), 23.72)]); { const r = oct(h - 0.1, c); plateFlat(K, r, 23.72) }
    turned(K, tx, ty, hi ? [[1.98, 23.7], [1.52, 24.0], [1.47, 24.14], [1.76, 24.5], [1.94, 25.0], [1.98, 25.45], [1.92, 25.95], [1.73, 26.45], [1.44, 26.9], [1.3, 27.12], [1.42, 27.16], [1.42, 27.26], [1.1, 27.45], [0.76, 27.95], [0.48, 28.6], [0.28, 29.3], [0.17, 30.1], [0.13, 30.9]] : [[1.5, 23.45], [1.95, 25.4], [1.3, 27.12], [1.42, 27.2], [0.6, 28.2], [0.15, 30.9]], hi ? 20 : 8, 1.15)
    for (const [x, y] of [[0, -1], [1, 0], [0, 1], [-1, 0]] as XY[]) { // round windows in the onion
      const f = walls([[tx + x * 1.98 + y, ty + y * 1.98 - x], [tx + x * 1.98 - y, ty + y * 1.98 + x]])[0], m = f.w / 2, z = 25.62, n = hi ? 12 : 8, o = roundel(m, z, 0.58, n), i = roundel(m, z, 0.34, n)
      if (!hi) { slab(W, f, o, -0.3, 0.05); pane(G, f, rect(m - 0.28, m + 0.28, z - 0.28, z + 0.28), 0.05, 0.065); continue }
      plate(W, f, o, [i], 0.1); reveal(W, f, o, -0.5, o, 0.1); reveal(W, f, i, 0.1, i, -0.06); plate(G, f, i, [], -0.06); ribbon(W, f, [[m - 0.7, z + 0.1], [m - 0.5, z + 0.5], [m, z + 0.7], [m + 0.5, z + 0.5], [m + 0.7, z + 0.1]], 0.12, -0.4, 0.2)
      for (const a of [[-0.24, -0.24, 0.24, 0.24], [-0.24, 0.24, 0.24, -0.24]]) ribbon(W, f, [[m + a[0], z + a[1]], [m + a[2], z + a[3]]], 0.05, -0.06, 0.03, false, false)
    }
    // gilded finial: collar, balls, vane, star
    turned(Y, tx, ty, hi ? [[0.12, 30.85], [0.3, 30.92], [0.3, 31.1], [0.1, 31.2], [0.07, 32.0], [0.16, 32.1], [0.07, 32.24], [0.08, 32.5], [0.28, 32.66], [0.3, 32.82], [0.14, 33.04], [0.05, 33.1], [0.05, 33.35], [0.12, 33.44], [0.04, 33.55], [0.03, 35.3], [0.02, 35.36]] : [[0.14, 30.85], [0.3, 31.0], [0.07, 31.2], [0.07, 32.5], [0.3, 32.75], [0.05, 33.1], [0.03, 35.5]], hi ? 8 : 4)
    { const f = walls([[tx - 1, ty], [tx + 1, ty]])[0], v: Contour = [[1.0, 33.95], [1.3, 33.82], [1.55, 33.92], [1.95, 33.72], [1.9, 34.1], [1.6, 34.28], [1.3, 34.2], [1.0, 34.35]]; slab(Y, f, v, -0.03, 0.03, true); slab(Y, f, range(hi ? 16 : 4).map((i): XY => { const a = (i * 2 * Math.PI) / (hi ? 16 : 4), r = hi && i % 2 ? 0.1 : 0.24; return [1 + r * Math.cos(a), 35.5 + r * Math.sin(a)] }), -0.04, 0.04, true); if (hi) ribbon(Y, f, [[0.28, 34.25], [0.6, 34.3], [0.75, 34.05], [1.0, 34.1]], 0.06, -0.03, 0.03, true) }
  }
  /** The white gable of each front: shell cartouche, a dolphin at either end, an urn on top. */
  function pediment(f: Facet, m: number, D: number) {
    const half: XY[] = [[2.5, 13.05], [2.38, 13.9], [1.75, 14.42], [1.15, 14.95], [0.5, 15.22], [0, 15.3]], M = (k: number) => ([x, z]: XY): XY => [m + k * x, z], A: Contour = [...(hi ? half : [half[0], half[1], half[3], half[5]]).map(M(1)), ...(hi ? half : [half[0], half[1], half[3]]).filter(([x]) => x).map(M(-1)).reverse()]
    box(W, f, m - 4.1, m + 4.1, CE - 0.05, 13.08, D, -0.9); 
    slab(W, f, A, D - 1.9, D - 0.06)
    for (const k of [-1, 1]) {
      const fish: XY[] = hi ? [[3.95, 13.08], [4.02, 13.3], [3.8, 13.5], [3.45, 13.42], [3.1, 13.55], [2.98, 14.0], [3.12, 14.38], [2.84, 14.42], [2.6, 14.2], [2.62, 13.6], [2.9, 13.12]] : [[3.95, 13.08], [3.95, 13.5], [3.1, 13.6], [3.0, 14.4], [2.6, 14.2], [2.6, 13.08]]
      slab(W, f, fish.map(M(k)), D - 0.5, D - 0.02, hi)
    }
    if (hi) {
      const ring = (a: number, b: number, n: number, w = 0): XY[] => range(n + 1).map((i) => { const t = (i * 2 * Math.PI) / n, r = 1 + (i % 2 ? w : -w); return [m + a * r * Math.cos(t), 14.05 + b * r * Math.sin(t)] })
      ribbon(W, f, [...half.map(M(1)), ...half.slice(0, -1).map(M(-1)).reverse()], 0.14, D - 0.06, D + 0.08)
      ribbon(W, f, ring(0.78, 0.5, 16), 0.15, D - 0.06, D + 0.2); ribbon(W, f, ring(1.12, 0.78, 20, 0.08), 0.2, D - 0.06, D + 0.1)
      for (const k of [-1, 1]) { ribbon(W, f, [[1.25, 13.3], [1.6, 13.45], [1.75, 13.8], [1.55, 14.05], [1.38, 13.85]].map(([x, z]): XY => [m + k * x, z]), 0.18, D - 0.06, D + 0.14); ribbon(W, f, [[1.9, 13.25], [2.15, 13.5], [2.1, 13.8]].map(([x, z]): XY => [m + k * x, z]), 0.16, D - 0.06, D + 0.12); ribbon(W, f, range(9).map((i): XY => { const t = (i * 2 * Math.PI) / 8; return [m + k * (3.82 + 0.2 * Math.cos(t)), 13.42 + 0.24 * Math.sin(t)] }), 0.13, D - 0.4, D + 0.1); ribbon(W, f, [[2.72, 13.2], [2.8, 13.6], [2.84, 14.1], [2.72, 14.36]].map(([x, z]): XY => [m + k * x, z]), 0.16, D - 0.06, D + 0.1); ribbon(W, f, [[2.95, 13.25], [3.3, 13.3], [3.6, 13.24]].map(([x, z]): XY => [m + k * x, z]), 0.16, D - 0.06, D + 0.1) }
      rocaille(f, m, 14.68, 1.7, 0.55, D + 0.1); rocaille(f, m, 13.5, 1.4, 0.42, D + 0.1, true)
    }
    const u = f.at(m, 15.2, D - 0.42), pr: XY[] = hi ? [[0.3, 15.1], [0.3, 15.35], [0.16, 15.42], [0.13, 15.75], [0.2, 15.9], [0.42, 16.2], [0.46, 16.42], [0.3, 16.5], [0.36, 16.6], [0.2, 16.8], [0.16, 17.0], [0.05, 17.12]] : [[0.28, 15.1], [0.15, 15.5], [0.45, 16.35], [0.05, 17.1]]
    turned(W, u[0], u[1], pr, hi ? 8 : 4)
  }
  /** A level outline closed upwards. */
  function plateFlat(p: Part, r: XY[], z: number) { for (let i = 1; i < r.length - 1; i++) tri(p, [...r[0], z], [...r[i], z], [...r[i + 1], z]) }

  // ============================================================== the garden wings
  const GE = 4.1, BE = 4.35, WR = 5.72
  const wings = [
    { s: 1, link: -5.8, c0: [26.2, -5.8] as XY, c1: [28.85, -8.3] as XY, end: [36.35, -51.9] as XY, back: [[40.85, -51.4], [34.0, -12.6], [33.3, -8.2], [31.8, 0.1]] as XY[], groups: [29.9, 44.4], pitch: 2.85, first: 9.95, last: 49.8 },
    { s: -1, link: -5.85, c0: [26.95, -5.85] as XY, c1: [29.55, -8.45] as XY, end: [32.75, -39.6] as XY, back: [[37.75, -39.1], [35.8, -21.6], [34.4, -9.4], [31.8, -0.1]] as XY[], groups: [16.2, 29.5], pitch: 2.66, first: 10.9, last: 35 },
  ]
  for (const w of wings) {
    const { s } = w, B = w.back[3], P: XY[] = [[X1, w.link], w.c0, w.c1, w.end, ...w.back, [X1, B[1]]], q = s > 0 ? P : P.map(([x, y]): XY => [-x, y]).reverse(), F = walls(q, true), mx = ([x, y]: XY): XY => [s * x, y]
    const face = (a: XY, b: XY) => { const u = mx(a), v = mx(b); return F.find((f) => { const p = f.at(0, 0, 0), e = f.at(f.w, 0, 0), d = (i: V3, j: XY) => Math.hypot(i[0] - j[0], i[1] - j[1]) < 0.01; return (d(p, u) && d(e, v)) || (d(p, v) && d(e, u)) })! }
    const L = face(P[0], P[1]), N = face(P[1], P[2]), A = face(P[2], P[3]), gar = [L, N, A]
    const door = (c: number, wd = 1.14, t = 3.02): Win => ({ c, w: wd, b: 0.04, t, arch: true, fr: 0.24, cols: 2, rows: 5 })
    const LL = w.c0[0] - X1, ls = range(3).map((k) => door(along(L, s * (X1 + 1.25 + (k * (LL - 2.3)) / 2), w.link), 1.1)).map((o) => ({ ...o, rows: s < 0 ? 4 : 5 }))
    wall(C, L, rect(0, L.w, 0, GE), ls); wall(C, N, rect(0, N.w, 0, GE), [door(N.w / 2, 1.5, 3.15)])
    const A0 = mx(P[2]), ax = (d: number) => along(A, A0[0] + ((mx(P[3])[0] - A0[0]) * (d + P[2][1])) / (-(P[3][1] - P[2][1])), -d), ds: number[] = []; for (let d = w.first; d < w.last; d += w.pitch) ds.push(d)
    wall(C, A, rect(0, A.w, 0, GE), ds.map((d) => door(ax(d))))
    F.forEach((f) => { if (!gar.includes(f) && Math.abs(f.at(0, 0, 0)[0]) + Math.abs(f.at(f.w, 0, 0)[0]) > 2 * X1 + 0.1) plate(C, f, rect(0, f.w, 0, BE)) })
    const isG = (i: number) => gar.includes(F[i]), isB = (i: number) => !isG(i) && Math.abs(F[i].at(0, 0, 0)[0]) + Math.abs(F[i].at(F[i].w, 0, 0)[0]) > 2 * X1 + 0.1
    moulding(W, q, true, hi ? [[0, 3.66], [0.06, 3.7], [0.06, 3.82], [0.22, 3.98], [0.22, 4.08], [0, 4.1]] : [[0, 3.7], [0.22, 4.02], [0, 4.1]], false, isG)
    if (hi) { moulding(W, q, true, [[0, 4.1], [0.16, 4.24], [0.16, 4.34], [0, 4.36]], false, isB) }
    // roof: garden slope, back slope, a closed eaves edge
    { const n = P.length, idx = (i: number) => (s > 0 ? i : n - 1 - i), O = offset(q, 0.3), e = (i: number, z: number): V3 => [...O[idx(i)], z]
      const gz = GE + 0.1, bz = BE + 0.1, hx = s * X1
      const r0: V3 = [hx, (w.link + B[1]) / 2, WR], b1 = mx(P[P.length - 2]), c1 = mx(P[2]), r1: V3 = [(mx(P[1])[0] + c1[0]) / 2 * 0.5 + b1[0] * 0.5, (w.c0[1] + w.c1[1]) / 4 + B[1] / 2, WR], e3 = mx(P[3]), e4 = mx(P[4]), r3: V3 = [(e3[0] + e4[0]) / 2, (e3[1] + e4[1]) / 2, WR]
      const t = (...v: V3[]) => { const u = s > 0 ? v : [...v].reverse(); for (let i = 1; i < u.length - 1; i++) tri(T, u[0], u[i], u[i + 1]) }
      const g0: V3 = [hx, e(1, 0)[1], gz], b0: V3 = [hx, B[1] + 0.3, bz], k7 = e(n - 2, bz)
      t(g0, e(1, gz), r1, r0); t(e(1, gz), e(2, gz), r1); t(e(2, gz), e(3, gz), r3, r1)
      const bk = range(n - 5).map((i) => e(4 + i, bz)); t(r3, bk[0], ...[] as V3[], bk[1], r1); for (const i of range(bk.length - 2)) t(r1, bk[i + 1], bk[i + 2]); t(r1, k7, b0, r0)
      for (const [a, b] of [[g0, e(1, gz)], [e(1, gz), e(2, gz)], [e(2, gz), e(3, gz)], ...range(bk.length - 1).map((i) => [bk[i], bk[i + 1]]), [k7, b0]] as [V3, V3][]) { const dn = (v: V3, h: number): V3 => [v[0], v[1], v[2] - h]; t(dn(a, 0.1), dn(b, 0.1), b, a); const inn = (v: V3): V3 => { let best: V3 = v, D = 9; for (const x of q) { const d = Math.hypot(x[0] - v[0], x[1] - v[1]); if (d < D) { D = d; best = [x[0], x[1], v[2] - 0.12] } } return D > 1 ? dn(v, 0.12) : best }; t(inn(a), inn(b), dn(b, 0.1), dn(a, 0.1)) }
      if (hi) for (const [a, b] of [[r0, r1], [r1, r3]] as [V3, V3][]) { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(-(b[1] - a[1]) / l) * 0.1, ((b[0] - a[0]) / l) * 0.1], v = (p: V3, k: number, h: number): V3 => [p[0] + u[0] * k, p[1] + u[1] * k, p[2] + h]; T.loft([[v(a, -1, -0.06), v(a, 1, -0.06), v(a, 0, 0.1)], [v(b, -1, -0.06), v(b, 1, -0.06), v(b, 0, 0.1)]]) }
    }
    // shell cartouches between two putti, over the corner and over two groups of three windows
    const crest = (f: Facet, c: number, hw: number) => {
      const D = 0.42, z0 = GE - 0.02, z1 = 4.52
      box(W, f, c - hw, c + hw, z0, z1, D, -0.5); 
      const half: XY[] = hi ? [[1.38, 0], [1.34, 0.2], [1.1, 0.32], [1.14, 0.72], [0.98, 0.86], [0.92, 1.12], [0.74, 1.36], [0.68, 1.56], [0.46, 1.52], [0.32, 1.72], [0.16, 1.6], [0, 1.8]] : [[1.38, 0], [1.05, 0.4], [0.92, 1.1], [0.4, 1.65], [0, 1.78]], P = (q: XY[], k = 1): XY[] => q.map(([x, z]) => [c + k * x, z1 + z]), M: Contour = [...P(half), ...P(half.slice(0, -1).reverse(), -1)]
      slab(W, f, M, -0.26, 0.04, true)
      if (hi) {
        const heart: XY[] = [[0, 1.02], [0.26, 1.12], [0.5, 0.96], [0.53, 0.68], [0.36, 0.4], [0, 0.2]]
        ribbon(W, f, [...P(heart), ...P(heart.slice(0, -1).reverse(), -1)], 0.08, 0.04, 0.18)
        for (const k of [-1, 1]) {
          ribbon(W, f, P([[0.2, 1.14], [0.42, 1.34], [0.68, 1.24], [0.86, 0.94], [0.84, 0.54], [0.66, 0.26], [0.46, 0.26]], k), 0.13, 0.04, 0.22)
          ribbon(W, f, P([[0.08, 1.22], [0.24, 1.42], [0.1, 1.68]], k), 0.1, 0.04, 0.2); ribbon(W, f, P([[1.3, 0.1], [0.98, 0.18], [0.74, 0.08]], k), 0.12, 0.04, 0.16)
          ribbon(W, f, P([[1.0, 0.34], [1.06, 0.6]], k), 0.14, 0.04, 0.16); for (const t of [0.52, 0.72, 0.92]) ribbon(W, f, P([[0.58, t * 0.9 + 0.08], [0.76, t]], k), 0.05, 0.04, 0.1)
        }
        slab(W, f, P([[0, 0.72], [-0.2, 0.86], [-0.1, 0.66], [-0.22, 0.5], [0, 0.56], [0.22, 0.5], [0.1, 0.66], [0.2, 0.86]].reverse() as XY[]), 0.04, 0.1)
        slab(W, f, P([[-0.28, 0.16], [-0.3, -0.06], [-0.12, -0.3], [0, -0.4], [0.16, -0.28], [0.32, -0.04], [0.26, 0.16]]), 0.04, D + 0.08)
      }
      for (const k of [-1, 1]) putto(f, c + k * (hw - 0.22), z1, k)
    }
    crest(N, N.w / 2, N.w / 2); for (const g of w.groups) { crest(A, ax(g), w.pitch + 0.9); if (hi) for (const k of [-1, 1]) box(C, A, ax(g) + k * (w.pitch * 1.5) - 0.2, ax(g) + k * (w.pitch * 1.5) + 0.2, 0, 3.66, 0.06) }

    // ------------------------------------------------------------ pavilion at the end
    const a = mx(w.end), b = mx(w.back[0]), u: XY = [(b[0] - a[0]) / Math.hypot(b[0] - a[0], b[1] - a[1]), (b[1] - a[1]) / Math.hypot(b[0] - a[0], b[1] - a[1])], v: XY = s > 0 ? [u[1], -u[0]] : [-u[1], u[0]], PW = Math.hypot(b[0] - a[0], b[1] - a[1]), at2 = (i: number, j: number): XY => [a[0] + u[0] * i + v[0] * j, a[1] + u[1] * i + v[1] * j], PL = 5.0, t0 = -0.37, t1 = PW + 0.08
    const pq0: XY[] = [at2(t0, -0.05), at2(t0, PL), at2(t1, PL), at2(t1, -0.05)], pq = orient(pq0) as XY[], PF = walls(pq, true), ce = at2(PW / 2, PL / 2)
    const PM = s > 0 ? Y : C
    PF.forEach((f) => {
      const n = f.n(0), south = n[0] * v[0] + n[1] * v[1] > 0.9, gard = n[0] * u[0] + n[1] * u[1] < -0.9, os: Win[] = south ? [-1.25, 1.25].map((k) => ({ c: f.w / 2 + k, w: 1.0, b: 1.45, t: 3.3, rows: 3 })) : gard ? [{ c: f.w / 2, w: 1.1, b: 0.04, t: 3.1, arch: true, fr: 0.24, rows: 5 }] : []
      wall(PM, f, rect(0, f.w, 0, 4.6), os)
      if (hi && south) for (const o of os) { for (const k of range(5)) { const x = o.c - 0.6 + k * 0.3; bar(K, f, [x + 0.02, 1.3], [x + 0.02, 3.5], 0.04, 0.16, 0.2) } for (const z of [1.3, 1.85, 2.4, 2.95, 3.46]) bar(K, f, [o.c - 0.66, z], [o.c + 0.66, z], 0.04, 0.17, 0.21); box(PM, f, o.c - 0.6, o.c + 0.6, 3.68, 4.1, 0.05) }
      if (hi) for (const k of [0.2, f.w - 0.2]) lesene(PM, f, k, 0.3, 0.8, 4.15)
    })
    moulding(W, pq, true, [[0.07, 0], [0.07, 0.72], [0, 0.76]]); moulding(W, pq, true, hi ? [[0, 4.18], [0.07, 4.22], [0.07, 4.34], [0.24, 4.5], [0.24, 4.6], [0, 4.62]] : [[0, 4.2], [0.33, 4.62]])
    const sc = (k: number, z: number): V3[] => pq.map(([x, y]) => [ce[0] + (x - ce[0]) * k, ce[1] + (y - ce[1]) * k, z])
    skin(K, [...(hi ? [sc(1.04, 4.56), sc(1.13, 4.57), sc(1.13, 4.68)] : [at(offset(pq, 0.33), 4.62)]), ...(hi ? [sc(1.06, 4.95), sc(0.96, 5.4), sc(0.8, 5.85), sc(0.6, 6.16), sc(0.36, 6.36)] : [sc(1.0, 5.3), sc(0.36, 6.36)])]); { const r = sc(0.36, 6.36); quad(K, r[0], r[1], r[2], r[3]) }
    // open lantern on eight posts, an onion with its gilded ball
    const ring = (r: number): XY[] => range(8).map((i) => { const t = ((i + 0.5) * Math.PI) / 4; return [ce[0] + r * Math.cos(t), ce[1] + r * Math.sin(t)] })
    moulding(W, ring(0.62), true, hi ? [[0, 6.3], [0.16, 6.32], [0.16, 6.5], [0, 6.52]] : [[0.1, 6.28], [0, 6.52]]); plateFlat(W, ring(0.63), 6.5)
    for (const [i, [x, y]] of ring(0.62).entries()) { if (!hi && i % 2) continue; const r = hi ? 0.075 : 0.12; block(W, x - r, x + r, y - r, y + r, 6.45, 7.9) }
    moulding(W, ring(0.66), true, hi ? [[-0.16, 7.8], [0.06, 7.8], [0.06, 7.96], [0.2, 8.06], [0.2, 8.16], [-0.1, 8.18]] : [[-0.16, 7.8], [0.17, 8.14]]); plateDown(W, ring(0.52), 7.86)
    turned(K, ce[0], ce[1], hi ? [[0.92, 8.13], [0.72, 8.3], [0.64, 8.5], [0.8, 8.8], [0.86, 9.15], [0.74, 9.6], [0.44, 10.05], [0.22, 10.5], [0.1, 11.1], [0.07, 11.5]] : [[0.85, 8.14], [0.62, 8.4], [0.86, 9.15], [0.3, 10.3], [0.07, 11.5]], hi ? 12 : 8)
    turned(Y, ce[0], ce[1], hi ? [[0.05, 11.45], [0.14, 11.52], [0.19, 11.65], [0.14, 11.78], [0.04, 11.84], [0.03, 12.2], [0.09, 12.28], [0.02, 12.6]] : [[0.06, 11.4], [0.19, 11.65], [0.02, 12.5]], hi ? 8 : 4)
  }
  /** A naked child a metre tall on its block: legs apart, one arm on the hip, the other holding its cloth, a round head. */
  function putto(f: Facet, c: number, z: number, k: number) {
    const o = -0.1, at3 = (x: number, y: number, h: number): V3 => f.at(c + k * x, z + h, o + y)
    if (!hi) { slab(W, f, [[c - 0.19, z], [c + 0.19, z], [c + 0.09, z + 1.05], [c - 0.09, z + 1.05]], -0.24, 0.05, true); return }
    const body = (r: [number, number, number, number, number][], n: number) => { const R = r.map(([x, y, h, a, b]) => range(n).map((i): V3 => { const t = (i * 2 * Math.PI) / n; return f.at(c + k * x + a * Math.cos(t), z + h, o + y - b * Math.sin(t)) })); W.loft(R); W.cap(R[0], false); W.cap(R[R.length - 1], true) }
    box(W, f, c - 0.2, c + 0.2, z - 0.02, z + 0.1, 0.1, -0.3); 
    limb(W, at3(-0.08, 0, 0.46), at3(-0.1, 0.02, 0.08), 0.085, 0.05, 5); limb(W, at3(0.07, 0, 0.46), at3(0.06, 0.08, 0.27), 0.085, 0.065, 5); limb(W, at3(0.06, 0.08, 0.28), at3(0.12, 0, 0.08), 0.06, 0.045, 5)
    body([[0, 0, 0.4, 0.13, 0.1], [0, 0.02, 0.52, 0.145, 0.125], [0, 0, 0.66, 0.12, 0.09], [0, 0, 0.74, 0.14, 0.08], [0, 0, 0.79, 0.05, 0.05], [0, 0.01, 0.82, 0.05, 0.05], [0, 0.015, 0.87, 0.1, 0.105], [0, 0.01, 0.96, 0.115, 0.115], [0, 0, 1.04, 0.06, 0.06]], 7)
    limb(W, at3(0.12, 0, 0.73), at3(0.24, -0.02, 0.56), 0.05, 0.042, 4); limb(W, at3(0.24, -0.02, 0.57), at3(0.12, 0.08, 0.47), 0.042, 0.035, 4)
    limb(W, at3(-0.12, 0, 0.73), at3(-0.2, 0.02, 0.55), 0.05, 0.042, 4); limb(W, at3(-0.2, 0.02, 0.56), at3(-0.08, 0.14, 0.45), 0.042, 0.035, 4)
    slab(W, f, [[c - 0.16, z + 0.08], [c + 0.16, z + 0.08], [c + 0.19, z + 0.4], [c + 0.13, z + 0.5], [c - 0.13, z + 0.5], [c - 0.2, z + 0.36]], o - 0.14, o - 0.04, true)
  }
  function plateDown(p: Part, r: XY[], z: number) { for (let i = 1; i < r.length - 1; i++) tri(p, [...r[0], z], [...r[i + 1], z], [...r[i], z]) }

  const all = [Y, C, W, T, K, G]
  for (const p of all) for (let i = 1; i < p.pos.length; i += 3) if (p.pos[i] > 0.05) p.pos[i] += LIFT
  return { Y, C, W, T, K, G }
}

// ---------------------------------------------------------------- colours, from photos
const parts = (g: ReturnType<typeof build>) => [
  { part: g.Y, material: finish('leipzig-gohlis-yellow', 0xf0da9c) },
  { part: g.C, material: finish('leipzig-gohlis-cream', 0xefe6cd) },
  { part: g.W, material: finish('leipzig-gohlis-white', 0xf3f1ea) },
  { part: g.T, material: finish('leipzig-gohlis-tile', 0xb0563f) },
  { part: g.K, material: finish('leipzig-gohlis-copper', 0x52534a) },
  { part: g.G, material: { ...PALETTE.window, color: 0x4b5a66 } },
]
if (import.meta.main) {
  // DRAFT=1 skips the hidden-triangle and closing steps, ONLY=low|detail builds one file
  const { ONLY: only, DRAFT: draft } = process.env
  for (const [hi, file, maxTris, maxBytes] of [[false, 'leipzig-gohliser-schloesschen.glb', 6495, 255e3], [true, 'leipzig-gohliser-schloesschen.detail.glb', 39500, 1.56e6]] as const) {
    if (only && (only === 'low') === hi) continue
    const g = build(hi), ps = parts(g), n = () => ps.reduce((a, p) => a + p.part.triangles, 0), size = () => writeGlb('Gohliser Schlösschen', ps, { license: 'CC0-1.0' }), t = n(), gone = draft ? 0 : cullHidden(ps, hi ? 0.12 : 0.15), t0 = n(), b0 = size().length
    if (!draft) closeUp(ps, roomFor(t0, maxTris, b0, maxBytes))
    const glb = size(); await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
    console.log(file, n(), 'triangles (', t, 'drawn,', gone, 'hidden,', t0, 'before closing )', (glb.length / 1000).toFixed(0), 'kB of', (b0 / 1000).toFixed(0), ps.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
