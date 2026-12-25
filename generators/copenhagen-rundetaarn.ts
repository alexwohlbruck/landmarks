/**
 * Rundetaarn (the Round Tower) with Trinitatis Church, Copenhagen.
 *
 * Christian IV's tower of 1637-42 and the church it was built with, finished
 * 1656. Tower, brick link and church are one continuous structure above
 * ground (the OSM parts abut and photos show unbroken masonry), so they are
 * one model. The frame has +x along the church's axis from the tower to the
 * choir, compass 40.5 degrees, and +y to compass 310.5; the write step moves
 * the origin from the tower to the middle of the whole.
 *
 * Plan, buttress spacing and the tower's 34.8 m come from OSM. Eave, ridge,
 * dome, turret and flagpole heights are scaled from a level telephoto against
 * that 34.8 m; OSM's 40 m turret needle is too low in it. The paired windows
 * climb clockwise with the spiral ramp inside, 3.74 m a turn, with sills read
 * from photos of four sides. The rebus is traced from a frontal photo.
 *
 * Six materials do more than one job: the roof's aubergine glaze is also the
 * rebus's heart (really red), the observatory's dark green is also the ironwork, sills
 * and glazing bars, and the sandstone is also the rebus's gilding.
 *
 * The church's tall windows, the blind niche and the arch over each attic
 * pair are pointed (two arcs of 1.35 half-widths, read from Ib Rasmussen's
 * choir photos); the attic lights, the tower's windows and the turret's
 * louvres are round-headed.
 *
 * Photos (Wikimedia Commons) are listed with the placement's references.
 */
import { writeFileSync } from 'node:fs'
import { archFrame, archLine, archPanel, at, bar, bar4, block, ring, sphere, turned, wall, type P2, type Wall } from './copenhagen-vor-frelsers-kirke'
import { Pen, strokes, type Pt } from './lettering'
import { Part, type V3 } from './mesh'
import { writeClosed } from './copenhagen-backs'
import { finish, PALETTE } from './palette'

class Kit {
  brick = new Part(); stone = new Part(); tile = new Part(); patina = new Part(); green = new Part(); window = new Part()
  constructor(readonly fine: boolean) {}
}

// ---------------------------------------------------------------- the tower
const TC: P2 = [0.41, 0], TR = 7.78, SEG = 24, DEG = Math.PI / 180
const AP = TR * Math.cos(Math.PI / SEG) // the flats of the 24-sided drum
const PLAT = 34.8
/** Radius of the drum's flat sides at angle a; facets are centred on multiples of 15°. */
const drumR = (a: number) => {
  const w = (2 * Math.PI) / SEG, m = a - Math.round(a / w) * w
  return AP / Math.cos(m)
}
const pol = (a: number, r: number, z: number): V3 => [TC[0] + r * Math.cos(a), TC[1] + r * Math.sin(a), z]
/** The drum's surface unrolled about the direction a0: s to the reader's right, d outward. */
const curved = (a0: number): Wall => (s, z, d) => { const a = a0 + s / TR; return pol(a, drumR(a) + d, z) }

function drum(p: Part, r: number, z0: number, z1: number, r1 = r) {
  for (let i = 0; i < SEG; i++) {
    const a = ((i - 0.5) * 2 * Math.PI) / SEG, b = ((i + 0.5) * 2 * Math.PI) / SEG
    const n = (t: number): V3 => [Math.cos(t), Math.sin(t), 0], A = pol(a, r, z0), B = pol(b, r, z0), C = pol(b, r1, z1), D = pol(a, r1, z1)
    p.tri(A, B, C, undefined, undefined, undefined, [n(a), n(b), n(b)]); p.tri(A, C, D, undefined, undefined, undefined, [n(a), n(b), n(a)])
  }
}
/** A flat annulus. */
function annulus(p: Part, r0: number, r1: number, z: number, up: boolean) {
  for (let i = 0; i < SEG; i++) {
    const a = ((i - 0.5) * 2 * Math.PI) / SEG, b = ((i + 0.5) * 2 * Math.PI) / SEG
    if (up) p.quad(pol(a, r0, z), pol(a, r1, z), pol(b, r1, z), pol(b, r0, z))
    else p.quad(pol(b, r0, z), pol(b, r1, z), pol(a, r1, z), pol(a, r0, z))
  }
}

/** One of the paired round-headed openings: two lights under a stepped arch. */
function pair(k: Kit, w: Wall, z: number, big = true) {
  const { fine, brick, green, window: win } = k, h = big ? 1.75 : 1.6
  for (const m of [-1, 1]) archPanel(win, w, m * 0.47, fine ? 0.34 : 0.38, z, z + h - 0.35, 0.05, fine ? 6 : 3)
  if (!fine) { block(green, w, -1.0, 1.0, z - 0.2, z, 0.16, -0.02, false); return }
  block(green, w, -1.25, 1.25, z - 0.2, z, 0.22)
  archFrame(brick, w, 0, 0.98, z, z + 1.65, 0.2, 0.2, 10)
  archFrame(brick, w, 0, 0.84, z, z + 1.65, 0.14, 0.1, 10)
  ring(green, w, 0, z + 2.12, 0, 0.17, 0.05, 8)
}

