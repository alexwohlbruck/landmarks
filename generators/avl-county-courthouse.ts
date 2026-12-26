/**
 * Buncombe County Courthouse (1924-28, Frank P. Milburn), 60 Court Plaza,
 * Asheville, North Carolina — original procedural geometry, CC0-1.0.
 * bun generators/avl-county-courthouse.ts writes
 * models/avl-county-courthouse.glb (low) and .detail.glb (detail) from one
 * builder. Uses `Face`, `band` and `save` from avl-city-hall.ts.
 *
 * Map frame: x east, y north, z up, metres. Anchor = centroid of OSM
 * way/380236112, -82.548621 35.596015; bearing -15.3 (its walls). The front
 * looks west over Pack Square Park. y = 0 is the ground at the south-east
 * corner, the lowest the building touches; the park front stands 7 m
 * higher. Elevation 0.
 *
 * Identity, in order: the tall tan-brick tower over broad lower wings; the
 * giant Corinthian colonnade, six columns to a face, under the deep cornice
 * and attic; the two pavilions with pilasters and cartouches flanking the
 * set-back middle; the granite portico with its pair of columns and big
 * cartouche; the green window frames.
 *
 * Evidence
 * - OSM way/380236112 (an I plan, 38.8 x 43.3 m; "levels" 14, no height).
 * - USGS 3DEP lidar NC_Phase5_Buncombe_2017 (2017 flight), 0.5 m, read in
 *   this frame; z in this code = NAVD88 - 662.78, and `settle` then raises
 *   all but the feet 0.47 m to the map's own lowest ground. MEASURED: wings' roof 33.4, cornice
 *   33.9, parapet 35.1, corner blocks 36.1; the front middle 22.2; portico
 *   20.7; tower x -13.4..16, 29 m deep, roof 65.5, parapet 66; penthouse 68
 *   and 70. The lidar sits 0.9 m south of the OSM outline; the anchor and
 *   the outline follow OSM.
 * - Photos (Wikimedia Commons), storeys and bays scaled from them against
 *   the lidar heights:
 *   "Buncombe County Courthouse.JPG" (Teemu08, CC BY-SA 3.0): the front,
 *   its storeys, cornices and colours;
 *   "Buncombe County Courthouse, Asheville, NC (46019892304).jpg",
 *   "(46019893264)", "(46019892334)" (Warren LeMay, CC0): front elevation,
 *   the north side's bays and paired pilasters, the south-west corner;
 *   "Buncombe County Courthouse (March 2023).jpg" (DiscoA340, CC BY-SA 4.0):
 *   the tower from the north-west; "... (February 2023) 3.jpg" and
 *   "Asheville City Hall-Buncombe County Courthouse (February 2023).jpg"
 *   (DiscoA340, CC BY-SA 4.0): the floodlighting;
 *   "Buncombe County Courthouse 2.jpg" (Stilfehler, CC BY-SA 4.0): the
 *   whole from the south-west.
 * - Published: 1924-28, Milburn (National Register, NRHP 79001674).
 * - ESTIMATED: colonnade recess, cornice projections, penthouse edges.
 * - Doubts: no photo shows the east side; its tower face repeats the others
 *   and its lower wall is plain. The 'BUNCOMBE COUNTY COURT HOUSE' frieze
 *   lettering and the flagpoles are left out.
 *
 * Night: the tower is floodlit from the wings' roofs and at the colonnade;
 * the wings are dark but for their windows.
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { block, cap, inset, lathe, parapetRoof, rect, walls, type XY } from './chi-aon-center'
import { Face, band, save, settle } from './avl-city-hall'

const FACES: XY[] = [[-1, 0], [0, -1], [1, 0], [0, 1]] // west (front), south, east, north
const TX = 1.3, TH = 14.65 // the tower's centre and half-width
const W0 = -17.7, W1 = 20.7, WY = 21.6, IN = 13 // the wings: x range, outer and inner y
const LIT = 33.4 // the wings' roof, where the floodlighting starts
/** The map stands y = 0 at 662.31 m (tools/terrain.ts check), 0.47 below the datum the heights here are read from. */
const SETTLE = 0.47

