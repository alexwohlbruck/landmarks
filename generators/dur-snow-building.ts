/**
 * Snow Building, 331-335 West Main Street, Durham, North Carolina. Northup &
 * O'Brien with George Watts Carr; 1930 (Open Durham) or 1933 (the register).
 * Original procedural geometry, CC0-1.0.
 *
 *   bun generators/dur-snow-building.ts
 *
 * Writes the low model and, from the same massing, the detail model.
 * x runs along Main Street from the west party wall (0) to the tower's east
 * wall (18.3), y is 0 on the piers of the front and negative behind it,
 * bearing 34.7. Heights below are above the pavement at the door. That is
 * 0.2 m above the lowest ground, the west end (Mapterhorn z13 terrain), and
 * the map sinks a model 0.3 m, so the door's floor is at G = 0.52.
 *
 * HEIGHTS (no lidar covers Durham): camera fit of four photos (s0, s1, s3, s6
 *   below) to the OSM front, 4 px rms, +/- 0.2 m: sills and heads of six rows
 *   3.15 m apart, main parapet 21.85, tower parapet 25.0, tower piers 25.7.
 *   Check: Emporis gives the main roof as 24.99 m. The register gives six
 *   storeys and a seven-storey tower at the east end.
 * PLAN: OSM way/30841241. The tall part ends 17.3 m behind the front, from the
 *   camera fit (17.3) and NC OneMap orthophotos (17.4). Windows and piers
 *   rectified from the photos, +/- 0.1 m.
 * ESTIMATED: the low rear block's height (8 m, +/- 2), from how far its roof
 *   leans between two aerials; its walls and the tall part's rear are plain,
 *   as no photo shows them; roof decks 0.9 m under the parapets; roof plant
 *   heights. The side walls below about 11 m are hidden by the neighbours.
 *
 * SIGNS: SNOW BLDG, cut in uncial letters over the door, is traced from s2
 *   at its real 0.15 m (the L, which the photo blurs, is a plain uncial L); and VICEROY, the shop's sign
 *   across the black glass, traced from s0. Both only in the detail model:
 *   neither can be read from afar. This goes beyond STYLE.md "Famous signs",
 *   as the user asked for real lettering. Left out: lettering on the panes.
 * NIGHT: no night photo found, so only the windows glow.
 *
 * PHOTOS (evidence), https://commons.wikimedia.org/wiki/File:...
 *   Snow_Building,_Durham,_NC_(<n>).jpg, all Warren LeMay, CC0, 2019:
 *   s0 49160971428, s1 49161304971, s2 49161452861, s3 49161687867,
 *   s4 49161688332, s5 49161689087, s6 49161689422
 * Aerials: NC OneMap, terms: free and unrestricted use.
 * PUBLISHED: Downtown Durham Historic District, additional documentation
 *   (2012), https://files.nc.gov/ncdcr/nr/DH1692ad.pdf; Open Durham.
 */
import { Kit, type Wall, type XY, type Hole } from './dur-hill-building'
import { letters } from './dur-kress-building'
import type { Pt } from './lettering'
import type { V3 } from './mesh'
import { PALETTE, finish } from './palette'

const G = 0.52, W = 18.3, BACK = 17.3
const MAIN = 21.85 + G, TOWER = 25 + G, REAR = 8 + G, BRICK = 22 + G
/** The tower's west wall. */
const TX = 11.6
/** Depths of the front: piers at 0, spandrels and glass behind them. */
const SET = -0.22, GLASS = -0.36
const ROWS: [number, number][] = [[5.55, 7.3], [8.7, 10.5], [11.85, 13.65], [15, 16.8], [18.15, 20]]

/** The middle of the outline, in the frame above. */
const ANCHOR: XY = [9.15, -13.3]

/** Windows along the front, seen from the street: left edge and width. */
const at = (x: number) => W - x
const TOWERBAYS: [number, number][] = [[at(17.47), 0.74], [at(15.87), 1.65], [at(13.35), 0.74]]
const BAYS: [number, number][] = [11.6, 10.27, 8.93, 7.6, 5.8, 4.45, 3.1, 1.76].map((x) => [at(x), 0.78])

