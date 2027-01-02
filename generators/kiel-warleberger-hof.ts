/**
 * Warleberger Hof, Daenische Strasse 19, Kiel (from 1616, rebuilt from 1765): the last of the
 * old town's noble houses, city museum since 1970. Low and detail GLB.
 *
 *   bun generators/kiel-warleberger-hof.ts
 *
 * Sources: LoD2, DGM1 and DOP20 (GeoBasis-DE/LVermGeo SH, CC BY 4.0); OSM
 * way/217359980 (ODbL); Wikimedia Commons:
 *   "Warleberger Hof, Kiel-Altstadt - 01.jpg", "... - 02.jpg", DYVER, CC BY-SA 4.0 (street corner, 2021)
 *   Ruediger Stehn, CC BY-SA 2.0 (2017): "Warleberger Hof (02) (33036574632).jpg" (half-timbered rear gable),
 *   "(03) (34067297620)" (front), "(05) (34615325535)" and "(06) (34737526171)" (portal, lettering),
 *   "(12) (34482108614)" (coat of arms)
 *   "Warleberger Hof Rueckseite Kiel2008.jpg", "Warleberger Hof Eingang Kiel2008.jpg", VollwertBIT, CC BY-SA 3.0
 *   "Kiel Stadtmuseum 2015a.jpg", Holger.Ellgaard, CC BY-SA 4.0 (roof dormer)
 *   "Alte Feuerwache 2.jpg", Michael Brandtner, CC BY 4.0
 *
 * Measured from LoD2: plan with its slanting front, eaves, ridge, front hip, rear half-hip, the
 * lower wing and the well between the roofs. Measured on the solved photos (about +-0.15 m):
 * windows, timbers of the rear gable, portal, cornice, lettering, cellar openings.
 * Estimated: depths, the dormer's size, the box near the ridge.
 * Inferred: the north-east yard side shows in no photo; its windows are invented on the pattern
 * of the other sides. The wing's outer side stands against the neighbour and is left blank.
 *
 * Features: hipped tile roof with a half-hip behind, broad moulded cornice, white casements in
 * dark frames, rococo portal with cartouche and flame urns, STADTMUSEUM in iron letters,
 * half-timbered rear gable with brick panels, zinc dormer, coat of arms, cellar hatch.
 * Left out: the red escape cage put round the dormer about 2020, banners, flag, ramp and
 * bollards; the relieving arches over the lower front windows, which lie flush in the brick.
 * Night: lit windows; no source shows a floodlight.
 *
 * Frame: y from the street to the yard, bearing 329.5, anchor 10.14109 E 54.32439 N.
 */
import { lettering } from './block-letters'
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type Face, type Hole, type P2, arch, bar, box, circle, finishModel, ngon, plate, pt, rect, triangulate, wall } from './kiel-nikolaikirche'
import { from, rod, sash } from './kiel-schloss'

const B = 0.8 // the model's y = 0 in LoD2 heights
const FOOT = B, EAVE = 11.5
const PA: P2 = [-8.04, -11.28], PB: P2 = [-8.05, 11.38], PC: P2 = [5.45, 11.38], PD: P2 = [5.5, -1.66], PE: P2 = [8.76, -1.66], PF: P2 = [8.88, -8.37]
const RX = -1.3, RZ = 16.7, KW = (RZ - EAVE) / (RX + 8.05), KE = 0.77

