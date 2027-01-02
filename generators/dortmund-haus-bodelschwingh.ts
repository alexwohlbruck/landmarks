/**
 * Haus Bodelschwingh (Schloss Bodelschwingh), Dortmund: a moated Renaissance
 * house standing straight in the water. Two wings meet in an L, with three
 * scrolled gables (south, east, west); an entrance tower with a spire that
 * turns from square to octagon; a low bay with a bell roof beside it; two
 * corner towers with curved hoods and lanterns; a terrace on arches in the
 * north corner; a big sloping buttress against the east gable; and the stone
 * bridge from the outer bailey.
 *
 * Frame: anchor 7.362318, 51.550806 (centroid of the OSM outline), bearing
 * 332.3. Model +y runs along the long wing to the NNW, +x to the ENE. The
 * entrance front faces -x.
 *
 * Sources
 *  - OpenStreetMap way/27474314 (outline; ODbL). The outline leaves out the
 *    terrace, the buttress and the bridge, and has no parts or heights. The
 *    bridge is only the road way/52783598 (service, bridge=yes), not a building.
 *  - DOM/DGM surface and terrain models, DOP orthophoto and LoD2 solids, Geobasis
 *    NRW, dl-de/zero-2-0, https://www.opengeodata.nrw.de/produkte/geobasis/
 *    (LoD2 gives the plan and the eaves; its ridges are wrong here.)
 *  Photos (Wikimedia Commons):
 *  - Wasserschloss-bodelschwing.jpg — Tbachner, Public domain: east side from above eye level, dormers, buttress
 *    https://commons.wikimedia.org/wiki/File:Wasserschloss-bodelschwing.jpg
 *  - Bodelschwingh v S1.JPG — Beckstet, CC BY-SA 3.0: south-west, all heights
 *    https://commons.wikimedia.org/wiki/File:Bodelschwingh_v_S1.JPG
 *  - Dortmund - Schloßstraße - Haus Bodelschwingh 09 ies.jpg — Frank Vincentz, CC BY-SA 3.0: south-west, 2013
 *    https://commons.wikimedia.org/wiki/File:Dortmund_-_Schlo%C3%9Fstra%C3%9Fe_-_Haus_Bodelschwingh_09_ies.jpg
 *  - Dortmund - Schloßstraße - Haus Bodelschwingh 10 ies.jpg — Frank Vincentz, CC BY-SA 3.0: bridge
 *    https://commons.wikimedia.org/wiki/File:Dortmund_-_Schlo%C3%9Fstra%C3%9Fe_-_Haus_Bodelschwingh_10_ies.jpg
 *  - Dortmund - Schloßstraße - Haus Bodelschwingh 11 ies.jpg — Frank Vincentz, CC BY-SA 3.0: south gable
 *    https://commons.wikimedia.org/wiki/File:Dortmund_-_Schlo%C3%9Fstra%C3%9Fe_-_Haus_Bodelschwingh_11_ies.jpg
 *  - Dortmund - Schloßstraße - Haus Bodelschwingh 13 ies.jpg — Frank Vincentz, CC BY-SA 3.0: west towers and gable
 *    https://commons.wikimedia.org/wiki/File:Dortmund_-_Schlo%C3%9Fstra%C3%9Fe_-_Haus_Bodelschwingh_13_ies.jpg
 *  - Dortmund - Schloßstraße - Haus Bodelschwingh 14 ies.jpg — Frank Vincentz, CC BY-SA 3.0: bay and portal
 *    https://commons.wikimedia.org/wiki/File:Dortmund_-_Schlo%C3%9Fstra%C3%9Fe_-_Haus_Bodelschwingh_14_ies.jpg
 *  - Dortmund - Schloßstraße - Haus Bodelschwingh 18 ies.jpg — Frank Vincentz, CC BY-SA 3.0: east side
 *    https://commons.wikimedia.org/wiki/File:Dortmund_-_Schlo%C3%9Fstra%C3%9Fe_-_Haus_Bodelschwingh_18_ies.jpg
 *  - Grundriss Haus Bodelschwingh.svg — Sir Gawain, CC BY-SA 3.0: plan of the main house
 *    https://commons.wikimedia.org/wiki/File:Grundriss_Haus_Bodelschwingh.svg
 *  - Haus Bodelschwingh Westansicht.jpg — Martin aka Maha, CC BY 2.0: south
 *    https://commons.wikimedia.org/wiki/File:Haus_Bodelschwingh_Westansicht.jpg
 *  - Haus-Bodelschwingh.JPG — Übersetzungsbüro Nastula, CC BY-SA 4.0: south-west, close
 *    https://commons.wikimedia.org/wiki/File:Haus-Bodelschwingh.JPG
 *  - HausBodelOstv3.jpg — DerGoleb, CC BY-SA 4.0: east side square on
 *    https://commons.wikimedia.org/wiki/File:HausBodelOstv3.jpg
 *  - Schloss Bodelschwingh 04.jpg — Hans-Peter Eckhardt at de.wikipedia, CC BY-SA 2.0 de: south-east tower
 *    https://commons.wikimedia.org/wiki/File:Schloss_Bodelschwingh_04.jpg
 *  - Schloss Bodelschwingh Dortmund.jpg — Lucas Kaufmann, CC BY-SA 4.0: north-east with the terrace
 *    https://commons.wikimedia.org/wiki/File:Schloss_Bodelschwingh_Dortmund.jpg
 *  - Schloss Bodelschwingh Rückansicht.JPG — Birgit Schultz, CC BY-SA 3.0: north-west with the terrace
 *    https://commons.wikimedia.org/wiki/File:Schloss_Bodelschwingh_R%C3%BCckansicht.JPG
 *  - Schloss Bodelschwingh.jpg — ThePhotographist, CC BY-SA 3.0 de: north-east
 *    https://commons.wikimedia.org/wiki/File:Schloss_Bodelschwingh.jpg
 *  - Schlossbrücke Bodelschwingh.jpg — Lucas Kaufmann, CC BY-SA 4.0: north-west tower and bridge
 *    https://commons.wikimedia.org/wiki/File:Schlossbr%C3%BCcke_Bodelschwingh.jpg
 *  - Seitenansicht Schloss Bodelschwingh.jpg — Lucas Kaufmann, CC BY-SA 4.0: west front, stair to the cellar door
 *    https://commons.wikimedia.org/wiki/File:Seitenansicht_Schloss_Bodelschwingh.jpg
 *  - Wasserschloss Bodelschwingh Dortmund.jpg — Lucas Kaufmann, CC BY-SA 4.0: newest sunlit view of the west and south (2016): shutter colours
 *    https://commons.wikimedia.org/wiki/File:Wasserschloss_Bodelschwingh_Dortmund.jpg
 *  - Wasserschloss Dortmund.jpg — Lucas Kaufmann, CC BY-SA 4.0: north-east, 2019
 *    https://commons.wikimedia.org/wiki/File:Wasserschloss_Dortmund.jpg
 *
 * Measured
 *  - Plan of house and towers: OSM and LoD2, which agree to 0.1 m. Bridge,
 *    dormers, terrace and buttress: orthophoto and surface model.
 *  - Heights: seven photos were fitted with a pinhole camera to the plan corners
 *    at the water line (residuals mostly under 6 px, 0.1 to 0.2 m on the
 *    walls), then heights, windows and gable outlines were read from them:
 *    courses 8.0, eaves 12.5, gable strings 15.8 / 18.1 / 21.3, chimney
 *    heads 24.3, spire 25.0, south-east tower 14.2 / 22.1, north-west tower
 *    13.9 / 21.2 m above the water line datum. The surface model agrees for the
 *    ridge (22.5) and the chimney heads (24.5).
 * Counted from photos: every window, shutter and dormer (east 4+3, north 3+2,
 *    west 3+2+1), arches, columns, corbels approximately.
 * Estimated: the west slope's saddle roof behind the entrance tower, the
 *    depth of all relief, balusters (coarser than real), corner stones, wall
 *    anchors (simplified), the vane shapes, bridge arch radii (from oblique views),
 *    the terrace's third arch (partly hidden by the tower), underside of the terrace.
 * From the plan only: the terrace door at x = -4.6 (its glazing is invented).
 * Not seen: the walls behind the entrance tower and the north side of the bridge's
 *    first bay; the south-east tower's north face shows no windows in the photos.
 * Left out: flower tubs on the parapets, the short plain anchors along the
 *    courses, roof hooks, the iron window guards.
 * Shutters: some were missing or black on the south gable in 2010 to 2013. The model
 *    follows the 2016 photo, with red pairs throughout.
 *
 * Bridge deck: OSM's service road runs over it and the map draws that road, so
 *    the masonry stops 0.25 m under the real deck (2.4 instead of about 2.65 m).
 *
 * Night: no night photo of the house was found, so only the real windows are lit;
 *    no floodlighting, and the portal, the blind windows of the north-west
 *    tower and the gable ovals stay dark.
 *
 * Ground: y = 0 is the lowest map terrain, 85.06 m, about 0.1 m under the water
 *    line. The terrain shows the moat flat, so all walls run straight down into
 *    it. The bank (about 2 m up) meets the bridge at x = -35; the model runs on to -36.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { bar, block, box, earclip, face, grow, panel, poly, railing, type Face, type XY } from './dortmund-opernhaus'
import { writeFileSync } from 'node:fs'

// ===== Plan (x along bearing 62.3 deg, y along 332.3 deg; metres) ============
const BX0 = -5.7, BX1 = 9.5, BY0 = -14.25, WY0 = 2.65, WY1 = 12.7, WX0 = -10.05
const RX = 1.9, RY = 7.7 // ridges of the long wing (along y) and the cross wing (along x)
const EAVE = 12.45, RIDGE = 22.6, OV = 0.3, GT = 0.55
const TWR = { x0: WX0, x1: -5.6, y0: -1.57, y1: 3.79, top: 17.4 }
const BAY = { x0: -10, x1: BX0, y0: -6.3, y1: -1.57, top: 7.75 }
const SE = { x0: 7.74, x1: 14, y0: -20, y1: -13.85, top: 14.2 }
const NW = { x0: -15.1, x1: -8.15, y0: 11.65, y1: 18.75, top: 13.75 }
const COURSE = 8

type Side = { F: Face; k: 1 | -1 }
/** Wall planes with world coordinates along them: S and N take x, E and W take y. */
const S = (y: number): Side => ({ F: face([0, y], [1, y]), k: 1 })
const E = (x: number): Side => ({ F: face([x, 0], [x, 1]), k: 1 })
const N = (y: number): Side => ({ F: face([0, y], [-1, y]), k: -1 })
const W = (x: number): Side => ({ F: face([x, 0], [x, -1]), k: -1 })
const on = (part: Part, A: Side, c0: number, c1: number, z0: number, z1: number, d0: number, d1: number, skip = '') => {
  const a = A.k * c0, b = A.k * c1
  box(part, A.F, Math.min(a, b), Math.max(a, b), z0, z1, d0, d1, skip)
}
const rect = (r: { x0: number; x1: number; y0: number; y1: number }): XY[] => [[r.x0, r.y0], [r.x1, r.y0], [r.x1, r.y1], [r.x0, r.y1]]

