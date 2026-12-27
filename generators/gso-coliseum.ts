/**
 * First Horizon Coliseum (Greensboro Coliseum until 2024), 1921 West Gate City
 * Boulevard, Greensboro, NC: the arena of 1959, enlarged in 1972 and 1993, and
 * the halls joined to it. Original procedural geometry, CC0-1.0.
 *
 *   bun generators/gso-coliseum.ts
 *
 * Writes the low and the detail model. Frame: y north along the arena
 * (bearing 11.2), x east, metres; z over 263.45 m, so the ground at the arena
 * and the south entrance is 3.8. The model is written from Z0, the lowest
 * ground under it, at the south-west corner.
 *
 * PLAN: OSM way/334211901, which joins the arena, the Special Events Center,
 *   the west hall and the south entrance in one outline; roofs, towers, the
 *   raised H on the arena and the deck from NC OneMap orthophotos.
 * HEIGHTS (no lidar covers Greensboro; no published height was found):
 *   Arena, from a camera fit of photo 1 on the outline and roof blocks,
 *   residuals under 3 px, +/- 0.4, over the ground: brick 13.1, concrete band
 *   19.8 to 25.2, roof blocks 31.8, middle roof 32.3. Its shadow in the latest
 *   orthophoto gives a sun 44 degrees high, right for a February noon.
 *   South entrance, from photos 2 and 3 solved together, +/- 0.7 (a second fit
 *   differs by 5%): brick 5.8 and 9.3, middle block 14.3, towers 17.3, deck 4.8.
 *   Special Events Center 16.0 +/- 1, between that fit (15.2) and its shadow on
 *   the west hall (16.9). West hall 7.8, its three boxes 10.6 and 11.4, scaled
 *   in photo 4 by door and box widths, +/- 0.8. Link 11.2 and north-west annex
 *   4.5, from shadows, +/- 1.5.
 * EAST SIDE of the arena: every bay measured in photo 1. They are symmetrical
 *   about the middle to 0.5 m.
 * WEST SIDE: no usable open photo. The orthophotos show the same piers, arms
 *   and stairs, so it repeats the east side.
 * NORTH AND SOUTH SIDES: the corner seen in photo 1, continued. The entrance
 *   blocks on the north are in the orthophotos (OSM leaves them out); their
 *   heights and faces are estimates.
 * SIGN: FIRST HORIZON COLISEUM. That it was put up on the west side in 2026 is
 *   a published fact (press release and News & Record, see the catalog). No
 *   open photo shows it, so the letters are a plain sans, and their size and
 *   colour are estimates; the bank's logo is left out.
 * UNDER THE DECK: the ground-floor front between the towers is in shade in
 *   photos 2 and 3; it is drawn as plain glazing, an estimate.
 * SPECIAL EVENTS CENTER: south wall seen in part in photo 2; the north and
 *   east walls repeat it and are estimates. The west hall's front is from
 *   photo 4 (night) and its corner from photo 5; the annex is unseen.
 * LEFT OUT: the ACC Hall of Champions sign (photo of 2011; no source says it
 *   is still there), the picture on the middle box
 *   (a blank panel here; the north box is out of the photo and copies it), flags, the text of the
 *   entrance screen, the complex's free-standing sign on the boulevard.
 * COLOURS: photos 1 (in shade) and 2 (overcast), of 2016 and 2010. The pale
 *   panels over the arena's windows may have been repainted since. Roofs white,
 *   from the latest orthophoto.
 * METAL: none; concrete, brick, painted panels and glass.
 *
 * PHOTOS (evidence)
 *   1 Nicolas Henderson, 2016, CC BY 2.0 (east side):
 *     https://www.flickr.com/photos/texasbackroads/28446138540/
 *   https://commons.wikimedia.org/wiki/File:...
 *   2, 3 Blueboy96, 2010, CC BY-SA 4.0 and 3.0 (entrance from the south-east):
 *     By_Blueboy96_-_Own_work,_CC_BY-SA_3.0,_httpscommons.wikimedia.orgwindex.phpcurid=12370844.jpg,
 *     Greensboro_Coliseum.jpg
 *   4, 5 "Greensboro, NC" (panoramio), 2011, CC BY-SA 3.0 (west hall):
 *     ACC_Greensboro,_NC_-_panoramio.jpg, Greensboro_Coliseum_-_panoramio.jpg
 * LOOK-ONLY: FHC_Building.jpg on Commons, a promoter's rendering uploaded as
 *   own work. Its licence is doubtful and it is not a photo; nothing rests on it.
 * Aerials: NC OneMap, terms: free and unrestricted use.
 * Architect: FABRAP, as Wikipedia gives it, without saying for which phase. The firm
 *   merged away in 1984, so the enlargement of 1993, which gave the arena its
 *   present outside, is not theirs; no source found names its architect.
 */
