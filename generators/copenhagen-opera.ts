/**
 * Copenhagen Opera House (Operaen på Holmen) — procedural, CC0-1.0, no
 * textures. Writes the low model and the detail model.
 * bun generators/copenhagen-opera.ts
 *
 * Henning Larsen's opera house of 2005 on the axis of Amalienborg: a thin
 * steel roof the size of three football pitches, reaching 32 m out over the
 * harbour front; under it a bowed, faceted glass foyer banded with steel; a
 * body of pale Jura limestone with broken strips of windows; a glazed top
 * storey set back under the roof; and a steel-clad stage tower through it.
 *
 * Map frame: x = model east, y = model north, z up, metres. Placed at bearing
 * 295.3°: +y is the front to the harbour (west-north-west), +x the north side.
 * Anchor 12.600740, 55.681988, the outline's centroid. The code below works in
 * a frame whose origin is 12.6005, 55.682 and moves the model at the end.
 * The wall and shipping helpers come from copenhagen-rosenborg.ts.
 *
 * Evidence
 * - OSM way/1088494374 (outline), parts 25607878, 1088494375, 1088494376,
 *   1326081196 (rooflight) and 1327201845: the plan. The outline is the
 *   roof's. OSM's heights (roof 28, tower 41) are too great: see below.
 * - Published: the roof measures 158 x 90 m and reaches 32 m past the foyer
 *   columns, of which there are ten (lusas.com, "Copenhagen Opera House"
 *   case study); architect, opening date and the Jura Gelb limestone
 *   (en.wikipedia "Copenhagen Opera House").
 * - Photos, all Wikimedia Commons, all EVIDENCE:
 *   - Colin, "Copenhagen Opera House 2017-08-16 4", CC BY-SA 4.0 — the front, straight on.
 *     https://commons.wikimedia.org/wiki/File:Copenhagen_Opera_House_2017-08-16_4.jpg
 *   - DKON0005, "Copenhagen Opera", CC BY-SA 4.0 — the glazed front close up, at dusk.
 *     https://commons.wikimedia.org/wiki/File:Copenhagen_Opera.jpg
 *   - Jakub Hałun, "Copenhagen Opera House, 20220618 1515 7279", CC BY-SA 4.0 — the south-west side.
 *     https://commons.wikimedia.org/wiki/File:Copenhagen_Opera_House,_20220618_1515_7279.jpg
 *   - Bjoertvedt, "Copenhagen Operahuset IMG 5474", CC BY-SA 3.0 — the south side closer, its windows.
 *     https://commons.wikimedia.org/wiki/File:Copenhagen_Operahuset_IMG_5474.jpg
 *   - James Cridland, "Copenhagen Opera House - side view", CC BY 2.0 — the south-west side.
 *     https://commons.wikimedia.org/wiki/File:Copenhagen_Opera_House_-_side_view.jpg
 *   - Julian Herzog (Website), "Copenhagen Opera House 2014 06", CC BY 4.0 — the north-west side.
 *     https://commons.wikimedia.org/wiki/File:Copenhagen_Opera_House_2014_06.jpg
 *   - Elgaard, "CopenhagenOpera", CC BY-SA 3.0 — the north side.
 *     https://commons.wikimedia.org/wiki/File:CopenhagenOpera.JPG
 *   - No machine-readable author provided. Thue assumed, "Copenhagen Opera side 2", Public domain — the south-east, rear and the roof's rear openings.
 *     https://commons.wikimedia.org/wiki/File:Copenhagen_Opera_side_2.jpg
 *   - CucombreLibre from New York, NY, USA, "Copenhagen-Drone-20160704-001-7 (28366042616)", CC BY 2.0 — from above, from the south.
 *     https://commons.wikimedia.org/wiki/File:Copenhagen-Drone-20160704-001-7_(28366042616).jpg
 *   - Jens Cederskjold, "Behind the opera - panoramio", CC BY 3.0 — the rear block and north side.
 *     https://commons.wikimedia.org/wiki/File:Behind_the_opera_-_panoramio.jpg
 *   - Kritzolina, "2022 at Copenhagen Opera House 02", CC BY-SA 4.0 — the north side.
 *     https://commons.wikimedia.org/wiki/File:2022_at_Copenhagen_Opera_House_02.jpg
 *   - Jenny Andersson / News Oresund, "20170926 Operaen 50A9941 (36819350604)", CC BY 2.0 — the soffit and glass bands from below.
 *     https://commons.wikimedia.org/wiki/File:20170926_Operaen_50A9941_(36819350604).jpg
 *   - Jens Cederskjold, "The Copenhagen Opera - panoramio", CC BY 3.0 — at night, from the north-west.
 *     https://commons.wikimedia.org/wiki/File:The_Copenhagen_Opera_-_panoramio.jpg
 *   - Christian Bickel, "Kbh Opernhaus 06", CC BY-SA 2.0 de — at night, the front.
 *     https://commons.wikimedia.org/wiki/File:Kbh_Opernhaus_06.jpg
 *
 * Measured on the photos: seven of them were fitted together with one set of
 * corner points, scaled by the OSM outline (88.3 x 153.2 m), and agree within
 * about 0.5 m. From that: roof top 24.0 at the front and 23.4 at the rear,
 * stage tower 38.0 and its plan, stone body 16.2, the roof's section and its
 * leaning side fascias, the bow of the foyer at three heights, the glass
 * bands, the set-back top storey, every window strip on the long sides, the
 * rear block and the roof's rear openings.
 *
 * Estimated: the ground storey's recess (2.0 m deep); the plan of the
 * set-back glass behind the foyer; the third window row at the rear and the
 * ground windows behind trees; the place of the small rooflights and plant.
 *
 * Simplified: every second mullion in the top storey; five steel bands in
 * the low model for the real eleven; cladding joints, balustrade glass, the
 * roof-edge gratings, benches and lamp posts left out. The mauve panes in the
 * middle of the foyer stand for the red auditorium shell seen through it.
 *
 * Doubts: OSM's outline is 153 m long and the published roof 158 m; the
 * outline is kept so that the model fits the map. The rear face between the
 * main wall's windows and the rear block is hidden by trees in every photo,
 * so it has only the windows that show between them. No photo shows the
 * loading doors' lower half square on.
 *
 * Ground: heights are above the front plaza, which lies about 0.6 m over the
 * quays at the sides and rear. Mapterhorn has a false pit, 4.3 m deep, inside
 * the rear half of the building, and the map stands the model on its floor,
 * so the walls run 4.75 m further down (FOOT) and the model is 42.75 m tall.
 *
 * Night: the foyer glows and lights the soffit around it, and low fittings
 * wash the stone beside it, as in the night photos. The stage tower's front
 * is lit blue on some nights; the map has no blue floodlight, so it is dark.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, Wall, face, rectRing, ship, up } from './copenhagen-rosenborg'

/** How far the walls run down below the pavement (see "Ground" above). */
const FOOT = 4.75
/** From the frame the photos were measured in (12.6005, 55.682) to the anchor, the outline's centroid. */
const DX = -5.23, DY = 14.19

