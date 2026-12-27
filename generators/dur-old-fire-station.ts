/**
 * Old Fire Station No. 1 (the Tempest Building from about 1969), 102 City
 * Hall Plaza at North Mangum Street, Durham, North Carolina. Milburn, Heister
 * and Company, 1924; in service until the mid 1960s, rehabilitated 2007-2008.
 * Original procedural geometry, CC0-1.0.
 *
 *   bun generators/dur-old-fire-station.ts
 *
 * Writes the low model and the detail model. This is OSM way/34134046, not
 * way/34415895, which is the 1965 Fire Station No. 1 at 139 East Morgan.
 * x runs east along City Hall Plaza from the Mangum Street front (0), y is 0
 * on the plaza wall and negative behind it, bearing 3.8. Heights below are
 * above the pavement; LIFT makes up for the 0.3 m by which the map sinks a
 * model and the 0.1 m the site falls.
 *
 * MEASURED (no lidar covers Durham): one camera fit of three photos (f4, f5,
 *   f6 below), scaled by the roof's size in the aerials, 2 to 5 px rms:
 *   eaves 7.15, ridge 9.8, string course 4.3, tower eaves 15.5, all +/- 0.3 m;
 *   tower's peak 16.9. Second source: the bricks over the engine doors come
 *   out at 0.070 x 0.212 m, against 0.068 x 0.203 for American brick with its
 *   joint, so heights are at most 4 per cent too large. The register gives
 *   two storeys and a four-storey tower. Openings read off the rectified
 *   photos, +/- 0.1 m.
 * PLAN: the photos and NC OneMap aerials give the main block as 22.4 x 8.8 m
 *   where OSM has 20.8 x 9.6; the north and south walls and the rear block
 *   stand on the OSM outline, the front and east walls 0.5 and 1 m outside it.
 * ESTIMATED from the aerials: the flat roof behind the ridge (7.5 m), the
 *   small hipped lantern on it, the plant and the rear chimney (under 8.7 m,
 *   since f5 doesn't show it over the parapet).
 * INFERRED, no photo: the south and east walls, drawn plain.
 * LEFT OUT: the pizzeria's terrace wall, umbrellas and signs, the shop's
 *   round sign: tenants' things. The building has no name sign of its own.
 * NIGHT: no night photo, so only the windows glow.
 *
 * PHOTOS (evidence), https://commons.wikimedia.org/wiki/File:...
 *   Old_Fire_Station_Number_1,_Durham,_NC_(<n>).jpg, all Warren LeMay, CC0,
 *   2019: f2 49160855528, f3 49161336976, f4 49161337526, f5 49161572867,
 *   f6 49161574002
 * Aerials: NC OneMap, terms: free and unrestricted use.
 * PUBLISHED: Downtown Durham Historic District, additional documentation
 *   (2012), https://files.nc.gov/ncdcr/nr/DH1692ad.pdf; Open Durham.
 */
import { bars, block, box, emit, pane, poly, reveal, sheet, Sunk, undersides, beam, Wall, type Open, type P2 } from './dur-duke-memorial-church'
import type { V3 } from './mesh'
import { finish, PALETTE } from './palette'

const LIFT = 0.4, FOOT = -LIFT
const L = 22.42, B = -8.83
/** Eaves, ridge, and the ends of the ridge. */
const EAVE = 7.15, OVER = 0.88, RIDGE = 9.77, RY = -4.34, R0 = 4.43, R1 = 17.4
/** The tower. */
const TX = 4.59, TY = -8.43, TW = 3.71, TX1 = TX + TW, TY1 = TY - TW
/** The flat roof's cut into the south slope, and the rear block. */
const C0 = 8.3, C1 = 17.1, FLAT = 7.5, PAR = 8.05, SOUTH = -17.92
/** The model's origin in the frame above: the middle of the plan. */
const ANCHOR: P2 = [11.2, -8.9]

