/**
 * Watts Street Baptist Church, 800-804 Watts Street at Urban Avenue, Durham, NC
 * (Stanhope S. Johnson of Lynchburg, 1923-25; educational wing by Marion Ham,
 * 1950), a contributing building of the Trinity Historic District: procedural,
 * CC0-1.0, no textures.
 *   bun generators/dur-watts-street-church.ts
 *
 * Frame: x away from Watts Street, y north, z up, metres, turned 0.56 degrees; the
 * origin is the area centroid of OSM way/76739404. Heights are written above the
 * paving at the front steps and stored 2.6 m higher: the ground falls to the
 * south-east corner of the lot, less on the map's terrain than in the photos, so
 * the church stands up to 0.4 m high at the front to keep the south steps clear.
 *
 * Identity: random blocks of grey Waynesville granite with pale stone trim under
 * steep red tile; a steep west gable with a stone finial, a tall five-light
 * traceried window over a broad red Tudor door; a square crenellated tower with a
 * red tile pyramid and louvred belfry windows, its red door up a long flight of
 * steps; a cross wing with its own gable to Urban Avenue.
 *
 * Heights: no lidar covers Durham and none is published. All come from six photos
 * whose cameras were solved together (1 to 4 px) on the plan of the aerials, the
 * foot of the front steps as zero; about 0.3 m. The two solved doors come out 2.7
 * and 2.75 m high and the steps at 0.16 to 0.17 m, so the scale is right.
 * - west gable: finial 14.9, shoulders 7.45; ridge 13.1, eaves 5.7
 * - tower: parapet 17.85, cornice 16.6, belfry sill 10.45, pyramid 21.45
 * - cross wing: finial 14.7, shoulders 7.7, ridge 13.3, eaves 6.5
 * Estimated: the small north gable (ridge 9.3 from the aerial's valley line,
 * finial 11.7 from one photo, 1 m); the low east block (1.3, from its shadow).
 * Plan: the NC OneMap orthophotos of two years, halfway between their opposite
 * leans. The OSM outline has the right shape but sits 1.8 m too far south.
 * Doubts: no open photo shows the north side of the nave, or the cross wing from
 * the north or east. The nave's north windows mirror the south ones; the
 * wing's long walls north of the nave and its north end are plain.
 *
 * Night: the lanterns by both doors are neon-lantern, since photos show their pale
 * glass by day. The windows glow; louvres are not windows.
 * Lettering goes beyond STYLE.md, "Famous signs", at the owner's wish: the lawn
 * sign carries its real letters, detail model only.
 * Left out: the pictures in the glass, downpipes, stone joints, noticeboard, planting,
 * the scaffold of 2019.
 *
 * Sources
 * - OSM (ODbL): way/76739404
 * - West front (camera fit): Warren LeMay, CC0
 *   https://commons.wikimedia.org/wiki/File:Watts_Street_Baptist_Church,_Trinity_Park,_Durham,_NC_(49140580357).jpg
 * - West front from below, window and lanterns: Warren LeMay, CC0
 *   https://commons.wikimedia.org/wiki/File:Watts_Street_Baptist_Church,_Trinity_Park,_Durham,_NC_(49139892228).jpg
 * - From the south-west with the lawn sign (camera fit): Warren LeMay, CC0
 *   https://commons.wikimedia.org/wiki/File:Watts_Street_Baptist_Church,_Trinity_Park,_Durham,_NC_(49140584297).jpg
 * - Nave and tower from Urban Avenue (camera fit): Warren LeMay, CC0
 *   https://commons.wikimedia.org/wiki/File:Watts_Street_Baptist_Church,_Trinity_Park,_Durham,_NC_(49139895423).jpg
 * - Tower and cross wing (camera fit): Warren LeMay, CC0
 *   https://commons.wikimedia.org/wiki/File:Watts_Street_Baptist_Church,_Trinity_Park,_Durham,_NC_(49140390251).jpg
 * - Nave window: Warren LeMay, CC0
 *   https://commons.wikimedia.org/wiki/File:Watts_Street_Baptist_Church,_Trinity_Park,_Durham,_NC_(49140586252).jpg
 * - Tower door from Urban Avenue (camera fit): Ildar Sagdejev, CC BY-SA 3.0
 *   https://commons.wikimedia.org/wiki/File:2008-06-28_Watts_Street_Baptist_Church_from_Urban_Ave.jpg
 * - The whole church from the corner (camera fit): Ildar Sagdejev, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:2009-03-20_Watts_Street_Baptist_Church.jpg
 * - NC OneMap orthophotos, Orthoimagery_Latest and Orthoimagery_2016_2019: NC OneMap terms: free and unrestricted use
 *   https://services.nconemap.gov/secure/rest/services/Imagery/Orthoimagery_Latest/ImageServer
 *   https://services.nconemap.gov/secure/rest/services/Imagery/Orthoimagery_2016_2019/ImageServer
 * - Trinity Historic District nomination (National Register, 1986), no. 311: public record, cited for facts
 *   https://files.nc.gov/ncdcr/nr/DH0927.pdf
 * - Watts Street Baptist Church, A Brief History (architect, stone): cited for facts
 *   https://wattsstreet.org/welcome/about-us/a-brief-history/
 * - Wikipedia (the 1950 wing's architect): cited for facts
 *   https://en.wikipedia.org/wiki/Watts_Street_Baptist_Church
 */
import { finish, PALETTE, windowVariant } from './palette'
import type { V3 } from './mesh'
import { Pen, type Pt } from './lettering'
import { bars, beam, block, box, disc, emit, gabled, pane, poly, reveal, sheet, Sunk, surround, undersides, Wall, type Open, type P2 } from './dur-duke-memorial-church'
import { CAPS, ink } from './dur-immaculate-conception'

const G = -2.6, LOW = G
const UP: V3 = [0, 0, 1]

