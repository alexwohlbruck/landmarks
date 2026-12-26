/**
 * Calvary Moravian Church, Holly Avenue, Winston-Salem: procedural, CC0-1.0.
 * bun generators/wsnc-calvary-moravian-church.ts  (writes the low and detail GLBs)
 *
 * Map frame: x east, y north, z up, metres, turned to bearing -9, the axis of
 * OSM way/674348728. The nave and the wing across its south end are one
 * building, so one model. Elevation 0.
 *
 * Measured, lidar: USGS_LPC_NC_Phase4_Forsyth_2017_LAS_2019 (flown 2017), read
 * in this frame at 0.5 m; L() takes metres above its 272.00 m. y = 0 is L 2.6,
 * the ground at the south-east corner; the north and west sides stand at
 * about 7.6. Ridge 25.5, eaves 16.45, wing ridge 23.1, tower stages 27.1 and
 * 33.25, five dormers on each slope (y -2.5 to 16.5, 4.75 m apart).
 * The lidar lies 0.7 m south of the OSM outline, so the anchor (the outline's
 * centroid) is moved by that much and the walls keep the lidar.
 *
 * Measured, photo a, its camera solved on lidar points: the east side's
 * windows, string course, coved frieze and quoins, the gable, the door, and
 * the clock tower's stages, pediments, clocks, dome and finial.
 *
 * Photo (evidence):
 *  a https://commons.wikimedia.org/wiki/File:Calvary_Moravian_Church,_Winston-Salem,_NC_(49030994656).jpg,
 *    Warren LeMay, CC0, 2019-10-11: the whole east side
 * Plan and roofs: NC OneMap state orthophotos (free and unrestricted use).
 * Look-only: none.
 *
 * Estimated: the nave's west side mirrors the east (its dormers are in the
 * lidar); the tower's west and north faces repeat the two the photo shows.
 * Doubts: photo a is the only open photo. The north front on Holly Avenue,
 * the wing's north, south and west walls and the small west end have openings
 * in reality and are plain here.
 * Left out: downpipes, air conditioners, the fence, glazing bars.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, type Face, flatShape, extrudeShape, archShape, archBand, arc, lathe } from './sea-tacoma-union-station'
import { box, quadO } from './nash-tennessee-state-capitol'
import { prismX, prismY, roofX } from './ral-holy-name-of-jesus-cathedral'
import { solid, bar, sash, writePair } from './wsnc-home-moravian-church'

const L = (l: number) => l - 2.6
const XC = 6.6, HW = 9.3, YS = -19.1, YN = 22.55 // the nave
const YW = -11.25, HG = 6.6 // the wing and its east gable
const EAVE = L(16.45), RIDGE = L(25.5)

function build(detail: boolean) {
  const brick = new Part(), slate = new Part(), stone = new Part(), trim = new Part(), win = new Part(), green = new Part()
  const W = (x: number, y = 0): Face => ({ o: [x, y, 0], n: [-1, 0] })
  const E = (x: number, y = 0): Face => ({ o: [x, y, 0], n: [1, 0] })
  const N = (x: number, y: number): Face => ({ o: [x, y, 0], n: [0, 1] })
  const S = (x: number, y: number): Face => ({ o: [x, y, 0], n: [0, -1] })

  /** The coved pale frieze under an eave: a (out, z) section run along a wall. */
  const cove = (u: (d: number, z: number) => XY): XY[] => [u(-0.05, L(14.75)), u(0.12, L(14.75)), u(0.2, L(15.4)), u(0.45, L(15.85)), u(0.85, L(16.05)), u(0.85, L(16.4)), u(-0.05, L(16.4))]
  /** Stone quoins at a wall's end: a strip with toothed inner edge. `dir` is the way in along s. */
  const quoin = (f: Face, s: number, dir: number, top = 14.8) => {
    const q = (w: number, a: number, b: number) => extrudeShape(stone, f, bar(Math.min(s, s + dir * w), L(a), Math.max(s, s + dir * w), L(b)), 0, 0.06, detail)
    if (!detail) { q(1.1, 7.75, top); return }
    q(0.9, 7.75, top)
    for (let z = 7.95; z < top - 0.3; z += 0.72) extrudeShape(stone, f, bar(Math.min(s + dir * 0.9, s + dir * 1.2), L(z), Math.max(s + dir * 0.9, s + dir * 1.2), L(z + 0.36)), 0, 0.06)
  }
  const string = (f: Face, a: number, b: number) => extrudeShape(stone, f, bar(a, L(7.55), b, L(7.8)), 0, 0.09)
  const arched = (f: Face, s: number, w: number, z0: number, z1: number) => sash(trim, win, f, s, w, L(z0), L(z1), detail, true)
  const flat = (f: Face, s: number, w: number, z0: number, z1: number) => sash(trim, win, f, s, w, L(z0), L(z1), detail)

  /** The nave's stained-glass windows: crossed by level bars only. */
  const stained = (f: Face, s: number, w: number, z0: number, z1: number) => {
    sash(trim, win, f, s, w, L(z0), L(z1), false, true)
    if (!detail) return
    extrudeShape(trim, f, bar(s - w / 2 - 0.2, L(z0 - 0.3), s + w / 2 + 0.2, L(z0 - 0.1)), 0, 0.16)
    for (let i = 1; i < 5; i++) { const z = L(z0 + (i * (z1 - w / 2 - z0)) / 4.35); flatShape(trim, f, bar(s - w / 2, z - 0.045, s + w / 2, z + 0.045), 0.08) }
  }

  // ============================================================ the nave
  const k = (25.5 - 17.35) / 9.1
  const under = (x: number) => L(25.5 - k * Math.abs(x)) - 0.25
  prismY(brick, YS, YN, [[XC - HW, 0], [XC + HW, 0], [XC + HW, L(16.35)], [XC + 9, under(9)], [XC, under(0)], [XC - 9, under(9)], [XC - HW, L(16.35)]])
  const top: XY[] = [[10.35, 16.45], [9.1, 17.35], [0, 25.5], [-9.1, 17.35], [-10.35, 16.45]].map(([x, z]) => [XC + x, L(z)])
  prismY(slate, YS - 0.3, YN + 0.15, [...top, [XC - 10.35, L(16.3)], [XC - 9.1, L(17.1)], [XC, RIDGE - 0.28], [XC + 9.1, L(17.1)], [XC + 10.35, L(16.3)]])
  // verge boards on both gable ends
  for (const f of [N(XC, YN), S(XC, YS)]) for (const q of [-1, 1]) extrudeShape(trim, f, [[0, RIDGE - 0.3], [q * 9.1, L(17.05)], [q * 9.1, L(16.6)], [0, RIDGE - 0.75]], 0, 0.22)
  for (const q of [-1, 1]) {
    const X = XC + q * HW
    prismY(stone, YS - 0.2, YN + 0.2, cove((d, z) => [X + q * d, z]))
    const f = q > 0 ? E(X) : W(X)
    for (let i = 0; i < 5; i++) {
      const y = -2.5 + 4.82 * i
      stained(f, y * q, 1.72, 8.95, 14.55)
      if (q > 0) flat(f, y * q, 1.65, 5.35, 7.15)
      // the dormer over it
      const yd = -2.5 + 4.75 * i, xf = XC + q * 9.3, w = 1.65, h = w / 2
      const xb = [Math.min(xf, xf - q * 3.2), Math.max(xf, xf - q * 3.2)]
      prismX(trim, xb[0], xb[1], [[yd - h, L(16.9)], [yd + h, L(16.9)], [yd + h, L(18.75)], [yd, L(19.55)], [yd - h, L(18.75)]])
      roofX(slate, Math.min(xf + q * 0.15, xf - q * 3.3), Math.max(xf + q * 0.15, xf - q * 3.3), yd, h, L(18.85), L(19.7), 0.14, 0.1)
      const df = q > 0 ? E(xf, yd) : W(xf, yd)
      flatShape(win, df, bar(-0.4, L(17.5), 0.4, L(18.7)), 0.05)
      if (detail) flatShape(trim, df, bar(-0.38, L(18.07), 0.38, L(18.14)), 0.08)
    }
    // the string course, stopped where the wing takes over
    const run = q > 0 ? [YW + HG, YN] : [YW + 6.6, YN]
    string(f, Math.min(q * run[0], q * run[1]), Math.max(q * run[0], q * run[1]))
    quoin(f, q * YN, -q)
    if (q > 0) { quoin(f, YS, 1); string(f, YS, YW - HG); flat(f, 20.75, 0.75, 10.6, 14.4) }
  }
  { // the plain gable ends: quoins and string only
    quoin(N(XC, YN), -HW, 1); quoin(N(XC, YN), HW, -1); string(N(XC, YN), -HW, HW)
    quoin(S(XC, YS), HW, -1); string(S(XC, YS), -HW, HW)
  }

  // ============================================================ the wing across the south end, with the east gable
  const wr = 23.1, XE = 17.35, XWW = -25.6
  const kw = (wr - 16.6) / 7.15
  const sec = (o: number, h: number): XY[] => [[YW - h, 0], [YW + h, 0], [YW + h, L(wr - kw * h) - o], [YW, L(wr) - o], [YW - h, L(wr - kw * h) - o]]
  prismX(brick, 10, XE, sec(0.25, HG))
  prismX(brick, XWW, 0, sec(0.25, 6.6))
  roofX(slate, XWW - 0.3, XE + 0.2, YW, 7.15, L(16.6), L(wr), 0.25, 0.24)
  for (const q of [-1, 1]) {
    const y = YW + q * 6.6
    prismX(stone, XWW - 0.1, XC - HW, cove((d, z) => [y + q * d * 0.9, z]))
    // the gable's returned eaves: the cove turns the corner and stops against the brick
    const p = (d: number, z: number): XY => [XE + d, z]
    prismY(stone, Math.min(y + q * 0.6, y - q * 1.25), Math.max(y + q * 0.6, y - q * 1.25), cove(p))
    const a = Math.min(y + q * 0.75, y - q * 1.45), b = Math.max(y + q * 0.75, y - q * 1.45)
    prismY(slate, a, b, [[XE, L(16.35)], [XE + 1, L(16.35)], [XE + 1, L(16.5)], [XE, L(17.05)]])
  }
  {
    const f = E(XE, YW)
    // the green copper verge
    for (const q of [-1, 1]) extrudeShape(green, f, [[0, L(wr) - 0.05], [q * 6.75, L(wr - kw * 6.75) - 0.05], [q * 6.75, L(wr - kw * 6.75) - 0.5], [0, L(wr) - 0.5]], 0, 0.28)
    for (const s of [-3.45, 0.05, 3.55]) {
      arched(f, s, 1.62, 8.65, 14.35)
      flatShape(trim, f, bar(s - 0.81, L(10.4), s + 0.81, L(12.2)), 0.1) // white panel between the storeys
    }
    flat(f, 0.05, 1.3, 17.05, 18.75)
    extrudeShape(slate, f, bar(-0.12, L(20.35), 0.12, L(22)), 0, 0.05)
    string(f, -HG, HG); quoin(f, -HG, 1); quoin(f, HG, -1)
    for (const s of [-3.05, 3.9]) flat(f, s, 1.55, 4.55, 6.3)
    // the door under its Moravian hood
    const n = detail ? 12 : 8
    flatShape(trim, f, archShape(0.45, 1.6, L(3.5), L(5.6), n), 0.06)
    solid(trim, f, archBand(0.45, L(5.75), 0.95, 1.2, L(5.55), n), 0, 0.75)
    if (detail) { flatShape(slate, f, bar(0.43, L(3.55), 0.47, L(5.6)), 0.08); box(stone, XE, YW - 0.8, XE + 1.6, YW + 1.7, 0, L(3.5)) }
  }
  string(N((XWW - 2.7) / 2, YW + 6.6), (XWW + 2.7) / 2, -(XWW + 2.7) / 2)
  string(S((XWW - 2.7) / 2, YW - 6.6), (XWW + 2.7) / 2, -(XWW + 2.7) / 2)
  // the lower west end, from the lidar
  prismX(brick, -27.7, XWW, [[YW - 3.6, 0], [YW + 4, 0], [YW + 4, L(15.6)], [YW + 0.2, L(18.95)], [YW - 3.6, L(15.6)]])
  roofX(slate, -28, XWW + 0.2, YW + 0.2, 3.8, L(15.8), L(19.2), 0.3, 0.2)
  box(brick, -2.4, YW + 0.8, -1.4, YW + 1.9, L(21.5), L(24.3), slate) // the wing's chimney (orthophoto)

  // ============================================================ the clock tower
  {
    const cx = 7.4, cy = 19.76
    const sq = (p: Part, h: number, z0: number, z1: number) => box(p, cx - h, cy - h, cx + h, cy + h, L(z0), L(z1), p)
    sq(trim, 2.72, 19.5, 26.55)
    sq(trim, 2.8, 24.35, 24.5)
    // cornice: a sloping bed, then the shelf and two steps
    const ringAt = (h: number, z: number): V3[] => [[cx - h, cy - h, L(z)], [cx + h, cy - h, L(z)], [cx + h, cy + h, L(z)], [cx - h, cy + h, L(z)]]
    const taper = (p: Part, prof: [number, number][], up = true) => { const r = prof.map(([h, z]) => ringAt(h, z)); p.loft(r); p.cap(r[0], false); if (up) p.cap(r[r.length - 1], true) }
    taper(trim, [[2.72, 26.35], [2.95, 26.65], [3.1, 26.8], [3.1, 27.0]])
    taper(slate, [[3.12, 26.98], [3.12, 27.06], [2.6, 27.16]])
    sq(trim, 2.5, 27.1, 27.35); sq(trim, 2.28, 27.3, 27.6)
    // the clock stage, recessed between paired pilasters
    sq(trim, 1.92, 27.5, 31.3)
    sq(trim, 2.15, 31.0, 31.55)
    taper(trim, [[2.15, 31.5], [2.42, 31.62], [2.42, 31.78]])
    sq(trim, 2.13, 31.7, 33.15); taper(trim, [[2.13, 33.0], [2.3, 33.12], [2.3, 33.25]])
    if (detail) for (let i = -8; i <= 8; i++) for (const f of [E(cx + 2.85, cy), W(cx - 2.85, cy), N(cx, cy + 2.85), S(cx, cy - 2.85)]) solid(trim, f, bar(i * 0.34 - 0.08, L(26.5), i * 0.34 + 0.08, L(26.68)), 0, 0.16)
    for (const f of [E(cx + 1.92, cy), W(cx - 1.92, cy), N(cx, cy + 1.92), S(cx, cy - 1.92)]) {
      for (const q of [-1, 1]) {
        extrudeShape(trim, f, bar(Math.min(q * 1.42, q * 2.06), L(27.6), Math.max(q * 1.42, q * 2.06), L(31.05)), 0, 0.14)
        if (detail) {
          extrudeShape(trim, f, bar(Math.min(q * 0.98, q * 1.25), L(27.6), Math.max(q * 0.98, q * 1.25), L(31.05)), 0, 0.09)
          extrudeShape(trim, f, bar(Math.min(q * 1.36, q * 2.12), L(27.6), Math.max(q * 1.36, q * 2.12), L(27.8)), 0, 0.2)
          extrudeShape(trim, f, bar(Math.min(q * 1.36, q * 2.12), L(30.85), Math.max(q * 1.36, q * 2.12), L(31.05)), 0, 0.2)
        }
      }
      // the pediment, its sloping cornice over a sunk field
      solid(trim, f, [[-2.3, L(31.75)], [2.3, L(31.75)], [0, L(32.75)]], 0.1, 0.32)
      const t = 0.17
      for (const q of [-1, 1]) solid(trim, f, [[q * 2.5, L(31.68)], [q * 2.5, L(31.68) + t], [0, L(32.75) + t], [0, L(32.75)]], 0.1, 0.52)
      // louvred opening with a lattice foot, under the clock
      flatShape(slate, f, bar(-0.72, L(27.75), 0.72, L(29.3)), 0.05)
      flatShape(trim, f, bar(-0.62, L(28.55), 0.62, L(29.2)), 0.07)
      if (detail) for (let i = 0; i < 6; i++) for (const q of [-1, 1]) { const s = -0.6 + i * 0.24; flatShape(trim, f, q > 0 ? [[s - 0.12, L(27.8)], [s - 0.04, L(27.8)], [Math.min(0.7, s + 0.2), L(28.45)], [Math.min(0.62, s + 0.12), L(28.45)]] : [[Math.min(0.62, s + 0.12), L(27.8)], [Math.min(0.7, s + 0.2), L(27.8)], [s - 0.04, L(28.45)], [s - 0.12, L(28.45)]], 0.075) }
      const zc = L(30.15), R = 0.82, c = (r: number) => arc(0, zc, r, 0, 360, detail ? 24 : 14).slice(0, -1)
      extrudeShape(slate, f, c(R), 0, 0.12)
      if (detail) {
        for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, u = Math.cos(a), v = Math.sin(a), h = 0.035; flatShape(trim, f, [[u * 0.52 + v * h, zc + v * 0.52 - u * h], [u * 0.7 + v * h, zc + v * 0.7 - u * h], [u * 0.7 - v * h, zc + v * 0.7 + u * h], [u * 0.52 - v * h, zc + v * 0.52 + u * h]], 0.14) }
        flatShape(stone, f, c(0.42), 0.135)
      } else flatShape(stone, f, c(0.4), 0.14)
      for (const [a, len] of [[62, 0.62], [-68, 0.42]]) { const u = Math.cos(a * Math.PI / 180), v = Math.sin(a * Math.PI / 180), h = 0.04; flatShape(slate, f, [[v * h, zc - u * h], [u * len + v * h, zc + v * len - u * h], [u * len - v * h, zc + v * len + u * h], [-v * h, zc + u * h]], 0.17) }
    }
    // the copper dome and its finial
    const g = detail ? 20 : 12
    lathe(slate, cx, cy, [[1.85, L(33.2)], [1.85, L(33.4)], [1.7, L(33.42)]], g)
    lathe(green, cx, cy, [...arc(0, 0, 1, 0, 82, detail ? 8 : 5).map(([u, v]) => [u * 1.7, L(33.42) + v * 2.15] as [number, number])], g)
    if (detail) for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, p = arc(0, 0, 1, 0, 80, 6); for (let j = 0; j < 6; j++) { const w = 0.035, P = (q: XY, sg: number): V3 => [cx + Math.cos(a) * q[0] * 1.73 - Math.sin(a) * w * sg, cy + Math.sin(a) * q[0] * 1.73 + Math.cos(a) * w * sg, L(33.42) + q[1] * 2.19]; quadO(green, P(p[j], -1), P(p[j], 1), P(p[j + 1], 1), P(p[j + 1], -1), [Math.cos(a), Math.sin(a), 0.6]) } }
    lathe(green, cx, cy, [[0.42, L(35.45)], [0.42, L(35.6)], [0.3, L(35.75)], [0.33, L(35.95)], [0.12, L(36.3)], [0.05, L(36.4)], [0.05, L(36.85)], [0, L(36.9)]], detail ? 10 : 6)
  }

  return [
    { part: brick, material: finish('calvary-brick', 0xb87b65) },
    { part: slate, material: finish('calvary-slate', 0x69727c) },
    { part: stone, material: finish('calvary-stone', 0xe6dcc9) },
    { part: trim, material: finish('calvary-trim', 0xf7f3ec) },
    { part: win, material: PALETTE.window },
    { part: green, material: finish('verdigris', 0x74ab98) },
  ]
}

if (import.meta.main) await writePair('wsnc-calvary-moravian-church', 'Calvary Moravian Church', build, { bearing: -9, height: L(36.9), replaces: ['way/674348728'] })
