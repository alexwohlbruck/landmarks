/**
 * One City Center, 110 North Corcoran Street, Durham, North Carolina: a
 * 27-storey apartment tower on a five-storey brick block, 2018. Original
 * procedural geometry, CC0-1.0.
 *
 *   bun generators/dur-one-city-center.ts
 *
 * Writes the low model and, from the same massing, the detail model.
 * Points are given in metres east and north of -78.9013165, 35.9957819 and
 * turned into the model's frame (bearing 15.2, as the Hill Building beside
 * it). z = 0 is the pavement of Corcoran Street; the site is nearly level.
 *
 * SIGN: the building carries no sign of its own name. The one large sign on
 * it, "wework" round the north corner, was still up and lit in January 2026
 * and is traced from a photo, in the detail model only: it cannot be read
 * from afar. This goes beyond STYLE.md, "Famous signs", at the owner's
 * request (December 2026). The shops' small signs are left out.
 *
 * HEIGHTS (no lidar covers Durham). Two sources agree on the top:
 *   published: 300 ft / 91.4 m, 27 floors (Wikipedia, Emporis);
 *   measured: roof edge 88.3, penthouse roof about 93.7 and plant screen 97,
 *     +/- 0.6 m, triangulated from two photos by Warren LeMay whose cameras
 *     were solved on the Hill Building (CTBUH height 61.6) next door. The
 *     published figure falls between the roof edge and the penthouse roof.
 *   From the same photos: storeys 3.2 m, the top one 4.8; block 20.2, its
 *     brick to 16.2, window heads 6.6, 10.5, 14.4 and 18.4.
 * PLAN: NC OneMap orthophotos (2020-23 and latest), corrected for the lean of
 *   the tower (3.3 m north at the roof, from the triangulated corners). The
 *   block stands about 2 m west and north of OSM's outline. The development
 *   fills way/757093184 too (2016-19 aerial: one building site): its garden
 *   deck runs 9 m past the shared line, with a lower strip and old-style
 *   shop fronts beyond.
 * ESTIMATED: the Parrish Street front of the block and the lower strip (10 m;
 *   photos show them only in part); the blank east wall's few windows; the
 *   roof garden and pool deck are from aerials.
 * NIGHT: photos of April 2023 show a warm line of light along the curved
 *   west edge of the roof and a lit plant screen, over scattered lit rooms.
 *
 * PHOTOS (evidence), https://commons.wikimedia.org/wiki/File:...
 *   DiscoA340, CC BY-SA 4.0: One_City_Center,_Durham_(April_2023)_15.jpg,
 *     _22 (night), _24, _26
 *   Discover Durham, CC BY 4.0: SKYL009_One_City_Center_and_21C_DiscoverDurham.jpg
 *   Atlpedia, CC BY-SA 4.0: One_City_Center_Durham_Skyscraper.jpg
 *   Warren LeMay, CC0: One_City_Center,_Durham,_NC_(49161672332).jpg,
 *     _(49160954153), _(49160909643); Hill_Building_and_One_City_Center,
 *     _Durham,_NC_(49161316896).jpg, _(49161319726)
 *   Willthacheerleader18, CC0: PSL_Triangle_NC_Stand_with_Minnesota_Protest_-_Jan_30_2026_(3).jpg
 * Aerials: NC OneMap, terms: free and unrestricted use.
 */
import { type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish, windowVariant } from './palette'
import { Kit, type XY } from './dur-hill-building'

const B = 15.2 * Math.PI / 180
const F = (e: number, n: number): XY => [e * Math.cos(B) - n * Math.sin(B), e * Math.sin(B) + n * Math.cos(B)]
/** The anchor: the middle of the two outlines this replaces. */
const ANCHOR = F(8.29, -4.1)

const DECK = 19.4, CAP = 20.2, BELT = 16.2, HEADS = [6.6, 10.5, 14.4]
const RIM = 88.3, FLOOR = (i: number) => 83.5 - 3.2 * i, PENT = 93.7, SCREEN = 97