/** SNOW BLDG, each word in pixels of an enlarged crop of s2. */
const SNOW: Pt[][] = [
  [[370, 150], [310, 192], [130, 200], [115, 270], [240, 335], [350, 385], [380, 460], [320, 550], [170, 555]],
  [[440, 140], [495, 190], [490, 380], [530, 540]], [[495, 260], [570, 150], [650, 200], [675, 340], [670, 540]],
  [[880, 140], [980, 210], [1008, 340], [970, 470], [880, 520], [790, 470], [752, 340], [780, 210], [880, 140]],
  [[1200, 145], [1090, 270], [1080, 430], [1150, 525], [1235, 460], [1240, 380]], [[1235, 460], [1310, 525], [1395, 420], [1385, 270], [1290, 150]],
]
const BLDG: Pt[][] = [
  [[130, 130], [130, 560], [310, 550], [395, 470], [395, 370], [330, 295], [210, 295]], [[190, 150], [320, 165], [370, 225], [330, 295]],
  [[560, 140], [545, 320], [560, 500], [640, 550], [760, 510]],
  [[850, 180], [860, 480]], [[850, 180], [950, 200], [1010, 330], [980, 460], [890, 555]],
  [[1350, 180], [1270, 165], [1200, 260], [1205, 420], [1260, 520], [1350, 480], [1330, 330]],
]
/** VICEROY in pixels of an enlarged crop of s0, 406 to the metre. */
const VICEROY: Pt[][] = [
  [[133, 120], [195, 420]], [[265, 118], [217, 420]], [[366, 112], [374, 420]],
  [[590, 205], [586, 150], [560, 136], [490, 137], [468, 165], [474, 360], [505, 386], [575, 385], [597, 355], [594, 300]],
  [[687, 102], [700, 410]], [[665, 128], [800, 125]], [[690, 251], [782, 251]], [[680, 383], [812, 380]], [[795, 110], [803, 160]], [[803, 390], [813, 340]],
  [[880, 97], [900, 403]], [[862, 122], [980, 118], [1003, 140], [1006, 208], [980, 242], [890, 246]], [[945, 250], [1022, 403]],
  [[1115, 117], [1200, 114], [1226, 142], [1238, 342], [1208, 372], [1130, 374], [1111, 350], [1098, 146], [1115, 117]],
  [[1310, 85], [1394, 275]], [[1447, 82], [1394, 275]], [[1394, 262], [1402, 395]],
]

