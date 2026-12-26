/**
 * Abenteuerhotel (formerly Hotel Port Royal), Heide Park, Soltau:
 * procedural, CC0-1.0.
 * bun generators/heidepark-abenteuerhotel.ts
 * writes models/heidepark-abenteuerhotel.glb and models/heidepark-abenteuerhotel.detail.glb
 *
 * Built square to the building: +x is its back (toward the park's lagoon),
 * -x the entrance front, +y its north end; the placement turns it by 11.5
 * degrees. The origin is the centroid of the OSM outline. Heights in this
 * file are above the ground at the front, which is G above y = 0 (the lowest
 * terrain under the footprint).
 *
 * A pirate fortress of a hotel, 109 m long: a gate block with a great round
 * arch and a boarded top storey under a hipped roof, two long crenellated
 * wings with paired windows in quoined frames, taller crenellated blocks at
 * the ends, a cross wing at the north-east, and low halls behind.
 *
 * Sources
 * - OpenStreetMap (ODbL), way/28859128: outline, anchor and bearing.
 * - LGLN Niedersachsen, CC BY 4.0, https://ni-lgln-opengeodata.hub.arcgis.com
 *   "LGLN (2017)": DOM1 minus DGM1, 1 m, flown 2017-03-22: every roof height.
 *   "LGLN (2026)": aerial DOP20 of 2026-05-02: roof plan, materials, rooflights.
 * - Photos (Wikimedia Commons), all evidence:
 *   - Oxfordian Kissuth, "Soltau - Heide Park Abenteuerhotel", 2016-02-28,
 *     CC BY-SA 3.0: the front in its present paint. All colours are from it.
 *     https://commons.wikimedia.org/wiki/File:Soltau_-_Heide_Park_Abenteuerhotel.jpg
 *   - Brian Ammon, "Hotel Port Royal Mitte" and "Hotel Port Royal Eingang",
 *     2007-06-27, CC BY-SA 3.0: the front before repainting, for geometry.
 *     https://commons.wikimedia.org/wiki/File:Hotel_Port_Royal_Mitte.JPG
 *     https://commons.wikimedia.org/wiki/File:Hotel_Port_Royal_Eingang.JPG
 *   - YanCoasterman, "Hotel Port Royal", 2012, CC BY-SA 3.0: the arch at
 *     night, its glass lit from the hall behind.
 *     https://commons.wikimedia.org/wiki/File:Hotel_Port_Royal.JPG
 *
 * Measured (LGLN, OSM): the plan; roofs at 17.6 m (wings), 21.3 and 20.6 m
 * (south and north end blocks), 8.2 m (hall), 3.5 m (low hall), battlements
 * 0.9 m higher; gate block 21.7 m at the eaves, 25 m at the peak; the wall
 * projections with tiled tops at 7.8 m; two garden turrets, 12 and 16 m.
 *
 * Measured on the 2016 photo against those: window sizes, rows and pairs,
 * the battlements' rhythm, the arch (a semicircle 7.9 m wide on jambs, its
 * crown at 10.2 m), the red buttresses.
 *
 * Assumed: no photo shows the back or the ends. Their windows repeat the
 * front's rhythm, the gate block is taken as yellow all round, and the walls
 * of the low halls are left plain. The turrets' roofs are read from the
 * aerial alone. The small roof house on the south block is in the 2016 photo
 * and the 2017 heights; the 2026 aerial shows bright sheeting around it.
 *
 * Left out: the forecourt's stone wall, lamps, balloon car and gateway arch,
 * which stand apart from the building; the logo sign hung in the arch, too
 * small to carry its lettering, is a plain red board in the detail model.
 *
 * One brown serves the tiles, the boarding and the soffit (the limit is six
 * materials): a little darker than the roof in the aerial, a little lighter
 * than the weathered boards in the 2016 photo. The plant on the north block is
 * 22 m high in the 2017 data; it is kept at 21.2 m so that it doesn't fill the
 * gaps in the battlements, which hide it from the ground.
 *
 * Night: the windows and the arch's glazing glow, as in the 2012 photo.
 *
 * Doubt: colours are ten years old; only roofs are confirmed for 2026.
 */
import { Part, cross, sub, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k]
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]

const M = {
  white: finish('plaster-white', 0xf0ebe0),
  yellow: finish('plaster-yellow', 0xe2b448),
  red: finish('paint-red', 0xb2514a),
  grey: finish('stone-grey', 0x9a9792),  // quoins, buttresses, flat roofs
  tile: finish('weathered-brown', 0x8f7665),
  window: PALETTE.window,
}
type K = keyof typeof M
const G = 1.2

