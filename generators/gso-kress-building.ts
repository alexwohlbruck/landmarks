/**
 * Kress Building, 208-212 South Elm Street, Greensboro, North Carolina.
 * Edward F. Sibbert for S. H. Kress & Co., 1929-30. Original procedural
 * geometry, CC0-1.0.
 *
 *   bun generators/gso-kress-building.ts
 *
 * Writes the low and the detail model. Frame: x along the plot, y along Elm
 * Street (bearing 3.5), metres about the middle of OSM way/208101229. y = 0
 * is the pavement at the south end of the front, the lowest ground; Elm
 * Street rises 0.7 to the north end and the ground about 2 to the back.
 *
 * FOUR storeys, counted in every photo (Egerton's thesis agrees; five is wrong),
 *   and a front 18.5 m wide.
 * HEIGHTS (no lidar covers Greensboro; no published height from an open source
 *   was found). Camera fit of two photos solved together with the OSM outline,
 *   residuals mostly under 6 px of 2560: parapet 21.1 +/- 0.1, window heads
 *   17.15, sill 5.72, shop cornice 4.1, ram's-head piers 22.1, flagpole tip 35.2
 *   (35.0 and 35.5 in the two photos). Storeys come out 4.1 to 4.2 m.
 * PLAN: OSM. Terrace, penthouse, two pyramid skylights and stair houses from NC
 *   OneMap orthophotos of 2016-19 and later; their heights are ESTIMATED (2.4 to
 *   3 m). The south party wall steps down to 19.1 behind the terra cotta.
 * UNSEEN: the west wall, drawn as plain brick. The north wall shows only past a
 *   tree: brick behind the same terra cotta return. Low neighbours stand on both
 *   sides, so the feet of the side walls are hidden.
 * ESTIMATED: the shop windows' depth and the foot of the front, partly behind cars.
 * LEFT OUT: the joints of the terra cotta and the tulip shapes between the
 *   parapet's diamonds; the fine relief of the dark spandrels (drawn as a fan and
 *   scrolls); half the sash bars; tenants' posters, terrace furniture, street
 *   lamps and trees.
 *
 * COLOUR: white, orange, ochre and green terra cotta and the brown of the window
 *   bays are kept apart in the detail model. The low model has room for six
 *   materials: it drops the green, and draws the sign boards and the
 *   skylights, which must stay dark at night, in the brown.
 * LETTERING beyond STYLE.md's "Famous signs", at the user's wish: KRESS on the
 *   board and painted on the south wall, traced from two photos rectified through
 *   their solved cameras (the painted word uses the board's outlines, stretched
 *   to the measured frame), and S. H. KRESS & CO. cut over the door.
 * METAL: none. The gilding of the letters is dull in every photo.
 * NIGHT: the letters were back-lit when new (Egerton), but no photo shows that
 *   they still are, so only windows glow.
 *
 * PHOTOS (evidence), https://commons.wikimedia.org/wiki/File:...
 *   Warren LeMay, CC0 (2 Sept 2019): Kress_Building,_Greensboro,_NC_(...).jpg:
 *     48992688383, 48993230556, 48993231601, 48993426427
 * Aerials: NC OneMap, terms: free and unrestricted use.
 */
import { Kit, type Wall, type XY } from './dur-hill-building'
import { plate, turned } from './gso-woolworth'
import { Pen, strokes, type Pt } from './lettering'
import type { V3 } from './mesh'
import { PALETTE, finish } from './palette'

