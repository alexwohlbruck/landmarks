/**
 * Jefferson Standard Building, 101 North Elm Street, Greensboro, North
 * Carolina. Charles C. Hartmann, 1922-23. Original procedural geometry,
 * CC0-1.0.
 *
 *   bun generators/gso-jefferson-standard.ts
 *
 * Writes the low and the detail model, with the facade helpers and in the
 * frame of `gso-lincoln-financial.ts`, the 1990 tower joined to its west side:
 * x along Market Street, y along Elm Street (bearing 3.7), metres about the
 * centre of OSM way/208115796. Heights below are above that tower's lowest
 * ground; this model's own z = 0 is G = 1.6 m higher, the lowest ground under
 * it, its north-west corner. The Elm Street pavement is at about 3.
 *
 * HEIGHTS (no lidar covers Greensboro).
 *   published: 233 ft / 71 m, 17 or 18 floors (OSM; seventeen in the National
 *     Register nomination, which counts the penthouse). Wikipedia's article
 *     gives this building the 374 ft of the 1990 tower by mistake.
 *   camera fit, five photos solved together with the OSM outline: base 11.9
 *     +/- 0.4, course 15.3 +/- 0.5, sill of the arches 53.7 +/- 0.8, main
 *     cornice 65.1 +/- 0.9, crest of the penthouse 73.5 +/- 1.5, which is 70.5
 *     above Elm Street and so agrees with the published figure.
 *   The lift houses behind the crest rest on one photo: 77 and 78.5 +/- 2.
 * PLAN: OSM way/208115796 and its parts 467218959 and 807732943, checked
 *   against NC OneMap orthophotos of 2012-15 and 2016-19. The court is open to
 *   the east, on Elm Street. Windows and bays from the fit, +/- 0.3 m.
 * PUBLISHED, National Register nomination (1975),
 *   https://files.nc.gov/ncdcr/nr/GF0011.pdf: U plan; granite base, terra
 *   cotta above; three double bays to each tower on Elm Street and seven on
 *   Market Street; iron panels between the top storeys; frontispiece with the
 *   date 1922 and a copy of Houdon's bust of Jefferson; frieze lettered
 *   "Jefferson Standard Life Insurance Co."; cast-iron shopfront running two
 *   bays past the towers; plain brick walls on the other two sides.
 * ESTIMATED: the north wall's windows (one steep photo), the west wall above
 *   and beside the link, the bays inside the court (three photos show its
 *   back and parts of its sides), roof plant.
 * LEFT OUT: the 2019 builders' hoist and scaffold (temporary), "Protection",
 *   "Security" and the date on the frontispiece (letters under 0.3 m), the
 *   garlands and Indian-head cartouches (drawn as plain ovals), window blinds.
 *
 * LETTERING beyond STYLE.md's "Famous signs", at the user's wish: the carved
 * frieze, in the detail model, a shade darker than the terra cotta so that it
 * can be read. NIGHT: no night photo was found, so only windows and doors are
 * lit.
 *
 * PHOTOS (evidence), https://commons.wikimedia.org/wiki/File:...
 *   Warren LeMay, CC0: Jefferson_Standard_Insurance_Company_Building,_
 *     Greensboro,_NC_(...).jpg: 48992702598, 48992703798, 48993239661,
 *     48993438047 (2019)
 *   Warren LeMay, CC BY-SA 4.0: Jefferson_Standard_Building,_Greensboro,_NC.jpg
 *   Ptncsu12, CC BY-SA 3.0: Jefferson_Standard_Building.jpg (2014)
 *   Rhpotter, CC BY-SA 3.0: Jefferson_Standard_Building_(Greensboro,_North_
 *     Carolina)_1.jpg
 * Aerials: NC OneMap, terms: free and unrestricted use.
 */
import { Kit, ledge, type Wall, type XY } from './dur-hill-building'
import { archBand, archCut, archPanel, corbels, crownBay, disc, rib, shaftWall, turned, write } from './gso-lincoln-financial'
import { Pen, type Pt } from './lettering'
import type { V3 } from './mesh'
import { PALETTE, finish } from './palette'

const G = 1.6
const BASE = 11.9, COURSE = 15.3, BAND = 53.7, CORNICE = 65.1, TOP = 71.6
const PITCH = (BAND - COURSE) / 11
const W1 = 6.62, W2 = 9, S = -25.3, N = 17.5, E = 42.4, C0 = -11.4, C1 = 3.6, CW = 21.6, NX = 28.5
/** The floor of the court, behind the frontispiece. */
const COURT = 15.6
const ANCHOR: XY = [24.5, 1.5]

