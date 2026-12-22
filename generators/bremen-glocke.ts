/**
 * Die Glocke, Bremen (53.07507, 8.80925; OSM way 374115119, Q1213067).
 *
 * The concert house by Walter Goerig, 1926-1928, on the south side of the
 * cathedral: a tall hall wing running north-south whose stepped street gable
 * stands behind a skirt roof over five pointed doors; a west wing with its own
 * stepped gable and a stone oriel; a corner block with a porch of four pointed
 * arches; a cloister walk on the north and an octagonal stair tower on the
 * east. Dark brick, sandstone trim, green copper roofs.
 *
 * Frame: metres; the code is written in bremen-dom.ts' frame (bearing 6.8) and
 * shifted at the end to this model's anchor, the centroid of the OSM outline.
 * z = 0 is about 11.25 m above sea level.
 *
 * Measured
 *   Plan: OSM outline and building parts (c) OpenStreetMap contributors, ODbL.
 *   Eaves 10.5, ridges 27.6 (hall) and 20.2 (west wing, corner block), walk
 *     6.5, shaft 26.3: LoD2 building model, Landesamt GeoInformation Bremen,
 *     CC BY 4.0. https://gdi2.geo.bremen.de/inspire/download/LoD/data/LOD2_CITYGML_HB.zip
 *   Roof layout, vents, dormers, roof lights, cooling and solar panels: DOP20 orthophoto 2023, same
 *     source. https://geodienste.bremen.de/wms_dop20_2023
 *   Street fronts: camera fits to DieGlocke-01.jpg, Die Glocke am Abend.JPG and
 *     Die Glocke, Bremen-blaue-Stunde-2024-msu-8243-.jpg on the plan's corners
 *     and LoD2 eaves; window rows agree between photos within about 0.15 m.
 * Published: 1926-28 by Walter Goerig (the city's plaque, Infotafel - Glocke.jpg).
 * Counted: 5 doors, 5 bays and 6 figures on the gable, 4 lamps, 7 bays on the
 *   corner block, 5 on the west wing, 4 and 6 dormers, 3 vents.
 * Estimated: the south gable's tip, 28.7 (three fits give 26.9, 27.5 and 29.5;
 *   it stands clear of the ridge in two photos); the west gable's steps (one
 *   small photo); the octagon's eaves 12.4 and apex 16.3 (proportions of one
 *   photo; OSM says 14 and 18.5, missing in LoD2); the flat annexes on the
 *   east; the garden side's windows below the first two rows; the steps under
 *   the west wing's door, drawn as a plain landing.
 * Not seen in any photo, so plain: the cloister walk's garden walls, the east
 *   side south of the octagon.
 * Simplified: figures are turned shapes, the reliefs over the doors and in the
 *   grooves plain lozenges, brick patterns are one outline and its chevrons.
 * Low model: flat windows without surrounds, no figures, lamps or lettering.
 * Left out: posters, downpipes, gates, the porch's gilt inscription.
 *
 * Six materials; "brown-roof" is the corner block's top, tiles, copings, doors
 *   and the shadowed brick patterns.
 *
 * Seam with the cathedral: the shared line is y -19.4 in this frame (its house:
 *   y -28.1; its chapel: about -17.9). Walls here stop at y -20.05, -28.75 and
 *   -18.55; neither model draws the other's wall.
 *
 * Night: Bremer Glocke bei Nacht.jpg and Die Glocke am Abend.JPG show the gable
 * lit from the skirt roof and lights at the foot of the corner block's front.
 */
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { arch, at, band, bar, box, disc, ext, faceAt, facing, fan, lathe, mould, open, plane, plate, post, rect, relief, rim, ring, strip, type Cut, type Face, type XY } from './bremen-dom'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish, PALETTE } from './palette'

const ID = 'bremen-glocke'
const AX = 15.163, AY = -45.153 // this model's anchor in the cathedral's frame; everything below is written in that frame
const E = 0, N = Math.PI / 2, W = Math.PI, S = -Math.PI / 2
const EZ = 10.5 // eaves
const XW = 15.4, XE = 38.6, RX = 26.9, RZ = 27.6 // concert hall wing: walls, ridge
const YN = -20.05, YS = -68.3 // its north end, held back 0.65 from the cathedral's line (y -19.4), and the south gable's face
const WZ = 20.2, WN = -37.3, WS = -50.2, WY = -43.75, WX = -25.7 // west wing: ridge height, walls, ridge line, gable
const BX = -10.2, BS = -63.6, HX = -3.5, HY = -56.6 // corner block: walls and the edge of its flat top
const SB = 16.4 // the hall's west wall above the skirt roof, south of the corner block
const CN = -28.75, CS = -34.05, CX = -21.6, CZ = 6.5 // cloister walk, held back 0.65 from the cathedral's house (y -28.1)
const FS = -69.1, FM = -68.75, F0 = 17.7, F1 = 35.6 // street front, its set-back ends
const CC = 26.65 // the front's axis
const STEP = [18.3, 21.5, 24.8, 28.5, 31.8, 35] // gable steps
const GZ = [15.0, 17.0, 21.4, 25.1, 28.7] // their heights, outside to centre
const AXES = [20.3, 23.55, CC, 29.75, 33] // bays of gable and front
const sl = (RZ - EZ) / (RX - XW)
const hall = (x: number) => EZ + (RX - XW - Math.abs(x - RX)) * sl

type Mats = { brick: Part; stone: Part; cu: Part; dark: Part; white: Part; win: Part }
type Win = { c: number; z0: number; z1: number; w: number; n?: number; bars?: number[]; bare?: boolean }

