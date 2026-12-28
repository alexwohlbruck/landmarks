/**
 * New Hanover County Courthouse, Wilmington, North Carolina (1892, Alfred
 * Eichberg with James F. Post), at North Third and Princess Streets: red brick
 * with granite bands, a clock tower on Third Street between two pavilions, a
 * round corner turret on Princess Street and a lower wing behind.
 *
 * OSM way/747395000, which has no name. Identified by the clock tower in the
 * lidar on that outline and by the photos, which show it across Princess
 * Street from City Hall. The 1925 annex and the W. Allen Cobb Judicial Annex
 * (way/747394999) stand apart and are not modelled.
 *
 * Frame: x east along Princess Street, y north, turned to bearing -5.7; the
 * origin is the centroid of the OSM outline. y = 0 of the GLB is 6.7 m NAVD88,
 * the low ground on the south and east; Third Street is 1.8 m higher.
 *
 * MEASURED, USGS 3DEP lidar NC_HurFlo_NOAA_14_2020: main eave 15.7 and flat
 * deck 19.1, pavilion eaves 17.4 and tops, wing eave 13.6 and deck 16.1, south
 * porch 8 to 8.8, tower corner eaves 26.5, clock gables 31, finial 37.6. The
 * lidar sits 0.9 m west and 1.4 m south of the OSM outline; the model
 * follows OSM.
 * MEASURED from photos against the lidar: storey lines, window sizes and
 * spacing, the portal, belfry, balconies, clocks and spire.
 *
 * PHOTOS (evidence)
 * - New Hanover County Courthouse 2023.jpg and (March 2023) 6, 7, 8, 12, 13,
 *   18, 20, 24 and the first of the set, DiscoA340, CC BY-SA 4.0 (west, north, south, night)
 *   https://commons.wikimedia.org/wiki/Category:New_Hanover_County_Courthouse_(North_Carolina)
 * - New Hanover County, NC, courthouse IMG 4363.JPG, Billy Hathorn, CC BY-SA 3.0 (front)
 *   https://commons.wikimedia.org/wiki/File:New_Hanover_County,_NC,_courthouse_IMG_4363.JPG
 * - New Hanover County Courthouse.jpg, Upstateherd, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:New_Hanover_County_Courthouse.jpg
 * - Wilmington theater and banking area.JPG, M. Tirrell Rhines, CC BY 3.0 (north-west, from above)
 *   https://commons.wikimedia.org/wiki/File:Wilmington_theater_and_banking_area.JPG
 * - Court House and City Hall, postcard, UNC Libraries, public domain (south side)
 *   https://www.flickr.com/photos/unclibraries_commons/22679913458/
 *
 * ESTIMATED: the wing's north windows (mirrored from the south) and the size
 * of the terracotta porch by the turret. NOT PHOTOGRAPHED: the wing's east
 * end, left plain, and the tower's east face, taken to match the other three.
 */
import { join } from 'node:path'
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type Face, type XY, arched, archRing, at, ball, band, bar, box, east, north, plate, prism, radial, rect, ring, round, south, west } from './ilm-thalian-hall'

const TC: XY = [-14.05, 0], TH = 2.65 // the tower
const HX = 10.8 // half depth of the main block
const WF = -15.7 // main front
const EAVE = 15.7, DECK = 19.1

