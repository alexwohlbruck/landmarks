/**
 * Shore Theater, 1301 Surf Avenue at Stillwell Avenue, Coney Island
 * (Paul C. Reilly and Douglas Pairman Hall, 1925; built as the Coney Island
 * Theater; NYC landmark 2010) — procedural, CC0-1.0, no textures.
 * bun generators/nyc-shore-theater.ts
 *
 * An office tower on the corner in buff brick over a rusticated terracotta
 * base with tall round arches; a white terracotta storey under the main
 * cornice; and a seventh floor with a brick wing at each end and, between
 * them, a pavilion with an arcade, a balcony, a green bronze frieze and a
 * green tiled roof. Behind it, along Stillwell Avenue, the painted brick
 * auditorium with its covered ochre fire stair, and the stage house.
 *
 * Map frame: x = east, y = north, z up, metres, in the building's own frame
 * at bearing 351.2 (its long walls along Stillwell Avenue). Anchor: area
 * centroid of OSM way/248496346 (-73.9816773, 40.5759446).
 *
 * The state it shows. No sign is left to letter: the vertical neon SHORE
 * blade of the 2008 and 2011 photos was damaged by Hurricane Sandy (2012)
 * and is gone in the 2017 one. The tower has stood in scaffolding and
 * netting since 2019 at the latest (still there in the newest open photos,
 * August 2022 and July 2024) while it is turned into a hotel; the
 * scaffolding, being temporary, is left out, and the sidewalk shed too. The
 * windows were boarded in 2017 and are drawn as dark openings, not glass,
 * and stay dark at night: the building is empty.
 *
 * Changed from the first model, whose massing the photos and the lidar
 * contradict:
 * - Surf Avenue's front is one straight wall 8° off square, not two
 *   stepped ones (NAIP; lidar cornice y −24.7 at the west end, −28.9 at the
 *   corner; OSM and the city's footprint draw it squared off with a step).
 * - Three brick storeys over the arches, not five.
 * - The seventh floor is flush with Stillwell Avenue, its wings 31.1 m high
 *   beside a pavilion with a hipped roof from 32.0 to 34.3 m; the first
 *   model set one flat attic back behind a terrace.
 *
 * Evidence
 * - OSM: way/248496346 (height 33.0). Lidar: USGS 3DEP NY_NewYorkCity
 *   (flown 2014), 0.5 m grid in the model's frame, over the lowest ground:
 *   pavilion roof 34.3 m falling to 32 at its edges, wings 30.6, cornice
 *   ledge 27.2, roof heads 35.8, 37 and 38.2, auditorium 19.3 to 23.6,
 *   stage 21.6.
 * - USGS NAIP orthophoto (public domain): the line of the front, the roofs.
 * - Cameras fitted to the 2017 and 2008 corner photos together with the
 *   lidar (1 to 3 px, 5 at worst): cornice over the arches 12.25 m, dentil
 *   course 24.1, main cornice 27.3, wings 31.1, eaves 32.1; every window,
 *   arch and stair landing is placed from them.
 * - Published: LPC designation report LP-2408 (14 December 2010): the bays,
 *   the materials storey by storey, the 2-1-2-1-1 windows on Stillwell
 *   Avenue, the west wall's three columns of windows. Wikipedia, "Shore
 *   Theater": architects, the lost sign, still being rebuilt in 2024.
 * - Photos:
 *   - "Coney Island Surf Av 01.jpg", Tdorante10, CC BY-SA 4.0 (2017)
 *   - "Coney Island Shore Theater.jpg", Vanz, CC BY-SA 3.0 (2008)
 *   - "Shore Theater", Allison Meier, CC BY-SA 2.0 (Flickr, 2011)
 *   - "Nathan's Famous August 2022", Kidfly182, CC BY-SA 4.0: the seventh
 *     floor in its scaffolding, the green roof tiles
 *   - "Coney Island Brooklyn July 2024.jpg", Kidfly182, CC BY 4.0: the
 *     auditorium wall, its paint and the stair
 *
 * Estimated: everything below 5 m on the street fronts (the sidewalk shed
 * hides it in every photo; the shops, doors and marquee are plain, after the
 * LPC text), the windows of the west wall, the shapes of the roof heads. The
 * north and west walls of the auditorium are drawn plain (LPC: blank).
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { prism, capPoly, type XY } from './nyc-570-lexington'
import { type At, arcPts, arched, band, bar, disc, raised, rect, rod, save, shape, wall } from './coney-kit'
import { type Pt } from './outline-letters'

const FG = 1.0 // the pavement over the lowest ground
// Plan (building frame): Surf Avenue's front runs 8° off square.
const E = 14.8, W = -17.7, TN = -11.1, WN = -8.0, AW = -12.72
const SE: XY = [E, -28.45], SW: XY = [W, -23.9]
const TOWER: XY[] = [SW, SE, [E, TN], [AW, TN], [AW, WN], [W, WN]]
// Heights, from two fitted cameras and the lidar.
const SHOP = 5.0, BASE = 11.4, COURSE = 12.25, SHAFT = 23.8, BAND = 24.1, FRIEZE = 26.35, CORNICE = 27.3, WING = 30.5, WTOP = 31.1, EAVE = 32.0, RIDGE = 34.3
const ROWS: [number, number][] = [[12.7, 14.8], [16.95, 19.05], [20.65, 22.7]]
const AUD_EAVE = 19.5, AUD_RIDGE = 23.6, RIDGE_X = 0.9, STAGE = 21.4, STAGE_Y = 17

/** A solid from a ring of points, walls and flat top. */
function mass(p: Part, top: Part | null, ring: XY[], z0: number, z1: number, under = false) {
  prism({ wall: p, win: null, roof: top, ring, z0, z1, facade: null, bevel: 0 })
  if (under) capPoly(p, ring, z0, false)
}
/** A convex flat polygon facing `n`. */
function face(p: Part, pts: V3[], n: V3) {
  for (let i = 1; i < pts.length - 1; i++) p.tri(pts[0], pts[i], pts[i + 1], undefined, undefined, undefined, [n, n, n])
}