export function build(D: boolean): Mats {
  const m: Mats = { brick: new Part(), stone: new Part(), cu: new Part(), dark: new Part(), white: new Part(), win: new Part() }
  const { brick, stone, cu, dark, white, win } = m
  const P = 0.07
  /** A wall with its windows: stone surround, white frame, glass. `bars` are transoms as fractions of the height, `n` lights across. */
  const wall = (f: Face, p: XY[], ws: Win[], more: Cut[] = []) => {
    if (!D) {
      plane(brick, f, p, 0, more.map((c: Cut) => c.p))
      for (const c of more) relief(c.m ?? brick, f, c.p, c.d, []), rim(c.side ?? brick, f, c.p, c.d, 0, true)
      for (const { c, z0, z1, w, bars = [0.5] } of ws) {
        plane(white, f, rect(c - w / 2 - 0.08, c + w / 2 + 0.08, z0 - 0.08, z1 + 0.08), P)
        const zs = [0, ...bars, 1]
        for (let i = 0; i + 1 < zs.length; i++) plane(win, f, rect(c - w / 2 + 0.12, c + w / 2 - 0.12, z0 + zs[i] * (z1 - z0) + 0.1, z0 + zs[i + 1] * (z1 - z0) - 0.1), 2 * P)
      }
      return
    }
    relief(brick, f, p, 0, [...more, ...ws.map(({ c, z0, z1, w, bare }: Win): Cut => ({ p: rect(c - w / 2, c + w / 2, z0, z1), d: -0.24, m: win, side: bare ? brick : stone, lip: bare ? 0 : 0.07 }))])
    for (const { c, z0, z1, w, n = 2, bars = [0.5], bare } of ws) {
      const q = rect(c - w / 2, c + w / 2, z0, z1), F = -0.16, h = z1 - z0
      if (!bare) mould(stone, f, [...q.slice(1), q[0], q[1]], 0.13, 0.07)
      for (const x of [c - w / 2 + 0.055, c + w / 2 - 0.055]) strip(white, f, [x, z0], [x, z1], 0.11, F)
      for (const z of [z0 + 0.055, ...bars.map((b: number) => z0 + b * h), z1 - 0.055]) strip(white, f, [c - w / 2 + 0.11, z], [c + w / 2 - 0.11, z], 0.11, F)
      for (let i = 1; i < n; i++) strip(white, f, [c - w / 2 + (w * i) / n, z0 + 0.11], [c - w / 2 + (w * i) / n, z1 - 0.11], 0.09, F + 0.02)
      if (h > 1.8 && n > 1) for (const z of [0, ...bars].map((b: number, i: number) => z0 + h * (b + ([...bars, 1][i] - b) / 2))) strip(white, f, [c - w / 2 + 0.11, z], [c + w / 2 - 0.11, z], 0.05, F + 0.02)
    }
  }
  /** Stone cornice and copper gutter along an eave; `a`, `b` are the ends' overlaps. */
  const eave = (f: Face, u0: number, u1: number, a = 0, b = 0, z = EZ, st = true) => {
    if (st) box(stone, f, u0 - a * 0.16, u1 + b * 0.16, z - 0.62, z - 0.2, 0, 0.16)
    ext(cu, f, [[0, z - 0.2], [0.42, z - 0.2], [0.42, z - 0.04], [0, z + 0.02]], u0 - a * 0.42, u1 + b * 0.42, [3])
  }
  const string = (f: Face, u0: number, u1: number, z: number, d = 0.1) => { if (D) box(stone, f, u0, u1, z - 0.09, z + 0.09, 0, d) }
  const plinth = (f: Face, u0: number, u1: number, z = 1.0, a = 0, b = 0) => box(stone, f, u0 - a * 0.1, u1 + b * 0.1, 0, z, 0, 0.1, 'b')
  const roof = (p: Part, q: V3[]) => facing(p, q, [q[0][0], q[0][1], 1e4])
  const n = D ? 5 : 2

  // ---------------------------------------------------------------- roofs
  roof(cu, [[XW, YN, EZ], [RX, YN, RZ], [RX, WY, RZ], [21.92, WY, WZ], [XW, WN, EZ]])
  roof(cu, [[21.92, WY, WZ], [RX, WY, RZ], [RX, HY, RZ], [21.92, HY, WZ]])
  roof(cu, [[21.92, HY, WZ], [RX, HY, RZ], [RX, YS + 0.5, RZ], [SB, YS + 0.5, hall(SB)], [SB, BS + (SB - XW) * (HY - BS) / 6.523, hall(SB)]])
  roof(cu, [[XE, YN, hall(XE)], [RX, YN, RZ], [RX, YS + 0.5, RZ], [XE, YS + 0.5, hall(XE)]])
  roof(cu, [[WX, WN, EZ], [XW, WN, EZ], [21.92, WY, WZ], [WX, WY, WZ]])
  roof(cu, [[WX, WS, EZ], [BX, WS, EZ], [HX, WY, WZ], [WX, WY, WZ]])
  roof(cu, [[BX, WS, EZ], [HX, WY, WZ], [HX, HY, WZ], [BX, BS, EZ]])
  roof(cu, [[BX, BS, EZ], [HX, HY, WZ], [21.92, HY, WZ], [SB, BS + (SB - XW) * (HY - BS) / 6.523, hall(SB)], [SB, BS, EZ]])
  // the corner block's brown top: a terrace on the north, a low hip on the south
  const TY = -49.5, TZ = 20.95
  roof(dark, [[HX, WY, WZ], [21.92, WY, WZ], [21.92, TY, WZ], [HX, TY, WZ]])
  roof(dark, [[HX, HY, WZ], [22.1, HY, WZ], [22.6, TY - 1.2, TZ], [HX + 5.4, TY - 1.2, TZ]])
  roof(dark, [[HX, HY, WZ], [HX + 5.4, TY - 1.2, TZ], [HX, TY, WZ]])
  roof(dark, [[HX, TY, WZ], [HX + 5.4, TY - 1.2, TZ], [22.6, TY - 1.2, TZ], [22.1, TY, WZ]])
  ext(cu, faceAt(0, WY, N), [[-0.2, WZ - 0.25], [0.12, WZ - 0.25], [0.12, WZ + 0.3], [-0.2, WZ + 0.3]], -21.5, -HX)
  const flat = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) => post(p, (x0 + x1) / 2, (y0 + y1) / 2, (x1 - x0) / 2, (y1 - y0) / 2, z0, z1, 0, 't')
  if (D) {
    for (let i = 0; i < 2; i++) { flat(white, 1.6 + i * 5.2, 6.4 + i * 5.2, -48.4, -45.7, WZ, WZ + 1.1); for (let k = 0; k < 4; k++) roof(dark, [[2.0 + i * 5.2 + k * 1.1, -47.9, WZ + 1.17], [2.7 + i * 5.2 + k * 1.1, -47.9, WZ + 1.17], [2.7 + i * 5.2 + k * 1.1, -46.2, WZ + 1.17], [2.0 + i * 5.2 + k * 1.1, -46.2, WZ + 1.17]]) }
    flat(cu, 4.6, 5.8, -53.2, -50.6, WZ, WZ + 1.5)
    flat(win, 11.6, 14.2, -55.3, -51.2, WZ, WZ + 1.05)
    flat(win, -2.6, -1.0, -48.6, -46.2, WZ, WZ + 0.5)
    // roof lights in the west wing's north slope
    for (const [x, w] of [[0.3, 4.6], [6.6, 3.4], [12, 3]]) { const z = (y: number) => EZ + ((WN - y) * (WZ - EZ)) / (WN - WY) + 0.09; roof(win, [[x - w / 2, -38.2, z(-38.2)], [x + w / 2, -38.2, z(-38.2)], [x + w / 2, -39.1, z(-39.1)], [x - w / 2, -39.1, z(-39.1)]]) }
  }
  // copper vents astride the hall's ridge
  for (const y of [-26.1, -38.5, -51.5]) {
    flat(cu, RX - 0.8, RX + 0.8, y - 0.8, y + 0.8, RZ - 1.4, RZ + 0.5)
    if (D) for (const a of [E, N, W, S]) { const f = faceAt(RX + 0.8 * Math.cos(a), y + 0.8 * Math.sin(a), a); for (let k = 0; k < 4; k++) if (a === E || a === W || k > 1) strip(dark, f, [-0.62, RZ - 0.85 + k * 0.3], [0.62, RZ - 0.85 + k * 0.3], 0.13, P) }
    m.cu.loft([[[RX - 1, y - 1, RZ + 0.45], [RX + 1, y - 1, RZ + 0.45], [RX + 1, y + 1, RZ + 0.45], [RX - 1, y + 1, RZ + 0.45]], [[RX - 0.12, y - 0.12, RZ + 1], [RX + 0.12, y - 0.12, RZ + 1], [RX + 0.12, y + 0.12, RZ + 1], [RX - 0.12, y + 0.12, RZ + 1]]])
    cu.cap([[RX - 1, y - 1, RZ + 0.45], [RX + 1, y - 1, RZ + 0.45], [RX + 1, y + 1, RZ + 0.45], [RX - 1, y + 1, RZ + 0.45]], false)
    cu.cap([[RX - 0.12, y - 0.12, RZ + 1], [RX + 0.12, y - 0.12, RZ + 1], [RX + 0.12, y + 0.12, RZ + 1], [RX - 0.12, y + 0.12, RZ + 1]], true)
  }

  // ---------------------------------------------------------------- walls of the west wing and the corner block
  const tall = (c: number): Win => ({ c, z0: 6.45, z1: 9.05, w: 1.3 })
  const south = faceAt(0, WS, S), sAxes = [-23.8, -20.7, -17.5, -14.4, -11.6]
  wall(south, rect(WX, BX, 0, EZ), [...sAxes.map(tall), ...sAxes.filter((_: number, i: number) => i !== 3).map((c: number): Win => ({ c, z0: 2.1, z1: 4.65, w: 1.4 })), { c: -14.4, z0: 1.4, z1: 3.95, w: 1.4, bars: [0.72] }])
  plinth(south, WX, BX, 1.22); string(south, WX, BX, 6.2); eave(south, WX, BX, 0, 0)
  box(stone, south, -15.6, -13.2, 0, 1.32, 0.1, 1.5, 'b') // landing before the door
  // the corner block's porch: three pointed arches to the west, one round the corner
  const porch = (c: number): Cut => ({ p: arch(c, 0.98, 0.02, 2.0, 3.75, n), d: -0.9, m: brick, side: brick })
  const west = faceAt(BX, 0, W)
  wall(west, rect(-WS, -BS, 0, EZ), [52.15, 55.35, 58.55, 61.75].map(tall).concat(D ? [] : [{ c: 52.6, z0: 1.4, z1: 2.6, w: 1.1, bars: [] }]), [...[55.5, 58.8, 62.0].map(porch), ...(D ? [{ p: arch(52.6, 0.85, 1.22, 2.1, 3.65, n), d: -0.16, m: brick, in: [{ p: rect(52.05, 53.15, 1.4, 2.6), d: -0.4, m: win, side: stone }] }] : [])])
  if (D) for (const [a, b] of [[[52.6, 1.4], [52.6, 2.6]], [[52.1, 1.4], [52.1, 2.6]], [[53.1, 1.4], [53.1, 2.6]], [[52.15, 1.45], [53.05, 1.45]], [[52.15, 2.55], [53.05, 2.55]]] as [XY, XY][]) strip(white, west, a, b, 0.1, -0.32)
  const front = faceAt(0, BS, S), fAxes = [0, 1, 2, 3, 4, 5, 6].map((i: number) => -5.1 + 3.15 * i)
  wall(front, rect(BX, XW - 0.3, 0, EZ), [...fAxes.map(tall), ...fAxes.map((c: number): Win => ({ c, z0: 1.35, z1: 2.5, w: 1.25, bars: [] }))], [porch(-8.2)])
  for (const [f, cs] of [[west, [55.5, 58.8, 62.0]], [front, [-8.2]]] as [Face, number[]][]) for (const c of cs) {
    if (D) mould(dark, f, open(arch(c, 0.98, 0.02, 2.0, 3.75, n)), 0.22, 0.17)
    plate(white, f, rect(c - 0.8, c + 0.8, 0.02, 3.0), -0.9, -0.8)
    plane(win, f, rect(c - 0.62, c + 0.62, 0.15, 2.8), -0.72)
    if (D) for (const u of [-0.6, 0, 0.6]) strip(white, f, [c + u, 0.15], [c + u, 2.8], 0.08, -0.65)
  }
  plinth(west, -WS, 54.5, 1.22); plinth(front, -7.2, XW - 0.3, 1.0)
  for (const [a, b] of [[56.5, 57.8], [59.8, 61], [63, 63.6]]) plinth(west, a, b, 1.22)
  plinth(front, BX, -9.2)
  eave(west, -WS, -BS, -1, 1); eave(front, BX, XW - 0.3, 1, 0)
  string(west, -WS, -BS, 6.2); string(front, BX - 0.1, XW - 0.3, 6.2)
  for (const c of fAxes) { // tall brick fields between plaster strips, a lozenge in each
    for (const u of [-0.74, 0.74]) if (D) box(stone, front, c + u - 0.07, c + u + 0.07, 1.0, 6.11, 0, 0.08, 'b'); else plane(stone, front, rect(c + u * 1.15 - 0.09, c + u * 1.15 + 0.09, 1.0, 6.2), P)
    if (D) { plate(stone, front, [[c - 0.3, 4.55], [c, 4.25], [c + 0.3, 4.55], [c + 0.3, 5.1], [c, 5.4], [c - 0.3, 5.1]], 0, 0.09); plane(dark, front, [[c - 0.15, 4.65], [c, 4.5], [c + 0.15, 4.65], [c + 0.15, 5.0], [c, 5.15], [c - 0.15, 5.0]], 0.15) } else plane(stone, front, [[c - 0.3, 4.85], [c, 4.3], [c + 0.3, 4.85], [c, 5.4]], P)
  }
  // north side: a garden front over the cloister walk
  const north = faceAt(0, WN, N), nAxes = [-23.8, -20.7, -17.5, -14.4, -11.2, -8, -4.8, -1.6, 1.6, 4.8, 8, 11.2]
  wall(north, rect(-XW, -WX, CZ, EZ), nAxes.map((c: number): Win => ({ c: -c, z0: 7.3, z1: 9.4, w: 1.2 })))
  eave(north, -XW, -WX, 0, 0)
  // dormers
  const dormer = (c: number, ny: number, y0: number) => {
    const f = faceAt(0, y0 + ny * -0.55, ny > 0 ? N : S), u = ny > 0 ? -c : c, z0 = EZ + 0.55, z1 = 12.35, back = -1.6
    plane(D ? stone : white, f, rect(u - 0.85, u + 0.85, z0, z1), 0)
    for (const s of [-1, 1]) facing(cu, [at(f, u + s * 0.85, z0, 0), at(f, u + s * 0.85, z1, 0), at(f, u + s * 0.85, z1, back)], at(f, u + s * 9, z1, 0))
    if (D) { plane(white, f, rect(u - 0.72, u + 0.72, z0 + 0.12, z1 - 0.1), 0.06); for (const s of [-1, 1]) plane(win, f, rect(u + s * 0.33 - 0.26, u + s * 0.33 + 0.26, z0 + 0.24, z1 - 0.22), 0.12) } else plane(win, f, rect(u - 0.65, u + 0.65, z0 + 0.2, z1 - 0.18), P)
    const e: V3[] = [at(f, u - 1.15, z1 - 0.04, 0.25), at(f, u + 1.15, z1 - 0.04, 0.25), at(f, u + 1.15, z1 - 0.04, -1.55), at(f, u - 1.15, z1 - 0.04, -1.55)], t = at(f, u, z1 + 0.62, -0.55), t2 = at(f, u, z1 + 0.62, -2.3)
    roof(cu, [e[0], e[1], t]); roof(cu, [e[1], at(f, u + 1.15, z1 - 0.04, -1.85), t2, t]); roof(cu, [e[0], at(f, u - 1.15, z1 - 0.04, -1.85), t2, t]); fan(cu, [e[0], at(f, u - 1.15, z1 - 0.04, -1.55), at(f, u + 1.15, z1 - 0.04, -1.55), e[1]])
  }
  for (const c of [-20.7, -17.5, -14.4, -11.9]) dormer(c, -1, WS)
  for (const c of [-20.4, -17.3, -14.1, -11, -7.8, -4.7]) dormer(c, 1, WN)

  // ---------------------------------------------------------------- the west wing's stepped gable with its stone oriel
  const gw = faceAt(WX, 0, W), gc = -WY - 0.0, g0 = -WN, g1 = -WS
  const wg: XY[] = [[g0, 0], [g1, 0], [g1, 13.9], [g1 - 1.7, 13.9], [g1 - 1.7, 16.5], [g1 - 3.4, 16.5], [gc, 21.1], [g0 + 3.4, 16.5], [g0 + 1.7, 16.5], [g0 + 1.7, 13.9], [g0, 13.9]]
  const trio = [-1.15, 0, 1.15].map((u: number): Win => ({ c: gc + u, z0: 10.5, z1: 12.0, w: 0.9 }))
  wall(gw, wg, trio, D ? [{ p: arch(gc, 0.32, 15.5, 16.1, 16.6, 2), d: -0.3, m: dark, side: stone }] : [])
  if (!D) plane(stone, gw, rect(gc - 0.3, gc + 0.3, 15.5, 16.6), P)
  if (D) for (const { c } of trio) plate(stone, gw, [[c - 0.56, 12.16], [c + 0.56, 12.16], [c, 12.85]], 0, 0.1)
  rim(brick, gw, wg, -0.7, 0, false, (a: XY, b: XY) => (a[1] < 0.1 && b[1] < 0.1))
  plane(brick, gw, wg.map(([u, z]: XY): XY => [u, Math.max(z, EZ - 0.5)]).slice(0), -0.7, [], true)
  if (D) for (let i = 2; i < 10; i++) { const a = wg[i], b = wg[i + 1]; if (a && b && Math.abs(a[0] - b[0]) > 0.1) bar(dark, gw, [a[0] + 0.0, a[1] + 0.05], [b[0], b[1] + 0.05], 0.1, -0.78, 0.08, true, true) }
  // side walls of the gable below the eaves are the wing's own; copper hoods turn the corner at the eaves
  for (const [u0, u1] of [[g0 - 0.3, g0 + 1.75], [g1 - 1.75, g1 + 0.3]]) ext(cu, gw, [[0, EZ - 0.2], [0.5, EZ - 0.2], [0.5, EZ - 0.05], [0, EZ + 0.45]], u0, u1)
  const o0 = gc - 2.15, o1 = gc + 2.15, OD = 1.05
  box(stone, gw, o0, o1, 0, 9.75, 0, OD, 'b')
  ext(dark, gw, [[0, 9.75], [OD + 0.15, 9.75], [OD + 0.15, 9.95], [0, 10.35]], o0 - 0.15, o1 + 0.15, [3])
  for (const [z0, z1] of [[1.35, 4.05], [6.1, 8.95]]) {
    for (let i = 0; i < 3; i++) {
      const c = gc + (i - 1) * 1.4
      if (D) { plane(white, gw, rect(c - 0.56, c + 0.56, z0, z1), OD + 0.06); for (const s of [-1, 1]) for (const k of [0, 1]) plane(win, gw, rect(c + s * 0.27 - 0.21, c + s * 0.27 + 0.21, z0 + 0.1 + (k * (z1 - z0)) / 2, z0 + ((k + 1) * (z1 - z0)) / 2 - 0.08), OD + 0.12) } else plane(win, gw, rect(c - 0.52, c + 0.52, z0, z1), OD + P)
    }
    for (const s of [-1, 1]) { const f = faceAt(0, s > 0 ? -o0 : -o1, s > 0 ? N : S), u = s > 0 ? -(WX - OD / 2) : WX - OD / 2; plane(win, f, rect(u - 0.27, u + 0.27, z0, z1), P) }
  }
  if (D) {
    for (const z of [0.95, 4.35, 5.75, 9.2]) box(stone, gw, o0 - 0.08, o1 + 0.08, z - 0.09, z + 0.09, OD - 0.02, OD + 0.12)
    for (const u of [-2.05, -0.7, 0.7, 2.05]) box(stone, gw, gc + u - 0.1, gc + u + 0.1, 0.95, 9.2, OD - 0.02, OD + 0.17)
    for (let i = 0; i < 3; i++) { const c = gc + (i - 1) * 1.4; plate(dark, gw, disc(c, 5.05, 0.34, 8), OD, OD + 0.08); plate(stone, gw, disc(c, 5.05, 0.18, 6), OD + 0.08, OD + 0.16) }
  }

  // ---------------------------------------------------------------- cloister walk
  const gate: Cut = { p: arch(30.2, 1.0, 0.02, 2.2, 3.7, n), d: -1.4, m: dark, side: brick }
  wall(gw, rect(-CN, g0, 0, CZ + 0.45), [], [gate])
  rim(brick, gw, rect(-CN, g0, 0, CZ + 0.45), -0.4, 0, false, (a: XY, b: XY) => a[1] < 0.1 && b[1] < 0.1)
  fan(brick, [at(gw, g0, CZ, -0.4), at(gw, -CN, CZ, -0.4), at(gw, -CN, CZ + 0.45, -0.4), at(gw, g0, CZ + 0.45, -0.4)])
  if (D) ext(stone, gw, [[-0.46, CZ + 0.45], [0.06, CZ + 0.45], [0.06, CZ + 0.57], [-0.46, CZ + 0.57]], -CN, g0)
  wall(faceAt(0, CN, N), rect(-CX, -WX, 0, CZ), [])
  wall(faceAt(CX, 0, E), rect(CS, CN, 0, CZ), [])
  wall(faceAt(0, CS, N), rect(-XW, -CX, 0, CZ), [])
  roof(dark, [[WX, CN, CZ], [CX, CN, CZ], [CX, WN, CZ], [WX, WN, CZ]]); roof(dark, [[CX, CS, CZ], [XW, CS, CZ], [XW, WN, CZ], [CX, WN, CZ]])

  // ---------------------------------------------------------------- hall wing: garden side, north end, east side
  const garden = faceAt(XW, 0, W), gy = [22.2, 25.4, 28.6, 31.8]
  wall(garden, [[-YN, 0], [-CS, 0], [-CS, CZ], [-WN, CZ], [-WN, EZ], [-YN, EZ]], [...[...gy, 35.4].map((c: number): Win => ({ c, z0: 8.85, z1: 9.75, w: 1.15, bars: [] })), ...gy.flatMap((c: number): Win[] => [{ c, z0: 5.5, z1: 7.7, w: 1.25 }, { c, z0: 1.4, z1: 3.6, w: 1.25 }])])
  eave(garden, -YN, -WN, 0, 0, EZ, false); string(garden, -YN, -WN, 8.5)
  const nEnd = faceAt(0, YN, N)
  plane(brick, nEnd, [[-XE, 0], [-XW, 0], [-XW, EZ], [-RX, RZ], [-XE, hall(XE)]], 0)
  const NB = 35.1, NY = -18.55 // the corner beside the choir chapel reaches 1.5 m further
  plane(brick, faceAt(0, NY, N), [[-XE, 0], [-NB, 0], [-NB, hall(NB)], [-XE, hall(XE)]], 0)
  plane(brick, faceAt(NB, 0, W), rect(-NY, -YN, 0, hall(NB)), 0)
  roof(cu, [[NB, NY, hall(NB)], [XE, NY, hall(XE)], [XE, YN, hall(XE)], [NB, YN, hall(NB)]])
  const east = faceAt(XE, 0, E)
  plane(brick, east, rect(-65, NY, 0, hall(XE)), 0)
  eave(east, -24.4, NY, 0, 0, hall(XE), false)
  const annex = (x1: number, y0: number, y1: number, z: number) => { flat(brick, 36, x1, y0, y1, 0, z); flat(dark, 36, x1 - 0.25, y0 + 0.25, y1 - 0.25, z, z + 0.08) }
  annex(42.4, -30.4, -24.4, 11.6); annex(40.3, -53.95, -30.6, 11.3)
  if (D) for (let i = 0; i < 9; i++) roof(dark, [[38.4, -52.8 + i * 1.12, 11.5], [39.9, -52.8 + i * 1.12, 11.5], [39.9, -51.82 + i * 1.12, 11.5], [38.4, -51.82 + i * 1.12, 11.5]])
  // stair block with a cross roof, and its shaft
  const cr = (y: number) => (y < -62.2 ? hall(XE) + ((y + 68.75) * (WZ + 0.1 - hall(XE))) / 6.55 : y > -59 ? WZ + 0.1 - (y + 59) * 1.5 : WZ + 0.1)
  const XB = 41.4, XC = 40.1, yb = -64.45, yn = -53.95, xi = (z: number) => RX + (RZ - z) / sl - 0.05
  roof(cu, [[xi(cr(-68.75)), -68.75, cr(-68.75)], [XC, -68.75, cr(-68.75)], [XC, yb, cr(yb)], [xi(cr(yb)), yb, cr(yb)]])
  roof(cu, [[xi(cr(yb)), yb, cr(yb)], [XB, yb, cr(yb)], [XB, -62.2, cr(-62.2)], [xi(cr(-62.2)), -62.2, cr(-62.2)]])
  roof(dark, [[xi(WZ + 0.1), -62.2, WZ + 0.1], [XB, -62.2, WZ + 0.1], [XB, -59, WZ + 0.1], [xi(WZ + 0.1), -59, WZ + 0.1]])
  roof(cu, [[xi(WZ + 0.1), -59, WZ + 0.1], [XB, -59, WZ + 0.1], [XB, yn, cr(yn)], [xi(cr(yn)), yn, cr(yn)]])
  const eb = faceAt(XB, 0, E), ec = faceAt(XC, 0, E)
  plane(brick, eb, [[yb, 0], [yn, 0], [yn, cr(yn)], [-59, cr(-59)], [-62.2, cr(-62.2)], [yb, cr(yb)]], 0)
  plane(brick, ec, [[-68.75, 0], [yb, 0], [yb, cr(yb)], [-68.75, cr(-68.75)]], 0)
  plane(brick, faceAt(0, yb, S), rect(XC, XB, 0, cr(yb)), 0)
  plane(brick, faceAt(0, yn, N), rect(-XB, -36.8, 0, cr(yn)), 0)
  post(brick, 40.05, -54.9, 1.3, 1.0, 11, 26.0, 0, 't')
  post(dark, 40.05, -54.9, 1.42, 1.12, 25.7, 26.3)
  // the octagonal stair tower behind, tied to the hall by a short gabled link
  const ox = 45.5, oy = -33.15, oa = 4.25, oz = 12.4, R = oa / Math.cos(Math.PI / 8), hw = oa * Math.tan(Math.PI / 8)
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4, f = faceAt(ox + oa * Math.cos(a), oy + oa * Math.sin(a), a), c = 0
    const g: Face = f, inside = i === 4
    if (inside) { plane(brick, g, rect(-hw, hw, 0, oz), 0); continue }
    const open3 = i !== 6 && i !== 5
    wall(g, rect(-hw, hw, 0, oz), open3 ? [{ c, z0: 5.75, z1: 7.95, w: 1.15, n: 3 }, { c, z0: 9.3, z1: 11.3, w: 1.15, n: 3 }, ...(D ? [] : [{ c, z0: 1.2, z1: 3.6, w: 1.15 }])] : [], D && open3 ? [{ p: arch(c, 1.4, 0.95, 2.4, 4.2, n), d: -0.22, m: brick, in: [{ p: arch(c, 0.55, 1.2, 2.75, 3.6, 3), d: -0.42, m: win, side: stone }] }] : [])
    if (D && open3) { strip(stone, g, [-0.62, 2.62], [0.62, 2.62], 0.2, -0.1); strip(white, g, [0, 1.2], [0, 3.4], 0.07, -0.34); strip(white, g, [-0.55, 1.9], [0.55, 1.9], 0.07, -0.34) }
    if (D) box(stone, g, -hw - 0.04, hw + 0.04, 5.35, 5.5, 0, 0.1)
  }
  const oct = (r: number, z: number) => ring(ox, oy, r, 8, Math.PI / 8, z)
  dark.loft([oct(R + 0.35, oz - 0.1), oct(R + 0.35, oz + 0.06)]); dark.cap(oct(R + 0.35, oz - 0.1), false)
  lathe(dark, ox, oy, [[R + 0.35, oz + 0.06], [0.05, 16.3]], 8, Math.PI / 8, false)
  if (D) lathe(cu, ox, oy, [[0.06, 16.2], [0.05, 17.1], [0.16, 17.25], [0, 17.5]], 5, 0, false)
  const ly = -33.1, lw = 1.7, lz = oz - 0.3, lr = 15.2, lx = (z: number) => RX + (RZ - z) / sl - 0.05
  for (const s of [-1, 1]) roof(cu, [[lx(lz), ly + s * lw, lz], [41.5, ly + s * lw, lz], [44.6, ly, lr], [lx(lr), ly, lr]])
  for (const s of [-1, 1]) plane(brick, faceAt(0, ly + s * lw, s > 0 ? N : S), s > 0 ? rect(-41.6, -36, 0, lz) : rect(36, 41.6, 0, lz), 0)

  // ---------------------------------------------------------------- the street front
  const sf = faceAt(0, FS, S), sm = faceAt(0, FM, S), hw2 = faceAt(XW - 0.3, 0, W)
  const slit = (c: number, z0: number, z1: number): Win => ({ c, z0, z1, w: 0.72, n: 1, bars: [0.25, 0.5, 0.75], bare: true })
  const door = (c: number): Cut => ({ p: arch(c, 0.98, 0.02, 2.35, 3.85, n), d: -0.9, m: stone, side: stone, in: D ? [{ p: rect(c - 0.8, c + 0.8, 0.02, 2.55), d: -1.15, m: dark, side: stone }] : [] })
  wall(sf, rect(F0, F1, 0, EZ), [], [...AXES.map(door), ...(D ? AXES.map((c: number): Cut => ({ p: rect(c - 0.75, c + 0.75, 5.1, 8.95), d: -0.14, m: stone, side: stone, lip: 0.07, in: [[5.25, 6.45], [7.6, 8.8]].map(([z0, z1]: number[]): Cut => ({ p: rect(c - 0.62, c + 0.62, z0, z1), d: -0.28, m: win, side: white })) })) : [])])
  for (const c of AXES) {
    if (D) {
      band(stone, sf, rect(c - 0.75, c + 0.75, 5.1, 8.95), 0.13, 0, P, false, true)
      for (const [z0, z1] of [[5.25, 6.45], [7.6, 8.8]]) {
        for (const u of [-0.57, 0, 0.57]) strip(white, sf, [c + u, z0], [c + u, z1], 0.1, -0.2)
        for (const z of [z0 + 0.05, (z0 + z1) / 2, z1 - 0.05]) strip(white, sf, [c - 0.52, z], [c + 0.52, z], z === (z0 + z1) / 2 ? 0.05 : 0.1, -0.17)
      }
      strip(stone, sf, [c, 0.1], [c, 2.5], 0.06, -1.08); plate(stone, sf, [[c - 0.35, 2.72], [c + 0.35, 2.72], [c + 0.2, 3.35], [c - 0.2, 3.35]], -0.9, -0.82)
    } else {
      plane(dark, sf, rect(c - 0.8, c + 0.8, 0.02, 2.55), -0.83)
      plane(stone, sf, rect(c - 0.85, c + 0.85, 5.0, 9.05), P)
      for (const z of [5.25, 7.6]) { plane(white, sf, rect(c - 0.66, c + 0.66, z, z + 1.2), 2 * P); plane(win, sf, rect(c - 0.5, c + 0.5, z + 0.14, z + 1.06), 3 * P) }
    }
  }
  const ps = [F0, ...AXES.flatMap((c: number) => [c - 0.98, c + 0.98]), F1]
  for (let i = 0; i < ps.length; i += 2) plinth(sf, ps[i], ps[i + 1], 1.1)
  wall(sm, rect(XW - 0.3, F0, 0, EZ), [slit(16.4, 2.4, 4.7), slit(16.4, 6.6, 8.7)])
  wall(sm, rect(F1, XC, 0, EZ), [slit(36.4, 2.4, 4.7), slit(36.4, 6.6, 8.7), { c: 38.7, z0: 6.5, z1: 7.5, w: 0.9, bars: [] }, { c: 38.7, z0: 4.2, z1: 5.2, w: 0.9, bars: [] }])
  plate(dark, sm, rect(38.2, 39.2, 0, 2.3), 0, P)
  plinth(sm, XW - 0.3, F0); plinth(sm, F1, 38.2)
  for (const [x, a] of [[F0, W], [F1, E]]) plane(brick, faceAt(x, 0, a), a === W ? rect(-FM, -FS, 0, EZ) : rect(FS, FM, 0, EZ), 0)
  plane(brick, hw2, rect(-BS, -FM, 0, EZ), 0); plinth(hw2, -BS, -FM)
  if (D) { string(sm, XW - 0.3, F0, 6.0); string(sm, F1, XC, 6.0); string(hw2, -BS, -FM, 6.0) }
  // eaves cornice and the copper skirt roof below the gable
  box(stone, sf, F0 - 0.16, F1 + 0.16, 9.88, 10.3, 0, 0.16)
  box(stone, sm, XW - 0.46, F0 - 0.16, 9.88, 10.3, 0, 0.16); box(stone, sm, F1 + 0.16, XC, 9.88, 10.3, 0, 0.16); box(stone, hw2, -BS + 0.45, -FM + 0.16, 9.88, 10.3, 0, 0.16)
  const G = faceAt(0, YS, S), sk = 11.25
  ext(cu, sf, [[-0.9, 10.3], [0.42, 10.3], [0.42, 10.48], [-0.8, sk]], F0 - 0.42, F1 + 0.42, [3])
  ext(cu, sm, [[-0.6, 10.3], [0.42, 10.3], [0.42, 10.48], [-0.45, 11.05]], F1 + 0.42, XC + 0.08, [], 'l')
  const lip: XY[] = [[0, 10.3], [0.42, 10.3], [0.42, 10.48], [0, 10.48]], ox0 = XW - 0.72, oy0 = FM - 0.42
  ext(cu, sm, lip, ox0, F0 - 0.42, [2, 3], 'lr'); ext(cu, hw2, lip, -BS + 0.1, -oy0, [2, 3], 'lr')
  roof(cu, [[ox0, oy0, 10.48], [F0 - 0.42, oy0, 10.48], [F0 - 0.42, YS + 0.05, 11.1], [SB + 0.05, YS + 0.05, 11.1]])
  roof(cu, [[ox0, oy0, 10.48], [SB + 0.05, YS + 0.05, 11.1], [SB + 0.05, BS, 11.1], [ox0, BS - 0.1, 10.48]])
  const up1 = faceAt(SB, 0, W)
  plane(brick, up1, rect(-BS - 1.05, -YS, 10.3, hall(SB)), 0); eave(up1, -BS - 1.02, -YS - 0.1, 0, 0, hall(SB), false)

  // ---------------------------------------------------------------- the south gable
  const [s1, s2, s3, s4, s5, s6] = STEP, [z0, z1, z2, z3, z4] = GZ, B = 10.9, L = XW - 0.3, RR = 38.3
  const gp: XY[] = [[L, B - 0.4], [RR, B - 0.4], [RR, z0], [36.65, z0], [36.65, z1], [s6, z1], [s6, z2], [s5, z2], [s5, z3], [s4, z3], [s4, z4], [s3, z4], [s3, z3], [s2, z3], [s2, z2], [s1, z2], [s1, z1], [16.7, z1], [16.7, z0], [L, z0]]
  const pil: XY[] = [[s1, s1 + 0.8], [s2, s2 + 0.8], [s3, s3 + 0.8], [s4 - 0.8, s4], [s5 - 0.8, s5], [s6 - 0.8, s6]], ptop = [z2, z3, z4, z4, z3, z2]
  const gwin = AXES.map((c: number): Win => ({ c, z0: 11.65, z1: 15.1, w: 1.4, bars: [0.62] }))
  const bayTop = [z2, z3, z4, z3, z2].map((z: number) => z - 0.8), small: Cut = { p: arch(CC, 0.28, 21.6, 22.5, 23.0, 2), d: -0.3, m: win, side: white }
  wall(G, gp, gwin, D ? [small] : [])
  if (!D) plane(white, G, [[CC - 0.32, 21.6], [CC + 0.32, 21.6], [CC + 0.32, 22.5], [CC, 23.1], [CC - 0.32, 22.5]], P)
  rim(brick, G, gp, -0.9, 0, false, (a: XY, b: XY) => a[1] < 11 && b[1] < 11)
  plane(brick, G, gp, -0.9, [], true)
  for (const c of AXES) if (D) plate(stone, G, [[c - 0.86, 15.24], [c + 0.86, 15.24], [c, 16.2]], 0, 0.12); else plane(stone, G, [[c - 0.8, 15.2], [c + 0.8, 15.2], [c, 16.1]], P)
  const PD = 0.32
  pil.forEach(([a, b]: XY, i: number) => {
    const left = i < 3
    if (!D) { box(stone, G, a, b, B, ptop[i], 0, 0.2, 'b'); return }
    // two fillets with a groove between them, knots in the groove
    box(stone, G, a, b, B, ptop[i], 0, PD - 0.12, 'b')
    for (const [u0, u1] of [[a, a + 0.22], [b - 0.22, b]]) box(stone, G, u0, u1, 14.0, ptop[i] - 0.65, PD - 0.12, PD, '')
    const c = (a + b) / 2
    for (let z = 15.0; z < ptop[i] - 1; z += 1.15) plate(stone, G, [[c - 0.13, z], [c, z - 0.3], [c + 0.13, z], [c, z + 0.3]], PD - 0.12, PD + 0.02)
    // console and figure
    box(stone, G, a + 0.08, b - 0.08, B, 11.55, PD - 0.12, 0.62, 'b')
    const q = at(G, c, 0, 0.42)
    lathe(stone, q[0], q[1], [[0.27, 11.5], [0.24, 12.4], [0.31, 13.0], [0.12, 13.3], [0.17, 13.45], [0.14, 13.72], [0, 13.82]], 7, left ? 0.2 : 0.4, false)
  })
  // the stone heads of the steps
  const heads: [number, number, number][] = [[s1 + 0.8, s2, z2], [s2 + 0.8, s3, z3], [s3 + 0.8, s4 - 0.8, z4], [s4, s5 - 0.8, z3], [s5, s6 - 0.8, z2]]
  for (const [a, b, z] of heads) { if (D) { box(stone, G, a, b, z - 0.65, z, 0, PD - 0.12, 'lr'); box(stone, G, a, b, z - 0.22, z, PD - 0.12, PD + 0.05) } else box(stone, G, a, b, z - 0.65, z, 0, 0.2, 'lr') }
  if (D) {
    for (const [a, b, z] of [[s1, s2, z2], [s2, s3, z3], [s3, s4, z4], [s4, s5, z3], [s5, s6, z2], [L, 16.7, z0], [16.7, s1, z1], [s6, 36.65, z1], [36.65, RR, z0]]) ext(dark, G, [[-0.96, z], [0.06, z], [0.06, z + 0.08], [-0.96, z + 0.08]], a, b)
    AXES.forEach((c: number, i: number) => { // blind pointed outline and the chevrons inside it, in raised brick
      const t = bayTop[i] - 0.5, o: XY[] = [[c + 0.72, 16.6], [c + 0.72, t - 0.95], [c, t], [c - 0.72, t - 0.95], [c - 0.72, 16.6]]
      for (let k = 0; k + 1 < o.length; k++) bar(dark, G, o[k], o[k + 1], 0.12, 0, 0.12, true)
      for (let z = t - 1.9; z > 16.6; z -= 1.75) if (i !== 2 || Math.abs(z - 22) > 1.3) for (const s of [-1, 1]) bar(dark, G, s < 0 ? [c - 0.5, z - 0.62] : [c, z], s < 0 ? [c, z] : [c + 0.5, z - 0.62], 0.13, 0, 0.1, true)
    })
    const q = at(G, CC, 0, 0.26)
    box(stone, G, CC - 0.22, CC + 0.22, 24.3, 24.55, 0, 0.5); lathe(stone, q[0], q[1], [[0.2, 24.5], [0.27, 25.3], [0.1, 25.55], [0.15, 25.8], [0, 25.95]], 6, 0, false)
    // DIE GLOCKE in metal letters
    const T: Record<string, number[][]> = { D: [[0, 0, 0, 1], [0, 1, 0.6, 0.8], [0.6, 0.8, 0.6, 0.2], [0.6, 0.2, 0, 0]], I: [[0.3, 0, 0.3, 1]], E: [[0, 0, 0, 1], [0, 1, 0.6, 1], [0, 0.5, 0.5, 0.5], [0, 0, 0.6, 0]], G: [[0.6, 1, 0, 1], [0, 1, 0, 0], [0, 0, 0.6, 0], [0.6, 0, 0.6, 0.45], [0.6, 0.45, 0.35, 0.45]], L: [[0, 1, 0, 0], [0, 0, 0.6, 0]], O: [[0, 0, 0.6, 0], [0.6, 0, 0.6, 1], [0.6, 1, 0, 1], [0, 1, 0, 0]], C: [[0.6, 1, 0, 1], [0, 1, 0, 0], [0, 0, 0.6, 0]], K: [[0, 0, 0, 1], [0, 0.45, 0.6, 1], [0.15, 0.55, 0.6, 0]] }
    ;[...'DIE GLOCKE'].forEach((ch: string, i: number) => (T[ch] ?? []).forEach(([a, b, c, d]: number[]) => strip(white, sf, [23.75 + i * 0.6 + a * 0.6, 4.2 + b * 0.6], [23.75 + i * 0.6 + c * 0.6, 4.2 + d * 0.6], 0.1, 0.08)))
    // four lamps between the doors
    for (let i = 0; i < 4; i++) {
      const c = (AXES[i] + AXES[i + 1]) / 2, q2 = at(sf, c, 0, 0.55)
      box(stone, sf, c - 0.5, c + 0.5, 0, 0.6, 0.1, 1.0, 'b'); post(dark, q2[0], q2[1], 0.05, 0.05, 0.6, 3.5, 0, '')
      for (const u of [-0.2, 0, 0.2]) post(white, q2[0] + u, q2[1], 0.07, 0.07, 3.35 + (u ? 0 : 0.1), 4.05, 0)
    }
  }
  for (const p of Object.values(m)) for (let i = 0; i < p.pos.length; i += 3) { p.pos[i] -= AX; p.pos[i + 2] += AY }
  return m
}