function build(detail: boolean) {
  const brick = new Part(), tile = new Part(), stone = new Part(), dark = new Part(), white = new Part(), glass = new Part()
  /** A roof plane through its corners, any outline. */
  const plane = (p: Part, r: V3[], up = true) => {
    const at = (q: P2) => r.find((v) => Math.abs(v[0] - q[0]) < 1e-9 && Math.abs(v[1] - q[1]) < 1e-9)!
    for (const [a, b, c] of triangulate(r.map(([x, y]) => [x, y] as P2))) { const [i, j, k] = [at(a), at(b), at(c)]; if (up) p.tri(i, j, k); else p.tri(i, k, j) }
  }
  const FR = from(PA, PF), SW = from(PB, PA), RE = from(PC, PB), YD = from(PD, PC), WR = from(PE, PD), PW = from(PF, PE)
  const LF = Math.hypot(PF[0] - PA[0], PF[1] - PA[1]), LS = PB[1] - PA[1], LR = PC[0] - PB[0], LY = PC[1] - PD[1]

  // ---- windows: white casements in a dark outer frame
  const win = (f: Face, s: number, w: number, z0: number, z1: number, rows: number | [number, number] = 2, split = 0.5): Hole => {
    if (!detail) return sash({ frame: white, glass, detail, side: brick }, f, s, w, z0, z1, 2, 0.08, split)
    const [lo, hi] = typeof rows === 'number' ? [rows, rows] : rows, e = 0.065
    const h = sash({ frame: white, glass, detail, side: dark }, f, s, w - 2 * e, z0 + e, z1 - e, 1, 0.11, split)
    for (const [n, k] of [[lo, 0], [hi, 2]]) for (let i = 1; i < n; i++) for (const q of [0, 1]) { // glazing bars, unlike above and below
      const r = h.holes![k + q].ring, z = r[0][1] + ((r[2][1] - r[0][1]) * i) / n
      for (const [a, da, b, db] of [[z - 0.017, -0.12, z + 0.017, -0.12], [z + 0.017, -0.12, z + 0.017, -0.18], [z - 0.017, -0.18, z - 0.017, -0.12]])
        white.quad(pt(f, r[0][0], a, da), pt(f, r[1][0], a, da), pt(f, r[1][0], b, db), pt(f, r[0][0], b, db))
    }
    h.depth = 0.065
    box(dark, f, s - w / 2 - 0.03, s + w / 2 + 0.03, z0 - 0.07, z0, 0.07, 0) // sill board
    return { ring: rect(s - w / 2, s + w / 2, z0, z1), depth: 0.045, side: brick, back: dark, holes: [h] }
  }
  const cellar = (s: number, w: number, z0: number, zs: number, back: Part): Hole => ({ ring: arch(s, w / 2, z0, zs, w / 2, detail ? 4 : 2), depth: 0.2, side: brick, back })

  // ---- the street front
  const CP = 10.1, G = 2.42, SPR = 4.8, HW = 0.68 // portal axis, threshold, springing, half width
  { const up = [2.77, 6.45, 10.32, 14.37].map((s) => win(FR, s, 1.28, 7.6, 10.12, [3, 2], 0.56)), low = [2.55, 6.3, 14.3].map((s) => win(FR, s, 1.36, 3.18, 5.52, [3, 2], 0.56))
    wall(brick, FR, rect(0, LF, FOOT, 10.8), [...up, ...low, portal()])
    if (detail) for (const s of [2.55, 6.3, 14.3]) box(dark, FR, s - 0.035, s + 0.035, 5.78, 6.3, 0.07) // iron ties
  }
  function portal(): Hole {
    const c = CP, K = detail ? 7 : 4, wood = brick, zt = 4.5, D = 0.3
    const ring = arch(c, HW, G, SPR, HW, K)
    // the frame: jambs and arch in one, a raised outer edge, plinths and imposts
    const outer = arch(c, HW + 0.36, G, SPR, HW + 0.36, K)
    const edge = (a: P2[], b: P2[], d: number) => { // a band between two arches of as many points, open at the threshold
      for (let i = 1; i < a.length; i++) {
        const j = (i + 1) % a.length
        stone.quad(pt(FR, ...a[i], d), pt(FR, ...a[j], d), pt(FR, ...b[j], d), pt(FR, ...b[i], d))
        stone.quad(pt(FR, ...a[i], -0.02), pt(FR, ...a[j], -0.02), pt(FR, ...a[j], d), pt(FR, ...a[i], d))
        stone.quad(pt(FR, ...b[j], -0.02), pt(FR, ...b[i], -0.02), pt(FR, ...b[i], d), pt(FR, ...b[j], d))
      }
    }
    edge(outer, ring, 0.14)
    if (detail) { edge(arch(c, HW + 0.16, G, SPR, HW + 0.16, K), arch(c, HW + 0.07, G, SPR, HW + 0.07, K), 0.19); edge(arch(c, HW + 0.39, G, SPR, HW + 0.39, K), arch(c, HW + 0.3, G, SPR, HW + 0.3, K), 0.18) }
    for (const i of [-1, 1]) {
      const x = (a: number, b: number): [number, number] => (i > 0 ? [c + a, c + b] : [c - b, c - a])
      box(stone, FR, ...x(HW, HW + 0.43), FOOT, G + 0.42, 0.24)
      if (detail) box(stone, FR, ...x(HW, HW + 0.2), SPR - 0.34, SPR - 0.02, 0.22)
      // flame urns on scrolled brackets
      const [ux, uy] = pt(FR, c + i * (HW + 0.6), 0, 0.13), prof: P2[] = detail ? [[0.02, 4.02], [0.1, 4.12], [0.07, 4.26], [0.16, 4.42], [0.18, 4.5], [0.08, 4.54], [0.17, 4.7], [0.18, 4.8], [0.09, 4.87], [0.12, 4.95], [0.015, 5.12]] : [[0.03, 4.02], [0.17, 4.45], [0.08, 4.54], [0.18, 4.75], [0.02, 5.12]]
      stone.loft(prof.map(([r, z]) => ngon(ux, uy, z, r, detail ? 8 : 5)))
    }
    // the rocaille over the arch
    const h: P2[] = [[0.78, 5.44], [0.86, 5.62], [0.68, 5.74], [0.64, 5.98], [0.47, 6.05], [0.42, 6.27], [0.24, 6.3], [0.15, 6.56], [0, 6.64]]
    plate(stone, FR, [...h.map(([x, z]) => [c + x, z] as P2), ...h.slice(0, -1).reverse().map(([x, z]) => [c - x, z] as P2), [c, 5.6]], 0.12)
    if (detail) {
      plate(stone, FR, Array.from({ length: 12 }, (_, i) => [c + 0.27 * Math.cos((i * Math.PI) / 6), 6.02 + 0.22 * Math.sin((i * Math.PI) / 6)] as P2), 0.19, 0.1)
      for (const i of [-1, 1]) for (const [a, b, w] of [[[0.8, 5.52], [0.62, 5.86], 0.1], [[0.62, 5.8], [0.43, 6.12], 0.1], [[0.44, 6.08], [0.22, 6.38], 0.1], [[0.74, 5.6], [0.3, 5.78], 0.08], [[0.3, 5.78], [0, 5.72], 0.08]] as [P2, P2, number][]) {
        const p: P2 = [c + i * a[0], a[1]], q: P2 = [c + i * b[0], b[1]]; bar(stone, FR, i > 0 ? q : p, i > 0 ? p : q, w, 0.19, 0.1)
      }
      for (const [x, z, r] of [[0.83, 5.56, 0.09], [0.65, 5.88, 0.09], [0.45, 6.18, 0.09]]) for (const i of [-1, 1]) plate(stone, FR, circle(c + i * x, z, r, 8), 0.21, 0.05)
      plate(stone, FR, [[c - 0.12, 6.32], [c + 0.12, 6.32], [c + 0.05, 6.6], [c, 6.72], [c - 0.05, 6.6]], 0.2, 0.05)
      plate(stone, FR, [[c - 0.07, SPR + HW - 0.04], [c + 0.07, SPR + HW - 0.04], [c + 0.1, SPR + HW + 0.3], [c - 0.1, SPR + HW + 0.3]], 0.23, 0.05) // keystone
      // iron letters, held off the wall, with scrolled ends
      const T = 0.235, W = [0.5, 0.48, 0.6, 0.54, 0.48, 0.7, 0.54, 0.5, 0.44, 0.54, 0.7] // cap height, letter widths
      const gap = (2.62 / T - W.reduce((p, q) => p + q)) / 10
      let u0 = c + 0.05 - 1.31
      ;[...'STADTMUSEUM'].forEach((ch, i) => { const o = u0; lettering(dark, ch, 2, 1, (u, v, d) => pt(FR, o + u * T, 6.88 + v * T, 0.02 + d * 0.06)); u0 += (W[i] + gap) * T })
      for (const i of [-1, 1]) { const s = c + 0.05 + i * 1.2; bar(dark, FR, [s, 7.13], [s, 7.44], 0.035, 0.08, 0); bar(dark, FR, [s - 0.13, 7.24], [s + 0.13, 7.24], 0.035, 0.08, 0); plate(dark, FR, circle(s, 7.46, 0.05, 6), 0.08, 0) }
      rod(dark, pt(FR, c + 0.05, 7.42, 0), pt(FR, c - 0.1, 8.3, 2.0), 0.03)
      for (const s of [c - 1.6, c + 1.55]) box(dark, FR, s - 0.17, s + 0.17, 3.5, 3.86, 0.07)
      // door leaves: mouldings and carved ornament
      box(wood, FR, c - 0.035, c + 0.035, G, zt - 0.05, -D + 0.05, -D - 0.02)
      plate(dark, FR, [[c - HW, zt - 0.06], [c + HW, zt - 0.06], [c + HW, zt + 0.05], [c + 0.3, zt + 0.02], [c + 0.16, zt + 0.12], [c - 0.16, zt + 0.12], [c - 0.3, zt + 0.02], [c - HW, zt + 0.05]], -D + 0.1, -D - 0.02)
      for (const i of [-1, 1]) {
        plate(dark, FR, [[c + i * 0.34 - 0.16, 4.2], [c + i * 0.34, 4.0], [c + i * 0.34 + 0.16, 4.2], [c + i * 0.34, 4.28]], -D + 0.035, -D - 0.06)
        plate(dark, FR, [[c + i * 0.34 - 0.17, 2.98], [c + i * 0.34, 2.92], [c + i * 0.34 + 0.17, 2.98], [c + i * 0.34, 3.06]], -D + 0.045, -D - 0.02)
      }
      box(dark, FR, c + 0.06, c + 0.1, 3.3, 3.55, -D + 0.07, -D - 0.02)
      const hub: P2 = [c, zt + 0.12] // the fanlight's petals
      for (const a of [28, 62, 90, 118, 152]) { const t = (a * Math.PI) / 180, k = a === 90 ? 0.78 : Math.abs(a - 90) < 40 ? 0.7 : 0.6; bar(wood, FR, hub, [hub[0] + k * Math.cos(t), hub[1] + k * Math.sin(t)], 0.03, -D + 0.015, -D - 0.06) }
      plate(wood, FR, Array.from({ length: 7 }, (_, i) => [c + 0.14 * Math.cos((i * Math.PI) / 6), zt + 0.1 + 0.14 * Math.sin((i * Math.PI) / 6)] as P2), -D + 0.03, -D - 0.06)
    }
    const g = HW - 0.07, leaf: Hole[] = detail ? [-1, 1].flatMap((i) => [[G + 0.14, 2.86], [3.14, zt - 0.14]].map(([a, b]) => { const s = c + i * 0.34; return { ring: rect(s - 0.23, s + 0.23, a, b), to: rect(s - 0.19, s + 0.19, a + 0.04, b - 0.04), depth: 0.035, side: wood, back: wood } })) : []
    return { ring, depth: D, side: stone, back: wood, holes: [{ ring: arch(c, g, zt + 0.06, SPR, g, K), depth: detail ? 0.07 : 0, side: wood, back: glass }, ...leaf] }
  }

  // ---- the side on the lane
  { const up = [3, 6.6, 9.13, 12.93, 15.75, 18.5].map((s) => win(SW, s, 1.42, 7.83, 10.15)), low = [6.77, 9.27, 12.93, 15.85, 18.6].map((s) => win(SW, s, 1.4, 2.95, 5.45))
    const vent = [7.4, 10.6, 16.9].map((s) => cellar(s, 1.2, s > 15 ? 1.5 : 1.35, s > 15 ? 1.68 : 1.6, white))
    wall(brick, SW, rect(0, LS, FOOT, 10.8), [...up, ...low, ...vent])
    for (const s of detail ? [7.4, 10.6, 16.9] : []) for (const k of [-0.2, 0.2]) box(dark, SW, s + k - 0.02, s + k + 0.02, s > 15 ? 1.5 : 1.35, 1.98, -0.12, -0.22)
    // cellar hatch: sloping boards between brick cheeks
    const q = (s: number, d: number, z: number): V3 => pt(SW, s, z, d)
    for (const [a, b, m, u] of [[2.05, 2.3, brick, 0.1], [3.35, 3.6, brick, 0.1], [2.3, 3.35, dark, 0]] as [number, number, Part, number][]) {
      m.quad(q(a, 1.35, 1.5 + u), q(b, 1.35, 1.5 + u), q(b, 0, 2.15 + u), q(a, 0, 2.15 + u))
      brick.quad(q(a, 1.35, FOOT), q(b, 1.35, FOOT), q(b, 1.35, 1.5 + u), q(a, 1.35, 1.5 + u))
      if (u) { brick.quad(q(b, 1.35, FOOT), q(b, 0, FOOT), q(b, 0, 2.15 + u), q(b, 1.35, 1.5 + u)); brick.quad(q(a, 0, FOOT), q(a, 1.35, FOOT), q(a, 1.35, 1.5 + u), q(a, 0, 2.15 + u)) }
    }
    // the arms: shield, helmet and plumes over a tablet
    const s = 20.75, k = detail ? 8 : 5
    plate(stone, SW, [[s - 0.4, 9.0], [s - 0.36, 8.35], [s, 8.02], [s + 0.36, 8.35], [s + 0.4, 9.0], [s, 9.1]], 0.1)
    plate(stone, SW, circle(s, 9.36, 0.2, k), 0.18); box(stone, SW, s - 0.66, s + 0.66, 7.28, 7.76, 0.08)
    for (const [x, z] of [[-0.28, 9.72], [0, 9.88], [0.28, 9.72]]) plate(stone, SW, circle(s + x, z, 0.19, k), 0.13)
    if (detail) { bar(stone, SW, [s, 9.4], [s - 0.25, 9.68], 0.14, 0.12, 0); bar(stone, SW, [s, 9.4], [s + 0.25, 9.68], 0.14, 0.12, 0); box(stone, SW, s - 0.08, s + 0.08, 9.4, 9.8, 0.12)
      for (const z of [8.38, 8.58, 8.78]) plate(stone, SW, [[s - 0.24, z], [s - 0.17, z - 0.09], [s - 0.1, z], [s - 0.17, z + 0.09]], 0.14, 0.08)
      for (const z of [8.5, 8.72]) box(stone, SW, s + 0.06, s + 0.32, z, z + 0.09, 0.14, 0.08) } }

  // ---- the rear gable: brick panels between oak timbers
  const top = (s: number) => Math.min(13.3, EAVE + KE * s, EAVE + KE * (LR - s))
  const HE = (13.4 - EAVE) / KE // the half-hip's eave starts this far from each corner
  { const w = (a: number, b: number, z0: number, z1: number) => win(RE, (a + b) / 2, b - a, z0, z1)
    const holes = [w(1.42, 2.75, 3.23, 5.76), w(3.57, 4.85, 3.23, 5.76), w(7.21, 8.47, 3.23, 5.76), w(9.36, 10.6, 3.23, 5.76),
      w(1.61, 2.95, 7.88, 10.29), w(3.64, 4.9, 7.88, 10.29), w(7.32, 8.6, 7.88, 10.29), w(9.45, 10.67, 7.88, 10.29)]
    for (const [a, b] of [[5.2, 6.02], [6.35, 7.15], [7.5, 8.28], [8.65, 9.42]]) holes.push(w(a, b, 11.84, 12.92))
    for (const [a, b] of [[3.93, 4.5], [10.0, 10.5]]) holes.push({ ring: rect(a, b, 1.27, 1.93), depth: 0.12, side: brick, back: stone })
    wall(brick, RE, [[0, FOOT], [LR, FOOT], [LR, EAVE], [LR - HE, 13.4], [HE, 13.4], [0, EAVE]], holes)
    const D = 0.07, t = (s0: number, s1: number, z0: number, z1: number) => box(dark, RE, s0, s1, z0, z1, D, s0 < 0 || s1 > LR ? -0.2 : -0.02)
    for (const z of [2.68, 6.78, 10.75]) t(-0.065, z > 10 ? LR - 0.09 : LR + 0.065, z - 0.12, z + 0.12)
    for (const s of [0.95, 3.18, 5.5, 6.8, 8.87, 11.08]) t(s - 0.1, s + 0.1, 2.8, 6.66)
    for (const s of [1.05, 3.27, 5.19, 6.87, 8.99, 11.17]) t(s - 0.1, s + 0.1, 6.9, 10.63)
    for (const [a, b] of [[-0.065, 0.2], [LR - 0.22, LR + 0.065]]) for (const [z0, z1] of [[2.8, 6.66], [6.9, 10.63]]) t(a, b, z0, z1)
    for (const s of [1.32, 2.6, 3.85, 4.98, 6.19, 7.33, 8.47, 9.62, 10.8, 11.97]) { // attic posts, cut to the roof's slope
      const a = s - 0.08, b = s + 0.08
      plate(dark, RE, [[a, 10.87], [b, 10.87], [b, top(b) - 0.05], [a, top(a) - 0.05]], D, -0.02)
    }
    for (const [a, b, z] of [[2.68, 3.77, 12], [3.93, 4.9, 12], [9.7, 10.72, 12], [5.06, 6.11, 11.7], [6.27, 7.25, 11.7], [7.41, 8.39, 11.7], [8.55, 9.54, 11.7], [0.2, 0.95, 9.83], [0.2, 0.95, 8.92], [0.2, 0.95, 7.92], [0.2, 0.85, 5.55], [0.2, 0.85, 4.37], [5.29, 6.77, 9.48], [5.29, 6.77, 8.1]]) t(a, b, z - 0.07, z + 0.07)
    for (const [a, b] of [[[5.35, 6.95], [6.75, 9.25]], [[0.2, 7.78], [0.9, 6.95]], [[12.85, 6.95], [13.35, 7.66]]] as [P2, P2][]) bar(dark, RE, a, b, 0.17, D - 0.01, -0.02)
  }

  // ---- yard side (windows invented), wing
  wall(brick, YD, rect(0, LY, FOOT, EAVE - 0.05), [2.4, 6.6, 10.6].flatMap((s) => [win(YD, s, 1.35, 7.83, 10.15), win(YD, s, 1.35, 3.1, 5.5)]))
  wall(brick, PW, rect(0, Math.hypot(PE[0] - PF[0], PE[1] - PF[1]), FOOT, EAVE - 0.05))

  // ---- cornice along lane and street
  const nS: P2 = [-1, 0], nF: P2 = [FR.n[0], FR.n[1]]
  /** The corner A, or an end of the two sides, moved out by d. */
  const out = (d: number): P2[] => { const k = d / (1 + nS[0] * nF[0] + nS[1] * nF[1]); return [[PB[0] - d, PB[1] + 0.16], [PA[0] + k * (nS[0] + nF[0]), PA[1] + k * (nS[1] + nF[1])], [PF[0] + d * nF[0], PF[1] + d * nF[1]]] }
  const sweep = (p: Part, r: P2[]) => { // a closed profile, counter-clockwise with out to the right
    const at = r.map(([d, z]) => out(d).map(([x, y]) => [x, y, z] as V3))
    r.forEach((_, i) => { const a = at[i], b = at[(i + 1) % r.length]; for (const k of [0, 1]) p.quad(a[k], a[k + 1], b[k + 1], b[k]) })
    for (const [a, b, c] of triangulate(r)) { const v = (q: P2, k: number): V3 => at[r.findIndex((e) => e[0] === q[0] && e[1] === q[1])][k]; p.tri(v(a, 0), v(b, 0), v(c, 0)); p.tri(v(a, 2), v(c, 2), v(b, 2)) }
  }
  sweep(stone, detail ? [[-0.1, 10.64], [0.07, 10.64], [0.09, 10.78], [0.16, 10.86], [0.3, 10.95], [0.44, 11.08], [0.46, 11.2], [-0.1, 11.3]] : [[-0.1, 10.64], [0.07, 10.64], [0.46, 11.08], [0.46, 11.2], [-0.1, 11.3]])
  sweep(dark, [[0.4, 11.16], [0.6, 11.16], [0.6, 11.3], [0.4, 11.3]])

  // ---- roof
  const BK = PB[1] + 0.32, CR = 14.2 // the verge behind; the level crest between front and well
  const uf: P2 = [FR.u[0], FR.u[1]], yc = (x: number) => PA[1] + ((CR - EAVE) / 1.3 + uf[1] * (x - PA[0])) / uf[0]
  const ez = (x: number) => RZ - KE * (x - RX), xE = RX + (RZ - 13.4) / KE, xW = PB[0] + (13.4 - EAVE) / KW
  const y0 = PA[1] + ((RZ - EAVE) / 1.3 + uf[1] * (RX - PA[0])) / uf[0], x1 = RX + (RZ - CR) / KE, XQ = 3.2, XI = 5.65, zq = ez(XQ)
  const R0: V3 = [RX, y0, RZ], R1: V3 = [RX, 9.75, RZ], P1: V3 = [x1, yc(x1), CR], W0: V3 = [XI, yc(XI), CR], Q0: V3 = [XQ, yc(XQ), zq], Q1: V3 = [XQ, PD[1], zq]
  const HL: V3 = [xW, BK, 13.4], HR: V3 = [xE, BK, 13.4], A: V3 = [...PA, EAVE], F: V3 = [...PF, EAVE], EE: V3 = [...PE, EAVE], WQ: V3 = [XI, PD[1], CR]
  const BW: V3 = [PB[0], BK, EAVE], DE: V3 = [PD[0], PD[1], ez(PD[0])], CE: V3 = [PD[0], BK, ez(PD[0])]
  plane(tile, [A, R0, R1, HL, BW]); plane(tile, [A, F, W0, P1, R0]); plane(tile, [R0, P1, Q0, Q1, DE, CE, HR, R1]); plane(tile, [HL, R1, HR]); plane(tile, [F, EE, WQ, W0])
  // the well between the front and the wing, lined with sheet metal
  const I0: V3 = [XI, W0[1], zq], I1: V3 = [XI, PD[1], zq]
  plane(stone, [Q0, I0, I1, Q1]); stone.tri(P1, Q0, I0); stone.tri(P1, I0, W0); stone.quad(I1, I0, W0, WQ)
  // the wing's end towards the yard and the little gable beside it
  { const s = (x: number) => PE[0] - x
    wall(brick, WR, [[0, FOOT], [s(PD[0]), FOOT], [s(PD[0]), ez(PD[0])], [s(XQ), zq], [s(XI), zq], [s(XI), CR], [0, EAVE]], []) }
  // eaves: the last courses flatter, over the gutters
  const eave = (a: V3, b: V3, ao: V3, bo: V3, t: number) => {
    const lo = (v: V3, k: number): V3 => [v[0], v[1], v[2] - k]
    tile.quad(ao, bo, b, a); dark.quad(lo(ao, t), lo(bo, t), bo, ao)
    dark.quad(lo(a, 0.3), lo(b, 0.3), lo(bo, t), lo(ao, t))
    dark.quad(lo(a, 0.3), lo(ao, t), ao, a); dark.quad(lo(bo, t), lo(b, 0.3), b, bo)
  }
  { const o = out(0.52), z = 11.31
    eave(BW, A, [o[0][0], BK, z], [...o[1], z], 0.1)
    const f2: P2 = [PF[0] + 0.3 + 0.52 * nF[0], PF[1] + 0.3 * (uf[1] / uf[0]) + 0.52 * nF[1]]
    eave(A, F, [...o[1], z], [...f2, z], 0.1); eave(F, EE, [...f2, z], [PE[0] + 0.3, PE[1], z], 0.12)
    eave(DE, CE, [PD[0] + 0.4, PD[1], 11.2], [PD[0] + 0.4, BK, 11.2], 0.14) }
  // dark verge boards and the half-hip's gutter
  { const board = (a: V3, b: V3) => {
      const l = (v: V3, k = 0.26): V3 => [v[0], v[1], v[2] - k], i = (v: V3): V3 => [v[0], PB[1] - 0.02, v[2] - 0.26]
      dark.quad(l(a), l(b), b, a); dark.quad(i(a), i(b), l(b), l(a))
    }
    board(CE, HR); board(HR, HL); board(HL, BW)
    const f: Face = { ...RE, o: [PC[0], BK, 0] }
    box(dark, f, PC[0] - xE - 0.05, PC[0] - xW + 0.05, 13.24, 13.38, 0.13, 0) }
  if (detail) for (const [a, b] of [[R0, R1], [A, R0], [HL, R1], [HR, R1], [P1, R0], [P1, W0], [W0, F]]) rod(tile, a, b, 0.1)

  // ---- the zinc dormer over the lane
  { const dormerSash = () => sash({ frame: white, glass, detail: false, side: stone }, SW, 12.75, 1.1, 11.98, 13.12, 2, 0.08)
    const s = 12.75, w = 0.85, d = -0.45, e = 13.15, a = 14.25, z0 = 11.6, o = 0.22, f = d + 0.35
    wall(stone, SW, [[s - w, z0], [s + w, z0], [s + w, e], [s, a], [s - w, e]], [dormerSash()], d)
    for (const i of [-1, 1]) {
      const c = (z: number, q: number) => pt(SW, s + i * w, z, q)
      if (i > 0) stone.quad(c(z0, d), c(z0, -2.4), c(e, -2.4), c(e, d)); else stone.quad(c(z0, -2.4), c(z0, d), c(e, d), c(e, -2.4))
      const m = (a - e) / w, r: V3[] = [pt(SW, s + i * (w + o), e - m * o + 0.1, f), pt(SW, s, a + 0.1, f), pt(SW, s, a + 0.1, -3.9), pt(SW, s + i * (w + o), e - m * o + 0.1, -3.9)]
      const q = i > 0 ? [...r].reverse() : r, low = q.map(([x, y, z]) => [x, y, z - 0.1] as V3)
      const up = (v: V3[]) => { const [p0, p1, p2] = v; return (p1[0] - p0[0]) * (p2[1] - p0[1]) - (p1[1] - p0[1]) * (p2[0] - p0[0]) > 0 }
      const Q = up(q) ? q : [...q].reverse(), Lw = up(q) ? low : [...low].reverse()
      stone.quad(Q[0], Q[1], Q[2], Q[3]); stone.quad(Lw[3], Lw[2], Lw[1], Lw[0])
      Q.forEach((v, k) => { const n = (k + 1) % 4; stone.quad(Lw[k], Lw[n], Q[n], v) })
      if (detail) for (const t of [-0.6, -1.2, -1.8, -2.4]) rod(stone, pt(SW, s + i * (w + o), e - m * o + 0.12, t), pt(SW, s, a + 0.12, t), 0.03) // standing seams
    } }
  // a pale box near the ridge on the yard side
  { const y = 5.4, x0 = -0.85, x2 = 0.55, z = ez(x0) + 0.12, r = (k: number, q: number): V3 => [k, y + q, 0]
    const c = [r(x0, -0.6), r(x2, -0.6), r(x2, 0.6), r(x0, 0.6)]
    stone.loft([c.map(([x, v]) => [x, v, ez(x) - 0.2] as V3), c.map(([x, v]) => [x, v, z - 0.35 * (x - x0)] as V3)]); stone.cap(c.map(([x, v]) => [x, v, z - 0.35 * (x - x0)] as V3), true) }

  // ---- downpipes
  if (detail) for (const [f, s, z, d] of [[SW, 0.35, 1.05, 0.5], [SW, LS - 0.75, 1.9, 0.5], [FR, LF - 0.3, 2.2, 0.5], [YD, LY - 0.3, 1.2, 0.35]] as [Face, number, number, number][]) {
    rod(stone, pt(f, s, z, 0.11), pt(f, s, 10.55, 0.11), 0.055); rod(stone, pt(f, s, 10.52, 0.11), pt(f, s, 11.2, d), 0.05)
  }

  const parts = [
    { part: brick, material: finish('warleberg-brick', 0xb96a4c) },
    { part: tile, material: finish('warleberg-tile', 0xcf6d4c) },
    { part: stone, material: finish('warleberg-stone', 0xb5b0a4) },
    { part: dark, material: finish('warleberg-oak', 0x453d38) },
    { part: white, material: finish('warleberg-white', 0xe3e2dc) },
    { part: glass, material: PALETTE.window },
  ]
  for (const { part } of parts) for (let i = 1; i < part.pos.length; i += 3) part.pos[i] -= B
  finishModel('kiel-warleberger-hof', detail, parts, detail ? 40_000 : 6_500, detail ? 1_490_000 : 245_000)
}

if (import.meta.main) { build(false); build(true) }