function tower(k: Kit) {
  const { brick, stone, patina, green, window: win, fine } = k
  drum(brick, TR, 0, 34.4)
  drum(stone, TR + 0.12, 0, 1.55, TR + 0.12)
  annulus(stone, TR - 0.1, TR + 0.12, 1.55, true)
  // Eight bays between broad pilaster strips; the street front (compass 220°) is -x.
  for (let i = 0; i < 8; i++) {
    const c = Math.PI + i * 45 * DEG, w = curved(c)
    // The strip on the bay's right, 1.2 m wide, over a drum vertex.
    const e = curved(c + 22.5 * DEG)
    for (const [s0, s1] of [[-0.6, 0], [0, 0.6]]) brick.quad(e(s0, 1.5, 0.2), e(s1, 1.5, 0.2), e(s1, 33.2, 0.2), e(s0, 33.2, 0.2))
    brick.quad(e(-0.6, 1.5, -0.02), e(-0.6, 1.5, 0.2), e(-0.6, 33.2, 0.2), e(-0.6, 33.2, -0.02))
    brick.quad(e(0.6, 1.5, 0.2), e(0.6, 1.5, -0.02), e(0.6, 33.2, -0.02), e(0.6, 33.2, 0.2))
    {
      // Three blind arches on stone consoles close each bay at the top.
      let from = -2.45
      for (const [s, hw] of [[-1.84, 0.56], [0, 0.7], [1.84, 0.56]]) {
        const l = archLine(s, hw, 32.25, 32.45, fine ? 8 : 4), T = 33.25
        brick.quad(w(from, 32.25, 0.2), w(s - hw, 32.25, 0.2), w(s - hw, T, 0.2), w(from, T, 0.2))
        for (let q = 0; q < l.length - 1; q++) {
          const [a, b] = [l[q], l[q + 1]]
          if (b[0] - a[0] > 1e-6) brick.quad(w(a[0], a[1], 0.2), w(b[0], b[1], 0.2), w(b[0], T, 0.2), w(a[0], T, 0.2))
          brick.quad(w(a[0], a[1], 0.2), w(a[0], a[1], -0.02), w(b[0], b[1], -0.02), w(b[0], b[1], 0.2))
        }
        from = s + hw
      }
      brick.quad(w(from, 32.25, 0.2), w(2.45, 32.25, 0.2), w(2.45, 33.25, 0.2), w(from, 33.25, 0.2))
      if (fine) for (const m of [-1, 1]) block(brick, w, m * 0.99 - 0.27, m * 0.99 + 0.27, 31.95, 32.27, 0.3)
    }
    // Windows climb with the ramp inside: each bay sits 0.47 m above the last,
    // going clockwise from above, and 3.74 m (one turn) apart in height.
    const turn = (8 - i) % 8 // bays clockwise from the street front
    if (turn === 4) continue // the church
    const street = turn === 0
    let sill = street ? 18.95 : turn < 4 ? 26.5 + 0.47 * turn : 25.6 + 0.47 * (turn - 6)
    for (; sill > 1.7; sill -= 3.74) {
      if (street && sill < 5) continue // behind the portal
      if (turn >= 3 && turn <= 5 && sill < 24) continue // hidden by the church's west wall
      pair(k, w, sill)
    }
    if (!street) {
      archPanel(win, w, 0, fine ? 0.56 : 0.6, 31.6, 32.45, 0.05, fine ? 8 : 5)
      if (fine) { block(green, w, -0.75, 0.75, 31.42, 31.6, 0.2); bar4(green, w, -0.05, 0.05, 31.6, 32.95, 0.08) }
    }
  }
  drum(brick, TR + 0.2, 33.2, 33.5)
  if (fine) { drum(stone, TR + 0.32, 33.45, 33.65); annulus(stone, TR - 0.1, TR + 0.32, 33.65, true); annulus(stone, TR + 0.15, TR + 0.32, 33.45, false) }
  else { annulus(brick, TR - 0.1, TR + 0.2, 33.5, true); annulus(brick, TR - 0.1, TR + 0.2, 33.2, false) }
  // The platform on its ring of stone corbels.
  for (let i = 0; i < SEG; i++) {
    const w = curved((i * 2 * Math.PI) / SEG)
    const s = fine ? 0.24 : 0.3
    stone.quad(w(-s, 33.7, 0.25), w(s, 33.7, 0.25), w(s, 34.0, 0.85), w(-s, 34.0, 0.85))
    stone.quad(w(-s, 34.0, 0.85), w(s, 34.0, 0.85), w(s, 34.42, 0.85), w(-s, 34.42, 0.85))
    for (const m of [-1, 1]) {
      const q: V3[] = [w(m * s, 33.7, 0), w(m * s, 33.7, 0.25), w(m * s, 34.0, 0.85), w(m * s, 34.42, 0.85), w(m * s, 34.42, 0)]
      for (let j = 1; j < 4; j++) m > 0 ? stone.tri(q[0], q[j + 1], q[j]) : stone.tri(q[0], q[j], q[j + 1])
    }
  }
  const R = 8.85
  annulus(green, TR - 0.1, R, 34.4, false)
  drum(green, R, 34.4, PLAT)
  annulus(brick, 0.5, R, PLAT, true) // weathered boards
  railing(k, R - 0.15)

  // The observatory: a dark green drum under a copper dome, set off the
  // centre, with its little bow-windowed kiosk, and the flagpole.
  const O: P2 = [0.85, -0.75], n = fine ? 24 : 14
  turned(green, O, [[3.1, PLAT], [3.1, 40.0]], n)
  turned(patina, O, [[3.1, 39.9], [3.35, 39.98], [3.3, 40.12], [2.66, 40.2], [2.6, 40.6], [2.3, 41.45], [1.75, 42.1], [0.95, 42.55], [0, 42.7]], n)
  const S: P2 = [2.65, 2.45], m = fine ? 14 : 8
  turned(green, S, [[1.3, PLAT], [1.3, 35.7], [1.2, 35.72]], m); turned(win, S, [[1.26, 35.7], [1.26, 36.7]], m); turned(patina, S, [[1.45, 36.7], [1.45, 36.9], [0, 37.05]], m)
  if (fine) {
    for (let i = 0; i < 12; i++) { // seams of the dome
      const a = i * 30 * DEG, q = (r: number, z: number): V3 => [O[0] + r * Math.cos(a), O[1] + r * Math.sin(a), z]
      bar(patina, q(2.62, 40.55), q(2.31, 41.48), 0.05, 0.05, 4); bar(patina, q(2.31, 41.48), q(0.95, 42.58), 0.05, 0.05, 4)
    }
    const w = wall([O[0] + 3.1 * Math.cos(-2), O[1] + 3.1 * Math.sin(-2)], [Math.cos(-2), Math.sin(-2)])
    block(stone, w, -0.55, 0.55, PLAT, 39.8, 0.08, -0.1)
    ring(win, wall([O[0] + 3.12 * Math.cos(1.85), O[1] + 3.12 * Math.sin(1.85)], [Math.cos(1.85), Math.sin(1.85)]), 0, 36.6, 0, 0.45, 0.06, 12, 1, true)
  }
  bar(stone, [4.3, 3.2, PLAT], [4.3, 3.2, 47], fine ? 0.1 : 0.13, 0.05, 5)
  rebus(k)
  portal(k)
}

