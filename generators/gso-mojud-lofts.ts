/**
 * MoJud Lofts, 1001 South Lindell Road, Greensboro, North Carolina: the Mock,
 * Judson, Voehringer Company Hosiery Mill, built 1927 to 1938, homes since the
 * 2020s. Original procedural geometry, CC0-1.0.
 *
 *   bun generators/gso-mojud-lofts.ts
 *
 * Writes the low model and, from the same massing, the detail model.
 *
 * IDENTITY: OSM way/885959654 at 1001 South Lindell Road, the block between
 *   Hiatt, Howard and Lindell streets that the National Register nomination
 *   describes. The boiler house with its chimney (way/885959653) stands apart
 *   across a drive and is left to the map.
 * Frame: x along the mill towards Howard Street, 6.2 degrees north of east, y
 *   across it, z up; placement bearing 353.8. Numbers are over the terrain
 *   grid's zero (254 m); GROUND, the lowest ground at the walls, becomes z = 0.
 *
 * PUBLISHED, nomination (April Montgomery, 2010), https://files.nc.gov/ncdcr/nr/GF7093.pdf:
 *   two storeys; the 1927 part nine bays wide and six deep, additions of 1928
 *   (nine bays), 1930 (22) and 1936 (eight), about 650 ft long; exposed concrete
 *   frame with full-height steel windows, solid brick and smaller windows in
 *   1936; tapestry brick on the front and the first bay of each side; stepped
 *   parapet, cast-stone sign and copings; three stair towers on the north side
 *   with a passage through each at the ground; stair towers on the south side;
 *   the one-storey store of 1938 with rounded corners and glass block.
 *   Architect/Builder: "Unknown", so nobody is credited.
 * PLAN: OSM, which the state aerials bear out to about a metre; skylight and
 *   stair heads from the latest aerial.
 * MEASURED, by solving photo 1 on the front's 32 m width (1 to 5 px in 1920):
 *   parapet 11 m over the pavement, 14 m at the top step (+/- 0.9), windows,
 *   door and sign panel. Photo 2 gives the store's height against it; photo 3
 *   the south block and stair tower; photos 4 to 7 the frame, its bays and brick.
 * PHOTOS (evidence), Wikimedia Commons:
 *   1. "Mock, Judson, Voehringer Company Hosiery Mill (Greensboro, North Carolina) 1.jpg",
 *      Rhpotter, 2010, CC BY-SA 3.0
 *   2. "... (Greensboro, North Carolina) 2.jpg", Rhpotter, 2010, CC BY-SA 3.0
 *   3. "The Mock, Judson, Voehringer Company Hosiery Mill (back).jpg"
 *   4. "The Mock, Judson, Voehringer Company Hosiery Mill from Howard Street.jpg"
 *   5. "The Mock, Judson, Voehringer Company Hosiery Mill with Sherman-Williams plant in the background.jpg"
 *   6. "The Mock, Judson, Voehringer Company Hosiery Mill.jpg"
 *   7. "Graffiti on the Mock, Judson, Voehringer Company Hosiery Mill.jpg"
 *      3 to 7: Cbboone07, 2021, CC BY-SA 4.0.
 *   Aerials: NC OneMap 2012-15, 2016-19 and latest, "free and unrestricted use".
 *
 * STATE: photos 1 and 2 show the front boarded up, 3 to 7 the works laid open
 *   during the conversion. No open photo shows it finished. The openings are
 *   drawn glazed, at the sizes the photos show, without graffiti; the glass, its
 *   bars, the front door's colour and the cleaned concrete are ESTIMATED.
 * SIGN: MOCK JUDSON VOEHRINGER CO. cut in the cast-stone panel, plain Roman
 *   capitals after photo 1, in the detail model only: too small from afar.
 * NIGHT: no night photo; only windows are lit, and the skylight stays dark.
 * BARE METAL: none. No lamp is shown by any photo of the finished building.
 * ESTIMATED: the windows of the 1936 part (nomination: smaller, bricked up, eight
 *   bays), the south side of the 1927 part above the store, the western south
 *   tower's windows, the two lower north towers' height (nomination: slightly
 *   lower than the roof).
 * LEFT OUT: the Lindell Road end's doors and hoist (no photo), the store's old
 *   sign boards, condensers on the roof, steps and ramps, pool and fences.
 */
import { Kit, type Hole, type Wall, type XY } from './dur-hill-building'
import { Pen, strokes } from './lettering'
import { finish, PALETTE } from './palette'
import type { V3 } from './mesh'