import { Kit, type Wall, type XY } from './dur-hill-building'
import { bar } from './gso-fields-house'
import { facing, rect } from './gso-preyer-courthouse'
import { sans, turned } from './gso-woolworth'
import { Pen, strokes } from './lettering'
import type { V3 } from './mesh'
import { finish } from './palette'
import { earcut } from './sf-de-young'

/** Lowest ground under the model, and the ground at the arena and the entrance. */
const Z0 = 2.0, G = 3.8
/** The arena's octagon. */
const XW = -22.4, XE = 76.6, YS = 4, YN = 137, MID = 72
const BRICK = 16.9, BAND0 = 23.6, BAND1 = 29.0, ARM = 35.6
const HALL = 19.8, WEST = 11.6

function build(detail: boolean) {
  const base = {
    concrete: finish('pale-concrete', 0xc9c4b8), brick: finish('coliseum-brick', 0xa56b58), white: finish('white-panel', 0xe4e7e8),
    window: { name: 'window', color: 0x64889a, roughness: 0.3 }, roof: finish('white-roof', 0xe9e6dc), sign: finish('neon-white', 0xf4f7fb, 0.6),
  }
  const k = new Kit(detail ? { ...base, shade: finish('concrete-shade', 0xa8a499), green: finish('sea-green', 0x5c8f86), dark: finish('charcoal', 0x4a4f57) } : base, 'concrete', detail)
  if (!detail) Object.assign(k.parts, { shade: k.parts.concrete, green: k.parts.white, dark: k.parts.window })
  const P = k.parts, at = (q: XY[], z: number) => q.map(([x, y]): V3 => [x, y, z])
  const under = (q: XY[], z: number, m: string) => { for (const [a, b, c] of earcut(q)) P[m].tri([...q[c], z] as V3, [...q[b], z] as V3, [...q[a], z] as V3) }
  const walls = (q: XY[], z0: number, z1: number, m: string) => k.ring(q).forEach((w) => w.rect(m, 0, w.L, z0, z1))
  /** Bars dividing a window into nx by nz panes. */
  const panes = (w: Wall, s0: number, s1: number, z0: number, z1: number, nx: number, nz: number, d: number, m = 'white', t = 0.07) => {
    if (!detail) return
    for (let i = 1; i < nx; i++) { const s = s0 + ((s1 - s0) * i) / nx; w.rect(m, s - t, s + t, z0, z1, d) }
    for (let i = 1; i < nz; i++) { const z = z0 + ((z1 - z0) * i) / nz; w.rect(m, s0, s1, z - t, z + t, d + 0.01) }
  }

  // ---- Arena: the octagon, its brick and glass, and the concrete band leaning out over them
  const oct: XY[] = [[XW + 9.8, YS], [XE - 9.8, YS], [XE, YS + 11], [XE, YN - 11], [XE - 9.8, YN], [XW + 9.8, YN], [XW, YN - 11], [XW, YS + 11]]
  const OUT = 0.6, shoe = k.inset(oct, -OUT)
  k.ring(oct).forEach((w, i) => {
    if (i === 2 || i === 6) return
    // Ends and corners: brick, then concrete with a darker stripe and a green line.
    const b = k.wall(shoe[i], shoe[(i + 1) % 8])
    b.rect('brick', 0, b.L, Z0, BRICK)
    P.brick.quad(b.p(0, BRICK), b.p(b.L, BRICK), w.p(w.L, BRICK), w.p(0, BRICK))
    w.rect('concrete', 0, w.L, BRICK, BAND0)
    if (detail) { w.rect('shade', 0, w.L, 20.5, 22.2, 0.04); w.rect('green', 0, w.L, 19.6, 20.4, 0.05) }
  })
  for (const side of ['e', 'w'] as const) {
    // s counts from the middle of the side; the west wall's s runs southward.
    const w = facing(k, side, side === 'e' ? XE : -XW, MID), lo = side === 'e' ? YS + 11 - MID : MID - YN + 11, hi = side === 'e' ? YN - 11 - MID : MID - YS - 11
    w.rect('window', -50.8, 50.8, 8.6, BAND0)
    w.rect('brick', lo, hi, Z0, 8.6)
    for (const [a, b] of [[lo, -50.8], [50.8, hi]]) {
      w.rect('concrete', a, b, 8.6, BAND0)
      if (detail) { w.rect('shade', a, b, 20.5, 22.2, 0.04); w.rect('green', a, b, 19.6, 20.4, 0.05) }
    }
    w.rect('white', -50.8, 50.8, 20.5, 22.2, 0.08)
    if (detail) {
      w.rect('green', -50.8, 50.8, 19.6, 20.5, 0.06); w.rect('green', -50.8, 50.8, 16.1, BRICK, 0.06)
      const n = 40
      for (let i = 1; i < n; i++) { const s = -50.8 + (101.6 * i) / n, t = i % 2 ? 0.05 : 0.09; w.rect('white', s - t, s + t, 12, BAND0, 0.05) }
      for (const z of [18.2]) w.rect('white', -50.8, 50.8, z - 0.06, z + 0.06, 0.05)
      for (const z of [13.4, 14.8]) w.rect('white', -50.8, 50.8, z - 0.05, z + 0.05, 0.05)
    }
    for (const e of [-1, 1]) {
      const span = (a: number, b: number): [number, number] => (e > 0 ? [a, b] : [-b, -a])
      for (const [a, b] of [[3.05, 10.4], [23.6, 30.1], [37.2, 44]]) w.block('brick', ...span(a, b), 8.6, BRICK, 0, 0.6)
      const end = (e > 0 ? hi : -lo) + OUT * Math.tan(Math.atan(9.8 / 11) / 2)
      w.rect('brick', ...span(51, end), 8.6, BRICK, OUT); w.level('brick', ...span(51, end), BRICK, 0, OUT); w.cross('brick', e * 51, 8.6, BRICK, 0, OUT, e < 0)
      w.rect('brick', ...span(44, end), Z0, 8.6, OUT); w.level('concrete', ...span(44, 51), 8.6, 0, OUT); w.cross('brick', e * 44, Z0, 8.6, 0, OUT, e < 0)
      w.block('brick', ...span(3.05, 30.1), 8.6, 12, 0, 0.62)
      // The two piers beside each stair, and the stair up to its doors.
      for (const [a, b] of [[30.1, 31.1], [36.2, 37.2]]) w.block('concrete', ...span(a, b), G, BAND0, 0, 1.25)
      const top = 10.2, [d0, d1] = [0, 3.6], run = 8.2, foot = side === 'w' ? G + 0.45 : G // the ground is higher on the west
      w.rect('brick', ...span(29.4, 37.9), Z0, top, d1); w.level('concrete', ...span(29.4, 37.9), top, d0, d1)
      if (detail) { const [a, b] = span(31.3, 36); w.rect('dark', a, b, top, 12.6, 0.1); panes(w, a, b, top, 12.6, 5, 1, 0.13); w.block('brick', ...span(29.4, 37.9), top, top + 1, d1 - 0.2, d1); w.behind('brick', ...span(29.4, 37.9), top, top + 1, d1 - 0.2) }
      const c = P.concrete, b = P.brick
      for (const f of [-1, 1]) {
        const s = e * 33.65 + f * 4.25, t = s + f * run, p = (u: number, z: number, d: number) => w.p(u, z, d)
        const slope = [p(s, top, d0), p(s, top, d1), p(t, foot, d1), p(t, foot, d0)] as const, face = [p(s, Z0, d1), p(t, Z0, d1), p(t, foot, d1), p(s, top, d1)] as const
        if (f > 0) { c.quad(slope[0], slope[1], slope[2], slope[3]); b.quad(face[0], face[1], face[2], face[3]) } else { c.quad(slope[3], slope[2], slope[1], slope[0]); b.quad(face[3], face[2], face[1], face[0]) }
        w.cross('brick', t, Z0, foot, d0, d1, f > 0)
      }
    }
  }
  const off = (t: number) => k.inset(oct, -t)
  P.concrete.loft([at(oct, BAND0), at(off(0.7), BAND0), at(off(1.3), 24.9), at(off(1.3), BAND1 - 0.3), at(off(1.0), BAND1), at(off(0.5), BAND1), at(off(0.5), 28.2)])
  if (detail) k.ring(off(1.3)).forEach((w) => {
    const n = Math.round(w.L / 5.8)
    for (let i = 0; i <= n; i++) { const s = Math.min(w.L - 0.06, Math.max(0.06, (w.L * i) / n)); w.rect('shade', s - 0.05, s + 0.05, 24.95, BAND1 - 0.35, 0.02) }
    w.rect('shade', 0, w.L, 26.9, 27.0, 0.02)
  })
  // Roof: ends sloping up to the raised H, and the lower strips in its arms.
  const inner = off(0.5), Y = [36, 43, 101, 108.2], X = [0, 58]
  for (const [y, q] of [[Y[0], [inner[7], inner[0], inner[1], inner[2]]], [Y[3], [inner[3], inner[4], inner[5], inner[6]]]] as [number, XY[]][]) {
    const [a, b, c, d] = at(q, 28.2), south = y === Y[0], l: V3 = [8, y, 30.3], r: V3 = [47, y, 30.3], r2: V3 = [62, y, 30.3], w0: V3 = [inner[7][0], y, 28.4], e0: V3 = [inner[2][0], y, 28.4]
    if (south) { P.roof.tri(w0, a, l); P.roof.tri(a, b, l); P.roof.quad(b, c, r2, l); P.roof.tri(c, d, r2); P.roof.tri(d, e0, r2) }
    else { P.roof.tri(e0, a, r2); P.roof.tri(a, b, r2); P.roof.quad(b, c, l, r2); P.roof.tri(c, d, l); P.roof.tri(d, w0, l) }
    void r
  }
  const x0 = XW + 0.4, x1 = XE - 0.4
  for (const [a, b] of [[inner[7][0], X[0]], [X[1], inner[2][0]]]) k.lid(rect(a, b, Y[1], Y[2]), 28.3, 'roof')
  // The gutters past the ends of the arms.
  for (const [a, b] of [[inner[7][0], x0], [x1, inner[2][0]]]) for (const [c, d] of [[Y[0], Y[1]], [Y[2], Y[3]]]) k.lid(rect(a, b, c, d), 28.3, 'roof')
  const H: XY[] = [[x0, Y[0]], [x1, Y[0]], [x1, Y[1]], [X[1], Y[1]], [X[1], Y[2]], [x1, Y[2]], [x1, Y[3]], [x0, Y[3]], [x0, Y[2]], [X[0], Y[2]], [X[0], Y[1]], [x0, Y[1]]]
  walls(H, 28.2, ARM - 0.2, 'concrete')
  k.roof(H, ARM, ARM - 0.3, 0.4, 'roof', 0.2)
  if (detail) {
    for (const w of k.ring(H)) if (w.L > 50 && w.L < 65) for (let i = 1; i < 8; i++) { const s = (w.L * i) / 8; w.rect('shade', s - 0.08, s + 0.08, 28.3, ARM - 0.3, 0.03) }
    // Dark panels on the ends of the arms.
    for (const side of ['e', 'w'] as const) for (const y of [39.5, 104.6]) facing(k, side, side === 'e' ? x1 : -x0, y).rect('shade', -3.1, 3.1, 28.9, 34.2, 0.05)
    for (const x of [24.6, 33]) for (const y of [98, 91.4, 85, 59, 52.6, 46.1]) k.box(rect(x - 1, x + 1, y - 1, y + 1), ARM - 0.3, ARM + 1.1, 'concrete', 'dark')
  }
  // The name on the west side.
  const sign = facing(k, 'w', -XW + 1.3, MID)
  {
    // The shared sans, wider, with a Z of its own.
    const [a, b] = [sans('FIRST HORI'), sans('ON COLISEUM')], gap = 0.27, z = 0.4, pen = new Pen()
    pen.add(a.pen).add(new Pen().moveTo([0, 1]).lineTo([z, 1]).lineTo([0, 0]).lineTo([z, 0]), a.width + gap).add(b.pen, a.width + z + 2 * gap)
    const L = a.width + z + 2 * gap + b.width, half = 21, kx = (2 * half) / L
    strokes(P.sign, pen.paths, { width: 0.19, depth: 0, flat: true, place: (u, v) => sign.p(u * kx - half, 25.95 + v * 2.1, 0.14) })
  }

  // ---- North entrance blocks (estimated)
  for (const [q, top] of [[rect(1, 18.5, YN - 0.5, 140.9), 9], [rect(33.2, 50.6, YN - 0.5, 140.9), 9], [rect(18.5, 33.2, YN - 0.5, 143.4), 12.4]] as [XY[], number][]) {
    walls(q, Z0, top - 0.15, 'brick'); k.roof(q, top, top - 0.4, 0.35, 'roof', 0.15, 'concrete')
  }
  const porch = facing(k, 'n', 143.4, 25.85)
  porch.rect('window', -6, 6, G, 7.4, 0.05); panes(porch, -6, 6, G, 7.4, 6, 2, 0.08)
  k.box(rect(19.4, 32.3, 143.4, 147.8), 7.6, 8.2, 'concrete', 'roof', true)
  for (const x of [20, 31.7]) k.ring(rect(x - 0.35, x + 0.35, 146.8, 147.5)).forEach((w) => w.rect('concrete', 0, w.L, Z0, 7.6))

  // ---- The link from the arena to the halls
  const link: XY[] = [[7.2, -28.4], [46.5, -28.4], [46.5, -11.7], [60.2, YS + 0.2], [-6, YS + 0.2], [7.2, -12.8]]
  walls(link, Z0, 14.8, 'concrete'); k.roof(link, 15, 14.6, 0.4, 'roof', 0.2)

  // ---- Special Events Center: brick below, concrete above
  const hall = rect(-9, 114.2, -107, -27.8)
  k.ring(hall).forEach((w, i) => {
    const lo = i === 3 ? 10 : Z0
    w.rect('concrete', 0, w.L, i === 3 ? lo : 13.3, HALL - 0.2)
    if (detail) for (let j = 1; j < w.L / 8; j++) w.rect('shade', j * 8 - 0.05, j * 8 + 0.05, i === 3 ? WEST : 13.35, HALL - 0.25, 0.02)
  })
  {
    // The brick stands out on three sides; the west wall over the west hall's roof is concrete.
    const o = 0.25, b = rect(-9, 114.2 + o, -107 - o, -27.8 + o), t = rect(-9, 114.2, -107, -27.8), h = 13.3
    k.ring(b).forEach((w, i) => { if (i === 3) return; const n = (i + 1) % 4; w.rect('brick', 0, w.L, Z0, h); P.brick.quad([...b[i], h], [...b[n], h], [...t[n], h], [...t[i], h]) })
    const back = facing(k, 'w', 9)
    back.rect('brick', 107, 107 + o, Z0, h); back.rect('brick', -27.8, -27.8 + o, Z0, h)
  }
  k.roof(hall, HALL, HALL - 0.8, 0.4, 'roof', 0.2)
  const southHall = facing(k, 's', 107)
  southHall.rect('window', 64.6, 68.6, G, 12, 0.3); panes(southHall, 64.6, 68.6, G, 12, 2, 6, 0.33)
  // The loading side's lower strip.
  k.box(rect(114.2, 117.4, -106, -29), Z0, 8.6, 'concrete', 'roof')

  // ---- West hall: white fronts with ribbon windows, three boxes standing out to the boulevard
  const wh: XY[] = [[-83.2, -126.7], [-72, -126.7], [-72, -124.2], [-21.4, -124.2], [-21.4, -122.2], [-9, -122.2], [-9, -28.4], [-83.2, -28.4]]
  k.ring(wh).forEach((w, i) => {
    const white = i < 2 || i === 7
    if (white) w.rect('white', 0, w.L, Z0, WEST - 0.2)
    else if (i !== 5) { w.rect('brick', 0, w.L, Z0, 8); w.rect('concrete', 0, w.L, 8, WEST - 0.2) }
  })
  k.roof(wh, WEST, 10.9, 0.4, 'roof', 0.2, 'white')
  const wf = facing(k, 'w', 83.2), ws = facing(k, 's', 126.7)
  // Along the front: y = -s. Ribbon window round the corner, doors between it and the last box.
  wf.rect('window', 97, 126.4, 5, 8.2, 0.05); panes(wf, 97, 126.4, 5, 8.2, 10, 3, 0.08)
  ws.rect('window', -82.9, -74, 5, 8.2, 0.05); panes(ws, -82.9, -74, 5, 8.2, 3, 3, 0.08)
  wf.block('white', 87, 126.7, 8.3, WEST - 0.4, 0, 0.7, true)
  wf.rect('window', 89.2, 94.8, 4.4, 8.1, 0.05); panes(wf, 89.2, 94.8, 4.4, 8.1, 6, 1, 0.08)
  if (detail) wf.rect('white', 89.2, 94.8, 6.7, 6.85, 0.09)
  const steps = detail ? 4 : 1
  for (let i = 0; i < steps; i++) wf.block('concrete', 88, 100, Z0, 4.4 - i * 0.35, i ? 2 + (i - 1) * 0.4 : 0, 2 + i * 0.4)
  if (detail) for (const s of [88.6, 91, 93.4, 95.8, 98.2]) { bar(P.white, wf.p(s, 5.3, 1.6), wf.p(s, 4.1, 3.4), 0.04); for (const [d, z] of [[1.6, 5.3], [3.4, 4.1]]) bar(P.white, wf.p(s - 0.03, z - 0.5, d), wf.p(s + 0.03, z - 0.5, d), 0.03, 0.5) }
  for (const [a, b, top, open] of [[-54.9, -47.6, 14.4, true], [-70.1, -62.9, 14.4, true], [-85.5, -77.8, 13.6, false]] as [number, number, number, boolean][]) {
    const q = rect(-88.3, -81, a, b)
    walls(q, Z0, top - 0.15, 'white'); k.roof(q, top, 11.2, 0.35, 'roof', 0.15, 'white')
    if (!open) continue
    const f = facing(k, 'w', 88.3, (a + b) / 2)
    f.rect('window', -2.9, 2.9, 4.2, 8.2, 0.05); panes(f, -2.9, 2.9, 4.2, 8.2, 3, 3, 0.08)
    if (detail) f.rect('shade', -2.9, 2.9, 9.2, 13.1, 0.04)
  }
  // North annex.
  for (const q of [rect(-69.4, -35.8, -28.6, -14), rect(-35.8, -23.6, -28.6, -15.4)]) { walls(q, Z0, 8.2, 'concrete'); k.roof(q, 8.4, 8.0, 0.3, 'roof', 0.15) }
  if (detail) {
    for (const [x, y] of [[6.5, -30], [13, -35], [20.7, -39], [5, -41], [-2.8, -46], [32, -48], [19, -61], [13, -67.5], [13, -83.5], [5.5, -89.4], [21, -90]]) k.box(rect(x - 0.6, x + 0.6, y - 0.6, y + 0.6), HALL - 0.8, HALL + 0.5, 'concrete', 'roof')
    for (const [x, y, z] of [[36.3, -30.5, HALL], [36.3, -38, HALL], [52.2, -50.5, HALL], [52.2, -82, HALL], [-65, -42.5, WEST], [-65, -58.5, WEST], [-65, -74, WEST], [-28, -42, WEST], [-28, -58.7, WEST], [-28, -74, WEST]]) k.box(rect(x - 0.9, x + 0.9, y - 0.9, y + 0.9), z - 0.9, z + 0.6, 'concrete', 'roof')
  }

  // ---- South entrance: brick wings either side of a concrete middle with two open towers
  const YF = -125, YB = -118.4, C = 29
  for (const e of [-1, 1]) {
    const m = (a: number, b: number): [number, number] => (e > 0 ? [C + a, C + b] : [C - b, C - a])
    const tier = rect(...m(12.4, 35), YB, -107), low = rect(...m(12.4, 35), YF, YB)
    walls(tier, Z0, 13.15, 'brick'); k.roof(tier, 13.3, 12.7, 0.3, 'roof', 0.15, detail ? 'dark' : 'brick')
    k.roof(low, 9.6, 9.0, 0.3, 'roof', 0.15, detail ? 'dark' : 'brick')
    // Front: a brick fascia over a recessed glass wall and two round columns.
    const f = facing(k, 's', -YF), [r0, r1] = m(18, 33.2), deep = -2.6
    f.rect('brick', ...m(12.4, 35), 7.5, 9.45)
    f.rect('brick', ...m(12.4, 18), Z0, 7.5); f.rect('brick', ...m(33.2, 35), Z0, 7.5)
    f.rect('brick', r0, r1, Z0, G); f.level('concrete', r0, r1, G, deep, 0); f.level('concrete', r0, r1, 7.5, deep, 0, false)
    f.cross('brick', r0, G, 7.5, deep, 0, true); f.cross('brick', r1, G, 7.5, deep, 0, false)
    f.rect('window', r0, r1, G, 7.5, deep); panes(f, r0, r1, G, 7.5, 10, 1, deep + 0.05)
    if (detail) f.rect('white', r0, r1, 6.1, 6.25, deep + 0.06)
    for (const a of [20.6, 26.4]) turned(P.concrete, [C + e * a, YF + 0.7], [[0.45, G], [0.45, 7.5]], detail ? 12 : 6, false)
    if (detail) f.block('brick', ...m(12.4, 35), 7.35, 7.6, 0, 0.08, true)
    const side = facing(k, e > 0 ? 'e' : 'w', C * e + 35), sy = (y: number) => (e > 0 ? y : -y), ord = (a: number, b: number): [number, number] => [Math.min(sy(a), sy(b)), Math.max(sy(a), sy(b))]
    side.rect('brick', ...ord(YF, YB), Z0, 9.45)
    facing(k, e > 0 ? 'w' : 'e', e > 0 ? -C - 12.4 : C - 12.4).rect('brick', ...((e > 0 ? [-YB, -YF] : [YF, YB]) as [number, number]), Z0, 9.45)
    side.rect('window', ...ord(-123.8, -119.4), G, 7.4, 0.05); panes(side, ...ord(-123.8, -119.4), G, 7.4, 2, 3, 0.08)
    side.rect('window', ...ord(-117.2, -108.5), G, 12, 0.05); panes(side, ...ord(-117.2, -108.5), G, 12, 4, 6, 0.08)
    const up = facing(k, 's', -YB)
    up.rect('window', ...m(29, 33.6), 10, 11.6, 0.05); panes(up, ...m(29, 33.6), 10, 11.6, 3, 1, 0.08)
  }
  // The screen over the east doors, dark.
  facing(k, 's', -YF).block('dark', 49.8, 53.4, 7.75, 9.35, 0, 0.35, true)

  // Middle block, open to a lower glass roof between the towers.
  const u: XY[] = [[16.6, YB], [25.4, YB], [25.4, -112], [32.6, -112], [32.6, YB], [41.4, YB], [41.4, -107], [16.6, -107]]
  walls(u, 8.6, 18.05, 'concrete'); k.roof(u, 18.2, 17.7, 0.3, 'roof', 0.15, detail ? 'shade' : 'concrete')
  facing(k, 's', -YB).rect('window', 16.6, 41.4, G, 8.6, -0.02); facing(k, 's', -YB).rect('concrete', 16.6, 41.4, Z0, G)
  panes(facing(k, 's', -YB), 16.6, 41.4, G, 7.2, 12, 1, 0.02)
  k.lid(rect(25.4, 32.6, YB, -112), 14.2, 'window')
  const gap = facing(k, 's', -YB, C)
  gap.rect('window', -3.6, 3.6, 8.6, 14.2); panes(gap, -3.6, 3.6, 8.6, 14.2, 4, 4, 0.04)
  for (const e of [-1, 1]) {
    const w = facing(k, e > 0 ? 'e' : 'w', C * e + 12.4), o = (a: number, b: number): [number, number] => (e > 0 ? [a, b] : [-b, -a])
    for (const [a, b] of [[-117.2, -113], [-112, -108]]) { w.rect('window', ...o(a, b), 13.5, 16.3, 0.05); panes(w, ...o(a, b), 13.5, 16.3, 2, 2, 0.08) }
    // Tower: four posts, a deep head, a floor beam, and glazing bars one can see through.
    const cx = C + e * 7.5, hx = 3.95, y0 = YF, y1 = YB, ring = rect(cx - hx, cx + hx, y0, y1), t = 1.15, lo = 10.6, mid = 11.7, open = 18.1, top = 21.1
    const inside = k.inset(ring, t)
    for (const [z0, z1] of [[lo, mid], [open, top - 0.15]]) {
      walls(ring, z0, z1, 'concrete')
      P.concrete.loft([at([...inside].reverse(), z0), at([...inside].reverse(), z1)])
    }
    under(ring, lo, 'concrete'); under(ring, open, 'concrete'); k.lid(ring, mid, 'concrete')
    k.roof(ring, top, top - 0.4, 0.3, 'roof', 0.15, detail ? 'dark' : 'concrete')
    for (const [x, y] of [[cx - hx, y0], [cx + hx - t, y0], [cx - hx, y1 - t], [cx + hx - t, y1 - t]]) { walls(rect(x, x + t, y, y + t), G - 1, lo, 'concrete'); walls(rect(x, x + t, y, y + t), mid, open, 'concrete') }
    for (const w of k.ring(ring)) {
      const g = 0.07, s = w.L / 2
      const strip = (a: number, b: number, z0: number, z1: number) => { w.rect('white', a, b, z0, z1, -0.4); w.behind('white', a, b, z0, z1, -0.4) }
      strip(s - g, s + g, mid, open)
      for (let i = 1; i < (detail ? 5 : 3); i++) { const z = mid + ((open - mid) * i) / (detail ? 5 : 3); strip(t, w.L - t, z - g, z + g) }
    }
    // Two shorter piers in front of each tower.
    for (const x of [cx - hx - 0.6, cx + hx - 0.6]) k.box(rect(x, x + 1.2, y0 - 1, y0 + 0.4), G - 1, 15.1, 'concrete')
  }

  // The deck to the upper doors, with its long round-ended opening.
  const DT = 8.6, DB = 7.2, D0 = 16.6, D1 = 40.2, DS = -149.4, h0 = 24.4, h1 = 32.2, hc = -132.6, n = detail ? 10 : 6
  const arc = Array.from({ length: n + 1 }, (_, i): XY => { const a = Math.PI + (Math.PI * i) / n; return [(h0 + h1) / 2 + ((h1 - h0) / 2) * Math.cos(a), hc + ((h1 - h0) / 2) * Math.sin(a)] })
  const deck: XY[] = [[D0, DS], [D1, DS], [D1, YB], [h1, YB], ...[...arc].reverse(), [h0, YB], [D0, YB]]
  k.lid(deck, DT, 'concrete'); under(deck, DB, 'concrete')
  k.ring(deck).forEach((w) => w.rect('concrete', 0, w.L, DB, DT))
  k.ring(rect(D0 + 0.3, D1 - 0.3, DS + 0.3, DS + 1.5)).forEach((w) => w.rect('concrete', 0, w.L, Z0, DB))
  for (const y of [-134, -142]) for (const x of [19, 37.8]) k.ring(rect(x - 0.6, x + 0.6, y - 0.6, y + 0.6)).forEach((w) => w.rect('concrete', 0, w.L, Z0, DB))
  if (detail) {
    const rails = (a: XY, b: XY) => {
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]), m = Math.max(1, Math.round(L / 3))
      for (const z of [0.35, 0.7, 1.1]) bar(P.green, [...a, DT + z], [...b, DT + z], 0.04)
      for (let i = 0; i <= m; i++) { const x = a[0] + ((b[0] - a[0]) * i) / m, y = a[1] + ((b[1] - a[1]) * i) / m; bar(P.green, [x - 0.03, y, DT + 0.55], [x + 0.03, y, DT + 0.55], 0.03, 0.55) }
    }
    rails([D1 - 0.2, DS], [D1 - 0.2, YF - 1]); rails([D0 + 0.2, YF - 1], [D0 + 0.2, DS])
    const hole: XY[] = [[h1, YF], ...[...arc].reverse(), [h0, YF]]
    hole.slice(1).forEach((q, i) => rails(hole[i], q))
    // Flagpoles before the towers.
    for (const [x, z] of [[16.6, 22], [25, 24], [33, 25], [41.4, 24]]) turned(P.white, [x, YF - 2], [[0.13, G - 1], [0.07, z]], 6)
  }

  for (const p of new Set(Object.values(P))) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] -= Z0
  return k
}

if (import.meta.main) for (const d of [false, true]) {
  const k = build(d)
  if (!d) for (const m of ['shade', 'green', 'dark']) delete k.parts[m]
  await k.write('gso-coliseum', `gso-coliseum${d ? '.detail' : ''}.glb`, 0, 0)
}