/** Kasper Fincke's wrought-iron railing: top and bottom rails, posts, and a lattice when fine. */
function railing({ green, fine }: Kit, r: number) {
  const Z = PLAT, H = fine ? 1.2 : 1.4, N = fine ? 48 : SEG
  const both = (a: V3, b: V3, c: V3, d: V3) => { green.quad(a, b, c, d); green.quad(b, a, d, c) }
  for (let i = 0; i < N; i++) {
    const a = ((i - 0.5) * 2 * Math.PI) / N, b = a + (2 * Math.PI) / N, t = fine ? 0.05 : 0.09
    for (const [z0, z1] of [[Z + 0.02, Z + 0.02 + t * 1.6], [Z + H - t * 1.6, Z + H]]) both(pol(a, r, z0), pol(b, r, z0), pol(b, r, z1), pol(a, r, z1))
    const w = (fine ? 0.05 : 0.07) / r
    if (fine) { // the later safety fence above, its tips bent outward
      for (const z of [Z + 1.95]) both(pol(a, r, z), pol(b, r, z), pol(b, r, z + 0.05), pol(a, r, z + 0.05))
      for (const u of [0, 0.25, 0.5, 0.75]) { const f = a + u * (b - a), q = 0.018 / r; both(pol(f - q, r, Z + H), pol(f + q, r, Z + H), pol(f + q, r, Z + 2.1), pol(f - q, r, Z + 2.1)); both(pol(f - q, r, Z + 2.1), pol(f + q, r, Z + 2.1), pol(f + q, r + 0.2, Z + 2.4), pol(f - q, r + 0.2, Z + 2.4)) }
    }
    both(pol(a - w, r, Z), pol(a + w, r, Z), pol(a + w, r, Z + H), pol(a - w, r, Z + H))
    // a lozenge in every panel stands for the scrollwork
    const c = (a + b) / 2, half = (b - a) / 2
    const P = (u: number, v: number) => pol(c + u * half, r, Z + H * (0.5 + v / 2))
    const s = fine ? 0.1 : 0.14
    const pts: P2[] = [[-1, 0], [0, -1], [1, 0], [0, 1]]
    for (let q = 0; q < 4; q++) { const A = pts[q], B = pts[(q + 1) % 4]; both(P(A[0], A[1]), P(B[0], B[1]), P(B[0] * (1 - s), B[1] * (1 - s)), P(A[0] * (1 - s), A[1] * (1 - s))) }
  }
}

/**
 * Christian IV's gilt rebus, "Doctrinam et iustitiam dirige, Iehova, in
 * corde coronati regis Christiani quarti, 1642". A famous sign, so the real
 * letterforms: traced in the pixels of Orf3us's frontal photo and laid on the
 * drum by `spot`. The low model keeps the lines of text as gilt bands.
 */
