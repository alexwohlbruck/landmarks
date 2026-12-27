/**
 * Empire Stores, 53–83 Water Street, DUMBO (Brooklyn Bridge Park):
 * procedural, CC0-1.0.
 * bun generators/nyc-empire-stores.ts   (writes the low and the detail GLB)
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 2.3° (the
 * OSM outline's sides run 2.3° clockwise of north). The origin is the
 * centre of the western block's OSM outline (relation/9710630), on the
 * ground. The site is level (Mapterhorn: 0.6 m across), so elevation 0.
 *
 * The building. Seven brick coffee warehouses between Water Street and the
 * river: four of four storeys (1869) and, at the Main Street end, three of
 * five (1885). Round-headed windows with iron shutters folded back against
 * the wall. Restored in 2017 by S9 and Studio V Architecture with black steel and glass
 * storeys set back on the roof and a courtyard cut into the western block
 * (Wikipedia, "Empire Stores"). The 4 + 3 split is read from the photos.
 *
 * SIGN (lettered on the user's request, 2026-12-26, as an exception to
 * "famous signs only"): EMPIRE STORES in white slab-serif letters standing
 * on the front edge of the black steel canopy at 55 Water Street, the way
 * into the courtyard. Unlit. Letters 0.4 m tall, so the low model has the
 * canopy only. The tenants' small blade signs, the "55" and the names
 * painted on the shutters are left out.
 *
 * SHAPE, corrected in this rework:
 *   - The eastern block was missing. OSM has it as way/1148000306, tagged
 *     "Sweeney Building, 30 Main Street"; "river" and "bridge" show it is the
 *     same row of warehouses, one storey taller. Outline from OSM.
 *   - Four storeys in the western block, not five.
 *   - The real bays: 21 of 3.86 m on the long sides ("canopy" and "2007": the
 *     warehouses read narrow, wide, wide, wide, narrow), not 15 of 5.4 m.
 *   - The rooftop: two set-back tiers, not one flat pavilion.
 *
 * Numbers:
 *   walls 15.2 m west and 18.9 m east: measured, lidar (USGS NY_NewYorkCity,
 *     flown before the rooftop was built).
 *   roof volumes: plans measured on the NYS orthophotos of 2022 and 2024
 *     (5–7 cm). Heights from their shadows, scaled by the walls' own: one
 *     storey is about 5 m with its parapet, the tier with the pool 10 m, the
 *     stair head 2.5 m over that; good to about 1 m. The eastern storey also
 *     scales to 5 m in "river".
 *   openings, west: measured in "canopy" by perspective: wide arches 1.8 m,
 *     narrow 1.0 m; sills at 3.45, 7.2 and 10.7 m, apexes at 2.95, 6.6, 10.1
 *     and 13.45 m. The three eastern bays of the last warehouse are hidden and
 *     taken as wide, which "river" shows on the other side.
 *   openings, east: "river": ten bays of 5.66 m, narrow, wide, narrow twice
 *     and then narrow, wide, wide, narrow. Main Street: "bridge" shows blank
 *     brick with one column of windows.
 *   canopy: 9.4 x 2.6 m, its top 3.9 m up, centred on the courtyard: read in
 *     "canopy" by perspective, about 1 m.
 *   courtyard: OSM inner way 698881895, simplified to its rectangle; the
 *     2022 orthophoto agrees.
 *
 * Photos (Wikimedia Commons, EVIDENCE):
 *   canopy "Empire Stores by S9Architecture", Ivane Katamashvili, CC BY-SA 4.0
 *   2007   "Empire Stores", R.scholz at English Wikipedia, CC BY-SA 3.0
 *   river  "Clock Tower Condominium, Brooklyn, Sept 2017", Thomson200, CC0
 *   bridge "View of Brooklyn Bridge Park from Manhattan Bridge", Wgreaves,
 *          CC BY-SA 4.0 (2019)
 *   "Empire Stores March 2023", "... 001", "Empire Stores View 004",
 *          Kidfly182, CC BY-SA 4.0 (shutters, close; the roof terrace)
 *   NYS orthophotos 2022 and 2024 (NYS ITS Geospatial Services, public)
 * Look-only: none.
 *
 * Night: windows and the rooftop glass glow; the sign does not.
 *
 * Doubts: no open photo shows the west end wall or Water Street east of the
 * canopy; both are drawn with a few narrow windows (estimated).
 */
