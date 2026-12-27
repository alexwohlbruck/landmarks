/**
 * Mutual Tower (built as the North Carolina Mutual Life Insurance Company
 * Building; later Legacy Tower and Tower at Mutual Plaza), 411 West Chapel
 * Hill Street, Durham, North Carolina. Welton Becket and Associates with
 * M. A. Ham Associates, 1963-65. Original procedural geometry, CC0-1.0.
 *
 *   bun generators/dur-mutual-building.ts
 *
 * Storey-deep precast trusses are stacked like trays, each with a thin ledge
 * at its top and bottom, with a storey of set-back ribbon windows between
 * them. Two piers a side run from the plaza to the roof. The floors were
 * meant to hang free at the corners; they sagged, and the corner posts were
 * added later. x is east, y north, z up from the lowest ground; the frame is
 * turned 0.85 degrees, as OSM's outline.
 *
 * PLAN: OSM way/30840645 for the place (36.2 m, the mean of its 34.9 x 37.4,
 *   which is drawn a little out of square). NC OneMap orthophotos of 2010 to
 *   2024 show a square: 36.7 m at the roof, 36.0 less the roof's own scale.
 * HEIGHTS (no lidar covers Durham; no published figure found, only 14 storeys):
 *   measured, by a joint camera fit of photos 1, 2 and 3 (2-4 px in 1920) and
 *     faces flattened to a metre grid: cornice 59.3 m above the plaza, trusses
 *     5.95 m deep every 8.35 m (two storeys of 4.17). Photo 4, a telephoto,
 *     gives 56.5 from cornice to lowest ledge against 56.15. Error about 1 m
 *     on the whole, 0.15 m between neighbours. The two agree with 14 storeys.
 *   ribs, windows and piers lie on one 2.09 m grid from the middle of a side.
 *   the plaza is set 3.6 m above the lowest ground: it stands six steps, about
 *     1 m, above the drive (photo 2), and the terrain has the drive at 2.7.
 *   sign board: 3.0 to 5.2 m above the cornice (photo 4, corrected for its
 *     set-back; in photo 1 only the letters' tops clear the cornice).
 * COLOUR: bare tan concrete in every open photo, but coated near-white since
 *   (approved 2023, see Wikipedia). The NC OneMap orthophoto of February 2024
 *   shows the white coat; that of 2020-23 still shows tan. The exact white is
 *   estimated: the aerial is burnt out there.
 * SIGN, beyond STYLE.md "Famous signs", as the owner asked for real lettering:
 *   "N C MUTUAL LIFE" on all four sides of the penthouse, traced from photo 4.
 *   Open photos show it on the north, east and west in September and November
 *   2019 (6, 7) and on the south in 2013 (5); the letters' tops look the same
 *   on all four edges in the February 2024 aerial; ABC11 reported in 2025 that
 *   the sign "will not change for now". DOUBT: Wikipedia says two sides lost
 *   their letters, but cites a plan of 2018 that the 2019 photos contradict.
 *   The low stone name wall on the lawn names the insurer of 2019, stands
 *   apart from the building and is left out.
 * ESTIMATED: the east terrace's far end and railings (aerials and photo 4);
 *   the roof plant; the lowest truss is louvred on the south as on the east.
 * METAL: none; the concrete is coated and the window frames are dark.
 * NIGHT: no open night photo, so the letters do not glow; windows do.
 *
 * PHOTOS (evidence)
 *   Warren LeMay, CC0, 1 September 2019, https://commons.wikimedia.org/wiki/File:
 *     North_Carolina_Mutual_Life_Tower,_Durham,_NC_(49140303111).jpg (1, NW),
 *     _(49140294271).jpg (2, north), _(49140486252).jpg (3, north),
 *     North_Carolina_Mutual_Life_Tower_from_Main_Street,_Brightleaf,_Durham,_NC_(49140258451).jpg (6)
 *   James Willamor, CC BY-SA 2.0: https://www.flickr.com/photos/81464596@N00/12841206025 (4, east)
 *   Atlpedia, CC BY-SA 3.0: File:Durham_downtown_North_Carolina_Mutual_Life_Insurance_Company_Building.jpg (5)
 *   Indy beetle, CC0, November 2019: File:NC_Mutual_Life_building.jpg (7)
 * Aerials: NC OneMap, terms: free and unrestricted use.
 */
