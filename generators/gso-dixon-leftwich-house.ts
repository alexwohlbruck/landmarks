/**
 * Dixon-Leftwich-Murphy House, 507 North Church Street, Greensboro, North
 * Carolina: a Gothic Revival brick house with Italianate details, built for
 * Martin and Mary Dixon in the 1870s, with a brick addition and its polygonal
 * bay to the north. Builder and architect unknown (nomination). Today an events
 * house called McAlister-Leftwich House. Original procedural geometry, CC0-1.0.
 *
 *   bun generators/gso-dixon-leftwich-house.ts
 *
 * Writes the low and the detail model. Frame: y along the front (north, bearing
 * 12.3), x to the street, metres about the middle of OSM way/1517676412
 * (36.0796677, -79.7870096). Heights in this file are above 245.45 m on the
 * map's terrain; the model is written from Z0, the lowest ground under it.
 *
 * THE OUTLINE COVERS TWO HOUSES. way/1517676412 runs on over the white clapboard
 *   house standing free to the south-west. Replacing the way takes that one off
 *   the map too, so it is drawn here as a plain neighbour: its body, roof, east
 *   gable, dormer and porch as one photo and the aerials show them. If OSM is
 *   split one day, drop it (the block marked NEIGHBOUR).
 * PLAN: OSM outline (its corners are the roof's), NC OneMap orthophotos of 2010
 *   to the latest for the roofs.
 * HEIGHTS (no lidar covers Greensboro): camera fit of three photos solved
 *   together (E, ENE, NE), a fourth placed on it; residuals mostly under 4 px,
 *   +/- 0.3: eaves 8.0 above the front lawn, both front gables and the ridge
 *   12.4, porch deck 1.5, chimney 12.5. No published height was found.
 * COUNTED: front of three bays, the middle one gabled, and the bay with one
 *   window a face; pairs everywhere but on the canted faces and the north side.
 * FROM THE NOMINATION, not seen: the one-storey bay on the south gable end with
 *   the paired window and pointed attic window over it, and the frame wing
 *   behind. From the aerials only: the flat deck behind the ridge (white in the
 *   latest), the inner chimney, the one-storey parts at the back. Their heights
 *   are estimates and their walls plain, as is the whole west side.
 * ESTIMATED: the south-east corner of the roof, a warped patch between the steep
 *   south gable and the lower eave in the photos.
 * LEFT OUT: brick courses, louvres in the shutters, plaques and house number,
 *   pots and shrubs, basement windows, gutters, the sign on the lawn (it stands
 *   apart), and a low flat addition west of the outline in the latest aerial.
 *   The gables carry plain deep barge boards; no photo shows cut ornament.
 *
 * COLOUR: the brick is painted pale blue-grey, trim and shutters white, the
 *   standing seam roof blue-grey, from photos of 2012, 2015 and 2019; none has
 *   the front in full sun (it faces east). METAL: none, the roof is painted.
 *
 * PHOTOS (evidence):
 *   Warren LeMay, CC0, 11 Oct 2019, https://commons.wikimedia.org/wiki/
 *     File:Dixon-Leftwich-Murphy_House,_Fisher_Park,_Greensboro,_NC_(...).jpg:
 *     48988061126 (E), 48988258537 (ENE), 48988257937 (E, and the neighbour)
 *   Upstateherd, CC BY-SA 4.0, 2015, .../File:Dixon-Leftwich-Murphy_House_-_Greensboro.jpg (NE)
 *   Rhpotter, CC BY-SA 3.0, 2012, .../File:Dixon-Leftwich-Murphy_House_(Greensboro,_North_Carolina)_1.jpg (E)
 * Aerials: NC OneMap, terms: free and unrestricted use.
 * Facts: National Register nomination, https://files.nc.gov/ncdcr/nr/GF0038.pdf
 */
import { Kit, type Wall, type XY } from './dur-hill-building'
import { band, pierced, pointed, reveal, square } from './gso-market-street-church'
import { facing, rect } from './gso-preyer-courthouse'
import { turned } from './gso-woolworth'
import type { Pt } from './lettering'
import type { V3 } from './mesh'
import { PALETTE, finish } from './palette'

const Z0 = 0.62
/** Walls: rear, front, south and north ends; eaves outside them. */
const XW = 3.0, XF = 11.61, YS = 1.24, YN = 17.58, O = 0.59
const E = 9.0, SOFFIT = 8.72, R = 13.4, RX = 8.5
/** Front gable, and the polygonal bay with its clipped gable. */
const G = 6.33, B = 14.08, BX = 12.98
const DECK = 2.49

