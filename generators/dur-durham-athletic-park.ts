/**
 * Durham Athletic Park, Durham, North Carolina (George Watts Carr, 1939-40;
 * restored 2008-09), the Durham Bulls' home until 1994 and the ballpark of
 * the film Bull Durham — procedural, CC0-1.0, no textures.
 * bun generators/dur-durham-athletic-park.ts writes both levels.
 *
 * Map frame: x east, y north, z up, metres; bearing 0. Anchor -78.90272,
 * 36.00258, the lead's point, between the mound and first base. z = 0 is the
 * lowest ground the stand touches, just under the field: the field is
 * F = 0.45, the plaza round the ticket tower 4.75, the Washington Street
 * pavement 3.4 to 3.9 (terrain grid, z13, the finest there is here). `elevation` is 0.
 *
 * What makes it read as itself: the round ticket tower with its conical
 * shingle roof, white finial and white bands; behind it the low maroon
 * concession block with rounded ends and a white cornice; and the angled
 * grandstand under one flat roof on blue steel posts.
 *
 * Evidence
 * - OSM: building=grandstand way/77217039, building=stadium way/105745468
 *   (the shingled shed south of the gate), leisure=stadium way/33052346 (the
 *   site, not a building). way/105745519 (2 x 5 m, historic=yes) stands on
 *   bare paving in the aerial; taken for the ticket tower, misplaced. OSM's
 *   outlines sit 1-2 m south of the aerial, so the plan is the aerial's.
 * - Measured, NC OneMap state orthophoto (latest, read 2026-12-26; "free and
 *   unrestricted use"): the stand, roof, concession block, tower and sheds.
 *   https://services.nconemap.gov/secure/rest/services/Imagery/Orthoimagery_Latest/ImageServer
 * - No lidar covers Durham. Heights rest on:
 *   - a camera fit of photo cf08 (from centre field) to the aerial plan: roof
 *     9.9 +- 0.3 m over the field, confirmed by its 11.4 m shadow (the sun
 *     41 degrees up); field wall 1.3 (drawn
 *     0.35 higher, with the box seats, to clear the map's smoothed bank); top bench 5.4; back rail 6.5;
 *     concession block 8.0; lamp mast 25 +- 2;
 *   - the tower: the same fit puts its tip 8.5 m over the plaza; lm57 gives
 *     8.4 from its 4.45 m width in the aerial. Its eave 5.5, band 2.7.
 * - Published (Wikipedia): concrete and steel stand of 1939-40 after the
 *   wooden one burnt on 17 June 1939; the conical tower is Carr's.
 * - Photos (Wikimedia Commons):
 *   cf08: Ildar Sagdejev, "2008-07-26 Durham Athletic Park.jpg", CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:2008-07-26_Durham_Athletic_Park.jpg
 *   lm57, lm82: Warren LeMay, "Durham Athletic Park, Old North Durham,
 *     Durham, NC (49140383857 / 49140384482).jpg", CC0 (2019)
 *     https://commons.wikimedia.org/wiki/File:Durham_Athletic_Park,_Old_North_Durham,_Durham,_NC_(49140383857).jpg
 *     https://commons.wikimedia.org/wiki/File:Durham_Athletic_Park,_Old_North_Durham,_Durham,_NC_(49140384482).jpg
 *   pan1, pan0: Baseball Panoramic, "Durham Bulls Panoramic - panoramio (1)
 *     / panoramio.jpg", CC BY 3.0 (the concession block; under the roof)
 *     https://commons.wikimedia.org/wiki/File:Durham_Bulls_Panoramic_-_panoramio_(1).jpg
 *     https://commons.wikimedia.org/wiki/File:Durham_Bulls_Panoramic_-_panoramio.jpg
 *   bb10: Baseball Bugs, "DAP entrance 100604.jpg", public domain
 *     https://commons.wikimedia.org/wiki/File:DAP_entrance_100604.jpg
 *   mm08: Maria Miracoli, "Durham Athletic Park 2008.jpg", CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Durham_Athletic_Park_2008.jpg
 *   kz92: Kenneth C. Zirkel, "Line for tickets at Durham Athletic Park
 *     1992.jpg", CC BY-SA 4.0 (the logo nearly square on)
 *     https://commons.wikimedia.org/wiki/File:Line_for_tickets_at_Durham_Athletic_Park_1992.jpg
 * - The logo on the tower, a bull leaping through a D with BULLS down its
 *   stem, is traced from lm57 unrolled off the drum, 1.55 m high (an exception
 *   to STYLE.md's "Famous signs", as the user asked for logos to be drawn). To
 *   keep to six materials its black is the shingles' brown and its orange the
 *   ochre of the concession block's middle bay (pan1); the grey roofs are cream.
 * - Estimated: the back walls of the two wings (partly seen in lm82), the
 *   windows in the Washington Street base, the sheds' heights, the mast's
 *   foot.
 * - Left out: the field (the map's), the outfield fence and scoreboard, the
 *   separate rest-room block and shelter east of the stand, the entrance
 *   fence, the freestanding name board on the street corner.
 */
import { Part, type V3 } from './mesh'
import { FLOODLIGHT, finish, PALETTE } from './palette'
import { box, prism, quad, triangulate, type XY } from './dc-nationals-park'
import { endWall, mast, mix, panel, panels, railing, rake, subdivide, wall, writeLod, type Pair } from './clt-stadium-kit'
import { Pen, strokes, type Pt } from './lettering'

const F = 0.45, PZ = 4.75
const h = (x: number) => F + x
const at = (p: XY, z: number): V3 => [p[0], p[1], z]
const UP: V3 = [0, 0, 1], DOWN: V3 = [0, 0, -1]

