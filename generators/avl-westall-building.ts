/**
 * Westall Building (1925, Ronald Greene for W. H. Westall), 20 South Pack
 * Square, Asheville, North Carolina — original procedural geometry, CC0-1.0.
 * bun generators/avl-westall-building.ts writes models/avl-westall-building.glb
 * (low) and .detail.glb (detail) from one builder.
 *
 * Map frame: x east, y north, z up, metres; bearing -13.86. The front looks
 * north over Pack Square. The Jackson Building stands wall to wall on the
 * east: the party wall is x = +3.1 here and x = -4.35 in that model.
 *
 * WHICH OUTLINE: this is the western 6.2 m of OSM way/379487347, which holds
 * both towers; see avl-jackson-building.ts, whose placement alone lists it in
 * `replaces` (this one's is empty on purpose). way/379487346, next door on the
 * west, is the separate "Commerce" building of 1904 and is not replaced.
 *
 * Identity, in order: the orange terracotta crown (pierced balustrade, deep
 * bracketed cornice, four round-headed windows, interlaced pointed arches);
 * the dark brown brick shaft with three twisted terracotta colonnettes; the
 * tall terracotta bank front with its five little windows and wide shop
 * opening; the open light court half way down the west side.
 *
 * Evidence
 * - OSM way/379487347: footprint and position.
 * - USGS 3DEP lidar NC_Phase5_Buncombe_2017 (2017 flight), 0.5 m. Heights in
 *   this code are L = NAVD88 - 669.75, shifted at the end. MEASURED: parapet
 *   32.1, roof 30.9, width 6.4, the light court 1.8 m long and 3.4 m deep on
 *   the west side. The lidar sits 1.4 m south of OSM; the model follows OSM.
 * - Photos (Wikimedia Commons), storey heights by the same projective fit as
 *   the Jackson Building:
 *   "Westall Building, Asheville, NC (46691736762).jpg": the bank front,
 *   square on; "(45829086055)": the front from below; "Jackson Building and
 *   Westall Building, Asheville, NC (45829086795).jpg", "(45829086915)",
 *   "(45829087065)", "(45829087225)", "(45829087335)", "(45829087855)": the
 *   front, and the west side with its court (all Warren LeMay, CC0);
 *   "20 S Pack Square Asheville 1.jpg", "20 S Pack Square Asheville 2.jpg",
 *   "22+20 S Pack Square Asheville.jpg" (Stilfehler, CC BY-SA 4.0): the shop
 *   front, the crown close up; "Square and Jackson Bldg, Asheville NC
 *   2020.jpg" (Han Zheng, CC BY-SA 2.0) and "Jackson Building and Westall
 *   Building, Pack Square and Market Street, Asheville, NC Dec 2023.jpg"
 *   (Warren LeMay, CC BY-SA 2.0): distant views; "Jackson Building,
 *   Asheville, October 2016.jpg" (Thomson200, CC0): the south parapet.
 * - ESTIMATED: moulding depths, the court's balconies' exact levels.
 * - Doubts: no photo shows the south wall below its parapet, so it is plain;
 *   the west wall's windows below the Commerce building's roof are unknown.
 */
import { Part } from './mesh'
import { PALETTE, finish } from './palette'
import { cap, walls, type XY } from './chi-aon-center'
import { Face, save } from './avl-city-hall'
import { BEARING, archMould, beam, box3, lower, pointArc, segArc, under } from './avl-jackson-building'

const HX = 3.1, HY = 9.4
/** The map's lowest ground under this footprint, less its 0.3 m sink, as a lidar height (tools/terrain.ts check). */
const BASE = 1.7
const ROWS = [12.9, 15.85, 18.85, 21.8, 24.75]
const ROOF = 30.9, TOP = 32.1
const COURT = { s: -1.35, n: 0.45, x: 0.35 } // the light court, open to the west

