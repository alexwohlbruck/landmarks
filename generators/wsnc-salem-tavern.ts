/**
 * Salem Tavern, Old Salem, Winston-Salem (1784): procedural, CC0-1.0.
 * bun generators/wsnc-salem-tavern.ts  (writes the low and detail GLBs)
 *
 * Map frame: x east, y north, z up, metres, turned to bearing -7.5, the axis
 * of OSM way/427042109. Origin: that outline's centroid (-80.241934, 36.085474).
 * The outline takes in the porch. The clapboarded 1816 building to the north
 * (way/427042110, the "Tavern in Old Salem" restaurant) is separate, with open
 * ground between, and is not drawn. Elevation 0.
 *
 * Heights are measured: USGS_LPC_NC_Phase4_Forsyth_2017_LAS_2019 (flown 2017)
 * at 0.5 m. Z() takes lidar metres above 243.30 m and subtracts B = 2.6, the
 * lowest ground at the walls (the porch's south-east corner). Ridge 17.0, eaves
 * 11.4, porch roof 9.0 to 7.6, wing ridge 13.3, stacks 18.9 and 15.0. The lidar
 * roof sits 0.4 m east and 0.7 m south of OSM; the model keeps to OSM.
 *
 * Published: the HABS measured drawings (survey 12-C3, 1934, sheets 2-5) give
 * the main house as 55'0" by 36'3", the wing as 18'7" wide, and every window's
 * place and size. Their ridge, eaves and floors match the lidar within 0.3 m.
 *
 * Changed since the drawings, and drawn as it is today from the photos: the
 * porch is one storey (its two-storey predecessor is gone), the front's upper
 * door is a window, the ground floor behind the porch shows a door and no
 * windows, and a third window replaces the wing's north door.
 *
 * Photos (evidence, all https://commons.wikimedia.org/wiki/File:...):
 *  Salem_Tavern_Old_Salem_NC_Jan_2015.jpg, Pubdog, CC BY-SA 2.0 (north-east)
 *  Salem_Tavern,_Old_Salem,_NC.jpg, Warren LeMay, CC BY-SA 4.0 (east front)
 *  Salem_Tavern,_Old_Salem,_Winston-Salem,_NC_(49035842668).jpg, Warren LeMay, CC0
 *  Salem_Tavern_(7802226070).jpg, Teemu008, CC BY-SA 2.0 (east front)
 *  HABS NC,34-WINSA,4: REAR ELEVATION, Winslow, c. 1934, public domain
 * Roof plan: NC OneMap state orthophotos (terms: free and unrestricted use).
 * Look-only: none.
 *
 * Estimated: the south and west walls' openings follow HABS (1934), with no
 * later photo to confirm them; the lean-to at the wing's end and the porch in
 * the yard behind have their size and height from lidar, their looks are
 * guessed. Left out: iron stair rails, the board on the front wall, the sign
 * post on the corner (a separate object), barrels, gutters.
 */
import { Part } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, type Face, flatShape, extrudeShape, archShape } from './sea-tacoma-union-station'
import { box } from './nash-tennessee-state-capitol'
import { prismX, prismY } from './ral-holy-name-of-jesus-cathedral'
import { bar, sash, writePair } from './wsnc-home-moravian-church'
import { dormer, segArch } from './wsnc-single-sisters-house'

// ============================================================ dimensions
const B = 2.6 // lidar metres (above 243.30) of the model's y = 0
const Z = (l: number) => l - B
const X0 = -4.0, X1 = 7.05, XC = (X0 + X1) / 2 // the main house
const Y0 = -9.6, Y1 = 7.1
const RIDGE = 17.0, K = 0.965, EAVE = 5.85 // half-width to the eaves
const WX = -13.4, WY0 = 1.3, WC = (WY0 + Y1) / 2 // the rear wing, flush with the north gable
const PX = 10.3, DECK = 5.7 // the porch
const DOOR = -1.35