function build(D: boolean) {
  const brick = new Part(), trim = new Part(), granite = new Part(), slate = new Part(), win = new Part(), clock = new Part()
  const seg = D ? 8 : 6

  /** A wall s0..s1, z0..z1 with a round-headed hole, its reveal `t` deep and, for a see-through one, its inner face. */
  const archWall = (p: Part, f: Face, s0: number, s1: number, z0: number, z1: number, s: number, r: number, sill: number, zs: number, t: number, inside: boolean, d = 0) => {
    const n = D ? 12 : 8
    const pt = (i: number): XY => [s + r * Math.cos((Math.PI * i) / n), zs + r * Math.sin((Math.PI * i) / n)]
    const side = (e: number, flip: boolean) => {
      const q = (poly: XY[]) => p.cap((flip ? [...poly].reverse() : poly).map(([a, z]) => at(f, a, z, e)), true)
      if (sill > z0) q(rect(s0, s1, z0, sill))
      q(rect(s0, s - r, sill, z1)); q(rect(s + r, s1, sill, z1))
      for (let i = 0; i < n; i++) { const a = pt(i), b = pt(i + 1); q([a, [a[0], z1], [b[0], z1], b]) }
    }
    side(d, false)
    if (inside) side(d - t, true)
    const w = (a: XY, b: XY) => p.quad(at(f, a[0], a[1], d - t), at(f, b[0], b[1], d - t), at(f, b[0], b[1], d), at(f, a[0], a[1], d))
    w([s + r, zs], [s + r, sill]); w([s - r, sill], [s - r, zs]); w([s + r, sill], [s - r, sill])
    for (let i = 0; i < n; i++) w(pt(i + 1), pt(i))
  }

  // --- repeated facade pieces
  /** Granite string courses along a path. */
  const courses = (path: XY[], closed = false) => {
    band(granite, path, 8.15, 8.45, 0.1, closed)
    band(granite, path, 9.35, 9.6, 0.12, closed)
    band(granite, path, 13.0, 13.22, 0.1, closed)
  }
  /** Granite stripes through the first-floor brick. */
  const stripes = (f: Face, s0: number, s1: number, z0 = 4.9, z1 = 7.9) => {
    const n = D ? 5 : 4, h = D ? 0.26 : 0.32, k = (z1 - z0) / n
    for (let i = 0; i < n; i++) plate(granite, f, rect(s0, s1, z0 + k * (i + 0.5) - h / 2, z0 + k * (i + 0.5) + h / 2), 0.03)
  }
  /** Tall upper lights under round heads, `n` abreast, divided by colonettes. */
  const upper = (f: Face, s: number, n = 2, w = 1.0, gap = 0.4) => {
    for (let i = 0; i < n; i++) {
      const c = s + (i - (n - 1) / 2) * (w + gap)
      plate(win, f, arched(c, w / 2, 9.6, 13.72, seg), 0.05)
      if (D) {
        bar(slate, f, c - w / 2, c + w / 2, 11.25, 11.37, 0.09, 0.05)
        archRing(brick, f, c, 13.72, w / 2 + 0.05, w / 2 + 0.3, 0.12, seg, false)
      }
      if (i) { bar(trim, f, c - (w + gap) / 2 - 0.13, c - (w + gap) / 2 + 0.13, 9.6, 13.0, 0.2); if (D) bar(trim, f, c - (w + gap) / 2 - 0.2, c - (w + gap) / 2 + 0.2, 12.6, 13.0, 0.26) }
    }
  }
  const lower = (f: Face, s: number, n = 2, w = 1.0, gap = 0.45) => {
    for (let i = 0; i < n; i++) {
      const c = s + (i - (n - 1) / 2) * (w + gap)
      plate(win, f, rect(c - w / 2, c + w / 2, 4.65, 8.15), 0.06)
      if (D) bar(slate, f, c - w / 2, c + w / 2, 7.0, 7.12, 0.1, 0.06)
    }
  }
  /** The bracketed white cornice. */
  const cornice = (path: XY[], z: number, h: number, out: number) => {
    band(trim, path, z - h, z - h * 0.42, D ? 0.12 : out * 0.55, false, D ? 0.12 : 0.12)
    band(trim, path, z - h * 0.42, z, out, false, out - 0.12)
    if (!D) return
    for (let i = 0; i + 1 < path.length; i++) {
      const a = path[i], b = path[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), r: XY = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
      const f: Face = { o: a, r, n: [r[1], -r[0]] }, n = Math.max(2, Math.round(l / 0.75))
      for (let k = 0; k < n; k++) { const s = ((k + 0.5) * l) / n; bar(trim, f, s - 0.12, s + 0.12, z - h * 0.86, z - h * 0.42, out * 0.75, 0.12) }
    }
  }

  // --- main block
  const E = 0.4
  box(brick, WF, E, -HX, HX, 0, EAVE, 'bt')
  const base = (x0: number, x1: number, y0: number, y1: number, z: number, skip = 'b') => box(granite, x0, x1, y0, y1, 0, z, skip)
  base(WF - 0.12, E + 0.1, -HX - 0.12, HX + 0.12, 4.6)
  for (const k of [-1, 1]) {
    // Courses and cornice from the pavilion to the back corner, and across the front bay.
    const side: XY[] = k < 0 ? [[-11.6, -HX], [E, -HX]] : [[E, HX], [-11.6, HX]]
    const bay: XY[] = k < 0 ? [[WF, -2.6], [WF, -6.6]] : [[WF, 6.6], [WF, 2.6]]
    for (const p of [side, bay]) { courses(p); cornice(p, EAVE, 1.0, 0.75) }
    const W = west(WF, 0)
    stripes(W, k * 4.6 - 2, k * 4.6 + 2); upper(W, k * 4.6); lower(W, k * 4.6)
  }
  cornice([[E, -HX], [E, HX]], EAVE, 1.0, 0.5)
  const N = north(0, HX), S = south(0, -HX)
  stripes(N, 4, 11.6); stripes(S, -11.6, -7.2)
  upper(N, 9.75); upper(N, 6.05); lower(N, 9.75)
  // The triple window that was filled with granite.
  bar(granite, N, 4.85, 7.25, 4.65, 7.9, 0.08)
  if (D) for (const s of [5.65, 6.45]) bar(granite, N, s - 0.12, s + 0.12, 4.65, 7.9, 0.2)
  upper(S, -8.75, 3, 0.9); upper(S, -3.0, 3, 0.9)
  lower(S, -10.4, 1)
  plate(win, S, rect(-10.9, -9.9, 0, 2.7), 0.17)

  // Roof: steep slate sides round a flat deck, with cresting.
  {
    const d: V3[] = [[-12.6, -7.1, DECK], [-2.0, -7.1, DECK], [-2.0, 7.1, DECK], [-12.6, 7.1, DECK]]
    granite.cap(d, true)
    // The eaves stop at the pavilions, which stand in the front corners; the
    // hips pass under their roofs.
    const ex = E + 0.5, ey = HX + 0.75, wx = WF - 0.7, m = 17.3, my = ey - ((m - EAVE) / (DECK - EAVE)) * (ey - 7.1), mx = wx + ((m - EAVE) / (DECK - EAVE)) * (-12.6 - wx)
    slate.cap([[-11.6, -ey, EAVE], [ex, -ey, EAVE], [-2, -7.1, DECK], [-11.6, -my, m]], true)
    slate.cap([[-11.6, -my, m], [-2, -7.1, DECK], [-12.6, -7.1, DECK], [mx, -my, m]], true)
    slate.cap([[ex, ey, EAVE], [-11.6, ey, EAVE], [-11.6, my, m], [-2, 7.1, DECK]], true)
    slate.cap([[-2, 7.1, DECK], [-11.6, my, m], [mx, my, m], [-12.6, 7.1, DECK]], true)
    slate.quad([ex, -ey, EAVE], [ex, ey, EAVE], [-2, 7.1, DECK], [-2, -7.1, DECK])
    slate.quad([wx, 6.6, EAVE], [wx, -6.6, EAVE], [mx, -6.6, m], [mx, 6.6, m])
    slate.quad([mx, my, m], [mx, -my, m], [-12.6, -7.1, DECK], [-12.6, 7.1, DECK])
    const crest = (x0: number, x1: number, y0: number, y1: number) => box(slate, x0, x1, y0, y1, DECK, DECK + 0.3)
    for (const y of [-7.1, 7.1]) crest(-12.6, -2, y - 0.1, y + 0.1)
    for (const y of [[-7, -2.6], [2.6, 7]]) crest(-12.7, -12.5, y[0], y[1])
    if (D) for (const y of [-7.1, 7.1]) for (let i = 0; i <= 14; i++) { const x = -12.6 + (i * 10.6) / 14; prism(slate, south(x, y), [[-0.16, DECK + 0.3], [0.16, DECK + 0.3], [0, DECK + 0.62]], -0.08, 0.08); prism(slate, north(x, y), [[-0.16, DECK + 0.3], [0.16, DECK + 0.3], [0, DECK + 0.62]], -0.08, 0.08) }
    box(brick, 0.45, 1.35, 3.95, 4.85, 15, 20.4)
  }

  // --- the corner pavilions
  for (const k of [-1, 1]) {
    const c: XY = [-13.95, k * 8.85], h = 2.35, x0 = c[0] - h, x1 = c[0] + h, y0 = c[1] - h + (k < 0 ? 0 : 0.1), y1 = c[1] + h - (k < 0 ? 0.1 : 0)
    box(brick, x0, x1, y0, y1, 0, 17.2, 'bt')
    base(x0 - 0.12, x1 + 0.12, y0 - 0.12, y1 + 0.12, 4.6)
    const loop: XY[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
    const out: XY[] = k < 0 ? [[x0, y1], [x0, y0], [x1, y0], [x1, y0 + 0.4]] : [[x1, y1 - 0.4], [x1, y1], [x0, y1], [x0, y0]]
    courses(out)
    band(granite, loop, 15.0, 15.2, 0.1, true)
    const fs = west(x0, c[1]), side = k < 0 ? south(c[0], y0) : north(c[0], y1)
    for (const f of [fs, side]) {
      stripes(f, -2.3, 2.3); upper(f, 0); lower(f, 0)
      if (D) { bar(brick, f, -1.7, 1.7, 8.6, 9.2, 0.08); plate(win, f, rect(-0.7, 0.7, 2.2, 3.4), 0.17) }
    }
    // The little arcade under the eaves and the eaves themselves, broken by a dormer.
    const four = [fs, side, east(x1, c[1]), k < 0 ? north(c[0], y1) : south(c[0], y0)]
    four.forEach((f, i) => {
      for (const s of [-1.5, -0.5, 0.5, 1.5]) if (i < 2 || D) plate(win, f, arched(s, 0.27, 15.35, 16.0, D ? 6 : 4), 0.05)
    })
    band(trim, loop, 16.6, 16.95, 0.3, true, 0.12)
    band(trim, loop, 16.95, 17.35, 0.6, true, 0.5)
    if (D) for (const f of four) for (let i = 0; i < 8; i++) { const s = -2.1 + i * 0.6; bar(trim, f, s - 0.12, s + 0.12, 16.62, 16.95, 0.46) }
    slate.loft([ring(c, h + 0.6, 17.35), ring(c, 2.0, 18.7), ring(c, 0.12, 21.5)])
    round(trim, c, 0.34, 0.16, 21.25, 21.7, 8); ball(trim, c, 21.95, 0.24, D ? 8 : 6)
    if (D) round(trim, c, 0.1, 0, 22.1, 22.7, 6)
    for (const f of [fs, side]) {
      prism(brick, f, [[-0.75, 16.5], [0.75, 16.5], [0.75, 18.75], [0, 19.7], [-0.75, 18.75]], -1.4, 0.62)
      plate(win, f, arched(0, 0.32, 17.2, 18.4, 6), 0.67)
      for (const j of [-1, 1]) {
        const rake: XY[] = [[j * 1.0, 18.5], [0, 19.75], [0, 20.1], [j * 1.0, 18.85]]
        const poly = j < 0 ? rake : [...rake].reverse()
        prism(trim, f, poly, 0.45, 0.82); prism(slate, f, poly, -1.4, 0.45)
        const p = at(f, j * 0.86, 0, 0.55); ball(trim, [p[0], p[1]], 19.2, 0.22, 6)
        if (D) round(trim, [p[0], p[1]], 0.16, 0.1, 18.7, 19.05, 6)
      }
      if (D) { const p = at(f, 0, 0, 0.5); round(trim, [p[0], p[1]], 0.13, 0, 20.0, 20.7, 6) }
    }
  }

  // --- the clock tower
  const tf = [west, north, east, south].map((g, i) => g(TC[0] + [-TH, 0, TH, 0][i], TC[1] + [0, TH, 0, -TH][i]))
  brick.loft([ring(TC, TH, 0), ring(TC, TH, 21.6)])
  // Granite portal stage, with the entrance recessed behind its great arch.
  {
    const px = TC[0] - TH - 0.2, y = 2.85, f = west(px, 0), FL = 3.55
    archWall(granite, f, -y, y, 0, 10.7, 0, 1.55, 1.6, 5.85, 0.19, false)
    box(granite, px, -14.2, -y, y, 0, 10.7, 'bwe')
    // Porch behind the arch: brick walls and a door, set just inside the tower's own front.
    archRing(granite, f, 0, 5.85, 1.6, 2.15, 0.16, D ? 12 : 8, true)
    for (const k of [-1, 1]) bar(granite, f, k * 1.98 - 0.38, k * 1.98 + 0.38, 5.4, 5.85, 0.24)
    const b = west(px + 0.19, 0)
    plate(brick, b, arched(0, 1.55, FL, 5.85, D ? 12 : 8), 0.02)
    plate(win, b, arched(0, 1.2, 5.85, 5.85, 8), 0.06)
    bar(slate, b, -1.1, 1.1, FL, 5.8, 0.06, 0.02)
    if (D) for (const k of [-1, 1]) plate(win, b, rect(k * 0.55 - 0.32, k * 0.55 + 0.32, 4.4, 5.5), 0.1)
    const n = D ? 8 : 4
    for (let i = 0; i < n; i++) box(granite, px - 2.4 + (2.4 * i) / n, px + 0.19, -1.5, 1.5, i ? 1.7 + ((FL - 1.7) * i) / n : 0, 1.7 + ((FL - 1.7) * (i + 1)) / n, 'be')
    for (const k of [-1, 1]) box(granite, px - 1.0, px, k * 2.2 - 0.65, k * 2.2 + 0.65, 0, 3.3, 'be')
    for (const s of [-1.2, -0.4, 0.4, 1.2]) plate(win, f, arched(s, 0.24, 9.2, 9.75, 6), 0.05)
    band(granite, [[-14.2, y], [px, y], [px, -y], [-14.2, -y]], 10.5, 10.75, 0.12)
  }
  // Striped stage with two square-headed windows under granite fans.
  {
    const f = tf[0], n = 5
    for (let i = 0; i < n; i++) { const z = 11.0 + i * 0.68; band(granite, [[-13.9, TH], [TC[0] - TH, TH], [TC[0] - TH, -TH], [-13.9, -TH]], z, z + 0.28, 0.04) }
    for (const k of [-1, 1]) {
      plate(win, f, rect(k * 1.05 - 0.45, k * 1.05 + 0.45, 10.9, 14.2), 0.08)
      prism(granite, f, [[k * 1.05 - 0.6, 14.2], [k * 1.05 + 0.6, 14.2], [k * 1.05 + 1.0, 14.85], [k * 1.05, 15.15], [k * 1.05 - 1.0, 14.85]], 0, 0.12)
      if (D) bar(trim, f, k * 1.05 - 0.45, k * 1.05 + 0.45, 13.05, 13.25, 0.12, 0.08)
    }
  }
  for (const f of tf) {
    // Slit light.
    if (f !== tf[2]) {
      plate(win, f, arched(0, 0.24, f === tf[0] ? 17.2 : 19.0, f === tf[0] ? 19.2 : 20.0, 6), 0.06)
      if (D && f === tf[0]) for (const z of [17.3, 17.95, 18.6, 19.15]) bar(granite, f, -0.75, 0.75, z, z + 0.16, 0.04)
    }
    // Belfry: four open arches, granite round their heads, a balcony before each.
    archWall(brick, f, -TH, TH, 21.6, 26.1, 0, 1.25, 21.6, 23.55, 0.55, true)
    archWall(granite, f, -1.7, 1.7, 23.4, 25.05, 0, 1.25, 23.4, 23.55, 0.08, false, 0.08)
    bar(granite, f, -1.7, 1.7, 25.05, 25.1, 0.08)
    if (D) for (const k of [-1, 1]) { const p = at(f, k * 1.08, 0, -0.28); round(trim, [p[0], p[1]], 0.13, 0.13, 21.6, 23.1, 8); round(trim, [p[0], p[1]], 0.14, 0.26, 23.1, 23.45, 8, true) }
    const sec = (w: number, d: number, z: number) => [at(f, -w, z, 0), at(f, -w * 0.82, z, d), at(f, w * 0.82, z, d), at(f, w, z, 0)]
    const sh = [sec(1.0, 0.12, 20.55), sec(1.35, 0.5, 21.0), sec(1.7, 0.95, 21.4), sec(1.7, 0.95, 21.62)]
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) trim.quad(sh[i][j], sh[i][j + 1], sh[i + 1][j + 1], sh[i + 1][j])
    trim.cap(sh[0], false); trim.cap(sh[3], true)
    if (!D) { // the balustrade as a low wall
      const a = sec(1.65, 0.9, 21.62), b = sec(1.65, 0.9, 22.55), a2 = sec(1.5, 0.76, 21.62), b2 = sec(1.5, 0.76, 22.55)
      for (let j = 0; j < 3; j++) { trim.quad(a[j], a[j + 1], b[j + 1], b[j]); trim.quad(a2[j + 1], a2[j], b2[j], b2[j + 1]); trim.quad(b[j], b[j + 1], b2[j + 1], b2[j]) }
    } else {
      const o = sec(1.68, 0.93, 0), i2 = sec(1.52, 0.77, 0)
      for (const [z0, z1] of [[21.62, 21.76], [22.42, 22.58]]) for (let j = 0; j < 3; j++) {
        const L = (q: V3, z: number): V3 => [q[0], q[1], z]
        trim.quad(L(o[j], z0), L(o[j + 1], z0), L(o[j + 1], z1), L(o[j], z1)); trim.quad(L(i2[j + 1], z0), L(i2[j], z0), L(i2[j], z1), L(i2[j + 1], z1))
        trim.quad(L(o[j], z1), L(o[j + 1], z1), L(i2[j + 1], z1), L(i2[j], z1)); trim.quad(L(i2[j], z0), L(i2[j + 1], z0), L(o[j + 1], z0), L(o[j], z0))
      }
      const post = (s: number, d: number, r = 0.07) => { const p = at(f, s, 0, d); round(trim, [p[0], p[1]], r, r, 21.76, 22.42, 6) }
      for (let i = 0; i <= 9; i++) post(-1.31 + (i * 2.62) / 9, 0.85)
      for (const k of [-1, 1]) for (const t of [0.25, 0.6]) post(k * (1.6 - 0.28 * t), 0.85 * t)
    }
  }
  {
    // Belfry floor and ceiling, seen through the arches, and the bell.
    granite.cap(ring(TC, TH, 21.62), true); brick.cap(ring(TC, TH - 0.5, 25.4), false)
    round(slate, TC, 0.75, 0.4, 22.8, 23.7, D ? 12 : 8, true); round(slate, TC, 0.12, 0.12, 23.7, 25.4, 6)
    slate.cap([[0.75, 0], [0.4, 0.6], [-0.4, 0.6], [-0.75, 0], [-0.4, -0.6], [0.4, -0.6]].map(([x, y]): V3 => [TC[0] + x, TC[1] + y, 22.8]), false)
  }
  const tl: XY[] = [[TC[0] - TH, TH], [TC[0] - TH, -TH], [TC[0] + TH, -TH], [TC[0] + TH, TH]]
  band(trim, tl, 25.1, 25.3, 0.13, true)
  band(trim, tl, 25.95, 26.2, 0.25, true, 0.12)
  // Heavy cornice blocks on the corners carry flared slate skirts; the clock dormers stand between.
  for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
    const cx = TC[0] + sx * (TH + 0.55 - 0.9), cy = TC[1] + sy * (TH + 0.55 - 0.9)
    trim.loft([ring([cx - sx * 0.1, cy - sy * 0.1], 0.72, 25.95), ring([cx, cy], 0.9, 26.55)])
    trim.cap(ring([cx - sx * 0.1, cy - sy * 0.1], 0.72, 25.95), false)
  }
  slate.loft([ring(TC, TH + 0.58, 26.55), ring(TC, 2.55, 27.35), ring(TC, 2.1, 28.5), ring(TC, 1.8, 29.6)])
  for (const f of tf) {
    const w = 1.72, d = 0.08, ez = 29.5, top = 31.0
    prism(brick, f, [[-w, 26.05], [w, 26.05], [w, ez], [0, top - 0.25], [-w, ez]], -2.0, d)
    // Broken pediment: a raking white cornice with short returns.
    for (const k of [-1, 1]) {
      const rake: XY[] = [[k * 2.25, ez - 0.05], [0, top - 0.5], [0, top], [k * 2.25, ez + 0.4]]
      prism(trim, f, k < 0 ? rake : [...rake].reverse(), 0, 0.5)
      bar(trim, f, k * 1.72 - 0.55, k * 1.72 + 0.55, ez - 0.3, ez + 0.06, 0.45)
      const q = (s: number, z: number, e: number) => at(f, k * s, z, e)
      const a = q(2.25, ez + 0.4, 0), b = q(0, top, 0), c = q(0, top, -TH), e = q(2.25, ez + 0.4, -TH + 0.6)
      if (k > 0) slate.quad(a, e, c, b); else slate.quad(b, c, e, a)
    }
    const disc = (r: number, n: number): XY[] => Array.from({ length: n }, (_, i) => [r * Math.cos((2 * Math.PI * i) / n), 27.95 + r * Math.sin((2 * Math.PI * i) / n)])
    const n = D ? 24 : 14
    prism(trim, f, disc(1.05, n), d, d + 0.08)
    plate(clock, f, disc(0.9, n), d + 0.11)
    const hand = (deg: number, l: number, t: number) => {
      const a = (deg * Math.PI) / 180, u: XY = [Math.sin(a), Math.cos(a)], v: XY = [u[1], -u[0]]
      const p = (m: number, j: number): XY => [u[0] * m + v[0] * j, 27.95 + u[1] * m + v[1] * j]
      plate(slate, f, [p(-0.12, -t), p(-0.12, t), p(l, t), p(l, -t)], d + 0.15)
    }
    hand(180, 0.72, D ? 0.055 : 0.09); hand(203, 0.5, D ? 0.075 : 0.11)
    if (D) for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6, u: XY = [Math.sin(a), Math.cos(a)], v: XY = [u[1], -u[0]]
      const p = (m: number, j: number): XY => [u[0] * m + v[0] * j, 27.95 + u[1] * m + v[1] * j]
      plate(slate, f, [p(0.64, 0.05), p(0.64, -0.05), p(0.84, -0.05), p(0.84, 0.05)].reverse(), d + 0.14)
    }
  }
  slate.loft([ring(TC, 1.8, 29.6), ring(TC, 0.12, 35.9)])
  trim.loft([ring(TC, 0.34, 35.45), ring(TC, 0.12, 36.6)])
  round(trim, TC, 0.24, 0.1, 36.55, 36.8, 8, true); round(trim, TC, 0.1, 0.1, 36.8, 37.1, 6); ball(trim, TC, 37.33, 0.27, D ? 10 : 6)

  // --- the round turret and the terracotta porch at its foot, Princess Street
  {
    const c: XY = [-1.35, 10.5], r = 2.55, n = D ? 24 : 14
    round(granite, c, r + 0.12, r + 0.12, 0, 4.6, n, true)
    round(brick, c, r, r, 4.6, EAVE - 0.6, n)
    for (const [z0, z1, d] of [[8.15, 8.45, 0.1], [9.35, 9.6, 0.12], [13.0, 13.22, 0.1], [13.95, 14.5, 0.08]]) { round(granite, c, r + d, r + d, z0, z1, n, true) }
    round(trim, c, r + 0.12, r + 0.45, 14.7, 15.25, n); round(trim, c, r + 0.65, r + 0.75, 15.25, EAVE, n); ringUnder(c, r, r + 0.65, 15.25, n)
    if (D) for (let i = 0; i < 16; i++) { const f = radial(c, (i * Math.PI) / 8, r + 0.05); bar(trim, f, -0.13, 0.13, 14.8, 15.28, 0.55) }
    round(slate, c, r + 0.78, 0.45, EAVE, 18.5, n)
    round(trim, c, 0.62, 0.3, 18.35, 18.8, 8, true); ball(trim, c, 19.05, 0.3, 6)
    for (const a of [40, 90, 140]) {
      const f = radial(c, (a * Math.PI) / 180, r + 0.04)
      bar(win, f, -0.55, 0.55, 9.6, 12.95, 0.05, -0.3); bar(win, f, -0.55, 0.55, 13.22, 13.95, 0.05, -0.3)
      if (D) bar(slate, f, -0.55, 0.55, 11.2, 11.32, 0.09, 0.05)
      if (a > 100) bar(win, f, -0.45, 0.45, 4.9, 8.0, 0.05, -0.3)
    }
    const px0 = -1.5, px1 = 2.2, py = 13.2, f = north((px0 + px1) / 2, py)
    box(brick, px0, px1, 10, py, 0, 8.5, 'bs')
    box(granite, px0 - 0.1, px1 + 0.1, 10, py + 0.1, 0, 3.3, 'bs')
    prism(brick, f, [[-1.95, 8.5], [1.95, 8.5], [1.95, 8.8], [0, 9.6], [-1.95, 8.8]], -2.6, 0.15)
    plate(win, f, arched(0, 0.95, 3.3, 5.9, seg), 0.05)
    archRing(brick, f, 0, 5.9, 0.98, 1.4, 0.2, seg)
    if (D) for (const s of [-1.5, 1.5]) bar(brick, f, s - 0.2, s + 0.2, 3.3, 8.3, 0.16)
    for (let i = 0; i < 3; i++) box(granite, (px0 + px1) / 2 - 1.2, (px0 + px1) / 2 + 1.2, py, py + 1.5 - i * 0.45, 0, 2.3 + i * 0.35, 'bs')
  }
  function ringUnder(c: XY, r0: number, r1: number, z: number, n: number) {
    for (let i = 0; i < n; i++) { const a = (2 * Math.PI * i) / n, b = (2 * Math.PI * (i + 1)) / n, q = (t: number, r: number): V3 => [c[0] + r * Math.cos(t), c[1] + r * Math.sin(t), z]; trim.quad(q(b, r0), q(b, r1), q(a, r1), q(a, r0)) }
  }

  // --- the lower wing behind
  {
    const x1 = 14.9, y0 = -11.0, y1 = 10.5, ez = 13.6
    box(brick, E, x1, y0, y1, 0, ez, 'btw')
    base(E, x1 + 0.12, y0 - 0.12, y1 + 0.12, 4.2, 'bw')
    const p: XY[] = [[E + 0.1, y0], [x1, y0], [x1, y1], [E + 0.1, y1]]
    band(granite, p, 8.15, 8.45, 0.1); band(granite, p, 11.75, 11.95, 0.08)
    band(trim, p, 13.1, ez, 0.5, false, 0.3)
    const o: V3[] = [[E, y0 - 0.5, ez], [x1 + 0.5, y0 - 0.5, ez], [x1 + 0.5, y1 + 0.5, ez], [E, y1 + 0.5, ez]], d: V3[] = [[E, -6.4, 16.1], [12.4, -6.4, 16.1], [12.4, 6.1, 16.1], [E, 6.1, 16.1]]
    slate.loft([o, d]); granite.cap(d, true)
    for (const [f, flip] of [[south(0, y0), 1], [north(0, y1), -1]] as [Face, number][]) for (const c of [2.7, 7.4, 12.1]) {
      if (flip < 0 && c < 4) continue
      for (const k of [-0.8, 0.8]) {
        plate(win, f, arched(flip * (c + k), 0.45, 9.3, 11.6, seg), 0.05)
        if (D) archRing(brick, f, flip * (c + k), 11.6, 0.5, 0.74, 0.12, seg, false)
        if (flip < 0 || c > 8.5) plate(win, f, rect(flip * (c + k) - 0.45, flip * (c + k) + 0.45, 4.8, 7.6), 0.05)
      }
    }
    // The stair bay on the east end.
    // Its walls start inside the wing, so that they run into the roof's slope.
    box(brick, 13.6, 17.5, -6.9, 6.4, 0, 14.95, 'btw'); band(trim, [[13.9, -6.9], [17.5, -6.9], [17.5, 6.4], [13.9, 6.4]], 14.6, 14.95, 0.2)
    slate.quad([13.6, -6.9, 14.95], [17.5, -6.9, 14.95], [17.5, 6.4, 14.95], [13.6, 6.4, 14.95])
  }

  // --- the glazed south porch on its granite ground floor
  {
    const x0 = -7.2, x1 = 7.7, y0 = -14.6, y1 = -10.8, S2 = south(0, y0), W2 = west(x0, 0)
    box(brick, x0, x1, y0, y1, 0, 8.0, 'btn')
    box(granite, x0 - 0.12, x1 + 0.12, y0 - 0.12, y1, 0, 4.3, 'bn')
    const p: XY[] = [[x0, y1], [x0, y0], [x1, y0], [x1, y1]]
    band(trim, p, 7.55, 8.05, 0.45, false, 0.2)
    brick.quad([x0 - 0.5, y0 - 0.5, 8.07], [x1 + 0.5, y0 - 0.5, 8.07], [x1 + 0.5, y1, 8.95], [x0 - 0.5, y1, 8.95])
    trim.tri([x0 - 0.5, y1, 8.05], [x0 - 0.5, y0 - 0.5, 8.05], [x0 - 0.5, y1, 8.95]); trim.tri([x1 + 0.5, y0 - 0.5, 8.05], [x1 + 0.5, y1, 8.05], [x1 + 0.5, y1, 8.95])
    const seg3 = (s: number, w: number): XY[] => [[s - w, 4.5], [s + w, 4.5], [s + w, 6.9], [s + w * 0.5, 7.2], [s - w * 0.5, 7.2], [s - w, 6.9]]
    const b = (x1 - x0) / 4
    for (let i = 0; i < 4; i++) {
      const s = x0 + b * (i + 0.5)
      plate(win, S2, seg3(s, b / 2 - 0.35), 0.05)
      plate(trim, S2, rect(s - 1.3, s + 1.3, 0, 2.9), 0.17)
      if (D) { bar(slate, S2, s - b / 2 + 0.35, s + b / 2 - 0.35, 6.3, 6.42, 0.1, 0.05); bar(slate, S2, s - 0.05, s + 0.05, 4.5, 6.3, 0.1, 0.05); for (const k of [-0.65, 0.65]) plate(win, S2, rect(s + k - 0.3, s + k + 0.3, 0.6, 2.4), 0.21) }
    }
    plate(win, W2, seg3(12.75, 1.4), 0.05)
    if (D) for (let i = 0; i <= 4; i++) stripes({ ...S2, o: [x0 + b * i, y0] }, i ? -0.35 : 0, i < 4 ? 0.35 : 0, 4.4, 7.4)
  }

  // At night the clocks shine and the tower's head is floodlit.
  const floodlight = (p: V3, m: V3) => (Math.hypot(p[0] - TC[0], p[1] - TC[1]) > 5 || m[2] > 0.6 ? 0 : p[2] > 25.5 && p[2] < 32 ? 0.75 : p[2] > 20 && p[2] < 32 ? 0.3 : 0)
  return writeGlb('ilm-new-hanover-courthouse', [
    { part: brick, material: { ...finish('courthouse-brick', 0xb15f50), floodlight } },
    { part: trim, material: { ...PALETTE.trim, color: 0xf3ead9, floodlight } },
    { part: granite, material: { ...finish('courthouse-granite', 0xd2c8b8), floodlight } },
    { part: slate, material: finish('courthouse-slate', 0x7b868c) },
    { part: win, material: PALETTE.window },
    { part: clock, material: finish('neon-clock', 0xf6f1e2) },
  ])
}

if (import.meta.main) {
  for (const [D, file] of [[false, 'ilm-new-hanover-courthouse.glb'], [true, 'ilm-new-hanover-courthouse.detail.glb']] as const) {
    const glb = build(D)
    await Bun.write(join(import.meta.dir, '../models', file), glb)
    console.log(file, glb.length)
  }
}
