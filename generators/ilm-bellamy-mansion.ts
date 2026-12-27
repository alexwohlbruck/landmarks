/**
 * Bellamy Mansion, 503 Market Street, Wilmington, North Carolina (1859-61,
 * James F. Post with Rufus Bunnell). OSM way/979700967, which has no name
 * there: the museum is node/367912243 beside it. The plot plan on HABS sheet
 * 10, the belvedere and the four chimneys in the lidar settle which it is.
 * The slave quarters and the carriage house behind it are separate buildings
 * and are not part of this model; nor are the iron fence and the garden.
 *
 * Frame: x east, y north, turned to bearing -5.27; the house faces south to
 * Market Street. The origin is the centroid of the OSM outline, which is the
 * roof line (21.8 x 20.4 m against 70'9" x 65'8" on the drawings). The site is
 * level at 16.95 m NAVD88.
 *
 * PUBLISHED, measured drawings: HABS NC,65-WILM,3- (survey NC-198), 11 sheets,
 * J. Michael Kinlaw and Alva H. Ward III, 1960, public domain
 *   https://www.loc.gov/pictures/item/nc0053/
 * They give every plan dimension, storey line, window, the 14 columns (six
 * across the front, five down each side counting the corners), the entablature,
 * chimneys, belvedere, rear loggia and both flights of steps.
 * MEASURED, USGS 3DEP lidar NC_HurFlo_NOAA_14_2020: eaves 11.6, chimneys 15.1,
 * belvedere 17.45 above the ground, against 11.4, 15.0 and 17.2 on the drawings.
 *
 * PHOTOS (evidence)
 * - Front Exterior of the Bellamy Mansion.JPG, Jcolucci1, CC BY-SA 3.0 (front)
 *   https://commons.wikimedia.org/wiki/File:Front_Exterior_of_the_Bellamy_Mansion.JPG
 * - Bellamy Mansion in Wilmington, NC IMG 4280.JPG, Billy Hathorn, CC BY 3.0 (south-west)
 *   https://commons.wikimedia.org/wiki/File:Bellamy_Mansion_in_Wilmington,_NC_IMG_4280.JPG
 * - Bellamy Mansion Wilmington NC front 01.jpg, Jameslwoodward, CC BY-SA 3.0 (front)
 *   https://commons.wikimedia.org/wiki/File:Bellamy_Mansion_Wilmington_NC_front_01.jpg
 * - PhC_236_019, State Archives of North Carolina, no known copyright restrictions (south-west, about 1925)
 *   https://www.flickr.com/photos/north-carolina-state-archives/54617675355/
 *
 * ESTIMATED: the ground-floor sash run down to z 2.5 behind the balustrade.
 * The rear and the east side rest on the drawings alone, so the rear's shutters
 * are taken from them. No night photo: only the windows are lit.
 */
import { join } from 'node:path'
import { at, archRing, arched, band, bar, box, east, north, plate, prism, rect, ring, round, south, west, type Face, type XY } from './ilm-thalian-hall'
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

/** A straight bar of width w and height h whose underside runs from a to b. */
export function beam(p: Part, a: V3, b: V3, w: number, h: number) {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = ((b[1] - a[1]) / l) * (w / 2), ny = (-(b[0] - a[0]) / l) * (w / 2)
  const c = (q: V3, k: number, z: number): V3 => [q[0] + nx * k, q[1] + ny * k, q[2] + z]
  p.quad(c(a, 1, 0), c(b, 1, 0), c(b, 1, h), c(a, 1, h))
  p.quad(c(b, -1, 0), c(a, -1, 0), c(a, -1, h), c(b, -1, h))
  p.quad(c(a, 1, h), c(b, 1, h), c(b, -1, h), c(a, -1, h))
  p.quad(c(a, -1, 0), c(b, -1, 0), c(b, 1, 0), c(a, 1, 0))
  p.quad(c(a, -1, 0), c(a, 1, 0), c(a, 1, h), c(a, -1, h))
  p.quad(c(b, 1, 0), c(b, -1, 0), c(b, -1, h), c(b, 1, h))
}
/** A balustrade from a to b (its foot), H high; balusters only where `gap` is given. */
export function balustrade(p: Part, a: V3, b: V3, H: number, gap = 0, t = 0.13) {
  beam(p, [a[0], a[1], a[2] + H - 0.13], [b[0], b[1], b[2] + H - 0.13], 0.2, 0.13)
  beam(p, [a[0], a[1], a[2] + 0.08], [b[0], b[1], b[2] + 0.08], 0.15, 0.1)
  if (!gap) return
  const n = Math.max(2, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / gap))
  for (let i = 1; i < n; i++) {
    const k = i / n, x = a[0] + (b[0] - a[0]) * k, y = a[1] + (b[1] - a[1]) * k, z = a[2] + (b[2] - a[2]) * k
    p.loft([ring([x, y], t / 2, z + 0.12), ring([x, y], t / 2, z + H - 0.1)])
  }
}

