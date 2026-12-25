/**
 * Altes Stadthaus Dortmund (Friedensplatz 5, opened 1899). Low and detail models.
 * Drawn with the wall kit of dortmund-reinoldikirche.ts.
 *
 * Frame while drawing: X along the entrance front (right as seen from the square), Y into the building, heights over the
 * pavement at the entrance. The placement's bearing is 36.2 degrees, so the front looks south-west. The west front and
 * the south-east gable front leave the entrance front at the same angle (55.3 degrees), so both are drawn by one function.
 *
 * One model: OSM way/104749640 with its parts. Left to the map:
 *  - way/699780878, the link to the north: a six-storey brick building with plain windows, the same fabric as the
 *    office block Olpe 1 (Einwohnermeldeamt Dortmund.jpg, Stadthaus Friedensplatz.jpg); it only touches the north wall.
 *  - way/287236750, the rear wing whose south front stands inside the glass hall, and way/31307523, the Berswordt-Halle.
 * Walls pulled back 0.6 m from the shared line, so that the map's 1.5 m grid does not count the neighbour as covered:
 * the north end wall (way/699780878) and the rear wall of the south-east wing (way/287236750, way/31307523). The
 * south-east gable is therefore 8.3 m wide instead of 8.9 m.
 *
 * Sources
 *  - OpenStreetMap, ODbL: way/104749640 and its parts, neighbours.
 *  - Geobasis NRW, dl-de/zero-2-0: surface and terrain model (1 m), true orthophoto, LoD2 solids.
 *    https://www.opengeodata.nrw.de/produkte/geobasis/
 *  - Wikimedia Commons photos:
 *  - Dortmund - Altes Stadthaus.jpg — Fred Romero, CC BY 2.0
 *    https://commons.wikimedia.org/wiki/File:Dortmund_-_Altes_Stadthaus.jpg
 *  - Dortmund - Altes Stadthaus (1).jpg — Fred Romero, CC BY 2.0
 *    https://commons.wikimedia.org/wiki/File:Dortmund_-_Altes_Stadthaus_(1).jpg
 *  - Dortmund - Altes Stadthaus (2).jpg — Fred Romero, CC BY 2.0
 *    https://commons.wikimedia.org/wiki/File:Dortmund_-_Altes_Stadthaus_(2).jpg
 *  - Dortmund - Altes Stadthaus (3).jpg — Fred Romero, CC BY 2.0
 *    https://commons.wikimedia.org/wiki/File:Dortmund_-_Altes_Stadthaus_(3).jpg
 *  - AltesStadthaus Dortmund 072017 01.jpg — Eurext, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:AltesStadthaus_Dortmund_072017_01.jpg
 *  - Stadthaus Friedensplatz.jpg — Lucas Kaufmann, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Stadthaus_Friedensplatz.jpg
 *  - Stadthaus Dortmund.jpg — Lucas Kaufmann, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Stadthaus_Dortmund.jpg
 *  - IMG 2104-Altes-Rathaus-Dortmund.jpg — Mathias Bigge, CC BY-SA 2.5
 *    https://commons.wikimedia.org/wiki/File:IMG_2104-Altes-Rathaus-Dortmund.jpg
 *  - IMG 2111-Altes-Rathaus-Giebel.jpg — Mathias Bigge, CC BY-SA 2.5
 *    https://commons.wikimedia.org/wiki/File:IMG_2111-Altes-Rathaus-Giebel.jpg
 *  - Altes-Rathaus-IMG 1223 Kopie.jpg — M. Bigge, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Altes-Rathaus-IMG_1223_Kopie.jpg
 *  - NRW, Dortmund, Friedensplatz - Altes Stadthaus 01.jpg — Александр Островский, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:NRW,_Dortmund,_Friedensplatz_-_Altes_Stadthaus_01.jpg
 *  - NRW, Dortmund, Friedensplatz - Altes Stadthaus 02.jpg — Александр Островский, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:NRW,_Dortmund,_Friedensplatz_-_Altes_Stadthaus_02.jpg
 *  - NRW, Dortmund, Friedensplatz - Altes Stadthaus 03.jpg — Александр Островский, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:NRW,_Dortmund,_Friedensplatz_-_Altes_Stadthaus_03.jpg
 *  - Einwohnermeldeamt Dortmund.jpg — Joehawkins, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Einwohnermeldeamt_Dortmund.jpg
 *  - Berswordthall-IMG 1270.jpg — M. Bigge, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Berswordthall-IMG_1270.jpg
 *  - Altes Stadthaus Dortmund Nacht.jpg — Pedelecs, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Altes_Stadthaus_Dortmund_Nacht.jpg
 *  - Dortmund 003.jpg — Kore Nordmann (Kore), CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Dortmund_003.jpg
 *
 * Measured: plan (OSM), eaves, ridges and roof slopes (surface model), pavement 93.7 m a.s.l. at the entrance.
 * Read off two nearly frontal photos (IMG 2104, IMG 1223), scaled by the plan's widths and the surface model's heights:
 *    every storey, window, cornice, gable outline, clock (2 m) and eagle field; gable top 28.8 m over the pavement.
 * Counted in photos: 5 bays and 13 attic lights on the west front, two axes in each side gable, 2 + 3 + 2 lights on the
 *    entrance front, 4 columns in two pairs and 2 single ones, three windows per floor on each oriel.
 * Estimated: relief depths, portico depth (1.55 m, surface model), position of the west front's bays (+- 0.3 m).
 * Simplified: carved panels, foliage, keystone heads, arms without charges, the two seated figures as posed masses, the
 *    iron scrollwork. The dark material also stands for the shadowed grounds of the carvings.
 * Not seen in any photo: the yard walls, the party walls and the north end over the link. They are plain render, without
 *    windows. A low annexe in the yard (surface model, 5 m) is not in OSM and is left out.
 *
 * Night: the fronts to the square are floodlit (Altes Stadthaus Dortmund Nacht.jpg, Dortmund 003.jpg); windows glow.
 * Ground: y = 0 is the lowest map terrain below the building (90.86 m a.s.l., in the yard). The pavement at the entrance
 *    stands 2.8 m over it and is drawn at 3.05 m, because the map terrain rises to there at the doors; plinth walls run plain down to 0.
 */
import { Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { arch, at, bar, box, disc, edgeFace, ext, facing, grow, lid, plane, poly, prism, rect, relief, rim, ring, roundArch, saveModel, shift, strip, type Cut, type Face, type Spec, type XY } from './dortmund-reinoldikirche'

const ID = 'dortmund-altes-stadthaus'

// Frame: X along the front (right as seen from the square), Y inwards, both from the front's axis; heights are metres
// over the pavement at the entrance. `save` moves them to the anchor and adds G.
const G = 3.05 // pavement at the entrance over y = 0 (90.86 m a.s.l.)
const OX = -7.0 // the anchor in this frame
const YF = -19.3 // front wall
const A: XY = [-0.5651, 0.825] // along the west front, away from the square
const B: XY = [0.825, 0.5651] // into the building from it
const YC = -16.65, XC = 9
/** A point `s` along the west front from its corner and `t` into the building; and its mirror on the south-east front. */
const wp = (s: number, t: number): XY => [-XC + A[0] * s + B[0] * t, YC + A[1] * s + B[1] * t]
const ep = (s: number, t: number): XY => { const [x, y] = wp(s, t); return [-x, y] }
const v = (p: XY, z: number): V3 => [p[0], p[1], z]

const LW = 8.9 // width of the west gable
const LE = 8.3 // width of the south-east gable (0.6 m short of the neighbour)
const SN = 36.9 // north end (0.6 m short of the neighbour)
const S1 = 20.3, T1 = 10.2, T2 = 15.6 // the wing gets deeper at S1
const ZC = 5.35 // cornice over the ground floor
const ZR = 24.3, ZE = 18.0 // gable roofs
const ZM = 27.4 // main ridge
const WR = 21.5, WE = 17.3 // the wing's ridge and west eave

type M = { sand: Part; white: Part; tile: Part; win: Part; oak: Part; gold: Part }

function build(D: boolean): M {
  const m: M = { sand: new Part(), white: new Part(), tile: new Part(), win: new Part(), oak: new Part(), gold: new Part() }
  const { sand, white, tile, win, oak, gold } = m
  const F: Face = { x: 0, y: YF, nx: 0, ny: -1 } // u = X
  const W: Face = { x: -XC, y: YC, nx: -B[0], ny: -B[1] } // u = -s
  const S: Face = { x: XC, y: YC, nx: B[0], ny: -B[1] } // u = s
  const LOW = 0.07, n = D ? 6 : 4

  // ---- openings
  /** Glazing bars over a pane at depth d: `lights` side by side and a transom. */
  const bars = (f: Face, u: number, hw: number, z0: number, z1: number, d: number, lights: number, transom = 0, w = 0.13) => {
    if (!D) return
    for (let i = 1; i < lights; i++) bar(sand, f, [u - hw + (2 * hw * i) / lights, z0], [u - hw + (2 * hw * i) / lights, z1], w, d, d + 0.12, false)
    if (transom) bar(oak, f, [u - hw, transom], [u + hw, transom], 0.09, d, d + 0.1, false)
  }
  /** A window in a sandstone wall: a real recess (detail) or a flat panel (low). */
  const hole = (f: Face, p: XY[], o: { d?: number; lights?: number; transom?: number } = {}): Cut[] => {
    if (!D) { plane(win, f, p, LOW); return [] }
    const dp = o.d ?? 0.28, us = p.map((q: XY) => q[0]), zs = p.map((q: XY) => q[1]), a = Math.min(...us), b = Math.max(...us)
    bars(f, (a + b) / 2, (b - a) / 2, Math.min(...zs), Math.max(...zs), -dp, o.lights ?? 1, o.transom)
    return [{ p, d: -dp, m: win, side: sand }]
  }
  /** Openings in a proud sandstone surround on a rendered wall. */
  const framed = (f: Face, plate: XY[], panes: XY[][], o: { transom?: number; proud?: number; ears?: number[] } = {}) => {
    if (!D) { plane(sand, f, plate, LOW); for (const p of panes) plane(win, f, p, LOW * 2); return }
    const t = o.proud ?? 0.22
    relief(sand, f, plate, t, panes.map((p: XY[]): Cut => ({ p, d: 0.07, m: win, side: sand })))
    rim(sand, f, plate, 0, t)
    for (const p of panes) { const us = p.map((q: XY) => q[0]); if (o.transom) bar(oak, f, [Math.min(...us), o.transom], [Math.max(...us), o.transom], 0.09, 0.07, 0.17, false) }
    const us = plate.map((q: XY) => q[0]), a = Math.min(...us), b = Math.max(...us)
    for (const z of o.ears ?? []) { box(sand, f, a - 0.2, a, z, z + 0.38, 0, t - 0.07, 'r'); box(sand, f, b, b + 0.2, z, z + 0.38, 0, t - 0.07, 'l') }
  }
  const sill = (f: Face, u: number, hw: number, z: number, d = 0.36, h = 0.2) => box(sand, f, u - hw, u + hw, z - h, z, 0, d)
  /** A little gable over a window: raking mouldings round a carved field. */
  const pediment = (f: Face, u: number, hw: number, z: number, h: number, d = 0.42) => {
    const p: XY[] = [[u - hw, z], [u + hw, z], [u + hw, z + 0.14], [u, z + h], [u - hw, z + 0.14]]
    if (!D) { plane(sand, f, p, LOW * 2); rim(sand, f, p, 0, LOW * 2); return }
    const k = 0.62, q: XY[] = [[u - hw * k, z + 0.2], [u + hw * k, z + 0.2], [u, z + 0.2 + (h - 0.14) * k]]
    relief(sand, f, p, d, [{ p: q, d: d - 0.2, m: oak, side: sand }])
    rim(sand, f, p, 0, d)
    box(sand, f, u - hw * 0.16, u + hw * 0.16, z + 0.24, z + 0.2 + (h - 0.14) * k * 0.62, d - 0.2, d - 0.08)
  }
  /** A carved panel: scrolls round one or two painted shields. */
  const carved = (f: Face, u: number, hw: number, z0: number, z1: number, d: number, shields: number[], rosette = false) => {
    const h = z1 - z0, zc = (z0 + z1) / 2
    if (!D) { for (const s of shields) plane(white, f, [[u + s - 0.17, zc - 0.05], [u + s, zc - 0.38], [u + s + 0.17, zc - 0.05], [u + s + 0.17, zc + 0.3], [u + s - 0.17, zc + 0.3]], d + LOW); return }
    if (rosette) { rim(sand, f, disc(u, zc, h * 0.3, 8), d, d + 0.12); plane(sand, f, disc(u, zc, h * 0.3, 8), d + 0.12); for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) bar(sand, f, [u + a * h * 0.24, zc + b * h * 0.24], [u + a * hw * 0.8, zc + b * h * 0.4], 0.1, d, d + 0.09); return }
    for (const s of shields) {
      const p: XY[] = [[u + s - 0.19, zc - 0.08], [u + s, zc - 0.42], [u + s + 0.19, zc - 0.08], [u + s + 0.19, zc + 0.26], [u + s - 0.19, zc + 0.26]]
      rim(white, f, p, d, d + 0.2); plane(white, f, p, d + 0.2)
      box(sand, f, u + s - 0.26, u + s + 0.26, zc + 0.27, zc + 0.44, d, d + 0.26)
    }
    // the foliage: spirals between the shields and the frame
    const stops = [-hw, ...shields, hw]
    for (let i = 0; i + 1 < stops.length; i++) {
      const a = stops[i] + (i ? 0.24 : 0.05), b = stops[i + 1] - (i + 2 < stops.length ? 0.24 : 0.05), w = b - a
      if (w < 0.3) continue
      const k = Math.max(1, Math.round(w / 0.62)), mir = i ? 1 : -1, wave: XY[] = []
      for (let j = 0; j <= k * 4; j++) wave.push([u + a + (w * j) / (k * 4), zc + mir * h * 0.24 * Math.sin((Math.PI * j) / 2 + 0.6)])
      strip(sand, f, wave, 0.1, d, d + 0.12, false, true)
      for (let j = 0; j < k * 2; j++) { // a leaf in each bend
        const c = u + a + (w * (j + 0.42)) / (k * 2), z = zc - mir * (j % 2 ? -1 : 1) * h * 0.2, q = disc(c, z, Math.min(0.13, h * 0.13), 6, j % 2 ? 0 : 0.5)
        plane(sand, f, q, d + 0.1); rim(sand, f, q, d, d + 0.1)
      }
    }
  }
  /** Alternating quoins between z0 and z1, growing from the edge u towards `dir`. */
  const quoins = (f: Face, u: number, dir: number, z0: number, z1: number, a = 0.45, b = 0.8) => {
    if (!D) { box(sand, f, Math.min(u, u + (dir * (a + b)) / 2), Math.max(u, u + (dir * (a + b)) / 2), z0, z1, 0, LOW); return }
    const k = Math.max(1, Math.round((z1 - z0) / 0.52)), h = (z1 - z0) / k
    for (let i = 0; i < k; i++) { const w = i % 2 ? a : b; box(sand, f, Math.min(u, u + dir * w), Math.max(u, u + dir * w), z0 + h * i, z0 + h * (i + 1), 0, 0.1, `${i ? 'b' : ''}`.replace('b', '')) }
  }
  /** A turned column: base, shaft with a ring, bell and abacus. */
  const column = (x: number, y: number, z0: number, z1: number, r: number, banded = false, sides = D ? 12 : 6) => {
    const h = z1 - z0, a = (k: number, z: number) => ring(x, y, r * k, sides, 180 / sides, z)
    if (!D) { sand.loft([a(1.05, z0), a(0.9, z1 - h * 0.14), a(1.45, z1)]); return }
    const b = Math.min(0.3, h * 0.1), c = Math.min(0.55, h * 0.16)
    const lv: V3[][] = [a(1.35, z0), a(1.35, z0 + b * 0.5), a(1.02, z0 + b)]
    if (banded) lv.push(a(1.0, z0 + h * 0.36), a(1.22, z0 + h * 0.37), a(1.22, z0 + h * 0.4), a(1.0, z0 + h * 0.41))
    lv.push(a(0.88, z1 - c), a(1.12, z1 - c * 0.92), a(0.95, z1 - c * 0.75), a(1.3, z1 - c * 0.3), a(1.45, z1 - c * 0.28), a(1.45, z1))
    sand.loft(lv)
  }
  /** A moulding round a wall: a sloped-topped course from u0 to u1. */
  const course = (f: Face, u0: number, u1: number, z0: number, z1: number, d: number, ends = '') => D
    ? ext(sand, f, [[0, z0], [d * 0.5, z0], [d * 0.6, (z0 + z1) / 2], [d, (z0 + z1) / 2], [d, z1 - 0.04], [0, z1 + 0.06]], u0, u1, [5], ends)
    : box(sand, f, u0, u1, z0, z1, 0, d, ends)

  // ================================================================ body: walls down to the ground
  const foot = -G
  const north = wp(SN, 0), backN = wp(SN, T2), backS = wp(S1, T2), inner = wp(S1, T1), c1 = wp(LW, T1), e2 = wp(LW, 16.36), e1 = ep(LE, 0)
  const wallTo = (p: Part, a: XY, b: XY, z0: number, z1: number, z2 = z1) => p.quad(v(a, z0), v(b, z0), v(b, z2), v(a, z1))
  // yard, party and north walls, seen by nobody's camera so far: plain render
  wallTo(white, e1, e2, foot, ZE + 0.1)
  wallTo(white, e2, c1, foot, ZE + 0.1)
  wallTo(white, c1, inner, foot, 17.7)
  wallTo(white, inner, backS, foot, 17.7, 17.5)
  wallTo(white, backS, backN, foot, 17.5)
  poly(white, [v(backN, foot), v(north, foot), v(north, WE), v(wp(SN, 3), WR), v(backN, 17.5)])
  poly(white, [v(inner, 17.7), v(backS, 17.5), v(wp(S1, 3), WR)]) // the step between the two rear roofs

  poly(white, [v(wp(LW, 9.4), ZE + 0.1), v(wp(LW, T1), ZE + 0.1), v(wp(LW, T1), 17.65)]) // over the wing's lower eave
  // ================================================================ roofs
  const roof = (q: V3[]) => facing(tile, q, [q[0][0], q[0][1], 999])
  // front gable's roof with its hip, the ridge between the side gables, and the side gables' roofs
  const yr = -9.45, yp = -14.15, hx = (ZM - ZR) / 1.47, bx = 6.3, bz = ZM - 1.47 * bx
  for (const g of [-1, 1]) roof([[0, YF + 0.3, ZM], [0, yp, ZM], [g * hx, yr, ZR], [g * bx, yr, bz], [g * bx, YF + 0.3, bz]])
  roof([[0, yp, ZM], [-hx, yr, ZR], [hx, yr, ZR]])
  const kw = 6.25, ke = 6.69, rw = wp(LW / 2, kw), re = ep(LE / 2, ke)
  roof([v(rw, ZR), v(re, ZR), v(e2, ZE + 0.1)])
  roof([v(rw, ZR), v(re, ZR), [8.2, -15.6, 18.2], [-8.2, -15.6, 18.2]])
  roof([v(wp(LW / 2, -0.0), ZR), v(rw, ZR), v(e2, ZE + 0.1), v(wp(LW, 0), ZE + 0.1)])
  roof([v(wp(LW / 2, 0), ZR), v(rw, ZR), v(wp(0, 7.5), ZE), v(wp(0, 0), ZE)])
  roof([v(ep(LE / 2, 0), ZR), v(re, ZR), v(e2, ZE + 0.1), v(e1, ZE + 0.1)])
  roof([v(ep(LE / 2, 0), ZR), v(re, ZR), v(ep(0, 7.5), ZE), v(ep(0, 0), ZE)])
  // the wing: steep to the square, shallow to the yard
  const EV = 0.42
  roof([v(wp(6, 0), WE), v(wp(SN, 0), WE), v(wp(SN, 3), WR), v(wp(6, 3), WR)])
  roof([v(wp(LW + 0.05, -EV), WE - 0.15), v(wp(SN, -EV), WE - 0.15), v(wp(SN, 0), WE), v(wp(LW + 0.05, 0), WE)])
  roof([v(wp(6, 3), WR), v(wp(S1, 3), WR), v(inner, 17.7), v(wp(6, T1), 17.7)])
  roof([v(wp(S1, 3), WR), v(wp(SN, 3), WR), v(backN, 17.5), v(backS, 17.5)])
  // ridge tiles
  if (D) {
    const ridge = (a: V3, b: V3) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), x = (-(b[1] - a[1]) / l) * 0.2, y = ((b[0] - a[0]) / l) * 0.2, up = 0.12, dn = 0.36
      for (const g of [-1, 1]) facing(tile, [[a[0], a[1], a[2] + up], [b[0], b[1], b[2] + up], [b[0] + g * x, b[1] + g * y, b[2] - dn], [a[0] + g * x, a[1] + g * y, a[2] - dn]], [(a[0] + b[0]) / 2 + g * x * 20, (a[1] + b[1]) / 2 + g * y * 20, a[2] + 20]) }
    ridge([0, YF + 0.4, ZM], [0, yp, ZM]); ridge(v(rw, ZR), v(re, ZR)); ridge(v(wp(LW / 2, 0.4), ZR), v(rw, ZR)); ridge(v(ep(LE / 2, 0.4), ZR), v(re, ZR)); ridge(v(wp(6.6, 3), WR), v(wp(SN - 0.4, 3), WR))
    for (const g of [-1, 1]) ridge([0, yp, ZM], [g * hx, yr, ZR])
  }
  // coping of the north end wall, white as in the photos
  {
    const f: Face = { x: north[0], y: north[1], nx: A[0], ny: A[1] } // u = -t
    const c = (t: number, z: number): XY => [-t, z]
    const q: XY[][] = [[c(-0.46, WE - 0.12), c(3, WR + 0.3)], [c(3, WR + 0.3), c(T2, 17.75)]]
    for (const [a, b] of q) {
      const lo = (p: XY): XY => [p[0], p[1] - 0.45]
      poly(white, [at(f, ...b, 0), at(f, ...a, 0), at(f, ...a, -0.45), at(f, ...b, -0.45)])
      facing(white, [at(f, ...a, -0.45), at(f, ...b, -0.45), at(f, ...lo(b), -0.45), at(f, ...lo(a), -0.45)], at(f, -5, 20, -9))
      facing(white, [at(f, ...a, 0), at(f, ...b, 0), at(f, ...lo(b), 0), at(f, ...lo(a), 0)], at(f, -5, 20, 9))
    }
    const a = c(-0.46, WE - 0.12); facing(white, [at(f, ...a, 0), at(f, ...a, -0.45), at(f, a[0], a[1] - 0.4, -0.45), at(f, a[0], a[1] - 0.4, 0)], at(f, 9, 17, 0))
    plane(white, f, [c(3, WR - 0.3), c(0, 16.9), c(-0.46, 16.9), c(-0.46, WE - 0.3), c(3, WR)], 0)
    facing(white, [at(f, 0.46, 16.9, 0), at(f, 0.46, 16.9, -0.45), at(f, 0.46, WE - 0.3, -0.45), at(f, 0.46, WE - 0.3, 0)], at(f, 9, 17, 0))
    facing(white, [at(f, 0.333, 16.9, -0.45), at(f, -0.7, 16.9, -0.45), at(f, -0.7, 18.279, -0.45)], at(f, -5, 20, -9)); // its back, down to the gutter's end and in under the roof
    facing(white, [at(f, 0, 16.9, 0), at(f, 0.46, 16.9, 0), at(f, 0.46, 16.9, -0.45), at(f, 0, 16.9, -0.45)], at(f, 0, -99, 0))
    const e = c(T2, 17.75); facing(white, [at(f, ...e, 0), at(f, ...e, -0.45), at(f, e[0], e[1] - 0.45, -0.45), at(f, e[0], e[1] - 0.45, 0)], at(f, -99, 17, 0))
  }

  // ================================================================ the wing's west front (five bays)
  const BAYS = [12.1, 17.7, 22.85, 28.2, 33.85]
  {
    const f = W, u0 = -SN, u1 = -LW
    // ground floor, first and second floor, attic: one rendered face; the sandstone lies on it
    plane(white, f, rect(u0, u1, foot, WE), 0)
    // plinth: pale stone below, sandstone course above
    box(white, f, u0, u1, foot, 0.25, 0, 0.3, 'b')
    box(sand, f, u0, u1, 0.25, 1.15, 0, 0.22, 'b')
    course(f, u0, u1, ZC - 0.35, ZC, 0.28)
    course(f, u0, u1, 13.95, 14.55, 0.36)
    course(f, u0, u1, WE - 0.85, WE - 0.46, 0.34)
    BAYS.forEach((s: number, i: number) => {
      const u = -s, mid = i === 2, hw = 1.3
      // arched shop-size windows in rusticated surrounds
      const zt = 4.35, zs = 3.25, o = (g: number): XY[] => arch(u, hw + g, 1.15, zs, zt + g, D ? 7 : 5)
      framed(f, o(0.42), [o(0)], { ears: D ? [1.5, 2.4] : [] })
      if (D) {
        for (const x of [-0.42, 0.42]) bar(oak, f, [u + x, 1.15], [u + x, zt - 0.12], 0.13, 0.07, 0.19, false)
        bar(oak, f, [u - hw, zs - 0.15], [u + hw, zs - 0.15], 0.13, 0.07, 0.19, false)
        for (let k = 0; k < 9; k++) { // stepped voussoirs
          const a = Math.PI * (0.14 + (0.72 * k) / 8), r0 = 1.3, r1 = k % 2 ? 1.9 : 2.08, w = (0.72 * Math.PI) / 16
          const e = [a - w, a + w].map((q: number): XY => [Math.cos(q), Math.sin(q)])
          const pt = (r: number, q: XY): XY => [u + r * q[0], zs + (r * q[1] * (zt + 0.42 - zs)) / (hw + 0.42)]
          const p: XY[] = [pt(r0 + 0.36, e[0]), pt(r1, e[0]), pt(r1, e[1]), pt(r0 + 0.36, e[1])]
          plane(sand, f, p, 0.3); rim(sand, f, p, 0, 0.3);
        }
        box(sand, f, u - 0.18, u + 0.18, zt + 0.1, zt + 0.78, 0, 0.42)
        // cellar window
        box(oak, f, u - 0.95, u + 0.95, -0.5, 0.05, 0.3, 0.38)
      }
      sill(f, u, hw + 0.5, 1.25, 0.34, 0.22)
      if (mid) {
        // the narrow carved axis: a two-light window on each floor, joined by a panel, under a steep gable
        const h = 0.62
        framed(f, rect(u - h - 0.28, u + h + 0.28, ZC, 13.25), [rect(u - h, u - 0.09, 6.15, 8.6), rect(u + 0.09, u + h, 6.15, 8.6), rect(u - h, u - 0.09, 10.6, 12.75), rect(u + 0.09, u + h, 10.6, 12.75)], { proud: 0.3, ears: [6.4, 7.4, 8.4, 10.9, 11.9] })
        plane(oak, f, rect(u - h, u + h, 9.0, 10.2), D ? 0.36 : LOW * 2)
        if (D) { carved(f, u, h, 9.05, 10.2, 0.36, [], true); for (const z of [7.9, 12.1]) for (const g of [-1, 1]) bar(oak, f, [u + (g > 0 ? 0.09 : -h), z], [u + (g > 0 ? h : -0.09), z], 0.09, 0.07, 0.17, false) }
        for (const z of [8.75, 10.5]) sill(f, u, h + 0.4, z, 0.46, 0.16)
        pediment(f, u, h + 0.48, 13.0, 1.15, 0.5)
      } else for (const g of [-1.12, 1.12]) {
        const c = u + g, h = 0.6
        framed(f, rect(c - h - 0.22, c + h + 0.22, 6.05, 9.25), [rect(c - h, c + h, 6.3, 8.95)], { transom: 8.05, ears: [6.6, 7.6, 8.6] })
        pediment(f, c, h + 0.42, 9.2, 1.0)
        sill(f, c, h + 0.36, 6.12, 0.34)
        framed(f, rect(c - h - 0.22, c + h + 0.22, 10.55, 13.2), [rect(c - h, c + h, 10.85, 12.9)], { transom: 12.2, ears: [11.1, 12.1] })
        box(sand, f, c - h - 0.34, c + h + 0.34, 13.15, 13.38, 0, 0.36)
        sill(f, c, h + 0.34, 10.68, 0.34)
        if (D) for (const [z0, z1] of [[6.3, 8.95], [10.85, 12.9]]) bar(oak, f, [c, z0], [c, z1], 0.09, 0.07, 0.17, false)
      }
      // attic arcades: three lights, two over the carved axis
      const lights = mid ? [-0.66, 0.66] : [-1.3, 0, 1.3], w = 0.48, end = lights[lights.length - 1] + w + 0.24
      if (D) {
        // one plate whose head follows the arches
        const top: XY[] = []
        for (const x of [...lights].reverse()) for (let k = 0; k <= 5; k++) { const a = (Math.PI * k) / 5; if (Math.abs(Math.cos(a)) < 0.99) top.push([u + x + 0.66 * Math.cos(a), 15.85 + 0.72 * Math.sin(a)]) }
        framed(f, [[u - end, 14.55], [u + end, 14.55], [u + end, 15.95], ...top, [u - end, 15.95]], lights.map((x: number): XY[] => arch(u + x, w, 14.8, 15.95, 16.38, 5)), { transom: 15.85, ears: [14.75, 15.5] })
        for (const x of lights) box(sand, f, u + x - 0.1, u + x + 0.1, 16.35, 16.72, 0, 0.32)
        for (let k = 0; k + 1 < lights.length; k++) { const c = shift(f, u + lights[k] + 0.65, 0.2); column(c.x, c.y, 14.62, 15.9, 0.12, false, 8) }
        if (mid) for (const g of [-1, 1]) quoins(f, u + g * 1.75, g, 14.6, WE - 0.55, 0.3, 0.6)
      } else framed(f, rect(u - end, u + end, 14.55, 16.62), lights.map((x: number): XY[] => arch(u + x, w, 14.8, 15.9, 16.4, 2)))
    })
    quoins(f, u0, 1, 1.15, ZC - 0.35); quoins(f, u0, 1, ZC, 13.95); quoins(f, u0, 1, 14.6, WE - 0.85)
    // eaves: soffit and gutter
    const ua = u1 - 0.05
    const zg = WE - 0.15
    poly(tile, [at(f, u0, zg - 0.16, 0), at(f, ua, zg - 0.16, 0), at(f, ua, zg - 0.16, EV), at(f, u0, zg - 0.16, EV)])
    poly(tile, [at(f, u0, zg - 0.16, EV), at(f, ua, zg - 0.16, EV), at(f, ua, zg, EV), at(f, u0, zg, EV)])
    facing(tile, [at(f, ua, zg - 0.16, 0), at(f, ua, zg - 0.16, EV), at(f, ua, zg, EV), at(f, ua, WE, 0)], at(f, u1 + 9, 17, 0))
  }

  // ================================================================ gable copings: a band along the outline, scrolls and the top stone
  /** A gable's outline from its right foot over the top to the left foot, mirrored about c; `h` is its right half from below. */
  const outline = (c: number, h: XY[]): XY[] => [...h.map(([x, z]: XY): XY => [c + x, z]), ...[...h].reverse().map(([x, z]: XY): XY => [c - x, z])]
  const gableEdge = (f: Face, o: XY[], w: number, back: number, proud: number) => {
    // the thickness of the wall and its back, then the moulding on its face
    for (let i = 0; i + 1 < o.length; i++) poly(sand, [at(f, ...o[i], -back), at(f, ...o[i], proud), at(f, ...o[i + 1], proud), at(f, ...o[i + 1], -back)].reverse())
    const e = [...o].reverse(), b: Face = { x: f.x, y: f.y, nx: -f.nx, ny: -f.ny }
    plane(sand, b, e.map(([u, z]: XY): XY => [-u, z]).reverse(), back)
    void w
  }

  // ================================================================ the two rendered gables
  const sideGable = (f: Face, c: number, k: number, dir: number, width: number) => {
    const K = (x: number) => x * k, L = Math.min(0, dir * width), R = Math.max(0, dir * width), far = dir * width
    // ground floor in sandstone, on a pale plinth
    const lower = [-1.85, 1.85].map((x: number) => c + K(x)), cuts: Cut[] = []
    for (const u of lower) {
      cuts.push(...hole(f, roundArch(u, 0.85, 1.35, 4.05, n), { lights: 2, d: 0.35 }))
      if (D) { strip(sand, f, arch(u, 1.03, 3.2, 3.2, 4.23, 6), 0.22, 0, 0.14, false, true); box(sand, f, u - 0.17, u + 0.17, 4.05, 4.75, 0, 0.34); bar(sand, f, [u - 0.85, 3.15], [u + 0.85, 3.15], 0.13, -0.35, -0.2, false) }
      sill(f, u, 1.05, 1.35, 0.25)
    }
    relief(sand, f, rect(L, R, foot, ZC), 0, cuts)
    box(white, f, L, R, foot, 0.25, 0, 0.3, 'b')
    box(sand, f, L, R, 0.25, 1.05, 0, 0.18, 'b')
    course(f, L, R, ZC - 0.35, ZC, 0.28)
    // render from there to the coping
    const h: XY[] = ([[4.45, 18.05], [4.42, 18.3], [3.95, 18.75], [3.55, 19.32], [3.35, 19.72], [3.22, 19.78], [3.22, 20.3], [3.02, 20.95], [2.6, 21.4], [2.1, 21.62]] as XY[]).map(([x, z]: XY): XY => [K(x), z])
    const o = outline(c, h)
    plane(white, f, [[L, ZC], [R, ZC], ...o], 0)
    facing(white, [at(f, far, 16.9, 0), at(f, far, 18.1, 0), at(f, far, 18.1, -0.6), at(f, far, 16.9, -0.6)], at(f, far + dir * 30, 17, 0))
    // the gable's thickness, its back, and the sandstone band inside its edge, stepped like quoins
    gableEdge(f, o, 0, 0.55, 0.16)
    const inset = (p: XY[], w: number): XY[] => p.map(([x, z]: XY, i: number): XY => [Math.max(0, x - K(w) * (i < 5 ? 1 : 0.95)), z - (i > 7 ? w * 0.75 : 0)])
    for (const g of [-1, 1]) {
      const a = h, b = inset(h, 0.6)
      for (let i = 0; i + 1 < a.length; i++) {
        const q: XY[] = [a[i], a[i + 1], b[i + 1], b[i]].map(([x, z]: XY): XY => [c + g * x, z])
        facing(sand, q.map((p: XY) => at(f, ...p, 0.16)), at(f, c, 20, 9))
        if (D) facing(sand, [at(f, ...q[3], 0), at(f, ...q[2], 0), at(f, ...q[2], 0.16), at(f, ...q[3], 0.16)], at(f, c, q[2][1] - 0.5, 0.1))
      }
      if (D) {
        for (const [x, z, w] of [[3.55, 18.3, 0.4], [3.1, 18.85, 0.35], [2.75, 19.4, 0.4], [2.5, 20.35, 0.35]] as [number, number, number][]) box(sand, f, Math.min(c + g * K(x), c + g * K(x - w)), Math.max(c + g * K(x), c + g * K(x - w)), z, z + 0.42, 0, 0.1)
        const e = disc(c + g * K(2.45), 21.12, 0.27, 10); plane(sand, f, e, 0.34); rim(sand, f, e, 0, 0.34) // scroll
        const e2 = disc(c + g * K(2.45), 21.12, 0.12, 8); plane(sand, f, e2, 0.42); rim(sand, f, e2, 0.34, 0.42)
      }
      { const x0 = c + g * a[0][0], x1 = c + g * b[0][0]; facing(sand, [at(f, x0, 18.05, 0), at(f, x1, 18.05, 0), at(f, x1, 18.05, 0.16), at(f, x0, 18.05, 0.16)], at(f, x0, -99, 0)) }
    }
    // quoins at the outer edge; the oriel hides the other
    quoins(f, far, -dir, ZC, 13.95); quoins(f, far, -dir, 14.55, 18.05)
    course(f, L, R, 13.95, 14.4, 0.24)
    if (D) course(f, c - K(2.85), c + K(2.85), 19.6, 19.85, 0.14); else plane(sand, f, rect(c - K(2.7), c + K(2.7), 19.6, 19.85), LOW)
    // windows: two axes
    for (const g of [-1.85, 1.85]) {
      const u = c + K(g), w = 0.92, r = 0.24, pr = 0.3
      const lights = (z0: number, z1: number): XY[][] => [rect(u - w, u - 0.1, z0, z1), rect(u + 0.1, u + w, z0, z1)]
      framed(f, rect(u - w - r, u + w + r, 5.9, 13.45), [...lights(6.15, 9.05), ...lights(10.95, 13.1)], { proud: pr, ears: [6.5, 7.5, 8.5, 11.2, 12.2] })
      if (D) for (const z of [8.1, 12.35]) for (const s of [-1, 1]) bar(oak, f, [u + (s > 0 ? 0.1 : -w), z], [u + (s > 0 ? w : -0.1), z], 0.09, 0.07, 0.17, false)
      plane(oak, f, rect(u - w, u + w, 9.62, 10.6), D ? pr + 0.06 : LOW * 2)
      carved(f, u, w, 9.6, 10.6, D ? pr + 0.06 : LOW * 2, [0])
      for (const z of [9.45, 10.9]) sill(f, u, w + 0.42, z, pr + 0.16, 0.17)
      sill(f, u, w + 0.36, 6.05, pr + 0.12)
      pediment(f, u, w + 0.44, 13.4, 1.25, 0.5)
      // twin round-headed lights
      const tw = [u - 0.63, u + 0.63]
      if (D) {
        const top: XY[] = []
        for (const x of [...tw].reverse()) for (let q = 0; q <= 5; q++) { const a = (Math.PI * q) / 5; if (Math.abs(Math.cos(a)) < 0.99) top.push([x + 0.64 * Math.cos(a), 16.15 + 0.78 * Math.sin(a)]) }
        framed(f, [[u - 1.36, 14.5], [u + 1.36, 14.5], [u + 1.36, 16.2], ...top, [u - 1.36, 16.2]], tw.map((x: number): XY[] => arch(x, 0.47, 14.8, 16.2, 16.67, 5)), { transom: 16.1, ears: [14.9, 15.7] })
        for (const x of tw) box(sand, f, x - 0.1, x + 0.1, 16.62, 17.05, 0, 0.32)
        const p = shift(f, u, 0.2); column(p.x, p.y, 14.55, 16.15, 0.12, false, 8)
      } else framed(f, rect(u - 1.36, u + 1.36, 14.5, 17.0), tw.map((x: number): XY[] => arch(x, 0.47, 14.8, 16.2, 16.67, 3)))
      sill(f, u, 1.45, 14.6, 0.32)
      framed(f, rect(u - 0.5, u + 0.5, 17.6, 19.05), [rect(u - 0.27, u + 0.27, 17.85, 18.8)])
    }
    // the pilaster on its corbel head, slits beside it
    framed(f, rect(c - 0.72, c + 0.72, 20.15, 21.15), D ? [rect(c - 0.6, c - 0.34, 20.3, 21.0), rect(c + 0.34, c + 0.6, 20.3, 21.0)] : [])
    box(sand, f, c - 0.3, c + 0.3, 20.0, 21.75, 0, 0.45)
    ext(sand, f, [[0, 19.05], [0.12, 19.15], [0.55, 19.8], [0.55, 20.0], [0, 20.0]], c - 0.36, c + 0.36, [4])
    // the top: cornice and carved triangle with a rib
    const cw = K(2.35)
    ext(sand, f, [[-0.85, 21.62], [0.3, 21.62], [0.55, 21.9], [0.55, 22.12], [-0.85, 22.12]], c - cw, c + cw)
    top(f, c, K(1.98), 0.2, 22.12, 24.85, 0.62)
  }
  /** The carved triangular top stone of a gable: a wedge with a rib up its middle and copings at its edges. */
  function top(f: Face, c: number, hw: number, tip: number, z0: number, z1: number, back: number) {
    const p: XY[] = [[c - hw, z0], [c + hw, z0], [c + tip, z1], [c - tip, z1]], d = 0.12
    plane(oak, f, p, d)
    const b: Face = { x: f.x, y: f.y, nx: -f.nx, ny: -f.ny }; plane(sand, b, p.map(([u, z]: XY): XY => [-u, z]).reverse(), back)
    for (const i of [1, 2, 3]) { const a = p[i], e = p[(i + 1) % 4]; poly(sand, [at(f, ...a, -back), at(f, ...e, -back), at(f, ...e, d + 0.18), at(f, ...a, d + 0.18)]) }
    // raking copings
    const w = D ? 0.26 : 0.34
    for (const g of [-1, 1]) { const q: XY[] = [[c + g * hw, z0], [c + g * tip, z1], [c, z1], [c, z1 - w * 1.4], [c + g * (hw - w * 1.35), z0]]
      facing(sand, q.map((s: XY) => at(f, ...s, d + 0.18)), at(f, c, z0, 9))
      facing(sand, [at(f, ...q[4], d), at(f, ...q[3], d), at(f, ...q[3], d + 0.18), at(f, ...q[4], d + 0.18)], at(f, c, z0, d + 0.1)) }
    const rz = z1 - 0.35
    box(sand, f, c - 0.2, c + 0.2, z0, rz, d, d + 0.34)
    if (D) for (const g of [-1, 1]) { // carved foliage in the two fields
      const H = z1 - z0
      for (const [x, z, r] of [[0.62, 0.13, 0.2], [0.34, 0.17, 0.17], [0.4, 0.38, 0.15], [0.24, 0.55, 0.1]] as [number, number, number][]) {
        const u = c + g * hw * x, zz = z0 + H * z, q = hw * r
        strip(sand, f, [[u - q, zz - q * 0.6], [u - q * 0.5, zz + q * 0.7], [u + q * 0.6, zz + q * 0.6], [u + q * 0.8, zz - q * 0.4], [u, zz - q * 0.3]], 0.12, d, d + 0.14, false, true)
      }
    }
  }
  sideGable(W, -LW / 2, 1, -1, LW)
  sideGable(S, LE / 2, LE / LW, 1, LE)

  // ================================================================ the corner oriels
  for (const g of [-1, 1]) {
    // counter-clockwise plan ring; edges 0..2 (left: seen from outside) carry windows
    const L: XY[] = [[-XC, YC], [-9.15, -18.1], [-7.9, -19.55], [-6.2, -19.55], [-6.2, -18.2], [-7.6, YC + 0.9]]
    const P: XY[] = g < 0 ? L : L.map(([x, y]: XY): XY => [-x, y]).reverse()
    const seen = g < 0 ? [0, 1, 2] : [2, 3, 4], ret = g < 0 ? 3 : 1 // the return against the main wall
    const side = P.map((_: XY, i: number) => (seen.includes(i) || i === ret ? 1 : 0))
    const off = (o: number) => grow(P, side.map((k: number, i: number) => (i === ret && o < 0 ? 0 : k * o)))
    const show = [...seen, ret]
    const band = (part: Part, a: XY[], za: number, b: XY[], zb: number) => { for (const i of show) { const j = (i + 1) % 6; part.quad(v(a[i], za), v(a[j], za), v(b[j], zb), v(b[i], zb)) } }
    const cap = (a: XY[], b: XY[], z: number, up: boolean) => { for (const i of show) { const j = (i + 1) % 6; facing(sand, [v(a[i], z), v(a[j], z), v(b[j], z), v(b[i], z)], [a[i][0], a[i][1], z + (up ? 99 : -99)]) } }
    const inn = off(-0.55)
    // where the oriel steps in from the side gable's edge, its flank closes the corner
    const cn = g < 0 ? 0 : 5
    const flank = (q: XY, z0: number, z1: number) => facing(sand, [v(P[cn], z0), v(q, z0), v(q, z1), v(P[cn], z1)], [g * 30, -90, (z0 + z1) / 2])
    flank(inn[cn], foot, 5.4); flank(off(-0.2)[cn], 14.5, 18.3)
    // foot, small window, cove with its ribs
    band(white, off(-0.3), foot, off(-0.3), 0.3); cap(off(-0.3), inn, 0.3, true)
    band(sand, inn, 0.3, inn, 3.3)
    band(sand, off(-0.42), 0.32, off(-0.42), 1.05); cap(off(-0.42), inn, 1.05, true)
    band(sand, off(-0.4), 3.2, off(-0.4), 3.45); cap(off(-0.4), inn, 3.2, false)
    band(sand, off(-0.4), 3.45, off(-0.02), 4.95)
    band(sand, off(0.16), 4.95, off(0.24), 5.45); cap(off(0.16), off(-0.4), 4.95, false); cap(off(0.24), P, 5.45, true)
    const front = edgeFace(inn[g < 0 ? 1 : 3], inn[g < 0 ? 2 : 4])
    if (D) box(win, front, -0.16, 0.16, 1.5, 2.7, 0, 0.07, ''); else plane(win, front, rect(-0.2, 0.2, 1.45, 2.75), LOW)
    if (D) for (const i of seen) { // crossing ribs under the oriel
      const a = off(-0.42), b = off(-0.02), j = (i + 1) % 6
      const mix = (p: XY[], t: number): XY => [p[i][0] + (p[j][0] - p[i][0]) * t, p[i][1] + (p[j][1] - p[i][1]) * t]
      const fc = edgeFace(b[i], b[j])
      for (const [t0, t1] of [[0, 0.62], [1, 0.38]] as XY[]) {
        let last: V3 | null = null
        for (let k = 0; k <= 4; k++) {
          const q = k / 4, t = t0 + (t1 - t0) * q, h = Math.sqrt(q), A0 = mix(a, t), B0 = mix(b, t), zz = 3.45 + 1.48 * h
          const p: V3 = [A0[0] + (B0[0] - A0[0]) * h + fc.nx * 0.12, A0[1] + (B0[1] - A0[1]) * h + fc.ny * 0.12, zz]
          if (last) { const w = 0.09, dx = -fc.ny * w, dy = fc.nx * w, l = last, s = Math.sign(t1 - t0)
            facing(sand, [[l[0] - dx, l[1] - dy, l[2]], [l[0] + dx, l[1] + dy, l[2]], [p[0] + dx, p[1] + dy, p[2]], [p[0] - dx, p[1] - dy, p[2]]], [l[0] + fc.nx * 9, l[1] + fc.ny * 9, l[2]])
            for (const o of [-1, 1]) facing(sand, [[l[0] + o * dx, l[1] + o * dy, l[2]], [p[0] + o * dx, p[1] + o * dy, p[2]], [p[0] + o * dx - fc.nx * 0.3, p[1] + o * dy - fc.ny * 0.3, p[2]], [l[0] + o * dx - fc.nx * 0.3, l[1] + o * dy - fc.ny * 0.3, l[2]]], [l[0] + o * dx * 99, l[1] + o * dy * 99, l[2]])
            void s }
          last = p
        }
      }
    }
    // two floors with a carved panel between their windows
    for (const i of seen) {
      const f = edgeFace(P[i], P[(i + 1) % 6]), hw = Math.min(0.46, f.half - 0.32), c: Cut[] = []
      c.push(...hole(f, rect(-hw, hw, 6.0, 8.65), { transom: 7.8, d: 0.22 }), ...hole(f, rect(-hw, hw, 10.45, 12.95), { transom: 12.1, d: 0.22 }))
      if (D) { c.push({ p: rect(-hw, hw, 9.0, 10.1), d: -0.12, m: oak, side: sand }); carved(f, 0, hw, 9.0, 10.1, -0.12, [], true)
        box(sand, f, -hw - 0.12, hw + 0.12, 13.05, 13.2, 0, 0.12); for (const z of [10.45, 9.0, 6.0]) box(sand, f, -hw - 0.1, hw + 0.1, z - 0.16, z, 0, 0.12) }
      relief(sand, f, rect(-f.half, f.half, 5.4, 14.2), 0, c)
    }
    { const f = edgeFace(P[ret], P[(ret + 1) % 6]); plane(sand, f, rect(-f.half, f.half, 5.4, 14.2), 0) }
    // cornice, colonnaded top stage, entablature and flat roof
    band(sand, off(0.02), 14.05, off(0.34), 14.4); band(sand, off(0.34), 14.4, off(0.34), 14.55); cap(off(0.34), off(-0.35), 14.55, true)
    const top0 = off(-0.2)
    if (D) { band(sand, off(0.14), 14.55, off(0.14), 15.05); cap(off(0.14), off(-0.2), 15.05, true) } else band(sand, off(0.1), 14.55, off(0.1), 15.05)
    if (!D) cap(off(0.1), off(-0.2), 15.05, true)
    for (const i of seen) {
      const f = edgeFace(top0[i], top0[(i + 1) % 6]), hw = Math.min(0.46, f.half - 0.25)
      relief(sand, f, rect(-f.half, f.half, 15.0, 17.45), 0, hole(f, rect(-hw, hw, 15.25, 17.0), { transom: 16.3, d: 0.22 }))
      if (D) { const b = edgeFace(off(0.14)[i], off(0.14)[(i + 1) % 6]); for (let k = -1; k <= 1; k++) { const u = k * b.half * 0.5, q: XY[] = [[u - 0.14, 14.8], [u, 14.64], [u + 0.14, 14.8], [u, 14.96]]; plane(sand, b, q, 0.1); rim(sand, b, q, 0, 0.1) } }
    }
    { const f = edgeFace(top0[ret], top0[(ret + 1) % 6]); plane(sand, f, rect(-f.half, f.half, 15.0, 17.45), 0) }
    const posts = off(-0.09)
    for (const i of g < 0 ? [0, 1, 2, 3] : [2, 3, 4, 5]) column(posts[i][0], posts[i][1], 15.05, 17.42, D ? 0.17 : 0.2, false, D ? 10 : 6)
    band(sand, off(0.14), 17.4, off(0.14), 17.9); cap(off(0.14), off(-0.3), 17.4, false)
    band(sand, off(0.14), 17.9, off(0.36), 18.15); band(sand, off(0.36), 18.15, off(0.36), 18.38)
    // the mouldings' ends towards the side gable
    for (const [o, z0, z1] of [[0.24, 4.95, 5.45], [0.34, 14.05, 14.55], [D ? 0.14 : 0.1, 14.5, 15.05], [0.14, 17.4, 17.95], [0.36, 17.9, 18.38]] as [number, number, number][]) { const a = off(o); sand.quad(v(a[5], z0), v(a[0], z0), v(a[0], z1), v(a[5], z1)) }
    lid(sand, grow(P, side.map((k: number) => k * 0.36)), 18.38)
  }
  // the flat behind the oriels, up to the roofs' feet
  lid(sand, [[-7.4, -18.9], [7.4, -18.9], [7.4, -16.7], [8.9, -16.7], [8.3, -15.2], [-8.3, -15.2], [-8.9, -16.7], [-7.4, -16.7]], 18.3)

  // ================================================================ the front
  {
    const f = F, HW = 6.25
    // ground floor: three arched doorways behind the columns
    const DOORS: [number, number, number, number][] = [[-3.5, 0.95, 3.0, 3.95], [0, 1.35, 2.9, 4.1], [3.5, 0.95, 3.0, 3.95]] // axis, half width, springing, crown
    const doors: Cut[] = []
    for (const [c, hw, zs, zt] of DOORS) {
      const deep = 0.75, w = hw - 0.16, o = arch(c, hw, 0.08, zs, zt, D ? 7 : 4), i = arch(c, w, 0.08, zs, zt - 0.16, D ? 7 : 4)
      const fan: XY[] = [[c - w, zs], [c + w, zs], ...i.slice(3, -1), ], leaf = rect(c - w, c + w, 0.08, zs - 0.16)
      if (D) {
        doors.push({ p: o, d: -0.4, in: [{ p: i, d: -deep, m: oak, side: sand }] })
        plane(win, f, arch(c, w - 0.08, zs, zs, zt - 0.24, 7), -deep + 0.07)
        for (let k = 1; k < 8; k++) { const a = (Math.PI * k) / 8, r = 0.93; bar(oak, f, [c, zs], [c + Math.cos(a) * (w - 0.08) * r, zs + Math.sin(a) * (zt - 0.24 - zs) * r], 0.08, -deep + 0.07, -deep + 0.18) }
        bar(oak, f, [c - w, zs - 0.02], [c + w, zs - 0.02], 0.2, -deep, -deep + 0.2, false)
        const cols = hw > 1 ? 4 : 2, pw = (2 * w) / cols
        for (let k = 0; k < cols; k++) for (let r = 0; r < 4; r++) plane(win, f, rect(c - w + pw * k + 0.13, c - w + pw * (k + 1) - 0.13, 0.42 + r * 0.6, 0.86 + r * 0.6), -deep + 0.07)
        strip(sand, f, arch(c, hw + 0.13, zs, zs, zt + 0.13, 7), 0.24, 0, 0.14, false, true)
        box(sand, f, c - 0.22, c + 0.22, zt - 0.02, zt + 0.66, 0, 0.42)
      } else {
        doors.push({ p: o, d: -0.45, m: oak, side: sand })
        plane(win, f, fan, -0.45 + LOW)
        for (const g of hw > 1 ? [-0.5, 0.5] : [0]) plane(win, f, rect(c + g * w - (hw > 1 ? 0.38 : 0.5), c + g * w + (hw > 1 ? 0.38 : 0.5), 0.7, zs - 0.45), -0.45 + LOW)
        void leaf
      }
    }
    // the doorways stand on the pavement: wall below them runs on down
    relief(sand, f, rect(-HW, HW, 0.08, ZC), 0, doors)
    plane(sand, f, rect(-HW, HW, foot, 0.08), 0)
    for (const [c, hw] of DOORS) poly(sand, [at(f, c - hw, 0.08, 0), at(f, c + hw, 0.08, 0), at(f, c + hw, 0.08, -0.8), at(f, c - hw, 0.08, -0.8)])

    for (const g of [-1, 1]) facing(sand, [at(f, g * HW, foot, 0), at(f, g * HW, ZC, 0), at(f, g * HW, ZC, -0.4), at(f, g * HW, foot, -0.4)], at(f, g * 40, 2, 0))
    // upper floors
    const AX: [number, number, number][] = [[-3.45, 1.1, 2], [0, 1.55, 3], [3.45, 1.1, 2]]
    const c1: Cut[] = [], c2: Cut[] = []
    for (const [c, hw, k] of AX) {
      const cell = (2 * hw) / k, each = (z0: number, z1: number, pier: number) => Array.from({ length: k }, (_: unknown, i: number): XY[] => rect(c - hw + cell * i + (i ? pier : 0), c - hw + cell * (i + 1) - (i < k - 1 ? pier : 0), z0, z1))
      // first floor: wide lights with colonnettes for mullions
      if (D) {
        c1.push({ p: rect(c - hw, c + hw, 5.95, 8.75), d: -0.32, m: win, side: sand })
        for (let i = 1; i < k; i++) { const x = c - hw + cell * i; box(sand, f, x - 0.1, x + 0.1, 5.95, 8.75, -0.32, -0.12, 'tb'); column(x, YF - 0.0, 5.95, 8.62, 0.13, true, 10) }
        bar(oak, f, [c - hw, 7.7], [c + hw, 7.7], 0.1, -0.32, -0.2, false)
      } else for (const p of each(5.95, 8.75, 0.12)) plane(win, f, p, LOW)
      // carved panel with the arms of the Hanseatic towns
      const sh = k === 3 ? [-0.55, 0.55] : [0]
      if (D) { c1.push({ p: rect(c - hw, c + hw, 9.12, 10.28), d: -0.16, m: oak, side: sand }); carved(f, c, hw, 9.12, 10.28, -0.16, sh) } else { plane(oak, f, rect(c - hw, c + hw, 9.12, 10.28), LOW); carved(f, c, hw, 9.12, 10.28, LOW, sh) }
      box(sand, f, c - hw - 0.1, c + hw + 0.1, 8.84, 9.04, 0, D ? 0.2 : 0.14); box(sand, f, c - hw - 0.1, c + hw + 0.1, 10.36, 10.6, 0, D ? 0.2 : 0.14)
      // second floor: narrow lights between broad piers
      for (const p of each(10.68, 13.05, k === 3 ? 0.24 : 0.27)) c1.push(...hole(f, p, { transom: 12.15 }))
      box(sand, f, c - hw - 0.12, c + hw + 0.12, 13.22, 13.4, 0, 0.16)
      // third floor: round-headed lights under an arch with blind roundels
      const big = k === 3, ze = big ? 19.1 : 18.45, zs = ze - hw, L = Array.from({ length: k }, (_: unknown, i: number) => c - hw + cell * (i + 0.5)), lw = cell / 2 - 0.1, zl = 17.0
      if (D) {
        c2.push({ p: arch(c, hw, 15.25, zs, ze, 9), d: -0.3, in: L.map((x: number): Cut => ({ p: roundArch(x, lw, 15.25, zl, 5), d: -0.45, m: win, side: sand })) })
        for (const x of L) { strip(sand, f, arch(x, lw + 0.07, zl - lw, zl - lw, zl + 0.07, 5), 0.14, -0.3, -0.14); bar(oak, f, [x - lw, 16.35], [x + lw, 16.35], 0.09, -0.45, -0.34, false) }
        for (let i = 1; i < k; i++) column(c - hw + cell * i, YF + 0.2, 15.25, zl - lw + 0.05, 0.12, false, 10)
        const roundel = (x: number, z: number, r: number) => strip(sand, f, disc(x, z, r, 14), 0.15, -0.3, -0.1, true)
        if (big) { roundel(0, 18.05, 0.66); roundel(-0.95, 17.5, 0.3); roundel(0.95, 17.5, 0.3) } else roundel(c, 17.72, 0.46)
        strip(sand, f, arch(c, hw + 0.17, zs - 0.35, zs, ze + 0.17, 9).slice(1).concat([[c - hw - 0.17, zs - 0.35]]), 0.3, 0, 0.18, false, true)
        const hz = ze + 0.05; box(sand, f, c - 0.17, c + 0.17, hz, hz + 0.62, 0, 0.42); box(sand, f, c - 0.24, c + 0.24, hz + 0.3, hz + 0.75, 0, 0.34) // keystone head
      } else {
        c2.push({ p: arch(c, hw, 15.25, zs, ze, 6), d: -0.3 })
        for (const x of L) plane(win, f, roundArch(x, lw, 15.25, zl, 4), -0.3 + LOW)
        strip(sand, f, disc(c, big ? 18.1 : 17.75, big ? 0.62 : 0.45, 8), 0.2, -0.3, -0.12, true)
      }
      box(sand, f, c - hw - 0.12, c + hw + 0.12, 15.02, 15.25, 0, 0.18)
    }
    relief(sand, f, rect(-HW, HW, ZC, 14.4), 0, c1)
    // the gable
    const h: XY[] = [[6.45, 18.35], [6.42, 18.4], [6.42, 18.75], [5.85, 19.05], [5.4, 19.6], [5.15, 20.35], [5.2, 20.5], [4.72, 20.55], [4.6, 21.15], [4.3, 21.8], [3.85, 22.25], [3.3, 22.5]], o = outline(0, h)
    relief(sand, f, [[-6.45, 14.4], [6.45, 14.4], ...o], 0, c2)
    gableEdge(f, o, 0, 0.6, 0.2)
    for (const g of [-1, 1]) {
      const b = h.map(([x, z]: XY, i: number): XY => [x - (i < 1 ? 0.35 : 0.38), z - (i > 8 ? 0.28 : i > 5 ? 0 : 0.0)])
      for (let i = 1; i + 1 < h.length; i++) {
        const q = [h[i], h[i + 1], b[i + 1], b[i]].map(([x, z]: XY): XY => [g * x, z])
        facing(sand, q.map((p: XY) => at(f, ...p, 0.2)), at(f, 0, 20, 9))
        facing(sand, [at(f, ...q[3], 0), at(f, ...q[2], 0), at(f, ...q[2], 0.2), at(f, ...q[3], 0.2)], at(f, 0, q[2][1] - 0.4, 0.1))
      }
      facing(sand, [at(f, g * 6.42, 18.4, 0), at(f, g * 6.42, 18.4, 0.2), at(f, g * 6.04, 18.4, 0.2), at(f, g * 6.04, 18.4, 0)], at(f, g * 6, 0, 0))
      if (D) { const e = disc(g * 3.35, 22.0, 0.36, 12), e2 = disc(g * 3.35, 22.0, 0.16, 8); plane(sand, f, e, 0.42); rim(sand, f, e, 0, 0.42); plane(sand, f, e2, 0.52); rim(sand, f, e2, 0.42, 0.52) }
      else { const e = disc(g * 3.35, 22.0, 0.36, 6); plane(sand, f, e, 0.35); rim(sand, f, e, 0, 0.35) }
      // the oriel's cornice returns onto the wall
      box(sand, f, Math.min(g * 5.15, g * HW), Math.max(g * 5.15, g * HW), 14.05, 14.55, 0, 0.34)
      // the pilasters beside the clock, on heads, up to the top cornice
      const u = g * 1.88
      box(sand, f, u - 0.29, u + 0.29, 20.55, 25.6, 0, 0.5)
      ext(sand, f, [[0, 19.6], [0.15, 19.65], [0.62, 20.3], [0.62, 20.55], [0, 20.55]], u - 0.42, u + 0.42, [4])
      if (D) { box(sand, f, u - 0.22, u + 0.22, 19.55, 20.2, 0, 0.42); for (const x of [-0.41, 0.41]) plane(oak, f, rect(u + x - 0.1, u + x + 0.1, 20.6, 21.5), 0.07) }
      // carved wings beside the eagle
      const wing: XY[] = [[g * 2.17, 23.02], [g * 3.72, 23.02], [g * 2.17, 25.5]]
      const q = g > 0 ? wing : [wing[1], wing[0], wing[2]]
      plane(oak, f, q, 0.08)
      const b0: Face = { x: f.x, y: f.y, nx: -f.nx, ny: -f.ny }
      plane(sand, b0, (g > 0 ? [wing[1], wing[0], wing[2]] : [wing[0], wing[1], wing[2]]).map(([x, z]: XY): XY => [-x, z]), 0.55)
      facing(sand, [at(f, g * 3.72, 23.02, -0.55), at(f, g * 3.72, 23.02, 0.3), at(f, g * 2.17, 25.5, 0.3), at(f, g * 2.17, 25.5, -0.55)], at(f, g * 30, 40, 0))
      facing(sand, [at(f, g * 3.72, 23.02, 0.3), at(f, g * 2.17, 25.5, 0.3), at(f, g * 2.17, 25.0, 0.3), at(f, g * 3.38, 23.02, 0.3)], at(f, 0, 24, 9))
      facing(sand, [at(f, g * 2.17, 25.0, 0.08), at(f, g * 3.38, 23.02, 0.08), at(f, g * 3.38, 23.02, 0.3), at(f, g * 2.17, 25.0, 0.3)], at(f, 0, 20, 0.2))
      if (D) for (const [x, z, r] of [[2.65, 23.4, 0.24], [2.95, 23.25, 0.12], [2.45, 24.05, 0.2]] as [number, number, number][]) strip(sand, f, [[g * (x + r), z - r * 0.8], [g * (x - r), z - r * 0.6], [g * (x - r * 0.8), z + r * 0.8], [g * (x + r * 0.6), z + r * 0.4], [g * x, z - r * 0.1]], 0.12, 0.08, 0.22, false, true)
    }
    // cornices under and over the eagle; the roof hides behind the block they carry
    ext(sand, f, [[-0.6, 22.5], [0.25, 22.5], [0.5, 22.8], [0.5, 23.02], [-0.6, 23.02]], -3.85, 3.85)
    plane(sand, f, rect(-1.6, 1.6, 23.02, 25.5), 0)
    { const b: Face = { x: f.x, y: f.y, nx: 0, ny: 1 }; plane(sand, b, rect(-2.17, 2.17, 23.02, 25.5), 0.55) }
    ext(sand, f, [[-0.6, 25.45], [0.5, 25.45], [0.78, 25.7], [0.78, 25.9], [-0.6, 25.9]], -2.42, 2.42)
    top(f, 0, 1.72, 0.07, 25.9, 28.8, 0.55)

    // the gold field and the eagle
    plane(gold, f, rect(-1.52, 1.52, 23.1, 25.38), 0.07)
    const eagle = (d0: number, d1: number) => {
      const pc = (p: XY[]) => { plane(oak, f, p, d1); rim(oak, f, p, d0, d1) }
      const flip = (p: XY[]) => p.map(([x, z]: XY): XY => [-x, z]).reverse()
      pc([[-0.2, 23.6], [0, 23.42], [0.2, 23.6], [0.3, 24.2], [0.2, 24.72], [-0.2, 24.72], [-0.3, 24.2]]) // body
      pc([[-0.14, 24.72], [0.14, 24.72], [0.17, 25.1], [0.02, 25.26], [-0.16, 25.18], [-0.36, 25.04], [-0.16, 25.0]]) // head and beak
      const tail: XY[] = [[-0.34, 23.16], [-0.12, 23.24], [0, 23.13], [0.12, 23.24], [0.34, 23.16], [0.16, 23.6], [-0.16, 23.6]]; pc(tail)
      // wing: an arm rising to the shoulder, then feathers fanning down
      const arm: XY[] = [[0.26, 24.3], [0.62, 24.5], [0.98, 24.78], [1.3, 24.98], [1.26, 25.24], [0.92, 25.26], [0.6, 24.98], [0.24, 24.7]]
      pc(arm); pc(flip(arm))
      const k = D ? 6 : 3
      for (let i = 0; i < k; i++) {
        const t = (i + 0.5) / k, a: XY = [0.42 + 0.78 * t, 24.42 + 0.58 * t], e: XY = [0.52 + 0.94 * t, 23.52 + 0.98 * t * t + 0.14 * t], w = (D ? 0.17 : 0.3)
        for (const g of [-1, 1]) bar(oak, f, [g * a[0], a[1]], [g * e[0], e[1]], w, d0, d1 - 0.03 - (i % 2) * 0.05)
      }
      for (const g of [-1, 1]) bar(oak, f, [g * 0.2, 23.75], [g * 0.62, 23.32], 0.13, d0, d1 - 0.06)
    }
    eagle(0.07, D ? 0.34 : 0.26)

    // the clock
    const zc = 21.3, dial = disc(0, zc, 0.98, D ? 28 : 14)
    plane(white, f, dial, 0.1); rim(sand, f, dial, 0, 0.1)
    if (D) { strip(sand, f, disc(0, zc, 1.05, 28), 0.16, 0, 0.18, true); for (let i = 0; i < 12; i++) { const a = (Math.PI * i) / 6; bar(oak, f, [Math.sin(a) * 0.66, zc + Math.cos(a) * 0.66], [Math.sin(a) * 0.88, zc + Math.cos(a) * 0.88], i % 3 ? 0.07 : 0.11, 0.1, 0.17) } }
    bar(oak, f, [0, zc], [0.6, zc + 0.3], 0.11, 0.1, 0.18); bar(oak, f, [0, zc], [0.24, zc - 0.42], 0.14, 0.1, 0.18)

    // ---- the portico and its balcony
    const Y1 = 1.55, ax = [-5.85, -5.05, -1.98, 1.98, 5.05, 5.85], r = 0.3, cd = Y1 - 0.42
    for (const [a, b] of [[-6.32, -4.58], [-2.45, -1.51], [1.51, 2.45], [4.58, 6.32]] as XY[]) {
      box(white, f, a - 0.06, b + 0.06, foot, 0.18, 0, Y1 + 0.1)
      box(sand, f, a, b, 0.18, 1.1, 0, Y1)
      if (D) box(sand, f, a - 0.06, b + 0.06, 1.1, 1.26, 0, Y1 + 0.06)
      // entablature breaking forward over the columns
      box(sand, f, a, b, 4.85, 5.2, 0, Y1)
      // half pier behind the columns
      box(sand, f, a + 0.12, b - 0.12, 1.1, 4.85, 0, 0.42, 'tb')
    }
    for (const x of ax) { const p = at(f, x, 0, cd); column(p[0], p[1], D ? 1.26 : 1.1, 4.85, r, true) }
    box(sand, f, -6.25, 6.25, 4.75, 5.25, 0, Y1 - 0.28)
    ext(sand, f, [[0, 5.2], [Y1 - 0.05, 5.2], [Y1 + 0.2, 5.42], [Y1 + 0.2, 5.58], [0, 5.58]], -6.55, 6.55, [4])
    // pedestals, railing, flower boxes
    for (const [a, b, z] of [[-6.2, -4.75, 6.28], [-2.28, -1.7, 6.42], [1.7, 2.28, 6.42], [4.75, 6.2, 6.28]] as [number, number, number][]) { box(sand, f, a, b, 5.58, z, Y1 - 1.25, Y1 + 0.02, 'b'); poly(sand, [at(f, b, 5.58, Y1 - 1.25), at(f, a, 5.58, Y1 - 1.25), at(f, a, z, Y1 - 1.25), at(f, b, z, Y1 - 1.25)]) }
    for (const [a, b] of [[-4.75, -2.28], [-1.7, 1.7], [2.28, 4.75]] as XY[]) {
      const g: Face = shift(f, 0, Y1 - 0.12), back: Face = { ...g, nx: -g.nx, ny: -g.ny }
      const rail = (z0: number, z1: number, t: number) => { for (const q of [[a, b]] as XY[]) { ext(oak, g, [[-t, z0], [t, z0], [t, z1], [-t, z1]], q[0], q[1], [], 'lr') } }
      if (!D) { plane(oak, g, rect(a, b, 5.65, 6.4), 0.05); plane(oak, back, rect(-b, -a, 5.65, 6.4), 0.05); poly(oak, [at(g, a, 6.4, 0.05), at(g, b, 6.4, 0.05), at(g, b, 6.4, -0.05), at(g, a, 6.4, -0.05)]); continue }
      rail(6.33, 6.42, 0.05); rail(5.64, 5.72, 0.05)
      const k = Math.round((b - a) / 0.42), w = (b - a) / k
      for (let i = 0; i < k; i++) { // scrollwork: an S in each bay
        const u = a + w * (i + 0.5), s = i % 2 ? 1 : -1, p: XY[] = [[u - s * w * 0.42, 5.72], [u - s * w * 0.1, 5.86], [u + s * w * 0.3, 5.98], [u, 6.08], [u - s * w * 0.25, 6.2], [u + s * w * 0.42, 6.33]]
        for (let j = 0; j + 1 < p.length; j++) for (const ff of [g, back]) { const q = ff === g ? p : p.map(([x, z]: XY): XY => [-x, z]); bar(oak, ff, q[j], q[j + 1], 0.07, 0.0, 0.03, false) }
      }
    }
    // the two seated figures: Tremonia-like, crowned at the left, bareheaded with a wheel at the right
    for (const g of [-1, 1]) {
      const p = at(f, g * 5.48, 0, 0.92), z = 6.28
      /** Stacked ellipses: [height, offset inwards, half width, half depth]. */
      const mass = (rows: [number, number, number, number][], sides = D ? 12 : 6) => {
        const R = rows.map(([zz, dy, rx, ry]: [number, number, number, number]) => ring(0, 0, 1, sides, 180 / sides, z + zz).map((q: V3): V3 => [p[0] + q[0] * rx, p[1] + dy + q[1] * ry, q[2]]))
        sand.loft(R); sand.cap(R[R.length - 1], true)
      }
      box(sand, f, g * 5.48 - 0.5, g * 5.48 + 0.5, z, z + 0.72, 0.42, 0.95, 'b') // seat
      poly(sand, [at(f, g * 5.48 + 0.5, z, 0.42), at(f, g * 5.48 - 0.5, z, 0.42), at(f, g * 5.48 - 0.5, z + 0.72, 0.42), at(f, g * 5.48 + 0.5, z + 0.72, 0.42)])
      mass([[0, -0.2, 0.56, 0.4], [0.35, -0.22, 0.45, 0.33], [0.78, -0.18, 0.5, 0.42], [0.94, -0.06, 0.44, 0.36], [1.0, 0.05, 0.3, 0.24]]) // robe over the knees
      mass([[0.8, 0.16, 0.34, 0.25], [1.14, 0.14, 0.27, 0.2], [1.42, 0.12, 0.42, 0.22], [1.56, 0.12, 0.32, 0.17], [1.66, 0.1, 0.11, 0.11]]) // body and shoulders
      mass([[1.62, 0.06, 0.1, 0.11], [1.76, 0.03, 0.16, 0.18], [1.92, 0.05, 0.15, 0.17], [2.03, 0.07, 0.07, 0.08]]) // head
      if (g < 0) { mass([[1.94, 0.05, 0.17, 0.18], [2.14, 0.05, 0.21, 0.22]]); mass([[0.72, 0.3, 0.56, 0.16], [1.45, 0.27, 0.42, 0.14], [1.92, 0.17, 0.19, 0.12]]) } // crown and veil
      if (D) {
        const limb = (a: V3, b: V3, w: number) => { // a bent arm
          const q = (c: V3, k: number): V3[] => [[c[0] - k, c[1], c[2] - k], [c[0] + k, c[1], c[2] - k], [c[0] + k, c[1], c[2] + k], [c[0] - k, c[1], c[2] + k]]
          const A1 = q(a, w), B1 = q(b, w * 0.8), M1: V3 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]
          for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, s = [A1[i], A1[j], B1[j], B1[i]], c0 = [0, 1, 2].map((t: number) => (s[0][t] + s[1][t] + s[2][t] + s[3][t]) / 4); facing(sand, s, [c0[0] * 9 - M1[0] * 8, c0[1] * 9 - M1[1] * 8, c0[2] * 9 - M1[2] * 8]) }
          facing(sand, B1, [b[0] * 9 - a[0] * 8, b[1] * 9 - a[1] * 8, b[2] * 9 - a[2] * 8])
        }
        for (const s of [-1, 1]) { limb([p[0] + s * 0.36, p[1] + 0.12, z + 1.4], [p[0] + s * 0.52, p[1] - 0.04, z + 1.02], 0.11); limb([p[0] + s * 0.52, p[1] - 0.02, z + 1.02], [p[0] + s * 0.24, p[1] - 0.44, z + 1.0], 0.1) }
      }
    }
  }
  return m
}

/** Floodlit after dark (night photos): the fronts to the square, washed from below. */
const flood = (p: V3, nn: V3): number => {
  const z = p[2] ?? 0
  if (nn[2] > 0.5 || nn[1] > 0.35 || (nn[0] > 0.6)) return 0
  return Math.max(0.15, 0.62 - Math.max(0, z - G) * 0.012)
}
export function specs(D: boolean): Spec[] {
  const m = build(D)
  for (const p of Object.values(m)) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] = p.pos[i] < -G + 1e-6 ? 0 : p.pos[i] + G
  return [
    [m.white, { ...finish('render', 0xefe7d6), floodlight: flood }],
    [m.sand, { ...finish('red-sandstone', 0xa26b57), floodlight: flood }],
    [m.tile, finish('roof-tile', 0xc8583a)],
    [m.win, PALETTE.window],
    [m.oak, finish('oak-and-iron', 0x6b493b)],
    [m.gold, finish('gold-mosaic', 0xdcb95a)],
  ]
}
if (import.meta.main) {
  saveModel(ID, 'Altes Stadthaus Dortmund', specs(false), OX, 0)
  saveModel(`${ID}.detail`, 'Altes Stadthaus Dortmund', specs(true), OX, 0)
}