/** The frieze's plain capitals, height 1. */
function capitals(text: string) {
  const pen = new Pen()
  const glyph: Record<string, [number, (p: Pen) => void]> = {
    J: [0.5, (p) => p.moveTo([0.36, 1]).lineTo([0.36, 0.22]).quadTo([0.33, 0], [0.16, 0]).lineTo([0.02, 0.06])],
    E: [0.52, (p) => { p.moveTo([0.46, 1]).lineTo([0.04, 1]).lineTo([0.04, 0]).lineTo([0.48, 0]); p.moveTo([0.04, 0.52]).lineTo([0.4, 0.52]) }],
    F: [0.5, (p) => { p.moveTo([0.46, 1]).lineTo([0.04, 1]).lineTo([0.04, 0]); p.moveTo([0.04, 0.52]).lineTo([0.4, 0.52]) }],
    R: [0.62, (p) => { p.moveTo([0.04, 0]).lineTo([0.04, 1]).lineTo([0.32, 1]).arc([0.32, 0.75], -Math.PI, 5).lineTo([0.04, 0.5]); p.moveTo([0.3, 0.5]).lineTo([0.58, 0]) }],
    S: [0.58, (p) => p.moveTo([0.5, 0.86]).cubicTo([0.38, 1.05], [0.04, 1.03], [0.06, 0.74], 4).cubicTo([0.08, 0.5], [0.52, 0.55], [0.52, 0.26], 4).cubicTo([0.52, -0.05], [0.12, -0.06], [0.03, 0.17], 4)],
    O: [0.84, (p) => p.circle([0.4, 0.5], 0.37, 0.5, 12)],
    N: [0.72, (p) => p.moveTo([0.04, 0]).lineTo([0.04, 1]).lineTo([0.62, 0]).lineTo([0.62, 1])],
    T: [0.62, (p) => { p.moveTo([0, 1]).lineTo([0.58, 1]); p.moveTo([0.29, 1]).lineTo([0.29, 0]) }],
    A: [0.72, (p) => { p.moveTo([0, 0]).lineTo([0.34, 1]).lineTo([0.68, 0]); p.moveTo([0.12, 0.34]).lineTo([0.56, 0.34]) }],
    D: [0.72, (p) => p.moveTo([0.04, 0]).lineTo([0.04, 1]).lineTo([0.26, 1]).cubicTo([0.78, 1], [0.78, 0], [0.26, 0], 7).lineTo([0.04, 0])],
    L: [0.5, (p) => p.moveTo([0.04, 1]).lineTo([0.04, 0]).lineTo([0.46, 0])],
    I: [0.2, (p) => p.moveTo([0.08, 0]).lineTo([0.08, 1])],
    U: [0.68, (p) => p.moveTo([0.04, 1]).lineTo([0.04, 0.3]).cubicTo([0.06, -0.08], [0.56, -0.08], [0.58, 0.3], 5).lineTo([0.58, 1])],
    C: [0.74, (p) => p.moveTo([0.68, 0.82]).cubicTo([0.48, 1.12], [0.03, 1.02], [0.03, 0.5], 5).cubicTo([0.03, -0.02], [0.48, -0.12], [0.68, 0.18], 5)],
    '.': [0.26, (p) => p.moveTo([0.1, 0.44]).lineTo([0.1, 0.58])],
  }
  let u = 0
  for (const c of text) { const [adv, draw] = glyph[c], q = new Pen(); draw(q); pen.add(q, u); u += adv + 0.13 }
  return { paths: pen.paths, width: u - 0.13 }
}

