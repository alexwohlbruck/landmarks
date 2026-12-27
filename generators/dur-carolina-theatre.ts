/**
 * Carolina Theatre, 309 West Morgan Street, Durham, North Carolina. Milburn,
 * Heister and Company, opened in 1926 as the Durham Auditorium; stair towers,
 * offices and a two-screen cinema wing added about 1990. Original procedural
 * geometry, CC0-1.0.
 *
 *   bun generators/dur-carolina-theatre.ts
 *
 * Writes the low model and, from the same massing, the detail model.
 * x runs east, y north, both in metres from ORIGIN (the mean of the OSM
 * outline); bearing 0. Heights below are above the paving at the front doors,
 * which is G over the model's lowest ground, under the sign by the pavement.
 *
 * HEIGHTS (no lidar covers Durham): joint camera fit of p1 and p2 below to the
 *   OSM outline, 3 px rms, +/- 0.4 m: attic 20.2, penthouse 22.4, stair towers
 *   20.2 and 19.8, architrave 15.4, cornice 18.35, sill band 4.15. Openings
 *   were read from the walls rectified with those cameras, +/- 0.1 m.
 * PLAN: OSM way/30980020. The one-storey offices on the pavement north of it
 *   are not in OSM; they belong to the theatre (the register) and come from NC
 *   OneMap aerials and the two cameras, +/- 0.8 m.
 * ESTIMATED: the depth of the recess between front and cinema wing; the
 *   cinema roof (14.6) from its ridge; the west wall is plain, as no photo
 *   shows it; the monument sign's place, +/- 1.5 m. Left out: the fenced
 *   machine yard on the pavement, which stands apart.
 *
 * SIGNS, beyond STYLE.md "Famous signs" as the user asked for real lettering:
 *   the neon blade sign (The CAROLINA Cinemas), both faces, from p5; the sign
 *   by the pavement in its 2026 state (THE CAROLINA THEATRE with the arcade
 *   logo) from p6, its panel for changing shows left blank; DURHAM
 *   AUDITORIUM cut in the frieze, from p4. The low model keeps CAROLINA and
 *   the marquee name; the bulbs and awnings are in the detail model only.
 * NIGHT (p6, p7): neon blade, lit marquee sign, bulbs round the canopy, and
 *   the middle of the front washed from floodlights on the canopy.
 *
 * PHOTOS (evidence), https://commons.wikimedia.org/wiki/File:...
 *   p1 2008-07-05_Carolina_Theatre.jpg, Ildar Sagdejev, CC BY-SA 4.0
 *   p2 Carolina_Theatre_(Durham_Auditorium_1924).jpg, Maria Miracoli, CC BY-SA 4.0
 *   p3 Carolina_Theatre,_Durham,_NC.jpg, Warren LeMay, CC BY-SA 4.0
 *   p4 Carolina_Theatre,_Durham,_NC_(49161305906).jpg, Warren LeMay, CC0
 *   p5 Carolina_Theatre,_Durham,_NC_(49161541517).jpg, Warren LeMay, CC0
 *   p6 2026_OUTSOUTH_Queer_Film_Festival.jpg, Willthacheerleader18, CC0
 *   p7 Carolina_Theatre_at_night.jpg, Wgreaves, CC BY-SA 3.0
 *   p8 Durham-ConCenter-Marriott-Theatre.jpg, Washuotaku, CC BY-SA 4.0
 * Aerials: NC OneMap, terms: free and unrestricted use.
 * PUBLISHED: Downtown Durham Historic District, additional documentation
 *   (2012), https://files.nc.gov/ncdcr/nr/DH1692ad.pdf.
 */
import { bead } from './bridge-kit'
import { Kit, type Hole, type Wall, type XY } from './dur-hill-building'
import { letters } from './dur-kress-building'
import type { Pt } from './lettering'
import type { V3 } from './mesh'
import { PALETTE, finish } from './palette'

/** The paving at the front doors, above the model's lowest ground. */
const G = 2.1
const up = (z: number) => z + G
/** The front block: its wall, south and north ends, and middle. */
const X = 12, YS = -20.95, YN = 10.66, MID = (YS + YN) / 2, L = YN - YS, C = L / 2
const ATTIC = up(20.2), WALL = up(15.4)

const rect = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]

