/**
 * Stadtbibliothek am Mailänder Platz, Stuttgart (Eun Young Yi, 2008-11).
 *
 *   bun generators/stuttgart-stadtbibliothek.ts
 *     -> models/stuttgart-stadtbibliothek.glb and .detail.glb
 *
 * Frame: anchor 9.1831060, 48.7901759 (centre of the OSM square), bearing 2.7:
 * model north is the BIBLIOTHEK side, west the LIBRARY side. Heights `h` are
 * metres above the paving round the building, 255.68 m a.s.l., which is level
 * on all four sides; LIFT turns them into y. The map's
 * terrain has a false 5 m pit in the path south of the building; its ground fill
 * drags y = 0 about 1.2 m under the paving, so LIFT is 1.4. Where the terrain is
 * drawn unfilled (the website) the plinth shows about 1 m more than it should.
 *
 * Sources
 * - OSM (ODbL): way/107760990: a 44.4 m square, 9 levels.
 * - DOM1, DGM1, DOP20: LGL-BW (2026), www.lgl-bw.de, Datenlizenz Deutschland -
 *   Namensnennung - Version 2.0, https://opengeodata.lgl-bw.de
 * - Photos, all commons.wikimedia.org/wiki/File:...
 *   "A new library - panoramio.jpg", Tim Tregenza, CC BY-SA 3.0 (west, square on)
 *   "StadtBibliothekStuttgart-pjt3-18.jpg", Pjt56, CC BY-SA 4.0 (north-west)
 *   "Stadtbibliothek Stuttgart.jpg", MSeses, CC BY-SA 3.0 (west, 2011)
 *   "Stadtbibliothek Stuttgart Detail.jpg", "... Detail2.JPG", MSeses, CC BY-SA 3.0
 *   "Stadtbibliothek Stuttgart Eingang 1.jpg", "... 2.jpg", Giftzwerg 88, CC BY-SA 3.0 (entrance)
 *   "Stadtbibliothek Stuttgart außensicht.JPG", Cmsfreiberufler, CC BY-SA 4.0 (north-east)
 *   "Stadtbibliothek Stuttgart November 2014.jpg", paiviyk, CC BY-SA 2.0 (south-east)
 *   "Landappbw 494716 1819 Stadtbibliothek Stuttgart-Mitte.jpg", wkrauth, CC0
 *   "Stadtbibliothek Stuttgart Dachterrasse 2012-10.jpg", Mussklprozz, CC BY-SA 3.0 (roof)
 *   "Stadtbibliothek Stuttgart at night.jpg", Pjt56, CC BY-SA 4.0 (night)
 *   "BibliothekMailaenderPlatzNachtaufnahme 2012-01.jpg", Mussklprozz, CC BY-SA 3.0 (night)
 *
 * Measured: plan (OSM), roof deck +38.7, gutter behind the wall +36.8, skylight
 * +40.1 and the two raised roof platforms (DOM1); skylight pattern (DOP20).
 * Counted: 9 bays by 9 storeys on every side, entrance in the fifth bay.
 * Scaled from the square-on photo: bay 4.87 m, storey 4.0 m, wall top 38.8 m,
 * the window in each glass-block field, the railing.
 * Estimated: the depths (glass blocks 0.35 m back, windows 0.6 m, entrance 2 m).
 * Assumed: the south entrance follows the other three (a path leads to it); the
 * service doors in the seventh bay are drawn west and east, where photos show them.
 *
 * Night: the photos show the glass-block fields and the windows lit saturated
 * blue. `neon` glows in its own day colour, and by day the fields are grey, so
 * only the open windows and the doors carry the glow: a navy that reads as a
 * dark hole by day. The fields stay unlit; the closed bays are grey panels.
 * Left out: the word for "library" in four languages near the top of the sides,
 * cut into the wall in its own colour, joints between the concrete panels, and
 * the detached shed and pavilion beside the building (own OSM buildings).
 */
import { writeFileSync } from 'node:fs'
import { Part, writeGlb, type V3 } from './mesh'
import { finish } from './palette'

// The entrance floors stand 0.14 to 0.2 m over the ground the map draws round the walls (1.22 to 1.28).
const LIFT = 1.4, FOOT = -LIFT
const R = 22.2, TOP = 38.8, DECK = 38.7, GUTTER = 36.8
const BAY = 4.87, FLOOR = 4.0, W = 3.95, H = 3.15 // pitch, storey, glass-block field
const sBay = (i: number) => R + (i - 4) * BAY, zBay = (k: number) => 0.2 + k * FLOOR
const SET = 0.35

