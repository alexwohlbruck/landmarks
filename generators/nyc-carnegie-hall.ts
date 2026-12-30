/**
 * Carnegie Hall, 881 Seventh Avenue at West 57th Street (William Burnet
 * Tuthill, 1891; studio towers 1894–96) — procedural, CC0-1.0, no textures.
 * bun generators/nyc-carnegie-hall.ts
 *
 * The hall is a block of tan Roman brick and brown terracotta: two arcaded
 * storeys over a base, a bracketed cornice, and an attic of tall round-headed
 * windows under a second cornice. On 57th Street five great arches stand over
 * a balcony and a golden terracotta arcade with a glass-fringed canopy. The
 * 57th Street studio tower rises over the east end of that front; the 56th
 * Street block and its corner tower stand behind.
 *
 * Map frame: x = grid east, y = grid north (West 57th Street), z up, metres,
 * bearing 29. Anchor: area centroid of OSM way/265148502. The map stands
 * y = 0 at 21.2 m NAVD88, the lowest of its terrain at the outline; the
 * pavement of 56th Street is 2.55 m above that (FG), 57th Street's up to 1 m
 * more. Heights below and in the code are over the pavement; the walls run on
 * down to y = 0.
 *
 * The signs. Exception to "no lettering": the building's own name in the
 * frieze over the entrance, "MVSIC HALL" FOVNDED BY ANDREW CARNEGIE, cut in
 * the stone; and its house flags, CARNEGIE HALL in white up a red flag, two
 * on 57th Street either side of the Stars and Stripes and one on Seventh
 * Avenue (2021, 2025 and January 2026 photos; white flags with a red C in
 * 2019). Poster cases, the plaques and small signs over the shops are left
 * out. The scaffold on part of the Seventh Avenue wall (October 2025,
 * January 2026) is temporary and left out.
 *
 * Changed from the first model:
 * - Heights. It measured from the lidar's lowest return, 19.15 m NAVD88, a
 *   hole 4.65 m below the pavement of 56th Street (23.8 m). Hall 35.7 m
 *   (was 40), 57th Street tower 63.7 (was 69), 56th Street block 55.4 (was
 *   61.5), its lower part 40.2 (was 45). OSM's 55.2 m agrees.
 * - The 57th Street tower runs to x 24 as the lidar and OSM do, not 20,
 *   and stands on the hall's own front: the lower storeys and the great
 *   cornice pass under it to the east end. The front has two tall storeys,
 *   not the tower's window grid.
 * - Every bay of both street fronts; the first model repeated a rhythm.
 *
 * Evidence
 * - OSM: way/265148502 (height 55.2), way/1039811293 (a second outline of
 *   the same building).
 * - Lidar: USGS 3DEP NY_NewYorkCity (flown 2014), 0.5 m grid in the model's
 *   frame: every plan edge and height of the blocks.
 * - Cameras: "Carnegie Hall - Full" fitted to the lidar's corners (6 to 22
 *   px at 1920), rectified to both street fronts; "Carnegie Hall - Entrance"
 *   fitted to that (2 to 6 px), rectified to the 57th Street front and its
 *   porch: bays, storeys, balcony, arcade, inscription, canopy, flags.
 * - Photos (Wikimedia Commons):
 *   - "Carnegie Hall - Full (48155558466).jpg" and "Carnegie Hall - Entrance
 *     (48155558951).jpg", Ajay Suresh, CC BY 2.0 (June 2019)
 *   - "Carnegie Hall at Night.jpg", StrangeTraveler, CC BY-SA 4.0 (June
 *     2021): the red flags, the floodlighting, the canopy lit
 *   - "Carnegie Hall October 2025.jpg" and "Carnegie Hall 001.jpg" (January
 *     2026), Kidfly182, CC BY 4.0: the present state
 *
 * Estimated: the 56th Street and east sides, which no open photo shows (a
 * plain storey rhythm); the Seventh Avenue canopy's depth; the flags' east
 * sides (the same words, reading down); the plant on the 56th Street roof
 * (boxes from the lidar). Night: one photo only, white-gold floodlight on
 * the ledges, the attic and the towers' crowns.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { prism, capPoly } from './nyc-570-lexington'
import { Pen, strokes } from './lettering'
import type { Pt } from './outline-letters'
import { type At, type XY, arcPts, arched, band, bar, disc, rect, rod, save, shape } from './coney-kit'

// ---- Plan (lidar, model frame).
const W0 = -22.3, N0 = 31, E0 = 24, S0 = -31.3
const FG = 2.55 // the pavement over y = 0
const TW = 10.6, TS = 20 // the 57th Street tower's west and south faces
const LY = -10.5, SY = -22.6 // the 56th Street loggia's and corner tower's north faces
// ---- Heights over the pavement (lidar, less 4.65).
const LEDGE = 10.9, MAIN = 28.2, ATTIC = 35, TOWER = 61.8, LOGGIA = 40.2, BLOCK = 54.2

// Walls, seen from the street: s to the reader's right, d out.
const N: At = (s, z, d = 0) => [-s, N0 + d, z] // West 57th Street
const W: At = (s, z, d = 0) => [W0 - d, -s, z] // Seventh Avenue
const S: At = (s, z, d = 0) => [s, S0 - d, z] // West 56th Street

/** Stands the building on its pavement: everything up by FG, the walls' feet left at y = 0 (parts are y-up). */
function lift(p: Part) { for (let i = 1; i < p.pos.length; i += 3) if (p.pos[i] > 0.001) p.pos[i] += FG }

