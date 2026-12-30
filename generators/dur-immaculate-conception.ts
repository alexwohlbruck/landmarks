/**
 * Immaculate Conception Catholic Church, 810 West Chapel Hill Street, Durham,
 * NC: the 1957 church (John D. Latimer), its bell tower and the larger, newer
 * church beside it. Procedural, CC0-1.0, no textures.
 *   bun generators/dur-immaculate-conception.ts
 *
 * Frame: x along West Chapel Hill Street, y away from it, z up, metres, turned
 * -2.61 degrees; the origin is the area centroid of OSM way/297427867. Heights
 * are written above the ground at the foot of the 1957 front and stored 1.5 m
 * higher: the map's ground stands that far above the lowest corner of the lot there.
 *
 * Identity: the steep white-edged gable of the 1957 church, with a field of
 * pale limestone between two tall stained-glass strips and a five-metre Christ
 * carved on its middle rib; the brick bell tower, a slab and a wing with the
 * bell in a slot; the long shingle roof of the newer church with five glazed
 * triangular dormers a side.
 *
 * Heights: no lidar covers Durham and no height is published. They come from
 * two photos whose cameras were solved together on the front (2.6 px), with
 * the 17 m wide roof from OSM and the aerials as the scale; shadows in the
 * aerials (flown 2025-02-14 and 2017-02-06) check them.
 * - 1957 ridge 13.0 and eave 4.8 (0.35 m; the shadow gives 13), limestone foot
 *   3.17, canopy 2.65 to 2.95
 * - bell tower 15.5 (photo 15.1 to 15.6, shadow 15.1); the cross on it stands
 *   about 2.7 m higher, from its shadow alone
 * - newer church: ridge 16.7 (photo 16.4, shadow 16.9 over level ground, about
 *   0.7 m), eave 6.4 and dormers 8.8 to 11.7 from the same photo
 * Estimated: aisles 5.6 to 6.3, the links 4.2 to 4.6, the back bay 5.5 (from the
 * lean of two aerials), the east annex 3.3 to 4.2.
 * Plan: the OSM outline, with roofs, dormers, tower and chimney from the NC
 * OneMap orthophotos, corrected for their lean.
 * Doubts: which of the entrance's panes are doors cannot be read, so it is drawn as
 * glazing throughout. No open photo shows the newer church but for one dormer and a strip of
 * its roof and wall, nor the sides and back of the 1957 church: all those walls
 * are plain. The street gable of the newer church is blank brick in reality too
 * (Open Durham). The gabled opening on its west aisle is seen from above only.
 * The map's terrain climbs 3 m to the west where the photo shows level ground,
 * so on the map the west aisle stands deeper in the hill than in reality.
 * The wall sign goes beyond STYLE.md "Famous signs": the building's own name in
 * its real letters, detail model only.
 * Left out: the white Mary on the lawn (a separate garden statue), the leading of
 * the glass, the joints of the stone, small roof plant, planting.
 *
 * Sources
 * - OSM (ODbL): way/297427867
 * - Street front and bell tower (camera fit): Willthacheerleader18, CC0
 *   https://commons.wikimedia.org/wiki/File:Immaculate_Conception_Church,_Durham_NC.jpg
 * - Street front (camera fit): Willthacheerleader18, CC0
 *   https://commons.wikimedia.org/wiki/File:Immaculate_Conception_Church,_Durham_North_Carolina.jpg
 * - Limestone front from the garden: Willthacheerleader18, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:ImmaculateConceptionDurhamNC.jpg
 * - NC OneMap orthophotos, Orthoimagery_Latest and Orthoimagery_2016_2019: NC OneMap terms: free and unrestricted use
 *   https://services.nconemap.gov/secure/rest/services/Imagery/Orthoimagery_Latest/ImageServer
 *   https://services.nconemap.gov/secure/rest/services/Imagery/Orthoimagery_2016_2019/ImageServer
 * - Open Durham (cited for facts): the building, and John D. Latimer
 *   https://www.opendurham.org/buildings/immaculate-conception-second
 *   https://www.opendurham.org/people/latimer-john-d
 */
