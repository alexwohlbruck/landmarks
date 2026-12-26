/**
 * Cape Fear Club, 206 Chestnut Street, Wilmington, NC (1913, C. P. H. Gilbert):
 * a brick Neoclassical clubhouse with a two-storey columned portico to Second
 * Street. Low and detail models, procedural, CC0-1.0.
 *   bun generators/ilm-cape-fear-club.ts
 *
 * Map frame: x east, y north, z up, metres, turned to bearing -5.75 (354.25).
 * Origin: the OSM outline's centroid, -77.9472975, 34.2374801. y = 0 is the
 * lowest ground at the walls (10.24 m NAVD88, on the east and south); the
 * north and west pavements are 0.3 to 0.6 m higher in the lidar, and up to
 * 0.85 m as the map's coarser terrain draws them at the porch. Elevation 0.
 *
 * IDENTITY. OSM way/687365530 (name Cape Fear Club), at Second and Chestnut
 * Streets. NC highway marker D-71 stands there: "Building here in use since
 * 1913" (https://www.dncr.nc.gov/blog/2023/12/11/cape-fear-club-d-71).
 * Designer: https://ncarchitects.lib.ncsu.edu/people/P000519.
 * The postcard's portico, three dormers and chimneys all agree with the 2020
 * lidar and the current NAIP aerial, so the building stands as drawn there.
 *
 * MEASURED: USGS lidar NC_HurFlo_NOAA_14_2020 (2020): eaves 12.8 m, hipped
 * main roof to 16.5 m, portico roof ridge 15.7 m, the six north and south
 * dormers and the east one, three chimneys (17.5 and 17.95 m), the porch roof
 * on Chestnut Street (7.0 to 7.8 m), both flat south wings (7.0 and 7.5 m) and
 * the raised terraces (1.8 m). The lidar walls lie about 1 m west and south of
 * the OSM outline; the model is moved onto the outline (SHIFT).
 * SCALED from p1, by the wall corners and the measured porch and dormers: all
 * openings on the north and west, columns, balcony, entablature, steps.
 * ESTIMATED: the portico's middle opening as a door under a fanlight (p1 shows
 * a dark opening at the head of the steps); the porch's door and side lights,
 * half hidden behind its columns.
 * PLAIN: the east wall, the south wall and the south wings, which no open photo
 * shows.
 * LEFT OUT: the iron street lamp, planting, a low paved strip on the east.
 *
 * Photo (evidence):
 * p1 "Cape Fear Club, Wilmington", postcard, about 1915, Massengill Postcard
 *    Collection, PhC.184, State Archives of North Carolina; no known copyright
 *    restrictions. North and west sides.
 *    https://commons.wikimedia.org/wiki/File:Cape_Fear_Club,_Wilmington_(22149217051).jpg
 * Aerial: USGS NAIP (public domain): slate-grey roof, white flat wing roofs.
 *
 * DOUBTS: one tinted postcard is the only open photo, so today's paint, sashes
 * and any later change below the roof on the north and west are unconfirmed.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { writeLod } from './ilm-federal-courthouse'

const SHIFT = [1.0, 1.0]
type XY = [number, number]

/** A planar convex polygon, wound to face `out`. */
function face(p: Part, pts: V3[], out: V3) {
  const [a, b, c] = pts
  const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
  const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]
  p.cap(pts, n[0] * out[0] + n[1] * out[1] + n[2] * out[2] > 0)
}
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, bottom = true) {
  const at = (z: number): V3[] => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]
  p.loft([at(z0), at(z1)])
  p.cap(at(z1), true)
  if (bottom && z0 > 0) p.cap(at(z0), false)
}
/** A convex polygon in a wall's plane, extruded from depth d0 to d1. */
type Wall = { o: XY; n: XY }
const N = (y: number): Wall => ({ o: [0, y], n: [0, 1] }), S = (y: number): Wall => ({ o: [0, y], n: [0, -1] })
const W = (x: number): Wall => ({ o: [x, 0], n: [-1, 0] }), E = (x: number): Wall => ({ o: [x, 0], n: [1, 0] })
/** `s` is the map x on north and south walls, the map y on east and west ones. */
const on = (w: Wall, s: number, z: number, d: number): V3 => (w.n[0] ? [w.o[0] + w.n[0] * d, s, z] : [s, w.o[1] + w.n[1] * d, z])
function plate(p: Part, w: Wall, poly: XY[], d0: number, d1: number, sides = true) {
  const out: V3 = [w.n[0], w.n[1], 0]
  face(p, poly.map(([s, z]) => on(w, s, z, d1)), out)
  if (!sides) return
  const cs = poly.reduce((a, q) => a + q[0], 0) / poly.length, cz = poly.reduce((a, q) => a + q[1], 0) / poly.length
  poly.forEach((a, i) => {
    const b = poly[(i + 1) % poly.length]
    let ns = b[1] - a[1], nz = a[0] - b[0]
    if (ns * ((a[0] + b[0]) / 2 - cs) + nz * ((a[1] + b[1]) / 2 - cz) < 0) { ns = -ns; nz = -nz }
    face(p, [on(w, a[0], a[1], d0), on(w, b[0], b[1], d0), on(w, b[0], b[1], d1), on(w, a[0], a[1], d1)], w.n[0] ? [0, ns, nz] : [ns, 0, nz])
  })
}
const oblong = (s: number, w: number, z0: number, z1: number): XY[] => [[s - w / 2, z0], [s + w / 2, z0], [s + w / 2, z1], [s - w / 2, z1]]
const arched = (s: number, w: number, z0: number, zs: number, n: number): XY[] => [
  [s - w / 2, z0], [s + w / 2, z0],
  ...Array.from({ length: n + 1 }, (_, i): XY => [s + (w / 2) * Math.cos((i * Math.PI) / n), zs + (w / 2) * Math.sin((i * Math.PI) / n)]),
]
/** A smooth round shaft from [radius, height] pairs. */
function round(p: Part, x: number, y: number, prof: XY[], k: number) {
  for (let j = 0; j + 1 < prof.length; j++) for (let i = 0; i < k; i++) {
    const [r0, z0] = prof[j], [r1, z1] = prof[j + 1], sl = (r0 - r1) / Math.max(1e-6, Math.hypot(z1 - z0, r0 - r1)), h = Math.sqrt(1 - sl * sl)
    const at = (r: number, z: number, q: number): V3 => { const a = (q * 2 * Math.PI) / k; return [x + r * Math.cos(a), y + r * Math.sin(a), z] }
    const nm = (q: number): V3 => { const a = (q * 2 * Math.PI) / k; return [Math.cos(a) * h, Math.sin(a) * h, sl] }
    p.tri(at(r0, z0, i), at(r0, z0, i + 1), at(r1, z1, i + 1), undefined, undefined, undefined, [nm(i), nm(i + 1), nm(i + 1)])
    p.tri(at(r0, z0, i), at(r1, z1, i + 1), at(r1, z1, i), undefined, undefined, undefined, [nm(i), nm(i + 1), nm(i)])
  }
}

