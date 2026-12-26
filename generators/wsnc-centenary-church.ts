/**
 * Centenary United Methodist Church, West Fifth Street, Winston-Salem
 * (cornerstone "AD 1930"): procedural, CC0-1.0.
 * bun generators/wsnc-centenary-church.ts  (writes the low and detail GLBs)
 *
 * Map frame: x east, y north, z up, metres, turned to bearing -8.35, the axis
 * of OSM way/601145562. One outline covers the sanctuary, the chapel, the
 * church-house wings and the low blocks, and photos, lidar and orthophoto show
 * them joined above ground, so all of it is one model. Elevation 0.
 *
 * The front has no single great tower: two stub towers flank it.
 *
 * Measured, lidar: USGS_LPC_NC_Phase4_Forsyth_2017_LAS_2019 (flown 2017), read
 * in this frame at 0.5 m; L() takes metres above its 281.08 m. y = 0 is L 3.4,
 * the ground at the south-west corner; the Fifth Street front stands at 7.3.
 * Nave parapets 26.25, ridge 30.4, front gable 31.3, towers 27.6; transepts
 * 23.9 / 26; apse 24.7 / 27.9; south wing eaves 17.3, ridge 21.9; chapel ridge
 * 12.5; north-east building eaves 17.2, deck 21.2; every plan edge.
 * The lidar lies 0.45 m east and 0.6 m south of the OSM outline, so the anchor
 * (the outline's centroid) is moved by that much and the walls keep the lidar.
 *
 * Measured, photos: the front from the square-on photo f, scaled by the
 * towers' width and height; the east bays, buttresses and windows from b and
 * the chapel, the wing's windows from c, with the cameras solved on lidar points.
 *
 * Photos (evidence). Warren LeMay, CC0, 2019-10-11, all at
 * https://commons.wikimedia.org/wiki/File:Centenary_United_Methodist_Church,_Winston-Salem,_NC_(<number>).jpg
 *  a 49030998616, 49030493883, 49030998901, 49031217252, 49031218887: the front
 *  b 49031000296, 49031218977: the east side
 *  c 49031000821, 49031000601, 49030495778: the chapel, court and south wing
 *  d 49030999316, 49030999466, 49031217882: the front from the north-west
 *  f https://www.flickr.com/photos/pasa/31706048126, Paul Sableman, CC BY 2.0,
 *    2016-12-12: the front at night, square on, floodlit
 * Plan and roofs: NC OneMap state orthophotos (free and unrestricted use).
 * Look-only: none.
 *
 * Estimated: the nave's west side mirrors the east (its buttresses and annex
 * are in the lidar); the wing's court windows east of x = 6 continue the
 * measured rhythm; the chapel's west side mirrors its east; reveal depths.
 * Doubts: no open photo shows the south side, the north-east building's walls,
 * the west blocks or the apse. They have windows in reality and are plain here.
 * Left out: glazing patterns, tracery cusps, stair rails, fences, lettering,
 * downpipes. The portal's figure is a plain mass.
 * Night: f shows the front floodlit from the lawn, the gable above it dark.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, type Face, rect, flatShape, extrudeShape, arc, lathe, disc, onFace, prism } from './sea-tacoma-union-station'
import { box, quadO } from './nash-tennessee-state-capitol'
import { prismX, prismY, roofY } from './ral-holy-name-of-jesus-cathedral'
import { solid, bar, writePair } from './wsnc-home-moravian-church'

const L = (l: number) => l - 3.4
const CX = -30.8 // the nave's axis
const HW = 9.95

/** A two-centred arch from (s+a, zs) over the apex to (s-a, zs); rise >= a. */
export function pointed(s: number, a: number, zs: number, rise: number, n: number): XY[] {
  const R = (a * a + rise * rise) / (2 * a), t1 = Math.asin(Math.min(1, rise / R)) * 180 / Math.PI
  const right = arc(s + a - R, zs, R, 0, t1, n)
  return [...right, ...right.slice(0, -1).reverse().map(([x, z]) => [2 * s - x, z] as XY)]
}
export const lancet = (s: number, a: number, z0: number, zs: number, rise: number, n: number): XY[] => [[s - a, z0], [s + a, z0], ...pointed(s, a, zs, rise, n)]
/** A flat ring on a face. */
export function ring(p: Part, f: Face, s: number, z: number, r0: number, r1: number, d: number, n: number) {
  const o = arc(s, z, r1, 0, 360, n), i = arc(s, z, r0, 0, 360, n)
  for (let k = 0; k < n; k++) p.quad(onFace(f, ...i[k], d), onFace(f, ...o[k], d), onFace(f, ...o[k + 1], d), onFace(f, ...i[k + 1], d))
}
/** A roof over a rectangle: eaves at ze, a ridge (or deck) t at zt. */
export function hipRoof(p: Part, b: [number, number, number, number], ze: number, t: [number, number, number, number], zt: number) {
  const B = rect(...b), T = rect(...t), out: V3[] = [[0, -1, 1], [1, 0, 1], [0, 1, 1], [-1, 0, 1]]
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4
    const same = T[i][0] === T[j][0] && T[i][1] === T[j][1]
    if (same) { const q: V3[] = [[...B[i], ze], [...B[j], ze], [...T[i], zt]]; p.tri(q[0], q[1], q[2]) }
    else quadO(p, [...B[i], ze], [...B[j], ze], [...T[j], zt], [...T[i], zt], out[i])
  }
  p.cap(B.map(([x, y]) => [x, y, ze] as V3), false)
}