function rebus({ stone, tile, fine }: Kit) {
  const w = curved(Math.PI)
  const spot = (x: number, y: number, d: number) => w((x - 457) / 104, 32 - (y - 140) / 108, d)
  const plate = (p: Part, pts: P2[], d: number) => { // a flat shape, clockwise in photo pixels = outward
    const c: P2 = [pts.reduce((s, q) => s + q[0], 0) / pts.length, pts.reduce((s, q) => s + q[1], 0) / pts.length]
    pts.forEach((a, i) => {
      const b = pts[(i + 1) % pts.length]
      p.tri(spot(c[0], c[1], d), spot(b[0], b[1], d), spot(a[0], a[1], d))
      p.quad(spot(b[0], b[1], -0.02), spot(a[0], a[1], -0.02), spot(a[0], a[1], d), spot(b[0], b[1], d))
    })
  }
  const box = (x0: number, y0: number, x1: number, y1: number): P2[] => {
    const n = Math.max(1, Math.round((x1 - x0) / 110)), xs = Array.from({ length: n + 1 }, (_, i) => x0 + ((x1 - x0) * i) / n)
    return [...xs.map((x): P2 => [x, y0]), ...xs.reverse().map((x): P2 => [x, y1])]
  }
  const D = 0.16
  plate(stone, box(205, 130, 706, 150), 0.12)
  // sword
  plate(stone, [[250, 305], [268, 293], [400, 290], [535, 289], [535, 319], [400, 319], [270, 319]], D)
  plate(stone, [[537, 264], [555, 264], [555, 346], [537, 346]], D + 0.05)
  plate(stone, [[556, 293], [592, 288], [660, 297], [660, 311], [592, 321], [556, 312]], D)
  // heart and crown
  const heart: P2[] = [[391, 668], [396, 645], [412, 630], [440, 625], [475, 625], [503, 630], [519, 645], [523, 668], [514, 705], [494, 745], [470, 768], [450, 771], [425, 755], [404, 715]]
  plate(tile, heart, 0.26)
  plate(tile, [[345, 800], [457, 779], [570, 800], [552, 880], [500, 902], [415, 902], [368, 880]], 0.16)
  if (!fine) {
    plate(stone, box(212, 180, 700, 246), D); plate(stone, box(318, 358, 596, 425), D); plate(stone, box(330, 462, 590, 528), D); plate(stone, box(426, 560, 488, 608), D)
    plate(stone, box(340, 795, 574, 815), 0.22); plate(stone, box(366, 852, 550, 872), 0.22)
    ring(stone, (s, z, d) => w(s, z, d), 0, 32 - (1000 - 140) / 108, 0.62, 0.86, D, 12)
    plate(stone, box(395, 982, 522, 1000), D); plate(stone, box(449, 920, 469, 1058), D)
    plate(stone, box(228, 965, 320, 1050), D); plate(stone, box(572, 965, 704, 1050), D)
    return
  }
  const W = (paths: Pt[][], width: number) => strokes(stone, paths, { width, depth: D, place: (u, v, d) => spot(u, v, d) })
  const line = (...p: number[][]) => p as Pt[]
  const P = (f: (p: Pen) => void) => { const p = new Pen(); f(p); return p.paths }
  // DOCTRINAM ET
  const y0 = 178, y1 = 252
  W([
    line([219, y0], [219, y1]), ...P((p) => p.moveTo([213, y0]).quadTo([253, y0], [252, 216]).quadTo([251, y1], [213, y1])),
    ...P((p) => p.circle([280, 215], 19, 37, 14)),
    ...P((p) => p.moveTo([350, 186]).quadTo([310, 165], [311, 215]).quadTo([312, 266], [352, 244])),
    line([352, y0 + 1], [394, y0 + 1]), line([371, y0], [371, y1]),
    line([403, y0], [403, y1]), ...P((p) => p.moveTo([400, y0]).quadTo([431, y0], [429, 197]).quadTo([426, 213], [404, 213]).lineTo([432, y1])),
    line([448, y0 - 2], [448, y1 + 2]),
    line([468, y1], [468, y0], [504, y1], [504, y0]),
    line([512, y1], [549, y0], [550, y1]), line([524, 224], [550, 224]),
    line([566, y1], [570, y0], [585, 226], [602, y0], [604, y1]),
    line([646, y0], [619, y0], [619, y1], [646, y1]), line([619, 213], [638, 213]),
    line([650, y0 + 1], [698, y0 + 1]), line([672, y0], [672, y1]),
  ], 11)
  // DIRIGE
  const z0 = 357, z1 = 427
  W([
    line([328, z0], [328, z1]), ...P((p) => p.moveTo([320, z0]).quadTo([376, z0], [374, 392]).quadTo([372, z1], [320, z1])),
    line([391, z0], [391, z1]),
    line([413, z0], [413, z1]), ...P((p) => p.moveTo([408, z0]).quadTo([444, z0], [441, 376]).quadTo([438, 391], [414, 391]).lineTo([446, z1])),
    line([468, z0], [468, z1]),
    ...P((p) => p.moveTo([540, 366]).quadTo([488, 340], [486, 392]).quadTo([488, 442], [541, 422]).lineTo([541, 396])),
    line([594, z0], [560, z0], [560, z1], [594, z1]), line([560, 390], [584, 390]),
  ], 12)
  // the Hebrew name of God
  W([
    line([322, 461], [372, 461]), ...P((p) => p.moveTo([330, 461]).quadTo([345, 500], [329, 534])), ...P((p) => p.moveTo([366, 461]).quadTo([380, 478], [366, 500]).lineTo([370, 536])),
    line([434, 462], [418, 535]), line([402, 505], [440, 505]),
    line([474, 461], [526, 461]), ...P((p) => p.moveTo([486, 461]).quadTo([500, 500], [485, 534])), ...P((p) => p.moveTo([518, 461]).quadTo([532, 478], [518, 500]).lineTo([523, 536])),
    ...P((p) => p.moveTo([558, 463]).lineTo([586, 463]).quadTo([584, 480], [566, 494])), line([564, 503], [564, 510]), line([564, 517], [564, 525]),
  ], 11)
  W([line([430, 558], [430, 609]), line([450, 609], [450, 558], [483, 609], [483, 558])], 9)
  // the crown's bands and three lilies
  strokes(stone, [...P((p) => p.moveTo([342, 802]).quadTo([457, 762], [573, 802])), ...P((p) => p.moveTo([362, 858]).quadTo([457, 880], [552, 858])), ...P((p) => p.moveTo([368, 872]).quadTo([457, 894], [546, 872]))], { width: 10, depth: 0.24, place: (u, v, d) => spot(u, v, d) })
  for (const x of [398, 458, 521]) {
    const y = x === 458 ? 818 : 828
    plate(stone, [[x, y - 32], [x + 9, y - 12], [x + 25, y - 8], [x + 12, y + 8], [x + 12, y + 24], [x - 12, y + 24], [x - 12, y + 8], [x - 25, y - 8], [x - 9, y - 12]], 0.25)
  }
  for (const m of [-1, 1]) plate(stone, [[457 + m * 118, 798], [457 + m * 98, 806], [457 + m * 92, 862], [457 + m * 108, 850]].sort(() => 0).slice()[m > 0 ? 'reverse' : 'slice']() as P2[], 0.25)
  // 16 C4 42
  W([...P((p) => p.moveTo([544, 948]).quadTo([500, 906], [446, 914]).quadTo([370, 925], [368, 1000]).quadTo([370, 1075], [446, 1088]).quadTo([510, 1094], [548, 1035]))], 15)
  W([line([459, 1058], [459, 922], [398, 992], [522, 992])], 14)
  W([
    line([228, 978], [240, 966], [237, 1056]),
    ...P((p) => p.moveTo([318, 970]).quadTo([276, 995], [280, 1022]).quadTo([284, 1042], [302, 1040]).quadTo([320, 1034], [316, 1018])),
    line([616, 1046], [616, 970], [576, 1010], [645, 1010]),
    ...P((p) => p.moveTo([655, 985]).quadTo([664, 968], [682, 971]).quadTo([704, 978], [692, 1004]).lineTo([654, 1043]).lineTo([700, 1043])),
  ], 11)
}