/** A smooth curve through points, n steps between each pair. */
function curve(p: XY[], n: number): XY[] {
  const out: XY[] = [p[0]]
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], d = p[Math.min(p.length - 1, i + 2)]
    for (let j = 1; j <= n; j++) {
      const t = j / n
      out.push([0, 1].map((k) => b[k] + (c[k] - a[k]) * t / 2 + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t / 2 + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t / 2) as XY)
    }
  }
  return out
}

function build(detail: boolean) {
  const n = detail ? 2 : 1
  const swatches: Record<string, MaterialSpec> = {
    window: PALETTE.window,
    tower: windowVariant(2, 0xa8cdca),
    // The line of light under the roof's west edge.
    white: { ...finish('occ-white', 0xf1f3f0), floodlight: (p, q) => (p[2] > RIM - 0.9 && p[2] < RIM + 0.1 && q[0] < -0.35 && Math.abs(q[2]) < 0.5 ? 1 : 0) },
    brick: finish('occ-brick', 0xbb7259),
    tan: finish('occ-stucco', 0xd3a585),
    roof: { ...PALETTE.roof, color: 0xb9babb, floodlight: (p) => (p[2] > PENT + 0.1 ? 0.45 : 0) },
    ...(detail ? {
      dark: finish('occ-dark-brick', 0x825449), turf: finish('occ-turf', 0x86a078), pool: finish('occ-pool', 0x7cc0c8),
      stone: PALETTE.stone, sign: finish('neon-white', 0xf2f3f5), frame: finish('occ-frame', 0x565c62),
    } : {}),
  }
  const k = new Kit(swatches, 'tan', detail)
  const V = (p: XY, z: number): V3 => [...p, z]
  const dark = detail ? 'dark' : 'brick', stone = detail ? 'stone' : 'tan'

  // ---- The block. Corners, counter-clockwise from the north one.
  const P0 = F(-28.1, -11), R0 = F(-15.6, 34.6), P1 = F(43.2, 4.2), SC = F(14.8, -35.8)
  const arc = curve([F(-6.9, 38.2), F(-9.6, 38.9), F(-12.4, 38.6), F(-14.6, 37), R0], detail ? 2 : 1)
  const S0 = F(-6.9, -25.2)
  const upper = curve([F(-6.1, -24.1), F(0.5, -25.2), F(7.6, -29.8), SC], n)
  const W = k.wall(R0, P0), S = k.wall(P0, S0), N = k.wall(P1, arc[0]), E = k.wall(SC, P1)

  /** Tan top storey and brick below, with a window in each bay. */
  const bays = (w: typeof W, s0: number, s1: number, count: number, brick: string) => {
    w.rect(brick, s0, s1, 0, BELT); w.rect('tan', s0, s1, BELT, CAP)
    const step = (s1 - s0) / count, half = step / 2 - 0.62
    for (let i = 0; i < count; i++) {
      const c = s0 + step * (i + 0.5)
      for (const [j, h] of HEADS.entries()) {
        w.rect('window', c - half, c + half, h - 2.5, h, 0.05)
        if (detail) {
          if (j === 2) w.block(stone, c - half - 0.25, c + half + 0.25, h, h + 0.3, 0, 0.12)
          w.rect('frame', c - 0.05, c + 0.05, h - 2.5, h, 0.07); w.rect('frame', c - half, c + half, h - 0.65, h - 0.57, 0.07)
        }
      }
      w.rect('window', c - half, c + half, BELT + 0.25, 18.4, 0.05); w.rect('window', c - half, c + half, 0.6, 3.3, 0.05)
      if (detail) { w.rect('frame', c - 0.05, c + 0.05, BELT + 0.25, 18.4, 0.07); w.block('tan', s0 + step * i - 0.35, s0 + step * i + 0.35, BELT, CAP - 0.5, 0, 0.22) }
    }
    if (detail) { w.block(stone, s0, s1, BELT - 0.15, BELT + 0.15, 0, 0.26, true); w.rect(stone, s0, s1, 0, 0.6, 0.06) }
  }
  /** Floor-to-floor glass, for the slot and the corners. */
  const glassy = (w: typeof W, s0: number, s1: number, z0: number, z1: number, cols: number) => {
    w.rect('window', s0, s1, z0, z1, 0.05)
    if (!detail) return
    for (const z of [4, 7.9, 11.8, 15.7]) if (z > z0 && z < z1 - 0.5) w.rect('frame', s0, s1, z, z + 0.45, 0.08)
    for (let i = 0; i <= cols; i++) { const s = s0 + (s1 - s0) * i / cols; w.rect('frame', s - 0.06, s + 0.06, z0, z1, 0.09) }
  }
  bays(W, 0, 21.8, 5, dark)
  W.rect('tan', 21.8, 28, 0, CAP); glassy(W, 21.8, 28, 0, 18.4, 4)
  bays(W, 28, 42.4, 3, 'brick')
  W.rect('brick', 42.4, W.L, 0, BELT); W.rect('tan', 42.4, W.L, BELT, CAP)
  S.rect('brick', 0, 4.6, 0, BELT); S.rect('tan', 0, 4.6, BELT, CAP)
  for (const [w, a, b] of [[W, 43, W.L], [S, 0, 4]] as const) { glassy(w, a, b, 0.6, 14.4, 2); glassy(w, a, b, BELT + 0.25, 18.4, 2) }
  bays(S, 4.6, 22.4, 4, 'brick')
  S.rect('tan', 22.4, S.L, 0, CAP); glassy(S, 22.4, S.L, 0, 18.4, 2)
  bays(N, 0, N.L - 25, 6, 'brick'); bays(N, N.L - 25, N.L, 6, dark)
  if (detail) W.block('frame', 21.4, 28.4, 3.9, 4.2, 0, 2.2, true)
  // The rounded north corner: curved glass, and its sign on a dark rail.
  const strip = (m: string, line: XY[], z0: number, z1: number, d = 0) => {
    for (let i = 0; i < line.length - 1; i++) { const w = k.wall(line[i], line[i + 1]); w.rect(m, 0, w.L, z0, z1, d) }
  }
  const bar = (m: string, line: XY[], z0: number, z1: number, d: number) => {
    for (let i = 0; i < line.length - 1; i++) { const w = k.wall(line[i], line[i + 1]); w.block(m, 0, w.L, z0, z1, 0, d, true) }
  }
  strip('tan', arc, 18.4, CAP); strip('window', arc, 0, 18.4)
  if (detail) {
    for (const z of [3.7, 7.6, 11.5]) strip('frame', arc, z, z + 0.6, 0.05)
    for (let i = 0; i < arc.length - 1; i++) { const w = k.wall(arc[i], arc[i + 1]); w.rect('frame', 0, 0.12, 0, 18.4, 0.06); }
    bar('frame', arc, 15.75, 15.95, 0.45); bar('frame', arc, 16.75, 16.9, 0.45)
    wework(k, arc)
  }
  // South: the wall steps back behind the shop fronts and curves in glass.
  k.wall(S0, upper[0]).rect('tan', 0, 1.36, 0, CAP)
  strip('tan', upper, 18.4, CAP); strip('window', upper, 0, 18.4)
  if (detail) {
    for (const z of [11.8, 15.7]) strip('frame', upper, z, z + 0.4, 0.05)
    for (let i = 0; i < upper.length - 1; i++) { const w = k.wall(upper[i], upper[i + 1]); w.rect('frame', 0, 0.1, 9, 18.4, 0.06) }
  }
  // East: a plain stucco wall over the lower strip.
  E.rect('tan', 0, E.L, 0, CAP)
  E.rect('window', 1.5, 7, 12.4, 14.9, 0.05); E.rect('window', 1.5, 7, 16.2, 18.4, 0.05); E.rect('window', 26, 30, 12.4, 14.9, 0.05); E.rect('window', 26, 30, 16.2, 18.4, 0.05)
  const block = [...arc, P0, S0, ...upper, P1]
  k.roof(block, CAP, DECK, 0.45, 'roof', 0.12)
  if (detail) {
    // The roof garden: lawn, planting and paths as the aerials show them.
    const flat = (m: string, pts: [number, number][], z = DECK + 0.05) => k.lid(pts.map(([e, q]) => F(e, q)), z, m)
    flat('turf', [[18.4, -20.6], [21.6, -27.6], [24.5, -26], [35.5, -7.8], [34.4, 2.2], [25.8, 2.4], [22.4, -5.8], [25, -8.4]])
    flat('turf', [[31.6, 11], [12.6, 23.8], [11.8, 22.6], [30.4, 9.6]])
    flat('stone', [[13.5, -23.4], [17.2, -20.4], [24.2, -6.2], [20.6, -5.2], [24, 3], [28.5, 5.6], [21, 11], [15.6, 3.2], [9.6, -9.6], [6.4, -21.5]])
    for (const [e, q] of [[16.8, 9.2], [18.2, 0.4], [12.4, -12.6], [8.6, -17.6]]) { const c = F(e, q); k.box([[c[0] - 1.1, c[1] - 3], [c[0] + 1.1, c[1] - 3], [c[0] + 1.1, c[1] + 3], [c[0] - 1.1, c[1] + 3]], DECK, DECK + 0.9, 'turf') }
    // The pergola at the south end.
    const c = F(17.4, -23.6)
    for (let i = 0; i < 6; i++) k.box([[c[0] - 3.6, c[1] - 2.6 + i], [c[0] + 3.6, c[1] - 2.6 + i], [c[0] + 3.6, c[1] - 2.35 + i], [c[0] - 3.6, c[1] - 2.35 + i]], DECK + 2.7, DECK + 2.95, 'frame', 'frame', true)
    for (const [x, y] of [[-3.5, -2.5], [3.3, -2.5], [-3.5, 2.4], [3.3, 2.4]]) k.box([[c[0] + x, c[1] + y], [c[0] + x + 0.2, c[1] + y], [c[0] + x + 0.2, c[1] + y + 0.2], [c[0] + x, c[1] + y + 0.2]], DECK, DECK + 2.7, 'frame')
  }

  // ---- The lower strip, and three old-style shop fronts on Main Street.
  const L1 = F(20.5, -43.2), L2 = F(49.4, 0.1), M = k.wall(S0, L1)
  const flat2 = (q: V3): XY => [q[0], q[1]]
  const fronts: [number, number, number, string, number][] = [[0, 10.4, 9.4, 'brick', 4], [10.4, 21.2, 9, 'white', 5], [21.2, M.L, 11.4, stone, 5]]
  for (const [a, b, h, m, w] of fronts) {
    M.rect(m, a, b, 0, h)
    const step = (b - a - 1) / w
    const rows = h > 11 ? [[4.4, 6.5], [7.6, 9.8]] : [[5, 7.4]]
    if (detail) {
      for (let i = 0; i < w; i++) for (const [z0, z1] of rows) M.rect('window', a + 0.5 + step * (i + 0.2), a + 0.5 + step * (i + 0.8), z0, z1, 0.05)
      M.block(m === 'brick' ? 'frame' : m, a + 0.1, b - 0.1, h - 0.9, h - 0.4, 0, 0.35, true)
    } else for (const [z0, z1] of rows) M.rect('window', a + 1, b - 1, z0, z1, 0.05)
    M.rect('window', a + 0.8, b - 0.8, 0.5, 3.2, 0.05)
    // The back of each parapet, over the strip's roof.
    if (h > 8.6) { M.behind(m, a, b, 8.4, h, -0.35); M.level(m, a, b, h, -0.35, 0) }
    M.cross(m, a, 8.4, h, -0.35, 0, false); M.cross(m, b, 8.4, h, -0.35, 0, true)
  }
  const LE = k.wall(L1, L2); LE.rect('brick', 0, LE.L, 0, 9)
  const LN = k.wall(L2, P1); LN.rect('brick', 0, LN.L, 0, 9)
  k.lid([S0, L1, L2, P1, SC, ...upper.slice(0, -1).reverse()], 8.6, 'roof')
  LE.behind('brick', 0, LE.L, 8.6, 9, -0.3); LE.level('brick', 0, LE.L, 9, -0.3, 0); LN.behind('brick', 0, LN.L, 8.6, 9, -0.3); LN.level('brick', 0, LN.L, 9, -0.3, 0)
  if (detail) for (const [s, l] of [[24, 7], [34, 5]]) { const a = flat2(LE.p(s, 0, -4.4)), b = flat2(LE.p(s + l, 0, -4.4)), c = flat2(LE.p(s + l, 0, -1.6)), d = flat2(LE.p(s, 0, -1.6)); k.box([d, c, b, a], 8.6, 11, 'roof') }

  // ---- The tower: a leaf-shaped plan, curved west and east, with a glass
  // corner bay and a slot at its north and south ends.
  const A = F(-7.1, 23.6), SW = F(-16.9, -14.6), Q = F(-13.9, -18.9), SE = F(-1.1, -22.9), NE = F(10.2, 18.2), NB = F(-5.4, 25.9)
  const west = curve([A, F(-11.1, 15.9), F(-14.2, 7.3), F(-15.9, -0.9), F(-16.8, -8.6), SW], n)
  const south = curve([Q, F(-7.6, -21.4), SE], n)
  const east = curve([SE, F(3.2, -14.4), F(6, -7.2), F(8.3, 0), F(9.6, 7.8), F(10.3, 13.4)], n)
  const north = curve([NE, F(2.7, 22.7), NB], n)
  const slotS = F(-14.7, -15.6), slotN = F(-5, 23.9)
  const plan = [...west, slotS, ...south, ...east.slice(1), ...north, slotN]
  const loop = [...plan, plan[0]]
  const at = (r: XY[], z: number) => r.map((p) => V(p, z))
  k.parts.tower.loft([at(plan, DECK), at(plan, RIM - 0.7)])
  // White edge of the roof deck, its lip and the deck inside.
  strip('white', loop, RIM - 0.7, RIM, 0.02)
  k.roof(plan, RIM + 0.08, RIM - 0.25, 0.4, 'roof', 0.08, 'white')
  // White posts at the corners.
  const corners = [A, SW, Q, SE, NE, NB]
  for (const c of corners) {
    const i = plan.findIndex((p) => p[0] === c[0] && p[1] === c[1]), p = plan[(i + plan.length - 1) % plan.length], q = plan[(i + 1) % plan.length], w = 0.22
    const a = k.wall(p, c), b = k.wall(c, q)
    a.rect('white', a.L - w, a.L, DECK, RIM - 0.7, 0.05); b.rect('white', 0, w, DECK, RIM - 0.7, 0.05)
  }
  if (detail) {
    // A white line at every floor, and mullions three panes apart.
    const count = Math.floor((RIM - DECK) / 3.2)
    for (let i = 0; i < count; i++) strip('white', loop, FLOOR(i) - 0.16, FLOOR(i) + 0.16, 0.05)
    for (let i = 0; i < loop.length - 1; i++) {
      const w = k.wall(loop[i], loop[i + 1]), m = Math.max(1, Math.round(w.L / 1.6))
      for (let j = i ? 0 : 1; j < m; j++) w.rect('white', w.L * j / m - 0.035, w.L * j / m + 0.035, DECK, RIM - 0.7, 0.035)
    }
    // Glass balustrade round the deck, but not on the two corner bays.
    const bay = (p: XY) => [NB, Q].some((c) => Math.hypot(p[0] - c[0], p[1] - c[1]) < 5)
    for (let i = 0; i < loop.length - 1; i++) { if (bay(loop[i]) && bay(loop[i + 1])) continue; const w = k.wall(loop[i], loop[i + 1]); w.rect('tower', 0, w.L, RIM, RIM + 1.15, -0.12); w.behind('tower', 0, w.L, RIM, RIM + 1.15, -0.14); w.level('white', 0, w.L, RIM + 1.17, -0.2, -0.06) }
  }

  // ---- Balconies: four stacks of crescent slabs, each tapering to nothing
  // at one end and cut off square at the other, before a dark recess.
  const stack = (line: XY[], from: number, to: number, reach: number, flip: boolean) => {
    const ls = [0]; for (let i = 1; i < line.length; i++) ls.push(ls[i - 1] + Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]))
    const total = ls[ls.length - 1], steps = detail ? 5 : 3, a0 = from * total, a1 = to * total
    const on = (s: number, d: number): XY => {
      let i = 0; while (i < ls.length - 2 && ls[i + 1] < s) i++
      const w = k.wall(line[i], line[i + 1]), p = w.p(s - ls[i], 0, d); return [p[0], p[1]]
    }
    const f = (i: number) => (flip ? 1 - i / steps : i / steps)
    // Depth along the crescent: from nothing up to `reach`, then nearly level.
    const depth = (t: number) => 0.06 + reach * Math.min(1, Math.sin(Math.min(1, t * 1.25) * Math.PI / 2))
    const inner: XY[] = [], outer: XY[] = []
    for (let i = 0; i <= steps; i++) { const s = a0 + (a1 - a0) * i / steps; inner.push(on(s, 0.02)); outer.push(on(s, depth(f(i)))) }
    // Dark glass behind, over the full part of the slabs.
    const g0 = flip ? a0 : a0 + (a1 - a0) * 0.36, g1 = flip ? a1 - (a1 - a0) * 0.36 : a1
    const stops = [g0, ...ls.filter((l) => l > g0 + 0.05 && l < g1 - 0.05), g1]
    for (let i = 0; i < stops.length - 1; i++) {
      const [a, b] = [on(stops[i] + 1e-4, 0.07), on(stops[i + 1] - 1e-4, 0.07)]
      k.parts.window.quad(V(a, DECK), V(b, DECK), V(b, RIM - 0.8), V(a, RIM - 0.8))
    }
    for (let i = 0; i < 20; i += detail ? 1 : 2) {
      const z = FLOOR(i), h = detail ? 0.16 : 0.32
      for (let j = 0; j < steps; j++) {
        k.parts.white.quad(V(outer[j], z - h), V(outer[j + 1], z - h), V(outer[j + 1], z + h), V(outer[j], z + h))
        k.parts.white.quad(V(inner[j], z + h), V(outer[j], z + h), V(outer[j + 1], z + h), V(inner[j + 1], z + h))
        k.parts.white.quad(V(inner[j + 1], z - h), V(outer[j + 1], z - h), V(outer[j], z - h), V(inner[j], z - h))
        // The glass balustrade, seen from both sides.
        if (detail && (flip ? j < steps - 1 : j > 0)) {
          k.parts.tower.quad(V(outer[j], z + h), V(outer[j + 1], z + h), V(outer[j + 1], z + 1.15), V(outer[j], z + 1.15))
          k.parts.tower.quad(V(outer[j + 1], z + h), V(outer[j], z + h), V(outer[j], z + 1.15), V(outer[j + 1], z + 1.15))
        }
      }
      const e = flip ? 0 : steps, q = [V(inner[e], z - h), V(outer[e], z - h), V(outer[e], z + h), V(inner[e], z + h)] as const
      if (flip) k.parts.white.quad(q[0], q[1], q[2], q[3]); else k.parts.white.quad(q[3], q[2], q[1], q[0])
    }
  }
  stack(west, 0.3, 0.6, 1.7, false)
  stack(east, 0.34, 0.6, 1.7, false)
  stack(south, 0.34, 0.9, 1.8, true)
  stack(north, 0.1, 0.66, 1.8, false)

  // ---- Penthouse, plant screen, and the pool on the west deck. Its glass is
  // flush with the tower's east face north of the balconies.
  const pent = [F(-1.4, 15.1), F(-4.4, 5.4), F(-6.7, -2.4), F(-9.2, -9.9), F(2.2, -13.4), F(4.9, -7.2), F(7.2, -0.4), ...east.slice(-(n + 1)).map((p, i): XY => (i === n ? k.wall(east.at(-2)!, p).p(k.wall(east.at(-2)!, p).L, 0, 0.04) : k.wall(p, east[east.length - n + i]).p(0, 0, 0.04)).slice(0, 2) as XY)]
  k.ring(pent).forEach((w, i) => {
    const z0 = i >= pent.length - n - 1 && i < pent.length - 1 ? RIM + 0.02 : RIM - 0.25
    w.rect('window', 0, w.L, z0, PENT - 0.35); w.rect('white', 0, w.L, PENT - 0.35, PENT)
    if (detail) for (let i = 0, m = Math.round(w.L / 1.8); i < m; i++) w.rect('white', w.L * i / m, w.L * i / m + 0.09, z0, PENT - 0.35, 0.04)
    if (detail) w.rect('white', 0, w.L, 90.9, 91, 0.05)
  })
  k.lid(pent, PENT, 'roof')
  const scr = k.inset(pent, 0.25)
  k.ring(scr).forEach((w) => {
    w.rect('roof', 0, w.L, PENT, SCREEN); w.behind('roof', 0, w.L, PENT, SCREEN, -0.05); w.level('white', 0, w.L, SCREEN, -0.2, 0.12)
    if (detail) for (let i = 0, m = Math.max(2, Math.round(w.L / 3)); i <= m; i++) { const s = Math.min(w.L - 0.14, w.L * i / m); w.rect('white', s, s + 0.14, PENT, SCREEN, 0.06) }
    w.rect('white', 0, w.L, SCREEN - 0.2, SCREEN, 0.12)
  })
  if (detail) {
    for (const [e, q, a, b] of [[2, 9, 3, 2.4], [-1, 0.5, 3.2, 2.6], [-3, -7, 2.4, 2.2], [3.4, -4, 2, 3.4]]) { const c = F(e, q); k.box([[c[0] - a, c[1] - b], [c[0] + a, c[1] - b], [c[0] + a, c[1] + b], [c[0] - a, c[1] + b]], PENT, PENT + 2.2, 'white') }
    k.lid([F(-13.8, -4.4), F(-11.6, -3.6), F(-7, 9.6), F(-9.8, 9.6)], RIM - 0.2, 'pool')
    k.lid([F(-9.2, 11.6), F(-6.2, 11), F(-5.6, 13.4), F(-8.4, 14)], RIM - 0.2, 'pool')
  }
  return k
}