function build(detail: boolean) {
  const k = new Kit({
    terra: finish('cream-terra-cotta', 0xe6e0d4, 0.7),
    granite: finish('pale-granite', 0xdcd8cd),
    window: { ...PALETTE.window, color: 0x7893aa },
    iron: finish('dark-iron', 0x545a61),
    brick: finish('red-brick-infill', 0xb98573),
    roof: finish('white-roof', 0xd6d8d6),
    ...(detail ? { trim: finish('grey-frames', 0xb9bdb9), entrance: PALETTE.entrance, letters: finish('carved-shadow', 0xa59c8c) } : {}),
  }, 'terra', detail)
  const leaf = detail ? 'entrance' : 'window'

  const u: XY[] = [[W1, S], [E, S], [E, C0], [CW, C0], [CW, C1], [E, C1], [E, N], [W2, N], [W2, -9.7], [W1, -9.7]]
  const walls = k.ring(u)
  /** Double bays on each dressed wall: how many, how far apart, where the first stands. */
  const dressed: [number, number, number, number][] = [
    [0, 7, 4.97, 3.53], [1, 3, 4.5, 2.45], [2, 4, 4.85, 3.13], [3, 3, 4.72, 2.78], [4, 4, 4.85, 3.13], [5, 3, 4.5, 2.45],
  ]

  // ---- Towers: eleven storeys between clustered piers, then the arches
  for (const [i, n, step, first] of dressed) {
    const w = walls[i], inner = i > 1 && i < 5, bays = Array.from({ length: n }, (_, j) => first + j * step)
    const start = inner ? COURSE + PITCH : COURSE, rows = inner ? 10 : 11
    shaftWall(w, { bays, off: 0.94, width: 1.1, z0: start, pitch: PITCH, n: rows, foot: 0.4, head: 2.45, s0: 0, s1: w.L, top: BAND, group: 2, bars: [] })
    if (inner) {
      w.rect('terra', 0, w.L, COURT, start)
      for (const b of bays) for (const o of [-0.94, 0.94]) w.rect('window', b + o - 0.55, b + o + 0.55, COURSE + 0.4, COURSE + 2.45, 0.04)
    }
    if (detail) for (const b of bays) for (let j = inner ? 1 : 0; j < 11; j++) for (const o of [-0.94, 0.94]) w.rect('trim', b + o - 0.55, b + o + 0.55, COURSE + j * PITCH + 1.4, COURSE + j * PITCH + 1.48, -0.31)
    const zc = 63.6, r = Math.min(2.02, step / 2 - 0.2)
    let at = 0
    for (const b of bays) {
      w.rect('terra', at, b - r, BAND, zc); at = b + r
      crownBay(w, { s: b, r, off: 0.94, half: 0.6, z0: BAND, sill: BAND + 0.5, spring: 60.9, big: 61.35, top: zc, depth: 0.4, eye: 62.35 })
      // Iron panels between the fourteenth and fifteenth floors, and in the window heads.
      for (const o of [-0.94, 0.94]) {
        w.rect('iron', b + o - 0.6, b + o + 0.6, 57.0, 58.2, -0.33)
        if (detail) { archPanel(w, 'iron', b + o, 0.6, 60.7, 60.9, -0.33, 8); w.rect('trim', b + o - 0.6, b + o + 0.6, 59.5, 59.58, -0.33); w.rect('trim', b + o - 0.6, b + o + 0.6, 55.6, 55.68, -0.33) }
      }
      if (detail) for (const o of [-1.72, 0, 1.72]) rib(w, 'terra', b + o, 0.16, BAND, 60.9, -0.4, 0.3)
      if (detail && b + step < w.L) disc(w, 'terra', b + step / 2, 63, 0.22, 0.32, 0.06, 8)
    }
    w.rect('terra', at, w.L, BAND, zc); w.rect('terra', 0, w.L, zc, 64.3)
    // Clustered piers between bays, wider ones on the corners.
    const piers = Array.from({ length: n + 1 }, (_, j) => first + (j - 0.5) * step)
    for (const [j, p] of piers.entries()) {
      const end = j === 0 || j === n, s = j === 0 ? Math.max(0.42, p) : j === n ? Math.min(w.L - 0.42, p) : p
      if (detail) for (const o of end ? [0] : [-0.36, 0.36]) rib(w, 'terra', s + o, 0.3, inner ? COURT : BASE, BAND, 0, 0.3)
      else if (!inner || !end) w.block('terra', s - 0.42, s + 0.42, inner ? COURT : BASE, BAND, 0, 0.25)
    }
    if (detail) for (const b of bays) for (const o of [-1.72, 0, 1.72]) rib(w, 'terra', b + o, 0.17, inner ? COURT : COURSE, BAND, 0, 0.2)
    if (detail) corbels(w, 'terra', 0, w.L, 63.45, 64.5, 0.8, 0.128 * step)
  }

  // ---- Plain sides: north, and west where the 1990 link leaves it bare
  walls[6].rect('terra', 0, walls[6].L, G, CORNICE + 0.02)
  for (const b of [3.4, 9.2, 15, 20.8, 26.6, 31.2]) for (let i = 0; i < 14; i += detail ? 1 : 2) {
    const z = COURSE + i * PITCH + 0.4, top = COURSE + (detail || i > 11 ? i : i + 1) * PITCH + 2.4
    if (top < 63) for (const o of [-0.85, 0.85]) walls[6].rect('window', b + o - 0.5, b + o + 0.5, z, top, 0.04)
  }
  walls[7].rect('terra', 0, walls[7].L, G, CORNICE + 0.02); walls[8].rect('terra', 0, walls[8].L, G, CORNICE + 0.02); walls[9].rect('terra', 0, walls[9].L, G, CORNICE + 0.02)
  // Old window openings bricked up beside the link.
  for (let i = -1; i < 13; i++) walls[9].rect('brick', walls[9].L - 3.4, walls[9].L - 1.7, COURSE + i * PITCH + 0.45, COURSE + i * PITCH + 2.3, 0.04)

  // ---- Courses and the main cornice, on the dressed walls only
  const dress = (prof: [number, number][]) => {
    const run = walls.slice(0, 6)
    run.forEach((_, i) => ledge(k, run, i, prof))
    // Close both ends, on the corners with the plain walls.
    for (const [w, s, last] of [[run[0], 0, false], [run[5], run[5].L, true]] as [Wall, number, boolean][]) {
      const q = prof.map(([d, z]) => w.p(s, z, d))
      for (let j = 1; j + 1 < q.length; j++) if (last) k.parts.terra.tri(q[0], q[j], q[j + 1]); else k.parts.terra.tri(q[0], q[j + 1], q[j])
    }
  }
  dress(detail ? [[0, BAND - 0.6], [0.45, BAND - 0.35], [0.5, BAND - 0.05], [0, BAND + 0.15]] : [[0, BAND - 0.45], [0.45, BAND - 0.2], [0, BAND + 0.15]])
  dress([[0, 64.2], [0.95, 64.35], ...(detail ? [[1.05, 64.6], [1.05, CORNICE - 0.1]] : [[1.05, CORNICE - 0.1]]) as [number, number][], [0.95, CORNICE], [0, CORNICE + 0.02]])

  // ---- Penthouse behind a narrow promenade, with a stepped crest
  const pent: XY[] = [[7.6, -23.4], [41.7, -23.4], [41.7, C0 - 1.3], [CW - 1.3, C0 - 1.3], [CW - 1.3, C1 + 1.3], [41.7, C1 + 1.3], [41.7, 15.7], [W2 + 0.4, 15.7], [W2 + 0.4, -9.7], [7.6, -9.7]]
  k.lid(u, CORNICE + 0.02, 'roof')
  k.ring(pent).forEach((w, i) => {
    w.rect('terra', 0, w.L, CORNICE, TOP - 0.15)
    if (i > 5) return
    const n = Math.max(2, Math.round(w.L / 2.42)), p = w.L / n, front = i === 1 || i === 5
    // No windows show on the court's side.
    if (i < 2 || i > 4) for (let j = 0; j < n; j++) w.rect('window', (j + 0.5) * p - 0.5, (j + 0.5) * p + 0.5, 67.2, 68.8, 0.04)
    // Pinnacles on the piers; on Elm Street the middle stands higher.
    const high = (s: number) => (front && Math.abs(s - w.L / 2) < 3.1 ? 73.2 : TOP)
    if (front) { w.block('terra', w.L / 2 - 3, w.L / 2 + 3, 70, 73.1, -0.4, 0.12, true); w.behind('terra', w.L / 2 - 3, w.L / 2 + 3, TOP - 0.7, 73.1, -0.4) }
    if (detail) for (let j = 0; j <= n; j++) {
      const s = Math.min(w.L - 0.24, Math.max(0.24, j * p)), t = high(s)
      w.block('terra', s - 0.24, s + 0.24, CORNICE, t + 0.35, -0.35, 0.22); w.behind('terra', s - 0.24, s + 0.24, TOP - 0.7, t + 0.35, -0.35)
      if (j < n && (i < 2 || i > 4)) { const c = (j + 0.5) * p; w.block('terra', c - 0.32, c + 0.32, 69.6, high(c) + 0.15, -0.2, 0.14, true) }
    }
  })
  k.roof(pent, TOP, TOP - 0.7, 0.4, 'roof')
  k.box([[9.2, -9.6], [17.1, -9.6], [17.1, 4.8], [9.2, 4.8]], TOP - 0.7, 77, 'terra', 'roof')
  k.box([[7.7, -16.4], [16.8, -16.4], [16.8, -9.6], [7.7, -9.6]], TOP - 0.7, 78.5, 'terra', 'roof')
  k.box([[9.6, 4.8], [13.4, 4.8], [13.4, 9], [9.6, 9]], TOP - 0.7, 75, 'terra', 'roof')
  // Scrolls that screen the ends of the promenade, seen from Elm Street and from the west.
  for (const x of detail ? [E - 0.25, W1 + 0.65] : [E - 0.25]) for (const [y, side] of [[-23.4, -1], [15.7, 1]] as [number, number][]) {
    if (side > 0 && x < 20) continue
    const q: Pt[] = [[0, 0], [1.75, 0], [1.85, 0.7], [1.45, 1.25], [0.95, 1.5], [0.7, 2.3], [0.55, 3.2], [0, 3.7]], p = k.parts.terra
    const at = (i: number, dx: number): V3 => [x + dx, y + side * q[i][0], CORNICE + q[i][1]]
    for (let i = 1; i + 1 < q.length; i++) {
      const f = [at(0, 0.3), at(i, 0.3), at(i + 1, 0.3)] as const, b = [at(0, -0.3), at(i, -0.3), at(i + 1, -0.3)] as const
      if (side > 0) { p.tri(f[0], f[1], f[2]); p.tri(b[0], b[2], b[1]) } else { p.tri(f[0], f[2], f[1]); p.tri(b[0], b[1], b[2]) }
      const e = [at(i, 0.3), at(i, -0.3), at(i + 1, -0.3), at(i + 1, 0.3)] as const
      if (side > 0) p.quad(e[0], e[1], e[2], e[3]); else p.quad(e[3], e[2], e[1], e[0])
    }
  }
  if (detail) for (const y of [(S + C0) / 2, (C1 + N) / 2]) k.box([[38.94, y - 0.06], [39.06, y - 0.06], [39.06, y + 0.06], [38.94, y + 0.06]], TOP - 0.7, 84, 'trim')

  // ---- Second floor: one storey right round the two streets, twisted shafts between its windows
  const south = walls[0], east = k.wall([E, S], [E, N])
  const second = (w: Wall, bays: number[]) => {
    const hole = bays.flatMap((b) => [b - 0.94, b + 0.94]), z0 = BASE + 0.45, z1 = BASE + 2.35
    if (detail) w.face(0, w.L, BASE - 0.2, COURSE, hole.map((s) => ({ s, w: 1.14, z0, z1, depth: 0.35, sheet: 'window' })))
    else { w.rect('terra', 0, w.L, BASE - 0.2, COURSE); for (const s of hole) w.rect('window', s - 0.57, s + 0.57, z0, z1, 0.04) }
    if (!detail) return
    for (const s of hole) w.rect('trim', s - 0.57, s + 0.57, BASE + 1.35, BASE + 1.43, -0.31)
    for (const b of bays) for (const o of [-1.72, 0, 1.72]) {
      rib(w, 'terra', b + o, 0.17, BASE, COURSE - 0.5, 0, 0.24)
      if (o) for (let z = BASE + 0.2; z < BASE + 2.3; z += 0.42) w.k.parts.terra.quad(w.p(b + o - 0.2, z, 0.2), w.p(b + o + 0.2, z + 0.2, 0.2), w.p(b + o + 0.2, z + 0.36, 0.2), w.p(b + o - 0.2, z + 0.16, 0.2))
    }
  }
  const bayS = dressed[0], sBays = Array.from({ length: 7 }, (_, j) => bayS[3] + j * bayS[2])
  const towers = [2.45, 6.95, 11.45, 31.35, 35.85, 40.35], middle = [-4.75, 0, 4.75].map((v) => (C0 + C1) / 2 - S + v)
  second(south, sBays); second(east, [...towers, ...middle])
  if (detail) {
    for (const [w, bays] of [[south, sBays], [east, towers]] as [Wall, number[]][]) for (const b of bays) for (const o of [-0.94, 0.94]) {
      disc(w, 'terra', b + o, BASE + 2.72, 0.24, 0.33, 0.12, 8)
      w.block('terra', b + o - 0.62, b + o + 0.62, BASE + 2.6, BASE + 2.78, 0, 0.07, true)
    }
  }
  for (const w of [south, east]) {
    const prof = detail ? [[0, COURSE - 0.45], [0.4, COURSE - 0.25], [0.4, COURSE - 0.02], [0, COURSE + 0.1]] : [[0, COURSE - 0.35], [0.4, COURSE - 0.15], [0, COURSE + 0.1]]
    for (let j = 0; j + 1 < prof.length; j++) {
      const [[d0, z0], [d1, z1]] = [prof[j], prof[j + 1]], a = w === east ? 1 : 0, b = w === south ? 1 : 0
      k.parts.terra.quad(w.p(-a * d0, z0, d0), w.p(w.L + b * d0, z0, d0), w.p(w.L + b * d1, z1, d1), w.p(-a * d1, z1, d1))
    }
  }
  k.lid([[CW, C0], [E, C0], [E, C1], [CW, C1]], COURT, 'roof')

  // ---- Frontispiece between the towers, with the frieze, the shield and Jefferson's bust
  {
    const w = k.wall([E, C0], [E, C1]), m = w.L / 2, top = 16.55, p = k.parts.terra
    w.block('terra', 0.05, w.L - 0.05, COURSE - 0.1, top, -0.7, 0.1); w.behind('terra', 0.05, w.L - 0.05, COURT, top, -0.7)
    const gable: Pt[] = [[m - 2.35, top], [m + 2.35, top], [m + 2.35, 17.55], [m, 18.35], [m - 2.35, 17.55]]
    for (let i = 1; i < 4; i++) { p.tri(w.p(...gable[0], 0.2), w.p(...gable[i], 0.2), w.p(...gable[i + 1], 0.2)); p.tri(w.p(...gable[0], -0.4), w.p(...gable[i + 1], -0.4), w.p(...gable[i], -0.4)) }
    for (let i = 1; i < 5; i++) { const a = gable[i], b = gable[(i + 1) % 5]; p.quad(w.p(...a, 0.2), w.p(...a, -0.4), w.p(...b, -0.4), w.p(...b, 0.2)) }
    disc(w, 'granite', m, 17.65, 0.95, 1.2, 0.36, detail ? 16 : 8)
    if (detail) {
      const at = (i: number, r: number, d: number) => w.p(m + 0.95 * r * Math.cos((Math.PI * i) / 8), 17.65 + 1.2 * r * Math.sin((Math.PI * i) / 8), d)
      for (let i = 0; i < 16; i++) { p.quad(at(i, 1.18, 0.2), at(i + 1, 1.18, 0.2), at(i + 1, 1, 0.5), at(i, 1, 0.5)); p.quad(at(i, 1, 0.5), at(i + 1, 1, 0.5), at(i + 1, 0.92, 0.36), at(i, 0.92, 0.36)) }
      // Swags of fruit either side.
      for (const e of [-1, 1]) for (const [o, z, r] of [[1.35, 17.35, 0.26], [1.72, 17.15, 0.22], [2.05, 17.4, 0.2]]) disc(w, 'granite', m + e * o, z, r, r * 1.2, 0.26, 8)
    }
    for (const e of [-1, 1]) {
      const [x, y] = w.p(m + e * 2.55, 0, 0)
      turned(k, 'terra', x, y, detail ? [[0.3, top - 0.2], [0.3, 17.7], [0.46, 17.85], [0.4, 18.15], [0.24, 18.35], [0.2, 19.1], [0, 19.4]] : [[0.32, top - 0.2], [0.42, 17.9], [0, 19.3]], detail ? 8 : 5)
      if (detail) { const q: Pt[] = [[m + e * 2.8, top], [m + e * 3.9, top], [m + e * 3.75, top + 0.4], [m + e * 3.1, top + 0.65], [m + e * 2.8, top + 1.3]]; for (let i = 1; i < 4; i++) { const [a, b] = e > 0 ? [q[i], q[i + 1]] : [q[i + 1], q[i]]; p.tri(w.p(...q[0], 0.1), w.p(...a, 0.1), w.p(...b, 0.1)); p.tri(w.p(...q[0], -0.1), w.p(...b, -0.1), w.p(...a, -0.1)) } }
      w.block('terra', m + e * 2.55 - 0.3, m + e * 2.55 + 0.3, BASE, top + 0.1, 0, 0.32)
    }
    // Bust: a plinth, shoulders wider than deep, neck, head and tied-back hair.
    const [bx, by] = w.p(m, 0, -0.05), n = detail ? 12 : 6
    const loft = (secs: [number, number, number, number][]) => {
      const rings = secs.map(([rx, ry, z, dx]) => Array.from({ length: n }, (_, i): V3 => [bx + dx + rx * Math.cos((2 * Math.PI * i) / n), by + ry * Math.sin((2 * Math.PI * i) / n), z]))
      k.parts.granite.loft(rings); k.parts.granite.cap(rings.at(-1)!, true)
    }
    loft(detail ? [[0.28, 0.3, 18.2, 0], [0.26, 0.26, 18.55, 0], [0.24, 0.42, 18.62, 0], [0.32, 0.56, 18.85, 0], [0.3, 0.52, 19.0, 0], [0.18, 0.24, 19.14, 0.02], [0.14, 0.14, 19.24, 0.04], [0.15, 0.13, 19.32, 0.05]] : [[0.28, 0.28, 18.2, 0], [0.32, 0.56, 18.85, 0], [0.15, 0.15, 19.25, 0]])
    loft(detail ? [[0.13, 0.11, 19.24, 0.08], [0.22, 0.17, 19.36, 0.05], [0.26, 0.23, 19.52, 0.02], [0.26, 0.24, 19.68, 0], [0.2, 0.18, 19.82, 0], [0.07, 0.07, 19.88, 0]] : [[0.14, 0.12, 19.2, 0.05], [0.25, 0.23, 19.55, 0], [0.12, 0.12, 19.88, 0]])
    if (detail) {
      // One word group to each bay of the frieze.
      for (const [t, s, wide] of [['JEFFERSON', m - 4.95, 3.5], ['STANDARD.LIFE', m, 4.2], ['INSURANCE.CO', m + 4.95, 3.7]] as [string, number, number][]) {
        const l = capitals(t), h = Math.min(0.52, wide / l.width)
        write(w, 'letters', l.paths, l.width, s, COURSE + 0.42, h, 0.11, 0.13, 0.01)
      }
    }
  }

  // ---- Granite base on Market Street and Elm Street
  const bx = E + 0.55, by = S - 0.6
  const base: XY[] = [[W1, by], [bx, by], [bx, NX], [8.8, NX], [8.8, N], [W1, N]], street = k.ring(base)
  const arches = (w: Wall, at: number[], r: number, s0: number, s1: number) => {
    let a = s0
    const seg = detail ? 12 : 6, d = detail ? -0.6 : -0.4
    for (const s of at) {
      w.rect('granite', a, s - r, G, 10.3); a = s + r
      w.rect('granite', s - r, s + r, G, 4)
      archCut(w, 'granite', s, r, 4, 7.9, 10.3, 0, d, seg); archPanel(w, 'window', s, r, 4, 7.9, d, seg)
      w.block('granite', s - r, s + r, 6.5, 7.55, d, d + 0.2, true)
      if (detail) {
        for (const e of [-0.5, 0.5]) for (const [lo, hi] of [[4, 6.5], [7.55, 9.25]]) w.rect('trim', s + e * r * 1.05 - 0.06, s + e * r * 1.05 + 0.06, lo, hi, d + 0.08)
        for (const z of [4.85, 5.7, 8.35]) w.rect('trim', s - r * (z > 8 ? 0.94 : 1), s + r * (z > 8 ? 0.94 : 1), z, z + 0.07, d + 0.07)
        for (const e of [-0.6, 0, 0.6]) w.block('granite', s + e * r - 0.09, s + e * r + 0.09, 6.75, 7.25, d + 0.2, d + 0.28, true)
      }
    }
    w.rect('granite', a, s1, G, 10.3)
  }
  /** An entrance bay between broad piers. */
  const portal = (w: Wall, m: number, half: number) => {
    const f = w.out(0.25), r = 1.55, spring = 8.0, back = detail ? -1.5 : -0.8, seg = detail ? 12 : 6
    f.rect('granite', m - half, m - r, G, BASE - 0.5); f.rect('granite', m + r, m + half, G, BASE - 0.5); f.rect('granite', m - r, m + r, G, 3.05); f.rect('granite', m - r, m + r, 10.3, BASE - 0.5)
    archCut(f, 'granite', m, r, 3.05, spring, 10.3, 0, back, seg); archPanel(f, 'window', m, r, 3.05, spring, back, seg)
    f.rect(leaf, m - r + 0.1, m + r - 0.1, 3.05, 5.4, back + 0.06)
    for (const e of [-1, 1]) f.cross('granite', m + e * half, G, BASE - 0.5, -0.25, 0, e > 0)
    if (!detail) return
    archBand(f, 'terra', m, r, r + 0.32, spring, 0.05, 12)
    for (const e of [-1, 1]) { f.rect('terra', m + e * (r + 0.16) - 0.16, m + e * (r + 0.16) + 0.16, 3.05, spring, 0.05); f.block('granite', m + e * (half - 0.35) - 0.28, m + e * (half - 0.35) + 0.28, G, 10.3, 0, 0.14) }
    f.block('terra', m - 0.24, m + 0.24, 9.3, 10.35, 0, 0.35, true)
    f.rect('trim', m - r, m + r, 5.4, 5.62, back + 0.1); f.rect('trim', m - 0.05, m + 0.05, 3.05, 9.5, back + 0.1); f.rect('trim', m - r, m + r, 7.4, 7.5, back + 0.1)
  }
  const [mkt, elm] = street
  const f0 = 11.25 - W1, f1 = 18.4 - W1, pm = 14.95 - W1
  // Market Street from the west: a glazed bay, the entrance, five arches.
  mkt.rect('granite', 0, f0, G, 10.3)
  mkt.rect('window', 1.5, f0 - 0.55, 3.7, 6.6, 0.04); mkt.rect('window', 1.5, f0 - 0.55, 7.8, 9.9, 0.04)
  if (detail) { for (const z of [3.7, 6.6, 7.8]) mkt.block('trim', 1.4, f0 - 0.45, z - 0.06, z + 0.06, 0, 0.12, true); mkt.rect('trim', 2.72, 2.82, 3.7, 9.9, 0.07) }
  portal(mkt, pm, 3.3)
  mkt.rect('granite', f0, pm - 3.3, G, 10.3); mkt.rect('granite', pm + 3.3, f1, G, 10.3)
  arches(mkt, [20.2, 25.35, 30.5, 35.65, 40.75].map((x) => x - W1), 1.5, f1, mkt.L)
  // Elm Street: four arches, the main entrance under the frontispiece, the iron shopfront.
  const v = (y: number) => y - by
  arches(elm, [-23.1, -18.35, -13.8, -9.3].map(v), 1.45, 0, v(-7.0))
  portal(elm, v(-3.75), 3.25)
  const x0 = v(-0.5), step = (elm.L - x0 - 0.7) / 6
  elm.rect('terra', x0, elm.L, G, 10.3)
  for (let i = 0; i < 6; i++) {
    const a = x0 + 0.35 + i * step, b = a + step - 0.35
    elm.rect('window', a, b, 3.35, 7.2, 0.04); elm.rect('window', a, b, 8.65, 10.5, 0.04)
    elm.block('terra', a - 0.35, a, G, 10.6, 0, 0.18)
    if (detail) {
      for (const f of [1 / 3, 2 / 3]) for (const [lo, hi] of [[3.35, 7.2], [8.65, 10.5]]) elm.rect('trim', a + (b - a) * f - 0.05, a + (b - a) * f + 0.05, lo, hi, 0.08)
      elm.rect('trim', a, b, 6.3, 6.4, 0.08); elm.block('terra', a, b, 7.45, 7.6, 0, 0.12, true); elm.block('terra', a, b, 8.3, 8.45, 0, 0.12, true)
      // Pierced cresting over each bay.
      for (let j = 0; j < 5; j++) disc(elm, 'terra', a + ((j + 0.5) * (b - a)) / 5, 10.8, 0.3, 0.2, 0.1, 6)
    }
    if (i === 2) elm.rect(leaf, a + 0.2, a + 1.4, 3.05, 5.5, 0.1)
  }
  elm.block('terra', elm.L - 0.35, elm.L, G, 10.6, 0, 0.18)
  // North end and back of the shopfront wing, and the foot of the west wall.
  street[2].rect('terra', 0, street[2].L, G, BASE - 0.4); street[3].rect('terra', 0, street[3].L, G, BASE - 0.4)
  street[4].rect('terra', 0, street[4].L, G, BASE - 0.4); street[5].rect('terra', 0, street[5].L, G, BASE - 0.4)
  // The notch north of the link.
  k.lid([[W1, 14.3], [W2, 14.3], [W2, N], [W1, N]], BASE - 0.4, 'roof')
  k.lid([[8.8, N], [bx, N], [bx, NX], [8.8, NX]], BASE - 0.5, 'roof')
  for (const w of [mkt, elm]) w.rect('granite', 0, w.L, 10.3, 11.2)
  // Cornice of the base, mitred on the corner and returned at both ends.
  const prof = detail ? [[0, 10.25], [0.12, 10.3], [0.12, 10.45], [0, 10.5], [0, 11.0], [0.3, 11.2], [0.62, 11.45], [0.68, 11.8], [0.55, BASE], [-0.75, BASE + 0.05]] : [[0, 11.0], [0.62, 11.45], [0.62, BASE], [-0.75, BASE + 0.05]]
  const corner = [mkt, elm]
  corner.forEach((w, i) => {
    for (let j = 0; j + 1 < prof.length; j++) {
      const [[d0, z0], [d1, z1]] = [prof[j], prof[j + 1]], a = i, b = 1 - i
      k.parts.granite.quad(w.p(-a * d0, z0, d0), w.p(w.L + b * d0, z0, d0), w.p(w.L + b * d1, z1, d1), w.p(-a * d1, z1, d1))
    }
    const s = i ? w.L : 0, ends = prof.map(([d, z]) => w.p(s, z, d)), back = w.p(s, BASE, -0.75), low = w.p(s, prof[0][1], -0.75)
    const shape = [low, ...ends, back]
    for (let j = 1; j + 1 < shape.length; j++) if (i) k.parts.granite.tri(shape[0], shape[j], shape[j + 1]); else k.parts.granite.tri(shape[0], shape[j + 1], shape[j])
  })
  if (detail) for (const w of corner) { const n = Math.round(w.L / 0.55); for (let i = 0; i < n; i++) { const a = ((i + 0.25) * w.L) / n, b = ((i + 0.72) * w.L) / n; w.rect('granite', a, b, 10.85, 11.08, 0.16); w.level('granite', a, b, 10.85, 0, 0.16, false) } }
  // The wing's cornice turns the corner at its north end.
  k.wall([bx, NX], [8.8, NX]).block('terra', 0, street[2].L, BASE - 0.4, BASE, -0.7, 0.05)

  for (const part of Object.values(k.parts)) for (let i = 1; i < part.pos.length; i += 3) part.pos[i] -= G
  return k
}

if (import.meta.main) {
  for (const detail of [false, true]) await build(detail).write('gso-jefferson-standard', `gso-jefferson-standard${detail ? '.detail' : ''}.glb`, ...ANCHOR)
}