/** The board's letters, traced: y along the front and height, in metres. */
const px = (s: string): Pt[] => s.trim().split(' ').map((q) => { const [x, y] = q.split(',').map(Number); return [x / 450 - 2, 19.1 - y / 450] })
const KRESS = [
  '85,42 213,42 213,75 180,80 180,205 265,90 245,75 245,42 425,42 425,75 360,95 265,210 355,465 385,490 412,490 412,520 287,543 287,515 312,498 215,262 178,295 178,500 215,522 215,570 90,600 90,548 115,530 118,110 85,75',
  '428,45 620,45 680,70 716,130 716,180 690,225 660,245 690,340 725,420 770,438 770,470 705,465 650,420 600,320 548,255 548,212 590,205 625,185 638,140 610,100 530,92 530,460 575,465 575,495 432,515 432,490 470,470 470,110 428,85',
  '805,52 1060,50 1078,110 1075,140 1048,140 1020,100 940,92 895,110 895,205 925,200 930,165 962,165 978,260 948,258 930,235 890,240 890,410 930,430 1000,425 1050,395 1085,358 1115,362 1080,480 785,463 785,435 820,425 832,400 835,110 805,80',
  '1330,65 1348,62 1355,155 1332,162 1300,115 1255,85 1215,110 1208,150 1230,195 1340,290 1378,360 1378,430 1340,500 1280,515 1225,500 1180,465 1172,485 1145,485 1128,365 1165,358 1200,420 1250,455 1290,445 1318,400 1315,350 1290,300 1180,215 1155,150 1160,90 1195,55 1250,45 1310,80',
  '1620,60 1635,55 1668,180 1632,187 1590,130 1530,92 1490,115 1488,155 1515,200 1640,310 1690,390 1692,480 1650,555 1580,588 1510,575 1430,505 1432,550 1395,545 1393,420 1425,410 1470,470 1530,512 1580,505 1615,450 1610,390 1580,335 1450,215 1425,160 1440,90 1490,52 1550,50 1610,85',
].map(px)

/** The letters cut over the door, cap height 1: thick and thin centre-lines, and where each starts along the front. */
function cut(): [Pen, Pen] {
  const thick = new Pen(), thin = new Pen(), H = 0.29
  const put = (y: number, f: (k: Pen, t: Pen) => void) => { const k = new Pen(), t = new Pen(); f(k, t); thick.add(k, y / H); thin.add(t, y / H) }
  const ser = (t: Pen, x: number, v: number, r = 0.12) => t.moveTo([x - r, v]).lineTo([x + r, v])
  const S = (k: Pen, t: Pen) => { k.moveTo([0.5, 0.88]).quadTo([0.3, 1.04], [0.14, 0.86], 2).quadTo([0.08, 0.66], [0.3, 0.52], 2).quadTo([0.56, 0.34], [0.46, 0.12], 2).quadTo([0.3, -0.05], [0.06, 0.12], 2); t.moveTo([0.52, 0.72]).lineTo([0.52, 0.98]); t.moveTo([0.04, 0.02]).lineTo([0.04, 0.3]) }
  const dot = (y: number) => put(y, (k) => k.moveTo([0, 0.06]).lineTo([0.12, 0.06]))
  put(-2.07, S); dot(-1.76)
  put(-1.58, (k, t) => { k.moveTo([0.12, 0]).lineTo([0.12, 1]); k.moveTo([0.72, 0]).lineTo([0.72, 1]); t.moveTo([0.12, 0.52]).lineTo([0.72, 0.52]); for (const x of [0.12, 0.72]) for (const v of [0.02, 0.98]) ser(t, x, v) }); dot(-1.21)
  put(-1.0, (k, t) => { k.moveTo([0.14, 0]).lineTo([0.14, 1]); t.moveTo([0.78, 0.98]).lineTo([0.14, 0.42]); k.moveTo([0.34, 0.58]).lineTo([0.86, 0.02]); for (const [x, v] of [[0.14, 0.02], [0.14, 0.98], [0.78, 0.98], [0.9, 0.02]]) ser(t, x, v) })
  put(-0.63, (k, t) => { k.moveTo([0.14, 0]).lineTo([0.14, 1]); k.moveTo([0.14, 0.97]).lineTo([0.38, 0.97]).quadTo([0.68, 0.94], [0.66, 0.74], 3).quadTo([0.64, 0.5], [0.36, 0.5], 3).lineTo([0.14, 0.5]); k.moveTo([0.38, 0.5]).lineTo([0.86, 0.02]); ser(t, 0.14, 0.02) })
  put(-0.25, (k, t) => { k.moveTo([0.14, 0]).lineTo([0.14, 1]); t.moveTo([0.02, 0.97]).lineTo([0.62, 0.97]).lineTo([0.62, 0.8]); t.moveTo([0.14, 0.52]).lineTo([0.5, 0.52]); t.moveTo([0.02, 0.03]).lineTo([0.64, 0.03]).lineTo([0.72, 0.24]) })
  put(0.09, S); put(0.42, S)
  put(0.92, (k, t) => { k.moveTo([0.52, 0.82]).quadTo([0.4, 1.02], [0.22, 0.92], 2).quadTo([0.04, 0.72], [0.3, 0.56], 2); k.moveTo([0.32, 0.56]).quadTo([-0.04, 0.4], [0.08, 0.16], 2).quadTo([0.3, -0.06], [0.54, 0.12], 2).quadTo([0.7, 0.28], [0.58, 0.44], 2); t.moveTo([0.44, 0.44]).lineTo([0.8, 0.44]).lineTo([0.8, 0.6]) })
  put(1.41, (k, t) => { k.moveTo([0.74, 0.86]).quadTo([0.5, 1.04], [0.26, 0.9], 3).quadTo([0.02, 0.72], [0.06, 0.44], 3).quadTo([0.12, 0.06], [0.48, 0.03], 3).lineTo([0.76, 0.12]); t.moveTo([0.76, 0.72]).lineTo([0.76, 0.98]) })
  put(1.77, (k) => k.circle([0.4, 0.5], 0.36, 0.47, 12)); dot(2.08)
  return [thick, thin]
}

