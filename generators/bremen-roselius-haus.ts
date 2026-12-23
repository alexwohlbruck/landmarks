/**
 * Ludwig-Roselius-Haus, Bremen (53.0750234, 8.8058495; OSM way 164333542,
 * Q1954717), Boettcherstrasse 6, a museum of older art.
 *
 * Merchant's house of 1588: a stepped gable of brick and sandstone, rows of
 * leaded lights with green shutters, wrought wall anchors, loading doors up the
 * middle and a carved portal; its steep roof ends in a second stepped gable to
 * the north-east.
 *
 * Frame: the shared plan of the four houses, metres east (E) and north (N) of
 * 53.0750, 8.8057 (see bremen-modersohn-haus.ts, whose kit this uses). z = 0 is
 * the lowest drawn ground, the street is at 0.3.
 * Anchor E 10.0, N 2.6; bearing 74.3.
 * Seams: 0.65 m back from the line it shares with the Modersohn house
 * (E 9.9 N 11.6 - E 20.0 N 0.5). The opening to the Hoetger-Hof beside its front
 * belongs to the Haus des Glockenspiels.
 *
 * Measured
 *   Plan: OSM (c) OpenStreetMap contributors, ODbL.
 *   Eaves, ridges and flat roofs: LoD2 building model; roof layout: DOP20
 *     orthophoto 2023; both Landesamt GeoInformation Bremen, CC BY 4.0.
 *     https://gdi2.geo.bremen.de/inspire/download/LoD/data/LOD2_CITYGML_HB.zip
 *     https://geodienste.bremen.de/wms_dop20_2023
 *   The front: from cameras fitted to the photos. The four visible tiers of
 *     the north-east gable: from three photos fitted together.
 *   The street eaves (OSM wall line) run 4 degrees off the ridge (LoD2, and
 *     sunlit in the orthophoto), so the street slope is slightly warped.
 * Estimated: relief depths, the window spacing on the street side, the foot of
 *   the north-east gable, hidden behind the terrace wall.
 * Invented: the windows of the court side and the south-east end. No open photo
 *   shows them.
 * Simplified: the carving of the portal, the door in the shutters' colour.
 * Low model: flat windows without bars, plain anchors, no small carving.
 *
 * Photos, https://commons.wikimedia.org/wiki/File:<title>
 *   Roseliushaus - LfD1501 - jh15.jpg - Godewind, CC BY-SA 4.0
 *   Bremen, Böttcherstraße, das Roseliushaus.JPG - Dguendel, CC BY 4.0
 *   Roselius- Haus.JPG - Kiwi05, CC BY-SA 3.0
 *   Boettcherstr image 0038.jpg - Rami Tarawneh, CC BY 2.5
 *   Boettcherstr image 0043.jpg - Rami Tarawneh, CC BY 2.5
 *   Boettcherstr image 0044.JPG - Rami Tarawneh, CC BY 2.5
 *   Boettcherstr image 0048.jpg - Rami Tarawneh, CC BY 2.5
 *   Bremen, Böttcherstraße, Ludwig-Roselius-Museum -- 2021 -- 6406.jpg - Dietmar Rabich, CC BY-SA 4.0
 *   Boettcherstrasse08b.jpg - Jürgen Howaldt, CC BY-SA 2.0 de
 *   Bremen bei Nacht - Böttcherstrasse (03).jpg - Jürgen Howaldt, CC BY-SA 3.0 de
 *   Court between Glockenspiel House and Ludwig Roselius Museum at Böttcherstraße.jpg - Vasyatka1, CC BY-SA 4.0
 *   Blick auf das Paula Modersohn-Becker Museum aus der Böttcherstraße.jpg - PMBM, CC BY-SA 3.0
 *   Altstadt, Bremen, Germany - panoramio (35).jpg - Aaron Zhu, CC BY-SA 3.0
 *   Edificios de la Böttcherstraße.jpg - Günther Schreiner, CC BY-SA 4.0
 *   Böttcherstraße2.jpg - Xocolatl, Public Domain
 *   Paula Modersohn-Becker Museum - Terasse jh15.jpg - Godewind, CC BY-SA 4.0
 *   View of Böttcherstraße in Bremen (01).jpg - Vasyatka1, CC BY-SA 4.0
 *   Bremen, Böttcherstraße, das Paula Modersohn-Becker Museum.JPG - Dguendel, CC BY 4.0
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type Cut, type Face, type XY, at, band, bar, box, disc, facing, lathe, open, plane, plate, post, rect, relief, rim, round, strip } from './bremen-liebfrauenkirche'
import { BRICK, IRON, TILE, chain, coil, deck, inset, kerb, pt, wall, write } from './bremen-modersohn-haus'

type Mats = { brick: Part; stone: Part; dark: Part; tile: Part; wood: Part; win: Part }
const G = 0.3 // street
const N0: XY = [9.42, 11.16], E0: XY = [19.09, 0.54], W0: XY = [2.1, 3.0], F1: XY = [4.4, -5.2] // north (at the seam), east, west and front right corners
const ZE = 10.2, ZR = 18.3 // eaves, ridge
const R0: XY = [3.28, -1.2], R1: XY = [12.54, 7.73] // the ridge

export type Pane = { stone: Part; dark: Part; win: Part; D: boolean }
/** Leaded lights in one stone frame: the frame flush, the lights set back, thin glazing bars. */
export function lights(k: Pane, f: Face, us: [number, number][], z0: number, z1: number, rows: number, t = 0.13, transom = 0): Cut[] {
  const a = us[0][0], b = us[us.length - 1][1]
  if (!k.D) { plane(k.stone, f, rect(a - t, b + t, z0 - t, z1 + t), 0.07); for (const [u, v] of us) plane(k.win, f, rect(u, v, z0, z1), 0.13); return [] }
  for (const [u, v] of us) {
    const n = Math.max(1, Math.round((v - u) / 0.24)), g = -0.13
    for (let i = 1; i < n; i++) strip(k.dark, f, [u + ((v - u) * i) / n, z0], [u + ((v - u) * i) / n, z1], 0.03, g)
    for (let i = 1; i < rows; i++) strip(k.dark, f, [u, z0 + ((z1 - z0) * i) / rows], [v, z0 + ((z1 - z0) * i) / rows], 0.03, g)
    if (transom) box(k.stone, f, u, v, z0 + (z1 - z0) * transom - 0.05, z0 + (z1 - z0) * transom + 0.05, -0.19, 0.0, 'lr')
  }
  plate(k.stone, f, rect(a - t, b + t, z1, z1 + t), 0, 0.06); plate(k.stone, f, rect(a - t - 0.04, b + t + 0.04, z0 - t, z0), 0, 0.09)
  for (const [u, v] of [[a - t, a], [b, b + t]]) plate(k.stone, f, rect(u, v, z0, z1), 0, 0.06)
  for (let i = 0; i + 1 < us.length; i++) plate(k.stone, f, rect(us[i][1], us[i + 1][0], z0, z1), 0, 0.06)
  return us.map(([u, v]: [number, number]): Cut => ({ p: rect(u, v, z0, z1), d: -0.19, m: k.win, side: k.stone }))
}
/** A fleur-de-lis wall anchor on its iron strap. */
export function lily(m: Part, f: Face, u: number, z: number, D: boolean, k = 1) {
  if (!D) { box(m, f, u - 0.05, u + 0.05, z - 0.45 * k, z + 0.42 * k, 0, 0.16); return }
  box(m, f, u - 0.022, u + 0.022, z - 0.5 * k, z + 0.42 * k, 0, 0.2)
  for (const s of [-1, 1]) for (const [a, b] of [[[0, 0.02], [0.1, 0.16]], [[0.1, 0.16], [0.17, 0.12]], [[0.17, 0.12], [0.16, 0.04]]] as [XY, XY][]) bar(m, f, [u + s * a[0] * k, z + a[1] * k], [u + s * b[0] * k, z + b[1] * k], 0.045, 0.14, 0.18, true, true)
}
/** A plank shutter with its two straps. */
export function shutter(m: Part, f: Face, u0: number, u1: number, z0: number, z1: number, D: boolean) {
  box(m, f, u0, u1, z0, z1, 0, D ? 0.09 : 0.13)
  if (D) for (const t of [0.14, 0.86]) box(m, f, u0 + 0.03, u1 - 0.03, z0 + (z1 - z0) * t - 0.03, z0 + (z1 - z0) * t + 0.03, 0.09, 0.13)
}
/** A shallow blind arch of upright bricks. */
export function blind(m: Part, f: Face, c: number, hw: number, z: number, D: boolean, h = 0.62) {
  const n = 8, p = Array.from({ length: n + 1 }, (_: unknown, i: number): XY => { const t = 1 - (2 * i) / n; return [c + hw * t, z + h * (1 - t * t)] })
  if (!D) return
  for (let i = 0; i < n; i++) if (i % 2 === 0 || n < 8) bar(m, f, p[i], p[i + 1], 0.24, 0, 0.07, true)
  for (let i = 1; i < n; i += 2) bar(m, f, p[i], p[i + 1], 0.24, 0, 0.11, true)
}
/** A small brick pinnacle with a stone hood and a vane. */
export function pinnacle(m: { brick: Part; stone: Part; dark: Part }, p: XY, a: number, z0: number, z1: number, D: boolean, vane = 1) {
  post(m.brick, p[0], p[1], 0.17, 0.17, z0, z1, a, ''); post(m.stone, p[0], p[1], 0.26, 0.26, z1, z1 + 0.1, a)
  const c = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]: number[]): V3 => [p[0] + 0.24 * (x * Math.cos(a) - y * Math.sin(a)), p[1] + 0.24 * (x * Math.sin(a) + y * Math.cos(a)), z1 + 0.1]), t: V3 = [p[0], p[1], z1 + 0.42]
  for (let i = 0; i < 4; i++) m.stone.tri(c[i], c[(i + 1) % 4], t)
  if (vane && D) post(m.dark, p[0], p[1], 0.022, 0.022, z1 + 0.35, z1 + 0.35 + vane, a)
}