// ---------------------------------------------------------------- measured frame
const XC = 5.0 // the axis of symmetry
const X0 = -39.15, X1 = 49.15 // side walls, flush with the roof's edges
const YF = 62.4, YB = -90.8 // roof edges
const Y1 = -1.4, YM = -84.1, YK = -90.2 // stone front, main rear wall, rear block
const BX = 9.8, YN = -67.0, YG = -69.0 // rear block: its south face, and the joint in the north wall
const TOP = 16.15
const LEAN = 0.62
const T0: XY = [-11.85, -12.85], T1: XY = [21.95, -47.6], TZ = 38 // stage tower
const GX0 = -32.6, GX1 = 42.7, GY0 = -2.8, GY1 = -72.6 // the glazed top storey

/** The roof's underside on its long section, front to rear. */
const SOFFIT: XY[] = [[YF, 23.65], [50, 22.65], [37.5, 21.85], [24, 20.95], [9, 20.15], [-8, 19.95], [-25, 19.7], [-38, 19.65], [-48, 19.8], [-58, 20.4], [-68, 21.15], [-79.5, 22.05], [YB, 23]]
const soffit = (y: number) => {
  for (let i = 0; i < SOFFIT.length - 1; i++) {
    const [a, za] = SOFFIT[i], [b, zb] = SOFFIT[i + 1]
    if (y <= a && y >= b) return za + ((zb - za) * (a - y)) / (a - b)
  }
  return 21
}
const roofTop = (y: number) => 24 - (0.6 * Math.max(0, YF - y)) / (YF - YB)

/** The side fascias lean inwards going down: how far in the soffit's edge is. */
const lean = (y: number) => LEAN * (roofTop(y) - soffit(y))

/** The foyer front: half-width and foremost y at each height, from its outline in six photos. */
const FOYER: [number, number, number][] = [[3.1, 28.3, 33.3], [4.2, 29.1, 34.1], [8, 29.95, 35], [12, 30.4, 35.4], [15, 30.5, 35.5], [16.5, 30.2, 35.3], [17.6, 29.7, 34.9], [18.7, 28.7, 34.1]]
const foyer = (z: number): XY => {
  for (let i = 0; i < FOYER.length - 1; i++) {
    const [a, wa, ya] = FOYER[i], [b, wb, yb] = FOYER[i + 1]
    if (z <= b + 1e-6) { const t = Math.max(0, (z - a) / (b - a)); return [wa + (wb - wa) * t, ya + (yb - ya) * t] }
  }
  return [28.7, 34.1]
}
/** Joints of the faceted glass, as shares of the half-width, axis to side. */
const JOINTS = [0, 0.163, 0.327, 0.487, 0.64, 0.779, 0.881, 0.964, 1]
/** The bowed plan, north side to south side, squared off where it meets the stone front. */
function bow(half: number, front: number, f: number[], yc = 6, k = 3.2): XY[] {
  const right = f.map((s): XY => [half * s, yc + (front - yc) * Math.pow(Math.max(0, 1 - Math.pow(s, k)), 1 / k)])
  // Counter-clockwise from above: north (+x) end first, over the front, to the south end.
  return [[XC + half, Y1], ...[...right].reverse().map(([x, y]): XY => [XC + x, y]), ...right.slice(1).map(([x, y]): XY => [XC - x, y]), [XC - half, Y1]]
}