function build(detail: boolean) {
  Face.lite = !detail
  const brick = new Part(), terra = new Part(), win = new Part(), roof = new Part(), door = new Part()
  const SEG = detail ? 10 : 6
  const plan: XY[] = [[-HX, -HY], [HX, -HY], [HX, HY], [-HX, HY], [-HX, COURT.n], [COURT.x, COURT.n], [COURT.x, COURT.s], [-HX, COURT.s]]
  const FLOOR = 17.4 // the court's floor, about the neighbour's roof
  const F = 0.12 // the brick stands this far behind the terracotta front

  // --- body: terracotta bank front below, brick above and round the back
  walls(brick, [[-HX, -HY], [HX, -HY], [HX, HY - 0.6], [-HX, HY - 0.6]], BASE, FLOOR)
  brick.quad([-HX, COURT.s, FLOOR], [COURT.x, COURT.s, FLOOR], [COURT.x, COURT.n, FLOOR], [-HX, COURT.n, FLOOR])
  plan.forEach((a, i) => {
    const b = plan[(i + 1) % plan.length]
    if (i === 2) return // the front
    const cut = (p: XY): XY => [p[0], Math.min(p[1], HY - 0.6)]
    const [c, d] = [cut(a), cut(b)]
    brick.quad([...c, FLOOR], [...d, FLOOR], [...d, TOP - 0.12], [...c, TOP - 0.12])
  })
  const f = new Face([0, HY], [0, 1])
  { // the brick front and its short returns
    const y0 = HY - 0.6, y1 = HY - F
    for (const [z0, z1, p, y] of [[BASE, 11.3, terra, HY], [11.3, 25.75, brick, y1], [25.75, TOP - 1.4, terra, y1]] as [number, number, Part, number][]) {
      p.quad([HX, y0, z0], [HX, y, z0], [HX, y, z1], [HX, y0, z1])
      p.quad([-HX, y, z0], [-HX, y0, z0], [-HX, y0, z1], [-HX, y, z1])
      if (p === brick) f.panel(brick, -HX, HX, z0, z1, -F)
    }
    cap(brick, [[-HX, HY - 0.6], [HX, HY - 0.6], [HX, HY], [-HX, HY]], 11.3)
  }
  // parapet: brick coped in terracotta round the back, roof sunk behind it
  const inner = 0.35
  const deck: XY[] = [[-HX + inner, -HY + inner], [HX - inner, -HY + inner], [HX - inner, HY - 1], [-HX + inner, HY - 1], [-HX + inner, COURT.n + inner], [COURT.x + inner, COURT.n + inner], [COURT.x + inner, COURT.s - inner], [-HX + inner, COURT.s - inner]]
  plan.forEach((a, i) => {
    const j = (i + 1) % 8, b = plan[j], A = [...deck[i]] as XY, B = [...deck[j]] as XY
    if (i === 2) return
    terra.quad([...a, TOP - 0.12], [...b, TOP - 0.12], [...b, TOP], [...a, TOP])
    terra.quad([...a, TOP], [...b, TOP], [...B, TOP], [...A, TOP])
    brick.quad([...B, ROOF], [...A, ROOF], [...A, TOP], [...B, TOP])
  })
  cap(roof, deck, ROOF)
  roof.quad([-HX + inner, HY - 1, ROOF], [HX - inner, HY - 1, ROOF], [HX - inner, HY - 0.3, ROOF], [-HX + inner, HY - 0.3, ROOF])

  // --- the bank front ------------------------------------------------------
  const OX = 2.3, OT = 10.55, DEEP = 0.45
  // the great frame: piers, lintel, and the recess behind them
  f.panel(terra, -HX, -OX, BASE, 11.3, 0); f.panel(terra, OX, HX, BASE, 11.3, 0); f.panel(terra, -OX, OX, OT, 11.3, 0)
  terra.quad(f.P(-OX, BASE, 0), f.P(-OX, BASE, -DEEP), f.P(-OX, OT, -DEEP), f.P(-OX, OT, 0))
  terra.quad(f.P(OX, BASE, -DEEP), f.P(OX, BASE, 0), f.P(OX, OT, 0), f.P(OX, OT, -DEEP))
  terra.quad(f.P(-OX, OT, 0), f.P(-OX, OT, -DEEP), f.P(OX, OT, -DEEP), f.P(OX, OT, 0))
  const g = new Face([0, HY - DEEP], [0, 1])
  g.panel(terra, -OX, OX, BASE, OT, 0)
  const rope = (t: number, z0: number, z1: number, out: number, r: number) => {
    // a twisted colonnette: detail turns an eight-sided shaft, low is a plain half round
    const [x, y] = f.P(t, 0, out), n = detail ? 8 : 4, steps = detail ? Math.round((z1 - z0) / 0.55) : 1
    const ring = (k: number): XY[] => Array.from({ length: n }, (_, i) => {
      const q = (i / n) * 2 * Math.PI + (detail ? k * 0.55 : 0), R = r * (detail && i % 4 < 2 ? 1.18 : 0.92)
      return [x + R * Math.cos(q), y + R * Math.sin(q)] as XY
    })
    for (let k = 0; k < steps; k++) walls(terra, ring(k), z0 + ((z1 - z0) * k) / steps, z0 + ((z1 - z0) * (k + 1)) / steps, ring(k + 1))
  }
  for (const q of [-1, 1]) {
    if (detail) rope(q * (OX - 0.02), 4.9, OT - 0.05, 0, 0.13)
    f.box(terra, q * 2.7 - 0.4, q * 2.7 + 0.4, BASE, q > 0 ? 5.25 : 4.9, 0, 0.08)
  }
  if (detail) beam(terra, f.P(-OX, OT, 0.02), f.P(OX, OT, 0.02), 0.24, 0.24)
  // five small pointed windows between colonnettes
  for (let i = -2; i <= 2; i++) {
    const t = i * 0.82, arc = pointArc(t, 0.27, 9.95, 0.24, detail ? 3 : 2)
    g.poly(win, under(arc, 8.95))
    if (detail) archMould(terra, g, pointArc(t, 0.3, 9.95, 0.3, 3), 0.1, 0, 0.14)
  }
  if (detail) for (let i = -3; i < 3; i++) g.box(terra, (i + 0.5) * 0.82 - 0.08, (i + 0.5) * 0.82 + 0.08, 8.9, 10.0, 0, 0.2)
  g.box(terra, -OX, OX, 8.55, 8.85, 0, 0.26)
  if (detail) {
    g.box(terra, -OX, OX, 7.72, 7.9, 0, 0.18)
    for (let i = 0; i < 15; i++) { const t = -2.1 + i * 0.3; g.box(terra, t - 0.08, t + 0.08, 8.4, 8.55, 0, 0.2) }
    for (const t of [-1.65, 1.65]) g.poly(terra, Array.from({ length: 12 }, (_, k) => [t + 0.19 * Math.cos((k * Math.PI) / 6), 8.15 + 0.19 * Math.sin((k * Math.PI) / 6)] as XY), 0.08)
  }
  { // the shop opening: a flat arch with rounded shoulders, glazed, the oak door in the middle
    const w = 2.02, top = 7.45, r = 0.65, pts: XY[] = [[-w, 5.0], [w, 5.0]]
    for (let k = 0; k <= 4; k++) pts.push([w - r + r * Math.cos((k * Math.PI) / 8), top - r + r * Math.sin((k * Math.PI) / 8)])
    for (let k = 4; k >= 0; k--) pts.push([-w + r - r * Math.cos((k * Math.PI) / 8), top - r + r * Math.sin((k * Math.PI) / 8)])
    g.poly(win, pts)
    g.panel(door, -0.46, 0.46, 4.7, 6.55, 0.1)
    if (detail) {
      const arc = pts.slice(2).reverse()
      archMould(terra, g, arc, 0.14, 0, 0.16)
      g.box(roof, -w, w, 6.6, 6.72, 0.05, 0.13)
      for (const t of [-0.88, 0.88]) g.box(roof, t - 0.05, t + 0.05, 5.0, 7.45, 0.05, 0.13)
    }
  }
  // the bracketed course over the bank
  f.box(terra, -HX, HX, 11.3, 11.95, -F, 0.22)
  if (detail) for (let i = 0; i < 16; i++) { const t = -2.9 + i * 0.387; f.box(terra, t - 0.09, t + 0.09, 11.1, 11.32, 0, 0.2) }

  // --- the brick shaft -----------------------------------------------------
  const T = [-1.72, -0.6, 0.6, 1.72]
  const b = new Face([0, HY - F], [0, 1])
  if (detail) for (const z of ROWS) for (const t of T) {
    b.panel(win, t - 0.38, t + 0.38, z - 0.83, z + 0.83)
    b.box(terra, t - 0.46, t + 0.46, z - 0.97, z - 0.83, 0, 0.1)
  } else for (const [z0, z1] of [[12.07, 13.75], [15.0, 19.7], [20.95, 25.6]]) for (const t of T) b.panel(win, t - 0.38, t + 0.38, z0, z1)
  if (detail) for (const z of ROWS.slice(1)) for (const t of [-1.16, 1.16]) b.box(brick, t - 0.8, t + 0.8, z - 1.85, z - 1.2, 0, 0.05)
  for (const t of [-2.36, 0, 2.36]) {
    const r = t === 0 ? 0.15 : 0.12
    rope(t, 11.95, 25.75, -F + 0.05, detail ? r : r * 1.5)
    b.box(terra, t - 0.22, t + 0.22, 25.45, 25.85, 0, 0.28)
  }

  // --- the crown -----------------------------------------------------------
  const c = b
  c.panel(terra, -HX, HX, 25.75, TOP - 1.4, 0.02)
  if (detail) { // interlaced pointed arches, blue-grey between them
    for (const s of [-1, 1]) {
      const m = s * 1.18, step = 0.52
      c.panel(roof, m - 1.04, m + 1.04, 25.95, 27.2, 0.05)
      for (let i = 0; i < 4; i++) {
        const t = m + (i - 1.5) * step
        archMould(terra, c, pointArc(t, step / 2 - 0.07, 26.05, 0.42, 4), 0.1, 0.05, 0.16)
        for (const q of [-1, 1]) {
          const p: XY[] = [[t - q * 0.05, 26.5], [t + q * 0.07, 26.44], [t + q * 0.36, 27.2], [t + q * 0.22, 27.2]]
          c.prism(terra, q > 0 ? p : [...p].reverse(), 0.05, 0.14)
        }
      }
      for (let i = 0; i <= 4; i++) c.box(terra, m + (i - 2) * step - 0.06, m + (i - 2) * step + 0.06, 25.9, 26.45, 0.05, 0.17)
    }
  } else for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { // the same as bold pointed lights
    const t = s * 1.18 + (i - 1.5) * 0.52
    c.poly(roof, [[t - 0.17, 25.95], [t + 0.17, 25.95], [t + 0.17, 26.3], [t, 26.75], [t - 0.17, 26.3]], 0.06)
  }
  c.box(terra, -HX, HX, 27.2, 27.55, 0, 0.26)
  if (detail) c.box(terra, -HX, HX, 25.75, 25.92, 0, 0.18)
  for (const t of T.map((x) => x * 1.08)) {
    const arc = segArc(t, 0.4, 28.5, 0.4, SEG)
    c.poly(win, under(arc, 27.6), 0.06)
    archMould(terra, c, arc, 0.16, 0.02, 0.16)
  }
  if (detail) for (const t of [-2.42, -1.25, 0, 1.25, 2.42]) { // colonnettes and caps between the windows
    const [x, y] = c.P(t, 0, 0.1)
    box3(terra, x - 0.1, x + 0.1, y - 0.1, y + 0.1, 27.55, 28.35, { ch: 0.05 })
    box3(terra, x - 0.17, x + 0.17, y - 0.1, y + 0.14, 28.35, 28.55, { bottom: true })
  }
  // cornice on brackets, turning on to the west side, then the balustrade
  const CZ = 30.05, OUT = 0.62
  const west = -HX - 0.25
  box3(terra, west, HX, HY - 0.75, HY - F + OUT, CZ, CZ + 0.42, { bottom: true, ch: 0 })
  box3(terra, west + 0.1, HX, HY - 0.75, HY - F + OUT - 0.14, CZ + 0.42, 30.75, {})
  const N = detail ? 13 : 7
  for (let i = 0; i < N; i++) { const t = -2.88 + (i * 5.76) / (N - 1), w = detail ? 0.1 : 0.14; c.prism(terra, [[t - w, 29.35], [t + w, 29.35], [t + w, CZ], [t - w, CZ]], 0.02, detail ? 0.45 : 0.4, false) }
  const by0 = HY - F - 0.32, by1 = HY - F - 0.02
  box3(terra, -HX, HX, by0, by1, 30.7, 31.12, {})
  box3(terra, -HX, HX, by0 - 0.04, by1 + 0.06, 31.88, TOP + 0.05, { bottom: true })
  for (const t of [-2.75, -1.3, 0, 1.3, 2.75]) { const w = Math.abs(t) > 2 ? 0.35 : 0.14; box3(terra, t - w, t + w, by0, by1, 31.1, 31.9, { top: false }) }
  if (detail) for (const m of [-1.85, -0.65, 0.65, 1.85]) for (let i = -2; i <= 2; i++) box3(terra, m + i * 0.21 - 0.05, m + i * 0.21 + 0.05, by0 + 0.08, by1 - 0.08, 31.1, 31.9, { top: false })
  // the parapet's west return, back to the brick
  box3(terra, -HX, -HX + 0.32, HY - 1.05, by1, 30.7, TOP + 0.05, {})
  box3(terra, HX - 0.32, HX, HY - 1.05, by1, 30.7, TOP + 0.05, {})

  // --- the west side: two blocks with the open court between them ----------
  const w = new Face([-HX, 0], [-1, 0]) // t runs south
  const pairs = [-6.9, -5.75, -2.9, -1.75, 3.2, 4.35, 6.7, 7.85]
  for (const [i, t] of pairs.entries()) {
    const arc = segArc(t, 0.4, 28.5, 0.4, SEG)
    w.poly(win, under(arc, 27.65))
    if (detail) archMould(terra, w, arc, 0.12, 0, 0.07)
    if (detail) for (const z of i < 4 ? [24.75, 21.8, 18.85] : [24.95]) { w.panel(win, t - 0.4, t + 0.4, z - 0.83, z + 0.83); w.box(terra, t - 0.46, t + 0.46, z - 0.96, z - 0.83, 0, 0.08) }
    else if (i < 4) w.panel(win, t - 0.4, t + 0.4, 20.95, 25.6)
    else w.panel(win, t - 0.4, t + 0.4, 24.1, 25.75)
  }
  for (const [a, z] of [[-HY + 0.6, -COURT.n], [-COURT.s, HY]]) {
    w.box(terra, a, z, 27.25, 27.5, 0, 0.14)
    w.box(terra, a, z, 29.65, 29.95, 0, 0.06)
  }
  // the court's stair balconies
  for (const z of [18.0, 21.0, 24.0, 27.0]) {
    box3(roof, -HX + 0.05, COURT.x, COURT.s, COURT.n, z - 0.18, z, { bottom: true })
    if (detail) for (const h of [0.55, 1.05]) beam(roof, [-HX + 0.09, COURT.s, z + h], [-HX + 0.09, COURT.n, z + h + 0.001], 0.06, 0.07)
    if (detail && z < 27) beam(roof, [-1.6, COURT.n - 0.1, z + 0.05], [-1.6, COURT.s + 0.1, z + 2.7], 0.8, 0.16)
  }

  lower([brick, terra, win, roof, door], BASE)
  return { brick, terra, win, roof, door }
}

export const ANCHOR: [number, number] = [35.5949534, -82.5506316]

if (import.meta.main) {
  for (const detail of [false, true]) {
    const p = build(detail)
    await save('avl-westall-building', 'Westall Building', ANCHOR, BEARING, [
      { part: p.brick, material: finish('westall-brick', 0xa08470) },
      { part: p.terra, material: finish('westall-terracotta', 0xe2b087) },
      { part: p.win, material: PALETTE.window },
      { part: p.roof, material: PALETTE.roof },
      { part: p.door, material: finish('westall-oak', 0x7a5b45) },
    ], detail)
  }
}