function build(detail: boolean) {
  const k = new Kit({
    stone: finish('snow-limestone', 0xe6dac5),
    brick: finish('snow-brick', 0xc98a70),
    window: PALETTE.window,
    black: finish('black-glass', 0x4a4f57, 0.4),
    plinth: finish('blue-grey-granite', 0x9aa3aa),
    roof: PALETTE.roof,
    ...(detail ? { shade: finish('limestone-shade', 0xb9ac97), frame: finish('sash-green', 0xc3cfc2), ivory: PALETTE.trim } : {}),
  }, 'stone', detail)
  const S = 'stone', front = k.wall([W, 0], [0, 0])
  const up = (z: number) => z + G
  /** A free-standing piece of parapet, closed at the back from `low` up. */
  const merlon = (w: Wall, s0: number, s1: number, z0: number, z1: number, low = z0, d1 = 0, back = -0.6) => {
    w.block(S, s0, s1, z0, z1, back, d1); w.behind(S, s0, s1, low, z1, back)
  }

  // ---- The front above the ground floor
  const FOOT = up(5.3), wall = front.out(SET), sheet = 'window'
  const tower = at(TX), end = W
  const holes: Hole[] = []
  const add = (s: number, w: number, z0: number, z1: number) => {
    if (detail) holes.push({ s: s + w / 2, w, z0: up(z0), z1: up(z1), depth: SET - GLASS, sheet })
    else wall.rect(sheet, s, s + w, up(z0), up(z1), 0.04)
  }
  for (const [s, w] of [...TOWERBAYS, ...BAYS]) for (const [z0, z1] of ROWS) add(s, w, z0, z1)
  for (const i of [0, 2]) add(...TOWERBAYS[i], 21.9, 23.05)
  const [m0, mw] = TOWERBAYS[1], mid = m0 + mw / 2
  for (const [o, w] of [[-0.68, 0.28], [0, 0.6], [0.68, 0.28]]) add(mid + o - w / 2, w, 21.35, 23.05)
  // One sheet of wall per vertical strip keeps the holes' rows from crossing.
  const strips = [0, ...[...TOWERBAYS, ...BAYS].slice(1).map(([s], i) => { const [a, b] = [...TOWERBAYS, ...BAYS][i]; return (a + b + s) / 2 }), end]
  for (let i = 0; i < strips.length - 1; i++) {
    const [a, b] = [strips[i], strips[i + 1]], top = i < 3 ? TOWER : MAIN
    const mine = holes.filter((h) => h.s > a && h.s < b)
    if (i === 1 && detail) {
      // The tower's middle bay has three lights in its top row, one below.
      wall.face(a, b, FOOT, up(21), mine.filter((h) => h.z0 < up(21))); wall.face(a, b, up(21), top, mine.filter((h) => h.z0 > up(21)))
    } else if (detail) wall.face(a, b, FOOT, top, mine)
  }
  if (!detail) { wall.rect(S, 0, tower, FOOT, TOWER); wall.rect(S, tower, end, FOOT, MAIN) }
  // The parapet's top and back, over the roofs behind it.
  wall.level(S, 0, tower, TOWER, -0.35, 0); wall.behind(S, 0, tower, TOWER - 0.95, TOWER, -0.35)
  wall.level(S, tower, end, MAIN, -0.35, 0); wall.behind(S, tower, end, MAIN - 0.95, MAIN, -0.35)

  /** A pier on the wall, its shoulders ending lower than its core. */
  const pier = (s0: number, s1: number, z0: number, top: number, par: number, l = 0.16, r = l, step = 0.4) => {
    for (const [a, b, z] of [[s0, s0 + l, top - step], [s0 + l, s1 - r, top], [s1 - r, s1, top - step]]) {
      if (b - a < 0.01) continue
      front.rect(S, a, b, z0, z); front.level(S, a, b, z, -0.57, 0); front.behind(S, a, b, par, z, -0.57)
    }
    front.cross(S, s0, z0, top - step, SET, 0, false); front.cross(S, s1, z0, top - step, SET, 0, true)
    // Sides above the parapet, and between shoulder and core.
    front.cross(S, s0, par, l ? top - step : top, -0.57, SET, false); front.cross(S, s1, par, r ? top - step : top, -0.57, SET, true)
    if (l) front.cross(S, s0 + l, top - step, top, -0.57, 0, false); else front.cross(S, s0, top - step, top, SET, 0, false)
    if (r) front.cross(S, s1 - r, top - step, top, -0.57, 0, true); else front.cross(S, s1, top - step, top, SET, 0, true)
  }
  // Tower piers, at the corners and between the three bays.
  const tp: [number, number, number, number][] = [[0, 0.78, 0, 0.2], [1.58, 2.36, 0.16, 0.16], [4.12, 4.9, 0.16, 0.16], [5.74, tower, 0.2, 0]]
  for (const [a, b, l, r] of tp) pier(a, b, FOOT, up(25.7), TOWER, l, r)
  // The main block: a wide pier in the middle, one at the end, slim ones between.
  pier(at(6.72), at(5.86), FOOT, up(22.6), MAIN, 0.18, 0.18); pier(at(0.88), end, FOOT, up(22.75), MAIN, 0.22, 0)
  BAYS.forEach(([s, w], i) => {
    if (i === 3 || i === 7) return
    const c = (s + w + BAYS[i + 1][0]) / 2
    if (detail) pier(c - 0.23, c + 0.23, FOOT, up(22.25), MAIN, 0.13, 0.13, 0.2)
    else pier(c - 0.23, c + 0.23, FOOT, up(22.3), MAIN, 0, 0, 0)
  })
  // Two ribs rise from brackets between the three top lights of the tower.
  for (const o of [-0.42, 0.42]) merlon(front, mid + o - 0.1, mid + o + 0.1, up(20.7), up(25.45), TOWER, -0.06, -0.57)

  if (detail) {
    const strip = (m: string, a: number, b: number, z0: number, z1: number, d: number) => wall.rect(m, a, b, up(z0), up(z1), d)
    const g = GLASS - SET + 0.03
    for (const [s, w] of [...TOWERBAYS, ...BAYS]) for (const [i, [z0, z1]] of ROWS.entries()) {
      // Pale green sashes: the meeting rail, the two stiles, and a mullion.
      strip('frame', s, s + w, (z0 + z1) / 2 - 0.05, (z0 + z1) / 2 + 0.05, g)
      if (w > 1) strip('frame', mid - 0.09, mid + 0.09, z0, z1, g + 0.02)
      // Fluted spandrels under each window from the third floor up.
      if (i) { const n = w > 1 ? 7 : 3; for (let j = 0; j < n; j++) { const c = s + ((j + 0.5) * w) / n; strip('shade', c - 0.045, c + 0.045, ROWS[i - 1][1] + 0.18, z0 - 0.08, 0.012) } }
    }
    for (const [s, w] of [TOWERBAYS[0], TOWERBAYS[2]]) strip('frame', s, s + w, 22.4, 22.48, g)
    // Chevrons on the parapets.
    const vee = (c: number, z: number) => { for (const m of [-1, 1]) {
      const q: Pt[] = [[c, z], [c + m * 0.19, z + 0.2], [c + m * 0.19, z + 0.29], [c, z + 0.09]]
      k.parts.shade.quad(...((m > 0 ? q : q.reverse()).map(([u, v]) => wall.p(u, up(v), 0.012)) as [V3, V3, V3, V3]))
    } }
    for (const [s, w] of BAYS) for (let i = 0; i < 4; i++) vee(s + w / 2, 20.35 + i * 0.35)
    for (const i of [0, 2]) for (let j = 0; j < 4; j++) vee(TOWERBAYS[i][0] + TOWERBAYS[i][1] / 2, 23.4 + j * 0.36)
    // Foliate panels, as scrolls over a stepped cup.
    const motif = (c: number, z: number, h: number, sx = 1) => {
      const P = (q: Pt[]): Pt[] => q.map(([u, v]) => [c + u * sx, up(z + v * h)])
      letters(wall, 'shade', [-1, 1].flatMap((m) => [
        P([[0, 0], [m * 0.2, 0], [m * 0.2, 0.18], [m * 0.27, 0.18], [m * 0.27, 0.34]]),
        P([[m * 0.08, 0.2], [m * 0.08, 0.72], [m * 0.16, 0.92], [m * 0.27, 0.86], [m * 0.25, 0.7], [m * 0.17, 0.72]]),
        P([[m * 0.17, 0.42], [m * 0.27, 0.52], [m * 0.27, 0.6]]),
      ]), 0.05, (p) => p, 0, 0.012, true)
    }
    for (const i of [0, 2]) motif(TOWERBAYS[i][0] + TOWERBAYS[i][1] / 2, 20.35, 1.35)
    motif(mid, 23.45, 1.45, 0.95)
  }

  // ---- The entrance: four fluted piers on granite blocks
  const FACE = 0.22
  /** Fluted pier: core, lower shoulders, and dark grooves in the detail model. */
  const fluted = (s0: number, s1: number, head: number, l = 0.16, r = 0.16) => {
    front.block('plinth', s0, s1, 0, up(1.3), 0, FACE + 0.06)
    const c0 = s0 + l, c1 = s1 - r
    front.block(S, c0, c1, up(1.3), up(head), SET, FACE)
    if (l) { front.rect(S, s0, c0, up(1.3), up(head - 0.5), FACE - 0.06); front.level(S, s0, c0, up(head - 0.5), SET, FACE - 0.06) }
    if (r) { front.rect(S, c1, s1, up(1.3), up(head - 0.5), FACE - 0.06); front.level(S, c1, s1, up(head - 0.5), SET, FACE - 0.06) }
    if (l) front.cross(S, s0, up(1.3), up(head - 0.5), SET, FACE - 0.06, false)
    if (r) front.cross(S, s1, up(1.3), up(head - 0.5), SET, FACE - 0.06, true)
    if (!detail) return
    const n = 4
    for (let i = 0; i < n; i++) { const c = c0 + ((i + 0.5) * (c1 - c0)) / n; front.rect('shade', c - 0.025, c + 0.025, up(1.34), up(head - 0.12), FACE + 0.01) }
    for (const s of [...(l ? [c0] : []), ...(r ? [c1] : [])]) front.rect('shade', s - 0.02, s + 0.02, up(1.34), up(head - 0.55), FACE + 0.01)
  }
  fluted(0, 0.8, 6.7, 0, 0.16); fluted(1.5, 2.36, 8.4); fluted(4.12, 4.98, 8.4); fluted(5.7, tower, 6.7)
  if (detail) for (const c of [1.93, 4.55]) for (const m of [-1, 1]) {
    // Volutes at the heads of the two inner piers.
    letters(front, 'shade', [[[c + m * 0.03, up(7.98)], [c + m * 0.14, up(8.0)], [c + m * 0.18, up(7.86)], [c + m * 0.09, up(7.8)], [c + m * 0.08, up(7.9)]]], 0.04, (p) => p, FACE, FACE + 0.02, true)
    front.block(S, c + m * 0.4 - 0.05, c + m * 0.4 + 0.05, up(7.5), up(7.78), SET, FACE + 0.02, true)
  }
  // Between them: two grilles and the door, under stepped and rounded heads.
  const HEAD = 3.85
  const opening = (a: number, b: number, floor: number, door: boolean) => {
    const back = door ? -1.1 : -0.12, c = (a + b) / 2, w = b - a
    // Steps of the head, out from its middle: [half-width, underside].
    const steps: [number, number][] = door ? [[w * 0.5 - 0.22, HEAD], [w * 0.5 - 0.1, HEAD - 0.25], [w * 0.5, HEAD - 0.5]] : [[w * 0.18, HEAD], [w * 0.34, HEAD - 0.25], [w * 0.5, HEAD - 0.55]]
    front.rect(S, a, b, up(HEAD), FOOT, SET + 0.12)
    let last = 0
    for (const [h, z] of steps) {
      if (last) for (const m of [-1, 1]) {
        const [p, q] = m < 0 ? [c - h, c - last] : [c + last, c + h]
        front.rect(S, p, q, up(z), up(HEAD), SET + 0.12); front.level(S, p, q, up(z), back, SET + 0.12, false)
        front.cross(S, m < 0 ? q : p, up(z), up(steps[steps.findIndex((t) => t[0] === h) - 1][1]), back, SET + 0.12, m < 0)
      } else front.level(S, c - h, c + h, up(z), back, SET + 0.12, false)
      last = h
    }
    front.rect('black', a, b, up(floor), up(HEAD), back)
    front.cross(S, a, up(floor), up(HEAD), back, SET + 0.12, true); front.cross(S, b, up(floor), up(HEAD), back, SET + 0.12, false)
    if (!door) { front.rect('plinth', a, b, 0, up(floor), 0.02); front.level('plinth', a, b, up(floor), back, 0.02) }
    else {
      front.rect('plinth', a, b, 0, up(0), 0); front.level('plinth', a, b, up(0), back, 0)
      // Glazed doors under a transom light.
      for (const [p, q, z0, z1] of [[a + 0.12, c - 0.05, 0.1, 2.3], [c + 0.05, b - 0.12, 0.1, 2.3], [a + 0.12, b - 0.12, 2.42, 3.3]]) front.rect('window', p, q, up(z0), up(z1), back + 0.04)
    }
  }
  opening(0.8, 1.5, 0.95, false); opening(2.36, 4.12, 0, true); opening(4.98, 5.7, 0.95, false)
  if (detail) {
    const D = SET + 0.12
    /** Grille bars and its long hexagon. */
    for (const c of [1.15, 5.34]) {
      for (const o of [-0.22, 0.22]) front.rect('plinth', c + o - 0.015, c + o + 0.015, up(1.0), up(3.25), -0.1)
      letters(front, 'plinth', [[[c, up(3.2)], [c + 0.13, up(2.95)], [c + 0.13, up(2.1)], [c, up(1.85)], [c - 0.13, up(2.1)], [c - 0.13, up(2.95)], [c, up(3.2)]]], 0.04, (p) => p, -0.12, -0.09, true)
    }
    /** Discs stepping down a panel's edge, and its flutes. */
    const disc = (u: number, z: number, r: number) => {
      const o = Array.from({ length: 8 }, (_, i): Pt => [u + r * Math.cos((i * Math.PI) / 4), up(z) + r * Math.sin((i * Math.PI) / 4)])
      o.forEach((a, i) => { const b = o[(i + 1) % 8]; k.parts[S].tri(front.p(u, up(z), D + 0.09), front.p(...a, D + 0.09), front.p(...b, D + 0.09)); k.parts.shade.quad(front.p(...b, D + 0.09), front.p(...a, D + 0.09), front.p(...a, D), front.p(...b, D)) })
    }
    const c = 3.24
    for (const m of [-1, 1]) {
      for (const [u, z, r] of [[0.75, 5.1, 0.12], [0.78, 4.87, 0.09], [0.76, 4.69, 0.07]]) disc(c + m * u, z, r)
      for (const o of [0.24, 0.36, 0.48]) front.rect('shade', c + m * o - 0.02, c + m * o + 0.02, up(3.98), up(4.72), D + 0.01)
      for (const e of [1.15, 5.34]) { for (const [u, z, r] of [[0.24, 5.05, 0.1], [0.17, 4.83, 0.08]]) disc(e + m * u, z, r); front.rect('shade', e + m * 0.09 - 0.02, e + m * 0.09 + 0.02, up(4.05), up(4.7), D + 0.01) }
    }
    front.block(S, c - 0.13, c + 0.13, up(3.92), up(5.25), D, D + 0.07, true)
    for (const o of [-0.06, 0, 0.06]) front.rect('shade', c + o - 0.012, c + o + 0.012, up(4.85), up(5.2), D + 0.08)
    // SNOW BLDG, to the left and right of the middle rib.
    for (const [w, x0] of [[SNOW, c - 0.67], [BLDG, c + 0.24]] as [Pt[][], number][]) letters(front, 'shade', w, 0.024, ([x, y]) => [x0 + ((x - 60) / 1500) * 0.49, up(4.95) - ((y - 110) / 1500) * 0.49], D, D + 0.015, true)
  }

  // ---- The shop: black glass across the bays, over two deep windows
  const a0 = tower, a1 = at(0.8), IN = -0.7
  front.rect('black', a0, a1, up(2.98), FOOT, 0.02); front.level('black', a0, a1, FOOT, SET, 0.02)
  front.rect('black', at(6.87), at(5.67), 0, up(2.98), 0.02)
  for (const [x0, x1] of [[TX, 6.87], [5.67, 0.8]]) {
    const [p, q] = [at(x0), at(x1)], c = (p + q) / 2
    front.rect('black', p, q, 0, up(0.42), IN + 0.3); front.level('black', p, q, up(0.42), IN, IN + 0.3); front.rect('window', p, q, up(0.42), up(2.98), IN)
    front.level('black', p, q, up(2.98), IN, 0.02, false)
    front.cross('black', p, 0, up(2.98), IN, 0.02, true); front.cross('black', q, 0, up(2.98), IN, 0.02, false)
    front.rect('black', c - 0.75, c + 0.75, 0, up(2.98), IN + 0.32)
    for (const [u0, u1, z0, z1] of [[-0.65, 0.65, 2.2, 2.85], [-0.65, -0.04, 0.1, 2.08], [0.04, 0.65, 0.1, 2.08]]) front.rect('window', c + u0, c + u1, up(z0), up(z1), IN + 0.36)
    if (detail) {
      // The bright metal edge round each shop window.
      for (const s of [p + 0.05, q - 0.05]) front.rect('ivory', s - 0.04, s + 0.04, up(0.05), up(3), 0.03)
      front.rect('ivory', p, q, up(2.98), up(3.05), 0.03)
    }
  }
  if (detail) {
    letters(front, 'ivory', VICEROY, 0.14, ([x, y]) => [at(7.97) + (x - 100) / 406, up(4.6) - (y + 0.024 * (x - 100) - 118) / 406], 0.02, 0.08, false)
    front.rect('ivory', at(8.05), at(4.5), up(3.62), up(3.67), 0.05)
  }
  // The right-hand pier, and the short fluted one that hangs from the middle.
  fluted(at(0.8), end, 6.7, 0.16, 0)
  for (const [h, z] of [[0.36, 6.1], [0.24, 6.45], [0.12, 6.75]]) front.block(S, at(6.29) - h, at(6.29) + h, up(5.32), up(z), 0, 0.2 - h * 0.3, true)

  // ---- Side walls: stone returns, then brick with single windows
  const RET = 1.4
  const side = (w: Wall, corner: number, top: number, base: number, capped: number, wins: Hole[]) => {
    const [r0, r1] = corner === 0 ? [0, RET] : [w.L - RET, w.L], [b0, b1] = corner === 0 ? [RET, w.L] : [0, w.L - RET]
    w.rect(S, r0, r1, base, capped); if (detail) w.face(b0, b1, base, top, wins, 'brick'); else { w.rect('brick', b0, b1, base, top); for (const h of wins) w.rect('window', h.s - h.w / 2, h.s + h.w / 2, h.z0, h.z1, 0.04) }
    if (detail) for (const h of wins) { w.rect('ivory', h.s - h.w / 2, h.s + h.w / 2, (h.z0 + h.z1) / 2 - 0.05, (h.z0 + h.z1) / 2 + 0.05, -h.depth + 0.03) }
    // Coping, and the wall's back over the roof.
    w.level(S, b0, b1, top, -0.35, 0); w.behind('brick', b0, b1, top - 1.05, top, -0.35)
    w.level(S, r0, r1, capped, -0.35, 0); w.behind(S, r0, r1, top - 1.05, capped, -0.35); w.cross(S, corner === 0 ? r1 : r0, top, capped, -0.35, 0, corner === 0)
  }
  const hole = (s: number, z0: number, z1: number, w = 0.95): Hole => ({ s, w, z0: up(z0), z1: up(z1), depth: 0.18, sheet: 'window' })
  const west = k.wall([0, 0], [0, -BACK]), east = k.wall([W, -BACK], [W, 0])
  side(west, 0, BRICK, 0, up(22.35), ROWS.slice(2).flatMap(([z0, z1]) => [6.25, 8.25, 9.1, 11.1].map((s) => hole(s, z0, z1, 0.8))))
  side(east, 1, TOWER, 0, up(25.3), [...[4.4, 11.5, 16.4].map((y) => hole(BACK - y, 21.4, 23.2)), ...ROWS.slice(2).flatMap(([z0, z1]) => [4.4, 11.5].map((y) => hole(BACK - y, z0, z1)))])
  // The tower's side over the main roof, and the backs of both parts.
  const inner = k.wall([TX, 0], [TX, -BACK])
  inner.rect(S, -SET, RET, MAIN - 0.95, TOWER); inner.rect('brick', RET, BACK, MAIN - 0.95, TOWER); inner.level(S, -SET, BACK, TOWER, -0.35, 0); inner.behind('brick', -SET, BACK, TOWER - 1.05, TOWER, -0.35)
  const rear = k.wall([0, -BACK], [W, -BACK])
  rear.rect('brick', 0, TX, REAR - 0.6, BRICK); rear.rect('brick', TX, W, REAR - 0.6, TOWER)
  rear.level(S, 0, TX, BRICK, -0.35, 0); rear.behind('brick', 0, TX, BRICK - 1.1, BRICK, -0.35)
  rear.level(S, TX, W, TOWER, -0.35, 0); rear.behind('brick', TX, W, TOWER - 1.05, TOWER, -0.35)
  const quad = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
  k.lid(quad(0, TX, -BACK, SET), MAIN - 0.95, 'roof'); k.lid(quad(TX, W, -BACK, SET), TOWER - 0.95, 'roof')
  // The low block behind.
  const low: XY[] = [[-0.7, -26.55], [W, -26.8], [W, -BACK], [-0.4, -BACK]]
  k.ring(low).forEach((w, i) => { if (i !== 2) w.rect('brick', 0, w.L, 0, REAR - 0.1) })
  k.wall(low[2], low[3]).rect('brick', W, W + 0.4, 0, REAR - 0.1)
  k.roof(low, REAR, REAR - 0.6, 0.35, 'roof', 0.1, 'brick')
  // Plant: a chiller on the low roof, small units over the tower.
  k.box(quad(12.7, 15.4, -23.6, -20), REAR - 0.6, REAR + 1.3, 'plinth')
  if (detail) {
    k.box(quad(0.5, 1.6, -20.2, -19), REAR - 0.6, REAR + 0.3, 'plinth'); k.box(quad(11, 12, -24, -21.5), REAR - 0.6, REAR + 0.4, 'plinth')
    for (const [x0, x1, y0, y1] of [[14.2, 15.5, -6.6, -5.2], [15, 16, -14.2, -13], [16.6, 17.5, -13.2, -12.1]]) k.box(quad(x0, x1, y0, y1), TOWER - 0.95, TOWER + 0.1, 'plinth')
    // The fire escape on the west wall: platforms with rails, and two flights.
    const bar = (a: V3, b: V3, h: number) => { const q: [V3, V3, V3, V3] = [a, b, [b[0], b[1], b[2] + h], [a[0], a[1], a[2] + h]]; k.parts.black.quad(...q); k.parts.black.quad(q[3], q[2], q[1], q[0]) }
    const O = 1.05
    for (const [i, z] of [17.85, 14.7, 11.55].entries()) {
      west.block('black', 7, 11.9, up(z) - 0.1, up(z), 0, O, true)
      bar(west.p(7, up(z + 0.95), O), west.p(11.9, up(z + 0.95), O), 0.08)
      for (const s of [7, 11.9]) bar(west.p(s, up(z + 0.95), 0), west.p(s, up(z + 0.95), O), 0.08)
      for (const s of [7.04, 9.45, 11.86]) bar(west.p(s - 0.04, up(z), O), west.p(s + 0.04, up(z), O), 0.95)
      if (i < 2) {
        const [p, q, r, t] = [west.p(8.2, up(z), 0.55), west.p(8.2, up(z), 1), west.p(11.4, up(z - 3.15), 1), west.p(11.4, up(z - 3.15), 0.55)]
        k.parts.black.quad(p, q, r, t); k.parts.black.quad(t, r, q, p)
      }
    }
    for (const s of [10.1, 10.5]) bar(west.p(s - 0.04, up(17.85), 0.12), west.p(s + 0.04, up(17.85), 0.12), 5)
  }
  return k
}

if (import.meta.main) {
  for (const detail of [false, true]) await build(detail).write('dur-snow-building', `dur-snow-building${detail ? '.detail' : ''}.glb`, ...ANCHOR)
}
