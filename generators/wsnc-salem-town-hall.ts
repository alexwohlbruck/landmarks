/**
 * Salem Town Hall and firehouse, Winston-Salem (1912, Willard C. Northup):
 * procedural, CC0-1.0. Salem's last town hall, with the Rough & Ready Fire
 * Company's two engine doors under its corner tower.
 * bun generators/wsnc-salem-town-hall.ts  (writes the low and detail GLBs)
 *
 * Map frame: x east, y north, z up, metres, turned to bearing -8.8, the axis
 * of OSM way/298853891. Origin: -80.2435679, 36.092104, the outline's centroid
 * moved 0.7 m north-west, since the lidar it was measured in sits that far off
 * the outline. Liberty Street is west, Cemetery Street north. Elevation 0. The
 * low brick building joined to the south (way/298853894) is separate and not
 * drawn.
 *
 * Heights are measured: USGS_LPC_NC_Phase4_Forsyth_2017_LAS_2019 (flown 2017)
 * at 0.5 m. Z() takes lidar metres above 260.36 m and subtracts B = 1.6, the
 * lowest ground at the walls (the south-west corner); the ground climbs 3.1 m
 * to the north-east corner. Pent roof 10.6 to 12.5, flat roof 12.4 falling to
 * 11.55, tower cornice 17.3, tile roof 18.5. The walls come from the lidar
 * eaves less the overhang in the photos; they end 0.5 m south of the OSM outline.
 *
 * Measured from photos (cameras fitted to the corners and eaves, about 0.3 m
 * either way): the openings on the west, north and east sides, the brackets,
 * the hoods, the belfry. The tower's openings repeat on all four sides: the
 * photos show the west, north and east ones.
 *
 * Photos (evidence, https://commons.wikimedia.org/wiki/File:...):
 *  Old_Salem_Town_Hall,_Old_Salem,_Winston-Salem,_NC_(49031258462).jpg and
 *  ..._(49031040476).jpg (west), ..._(49031040866).jpg and
 *  ..._(49030535628).jpg (north-west), ..._(49031041586).jpg and
 *  ..._(49030536463).jpg (north-east), ..._(49031257387).jpg and
 *  ..._(49031038676).jpg (the engine doors' lettering), Warren LeMay, CC0
 * Architect, date and history: the city's marker, in
 *  Historical_Marker,_Old_Salem_Town_Hall,_..._(49031039531).jpg.
 * Roof plan: NC OneMap state orthophotos (terms: free and unrestricted use).
 * Look-only: none.
 *
 * The painted lettering round the engine doors is drawn, as a famous sign, in
 * the detail model: heavy sans capitals along the arch, white on brick.
 *
 * Estimated: the south wall above the annex, plain here, since no photo shows
 * it; its stacks are from the aerial and lidar. The east side's fourth window
 * and the outside stair's depth.
 * Left out: wires, lamps, downpipes on the east side, air conditioners, the
 * access ramp's railing, the marker, the cornerstone.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, type Face, ccw, onFace, flatShape, extrudeShape, arc, archShape, archBand } from './sea-tacoma-union-station'
import { triangulate } from './sea-tacoma-union-station'
import { box, quadO, triO } from './nash-tennessee-state-capitol'
import { prismX, prismY } from './ral-holy-name-of-jesus-cathedral'
import { bar, sash, solid, writePair } from './wsnc-home-moravian-church'
import { Pen, strokes } from './lettering'

const B = 1.6 // lidar metres (above 260.36) of the model's y = 0
const Z = (l: number) => l - B
const X0 = -10, X1 = 11.8, Y0 = -9, Y1 = 6.5 // the main block
const TX0 = -10.4, TX1 = -4.85, TY0 = 2.0, TY1 = 7.55 // the tower
const TX = (TX0 + TX1) / 2, TY = (TY0 + TY1) / 2

/** Heavy sans capitals on a cap height of 1, as centre-lines: [pen, advance]. */
const GLYPH: Record<string, [() => Pen, number]> = {
  R: [() => new Pen().moveTo([0.1, 0]).lineTo([0.1, 0.9]).lineTo([0.35, 0.9]).quadTo([0.62, 0.9], [0.62, 0.68], 3).quadTo([0.62, 0.45], [0.35, 0.45], 3).lineTo([0.12, 0.45]).moveTo([0.36, 0.45]).lineTo([0.64, 0]), 0.82],
  O: [() => new Pen().circle([0.4, 0.5], 0.3, 0.4, 12), 0.88],
  U: [() => new Pen().moveTo([0.1, 1]).lineTo([0.1, 0.35]).quadTo([0.1, 0.1], [0.36, 0.1], 3).quadTo([0.62, 0.1], [0.62, 0.35], 3).lineTo([0.62, 1]), 0.82],
  G: [() => new Pen().moveTo([0.66, 0.75]).quadTo([0.55, 0.9], [0.4, 0.9], 3).quadTo([0.1, 0.9], [0.1, 0.5], 4).quadTo([0.1, 0.1], [0.4, 0.1], 4).lineTo([0.66, 0.2]).lineTo([0.66, 0.46]).lineTo([0.42, 0.46]), 0.86],
  H: [() => new Pen().moveTo([0.1, 0]).lineTo([0.1, 1]).moveTo([0.62, 0]).lineTo([0.62, 1]).moveTo([0.1, 0.5]).lineTo([0.62, 0.5]), 0.82],
  '&': [() => new Pen().moveTo([0.7, 0]).lineTo([0.24, 0.66]).quadTo([0.2, 0.9], [0.38, 0.9], 3).quadTo([0.56, 0.86], [0.46, 0.64], 3).lineTo([0.18, 0.4]).quadTo([0, 0.1], [0.32, 0.08], 3).quadTo([0.58, 0.1], [0.68, 0.42], 3), 0.84],
  E: [() => new Pen().moveTo([0.56, 0.9]).lineTo([0.1, 0.9]).lineTo([0.1, 0.1]).lineTo([0.56, 0.1]).moveTo([0.1, 0.5]).lineTo([0.48, 0.5]), 0.68],
  A: [() => new Pen().moveTo([0.05, 0]).lineTo([0.36, 0.95]).lineTo([0.67, 0]).moveTo([0.18, 0.3]).lineTo([0.54, 0.3]), 0.76],
  D: [() => new Pen().moveTo([0.1, 0.1]).lineTo([0.1, 0.9]).lineTo([0.3, 0.9]).quadTo([0.64, 0.9], [0.64, 0.5], 4).quadTo([0.64, 0.1], [0.3, 0.1], 4).lineTo([0.1, 0.1]), 0.82],
  Y: [() => new Pen().moveTo([0.04, 1]).lineTo([0.34, 0.45]).lineTo([0.64, 1]).moveTo([0.34, 0.48]).lineTo([0.34, 0]), 0.72],
  F: [() => new Pen().moveTo([0.56, 0.9]).lineTo([0.1, 0.9]).lineTo([0.1, 0]).moveTo([0.1, 0.5]).lineTo([0.48, 0.5]), 0.66],
  I: [() => new Pen().moveTo([0.1, 0]).lineTo([0.1, 1]), 0.3],
  C: [() => new Pen().moveTo([0.64, 0.75]).quadTo([0.55, 0.9], [0.4, 0.9], 3).quadTo([0.1, 0.9], [0.1, 0.5], 4).quadTo([0.1, 0.1], [0.4, 0.1], 4).quadTo([0.55, 0.1], [0.64, 0.25], 3), 0.8],
  N: [() => new Pen().moveTo([0.1, 0]).lineTo([0.1, 0.95]).lineTo([0.62, 0.05]).lineTo([0.62, 1]), 0.82],
  '4': [() => new Pen().moveTo([0.46, 0]).lineTo([0.46, 0.95]).lineTo([0.06, 0.3]).lineTo([0.66, 0.3]), 0.74],
  '1': [() => new Pen().moveTo([0.04, 0.72]).lineTo([0.22, 0.92]).lineTo([0.22, 0]), 0.46],
  '7': [() => new Pen().moveTo([0.04, 0.9]).lineTo([0.58, 0.9]).lineTo([0.24, 0]), 0.66],
  '8': [() => new Pen().circle([0.33, 0.7], 0.22, 0.21, 8).circle([0.33, 0.28], 0.26, 0.21, 8), 0.72],
  '.': [() => new Pen().moveTo([0.1, 0]).lineTo([0.1, 0.18]), 0.3],
  "'": [() => new Pen().moveTo([0.1, 0.72]).lineTo([0.1, 1]), 0.28],
  ' ': [() => new Pen(), 0.34],
}