// ---- Letterforms. Centre-lines on a cap height of 1, as [advance, paths].
type Glyph = [number, Pt[][]]
/** CAROLINA on the blade: heavy sans capitals, stacked and centred. */
const NEON: Record<string, Pt[][]> = {
  C: [[[0.3, 0.2], [0.17, 0.34], [-0.1, 0.36], [-0.27, 0.18], [-0.29, 0], [-0.27, -0.18], [-0.1, -0.36], [0.17, -0.34], [0.3, -0.2]]],
  A: [[[-0.33, -0.48], [-0.02, 0.38], [0.02, 0.38], [0.33, -0.48]], [[-0.2, -0.2], [0.2, -0.2]]],
  R: [[[-0.25, -0.48], [-0.25, 0.37], [0.13, 0.37], [0.27, 0.27], [0.27, 0.08], [0.13, -0.03], [-0.25, -0.03]], [[0.07, -0.05], [0.29, -0.48]]],
  O: [[[0, 0.37], [-0.23, 0.26], [-0.31, 0], [-0.23, -0.26], [0, -0.37], [0.23, -0.26], [0.31, 0], [0.23, 0.26], [0, 0.37]]],
  L: [[[-0.2, 0.48], [-0.2, -0.37], [0.3, -0.37]]],
  I: [[[0, 0.48], [0, -0.48]]],
  N: [[[-0.27, -0.48], [-0.27, 0.48]], [[-0.27, 0.4], [0.27, -0.4]], [[0.27, -0.48], [0.27, 0.48]]],
}
/** THE CAROLINA THEATRE on the sign: a narrow, square-shouldered sans. */
const MARQUEE: Record<string, Glyph> = {
  T: [0.46, [[[0.02, 0.91], [0.44, 0.91]], [[0.23, 0.9], [0.23, 0]]]],
  H: [0.56, [[[0.09, 0], [0.09, 1]], [[0.45, 0], [0.45, 1]], [[0.09, 0.5], [0.45, 0.5]]]],
  E: [0.45, [[[0.41, 0.91], [0.09, 0.91], [0.09, 0.09], [0.41, 0.09]], [[0.09, 0.51], [0.36, 0.51]]]],
  C: [0.55, [[[0.44, 0.66], [0.44, 0.84], [0.37, 0.91], [0.16, 0.91], [0.09, 0.84], [0.09, 0.16], [0.16, 0.09], [0.37, 0.09], [0.44, 0.16], [0.44, 0.36]]]],
  A: [0.56, [[[0.09, 0], [0.09, 0.7], [0.18, 0.91], [0.36, 0.91], [0.45, 0.7], [0.45, 0]], [[0.09, 0.38], [0.45, 0.38]]]],
  R: [0.55, [[[0.09, 0], [0.09, 0.91], [0.37, 0.91], [0.44, 0.84], [0.44, 0.55], [0.37, 0.48], [0.09, 0.48]], [[0.28, 0.48], [0.45, 0]]]],
  O: [0.56, [[[0.17, 0.91], [0.09, 0.83], [0.09, 0.17], [0.17, 0.09], [0.37, 0.09], [0.45, 0.17], [0.45, 0.83], [0.37, 0.91], [0.17, 0.91]]]],
  L: [0.43, [[[0.09, 1], [0.09, 0.09], [0.4, 0.09]]]],
  I: [0.22, [[[0.1, 0], [0.1, 1]]]],
  N: [0.57, [[[0.09, 0], [0.09, 1]], [[0.1, 0.93], [0.45, 0.07]], [[0.46, 0], [0.46, 1]]]],
  ' ': [0.28, []],
}
/** The frieze: thin Roman capitals, each centred on its own place. */
const FRIEZE: Record<string, Pt[][]> = {
  D: [[[-0.35, 0], [-0.35, 1], [0, 1], [0.27, 0.86], [0.38, 0.5], [0.27, 0.14], [0, 0], [-0.35, 0]]],
  U: [[[-0.34, 1], [-0.34, 0.34], [-0.24, 0.08], [0, 0], [0.24, 0.08], [0.34, 0.34], [0.34, 1]]],
  R: [[[-0.3, 0], [-0.3, 1], [0.1, 1], [0.27, 0.88], [0.27, 0.64], [0.1, 0.52], [-0.3, 0.52]], [[0, 0.52], [0.34, 0]]],
  H: [[[-0.36, 0], [-0.36, 1]], [[0.36, 0], [0.36, 1]], [[-0.36, 0.55], [0.36, 0.55]]],
  A: [[[-0.4, 0], [0, 1], [0.4, 0]], [[-0.26, 0.35], [0.26, 0.35]]],
  M: [[[-0.5, 0], [-0.3, 1], [0, 0.2], [0.3, 1], [0.5, 0]]],
  I: [[[0, 0], [0, 1]]],
  T: [[[-0.35, 1], [0.35, 1]], [[0, 1], [0, 0]]],
  O: [[[0, 1], [-0.32, 0.86], [-0.46, 0.5], [-0.32, 0.14], [0, 0], [0.32, 0.14], [0.46, 0.5], [0.32, 0.86], [0, 1]]],
  '.': [[[-0.03, 0.5], [0.03, 0.5]]],
}
/** Where each frieze letter stands along the front, read off the rectified wall. */
const INSCRIPTION: [string, number][] = [['D', 8.3], ['U', 9.3], ['R', 10.3], ['H', 11.25], ['A', 12.2], ['M', 13.25], ['.', 14.2], ['A', 15.2], ['U', 16.2], ['D', 17.1], ['I', 17.9], ['T', 18.75], ['O', 19.7], ['R', 20.7], ['I', 21.6], ['U', 22.35], ['M', 23.4]]
/** The two scripts of the blade, in pixels of an enlarged crop of p5. */
const THE: Pt[][] = [
  [[950, 485], [965, 462], [1070, 462]], [[1052, 462], [1015, 575], [975, 582]],
  [[1118, 450], [1060, 590]], [[1068, 565], [1105, 535], [1118, 550], [1108, 592], [1140, 590]],
  [[1145, 580], [1205, 555], [1195, 537], [1160, 550], [1150, 590], [1175, 606], [1210, 590]],
]
const CINEMAS: Pt[][] = [
  [[490, 985], [492, 955], [465, 955], [425, 1020], [415, 1085], [445, 1108], [480, 1080]],
  [[500, 1040], [488, 1080], [505, 1100], [535, 1045], [530, 1092], [560, 1040], [575, 1045], [570, 1085], [600, 1070]],
  [[600, 1062], [635, 1035], [622, 1022], [600, 1050], [615, 1080], [650, 1060], [675, 1010], [672, 1050], [702, 1000], [700, 1040], [730, 990], [735, 1030], [765, 1015]],
  [[815, 985], [785, 985], [775, 1012], [800, 1012], [820, 975], [815, 1005], [840, 995], [878, 935], [885, 985], [850, 990]],
]

function word(text: string, table: Record<string, Glyph>, x: number, z: number, h: number, wide = 1): Pt[][] {
  const out: Pt[][] = []
  for (const ch of text) {
    const [adv, paths] = table[ch]
    for (const p of paths) out.push(p.map(([u, v]) => [x + u * h * wide, z + v * h] as Pt))
    x += adv * h * wide
  }
  return out
}
const wordWidth = (text: string, table: Record<string, Glyph>, h: number, wide = 1) => [...text].reduce((n, ch) => n + table[ch][0] * h * wide, 0)

/** The model's anchor in this frame: the middle of the outline's box. */
export const ANCHOR: XY = [-10.5, -11.55]

/** The canopy's lights wash the middle of the front, strongest low down. Positions come from the written model, so they are about the anchor. */
const wash = (q: V3, n: V3) => washAt([q[0] + ANCHOR[0], q[1] + ANCHOR[1], q[2]], n)
const washAt = (p: V3, n: V3) => (p[0] < X - 0.7 || p[0] > X + 1.2 || Math.abs(p[1] - MID) > 8.75 || p[2] < up(3.7) || p[2] > up(15.45) || n[2] > 0.7 ? 0 : 0.95 - 0.85 * Math.min(1, Math.max(0, p[2] - up(4)) / 11.4))
/** The low model has no lit board of its own: its sign by the pavement is washed instead. */
const washSign = (q: V3, n: V3) => (q[0] + ANCHOR[0] > 24 && n[0] > 0.9 && q[2] > up(-0.7) ? 0.95 : wash(q, n))