/** Field wall, back of the box seats, back of the stand: north end, the two bends, east end. */
const FRONT: XY[] = [[-32.6, 34.2], [-34, 9.7], [-22.8, -2.3], [3.2, -1.9]]
const MID: XY[] = [[-35.7, 34.3], [-37.2, 8.4], [-24.2, -5.5], [3.3, -5.1]]
const BACK: XY[] = [[-48.7, 34.6], [-50.6, 3.4], [-30.4, -18.6], [3.6, -18.4]]
/** Roof: front and rear edges at the same four stations. */
const RI: XY[] = [[-35.9, 34.5], [-37.4, 7.9], [-24.1, -6.1], [1.6, -5.7]]
const RO: XY[] = [[-49.4, 34.8], [-51.6, 3.1], [-30.2, -19.3], [1.9, -18.9]]
const ZR = h(9.9)
/** The ticket tower. */
const TC: XY = [-49.4, -16.6], TR = 2.1

/** Letter weights in cap heights: curves and stems, horizontals, serif thickness and overhang. No overhang: plain strokes. */
export type Face = { stem: number; thin: number; serif: number; over: number }
type Place = (u: number, v: number, w: number) => V3
/** The Bulls' capitals, 1 high on a baseline at 0: its width and [stroke width, centre-lines]. */
function capital(ch: string, f: Face, n: number): { w: number; ink: [number, Pt[][]][] } {
  const { stem: T, thin: t, serif: q, over: s } = f, a = 0.08 + T / 2, S = new Pen(), H = new Pen(), Q = new Pen(), top = 1 - T / 2, bot = T / 2
  const bar = (x: number, up: 0 | 1, l = s, r = s) => { if (s) Q.moveTo([x - T / 2 - l, up ? 1 - q / 2 : q / 2]).lineTo([x + T / 2 + r, up ? 1 - q / 2 : q / 2]) }
  const both = (x: number) => { bar(x, 0); bar(x, 1) }
  const line = (p: Pen, ...k: Pt[]) => { p.moveTo(k[0]); for (const c of k.slice(1)) p.lineTo(c) }
  const tick = (x: number, y0: number, y1: number) => { if (s) line(Q, [x - q / 2, y0], [x - q / 2, y1]) }
  const bowl = (x: number, r: number, y1: number, y0: number) => { const c = x + ((r - x) * 4) / 3; S.moveTo([a, y1]).lineTo([x, y1]).cubicTo([c, y1], [c, y0], [x, y0], n).lineTo([a, y0]) }
  const rest: Record<string, () => number> = {
    D: () => { line(S, [a, 0], [a, 1]); bowl(0.45, 0.98 - T / 2, top, bot); both(a); return 0.98 },
    U: () => { const b = 1 - a, c = 0.4 - ((0.4 - bot) * 4) / 3; S.moveTo([a, 1]).lineTo([a, 0.4]).cubicTo([a, c], [b, c], [b, 0.4], n).lineTo([b, 1]); bar(a, 1); bar(b, 1); return 1 },
    P: () => { line(S, [a, 0], [a, 1]); bowl(0.5, 0.92 - T / 2, top, 0.42); both(a); return 0.92 },
    R: () => { line(S, [a, 0], [a, 1]); bowl(0.5, 0.92 - T / 2, top, 0.44); line(S, [0.5, 0.44], [0.9, 0.02]); both(a); bar(0.93, 0, 0, s); return 1.04 },
    B: () => { line(S, [a, 0], [a, 1]); bowl(0.5, 0.88 - T / 2, top, 0.53); bowl(0.5, 0.96 - T / 2, 0.53, bot); both(a); return 0.96 },
    H: () => { const b = 1.08 - a; line(S, [a, 0], [a, 1]); line(S, [b, 0], [b, 1]); line(H, [a, 0.5], [b, 0.5]); both(a); both(b); return 1.08 },
    A: () => { line(H, [0.2, 0], [0.56, 0.98]); line(S, [0.54, 0.99], [0.94, 0]); line(H, [0.32, 0.3], [0.82, 0.3]); bar(0.2, 0); bar(0.94, 0); return 1.14 },
    M: () => { line(H, [0.18, 0], [0.26, 1], [0.68, 0.06], [1.1, 1]); line(S, [1.12, 1], [1.18, 0]); bar(0.18, 0); bar(1.18, 0); bar(0.22, 1, s, 0); bar(1.12, 1, 0, s); return 1.36 },
    L: () => { line(S, [a, 0], [a, 1]); line(H, [a, t / 2], [0.84, t / 2]); both(a); tick(0.86, 0, 0.34); return 0.86 },
    S: () => { S.moveTo([0.76, 0.7]).cubicTo([0.72, 1 - T / 8], [0.08, 1.02 - T / 8], [0.14, 0.7], n).cubicTo([0.2, 0.44], [0.82, 0.58], [0.76, 0.27], n).cubicTo([0.7, T / 8 - 0.04], [0.14, T / 8], [0.12, 0.3], n); tick(0.84, 0.64, 1); tick(0.12, 0, 0.36); return 0.88 },
    T: () => { line(S, [0.47, 0], [0.47, 1]); line(H, [0.02, 1 - t / 2], [0.92, 1 - t / 2]); bar(0.47, 0); tick(0.94, 0.68, 1); tick(q, 0.68, 1); return 0.94 },
    E: () => { line(S, [a, 0], [a, 1]); for (const [x, y] of [[0.84, 1 - t / 2], [0.7, 0.52], [0.86, t / 2]]) line(H, [a, y], [x, y]); both(a); tick(0.86, 0.7, 1); tick(0.88, 0, 0.3); return 0.88 },
    I: () => { line(S, [a, 0], [a, 1]); both(a); return a * 2 },
    C: () => { const r = 0.48 - T / 2, R = 0.5 - T / 2; S.paths.push(Array.from({ length: 2 * n + 1 }, (_, i): Pt => { const k = 0.7 + (4.9 * i) / (2 * n); return [0.5 + r * Math.cos(k), 0.5 + R * Math.sin(k)] })); tick(0.94, 0.62, 1); return 0.96 },
    G: () => { rest.C(); line(S, [0.84, 0.44], [0.84, 0.1]); line(H, [0.56, 0.42], [1, 0.42]); return 1 },
    K: () => { line(S, [a, 0], [a, 1]); line(H, [a, 0.34], [0.84, 0.98]); line(S, [0.42, 0.56], [0.88, 0.02]); both(a); bar(0.84, 1); bar(0.92, 0); return 1.08 },
    W: () => { line(S, [0.18, 1], [0.44, 0.02]); line(H, [0.44, 0.02], [0.7, 0.96]); line(S, [0.7, 0.96], [0.96, 0.02]); line(H, [0.96, 0.02], [1.22, 1]); bar(0.18, 1); bar(1.22, 1); return 1.4 },
    N: () => { const b = 1.06 - a; line(H, [a, 0], [a, 1]); line(H, [b, 0], [b, 1]); line(S, [a, 0.98], [b, 0.02]); both(a); bar(b, 1); return 1.06 },
  }
  const w = rest[ch]()
  return { w, ink: [[T, S.paths], [t, H.paths], [q, Q.paths]] }
}
/** A flat ribbon along centre-lines, w out from the sign face: one face, no sides, for the low models. */
export function ribbon(p: Part, paths: Pt[][], width: number, w: number, place: Place) {
  for (const k of paths) for (let i = 0; i + 1 < k.length; i++) {
    const [a, b] = [k[i], k[i + 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, x = (-(b[1] - a[1]) / L) * (width / 2), y = ((b[0] - a[0]) / L) * (width / 2)
    const o = place(a[0], a[1], w), i0 = place(a[0], a[1], w - 1)
    quad(p, [place(a[0] - x, a[1] - y, w), place(b[0] - x, b[1] - y, w), place(b[0] + x, b[1] + y, w), place(a[0] + x, a[1] + y, w)], [o[0] - i0[0], o[1] - i0[1], o[2] - i0[2]])
  }
}
/** Letter a line of capitals into the box u0..u1, v0..v0 + cap; `at` w, `depth` thick (0: a flat ribbon), `grow` fatter by so much of a cap. */
export function word(p: Part, text: string, face: Face, u0: number, u1: number, v0: number, cap: number, place: Place, at: number, depth: number, n = 6, grow = 0) {
  const out: [number, Pt[][]][] = []
  let x = 0
  for (const ch of text) { if (ch === ' ') { x += 0.42; continue } const g = capital(ch, face, n); for (const [w, ps] of g.ink) out.push([w, ps.map((q) => q.map(([u, v]): Pt => [u + x, v]))]); x += g.w + 0.1 }
  const k = (u1 - u0) / (x - 0.1), put: Place = (u, v, w) => place(u0 + u * k, v0 + v * cap, at + w)
  for (const [w, ps] of out) if (ps.length) { if (depth) strokes(p, ps, { lines: [w / 2, 1 - w / 2], width: w + grow, depth, place: put }); else ribbon(p, ps, w + grow, 0, put) }
}
/** Paint a flat shape on a curved wall: triangles cut into strips `step` wide so they follow the curve. */
export function paint(p: Part, poly: Pt[], w: number, place: Place, step = 0.35) {
  const cut = (P: Pt[], u: number, keep: 1 | -1) => { const o: Pt[] = []
    P.forEach((a, i) => { const b = P[(i + 1) % P.length], da = (a[0] - u) * keep, db = (b[0] - u) * keep; if (da >= 0) o.push(a); if (da * db < 0) { const t = da / (da - db); o.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]) } })
    return o }
  for (const tri of triangulate(poly)) {
    const T = tri.map((i) => poly[i]), lo = Math.floor(Math.min(...T.map((q) => q[0])) / step + 1e-6), hi = Math.ceil(Math.max(...T.map((q) => q[0])) / step - 1e-6)
    for (let i = lo; i < hi; i++) { const c = cut(cut(T, i * step, 1), (i + 1) * step, -1); for (let k = 1; k + 1 < c.length; k++) {
      if (Math.abs((c[k][0] - c[0][0]) * (c[k + 1][1] - c[0][1]) - (c[k + 1][0] - c[0][0]) * (c[k][1] - c[0][1])) < 1e-6) continue
      const [a, b, d] = [c[0], c[k], c[k + 1]].map(([u, v]) => place(u, v, w)), o = place(...c[0], w), j = place(...c[0], w - 1); quad(p, [a, b, d, d], [o[0] - j[0], o[1] - j[1], o[2] - j[2]]) } }
  }
}
/** The Durham Bulls' logo, a bull leaping through a D, in metres as painted on the tower: u from the D's left edge, v from its foot. */
const LOGO = {
  d: [[0, 1.54], [0.72, 1.54], [0.92, 1.48], [1.08, 1.32], [1.17, 1.1], [1.19, 0.77], [1.16, 0.45], [1.06, 0.24], [0.9, 0.08], [0.7, 0], [0, 0], [0, 0.35], [0.13, 0.35], [0.13, 1.19], [0, 1.19]],
  blue: [[0.045, 1.495], [0.71, 1.495], [0.9, 1.44], [1.04, 1.3], [1.125, 1.09], [1.145, 0.77], [1.115, 0.47], [1.02, 0.27], [0.88, 0.125], [0.69, 0.045], [0.045, 0.045], [0.045, 0.305], [0.175, 0.305], [0.175, 1.235], [0.045, 1.235]],
  hole: [[0.41, 1.26], [0.62, 1.26], [0.8, 1.1], [0.8, 0.5], [0.72, 0.42], [0.58, 0.33], [0.41, 0.33]],
  bull: [[0.49, 0.39], [0.49, 1.2], [0.53, 1.28], [0.6, 1.38], [0.72, 1.46], [0.84, 1.47], [0.97, 1.4], [1.07, 1.28], [1.16, 1.22], [1.15, 1.1], [1.1, 0.95], [1.07, 0.74], [1.12, 0.7], [1.22, 0.62], [1.34, 0.46], [1.36, 0.36], [1.24, 0.33], [1.2, 0.44], [1.1, 0.56], [1, 0.58], [0.9, 0.52], [0.97, 0.42], [1, 0.26], [0.88, 0.28], [0.82, 0.34], [0.86, 0.42], [0.79, 0.5], [0.7, 0.44], [0.58, 0.39]],
  legs: [[0.13, 0.36], [0.13, 0.86], [-0.03, 0.69], [-0.09, 0.75], [-0.17, 0.73], [-0.23, 0.65], [-0.37, 0.39], [-0.33, 0.37], [-0.2, 0.61], [-0.13, 0.69], [-0.07, 0.65], [-0.02, 0.54], [-0.03, 0.42], [-0.12, 0.28], [-0.25, 0.1], [-0.42, 0.07], [-0.45, -0.05], [-0.3, -0.04], [-0.18, 0.06], [-0.06, 0.18], [0, 0.2], [0.05, 0.3]],
  white: [
    [[0.79, 1.43], [0.79, 1.29], [0.86, 1.2], [0.96, 1.18], [1.02, 1.21], [1.02, 1.28], [0.92, 1.27], [0.85, 1.33], [0.82, 1.43]], [[1.04, 1.27], [1.12, 1.24], [1.2, 1.26], [1.28, 1.33], [1.26, 1.22], [1.15, 1.16], [1.05, 1.19]],
    [[0.68, 1.26], [0.78, 1.27], [0.84, 1.19], [0.93, 1.17], [0.95, 1.1], [0.9, 1.08], [0.88, 1.02], [0.96, 1], [1, 0.9], [1.09, 0.85], [1.09, 0.81], [0.98, 0.81], [0.9, 0.92], [0.82, 1.02], [0.82, 1.14], [0.74, 1.2]],
    [[0.78, 0.74], [0.83, 0.81], [0.95, 0.83], [0.98, 0.75], [0.96, 0.67], [0.88, 0.63], [0.8, 0.67]], [[1.14, 0.78], [1.21, 0.82], [1.33, 0.78], [1.37, 0.72], [1.31, 0.64], [1.21, 0.65], [1.13, 0.71]],
  ] as Pt[][],
}
export type LogoInk = { blue: Part; white: Part; dark: Part; orange: Part }
/** Draw the logo at `size` times the tower's. `full` adds the outlines, the hind legs and BULLS down the stem; `plate` a broad white edge and a white ground behind the bull. */
export function bullsLogo(ink: LogoInk, place: Place, size: number, full: boolean, gap = 0.02, plate = false) {
  const L = LOGO, put: Place = (u, v, w) => place(u * size, v * size, w), poly = (p: Part, P: Pt[], k: number) => paint(p, P, gap * k, put, full ? 0.35 : 0.6), few = (P: Pt[], m: number) => P.filter((_, i) => i % m === 0)
  if (!full) { poly(ink.white, L.d as Pt[], 1); poly(ink.blue, L.blue as Pt[], 3)
    if (plate) { strokes(ink.white, [[...(L.d as Pt[]), L.d[0] as Pt]], { width: 0.16, depth: gap * 2, place: put }); poly(ink.white, [[0.36, 0.3], [0.36, 1.32], [0.64, 1.5], [0.92, 1.5], [1.18, 1.22], [1.13, 0.72], [0.86, 0.36]], 4) }
    poly(ink.dark, [[0.41, 0.36], [0.41, 1.26], [0.66, 1.44], [0.9, 1.44], [1.12, 1.2], [1.07, 0.74], [1.3, 0.4], [0.95, 0.56], [0.9, 0.3], [0.7, 0.4]], 5); poly(ink.white, few(L.white[2], 2), 7); poly(ink.white, few(L.white[0], 2), 7); poly(ink.white, few(L.white[1], 2), 7); return }
  // outlines, their long straight runs cut short enough to follow the wall
  const round = (P: Pt[]) => [...P, P[0]].flatMap((b, i, Q): Pt[] => { if (!i) return [b]; const a = Q[i - 1], n = Math.ceil(Math.abs(b[0] - a[0]) / 0.25) || 1; return Array.from({ length: n }, (_, k): Pt => [a[0] + ((b[0] - a[0]) * (k + 1)) / n, a[1] + ((b[1] - a[1]) * (k + 1)) / n]) })
  const halo = (p: Part, w: number, k: number) => { for (const [P, m] of [[L.legs, 0.6], [L.d, 1]] as [Pt[], number][]) strokes(p, [round(P)], { width: 2 * w * m, depth: gap * k, place: put }) }
  halo(ink.blue, 0.135, 1); halo(ink.orange, 0.095, 2); halo(ink.dark, 0.055, 3)
  poly(ink.dark, L.legs as Pt[], 3); poly(ink.white, L.d as Pt[], 4); poly(ink.blue, L.blue as Pt[], 5); poly(ink.white, L.hole as Pt[], 6); poly(ink.orange, [[0.45, 1.22], [0.6, 1.22], [0.6, 0.37], [0.45, 0.37]], 7)
  poly(ink.dark, L.bull as Pt[], 8); poly(ink.blue, [[0.96, 0.8], [1.15, 0.8], [1.15, 0.69], [0.96, 0.69]], 9)
  for (const P of L.white) poly(ink.white, P, 10)
  for (const [u, v] of [[0.88, 0.735], [1.25, 0.73]]) poly(ink.orange, [[u - 0.055, v], [u - 0.02, v + 0.05], [u + 0.05, v + 0.05], [u + 0.06, v - 0.02], [u, v - 0.06]], 11)
  ;[...'BULLS'].forEach((c, i) => word(ink.orange, c, { stem: 0.27, thin: 0.2, serif: 0.17, over: 0.09 }, 0.19, 0.39, 1.255 - i * 0.29, 0.24, put, gap * 5, gap * 1.5, 4))
}

