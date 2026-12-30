/**
 * UNCG Auditorium (Aycock Auditorium until 2016), 408 Tate Street, University
 * of North Carolina at Greensboro. Harry Barton, 1927. Original procedural
 * geometry, CC0-1.0.
 *
 *   bun generators/gso-uncg-auditorium.ts
 *
 * Writes the low and the detail model. Frame: x toward Tate Street, y north
 * along it (bearing 3.4), metres. z = 0 in this file is the porch floor; the
 * model is written from Z0, the lowest ground under it (north side). The
 * pavement in front of the steps is 0.85 m below the porch floor.
 *
 * The model is written about a point 3 m toward the street, near the middle.
 *
 * PLAN: OSM way/339633146, checked on NC OneMap orthophotos of three flights.
 *   Its east edge is the porch's cornice; the front wall stands 2 m behind.
 * HEIGHTS (no lidar covers Greensboro; no published height was found): camera
 *   fit of two photos solved together with the outline's width, residuals
 *   mostly under 3 px, +/- 0.2: attic 14.15, cornice 13.5, porch 9.25, columns
 *   7.1 over the porch floor, so the front stands 15 m over the pavement. The
 *   fit gives a half width of 17.27, OSM 17.2.
 * FROM AERIALS: how far each roof leans between the 2012-15 and the latest
 *   orthophoto, scaled by the porch and the cornice: auditorium roof 14.5,
 *   stage house eaves 15.6 and deck 17.3, its penthouse 19.3; each +/- 1.
 * UNSEEN: the north, south and west sides. Only their cornice and string
 *   courses are drawn, which photo 1 shows turning both corners. The aerials
 *   show steps to an entrance on the south side, and photo 1 the edge of a
 *   stone bracket there; neither is clear enough to draw. That the stage
 *   end's cornice runs level with the front's is an estimate from its lean.
 * SIGN: photos of 2014-15 show AYCOCK AUDITORIUM on the frieze. The name was
 *   dropped in 2016 and no open photo shows the frieze since, so it is blank.
 * LEFT OUT: the diamond brickwork under the windows, lightning rods, the
 *   walled yard behind the stage (a separate structure).
 * COLOUR: brick and stone from photo 3, in sun; pulled lighter.
 * METAL: none; the roofs are painted or dull sheet metal.
 *
 * PHOTOS (evidence), https://commons.wikimedia.org/wiki/File:...
 *   Ptncsu12, CC BY-SA 3.0 (2014): Aycock_Auditorium_2.JPG (photo 1),
 *     Aycock_Auditorium.JPG (photo 3)
 *   Willthacheerleader18, CC BY-SA 4.0 (2015): Aycock_Auditorium_at_UNCG.JPG
 * Aerials: NC OneMap, terms: free and unrestricted use.
 * Architect: https://ncarchitects.lib.ncsu.edu/people/P000057
 */
import { Kit, type Wall, type XY } from './dur-hill-building'
import { bar } from './gso-fields-house'
import { band, round, square } from './gso-market-street-church'
import { facing, rect } from './gso-preyer-courthouse'
import { plate, turned } from './gso-woolworth'
import type { Pt } from './lettering'
import type { V3 } from './mesh'
import { PALETTE, finish } from './palette'

const Z0 = -2.25
/** Front wall, half width, back of the wide part, half width and end of the stage part. */
const XF = 27.1, W = 17.25, XM = -3.2, WS = 13.2, XB = -23.4
/** The porch: recess depth, half width of the recess, column spacing and line, frieze. */
const YR = 1.1, HR = 9.2, PITCH = 2.75, COL = 1.09, FR = 1.47
const COR = 13.5, TOP = 14.15, SOFFIT = 7.15

