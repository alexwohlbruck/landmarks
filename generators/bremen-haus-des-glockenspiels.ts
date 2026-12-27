/**
 * Haus des Glockenspiels, Bremen (53.0748338, 8.8057972; OSM way 170465385,
 * Q1590888), Boettcherstrasse 4.
 *
 * Two gables that meet at an angle, thirty porcelain bells hung in an iron net
 * between them, a painted sun clock, and a round turret with a carved and
 * coloured panel by Bernhard Hoetger (1874-1949): ten of them turn past while
 * the bells play. This model shows one, Columbus. A vaulted way leads through
 * the house to the back.
 *
 * Frame: the shared plan of the four houses, metres east (E) and north (N) of
 * 53.0750, 8.8057 (see bremen-modersohn-haus.ts, whose kit this uses). z = 0 is
 * the lowest drawn ground, the street is at 0.3.
 * Anchor E 6.5, N -18.5; bearing 150.
 * Seams: 0.65 m back from the line it shares with the Haus Atlantis
 * (E -7.9 N -12.3 - E -0.1 N -23.4). The turret, the lintel and the opening to
 * the Hoetger-Hof are drawn here, not with the Roselius house.
 *
 * Measured
 *   Plan: OSM (c) OpenStreetMap contributors, ODbL.
 *   Eaves, ridges and flat roofs: LoD2 building model; roof layout: DOP20
 *     orthophoto 2023; both Landesamt GeoInformation Bremen, CC BY 4.0.
 *     https://gdi2.geo.bremen.de/inspire/download/LoD/data/LOD2_CITYGML_HB.zip
 *     https://geodienste.bremen.de/wms_dop20_2023
 *   The front: from cameras fitted to two photos; courses, windows, gables,
 *     clock and rainwater pipe then agree within about 0.3 m.
 * Estimated: relief depths, the size of the panel, the ground floor beside the
 *   arch, the course of the way through between its two ends.
 * Invented: the windows of the yard sides. The back wings follow the aerial
 *   picture and LoD2 alone; no open photo shows their walls.
 * Simplified: the panel is a ship and two heads in plain solids; the net's
 *   copper green also serves the window frames and the clock plate, and the
 *   dark brown rainwater pipe shares the brick's red-brown (six materials);
 *   plain letters for the Gothic ones; no flowers in the boxes.
 * Low model: flat windows, bigger bells on plain bars, no lettering.
 *
 * Photos, https://commons.wikimedia.org/wiki/File:<title>
 *   Bremen-Böttcherstraße-wall.jpg - unknown author (uploaded by Anandt4u), CC BY-SA 3.0
 *   Bremen Böttcherstraße 4 DSC00021 A.jpg - Luccio1973 Rolf-Bernd Hechler, CC BY-SA 4.0
 *   Bremen, Böttcherstraße, das Haus des Glockenspiels.JPG - Dguendel, CC BY 4.0
 *   Böttcherstraße Bremen Germany - panoramio.jpg - Hiroki Ogawa, CC BY 3.0
 *   Boettcherstr image 0052.jpg - Rami Tarawneh, CC BY 2.5
 *   Boettcherstrasse05.jpg - Jürgen Howaldt, CC BY-SA 2.0 de
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type Cut, type Face, type XY, bar, box, disc, facing, lathe, plane, plate, post, rect, relief, strip } from './bremen-liebfrauenkirche'
import { BRICK, type Wall, arc, chain, coil, deck, kerb, pt, wall, write } from './bremen-modersohn-haus'
import { lights } from './bremen-roselius-haus'

type Mats = { brick: Part; stone: Part; steel: Part; gold: Part; white: Part; win: Part }
const G = 0.3, T0: XY = [2.6, -6.2], V0: XY = [-1.6, -9.5] // front: its left end at the turret, the bend with the downpipe
const ZR = 19.85, ZV = 16.3, UA = 2.95, UB = 3.0, LB = 6.2 // ridges, valley, the tops of the gables along each front, the right end 0.65 off the Atlantis house
export const LETTERS: Record<string, XY[][]> = { H: [[[0, 0], [0, 1]], [[0.6, 0], [0.6, 1]], [[0, 0.5], [0.6, 0.5]]], A: [[[0, 0], [0.3, 1], [0.6, 0]]], U: [[[0, 1], [0, 0], [0.6, 0], [0.6, 1]]], S: [[[0.6, 1], [0, 0.8], [0.6, 0.3], [0, 0]]], D: [[[0, 0], [0, 1], [0.6, 0.6], [0.6, 0.35], [0, 0]]], E: [[[0.6, 1], [0, 1], [0, 0], [0.6, 0]], [[0, 0.5], [0.45, 0.5]]], G: [[[0.6, 0.95], [0, 0.8], [0, 0.1], [0.6, 0.05], [0.6, 0.5]]], L: [[[0, 1], [0, 0], [0.6, 0]]], O: [[[0, 0.2], [0, 0.8], [0.3, 1], [0.6, 0.8], [0.6, 0.2], [0.3, 0], [0, 0.2]]], C: [[[0.6, 1], [0, 0.8], [0, 0.2], [0.6, 0]]], K: [[[0, 0], [0, 1]], [[0.6, 1], [0.05, 0.5], [0.6, 0]]], N: [[[0, 0], [0, 1], [0.6, 0], [0.6, 1]]], P: [[[0, 0], [0, 1], [0.6, 0.85], [0.6, 0.6], [0, 0.45]]], I: [[[0.3, 0], [0.3, 1]]], M: [[[0, 0], [0, 1], [0.3, 0.4], [0.6, 1], [0.6, 0]]], B: [[[0, 0], [0, 1], [0.6, 0.8], [0, 0.52], [0.6, 0.22], [0, 0]]] }
const TC: XY = [3.7, -6.05], TR = 1.07 // turret

export function build(D: boolean): Mats {
  const M: Mats = { brick: new Part(), stone: new Part(), steel: new Part(), gold: new Part(), white: new Part(), win: new Part() }
  const { brick, stone, steel, gold, white, win } = M, K = { stone, dark: steel, win, D }
  const A = wall(T0, V0), Bv = wall(V0, [-7.9, -12.3]), B: Wall = { ...Bv, l: LB }
  const S0 = pt(B, LB)
  // a stone cross window: n lights wide, two tiers, in blue-green steel casements
  const cross = (f: Face, u0: number, u1: number, z0: number, z1: number, n: number, k = 0.56): Cut[] => {
    const g = 0.11, w = (u1 - u0 - g * (n - 1)) / n, us = Array.from({ length: n }, (_: unknown, i: number): [number, number] => [u0 + i * (w + g), u0 + i * (w + g) + w]), zm = z0 + (z1 - z0) * k
    if (!D) { const c = lights(K, f, us, z0, z1, 1, 0.12); if (k < 1) plane(stone, f, rect(u0, u1, zm - 0.06, zm + 0.06), 0.19); return c }
    const tiers: [number, number][] = k < 1 ? [[z0, zm - 0.05], [zm + 0.05, z1]] : [[z0, z1]]
    for (const [a, b] of tiers) for (const [u, v] of us) for (const [p, q, r, s] of [[u, u + 0.06, a, b], [v - 0.06, v, a, b], [u + 0.06, v - 0.06, a, a + 0.06], [u + 0.06, v - 0.06, b - 0.06, b]]) plane(steel, f, rect(p, q, r, s), -0.11)
    if (k < 1) for (const [u, v] of us) plate(stone, f, rect(u, v, zm - 0.05, zm + 0.05), 0, 0.05)
    return tiers.flatMap(([a, b]: [number, number], i: number) => lights(K, f, us, a, b, Math.max(2, Math.round((b - a) / 0.3)), k < 1 ? (i ? 0.1 : 0.1) : 0.11).map((c: Cut): Cut => c))
  }

  // ================================================================ THE TWO GABLES
  const slopeA = (z: number) => UA + ((ZR - z) * (A.l - UA)) / (ZR - ZV), slopeB = (z: number) => ((z - ZV) * UB) / (ZR - ZV)
  const strings = [16.05, 13.0, 9.6, 5.95]
  {
    const cut: Cut[] = [], f = A
    cut.push(...cross(f, 0.55, 2.2, 2.6, 5.7, 3), ...cross(f, 3.0, 4.75, 2.6, 5.7, 3), ...cross(f, 0.5, 2.25, 6.75, 9.35, 3), ...cross(f, 2.95, 4.7, 6.75, 9.35, 3))
    cut.push(...cross(f, 0.62, 1.18, 10.7, 12.75, 1), ...cross(f, 1.8, 3.6, 10.7, 12.75, 3), ...cross(f, 4.25, 4.8, 10.7, 12.75, 1), ...cross(f, 2.05, 3.75, 14.35, 15.75, 3, 1), ...cross(f, 2.3, 2.72, 17.05, 17.65, 1, 1), ...cross(f, 3.12, 3.54, 17.05, 17.65, 1, 1))
    relief(brick, f, [[0, 0], [f.l, 0], [f.l, ZV], [UA, ZR], [0, 15.0]], 0, cut)
    // the clock: gold rays and figures on blue
    const cx = 0.885, cz = 13.82
    plate(steel, f, rect(0.05, 1.72, 13.12, 14.5), 0, 0.09)
    if (D) {
      for (let i = 0; i < 24; i++) { const a = (i / 24) * 2 * Math.PI, c = Math.cos(a), s = Math.sin(a), r = Math.min(0.78 / Math.max(0.01, Math.abs(c)), 0.64 / Math.max(0.01, Math.abs(s))); strip(gold, f, [cx + 0.47 * c, cz + 0.47 * s], [cx + r * c, cz + r * s], 0.035, 0.13) }
      const p = disc(cx, cz, 0.41, 12); for (let i = 0; i < 12; i++) { bar(white, f, p[i], p[(i + 1) % 12], 0.08, 0.09, 0.13); plate(gold, f, disc(cx + 0.41 * Math.cos((i * Math.PI) / 6), cz + 0.41 * Math.sin((i * Math.PI) / 6), 0.045, 5), 0.13, 0.17) }
      bar(gold, f, [cx - 0.16, cz - 0.1], [cx + 0.27, cz + 0.16], 0.05, 0.12, 0.19, true); bar(gold, f, [cx - 0.03, cz], [cx - 0.24, cz + 0.05], 0.09, 0.12, 0.19, true)
    } else { const p = disc(cx, cz, 0.45, 8); for (let i = 0; i < 8; i++) bar(gold, f, p[i], p[(i + 1) % 8], 0.12, 0.09, 0.15); strip(gold, f, [cx - 0.2, cz - 0.1], [cx + 0.3, cz + 0.16], 0.08, 0.16) }
    if (D) { for (const c of [1.45, 3.85]) studded(f, c, 1.0, 9.76); for (const c of [1.4, 3.85]) studded(f, c, 0.85, 6.11); studded(f, 2.85, 0.92, 13.16); studded(f, 4.6, 0.6, 13.16); studded(f, 2.92, 0.85, 16.21) }
  }
  // a blind arch of brick with three studded stones in it
  function studded(f: Face, c: number, hw: number, z: number) {
    const n = 10, p = (i: number, o: number): XY => { const t = 1 - (2 * i) / n; return [c + (hw + o) * t, z + (0.42 + o) * (1 - t * t)] }
    for (let i = 0; i < n; i++) plate(i % 3 ? brick : stone, f, [p(i, -0.02), p(i, 0.24), p(i + 1, 0.24), p(i + 1, -0.02)], 0, i % 3 ? 0.06 : 0.09)
  }
  const pc = 4.2, pr = 1.15, zs = 2.35, zt = zs + pr, zc = zt // the passage arch
  {
    const f = B, cut: Cut[] = [], ze = ZR - ((LB - UB) * (ZR - ZV)) / UB
    cut.push(...cross(f, 0.65, 2.15, 2.4, 5.7, 2), ...cross(f, 3.5, 3.95, 4.8, 5.6, 1, 1), ...cross(f, 4.45, 4.9, 4.8, 5.6, 1, 1))
    for (const u of [0.6, 2.55, 4.5]) { cut.push(...cross(f, u, u + 1.4, 6.75, 9.35, 2), ...cross(f, u, u + 1.4, 10.7, 12.75, 2)) }
    for (const u of [1.35, 3.35]) cut.push(...cross(f, u, u + 1.35, 14.35, 15.75, 2, 1)); for (const u of [2.35, 3.2]) cut.push(...cross(f, u, u + 0.46, 17.0, 17.65, 1, 1))
    // the arch is cut out of the wall's outline
    const n = D ? 12 : 6, ar = Array.from({ length: n + 1 }, (_: unknown, i: number): XY => { const a = Math.PI - (i * Math.PI) / n; return [pc + pr * Math.cos(a), zs + pr * Math.sin(a)] })
    relief(brick, f, [[0, 0], [pc - pr, 0], ...ar, [pc + pr, 0], [LB, 0], [LB, ze], [UB, ZR], [0, ZV]], 0, cut)
    // brick rings round the arch, the gilded name
    for (let k = 0; k < (D ? 2 : 1); k++) { const r = pr + 0.14 + k * 0.22, m = D ? 12 : 6; for (let i = 0; i < m; i++) { const p = (j: number): XY => [pc + r * Math.cos((j * Math.PI) / m), zs + r * Math.sin((j * Math.PI) / m)]; bar(brick, f, p(i), p(i + 1), 0.2, 0, D ? 0.2 - k * 0.09 : 0.15, true) } }
    if (D) {
      const s = 'HAUS DES GLOCKENSPIELS', r = pr + 0.47, k = 0.26
      ;[...s].forEach((c: string, i: number) => { if (c === ' ') return; const a = Math.PI * 0.93 - (i / (s.length - 1)) * Math.PI * 0.86, o: XY = [pc + r * Math.cos(a), zs + r * Math.sin(a)], t = a - Math.PI / 2, q = ([x, y]: XY): XY => { const X = (x - 0.3) * k * 0.8, Y = y * k; return [o[0] + X * Math.cos(t) - Y * Math.sin(t), o[1] + X * Math.sin(t) + Y * Math.cos(t)] }; for (const p of LETTERS[c]) for (let j = 0; j + 1 < p.length; j++) strip(gold, f, q(p[j]), q(p[j + 1]), 0.05, 0.09) })
      plate(stone, f, [[4.2, 6.1], [4.38, 6.2], [4.38, 6.62], [4.02, 6.62], [4.02, 6.2]], 0, 0.1)
      for (const u of [1.3, 3.25, 5.1]) studded(f, u, 0.8, 9.76); studded(f, 1.4, 0.85, 6.11); for (const u of [1.35, 3.25, 5.1]) studded(f, u, 0.8, 13.16); for (const u of [1.9, 3.8]) studded(f, u, 0.75, 16.21)
    } else { const m = 6, r = pr + 0.55; for (let i = 0; i < m; i++) { const p = (j: number): XY => [pc + r * Math.cos((0.07 + (j * 0.86) / m) * Math.PI), zs + r * Math.sin((0.07 + (j * 0.86) / m) * Math.PI)]; bar(gold, f, p(i), p(i + 1), 0.16, 0, 0.07) } }
  }
  // flower boxes, string courses, gable edges and tops
  for (const [f, us] of [[A, [[0.4, 2.35], [2.85, 4.8]]], [B, [[0.53, 2.07], [2.48, 4.02], [4.43, 5.97]]]] as [Wall, [number, number][]][]) for (const [a, b] of us) { box(steel, f, a, b, 6.36, 6.58, 0, 0.32) }
  for (const z of strings) for (const [f, end] of [[A, A.l], [B, LB]] as [Wall, number][]) { const a = f === A && z > 15 ? 0.68 : 0, b = end; box(stone, f, a, b, z, z + 0.1, 0, D ? 0.11 : 0.13) }
  for (const [f, u, zl, ul, zr, ur] of [[A, UA, 15.0, 0, ZV, A.l], [B, UB, ZV, 0, ZR - ((LB - UB) * (ZR - ZV)) / UB, LB]] as [Wall, number, number, number, number, number][]) {
    for (const [p, q] of [[[ul, zl], [u, ZR]], [[u, ZR], [ur, zr]]] as [XY, XY][]) { const n = 1; for (let i = 0; i < n; i++) { const a: XY = [p[0] + ((q[0] - p[0]) * i) / n, p[1] + ((q[1] - p[1]) * i) / n], b: XY = [p[0] + ((q[0] - p[0]) * (i + 1)) / n, p[1] + ((q[1] - p[1]) * (i + 1)) / n]; bar(brick, f, a, b, 0.17, 0, 0.12, true, true) } }
    const eu = (z: number): [number, number] => [ul + ((u - ul) * (z - zl)) / (ZR - zl), u + ((ur - u) * (ZR - z)) / (ZR - zr)], [ea, eb] = eu(17.9); box(stone, f, ea + 0.05, eb - 0.05, 17.85, 17.96, 0, 0.18); for (const v of [ea, eb]) bar(stone, f, [v - 0.17, 17.88], [v + 0.17, 17.88], 0.24, -0.06, 0.22, true, true)
    const c = pt(f, u, -0.1), g = Math.atan2(f.ny, f.nx)
    post(brick, c[0], c[1], 0.17, 0.17, ZR - 0.6, ZR + 1.3, g, ''); post(stone, c[0], c[1], 0.25, 0.25, ZR + 1.3, ZR + 1.4, g); post(brick, c[0], c[1], 0.16, 0.22, ZR + 1.4, ZR + 1.65, g, 't')
    if (D) { plate(stone, f, [[u, 18.55], [u + 0.13, 18.7], [u, 18.95], [u - 0.13, 18.7]], 0, 0.14); post(steel, c[0], c[1], 0.02, 0.02, ZR + 1.65, ZR + 2.2, g) }
  }
  // the rainwater head in the valley and its pipe
  {
    const h = pt(A, A.l, 0.26), n = D ? 8 : 5
    lathe(steel, h[0], h[1], [[0.07, 15.2], [0.12, 15.35], [0.24, 15.75], [0.27, 16.0], [0.27, 16.1], [0.2, 16.12]], n); lathe(brick, h[0], h[1], [[0.075, 9.85], [0.075, 15.25]], n === 8 ? 6 : 4, 0, false)
    if (D) for (const z of [10.4, 12.8]) lathe(brick, h[0], h[1], [[0.075, z], [0.11, z], [0.11, z + 0.1], [0.075, z + 0.1]], 6, 0, false)
  }

  { // the pipe steps aside at the string over the second floor
    const h = pt(A, A.l, 0.26), q = pt(B, 0.36, 0.26), g = wall(h, q); lathe(brick, q[0], q[1], [[0.075, 1.2], [0.075, 9.7]], D ? 6 : 4, 0, false); bar(brick, g, [-0.06, 9.9], [g.l + 0.06, 9.66], 0.15, -0.075, 0.075, false, true)
  }

  // ================================================================ THE CARILLON: thirty porcelain bells hung in an iron net between the gables
  {
    const rows = [8, 7, 6, 4, 3, 2], dz = 0.41, w = (z: number): [XY, XY] => [pt(A, slopeA(z) - 0.05, -0.18), pt(B, slopeB(z) + 0.05, -0.18)]
    const P = (z: number, t: number, sag: number): V3 => { const [a, b] = w(z); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, z - sag * 4 * t * (1 - t)] }
    rows.forEach((n: number, i: number) => {
      const z = 18.85 - i * dz, sag = 0.42 - i * 0.05, m = D ? Math.max(4, n) : 3
      for (let j = 0; j < m; j++) {
        const a = P(z, j / m, sag), b = P(z, (j + 1) / m, sag), g = wall([a[0], a[1]], [b[0], b[1]])
        bar(steel, g, [0, a[2]], [g.l, b[2]], D ? 0.06 : 0.09, -0.03, 0.03, false, true)
        if (D) { coil(steel, g, [g.l * 0.3, (a[2] + b[2]) / 2 + 0.1], 0.1, 1.1, 0.035); bar(steel, g, [g.l * 0.45, (a[2] + b[2]) / 2], [g.l * 0.75, (a[2] + b[2]) / 2 + 0.17], 0.035, -0.02, 0.02, false, true) }
      }
      for (let j = 0; j < n; j++) {
        const p = P(z, (j + 0.5) / n, sag), r = 0.085 + 0.012 * i
        if (D) lathe(white, p[0], p[1], [[r * 1.25, p[2] - 0.31], [r * 0.85, p[2] - 0.2], [r * 0.7, p[2] - 0.09], [0, p[2] - 0.03]], 7, 0); else lathe(white, p[0], p[1], [[r * 1.35, p[2] - 0.36], [0, p[2] - 0.08]], 4)
      }
      if (D && i < 5) for (let j = 1; j < n; j++) { const a = P(z, j / n, sag), b = P(z - dz, Math.min(0.98, Math.max(0.02, (j - 0.5) / Math.max(1, n - 1))), sag - 0.05), h = Math.hypot(b[0] - a[0], b[1] - a[1]); if (h > 0.02) { const g = wall([a[0], a[1]], [b[0], b[1]]); bar(steel, g, [0, a[2]], [g.l, b[2]], 0.035, -0.02, 0.02, false, true) } }
    })
  }

  // ================================================================ THE TURRET with the turning panels, over the way to the Hoetger-Hof
  {
    const n = D ? 24 : 12, [x, y] = TC, ang = 134, zb = 3.7
    lathe(brick, x, y, D ? [[TR - 0.25, zb - 0.02], [TR, zb + 0.55], [TR, 9.0]] : [[TR - 0.2, zb - 0.02], [TR, zb + 0.5], [TR, 14.4]], n, 0, false)
    deck(brick, arc(TC, TR - (D ? 0.25 : 0.2), 0, 360, n).slice(0, -1), zb - 0.02, true)
    if (D) lathe(brick, x, y, [[TR, 9.0], [TR, 14.4]], n, 0, false)
    for (const z of [8.95, 13.2]) lathe(steel, x, y, [[TR, z], [TR + 0.11, z + 0.03], [TR + 0.11, z + 0.12], [TR, z + 0.18]], n, 0, false)
    // battlement
    const k = 10; deck(steel, arc(TC, TR - 0.02, 0, 360, n).slice(0, -1), 14.3)
    for (let i = 0; i < k; i++) { const t = (i / k) * 2 * Math.PI, w = 0.24, p: XY = [x + (TR - 0.14) * Math.cos(t), y + (TR - 0.14) * Math.sin(t)]; post(brick, p[0], p[1], 0.15, w, 14.3, 14.85, t, ''); post(steel, p[0], p[1], 0.18, w + 0.02, 14.85, 14.93, t) }
    // the panel in its dark frame: a Viking ship, two gilded heads
    const cf = (dg: number, r = TR): Face => { const t = ((ang + dg) * Math.PI) / 180; return { x: x + r * Math.cos(t), y: y + r * Math.sin(t), nx: Math.cos(t), ny: Math.sin(t) } }
    const g = cf(0, TR + 0.02), pw = 0.58
    plate(steel, g, rect(-pw - 0.1, pw + 0.1, 9.25, 12.35), -0.5, 0.1)
    plate(stone, g, rect(-pw, pw, 9.75, 12.2), 0.1, 0.16)
    lathe(steel, x, y, [[TR, 12.3], [TR + 0.24, 12.32], [TR + 0.24, 12.42], [TR, 12.6]], n, 0, false)
    const F = (p: XY[]): XY[] => p.map(([u, v]: XY): XY => [u * pw, 9.75 + v * 2.45])
    plate(white, g, F([[-0.85, 0.56], [-0.5, 0.49], [0.1, 0.5], [0.55, 0.57], [0.85, 0.72], [0.78, 0.74], [0.45, 0.63], [-0.1, 0.58], [-0.7, 0.62]]), 0.16, D ? 0.25 : 0.22)
    plate(white, g, F([[-0.7, 0.86], [-0.4, 0.66], [0.35, 0.68], [0.45, 0.9], [0.0, 0.93]]), 0.16, 0.22)
    // Columbus: his gilded face under a broad cap, a dark profile beside him
    plate(gold, g, F([[-0.62, 0.05], [-0.1, 0.05], [0.0, 0.16], [0.02, 0.32], [-0.14, 0.4], [-0.58, 0.4], [-0.74, 0.32], [-0.72, 0.16]]), 0.16, 0.24)
    plate(brick, g, F([[0.3, 0.03], [0.85, 0.03], [0.85, 0.36], [0.55, 0.44], [0.3, 0.34], [0.32, 0.26], [0.16, 0.2], [0.32, 0.15]]), 0.16, 0.24)
    if (D) {
      bar(gold, g, F([[-0.12, 0.6]])[0], F([[-0.12, 0.96]])[0], 0.05, 0.16, 0.27); for (const v of [0.5, 0.95]) for (let i = 0; i < 4; i++) bar(steel, g, F([[-0.9 + i * 0.45, v - 0.03 * (i % 2)]])[0], F([[-0.45 + i * 0.45, v - 0.03 * ((i + 1) % 2)]])[0], 0.05, 0.16, 0.2, true)
      for (const [a, b, w, m] of [[[-0.78, 0.33], [0.06, 0.33], 0.1, gold], [[-0.36, 0.3], [-0.36, 0.18], 0.07, gold], [[-0.52, 0.12], [-0.2, 0.12], 0.05, steel], [[-0.6, 0.26], [-0.46, 0.255], 0.06, steel], [[-0.26, 0.255], [-0.12, 0.26], 0.06, steel], [[0.4, 0.3], [0.8, 0.3], 0.07, steel], [[0.3, 0.27], [0.4, 0.27], 0.05, steel]] as [XY, XY, number, Part][]) bar(m, g, F([a])[0], F([b])[0], w, 0.24, 0.3, true)
      ;[...'COLUMBUS'].forEach((c: string, i: number) => { for (const p of LETTERS[c]) for (let j = 0; j + 1 < p.length; j++) strip(gold, g, [-0.5 + i * 0.13 + p[j][0] * 0.14, 9.42 + p[j][1] * 0.2], [-0.5 + i * 0.13 + p[j + 1][0] * 0.14, 9.42 + p[j + 1][1] * 0.2], 0.03, 0.14) })
      box(steel, g, -pw - 0.16, pw + 0.16, 9.2, 9.32, 0, 0.18)
    } else plane(gold, g, rect(-0.5, 0.5, 9.45, 9.57), 0.17)
    // latticed lights under the panel and in the parapet storey
    for (const [z0, z1] of [[7.2, 8.45]]) { const q = cf(2, TR * 0.96); plate(stone, q, rect(-0.42, 0.42, z0 - 0.12, z1 + 0.14), -0.1, 0.13); plane(win, q, rect(-0.31, 0.31, z0, z1), 0.19); if (D) for (let i = 0; i < 3; i++) for (let j = 0; j < 5; j++) for (const s of [0, 1]) { const u = -0.31 + i * 0.207, z = z0 + ((z1 - z0) * j) / 5; strip(steel, q, [u + s * 0.207, z], [u + (1 - s) * 0.207, z + (z1 - z0) / 5], 0.022, 0.23) } }
    // the round pier beside the opening with its iron finial, the lintel, the way through
    lathe(brick, 2.98, -6.22, D ? [[0.44, 0], [0.44, 3.95]] : [[0.44, 0], [0.44, 3.9]], D ? 12 : 7, 0, false); const pf: XY = [2.62, -5.92]
    lathe(steel, pf[0], pf[1], [[0.2, 3.95], [0.2, 4.1], [0.12, 4.3], [0.17, 4.5], [0.05, 4.8], [0, 5.0]], D ? 8 : 5)
    const li: Wall = wall([4.3, -5.28], [3.3, -5.86]); box(brick, li, 0, li.l, 3.25, 4.1, -0.5, 0.12)
    const link: XY[] = [[3.2, -7.1], [4.75, -8.05], [5.75, -7.0], [4.36, -5.42], [3.4, -6.0]]
    deck(brick, link, 3.45, true); chain(brick, [link[1], link[2], link[3], link[4]], 3.45, 13.5); deck(steel, link, 13.5)
    chain(brick, [[4.75, -8.05], [3.4, -6.6]], 0, 3.6)
  }

  // ================================================================ BODY, ROOFS and the long way through
  const w3 = (p: XY, z: number): V3 => [p[0], p[1], z], sky: V3 = [0, 0, 900]
  const Aa = pt(A, UA, -0.02), Ba = pt(B, UB, -0.02), k: XY = [4.2, -12.5], m: XY = [-1.4, -16.4], a1: XY = [9.1, -19.4], e2: XY = [10.6, -17.05], c1: XY = [8.2, -20.4], c2: XY = [7.1, -21.7], c3: XY = [5.5, -16.6], c4: XY = [5.0, -18.7], c5: XY = [1.12, -19.73]
  const W2: XY = [0.43, -23.03], W3: XY = [2.0, -20.9], W1: XY = [-3.6, -17.3], e1: XY = [7.0, -12.4], zS = ZR - ((LB - UB) * (ZR - ZV)) / UB
  const east: XY[] = [e2, e1, [6.9, -10.95], [6.4, -9.5], [5.6, -9.1], [4.75, -8.05], [3.4, -6.6], T0]
  {
    const roof = (...q: [XY, number][]) => facing(brick, q.map(([p, z]: [XY, number]): V3 => w3(p, z)), sky)
    roof([Aa, ZR], [k, ZR], [V0, ZV]); roof([V0, ZV], [k, ZR], [m, ZR]); roof([V0, ZV], [m, ZR], [Ba, ZR])
    roof([Ba, ZR], [m, ZR], [S0, zS]); roof([m, ZR], [W1, ZR], [S0, zS])
    deck(stone, [m, W1, W2, W3], ZR)
    roof([m, ZR], [k, ZR], [c3, 17.55], [c5, 17.55]); roof([k, ZR], [a1, ZR], [c1, 17.55], [c3, 17.55]); roof([c3, 17.55], [c1, 17.55], [c2, 14.65], [c4, 14.65]); roof([c5, 17.55], [c3, 17.55], [c4, 14.65], [W3, 14.65])
    const zE = [14.05, 14.3, 14.4, 14.5, 14.6, 14.7, 14.85, 15.0]
    for (let i = 0; i + 1 < east.length; i++) { const [p, q] = [east[i], east[i + 1]], near = i < 1 ? a1 : i < 3 ? k : Aa; roof([p, zE[i]], [q, zE[i + 1]], [near, ZR]); brick.quad(w3(p, 0), w3(q, 0), w3(q, zE[i + 1]), w3(p, zE[i])) }
    roof([a1, ZR], [e1, 14.3], [k, ZR]); roof([k, ZR], [[6.4, -9.5], 14.5], [Aa, ZR])
    // the seam wall to the Atlantis house, the walls of the flat wing behind it
    brick.quad(w3(S0, 0), w3(W2, 0), w3(W2, ZR), w3([-3.6, -17.3], ZR)); brick.tri(w3(S0, 0), w3([-3.6, -17.3], ZR), w3(S0, zS))
    chain(brick, [W2, W3, m], 11.5, ZR)
    // where the rear roof falls to the flat ones
    chain(brick, [W3, c4, c2], 11.5, 14.65)
    { const p = [w3(c2, 13), w3(e2, 13), w3(e2, 14.05), w3(a1, ZR), w3(c1, 17.55), w3(c2, 14.65)]; for (let i = 1; i < 5; i++) facing(brick, [p[0], p[i], p[i + 1]], [40, -40, 14]) }
  }
  {
    // the flat wings
    const h0: XY = [5.8, -22.05], h1: XY = [14.6, -29.94], x0: XY = [18.01, -32.99], x1: XY = [20.9, -29.4], y0: XY = [18.2, -27.2], y1: XY = [20.4, -24.75], q0: XY = [5.18, -21.5]
    const lowW: XY[] = [W2, [1.74, -22.35], [2.79, -23.89], q0, h0, c2, c4, W3]
    chain(brick, lowW.slice(0, 5), 0, 12.05); deck(stone, lowW, 12.05); kerb(steel, lowW.slice(0, 5), 0.25, 12.05, 12.0, 12.2, false, true, 0.05)
    const mid: XY[] = [h0, h1, y0, y1, [18.8, -23.2], [15.4, -20.9], e2, c2]
    chain(brick, [h0, h1], 0, 13.35); chain(brick, [h1, y0], 12.4, 13.35); chain(brick, [y0, y1], 5.6, 13.35); chain(brick, [y1, [18.8, -23.2], [15.4, -20.9], e2], 0, 13.35); chain(brick, [c2, h0], 12, 13.35)
    deck(stone, mid, 13.35); kerb(steel, mid.slice(0, 7), 0.25, 13.35, 13.3, 13.5, false, true, 0.05)
    const end: XY[] = [h1, x0, x1, y0], low: XY[] = [y0, x1, [22.2, -30.4], [23.9, -28.2], y1]
    chain(brick, [h1, x0], 0, 12.65); chain(brick, [x1, y0], 5.6, 12.65); deck(stone, end, 12.65); chain(brick, low.slice(1), 0, 5.75); deck(stone, low, 5.75)
    // the way through, vaulted, from the front arch to the arch at the rear
    const r = wall(x0, x1), uc = 1.65, n = D ? 12 : 6, half = Array.from({ length: n + 1 }, (_: unknown, i: number): XY => { const a = Math.PI - (i * Math.PI) / n; return [Math.cos(a), zs + pr * Math.sin(a)] }), prof: XY[] = [[-1, 0], ...half, [1, 0]]
    relief(brick, r, [[0, 0], ...prof.map(([a, z]: XY): XY => [uc + a * pr, z]), [r.l, 0], [r.l, 12.65], [0, 12.65]], 0, [])
    const st: [XY, XY][] = [[pt(B, pc - pr), pt(B, pc + pr)], [[6.38, -18.62], [4.82, -20.58]], [pt(r, uc + pr), pt(r, uc - pr)]], P = (i: number, [a, z]: XY): V3 => { const [p, q] = st[i], t = (a + 1) / 2; return [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, z] }
    for (let i = 0; i < 2; i++) for (let j = 0; j + 1 < prof.length; j++) { const c = P(i, [0, 1.5]), d = P(i + 1, [0, 1.5]); facing(brick, [P(i, prof[j]), P(i, prof[j + 1]), P(i + 1, prof[j + 1]), P(i + 1, prof[j])], [(c[0] + d[0]) / 2, (c[1] + d[1]) / 2, 1.5]) }
    // invented: windows of the yard sides, which no photo shows
    for (const z of [2.2, 5.6, 9.0]) { const g = wall([18.8, -23.2], [15.4, -20.9]); plane(win, g, rect(1.2, 2.9, z, z + 1.7), 0.07) }
  }
  return M
}
export const spec = (m: Mats): [Part, MaterialSpec][] => [
  [m.brick, BRICK],
  [m.stone, finish('sandstone', 0xa99a83)],
  [m.steel, finish('copper-patina', 0x5f807c)],
  [m.gold, finish('gilding', 0xc6a24c, 0.5)],
  [m.white, finish('porcelain', 0xe4e2da)],
  [m.win, PALETTE.window],
]
if (import.meta.main) write('bremen-haus-des-glockenspiels', [6.5, -18.5], 150, spec(build(false)), spec(build(true)))
