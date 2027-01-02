/**
 * Grassimuseum, Leipzig (1925-1929, Carl William Zweck and Hans Voigt, overall planning Hubert Ritter): the museum
 * complex at Johannisplatz. Two hipped head pavilions and a porphyry arcade with the gilt name close a front court;
 * behind it four tall ranges surround the great court, with a portico of six piers under a dark cupola and its
 * folded, gilt-edged crown ("pineapple"), a stair hall with tall strips of glass by Josef Albers and two stair turrets; lower
 * wings run along Taeubchenweg and Prager Strasse. Salmon roughcast, Rochlitz porphyry, standing-seam roofs.
 *
 * Frame: x runs from the front towards the old cemetery, y to the left as seen from Johannisplatz (bearing 21.6), z up.
 * y = 0 of the GLB is the lowest ground under the plan, in the yard at Taeubchenweg. The courts lie higher, so every height
 * over the court is raised by LIFT = 2.6 m, and all walls run down to 0. In the south the ground covers the plinth;
 * basement windows are left out there.
 *
 * Sources
 * - Plan: OpenStreetMap relation/4746 (ODbL), https://www.openstreetmap.org/relation/4746
 * - DOM1, DGM1, LoD2 and DOP20: GeoSN, DL-DE-BY-2.0, https://www.geodaten.sachsen.de/
 * - History: https://de.wikipedia.org/wiki/Grassimuseum (CC BY-SA 4.0)
 * Photos:
 * - J40 915 Johannisplatz, Grassimuseum, Falk2, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:J40_915_Johannisplatz,_Grassimuseum.jpg
 * - J40 916 Johannisplatz, Grassimuseum, Falk2, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:J40_916_Johannisplatz,_Grassimuseum.jpg
 * - J40 917 Grassimuseum, Eingangsbau, Falk2, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:J40_917_Grassimuseum,_Eingangsbau.jpg
 * - Außenansicht vom Grassimuseum, Esther Hoyer, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Au%C3%9Fenansicht_vom_Grassimuseum.jpg
 * - Leipzig - Grassimuseum 01 ies, Frank Vincentz, CC BY-SA 3.0
 *   https://commons.wikimedia.org/wiki/File:Leipzig_-_Grassimuseum_01_ies.jpg
 * - Leipzig - Grassimuseum 02 ies, Frank Vincentz, CC BY-SA 3.0
 *   https://commons.wikimedia.org/wiki/File:Leipzig_-_Grassimuseum_02_ies.jpg
 * - Leipzig - Grassimuseum 04 ies, Frank Vincentz, CC BY-SA 3.0
 *   https://commons.wikimedia.org/wiki/File:Leipzig_-_Grassimuseum_04_ies.jpg
 * - Leipzig - Grassimuseum 06 ies, Frank Vincentz, CC BY-SA 3.0
 *   https://commons.wikimedia.org/wiki/File:Leipzig_-_Grassimuseum_06_ies.jpg
 * - Leipzig - Grassimuseum 08 ies, Frank Vincentz, CC BY-SA 3.0
 *   https://commons.wikimedia.org/wiki/File:Leipzig_-_Grassimuseum_08_ies.jpg
 * - Leipzig - Grassimuseum 10 ies, Frank Vincentz, CC BY-SA 3.0
 *   https://commons.wikimedia.org/wiki/File:Leipzig_-_Grassimuseum_10_ies.jpg
 * - Leipzig - Grassimuseum 12 ies, Frank Vincentz, CC BY-SA 3.0
 *   https://commons.wikimedia.org/wiki/File:Leipzig_-_Grassimuseum_12_ies.jpg
 * - Leipzig - Grassimuseum 13 ies, Frank Vincentz, CC BY-SA 3.0
 *   https://commons.wikimedia.org/wiki/File:Leipzig_-_Grassimuseum_13_ies.jpg
 * - Leipzig - Grassimuseum 18 ies, Frank Vincentz, CC BY-SA 3.0
 *   https://commons.wikimedia.org/wiki/File:Leipzig_-_Grassimuseum_18_ies.jpg
 * - Leipzig - Grassimuseum 19 ies, Frank Vincentz, CC BY-SA 3.0
 *   https://commons.wikimedia.org/wiki/File:Leipzig_-_Grassimuseum_19_ies.jpg
 * - Leipzig - Täubchenweg + Grassimuseum 01 ies, Frank Vincentz, CC BY-SA 3.0
 *   https://commons.wikimedia.org/wiki/File:Leipzig_-_T%C3%A4ubchenweg_%2B_Grassimuseum_01_ies.jpg
 * - Leipzig - Täubchenweg + Grassimuseum 02 ies, Frank Vincentz, CC BY-SA 3.0
 *   https://commons.wikimedia.org/wiki/File:Leipzig_-_T%C3%A4ubchenweg_%2B_Grassimuseum_02_ies.jpg
 * - Leipzig - Johannisplatz + Grassimuseum 01 ies, Frank Vincentz, CC BY-SA 3.0
 *   https://commons.wikimedia.org/wiki/File:Leipzig_-_Johannisplatz_%2B_Grassimuseum_01_ies.jpg
 * - Grassimuseum 01, Derbrauni, CC BY 4.0
 *   https://commons.wikimedia.org/wiki/File:Grassimuseum_01.jpg
 * - Johannisplatz 5; 7; 9; 11-2.Leipzig, Freddo213, CC BY 4.0
 *   https://commons.wikimedia.org/wiki/File:Johannisplatz_5%3B_7%3B_9%3B_11-2.Leipzig.jpg
 * - Johannisplatz 5; 7; 9; 11-3.Leipzig, Freddo213, CC BY 4.0
 *   https://commons.wikimedia.org/wiki/File:Johannisplatz_5%3B_7%3B_9%3B_11-3.Leipzig.jpg
 * - Johannisplatz 5; 7; 9; 11-4.Leipzig, Freddo213, CC BY 4.0
 *   https://commons.wikimedia.org/wiki/File:Johannisplatz_5%3B_7%3B_9%3B_11-4.Leipzig.jpg
 * - Grassimuseum, 03, sailko, CC BY-SA 3.0
 *   https://commons.wikimedia.org/wiki/File:Grassimuseum,_03.JPG
 * - Rabensteinplatz Leipzig 2017 010, Don-kun, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Rabensteinplatz_Leipzig_2017_010.jpg
 * - Leipzig jm5734, joergens.mi, CC BY-SA 3.0
 *   https://commons.wikimedia.org/wiki/File:Leipzig_jm5734.jpg
 * - Leipzig jm5774, joergens.mi, CC BY-SA 3.0
 *   https://commons.wikimedia.org/wiki/File:Leipzig_jm5774.jpg
 * - Leipzig 22 50 12 439000.jpeg, Robot8A, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Leipzig_22_50_12_439000.jpeg
 * - StadtAL 0522 BA 13207, Eberhard Mai, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:StadtAL_0522_BA_13207.jpg
 * - 2026-05-Leipzig-Grassi-Museum-zur-Nacht-der-Museen, Oliver Kloss, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:2026-05-Leipzig-Grassi-Museum-zur-Nacht-der-Museen.jpg
 * - Grassimuseum am Abend, Gunter Binsack, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Grassimuseum_am_Abend.jpg
 * - Leipzig-Grassimuseum-Innenhof-Ostseite-IMG 2704-7x5B-360x180G-PanoS-27-04-2024, Joachim Köhler, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Leipzig-Grassimuseum-Innenhof-Ostseite-IMG_2704-7x5B-360x180G-PanoS-27-04-2024.jpg
 * - Leipzig-Grassimuseum-Innenhof-Ostseite-IMG 3292-8x3B-360x180G-PanoS-20-04-2025, Joachim Köhler, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Leipzig-Grassimuseum-Innenhof-Ostseite-IMG_3292-8x3B-360x180G-PanoS-20-04-2025.jpg
 * - Leipzig-Grassimuseum-Innenhof-Westseite-IMG 2434-9x5B-360x180G-PanoS-27-04-2024, Joachim Köhler, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Leipzig-Grassimuseum-Innenhof-Westseite-IMG_2434-9x5B-360x180G-PanoS-27-04-2024.jpg
 *
 * Measured: plan (OSM); eaves, ridges and terraces (surface model); spacing of piers and dormers (orthophoto: 3.22, 3.07 and
 * 3.3 m); windows, bands, portals, stair hall and crown on photos scaled to those heights. No height is published; the surface
 * model smooths the crown to 32.0 m over its zero, 27.8 m over the court, and the photos give 28.7 m.
 * Estimated: number of windows along the two outer wings and the sides of the front wings (by the bay of 3.27 m), depth of
 * recesses, the low terraces beside the stair hall, the Albers pattern (a plain chequer of pale panes).
 * Not photographed, drawn by analogy: the Prager Strasse wing, the two closed side yards, the outer side of the right
 * front wing. Passages are drawn dark inside, as they look in the photos; the cream fields and the doors in them are left out.
 * Also left out: toothed course under the friezes, downpipes, lamps, benches, flags, plaques, the delivery yard's ramp.
 * In the low model the windows of yards and side walls have no white frame, and the lower row in the closed yards is missing.
 * Bare metal: the crown's gilt edges and the letters over the arcade, which shine in "Leipzig - Grassimuseum 13" and
 * "Grassimuseum 01". Night: cupola and crown are floodlit ("Grassimuseum am Abend"); the lit front is not drawn.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { closeUp, roomFor } from './close-backs'
import { Pen, strokes, type Pt } from './lettering'
import { cullHidden, fill, moulding, plate, quad, rect, ribbon, tri, walls, type Contour, type Facet, type XY } from './leipzig-thomaskirche'

const LIFT = 2.6, h = (z: number) => z + LIFT
const BOT = 0.02 // where openings that stand on the ground start: just over the model's floor, far under the drawn ground
const mix = (a: number, b: number, t: number) => a + (b - a) * t
const mid = (a: XY, b: XY, t = 0.5): XY => [mix(a[0], b[0], t), mix(a[1], b[1], t)]

// ---- plan corners (x across the front axis to the back, y to the left of the front), from OSM
const O: XY[] = [[-6.2, -7.1], [75.2, -15.3], [79, 61.2], [-3.5, 60.3]] // the four tall ranges, outside
const I: XY[] = [[8.3, 5.5], [62.8, 0.7], [64.8, 46.9], [9.4, 47.6]] // and round the great court
const PX = 20, PS = 18.8, PN = 34.3 // the stair hall's front and sides
const AXIS = 27.4, YE = 23.8 // the way through: under the cupola, and under the rear range

/**
 * The sides of an opening from depth `da` to `db`, like the kit's `reveal` but with one shared, averaged normal per corner:
 * on sides a hand deep nobody sees the difference, and it costs little more than half the bytes.
 */
