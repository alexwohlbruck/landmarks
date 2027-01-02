/**
 * Single Brothers' House, Old Salem, Winston-Salem (timber-framed house 1769,
 * brick addition 1786): procedural, CC0-1.0.
 * bun generators/wsnc-single-brothers-house.ts  (writes the low and detail GLBs)
 *
 * Map frame: x east, y north, z up, metres, turned to bearing -7.5, the axis
 * of OSM way/168186726. Origin: that outline's centroid (-80.24222, 36.087346).
 * It stands alone: the log workshop to the west (way/168186743) is a separate
 * building and is not drawn. Elevation 0.
 *
 * Heights are measured: USGS_LPC_NC_Phase4_Forsyth_2017_LAS_2019 (flown 2017)
 * at 0.5 m. Z() takes lidar metres above 244.22 m and subtracts B = 2.6, the
 * lowest ground at the walls (the south-west corner). Main Street, on the east,
 * is 3.6-4.8 m above that, so the front's foundation sinks into the hill while
 * the cellar storey stands clear at the back. Eaves 13.25, ridge 19.3, pent
 * roof edge 10.8, stacks 20.8 at y 11, 0 and -9. The lidar roof sits 0.45 m
 * east and 0.5 m south of the OSM outline; the model keeps to OSM.
 *
 * Measured from photos (projective fits through the corners and the three
 * chimneys): the joint between the two builds at y = 2, about 0.5 m either
 * way; six window bays in the timber house and five in the brick front; the
 * framing's posts, rails and corner braces; the pent roof round three sides.
 *
 * Photos (evidence, all https://commons.wikimedia.org/wiki/File:...):
 *  Single_Brothers'_House,_Old_Salem,_Winston-Salem,_NC_(49036282066).jpg (east),
 *  ..._(49036294521).jpg (north gable), ..._(49036517987).jpg (north-west),
 *  ..._(49036281726).jpg (brick front), Warren LeMay, CC0
 *  Single_Brothers_House_(7802224988).jpg, Teemu008, CC BY-SA 2.0 (south-east)
 * Roof plan: NC OneMap state orthophotos (terms: free and unrestricted use).
 * Look-only: none. The HABS photos (1937-40) show the older clapboarded and
 * dormered state and shaped nothing here. Commons' "Back of House in Old
 * Salem" is another building.
 *
 * Estimated: the brick addition's west side, half hidden by trees; the
 * bulkhead's depth. Left out: glazing bars beyond a few, brick arches over the
 * windows, railings, the lightning rod, the garden wall and well to the south.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, type Face, flatShape, extrudeShape, arc } from './sea-tacoma-union-station'
import { box, quadO } from './nash-tennessee-state-capitol'
import { prismX, prismY } from './ral-holy-name-of-jesus-cathedral'
import { bar, sash, writePair } from './wsnc-home-moravian-church'

// ============================================================ dimensions
const B = 2.6 // lidar metres (above 244.22) of the model's y = 0
const Z = (l: number) => l - B
const X = 6.35, Y = 16.65 // half the plan
const YJ = 2 // where the 1769 timber-framed house (north) meets the 1786 brick addition (south)
const RIDGE = Z(19.3)

function build(detail: boolean) {
  const brick = new Part(), timber = new Part(), tile = new Part(), trim = new Part(), win = new Part(), stone = new Part()
  const E: Face = { o: [X, 0, 0], n: [1, 0] } // s = y
  const W: Face = { o: [-X, 0, 0], n: [-1, 0] } // s = -y
  const N: Face = { o: [0, Y, 0], n: [0, 1] } // s = -x
  const S: Face = { o: [0, -Y, 0], n: [0, -1] } // s = x
  const window = (f: Face, s: number, z0: number, z1: number, w = 0.98, sill = true) => sash(trim, win, f, s, w, Z(z0), Z(z1), detail, false, sill)

  // ============================================================ walls and roof
  prismY(brick, -Y, Y, [[-X, 0], [X, 0], [X, Z(13.4)], [5.7, Z(13.75)], [4.2, Z(14.95)], [0, Z(19.15)], [-4.2, Z(14.95)], [-5.7, Z(13.75)], [-X, Z(13.4)]])
  // the tile roof, kicked out at the eaves
  const top: XY[] = [[-6.95, Z(13.25)], [-5.7, Z(13.88)], [-4.2, Z(15.1)], [0, RIDGE], [4.2, Z(15.1)], [5.7, Z(13.88)], [6.95, Z(13.25)]]
  const under: XY[] = [[6.95, Z(13.05)], [5.7, Z(13.66)], [4.2, Z(14.86)], [0, Z(19.05)], [-4.2, Z(14.86)], [-5.7, Z(13.66)], [-6.95, Z(13.05)]]
  prismY(tile, -Y - 0.3, Y + 0.45, [...top, ...under])
  // white coved eaves
  for (const sg of [-1, 1]) prismY(trim, -Y - 0.2, Y + 0.2, [[sg * X, Z(12.95)], [sg * (X + 0.08), Z(12.95)], [sg * 6.85, Z(13.08)], [sg * 6.85, Z(13.2)], [sg * X, Z(13.45)]])
  // the south gable's white barge boards
  for (const sg of [-1, 1]) {
    const line: XY[] = [[0, 19.02], [4.2, 14.84], [5.7, 13.64], [6.9, 13.06]]
    for (let i = 0; i < 3; i++) {
      const [p, q] = [line[i], line[i + 1]]
      extrudeShape(trim, S, [[sg * p[0], Z(p[1])], [sg * q[0], Z(q[1])], [sg * q[0], Z(q[1] - 0.33)], [sg * p[0], Z(p[1] - 0.33)]], 0, 0.22)
    }
  }
  // three brick stacks on the ridge
  for (const y of [11, 0, -9]) {
    box(brick, -0.55, y - 0.68, 0.55, y + 0.68, Z(18.3), Z(20.85))
    box(brick, -0.67, y - 0.8, 0.67, y + 0.8, Z(20.5), Z(20.78))
    if (detail) box(trim, -0.61, y - 0.74, 0.61, y + 0.74, Z(20.28), Z(20.42))
  }
  // foundations: rubble under the timber house, painted blocks under the brick one
  box(stone, -X - 0.07, YJ, X + 0.07, Y + 0.07, 0, Z(6.86)); box(stone, -X - 0.07, -Y - 0.07, X + 0.07, YJ, 0, Z(7.0))

  // ============================================================ the timber frame
  const T = 0.26
  /** One straight timber on a face, from (s0, z0) to (s1, z1). */
  const stick = (f: Face, s0: number, z0: number, s1: number, z1: number, t = T) => {
    const L = Math.hypot(s1 - s0, z1 - z0), u = (-(z1 - z0) / L) * t / 2, v = ((s1 - s0) / L) * t / 2
    const q: XY[] = [[s0 + u, Z(z0) + v], [s1 + u, Z(z1) + v], [s1 - u, Z(z1) - v], [s0 - u, Z(z0) - v]]
    if (detail) extrudeShape(timber, f, q, 0, 0.02)
    else flatShape(timber, f, q, 0.02)
  }
  /** The framing of one storey between a and b: posts beside each opening and between them, rails, corner braces. */
  const storey = (f: Face, a: number, b: number, z0: number, z1: number, rails: number[], openings: number[], braces: [number, number][]) => {
    stick(f, a, z0 + T / 2, b, z0 + T / 2); stick(f, a, z1 - T / 2, b, z1 - T / 2)
    for (const z of rails) stick(f, a, z, b, z, 0.2)
    const posts = [a + T / 2, b - T / 2]
    const o = [...openings].sort((p, q) => p - q)
    o.forEach((s, i) => {
      posts.push(s - 0.7, s + 0.7)
      if (i && s - o[i - 1] > 2.7) posts.push((s + o[i - 1]) / 2)
    })
    for (const s of posts) stick(f, s, z0, s, z1)
    for (const [s0, s1] of braces) stick(f, s0, z0 + 0.1, s1, z1 - 0.1)
  }
  const eU = [3.35, 5.45, 7.95, 10.5, 13.05, 15.05], eL = [3.35, 5.45, 7.95, 13.05, 15.05], doorY = 10.6
  const wA = [3.6, 5.6, 7.9, 10.7, 13.3, 15.05]
  const nA = [-4.05, -0.2, 3.85] // north gable, s = -x
  const lo: [number, number, number[]] = [6.84, 10.75, [7.8, 9.0]], up: [number, number, number[]] = [11.5, 13.25, [12.7]]
  storey(E, YJ + 0.15, Y, ...lo, [...eL, doorY], [[2.75, 2.35]]); storey(E, YJ + 0.15, Y, ...up, eU, [[2.35, 2.7]])
  storey(W, -Y, -YJ - 0.15, ...lo, wA.map((y) => -y), [[-2.75, -2.35]]); storey(W, -Y, -YJ - 0.15, ...up, wA.map((y) => -y), [[-2.35, -2.7]])
  storey(N, -X, X, ...lo, nA, [[-5.85, -5.05], [5.85, 5.05]]); storey(N, -X, X, 11.5, 13.55, [12.7], nA, [[-5.2, -5.6], [5.2, 5.6]])
  // the north gable
  {
    const half = (z: number) => (18.95 - z) / 1.0
    for (const [z, t] of [[14.85, 0.2], [15.6, 0.2], [16.45, T], [17.5, 0.2]]) stick(N, -half(z), z, half(z), z, t)
    for (const s of [-1.75, 1.75, -0.32, 0.32]) stick(N, s, 13.5, s, 16.45)
    for (const s of [-3.4, 3.4]) stick(N, s, 13.5, s, 19.0 - 3.4 * 0.985 - 0.25)
    for (const s of [-0.62, 0.62]) stick(N, s, 16.45, s, 18.25)
  }

  // ============================================================ the shingled pent roof round three sides
  {
    const o = 1.15, zi = Z(11.72), zo = Z(10.8), t = 0.16
    const I: XY[] = [[X, YJ - 0.1], [X, Y], [-X, Y], [-X, YJ - 0.1]]
    const O: XY[] = [[X + o, YJ - 0.1], [X + o, Y + o], [-X - o, Y + o], [-X - o, YJ - 0.1]]
    const outs: V3[] = [[1, 0, 1], [0, 1, 1], [-1, 0, 1]]
    for (let i = 0; i < 3; i++) {
      const [a, b, c, d] = [I[i], I[i + 1], O[i + 1], O[i]]
      quadO(timber, [...a, zi], [...b, zi], [...c, zo], [...d, zo], outs[i])
      quadO(timber, [...a, zi - 0.25], [...b, zi - 0.25], [...c, zo - t], [...d, zo - t], [0, 0, -1])
      quadO(timber, [...d, zo], [...c, zo], [...c, zo - t], [...d, zo - t], [outs[i][0], outs[i][1], 0])
    }
    for (const k of [0, 3]) quadO(timber, [...I[k], zi], [...O[k], zo], [...O[k], zo - t], [...I[k], zi - 0.25], [0, -1, 0])
    // the outlookers that carry it
    if (detail) {
      // each fills the wedge between a level foot and the roof's sloping underside
      const k = (zi - 0.25 - (zo - t)) / o, d = 0.98
      const wedge = (w: number, sg: number): XY[] => [[sg * w, Z(10.4)], [sg * (w + d), Z(10.4)], [sg * (w + d), zi - 0.25 - k * d], [sg * w, zi - 0.25]]
      for (let y = 3; y < Y; y += 1.9) for (const sg of [-1, 1]) prismY(timber, y - 0.1, y + 0.1, wedge(X, sg))
      for (const x of [-6.1, -1.75, 1.75, 6.1]) prismX(timber, x - 0.13, x + 0.13, wedge(Y, 1))
    }
  }

  // ============================================================ windows
  for (const y of eU) window(E, y, 11.72, 13.0, 0.98, false)
  for (const y of eL) window(E, y, 7.95, 9.55, 0.98, false)
  for (const y of wA) { window(W, -y, 11.72, 13.0, 0.98, false); window(W, -y, 7.95, 9.55, 0.98, false) }
  for (const s of nA) { window(N, s, 7.95, 9.55, 0.98, false); window(N, s, 11.72, 13.05, 0.98, false) }
  for (const s of [-1.05, 1.05]) window(N, s, 14.8, 16.2, 0.98, false)
  window(N, 0, 17.45, 18.2, 0.8, false)
  const bU = [-13.3, -10, -6.9, -3.9, -1]
  for (const y of bU) window(E, y, 11.5, 12.9)
  for (const y of bU.slice(0, 4)) window(E, y, 8.0, 9.6)
  const wB = [-0.6, -3.2, -6.1, -9, -12, -14.8]
  for (const y of wB) { window(W, -y, 11.5, 12.9); window(W, -y, 8.0, 9.6) }
  for (const s of [-3.2, 2.7]) { window(S, s, 8.0, 9.7); window(S, s, 11.5, 13.1) }
  for (const s of [-1.35, 1.35]) window(S, s, 14.75, 16.2)
  for (const s of [-3.25, 3.25]) window(S, s, 14.1, 14.8, 0.55)
  window(S, 0, 17.35, 18.1, 0.6)
  // cellar windows on the downhill side
  const cellar: Face = { o: [-X - 0.07, 0, 0], n: [-1, 0] }
  for (const y of [7.4, 5.2, 3.0, -4.2, -7.4, -10.7]) window(cellar, -y, 4.6, 6.2, 0.9)

  // ============================================================ doors
  {
    // the timber house: broad brown leaves under a transom light
    extrudeShape(timber, E, bar(doorY - 0.95, Z(7.1), doorY + 0.95, Z(9.95)), 0, 0.03)
    flatShape(trim, E, bar(doorY - 0.8, Z(9.4), doorY + 0.8, Z(9.88)), 0.044); flatShape(win, E, bar(doorY - 0.72, Z(9.46), doorY + 0.72, Z(9.82)), 0.058)
    // the brick addition: the same in a white frame, under a round relieving arch
    const s = -1
    extrudeShape(trim, E, bar(s - 0.95, Z(7.35), s + 0.95, Z(10.05)), 0, 0.03)
    extrudeShape(timber, E, bar(s - 0.72, Z(7.4), s + 0.72, Z(9.4)), 0.03, 0.05)
    flatShape(win, E, bar(s - 0.72, Z(9.5), s + 0.72, Z(9.9)), 0.055)
    if (detail) {
      const zs = Z(10.05), r = 1.05
      const band: XY[] = [...arc(s, zs - 0.35, r, 20, 160, 10), ...arc(s, zs - 0.35, r + 0.28, 160, 20, 10)]
      extrudeShape(brick, E, band, 0, 0.05)
    }
    box(stone, X, s - 1.1, X + 1.0, s + 1.1, 0, Z(7.0)); box(stone, X, s - 0.95, X + 0.55, s + 0.95, 0, Z(7.3))
    // the cellar's arched doorway
    extrudeShape(timber, cellar, [[1.1, Z(3.6)], [2.3, Z(3.6)], ...arc(1.7, Z(5.6), 0.6, 0, 180, detail ? 10 : 6)], 0, 0.04)
  }
  // the stone cellar bulkhead with its board roof
  box(stone, -X - 1.8, 9, -X, 15.6, 0, Z(5.7), null)
  prismY(timber, 8.8, 15.8, [[-X - 2.05, Z(5.55)], [-X, Z(6.75)], [-X, Z(6.9)], [-X - 2.05, Z(5.7)]])
  prismY(stone, 9, 15.6, [[-X - 1.8, Z(5.6)], [-X, Z(5.6)], [-X, Z(6.7)]])

  // white downpipes: at the joint between the two builds, and at the corners in the detail model
  for (const sg of [-1, 1]) for (const y of detail ? [YJ, Y - 0.25, -Y + 0.12] : [YJ]) box(trim, sg > 0 ? X : -X - 0.16, y - 0.09, sg > 0 ? X + 0.16 : -X, y + 0.09, Z(sg > 0 ? 6.4 : 3.6), Z(13))

  return [
    { part: brick, material: finish('salem-brick', 0xbb866b) },
    { part: timber, material: finish('oak-frame', 0x645950) },
    { part: tile, material: finish('salem-tile', 0xa9644f) },
    { part: trim, material: PALETTE.trim },
    { part: win, material: PALETTE.window },
    { part: stone, material: finish('foundation-stone', 0xbdb5a8) },
  ]
}

if (import.meta.main) await writePair('wsnc-single-brothers-house', "Single Brothers' House", build, { bearing: -7.5, height: Z(20.85), replaces: ['way/168186726'] })