/** The sandstone portal on Købmagergade: a rusticated arch under an ogee gable. */
function portal({ stone, green, fine }: Kit) {
  const w = wall([TC[0] - AP + 0.3, 0], [-1, 0]), d = 1.0
  const g: P2[] = [[-2.2, 0], [2.2, 0], [2.2, 3.95], [1.85, 4.35], [1.25, 4.75], [0.6, 4.95], [0.22, 5.35], [0, 6.0], [-0.22, 5.35], [-0.6, 4.95], [-1.25, 4.75], [-1.85, 4.35], [-2.2, 3.95]]
  g.forEach((a, i) => {
    const b = g[(i + 1) % g.length]
    stone.tri(w(0, 2, d), w(a[0], a[1], d), w(b[0], b[1], d))
    if (i) stone.quad(w(a[0], a[1], -0.6), w(b[0], b[1], -0.6), w(b[0], b[1], d), w(a[0], a[1], d))
  })
  archPanel(green, w, 0, 1.05, 0.02, 2.0, d + 0.04, fine ? 10 : 6)
  if (fine) {
    archFrame(stone, w, 0, 1.05, 0.02, 2.0, 0.32, d + 0.2, 10)
    for (const m of [-1, 1]) {
      block(stone, w, m * 1.9 - 0.42, m * 1.9 + 0.42, 3.8, 4.0, d + 0.2)
      bar(stone, w(m * 2.05, 4.0, 0.7), w(m * 2.05, 4.9, 0.7), 0.13, 0.03, 4)
      ring(stone, w, m * 0.95, 4.05, 0, 0.26, d + 0.12, 8, 1.2, true)
      block(stone, w, m * 1.55 - 0.13, m * 1.55 + 0.13, 0.7, 1.9, d + 0.18)
      block(stone, w, m * 1.75 - 0.35, m * 1.75 + 0.35, 2.9, 3.7, d + 0.07)
    }
    ring(stone, w, 0, 3.55, 0, 0.5, d + 0.2, 10, 1.1, true)
    block(stone, w, -0.32, 0.32, 4.0, 4.4, d + 0.22)
    bar(stone, w(0, 5.9, 0.7), w(0, 6.7, 0.7), 0.11, 0.03, 4)
  }
}

// ---------------------------------------------------------------- the church
const YC = -1.1, HW = 10.9, X0 = 8.0, X1 = 53.3, X2 = 61.0, HA = 5.65
const CEAVE = 20.6, CRIDGE = 31.2
const church = (d: number): P2[] => [[X0, YC - HW - d], [X1 + d * 0.3, YC - HW - d], [X2 + d, YC - HA - d * 0.7], [X2 + d, YC + HA + d * 0.7], [X1 + d * 0.3, YC + HW + d], [X0, YC + HW + d]]

/** The church's pointed head: two arcs of radius `k` half-widths, rising sqrt(2k - 1) of them. */
function pointed(s: number, hw: number, z0: number, spring: number, n: number, k = 1.35): P2[] {
  const R = k * hw, end = Math.acos((k - 1) / k), half: P2[] = []
  for (let i = 0; i <= n; i++) { const a = (end * i) / n; half.push([R - hw - R * Math.cos(a), R * Math.sin(a)]) }
  return [[s - hw, z0], ...half.map(([x, z]): P2 => [s + x, spring + z]), ...half.slice(0, -1).reverse().map(([x, z]): P2 => [s - x, spring + z]), [s + hw, z0]]
}
function pointedPanel(p: Part, w: Wall, s: number, hw: number, z0: number, spring: number, d: number, n: number) {
  const l = pointed(s, hw, z0, spring, n), c = w(s, z0, d)
  for (let i = 0; i < l.length - 1; i++) p.tri(c, w(l[i + 1][0], l[i + 1][1], d), w(l[i][0], l[i][1], d))
}
/** A raised brick order round a pointed head; `k` is the head's own curve. */
function pointedFrame(p: Part, w: Wall, s: number, hw: number, z0: number, spring: number, t: number, d: number, n: number) {
  const I = pointed(s, hw, z0, spring, n), O = pointed(s, hw + t, z0, spring, n)
  for (let i = 0; i < I.length - 1; i++) {
    const a = I[i], b = I[i + 1], A = O[i], B = O[i + 1]
    p.quad(w(A[0], A[1], d), w(a[0], a[1], d), w(b[0], b[1], d), w(B[0], B[1], d))
    p.quad(w(A[0], A[1], -0.02), w(A[0], A[1], d), w(B[0], B[1], d), w(B[0], B[1], -0.02))
    p.quad(w(a[0], a[1], d), w(a[0], a[1], -0.02), w(b[0], b[1], -0.02), w(b[0], b[1], d))
  }
}

