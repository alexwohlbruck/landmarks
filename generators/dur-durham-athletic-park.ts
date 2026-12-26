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
 * - Estimated: the back walls of the two wings (partly seen in lm82), the
 *   windows in the Washington Street base, the sheds' heights, the mast's
 *   foot.
 * - Left out: the field (the map's), the outfield fence and scoreboard, the
 *   separate rest-room block and shelter east of the stand, the entrance
 *   fence and awnings, the bull in the team's D on the tower (a plain D is
 *   drawn in the detail model).
 */
import { Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { box, prism, quad, type XY } from './dc-nationals-park'
import { endWall, mast, mix, panel, panels, railing, rake, subdivide, wall, writeLod, type Pair } from './clt-stadium-kit'
import { Pen, strokes } from './lettering'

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

async function build(D: boolean) {
  const maroon = new Part(), blue = new Part(), pale = new Part(), roof = new Part(), shingle = new Part(), win = new Part()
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
  prism(CB, 0, CH - 0.55, maroon, null)
  const grown = CB.map((p, i): XY => { const o: XY = [(p[0] + 40.4) * 0.03, (p[1] + 7.6) * 0.03]; return i < front.length ? [p[0] + o[0] - 0.25, p[1] + o[1] - 0.25] : p })
  prism(grown, CH - 0.55, CH, pale, roof); { const m = grown.length; for (let i = 1; i < m - 1; i++) quad(pale, [at(grown[0], CH - 0.55), at(grown[i], CH - 0.55), at(grown[i + 1], CH - 0.55), at(grown[i + 1], CH - 0.55)], DOWN) }
  { // the two gangways through the block and the serving hatch between them
    const a: XY = [-47.3, -9.3], b: XY = [-41.4, -15.4]
    panel(blue, a, b, 0.4, 2.8, PZ, PZ + 2.7); panel(blue, a, b, 5.8, 8.1, PZ, PZ + 2.7); panel(win, a, b, 3.5, 5.1, PZ + 1.1, PZ + 2.3)
    if (D) panel(pale, a, b, 3.3, 5.3, PZ + 0.85, PZ + 1.05, 0.2)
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
  curved(pale, FACE - 6, 1.76, Z(3.42), Z(5.08), 0.07); curved(win, FACE - 6, 1.56, Z(3.52), Z(4.98), 0.1)
  if (D) { for (const d of [-14, 14]) curved(pale, FACE - 6 + d, 0.08, Z(3.52), Z(4.98), 0.12); for (const z of [3.98, 4.46]) curved(pale, FACE - 6, 1.56, Z(z), Z(z + 0.07), 0.12) }
  for (const d of [-44, -4, 38]) curved(pale, FACE + d, 0.66, Z(0.75), Z(1.95), 0.12)
  { // the team's D, blue on a pale edge
    const c = ((FACE + 48) * Math.PI) / 180, place = (u: number, v: number, w: number): V3 => { const a = c + u / (TR + 0.05); return [TC[0] + Math.cos(a) * (TR + 0.05 + w), TC[1] + Math.sin(a) * (TR + 0.05 + w), Z(3.35) + v] }
    const pen = new Pen(); pen.moveTo([-0.55, 0.1]).lineTo([-0.55, 1.7]); pen.moveTo([-0.75, 0.1]).lineTo([0, 0.1]).cubicTo([0.8, 0.15], [0.8, 1.65], [0, 1.7], D ? 8 : 4).lineTo([-0.75, 1.7])
    if (D) strokes(pale, pen.paths, { width: 0.46, depth: 0.04, place })
    strokes(blue, pen.paths, { width: D ? 0.32 : 0.4, depth: 0.08, place }) }
  // wing walls either side with their dentilled cornice, and the lean-to booth behind
  { const t = ((FACE - 90) * Math.PI) / 180, u: XY = [Math.cos(t), Math.sin(t)], o: XY = [Math.cos((FACE * Math.PI) / 180), Math.sin((FACE * Math.PI) / 180)]
    for (const s of [-1, 1]) {
      const c: XY = [TC[0] + u[0] * s * 2.9 - o[0] * 0.2, TC[1] + u[1] * s * 2.9 - o[1] * 0.2], ax: [V3, V3, V3] = [[u[0], u[1], 0], [o[0], o[1], 0], UP]
      box(maroon, [c[0], c[1], Z(2.45) / 2], ax, [1.1, 0.35, Z(2.45) / 2]); box(pale, [c[0], c[1], Z(2.65)], ax, [1.18, 0.45, 0.2], true)
      const e: XY = [c[0] + u[0] * s * 1.35, c[1] + u[1] * s * 1.35]; box(maroon, [e[0], e[1], Z(2.1) / 2], ax, [0.3, 0.45, Z(2.1) / 2], false); box(pale, [e[0], e[1], Z(2.16)], ax, [0.36, 0.5, 0.08], true)
      if (D) for (let k = 0; k < 6; k++) { const d: XY = [c[0] + u[0] * (-0.95 + k * 0.38) + o[0] * 0.42, c[1] + u[1] * (-0.95 + k * 0.38) + o[1] * 0.42]; box(pale, [d[0], d[1], Z(2.4)], ax, [0.09, 0.08, 0.1], true) }
    }
    const B: XY[] = [[-48, -14.8], [-45.8, -15.3], [-44.9, -16.4], [-44.9, -17.3], [-46.8, -19.3], [-48.2, -18.6]]
    prism(B, 0, Z(2.2), maroon, null); prism(B, Z(2.2), Z(2.4), pale, null)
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
  mast(shingle, win, [-9.3, -22.3], [5, 40], 0, h(24.5), D, 3.6)

  await writeLod('dur-durham-athletic-park', 'Durham Athletic Park', [
    { part: maroon, material: { ...finish('dap-maroon', 0xa5604f), floodlight: (p, n) => (Math.hypot(p[0] - TC[0], p[1] - TC[1]) < TR + 0.15 && Math.abs(n[2]) < 0.3 ? 0.35 : 0) } },
    { part: blue, material: finish('dap-blue', 0x4f7fb0) },
    { part: pale, material: finish('dap-cream', 0xf0e6cf) },
    { part: roof, material: PALETTE.roof },
    { part: shingle, material: finish('dap-shingle', 0x94664f) },
    { part: win, material: PALETTE.window },
  ], { bearing: 0, osm: 'way/77217039', height: 25 }, D)
}
if (import.meta.main) { await build(false); await build(true) }
