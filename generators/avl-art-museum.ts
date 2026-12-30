/**
 * Asheville Art Museum, 2 South Pack Square, Asheville, North Carolina —
 * original procedural geometry, CC0-1.0. bun generators/avl-art-museum.ts
 * writes models/avl-art-museum.glb (low) and .detail.glb (detail).
 *
 * Map frame: x east, y north, z up, metres; bearing -13.86, origin at the
 * centroid of OSM way/379472904. The outline is one connected building:
 * - the white marble Pack Memorial Library of 1926 (north, on the square);
 * - the 2019 wing on Biltmore Avenue (north-west): a glass hall in front of a
 *   white perforated screen, wrapped by a zinc box that oversails the street;
 * - the red brick gallery block behind them (south-east).
 * The theatre (way/379472903), the car park (way/379472905) and the Legal
 * Building (way/377616194) next to it are other buildings, not replaced.
 *
 * Identity, in order: the tall glass hall with the white screen above it; the
 * zinc box and the framed bay window hung on the glass; the marble library
 * with its round-headed windows, keystones and palmette cornice; the zinc
 * entrance porch; the brick rear block with its stepped corner.
 *
 * Evidence
 * - OSM way/379472904: footprint and position.
 * - USGS 3DEP lidar NC_Phase5_Buncombe_2017 (2017 flight), 0.5 m; heights here
 *   are L = NAVD88 - 664.09, lowered at the end. MEASURED: library roof 24.0,
 *   rear block 23.6, its upper block 26.7, low strips 17.4 and 19.4, plant
 *   28.2, plaza 12.0. The flight caught the new wing under construction, so
 *   nothing of the wing is taken from it. Lidar sits about 1.7 m south of OSM;
 *   the model follows OSM.
 * - USGS NAIP orthophoto: the roof plan (glass strip, white roofs, terrace,
 *   skylight slot, rooftop cafe, steps of the brick block).
 * - Photos (Wikimedia Commons). A joint camera solve over three of them, on
 *   the OSM plan and the library's lidar height, gave the 2019 wing (PHOTO,
 *   about +-0.4 m): glass top 23.9, screen top 26.6, coping 27.4, box
 *   underside 17.7, glazing lines 20.8 / 18.1 / 15.5, stair block 24.9, cafe
 *   27.3; and the library's strings and windows:
 *   "Asheville Art Museum (March 2023).jpg", "(February 2023).jpg",
 *   "(February 2023) 2.jpg", "(March 2023) 8.jpg" (roof terrace), "Panorama at
 *   the Asheville Art Museum (March 2023).jpg" and "... 2.jpg" (the brick
 *   block's roofs) — DiscoA340, CC BY-SA 4.0;
 *   "Henry-Richardson-Asheville-Art-Museum-plaza-glass-sculpture.jpg" —
 *   Barriefern, CC BY-SA 4.0; "Asheville Art Museum.jpg" — Stilfehler, CC
 *   BY-SA 4.0; "Asheville Art Museum at Night.jpg" — Davidhuffcreative, CC
 *   BY-SA 4.0; "Square and Jackson Bldg, Asheville NC 2020.jpg" — Han Zheng,
 *   CC BY-SA 2.0; "Asheville North Carolina June 2023 - Pack Square towards
 *   Jackson Building.jpg" — Jeremy Thompson, CC BY 2.0.
 * - ESTIMATED: moulding depths, porch depth, cafe and terrace glazing.
 * - Left out: the glass sphere on the plaza (a separate artwork, Henry
 *   Richardson), banners, lettering.
 * - Doubts: the photos put the wing's street front up to 1.5 m west of OSM;
 *   OSM is kept. No photo shows the brick block's outer walls below its
 *   parapets, or the courtyard side, so they are plain.
 */
import { Part } from './mesh'
import { PALETTE, finish, windowVariant } from './palette'
import { cap, inset, rect, walls, type XY } from './chi-aon-center'
import { Face, save } from './avl-city-hall'
import { BEARING, archMould, box3, lower, segArc, under } from './avl-jackson-building'

/** Lowest map ground under the footprint, as a lidar height (tools/terrain.ts check). */
const BASE = 3.6
const PLAZA = 12.0
const LIB = { w: -23.9, e: 0.75, s: 13, n: 36.5 }
const GL = { w: -40.4, n: 24.6, top: 23.9 } // the glass hall
const BOX = { w: -41.4, e: -14, n: 21.6, s: 12, z0: 17.7, top: 27.4 } // the zinc box
const TERRACE = 23.6