function build(det: boolean) {
  const brick = new Part(), stone = new Part(), dark = new Part(), roof = new Part(), paint = new Part(), green = new Part()
  const tile = det ? new Part() : green, ochre = det ? new Part() : brick, rust = det ? new Part() : brick, panel = det ? new Part() : stone, iron = det ? new Part() : brick
  const n = det ? 10 : 6

  // Brick all round, faced with terracotta on the two streets only.
  mass(brick, roof, TOWER, 0, CORNICE)
  const S = wall(SW, SE), X = wall(SE, [E, TN]), WS = wall([W, WN], SW)
  const streets: [At, number][] = [[S.at, S.L], [X.at, X.L]]
  for (const [at, L] of streets) for (const [z0, z1] of [[0, COURSE], [BAND, CORNICE]]) rect(stone, at, 0, L, z0, z1, 0.02)
  /** A moulding along both street fronts, mitred at the corner. */
  const course = (p: Part, z0: number, z1: number, out: number, lower = out) => {
    for (const [at, L] of streets) {
      const a = at === S.at ? 0 : -1, b = at === S.at ? 1 : 0
      const q = (s: number, z: number, d: number) => at(s === 0 ? a * -d * (a ? -1 : 1) : L + b * d, z, d)
      p.quad(q(0, z0, lower), q(1, z0, lower), q(1, z1, out), q(0, z1, out))
      p.quad(q(0, z1, out), q(1, z1, out), q(1, z1, 0), q(0, z1, 0))
      p.quad(q(0, z0, 0), q(1, z0, 0), q(1, z0, lower), q(0, z0, lower))
    }
  }

  // The seven bays of Surf Avenue, pairs of windows over an arch in each.
  const bays = Array.from({ length: 7 }, (_, k) => 2.24 + 4.53 * k)
  const win = (at: At, s: number, w: number, z0: number, z1: number, frame: Part | null = null) => {
    rect(dark, at, s - w / 2, s + w / 2, z0, z1, 0.05)
    if (!det) return
    if (frame) for (const [a, b] of [[s - w / 2 - 0.12, s - w / 2], [s + w / 2, s + w / 2 + 0.12]]) bar(frame, at, a, b, z0, z1, 0, 0.1, 'lr')
    bar(stone, at, s - w / 2 - 0.08, s + w / 2 + 0.08, z0 - 0.13, z0, 0, 0.14, 'tb')
    bar(iron, at, s - w / 2, s + w / 2, (z0 + z1) / 2 - 0.04, (z0 + z1) / 2 + 0.04, 0.05, 0.09, '')
  }
  const arch = (at: At, c: number, w: number) => {
    const r = w / 2, spring = 10.1 - r
    shape(dark, at, arched(c, w, SHOP + 0.55, spring, r, n), 0.05)
    band(stone, at, arcPts(c, spring, r, r, n), arcPts(c, spring, r + 0.75, r + 0.75, n), det ? 0.12 : 0.1)
    if (det) {
      // Rusticated voussoirs: a joint between each, and the jamb blocks.
      for (let k = 1; k < 11; k++) { const g = (Math.PI * k) / 11, q = (rr: number, e: number): Pt => [c + rr * Math.cos(g + e), spring + rr * Math.sin(g + e)]; shape(panel, at, [q(r, -0.02), q(r + 0.75, -0.012), q(r + 0.75, 0.012), q(r, 0.02)], 0.14) }
      bar(iron, at, c - r, c + r, 7.6, 7.75, 0.05, 0.1, '')
      bar(stone, at, c - r - 0.1, c + r + 0.1, SHOP + 0.4, SHOP + 0.55, 0, 0.18, 'tb')
      bar(iron, at, c - 0.05, c + 0.05, SHOP + 0.55, 7.6, 0.05, 0.1, '')
    }
  }
  for (const c of bays) {
    arch(S.at, c, 2.55)
    for (const s of [c - 0.93, c + 0.93]) {
      for (const [z0, z1] of ROWS) win(S.at, s, 1.0, z0, z1)
      win(S.at, s, 0.98, 24.4, 26.1, stone)
    }
  }
  // Stillwell Avenue: its windows stand 2-1-2-1-1, over three arches.
  const ex = [1.95 + 0.6, 4.55, 6.5, 8.45, 10.2, 12.1, 14.95]
  for (const s of ex) { for (const [z0, z1] of ROWS) win(X.at, s, 1.0, z0, z1); win(X.at, s, 0.98, 24.4, 26.1, stone) }
  for (const s of [3.45, 9.2, 15.1]) arch(X.at, s, 2.3)
  if (det) for (const [z0, z1] of [[5.4, 7.2], [7.9, 9.4]]) win(X.at, 12.05, 0.75, z0, z1)
  // The side over the neighbours: three columns of windows.
  for (const s of [3.2, 8, 12.8]) for (const [z0, z1] of [...ROWS, [24.4, 26.1], [28, 29.8]]) win(WS.at, s, 1.0, z0, z1)

  // Mouldings: over the shops, over the arches, the dentils, the cornice.
  course(stone, SHOP - 0.45, SHOP, 0.35, 0.2)
  course(stone, BASE + 0.35, COURSE, 0.42, 0.15)
  course(stone, SHAFT, BAND, 0.18, 0.1)
  course(stone, CORNICE - 0.4, CORNICE, 0.6, 0.15)
  if (det) {
    for (const [at, L] of streets) {
      for (const [z0, z1, step, d] of [[BASE + 0.12, BASE + 0.34, 0.42, 0.16], [SHAFT - 0.2, SHAFT, 0.42, 0.12]]) for (let s = 0.2; s < L; s += step) bar(stone, at, s, s + 0.2, z0, z1, 0, d, 'lr')
      // Joints of the rusticated base, and the discs of the frieze.
      for (let z = SHOP + 0.5; z < BASE; z += 0.8) rect(panel, at, 0.02, L - 0.02, z, z + 0.05, 0.03)
      for (let s = 1.1; s < L; s += 2.27) shape(panel, at, disc(s, 26.62, 0.2, 0.2, 8), 0.04)
    }
    // The sixth floor's white tiles, set on the diagonal between the windows.
    const lozenge = (at: At, a: number, b: number) => {
      const w = b - a, z0 = 24.42, z1 = 26.08, k = Math.max(2, Math.round(w / 0.55)), u = w / k, v = (z1 - z0) / 3
      for (let i = 0; i < k; i++) for (let j = 0; j < 3; j++) shape(panel, at, [[a + u * (i + 0.5), z0 + v * j + 0.05], [a + u * (i + 1) - 0.05, z0 + v * (j + 0.5)], [a + u * (i + 0.5), z0 + v * (j + 1) - 0.05], [a + u * i + 0.05, z0 + v * (j + 0.5)]], 0.04)
    }
    for (let k = 0; k < 6; k++) lozenge(S.at, bays[k] + 1.6, bays[k + 1] - 1.6)
    lozenge(S.at, 30.95, S.L - 0.1)
    lozenge(X.at, 0.1, 1.8)
    for (const [a, b] of [[5.2, 5.85], [12.75, 14.3]]) lozenge(X.at, a, b)
  }

  // Shop fronts, the doorways between them, and the arched marquee.
  for (const c of [bays[2], bays[4], bays[5], bays[6]]) rect(dark, S.at, c - 1.85, c + 1.85, FG + 0.4, 4.2, 0.05)
  rect(dark, S.at, bays[0] - 1.6, bays[0] + 1.6, FG, 4.2, 0.05)
  rect(dark, S.at, bays[1] - 0.8, bays[1] + 0.8, FG, 3.6, 0.05)
  rect(dark, S.at, bays[3] - 1.7, bays[3] + 1.7, FG, 3.6, 0.05)
  for (const s of [3.45, 9.2, 15.1]) rect(dark, X.at, s - 1.9, s + 1.9, FG + 0.4, 4.2, 0.05)
  raised(iron, S.at, [[bays[3] - 3, 3.9], [bays[3] + 3, 3.9], ...arcPts(bays[3], 4.3, 3, 0.75, n)], 0, 2.6)

  // The seventh floor: a brick wing at each end, flush with Stillwell
  // Avenue, behind a balustrade; the pavilion between them, with its arcade,
  // its balcony, its green frieze and its tiled roof.
  const PA = 4.25, PB = 27.45, set = (s: number, d: number): XY => S.xy(s, d)
  mass(brick, roof, [set(0, -1.1), set(PA, -1.1), [set(PA, 0)[0], TN], [W, WN]], CORNICE, WTOP)
  mass(brick, roof, [set(PB, -1.1), [E, set(S.L, -1.1)[1]], [E, TN], [set(PB, 0)[0], TN]], CORNICE, WTOP)
  const pav: XY[] = [set(PA, -0.12), set(PB, -0.12), [set(PB, 0)[0], TN], [set(PA, 0)[0], TN]]
  mass(brick, null, pav, CORNICE, EAVE)
  {
    // Hipped green tiles over deep eaves, round a flat middle.
    const e = 1.0, o: XY[] = [set(PA - e, e * 0.9), set(PB + e, e * 0.9), [set(PB + e, 0)[0], TN + 0.3], [set(PA - e, 0)[0], TN + 0.3]]
    const i: XY[] = [set(PA + 2.4, -3), set(PB - 2.4, -3), [set(PB - 2.4, 0)[0], TN - 1.6], [set(PA + 2.4, 0)[0], TN - 1.6]]
    const at = (r: XY[], z: number) => r.map(([x, y]) => [x, y, z] as V3)
    stone.loft([at(o, EAVE - 0.05), at(o, EAVE + 0.18)])
    capPoly(stone, o, EAVE - 0.05, false)
    tile.loft([at(o, EAVE + 0.18), at(i, RIDGE)])
    capPoly(roof, i, RIDGE)
    if (det) for (let s = PA - 0.6; s < PB + 0.9; s += 0.95) bar(stone, S.at, s, s + 0.28, EAVE - 0.28, EAVE - 0.05, -0.12, 0.72, 'lrb')
  }
  const A: At = (s, z, d = 0) => S.at(s, z, d - 0.12), pw = PB - PA
  rect(green, A, PA, PB, 31.2, 31.8, 0.05)
  rect(green, wall(pav[1], pav[2]).at, 0, 3, 31.2, 31.8, 0.05)
  bar(stone, A, PA, PB, 31.08, 31.2, 0, 0.12, 'tb')
  const top = (at: At, c: number, w: number, z0: number, apex: number, frame: Part | null) => {
    shape(dark, at, arched(c, w, z0, apex - w / 2, w / 2, n), 0.05)
    if (frame) { band(frame, at, arcPts(c, apex - w / 2, w / 2, w / 2, n), arcPts(c, apex - w / 2, w / 2 + 0.24, w / 2 + 0.24, n), 0.1); for (const q of [-1, 1]) rect(frame, at, c + q * (w / 2 + 0.12) - 0.12, c + q * (w / 2 + 0.12) + 0.12, z0 - 0.6, apex - w / 2, 0.1); rect(frame, at, c - w / 2, c + w / 2, z0 - 0.6, z0, 0.1) }
    if (det) { bar(iron, at, c - w / 2, c + w / 2, apex - w / 2 - 0.05, apex - w / 2 + 0.05, 0.05, 0.09, ''); bar(stone, at, c - 0.12, c + 0.12, apex - 0.05, apex + 0.35, 0, 0.16, 'lrtb') }
  }
  const mid = (PA + PB) / 2
  for (const k of [-2, -1, 0, 1, 2]) top(A, mid + 2.3 * k, 1.65, 28.1, 30.85, null)
  if (det) for (const k of [-2.5, -1.5, -0.5, 0.5, 1.5, 2.5]) shape(stone, A, disc(mid + 2.3 * k, 30.65, 0.27, 0.27, 10), 0.06)
  for (const q of [-1, 1]) top(A, mid + q * (pw / 2 - 2.2), 1.6, 28.5, 30.95, stone)
  // The wings: a terracotta fan over each window.
  const fan = (at: At, c: number, w: number, z0: number) => {
    rect(dark, at, c - w / 2, c + w / 2, z0, 29.6, 0.05)
    shape(stone, at, arcPts(c, 29.6, w / 2 + 0.12, w / 2 + 0.05, n), 0.08)
    if (det) { shape(panel, at, disc(c, 29.95, 0.22, 0.22, 8), 0.11); bar(iron, at, c - w / 2, c + w / 2, 28.75, 28.83, 0.05, 0.09, '') }
  }
  const V: At = (s, z, d = 0) => S.at(s, z, d - 1.1)
  fan(V, 2.2, 1.6, CORNICE + 0.2)
  fan(V, S.L - 2.6, 1.6, CORNICE + 0.2)
  for (const s of [6.45, 9.6, 12.25]) fan(X.at, s, 1.55, 28)
  for (const s of [3.2, 15]) { win(X.at, s, 1.1, 28, 29.8); if (det) shape(stone, X.at, disc(s, 30.45, 0.2, 0.2, 8), 0.05) }
  if (det) for (const [at, a, b] of [[V, 0, PA - 0.2], [V, PB + 0.2, S.L], [X.at, 1.2, X.L]] as [At, number, number][]) for (let s = a + 0.1; s < b - 0.2; s += 0.42) bar(brick, at, s, s + 0.2, WTOP - 0.45, WTOP - 0.25, 0, 0.1, 'lrb')
  bar(stone, X.at, 1.05, X.L, WTOP - 0.05, WTOP + 0.1, -0.3, 0.1, 'tb')
  for (const [a, b] of [[0, PA - 0.15], [PB + 0.15, S.L]]) {
    bar(stone, V, a, b, WTOP - 0.05, WTOP + 0.1, -0.3, 0.1, 'tb')
    // The balustrades on the cornice.
    bar(stone, S.at, a, b, CORNICE + 0.95, CORNICE + 1.12, -0.25, 0.12, 'tb')
    if (det) for (let s = a + 0.2; s < b; s += 0.36) bar(stone, S.at, s - 0.07, s + 0.07, CORNICE, CORNICE + 0.95, -0.12, 0.02, 'lr')
    else rect(stone, S.at, a, b, CORNICE, CORNICE + 0.95, 0.0)
  }
  bar(stone, X.at, -0.1, 1.05, CORNICE, CORNICE + 1.12, -0.2, 0.05, 'tr')
  // The balcony on its paired brackets.
  {
    const b0 = mid - 7.1, b1 = mid + 7.1
    bar(stone, S.at, b0, b1, CORNICE - 0.15, CORNICE + 0.45, 0, 1.75)
    for (const s of [b0 + 0.5, bays[2] + 1.6, bays[2] + 2.9, bays[3] + 1.6, bays[3] + 2.9, b1 - 0.5]) {
      bar(stone, S.at, s - 0.2, s + 0.2, 26.55, CORNICE - 0.15, 0, 1.3)
      if (det) bar(stone, S.at, s - 0.2, s + 0.2, 25.9, 26.55, 0, 0.65)
    }
    if (det) {
      for (const [z0, z1] of [[CORNICE + 0.55, CORNICE + 0.62], [CORNICE + 1.4, CORNICE + 1.47]]) bar(rust, S.at, b0, b1, z0, z1, 1.6, 1.68)
      for (let s = b0 + 0.05; s < b1; s += 0.3) bar(rust, S.at, s - 0.025, s + 0.025, CORNICE + 0.45, CORNICE + 1.4, 1.62, 1.66, 'lr')
      for (const s of [b0 + 0.03, b1 - 0.03]) bar(rust, S.at, s - 0.03, s + 0.03, CORNICE + 0.7, CORNICE + 1.47, 0, 1.68, 'lrt')
    } else rect(brick, S.at, b0, b1, CORNICE + 0.45, CORNICE + 1.35, 1.6)
  }
  // Stair and lift heads at the north-west corner of the roof.
  mass(brick, roof, [[-17.3, -17.4], [-9.6, -17.4], [-9.6, -12.2], [-17.3, -12.2]], WTOP - 0.1, 35.6)
  mass(brick, roof, [[-16.6, -12.3], [-11.2, -12.3], [-11.2, -7.9], [-16.6, -7.9]], CORNICE, 37.1)
  mass(brick, roof, [[-12.4, -15.4], [-9.4, -15.4], [-9.4, -12.1], [-12.4, -12.1]], 35.5, 38.1)

  // The auditorium: painted walls under a low gable, and the stage house.
  const AE = 14.49, AUD: XY[] = [[AW, TN], [AE, TN], [AE, STAGE_Y], [AW, STAGE_Y]]
  mass(paint, null, AUD, 0, AUD_EAVE)
  {
    const nE: V3 = [AUD_RIDGE - AUD_EAVE, 0, AE - RIDGE_X], nW: V3 = [-(AUD_RIDGE - AUD_EAVE), 0, RIDGE_X - AW]
    face(roof, [[AE, TN, AUD_EAVE], [AE, STAGE_Y, AUD_EAVE], [RIDGE_X, STAGE_Y, AUD_RIDGE], [RIDGE_X, TN, AUD_RIDGE]], nE)
    face(roof, [[AW, TN, AUD_EAVE], [RIDGE_X, TN, AUD_RIDGE], [RIDGE_X, STAGE_Y, AUD_RIDGE], [AW, STAGE_Y, AUD_EAVE]], nW)
    face(paint, [[AW, STAGE_Y, AUD_EAVE], [AE, STAGE_Y, AUD_EAVE], [RIDGE_X, STAGE_Y, AUD_RIDGE]], [0, 1, 0])
  }
  mass(paint, roof, [[AE, STAGE_Y], [AE, 23.2], [10.71, 23.2], [10.71, 26.4], [-1.41, 31.0], [AW, 31.0], [AW, STAGE_Y]], 0, STAGE)
  const F = wall([AE, TN], [AE, 23.2])
  // The parapet along Stillwell Avenue, higher beside the tower.
  for (const [y0, y1, z] of [[TN, 1.35, 20.35], [1.35, STAGE_Y, 19.75]]) mass(paint, paint, [[AE - 0.3, y0], [AE + 0.02, y0], [AE + 0.02, y1], [AE - 0.3, y1]], AUD_EAVE - 0.1, z)
  for (const s of [29.5, 33.0]) rect(dark, F.at, s - 0.45, s + 0.45, s < 30 ? 7.6 : 15.2, s < 30 ? 9.6 : 17.2, 0.06)
  for (const [s, w] of [[1.6, 0.7], [4.6, 0.7], [8.6, 1.9], [12.4, 0.7]]) rect(dark, F.at, s - w / 2, s + w / 2, 5.0, 6.9, 0.05)
  rect(dark, F.at, 12.6, 14.1, FG, 3.6, 0.05)
  // Its covered fire stair steps down northwards: a landing under a roof,
  // then a flight, four times.
  const land: [number, number, number][] = [[0.2, 5.9, 14.0], [8.8, 13.4, 11.7], [16.6, 19.6, 9.0], [22.0, 26.4, 6.3], [29.4, 33.8, 3.2]]
  land.forEach(([a, b, z], i) => {
    const D = 1.5, hi = 2.9
    bar(ochre, F.at, a, b, z - 0.22, z, 0, D)
    bar(rust, F.at, a - 0.1, b, z + hi - 0.12, z + hi, 0, D + 0.1)
    for (const s of [a + 0.06, (a + b) / 2, b - 0.06]) if (det || s !== (a + b) / 2) bar(ochre, F.at, s - 0.06, s + 0.06, z, z + hi, D - 0.14, D - 0.02)
    if (det) for (const r of [0.55, 1.05]) bar(ochre, F.at, a, b, z + r, z + r + 0.07, D - 0.1, D - 0.03, 'tb')
    const nx = land[i + 1]
    if (!nx) return
    const [c, , z1] = nx, at = (s: number, y: number, d: number) => F.at(s, y, d), up: V3 = [0, 0, 1]
    const sheet = (p: Part, h0: number, h1: number, d0: number, d1: number) => { // a sloping slab, seen from both sides
      const q = [at(b, z + h0, d0), at(b, z + h0, d1), at(c, z1 + h1, d1), at(c, z1 + h1, d0)]
      face(p, q, up); face(p, q.slice().reverse(), [0, 0, -1])
    }
    sheet(rust, hi, hi, 0, D + 0.1)
    sheet(ochre, -0.1, -0.1, 0.05, D)
    for (const d of det ? [0.08, D] : [D]) {
      const q = [at(b, z - 0.3, d), at(c, z1 - 0.3, d), at(c, z1 + 0.05, d), at(b, z + 0.05, d)]
      face(ochre, q, [1, 0, 0]); face(ochre, q.slice().reverse(), [-1, 0, 0])
    }
    if (det) {
      for (const h of [0.55, 1.05]) rod(ochre, at(b, z + h, D - 0.06), at(c, z1 + h, D - 0.06), 0.07)
      const k = Math.round((z - z1) / 0.21)
      for (let t = 1; t < k; t++) { const s = b + ((c - b) * t) / k, y = z - ((z - z1) * t) / k; bar(ochre, F.at, s - 0.14, s + 0.14, y - 0.05, y, 0.08, D - 0.02, 'tlr') }
    }
  })
  return { brick, stone, dark, roof, paint, green, tile, ochre, rust, panel, iron }
}

if (import.meta.main) for (const det of [false, true]) {
  const m = build(det)
  await save('Shore Theater', 'nyc-shore-theater', det, [
    { part: m.brick, material: finish('shore-brick', 0xcaa974) },
    { part: m.stone, material: finish('shore-terracotta', 0xe6e1d5) },
    { part: m.dark, material: finish('shore-openings', 0x5c5a63) },
    { part: m.roof, material: PALETTE.roof },
    { part: m.paint, material: finish('shore-paint', 0xddcd9c) },
    { part: m.green, material: finish('shore-bronze-green', 0x74a274) },
    ...(det ? [
      { part: m.tile, material: finish('shore-green-tile', 0x6d8f74) },
      { part: m.ochre, material: finish('shore-stair-ochre', 0xd3ab45) },
      { part: m.rust, material: finish('shore-rust', 0x9c5a44) },
      { part: m.panel, material: finish('shore-joints', 0xcfc9bc) },
      { part: m.iron, material: finish('shore-iron', 0x77736d) },
    ] : []),
  ], { bearing: 351.2, osm: 'way/248496346', height: 38.1 })
}