function reveal(p: Part, f: Facet, a: Contour, da: number, b: Contour, db: number, sill = true) {
  const n = a.length, A = a.map((x) => f.at(...x, da)), B = b.map((x) => f.at(...x, db))
  const N = A.map((_, i): V3 => { const j = (i + 1) % n, u = A[j].map((x, q) => x - A[i][q]), v = B[i].map((x, q) => x - A[i][q]), c = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(...c) || 1; return [c[0] / l, c[1] / l, c[2] / l] })
  const deep = Math.abs(da - db) > 0.45
  const M = N.map((x, i): V3 => { const y = N[(i + n - 1) % n], s = [x[0] + y[0], x[1] + y[1], x[2] + y[2]], l = Math.hypot(...s); return l < 0.2 ? x : [s[0] / l, s[1] / l, s[2] / l] })
  for (let i = sill ? 0 : 1; i < n; i++) {
    const j = (i + 1) % n, na = deep ? N[i] : M[i], nb = deep ? N[i] : M[j]
    tri(p, A[i], A[j], B[j], [na, nb, nb]); tri(p, A[i], B[j], B[i], [na, nb, na])
  }
}

type Row = { z0: number; z1: number; n: number; p: number; w?: number; c?: number; skip?: number[]; fine?: boolean; dim?: boolean; yard?: boolean }
type Kind = { top: number; string?: number; frieze: number; gutter: number; out: number; plinth?: boolean }
const TALL: Kind = { top: 15.35, string: 9.8, frieze: 13.45, gutter: 14.45, out: 0.5 }
const WING: Kind = { top: 9.95, string: 5.15, frieze: 8.35, gutter: 9.2, out: 0.5 }
const LOW: Kind = { top: 6.25, frieze: 4.95, gutter: 5.6, out: 0.4 }

