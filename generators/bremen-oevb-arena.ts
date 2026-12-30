/**
 * ÖVB-Arena (Stadthalle Bremen), Bürgerweide, Bremen: the multi-purpose hall of
 * 1961-1964 by Roland Rainer with Säume & Hafemann, as it stands since the
 * rebuilding of 2004-2005. That rebuilding took down the cable-hung roof,
 * raised the hall and added the east foyer. The six concrete piers stayed but
 * no longer carry the roof (German Wikipedia, "Stadthalle Bremen"). The model
 * shows today's roof; it still dips towards the back like the old hung one.
 *
 * Frame: x right (south-east), y forward (north-east), z up, metres, turned by
 * the placement's bearing of 52.8 degrees. The piers lean out to the
 * Bürgerweide, -y. Heights in the code are above LoD2's ground (3.75 m NHN)
 * and are lifted by LIFT at the end, so that z 0 is the lowest map terrain
 * under the plan (about 3.2 m, at the north-east corner). The forecourt lies
 * at about 0.95 m in the finished model.
 *
 * Sources
 *  - OSM way/1298065002 and its parts 311484738, -741, -744, -748, -749, -750,
 *    -753, -754, -756, 311554220, -222, -224, -253.
 *    (c) OpenStreetMap contributors, ODbL.
 *  - LoD2 building model (2026) and DOP20 orthophoto 2023, Landesamt
 *    GeoInformation Bremen, CC BY 4.0.
 *    https://gdi2.geo.bremen.de/inspire/download/LoD/data/LOD2_CITYGML_HB.zip
 *    https://geodienste.bremen.de/wms_dop20_2023
 *  - Photos on Wikimedia Commons (https://commons.wikimedia.org/wiki/File:...):
 *    camera solved, most measures: Stadthalle Bremen (2026).jpg and
 *    Stadthalle Bremen bzw. ÖVB-Arena (2026).jpg (JoachimKohler-HB, CC BY-SA
 *    4.0, 27 May 2026) and, for the night view, Abendliche Stadthalle Bremen
 *    bzw. ÖVB Arena (2022).jpg (same author and licence, 18 Dec 2022); Stadthalle-Bremen-2024-msu-7814-.jpg (Matthias Süßen,
 *    CC BY-SA 4.0, 12 June 2024); ÖVB-Arena-2824.jpg (Raimond Spekking,
 *    CC BY-SA 4.0, 24 May 2012).
 *    Details and night: Stadthalle-Bremen-2024-msu-7764-, -7789-, -8050-8050,
 *    -8054-, -8066-8066, -8067-8067, -8069- (Matthias Süßen, CC BY-SA 4.0,
 *    2024); ÖVB-Arena.jpg (Mojnsen, CC BY 4.0, 29 March 2025); Bremen, the
 *    ÖVB-Arena.JPG (Dguendel, CC BY 4.0, 2 Nov 2012); Stadthalle Bremen b2010
 *    01.JPG (Bin im Garten, CC BY-SA 3.0, 12 Sept 2010).
 *  - Looked at only: HB 2016-0607 photo23 OVBArena.jpg (A.Savin, FAL).
 *
 * Measured: plan (OSM, LoD2); eaves 30.6 falling to 24.6, roof boxes, side
 * blocks and east foyer roof (LoD2); pier outline, struts, raked underside,
 * lounge and stair landings (four solved photos, about +-0.4 m).
 * Estimated: the curve of the side walls between front and back, louvre and
 * glazing-bar counts (fewer than real), pier thickness.
 * Invented: the back wall's surface. No open photo shows the back; it is plain
 * and follows LoD2 and the aerial only.
 *
 * Lettering: the large "ÖVB ARENA" on the foyer glass is there in photos up to
 * March 2025 and gone in both photos of 27 May 2026, so it is left out. The
 * flags still carry the name then.
 *
 * Copyright: Roland Rainer died in 2004, so the building is protected until
 * the end of 2074. This is a simplified rendering of its outside, which stands
 * permanently on a public place (section 59 UrhG). CC0 covers only our
 * modelling.
 */
import { writeFileSync } from 'node:fs'
import { Part, writeGlb, type V3 } from './mesh'
import { finish } from './palette'
import { face, makeKit, poly, rect, triangulate, type Face, type XY } from './bremen-baumwollboerse'

const LIFT = 0.55, B = -LIFT
const G = 0.4 // forecourt
const X0 = -40.1, X1 = 40.5, YF = -52, YB = 35.5, YG = -46 // hall; YG: glass front between the piers
const FINS = [-31.25, -18.75, -6.25, 6.25, 18.75, 31.25]