function build(detail: boolean) {
  Face.lite = !detail
  const marble = new Part(), zinc = new Part(), win = new Part(), glass = new Part(), roof = new Part(), brick = new Part()
  const SEG = detail ? 12 : 8
  /** A block with a coping band and a roof sunk behind its parapet. */
  const parapet = (wall: Part, cope: Part, r: XY[], z0: number, top: number, sink: number, lip = 0.4, band = 0.45) => {
    const i = inset(r, lip)
    walls(wall, r, z0, top - band); walls(cope, r, top - band, top); walls(cope, r, top, top, i)
    walls(cope, [...i].reverse(), top - sink, top); cap(roof, i, top - sink)
  }

  // --- the library ---------------------------------------------------------
  const { w: LW, e: LE, s: LS, n: LN } = LIB
  walls(marble, rect(LW, LS, LE, LN), BASE, 24.0)
  const ring = (out: number): XY[] => rect(LW - out, LS, LE, LN + out)
  const course = (z0: number, z1: number, out: number) => {
    walls(marble, ring(out), z0, z1); cap(marble, ring(out), z1)
    if (detail || out > 0.3) cap(marble, ring(out), z0, false)
  }
  course(15.45, 15.75, 0.14)
  course(20.95, 21.25, 0.2)
  course(23.55, 24.0, 0.5)
  if (detail) { course(23.3, 23.55, 0.18); course(BASE, 12.6, 0.08) }
  parapet(marble, marble, rect(LW + 0.05, LS, LE, LN - 0.05), 24.0, 24.75, 0.65, 0.35)
  const N: [Face, number] = [new Face([0, LN], [0, 1]), -1], W: [Face, number] = [new Face([LW, 0], [-1, 0]), -1]
  // both faces run their t against the axis: t = -x on the north, -y on the west
  const sash = (f: Face, t: number, w: number, z0: number, z1: number, bars = true) => {
    f.panel(win, t - w / 2, t + w / 2, z0, z1)
    if (!detail) return
    f.box(marble, t - w / 2 - 0.12, t + w / 2 + 0.12, z0 - 0.15, z0, 0, 0.14)
    if (bars) f.box(marble, t - w / 2, t + w / 2, (z0 + z1) / 2 - 0.04, (z0 + z1) / 2 + 0.04, 0.05, 0.09)
  }
  const arched = (f: Face, t: number, w: number, z0: number, top: number) => {
    const arc = segArc(t, w / 2, top - w / 2, w / 2, SEG)
    f.poly(win, under(arc, z0))
    f.prism(marble, [[t - 0.16, top + 0.12], [t + 0.16, top + 0.12], [t + 0.26, top + 0.75], [t - 0.26, top + 0.75]], 0, detail ? 0.28 : 0.2)
    if (!detail) return
    archMould(marble, f, arc, 0.16, 0, 0.12)
    f.box(marble, t - w / 2 - 0.12, t + w / 2 + 0.12, z0 - 0.18, z0, 0, 0.16)
    f.box(marble, t - w / 2, t + w / 2, top - w / 2 - 0.05, top - w / 2 + 0.05, 0.05, 0.1)
    f.box(marble, t - 0.04, t + 0.04, z0, top - 0.02, 0.05, 0.1)
  }
  const north = Array.from({ length: 8 }, (_, i) => 12.35 + (i - 3.5) * 2.7)
  const west = [34.0, 31.05, 28.3, 25.55].map((y) => -y)
  for (const [i, t] of north.entries()) {
    sash(N[0], t, 1.02, 21.55, 23.05)
    if (i === 3 || i === 4) continue
    arched(N[0], t, 1.3, 17.0, 19.4)
    N[0].panel(win, t - 0.27, t + 0.27, 15.85, 16.65)
    sash(N[0], t, 0.95, 13.05, 14.4)
  }
  for (const [i, t] of west.entries()) {
    sash(W[0], t, 1.02, 21.55, 23.05)
    W[0].panel(win, t - 0.27, t + 0.27, 15.85, 16.65)
    if (i < 2) arched(W[0], t, 1.65, 17.0, 19.4)
    else { // a small window in the head of a blind arch
      const arc = segArc(t, 0.45, 18.95, 0.35, SEG)
      W[0].poly(win, under(arc, 18.1))
      W[0].box(marble, t - 0.6, t + 0.6, 17.93, 18.1, 0, 0.14)
      archMould(marble, W[0], segArc(t, 0.8, 18.6, 0.8, SEG), 0.14, 0, 0.1)
      W[0].prism(marble, [[t - 0.16, 19.52], [t + 0.16, 19.52], [t + 0.26, 20.1], [t - 0.26, 20.1]], 0, 0.2)
      if (detail) for (const q of [-0.87, 0.87]) W[0].box(marble, t + q - 0.07, t + q + 0.07, 15.75, 18.6, 0, 0.1)
    }
    if (i !== 2) sash(W[0], t, 1.07, 13.05, 14.35)
  }
  { // the west side door, pale in its stone frame
    const t = -28.0
    W[0].box(marble, t - 0.95, t + 0.95, PLAZA, 14.95, 0, 0.14)
    W[0].box(marble, t - 1.1, t + 1.1, 14.75, 14.98, 0, 0.32)
    W[0].panel(zinc, t - 0.52, t + 0.52, PLAZA, 14.4, 0.17)
  }
  { // the great arch on the square, with the old library door beneath it
    const f = N[0], t = 12.35, arc = segArc(t, 0.92, 18.75, 0.92, SEG)
    archMould(marble, f, segArc(t, 1.4, 18.75, 1.4, SEG), 0.3, 0, 0.24)
    for (const q of [-1.55, 1.55]) f.box(marble, t + q - 0.15, t + q + 0.15, PLAZA - 0.6, 18.75, 0, 0.24)
    f.poly(win, under(arc, 15.95), 0.06)
    f.prism(marble, [[t - 0.2, 20.0], [t + 0.2, 20.0], [t + 0.32, 20.95], [t - 0.32, 20.95]], 0, 0.42)
    f.box(marble, t - 1.3, t + 1.3, 15.3, 15.75, 0, 0.42)
    f.panel(win, t - 0.72, t + 0.72, 14.35, 15.1, 0.06)
    f.panel(zinc, t - 0.72, t + 0.72, 11.6, 14.25, 0.06)
    if (detail) {
      archMould(marble, f, arc, 0.14, 0, 0.14)
      for (const q of [-0.3, 0.3]) f.box(marble, t + q - 0.045, t + q + 0.045, 15.95, 19.45, 0.06, 0.12)
      f.box(marble, t - 0.92, t + 0.92, 18.7, 18.8, 0.06, 0.12)
      for (const q of [-0.82, 0.82]) f.box(marble, t + q - 0.1, t + q + 0.1, 11.6, 15.3, 0, 0.2)
      for (const q of [-2.0, 2.0]) f.box(zinc, t + q - 0.16, t + q + 0.16, 13.4, 15.0, 0.1, 0.42, true) // lanterns
    }
  }
  if (detail) { // sunk panels between the attic windows, and the palmette cresting
    for (const [f, ts, a, b] of [[N[0], north, 0.9, 23.7], [W[0], west, -36.4, -24.7]] as [Face, number[], number, number][]) {
      const e = [a - 0.4, ...[...ts].sort((p, q) => p - q), b + 0.4]
      for (let i = 0; i < e.length - 1; i++) {
        const l = e[i] + (i ? 0.85 : 0.6), r = e[i + 1] - (i < e.length - 2 ? 0.85 : 0.6)
        if (r - l > 0.5) f.box(marble, l, r, 21.7, 22.95, 0, 0.07)
      }
      for (let t = a; t < b; t += 0.62) f.prism(marble, [[t, 24.0], [t + 0.36, 24.0], [t + 0.44, 24.24], [t + 0.18, 24.42], [t - 0.08, 24.24]], 0.02, 0.24)
      for (let t = a; t < b; t += 0.42) f.box(marble, t, t + 0.2, 23.35, 23.55, 0.18, 0.34)
    }
  }

  // --- the glass hall ------------------------------------------------------
  walls(glass, rect(GL.w, BOX.n, LW, GL.n), PLAZA, GL.top)
  walls(marble, rect(GL.w - 0.06, BOX.n, LW, GL.n + 0.06), BASE, PLAZA + 0.08); cap(marble, rect(GL.w - 0.06, BOX.n, LW, GL.n + 0.06), PLAZA + 0.08)
  cap(glass, rect(GL.w, BOX.n, LW, GL.n), GL.top)
  const gn = new Face([0, GL.n], [0, 1]), gw = new Face([GL.w, 0], [-1, 0])
  const BAYS = 9, bay = (LW - GL.w) / BAYS, fin = detail ? 0.07 : 0.1
  for (let i = 0; i <= BAYS; i++) {
    const t = -LW + 0.08 + i * (bay - 0.018)
    gn.box(marble, t - fin, t + fin, PLAZA, GL.top, 0, detail ? 0.16 : 0.14)
    if (detail && i < BAYS) box3(marble, -t - 0.06, -t + 0.06, BOX.n, GL.n, GL.top, GL.top + 0.14)
  }
  for (const y of [BOX.n + 0.1, 23.1, GL.n - 0.08]) gw.box(marble, -y - fin, -y + fin, PLAZA, GL.top, 0, 0.14)
  const line = detail ? 0.06 : 0.09
  for (const z of [15.5, 18.1, 20.8]) {
    gn.box(zinc, -LW, -GL.w, z - line, z + line, 0, 0.12)
    gw.box(zinc, -GL.n, -BOX.n, z - line, z + line, 0, 0.12)
  }
  box3(zinc, GL.w - 0.18, LW, GL.n - 0.1, GL.n + 0.18, GL.top - 0.12, GL.top + 0.16, { bottom: true })
  box3(zinc, GL.w - 0.18, GL.w + 0.1, BOX.n, GL.n, GL.top - 0.12, GL.top + 0.16, { bottom: true })
  { // the framed bay window hung on the glass
    const x0 = -39.6, x1 = -36.45, z0 = 17.9, z1 = 23.5, y1 = GL.n + 1.1
    box3(zinc, x0, x1, GL.n - 0.2, y1, z0, z1, { bottom: true })
    new Face([0, y1], [0, 1]).panel(win, -x1 + 0.38, -x0 - 0.38, z0 + 0.42, z1 - 0.42, 0.04)
  }
  { // the entrance porch: a zinc wall and canopy, glass doors under it
    const x0 = -33.8, x1 = -25.7, y1 = 28.0, top = 15.35
    box3(zinc, x0 - 0.15, x1, GL.n, y1 + 0.25, top - 0.55, top, { bottom: true })
    box3(zinc, -28.4, x1, GL.n, y1, PLAZA - 0.6, top - 0.55, { top: false })
    walls(glass, rect(x0, GL.n, -28.4, y1), PLAZA, top - 0.55)
    walls(marble, rect(x0 - 0.05, GL.n, x1 + 0.05, y1 + 0.05), BASE, PLAZA + 0.04); cap(marble, rect(x0 - 0.05, GL.n, x1 + 0.05, y1 + 0.05), PLAZA + 0.04)
    const d = new Face([0, y1], [0, 1])
    for (const t of detail ? [28.5, 29.8, 31.1, 32.4, 33.72] : [31.1, 33.7]) d.box(marble, t - 0.07, t + 0.07, PLAZA, top - 0.55, 0, 0.1)
    if (detail) d.box(marble, 28.4, 33.8, 14.2, 14.32, 0, 0.1)
  }

  // --- the zinc box and the white screen -----------------------------------
  const SOUTH = 7.3
  walls(marble, rect(GL.w, SOUTH, -10, BOX.n), BASE, BOX.z0) // the storey below it
  gw.panel(glass, -BOX.n, -SOUTH - 0.4, PLAZA + 0.1, BOX.z0, 0.05)
  for (let i = 0; i <= 7; i++) { const t = -BOX.n + 0.1 + i * 1.94; gw.box(marble, t - fin, t + fin, PLAZA + 0.1, BOX.z0, 0.05, 0.18) }
  gw.box(zinc, -BOX.n, -SOUTH - 0.4, 15.5 - line, 15.5 + line, 0.05, 0.17)
  marble.quad([BOX.w, SOUTH, BOX.z0], [BOX.w, BOX.n, BOX.z0], [GL.w, BOX.n, BOX.z0], [GL.w, SOUTH, BOX.z0])
  parapet(zinc, zinc, rect(BOX.w, BOX.s, BOX.e, BOX.n), BOX.z0, BOX.top, 0.3, 0.3, 0.5)
  box3(zinc, BOX.w, BOX.w + 0.5, SOUTH, BOX.s, BOX.z0, BOX.top)
  const scr = new Face([0, BOX.n], [0, 1])
  scr.panel(marble, -BOX.e, -BOX.w - 0.25, BOX.z0, 26.6, 0.05)
  if (detail) {
    for (const z of [19.6, 21.5, 23.4, 25.3]) new Face([BOX.w, 0], [-1, 0]).box(zinc, -BOX.n, -SOUTH, z - 0.05, z + 0.05, 0, 0.04)
    scr.box(zinc, -BOX.e, -BOX.w, 26.6, 26.72, 0, 0.14)
  }

  // --- roof terrace, stair block, skylight, cafe ----------------------------
  walls(marble, rect(BOX.w + 0.5, SOUTH, -10, 14), BOX.z0, TERRACE); cap(roof, rect(BOX.w + 0.5, SOUTH, -10, 14), TERRACE)
  box3(marble, BOX.w + 0.5, -11.5, SOUTH, SOUTH + 0.35, TERRACE, 24.7)
  { // the glazed stair hall on the terrace, under a deep zinc fascia
    const f = new Face([0, BOX.s], [0, -1])
    f.panel(glass, -38.5, -17, TERRACE + 0.05, 26.2, 0.05)
    box3(zinc, -40.9, BOX.e, BOX.s - 0.7, BOX.s + 0.1, 26.2, BOX.top, { bottom: true })
    if (detail) for (let x = -38.5; x <= -16.9; x += 2.15) f.box(marble, x - 0.06, x + 0.06, TERRACE, 26.2, 0.05, 0.14)
  }
  parapet(marble, marble, rect(BOX.w, 0.4, -36.8, SOUTH), BASE, 24.9, 0.5, 0.3)
  {
    const f = new Face([BOX.w, 0], [-1, 0])
    f.panel(win, -2.6, -1.5, 19.0, 22.5); f.panel(win, -2.6, -1.5, 11.4, 14.9)
    if (detail) for (const z of [13.0, 15.4, 17.8, 20.2, 22.6]) for (const [a, b] of [[-SOUTH, -2.7], [-1.4, -0.4]]) f.box(marble, a, b, z - 0.03, z + 0.03, 0, 0.04)
  }
  box3(zinc, -13.9, -11.6, 14, 29, 23.9, 24.35); cap(glass, rect(-13.6, 14.2, -11.9, 28.7), 24.4)
  if (detail) for (let y = 15.8; y < 28; y += 1.8) box3(zinc, -13.6, -11.9, y - 0.06, y + 0.06, 24.35, 24.5)
  parapet(marble, marble, rect(-11.5, 8, LE, 24.6), TERRACE, 27.3, 0.3, 0.35)
  {
    const f = new Face([-11.5, 0], [-1, 0])
    f.panel(win, -13.6, -8.6, TERRACE + 0.25, 25.9)
    if (detail) for (const t of [-12.35, -11.1, -9.85]) f.box(marble, t - 0.05, t + 0.05, TERRACE + 0.25, 25.9, 0.05, 0.12)
  }

  // --- the brick gallery block ---------------------------------------------
  parapet(brick, marble, [[-10.05, 13.2], [-10.05, -4.2], [-8.5, -4.2], [-8.5, -9.2], [-1.2, -9.2], [-1.2, -31.5], [28.65, -31.5], [28.65, 13.2]], BASE, 24.25, 0.65, 0.45, 0.5)
  parapet(brick, marble, rect(17, -31.4, 28.6, -7.8), TERRACE, 27.2, 0.5, 0.4, 0.35)
  parapet(brick, marble, rect(-6.3, -33, -1.2, -9.2), BASE, 17.9, 0.5, 0.35, 0.35)
  parapet(brick, marble, rect(-4.2, -25, -1.2, -13.5), 17.4, 19.8, 0.4, 0.3, 0.3)
  parapet(brick, marble, rect(1.1, -37.45, 28.65, -31.5), BASE, 17.9, 0.5, 0.35, 0.35)
  box3(zinc, 22, 26, -1, 4.6, TERRACE, 28.2, { ch: 0.3 })
  box3(marble, 25.6, 28, 5.2, 9, TERRACE, 25.6)
  if (detail) {
    for (const x of [22.95, 25.05]) box3(zinc, x - 0.7, x + 0.7, 0.4, 3.2, 28.2, 28.6, { ch: 0.35 })
    for (const [x, y, z] of [[-2.5, 3.6, TERRACE], [3, -22.8, TERRACE], [7.6, -22.6, TERRACE], [19.7, -17.4, 26.7], [19.7, -24, 26.7], [9, -36, 17.4]]) {
      box3(marble, x - 0.55, x + 0.55, y - 0.55, y + 0.55, z, z + 0.6); box3(zinc, x - 0.45, x + 0.45, y - 0.45, y + 0.45, z + 0.6, z + 1.0, { ch: 0.2 })
    }
  }

  lower([marble, zinc, win, glass, roof, brick], BASE)
  return { marble, zinc, win, glass, roof, brick }
}

export const ANCHOR: [number, number] = [35.5945477, -82.5509859]

if (import.meta.main) {
  for (const detail of [false, true]) {
    const p = build(detail)
    await save('avl-art-museum', 'Asheville Art Museum', ANCHOR, BEARING, [
      { part: p.marble, material: PALETTE.stone },
      { part: p.zinc, material: finish('museum-zinc', 0x858b93) },
      { part: p.win, material: PALETTE.window },
      { part: p.glass, material: windowVariant(2, 0x9ab7bd) },
      { part: p.roof, material: PALETTE.roof },
      { part: p.brick, material: finish('museum-brick', 0xb98a78) },
    ], detail)
  }
}
