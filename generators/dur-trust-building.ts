/**
 * Trust Building (Durham Loan and Trust Company), 212 West Main Street,
 * Durham, North Carolina, 1904-05, with the Art Deco annex of 1932 (Northup &
 * O'Brien) on its north end. Original procedural geometry, CC0-1.0.
 *
 *   bun generators/dur-trust-building.ts
 *
 * Writes the low model and, from the same massing, the detail model.
 * The plan frame is dur-hill-building's, so that the party wall is shared: x
 * along Parrish Street, y along Market Street (bearing 15.2). z = 0 is the
 * lowest ground, the Market Street corner of Main Street, H = 0.6 m below the
 * Hill Building's zero, which is the pavement at the party wall.
 *
 * HEIGHTS (no lidar covers Durham), above z = 0, +/- 0.3 m. Two fits agree:
 *   the solved camera of a plaza photo of the Hill Building (p34, held to that
 *   tower's published 61.6 m) reads cornice 24.7, annex 23.0 and 23.4, its
 *   window heads 16.7 and 20.4; a joint fit of five street photos (t6, t8-t11),
 *   scaled by the OSM corners, reads cornice 25.0, frieze 23.3, belt courses
 *   11.1 and 7.1, window heads 9.3, 13.0, 16.8, arches 20.6. Published: five
 *   storeys, 3.65 m apart in the fits.
 * PLAN: OSM way/1590002554; the annex's depth (4.9) is the "sixteen-foot
 *   addition" of the register and agrees with NC OneMap orthophotos; nine
 *   arched bays on Market Street counted in t11 against the fit's 3.7 m pitch;
 *   the rounded corner's radius from where it leaves the front in t8 and t6.
 * PUBLISHED: Downtown Durham Historic District nomination and additional
 *   documentation (C. de Miranda, 2012),
 *   https://files.nc.gov/ncdcr/nr/DH1692.pdf and .../DH1692ad.pdf: curving
 *   corner, rusticated base storeys, two belt courses, dentil cornice, Ionic
 *   capitals with pendants, hood over three windows with an oculus, limestone
 *   and black granite ground floor of about 1960, chevron lintels and stepped
 *   caps on the annex.
 * ESTIMATED: the east wall's arches repeat the west's (t6 shows the first
 *   three, a plaza photo the last four); the annex's end walls have one window
 *   a floor (p47 shows two of them, on the east); the rear third of the Market
 *   Street base behind trees, from t11; the roof house (aerials; its height,
 *   2.4, by eye). The walls against the Hill Building's low fronts are plain.
 *
 * SIGNS: TRUST over the Main Street door and over the annex door, both in the
 *   detail model only: they stand over doors and are 2 m wide. Traced from t10
 *   and p34. This goes beyond STYLE.md "Famous signs", as the user asked for
 *   real lettering. Left out: the visitor centre's banners and window signs.
 * NIGHT: no night photo of it found, so only the windows glow.
 *
 * PHOTOS (evidence), https://commons.wikimedia.org/wiki/File:...
 *   Warren LeMay, CC0, 2019: The_Trust_Building,_Durham,_NC_(49160959578).jpg
 *     t5, (49160961553) t6, (49160961993) t7, (49160962528) t8, (49160964628)
 *     t9, (49160964998) t10, (49161448971) t11, (49161677617) t13;
 *     Hill_Building_and_One_City_Center,_Durham,_NC_(49161316896).jpg p34;
 *     Hill_Building,_Durham,_NC_(49161319971).jpg p47
 * Aerials: NC OneMap, terms: free and unrestricted use.
 */
import { Kit, ledge, type Hole, type Wall, type XY } from './dur-hill-building'
import { letters } from './dur-kress-building'
import type { Pt } from './lettering'
import type { V3 } from './mesh'
import { PALETTE, finish } from './palette'

const H = 0.6
const WEST = -32.5, EAST = -13.95, SOUTH = -11.57, END = 23.83, NORTH = 28.75, ANNEX_E = -14.5
/** Main Street front: its line, and how much of it is straight. */
const FL = Math.hypot(18.55, 5.66), FU: XY = [18.55 / FL, -5.66 / FL], FN: XY = [FU[1], -FU[0]], STRAIGHT = 15.7
/** The rounded corner, tangent to the front and to the east wall. */
const TURN = Math.PI / 2 + Math.atan2(5.66, 18.55), R = (FL - STRAIGHT) / Math.tan(TURN / 2)
const onFront = (s: number): XY => [WEST + FU[0] * s, SOUTH + FU[1] * s]
const CENTRE: XY = [EAST - R, onFront(STRAIGHT)[1] - FN[1] * R]