function build(detail: boolean) {
  Face.lite = !detail
  const brick = new Part(), stone = new Part(), win = new Part(), green = new Part(), roof = new Part()

  /** A window: slate glass in its green frame, on a stone sill in the detail model. */
  const window = (f: Face, t: number, w: number, z0: number, z1: number, out = 0) => {
    f.panel(green, t - w / 2, t + w / 2, z0, z1, out + 0.03)
    const e = 0.25
    if (detail && w > 1.5) { // a mullion between the paired sashes
      f.panel(win, t - w / 2 + e, t - 0.14, z0 + e, z1 - e, out + 0.06)
      f.panel(win, t + 0.14, t + w / 2 - e, z0 + e, z1 - e, out + 0.06)
    } else f.panel(win, t - w / 2 + e, t + w / 2 - e, z0 + e, z1 - e, out + 0.06)
    if (detail) f.box(stone, t - w / 2 - 0.12, t + w / 2 + 0.12, z0 - 0.2, z0, out, out + 0.14)
  }
  /** Storeys [z0, z1]; the low model pairs the colonnade's four into two tall panels. */
  const stack = (f: Face, t: number, w: number, storeys: XY[], out = 0) => {
    if (detail || storeys.length < 4) { for (const [a, b] of storeys) window(f, t, w, a, b, out); return }
    for (let i = 0; i < storeys.length; i += 2) window(f, t, w, storeys[i][0], storeys[Math.min(i + 1, storeys.length - 1)][1], out)
  }
  /** A deep cornice: a stepped bed mould, brackets in the detail model, the corona. */
  const cornice = (ring: XY[], z: number, out: number, step: number) => {
    band(stone, ring, z - 1.7, z - 1.0, 0.12)
    band(stone, ring, z - 0.55, z, out)
    if (!detail) { band(stone, ring, z - 1.0, z - 0.55, out * 0.5); return }
    ring.forEach((a, i) => {
      const b = ring[(i + 1) % ring.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
      const f = new Face([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], [(b[1] - a[1]) / L, -(b[0] - a[0]) / L])
      const n = Math.max(2, Math.round(L / step))
      for (let q = 0; q < n; q++) {
        const t = -L / 2 + ((q + 0.5) * L) / n
        f.box(stone, t - 0.18, t + 0.18, z - 0.95, z - 0.55, 0, out * 0.8)
      }
    })
  }
  /** An oval shield on scrolls: a bold flat boss. */
  const cartouche = (f: Face, t: number, z: number, r: number, o0: number, o1: number) => {
    const n = detail ? 12 : 8
    const ring = (k: number): XY[] => Array.from({ length: n }, (_, i) => [t + r * 0.8 * k * Math.cos((i / n) * 2 * Math.PI), z + r * k * Math.sin((i / n) * 2 * Math.PI)] as XY)
    f.prism(stone, ring(1), o0, o1, true)
    if (detail) f.prism(stone, ring(0.68), o1, o1 + 0.15)
    f.prism(stone, [[t - r * 1.7, z - r], [t + r * 1.7, z - r], [t + r * 0.75, z - r * 0.2], [t - r * 0.75, z - r * 0.2]], o0, o1 - 0.1, true)
  }

  // --- the wings and the front middle ---------------------------------------
  const ROOF = 33.4, CORN = 33.9
  const ROWS: XY[] = [[10.2, 13.1], [14.9, 17.2], [19.0, 21.1]] // under the string course
  const UPPER: XY[] = [[22.9, 25.3], [26.6, 28.3], [29.8, 31.3]]
  for (const s of [-1, 1]) {
    const r = s < 0 ? rect(W0, -WY, W1, -IN) : rect(W0, IN, W1, WY)
    walls(brick, r, 0, CORN); cap(stone, r, CORN) // closes the ledge round the parapet
    parapetRoof(stone, roof, inset(r, 0.25), 35.1, 0.5, 1.7)
    walls(stone, inset(r, 0.25), CORN, 35.1)
    band(stone, r, 0, 9.4, 0.12)
    band(stone, r, 21.7, 22.2, 0.18)
    cornice(r, CORN, 0.8, 1.05)

    // the pavilion's park front: three windows a storey between two pilasters
    const p = new Face([W0, s * (WY + IN) / 2], [-1, 0])
    stack(p, 0, 1.9, ROWS); stack(p, 0, 1.9, UPPER)
    for (const q of [-1, 1]) {
      stack(p, q * 2.35, 0.95, ROWS); stack(p, q * 2.35, 0.95, UPPER)
      p.box(stone, q * 1.45 - 0.42, q * 1.45 + 0.42, 22.2, 31.7, 0, 0.3)
      if (detail) p.box(stone, q * 1.45 - 0.56, q * 1.45 + 0.56, 31.2, 31.7, 0.3, 0.45)
    }
    cartouche(p, 0, 35.2, 0.85, -0.2, 0.2)

    // the long side: end bays, then five bays between pilasters
    const f = new Face([(W0 + W1) / 2, s * WY], [0, s])
    const bays: XY[] = [[0, 1.9], [3.45, 1.9], [-3.45, 1.9], [6.9, 1.9], [-6.9, 1.9], [11.1, 2.0], [-11.1, 2.0], [15.6, 1.2], [-15.6, 1.2]]
    for (const [t, w] of bays) { stack(f, t, w, ROWS); stack(f, t, w, UPPER) }
    for (const q of [-1, 1]) for (const t of [1.72, 5.17, 8.55, 9.45, 12.95]) {
      f.box(stone, q * t - 0.4, q * t + 0.4, 22.2, 31.7, 0, 0.3)
      if (detail) f.box(stone, q * t - 0.52, q * t + 0.52, 31.2, 31.7, 0.3, 0.45)
    }
    // the inner return of the pavilion, over the front middle
    const g = new Face([-15.6, s * IN], [0, -s])
    stack(g, 0, 1.2, UPPER)
    // the low blocks standing on the wing's corners
    for (const x of [W0 + 4.6, W1 - 6.4]) block(stone, roof, rect(x - 1.4, s * 17.3 - 1.4, x + 1.4, s * 17.3 + 1.4), ROOF, 36.1, 0.2)
  }
  { // the front middle, four storeys, with a parapet
    const f = new Face([W0 + 0.3, 0], [-1, 0]), M = 21.6
    f.panel(brick, -IN, IN, 0, M, 0)
    f.box(stone, -IN, IN, 0, 9.4, 0, 0.12)
    f.box(stone, -IN, IN, M, 22.4, -0.6, 0.2, true)
    roof.quad([W0 + 0.3, -IN, M], [-13, -IN, M], [-13, IN, M], [W0 + 0.3, IN, M])
    for (const t of [-11.4, -6.9, 6.9, 11.4]) stack(f, t, 1.8, ROWS)
    if (detail) for (const t of [-11.4, -6.9, 6.9, 11.4]) f.panel(win, t - 0.8, t + 0.8, 7.2, 8.4, 0.17)
  }

  // --- the portico ----------------------------------------------------------
  {
    const X = -20, f = new Face([X, 0], [-1, 0]), FL = 8.6, back = W0 + 0.3
    for (const s of [-1, 1]) block(stone, null, s < 0 ? rect(X, -5.35, back, -3.85) : rect(X, 3.85, back, 5.35), 0, 17, 0)
    block(stone, stone, rect(X, -5.35, back, 5.35), 17, 18.2, 0)
    cap(stone, rect(X, -5.35, back, 5.35), 17, false)
    band(stone, rect(X, -5.35, back, 5.35), 18.2, 18.75, 0.75)
    block(stone, stone, rect(X + 0.2, -5.2, back, 5.2), 18.2, 20.7, 0.15)
    for (const s of [-1, 1]) f.box(stone, s * 4.3 - 0.95, s * 4.3 + 0.95, 18.75, 20.85, -0.2, 0.05)
    cartouche(f, 0, 20.2, 1.35, -0.2, 0.35)
    if (detail) for (let t = -5.7; t <= 5.71; t += 0.95) f.box(stone, t - 0.16, t + 0.16, 17.85, 18.2, 0, 0.6)
    // floor, steps, the pair of columns in the opening
    block(stone, stone, rect(X, -3.85, back, 3.85), 0, FL, 0)
    for (let i = 0; i < 4; i++) block(stone, stone, rect(X - 0.6 * (i + 1), -3.6, X - 0.6 * i, 3.6), 0, FL - 0.45 * (i + 1), 0)
    for (const s of [-1, 1]) {
      block(stone, stone, rect(X - 2.4, s * 4.6 - 0.75, X, s * 4.6 + 0.75), 0, 8.5, 0.1)
      lathe(stone, X + 0.85, s * 2.95, [[0.72, FL], [0.72, FL + 0.35], [0.58, FL + 0.45], [0.5, 16.3], [0.72, 16.6], [0.72, 17]], detail ? 16 : 10)
      if (detail) block(stone, stone, rect(X + 0.1, s * 2.95 - 0.75, X + 1.6, s * 2.95 + 0.75), FL, FL + 0.2, 0)
    }
    // the doors under a hood, and the window over them
    const d = new Face([back, 0], [-1, 0])
    d.panel(brick, -3.85, 3.85, FL, 17, 0.03)
    for (const t of [-2.4, 0, 2.4]) d.panel(win, t - 0.75, t + 0.75, FL, 11.5, 0.08)
    d.box(stone, -1.1, 1.1, 11.7, 12.1, 0.03, 0.35)
    for (const t of [-2.4, 0, 2.4]) window(d, t, 1.4, 13, 16, 0.04)
  }

  // --- the tower --------------------------------------------------------------
  const tower = rect(TX - TH, -TH, TX + TH, TH)
  const COL0 = 45.3, COL1 = 58.7, DEEP = 1.3, OPEN = 9.65
  walls(brick, tower, 0, LIT); walls(brick, tower, LIT + 0.002, COL0) // apart, so the lower wall's top stays unlit
  band(stone, tower, 44.7, 45.3, 0.25)
  walls(stone, tower, COL1, 62.4); cap(stone, tower, 62.4) // closes the ledge round the set-back attic
  cornice(tower, 62.3, 1.0, 0.95)
  walls(stone, inset(tower, 0.15), 62.3, 65.7)
  parapetRoof(stone, roof, inset(tower, 0.15), 65.7, 0.5, 0.4)
  const LOWER: XY[] = [[34.5, 36.4], [38.25, 40.15], [42.0, 43.9]]
  const ORDER: XY[] = [[46.0, 47.6], [49.1, 51.0], [52.5, 54.4], [55.9, 57.8]]
  FACES.forEach((n, k) => {
    const at = (d: number) => new Face([TX * (n[0] ? 1 : 1) + n[0] * d, n[1] * d], n)
    const f = at(TH), r = at(TH - DEEP)
    // the walls each side of the colonnade, with one window a storey
    for (const s of [-1, 1]) {
      const [a, b] = s < 0 ? [-TH, -OPEN] : [OPEN, TH]
      f.panel(brick, a, b, COL0, COL1, 0)
      const e = s * OPEN, p0 = f.P(e, COL0), q0 = r.P(e, COL0), p1 = f.P(e, COL1), q1 = r.P(e, COL1)
      if (s < 0) brick.quad(p0, q0, q1, p1); else brick.quad(q0, p0, p1, q1)
      stack(f, s * 12.1, 1.35, ORDER)
      stack(f, s * 12.1, 1.8, LOWER)
      window(f, s * 12.1, 1.5, 59.5, 60.8) // the frieze and attic grilles
      if (detail) window(f, s * 12.1, 1.5, 63.3, 64.5, -0.15)
      f.box(stone, Math.min(s * 9.75, TH * s), Math.max(s * 9.75, TH * s), 65.7, 66.2, -0.65, 0, true)
    }
    // the recess: wall, floor, soffit
    r.panel(brick, -OPEN, OPEN, COL0, COL1, 0)
    stone.quad(f.P(-OPEN, COL0), f.P(OPEN, COL0), r.P(OPEN, COL0), r.P(-OPEN, COL0))
    stone.quad(r.P(-OPEN, COL1), r.P(OPEN, COL1), f.P(OPEN, COL1), f.P(-OPEN, COL1))
    // six Corinthian columns on pedestals, five bays of windows behind
    for (let i = 0; i < 6; i++) {
      const t = (i - 2.5) * 3.48, c = f.P(t, 0, -0.68)
      f.box(stone, t - 0.72, t + 0.72, COL0, 46.7, -1.25, 0, detail)
      lathe(stone, c[0], c[1], detail
        ? [[0.66, 46.7], [0.66, 46.95], [0.55, 47.1], [0.55, 51], [0.47, 57.0], [0.52, 57.1], [0.5, 57.5], [0.74, 58.35]]
        : [[0.62, 46.7], [0.5, 57.1], [0.74, 58.4]], detail ? 12 : 8, Math.PI / 8)
      f.box(stone, t - 0.75, t + 0.75, 58.35, COL1, -1.3, 0, false)
    }
    for (let i = 0; i < 5; i++) {
      const t = (i - 2) * 3.48
      stack(r, t, 1.95, ORDER)
      stack(f, t, 1.9, LOWER)
      window(f, t, 1.5, 59.5, 60.8)
      if (detail) {
        window(f, t, 1.5, 63.3, 64.5, -0.15)
        // the balustrade between the pedestals: a rail on posts
        f.box(stone, t - 1.02, t + 1.02, 46.35, 46.6, -0.5, -0.2, true)
        for (const q of [-0.75, -0.25, 0.25, 0.75]) f.box(stone, t + q - 0.09, t + q + 0.09, COL0, 46.35, -0.44, -0.26, true)
      }
    }
    if (k === 0) { // the courtroom storeys over the front middle
      for (let i = 0; i < 5; i++) {
        const t = (i - 2) * 3.48
        window(f, t, 1.95, 27.7, 31.7)
        if (detail) f.panel(green, t - 0.97, t + 0.97, 30.2, 30.4, 0.08)
        window(f, t, 1.9, 24.6, 26.3)
      }
      for (const s of [-1, 1]) stack(f, s * 11.6, 1.7, [[24.6, 26.3], [27.5, 29.0], [30.9, 32.3]])
      f.box(stone, -IN, IN, CORN - 0.55, CORN, 0, 0.8)
      f.box(stone, -IN, IN, CORN - 1.0, CORN - 0.55, 0, 0.4)
      f.box(stone, -IN, IN, CORN - 1.9, CORN - 1.0, 0, 0.12)
      if (detail) for (let t = -IN + 0.9; t < IN - 0.8; t += 1.05) f.box(stone, t - 0.18, t + 0.18, CORN - 0.95, CORN - 0.55, 0.4, 0.66)
    }
    if (detail) for (const s of [-1, 1]) cartouche(f, s * 12.1, 62.9, 0.42, 0.2, 0.5)
  })
  // the lift and plant rooms on the roof
  block(stone, roof, rect(-4.5, -7.5, 14.6, 7.5), 65.3, 67.8, 0.2)
  block(stone, roof, rect(-1.2, -5.0, 14.6, 5.0), 67.8, 69.7, 0.2)

  return { brick, stone, win, green, roof }
}

// Night: lamps on the wings' roofs and in the colonnade light the tower.
const wash = ([x, y, h]: V3, n: V3) => {
  const p: V3 = [x, y, h - SETTLE]
  // only the tower: the wings' walls and cornices lie outside this plan
  if (p[2] < LIT + 0.001 || p[0] < -14.8 || p[0] > 17.4 || Math.abs(p[1]) > 16.2 || n[2] > 0.7) return 0
  if (p[2] > 62.3) return 0.25
  return p[2] >= 45.35 ? 0.75 : 1 - ((p[2] - 33) / 12) * 0.35
}

if (import.meta.main) {
  for (const detail of [false, true]) {
    const k = build(detail)
    const parts = [
      { part: k.brick, material: { ...finish('avl-cc-tan-brick', 0xd0b99d), floodlight: wash } as MaterialSpec },
      { part: k.stone, material: { ...finish('avl-cc-limestone', 0xe2d6c3), floodlight: wash } as MaterialSpec },
      { part: k.win, material: PALETTE.window },
      { part: k.green, material: finish('avl-cc-green-frames', 0x4c8a76) },
      { part: k.roof, material: PALETTE.roof },
    ]
    settle(parts, SETTLE)
    await save('avl-county-courthouse', 'Buncombe County Courthouse', [35.596015, -82.548621], -15.3, parts, detail)
  }
}