function build(detail: boolean) {
  const stone = new Part(), trim = new Part(), roof = new Part(), win = new Part(), oak = new Part(), lamp = new Part()
  const W = (x: number, y = 0): Face => ({ o: [x, y, 0], n: [-1, 0] })
  const E = (x: number, y = 0): Face => ({ o: [x, y, 0], n: [1, 0] })
  const N = (x: number, y: number): Face => ({ o: [x, y, 0], n: [0, 1] })
  const n = detail ? 8 : 4
  /** A flat-roofed block with a parapet. */
  const block = (x0: number, y0: number, x1: number, y1: number, zr: number, zp: number, sides = 'nsew') => {
    box(stone, x0, y0, x1, y1, 0, L(zr), roof)
    const t = 0.35
    if (sides.includes('n')) box(stone, x0, y1 - t, x1, y1, L(zr) - 0.1, L(zp), trim)
    if (sides.includes('s')) box(stone, x0, y0, x1, y0 + t, L(zr) - 0.1, L(zp), trim)
    if (sides.includes('w')) box(stone, x0, y0, x0 + t, y1, L(zr) - 0.1, L(zp), trim)
    if (sides.includes('e')) box(stone, x1 - t, y0, x1, y1, L(zr) - 0.1, L(zp), trim)
  }
  /** Casement windows in a shared pale frame. */
  const casement = (f: Face, s: number, w: number, z0: number, z1: number, lights: number) => {
    extrudeShape(trim, f, bar(s - w / 2, L(z0), s + w / 2, L(z1)), 0, 0.04, detail)
    const m = 0.13, lw = (w - m * (lights + 1)) / lights
    if (!detail) { flatShape(win, f, bar(s - w / 2 + 0.12, L(z0) + 0.12, s + w / 2 - 0.12, L(z1) - 0.12), 0.06); return }
    for (let i = 0; i < lights; i++) { const a = s - w / 2 + m + i * (lw + m); flatShape(win, f, bar(a, L(z0) + 0.12, a + lw, L(z1) - 0.12), 0.06) }
  }
  /** A tall traceried window: two or three lights under a roundel. */
  const great = (f: Face, s: number, a: number, z0: number, zl: number, z1: number, lights: number) => {
    const zs = L(z1) - a * 1.15
    flatShape(win, f, lancet(s, a, L(z0), zs, a * 1.15, n), 0.05)
    const m = 0.09, d = 0.1
    for (let i = 1; i < lights; i++) { const x = s - a + (2 * a * i) / lights; flatShape(trim, f, bar(x - m, L(z0), x + m, L(zl)), d) }
    const r = Math.min(a - 0.08, (L(z1) - L(zl)) / 2 + 0.1), zc = lights > 1 ? L(zl) + r - 0.12 : L(z1) - r - 0.42
    ring(trim, f, s, zc, r - 0.17, r, d, detail ? 20 : 10)
    if (detail) {
      const pet = lights > 1 ? 6 : 4, rp = r * 0.36
      for (let k = 0; k < pet; k++) { const t = (k + 0.5) * 2 * Math.PI / pet; ring(trim, f, s + Math.cos(t) * r * 0.56, zc + Math.sin(t) * r * 0.56, rp - 0.09, rp, d + 0.01, 8) }
      // the lights' pointed heads, and two transoms
      for (let i = 0; i < lights; i++) {
        const c = s - a + (2 * a * (i + 0.5)) / lights, h = a / lights
        for (const sg of [-1, 1]) flatShape(trim, f, [[c + sg * h, L(zl) - h * 1.1], [c + sg * h, L(zl) + 0.02], [c, L(zl) + 0.02], [c, L(zl) - 0.08], [c + sg * h * 0.6, L(zl) - h * 0.45]], d + 0.015)
      }
      for (const t of [0.33, 0.67]) flatShape(trim, f, bar(s - a, L(z0) + (zl - z0) * t - 0.04, s + a, L(z0) + (zl - z0) * t + 0.04), d - 0.02)
    }
  }
  /** A pointed-arched oak door with a pale hood. */
  const archDoor = (f: Face, s: number, a: number, z0: number, zs: number, rise: number) => {
    extrudeShape(trim, f, lancet(s, a + 0.35, L(z0), L(zs), rise + 0.35, n), 0, 0.14)
    flatShape(oak, f, lancet(s, a, L(z0), L(zs), rise, n), 0.18)
    if (detail) {
      flatShape(trim, f, bar(s - 0.025, L(z0), s + 0.025, L(zs) + rise - 0.15), 0.2)
      for (const z of [0.45, 1.75]) flatShape(roof, f, bar(s - a + 0.06, L(z0) + z, s + a - 0.06, L(z0) + z + 0.22), 0.2)
    }
  }
  /** The green lanterns on brackets beside the doors. */
  const lantern = (f: Face, s: number, z: number, h: number) => {
    const w = h * 0.24, q = (s0: number, z0: number, s1: number, z1: number, d0: number, d1: number, p = lamp) => solid(p, f, bar(s0, z0, s1, z1), d0, d1)
    q(s - w, L(z), s + w, L(z) + h * 0.12, 0.12, 0.12 + 2 * w)
    q(s - w * 0.8, L(z) + h * 0.12, s + w * 0.8, L(z) + h * 0.85, 0.12 + w * 0.2, 0.12 + w * 1.8, win)
    q(s - w * 1.15, L(z) + h * 0.85, s + w * 1.15, L(z) + h, 0.05, 0.12 + w * 2.15)
    q(s - 0.05, L(z) - h * 0.3, s + 0.05, L(z) + 0.02, 0, 0.12 + w)
  }

  // ============================================================ the sanctuary
  const y0 = -16.7, y1 = 28.4, REC = 0.5
  // the walls behind the arches, set back; the wall over the arches stands proud
  box(stone, CX - HW + REC, y0, CX + HW - REC, y1, 0, L(25.4), null)
  const mirror = [1, -1]
  for (const sg of mirror) {
    const X = CX + sg * HW, back = (y: number): Face => sg > 0 ? E(X - REC, y) : W(X + REC, y)
    const zc = L(19.5), Ro = 5.25, Ri = 3.95
    for (const [yc, ya, yb] of [[2.3, -2.9, 7.1], [12.15, 7.1, 17.2], [22.1, 17.2, 27.4]]) {
      const F = back(yc), h0 = (ya - yc) * sg, h1 = (yb - yc) * sg, lo = Math.min(h0, h1), hi = Math.max(h0, h1)
      const orders = detail ? 4 : 2
      for (let o = 0; o < orders; o++) {
        // each order steps in towards the window and back into the wall
        const R = Ro - 0.02 - ((Ro - Ri) * o) / orders, Rn = o === orders - 1 ? Ri : R - (Ro - Ri) / orders
        const d = REC * (1 - o / orders) * 0.98
        const t = Math.acos(Math.min(1, 4.15 / R)) * 180 / Math.PI, k = detail ? 14 : 7
        const tn = Math.acos(Math.min(1, 4.15 / Math.max(Rn, 4.15))) * 180 / Math.PI
        const outer = arc(0, zc, R, t, 180 - t, k), inner = arc(0, zc, Rn, tn, 180 - tn, k)
        extrudeShape(trim, F, [...outer, ...inner.reverse()], 0, d)
      }
      const t = Math.acos(4.15 / Ro) * 180 / Math.PI
      const cut = arc(0, zc, Ro - 0.03, t, 180 - t, detail ? 14 : 7), zb = cut[0][1]
      extrudeShape(stone, F, [[lo, zb], [-4.15, zb], ...cut.slice().reverse(), [4.15, zb], [hi, zb], [hi, L(26.25)], [lo, L(26.25)]], 0, REC)
      if (yc < 20) great(F, 0, 0.95, 13.65, 21.2, 23.1, 2)
      else great(F, 0, 0.5, 16.05, 21.3, 23.1, 1)
      // surround and sill
      if (detail && yc < 20) for (const k of [-1, 1]) extrudeShape(trim, F, bar(k * 1.08 - 0.12, L(13.6), k * 1.08 + 0.12, L(22.7)), 0, 0.14)
      extrudeShape(trim, F, bar(yc < 20 ? -1.3 : -0.75, L(yc < 20 ? 13.35 : 15.8), yc < 20 ? 1.3 : 0.75, L(yc < 20 ? 13.62 : 16.02)), 0, 0.16)
      extrudeShape(trim, F, bar(lo, L(8.45), hi, L(8.75)), 0, 0.14)
      extrudeShape(stone, F, bar(lo, 0, hi, L(8.45)), 0, 0.1)
      if (yc < 20) for (const s of yc < 5 ? [-2.4, 2.4] : [-2.1, 2.55]) casement({ ...F, o: [F.o[0] + sg * 0.1, F.o[1], 0] }, s * sg, 1.45, 5.75, 6.6, 2)
    }
    // parapet cap and its back
    box(trim, Math.min(X, X - sg * 0.75), y0, Math.max(X, X - sg * 0.75), y1, L(25.3), L(26.32))
    // buttresses with two weathered set-offs
    const buttress = (y: number, w: number) => {
      const X0 = X - sg * REC, P = (d: number, z: number): XY => [X0 + sg * (REC + d), L(z)]
      const sec: XY[] = [[X0, 0], [X0 + sg * (REC + 1.65), 0], P(1.65, 8.45), P(1.5, 8.75), P(1.5, 17.4), P(0.9, 18.9), P(0.9, 21.6), P(0.45, 22.4), P(0.45, 23.4), P(0.02, 24.4), [X0, L(24.4)]]
      prismY(stone, y - w / 2, y + w / 2, sec)
      for (const [a, za, b, zb] of [[1.52, 17.4, 0.92, 18.9], [0.92, 21.6, 0.47, 22.4], [0.47, 23.4, 0.02, 24.4]]) quadO(trim, [X + sg * a, y - w / 2, L(za) + 0.03], [X + sg * a, y + w / 2, L(za) + 0.03], [X + sg * b, y + w / 2, L(zb) + 0.03], [X + sg * b, y - w / 2, L(zb) + 0.03], [sg, 0, 1])
      if (detail) box(trim, Math.min(X, X + sg * 1.72), y - w / 2 - 0.08, Math.max(X, X + sg * 1.72), y + w / 2 + 0.08, L(8.45), L(8.75))
    }
    buttress(7.1, 1.9); buttress(17.2, 1.9); buttress(27.2, 2.3)
    // the low side entrance between the last buttress and the tower
    const xa = X + sg * 2.5
    box(stone, Math.min(X - sg * REC, xa), 21.7, Math.max(X - sg * REC, xa), 27.4, 0, L(12.0), roof)
    box(trim, Math.min(X, xa + sg * 0.1), 21.6, Math.max(X, xa + sg * 0.1), 27.45, L(11.9), L(12.25), roof)
    const fa = sg > 0 ? E(xa) : W(xa)
    archDoor(fa, 24.7 * sg, 0.72, 8.4, 9.75, 0.9)
    if (detail) lantern(fa, (24.7 - 1.35) * sg, 9.9, 0.6)
  }
  // the low-pitched roof between the parapets, and the gable at the back
  prismY(roof, y0, y1, [[CX - 9.2, L(25.3)], [CX + 9.2, L(25.3)], [CX + 8.2, L(25.6)], [CX, L(30.4)], [CX - 8.2, L(25.6)]])
  const gab = (o: number): XY[] => [[CX - 9.6, L(24)], [CX + 9.6, L(24)], [CX + 9.6, L(26.3)], [CX + 8.2, L(26.3) + o], [CX, L(31.1) + o], [CX - 8.2, L(26.3) + o], [CX - 9.6, L(26.3)]]
  prismY(stone, y0 - 0.25, y0 + 0.35, gab(0))

  // ============================================================ the front
  {
    const YF = 32.4, F = N(CX, YF)
    // the gable behind the front's level parapet
    prismY(stone, 27.8, 30.3, [[CX - 6.6, L(20)], [CX + 6.6, L(20)], [CX + 6.6, L(28.45)], [CX + 4.6, L(28.6)], [CX, L(31.2)], [CX - 4.6, L(28.6)], [CX - 6.6, L(28.45)]])
    for (const sg of mirror) quadO(trim, [CX + sg * 4.6, 27.75, L(28.65)], [CX + sg * 4.6, 30.4, L(28.65)], [CX, 30.4, L(31.27)], [CX, 27.75, L(31.27)], [sg, 0, 2])
    // on a face looking north s runs west, so every shape here is symmetrical
    const Y0 = 30.4, back = N(CX, Y0)
    box(stone, CX - 4.4, 27, CX + 4.4, Y0, 0, L(26.6), roof)
    // the wall over the great arch, and the arch's orders
    const zc = L(20.4), Ro = 4.95, Ri = 3.75, hw = 4.0
    const at = (R: number) => Math.acos(Math.min(1, hw / Math.max(R, hw))) * 180 / Math.PI
    const peak = (R: number, k: number): XY[] => arc(0, zc, R, at(R), 180 - at(R), k).map(([s, z]) => [s, z + 0.35 * Math.max(0, 1 - Math.abs(s) / 2.2)])
    const k = detail ? 16 : 8
    const cut = peak(Ro, k)
    extrudeShape(stone, back, [...cut.slice().reverse(), [hw, L(26.4)], [-hw, L(26.4)]], 0, 1.1)
    const orders = detail ? 4 : 2
    for (let o = 0; o < orders; o++) {
      const R = Ro - ((Ro - Ri) * o) / orders, Rn = Ro - ((Ro - Ri) * (o + 1)) / orders
      extrudeShape(trim, back, [...peak(R, k), ...peak(Rn, k).reverse()], 0, 1.05 * (1 - o / orders))
    }
    box(trim, CX - hw, Y0 - 0.2, CX + hw, Y0 + 1.25, L(26.4), L(26.75))
    // the window's stepped stone frame
    const pan = (p: Part, s0: number, za: number, s1: number, z1: number, d: number) => { for (const q of mirror) extrudeShape(p, back, bar(Math.min(q * s0, q * s1), L(za), Math.max(q * s0, q * s1), L(z1)), 0, d) }
    pan(stone, 1.65, 15.8, 2.45, 18.7, 0.8)
    pan(stone, 1.65, 18.7, 2.2, 21.3, 0.62)
    pan(trim, 1.65, 21.3, 1.95, 23.3, 0.45)
    if (detail) { pan(trim, 1.62, 18.6, 2.5, 18.8, 0.86); pan(trim, 1.62, 21.2, 2.25, 21.4, 0.68); pan(stone, 1.75, 18.8, 2.05, 20.6, 0.95) }
    great({ ...back, o: [CX, Y0 + 0.08, 0] }, 0, 1.65, 15.85, 22.0, 24.05, 3)
    extrudeShape(trim, back, bar(-1.8, L(15.6), 1.8, L(15.85)), 0, 0.9)

    // the portal: three orders, a pale tympanum, two pairs of oak doors
    const zs = L(12.0), zd = L(8.7)
    const hole = arc(0, zs, 2.38, 0, 180, detail ? 16 : 8).map(([s, z]) => [s, z + 0.12 * Math.max(0, 1 - Math.abs(s))] as XY)
    for (const q of mirror) extrudeShape(stone, back, bar(q > 0 ? 2.38 : -2.45, 0, q > 0 ? 2.45 : -2.38, zs), 0, 0.8)
    extrudeShape(stone, back, [[2.45, zs], [2.45, L(15.6)], [-2.45, L(15.6)], [-2.45, zs], ...hole.slice().reverse()], 0, 0.8)
    const po = detail ? 3 : 1
    for (let o = 0; o < po; o++) {
      const r1 = 2.4 - (0.36 * o) / po, r0 = 2.4 - (0.36 * (o + 1)) / po
      extrudeShape(o === 1 ? stone : trim, back, [[-r1, zd], [-r0, zd], ...arc(0, zs, r0, 180, 0, detail ? 16 : 8), [r0, zd], [r1, zd], ...arc(0, zs, r1, 0, 180, detail ? 16 : 8)], 0, 0.86 - (0.5 * o) / po)
    }
    flatShape(trim, back, [[-2.05, L(11.05)], [2.05, L(11.05)], ...arc(0, zs, 2.05, 0, 180, detail ? 16 : 8)], 0.2)
    for (const q of mirror) flatShape(oak, back, bar(q > 0 ? 0.27 : -2.05, zd, q > 0 ? 2.05 : -0.27, L(11.05)), 0.18)
    extrudeShape(trim, back, bar(-0.28, zd, 0.28, L(11.9)), 0.1, 0.5)
    solid(trim, back, [[-0.27, L(11.9)], [0.27, L(11.9)], [0.24, L(13.0)], [0.1, L(13.35)], [-0.1, L(13.35)], [-0.24, L(13.0)]], 0.15, 0.55)
    if (detail) {
      solid(stone, back, bar(-0.32, L(13.4), 0.32, L(13.95)), 0.15, 0.6)
      for (const q of mirror) {
        ring(stone, back, q * 1.15, L(12.2), 0.12, 0.27, 0.24, 12)
        flatShape(trim, back, bar(q * 1.16 - 0.03, zd, q * 1.16 + 0.03, L(11.05)), 0.21)
        for (const z of [9.1, 10.45]) flatShape(roof, back, bar(Math.min(q * 0.33, q * 1.98), L(z), Math.max(q * 0.33, q * 1.98), L(z + 0.25)), 0.22)
        extrudeShape(stone, back, bar(Math.min(q * 0.3, q * 2.04), L(11.35), Math.max(q * 0.3, q * 2.04), L(11.55)), 0.2, 0.28)
      }
    }

    for (const q of mirror) {
      const X = (a: number, b: number): [number, number] => [Math.min(CX + q * a, CX + q * b), Math.max(CX + q * a, CX + q * b)]
      const bx = (p: Part, a: number, b: number, ya: number, yb: number, za: number, z1: number, top: Part | null = p) => { const [u, v] = X(a, b); box(p, u, ya, v, yb, za, z1, top, 0) }
      // the block beside the portal, its shaft, and the lantern
      bx(stone, 2.45, 4.0, Y0, 31.9, 0, L(16.7)); bx(trim, 2.38, 4.0, Y0, 31.98, L(16.55), L(16.85))
      bx(stone, 3.95, 4.5, Y0, 32.05, 0, L(18.9)); bx(stone, 3.95, 4.5, Y0, 31.75, L(18.8), L(25.6))
      bx(trim, 3.93, 4.5, Y0, 32.08, L(18.75), L(18.98)); bx(trim, 3.93, 4.5, Y0, 31.8, L(25.5), L(25.75))
      lantern(N(CX, 31.9), q * 3.25, 11.4, detail ? 1.0 : 1.1)

      // the stub tower: battered plinth, stepped outline, a channel of blind tracery
      bx(stone, 4.4, 9.95, 27.0, YF + 0.18, 0, L(8.45)); bx(trim, 4.4, 9.9, 27.0, YF + 0.14, L(8.45), L(8.75))
      const c0 = 6.4, c1 = 7.7, YB = YF - 0.3
      bx(stone, 4.5, 9.7, 27.2, YB, L(8.4), L(24.5)); bx(stone, 4.55, 9.4, 27.4, YB, L(24.4), L(26.3))
      bx(stone, 4.8, 9.1, 27.7, YB, L(26.2), L(27.1), trim); bx(stone, 5.4, 8.6, 28.0, YB, L(27), L(27.6), trim)
      bx(stone, 4.5, 9.7, YB, YF, L(8.4), L(15.9))
      for (const [a, b, z] of [[4.5, c0, 24.5], [4.8, c0, 26.3], [5.4, c0, 27.4], [c0 - 0.28, c0, 28.0], [c1, 9.7, 24.5], [c1, 9.3, 26.3], [c1, 8.7, 27.4], [c1, c1 + 0.28, 28.0]]) {
        const lo = z === 24.5 ? 15.9 : z === 26.3 ? 24.4 : z === 27.4 ? 26.2 : 27.3
        bx(stone, a, b, YB, YF - (z === 28 ? 0 : (z - 24.5) * 0.02), L(lo), L(z), trim)
      }
      // the side steps down the outer corner
      bx(trim, 9.35, 9.76, 27.15, YF + 0.05, L(24.4), L(24.62))
      const tf = N(CX, YB), s = (a: number) => q * a, m = (c0 + c1) / 2
      const tr = (a: number, b: number, za: number, z1: number, d: number) => extrudeShape(trim, tf, bar(Math.min(s(a), s(b)), L(za), Math.max(s(a), s(b)), L(z1)), 0, d)
      tr(c0, c1, 27.55, 27.8, 0.26)
      if (!detail) { tr(m - 0.09, m + 0.09, 19.8, 27.6, 0.2); tr(c0, c1, 22.0, 23.2, 0.16); tr(c0, c1, 25.0, 25.4, 0.16); tr(c0, c1, 26.7, 27.6, 0.14) }
      else {
        for (const u of [c0 + 0.22, m, c1 - 0.22]) tr(u - 0.06, u + 0.06, 19.8 - (u === m ? 0 : 1.2), 26.7, 0.2)
        for (const [za, z1] of [[21.95, 22.1], [23.1, 23.3], [24.95, 25.1], [25.35, 25.5], [26.6, 26.72]]) tr(c0, c1, za, z1, 0.22)
        for (const u of [m - 0.32, m + 0.32]) for (const z of [22.35, 22.85]) ring(trim, tf, s(u), L(z), 0.13, 0.25, 0.18, 8)
        for (const u of [m - 0.32, m + 0.32]) ring(trim, tf, s(u), L(25.23), 0.05, 0.14, 0.18, 6)
        ring(trim, tf, s(m), L(27.13), 0.3, 0.42, 0.2, 14); for (let j = 0; j < 4; j++) { const t = j * Math.PI / 2 + Math.PI / 4; ring(trim, tf, s(m + Math.cos(t) * 0.17), L(27.13) + Math.sin(t) * 0.17, 0.05, 0.13, 0.21, 6) }
      }
    }
    // the granite steps
    const st = detail ? 7 : 4
    for (let i = 0; i < st; i++) {
      const t = i / st, z = 7.3 + ((i + 1) * 1.4) / st
      if (i < st - 1) box(trim, CX - 7.35 + 2.6 * t, Y0, CX + 7.35 - 2.6 * t, 34.6 - 1.9 * t, 0, L(z))
      else box(trim, CX - 2.6, Y0, CX + 2.6, 32.2, 0, L(z))
    }
  }

  // ============================================================ transepts, apse and the low blocks round them
  for (const [xa, xb, xe] of [[-21.5, -14, -14], [-48.2, -40.2, -48.2]]) {
    const ya = -13.9, yb = -2.8, yc = -8.35
    box(stone, xa, ya, xb, yb, 0, L(23.7), null)
    prismX(roof, xa + 0.2, xb - 0.2, [[ya + 0.3, L(23.6)], [yb - 0.3, L(23.6)], [yb - 1.6, L(23.8)], [yc, L(26)], [ya + 1.6, L(23.8)]])
    for (const y of [ya, yb - 0.4]) box(stone, xa, y, xb, y + 0.4, L(23.5), L(24.0), trim)
    const e = xe === xb ? [xb - 0.45, xb] : [xa, xa + 0.45]
    prismX(stone, e[0], e[1], [[ya, L(23)], [yb, L(23)], [yb, L(24.1)], [yb - 1.6, L(24.1)], [yc, L(26.5)], [ya + 1.6, L(24.1)], [ya, L(24.1)]])
  }
  {
    const f = N(0, -2.8), g = (x: number) => -x
    // the three-light window by the chapel, square-headed under a hood mould
    extrudeShape(trim, f, bar(g(-17.35), L(9.05), g(-19.75), L(11.75)), 0, 0.12)
    for (let i = 0; i < 3; i++) flatShape(win, f, lancet(g(-17.85 - i * 0.7), 0.27, L(9.35), L(11.1), 0.34, detail ? 5 : 3), 0.15)
    extrudeShape(trim, f, bar(g(-16.9), L(13.2), g(-20.2), L(13.45)), 0, 0.2)
    extrudeShape(trim, f, bar(g(-14), L(8.45), g(-20.8), L(8.75)), 0, 0.12)
  }
  block(-14, -22.9, -7.9, -2.7, 18.7, 19.55)
  casement(N(0, -2.7), 12.9, 1.25, 16.0, 17.2, 2)
  casement(E(-7.9), -7.6, 1.2, 16.3, 17.4, 2)
  block(-24, -23.4, -14, -13.9, 18.7, 19.55, 's')
  box(stone, -22.3, -17.3, -18.7, -13.6, 0, L(28.6), trim)
  // the cooling plant on its deck
  box(roof, -19.6, -21.3, -13.6, -17.5, L(18.6), L(24.4))
  for (const x of [-18.1, -15.1]) { lathe(roof, x, -19.4, [[1.25, L(24.4)], [1.25, L(25)]], detail ? 14 : 8); disc(roof, x, -19.4, 1.25, L(24.95), detail ? 14 : 8) }
  block(-41, -23.4, -38, -16.7, 18.7, 19.55, 'sw')
  block(-38.1, -23.9, -23.9, -16.7, 20, 20.75, 'sew')
  // the apse: a half drum under a half cone
  {
    const g = detail ? 16 : 8
    lathe(stone, -31, -17, [[6.45, L(20)], [6.45, L(24.5)]], g, 180, 360)
    lathe(trim, -31, -17, [[6.45, L(24.3)], [6.75, L(24.45)], [6.75, L(24.75)]], g, 180, 360)
    lathe(roof, -31, -17, [[6.75, L(24.75)], [0.4, L(27.9)], [0, L(27.95)]], g, 180, 360)
  }
  block(-57.7, -23.3, -40.5, -13.9, 12.6, 13.5)
  box(stone, -55.3, -13.9, -48, -7.4, 0, L(17.6), null)
  prismX(roof, -55.55, -48.1, [[-14, L(17.5)], [-7.2, L(17.5)], [-7.2, L(17.75)], [-10.7, L(19.3)], [-14, L(17.95)]])

  // ============================================================ the chapel in the court
  {
    const xc = -5.05, hw = 4.15, yS = -11.3, yN = 4.05
    prismY(stone, yS, yN, [[xc - hw, 0], [xc + hw, 0], [xc + hw, L(9.5)], [xc, L(12.3)], [xc - hw, L(9.5)]])
    roofY(roof, yS, yN, xc, hw, L(9.72), L(12.55), 0.35, 0.22)
    // the gable wall stands over the roof with a pale coping
    const G = (d: number): XY[] => [[xc - hw - 0.25, L(10.4) + d], [xc - 3.6, L(10.4) + d], [xc, L(13.25) + d], [xc + 3.6, L(10.4) + d], [xc + hw + 0.25, L(10.4) + d]]
    prismY(stone, yN - 0.1, yN + 0.5, [[xc + hw + 0.25, 0], ...G(0).reverse(), [xc - hw - 0.25, 0]])
    prismY(trim, yN - 0.18, yN + 0.6, [...G(0), ...G(0.25).reverse()])
    const f = N(xc, yN + 0.5), zr = L(10.15)
    extrudeShape(trim, f, arc(0, zr, 1.3, 0, 360, detail ? 24 : 14).slice(0, -1), 0, 0.12)
    flatShape(win, f, arc(0, zr, 0.86, 0, 360, detail ? 20 : 10).slice(0, -1), 0.16)
    if (detail) {
      ring(stone, f, 0, zr, 0.86, 1.0, 0.17, 20)
      for (let i = 0; i < 6; i++) { const t = i * Math.PI / 3 + Math.PI / 2; ring(trim, f, Math.cos(t) * 0.55, zr + Math.sin(t) * 0.55, 0.2, 0.28, 0.19, 8) }
    }
    // the splayed porch
    const yb = yN + 0.45, yf = 6.15, plan = (e: number): XY[] => [[xc + 3.2 + e, yb], [xc + 2.1 + e, yf + e], [xc - 2.1 - e, yf + e], [xc - 3.2 - e, yb]]
    prism(stone, trim, plan(0), 0, L(8.3)); prism(trim, trim, plan(0.1), L(8.25), L(8.55))
    const cap = plan(0.1).map(([x, y]) => [x, y, L(8.25)] as V3); trim.cap(cap, false)
    const pf = N(xc, yf)
    archDoor(pf, 0, 0.92, 4.75, 6.35, 0.95)
    lantern(pf, -1.65, 6.95, 0.65)
    // side bays: weathered buttresses and pointed windows
    for (const sg of mirror) {
      const X = xc + sg * hw, ff = sg > 0 ? E(X) : W(X)
      for (const y of [3.7, 0.35, -3.4, -7.2]) {
        if (sg < 0 && y < -2) continue
        const P = (d: number, z: number): XY => [X + sg * d, L(z)]
        prismY(stone, y - 0.35, y + 0.35, [[X - sg * 0.1, 0], [X + sg * 0.95, 0], P(0.95, 7.0), P(0.5, 7.6), P(0.5, 8.7), P(0, 9.2), P(-0.1, 9.2)])
        for (const [a, za, b, zb] of [[0.97, 7.0, 0.52, 7.6], [0.52, 8.7, 0, 9.2]]) quadO(trim, [X + sg * a, y - 0.35, L(za) + 0.03], [X + sg * a, y + 0.35, L(za) + 0.03], [X + sg * b, y + 0.35, L(zb) + 0.03], [X + sg * b, y - 0.35, L(zb) + 0.03], [sg, 0, 1])
      }
      for (const y of [2.0, -1.5, -5.3, -9.1]) {
        if (sg < 0 && y < -2) continue
        extrudeShape(trim, ff, lancet(y * sg, 0.95, L(5.6), L(7.45), 1.45, n), 0, 0.06, false)
        flatShape(win, ff, lancet(y * sg, 0.72, L(5.75), L(7.45), 1.2, n), 0.09)
        flatShape(trim, ff, bar(y * sg - 0.07, L(5.75), y * sg + 0.07, L(8.3)), 0.12)
      }
    }
  }

  // ============================================================ the church-house: south wing
  box(stone, -9.5, -23.2, 36.2, -11.3, 0, L(17.2), null)
  hipRoof(roof, [-9.6, -23.6, 36.6, -10.9], L(17.15), [-5.5, -17.25, 32.2, -17.25], L(21.95))
  {
    const f = N(0, -11.3)
    // rows as photo c shows them: pairs, pairs, triples, narrow lights, basement
    const bays = [-6.3, -2.75, 0.95, 4.6, 8.25, 11.9, 26]
    for (const x of bays) {
      casement(f, -x, 1.15, 15.6, 16.75, 2)
      if (x > 20) continue // over the low court block
      casement(f, -x, 1.15, 12.85, 14.1, 2)
      if (x < -0.5) continue // behind the chapel
      casement(f, -x, 1.8, 10.1, 11.4, 3)
      for (const d of [-0.45, 0.45]) { casement(f, -x + d, 0.5, 7.5, 8.75, 1); casement(f, -x + d, 0.5, 5.1, 6.05, 1) }
    }
    for (const z of [15.25, 9.75]) extrudeShape(trim, f, bar(-15.5, L(z), z > 10 ? 7.9 : 0.9, L(z) + 0.2), 0, 0.1)
  }
  block(15.5, -11.5, 23.6, -7.5, 15.9, 16.5, 'n')
  box(stone, 23.5, -11.5, 28.2, -9, 0, L(15.1), roof)
  // the cross wing between the south wing and the north-east building
  box(stone, 28, -11.5, 37, 1.6, 0, L(15.3), null)
  hipRoof(roof, [27.7, -14, 37.2, 1.9], L(15.3), [32.4, -13.5, 32.4, -3], L(18.65))
  box(stone, 36.5, -6, 41.6, 4.5, 0, L(16.4), roof)

  // ============================================================ the north-east building: a hipped roof cut off by a flat deck with a light well
  {
    const b: [number, number, number, number] = [31, 4.1, 51.6, 34.6]
    box(stone, ...b, 0, L(17.1), null)
    const e: [number, number, number, number] = [30.7, 3.8, 51.9, 34.9], t: [number, number, number, number] = [36.2, 8.6, 46.4, 28.6]
    hipRoof(roof, e, L(17.05), t, L(21.2))
    const h: [number, number, number, number] = [39.3, 11.6, 42.9, 16.4], O = rect(...t), I = rect(...h), z = L(21.2)
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4
      quadO(roof, [...O[i], z], [...O[j], z], [...I[j], z], [...I[i], z], [0, 0, 1])
      const c: V3 = [41.1 - (I[i][0] + I[j][0]) / 2, 14 - (I[i][1] + I[j][1]) / 2, 0]
      quadO(stone, [...I[i], L(16.4)], [...I[j], L(16.4)], [...I[j], z], [...I[i], z], c)
    }
    roof.cap(I.map(([x, y]) => [x, y, L(16.4)] as V3), true)
    // the north gablet
    prismY(stone, 32.6, 34.98, [[38.7, L(16)], [43.3, L(16)], [43.3, L(17.3)], [41, L(19.5)], [38.7, L(17.3)]])
    roofY(roof, 30.5, 35.2, 41, 2.3, L(17.45), L(19.65), 0.25, 0.18)
    // the south-east arm
    box(stone, 41.3, -4, 51.6, 4.5, 0, L(17.1), null)
    hipRoof(roof, [40.9, -4.3, 51.9, 12], L(17.05), [46.4, 1, 46.4, 11.9], L(21.18))
  }
  block(36.2, -23, 50, -4, 9.5, 9.9, 'se')

  // f: the front is floodlit from the lawn; the gable over the parapet stays dark
  const light = (p: V3, m: V3) => {
    if (p[1] < 30.2 || p[2] > L(28.1) || Math.abs(p[0] - CX) > 10.2) return 0
    const fall = 0.85 - 0.35 * Math.max(0, Math.min(1, p[2] / L(28)))
    return m[1] > 0.4 ? fall : m[2] > 0.5 ? 0.1 : fall * 0.45
  }
  return [
    { part: stone, material: { ...finish('centenary-stone', 0xeadfca), floodlight: light } },
    { part: trim, material: { ...finish('centenary-trim', 0xf8f0e1), floodlight: light } },
    { part: roof, material: finish('centenary-slate', 0x929a9c) },
    { part: win, material: PALETTE.window },
    { part: oak, material: finish('dark-oak', 0x6e594b) },
    { part: lamp, material: finish('verdigris', 0x5f7f76) },
  ]
}

if (import.meta.main) await writePair('wsnc-centenary-church', 'Centenary United Methodist Church', build, { bearing: -8.35, height: L(31.3), replaces: ['way/601145562'] })
