/**
 * Rantzaubau of Kiel Castle, Daenische Strasse 44 (1695-97, Domenico Pelli): the only
 * wing of the old castle left after the Second World War. Low and detail GLB.
 *
 *   bun generators/kiel-schloss.ts
 *
 * Sources: LoD2, DGM1 and DOP20 (GeoBasis-DE/LVermGeo SH, CC BY 4.0); OSM
 * way/28081257 (ODbL); Wikimedia Commons:
 *   "Kiel schloss IMG 3746.JPG", Bjoertvedt, CC BY-SA 3.0 (court front square on, main measure)
 *   "Castillo de Kiel, Alemania, 2019-09-10, DD 28.jpg" and "... DD 23-27 PAN.jpg", Diego Delso, CC BY-SA 4.0
 *   "Rantzaubau-msu-2023-0I9A--5785.jpg" (south end), "Rantzaubau (Kiel)-msu-2020-9-9053.jpg"
 *   (court front), Matthias Suessen, CC BY-SA 4.0
 *   Ruediger Stehn, CC BY-SA 2.0: "Kieler Schloss - Rantzaubau Freitreppe (29918695091).jpg" (stair),
 *   "... Rantzaubau (06) (29888176572).jpg" (portal), "... Rantzaubau 1 (16711346372).jpg" (west side),
 *   "... Rantzaubau (09) (29913655842).jpg" (north end), "Rantzaubau (38415636985).jpg" (dusk)
 *   "Burgstrasse 3-5 Kiel Schlosshof.jpg", Siegbert Brey, CC BY-SA 4.0
 *
 * Measured from LoD2: plan 9.6 x 48.1 m, eaves, ridge and hips. Measured on the solved photos
 * (about +-0.2 m): every window, door, string and dormer of the court front and the south end,
 * portal, the stair's plan (with DOP20) and levels.
 * Estimated: depths of reveals, the stair's rise and going, plinth heights.
 * Inferred: west side windows lie on the court front's axes (five axes are seen through the
 * trees and fit); its ground floor by axes hidden behind bushes; right half of the north end.
 *
 * The castle of 1961-65 beside it is another building: raised on columns about 5 m away, with
 * open ground between (photos of 2010, 2017 and 2019, DOP20, separate LoD2 solids). Left out.
 *
 * Features: steep hipped tile roof with kicked eaves, seven gabled dormers, two rows of tall
 * white windows on nine axes, sandstone quoins and strings, portal with frieze and dark
 * cornice, two-flight sandstone stair with pierced balustrades, doors under its landing.
 * Left out: the frieze's cut inscription (only half legible, and changed between photos), grilles, shrubs, notice boards.
 * Night: lit windows and lanterns, as in the dusk photo; no floodlight.
 *
 * Frame: y along the building, bearing 32.6, anchor 10.14266 E 54.32468 N.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type Face, type Hole, type P2, box, finishModel, ngon, plate, profile, pt, rect, solid, wall } from './kiel-nikolaikirche'

const B = 5.3 // the model's y = 0 in LoD2 heights: the lowest ground beside it
const FOOT = B
const XW = -5, XE = 4.57, YS = -24.97, YN = 23.15, L = YN - YS, W = XE - XW

/** The face of a wall from a to b (counter-clockwise plan) with s = 0 at a. */
export const from = (a: P2, b: P2): Face => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), u: P2 = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; return { o: [a[0], a[1], 0], u: [u[0], u[1], 0], n: [u[1], -u[0], 0] } }

type Paint = { frame: Part; glass: Part; detail: boolean; side?: Part; sill?: Part }
/**
 * A pair of casements under a pair of upper lights in a white frame, `rows` panes each. Returns the
 * opening to cut and draws its glazing bars and sill.
 */