export function build(D: boolean): Mats {
  const M: Mats = { brick: new Part(), stone: new Part(), dark: new Part(), tile: new Part(), wood: new Part(), win: new Part() }
  const { brick, stone, dark, tile, wood, win } = M, K: Pane = { stone, dark, win, D }

  // ================================================================ THE GABLE of 1588
  const f = wall(W0, F1), L = f.l, Z = (z: number) => z + G
  {
    const T: XY[] = [[L, 12.5], [7.88, 12.5], [7.88, 14.7], [6.78, 14.7], [6.78, 16.4], [5.96, 16.4], [5.96, 17.6], [5.02, 17.6], [5.02, 19.0], [3.7, 19.0], [3.7, 17.6], [2.76, 17.6], [2.76, 16.4], [2.0, 16.4], [2.0, 14.7], [1.0, 14.7], [1.0, 12.5], [0, 12.5]]
    const cuts: Cut[] = []
    // shuttered rows, first and second floor: [shutters], [lights] in groups
    const row = (z0: number, z1: number, sh: [number, number][], li: [number, number][][]) => {
      for (const [a, b] of sh) shutter(dark, f, a, b, z0 - 0.04, z1 + 0.04, D)
      for (const g of li) cuts.push(...lights(K, f, g, z0, z1, 4, 0.08))
    }
    row(Z(6.58), Z(7.62), [[0.42, 1.0], [1.76, 2.18], [3.27, 3.76], [4.88, 5.4], [6.68, 7.18], [7.92, 8.44]], [[[1.14, 1.68]], [[2.28, 2.7], [2.82, 3.2]], [[3.84, 4.26], [4.4, 4.82]], [[5.48, 5.92], [6.08, 6.56]], [[7.26, 7.82]]])
    row(Z(8.9), Z(9.85), [[0.62, 1.1], [1.66, 2.13], [3.34, 3.82], [4.92, 5.42], [6.57, 7.08], [7.78, 8.36]], [[[1.2, 1.6]], [[2.24, 2.7], [2.82, 3.27]], [[3.9, 4.3], [4.43, 4.85]], [[5.5, 5.94], [6.04, 6.48]], [[7.16, 7.7]]])
    row(Z(11.0), Z(12.05), [[1.02, 1.52], [2.08, 2.47], [3.53, 3.84], [4.86, 5.3], [6.5, 6.98], [7.45, 7.96]], [[[1.63, 2.02]], [[2.57, 2.95], [3.08, 3.44]], [[5.4, 5.84], [5.95, 6.4]], [[7.06, 7.38]]])
    row(Z(13.3), Z(14.18), [[2.07, 2.66], [6.05, 6.7]], [[[2.8, 3.36]], [[5.36, 5.93]]])
    row(Z(15.15), Z(15.82), [[2.9, 3.22], [5.42, 5.8]], [[[3.32, 3.68]], [[5.02, 5.32]]])
    // the loading doors up the middle, in stone
    for (const [z0, z1] of [[10.32, 12.08], [12.48, 14.3], [14.68, 16.2]]) { box(stone, f, 3.8, 4.9, Z(z0) - 0.06, Z(z1) + 0.1, 0, D ? 0.05 : 0.07); box(dark, f, 3.93, 4.78, Z(z0), Z(z1), 0.05, 0.14); if (D) for (const t of [0.12, 0.88]) box(dark, f, 3.93, 4.5, Z(z0 + (z1 - z0) * t) - 0.03, Z(z0 + (z1 - z0) * t) + 0.03, 0.14, 0.18) }
    // the hoist's hood
    for (const s of [4.05, 4.6]) box(dark, f, s, s + 0.07, Z(16.42), Z(17.6), 0, 0.75)
    { const a = (u: number, z: number, d: number) => at(f, u, Z(z), d), far = at(f, 4.36, 40, 0); for (const w of [-1, 1]) facing(dark, [a(4.36, 18.12, 0), a(4.36, 18.12, 0.85), a(4.36 + w * 0.42, 17.6, 0.85), a(4.36 + w * 0.42, 17.6, 0)], far); dark.tri(a(3.94, 17.6, 0.85), a(4.78, 17.6, 0.85), a(4.36, 18.12, 0.85)); facing(dark, [a(3.94, 17.6, 0), a(4.78, 17.6, 0), a(4.78, 17.6, 0.85), a(3.94, 17.6, 0.85)], [far[0], far[1], -40]); plane(dark, f, rect(4.12, 4.6, Z(16.45), Z(17.6)), 0.06); post(dark, ...pt(f, 4.36, 0.5), 0.04, 0.04, Z(16.7), Z(17.6), 0) }
    // ground floor: the tall window, the portal with its window, the two at the right
    cuts.push(...lights(K, f, [[0.98, 1.5], [1.6, 2.1], [2.2, 2.68]], Z(2.2), Z(4.8), 8, 0.1), ...lights(K, f, [[3.86, 4.28], [4.4, 4.82]], Z(4.25), Z(5.2), 4, 0.12), ...lights(K, f, [[6.52, 6.98], [7.08, 7.54]], Z(3.65), Z(5.05), 6, 0.12), ...lights(K, f, [[6.6, 7.02], [7.14, 7.58]], Z(1.0), Z(2.45), 5, 0.12))
    for (const u of [3.02, 5.63]) box(stone, f, u - 0.18, u + 0.18, Z(4.15), Z(5.52), 0, 0.07)
    if (D) { // the forged grille on the lower right window
      const zl = Z(0.92), zh = Z(2.55); for (let i = 0; i < 4; i++) { const u = 6.55 + i * 0.27; for (const s of [-1, 1]) for (let j = 0; j < 3; j++) { const a: XY = [u + (s > 0 ? 0 : 0.27), zl + ((zh - zl) * j) / 3], b: XY = [u + (s > 0 ? 0.27 : 0), zl + ((zh - zl) * (j + 1)) / 3]; bar(dark, f, a, b, 0.035, 0.1, 0.13, false, true) } }
    }
    const pc = 4.335, pr = 1.055, zs = Z(2.55), zt = zs + pr, n = D ? 10 : 5, hole = round(pc, pr, 0, zt, n)
    if (D) {
      cuts.push({ p: hole, d: -0.55, m: win, side: stone })
      plate(stone, f, [[2.82, 0], [pc - pr, 0], ...[...hole.slice(2), hole[0]].reverse().slice(1), [pc + pr, 0], [5.85, 0], [5.85, Z(4.0)], [2.82, Z(4.0)]] as XY[], 0, 0.12, (a: XY, b: XY) => a[1] === 0 && b[1] === 0)
      box(stone, f, 2.76, 5.91, Z(3.98), Z(4.12), 0, 0.2)
      for (const u of [pc - pr, pc - 0.03, pc + pr - 0.07]) box(dark, f, u, u + 0.07, G, zs - 0.1, -0.55, -0.46, 'bt')
      box(dark, f, pc - pr, pc + pr, zs - 0.14, zs + 0.12, -0.55, -0.42, 'lr'); for (const u of [-0.5, 0, 0.5]) strip(dark, f, [pc + u, zs + 0.12], [pc + u, zs + Math.sqrt(pr * pr - u * u) - 0.02], 0.04, -0.5)
      box(dark, f, pc - pr, pc + pr, G, G + 0.1, -0.55, -0.46, 'lr')
      // carved blocks in oxblood and stone on the piers and round the arch
      for (const u of [3.05, 5.62]) for (let i = 0; i < 9; i++) { const z = Z(0.55) + i * 0.375; if (i === 5) { box(stone, f, u - 0.24, u + 0.24, z - 0.02, z + 0.17, 0, 0.24); continue } box(wood, f, u - 0.18, u + 0.18, z, z + 0.31, 0.12, 0.18); if (i % 2) for (const a of [-0.1, 0.02]) for (const b of [0.04, 0.17]) box(stone, f, u + a, u + a + 0.08, z + b, z + b + 0.09, 0.18, 0.24); else box(stone, f, u - 0.08, u + 0.08, z + 0.09, z + 0.21, 0.18, 0.24) }
      for (let i = 0; i < 9; i++) { const a = ((i + 0.5) / 9) * Math.PI, d = 0.14, p: XY = [pc + (pr + 0.19) * Math.cos(a + d), zs + (pr + 0.19) * Math.sin(a + d)], q: XY = [pc + (pr + 0.19) * Math.cos(a - d), zs + (pr + 0.19) * Math.sin(a - d)]; bar(wood, f, p, q, 0.24, 0.12, 0.18, true); const c: XY = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; plate(stone, f, disc(c[0], c[1], 0.07, 6), 0.18, 0.24) }
      for (const s of [-1, 1]) { plate(wood, f, disc(pc + s * 1.13, Z(3.68), 0.17, 6), 0.12, 0.2); plate(stone, f, disc(pc + s * 1.13, Z(3.68), 0.08, 6), 0.2, 0.26) }
      box(stone, f, 3.2, 5.45, 0, G + 0.02, 0, 0.25)
    } else {
      plate(stone, f, [[2.82, 0], [5.85, 0], [5.85, Z(4.1)], [2.82, Z(4.1)]], 0, 0.08); plane(win, f, hole, 0.15); plane(dark, f, rect(pc - pr, pc + pr, zs - 0.14, zs + 0.12), 0.21)
      for (const u of [3.05, 5.62]) for (const i of [0, 2, 4]) plane(wood, f, rect(u - 0.18, u + 0.18, Z(0.6) + i * 0.6, Z(1.15) + i * 0.6), 0.14)
    }
    relief(brick, f, [[0, 0], [L, 0], ...T], 0, cuts)
    // its back over the roof, its edges, the copings
    plane(brick, f, [[0, 10.4], [L, 10.4], ...T], -0.42, [], true); rim(brick, f, [[0, 0], [L, 0], ...T], -0.42, 0, false, (a: XY, b: XY) => a[1] === 0 && b[1] === 0)
    const steps: [number, number, number][] = [[0, 1.0, 12.5], [1.0, 2.0, 14.7], [2.0, 2.76, 16.4], [2.76, 3.7, 17.6], [3.7, 5.02, 19.0], [5.02, 5.96, 17.6], [5.96, 6.78, 16.4], [6.78, 7.88, 14.7], [7.88, L, 12.5]]
    for (const [a, b, z] of steps) { const l = a < 4 ? 0.07 : 0, r = b > 4.6 ? 0.07 : 0; box(stone, f, a - l, b + r, z, z + 0.1, -0.5, 0.09); plane(stone, f, rect(a - l, b + r, z, z + 0.1), -0.5, [], true) }
    const ang = Math.atan2(f.ny, f.nx)
    for (const [u, z, v] of [[1.19, 14.8, 1.0], [7.69, 14.8, 1.0], [2.95, 17.7, 0.9], [5.77, 17.7, 0.9], [4.36, 19.1, 0.9]]) pinnacle(M, pt(f, u, -0.2), ang, z, z + 0.42, D, v)
    // string courses, anchors, blind arches
    for (const [z, a, b] of [[5.58, 0.55, L], [7.8, 0.5, L], [10.0, 0.5, L], [12.35, 1.0, 7.88], [14.5, 2.0, 6.78]]) box(stone, f, a, b, Z(z), Z(z) + 0.09, 0, D ? 0.11 : 0.13, '')
    if (D) {
      for (const u of [0.7, 3.02, 5.63, 8.2]) lily(dark, f, u, Z(5.82), D); for (const u of [0.78, 3.45, 5.15, 7.95]) lily(dark, f, u, Z(8.0), D); for (const u of [0.72, 3.45, 5.2, 7.98]) lily(dark, f, u, Z(10.2), D); for (const u of [2.28, 3.63, 5.08, 6.72]) lily(dark, f, u, Z(12.5), D); for (const u of [3.6, 5.1]) { lily(dark, f, u, Z(14.62), D, 0.8); lily(dark, f, u + (u < 4 ? 0.12 : -0.1), Z(16.62), D, 0.8) }
      for (const c of [1.75, 4.36, 6.95]) blind(brick, f, c, 1.1, Z(5.72), D); for (const c of [1.45, 2.75, 4.3, 5.85, 7.25]) blind(brick, f, c, 0.62, Z(7.95), D, 0.42); for (const c of [1.45, 2.7, 6.0, 7.25]) blind(brick, f, c, 0.6, Z(10.15), D, 0.42); for (const c of [2.95, 5.85]) blind(brick, f, c, 0.55, Z(12.5), D, 0.4)
      for (let i = 0; i < 12; i++) { box(stone, f, 0, 0.36, Z(0.75) + i * 0.79, Z(1.05) + i * 0.79, 0, 0.06) }
    } else for (const [z, us] of [[5.8, [0.7, 3.02, 5.63, 8.2]], [8.0, [0.78, 3.45, 5.15, 7.95]], [10.2, [0.72, 3.45, 5.2, 7.98]]] as [number, number[]][]) for (const u of us) lily(dark, f, u, Z(z), D)
  }

  // ================================================================ THE STREET SIDE
  {
    const g = wall(N0, W0), l = g.l, cuts: Cut[] = []
    for (const u of [1.0, 3.75, 6.5, 9.0]) cuts.push(...lights(K, g, [[u, u + 0.52], [u + 0.62, u + 1.14], [u + 1.24, u + 1.76]], Z(7.5), Z(9.05), 6, 0.12))
    for (const u of [9.35, 7.55]) cuts.push(...lights(K, g, [[u, u + 0.36], [u + 0.44, u + 0.8], [u + 0.88, u + 1.24]], Z(2.2), Z(4.75), 8, 0.1))
    for (const u of [5.45, 3.45]) cuts.push(...lights(K, g, [[u, u + 0.55], [u + 0.67, u + 1.22]], Z(2.75), Z(4.55), 6, 0.12), ...lights(K, g, [[u, u + 0.55], [u + 0.67, u + 1.22]], Z(0.8), Z(2.3), 5, 0.12))
    const sh = [0.9, 2.55, 4.2, 5.85, 7.5, 9.15]
    for (const u of sh) { box(wood, g, u, u + 0.7, Z(5.75), Z(6.75), 0, 0.08); if (D) blind(brick, g, u + 0.35, 0.42, Z(6.78), D, 0.14); else plate(brick, g, [[u - 0.1, Z(6.75)], [u + 0.8, Z(6.75)], [u + 0.35, Z(7.0)]], 0, 0.14) }
    if (D) { for (const u of [2.7, 4.1, 6.1, 8.2, 9.9]) blind(brick, g, u, 0.78, Z(4.98), D, 0.5); for (const u of [3.3, 5.15, 7.15, 9.1]) box(dark, g, u, u + 0.05, Z(4.6), Z(5.5), 0, 0.08) }
    // the carved door with the two figures over it
    const d0 = 1.55, d1 = 2.5
    if (D) {
      cuts.push({ p: rect(d0, d1, 0, Z(2.2)), d: -0.22, m: wood, side: stone })
      for (const [a, b, z0, z1] of [[d0 - 0.2, d0, 0, 2.3], [d1, d1 + 0.2, 0, 2.3], [d0 - 0.28, d1 + 0.28, 2.3, 2.45], [d0 - 0.2, d0 - 0.06, 2.45, 3.25], [d1 + 0.06, d1 + 0.2, 2.45, 3.25], [1.97, 2.08, 2.45, 3.25], [d0 - 0.36, d1 + 0.36, 3.25, 3.42]]) box(stone, g, a, b, z0 ? Z(z0) : 0, Z(z1), 0, z0 > 2.2 && z0 !== 2.45 ? 0.12 : 0.08)
      for (const c of [1.73, 2.32]) { plane(wood, g, rect(c - 0.24, c + 0.25, Z(2.45), Z(3.25)), 0.035); for (const [a, b, w] of [[[0.02, 0.05], [-0.03, 0.4], 0.16], [[-0.03, 0.4], [0.04, 0.62], 0.13], [[0.04, 0.5], [0.17, 0.66], 0.06], [[-0.02, 0.5], [-0.15, 0.4], 0.06]] as [XY, XY, number][]) bar(stone, g, [c + a[0], Z(2.47) + a[1]], [c + b[0], Z(2.47) + b[1]], w, 0.03, 0.13, true); plate(stone, g, disc(c + 0.05, Z(3.14), 0.06, 6), 0.03, 0.13) }
      box(wood, g, d0 + 0.17, d1 - 0.17, Z(0.35), Z(0.95), -0.22, -0.16); box(wood, g, d0 + 0.17, d1 - 0.17, Z(1.05), Z(2.0), -0.22, -0.16); plate(dark, g, disc(d0 + 0.47, Z(1.35), 0.06, 6), -0.16, -0.1)
    } else { box(stone, g, d0 - 0.2, d1 + 0.2, 0, Z(3.4), 0, 0.08); plane(wood, g, rect(d0, d1, 0, Z(2.2)), 0.14); plane(wood, g, rect(d0, d1, Z(2.55), Z(3.2)), 0.14) }
    relief(brick, g, rect(0, l, 0, ZE), 0, cuts)
    if (D) for (let i = 0; i < 11; i++) box(stone, g, l - (i % 2 ? 0.5 : 0.34), l, Z(0.75) + i * 0.79, Z(1.05) + i * 0.79, 0, 0.06)
    // corbelled eaves and the gutter
    for (const [z, d] of [[9.6, 0.1], [9.75, 0.2], [9.9, 0.3]]) box(brick, g, 0, l - 0.02, z, z + 0.15, 0, d, 'b'.slice(z < 9.7 ? 1 : 1)); box(dark, g, 0, l - 0.02, 10.05, 10.25, 0, 0.46)
  }

  // ================================================================ ROOF, back
  const S0: XY = [6.6, -5.4], S1: XY = [15.91, 4.03]
  {
    const v = (p: XY, z: number): V3 => [p[0], p[1], z]
    const a = v(pt(wall(W0, F1), 0, -0.2), ZE), b = v(R0, ZR), c = v(pt(wall(W0, F1), L, -0.2), 11.2), n = v(N0, ZE), r = v(R1, ZR)
    const g = wall(N0, W0), eav = (u: number): V3 => at(g, u, ZE + 0.04, 0.4)
    const low = (p: XY, q: V3): V3 => [p[0] + (p[0] - q[0]) * 0.015, p[1] + (p[1] - q[1]) * 0.015, ZE - (ZR - ZE) * 0.015], eS0 = low(S0, b), eS1 = low(S1, r) // the court slope laps over its wall and the flat roof
    facing(tile, [eav(0.0), eav(g.l - 0.1), a, n], [0, 20, 80]); facing(tile, [b, c, eS0], [20, -20, 60])
    // The eaves are not parallel to the ridge (4 and 1.5 degrees off), so both slopes are warped. They are drawn
    // course by course on straight lines from gable to gable; two large triangles would swallow the courses.
    const rows = D ? 13 : 6, step = D ? 0.07 : 0
    const mix = (p: V3, q: V3, k: number): V3 => [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k, p[2] + (q[2] - p[2]) * k]
    for (const [p, q, s, t, m] of [[n, a, r, b, 1], [eS1, eS0, r, b, -1]] as [V3, V3, V3, V3, number][]) for (let i = 0; i < rows; i++) {
      const A = mix(p, s, i / rows), B = mix(q, t, i / rows), h = i ? step : 0, lift = (w: V3): V3 => [w[0] - 0.62 * h * m, w[1] + 0.62 * h * m, w[2] + h]
      if (h) facing(tile, [A, B, lift(B), lift(A)], [m * -40 + A[0], m * 40 + A[1], A[2] + 5])
      if (h && m < 0) facing(tile, [B, lift(B), mix(q, t, (i + 1) / rows)], [B[0] - 40, B[1] - 40, B[2]]) // this end stands free beside the gable
      facing(tile, [lift(A), lift(B), mix(q, t, (i + 1) / rows), mix(p, s, (i + 1) / rows)], [m * -40 + A[0], m * 40 + A[1], A[2] + 60])
    }
    { const h = wall([R0[0] + 0.3, R0[1] + 0.3], [R1[0] - 0.3, R1[1] - 0.3]), e = wall([R1[0] - 0.3, R1[1] - 0.3], [R0[0] + 0.3, R0[1] + 0.3]); for (const w of [h, e]) box(tile, w, 0, w.l, ZR - 0.25, ZR + 0.1, -0.01, 0.12) }
    // the block over the court entry, behind the turret of the next house
    const T: XY[] = [[4.42, -5.27], [5.9, -6.9], [6.8, -6.3], [5.6, -3.4]]
    chain(brick, [F1, ...T.slice(1, 3)], 0, 12.0); chain(brick, [T[2], T[3], [4.3, -4.0]], 9, 12.0); kerb(dark, T, 0.25, 12.0, 11.8, 12.12, true, false, 0.05); deck(dark, inset(T, 0.2, true), 11.85)
    // the court side and the flat roofs behind
    const C0: XY = [6.8, -6.3], C1: XY = [9.0, -4.45], C2: XY = [10.3, -5.8], C3: XY = [11.07, -6.62], X0: XY = [12.0, -4.0], X1: XY = [11.5, -0.44]
    const w1 = wall(C0, C1), w2 = wall(C1, C2), cc: Cut[] = []
    for (const z of [1.2, 4.6, 7.6]) cc.push(...lights(K, w1, [[0.7, 1.2], [1.35, 1.85]], Z(z), Z(z + 1.4), 5, 0.12)) // invented: no photo of the court side
    relief(brick, w1, rect(0, w1.l, 0, ZE), 0, cc); chain(brick, [C1, C2], 0, ZE); chain(brick, [C2, C3, E0], 0, 5.4)
    chain(brick, [C2, X0, X1, S1], 5.0, ZE)
    { const e = wall(X1, S1); for (const u of [1.2, 3.6]) plane(win, e, rect(u, u + 1.3, 6.6, 8.6), 0.07) } // invented
    const hi: XY[] = [S0, C0, C1, C2, X0, X1]; deck(dark, hi, ZE - 0.02); kerb(dark, [C0, C1, C2, X0, X1], 0.25, ZE, ZE - 0.1, ZE + 0.12, false, true, 0.05)
    const lo: XY[] = [C2, C3, E0, S1, X1, X0]; deck(dark, lo, 5.4); kerb(dark, [C2, C3, E0], 0.25, 5.4, 5.3, 5.55, false, true, 0.05)
    void w2
  }

  // ================================================================ THE NORTH-EAST GABLE, over the Modersohn house's terrace
  {
    const e = wall(E0, N0), l = e.l, uS = l - 9.64, c = l - 4.72
    const st: [number, number][] = [[0.84, 19.4], [1.66, 18.05], [2.87, 16.5], [4.1, 14.45], [5.2, 11.5]] // four tiers counted and fitted in three photos; the wide foot is hidden behind the terrace wall

    const up: XY[] = [], dn: XY[] = []
    for (let i = st.length - 1; i >= 0; i--) { const [w, z] = st[i]; const lo = i === st.length - 1 ? 10.6 : st[i + 1][1]; up.push([Math.min(l, c + w), lo], [Math.min(l, c + w), z]) }
    for (let i = 0; i < st.length; i++) { const [w, z] = st[i], hi = z; dn.push([Math.max(uS, c - w), hi]); dn.push([Math.max(uS, c - w), i === st.length - 1 ? 10.6 : st[i + 1][1]]) }
    const O: XY[] = ([[uS, 0], [l, 0], ...up, ...dn] as XY[]).filter((p: XY, i: number, a: XY[]) => i === 0 || Math.hypot(p[0] - a[i - 1][0], p[1] - a[i - 1][1]) > 0.02)

    const cuts = lights(K, e, [[c - 0.36, c + 0.36]], 14.68, 15.75, 4, 0.12)
    relief(brick, e, O, 0, cuts); plane(brick, e, [[uS, 9.9], [l, 9.9], ...O.slice(2)], -0.4, [], true); rim(brick, e, O, -0.4, 0, false, (a: XY, b: XY) => a[1] === 0 && b[1] === 0)
    for (let i = 0; i < st.length; i++) { const [w, z] = st[i], iw = i === 0 ? 0 : st[i - 1][0]; for (const s of i === 0 ? [0] : [-1, 1]) { const a = s === 0 ? c - w : s > 0 ? c + iw : Math.max(uS, c - w), b = s === 0 ? c + w : s > 0 ? Math.min(l, c + w) : c - iw; if (b - a < 0.05) continue; box(dark, e, a - (s > 0 ? 0 : 0.06), b + (s < 0 ? 0 : 0.06), z, z + 0.09, -0.46, 0.08); plane(dark, e, rect(a - (s > 0 ? 0 : 0.06), b + (s < 0 ? 0 : 0.06), z, z + 0.09), -0.46, [], true) } }
    chain(brick, [E0, pt(e, uS)], 0, 5.4)
  }
  void band; void open; void coil; void lathe
  return M
}
export const spec = (m: Mats): [Part, MaterialSpec][] => [
  [m.brick, BRICK],
  [m.stone, finish('sandstone', 0xb3a288)],
  [m.dark, IRON],
  [m.tile, TILE],
  [m.wood, finish('oak-and-oxblood', 0x72402f)],
  [m.win, PALETTE.window],
]
if (import.meta.main) write('bremen-roselius-haus', [10.0, 2.6], 74.3, spec(build(false)), spec(build(true)))
