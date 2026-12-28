/**
 * Coast Line Center, 501 Nutt Street, Wilmington, North Carolina: the Atlantic
 * Coast Line Railroad's freight office and the long brick freight warehouse
 * ("Warehouse A") behind it, now a conference centre: procedural, CC0-1.0.
 * Low and detail GLBs.
 * bun generators/ilm-coast-line-center.ts
 *
 * Identity: OSM way/319505862 "Coast Line Center"; p1 shows the name, the
 * number 501 and the painted "Freight Office" on the street front. Office and
 * warehouse are one joined building. The Aloft hotel (way/693049978, built
 * after the 2020 lidar) stands against the warehouse's south wall as its own
 * OSM building, with its own metal entrance canopy to the north: neither is
 * drawn. A small flat-roofed box near x = -28 on the south side stands about
 * 1 m clear of the wall in the lidar and is left out too.
 *
 * Map frame: x east, y north, z up, metres, turned to bearing -5.66. The
 * office faces east to Nutt Street; the west gable faces the river. Origin:
 * the OSM outline's centroid.
 *
 * MEASURED, lidar (USGS 3DEP NC_HurFlo_NOAA_14_2020, public domain), above
 * the lowest ground, 2.0 m: warehouse ridge 10.25 at y = 0.1 with one even
 * slope of 0.468, eaves 6.3; north porch roof 5.6 falling to 4.85 at y = 12.7;
 * a like lean-to at the south-west corner, x -66 to -50; office 18.5 m deep,
 * parapet 15.3 on three sides, its roof falling west from 14.5 to 12.65; two
 * fans on the south slope. The ground is 0.45 higher at the street.
 * PHOTO-SCALED on those: the whole east front (p1, rectified), and the porch
 * in p2, whose camera was solved against the lidar: piers 5.05 m apart, an
 * opening in every second bay, posts, deck, railing, steps near x = -20.
 * ESTIMATED: the opening's 3 m width and arched head (p3, p4), and that the
 * rhythm seen between x = -25 and 7 runs the whole wall; the office's side
 * windows (the south wall shows recessed bays and sills edge-on in p1, and
 * daylight from north windows shows through its top floors), drawn as three
 * bays like the front; the south-west lean-to's posts.
 * NO PHOTO: the river gable and the warehouse's south wall, left plain.
 *
 * Photos (evidence, Wikimedia Commons):
 *  p1 "Coast Line Center - panoramio.jpg", Idawriter, CC BY-SA 3.0, https://commons.wikimedia.org/wiki/File:Coast_Line_Center_-_panoramio.jpg (office, east)
 *  p2 "WRRM pic.jpg", Wilmington Railroad Museum, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:WRRM_pic.jpg (warehouse behind left, from above, north-east, 2019)
 *  p3 "Wilmington Conference Center - panoramio.jpg", Idawriter, CC BY-SA 3.0, https://commons.wikimedia.org/wiki/File:Wilmington_Conference_Center_-_panoramio.jpg (along the porch)
 *  p4 "Wilmington Railroad Museum - 13.jpg", APK, CC BY 4.0, https://commons.wikimedia.org/wiki/File:Wilmington_Railroad_Museum_-_13.jpg (porch behind left, 2025)
 * Aerial: USGS NAIP (public domain): dark grey roofs, the lean-to still there.
 *
 * Colours: red-brown brick pulled light, white windows, the worn slate-grey
 * painted signs as one pale finish. Left out: the ghost lettering on them,
 * star-shaped tie plates, porch lanterns and signs, downpipes. Night: windows
 * lit; no floodlight evidence.
 */
import { Part } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, type Face, extrudeShape, flatShape, lathe } from './sea-tacoma-union-station'
import { box, panel } from './nash-tennessee-state-capitol'
import { prismX, prismY, roofX } from './ral-holy-name-of-jesus-cathedral'
import { writeLod, slab } from './ilm-federal-courthouse'
import { ACL, porch, word } from './ilm-railroad-museum'

const YC = 0.1, HW = 8.15, RIDGE = 10.25, SLOPE = 0.468, S = YC - HW, N = YC + HW
const XW = -65.6, OX0 = 49.4, OX1 = 67.75, OS = -8.8, ON = 8.1, REC = 0.22
const TOP = 15.3, DECK = 1.3, BAY = 5.05