function build(detail: boolean) {
  const brick = new Part(), tile = new Part(), trim = new Part(), win = new Part(), dark = new Part(), plaster = new Part()
  const E: Face = { o: [X1, 0, 0], n: [1, 0] } // s = y
  const W: Face = { o: [X0, 0, 0], n: [-1, 0] } // s = -y
  const N: Face = { o: [0, Y1, 0], n: [0, 1] } // s = -x
  const S: Face = { o: [0, Y0, 0], n: [0, -1] } // s = x
  const WS: Face = { o: [0, WY0, 0], n: [0, -1] }, WW: Face = { o: [WX, 0, 0], n: [-1, 0] }
  const window = (f: Face, s: number, z0: number, z1: number, w = 0.86, arch = true) => {
    sash(trim, win, f, s, w, Z(z0), Z(z1), detail)
    if (detail && arch) segArch(tile, f, s, w + 0.45, Z(z1 + 0.18), 0.17, 0.24, 6)
  }

  // ============================================================ the main house
  const h = (X1 - X0) / 2, z = (d: number) => RIDGE - K * d
  prismY(brick, Y0, Y1, [[X0, 0], [X1, 0], [X1, Z(z(h) - 0.1)], [XC, Z(RIDGE - 0.1)], [X0, Z(z(h) - 0.1)]])
  prismY(tile, Y0 - 0.2, Y1 + 0.2, [[XC - EAVE, Z(z(EAVE))], [XC, Z(RIDGE)], [XC + EAVE, Z(z(EAVE))], [XC + EAVE, Z(z(EAVE) - 0.2)], [XC, Z(RIDGE - 0.2)], [XC - EAVE, Z(z(EAVE) - 0.2)]])
  for (const sg of [-1, 1]) {
    prismY(trim, Y0 - 0.12, Y1 + 0.12, [[XC + sg * h, Z(11.08)], [XC + sg * (h + 0.08), Z(11.08)], [XC + sg * (h + 0.26), Z(11.2)], [XC + sg * h, Z(11.55)]])
    for (const f of [N, S]) {
      // the white barge boards, and the short boards at their feet
      const c = f === N ? -XC : XC
      extrudeShape(trim, f, [[c, Z(RIDGE - 0.2)], [c + sg * 5.8, Z(z(5.8) - 0.2)], [c + sg * 5.8, Z(z(5.8) - 0.48)], [c, Z(RIDGE - 0.48)]], 0, 0.13)
      extrudeShape(trim, f, bar(Math.min(c + sg * 4.0, c + sg * h), Z(11.0), Math.max(c + sg * 4.0, c + sg * h), Z(11.35)), 0, 0.08)
    }
  }
  const stack = (x0: number, y0: number, x1: number, y1: number, zb: number, zt: number) => {
    box(brick, x0, y0, x1, y1, Z(zb), Z(zt))
    box(brick, x0 - 0.09, y0 - 0.09, x1 + 0.09, y1 + 0.09, Z(zt - 0.62), Z(zt - 0.2))
  }
  stack(0.2, Y1 - 1.27, 1.75, Y1 - 0.02, 15.2, 18.95); stack(0.2, Y0 + 0.02, 1.75, Y0 + 1.27, 15.2, 18.95)
  // the plastered cellar storey
  box(plaster, X0 - 0.06, Y0 - 0.06, X1 + 0.06, Y1 + 0.06, 0, Z(5.45))
  dormer({ wall: trim, roof: tile, win }, 1, DOOR, 6.35, XC + (RIDGE - 14.6) / K - 0.1, 1.45, Z(12.25), Z(14.6), detail)

  // ============================================================ the rear wing
  const wh = (Y1 - WY0) / 2, wr = 13.3, wk = 0.95, wz = (d: number) => wr - wk * d, we = wh + 0.3
  prismX(brick, WX, X0, [[WY0, 0], [Y1, 0], [Y1, Z(wz(wh) - 0.1)], [WC, Z(wr - 0.1)], [WY0, Z(wz(wh) - 0.1)]])
  const wingRoof = (x0: number, x1: number, e: number) => prismX(tile, x0, x1, [[WC - e, Z(wz(e))], [WC, Z(wr)], [WC + e, Z(wz(e))], [WC + e, Z(wz(e) - 0.18)], [WC, Z(wr - 0.18)], [WC - e, Z(wz(e) - 0.18)]])
  wingRoof(WX - 0.2, X0, we)
  wingRoof(X0, XC - (RIDGE - wr) / K + 0.3, wh - 0.03) // it dies into the main roof, inside the north gable
  for (const sg of [-1, 1]) {
    prismX(trim, WX - 0.12, X0, [[WC + sg * wh, Z(9.95)], [WC + sg * (wh + 0.08), Z(9.95)], [WC + sg * (wh + 0.26), Z(10.08)], [WC + sg * wh, Z(10.4)]])
    extrudeShape(trim, WW, [[-WC, Z(wr - 0.18)], [-WC + sg * 3.1, Z(wz(3.1) - 0.18)], [-WC + sg * 3.1, Z(wz(3.1) - 0.42)], [-WC, Z(wr - 0.42)]], 0, 0.13)
  }
  stack(WX + 0.02, 3.45, WX + 1.0, 4.8, 12.0, 15.0)
  box(plaster, WX - 0.05, WY0 - 0.05, X0, Y1 + 0.05, 0, Z(4.5))
  // the lean-to at its west end
  prismY(dark, WY0 + 0.1, Y1 - 0.1, [[-15.5, 0], [WX, 0], [WX, Z(7.35)], [-15.5, Z(6.45)]])
  prismY(dark, WY0 - 0.1, Y1 + 0.1, [[-15.8, Z(6.38)], [WX, Z(7.45)], [WX, Z(7.6)], [-15.8, Z(6.53)]])

  // ============================================================ the long porch
  box(plaster, X1, Y0, PX, Y1, 0, Z(5.4))
  box(trim, X1, Y0 - 0.05, PX + 0.06, Y1 + 0.05, Z(5.4), Z(DECK))
  prismY(dark, Y0 - 0.25, Y1 + 0.25, [[X1, Z(9.05)], [PX + 0.4, Z(7.65)], [PX + 0.4, Z(7.52)], [X1, Z(8.88)]])
  const beamZ = 7.38
  prismY(trim, Y0, Y1, [[X1, Z(beamZ)], [PX, Z(beamZ)], [PX, Z(7.62)], [X1, Z(8.92)]]) // the ceiling, beam and boarded ends in one
  const posts = [-9.5, -6.95, -4.45, -2.05, -0.5, 2.0, 4.55, 7.0]
  const pw = detail ? 0.11 : 0.14
  for (const y of posts) box(trim, PX - 0.24 - pw, y - pw, PX - 0.24 + pw, y + pw, Z(DECK), Z(beamZ))
  for (const y of [posts[0], posts[7]]) box(trim, X1, y - pw, X1 + 0.18, y + pw, Z(DECK), Z(beamZ))
  // railings: a rail on balusters, closed by a low band in the far model; open at the stair
  const rail = (a: [number, number], b: [number, number]) => {
    const ax = Math.abs(a[0] - b[0]) > 0.5, L = ax ? b[0] - a[0] : b[1] - a[1]
    const seg = (u0: number, u1: number, t: number, z0: number, z1: number) =>
      ax ? box(trim, a[0] + u0, a[1] - t, a[0] + u1, a[1] + t, Z(z0), Z(z1)) : box(trim, a[0] - t, a[1] + u0, a[0] + t, a[1] + u1, Z(z0), Z(z1))
    seg(0, L, 0.06, 6.52, 6.64)
    if (!detail) return
    seg(0, L, 0.04, 5.82, 5.9)
    const n = Math.round(L / 0.24)
    for (let i = 1; i < n; i++) seg((i * L) / n - 0.03, (i * L) / n + 0.03, 0.03, 5.9, 6.52)
  }
  const rx = PX - 0.24
  posts.slice(0, -1).forEach((y, i) => { if (i !== 3) rail([rx, y], [rx, posts[i + 1]]) })
  for (const y of [posts[0], posts[7]]) rail([X1 + 0.18, y], [rx, y])
  // the double stone stair, over an arched cellar door
  {
    const c = (posts[3] + posts[4]) / 2, a = PX, b = PX + 1.25, n = 7
    box(plaster, a, c - 0.85, b, c + 0.85, 0, Z(DECK - 0.08))
    for (let k = 0; k < n; k++) for (const sg of [-1, 1]) {
      const y0 = c + sg * (0.85 + 0.3 * k), y1 = y0 + sg * 0.3
      box(plaster, a, Math.min(y0, y1), b, Math.max(y0, y1), 0, Z(DECK - 0.08 - ((k + 1) * 2.35) / (n + 1)))
    }
    const F: Face = { o: [b, 0, 0], n: [1, 0] }
    flatShape(dark, F, archShape(c, 1.25, 0.1, Z(4.45), detail ? 12 : 8), 0.03)
  }

  // ============================================================ openings
  // the east front: five windows over the porch, and one door behind it
  for (const y of [-7.3, -5.1, DOOR, 2.6, 4.9]) window(E, y, 9.5, 10.7)
  extrudeShape(trim, E, bar(DOOR - 0.68, Z(DECK), DOOR + 0.68, Z(8.2)), 0, 0.04)
  extrudeShape(dark, E, bar(DOOR - 0.54, Z(DECK), DOOR + 0.54, Z(8.06)), 0.04, 0.06)
  // north: s = -x
  for (const x of [5.16, 3.43, -0.34, -2.13]) { window(N, -x, 6.65, 7.9); window(N, -x, 9.7, 10.95) }
  for (const x of [3.46, -0.34]) window(N, -x, 12.8, 13.95, 0.78)
  window(N, -1.96, 14.75, 15.35, 0.34, detail)
  for (const x of [-4.95, -7.8, -10.5]) { window(N, -x, 8.85, 9.85, 0.95); window(N, -x, 5.7, 6.7, 0.95) }
  // the blue cellar doors in the corner
  prismX(dark, -6.6, -4.6, [[Y1, Z(5.35)], [Y1, 0], [Y1 + 1.9, 0], [Y1 + 1.9, Z(4.15)]])
  if (detail) for (const x of [6.0, 3.9, 0.4, -2.6]) flatShape(dark, { o: [0, Y1 + 0.06, 0], n: [0, 1] }, bar(-x - 0.2, Z(4.6), -x + 0.2, Z(4.98)), 0.02)
  // south: s = x
  for (const x of [-1.9, 2.87, 4.88]) window(S, x, 6.65, 7.9)
  for (const x of [-1.5, 2.43]) window(S, x, 9.8, 11.05)
  for (const x of [-0.28, 2.77]) window(S, x, 12.8, 13.95, 0.78)
  window(S, 1.99, 14.75, 15.35, 0.34, detail)
  // west: s = -y
  for (const y of [0.28, -5.07, -7.15]) { window(W, -y, 6.65, 7.9); window(W, -y, 9.5, 10.7) }
  window(W, 2.6, 8.05, 9.2); window(W, 2.6, 10.1, 10.7)
  extrudeShape(dark, W, bar(1.3 - 0.5, Z(4.55), 1.3 + 0.5, Z(6.75)), 0, 0.07)
  // the wing's end and yard side
  for (const y of [5.15, 3.13]) window(WW, -y, 10.45, 10.85, 0.6)
  for (const x of [-10.3, -7.7]) window(WS, x, 8.85, 9.85, 0.95)
  window(WS, -10.3, 5.7, 6.7, 0.95)
  extrudeShape(trim, WS, bar(-8.2, Z(4.25), -7.2, Z(6.45)), 0, 0.07)
  extrudeShape(dark, WS, bar(-8.06, Z(4.25), -7.34, Z(6.32)), 0.07, 0.09)
  // the small porch in the yard behind
  {
    const roof: XY[] = [[-8.5, Z(7.05)], [X0, Z(7.5)], [X0, Z(7.35)], [-8.5, Z(6.9)]]
    prismY(plaster, -3.15, -0.3, roof)
    for (const x of [-8.3, -6.1]) for (const y of [-3.0, -0.45]) box(trim, x - 0.09, y - 0.09, x + 0.09, y + 0.09, 0, Z(6.95))
  }

  return [
    { part: brick, material: finish('salem-brick', 0xbb866b) },
    { part: tile, material: finish('salem-tile', 0xa9644f) },
    { part: trim, material: PALETTE.trim },
    { part: win, material: PALETTE.window },
    { part: dark, material: finish('oak-shingle', 0x645950) },
    { part: plaster, material: finish('tavern-plaster', 0xdcc4a2) },
  ]
}

if (import.meta.main) await writePair('wsnc-salem-tavern', 'Salem Tavern', build, { bearing: -7.5, height: Z(18.95), replaces: ['way/427042109'] })