function build(detail: boolean) {
  const wall = new Part(), blocks = new Part(), dark = new Part(), trim = new Part(), roof = new Part(), glass = new Part()

  // Sides 0 north, 1 east, 2 south, 3 west. s runs left to right seen from
  // outside, 0..2R; d is outward from the wall plane.
  const at = (side: number, s: number, d: number, h: number): V3 => {
    const a = R - s, b = R + d // north side seen from outside: left is east
    const p = [[a, b], [b, -a], [-a, -b], [-b, a]][side]
    return [p[0], p[1], h + LIFT]
  }
  /** Upright face on a side, facing out. */
  const face = (p: Part, side: number, s0: number, s1: number, h0: number, h1: number, d = 0) =>
    p.quad(at(side, s0, d, h0), at(side, s1, d, h0), at(side, s1, d, h1), at(side, s0, d, h1))
  /** The four inner faces of a rectangular hole between depths d0 (front) and d1. */
  const reveal = (p: Part, side: number, s0: number, s1: number, h0: number, h1: number, d0: number, d1: number) => {
    const q = (s: number, d: number, h: number) => at(side, s, d, h)
    p.quad(q(s0, d0, h0), q(s0, d1, h0), q(s0, d1, h1), q(s0, d0, h1))
    p.quad(q(s1, d1, h0), q(s1, d0, h0), q(s1, d0, h1), q(s1, d1, h1))
    p.quad(q(s0, d0, h0), q(s1, d0, h0), q(s1, d1, h0), q(s0, d1, h0))
    p.quad(q(s0, d1, h1), q(s1, d1, h1), q(s1, d0, h1), q(s0, d0, h1))
  }
  /** Axis-aligned box in plan. */
  const box = (p: Part, x0: number, x1: number, y0: number, y1: number, h0: number, h1: number, o: { top?: boolean; bottom?: boolean } = {}) => {
    const ring = (h: number): V3[] => [[x0, y0, h + LIFT], [x1, y0, h + LIFT], [x1, y1, h + LIFT], [x0, y1, h + LIFT]]
    p.loft([ring(h0), ring(h1)])
    if (o.top !== false) p.cap(ring(h1), true)
    if (o.bottom) p.cap(ring(h0), false)
  }
  /** Square ring between half-widths r0 < r1, facing up. */
  const ringUp = (p: Part, r0: number, r1: number, h: number) => {
    const c = (r: number, k: number): V3 => [[-r, -r], [r, -r], [r, r], [-r, r]][k].concat(h + LIFT) as V3
    for (let k = 0; k < 4; k++) p.quad(c(r0, k), c(r1, k), c(r1, (k + 1) % 4), c(r0, (k + 1) % 4))
  }
  const wallsOut = (p: Part, r: number, h0: number, h1: number, inward = false) => {
    for (let side = 0; side < 4; side++) {
      const a = at(side, R - r, r - R, h0), b = at(side, R + r, r - R, h0), c = at(side, R + r, r - R, h1), d = at(side, R - r, r - R, h1)
      if (inward) p.quad(b, a, d, c); else p.quad(a, b, c, d)
    }
  }

  const service = (side: number, i: number, k: number) => k === 0 && i === 6 && (side === 1 || side === 3)
  for (let side = 0; side < 4; side++) {
    // the concrete grid: plinth, blank top band, piers and lintels
    const HEAD = zBay(8) + H, d0 = sBay(4) - W / 2, d1 = sBay(4) + W / 2
    face(wall, side, 0, 2 * R, HEAD, TOP)
    for (let k = 1; k < 9; k++) face(wall, side, 0, 2 * R, zBay(k - 1) + H, zBay(k)) // crosses the piers in one plane and colour
    face(wall, side, 0, d0, FOOT, zBay(0)); face(wall, side, d1, 2 * R, FOOT, zBay(0))
    let s = 0
    for (let i = 0; i <= 9; i++) {
      const e = i < 9 ? sBay(i) - W / 2 : 2 * R
      face(wall, side, s, e, zBay(0), HEAD)
      s = i < 9 ? sBay(i) + W / 2 : s
    }
    for (let i = 0; i < 9; i++) {
      const s0 = sBay(i) - W / 2, s1 = sBay(i) + W / 2, c = sBay(i)
      if (i === 4) face(wall, side, s0, s1, FOOT, 0.02)
      for (let k = 0; k < 9; k++) {
        const h0 = zBay(k), h1 = h0 + H
        if (k === 0 && i === 4) { // entrance: a deep porch, glazed screen, double door
          const g = 0.02, D = -2.0
          reveal(wall, side, s0, s1, g, h1, 0, D)
          face(dark, side, s0, s1, g, h1, D)
          if (detail) {
            for (const x of [-1.15, -0.07, 1.01]) face(trim, side, c + x, c + x + 0.14, g, 2.75, D + 0.07)
            face(trim, side, c - 1.01, c - 0.07, 2.61, 2.75, D + 0.07); face(trim, side, c + 0.07, c + 1.01, 2.61, 2.75, D + 0.07)
            face(trim, side, c - 1.01, c - 0.07, g, 0.2, D + 0.07); face(trim, side, c + 0.07, c + 1.01, g, 0.2, D + 0.07)
          } else face(trim, side, c - 0.1, c + 0.1, g, 2.75, D + 0.07)
          continue
        }
        if (service(side, i, k)) { // white steel doors, almost flush
          reveal(wall, side, s0, s1, h0, h1, 0, -0.12)
          face(trim, side, s0, s1, h0, h1, -0.12)
          if (detail) for (const x of [-0.75, 0.55]) face(wall, side, c + x, c + x + 0.07, h0, h1, -0.06)
          continue
        }
        reveal(wall, side, s0, s1, h0, h1, 0, -SET)
        const w0 = c - 0.72, w1 = c + 0.72, wt = h0 + 2.24
        if (!detail) {
          face(blocks, side, s0, s1, h0, h1, -SET)
          face(i >= 5 && i <= 7 ? roof : dark, side, w0, w1, h0, wt, -SET + 0.07)
          continue
        }
        // glass-block field round the window, its frame standing a little proud
        const F = -SET, f = 0.13, P = F + 0.09
        face(blocks, side, s0, w0 - f, h0, h1, F); face(blocks, side, w1 + f, s1, h0, h1, F); face(blocks, side, w0 - f, w1 + f, wt + f, h1, F)
        face(wall, side, w0 - f, w0, h0, wt + f, P); face(wall, side, w1, w1 + f, h0, wt + f, P); face(wall, side, w0, w1, wt, wt + f, P)
        const q = (s: number, d: number, h: number) => at(side, s, d, h)
        wall.quad(q(w0 - f, F, h0), q(w0 - f, P, h0), q(w0 - f, P, wt + f), q(w0 - f, F, wt + f))
        wall.quad(q(w1 + f, P, h0), q(w1 + f, F, h0), q(w1 + f, F, wt + f), q(w1 + f, P, wt + f))
        wall.quad(q(w0 - f, P, wt + f), q(w1 + f, P, wt + f), q(w1 + f, F, wt + f), q(w0 - f, F, wt + f))
        // bays six to eight have a closed wall behind the window, the rest look into the gallery
        const shut = i >= 5 && i <= 7, back = shut ? -0.42 : -0.6
        reveal(wall, side, w0, w1, h0, wt, P, back)
        face(shut ? roof : dark, side, w0, w1, h0, wt, back)
        // joints of the glass blocks, every second one
        const J = F + 0.06, t = 0.035, xs = [w0 - f - (w0 - f - s0) / 2, w1 + f + (s1 - w1 - f) / 2]
        for (const x of xs) face(wall, side, x - t, x + t, h0, h1, J)
        for (const x of [c - 0.29, c + 0.29]) face(wall, side, x - t, x + t, wt + f, h1, J)
        for (let y = 1; y <= 5; y++) {
          const z = h0 + H * y / 6
          const runs: [number, number][] = z > wt + f ? [[s0, s1]] : [[s0, w0 - f], [w1 + f, s1]]
          for (const [a, b] of runs) face(wall, side, a, b, z - t, z + t, J)
        }
        // railing
        const G = -SET + 0.03
        face(trim, side, w0, w1, h0 + 0.98, h0 + 1.06, G)
        for (let n = 1; n <= 5; n++) face(trim, side, w0 + 1.44 * n / 6 - 0.02, w0 + 1.44 * n / 6 + 0.02, h0, h0 + 0.98, G)
      }
    }
  }

  // ---- roof -----------------------------------------------------------
  const T = R - 0.45, E = 19.5, S = 13.1
  ringUp(wall, T, R, TOP)
  wallsOut(wall, T, GUTTER, TOP, true)
  ringUp(roof, E, T, GUTTER)
  wallsOut(wall, E, GUTTER, DECK)
  type Rect = [number, number, number, number] // x0, x1, y0, y1
  const up = (p: Part, [x0, x1, y0, y1]: Rect, h: number) => { const z = h + LIFT; p.quad([x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]) }
  // deck of steel grating round the skylight, with the open stair cut out of it
  const [x0, x1, y0, y1]: Rect = [13.9, 15.6, 6.6, 15]
  const deck: Rect[] = [[-E, E, -E, -S], [-E, -S, -S, S], [-E, E, y1, E], [-E, S, S, y1], [S, E, -S, y0], [S, x0, y0, y1], [x1, E, y0, y1]]
  for (const r of deck) up(roof, r, DECK)
  up(roof, [x0, x1, y0, y1], GUTTER)
  { // its four walls, facing in
    const z0 = GUTTER + LIFT, z1 = DECK + LIFT, c: [number, number][] = [[x0, y0], [x0, y1], [x1, y1], [x1, y0]]
    c.forEach((a, k) => { const b = c[(k + 1) % 4]; wall.quad([a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]) })
  }
  // the two raised platforms
  box(roof, 16.2, E - 0.1, 6.6, 17.5, DECK, 40.1)
  box(roof, 0.1 - E, -16, -16.5, -5.6, DECK, 40.1)
  // skylight: white kerb, glass, and beams in the pinwheel pattern of its four quarters
  const SKY = 39.95, I = S - 0.55
  wallsOut(trim, S, DECK, 40.12); ringUp(trim, I, S, 40.12); wallsOut(trim, I, SKY, 40.12, true)
  up(glass, [-I, I, -I, I], SKY)
  const beam = (r: Rect) => box(trim, ...r, SKY, 40.08)
  const b = 0.16, third = I / 3
  beam([-I, I, -b, b]); beam([-b, b, b, I]); beam([-b, b, -I, -b])
  for (const n of [1, 2]) {
    const v = third * n
    beam([-v - b, -v + b, b, I]); beam([v - b, v + b, -I, -b]) // north-west and south-east: along
    beam([b, I, v - b, v + b]); beam([-I, -b, -v - b, -v + b]) // north-east and south-west: across
  }
  if (detail) {
    /** Fence on a square: posts and a rail; `gap` is their spacing. */
    const fence = (r: number, h0: number, h1: number, gap: number, w: number) => {
      const n = Math.round(2 * r / gap)
      for (let side = 0; side < 4; side++) for (let k = 0; k < n; k++) {
        const c = at(side, R - r + w + 2 * (r - w) * k / n, r - R - w, 0)
        box(trim, c[0] - w / 2, c[0] + w / 2, c[1] - w / 2, c[1] + w / 2, h0, h1, { top: false })
      }
      const a = r - w * 1.6, o = r - w * 0.4
      wallsOut(trim, o, h1, h1 + 0.08); wallsOut(trim, a, h1, h1 + 0.08, true); ringUp(trim, a, o, h1 + 0.08)
      const c = (q: number, k: number): V3 => [[-q, -q], [q, -q], [q, q], [-q, q]][k].concat(h1 + LIFT) as V3
      for (let k = 0; k < 4; k++) trim.quad(c(o, k), c(a, k), c(a, (k + 1) % 4), c(o, (k + 1) % 4))
    }
    fence(R - 0.1, TOP, TOP + 1.4, 0.62, 0.07)
    fence(E - 0.02, DECK, DECK + 1.1, 1.2, 0.07)
    // lightning rods along the gutter
    for (const x of [-E - 0.3, E + 0.3]) for (const y of [-20.5, -6.5, 6.5, 20.5]) box(trim, x - 0.07, x + 0.07, y - 0.07, y + 0.07, GUTTER, 42.2)
  }

  return writeGlb('stuttgart-stadtbibliothek', [
    { part: wall, material: finish('library-concrete', 0xebe4d6) },
    { part: trim, material: finish('trim', 0xf4f3ee) },
    { part: roof, material: finish('roof', 0x9ea2a4) },
    { part: blocks, material: finish('glass-blocks', 0xb9b7b0) },
    { part: dark, material: finish('neon-openings', 0x0e2060) },
    { part: glass, material: { name: 'glass', color: 0x8fa9ba, roughness: 0.24 } },
  ])
}

for (const detail of [false, true]) writeFileSync(new URL(`../models/stuttgart-stadtbibliothek${detail ? '.detail' : ''}.glb`, import.meta.url), build(detail))