const GROUND = 7.2
const X0 = -99.2, X1 = 98.5, Y0 = -14.3, Y1 = 18, TOP = 19.9
/** Where the parts of 1927, 1928-30 and 1936 meet. */
const OLD = 72.3, NEW = -58
type Row = readonly [number, number]
const UP: Row = [14.8, 18.75], LOW: Row = [9.7, 13.5]

function build(fine: boolean) {
  const k = new Kit({
    brick: finish('red-brick', 0xad6756),
    tapestry: finish('tapestry-brick', 0x85584f),
    window: PALETTE.window,
    concrete: finish('concrete', 0xc6bdae),
    white: finish('white-roof', 0xeeebe4),
    shade: finish('shaded-passage', 0x5d5653),
    ...(fine ? {
      glass: finish('glass', 0x6f8796),
      frame: finish('steel-bars', 0x4f5459),
      stone: finish('cast-stone', 0xd8d3c7),
      carved: finish('carved-letters', 0x8d887e),
      door: finish('entrance', 0xb0704c),
      sill: finish('brick-sills', 0x8d5547),
    } : {}),
  }, 'brick', fine)
  const m = (name: string, low: string) => (fine ? name : low)
  const STONE = m('stone', 'concrete')
  const rect = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
  type Light = { s: number; w: number; row: Row; bars?: number; mat?: string }

  /** A stretch of wall with its windows, set back in the detail model and flat in the low one. */
  const front = (w: Wall, s0: number, s1: number, z1: number, lights: Light[], mat: string, z0 = GROUND) => {
    if (!fine) {
      w.rect(mat, s0, s1, z0, z1)
      for (const l of lights) w.rect(l.mat ?? 'window', l.s - l.w / 2, l.s + l.w / 2, l.row[0], l.row[1], 0.04)
      return
    }
    w.face(s0, s1, z0, z1, lights.map((l): Hole => ({ s: l.s, w: l.w, z0: l.row[0], z1: l.row[1], depth: 0.25, sheet: l.mat ?? 'window' })), mat)
    for (const l of lights) {
      const a = l.s - l.w / 2, b = l.s + l.w / 2, [lo, hi] = l.row, n = l.bars ?? 1, d = -0.2
      for (let i = 1; i < n; i++) { const s = a + ((b - a) * i) / n; w.rect('frame', s - 0.05, s + 0.05, lo, hi, d) }
      if (hi - lo > 2.4 && l.mat !== 'door') for (const f of [0.34, 0.72]) w.rect('frame', a, b, lo + (hi - lo) * f - 0.04, lo + (hi - lo) * f + 0.04, d + 0.01)
    }
  }
  /** Even bays between two distances along a wall. */
  const bays = (s0: number, s1: number, n: number, w: number, rows: Row[], bars = 2): Light[] =>
    Array.from({ length: n }, (_, i) => rows.map((row) => ({ s: s0 + ((i + 0.5) * (s1 - s0)) / n, w, row, bars }))).flat()

  // ---- The long sides
  const N = k.wall([X1, Y1], [X0, Y1]), S = k.wall([X0, Y0], [X1, Y0])
  const FIRST = 4.4
  for (const [w, at] of [[N, (x: number) => X1 - x], [S, (x: number) => x - X0]] as const) {
    const span = (a: number, b: number) => [Math.min(at(a), at(b)), Math.max(at(a), at(b))] as const
    const south = w === S, only = (l: Light[], hit: (s: number) => boolean) => l.filter((v) => !hit(v.s))
    // 1927: tapestry brick round the corner, then brick piers.
    let [a, b] = span(X1, X1 - FIRST)
    front(w, a, b, TOP, bays(a, b, 1, 2, south ? [UP] : [UP, LOW]), 'tapestry')
    ;[a, b] = span(X1 - FIRST, OLD)
    front(w, a, b, TOP, bays(a, b, 5, 3.4, south ? [[15.2, 18.75]] : [UP, LOW]), 'brick')
    // 1928 and 1930: the concrete frame, brick below the sills. Towers and the south block hide some bays.
    ;[a, b] = span(OLD, NEW)
    const hidden = (s: number) => { const x = south ? s + X0 : X1 - s; return (south ? [[-68.3, -59], [-11.7, 22.3], [25.4, 38.9]] : [[25.6, 34.4], [-51.4, -46.6]]).some(([p, q]) => x > p - 1.75 && x < q + 1.75) }
    front(w, a, b, TOP, only(bays(a, b, 31, 3.42, [UP, LOW]), hidden), 'concrete')
    w.rect('brick', a, b, GROUND + (fine ? 0.9 : 0), LOW[0] - 0.1, 0.05)
    if (fine) { w.level('brick', a, b, LOW[0] - 0.1, 0, 0.05); w.level('brick', a, b, GROUND + 0.9, 0, 0.05, false); w.block('concrete', a, b, TOP - 0.35, TOP, 0, 0.12, true) }
    // 1936: solid brick and smaller windows.
    ;[a, b] = span(NEW, X0)
    front(w, a, b, TOP, only(bays(a, b, 8, 2.5, [[15.3, 18.1], [10.2, 13]]), (s) => { const x = south ? s + X0 : X1 - s; return south ? x > -70 : x < -92 }), 'brick')
  }
  k.wall([X0, Y1], [X0, Y0]).rect('brick', 0, Y1 - Y0, GROUND, TOP)
  k.roof(rect(X0, X1, Y0, Y1), TOP, TOP - 0.45, 0.4, 'white', 0.08, 'concrete')

  // ---- The front to Howard Street: y runs from the south
  const E = k.wall([X1, Y0], [X1, Y1]), y = (v: number) => v - Y0
  const PAV = [-5.9, 9.8] as const
  const pane = (a: number, b: number, row: Row, bars = 1, mat?: string): Light => ({ s: y((a + b) / 2), w: b - a, row, bars, mat })
  const flank = (a: number, b: number) => [pane(a, b, UP, 2), pane(a, b, LOW, 2)]
  front(E, 0, y(PAV[0]), TOP, [...flank(-12.6, -10.75), ...flank(-9.45, -7.55)], 'tapestry')
  front(E, y(PAV[1]), E.L, TOP, [...flank(11.15, 13), ...flank(14.35, 16.2)], 'tapestry')
  const P = E.out(0.25), HI: Row = [16.05, 18.93], LO: Row = [10.6, 13.52]
  front(P, y(PAV[0]), y(PAV[1]), 21.06, [
    pane(-4.2, -3.1, HI), pane(-1.65, -0.5, HI), pane(1.1, 3, HI, 2), pane(4.65, 5.72, HI), pane(7.2, 8.3, HI),
    pane(-4.05, -2.95, LO), pane(-1.5, -0.4, LO), pane(1.2, 3.1, LO, 2),
    pane(4, 4.7, [9.7, 11.8]), pane(5.8, 7.5, [9.4, 11.8], 2, m('door', 'shade')), pane(8.65, 9.35, [9.7, 11.8]),
  ], 'tapestry')
  for (const s of PAV) P.cross('tapestry', y(s), GROUND, 21.06, -0.65, 0, s === PAV[1])
  // The parapet climbs in steps to the middle, under cast-stone copings.
  const steps = [[-5.9, -4.4, 21.06], [-4.4, 0.56, 21.6], [0.56, 4.2, 22.84], [4.2, 8.2, 21.6], [8.2, 9.8, 21.06]]
  for (const [a, b, z] of steps) {
    if (z > 21.06) P.rect('tapestry', y(a), y(b), 21.06, z)
    P.behind('tapestry', y(a), y(b), TOP - 0.45, z, -0.65)
    P.cross('tapestry', y(a), TOP, z, -0.65, 0, false); P.cross('tapestry', y(b), TOP, z, -0.65, 0, true)
    if (fine) { P.block('stone', y(a) - 0.05, y(b) + 0.05, z, z + 0.16, -0.7, 0.06, true); P.behind('stone', y(a) - 0.05, y(b) + 0.05, z, z + 0.16, -0.7) } else P.level(STONE, y(a), y(b), z, -0.65, 0)
  }
  if (fine) for (const [a, b] of [[Y0, PAV[0]], [PAV[1], Y1]]) E.block('stone', y(a), y(b), TOP, TOP + 0.14, -0.4, 0.06, true)
  // Cast-stone sign.
  P.block(STONE, y(-3.5), y(7.4), 19.81, 20.82, 0, 0.06, true)
  if (fine) {
    for (const z of [19.98, 20.6]) P.rect('carved', y(-3.3), y(7.2), z, z + 0.03, 0.075)
    const pen = new Pen(), h = 0.36
    let u = 0
    for (const c of 'MOCK JUDSON VOEHRINGER CO.') { if (c === ' ') { u += 0.55; continue } const g = new Pen(), w = glyph(g, c); pen.add(g, u, 0); u += w + 0.42 }
    const fit = (6.5 + 2.55) / h / (u - 0.42)
    strokes(k.parts.carved, pen.paths, { width: 0.12, depth: 0, flat: true, place: (a, b, w) => P.p(y(-2.55) + a * fit * h, 20.13 + b * h, 0.08 + w) })
    // Brick pilasters with cast-stone caps beside the door, and its steps.
    for (const a of [5.25, 7.65]) { P.block('tapestry', y(a), y(a + 0.4), GROUND, 11.9, 0, 0.15); P.block('stone', y(a) - 0.05, y(a + 0.4) + 0.05, 11.9, 12.1, 0, 0.2, true) }
    for (let i = 0; i < 6; i++) P.block('concrete', y(5.2), y(8.1), GROUND, 9.35 - i * 0.17, i * 0.3, (i + 1) * 0.3)
    // Sills under the front's windows.
    for (const [w, a, b, z] of [[E, -12.6, -10.75, UP[0]], [E, -9.45, -7.55, UP[0]], [E, 11.15, 13, UP[0]], [E, 14.35, 16.2, UP[0]], [P, -4.2, -3.1, HI[0]], [P, -1.65, -0.5, HI[0]], [P, 1.1, 3, HI[0]], [P, 4.65, 5.72, HI[0]], [P, 7.2, 8.3, HI[0]], [P, -4.05, -2.95, LO[0]], [P, -1.5, -0.4, LO[0]], [P, 1.2, 3.1, LO[0]]] as const) w.block('sill', y(a) - 0.05, y(b) + 0.05, z - 0.14, z, 0, 0.07, true)
  }

  // ---- The store of 1938, both front corners rounded, a little before the mill's front
  const G = 14.7, sx = 68.5, sy = -25.3, ey = -13.5, f = 99.1, n = fine ? 5 : 2
  const turn = (cx: number, cy: number, r: number, from: number): XY[] => Array.from({ length: n + 1 }, (_, i) => { const a = from + ((i / n) * Math.PI) / 2; return [cx + r * Math.cos(a), cy + r * Math.sin(a)] })
  const near = turn(f - 0.9, sy + 0.9, 0.9, -Math.PI / 2), far = turn(f - 0.6, ey - 0.6, 0.6, 0)
  k.wall([sx, sy], near[0]).rect('brick', 0, near[0][0] - sx, GROUND, G)
  k.wall([sx, Y0], [sx, sy]).rect('brick', 0, Y0 - sy, GROUND, G)
  for (const c of [near, far]) c.slice(1).forEach((p, i) => { const w = k.wall(c[i], p); w.rect('tapestry', 0, w.L, GROUND, G) })
  const shop = k.wall(near[n], far[0])
  front(shop, 0, shop.L, G, [{ s: 2.3, w: 3.2, row: [9.9, 12.2] }, { s: 5.1, w: 1.6, row: [9.3, 12.2], bars: 2, mat: m('door', 'shade') }, { s: 7.9, w: 3.2, row: [9.9, 12.2] }], 'tapestry')
  if (fine) shop.block('sill', 0.6, 9.6, 12.55, 14, 0, 0.05, true)
  const lot: XY[] = [[sx, sy], ...near, ...far, [X1, ey], [X1, Y0], [sx, Y0]]
  k.box(lot, G, G + 0.12, STONE, 'white', true)

  // ---- Stair towers and the south block
  const tower = (a: number, b: number, c: number, d: number, top: number, mat: string) => {
    const R = rect(a, b, c, d); k.roof(R, top, top - 0.4, 0.35, 'white', 0.08, 'concrete')
    return k.ring(R).map((w) => ({ w, mat, top }))
  }
  const plain = (w: Wall, top: number, lights: Light[], mat = 'brick') => front(w, 0, w.L, top, lights, mat)
  /** Exposed concrete posts and beams over brick. */
  const grid = (w: Wall, posts: number[], beams: Row[], top: number) => {
    for (const s of posts) w.rect('concrete', Math.max(0, s - 0.28), Math.min(w.L, s + 0.28), GROUND, top, 0.05)
    for (const [a, b] of beams) w.rect('concrete', 0, w.L, a, b, 0.055)
  }
  const B: Row[] = [[13.5, 14.4], [18.9, TOP - 0.1]]
  // North: a passage runs through each at the ground, along the mill.
  for (const [a, b, d, top] of [[25.6, 34.4, 26.9, TOP], [-51.4, -46.6, 25.7, 18.9], [-98.5, -93.6, 25.2, 18.9]]) {
    const [, e, north, west] = tower(a, b, Y1, d, top, 'brick'), wide = b - a > 6, L = d - Y1
    const pass = (s: number): Light => ({ s, w: L * 0.52, row: [GROUND, 10.3], mat: 'shade' })
    const small = wide ? 2.1 : 1.3
    plain(e.w, top, [pass(L * 0.68), ...[0.27, 0.75].flatMap((q) => [{ s: L * q, w: small, row: [14.9, wide ? 18.2 : 17] as Row }, { s: L * q, w: small, row: [11, 13.2] as Row }])])
    plain(west.w, top, [pass(L * 0.32), ...[0.25, 0.73].flatMap((q) => [{ s: L * q, w: small, row: [15, 17] as Row }, { s: L * q, w: small, row: [11, 13.2] as Row }])])
    const NL = north.w.L
    plain(north.w, top, [0.27, 0.74].flatMap((q) => [{ s: NL * q, w: NL * 0.24, row: [14.6, 16.6] as Row }, { s: NL * q, w: NL * 0.24, row: [11, 13.2] as Row }]))
    const beams: Row[] = [[13.5, 14.3], [top - 1, top - 0.1]]
    grid(north.w, [0, NL / 2, NL], fine ? [...beams, [10.35, 10.75], [16.9, 17.2]] : beams, top - 0.1); grid(e.w, [0.1, L / 2, L], beams, top - 0.1); grid(west.w, [0, L / 2, L], beams, top - 0.1)
  }
  // South, by the front: three bays, the eastern one open wide.
  {
    const [s, e, , w] = tower(25.4, 38.9, -22.1, Y0, TOP, 'brick'), q = s.w.L / 3
    plain(s.w, TOP, [...[0.45, 1.45].flatMap((v) => [{ s: v * q, w: 0.8, row: [16.7, 18.3] as Row }, { s: v * q, w: 0.8, row: [11, 12.7] as Row }]), { s: 2.5 * q, w: 3.7, row: [13.95, 16.2], bars: 2 }, { s: 2.5 * q, w: 3.7, row: [10.8, 13.1], bars: 2 }])
    grid(s.w, [0, q, 2 * q, 3 * q], [[13.4, 13.75], [16.35, 16.65], [19, TOP - 0.1]], TOP - 0.1)
    plain(e.w, TOP, [{ s: 2, w: 0.8, row: [15.3, 16.8] }]); grid(e.w, [0, e.w.L / 2, e.w.L], [B[1]], TOP - 0.1)
    plain(w.w, TOP, []); grid(w.w, [0, w.w.L], [B[1]], TOP - 0.1)
  }
  {
    const [s, e, , w] = tower(-68.3, -59, -22.9, Y0, TOP, 'brick'), q = s.w.L / 2
    plain(s.w, TOP, [0.5, 1.5].flatMap((v) => [{ s: v * q, w: 1.2, row: [15.2, 17.2] as Row }, { s: v * q, w: 1.2, row: [10.8, 12.8] as Row }]))
    grid(s.w, [0, q, 2 * q], B, TOP - 0.1); plain(e.w, TOP, []); plain(w.w, TOP, []); for (const v of [e.w, w.w]) grid(v, [0, v.L / 2, v.L], B, TOP - 0.1)
  }
  {
    const [s, e, , w] = tower(-11.7, 22.3, -21, Y0, TOP - 0.15, 'brick')
    plain(s.w, TOP - 0.15, [0.147, 0.265, 0.39, 0.51, 0.63, 0.745, 0.915].flatMap((v) => [{ s: v * s.w.L, w: 0.95, row: [15.5, 17.1] as Row }, { s: v * s.w.L, w: 0.95, row: [12.6, 13.8] as Row }]))
    plain(e.w, TOP - 0.15, [{ s: 3.5, w: 0.8, row: [15.5, 17.1] }]); plain(w.w, TOP - 0.15, [])
  }

  // ---- On the roof: the long skylight, stair and lift heads
  const R = TOP - 0.45, sky = rect(4, 21.4, -4, 0.6)
  k.box(sky, R, R + 0.5, 'concrete', m('glass', 'shade'))
  if (fine) { const w = k.wall([4, -4], [21.4, -4]); for (let i = 1; i < 11; i++) w.level('frame', (i * w.L) / 11 - 0.06, (i * w.L) / 11 + 0.06, R + 0.52, -4.6, 0); w.level('white', 0, w.L, R + 0.53, -2.45, -2.15) }
  for (const [a, b, c, d, h] of [[94.6, 97.8, 0.4, 5.5, 1.6], [-8, -5, 1, 3.4, 1.1], [66, 68.6, 1.6, 3.8, 1.1], [-58.5, -55, 0.4, 2.2, 1.1]]) k.box(rect(a, b, c, d), R, R + h, 'white')
  if (fine) for (const x of [OLD, -22, -60.3]) k.box(rect(x - 0.2, x + 0.2, Y0 + 0.4, Y1 - 0.4), R, R + 0.3, 'white')
  return k
}