async function build(D: boolean) {
  const maroon = new Part(), blue = new Part(), pale = new Part(), roof = pale, ochre = new Part(), shingle = new Part(), win = new Part(), lamps = new Part()
  const beam = (p: Part, a: V3, b: V3, w: number) => {
    const d: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(...d), u: V3 = [d[0] / L, d[1] / L, d[2] / L], g = Math.hypot(u[0], u[1])
    const s: V3 = g > 0.01 ? [-u[1] / g, u[0] / g, 0] : [1, 0, 0], v: V3 = [u[1] * s[2] - u[2] * s[1], u[2] * s[0] - u[0] * s[2], u[0] * s[1] - u[1] * s[0]]
    box(p, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], [u, s, v], [L / 2, w / 2, w / 2], true)
  }

  // ---- the stand: blue field wall, box seats, benches
  const pair = (a: XY[], b: XY[]): Pair[] => a.map((f, i) => ({ f, b: b[i] }))
  const n = D ? 6 : 9, boxes = subdivide(pair(FRONT, MID), n), stand = subdivide(pair(MID, BACK), n)
  const inner = (m: number) => (i: number) => i > 0 && i < m - 1
  rake(boxes, h(1.74), () => h(2.1), () => blue, D ? 3 : 1, pale, inner(boxes.length), 0.9)
  wall(blue, FRONT, 0, () => h(1.65), -1)
  for (let i = 0; i < 3; i++) { const a = FRONT[i], b = FRONT[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], m = mix(a, b, 0.5); box(pale, [m[0] - u[1] * -0.1, m[1] + u[0] * 0.1, h(1.65)], [[u[0], u[1], 0], [-u[1], u[0], 0], UP], [L / 2, 0.15, 0.1], true) }
  rake(stand, h(2.3), () => h(5.6), () => pale, D ? 12 : 5, roof, inner(stand.length), 1)
  wall(pale, stand.map((p) => p.f), h(2), () => h(2.4), -1)
  for (const [a, b, c, hint] of [[FRONT[0], MID[0], BACK[0], [0, 1, 0]], [FRONT[3], MID[3], BACK[3], [1, 0, 0]]] as [XY, XY, XY, V3][]) {
    endWall(blue, { f: a, b }, 0, h(1.65), h(2.3), hint); endWall(maroon, { f: b, b: c }, 0, h(2.4), h(5.7), hint)
    // the sloping blue stair string along the end
    const o: XY = [hint[0] * 0.12, hint[1] * 0.12], p: XY = [b[0] + o[0], b[1] + o[1]], q: XY = [c[0] + o[0], c[1] + o[1]]
    quad(blue, [at(p, h(1.5)), at(q, h(5.2)), at(q, h(6)), at(p, h(2.3))], hint)
    const k = D ? 6 : 3, z = (t: number) => h(2.3) + 3.7 * t
    beam(pale, at(p, z(0) + 0.9), at(q, z(1) + 0.9), D ? 0.12 : 0.2)
    for (let i = 0; i <= k; i++) { const c = mix(p, q, i / k); beam(pale, at(c, z(i / k) - 0.1), at(c, z(i / k) + 0.9), D ? 0.12 : 0.2) }
  }
  // back walls: brick base to the seats, then an open gallery with a rail
  const back = (a: XY, b: XY, bays: number) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    wall(maroon, [a, b], 0, () => h(5.7), 1); wall(maroon, [a, b], h(4.5), () => h(5.7), -1)
    panel(pale, a, b, 0, L, h(5.45), h(5.7), 0.1)
    panels(win, a, b, 1, L - 1, bays, D ? 1.2 : 2.6, h(3.7), h(4.9))
  }
  back(BACK[0], BACK[1], D ? 8 : 4); back(BACK[2], BACK[3], D ? 8 : 4)
  railing(D ? pale : blue, [BACK[0], BACK[1]], () => h(5.7), D ? 2.6 : 8, 0.95); railing(D ? pale : blue, [BACK[2], BACK[3]], () => h(5.7), D ? 2.6 : 8, 0.95)
  // the dugouts of the 2009 restoration
  for (const [x0, y0, x1, y1] of [[-32.4, 24.6, -29.9, 33.7], [-6.2, -1.8, 4.4, 0.4]]) {
    prism([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], h(2.15), h(2.4), blue, blue); quad(blue, [[x0, y0, h(2.15)], [x1, y0, h(2.15)], [x1, y1, h(2.15)], [x0, y1, h(2.15)]], DOWN)
    for (const [x, y] of [[x0, y0], [x1, y0], [x1, y1], [x0, y1]] as XY[]) { const c = mix([x, y], [(x0 + x1) / 2, (y0 + y1) / 2], 0.08); beam(blue, at(c, 0), at(c, h(2.2)), 0.22) }
  }

  // ---- the roof on its blue steel
  for (let i = 0; i < 3; i++) {
    const [a, b, c, d] = [RI[i], RI[i + 1], RO[i + 1], RO[i]], f: V3 = [a[0] - d[0], a[1] - d[1], 0]
    quad(roof, [at(a, ZR), at(b, ZR), at(c, ZR - 0.1), at(d, ZR - 0.1)], UP); quad(blue, [at(a, ZR - 0.45), at(b, ZR - 0.45), at(c, ZR - 0.55), at(d, ZR - 0.55)], DOWN)
    quad(blue, [at(a, ZR - 0.45), at(b, ZR - 0.45), at(b, ZR), at(a, ZR)], f); quad(blue, [at(d, ZR - 0.55), at(c, ZR - 0.55), at(c, ZR - 0.1), at(d, ZR - 0.1)], [-f[0], -f[1], 0])
  }
  quad(blue, [at(RI[0], ZR - 0.45), at(RO[0], ZR - 0.55), at(RO[0], ZR - 0.1), at(RI[0], ZR)], [0, 1, 0]); quad(blue, [at(RI[3], ZR - 0.45), at(RO[3], ZR - 0.55), at(RO[3], ZR - 0.1), at(RI[3], ZR)], [1, 0, 0])
  const bays = [6, 4, 6] // cf08: seven posts along each wing, five across the middle
  for (let i = 0; i < 3; i++) for (let k = i ? 1 : 0; k <= bays[i]; k++) {
    const e = (t: number) => Math.min(0.985, Math.max(0.015, t)), t = i === 0 ? Math.max(0.015, k / bays[i]) : i === 2 ? e(k / bays[i]) : k / bays[i]
    const f = mix(RI[i], RI[i + 1], t), b = mix(RO[i], RO[i + 1], t), w = D ? 0.28 : 0.4
    const p = mix(f, b, 0.22), q = mix(f, b, 0.9), z = (s: number) => h(2.3 + 3.3 * s), top = ZR - 0.5
    beam(blue, at(p, z(0.22)), at(p, top), w); beam(blue, at(q, i === 1 ? h(7.8) : z(0.9)), at(q, top), w)
    if (D) {
      beam(blue, at(mix(f, b, 0.02), top - 0.12), at(mix(f, b, 0.98), top - 0.12), 0.22)
      for (const [c, o] of [[p, 0.12], [p, -0.12], [q, -0.12], [q, 0.07]] as [XY, number][]) { const g = c === p ? 0.22 : 0.9; beam(blue, at(c, top - 1.5), at(mix(f, b, g + o), top - 0.1), 0.16) }
    }
  }
  // rear gutter pipe under the eave
  if (D) for (let i = 0; i < 3; i++) beam(blue, at(mix(RO[i], RI[i], 0.02), ZR - 1), at(mix(RO[i + 1], RI[i + 1], 0.02), ZR - 1), 0.24)

  // ---- the concession block behind home plate, its ends rounded
  const round = (a: XY, c: XY, b: XY, k: number): XY[] => Array.from({ length: k + 1 }, (_, i) => mix(mix(a, c, i / k), mix(c, b, i / k), i / k))
  const kk = D ? 6 : 4
  const front: XY[] = [...round([-50.9, 3.7], [-51.9, -3.2], [-48.6, -6.4], kk), [-46.4, -8.6], [-47.3, -9.3], [-41.4, -15.4], [-40.2, -14.4], ...round([-38.2, -16.7], [-35.4, -19.8], [-30, -19.2], kk)]
  const CB: XY[] = [...front, [-30, -18.3], [-50.2, 3.7]], CH = h(8)
  { const c: XY = [-40.4, -7.6], mid = kk + 2 // the projecting middle bay is ochre, the rounded ends maroon
    CB.forEach((p, i) => { const q = CB[(i + 1) % CB.length], m = mix(p, q, 0.5), u: XY = [q[0] - p[0], q[1] - p[1]], s = u[1] * (m[0] - c[0]) - u[0] * (m[1] - c[1]) > 0 ? 1 : -1
      quad(i >= mid - 1 && i <= mid + 1 ? ochre : maroon, [at(p, 0), at(q, 0), at(q, CH - 0.55), at(p, CH - 0.55)], i === mid - 1 ? [-1, 1, 0] : i === mid + 1 ? [1, -1, 0] : [u[1] * s, -u[0] * s, 0]) }) }
  const grown = CB.map((p, i): XY => { const o: XY = [(p[0] + 40.4) * 0.03, (p[1] + 7.6) * 0.03]; return i < front.length ? [p[0] + o[0] - 0.25, p[1] + o[1] - 0.25] : p })
  prism(grown, CH - 0.55, CH, pale, roof); { const m = grown.length; for (let i = 1; i < m - 1; i++) quad(pale, [at(grown[0], CH - 0.55), at(grown[i], CH - 0.55), at(grown[i + 1], CH - 0.55), at(grown[i + 1], CH - 0.55)], DOWN) }
  { // the gangways either side of the ochre bay, its white door and its serving hatch
    const a: XY = [-47.3, -9.3], b: XY = [-41.4, -15.4], L = Math.hypot(b[0] - a[0], b[1] - a[1]), u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], g = kk + 4
    for (const [i, j] of [[kk, kk + 1], [g, g + 1]]) panel(blue, front[i], front[j], 0, Math.hypot(front[j][0] - front[i][0], front[j][1] - front[i][1]), PZ, PZ + 2.6, 0.06)
    panel(pale, a, b, 0.5, 1.5, PZ, PZ + 2.15); panel(pale, a, b, 3.7, 7.7, PZ + 0.95, PZ + 2.3, 0.05); panel(win, a, b, 3.9, 7.5, PZ + 1.1, PZ + 2.15, 0.1)
    { // the striped awning over the hatch
      const n: XY = [u[1], -u[0]], p = (k: number, o: number, z: number): V3 => [a[0] + u[0] * k + n[0] * o, a[1] + u[1] * k + n[1] * o, z], m = D ? 13 : 1
      for (let i = 0; i < m; i++) { const k0 = 2.9 + (5.4 * i) / m, k1 = 2.9 + (5.4 * (i + 1)) / m, c = i % 2 ? pale : blue; quad(c, [p(k0, 1, PZ + 2.35), p(k1, 1, PZ + 2.35), p(k1, 0.05, PZ + 3.05), p(k0, 0.05, PZ + 3.05)], [n[0], n[1], 1]); quad(c, [p(k0, 1, PZ + 2.35), p(k1, 1, PZ + 2.35), p(k1, 0.05, PZ + 3), p(k0, 0.05, PZ + 3)], [-n[0], -n[1], -1]) }
      for (const k of [2.9, 8.3]) for (const s of [-1, 1]) quad(blue, [p(k, 1, PZ + 2.35), p(k, 0.05, PZ + 2.35), p(k, 0.05, PZ + 3.05), p(k, 0.05, PZ + 3.05)], [u[0] * s, u[1] * s, 0])
      if (D) panel(pale, a, b, 3.5, 7.9, PZ + 0.8, PZ + 0.93, 0.3)
    }
    panel(win, front[2], front[3], 0.2, 0.9, PZ + 1.6, PZ + 2.5, 0.1)
  }
  // its other face, over the top benches: maroon panels and the scorer's box up to the roof
  { const a = mix(BACK[1], BACK[2], 0.04), b = mix(BACK[1], BACK[2], 0.96), L = Math.hypot(b[0] - a[0], b[1] - a[1])
    wall(maroon, [a, b], h(5), () => CH, -1)
    panel(blue, b, a, L * 0.24, L * 0.31, h(5.6), h(7.7), 0.08); panel(blue, b, a, L * 0.68, L * 0.75, h(5.6), h(7.7), 0.08)
    const u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], c = mix(a, b, 0.5), e = mix(RI[1], RI[2], 0.5), g = mix(c, e, 0.12)
    box(maroon, [g[0], g[1], h(7)], [[u[0], u[1], 0], [-u[1], u[0], 0], UP], [2.1, 1.4, 2.4]); const q0: XY = [g[0] - u[0] * 2.1 - u[1] * 1.4, g[1] - u[1] * 2.1 + u[0] * 1.4], q1: XY = [g[0] + u[0] * 2.1 - u[1] * 1.4, g[1] + u[1] * 2.1 + u[0] * 1.4]
    panel(win, q1, q0, 0.4, 3.8, h(7.2), h(8.4)) }

  // ---- the ticket tower
  const N = D ? 28 : 20, P = (a: number, r: number, z: number): V3 => [TC[0] + r * Math.cos(a), TC[1] + r * Math.sin(a), z]
  const turn = (p: Part, r0: number, z0: number, r1: number, z1: number, smooth = true) => { for (let i = 0; i < N; i++) {
    const a = (i / N) * 2 * Math.PI, b = ((i + 1) / N) * 2 * Math.PI, s = r0 - r1, k = z1 - z0, nn = (t: number): V3 => [Math.cos(t) * k, Math.sin(t) * k, s]
    quad(p, [P(a, r0, z0), P(b, r0, z0), P(b, r1, z1), P(a, r1, z1)], nn((a + b) / 2).map((v) => v || 1e-6) as V3, smooth ? [nn(a), nn(b), nn(b), nn(a)] : undefined) } }
  const Z = (x: number) => PZ + x
  turn(maroon, TR + 0.06, 0, TR + 0.02, Z(2.55)); turn(pale, TR + 0.02, Z(2.55), TR + 0.2, Z(2.6)); turn(pale, TR + 0.2, Z(2.6), TR + 0.2, Z(2.8)); turn(pale, TR + 0.2, Z(2.8), TR, Z(2.86))
  turn(maroon, TR, Z(2.86), TR, Z(5.3)); turn(pale, TR, Z(5.3), TR + 0.16, Z(5.32)); turn(pale, TR + 0.16, Z(5.32), TR + 0.16, Z(5.55))
  { const e = TR + 0.24; for (let i = 0; i < N; i++) { const a = (i / N) * 2 * Math.PI, b = ((i + 1) / N) * 2 * Math.PI; quad(shingle, [P(a, TR, Z(5.55)), P(b, TR, Z(5.55)), P(b, e, Z(5.55)), P(a, e, Z(5.55))], DOWN) }
    turn(shingle, e, Z(5.55), 0.17, Z(7.95)); turn(pale, 0.24, Z(7.86), 0.08, Z(8.28)); turn(pale, 0.08, Z(8.28), 0.17, Z(8.36)); turn(pale, 0.17, Z(8.36), 0.02, Z(8.55)) }
  const curved = (p: Part, deg: number, wd: number, z0: number, z1: number, o: number) => { const c = (deg * Math.PI) / 180, k = Math.max(1, Math.round(wd / 0.45)), r = TR + o
    for (let i = 0; i < k; i++) { const a = c - wd / 2 / r + (wd / r) * (i / k), b = c - wd / 2 / r + (wd / r) * ((i + 1) / k), t = (a + b) / 2; quad(p, [P(a, r, z0), P(b, r, z0), P(b, r, z1), P(a, r, z1)], [Math.cos(t), Math.sin(t), 0]) } }
  const FACE = 226 // the way the tower faces, to the street corner
  curved(pale, FACE - 2, 1.76, Z(3.42), Z(5.08), 0.07); curved(win, FACE - 2, 1.56, Z(3.52), Z(4.98), 0.1)
  if (D) { for (const d of [-14, 14]) curved(pale, FACE - 2 + d, 0.08, Z(3.52), Z(4.98), 0.12); for (const z of [3.98, 4.46]) curved(pale, FACE - 2, 1.56, Z(z), Z(z + 0.07), 0.12) }
  for (const d of [-44, -4, 38]) curved(pale, FACE + d, 0.66, Z(0.75), Z(1.95), 0.12)
  { // the Bulls' logo, painted on the south side: its D starts 40 degrees round from the front
    const a0 = ((FACE + 40) * Math.PI) / 180
    bullsLogo({ blue, white: pale, dark: shingle, orange: ochre }, (u, v, w) => { const a = a0 + u / TR, r = TR + 0.02 + w; return [TC[0] + Math.cos(a) * r, TC[1] + Math.sin(a) * r, Z(3.32) + v] }, 1, D, D ? 0.014 : 0.03) }
  // wing walls either side with their dentilled cornice, and the lean-to booth behind
  { const t = ((FACE - 90) * Math.PI) / 180, u: XY = [Math.cos(t), Math.sin(t)], o: XY = [Math.cos((FACE * Math.PI) / 180), Math.sin((FACE * Math.PI) / 180)]
    for (const s of [-1, 1]) {
      const c: XY = [TC[0] + u[0] * s * 2.9 - o[0] * 0.2, TC[1] + u[1] * s * 2.9 - o[1] * 0.2], ax: [V3, V3, V3] = [[u[0], u[1], 0], [o[0], o[1], 0], UP]
      box(maroon, [c[0], c[1], Z(2.45) / 2], ax, [1.1, 0.35, Z(2.45) / 2]); box(pale, [c[0], c[1], Z(2.65)], ax, [1.18, 0.45, 0.2], true)
      const e: XY = [c[0] + u[0] * s * 1.35, c[1] + u[1] * s * 1.35]; box(maroon, [e[0], e[1], Z(2.1) / 2], ax, [0.3, 0.45, Z(2.1) / 2], false); box(pale, [e[0], e[1], Z(2.16)], ax, [0.36, 0.5, 0.08], true)
      if (D) for (let k = 0; k < 6; k++) { const d: XY = [c[0] + u[0] * (-0.95 + k * 0.38) + o[0] * 0.42, c[1] + u[1] * (-0.95 + k * 0.38) + o[1] * 0.42]; box(pale, [d[0], d[1], Z(2.4)], ax, [0.09, 0.08, 0.1], true) }
    }
    const B: XY[] = [[-48, -14.8], [-45.8, -15.3], [-44.9, -16.4], [-44.9, -17.3], [-46.8, -19.3], [-48.2, -18.6]]
    prism(B, 0, Z(1), ochre, null); prism(B, Z(1), Z(2.2), pale, null); prism(B, Z(2.2), Z(2.4), pale, null)
    for (let i = 0; i < 5; i++) { const a = B[i], b = B[i + 1]; quad(shingle, [at(a, Z(2.4)), at(b, Z(2.4)), at(mix(b, TC, 0.45), Z(3.1)), at(mix(a, TC, 0.45), Z(3.1))], UP) }
    panel(pale, B[4], B[3], 0.3, 2.4, Z(0.9), Z(2), 0.06) }

  // ---- the two shingled sheds by the gates
  const shed = (Q: XY[], lo: number, hi: number) => { // Q: low eave a, b then high eave c, d
    const [a, b, c, d] = Q, z = [lo, lo, hi, hi], o = Q.map((p): XY => mix(p, [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2], -0.07))
    const cx: XY = [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2]
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, p = Q[i], q = Q[j], m = mix(p, q, 0.5), hint: V3 = [m[0] - cx[0], m[1] - cx[1], 0]
      quad(maroon, [at(p, 0), at(q, 0), at(q, Z(z[j])), at(p, Z(z[i]))], hint); quad(pale, [at(o[i], Z(z[i]) - 0.1), at(o[j], Z(z[j]) - 0.1), at(o[j], Z(z[j]) + 0.12), at(o[i], Z(z[i]) + 0.12)], hint) }
    quad(shingle, o.map((p, i) => at(p, Z(z[i]) + 0.12)), UP); quad(pale, o.map((p, i) => at(p, Z(z[i]) - 0.1)), DOWN) }
  shed([[-54.3, -9.8], [-54.2, -5.8], [-51, -7.1], [-52.2, -10.1]], 2.2, 3.2)
  shed([[-44.1, -32.4], [-35.8, -32.6], [-35.9, -28.6], [-44.2, -27.9]], 2.3, 3.3)
  panel(win, [-35.9, -28.6], [-44.2, -27.9], 1.6, 6.6, Z(0.9), Z(2.1), 0.05)

  // ---- the floodlight mast behind the first-base wing, the only one by the stand in the aerial
  mast(shingle, lamps, [-9.3, -22.3], [5, 40], 0, h(24.5), D, 3.6)

  const litLogo = (p: V3) => (Math.hypot(p[0] - TC[0], p[1] - TC[1]) < TR + 0.3 && p[2] > Z(3.1) && p[2] < Z(5.1) ? 0.35 : 0)
  await writeLod('dur-durham-athletic-park', 'Durham Athletic Park', [
    { part: maroon, material: { ...finish('dap-maroon', 0xa5604f), floodlight: (p, n) => (Math.hypot(p[0] - TC[0], p[1] - TC[1]) < TR + 0.15 && Math.abs(n[2]) < 0.3 ? 0.35 : 0) } },
    { part: blue, material: { ...finish('dap-blue', 0x4f7fb0), floodlight: litLogo } },
    { part: pale, material: { ...finish('dap-cream', 0xf0e6cf), floodlight: litLogo } },
    { part: ochre, material: { ...finish('dap-ochre', 0xd39a55), floodlight: litLogo } },
    { part: shingle, material: { ...finish('dap-shingle', 0x74523f), floodlight: litLogo } },
    { part: win, material: PALETTE.window },
    { part: lamps, material: FLOODLIGHT },
  ], { bearing: 0, osm: 'way/77217039', height: 25 }, D)
}
if (import.meta.main) { await build(false); await build(true) }
