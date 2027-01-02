/**
 * Cascade Saloon (Christman Building), 408-410 South Elm Street, Greensboro,
 * North Carolina. Built 1895-96, architect unknown; restored in 2018 by
 * Tise-Kiester Architects. Original procedural geometry, CC0-1.0.
 *
 *   bun generators/gso-cascade-saloon.ts
 *
 * Writes the low and the detail model. Frame: x along the south wall (bearing
 * 341.7), metres about the middle of OSM way/207908106. The front follows Elm
 * Street, 20 degrees off square, so the north side is 4.6 m longer. y = 0 is
 * the pavement before the front.
 *
 * PLAN: OSM, which agrees with NC OneMap orthophotos of 2012 to now within 0.4 m.
 * HEIGHTS (no lidar covers Greensboro; none published): a camera fit of three
 *   photos solved together with the OSM outline, residuals mostly under 4 px of
 *   1920. Above the foot of the south-east corner: steps of the side wall 9.3,
 *   10.15, 11.0, 11.85 and 12.9, stone courses 4.8, 7.2, 8.5 and 10.5, cornice
 *   13.35, raised blocks 13.95; each +/- 0.15. 0.25 is added for the lower
 *   pavement at the front (ESTIMATED, +/- 0.2). Check: the shop door is 2.05 m.
 * ROOF: slopes evenly from front to back behind the stepped walls, read from the
 *   saw-toothed shadows in the orthophotos; equipment deck and four hatches from
 *   the same, their heights ESTIMATED.
 * UNSEEN: the north and west walls. The north wall's shadow is stepped too, so it
 *   repeats the south steps; both are plain brick.
 * ESTIMATED: depth of the cornice (0.35) and of the shopfronts (0.45), from the parallax.
 * LEFT OUT: meters, pipes, vents and bins on the south wall, the FDC plate, the
 *   ramp's railing, the historical marker, street lamps and signs.
 *
 * LETTERING beyond STYLE.md's "Famous signs", at the user's wish: the painted
 *   WHOLE CASCADE and DRYGOODS SALOON and the CHRISTMAN board, traced from
 *   photos rectified through their solved cameras.
 * COLOUR: the low model has six materials: it draws granite and the painted
 *   cornice in one pale stone colour. The detail model keeps them apart.
 * METAL: none; cornice, coping and shopfronts are painted.
 * NIGHT: windows only. No night photo shows the board lit.
 *
 * PHOTOS (evidence), https://commons.wikimedia.org/wiki/File:...
 *   Warren LeMay, CC0 (11 Oct 2019):
 *     Whole_Cascade_Building,_Southside,_Greensboro,_NC_(...).jpg:
 *     48987526883, 48988084261, 48988084806
 * Aerials: NC OneMap, terms: free and unrestricted use.
 * FACTS: National Register nomination GF0042; wellcraftednc.com (1895-96);
 *   tisekiester.com (granite sills and lintels, replicated cornices).
 */
import { Kit, type Hole, type Wall, type XY } from './dur-hill-building'
import { plate, sans } from './gso-woolworth'
import { strokes, type Pt } from './lettering'
import type { V3 } from './mesh'
import { PALETTE, finish } from './palette'

/** A segmental head: an arc over [a, b] springing from z and rising by `rise`, its foot lapping the opening below. */
export const segment = (a: number, b: number, z: number, rise: number, n: number): Pt[] => {
  const w = (b - a) / 2, r = (w * w + rise * rise) / (2 * rise), t = Math.asin(w / r)
  return [[a, z - 0.06], [b, z - 0.06], ...Array.from({ length: n + 1 }, (_, i): Pt => { const q = t - (2 * t * i) / n; return [(a + b) / 2 + r * Math.sin(q), z + rise - r + r * Math.cos(q)] })]
}
/** Sashes on glass at depth d: a frame, the meeting rail, and a glazing bar if asked for. */
export function sash(w: Wall, s: number, half: number, z0: number, z1: number, d: number, frame: string, rail: string, t = 0.08, bar = false) {
  for (const [a, b, c, e] of [[s - half, s - half + t, z0, z1], [s + half - t, s + half, z0, z1], [s - half + t, s + half - t, z1 - t, z1], [s - half + t, s + half - t, z0, z0 + t]]) w.rect(frame, a, b, c, e, d + 0.03)
  const m = (z0 + z1) / 2
  w.rect(rail, s - half + t, s + half - t, m - 0.03, m + 0.03, d + 0.03)
  if (bar) w.rect(rail, s - 0.015, s + 0.015, z0 + t, z1 - t, d + 0.02)
}