function build(D: boolean) {
  undersides(D)
  const part = () => new Sunk(FOOT)
  const joint = part(), red = part(), stone = part(), white = part(), glass = part(), slate = part(), dark = part(), pale = D ? part() : white, line = part(), brick = D ? part() : red

  /** A white-framed window: `cols` and `rows` of panes in each of `lights`. */
  const win = (w: Wall, u0: number, u1: number, z0: number, z1: number, lights = 1, cols = 3, rows = 4) => {
    const o: Open = { u: (u0 + u1) / 2, hw: (u1 - u0) / 2, z0, zs: z1 }, d = D ? -0.1 : 0.03, e = 0.09
    pane(white, w, o, d)
    const step = (u1 - u0 - e) / lights
    if (!D) { pane(glass, w, { ...o, hw: o.hw - e, z0: z0 + e, zs: z1 - e }, d + 0.03); return }
    for (let i = 0; i < lights; i++) {
      const p: Open = { u: u0 + e / 2 + (i + 0.5) * step + (lights > 2 ? (i % 2 ? -0.03 : 0.03) : 0), hw: step / 2 - (lights > 1 ? 0.09 : e / 2), z0: z0 + e, zs: z1 - e }
      pane(glass, w, p, d + 0.025)
      bars(white, w, p, Array.from({ length: cols - 1 }, (_, k) => -p.hw + ((k + 1) * 2 * p.hw) / cols), Array.from({ length: rows - 1 }, (_, k) => p.z0 + ((k + 1) * (p.zs - p.z0)) / rows), 0.04, d + 0.04)
    }
  }
  /** A wall with its windows cut in (detail) or laid on (low). */
  const wall = (w: Wall, z0: number, z1: number, list: number[][]) => {
    const holes = list.map(([a, b, c, d]): Open => ({ u: (a + b) / 2, hw: (b - a) / 2, z0: c, zs: d }))
    sheet(red, w, 0, w.len, z0, z1, D ? holes : [])
    list.forEach(([a, b, c, d, n, cols, rows], i) => { if (D) reveal(red, w, holes[i], 0, -0.1); win(w, a, b, c, d, n, cols, rows) })
  }
  const groove = (w: Wall, u0: number, u1: number, z: number) => { if (D) poly(line, [w.at(u0, z - 0.03, 0.01), w.at(u1, z - 0.03, 0.01), w.at(u1, z + 0.03, 0.01), w.at(u0, z + 0.03, 0.01)], w.n) }

  const west = new Wall([0, 0], [0, B]), north = new Wall([L, 0], [0, 0]), east = new Wall([L, B], [L, 0]), south = new Wall([0, B], [L, B])
  // ---- Upper storey: a ribbon of casements on Mangum Street, sashes on the plaza
  wall(west, 4.05, 7, [[0.63, 8.13, 4.87, 6.67, 12, 2, 5]])
  wall(north, 4.05, 7, [[2.05, 2.97], [3.37, 4.3], [5.65, 7.6, 2], [8.7, 10.65, 2], [11.75, 13.7, 2], [15, 15.95], [16.3, 17.3], [19.5, 22, 4]].map(([a, b, n = 1]) => [a, b, 4.95, 6.72, n, n === 4 ? 2 : 3, n === 4 ? 5 : 4]))
  groove(west, 0, west.len, 4.75); groove(north, 0, L, 4.8)

  // ---- Ground storey: pale terracotta round the engine doors, stucco elsewhere
  const doors: P2[] = [[0.4, 3.75], [5.15, 8.5]]
  sheet(stone, west, 0, west.len, FOOT, 4.05, D ? doors.map(([a, b]): Open => ({ u: (a + b) / 2, hw: (b - a) / 2, z0: 0, zs: 3.45 })) : [])
  /** Engine doors, now glazed panels: [left, right] of each leaf's glass. */
  const engine = (w: Wall, a: number, b: number, top: number, leaves: number[][], z0: number, z1: number) => {
    const o: Open = { u: (a + b) / 2, hw: (b - a) / 2, z0: 0, zs: top }, d = D ? -0.18 : 0.03
    if (D) reveal(stone, w, o, 0, d)
    pane(white, w, o, d)
    for (const [p, q, cols, rows] of leaves) {
      const g: Open = { u: (p + q) / 2, hw: (q - p) / 2, z0, zs: z1 }
      pane(glass, w, g, d + 0.03)
      if (D) bars(white, w, g, Array.from({ length: cols - 1 }, (_, k) => -g.hw + ((k + 1) * 2 * g.hw) / cols), Array.from({ length: rows - 1 }, (_, k) => z0 + ((k + 1) * (z1 - z0)) / rows), 0.05, d + 0.045)
    }
    if (D) for (let i = 0; i < leaves.length - 1; i++) { const u = (leaves[i][1] + leaves[i + 1][0]) / 2; poly(joint, [w.at(u - 0.012, 0, d + 0.02), w.at(u + 0.012, 0, d + 0.02), w.at(u + 0.012, top - 0.1, d + 0.02), w.at(u - 0.012, top - 0.1, d + 0.02)], w.n) }
  }
  engine(west, 0.4, 3.75, 3.45, [[0.53, 1.17, 2, 5], [1.52, 3.5, 6, 5]], 1.07, 3.17)
  engine(west, 5.15, 8.5, 3.45, [[5.35, 6.6, 4, 5], [6.98, 8.23, 4, 5]], 1.07, 3.17)
  pane(red, west, { u: 4.45, hw: 0.68, z0: FOOT, zs: 3.2 }, 0.03); pane(brick, west, { u: 4.45, hw: 0.68, z0: 3.2, zs: 3.47 }, 0.03)
  const low = [[9.1, 10.2], [12.2, 13.3], [15.55, 16.65]]
  const plaza: Open = { u: 2.05, hw: 1.85, z0: 0, zs: 3.13 }
  sheet(red, north, 0.2, L - 0.44, FOOT, 3.56, D ? [plaza, ...low.map(([a, b]): Open => ({ u: (a + b) / 2, hw: (b - a) / 2, z0: 0.47, zs: 2.62 }))] : [])
  engine(north, 0.2, 3.9, 3.13, [[0.72, 2.8, 7, 5], [3.2, 3.75, 2, 5]], 1.13, 2.95)
  for (const [a, b] of low) { if (D) reveal(red, north, { u: (a + b) / 2, hw: (b - a) / 2, z0: 0.47, zs: 2.62 }, 0, -0.1); win(north, a, b, 0.47, 2.62) }
  sheet(stone, north, 0, L, 3.56, 4.05); sheet(stone, north, L - 0.44, L, FOOT, 3.56); sheet(stone, north, 0, 0.2, FOOT, 3.56)
  if (D) { pane(brick, north, { u: 2.05, hw: 1.85, z0: 3.13, zs: 3.56 }, 0.015); pane(brick, north, { u: 4, hw: 0.1, z0: 0, zs: 3.56 }, 0.015) }
  // The plain sides behind the tower and over the neighbour's yard.
  sheet(red, south, 0, TX + 0.1, FOOT, 7); sheet(red, east, 0, east.len, FOOT, EAVE)
  // The string course: a frieze of leaves and discs under a projecting lip.
  const run = (o: number, z: number): V3[] => [[L, o, z], [-o, o, z], [-o, B - o, z], [0, B - o, z]]
  const prof: P2[] = D ? [[0, 4], [0.1, 4.03], [0.1, 4.08], [0.18, 4.1], [0.18, 4.27], [0.31, 4.29], [0.31, 4.37], [0, 4.42]] : [[0, 4.02], [0.31, 4.12], [0.31, 4.34], [0, 4.42]]
  for (let i = 0; i < prof.length - 1; i++) {
    const [p, q] = [run(...prof[i]), run(...prof[i + 1])], up = prof[i + 1][0] < prof[i][0] ? 1 : prof[i + 1][0] > prof[i][0] ? -1 : 0
    for (const [j, n] of [[0, [0, 1, up]], [1, [-1, 0, up]], [2, [0, -1, up]]] as [number, V3][]) poly(stone, [p[j], p[j + 1], q[j + 1], q[j]], n)
  }
  if (D) {
    for (const [w, k] of [[west, 9], [north, 22]] as [Wall, number][]) for (let i = 0; i < k; i++) {
      const u = 0.55 + (i * (w.len - 1.1)) / (k - 1); poly(joint, Array.from({ length: 6 }, (_, j): V3 => w.at(u + 0.055 * Math.cos((j * Math.PI) / 3), 4.185 + 0.055 * Math.sin((j * Math.PI) / 3), 0.19)), w.n)
    }
    // Joints of the terracotta blocks.
    for (const u of [0.2, 8.66]) for (let z = 0.45; z < 3.5; z += 0.45) poly(joint, [west.at(u - 0.17, z, 0.01), west.at(u + 0.15, z, 0.01), west.at(u + 0.15, z + 0.02, 0.01), west.at(u - 0.17, z + 0.02, 0.01)], west.n)
    // The downpipe on the plaza.
    block(white, north, 19.05, 19.17, 0.2, 6.4, 0, 0.12); beam(white, north.at(19.05, 6.36, 0.02), north.at(18.8, EAVE - 0.2, OVER - 0.2), north.dir(1, 0), 0.12, 0.12)
  }

  // ---- Hipped slate roof on white rafter tails
  /** Gutter, dark soffit and rafter tails along one side of an eave. */
  const eave = (w: Wall, u0: number, u1: number, z: number, o: number, m0: number, m1: number, gap: number, edge = white) => {
    poly(edge, [w.at(u0, z - 0.17, o), w.at(u1, z - 0.17, o), w.at(u1, z, o), w.at(u0, z, o)], w.n)
    poly(dark, [w.at(u0 + m0, z - 0.17, 0), w.at(u1 - m1, z - 0.17, 0), w.at(u1, z - 0.17, o), w.at(u0, z - 0.17, o)], [0, 0, -1])
    if (!D) return
    const k = Math.round((u1 - u0) / gap)
    for (let i = 0; i < k; i++) { const u = u0 + ((i + 0.5) * (u1 - u0)) / k; block(white, w, u - 0.05, u + 0.05, z - 0.27, z - 0.17, o - 0.28, o - 0.04) }
  }
  const sy = B - OVER, z = EAVE
  eave(north, 0, L + OVER, z, OVER, 0, OVER, 0.51); eave(west, -OVER, west.len + OVER, z, OVER, OVER, OVER, 0.51)
  eave(south, -OVER, TX, z, OVER, OVER, 0, 0.51)
  poly(white, [[L, 0, z - 0.17], [L, OVER, z - 0.17], [L, OVER, z], [L, 0, z]], [1, 0, 0])
  const nw: V3 = [-OVER, OVER, z], sw: V3 = [-OVER, sy, z], ne: V3 = [L, OVER, z], se: V3 = [L, sy + 0.4, z], a: V3 = [R0, RY, RIDGE], b: V3 = [R1, RY, RIDGE]
  poly(slate, [ne, nw, a, b], [0, 1, 1]); poly(slate, [nw, sw, a], [-1, 0, 1]); poly(slate, [se, ne, b], [1, 0, 1])
  const down = (x: number, y: number): V3 => [x, y, RIDGE - ((RY - y) * (RIDGE - z)) / (RY - sy)]
  poly(slate, [sw, down(C0, sy), [C0, RY, RIDGE], a], [0, -1, 1])
  poly(slate, [down(C1, sy + 0.4), se, b, [C1, RY, RIDGE]], [0, -1, 1])
  // The flat roof cut into it, open to the south.
  poly(pale, [[C0, RY, FLAT], [C1, RY, FLAT], [C1, RY, RIDGE], [C0, RY, RIDGE]], [0, -1, 0])
  // The west cheek stops at the tower, whose own wall carries on in its plane.
  for (const [x, d, y] of [[C0, 1, TY], [C1, -1, sy + 0.4]]) poly(pale, [[x, RY, FLAT], [x, RY, RIDGE], down(x, y), [x, y, FLAT]], [d, 0, 0])
  if (D) for (const [p, q] of [[nw, a], [sw, a], [ne, b], [se, b]] as [V3, V3][]) {
    // Pale metal along the hips.
    const dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy), n: P2 = [(-dy / l) * 0.09, (dx / l) * 0.09], up = 0.05
    for (const s of [-1, 1]) poly(pale, [[p[0], p[1], p[2] + up], [q[0], q[1], q[2] + up], [q[0] + s * n[0], q[1] + s * n[1], q[2]], [p[0] + s * n[0], p[1] + s * n[1], p[2]]], [s * n[0], s * n[1], 1])
  }

  // ---- The rear block behind the tower
  const ring: P2[] = [[TX1, TY1 + 0.5], [TX1, -15.9], [10.7, SOUTH], [L, SOUTH], [L, B]]
  for (let i = 0; i < 4; i++) {
    const w = new Wall(ring[i], ring[i + 1])
    if (i === 0) wall(w, FOOT, PAR - 0.1, [[2.2, 2.75, 4.8, 6.6, 1, 2, 4]]); else sheet(red, w, 0, w.len, FOOT, PAR - 0.1)
    poly(white, [w.at(0, PAR - 0.1, 0.04), w.at(w.len, PAR - 0.1, 0.04), w.at(w.len, PAR + 0.05, 0.04), w.at(0, PAR + 0.05, 0.04)], w.n)
    poly(white, [w.at(0, PAR + 0.05, 0.04), w.at(w.len, PAR + 0.05, 0.04), w.at(w.len, PAR + 0.05, -0.32), w.at(0, PAR + 0.05, -0.32)], [0, 0, 1])
    poly(white, [w.at(0, FLAT, -0.32), w.at(w.len, FLAT, -0.32), w.at(w.len, PAR + 0.05, -0.32), w.at(0, PAR + 0.05, -0.32)], [-w.n[0], -w.n[1], 0])
    groove(w, 0, w.len, 7.3)
    if (i === 3) poly(white, [w.at(w.len, FLAT - 0.6, 0.04), w.at(w.len, PAR + 0.05, 0.04), w.at(w.len, PAR + 0.05, -0.32), w.at(w.len, FLAT - 0.6, -0.32)], w.dir(1, 0))
  }
  poly(pale, [[TX1, -15.9, FLAT], [10.7, SOUTH, FLAT], [L, SOUTH, FLAT], [L, sy + 0.4, FLAT], [C1, sy + 0.4, FLAT], [C0, sy + 0.4, FLAT]], [0, 0, 1])
  poly(pale, [[C0, sy + 0.4, FLAT], [C1, sy + 0.4, FLAT], [C1, RY, FLAT], [C0, RY, FLAT]], [0, 0, 1])
  // The foot of the east part of the slate roof over the flat roof.
  poly(red, [[C1, sy + 0.4, FOOT], [L, sy + 0.4, FOOT], [L, sy + 0.4, z], down(C1, sy + 0.4)], [0, -1, 0])
  const hip = (x0: number, x1: number, y0: number, y1: number, h: number, top: number) => {
    const c: V3 = [(x0 + x1) / 2, (y0 + y1) / 2, top], r: V3[] = [[x0, y0, h], [x1, y0, h], [x1, y1, h], [x0, y1, h]]
    r.forEach((p, i) => { const q = r[(i + 1) % 4]; poly(slate, [p, q, c], [(p[0] + q[0]) / 2 - c[0], (p[1] + q[1]) / 2 - c[1], 1]) })
  }
  box(red, 11.9, 14.7, -10.4, -7.7, FLAT, 8.9, false); hip(11.6, 15, -10.7, -7.4, 8.9, 9.7)
  if (D) box(slate, 11.6, 15, -10.7, -7.4, 8.82, 8.9, false, true)
  box(brick, 18.6, 19.5, SOUTH - 0.1, SOUTH + 0.7, FOOT, 8.6)
  if (D) { for (const x of [10.6, 12.2]) box(white, x, x + 1.1, -13.8, -12, FLAT, 8.4); box(white, 16.2, 18, -13.6, -11.8, FLAT, 8.2) }

  // ---- The hose tower: plain shaft, open belvedere with paired columns
  const SILL = 12.3, HEAD = 15, TOP = 15.36
  const walls = [new Wall([TX, TY1], [TX1, TY1]), new Wall([TX1, TY1], [TX1, TY]), new Wall([TX1, TY], [TX, TY]), new Wall([TX, TY], [TX, TY1])]
  const T = 0.42
  walls.forEach((w, i) => {
    const o: Open = { u: TW / 2, hw: 1.2, z0: SILL, zs: HEAD }
    if (i === 3) wall(w, FOOT, 12, [[1.5, 2.25, 8.95, 9.75, 1, 3, 2]]); else sheet(red, w, 0, TW, i === 0 ? FOOT : i === 1 ? FLAT - 0.3 : 6, 12)
    for (const h of [10.15, 10.85]) groove(w, 0, TW, h)
    if (i === 0 || i === 3) for (const h of [3.55, 4.25, 7.05]) groove(w, 0, TW, h)
    // The belvedere stands on a thin lip.
    if (!D) sheet(red, w, 0, TW, 12, 12.18)
    else {
    const r = w.at(0, 0, 0.05), q = w.at(TW, 0, 0.05), lip = new Wall([r[0] - w.d[0] * 0.05, r[1] - w.d[1] * 0.05], [q[0] + w.d[0] * 0.05, q[1] + w.d[1] * 0.05])
    sheet(red, lip, 0, lip.len, 12, 12.14)
    poly(red, [lip.at(0, 12.14), lip.at(lip.len, 12.14), w.at(TW, 12.18), w.at(0, 12.18)], [w.n[0], w.n[1], 1]); poly(line, [w.at(0, 12), w.at(TW, 12), lip.at(lip.len, 12), lip.at(0, 12)], [0, 0, -1])
    }
    sheet(red, w, 0, TW, 12.18, TOP, [o]); reveal(red, w, o, 0, -T); sheet(dark, w, T, TW - T, SILL, HEAD, [o], -T, true)
    for (const s of [-1, 1]) {
      const c = w.at(TW / 2 + s * 0.98, 0, -T / 2), k = D ? 8 : 5
      const at = (rad: number, h: number): V3[] => Array.from({ length: k }, (_, j) => [c[0] + rad * Math.cos((2 * Math.PI * j) / k), c[1] + rad * Math.sin((2 * Math.PI * j) / k), h])
      white.loft([at(0.16, SILL), at(0.13, HEAD - 0.12)])
      if (D) for (const [z0, z1, h] of [[SILL, SILL + 0.09, 0.2], [HEAD - 0.12, HEAD, 0.2]]) box(white, c[0] - h, c[0] + h, c[1] - h, c[1] + h, z0, z1, z1 < 14, z1 > 14)
    }
    if (D) {
      // The iron railing between the columns, seen from both sides.
      const bar = (u0: number, u1: number, z0: number, z1: number) => { for (const f of [1, -1]) poly(dark, [w.at(u0, z0, -T / 2 + 0.012 * f), w.at(u1, z0, -T / 2 + 0.012 * f), w.at(u1, z1, -T / 2 + 0.012 * f), w.at(u0, z1, -T / 2 + 0.012 * f)], [w.n[0] * f, w.n[1] * f, 0]) }
      for (const h of [12.42, 12.98]) bar(1.02, TW - 1.02, h, h + 0.05)
      for (let j = 0; j < 9; j++) { const u = 1.1 + (j * (TW - 2.2)) / 8; bar(u - 0.015, u + 0.015, 12.42, 12.98) }
    }
    eave(w, -0.74, TW + 0.74, 15.52, 0.74, 0.74, 0.74, 0.55, slate)
  })
  poly(pale, [[TX, TY1, SILL], [TX1, TY1, SILL], [TX1, TY, SILL], [TX, TY, SILL]], [0, 0, 1]); poly(dark, [[TX, TY1, HEAD], [TX1, TY1, HEAD], [TX1, TY, HEAD], [TX, TY, HEAD]], [0, 0, -1])
  hip(TX - 0.74, TX1 + 0.74, TY1 - 0.74, TY + 0.74, 15.52, 16.89)

  const parts = [
    { part: red, material: finish('red-stucco', 0xa55a52) },
    { part: stone, material: finish('cream-terracotta', 0xe2d8c6) },
    { part: white, material: finish('white-paint', 0xf3f1ec) },
    { part: glass, material: PALETTE.window },
    { part: slate, material: finish('slate-shingle', 0x79808a) },
    { part: dark, material: finish('dark-soffit', 0x4f4a4b) },
    { part: pale, material: finish('pale-roof', 0xd9dad8) },
    { part: line, material: finish('stucco-groove', 0x84433d) },
    { part: joint, material: finish('terracotta-joint', 0xbcae97) },
    { part: brick, material: finish('brown-brick', 0x8b5f52) },
  ].filter((q, i, all) => q.part.triangles && all.findIndex((r) => r.part === q.part) === i)
  // Origin to the middle of the plan; positions are stored as (x, z, -y).
  for (const { part: p } of parts) for (let i = 0; i < p.pos.length; i += 3) { p.pos[i] -= ANCHOR[0]; p.pos[i + 2] += ANCHOR[1] }
  emit('dur-old-fire-station', 'Old Fire Station No. 1', parts, {}, D)
}

if (import.meta.main) for (const detail of [false, true]) build(detail)