export function sash(c: Paint, f: Face, s: number, w: number, z0: number, z1: number, rows = 3, depth = 0.09, split = 0.5): Hole {
  const h = w / 2, e = w > 1.1 ? 0.1 : 0.08, m = e * 0.55, zt = z0 + (z1 - z0) * split, holes: Hole[] = [], g = c.detail ? 0.07 : 0
  for (const [a, b] of [[z0 + e, zt - m], [zt + m, z1 - e]]) for (const [p, q] of [[-h + e, -m], [m, h - e]]) {
    holes.push({ ring: rect(s + p, s + q, a, b), depth: g, side: c.frame, back: c.glass })
    if (c.detail) for (let i = 1; i < rows; i++) { const z = a + ((b - a) * i) / rows; rail(c.frame, f, s + p, s + q, z, 0.036, -depth - 0.01, -depth - g) }
  }
  if (c.detail && c.sill) box(c.sill, f, s - h - 0.08, s + h + 0.08, z0 - 0.17, z0, 0.1, 0)
  const sill = c.sill, side = c.side
  return { ring: rect(s - h, s + h, z0, z1), depth, side: sill && side && c.detail ? (i) => (i === 0 ? sill : side) : side, back: c.frame, holes }
}
/** A level glazing bar: front, top and bottom; its ends lie in the frame. */
function rail(p: Part, f: Face, a: number, b: number, z: number, w: number, d1: number, d0: number) {
  const q = (z0: number, e0: number, z1: number, e1: number) => p.quad(pt(f, a, z0, e0), pt(f, b, z0, e0), pt(f, b, z1, e1), pt(f, a, z1, e1))
  q(z - w / 2, d1, z + w / 2, d1); q(z + w / 2, d1, z + w / 2, d0); q(z - w / 2, d0, z - w / 2, d1)
}
/** A thin round bar between two points, triangular in section. */
export function rod(p: Part, a: V3, b: V3, r: number) {
  const d = [0, 1, 2].map((k) => b[k] - a[k]), l = Math.hypot(...d), u = d.map((x) => x / l)
  const h = Math.abs(u[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1], x = [u[1] * h[2] - u[2] * h[1], u[2] * h[0] - u[0] * h[2], u[0] * h[1] - u[1] * h[0]], n = Math.hypot(...x)
  const X = x.map((v) => v / n), Y = [u[1] * X[2] - u[2] * X[1], u[2] * X[0] - u[0] * X[2], u[0] * X[1] - u[1] * X[0]]
  const at = (o: V3, i: number): V3 => [0, 1, 2].map((k) => o[k] + r * (X[k] * Math.cos((i * 2 * Math.PI) / 3 - 0.5) + Y[k] * Math.sin((i * 2 * Math.PI) / 3 - 0.5))) as V3
  for (let i = 0; i < 3; i++) p.quad(at(a, i), at(a, i + 1), at(b, i + 1), at(b, i))
  p.tri(at(b, 0), at(b, 1), at(b, 2)); p.tri(at(a, 0), at(a, 2), at(a, 1))
}
/** A six-sided street lantern standing on (x, y, z), 0.95 m high. */
export function lantern(frame: Part, glass: Part, x: number, y: number, z: number, k = 1) {
  glass.loft([ngon(x, y, z + 0.06 * k, 0.13 * k, 6), ngon(x, y, z + 0.52 * k, 0.24 * k, 6)])
  solid(frame, [ngon(x, y, z, 0.1 * k, 6), ngon(x, y, z + 0.07 * k, 0.15 * k, 6)])
  solid(frame, [ngon(x, y, z + 0.5 * k, 0.27 * k, 6), ngon(x, y, z + 0.56 * k, 0.28 * k, 6), ngon(x, y, z + 0.72 * k, 0.11 * k, 6), ngon(x, y, z + 0.92 * k, 0.03 * k, 6)])
}

function build(detail: boolean) {
  const brick = new Part(), tile = new Part(), sand = new Part(), white = new Part(), grey = new Part(), glass = new Part()
  const E = from([XE, YS], [XE, YN]), N = from([XE, YN], [XW, YN]), S = from([XW, YS], [XE, YS]), WE = from([XW, YN], [XW, YS])
  const up: Paint = { frame: white, glass, detail, side: brick, sill: grey }
  const ring = (d: number, z: number): V3[] => [[XW - d, YS - d, z], [XE + d, YS - d, z], [XE + d, YN + d, z], [XW - d, YN + d, z]]

  // ---- walls
  const AX = [3.75, 8.9, 13.85, 18.9, 23.65, 28.45, 33.35, 38.4, 43.5]
  const PL = 6.6, TOP = 19.05
  { const h: Hole[] = AX.map((s) => sash(up, E, s, s > 26 ? 1.66 : 1.52, 15.1, 17.85))
    for (const s of AX) if (s !== 28.45) h.push(sash(up, E, s, s > 26 ? 1.68 : 1.52, 10.75, 13.4))
    for (const [s, z] of [[3.2, 7.7], [5, 7.7], [8.4, 7.1]]) h.push(sash(up, E, s, 0.92, z, 9.25, 2, 0.28))
    for (const [s, z0, z1] of [[13.45, 6.8, 8.9], [18.4, 6.8, 8.9], [33.35, 7, 9.05], [38.4, 7, 9.05], [43.5, 7, 9.05]]) h.push(sash(up, E, s, 1.56, z0, z1, 3, 0.26))
    // the low light over the stair's first landing
    h.push({ ring: rect(22.85, 24.45, 8.35, 8.95), depth: 0.12, side: brick, back: white, holes: [[22.95, 23.6], [23.7, 24.35]].map(([a, b]) => ({ ring: rect(a, b, 8.45, 8.85), depth: detail ? 0.07 : 0, side: white, back: glass })) })
    h.push(door(E, 6.75, 0.95, 6.22, 9.25, 0.3, brick)) // the south door
    h.push(door(E, 28.27, 1.62, FLOOR, 12.72, 0.5, sand, 2.55)) // the portal
    wall(brick, E, [[0, FOOT], [6.275, FOOT], [6.275, FOOT + 0.01], [7.225, FOOT + 0.01], [7.225, FOOT], [L, FOOT], [L, TOP], [0, TOP]], h) }
  const west: Hole[] = AX.map((c) => L - c).flatMap((s) => [sash(up, WE, s, 1.6, 15.1, 17.8), sash(up, WE, s, 1.6, 10.6, 13.2), sash(up, WE, s, 1.55, 6.8, 8.9, 3, 0.26)])
  wall(brick, WE, rect(0, L, FOOT, TOP), west)
  for (const f of [S, N]) wall(brick, f, rect(0, W, FOOT, TOP), [3.05, 6.45].flatMap((s) => [sash(up, f, s, 1.69, 15, 17.75), sash(up, f, s, 1.69, 10.5, 13.1), sash(up, f, s, 1.66, 6.8, 8.9, 3, 0.26)]))

  /** A white door of one or two leaves with sunk panels under an upper panel from `zt`; its sill stands on the ground. */
  function door(f: Face, s: number, w: number, z0: number, z1: number, depth: number, side: Part, lift = 0): Hole {
    const n = w > 1.2 ? 2 : 1, a = s - w / 2, l = (w - 0.16) / n, holes: Hole[] = [], H = z1 - z0
    const zt = lift ? z0 + lift : z0 + H * 0.78
    for (let i = 0; i < n; i++) for (const [p, q] of [[z0 + 0.22, z0 + 0.62], [z0 + 0.78, zt - 0.1], [zt + 0.08, z1 - 0.16]]) {
      const b = a + 0.08 + i * l
      holes.push({ ring: rect(b + 0.13, b + l - 0.13, p, q), to: rect(b + 0.17, b + l - 0.17, p + 0.04, q - 0.04), depth: 0.035, side: white, back: white })
    }
    if (detail) {
      if (n === 2) box(white, f, s - 0.03, s + 0.03, z0, z1, -depth + 0.025, -depth - 0.02)
      box(white, f, a, a + w, zt - 0.03, zt + 0.03, -depth + 0.03, -depth - 0.02)
      box(grey, f, s + (n === 2 ? 0.07 : w * 0.3), s + (n === 2 ? 0.12 : w * 0.3 + 0.05), z0 + 0.98, z0 + 1.2, -depth + 0.05, -depth - 0.02)
    }
    return { ring: rect(a, a + w, z0, z1), depth, side, back: white, holes: detail ? holes : undefined }
  }

  // iron ties over the tall windows
  if (detail) for (const [f, a, z] of [[E, AX, 17.85], [E, AX.filter((s) => s !== 28.45), 13.4], [S, [3.05, 6.45], 17.75], [S, [3.05, 6.45], 13.1]] as [Face, number[], number][])
    for (const s of a) box(grey, f, s - 0.035, s + 0.035, z + 0.14, z + 0.38, 0.07)

  // ---- plinth, strings, quoins
  const D = 0.08
  for (const [a, b] of [[-D, 6.275], [7.225, 22.3], [29.9, L + D]]) box(grey, E, a, b, FOOT, PL, D, 0)
  box(grey, E, 6.275, 7.225, FOOT, 6.2, D, 0)
  box(grey, WE, -D, L + D, FOOT, PL, D, 0); box(grey, S, 0, W, FOOT, PL, D, 0); box(grey, N, 0, W, FOOT, PL, D, 0)
  const band = detail ? sand : brick, Q = 0.4
  for (const [f, zs, l] of [[E, [14.2, 18.4], L], [WE, [9.7, 14.2, 18.4], L], [S, [9.7, 14.2, 18.4], W], [N, [9.7, 18.4], W]] as [Face, number[], number][])
    for (const z of zs) {
      profile(band, f, Q, l - Q, detail ? [[-0.05, z - 0.09], [0.05, z - 0.09], [0.1, z - 0.02], [0.1, z + 0.05], [-0.05, z + 0.12]] : [[-0.05, z - 0.09], [0.1, z - 0.09], [0.1, z + 0.05], [-0.05, z + 0.12]])
    }
  for (const [x, y, i, j] of [[XE, YS, 1, -1], [XE, YN, 1, 1], [XW, YN, -1, 1], [XW, YS, -1, -1]]) {
    const o = 0.06
    const block = (a: number, b: number, z0: number, z1: number, caps: boolean) => {
      const r = (z: number): V3[] => { const q: V3[] = [[x - i * a, y + j * o, z], [x + i * o, y + j * o, z], [x + i * o, y - j * b, z], [x - i * a, y - j * b, z]]; return i * j > 0 ? q.reverse() : q }
      solid(sand, [r(z0), r(z1)], caps, caps)
    }
    if (detail) { const n = 32, h = (18.6 - PL) / n; for (let k = 0; k < n; k++) block(k % 2 ? 0.52 : 0.38, k % 2 ? 0.38 : 0.52, PL + k * h, PL + (k + 1) * h, true) }
    else block(0.45, 0.45, PL, 18.6, false)
  }

  // ---- cornice, gutter, roof
  brick.loft((detail ? [[0, 18.6], [0.12, 18.6], [0.12, 18.76], [0.22, 18.82], [0.22, 18.94], [0.34, 19.0], [0.34, 19.1]] : [[0, 18.6], [0.14, 18.65], [0.34, 19.0], [0.34, 19.1]]).map(([d, z]) => ring(d, z)))
  grey.loft([[0.3, 19.08], [0.5, 19.08], [0.5, 19.24], [0.42, 19.24], [0.42, 19.1]].map(([d, z]) => ring(d, z)))
  const KX = 0.55, KZ = 20, RX = -0.215, RZ = 26.4, y0 = YS + 4.785, y1 = YN - 4.785
  { const a = ring(0.44, 19.17), b = ring(-KX, KZ), s: V3 = [RX, y0, RZ], n: V3 = [RX, y1, RZ]
    tile.loft([a, b])
    tile.tri(b[0], b[1], s); tile.quad(b[1], b[2], n, s); tile.tri(b[2], b[3], n); tile.quad(b[3], b[0], s, n)
    if (detail) for (const [p, q] of [[s, n], [b[0], s], [b[1], s], [b[2], n], [b[3], n], [a[0], b[0]], [a[1], b[1]], [a[2], b[2]], [a[3], b[3]]]) rod(tile, p, q, 0.11) // ridge tiles
  }
  const K = (4.785 - KX) / (RZ - KZ), sky = (f: Face): Face => ({ ...f, k: K }), SK = -KX + KZ * K
  if (detail) for (const [f, s, z] of [[E, 9.4, 21.4], [E, 11.6, 24.6], [E, 41, 24.7], [S, 4.8, 21.9]] as [Face, number, number][]) {
    box(grey, sky(f), s - 0.3, s + 0.3, z - 0.3, z + 0.3, SK + 0.14, SK - 0.1)
  }
  /** A gabled dormer on the eaves of `f`. */
  const dormer = (f: Face, s: number) => {
    const w = 0.92, e = 21.08, t = 21.72, d = 0
    wall(sand, f, [[s - w, 19.3], [s + w, 19.3], [s + w, e], [s, t], [s - w, e]], [sash({ frame: white, glass, detail, side: sand }, f, s, 1.28, 19.62, 20.95, 2, 0.1)], d)
    for (const i of [-1, 1]) { // cheeks to the roof
      const a = pt(f, s + i * w, 19.3, d), b = pt(f, s + i * w, e, d), c = pt(f, s + i * w, e, -1.5), g = pt(f, s + i * w, 19.3, -1.5)
      if (i > 0) sand.quad(a, g, c, b); else sand.quad(a, b, c, g)
    }
    // the roof: two slabs with a moulded front edge
    const T = 0.12, o = 0.14, m = (t - e) / w, E0 = e - m * o
    for (const i of [-1, 1]) {
      const r: V3[] = [pt(f, s + i * (w + o), E0 + T, d + 0.16), pt(f, s, t + T, d + 0.16), pt(f, s, t + T, -2.1), pt(f, s + i * (w + o), E0 + T, -2.1)]
      const q = i > 0 ? r : [...r].reverse(), low = q.map(([x, y, z]) => [x, y, z - T] as V3)
      sand.cap(q, true); sand.cap(low, false)
      for (let k = 0; k < 4; k++) { const n = (k + 1) % 4; if (k === 1) continue; sand.quad(low[k], low[n], q[n], q[k]) }
    }
    if (detail) profile(sand, f, s - w - o, s + w + o, [[-0.05, e - 0.1], [0.05, e - 0.1], [0.14, e - 0.02], [0.14, e + 0.05], [-0.05, e + 0.09]]) // the pediment's foot
  }
  for (const s of [14.75, 19.7, 24.25, 28.95, 33.7, 38.6]) dormer(E, s)
  dormer(N, W / 2)

  // ---- portal
  { const c = 28.27, z0 = FLOOR, z1 = 12.72
    for (const i of [-1, 1]) {
      const n = 10, h = (z1 - z0) / n
      const jamb = (a: number, b: number, p: number, q: number, d: number) => box(sand, E, i > 0 ? c + a : c - b, i > 0 ? c + b : c - a, p, q, d)
      if (detail) { for (let k = 0; k < n; k++) jamb(0.81, k % 2 ? 1.18 : 1.32, z0 + k * h + 0.012, z0 + (k + 1) * h - 0.012, 0.12); jamb(0.81, 1.16, z0, z1, 0.07) }
      else jamb(0.81, 1.25, z0, z1, 0.12)
    }
    plate(sand, E, rect(c - 1.36, c + 1.36, 12.72, 13.5), 0.16)
    if (detail) box(sand, E, c - 1.42, c + 1.42, 12.84, 12.93, 0.22)
    profile(grey, E, c - 1.85, c + 1.85, detail ? [[-0.05, 13.45], [0.2, 13.45], [0.3, 13.55], [0.52, 13.66], [0.56, 13.86], [-0.05, 14.02]] : [[-0.05, 13.45], [0.2, 13.45], [0.56, 13.68], [0.56, 13.86], [-0.05, 14.02]])
    if (detail) {
      for (const [s, z] of [[c - 1.62, 11.55], [c + 1.62, 11.55], [21.75, 11.2]]) { // lanterns on scrolled arms
        box(grey, E, s - 0.07, s + 0.07, z - 0.3, z + 0.3, 0.05)
        rod(grey, pt(E, s, z + 0.12, 0), pt(E, s, z + 0.1, 0.66), 0.045); rod(grey, pt(E, s, z - 0.25, 0.02), pt(E, s, z + 0.05, 0.42), 0.035)
        const p = pt(E, s, 0, 0.68); rod(grey, [p[0], p[1], z - 0.02], [p[0], p[1], z + 0.36], 0.05)
        lantern(grey, glass, p[0], p[1], z + 0.32)
      }
      const q = pt(E, 6.05, 0, 0.16); box(grey, E, 6, 6.1, 8.75, 8.85, 0.16); lantern(grey, glass, q[0], q[1], 8.32, 0.5)
    } }

  // ---- the stair in the court: a flight up to a landing at the wall, a second along the wall to the portal
  stair()
  function stair() {
    const LAND = 8.2, OUT = 2.9, T = 0.35, s0 = 22.3, s1 = 25.2, s2 = 27.2, s3 = 29.9, END = 6.5, G = 6.1 // d of the walls' outer face, thickness, ends
    const fr = (d: number): Face => ({ ...E, o: pt(E, 0, 0, d) })
    const F = fr(OUT) // the court face of the landing
    const NS = from([XE + OUT, YS + s3], [XE, YS + s3]) // its north side, s from the court
    const at = (s: number, d: number, z: number): V3 => pt(E, s, z, d)
    /** A block between two points of the plan. */
    const block = (p: Part, a: number, b: number, c: number, d: number, z0: number, z1: number, top = true, bottom = false) =>
      solid(p, [z0, z1].map((z) => [at(a, d, z), at(b, d, z), at(b, c, z), at(a, c, z)]), top, bottom)
    // steps
    const n1 = 13, r1 = (LAND - G) / n1, t1 = (END - OUT) / (n1 - 1)
    const step = (a: V3, b: V3, c: V3, d: V3) => sand.quad(a, b, c, d)
    for (let i = 0; i < n1; i++) {
      const d = END - i * t1, z = G + i * r1, e = i === n1 - 1 ? 0 : d - t1, zz = i === 0 ? FOOT : z
      step(at(s0 + T, d, zz), at(s1 - T, d, zz), at(s1 - T, d, z + r1), at(s0 + T, d, z + r1))
      step(at(s0 + T, d, z + r1), at(s1 - T, d, z + r1), at(s1 - T, e, z + r1), at(s0 + T, e, z + r1))
    }
    step(at(s1 - T, OUT - T, LAND), at(s1, OUT - T, LAND), at(s1, 0, LAND), at(s1 - T, 0, LAND))
    const n2 = 8, r2 = (FLOOR - LAND) / n2, t2 = (s2 - s1) / (n2 - 1)
    for (let i = 0; i < n2; i++) {
      const s = s1 + i * t2, z = LAND + i * r2, e = i === n2 - 1 ? s3 - T : s + t2
      step(at(s, 0, z), at(s, OUT - T, z), at(s, OUT - T, z + r2), at(s, 0, z + r2))
      step(at(s, OUT - T, z + r2), at(e, OUT - T, z + r2), at(e, 0, z + r2), at(s, 0, z + r2))
    }
    // the wall under the upper landing, with two doors, and its north side with a window
    const MZ = FLOOR - 0.22, sl = (FLOOR - LAND) / (s2 - s1)
    wall(brick, F, [[s1, FOOT], [s3, FOOT], [s3, MZ], [s2, MZ], [s1, MZ - sl * (s2 - s1)]], [door(F, 26.05, 0.86, 6.22, 8.02, 0.18, brick), door(F, 28.38, 1.46, 6.22, 8.5, 0.18, brick)])
    wall(brick, NS, rect(0, OUT, FOOT, MZ), [sash(up, NS, 1.45, 0.95, 6.95, 8.2, 2, 0.14)])
    for (const [a, b] of [[s1 + 0.16, 25.62], [26.48, 27.65], [29.11, s3 + 0.06]]) box(grey, F, a, b, FOOT, PL, 0.06, 0)
    for (const [a, b] of [[25.62, 26.48], [27.65, 29.11]]) box(grey, F, a, b, FOOT, 6.2, 0.06, 0) // thresholds
    box(grey, NS, 0, OUT + 0.1, FOOT, PL, 0.06, 0)
    box(sand, F, s2, s3 + 0.08, MZ, FLOOR, 0.08); box(sand, NS, 0, OUT + 0.1, MZ, FLOOR, 0.08)
    /** A balustrade from a to b (outer face on the right), its foot rising from za to zb, `h` high, pierced by long round openings. */
    const rampart = (a: P2, b: P2, za: number, zb: number, h: number, base: [number, number] | null, open: number) => {
      const f = from(a, b), l = Math.hypot(b[0] - a[0], b[1] - a[1]), k = (zb - za) / l, z = (s: number, v: number) => za + k * s + v
      const back = from([b[0] - f.n[0] * T, b[1] - f.n[1] * T], [a[0] - f.n[0] * T, a[1] - f.n[1] * T])
      const rings: P2[][] = []
      if (detail) for (let i = 0; i < open; i++) {
        const c = (l * (i + 0.5)) / open, w = 0.105, lo = 0.2 + w, hi = h - 0.12 - w, r: P2[] = []
        for (let j = 0; j <= 4; j++) r.push([c - w * Math.cos((j * Math.PI) / 4), lo - w * Math.sin((j * Math.PI) / 4)])
        for (let j = 0; j <= 4; j++) r.push([c + w * Math.cos((j * Math.PI) / 4), hi + w * Math.sin((j * Math.PI) / 4)])
        rings.push(r)
      }
      const b0 = base ? base[0] - za : 0, b1 = base ? base[1] - zb : 0
      wall(sand, f, [[0, z(0, b0)], [l, z(l, b1)], [l, z(l, h)], [0, z(0, h)]], rings.map((r) => ({ ring: r.map(([s, v]) => [s, z(s, v)] as P2), depth: T, side: sand })))
      wall(sand, back, [[0, z(l, -0.3)], [l, z(0, -0.3)], [l, z(0, h)], [0, z(l, h)]], rings.map((r) => ({ ring: r.map(([s, v]) => [l - s, z(s, v)] as P2).reverse(), depth: 0, bare: true })))
      // the coping
      const c = (s: number, d: number, v: number): V3 => pt(f, s, z(s, v), d), o = 0.07, y = h + 0.13
      sand.quad(c(0, o, y), c(l, o, y), c(l, -T - o, y), c(0, -T - o, y)); sand.quad(c(0, -T - o, h), c(l, -T - o, h), c(l, o, h), c(0, o, h))
      sand.quad(c(0, o, h), c(l, o, h), c(l, o, y), c(0, o, y)); sand.quad(c(l, -T - o, h), c(0, -T - o, h), c(0, -T - o, y), c(l, -T - o, y))
      return { f, l, z }
    }
    const P = (s: number, d: number): P2 => [XE + d, YS + s]
    /** A newel with a cap, centred on a corner of the balustrade. */
    const newel = (s: number, d: number, z0: number, z1: number, w = 0.52) => {
      const h = w / 2
      block(sand, s - h, s + h, d - h, d + h, z0, z1, false)
      block(sand, s - h - 0.08, s + h + 0.08, d - h - 0.08, d + h + 0.08, z1, z1 + 0.15, true, true)
      if (detail && z0 < 6) block(sand, s - h - 0.04, s + h + 0.04, d - h - 0.04, d + h + 0.04, z0, G + 0.38)
    }
    const c = T / 2, H = 0.92, up1 = LAND + 0.05
    // the lower flight's two sides
    rampart(P(s0, 0.3), P(s0, OUT), up1 - 0.05, up1 - 0.05, H, [FOOT, FOOT], 5)
    rampart(P(s0, OUT), P(s0, END), LAND, G + 0.18, H, [FOOT, FOOT], 7)
    rampart(P(s1, END), P(s1, OUT), G + 0.18, LAND, H, [FOOT, FOOT], 7)
    block(sand, s0, s0 + T, -0.05, 0.3, FOOT, LAND + H + 0.13)
    // the second flight and the upper landing
    rampart(P(s1, OUT), P(s2, OUT), LAND + 0.02, FLOOR + 0.02, H, [MZ - sl * (s2 - s1), MZ], 4)
    rampart(P(s2, OUT), P(s3, OUT), FLOOR, FLOOR, H, null, 6)
    rampart(P(s3, OUT), P(s3, 0.02), FLOOR, FLOOR, H, null, 5)
    newel(s0 + c, END + 0.1, FOOT, 7.2); newel(s1 - c, END + 0.1, FOOT, 7.2)
    newel(s0 + c, OUT - c, FOOT, LAND + 1.12); newel(s1 - c, OUT - c, FOOT, LAND + 1.12)
    newel(s2, OUT - c, FLOOR - 0.5, FLOOR + 0.95, 0.42); newel(s3 - c, OUT - c, FLOOR - 0.02, FLOOR + 0.95, 0.42)
    if (detail) { // steel handrails, turned down to their brackets
      const run = (a: V3, b: V3, wallward: V3) => {
        rod(grey, a, b, 0.03)
        for (const t of [0.04, 0.5, 0.96]) { const p = a.map((v, k) => v + (b[k] - v) * t) as V3; rod(grey, p, [p[0] + wallward[0], p[1] + wallward[1], p[2] - 0.06], 0.018) }
      }
      const q = s0 + T + 0.09
      run(at(q, END + 0.1, G + 0.95), at(q, OUT - 0.1, LAND + 0.88), [0, -0.12, 0])
      run(at(s1 + 0.1, OUT - T - 0.09, LAND + 0.9), at(s2 + 0.2, OUT - T - 0.09, FLOOR + 0.88), [0.12, 0, 0])
      run(at(s1 + 0.1, 0.1, LAND + 0.9), at(s2 - 0.6, 0.1, FLOOR + 0.55), [-0.13, 0, 0])
    }
  }

  // ---- downpipes
  if (detail) for (const [f, s, z0] of [[E, 0.95, 5.6], [E, 21.2, 5.6], [E, 47.3, 5.4], [WE, 0.75, 5.1], [WE, L - 0.75, 5.1]] as [Face, number, number][]) {
    rod(grey, pt(f, s, Math.max(z0, B), 0.17), pt(f, s, 18.55, 0.17), 0.065); rod(grey, pt(f, s, 18.52, 0.17), pt(f, s, 19.12, 0.42), 0.06)
  }

  const parts = [
    { part: brick, material: finish('schloss-brick', 0xc08a66) },
    { part: tile, material: finish('schloss-tile', 0xdf7443) },
    { part: sand, material: finish('schloss-sandstone', 0xbdb09a) },
    { part: white, material: finish('schloss-white', 0xe4e2da) },
    { part: grey, material: finish('schloss-grey', 0x6f716f) },
    { part: glass, material: PALETTE.window },
  ]
  for (const { part } of parts) for (let i = 1; i < part.pos.length; i += 3) part.pos[i] -= B
  finishModel('kiel-schloss', detail, parts, detail ? 40_000 : 6_500, detail ? 1_490_000 : 245_000)
}
const FLOOR = 9.44 // the portal's threshold

if (import.meta.main) { build(false); build(true) }