function build(detail: boolean) {
  const stone = new Part(), steel = new Part(), dark = new Part(), win = new Part(), red = new Part(), glass = new Part()
  const box = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, under = false) => {
    const r = rectRing(x0, y0, x1, y1)
    p.loft([up(r, z0), up(r, z1)]); p.cap(up(r, z1), true); if (under) p.cap(up(r, z0), false)
  }
  const flat = (p: Part, x0: number, x1: number, y0: number, y1: number, z: number, d = 1) =>
    face(p, [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]], [0, 0, d])

  // ---------------------------------------------------------------- stone body
  const LZ = 3.7, IN = 2.0 // the ground storey steps back under the upper ones
  const upper = [
    new Wall([X0, Y1], [X0, YM]), new Wall([X0, YM], [BX, YM]), new Wall([BX, YM], [BX, YK]), new Wall([BX, YK], [X1, YK]),
    new Wall([X1, YK], [X1, YG]), new Wall([X1, YN], [X1, Y1]), new Wall([X1, Y1], [X0, Y1]),
  ]
  const [S, R, BS, BR, BN, N, F] = upper
  for (const w of upper) w.rect(stone, 0, w.L, LZ, TOP)
  // The joint between the main block and the rear one.
  for (const w of [new Wall([X1, YG], [X1 - 1.2, YG]), new Wall([X1 - 1.2, YG], [X1 - 1.2, YN]), new Wall([X1 - 1.2, YN], [X1, YN])]) w.rect(stone, 0, w.L, -FOOT, TOP)
  const lower: XY[] = [
    [X1, Y1], [X0, Y1], [X0, -12], [X0 + IN, -12], [X0 + IN, -81], [X0, -81], [X0, YM], [-7.5, YM], [-7.5, YM + IN], [BX + 1.2, YM + IN],
    [BX + 1.2, YK + 1.2], [X1 - 1.2, YK + 1.2], [X1 - 1.2, YN], [X1 - IN, YN], [X1 - IN, -10.2], [X1, -10.2],
  ]
  const lw = lower.map((a, i) => new Wall(a, lower[(i + 1) % lower.length]))
  // Cut into short lengths, so the map finds the foot all along the walls.
  for (const w of lw) for (let k = 0, n = Math.ceil(w.L / 6); k < n; k++) w.rect(stone, (k * w.L) / n, ((k + 1) * w.L) / n, -FOOT, LZ)
  flat(stone, X0, X0 + IN, -81, -12, LZ, -1); flat(stone, X1 - IN, X1, YN, -10.2, LZ, -1); flat(stone, -7.5, BX, YM, YM + IN, LZ, -1)
  flat(stone, BX, X1, YK, YK + 1.2, LZ, -1); flat(stone, X1 - 1.2, X1, YK + 1.2, YG, LZ, -1); flat(stone, BX, BX + 1.2, YK + 1.2, YM + IN, LZ, -1)
  // Its roof, with a stone coping.
  const c = 0.55
  flat(dark, X0 + c, X1 - 1.2 - c, YM + c, Y1 - c, TOP); flat(dark, BX + c, X1 - c, YK + c, YM + c, TOP); flat(dark, X1 - 1.2 - c, X1 - c, YM + c, YG - c, TOP)
  flat(stone, X0, X0 + c, YM, Y1, TOP); flat(stone, X0 + c, X1, Y1 - c, Y1, TOP); flat(stone, X0 + c, BX, YM, YM + c, TOP)
  flat(stone, BX, BX + c, YK, YM + c, TOP); flat(stone, BX + c, X1, YK, YK + c, TOP); flat(stone, X1 - c, X1, YK + c, YG, TOP)
  flat(stone, X1 - 1.2 - c, X1 - 1.2, YG, YN, TOP); flat(stone, X1 - 1.2 - c, X1, YN, Y1 - c, TOP); flat(stone, X1 - 1.2 - c, X1 - c, YG - c, YG, TOP)

  // Window bands: broken strips of different lengths, each row under a row of thin slits.
  const ROWS: [XY, XY][] = [[[12.05, 13.02], [13.42, 13.7]], [[8.67, 9.7], [10.05, 10.32]], [[5.5, 6.35], [6.64, 6.9]], [[0.75, 1.65], [2.0, 2.26]]]
  function strips(w: Wall, row: number, segs: XY[], slits: XY[], along: (v: number) => number, d = 0) {
    const [[a, b], [sa, sb]] = ROWS[row]
    for (const [p, q] of segs) {
      const u0 = Math.min(along(p), along(q)), u1 = Math.max(along(p), along(q))
      if (!detail) { w.rect(win, u0, u1, a - 0.1, b + 0.1, d + 0.06); continue }
      w.rect(win, u0, u1, a, b, d + 0.05)
      const n = Math.max(1, Math.round((u1 - u0) / 3.3))
      for (let i = 1; i < n; i++) { const u = u0 + ((u1 - u0) * i) / n; w.rect(steel, u - 0.07, u + 0.07, a, b, d + 0.09) }
      // A thin sill and head cast the band's edges.
      w.box(stone, u0 - 0.08, u1 + 0.08, a - 0.16, a, 0, d + 0.14)
    }
    if (detail) for (const [p, q] of slits) w.rect(win, Math.min(along(p), along(q)), Math.max(along(p), along(q)), sa, sb, d + 0.05)
  }
  const sy = (y: number) => S.uy(y), ny = (y: number) => N.uy(y), rx = (x: number) => R.ux(x)
  strips(S, 0, [[-2.2, -9.7], [-11.6, -20.1], [-22.1, -34], [-35.1, -39.9], [-42, -54.7], [-55.8, -59], [-60.2, -75.5], [-76.7, -82]], [[-2.2, -7.3], [-8.3, -25], [-26.3, -44.5], [-45.3, -62.5], [-63.6, -75.5], [-76.7, -82]], sy)
  strips(S, 1, [[-2.2, -13.2], [-15.1, -24.5], [-25.6, -37.4], [-39.4, -55.5], [-56.8, -68.5], [-70.7, -81.9]], [[-2.2, -9.9], [-11.6, -27.2], [-29, -40.9], [-42.9, -61.7], [-63, -75.5], [-76.7, -81.9]], sy)
  strips(S, 2, [[-2.2, -7.2], [-8.3, -20.8], [-22.2, -28], [-29.1, -41.6], [-42.9, -47.9], [-49.1, -59.1], [-60.3, -71.9], [-73.3, -81.9]], [[-2.2, -17.6], [-18.7, -38.5], [-40.3, -51.6], [-53.2, -69.5], [-71.9, -82]], sy)
  strips(N, 0, [[-64.8, -61.1], [-59.4, -55.7], [-55, -42], [-40.9, -22.2], [-20.5, -12.6], [-10.9, -2.4]], [[-64.8, -42], [-41.2, -25.8], [-24.9, -12], [-10.9, -8.7], [-6.8, -2.4]], ny)
  strips(N, 1, [[-64.6, -52.4], [-51.1, -39.3], [-37.4, -25.5], [-24.3, -14.5], [-14, -2.3]], [[-64.6, -42.7], [-40.9, -29.1], [-28.1, -11.7], [-10.9, -2.3]], ny)
  strips(N, 2, [[-64.5, -53], [-51.9, -42.3], [-40.5, -32.3], [-30.3, -20.9], [-20, -11.6], [-9.7, -2.1]], [[-64.5, -53], [-51.9, -39.1], [-38.4, -25.1], [-24.3, -18.3], [-17.7, -13.1], [-12.3, -2.1]], ny)
  const rear: XY[][] = [[[-37.3, -28.3], [-27.2, -18.5], [-16.8, -13.1], [-1.5, 4.4]], [[-37.1, -26.8], [-24.7, -16.8], [-15.4, -12.6], [-1.5, 4.4]], [[-37.1, -26.8], [-24.7, -16.8], [-15.4, -12.6], [-1.5, 4.4]]]
  rear.forEach((segs, i) => strips(R, i, segs, segs.map(([a, b]): XY => [a, b - 1.4]), rx))
  // Ground storey: one strip near each front corner, the rest on the recessed walls.
  const g = (i: number) => lw[i]
  strips(g(1), 3, [[-2.2, -9.3]], [[-2.2, -9.3]], (y) => g(1).uy(y))
  strips(g(3), 3, [[-13.5, -28.8], [-29.9, -38.3], [-39.3, -46], [-47, -52.7], [-53.8, -63.3], [-65, -78]], [[-13.5, -26], [-28, -42], [-44, -58], [-60, -76]], (y) => g(3).uy(y))
  strips(g(13), 3, [[-62, -58.5], [-54, -47], [-45, -39], [-37, -30], [-28, -20]], [[-62, -57], [-54, -44], [-42, -30], [-28, -18]], (y) => g(13).uy(y))
  strips(g(15), 3, [[-8, -1.9]], [[-8, -1.9]], (y) => g(15).uy(y))

  // The rear block: tall lights to the canal side, a glazed corner over the loading doors.
  BR.rect(win, BR.ux(12.3), BR.ux(28.2), 4.6, 12.2, 0.06)
  BS.rect(win, BS.uy(-86.4), BS.uy(-89.5), 4.6, 12.2, 0.06)
  BN.rect(win, 0.02, BN.L - 0.5, 4.7, 8.0, 0.06); BR.rect(win, BR.ux(38.7), BR.L - 0.02, 4.7, 8.0, 0.06)
  if (detail) {
    for (const x of [16.3, 20.25, 24.2]) BR.rect(steel, BR.ux(x) - 0.07, BR.ux(x) + 0.07, 4.6, 12.2, 0.1)
    BR.rect(steel, BR.ux(12.3), BR.ux(28.2), 7.2, 7.36, 0.1); BS.rect(steel, BS.uy(-88), BS.uy(-88) + 0.14, 4.6, 12.2, 0.1)
    for (let i = 1; i < 11; i++) { const u = (i * (BN.L - 0.5)) / 11; BN.rect(steel, u - 0.05, u + 0.05, 4.7, 8.0, 0.1) }
    for (let i = 1; i < 6; i++) { const u = BR.ux(38.7) + (i * (BR.L - BR.ux(38.7))) / 6; BR.rect(steel, u - 0.05, u + 0.05, 4.7, 8.0, 0.1) }
  }
  const bn = g(11), br = g(10)
  for (const [a, b] of [[0.3, 8.3], [8.9, 16.9]]) bn.rect(steel, a, b, -0.6, 3.6, 0.06)
  br.rect(steel, br.L - 8.3, br.L - 0.3, -0.6, 3.6, 0.06)
  g(8).rect(win, 1.5, g(8).L - 1.5, -0.6, 2.7, 0.06) // stage door side, glazed

  // ---------------------------------------------------------------- glazed top storey under the roof
  const storey = rectRing(GX0, GY1, GX1, GY0)
  storey.forEach((a, i) => {
    const w = new Wall(a, storey[(i + 1) % 4]), side = i % 2 === 1
    const cuts = side ? [0, ...SOFFIT.map(([y]) => w.uy(y)).filter((u) => u > 0.5 && u < w.L - 0.5).sort((p, q) => p - q), w.L] : [0, w.L]
    const h = (u: number) => soffit(w.at(u, 0)[1]) + 0.05
    for (let k = 0; k < cuts.length - 1; k++) w.poly(glass, [[cuts[k], TOP], [cuts[k + 1], TOP], [cuts[k + 1], h(cuts[k + 1])], [cuts[k], h(cuts[k])]])
    const n = Math.round(w.L / (detail ? 2.8 : 7)), b = detail ? 0.08 : 0.16
    for (let k = 0; k <= n; k++) { const u = Math.min(w.L - b, Math.max(b, (k * w.L) / n)); w.rect(steel, u - b, u + b, TOP, h(u), 0.05) }
    if (detail) w.rect(steel, 0, w.L, 17.55, 17.67, 0.07)
  })

  // ---------------------------------------------------------------- the roof
  const xs = detail ? [X0, -28, -17, -6, XC, 16, 27, 38, X1] : [X0, -24, -9.5, XC, 19.5, 34, X1]
  // Openings near the rear edge, with cross walls between.
  const H = { x0: -34.6, x1: 44.6, y0: -87, y1: -79.5 }
  for (let k = 0; k < SOFFIT.length - 1; k++) {
    const [ya, za] = SOFFIT[k], [yb, zb] = SOFFIT[k + 1]
    if (k === SOFFIT.length - 2) continue
    const at = (i: number, y: number) => (i === 0 ? X0 + lean(y) : i === xs.length - 1 ? X1 - lean(y) : xs[i])
    for (let i = 0; i < xs.length - 1; i++) face(dark, [[at(i, ya), ya, za], [at(i + 1, ya), ya, za], [at(i + 1, yb), yb, zb], [at(i, yb), yb, zb]], [0, 0, -1])
  }
  const under = (x0: number, x1: number, y0: number, y1: number) => face(dark, [[x0, y0, soffit(y0)], [x1, y0, soffit(y0)], [x1, y1, soffit(y1)], [x0, y1, soffit(y1)]], [0, 0, -1])
  const over = (p: Part, x0: number, x1: number, y0: number, y1: number) => face(p, [[x0, y0, roofTop(y0)], [x1, y0, roofTop(y0)], [x1, y1, roofTop(y1)], [x0, y1, roofTop(y1)]], [0, 0, 1])
  for (const [x, m] of [[X0, H.x0], [X1, H.x1]]) {
    const q = (y: number): V3 => [x + Math.sign(m - x) * lean(y), y, soffit(y)]
    face(dark, [q(YB), [m, YB, soffit(YB)], [m, H.y1, soffit(H.y1)], q(H.y1)], [0, 0, -1])
  }
   under(H.x0, H.x1, YB, H.y0)
  const e = 2.6
  over(dark, X0 + e, X1 - e, H.y1, YF - 4); over(steel, X0, X1, YF - 4, YF); over(steel, X0, X0 + e, YB, YF - 4); over(steel, X1 - e, X1, YB, YF - 4)
  over(steel, X0 + e, H.x0, YB, H.y1); over(steel, H.x1, X1 - e, YB, H.y1); over(steel, H.x0, H.x1, YB, H.y0)
  for (const [x, s] of [[X0, -1], [X1, 1]] as XY[]) for (let k = 0; k < SOFFIT.length - 1; k++) {
    const [ya, za] = SOFFIT[k], [yb, zb] = SOFFIT[k + 1]
    face(steel, [[x - s * lean(ya), ya, za], [x - s * lean(yb), yb, zb], [x, yb, roofTop(yb)], [x, ya, roofTop(ya)]], [s, 0, -0.5])
  }
  face(steel, [[X0 + lean(YF), YF, SOFFIT[0][1]], [X1 - lean(YF), YF, SOFFIT[0][1]], [X1, YF, 24], [X0, YF, 24]], [0, 1, 0])
  face(steel, [[X0 + lean(YB), YB, soffit(YB)], [X1 - lean(YB), YB, soffit(YB)], [X1, YB, roofTop(YB)], [X0, YB, roofTop(YB)]], [0, -1, 0])
  const hz = (y: number) => [soffit(y), roofTop(y)]
  const inner = (x0: number, y0: number, x1: number, y1: number, out: V3) => {
    const [a, b] = hz(y0), [c0, d] = hz(y1); face(steel, [[x0, y0, a], [x1, y1, c0], [x1, y1, d], [x0, y0, b]], out)
  }
  inner(H.x0, H.y0, H.x1, H.y0, [0, 1, 0]); inner(H.x0, H.y1, H.x1, H.y1, [0, -1, 0])
  inner(H.x0, H.y0, H.x0, H.y1, [1, 0, 0]); inner(H.x1, H.y0, H.x1, H.y1, [-1, 0, 0])
  const slots = 12, t = detail ? 0.25 : 0.45
  for (let i = 1; i < slots; i++) {
    const x = H.x0 + ((H.x1 - H.x0) * i) / slots
    inner(x - t, H.y0, x - t, H.y1, [-1, 0, 0]); inner(x + t, H.y0, x + t, H.y1, [1, 0, 0]); under(x - t, x + t, H.y0, H.y1); over(steel, x - t, x + t, H.y0, H.y1)
  }

  // The horseshoe rooflight around the auditorium.
  const js = detail ? [0, 0.2, 0.4, 0.57, 0.72, 0.84, 0.93, 0.98, 1] : [0, 0.35, 0.65, 0.88, 1]
  const shoe = (half: number, front: number): XY[] => bow(half, front, js, 1, 2.2).map(([x, y]) => [x, Math.max(y, -3.5)])
  const so = shoe(21.7, 23.4), si = shoe(16.8, 17)
  const rz = (y: number) => roofTop(y)
  for (let i = 0; i < so.length - 1; i++) {
    const a = so[i], b = so[i + 1], p = si[i], q = si[i + 1], m: V3 = [(a[0] + b[0]) / 2 - XC, (a[1] + b[1]) / 2 + 3.5, 0]
    face(steel, [[...a, rz(a[1]) - 0.05], [...b, rz(b[1]) - 0.05], [...b, rz(b[1]) + 0.6], [...a, rz(a[1]) + 0.6]] as V3[], m)
    face(steel, [[...p, rz(p[1]) - 0.05], [...q, rz(q[1]) - 0.05], [...q, rz(q[1]) + 1.1], [...p, rz(p[1]) + 1.1]] as V3[], [-m[0], -m[1], 0])
    face(glass, [[...a, rz(a[1]) + 0.6], [...b, rz(b[1]) + 0.6], [...q, rz(q[1]) + 1.1], [...p, rz(p[1]) + 1.1]] as V3[], [0, 0, 1])
    if (detail) for (const s of [0, 0.5]) {
      const mix = (u: XY, v: XY, k: number): XY => [u[0] + (v[0] - u[0]) * k, u[1] + (v[1] - u[1]) * k], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, h = 0.09 / L
      const [A, B, C, D] = [mix(a, b, s - h * 0), mix(a, b, s + 2 * h), mix(p, q, s + 2 * h), mix(p, q, s)]
      face(steel, [[...A, rz(A[1]) + 0.65], [...B, rz(B[1]) + 0.65], [...C, rz(C[1]) + 1.15], [...D, rz(D[1]) + 1.15]] as V3[], [0, 0, 1])
    }
  }
  for (const i of [0, so.length - 1]) face(steel, [[...so[i], rz(-3.5)], [...si[i], rz(-3.5)], [...si[i], rz(-3.5) + 1.1], [...so[i], rz(-3.5) + 0.6]] as V3[], [0, -1, 0])

  // ---------------------------------------------------------------- stage tower
  const tower = rectRing(T0[0], T1[1], T1[0], T0[1])
  steel.loft([up(tower, 23.2), up(tower, TZ)])
  const ti = rectRing(T0[0] + 0.7, T1[1] + 0.7, T1[0] - 0.7, T0[1] - 0.7)
  tower.forEach((_, i) => { const j = (i + 1) % 4; face(steel, [[...tower[i], TZ], [...tower[j], TZ], [...ti[j], TZ], [...ti[i], TZ]] as V3[], [0, 0, 1]); face(steel, [[...ti[i], TZ - 0.5], [...ti[j], TZ - 0.5], [...ti[j], TZ], [...ti[i], TZ]] as V3[], [XC - (ti[i][0] + ti[j][0]) / 2, -30.2 - (ti[i][1] + ti[j][1]) / 2, 0]) })
  dark.cap(up(ti, TZ - 0.5), true)
  if (detail) {
    tower.forEach((a, i) => {
      const w = new Wall(a, tower[(i + 1) % 4])
      for (let k = 1; k < 7; k++) w.rect(dark, (k * w.L) / 7 - 0.07, (k * w.L) / 7 + 0.07, 23.4, TZ - 0.15, 0.04)
    })
    // Rooflights and vents on the tower, plant louvres beside it, small hatches on the roof.
    for (const [x, y] of [[-3, -22], [-3, -36], [12, -22], [14, -40]]) box(steel, x - 1, x + 1, y - 2.6, y + 2.6, TZ - 0.5, TZ + 0.1)
    for (let k = 0; k < 4; k++) box(steel, -29.5 + k * 3.6, -28.7 + k * 3.6, -67, -51.5, 23.4, 24.6)
    for (let k = 0; k < 3; k++) box(steel, -23.6 + k * 3, -22.8 + k * 3, -33, -24, 23.4, 24.6)
    for (const [x, y] of [[-20, 12], [-24, -8], [30, 14], [33, -6], [4, 3], [10, -58], [30, -60]]) box(steel, x - 0.9, x + 0.9, y - 1.2, y + 1.2, 23.5, 24.4)
  }

  // ---------------------------------------------------------------- the foyer front
  const J = JOINTS
  const plan = (z: number, off = 0) => { const [w, y] = foyer(z); return bow(w + off, y + off, J) }
  const skirt = (p: Part | ((i: number, k: number) => Part), zs: number[], off = 0) => {
    for (let k = 0; k < zs.length - 1; k++) {
      const a = plan(zs[k], off), b = plan(zs[k + 1], off)
      for (let i = 0; i < a.length - 1; i++) {
        const m: V3 = [(a[i][0] + a[i + 1][0]) / 2 - XC, (a[i][1] + a[i + 1][1]) / 2 - 6, 0]
        if (i === 0 || i === a.length - 2) m[1] = 0
        face(typeof p === 'function' ? p(i, k) : p, [[...a[i], zs[k]], [...a[i + 1], zs[k]], [...b[i + 1], zs[k + 1]], [...b[i], zs[k + 1]]] as V3[], m)
      }
    }
  }
  const lip = (z0: number, off0: number, z1: number, off1: number, dir: number, p = steel) => {
    const a = plan(z0, off0), b = plan(z1, off1)
    for (let i = 0; i < a.length - 1; i++) face(p, [[...a[i], z0], [...a[i + 1], z0], [...b[i + 1], z1], [...b[i], z1]] as V3[], [0, 0, dir])
  }
  // The red-stained auditorium shell shows through the middle of the glass.
  const mid = (J.length * 2) / 2 // index of the axis joint in the plan ring
  const n = 3
  skirt((i, k) => (k === 1 && i >= mid - n && i < mid + n ? red : win), [4.1, 5.4, 13.2, 15, 16.5, 17.6])
  // Steel bands: ten real ones, a fascia at the foot and a parapet rail over them.
  const bands = detail ? [5.5, 6.6, 7.7, 8.75, 9.85, 10.95, 12.1, 13.25, 14.4, 15.45, 16.5] : [6.4, 8.6, 10.8, 13, 15.2]
  const hb = detail ? 0.19 : 0.32, out = detail ? 0.45 : 0.5
  const ring = (z: number, h: number, o: number, under = true) => {
    skirt(steel, [z - h, z + h], o); lip(z + h, -0.1, z + h, o, 1); if (under) lip(z - h, -0.1, z - h, o, -1)
  }
  for (const z of bands) ring(z, hb, out)
  skirt(steel, [3.1, 4.25], 0.4); lip(4.25, -0.1, 4.25, 0.4, 1)
  skirt(steel, [17.3, 17.85], 0.3); lip(17.3, -0.1, 17.3, 0.3, -1)
  if (detail) {
    // Glazing joints at the facets, and the rail above the terrace.
    for (let k = 0; k < 3; k++) {
      const [za, zb] = [[4.2, 9], [9, 14], [14, 17.4]][k], a = plan(za, 0.06), b = plan(zb, 0.06)
      for (let i = 1; i < a.length - 1; i++) {
        const l = Math.hypot(a[i + 1][0] - a[i - 1][0], a[i + 1][1] - a[i - 1][1]), tx = ((a[i + 1][0] - a[i - 1][0]) / l) * 0.09, ty = ((a[i + 1][1] - a[i - 1][1]) / l) * 0.09
        const o: V3 = [ty, -tx, 0], push = 0.03 / 0.09
        const P = (q: XY, s: number, z: number): V3 => [q[0] + s * tx + o[0] * push, q[1] + s * ty + o[1] * push, z]
        face(steel, [P(a[i], -1, za), P(a[i], 1, za), P(b[i], 1, zb), P(b[i], -1, zb)], o)
      }
    }
    ring(18.65, 0.1, 0.1)
    const a = plan(17.8), b = plan(18.6)
    for (let i = 1; i < a.length - 1; i++) box(steel, Math.min(a[i][0], b[i][0]) - 0.08, Math.max(a[i][0], b[i][0]) + 0.08, Math.min(a[i][1], b[i][1]) - 0.08, Math.max(a[i][1], b[i][1]) + 0.08, 17.8, 18.6)
  } else ring(18.6, 0.16, 0.1)

  // Set back behind it: the glazed ground floor and the restaurant storey, on ten columns.
  const IA = 24.8, IY = 31.4
  const inset = bow(IA, IY, J)
  const io = (i: number): V3 => [(inset[i][0] + inset[i + 1][0]) / 2 - XC, i === 0 || i === inset.length - 2 ? 0 : (inset[i][1] + inset[i + 1][1]) / 2 - 6, 0]
  const foot = plan(3.1, 0.4), terrace = plan(17.85, 0.3)
  for (let i = 0; i < inset.length - 1; i++) {
    const a = inset[i], b = inset[i + 1], end = i === 0 || i === inset.length - 2
    face(end ? stone : win, [[...a, end ? -FOOT : 0], [...b, end ? -FOOT : 0], [...b, 3.1], [...a, 3.1]] as V3[], io(i))
    if (!end) face(stone, [[...a, -FOOT], [...b, -FOOT], [...b, 0], [...a, 0]] as V3[], io(i))
    face(win, [[...a, 17.5], [...b, 17.5], [...b, soffit(b[1]) + 0.05], [...a, soffit(a[1]) + 0.05]] as V3[], io(i))
    face(steel, [[...foot[i], 3.1], [...foot[i + 1], 3.1], [...b, 3.1], [...a, 3.1]] as V3[], [0, 0, -1])
    face(dark, [[...terrace[i], 17.85], [...terrace[i + 1], 17.85], [...b, 17.85], [...a, 17.85]] as V3[], [0, 0, 1])
  }
  const insetY = (dx: number) => 6 + (IY - 6) * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(dx) / IA, 3.2)), 1 / 3.2)
  for (const dx of [4.45, 13.3, 20.3, 24.3]) for (const s of [-1, 1]) {
    const x = XC + s * dx, y = insetY(dx) + (dx > 24 ? -1.5 : 0.35), r = 0.55
    for (const [z0, z1] of [[0, 3.1], [17.8, soffit(y) + 0.05]]) box(steel, x - r, x + r, y - r, y + r, z0, z1)
  }
  if (detail) {
    // Three revolving doors on the axis bays, plain doors beside them, joints in both glass walls.
    for (const dx of [-8.9, 0, 8.9]) {
      const y = insetY(dx) - 0.1, a = Array.from({ length: 7 }, (_, i): XY => { const t = (i / 6) * Math.PI; return [XC + dx + 1.9 * Math.cos(t), y + 1.5 * Math.sin(t)] })
      for (let i = 0; i < 6; i++) {
        const m: V3 = [Math.cos(((i + 0.5) / 6) * Math.PI), Math.sin(((i + 0.5) / 6) * Math.PI), 0]
        face(win, [[...a[i], 0], [...a[i + 1], 0], [...a[i + 1], 2.4], [...a[i], 2.4]] as V3[], m); face(steel, [[...a[i], 2.4], [...a[i + 1], 2.4], [...a[i + 1], 2.8], [...a[i], 2.8]] as V3[], m)
      }
      steel.cap(a.map(([p, q]): V3 => [p, q, 2.8]), true)
      for (const i of [0, 2, 4, 6]) box(steel, a[i][0] - 0.08, a[i][0] + 0.08, a[i][1] - 0.08, a[i][1] + 0.08, 0, 2.4)
    }
    for (let i = 1; i < inset.length - 2; i++) {
      const w = new Wall(inset[i], inset[i + 1]); if (w.L < 1.4) continue
      const k = Math.max(1, Math.round(w.L / 1.7))
      for (let q = 0; q <= k; q++) {
        const u = Math.min(w.L - 0.06, Math.max(0.06, (q * w.L) / k))
        w.rect(steel, u - 0.05, u + 0.05, 0, 3.1, 0.05); w.rect(steel, u - 0.05, u + 0.05, 17.8, soffit(w.at(u, 0)[1]), 0.05)
      }
    }
    for (const dx of [-20, -16, 16, 20]) {
      const s = Math.sign(dx), a: XY = [XC + dx + 1, insetY(dx + 1)], b: XY = [XC + dx - 1, insetY(dx - 1)], w = new Wall(a, b)
      void s; w.rect(steel, 0, w.L, 0, 2.5, 0.12); w.rect(win, 0.14, w.L / 2 - 0.07, 0.1, 2.36, 0.16); w.rect(win, w.L / 2 + 0.07, w.L - 0.14, 0.1, 2.36, 0.16)
    }
  }

  // Everything above is measured from the pavement; stand it on the foot.
  for (const p of [stone, steel, dark, win, red, glass]) for (let i = 0; i < p.pos.length; i += 3) { p.pos[i] += DX; p.pos[i + 1] += FOOT; p.pos[i + 2] -= DY }

  // Night: the foyer lights wash the soffit around it, and low fittings the stone beside it.
  const near = (x: number, y: number) => Math.hypot(Math.max(0, Math.abs(x - DX - XC) - 14), Math.max(0, Math.abs(y - DY - 22) - 10))
  const wash = (p: V3, m: V3) => (m[2] < -0.5 && p[2] > FOOT + 18 && p[1] - DY > -3 ? 0.75 * Math.max(0, 1 - near(p[0], p[1]) / 34) : 0)
  const uplight = (p: V3, m: V3) => (m[1] > 0.5 && p[1] - DY > -3 ? 0.55 * Math.max(0, 1 - (p[2] - FOOT) / 16) : 0)
  ship('Copenhagen Opera House', detail ? 'copenhagen-opera.detail' : 'copenhagen-opera', [
    { part: stone, material: { ...finish('opera-jura-limestone', 0xeaddc8), floodlight: uplight } },
    { part: steel, material: { ...finish('opera-steel', 0xbcc1c4) } },
    { part: dark, material: { ...finish('opera-roof', 0x8a9098), floodlight: wash } },
    { part: win, material: PALETTE.window },
    { part: red, material: { name: 'window-2', color: 0x836d6e, roughness: 0.35 } },
    { part: glass, material: { ...PALETTE.glass, color: 0x86a5ae } },
  ], { bearing: 295.3, osm: 'way/1088494374', height: 38 + FOOT }, detail ? 40000 : 6500, detail ? 1_500_000 : 250_000)
}

if (import.meta.main) { build(false); build(true) }