function build(detail: boolean) {
  const base = {
    brick: finish('oxblood-brick', 0x90605a), stone: finish('limestone', 0xe3dccd), casing: finish('pale-casing', 0xe6ebe0),
    window: { ...PALETTE.window, color: 0x6c8298 }, roof: finish('sheet-roof', 0xbcc1c2), tile: finish('green-tile', 0xa3b8a0),
  }
  const k = new Kit(detail ? { ...base, shade: finish('stone-relief', 0xc6bfaf), step: finish('marble-steps', 0xcfd0cc), iron: finish('black-iron', 0x4a4f57), lantern: finish('neon-lantern', 0xe9e2c8, 0.6) } : base, 'brick', detail)
  if (!detail) Object.assign(k.parts, { shade: k.parts.stone, step: k.parts.stone, iron: k.parts.stone, lantern: k.parts.stone })
  const P = k.parts

  /** A sash window in its pale casing, from z0 to z1; `leaves` stand side by side. */
  const sash = (w: Wall, s: number, h: number, z0: number, z1: number, leaves = 1, rail = true) => {
    const t = 0.1
    if (!detail) { w.rect('casing', s - h, s + h, z0, z1, 0.02); w.rect('window', s - h + t, s + h - t, z0 + t, z1 - t, 0.045); return }
    band(P.casing, w, square(s, h - t, z0 + t, z1 - t), square(s, h, z0, z1), 0.07, 0, true)
    w.rect('window', s - h + t, s + h - t, z0 + t, z1 - t, 0.02)
    if (leaves === 2) w.rect('casing', s - 0.07, s + 0.07, z0 + t, z1 - t, 0.06)
    else w.rect('casing', s - 0.02, s + 0.02, z0 + t, z1 - t, 0.035)
    if (rail) w.rect('casing', s - h + t, s + h - t, (z0 + z1) / 2 - 0.03, (z0 + z1) / 2 + 0.03, 0.04)
  }
  /** Tapered keystone. */
  const key = (w: Wall, s: number, z0: number, z1: number, a = 0.13, b = 0.19) => plate(P.stone, w, [[s - a, z0], [s + a, z0], [s + b, z1 - 0.08], [s + 0.1, z1], [s - 0.1, z1], [s - b, z1 - 0.08]], detail ? 0.09 : 0.05, detail ? 0 : 0.05)
  const sill = (w: Wall, s: number, h: number, z: number) => { if (detail) w.block('stone', s - h - 0.1, s + h + 0.1, z - 0.13, z, 0, 0.09, true) }
  const disc = (w: Wall, s: number, z: number, r: number, m = 'stone', d = 0.05) => plate(P[m], w, Array.from({ length: 10 }, (_, i): Pt => [s + r * Math.cos((i * Math.PI) / 5), z + r * Math.sin((i * Math.PI) / 5)]), d)

  // ---- Walls all round, with the recess of the porch left open
  const ring: XY[] = [[XF, -W], [XF, W], [XM, W], [XM, WS], [XB, WS], [XB, -WS], [XM, -WS], [XM, -W]]
  const front = facing(k, 'e', XF), back = front.out(-YR)
  for (const [a, b] of [[-W, -HR], [HR, W]]) front.rect('brick', a, b, Z0, COR - 0.5)
  front.rect('brick', -HR, HR, 8.9, COR - 0.5)
  k.ring(ring).forEach((w, i) => {
    if (i) w.rect('brick', 0, w.L, Z0, COR - 0.5)
    // The lower string course stops at the porch.
    if (i) w.block('stone', -0.09, w.L + 0.09, 8.97, 9.27, 0, 0.09, true)
  })
  for (const [a, b] of [[-W - 0.09, -9.9], [9.9, W + 0.09]]) front.block('stone', a, b, 8.97, 9.27, 0, 0.09, true)
  k.course(ring, detail ? [[0, 12.02], [0.06, 12.08], [0.14, 12.24], [0.14, 12.34], [0, 12.38]] : [[0, 12.06], [0.14, 12.12], [0, 12.36]], 'stone')
  k.course(ring, detail ? [[0, 12.92], [0.08, 12.95], [0.1, 13.08], [0.2, 13.12], [0.26, 13.22], [0.36, 13.25], [0.36, 13.44], [0.33, COR], [-0.07, COR]] : [[0, 12.95], [0.34, 13.24], [0.36, COR], [-0.07, COR]], 'stone')
  const attic = k.inset(ring, 0.07)
  k.course(attic, [[0, COR], [0, TOP - 0.12]])
  k.course(attic, [[0, TOP - 0.12], [0.06, TOP - 0.12], [0.06, TOP], [-0.35, TOP], [-0.35, 13.05]], 'stone')

  // ---- Front windows
  for (const e of [-1, 1]) {
    for (const s of [12, 13.64, 15.27]) {
      sash(front, s * e, 0.52, 4.54, 6.49); key(front, s * e, 6.52, 7.0); sill(front, s * e, 0.52, 4.54)
      sash(front, s * e, 0.52, 0.87, 3.07); key(front, s * e, 3.1, 3.55); sill(front, s * e, 0.52, 0.87)
      front.rect('stone', s * e - 0.52, s * e + 0.52, Z0, 0.74, 0.03)
    }
    // The arched stone frame high in each end.
    const s = 13.64 * e, n = detail ? 8 : 6
    plate(P.stone, front, round(s, 0.95, 9.2, 11.72, n), 0.1, 0)
    const w = front.out(0.1)
    sash(w, s, 0.62, 9.25, 10.66, 2, false)
    disc(w, s, 11.12, 0.18, 'casing', 0.04)
    if (detail) band(P.shade, w, round(s, 0.62, 10.72, 11.42, 8).slice(2), round(s, 0.7, 10.72, 11.5, 8).slice(2), 0.02, 0.02, 'line')
    key(w, s, 11.42, 11.95)
    front.block('stone', s - 1.08, s + 1.08, 9.02, 9.2, 0, 0.26, true)
    for (const b of [-0.85, 0.85]) front.block('stone', s + b - 0.13, s + b + 0.13, 8.68, 9.02, 0, 0.2, true)
  }
  // Four windows over the porch, each under a brick arch marked by disc and keystone; garlands between.
  for (const i of [-3, -1, 1, 3]) {
    const s = i * 2.76
    sash(front, s, 0.63, 9.2, 10.66, 2, false)
    disc(front, s, 11.04, 0.18); key(front, s, 11.38, 11.86)
    for (const e of [-1, 1]) front.block('stone', s + e * 0.79 - 0.16, s + e * 0.79 + 0.16, 10.44, 10.7, 0, 0.06, true)
    if (detail) band(P.shade, front, round(s, 0.63, 10.7, 11.33, 8).slice(2), round(s, 0.73, 10.7, 11.43, 8).slice(2), 0.02, 0.02, 'line')
  }
  for (const s of [-5.52, 0, 5.52]) {
    for (const e of [-1, 1]) front.block('stone', s + e * 0.65 - 0.09, s + e * 0.65 + 0.09, 10.12, 10.7, 0, 0.08, true)
    plate(P.stone, front, [[s - 0.56, 10.5], [s - 0.3, 10.3], [s, 10.22], [s + 0.3, 10.3], [s + 0.56, 10.5], [s + 0.56, 10.36], [s + 0.3, 10.14], [s, 10.06], [s - 0.3, 10.14], [s - 0.56, 10.36]], 0.08, detail ? 0 : 0.08)
  }

  // ---- Porch: the recessed wall, five pairs of doors, a window over each and one at each end
  back.rect('brick', -HR, HR, 0, SOFFIT)
  for (const e of [-1, 1]) {
    front.cross('stone', HR * e, 0, SOFFIT, -YR, 0.22, e < 0)
    front.rect('stone', Math.min(HR * e, 10 * e), Math.max(HR * e, 10 * e), Z0, SOFFIT, 0.22); front.cross('stone', 10 * e, Z0, SOFFIT, 0, 0.22, e > 0)
    sash(back, 8.3 * e, 0.42, 4.51, 6.05); sash(back, 8.3 * e, 0.42, 0.95, 3.04)
    if (detail) { sill(back, 8.3 * e, 0.42, 4.51); sill(back, 8.3 * e, 0.42, 0.95) }
  }
  for (let i = -2; i <= 2; i++) {
    const s = i * 2.79
    sash(back, s, 0.85, 4.51, 6.05, 2, false); key(back, s, 6.08, 6.52); sill(back, s, 0.85, 4.51); key(back, s, 3.08, 3.55)
    if (!detail) { back.rect('casing', s - 0.83, s + 0.83, 0, 3.04, 0.02); for (const e of [-1, 1]) back.rect('window', s + e * 0.4 - 0.24, s + e * 0.4 + 0.24, 0.4, 2.75, 0.05); continue }
    back.block('casing', s - 0.83, s + 0.83, 0, 3.04, 0, 0.05)
    for (const e of [-1, 1]) { const c = s + e * 0.4; for (const [a, b] of [[0.32, 0.95], [1.18, 2.8]]) back.rect('window', c - 0.24, c + 0.24, a, b, 0.07); back.rect('casing', c - 0.014, c + 0.014, 0.32, 2.8, 0.085); back.block('iron', s + e * 0.09 - 0.025, s + e * 0.09 + 0.025, 0.95, 1.35, 0.05, 0.13, true) }
  }
  front.level('stone', -10, 10, SOFFIT, -YR, FR, false)
  // Entablature: architrave, plain frieze with a disc at each end, dentils, cornice and a blocking course.
  const ent = rect(XF - 0.2, XF + FR, -10, 10)
  k.course(ent, detail
    ? [[-0.05, SOFFIT], [-0.05, 7.3], [0, 7.31], [0, 7.44], [0.07, 7.48], [0.07, 7.54], [-0.03, 7.56], [-0.03, 8.16], [0.06, 8.24], [0.06, 8.34], [0.16, 8.35], [0.16, 8.55], [0.24, 8.57], [0.52, 8.7], [0.55, 8.88], [0.5, 8.98], [-0.1, 9.0], [-0.1, 9.27]]
    : [[0, SOFFIT], [0.06, 7.46], [-0.03, 7.56], [-0.03, 8.2], [0.16, 8.4], [0.52, 8.66], [0.54, 8.98], [-0.1, 9.0], [-0.1, 9.27]], 'stone')
  k.lid(rect(XF - 0.3, XF + FR - 0.1, -9.9, 9.9), 9.27, 'stone')
  const frieze = front.out(FR)
  if (detail) {
    for (let i = 0; i < 80; i++) { const s = -10 + ((i + 0.5) * 20) / 80; frieze.rect('shade', s - 0.055, s + 0.055, 8.37, 8.53, 0.175) }
    for (const e of [-1, 1]) band(P.shade, frieze, Array.from({ length: 12 }, (_, i): Pt => [9.55 * e + 0.2 * Math.cos((i * Math.PI) / 6), 7.86 + 0.2 * Math.sin((i * Math.PI) / 6)]), Array.from({ length: 12 }, (_, i): Pt => [9.55 * e + 0.25 * Math.cos((i * Math.PI) / 6), 7.86 + 0.25 * Math.sin((i * Math.PI) / 6)]), -0.01, -0.01, true)
  }
  // Eight columns with leafy capitals.
  for (let i = 0; i < 8; i++) {
    const s = (i - 3.5) * PITCH, at: XY = [XF + COL, s], pad = (h: number) => rect(at[0] - h, at[0] + h, s - h, s + h)
    if (detail) {
      k.box(pad(0.5), 0, 0.14, 'stone')
      turned(P.stone, at, [[0.5, 0.14], [0.5, 0.24], [0.44, 0.3], [0.46, 0.4], [0.415, 0.46], [0.4, 2.4], [0.33, 6.38], [0.38, 6.42], [0.33, 6.48]], 14, false)
      turned(P.shade, at, [[0.35, 6.48], [0.41, 6.72], [0.35, 6.74]], 14, false)
      turned(P.stone, at, [[0.34, 6.72], [0.37, 6.85], [0.48, 6.99]], 14, false)
      k.box(pad(0.49), 6.99, SOFFIT, 'stone', 'stone', true)
    } else {
      turned(P.stone, at, [[0.52, 0], [0.42, 0.42], [0.34, 6.45], [0.5, 6.98]], 8, false)
      front.rect('stone', s - 0.5, s + 0.5, 6.95, SOFFIT, COL + 0.5); front.level('stone', s - 0.5, s + 0.5, 6.95, COL - 0.5, COL + 0.5, false)
      for (const e of [-1, 1]) front.cross('stone', s + 0.5 * e, 6.95, SOFFIT, COL - 0.5, COL + 0.5, e > 0)
    }
  }
  // Floor, steps between the outer bays, and a balustrade in those bays.
  const lip = 1.7, half = 7.35, n = detail ? 5 : 3, drop = 0.85, run = 1.8
  front.level('step', -10.05, 10.05, 0, -YR, lip)
  for (const e of [-1, 1]) {
    front.rect('stone', Math.min(half * e, 10.05 * e), Math.max(half * e, 10.05 * e), Z0, 0, lip); front.cross('stone', 10.05 * e, Z0, 0, 0, lip, e > 0)
    const [a, b] = e < 0 ? [-9.2, -7.3] : [7.3, 9.2]
    if (detail) {
      front.block('stone', a, b, 0, 0.12, COL - 0.12, COL + 0.12); front.block('stone', a, b, 0.66, 0.8, COL - 0.14, COL + 0.14, true); front.behind('stone', a, b, 0.66, 0.8, COL - 0.14)
      for (let i = 0; i < 6; i++) turned(P.stone, [XF + COL, a + 0.16 + i * 0.316], [[0.06, 0.12], [0.1, 0.3], [0.05, 0.58], [0.07, 0.66]], 6, false)
    } else { front.block('stone', a, b, 0, 0.8, COL - 0.12, COL + 0.12); front.behind('stone', a, b, 0, 0.8, COL - 0.12) }
  }
  for (let i = 0; i < n; i++) {
    const z = (-drop * i) / n, d = lip + (run * i) / (n - 1), low = i === n - 1 ? Z0 : (-drop * (i + 1)) / n
    front.rect('step', -half, half, low, z, d)
    if (i === n - 1) continue
    const d1 = lip + (run * (i + 1)) / (n - 1)
    front.level('step', -half, half, low, d, d1)
    for (const e of [-1, 1]) front.cross('step', half * e, Z0, low, d, d1, e > 0)
  }
  if (detail) {
    for (const s of [-6.3, -4.6, -2.8, -0.95, 0.95, 2.8, 4.6, 6.3]) {
      const t: V3 = [XF + 1.85, s, 0.9], f: V3 = [XF + 3.35, s, 0.18]
      bar(P.iron, t, f, 0.035); bar(P.iron, [t[0] - 0.3, s, 0.9], t, 0.035); bar(P.iron, f, [f[0] + 0.25, s, 0.18], 0.035)
      for (const [x, a, b] of [[t[0] - 0.25, 0, 0.9], [f[0] + 0.2, -drop - 0.1, 0.18]]) k.ring(rect(x - 0.03, x + 0.03, s - 0.03, s + 0.03)).forEach((w) => w.rect('iron', 0, w.L, a, b))
    }
    // Three hanging lanterns and two on the wall.
    const lamp = (x: number, s: number, z: number, r: number, h: number) => {
      turned(P.lantern, [x, s], [[r * 0.55, z], [r, z + h]], 6, false)
      turned(P.iron, [x, s], [[r * 1.15, z + h], [r * 0.7, z + h + 0.12], [0.03, z + h + 0.3]], 6)
      turned(P.iron, [x, s], [[0.02, z - 0.14], [r * 0.6, z]], 6)
      P.iron.cap(rect(x - r * 0.8, x + r * 0.8, s - r * 0.8, s + r * 0.8).map(([a, b]): V3 => [a, b, z + h]), false)
    }
    for (const s of [-5.55, 0, 5.55]) { lamp(XF, s, 5.55, 0.19, 0.4); bar(P.iron, [XF, s - 0.015, 6.7], [XF, s + 0.015, 6.7], 0.015, 0.46) }
    for (const s of [-4.15, 4.15]) { lamp(XF - YR + 0.25, s, 3.25, 0.13, 0.3); back.block('iron', s - 0.04, s + 0.04, 3.55, 3.63, 0, 0.25, true) }
  }

  // ---- Roofs: sheet metal sloping up from the parapet to a flat deck, and the stage house with its green tile skirt
  const xs = -10.7, at = (q: XY[], z: number) => q.map(([x, y]): V3 => [x, y, z])
  const outer: XY[] = [[XF - 0.42, -W + 0.42], [XF - 0.42, W - 0.42], [XM + 0.42, W - 0.42], [XM + 0.42, WS - 0.42], [xs, WS - 0.42], [xs, -WS + 0.42], [XM + 0.42, -WS + 0.42], [XM + 0.42, -W + 0.42]]
  const deck: XY[] = [[16.4, -13.6], [16.4, 13.6], [-1.1, 13.6], [-1.1, 12.0], [xs, 10.6], [xs, -10.6], [-1.1, -12.0], [-1.1, -13.6]]
  P.roof.loft([at(outer, 13.05), at(deck, 14.5)])
  k.lid(deck, 14.5, 'roof')
  k.lid(rect(XB + 0.42, xs, -WS + 0.42, WS - 0.42), 13.05, 'roof')
  if (detail) {
    // Standing seams on the front slope, as the aerials show them.
    for (let i = 1; i < 24; i++) { const y = -13.6 + (i * 27.2) / 24; bar(P.roof, [XF - 0.45, y, 13.09], [16.4, y, 14.54], 0.04, 0.05) }
  }
  k.box(rect(10.6, 15.1, -1.5, 1.2), 14.5, 15.7, 'casing'); k.box(rect(1.9, 3.2, -8.7, -7.4), 14.5, 15.3, 'casing')
  const house = rect(XB + 0.45, xs, -10.5, 10.5), top = rect(-20.9, -13.1, -7.9, 7.9)
  k.ring(house).forEach((w) => w.rect('brick', 0, w.L, 13.05, 15.45))
  k.course(house, [[0, 15.3], [0.28, 15.4], [0.3, 15.6]], 'stone')
  P.tile.loft([at(k.inset(house, -0.3), 15.6), at(top, 17.3)])
  k.roof(top, 17.3, 17.0, 0.25, 'roof', 0.05, 'stone')
  const pent = rect(-19.2, -15.0, -4.2, 4.2)
  k.ring(pent).forEach((w) => w.rect('casing', 0, w.L, 17.0, 18.3))
  const [a, b, c, d] = at(pent, 18.3), r0: V3 = [-17.1, -2.1, 19.3], r1: V3 = [-17.1, 2.1, 19.3]
  P.casing.tri(a, b, r0); P.casing.quad(b, c, r1, r0); P.casing.tri(c, d, r1); P.casing.quad(d, a, r0, r1)

  for (const p of new Set(Object.values(P))) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] -= Z0
  return k
}

if (import.meta.main) {
  const id = 'gso-uncg-auditorium'
  for (const d of [false, true]) {
    const k = build(d)
    if (!d) for (const m of ['shade', 'step', 'iron', 'lantern']) delete k.parts[m]
    await k.write(id, `${id}${d ? '.detail' : ''}.glb`, 3, 0)
  }
}