function build(detail: boolean) {
  const S = Object.fromEntries(Object.keys(M).map((k) => [k, new Part()])) as Record<K, Part>
  const z = (h: number) => (h <= -G ? 0 : h + G)
  const pt = (x: number, y: number, h: number): V3 => [x, y, z(h)]
  const poly = (p: Part, pts: V3[], out: V3) => p.cap(pts, dot(cross(sub(pts[1], pts[0]), sub(pts[2], pts[0])), out) >= 0)
  /** An upright block; `faces` picks sides s, e, n, w, top t and bottom b. */
  const box = (p: Part, x0: number, x1: number, y0: number, y1: number, h0: number, h1: number, faces = 'senwt') => {
    const a = [pt(x0, y0, h0), pt(x1, y0, h0), pt(x1, y1, h0), pt(x0, y1, h0)], b = [pt(x0, y0, h1), pt(x1, y0, h1), pt(x1, y1, h1), pt(x0, y1, h1)]
    ;['s', 'e', 'n', 'w'].forEach((f, i) => { if (faces.includes(f)) p.quad(a[i], a[(i + 1) % 4], b[(i + 1) % 4], b[i]) })
    if (faces.includes('t')) p.cap(b, true)
    if (faces.includes('b')) p.cap(a, false)
  }

  // A wall: its south or west end at (x, y), `d` along it, `n` out of it.
  type Wall = { o: V3; d: V3; n: V3 }
  const west = (x: number): Wall => ({ o: [x, 0, 0], d: [0, 1, 0], n: [-1, 0, 0] })
  const east = (x: number): Wall => ({ o: [x, 0, 0], d: [0, 1, 0], n: [1, 0, 0] })
  const north = (y: number): Wall => ({ o: [0, y, 0], d: [1, 0, 0], n: [0, 1, 0] })
  const south = (y: number): Wall => ({ o: [0, y, 0], d: [1, 0, 0], n: [0, -1, 0] })
  const on = (w: Wall, s: number, h: number, off: number): V3 => add(add(w.o, mul(w.d, s)), add(mul(w.n, off), [0, 0, z(h)]))
  const panel = (p: Part, w: Wall, s: number, h: number, hw: number, hh: number, off: number) =>
    poly(p, [on(w, s - hw, h - hh, off), on(w, s + hw, h - hh, off), on(w, s + hw, h + hh, off), on(w, s - hw, h + hh, off)], w.n)
  /** A slab standing off a wall, without its back. */
  const slab = (p: Part, w: Wall, s: number, h: number, hw: number, hh: number, o0: number, o1: number) => {
    const c = (o: number): V3[] => [on(w, s - hw, h - hh, o), on(w, s + hw, h - hh, o), on(w, s + hw, h + hh, o), on(w, s - hw, h + hh, o)]
    const a = c(o0), b = c(o1), mid = on(w, s, h, (o0 + o1) / 2)
    poly(p, b, w.n)
    for (let i = 0; i < 4; i++) { const q = [a[i], a[(i + 1) % 4], b[(i + 1) % 4], b[i]]; poly(p, q, sub(mul(add(a[i], a[(i + 1) % 4]), 0.5), mid)) }
  }
  /** One window in its quoined frame. */
  const win = (w: Wall, s: number, h: number, frame: K | null, hw = 0.64, hh = 1) => {
    if (!detail) {
      if (frame) panel(S[frame], w, s, h, hw + 0.22, hh + 0.24, 0.03)
      panel(S.window, w, s, h, hw, hh, 0.055)
      return
    }
    const f = frame ?? 'grey', t = 0.2
    slab(S[f], w, s, h, hw + t, hh + t, -0.02, 0.045)
    if (frame) for (const q of [-1, 1]) for (const v of [-0.8, 0, 0.8]) panel(S[f], w, s + q * (hw + t + 0.08), h + v * hh, 0.08, hh * 0.2, 0.045)
    panel(S.window, w, s, h, hw, hh, 0.06)
  }
  const pairs = (w: Wall, centres: number[], rows: number[], frame: K | null) => {
    for (const c of centres) for (const h of rows) for (const q of [-1, 1]) win(w, c + q * 0.97, h, frame)
  }
  const spread = (a: number, b: number, n: number) => Array.from({ length: n }, (_, i) => a + ((b - a) * (i + 0.5)) / n)
  /** Merlons along a wall's top from s0 to s1, the parapet between them. */
  const merlons = (w: Wall, s0: number, s1: number, h: number, colour: K, n = Math.round((s1 - s0) / 1.8)) => {
    const step = (s1 - s0) / n
    for (const s of spread(s0, s1, n)) {
      const a = on(w, s - step * 0.31, 0, 0.12), b = on(w, s + step * 0.31, 0, -0.42)
      const X = [a[0], b[0]].sort((i, j) => i - j), Y = [a[1], b[1]].sort((i, j) => i - j)
      box(S[colour], X[0], X[1], Y[0], Y[1], h - 0.25, h + 0.85, detail ? 'senwb' : 'senwt')
      if (detail) box(S.grey, X[0] - 0.07, X[1] + 0.07, Y[0] - 0.07, Y[1] + 0.07, h + 0.85, h + 0.95, 'senwtb')
    }
  }
  /** A block with a flat roof inside a parapet. */
  const block = (p: Part, x0: number, x1: number, y0: number, y1: number, top: number, faces = 'senw') => {
    box(p, x0, x1, y0, y1, -G, top, faces)
    const t = 0.38, r = top - 0.35
    for (const [a, b, c, d, f] of [[x0, x1, y0, y0 + t, 'n'], [x0, x1, y1 - t, y1, 's'], [x0, x0 + t, y0, y1, 'e'], [x1 - t, x1, y0, y1, 'w']] as [number, number, number, number, string][])
      box(S.white, a, b, c, d, r, top, f + 't')
    box(S.grey, x0 + t, x1 - t, y0 + t, y1 - t, r - 0.1, r, 't')
  }
  /**
   * A battered buttress at the corner `s` of a west, south or north wall.
   * `dir` points into the wall; it reaches `inT` (top) and `inB` (foot) in
   * from the corner, and spreads `out` past it at the foot.
   */
  const buttress = (colour: K, w: Wall, s: number, dir: number, top: number, inT: number, inB: number, out: number) => {
    const at = (d: number, h: number, o: number) => on(w, s + dir * d, h, o)
    const a = [at(-out, -G, 1.1), at(inB, -G, 1.1), at(inT, top, 0.3), at(-0.12, top, 0.3)]
    const b = [at(-out, -G, -0.95), at(inB, -G, -0.1), at(inT, top, -0.1), at(-0.12, top, -0.95)]
    poly(S[colour], a, w.n)
    poly(S[colour], [a[0], b[0], b[3], a[3]], mul(w.d, -dir)); poly(S[colour], [a[1], b[1], b[2], a[2]], mul(w.d, dir))
    poly(S[colour], [a[3], a[2], b[2], b[3]], [0, 0, 1]); poly(S[colour], b, mul(w.n, -1))
    if (detail) { const c = s + dir * (inT - 0.12) / 2, hw = (inT + 0.12) / 2 + 0.08; slab(S.grey, w, c, top + 0.06, hw, 0.08, -0.05, 0.4); poly(S.grey, [on(w, c - hw, top - 0.02, -0.05), on(w, c + hw, top - 0.02, -0.05), on(w, c + hw, top + 0.14, -0.05), on(w, c - hw, top + 0.14, -0.05)], mul(w.n, -1)) }
  }
  /** Quoins up an outside corner, as seen on wall `w` from s inward. */
  const quoins = (colour: K, w: Wall, s: number, dir: number, h0: number, h1: number) => {
    panel(S[colour], w, s + dir * 0.2, (h0 + h1) / 2, 0.2, (h1 - h0) / 2, 0.035)
    if (detail) for (let h = h0 + 0.4; h < h1 - 0.2; h += 1.1) panel(S[colour], w, s + dir * 0.5, h, 0.12, 0.27, 0.035)
  }

  // --------------------------------------------------------- the masses ----
  const WX = -18.9, EX = -1.7                 // the long wings' walls
  const S0 = -60, S1 = -45.4, N0 = 35.3, N1 = 48.1
  const C0 = -15.7, C1 = 3.8, CX = -19.95, CE = 1.9 // the gate block
  const WING = 17.7
  block(S.white, WX, EX, S1, C0, WING, 'ew')
  block(S.white, WX, EX, C1, N0, WING, 'ew')
  block(S.white, -20.1, 2.6, S0, S1, 21.3)
  block(S.white, -20, -1.6, N0, N1, 20.8)
  block(S.white, -1.6, 20.6, 34.8, 45.2, WING, 'sen')
  box(S.white, 14.7, 20.6, 45.2, 46.3, -G, WING, 'enwt')
  // Ducts along the wings' roofs, plant on the north block, the roof house.
  box(S.grey, -11.2, -10, S1, C0, 17.3, 18.1, 'ewt')
  box(S.grey, -11.2, -10, C1, N0, 17.3, 18.1, 'ewt')
  box(S.grey, -15, -3.5, 41.6, 43, 20.4, 21.2)
  box(S.grey, -10.6, -7.6, 36.6, 39, 20.4, 21.2)
  box(S.white, -15.3, -12.9, -47.6, -45.4, 21, 23.6)
  box(S.tile, -15.6, -12.6, -47.9, -45.1, 23.6, 24, 'senwtb')

  // ------------------------------------------------ wings and end blocks ----
  const W = west(WX), E = east(EX), rows = [9.8, 13, 16.1]
  const bayS = Array.from({ length: 7 }, (_, i) => C0 - 1.95 - i * 4.24)
  const bayN = Array.from({ length: 7 }, (_, i) => C1 + 1.95 + i * 4.6)
  for (const list of [bayS, bayN]) { pairs(W, list, rows, 'grey'); pairs(E, list, rows, 'grey') }
  merlons(W, S1, C0 - 0.2, WING, 'red'); merlons(W, C1 + 0.2, N0, WING, 'red')
  merlons(E, S1, C0 - 0.9, WING, 'red'); merlons(E, C1 + 0.9, N0, WING, 'red')
  // Stone bays along the foot of the front, each under a strip of tiles.
  for (const [a, b] of [[-43.2, -37.2], [-33.2, -27.3], [-25.1, -19.4], [7.4, 13.4], [15.8, 22.6], [25.2, 29.2]]) {
    box(S.grey, WX - 1.1, WX, a, b, -G, 7, 'snw')
    const q = [pt(WX - 1.45, a - 0.2, 7), pt(WX - 1.45, b + 0.2, 7), pt(WX, b + 0.2, 7.8), pt(WX, a - 0.2, 7.8)]
    poly(S.tile, q, [-0.4, 0, 1]); poly(S.tile, q.map((p) => add(p, [0, 0, -0.18])), [0, 0, -1])
    poly(S.tile, [q[0], q[1], add(q[1], [0, 0, -0.18]), add(q[0], [0, 0, -0.18])], [-1, 0, 0])
    for (const [i, j, n] of [[0, 3, -1], [1, 2, 1]]) {
      poly(S.tile, [q[i], q[j], add(q[j], [0, 0, -0.18]), add(q[i], [0, 0, -0.18])], [0, n, 0])
      poly(S.grey, [pt(WX - 1.1, n < 0 ? a : b, 7), pt(WX, n < 0 ? a : b, 7), pt(WX, n < 0 ? a : b, 7.62)], [0, n, 0])
    }
    const w = west(WX - 1.1), c = (a + b) / 2
    if (b - a > 5) for (const s of [-1, 1]) win(w, c + s * 1.05, 4.1, null, 0.5, 0.75)
    else win(w, c, 4.1, null, 0.5, 0.75)
  }
  for (const s of [C0 - 1.7, -26.2, -35.2, C1 + 1.7, 14.6, 24]) win(W, s, 4.1, 'grey', 0.5, 0.75)
  // End blocks: five storeys, quoined corners, buttresses to the front.
  const five = [4.5, 8.4, 11.8, 15, 18.2], nfive = [4.5, 8.2, 11.4, 14.6, 17.7]
  const SW = west(-20.1), NW = west(-20), SE = east(2.6), NE = east(-1.6)
  pairs(SW, spread(S0 + 1.3, S1 - 1.3, 3), five, 'grey'); pairs(south(S0), spread(-18, 0.5, 4), five, 'grey')
  pairs(SE, spread(S0 + 1.3, S1 - 1.3, 3), five, 'grey')
  pairs(NW, spread(N0 + 1.6, N1 - 1.6, 2), nfive, 'grey'); pairs(north(N1), spread(-18, -3.6, 3), nfive, 'grey')
  pairs(north(45.2), spread(-0.8, 14.2, 3), [4.5, ...rows], 'grey'); pairs(north(46.3), [17.65], [4.5, ...rows], 'grey')
  pairs(east(20.6), spread(35.4, 45.6, 2), [4.5, ...rows], 'grey'); pairs(south(34.8), spread(-1, 20, 4), [11.4, 15.2], 'grey')
  for (const [w, a, b, h] of [[SW, S0, S1, 21.3], [SE, S0, S1, 21.3], [south(S0), -20.1, 2.6, 21.3], [north(S1), -20.1, 2.6, 21.3],
    [NW, N0, N1, 20.8], [NE, N0, N1, 20.8], [north(N1), -20, -1.6, 20.8], [south(N0), -20, -1.6, 20.8],
    [north(45.2), -1.4, 14.5, WING], [north(46.3), 14.7, 20.6, WING], [east(20.6), 34.8, 46.3, WING], [south(34.8), -1.4, 20.6, WING]] as [Wall, number, number, number][])
    merlons(w, a, b, h, 'grey')
  for (const [w, a, b, h] of [[SW, S0, S1, 21], [south(S0), -20.1, 2.6, 21], [SE, S0, S1, 21], [NW, N0, N1, 20.5], [north(N1), -20, -1.6, 20.5]] as [Wall, number, number, number][]) {
    quoins('grey', w, a, 1, -G, h); quoins('grey', w, b, -1, -G, h)
  }
  for (const [w, s, d] of [[SW, S0, 1], [SW, S1, -1], [NW, N0, 1], [NW, N1, -1], [south(S0), -20.1, 1], [south(S0), 2.6, -1], [north(N1), -20, 1], [north(N1), -1.6, -1]] as [Wall, number, number][])
    buttress('grey', w, s, d, 11.3, 0.95, 1.35, 0.85)
  for (const [s, d] of [[14.7, 1], [20.6, -1]]) buttress('grey', north(46.3), s, d, 11.3, 0.6, 0.85, 0.85)

  // --------------------------------------------------------- gate block ----
  const mid = (C0 + C1) / 2, EAVE = 21.7, BOARD = 18.4
  const F = west(CX), AR = 3.95, SPRING = 6.25
  // The front has a hole for the arch: the wall is drawn round it.
  box(S.yellow, CX, CE, C0, C1, -G, BOARD, 'sen')
  const seg = detail ? 24 : 12
  const jamb = (h: number) => AR + 0.18 * Math.max(0, (SPRING - h) / (SPRING + G)) // the jambs splay a little
  const arc = (r: number, i: number): [number, number] => { const a = (i / seg) * Math.PI; return [mid + r * Math.cos(a), SPRING + r * Math.sin(a)] }
  const inner: [number, number][] = [[mid + jamb(-G), -G], ...Array.from({ length: seg + 1 }, (_, i) => arc(AR, i)), [mid - jamb(-G), -G]]
  const outer: [number, number][] = [[mid + jamb(-G) + 0.8, -G], ...Array.from({ length: seg + 1 }, (_, i) => arc(AR + 0.75, i)), [mid - jamb(-G) - 0.8, -G]]
  const HALF = (C1 - C0) / 2
  // Yellow from the arch out to a box edge, then the plain wall above.
  for (let i = 0; i + 1 < inner.length; i++) {
    const e = ([s, h]: [number, number]): [number, number] => {
      if (h <= SPRING + 1e-6) return [mid + Math.sign(s - mid) * HALF, h]
      const k = Math.min(HALF / Math.max(1e-6, Math.abs(s - mid)), (BOARD - SPRING) / (h - SPRING))
      return [mid + (s - mid) * k, SPRING + (h - SPRING) * k]
    }
    const a = e(inner[i]), b = e(inner[i + 1]), pts = [on(F, ...inner[i], 0), on(F, ...a, 0), on(F, ...b, 0), on(F, ...inner[i + 1], 0)]
    poly(S.yellow, pts, F.n)
    const corner = Math.abs(a[0] - mid) > HALF - 1e-6 && Math.abs(b[1] - BOARD) < 1e-6 && Math.abs(a[1] - BOARD) > 1e-6 ? [mid + HALF, BOARD]
      : Math.abs(b[0] - mid) > HALF - 1e-6 && Math.abs(a[1] - BOARD) < 1e-6 && Math.abs(b[1] - BOARD) > 1e-6 ? [mid - HALF, BOARD] : null
    if (corner) poly(S.yellow, [on(F, ...a, 0), on(F, corner[0], corner[1], 0), on(F, ...b, 0)], F.n)
    // The red surround, its reveal, and the glass behind.
    const p0 = inner[i], p1 = inner[i + 1], q0 = outer[i], q1 = outer[i + 1], cen: [number, number] = [mid, 4]
    poly(S.red, [on(F, ...p0, 0.18), on(F, ...q0, 0.18), on(F, ...q1, 0.18), on(F, ...p1, 0.18)], F.n)
    poly(S.red, [on(F, ...q0, 0), on(F, ...q1, 0), on(F, ...q1, 0.18), on(F, ...q0, 0.18)], sub(on(F, ...q0, 0), on(F, ...cen, 0)))
    poly(S.red, [on(F, ...p0, -0.8), on(F, ...p1, -0.8), on(F, ...p1, 0.18), on(F, ...p0, 0.18)], sub(on(F, ...cen, 0), on(F, ...p0, 0)))
  }
  const chord = (h: number) => (h <= SPRING ? jamb(h) : Math.sqrt(Math.max(0, AR * AR - (h - SPRING) ** 2)))
  const TYMP = 8.9
  const fill = (p: Part, h0: number, h1: number, n: number, off: number) => {
    for (let i = 0; i < n; i++) {
      const a = h0 + ((h1 - h0) * i) / n, b = h0 + ((h1 - h0) * (i + 1)) / n
      poly(p, [on(F, mid - chord(a), a, off), on(F, mid + chord(a), a, off), on(F, mid + chord(b) + 1e-4, b, off), on(F, mid - chord(b) - 1e-4, b, off)], F.n)
    }
  }
  fill(S.window, -G, SPRING, 1, -0.7); fill(S.window, SPRING, TYMP, detail ? 8 : 3, -0.7)
  fill(S.grey, TYMP, SPRING + AR, detail ? 8 : 3, -0.45)
  slab(S.grey, F, mid, TYMP, chord(TYMP), 0.09, -0.7, -0.4)
  // The portcullis over the glazing and the doors' frame under it.
  const gridV = detail ? 11 : 3, gt = detail ? 0.045 : 0.1
  for (let i = 1; i <= gridV; i++) {
    const s = -AR + (2 * AR * i) / (gridV + 1), top = Math.min(TYMP, SPRING + Math.sqrt(AR * AR - s * s))
    slab(S.grey, F, mid + s, (top + 3.6) / 2, gt, (top - 3.6) / 2, -0.7, -0.5)
  }
  for (const h of detail ? [4.1, 4.9, 5.7, 6.5, 7.3, 8.1] : [5, 7]) slab(S.grey, F, mid, h, chord(h), gt, -0.7, -0.52)
  slab(S.grey, F, mid, 2.6, chord(2.6), 0.1, -0.7, -0.5)
  for (const s of detail ? [-1.5, 0, 1.5] : [-1.5, 1.5]) slab(S.grey, F, mid + s, 0.95, 0.07, 1.65, -0.7, -0.5)
  if (detail) {
    slab(S.red, F, mid, 5.6, 1.5, 0.5, -0.45, -0.3) // the hanging sign's board
    for (const q of [-1, 1]) { // the drawbridge chains and their bosses
      slab(S.grey, F, mid + q * 5.25, 8.4, 0.22, 0.22, 0, 0.25)
      const a = on(F, mid + q * 5.25, 8.4, 0.2), b = on(F, mid + q * 5.9, 0.2, 2.2), t = 0.06
      for (const [e, f] of [[[t, 0, 0], [0, 0, t]], [[0, t, 0], [0, 0, t]]] as [V3, V3][]) for (const s of [1, -1])
        poly(S.grey, [add(a, e), add(a, mul(e, -1)), add(b, mul(e, -1)), add(b, e)], mul(cross(sub(b, a), e), s))
    }
  }
  // Windows, quoins and the big red buttresses.
  for (const s of [-8.15, -6.1, -3.45, -1.4, 1.4, 3.45, 6.1, 8.15]) {
    for (const h of [13.2, 16.4]) win(F, mid + s, h, 'red')
    if (Math.abs(s) > 5) { win(F, mid + s, 10, 'red'); win(F, mid + s, 3.6, 'red', 0.4, 0.65) }
  }
  quoins('red', F, C0, 1, -G, BOARD); quoins('red', F, C1, -1, -G, BOARD)
  buttress('red', F, C0, 1, 11.4, 0.4, 0.55, 0.85); buttress('red', F, C1, -1, 11.4, 0.4, 0.55, 0.85)
  pairs(east(CE), spread(C0 + 0.5, C1 - 0.5, 4), [13.2, 16.4], 'red')
  // The boarded storey, a hand proud of the plaster.
  const o = 0.12
  box(S.tile, CX - o, CE + o, C0 - o, C1 + o, BOARD, EAVE, 'senwb')
  for (const w of [west(CX - o), east(CE + o)]) for (const s of [-8.15, -6.1, -3.45, -1.4, 1.4, 3.45, 6.1, 8.15]) win(w, mid + s, 20.15, null)
  if (detail) for (const [w, a, b] of [[west(CX - o), C0, C1], [south(C0 - o), CX, CE], [north(C1 + o), CX, CE], [east(CE + o), C0, C1]] as [Wall, number, number][]) {
    const n = Math.round((b - a) / 0.75) // boards' battens, above and below the windows
    for (const s of spread(a, b, n)) { slab(S.tile, w, s, 18.72, 0.05, 0.3, 0, 0.07); slab(S.tile, w, s, 21.45, 0.05, 0.24, 0, 0.07) }
  }
  // Hipped roof, its eaves well out.
  const e = [pt(-21.6, -17.2, EAVE), pt(3.4, -17.2, EAVE), pt(3.4, 5.3, EAVE), pt(-21.6, 5.3, EAVE)], up: V3 = [0, 0, 0.3]
  const ra = pt(-10.3, mid, 25.1), rb = pt(-7.9, mid, 25.1), t = e.map((p) => add(p, up))
  S.tile.loft([e, t]); S.tile.cap(e, false)
  poly(S.tile, [t[0], t[1], rb, ra], [0, -1, 1]); poly(S.tile, [t[2], t[3], ra, rb], [0, 1, 1]); poly(S.tile, [t[1], t[2], rb], [1, 0, 1]); poly(S.tile, [t[3], t[0], ra], [-1, 0, 1])
  // Flagpole.
  const pole = (r: number, h0: number, h1: number) => box(S.grey, -9.1 - r, -9.1 + r, mid - r, mid + r, h0, h1)
  if (detail) pole(0.07, 25, 29)
  if (detail) { const f = [pt(-9.1, mid + 0.05, 28.9), pt(-9.1, mid + 0.75, 28.7), pt(-9.1, mid + 0.75, 26.4), pt(-9.1, mid + 0.05, 26.6)]; poly(S.white, f, [1, 0, 0]); poly(S.white, f, [-1, 0, 0]) }
  if (detail) for (const [a, b] of [[t[0], ra], [t[1], rb], [t[2], rb], [t[3], ra], [ra, rb]] as [V3, V3][]) { // ridge tiles
    const d = sub(b, a), s = mul(cross(d, [0, 0, 1]), 0.14 / Math.hypot(d[0], d[1])), h: V3 = [0, 0, 0.14]
    poly(S.tile, [sub(a, s), sub(b, s), add(b, h), add(a, h)], add(mul(s, -1), h)); poly(S.tile, [add(a, s), add(b, s), add(b, h), add(a, h)], add(s, h))
  }

  // ---------------------------------------------- the halls at the back ----
  // Plan of the tall hall, counter-clockwise, from the OSM outline.
  const hall: [number, number][] = [[1.8, -15.8], [8, -15.8], [8.6, -12.7], [12.2, -12.7], [12.2, -7.5], [14.5, -7.5], [14.5, -2], [9.2, -2], [9.2, 4.1], [18, 4.1], [18, 8.8], [22.8, 14.4], [28.2, 14.6], [32.3, 21.1], [36.4, 21.1], [36.4, 34.8], [-1.7, 34.8], [-1.7, 3.8], [1.8, 3.8]]
  const HALL = 8.7, n = hall.length
  for (let i = 0; i < n; i++) {
    if (i >= 15) continue // against the taller wings
    const a = hall[i], b = hall[i + 1], d: V3 = [b[0] - a[0], b[1] - a[1], 0], l = Math.hypot(d[0], d[1]), nn: V3 = [d[1] / l, -d[0] / l, 0], k = 0.4
    const q = (p: [number, number], h: number, off = 0): V3 => add(pt(p[0], p[1], h), mul(nn, off))
    poly(S.white, [q(a, -G), q(b, -G), q(b, HALL), q(a, HALL)], nn)
    // Behind an inner corner the parapet runs on by its own thickness.
    const past = (j: number) => { const [p, c, e] = [hall[(j + n - 1) % n], hall[j % n], hall[(j + 1) % n]]; return (c[0] - p[0]) * (e[1] - c[1]) - (c[1] - p[1]) * (e[0] - c[0]) < 0 ? k / l : 0 }
    const a1: [number, number] = [a[0] - d[0] * past(i), a[1] - d[1] * past(i)], b1: [number, number] = [b[0] + d[0] * past(i + 1), b[1] + d[1] * past(i + 1)]
    poly(S.white, [q(a1, HALL - 0.6, -k), q(b1, HALL - 0.6, -k), q(b1, HALL, -k), q(a1, HALL, -k)], mul(nn, -1))
    poly(S.white, [q(a1, HALL), q(b1, HALL), q(b1, HALL, -k), q(a1, HALL, -k)], [0, 0, 1])
    for (const [e, on, s] of [[a1, past(i), -1], [b1, past(i + 1), 1]] as const) if (on) poly(S.white, [q(e, HALL - 0.6), q(e, HALL), q(e, HALL, -k), q(e, HALL - 0.6, -k)], mul(d, s))
  }
  poly(S.white, [pt(20.6, 34.8, -G), pt(36.4, 34.8, -G), pt(36.4, 34.8, HALL), pt(20.6, 34.8, HALL)], [0, 1, 0])
  box(S.white, 20.6, 36.4, 34.4, 34.8, HALL - 0.6, HALL, 'stw')
  for (const q of [ // the roof, in convex pieces
    [[1.8, -15.8], [8, -15.8], [8.6, -12.7], [8.6, 4.1], [1.8, 4.1]], [[8.6, -12.7], [12.2, -12.7], [12.2, -2], [8.6, -2]], [[8.6, -2], [9.2, -2], [9.2, 4.1], [8.6, 4.1]], [[12.2, -7.5], [14.5, -7.5], [14.5, -2], [12.2, -2]],
    [[-1.7, 3.8], [18, 3.8], [18, 8.8], [22.8, 14.4], [22.8, 34.7], [-1.7, 34.7]], [[22.8, 14.4], [28.2, 14.6], [32.3, 21.1], [32.3, 34.7], [22.8, 34.7]], [[32.3, 21.1], [36.4, 21.1], [36.4, 34.7], [32.3, 34.7]],
  ] as [number, number][][]) poly(S.grey, q.map(([x, y]) => pt(x, y, 8.15)), [0, 0, 1])
  // Rooflights: square kerbs with a glazed top.
  for (const [x, y] of [[4.5, 14.3], [4.5, 23.3], [8.9, 28], [9, 18.9], [13.4, 23.4], [12.8, 15], [17.2, 19.6], [17.9, 28]]) {
    box(S.white, x - 1, x + 1, y - 1, y + 1, 8.1, 8.9)
    poly(S.window, [[-0.6, -0.6], [0.6, -0.6], [0.6, 0.6], [-0.6, 0.6]].map(([i, j]) => add(pt(x + i, y + j, 8.9), [0, 0, 0.04])), [0, 0, 1])
  }
  // The tiled lean-to behind the south wing, the low hall and its link.
  poly(S.tile, [pt(2.5, S1, 7.8), pt(2.5, -15.8, 7.8), pt(EX, -15.8, 8.7), pt(EX, S1, 8.7)], [0.2, 0, 1])
  box(S.white, EX, 2.4, S1, -15.8, -G, 7.8, 'e')
  const low: [number, number][] = [[2.4, -43.7], [9.8, -43.7], [9.8, -35.4], [12.8, -34.3], [12.8, -24.2], [15.5, -24.2], [15.5, -15.8], [2.4, -15.8]]
  const link: [number, number][] = [[8.4, -15.6], [12.2, -19.6], [16.8, -19.6], [17.6, -18.5], [17.7, -12.7], [8.4, -12.7]]
  for (const [ring, h, sides] of [[low, 3.9, 6], [link, 5.1, 5]] as [[number, number][], number, number][]) {
    for (let i = 0; i < sides; i++) {
      const a = ring[i], b = ring[(i + 1) % ring.length]
      S.white.quad(pt(a[0], a[1], -G), pt(b[0], b[1], -G), pt(b[0], b[1], h), pt(a[0], a[1], h))
    }
  }
  for (const q of [[[2.4, -43.7], [9.8, -43.7], [9.8, -15.8], [2.4, -15.8]], [[9.8, -35.4], [12.8, -34.3], [12.8, -15.8], [9.8, -15.8]], [[12.8, -24.2], [15.5, -24.2], [15.5, -15.8], [12.8, -15.8]]]) poly(S.grey, q.map(([x, y]) => pt(x, y, 3.9)), [0, 0, 1])
  poly(S.grey, link.map(([x, y]) => pt(x, y, 5.1)), [0, 0, 1])
  // Two garden turrets: a slim one with a cone, a stout one with battlements.
  const turret = (x: number, y: number, r: number, h: number, cone: number) => {
    const k = detail ? 16 : 8, at = (i: number, rr: number, hh: number) => pt(x + rr * Math.cos((i / k) * Math.PI * 2), y + rr * Math.sin((i / k) * Math.PI * 2), hh)
    for (let i = 0; i < k; i++) {
      const ns = [i, i + 1].map((j): V3 => [Math.cos((j / k) * Math.PI * 2), Math.sin((j / k) * Math.PI * 2), 0])
      S.white.tri(at(i, r, -G), at(i + 1, r, -G), at(i + 1, r, h), undefined, undefined, undefined, [ns[0], ns[1], ns[1]])
      S.white.tri(at(i, r, -G), at(i + 1, r, h), at(i, r, h), undefined, undefined, undefined, [ns[0], ns[1], ns[0]])
      if (cone) { S.grey.tri(at(i, r + 0.3, h), at(i + 1, r + 0.3, h), pt(x, y, h + cone)); S.grey.tri(at(i + 1, r + 0.3, h), at(i, r + 0.3, h), pt(x, y, h)) }
      else {
        S.grey.tri(at(i, r, h), at(i + 1, r, h), pt(x, y, h))
        if (i % 2 === 0) { const a = [at(i, r + 0.1, h - 0.2), at(i + 1, r + 0.1, h - 0.2), at(i + 1, r - 0.35, h - 0.2), at(i, r - 0.35, h - 0.2)], b = a.map((p) => add(p, [0, 0, 1])); S.grey.loft([a, b]); S.grey.cap(b, true) }
      }
    }
  }
  turret(28.9, 13, 1.5, 12.5, 3)
  turret(19.2, 2.4, 2.1, 11, 0)

  return (Object.keys(M) as K[]).map((k) => ({ part: S[k], material: M[k] }))
}

if (import.meta.main)
  for (const [detail, file, tris, bytes] of [[false, 'heidepark-abenteuerhotel', 6500, 250_000], [true, 'heidepark-abenteuerhotel.detail', 40_000, 1_500_000]] as const) {
    const parts = build(detail)
    const n = parts.reduce((s, { part }) => s + part.triangles, 0)
    const glb = writeGlb('Abenteuerhotel', parts, {
      license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 11.5, elevation: 0, height: 25.1 + G,
    })
    console.log(file, n, 'triangles', glb.length, 'bytes', parts.map((p) => p.part.triangles).join(' '))
    if (n > tris || glb.length > bytes) throw new Error('over budget')
    await Bun.write(new URL(`../models/${file}.glb`, import.meta.url).pathname, glb)
  }