// ------------------------------------------------------------ shared with dur-asbury-methodist-church.ts
const p = (f: (q: Pen) => Pen) => f(new Pen()).paths
const ROMAN: Record<string, [Pt[][], number]> = {
  ...CAPS,
  B: [p((q) => q.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.2, 1]).cubicTo([0.58, 1], [0.58, 0.54], [0.2, 0.54], 4).cubicTo([0.68, 0.54], [0.68, 0], [0.2, 0], 5).lineTo([0, 0]).moveTo([0, 0.54]).lineTo([0.2, 0.54])), 0.56],
  D: [p((q) => q.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.22, 1]).cubicTo([0.86, 1], [0.86, 0], [0.22, 0], 6).lineTo([0, 0])), 0.7],
  V: [p((q) => q.moveTo([0, 1]).lineTo([0.36, 0]).lineTo([0.72, 1])), 0.72],
  X: [p((q) => q.moveTo([0, 1]).lineTo([0.66, 0]).moveTo([0.66, 1]).lineTo([0, 0])), 0.66],
  Y: [p((q) => q.moveTo([0, 1]).lineTo([0.34, 0.48]).lineTo([0.34, 0]).moveTo([0.68, 1]).lineTo([0.34, 0.48])), 0.68],
  1: [p((q) => q.moveTo([0.02, 0.8]).lineTo([0.18, 1]).lineTo([0.18, 0])), 0.2],
  3: [p((q) => q.moveTo([0.02, 0.86]).cubicTo([0.2, 1.1], [0.54, 0.96], [0.42, 0.66], 4).lineTo([0.2, 0.54]).cubicTo([0.62, 0.56], [0.56, -0.06], [0.2, 0], 5).lineTo([0, 0.14])), 0.5],
  8: [p((q) => q.moveTo([0.26, 0.54]).cubicTo([-0.08, 0.62], [0, 1], [0.26, 1], 4).cubicTo([0.52, 1], [0.6, 0.62], [0.26, 0.54], 4).cubicTo([-0.14, 0.46], [-0.06, 0], [0.26, 0], 4).cubicTo([0.58, 0], [0.66, 0.46], [0.26, 0.54], 4)), 0.52],
  9: [p((q) => q.moveTo([0.48, 0.66]).cubicTo([0.44, 0.36], [0, 0.36], [0, 0.7], 4).cubicTo([0, 1.1], [0.5, 1.1], [0.5, 0.66], 5).cubicTo([0.5, 0.3], [0.38, 0.06], [0.1, 0], 3)), 0.5],
}
/** A centred line of capitals; `serif` puts a foot on every upright that ends at the cap or base line. */
export function roman(part: Sunk, w: Wall, text: string, u: number, z: number, h: number, t: number, off: number, serif = true, gap = 0.26) {
  let x = u - ([...text].reduce((s, c) => s + (ROMAN[c][1] + gap) * h, -gap * h)) / 2
  for (const c of text) {
    const [paths, wide] = ROMAN[c]
    ink(part, w, paths, x, z, h, t, off)
    if (serif) for (const q of paths) for (const [a, b] of [[q[0], q[1]], [q[q.length - 1], q[q.length - 2]]]) {
      if (Math.abs(a[1] - 0.5) < 0.49 || Math.abs(a[1] - b[1]) < 0.45 || 'CSO389'.includes(c)) continue
      ink(part, w, [[[a[0] - 0.13, a[1]], [a[0] + 0.13, a[1]]]], x, z + (a[1] ? -t * 0.25 : t * 0.25), h, t * 0.5, off + 0.001)
    }
    x += (wide + gap) * h
  }
}
/** A west- or east-facing (s = -1 or 1) wall between two y. */
export const run = (x: number, s: number, y0: number, y1: number) => (s > 0 ? new Wall([x, y0], [x, y1]) : new Wall([x, y1], [x, y0]))
/** The back of a free-standing block, which `block` leaves open. */
export const rear = (part: Sunk, w: Wall, u0: number, u1: number, z0: number, z1: number, o: number) => poly(part, [w.at(u0, z0, o), w.at(u1, z0, o), w.at(u1, z1, o), w.at(u0, z1, o)], [-w.n[0], -w.n[1], 0])
/** A little gabled stone cap on a pier. */
export function gablet(part: Sunk, w: Wall, u: number, hw: number, z0: number, z1: number, o: number, base = true) {
  poly(part, [w.at(u - hw, z0, o), w.at(u + hw, z0, o), w.at(u, z1, o)], w.n)
  for (const s of [-1, 1]) poly(part, [w.at(u + s * hw, z0, o), w.at(u, z1, o), w.at(u, z1, 0), w.at(u + s * hw, z0, 0)], w.dir(s, 0.8))
  if (base) poly(part, [w.at(u - hw, z0, o), w.at(u + hw, z0, o), w.at(u + hw, z0, 0), w.at(u - hw, z0, 0)], [0, 0, -1])
}

// ------------------------------------------------------------ the church
/** Front wall, nave axis and half width; ridge and eaves; the tower's centre; the wing's axis, half width and ends. */
const XF = -30.77, YN = -2.5, NH = 6.3, RN = 13.1, EN = 5.7
const TX = -2.33, TY = -9.68, TH = 3.0
const XG = 6.9, WH = 6.4, YS = -20.19, YE = 31.3, RG = 13.3, EG = 6.5