import { Part, type V3, type MaterialSpec } from './mesh'
import { finish, windowVariant } from './palette'
import { capPoly, ccw, wall, type XY } from './atl-flatiron-building'
import { save } from './avl-s-and-w-cafeteria'
import { arc, outlines, type Glyph, type Pt } from './outline-letters'
import { Pen, strokes } from './lettering'

const X0 = -40.4, X1 = 40.55, Y0 = -28.8, Y1 = 28.7
const CX0 = 14.5, CX1 = 24.5, CY0 = 9, CY1 = 25.6     // courtyard
const WEST = 15.2, EASTH = 18.9
const EAST: XY[] = [[X1, Y0], [62.4, Y0], [62.4, -13.4], [70.6, -13.4], [70.6, -10.2], [97.1, -10.2], [97.1, Y1], [X1, Y1]]

type Storey = [sill: number, apex: number]
const FOUR: Storey[] = [[0.15, 2.95], [3.45, 6.6], [7.2, 10.1], [10.7, 13.45]]
const FIVE: Storey[] = [[0.15, 2.95], [3.5, 6.3], [7.1, 9.9], [10.7, 13.5], [14.3, 17.0]]

/** The sign's slab-serif capitals, traced from "canopy" and rectified; 1 = cap height. */
const E: Glyph = { ring: [[0, 0], [0.93, 0], [0.93, 0.35], [0.77, 0.35], [0.72, 0.19], [0.46, 0.19], [0.46, 0.42], [0.66, 0.42], [0.66, 0.6], [0.46, 0.6], [0.46, 0.81], [0.7, 0.81], [0.75, 0.67], [0.91, 0.67], [0.91, 1], [0, 1], [0, 0.81], [0.13, 0.81], [0.13, 0.19], [0, 0.19]] }
const FOOT = (x0: number, x1: number, a: number, b: number): Pt[] => [[x0, 0], [x1, 0], [x1, 0.19], [b, 0.19], [a, 0.19], [x0, 0.19]]
const GLYPHS: Record<string, { g: Glyph[]; w: number }> = {
  E: { g: [E], w: 0.93 },
  M: { w: 1.42, g: [{ ring: [[0, 0], [0.48, 0], [0.48, 0.19], [0.36, 0.19], [0.36, 0.62], [0.6, 0], [0.82, 0], [1.04, 0.62], [1.04, 0.19], [0.92, 0.19], [0.92, 0], [1.42, 0], [1.42, 0.19], [1.31, 0.19], [1.31, 0.81], [1.42, 0.81], [1.42, 1], [1.0, 1], [0.71, 0.36], [0.42, 1], [0, 1], [0, 0.81], [0.11, 0.81], [0.11, 0.19], [0, 0.19]] }] },
  P: { w: 0.95, g: [{ ring: [[0, 0], [0.58, 0], [0.58, 0.19], [0.46, 0.19], [0.46, 0.36], [0.62, 0.36], ...arc([0.62, 0.68], 0.33, 0.32, -90, 90, 6), [0, 1], [0, 0.81], [0.13, 0.81], [0.13, 0.19], [0, 0.19]], holes: [[[0.46, 0.55], ...arc([0.56, 0.68], 0.09, 0.13, -90, 90, 4), [0.46, 0.81]]] }] },
  I: { w: 0.6, g: [{ ring: [[0, 0], [0.6, 0], [0.6, 0.19], [0.47, 0.19], [0.47, 0.81], [0.6, 0.81], [0.6, 1], [0, 1], [0, 0.81], [0.13, 0.81], [0.13, 0.19], [0, 0.19]] }] },
  R: { w: 1.02, g: [{ ring: [...FOOT(0, 0.56, 0.13, 0.46).slice(0, 4), [0.46, 0.4], [0.54, 0.4], [0.64, 0], [1.02, 0], [1.02, 0.19], [0.92, 0.19], [0.84, 0.46], ...arc([0.6, 0.72], 0.33, 0.28, -40, 90, 5), [0, 1], [0, 0.81], [0.13, 0.81], [0.13, 0.19], [0, 0.19]], holes: [[[0.46, 0.58], ...arc([0.56, 0.695], 0.08, 0.115, -90, 90, 4), [0.46, 0.81]]] }] },
  T: { w: 0.98, g: [{ ring: [[0.2, 0], [0.78, 0], [0.78, 0.19], [0.66, 0.19], [0.66, 0.81], [0.78, 0.81], [0.83, 0.62], [0.98, 0.62], [0.98, 1], [0, 1], [0, 0.62], [0.15, 0.62], [0.2, 0.81], [0.32, 0.81], [0.32, 0.19], [0.2, 0.19]] }] },
  O: { w: 0.96, g: [{ ring: arc([0.48, 0.5], 0.48, 0.52, 0, 340, 17), holes: [arc([0.48, 0.5], 0.16, 0.32, 0, 330, 11)] }] },
  S: { w: 0.86, g: [] }, // a stroke, below
}
/** Each letter's left edge along the word, metres, from the photo. */
const WORD: [string, number][] = [['E', 0], ['M', 0.55], ['P', 1.25], ['I', 1.77], ['R', 2.19], ['E', 2.74], ['S', 3.42], ['T', 3.93], ['O', 4.48], ['R', 5.03], ['E', 5.62], ['S', 6.18]]

