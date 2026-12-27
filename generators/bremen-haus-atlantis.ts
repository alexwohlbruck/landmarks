/**
 * Haus Atlantis, Bremen (53.0747485, 8.8054009; OSM ways 164333535 and
 * 164333534, Q1589900), Boettcherstrasse 2.
 *
 * Built by Bernhard Hoetger (1874-1949) in 1931, its street front burnt in 1944.
 * On Martinistrasse two brick gables, pointed oriels and a corner arcade on a
 * round pier; behind them a glazed stair tower and a hall under a glass vault;
 * a glazed bridge crosses the way to the Robinson-Crusoe-Haus. The wall to the
 * lane is Ewald Matare's: brick laid as a sun, with square lanterns.
 *
 * COPYRIGHT STATUS: Hoetger's work is free since 2020. Ewald Matare died in
 * March 1965, so his wall is protected until the end of 2035. (The tablet on the
 * wall calls it his last work and gives the year 1966, that of its building.)
 * It stands permanently in a public place, and this is a simplified rendering
 * from photographs: the rings, a few rays and zigzags and the lanterns, not his
 * brick pattern. The CC0 of this file covers our modelling, not his design.
 *
 * Frame: the shared plan of the four houses, metres east (E) and north (N) of
 * 53.0750, 8.8057 (see bremen-modersohn-haus.ts, whose kit this uses). z = 0 is
 * the lowest drawn ground, the street is at 0.3.
 * Anchor E -20, N -28; bearing 142.6.
 * Seams: 0.65 m back from the line it shares with the Haus des Glockenspiels
 * (E -7.9 N -12.3 - E -0.1 N -23.4), from the hotel round its back (way
 * 24731669) and, for the bridge, from the Robinson-Crusoe-Haus.
 *
 * Measured
 *   Plan: OSM (c) OpenStreetMap contributors, ODbL.
 *   Eaves, ridges and flat roofs: LoD2 building model; roof layout: DOP20
 *     orthophoto 2023; both Landesamt GeoInformation Bremen, CC BY 4.0.
 *     https://gdi2.geo.bremen.de/inspire/download/LoD/data/LOD2_CITYGML_HB.zip
 *     https://geodienste.bremen.de/wms_dop20_2023
 *   Martinistrasse: read off a photo through a plane homography, heights
 *     scaled to the two gable ridges of LoD2.
 *   The street wall: rings, lanterns, glass bricks and vents through a camera
 *     fitted to its corners in one photo and checked in two others.
 * Estimated: relief depths, the curve of the vault, the size of the bridge
 *   windows, the arcade's inside.
 * Invented: the windows on the side to the way (photos show it only at a
 *   grazing angle), the seam wall. The back walls to the hotel stand hidden.
 * Simplified: the brick patterns, the corbels and carving of the oriels, plain
 *   letters for the gilt Gothic ones; tiles share the brick colour and the
 *   copper drums the dark one (six materials).
 * The lanterns are a second window colour, so that they show by day and glow at
 * night.
 * Low model: flat windows, coarser rings, no zigzags or letters.
 *
 * Photos, https://commons.wikimedia.org/wiki/File:<title>
 *   Boettcherstrasse01.jpg - Jürgen Howaldt, CC BY-SA 2.0 de
 *   Boettcherstrasse06.jpg - Jürgen Howaldt, CC BY-SA 2.0 de
 *   Boettcherstrasse06a.jpg - Jürgen Howaldt, CC BY-SA 2.0 de
 *   Boettcherstrasse07.jpg - Jürgen Howaldt, CC BY-SA 2.0 de
 *   HB Böttcherstraße Atlantis 1.jpg - ZornigeAmeise2017, CC BY-SA 4.0
 *   HB Böttcherstraße Atlantis 2.jpg - ZornigeAmeise2017, CC BY-SA 4.0
 *   Northern wall of Atlantis House (1).jpg - Vasyatka1, CC BY-SA 4.0
 *   Haus Atlantis, Fassade Böttcherstraße LfD1498.jpg - Godewind, CC BY-SA 4.0
 *   Bremen, Böttcherstraße, das Restaurant "L´Oliva".JPG - Dguendel, CC BY 4.0
 *   Corner of Atlantis House at intersection of Martinistraße and Böttcherstraße in Bremen (1).jpg - Vasyatka1, CC BY-SA 4.0
 *   St. Martini & Neanderhaus LfD0875.jpg - Godewind, CC BY-SA 4.0
 *   View of Böttcherstraße in Bremen (01).jpg - Vasyatka1, CC BY-SA 4.0
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish, windowVariant } from './palette'
import { type Cut, type Face, type XY, band, bar, box, disc, ext, facing, lathe, plane, plate, post, rect, relief, rim, strip } from './bremen-liebfrauenkirche'
import { BRICK, type Wall, arc, chain, deck, kerb, pt, wall, write } from './bremen-modersohn-haus'
import { lights } from './bremen-roselius-haus'
import { LETTERS } from './bremen-haus-des-glockenspiels'

type Mats = { brick: Part; stone: Part; dark: Part; white: Part; win: Part; lamp: Part }
const O: XY = [-41.07, -30.67], A0: XY = [-7.65, -13.79], K: XY = [-17.0, -20.95], C: XY = [-24.12, -24.86], P0: XY = [-25.92, -22.26] // corner on Martinistrasse; the street wall from the seam over its bend to the corner with the wing; the wing's corner
const eF: XY = [0.533, -0.846], eL: XY = [0.875, 0.485] // along Martinistrasse, along the way behind it
const ab = (a: number, b: number): XY => [O[0] + a * eF[0] + b * eL[0], O[1] + a * eF[1] + b * eL[1]]
const ba = ([x, y]: XY): XY => { const dx = x - O[0], dy = y - O[1], q = eF[0] * eL[1] - eF[1] * eL[0]; return [(dx * eL[1] - dy * eL[0]) / q, (eF[0] * dy - eF[1] * dx) / q] }
const h = (z: number) => 0.3 + (z - 0.3) * 1.128 // heights read off the front photo, scaled to the ridges of LoD2
const ZL = 21.2, ZH = 24.1, ZE = 15.4, ZA = 20.97, ZR = 22.85, ZV = 14.85 // hall wall, high wall, eaves on the lane, the two gable tops, valley
const AL = 3.19, AR = 10.27, AV = 6.35, W = 13.8, SL = (ZA - ZE) / AL, AM = (ZR - ZE) / SL, BM = 5.4, SM = (ZR - ZV) / BM

export function build(D: boolean): Mats {
  const M: Mats = { brick: new Part(), stone: new Part(), dark: new Part(), white: new Part(), win: new Part(), lamp: new Part() }
  const { brick, stone, dark, white, win, lamp } = M, KW = { stone, dark: white, win, D }
  const lerp = (a: XY, b: XY, t: number): XY => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
  // n lights side by side with white sashes and bars
  const sash = (f: Face, u0: number, u1: number, z0: number, z1: number, n: number, rows: number, gap = 0.12, t = 0.09): Cut[] => {
    const w = (u1 - u0 - gap * (n - 1)) / n, us = Array.from({ length: n }, (_: unknown, i: number): [number, number] => [u0 + i * (w + gap), u0 + i * (w + gap) + w])
    if (D) for (const [u, v] of us) for (const [p, q, r, s] of [[u, u + 0.1, z0, z1], [v - 0.1, v, z0, z1], [u + 0.1, v - 0.1, z0, z0 + 0.1], [u + 0.1, v - 0.1, z1 - 0.1, z1]]) plane(white, f, rect(p, q, r, s), -0.06)
    if (!D) { const c = lights({ stone: white, dark: white, win, D }, f, us, z0, z1, 1, t); return c }
    return lights(KW, f, us, z0, z1, rows, t)
  }

  // ================================================================ THE STREET WALL of 1965-1966: brick laid as a sun
  const W1 = wall(A0, K), W2 = wall(K, C), U0 = 12.12 - W1.l // u of the photo fit runs from the old corner; the seam takes the first 0.34 m
  const on = (u: number): [Wall, number] => (u <= 12.12 ? [W1, u - U0] : [W2, u - 12.12])
  {
    const cut: Cut[] = []
    for (const c of [1.15, 3.02, 5.04, 7.06, 9.08, 11.1]) {
      const [f, u] = on(c), hw = 0.6, n = D ? 6 : 3, top = Array.from({ length: n + 1 }, (_: unknown, i: number): XY => { const t = 1 - (2 * i) / n; return [u + hw * t, 4.45 + 0.2 * (1 - t * t)] })
      cut.push({ p: [[u - hw, 0.82], [u + hw, 0.82], ...top], d: -0.36, m: win })
      if (D) { for (const s of [-1, 1]) box(dark, f, u + s * hw - (s > 0 ? 0.07 : 0), u + s * hw + (s < 0 ? 0.07 : 0), 0.82, 4.45, -0.36, -0.24, 'bt'); box(dark, f, u - hw + 0.07, u + hw - 0.07, 0.82, 0.95, -0.36, -0.2, 'lr'); for (let i = 0; i < 7; i++) if (i % 2 === 0) { const t = (x: number): XY => { const q = 1 - (2 * x) / 7; return [u + (hw + 0.02) * q, 4.62 + 0.2 * (1 - q * q)] }; bar(brick, f, t(i), t(i + 1), 0.24, 0, 0.06, true) } }
    }
    relief(brick, W1, [[0, 0], [W1.l, 0], [W1.l, ZL], [0, ZL]], 0, cut)
    // the way in to the restaurant: three deep slots with copper drums in their heads
    const doors: Cut[] = []; for (const u of [3.55, 5.15, 6.85]) { doors.push({ p: rect(u - 0.5, u + 0.5, 0, 4.7), d: -0.9, m: dark }); const c = pt(W2, u, -0.1); lathe(dark, c[0], c[1], [[0.36, 2.45], [0.36, 4.55]], D ? 12 : 6); if (D) for (let i = 0; i < 6; i++) lathe(dark, c[0], c[1], [[0.36, 2.45 + i * 0.4], [0.39, 2.46 + i * 0.4], [0.39, 2.5 + i * 0.4], [0.36, 2.51 + i * 0.4]], 12, 0, false) }
    doors.push({ p: rect(7.72, W2.l - 0.02, 15.1, 16.95), d: -0.3, m: stone })
    relief(brick, W2, [[0, 0], [W2.l, 0], [W2.l, ZH], [0, ZH]], 0, doors)
    // the block of glass bricks, the round plate at the sun's middle, the two vents
    plate(stone, W2, rect(2.88, 6.03, 18.5, 21.15), 0, 0.09)
    for (let i = 0; i < 7; i++) for (let j = 0; j < 6; j++) plane(win, W2, disc(3.1 + i * 0.452, 18.73 + j * 0.44, D ? 0.17 : 0.18, D ? 8 : 4, Math.PI / 4), 0.16)
    if (D) { for (let i = 0; i < 6; i++) strip(dark, W2, [1.95 + i * 0.2, 17.0], [1.95 + i * 0.2, 17.95], 0.09, 0.07); for (const z of [17.25, 17.7]) strip(dark, W2, [1.9, z], [3.0, z], 0.07, 0.14); for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) plane(dark, W2, disc(4.4 + i * 0.2, 11.5 + j * 0.2, 0.07, 6), 0.07) }
    const c0: XY = [11.66, 18.95]
    plate(stone, W1, disc(c0[0] - U0, c0[1], 0.32, D ? 14 : 8), 0, 0.15); band(dark, W1, disc(c0[0] - U0, c0[1], 0.32, D ? 14 : 8), 0.12, 0, 0.09, false, true)
    // rings and rays of dark and pale brick
    const top = (u: number) => (u <= 12.12 ? ZL : ZH) - 0.5, ok = ([u, z]: XY) => u > 0.55 && u < 20.15 && z > 5.3 && z < top(u) && !(u > 14.8 && u < 18.35 && z > 18.3 && z < 21.35) && !(u > 19.6 && z > 14.9), P = (r: number, a: number): XY => [c0[0] + 0.25 + r * Math.cos(a), c0[1] + r * Math.sin(a)]
    const patch = (m: Part, q: XY[], d: number) => {
      if (!q.every(ok)) return
      for (const [f, sg, s] of [[W1, 1, U0], [W2, -1, 12.12]] as [Wall, number, number][]) { // cut at the wall's bend
        const o: XY[] = []; q.forEach((a: XY, i: number) => { const b = q[(i + 1) % q.length], x = (12.12 - a[0]) * sg, y = (12.12 - b[0]) * sg; if (x >= 0) o.push(a); if (x * y < 0) o.push(lerp(a, b, x / (x - y))) })
        if (o.length > 2 && Math.max(...o.map(([u]: XY) => u)) - Math.min(...o.map(([u]: XY) => u)) > 0.01) plate(m, f, o.map(([u, z]: XY): XY => [u - s, z]), 0, d)
      }
    }
    for (const [r, w, m] of [[8.9, 0.36, dark], [5.9, 0.2, brick], [3.75, 0.26, dark], [1.75, 0.24, dark]] as [number, number, Part][]) {
      if (!D && m === brick) continue
      const n = Math.round((D ? 5 : 2.6) * r) * 4; for (let i = 0; i < n; i++) { const a = (i / n) * 2 * Math.PI, b = ((i + 1) / n) * 2 * Math.PI; patch(m, [P(r - w / 2, a), P(r + w / 2, a), P(r + w / 2, b), P(r - w / 2, b)], 0.07) }
    }
    if (D) for (let i = 0; i < 32; i++) {
      const a = (i / 32) * 2 * Math.PI + 0.03
      const ray = (m: Part, p: XY, q: XY, w: number) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), x = (-(q[1] - p[1]) / l) * (w / 2), y = ((q[0] - p[0]) / l) * (w / 2); patch(m, [[p[0] - x, p[1] - y], [q[0] - x, q[1] - y], [q[0] + x, q[1] + y], [p[0] + x, p[1] + y]], 0.065) }
      if (i % 2 === 0) for (const [r0, r1] of [[1.95, 2.75], [2.75, 3.55], [3.95, 4.85], [4.85, 5.75]]) ray(i % 4 ? brick : dark, P(r0, a), P(r1, a), 0.11)
      if (i % 2 === 1) for (const k of [0, 1, 2]) { const r = 6.35 + k * 0.75, da = 0.2; ray(brick, P(r + 0.45, a - da * 0.85), P(r, a), 0.1); ray(brick, P(r, a), P(r + 0.45, a + da * 0.85), 0.1) }
    }
    // the lanterns, set where the photos have them
    for (const [u, z] of [[1.7, 20.45], [1.39, 18.98], [0.96, 16.76], [4.9, 19.5], [4.46, 17.28], [4.02, 14.65], [7.66, 19.89], [7.41, 18.56], [7.25, 17.11], [6.81, 14.36], [6.48, 12.07], [10.11, 19.34], [9.96, 18.03], [9.82, 16.79], [9.27, 14.09], [9.01, 11.79], [10.9, 19.9], [10.95, 18.1], [11.52, 16.55], [13.1, 18.32], [13.17, 19.5], [12.66, 16.52], [12.45, 13.86], [12.45, 11.49], [14.12, 17.99], [14.04, 16.39], [14.23, 19.44], [13.26, 20.9], [14.24, 20.89], [14.36, 23.1], [15.82, 23.1], [17.27, 23.1], [19.49, 23.1], [19.55, 21.9], [19.63, 20.4], [19.69, 18.7], [16.78, 17.82], [16.73, 15.67], [16.7, 13.44], [16.67, 10.7], [19.55, 13.3], [19.55, 10.83], [3.6, 11.9], [0.98, 14.2], [0.98, 11.4], [3.3, 9.2]]) {
      const [f, v] = on(u), w = z < 16 ? 0.21 : 0.17
      if (D) plate(dark, f, rect(v - w - 0.1, v + w + 0.1, z - 0.3, z + 0.27), 0, 0.12)
      ext(lamp, f, [[D ? 0.12 : 0, z - 0.17], [0.42, z - 0.17], [0.3, z + 0.17], [D ? 0.12 : 0, z + 0.17]], v - w, v + w, [3])
      if (D) { box(dark, f, v - w - 0.03, v + w + 0.03, z - 0.23, z - 0.17, 0.12, 0.45); box(dark, f, v - w - 0.02, v + w + 0.02, z + 0.17, z + 0.22, 0.12, 0.33) }
    }
    kerb(dark, [A0, K], 0.3, ZL - 0.4, ZL - 0.1, ZL + 0.12, false, true, 0.08); kerb(dark, [K, C], 0.3, ZH - 0.4, ZH - 0.1, ZH + 0.12, false, true, 0.08)
  }

  // ================================================================ THE HALL under its glazed vault, the stair tower, the flat roofs
  const S: XY = [-0.96, -23.21], HB: XY = [-12.0, -30.45], HM: XY = [-13.3, -24.9], c3: XY = [-23.4, -28.5], c4: XY = [-23.8, -31.6], r2: XY = [-27.5, -33.5]
  const r3: XY = [-25.7, -36.9], q1 = ab(W, 10.1), q2: XY = [-25.0, -36.45], q3: XY = [-21.9, -34.8]
  const tower: XY[] = [[-21.6, -34.0], [-19.85, -34.45], [-18.1, -34.0], [-17.3, -33.3], [-15.9, -33.0], HB]
  {
    const n = D ? 12 : 6, zt = (t: number) => ZL + 2.3 * Math.sin(Math.PI * t) ** 0.8, E = (t: number) => lerp(A0, S, t), Wt = (t: number) => (t < 0.5 ? lerp(K, HM, t * 2) : lerp(HM, HB, t * 2 - 1)), V = (t: number, s: number): V3 => { const p = lerp(E(t), Wt(t), s); return [p[0], p[1], zt(t)] }
    for (let i = 0; i < n; i++) { const a = i / n, b = (i + 1) / n; facing(stone, [V(a, 0), V(a, 1), V(b, 1)], [-8, -20, 900]); facing(stone, [V(a, 0), V(b, 1), V(b, 0)], [-8, -20, 900]) }
    const rib = (p: V3, q: V3, w: number) => { const g = wall([p[0], p[1]], [q[0], q[1]]); bar(dark, g, [0, p[2] + 0.03], [g.l, q[2] + 0.03], w, -0.06, 0.06, true, true) }
    if (D) { for (let j = 1; j < 9; j++) for (let i = 0; i < n; i++) rib(V(i / n, j / 9), V((i + 1) / n, j / 9), 0.2); for (const i of [3, 6, 9]) rib(V(i / n, 0.01), V(i / n, 0.99), 0.14) } else for (const j of [1, 2, 3, 4]) for (let i = 0; i < n; i++) rib(V(i / n, j / 5), V((i + 1) / n, j / 5), 0.26)
    const e = wall(S, A0); relief(brick, e, [[0, 0], [e.l, 0], ...Array.from({ length: n + 1 }, (_: unknown, i: number): XY => [e.l * (1 - i / n), zt(i / n)])], 0, [])
    chain(brick, [HB, S], 0, ZL); chain(dark, [HB, HM, K], ZL - 0.2, ZH)
    deck(dark, [K, C, c3, c4, q3, ...tower, HM], ZH)
    chain(brick, [C, c3, c4], ZE, ZH); chain(brick, [q3, ...tower], 0, ZH)
    const R = [c4, r2, r3, q2, q3]; deck(dark, R, 25.6); chain(brick, [c4, r2, r3], ZR - 0.1, 25.6); chain(brick, [r3, q2], ZR - 0.1, 25.6); chain(brick, [q1, q2], 0, ZR); chain(brick, [q2, q3], 0, 25.6); chain(brick, [q3, c4], ZH - 0.1, 25.6)
    // the glass cap of the stairs
    const c: XY = [-19.75, -30.7], r = 3.7, k = 8, a0 = 0.35
    lathe(stone, c[0], c[1], [[r, ZH - 0.05], [r, 25.65], [0, 26.75]], k, a0, false); lathe(dark, c[0], c[1], [[r, 25.5], [r + 0.12, 25.53], [r + 0.12, 25.68], [r - 0.1, 25.75]], k, a0, false)
    for (let i = 0; i < k; i++) { const t = a0 + (i / k) * 2 * Math.PI, g = wall(c, [c[0] + r * Math.cos(t), c[1] + r * Math.sin(t)]); bar(dark, g, [0.03, 26.77], [r, 25.68], 0.14, -0.05, 0.05, true, true); if (D) { const m = wall(c, [c[0] + r * 0.93 * Math.cos(t + Math.PI / k), c[1] + r * 0.93 * Math.sin(t + Math.PI / k)]); bar(dark, m, [0.3, 26.68], [m.l, 25.72], 0.08, -0.03, 0.03, true, true); post(dark, c[0] + r * Math.cos(t), c[1] + r * Math.sin(t), 0.08, 0.08, ZH, 25.55, t, '') } }
  }

  // ================================================================ THE WING over the arcade: its end wall with the round lights
  const aC = ba(C)[0], zC = ZE + SL * aC, Wg = wall(C, P0), prof = (n: number, r: number, zs: number): XY[] => Array.from({ length: n + 1 }, (_: unknown, i: number): XY => { const a = Math.PI - (i * Math.PI) / n; return [r * Math.cos(a), zs + r * Math.sin(a)] })
  const Lw = wall(P0, O), F = wall(O, ab(W, 0)), pn = D ? 10 : 5, uc = 1.74, pr = 0.7, zs = 2.5
  {
    const cut: Cut[] = [6.07, 9.26, 12.6].map((z: number): Cut => ({ p: disc(1.52, z, 0.62, D ? 16 : 8), d: -0.22, m: win }))
    relief(brick, Wg, [[0, 0], [uc - pr, 0], ...prof(pn, pr, zs).map(([a, z]: XY): XY => [uc + a, z]), [uc + pr, 0], [Wg.l, 0], [Wg.l, ZE], [0, zC]], 0, cut)
    for (const z of [6.07, 9.26, 12.6]) { box(dark, Wg, 0.72, 2.32, z - 0.035, z + 0.035, D ? 0.0 : 0.02, 0.1); box(dark, Wg, 1.485, 1.555, z - 0.8, z + 0.8, 0.0, 0.14); if (D) for (let i = 0; i < 16; i += 2) { const q = (r: number, a: number): XY => [1.52 + r * Math.cos(a), z + r * Math.sin(a)], a = (i / 16) * 2 * Math.PI + 0.08, b = a + 0.23; plate(brick, Wg, [q(0.64, a), q(0.88, a), q(0.88, b), q(0.64, b)], 0, 0.06) } }
    if (D) for (let i = 0; i < 9; i += 2) { const a = 0.1 + (i / 9) * (Math.PI - 0.2), b = a + 0.3, q = (r: number, t: number): XY => [uc + r * Math.cos(t), zs + r * Math.sin(t)]; plate(brick, Wg, [q(0.72, a), q(1.0, a), q(1.0, b), q(0.72, b)], 0, 0.06) }
  }
  // the bridge to the Robinson-Crusoe-Haus, held 0.65 m short of it
  {
    const ne: XY = lerp(P0, [-27.19, -19.85], 0.761), sw: XY = [-28.48, -23.69], nw = lerp(sw, [-29.76, -21.25], 0.761), z0 = 4.3, z1 = 11.1
    const side = (f: Wall, a: number) => { const cut: Cut[] = []; for (const [p, q] of [[5.05, 7.4], [7.75, 10.2]]) { cut.push({ p: rect(a, a + 1.5, p, q), d: -0.12, m: win }); if (D) { for (let i = 0; i <= 3; i++) strip(dark, f, [a + 0.04 + i * 0.473, p], [a + 0.04 + i * 0.473, q], 0.07, -0.05); for (let i = 0; i < 3; i++) { const v = a + 0.28 + i * 0.473, d = (z: number, s: number, r: number) => { const o = disc(v, z, r, 7); for (let j = 0; j < 6; j++) strip(dark, f, o[j], o[(j + s) % 7], 0.05, -0.05) }; d(p + 0.5, 1, 0.17); d(p + 1.2, 1, 0.13); d(p + 1.85, 2, 0.17) } } } relief(brick, f, rect(0, f.l, z0, z1), 0, cut); box(dark, f, a - 0.05, a + 1.55, 7.42, 7.73, 0, 0.09); hoodRow(f, a - 0.2, a + 1.7) }
    const hoodRow = (f: Wall, a: number, b: number) => { if (D) for (let u = a; u + 0.2 < Math.min(b, f.l); u += 0.36) box(brick, f, Math.max(0.02, u), u + 0.2, z0 + 0.02, z0 + 0.42, 0, 0.06) }
    side(wall(P0, ne), 0.32); side(wall(nw, sw), 0.25); chain(brick, [ne, nw], z0, z1)
    deck(brick, [P0, ne, nw, sw], z0, true); deck(dark, [P0, ne, nw, sw], z1); kerb(dark, [P0, ne, nw, sw], 0.2, z1 - 0.15, z1, z1 + 0.15, false, true, 0.07)
  }

  // ================================================================ MARTINISTRASSE: two gables, the corner arcade, the two pointed oriels
  const zp = 3.06, q = (n: number): XY[] => Array.from({ length: n + 1 }, (_: unknown, i: number): XY => { const a = Math.PI / 2 - (i * Math.PI) / 2 / n; return [1.3 + 2.5 * Math.cos(a), 0.3 + (zp - 0.3) * Math.sin(a)] }), curve = q(D ? 8 : 4)
  const mir = (p: XY[]): XY[] => p.map(([u, z]: XY): XY => [Lw.l - u, z]).reverse()
  {
    const f = F, cut: Cut[] = []
    for (const [z0, z1, us, r] of [[4.15, 6.19, [[0.76, 2.0], [2.56, 3.8], [4.36, 5.6]], 3], [7.12, 9.16, [[0.76, 2.0], [2.56, 3.8], [4.36, 5.6]], 3], [10.2, 12.15, [[0.98, 2.08], [2.63, 3.73], [4.28, 5.38]], 2]] as [number, number, XY[], number][]) for (const [a, b] of us) {
      cut.push(...sash(f, a, b, h(z0), h(z1), 2, r))
      if (D && z0 > 7) { const m = 8, c = (a + b) / 2, p = (i: number, o: number): XY => { const t = 1 - (2 * i) / m; return [c + (0.8 + o) * t, h(z1) + 0.14 + (0.3 + o) * (1 - t * t)] }; for (let i = 0; i < m; i += 2) plate(z0 > 10 && i === 4 ? stone : brick, f, [p(i, 0), p(i, 0.24), p(i + 1, 0.24), p(i + 1, 0)], 0, 0.07) }
      if (D && z0 === 7.12) { for (const u of [a - 0.05, (a + b) / 2, b + 0.05]) box(stone, f, u - 0.05, u + 0.05, h(6.3), h(7.02), 0, 0.07); for (const s of [0, 1]) for (let i = 0; i < 3; i++) for (const d of [-1, 1]) { const u = a + (b - a) * (0.25 + 0.5 * s), z = h(6.42) + i * 0.2; bar(brick, f, [u, z], [u + d * 0.2, z + 0.16], 0.06, 0, 0.06, true) } }
    }
    cut.push(...sash(f, 2.03, 4.4, h(13.45), h(14.4), 3, 2), ...sash(f, 8.95, 11.75, h(7.36), h(8.99), 4, 4), ...sash(f, 9.0, 11.75, h(4.26), h(5.89), 4, 4), ...sash(f, 8.95, 11.72, h(13.4), h(14.5), 3, 4), ...sash(f, 9.75, 10.82, h(16.4), h(17.0), 2, 2), ...sash(f, 9.28, 9.5, h(16.5), h(16.97), 1, 2, 0, 0.07), ...sash(f, 11.07, 11.29, h(16.5), h(16.97), 1, 2, 0, 0.07))
    for (let i = 0; i < 4; i++) cut.push(...sash(f, 8.98 + i * 0.77, 9.44 + i * 0.77, h(10.45), h(12.05), 1, 3))
    for (const [u, z] of [[3.19, 16.23], [10.29, 18.1]]) { cut.push({ p: disc(u, h(z), 0.17, D ? 12 : 6), d: -0.12, m: win }); band(stone, f, disc(u, h(z), 0.17, D ? 12 : 6), 0.14, 0, 0.07, false, true) }
    // the pale stone shopfront under its flat arch
    const s0 = 6.85, s1 = 13.5, zt = h(3.3), r = 1.2, cor = (c: number, a: number, b: number): XY[] => arc([c, zt - r], r, a, b, D ? 6 : 3), shop: XY[] = [[s0, 0], [s1, 0], ...cor(s1 - r, 0, 90), ...cor(s0 + r, 90, 180)], sc: Cut[] = []
    for (const [a, b, z0, z1] of [[7.12, 7.75, 1.28, 2.1], [8.25, 8.62, 1.28, 2.75], [8.95, 9.6, 1.28, 2.75], [9.93, 10.58, 1.28, 2.75], [10.91, 11.56, 1.28, 2.75], [11.89, 12.26, 1.28, 2.75], [12.68, 13.25, 1.28, 2.1]]) {
      const w = rect(a, b, h(z0), h(z1)); if (D) { sc.push({ p: w, d: 0.08, m: win }); for (const [p, q2] of [[0, 1], [1, 2], [2, 3], [3, 0]]) strip(white, f, [w[p][0], w[p][1]], [w[q2][0], w[q2][1]], 0.09, 0.24); if (z1 > 2.5) box(white, f, a + 0.045, b - 0.045, h(2.2), h(2.28), 0.08, 0.2, 'lr') } else plane(win, f, w, 0.24)
      if (z1 > 2.5) box(dark, f, a, b, 0.42, 0.72, 0.17, 0.24)
    }
    relief(stone, f, shop, 0.17, sc); rim(stone, f, shop, 0, 0.17)
    if (D) { const p = shop.slice(1); for (let i = 1; i + 1 < p.length - 1; i++) { const m = Math.max(1, Math.round(Math.hypot(p[i + 1][0] - p[i][0], p[i + 1][1] - p[i][1]) / 0.3)); for (let j = 0; j < m; j++) if ((i + j) % 2) { const a = lerp(p[i], p[i + 1], j / m), b = lerp(p[i], p[i + 1], (j + 1) / m), l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = (b[1] - a[1]) / l, nz = -(b[0] - a[0]) / l; plate(brick, f, [[a[0] + nx * 0.02, a[1] + nz * 0.02], [a[0] + nx * 0.36, a[1] + nz * 0.36], [b[0] + nx * 0.36, b[1] + nz * 0.36], [b[0] + nx * 0.02, b[1] + nz * 0.02]], 0, 0.07) } } }
    // the shop window beside the arcade
    { const a = 4.72, b = 5.75; plate(stone, f, rect(a - 0.1, b + 0.1, 0, h(3.05)), 0, 0.08); for (const [z0, z1] of [[1.05, 2.15], [2.3, 2.95]]) { plane(win, f, rect(a + 0.03, b - 0.03, h(z0), h(z1)), 0.15); if (D) for (const [p, w] of [[[a, h(z0)], [b, h(z0)]], [[a, h(z1)], [b, h(z1)]], [[a, h(z0)], [a, h(z1)]], [[b, h(z0)], [b, h(z1)]]] as [XY, XY][]) strip(white, f, p, w, 0.08, 0.22) } }
    relief(brick, f, [[3.8, 0], [W, 0], [W, ZR - ((W - AR) * (ZR - ZV)) / (AR - AV)], [AR, ZR], [AV, ZV], [AL, ZA], [0, ZE], [0, zp], ...curve, [3.8, 0]].slice(0, -1) as XY[], 0, cut)
    // gable edges, the ledge across the left gable, the little brick chimney, the stone tip of the right one
    const zW = ZR - ((W - AR) * (ZR - ZV)) / (AR - AV)
    for (const [p, w] of [[[0, ZE], [AL, ZA]], [[AL, ZA], [AV, ZV]], [[AV, ZV], [AR, ZR]], [[AR, ZR], [W, zW]]] as [XY, XY][]) bar(brick, f, p, w, 0.2, D ? -0.12 : 0, 0.12, true, true)
    box(dark, f, 0.62, 5.78, h(14.58), h(14.72), 0, 0.3); for (const [u, z] of [[0.24, ZE + 0.1], [AV + 0.35, ZV + 0.25], [W - 0.35, zW + 0.1]]) box(stone, f, u - 0.22, u + 0.22, z - 0.3, z + 0.25, 0, 0.17)
    { const c = pt(f, AL, 0), a = Math.atan2(f.ny, f.nx); post(brick, c[0], c[1], 0.2, 0.2, ZA - 0.9, ZA + 0.85, a, ''); post(dark, c[0], c[1], 0.27, 0.27, ZA + 0.85, ZA + 1.0, a) }
    plate(stone, f, [[AR - 0.3, ZR - 0.62], [AR + 0.3, ZR - 0.62], [AR, ZR + 0.08]], 0, 0.18)
    { const g = pt(f, AV, 0.2); lathe(dark, g[0], g[1], [[0.07, 0.3], [0.07, ZV - 0.5], [0.17, ZV - 0.4], [0.17, ZV - 0.1]], D ? 6 : 4) }
    if (D) { for (const u of [8.98, 9.68, 10.38, 11.08, 11.78]) { box(stone, f, u - 0.05, u + 0.05, h(6.02), h(7.2), 0, 0.07); box(stone, f, u - 0.05, u + 0.05, h(3.42), h(4.12), 0, 0.07) } for (const u of [9.0, 9.9, 10.75, 11.68]) box(stone, f, u - 0.07, u + 0.07, h(14.95), h(16.15), 0, 0.07); box(stone, f, 9.0, 11.7, h(14.62), h(14.92), 0, 0.09) }
    if (D) for (const z of [9.95, 6.95]) for (const [a, b] of [[0.05, 5.95]]) box(brick, f, a, b, h(z), h(z) + 0.08, 0, 0.06)
    // the name, in gilt letters by the photo, here in pale stone
    { const T: XY[][] = [[[0, 1], [0.6, 1]], [[0.3, 0], [0.3, 1]]], s = 'HAUS ATLANTIS'; if (D) [...s].forEach((c: string, i: number) => { if (c !== ' ') for (const p of c === 'T' ? T : LETTERS[c]) for (let j = 0; j + 1 < p.length; j++) strip(stone, f, [0.75 + i * 0.185 + p[j][0] * 0.21, h(3.2) + p[j][1] * 0.27], [0.75 + i * 0.185 + p[j + 1][0] * 0.21, h(3.2) + p[j + 1][1] * 0.27], 0.05, 0.08) }); else box(stone, f, 0.75, 3.1, h(3.2), h(3.42), 0, 0.07) }
    // pointed oriels
    oriel(f, 7.62, 0.92, 0.62, 3); oriel(f, 12.78, 0.92, 0.62, 3)
  }
  function oriel(f: Wall, c: number, hw: number, d: number, fl: number) {
    const P: XY[] = [pt(f, c - hw), pt(f, c, d), pt(f, c + hw)], z0 = h(3.95), z1 = fl > 2 ? h(12.62) : h(9.4), low = pt(f, c, 0.02), R = (o: number): XY[] => [pt(f, c - hw - o), pt(f, c, d + o), pt(f, c + hw + o)]
    for (const i of [0, 1]) {
      const g = wall(P[i], P[i + 1]), cut: Cut[] = []; for (const [a, b] of ([[4.25, 6.0], [7.4, 9.1], [10.45, 12.2]] as XY[]).slice(0, fl)) cut.push(...sash(g, i ? 0.17 : 0.24, g.l - (i ? 0.24 : 0.17), h(a), h(b), 1, 4, 0, 0.07))
      relief(stone, g, rect(0, g.l, z0, z1), 0, cut); if (D) box(brick, g, 0.24, g.l - 0.24, h(6.35), h(6.95), 0, 0.06)
      facing(stone, [[P[i][0], P[i][1], z0], [P[i + 1][0], P[i + 1][1], z0], [low[0], low[1], z0 - 0.75]], [P[1][0] + f.nx * 9, P[1][1] + f.ny * 9, z0 - 9])
    }
    const lip = R(0.12), up3 = (p: XY[], z: number): V3[] => p.map((s: XY): V3 => [s[0], s[1], z]); chain(dark, lip, z1, z1 + 0.16); facing(dark, up3(lip, z1 + 0.16), [0, 0, 900]); facing(dark, up3(lip, z1), [0, 0, -900])
    if (D && fl > 2) { const m = R(0.07); chain(stone, m, h(9.95), h(10.2)); facing(stone, up3(m, h(10.2)), [0, 0, 900]); facing(stone, up3(m, h(9.95)), [0, 0, -900]) }
  }
  // the side along the way: its arch at the corner, an oriel over it, windows between
  {
    const f = Lw, l = f.l, cut: Cut[] = []
    for (const u of [4.1, 6.5, 8.9, 11.2]) for (const [a, b, r] of [[4.2, 6.1, 3], [7.2, 9.1, 3], [10.3, 12.1, 2]]) cut.push(...sash(f, u, u + 1.25, h(a), h(b), 2, r))
    cut.push(...sash(f, l - 2.75, l - 1.45, h(10.3), h(12.1), 2, 2))
    relief(brick, f, [[0, 0], [l - 3.8, 0], ...mir(curve), [l, zp], [l, ZE], [0, ZE]], 0, cut)
    oriel(f, l - 2.1, 0.92, 0.55, 2)
    box(dark, f, 0, l, ZE - 0.2, ZE + 0.02, 0, 0.28)
  }
  // inside the corner arcade, its round pier, and the covered way on to the lane
  {
    const T = 0.45, dp = 4.5, pF = pt(F, dp), pL = pt(Lw, Lw.l - dp), pI: XY = [pF[0] + pL[0] - O[0], pF[1] + pL[1] - O[1]], w = wall(pL, pI)
    for (const [f, m] of [[F, (p: XY[]) => p], [Lw, (p: XY[]) => mir(p)]] as [Wall, (p: XY[]) => XY[]][]) {
      plane(brick, f, m([...curve, [3.8, 0], [dp, 0], [dp, zp]]), -T, [], true)
      const e = m([...curve, [3.8, 0]]); for (let i = 0; i + 1 < e.length; i++) { const a = e[i], b = e[i + 1], o = f === F ? 0 : 1; const A = pt(f, a[0]), B = pt(f, b[0]), A2 = pt(f, a[0], -T), B2 = pt(f, b[0], -T), mid = pt(f, o ? Lw.l - 2 : 2, -T / 2); facing(brick, [[A[0], A[1], a[1]], [B[0], B[1], b[1]], [B2[0], B2[1], b[1]], [A2[0], A2[1], a[1]]], [mid[0], mid[1], 0.9]) }
      if (D) for (let i = 0; i < 16; i += 2) { const c = q(16), a = c[i], b = c[i + 1], k = (p: XY, r: number): XY => { const dx = (p[0] - 1.3) / 6.25, dz = (p[1] - 0.3) / 7.6, s = Math.hypot(dx, dz); return [p[0] + (dx / s) * r, p[1] + (dz / s) * r] }; plate(brick, f, m([k(a, 0.02), k(b, 0.02), k(b, 0.36), k(a, 0.36)]), 0, 0.07) }
    }
    chain(brick, [pF, pI], 0, zp, true); deck(brick, [O, pF, pI, pL], zp, true)
    const n = prof(pn, pr, zs), u1 = 1.4; relief(brick, w, [[0, 0], [u1 - pr, 0], ...n.map(([a, z]: XY): XY => [u1 + a, z]), [u1 + pr, 0], [w.l, 0], [w.l, zp + 0.5], [0, zp + 0.5]], 0, [])
    const pp: XY[] = [[-pr, 0], ...n, [pr, 0]], s0 = (a: number): XY => pt(w, u1 - a), s1 = (a: number): XY => pt(Wg, uc + a), m0 = s0(0), m1 = s1(0)
    for (let j = 0; j + 1 < pp.length; j++) { const [a, z] = pp[j], [b, y] = pp[j + 1], P = (g: XY, k: number): V3 => [g[0], g[1], k]; facing(brick, [P(s0(a), z), P(s0(b), y), P(s1(b), y), P(s1(a), z)], [(m0[0] + m1[0]) / 2, (m0[1] + m1[1]) / 2, 1.4]) }
    const c: XY = [O[0] + 0.58 * eF[0] + 0.58 * eL[0], O[1] + 0.58 * eF[1] + 0.58 * eL[1]]
    lathe(stone, c[0], c[1], D ? [0, 1, 2, 3, 4, 5].flatMap((i: number): XY[] => { const z = i * 0.51; return [[0.52, z], [0.57, z + 0.05], [0.57, z + 0.46], [0.52, z + 0.51]] }) : [[0.56, 0], [0.56, zp]], D ? 16 : 8, 0, false)
    if (D) lathe(stone, c[0] - 0.5 * (eF[0] + eL[0]), c[1] - 0.5 * (eF[1] + eL[1]), [[0.24, 0], [0.24, 0.5], [0.12, 0.68], [0, 0.72]], 8)
  }

  // ================================================================ ROOFS of the front block
  {
    const zW = ZR - ((W - AR) * (ZR - ZV)) / (AR - AV), bl = (ZA - ZV) / SM, bw = (zW - ZV) / SM, roof = (...p: [number, number, number][]) => facing(brick, p.map(([a, b, z]: [number, number, number]): V3 => { const s = ab(a, b); return [s[0], s[1], z] }), [0, 0, 900])
    const cC = ba(C), cc = ba(c3), t = (AM - cC[0]) / (cc[0] - cC[0]), X = lerp(C, c3, t)
    deck(brick, [O, ab(AL, 0), ab(AL, bl), ab(AM, BM), X, C, P0], (p: XY) => ZE + SL * ba(p)[0])
    roof([AL, 0, ZA], [AV, 0, ZV], [AL, bl, ZA]); roof([AV, 0, ZV], [AR, BM, ZR], [AM, BM, ZR]); roof([AV, 0, ZV], [AM, BM, ZR], [AL, bl, ZA])
    roof([AV, 0, ZV], [AR, 0, ZR], [AR, BM, ZR]); roof([AR, 0, ZR], [W, 0, zW], [W, bw, zW]); roof([AR, 0, ZR], [W, bw, zW], [AR, BM, ZR]); roof([W, bw, zW], [W, BM, ZR], [AR, BM, ZR])
    deck(dark, [ab(AM, BM), X, c3, c4, r2, r3, q2, q1, ab(W, BM)], ZR)
    const s = wall(ab(W, 0), q1)
    relief(brick, s, [[0, 0], [s.l, 0], [s.l, ZR], [BM, ZR], [bw, zW], [0, zW]], 0, [])
    if (D) { const rg = (p: XY, q2: XY, z: number) => { const g = wall(p, q2); bar(brick, g, [0, z + 0.04], [g.l, z + 0.04], 0.16, -0.12, 0.12, true, true) }; rg(ab(AM, BM), ab(W - 0.05, BM), ZR); rg(ab(AM, BM + 0.1), X, ZR); rg(ab(AL, 0.15), ab(AL, bl), ZA); rg(ab(AR, 0.15), ab(AR, BM), ZR) }
  }
  return M
}
export const spec = (m: Mats): [Part, MaterialSpec][] => [
  [m.brick, BRICK],
  [m.stone, finish('pale-stone', 0xb3a893)],
  [m.dark, finish('dark-clinker', 0x5e514b)],
  [m.white, finish('white-sash', 0xe3e1da)],
  [m.win, PALETTE.window],
  [m.lamp, windowVariant(2, 0xc4c6bf)],
]
if (import.meta.main) write('bremen-haus-atlantis', [-20, -28], 142.6, spec(build(false)), spec(build(true)))