function nave(k: Kit) {
  const { brick, stone, tile, patina, green, window: win, fine } = k
  brick.loft([at(church(0), 0), at(church(0), CEAVE)])
  stone.loft([at(church(0.12), 0), at(church(0.12), 2.5), at(church(0), 2.6)])
  if (fine) brick.loft([at(church(0), 19.9), at(church(0.22), 20.1), at(church(0.22), CEAVE - 0.1)])
  // roof: two slopes and a three-sided hip over the apse
  const o = church(0.45), z = CEAVE - 0.05, e = at(o, z), A: V3 = [X0, YC, CRIDGE], B: V3 = [52.8, YC, CRIDGE]
  tile.quad(e[0], e[1], B, A); tile.quad(e[4], e[5], A, B)
  tile.tri(e[1], e[2], B); tile.tri(e[2], e[3], B); tile.tri(e[3], e[4], B)
  // the eaves' edge and soffit, starting just behind the gable's face
  const lip = (d: number, h: number) => at(church(d), h).map(([x, y, q]): V3 => [Math.max(x, X0 + 0.06), y, q]), E = lip(0.45, z - 0.18), W = lip(-0.05, z - 0.18)
  tile.loft([E, lip(0.45, z)])
  for (let i = 0; i < 5; i++) tile.quad(W[i], W[i + 1], E[i + 1], E[i])
  if (fine) bar(tile, [X0, YC, CRIDGE + 0.05], [52.8, YC, CRIDGE + 0.05], 0.16, 0.16, 5)

  // the west gable, a coped parapet the tower stands against
  const gab = (x: number): V3[] => [[x, YC - HW - 0.4, z], [x, YC + HW + 0.4, z], [x, YC, CRIDGE + 0.75]]
  const f = gab(X0 - 0.35), b = gab(X0 + 0.45), up = (p: V3): V3 => [p[0], p[1], p[2] + 0.7]
  const fl = up(f[0]), fr = up(f[1]), bl = up(b[0]), br = up(b[1])
  brick.quad(f[0], fl, f[2], f[2]); brick.tri(f[1], f[0], f[2]); brick.tri(fr, f[1], f[2]); brick.tri(b[0], b[1], b[2]); brick.tri(b[1], br, b[2]); brick.tri(bl, b[0], b[2])
  brick.quad(fl, bl, b[2], f[2]); brick.quad(br, fr, f[2], b[2])
  brick.quad(f[0], b[0], bl, fl); brick.quad(b[1], f[1], fr, br)
  for (const m of [-1, 1]) { // the kneelers' undersides
    const y0 = YC + m * HW, y1 = YC + m * (HW + 0.4), q: V3[] = [[X0 - 0.35, y0, z], [X0 + 0.45, y0, z], [X0 + 0.45, y1, z], [X0 - 0.35, y1, z]]
    m > 0 ? brick.quad(q[3], q[2], q[1], q[0]) : brick.quad(q[0], q[1], q[2], q[3])
  }
  const west = wall([X0, YC], [-1, 0])
  brick.quad(west(-HW, 0, 0.35), west(HW, 0, 0.35), west(HW, z, 0.35), west(-HW, z, 0.35))
  for (const m of [-1, 1]) {
    brick.quad([X0 - (m > 0 ? 0 : 0.35), YC + m * HW, 0], [X0 - (m > 0 ? 0.35 : 0), YC + m * HW, 0], [X0 - (m > 0 ? 0.35 : 0), YC + m * HW, z], [X0 - (m > 0 ? 0 : 0.35), YC + m * HW, z])
    turned(stone, [X0 + 0.05, YC + m * (HW + 0.05)], [[0.3, 21.2], [0.22, 21.75]], fine ? 8 : 5)
    sphere(stone, [X0 + 0.05, YC + m * (HW + 0.05), 22.0], 0.42, fine ? 10 : 6, fine ? 7 : 4)
    pairAttic(k, west, m * 8.55, 0.35)
  }
  // the brick link between tower and gable, with its copper roof
  brick.loft([at([[5.5, YC - 3], [X0, YC - 3], [X0, YC + 5], [5.5, YC + 5]], 0), at([[5.5, YC - 3], [X0, YC - 3], [X0, YC + 5], [5.5, YC + 5]], 25.4)])
  patina.quad([5.5, YC - 3.1, 25.4], [X0, YC - 3.1, 25.4], [X0, YC + 1, 27.4], [5.5, YC + 1, 27.4]); patina.quad([X0, YC + 5.1, 25.4], [5.5, YC + 5.1, 25.4], [5.5, YC + 1, 27.4], [X0, YC + 1, 27.4])

  // buttresses with sloping copper caps
  const butt = (w: Wall, s: number, hw = 0.68, D = 1.35, d0 = -0.02) => {
    block(brick, w, s - hw, s + hw, 0, 17.7, D, d0, false, false)
    block(stone, w, s - hw - 0.1, s + hw + 0.1, 0, 2.6, D + 0.1, d0, false)
    // The cap is a slab lying on the brick and running into the wall behind.
    const a = s - hw - 0.08, b = s + hw + 0.08, lo = 17.6, hi = 19.15, e = D + 0.16, t = 0.14
    patina.quad(w(a, lo, e), w(b, lo, e), w(b, hi, d0), w(a, hi, d0)); patina.quad(w(a, lo - t, e), w(b, lo - t, e), w(b, lo, e), w(a, lo, e))
    patina.quad(w(a, lo - t, e), w(a, lo, e), w(a, hi, d0), w(a, hi - t, d0)); patina.quad(w(b, lo, e), w(b, lo - t, e), w(b, hi - t, d0), w(b, hi, d0))
    patina.quad(w(b, lo - t, e), w(a, lo - t, e), w(a, hi - t, d0), w(b, hi - t, d0))
    brick.tri(w(s - hw, 17.7, d0), w(s - hw, 17.7, D), w(s - hw, 19.05, d0)); brick.tri(w(s + hw, 17.7, D), w(s + hw, 17.7, d0), w(s + hw, 19.05, d0))
  }
  for (const m of [-1, 1]) butt(west, m * (HW - 0.6), 0.6, 1.5, 0.3)
  const tall = (w: Wall, s: number, z0: number) => {
    pointedPanel(win, w, s, 1.0, z0, 12.2, 0.05, fine ? 6 : 4)
    if (!fine) return
    pointedFrame(brick, w, s, 1.0, z0, 12.2, 0.3, 0.16, 6)
    block(green, w, s - 1.25, s + 1.25, z0 - 0.2, z0, 0.25)
    for (const x of [-0.33, 0.33]) bar4(green, w, s + x - 0.045, s + x + 0.045, z0, 12.2, 0.08)
    for (let i = 1; i < 5; i++) { const y = z0 + ((12.2 - z0) * i) / 4; bar4(green, w, s - 1, s + 1, y - 0.05, y + 0.05, 0.09) }
    // the bars cross in the head, two arcs from each mullion
    const arcs: Pt[][] = [-1, 1].flatMap((m): Pt[][] => [[[m * 0.33, 12.2], [m * 0.2, 12.65], [-m * 0.12, 13.05], [-m * 0.36, 13.24]], [[m * 0.33, 12.2], [m * 0.46, 12.6], [m * 0.72, 12.9]]])
    strokes(green, arcs, { width: 0.07, depth: 0.08, place: (u, v, d) => w(s + u, v, d) })
  }
  const door = (w: Wall, s: number) => {
    block(stone, w, s - 1.9, s + 1.9, 0, 4.7, 0.55); block(stone, w, s - 2.1, s + 2.1, 4.7, 5.0, 0.85)
    archPanel(brick, w, s, 1.08, 0.1, 2.75, 0.6, fine ? 10 : 6)
    if (fine) {
      archFrame(stone, w, s, 1.08, 0.1, 2.75, 0.2, 0.7, 10)
      for (const m of [-1, 1]) for (let i = 0; i < 6; i++) block(stone, w, s + m * 1.63 - 0.22, s + m * 1.63 + 0.22, 0.5 + i * 0.6, 0.95 + i * 0.6, 0.68)
      block(stone, w, s - 0.14, s + 0.14, 3.8, 4.35, 0.8); bar4(green, w, s - 0.03, s + 0.03, 0.35, 3.8, 0.63)
    }
  }
  const line = [8.75, 14.8, 21.15, 27.5, 33.7, 40.0, 46.1, 53.1]
  for (const m of [-1, 1]) {
    const w = wall([0, YC + m * HW], [0, m]), s = (x: number) => -m * x
    for (const x of line) butt(w, s(x), 0.68, 1.35, x > 53 ? -0.5 : -0.02) // the last one straddles the corner
    for (let i = 0; i < 7; i++) {
      const c = (line[i] + line[i + 1]) / 2, portalBay = i === 0 || (i === 5 && m > 0)
      tall(w, s(c), portalBay ? 5.4 : i === 5 ? 5.0 : 3.2)
      pairAttic(k, w, s(c), 0)
      if (portalBay) door(w, s(c))
      else if (i === 5) { // the smaller green door on the churchyard side
        block(stone, w, s(c) - 1.4, s(c) + 1.4, 0, 3.9, 0.35); archPanel(green, w, s(c), 0.72, 0.3, 2.5, 0.4, 8)
        const D = 0.7, a = s(c)
        tile.quad(w(a - 1.7, 3.9, D), w(a + 1.7, 3.9, D), w(a + 1.4, 4.6, 0), w(a - 1.4, 4.6, 0))
        tile.tri(w(a - 1.7, 3.9, 0), w(a - 1.7, 3.9, D), w(a - 1.4, 4.6, 0)); tile.tri(w(a + 1.7, 3.9, D), w(a + 1.7, 3.9, 0), w(a + 1.4, 4.6, 0))
      }
    }
  }
  // the three sides of the apse: windows in the slanting ones, a blind niche over the vestry
  const P = church(0)
  for (const [a, c, blind] of [[P[1], P[2], false], [P[2], P[3], true], [P[3], P[4], false]] as [P2, P2, boolean][]) {
    const L = Math.hypot(c[0] - a[0], c[1] - a[1]), n: P2 = [(c[1] - a[1]) / L, -(c[0] - a[0]) / L]
    const w = wall([(a[0] + c[0]) / 2, (a[1] + c[1]) / 2], n)
    pairAttic(k, w, 0, 0)
    if (blind) pointedFrame(brick, w, 0, 1.15, 5.5, 12.1, 0.3, 0.18, fine ? 6 : 4)
    else tall(w, 0, 3.2)
  }
  for (const m of [-1, 1]) butt(wall([X2, YC + m * HA], [Math.cos(0.45), m * Math.sin(0.45)]), 0, 0.75, 1.0, -0.8)
  // vestry
  const v: P2[] = [[X2, YC - 3.1], [X2 + 0.7, YC - 3.1], [X2 + 1.6, YC - 2.2], [X2 + 1.6, YC + 2.2], [X2 + 0.7, YC + 3.1], [X2, YC + 3.1]]
  brick.loft([at(v, 0), at(v, 4.6)]); 
  const V = at(v, 4.6), T: V3 = [X2, YC, 5.5]
  for (let i = 0; i < 5; i++) tile.tri(V[i], V[i + 1], T)
  archPanel(win, wall([X2 + 1.6, YC], [1, 0]), 0, 0.6, 1.9, 3.2, 0.05, 6)

  // skylights, a row low and a row high on each slope
  if (fine) for (const m of [-1, 1]) {
    const S = (x: number, t: number, h: number): V3 => [x, YC + m * (HW + 0.45) * (1 - t) , z + (CRIDGE - z) * t + h]
    for (const [xs, t] of [[[11, 21, 30, 40, 49, 53], 0.12], [[21, 31, 45], 0.86]] as [number[], number][]) for (const x of xs) {
      const q = [S(x - 0.35, t, 0.12), S(x + 0.35, t, 0.12), S(x + 0.35, t + 0.055, 0.12), S(x - 0.35, t + 0.055, 0.12)]
      m < 0 ? win.quad(q[0], q[1], q[2], q[3]) : win.quad(q[1], q[0], q[3], q[2])
    }
  }
  turret(k)
}
/** The attic's paired lights (the old university library), under one pointed arch; the lights themselves are round-headed. */
function pairAttic({ brick, green, window: win, fine }: Kit, w: Wall, s: number, d: number) {
  for (const m of [-1, 1]) archPanel(win, w, s + m * 0.46, fine ? 0.33 : 0.37, 16.5, 17.9, d + 0.05, fine ? 6 : 3)
  if (!fine) return
  pointedFrame(brick, w, s, 0.95, 16.5, 17.75, 0.22, d + 0.16, 6)
  ring(green, w, s, 18.4, 0, 0.17, d + 0.05, 8)
  block(green, w, s - 1.2, s + 1.2, 16.3, 16.5, d + 0.22)
}