/** "wework" in its bold slab-serif lower case, on two rails round the corner. */
function wework(k: Kit, arc: XY[]) {
  type P = [number, number]
  const w: P[] = [[0.55, 1], [0, 1], [0, 0.9], [0.13, 0.88], [0.55, 0], [0.7, 0], [1, 0.6], [1.27, 0], [1.42, 0], [1.8, 0.88], [1.9, 0.9], [1.9, 1], [1.45, 1], [1.45, 0.9], [1.66, 0.87], [1.44, 0.36], [1.12, 0.88], [1.22, 0.9], [1.22, 1], [0.72, 1], [0.72, 0.9], [0.86, 0.87], [0.93, 0.74], [0.73, 0.36], [0.43, 0.88], [0.55, 0.9]]
  const r: P[] = [[0, 0], [0.66, 0], [0.66, 0.09], [0.52, 0.12], [0.52, 0.66], [0.68, 0.78], [0.7, 0.66], [0.9, 0.64], [1, 0.8], [0.92, 0.98], [0.74, 1], [0.52, 0.84], [0.52, 1], [0, 0.95], [0, 0.87], [0.16, 0.84], [0.16, 0.12], [0, 0.09]]
  const kk: P[] = [[0, 0], [0.62, 0], [0.62, 0.09], [0.5, 0.12], [0.5, 0.36], [0.62, 0.46], [0.86, 0.12], [0.76, 0.09], [0.76, 0], [1.4, 0], [1.4, 0.09], [1.26, 0.12], [0.86, 0.64], [1.1, 0.87], [1.25, 0.9], [1.25, 1], [0.74, 1], [0.74, 0.9], [0.84, 0.87], [0.5, 0.57], [0.5, 1.5], [0, 1.45], [0, 1.36], [0.14, 1.34], [0.14, 0.12], [0, 0.09]]
  const ls = [0]; for (let i = 1; i < arc.length; i++) ls.push(ls[i - 1] + Math.hypot(arc[i][0] - arc[i - 1][0], arc[i][1] - arc[i - 1][1]))
  const total = ls[ls.length - 1], X = 0.98, wide = 8.3 * X, start = (total - wide) / 2 + 0.1, part = k.parts.sign
  const place = (u: number, v: number, d: number): V3 => {
    const s = start + u * X; let i = 0; while (i < ls.length - 2 && ls[i + 1] < s) i++
    return k.wall(arc[i], arc[i + 1]).p(s - ls[i], 15.85 + v * X, 0.5 + d)
  }
  const T = 0.16
  const poly = (pts: P[], du: number) => {
    const left = [...pts], area = (a: P, b: P, c: P) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
    while (left.length > 2) {
      const m = left.length
      const i = left.findIndex((b, j) => { const a = left[(j + m - 1) % m], c = left[(j + 1) % m]; return area(a, b, c) > 1e-9 && !left.some((p) => p !== a && p !== b && p !== c && area(a, b, p) >= 0 && area(b, c, p) >= 0 && area(c, a, p) >= 0) })
      if (i < 0) throw new Error('bad letter')
      const [a, b, c] = [left[(i + m - 1) % m], left[i], left[(i + 1) % m]]
      part.tri(place(a[0] + du, a[1], T), place(b[0] + du, b[1], T), place(c[0] + du, c[1], T)); left.splice(i, 1)
    }
    pts.forEach((a, i) => { const b = pts[(i + 1) % pts.length]; part.quad(place(a[0] + du, a[1], 0), place(b[0] + du, b[1], 0), place(b[0] + du, b[1], T), place(a[0] + du, a[1], T)) })
  }
  /** Bowls: heavy at the sides and thin at top and bottom. */
  const bowl = (du: number, a0: number, a1: number) => {
    const m = 14, o = (t: number): P => [0.55 + 0.55 * Math.cos(t), 0.5 + 0.53 * Math.sin(t)], q = (t: number): P => [0.55 + 0.25 * Math.cos(t), 0.5 + 0.42 * Math.sin(t)]
    for (let i = 0; i < m; i++) {
      const t0 = a0 + (a1 - a0) * i / m, t1 = a0 + (a1 - a0) * (i + 1) / m, [a, b, c, d] = [o(t0), o(t1), q(t1), q(t0)], g = (p: P, z: number) => place(p[0] + du, p[1], z)
      part.quad(g(a, T), g(b, T), g(c, T), g(d, T)); part.quad(g(a, 0), g(b, 0), g(b, T), g(a, T)); part.quad(g(c, 0), g(d, 0), g(d, T), g(c, T))
    }
  }
  poly(w, 0)
  bowl(1.93, 0, 5.75); poly([[0.3, 0.43], [1.1, 0.43], [1.1, 0.54], [0.3, 0.54]], 1.93)
  poly(w, 3.06); bowl(4.98, 0, 2 * Math.PI); poly(r, 6.12); poly(kk, 7.08)
}

if (import.meta.main) {
  await build(false).write('dur-one-city-center', 'dur-one-city-center.glb', ...ANCHOR)
  await build(true).write('dur-one-city-center', 'dur-one-city-center.detail.glb', ...ANCHOR)
}