const SW: XY = [-14.42, -6.85], SE: XY = [13.62, -6.84], NE: XY = [18.17, 5.61], NW: XY = [-14.46, 5.6]
/** The front pavement lies this far under the foot of the south wall, where the heights below are measured from. */
const G = 0.25, Z = (z: number) => z + G
const STEPS: [number, number][] = [[0, 9.3], [6.12, 10.15], [11.8, 11.0], [17.4, 11.85], [22.85, 12.9]]
/** Along the front: the traced photo's metres to the wall's own. */
const F = (s: number) => (s - 0.35) * 1.023 + 0.2

// ---- Painted letters: slab-serif strokes, thick and thin, in boxes measured on the wall
/** A stroke along p of width w, or a face between an outer and an inner edge. */
type Stroke = { p: Pt[]; w: number; inner?: Pt[] }
function slab(c: string, x0: number, x1: number, y0: number, y1: number, T: number, t: number, n: number, serifs = true): Stroke[] {
  const o: Stroke[] = [], W = x1 - x0, H = y1 - y0, thick = (...p: Pt[]) => o.push({ p, w: T }), thin = (...p: Pt[]) => o.push({ p, w: t })
  const l = x0 + T / 2, r = x1 - T / 2, b = y0 + t / 2, u = y1 - t / 2, m = (y0 + y1) / 2, e = T * 0.55
  const serif = (x: number, y: number, k = T * 1.05) => serifs && thin([x - k, y], [x + k, y])
  const stem = (x: number) => { thick([x, y0], [x, y1]); serif(x, b); serif(x, u) }
  /** An arc of the letter's oval, heavy at the sides and light at top and bottom, as one ring without gaps. */
  const oval = (a0: number, a1: number, k: number, cx = (x0 + x1) / 2, rx = W / 2) => {
    const edge = (dx: number, dy: number) => Array.from({ length: k + 1 }, (_, i): Pt => {
      const a = ((a0 + ((a1 - a0) * i) / k) * Math.PI) / 180, C = Math.cos(a), S = Math.sin(a)
      return [cx + (rx - dx) * Math.sign(C) * Math.abs(C) ** 0.8, m + (H / 2 - dy) * Math.sign(S) * Math.abs(S) ** 0.8]
    })
    o.push({ p: edge(0, 0), w: T, inner: edge(T, t) })
  }
  switch (c) {
    case 'W': { const q = W / 4.6; thick([x0 + q * 0.6, u], [x0 + q * 1.5, y0]); thin([x0 + q * 1.5, y0], [x0 + W / 2, y1 - H * 0.12]); thick([x0 + W / 2, y1 - H * 0.12], [x1 - q * 1.5, y0]); thin([x1 - q * 1.5, y0], [x1 - q * 0.6, u]); serif(x0 + q * 0.6, u); serif(x1 - q * 0.6, u); break }
    case 'H': stem(l + e); stem(r - e); thin([l + e, m], [r - e, m]); break
    case 'O': oval(0, 360, n); break
    case 'L': stem(l + e); thin([l + e, b], [x1, b]); thin([x1 - t / 2, b], [x1 - t / 2, y0 + H * 0.3]); break
    case 'E': stem(l + e); for (const y of [b, u]) thin([l + e, y], [x1, y]); thin([l + e, m], [x1 - W * 0.25, m]); thin([x1 - t / 2, b], [x1 - t / 2, y0 + H * 0.3]); thin([x1 - t / 2, u], [x1 - t / 2, y1 - H * 0.28]); break
    case 'C': oval(38, 322, n); break
    case 'G': oval(42, 318, n); thick([r, y0 + H * 0.12], [r, m]); thin([x1 - W * 0.45, m], [x1, m]); break
    case 'A': { const a = (x0 + x1) / 2; thin([a, y1], [x0 + e, b]); thick([a, y1], [r - e * 0.5, b]); thin([x0 + W * 0.27, y0 + H * 0.34], [x1 - W * 0.27, y0 + H * 0.34]); serif(x0 + e, b, T * 0.8); serif(r - e * 0.5, b, T * 0.8); break }
    case 'S': o.push({ p: [[x1 - W * 0.08, y1 - H * 0.22], [x1 - W * 0.28, u], [x0 + W * 0.3, u], [x0 + T * 0.5, y1 - H * 0.2], [x0 + W * 0.22, m + H * 0.09], [x1 - W * 0.22, m - H * 0.09], [x1 - T * 0.5, y0 + H * 0.2], [x1 - W * 0.3, b], [x0 + W * 0.28, b], [x0 + W * 0.06, y0 + H * 0.2]], w: (T + t) / 2 }); break
    case 'D': stem(l + e); thin([l, u], [x1 - W * 0.4, u]); thin([l, b], [x1 - W * 0.4, b]); o.push({ p: [[x1 - W * 0.42, u], [r, y1 - H * 0.26], [r, y0 + H * 0.26], [x1 - W * 0.42, b]], w: T }); break
    case 'R': stem(l + e); thin([l, u], [x1 - W * 0.4, u]); thin([l + e, m], [x1 - W * 0.4, m]); o.push({ p: [[x1 - W * 0.42, u], [r - W * 0.05, y1 - H * 0.16], [r - W * 0.05, m + H * 0.13], [x1 - W * 0.42, m]], w: T }); thick([x1 - W * 0.42, m], [r - W * 0.04, b]); serif(r - W * 0.02, b, T * 0.7); break
    case 'Y': { const a = (x0 + x1) / 2; thick([x0 + W * 0.2, u], [a, m]); thin([x1 - W * 0.17, u], [a, m]); thick([a, m], [a, y0]); serif(x0 + W * 0.2, u); serif(x1 - W * 0.17, u); serif(a, b); break }
    case 'N': thick([x0 + W * 0.13, b], [x0 + W * 0.13, u], [x1 - W * 0.13, b], [x1 - W * 0.13, u]); serif(x0 + W * 0.13, b, W * 0.12); serif(x0 + W * 0.1, u, W * 0.12); serif(x1 - W * 0.13, u, W * 0.12); break
  }
  return o
}
/** letter, left, right, foot, head; as measured on the rectified photo. */
const WORDS: { T: number; t: number; g: [string, number, number, number, number][] }[] = [
  { T: 0.17, t: 0.075, g: [['W', 1.15, 2.07, 10.76, 11.19], ['H', 2.27, 3.37, 10.75, 11.18], ['O', 3.52, 4.5, 10.74, 11.18], ['L', 4.72, 5.3, 10.74, 11.16], ['E', 5.5, 6.1, 10.74, 11.15]] },
  { T: 0.13, t: 0.07, g: [['C', 7.2, 8.02, 10.75, 11.12], ['A', 8.12, 8.7, 10.76, 11.09], ['S', 8.84, 9.44, 10.72, 11.12], ['C', 9.54, 10.24, 10.73, 11.11], ['A', 10.33, 10.9, 10.73, 11.08], ['D', 10.95, 11.53, 10.72, 11.1], ['E', 11.6, 12.2, 10.72, 11.08]] },
  { T: 0.12, t: 0.07, g: [['D', 0.97, 1.44, 7.61, 8.2], ['R', 1.6, 2.13, 7.6, 8.2], ['Y', 2.2, 2.85, 7.59, 8.19], ['G', 3.0, 3.43, 7.59, 8.21], ['O', 3.57, 4.07, 7.58, 8.2], ['O', 4.19, 4.7, 7.57, 8.2], ['D', 4.75, 5.3, 7.58, 8.2], ['S', 5.4, 5.9, 7.58, 8.2]] },
  { T: 0.055, t: 0.045, g: [['S', 7.34, 7.98, 7.56, 8.2], ['A', 8.03, 8.8, 7.56, 8.19], ['L', 8.9, 9.53, 7.55, 8.19], ['O', 9.72, 10.38, 7.5, 8.17], ['O', 10.55, 11.33, 7.5, 8.18], ['N', 11.42, 12.25, 7.53, 8.16]] },
]
/** CHRISTMAN, outlines traced off the rectified board: 220 px to the metre from its photo's corner. */
const board = (s: string): Pt[] => s.split(' ').map((q) => { const [x, y] = q.split(',').map(Number); return [17.1 + x / 220, 10.1 - y / 220] })
const CHRISTMAN = [
  '253,55 268,48 385,48 370,92 305,92 305,165 385,165 376,200 268,200 253,186',
  '403,84 413,48 457,48 457,108 492,108 492,48 535,48 548,60 548,201 498,201 498,150 460,150 460,201 408,201 408,84',
  '572,62 585,48 705,48 720,62 720,112 695,130 728,202 675,202 645,142 632,142 632,202 580,202 580,84',
  '735,84 748,50 805,50 805,202 748,202 748,84',
  '820,62 835,50 965,50 950,92 870,92 870,118 950,120 962,132 962,190 950,203 815,203 835,165 905,165 905,154 835,152 820,140',
  '968,92 980,51 1112,51 1098,94 1068,94 1068,204 1012,204 1012,92',
  '1113,86 1122,51 1340,51 1354,66 1354,207 1300,207 1300,92 1275,92 1275,206 1212,206 1212,92 1180,92 1180,205 1125,205 1125,86',
  '1380,92 1395,52 1470,52 1528,208 1478,208 1467,180 1422,180 1412,207 1362,207 1397,92',
  '1527,92 1540,52 1665,52 1682,68 1682,208 1628,208 1628,92 1597,92 1597,208 1540,208 1540,92',
].map(board)
/** The eyes of the R and the A, laid on the letters in the board's white. */
const EYES = ['632,84 666,84 666,108 632,108', '1437,92 1456,146 1421,146'].map(board)