function curve(pts: XY[]) {
  return (y: number) => {
    for (let i = 0; i < pts.length - 1; i++) if (y <= pts[i + 1][0]) { const t = (y - pts[i][0]) / (pts[i + 1][0] - pts[i][0]); return pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t }
    return pts[pts.length - 1][1]
  }
}
/** Top of the pale side walls, and of the louvres above them. */
const palTop = curve([[-52, 26.6], [-43, 23.9], [-34, 21.6], [-24, 19.6], [-12, 18.0], [2, 17.0], [18, 16.6], [35.5, 16.6]])
const eaves = curve([[-52, 30.6], [-43, 29.1], [-34, 27.95], [-24, 26.95], [-12, 26.0], [2, 25.1], [18, 24.65], [35.5, 24.5]])

function build(detail: boolean) {
  const pale = new Part(), roof = new Part(), win = new Part(), steel = new Part(), dark = new Part(), lamp = new Part()
  const { fbox, box, plate, flat } = makeKit(detail, pale, win, roof)
  const S = (x0: number, x1: number, y: number) => face([x0, y], [x1, y]) // looks -y
  const N = (x0: number, x1: number, y: number) => face([x1, y], [x0, y]) // looks +y
  const W = (y0: number, y1: number, x: number) => face([x, y1], [x, y0]) // looks -x, s from y1 down
  const E = (y0: number, y1: number, x: number) => face([x, y0], [x, y1]) // looks +x
  /** A polygon in the plane x = const, given as (y, z). */
  const yz = (part: Part, x: number, pts: XY[], dir: number) => { for (const t of triangulate(pts)) poly(part, t.map(([y, z]: XY): V3 => [x, y, z]), [dir, 0, 0]) }
  const ys = detail ? [-52, -47.5, -43, -38.5, -34, -29, -24, -18, -12, -5, 2, 10, 18, 35.5] : [-52, -43, -34, -24, -12, 2, 18, 35.5]

  /** Glass wall with flat bars: nv panes along, nh storeys up. */
  function glazed(F: Face, s0: number, s1: number, z0: number, z1: number, nv: number, nh: number, w = 0.11) {
    flat(win, F, rect(s0, s1, z0, z1), 0)
    for (let i = 0; i <= nv; i++) { const s = Math.min(s1 - w, Math.max(s0, s0 + ((s1 - s0) * i) / nv - w / 2)); flat(steel, F, rect(s, s + w, z0, z1), 0.06) }
    for (let i = 1; i < nh; i++) { const z = z0 + ((z1 - z0) * i) / nh; flat(steel, F, rect(s0, s1, z - w / 2, z + w / 2), 0.1) }
  }

  // ----- the hall -------------------------------------------------------------
  for (const [x, dir] of [[X0, -1], [X1, 1]] as [number, number][]) {
    yz(pale, x, [[YF, 17.2], [-25, 4], [-25, B], [YB, B], ...[...ys].reverse().map((y: number): XY => [y, palTop(y)])], dir)
    yz(dark, x, [...ys.map((y: number): XY => [y, palTop(y)]), ...[...ys].reverse().map((y: number): XY => [y, eaves(y)])], dir)
  }
  // the seams of the pale cladding, as shallow ribs
  for (const F of [W(YF, YB, X0), E(YF, YB, X1)]) for (let y = detail ? -49.3 : -47; y < 34; y += detail ? 2.9 : 8.7) {
    const c = F.t[1] < 0 ? YB - y : y - YF, lo = y < -25 ? 17.2 - ((y + 52) * 13.2) / 27 + 0.1 : 4.05, hi = Math.min(palTop(y - 0.1), palTop(y + 0.1)) - 0.05
    if (hi > lo + 0.5) fbox(pale, F, c - 0.09, c + 0.09, lo, hi, 0, 0.12, 'k')
  }
  // front: end bays, wall over the lounge, louvres
  const front = S(X0, X1, YF), LX = X1 - X0
  const s = (x: number) => x - X0
  for (const [a, b] of [[X0, -31.25], [31.25, X1]] as [number, number][]) flat(pale, front, rect(s(a), s(b), 17.2, 19.7), 0)
  flat(pale, front, rect(0, LX, 19.7, 24.4), 0)
  flat(dark, front, rect(0, LX, 24.4, 30.6), 0)
  // The pale wall ends in a zigzag: low where the struts land, high between.
  const zig: XY[] = [[0, 26.6]]
  for (const f of FINS) zig.push([s(f - 5.1), 24.8], [s(f), 25.7], [s(f + 5.1), 24.8], [s(f + 6.25), 25.4])
  zig[zig.length - 1] = [LX, 26.6]
  plate(pale, front, [[LX, 24.2], ...[...zig].reverse(), [0, 24.2]], 0, 0.3, false)
  // louvres: slats round all four sides
  const rows = detail ? 11 : 6, sh = detail ? 0.2 : 0.36, out = 0.28
  for (let r = 0; r < rows; r++) {
    const t = (r + (detail ? 0.7 : 0.75)) / rows, zs = (y: number) => Math.min(eaves(y) - sh - 0.03, palTop(y) + (eaves(y) - palTop(y)) * t)
    for (let i = 0; i < ys.length - 1; i++) {
      const [a, b] = [ys[i], ys[i + 1]], za = zs(ys[i]), zb = zs(ys[i + 1])
      for (const [x, d] of [[X0, -1], [X1, 1]] as [number, number][]) {
        const o = x + d * out
        poly(steel, [[o, a, za], [o, b, zb], [o, b, zb + sh], [o, a, za + sh]], [d, 0, 0])
        poly(steel, [[x, a, za + sh], [x, b, zb + sh], [o, b, zb + sh], [o, a, za + sh]], [0, 0, 1])
        poly(steel, [[x, a, za], [x, b, zb], [o, b, zb], [o, a, za]], [0, 0, -1])
      }
    }
    fbox(steel, front, -out, LX + out, zs(YF), zs(YF) + sh, 0, out, 'k'); fbox(steel, N(X0, X1, YB), -out, LX + out, zs(YB), zs(YB) + sh, 0, out, 'k')
  }
  // roof with a small upstand
  for (let i = 0; i < ys.length - 1; i++) poly(roof, [[X0, ys[i], eaves(ys[i])], [X1, ys[i], eaves(ys[i])], [X1, ys[i + 1], eaves(ys[i + 1])], [X0, ys[i + 1], eaves(ys[i + 1])]], [0, 0, 1])
  for (const [x0, x1] of [[-22.9, -9], [8.5, 22.2]]) {
    box(roof, x0, x1, -18.6, 7.7, 24.7, 30, 'nsewb')
    for (const F of [S(x0, x1, -18.6), N(x0, x1, 7.7), W(-18.6, 7.7, x0), E(-18.6, 7.7, x1)]) { flat(pale, F, rect(0, F.L, 24.6, 30), 0); if (detail) fbox(steel, F, 0, F.L, 29.6, 29.95, 0, 0.12, 'k') }
    if (detail) box(steel, x0 + 2.4, x0 + 5.6, -20.4, -18.6, 26, 28.4, 'nb')
  }
  if (detail) {
    // walkway over the roof, as the aerial shows it, and the edge rail
    box(steel, -22.4, 10.8, 8.3, 9.4, 24.6, 25.25, 'b'); box(steel, -22.4, -21.3, 9.4, 27, 24.4, 25.2, 'bs'); box(steel, -36.2, -21.3, 27, 28.1, 24.3, 25, 'b')
    for (const x of [X0 + 0.25, X1 - 0.35]) for (const [y, d] of [[YF, -1], [YB, 1]]) poly(steel, [[x, y, eaves(y) + 0.85], [x + 0.1, y, eaves(y) + 0.85], [x + 0.1, y, eaves(y) + 0.95], [x, y, eaves(y) + 0.95]], [0, d, 0])
    for (const x of [X0 + 0.25, X1 - 0.35]) for (let i = 0; i < ys.length - 1; i++) {
      const [a, b] = [ys[i], ys[i + 1]], za = eaves(a), zb = eaves(b)
      const q = (y: number, z: number, dx: number, dz: number): V3 => [x + dx, y, z + dz]
      poly(steel, [q(a, za, 0, 0.95), q(b, zb, 0, 0.95), q(b, zb, 0.1, 0.95), q(a, za, 0.1, 0.95)], [0, 0, 1]); poly(steel, [q(a, za, 0, 0.85), q(b, zb, 0, 0.85), q(b, zb, 0.1, 0.85), q(a, za, 0.1, 0.85)], [0, 0, -1])
      poly(steel, [q(a, za, 0, 0.85), q(b, zb, 0, 0.85), q(b, zb, 0, 0.95), q(a, za, 0, 0.95)], [-1, 0, 0]); poly(steel, [q(a, za, 0.1, 0.85), q(b, zb, 0.1, 0.85), q(b, zb, 0.1, 0.95), q(a, za, 0.1, 0.95)], [1, 0, 0])
      box(steel, x, x + 0.1, a + 0.05, a + 0.15, za - 0.2, za + 0.86, 'tb')
    }
    for (const F of [S(X0 + 0.3, X1 - 0.3, YF + 0.3)]) { fbox(steel, F, 0, F.L, 31.45, 31.55, -0.1, 0, ''); for (let i = 0; i <= 16; i++) { const c = 0.1 + ((F.L - 0.3) * i) / 16; fbox(steel, F, c, c + 0.1, 30.4, 31.46, -0.1, 0, 'tb') } }
  }
  // back: plain wall, louvres above, and the hung glass lean-to
  const back = N(X0, X1, YB)
  flat(pale, back, rect(0, LX, B, 16.6), 0); flat(dark, back, rect(0, LX, 16.6, 24.5), 0)
  for (let x = X0 + 4; x < X1 - 3; x += detail ? 4.03 : 12.1) fbox(pale, back, X1 - x - 0.09, X1 - x + 0.09, B, 11.9, 0, 0.12, 'ktb')
  {
    const [a, b, y0, y1] = [-31.3, 30.7, YB, 40.1], F = N(a, b, y1), n = detail ? 24 : 8
    glazed(F, 0, b - a, 12, 14.1, n, detail ? 2 : 1, 0.16)
    const at = (x: number, t: number, d: number): V3 => [x, y1 - (y1 - y0) * t, 14.1 + 5 * t + d]
    poly(win, [at(a, 0, 0), at(b, 0, 0), at(b, 1, 0), at(a, 1, 0)], [0, 1, 1])
    for (let i = 0; i <= n; i++) { const x = Math.max(a + 0.12, Math.min(b - 0.32, a + ((b - a) * i) / n)); poly(steel, [at(x, 0, 0.09), at(x + 0.2, 0, 0.09), at(x + 0.2, 1, 0.09), at(x, 1, 0.09)], [0, 1, 1]) }
    poly(steel, [[a, y0, 12], [b, y0, 12], [b, y1 + 0.14, 12], [a, y1 + 0.14, 12]], [0, 0, -1])
    for (const [x, d] of [[a, -1], [b, 1]]) yz(steel, x, [[y0, 12], [y1, 12], [y1, 14.1], [y0, 19.1]], d)
  }

  // ----- raked underside of the stand, in the end bays --------------------------
  const rake = (y: number) => 17.2 - ((y + 52) * 13.2) / 27
  for (const [xa, xb, k] of [[X0, -31.25, -1], [X1, 31.25, 1]] as [number, number, number][]) {
    poly(steel, [[xa, YF, 17.2], [xb, YF, 17.2], [xb, -25, 4], [xa, -25, 4]], [0, -1, -1])
    const xm = xa - k * 2.6, o = 0.08 // the dark field in it
    poly(dark, [[xm, -51.4, rake(-51.4) - o], [xb, -51.4, rake(-51.4) - o], [xb, -25.6, rake(-25.6) - o], [xm, -25.6, rake(-25.6) - o]], [0, -1, -1])
    // glass under the pier's arch, and the closing piece above the beam
    const Fg = k < 0 ? W(YG, -25, xb) : E(YG, -25, xb)
    for (const t of [[[YG, 4], [-25, 4], [YG, rake(YG)]]] as XY[][]) yz(win, xb, t, k)
    if (detail) for (const y of [-43.5, -41, -38.5, -36]) { const c = k < 0 ? -25 - y : y - YG; flat(steel, Fg, rect(c - 0.06, c + 0.06, 4, rake(y)), 0.07) }
    yz(pale, xb, [[YF, 17.2], [YG, rake(YG)], [YG, 19.7], [YF, 19.7]], -k)
  }
  poly(pale, [[-31.25, YF, 19.7], [31.25, YF, 19.7], [31.25, YG, 19.7], [-31.25, YG, 19.7]], [0, 0, -1])

  // ----- glass front between the piers --------------------------------------------
  const gf = S(-31.25, 31.25, YG)
  flat(steel, gf, rect(0, 62.5, 12.9, 19.7), 0)
  flat(win, gf, rect(0, 62.5, 4, 12.9), 0)
  for (let b = 0; b < 5; b++) {
    const c = 6.25 + 12.5 * b, a = c - 5.8, e = c + 5.8
    fbox(dark, gf, a, e, 16.75, 17.1, 0, 0.1, 'klr')
    if (detail) {
      for (let i = 1; i < 8; i++) { const x = a + ((e - a) * i) / 8; flat(dark, gf, rect(x - 0.05, x + 0.05, 4, 12.9), 0.06); flat(dark, gf, rect(x - 0.03, x + 0.03, 12.9, 16.75), 0.05); flat(dark, gf, rect(x - 0.03, x + 0.03, 17.1, 19.7), 0.05) }
      for (const z of [5.4, 6.8, 8.2, 9.6, 11, 12.2]) flat(dark, gf, rect(a, e, z - 0.05, z + 0.05), 0.09)
    } else for (const z of [11.4]) flat(dark, gf, rect(a, e, z - 0.08, z + 0.08), 0.06)
    // the folded stair landings: two rows of hexagons
    const band = (p: XY[], h: number, d: number) => plate(pale, gf, [...p.map(([x, z]: XY): XY => [c + x, z - h / 2]), ...[...p].reverse().map(([x, z]: XY): XY => [c + x, z + h / 2])], 0, d, false)
    const h = detail ? 0.62 : 0.75
    band([[-5.85, 8.9], [-4.7, 8.9], [-1.35, 10.75], [1.35, 10.75], [4.7, 8.9], [5.85, 8.9]], h + 0.1, 2.3)
    for (const k of [-1, 1]) {
      band(k < 0 ? [[-4.7, 8.75], [-1.35, 7.0]] : [[1.35, 7.0], [4.7, 8.75]], h, 1.9)
      band(k < 0 ? [[-4.7, 5.45], [-1.35, 7.0]] : [[1.35, 7.0], [4.7, 5.45]], h, 2.05)
      band(k < 0 ? [[-5.85, 5.4], [-4.7, 5.4]] : [[4.7, 5.4], [5.85, 5.4]], h, 2.05)
    }
    band([[-1.35, 7.0], [1.35, 7.0]], h, 2.05)
    band([[-4.7, 5.4], [-1.35, 4.05], [1.35, 4.05], [4.7, 5.4]], h - 0.1, 1.9)
  }

  // ----- glazed lounge hung under the roof ------------------------------------------
  {
    const [a, b, y] = [-37, 36.6, -54.24], F = S(a, b, y)
    box(steel, a, b, y, YF, 19.7, 23.4, 's')
    flat(steel, F, rect(0, b - a, 19.7, 23.4), 0)
    const n = detail ? 30 : 12, w = (b - a) / n, g = detail ? 0.12 : 0.35
    for (let i = 0; i < n; i++) flat(win, F, rect(i * w + g, (i + 1) * w - g, 20.1, 22.4), 0.07)
    if (detail) { for (let i = 0; i < n; i++) for (const z of [22.62, 22.95]) flat(dark, F, rect(i * w + g, (i + 1) * w - g, z, z + 0.17), 0.07) }
    for (const [x, d] of [[a, -1], [b, 1]] as [number, number][]) yz(win, x + d * 0.07, [[y + 0.2, 20.1], [YF - 0.2, 20.1], [YF - 0.2, 22.4], [y + 0.2, 22.4]], d)
    // its underside between the piers reads as a light strip
    poly(pale, [[a + 0.3, y + 0.3, 19.62], [b - 0.3, y + 0.3, 19.62], [b - 0.3, YF, 19.62], [a + 0.3, YF, 19.62]], [0, 0, -1])
  }

  // ----- six piers with their struts --------------------------------------------------
  // outer edge: head top, head bottom, knee, foot (thinner); then the inner outline
  const T: XY = [-72.4, 32], U: XY = [-72.3, 28.3], K: XY = [-55.8, 13.5], F0: XY = [-50.1, B]
  const Ti: XY = [-71.8, 31.68], Ui: XY = [-71.75, 28.6], Ki: XY = [-55.25, 13.8], Fi0: XY = [-49.45, B]
  const rest: XY[] = [[-46.9, B], [-46.7, 1.5], [-46.1, 3.9], [-45.3, 6.4], [-44.4, 8.2], [-43.3, 9.4], [-42.2, 9.65], [-40.9, 9.3]]
  const beam: XY[] = [[-31, 3.95], [-26.2, 3.95], [-51.9, 17.35], [-51.9, 18.3], [-62.5, 25.5], [-68.1, 28.2]]
  FINS.forEach((x: number, k: number) => {
    const end = k === 0 || k === 5, h1 = 0.5, h0 = 0.32
    // inner piers stop at the glass front, the end ones run down under the stand
    const inner: XY[] = end ? [...(detail ? rest : [rest[0], rest[2], rest[4], rest[6], rest[7]]), ...beam] : [[-46.9, B], [-46.7, 1.5], [-46.0, 4.2], [-46.0, 15.4], [-51.9, 18.3], [-62.5, 25.5], [-68.1, 28.2]]
    const ring: XY[] = [Fi0, ...inner, [-68.1, 29.8], Ti, Ui, Ki]
    for (const d of [-1, 1]) yz(pale, x + d * h1, ring, d)
    const edge = (p: XY, q: XY) => { // the closing face, looking away from the pier's body
      const n: V3 = [0, q[1] - p[1], -(q[0] - p[0])]
      poly(pale, [[x - h1, p[0], p[1]], [x + h1, p[0], p[1]], [x + h1, q[0], q[1]], [x - h1, q[0], q[1]]], n)
    }
    const cw = [Fi0, ...inner, [-68.1, 29.8] as XY, Ti]
    for (let i = 1; i < cw.length - 1; i++) edge(cw[i], cw[i + 1])
    const O = [T, U, K, F0], I = [Ti, Ui, Ki, Fi0]
    for (let i = 0; i < 3; i++) {
      const m = [O[i + 1][1] - O[i][1], -(O[i + 1][0] - O[i][0])]
      poly(pale, [[x - h0, O[i][0], O[i][1]], [x + h0, O[i][0], O[i][1]], [x + h0, O[i + 1][0], O[i + 1][1]], [x - h0, O[i + 1][0], O[i + 1][1]]], [0, m[0], m[1]])
      for (const d of [-1, 1]) poly(pale, [[x + d * h0, O[i][0], O[i][1]], [x + d * h0, O[i + 1][0], O[i + 1][1]], [x + d * h1, I[i + 1][0], I[i + 1][1]], [x + d * h1, I[i][0], I[i][1]]], [d, m[0] * 0.5, m[1] * 0.5])
    }
    poly(pale, [[x - h0, T[0], T[1]], [x + h0, T[0], T[1]], [x + h1, Ti[0], Ti[1]], [x - h1, Ti[0], Ti[1]]], [0, 0, 1])
    // the head is a little thicker than the beam
    const hd: XY[] = [[-71.6, 31.45], [-71.55, 28.6], [-68.1, 27.7], [-68.1, 29.7]]
    if (detail) for (const d of [-1, 1]) {
      yz(pale, x + d * 0.62, hd, d)
      hd.forEach((p: XY, i: number) => { const q = hd[(i + 1) % 4], n: V3 = [0, q[1] - p[1], -(q[0] - p[0])]; poly(pale, [[x + d * 0.5, p[0], p[1]], [x + d * 0.62, p[0], p[1]], [x + d * 0.62, q[0], q[1]], [x + d * 0.5, q[0], q[1]]], n) })
    }
    // two struts spread from the head to the wall over the lounge
    for (const d of [-1, 1]) {
      const a: V3 = [x + d * 0.25, -68.4, 29.2], b: V3 = [x + d * 5.1, -51.9, 24.85], w = 0.32, h = 0.36
      const sec = (p: V3): V3[] => [[p[0] - w, p[1], p[2] - h], [p[0] + w, p[1], p[2] - h], [p[0] + w, p[1], p[2] + h], [p[0] - w, p[1], p[2] + h]]
      const [A, C] = [sec(a), sec(b)], dirs: V3[] = [[0, 0, -1], [1, 0, 0], [0, 0, 1], [-1, 0, 0]]
      for (let i = 0; i < 4; i++) poly(pale, [A[i], A[(i + 1) % 4], C[(i + 1) % 4], C[i]], dirs[i])
    }
  })

  // ----- ground floor and west podium ---------------------------------------------------
  const PX = -55.3
  const gfront = S(PX, 51.1, YG)
  flat(pale, gfront, rect(0, 51.1 - PX, B, 4), 0)
  poly(roof, [[PX, YG, 4], [X0, YG, 4], [X0, 34.2, 4], [PX, 34.2, 4]], [0, 0, 1])
  poly(roof, [[X0, YG, 4], [-31.25, YG, 4], [-31.25, -24.9, 4], [X0, -24.9, 4]], [0, 0, 1])
  poly(roof, [[31.25, YG, 4], [51.1, YG, 4], [51.1, -24.9, 4], [31.25, -24.9, 4]], [0, 0, 1])
  flat(pale, W(YG, 34.2, PX), rect(0, 34.2 - YG, B, 4), 0); flat(pale, N(PX, X0, 34.2), rect(0, X0 - PX, B, 4), 0)
  // shop-front: a strip of doors under a white fascia, with slots over them
  const bays: [number, number][] = [[-54.6, -32.2], ...FINS.slice(0, 5).map((f: number): [number, number] => [f + 0.75, f + 11.75]), [32.2, 50.6]]
  for (const [a, b] of bays) {
    const s0 = a - PX, s1 = b - PX, n = Math.round((b - a) / (detail ? 1.85 : 3.7))
    fbox(pale, gfront, s0, s1, 3.55, 4.0, 0, 0.5, 'k')
    flat(dark, gfront, rect(s0, s1, G, 2.55), 0.06)
    for (let i = 0; i < n; i++) {
      const w = (s1 - s0) / n, p = s0 + i * w
      flat(win, gfront, rect(p + 0.12, p + w - 0.12, G + 0.5, 2.4), 0.12)
      if (detail) { flat(dark, gfront, rect(p + 0.2, p + w - 0.2, 2.95, 3.3), 0.06); if (i % 3 === 0 && i > 0) fbox(pale, gfront, p - 0.12, p + 0.12, G, 2.6, 0, 0.3, 'kb') }
    }
    if (!detail) flat(dark, gfront, rect(s0 + 0.3, s1 - 0.3, 2.95, 3.3), 0.06)
  }
  if (detail) { // terrace railing
    const rail = (F: Face, a: number, b: number) => { fbox(dark, F, a, b, 4.95, 5.05, -0.3, -0.2, ''); fbox(dark, F, a, b, 4.5, 4.56, -0.3, -0.24, ''); const n = Math.round((b - a) / 1.6); for (let i = 0; i <= n; i++) { const c = a + 0.05 + ((b - a - 0.1) * i) / n; fbox(dark, F, c - 0.05, c + 0.05, 4, 4.96, -0.3, -0.2, 'tb') } }
    rail(gfront, 0.4, 22.6); rail(gfront, 88.3, 106.2)
  }
  // west glass foyer on the podium
  {
    const [a, y0, y1] = [-45.6, -32.4, 19.8], F = W(y0, y1, a)
    glazed(F, 0, y1 - y0, 4, 13.6, detail ? 21 : 7, detail ? 6 : 2, detail ? 0.14 : 0.25)
    for (const [y, d] of [[y0, -1], [y1, 1]] as [number, number][]) {
      const Q = d < 0 ? S(a, X0, y) : N(a, X0, y), zt = (x: number) => 13.6 + ((x - a) * 1) / 5.5, w = X0 - a
      const pts: XY[] = d < 0 ? [[0, 4], [w, 4], [w, zt(X0)], [0, 13.6]] : [[0, 4], [w, 4], [w, 13.6], [0, zt(X0)]]
      flat(win, Q, pts, 0)
      for (let i = 0; i <= (detail ? 3 : 1); i++) { const c = Math.min(w - 0.14, (w * i) / (detail ? 3 : 1)); flat(steel, Q, rect(c, c + 0.14, 4, 13.6), 0.06) }
      if (detail) for (let i = 1; i <= 6; i++) flat(steel, Q, rect(0, w, 4 + 1.6 * i - 0.06, 4 + 1.6 * i + 0.06), 0.1)
    }
    const p = (x: number, y: number, z: number): V3 => [x, y, z]
    poly(steel, [p(a - 0.3, y0 - 0.3, 13.9), p(X0, y0 - 0.3, 14.9), p(X0, y1 + 0.3, 14.9), p(a - 0.3, y1 + 0.3, 13.9)], [0, 0, 1])
    poly(steel, [p(a - 0.3, y0 - 0.3, 13.55), p(X0, y0 - 0.3, 14.55), p(X0, y1 + 0.3, 14.55), p(a - 0.3, y1 + 0.3, 13.55)], [0, 0, -1])
    poly(steel, [p(a - 0.3, y0 - 0.3, 13.55), p(a - 0.3, y1 + 0.3, 13.55), p(a - 0.3, y1 + 0.3, 13.9), p(a - 0.3, y0 - 0.3, 13.9)], [-1, 0, 0])
    for (const [y, d] of [[y0 - 0.3, -1], [y1 + 0.3, 1]]) poly(steel, [p(a - 0.3, y, 13.55), p(X0, y, 14.55), p(X0, y, 14.9), p(a - 0.3, y, 13.9)], [0, d, 0])
    if (detail) box(steel, -52.5, -49.5, 2, 6, 4, 6.2, 'b')
  }

  // ----- link and east foyer ---------------------------------------------------------------
  const FX = 51.7, EX = 79.3
  box(pale, X1, 46.4, -29.7, 15.2, 13.2, 20.5, 'wbt'); box(roof, X1, 46.4, -29.7, 15.2, 13.2, 20.5, 'nsewb')
  box(pale, X1, FX, -33.7, 21.6, 4, 13.2, 'wbtse'); box(roof, X1, FX, -33.7, 21.6, 4, 13.2, 'nsewb')
  glazed(S(X1, FX, -33.7), 0, FX - X1, 4, 13.2, detail ? 6 : 3, detail ? 6 : 3, detail ? 0.12 : 0.2)
  box(pale, X1, FX, -38, -33.7, 4, 7.7, 'wbten'); box(roof, X1, FX, -38, -33.7, 4, 7.7, 'nsewb')
  box(pale, X1, FX, 21.6, 24.6, B, 7.8, 'wbtes'); box(roof, X1, FX, 21.6, 24.6, 4, 7.8, 'nsewb')
  box(pale, X1, FX, 24.6, 33.8, B, 4, 'wbtes'); box(roof, X1, FX, 24.6, 33.8, B, 4, 'nsewb')
  yz(pale, X1, [[-38, 4], [-25, 4], [-33.7, rake(-33.7)], [-33.7, 7.7], [-38, 7.7]], -1) // their wall towards the bay under the stand
  yz(win, X0, [[-32.4, 4], [-25, 4], [-32.4, rake(-32.4)]], 1) // and the west foyer's
  // the slot between the ground floor and the foyer's glass is filled
  flat(pale, S(51.1, FX, -45.7), rect(0, FX - 51.1, B, 4), 0); flat(pale, E(YG, -45.7, 51.1), rect(0, 0.3, B, 4), 0)
  box(roof, 51.1, FX, -45.7, -33.7, B, 4, 'nsewb')
  // the foyer: a glass box under a broad flat canopy on slim columns
  const [cx0, cx1, cy0, cy1] = [51.4, 83.4, -49.8, 36.4], zg = 13.6
  const sides: [Face, number][] = [[S(FX, EX, -45.7), 27.6], [E(-45.7, 33.8, EX), 79.5], [N(FX, EX, 33.8), 27.6]]
  for (const [F, L] of sides) {
    flat(pale, F, rect(0, L, B, G), 0)
    glazed(F, 0, L, G, zg, Math.round(L / (detail ? 2.3 : 4.6)), detail ? 11 : 5, detail ? 0.1 : 0.17)
    flat(steel, F, rect(0, L, zg, 14.7), 0)
    if (detail) for (const z of [13.8, 14.05, 14.3]) flat(dark, F, rect(0.1, L - 0.1, z, z + 0.13), 0.06)
  }
  yz(win, FX, [[-45.7, B], [YG + 0.5, B], [-33.7, B], [-33.7, zg], [-45.7, zg]], -1); yz(steel, FX, [[-45.7, zg], [33.8, zg], [33.8, 14.7], [-45.7, 14.7]], -1); yz(pale, FX, [[21.6, B], [33.8, B], [33.8, zg], [21.6, zg]], -1)
  yz(steel, FX, [[-33.7, 13.2], [21.6, 13.2], [21.6, zg], [-33.7, zg]], -1)
  // doors: white frames in the front glass
  for (const [a, b] of [[0.5, 9.8], [18.9, 23]] as [number, number][]) {
    const F = sides[0][0], n = Math.round((b - a) / (detail ? 1.03 : 2.3))
    flat(pale, F, rect(a, b, 2.95, 3.12), 0.16)
    for (let i = 0; i <= n; i++) { const c = a + ((b - a) * i) / n; flat(pale, F, rect(c - 0.07, c + 0.07, G, 2.95), 0.16) }
  }
  box(steel, cx0, cx1, cy0, cy1, 14.65, 15.1, 't')
  {
    const [r0, r1, rx]: number[] = [-30.5, 19.5, 65.4], z = 15.1, h = 15.95
    const c: V3[] = [[cx0, cy0, z], [cx1, cy0, z], [cx1, cy1, z], [cx0, cy1, z]], a: V3 = [rx, r0, h], b: V3 = [rx, r1, h]
    poly(roof, [c[0], c[1], a], [0, 0, 1]); poly(roof, [c[1], c[2], b, a], [0, 0, 1]); poly(roof, [c[2], c[3], b], [0, 0, 1]); poly(roof, [c[3], c[0], a, b], [0, 0, 1])
  }
  const post = (x: number, y: number) => box(steel, x - 0.24, x + 0.24, y - 0.24, y + 0.24, B, 14.66, 'tb')
  for (const x of [51.75, 67.4, 83.0]) { post(x, cy0 + 0.4); post(x, cy1 - 0.4) }
  for (let i = 1; i < 10; i++) post(83.0, cy0 + 0.4 + ((cy1 - cy0 - 0.8) * i) / 10)
  // downlights in the canopy
  const bead = (x: number, y: number) => box(lamp, x - 0.2, x + 0.2, y - 0.2, y + 0.2, 14.38, 14.66, 't')
  for (let i = 0; i < 8; i++) bead(53.5 + i * 3.9, -47.8)
  for (let i = 0; i < (detail ? 20 : 10); i++) bead(81.3, -44 + i * (detail ? 4 : 8))

  const parts = [pale, roof, win, steel, dark, lamp]
  for (const p of parts) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] += LIFT
  // Coloured uplights stand at the feet of the piers (photos of June 2024).
  const lit = (p: V3, n: V3) => (p[1] < -46.3 && Math.abs(p[0]) < 38 && p[2] < 34 && !(p[2] > 23.8 && p[1] > -53) ? (n[2] > 0.6 ? 0.1 : Math.max(0.25, 0.95 - Math.max(0, p[2] - 6) * 0.028)) : 0)
  return writeGlb('bremen-oevb-arena', [
    { part: pale, material: { ...finish('stone', 0xdfddd7), floodlight: lit } },
    { part: roof, material: finish('roof', 0xc9cdce) },
    { part: win, material: finish('window', 0x5c8793) },
    { part: steel, material: finish('metal', 0x9c9d98) },
    { part: dark, material: finish('metal-dark', 0x616360) },
    { part: lamp, material: finish('lamp', 0xd8d6cc) },
  ])
}

if (import.meta.main) {
  for (const [d, f] of [[false, ''], [true, '.detail']] as [boolean, string][]) {
    const glb = build(d)
    writeFileSync(new URL(`../models/bremen-oevb-arena${f}.glb`, import.meta.url), glb)
    console.log(f || 'low', (glb.length / 1024).toFixed(1), 'KB')
  }
}