function build(detail: boolean) {
  const base = {
    brick: finish('painted-brick', 0xa9b2bd), white: finish('white-trim', 0xf3f2ee), window: { ...PALETTE.window, color: 0x4f6170 },
    roof: finish('blue-metal-roof', 0x6f7b8d), siding: finish('white-siding', 0xe6e6dd),
  }
  const k = new Kit(detail ? { ...base, shutter: finish('shutters', 0xe3e5e6), shingle: finish('grey-shingle', 0x7f858b), iron: finish('black-iron', 0x4a4f57), lantern: finish('neon-lantern', 0xe8b679, 0.6) } : base, 'brick', detail)
  if (!detail) Object.assign(k.parts, { shutter: k.parts.white, shingle: k.parts.roof })
  const P = k.parts, at = (r: XY[], z: number) => r.map(([x, y]): V3 => [x, y, z])
  /** A flat or fanned sheet, turned to face up (or down). */
  const sheet = (m: string, pts: V3[], up = true) => {
    for (let i = 1; i + 1 < pts.length; i++) {
      const [a, b, c] = [pts[0], pts[i], pts[i + 1]], z = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
      if (z > 0 === up) P[m].tri(a, b, c); else P[m].tri(a, c, b)
    }
  }
  type Win = { s: number; h: number; z0: number; z1: number; n?: number; bar?: number; shut?: [number, number, number] }
  /** A wall with sash windows: `shut` is the shutters' width, foot and head. */
  const windows = (w: Wall, ring: Pt[], ws: Win[], extra: Pt[][] = [], m = 'brick') => {
    pierced(P[m], w, ring, detail ? [...ws.map((q) => square(q.s, q.h, q.z0, q.z1)), ...extra] : [])
    for (const { s, h, z0, z1, n = 2, bar, shut } of ws) {
      const o = square(s, h, z0, z1)
      if (!detail) {
        const g = h + (shut ? shut[0] : 0.1)
        w.rect('white', s - g, s + g, (shut?.[1] ?? z0) - 0.08, z1 + 0.18, 0.04); w.rect('window', s - h, s + h, z0, z1, 0.08)
        if (n > 1) w.rect('white', s - 0.09, s + 0.09, z0, z1, 0.11)
        continue
      }
      reveal(P.white, w, o, -0.1); pierced(P.window, w, o, [], -0.1)
      for (const e of [-1, 1]) w.rect('white', s + e * (h - 0.04) - 0.04, s + e * (h - 0.04) + 0.04, z0, z1, -0.06)
      if (n > 1) w.block('white', s - 0.09, s + 0.09, z0, z1, -0.1, 0)
      w.rect('white', s - h, s + h, (z0 + (bar ?? z1)) / 2 - 0.03, (z0 + (bar ?? z1)) / 2 + 0.03, -0.07); if (bar) w.rect('white', s - h, s + h, bar - 0.05, bar + 0.05, -0.05)
      w.block('white', s - h - 0.24, s + h + 0.24, z1 + 0.03, z1 + 0.17, 0, 0.08, true); w.block('white', s - h - 0.16, s + h + 0.16, z0 - 0.12, z0, 0, 0.09, true)
      if (shut) { const [b, a, c] = shut; for (const e of [-1, 1]) { const p = s + e * (h + 0.05 + b / 2); w.block('shutter', p - b / 2, p + b / 2, a, c, 0, 0.06, true) }; if (a < z0 - 0.3) w.rect('white', s - h, s + h, a + 0.05, z0 - 0.12, 0.03) }
    }
  }
  /** A pointed attic window in a white hood, with its little shutters. */
  const gothic = (w: Wall, s: number, z0: number, z1: number) => {
    const o = pointed(s, 0.21, z0, z1, 0.42, 3), f = pointed(s, 0.32, z0 - 0.08, z1 + 0.16, 0.58, 3)
    if (!detail) { pierced(P.white, w, f, [], 0.04); pierced(P.window, w, o, [], 0.08); return }
    pierced(P.window, w, o, [], 0.02); band(P.white, w, o, f, 0.05, 0); w.block('white', s - 0.42, s + 0.42, z0 - 0.14, z0, 0, 0.09, true); w.rect('white', s - 0.2, s + 0.2, z0 + 0.4, z0 + 0.45, 0.03)
    for (const e of [-1, 1]) { const q: Pt[] = [[s + e * 0.34, z0], [s + e * 0.6, z0], [s + e * 0.6, z1 - 0.02], [s + e * 0.34, z1 - 0.45]]; pierced(P.shutter, w, e > 0 ? q : [...q].reverse(), [], 0.05) }
  }
  /** Barge board along a gable's edge in the wall's plane, and its underside back to the house. */
  const barge = (w: Wall, outer: Pt[], inner: Pt[]) => {
    band(P.white, w, inner, outer, 0, 0, 'line')
    for (let i = 0; i + 1 < inner.length; i++) P.white.quad(w.p(...inner[i], -O), w.p(...inner[i], 0), w.p(...inner[i + 1], 0), w.p(...inner[i + 1], -O))
  }
  /** Eaves: fascia and soffit along a run of corners, each paired with one on the wall. */
  const eaves = (run: [XY, XY][]) => { for (let i = 0; i + 1 < run.length; i++) { const [[a, c], [b, d]] = [run[i], run[i + 1]], w = k.wall(a, b); w.rect('white', 0, w.L, SOFFIT, E); P.white.quad([...c, SOFFIT], [...d, SOFFIT], [...b, SOFFIT], [...a, SOFFIT]) } }

  // ---- Walls. East: three bays, the middle one under the front gable
  const e = facing(k, 'e', XF), first = { z0: 2.95, z1: 5.32, shut: [0.5, 2.45, 5.32] as [number, number, number] }, second = { z0: 6.52, z1: 8.62, shut: [0.5, 6.52, 8.62] as [number, number, number] }
  const attic = (s: number, a: number, b: number) => (detail ? [pointed(s, 0.21, a, b, 0.42, 3)] : [])
  const door = square(8.85, 0.6, DECK, 5.4)
  windows(e, [[YS, Z0], [11.3, Z0], [11.3, SOFFIT], [G + 2.13, SOFFIT], [G, 13.1], [G - 2.13, SOFFIT], [YS, SOFFIT]], [{ s: 3.8, h: 0.62, ...first }, { s: G, h: 0.62, ...first }, { s: 3.8, h: 0.62, ...second }, { s: G, h: 0.62, z0: 6.52, z1: 9.24, bar: 8.7, shut: [0.5, 6.52, 9.24] }, { s: 8.8, h: 0.62, ...second }], detail ? [...attic(G, 10.3, 11.3), door] : [])
  gothic(e, G, 10.3, 11.3)
  if (detail) { reveal(P.white, e, door, -0.15); e.rect('white', 8.25, 9.45, DECK, 5.4, -0.15); for (const s of [-0.3, 0.3]) pierced(P.window, e, square(8.85 + s, 0.16, 3.75, 5.1), [], -0.12); e.rect('shutter', 8.835, 8.865, DECK, 5.4, -0.12); for (const q of [-0.68, 0.68]) e.block('white', 8.85 + q - 0.08, 8.85 + q + 0.08, DECK, 5.4, 0, 0.06); e.block('white', 7.95, 9.75, 5.4, 5.55, 0, 0.1, true) }
  else { e.rect('white', 8.12, 9.58, DECK, 5.5, 0.05); for (const s of [-0.3, 0.3]) e.rect('window', 8.85 + s - 0.18, 8.85 + s + 0.18, 3.7, 5.1, 0.09) }
  e.rect('brick', 16.86, YN, Z0, SOFFIT)
  // The bay: canted sides and a front that rises into the clipped gable.
  const c1 = k.wall([XF, 11.3], [BX, 12.46]), c2 = k.wall([BX, 15.7], [XF, 16.86]), b = facing(k, 'e', BX)
  for (const w of [c1, c2]) windows(w, square(w.L / 2, w.L / 2, Z0, SOFFIT), [{ s: w.L / 2, h: 0.33, z0: 2.95, z1: 5.32, n: 1, shut: [0.36, 2.95, 5.32] }, { s: w.L / 2, h: 0.33, z0: 6.6, z1: 8.45, n: 1, shut: [0.36, 6.6, 8.45] }])
  windows(b, [[B - 1.62, Z0], [B + 1.62, Z0], [B + 1.62, 9.6], [B + 0.84, 11.3], [B - 0.84, 11.3], [B - 1.62, 9.6]], [{ s: B, h: 0.64, z0: 2.95, z1: 5.34, shut: [0.5, 2.95, 5.34] }, { s: B, h: 0.64, z0: 6.65, z1: 9.24, bar: 8.65, shut: [0.5, 6.65, 9.24] }], attic(B, 9.9, 10.85))
  gothic(b, B, 9.9, 10.85)
  // North: the addition's side, one window a floor each side of the chimney.
  const n = facing(k, 'n', YN)
  windows(n, [[-XF, Z0], [-XW, Z0], [-XW, SOFFIT], [-XF, SOFFIT]], [-10.55, -5.7].flatMap((s): Win[] => [{ s, h: 0.4, z0: 2.95, z1: 5.25, n: 1 }, { s, h: 0.4, z0: 6.45, z1: 8.4, n: 1 }]))
  k.wall([XW, YN], [XW, YS]).rect('brick', 0, YN - YS, Z0, SOFFIT)
  // South: gable end over a one-storey bay (nomination).
  const s = facing(k, 's', -YS)
  windows(s, [[XW, Z0], [XF, Z0], [XF, SOFFIT], [10.75, 9.1], [RX, 13.1], [6.4, SOFFIT], [XW, SOFFIT]], [{ s: RX, h: 0.62, z0: 6.75, z1: 9.24, bar: 8.7 }], attic(RX, 10.3, 11.3))
  gothic(s, RX, 10.3, 11.3)
  {
    const r: XY[] = [[RX - 1.7, YS], [RX - 0.95, 0], [RX + 0.95, 0], [RX + 1.7, YS]], o: XY[] = [[RX - 2, YS], [RX - 1.1, -0.25], [RX + 1.1, -0.25], [RX + 2, YS]]
    for (let i = 0; i < 3; i++) {
      const w = k.wall(r[i], r[i + 1]), f = k.wall(o[i], o[i + 1]); windows(w, square(w.L / 2, w.L / 2, Z0, 5.75), [{ s: w.L / 2, h: i === 1 ? 0.6 : 0.36, z0: 2.95, z1: 5.2, n: i === 1 ? 2 : 1 }])
      f.rect('white', 0, f.L, 5.7, 5.98); P.white.quad([...r[i], 5.7], [...r[i + 1], 5.7], [...o[i + 1], 5.7], [...o[i], 5.7])
    }
    const q = at(o, 5.98), [u, v]: V3[] = [[RX - 1.2, YS, 6.4], [RX + 1.2, YS, 6.4]]
    sheet('roof', [q[1], q[2], v, u]); sheet('roof', [q[0], q[1], u]); sheet('roof', [q[2], q[3], v])
  }
  if (detail) {
    for (const [w, a, z] of [[e, YS + 0.2, SOFFIT], [e, 10.63, SOFFIT], [e, 11.12, SOFFIT], [e, 17.38, SOFFIT], [n, -XF + 0.2, SOFFIT], [n, -7.9, SOFFIT], [n, -XW - 0.2, SOFFIT], [s, XF - 0.2, SOFFIT], [s, XW + 0.2, SOFFIT]] as [Wall, number, number][]) w.block('brick', a - 0.17, a + 0.17, Z0, z, 0, 0.09)
    for (const [w, a, c] of [[e, YS, 7.5], [n, -XF, -XW], [s, XW, 6.5]] as [Wall, number, number][]) w.block('brick', a, c, Z0, 2.0, 0, 0.12)
  }

  // ---- Roof: a steep ridge across the front, two front gables, one to the south, a flat deck behind
  const t = 8.72, zt = E + ((XF + O - t) * (R - E)) / 3.7, yt = (R - zt) / 2.245, x = XF + O, X = BX + O, y0 = YS - O, y1 = YN + O, xw = XW - O
  const ridgeG: V3 = [RX, G, R], ridgeB: V3 = [RX, B, R], T: V3 = [9.43, 5.79, 12.29], V: V3 = [10.5, y0, 9.75], end: V3 = [RX, y0, R]
  sheet('roof', [[x, G - 2.13, E], [x, G, R], ridgeG]); sheet('roof', [[x, G + 2.13, E], [x, G, R], ridgeG])
  sheet('roof', [[x, G + 2.13, E], [x, 10.95, E], [t, B - yt, zt], ridgeB, ridgeG])
  sheet('roof', [[x, 17.21, E], [x, y1, E], [RX, 15.3, R], ridgeB, [t, B + yt, zt]])
  for (const g of [-1, 1]) { sheet('roof', [[X, B + g * 1.96, E], [X, B + g * 0.868, 11.45], [12.3, B, R], ridgeB, [t, B + g * yt, zt]]); sheet('roof', [[X, B + g * 1.96, E], [x, B + g * 3.13, E], [t, B + g * yt, zt]]) }
  sheet('roof', [[X, B - 0.868, 11.45], [X, B + 0.868, 11.45], [12.3, B, R]])
  sheet('roof', [[x, y0, E], [x, G - 2.13, E], T, V]); sheet('roof', [V, T, ridgeG, end])
  sheet('roof', [[6.4, y0, E], end, [RX, 4.5, R]]); sheet('roof', [[xw, y0, E], [6.4, y0, E], [RX, 4.5, R], [5.8, 4.5, R]])
  sheet('roof', [[xw, y0, E], [5.8, 4.5, R], [5.8, 15.3, R], [xw, y1, E]]); sheet('roof', [[xw, y1, E], [5.8, 15.3, R], [RX, 15.3, R], [x, y1, E]])
  sheet('white', at(rect(5.8, RX, 4.5, 15.3), R))
  eaves([[[x, y0], [XF, YS]], [[x, G - 2.13], [XF, G - 2.13]]])
  eaves([[[x, G + 2.13], [XF, G + 2.13]], [[x, 10.95], [XF, 11.3]], [[X, B - 1.96], [BX, 12.46]]])
  eaves([[[X, B + 1.96], [BX, 15.7]], [[x, 17.21], [XF, 16.86]], [[x, y1], [XF, YN]], [[xw, y1], [XW, YN]], [[xw, y0], [XW, YS]], [[6.4, y0], [6.4, YS]]])
  { const w = facing(k, 's', -y0); pierced(P.white, w, [[10.5, 9.4], [x, SOFFIT], [x, E], [10.5, 9.75]], []); P.white.quad([10.4, YS, 9.4], [XF, YS, SOFFIT], [x, y0, SOFFIT], [10.4, y0, 9.4]) }
  barge(facing(k, 'e', x), [[G + 2.27, SOFFIT], [G, R], [G - 2.27, SOFFIT]], [[G + 1.98, SOFFIT], [G, 12.8], [G - 1.98, SOFFIT]])
  barge(facing(k, 'e', X), [[B + 2.08, SOFFIT], [B + 0.868, 11.45], [B - 0.868, 11.45], [B - 2.08, SOFFIT]], [[B + 1.8, SOFFIT], [B + 0.73, 11.22], [B - 0.73, 11.22], [B - 1.8, SOFFIT]])
  barge(facing(k, 's', -y0), [[10.62, 9.53], [RX, R], [6.27, SOFFIT]], [[10.4, 9.4], [RX, 12.8], [6.56, SOFFIT]])
  // The soffit runs on to the foot of each barge board.
  for (const [a0, a1, f] of [[G - 2.27, G - 1.98, XF], [G + 1.98, G + 2.27, XF], [B - 2.08, B - 1.8, BX], [B + 1.8, B + 2.08, BX]]) P.white.quad([f, a0, SOFFIT], [f, a1, SOFFIT], [f + O, a1, SOFFIT], [f + O, a0, SOFFIT])
  P.white.quad([6.27, YS, SOFFIT], [6.56, YS, SOFFIT], [6.56, y0, SOFFIT], [6.27, y0, SOFFIT])

  // ---- Chimneys
  for (const [r, z, c] of [[rect(6.9, 7.8, 16.45, 17.75), 9.2, 13.4], [rect(4.15, 5.05, 4.4, 5.3), 11, 13.9]] as [XY[], number, number][]) { k.box(r, z, c - 0.12, 'brick'); k.box(detail ? k.inset(r, -0.07) : r, c - (detail ? 0.25 : 0.12), c, 'brick', 'brick', detail) }

  // ---- Porch, with a stair at its south half
  {
    const f = facing(k, 'e', 14.0), r = rect(XF, 14.21, 7.19, 13.06), pr = rect(XF, 14.0, 7.5, 12.55)
    k.box(pr, Z0, DECK - 0.28, 'brick'); k.box(k.inset(pr, detail ? -0.04 : 0), DECK - 0.28, DECK, 'white')
    k.ring(r).forEach((w, i) => { if (i < 3) w.rect('white', 0, w.L, 5.55, 5.86) }); P.white.cap(at(r, 5.55), false)
    sheet('roof', [[14.21, 7.19, 5.86], [14.21, 13.06, 5.86], [XF, 12.3, 6.25], [XF, 7.95, 6.25]]); sheet('roof', [[14.21, 7.19, 5.86], [XF, 7.95, 6.25], [XF, 7.19, 5.86]]); sheet('roof', [[14.21, 13.06, 5.86], [XF, 13.06, 5.86], [XF, 12.3, 6.25]])
    const ys = [7.65, 10.12, 12.42]
    if (detail) k.box(rect(13.7, 13.9, 7.55, 12.52), 5.3, 5.56, 'white', 'white', true)
    for (const y of ys) { k.box(rect(13.7, 13.9, y - 0.1, y + 0.1), DECK, 5.55, 'white'); if (detail) { k.box(rect(13.66, 13.94, y - 0.14, y + 0.14), DECK, 2.7, 'white'); for (const z of [5.12]) k.box(rect(13.67, 13.93, y - 0.13, y + 0.13), z, z + 0.1, 'white', 'white', true) } }
    if (detail) { const q = facing(k, 'e', 13.9); for (const y of ys) q.block('white', y - 0.06, y + 0.06, 5.22, 5.55, 0, 0.26, true); for (let i = 1; i < 12; i++) if (i % 6) q.block('white', 7.65 + i * 0.4 - 0.035, 7.65 + i * 0.4 + 0.035, 5.45, 5.55, 0, 0.16, true) }
    const m = detail ? 7 : 3, run = 1.75, rise = (DECK - 1.02) / (m + 1)
    for (let i = 1; i <= m; i++) { const d0 = ((i - 1) * run) / m, d1 = (i * run) / m, z = DECK - i * rise; f.rect('white', 7.72, 10.05, Z0 + (i < m ? 1 : 0) * (z - rise - Z0), z, d1); f.level(detail ? 'shutter' : 'white', 7.72, 10.05, z, d0, d1); for (const [q, up] of [[7.72, false], [10.05, true]] as [number, boolean][]) f.cross('white', q, Z0, z, d0, d1, up) }
    if (detail) {
      /** A rail with balusters from (x, z) to (x, z) at y, or along y. */
      const rail = (p: V3, q: V3, count: number) => {
        const L = Math.hypot(q[0] - p[0], q[1] - p[1]), u: XY = [(q[0] - p[0]) / L, (q[1] - p[1]) / L], v: XY = [-u[1] * 0.045, u[0] * 0.045]
        const bar = (h: number, g: number) => { const c = (a: V3) => [[-1, 0], [1, 0], [1, g], [-1, g]].map(([o, z]): V3 => [a[0] + v[0] * o, a[1] + v[1] * o, a[2] + h + z]); const [A, C] = [c(p), c(q)]; for (let j = 0; j < 4; j++) { const l = (j + 1) % 4; P.white.quad(A[j], A[l], C[l], C[j]) } }
        bar(-0.07, 0.07); bar(-0.72, 0.06)
        for (let i = 0; i < count; i++) { const a = (i + 0.5) / count, c: XY = [p[0] + u[0] * L * a, p[1] + u[1] * L * a], z = p[2] + (q[2] - p[2]) * a; for (const w of k.ring(rect(c[0] - 0.028, c[0] + 0.028, c[1] - 0.028, c[1] + 0.028))) w.rect('white', 0, w.L, z - 0.68, z - 0.06) }
      }
      rail([13.8, 10.22, 3.3], [13.8, 12.32, 3.3], 12); rail([XF, 7.65, 3.3], [13.7, 7.65, 3.3], 10)
      for (const y of [7.62, 10.15]) { rail([13.9, y, 3.3], [15.68, y, 2.02], 8); k.box(rect(15.62, 15.82, y - 0.1, y + 0.1), Z0, 2.12, 'white'); k.box(rect(15.58, 15.86, y - 0.14, y + 0.14), 2.12, 2.2, 'white', 'white', true) }
      // Lantern over the steps, on its rod through the cap.
      turned(P.iron, [13.0, 8.85], [[0.02, 5.05], [0.02, 5.55]], 4, false); turned(P.lantern, [13.0, 8.85], [[0.1, 4.62], [0.13, 4.95]], 6, false); turned(P.iron, [13.0, 8.85], [[0.16, 4.95], [0.05, 5.08]], 6); P.iron.cap(at(rect(12.9, 13.1, 8.75, 8.95), 4.62), false)
      for (const [fx, fy, fz] of [[x - 0.05, G, R], [12.3, B, R], [RX, y0 + 0.05, R]]) turned(P.roof, [fx, fy], [[0.09, fz - 0.1], [0.05, fz + 0.15], [0.08, fz + 0.22], [0.015, fz + 0.45]], 4)
      for (const y of [7.6, 9.85]) turned(P.roof, [RX, y], [[0.06, R - 0.1], [0.06, R + 0.35], [0.13, R + 0.36], [0.13, R + 0.48]], 6)
    }
  }

  // ---- Rear: a two-storey frame wing and one-storey parts, plain
  {
    const w0 = rect(-2.1, XW, 2.2, 9.8), y = 6, ze = 7.4, zr = 10.2
    k.ring(w0).forEach((w, i) => { if (i === 1) return; if (i === 3) pierced(P.siding, w, [[0, Z0], [w.L, Z0], [w.L, ze], [w.L / 2, zr], [0, ze]], []); else w.rect('siding', 0, w.L, Z0, ze) })
    for (const g of [-1, 1]) { const q: V3[] = [[-2.4, y + g * 4.1, ze - 0.2], [4, y + g * 4.1, ze - 0.2], [4, y, zr + 0.04], [-2.4, y, zr + 0.04]]; sheet('shingle', q); sheet('white', q.map(([a, b, c]): V3 => [a, b, c - 0.14]), false); (g > 0 ? k.wall([4, y + 4.1], [-2.4, y + 4.1]) : k.wall([-2.4, y - 4.1], [4, y - 4.1])).rect('white', 0, 6.4, ze - 0.34, ze - 0.2) }
    { const w = facing(k, 'w', 2.4, 0), q: Pt[] = [[-y - 4.1, ze - 0.2], [-y, zr + 0.04], [-y + 4.1, ze - 0.2]].reverse() as Pt[]; band(P.white, w, q.map(([a, z]): Pt => [a, z - 0.14]), q, 0, 0, 'line') }
    const low = (r: XY[], z0: number, z1: number, axis: 0 | 1) => { const [a, , c] = r, m: V3[] = axis ? [[(a[0] + c[0]) / 2, a[1], z1], [(a[0] + c[0]) / 2, c[1], z1]] : [[a[0], c[1], z1], [c[0], c[1], z1]]
      k.ring(r).forEach((w, i) => { const gable = axis ? i % 2 === 0 : i % 2 === 1; pierced(P.siding, w, gable ? (axis ? [[0, Z0], [w.L, Z0], [w.L, z0], [w.L / 2, z1], [0, z0]] : [[0, Z0], [w.L, Z0], [w.L, i === 1 ? z1 : z0], [0, i === 1 ? z0 : z1]]) : square(w.L / 2, w.L / 2, Z0, !axis && i === 2 ? z1 : z0), []) })
      if (axis) { sheet('shingle', [[a[0], a[1], z0], m[0], m[1], [a[0], c[1], z0]]); sheet('shingle', [[c[0], a[1], z0], [c[0], c[1], z0], m[1], m[0]]) } else sheet('shingle', [[a[0], a[1], z0], [c[0], a[1], z0], m[1], m[0]]) }
    low(rect(-7.6, -2.1, 2.2, 10.5), 4.2, 5.8, 1); low(rect(-10.5, XW, 0, 2.2), 3.9, 4.8, 0)
  }

  // ---- NEIGHBOUR: the separate white house on the same outline, plain
  {
    const x0 = -13.3, x1 = 1.5, ya = -14.8, yb = -6, ze = 7.85, zr = 12.5, o = 0.5, ym = (ya + yb) / 2, body = rect(x0, x1, ya, yb), gy = -12.34, gz = 10.05
    const w = facing(k, 'e', x1)
    k.ring(body).forEach((q, i) => { if (i !== 1) q.rect('siding', 0, q.L, Z0, ze - 0.2) })
    pierced(P.siding, w, [[ya, Z0], [yb, Z0], [yb, ze - 0.2], [gy + 2.1, ze - 0.2], [gy, gz - 0.15], [gy - 2.1, ze - 0.2], [ya, ze - 0.2]], [])
    for (const [c, h, z0, z1] of [[-12.0, 0.95, 5.65, 7.0], [-8.75, 0.45, 5.6, 7.1], [-9.4, 0.45, 2.7, 4.3], [-7.4, 0.45, 2.7, 4.3], [-11.3, 0.5, 2.1, 4.3]]) { w.rect('white', c - h - 0.12, c + h + 0.12, z0 - 0.12, z1 + 0.14, 0.04); w.rect('window', c - h, c + h, z0, z1, 0.08) }
    const r = k.inset(body, -o), [a, b2, c, d] = at(r, ze), rs: V3[] = [[-9.3, ym, zr], [-3.6, ym, zr]]
    sheet('shingle', [a, b2, rs[1], rs[0]]); sheet('shingle', [b2, c, rs[1]]); sheet('shingle', [c, d, rs[0], rs[1]]); sheet('shingle', [d, a, rs[0]])
    const inner = at(body, ze - 0.2), low = at(r, ze - 0.2); k.ring(r).forEach((q, i) => { q.rect('white', 0, q.L, ze - 0.2, ze); const j = (i + 1) % 4; P.white.quad(inner[i], inner[j], low[j], low[i]) })
    // East gable and dormer.
    const X1 = x1 + o + 0.04, ex = (z: number) => x1 + o - ((z - ze) * (x1 + o + 3.6)) / (zr - ze), f = facing(k, 'e', X1)
    for (const g of [-1, 1]) sheet('shingle', [[X1, gy + g * 2.4, ze], [X1, gy, gz], [ex(gz), gy, gz]])
    band(P.white, f, [[gy + 1.95, ze], [gy, gz - 0.36], [gy - 1.95, ze]], [[gy + 2.4, ze], [gy, gz], [gy - 2.4, ze]], 0, 0, 'line'); f.rect('white', gy - 2.4, gy + 2.4, ze - 0.24, ze, 0.02)
    pierced(P.siding, f, [[gy - 1.98, ze], [gy + 1.98, ze], [gy, gz - 0.34]], [], -0.03); pierced(P.window, f, Array.from({ length: 6 }, (_, i): Pt => [gy + 0.45 * Math.cos((i * Math.PI) / 5), 8.3 + 0.45 * Math.sin((i * Math.PI) / 5)]), [], 0)
    { const D = facing(k, 'e', 1.0), y = -9.1, h = 1.15; k.box(rect(-1, 1.0, y - h, y + h), 8.4, 9.5, 'white'); D.rect('window', y - 0.98, y + 0.98, 8.82, 9.38, 0.03); sheet('shingle', [[1.3, y - h - 0.25, 9.62], [1.3, y + h + 0.25, 9.62], [-0.8, y + h + 0.25, 10.4], [-0.8, y - h - 0.25, 10.4]]); k.wall([1.3, y - h - 0.25], [1.3, y + h + 0.25]).rect('white', 0, 2 * h + 0.5, 9.48, 9.62); for (const g of [-1, 1]) { const q = facing(k, g > 0 ? 'n' : 's', g * y + h + 0.25), m = -g; const pts: Pt[] = [[m * 1.3, 9.48], [m * -0.8, 10.26], [m * -0.8, 10.4], [m * 1.3, 9.62]]; pierced(P.white, q, g > 0 ? pts : [...pts].reverse(), []) } }
    // Porch across the front on round columns, in pairs.
    const p = rect(x1, 5.0, -14.4, -5.6), pr = rect(x1, 4.9, -14.2, -5.8)
    k.box(pr, Z0, 2.0, 'white'); k.ring(p).forEach((q, i) => { if (i < 3) q.rect('white', 0, q.L, 4.4, 4.98) }); P.white.cap(at(p, 4.4), false); sheet('shingle', [[5, -14.4, 4.98], [5, -5.6, 4.98], [x1, -5.9, 5.45], [x1, -14.1, 5.45]]); for (const [u, v] of [[-14.4, -14.1], [-5.6, -5.9]]) sheet('shingle', [[5, u, 4.98], [x1, u, 4.98], [x1, v, 5.45]])
    for (const y of detail ? [-13.85, -13.3, -10.85, -10.25, -9.8, -9.3, -6.1] : [-13.7, -10.5, -9.5, -6.1]) turned(P.white, [4.6, y], [[0.17, 2.0], [0.14, 4.4]], detail ? 8 : 5, false)
  }

  for (const p of new Set(Object.values(P))) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] -= Z0
  return k
}

if (import.meta.main) {
  const id = 'gso-dixon-leftwich-house'
  for (const d of [false, true]) {
    const k = build(d)
    if (!d) for (const m of ['shutter', 'shingle']) delete k.parts[m]
    await k.write(id, `${id}${d ? '.detail' : ''}.glb`, 0, 0)
  }
}