export function build(hi: boolean) {
  const pl = new Part(), po = new Part(), dk = new Part(), wh = new Part(), gl = new Part(), go = new Part()

  /** A window: white frame with a mullion and a transom, the glass behind it. Returns the hole to cut. */
  const win = (f: Facet, c: number, z0: number, z1: number, w: number, d = 0, fine = false, dim = false, wall = pl): Contour | null => {
    const o = rect(c - w / 2, c + w / 2, z0, z1)
    if (!hi && dim) { fill(gl, f, o, d + 0.07); return null } // the yards: glass alone, without the white frame
    if (!hi) { fill(wh, f, o, d + 0.06); fill(gl, f, rect(c - w / 2 + 0.2, c + w / 2 - 0.2, z0 + 0.2, z1 - 0.2), d + 0.13); return null }
    const k = 0.13, t = 0.055, zm = mix(z0, z1, 0.5), q = d - 0.1
    if (dim) { // the yards and the street side nobody photographed: the white frame is the lining of the opening
      reveal(wh, f, o, d, o, q - 0.07); fill(gl, f, o, q - 0.07)
      fill(wh, f, rect(c - t, c + t, z0, z1), q); fill(wh, f, rect(c - w / 2, c + w / 2, zm - t, zm + t), q)
      return o
    }
    reveal(wall, f, o, d, o, q - 0.08)
    plate(wh, f, o, [rect(c - w / 2 + k, c + w / 2 - k, z0 + k, z1 - k)], q); fill(gl, f, o, q - 0.07)
    fill(wh, f, rect(c - t, c + t, z0 + k, z1 - k), q - 0.003); fill(wh, f, rect(c - w / 2 + k, c + w / 2 - k, zm - t, zm + t), q - 0.003)
    if (fine) for (const [u, v] of [[z0 + k, zm - t], [zm + t, z1 - k]]) for (let i = 1; i < 3; i++) { const z = mix(u, v, i / 3); fill(wh, f, rect(c - w / 2 + k, c + w / 2 - k, z - 0.022, z + 0.022), q - 0.004) }
    return o
  }
  const axes = (f: Facet, r: Row) => Array.from({ length: r.n }, (_, i) => i).filter((i) => !r.skip?.includes(i)).map((i) => f.w * 0.5 + (r.c ?? 0) + (i - (r.n - 1) / 2) * r.p).filter((c) => c > 1.15 && c < f.w - 1.15)
  /** Plaster with its rows of windows from the plinth up to the frieze, and the plinth with its basement windows. */
  const face = (f: Facet, k: Kind, rows: Row[], base?: Row, holes: Contour[] = [], pholes: Contour[] = [], zTop = k.frieze + 0.1) => {
    const H: Contour[] = [...holes]
    for (const r of rows) if (hi || !r.yard) for (const c of axes(f, r)) { const o = win(f, c, h(r.z0), h(r.z1), r.w ?? 1.8, 0, r.fine, r.dim); if (o) H.push(o) }
    plate(pl, f, rect(0, f.w, k.plinth === false ? 0 : h(0.9), h(zTop)), H)
    if (k.plinth === false) return
    const B: Contour[] = [...pholes], s0 = f.l(0.12), s1 = f.r(0.12)
    if (base) for (const c of axes(f, base)) {
      const o = rect(c - 0.75, c + 0.75, h(base.z0), h(base.z1))
      if (!hi) { if (k.string) fill(gl, f, o, 0.19); continue }
      reveal(wh, f, o, 0.12, o, -0.05); fill(gl, f, o, -0.05); fill(wh, f, rect(c - 0.04, c + 0.04, h(base.z0), h(base.z1)), 0.01); B.push(o)
    }
    if (!hi) { const a = f.l(0.08), b = f.r(0.08); fill(po, f, rect(a, b, 0, h(0.9)), 0.08); quad(po, f.at(a, h(0.9), 0.08), f.at(b, h(0.9), 0.08), f.at(f.w, h(1), 0), f.at(0, h(1), 0)); return }
    plate(po, f, rect(s0, s1, 0, h(0.9)), B, 0.12); quad(po, f.at(s0, h(0.9), 0.12), f.at(s1, h(0.9), 0.12), f.at(f.w, h(1.05), 0), f.at(0, h(1.05), 0))
  }
  /** String course, frieze and dark gutter round an outline. */
  const bands = (pts: XY[], closed: boolean, k: Kind, only: (i: number) => boolean, gutter = true, string = true) => {
    if (k.string && string) moulding(po, pts, closed, hi ? [[0, h(k.string)], [0.14, h(k.string + 0.08)], [0.14, h(k.string + 0.24)], [0, h(k.string + 0.32)]] : [[0, h(k.string)], [0.15, h(k.string + 0.2)], [0, h(k.string + 0.32)]], false, only)
    moulding(po, pts, closed, hi ? [[0, h(k.frieze)], [0.16, h(k.frieze + 0.1)], [0.16, h(k.frieze + 0.28)], [0.06, h(k.frieze + 0.3)], [0.06, h(k.gutter - 0.16)], [0.26, h(k.gutter)]] : [[0, h(k.frieze)], [0.14, h(k.gutter)]], false, only)
    if (gutter) moulding(dk, pts, closed, hi ? [[0.26, h(k.gutter)], [k.out - 0.1, h(k.gutter + 0.12)], [k.out - 0.1, h(k.top - 0.3)], [k.out, h(k.top - 0.28)], [k.out, h(k.top)]] : [[0.14, h(k.gutter)], [k.out, h(k.gutter + 0.15)], [k.out, h(k.top)]], false, only)
  }
  const at = (F: Facet[], i: number, d: number, z: number): V3 => F[i].at(F[i].l(d), z, d)
  /** A hipped roof over a four-sided plan; the ridge runs between the middles of sides `s` and `s + 2`, `in0`, `in1` metres in from them. */
  const roof = (pts: XY[], k: Kind, ridge: number, s: number, in0: number, in1: number) => {
    const F = walls(pts, true), e = [0, 1, 2, 3].map((i) => at(F, i, k.out, h(k.top))), q = (i: number) => e[(s + i) % 4]
    const a = mid(pts[s], pts[(s + 1) % 4]), b = mid(pts[(s + 2) % 4], pts[(s + 3) % 4]), L = Math.hypot(a[0] - b[0], a[1] - b[1])
    const R0: V3 = [...mid(a, b, in0 / L), h(ridge)], R1: V3 = [...mid(b, a, in1 / L), h(ridge)]
    tri(dk, q(0), q(1), R0); quad(dk, q(1), q(2), R1, R0); if (k.plinth === false) seams(q(3), q(0), R0, R1, 0.95); tri(dk, q(2), q(3), R1); quad(dk, q(3), q(0), R0, R1)
    if (!hi) return
    const rod = 0.09 // ridge and hip rolls
    for (const [u, v] of [[R0, R1], [q(0), R0], [q(1), R0], [q(2), R1], [q(3), R1]]) roll(dk, u, v, rod)
  }
  /** A three-sided roll along an edge, its foot sunk in the slopes. */
  const roll = (p: Part, a: V3, b: V3, r: number) => {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, n = [-(b[1] - a[1]) / l * r, (b[0] - a[0]) / l * r]
    const P = (v: V3): V3[] => [[v[0] - n[0], v[1] - n[1], v[2] - r], [v[0] - n[0] * 0.5, v[1] - n[1] * 0.5, v[2] + r * 0.8], [v[0] + n[0] * 0.5, v[1] + n[1] * 0.5, v[2] + r * 0.8], [v[0] + n[0], v[1] + n[1], v[2] - r]]
    const A = P(a), B = P(b); for (let i = 0; i < 3; i++) quad(p, A[i + 1], A[i], B[i], B[i + 1]); quad(p, A[3], A[2], A[1], A[0]); quad(p, B[0], B[1], B[2], B[3])
  }
  /** Standing seams up a slope from the eaves `a`-`b` to the ridge `c`-`d`: low ribs, `step` apart, cut off at the hips. */
  const seams = (a: V3, b: V3, d: V3, c: V3, step: number) => {
    if (!hi) return
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], on = (p: V3) => (p[0] - a[0]) * u[0] + (p[1] - a[1]) * u[1], s0 = on(c), s1 = on(d), n = Math.round(L / step)
    for (let i = 1; i < n; i++) {
      const s = (i * L) / n, t = Math.min(1, s / Math.max(s0, 0.01), (L - s) / Math.max(L - s1, 0.01)) * 0.995, r = mix(s0, s1, (s - s0) / (s1 - s0)), top: V3 = [a[0] + u[0] * r + (c[0] - a[0] - u[0] * s0) * t, a[1] + u[1] * r + (c[1] - a[1] - u[1] * s0) * t, mix(a[2], c[2], t)], foot: V3 = [a[0] + u[0] * s, a[1] + u[1] * s, a[2]]
      const P = (v: V3, k: number, z: number): V3 => [v[0] + u[0] * k, v[1] + u[1] * k, v[2] + z], e = 0.05
      quad(dk, P(foot, -e, -0.01), P(foot, 0, 0.07), P(top, 0, 0.07), P(top, -e, -0.01)); quad(dk, P(foot, 0, 0.07), P(foot, e, -0.01), P(top, e, -0.01), P(top, 0, 0.07)); tri(dk, P(foot, -e, -0.01), P(foot, e, -0.01), P(foot, 0, 0.07))
    }
  }
  /** A whole four-sided wing: `rows[i]` null leaves side i out. */
  const wing = (pts: XY[], k: Kind, ridge: number, s: number, in0: number, in1: number, rows: (Row[] | null)[], base: (Row | undefined)[], holes: Record<number, [Contour[], Contour[]]> = {}) => {
    const F = walls(pts, true)
    F.forEach((f, i) => { if (rows[i]) face(f, k, rows[i]!, base[i], ...(holes[i] ?? [])) })
    bands(pts, true, k, (i) => !!rows[i]); roof(pts, k, ridge, s, in0, in1)
  }

  /** A pier with an octagonal front: `st` are [height, scale] from the ground up. */
  const pier = (f: Facet, c: number, st: [number, number][], w = 0.95, d = 0.72, back = 0, p = po) => {
    const Q = (z: number, k: number): V3[] => ((hi ? [[-0.5, 0], [-0.5, 0.45], [-0.24, 1], [0.24, 1], [0.5, 0.45], [0.5, 0]] : [[-0.5, 0], [-0.34, 0.9], [0.34, 0.9], [0.5, 0]]) as XY[]).map(([u, v]) => f.at(c + u * w * k, z, back + v * d * k))
    const R = st.map(([z, k]) => Q(z, k))
    for (let j = 0; j < R.length - 1; j++) for (let i = 0; i < R[0].length - 1; i++) quad(p, R[j][i], R[j][i + 1], R[j + 1][i + 1], R[j + 1][i])
    const T = R[R.length - 1]; for (let i = 1; i < T.length - 1; i++) tri(p, T[0], T[i], T[i + 1])
    return T
  }
  const TUDOR = (c: number, w: number, zs: number, za: number, z0: number): Contour => !hi ? [[c - w / 2, z0], [c + w / 2, z0], [c + w / 2, zs], [c, za], [c - w / 2, zs]] : [[c - w / 2, z0], [c + w / 2, z0], [c + w / 2, zs], [c + w * 0.36, zs + (za - zs) * 0.45], [c, za], [c - w * 0.36, zs + (za - zs) * 0.45], [c - w / 2, zs]]
  /** The openwork over an arch: an arched band, crossing ribs and a lotus flower. Free-standing, closed all round. */
  const screen = (f: Facet, c: number, w: number, zs: number, za: number, zt: number, d0: number, d1: number) => {
    if (!hi) { // a plain field with the arch cut from it, front and back
      const T = TUDOR(c, w, zs, za, 0).slice(2), o: Contour = [...T.slice().reverse(), [c + w / 2, zt], [c - w / 2, zt]]
      plate(po, f, o, [], d1 - 0.05); const K = T.slice().reverse(); for (const q of [[[c - w / 2, zt], K[0], K[1]], [[c - w / 2, zt], K[1], [c + w / 2, zt]], [[c + w / 2, zt], K[1], K[2]]] as XY[][]) tri(po, f.at(...q[1], d0), f.at(...q[0], d0), f.at(...q[2], d0)); for (let i = 0; i < 2; i++) quad(po, f.at(...T[i], d1 - 0.05), f.at(...T[i + 1], d1 - 0.05), f.at(...T[i + 1], d0), f.at(...T[i], d0))
      return
    }
    const A = TUDOR(c, w, zs, za, 0).slice(2)
    ribbon(po, f, A.map(([s, z]): XY => [s, z + 0.13]), 0.3, d0, d1, true, false)
    const top = (s: number) => { const t = Math.abs(s - c) / (w / 2); return t < 0.72 ? mix(za, zs + (za - zs) * 0.45, t / 0.72) : mix(zs + (za - zs) * 0.45, zs, (t - 0.72) / 0.28) }
    const lines = [-1.7, -1.3, -0.9, -0.5, -0.1, 0.3, 0.7]
    for (const k of [-1, 1]) for (const u of lines) { // ribs leaning by `k`, clipped between the band and the head
      let a: XY | null = null, b: XY | null = null
      for (let i = 0; i <= 40; i++) { const z = mix(zs, zt, i / 40), s = c + k * (u * w / 2 * 1.05 + (z - zs) * 0.95); if (Math.abs(s - c) > w / 2 || z < top(s) + 0.15) continue; a ??= [s, z]; b = [s, z] }
      if (a && b && b[1] - a[1] > 0.25) ribbon(po, f, [a, b], 0.13, d0 + 0.06, d1 - 0.06, true, false)
    }
    const L: Contour = [[c - 0.18, za + 0.2], [c + 0.18, za + 0.2], [c + 0.48, za + 0.45], [c + 0.3, za + 0.75], [c, zt - 0.1], [c - 0.3, za + 0.75], [c - 0.48, za + 0.45]]
    fill(po, f, L, d1 + 0.05); reveal(po, f, L, d0, L, d1 + 0.05); for (let i = 1; i < 6; i++) tri(po, f.at(...L[0], d0), f.at(...L[i + 1], d0), f.at(...L[i], d0))
  }
  /** The sides of a passage's opening; from afar without head and sill, which the openwork hides. */
  const jambs = (f: Facet, o: Contour, d: number) => { if (hi) return reveal(po, f, o, 0, o, d, false); for (const i of [1, 2, 3]) { const a = o[i], b = o[(i + 1) % 4]; quad(po, f.at(...a, 0), f.at(...b, 0), f.at(...b, d), f.at(...a, d)) } }
  /** Ironwork gates in an opening: frame, meeting stiles and crossing bars; closed thin bars. */
  const gate = (f: Facet, c: number, w: number, za: number, d: number, rich = true) => {
    if (!hi) return
    const z0 = h(0.12), zt = za - 0.55, b = (pts: XY[], t: number) => ribbon(dk, f, pts, t, d - 0.03, d + 0.03, true, false)
    b([[c - w / 2, z0], [c + w / 2, z0], [c + w / 2, zt], [c, za - 0.05], [c - w / 2, zt], [c - w / 2, z0]], 0.1); b([[c, z0], [c, za - 0.05]], 0.12); b([[c - w / 2, h(0.75)], [c + w / 2, h(0.75)]], 0.07)
    for (const k of [0, 1]) { const s0 = c - w / 2 + (k * w) / 2, s1 = s0 + w / 2; for (let i = 1; i < 4; i++) { const s = mix(s0, s1, i / 4); b([[s, z0], [s, zt - 0.02]], 0.045) } if (rich) for (const z of [1.5, 2.2, 2.9]) b([[s0, h(z)], [s1, h(z)]], 0.045) }
  }
  /** Plain box faces with the normal into the room: the way through a range. `q` is its plan, counter-clockwise from above. */
  const hall = (q: XY[], z0: number, z1: number, sides: number[]) => { // drawn in the dark metal colour: in every photo these passages read as deep shade
    const v = (i: number, z: number): V3 => [...q[i], z]
    quad(dk, v(3, z1), v(2, z1), v(1, z1), v(0, z1))
    for (const i of sides) { const j = (i + 1) % 4; quad(dk, v(j, z0), v(i, z0), v(i, z1), v(j, z1)) }
  }

  // ======================================================== the four tall ranges round the great court
  const FO = walls(O, true)
  const B0 = { z0: 0.27, z1: 0.76 }, G1 = { z0: 1.85, z1: 4.5 }, G2 = { z0: 6.1, z1: 8.7 }, G3 = { z0: 10.25, z1: 12.75 }
  // ---- front of the spine (side 3 runs from the left end to the right end as seen from the front court)
  const S = FO[3], cs = S.w - (AXIS - O[0][1]) * (S.w / (O[3][1] - O[0][1])), P = 3.22, Q = 3.07
  const bay = [-2, -1, 0, 1, 2].map((i) => cs + i * P), ow = P - 0.95
  {
    const H: Contour[] = bay.map((c) => rect(c - ow / 2, c + ow / 2, BOT, h(5.1)))
    const sideRows: Row[] = []
    for (const [g, n] of [[G1, 4], [G2, 4], [G3, 7]] as const) for (const k of [-1, 1]) {
      // the lower rows stop at the wings of the front court, the top row runs on over their roofs
      const m = k < 0 ? Math.min(n, 7) : n, c0 = cs + k * (2.5 * P + Q * 0.5)
      sideRows.push({ ...g, n: m, p: Q, c: c0 + (k * (m - 1) * Q) / 2 - S.w / 2, fine: true })
    }
    sideRows.push({ ...G2, n: 5, p: P, c: cs - S.w / 2, fine: true }, { ...G3, n: 5, p: P, c: cs - S.w / 2, fine: true })
    const B: Row = { ...B0, n: 13, p: Q, c: cs - S.w / 2, skip: [4, 5, 6, 7, 8, 3, 9] }
    const pr = { ...TALL }
    // plinth is broken by the portico
    const L0 = cs - 2.5 * P, L1 = cs + 2.5 * P
    face(S, { ...pr, plinth: false }, sideRows, undefined, H)
    for (const [a, b] of [[0, L0], [L1, S.w]]) { const c = rect(a, b, 0, h(0.9)); fill(po, S, c, 0.12); quad(po, S.at(a, h(0.9), 0.12), S.at(b, h(0.9), 0.12), S.at(b, h(1.05), 0), S.at(a, h(1.05), 0)) }
    for (const c of axes(S, B)) { const o = rect(c - 0.7, c + 0.7, h(0.27), h(0.76)); fill(gl, S, o, 0.19); if (hi) reveal(wh, S, o, 0.12, o, 0.19) }
    for (const c of bay) { const i = bay.indexOf(c), o = rect(c - ow / 2, c + ow / 2, BOT, h(5.1)); if (i % 4 === 0) { if (!hi) { fill(po, S, o, 0); continue } reveal(po, S, o, 0, o, -1.3, false); fill(po, S, o, -1.3) } else jambs(S, o, -0.75); screen(S, c, ow, h(3.25), h(4), h(5.1), -0.46, -0.06) }
    for (let i = 0; i < 6; i++) {
      const c = cs + (i - 2.5) * P
      const st: [number, number][] = hi ? [[0, 1], [h(0.3), 1], [h(4.9), 1], [h(5.15), 1.26], [h(5.4), 1.26], [h(5.55), 0.97], [h(13.1), 0.92], [h(13.35), 1.16], [h(14.2), 0.98], [h(14.95), 1.24], [h(15.55), 1.3]] : [[0, 1], [h(13.2), 0.95], [h(15.55), 1.25]]
      pier(S, c, st)
    }
    if (hi) moulding(po, [[...S.at(L0, 0, 0)].slice(0, 2) as XY, [...S.at(L1, 0, 0)].slice(0, 2) as XY], false, [[0, h(5.1)], [0.3, h(5.18)], [0.3, h(5.4)], [0, h(5.5)]])
    // the hall behind: the middle three bays lead through to the great court
    const p0 = S.at(cs - P - ow / 2, 0, -0.75), p1 = S.at(cs + P + ow / 2, 0, -0.75), q = (v: V3): XY => [v[0], v[1]]
    const e0: XY = [17.0, PS + 15.5 / 2 - 3.72], e1: XY = [17.0, PS + 15.5 / 2 + 3.72]
    hall([q(p1), e0, e1, q(p0)], 0, h(5.1), [0, 2])
    { // the slips of wall beside the three openings, seen from inside
      const f = walls([q(p1), q(p0)])[0]; for (const c of [-0.5, 0.5]) { const s = f.w / 2 + c * P; plate(po, f, rect(s - 0.47, s + 0.47, 0, h(5.1))) }
      for (const x of [0.6, 6.2, 11.8]) for (const y of [-1.65, 1.65]) { const g = walls([[x + 0.4, AXIS - 0.3 - x * 0.03 + y - 0.4], [x + 0.4, AXIS - 0.3 - x * 0.03 + y + 0.4], [x - 0.4, AXIS - 0.3 - x * 0.03 + y + 0.4], [x - 0.4, AXIS - 0.3 - x * 0.03 + y - 0.4]], true); if (hi || x < 1) for (const k of g) fill(dk, k, rect(0, k.w, 0, h(5.1)), 0) }
    }
  }
  // ---- right (S), rear (E) and left (N) outer sides
  const nS = 24, nN = 25
  face(FO[0], TALL, [{ ...G1, yard: true, n: nS, p: 3.27, w: 1.75, dim: true, skip: [0, 1, 2, 3, 4, 5, 6, 20, 21, 22, 23] }, { ...G2, n: nS, p: 3.27, w: 1.75, dim: true, skip: [0, 1, 2, 3, 4, 5, 6] }, { ...G3, n: nS, p: 3.27, w: 1.75, dim: true }])
  face(FO[2], TALL, [{ ...G1, yard: true, n: nN, p: 3.27, w: 1.75, dim: true, skip: [0, 1, 2, 3, 19, 20, 21, 22, 23, 24] }, { ...G2, n: nN, p: 3.27, w: 1.77, dim: true, skip: [20, 21, 22, 23, 24] }], { ...B0, n: nN, p: 3.27, skip: [0, 1, 2, 3, 4, 19, 20, 21, 22, 23, 24] })
  /** A portal through a range: `n` bays of pitch `p`, its piers up to `st`. */
  const openings = (c: number, n: number, p: number) => Array.from({ length: n }, (_, i) => c + (i - (n - 1) / 2) * p)
  { // the side to the old cemetery: five bays between six tall piers, iron gates
    const f = FO[1], c0 = ((YE - O[1][1]) / (O[2][1] - O[1][1])) * f.w, B = openings(c0, 5, 3.3), w = 2.35, n = 21
    const H = B.map((c) => rect(c - w / 2, c + w / 2, BOT, h(5.1))), sk = [8, 9, 10, 11, 12]
    face(f, { ...TALL, plinth: false }, [{ ...G1, dim: !hi, n, p: 3.3, c: c0 - f.w / 2, skip: sk }, { ...G2, dim: !hi, n, p: 3.3, c: c0 - f.w / 2 }], undefined, H)
    for (const [a, b] of [[0, c0 - 8.25], [c0 + 8.25, f.w]]) { const c = rect(a, b, 0, h(0.9)); fill(po, f, c, 0.12); quad(po, f.at(a, h(0.9), 0.12), f.at(b, h(0.9), 0.12), f.at(b, h(1.05), 0), f.at(a, h(1.05), 0)) }
    for (const c of axes(f, { ...B0, n, p: 3.3, c: c0 - f.w / 2, skip: sk })) { const o = rect(c - 0.7, c + 0.7, h(0.27), h(0.76)); fill(gl, f, o, 0.19); if (hi) reveal(wh, f, o, 0.12, o, 0.19) }
    B.forEach((c, i) => { const o = H[i]; if (!hi && i % 4 === 0) return fill(po, f, o, 0); if (i % 4) jambs(f, o, -0.75); else { reveal(po, f, o, 0, o, -1.4, false); fill(po, f, o, -1.4) } screen(f, c, w, h(3.3), h(4.05), h(5.1), -0.46, -0.06); if (i !== 2) gate(f, c, w - 0.04, h(4.05), -0.55) })
    for (let i = 0; i < 6; i++) pier(f, c0 + (i - 2.5) * 3.3, hi ? [[0, 1], [h(4.9), 1], [h(5.15), 1.26], [h(5.4), 1.26], [h(5.55), 0.97], [h(13.1), 0.92], [h(13.35), 1.16], [h(14.2), 0.98], [h(14.95), 1.24], [h(15.55), 1.3]] : [[0, 1], [h(13.2), 0.95], [h(15.55), 1.25]])
    // the same way through seen from the court: three bays
    const k = walls([I[1], I[2]])[0], k0 = ((YE - I[1][1]) / (I[2][1] - I[1][1])) * k.w, q = (v: V3): XY => [v[0], v[1]]
    const a = q(f.at(c0 - 4.475, 0, -0.75)), b = q(f.at(c0 + 4.475, 0, -0.75)), c = q(k.at(k0 + 4.445, 0, 0)), d = q(k.at(k0 - 4.445, 0, 0))
    hall([d, a, b, c], 0, h(5.1), [0, 2])
    const g = walls([a, b])[0]; for (const s of [-0.5, 0.5]) { const g2 = walls([b, a])[0], m = g.w / 2 + s * 3.3; plate(po, g2, rect(m - 0.475, m + 0.475, 0, h(5.1))); const g3 = walls([d, c])[0], m3 = g3.w / 2 + s * 3.27; fill(po, g3, rect(m3 - 0.46, m3 + 0.46, 0, h(5.1)), 0) }
  }
  bands(O, true, TALL, () => true)
  // ---- towards the great court (its corners run clockwise, so that the outside of each wall faces the court)
  const J: XY[] = [I[0], I[3], I[2], I[1]], FJ = walls(J, true), PC = 3.27
  const CK: Kind = { ...TALL, gutter: 14.4 }
  { // left range (N): two rows; right range (S): blank below, two rows above
    face(FJ[1], CK, [{ ...G1, dim: !hi, n: 13, p: PC, c: 2.2, skip: [12] }, { ...G2, dim: !hi, n: 13, p: PC, c: 2.2, skip: [12] }], { ...B0, n: 13, p: PC, c: 2.2, skip: [12] })
    face(FJ[3], CK, [{ ...G2, dim: !hi, n: 13, p: PC, c: -2.2, skip: [0] }, { ...G3, dim: !hi, n: 13, p: PC, c: -2.2, skip: [0] }], { ...B0, n: 13, p: PC, c: -2.2, skip: [0] })
    // rear range, with the three-bay porch
    const f = FJ[2], c0 = f.w * ((I[2][1] - YE) / (I[2][1] - I[1][1])), B = openings(c0, 3, PC), w = 2.35, H = B.map((c) => rect(c - w / 2, c + w / 2, BOT, h(5.1)))
    const n = 11, c = c0 - f.w / 2
    face(f, { ...CK, plinth: false }, [{ ...G1, n, p: PC, c, skip: [4, 5, 6] }, { ...G2, n, p: PC, c, fine: true }, { ...G3, n, p: PC, c, fine: true }], undefined, H)
    for (const [a, b] of [[0, c0 - 1.5 * PC], [c0 + 1.5 * PC, f.w]]) { const r = rect(a, b, 0, h(0.9)); fill(po, f, r, 0.12); quad(po, f.at(a, h(0.9), 0.12), f.at(b, h(0.9), 0.12), f.at(b, h(1.05), 0), f.at(a, h(1.05), 0)) }
    for (const s of axes(f, { ...B0, n, p: PC, c, skip: [4, 5, 6] })) { const o = rect(s - 0.7, s + 0.7, h(0.27), h(0.76)); fill(gl, f, o, 0.19); if (hi) reveal(wh, f, o, 0.12, o, 0.19) }
    B.forEach((s, i) => { reveal(po, f, H[i], 0.35, H[i], 0, false); screen(f, s, w, h(3.3), h(4.05), h(5.1), 0.06, 0.28) })
    // porphyry front of the porch, a little forward, with urns on its piers
    const Z = rect(c0 - 1.5 * PC, c0 + 1.5 * PC, 0, h(5.95)); plate(po, f, [Z[0], [H[0][0][0], BOT], H[0][3], H[0][2], H[0][1], H[1][0], H[1][3], H[1][2], H[1][1], H[2][0], H[2][3], H[2][2], H[2][1], Z[1], Z[2], Z[3]], [], 0.35); quad(po, f.at(Z[3][0], h(5.95), 0.35), f.at(Z[2][0], h(5.95), 0.35), f.at(Z[2][0], h(6.1), 0), f.at(Z[3][0], h(6.1), 0))
    quad(po, f.at(Z[0][0], 0, 0), f.at(Z[0][0], 0, 0.35), f.at(Z[3][0], h(5.95), 0.35), f.at(Z[3][0], h(6.1), 0)); quad(po, f.at(Z[1][0], 0, 0.35), f.at(Z[1][0], 0, 0), f.at(Z[2][0], h(6.1), 0), f.at(Z[2][0], h(5.95), 0.35))
    for (let i = 0; i < 4; i++) pier(f, c0 + (i - 1.5) * PC, hi ? [[0, 1], [h(5.25), 1], [h(5.5), 1.25], [h(5.75), 1.25], [h(5.9), 0.72], [h(6.15), 0.8], [h(6.8), 1.02], [h(6.9), 1.12], [h(7.05), 1.12]] : [[0, 1], [h(5.8), 1], [h(6.1), 0.8], [h(7.05), 1.1]], 0.92, 0.72, 0.2)
  }
  bands(J, true, CK, (i) => i > 0, false)
  { // ledge, attic with its small windows, and the thin roof edge
    const A = FJ.map((_, i): XY => at(FJ, i, -0.75, 0).slice(0, 2) as XY), FA = walls(A, true)
    FJ.forEach((_, i) => { const j = (i + 1) % 4; const o = hi ? 0.26 : 0.14; quad(po, at(FJ, i, o, h(14.4)), at(FJ, j, o, h(14.4)), [...A[j], h(14.55)], [...A[i], h(14.55)]) })
    FA.forEach((f, i) => {
      const n = [13, 16, 13, 16][i], H: Contour[] = []
      for (let k = 0; k < n; k++) { const c = f.w / 2 + (k - (n - 1) / 2) * PC, o: Contour = [[c - 0.55, h(14.85)], [c + 0.55, h(14.85)], [c + 0.55, h(15.45)], [c + 0.25, h(15.85)], [c - 0.25, h(15.85)], [c - 0.55, h(15.45)]]
        if (!hi) { fill(gl, f, rect(c - 0.5, c + 0.5, h(14.85), h(15.75)), 0.07); continue }
        reveal(wh, f, o, 0, o, -0.18); fill(gl, f, o, -0.18); H.push(o) }
      plate(pl, f, rect(0, f.w, h(14.5), h(16.35)), H)
    })
    moulding(dk, A, true, [[0, h(16.3)], [0.3, h(16.4)], [0.3, h(16.62)]])
    // roof: out from the ridge to both eaves
    const R = [0, 1, 2, 3].map((i): V3 => [...mid(O[i], I[i], i === 0 || i === 3 ? 0.52 : 0.5), h(19.65)]), JO = [0, 3, 2, 1]
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; quad(dk, at(FO, i, TALL.out, h(15.35)), at(FO, j, TALL.out, h(15.35)), R[j], R[i]); const u = at(FA, JO[i], 0.3, h(16.62)), v = at(FA, JO[j], 0.3, h(16.62)); quad(dk, R[i], R[j], v, u); if (i === 3) seams(at(FO, 3, TALL.out, h(15.35)), at(FO, 0, TALL.out, h(15.35)), R[0], R[3], 0.95); if (hi) { roll(dk, R[i], R[j], 0.1); roll(dk, at(FO, i, TALL.out, h(15.35)), R[i], 0.09) } }
  }
  /** A triangular dormer on a slope: `n` points out of the roof, z is its foot. */
  const dormer = (f: Facet, s: number, z: number, d: number) => {
    const w = 0.85, t = 0.95, b = 1.7, L = f.at(s - w, z, d), R = f.at(s + w, z, d), T = f.at(s, z + t, d), K = f.at(s, z + t, d - b)
    if (!hi) { tri(wh, L, R, T); tri(dk, f.at(s + w, z, d), K, T); tri(dk, T, K, f.at(s - w, z, d)); return }
    tri(dk, L, R, T); tri(dk, R, f.at(s + w, z, d - 0.1), K); tri(dk, R, K, T); tri(dk, T, K, L); tri(dk, L, K, f.at(s - w, z, d - 0.1))
    const c: Contour = [[s - 0.55, z + 0.14], [s + 0.55, z + 0.14], [s, z + 0.74]]; fill(wh, f, c, d + 0.06); if (hi) reveal(wh, f, c, d, c, d + 0.06)
    if (hi) fill(gl, f, [[s - 0.3, z + 0.22], [s + 0.3, z + 0.22], [s, z + 0.54]], d + 0.12), reveal(wh, f, [[s - 0.3, z + 0.22], [s + 0.3, z + 0.22], [s, z + 0.54]], d + 0.06, [[s - 0.3, z + 0.22], [s + 0.3, z + 0.22], [s, z + 0.54]], d + 0.12)
  }
  for (let i = -9; i <= 9; i++) dormer(S, cs + i * Q, h(15.5), 0.12)
  { const f = FO[1], c0 = ((YE - O[1][1]) / (O[2][1] - O[1][1])) * f.w; for (let i = -5; i <= 5; i++) dormer(f, c0 + i * 3.27, h(15.5), 0.12) }

  // ======================================================== the stair hall in the great court, and its low side blocks
  {
    const pts: XY[] = [[6, PS], [PX, PS], [PX, PN], [6, PN]], F = walls(pts, true), f = F[1], c = f.w / 2
    for (const i of [0, 2]) { const u = i ? F[i].l(0.12) : 0, v = i ? F[i].w : F[i].r(0.12); fill(pl, F[i], rect(0, F[i].w, h(0.9), h(16)), 0); fill(po, F[i], rect(u, v, 0, h(0.95)), 0.12); quad(po, F[i].at(u, h(0.95), 0.12), F[i].at(v, h(0.95), 0.12), F[i].at(F[i].w, h(1.02), 0), F[i].at(0, h(1.02), 0)) }
    const arch: XY[] = [[c - 4.5, h(4.1)], [c - 3.6, h(5.05)], [c, h(6.1)], [c + 3.6, h(5.05)], [c + 4.5, h(4.1)]]
    for (const k of [-1, 1]) { const a = k < 0 ? 0 : c + 5.1, b = k < 0 ? c - 5.1 : f.w, a1 = k < 0 ? -0.12 : a - 0.12, b1 = k < 0 ? b + 0.12 : b + 0.12; fill(pl, f, rect(a, b, h(0.9), h(16)), 0); fill(po, f, rect(a1, b1, 0, h(0.95)), 0.12); quad(po, f.at(a1, h(0.95), 0.12), f.at(b1, h(0.95), 0.12), f.at(b, h(1.02), 0), f.at(a, h(1.02), 0)) }
    const sill = [6.5, 7.2, 7.9, 7.9, 7.2, 6.5], W = sill.map((z, i): Contour => { const s = c + (i - 2.5) * 1.57, t = [0.35, 0.35, 0.35, -0.35, -0.35, -0.35][i]; return [[s - 0.45, h(z) - t * 0.5], [s + 0.45, h(z) + t * 0.5], [s + 0.45, h(14.7)], [s - 0.45, h(14.7)]] })
    plate(po, f, [[c - 5.1, 0], [c - 4.5, 0], ...arch, [c + 4.5, 0], [c + 5.1, 0], [c + 5.1, h(15.3)], [c - 5.1, h(15.3)]], hi ? W : [], 0.1)
    for (const k of [-1, 1]) { const s = c + k * 5.1; quad(po, f.at(s, k < 0 ? 0 : h(15.3), 0), f.at(s, k < 0 ? 0 : h(15.3), 0.1), f.at(s, k < 0 ? h(15.3) : 0, 0.1), f.at(s, k < 0 ? h(15.3) : 0, 0)) }
    W.forEach((w) => {
      if (hi) reveal(po, f, w, 0.1, w, -0.35); fill(gl, f, w, hi ? -0.35 : 0.17)
      const s0 = w[0][0], z0 = Math.max(w[0][1], w[1][1]) // Albers' bars: pale and dark stripes of glass
      if (hi) { for (let i = 0; i < 15; i++) { const e = (h(14.65) - z0 - 0.1) / 15, z = z0 + 0.1 + i * e; fill(wh, f, rect(s0 + (i % 2 ? 0.1 : 0.47), s0 + (i % 2 ? 0.43 : 0.8), z + 0.06, z + e), -0.28) } } else fill(wh, f, rect(s0 + 0.28, s0 + 0.4, z0 + 0.2, h(14.6)), 0.24)
    })
    for (let i = 0; i < 7; i++) { const s = c + (i - 3) * 1.57, t = Math.abs(i - 3), z0 = h([6.55, 6.1, 5.6, 4.6][t]), b = rect(s - 0.2, s + 0.2, z0, h(15.1)); if (!hi) continue; fill(po, f, b, 0.36); reveal(po, f, b, 0.1, b, 0.36) }
    moulding(po, pts, true, hi ? [[0, h(15.05)], [0.16, h(15.15)], [0.42, h(15.45)], [0.42, h(15.6)], [0.1, h(15.65)]] : [[0, h(15.05)], [0.42, h(15.5)], [0.1, h(15.65)]], false, (i) => i < 3)
    moulding(dk, pts, true, [[0.1, h(16)], [0.45, h(16.1)], [0.45, h(16.5)]], false, (i) => i < 3); moulding(pl, pts, true, [[0.1, h(15.6)], [0.1, h(16.02)]], false, (i) => i < 3)
    const e = [0, 1, 2, 3].map((i) => at(F, i, 0.45, h(16.5))), m = (PS + PN) / 2, r0: V3 = [3, m, h(18.6)], r1: V3 = [PX - 6, m, h(18.6)]
    quad(dk, e[0], e[1], r1, [0, m, h(18.6)]); tri(dk, e[1], e[2], r1); quad(dk, e[2], e[3], [0, m, h(18.6)], r1); void r0
    // the deep porch: splayed arch, and three smaller openings at the back
    const A: Contour = [[c - 4.5, 0], [c + 4.5, 0], arch[4], arch[3], arch[2], arch[1], arch[0]], A2 = A.map(([s, z]): XY => [c + (s - c) * 0.86, z && z - (z - h(3)) * 0.06])
    reveal(po, f, A, 0.1, A2, -2.9, false)
    const H = [-1, 0, 1].map((i) => TUDOR(c + i * 2.3, 1.75, h(2.85), h(3.5), BOT))
    plate(po, f, A2, H, -2.9); H.forEach((o, i) => { reveal(po, f, o, -2.9, o, -3.4, false); if (hi) for (const k of [-1, 1]) for (const u of [-0.45, 0.1]) ribbon(po, f, [[o[4][0] + k * u, h(2.95)], [o[4][0] + k * (u + 0.5), h(3.3)]], 0.09, -3.3, -3.15, true, false); void i })
    { const b = walls([[PX - 3, PN], [PX - 3, PS]])[0], HB = H.map((o) => o.map(([s, z]): XY => [b.w - s, z]).reverse()); plate(po, b, rect(c - 3.72, c + 3.72, 0, h(5.1)), HB, 0.4) }
    if (hi) { const k = rect(c - 0.25, c + 0.25, h(4.3), h(5.15)); fill(po, f, k, -2.6); reveal(po, f, k, -2.9, k, -2.6) }
  }
  for (const k of [-1, 1]) { // side blocks with porphyry pilasters, five tall windows each, and the terrace over them
    const a = k < 0 ? 4.45 : PN, b = k < 0 ? PS : 47.65, x = 19.3, f = walls([[x, a], [x, b]])[0], p = f.w / 5
    const H: Contour[] = []
    for (let i = 0; i < 5; i++) {
      const s = (i + 0.5) * p, j = k < 0 ? 4 - i : i, z = [5.7, 5.7, 5.1, 3.6, 3.1][j], sl = j === 2 ? 0.5 * k : 0
      const w: Contour = [[s - 0.5, h(z + sl)], [s + 0.5, h(z - sl)], [s + 0.5, h(8.9)], [s - 0.5, h(8.9)]]
      if (hi) { reveal(pl, f, w, 0, w, -0.2); fill(gl, f, w, -0.2); H.push(w); for (let q = 0; q < 7; q++) { const e = (8.8 - z - 0.6) / 7, zz = h(z + 0.6 + q * e); fill(wh, f, rect(s + (q % 2 ? -0.4 : 0.04), s + (q % 2 ? -0.04 : 0.4), zz + 0.04, zz + e), -0.13) } } else fill(gl, f, w, 0.07)
      if (j < 3) { const o = rect(s - 0.5, s + 0.5, h(2.4), h(3.7)); if (hi) { reveal(po, f, o, 0, o, -0.18); fill(dk, f, o, -0.18); H.push(o); for (const u of [-1, 1]) for (const t of [-0.45, 0, 0.45]) { const m0 = Math.max(-0.5, t - 0.65), m1 = Math.min(0.5, t + 0.65); ribbon(po, f, [[s + u * m0, h(3.05) + (m0 - t)], [s + u * m1, h(3.05) + (m1 - t)]], 0.11, -0.18, -0.05, false, false) } } else fill(dk, f, o, 0.07) }
    }
    plate(pl, f, rect(0, f.w, h(0.9), h(10.5)), H)
    fill(po, f, rect(0, f.w, 0, h(0.95)), 0.12); quad(po, f.at(0, h(0.95), 0.12), f.at(f.w, h(0.95), 0.12), f.at(f.w, h(1.02), 0), f.at(0, h(1.02), 0))
    for (let i = 0; i < 5; i++) { const o = rect((i + 0.5) * p - 0.55, (i + 0.5) * p + 0.55, h(0.27), h(0.76)); fill(gl, f, o, 0.19); if (hi) reveal(wh, f, o, 0.12, o, 0.19) }
    for (let i = 0; i < 6; i++) { const s = i * p + (k < 0 ? -0.0 : 0), o = rect(Math.max(0, s - 0.35), Math.min(f.w, s + 0.35), h(0.9), h(9.35)); if (!hi && i % 2) continue; fill(po, f, o, 0.3); reveal(po, f, o, 0, o, 0.3) }
    const e: XY[] = [[x, a], [x, b]]
    if (hi) moulding(po, e, false, [[0, h(9.2)], [0.34, h(9.35)], [0.34, h(9.6)], [0.05, h(9.65)]]); moulding(po, e, false, hi ? [[0, h(10.4)], [0.26, h(10.55)], [0.26, h(11)], [-0.4, h(11)], [-0.4, h(9.6)]] : [[0, h(10.4)], [0.26, h(11)], [-0.4, h(11)], [-0.4, h(9.6)]])
    quad(pl, [13, a, h(9.6)], [x - 0.4, a, h(9.6)], [x - 0.4, b, h(9.6)], [13, b, h(9.6)]) // lower terrace
    const g = walls([[13, a], [13, b]])[0], HG: Contour[] = []
    for (let i = 0; i < 4; i++) { const o = win(g, ((i + 0.5) * g.w) / 4, h(10.7), h(12.3), 1.7); if (o) HG.push(o) }
    plate(pl, g, rect(0, g.w, h(9.6), h(13.3)), HG); moulding(po, [[13, a], [13, b]], false, hi ? [[0, h(13.1)], [0.2, h(13.25)], [0.2, h(13.6)], [-0.3, h(13.6)], [-0.3, h(13.35)]] : [[0, h(13.1)], [0.2, h(13.6)], [-0.3, h(13.35)]])
    quad(pl, [8, a, h(13.35)], [12.7, a, h(13.35)], [12.7, b, h(13.35)], [8, b, h(13.35)])
  }
  { const f = FJ[0], g = walls([J[0], J[1]])[0]; fill(pl, g, rect(0, f.w, h(13.3), h(14.5)), 0); moulding(po, [J[0], J[1]], false, [[0, h(14.1)], [0.2, h(14.25)], [0.26, h(14.4)]]) }
  // ---- two stair turrets in the rear corners of the court
  for (const k of [-1, 1]) {
    const c: XY = k < 0 ? [61.1, 2.9] : [62.6, 45.0], a0 = k < 0 ? 0 : 0, r = 2.75, n = 8, T = 15.1
    const ring = (q: number): XY[] => Array.from({ length: n }, (_, i) => { const a = ((i + 0.5) / n) * 2 * Math.PI + a0; return [c[0] + (q / Math.cos(Math.PI / 8)) * Math.cos(a), c[1] + (q / Math.cos(Math.PI / 8)) * Math.sin(a)] })
    const F = walls(ring(r), true), want = k < 0 ? [1, 2, 3, 4] : [3, 4, 5, 6] // the sides towards the court
    F.forEach((f, i) => {
      if (!hi && !want.includes(i)) return fill(po, f, rect(0, f.w, 0, h(16.8)), 0) // the back, over the roofs of the ranges
      const H: Contour[] = [], s = f.w / 2
      if (want.includes(i)) {
        const door = i === (k < 0 ? 2 : 4), z0 = door ? 3.9 : 1.6, o = rect(s - 0.62, s + 0.62, h(z0), h(13.3))
        if (hi) { reveal(po, f, o, 0, o, -0.22); fill(gl, f, o, -0.22); H.push(o); for (const u of [-0.2, 0.2]) { const b = rect(s + u - 0.06, s + u + 0.06, h(z0), h(13.3)); fill(po, f, b, -0.1); reveal(po, f, b, -0.22, b, -0.1) } for (let q = 1; q < (door ? 11 : 13); q++) { const z = mix(h(z0), h(13.3), q / (door ? 11 : 13)); fill(po, f, rect(s - 0.62, s + 0.62, z - 0.13, z + 0.13), -0.12) } }
        else { fill(gl, f, o, 0.07) }
        if (door) { const d = rect(s - 0.55, s + 0.55, h(0.05), h(2.6)); if (hi) { reveal(po, f, d, 0, d, -0.35, false); H.push(d) } fill(dk, f, d, hi ? -0.35 : 0.07) }
      }
      plate(po, f, rect(0, f.w, 0, h(13.6)), H); fill(pl, f, rect(0, f.w, h(15), h(16.8)), -0.0)
      if (want.includes(i)) { const o = rect(s - 0.6, s + 0.6, h(15.4), h(16.2)); fill(gl, f, o, 0.07); if (hi) reveal(wh, f, o, 0, o, 0.07) }
    })
    const vis = (i: number) => hi || want.includes(i); moulding(po, ring(r), true, hi ? [[0, h(13.4)], [0.25, h(13.55)], [0.75, h(14.3)], [0.75, h(14.75)], [0, h(T)]] : [[0, h(13.4)], [0.75, h(14.4)], [0, h(T)]], false, vis); moulding(dk, ring(r), true, [[0, h(16.7)], [0.35, h(16.8)], [0.35, h(17)]])
    const e = walls(ring(r), true).map((f) => f.at(f.l(0.35), h(17), 0.35)); for (let i = 0; i < n; i++) tri(dk, e[i], e[(i + 1) % n], [...c, h(18.2)])
  }

  // ======================================================== front court: two wings, two head pavilions, the arcade
  const N2: Row = { z0: 1.9, z1: 4.65, n: 18, p: 3.27 }, base18: Row = { ...B0, n: 18, p: 3.27 }
  wing([[-67.5, -5], [-5.6, -5.1], [-5.2, 8.3], [-67.3, 8.2]], WING, 13.7, 3, 0, 6.3, [[{ ...N2, dim: !hi }], null, [N2], null], [undefined, , base18, ,])
  wing([[-68.3, 46.54], [-3.7, 46.6], [-3, 60.2], [-68.3, 60.3]], WING, 13.7, 3, 0, 6.3, [[N2], null, [{ ...N2, dim: !hi }], null], [base18, , hi ? base18 : undefined, ,])
  const PV: Kind = { ...WING, plinth: false }, U: Omit<Row, 'n' | 'p'> = { z0: 5.65, z1: 7.95 }, D: Omit<Row, 'n' | 'p'> = { z0: 0.35, z1: 4.1 }
  for (const [pts, k] of [[[[-81, -7.9], [-65.9, -7.6], [-66.6, 12.6], [-81.3, 12.2]], 0], [[[-81.9, 42.2], [-67.9, 42.5], [-68.1, 61.9], [-82.6, 61.7]], 1]] as [XY[], number][]) {
    const W5 = [{ ...D, n: 5, p: 3.4, w: 1.95, fine: true }, { ...U, n: 5, p: 3.4, fine: true }], W3 = [{ ...D, dim: !hi, n: 3, p: 3.9, w: 2 }, { ...U, dim: !hi, n: 3, p: 3.9 }]
    wing(pts, PV, 14.4, 0, 5.1, 5.1, [W3, [], W3, W5], [])
    void k
  }
  { // arcade: two walls of seven flat pointed arches with a flat roof over them
    const ends: [Facet, Contour[]][] = []
    const a: XY = [-76.2, 42.4], b: XY = [-75.5, 12.3], c: XY = [-67.9, 12.6], d: XY = [-68.2, 42.5], p = 3.35, w = 2.45
    for (const [f, o] of [[walls([a, b])[0], -1], [walls([c, d])[0], 1]] as [Facet, number][]) {
      const m = f.w / 2, B = openings(m, 7, p), H = B.map((s) => TUDOR(s, w, h(3.35), h(4.05), 0)), T = 8.55
      const edge: Contour = [[0, 0], ...H.flatMap((x) => [x[0], ...x.slice(2).reverse(), x[1]]), [f.w, 0], [f.w, h(T)], [0, h(T)]]
      plate(po, f, edge, [], 0)
if (hi) plate(dk, walls([[...f.at(f.w, 0, -0.7)].slice(0, 2) as XY, [...f.at(0, 0, -0.7)].slice(0, 2) as XY])[0], edge.map(([s, z]): XY => [f.w - s, z]).reverse().map(([s, z]): XY => [s, Math.min(z, h(5.3))]), [], 0)
      if (hi) H.forEach((x) => reveal(po, f, x, 0, x, -0.7, false)); else ends.push([f, H])
      for (let i = 0; i < 8; i++) pier(f, m + (i - 3.5) * p, hi ? [[0, 1.02], [h(0.25), 1.02], [h(0.3), 1], [h(5), 1], [h(5.2), 1.22], [h(5.45), 1.22], ...(o > 0 ? [[h(5.55), 0.8], [h(6.1), 1.05], [h(6.25), 1.1]] as [number, number][] : [])] : [[0, 1], [h(5.45), 1.1]], 0.88, 0.5)
      const e = [f.at(0, 0, 0), f.at(f.w, 0, 0)].map((v): XY => [v[0], v[1]]), e2 = [f.at(m - 3.5 * p, 0, 0), f.at(m + 3.5 * p, 0, 0)].map((v): XY => [v[0], v[1]])
      moulding(po, e2, false, [[0, h(5.1)], [0.25, h(5.2)], [0.25, h(5.42)], [0, h(5.52)]])
      moulding(dk, e, false, [[0, h(T - 0.05)], [0.3, h(T)], [0.3, h(T + 0.2)]])
      if (hi) { // blocks of the relief between the arches and the string course, and the ashlar courses of the frieze
        for (const s of B) for (const u of [-0.72, 0, 0.72]) { const z0 = u ? 4.35 : 4.5, r = rect(s + u - 0.3, s + u + 0.3, h(z0), h(4.95)); fill(po, f, r, 0.12); reveal(po, f, r, 0, r, 0.12) }
      }
      if (o < 0) { // GRASSIMUSEUM, gilt roman capitals
        const A: Record<string, [Pen, number]> = {}
        const P1 = (k: string, g: (q: Pen) => void, adv: number) => { const q = new Pen(); g(q); A[k] = [q, adv] }
        P1('G', (q) => q.moveTo([0.72, 0.8]).cubicTo([0.5, 1.1], [0, 1.05], [0, 0.5], 5).cubicTo([0, -0.05], [0.5, -0.1], [0.74, 0.2], 5).lineTo([0.74, 0.45]).lineTo([0.45, 0.45]), 0.74)
        P1('R', (q) => q.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.3, 1]).quadTo([0.6, 0.98], [0.56, 0.72], 3).quadTo([0.52, 0.48], [0, 0.48], 3).moveTo([0.26, 0.48]).lineTo([0.62, 0]), 0.6)
        P1('A', (q) => q.moveTo([0, 0]).lineTo([0.38, 1]).lineTo([0.76, 0]).moveTo([0.14, 0.34]).lineTo([0.62, 0.34]), 0.76)
        P1('S', (q) => q.moveTo([0.5, 0.82]).cubicTo([0.38, 1.05], [0, 1.02], [0.02, 0.74], 4).cubicTo([0.05, 0.45], [0.55, 0.58], [0.53, 0.26], 4).cubicTo([0.5, -0.06], [0.08, -0.05], [0, 0.2], 4), 0.53)
        P1('I', (q) => q.moveTo([0, 0]).lineTo([0, 1]), 0)
        P1('M', (q) => q.moveTo([0, 0]).lineTo([0.14, 1]).lineTo([0.45, 0.2]).lineTo([0.76, 1]).lineTo([0.9, 0]), 0.9)
        P1('U', (q) => q.moveTo([0, 1]).lineTo([0, 0.35]).cubicTo([0, -0.12], [0.62, -0.12], [0.62, 0.35], 5).lineTo([0.62, 1]), 0.62)
        P1('E', (q) => q.moveTo([0.48, 1]).lineTo([0, 1]).lineTo([0, 0]).lineTo([0.5, 0]).moveTo([0, 0.52]).lineTo([0.42, 0.52]), 0.5)
        const text = 'GRASSIMUSEUM', H0 = 0.78, gap = 1.72, all: Pt[][] = []; let s = m - (gap * 11) / 2
        for (const ch of text) { const [q, adv] = A[ch], s0 = s - (adv * H0) / 2; all.push(...q.paths.map((r) => r.map(([x, y]): Pt => [s0 / H0 + x, y]))); s += gap }
        strokes(go, all, { width: 0.13, depth: 1, flat: !hi, place: (u, v, e3) => f.at(u * H0, h(6.55) + v * H0, e3 * 0.09) })
      }
      if (o > 0) B.forEach((s, i) => (i < 2 || i > 4) && gate(f, s, w, h(4.05), -0.35, false))
    }
    quad(dk, [a[0] - 0.3, a[1], h(8.75)], [b[0] - 0.3, b[1], h(8.75)], [c[0] + 0.3, c[1], h(8.75)], [d[0] + 0.3, d[1], h(8.75)])
    if (!hi) { // from afar: seven dark ways through
      const [[f, A], [g, B]] = ends
      A.forEach((x, i) => { const y = B[6 - i]; for (let k = 1; k < 5; k++) { const e = (k + 1) % 5, m = (q: number) => [1, 0, 4, 3, 2][q]; quad(dk, f.at(...x[k], 0), f.at(...x[e], 0), g.at(...y[m(e)], 0), g.at(...y[m(k)], 0)) } })
    }
    if (hi) quad(dk, [...a, h(5.3)], [...d, h(5.3)], [...c, h(5.3)], [...b, h(5.3)])
    for (const y of [12.45, 42.35]) { const g = walls(y < 20 ? [c, b] : [a, d])[0]; fill(po, g, rect(0, g.w, 0, h(8.6)), 0.2) }
  }

  // ======================================================== the lower wings towards the two streets
  const two = (n: number, p: number, skip: number[] = [], c = 0, dim = true, yard = false): Row[] => [{ yard, z0: 1.85, z1: 4.3, n, p, skip, c, dim }, { z0: 5.85, z1: 8.05, n, p, c, dim }]
  const b2 = (n: number, p: number, skip: number[] = [], c = 0): Row => ({ ...B0, n, p, skip, c }), W2: Kind = { ...WING, string: undefined }
  // Täubchenweg (left)
  {
    const pts: XY[] = [[0, 71.8], [76.8, 84.4], [76.5, 96.6], [-0.3, 84.7]], f = walls(pts, true)[2], c0 = f.w / 2 + (19.5 - 11) * 3.27, H: Contour[] = []
    for (let i = -1; i <= 1; i++) H.push(rect(c0 + i * 2.15 - 0.8, c0 + i * 2.15 + 0.8, h(-0.75), h(4.2)))
    wing(pts, W2, 13.6, 1, 6, 6, [two(18, 3.27, [], 0, true, true), two(3, 3.4), two(23, 3.27, [18, 19, 20, 21], 0, false), two(3, 3.4)], [b2(18, 3.27), b2(3, 3.4), b2(23, 3.27, [18, 19, 20, 21]), b2(3, 3.4)], { 2: [hi ? H.map((o) => rect(o[0][0], o[1][0], h(0.9), h(4.2))) : [], hi ? H.map((o) => rect(o[0][0], o[1][0], h(-0.75), h(0.9) - 0.0001)) : []] })
    // the portal: porphyry frame, four pillars, openwork heads, dark doors deep behind
    for (const o of H) { if (hi) { reveal(po, f, o, 0.12, o, -1.1); fill(dk, f, o, -1.1); for (const k of [-1, 1]) for (const u of [-0.4, 0.05, 0.5]) ribbon(po, f, [[o[0][0] + 0.8 + k * (u - 0.3), h(3.35)], [o[0][0] + 0.8 + k * (u + 0.3), h(4.15)]], 0.09, -0.5, -0.38, true, false); ribbon(po, f, [[o[0][0], h(3.3)], [o[1][0], h(3.3)]], 0.16, -0.5, -0.36, true, false) } else fill(dk, f, o, 0.2) }
    for (let i = 0; i < 4; i++) pier(f, c0 + (i - 1.5) * 2.15, [[0, 1], [h(4.1), 1], [h(4.35), 1.2], [h(4.6), 1.2]], 0.55, 0.5)
    const e = rect(c0 - 3.9, c0 + 3.9, h(4.2), h(5.1)); fill(po, f, e, 0.16); reveal(po, f, e, 0, e, 0.16)
    if (hi) for (const k of [-1, 1]) { const e1 = rect(c0 + k * 3.7 - 0.2, c0 + k * 3.7 + 0.2, 0, h(4.2)); fill(po, f, e1, 0.16); reveal(po, f, e1, 0, e1, 0.16) }
  }
  wing([[0.25, 59], [14.6, 59], [14.6, 78], [0.25, 78]], W2, 13.5, 0, 0, 0, [null, two(4, 3.3, [], -1.2), null, two(6, 3.27, [], 0.6)], [, b2(4, 3.3, [], -1.2), , b2(6, 3.27, [], 0.6)])
  { const f = walls([[19.1, 60.5], [19.1, 75.2]])[0], H: Contour[] = []; for (let i = 0; i < 4; i++) { const o = win(f, 1.9 + i * 3.3, h(1.85), h(4.3), 1.8); if (o) H.push(o) } plate(pl, f, rect(0, f.w, 0, h(5.6)), H); moulding(po, [[19.1, 60.5], [19.1, 75.2]], false, [[0, h(5.3)], [0.2, h(5.4)], [0.2, h(5.85)], [-0.3, h(5.85)]]); quad(dk, [14.3, 60.5, h(5.8)], [19.1, 60.5, h(5.8)], [19.1, 75.2, h(5.8)], [14.3, 74.4, h(5.8)]) }
  const one = (n: number, p: number): Row[] => [{ z0: 1.85, z1: 4.3, n, p, dim: true }]
  wing([[65.53, 59.5], [76.3, 59.5], [76.1, 86], [65.4, 84.5]], LOW, 8.1, 0, 0, 0, [null, one(7, 3.27), null, one(6, 3.27)], [, b2(7, 3.27), , b2(6, 3.27)])
  // Prager Strasse (right)
  wing([[-7.54, -31.9], [82.8, -56.1], [86, -43.4], [-6.9, -18.8]], W2, 13.3, 1, 6, 6, [two(28, 3.27), two(3, 3.5), two(19, 3.27, [], -5, true, true), two(3, 3.5)], [])
  wing([[-7, -27], [15.9, -26], [17, -7], [-6.3, -7]], W2, 13.5, 0, 0, 0, [null, two(4, 3.3, [], 2.4), null, two(5, 3.27, [], -1)], [])
  wing([[60.3, -40], [72.9, -42], [74.8, -13], [61.9, -12]], LOW, 8, 0, 0, 0, [null, one(7, 3.27), null, one(6, 3.27)], [])

  // ======================================================== the cupola and its crown
  const CX = 2.3, CY = AXIS
  const sq = (r: number): XY[] => [[CX - r, CY - r], [CX + r, CY - r], [CX + r, CY + r], [CX - r, CY + r]]
  {
    const r = 3.55, F = walls(sq(r), true)
    F.forEach((f) => {
      const H: Contour[] = []
      for (let i = 0; i < 6; i++) {
        const c = f.w / 2 + (i - 2.5) * 0.9, o = rect(c - 0.31, c + 0.31, h(18.7), h(20.35))
        if (!hi) { fill(wh, f, o, 0.07); continue }
        H.push(o); reveal(dk, f, o, 0, o, -0.17); plate(wh, f, o, [rect(c - 0.23, c + 0.23, h(18.78), h(20.27))], -0.08); fill(gl, f, o, -0.15)
        for (const k of [-1, 1]) for (const [a, b] of [[18.78, 19.53], [19.53, 20.27]]) fill(wh, f, k > 0 ? [[c - 0.23, h(a)], [c - 0.19, h(a)], [c + 0.23, h(b)], [c + 0.19, h(b)]] : [[c + 0.19, h(a)], [c + 0.23, h(a)], [c - 0.19, h(b)], [c - 0.23, h(b)]], -0.085)
      }
      plate(dk, f, rect(0, f.w, h(16.4), h(20.7)), H)
      if (hi) for (let i = 0; i < 9; i++) { const c = f.w / 2 + (i - 4) * 0.9 + (i < 4 ? -0.0 : 0), o = rect(c - 0.05 + 0.0, c + 0.05, h(20.45), h(20.72)); if (i % 1 === 0) { fill(dk, f, o, 0.1); reveal(dk, f, o, 0, o, 0.1) } }
    })
    moulding(dk, sq(r), true, hi ? [[0, h(20.6)], [0.1, h(20.95)], [0.38, h(21.35)], [0.45, h(21.38)], [0.45, h(21.5)], [-0.75, h(21.6)]] : [[0, h(20.6)], [0.42, h(21.4)], [0.42, h(21.5)], [-0.75, h(21.6)]])
    moulding(dk, sq(2.8), true, [[0, h(21.5)], [0, h(22)], [0.18, h(22.1)], [0.18, h(22.22)], [-0.8, h(22.3)]])
    const t = sq(2).map((p): V3 => [...p, h(22.3)]); quad(dk, t[0], t[1], t[2], t[3])
  }
  // four tiers of folded leaves, corners high, the folds between them lower, gilt edges
  const rod = (a: V3, b: V3, r: number) => {
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...u), q = Math.hypot(u[0], u[1]) > 0.02 ? [-u[1], u[0], 0] : [1, 0, 0], lq = Math.hypot(...q), n = q.map((x) => (x / lq) * r), m = [u[1] * n[2] - u[2] * n[1], u[2] * n[0] - u[0] * n[2], u[0] * n[1] - u[1] * n[0]].map((x) => x / l)
    const K = (v: V3): V3[] => [[1, 0], [-0.5, 0.87], [-0.5, -0.87]].map(([s, t]) => [v[0] + n[0] * s + m[0] * t, v[1] + n[1] * s + m[1] * t, v[2] + n[2] * s + m[2] * t])
    const A = K(a), B = K(b); for (let i = 0; i < 3; i++) { const j = (i + 1) % 3; quad(go, A[i], A[j], B[j], B[i]) }
  }
  for (const [z0, z1, r0, r1, dip] of [[22.25, 24.85, 0.92, 1.18, 0.75], [24.0, 25.95, 0.45, 0.94, 0.1], [25.7, 27.25, 0.26, 0.52, -0.05], [27.1, 28.75, 0.14, 0.29, -0.08]]) {
    const P = (r: number, z: number, d: number): V3[] => Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4 + Math.PI / 4, q = i % 2 ? r * 0.72 : r * Math.SQRT2; return [CX + q * Math.cos(a), CY + q * Math.sin(a), z - (i % 2 ? d : 0)] })
    const A = P(r0, h(z0), 0), B = P(r1, h(z1), dip), t: V3 = [CX, CY, h(z1) - Math.max(0.1, dip) - 0.25]
    for (let i = 0; i < 8; i++) {
      const j = (i + 1) % 8; quad(dk, A[i], A[j], B[j], B[i]); tri(dk, B[i], B[j], t)
      const e = z0 < 23 ? 0.055 : 0.04; if (hi) { rod(B[i], B[j], e); rod(A[i], B[i], e * 0.8) } else { const o = (v: V3, k: number): V3 => { const l = (k * 0.5) / Math.hypot(v[0] - CX, v[1] - CY); return [v[0] + (v[0] - CX) * l, v[1] + (v[1] - CY) * l, v[2]] }, u = mixV(B[i], A[i], 0.14), w = mixV(B[j], A[j], 0.14); quad(go, o(u, 0.14), o(w, 0.14), o(B[j], 0.14), o(B[i], 0.14)) }
    }
    if (hi && z0 < 23) for (let k = 0; k < 4; k++) for (let q = 0; q < 5; q++) { // the openwork rungs in the folds
      const i = 2 * k + 1, tt = (q + 0.6) / 5.6, V = mixV(A[i], B[i], tt), L = mixV(A[i - 1], B[i - 1], tt + 0.1), R = mixV(A[(i + 1) % 8], B[(i + 1) % 8], tt + 0.1), a = (i * Math.PI) / 4 + Math.PI / 4, n: V3 = [Math.cos(a) * 0.09, Math.sin(a) * 0.09, 0]
      const o = (v: V3): V3 => [v[0] + n[0], v[1] + n[1], v[2]]; rod(o(V), o(mixV(V, L, 0.5)), 0.045); rod(o(V), o(mixV(V, R, 0.5)), 0.045)
    }
  }

  // lit at night: the cupola and crown strongly, the portico and the spine's front from below, fading upwards
  const crown = (p: V3) => (p[2] > h(16.6) && Math.hypot(p[0] - CX, p[1] - CY) < 5.6 ? 0.9 : 0)
  const front = (p: V3) => (p[0] < -3 && p[0] > -8 && Math.abs(p[1] - AXIS) < 18.5 && p[2] < h(16) ? (Math.abs(p[1] - AXIS) < 8.9 ? 0.75 : 0.35) * (1 - 0.5 * Math.min(1, Math.max(0, p[2] - h(0)) / 16)) : 0)
  return [
    { part: pl, material: { ...finish('salmon-plaster', 0xd19f82) } },
    { part: po, material: { ...finish('rochlitz-porphyry', 0xb87f6b) } },
    { part: dk, material: { ...finish('dark-roof-metal', 0x5a5d61), floodlight: crown } },
    { part: wh, material: finish('white-paint', 0xe6e4dc) },
    { part: gl, material: { ...PALETTE.window, color: 0x4a555e } },
    { part: go, material: { ...finish('gold-leaf', 0xe8bf5a, 0.25, 1), floodlight: crown } },
  ]
}
const mixV = (a: V3, b: V3, t: number): V3 => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)]