function build(detail: boolean) {
  const brick = new Part(), seam = new Part(), trim = new Part(), win = new Part(), door = new Part(), tile = new Part()
  const fw: Face = { o: [X0, 0, 0], n: [-1, 0] } // s = -y
  const fn: Face = { o: [0, Y1, 0], n: [0, 1] } // s = -x
  const fe: Face = { o: [X1, 0, 0], n: [1, 0] } // s = y
  const tw: Face = { o: [TX0, 0, 0], n: [-1, 0] }, tn: Face = { o: [0, TY1, 0], n: [0, 1] }
  const window = (f: Face, s: number, z0: number, z1: number, w = 0.95, sill = true) => sash(trim, win, f, s, w, Z(z0), Z(z1), detail, false, sill)

  // ============================================================ walls and the flat roof
  box(brick, X0, Y0, X1, Y1, 0, Z(10.6), null)
  prismX(brick, X1 - 0.3, X1, [[Y0, Z(10.6)], [Y1, Z(10.6)], [Y1, Z(11.42)], [Y1 - 0.5, Z(11.8)], [5.3, Z(12.35)], [4.95, Z(12.4)], [4.75, Z(12.85)], [4.35, Z(12.85)], [4.35, Z(11.75)], [Y0, Z(11.75)]])
  prismY(brick, Y0, Y0 + 0.3, [[X0, Z(10.6)], [X1 - 0.3, Z(10.6)], [X1 - 0.3, Z(11.75)], [-8.6, Z(12.6)], [X0, Z(11.44)]])
  box(trim, X1 - 0.38, Y0, X1 + 0.1, 4.35, Z(11.68), Z(11.88))
  prismY(trim, Y0 - 0.08, Y0 + 0.38, [[-8.6, Z(12.6)], [X1 - 0.38, Z(11.74)], [X1 - 0.38, Z(11.88)], [-8.6, Z(12.74)]])
  const xi = X0 + 1.4, yi = Y1 - 1.4
  quadO(trim, [xi, Y0 + 0.3, Z(12.35)], [X1 - 0.3, Y0 + 0.3, Z(11.5)], [X1 - 0.3, yi, Z(11.5)], [xi, yi, Z(12.35)], [0, 0, 1])
  // brick stacks: at the head of each pent roof, and along the south wall
  const stack = (x: number, y: number, w: number, d: number, z0: number, z1: number) => {
    box(brick, x - w / 2, y - d / 2, x + w / 2, y + d / 2, Z(z0), Z(z1))
    if (detail) box(brick, x - w / 2 - 0.07, y - d / 2 - 0.07, x + w / 2 + 0.07, y + d / 2 + 0.07, Z(z1 - 0.22), Z(z1 - 0.06))
  }
  for (const y of [1.25, -1.6, -4.75]) stack(-9.05, y, 0.75, 0.9, 11.4, 12.95)
  stack(-9.0, -8.3, 0.9, 1.3, 11.3, 13.05)
  for (const x of [-2.5, 2.3, 6.5]) stack(x, 5.5, 0.95, 0.75, 11.5, 13.0)
  stack(11.1, 5.75, 1.4, 0.95, 11.3, 12.95)
  for (const [x, z] of [[-3.5, 13.25], [0.8, 13.0], [2.4, 13.0], [4.6, 12.75], [8.8, 12.6]]) stack(x, Y0 + 0.35, 0.8, 0.6, 11.3, z)

  // ============================================================ the seamed pent roofs on scrolled brackets
  const EO = 1.1, ZE = 10.6, ZW = 11.45, ZT = 12.52, ZS = 10.38
  type M = (s: number, d: number, z: number) => V3
  const mN: M = (s, d, z) => [s, Y1 + d, Z(z)], mW: M = (s, d, z) => [X0 - d, -s, Z(z)]
  const mE: M = (s, d, z) => [X1 + d, s, Z(z)], mS: M = (s, d, z) => [s, Y0 - d, Z(z)]
  const dir = (m: M, s: number, d: number, z: number): V3 => { const o = m(0, 0, 0), p = m(s, d, z); return [p[0] - o[0], p[1] - o[1], p[2] - o[2]] }
  /** A (d, z) section carried from s0 to s1 along a wall. */
  const run = (p: Part, m: M, s0: number, s1: number, sec: XY[]) => {
    const q = ccw(sec)
    q.forEach((a, i) => { const b = q[(i + 1) % q.length]; quadO(p, m(s0, ...a), m(s1, ...a), m(s1, ...b), m(s0, ...b), dir(m, 0, b[1] - a[1], a[0] - b[0])) })
    for (const [a, b, c] of triangulate(q)) for (const [s, k] of [[s0, -1], [s1, 1]]) triO(p, m(s, ...q[a]), m(s, ...q[b]), m(s, ...q[c]), dir(m, k * Math.sign(s1 - s0), 0, 0))
  }
  const pent = (m: M, s0: number, s1: number, ret: number) => {
    const up = dir(m, 0, 0.7, 1), side = dir(m, 0.7, 0, 1)
    quadO(seam, m(s0, EO, ZE), m(s1 + EO, EO, ZE), m(s1, 0, ZW), m(s0, 0, ZW), up)
    quadO(seam, m(s0, 0, ZW), m(s1, 0, ZW), m(s1, -1.4, ZT), m(s0, -1.4, ZT), up)
    quadO(seam, m(s1 + EO, EO, ZE), m(s1 + EO, -ret, ZE), m(s1, -ret, ZW), m(s1, 0, ZW), side)
    quadO(brick, m(s0, -1.4, 11.3), m(s1, -1.4, 11.3), m(s1, -1.4, ZT), m(s0, -1.4, ZT), dir(m, 0, -1, 0))
    // fascia, soffit and the cut ends
    quadO(trim, m(s0, EO, ZS), m(s1 + EO, EO, ZS), m(s1 + EO, EO, ZE), m(s0, EO, ZE), dir(m, 0, 1, 0))
    quadO(trim, m(s1 + EO, EO, ZS), m(s1 + EO, -ret, ZS), m(s1 + EO, -ret, ZE), m(s1 + EO, EO, ZE), dir(m, 1, 0, 0))
    quadO(trim, m(s0, 0, ZS), m(s1 + EO, 0, ZS), m(s1 + EO, EO, ZS), m(s0, EO, ZS), [0, 0, -1])
    quadO(trim, m(s1, 0, ZS), m(s1, -ret, ZS), m(s1 + EO, -ret, ZS), m(s1 + EO, 0, ZS), [0, 0, -1])
    quadO(trim, m(s0, 0, ZS), m(s0, EO, ZS), m(s0, EO, ZE), m(s0, 0, ZW), dir(m, -1, 0, 0))
    quadO(trim, m(s1, -ret, ZS), m(s1 + EO, -ret, ZS), m(s1 + EO, -ret, ZE), m(s1, -ret, ZW), dir(m, 0, -1, 0))
    if (!detail) return
    run(trim, m, s0, s1 + EO + 0.08, [[EO, 10.48], [EO + 0.08, 10.52], [EO + 0.08, 10.64], [EO, 10.64]]) // gutter
    // standing seams
    for (let s = s0 + 0.55; s < s1 - 0.2; s += 0.75) {
      const rib = (a: V3, b: V3) => {
        const u = dir(m, 0.03, 0, 0), h: V3 = [0, 0, 0.07], add = (p: V3, q: V3, k: number): V3 => [p[0] + k * q[0], p[1] + k * q[1], p[2] + k * q[2]]
        const A = add(a, u, 1), Bq = add(b, u, 1), C = add(b, u, -1), D = add(a, u, -1)
        quadO(seam, add(A, h, 1), add(Bq, h, 1), add(C, h, 1), add(D, h, 1), up)
        quadO(seam, A, Bq, add(Bq, h, 1), add(A, h, 1), dir(m, 1, 0, 0)); quadO(seam, C, D, add(D, h, 1), add(C, h, 1), dir(m, -1, 0, 0))
        quadO(seam, A, D, add(D, h, 1), add(A, h, 1), dir(m, 0, 1, 0))
      }
      rib(m(s, EO, ZE), m(s, -1.4, ZT))
    }
  }
  pent(mN, TX1 - 0.3, X1, 2.15)
  pent(mW, -TY0 - 0.45, -Y0, 1.4)
  const scroll: XY[] = detail
    ? [[0, 9.55], [0.14, 9.55], [0.2, 9.8], [0.34, 10.0], [0.62, 10.1], [0.95, 10.18], [0.95, ZS], [0, ZS]]
    : [[0, 9.55], [0.2, 9.6], [0.95, 10.18], [0.95, ZS], [0, ZS]]
  const bracket = (m: M, s: number, w = 0.2) => run(trim, m, s - w / 2, s + w / 2, scroll)
  for (const s of [-1.45, -0.25, 1.95, 5.2, 7.5, 8.8]) bracket(mW, s)
  for (const x of [11.6, 9.05, 6.75, 4.5, 2.2, -0.1, -2.35, -4.6]) bracket(mN, x)
  for (const y of [6.3, 4.75]) bracket(mE, y)
  bracket(mS, X0 + 0.2)

  // ============================================================ openings of the main block
  // Liberty Street: three windows over the string course, two engine doors and a small door
  run(trim, mW, -TY0, -Y0, [[0, 7.93], [0.08, 7.93], [0.08, 8.13], [0, 8.13]])
  window(fw, 0.75, 8.2, 10.2, 0.95, false); window(fw, 6.35, 8.2, 10.2, 0.95, false)
  for (const s of [3.05, 4.1]) window(fw, s, 8.2, 10.2, 0.9, false)
  const n = detail ? 14 : 8, zs = 4.22, g0 = 2.0
  const engine = (s: number, words: [string, string]) => {
    const R = 1.42
    extrudeShape(door, fw, archShape(s, 2 * R, Z(g0), Z(zs), n), 0, 0.03)
    for (const k of [-1, 1]) {
      // each leaf: a quarter-round light over a square one
      const a = s + k * 0.13, r = R - 0.22
      const q = arc(s, Z(zs + 0.08), r, k > 0 ? 0 : 90, k > 0 ? 90 : 180, 6).filter((p) => k * (p[0] - a) > 0.03)
      flatShape(win, fw, [[a, Z(zs + 0.08)], ...(k > 0 ? q : []), [a, Z(zs + 0.08) + Math.sqrt(r * r - 0.0169)], ...(k > 0 ? [] : q)], 0.055)
      flatShape(win, fw, bar(Math.min(a, a + k * 1.0), Z(3.1), Math.max(a, a + k * 1.0), Z(zs - 0.12)), 0.055)
      if (detail) extrudeShape(door, fw, bar(Math.min(a, a + k * 1.0), Z(g0 + 0.2), Math.max(a, a + k * 1.0), Z(2.95)), 0.03, 0.06)
    }
    if (detail) flatShape(brick, fw, bar(s - 0.02, Z(g0), s + 0.02, Z(zs) + R - 0.03), 0.04)
    // the painted band, its keystone, and the company's name
    flatShape(trim, fw, archBand(s, Z(zs), 1.5, 1.6, Z(zs), n), 0.03)
    flatShape(trim, fw, archBand(s, Z(zs), 2.02, 2.12, Z(zs), n), 0.03)
    for (const k of [-1, 1]) flatShape(trim, fw, bar(Math.min(s + k * 1.6, s + k * 2.02), Z(zs), Math.max(s + k * 1.6, s + k * 2.02), Z(zs) + 0.09), 0.03)
    extrudeShape(trim, fw, [[s - 0.13, Z(zs) + 1.43], [s + 0.13, Z(zs) + 1.43], [s + 0.2, Z(zs) + 2.18], [s - 0.2, Z(zs) + 2.18]], 0, 0.14)
    const write = (t: string, from: number, to: number) => {
      const H = 0.32, r0 = 1.65, r1 = r0 + H / 2, tot = [...t].reduce((a, c) => a + GLYPH[c][1], 0)
      const sweep = tot * H / r1, want = Math.abs(from - to) * Math.PI / 180, fit = want / sweep
      let u = 0
      for (const c of t) {
        const [mk, adv] = GLYPH[c]
        strokes(trim, mk().paths, { lines: [0.1, 0.9], width: 0.24, depth: 1, place: (a, v, w) => {
          const th = from * Math.PI / 180 - ((u + a) * H * fit) / r1, r = r0 + v * H
          return onFace(fw, s + r * Math.cos(th), Z(zs) + r * Math.sin(th), 0.012 + w * 0.022)
        } })
        u += adv
      }
    }
    if (detail) { write(words[0], ...(words[0].length > 8 ? [174, 97] : [138, 98]) as [number, number]); write(words[1], ...(words[1].length > 8 ? [83, 6] : [82, 46]) as [number, number]) }
  }
  engine(0.68, ['ROUGH&READY', 'FIRE CO. NO. 4']); engine(6.55, ["ORG'D", '1784'])
  extrudeShape(trim, fw, bar(3.2, Z(2.0), 4.35, Z(4.25)), 0, 0.04); flatShape(win, fw, bar(3.34, Z(2.2), 4.21, Z(4.1)), 0.056)
  extrudeShape(trim, fw, [[3.65, Z(4.3)], [3.9, Z(4.3)], [3.97, Z(4.75)], [3.58, Z(4.75)]], 0, 0.1)

  // Cemetery Street: six single windows and a pair over the string course, six below, a door by the tower
  run(trim, mN, TX1, X1, [[0, 7.88], [0.08, 7.88], [0.08, 8.08], [0, 8.08]])
  const nx = [10.15, 7.9, 5.6, 3.35, 1.05, -1.25]
  for (const x of nx) { window(fn, -x, 8.15, 10.15, 0.95, false); window(fn, -x, 5.0, 6.4, 0.95) }
  for (const x of [-3.25, -4.25]) window(fn, -x, 8.15, 10.15, 0.85, false)

  // the back: arched windows, a door off an iron stair
  const seg = (s: number, z0: number, z1: number, w: number, blind = false) => {
    const shape = (e: number): XY[] => { const h = w / 2 + e; return [[s - h, Z(z0) - e], [s + h, Z(z0) - e], [s + h, Z(z1 - 0.18)], [s + h * 0.5, Z(z1 - 0.045) + e], [s, Z(z1) + e], [s - h * 0.5, Z(z1 - 0.045) + e], [s - h, Z(z1 - 0.18)]] }
    if (detail) extrudeShape(trim, fe, shape(0.14), 0, 0.035); else flatShape(trim, fe, shape(0.14), 0.035)
    if (blind) return
    flatShape(win, fe, shape(0), 0.057)
    if (!detail) return
    flatShape(trim, fe, bar(s - w / 2, Z((z0 + z1) / 2) - 0.05, s + w / 2, Z((z0 + z1) / 2) + 0.05), 0.08)
    extrudeShape(trim, fe, bar(s - w / 2 - 0.25, Z(z0) - 0.3, s + w / 2 + 0.25, Z(z0) - 0.1), 0, 0.14)
  }
  for (const y of [3.75, 0.95, -6.4]) seg(y, 8.15, 10.4, 0.95)
  seg(0.95, 5.75, 7.0, 0.9); seg(3.75, 5.75, 7.0, 0.95, true) // the second is a white louvre
  extrudeShape(trim, fe, bar(-3.6, Z(7.4), -2.3, Z(9.75)), 0, 0.04); extrudeShape(door, fe, bar(-3.42, Z(7.4), -2.48, Z(9.6)), 0.04, 0.06)
  {
    const p0 = X1, p1 = X1 + 2.4
    box(seam, p0, -4.7, p1, -1.9, Z(7.2), Z(7.36))
    prismX(seam, X1 + 1.2, p1, [[-1.9, Z(7.36)], [1.7, Z(4.85)], [1.7, Z(4.5)], [1.4, Z(4.5)], [-1.9, Z(7.0)]])
    for (const y of [-4.6, -2.05]) box(seam, p1 - 0.16, y - 0.07, p1 - 0.02, y + 0.07, 0, Z(7.2))
    if (detail) {
      box(seam, p1 - 0.07, -4.7, p1, -1.9, Z(8.26), Z(8.34)); box(seam, p0, -4.7, p1, -4.63, Z(8.26), Z(8.34)); box(seam, p0, -1.97, X1 + 1.2, -1.9, Z(8.26), Z(8.34))
      for (const y of [-4.66, -3.75, -2.85, -1.94]) box(seam, p1 - 0.07, y - 0.035, p1, y + 0.035, Z(7.36), Z(8.26))
      for (const x of [X1 + 1.2, p1 - 0.07]) prismX(seam, x, x + 0.07, [[-1.94, Z(8.26)], [1.6, Z(5.85)], [1.6, Z(5.93)], [-1.94, Z(8.34)]])
      for (const x of [X1 + 1.2, p1 - 0.07]) box(seam, x, 1.55, x + 0.07, 1.62, Z(4.7), Z(5.93))
    }
  }

  // ============================================================ the tower
  {
    const i = 0.09, c = 0.85, zq = 12.75
    box(brick, TX0 + i, TY0 + i, TX1 - i, TY1 - i, 0, Z(13.2), null)
    for (const [x, sx] of [[TX0, 1], [TX1, -1]]) for (const [y, sy] of [[TY0, 1], [TY1, -1]]) {
      const b = (z0: number, z1: number) => box(brick, Math.min(x, x + sx * c), Math.min(y, y + sy * c), Math.max(x, x + sx * c), Math.max(y, y + sy * c), z0, z1)
      if (!detail) { b(0, Z(zq)); continue }
      b(0, Z(3.3))
      const k = 17, h = (zq - 3.36) / k
      for (let j = 0; j < k; j++) b(Z(3.36 + j * h), Z(3.36 + (j + 1) * h - 0.07))
    }
    // the plinth, open at the west door
    box(brick, TX0 + i, TY0 - 0.06, TX1 + 0.06, TY1 + 0.06, 0, Z(2.95))
    for (const [a, b] of [[TY0 - 0.06, 3.62], [5.48, TY1 + 0.06]]) box(brick, TX0 - 0.06, a, TX0 + i, b, 0, Z(2.95))
    box(brick, TX0, TY0, TX1, TY1, Z(zq), Z(14.05))
    const ring = (o: number, z0: number, z1: number, p = trim) => box(p, TX0 - o, TY0 - o, TX1 + o, TY1 + o, Z(z0), Z(z1))
    ring(0.14, 13.17, 13.42); ring(0.34, 13.42, 13.72)
    // the open belfry: four brick piers, a railing, and posts within
    const w = 1.02
    for (const x of [TX0, TX1 - w]) for (const y of [TY0, TY1 - w]) {
      box(brick, x, y, x + w, y + w, Z(14.05), Z(16.1), null)
      box(trim, x - 0.05, y - 0.05, x + w + 0.05, y + w + 0.05, Z(15.84), Z(16.1))
    }
    for (const [x, y] of [[TX - 0.45, TY], [TX + 0.45, TY]]) box(trim, x - 0.13, y - 0.13, x + 0.13, y + 0.13, Z(14.05), Z(16.1), null)
    const rails: [number, number, number, number][] = [
      [TX0 + w, TY0 + 0.25, TX1 - w, TY0 + 0.25], [TX0 + w, TY1 - 0.25, TX1 - w, TY1 - 0.25],
      [TX0 + 0.25, TY0 + w, TX0 + 0.25, TY1 - w], [TX1 - 0.25, TY0 + w, TX1 - 0.25, TY1 - w]]
    for (const [ax, ay, bx, by] of rails) {
      const t = detail ? 0.05 : 0.07, h = ay === by
      for (const [z0, z1] of [[14.14, 14.24], [14.92, 15.04]]) box(trim, ax - (h ? 0 : t), ay - (h ? t : 0), bx + (h ? 0 : t), by + (h ? t : 0), Z(z0), Z(z1))
      const k = detail ? 15 : 5
      for (let j = 1; j < k; j++) {
        const x = ax + (bx - ax) * j / k, y = ay + (by - ay) * j / k
        box(trim, x - 0.035, y - 0.035, x + 0.035, y + 0.035, Z(14.24), Z(14.92), null)
      }
    }
    // entablature, modillions and the wide cornice
    ring(0.04, 16.1, 16.68)
    ring(0.2, 16.62, 16.74)
    if (detail) {
      const k = 14
      for (let j = 0; j <= k; j++) {
        const x = TX0 - 0.1 + (TX1 - TX0 + 0.2) * j / k, y = TY0 - 0.1 + (TY1 - TY0 + 0.2) * j / k
        for (const [a, q] of [[TY0 - 0.46, TY0], [TY1, TY1 + 0.46]]) box(trim, x - 0.08, a, x + 0.08, q, Z(16.74), Z(16.92), null)
        for (const [a, q] of [[TX0 - 0.46, TX0], [TX1, TX1 + 0.46]]) box(trim, a, y - 0.08, q, y + 0.08, Z(16.74), Z(16.92), null)
      }
    }
    ring(0.04, 16.68, 16.95); ring(0.52, 16.92, 17.12); ring(0.62, 17.12, 17.3)
    // the red tile roof and its finial
    const o = 0.56, ap: V3 = [TX, TY, Z(18.5)]
    const cn: V3[] = [[TX0 - o, TY0 - o, Z(17.3)], [TX1 + o, TY0 - o, Z(17.3)], [TX1 + o, TY1 + o, Z(17.3)], [TX0 - o, TY1 + o, Z(17.3)]]
    const outs: V3[] = [[0, -1, 1], [1, 0, 1], [0, 1, 1], [-1, 0, 1]]
    for (let j = 0; j < 4; j++) triO(tile, cn[j], cn[(j + 1) % 4], ap, outs[j])
    box(tile, TX - 0.1, TY - 0.1, TX + 0.1, TY + 0.1, Z(18.3), Z(18.72)); box(tile, TX - 0.2, TY - 0.2, TX + 0.2, TY + 0.2, Z(18.6), Z(18.76))
    for (const f of outs) triO(tile, [TX + (f[0] || 1) * 0.13, TY + (f[1] || 1) * 0.13, Z(18.76)], [TX + (f[0] || -1) * 0.13, TY + (f[1] || -1) * 0.13, Z(18.76)], [TX, TY, Z(19.05)], f)

    // windows with keystones
    const inset = (f: Face): Face => ({ o: [f.o[0] - f.n[0] * i, f.o[1] - f.n[1] * i, 0], n: f.n })
    const key = (f: Face, s: number, z: number) => extrudeShape(trim, f, [[s - 0.13, Z(z)], [s + 0.13, Z(z)], [s + 0.2, Z(z + 0.42)], [s - 0.2, Z(z + 0.42)]], 0, 0.12)
    const iw = inset(tw), inn = inset(tn)
    window(iw, -4.6, 8.35, 10.75, 1.05); key(iw, -4.6, 10.95)
    window(inn, -TX, 8.35, 10.6, 1.05); key(inn, -TX, 10.8)
    window(inn, -TX, 4.0, 6.4, 1.05); key(inn, -TX, 6.6)

    // the tower door on Liberty Street
    const s = -4.55
    extrudeShape(trim, iw, archShape(s, 1.62, Z(2.4), Z(4.6), n), 0, 0.07)
    extrudeShape(door, iw, bar(s - 0.64, Z(2.42), s + 0.64, Z(4.45)), 0.07, 0.1)
    flatShape(win, iw, [...arc(s, Z(4.62), 0.64, 0, 180, n)], 0.09)
    if (detail) {
      for (const k of [-1, 1]) { flatShape(win, iw, bar(s + k * 0.31 - 0.2, Z(3.85), s + k * 0.31 + 0.2, Z(4.3)), 0.12); extrudeShape(door, iw, bar(s + k * 0.31 - 0.2, Z(2.6), s + k * 0.31 + 0.2, Z(3.65)), 0.1, 0.13) }
      for (const a of [45, 90, 135]) { const c2 = Math.cos(a * Math.PI / 180), s2 = Math.sin(a * Math.PI / 180), t = 0.025; flatShape(trim, iw, [[s + s2 * t, Z(4.62) - c2 * t], [s + 0.63 * c2 + s2 * t, Z(4.62) + 0.63 * s2 - c2 * t], [s + 0.63 * c2 - s2 * t, Z(4.62) + 0.63 * s2 + c2 * t], [s - s2 * t, Z(4.62) + c2 * t]], 0.11) }
    }
    box(trim, TX0 - 0.4, -s - 0.95, TX0, -s + 0.95, 0, Z(2.42))
    // Salem hoods: a half barrel, cream inside and dark on top, on two corbels
    const hood = (f: Face, c0: number, z: number, r: number, proj: number) => {
      solid(trim, f, archBand(c0, Z(z), r - 0.14, r, Z(z) - 0.12, n), 0, proj)
      extrudeShape(seam, f, archBand(c0, Z(z), r, r + 0.06, Z(z) - 0.02, n), 0, proj - 0.1)
      for (const k of [-1, 1]) {
        const q = c0 + k * (r - 0.1)
        solid(trim, f, bar(q - 0.1, Z(z) - 0.38, q + 0.1, Z(z) - 0.12), 0, proj * 0.35)
        solid(trim, f, bar(q - 0.1, Z(z) - 0.24, q + 0.1, Z(z) - 0.12), proj * 0.35, proj - 0.04)
      }
    }
    hood(tw, s, 4.68, 1.55, 1.05)
    // the side door on Cemetery Street, in the corner by the tower
    const x = -3.72
    extrudeShape(trim, fn, bar(-x - 0.62, Z(3.0), -x + 0.62, Z(5.55)), 0, 0.04); extrudeShape(door, fn, bar(-x - 0.48, Z(3.0), -x + 0.48, Z(5.42)), 0.04, 0.07)
    if (detail) for (const k of [-1, 1]) flatShape(win, fn, bar(-x + k * 0.22 - 0.16, Z(4.75), -x + k * 0.22 + 0.16, Z(5.2)), 0.09)
    hood(fn, -x, 5.75, 1.05, 1.0)
  }

  // white downpipes on the street fronts
  if (detail) {
    box(trim, X0 - 0.12, TY0 - 0.25, X0, TY0 - 0.12, Z(2.0), Z(10.3)); box(trim, X0 - 0.12, Y0 + 0.1, X0, Y0 + 0.23, Z(1.7), Z(10.3))
    box(trim, 2.25, Y1, 2.38, Y1 + 0.12, Z(3.6), Z(10.3))
  }

  return [
    { part: brick, material: finish('town-hall-brick', 0xb9765e) },
    { part: seam, material: finish('seamed-metal', 0x73655e) },
    { part: trim, material: PALETTE.trim },
    { part: win, material: PALETTE.window },
    { part: door, material: finish('door-grey', 0xa7b4b8) },
    { part: tile, material: finish('red-tile', 0xb5644d) },
  ]
}

if (import.meta.main) await writePair('wsnc-salem-town-hall', 'Salem Town Hall', build, { bearing: -8.8, height: Z(19.05), replaces: ['way/298853891'] })