import { type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { Kit, type XY, type Wall } from './dur-hill-building'

/** Half the side, at the faces of the ledges. */
const H = 18.1
/** Every height below was read from the plaza's own datum. */
const UP = 1.95
const PLAZA = 3.6, CORNICE = 61 + UP
/** Tops of the trusses, from the top one down, and their bottoms. */
const TRUSS = [52.8, 44.5, 36.2, 27.9, 19.5, 10.95].map((t, i) => [t + UP, [46.85, 38.5, 30.2, 21.85, 13.35, 4.85][i] + UP])
const LEDGE = 0.42, WALL = 0.55, RIB = 0.14, GLASS = 1.3, GRID = 2.09, PIER = [10.95, 12.55]

/** The sign's letters in cap heights: convex pieces of each, and its left edge in metres. */
type P2 = [number, number]
const rect = (a: number, b: number, c: number, d: number): P2[] => [[a, c], [b, c], [b, d], [a, d]]
/** Pieces of a curved stroke between two ellipses about (cx, cy). */
const bow = (cx: number, cy: number, rx: number, ry: number, w: number, a0: number, a1: number, n: number): P2[][] =>
  Array.from({ length: n }, (_, i) => {
    const at = (k: number, r: number): P2 => { const a = (a0 + (a1 - a0) * k / n) * Math.PI / 180; return [cx + (rx - r) * Math.cos(a), cy + (ry - r) * Math.sin(a)] }
    return [at(i, 0), at(i + 1, 0), at(i + 1, w), at(i, w)]
  })
const letters = (n: number): Record<string, P2[][]> => ({
  N: [rect(0, 0.25, 0, 1), rect(0.67, 0.92, 0, 1), [[0.25, 0.62], [0.67, 0], [0.67, 0.38], [0.25, 1]]],
  C: bow(0.47, 0.5, 0.47, 0.52, 0.24, 38, 322, n + 2),
  M: [rect(0, 0.23, 0, 1), rect(0.87, 1.1, 0, 1), [[0.23, 0.62], [0.43, 0], [0.55, 0], [0.55, 0.32], [0.33, 1], [0.23, 1]], [[0.87, 1], [0.77, 1], [0.55, 0.32], [0.55, 0], [0.67, 0], [0.87, 0.62]]],
  U: [rect(0, 0.25, 0.38, 1), rect(0.62, 0.87, 0.38, 1), ...bow(0.435, 0.38, 0.435, 0.4, 0.24, 180, 360, n)],
  T: [rect(0, 0.83, 0.79, 1), rect(0.29, 0.54, 0, 0.79)],
  A: [[[0, 0], [0.25, 0], [0.475, 0.74], [0.475, 1], [0.34, 1]], [[0.95, 0], [0.61, 1], [0.475, 1], [0.475, 0.74], [0.7, 0]], [[0.311, 0.2], [0.639, 0.2], [0.584, 0.38], [0.366, 0.38]]],
  L: [rect(0, 0.25, 0, 1), rect(0.25, 0.75, 0, 0.21)],
  I: [rect(0, 0.25, 0, 1)],
  F: [rect(0, 0.25, 0, 1), rect(0.25, 0.74, 0.79, 1), rect(0.25, 0.68, 0.41, 0.6)],
  E: [rect(0, 0.25, 0, 1), rect(0.25, 0.76, 0.79, 1), rect(0.25, 0.7, 0.41, 0.6), rect(0.25, 0.77, 0, 0.21)],
})
const WORD: [string, number][] = [['N', 1.13], ['C', 3.94], ['M', 6.69], ['U', 9.11], ['T', 10.96], ['U', 12.79], ['A', 14.56], ['L', 16.58], ['L', 18.93], ['I', 20.6], ['F', 21.46], ['E', 23.1]]

function build(detail: boolean) {
  const swatches: Record<string, MaterialSpec> = {
    white: finish('coated-precast', 0xefece5),
    window: PALETTE.window,
    louvre: finish('louvre', 0x5b5c60),
    board: finish('sign-board', 0x54565a),
    roof: { ...PALETTE.roof, color: 0xc9cbca },
    plaza: finish('plaza', 0xd3c5b1),
    ...(detail ? { frame: finish('dark-frame', 0x484f5a), entrance: { ...PALETTE.entrance, color: 0xa9bcc2 } } : {}),
  }
  const k = new Kit(swatches, 'white', detail)
  /** A square of half-side h with its corners cut by c, counter-clockwise. */
  const cut = (h: number, c: number): XY[] => [[h, h - c], [h - c, h], [c - h, h], [-h, h - c], [-h, c - h], [c - h, -h], [h - c, -h], [h, c - h]]
  const at = (r: XY[], z: number) => r.map(([x, y]) => [x, y, z] as V3)
  const ledge = cut(H, 1), core = cut(H - WALL, 0.55), glass = cut(H - GLASS - 0.05, 0.4)
  const sides = (h: number): Wall[] => [k.wall([h, h], [-h, h]), k.wall([-h, h], [-h, -h]), k.wall([-h, -h], [h, -h]), k.wall([h, -h], [h, h])]
  const S = sides(H)

  // ---- The trays: seven of them, the top one the louvred plant storey.
  const levels: [number, number, boolean][] = [[CORNICE, 54.95 + UP, true], ...TRUSS.map(([t, b]) => [t, b, false] as [number, number, boolean])]
  levels.forEach(([top, bottom, plant], n) => {
    k.parts.white.loft([
      at(glass, bottom), at(ledge, bottom), at(ledge, bottom + LEDGE), at(core, bottom + LEDGE),
      at(core, top - LEDGE), at(ledge, top - LEDGE), at(ledge, top), at(n ? glass : cut(H - 1.4, 0.4), top),
    ])
    S.forEach((w, side) => {
      // Louvres fill the plant storey, and the lowest tray south and east.
      const slats = plant || (n === 6 && side > 1)
      const [lo, hi] = slats ? [bottom + 1, top - 1.15] : [top - 4.35, top - 2.15], mat = slats ? 'louvre' : 'window'
      const mid = H, half = slats ? 0.8 : 0.63
      if (detail) {
        for (let i = -8; i < 8; i++) {
          // The panes beside a pier are cut off by it.
          const c = mid + GRID * (i + 0.5)
          let a = c - half, b = c + half
          for (const p of [PIER, [2 * H - PIER[1], 2 * H - PIER[0]]]) { if (a < p[0] && b > p[0]) b = p[0]; if (a < p[1] && b > p[1]) a = p[1] }
          if (b - a > 0.1) w.rect(mat, a, b, lo, hi, -WALL + 0.03)
        }
        for (let i = -8; i <= 8; i++) {
          if (Math.abs(i) === 3) continue
          const c = mid + GRID * i, z0 = bottom + LEDGE, z1 = top - LEDGE
          w.rect('white', c - 0.25, c + 0.25, z0, z1, -RIB)
          w.cross('white', c - 0.25, z0, z1, -WALL, -RIB, false); w.cross('white', c + 0.25, z0, z1, -WALL, -RIB, true)
        }
        if (slats) for (let i = -8; i < 8; i++) if (Math.abs(i + 0.5) !== 3.5 && Math.abs(i + 0.5) !== 2.5) w.rect('white', mid + GRID * (i + 0.5) - 0.8, mid + GRID * (i + 0.5) + 0.8, hi - 0.62, hi - 0.38, -WALL + 0.16)
      } else {
        // Panes in twos, and in one where a pier cuts a pair.
        for (const [a, b] of [[-7.85, -5.85], [-5.45, -3.45], [-2.55, -1.1], [-0.75, 0.75], [1.1, 2.55], [3.45, 5.45], [5.85, 7.85]]) w.rect(mat, mid + GRID * a, mid + GRID * b, lo, hi, -WALL + 0.05)
      }
    })
    // Ribbon windows and corner posts in the open storey below.
    const floor = n < 6 ? levels[n + 1][0] : PLAZA
    sides(H - GLASS).forEach((w) => {
      w.rect('window', 0, w.L, floor, bottom)
      if (!detail) return
      const bays = [[1, PIER[0] - GLASS], [PIER[1] - GLASS, w.L - PIER[1] + GLASS], [w.L - PIER[0] + GLASS, w.L - 1]]
      for (const [a, b] of bays) for (let j = 1; j < 7; j++) { const s = a + (b - a) * j / 7; w.rect('frame', s - 0.06, s + 0.06, floor, bottom, 0.03) }
    })
    for (const [sx, sy] of [[1, 1], [-1, 1], [-1, -1], [1, -1]]) {
      const q = H - 0.38, pts: XY[] = [[q, H - 2.05], [q, q - 0.95], [q - 0.95, q], [H - 2.05, q]]
      const ring = [[H - GLASS, H - 2.05] as XY, ...pts, [H - 2.05, H - GLASS] as XY].map(([x, y]) => [x * sx, y * sy] as XY)
      if (sx * sy < 0) ring.reverse()
      for (let j = 0; j < 5; j++) { const w = k.wall(ring[j], ring[j + 1]); w.rect('white', 0, w.L, floor, bottom) }
    }
  })

  // ---- Two piers a side, from the plaza to the roof.
  for (const w of S) for (const a of [PIER[0], w.L - PIER[1]]) {
    const b = a + PIER[1] - PIER[0]
    w.rect('white', a, b, PLAZA, CORNICE + 0.04, 0.05)
    w.cross('white', a, PLAZA, CORNICE + 0.04, -GLASS, 0.05, false); w.cross('white', b, PLAZA, CORNICE + 0.04, -GLASS, 0.05, true)
    w.level('white', a, b, CORNICE + 0.04, -0.6, 0.05)
  }

  // ---- The roof, its penthouse and the sign round it.
  const inner = cut(H - 1.4, 0.4), DECK = CORNICE - 0.7
  for (let i = 0; i < 8; i++) { const w = k.wall(inner[(i + 1) % 8], inner[i]); w.rect('white', 0, w.L, DECK, CORNICE) }
  k.lid(inner, DECK, 'roof')
  const sq = (h: number): XY[] => [[h, -h], [h, h], [-h, h], [-h, -h]]
  const LOW = CORNICE + 3, HIGH = CORNICE + 5.2, ROOF = HIGH - 1.2, B = 12.8
  k.parts.white.loft([at(sq(12.2), DECK), at(sq(12.2), LOW)])
  k.parts.board.loft([at(sq(12.2), LOW), at(sq(B), LOW), at(sq(B), HIGH), at(sq(B - 0.3), HIGH), at(sq(B - 0.3), ROOF)])
  k.lid(sq(B - 0.3), ROOF, 'roof')
  // Two ranges of windows under the sign on the east.
  if (detail) for (const [a, b] of [[7.7, 12.15], [13.1, 17.6]]) sides(12.2)[3].rect('window', a, b, LOW - 2.9, LOW - 1.7, 0.04)
  const CAP = 1.83, shapes = letters(detail ? 6 : 4)
  for (const w of sides(B)) for (const [c, s0] of WORD) for (const piece of shapes[c]) {
    // Seen from outside a wall runs left to right.
    const d = detail ? 0.3 : 0.1, p = piece.map(([u, v]) => [s0 * (w.L / 25.63) + u * CAP, LOW + 0.18 + v * CAP] as P2)
    for (let i = 1; i < p.length - 1; i++) k.parts.white.tri(w.p(p[0][0], p[0][1], d), w.p(p[i][0], p[i][1], d), w.p(p[i + 1][0], p[i + 1][1], d))
    if (detail) for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; k.parts.white.quad(w.p(a[0], a[1], 0), w.p(b[0], b[1], 0), w.p(b[0], b[1], d), w.p(a[0], a[1], d)) }
  }
  // Plant: the cooling tower's well, the lift house and two rows of units.
  const box = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, m: string, top = m) => k.box([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], z0, z1, m, top)
  box(-4.8, 5.4, -10.8, -4.2, ROOF, ROOF + 0.5, 'white', 'board')
  box(-5.4, 5, -4.1, 0.8, ROOF, ROOF + 0.9, 'white', 'roof')
  if (detail) { box(-9, -1.2, 7.6, 9.4, ROOF, ROOF + 0.8, 'louvre'); box(1.4, 9.2, 7.6, 9.4, ROOF, ROOF + 0.8, 'louvre'); box(-3.4, 2.4, 2, 5.4, ROOF, ROOF + 0.7, 'board') }

  // ---- The plaza the tower stands on, and the steps up to it on the north.
  const X0 = -20.6, X1 = 35.4, Y0 = -19.8, Y1 = 21.4
  box(X0, X1, Y0, Y1, 0, PLAZA, 'white', 'plaza')
  const steps = detail ? 5 : 2
  for (let i = 0; i < steps; i++) { const z = PLAZA - (i + 1) * 0.95 / (steps + 1), y = Y1 + 0.36 * 5 / steps * i; box(-5, 5, y, y + 0.36 * 5 / steps, 0, z, 'plaza') }
  if (detail) {
    // The doors in the middle of the north side, in a white frame.
    const n = sides(H - GLASS)[0], c = n.L / 2
    n.rect('white', c - 1.15, c + 1.15, PLAZA, PLAZA + 3.2, 0.06)
    n.rect('window', c - 0.95, c + 0.95, PLAZA + 2.5, PLAZA + 3.05, 0.09)
    for (const s of [-0.95, 0.07]) n.rect('entrance', c + s, c + s + 0.88, PLAZA + 0.12, PLAZA + 2.3, 0.09)
    // Dark railings along the terrace, open at the steps.
    const rail = (a: XY, b: XY) => {
      const w = k.wall(a, b), m = Math.max(1, Math.round(w.L / 3))
      w.block('frame', 0, w.L, PLAZA + 1, PLAZA + 1.1, -0.1, 0, true); w.behind('frame', 0, w.L, PLAZA + 1, PLAZA + 1.1, -0.1)
      for (let j = 0; j <= m; j++) { const s = Math.min(w.L - 0.1, w.L * j / m); w.block('frame', s, s + 0.1, PLAZA, PLAZA + 1, -0.1, 0); w.behind('frame', s, s + 0.1, PLAZA, PLAZA + 1, -0.1) }
    }
    const i = 0.2
    rail([X1 - i, Y0 + i], [X1 - i, Y1 - i]); rail([X1 - i, Y1 - i], [5.2, Y1 - i]); rail([-5.2, Y1 - i], [X0 + i, Y1 - i]); rail([X0 + i, Y1 - i], [X0 + i, Y0 + i]); rail([X0 + i, Y0 + i], [X1 - i, Y0 + i])
  }
  return k
}

for (const detail of [false, true]) await build(detail).write('Mutual Tower', `dur-mutual-building${detail ? '.detail' : ''}.glb`, 0, 0)