async function build(D: boolean) {
  const brick = new Part(), roof = new Part(), timber = new Part(), win = new Part(), trim = new Part(), sign = new Part()

  // ============================================================ warehouse
  const under = (y: number) => RIDGE - 0.12 - SLOPE * Math.abs(y - YC)
  prismX(brick, XW, OX0 + 0.05, [[S, 0], [N, 0], [N, under(N)], [YC, RIDGE - 0.12], [S, under(S)]])
  roofX(roof, XW - 0.4, OX0 + 0.05, YC, HW, RIDGE - SLOPE * HW, RIDGE, 0.45, 0.22)
  // pale bargeboards on the river gable
  roofX(trim, XW - 0.47, XW - 0.4, YC, HW, RIDGE - SLOPE * HW + 0.03, RIDGE + 0.03, 0.47, 0.34)
  // two white extract fans
  for (const x of [-43.2, -41.4]) lathe(trim, x, -2.4, [[0.45, 8.8], [0.45, 9.7], [0.85, 9.75], [0.85, 10.05], [0.55, 10.4], [0, 10.5]], D ? 14 : 8)

  // north porch: a pier and a post at every bay, an arched opening in every second bay
  const piers = Array.from({ length: 23 }, (_, i) => -64.25 + BAY * i)
  porch(roof, timber, { x0: -65.9, x1: 50.4, wall: N, posts: 11.35, eave: 12.7, zw: 5.62, ze: 4.88, deck: DECK, at: [-65.6, ...piers, 50.1], gaps: [[-23.5, -19.5]], detail: D })
  const F: Face = { o: [0, N, 0], n: [0, 1] } // s = -x
  if (D) for (const x of piers) slab(brick, F, -x - 0.4, -x + 0.4, DECK, 6.2, 0, 0.16)
  for (let x = piers[0] + BAY / 2; x < OX0 - 2; x += 2 * BAY) {
    const head = (a: number, z: number): XY[] => [[-x - a, DECK], [-x + a, DECK], [-x + a, 4.1], [-x + a * 0.6, z - 0.12], [-x, z], [-x - a * 0.6, z - 0.12], [-x - a, 4.1]]
    if (D) extrudeShape(brick, F, head(1.8, 4.95), 0, 0.07)
    flatShape(win, F, head(1.5, 4.65), 0.1)
    if (!D) continue
    slab(trim, F, -x - 1.5, -x + 1.5, 3.45, 3.56, 0.1, 0.15)
    for (const s of [-1.45, 0, 1.45]) slab(trim, F, -x + s - 0.05, -x + s + 0.05, DECK, s ? 4.1 : 4.6, 0.1, 0.15)
  }
  // steps up to the platform
  for (let i = 0; i < 3; i++) box(timber, -23.2, 11.4, -19.8, 11.5 + 0.36 * (3 - i), 0, 0.74 + 0.18 * i)
  // south-west lean-to
  porch(roof, timber, { x0: -65.9, x1: -49.7, wall: S, posts: -11.7, eave: -13.0, zw: 5.6, ze: 4.75, deck: 0.9, at: [-65.6, -60.4, -55.2, -50], detail: D })

  // ============================================================ freight office
  const r0 = 12.65, r1 = 14.5, w = 0.4
  // the body stands REC inside the pier faces
  prismY(brick, OS + REC, ON - REC, [[OX0, 0], [OX1 - REC, 0], [OX1 - REC, r1 - 0.05], [OX0, r0 - 0.05]])
  prismY(roof, OS + w, ON - w, [[OX0 - 0.1, r0 - 0.12], [OX1 - w, r1 - 0.12], [OX1 - w, r1], [OX0 - 0.1, r0]])
  // parapets on three sides over the roof
  box(brick, OX0, OS + REC, OX1 - REC, OS + w, r0 - 0.3, TOP)
  box(brick, OX0, ON - w, OX1 - REC, ON - REC, r0 - 0.3, TOP)
  box(brick, OX1 - w, OS + w, OX1 - REC, ON - w, r1 - 0.3, TOP)

  type Wall = { f: Face; half: number; front: boolean }
  const mx = (OX0 + OX1) / 2, my = (OS + ON) / 2
  const walls: Wall[] = [
    { f: { o: [OX1 - REC, my, 0], n: [1, 0] }, half: (ON - OS) / 2, front: true },
    { f: { o: [mx, OS + REC, 0], n: [0, -1] }, half: (OX1 - OX0) / 2, front: false },
    { f: { o: [mx, ON - REC, 0], n: [0, 1] }, half: (OX1 - OX0) / 2, front: false },
  ]
  const PANEL = 14.95
  for (const { f, half, front } of walls) {
    const pitch = (5.32 * half) / 8.45, bw = 3.98, cut = front ? 0 : REC
    // four piers and the band under the parapet, flush on the corners
    const edges = [-half, -pitch - bw / 2, -pitch + bw / 2, -bw / 2, bw / 2, pitch - bw / 2, pitch + bw / 2, half]
    for (let i = 0; i < 8; i += 2) slab(brick, f, edges[i] + (i === 0 ? cut * +(f.n[1] > 0) : 0), edges[i + 1] - (i === 6 ? cut * +(f.n[1] < 0) : 0), 0, PANEL, 0, REC)
    slab(brick, f, -half, half, PANEL, TOP, 0, REC)
    slab(brick, f, -half - (front ? 0.08 : 0), half + (front ? 0.08 : 0), TOP - 0.28, TOP + 0.02, REC, REC + 0.08)
    for (const [i, c] of [-pitch, 0, pitch].entries()) {
      if (D) for (let j = 0; j < 7; j++) { const s = c - bw / 2 + (bw * (j + 0.5)) / 7; slab(brick, f, s - 0.16, s + 0.16, 14.2, PANEL, 0, REC - 0.02) }
      // corbelled courses between the storeys
      for (const z of [4.33, 8.88]) slab(brick, f, c - bw / 2, c + bw / 2, z, z + (D ? 0.3 : 0.34), 0, REC - 0.03)
      // paired sashes in white frames
      for (const [k, [z0, z1]] of [[1.0, 3.35], [5.72, 8.02], [9.6, 11.78]].entries()) {
        if (front && i === 1 && k === 0) continue
        panel(trim, f, c, 2.16, z0, z1, 0.05)
        slab(trim, f, c - 1.22, c + 1.22, z0 - 0.17, z0, 0, 0.17)
        for (const g of [-1, 1]) {
          if (!D) { panel(win, f, c + g * 0.52, 0.84, z0 + 0.09, z1 - 0.09, 0.08); continue }
          const m = (z0 + z1) / 2
          panel(win, f, c + g * 0.52, 0.84, z0 + 0.09, m - 0.04, 0.08)
          panel(win, f, c + g * 0.52, 0.84, m + 0.04, z1 - 0.09, 0.08)
        }
        // splayed brick lintels
        if (D && k < 2) extrudeShape(brick, f, [[c - 1.08, z1], [c + 1.08, z1], [c + 1.25, z1 + 0.42], [c - 1.25, z1 + 0.42]], 0, 0.06)
      }
    }
  }

  // ------------------------------------------------------------ the street front's door and signs
  {
    const { f } = walls[0], P = 5.32
    const ground = 0.45
    panel(trim, f, 0.1, 2.55, ground, 3.15, 0.05)
    panel(win, f, 0.1, 2.35, 2.62, 3.05, 0.08)
    for (const [s, ww] of [[-0.92, 0.42], [0.1, 0.95], [1.12, 0.42]]) panel(win, f, s, ww, ground + (ww > 0.5 ? 0.5 : 0.75), 2.4, 0.08)
    // A: warehouse A; over it the railroad's monogram board
    slab(trim, f, -0.36, 1.0, 3.2, 4.3, 0, REC + 0.03)
    slab(sign, f, -0.28, 0.92, 3.28, 4.22, 0, REC + 0.05)
    word(trim, f, 'A', 0.06, 0.6, 3.4, 0.7, REC + 0.05, { width: 0.22 })
    slab(sign, f, -0.32, 0.72, 4.7, 5.5, 0, 0.05)
    if (D) { word(trim, f, 'A', -0.08, 0.48, 4.78, 0.64, 0.05, { width: 0.13 }); word(trim, f, 'C', -0.24, 0.5, 4.88, 0.42, 0.06, { width: 0.16 }) }
    // the painted railroad name across all three bays and the piers between, and FREIGHT / OFFICE
    for (const [a, b, d] of [[-P - 1.99, -P + 1.99, 0.05], [-P + 1.99, -1.99, REC + 0.03], [-1.99, 1.99, 0.05], [1.99, P - 1.99, REC + 0.03], [P - 1.99, P + 1.99, 0.05]]) slab(sign, f, a, b, 11.98, 13.12, 0, d)
    slab(sign, f, -7.1, -3.68, 4.72, 5.45, 0, 0.05)
    slab(sign, f, 4.25, 7.1, 4.72, 5.45, 0, 0.05)
    const o = { width: 0.14, segs: D ? 14 : 8, depth: 0.06, gap: 0.2, serif: D ? 0.08 : 0 }
    for (const [t, a, b] of [['COAST', -6.62, -3.68], ['LINE', -1.15, 0.92], ['CENTER', 3.55, 7.1]] as [string, number, number][]) word(trim, f, t, a, b, 13.38, 0.68, 0.0, o)
  }

  await writeLod('ilm-coast-line-center', 'Coast Line Center', [
    { part: brick, material: ACL.brick },
    { part: roof, material: ACL.roof },
    { part: timber, material: ACL.timber },
    { part: win, material: PALETTE.window },
    { part: trim, material: PALETTE.trim },
    { part: sign, material: finish('acl-painted-sign', 0xa7afb0) },
  ], { bearing: 354.34, height: TOP + 0.02, replaces: ['way/319505862'] }, D)
}

if (import.meta.main) { await build(false); await build(true) }