function build(detail: boolean) {
  const low = { brick: finish('red-brick', 0xa3604f), pink: finish('painted-brick', 0xbd7a6e), stone: finish('pale-granite', 0xddd6c6), slate: finish('blue-grey-paint', 0x526475), window: { ...PALETTE.window, color: 0x7f97aa }, white: finish('white-paint', 0xe4e6e6) }
  const k = new Kit(detail ? { ...low, stucco: finish('painted-stucco', 0xb27066), cream: finish('cream-paint', 0xe9dfc4), iron: finish('black-iron', 0x4a4f57), logo: finish('sign-tan', 0xb39488), roof: finish('white-roof', 0xe9e9e4) } : low, 'brick', detail)
  if (!detail) Object.assign(k.parts, { stucco: k.parts.pink, cream: k.parts.stone, iron: k.parts.slate, logo: k.parts.pink, roof: k.parts.white })
  const P = k.parts, south = k.wall(SW, SE), front = k.wall(SE, NE), north = k.wall(NE, NW), west = k.wall(NW, SW), L = front.L, n = detail ? 5 : 3

  // ---- Front: three brick piers with the storeys set a little back between them
  const PIERS: [number, number][] = [[0, 0.58], [6.4, 6.96], [12.72, L]], FIELDS: [number, number][] = [[0.58, 6.4], [6.96, 12.72]], back = 0.1
  const HEAD = Z(12.75), SHOP = 4.0
  for (const [a, b] of PIERS) {
    front.rect('brick', a, b, SHOP, HEAD)
    if (a > 0) front.cross('brick', a, SHOP, HEAD, -back, 0, false)
    if (b < L) front.cross('brick', b, SHOP, HEAD, -back, 0, true)
  }
  const field = front.out(-back), WIN = [1.55, 3.5, 5.45, 7.85, 9.8, 11.75]
  FIELDS.forEach(([a, b], i) => {
    const holes = WIN.slice(i * 3, i * 3 + 3).flatMap((s) => [[4.92, 7.1], [8.62, 10.4]].map(([z0, z1]): Hole => ({ s, w: 1.1, z0: Z(z0), z1: Z(z1), depth: 0.14, sheet: 'window' })))
    field.face(a, b, SHOP, HEAD, holes)
    if (detail) for (const h of holes) sash(field, h.s, 0.55, h.z0, h.z1, -0.14, 'slate', 'white', 0.09, true)
    // Brick courses under the cornice: two strings over a row of dentils.
    for (const [z0, z1, d] of detail ? [[12.05, 12.2, 0.07], [11.52, 11.6, 0.09], [11.22, 11.36, 0.05]] : [[11.25, 11.6, 0.07]]) field.block('brick', a, b, Z(z0), Z(z1), 0, d, true)
    if (detail) for (let j = 0; j < 20; j++) { const s = a + ((j + 0.5) / 20) * (b - a); field.block('brick', s - 0.07, s + 0.07, Z(11.4), Z(11.52), 0, 0.07, true) }
  })
  // Granite sills and lintels run the whole width, a step further out on the piers.
  for (const [z0, z1] of [[4.7, 4.92], [7.1, 7.35], [8.4, 8.62], [10.4, 10.68]]) {
    for (const [a, b] of FIELDS) front.block('stone', a, b, Z(z0), Z(z1), -back, 0.02, true)
    PIERS.forEach(([a, b], i) => front.block('stone', i ? a : -0.08, i < 2 ? b : L + 0.08, Z(z0), Z(z1), i % 2 ? 0 : -0.4, 0.09, true))
  }
  const least = detail ? 0 : 0.075, on = (q: Pt) => field.p(q[0], q[1], 0.012)
  for (const w of WORDS) for (const [c, x0, x1, y0, y1] of w.g) for (const { p, w: t, inner } of slab(c, F(x0), F(x1), Z(y0), Z(y1), Math.max(w.T, least), Math.max(w.t, least), detail ? 16 : 8, detail || w.T > 0.12)) {
    if (inner) for (let i = 1; i < p.length; i++) P.white.quad(on(p[i - 1]), on(p[i]), on(inner[i]), on(inner[i - 1]))
    // Thick stems and thin bars all end at the letter's own head and foot.
    else strokes(P.white, [p], { width: t, depth: 0, flat: true, lines: [Z(y0) + t / 2, Z(y1) - t / 2], place: (u, v) => on([u, v]) })
  }

  // ---- Cornice of painted metal: frieze, brackets, deep fascia and two raised blocks
  const C = 'cream', RAISED = [3.55, 9.9], hw = 1.18, top = Z(13.35), out = 0.35
  const frieze = [-0.04, ...RAISED.flatMap((c) => [c - 0.75, c + 0.75]), L + 0.04]
  for (let i = 0; i < frieze.length; i += 2) front.block(C, frieze[i], frieze[i + 1], Z(12.32), Z(12.85), -0.1, 0.1, true)
  for (const c of RAISED) front.block(C, c - 0.75, c + 0.75, Z(12.62), Z(12.85), -0.1, 0.1, true)
  const slabOf = (a: number, b: number, z0: number, z1: number, d: number) => { front.block(C, a, b, z0, z1, -0.2, d, true); front.behind(C, a, b, z0, z1, -0.2) }
  slabOf(-0.06, L + 0.06, Z(12.85), top, out)
  for (const c of RAISED) slabOf(c - hw, c + hw, top, Z(13.95), out - 0.04)
  if (detail) {
    front.block(C, -0.1, L + 0.1, top - 0.1, top, out, out + 0.06, true)
    front.block(C, -0.06, L + 0.06, Z(12.85), Z(12.93), out, out + 0.04, true)
    for (const c of RAISED) {
      front.block(C, c - hw - 0.05, c + hw + 0.05, Z(13.87), Z(13.95), out - 0.04, out + 0.05, true)
      for (const e of [-1, 1]) front.block(C, c + e * (hw - 0.1) - 0.1, c + e * (hw - 0.1) + 0.1, top, Z(13.87), out - 0.04, out + 0.02)
    }
    // Scrolled consoles under blocks on the fascia, and small ones between.
    const console = (s: number, h: number, z0: number, z1: number, d: number) => {
      P[C].quad(front.p(s - h, z0, 0.1), front.p(s + h, z0, 0.1), front.p(s + h, z1, d), front.p(s - h, z1, d))
      P[C].tri(front.p(s - h, z0, 0.1), front.p(s - h, z1, d), front.p(s - h, z1, 0.1)); P[C].tri(front.p(s + h, z0, 0.1), front.p(s + h, z1, 0.1), front.p(s + h, z1, d))
    }
    for (const s of [0.08, RAISED[0] - hw + 0.1, RAISED[0] + hw - 0.1, 6.7, RAISED[1] - hw + 0.1, RAISED[1] + hw - 0.1, L - 0.08]) {
      front.block(C, s - 0.11, s + 0.11, Z(12.85), Z(13.28), out, out + 0.09, true); console(s, 0.11, Z(12.45), Z(12.85), out)
    }
    for (const s of [1.25, 5.65, 7.75, 12.05]) console(s, 0.07, Z(12.42), Z(12.85), 0.24)
  }

  // ---- Shopfronts: iron columns before glass set back between pink piers
  const D = -0.45, FLOOR = Z(3.75), COLS = [2.05, 4.2, 8.55, 10.6]
  const SHOPS: [number, number][] = [[0.55, 6.2], [7.1, 12.8]]
  for (const [a, b] of [[0, 0.55], [6.2, 7.1], [12.8, L]]) front.rect('pink', a, b, 0, SHOP)
  SHOPS.forEach(([a, b], i) => {
    front.cross('pink', a, 0, FLOOR, D, 0, true); front.cross('pink', b, 0, FLOOR, D, 0, false); front.level('slate', a, b, FLOOR, D, 0, false)
    front.rect('slate', a, b, FLOOR, SHOP)
    const cols = COLS.slice(i * 2, i * 2 + 2), edges = [a, ...cols, b]
    if (detail) {
      front.rect('slate', a, b, 0, FLOOR, D)
      for (let j = 0; j < 3; j++) {
        const s0 = edges[j] + (j ? 0.17 : 0.1), s1 = edges[j + 1] - (j < 2 ? 0.17 : 0.1)
        front.rect('window', s0, s1, Z(2.5), Z(3.22), D + 0.03)
        if (j !== 1) { front.rect('window', s0, s1, 0.42, Z(2.36), D + 0.03); front.block('stone', s0 - 0.05, s1 + 0.05, 0.3, 0.38, D, D + 0.12); continue }
        // The door, its side light, and the light over both.
        front.rect('window', s0, s1, Z(1.92), Z(2.36), D + 0.03)
        const d = s0 + 0.98
        front.rect('window', s0 + 0.13, d - 0.13, 0.35, Z(1.68), D + 0.03); front.rect('window', d + 0.06, s1 - 0.02, 0.35, Z(1.72), D + 0.03)
        front.rect('iron', d - 0.025, d + 0.01, 0, Z(1.8), D + 0.03)
      }
      for (const s of cols) {
        const q = [0, 1, 2, 3, 4, 5].map((e) => (e / 6) * 2 * Math.PI), ring = (r: number, z: number) => q.map((t): V3 => { const c = front.p(s, z, -0.14); return [c[0] + r * Math.cos(t), c[1] + r * Math.sin(t), z] })
        P.iron.loft([ring(0.13, 0), ring(0.13, 0.4), ring(0.09, 0.45), ring(0.08, FLOOR - 0.2), ring(0.13, FLOOR - 0.12), ring(0.13, FLOOR)])
      }
    } else {
      front.rect('window', a, b, 0, FLOOR, D)
      front.rect('slate', a, b, Z(2.33), Z(2.52), D + 0.03); front.rect('slate', a, b, Z(3.25), FLOOR, D + 0.03)
      for (const s of cols) front.rect('slate', s - 0.13, s + 0.13, 0, FLOOR, -0.1)
    }
  })
  front.block('slate', 0.4, 12.9, FLOOR, Z(4.12), 0, 0.1, true)
  {
    // The hood over the shops: a chamfered shelf, its top sloping up to the wall.
    const a = 0.3, b = 13.0, d = 0.36, z0 = Z(4.12), z1 = Z(4.28), z2 = Z(4.46), S = P.slate, p = (s: number, z: number, e: number) => front.p(s, z, e)
    front.rect('slate', a, b, z0, z1, d); front.level('slate', a, b, z0, 0, d, false); S.quad(p(a, z1, d), p(b, z1, d), p(b - 0.25, z2, 0), p(a + 0.25, z2, 0))
    front.cross('slate', a, z0, z1, 0, d, false); front.cross('slate', b, z0, z1, 0, d, true)
    S.tri(p(a, z1, 0), p(a, z1, d), p(a + 0.25, z2, 0)); S.tri(p(b, z1, d), p(b, z1, 0), p(b - 0.25, z2, 0))
  }

  // ---- South wall: painted base, brick above, climbing to the front in five steps
  const seg = (a: number, b: number, z0: number, spring: number): Hole => ({ s: (a + b) / 2, w: b - a, z0: Z(z0), z1: Z(spring), depth: 0.18, sheet: 'window' })
  const upper = [3.35, 7.95, 12.55, 16.9, 20.95, 25.5].map((a) => seg(a, a + 1.12, 4.92, 7.0)), third = seg(25.5, 26.62, 8.62, 10.3)
  const door = seg(3.05, 4.55, 0.15, 2.9), garage = seg(15.35, 18.15, 0.2, 2.78), ground = [door, seg(7.95, 9.05, 1.2, 2.72), seg(12.6, 13.65, 1.12, 2.72), garage]
  const mid = Z(3.42), over = Z(7.3), split = 20.4
  south.face(0, south.L, 0, mid, ground, 'pink')
  south.face(0, split, mid, over, upper.filter((h) => h.s < split)); south.face(split, south.L, mid, over, upper.filter((h) => h.s > split), 'pink')
  south.rect('brick', 0, south.L, over, Z(8.4))
  STEPS.forEach(([s, z], i) => { const e = STEPS[i + 1]?.[0] ?? south.L; south.face(s, e, Z(8.4), Z(z), i === 4 ? [third] : []) })
  for (const h of [...upper, third, door]) {
    plate(P.slate, south, segment(h.s - h.w / 2, h.s + h.w / 2, h.z1, 0.2, n), 0.015)
    if (h !== door) south.block('slate', h.s - h.w / 2 - 0.08, h.s + h.w / 2 + 0.08, h.z0 - 0.1, h.z0, 0, 0.07, true)
    if (detail && h !== door) sash(south, h.s, h.w / 2, h.z0, h.z1, -0.18, 'slate', 'white', 0.1, true)
  }
  // Two half-round lights.
  for (const c of [21.55, 26.2]) {
    const half = (r: number, z: number): Pt[] => Array.from({ length: (detail ? 10 : 6) + 1 }, (_, i, q = (Math.PI * i) / (detail ? 10 : 6)) => [c + r * Math.cos(q), Z(z) + r * Math.sin(q)])
    plate(P.slate, south, half(0.88, 2.2), 0.015); plate(P.window, south, half(0.74, 2.27), 0.025)
    south.block('slate', c - 0.92, c + 0.92, Z(2.12), Z(2.22), 0, 0.07, true)
    if (detail) for (const e of [-1, 1]) strokes(P.white, [[[c, Z(2.3)], [c + e * 0.5, Z(2.77)]]], { width: 0.035, depth: 0, flat: true, place: (u, v) => south.p(u, v, 0.035) })
  }
  // The board: a pink square, CHRISTMAN standing off it, and the date.
  const at = (s: number) => s * 0.991
  south.block('white', at(17.22), at(24.98), Z(8.62), Z(10.02), 0, 0.12, true)
  south.block('logo', at(17.31), at(18.06), Z(9.2), Z(9.91), 0.12, detail ? 0.2 : 0.14)
  for (const g of CHRISTMAN) plate(P.slate, south, g.map(([s, z]): Pt => [at(s), Z(z)]), detail ? 0.22 : 0.15, detail ? 0.12 : undefined)
  for (const g of EYES) plate(P.white, south, g.map(([s, z]): Pt => [at(s), Z(z)]), detail ? 0.225 : 0.16)
  if (detail) {
    // SINCE 1894, widely spaced: digits as strokes, letters from the shared sans.
    const DIGIT: Record<string, Pt[][]> = {
      1: [[[0.08, 0.78], [0.24, 1], [0.24, 0]]], 4: [[[0.36, 0], [0.36, 1], [0, 0.3], [0.48, 0.3]]],
      8: [[[0.2, 0.54], [0.03, 0.66], [0.03, 0.88], [0.2, 1], [0.37, 0.88], [0.37, 0.66], [0.2, 0.54], [0, 0.4], [0, 0.13], [0.2, 0], [0.4, 0.13], [0.4, 0.4], [0.2, 0.54]]],
      9: [[[0.02, 0.12], [0.2, 0], [0.38, 0.2], [0.4, 0.7], [0.32, 0.94], [0.2, 1], [0.02, 0.86], [0, 0.64], [0.16, 0.46], [0.39, 0.58]]],
    }
    const x = [1133, 1200, 1242, 1308, 1378, 0, 1490, 1542, 1600, 1655]
    ;[...'SINCE 1894'].forEach((c, i) => {
      if (c === ' ') return
      strokes(P.slate, DIGIT[c] ?? sans(c).pen.paths, { width: 0.14, depth: 0, flat: true, place: (u, v) => south.p(at(17.1 + x[i] / 220 + u * 0.36), Z(8.78) + v * 0.2, 0.13) })
    })
    // Stucco over the foot of the wall, in two heights.
    for (const [a, b, z1] of [[0, 3.05, 2.72], [4.55, 7.95, 2.72], [9.05, 12.6, 2.72], [13.65, 15.35, 2.72], [7.95, 9.05, 1.1], [12.6, 13.65, 1.02], [18.15, 27.3, 2.1]]) south.block('stucco', a, b, 0, Z(z1), 0, 0.03)
    // Glazed garage door, the door by it, a service door.
    for (let i = 0; i <= 4; i++) south.rect('slate', 15.35, 18.15, Z(0.2 + i * 0.645) - 0.035, Z(0.2 + i * 0.645) + 0.035, -0.14)
    for (const s of [15.4, 16.75, 18.1]) south.rect('slate', s - 0.05, s + 0.05, Z(0.2), Z(2.78), -0.13)
    south.block('pink', 15.05, 18.45, Z(2.78), Z(2.98), 0, 0.05, true)
    sash(south, 3.8, 0.75, Z(0.15), Z(2.9), -0.18, 'slate', 'slate', 0.1); for (const s of [3.45, 4.3]) south.rect('slate', s - 0.05, s + 0.05, Z(0.15), Z(2.4), -0.14)
    for (const h of ground.slice(1, 3)) sash(south, h.s, h.w / 2, h.z0, h.z1, -0.18, 'slate', 'white', 0.09, true)
    south.rect('pink', 0.45, 1.42, Z(0.3), Z(2.3), 0.045)
    // Star-shaped ends of the tie rods.
    const star = (s: number, z: number) => plate(P.iron, south, Array.from({ length: 10 }, (_, i): Pt => { const t = (Math.PI * (0.5 + i / 5)), r = i % 2 ? 0.06 : 0.15; return [at(s) + r * Math.cos(t), Z(z) + r * Math.sin(t)] }), 0.04)
    for (const s of [3.2, 5.2, 7.35, 9.9, 11.65, 14.1, 15.4, 18.7, 20.05, 24.75, 27.2]) star(s, 3.92)
    for (const s of [16.5, 18.6, 20.3, 22.7, 24.4, 27.6]) star(s, 7.82)
    for (const [s, z] of [[3.2, 8.2], [6.5, 8.6], [10.3, 9.1], [12.8, 9.45], [14.25, 9.6], [18.3, 10.15], [20.7, 10.38], [22.75, 10.6], [25.2, 10.92], [27.65, 11.2]]) star(s, z)
  }

  // ---- North and west walls, copings and the sloping roof
  const T = 0.35, stretch = north.L / south.L, back0 = Z(8.35), front0 = Z(12.45)
  STEPS.forEach(([s, z], i) => { const e = STEPS[i + 1]?.[0] ?? south.L; north.rect('brick', north.L - e * stretch, north.L - s * stretch, 0, Z(z)) })
  west.rect('brick', 0, west.L, 0, Z(9.3))
  const coping = (w: Wall, a: number, b: number, z: number) => {
    w.rect('slate', a, b, z - 0.2, z, 0.03); w.level('slate', a, b, z, -T, 0.03); w.level('slate', a, b, z - 0.2, 0, 0.03, false)
    w.behind('brick', a, b, z - 1.3, z, -T)
  }
  STEPS.forEach(([s, z], i) => {
    const e = STEPS[i + 1]?.[0] ?? south.L, prev = STEPS[i - 1]?.[1]
    coping(south, s, e, Z(z)); coping(north, north.L - e * stretch, north.L - s * stretch, Z(z))
    if (prev) { south.cross('slate', s, Z(prev) - 0.2, Z(z), -T, 0.03, false); north.cross('slate', north.L - s * stretch, Z(prev) - 0.2, Z(z), -T, 0.03, true) }
  })
  coping(west, 0, west.L, Z(9.3))
  north.cross('slate', north.L, Z(9.1), Z(9.3), 0, 0.03, true); south.cross('slate', 0, Z(9.1), Z(9.3), 0, 0.03, false)
  // The wall behind the cornice.
  front.behind('brick', 0, L, front0 - 0.1, Z(12.9), -T); front.level('slate', 0, L, Z(12.9), -T, -0.2)
  const q = k.inset([SW, SE, NE, NW], T - 0.02), height = [back0, front0, front0, back0]
  P.roof.quad(...(q.map(([x, y], i): V3 => [x, y, height[i]]) as [V3, V3, V3, V3]))
  const roofAt = (x: number, y: number) => { const e = SE[0] + ((y - SE[1]) / (NE[1] - SE[1])) * (NE[0] - SE[0]); return back0 + ((x - SW[0]) / (e - SW[0])) * (front0 - back0) }
  const box = (x: number, y: number, hx: number, hy: number, h: number, m: string, z = roofAt(x, y)) => { k.box([[x - hx, y - hy], [x + hx, y - hy], [x + hx, y + hy], [x - hx, y + hy]], z - 0.6, z + h, m) }
  box(2.5, 3.9, 3.0, 1.1, 0.6, 'slate')
  if (detail) {
    for (const x of [0.4, 1.8, 3.2, 4.6]) box(x, 3.9, 0.45, 0.45, 1.35, 'white', roofAt(2.5, 3.9))
    for (const [x, y] of [[-8.7, -0.3], [-2.7, -0.15], [2.9, -0.1], [9.4, -0.2]]) box(x, y, 0.5, 0.5, 0.35, 'slate')
  }
  return k
}

if (import.meta.main) {
  for (const detail of [false, true]) await build(detail).write('gso-cascade-saloon', `gso-cascade-saloon${detail ? '.detail' : ''}.glb`, 0, 0)
}