/** Centre-lines of the capitals, in a box one high; the value is each one's width. */
const CAPS: Record<string, [number, (p: Pen) => unknown]> = {
  A: [0.86, (p) => p.moveTo([0, 0]).lineTo([0.43, 1]).lineTo([0.86, 0]).moveTo([0.15, 0.34]).lineTo([0.71, 0.34])],
  B: [0.6, (p) => p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.3, 1]).quadTo([0.54, 1], [0.54, 0.77], 3).quadTo([0.54, 0.54], [0.3, 0.54], 3).lineTo([0, 0.54]).moveTo([0.3, 0.54]).quadTo([0.62, 0.52], [0.62, 0.27], 3).quadTo([0.6, 0], [0.3, 0], 3).lineTo([0, 0])],
  C: [0.8, (p) => p.moveTo([0.8, 0.82]).quadTo([0.66, 1], [0.46, 1], 3).quadTo([0, 1], [0, 0.5], 4).quadTo([0, 0], [0.46, 0], 4).quadTo([0.68, 0], [0.8, 0.18], 3)],
  D: [0.76, (p) => p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.32, 1]).quadTo([0.78, 1], [0.78, 0.5], 4).quadTo([0.78, 0], [0.32, 0], 4).lineTo([0, 0])],
  E: [0.56, (p) => p.moveTo([0.56, 1]).lineTo([0, 1]).lineTo([0, 0]).lineTo([0.58, 0]).moveTo([0, 0.52]).lineTo([0.46, 0.52])],
  F: [0.52, (p) => p.moveTo([0.54, 1]).lineTo([0, 1]).lineTo([0, 0]).moveTo([0, 0.52]).lineTo([0.44, 0.52])],
  G: [0.84, (p) => p.moveTo([0.8, 0.82]).quadTo([0.66, 1], [0.46, 1], 3).quadTo([0, 1], [0, 0.5], 4).quadTo([0, 0], [0.46, 0], 4).lineTo([0.8, 0.1]).lineTo([0.8, 0.44]).lineTo([0.54, 0.44])],
  H: [0.78, (p) => p.moveTo([0, 0]).lineTo([0, 1]).moveTo([0.78, 0]).lineTo([0.78, 1]).moveTo([0, 0.52]).lineTo([0.78, 0.52])],
  I: [0.02, (p) => p.moveTo([0, 0]).lineTo([0, 1])],
  L: [0.52, (p) => p.moveTo([0, 1]).lineTo([0, 0]).lineTo([0.54, 0])],
  M: [0.96, (p) => p.moveTo([0, 0]).lineTo([0.1, 1]).lineTo([0.48, 0.1]).lineTo([0.86, 1]).lineTo([0.96, 0])],
  N: [0.78, (p) => p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.78, 0]).lineTo([0.78, 1])],
  O: [0.92, (p) => p.circle([0.46, 0.5], 0.46, 0.5, 10)],
  R: [0.66, (p) => p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.32, 1]).quadTo([0.6, 1], [0.6, 0.75], 3).quadTo([0.6, 0.5], [0.32, 0.5], 3).lineTo([0, 0.5]).moveTo([0.3, 0.5]).lineTo([0.68, 0])],
  S: [0.54, (p) => p.moveTo([0.5, 0.86]).quadTo([0.4, 1], [0.26, 1], 3).quadTo([0.02, 1], [0.02, 0.76], 3).quadTo([0.02, 0.58], [0.28, 0.5], 3).quadTo([0.56, 0.42], [0.56, 0.24], 3).quadTo([0.54, 0], [0.26, 0], 3).quadTo([0.1, 0], [0, 0.16], 3)],
  V: [0.8, (p) => p.moveTo([0, 1]).lineTo([0.4, 0]).lineTo([0.8, 1])],
  W: [1.16, (p) => p.moveTo([0, 1]).lineTo([0.3, 0]).lineTo([0.58, 1]).lineTo([0.86, 0]).lineTo([1.16, 1])],
  Y: [0.76, (p) => p.moveTo([0, 1]).lineTo([0.38, 0.5]).lineTo([0.76, 1]).moveTo([0.38, 0.5]).lineTo([0.38, 0])],
  '"': [0.2, (p) => p.moveTo([0, 1.02]).lineTo([0.05, 0.8]).moveTo([0.18, 1.02]).lineTo([0.23, 0.8])],
}
/** A line of capitals of height 1, `gap` between letters; returns its paths and length. */
function words(text: string, gap: number, space: number): { paths: Pt[][]; length: number } {
  const all = new Pen()
  let u = 0
  for (const ch of text) {
    if (ch === ' ') { u += space - gap; continue }
    const [w, draw] = CAPS[ch], pen = new Pen(); draw(pen); all.add(pen, u); u += w + gap
  }
  return { paths: all.paths, length: u - gap }
}

/** Floodlighting, after the 2021 night photo: how much of it falls on a point. */
const flood = (trim: boolean) => (p: V3, n: V3) => {
  if (n[2] > 0.7 || n[0] > 0.3 || n[1] < -0.3) return 0
  const [x, y] = p, z = p[2] - FG, tower = x > TW - 1.8 && y > TS - (trim ? 1.8 : 0.01)
  if (!trim && z > 55.5 && z < 63) return 0 // the studios' wall, which starts on the tower's corner
  if (tower && z >= MAIN + (trim ? 1 : 0)) return z >= 55.4 ? 0.85 : trim ? 0.7 : 0
  if (x > W0 + 0.6 && y < N0 - 0.6) return 0 // only the two street fronts
  if (y < SY + 1.6 && z > ATTIC + 0.95) return trim ? 0.6 : 0
  if (z >= MAIN - (trim ? 1 : 0)) return z < ATTIC + 0.95 ? (trim ? 0.95 : 0.75) : 0
  if (z >= LEDGE) return Math.max(trim ? 0.35 : 0, 0.95 - (z - LEDGE) * 0.17)
  return 0
}