/** The eight-sided copper bell turret on the ridge. */
function turret({ patina, green, fine }: Kit) {
  const c: P2 = [50.3, YC], oct = (ap: number): P2[] => Array.from({ length: 8 }, (_, i) => {
    const t = Math.PI / 8 + (i * Math.PI) / 4, r = ap / Math.cos(Math.PI / 8)
    return [c[0] + r * Math.cos(t), c[1] + r * Math.sin(t)]
  })
  const lo = (steps: [number, number][]) => patina.loft(steps.map(([r, z]) => at(oct(r), z)))
  lo([[2.42, 28], [2.42, 35.6]])
  lo([[2.4, 32.2], [2.55, 32.3], [2.55, 32.55], [2.4, 32.6]])
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4, w = wall([c[0] + 2.42 * Math.cos(a), c[1] + 2.42 * Math.sin(a)], [Math.cos(a), Math.sin(a)])
    archPanel(green, w, 0, fine ? 0.62 : 0.6, 32.8, 34.6, 0.04, fine ? 8 : 4)
    if (!fine) for (const [z0, z1, h] of [[32.86, 33.3, 0.54], [33.42, 33.86, 0.54], [33.98, 34.42, 0.54], [34.54, 34.9, 0.42]]) patina.quad(w(-h, z0, 0.09), w(h, z0, 0.09), w(h, z1, 0.09), w(-h, z1, 0.09))
    if (fine) {
      for (let j = 0; j < 5; j++) block(patina, w, -0.55, 0.55, 32.88 + j * 0.36, 33.17 + j * 0.36, 0.1)
      block(patina, w, -0.05, 0.05, 32.8, 35.1, 0.13)
      for (const m of [-1, 1]) block(patina, w, m * 0.88 - 0.12, m * 0.88 + 0.12, 32.6, 35.5, 0.1)
    }
  }
  // bell-shaped cap
  lo([[2.4, 35.5], [2.75, 35.7], [2.75, 35.85]])
  lo(fine ? [[2.75, 35.85], [2.3, 36.35], [2.12, 36.9], [2.05, 37.5], [1.8, 38.1], [1.3, 38.6], [0.75, 39.0], [0.42, 39.6], [0.26, 40.6], [0.14, 42.2]] : [[2.75, 35.85], [2.15, 36.7], [1.95, 37.8], [0.8, 38.95], [0.35, 39.9], [0.15, 42.2]])
  bar(green, [c[0], c[1], 42.0], [c[0], c[1], 46.0], fine ? 0.06 : 0.09, 0.05, 4)
  sphere(green, [c[0], c[1], 42.4], fine ? 0.32 : 0.36, fine ? 8 : 6, fine ? 6 : 4)
  sphere(green, [c[0], c[1], 43.9], fine ? 0.24 : 0.28, fine ? 8 : 5, fine ? 6 : 4)
  // the weather vane
  const y = c[1]
  for (const t of [[[-0.9, 45.5], [0.8, 45.3], [0.8, 46.1]], [[-0.9, 45.5], [0.8, 46.1], [-0.5, 45.9]]]) {
    const q = t.map(([dx, zz]) => [c[0] + dx, y, zz] as V3) as [V3, V3, V3]
    patina.tri(...q); patina.tri(q[0], q[2], q[1])
  }
}