// Night: the gable is lit from the skirt roof, the brick fields of the south front from the pavement.
const flood = (p: V3, q: V3) => {
  const y = p[1] + AY, z = p[2]
  if (q[1] > -0.5) return 0
  if (y < -67.9 && z > 11) return 0.75 - 0.025 * (z - 11)
  if (y < BS + 0.3 && y > BS - 0.5 && z < 6.4 && p[0] + AX > -7) return 0.35
  return 0
}
const spec = (m: Mats): [Part, MaterialSpec][] => [
  [m.brick, { ...finish('brick', 0x6b4839), floodlight: flood }],
  [m.stone, { ...finish('sandstone', 0xb7a688), floodlight: flood }],
  [m.cu, finish('copper-patina', 0x86b59d)],
  [m.dark, finish('brown-roof', 0x5f544d)],
  [m.white, finish('white-frame', 0xe4e1d8)],
  [m.win, PALETTE.window],
]
function save(file: string, m: Mats) {
  const s = spec(m), bytes = writeGlb('Die Glocke, Bremen', s.map(([part, material]: [Part, MaterialSpec]) => ({ part, material })))
  writeFileSync(join(import.meta.dir, '..', 'models', `${file}.glb`), bytes)
  console.log(file, s.map(([p, q]: [Part, MaterialSpec]) => `${q.name} ${p.triangles}`).join(', '), 'total', s.reduce((a: number, [p]: [Part, MaterialSpec]) => a + p.triangles, 0), `${(bytes.length / 1000).toFixed(0)} KB`)
}
if (import.meta.main) { save(ID, build(false)); save(`${ID}.detail`, build(true)) }