function build(det: boolean) {
  const P = () => new Part(), brick = P(), trim = P(), win = P(), roof = P(), dark = P(), red = P(), lamp = P()
  const gold = det ? P() : trim, pale = det ? P() : trim, granite = det ? P() : brick, door = det ? P() : dark, navy = P()
  const n = det ? 10 : 6

  // ------------------------------------------------------------ The masses
  /** A block with a parapet; its walls cut at the heights where the light changes, inside a moulding. */
  const mass = (r: XY[], z0: number, z1: number, par = 0.5, p = brick, cuts: number[] = []) => {
    const zs = [z0, ...cuts.filter((z) => z > z0 && z < z1), z1 + par]
    for (let i = 0; i < zs.length - 1; i++) r.forEach((a, k) => { const b = r[(k + 1) % r.length], lo = i ? zs[i] : z0, hi = zs[i + 1]; p.quad([...a, lo], [...b, lo], [...b, hi], [...a, hi]) })
    if (!par) { capPoly(roof, r, z1); return }
    const [x0, y0] = r[0], [x1, y1] = r[2], t = 0.45, i: XY[] = [[x0 + t, y0 + t], [x1 - t, y0 + t], [x1 - t, y1 - t], [x0 + t, y1 - t]]
    r.forEach((a, k) => { const m = (k + 1) % 4, b = r[m], z = z1 + par; p.quad([...a, z], [...b, z], [...i[m], z], [...i[k], z]); p.quad([...i[m], z1], [...i[k], z1], [...i[k], z], [...i[m], z]) })
    capPoly(roof, i, z1)
  }
  const box = (x0: number, y0: number, x1: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
  const cuts = [LEDGE - 0.2, LEDGE, 13.2, 16.5, MAIN - 0.2, MAIN]
  mass(box(W0, SY, TW, N0), 0, ATTIC, 0.7, brick, cuts) // the hall
  mass(box(TW, TS, E0, N0), 0, TOWER, 1.9, brick, [...cuts, 55.2, 55.4])
  mass(box(TW, 0.5, 22.3, TS), 0, 58.2)
  mass(box(11.5, 0.6, 18.3, 5.6), 58, 61, 0.3)
  mass(box(TW, -14, 16.6, 0.5), 0, 55.1)
  mass(box(W0, S0, -16.8, SY), 0, BLOCK, 1.2, brick, [...cuts, 35.9, 36.1])
  mass(box(W0, SY, -16.8, LY), ATTIC, LOGGIA - 0.5, 0.5)
  mass(box(-16.8, S0, 17.5, -14), 0, BLOCK, 1.2)
  mass(box(11.5, -19, 16.3, -10), 54, 62.5, 0.3)
  // Plant and studios on the roofs.
  for (const [x0, y0, x1, y1, z] of [[-13.2, -28.4, -7.4, -21.6, 58.3], [5, -27.6, 10.3, -20.5, 58.9], [-5.2, -23.4, -0.8, -17.6, 56.8], [-3, -28, 0.4, -24.4, 59.2]]) mass(box(x0, y0, x1, y1), BLOCK, z, 0.2)
  mass(box(3.8, 6, 8.6, 26.5), ATTIC, 38.7, 0.25)

  // ------------------------------------------------------------ The pieces
  /** A round-headed opening with its brown surround. */
  const arch = (at: At, c: number, w: number, z0: number, top: number, o: { p?: Part; blind?: boolean; hood?: number; bars?: boolean; d?: number } = {}) => {
    const r = w / 2, sp = top - r, d = o.d ?? 0
    if (!o.blind) shape(o.p ?? win, at, arched(c, w, z0, sp, r, n), d + 0.05)
    else if (det) shape(trim, at, arched(c, w, z0, sp, r, n), d + 0.04)
    if (o.blind && !det) shape(trim, at, arched(c, w, z0, sp, r, n), d + 0.05)
    if (o.blind && det) shape(brick, at, arched(c, w - 0.22, z0, sp, r - 0.11, n), d + 0.06)
    const h = o.hood ?? 0.3
    if (h && (det || !o.blind)) band(trim, at, arcPts(c, sp, r, r, n), arcPts(c, sp, r + h, r + h, n), d + (det ? 0.16 : 0.1))
    if (det && !o.blind) {
      bar(trim, at, c - r - 0.12, c + r + 0.12, z0 - 0.16, z0, d, d + 0.18, 'tb')
      if (o.bars !== false) bar(trim, at, c - r, c + r, sp - 0.07, sp + 0.07, d + 0.05, d + 0.12, '')
      if (w > 1.3) bar(trim, at, c - 0.05, c + 0.05, z0, top - 0.08, d + 0.05, d + 0.11, '')
    }
  }
  const square = (at: At, c: number, w: number, z0: number, z1: number, d = 0) => { rect(win, at, c - w / 2, c + w / 2, z0, z1, d + 0.05); if (det) { bar(trim, at, c - w / 2 - 0.1, c + w / 2 + 0.1, z0 - 0.16, z0, d, d + 0.16, 'tb'); bar(trim, at, c - w / 2, c + w / 2, (z0 + z1) / 2 - 0.04, (z0 + z1) / 2 + 0.04, d + 0.05, d + 0.1, '') } }
  /** A moulding from s0 to s1, flaring from `lo` to `hi`; its ends run on by the flare where a corner follows. */
  const mould = (p: Part, at: At, s0: number, s1: number, z0: number, z1: number, hi: number, lo = hi * 0.4, m0 = true, m1 = true) => {
    const q = (e: 0 | 1, z: number, d: number) => at(e ? s1 + (m1 ? d : 0) : s0 - (m0 ? d : 0), z, d)
    p.quad(q(0, z0, lo), q(1, z0, lo), q(1, z1, hi), q(0, z1, hi)); p.quad(q(0, z1, hi), q(1, z1, hi), q(1, z1, 0), q(0, z1, 0)); p.quad(q(0, z0, 0), q(1, z0, 0), q(1, z0, lo), q(0, z0, lo))
    if (!m0) p.quad(at(s0, z0, 0), at(s0, z0, lo), at(s0, z1, hi), at(s0, z1, 0))
    if (!m1) p.quad(at(s1, z0, lo), at(s1, z0, 0), at(s1, z1, 0), at(s1, z1, hi))
  }
  const brackets = (at: At, s0: number, s1: number, z0: number, z1: number, d: number, step: number, w = 0.24) => { if (det) for (let k = 0, m = Math.round((s1 - s0) / step); k <= m; k++) { const s = s0 + ((s1 - s0) * k) / m; bar(trim, at, s - w / 2, s + w / 2, z0, z1, 0, d, 'lrb') } }
  const pilaster = (at: At, s: number, w: number, z0: number, z1: number, d = 0.2) => { bar(trim, at, s - w / 2, s + w / 2, z0, z1, 0, d, 'lr'); if (det) bar(trim, at, s - w / 2 - 0.08, s + w / 2 + 0.08, z1 - 0.45, z1, 0, d + 0.12, 'lrb') }
  const frame = (at: At, s0: number, s1: number, z0: number, z1: number) => { if (!det) return; for (const [a, b, c, e] of [[s0, s1, z0, z0 + 0.12], [s0, s1, z1 - 0.12, z1], [s0, s0 + 0.12, z0, z1], [s1 - 0.12, s1, z0, z1]]) bar(trim, at, a, b, c, e, 0, 0.08, 'tb') }
  /** The carved frieze with its bosses. */
  const frieze = (at: At, s0: number, s1: number, z0: number, z1: number) => {
    bar(trim, at, s0, s1, z0, z1, 0, 0.1, 'tb'); if (!det) return
    for (let s = s0 + 0.75, k = 0; s < s1 - 0.3; s += 0.75, k++) shape(brick, at, disc(s, (z0 + z1) / 2, k % 3 === 1 ? 0.28 : 0.2, k % 3 === 1 ? 0.28 : 0.12, 8), 0.12)
  }

  // ------------------------------------------------- Lines round the hall
  const NL = -E0, NR = -W0, WL = -N0, WR = -S0
  for (const [at, a, b, c0, c1] of [[N, NL, NR, false, true], [W, WL, WR, true, false]] as [At, number, number, boolean, boolean][]) {
    mould(trim, at, a, b, 27.2, MAIN, 1.15, 0.35, c0, c1); brackets(at, a + 0.4, b - 0.4, 26.75, 27.4, 0.85, 0.85)
    if (det) { mould(trim, at, a, b, 26.05, 26.25, 0.15, 0.1, c0, c1); mould(trim, at, a, b, 21.85, 22.1, 0.2, 0.1, c0, c1) }
    mould(trim, at, a, b, 10.3, LEDGE, 0.5, 0.15, c0, c1); brackets(at, a + 0.4, b - 0.4, 10.1, 10.42, 0.28, 0.6, 0.2)
    if (det) { mould(trim, at, a, b, 6.35, 6.75, 0.2, 0.1, c0, c1); mould(granite, at, a, b, 0, 1.1, 0.15, 0.15, c0, c1) }
  }
  // The attic's cornice and its balustrade.
  const AN: [number, number] = [-TW, NR], AW: [number, number] = [WL, -SY]
  for (const [at, [a, b], c0, c1] of [[N, AN, false, true], [W, AW, true, false]] as [At, [number, number], boolean, boolean][]) {
    mould(trim, at, a, b, 34.0, 34.9, 0.95, 0.3, c0, c1); brackets(at, a + 0.3, b - 0.3, 33.75, 34.1, 0.6, 0.6, 0.18)
    if (det) { mould(trim, at, a, b, 35.55, 35.75, 0.15, 0.1, c0, c1); mould(trim, at, a, b, 33.2, 33.45, 0.15, 0.1, c0, c1) }
  }

  // --------------------------------------------------- West 57th Street
  const MID = 1.05, BAY = 4.68, BAYS = [-2, -1, 0, 1, 2].map((k) => MID + BAY * k)
  for (const c of BAYS) {
    // The great arch: a fanlight, and two storeys of paired windows.
    const w = det ? 1.05 : 2.75
    for (const q of det ? [-0.82, 0.82] : [0]) { rect(win, N, c + q - w / 2, c + q + w / 2, 12.1, 14.75, 0.05); rect(win, N, c + q - w / 2, c + q + w / 2, 16.6, 18.5, 0.05) }
    shape(win, N, [[c - 1.35, 19.1], [c + 1.35, 19.1], ...arcPts(c, 19.1, 1.35, 1.15, n)], 0.05)
    band(trim, N, arcPts(c, 19.1, 1.35, 1.15, n), arcPts(c, 19.1, 1.7, 1.6, n), 0.12)
    band(trim, N, arcPts(c, 19.1, det ? 1.85 : 1.7, det ? 1.82 : 1.6, n), arcPts(c, 19.1, 2.25, 2.25, n), 0.22)
    if (det) {
      bar(trim, N, c - 0.18, c + 0.18, 20.75, 21.75, 0, 0.42)
      for (const q of [-0.6, 0.6]) bar(trim, N, c + q - 0.06, c + q + 0.06, 19.1, 20.1, 0.05, 0.12, '')
      for (const [z0, z1] of [[12.1, 14.75], [16.0, 18.5]]) bar(trim, N, c - 0.2, c + 0.2, z0, z1, 0, 0.2, 'lr')
      for (const q of [-1.42, 1.42]) bar(trim, N, c + q - 0.07, c + q + 0.07, 12.1, 18.7, 0, 0.12, 'lr')
      for (const [z0, z1] of [[13.35, 13.45], [17.35, 17.45]]) for (const q of [-0.82, 0.82]) bar(trim, N, c + q - 0.52, c + q + 0.52, z0, z1, 0.05, 0.1, '')
    }
    bar(trim, N, c - 1.5, c + 1.5, 15.0, det ? 15.7 : 16.4, 0, 0.15, 'tb'); if (det) { bar(trim, N, c - 1.4, c + 1.4, 16.4, 16.6, 0, 0.16, 'tb'); frame(N, c - 1.3, c - 0.25, 15.8, 16.35); frame(N, c + 0.25, c + 1.3, 15.8, 16.35) }
    // The row of paired windows over it, between short piers.
    if (det) for (const q of [-0.62, 0.62]) arch(N, c + q, 0.85, 22.45, 24.05, { hood: 0.14 })
    else arch(N, c, 2.0, 22.45, 24.2, { hood: 0 })
    if (det) { bar(trim, N, c - 1.55, c + 1.55, 24.55, 24.95, 0, 0.25); for (const a of [c - 2.35, c + 1.55]) bar(brick, N, a, a + 0.8, 22.1, 24.55, 0, 0.18, 'lr'); shape(trim, N, disc(c + BAY / 2, 25.45, 0.34, 0.22, 8), 0.12) }
  }
  bar(trim, N, MID - 11.6, MID + 11.6, 18.65, 19.1, 0, 0.22, 'tb')
  if (det) for (const k of [-1.5, -0.5, 0.5, 1.5]) frieze(N, MID + BAY * k - 0.72, MID + BAY * k + 0.72, 17.8, 18.65)
  // Its two flanks.
  for (const [a, b, up, lo, pil] of [[-24.2, -12.2, [-21.7, -19.55, -17.4, -15.25], [-21.5, -18.7, -15.9], [-23.3, -20.6, -17.9, -15.2]], [13.4, 22.2, [15.7, 17.8, 19.9], [15.8, 19.4], [14.4, 17.6, 20.7]]] as [number, number, number[], number[], number[]][]) {
    frieze(N, a, b, 17.75, 18.65); if (det) frieze(N, a + 0.6, b - 0.6, 26.3, 27.1)
    up.forEach((c, i) => arch(N, c, det ? 0.95 : 1.2, 22.5, 24.9, { blind: a > 0 && i === 1 }))
    for (const c of lo) arch(N, c, 1.35, 11.8, 14.3)
    if (det) { frame(N, a + 0.9, b - 0.9, 16.0, 17.25); for (const c of pil) for (const q of [-0.22, 0.22]) pilaster(N, c + q, 0.26, 19.2, 21.6, 0.1); frame(N, a + 1.6, b - 1.6, 7.7, 9.3) }
  }
  // The balcony on its brackets.
  {
    const a = -12.0, b = 14.1, D = 1.55
    bar(trim, N, a, b, 10.45, 11.0, 0, D); if (det) bar(trim, N, a + 0.15, b - 0.15, 10.2, 10.45, 0, D - 0.3)
    brackets(N, a + 0.5, b - 0.5, 9.65, 10.25, 1.05, 1.52, 0.32)
    if (!det) bar(trim, N, a + 0.15, b - 0.15, 11.0, 11.95, D - 0.35, D - 0.1)
    else {
      bar(trim, N, a + 0.1, b - 0.1, 11.75, 11.95, D - 0.45, D - 0.05); bar(trim, N, a + 0.1, b - 0.1, 11.0, 11.12, D - 0.45, D - 0.05, 't')
      for (const s of [a + 0.75, MID - 7.1, MID - 2.35, MID + 2.35, MID + 7.1, b - 0.75]) bar(trim, N, s - 0.65, s + 0.65, 11.0, 11.8, D - 0.42, D - 0.08)
      for (let s = a + 1.6; s < b - 1.4; s += 0.27) if (![MID - 7.1, MID - 2.35, MID + 2.35, MID + 7.1].some((v) => Math.abs(s - v) < 0.75)) bar(trim, N, s - 0.07, s + 0.07, 11.1, 11.76, D - 0.32, D - 0.18, 'lr')
      for (const [s, q] of [[a + 0.1, 'l'], [b - 0.1, 'r']] as [number, string][]) bar(trim, N, q === 'l' ? s : s - 0.35, q === 'l' ? s + 0.35 : s, 11, 11.95, 0, D - 0.1)
    }
  }
  // The porch: a golden arcade over a granite frieze and piers.
  {
    const a = -11.3, b = 13.4, D = 0.9, H: At = (s, z, d = 0) => N(s, z, D + d), AB = [-8.05, -3.5, MID, 5.6, 10.15]
    bar(gold, N, a, b, 6.95, 10.2, 0, D, 'lr'); bar(pale, N, a - 0.08, b + 0.08, 5.8, 6.95, 0, D + 0.1)
    bar(dark, N, a, b, 0, 5.8, 0, det ? 0.12 : D, 'lr')
    for (const c of AB) {
      if (det) { band(trim, H, arcPts(c, 6.98, 1.17, 1.17, n), arcPts(c, 6.98, 1.34, 1.34, n), 0.05); band(trim, H, arcPts(c, 6.98, 1.66, 1.66, n), arcPts(c, 6.98, 1.74, 1.74, n), 0.05); band(trim, H, arcPts(c, 6.98, 2.08, 2.08, n), arcPts(c, 6.98, 2.2, 2.2, n), 0.08); bar(trim, H, c - 0.17, c + 0.17, 8.6, 9.4, 0, 0.3) }
      shape(win, H, [[c - 1.17, 6.98], [c + 1.17, 6.98], ...arcPts(c, 6.98, 1.17, 1.17, n)], 0.04)
      if (det) for (const q of [-0.55, 0, 0.55]) bar(dark, H, c + q - 0.03, c + q + 0.03, 6.98, 6.98 + Math.sqrt(1.3 - q * q), 0.04, 0.07, '')
    }
    if (det) {
      mould(pale, H, a, b, 6.7, 6.95, 0.3, 0.12)
      // Piers of rusticated granite with paired columns, and the glazed doors behind.
      for (const s of [a + 0.95, ...[-1.5, -0.5, 0.5, 1.5].map((k) => MID + 4.55 * k), b - 0.95]) {
        bar(granite, N, s - 1.0, s + 1.0, 0, 2.35, 0, D + 0.25, 'tlr'); bar(granite, N, s - 0.85, s + 0.85, 2.35, 4.85, 0, D - 0.05, 'lr'); bar(pale, N, s - 0.95, s + 0.95, 4.85, 5.8, 0, D + 0.05, 'blr')
        for (const q of [-0.5, 0.5]) bar(granite, N, s + q - 0.22, s + q + 0.22, 2.35, 4.85, D - 0.05, D + 0.12, 'lr')
        if (s < b - 2 && s > a + 2) shape(trim, H, disc(s, 8.6, 0.24, 0.24, 10), 0.05)
      }
      for (const c of AB) for (const q of [-0.6, 0.6]) { rect(door, N, c + q - 0.55, c + q + 0.55, 0.25, 2.6, 0.16); rect(door, N, c + q - 0.55, c + q + 0.55, 2.75, 3.5, 0.16) }
      // MVSIC HALL FOVNDED BY ANDREW CARNEGIE, cut in the frieze.
      const cut = (t: string, s0: number, s1: number, h: number, gap: number, sp: number) => {
        const l = words(t, gap, sp), k = (s1 - s0) / l.length
        strokes(dark, l.paths, { width: 0.034 / k, depth: 0, flat: true, place: (u, v) => H(s0 + u * k, 6.14 + v * h, 0.12) })
      }
      cut('"MVSIC HALL"', -4.85, -2.15, 0.25, 0.42, 1.0); cut('FOVNDED BY', 0.1, 1.95, 0.2, 0.5, 1.1); cut('ANDREW CARNEGIE', 4.1, 7.05, 0.24, 0.3, 0.7)
      for (const s of [3.33, 7.88, 12.4]) { strokes(dark, new Pen().circle([s, 6.26], 0.14, 0.14, 10).paths, { width: 0.05, depth: 0, flat: true, place: (u, v) => H(u, v, 0.12) }); for (const q of [-1, 1]) strokes(dark, [[[s, 6.41], [s + q * 0.2, 6.44]]], { width: 0.035, depth: 0, flat: true, place: (u, v) => H(u, v, 0.12) }) }
    }
    // The canopy: five bays fringed with glass squares, on tie rods.
    const D1 = 5.3, c0 = -10.3, c1 = 12.4, Z0 = 3.75, Z1 = 4.62
    if (!det) { bar(dark, N, c0, c1, Z0, Z1, D, D1); rect(lamp, N, c0 + 0.1, c1 - 0.1, Z0 + 0.12, Z1 - 0.25, D1 + 0.03) }
    else {
      bar(dark, N, c0 + 0.3, c1 - 0.3, Z0 + 0.25, Z1 - 0.12, D, D1 - 0.6)
      const w = (c1 - c0 - 4 * 0.75) / 5
      for (let k = 0; k < 5; k++) {
        const s0 = c0 + k * (w + 0.75), s1 = s0 + w
        bar(dark, N, s0 - 0.08, s1 + 0.08, Z1 - 0.14, Z1, D + 0.6, D1 + 0.1); bar(dark, N, s0, s1, Z0 + 0.1, Z1 - 0.14, D + 0.6, D1 - 0.04)
        const cells = 11, u = w / cells
        for (let i = 0; i < cells; i++) { rect(lamp, N, s0 + u * i + 0.04, s0 + u * (i + 1) - 0.04, Z0 + 0.38, Z1 - 0.2, D1); rect(lamp, N, s0 + u * i + 0.04, s0 + u * (i + 1) - 0.04, Z0, Z0 + 0.32, D1); if (i % 2) rect(dark, N, s0 + u * i, s0 + u * (i + 1), Z0, Z0 + 0.06, D1 - 0.02) }
        for (const [s, q] of [[s0, -1], [s1, 1]]) { const e: At = (v, z, d = 0) => N(s + q * d, z, q > 0 ? D1 - v : D + 0.6 + v); for (let i = 0; i < 10; i++) { const l = (D1 - D - 0.6) / 10; rect(lamp, e, l * i + 0.04, l * (i + 1) - 0.04, Z0 + 0.38, Z1 - 0.2, 0.02); rect(lamp, e, l * i + 0.04, l * (i + 1) - 0.04, Z0, Z0 + 0.32, 0.02) } }
      }
      for (const s of [-1.5, -0.5, 0.5, 1.5].map((k) => MID + 4.55 * k)) for (const q of [-0.05, 0.05]) rod(dark, N(s + q, 8.6, D + 0.05), N(s + q + (s - MID) * 0.02, Z1, 4.3), 0.05)
    }
  }
  // The attic: tall round-headed windows in twos and threes between pilasters.
  const attic = (at: At, groups: [number, number][], niches: number[], pil: number[]) => {
    for (const [c, m] of groups) {
      if (det) for (let k = 0; k < m; k++) arch(at, c + (k - (m - 1) / 2) * 1.8, 1.42, 28.75, 32.75, { hood: 0.2 })
      else for (let k = 0; k < m; k++) arch(at, c + (k - (m - 1) / 2) * 1.8, 1.45, 28.6, 32.75, { hood: 0 })
    }
    for (const s of pil) pilaster(at, s, det ? 0.4 : 0.6, MAIN, det ? 33.2 : 34)
    if (det) for (const s of niches) { frame(at, s - 0.55, s + 0.55, 29.2, 32.9); square(at, s, 0.5, 29.6, 31); shape(trim, at, disc(s, 32, 0.34, 0.34, 10), 0.1); shape(win, at, disc(s, 32, 0.2, 0.2, 8), 0.12) }
  }
  attic(N, [[-7.6, 2], [1.05, 3], [10.45, 3], [18.05, 3]], [-4.25, 5.35], det ? [-10.2, -9.6, -5.8, -2.6, 3.95, 6.75, 7.4, 13.3, 14.2, 15.05, 20.9, 21.9] : [-9.8, -5.6, 4.3, 7.1, 14.2, 21.5])

  // ---------------------------------------------------- Seventh Avenue
  // Two flanks alike, each three blind or open arches over three.
  for (const [a, b, up, lo, blind] of [[-30.6, -17.6, [-26.9, -23.9, -20.9], [-27.2, -24.3, -21.4], true], [10.9, 23.2, [13.6, 16.6, 19.8], [13.2, 16.3, 19.3], false]] as [number, number, number[], number[], boolean][]) {
    frieze(W, a - 0.4, b + 1.6, 17.7, 18.55); if (det) frieze(W, a + 0.6, b - 0.6, 26.3, 27.1)
    for (const c of up) arch(W, c, 1.4, 22.45, 25.2, { blind })
    for (const c of lo) arch(W, c, 1.3, 11.5, 14.2, { blind })
    if (det) { frame(W, a + 1, b - 1, 15.2, 17.1); for (const k of [0.1, 0.37, 0.64, 0.91]) for (const q of [-0.22, 0.22]) pilaster(W, a + (b - a) * k + q, 0.26, 19.0, 21.5, 0.1) }
  }
  // Between them, four great blind arches over sunk panels.
  for (const c of [-13.9, -6.9, 0, 6.8]) {
    const sp = 18.55
    shape(trim, W, [[c - 1.45, sp], [c + 1.45, sp], ...arcPts(c, sp, 1.45, 1.45, n)], 0.04)
    if (det) shape(brick, W, [[c - 1.3, sp], [c + 1.3, sp], ...arcPts(c, sp, 1.3, 1.3, n)], 0.06)
    band(trim, W, arcPts(c, sp, 1.9, 1.9, n), arcPts(c, sp, 2.3, 2.3, n), 0.2)
    if (det) { bar(trim, W, c - 0.16, c + 0.16, 20.3, 21.2, 0, 0.4); frame(W, c - 1.45, c + 1.45, 11.3, 14.7); bar(trim, W, c - 2.3, c + 2.3, 18.35, 18.55, 0, 0.15, 'tb') }
  }
  if (det) {
    for (const [a, b] of [[-4.6, -2.3], [2.3, 4.6]]) frieze(W, a, b, 17.65, 18.35)
    // The base: sunk panels, and arched doorways with a round light.
    for (let s = -27.6; s < 22; s += 6.6) { frame(W, s - 2.1, s - 0.1, 7.7, 9.6); frame(W, s + 0.1, s + 2.1, 7.7, 9.6) }
    for (const s of [24.6, 25.9]) for (const z of [18, 21.8]) rect(win, W, s - 0.15, s + 0.15, z, z + 1.6, 0.05)
  }
  for (const c of [-27, -8.2, -1.3, 5.6]) {
    bar(trim, W, c - 1.75, c + 1.75, 0, 6.2, 0, 0.12, 'tlr')
    band(gold, W, arcPts(c, 4.0, 1.0, 1.0, n), arcPts(c, 4.0, 1.5, 1.5, n), det ? 0.3 : 0.2)
    shape(gold, W, [[c - 1, 4], [c + 1, 4], ...arcPts(c, 4.0, 1.0, 1.0, n)], 0.15); if (det) shape(win, W, disc(c, 4.42, 0.32, 0.32, 10), 0.18)
    rect(det && c > -20 ? win : dark, W, c - 1.05, c + 1.05, 0.3, 3.75, 0.16); if (det) bar(trim, W, c - 1.5, c + 1.5, 3.75, 4.0, 0, 0.35)
  }
  // Its entrance to the smaller halls, under a flat canopy.
  bar(dark, W, 10.8, 31, 3.75, 4.5, 0, 3.4); rect(lamp, W, det ? 23.5 : 11, 30.9, 3.95, 4.3, 3.43)
  for (const c of [13, 16, 19, 22.4, 25.8, 29]) { rect(det ? door : dark, W, c - 1.1, c + 1.1, 0.2, 3.4, 0.06); if (det) bar(trim, W, c + 1.3, c + 1.7, 0, 3.75, 0, 0.2, 'lr') }
  if (det) for (const c of [11.9, 14.4, 27]) arch(W, c, 1.6, 5.1, 6.1, { bars: false })
  attic(W, [[-26.75, 2], [-21.6, 2], [-14.4, 3], [-7.6, 3], [-0.9, 3], [5.6, 3], [12.1, 2], [17.4, 2]], [-24.2, 14.75], det ? [-29.0, -28.4, -19.4, -18.4, -17.3, -11.4, -10.7, -4.5, 2.35, 8.7, 9.6, 10.5, 19.4, 20.4] : [-29.2, -18.4, -11, -4.3, 2.3, 9.4, 19.6])
  // The iron fire stair: a landing, a flight down, a long gallery.
  {
    const D = det ? 1.35 : 1.2
    const path: [number, number][] = [[-16.4, 22.3], [-12.2, 22.3], [-5.2, 15.2], [30.6, 15.2]]
    for (let i = 0; i < 3; i++) {
      const [a, za] = path[i], [b, zb] = path[i + 1], q = (h: number) => [W(a, za + h, 0), W(b, zb + h, 0), W(b, zb + h, D), W(a, za + h, D)] as const
      const top = q(0), low = q(-0.25)
      trim.quad(top[3], top[2], top[1], top[0]); trim.quad(...low)
      trim.quad(W(a, za - 0.25, D), W(b, zb - 0.25, D), W(b, zb, D), W(a, za, D))
      if (!det) { if (i !== 1) rect(dark, W, a, b, za + 0.35, za + 0.55, D); continue }
      for (const h of [0.55, 1.05]) rod(dark, W(a, za + h, D - 0.04), W(b, zb + h, D - 0.04), 0.06)
      const m = Math.round(Math.hypot(b - a, zb - za) / 0.85)
      for (let k = 0; k <= m; k++) { const s = a + ((b - a) * k) / m, z = za + ((zb - za) * k) / m; rect(dark, W, s - 0.03, s + 0.03, z, z + 1.05, D - 0.03); if (i !== 1 && k % 2 === 0) { const e = W(s, z - 1.0, 0); rod(dark, e, W(s, z - 0.25, D - 0.1), 0.09) } }
    }
    for (const [s, z] of [[-16.4, 22.3], [30.6, 15.2]]) rod(dark, W(s, z + 1.05, 0), W(s, z + 1.05, D), 0.06)
  }

  // ------------------------------------------------------- The towers
  /** The arcaded top storey of a tower under its great cornice. */
  const crown = (at: At, s0: number, s1: number, z: number, top: number, out: number, holes: [number, number][], m0: boolean, m1: boolean) => {
    const tall = top - z > 7
    mould(trim, at, s0, s1, z, z + 0.8, 0.45, 0.15, m0, m1)
    for (const [c, w] of holes) arch(at, c, w, z + (tall ? 1.5 : 1.15), top - (tall ? 3.2 : 1.6), { hood: 0.2 })
    if (det) { for (const [c, w] of holes) for (const q of [-1, 1]) pilaster(at, c + q * (w / 2 + 0.3), 0.18, z + 0.8, top - (tall ? 3.0 : 1.7), 0.16); if (tall) mould(trim, at, s0, s1, top - 2.75, top - 2.5, 0.2, 0.1, m0, m1); brackets(at, s0 + 0.3, s1 - 0.3, top - 1.65, top - 0.85, out * 0.75, 0.8) }
    mould(trim, at, s0, s1, top - 1.05, top, out, 0.4, m0, m1)
  }
  const TWf: At = (s, z, d = 0) => [TW - d, -s, z], TEf: At = (s, z, d = 0) => [E0 + d, s, z], TSf: At = (s, z, d = 0) => [s, TS - d, z]
  crown(N, -E0, -TW, 55.6, TOWER + 1.9, 1.4, [[-22.3, 1.2], [-19, 1.2], [-17.2, 1.2], [-15.4, 1.2], [-12.2, 1.2]], true, true)
  crown(TWf, -N0, -TS, 55.6, TOWER + 1.9, 1.4, [[-29.2, 1.15], [-27.4, 1.15], [-23.6, 1.15], [-21.8, 1.15]], true, true)
  crown(TEf, TS, N0, 55.6, TOWER + 1.9, 1.4, [[21.8, 1.15], [23.6, 1.15], [27.4, 1.15], [29.2, 1.15]], true, true)
  mould(trim, TSf, TW, E0, TOWER + 0.85, TOWER + 1.9, 1.4, 0.4)
  // 57th Street: a broad studio window on each floor between two slits.
  for (const [z0, z1] of [[29.7, 33.2], [36.3, 39.8], [43.2, 46.6], [49.9, 53.3]]) {
    if (det) for (const q of [-1.05, 0, 1.05]) square(N, -18.3 + q, 0.95, z0, z1); else rect(win, N, -19.9, -16.7, z0, z1, 0.05)
    bar(trim, N, -20.1, -16.5, z1, z1 + 0.35, 0, 0.25)
    if (det) { for (const q of [-1.62, 1.62]) bar(trim, N, -18.3 + q - 0.1, -18.3 + q + 0.1, z0, z1, 0, 0.18, 'lr'); if (z0 > 32) { bar(dark, N, -20.6, -16.0, z0 - 0.4, z0 - 0.25, 0, 0.95); rod(dark, N(-20.6, z0 + 0.45, 0.9), N(-16, z0 + 0.45, 0.9), 0.06); for (let s = -20.55; s < -15.9; s += 0.46) rect(dark, N, s - 0.02, s + 0.02, z0 - 0.25, z0 + 0.45, 0.9) } }
    for (const s of [-21.9, -14.7]) square(N, s, det ? 0.75 : 0.95, z0 + 0.3, z0 + 2.2)
  }
  // Its side over the hall's roof has four plain windows; the studios behind it have more.
  for (const s of [-28.4, -23]) for (const z of [38.8, 47]) square(TWf, s, 1.3, z, z + 2.3)
  for (const z of [37.2, 41.4, 45.6, 49.8]) for (const s of [-17.6, -13.6, -9.6, -5.6, -1.6]) square(TWf, s, det ? 2.4 : 2.6, z, z + 2.5)
  mould(trim, TWf, -TS, -0.5, 57.4, 58.7, 0.5, 0.15, false, true)
  // The corner tower on 56th Street: tiers of three arches in a carved field.
  const tier = (at: At, c: number) => {
    for (const [z0, z1] of [[36.9, 39.7], [41, 44.2], [45.5, 48.7]]) { if (det) bar(trim, at, c - 2.75, c + 2.75, z0 - 0.45, z1 + 0.45, 0, 0.1); for (const k of [-1, 0, 1]) arch(at, c + k * 1.75, 1.25, z0, z1, { hood: 0.2, bars: false, d: det ? 0.1 : 0 }) }
    if (det) bar(trim, at, c - 2.9, c + 2.9, 49.25, 49.6, 0, 0.3)
  }
  tier(W, 27); crown(W, -SY, WR, 49.6, 55.4, 1.3, [25.0, 26.35, 27.7, 29.05].map((c) => [c, 0.95] as [number, number]), true, true)
  crown(S, W0, 17.5, 49.6, 55.4, 1.3, Array.from({ length: 13 }, (_, k) => [W0 + 1.6 + k * 3.05, 1.3] as [number, number]), true, true)
  { const B: At = (s, z, d = 0) => [-s, SY + d, z]; mould(trim, B, 16.8, -W0, 54.35, 55.4, 1.3, 0.4, false, true) }
  // The loggia between it and the hall.
  for (const c of [12.3, 14.5, 17.4, 19.6]) arch(W, c + 0.55, 1.5, 36.2, 38.7, { hood: 0.2 })
  mould(trim, W, -LY, -SY, 39.4, LOGGIA, 0.55, 0.2, true, false); { const B: At = (s, z, d = 0) => [-s, LY + d, z]; mould(trim, B, 16.8, -W0, 39.4, LOGGIA, 0.55, 0.2, false, true); for (const c of [18.4, 20.7]) arch(B, c, 1.4, 36.2, 38.7, { hood: 0.2 }) }
  // The 56th Street block over the hall's roof: two bays of tiered arches and big studio windows.
  const BN: At = (s, z, d = 0) => [-s, -14 + d, z]
  for (const z of [37.2, 42.2, 47.2]) { for (const c of [-5.5, 1, 7.5]) square(BN, c, 4.2, z, z + 3); for (const k of [-1, 0, 1]) arch(BN, 13.2 + k * 1.35, 1.0, z, z + 3, { hood: 0.18, bars: false }) }
  mould(trim, BN, -17.5, 16.8, 54.7, 55.4, 0.6, 0.2, false, false)
  // West 56th Street and the sides no photo shows: an even rhythm of windows.
  for (let k = 0; k < 13; k++) for (const z of det ? [12, 16, 20, 24, 29, 33, 37, 41, 45] : [12, 20, 29, 37, 44]) square(S, W0 + 1.6 + k * 3.05, 1.5, z, z + (det ? 2.2 : 4))
  for (const [z0, z1, d] of [[10.3, LEDGE, 0.5], [27.2, MAIN, 1.15]]) mould(trim, S, W0, 17.5, z0, z1, d, 0.2, true, false)
  for (let k = 0; k < 6; k++) { rect(win, S, W0 + 3.3 + k * 6.1, W0 + 6 + k * 6.1, 5.2, 8.6, 0.05); rect(dark, S, W0 + 3.3 + k * 6.1, W0 + 6 + k * 6.1, 0.8, 3.8, 0.05) }

  // ---------------------------------------------------------- The flags
  /** A flag on a slanting pole, hanging in the plane square to the wall. `sheet` maps (out, z) into it. */
  const flag = (at: At, s: number, zb: number, db: number, k: number, own: boolean) => {
    const p = (d: number, z: number, e = 0) => at(s + e, zb + (z - 11.8) * k, db + (d - 1.1) * k)
    rod(dark, p(1.0, 11.7), p(4.75, 15.1), det ? 0.09 : 0.16)
    const T: [number, number] = [4.55, 14.9], Q: [number, number] = [2.8, 13.3], bot = 11.3
    const poly = (part: Part, pts: Pt[], e: number, side: number) => { const f = p(3, 12, 1), g = p(3, 12, 0), out: V3 = [side * (f[0] - g[0]), side * (f[1] - g[1]), 0]; for (let i = 1; i < pts.length - 1; i++) part.tri(p(...pts[0], e * side), p(...pts[i], e * side), p(...pts[i + 1], e * side), undefined, undefined, undefined, [out, out, out]) }
    for (const side of [1, -1]) { // +1 is the side to the reader's right
      const e = 0.03
      if (own) poly(red, [T, [T[0], bot], [Q[0], bot], Q], e, side)
      if (own && det) {
        // White capitals up the outer edge: CARNEGIE, then HALL inside it.
        for (const [t, a, z, len] of [['CARNEGIE', 0.1, 11.42, 2.45], ['HALL', 0.52, 12.02, 1.25]] as [string, number, number, number][]) {
          const l = words(t, 0.24, 1), c = len / l.length, h = 0.33
          strokes(pale, l.paths, { width: 0.075 / c, depth: 0, flat: true, place: (u, v, w) => (side > 0 ? p(T[0] - a - h + v * h, z + u * c, (e + 0.02 + w)) : p(T[0] - a - h + v * h, z + len - u * c, -(e + 0.02 + w))) })
        }
      }
      if (!own && det) {
        // Thirteen stripes along the cloth, and the union next to the tip.
        const hi = (d: number) => Q[1] + ((d - Q[0]) / (T[0] - Q[0])) * (T[1] - Q[1]), w = (T[0] - Q[0]) / 13
        for (let i = 0; i < 13; i++) { const a = Q[0] + w * i, b = a + w; poly(i % 2 ? pale : red, [[b, hi(b)], [b, bot], [a, bot], [a, hi(a)]], e, side) }
        const m = T[0] - w * 7; poly(navy, [[T[0], T[1]], [T[0], 13.1], [m, 13.1], [m, hi(m)]], e + 0.015, side)
      }
    }
  }
  // The low model has no white or blue to spare, so it leaves the Stars and Stripes out.
  for (const [s, own] of [[-6.15, true], [MID, false], [8.1, true]] as [number, boolean][]) if (own || det) flag(N, s, 11.8, 1.1, 1, own)
  for (const [s, own] of [[22.2, false], [27.2, true]] as [number, boolean][]) if (own || det) flag(W, s, 6.4, 0.1, 0.85, own)
  return { brick, trim, win, roof, dark, red, lamp, gold, pale, granite, door, navy }
}

if (import.meta.main) for (const det of [false, true]) {
  const g = build(det)
  for (const p of new Set(Object.values(g))) lift(p) // the low model shares parts between names
  const lit = (name: string, color: number, f: (p: V3, n: V3) => number) => ({ ...finish(name, color), floodlight: f })
  await save('Carnegie Hall', 'nyc-carnegie-hall', det, [
    { part: g.brick, material: lit('carnegie-brick', 0xd5a686, flood(false)) },
    { part: g.trim, material: lit('carnegie-terracotta', 0xbd8a68, flood(true)) },
    { part: g.win, material: PALETTE.window },
    { part: g.roof, material: PALETTE.roof },
    { part: g.dark, material: finish('carnegie-iron', 0x4c4a4a) },
    { part: g.red, material: { ...finish('carnegie-flag-red', 0xd2232a), floodlight: () => 0.8 } },
    { part: g.lamp, material: finish('neon-lantern', 0xc9ded6) },
    ...(det ? [
      { part: g.gold, material: lit('carnegie-gold-terracotta', 0xdfb673, (p, n) => (n[2] > 0.7 ? 0 : 0.9)) },
      { part: g.pale, material: lit('carnegie-pale-granite', 0xe9ddd4, () => 0.75) },
      { part: g.granite, material: lit('carnegie-granite', 0xa98073, (p, n) => (p[1] > N0 + 0.2 && n[2] < 0.7 ? 0.5 : 0)) },
      { part: g.door, material: { ...PALETTE.entrance, color: 0x7d746a } },
      { part: g.navy, material: { ...finish('carnegie-flag-blue', 0x2f3f78), floodlight: () => 0.6 } },
    ] : []),
  ], { bearing: 29, osm: 'way/265148502', height: FG + 63.7 })
}