const X0 = -15.7, X1 = 15.7, Y0 = -6.9, Y1 = 10.1 // the main block's walls
const FLOOR = 1.85, BRICK = 10.9, EAVE = 12.8, OVER = 0.55, PITCH = 0.41
const PX = -21.4, P0 = -5.2, P1 = 8.8, PC = 1.8 // the portico's frieze and axis
const COLS = [-4.7, -0.37, 3.97, 8.3], BAYS = [-2.53, 1.8, 6.13]

function build(D: boolean) {
  const brick = new Part(), trim = new Part(), slate = new Part(), win = new Part(), dark = new Part(), stone = new Part()

  /** A sash window: a dark frame, two panes, a pale lintel and sill. */
  const sash = (w: Wall, s: number, wd: number, z0: number, z1: number, lintel = 0.42, shelf = false) => {
    if (D) {
      plate(dark, w, oblong(s, wd, z0, z1), 0, 0.03, false)
      const m = z0 + (z1 - z0) * 0.6
      plate(win, w, oblong(s, wd - 0.2, z0 + 0.08, m - 0.06), 0, 0.055, false)
      plate(win, w, oblong(s, wd - 0.2, m + 0.06, z1 - 0.1), 0, 0.055, false)
      if (lintel) plate(trim, w, oblong(s, wd + 0.3, z1, z1 + lintel), 0, 0.12)
      plate(trim, w, oblong(s, wd + 0.2, z0 - 0.15, z0), 0, 0.18)
      if (shelf) plate(trim, w, oblong(s, wd + 0.6, z0 - 0.42, z0 - 0.27), 0, 0.3)
    } else {
      plate(win, w, oblong(s, wd + 0.1, z0, z1), 0, 0.05, false)
      if (lintel) plate(trim, w, oblong(s, wd + 0.4, z1, z1 + lintel), 0, 0.1)
      plate(trim, w, oblong(s, wd + 0.3, z0 - 0.2, z0), 0, 0.14)
    }
  }
  /** Frieze, dentils and cornice round a block, up to the eaves. */
  const entablature = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, over: number, skip = '', soffit = true) => {
    const h = z1 - z0
    box(trim, x0 - 0.08, x1 + 0.08, y0 - 0.08, y1 + 0.08, z0, z1 - h * 0.12, soffit)
    if (D) box(trim, x0 - 0.16, x1 + 0.16, y0 - 0.16, y1 + 0.16, z0 + h * 0.36, z0 + h * 0.44)
    const a = over * 0.45
    box(trim, x0 - a, x1 + a, y0 - a, y1 + a, z1 - h * 0.42, z1 - h * 0.27)
    box(trim, x0 - over, x1 + over, y0 - over, y1 + over, z1 - h * 0.18, z1)
    if (!D) return
    const dz0 = z1 - h * 0.27, dz1 = z1 - h * 0.17, step = h > 1.2 ? 0.55 : 0.4, t = step * 0.24
    const run = (from: number, to: number, put: (s: number) => void) => { const k = Math.round((to - from) / step); for (let i = 0; i <= k; i++) put(from + ((to - from) * i) / k) }
    if (!skip.includes('n')) run(x0, x1, (x) => box(trim, x - t, x + t, y1, y1 + over * 0.8, dz0, dz1))
    if (!skip.includes('s')) run(x0, x1, (x) => box(trim, x - t, x + t, y0 - over * 0.8, y0, dz0, dz1))
    if (!skip.includes('w')) run(y0, y1, (y) => box(trim, x0 - over * 0.8, x0, y - t, y + t, dz0, dz1))
    if (!skip.includes('e')) run(y0, y1, (y) => box(trim, x1, x1 + over * 0.8, y - t, y + t, dz0, dz1))
  }
  const column = (x: number, y: number, z0: number, z1: number, r: number) => {
    const k = D ? 16 : 12, c = r * 1.35
    box(trim, x - c, x + c, y - c, y + c, z0, z0 + r * 0.4, false)
    box(trim, x - c, x + c, y - c, y + c, z1 - r * 0.4, z1)
    round(trim, x, y, D
      ? [[r * 1.28, z0 + r * 0.4], [r * 1.28, z0 + r * 0.75], [r, z0 + r * 0.85], [r, z0 + (z1 - z0) * 0.35], [r * 0.85, z1 - r * 1.3], [r * 0.98, z1 - r * 1.2], [r * 0.98, z1 - r * 1.05], [r * 0.87, z1 - r], [r * 1.25, z1 - r * 0.4]]
      : [[r, z0 + r * 0.4], [r * 0.87, z1 - r * 0.9], [r * 1.25, z1 - r * 0.4]], k)
  }
  /** A balustrade on a level run between two points. */
  const balustrade = (a: XY, b: XY, z: number) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), alongX = Math.abs(b[0] - a[0]) > Math.abs(b[1] - a[1]), q = 0.12
    const bar = (z0: number, z1: number) => box(trim, Math.min(a[0], b[0]) - (alongX ? 0 : q), Math.max(a[0], b[0]) + (alongX ? 0 : q), Math.min(a[1], b[1]) - (alongX ? q : 0), Math.max(a[1], b[1]) + (alongX ? q : 0), z0, z1)
    if (!D) return bar(z, z + 0.84) // one bold band from far off
    bar(z + 0.66, z + 0.84); bar(z + 0.04, z + 0.16)
    const k = Math.max(2, Math.round(L / 0.36)), t = 0.08
    for (let i = 0; i < k; i++) { const f = (i + 0.5) / k, x = a[0] + (b[0] - a[0]) * f, y = a[1] + (b[1] - a[1]) * f; box(trim, x - t, x + t, y - t, y + t, z + 0.16, z + 0.66, false) }
  }
  /** A gabled roof seen from its end wall: raking cornices, tympanum, slates running back `len`. */
  const pediment = (w: Wall, c: number, half: number, z: number, rise: number, len: number, over: number, th: number) => {
    const H = half + over
    plate(trim, w, [[c - half, z], [c + half, z], [c, z + rise * (half / H)]], -0.4, 0.04)
    for (const q of [-1, 1]) {
      plate(trim, w, [[c + q * H, z], [c, z + rise], [c, z + rise - th], [c + q * (H - th / (rise / H)), z]], -0.1, over)
      const up: V3 = w.n[0] ? [0, q * rise, H] : [q * rise, 0, H]
      const u = 0.06
      face(slate, [on(w, c + q * (H + 0.04), z + u, over + 0.04), on(w, c, z + rise + u, over + 0.04), on(w, c, z + rise + u, -len), on(w, c + q * (H + 0.04), z + u, -len)], up)
      // the slates' edge over the raking cornice, so nothing shows through
      face(slate, [on(w, c + q * (H + 0.04), z + u, over + 0.04), on(w, c, z + rise + u, over + 0.04), on(w, c, z + rise - 0.02, over + 0.04), on(w, c + q * (H + 0.04), z - 0.02, over + 0.04)], [w.n[0], w.n[1], 0])
      if (D) { const k = Math.round(H / 0.6); for (let i = 1; i < k; i++) { const s = c + q * H * (1 - i / k), zz = z + (rise * i) / k - th - 0.02; if (zz - 0.16 > z) plate(trim, w, oblong(s, 0.26, zz - 0.14, zz + 0.12), 0, over * 0.75) } }
    }
  }

  // ------------------------------------------------- the main block and its roof
  box(brick, X0, X1, Y0, Y1, 0, BRICK + 0.1)
  box(trim, X0 - 0.12, X1 + 0.12, Y0 - 0.12, Y1 + 0.12, FLOOR - 0.22, FLOOR)
  entablature(X0, X1, Y0, Y1, BRICK, EAVE, OVER)
  const ex0 = X0 - OVER, ex1 = X1 + OVER, ey0 = Y0 - OVER, ey1 = Y1 + OVER, hy = (ey1 - ey0) / 2, my = (ey0 + ey1) / 2, TOP = EAVE + PITCH * hy
  const r0: V3 = [ex0 + hy, my, TOP], r1: V3 = [ex1 - hy, my, TOP]
  const c = [[ex0, ey0, EAVE], [ex1, ey0, EAVE], [ex1, ey1, EAVE], [ex0, ey1, EAVE]] as V3[]
  face(slate, [c[0], c[1], r1, r0], [0, -PITCH, 1]); face(slate, [c[2], c[3], r0, r1], [0, PITCH, 1])
  face(slate, [c[1], c[2], r1], [PITCH, 0, 1]); face(slate, [c[3], c[0], r0], [-PITCH, 0, 1])
  if (D) box(slate, r0[0], r1[0], my - 0.12, my + 0.12, TOP - 0.08, TOP + 0.08)

  // dormers: three to the north, three to the south, one to the east (lidar)
  const dormer = (w: Wall, s: number, wd: number, ridge: number, eaveAt: number) => {
    const zf = EAVE + PITCH * eaveAt, h = wd / 2, ze = ridge - 0.5, back = (ridge + 0.1 - zf) / PITCH
    plate(trim, w, oblong(s, wd, zf - 0.1, ze), -back, 0)
    if (D) { plate(dark, w, oblong(s, 0.9, zf + 0.2, ze - 0.12), 0, 0.03, false); plate(win, w, oblong(s, 0.72, zf + 0.28, ze - 0.2), 0, 0.055, false) }
    else plate(win, w, oblong(s, 0.95, zf + 0.22, ze - 0.1), 0, 0.05, false)
    plate(trim, w, oblong(s, wd + 0.36, ze - 0.02, ze + 0.12), -back, 0.18)
    plate(trim, w, [[s - h - 0.16, ze + 0.12], [s + h + 0.16, ze + 0.12], [s, ridge]], -back, 0.15)
    for (const q of [-1, 1]) {
      const a = (d: number): V3 => on(w, s + q * (h + 0.22), ze + 0.12, d), b = (d: number): V3 => on(w, s, ridge + 0.06, d)
      face(slate, [a(0.2), b(0.2), b(-back - 0.4), a(-back - 0.4)], w.n[0] ? [0, q, 2] : [q, 0, 2])
    }
  }
  for (const x of [-9.7, -3.7, 1.3]) { dormer(N(Y1 - 0.35), x, 1.9, 15.0, 0.9); dormer(S(Y0 + 0.35), x, 1.9, 15.0, 0.9) }
  dormer(E(X1 - 0.35), 1.5, 1.9, 14.9, 0.9)

  const chimney = (x: number, y: number, w: number, d: number, z0: number, z1: number) => {
    box(brick, x - w / 2, x + w / 2, y - d / 2, y + d / 2, z0, z1 - 0.3, false)
    box(trim, x - w / 2 - 0.15, x + w / 2 + 0.15, y - d / 2 - 0.15, y + d / 2 + 0.15, z1 - 0.35, z1)
  }
  chimney(-7.5, 6.9, 1.5, 2.4, 13, 17.95)
  chimney(-7.5, -3.1, 1.5, 2.4, 13, 17.95)
  chimney(7.5, 5.0, 1.5, 2.4, 13, 17.5)
  box(brick, 9.4, 10.3, -5.0, -4.1, 13, 15.4, false)

  // ------------------------------------------------------- the north wall (p1)
  const n = N(Y1)
  for (const x of [-12.7, -9.6]) sash(n, x, 1.25, 2.65, 6.0, 0.42, true)
  sash(n, 5.9, 1.25, 2.65, 6.0, 0.42, true)
  for (const x of [10.9, 13.4]) sash(n, x, 1.1, 2.95, 5.9)
  for (const x of [-12.7, -9.6, 1.5, 6.0, 11.0]) sash(n, x, 1.25, 7.85, 10.45)
  for (const x of [-12.7, -9.6, 12.9]) plate(win, n, oblong(x, 0.9, 0.95, 1.45), 0, 0.05, false)
  // the triple window over the porch, in its white frame
  plate(trim, n, oblong(-3.9, 4.0, 7.75, 10.95), 0, 0.1)
  for (const [o, w] of [[-1.35, 0.7], [0, 1.3], [1.35, 0.7]]) plate(win, n, oblong(-3.9 + o, w, 8.0, 10.6), 0, 0.14, false)

  // --------------------------------------------- the porch on Chestnut Street
  const QX = -4.0, QH = 2.95, QY = 11.9
  box(brick, QX - 3.2, QX + 3.2, Y1, QY + 0.25, 0, FLOOR - 0.2)
  box(trim, QX - 3.3, QX + 3.3, Y1, QY + 0.35, FLOOR - 0.22, FLOOR)
  for (let i = 0; i < 5; i++) box(stone, QX - 1.5, QX + 1.5, QY + 0.2, QY + 0.35 + (5 - i) * 0.3, 0, 0.75 + i * 0.22)
  for (const q of [-1, 1]) {
    column(QX + q * (QH - 0.35), QY - 0.4, FLOOR, 6.0, 0.33)
    plate(trim, n, oblong(QX + q * (QH - 0.35), 0.5, FLOOR, 6.0), 0, 0.2)
    sash(n, QX + q * 2.0 + q * 0.05, 0.6, 2.3, 5.0, 0)
  }
  entablature(QX - QH, QX + QH, Y1, QY, 6.0, 7.0, 0.32, 's')
  pediment(N(QY), QX, QH, 7.0, 0.82, 1.9, 0.32, 0.16)
  plate(trim, n, oblong(QX, 2.5, FLOOR, 5.35), 0, 0.08)
  plate(dark, n, oblong(QX, 1.7, FLOOR, 4.35), 0, 0.12, false)
  plate(win, n, oblong(QX, 1.7, 4.5, 5.1), 0, 0.12, false)

  // ------------------------------------------------ the portico to Second Street
  const w = W(X0)
  box(brick, -22.6, X0, -6.0, 9.6, 0, FLOOR - 0.2)
  box(trim, -22.75, X0, -6.15, 9.75, FLOOR - 0.22, FLOOR)
  for (let i = 0; i < 5; i++) box(stone, -22.7 - (5 - i) * 0.32, -22.6, PC - 1.75, PC + 1.75, 0, 0.55 + i * 0.26)
  for (const y of COLS) column(PX + 0.5, y, FLOOR, BRICK, 0.47)
  for (const y of [COLS[0], COLS[3]]) column(X0 - 0.35, y, FLOOR, BRICK, 0.42)
  entablature(PX, X0 + 1, P0, P1, BRICK, EAVE, OVER, 'e')
  pediment(W(PX), PC, (P1 - P0) / 2, EAVE, 2.9, 12.4, OVER, 0.42)
  // the oval in the pediment
  const oval = (r: number, h: number): XY[] => Array.from({ length: 14 }, (_, i): XY => [PC + r * Math.cos((i * Math.PI) / 7), 13.95 + h * Math.sin((i * Math.PI) / 7)])
  plate(trim, W(PX), oval(0.58, 0.78), 0, 0.12); plate(win, W(PX), oval(0.4, 0.6), 0, 0.16, false)
  // the balcony between the columns
  box(trim, PX + 0.35, X0, P0 + 0.2, P1 - 0.2, 6.2, 6.95)
  if (D) box(trim, PX + 0.24, X0, P0 + 0.09, P1 - 0.09, 6.78, 6.95)
  for (let i = 0; i < 3; i++) balustrade([PX + 0.5, COLS[i] + 0.42], [PX + 0.5, COLS[i + 1] - 0.42], 6.95)
  for (const i of [0, 2]) balustrade([PX + 0.5, COLS[i] + 0.55], [PX + 0.5, COLS[i + 1] - 0.55], FLOOR)
  for (const y of [COLS[0], COLS[3]]) for (const z of [FLOOR, 6.95]) balustrade([PX + 0.95, y], [X0 - 0.75, y], z)
  for (const y of BAYS) {
    // round-headed openings with keystones and imposts below, tall windows above
    const k = D ? 10 : 8
    const g = D ? 0.1 : 0.05, door = y === BAYS[1]
    if (D) plate(dark, w, arched(y, 2.06, FLOOR, 4.6, k), 0, 0.05)
    plate(win, w, arched(y, 1.9, door ? 4.6 : FLOOR + 0.05, 4.6, k), 0, g, false)
    if (door) plate(dark, w, oblong(y, 1.9, FLOOR, 4.6), 0, g, D)
    if (D) { plate(dark, w, oblong(y, 0.12, FLOOR + 0.05, 5.5), 0, 0.14); plate(dark, w, oblong(y, 1.9, 4.5, 4.62), 0, 0.14) }
    plate(trim, w, [[y - 0.14, 5.4], [y + 0.14, 5.4], [y + 0.24, 6.1], [y - 0.24, 6.1]], 0, 0.18)
    for (const q of [-1, 1]) plate(trim, w, oblong(y + q * 1.42, 0.55, 4.4, 4.65), 0, 0.12)
    sash(w, y, 1.9, 7.1, 10.0)
  }

  // ------------------------------------ the south wings and terraces (lidar, NAIP)
  const wing = (x0: number, x1: number, y0: number, z: number) => {
    box(brick, x0, x1, y0, Y0, 0, z - 0.35)
    box(trim, x0 - 0.15, x1 + 0.15, y0 - 0.15, Y0, z - 0.45, z - 0.15)
    box(stone, x0 - 0.1, x1 + 0.1, y0 - 0.1, Y0, z - 0.15, z, false)
  }
  wing(-15.0, -5.7, -11.8, 7.0)
  wing(-5.7, -1.7, -9.1, 6.95)
  wing(2.7, 16.5, -13.6, 7.5)
  box(trim, 2.55, 16.65, -13.75, -13.4, 7.4, 8.15)
  box(slate, 11.6, 13.2, -11.8, -10.3, 7.5, 8.7, false)
  for (const [a, b, y0, y1] of [[-20.4, -15.0, -11.8, -6.0], [-5.7, 2.7, -13.2, Y0]]) {
    box(brick, a, b, y0, y1, 0, 1.65)
    box(stone, a - 0.08, b, y0 - 0.08, y1, 1.65, 1.84)
  }

  const parts = [
    { part: brick, material: finish('club-brick', 0xa9665a) },
    { part: trim, material: PALETTE.trim },
    { part: slate, material: finish('slate-roof', 0x7f8a94) },
    { part: win, material: PALETTE.window },
    { part: dark, material: finish('dark-joinery', 0x5c5652) },
    { part: stone, material: PALETTE.stone },
  ]
  for (const { part } of parts) for (let i = 0; i < part.pos.length; i += 3) { part.pos[i] += SHIFT[0]; part.pos[i + 2] -= SHIFT[1] }
  return parts
}

if (import.meta.main) for (const detail of [false, true]) await writeLod('ilm-cape-fear-club', 'Cape Fear Club', build(detail), {}, detail)
