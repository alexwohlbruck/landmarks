/**
 * Kunstmuseum Stuttgart (Hascher Jehle, 2005): a glass cube on a set-back
 * glazed ground floor, with a cube of rough limestone inside it.
 *
 *   bun generators/stuttgart-kunstmuseum.ts
 *     -> models/stuttgart-kunstmuseum.glb and .detail.glb
 *
 * Frame: anchor 9.1775675, 48.778314, bearing 31.2. Model east (+x) is the
 * Schlossplatz front, model north (+y) the side toward the Koenigsbau, model
 * west the rear on the raised Kleiner Schlossplatz. y = 0 is 249.35 m a.s.l.,
 * 0.3 m under the lowest map terrain below the footprint: Schlossplatz is at
 * 0.3 m, Kleiner Schlossplatz at 5.95 m, as DGM1 and the map both have it.
 *
 * Sources
 * - OSM (ODbL): ways 248949535, 9414302 (cube), 248949536 (set-back ground floor).
 * - DOM1, DGM1, DOP20: LGL-BW (2026), www.lgl-bw.de, Datenlizenz Deutschland -
 *   Namensnennung - Version 2.0, https://opengeodata.lgl-bw.de (surface 2016,
 *   updated 2023): roof 275.96 m a.s.l., both squares, roof panel layout.
 * - Photos, commons.wikimedia.org/wiki/File:...
 *   "Kunstmuseum Stuttgart 2013 01.jpg" and "... 02.jpg", Julian Herzog, CC BY 4.0 (front)
 *   "Kunstmuseum Stuttgart 2021.jpg", Choinowski, CC BY-SA 4.0 (rear and south-west)
 *   "2008-05-13-Kunstmuseum-Stuttgart.jpg", Gunnar Klack, CC BY-SA 4.0 (front and north-east)
 *   "KunstmuseumStuttgart-pjt.jpg", pjt56, CC BY-SA 3.0 (dusk, front: stone cube, floors, slots)
 *   "Königsbau und Kunstmuseum - panoramio.jpg", qwesy qwesy, CC BY 3.0 (dusk, north-east stairs)
 *   "Kunstmuseum Stuttgart.jpg", Jaimrsilva, CC BY-SA 4.0 (night, rear stairs)
 *   "Stuttgart - Kunstmuseum.jpg", Fred Romero, CC BY 2.0 (front, roof grid from below)
 *
 * Measured: plan, roof, plaza levels (OSM, DOM1, DGM1). From photos: seven bays
 * by eight glass rows, floors every second row, stone cube 20 m square and
 * three storeys high (dusk photo, roof panels in the orthophoto), its slots,
 * the piers, the stair positions. Estimated: member sizes, stair widths, the
 * lift housing on the top floor, the top-floor columns.
 * The bottom row is fully frosted, the next five have printed white stripes
 * (drawn at a fraction of their number), the top two are clear.
 * Left out: exhibition lettering on the glass, umbrellas, the Calder sculpture
 * and the open-air stairs either side, which are the square's ground and
 * which the map's terrain already climbs. No photo shows the south-west side
 * of the ground floor; it repeats the other side.
 * Night: the stone cube is lit from the galleries (dusk photos), so it and
 * the floors carry floodlighting; ground-floor glazing glows; the cube's glass
 * stays dark.
 */
import { writeFileSync } from 'node:fs'
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

type R = [number, number, number, number] // x0, x1, y0, y1
const G = 14.65, Z0 = 6.2, Z1 = 26.5, ROW = (Z1 - Z0) / 8, BAY = (2 * G) / 7, STOREY = 2 * ROW
const CX0 = -10, CX1 = 10, CY0 = -10.4, CY1 = 9.9, TOP = Z0 + 3 * STOREY