// ---------------------------------------------------------------- write
const BRICK = finish('tawny-brick', 0xbda180), STONE = finish('sandstone-gilt', 0xe4d3aa), TILE = finish('glazed-tile', 0x62404a)
const PATINA = finish('patina', 0x7fb39c), GREEN = finish('observatory-green', 0x465a4e)
/** The authored frame has its origin at the tower; the anchor is the middle of the whole. */
const ANCHOR: P2 = [27, -0.6]
function build(fine: boolean) {
  const k = new Kit(fine)
  tower(k); nave(k)
  for (const p of [k.brick, k.stone, k.tile, k.patina, k.green, k.window]) for (let i = 0; i < p.pos.length; i += 3) { p.pos[i] -= ANCHOR[0]; p.pos[i + 2] += ANCHOR[1] }
  return writeClosed('copenhagen-rundetaarn', [
    { part: k.brick, material: BRICK }, { part: k.stone, material: STONE }, { part: k.tile, material: TILE },
    { part: k.patina, material: PATINA }, { part: k.green, material: GREEN }, { part: k.window, material: PALETTE.window },
  ], {}, fine)
}
if (import.meta.main) {
  const dir = `${import.meta.dir}/../models/copenhagen-rundetaarn`
  writeFileSync(`${dir}.glb`, build(false))
  writeFileSync(`${dir}.detail.glb`, build(true))
}