export function build(detail: boolean) {
  const wall = new Part(), stone = new Part(), slate = new Part(), win = new Part(), red = new Part(), white = new Part()

  // ----- small parts ----------------------------------------------------------
  /** A window: stone frame, glass, white glazing bars, shutters (l, r as seen from outside). */
  const window = (A: Side, c: number, z0: number, z1: number, w = 1.2, o: { sh?: string; bars?: boolean; blind?: boolean; small?: boolean; low?: boolean; sw?: number } = {}) => {
    const s = A.k * c, h = w / 2, F = A.F, small = o.small ?? w < 0.9
    if (!detail && o.low === false) return
    const fw = small ? 0.13 : 0.16
    if (detail) {
      box(stone, F, s - h - fw, s - h, z0, z1, 0, 0.13)
      box(stone, F, s + h, s + h + fw, z0, z1, 0, 0.13)
      box(stone, F, s - h - fw, s + h + fw, z1, z1 + fw, 0, 0.13)
      box(stone, F, s - h - fw - 0.05, s + h + fw + 0.05, z0 - 0.15, z0, 0, 0.2)
    }
    if (!o.blind) panel(win, F, { s0: s - h, s1: s + h, z0, z1 }, detail ? 0.065 : 0.07)
    if (detail && !o.blind && (o.bars ?? true)) {
      const m = 0.045, t = z0 + (z1 - z0) * 0.64
      if (small) { box(white, F, s - m, s + m, z0, z1, 0.06, 0.125, 'tb'); box(white, F, s - h, s - m, (z0 + z1) / 2 - m, (z0 + z1) / 2 + m, 0.06, 0.125, 'lr'); box(white, F, s + m, s + h, (z0 + z1) / 2 - m, (z0 + z1) / 2 + m, 0.06, 0.125, 'lr') } else {
        box(white, F, s - h, s - h + 0.08, z0, z1, 0.06, 0.125, 'ltb'); box(white, F, s + h - 0.08, s + h, z0, z1, 0.06, 0.125, 'rtb')
        box(white, F, s - h + 0.08, s + h - 0.08, z0, z0 + 0.08, 0.06, 0.125, 'lrb'); box(white, F, s - h + 0.08, s + h - 0.08, z1 - 0.08, z1, 0.06, 0.125, 'lrt')
        box(white, F, s - 0.05, s + 0.05, z0 + 0.08, z1 - 0.08, 0.06, 0.125, 'tb')
        for (const e of [-1, 1]) {
          const a = e < 0 ? s - h + 0.08 : s + 0.05, b = e < 0 ? s - 0.05 : s + h - 0.08
          box(white, F, a, b, t - 0.06, t + 0.06, 0.06, 0.125, 'lr')
          box(white, F, a, b, z0 + (t - z0) / 2 - 0.03, z0 + (t - z0) / 2 + 0.03, 0.06, 0.125, 'lr')
        }
      }
    }
    const sw = o.sw ?? w / 2, g = detail ? fw : 0
    for (const e of o.sh ?? '') {
      const a = e === 'l' ? s - h - g - sw : s + h + g
      box(red, F, a, a + sw, z0 - 0.03, z1 + 0.03, 0, detail ? 0.16 : 0.14)
      if (detail) for (const q of [0.05, 0.47, 0.9]) box(red, F, a + 0.03, a + sw - 0.03, z0 + (z1 - z0) * q, z0 + (z1 - z0) * q + 0.1, 0.15, 0.2)
    }
  }
  const course = (A: Side, c0: number, c1: number, z: number, low = true, d = 0.16, skip = '') => { if (detail || low) on(stone, A, c0, c1, z - 0.11, z + 0.11, 0, detail ? d : d + 0.04, skip) }
  /** Curled iron wall anchor: a stem with a pair of small scrolls on either side. */
  const anchor = (A: Side, c: number, z: number) => {
    if (!detail) return
    const s = A.k * c, F = A.F, n = 6, d = 0.1
    box(slate, F, s - 0.04, s + 0.04, z - 0.52, z + 0.52, 0, d)
    for (const cx of [-0.17, 0.17]) for (const cz of [-0.17, 0.17]) for (let i = 0; i < n; i++) {
      const p = (k: number, r: number, q: number): V3 => F.P(s + cx + Math.sin((k * 2 * Math.PI) / n) * 0.145 * r, z + cz + Math.cos((k * 2 * Math.PI) / n) * 0.165 * r, q)
      poly(slate, [p(i, 1, d - 0.01), p(i + 1, 1, d - 0.01), p(i + 1, 0.55, d - 0.01), p(i, 0.55, d - 0.01)], [F.n[0], F.n[1], 0])
      const a = ((i + 0.5) * 2 * Math.PI) / n, o: V3 = [F.t[0] * Math.sin(a), F.t[1] * Math.sin(a), Math.cos(a)]
      poly(slate, [p(i, 1, 0), p(i + 1, 1, 0), p(i + 1, 1, d - 0.01), p(i, 1, d - 0.01)], o)
      poly(slate, [p(i, 0.55, 0), p(i + 1, 0.55, 0), p(i + 1, 0.55, d - 0.01), p(i, 0.55, d - 0.01)], o.map((v: number) => -v) as V3)
    }
  }
  const ball = (x: number, y: number, z: number, r: number) => {
    const n = 8, m = 4, p = (i: number, j: number): V3 => [Math.sin((Math.PI * j) / m) * Math.cos((2 * Math.PI * i) / n), Math.sin((Math.PI * j) / m) * Math.sin((2 * Math.PI * i) / n), -Math.cos((Math.PI * j) / m)]
    const at = (q: V3): V3 => [x + q[0] * r, y + q[1] * r, z + q[2] * r]
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
      const a = p(i, j), b = p(i + 1, j), c = p(i + 1, j + 1), d = p(i, j + 1)
      if (j > 0) stone.tri(at(a), at(b), at(c), undefined, undefined, undefined, [a, b, c])
      if (j < m - 1) stone.tri(at(a), at(c), at(d), undefined, undefined, undefined, [a, c, d])
    }
  }
  /** Walls of an outline, from the bottom of the moat. */
  const walls = (p: XY[], top: number, skip: number[] = []) => p.forEach((a: XY, i: number) => { if (!skip.includes(i)) { const F = face(a, p[(i + 1) % p.length]); panel(wall, F, { s0: 0, s1: F.L, z0: 0, z1: top }, 0) } })
  /** The battered stone foot in the water. */
  const plinth = (p: XY[], top = 1.3) => {
    const r = [[0.3, 0], [0.18, top - 0.12], [0, top]].map(([d, z]: number[]) => grow(p, d).map((q: XY): V3 => [q[0], q[1], z]))
    stone.loft(r)
  }

  // ----- roofs of the towers ----------------------------------------------------
  /** A four-sided curved hood with sharp hips: `prof` is [distance in from the wall line (minus = out), height]. */
  const hood = (cx: number, cy: number, hx: number, hy: number, prof: [number, number][], part = slate) => {
    const dirs: XY[] = [[0, -1], [1, 0], [0, 1], [-1, 0]]
    // scale the shorter side with the longer one so both reach the lantern together
    const m = prof[prof.length - 1][0], end = Math.min(hx, hy) - m
    const H = (i: number): XY => { const d = prof[i][0]; return d <= 0 ? [hx - d, hy - d] : [hx - (d / m) * (hx - end), hy - (d / m) * (hy - end)] }
    const nr = (i: number): XY => { // normal in (out, up)
      const g = (a: number, b: number): XY => { const u = H(b)[0] - H(a)[0], v = prof[b][1] - prof[a][1], l = Math.hypot(u, v); return [v / l, -u / l] }
      const a = i > 0 ? g(i - 1, i) : g(0, 1), b = i < prof.length - 1 ? g(i, i + 1) : a
      const l = Math.hypot(a[0] + b[0], a[1] + b[1]); return [(a[0] + b[0]) / l, (a[1] + b[1]) / l]
    }
    for (const d of dirs) {
      const P = (i: number, e: number): V3 => { const [a, b] = H(i); return d[0] ? [cx + d[0] * a, cy + d[0] * e * b, prof[i][1]] : [cx - d[1] * e * a, cy + d[1] * b, prof[i][1]] }
      const Q = (i: number): V3 => { const q = nr(i); return [d[0] * q[0], d[1] * q[0], q[1]] }
      for (let i = 0; i + 1 < prof.length; i++) {
        part.tri(P(i, -1), P(i, 1), P(i + 1, 1), undefined, undefined, undefined, [Q(i), Q(i), Q(i + 1)])
        part.tri(P(i, -1), P(i + 1, 1), P(i + 1, -1), undefined, undefined, undefined, [Q(i), Q(i + 1), Q(i + 1)])
      }
    }
  }
  /** Eaves board and soffit round a rectangle. */
  const eaves = (r: { x0: number; x1: number; y0: number; y1: number }, z: number, out: number, h = 0.2) => {
    const p = rect(r), o = grow(p, out), up = (q: XY, v: number): V3 => [q[0], q[1], v]
    p.forEach((_: XY, i: number) => {
      const j = (i + 1) % 4, F = face(o[i], o[j])
      poly(slate, [up(o[i], z - h), up(o[j], z - h), up(o[j], z), up(o[i], z)], [F.n[0], F.n[1], 0])
      poly(slate, [up(p[i], z - h), up(p[j], z - h), up(o[j], z - h), up(o[i], z - h)], [0, 0, -1])
    })
  }
  /** Finial with rod and flag. */
  const finial = (x: number, y: number, z0: number, z1: number, r: number, flag = true) => {
    const n = 4, h = z0 + (z1 - z0) * 0.42
    for (let i = 0; i < n; i++) { const p = (k: number): V3 => [x + r * Math.cos(((k + 0.5) * 2 * Math.PI) / n), y + r * Math.sin(((k + 0.5) * 2 * Math.PI) / n), z0]; slate.tri(p(i), p(i + 1), [x, y, h]) }
    if (!detail) return
    bar(slate, [x, y, h - 0.35], [x, y, z1], 0.07)
    if (flag) { bar(slate, [x - 0.05, y, z1 - 0.32], [x + 0.62, y, z1 - 0.32], 0.26); bar(slate, [x - 0.22, y, z1 - 0.95], [x + 0.22, y, z1 - 0.95], 0.07) }
  }
  const lantern = (x: number, y: number, z0: number, z1: number, h: number, cap: number, tip: number, vane: number) => {
    slate.loft([[[-h, -h], [h, -h], [h, h], [-h, h]].map(([a, b]: number[]): V3 => [x + a, y + b, z0]), [[-h, -h], [h, -h], [h, h], [-h, h]].map(([a, b]: number[]): V3 => [x + a, y + b, z1])])
    const r = { x0: x - h, x1: x + h, y0: y - h, y1: y + h }, k = tip - z1
    eaves(r, z1 + 0.06, cap - h, 0.2)
    hood(x, y, h, h, detail ? [[-(cap - h), z1 + 0.06], [-(cap - h) * 0.45, z1 + k * 0.28], [0, z1 + k * 0.52], [h * 0.3, z1 + k * 0.78], [h * 0.84, z1 + k]] : [[-(cap - h), z1 + 0.06], [h * 0.12, z1 + k * 0.55], [h * 0.84, z1 + k]])
    finial(x, y, tip - 0.03, vane, h * 0.24)
  }
  {
    // south-east tower
    const c: XY = [(SE.x0 + SE.x1) / 2, (SE.y0 + SE.y1) / 2], hx = (SE.x1 - SE.x0) / 2, hy = (SE.y1 - SE.y0) / 2
    walls(rect(SE), SE.top); plinth(rect(SE)); eaves(SE, SE.top + 0.12, 0.45)
    hood(c[0], c[1], hx, hy, detail
      ? [[-0.45, 14.32], [-0.1, 14.75], [0.08, 15.2], [0.1, 15.9], [0.16, 16.6], [0.42, 17.35], [0.85, 18], [1.4, 18.5], [2.2, 19]]
      : [[-0.45, 14.32], [0.05, 15], [0.12, 16.5], [0.6, 17.7], [2.2, 19]])
    lantern(c[0], c[1], 18.9, 20.6, 0.95, 1.28, 22.1, 24.7)
    // north-west tower: lower, broader hood
    const d: XY = [(NW.x0 + NW.x1) / 2, (NW.y0 + NW.y1) / 2]
    walls(rect(NW), NW.top); plinth(rect(NW)); eaves(NW, NW.top + 0.12, 0.45)
    hood(d[0], d[1], (NW.x1 - NW.x0) / 2, (NW.y1 - NW.y0) / 2, detail
      ? [[-0.45, 13.87], [-0.08, 14.25], [0.18, 14.75], [0.26, 15.35], [0.45, 16.05], [0.85, 16.75], [1.4, 17.3], [2, 17.7], [2.6, 18]]
      : [[-0.45, 13.87], [0.15, 14.6], [0.3, 15.7], [1, 16.95], [2.6, 18]])
    lantern(d[0], d[1], 17.9, 19.8, 0.92, 1.24, 21.2, 23.7)
    if (detail) for (const [r, p] of [[SE, 0.86], [NW, 0.88]] as [typeof SE, number][]) for (const A of [S(r.y0), E(r.x1), N(r.y1), W(r.x0)]) {
      const [a, b] = Math.abs(A.F.t[0]) > 0.5 ? [r.x0, r.x1] : [r.y0, r.y1], n = Math.round((b - a) / p)
      for (let i = 0; i <= n; i++) { const c0 = a + 0.13 + ((b - a - 0.26) * i) / n; if (A.F.n[1] < -0.5 && r === NW && c0 > -10.35) continue; on(stone, A, c0 - 0.12, c0 + 0.12, r.top - 0.34, r.top - 0.06, 0, 0.32) }
    }
    // small skylights in the hoods
    if (detail) {
      for (const [x, y, dx, dy, z] of [[SE.x1 - 0.14, c[1] - 0.1, 1, 0, 15.35], [c[0] + 0.2, SE.y1 - 0.14, 0, 1, 15.35], [d[0] - 0.6, NW.y0 + 0.28, 0, -1, 14.9], [NW.x0 + 0.28, d[1] - 0.2, -1, 0, 14.9]] as number[][]) {
        const F = face([x, y], [x - dy, y + dx])
        box(white, F, -0.28, 0.28, z - 0.05, z + 0.75, -0.5, 0.18); panel(win, F, { s0: -0.18, s1: 0.18, z0: z + 0.08, z1: z + 0.62 }, 0.245)
      }
    }
    // string courses and quoins
    for (const A of [E(SE.x1), N(SE.y1)]) A.F.n[0] ? course(A, SE.y0 - 0.16, SE.y1 + 0.16, 7.5) : course(A, 9.5, SE.x1, 7.5)
    // on the other two faces only stubs of the course are left at the corners
    course(S(SE.y0), SE.x1 - 0.7, SE.x1, 7.5); course(S(SE.y0), SE.x0 - 0.16, SE.x0 + 0.6, 7.5); course(W(SE.x0), SE.y0, SE.y0 + 0.6, 7.5)
    for (const A of [S(NW.y0), W(NW.x0), N(NW.y1), E(NW.x1)]) A.F.n[0] ? course(A, NW.y0 - 0.16, NW.y1 + 0.16, 7.4) : course(A, NW.x0, NW.x1, 7.4)
  }
  /** Rough corner stones, alternately long and short. */
  const quoins = (A: Side, c: number, dir: 1 | -1, z0: number, z1: number, B: Side, cb: number, dirB: 1 | -1) => {
    if (!detail) return
    const n = Math.round((z1 - z0) / 0.62)
    for (let i = 0; i < n; i++) {
      const a = z0 + ((z1 - z0) * i) / n, b = z0 + ((z1 - z0) * (i + 1)) / n, l = i % 2 ? 0.34 : 0.72, m = i % 2 ? 0.72 : 0.34
      on(stone, A, c - dir * 0.06, c + dir * l, a, b, 0, 0.065); on(stone, B, cb, cb + dirB * m, a, b, 0, 0.06)
    }
  }
  quoins(S(SE.y0), SE.x0, 1, 1.3, 13.8, W(SE.x0), SE.y0, 1)
  quoins(S(SE.y0), SE.x1, -1, 1.3, 13.8, E(SE.x1), SE.y0, 1)
  quoins(N(SE.y1), SE.x1, -1, 1.3, 13.8, E(SE.x1), SE.y1, -1)
  quoins(S(BY0), BX0, 1, 1.3, 12.3, W(BX0), BY0, 1)

  // ----- main walls -------------------------------------------------------------
  const main: XY[] = [[BX0, BY0], [BX1, BY0], [BX1, WY1], [WX0, WY1], [WX0, TWR.y0], [BX0, TWR.y0]]
  walls(main, 12.5); plinth(main)
  walls(rect(TWR), TWR.top, [])

  // ----- main roofs -------------------------------------------------------------
  {
    const xe = BX1 + OV, xw = BX0 - OV, yn = WY1 + OV, ys = WY0 - OV, gS = BY0 + GT, gE = BX1 - GT, gW = WX0 + GT
    const km = (RIDGE - EAVE) / (xe - RX), v = (x: number): V3 => { const h = EAVE + (xe - x) * km; return [x, ys + ((h - EAVE) / (RIDGE - EAVE)) * (RY - ys), h] }
    const top: V3 = [RX, RY, RIDGE], u: V3 = [0, 0, 1], cut = xe - ((WY0 - ys) / (RY - ys)) * (xe - RX)
    poly(slate, [[xe, gS, EAVE], [xe, WY0, EAVE], [cut, WY0, EAVE + (xe - cut) * km], top, [RX, gS, RIDGE]], u)
    poly(slate, [top, v(gE), [gE, RY, RIDGE]], u)
    poly(slate, [[RX, gS, RIDGE], top, [xw, ys, EAVE], [xw, gS, EAVE]], u)
    poly(slate, [top, [gW, RY, RIDGE], [gW, ys, EAVE], [xw, ys, EAVE]], u)
    poly(slate, [[gE, yn, EAVE], [gW, yn, EAVE], [gW, RY, RIDGE], [gE, RY, RIDGE]], u)
    on(slate, E(BX1), gS, WY0, EAVE - 0.22, EAVE, 0, OV, 't')
    on(slate, W(BX0), gS, TWR.y0, EAVE - 0.22, EAVE, 0, OV, 't')
    on(slate, N(WY1), gW, gE, EAVE - 0.22, EAVE, 0, OV, 't')
    if (detail) { // lead ridges
      bar(slate, [RX, gS - 0.25, RIDGE], [RX, RY, RIDGE], 0.2); bar(slate, [gW - 0.25, RY, RIDGE], [gE + 0.25, RY, RIDGE], 0.2)
    }
    // the little saddle roof that ties the entrance tower to the long wing
    const y0 = 0.1, y1 = 3.3, ym = 1.7, ze = 14.4, zr = 16.9, x0 = TWR.x1 - 0.1, end = (z: number) => xw + (z - EAVE) / km + 0.4
    poly(slate, [[x0, y0, ze], [end(ze), y0, ze], [end(zr), ym, zr], [x0, ym, zr]], [0, -1, 1])
    poly(slate, [[x0, y1, ze], [end(ze), y1, ze], [end(zr), ym, zr], [x0, ym, zr]], [0, 1, 1])
    poly(slate, [[x0, y0, 12.5], [end(ze), y0, 12.5], [end(ze), y0, ze], [x0, y0, ze]], [0, -1, 0])
    poly(slate, [[x0, y1, 12.5], [end(ze), y1, 12.5], [end(ze), y1, ze], [x0, y1, ze]], [0, 1, 0])
  }

  // ----- scrolled gables ----------------------------------------------------------
  type Prof = { foot: number; a: number; f2: number; s4: number; p: number; z?: number }
  const arcs = detail ? 7 : 3
  /** Right half of the outline, from the eaves up: scroll, hump, scroll, hump, chimney head. */
  const half = (q: Prof): XY[] => {
    const o: XY[] = [[q.foot, 12.5], [q.foot, 13.85], [q.foot - 0.55, 13.85]]
    const sweep = (x0: number, z0: number, x1: number, z1: number, hollow: boolean) => {
      for (let i = 1; i <= arcs; i++) { const t = (i / arcs) * (Math.PI / 2); o.push(hollow ? [x1 + (x0 - x1) * (1 - Math.sin(t)), z0 + (z1 - z0) * (1 - Math.cos(t))] : [x1 + (x0 - x1) * Math.cos(t), z0 + (z1 - z0) * Math.sin(t)]) }
    }
    sweep(q.foot - 0.55, 13.85, q.a, 15.85, true); sweep(q.a, 15.85, q.f2, 18.1, false)
    o.push([q.f2, 19.5], [q.f2 - 0.42, 19.5])
    sweep(q.f2 - 0.42, 19.5, q.s4, 21.25, true); sweep(q.s4, 21.25, q.p, 23.25, false)
    o.push([q.p, 24.25])
    return o
  }
  const gable = (A: Side, c: number, q: Prof, o: { cutS?: number } = {}) => {
    const F = A.F, s = A.k * c, R = half(q)
    let L: XY[] = R.map(([x, z]: XY): XY => [-x, z]), Rr = R
    let skipR = false
    if (o.cutS) { // the side that runs into the entrance tower
      const k = o.cutS, i = R.findIndex(([x, z]: XY, j: number) => z >= 15.8 && x <= k && j > 3), [p, r] = [R[i - 1], R[i]], t = (p[0] - k) / (p[0] - r[0])
      Rr = [[k, 12.5], [k, p[1] + (r[1] - p[1]) * t], ...R.slice(i)]; skipR = true
    }
    L = [...L].reverse()
    const ring: XY[] = [...Rr, ...L] // counter-clockwise seen from outside
    const P = (p: XY, d: number): V3 => F.P(s + p[0], p[1], d)
    for (const [i, j, k] of earclip(ring)) { wall.tri(P(ring[i], 0), P(ring[j], 0), P(ring[k], 0)); wall.tri(P(ring[k], -GT), P(ring[j], -GT), P(ring[i], -GT)) }
    // the coping: a stone band along the outline
    const chain = skipR ? ring.slice(1) : ring, n = chain.length, D = 0.1
    if (skipR) poly(wall, [P(ring[0], 0), P(ring[0], -GT), P(ring[1], -GT), P(ring[1], 0)], [F.t[0], F.t[1], 0])
    const nrm = (i: number): XY => { // outward, mitred
      const e = (a: XY, b: XY): XY => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l] }
      const a = i > 0 ? e(chain[i - 1], chain[i]) : e(chain[0], chain[1]), b = i < n - 1 ? e(chain[i], chain[i + 1]) : a, k = Math.max(0.35, 1 + a[0] * b[0] + a[1] * b[1])
      return [(a[0] + b[0]) / k, (a[1] + b[1]) / k]
    }
    const off = (i: number, d: number): XY => { const m = nrm(i); return [chain[i][0] + m[0] * d, Math.max(12.5, chain[i][1] + m[1] * d)] }
    const IN = detail ? 0.24 : 0.3, OUT = 0.06, B = -GT - D
    const dir = (i: number, g: number): V3 => { const a = chain[i], b = chain[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), u = ((b[1] - a[1]) / l) * g, w = (-(b[0] - a[0]) / l) * g; return [F.t[0] * u, F.t[1] * u, w] }
    for (let i = 0; i + 1 < n; i++) {
      const [q0, q1, o0, o1] = [off(i, -IN), off(i + 1, -IN), off(i, OUT), off(i + 1, OUT)]
      poly(stone, [P(q0, D), P(o0, D), P(o1, D), P(q1, D)], [F.n[0], F.n[1], 0])
      poly(stone, [P(q0, B), P(o0, B), P(o1, B), P(q1, B)], [-F.n[0], -F.n[1], 0])
      poly(stone, [P(o0, D), P(o1, D), P(o1, B), P(o0, B)], dir(i, 1))
      poly(stone, [P(q0, D), P(q1, D), P(q1, 0), P(q0, 0)], dir(i, -1))
      poly(stone, [P(q0, B), P(q1, B), P(q1, -GT), P(q0, -GT)], dir(i, -1))
    }
    for (const i of [0, n - 1]) poly(stone, [P(off(i, -IN), D), P(off(i, OUT), D), P(off(i, OUT), B), P(off(i, -IN), B)], [0, 0, -1])
    // chimney head behind the top of the gable
    box(stone, F, s - q.p - 0.12, s + q.p + 0.12, 20, 24.33, -1.5, -GT - 0.02, 'bK'); box(stone, F, s - q.p - 0.2, s + q.p + 0.2, 24.25, 24.45, -1.58, 0.18, 'K')
    // the oval
    {
      const m = detail ? 12 : 8, e = (i: number, r: number, d: number): V3 => F.P(s + Math.cos((2 * Math.PI * i) / m) * (0.36 + r), 22.35 + Math.sin((2 * Math.PI * i) / m) * (0.27 + r), d)
      for (let i = 0; i < m; i++) {
        const f: V3 = [F.n[0], F.n[1], 0]
        poly(slate, [e(0, 0, 0.065), e(i, 0, 0.065), e(i + 1, 0, 0.065)], f)
        if (!detail) continue
        const a = ((i + 0.5) * 2 * Math.PI) / m, w: V3 = [F.t[0] * Math.cos(a), F.t[1] * Math.cos(a), Math.sin(a)]
        poly(stone, [e(i, 0, 0.14), e(i, 0.13, 0.14), e(i + 1, 0.13, 0.14), e(i + 1, 0, 0.14)], f)
        poly(stone, [e(i, 0.13, 0), e(i, 0.13, 0.14), e(i + 1, 0.13, 0.14), e(i + 1, 0.13, 0)], w)
        poly(stone, [e(i, 0, 0), e(i, 0, 0.14), e(i + 1, 0, 0.14), e(i + 1, 0, 0)], w.map((v: number) => -v) as V3)
      }
    }
    if (detail) {
      for (const e of [-1, 1]) for (const [x, z] of [[q.foot - 0.28, 14.1], [q.f2 - 0.21, 19.74]]) if (!(skipR && e === 1 && z < 15)) { const p = F.P(s + e * x, z, -GT / 2); ball(p[0], p[1], p[2], 0.23) }
      // the iron crown and vane on the chimney head
      const c0 = F.P(s, 0, -0.75), z = 24.4
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const pt = (r: number, h: number): V3 => [c0[0] + dx * r, c0[1] + dy * r, z + h]; bar(slate, pt(0.72, 0), pt(0.6, 0.45), 0.055, false); bar(slate, pt(0.6, 0.45), pt(0.26, 0.85), 0.055, false); bar(slate, pt(0.26, 0.85), pt(0, 1.25), 0.055, false) }
      bar(slate, [c0[0], c0[1], z + 1.15], [c0[0], c0[1], z + 2.75], 0.06)
      bar(slate, [c0[0] - 0.3, c0[1], z + 1.75], [c0[0] + 0.3, c0[1], z + 1.75], 0.06); bar(slate, [c0[0] - 0.05, c0[1], z + 2.4], [c0[0] + 0.5, c0[1], z + 2.4], 0.24)
    }
  }
  const PS: Prof = { foot: 7.6, a: 6.25, f2: 4.38, s4: 2.68, p: 1.12 }, PE: Prof = { foot: 5.05, a: 4.18, f2: 3.1, s4: 1.55, p: 0.88 }
  gable(S(BY0), RX, PS)
  gable(E(BX1), RY, PE)
  gable(W(WX0), RY, PE, { cutS: RY - TWR.y1 })

  // string courses of the gables and the long wing
  const Sg = S(BY0), Eg = E(BX1), Wg = W(WX0)
  course(Sg, BX0 - 0.16, 7.74, COURSE); course(Sg, BX0 - 0.16, 7.74, 12.5, true, 0.16, 'K')
  course(Sg, RX - 6.1, RX + 6.1, 15.85); course(Sg, RX - 4.45, RX + 4.45, 18.1); course(Sg, RX - 2.6, RX + 2.6, 21.25)
  course(W(BX0), BY0 - 0.16, BAY.y0, COURSE); course(Eg, SE.y1, WY0, COURSE)
  course(Eg, WY0, WY1, 12.5); course(Eg, RY - 3.15, RY + 3.15, 18.1); course(Eg, RY - 1.5, RY + 1.5, 21.25)
  course(Wg, TWR.y1, NW.y0, 15.85, true); course(Wg, RY - 3.15, RY + 3.15, 18.1); course(Wg, RY - 1.5, RY + 1.5, 21.25)

  // ----- entrance tower -------------------------------------------------------------
  {
    const cx = (TWR.x0 + TWR.x1) / 2, cy = (TWR.y0 + TWR.y1) / 2, hx = (TWR.x1 - TWR.x0) / 2 + 0.35, hy = (TWR.y1 - TWR.y0) / 2 + 0.35, z0 = TWR.top + 0.1, z1 = 19.35, zt = 25.05
    eaves(TWR, z0, 0.35)
    const sq: V3[] = [[-hx, -hy], [hx, -hy], [hx, hy], [-hx, hy]].map(([a, b]: number[]): V3 => [cx + a, cy + b, z0])
    const ax = hx * 0.8, ay = hy * 0.78, k = 0.41, oc: V3[] = [[-k, -1], [k, -1], [1, -k], [1, k], [k, 1], [-k, 1], [-1, k], [-1, -k]].map(([a, b]: number[]): V3 => [cx + a * ax, cy + b * ay, z1])
    for (let i = 0; i < 4; i++) {
      slate.quad(sq[i], sq[(i + 1) % 4], oc[2 * i + 1], oc[2 * i]); slate.tri(sq[(i + 1) % 4], oc[(2 * i + 2) % 8], oc[2 * i + 1])
    }
    const e = 0.045, tp = oc.map((p: V3): V3 => [cx + (p[0] - cx) * e, cy + (p[1] - cy) * e, zt])
    slate.loft([oc, tp]); slate.cap(tp, true); finial(cx, cy, zt - 0.15, 27, 0.13, false)
    for (const z of [10.9, 14.6]) for (const A of [S(TWR.y0), W(TWR.x0), E(TWR.x1)]) A.F.n[1] ? course(A, TWR.x0 - 0.16, TWR.x1, z) : course(A, TWR.y0, TWR.y1, z)
    course(W(TWR.x0), TWR.y0, TWR.y1, 8.42)
    for (const z of [10.9, 14.6]) course(N(TWR.y1), TWR.x0 + 0.08, TWR.x1, z, false)
    const A = W(TWR.x0), c = 1.32
    window(A, c, 15.15, 16.85, 1.1, { sh: 'lr', sw: 0.5 }); window(A, c, 12.5, 14.2, 1.1, { sh: 'lr', sw: 0.5 }); window(A, c, 8.72, 10.3, 1.1, { sh: 'lr', sw: 0.5 })
    window(A, 1.12, 11.15, 11.95, 0.3, { bars: false, low: false }); window(S(TWR.y0), -7.68, 11.05, 11.7, 0.6, { bars: false })
    // ----- the portal: door in an aedicule, statue niche between two small gabled windows
    const D = 1.1, zd = 2.75
    on(slate, A, D - 0.62, D + 0.62, zd, 5.2, 0, detail ? 0.09 : 0.14)
    if (detail) {
      for (const e of [-1, 1]) { on(slate, A, D + e * 0.3 - 0.25, D + e * 0.3 + 0.25, zd + 0.15, zd + 1.05, 0.08, 0.14); on(slate, A, D + e * 0.3 - 0.25, D + e * 0.3 + 0.25, zd + 1.2, zd + 2.3, 0.08, 0.14) }
      for (const e of [-1, 1]) {
        on(stone, A, D + e * 0.88 - 0.26, D + e * 0.88 + 0.26, zd, 5.35, 0, 0.26); on(stone, A, D + e * 0.96 - 0.2, D + e * 0.96 + 0.2, zd, zd + 0.7, 0.25, 0.5); on(stone, A, D + e * 0.96 - 0.15, D + e * 0.96 + 0.15, zd + 0.7, 5.35, 0.25, 0.44)
      }
      on(stone, A, D - 1.18, D + 1.18, 5.2, 5.85, 0, 0.42); on(stone, A, D - 1.36, D + 1.36, 5.85, 6.05, 0, 0.66)
      // broken segmental pediment
      const F = A.F, s = A.k * D
      for (const e of [-1, 1]) for (let i = 0; i < 3; i++) {
        const x = (k: number) => s + e * (1.36 - 0.27 * k), z = (k: number) => 6.05 + 0.62 * Math.sin((k / 3) * (Math.PI / 2)), f: V3 = [F.n[0], F.n[1], 0], w: V3 = [F.t[0] * e * 0.5, F.t[1] * e * 0.5, 1]
        poly(stone, [F.P(x(i), 6.05, 0.6), F.P(x(i + 1), 6.05, 0.6), F.P(x(i + 1), z(i + 1), 0.6), F.P(x(i), z(i), 0.6)], f)
        poly(stone, [F.P(x(i), z(i), 0), F.P(x(i), z(i), 0.6), F.P(x(i + 1), z(i + 1), 0.6), F.P(x(i + 1), z(i + 1), 0)], w)
        if (i === 2) poly(stone, [F.P(x(3), 6.05, 0), F.P(x(3), 6.05, 0.6), F.P(x(3), z(3), 0.6), F.P(x(3), z(3), 0)], [-F.t[0] * e, -F.t[1] * e, 0])
      }
      on(stone, A, D - 0.42, D + 0.42, 6.05, 7.55, 0, 0.3); on(slate, A, D - 0.24, D + 0.24, 6.3, 7.4, 0.3, 0.37)
      on(stone, A, D - 0.13, D + 0.13, 6.3, 7.05, 0.36, 0.56); { const p = F.P(s, 7.17, 0.47); ball(p[0], p[1], p[2], 0.13) }
      const pr: XY[] = [[-0.55, 7.55], [0.55, 7.55], [0, 7.95]]
      const wedge = (c1: number, q: XY[], d: number) => { poly(stone, q.map(([a, b]: XY) => F.P(A.k * c1 + a, b, d)), [F.n[0], F.n[1], 0]); poly(stone, [F.P(A.k * c1 + q[0][0], q[0][1], 0), F.P(A.k * c1 + q[1][0], q[1][1], 0), F.P(A.k * c1 + q[1][0], q[1][1], d), F.P(A.k * c1 + q[0][0], q[0][1], d)], [0, 0, -1]); for (const [i, j] of [[1, 2], [2, 0]]) poly(stone, [F.P(A.k * c1 + q[i][0], q[i][1], 0), F.P(A.k * c1 + q[i][0], q[i][1], d), F.P(A.k * c1 + q[j][0], q[j][1], d), F.P(A.k * c1 + q[j][0], q[j][1], 0)], [F.t[0] * (i === 1 ? 1 : -1), F.t[1] * (i === 1 ? 1 : -1), 1]) }
      wedge(D, pr, 0.4)
      for (const e of [-1, 1]) { window(A, D + e * 0.93, 6.72, 7.5, 0.5); wedge(D + e * 0.93, [[-0.5, 7.68], [0.5, 7.68], [0, 8.05]], 0.24) }
    } else {
      on(stone, A, D - 1.2, D - 0.62, zd, 5.3, 0, 0.4); on(stone, A, D + 0.62, D + 1.2, zd, 5.3, 0, 0.4); on(stone, A, D - 1.35, D + 1.35, 5.2, 6.1, 0, 0.55); on(stone, A, D - 0.45, D + 0.45, 6.1, 7.7, 0, 0.3)
      for (const e of [-1, 1]) window(A, D + e * 0.93, 6.72, 7.5, 0.5)
    }
  }

  // ----- the bay beside the entrance ----------------------------------------------
  {
    const cx = (BAY.x0 + BAY.x1) / 2, cy = (BAY.y0 + BAY.y1) / 2, hx = (BAY.x1 - BAY.x0) / 2, hy = (BAY.y1 - BAY.y0) / 2
    walls(rect(BAY), BAY.top, [1, 2]); plinth(rect(BAY)); eaves(BAY, BAY.top + 0.1, 0.35, 0.16)
    hood(cx, cy, hx, hy, detail
      ? [[-0.35, 7.85], [0.05, 8.1], [0.36, 8.5], [0.5, 8.95], [0.72, 9.4], [1.08, 9.85], [1.38, 10.15], [1.52, 10.4], [1.78, 10.7]]
      : [[-0.35, 7.85], [0.3, 8.4], [0.6, 9.2], [1.35, 10.1], [1.78, 10.7]])
    const h = 0.42
    slate.loft([[[-h, -h], [h, -h], [h, h], [-h, h]].map(([a, b]: number[]): V3 => [cx + a, cy + b, 10.45]), [[-h, -h], [h, -h], [h, h], [-h, h]].map(([a, b]: number[]): V3 => [cx + a, cy + b, 11.55])])
    eaves({ x0: cx - h, x1: cx + h, y0: cy - h, y1: cy + h }, 11.6, 0.2, 0.1)
    hood(cx, cy, h, h, [[-0.2, 11.6], [0.12, 12], [0.33, 12.5]]); finial(cx, cy, 12.45, 14, 0.1)
    window(W(BAY.x0), -3.75, 4.45, 6.95, 1.2, { sh: 'lr', sw: 0.62 }); window(S(BAY.y0), -7.45, 4.45, 6.95, 1.35, { sh: 'lr', sw: 0.68 })
    window(W(BAY.x0), -2.95, 1.6, 2.8, 0.6, { bars: false, low: false }); window(S(BAY.y0), -7.55, 1.6, 2.75, 0.85, { small: true })
  }

  // ----- windows ------------------------------------------------------------------
  const G: XY = [4.55, 7.05], O: XY = [9.05, 11.55], A1: XY = [13.15, 15.1]
  const pair = { sh: 'lr', sw: 0.6 }
  for (const x of [0, 6.5]) { window(Sg, x, G[0], G[1], 1.2, pair); window(Sg, x, O[0], O[1], 1.2, pair); window(Sg, x, A1[0], A1[1], 1.15, { sh: 'lr', sw: 0.56 }) }
  for (const x of [0, 4.3]) window(Sg, x, 16.65, 17.6, 0.62)
  for (const x of [0.95, 3.2]) window(Sg, x, 18.95, 19.85, 0.62)
  for (const x of [0.07, 4.2, 6.73]) window(Sg, x, 1.65, 2.75, 0.45, { bars: false })
  for (const [x, z] of [[-2, 16.8], [2.1, 16.8], [6.0, 16.8], [-0.2, 19.2], [4.4, 19.2], [-2.3, 13.4], [4.5, 13.4], [1.55, 13.4]]) anchor(Sg, x, z)
  // east: long wing, then the gable of the cross wing
  for (const y of [-10.15, -4.15, 0.8]) { window(Eg, y, G[0], G[1], 1.2, pair); window(Eg, y, O[0], O[1], 1.2, pair) }
  window(Eg, 4.4, G[0], G[1], 1.2, { sh: 'l', sw: 0.6 }); window(Eg, 9.7, G[0], G[1], 1.2, { sh: 'r', sw: 0.6 })
  for (const y of [4.4, 9.55]) window(Eg, y, O[0], O[1], 1.2, pair)
  for (const y of [5.45, 9.6]) window(Eg, y, 13.4, 15.45, 1.1, { sh: 'lr', sw: 0.52 })
  window(Eg, 5.9, 16.65, 17.55, 0.6, { sh: 'l', sw: 0.5 }); window(Eg, 9.42, 16.65, 17.55, 0.6, { sh: 'r', sw: 0.5 })
  window(Eg, 6.32, 18.75, 19.6, 0.55, { sh: 'l', sw: 0.48 }); window(Eg, 9.0, 18.75, 19.6, 0.55, { sh: 'r', sw: 0.48 })
  for (const y of [-12, -7.55, -3.7, 0.55]) window(Eg, y, 1.75, 2.95, y > 0 ? 0.95 : 0.6, { bars: false })
  window(Eg, 4.9, 2.3, 2.8, 0.28, { bars: false, low: false }); window(Eg, -6.25, 9.5, 9.9, 0.4, { bars: false, low: false })
  for (const z of [14.6, 17.05, 19.2]) anchor(Eg, 7.66, z)
  // north
  const Ng = N(WY1)
  for (const x of [5.75, -0.65]) { window(Ng, x, G[0], G[1], 1.2, pair); window(Ng, x, O[0], O[1], 1.2, pair) }
  window(Ng, -4.2, O[0], O[1], 1.2, pair)
  window(Ng, -4.6, 3.62, 6.2, 1.3) // door to the terrace, known from the plan only
  for (const x of [7.1, 4.7]) window(Ng, x, 1.85, 2.95, 0.55, { bars: false })
  // west gable, between the two towers
  for (const y of [10.05, 5.45]) { window(Wg, y, G[0], G[1], 1.15, { sh: 'lr', sw: 0.56 }); window(Wg, y, O[0], O[1], 1.15, { sh: 'lr', sw: 0.56 }); window(Wg, y, 13.05, 15.05, 1.1, { sh: 'lr', sw: 0.5 }) }
  window(Wg, 9.6, 16.55, 17.55, 0.62); window(Wg, 5.85, 16.55, 17.55, 0.62)
  for (const y of [8.85, 6.6]) window(Wg, y, 18.95, 19.8, 0.6)
  for (const [y, z] of [[7.75, 14.2], [7.75, 17], [10.6, 16.9], [9.75, 19], [5.65, 19]]) anchor(Wg, y, z)
  // the long wing's west wall
  const Wl = W(BX0)
  window(Wl, -9.45, G[0], G[1], 1.15, pair); window(Wl, -9.45, O[0], O[1], 1.15, pair)
  window(Wl, -2.6, 10, 11.2, 0.8, { small: true }); window(Wl, -7.35, 1.6, 2.75, 0.5, { bars: false }); window(Wl, -11.05, 1.5, 3.05, 0.5, { bars: false })
  // south-east tower
  const Ts = S(SE.y0), Tw = W(SE.x0), Te = E(SE.x1)
  for (const z of [4.45, 6.92, 9.27]) { window(Ts, 10.9, z, z + 1.13, 0.85, { sh: 'lr', sw: 0.52, small: true }); window(Tw, -17.65, z, z + 1.13, 0.9, { sh: 'lr', sw: 0.52, small: true }) }
  window(Ts, 9.6, 11.85, 13, 0.5, { sh: 'l', sw: 0.5 }); window(Ts, 12.45, 11.85, 13, 0.5, { sh: 'r', sw: 0.5 })
  window(Tw, -17.05, 1.65, 3.05, 0.45, { bars: false })
  window(Te, -16.7, 11.95, 13.05, 0.62, { sh: 'l', sw: 0.6 }); window(Te, -16.65, 7.72, 8.3, 0.6, { small: true }); window(Te, -16.2, 4.85, 5.65, 0.62, { sh: 'l', sw: 0.62 })
  window(Te, -16.85, 9.95, 10.35, 0.36, { bars: false, low: false }); window(Te, -16.85, 1.7, 2.05, 0.62, { bars: false, low: false })
  // north-west tower
  const Us = S(NW.y0), Uw = W(NW.x0), Un = N(NW.y1), Ue = E(NW.x1)
  window(Us, -12.5, 4.55, 6.95, 1.2, pair); window(Us, -12.5, 8.45, 10.55, 1.2, pair); window(Us, -12.6, 12.05, 13.15, 0.62, { bars: false })
  window(Uw, 15.3, 4.45, 6.8, 1.15, pair); window(Uw, 15.15, 8.45, 10.5, 1.15, pair); window(Uw, 15.25, 12.05, 13.2, 0.62, { bars: false })
  for (const x of [-10, -13.5]) window(Un, x, 12.1, 13.25, 0.62, { bars: false })
  for (const [z0, z1] of [[4.25, 6.8], [8.3, 10.6]]) { // blind windows: a frame round plain wall
    if (detail) window(Un, -11.8, z0, z1, 1.3, { blind: true })
    else for (const e of [-1, 1]) on(stone, Un, -11.8 + e * 0.75 - 0.1, -11.8 + e * 0.75 + 0.1, z0, z1, 0, 0.1)
  }
  window(Un, -11.8, 1.4, 2.2, 0.75, { bars: false }); window(Uw, 15.35, 1.45, 2.3, 0.6, { bars: false }); window(Us, -12.4, 1.4, 2.2, 0.8, { bars: false }); window(Ue, 17.35, 8.65, 9.95, 0.62)

  // ----- dormers --------------------------------------------------------------------
  /** A half-round dormer; its front stands where the slope has height z. `slope`: outward unit direction, edge distance and pitch. */
  const dormer = (side: 'E' | 'W' | 'N', c: number, z: number, a: number, h: number) => {
    const k = side === 'N' ? (RIDGE - EAVE) / (WY1 + OV - RY) : (RIDGE - EAVE) / (BX1 + OV - RX), run = (z - EAVE) / k
    const A = side === 'E' ? E(BX1 + OV - run) : side === 'W' ? W(BX0 - OV + run) : N(WY1 + OV - run), F = A.F, s = A.k * c, n = detail ? 8 : 4, D = 0.12
    const p = (i: number): XY => { const t = Math.PI * (i / n); return [s - a * Math.cos(t), h * Math.pow(Math.sin(t), 0.8)] }
    for (let i = 0; i < n; i++) {
      const [u, v] = [p(i), p(i + 1)], f: V3 = [F.n[0], F.n[1], 0], m = ((i + 0.5) / n) * Math.PI, w: V3 = [-F.t[0] * Math.cos(m), -F.t[1] * Math.cos(m), Math.sin(m)]
      if (i > 0 || detail) poly(detail ? white : slate, [F.P(s, z - 0.1, D), F.P(u[0], z + u[1], D), F.P(v[0], z + v[1], D)], f)
      else poly(slate, [F.P(s, z - 0.1, D), F.P(u[0], z + u[1], D), F.P(v[0], z + v[1], D)], f)
      // back up the slope, narrowing to a point as the slating does
      const bk = (q: XY): V3 => { const e = q[1] < 0.01, zz = e ? z : z + q[1] * 1.12 + 0.02; return F.P(e ? q[0] : s + (q[0] - s) * 0.86, zz, -(zz - z) / k - 0.12) }
      poly(slate, [F.P(u[0], z + u[1], D), F.P(v[0], z + v[1], D), bk(v), bk(u)], w)
    }
    poly(slate, [F.P(s - a, z, D), F.P(s, z - 0.1, D), F.P(s, z - 0.1, -0.1), F.P(s - a, z, -0.1)], [0, 0, -1]); poly(slate, [F.P(s + a, z, D), F.P(s, z - 0.1, D), F.P(s, z - 0.1, -0.1), F.P(s + a, z, -0.1)], [0, 0, -1])
    const g = Math.min(0.36, a * 0.62), top = h * (detail ? 0.78 : 0.62)
    panel(win, F, { s0: s - g, s1: s + g, z0: z + 0.12, z1: z + top }, D + 0.065)
    if (detail) { box(white, F, s - 0.035, s + 0.035, z + 0.12, z + top, D, D + 0.13); for (const e of [-1, 1]) box(slate, F, e < 0 ? s - g - 0.07 : s + g, e < 0 ? s - g : s + g + 0.07, z + 0.05, z + top + 0.07, D, D + 0.13); box(slate, F, s - g, s + g, z + top, z + top + 0.07, D, D + 0.13, 'lr'); box(slate, F, s - g, s + g, z + 0.05, z + 0.12, D, D + 0.13, 'lr') }
  }
  for (const y of [-10.7, -6.3, -2.5, 1.3]) dormer('E', y, 14.05, 0.98, 1.05)
  for (const y of [-8.4, -4.5, -0.75]) dormer('E', y, 17.2, 0.98, 1.05)
  for (const x of [6.9, 2.9, -1.35]) dormer('N', x, 14.05, 0.98, 1.05)
  for (const x of [5.1, 1.2]) dormer('N', x, 17.1, 0.98, 1.05)
  for (const y of [-2.7, -7.1, -10.9]) dormer('W', y, 13.7, 0.58, 1.0)
  for (const y of [-5, -8.7]) dormer('W', y, 16.5, 0.58, 1.0)
  dormer('W', -7.2, 19.3, 0.58, 1.0)

  // ----- buttress against the east gable ---------------------------------------------
  {
    const y0 = 5.65, y1 = 8.85, F = E(BX1).F
    const pr: XY[] = [[0, 0], [3.15, 0], [3.15, 0.95], [3, 1.15], [0.25, 7.85], [0, 7.9]]
    const P = (q: XY, s: number): V3 => F.P(s, q[1], q[0])
    poly(stone, [...pr].map((q: XY) => P(q, y0)), [0, -1, 0]); poly(stone, pr.map((q: XY) => P(q, y1)), [0, 1, 0])
    for (let i = 1; i + 1 < pr.length; i++) { const a = pr[i], b = pr[i + 1]; poly(stone, [P(a, y0), P(a, y1), P(b, y1), P(b, y0)], [b[1] - a[1], 0, a[0] - b[0]]) }
  }

  // ----- arches: a wall with round openings and the vault through it ---------------------
  type Arch = { c: number; r: number; z: number }
  /** Both faces and the barrel; s runs along F, the wall fills d0..d1, its tops are z1. */
  const arcade = (F: Face, s0: number, s1: number, z1: number, d0: number, d1: number, arches: Arch[], part = wall) => {
    const n = detail ? 12 : 8, f: V3 = [F.n[0], F.n[1], 0], b = f.map((v: number) => -v) as V3
    const strip = (a: number, c: number, za: number, zc: number) => { poly(part, [F.P(a, za, d1), F.P(c, zc, d1), F.P(c, z1, d1), F.P(a, z1, d1)], f); poly(part, [F.P(a, za, d0), F.P(c, zc, d0), F.P(c, z1, d0), F.P(a, z1, d0)], b) }
    let x = s0
    for (const q of [...arches].sort((a: Arch, c: Arch) => a.c - c.c)) {
      strip(x, q.c - q.r, 0, 0)
      const p = (i: number): XY => { const t = Math.PI * (1 - i / n); return [q.c + q.r * Math.cos(t), q.z + q.r * Math.sin(t)] }
      const V = (a: XY, c: XY, o: V3) => poly(stone, [F.P(a[0], a[1], d0), F.P(c[0], c[1], d0), F.P(c[0], c[1], d1), F.P(a[0], a[1], d1)], o)
      V([q.c - q.r, 0], [q.c - q.r, q.z], [F.t[0], F.t[1], 0]); V([q.c + q.r, 0], [q.c + q.r, q.z], [-F.t[0], -F.t[1], 0])
      for (let i = 0; i < n; i++) {
        const u = p(i), v = p(i + 1), m = Math.PI * (1 - (i + 0.5) / n)
        strip(u[0], v[0], u[1], v[1]); V(u, v, [-F.t[0] * Math.cos(m), -F.t[1] * Math.cos(m), -Math.sin(m)])
      }
      x = q.c + q.r
    }
    strip(x, s1, 0, 0)
  }
  /** The ring of cut stones round an arch. */
  const voussoirs = (F: Face, q: Arch, d: number, w = 0.32) => {
    const n = detail ? 12 : 8, h = 0.075
    for (let i = 0; i < n; i++) {
      const p = (k: number, r: number, e: number): V3 => { const t = Math.PI * (1 - k / n); return F.P(q.c + (q.r + r) * Math.cos(t), q.z + (q.r + r) * Math.sin(t), d + e) }
      const m = Math.PI * (1 - (i + 0.5) / n), o: V3 = [F.t[0] * Math.cos(m), F.t[1] * Math.cos(m), Math.sin(m)]
      poly(stone, [p(i, 0, h), p(i + 1, 0, h), p(i + 1, w, h), p(i, w, h)], [F.n[0], F.n[1], 0])
      poly(stone, [p(i, w, 0), p(i + 1, w, 0), p(i + 1, w, h), p(i, w, h)], o); poly(stone, [p(i, 0, 0), p(i + 1, 0, 0), p(i + 1, 0, h), p(i, 0, h)], o.map((v: number) => -v) as V3)
      for (const [k, on1] of [[0, i === 0], [n, i === n - 1]] as [number, boolean][]) if (on1) poly(stone, [p(k, 0, 0), p(k, w, 0), p(k, w, h), p(k, 0, h)], [0, 0, -1])
    }
  }

  // ----- terrace on arches in the north corner ----------------------------------------------
  {
    const x0 = NW.x1, x1 = 1.65, y0 = WY1, y1 = 18.2, T = 0.7, Z = 3.55, CE = 3.05
    const Fn = N(y1).F, Fe = E(x1).F
    const an: Arch[] = [{ c: 0.5, r: 1, z: 1.85 }, { c: 4.1, r: 1.02, z: 1.83 }, { c: 6.95, r: 0.84, z: 2 }], ae: Arch = { c: 15.25, r: 1.08, z: 1.77 }
    arcade(Fn, -x1, -x0, Z, -T, 0, an); arcade(Fe, y0, y1 - T, Z, -T, 0, [ae]); panel(wall, Fe, { s0: y1 - T, s1: y1, z0: 0, z1: Z }, 0)
    for (const q of an) voussoirs(Fn, q, 0); voussoirs(Fe, ae, 0)
    poly(stone, [[x0, y0, Z], [x1, y0, Z], [x1, y1, Z], [x0, y1, Z]], [0, 0, 1])
    poly(wall, [[x0, y0, CE], [x1 - T, y0, CE], [x1 - T, y1 - T, CE], [x0, y1 - T, CE]], [0, 0, -1])
    on(stone, N(y1), x0, x1 + 0.18, Z - 0.22, Z + 0.06, 0, 0.18); on(stone, E(x1), y0, y1, Z - 0.22, Z + 0.06, 0, 0.18)
    // balustrade
    const rail = (A: Side, a: number, b: number, posts: number[]) => {
      on(stone, A, a, b, Z + 0.72, Z + 0.9, -0.3, 0.02, 'K')
      if (!detail) { on(stone, A, a, b, Z, Z + 0.74, -0.24, -0.04, 'btK'); return }
      on(stone, A, a, b, Z, Z + 0.14, -0.28, 0, 'bK')
      for (const p of posts) on(stone, A, p - 0.2, p + 0.2, Z, Z + 0.98, -0.34, 0.06, 'bK')
      const n = Math.round((b - a) / 0.36)
      for (let i = 0; i < n; i++) { const c = a + ((b - a) * (i + 0.5)) / n; if (posts.every((p: number) => Math.abs(p - c) > 0.3)) { on(stone, A, c - 0.055, c + 0.055, Z + 0.12, Z + 0.74, -0.2, -0.09, 'tbK'); on(stone, A, c - 0.1, c + 0.1, Z + 0.24, Z + 0.46, -0.245, -0.045, 'K') } }
    }
    rail(N(y1), x0, x1, [-2.48, -4.68, -6.9, x1 - 0.2]); rail(E(x1), y0, y1 - 0.31, [15.4])
    // canopy on slender columns, with the stair closet beside the tower
    const cx1 = -2.25, r = { x0, x1: cx1, y0, y1: 18.05 }
    on(wall, N(18), x0, -7.2, Z, 6.65, 0, 0, 'lrtb'); poly(wall, [[-7.2, y0, Z], [-7.2, 18, Z], [-7.2, 18, 6.65], [-7.2, y0, 6.65]], [1, 0, 0])
    window(N(18), -7.65, 4.75, 5.85, 0.42, { bars: false, low: false })
    const col = (x: number, y: number) => {
      const m = detail ? 8 : 4, ring = (rr: number, z: number): V3[] => Array.from({ length: m }, (_: unknown, i: number): V3 => [x + rr * Math.cos(((i + 0.5) * 2 * Math.PI) / m), y + rr * Math.sin(((i + 0.5) * 2 * Math.PI) / m), z])
      if (!detail) { stone.loft([ring(0.24, Z), ring(0.2, 6.65)]); return }
      stone.loft([ring(0.27, Z + 0.95), ring(0.27, Z + 1.05), ring(0.19, Z + 1.18), ring(0.155, 6.4), ring(0.25, 6.52), ring(0.25, 6.64)])
    }
    for (const x of [-2.48, -4.68, -6.9]) col(x, 17.94)
    on(stone, N(y0), -2.62, -2.34, Z, 6.65, 0, 0.2)
    const p = rect(r); poly(stone, p.map(([x, y]: XY): V3 => [x, y, 6.62]), [0, 0, -1])
    for (const i of [1, 2]) { const F = face(p[i], p[(i + 1) % 4]); panel(stone, F, { s0: 0, s1: F.L, z0: 6.62, z1: 7.35 }, 0) }
    eaves({ ...r, x0: x0 - 0.5, y0: y0 - 0.5 }, 7.45, 0.32, 0.24)
    // curved tin roof, hipped to the north and east, against the walls on the other sides
    const pf: [number, number][] = detail ? [[-0.32, 7.45], [0.1, 7.72], [0.45, 8.1], [0.85, 8.45], [1.4, 8.68], [2.1, 8.8]] : [[-0.32, 7.45], [0.4, 8.1], [1.2, 8.62], [2.1, 8.8]]
    const cr = (d: number, z: number): V3[] => [[cx1 - d, y0, z], [cx1 - d, 18.05 - d, z], [x0, 18.05 - d, z]]
    for (let i = 0; i + 1 < pf.length; i++) { const a = cr(pf[i][0], pf[i][1]), b = cr(pf[i + 1][0], pf[i + 1][1]); poly(slate, [a[0], a[1], b[1], b[0]], [1, 0, 1]); poly(slate, [a[1], a[2], b[2], b[1]], [0, 1, 1]) }
    const l = cr(2.1, 8.8); poly(slate, [l[0], l[1], l[2], [x0, y0, 8.8]], [0, 0, 1])
  }

  // ----- the bridge ---------------------------------------------------------------------------
  {
    // three bays; the middle one is wider. [west end, east end, south face, north face]
    const bays = [[-36, -28.1, -1.1, 4.25], [-28.1, -19.65, -2.05, 5.05], [-19.65, -12.8, -1.55, 4.25]], DK = 2.4, PT = 3.72, TH = 0.5
    const arches: Arch[] = [{ c: -31.35, r: 1.52, z: 0.55 }, { c: -23.9, r: 1.7, z: 0.52 }, { c: -16.35, r: 1.52, z: 0.55 }]
    bays.forEach(([a, b, s, n]: number[], i: number) => {
      const F = S(s).F, q = arches[i]
      arcade(F, a, b, PT, s - n, 0, [q])
      // arcade() draws both outer faces up to the parapet top; here are the deck, the inner parapet faces and the ends
      poly(stone, [[a, s + TH, DK], [b, s + TH, DK], [b, n - TH, DK], [a, n - TH, DK]], [0, 0, 1])
      poly(wall, [[a, s + TH, DK], [b, s + TH, DK], [b, s + TH, PT], [a, s + TH, PT]], [0, 1, 0]); poly(wall, [[a, n - TH, DK], [b, n - TH, DK], [b, n - TH, PT], [a, n - TH, PT]], [0, -1, 0])
      for (const [x, e] of [[a, -1], [b, 1]] as XY[]) {
        poly(wall, [[x, s, 0], [x, n, 0], [x, n, DK], [x, s, DK]], [e, 0, 0])
        for (const [y0, y1] of [[s, s + TH], [n - TH, n]]) poly(wall, [[x, y0, DK], [x, y1, DK], [x, y1, PT], [x, y0, PT]], [e, 0, 0])
      }
      const Fn = N(n).F
      voussoirs(F, q, 0); voussoirs(Fn, { ...q, c: -q.c }, 0)
      for (const y of [s, n - TH]) on(stone, S(y - 0.06), a - 0.06, b + 0.06, PT - 0.02, PT + 0.15, -TH - 0.12, 0, 'K')
    })
    // cross walls where the parapet of the wide bay steps out
    for (const x of [bays[1][0], bays[1][1] - TH]) for (const [y0, y1] of [[-2.05, -0.65], [3.8, 5.05]]) {
      block(wall, x, x + TH, y0, y1, DK, PT, detail ? 'tb' : 'b'); if (detail) block(stone, x - 0.06, x + TH + 0.06, y0 - 0.06, y1 + 0.06, PT - 0.02, PT + 0.15)
    }
    // the last arch before the door, narrower, with the landing on it
    const L = { x0: -12.8, x1: -10.05, y0: -0.35, y1: 2.45, z: 2.72 }
    arcade(S(L.y0).F, L.x0, L.x1 + 0.2, L.z, L.y0 - L.y1, 0, [{ c: -11.75, r: 0.72, z: 1.35 }], stone)
    poly(stone, [[L.x0, L.y0, L.z], [L.x1, L.y0, L.z], [L.x1, L.y1, L.z], [L.x0, L.y1, L.z]], [0, 0, 1]); poly(stone, [[L.x0, L.y0, DK], [L.x0, L.y1, DK], [L.x0, L.y1, L.z], [L.x0, L.y0, L.z]], [-1, 0, 0])
    // stair down to the cellar door in the west gable
    poly(stone, [[-11.55, L.y1 + 0.01, 0], [L.x1, L.y1 + 0.01, 0], [L.x1, L.y1 + 0.01, 2.2], [-11.55, L.y1 + 0.01, 2.2]], [0, -1, 0])
    const n = detail ? 9 : 4, sy0 = L.y1, sy1 = 5, z1 = 1.05, sx0 = -11.55
    for (let i = 0; i < n; i++) {
      const a = sy0 + ((sy1 - sy0) * i) / n, b = sy0 + ((sy1 - sy0) * (i + 1)) / n, z = L.z + ((z1 - L.z) * (i + 1)) / n, up = i ? L.z + ((z1 - L.z) * i) / n : L.z
      poly(stone, [[sx0, a, z], [WX0, a, z], [WX0, b, z], [sx0, b, z]], [0, 0, 1]); poly(stone, [[sx0, a, z], [WX0, a, z], [WX0, a, up], [sx0, a, up]], [0, 1, 0])
      poly(stone, [[sx0, a, 0], [sx0, b, 0], [sx0, b, z], [sx0, a, z]], [-1, 0, 0])
    }
    poly(stone, [[sx0, sy1, z1], [WX0, sy1, z1], [WX0, 6.3, z1], [sx0, 6.3, z1]], [0, 0, 1]); poly(stone, [[sx0, sy1, 0], [sx0, 6.3, 0], [sx0, 6.3, z1], [sx0, sy1, z1]], [-1, 0, 0]); poly(stone, [[sx0, 6.3, 0], [WX0, 6.3, 0], [WX0, 6.3, z1], [sx0, 6.3, z1]], [0, 1, 0])
    on(slate, W(WX0), 5.0, 5.9, z1, 2.95, 0, 0.09)
    if (detail) {
      on(stone, W(WX0), 4.82, 5.0, z1, 2.95, 0, 0.16); on(stone, W(WX0), 5.9, 6.08, z1, 2.95, 0, 0.16); on(stone, W(WX0), 4.82, 6.08, 2.95, 3.13, 0, 0.16)
      railing(slate, [[L.x0 + 0.05, L.y0 + 0.1], [L.x1 - 0.3, L.y0 + 0.1]], L.z, 0.95, 0.4)
      const e = sx0 + 0.08
      for (const h of [0.95, 0.5]) bar(slate, [e, sy0, L.z + h], [e, sy1, z1 + h], 0.06)
      for (let i = 0; i <= 5; i++) { const t = i / 5, y = sy0 + (sy1 - sy0) * t + (i ? -0.05 : 0.04); bar(slate, [e, y, Math.max(z1, L.z + (z1 - L.z) * t - 0.2)], [e, y, L.z + (z1 - L.z) * t + 0.98], 0.06) }
      // lanterns at the house end of the parapets
      for (const y of [-1.3, 4]) { bar(slate, [-13.2, y, PT + 0.1], [-13.2, y, PT + 0.75], 0.09); bar(slate, [-13.2, y, PT + 0.72], [-13.2, y, PT + 1.12], 0.26); bar(slate, [-13.2, y, PT + 1.1], [-13.2, y, PT + 1.26], 0.14) }
    }
  }
  // downpipes
  if (detail) {
    const pipe = (x: number, y: number, z0: number, z1: number) => bar(slate, [x, y, z0], [x, y, z1], 0.13)
    pipe(BX1 + 0.19, WY0 - 0.12, 0.5, EAVE - 0.1); pipe(WX0 - 0.17, TWR.y1 + 0.14, 1.3, 17); pipe(BX0 - 0.17, BAY.y0 - 0.55, 1.2, EAVE - 0.1); pipe(-6.6, TWR.y0 - 0.17, 9.6, TWR.top)
  }

  const parts: { part: Part; material: MaterialSpec }[] = [
    { part: wall, material: finish('bodelschwingh-render', 0xe2d5c0) },
    { part: stone, material: finish('bodelschwingh-sandstone', 0xbaa585) },
    { part: slate, material: finish('bodelschwingh-slate', 0x7d858e) },
    { part: win, material: PALETTE.window },
    { part: red, material: finish('bodelschwingh-shutter-red', 0xa0463b) },
    { part: white, material: PALETTE.trim },
  ]
  return parts.filter((p) => p.part.triangles)
}

if (import.meta.main) {
  for (const detail of [false, true]) {
    const file = `models/dortmund-haus-bodelschwingh${detail ? '.detail' : ''}.glb`
    const parts = build(detail)
    writeFileSync(new URL(`../${file}`, import.meta.url), writeGlb('dortmund-haus-bodelschwingh', parts, { license: 'CC0-1.0' }))
    console.log(file, parts.reduce((n: number, p) => n + p.part.triangles, 0), 'triangles', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