const X = 24.4, W = -24.3, S = -9.33, N = 9.2, L = N - S
const TOP = 21.08, BRICK = 19.1, DECK = 18.1, HEAD = 17.15, SILL = 5.72, RET = 1.8
/** Window bays between the piers: their edges along the front, and the middle of each light. */
const BAYS: [number, number, number[]][] = [[-7.5, -4.05, [-6.67, -4.92]], [-2.6, 2.56, [-1.72, -0.05, 1.62]], [4.05, 7.46, [4.88, 6.62]]]
const ROWS: [number, number][] = [[5.78, 8.07], [10.22, 12.85], [14.4, 16.9]]

function build(detail: boolean) {
  const white = finish('terra-cotta-white', 0xe7e4e0, 0.6), brown = finish('terra-cotta-brown', 0x6c6455, 0.7)
  const orange = finish('terra-cotta-orange', 0xc6714f, 0.7), ochre = finish('terra-cotta-ochre', 0xdfc78c, 0.7), brick = finish('pale-brick', 0xd0a48b)
  const low = { white, brown, orange, ochre, window: PALETTE.window, brick }
  const k = new Kit(detail ? { ...low, green: finish('terra-cotta-green', 0x5d8970, 0.7), board: finish('sign-navy', 0x454458, 0.6), paint: finish('sign-charcoal', 0x6a686c), gilt: finish('dull-gilt', 0xd2b58a, 0.6), glass: { ...PALETTE.glass, color: 0x8fa9b5 }, roof: { ...PALETTE.roof, color: 0xb9b4a9 } } : low, 'white', detail)
  if (!detail) Object.assign(k.parts, { green: k.parts.ochre, board: k.parts.brown, paint: k.parts.brown, gilt: k.parts.ochre, glass: k.parts.brown, roof: k.parts.white })
  const P = k.parts, front = k.wall([X, S], [X, N]), south = k.wall([W, S], [X, S]), north = k.wall([X, N], [W, N]), west = k.wall([W, N], [W, S])
  const at = (y: number) => y - S, back = 0.45
  const flat = (w: Wall, m: string, s: number, pts: Pt[], d: number) => plate(P[m], w, pts.map(([u, v]) => [s + u, v] as Pt), d)
  const round = (r: number, z: number, u = 0, n = 10): Pt[] => Array.from({ length: n }, (_, i) => [u + r * Math.cos((2 * Math.PI * (i + 0.5)) / n), z + r * Math.sin((2 * Math.PI * (i + 0.5)) / n)])

  // ---- The front: a white frame with three bays of windows set back in brown terra cotta
  const edges = [S, ...BAYS.flatMap(([a, b]) => [a, b]), N]
  for (let i = 0; i < edges.length; i += 2) front.rect('white', at(edges[i]), at(edges[i + 1]), SILL, HEAD)
  front.rect('white', 0, L, HEAD, TOP)
  for (const [a, b, lights] of BAYS) {
    const s0 = at(a), s1 = at(b)
    front.rect('brown', s0, s1, SILL, HEAD, -back)
    front.cross('white', s0, SILL, HEAD, -back, 0, true); front.cross('white', s1, SILL, HEAD, -back, 0, false)
    front.level('white', s0, s1, HEAD, -back, 0, false); front.level('white', s0, s1, SILL, -back, 0)
    for (const c of lights) for (const [z0, z1] of ROWS) {
      front.rect('window', at(c) - 0.72, at(c) + 0.72, z0, z1, -back + 0.02)
      if (!detail) continue
      // Steel sashes, three lights wide.
      for (const z of [z0 + 0.45, (z0 + z1) / 2, z1 - 0.48]) front.rect('roof', at(c) - 0.72, at(c) + 0.72, z - 0.025, z + 0.025, -back + 0.04)
      for (const e of [-0.24, 0.24]) front.rect('roof', at(c) + e - 0.018, at(c) + e + 0.018, z0, z1, -back + 0.035)
    }
    if (!detail) continue
    // Slim round posts between the lights, and the fan of leaves over the second storey.
    for (let i = 0; i + 1 < lights.length; i++) { const c = at((lights[i] + lights[i + 1]) / 2); front.block('brown', c - 0.11, c + 0.11, SILL, HEAD, -back, -back + 0.22) }
    for (const s of [s0 + 0.08, s1 - 0.08]) front.block('brown', s - 0.08, s + 0.08, SILL, HEAD, -back, -back + 0.15)
    for (const c of lights) {
      if (c === -0.05) { plate(P.brown, front, round(0.55, 9.05, at(c), 12), -back + 0.12, -back); plate(P.brick, front, round(0.4, 9.05, at(c), 8), -back + 0.14); continue }
      for (const e of [-1, 0, 1]) plate(P.brown, front, [[at(c) + e * 0.06 - 0.05, 8.5], [at(c) + e * 0.06 + 0.05, 8.5], [at(c) + e * 0.32 + 0.12, 9.95], [at(c) + e * 0.32 - 0.12, 9.95]], -back + 0.1, -back)
      for (const [e, z] of [[-0.52, 9.55], [0.52, 9.55], [-0.52, 8.42], [0.52, 8.42]]) plate(P.brown, front, round(0.17, z, at(c) + e, 6), -back + 0.1, -back)
    }
  }
  // Courses: a chamfered coping, the ochre string, and the ledge over the panels, turning onto both sides.
  const crown: XY[] = [[X - RET, S], [X, S], [X, N], [X - RET, N]], inner = X - RET
  const strip = (m: string, z0: number, z1: number, d: number) => { front.rect(m, -d, L + d, z0, z1, d); south.rect(m, inner - W, south.L + d, z0, z1, d); north.rect(m, -d, RET, z0, z1, d) }
  strip('ochre', 19.4, 19.52, 0.02)
  if (detail) {
    strip('white', 19.0, 19.12, 0.07)
    for (const [w, s0, s1] of [[front, -0.07, L + 0.07], [south, inner - W, south.L + 0.07], [north, -0.07, RET]] as [Wall, number, number][]) { w.level('white', s0, s1, 19.12, 0, 0.07); w.level('white', s0, s1, 19.0, 0, 0.07, false) }
    // The row of small diamonds on its groove, one to each block, as low pyramids.
    for (const z of [19.72, 20.31, 20.76]) strip('roof', z, z + 0.035, 0.004)
    for (let y = S + 0.62; y < N; y += 0.652) {
      if (Math.abs(Math.abs(y + 0.02) - 3.32) < 0.85) continue
      const s = at(y), z = 20.33, r = 0.13, q: Pt[] = [[s, z - r], [s + r, z], [s, z + r], [s - r, z]]
      q.forEach((a, i) => P.white.tri(front.p(...a, 0), front.p(...q[(i + 1) % 4], 0), front.p(s, z, 0.09)))
    }
  }
  // Ribbed panels over the side bays, and the short ones beside the board.
  for (const [a, b] of [[-7.4, -4.15], [4.15, 7.36], [-2.5, -1.98], [1.94, 2.46]]) {
    if (!detail && b - a < 1) continue
    if (detail) for (const z of [17.45, 17.97, 18.49]) front.block('white', at(a), at(b), z, z + 0.43, 0, 0.07, true)
    for (const z of [17.9, 18.42]) front.rect('ochre', at(a), at(b), z, z + (detail ? 0.05 : 0.07), 0.01)
  }

  // Corner panels of coloured scrollwork, on the front and on both returns.
  const scroll = (w: Wall, c: number, m: 1 | -1) => {
    // m points from the corner of the building inward; drawn in a square 1.7 wide.
    const z0 = 17.42, h = 1.6, box = (d: number, mat: string, e: number) => w.rect(mat, c - 0.86 + e, c + 0.86 - e, z0 + e, z0 + h - e, d)
    const u = (x: number) => c + m * (x - 0.86), arc = (x: number, z: number, r: number, t: number, a0: number, a1: number, n: number, mat: string, d: number) => {
      for (let i = 0; i < n; i++) {
        const A = [i, i + 1].map((j) => ((a0 + ((a1 - a0) * j) / n) * Math.PI) / 180), o = (a: number, q: number): Pt => [u(x + q * Math.cos(a)), z0 + z + q * Math.sin(a)]
        plate(P[mat], w, [o(A[0], r), o(A[1], r), o(A[1], r - t), o(A[0], r - t)], d)
      }
    }
    box(0.03, 'ochre', 0)
    if (!detail) { arc(0.1, 0.12, 1.3, 0.5, 0, 90, 4, 'orange', 0.05); return }
    box(0.04, 'white', 0.07); box(0.05, 'ochre', 0.11)
    arc(0.11, 0.11, 1.36, 0.07, 0, 90, 6, 'green', 0.07); arc(0.11, 0.11, 1.18, 0.3, 0, 90, 6, 'orange', 0.07); arc(0.11, 0.11, 0.8, 0.07, 0, 90, 5, 'green', 0.07); arc(0.11, 0.11, 0.62, 0.62, 0, 90, 4, 'orange', 0.07); plate(P.green, w, [[u(0.11), z0 + 1.0], [u(0.3), z0 + 1.1], [u(0.34), z0 + 1.45], [u(0.11), z0 + 1.49]], 0.065)
    for (const [x, z, r, mat, d] of [[1.2, 0.62, 0.36, 'green', 0.075], [1.2, 0.62, 0.31, 'ochre', 0.08], [1.2, 0.62, 0.2, 'white', 0.09], [1.2, 0.62, 0.1, 'orange', 0.1], [0.55, 1.36, 0.15, 'orange', 0.07], [1.4, 1.3, 0.19, 'green', 0.07], [1.4, 1.3, 0.13, 'ochre', 0.08], [0.95, 0.3, 0.14, 'orange', 0.07]] as [number, number, number, string, number][]) plate(P[mat], w, round(r, z0 + z, u(x), 8), d)
    plate(P.orange, w, [[u(0.85), z0 + 1.42], [u(1.05), z0 + 1.5], [u(1.12), z0 + 1.25], [u(0.92), z0 + 1.2]], 0.06)
  }
  scroll(front, 0.88, 1); scroll(front, L - 0.88, -1); scroll(south, south.L - 0.88, -1); scroll(north, 0.88, 1)

  // Two fluted piers under ram's heads.
  for (const y of [-3.33, 3.31]) {
    const c = at(y)
    front.block('white', c - 0.72, c + 0.72, SILL, 19.42, 0, 0.12)
    if (detail) for (const e of [-0.21, 0, 0.21]) front.block('white', c + e - 0.07, c + e + 0.07, SILL, 19.42, 0.12, 0.19)
    front.block('ochre', c - 0.73, c + 0.73, 19.42, 19.58, 0, 0.16)
    const hood: Pt[] = detail
      ? [[-0.8, 19.58], [0.8, 19.58], [0.8, 21.7], [0.7, 21.92], [0.42, 21.98], [0.2, 22.1], [-0.2, 22.1], [-0.42, 21.98], [-0.7, 21.92], [-0.8, 21.7]]
      : [[-0.8, 19.58], [0.8, 19.58], [0.8, 21.75], [0.5, 22.06], [-0.5, 22.06], [-0.8, 21.75]]
    plate(P.white, front, hood.map(([u, v]) => [c + u, v]), 0.16, -1.1, true)
    if (!detail) {
      front.rect('orange', c - 0.62, c + 0.62, 19.7, 21.0, 0.18); flat(front, 'ochre', c, [[-0.62, 21.85], [-0.62, 21.4], [-0.2, 21.0], [0.2, 21.0], [0.62, 21.4], [0.62, 21.85]], 0.2)
      continue
    }
    front.rect('ochre', c - 0.72, c + 0.72, 19.62, 21.55, 0.17); front.rect('green', c - 0.66, c + 0.66, 19.66, 21.5, 0.18)
    // Orange scrolls either side of a plant, over a sunburst.
    for (const e of [-1, 1]) {
      flat(front, 'orange', c, [[e * 0.11, 20.05], [e * 0.46, 20.05], [e * 0.5, 20.9], [e * 0.44, 21.2], [e * 0.24, 21.28], [e * 0.11, 21.05]] as Pt[], 0.2)
      flat(front, 'ochre', c, round(0.09, 20.35, e * 0.13, 6), 0.22); flat(front, 'green', c, [[0, 20.05], [e * 0.3, 20.12], [e * 0.24, 20.28], [0, 20.2]] as Pt[], 0.21)
      flat(front, 'ochre', c, round(0.06, 21.06, e * 0.33, 6), 0.22)
    }
    flat(front, 'orange', c, [[-0.36, 19.62], [0.36, 19.62], [0.34, 19.82], [0.2, 19.97], [0, 20.02], [-0.2, 19.97], [-0.34, 19.82]], 0.22)
    flat(front, 'ochre', c, [[-0.09, 19.62], [0.09, 19.62], [0.05, 19.72], [-0.05, 19.72]], 0.24)
    // The ram: brow, muzzle and curled horns.
    plate(P.ochre, front, ([[-0.13, 20.98], [0.13, 20.98], [0.3, 21.5], [0.28, 21.82], [0.12, 21.95], [-0.12, 21.95], [-0.28, 21.82], [-0.3, 21.5]] as Pt[]).map(([u, v]) => [c + u, v]), 0.36, 0.16)
    for (const e of [-1, 1]) { plate(P.ochre, front, round(0.25, 21.62, c + e * 0.5, 8), 0.28, 0.16); flat(front, 'orange', c, round(0.08, 21.6, e * 0.5, 6), 0.3); flat(front, 'brown', c, round(0.045, 21.45, e * 0.13, 4), 0.38) }
  }
  // Middle crest and the flagpole in its socket.
  {
    const c = at(-0.02), crest: Pt[] = [[-0.92, 21.0], [0.92, 21.0], [0.92, 21.4], [0.6, 21.42], [0.48, 21.6], [-0.48, 21.6], [-0.6, 21.42], [-0.92, 21.4]]
    plate(P.white, front, crest.map(([u, v]) => [c + u, v]), 0.06, -0.6, true)
    for (const e of [-1, 1]) flat(front, 'orange', c, [[0, 21.1], [e * 0.22, 21.22], [e * 0.52, 21.3], [e * 0.46, 21.56], [e * 0.1, 21.52], [0, 21.4]] as Pt[], 0.08)
    turned(P.white, [X - 0.35, -0.02], detail ? [[0.2, 21.55], [0.3, 21.75], [0.22, 21.95], [0.34, 22.15], [0.12, 22.4]] : [[0.24, 21.55], [0.3, 22.2]], detail ? 8 : 5)
    turned(P.white, [X - 0.35, -0.02], [[detail ? 0.1 : 0.13, 22.2], [detail ? 0.05 : 0.08, 35.2]], detail ? 6 : 4)
  }
  // The board with KRESS, standing off the wall; its top is lower than it looks from the street.
  {
    const lower = -0.33, s0 = at(-1.86), s1 = at(1.8)
    front.block('board', s0, s1, 17.2, 18.86, 0, 0.3, true)
    for (const g of KRESS) {
      const q = g.map(([y, z]): Pt => [at(y), z + lower]), d = 0.42
      plate(P.gilt, front, q, detail ? d : 0.34)
      // Dark edges, as deep as the letters stand off the board.
      if (detail) { const cw = q.reduce((a, u, i) => { const v = q[(i + 1) % q.length]; return a + u[0] * v[1] - v[0] * u[1] }, 0) < 0, o = cw ? [...q].reverse() : q; o.forEach((a, i) => { const b = o[(i + 1) % o.length]; P.board.quad(front.p(...a, 0.3), front.p(...b, 0.3), front.p(...b, d), front.p(...a, d)) }) }
    }
  }

  // ---- Over the shops: name band, dentils, small corner panels, bronze-brown cornice
  front.rect('white', 0, L, 4.05, SILL)
  if (detail) {
    front.block('white', 0, L, 5.1, 5.2, 0, 0.08, true)
    for (let i = 0; i < 46; i++) { const s = ((i + 0.5) / 46) * L; front.rect('brown', s - 0.09, s + 0.09, 5.03, 5.1, 0.01) }
    for (const [a, b] of [[-8.45, -2.62], [2.55, 8.35]]) for (const z of [4.42, 4.58, 4.74, 4.9]) front.block('white', at(a), at(b), z, z + 0.09, 0, 0.05, true)
    for (const y of [-8.92, 8.8]) { front.rect('ochre', at(y) - 0.32, at(y) + 0.32, 4.35, 4.95, 0.02); front.rect('green', at(y) - 0.27, at(y) + 0.27, 4.4, 4.9, 0.03); plate(P.orange, front, round(0.2, 4.7, at(y) - 0.06, 8), 0.05); plate(P.ochre, front, round(0.08, 4.7, at(y) - 0.06, 6), 0.06) }
    const [thick, thin] = cut()
    for (const [q, width] of [[thick, 0.13], [thin, 0.055]] as [Pen, number][]) strokes(P.board, q.paths, { lines: [width / 2 - 0.0075, 1.0075 - width / 2], width, depth: 0, flat: true, place: (u, v) => front.p(at(0) + u * 0.29, 4.5 + v * 0.29, 0.02) })
    for (const y of [-3.33, 3.3]) plate(P.brown, front, ([[-0.24, 4.1], [0.24, 4.1], [0.1, 4.2], [0, 4.33], [-0.1, 4.2]] as Pt[]).map(([u, v]) => [at(y) + u, v]), 0.22, 0.1, true)
  }
  front.block('brown', at(-8.55), at(8.62), 3.82, 4.1, 0, 0.26, true)

  // ---- Shops: white jambs, brown frames, splayed lobby in the middle and the lift lobby's door at the north
  const G = 0.72, sill = (y: number) => 0.62 + ((y - S) / L) * G
  front.rect('white', 0, at(-8.45), 0, 4.05); front.rect('white', at(8.45), L, 0, 4.05)
  if (detail) {
    front.rect('brown', at(-8.45), at(8.45), 3.62, 3.85)
    const D = -2.2, a = -3.38, b = 3.35, c0 = -2.05, c1 = 1.55
    for (const [y0, y1, n] of [[-8.45, a, 3], [b, 6.95, 2]] as [number, number, number][]) {
      front.rect('brown', at(y0), at(y1), 0, sill(y0) + 0.25); front.rect('window', at(y0), at(y1), sill(y0) + 0.25, 3.62)
      for (let i = 0; i <= n; i++) { const s = Math.min(at(y1) - 0.05, Math.max(at(y0) + 0.05, at(y0 + ((y1 - y0) * i) / n))); front.rect('brown', s - 0.05, s + 0.05, 0, 3.62, 0.03) }
    }
    for (const [l, r] of [[[a, 0], [c0, D]], [[c1, D], [b, 0]]] as [Pt, Pt][]) {
      P.window.quad(front.p(at(l[0]), 0.95, l[1]), front.p(at(r[0]), 0.95, r[1]), front.p(at(r[0]), 3.62, r[1]), front.p(at(l[0]), 3.62, l[1]))
      P.brown.quad(front.p(at(l[0]), 0, l[1]), front.p(at(r[0]), 0, r[1]), front.p(at(r[0]), 0.95, r[1]), front.p(at(l[0]), 0.95, l[1]))
    }
    P.white.quad(front.p(at(c0), 3.62, D), front.p(at(c1), 3.62, D), front.p(at(b), 3.62, 0), front.p(at(a), 3.62, 0))
    front.rect('window', at(c0), at(c1), 0, 3.62, D)
    for (let i = 0; i <= 4; i++) { const s = at(c0 + ((c1 - c0) * i) / 4); front.rect('brown', Math.max(at(c0), s - 0.07), Math.min(at(c1), s + 0.07), 0, i % 2 ? 2.75 : 3.62, D + 0.04) }
    for (const [z0, z1] of [[2.65, 2.85], [0, 0.65]]) front.rect('brown', at(c0), at(c1), z0, z1, D + 0.05)
    // Recessed door at the north end.
    front.rect('white', at(6.95), at(8.45), 0, 3.62, -0.9); front.cross('white', at(6.95), 0, 3.62, -0.9, 0, true); front.cross('white', at(8.45), 0, 3.62, -0.9, 0, false); front.level('white', at(6.95), at(8.45), 3.62, -0.9, 0, false)
    front.rect('brown', at(7.2), at(8.2), 0, 2.85, -0.87); front.rect('window', at(7.32), at(8.08), 1.0, 2.7, -0.85)
  } else {
    front.rect('window', at(-8.45), at(8.45), 0, 3.85)
    for (const [y0, y1] of [[-8.45, -3.4], [3.35, 6.95]]) front.rect('brown', at(y0), at(y1), 0, sill(y0) + 0.25, 0.03)
    for (const y of [-3.4, 3.35, 6.95]) front.rect('brown', at(y) - 0.1, at(y) + 0.1, 0, 3.82, 0.04)
  }

  // ---- Top of the front, a wall as thick as its returns
  k.lid([[inner, S], [X, S], [X, N], [inner, N]], TOP, 'white')
  P.white.quad([inner, N, DECK], [inner, S, DECK], [inner, S, TOP], [inner, N, TOP])
  if (detail) k.course(crown, [[0, TOP - 0.42], [0.05, TOP - 0.38], [0.05, TOP - 0.06], [0, TOP]])

  // ---- Party walls: terra cotta for the depth of the front, then plain brick
  const r0 = inner - W
  south.rect('white', r0, south.L, 0, TOP); north.rect('white', 0, RET, 0, TOP)
  south.rect('brick', 0, r0, 0, BRICK); north.rect('brick', RET, north.L, 0, BRICK); west.rect('brick', 0, west.L, 0, BRICK)
  for (const [w, s0, s1] of [[south, 0, r0], [north, RET, north.L], [west, 0, west.L]] as [Wall, number, number][]) { w.level('white', s0, s1, BRICK, -0.35, 0); w.behind('brick', s0, s1, DECK, BRICK, -0.35) }
  // KRESS painted on the south wall: a dark field with a white border.
  {
    const sx = (x: number) => x - W, a = 14.95, b = 22.4, z0 = 16.2, z1 = 18.98, t = detail ? 0.1 : 0.14
    south.rect('paint', sx(a), sx(b), z0, z1, 0.02)
    for (const [x0, x1, y0, y1] of [[a + 0.06, b - 0.06, z1 - 0.06 - t, z1 - 0.06], [a + 0.06, b - 0.06, z0 + 0.06, z0 + 0.06 + t], [a + 0.06, a + 0.06 + t, z0 + 0.06 + t, z1 - 0.06 - t], [b - 0.06 - t, b - 0.06, z0 + 0.06 + t, z1 - 0.06 - t]]) south.rect('white', sx(x0), sx(x1), y0, y1, 0.03)
    for (const g of KRESS) plate(P.white, south, g.map(([y, z]) => [sx(15.65 + (y + 1.811) * 1.699), 16.62 + (z - 17.767) * 1.63]), 0.04)
  }

  // ---- Roof terrace
  k.lid([[W, S], [inner, S], [inner, N], [W, N]], DECK, 'roof')
  const hut = (x0: number, y0: number, x1: number, y1: number, h: number) => { const r: XY[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; P.brick.loft([r.map(([x, y]): V3 => [x, y, DECK]), r.map(([x, y]): V3 => [x, y, DECK + h])]); k.lid(r, DECK + h, 'roof') }
  hut(-15.5, -3.2, -3.4, 3.8, 3.0); hut(8.8, 6.1, 15.4, 8.8, 2.6); hut(-23.3, 5, -15.7, 8.8, 2.4); hut(-23.2, -8.4, -18.6, -4.3, 2.4)
  k.box([[0.5, -8.9], [0.9, -8.9], [0.9, 8.8], [0.5, 8.8]], DECK, DECK + 1.1, 'white')
  for (const [cx, cy, r, h] of [[6.6, 0.3, 1.95, 1.3], [-19.6, 0.3, 3.2, 1.9]]) {
    const q: V3[] = [[cx - r, cy - r, DECK + 0.4], [cx + r, cy - r, DECK + 0.4], [cx + r, cy + r, DECK + 0.4], [cx - r, cy + r, DECK + 0.4]], tip: V3 = [cx, cy, DECK + 0.4 + h]
    k.box(q.map(([x, y]): XY => [x, y]), DECK, DECK + 0.4, 'white')
    q.forEach((a, i) => P.glass.tri(a, q[(i + 1) % 4], tip))
    // White hips.
    if (detail) q.forEach((a) => { const n: XY = [(a[1] - cy) / r * 0.07, -(a[0] - cx) / r * 0.07], up = 0.06; P.white.quad([a[0] - n[0], a[1] - n[1], a[2] + up], [a[0] + n[0], a[1] + n[1], a[2] + up], [tip[0] + n[0], tip[1] + n[1], tip[2] + up], [tip[0] - n[0], tip[1] - n[1], tip[2] + up]) })
  }
  return k
}

if (import.meta.main) {
  for (const detail of [false, true]) await build(detail).write('gso-kress-building', `gso-kress-building${detail ? '.detail' : ''}.glb`, 0, 0)
}