function build(D: boolean) {
  undersides(D)
  const part = () => new Sunk(G)
  const rock = part(), stone = part(), tile = part(), glass = part(), red = part(), louvre = part(), glow = part()
  const white = D ? part() : stone, dark = D ? part() : louvre, blue = D ? part() : glass, flat = D ? part() : stone
  const n = D ? 12 : 8

  /** A parapet gable with flat shoulders, sloping copings and a stepped finial. */
  const gable = (w: Wall, hw: number, K: number, A: number, F: number, holes: Open[] = [], fin = 0.42) => {
    const L = 2 * hw, fl = 0.75, top: P2[] = [[0, K], [fl, K], [hw, A], [L - fl, K], [L, K]], back = 0.55, inward: V3 = [-w.n[0], -w.n[1], 0]
    sheet(rock, w, 0, L, LOW, top, holes)
    sheet(rock, w, 0, L, K - 1.9, top, [], -back, true)
    for (const [u, s] of [[0, 1], [L, -1]]) {
      beam(stone, w.at(u + s * fl, K, 0.12), w.at(hw, A, 0.12), inward, back + 0.2, 0.26, false)
      block(stone, w, Math.min(u - s * 0.1, u + s * (fl + 0.1)), Math.max(u - s * 0.1, u + s * (fl + 0.1)), K - 0.05, K + 0.25, -back - 0.08, 0.14)
      poly(rock, [w.at(u, LOW), w.at(u, K), w.at(u, K, -back), w.at(u, LOW, -back)], w.dir(-s, 0))
      rear(stone, w, Math.min(u - s * 0.1, u + s * (fl + 0.1)), Math.max(u - s * 0.1, u + s * (fl + 0.1)), K - 0.05, K + 0.25, -back - 0.08)
      rear(rock, w, Math.min(u, u + s * 0.4), Math.max(u, u + s * 0.4), LOW, K - 1.9, -back)
    }
    rear(stone, w, hw - fin, hw + fin, A - 0.75, F - 0.36, -back - 0.1); rear(stone, w, hw - fin * 0.62, hw + fin * 0.62, F - 0.36, F - 0.14, -back - 0.04)
    block(stone, w, hw - fin, hw + fin, A - 0.75, F - 0.36, -back - 0.1, 0.13, 0, false)
    block(stone, w, hw - fin * 0.62, hw + fin * 0.62, F - 0.36, F - 0.14, -back - 0.04, 0.1, 0, false)
    if (D) { 
      const f = fin * 0.62, z = F - 0.14, b = -back - 0.04
      for (const [o, d] of [[0.1, w.n], [b, inward]] as [number, V3][]) poly(stone, [w.at(hw - f, z, o), w.at(hw + f, z, o), w.at(hw, F, o)], d)
      for (const s of [-1, 1]) poly(stone, [w.at(hw + s * f, z, 0.1), w.at(hw, F, 0.1), w.at(hw, F, b), w.at(hw + s * f, z, b)], w.dir(s, 2))
      block(stone, w, hw - 0.27, hw + 0.27, A - 1.35, A - 0.7, 0, 0.1) }
  }
  /** A traceried opening: set back in the detail model, flush in the low one. */
  const deep = 0.3
  const light = (w: Wall, o: Open) => {
    if (D) { reveal(white, w, o, 0.02, -deep); pane(glass, w, o, -deep) } else pane(glass, w, o, 0.04)
    surround(white, w, o, D ? 0.1 : 0.16, 0.05, o.z0, false)
  }
  const T = D ? -deep + 0.06 : 0.08
  /** The nave's three-light window. */
  const nave = (w: Wall, u: number) => {
    const o: Open = { u, hw: 0.84, z0: 1.9, zs: 3.75, rise: 1.15, n: D ? 10 : 8 }
    light(w, o)
    block(stone, w, u - 1, u + 1, 1.68, 1.9, 0, 0.12, 0.08)
    if (!D) { bars(white, w, o, [-0.29, 0.29], [3.7], 0.13, T); return o }
    ink(white, w, [-0.29, 0.29].map((x): Pt[] => [[x, 1.9], [x, 3.5]]), u, 0, 1, 0.12, T)
    ink(white, w, [-0.56, 0, 0.56].flatMap((x): Pt[][] => [[[x - 0.27, 3.42], [x - 0.13, 3.68], [x, 3.8], [x + 0.13, 3.68], [x + 0.27, 3.42]]]), u, 0, 1, 0.1, T + 0.01)
    ink(white, w, [[[-0.56, 3.8], [-0.42, 4.02], [-0.28, 4.12], [-0.14, 4.02], [0, 3.8], [0.14, 4.02], [0.28, 4.12], [0.42, 4.02], [0.56, 3.8]], [[-0.28, 4.12], [-0.2, 4.78]], [[0.28, 4.12], [0.2, 4.78]], [[0, 3.8], [0, 4.3]]], u, 0, 1, 0.09, T + 0.02)
    return o
  }
  /** A buttress: two stages of granite with a sloping stone set-off and a gablet. */
  const butt = (w: Wall, u: number, zt = 4.85, hw = 0.33, o0 = 0.75, o1 = 0.5) => {
    block(rock, w, u - hw, u + hw, LOW, 3.6, 0, o0, 0, false)
    block(stone, w, u - hw - 0.03, u + hw + 0.03, 3.55, 3.95, 0, o0 + 0.04, 0.28)
    block(rock, w, u - hw, u + hw, 3.8, zt, 0, o1, 0, false)
    gablet(stone, w, u, hw + 0.07, zt, zt + 0.6, o1 + 0.06, D)
    if (D) block(stone, w, u - hw - 0.05, u + hw + 0.05, 0.62, 0.9, 0, o0 + 0.06, 0.1)
  }
  /** A square-headed pair or single in a white frame. */
  const sash = (w: Wall, u: number, z0: number, z1: number, hw: number, k: number) => {
    pane(white, w, { u, hw: hw + 0.1, z0: z0 - 0.08, zs: z1 + 0.1 }, 0.03)
    const c = (2 * hw) / k
    for (let i = 0; i < k; i++) pane(glass, w, { u: u - hw + c * (i + 0.5), hw: c / 2 - 0.05, z0, zs: z1 }, 0.05)
    if (D) { block(stone, w, u - hw - 0.18, u + hw + 0.18, z0 - 0.24, z0 - 0.06, 0, 0.12); block(white, w, u - hw, u + hw, (z0 + z1) / 2 - 0.03, (z0 + z1) / 2 + 0.03, 0.05, 0.08, 0, false) }
  }
  /** A bronze lantern: pale lit glass between a foot and a pointed cap, on its bracket. */
  const lantern = (w: Wall, u: number, z: number, o: number, h: number) => {
    const c = w.at(u, 0, o), k = 6, r = (y: number, q: number): V3[] => Array.from({ length: k }, (_, i) => [c[0] + q * Math.cos((Math.PI * 2 * i) / k), c[1] + q * Math.sin((Math.PI * 2 * i) / k), y])
    const b = D ? 0.14 : 0.2
    glow.loft([r(z, b * 0.75), r(z + h, b)]); glow.cap(r(z, b * 0.75), false); if (!D) glow.cap(r(z + h, b), true)
    if (!D) return
    dark.loft([r(z + h, b + 0.03), r(z + h + 0.2, 0.03)]); dark.cap(r(z + h, b + 0.03), false)
    dark.loft([r(z - 0.12, 0.03), r(z, b * 0.8)])
    block(dark, w, u - 0.025, u + 0.025, z - 0.16, z - 0.1, 0, o); block(dark, w, u - 0.05, u + 0.05, z - 0.3, z + 0.1, 0, 0.04)
    const [lo, hi] = [r(z, b * 0.77), r(z + h, b * 1.02)]
    for (let i = 0; i < k; i++) beam(dark, lo[i], hi[i], [(lo[i][0] - c[0]) * 0.12, (lo[i][1] - c[1]) * 0.12, 0], 1, 0.03, false)
  }

  // ------------------------------------------------------------ the west front
  const F = new Wall([XF, YN + 6.44], [XF, YN - 6.44]), M = 6.44
  const great: Open = { u: M, hw: 2.1, z0: 4.85, zs: 8.0, rise: 2.75, n: D ? 16 : 10 }
  const door: Open = { u: M, hw: 1.65, z0: 0.8, zs: 2.65, rise: 0.82, n: D ? 14 : 8 }
  gable(F, M, 7.2, 13.85, 14.86, D ? [great, door] : [])
  light(F, great)
  // five lights under flowing tracery
  const pair = (q: Pt[]): Pt[][] => [q, q.map(([x, z]): Pt => [-x, z])]
  if (D) {
    pane(blue, F, { u: M, hw: 0.36, z0: 7.5, zs: 8.7, rise: 0.4, n: 6 }, -deep + 0.02)
    ink(white, F, [...pair([[0.43, 4.85], [0.43, 10.1]]), ...pair([[1.27, 4.85], [1.27, 8.0]])], M, 0, 1, 0.17, T)
    ink(white, F, [
      ...pair([[1.27, 8.0], [0.95, 8.95], [0.43, 9.75]]), // outer mullions fork
      ...pair([[1.27, 8.0], [1.42, 8.8], [1.2, 9.6], [1.12, 10.1]]), ...pair([[0.43, 8.0], [0.6, 8.75], [1.2, 9.6]]),
      ...pair([[2.1, 7.75], [1.9, 8.1], [1.68, 8.2], [1.46, 8.1], [1.27, 7.75]]), ...pair([[1.27, 7.9], [1.05, 8.2], [0.85, 8.32], [0.65, 8.2], [0.43, 7.9]]),
      [[-0.43, 8.75], [-0.2, 9.1], [0, 9.2], [0.2, 9.1], [0.43, 8.75]], [[-0.43, 9.95], [-0.2, 10.25], [0, 10.75], [0.2, 10.25], [0.43, 9.95]],
      ...pair([[0.43, 9.4], [0.65, 9.75], [0.76, 10.38]]), ...pair([[1.68, 8.2], [1.74, 8.8], [1.58, 9.58]]),
    ], M, 0, 1, 0.15, T + 0.02)
    bars(white, F, great, [], [5.6], 0.08, T + 0.01)
  } else {
    bars(white, F, great, [-0.43, 0.43], [], 0.2, T)
    ink(white, F, [...pair([[1.27, 4.85], [1.27, 8.0], [0.95, 8.95], [0.43, 9.75]]), ...pair([[1.27, 8.0], [1.42, 8.8], [1.2, 9.6], [1.1, 10.05]])], M, 0, 1, 0.2, T)
    ink(white, F, pair([[0.43, 8.1], [2.05, 8.1]]), M, 0, 1, 0.2, T + 0.01)
  }
  // the label over the great window, turned out level at its foot
  surround(stone, F, { ...great, hw: 2.42, rise: 3.05 }, 0.28, 0.16, 8.0, D)
  for (const s of [-1, 1]) {
    block(stone, F, Math.min(M + s * 2.45, M + s * 3.5), Math.max(M + s * 2.45, M + s * 3.5), 7.85, 8.1, 0, 0.2, 0.06)
    if (D) { const u = M + s * 2.88; block(stone, F, u - 0.36, u + 0.36, 5.82, 7.6, 0, 0.05); for (const t of [-1, 1]) block(stone, F, u + t * 0.31 - 0.05, u + t * 0.31 + 0.05, 5.82, 7.6, 0.05, 0.1, 0, false); block(stone, F, u - 0.36, u + 0.36, 5.76, 5.9, 0, 0.12) }
    else pane(stone, F, { u: M + s * 2.88, hw: 0.36, z0: 5.82, zs: 7.6 }, 0.05)
    // the slim piers that carry the lanterns
    const u = M + s * 2.72
    block(rock, F, u - 0.25, u + 0.25, LOW, 4.95, 0, 0.5, 0, false); gablet(stone, F, u, 0.28, 4.95, 5.55, 0.54, D)
    if (D) block(stone, F, u - 0.29, u + 0.29, 0.6, 0.9, 0, 0.56, 0.1)
    lantern(F, u, 4.2, D ? 0.78 : 0.68, 0.4)
    // cusped slit
    const c: Open = { u: M + s * 4.5, hw: 0.17, z0: 2.05, zs: 3.15, rise: 0.22, n: 6 }
    pane(white, F, { ...c, hw: 0.32, z0: 1.85, zs: 3.52, rise: 0 }, 0.05); pane(glass, F, c, 0.07)
    butt(F, M + s * 6.08, 4.85, 0.33, 0.8, 0.55)
  }
  // the door: a pale panelled surround, moulded arch, four red leaves
  const head_ = 4.55
  if (D) {
    reveal(stone, F, door, 0.1, -0.35); pane(red, F, door, -0.35)
    sheet(stone, F, M - 2.15, M + 2.15, 0.8, head_, [door], 0.1)
    for (const s of [-1, 1]) poly(stone, [F.at(M + s * 2.15, 0.8), F.at(M + s * 2.15, head_), F.at(M + s * 2.15, head_, 0.1), F.at(M + s * 2.15, 0.8, 0.1)], F.dir(s, 0))
    surround(stone, F, { ...door, hw: 1.75, rise: 0.9 }, 0.12, 0.17, 2.65); surround(stone, F, { ...door, hw: 2.0, rise: 1.1 }, 0.1, 0.17, 2.65)
    for (const x of [-1.6, -0.95, -0.3, 0.3, 0.95, 1.6]) block(stone, F, M + x - 0.03, M + x + 0.03, 3.95, 4.5, 0.1, 0.14, 0, false)
    block(dark, F, M - 0.015, M + 0.015, 0.8, 3.44, -0.35, -0.33, 0, false)
    for (const s of [-1, 1]) {
      block(dark, F, M + s * 0.84 - 0.012, M + s * 0.84 + 0.012, 0.8, 3.3, -0.35, -0.33, 0, false)
      for (const z of [0.95, 2.6]) block(dark, F, Math.min(M + s * 1.62, M + s * 0.95), Math.max(M + s * 1.62, M + s * 0.95), z, z + 0.08, -0.35, -0.31)
      for (const x of [0.42, 1.24]) ink(dark, F, [[[x - 0.28, 2.75], [x - 0.2, 2.95], [x, 3.12], [x + 0.2, 2.95], [x + 0.28, 2.75]]].map((q) => q.map(([a, b]): Pt => [s * a, b - (x > 1 ? 0.12 : 0)])), M, 0, 1, 0.025, -0.33)
    }
    block(flat, F, M + 0.06, M + 0.12, 1.75, 2.0, -0.35, -0.28)
  } else { sheet(stone, F, M - 2.15, M + 2.15, 0.8, head_, [], 0.05); pane(red, F, door, 0.09) }
  block(stone, F, M - 2.3, M + 2.3, 4.5, 4.78, 0, 0.3, 0.12)
  // plinth course and steps
  for (const s of [-1, 1]) block(stone, F, Math.min(M + s * 2.15, M + s * 6.44), Math.max(M + s * 2.15, M + s * 6.44), 0.62, 0.9, 0, 0.12, 0.1)
  for (let i = 0; i < (D ? 5 : 3); i++) {
    const k = D ? 5 : 3, z = 0.8 - (i * 0.8) / k, q = i ? 2.7 + i * (D ? 0.15 : 0.2) : 2.55
    block(stone, F, M - q, M + q, i && i < k - 1 ? z - 0.8 / k : LOW, z, 0, 1.35 + i * (D ? 0.3 : 0.5), 0, false)
  }
  for (const s of [-1, 1]) {
    const u = M + s * 2.9
    block(rock, F, u - 0.3, u + 0.3, LOW, 0.62, 0.5, 1.75, 0, false); block(stone, F, u - 0.34, u + 0.34, 0.6, 0.74, 0.48, 1.8)
    if (D) for (const [a, b] of [[F.at(M + s * 2.35, 1.68, 0.3), F.at(M + s * 2.35, 1.68, 1.3)], [F.at(M + s * 2.35, 1.68, 1.3), F.at(M + s * 2.75, 0.95, 2.6)]]) {
      beam(dark, a, b, [F.d[0], F.d[1], 0], 0.05, 0.05)
      for (const t of [0.02, 0.35, 0.68, 0.98]) { const x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t, z = a[2] + (b[2] - a[2]) * t; box(dark, x - 0.02, x + 0.02, y - 0.02, y + 0.02, z - 0.88, z, false) }
    }
  }

  // ------------------------------------------------------------ the nave
  gabled(tile, 'x', YN, XF + 0.5, XG, RN, [7.0, EN], [7.0, EN], 0.28, 0.5)
  for (const s of [-1, 1]) {
    const x1 = s < 0 ? TX - 2.9 : -5.3, w = s < 0 ? new Wall([XF, YN - NH], [x1, YN - NH]) : new Wall([x1, YN + NH], [XF, YN + NH])
    const at = (x: number) => (s < 0 ? x - XF : x1 - x), xs = [0, 1, 2, 3, 4, 5].map((i) => -28.45 + 4.17 * i)
    const holes = xs.map((x) => nave(w, at(x)))
    sheet(rock, w, 0, w.len, LOW, EN - 0.05, D ? holes : [])
    for (const x of [-30.35, ...xs.slice(0, 5).map((x) => x + 2.085)]) butt(w, at(x), 4.75)
    block(stone, w, 0, w.len, 0.62, 0.9, 0, 0.1, 0.1)
    if (D) block(dark, w, 0.5, w.len, EN - 0.29, EN + 0.02, 0.6, 0.78, 0, true) // the dark gutter
  }

  // the open ends of the eaves, past the narrower gables
  for (const s of [-1, 1]) {
    const cap = (P: (d: number, z: number) => V3, d: number, slope: number, z: number, out: V3) => poly(tile, [P(d - 0.75, z + 0.75 * slope), P(d, z), P(d, z - 0.28), P(d - 0.75, z - 0.28)], out)
    cap((d, z) => [XF + 0.5, YN + s * d, z], 7, (RN - EN) / 7, EN, [-1, 0, 0])
    for (const [y, o] of [[YS + 0.5, -1], [YE - 0.5, 1]]) cap((d, z) => [XG + s * d, y, z], 6.85, (RG - EG) / 6.85, EG, [0, o, 0])
  }

  // ------------------------------------------------------------ the tower
  const four = [new Wall([TX - TH, TY - TH], [TX + TH, TY - TH]), new Wall([TX + TH, TY - TH], [TX + TH, TY + TH]), new Wall([TX + TH, TY + TH], [TX - TH, TY + TH]), new Wall([TX - TH, TY + TH], [TX - TH, TY - TH])]
  const sq = (h: number, z: number): V3[] => [[TX - h, TY - h, z], [TX + h, TY - h, z], [TX + h, TY + h, z], [TX - h, TY + h, z]]
  const bel: Open = { u: TH, hw: 0.82, z0: 10.55, zs: 13.35, rise: 1.35, n: D ? 12 : 8 }, td: Open = { u: TH, hw: 1.0, z0: 0.66, zs: 2.35, rise: 1.08, n: D ? 12 : 8 }
  four.forEach((w, i) => {
    sheet(rock, w, 0, 2 * TH, LOW, 16.7, D ? (i ? [bel] : [bel, td]) : [])
    // belfry window: two louvred lights and a panel over them
    if (D) {
      reveal(white, w, bel, 0.02, -deep); pane(louvre, w, bel, -deep)
      for (let k = 0; k < 10; k++) block(flat, w, TH - 0.8, TH + 0.8, 10.65 + k * 0.3, 10.7 + k * 0.3, -deep, -deep + 0.07, 0.03, false)
      ink(white, w, [[[0, 10.55], [0, 13.35]], [[-0.82, 13.2], [-0.62, 13.52], [-0.41, 13.65], [-0.2, 13.52], [0, 13.3], [0.2, 13.52], [0.41, 13.65], [0.62, 13.52], [0.82, 13.2]], [[-0.41, 13.65], [-0.38, 14.42]], [[0.41, 13.65], [0.38, 14.42]]], TH, 0, 1, 0.14, -deep + 0.1)
    } else { pane(louvre, w, bel, 0.04); bars(white, w, bel, [0], [], 0.18, 0.08, 13.6); ink(white, w, [[[-0.82, 13.2], [-0.41, 13.65], [0, 13.3], [0.41, 13.65], [0.82, 13.2]]], TH, 0, 1, 0.16, 0.09) }
    surround(white, w, bel, 0.15, 0.06, bel.z0, D)
    block(stone, w, 0, 2 * TH, 10.2, 10.5, 0, 0.13, 0.1)
    // a clasping buttress at each end of the face, in two stages
    for (const u of [0.02, 2 * TH - 0.02]) {
      const s = u < TH ? 1 : -1, a = Math.min(u, u + s * 0.68), b = Math.max(u, u + s * 0.68)
      block(rock, w, a, b, LOW, 10.35, 0, 0.72, 0, false); block(stone, w, a - 0.03, b + 0.03, 10.25, 10.85, 0, 0.76, 0.42)
      block(rock, w, a, b, 10.5, 15.85, 0, 0.46, 0, false); block(stone, w, a - 0.03, b + 0.03, 15.75, 16.4, 0, 0.5, 0.5)
      if (D && i !== 1 && i !== 2) block(stone, w, a - 0.04, b + 0.04, 0.62, 0.9, 0, 0.8, 0.1)
    }
  })
  for (const z of [4.85, 1.95]) sash(four[3], 3.95, z, z + 1.45, 0.5, 2)
  stone.loft([sq(TH, 16.48), sq(3.27, 16.6), sq(3.27, 16.72), sq(3.12, 16.8)])
  rock.loft([sq(3.12, 16.78), sq(3.12, 17.42)])
  rock.loft([sq(2.75, 16.9).reverse(), sq(2.75, 17.42).reverse()])
  { const o = sq(3.12, 17.42), r = sq(2.75, 17.42); for (let i = 0; i < 4; i++) { const k = (i + 1) % 4; poly(stone, [o[i], o[k], r[k], r[i]], UP) } }
  // five merlons to a side, the corner ones shared
  for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) if (i % 4 === 0 || j % 4 === 0) {
    const e = (k: number): P2 => (k === 0 ? [-3.12, -2.2] : k === 4 ? [2.2, 3.12] : [-0.47 + (k - 2) * 1.33, 0.47 + (k - 2) * 1.33]), ed = (k: number, m: number): P2 => (m % 4 === 0 ? e(k) : k === 0 ? [-3.12, -2.75] : [2.75, 3.12])
    const X = j % 4 === 0 || i % 4 !== 0 ? e(i) : ed(i, 1), Y = i % 4 === 0 || j % 4 !== 0 ? e(j) : ed(j, 1)
    const corner = i % 4 === 0 && j % 4 === 0
    const put = (a: P2, b: P2) => { box(rock, TX + a[0], TX + a[1], TY + b[0], TY + b[1], 17.4, 17.76, !D); if (D) box(stone, TX + a[0] - 0.04, TX + a[1] + 0.04, TY + b[0] - 0.04, TY + b[1] + 0.04, 17.74, 17.86, true, true) }
    if (!corner) put(X, Y)
    else { const ax: P2 = i ? [2.75, 3.12] : [-3.12, -2.75], ay: P2 = j ? [2.75, 3.12] : [-3.12, -2.75]; put(e(i), ay); put(ax, j ? [2.2, 2.75] : [-2.75, -2.2]) }
  }
  { // the pyramid, its foot swept out to the parapet
    const r = sq(2.75, 17.0), m = sq(1.95, 17.75), c: V3 = [TX, TY, 21.35]
    tile.loft([r, m]); m.forEach((a, i) => { const b = m[(i + 1) % 4]; poly(tile, [a, b, c], [a[0] + b[0] - 2 * TX, a[1] + b[1] - 2 * TY, 3]) })
  }
  if (D) { box(stone, TX - 0.09, TX + 0.09, TY - 0.09, TY + 0.09, 21.1, 21.5) }

  // the south face: three lights in a white square frame, the lantern, the red door
  const S = four[0]
  pane(white, S, { u: TH, hw: 1.12, z0: 4.72, zs: 6.8 }, 0.05)
  for (const x of [-0.7, 0, 0.7]) pane(glass, S, { u: TH + x, hw: 0.27, z0: 4.95, zs: 6.4, rise: 0.22, n: 6 }, 0.08)
  if (D) { surround(white, S, { u: TH, hw: 1.04, z0: 4.8, zs: 6.72 }, 0.09, 0.1, 4.8, false); block(white, S, TH - 1.15, TH + 1.15, 4.66, 4.78, 0, 0.16, 0.05) }
  lantern(S, TH, 4.18, D ? 0.4 : 0.2, 0.36)
  if (D) {
    reveal(stone, S, td, 0.12, -0.35); pane(red, S, td, -0.35)
    block(dark, S, TH - 0.012, TH + 0.012, 0.66, 3.4, -0.35, -0.33, 0, false)
    for (const s of [-1, 1]) { for (const z of [0.8, 2.3]) block(dark, S, Math.min(TH + s * 0.98, TH + s * 0.45), Math.max(TH + s * 0.98, TH + s * 0.45), z, z + 0.07, -0.35, -0.31); ink(dark, S, [[[s * 0.2, 2.5], [s * 0.3, 2.75], [s * 0.42, 2.85], [s * 0.55, 2.75], [s * 0.64, 2.5]]], TH, 0, 1, 0.025, -0.33) }
  } else pane(red, S, td, 0.12)
  surround(stone, S, td, 0.42, 0.12, 0.66, D)
  surround(stone, S, { ...td, hw: 1.42, rise: 1.5 }, 0.12, 0.2, 2.35, D)
  for (const s of [-1, 1]) if (D) block(stone, S, TH + s * 1.55 - 0.14, TH + s * 1.55 + 0.14, 2.2, 2.36, 0, 0.2)
  // the long flight up from Urban Avenue between its walls
  { const k = D ? 14 : 5, z0 = -1.75, z1 = 0.66, y0 = TY - TH, st = (z1 - z0) / k, tr = 3.7 / (k - 1), L = TX - 2.45, R = XG - WH
    for (let i = 0; i < k; i++) { // drawn as treads and risers, so no hidden undersides
      const z = z1 - i * st, y = y0 - 0.8 - i * tr, wide = z < -0.98 ? 0.5 : 0, l = L - wide * 0.8, yb = i ? y + tr : y0
      poly(stone, [[l, y, z], [R, y, z], [R, yb, z], [l, yb, z]], UP); poly(stone, [[l, y, i === k - 1 ? LOW : z - st], [R, y, i === k - 1 ? LOW : z - st], [R, y, z], [l, y, z]], [0, -1, 0])
      poly(stone, [[l, y, LOW], [l, yb, LOW], [l, yb, z], [l, y, z]], [-1, 0, 0])
    }
    box(rock, L - 0.75, L, y0 - 2.6, y0 - 0.5, LOW, 0.62, false); box(stone, L - 0.8, L + 0.05, y0 - 2.66, y0 - 0.45, 0.6, 0.76, true, D)
    if (D) { const a: V3 = [TX, y0 - 0.8, 1.6], b: V3 = [TX, y0 - 4.4, -0.8]; beam(dark, a, b, [1, 0, 0], 0.05, 0.06); for (const t of [0, 0.5, 1]) { const y = a[1] + (b[1] - a[1]) * t, z = a[2] + (b[2] - a[2]) * t; box(dark, TX, TX + 0.05, y - 0.025, y + 0.025, z - 0.95, z, false) } }
  }

  // ------------------------------------------------------------ the cross wing
  if (D) for (const [s, y0, y1] of [[-1, YS + 0.6, TY - 3.8], [-1, 7.6, YE - 0.6], [1, YS + 0.6, YE - 0.6]]) { const w = run(XG + s * 6.85, s, y0, y1); block(dark, w, 0, w.len, EG - 0.29, EG + 0.02, -0.1, 0.08) }
  gabled(tile, 'y', XG, YS + 0.5, YE - 0.5, RG, [6.85, EG], [6.85, EG], 0.28, 0.45)
  const SG = new Wall([XG - 6.55, YS], [XG + 6.55, YS]), W0 = 6.55
  gable(SG, W0, 7.45, 13.75, 14.69, [], 0.4)
  sash(SG, W0, 10.1, 11.4, 0.62, 2)
  for (const x of [-2.7, 0, 2.7]) {
    const u = W0 + x, o: Open = { u, hw: 0.64, z0: 4.6, zs: 5.95, rise: 0.95, n: D ? 10 : 6 }
    pane(white, SG, { ...o, hw: 0.74, z0: 4.5, rise: 1.07 }, 0.03)
    for (const s of [-1, 1]) pane(glass, SG, { u: u + s * 0.31, hw: 0.23, z0: 4.65, zs: 5.8, rise: 0.27, n: 4 }, 0.05)
    if (D) { pane(glass, SG, { u, hw: 0.16, z0: 6.15, zs: 6.3, rise: 0.3, n: 4 }, 0.05); block(stone, SG, u - 0.85, u + 0.85, 4.32, 4.5, 0, 0.12) }
    sash(SG, u, 1.75, 3.35, 0.62, 2); sash(SG, u, -1.3, -0.05, 0.62, 2)
  }
  block(stone, SG, 0, 2 * W0, 0.56, 0.82, 0, 0.12, 0.1)
  const wW = run(XG - WH, -1, YS, TY - TH + 0.4), aw = (y: number) => TY - TH + 0.4 - y
  sheet(rock, wW, 0, wW.len, LOW, EG)
  for (const [y, hw, k] of [[-14.85, 0.32, 1], [-16.75, 0.6, 2], [-18.6, 0.32, 1]]) { sash(wW, aw(y), 4.45, 6.0, hw, k); sash(wW, aw(y), 1.75, 3.25, hw, k); if (y < -16) sash(wW, aw(y), -1.2, -0.05, 0.4, 1) }
  block(stone, wW, 0, wW.len, 0.56, 0.82, 0, 0.1, 0.1)
  for (const [s, y0, y1] of [[-1, YN + NH, YE], [1, YS, YE]]) { const w = run(XG + s * WH, s, y0, y1); sheet(rock, w, 0, w.len, LOW, EG); block(stone, w, 0, w.len, 0.56, 0.82, 0, 0.1, 0.1) }
  gable(new Wall([XG + W0, YE], [XG - W0, YE]), W0, 7.45, 13.75, 14.69, [], 0.4)
  // the parapet across the wing's roof beside the chimney
  { const y = 0.95, slope = (RG - EG) / 6.85, z = (x: number) => RG - Math.abs(x) * slope + 0.4, l = -3.3, r = 6.7
    for (const [k, h] of [[0, -1], [0.45, 1]]) for (const [a, b] of [[l, 0], [0, r]]) poly(rock, [[XG + a, y + k, z(a)], [XG + b, y + k, z(b)], [XG + b, y + k, z(b) - 0.6], [XG + a, y + k, z(a) - 0.6]], [0, h, 0])
    for (const [a, b] of [[l, 0], [0, r]]) poly(stone, [[XG + a, y, z(a)], [XG + b, y, z(b)], [XG + b, y + 0.45, z(b)], [XG + a, y + 0.45, z(a)]], UP)
    for (const [x, s] of [[l, -1], [r, 1]]) poly(rock, [[XG + x, y, z(x) - 0.6], [XG + x, y + 0.45, z(x) - 0.6], [XG + x, y + 0.45, z(x)], [XG + x, y, z(x)]], [s, 0, 0])
    box(rock, 7.8, 9.0, 1.4, 2.6, 11, 15.6, false); box(stone, 7.72, 9.08, 1.32, 2.68, 15.6, 15.8, true, D); if (D) box(louvre, 8.15, 8.65, 1.75, 2.25, 15.8, 15.83) }
  // the small gable on the north side, the flat roof beside it, and the low block to the east
  { const x = -1.9, h = 3.45, yn = 7.55
    gabled(tile, 'y', x, 0, yn - 0.5, 9.3, [h, EN], [2.25, 6.95], 0.25, 0.3)
    const w = new Wall([x + h, yn], [x - h, yn]); gable(w, h, 6.6, 10.4, 11.6, [], 0.36)
    const e = run(x - h + 0.15, -1, YN + NH, yn); sheet(rock, e, 0, e.len, LOW, EN); block(stone, w, 0, 2 * h, 0.62, 0.9, 0, 0.1, 0.1)
    box(rock, x + 2.2, 1.4, 2.6, yn - 0.4, 5, 6.94, false); box(flat, x + 2.15, 1.4, 2.6, yn - 0.4, 6.9, 7)
    box(rock, XG + WH - 0.1, 17, -15.8, -4.2, LOW, 1.15, false); box(flat, XG + WH - 0.1, 17.12, -15.92, -4.08, 1.12, 1.35, true, D) }

  if (D) { // the granite lawn sign, facing Watts Street, its raised letters traced from the photo
    const d: P2 = [0.139, -0.99], c: P2 = [-34.35, -19.5], w = new Wall([c[0] - d[0], c[1] - d[1]], [c[0] + d[0], c[1] + d[1]])
    block(flat, w, 0, 2, 0.02, 0.82, -0.36, 0, 0, false); sheet(flat, w, 0, 2, 0.02, 0.82, [], -0.36, true)
    block(flat, w, -0.1, 2.1, LOW, 0.04, -0.46, 0.1, 0, false); sheet(flat, w, -0.1, 2.1, LOW, 0.04, [], -0.46, true)
    roman(dark, w, 'WATTS STREET', 1, 0.49, 0.165, 0.03, 0.02); roman(dark, w, 'BAPTIST CHURCH', 1, 0.17, 0.165, 0.03, 0.02)
  }
  return { rock, stone, tile, glass, red, louvre, glow, white, dark, blue, flat }
}

if (import.meta.main) {
  for (const D of [false, true]) {
    const q = build(D)
    emit('dur-watts-street-church', 'Watts Street Baptist Church', [
      { part: q.rock, material: finish('grey-granite', 0xb4b7b4) },
      { part: q.stone, material: finish('pale-limestone', 0xe3dccb) },
      { part: q.tile, material: finish('red-tile', 0xc0674f, 0.9) },
      { part: q.glass, material: PALETTE.window },
      { part: q.red, material: finish('red-doors', 0xa8383a) },
      { part: q.louvre, material: finish('dark-louvres', 0x5b5f63) },
      { part: q.glow, material: finish('neon-lantern', 0xf2d9a0) },
      ...(D ? [
        { part: q.white, material: finish('white-tracery', 0xf4f1e8) },
        { part: q.dark, material: finish('dark-iron', 0x4f4c4a) },
        { part: q.blue, material: windowVariant(2, 0x5570a8) },
        { part: q.flat, material: finish('grey-roof', 0xc9cbca) },
      ] : []),
    ], { osm: 'way/76739404', bearing: 0.56, height: 24.1 }, D)
  }
}