/** `cullHidden`, but the linings of the windows over the two terraces and the walls of the cupola stay: its looks end at the parapet and under the cornice. */
function cull(parts: { part: Part }[], step: number): number {
  const cupola = (x: number, y: number, z: number) => Math.abs(x - 2.3) < 3.56 && Math.abs(y - AXIS) < 3.56 && z > h(16.3) && z < h(20.71)
  const lining = (p: Part, i: number) => { if ([0, 3, 6].every((k) => cupola(p.pos[i + k], -p.pos[i + k + 2], p.pos[i + k + 1]))) return true; for (let k = 0; k < 9; k += 3) { const x = p.pos[i + k], z = p.pos[i + k + 1]; if (x < 12.8 || x > 13.001 || z < h(10.69) || z > h(12.31)) return false } return true }
  const copy = (p: Part) => { const t: [number[], number[], number[]][] = []; for (let i = 0; i < p.pos.length; i += 9) if (lining(p, i)) t.push([p.pos.slice(i, i + 9), p.nrm.slice(i, i + 9), p.uv.slice((i / 3) * 2, (i / 3) * 2 + 6)]); return t }
  const was = parts.map(({ part }) => copy(part)), gone = cullHidden(parts, step)
  return gone - parts.reduce((n, { part }, q) => { const now = new Set(copy(part).map((t) => t[0].join())), back = was[q].filter((t) => !now.has(t[0].join())); for (const [a, b, c] of back) { part.pos.push(...a); part.nrm.push(...b); part.uv.push(...c) } return n + back.length }, 0)
}

if (import.meta.main) {
  // DRAFT=1 skips the hidden-triangle and closing steps, ONLY=low|detail builds one file
  const { ONLY: only, DRAFT: draft } = process.env
  for (const [hi, file, maxTris, maxBytes] of [[false, 'leipzig-grassimuseum.glb', 6400, 241e3], [true, 'leipzig-grassimuseum.detail.glb', 38000, 1.45e6]] as const) {
    if (only && (only === 'low') === hi) continue
    const parts = build(hi), n = () => parts.reduce((a, p) => a + p.part.triangles, 0), size = () => writeGlb('Grassimuseum Leipzig', parts), t = n(), gone = draft ? 0 : cull(parts, hi ? 0.2 : 0.3), t0 = n(), b0 = size().length
    if (!draft) closeUp(parts, roomFor(t0, maxTris, b0, maxBytes))
    const glb = size(); await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
    console.log(file, n(), 'triangles (', t, 'drawn,', gone, 'hidden,', t0, 'before closing )', (glb.length / 1000).toFixed(0), 'kB of', (b0 / 1000).toFixed(0), parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