/** The sign's plain Roman capitals in a unit height; returns the width. */
function glyph(q: Pen, c: string): number {
  switch (c) {
    case 'M': q.moveTo([0, 0]).lineTo([0.08, 1]).lineTo([0.44, 0.05]).lineTo([0.8, 1]).lineTo([0.88, 0]); return 0.88
    case 'O': q.circle([0.42, 0.5], 0.42, 0.5, 12); return 0.84
    case 'C': q.moveTo([0.74, 0.82]).quadTo([0.62, 1], [0.42, 1], 2).quadTo([0, 1], [0, 0.5], 3).quadTo([0, 0], [0.42, 0], 3).quadTo([0.62, 0], [0.74, 0.18], 2); return 0.74
    case 'K': q.moveTo([0, 0]).lineTo([0, 1]); q.moveTo([0.56, 1]).lineTo([0, 0.42]); q.moveTo([0.2, 0.62]).lineTo([0.62, 0]); return 0.62
    case 'J': q.moveTo([0.35, 1]).lineTo([0.35, 0.25]).quadTo([0.33, 0], [0, 0.02], 3); return 0.35
    case 'U': q.moveTo([0, 1]).lineTo([0, 0.3]).quadTo([0, 0], [0.32, 0], 3).quadTo([0.64, 0], [0.64, 0.3], 3).lineTo([0.64, 1]); return 0.64
    case 'D': q.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.28, 1]).quadTo([0.72, 1], [0.72, 0.5], 3).quadTo([0.72, 0], [0.28, 0], 3).lineTo([0, 0]); return 0.72
    case 'S': q.moveTo([0.46, 0.82]).quadTo([0.4, 1], [0.24, 1], 2).quadTo([0.02, 1], [0.02, 0.76], 2).quadTo([0.02, 0.58], [0.25, 0.51], 2).quadTo([0.5, 0.44], [0.5, 0.24], 2).quadTo([0.5, 0], [0.25, 0], 2).quadTo([0.06, 0], [0, 0.2], 2); return 0.5
    case 'N': q.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.68, 0]).lineTo([0.68, 1]); return 0.68
    case 'V': q.moveTo([0, 1]).lineTo([0.36, 0]).lineTo([0.72, 1]); return 0.72
    case 'E': q.moveTo([0.48, 1]).lineTo([0, 1]).lineTo([0, 0]).lineTo([0.5, 0]); q.moveTo([0, 0.52]).lineTo([0.4, 0.52]); return 0.5
    case 'H': q.moveTo([0, 0]).lineTo([0, 1]); q.moveTo([0.66, 0]).lineTo([0.66, 1]); q.moveTo([0, 0.52]).lineTo([0.66, 0.52]); return 0.66
    case 'R': q.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.26, 1]).quadTo([0.52, 1], [0.52, 0.74], 2).quadTo([0.52, 0.48], [0.26, 0.48], 2).lineTo([0, 0.48]); q.moveTo([0.26, 0.48]).lineTo([0.58, 0]); return 0.58
    case 'I': q.moveTo([0, 0]).lineTo([0, 1]); return 0
    case 'G': q.moveTo([0.72, 0.82]).quadTo([0.6, 1], [0.42, 1], 2).quadTo([0, 1], [0, 0.5], 3).quadTo([0, 0], [0.42, 0], 3).quadTo([0.74, 0], [0.74, 0.2], 2).lineTo([0.74, 0.44]).lineTo([0.48, 0.44]); return 0.74
    case '.': q.moveTo([0, 0]).lineTo([0, 0.12]); return 0
    default: throw new Error(`no letter ${c}`)
  }
}

if (import.meta.main) {
  const id = 'gso-mojud-lofts'
  for (const fine of [false, true]) {
    const k = build(fine)
    for (const p of Object.values(k.parts)) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] -= GROUND
    await k.write(id, `${id}${fine ? '.detail' : ''}.glb`, 0, 0)
  }
}