const PLINTH = 1.2, BASE = 5.75, BELT1 = 7.1, BELT2 = 11.1, FRIEZE = 23.25, TOP = 24.8, DECK = 24.35
/** Sills and heads of storeys 2 to 4; the arched fifth: sill and spring. */
const ROWS = [[7.3, 9.32], [11.12, 13.05], [14.75, 16.8]], SILL5 = 18.5, SPRING = 19.6
const ANNEX_ROWS = [[7.3, 9.3], [10.95, 12.95], [14.72, 16.74], [18.55, 20.36]]

/** The outline's centroid, in the frame above. */
const ANCHOR: XY = [-23.3, 7.3]

/** TRUST: tall end letters with slab serifs, small ones between, cap height 1. */
const TRUST: Pt[][] = [
  [[0, 1], [0.62, 1]], [[0.31, 1], [0.31, 0]], [[0.16, 0.03], [0.46, 0.03]], [[0.03, 1], [0.03, 0.82]], [[0.59, 1], [0.59, 0.82]],
  [[0.86, 0.3], [0.86, 0.98], [1.12, 0.98], [1.22, 0.86], [1.12, 0.68], [0.86, 0.66]], [[1.02, 0.66], [1.26, 0.3]],
  [[1.46, 1], [1.46, 0.46], [1.58, 0.3], [1.76, 0.3], [1.88, 0.46], [1.88, 1]],
  [[2.46, 0.86], [2.34, 0.98], [2.16, 0.96], [2.1, 0.82], [2.44, 0.5], [2.42, 0.34], [2.26, 0.28], [2.08, 0.4]],
  [[2.64, 1], [3.26, 1]], [[2.95, 1], [2.95, 0]], [[2.8, 0.03], [3.1, 0.03]], [[2.67, 1], [2.67, 0.82]], [[3.23, 1], [3.23, 0.82]],
]

