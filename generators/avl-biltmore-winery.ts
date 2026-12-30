/**
 * Biltmore Winery, Antler Hill Village, Asheville, North Carolina: procedural, CC0-1.0.
 * bun generators/avl-biltmore-winery.ts  (writes the low and the detail GLB)
 *
 * The Biltmore Estate's dairy (Richard Howland Hunt, 1900-1902), remodelled and
 * enlarged as the winery in 1984-1985: a long barn with a clock tower, three wings with raised
 * clerestories, a courtyard range round a glazed hall, and big flat-roofed
 * cellars at the north-west end, all in cream pebbledash under brown shakes.
 *
 * Frame: x along the barn (south-east), y toward the vineyard (north-east),
 * z up, metres. Bearing 37.6, anchor -82.581455, 35.555309 (centroid of the
 * OSM outline). z = 0 is 618.53 m NAVD88, the lowest ground at the walls (the
 * yard north of the barn). Most of the building stands at 2.3 m and the bank
 * behind the barn is at 6 m; walls run down to 0. Elevation 0.
 *
 * OSM: way/599422915 (building=commercial, no name, one outline). Replaced.
 * The way named "Biltmore Winery at Antler Hill Village" (way/435580900) is
 * only the 90 m2 entrance pavilion on the village green, which stands apart
 * and is not modelled; nor are the warehouse (way/599422918), the hotel's
 * buildings (way/599422912, way/830182910) and the open roof between
 * (way/1202630100). The lidar shows every part modelled here joined above
 * ground. It sits 2 m south of the outline and is moved to match.
 *
 * Measured (USGS 3DEP lidar NC_Phase5_Buncombe_2017, 0.5 m grid): every eave,
 * ridge, flat roof, dormer and clerestory; the tower's roof and vane; the
 * ground on each side. Measured (USGS NAIP aerial): the plan of the roofs,
 * the glazed strip round the hall.
 * From photos: the tower's faces, clocks, gablets and vane; the clerestory
 * windows; the walkway end of the first wing with its doors; the two small
 * windows and the louvre of the north-west block; walls, shakes, brick base.
 * The clocks are on three sides only: the pasture side (north-east) has none
 * (caption of the 2005 photo).
 * Published (National Register nomination, 2005, entry 78,
 * https://files.nc.gov/historic-preservation/nr/BN1835.pdf): architect, dates,
 * the tall hip-roofed dairy with its clock tower on the south-west side, and
 * the three milking barns under hip-roofed clerestories, the middle one on
 * the tower's axis.
 * Estimated: the heights of the tower's openings and jetty, scaled from two
 * close photos; that the second and third wings have the first one's
 * clerestory windows and doors; the windows in the barn's dormers and in the
 * raised stage of the hall, whose forms are measured (an inside photo shows
 * the hall lit from above, but not from where).
 * Unphotographed and kept plain, with no doors or windows drawn: the barn's
 * and cellars' north side, the cellars' south side, the walls between the
 * wings and the courtyard range's south and east fronts.
 * Invented: nothing.
 *
 * Photos (evidence):
 * - Bob Keefer, CC BY 2.0, https://www.flickr.com/photos/rkeefer/32877381/ (clock tower)
 * - Upstateherd, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:Dairy_Clocktower.jpg (clock tower from the alley)
 * - Warren LeMay, CC BY-SA 2.0, https://www.flickr.com/photos/warrenlemay/51318193003/ (walkway side)
 * - HumongoNationphotogallery, CC BY-SA 2.0, https://www.flickr.com/photos/9382228@N08/4836038911/ (roofs and clerestory)
 * - pquan, CC BY-SA 2.0, https://commons.wikimedia.org/wiki/File:Asheville-2011-08-13-069.jpg (north-west end, far right)
 *
 * Night: the windows glow. No open night photo shows floodlighting.
 */
import { Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { Face, Kit, save, spec, type Level } from './avl-inn-on-biltmore'
import type { XY } from './sf-de-young'

const PEBBLE = finish('winery-pebbledash', 0xdccdaf)
const SHAKE = finish('winery-shake', 0x907f6e)
const TIMBER = finish('winery-timber', 0x5d4a40)
const PALE = finish('winery-pale', 0xdad6cc)
const BRICK = finish('winery-brick', 0xa97663)

function build(detail: boolean) {
  const wall = new Part(), shake = new Part(), timber = new Part(), pale = new Part(), brick = new Part(), win = new Part()
  const K = new Kit()
  const G = 2.3 // the ground round most of the building
  const hip = (levels: Level[], cap?: Part) => K.hip(shake, timber, levels, cap, 0.3)

  /** A window in a dark timber frame. */
  function window(f: Face, d: number, w: number, z0: number, z1: number) {
    f.panel(timber, d, w + 0.36, z0 - 0.18, z1 + 0.18, 0.03)
    f.panel(win, d, w, z0, z1, 0.055)
    if (detail) { f.block(timber, d, w + 0.5, z0 - 0.3, z0 - 0.16, 0.12); if (w > 1) f.panel(timber, d, 0.1, z0, z1, 0.06) }
  }
  /** Brown boarded doors, with a pair's joint in the detail model. */
  function door(f: Face, d: number, w: number, z0: number, z1: number) {
    f.panel(timber, d, w, z0, z1)
    if (!detail) return
    for (const q of [-w / 2 - 0.12, w / 2 + 0.12]) f.panel(pale, d + q, 0.12, z0, z1 + 0.12, 0.03)
    f.panel(pale, d, w + 0.36, z1, z1 + 0.12, 0.03)
    for (let z = z0 + 0.7; w > 3 && z < z1; z += 0.7) f.panel(wall, d, w - 0.3, z, z + 0.05, 0.06)
    if (w <= 3) f.panel(wall, d, 0.06, z0, z1, 0.06)
  }
  const brackets = (f: Face, ds: number[], z: number) => { if (detail) for (const d of ds) f.block(timber, d, 0.2, z - 0.8, z, 0.5) }

  // --- cellars at the north-west end ---------------------------------------------
  // The tall block: a skirt of shakes round a flat roof.
  K.box(wall, -72.4, 7.5, -43.8, 22.3, 0, 9.8)
  hip([[-73, 6.9, -43.3, 22.9, 9.8], [-69.6, 9.6, -46.6, 20.2, 11.4]])
  K.poly(pale, [[-69.6, 9.6, 11.4], [-46.6, 9.6, 11.4], [-46.6, 20.2, 11.4], [-69.6, 20.2, 11.4]])
  const nw = new Face(K, [-72.4, 22.3], [-72.4, 7.5]), over = new Face(K, [-72.4, 7.5], [-43.8, 7.5])
  nw.panel(timber, 11.6, 2.4, 5, 8.6)
  if (detail) for (let z = 5.2; z < 8.5; z += 0.42) nw.panel(pale, 11.6, 2.2, z, z + 0.2, 0.06)
  for (const d of [3.4, 11.8]) window(over, d, 0.9, 8.05, 9.2)
  // The low cellar, flat behind a skirt on its two seen sides.
  hip([[-73, -15.7, -23, 8, 5.1], [-69.5, -11.6, -23, 8, 7.7]], pale)
  K.box(wall, -72.4, -15.1, -24, 7.4, 0, 5)
  for (const y of [5.4, -4]) {
    K.gable(shake, [[y - 2.1, 5.3], [y, 7.6], [y + 2.1, 5.3]], -73.6, -69.4, true, { wall, verge: timber, z0: 4.9, a: true, w: 0.28 })
  }
  K.box(wall, -24, 2, -17, 8, 0, 7.75, pale)
  // Lean-to on the yard side.
  K.box(wall, -43.6, 7, -23.7, 13, 0, 4.7); hip([[-43.6, 6, -23.5, 13.4, 4.8], [-43.6, 6, -23.5, 10, 7.8]], pale)
  // The low terrace roof and the vat house, across the yard.
  K.box(wall, -72.8, 22, -60.2, 33.6, 0, 7, pale)
  K.box(wall, -20.6, 18, 4.6, 38.2, 0, 10.6)
  hip([[-21.1, 15, 5.1, 38.7, 10.7], [-17, 15, 1.2, 34.8, 12.1]], pale)

  // --- the barn --------------------------------------------------------------------
  K.box(wall, -23.2, 8.1, 33.4, 19.2, 0, 9.4)
  hip([[-23.8, 7.4, 34, 19.9, 9.4], [-19, 13.8, 29, 13.8, 12.3]])
  const alley = new Face(K, [-23.2, 8.1], [33.4, 8.1])
  for (const x of [-12, -7.6, -3.3, 12.4, 16.5, 20.6]) {
    K.box(wall, x - 1, 8.3, x + 1, 11, 9, 10.7)
    K.gable(shake, [[x - 1.35, 10.5], [x, 11.6], [x + 1.35, 10.5]], 7.9, 12.6, false, { wall, verge: timber, z0: 10.4, a: true, w: 0.22 })
    window(new Face(K, [x - 1, 8.3], [x + 1, 8.3]), 1, 1.1, 9.75, 10.6)
  }
  // Slit windows along the alley, seen from it.
  for (const x of [10.5, 13.5, 16.5, 19.5, 22.5, 25.5]) window(alley, alley.at(x), 0.45, 7, 8.6)
  brackets(alley, [11, 14, 17, 20, 23, 26, 29].map((x) => alley.at(x + 1)), 9.2)
  // The lower end of the barn.
  K.box(wall, 33, 8.2, 52.6, 16.3, 0, 5.2); hip([[33, 7.6, 53.2, 16.9, 5.2], [33, 13, 49, 13, 7.6]])

  // --- three wings with clerestories -------------------------------------------------
  for (const [c, x0, x1, y1] of [[-20.4, -26, -13.9, 3.4], [4.6, -0.8, 10.6, 4.2], [30.6, 24.6, 36.4, 5.8]] as number[][]) {
    // The low aisles, hipped at the walkway end.
    K.box(wall, x0 + 0.5, -27.8, x1 - 0.5, -14, 0, 5.1)
    hip([[x0, -28.3, x1, -13, 5.1], [c - 3.2, -24.6, c + 3.2, -13, 7.2]])
    if (detail) for (const [a, b] of [[[x0 + 0.5, -14], [x0 + 0.5, -27.8]], [[x0 + 0.5, -27.8], [x1 - 0.5, -27.8]], [[x1 - 0.5, -27.8], [x1 - 0.5, -17.7]]] as [XY, XY][]) { const f = new Face(K, a, b); f.panel(brick, f.len / 2, f.len, 0, G + 0.75, 0.025) }
    // The raised middle.
    K.box(wall, c - 2.8, -23.6, c + 2.8, y1, 6, 8.7)
    hip([[c - 3.5, -24.4, c + 3.5, y1, 8.6], [c, -22, c, y1, 10.6]])
    const L = new Face(K, [c - 2.8, y1], [c - 2.8, -23.6]), R = new Face(K, [c + 2.8, -23.6], [c + 2.8, y1]), S = new Face(K, [c - 2.8, -23.6], [c + 2.8, -23.6])
    for (let y = -21.8; y < y1 - 3; y += detail ? 1.9 : 3.8) for (const f of [L, R]) {
      if (detail) window(f, f.at(y), 1.1, 7.75, 8.35)
      else { f.panel(timber, f.at(y + 0.95), 3.2, 7.6, 8.5, 0.03); for (const q of [0, 1.9]) f.panel(win, f.at(y + q), 1.2, 7.72, 8.38, 0.055) }
    }
    for (const d of [1, 2.8, 4.6]) window(S, d, 1.1, 7.75, 8.35)
    // The gabled doorway in the middle of the end.
    K.gable(shake, [[c - 3.3, 5.2], [c, 7.7], [c + 3.3, 5.2]], -28.9, -24, false, { wall, verge: timber, z0: 5, a: true, w: 0.3 })
    K.box(wall, c - 2.8, -28.4, c + 2.8, -27, 0, 5.2)
    door(new Face(K, [c - 2.8, -28.4], [c + 2.8, -28.4]), 2.8, 2.6, G, 5)
  }
  // The first wing's side: a door and the garage door by the walkway.
  const side = new Face(K, [-25.5, -14], [-25.5, -27.8])
  door(side, side.at(-19), 1.2, G, 4.7); door(side, side.at(-23.6), 4.4, G, 4.8)

  // Flat roofs between the wings, with lean-tos to the alley and the walkway.
  K.box(wall, -17, -13.6, 1, 6.4, 0, 5); hip([[-17, -18, 1.5, 6.9, 5.2], [-17, -13.6, 1.5, 2.6, 7.8]], pale)
  K.box(wall, -17, -17.6, 1, -13, 0, 5)
  K.box(wall, 8, -26, 28, 6.4, 0, 5); hip([[7, -26.6, 28, 6.9, 5.2], [7, -21, 28, 2.6, 7.7]], pale)
  // The cross range and the tall dormer on it.
  K.box(wall, 6, -15.3, 30, -10.3, 6, 8.7); hip([[6, -15.8, 30, -9.8, 8.7], [6, -12.8, 30, -12.8, 10.6]])
  K.box(wall, 15.4, -19.6, 18.8, -13, 7, 8.8)
  K.gable(shake, [[14.8, 8.5], [17.1, 10], [19.4, 8.5]], -20, -12.6, false, { wall, verge: timber, z0: 7.4, a: true, w: 0.25 })
  if (detail) for (const x of [11, 22]) { K.loft(pale, [[x, -19.5, x + 3, -16.8, 7.7], [x + 0.4, -18.8, x + 2.6, -17.5, 8.5]], win) }

  // --- the courtyard range ---------------------------------------------------------------
  const cE = 57
  K.box(wall, 34, -0.8, 60, 6.1, 0, 5.2); hip([[33.4, -1.8, 62, 7, 5.2], [33.4, 2.2, 62, 2.2, 7.6]])
  K.box(wall, 34, -26, 62, -17, 0, 5.2); hip([[33.4, -26.9, 62, -16, 5.3], [33.4, -20.8, 62, -20.8, 7.9]])
  K.box(wall, cE, -28.9, 71.4, 9, 0, 5.5); hip([[55.6, -29.6, 72, 9.5, 5.5], [62.6, -22.4, 62.6, 3, 8.2]])
  // Cross gables: east porch, east front, and the two on the walkway.
  K.box(wall, 68, -14, 75, -7.4, 0, 5.4)
  hip([[62, -14.8, 75.8, -6.7, 5.4], [62, -10.7, 73.4, -10.7, 7.6]])
  K.box(wall, 40.6, -30, 51.3, -26, 0, 5.4)
  hip([[40, -30.6, 51.9, -20, 5.4], [46, -25, 46, -20, 8.1]])
  // The glazed strip round the hall, and the hall standing up through it.
  K.poly(pale, [[34, -17, 5.25], [58, -17, 5.25], [58, 0, 5.25], [34, 0, 5.25]])
  hip([[37.6, -18, 54, -3, 5.9], [40.6, -15.6, 51, -5.6, 7.4]], shake)
  K.box(wall, 42, -14.8, 49.4, -6.6, 7, 9.7); hip([[41.3, -15.5, 50.1, -5.9, 9.7], [45, -11.4, 46.4, -10, 11.3]], shake)
  for (const [a, b] of [[[42, -14.8], [49.4, -14.8]], [[49.4, -14.8], [49.4, -6.6]], [[49.4, -6.6], [42, -6.6]], [[42, -6.6], [42, -14.8]]] as [XY, XY][]) {
    const f = new Face(K, a, b)
    if (detail) for (const q of [0.18, 0.5, 0.82]) window(f, f.len * q, 1.5, 8, 9.2)
    else f.panel(win, f.len / 2, f.len - 1.4, 7.9, 9.2)
  }

  // --- the clock tower ------------------------------------------------------------------------
  const tx = 4.9, ty = 7.1, h = 2.65
  K.box(wall, tx - h, ty - h, tx + h, ty + h, 0, 12.2)
  // The jetty: a dark shelf on brackets.
  K.box(timber, tx - h - 0.55, ty - h - 0.55, tx + h + 0.55, ty + h + 0.55, 12, 12.45, timber)
  K.poly(timber, [[tx - h - 0.55, ty - h - 0.55, 12], [tx - h - 0.55, ty + h + 0.55, 12], [tx + h + 0.55, ty + h + 0.55, 12], [tx + h + 0.55, ty - h - 0.55, 12]])
  // The upper stage, its corners cut back behind the posts that carry the roof.
  const oct = (r: number, c: number, z: number): V3[] => [[-r + c, -r], [r - c, -r], [r, -r + c], [r, r - c], [r - c, r], [-r + c, r], [-r, r - c], [-r, -r + c]].map(([x, y]) => [tx + x, ty + y, z] as V3)
  K.skin(wall, oct(h - 0.15, 1.15, 12.4), oct(h - 0.15, 1.15, 15.3))
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    const x = tx + sx * (h - 0.05), y = ty + sy * (h - 0.05)
    K.box(timber, x - 0.17, y - 0.17, x + 0.17, y + 0.17, 12.4, 15.2)
  }
  const e = 3.75
  K.hip(shake, timber, [[tx - e, ty - e, tx + e, ty + e, 15.4], [tx - 2.4, ty - 2.4, tx + 2.4, ty + 2.4, 17.1], [tx - 0.35, ty - 0.35, tx + 0.35, ty + 0.35, 20.5]], timber, 0.35)
  const faces: [XY, XY, boolean][] = [
    [[tx - h, ty - h], [tx + h, ty - h], true], [[tx + h, ty - h], [tx + h, ty + h], true],
    [[tx + h, ty + h], [tx - h, ty + h], false], [[tx - h, ty + h], [tx - h, ty - h], true],
  ]
  for (const [i, [a, b, clock]] of faces.entries()) {
    const f = new Face(K, a, b), m = f.len / 2
    // The steep gablet over each face, its foot below the eave.
    const alongX = i % 2 === 1, sign = i === 0 || i === 3 ? -1 : 1, c = alongX ? ty : tx, o = (alongX ? tx : ty) + sign * (e + 0.12), inn = alongX ? tx : ty
    K.gable(shake, [[c - 1.75, 15.5], [c, 19.2], [c + 1.75, 15.5]], Math.min(o, inn), Math.max(o, inn), alongX, { wall: timber, verge: timber, z0: 15.3, a: sign < 0, b: sign > 0, w: 0.35 })
    // The wall under it comes forward to carry the clock.
    f.block(wall, m, 2.9, 12.45, 15.95, e - h + 0.1)
    const q = e - h + 0.2
    if (clock) {
      const dial = (p: Part, r: number, out: number, n: number) => K.poly(p, Array.from({ length: n }, (_, k) => { const t = (2 * Math.PI * k) / n; return f.P(m + r * Math.cos(t), 15.45 + r * Math.sin(t), out) }))
      const n = detail ? 24 : 16
      dial(pale, 1.12, q + 0.02, n); dial(wall, 0.93, q + 0.05, n)
      if (detail) {
        for (let k = 0; k < 12; k++) {
          const t = (Math.PI * k) / 6, r = (s: number, w: number): V3 => f.P(m + s * Math.sin(t) + w * Math.cos(t), 15.45 + s * Math.cos(t) - w * Math.sin(t), q + 0.08)
          K.poly(timber, [r(0.68, -0.055), r(0.68, 0.055), r(0.92, 0.055), r(0.92, -0.055)])
        }
      }
      // Hands at five past twelve, as in the photo.
      const w = detail ? 0.05 : 0.09
      for (const [t, l] of [[0.04, 0.55], [0.52, 0.82]]) {
        const r = (s: number, k: number): V3 => f.P(m + s * Math.sin(t) + k * Math.cos(t), 15.45 + s * Math.cos(t) - k * Math.sin(t), q + 0.1)
        K.poly(timber, [r(-0.1, w), r(l, w), r(l, -w), r(-0.1, -w)])
      }
    }
    f.panel(timber, m, 0.75, 12.9, 14.1, q - 0.07); f.panel(win, m, 0.42, 13.05, 13.95, q - 0.04)
    // Below the jetty: a sash window, and the double door on the alley side.
    if (i !== 2) {
      if (i === 1 || i === 3) window(f, m, 1.05, 9.4, 11)
      else window(f, m, 1.05, 10.9, 11.8)
      if (i === 1) { f.panel(timber, m, 2.4, 5, 7.5); if (detail) for (const d of [-0.55, 0.55]) f.panel(win, m + d, 0.65, 6, 7.1, 0.06) }
    }
    for (const d of detail ? [0.35, 1.65, 3.65, 4.95] : [0.5, 4.8]) f.block(timber, d, 0.24, 10.9, 12, 0.42)
  }
  // Copper cap and vane.
  K.loft(pale, [[tx - 0.5, ty - 0.5, tx + 0.5, ty + 0.5, 20.4], [tx - 0.16, ty - 0.16, tx + 0.16, ty + 0.16, 21.3]])
  K.box(timber, tx - 0.42, ty - 0.42, tx + 0.42, ty + 0.42, 21.2, 21.5, timber)
  const pole = detail ? 0.08 : 0.14
  K.box(timber, tx - pole, ty - pole, tx + pole, ty + pole, 21.4, 25, timber)
  const v = detail ? 0.05 : 0.08
  // The banner points along the barn; both sides drawn.
  K.box(timber, tx - 1.5, ty - v, tx + 0.1, ty + v, 23.95, 24.1, timber); K.box(timber, tx + 0.1, ty - v, tx + 1.5, ty + v, 23.7, 24.45, timber)
  if (detail) { K.box(timber, tx - 0.85, ty - v, tx + 0.85, ty + v, 22.55, 22.65, timber); K.box(timber, tx - v, ty - 0.85, tx + v, ty + 0.85, 22.55, 22.65, timber) }

  const parts = [
    { part: wall, material: spec(PEBBLE) }, { part: shake, material: spec(SHAKE) }, { part: timber, material: spec(TIMBER) },
    { part: pale, material: spec(PALE) }, { part: brick, material: spec(BRICK) }, { part: win, material: spec(PALETTE.window) },
  ]
  return parts.filter((p) => p.part.triangles)
}

if (import.meta.main) await save('avl-biltmore-winery', build)