function build(detail: boolean) {
  const stone = new Part(), steel = new Part(), slab = new Part(), clear = new Part(), frit = new Part(), win = new Part()

  const box = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, skip = '') => {
    const v = (x: number, y: number, z: number): V3 => [x, y, z]
    if (!skip.includes('s')) p.quad(v(x0, y0, z0), v(x1, y0, z0), v(x1, y0, z1), v(x0, y0, z1))
    if (!skip.includes('e')) p.quad(v(x1, y0, z0), v(x1, y1, z0), v(x1, y1, z1), v(x1, y0, z1))
    if (!skip.includes('n')) p.quad(v(x1, y1, z0), v(x0, y1, z0), v(x0, y1, z1), v(x1, y1, z1))
    if (!skip.includes('w')) p.quad(v(x0, y1, z0), v(x0, y0, z0), v(x0, y0, z1), v(x0, y1, z1))
    if (!skip.includes('t')) p.quad(v(x0, y0, z1), v(x1, y0, z1), v(x1, y1, z1), v(x0, y1, z1))
    if (!skip.includes('b')) p.quad(v(x0, y1, z0), v(x1, y1, z0), v(x1, y0, z0), v(x0, y0, z0))
  }

  /** A flat slab made of rectangles minus holes, with walls round every edge. */
  const plate = (p: Part, outer: R, holes: R[], z0: number, z1: number) => {
    const u = (a: number[]) => [...new Set(a)].sort((m, n) => m - n)
    const xs = u([outer[0], outer[1], ...holes.flatMap((h) => [h[0], h[1]])]), ys = u([outer[2], outer[3], ...holes.flatMap((h) => [h[2], h[3]])])
    const full = (i: number, j: number) => {
      if (i < 0 || j < 0 || i >= xs.length - 1 || j >= ys.length - 1) return false
      const x = (xs[i] + xs[i + 1]) / 2, y = (ys[j] + ys[j + 1]) / 2
      return !holes.some((h) => x > h[0] && x < h[1] && y > h[2] && y < h[3])
    }
    for (let i = 0; i < xs.length - 1; i++) for (let j = 0; j < ys.length - 1; j++) if (full(i, j))
      box(p, xs[i], xs[i + 1], ys[j], ys[j + 1], z0, z1, (full(i, j - 1) ? 's' : '') + (full(i, j + 1) ? 'n' : '') + (full(i - 1, j) ? 'w' : '') + (full(i + 1, j) ? 'e' : ''))
  }

  /** The four faces of the cube: s runs along each, d out of it. */
  const FACES: ((s: number, d: number, z: number) => V3)[] = [
    (s, d, z) => [G + d, s, z], (s, d, z) => [-s, G + d, z], (s, d, z) => [-G - d, -s, z], (s, d, z) => [s, -G - d, z],
  ]
  const bar = (p: Part, f: number, s0: number, s1: number, z0: number, z1: number, d0: number, d1: number) => {
    const a = FACES[f](s0, d0, z0), b = FACES[f](s1, d1, z1)
    box(p, Math.min(a[0], b[0]), Math.max(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[1], b[1]), z0, z1)
  }
  const pane = (p: Part, f: number, s0: number, s1: number, z0: number, z1: number) => p.quad(FACES[f](s0, 0, z0), FACES[f](s1, 0, z0), FACES[f](s1, 0, z1), FACES[f](s0, 0, z1))

  // ---- glass skin ----------------------------------------------------------
  const M = detail ? 0.05 : 0.08, C = detail ? 0.1 : 0.15
  for (let f = 0; f < 4; f++) {
    pane(clear, f, -G, G, Z0 + 6 * ROW, Z1)
    if (!detail) pane(frit, f, -G, G, Z0, Z0 + 6 * ROW)
    else {
      pane(frit, f, -G, G, Z0, Z0 + ROW)
      // printed stripes: broad bands, wider spaced in the sixth row, tiled in one plane with the clear glass
      const N = 4
      for (let r = 1; r < 6; r++) for (let k = 0; k < N; k++) {
        const z = Z0 + r * ROW + (k * ROW) / N, share = r === 5 ? 0.42 : 0.66, m = z + (ROW / N) * (1 - share)
        if (r === 1 && k === 0) { // only a few vision slots over the frosted row
          const open = f === 0 ? [2, 4, 6, 7] : f === 1 ? [0, 1, 5, 6] : f === 2 ? [0, 1, 6, 7] : [1, 2, 4, 5]
          const cut = [0, ...open, 7].map((b) => -G + b * BAY)
          for (let i = 0; i < cut.length - 1; i++) if (cut[i + 1] > cut[i] + 0.01) pane(i % 2 ? clear : frit, f, cut[i], cut[i + 1], z, m)
        } else pane(clear, f, -G, G, z, m)
        pane(frit, f, -G, G, m, z + ROW / N)
      }
    }
    for (let k = 1; k < 7; k++) bar(steel, f, -G + k * BAY - M, -G + k * BAY + M, Z0, Z1, -0.08, 0.08)
    for (let r = 1; r < 8; r++) if (detail || r % 2 === 0) bar(steel, f, -G + C, G - C, Z0 + r * ROW - M, Z0 + r * ROW + M, -0.1, 0.1)
  }
  // rails of the tilting panes at the rear
  if (detail) for (const [b0, b1, r] of [[2, 5, 3], [2, 5, 1], [2, 5, 6]]) for (const e of [0, 0.62])
    bar(steel, 2, -G + b0 * BAY, -G + b1 * BAY, Z0 + r * ROW + 0.35 + e, Z0 + r * ROW + 0.35 + e + 0.12, -0.02, 0.24)
  // solid outline: corner posts, roof edge, sill
  for (const [x, y] of [[G, G], [-G, G], [-G, -G], [G, -G]]) box(steel, x - C, x + C, y - C, y + C, Z0, Z1 - 0.1, 'tb')
  const E = G + 0.16, I = G - 0.3
  plate(steel, [-E, E, -E, E], [[-I, I, -I, I]], Z1 - 0.1, Z1 + 0.11)

  // roof: one clear sheet over beams, louvred panels above the stone cube
  clear.quad([-I, -I, Z1], [I, -I, Z1], [I, I, Z1], [-I, I, Z1])
  const BZ = Z1 - 0.62
  for (let k = 1; k < 7; k++) box(steel, -I - 0.05, I + 0.05, -G + k * BAY - 0.12, -G + k * BAY + 0.12, BZ, Z1 - 0.12)
  for (const x of detail ? [-10.2, -6, -2, 2, 6, 10.2] : [-10.2, 0, 10.2]) box(steel, x - 0.12, x + 0.12, -I - 0.05, I + 0.05, BZ - 0.3, BZ, '')
  if (detail) for (let i = 0; i < 5; i++) for (let k = 1; k < 6; k++) {
    const x0 = [-10.2, -6, -2, 2, 6][i] + 0.3, x1 = [-6, -2, 2, 6, 10.2][i] - 0.3, y0 = -G + k * BAY + 0.3
    for (const y of [y0, y0 + 1.95]) box(slab, x0, x1, y, y + 1.65, BZ + 0.05, BZ + 0.15)
  } else box(slab, -9.8, 9.8, -10.2, 10.2, BZ + 0.1, BZ + 0.3)

  // ---- floors, stone cube, stairs --------------------------------------------
  const core: R = [CX0, CX1, CY0, CY1], IN = G - 0.45
  const NS0 = -8.2, NS1 = 2.2 // straight flights along the north side, rising to the rear
  const WS0 = -1.6, WS1 = 4.6 // double flights along the rear
  for (let k = 0; k <= 3; k++) {
    const z = Z0 + k * STOREY, holes: R[] = k === 3 ? [] : [core]
    if (k > 0) { holes.push([NS0, -1.4, CY1, CY1 + 2.0]); holes.push([CX0 - 2.4, CX0, WS0, WS1]) }
    if (k === 0) continue
    plate(slab, [-IN, IN, -IN, IN], holes, z - 0.42, z)
  }
  if (detail) for (let k = 0; k < 3; k++) { // gallery ceilings lie on their edge beams
    const z = Z0 + (k + 1) * STOREY
    for (let f = 0; f < 4; f++) bar(steel, f, -IN, IN, z - 0.34, z - 0.08, -0.38, -0.24)
  }

  // the stone cube with its tall slots
  type Slot = [number, number, number] // face, centre along it, storey
  const slots: Slot[] = [[0, -5.6, 2], [0, -8.2, 1], [0, 0.4, 1], [0, -2.6, 0], [3, -4, 2], [3, 4.5, 1], [3, -2, 0], [1, -5.8, 0], [1, -6.4, 1], [1, -5.4, 2], [2, 7.4, 0], [2, 7.4, 1], [2, 7.4, 2]]
  const wallOf = (f: number): [(s: number, d: number, z: number) => V3, number, number] => f === 0 ? [(s, d, z) => [CX1 + d, s, z], CY0, CY1] : f === 1 ? [(s, d, z) => [-s, CY1 + d, z], -CX1, -CX0]
    : f === 2 ? [(s, d, z) => [CX0 - d, -s, z], -CY1, -CY0] : [(s, d, z) => [s, CY0 - d, z], CX0, CX1]
  for (let f = 0; f < 4; f++) {
    const [at, s0, s1] = wallOf(f)
    for (let k = 0; k < 3; k++) {
      const z0 = Z0 + k * STOREY - (k ? 0.42 : 0), z1 = Z0 + (k + 1) * STOREY - 0.42, floor = Z0 + k * STOREY + (k ? 0 : 0.06)
      const q = (p: Part, a: number, b: number, za: number, zb: number, d = 0) => p.quad(at(a, d, za), at(b, d, za), at(b, d, zb), at(a, d, zb))
      const mine = slots.filter((o) => o[0] === f && o[2] === k), w = 0.75, h = 3.4
      if (!mine.length || !detail) { q(stone, s0, s1, z0, z1); for (const o of mine) q(steel, o[1] - w, o[1] + w, floor, floor + h, 0.06); continue }
      const c = mine[0][1]
      q(stone, s0, c - w, z0, z1); q(stone, c + w, s1, z0, z1); q(stone, c - w, c + w, floor + h, z1)
      if (floor > z0) q(stone, c - w, c + w, z0, floor)
      const D = -0.7
      stone.quad(at(c - w, 0, floor), at(c - w, D, floor), at(c - w, D, floor + h), at(c - w, 0, floor + h))
      stone.quad(at(c + w, D, floor), at(c + w, 0, floor), at(c + w, 0, floor + h), at(c + w, D, floor + h))
      stone.quad(at(c - w, D, floor + h), at(c + w, D, floor + h), at(c + w, 0, floor + h), at(c - w, 0, floor + h))
      slab.quad(at(c - w, 0, floor), at(c + w, 0, floor), at(c + w, D, floor), at(c - w, D, floor))
      q(steel, c - w, c + w, floor, floor + h, D)
    }
    if (detail) { // broken-faced blocks: shallow proud courses, irregular in length
      let seed = 7 + f * 13
      const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
      for (let k = 0; k < 3; k++) for (let c = 0; c < 6; c++) {
        const z = Z0 + k * STOREY + 0.2 + c * 0.72
        for (let s = s0 + 0.3 + rnd() * 1.5; s < s1 - 1.6;) {
          const l = 0.9 + rnd() * 1.5, e = Math.min(s + l, s1 - 0.2)
          const hit = slots.some((o) => o[0] === f && o[2] === k && e > o[1] - 1 && s < o[1] + 1 && z < Z0 + k * STOREY + 3.9)
          if (!hit && rnd() < 0.55) {
            const d = 0.08 + rnd() * 0.08, zz = z + 0.6, p = (a: number, b: number, za: number, zb: number) => {
              stone.quad(at(a, d, za), at(b, d, za), at(b, d, zb), at(a, d, zb))
              stone.quad(at(a, 0, zb), at(a, d, zb), at(b, d, zb), at(b, 0, zb)); stone.quad(at(a, 0, za), at(b, 0, za), at(b, d, za), at(a, d, za))
              stone.quad(at(a, 0, za), at(a, d, za), at(a, d, zb), at(a, 0, zb)); stone.quad(at(b, d, za), at(b, 0, za), at(b, 0, zb), at(b, d, zb))
            }
            p(s, e, z, zz)
          }
          s = e + 0.25 + rnd() * 1.4
        }
      }
    }
  }

  /** A sloping flight in the x or y direction: solid string, steps in the detail model. */
  const flight = (axis: 'x' | 'y', a: number, b: number, z0: number, z1: number, c0: number, c1: number) => {
    // a: foot, b: head, c0..c1: the width; thickness hangs below the slope
    const T = 0.42, v = (s: number, c: number, z: number): V3 => axis === 'x' ? [s, c, z] : [c, s, z]
    const flip = (b > a) === (axis === 'x')
    const q = (p: Part, A: V3, B: V3, C2: V3, D: V3) => flip ? p.quad(A, B, C2, D) : p.quad(D, C2, B, A)
    q(slab, v(a, c0, z0), v(b, c0, z1), v(b, c1, z1), v(a, c1, z0))
    q(slab, v(a, c1, z0 - T), v(b, c1, z1 - T), v(b, c0, z1 - T), v(a, c0, z0 - T))
    q(slab, v(a, c0, z0 - T), v(b, c0, z1 - T), v(b, c0, z1), v(a, c0, z0))
    q(slab, v(a, c1, z0), v(b, c1, z1), v(b, c1, z1 - T), v(a, c1, z0 - T))
    q(slab, v(a, c0, z0), v(a, c1, z0), v(a, c1, z0 - T), v(a, c0, z0 - T))
    q(slab, v(b, c0, z1 - T), v(b, c1, z1 - T), v(b, c1, z1), v(b, c0, z1))
    if (!detail) return
    const N = 9 // half the real risers
    for (let i = 0; i < N; i++) {
      const s = a + ((b - a) * i) / N, e = a + ((b - a) * (i + 1)) / N, z = z0 + ((z1 - z0) * (i + 1)) / N
      const lo = z0 + ((z1 - z0) * i) / N
      const p0 = v(s, c0 + 0.12, lo), p1 = v(s, c1 - 0.12, lo), p2 = v(s, c1 - 0.12, z), p3 = v(s, c0 + 0.12, z), p4 = v(e, c0 + 0.12, z), p5 = v(e, c1 - 0.12, z)
      q(slab, p3, p4, p5, p2); q(slab, p1, p0, p3, p2)
      if (flip) { slab.tri(p0, p4, p3); slab.tri(p1, p2, p5) } else { slab.tri(p0, p3, p4); slab.tri(p1, p5, p2) }
    }
    for (const c of [c0, c1 - 0.08]) { // handrail on posts
      q(steel, v(a, c, z0 + 0.92), v(b, c, z1 + 0.92), v(b, c + 0.08, z1 + 0.92), v(a, c + 0.08, z0 + 0.92))
      q(steel, v(a, c + 0.08, z0 + 0.8), v(b, c + 0.08, z1 + 0.8), v(b, c, z1 + 0.8), v(a, c, z0 + 0.8))
      q(steel, v(a, c, z0 + 0.8), v(b, c, z1 + 0.8), v(b, c, z1 + 0.92), v(a, c, z0 + 0.92))
      q(steel, v(a, c + 0.08, z0 + 0.92), v(b, c + 0.08, z1 + 0.92), v(b, c + 0.08, z1 + 0.8), v(a, c + 0.08, z0 + 0.8))
      for (let i = 0; i <= 4; i++) {
        const s = a + (b - a) * (0.03 + 0.235 * i), z = z0 + (z1 - z0) * (0.03 + 0.235 * i)
        const [x0, x1, y0, y1] = axis === 'x' ? [s - 0.04, s + 0.04, c, c + 0.08] : [c, c + 0.08, s - 0.04, s + 0.04]
        box(steel, x0, x1, y0, y1, z - 0.05, z + 0.86, 'tb')
      }
    }
  }
  for (let k = 0; k < 3; k++) {
    const z = Z0 + k * STOREY
    flight('x', NS1, NS0, z, z + STOREY - 0.02, CY1 + 0.15, CY1 + 1.85)
    flight('y', WS0 + 0.05, WS1 - 1.2, z, z + ROW, CX0 - 1.2, CX0 - 0.15)
    flight('y', WS1 - 1.2, WS0, z + ROW, z + STOREY - 0.02, CX0 - 2.35, CX0 - 1.3)
    box(slab, CX0 - 2.35, CX0 - 0.15, WS1 - 1.2, WS1, z + ROW - 0.42, z + ROW)
  }

  // top floor: columns, lift housing
  for (const x of [-10.2, 0, 10.2]) for (const y of [-10.46, 10.46]) box(slab, x - 0.2, x + 0.2, y - 0.2, y + 0.2, TOP, BZ - 0.3, 'tb')
  box(slab, -9.6, -5.8, -9.6, -4.2, TOP, BZ - 0.4, 'b')
  if (detail) { // openings of the lift housing, balustrade of the terrace, bar
    for (const y of [-8.4, -6.4]) steel.quad([-5.74, y - 0.6, TOP], [-5.74, y + 0.6, TOP], [-5.74, y + 0.6, TOP + 2.3], [-5.74, y - 0.6, TOP + 2.3])
    box(slab, -3, -1.8, -6, 5, TOP, TOP + 1.1, 'b')
    for (const y of [-6, -2, 2, 6]) for (const x of [4.5, 8.5, 12]) { box(steel, x - 0.6, x + 0.6, y - 0.6, y + 0.6, TOP + 0.68, TOP + 0.76); box(steel, x - 0.06, x + 0.06, y - 0.06, y + 0.06, TOP, TOP + 0.7, 'tb') }
  }

  // ---- ground floor ----------------------------------------------------------
  const F = 10.9, B0 = -12.2, B1 = 13.6, W0 = -G + 0.1, SOF = 5.72, GR = 0.3
  plate(steel, [-E, E, -E, E], [], SOF, Z0)
  slab.quad([-IN, -IN, Z0 + 0.06], [IN, -IN, Z0 + 0.06], [IN, IN, Z0 + 0.06], [-IN, IN, Z0 + 0.06]) // first gallery floor on the deck
  for (const [a, b, c, d] of [[-IN, -IN, IN, -IN], [IN, -IN, IN, IN], [IN, IN, -IN, IN], [-IN, IN, -IN, -IN]]) slab.quad([a, b, Z0], [c, d, Z0], [c, d, Z0 + 0.06], [a, b, Z0 + 0.06])
  box(slab, W0, F + 0.1, B0 - 0.1, B1 + 0.1, 0, GR + 0.05, 'bt') // plinth: only its rim shows
  for (const [x0, x1, y0, y1] of [[F, F + 0.1, B0 - 0.1, B1 + 0.1], [7, F, B0 - 0.1, B0], [7, F, B1, B1 + 0.1]]) slab.quad([x0, y0, GR + 0.05], [x1, y0, GR + 0.05], [x1, y1, GR + 0.05], [x0, y1, GR + 0.05])
  box(win, W0, F, B0, B1, GR + 0.05, SOF, 'tbw')
  slab.quad([W0, B1, GR + 0.05], [W0, B0, GR + 0.05], [W0, B0, SOF], [W0, B1, SOF])
  for (const y of [-5.4, 2.6]) box(slab, F, F + 0.85, y - 0.55, y + 0.55, 0, SOF, 'tbw')
  // corner posts and mullions
  const mull = (x: number, y: number, dx: number, dy: number) => box(steel, x - dx, x + dx, y - dy, y + dy, GR + 0.05, SOF, 'tb')
  const m = detail ? 0.07 : 0.12
  mull(F, B0, 0.16, 0.16); mull(F, B1, 0.16, 0.16)
  const ny = detail ? 13 : 6
  for (let k = 1; k < ny; k++) { const y = B0 + ((B1 - B0) * k) / ny; if (Math.abs(y + 5.4) > 0.75 && Math.abs(y - 2.6) > 0.75 && !(y > -3.7 && y < 0.9)) mull(F, y, 0.08, m) }
  const nx = detail ? 12 : 6
  for (let k = 1; k < nx; k++) { const x = W0 + ((F - W0) * k) / nx; mull(x, B0, m, 0.08); mull(x, B1, m, 0.08) }
  if (detail) for (const [x0, x1, y0, y1] of [[F - 0.08, F + 0.08, 0.9, 2.05], [F - 0.08, F + 0.08, 3.15, B1 - 0.16], [F - 0.08, F + 0.08, B0 + 0.16, -5.95]]) box(steel, x0, x1, y0, y1, 3.1, 3.24)
  // entrance: a framed row of glass doors between the piers
  box(slab, F, F + 0.5, -3.7, 0.9, 2.95, 3.3, 'w')
  for (const y of detail ? [-3.62, -2.5, -1.4, -0.3, 0.82] : [-3.6, -1.4, 0.8]) box(slab, F, F + 0.3, y - 0.09, y + 0.09, GR + 0.05, 2.95, 'wtb')
  if (detail) { // soffit lights along the overhang
    for (let k = 0; k < 11; k++) box(slab, 12.6, 12.85, -12.5 + k * 2.5, -12.25 + k * 2.5, SOF - 0.07, SOF, 't')
  }

  const inside = (p: V3) => (p[2] > Z0 - 0.05 && p[2] < TOP - 0.05 ? 1 : 0)
  return writeGlb('stuttgart-kunstmuseum', [
    { part: stone, material: { ...finish('kunstmuseum-stone', 0xe2cda2), floodlight: (_p: V3, n: V3) => (n[2] > 0.5 ? 0.5 : 1) } },
    { part: slab, material: { ...finish('kunstmuseum-concrete', 0xd6d3c8), floodlight: (p: V3) => inside(p) * 0.75 } },
    { part: steel, material: finish('kunstmuseum-steel', 0x7d898a) },
    { part: win, material: { ...PALETTE.window, color: 0x5f7f86 } },
    { part: frit, material: { ...finish('glass-2', 0xc3ddda, 0.24), opacity: 0.38, doubleSided: true } },
    { part: clear, material: { ...finish('glass', 0x7cc8d2, 0.24), opacity: 0.24, doubleSided: true } },
  ])
}

writeFileSync('models/stuttgart-kunstmuseum.glb', build(false))
writeFileSync('models/stuttgart-kunstmuseum.detail.glb', build(true))