function build(detail: boolean) {
  const k = new Kit({
    brick: finish('cream-brick', 0xecdcc6),
    trim: PALETTE.trim,
    window: PALETTE.window,
    granite: finish('black-granite', 0x4a4f57, 0.5),
    roof: finish('pale-roof', 0xd3d6d5),
    ...(detail ? { letters: finish('rust-letters', 0x9c5a48) } : {}),
  }, 'brick', detail)

  // ---- The run of street walls: Market Street, Main Street, the curve, east
  const west = k.wall([WEST, END], [WEST, SOUTH]), front = k.wall(onFront(0), onFront(STRAIGHT))
  const a0 = -TURN, at = (t: number): XY => [CENTRE[0] + R * Math.cos(a0 + TURN * t), CENTRE[1] + R * Math.sin(a0 + TURN * t)]
  // Two windows a floor on the curve, each on a chord of its own.
  const cuts = detail ? [0, 0.08, 0.17, 0.37, 0.457, 0.543, 0.63, 0.83, 0.92, 1] : [0, 0.17, 0.37, 0.5, 0.63, 0.83, 1]
  const curve = cuts.slice(1).map((t, i) => k.wall(at(cuts[i]), at(t)))
  const lit = curve.filter((w, i) => cuts[i] === 0.17 || cuts[i] === 0.63)
  const east = k.wall([EAST, CENTRE[1]], [EAST, END])
  const Q = (q: number) => west.L - q

  /** A paired or single sash window, with a stone lintel and sill close up. */
  const sash = (w: Wall, s: number, b: number, z: number[], pair: boolean, stone: boolean) => {
    const a = s - b / 2, e = s + b / 2
    if (!detail) { w.rect('window', a, e, z[0], z[1], 0.04); if (pair) w.rect('trim', s - 0.14, s + 0.14, z[0], z[1], 0.06); return }
    if (pair) w.rect('trim', s - 0.13, s + 0.13, z[0], z[1], -0.12)
    for (const [x0, x1] of pair ? [[a, s - 0.13], [s + 0.13, e]] : [[a, e]]) w.rect('trim', x0, x1, (z[0] + z[1]) / 2 - 0.04, (z[0] + z[1]) / 2 + 0.04, -0.13)
    if (stone) { w.block('roof', a - 0.15, e + 0.15, z[1], z[1] + 0.34, 0, 0.07, true); w.block('roof', a - 0.1, e + 0.1, z[0] - 0.14, z[0], 0, 0.07, true) }
  }
  const hole = (s: number, b: number, z: number[]): Hole => ({ s, w: b, z0: z[0], z1: z[1], depth: 0.18, sheet: 'window' })
  const N = detail ? 8 : 6
  /** A round-headed pair in a brick arch, on the wall's face. */
  const arch = (w: Wall, s: number) => {
    const r = 1.03, ring = (q: number, i: number): Pt => [s + q * Math.cos((Math.PI * i) / N), SPRING + q * Math.sin((Math.PI * i) / N)]
    const pane = (m: string, q: number, z0: number, d: number) => {
      w.rect(m, s - q, s + q, z0, SPRING, d)
      for (let i = 0; i < N; i++) k.parts[m].tri(w.p(s, SPRING, d), w.p(...ring(q, i), d), w.p(...ring(q, i + 1), d))
    }
    if (detail) pane('trim', r + 0.13, SILL5, 0.03)
    pane('window', r, SILL5, 0.05)
    w.rect('trim', s - 0.14, s + 0.14, SILL5, SPRING + r - 0.02, 0.07)
    if (!detail) return
    w.rect('trim', s - r, s + r, SPRING - 0.1, SPRING, 0.075)
    w.block('roof', s - r - 0.15, s + r + 0.15, SILL5 - 0.14, SILL5, 0, 0.08, true)
    // The brick arch stands proud, with an outer shadow line.
    for (let i = 0; i < N; i++) {
      const [a, b, c, d] = [ring(1.38, i), ring(1.62, i), ring(1.62, i + 1), ring(1.38, i + 1)]
      k.parts.brick.quad(w.p(...a, 0.15), w.p(...b, 0.15), w.p(...c, 0.15), w.p(...d, 0.15))
      k.parts.brick.quad(w.p(...b, 0.15), w.p(...b, 0), w.p(...c, 0), w.p(...c, 0.15))
    }
  }
  /** An Ionic capital with its pendant, on the pier between two arches. */
  const capital = (w: Wall, s: number, half = 0.42) => {
    w.block('trim', s - half, s + half, SPRING - 0.18, SPRING + 0.18, 0, 0.16, true)
    if (!detail) return
    for (const m of [-1, 1]) w.block('trim', s + m * (half - 0.05) - 0.17, s + m * (half - 0.05) + 0.17, SPRING - 0.12, SPRING + 0.3, 0, 0.22, true)
    w.block('trim', s - 0.11, s + 0.11, SPRING - 0.55, SPRING - 0.18, 0, 0.12, true)
  }
  /** Piers between the bays, standing a little proud above the second belt. */
  const pier = (w: Wall, s: number, half: number) => w.block('brick', s - half, s + half, BELT2, SPRING - 0.18, 0, 0.1)
  /** Bands of rusticated brick across the second storey, between windows. */
  const rustic = (w: Wall, gaps: [number, number][]) => {
    if (!detail) return
    for (const [a, b] of gaps) for (let i = 0; i < 4; i++) w.block('brick', a, b, 7.42 + i * 0.5, 7.82 + i * 0.5, 0, 0.07, true)
  }

  // ---- Market Street: nine arched bays
  const bays = Array.from({ length: 9 }, (_, i) => 2.45 + i * 3.72), PW = 2.07
  west.face(0, west.L, BASE, FRIEZE, detail ? bays.flatMap((q) => ROWS.map((z) => hole(Q(q), PW, z))) : [])
  for (const q of bays) { ROWS.forEach((z, i) => sash(west, Q(q), PW, z, true, i > 0)); arch(west, Q(q)) }
  for (let i = 0; i <= 9; i++) { const q = i === 0 ? 0.45 : i === 9 ? 34.6 : 0.59 + i * 3.72; pier(west, Q(q), i === 0 ? 0.45 : i === 9 ? 0.8 : 0.42); capital(west, Q(i === 0 ? 0.5 : q)) }
  rustic(west, [...bays.map((q, i): [number, number] => [Q(q - PW / 2), Q(i ? bays[i - 1] + PW / 2 : 0)]).map(([a, b]): [number, number] => [Math.min(a, b), Math.max(a, b)]), [0, Q(bays[8] + PW / 2)]])

  // ---- Main Street: an arched bay each side of three windows under a hood
  const M = STRAIGHT / 2, arches = [M - 5, M + 5], three = [M - 1.6, M, M + 1.6]
  const rows5 = [...ROWS, [18.4, 20.35]]
  front.face(0, STRAIGHT, BASE, FRIEZE, detail ? [...arches.flatMap((s) => ROWS.map((z) => hole(s, PW, z))), ...three.flatMap((s) => rows5.map((z) => hole(s, 0.92, z)))] : [])
  for (const s of arches) { ROWS.forEach((z, i) => sash(front, s, PW, z, true, i > 0)); arch(front, s) }
  for (const s of three) rows5.forEach((z, i) => sash(front, s, 0.92, z, false, i === 1 || i === 2))
  for (const s of [0.5, M - 3.3, M + 3.3, STRAIGHT - 0.45]) { pier(front, s, 0.4); capital(front, s) }
  for (const m of [-1, 1]) {
    // Banded piers beside the three windows, up to the hood.
    if (detail) for (let i = 0; i < 9; i++) front.block('brick', M + m * 2.52 - 0.3, M + m * 2.52 + 0.3, BELT2 + 0.1 + i, BELT2 + 0.98 + i, 0, 0.15, true)
    else front.block('brick', M + m * 2.52 - 0.3, M + m * 2.52 + 0.3, BELT2, 20.1, 0, 0.15)
    front.block('trim', M + m * 2.52 - 0.32, M + m * 2.52 + 0.32, 20.1, 20.9, 0, 0.24, true)
  }
  front.block('trim', M - 2.84, M + 2.84, 20.9, 21.25, 0, 0.3, true)
  rustic(front, [[0, M - 5 - PW / 2], [M - 5 + PW / 2, three[0] - 0.46], [three[0] + 0.46, three[1] - 0.46], [three[1] + 0.46, three[2] - 0.46], [three[2] + 0.46, M + 5 - PW / 2], [M + 5 + PW / 2, STRAIGHT]])
  /** A round window in a wreath. */
  const oculus = (w: Wall, s: number, z: number) => {
    const n = detail ? 12 : 8, p = (q: number, i: number): Pt => [s + q * Math.cos((2 * Math.PI * i) / n), z + q * Math.sin((2 * Math.PI * i) / n)]
    for (let i = 0; i < n; i++) {
      k.parts.window.tri(w.p(s, z, 0.05), w.p(...p(0.46, i), 0.05), w.p(...p(0.46, i + 1), 0.05))
      k.parts.trim.quad(w.p(...p(0.44, i), 0.13), w.p(...p(0.72, i), 0.13), w.p(...p(0.72, i + 1), 0.13), w.p(...p(0.44, i + 1), 0.13))
      k.parts.trim.quad(w.p(...p(0.72, i), 0.13), w.p(...p(0.72, i), 0), w.p(...p(0.72, i + 1), 0), w.p(...p(0.72, i + 1), 0.13))
      if (detail) k.parts.trim.quad(w.p(...p(0.44, i), 0), w.p(...p(0.44, i), 0.13), w.p(...p(0.44, i + 1), 0.13), w.p(...p(0.44, i + 1), 0))
    }
  }
  oculus(front, M, 22.2)
  if (detail) front.block('trim', M - 1.15, M + 1.15, 21.25, 21.5, 0, 0.18)

  // ---- The rounded corner
  for (const w of curve) {
    const own = lit.includes(w)
    w.face(0, w.L, BASE, FRIEZE, detail && own ? rows5.map((z) => hole(w.L / 2, w.L - 0.02, z)) : [])
    if (own) for (const z of rows5) { if (!detail) w.rect('window', 0.04, w.L - 0.04, z[0], z[1], 0.03); else sash(w, w.L / 2, w.L - 0.02, z, false, false) }
  }
  // Shadow lines of its banded brick, between the windows of each floor.
  if (detail) for (const w of curve) for (const z of [9.7, 10.2, 13.45, 13.95, 14.4, 17.2, 17.65, 18.1]) w.rect('roof', 0, w.L, z, z + 0.07, 0.015)
  oculus(k.wall(at(0.44), at(0.56)).out(0.05), Math.hypot(at(0.44)[0] - at(0.56)[0], at(0.44)[1] - at(0.56)[1]) / 2, 22.2)

  // ---- East wall, seen above the Hill Building's low fronts and its court
  const E = (y: number) => y - CENTRE[1], court = [E(-9), E(17)], roofline = 12.6
  const eb = Array.from({ length: 9 }, (_, i) => 2.3 + i * 3.72), inCourt = (s: number) => s - 1.1 > court[0] && s + 1.1 < court[1]
  east.face(0, court[0], roofline, FRIEZE, detail ? eb.filter((s) => s < court[0]).map((s) => hole(s, PW, ROWS[2])).filter((h) => h.s + h.w / 2 < court[0]) : [])
  east.face(court[0], court[1], 6.6, FRIEZE, detail ? eb.filter(inCourt).flatMap((s) => ROWS.map((z) => hole(s, PW, z))) : [])
  east.face(court[1], east.L, roofline, FRIEZE, detail ? eb.filter((s) => s - PW / 2 > court[1]).map((s) => hole(s, PW, ROWS[2])) : [])
  // Plain party walls, buried in the Hill Building.
  east.rect('brick', 0, court[0], 0, roofline); east.rect('brick', court[0], court[1], 0, 6.6); east.rect('brick', court[1], east.L, 0, roofline)
  for (const s of eb) {
    if (inCourt(s)) ROWS.forEach((z) => sash(east, s, PW, z, true, false))
    else if (s + PW / 2 < court[0] || s - PW / 2 > court[1]) sash(east, s, PW, ROWS[2], true, false)
    arch(east, s)
  }
  for (let i = 0; i <= 9; i++) capital(east, i === 0 ? 0.45 : 0.44 + i * 3.72)

  // ---- Street level: pale stone over a black plinth
  const door = M + 0.15, low = [2.85, door, M + 5]
  /** An arched opening in the stone, on the face of the wall. */
  const portal = (w: Wall, s: number, half: number, z0: number, spring: number, m: string, d: number) => {
    w.rect(m, s - half, s + half, z0, spring, d)
    for (let i = 0; i < N; i++) k.parts[m].tri(w.p(s, spring, d), w.p(s + half * Math.cos((Math.PI * i) / N), spring + half * Math.sin((Math.PI * i) / N), d), w.p(s + half * Math.cos((Math.PI * (i + 1)) / N), spring + half * Math.sin((Math.PI * (i + 1)) / N), d))
  }
  front.rect('trim', 0, STRAIGHT, 0, BASE)
  low.forEach((s, i) => {
    if (detail) portal(front, s, 1.12, i === 1 ? 0.3 : 0.8, 2.95, 'granite', 0.03)
    portal(front, s, 0.98, i === 1 ? 0.35 : 0.95, 2.95, 'window', 0.05)
    if (i === 1) { front.rect('granite', s - 0.98, s + 0.98, 2.72, 2.86, 0.07); front.rect('granite', s - 0.05, s + 0.05, 0.35, 2.72, 0.07) }
    else if (detail) front.rect('trim', s - 0.98, s + 0.98, 2.5, 2.6, 0.07)
  })
  // Plinth between the openings, and the piers that divide the front.
  for (const [a, b] of [[0, low[0] - 1.25], [low[0] + 1.25, low[1] - 1.25], [low[1] + 1.25, low[2] - 1.25], [low[2] + 1.25, STRAIGHT]]) front.block('granite', a, b, 0, PLINTH + 0.1, 0, 0.1)
  for (const s of [0.45, M - 2.6, M + 2.6, STRAIGHT - 0.45]) front.block('trim', s - 0.4, s + 0.4, PLINTH + 0.1, BASE, 0, 0.12)
  // The Hill Building's shopfront carries on across the foot of the curve.
  const infill = k.wall(onFront(STRAIGHT), onFront(FL - 0.02)), CAP = 4.55 + H
  infill.rect('granite', 0, infill.L, 0, CAP)
  infill.block('window', 0.75, 2.5, 1.3, 3.5, 0, 0.05)
  infill.block('roof', 0, infill.L, 3.9 + H, CAP, 0, 0.28, true)
  k.parts.roof.tri([...onFront(STRAIGHT), CAP] as V3, [...onFront(FL - 0.02), CAP] as V3, [EAST - 0.01, CENTRE[1], CAP] as V3)
  for (const w of curve) w.rect('trim', 0, w.L, CAP, BASE)

  // Market Street base: pierced screens at each end of a blank panelled wall.
  west.rect('trim', 0, west.L, 0, BASE)
  west.block('granite', Q(19), west.L, 0, PLINTH, 0, 0.1); west.block('granite', 0, Q(22.3), 0, 0.9, 0, 0.08)
  for (const [a, b] of [[0.45, 2.75], [14.1, 18.7]]) {
    const s0 = Q(b), s1 = Q(a), z0 = PLINTH, z1 = 5.6
    if (!detail) { west.rect('roof', s0, s1, z0, z1, 0.05); continue }
    west.rect('granite', s0, s1, z0, z1, 0.03)
    // The screen's blocks, two real ones to each drawn one.
    const nx = Math.round((s1 - s0) / 0.58), nz = Math.round((z1 - z0) / 0.63), dx = (s1 - s0) / nx, dz = (z1 - z0) / nz
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
      const c: Pt = [s0 + (i + 0.5) * dx, z0 + (j + 0.5) * dz], h = 0.88
      west.k.parts.trim.quad(west.p(c[0] - (dx / 2) * h, c[1], 0.06), west.p(c[0], c[1] - (dz / 2) * h, 0.06), west.p(c[0] + (dx / 2) * h, c[1], 0.06), west.p(c[0], c[1] + (dz / 2) * h, 0.06))
    }
    for (let i = 0; i <= nx; i++) west.rect('trim', Math.max(s0, s0 + i * dx - 0.045), Math.min(s1, s0 + i * dx + 0.045), z0, z1, 0.07)
    for (let j = 0; j <= nz; j++) west.rect('trim', s0, s1, Math.max(z0, z0 + j * dz - 0.045), Math.min(z1, z0 + j * dz + 0.045), 0.075)
  }
  if (detail) for (const q of [5.03, 7.3, 9.57, 11.83]) west.rect('roof', Q(q) - 0.03, Q(q) + 0.03, PLINTH, 5.6, 0.02)
  // Display box, rear door and windows.
  west.block('trim', Q(3.95), Q(1.85), 0.45, 2.75, 0, 0.35, true); west.rect('window', Q(3.75), Q(2.05), 0.65, 2.5, 0.37)
  west.rect('granite', Q(21.95), Q(20.2), 0, 2.9, 0.09); west.rect('window', Q(21.75), Q(20.4), 2.25, 2.75, 0.11)
  for (const q of [21.08, 24.8, 28.4, 32.2]) { const r = q < 22 ? [4.2, 5.2] : [1.3, 3.1]; west.rect('window', Q(q) - 0.85, Q(q) + 0.85, r[0], r[1], 0.04); west.rect('trim', Q(q) - 0.11, Q(q) + 0.11, r[0], r[1], 0.06) }

  // ---- Belt courses and the great cornice, carried round the corner
  const arcs = curve
  const street = [west, front, ...arcs]
  // Where the curve reaches the Hill Building's party wall the belts stop.
  const inside = (w: Wall) => Math.max(w.a[0], w.b[0]) + 0.5 < -13.9
  const belt = (z: number, d: number) => [[0, z - 0.42], [d * 0.45, z - 0.36], [d * 0.55, z - 0.18], [d, z - 0.14], [d, z - 0.03], [0, z]]
  const beltLow = (z: number, d: number) => [[0, z - 0.4], [d, z - 0.2], [d, z - 0.03], [0, z]]
  street.forEach((w, i) => {
    if (i > 1 && !inside(w)) return
    for (const z of [BELT1, BELT2]) ledge(k, street, i, (detail ? belt : beltLow)(z, 0.4), 'trim')
    if (detail) ledge(k, street, i, [[0, BASE - 0.05], [0.12, BASE], [0.12, BASE + 0.12], [0.2, BASE + 0.16], [0.2, BASE + 0.26], [0, BASE + 0.3]], 'trim')
    w.rect('trim', 0, w.L, BASE, BELT1 - 0.3, 0.012)
  })
  // The cornice turns the north corners and dies on the annex roof.
  const nw = k.wall([WEST + 2.6, END], [WEST, END]), ne = k.wall([EAST, END], [EAST - 2.6, END])
  const full = [nw, west, front, ...arcs, east, ne]
  const prof = detail
    ? [[0, FRIEZE], [0.1, FRIEZE], [0.1, FRIEZE + 0.18], [0.17, FRIEZE + 0.18], [0.17, FRIEZE + 0.36], [0.24, FRIEZE + 0.42], [0.12, FRIEZE + 0.48], [0.12, 23.98], [0.2, 24.02], [0.2, 24.28], [0.95, 24.34], [0.95, 24.5], [1.12, 24.66], [1.12, TOP], [-0.35, TOP], [-0.35, DECK]]
    : [[0, FRIEZE], [0.16, FRIEZE], [0.16, 24.0], [0.36, 24.02], [0.36, 24.3], [1.02, 24.34], [1.12, TOP], [-0.35, TOP], [-0.35, DECK]]
  full.forEach((_, i) => ledge(k, full, i, prof, 'trim'))
  // Ends of the returns: the profile closed back to the wall.
  for (const [w, s, forward] of [[nw, 0, false], [ne, ne.L, true]] as [Wall, number, boolean][]) {
    for (let i = 0; i + 1 < prof.length; i++) {
      const [d0, z0] = prof[i], [d1, z1] = prof[i + 1]
      if (Math.abs(z1 - z0) < 1e-6) continue
      const q = [w.p(s, z0, d0), w.p(s, z1, d1), w.p(s, z1, -0.35), w.p(s, z0, -0.35)] as const
      if ((z1 > z0) !== forward) k.parts.trim.quad(q[3], q[2], q[1], q[0]); else if (z1 > z0) k.parts.trim.quad(q[0], q[1], q[2], q[3])
    }
  }
  if (detail) for (const w of [...street, east]) {
    const n = Math.max(1, Math.round(w.L / (w === east ? 0.9 : 0.62)))
    for (let i = 0; i < n; i++) { const s = ((i + 0.5) * w.L) / n; w.rect('trim', s - 0.14, s + 0.14, 24.02, 24.29, 0.42); w.cross('trim', s - 0.14, 24.02, 24.29, 0.2, 0.42, false); w.cross('trim', s + 0.14, 24.02, 24.29, 0.2, 0.42, true); w.level('trim', s - 0.14, s + 0.14, 24.02, 0.2, 0.42, false) }
  }

  // ---- Roof
  const ring: XY[] = [[WEST, SOUTH], ...cuts.map(at), [EAST, END], [WEST, END]]
  const inner = k.inset(ring, 0.33)
  k.lid(inner, DECK, 'roof')
  const back = k.wall([EAST, END], [WEST, END])
  back.block('brick', 2.6, back.L - 2.6, 22.4, DECK + 0.1, -0.4, 0); back.behind('brick', 2.6, back.L - 2.6, DECK, DECK + 0.1, -0.4)
  back.rect('brick', 0, EAST - ANNEX_E, 0, 22.4); back.rect('brick', 0, 2.6, 22.4, FRIEZE); back.rect('brick', back.L - 2.6, back.L, 22.4, FRIEZE)
  k.box([[-27.5, 12.2], [-23.4, 12.2], [-23.4, 16.6], [-27.5, 16.6]], DECK, DECK + 2.4, 'roof')
  k.box([[-28.2, 7.8], [-23.4, 7.8], [-23.4, 12.2], [-28.2, 12.2]], DECK, DECK + 1.3, 'roof')

  if (detail) k.box([[-15.5, 24.0], [-14.7, 24.0], [-14.7, 24.8], [-15.5, 24.8]], 22.4, TOP + 1, 'trim')

  // ---- The annex: brick piers with cast-stone caps on a limestone base
  const north = k.wall([ANNEX_E, NORTH], [WEST, NORTH]), aw = k.wall([WEST, NORTH], [WEST, END]), ae = k.wall([ANNEX_E, END], [ANNEX_E, NORTH])
  const C = north.L / 2, four = [C - 6.08, C - 2.03, C + 2.03, C + 6.08], AB = 5.75, SH = 23.0, MID = 23.4
  north.face(0, north.L, AB, SH - 0.12, detail ? four.flatMap((s) => ANNEX_ROWS.map((z) => hole(s, PW, z))) : [])
  for (const s of four) for (const z of ANNEX_ROWS) sash(north, s, PW, z, true, false)
  const edges = [0, ...four.flatMap((s) => [s - 1.05, s + 1.05]), north.L]
  for (let i = 0; i < edges.length; i += 2) {
    north.block('brick', edges[i], edges[i + 1], AB + 0.2, 20.6, 0, 0.1)
    north.block('roof', edges[i], edges[i + 1], 20.6, 21.42, 0, 0.14, true)
    if (i + 2 < edges.length) north.rect('roof', edges[i + 1], edges[i + 2], 20.4, 21.2, 0.03)
    // Chevrons over the top windows.
    if (detail && i + 2 < edges.length) for (let j = 0; j < 5; j++) { const s = edges[i + 1] + 0.21 + j * 0.42; for (const m of [-1, 1]) k.parts.granite.quad(...((m > 0 ? [[0, 0], [0.18, 0.3], [0.18, 0.38], [0, 0.08]] : [[-0.18, 0.3], [0, 0], [0, 0.08], [-0.18, 0.38]]).map(([u, v]) => north.p(s + u, 20.62 + v, 0.05)) as [V3, V3, V3, V3])) }
  }
  north.rect('trim', 0, north.L, 0, AB); north.block('trim', 0, north.L, AB - 0.05, AB + 0.2, 0, 0.12, true)
  for (const s of four) for (const z of [[1.6, 2.65], [3.7, 4.7]]) north.rect('window', s - 0.62, s + 0.62, z[0], z[1], 0.04)
  // The recessed door in its stepped surround, under its name.
  north.block('trim', C - 1.45, C + 1.45, 0, 3.75, 0, 0.18); north.block('trim', C - 1.1, C + 1.1, 3.75, 4.05, 0, 0.18)
  north.rect('granite', C - 1.15, C + 1.15, 0, 3.55, 0.2); north.rect('window', C - 0.7, C + 0.7, 0.2, 2.55, 0.22)
  if (detail) north.rect('granite', C - 0.05, C + 0.05, 0.2, 2.55, 0.24)
  for (const w of [aw, ae]) {
    const z0 = w === ae ? roofline : AB
    const rows = ANNEX_ROWS.filter((z) => z[0] > z0)
    w.face(0, w.L, z0, SH - 0.12, detail ? rows.map((z) => hole(w.L / 2, 1, z)) : [])
    for (const z of rows) sash(w, w.L / 2, 1, z, false, false)
    w.rect('roof', w === aw ? 0 : w.L - 1.2, w === aw ? 1.2 : w.L, 20.6, 21.42, 0.02)
  }
  ae.rect('brick', 0, ae.L, 0, roofline); aw.rect('trim', 0, aw.L, 0, AB); aw.rect('window', aw.L / 2 - 0.5, aw.L / 2 + 0.5, 1.6, 2.9, 0.04)
  const ar: XY[] = [[WEST, END], [ANNEX_E, END], [ANNEX_E, NORTH], [WEST, NORTH]]
  k.roof(ar, SH, SH - 0.7, 0.35, 'roof', 0.12, 'roof')
  north.block('roof', C - 5.35, C + 5.35, SH - 0.12, MID, -0.35, 0.001); north.behind('roof', C - 5.35, C + 5.35, SH - 0.12, MID, -0.35)
  for (const [x, w] of [[-29, 2.6], [-23.7, 2.6], [-19, 3]]) k.box([[x - w / 2, 25], [x + w / 2, 25], [x + w / 2, 26.8], [x - w / 2, 26.8]], SH - 0.7, SH + 0.5, 'roof')

  if (detail) {
    // TRUST over both doors.
    letters(front, 'letters', TRUST, 0.09, ([u, v]) => [door - 0.95 + (u * 1.9) / 3.26, 4.5 + v * 0.72], 0, 0.1, false)
    letters(north, 'trim', TRUST.filter((_, i) => i !== 2 && i !== 11), 0.07, ([u, v]) => [C - 0.8 + (u * 1.6) / 3.26, 2.85 + v * 0.45], 0.2, 0.23, true)
  }
  smooth(k)
  return k
}

/** Round off the shading of everything that stands on the curved corner. */
function smooth(k: Kit) {
  for (const p of Object.values(k.parts)) for (let i = 0; i < p.pos.length; i += 3) {
    if (Math.abs(p.nrm[i + 1]) > 0.02) continue
    const x = p.pos[i] - CENTRE[0], y = -p.pos[i + 2] - CENTRE[1], r = Math.hypot(x, y), a = Math.atan2(y, x)
    if (r < R - 0.25 || r > R + 1.3 || a < -TURN - 0.001 || a > 0.001) continue
    if ((x * p.nrm[i] - y * p.nrm[i + 2]) / r < 0.95) continue
    p.nrm[i] = x / r; p.nrm[i + 2] = -y / r
  }
}

if (import.meta.main) {
  for (const detail of [false, true]) await build(detail).write('dur-trust-building', `dur-trust-building${detail ? '.detail' : ''}.glb`, ...ANCHOR)
}