function build(detail: boolean) {
  const k = new Kit({
    brick: { ...finish('carolina-brick', 0xeccf9c), floodlight: wash },
    stone: { ...finish('carolina-terracotta', 0xf0e9de), floodlight: detail ? wash : washSign },
    window: PALETTE.window,
    roof: PALETTE.roof,
    black: finish('canopy-black', 0x4a4f57, 0.5),
    red: finish('neon-red', 0xe8492f, 0.5),
    maroon: finish('theatre-maroon', 0x9c4a50),
    lamp: finish('neon-lantern', 0xf3ead6),
    mint: finish('neon-mint', 0x8fc0b2, 0.5),
    ...(detail ? { shade: finish('terracotta-shade', 0xcfc5b6), blue: finish('neon-blue', 0x7da4ee, 0.5), board: finish('neon-board', 0xfbf4e2, 0.5) } : {}),
  }, 'brick', detail)
  const S = 'stone', B = 'brick'
  const board = detail ? 'board' : S

  /** A box of brick walls with a coping, seen on the sides listed. */
  const mass = (r: XY[], z0: number, z1: number, sides: number[], deck = 0.7, lip = S) => {
    k.ring(r).forEach((w, i) => { if (sides.includes(i)) w.rect(B, 0, w.L, z0, z1 - 0.12) })
    k.roof(r, z1, z1 - deck, 0.4, 'roof', 0.12, lip)
  }
  /** A stone band standing out from a wall. */
  const band = (w: Wall, s0: number, s1: number, z0: number, z1: number, d = 0.1) => { w.block(S, s0, s1, up(z0), up(z1), 0, d, true) }

  // ---- The auditorium, its stair towers and the block at the back
  const N = 2, E = 1, W = 3, SO = 0
  mass(rect(-34.8, 0.8, -15.8, 5.2), 0, up(19.9), [SO, N, W])
  mass(rect(-3.34, 3.54, 5.2, 8.7), 0, up(19.6), [N])
  const t1 = rect(3.54, 7.38, 5, 14.57), t2 = rect(-9.37, -3.34, 5, 15.23)
  mass(t1, 0, up(20.2), [E, N, W]); mass(t2, 0, up(19.8), [E, N, W])
  mass(rect(-33, -20.5, 5, 8.3), 0, up(6.1), [E, N, W], 0.4)
  for (const [r, zs] of [[t1, [[15.37, 16], [18.6, 18.85]]], [t2, [[15, 15.8], [18.4, 18.65], [4.3, 4.85]]]] as [XY[], number[][]][]) {
    const [, e, n, w] = k.ring(r)
    for (const [z0, z1] of zs) k.parts[S].loft([[0, z0], [0.1, z0], [0.1, z1], [0, z1]].map(([o, z]) => k.inset(r, -o).map(([x, y]) => [x, y, up(z)] as V3)))
    if (r !== t2) continue
    // Tall stair windows with a pale panel half way, and one window over the band.
    for (const [wall, s, half] of [[n, -3.34 + 6.35, 0.93], [e, 7.45, 1.02], [w, 4.2, 0.93]] as [Wall, number, number][]) {
      wall.rect('window', s - half, s + half, up(5), up(15), 0.05)
      wall.rect('window', s - half + 0.1, s + half - 0.1, up(16.2), up(18), 0.05)
      wall.rect(S, s - half + 0.12, s + half - 0.12, up(9.8), up(11), 0.09)
      if (detail) {
        for (const o of [-1 / 3, 1 / 3]) for (const [z0, z1] of [[5, 9.6], [11.2, 15], [16.2, 18]]) wall.rect('maroon', s + o * half - 0.04, s + o * half + 0.04, up(z0), up(z1), 0.08)
        for (const z of [6.5, 8, 12.5, 13.8, 17.1]) wall.rect('maroon', s - half, s + half, up(z) - 0.04, up(z) + 0.04, 0.08)
        for (const z of [9.7, 11.1]) wall.rect('black', s - half, s + half, up(z) - 0.1, up(z) + 0.1, 0.08)
        if (wall === n) k.parts.black.quad(wall.p(s, up(10), 0.11), wall.p(s + 0.27, up(10.4), 0.11), wall.p(s, up(10.8), 0.11), wall.p(s - 0.27, up(10.4), 0.11))
      }
    }
  }

  // ---- The offices along the pavement
  {
    const r = rect(-13.8, 3.7, 9, 20.3), top = 4.3, walls = k.ring(r), FLOOR = 0.45
    const [, e, n, w] = walls
    const nIn = (x: number) => 3.7 - x
    if (detail) {
      // The corner porch: open to the pavement and, over a sill, to the east.
      const P = 2.2
      n.rect(B, 0, nIn(2.3), 0, up(3.2)); n.rect(B, nIn(0.2), n.L, 0, up(3.2)); n.rect(B, nIn(2.3), nIn(0.2), up(2.4), up(3.2)); n.rect(B, nIn(2.3), nIn(0.2), 0, up(FLOOR))
      e.rect(B, 0, e.L - 3.1, 0, up(3.2)); e.rect(B, e.L - 1.3, e.L, 0, up(3.2)); e.rect(B, e.L - 3.1, e.L - 1.3, 0, up(1.05)); e.rect(B, e.L - 3.1, e.L - 1.3, up(2.6), up(3.2))
      n.rect(B, nIn(2.4), nIn(0.2), up(FLOOR), up(3.2), -P); n.cross(B, nIn(0.2), up(FLOOR), up(3.2), -P, 0, false); n.cross(B, nIn(2.3), up(FLOOR), up(3.2), -0.5, 0, true)
      n.level(S, 0, nIn(0.2), up(FLOOR), -P, 0); n.rect('window', nIn(2.2), nIn(0.4), up(FLOOR), up(2.5), -P + 0.05)
      e.rect('window', e.L - 3.1, e.L - 1.3, up(1.05), up(2.6), -0.3); e.cross(B, e.L - 3.1, up(1.05), up(2.6), -0.3, 0, true); e.cross(B, e.L - 1.3, up(1.05), up(2.6), -0.3, 0, false); e.level(B, e.L - 3.1, e.L - 1.3, up(2.6), -0.3, 0, false)
      e.block(S, e.L - 3.2, e.L - 1.2, up(0.93), up(1.05), -0.3, 0.1, true)
      // Steps down to the pavement between two brick cheeks.
      for (let i = 0; i < 4; i++) n.block(S, nIn(2.3), nIn(0.2), 0, up(FLOOR - 0.17 * (i + 1)), i * 0.32, (i + 1) * 0.32)
      for (const s of [nIn(2.95), nIn(0.1)]) { n.block(B, s, s + 0.6, 0, up(FLOOR + 0.05), 0, 1.5); n.block(S, s - 0.05, s + 0.65, up(FLOOR + 0.05), up(FLOOR + 0.2), 0, 1.55, true) }
      for (const [c, h] of [[1.25, 0.95], [nIn(-0.4), 0.45], [nIn(-1.45), 0.45], [nIn(-4.5), 0.45]]) n.rect(S, c - h, c + h, up(3), up(3.2), 0.08)
    } else { for (const wl of [e, n]) wl.rect(B, 0, wl.L, 0, up(3.2)); n.rect('window', nIn(2.3), nIn(0.2), up(FLOOR), up(2.4), 0.05); e.rect('window', e.L - 3.1, e.L - 1.3, up(1.05), up(2.6), 0.05) }
    w.rect(B, 0, w.L, 0, up(3.2))
    k.course(r, [[0, up(3.2)], [0.12, up(3.2)], [0.12, up(3.75)], [0.2, up(3.8)], [0.2, up(top)]], S)
    k.lid(k.inset(r, -0.2), up(top), 'roof')
    for (const x of [-3, -6.2, -9.2, -12]) { n.rect('window', nIn(x) - 0.9, nIn(x) + 0.9, up(0.95), up(2.4), 0.05); if (detail) n.block(S, nIn(x) - 1, nIn(x) + 1, up(0.8), up(0.95), 0, 0.12, true) }
    for (const s of [3.6, 6.2]) { e.rect('window', s - 0.55, s + 0.55, up(1.1), up(2.6), 0.05); if (detail) e.block(S, s - 0.65, s + 0.65, up(0.95), up(1.1), 0, 0.12, true) }
  }

  // ---- The cinema wing
  const CX = 12.75, CN = -23.4, CSO = -37.95, CTOP = up(11.7)
  {
    // Behind the front's parapet a metal roof climbs to the flat one.
    const RX = 3, RZ = up(14.7), flat = rect(-34.8, RX, CSO, -15.8), eave = 11.2
    k.ring(flat).forEach((w, i) => { if (i !== N) w.rect(B, 0, w.L, i === E ? up(13) : 0, RZ - 0.1) })
    k.roof(flat, RZ, RZ - 0.5, 0.35, 'roof', 0.1, S)
    const y1 = YS, z0 = up(11.1)
    k.parts.roof.quad([eave, CSO + 0.3, z0], [eave, y1, z0], [RX, y1, RZ - 0.15], [RX, CSO + 0.3, RZ - 0.15])
    k.parts[S].tri([eave, CSO + 0.3, z0], [RX, CSO + 0.3, RZ - 0.15], [RX, CSO + 0.3, z0])
    if (detail) for (let y = CSO + 1.5; y < y1 - 0.5; y += 1.6) k.parts[S].quad([eave, y, z0 + 0.06], [eave, y + 0.12, z0 + 0.06], [RX, y + 0.12, RZ - 0.09], [RX, y, RZ - 0.09])
    k.wall([RX, CSO], [CX, CSO]).rect(B, 0, CX - RX, 0, CTOP)
    // The recess beside the old front, then the wing's own face.
    const REC = 10.6, link = k.wall([REC, CN], [REC, YS]), ret = k.wall([CX, CN], [REC, CN]), f = k.wall([CX, CSO], [CX, CN])
    link.rect(B, 0, link.L, 0, CTOP); ret.rect(B, 0, ret.L, 0, CTOP)
    link.rect('maroon', 0.3, 2.1, up(0), up(2.5), 0.05); if (detail) link.rect('window', 0.5, 1.9, up(0.3), up(2.1), 0.08)
    for (const [w, a, b] of [[f, 0, f.L], [ret, 0, ret.L], [link, 0, link.L]] as [Wall, number, number][]) {
      band(w, a, b, 9.6, 10.75, 0.12); band(w, a, b, 10.75, 10.95, 0.22)
      w.level(S, a, b, CTOP, -0.5, 0); w.behind(B, a, b, up(11), CTOP, -0.5)
    }
    const at = (y: number) => y - CSO
    // Three tall windows, then the bay with the sign over the way in.
    const wins = [-35.6, -32.2, -29.3].map((y) => at(y)), holes: Hole[] = wins.map((s) => ({ s, w: 1.9, z0: up(1.8), z1: up(8.6), depth: 0.3, sheet: 'window' }))
    const door: Hole = { s: at(-26.1), w: 2.7, z0: 0, z1: up(2.7), depth: 1.6, sheet: 'maroon' }
    if (detail) f.face(0, f.L, 0, CTOP, [...holes, door])
    else { f.rect(B, 0, f.L, 0, CTOP); for (const h of [...holes]) f.rect('window', h.s - h.w / 2, h.s + h.w / 2, h.z0, h.z1, 0.05); f.rect('maroon', at(-27.45), at(-24.75), 0, up(2.7), 0.05) }
    for (const y of [-37.4, -33.9, -30.75, -27.95, -23.95]) {
      const s = at(y), h = y === -23.95 ? 0.55 : 0.42
      f.block(B, s - h, s + h, 0, up(8.95), 0, 0.3); f.block(S, s - h - 0.06, s + h + 0.06, up(8.95), up(9.6), 0, 0.38, true)
    }
    if (detail) {
      f.rect('window', at(-27.3), at(-24.9), up(0.2), up(2.3), -1.55)
      band(f, at(-27.5), at(-24.5), 2.7, 3.5, 0.06); band(f, at(-27.5), at(-24.5), 8.5, 8.7, 0.1)
      for (const s of wins) {
        f.block(S, s - 1, s + 1, up(8.6), up(8.78), 0, 0.12, true)
        for (const o of [-0.45, 0, 0.45]) f.rect('maroon', s + o - 0.035, s + o + 0.035, up(1.8), up(8.6), -0.26)
        for (const z of [3.2, 4.6, 6, 7.4]) f.rect('maroon', s - 0.95, s + 0.95, up(z) - 0.035, up(z) + 0.035, -0.25)
      }
      // Plant on the flat roof.
      for (const [x0, x1, y0, y1, h] of [[-19.5, -9.5, -28.5, -25.3, 2], [-7.8, 1.8, -28, -25.2, 2], [-14, -5.5, -35, -32.5, 1.6], [-31.5, -29.3, -31.8, -26, 1.6], [-25.8, -23.6, -31.8, -26, 1.6]]) k.box(rect(x0, x1, y0, y1), RZ - 0.5, RZ - 0.5 + h, S, 'roof')
    }
  }

  // ---- The blade sign: two faces, north and south, with a rounded nose
  {
    const x0 = 12.85, x1 = 13.68, y = -25.9, T = 0.17
    k.box(rect(x0, x1, y - T, y + T), up(4.05), up(7.7), 'black', 'black')
    for (const [z0, z1] of [[7.62, 8.3], [3.5, 4.12]]) {
      const r: XY[] = [[12.75, y - T - 0.09], [x1 + 0.1, y - T - 0.09], [x1 + 0.28, y], [x1 + 0.1, y + T + 0.09], [12.75, y + T + 0.09]]
      k.box(r, up(z0), up(z1), 'black', 'black', true)
      if (detail) for (const z of [z0 + 0.06, z1 - 0.12]) k.parts[S].loft([z, z + 0.05].map((q) => k.inset(r, -0.025).map(([a, b]) => [a, b, up(q)] as V3)))
    }
    for (const side of [1, -1]) {
      const w = side > 0 ? k.wall([x1, y + T], [x0, y + T]) : k.wall([x0, y - T], [x1, y - T]), c = w.L / 2
      ;[...'CAROLINA'].forEach((ch, i) => {
        const h = detail ? 0.36 : 0.41, z = up(7.36 - i * 0.415)
        letters(w, 'red', NEON[ch], h * (detail ? 0.24 : 0.26), ([u, v]) => [c + u * h * 1.12, z + v * h], 0, 0.05, true)
      })
      for (const s of [0.1, w.L - 0.1]) w.rect(detail ? 'blue' : 'mint', s - 0.05, s + 0.05, up(4.14), up(7.6), 0.03)
      if (detail) for (const s of [0.025, w.L - 0.025]) w.rect('board', s - 0.02, s + 0.02, up(4.14), up(7.6), 0.03)
      // The scalloped crown, and the same shape upside down at the foot.
      const crown: Pt[] = [[-0.33, 0], [-0.33, 0.13], [-0.21, 0.19], [-0.12, 0.33], [0, 0.38], [0.12, 0.33], [0.21, 0.19], [0.33, 0.13], [0.33, 0]]
      for (const [z, v] of [[8.3, 1], [3.5, -1]]) {
        const pts = crown.map(([a, b]) => [c + a, up(z + v * b)] as Pt)
        for (let i = 1; i < pts.length - 1; i++) {
          const [a, b] = v > 0 ? [pts[i + 1], pts[i]] : [pts[i], pts[i + 1]]
          k.parts.black.tri(w.p(pts[0][0], pts[0][1], 0), w.p(a[0], a[1], 0), w.p(b[0], b[1], 0))
        }
        if (side > 0) for (let i = 0; i < pts.length - 1; i++) {
          const [a, b] = v > 0 ? [pts[i + 1], pts[i]] : [pts[i], pts[i + 1]]
          k.parts.black.quad(w.p(...a, 0), w.p(...a, -2 * T), w.p(...b, -2 * T), w.p(...b, 0))
        }
        if (detail) {
          letters(w, 'blue', [pts.map(([a, b]) => [c + (a - c) * 0.84, up(z) + (b - up(z)) * 0.84] as Pt)], 0.05, (p) => p, 0, 0.03, true)
          letters(w, 'board', [pts.map(([a, b]) => [c + (a - c) * 0.96, up(z) + (b - up(z)) * 0.96] as Pt)], 0.025, (p) => p, 0, 0.03, true)
          // The red coil: a ring at the tip on a stem with two curled arms.
          const coil: Pt[][] = [[[0, 0.17], [-0.045, 0.21], [0, 0.255], [0.045, 0.21], [0, 0.17]], [[0, 0.17], [0, 0.05], [-0.08, 0.035], [-0.12, 0.08], [-0.08, 0.11]], [[0, 0.05], [0.08, 0.035], [0.12, 0.08], [0.08, 0.11]]]
          letters(w, 'red', coil.map((p) => p.map(([a, b]) => [c + a, up(z + v * b)] as Pt)), 0.032, (p) => p, 0, 0.03, true)
        }
      }
      if (detail) {
        letters(w, 'board', THE, 0.028, ([a, b]) => [c + (a - 1080) / 640, up(7.96) - (b - 0.16 * (a - 1080) - 525) / 640], 0.09, 0.12, true)
        letters(w, 'blue', CINEMAS, 0.026, ([a, b]) => [c + (a - 650) / 760, up(3.81) - (b - 1020) / 760], 0.09, 0.12, true)
      }
    }
  }

  // ---- The front of 1926: s runs north along it, C is its middle
  const f = k.wall([X, YS], [X, YN]), IN = -0.35
  const BAYS = [-5.17, 0, 5.17].map((o) => C + o), PIL = [-7.75, -2.58, 2.58, 7.75].map((o) => C + o)
  const c0 = C - 8.6, c1 = C + 8.6
  /** The side bays' strips, set back between their piers. */
  const STRIP = [3.55, L - 3.55]
  const Z0 = up(3.7)
  // Ground floor: three pairs of doors under the canopy, a shop window each side.
  const doors: Hole[] = BAYS.map((s) => ({ s, w: 2.1, z0: 0, z1: up(3), depth: 0.7, sheet: 'maroon' }))
  const shops: Hole[] = STRIP.map((s) => ({ s, w: 3, z0: up(0.1), z1: up(2.9), depth: 0.35, sheet: 'window' }))
  if (detail) f.face(0, L, 0, Z0, [...doors, ...shops])
  else { f.rect(B, 0, L, 0, Z0); for (const h of [...doors, ...shops]) f.rect(h.sheet, h.s - h.w / 2, h.s + h.w / 2, Math.max(h.z0, G), h.z1, 0.05) }
  if (detail) {
    for (const s of BAYS) for (const o of [-0.5, 0.5]) { f.rect('window', s + o - 0.36, s + o + 0.36, up(0.35), up(2.05), -0.65); f.rect('window', s + o - 0.42, s + o + 0.42, up(2.3), up(2.85), -0.65) }
    for (const s of STRIP) for (const o of [-1.47, -0.5, 0.5, 1.47]) f.rect('maroon', s + o - 0.06, s + o + 0.06, up(0.1), up(2.9), -0.3)
  }
  // Awnings over the shop windows.
  if (detail) for (const s of STRIP) {
    const [a, b] = [s - 1.9, s + 1.9], [p, q, r, t] = [f.p(a, up(2.85), 1.35), f.p(b, up(2.85), 1.35), f.p(b, up(3.5), 0.02), f.p(a, up(3.5), 0.02)]
    k.parts.maroon.quad(p, q, r, t); k.parts.maroon.quad(t, r, q, p)
    f.rect('maroon', a, b, up(2.62), up(2.85), 1.35)
    k.parts.maroon.tri(f.p(a, up(2.85), 0), p, t); k.parts.maroon.tri(q, f.p(b, up(2.85), 0), r)
  }
  // The sill band, the piers, and the wall of the three great bays behind them.
  const n = k.wall([X, YN], [7.38, YN])
  for (const w of [f, n]) { w.block(S, w === f ? -0.25 : -0.25, w === f ? L + 0.25 : w.L, Z0, up(4.15), 0, 0.28, true) }
  f.cross(S, -0.25, Z0, up(4.15), -1.4, 0.28, false)
  const SB = -0.18, piers: [number, number][] = [[0, 2.2], [4.9, c0], [c1, L - 4.9], [L - 2.2, L]]
  for (const [a, b] of piers) f.rect(B, a, b, up(4.15), WALL)
  for (const s of STRIP) {
    const [a, b] = [s - 1.35, s + 1.35]
    const rows: [number, number][] = [[5, 7.8], [9.6, 11.6], [13.4, 14.85]]
    f.rect(B, a, b, up(4.15), WALL, SB); f.cross(B, a, up(4.15), WALL, SB, 0, true); f.cross(B, b, up(4.15), WALL, SB, 0, false)
    f.block(S, s - 1, s + 1, up(4.45), up(15.25), SB, SB + 0.06)
    f.rect(B, s - 0.6, s + 0.6, up(4.9), up(14.95), SB + 0.08)
    for (const [z0, z1] of rows) {
      f.rect('window', s - 0.48, s + 0.48, up(z0), up(z1), SB + 0.12)
      if (detail) {
        f.block(S, s - 0.6, s + 0.6, up(z0) - 0.14, up(z0), SB, SB + 0.2, true)
        f.rect(S, s - 0.48, s + 0.48, up((z0 + z1) / 2) - 0.04, up((z0 + z1) / 2) + 0.04, SB + 0.15)
        for (const o of [-0.17, 0.17]) f.rect(S, s + o - 0.02, s + o + 0.02, up(z0), up(z1), SB + 0.15)
      }
    }
    if (detail) for (const z of [8.7, 12.45]) k.parts[S].quad(f.p(s, up(z - 0.24), SB + 0.12), f.p(s + 0.13, up(z), SB + 0.12), f.p(s, up(z + 0.24), SB + 0.12), f.p(s - 0.13, up(z), SB + 0.12))
  }
  f.level(S, c0, c1, WALL, IN, 0, false); for (const s of STRIP) f.level(S, s - 1.35, s + 1.35, WALL, SB, 0, false)
  f.rect(B, c0, c1, up(4.15), WALL, IN); f.cross(B, c0, up(4.15), WALL, IN, 0, true); f.cross(B, c1, up(4.15), WALL, IN, 0, false)
  for (const s of BAYS) {
    // Stone surround, entablature, and the arch over it.
    const H = 1.86, n8 = detail ? 14 : 8
    f.rect(S, s - H, s + H, up(4.15), up(11), IN + 0.1)
    f.rect('window', s - 1.1, s + 1.1, up(4.9), up(9.8), IN + 0.14)
    f.block(S, s - H, s + H, up(10.85), up(11.2), IN, IN + 0.42, true)
    const arc = (r: number, i: number): Pt => [s + r * Math.cos((Math.PI * i) / n8), up(11.2) + r * Math.sin((Math.PI * i) / n8)]
    for (let i = 0; i < n8; i++) {
      const [a, b, p, q] = [arc(1.8, i), arc(1.8, i + 1), arc(1.25, i), arc(1.25, i + 1)], D = IN + 0.22
      k.parts[S].quad(f.p(...a, D), f.p(...b, D), f.p(...q, D), f.p(...p, D))
      k.parts[S].quad(f.p(...a, IN), f.p(...b, IN), f.p(...b, D), f.p(...a, D))
      k.parts[detail ? 'shade' : S].tri(f.p(s, up(11.2), IN + 0.08), f.p(...p, IN + 0.08), f.p(...q, IN + 0.08))
      if (detail) k.parts[S].quad(f.p(...q, IN + 0.08), f.p(...p, IN + 0.08), f.p(...p, D), f.p(...q, D))
    }
    f.rect(S, s - 0.9, s + 0.9, up(13.45), up(15.2), IN + 0.08); f.rect('window', s - 0.52, s + 0.52, up(13.85), up(14.95), IN + 0.12)
    if (detail) {
      for (const e of [-1.45, 1.45]) { f.block(S, s + e - 0.36, s + e + 0.36, up(4.15), up(9.75), IN + 0.1, IN + 0.24); f.block(S, s + e - 0.42, s + e + 0.42, up(9.75), up(10.05), IN + 0.1, IN + 0.34, true) }
      f.block(S, s - 1.1, s + 1.1, up(9.85), up(10.05), IN + 0.1, IN + 0.26, true)
      for (let i = 1; i < 6; i++) f.rect(S, s - 1.1 + i * 0.3667 - 0.022, s - 1.1 + i * 0.3667 + 0.022, up(4.9), up(9.8), IN + 0.17)
      for (const z of [5.55, 6.2, 6.8, 7.4, 8, 8.6, 9.2]) f.rect(S, s - 1.1, s + 1.1, up(z) - (z === 7.4 ? 0.05 : 0.022), up(z) + (z === 7.4 ? 0.05 : 0.022), IN + 0.18)
      // The basket of fruit in each arch: an urn between two swags of beads.
      const relief: [number, number, number][] = [[0, 0.62, 0.2], [0, 0.28, 0.15], [0, 0.95, 0.13]]
      for (const m of [-1, 1]) relief.push([m * 0.36, 0.55, 0.16], [m * 0.62, 0.34, 0.18], [m * 0.88, 0.16, 0.14], [m * 0.32, 0.18, 0.12], [m * 0.52, 0.8, 0.16], [m * 0.8, 0.5, 0.13], [m * 0.3, 0.92, 0.1])
      for (const [u, v, r] of relief) {
        const ring = Array.from({ length: 6 }, (_, i) => f.p(s + u + r * Math.cos((i * Math.PI) / 3), up(11.2 + v) + r * Math.sin((i * Math.PI) / 3), IN + 0.08)), tip = f.p(s + u, up(11.2 + v), IN + 0.2)
        for (let i = 0; i < 6; i++) k.parts[S].tri(ring[i], ring[(i + 1) % 6], tip)
      }
      for (const o of [-0.17, 0.17]) f.rect(S, s + o - 0.02, s + o + 0.02, up(13.85), up(14.95), IN + 0.15)
      for (const z of [14.2, 14.6]) f.rect(S, s - 0.52, s + 0.52, up(z) - 0.02, up(z) + 0.02, IN + 0.15)
    }
  }
  // The four Corinthian pilasters.
  for (const s of PIL) {
    f.block(S, s - 0.92, s + 0.92, up(4.15), up(4.65), IN, 0.2)
    f.block(S, s - 0.75, s + 0.75, up(4.65), up(14.1), IN, 0.08)
    if (detail) {
      f.block(S, s - 0.84, s + 0.84, up(4.65), up(4.9), 0, 0.15)
      for (let i = 0; i < 6; i++) f.rect('shade', s - 0.6 + i * 0.24 - 0.045, s - 0.6 + i * 0.24 + 0.045, up(5.1), up(13.95), 0.1)
      f.block(S, s - 0.78, s + 0.78, up(14.1), up(14.2), IN, 0.13, true)
      // Two rows of leaves, then the volutes under the abacus.
      for (const [z0, z1, h, us] of [[14.2, 14.62, 0.2, [-0.52, -0.17, 0.17, 0.52]], [14.55, 15, 0.2, [-0.36, 0, 0.36]]] as [number, number, number, number[]][]) for (const u of us) {
        const [a, b, t] = [f.p(s + u - h, up(z0), 0.1), f.p(s + u + h, up(z0), 0.1), f.p(s + u, up(z1), 0.3)]
        k.parts[S].tri(a, b, t); k.parts.shade.tri(f.p(s + u - h, up(z0), 0.09), t, f.p(s + u, up(z1), 0.08)); k.parts.shade.tri(t, f.p(s + u + h, up(z0), 0.09), f.p(s + u, up(z1), 0.08))
      }
      f.block(S, s - 0.7, s + 0.7, up(14.2), up(15.25), IN, 0.08)
      for (const m of [-1, 1]) f.block(S, s + m * 0.68 - 0.2, s + m * 0.68 + 0.2, up(14.9), up(15.25), IN, 0.26, true)
      f.block(S, s - 0.92, s + 0.92, up(15.25), up(15.4), IN, 0.24, true)
    } else {
      const [z0, z1] = [up(14.1), up(15.4)], lo = 0.75, hi = 0.95
      k.parts[S].quad(f.p(s - lo, z0, 0.08), f.p(s + lo, z0, 0.08), f.p(s + hi, z1, 0.25), f.p(s - hi, z1, 0.25))
      for (const m of [-1, 1]) { const q: [V3, V3, V3, V3] = [f.p(s + m * lo, z0, 0.08), f.p(s + m * lo, z0, IN), f.p(s + m * hi, z1, IN), f.p(s + m * hi, z1, 0.25)]; if (m > 0) k.parts[S].quad(...q); else k.parts[S].quad(q[3], q[2], q[1], q[0]) }
    }
  }
  // Fascia over the brick piers, and a base course under them.
  for (const [a, b] of piers) { f.block(S, a, b, up(14.85), WALL, 0, 0.1, true); if (detail) f.block(S, a, b, up(4.15), up(4.65), 0, 0.1) }

  // ---- North return of the front block
  n.rect(B, 0, n.L, 0, WALL)
  n.block(S, 0, n.L, up(14.85), WALL, 0, 0.1, true)
  for (const [z0, z1] of [[5, 7], [9.6, 11.6], [13.1, 14.75], [16.35, 17.1]]) {
    n.rect('window', 1.55, 2.5, up(z0), up(z1), 0.05)
    if (detail) { n.block(S, 1.45, 2.6, up(z0) - 0.15, up(z0), 0, 0.12, true); n.rect(S, 1.55, 2.5, up((z0 + z1) / 2) - 0.035, up((z0 + z1) / 2) + 0.035, 0.08); n.rect(S, 2, 2.05, up(z0), up(z1), 0.08) }
  }
  if (detail) { n.block(S, 0.45, 0.65, 0, up(17.2), 0, 0.2); n.block(S, 0.3, 0.8, up(17.2), up(17.6), 0, 0.35, true) }

  // ---- Entablature, cornice and attic, round the front block
  const so = k.wall([0.8, YS], [X, YS]), run: [Wall, number, number, string][] = [[so, 0, so.L, S], [f, 0, L, S], [n, 0, n.L, B]]
  /** Mitred courses along the south side, the front and the north return. */
  const course = (steps: [number, number][], mat = S) => {
    const ring = (o: number, z: number): V3[] => [[0.8, YS - o, z], [X + o, YS - o, z], [X + o, YN + o, z], [7.38, YN + o, z]]
    for (let i = 0; i < steps.length - 1; i++) {
      const a = ring(steps[i][0], up(steps[i][1])), b = ring(steps[i + 1][0], up(steps[i + 1][1]))
      for (let j = 0; j < 3; j++) k.parts[mat].quad(a[j], a[j + 1], b[j + 1], b[j])
    }
  }
  so.rect(B, 0, so.L, up(11), WALL)
  for (const [w, a, b, m] of run) { w.rect(S, a, b, WALL, up(16)); w.rect(m, a, b, up(16), up(17.3)) }
  course([[0, 15.95], [0.14, 16], [0.14, 16.12], [0, 16.14]])
  course(detail ? [[0, 17.2], [0.12, 17.25], [0.12, 17.32], [0.2, 17.32], [0.2, 17.58], [0.3, 17.62], [0.3, 17.98], [0.85, 17.98], [0.85, 18.15], [0.95, 18.35], [0, 18.5]] : [[0, 17.2], [0.25, 17.4], [0.25, 17.85], [0.85, 17.98], [0.95, 18.35], [0, 18.5]])
  const bracket = (w: Wall, s: number, h: number) => { w.block(S, s - h, s + h, up(17.72), up(17.98), 0.3, 0.76, true) }
  if (detail) {
    for (let i = 0; i <= 37; i++) bracket(f, 0.1 + (i * (L - 0.2)) / 37, 0.13)
    for (let i = 1; i <= 5; i++) bracket(n, i * 0.86, 0.13)
    // Dentils as dark gaps in their band, which costs a quarter of real blocks.
    for (let i = 0; i < 105; i++) f.rect('shade', 0.08 + i * 0.3, 0.2 + i * 0.3, up(17.34), up(17.56), 0.215)
    for (let i = 0; i < 15; i++) n.rect('shade', 0.08 + i * 0.3, 0.2 + i * 0.3, up(17.34), up(17.56), 0.215)
    for (const [ch, s] of INSCRIPTION) letters(f, 'shade', FRIEZE[ch], 0.085, ([u, v]) => [s + u * 0.5, up(16.42) + v * 0.5], 0, 0.02, true)
    // Roundels and leafy panels at the frieze's ends.
    for (const s of [1.2, 6, L - 6, L - 1.2]) {
      const ring = (r: number, d: number) => Array.from({ length: 10 }, (_, i) => f.p(s + r * Math.cos((i * Math.PI) / 5), up(16.68) + r * Math.sin((i * Math.PI) / 5), d))
      const a = ring(0.34, 0.01), b = ring(0.22, 0.06), c = f.p(s, up(16.68), 0.02)
      for (let i = 0; i < 10; i++) { const j = (i + 1) % 10; k.parts.shade.quad(a[i], a[j], b[j], b[i]); k.parts[S].tri(b[i], b[j], c) }
    }
    for (const s of STRIP) { f.rect('shade', s - 1.3, s + 1.3, up(16.38), up(16.98), 0.02); for (let i = 0; i < 6; i++) { const u = s - 1.05 + i * 0.42; k.parts[S].quad(f.p(u, up(16.44), 0.04), f.p(u + 0.17, up(16.68), 0.04), f.p(u, up(16.92), 0.04), f.p(u - 0.17, up(16.68), 0.04)) } }
  }
  const attic: XY[] = [[0.8, YS + 0.1], [X - 0.15, YS + 0.1], [X - 0.15, YN - 0.1], [0.8, YN - 0.1]]
  k.ring(attic).forEach((w, i) => w.rect(B, 0, w.L, i === 3 ? up(19) : up(18.4), ATTIC - 0.12))
  // The block's back, where it stands clear of the auditorium and the cinema roof.
  k.wall([0.8, -15.8], [0.8, YS + 0.1]).rect(B, 0, YS * -1 - 15.9, up(14), up(19))
  k.wall([3.54, YN - 0.1], [0.8, YN - 0.1]).rect(B, 0, 2.74, up(4), up(18.4)); k.wall([0.8, YN - 0.1], [0.8, 8.7]).rect(B, 0, YN - 8.8, up(4), up(19))
  k.roof(attic, ATTIC, ATTIC - 0.7, 0.4, 'roof', 0.12, S)
  k.ring(attic).slice(0, 3).forEach((w) => w.block(S, 0, w.L, up(18.85), up(19.08), 0, 0.06, true))

  // ---- The white penthouse behind the attic
  const ph = rect(3.2, 9.7, -18, 7.6), roofZ = up(22.4)
  k.ring(ph).forEach((w) => w.rect(S, 0, w.L, ATTIC - 0.7, up(22.05)))
  k.course(ph, [[0, up(22.05)], [0.4, up(22.2)], [0.4, roofZ]], S); k.lid(k.inset(ph, -0.4), roofZ, 'roof')
  const pf = k.wall([9.7, -18], [9.7, 7.6])
  for (const [o, h] of [[-10, 0.4], [-5, 0.85], [0, 0.85], [5, 0.85], [10, 0.4]]) {
    const s = MID + 18 + o
    pf.rect('window', s - h, s + h, up(20.45), up(21.6), 0.05)
    if (detail) { if (h > 0.5) pf.rect(S, s - 0.07, s + 0.07, up(20.45), up(21.6), 0.08); pf.rect(S, s - h, s + h, up(21), up(21.06), 0.08) }
  }
  if (detail) for (const [x0, x1, y0, y1, h] of [[-15, -9.8, -8, -6, 1.2], [-1.4, 1, -1.8, -1, 1.8], [-1.4, 1, -9, -7.4, 1.2]]) k.box(rect(x0, x1, y0, y1), up(19.2), up(19.2 + h), S, 'roof')

  // ---- The canopy, its bulbs, stays and floodlights
  {
    const half = 8.5, OUT = 2.45, a = C - half, b = C + half
    const lip = (o: number, z: number): V3[] => [f.p(a - o, up(z), 0), f.p(a - o, up(z), OUT + o), f.p(b + o, up(z), OUT + o), f.p(b + o, up(z), 0)]
    const rows = (detail ? [[0, 2.98], [0, 3.2], [0.1, 3.26], [0.1, 3.42], [0.2, 3.48], [0.2, 3.66]] : [[0, 2.98], [0.2, 3.3], [0.2, 3.66]]).map(([o, z]) => lip(o, z))
    for (let i = 0; i < rows.length - 1; i++) for (let j = 0; j < 3; j++) k.parts.black.quad(rows[i][j], rows[i][j + 1], rows[i + 1][j + 1], rows[i + 1][j])
    k.parts.black.quad(...(lip(0, 2.98).reverse() as [V3, V3, V3, V3])); k.parts[S].quad(...(lip(0.2, 3.66) as [V3, V3, V3, V3]))
    const nb = detail ? 20 : 10, ns = detail ? 3 : 1, r = detail ? 0.075 : 0.13
    for (let i = 0; i <= nb; i++) bead(k.parts.lamp, f.p(a + ((b - a) * i) / nb, up(3.09), OUT + 0.04), r, true)
    for (const s of [a - 0.04, b + 0.04]) for (let i = 0; i < ns; i++) bead(k.parts.lamp, f.p(s, up(3.09), (OUT * (i + 0.5)) / ns), r, true)
    if (detail) for (const s of PIL) {
      const [p, q] = [f.p(s, up(5.3), 0.1), f.p(s, up(3.66), OUT - 0.5)]
      for (const [dx, dz] of [[0.04, 0], [0, 0.04]]) {
        const sh = (v: V3, m: number): V3 => [v[0], v[1] + dx * m, v[2] + dz * m], g: [V3, V3, V3, V3] = [sh(p, -1), sh(p, 1), sh(q, 1), sh(q, -1)]
        k.parts.black.quad(...g); k.parts.black.quad(g[3], g[2], g[1], g[0])
      }
      const [x, y] = f.p(s + 0.9, 0, OUT - 0.7); k.box(rect(x - 0.18, x + 0.18, y - 0.22, y + 0.22), up(3.7), up(4.1), 'black', 'black')
    }
  }

  // ---- The sign by the pavement, facing the street corner
  {
    const u: XY = [-0.348, 0.937], [cx, cy] = [26.9, 18.2], H = 2.15
    const w = k.wall([cx - u[0] * H, cy - u[1] * H], [cx + u[0] * H, cy + u[1] * H]), c = w.L / 2, D = 0.24
    /** A slab centred on the wall line, closed on every side that shows. */
    const slab = (m: string, s0: number, s1: number, z0: number, z1: number, d: number) => { w.block(m, s0, s1, up(z0), up(z1), -d, d); w.behind(m, s0, s1, up(z0), up(z1), -d) }
    // Stepped concrete base with rounded shoulders either side of the panel.
    slab(S, c - 2.6, c + 2.6, -G, -0.95, 0.35); slab(S, c - 2.32, c + 2.32, -0.95, -0.72, 0.3)
    for (const m of [-1, 1]) for (const [i, o, z] of [[1.9, 2.12, 0.42], [2.12, 2.32, 0.14]]) {
      const q = 0.15, pr: Pt[] = [[i, -0.72], [o, -0.72], [o, z - q], [o - q * 0.3, z - q * 0.3], [o - q, z], [i, z]]
      const face = (d: number) => pr.map(([a, z1]) => w.p(c + m * a, up(z1), d)), front = face(0.26), back = face(-0.26)
      k.parts[S].cap(front, m > 0); k.parts[S].cap(back, m < 0)
      for (let j = 1; j < pr.length - 1; j++) { const g: [V3, V3, V3, V3] = [front[j], back[j], back[j + 1], front[j + 1]]; if (m > 0) k.parts[S].quad(...g); else k.parts[S].quad(g[3], g[2], g[1], g[0]) }
    }
    // The black frame with clipped upper corners, and its low crest.
    const fr: Pt[] = [[-1.9, -0.8], [1.9, -0.8], [1.9, 0.62], [1.83, 0.76], [1.68, 0.83], [-1.68, 0.83], [-1.83, 0.76], [-1.9, 0.62]]
    const front = fr.map(([a, z]) => w.p(c + a, up(z), D)), back = fr.map(([a, z]) => w.p(c + a, up(z), -D))
    k.parts.black.cap(front, true); k.parts.black.cap(back, false)
    for (let j = 1; j < fr.length; j++) { const i = (j + 1) % fr.length; k.parts.black.quad(front[j], back[j], back[i], front[i]) }
    slab('black', c - 1.2, c + 1.2, 0.83, 0.98, 0.16)
    const dome = Array.from({ length: 9 }, (_, i): Pt => [0.36 * Math.cos((i * Math.PI) / 8), 0.9 + 0.32 * Math.sin((i * Math.PI) / 8)])
    const df = dome.map(([a, z]) => w.p(c + a, up(z), 0.2)), db = dome.map(([a, z]) => w.p(c + a, up(z), -0.2))
    k.parts.black.cap(df, true); k.parts.black.cap(db, false)
    for (let j = 0; j < 8; j++) k.parts.black.quad(df[j], db[j], db[j + 1], df[j + 1])
    // The name on mint, over the blank board for the week's shows.
    w.rect('mint', c - 1.75, c + 1.75, up(0.2), up(0.7), D + 0.02); w.rect(board, c - 1.75, c + 1.75, up(-0.67), up(0.2), D + 0.02)
    const name = 'THE CAROLINA THEATRE', h = 0.225, wide = 2.5 / wordWidth(name, MARQUEE, h)
    letters(w, 'black', word(name, MARQUEE, c - 1.05, up(0.345), h, wide), 0.044, (p) => p, D + 0.02, D + 0.04, true)
    if (detail) {
      for (const z of [-0.45, -0.24, -0.02]) w.rect('shade', c - 1.72, c + 1.72, up(z) - 0.012, up(z) + 0.012, D + 0.03)
      // The logo: the theatre's own three arches under a stepped roof.
      const l = c - 1.42, q = (a: number, b: number, z0: number, z1: number) => w.rect('black', l + a, l + b, up(z0), up(z1), D + 0.04)
      q(-0.17, 0.17, 0.55, 0.57); q(-0.19, 0.19, 0.52, 0.54); q(-0.21, 0.21, 0.485, 0.51)
      for (const o of [-0.17, -0.06, 0.06, 0.17]) q(o - (Math.abs(o) > 0.1 ? 0.03 : 0.013), o + (Math.abs(o) > 0.1 ? 0.03 : 0.013), 0.345, 0.485)
      for (const o of [-0.108, 0, 0.108]) for (const m of [-1, 1]) { const [a, b, c] = [w.p(l + o + m * 0.045, up(0.485), D + 0.04), w.p(l + o + m * 0.045, up(0.43), D + 0.04), w.p(l + o, up(0.485), D + 0.04)]; if (m < 0) k.parts.black.tri(a, b, c); else k.parts.black.tri(a, c, b) }
    }
  }
  if (!detail) {
    // Six materials: doors join the glazing, the sign's name panel the stone; the bulbs are too small to read.
    for (const [from, to] of [['maroon', 'window'], ['mint', S]]) { const [a, b] = [k.parts[from], k.parts[to]]; for (const key of ['pos', 'nrm', 'uv'] as const) b[key].push(...a[key]) }
    for (const m of ['maroon', 'mint', 'lamp']) { delete k.parts[m]; delete k.swatches[m] }
  }
  return k
}

if (import.meta.main) {
  for (const detail of [false, true]) await build(detail).write('dur-carolina-theatre', `dur-carolina-theatre${detail ? '.detail' : ''}.glb`, ...ANCHOR)
}