function build(detail: boolean) {
  const brick = new Part(), win = new Part(), roof = new Part(), iron = new Part(), glass = new Part(), green = new Part(), white = new Part(), pool = new Part(), sill = new Part()
  const SEG = detail ? 6 : 3
  const frame = (a: XY, b: XY) => {
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]), u: XY = [(b[0] - a[0]) / len, (b[1] - a[1]) / len]
    return { len, P: (s: number, z: number, d = 0): V3 => [a[0] + u[0] * s + u[1] * d, a[1] + u[1] * s - u[0] * d, z] }
  }
  const box = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, top: Part | null = p, under = false) => {
    const r: XY[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
    wall(p, r, z0, z1)
    if (top) capPoly(top, r, z1, true)
    if (under) capPoly(p, r, z0, false)
  }

  // ----------------------------------------------------------- the walls ---
  const west: XY[] = [[X0, Y0], [X1, Y0], [X1, Y1], [X0, Y1]], court: XY[] = [[CX0, CY0], [CX0, CY1], [CX1, CY1], [CX1, CY0]]
  for (const [ring, z] of [[west, WEST], [court, WEST], [EAST, EASTH]] as [XY[], number][]) wall(brick, ring, 0, z)
  for (const [x0, x1, y0, y1] of [[X0, CX0, Y0, Y1], [CX1, X1, Y0, Y1], [CX0, CX1, Y0, CY0], [CX0, CX1, CY1, Y1]]) capPoly(roof, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], WEST, true)
  capPoly(roof, EAST, EASTH, true)

  /** One storey of one bay: the round-headed window and its two iron leaves, each half an arch, folded back. */
  function opening(P: (s: number, z: number, d?: number) => V3, s: number, wide: boolean, [z0, z1]: Storey, ground: boolean) {
    const r = wide ? 0.9 : 0.5, leaf = wide ? 0.88 : 0.46, zs = z1 - r
    if (!wide && ground) z0 = 0.9
    const ring: V3[] = [P(s - r, z0, 0.05), P(s + r, z0, 0.05)]
    for (let k = 0; k <= SEG; k++) ring.push(P(s + r * Math.cos(Math.PI * k / SEG), zs + r * Math.sin(Math.PI * k / SEG), 0.05))
    for (let i = 1; i < ring.length - 1; i++) win.tri(ring[0], ring[i], ring[i + 1])
    for (const k of [-1, 1]) {
      // hinged at the jamb (low side); the meeting edge, its tall side, is now the far one
      const n = detail ? 3 : 1, edge = Array.from({ length: n + 1 }, (_, i): Pt => { const t = i / n; return [s + k * (r + 0.02 + leaf * t), zs + r * Math.sqrt(1 - (1 - t) ** 2)] })
      const d = detail ? 0.09 : 0.06
      const pts = [P(s + k * (r + 0.02), z0, d), P(s + k * (r + 0.02 + leaf), z0, d), ...edge.reverse().map(([u, z]) => P(u, z, d))]
      if (k < 0) pts.reverse()
      for (let i = 1; i < pts.length - 1; i++) iron.tri(pts[0], pts[i], pts[i + 1])
    }
    if (detail && !ground) { // the stone sill
      const a = s - r - 0.12, b = s + r + 0.12, h = z0 - 0.17
      sill.quad(P(a, h, 0.12), P(b, h, 0.12), P(b, z0, 0.12), P(a, z0, 0.12)); sill.quad(P(a, z0, 0.12), P(b, z0, 0.12), P(b, z0), P(a, z0))
    }
  }
  /** Bays along a wall: W wide, n narrow, . blank. */
  function bays(a: XY, b: XY, pattern: string, storeys: Storey[], from = 0) {
    const { len, P } = frame(a, b), pitch = len / pattern.length
    ;[...pattern].forEach((c, i) => { if (c !== '.') storeys.forEach((z, f) => { if (f >= from) opening(P, pitch * (i + 0.5), c === 'W', z, f === 0) }) })
  }
  const ROW = 'nWWWnnWWWnnWWWnWWWWWW'
  bays([X0, Y0], [X1, Y0], ROW, FOUR)                                  // Water Street
  bays([X1, Y1], [X0, Y1], [...ROW].reverse().join(''), FOUR)          // the river
  bays([X0, Y1], [X0, Y0], '.n...n...n.', FOUR)                        // the west end (estimated)
  bays([CX0, CY0], [CX0, CY1], 'WWW', FOUR); bays([CX1, CY1], [CX1, CY0], 'WWW', FOUR)
  bays([97.1, Y1], [X1, Y1], 'nWnnWnnWWn', FIVE)                       // the river, eastern block
  bays([X1, Y0], [62.4, Y0], 'nWWn', FIVE)                             // Water Street, eastern block (estimated)
  bays([97.1, -10.2], [97.1, Y1], '....n..', FIVE)                      // Main Street

  // The corbelled brick cornice, as one projecting course.
  if (detail) for (const [ring, z] of [[[[X1, Y1], [X0, Y1], [X0, Y0], [X1, Y0]], WEST], [[[62.4, -13.4], [70.6, -13.4], [70.6, -10.2], [97.1, -10.2], [97.1, Y1], [X1, Y1]], EASTH]] as [XY[], number][])
    for (let i = 0; i < ring.length - 1; i++) {
      const { len, P } = frame(ring[i], ring[i + 1]), d = 0.22
      brick.quad(P(0, z - 0.7), P(len, z - 0.7), P(len, z - 0.4, d), P(0, z - 0.4, d))
      sill.quad(P(-d, z - 0.4, d), P(len + d, z - 0.4, d), P(len + d, z + 0.05, d), P(-d, z + 0.05, d))
      sill.quad(P(-d, z + 0.05, d), P(len + d, z + 0.05, d), P(len + d, z + 0.05, -0.3), P(-d, z + 0.05, -0.3))
    }

  // -------------------------------------------------------- the rooftop ---
  /** A black steel storey: one sheet of glass a side, the posts and the deep roof edge in front. */
  function pavilion(ring: XY[], z0: number, z1: number, top: Part, skip: number[] = []) {
    const edge = 1.0
    ring = ccw(ring)
    ring.forEach((a, i) => {
      const b = ring[(i + 1) % ring.length], { len, P } = frame(a, b)
      iron.quad(P(0, z1 - edge), P(len, z1 - edge), P(len, z1), P(0, z1))
      if (skip.includes(i)) { iron.quad(P(0, z0), P(len, z0), P(len, z1 - edge), P(0, z1 - edge)); return }
      glass.quad(P(0, z0), P(len, z0), P(len, z1 - edge), P(0, z1 - edge))
      const n = Math.max(1, Math.round(len / (detail ? 3.86 : 7.7))), w = detail ? 0.18 : 0.35
      for (let k = 0; k <= n; k++) {
        const s = Math.min(len - w, Math.max(w, len * k / n))
        iron.quad(P(s - w, z0, 0.06), P(s + w, z0, 0.06), P(s + w, z1 - edge, 0.06), P(s - w, z1 - edge, 0.06))
      }
      if (detail) for (let k = 0; k < n; k++) for (const t of [1 / 3, 2 / 3]) { // thin mullions between the posts
        const s = len * (k + t) / n
        iron.quad(P(s - 0.05, z0, 0.04), P(s + 0.05, z0, 0.04), P(s + 0.05, z1 - edge, 0.04), P(s - 0.05, z1 - edge, 0.04))
      }
    })
    capPoly(top, ring, z1, true)
  }
  const A = WEST + 5, B = WEST + 10
  pavilion([[-32.1, -23.2], [35.2, -23.2], [35.2, 4.4], [4.8, 4.4], [4.8, 22.7], [-32.1, 22.7]], WEST, A, roof)
  pavilion([[-19.4, -16.7], [35.2, -16.7], [35.2, 4.4], [-19.4, 4.4]], A, B, roof)
  box(iron, -0.5, 9.7, -16.65, -4.9, B, B + 2.5, roof)                                       // the stair head
  pavilion([[-19.4, 7.1], [-4.4, 7.1], [-4.4, 18.7], [-19.4, 18.7]], A, A + 3.4, iron)       // the restaurant's glazed roof
  pavilion([[41.2, 3.2], [59.0, 3.2], [59.0, -7.4], [88.2, -7.4], [88.2, 23.7], [41.0, 23.7]], EASTH, EASTH + 5, green)
  box(iron, 35.3, 58.3, -17.0, -2.1, WEST, EASTH + 6, roof)                                  // plant and stairs, across both blocks
  // Planting along the parapets.
  for (const [x0, x1, y0, y1, z] of [[-39.6, -34, -10, 10, WEST], [-34, 36, -28, -24.6, WEST], [89.6, 94, -6, 26, EASTH]]) capPoly(green, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], z + 0.12, true)
  // The skylight in the eastern green roof.
  box(iron, 62.4, 72, 8.1, 16.3, EASTH + 5, EASTH + 5.5, glass)
  if (detail) {
    capPoly(pool, [[-14.4, -2.4], [-2, -2.4], [-2, 2.1], [-14.4, 2.1]], B + 0.1, true)
    for (let k = 0; k < 3; k++) box(roof, 63.4 + 5.6 * k, 66.2 + 5.6 * k, -1.6, 3, EASTH + 5, EASTH + 6.8)  // air handlers
    box(iron, 41, 62.2, -28.6, -17.6, EASTH, EASTH + 1.1, roof)                             // the cooling plant
    for (let k = 0; k < 6; k++) {
      const x = 43.6 + 2.9 * k + (k > 1 ? 0.5 : 0) + (k > 3 ? 0.5 : 0)
      box(roof, x, x + 2.5, -26.4, -20.6, EASTH + 1.1, EASTH + 2.6)
      for (const y of [-25, -22]) capPoly(iron, arc([x + 1.25, y], 0.95, 0.95, 0, 315, 7), EASTH + 2.65, true)
    }
    // Rails round the terraces.
    for (const [a, b, z] of [[[X1 - 0.5, Y0 + 0.6], [X0 + 0.6, Y0 + 0.6], WEST], [[X0 + 0.6, Y0 + 0.6], [X0 + 0.6, Y1 - 0.6], WEST], [[X0 + 0.6, Y1 - 0.6], [X1 - 0.5, Y1 - 0.6], WEST], [[X1 + 0.6, Y1 - 0.6], [96.5, Y1 - 0.6], EASTH], [[96.5, Y1 - 0.6], [96.5, -9.6], EASTH]] as [XY, XY, number][]) {
      const { len, P } = frame(a, b)
      for (const s of [0, 1]) { const q = [P(0, z + 1.0), P(len, z + 1.0), P(len, z + 1.1), P(0, z + 1.1)]; if (s) q.reverse(); iron.quad(q[0], q[1], q[2], q[3]) }
      for (let k = 0; k * 4 <= len; k++) { const p = P(k * 4, 0); box(iron, p[0] - 0.04, p[0] + 0.04, p[1] - 0.04, p[1] + 0.04, z, z + 1.05, null) }
    }
    // The cafe awning on the river side: a sloping sheet on posts.
    const lo = 3.3, hi = 4.3, y = 31.9
    for (const s of [0, 1]) { const q: V3[] = [[27.2, y, lo], [27.2, Y1, hi], [63.2, Y1, hi], [63.2, y, lo]]; if (!s) q.reverse(); roof.quad(q[0], q[1], q[2], q[3]) }
    for (let k = 0; k <= 9; k++) box(iron, 27.2 + 3.98 * k, 27.32 + 3.98 * k, y - 0.14, y - 0.02, 0, lo + 0.02, null)
  }

  // ---------------------------------------------- the canopy and its sign ---
  {
    const x0 = 14.8, x1 = 24.2, y = Y0 - 2.6, z0 = 3.45, z1 = 3.9
    box(iron, x0, x1, y, Y0 - 0.02, z0, z1, iron, true)
    if (detail) {
      for (const x of [x0 + 0.8, 19.5, x1 - 0.8]) { // the hanger rods
        const w = 0.05, a: V3 = [x, y + 0.5, z1], b: V3 = [x, Y0, z1 + 2.2]
        for (const k of [-1, 1]) { const q: V3[] = [[a[0] - w * k, a[1], a[2]], [a[0] + w * k, a[1], a[2]], [b[0] + w * k, b[1], b[2]], [b[0] - w * k, b[1], b[2]]]; iron.quad(q[0], q[1], q[2], q[3]) }
      }
      const H = 0.42, left = 19.5 - 3.3
      for (const [ch, at] of WORD) {
        const place = (u: number, v: number, w: number): V3 => [left + at + u * H, y + 0.2 - w, z1 + 0.02 + v * H]
        if (ch === 'S') strokes(white, new Pen().moveTo([0.76, 0.66]).cubicTo([0.7, 0.98], [0.14, 0.98], [0.14, 0.72], detail ? 6 : 3).cubicTo([0.14, 0.48], [0.74, 0.54], [0.74, 0.28], 6).cubicTo([0.74, 0.02], [0.16, 0.02], [0.1, 0.36], 6).paths, { width: 0.25, depth: 0.12, back: true, place })
        else outlines(white, GLYPHS[ch].g, { depth: 0.12, place, side: iron })
      }
    }
  }
  return { brick, win, roof, iron, glass, green, white, pool, sill }
}

if (import.meta.main) for (const detail of [false, true]) {
  const m = build(detail)
  const parts: { part: Part; material: MaterialSpec }[] = [
    { part: m.brick, material: finish('empire-brick', 0x8f5b49) },
    { part: m.win, material: finish('window', 0x64798a, 0.35) },
    { part: m.roof, material: finish('empire-terrace', 0xc9c1b2) },
    { part: m.iron, material: finish('empire-iron', 0x4a4f57) },
    { part: m.glass, material: windowVariant(2, 0x8fa9a8) },
    { part: m.green, material: finish('empire-planting', 0x8c9468) },
    ...(detail ? [
      { part: m.sill, material: finish('empire-stone', 0x7f7a75) },
      { part: m.white, material: finish('empire-sign', 0xf2f1ec) },
      { part: m.pool, material: finish('empire-pool', 0x9fd3d8) },
    ] : []),
  ]
  await save('nyc-empire-stores', 'Empire Stores', detail, parts, { bearing: 2.3, elevation: 0, height: WEST + 12.5, osm: 'relation/9710630' })
}