const WX = 6.98, YS = -6.14, YN = 9.38 // the clapboard house
const EX = 9.91, EY = -9.06 // outer face of the entablature
const FL = 2.216, ARCH = 9.78, EAVE = 11.42, OUT = 0.87 // porch floor, underside and top of the entablature
const RX = EX + OUT, RS = EY - OUT, RN = YN + OUT
const GH = 6.44, APEX = 13.36, DECK = 13.81 // pediments; foot of the belvedere
const COLX = [9.57, 6.08, 2.01], COLY = [8.92, 4.14, -0.57, -5.23, -8.72]

function build(D: boolean) {
  const white = new Part(), siding = new Part(), roof = new Part(), win = new Part(), green = new Part(), brick = new Part()
  const S = south(0, YS), N = north(0, YN), W = west(-WX, 0), E = east(WX, 0)
  const seg = D ? 10 : 8

  // --- the house: three plain walls, and the north wall round its loggia
  const wall = (f: Face, s0: number, s1: number, z0: number, z1: number) => plate(siding, f, rect(s0, s1, z0, z1), 0)
  wall(S, -WX, WX, 0, 10.9); wall(W, -YN, -YS, 0, 10.9); wall(E, YS, YN, 0, 10.9)
  const LX = 3.5, LT = 9.62
  wall(N, -WX, WX, 0, FL); wall(N, -WX, -LX, FL, LT); wall(N, LX, WX, FL, LT); wall(N, -WX, WX, LT, EAVE)
  plate(siding, N, [[-GH, EAVE], [GH, EAVE], [0, APEX]], 0)

  // --- windows
  const shutter = (f: Face, s: number, w: number, z0: number, z1: number) => bar(green, f, s - w / 2, s + w / 2, z0, z1, 0.09)
  const arch = (f: Face, s: number, r: number, z0: number, zs: number) => {
    plate(win, f, arched(s, r, z0, zs, seg), 0.05)
    if (!D) return
    bar(white, f, s - r, s + r, (z0 + zs) / 2 + 0.1, (z0 + zs) / 2 + 0.18, 0.09, 0.05)
    bar(white, f, s - 0.035, s + 0.035, z0, zs + r - 0.03, 0.08, 0.05)
  }
  const sash = (f: Face, s: number, r: number, z0: number, z1: number) => {
    plate(win, f, rect(s - r, s + r, z0, z1), 0.05)
    if (!D) return
    bar(white, f, s - r, s + r, (z0 + z1) / 2, (z0 + z1) / 2 + 0.08, 0.09, 0.05)
    bar(white, f, s - 0.035, s + 0.035, z0, z1, 0.08, 0.05)
  }
  const hood = (f: Face, s: number, w: number) => {
    bar(white, f, s - w / 2, s + w / 2, 5.4, 5.62, 0.12)
    if (D) bar(white, f, s - w / 2 - 0.1, s + w / 2 + 0.1, 5.62, 5.74, 0.26)
  }
  const single = (f: Face, s: number) => {
    sash(f, s, 0.47, 2.5, 5.36)
    arch(f, s, 0.47, 7.05, 8.62)
    archRing(white, f, s, 8.62, 0.6, 0.87, 0.16, seg, D)
    hood(f, s, 1.5)
    for (const k of [-1, 1]) { shutter(f, s + k * 0.76, 0.46, 2.6, 5.34); shutter(f, s + k * 0.76, 0.46, 7.05, 8.55) }
    if (D) { bar(white, f, s - 0.62, s + 0.62, 6.88, 7.05, 0.18); archRing(white, f, s, 8.62, 0.45, 0.6, 0.1, seg, false) }
    shutter(f, s, 0.98, 0.08, 1.6)
  }
  for (const y of [7.52, 5.24, 1.88, -0.41, -4.07]) single(W, -y)
  for (const y of [7.54, 5.13, 1.43, -1.25, -4.51]) single(E, y)
  for (const c of [-4.14, 4.14]) {
    for (const k of [-1, 1]) {
      sash(S, c + k * 0.61, 0.5, 2.5, 5.36)
      arch(S, c + k * 0.61, 0.47, 7.0, 8.62)
      // The twin hoods run into each other: each arch stops where they meet.
      const n = seg, p = (r: number, i: number): XY => { const a = (Math.PI * 0.75 * i) / n; return [c + k * (0.61 + r * Math.cos(a)), 8.62 + r * Math.sin(a)] }
      for (let i = 0; i < n; i++) {
        const q: XY[] = [p(0.6, i), p(0.87, i), p(0.87, i + 1), p(0.6, i + 1)]
        prism(white, S, k > 0 ? q : q.reverse(), 0, 0.16)
      }
      shutter(S, c + k * 1.42, 0.48, 2.6, 5.34); shutter(S, c + k * 1.42, 0.48, 7.1, 8.55)
    }
    hood(S, c, 3.0)
    shutter(S, c, 2.36, 0.08, 1.6)
    // Balcony on brackets.
    box(white, c - 1.43, c + 1.43, YS - 1.05, YS, 6.12, 6.32, 'n')
    const b0: XY[] = [[c - 1.35, YS], [c - 1.35, YS - 0.96], [c + 1.35, YS - 0.96], [c + 1.35, YS]]
    for (let i = 0; i < 3; i++) balustrade(white, [...b0[i], 6.32], [...b0[i + 1], 6.32], 0.75, D ? 0.27 : 0, 0.11)
    if (D) {
      for (const k of [-1, 1]) box(white, c + k * 1.35 - 0.1, c + k * 1.35 + 0.1, YS - 1.06, YS - 0.86, 6.32, 7.12)
      for (const s of [-1.3, 0, 1.3]) for (const [d, z] of [[0.85, 5.95], [0.5, 5.72]]) box(white, c + s - 0.1, c + s + 0.1, YS - d, YS, z, 6.12, 'nt')
    }
  }
  // Over the door: a round-headed light between two narrow ones.
  arch(S, 0, 0.5, 7.05, 8.62)
  archRing(white, S, 0, 8.62, 0.62, 0.9, 0.18, seg, D)
  for (const k of [-1, 1]) {
    plate(win, S, rect(k * 0.88 - 0.21, k * 0.88 + 0.21, 7.05, 8.5), 0.05)
    bar(white, S, k * 1.15 - 0.42, k * 1.15 + 0.42, 8.62, 8.85, 0.18)
    shutter(S, k * 1.4, 0.46, 7.05, 8.5)
  }
  if (D) bar(white, S, -1.2, 1.2, 6.88, 7.05, 0.2)

  // --- the front door: pilasters, an entablature and a segmental hood
  for (const k of [-1, 1]) {
    bar(white, S, k * 1.42 - 0.2, k * 1.42 + 0.2, FL, 5.6, 0.42)
    if (D) { bar(white, S, k * 1.42 - 0.28, k * 1.42 + 0.28, 5.2, 5.6, 0.5); bar(white, S, k * 1.42 - 0.27, k * 1.42 + 0.27, FL, FL + 0.25, 0.48) }
    plate(win, S, rect(k * 0.88 - 0.14, k * 0.88 + 0.14, 2.65, 4.8), 0.05)
    if (D) bar(white, S, k * 0.65 - 0.08, k * 0.65 + 0.08, FL, 4.95, 0.16)
  }
  bar(white, S, -0.52, 0.52, FL, 4.8, 0.07)
  if (D) for (const k of [-1, 1]) { bar(white, S, k * 0.25 - 0.17, k * 0.25 + 0.17, 3.2, 4.6, 0.12, 0.07); bar(white, S, k * 0.25 - 0.17, k * 0.25 + 0.17, 2.4, 2.95, 0.12, 0.07) }
  plate(win, S, arched(0, 0.52, 4.92, 4.98, seg), 0.05)
  if (D) archRing(white, S, 0, 4.98, 0.52, 0.66, 0.14, seg, false)
  bar(white, S, -1.68, 1.68, 5.6, 6.12, 0.55)
  {
    const pts: XY[] = [[-1.85, 6.12], [1.85, 6.12]]
    for (let i = 0; i <= seg; i++) { const t = 1 - (2 * i) / seg; pts.push([1.85 * t, 6.25 + 0.45 * (1 - t * t)]) }
    prism(white, S, pts, 0, 0.85)
    white.quad(at(S, -1.85, 6.12, 0), at(S, 1.85, 6.12, 0), at(S, 1.85, 6.12, 0.85), at(S, -1.85, 6.12, 0.85))
    if (D) for (let i = -4; i <= 4; i++) bar(white, S, i * 0.36 - 0.08, i * 0.36 + 0.08, 5.95, 6.12, 0.72)
  }

  // --- antae at the corners of the house
  for (const x of [-1, 1]) for (const [y, k] of [[YS, -1], [YN, 1]]) {
    const b = (e: number, z0: number, z1: number, skip: string) => {
      const x0 = x * (WX - 0.75), x1 = x * (WX + e), y0 = y - k * 0.75, y1 = y + k * e
      box(white, Math.min(x0, x1), Math.max(x0, x1), Math.min(y0, y1), Math.max(y0, y1), z0, z1, skip)
    }
    const inner = (x > 0 ? 'w' : 'e') + (k > 0 ? 's' : 'n')
    // The rear pair meets the entablature's end wall, so it stops under the band there.
    b(0.1, FL, ARCH, 'bt')
    if (D) { b(0.2, ARCH - 0.42, ARCH, inner); b(0.2, FL, FL + 0.35, 'b' + inner) }
  }

  // --- the rear: loggia of three arches on two floors
  const LB = YN - 3.2
  siding.quad([LX, LB, FL], [-LX, LB, FL], [-LX, LB, LT], [LX, LB, LT])
  siding.quad([-LX, YN, FL], [-LX, YN, LT], [-LX, LB, LT], [-LX, LB, FL])
  siding.quad([LX, LB, FL], [LX, LB, LT], [LX, YN, LT], [LX, YN, FL])
  white.quad([-LX, YN, LT], [LX, YN, LT], [LX, LB, LT], [-LX, LB, LT])
  box(white, -LX, LX, LB, YN + 0.02, 6.05, 6.3, 'sew')
  const L = north(0, LB)
  bar(green, L, -0.5, 0.5, FL, 4.7, 0.07)
  for (const k of [-1, 1]) plate(win, L, rect(k * 0.72 - 0.12, k * 0.72 + 0.12, 2.6, 4.7), 0.05)
  plate(win, L, rect(-0.84, 0.84, 4.8, 5.15), 0.05)
  shutter(L, -2.3, 1.1, 2.6, 5.2)
  bar(green, L, -0.5, 0.5, 6.3, 8.6, 0.07)
  for (const k of [-1, 1]) shutter(L, k * 2.35, 1.15, 6.6, 8.9)
  // The closet at the west end of the ground floor stands forward.
  box(siding, -LX, -1.15, LB, YN - 1.3, FL, 6.05, 'bstw')
  plate(win, north(0, YN - 1.3), rect(1.55, 3.05, 4.7, 5.15), 0.05)
  {
    const r = 1.03, zs = LT - 0.1 - r, bays = [-2.32, 0, 2.32], F = north(0, YN)
    for (const c of bays) for (let i = 0; i < seg; i++) {
      const a = (Math.PI * i) / seg, b = (Math.PI * (i + 1)) / seg
      const s0 = c + r * Math.cos(b), s1 = c + r * Math.cos(a), z0 = zs + r * Math.sin(b), z1 = zs + r * Math.sin(a)
      plate(white, F, [[s0, z0], [s1, z1], [s1, LT], [s0, LT]], 0.03)
      white.quad(at(F, s1, z1, 0.03), at(F, s0, z0, 0.03), at(F, s0, z0, -0.25), at(F, s1, z1, -0.25))
    }
    for (const s of [-3.42, -1.16, 1.16, 3.42]) { const w = Math.abs(s) > 2 ? 0.09 : 0.13; bar(white, F, s - w, s + w, FL, LT, 0.03, -0.25); if (w > 0.1) white.quad(at(F, s + w, FL, -0.25), at(F, s - w, FL, -0.25), at(F, s - w, LT, -0.25), at(F, s + w, LT, -0.25)) }
    for (const c of bays) { balustrade(white, [c - 1.0, YN - 0.1, 6.3], [c + 1.0, YN - 0.1, 6.3], 0.78, D ? 0.22 : 0, 0.07); if (c) balustrade(white, [c - 1.0, YN - 0.1, FL], [c + 1.0, YN - 0.1, FL], 0.82, D ? 0.22 : 0, 0.07) }
  }
  for (const k of [-1, 1]) {
    shutter(N, k * 4.68, 0.9, 3.1, 5.3)
    plate(green, N, arched(k * 4.68, 0.45, 7.05, 8.62, seg), 0.07)
    archRing(white, N, k * 4.68, 8.62, 0.45, 0.68, 0.14, seg, false)
    hood(N, k * 4.68, 1.3)
    shutter(N, k * 4.68, 0.9, 0.08, 1.6)
    plate(win, N, arched(k * 4.65, 0.42, 10.2, 10.8, seg), 0.05); archRing(white, N, k * 4.65, 10.8, 0.42, 0.58, 0.14, seg, false)
    plate(win, N, arched(k * 2.38, 0.42, 10.2, 11.42, seg), 0.05); archRing(white, N, k * 2.38, 11.42, 0.42, 0.6, 0.14, seg, false)
  }
  plate(win, N, arched(0, 0.42, 10.2, 11.42, seg), 0.05); archRing(white, N, 0, 11.42, 0.42, 0.58, 0.14, seg, false)
  if (D) prism(white, N, [[-0.85, 12.1], [0.85, 12.1], [0, 12.42]], 0, 0.3)
  bar(white, N, -WX, WX, ARCH, 10.12, 0.1)
  // Back steps.
  const flight = (p: Part, x: number, y0: number, y1: number, n: number, z1: number) => {
    for (let i = 0; i < n; i++) {
      const a = y0 + ((y1 - y0) * i) / n, z = (z1 * (i + 1)) / (n + 1)
      box(p, -x, x, Math.min(a, y1), Math.max(a, y1), (z1 * i) / (n + 1), z, 'b' + (y1 > y0 ? 'n' : 's'))
    }
  }
  flight(white, 1.15, 12.2, YN + 0.02, D ? 11 : 5, FL)
  for (const k of [-1, 1]) {
    balustrade(white, [k * 1.12, 12.1, 0.1], [k * 1.12, YN + 0.1, FL], 0.85, D ? 0.3 : 0, 0.08)
    if (D) box(white, k * 1.12 - 0.13, k * 1.12 + 0.13, 12.0, 12.26, 0, 1.15)
  }

  // --- porch floor on brick piers, and the balustrade between the columns
  box(white, -10.03, 10.03, -9.24, YN + 0.02, 2.0, FL, '')
  const cols: XY[] = [...COLX.flatMap((x): XY[] => [[-x, COLY[4]], [x, COLY[4]]]), ...COLY.slice(0, 4).flatMap((y): XY[] => [[-9.57, y], [9.57, y]])]
  for (const c of cols) brick.loft([ring(c, 0.45, 0), ring(c, 0.45, 2.0)])
  const g = D ? 0.33 : 0, R = 0.4
  for (const k of [-1, 1]) {
    balustrade(white, [k * (9.57 - R), COLY[4], FL], [k * (6.08 + R), COLY[4], FL], 0.88, g)
    balustrade(white, [k * (6.08 - R), COLY[4], FL], [k * (2.01 + R), COLY[4], FL], 0.88, g)
    for (let i = 0; i < 4; i++) balustrade(white, [k * 9.57, COLY[i] - R, FL], [k * 9.57, COLY[i + 1] + R, FL], 0.88, g)
    balustrade(white, [k * (9.57 - R), COLY[0], FL], [k * (WX + 0.1), COLY[0], FL], 0.88, g)
  }

  // --- fourteen fluted Corinthian columns
  for (const c of cols) {
    white.loft([ring(c, 0.47, FL), ring(c, 0.47, FL + 0.16)]); white.cap(ring(c, 0.47, FL + 0.16), true)
    round(white, c, 0.45, 0.37, FL + 0.16, FL + 0.42, D ? 14 : 8, true)
    if (D) {
      const n = 36, sec = (r: number, z: number): V3[] => Array.from({ length: n }, (_, i) => { const a = (2 * Math.PI * i) / n, q = i % 2 ? r * 0.92 : r; return [c[0] + q * Math.cos(a), c[1] + q * Math.sin(a), z] })
      white.loft([sec(0.345, FL + 0.42), sec(0.3, 9.0)])
    } else round(white, c, 0.345, 0.3, FL + 0.42, 9.0, 10)
    if (D) { // two tiers of leaves, curling out under the abacus
      const n = 16, leaf = (r: number, q: number, z: number): V3[] => Array.from({ length: n }, (_, i) => { const a = (2 * Math.PI * i) / n, t = i % 2 ? q : r; return [c[0] + t * Math.cos(a), c[1] + t * Math.sin(a), z] })
      for (const [z0, z1, r] of [[9.0, 9.34, 0.47], [9.3, 9.64, 0.55]]) {
        white.loft([leaf(0.32, 0.31, z0), leaf(r - 0.08, 0.33, z1 - 0.1), leaf(r, 0.34, z1)])
        for (let i = 0; i < n; i++) white.tri([c[0], c[1], z1], leaf(r, 0.34, z1)[i], leaf(r, 0.34, z1)[(i + 1) % n])
      }
      white.loft([ring(c, 0.44, 9.62), ring(c, 0.5, 9.68), ring(c, 0.5, ARCH)]); white.cap(ring(c, 0.44, 9.62), false)
    } else white.loft([ring(c, 0.26, 9.0), ring(c, 0.47, 9.66), ring(c, 0.47, ARCH)])
  }

  // --- entablature round three sides, its soffit and the porch ceiling
  const out: XY[] = [[-EX, YN], [-EX, EY], [EX, EY], [EX, YN]], T = 0.6
  const inn: XY[] = [[-EX + T, YN], [-EX + T, EY + T], [EX - T, EY + T], [EX - T, YN]]
  const v = (q: XY, z: number): V3 => [q[0], q[1], z]
  for (let i = 0; i < 3; i++) {
    white.quad(v(out[i], ARCH), v(out[i + 1], ARCH), v(out[i + 1], EAVE), v(out[i], EAVE))
    white.quad(v(inn[i + 1], ARCH), v(inn[i], ARCH), v(inn[i], 10.9), v(inn[i + 1], 10.9))
    white.quad(v(inn[i], ARCH), v(inn[i + 1], ARCH), v(out[i + 1], ARCH), v(out[i], ARCH))
  }
  white.quad([-EX + T, YN, 10.9], [EX - T, YN, 10.9], [EX - T, EY + T, 10.9], [-EX + T, EY + T, 10.9])
  for (const k of [-1, 1]) { // the porches' north ends
    plate(white, N, rect(Math.min(k * EX, k * WX), Math.max(k * EX, k * WX), ARCH, EAVE), 0)
    const a = k * (EX - T), b = k * WX
    white.quad([Math.max(a, b), YN, ARCH], [Math.max(a, b), YN - 0.001, 10.9], [Math.min(a, b), YN - 0.001, 10.9], [Math.min(a, b), YN, ARCH])
  }
  const cornice: XY[] = [[-5.3, YN], ...out, [5.3, YN]]
  band(white, cornice, 10.12, 10.26, 0.13, false, 0.05)
  band(white, cornice, 10.72, 10.86, 0.24, false, 0.06)
  band(white, cornice, 11.08, EAVE, OUT, false, OUT - 0.17)
  if (D) {
    const mod = (f: Face, s0: number, s1: number) => { const n = Math.round((s1 - s0) / 0.82); for (let i = 0; i <= n; i++) { const s = s0 + ((s1 - s0) * i) / n; bar(white, f, s - 0.13, s + 0.13, 10.84, 11.08, 0.6) } }
    mod(south(0, EY), -EX + 0.13, EX - 0.13); mod(west(-EX, 0), -YN + 0.13, -EY - 0.13); mod(east(EX, 0), EY + 0.13, YN - 0.13)
    mod(N, -EX + 0.13, -5.5); mod(N, 5.5, EX - 0.13)
  }

  // --- pediments, front and rear
  const PS = south(0, EY)
  plate(siding, PS, [[-GH, EAVE], [GH, EAVE], [0, APEX]], 0)
  for (const f of [PS, N]) for (const k of [-1, 1]) {
    const t = 0.42, slope = (APEX - EAVE) / GH, q: XY[] = [[k * GH, EAVE], [0, APEX], [0, APEX - t], [k * (GH - t / slope), EAVE]]
    prism(white, f, k > 0 ? q : q.reverse(), 0, OUT)
    if (D && f === PS) for (let i = 0; i < 6; i++) {
      const s = 0.45 + i * 0.82, z = APEX - t - s * slope
      const m: XY[] = [[k * (s - 0.13), z + 0.13 * slope - 0.2], [k * (s + 0.13), z - 0.13 * slope - 0.2], [k * (s + 0.13), z + 0.02], [k * (s - 0.13), z + 0.06]]
      prism(white, f, k > 0 ? m : m.reverse(), 0, 0.58)
    }
  }
  for (const k of [-1, 1]) {
    plate(win, PS, arched(k * 0.41, 0.24, EAVE + 0.03, 12.3, 6), 0.05)
    plate(green, PS, arched(k * 1.92, 0.46, EAVE + 0.03, 11.68, seg), 0.05)
    if (D) { archRing(white, PS, k * 1.92, 11.68, 0.46, 0.56, 0.12, seg, false); archRing(white, PS, k * 0.41, 12.3, 0.24, 0.33, 0.12, 6, false) }
  }

  // --- the hipped roof with a gable run into its front and back
  const e = EAVE + 0.02, bx = 2.46, by = 1.68
  for (const k of [-1, 1]) {
    const m = (x: number, y: number, z: number): V3 => [x * k, y, z]
    const tri = (a: V3, b: V3, c: V3) => (k > 0 ? roof.tri(a, b, c) : roof.tri(a, c, b))
    tri(m(RX, RS, e), m(RX, RN, e), m(bx, by, DECK)); tri(m(RX, RS, e), m(bx, by, DECK), m(bx, -by, DECK))
    tri(m(GH, RS, e), m(RX, RS, e), m(bx, -by, DECK)); tri(m(GH, RS, e), m(bx, -by, DECK), m(0, -by, DECK))
    tri(m(RX, RN, e), m(GH, RN, e), m(bx, by, DECK)); tri(m(GH, RN, e), m(0, by, DECK), m(bx, by, DECK))
    tri(m(GH, RS, e), m(0, -by, DECK), m(0, RS, APEX + 0.02)); tri(m(GH, RN, e), m(0, RN, APEX + 0.02), m(0, by, DECK))
  }

  // --- four chimneys with a corbelled cap
  for (const x of [-6.47, 6.47]) for (const y of [3.33, -2.73]) {
    const r = (h: number, d: number, z: number): V3[] => [[x - h, y - d, z], [x + h, y - d, z], [x + h, y + d, z], [x - h, y + d, z]]
    const top = D ? [r(0.47, 0.67, 12.3), r(0.47, 0.67, 13.42), r(0.41, 0.6, 13.48), r(0.41, 0.6, 14.65), r(0.52, 0.72, 14.82), r(0.52, 0.72, 15.0)] : [r(0.45, 0.65, 12.3), r(0.43, 0.63, 14.65), r(0.52, 0.72, 14.75), r(0.52, 0.72, 15.0)]
    brick.loft(top); brick.cap(top[top.length - 1], true)
  }

  // --- the belvedere
  const B = (x: number, y: number, z0: number, z1: number, skip = 'b') => box(white, -x, x, -y, y, z0, z1, skip)
  B(2.46, 1.68, 13.2, 14.05); B(2.32, 1.54, 14.05, 14.32)
  B(2.2, 1.42, 14.32, 15.95, 'bt')
  const sq = (x: number, y: number): XY[] => [[-x, -y], [x, -y], [x, y], [-x, y]]
  band(white, sq(2.2, 1.42), 15.9, 16.05, 0.12, true, 0.04)
  band(white, sq(2.2, 1.42), 16.3, 16.6, 0.52, true, 0.36)
  white.loft([sq(2.2, 1.42).map((q) => v(q, 15.95)), sq(2.2, 1.42).map((q) => v(q, 16.6))])
  for (const [f, ss] of [[south(0, -1.42), [-1.29, -0.43, 0.43, 1.29]], [north(0, 1.42), [-1.29, -0.43, 0.43, 1.29]], [west(-2.2, 0), [-0.43, 0.43]], [east(2.2, 0), [-0.43, 0.43]]] as [Face, number[]][]) {
    for (const s of ss) { plate(win, f, arched(s, 0.31, 14.42, 15.28, D ? 8 : 6), 0.05); if (D) { archRing(white, f, s, 15.28, 0.31, 0.42, 0.12, 8, false); bar(white, f, s - 0.03, s + 0.03, 14.42, 15.56, 0.08, 0.05) } }
    const w = Math.max(...ss)
    if (D) {
      for (const k of [-1, 1]) bar(white, f, k * (w + 0.65) - 0.2, k * (w + 0.65) + 0.2, 14.32, 15.9, 0.07)
      const n = Math.round((2 * w + 1.6) / 0.36)
      for (let i = 0; i <= n; i++) { const s = -(w + 0.8) + ((2 * w + 1.6) * i) / n; bar(white, f, s - 0.07, s + 0.07, 16.1, 16.3, 0.3) }
    }
  }
  const tx = 2.72, ty = 1.94, tr = 0.78, tz = 16.61, tt = 17.19
  roof.quad([-tx, -ty, tz], [tx, -ty, tz], [tr, 0, tt], [-tr, 0, tt]); roof.quad([tx, ty, tz], [-tx, ty, tz], [-tr, 0, tt], [tr, 0, tt])
  roof.tri([tx, -ty, tz], [tx, ty, tz], [tr, 0, tt]); roof.tri([-tx, ty, tz], [-tx, -ty, tz], [-tr, 0, tt])

  // --- front steps between white balustrades and square newels
  flight(white, 1.95, -12.35, -9.24, D ? 11 : 6, FL)
  for (const k of [-1, 1]) {
    balustrade(white, [k * 2.0, -9.2, FL], [k * 2.0, -11.7, 0.42], 0.86, D ? 0.3 : 0)
    const c: XY = [k * 2.36, -12.15]
    beam(white, [k * 2.0, -11.7, 1.15], [c[0], c[1], 1.15], 0.2, 0.13)
    box(white, c[0] - 0.29, c[0] + 0.29, c[1] - 0.29, c[1] + 0.29, 0, 1.45)
    box(white, c[0] - 0.36, c[0] + 0.36, c[1] - 0.36, c[1] + 0.36, 1.45, 1.6, '')
    if (D) box(white, c[0] - 0.36, c[0] + 0.36, c[1] - 0.36, c[1] + 0.36, 0, 0.3)
  }

  return writeGlb('ilm-bellamy-mansion', [
    { part: white, material: finish('bellamy-white', 0xfaf8f3) },
    { part: siding, material: finish('bellamy-siding', 0xe8e8e4) },
    { part: roof, material: finish('bellamy-roof', 0x9b9c9b) },
    { part: win, material: PALETTE.window },
    { part: green, material: finish('bellamy-shutter', 0x4a5a52) },
    { part: brick, material: finish('bellamy-brick', 0xb0705c) },
  ])
}

if (import.meta.main) {
  for (const [D, file] of [[false, 'ilm-bellamy-mansion.glb'], [true, 'ilm-bellamy-mansion.detail.glb']] as const) {
    const glb = build(D)
    await Bun.write(join(import.meta.dir, '../models', file), glb)
    console.log(file, glb.length)
  }
}