import { finish, PALETTE, windowVariant } from './palette'
import type { V3 } from './mesh'
import { Pen, type Pt } from './lettering'
import { beam, block, box, emit, gabled, pane, poly, sheet, Sunk, undersides, Wall, bars, type P2 } from './dur-duke-memorial-church'

/** The height datum above the model's base, and the foot of every wall. */
const G = -1.5, LOW = G
const UP: V3 = [0, 0, 1]

const p = (f: (q: Pen) => Pen) => f(new Pen()).paths
/** Plain Roman capitals, cap height 1: centre-lines and width. */
export const CAPS: Record<string, [Pt[][], number]> = {
  A: [p((q) => q.moveTo([0, 0]).lineTo([0.38, 1]).lineTo([0.76, 0]).moveTo([0.14, 0.36]).lineTo([0.62, 0.36])), 0.76],
  C: [p((q) => q.moveTo([0.78, 0.8]).cubicTo([0.52, 1.1], [0, 1.08], [0, 0.5], 5).cubicTo([0, -0.08], [0.52, -0.1], [0.78, 0.2], 5)), 0.78],
  E: [p((q) => q.moveTo([0.5, 1]).lineTo([0, 1]).lineTo([0, 0]).lineTo([0.52, 0]).moveTo([0, 0.52]).lineTo([0.42, 0.52])), 0.52],
  F: [p((q) => q.moveTo([0.5, 1]).lineTo([0, 1]).lineTo([0, 0]).moveTo([0, 0.52]).lineTo([0.42, 0.52])), 0.5],
  H: [p((q) => q.moveTo([0, 0]).lineTo([0, 1]).moveTo([0.7, 0]).lineTo([0.7, 1]).moveTo([0, 0.52]).lineTo([0.7, 0.52])), 0.7],
  I: [p((q) => q.moveTo([0, 0]).lineTo([0, 1])), 0],
  L: [p((q) => q.moveTo([0, 1]).lineTo([0, 0]).lineTo([0.5, 0])), 0.5],
  M: [p((q) => q.moveTo([0, 0]).lineTo([0.08, 1]).lineTo([0.45, 0.1]).lineTo([0.82, 1]).lineTo([0.9, 0])), 0.9],
  N: [p((q) => q.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.72, 0]).lineTo([0.72, 1])), 0.72],
  O: [p((q) => q.moveTo([0.45, 1]).cubicTo([-0.15, 1], [-0.15, 0], [0.45, 0], 6).cubicTo([1.05, 0], [1.05, 1], [0.45, 1], 6)), 0.9],
  P: [p((q) => q.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.2, 1]).cubicTo([0.62, 1], [0.62, 0.45], [0.2, 0.45], 5).lineTo([0, 0.45])), 0.5],
  R: [p((q) => q.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.2, 1]).cubicTo([0.62, 1], [0.62, 0.48], [0.2, 0.48], 5).lineTo([0, 0.48]).moveTo([0.24, 0.48]).lineTo([0.62, 0])), 0.6],
  S: [p((q) => q.moveTo([0.48, 0.88]).cubicTo([0.3, 1.08], [0, 1], [0.02, 0.74], 4).cubicTo([0.05, 0.5], [0.52, 0.52], [0.52, 0.26], 4).cubicTo([0.52, -0.06], [0.14, -0.06], [0, 0.14], 4)), 0.52],
  T: [p((q) => q.moveTo([0, 1]).lineTo([0.66, 1]).moveTo([0.33, 1]).lineTo([0.33, 0])), 0.66],
  U: [p((q) => q.moveTo([0, 1]).lineTo([0, 0.34]).cubicTo([0, -0.1], [0.68, -0.1], [0.68, 0.34], 5).lineTo([0.68, 1])), 0.68],
  W: [p((q) => q.moveTo([0, 1]).lineTo([0.27, 0]).lineTo([0.52, 0.95]).lineTo([0.77, 0]).lineTo([1.04, 1])), 1.04],
  ' ': [[], 0.25],
}
/** Strokes flat on a wall, front faces only: letters too small to need sides. */
export function ink(part: Sunk, w: Wall, paths: Pt[][], u: number, z: number, h: number, t: number, off: number) {
  for (const q of paths) for (let i = 0; i + 1 < q.length; i++) {
    const [a, b] = [q[i], q[i + 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, x = ((b[0] - a[0]) / L) * t, y = ((b[1] - a[1]) / L) * t
    const P = (c: Pt, k: number, s: number) => w.at(u + c[0] * h + (0.3 * s * x - k * y) / 2, z + c[1] * h + (0.3 * s * y + k * x) / 2, off)
    poly(part, [P(a, -1, -1), P(b, -1, 1), P(b, 1, 1), P(a, 1, -1)], w.n)
  }
}
/** A line of capitals from u (or centred on it); gives back its width. */
export function line(part: Sunk, w: Wall, text: string, u: number, z: number, h: number, t: number, off: number, centre = false, gap = 0.24) {
  const wide = [...text].reduce((s, c) => s + (CAPS[c][1] + gap) * h, -gap * h)
  let x = centre ? u - wide / 2 : u
  for (const c of text) { ink(part, w, CAPS[c][0], x, z, h, t, off); x += (CAPS[c][1] + gap) * h }
  return wide
}

/** The 1957 church's axis, front wall and roof edge; its roof line. */
const A = 19.2, YW = -18.7, YR = -19.8, YN = 18.9, RIDGE = 13, HALF = 8.6, EAVE = 4.8
const roofAt = (d: number) => RIDGE - (Math.abs(d) * (RIDGE - EAVE)) / HALF
/** The newer church: axis, half width, ridge, eave. */
const M = -14.2, MH = 10.3, MR = 16.7, ME = 6.4

function build(D: boolean) {
  undersides(D)
  const part = () => new Sunk(G)
  const brick = part(), stone = part(), trim = part(), shingle = part(), glass = part(), stain = D ? part() : glass
  const flat = D ? part() : trim, annex = D ? part() : shingle, dark = D ? part() : shingle, cast = part()

  // ------------------------------------------------------------ the 1957 church
  gabled(shingle, 'y', A, YR, YN, RIDGE, [HALF, EAVE], [HALF, EAVE], 0, 0)
  for (const s of [-1, 1]) {
    // the white eave, and the raked fascia with the boarded soffit behind it
    poly(trim, [[A + s * HALF, YR, EAVE], [A + s * HALF, YN, EAVE], [A + s * HALF, YN, EAVE - 0.35], [A + s * HALF, YR, EAVE - 0.35]], [s, 0, 0])
    poly(trim, [[A + s * HALF, YR, EAVE - 0.35], [A + s * HALF, YN, EAVE - 0.35], [A + s * 8.1, YN, EAVE - 0.35], [A + s * 8.1, YR, EAVE - 0.35]], [0, 0, -1])
    const e = (d: number, y: number, k: number): V3 => [A + s * d, y, roofAt(d) - k]
    poly(trim, [e(0, YR, -0.04), e(HALF, YR, -0.04), e(HALF, YR, 0.42), e(0, YR, 0.52)], [0, -1, 0])
    poly(trim, [e(0, YR, -0.04), e(HALF, YR, -0.04), e(HALF, YR + 0.35, -0.04), e(0, YR + 0.35, -0.04)], [s * 0.5, 0, 1])
    poly(trim, [e(0, YR, 0.52), e(HALF, YR, 0.42), e(HALF, YW, 0.42), e(0, YW, 0.52)], [s * -0.5, 0, -1])
    const w = s > 0 ? new Wall([A + 8.1, YW], [A + 8.1, YN]) : new Wall([A - 8.1, YN], [A - 8.1, YW])
    sheet(brick, w, 0, w.len, LOW, EAVE)
  }
  const back = new Wall([A + 8.1, YN - 0.05], [A - 8.1, YN - 0.05])
  sheet(brick, back, 0, 16.2, LOW, [[0, roofAt(8.1) - 0.05], [8.1, RIDGE - 0.05], [16.2, roofAt(8.1) - 0.05]])

  // the front, u = 0 on the axis
  const F = new Wall([A, YW], [A + 1, YW]), top = (d: number) => roofAt(d) - 0.45, SILL = 3.17
  sheet(stone, F, -3.35, 3.35, SILL, [[-3.35, top(3.35)], [0, top(0)], [3.35, top(3.35)]], [], 0.04)
  sheet(glass, F, -4.15, 4.15, LOW, 2.7)
  for (const s of [-1, 1]) {
    const o = (a: number, b: number): [number, number] => (s > 0 ? [a, b] : [-b, -a])
    const strip = (q: Sunk, a: number, b: number, z0: number, off: number) => { const [l, r] = o(a, b); sheet(q, F, l, r, z0, [[l, top(l)], [r, top(r)]], [], off) }
    strip(brick, 4.15, 8.1, LOW, 0)
    strip(stain, 3.35, 4.15, SILL, 0.02)
    if (D) {
      strip(dark, 4.08, 4.15, SILL, 0.05); strip(dark, 3.35, 3.42, SILL, 0.05)
      for (const z of [5.12, 7.05]) { const [l, r] = o(3.35, 4.15); block(dark, F, l, r, z - 0.04, z + 0.04, 0.02, 0.06, 0, false) }
      const [l, r] = o(3.72, 3.75); sheet(dark, F, l, r, SILL, [[l, top(l) - 0.02], [r, top(r) - 0.02]], [], 0.045)
    }
    // the brick wing at each end, splayed forward under the roof edge
    const [a, b]: P2[] = s > 0 ? [[A + 7.35, YW], [A + 8.1, YW - 0.65]] : [[A - 8.1, YW - 0.65], [A - 7.35, YW]]
    const w = new Wall(a, b), za = roofAt(a[0] - A) - 0.45, zb = roofAt(b[0] - A) - 0.45
    sheet(brick, w, 0, w.len, LOW, [[0, za], [w.len, zb]])
    poly(brick, [[A + s * 8.1, YW - 0.65, LOW], [A + s * 8.1, YW, LOW], [A + s * 8.1, YW, 4.6], [A + s * 8.1, YW - 0.65, 4.6]], [s, 0, 0])
  }
  // canopy, posts and glazing of the entrance
  block(trim, F, -4.75, 4.75, 2.65, 2.95, 0, 0.95, 0, true)
  block(stone, F, -4.35, 4.35, 2.95, 3.17, 0, 0.45, 0.04, false)
  for (const d of D ? [-4.1, -3.35, -1.1, 1.1, 3.35, 4.1] : [-4.1, -1.1, 1.1, 4.1]) block(stone, F, d - 0.1, d + 0.1, LOW, 2.7, 0, 0.16, 0, false)
  if (D) {
    for (const d of [-2.2, 0, 2.2]) block(dark, F, d - 0.04, d + 0.04, LOW, 2.7, 0, 0.07, 0, false)
    block(dark, F, -4.1, 4.1, 0.82, 0.9, 0, 0.07, 0, false)
    // CHURCH / OF THE / IMMACULATE CONCEPTION, cast letters on the brick
    line(cast, F, 'CHURCH', -7.05, 1.93, 0.13, 0.03, 0.03); line(cast, F, 'OF THE', -7.02, 1.79, 0.07, 0.016, 0.03); line(cast, F, 'IMMACULATE CONCEPTION', -7.05, 1.55, 0.13, 0.03, 0.03)
  }

  // the stone rib: a prow at the top, narrowing down to a flat stem below the figure
  const rib = (z: number, h: number, o: number): V3[] => [F.at(-h, z, 0), F.at(0, z, o), F.at(h, z, 0)]
  const ribs = [rib(SILL, 0.2, 0.34), rib(5, 0.29, 0.4), rib(9.6, 0.5, 0.52), rib(12.1, 0.62, 0.72)]
  for (let i = 0; i < 3; i++) for (const s of [0, 1]) poly(stone, [ribs[i][s], ribs[i][s + 1], ribs[i + 1][s + 1], ribs[i + 1][s]], [s ? 0.4 : -0.4, -1, 0])
  block(stone, F, -0.2, 0.2, SILL, 4.95, 0, 0.42, 0.04, false)
  // Christ: feet, robe, shoulders, bowed head and halo
  const n = D ? 14 : 8
  const ring = (z: number, h: number, d: number, o = 0.42, u = 0): V3[] => Array.from({ length: n }, (_, i) => { const a = (2 * Math.PI * i) / n; return F.at(u + h * Math.cos(a), z, o - d * -Math.sin(a) * -1) })
  const loft = (q: V3[][]) => { stone.loft(q); stone.cap(q[q.length - 1], true); if (D) stone.cap(q[0], false) }
  loft([ring(5.3, 0.33, 0.22), ring(5.75, 0.3, 0.22), ring(7.4, 0.38, 0.25), ring(8.4, 0.47, 0.27), ring(8.9, 0.52, 0.28), ring(9.12, 0.46, 0.26), ring(9.32, 0.19, 0.16)])
  loft([ring(9.25, 0.13, 0.14, 0.5, -0.02), ring(9.45, 0.16, 0.18, 0.57, -0.03), ring(9.72, 0.2, 0.22, 0.58, -0.03), ring(9.98, 0.18, 0.21, 0.53, -0.02), ring(10.12, 0.07, 0.1, 0.5, -0.02)])
  const halo = Array.from({ length: n }, (_, i) => { const a = (2 * Math.PI * i) / n; return [0.38 * Math.cos(a), 0.34 * Math.sin(a)] })
  poly(stone, halo.map(([u, v]) => F.at(u, 9.95 + v, 0.5 + v * 0.6)), F.n)
  poly(stone, halo.map(([u, v]) => F.at(u, 9.95 + v, 0.48 + v * 0.6)), [0, 1, 0.3])
  /** A sleeve or a hand: a six-sided taper between two points of the figure. */
  const limb = (a: [number, number, number], b: [number, number, number], r: number, k: number) => {
    const q = ([u, z, o]: [number, number, number], c: number): V3[] => Array.from({ length: 6 }, (_, i) => { const t = (Math.PI * i) / 3; return F.at(u + c * Math.cos(t), z, o - c * Math.sin(t)) })
    const [lo, hi, rl, rh] = a[1] < b[1] ? [a, b, r, k] : [b, a, k, r]
    const R = [q(lo, rl), q(hi, rh)]; stone.loft(R); stone.cap(R[1], true); stone.cap(R[0], false)
  }
  limb([-0.4, 9.0, 0.42], [-0.46, 7.9, 0.5], 0.14, 0.17) // the wide sleeve, and the hand held out below it
  limb([-0.47, 7.95, 0.55], [-0.5, 7.3, 0.7], 0.08, 0.09)
  limb([0.4, 9.0, 0.42], [0.42, 8.25, 0.55], 0.14, 0.15) // the other hand laid on his breast
  limb([0.36, 8.36, 0.62], [0.06, 8.62, 0.74], 0.13, 0.1)
  limb([0.33, 8.4, 0.46], [0.24, 5.5, 0.38], 0.18, 0.12) // the mantle falling from that arm
  for (const s of [-1, 1]) block(stone, F, s * 0.12 - 0.09, s * 0.12 + 0.09, 4.96, 5.35, 0.2, 0.68, 0.14)
  if (D) for (const d of [-0.16, -0.04, 0.08]) block(stone, F, d - 0.02, d + 0.02, 5.4, 8.1, 0.5, 0.7 - Math.abs(d) * 0.3, 0, false) // long folds

  // chimney at the back, the low metal-roofed annex on the east side
  box(brick, 20.9, 22.8, 17.9, 18.8, 6, 14.2, false); box(trim, 20.8, 22.9, 17.8, 18.9, 14.15, 14.4, true, D)
  if (D) for (const x of [21.4, 22.3]) box(dark, x - 0.2, x + 0.2, 18.15, 18.55, 14.4, 14.7)
  const shed = (x0: number, x1: number, y0: number, y1: number, za: number, zb: number, roof = shingle) => { // a lean-to: za at x0, zb at x1
    const z = (x: number) => za + ((zb - za) * (x - x0)) / (x1 - x0), a = x0 + 0.25, b = x1 - 0.25
    for (const [w, l, r] of [[new Wall([a, y0 + 0.2], [b, y0 + 0.2]), z(a), z(b)], [new Wall([b, y0 + 0.2], [b, y1 - 0.2]), z(b), z(b)], [new Wall([b, y1 - 0.2], [a, y1 - 0.2]), z(b), z(a)], [new Wall([a, y1 - 0.2], [a, y0 + 0.2]), z(a), z(a)]] as [Wall, number, number][]) sheet(brick, w, 0, w.len, LOW, [[0, l - 0.05], [w.len, r - 0.05]])
    const R: V3[] = [[x0, y0, za], [x1, y0, zb], [x1, y1, zb], [x0, y1, za]]
    poly(roof, R, UP)
    if (D) poly(trim, R.map(([x, y, q]): V3 => [x, y, q - 0.28]), [0, 0, -1])
    R.forEach((q, i) => { const r = R[(i + 1) % 4]; poly(trim, [q, r, [r[0], r[1], r[2] - 0.28], [q[0], q[1], q[2] - 0.28]], [(q[0] + r[0]) / 2 - (x0 + x1) / 2, (q[1] + r[1]) / 2 - (y0 + y1) / 2, 0].map((v, k) => (k === (i % 2 ? 0 : 1) ? v : 0)) as V3) })
  }
  shed(27.2, 35.7, -7.5, 8.8, 4.2, 3.3, annex)
  if (D) for (let y = -6.6; y < 8.6; y += 1.1) poly(trim, [[27.3, y, 4.21], [35.6, y, 3.33], [35.6, y + 0.07, 3.33], [27.3, y + 0.07, 4.21]], UP)
  // flat pale links between the two churches
  const deck = (x0: number, x1: number, y0: number, y1: number, z: number) => { box(brick, x0, x1, y0, y1, LOW, z - 0.3, false); box(trim, x0 - 0.1, x1 + 0.1, y0 - 0.1, y1 + 0.1, z - 0.3, z, !D, D); if (D) { for (const w of [new Wall([x0, y0], [x1, y0]), new Wall([x1, y1], [x0, y1]), new Wall([x1, y0], [x1, y1]), new Wall([x0, y1], [x0, y0])]) block(trim, w, -0.1, w.len + 0.1, z - 0.02, z + 0.18, -0.25, 0.1, 0, false); box(flat, x0, x1, y0, y1, z - 0.02, z) } }
  deck(6, 8.7, -10, 11.9, 4.6); deck(8.7, 11.1, -5.9, 7.8, 4.2)

  // ------------------------------------------------------------ the newer church
  const S: P2[] = [[M - MH, -20.3], [M - 5.2, -20.9], [M, -21.1], [M + 5.2, -20.9], [M + MH, -20.3]], N = 20.2, mr = (d: number) => MR - (Math.abs(d) * (MR - ME)) / MH
  const V = (x: number, y: number, k = 0): V3 => [x, y, mr(x - M) - k]
  for (const s of [-1, 1]) {
    const q = s > 0 ? [S[2], S[3], S[4]] : [S[2], S[1], S[0]]
    poly(shingle, [V(q[0][0], q[0][1]), V(q[1][0], q[1][1]), V(q[1][0], N), V(q[0][0], N)], [s * 0.5, 0, 1])
    poly(shingle, [V(q[1][0], q[1][1]), V(q[2][0], q[2][1]), V(q[2][0], N), V(q[1][0], N)], [s * 0.5, 0, 1])
    const x = M + s * MH, w = s > 0 ? new Wall([x, -20.3], [x, N]) : new Wall([x, N], [x, -20.3])
    sheet(brick, w, 0, w.len, LOW, ME - 0.3); block(trim, w, 0, w.len, ME - 0.35, ME, 0, 0.12, 0, D)
    for (let i = 0; i < 2; i++) { // the bowed street gable, blank brick under a thin white edge
      const [a, b] = s > 0 ? [q[i], q[i + 1]] : [q[i + 1], q[i]], f = new Wall(a, b)
      sheet(brick, f, 0, f.len, LOW, [[0, mr(a[0] - M) - 0.02], [f.len, mr(b[0] - M) - 0.02]])
      poly(trim, [f.at(0, mr(a[0] - M) + 0.03, 0.06), f.at(f.len, mr(b[0] - M) + 0.03, 0.06), f.at(f.len, mr(b[0] - M) - 0.4, 0.06), f.at(0, mr(a[0] - M) - 0.4, 0.06)], f.n)
      if (D) poly(trim, [f.at(0, mr(a[0] - M) + 0.03, 0.06), f.at(f.len, mr(b[0] - M) + 0.03, 0.06), f.at(f.len, mr(b[0] - M) + 0.03, -0.25), f.at(0, mr(a[0] - M) + 0.03, -0.25)], UP)
    }
    // five glazed triangular dormers
    const c = 7.9, W = 3, zs = mr(c), H = 2.9
    for (const y of [16, 8.6, 1.2, -6.1, -13.4]) {
      const f = s > 0 ? new Wall([M + c, y - W], [M + c, y + W]) : new Wall([M - c, y + W], [M - c, y - W]), t = 0.34, ax = M + s * 5
      sheet(trim, f, 0, 2 * W, zs - 0.05, [[0, zs], [W, zs + H], [2 * W, zs]])
      const g: P2[] = [[0.95, zs + 0.42], [2 * W - 0.95, zs + 0.42], [W, zs + H - 0.55]]
      poly(glass, g.map(([u, z]) => f.at(u, z, 0.04)), f.n)
      bars(trim, f, { u: W, hw: 0.1, z0: zs + 0.42, zs: zs + H - 0.6 }, [0], [], D ? 0.1 : 0.18, 0.07)
      for (const k of [-1, 1]) { // roof slopes, oversailing the glass
        const e = (u: number, z: number, o: number) => f.at(W + k * u, z, o)
        poly(shingle, [e(0, zs + H, 0.45), e(W, zs, 0.45), e(W, zs, 0), [ax, y, mr(5) + 0.02]], [0, k * (s > 0 ? 1 : -1), 1])
        poly(trim, [e(0, zs + H + 0.02, 0.45), e(W + 0.02, zs, 0.45), e(W - t * 0.9, zs, 0.45), e(0, zs + H - t, 0.45)], f.n)
        if (D) poly(trim, [e(0, zs + H - t, 0.45), e(W - t * 0.9, zs, 0.45), e(W - t * 0.9, zs, 0), e(0, zs + H - t, 0)], [0, -k * (s > 0 ? 1 : -1), -1])
      }
    }
  }
  const nw = new Wall([M + MH, N - 0.05], [M - MH, N - 0.05]); sheet(brick, nw, 0, 2 * MH, LOW, [[0, ME], [MH, MR - 0.03], [2 * MH, ME]])
  // aisles at two depths either side, and the white gutter where they meet the nave
  const E = M + MH, X = M - MH
  shed(E, 0, -13.9, 15.9, 6.25, 6.0); shed(0, 6, -10, 12, 6.0, 5.6)
  shed(-26.6, X, -12.3, 15.3, 5.95, 6.25); shed(-32.6, -26.6, -10.2, 11.8, 5.6, 5.95)
  for (const [a, b, y0, y1] of [[E, E + 0.55, -13.7, 15.7], [X - 0.55, X, -12.1, 15.1]]) box(trim, a, b, y0, y1, 5.9, 6.42)
  { // glazed return of the east aisle beside the bell tower
    const w = new Wall([-0.25, -13.6], [-0.25, -10.2]); pane(glass, w, { u: 1.7, hw: 1.5, z0: 0.1, zs: 5 }, 0.05)
    if (D) bars(trim, w, { u: 1.7, hw: 1.5, z0: 0.1, zs: 5 }, [-0.5, 0.5], [1.4, 3.1], 0.09, 0.08)
    block(trim, w, 3.2, 3.45, LOW, 5.6, 0, 0.12, 0, false)
  }
  // the ridged skylight on the east aisle
  { const y = 1.8, z = 5.7, q = (x: number, k: number, h: number): V3 => [x, y + k, z + h]
    for (const k of [-0.85, 0.85]) poly(glass, [q(1.8, k, 0.1), q(5.6, k, -0.1), q(5.6, 0, 0.85), q(1.8, 0, 0.95)], [0, k, 1])
    for (const [x, s] of [[1.8, -1], [5.6, 1]]) poly(trim, [q(x, -0.85, -0.1), q(x, 0.85, -0.1), q(x, 0, 0.9)], [s, 0, 0]) }
  // the gabled glazed bay on the west aisle
  { const w = new Wall([-30.9, 4.7], [-30.9, -1.3]), t: P2[] = [[0, 6.3], [3, 7.7], [6, 6.3]]
    sheet(trim, w, 0, 6, 5, t); sheet(trim, w, 0, 6, 5, t, [], -0.35, true); beam(trim, w.at(0, 6.3, 0.1), w.at(3, 7.7, 0.1), [1, 0, 0], 0.5, 0.18); beam(trim, w.at(3, 7.7, 0.1), w.at(6, 6.3, 0.1), [1, 0, 0], 0.5, 0.18)
    poly(glass, [w.at(0.4, 5.75, 0.05), w.at(5.6, 5.75, 0.05), w.at(5.6, 6.2, 0.05), w.at(3, 7.4, 0.05), w.at(0.4, 6.2, 0.05)], w.n) }
  box(brick, M - 3.4, M + 2.9, 19.9, 23.2, LOW, 5.2, false); box(trim, M - 3.5, M + 3, 19.8, 23.3, 5.2, 5.5, true, D)

  // ------------------------------------------------------------ the bell tower: a slab with the bell in a slot, and a wing
  const T = 15.5, x0 = 2.95, x1 = 3.6, ys = -20.3, yn = -16.5, sy0 = -19.95, sy1 = -19.1, sz0 = 11.2, sz1 = 14.7
  box(brick, x0, x1, ys, yn, LOW, sz0, true); box(brick, x0, x1, ys, sy0, sz0, sz1, false); box(brick, x0, x1, sy1, yn, sz0, sz1, false); box(brick, x0, x1, ys, yn, sz1, T, true, true)
  box(brick, x1, 5.05, -18.3, -17.6, LOW, T, true)
  if (D) { box(stone, x0 - 0.04, x1 + 0.04, ys - 0.04, yn + 0.04, T, T + 0.09); box(stone, x1, 5.09, -18.34, -17.56, T, T + 0.09); box(stone, x0 - 0.03, x1 + 0.03, sy0, sy1, sz0, sz0 + 0.08) }
  { // the bell on its yoke
    const cy = (sy0 + sy1) / 2, cx = (x0 + x1) / 2, k = D ? 12 : 6, r = (z: number, h: number): V3[] => Array.from({ length: k }, (_, i) => [cx + h * Math.cos((2 * Math.PI * i) / k), cy + h * Math.sin((2 * Math.PI * i) / k), z])
    const b = D ? [r(13.55, 0.38), r(13.68, 0.32), r(13.95, 0.24), r(14.2, 0.2), r(14.28, 0.08)] : [r(13.5, 0.4), r(13.8, 0.28), r(14.28, 0.18)]
    dark.loft(b); dark.cap(b[b.length - 1], true); dark.cap(b[0], false); box(dark, cx - 0.06, cx + 0.06, sy0, sy1, 14.26, 14.4, true, true)
  }
  { // the cross on top
    const cy = -17.95, cx = 3.27, t = D ? 0.07 : 0.11
    box(dark, cx - t, cx + t, cy - t, cy + t, T, 18.2); box(dark, cx - 0.95, cx + 0.95, cy - t, cy + t, 17.2 - t, 17.2 + t, true, true)
  }
  return { brick, stone, trim, shingle, glass, stain, flat, annex, dark, cast }
}

if (import.meta.main) {
  for (const D of [false, true]) {
    const q = build(D)
    emit('dur-immaculate-conception', 'Immaculate Conception Catholic Church', [
      { part: q.brick, material: finish('red-brick', 0xb27361) },
      { part: q.stone, material: finish('pale-limestone', 0xeee3cb) },
      { part: q.trim, material: PALETTE.trim },
      { part: q.shingle, material: finish('grey-shingle', 0xa09d97) },
      { part: q.glass, material: PALETTE.window },
      ...(D ? [
        { part: q.stain, material: windowVariant(2, 0x587d7f) },
        { part: q.flat, material: finish('white-roof', 0xe9e8e3) },
        { part: q.annex, material: finish('ribbed-roof', 0xb9c4c2) },
        { part: q.dark, material: finish('dark-bronze', 0x5a5650) },
        { part: q.cast, material: finish('cast-letters', 0xe3d6c2) },
      ] : []),
    ], { osm: 'way/297427867', bearing: -2.61, height: 19.7 }, D)
  }
}
