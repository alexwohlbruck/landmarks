/**
 * St. Paul's Evangelical Lutheran Church, 12 N. 6th Street / 601 Market Street,
 * Wilmington, North Carolina (begun 1859, dedicated 1869; transepts, chancel
 * and rear rooms 1908): procedural, CC0-1.0. Low and detail GLBs.
 * bun generators/ilm-st-pauls-lutheran-church.ts
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 353.8 (every
 * OSM edge). The tower front faces Market Street (y = -19.4). Origin: the
 * area centroid of OSM way/746280302.
 *
 * MEASURED, lidar (USGS 3DEP NC_HurFlo_NOAA_14_2020, public domain), above
 * the ground at 16.9 m NAVD88: tower top 16.25, corner pinnacles 19.0, top of
 * the spire cross 37.5, nave ridge 12.55 (slope 0.575), transept ridge 11.8
 * (slope 0.7), chancel ridge 10.85 (slope 0.6), flat rear wings 7.4, chimney
 * 13.6, front landing 1.25, the ramp east of it falling to 0.85 and
 * turning north to the ground. The points
 * lie 0.75 m west and 0.75 m south of the OSM outline in this frame, all
 * parts alike; the model stands on the OSM outline.
 * Terrain: a dip at the rear puts the footprint's lowest ground about 0.5 m
 * under the ground at the walls, so everything above the base is raised by LIFT.
 * PLAN, OSM: nave 13.6 m, transepts 17.9 m, length 35.2 m with the tower. OSM
 * draws the tower bay 9.2 m wide; the tower itself is 4.4 m square (lidar, p2).
 * PHOTO-SCALED on the lidar heights: every opening (p2 for the front, p3 the
 * east side, p4 the rear), the spire (3.4 m across at the parapet, 0.5 m at
 * its blunt top, 35.6 m up), the ledge at 8.55 m, pinnacle stages, the cross.
 * ESTIMATED: the west side, seen only at an angle in p1 and p4, repeats the
 * east; the rear stair's run; wing wall set-back (0.5 m); ramp width; the
 * tower's north face (no photo) is plain above the ridge.
 *
 * Photos (evidence, Wikimedia Commons, all by Farragutful, CC BY-SA 4.0,
 * 18 January 2020), "St. Paul's Lutheran Church - Wilmington, North Carolina NN.jpg":
 *  p1 https://commons.wikimedia.org/wiki/File:St._Paul%27s_Lutheran_Church_-_Wilmington,_North_Carolina_01.jpg (south-west)
 *  p2 https://commons.wikimedia.org/wiki/File:St._Paul%27s_Lutheran_Church_-_Wilmington,_North_Carolina_02.jpg (south front)
 *  p3 https://commons.wikimedia.org/wiki/File:St._Paul%27s_Lutheran_Church_-_Wilmington,_North_Carolina_03.jpg (south-east)
 *  p4 https://commons.wikimedia.org/wiki/File:St._Paul%27s_Lutheran_Church_-_Wilmington,_North_Carolina_04.jpg (north-west)
 *  p5 https://commons.wikimedia.org/wiki/File:St._Paul%27s_Lutheran_Church_-_Wilmington,_North_Carolina_05.jpg (the door)
 * Aerial: USGS NAIP (public domain): roofs, pale wing roofs, front path.
 * The parish hall north of the church (photo 10 of the set) is a separate
 * building and is not drawn.
 *
 * Colours: cream stucco, pink hoods and water table, purple-grey slate for
 * roofs and spire (the roof is a little greyer in p3), green copper for the
 * ridge cresting, finials and the one green pinnacle (south-west). The spire's
 * yellow-green slate diamonds are drawn in the same green, as thin outlines
 * in the detail model only. The brown and red
 * pinnacle caps take the slate colour (six materials).
 * Left out: the signs and lanterns by the door, stained-glass colours, door
 * tracery, hedges and cypresses. Night: windows lit; no floodlight evidence.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, type Face, prism, capRing, arc, flatShape, extrudeShape, lathe } from './sea-tacoma-union-station'
import { box, grow, slabRing, panel } from './nash-tennessee-state-capitol'
import { prismX, prismY, roofX, roofY, beam } from './ral-holy-name-of-jesus-cathedral'
import { pointedShape } from './ral-first-baptist-church'
import { writeLod, slab } from './ilm-federal-courthouse'

// nave (ridge along y), transept (ridge along x), chancel
const NX = -0.08, NHW = 6.79, Y0 = -16.85, Y1 = 10.9, NR = 12.55, NK = 0.575
const TX = 0.05, THX = 8.95, TY = 6.8, THW = 4.1, TR = 11.8, TK = 0.7
const CX = -0.1, CHW = 3.8, CY1 = 16.1, CR = 10.85, CK = 0.6
const WHX = 8.45, WY1 = 15.6, WTOP = 7.4
// tower and spire
const SX = -0.08, SY = -17.25, TW = 2.2, YF = SY - TW, TTOP = 16.25, LEDGE = 8.55
const SPB = 1.7, SPT = 0.27, SPZ = 35.6
const LAND = 1.25
/** The ground at the walls (16.9 m NAVD88) above y = 0, the lowest terrain under the footprint. */
const LIFT = 0.55

/** The band of a hood over a pointed arch springing at zs, with short label stops. */
function hood(s: number, w: number, zs: number, k: number, segs: number, t: number): XY[] {
  // same arc centres for both edges, so the band keeps its width
  const h = w / 2, R = k * w, cR = s + h - R, r2 = R + t
  const inner = pointedShape(s, w, zs, zs, k, segs).slice(2)
  const top = Math.acos((s - cR) / r2)
  const right: XY[] = Array.from({ length: segs + 1 }, (_, i) => { const a = (top * i) / segs; return [cR + r2 * Math.cos(a), zs + r2 * Math.sin(a)] })
  const left = right.slice(0, -1).reverse().map(([x, z]): XY => [2 * s - x, z])
  const stop = t * 0.8
  return [...right, ...left, [s - h - t - stop, zs], [s - h - t - stop, zs - 0.14], [s - h, zs - 0.14], ...[...inner].reverse(), [s + h, zs - 0.14], [s + h + t + stop, zs - 0.14], [s + h + t + stop, zs]]
}

async function build(detail: boolean) {
  const stucco = new Part(), pink = new Part(), slate = new Part(), green = new Part(), win = new Part(), trim = new Part()
  const SEG = detail ? 7 : 4

  /** A pointed window: glass, pink hood and sill; the detail model adds its frame bars. */
  const lancet = (f: Face, s: number, w: number, z0: number, zs: number, k = 0.8, mullions = 0, transoms: number[] = []) => {
    flatShape(win, f, pointedShape(s, w, z0, zs, k, SEG), 0.05)
    extrudeShape(pink, f, hood(s, w, zs, k, SEG, 0.24), 0, 0.12)
    slab(pink, f, s - w / 2 - 0.12, s + w / 2 + 0.12, z0 - 0.16, z0, 0, 0.12)
    if (!detail) return
    for (const z of transoms) panel(slate, f, s, w, z - 0.05, z + 0.05, 0.08)
    for (let i = 1; i <= mullions; i++) panel(slate, f, s - w / 2 + (w * i) / (mullions + 1), 0.1, z0, zs + (mullions > 1 ? 0.35 : 0), 0.08)
    if (mullions === 1) for (const g of [-1, 1]) flatShape(slate, f, [[s, zs - 0.05], [s + g * w * 0.29, zs + w * 0.5], [s + g * (w * 0.29 - 0.1), zs + w * 0.55], [s - g * 0.05, zs + 0.05]], 0.08)
  }
  const vent = (f: Face, z: number, r: number) => {
    if (detail) extrudeShape(stucco, f, arc(0, z, r + 0.16, 0, 360, 16).slice(0, -1), 0, 0.08)
    flatShape(slate, f, arc(0, z, r, 0, 360, detail ? 16 : 10).slice(0, -1), detail ? 0.11 : 0.05)
  }

  const S: Face = { o: [NX, Y0, 0], n: [0, -1] }
  const side = (g: number, x: number, y: number): Face => ({ o: [x, y, 0], n: [g, 0] })
  const N = (x: number, y: number): Face => ({ o: [x, y, 0], n: [0, 1] })

  // ============================================================ body
  const plan: XY[] = [
    [NX - NHW, Y0], [NX + NHW, Y0], [NX + NHW, TY - THW], [TX + THX, TY - THW], [TX + THX, Y1], [TX + WHX, Y1], [TX + WHX, WY1],
    [CX + CHW, WY1], [CX + CHW, CY1], [CX - CHW, CY1], [CX - CHW, WY1], [TX - WHX, WY1], [TX - WHX, Y1], [TX - THX, Y1], [TX - THX, TY - THW], [NX - NHW, TY - THW],
  ]
  prism(stucco, stucco, grow(plan, 0.08), 0, 1.3)
  slabRing(pink, grow(plan, 0.12), 1.3, 1.44)

  const eave = (ridge: number, k: number, hw: number) => ridge - k * hw
  const nz = eave(NR, NK, NHW), tz = eave(TR, TK, THW), cz = eave(CR, CK, CHW)
  prismY(stucco, Y0, Y1, [[NX - NHW, 1.3], [NX + NHW, 1.3], [NX + NHW, nz - 0.3], [NX, NR - 0.3], [NX - NHW, nz - 0.3]])
  prismX(stucco, TX - THX, TX + THX, [[TY - THW, 1.3], [TY + THW, 1.3], [TY + THW, tz - 0.3], [TY, TR - 0.3], [TY - THW, tz - 0.3]])
  prismY(stucco, Y1 - 0.5, CY1, [[CX - CHW, 1.3], [CX + CHW, 1.3], [CX + CHW, cz - 0.3], [CX, CR - 0.3], [CX - CHW, cz - 0.3]])
  for (const [x0, x1] of [[TX - WHX, CX - CHW + 0.2], [CX + CHW - 0.2, TX + WHX]]) {
    box(stucco, x0, Y1 - 0.5, x1, WY1, 1.3, WTOP - 0.3, null)
    const west = x0 < 0
    box(stucco, west ? x0 - 0.4 : x0, Y1 - 0.4, west ? x1 : x1 + 0.4, WY1 + 0.4, WTOP - 0.34, WTOP, trim)
  }
  // roofs: a slate skin on a stucco cornice, both running out past the gables
  const OV = 0.5, C = 0.36
  roofY(stucco, Y0 - 0.42, Y1 + 0.42, NX, NHW, nz - 0.08, NR - 0.08, OV - 0.08, C)
  roofY(slate, Y0 - 0.5, Y1 + 0.5, NX, NHW, nz, NR, OV, 0.12)
  roofX(stucco, TX - THX - 0.42, TX + THX + 0.42, TY, THW, tz - 0.08, TR - 0.08, OV - 0.08, C)
  roofX(slate, TX - THX - 0.5, TX + THX + 0.5, TY, THW, tz, TR, OV, 0.12)
  roofY(stucco, Y1 - 0.5, CY1 + 0.42, CX, CHW, cz - 0.08, CR - 0.08, OV - 0.08, C)
  roofY(slate, Y1 - 0.5, CY1 + 0.5, CX, CHW, cz, CR, OV, 0.12)

  // green copper ridge cresting
  const crest = (a: V3, b: V3) => {
    beam(green, a, b, 0.12, -0.08, detail ? 0.14 : 0.26)
    if (!detail) return
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.floor(L / 0.9)
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n, x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t
      box(green, x - (a[1] === b[1] ? 0.2 : 0.07), y - (a[1] === b[1] ? 0.07 : 0.2), x + (a[1] === b[1] ? 0.2 : 0.07), y + (a[1] === b[1] ? 0.07 : 0.2), a[2] + 0.12, a[2] + 0.36)
    }
  }
  crest([NX, SY + TW, NR], [NX, Y1 + 0.5, NR])
  crest([TX - THX - 0.5, TY, TR], [TX - 1.4, TY, TR])
  crest([TX + 1.4, TY, TR], [TX + THX + 0.5, TY, TR])
  if (detail) crest([CX, Y1 + 0.5, CR], [CX, CY1 + 0.5, CR])

  // corner pilasters and the string under each cornice
  const band = (f: Face, s0: number, s1: number, z: number) => {
    slab(stucco, f, s0, s1, z, z + 0.3, 0, 0.14)
    if (detail) slab(stucco, f, s0, s1, z + 0.3, z + 0.42, 0, 0.22)
  }
  const pil = (f: Face, s: number, w: number, z: number) => slab(stucco, f, s - w / 2, s + w / 2, 1.44, z, 0, 0.12)
  const E = side(1, NX + NHW, 0), W = side(-1, NX - NHW, 0)
  for (const g of [-1, 1]) { pil(S, g * (NHW - 0.45), 0.9, 7.7); band(S, g < 0 ? -NHW : TW, g < 0 ? -TW : NHW, 7.7) }
  band(E, Y0, TY - THW, 7.7); band(W, -(TY - THW), -Y0, 7.7)
  pil(E, Y0 + 0.45, 0.9, 7.7); pil(W, -Y0 - 0.45, 0.9, 7.7)
  for (const g of [-1, 1]) {
    const f = side(g, TX + g * THX, TY)
    band(f, -THW, THW, 7.6)
    for (const s of [-1, 1]) pil(f, s * (THW - 0.45), 0.9, 7.6)
    lancet(f, 0, 3.0, 1.75, 4.75, 0.78, 2, [3.2, 4.75])
    vent(f, 9.4, 0.42)
  }
  {
    const f = N(CX, CY1)
    band(f, -CHW, CHW, 7.7)
    for (const s of [-1, 1]) pil(f, s * (CHW - 0.4), 0.8, 7.7)
    lancet(f, 0, 2.9, 4.2, 5.2, 0.78, 2, [5.2])
    vent(f, 9.1, 0.34)
  }

  // ============================================================ windows
  for (const g of [-1, 1]) lancet(S, g * 4.5, 1.9, 2.15, 5.6, 0.8, 0, [3.0, 4.3, 5.6])
  for (let i = 0; i < 5; i++) {
    const y = Y0 + 2.0 + i * 3.88
    lancet(E, y, 1.9, 2.15, 5.6, 0.8, 0, [3.0, 4.3, 5.6])
    lancet(W, -y, 1.9, 2.15, 5.6, 0.8, 0, [3.0, 4.3, 5.6])
  }
  // rear wings: two small lancets on each side, one on the east wing's rear, a door on the west's
  for (const g of [-1, 1]) for (const y of [12.1, 14.1]) lancet(side(g, TX + g * WHX, y), 0, 1.0, 2.4, 4.7, 0.8, 0, [3.6])
  lancet(N(6.3, WY1), 0, 1.0, 2.4, 4.3, 0.8, 0, [3.4])
  {
    const f = N(-6.2, WY1), FL = 2.0
    flatShape(trim, f, [[-0.75, FL], [0.75, FL], [0.75, 4.2], [-0.75, 4.2]], 0.06)
    lancet(f, 0, 1.5, 4.2, 4.35, 0.8)
    // its raised landing and the stair running out to the north between solid cheeks
    const x0 = -7.2, x1 = -5.2
    box(stucco, x0, WY1, x1, WY1 + 1.3, 0, FL)
    for (const x of [x0, x1 - 0.25]) {
      prismX(stucco, x, x + 0.25, [[WY1, 0], [WY1 + 4.2, 0], [WY1 + 4.2, 0.9], [WY1 + 1.5, 2.9], [WY1, 2.9]])
    }
    const n = detail ? 9 : 5
    for (let i = 0; i < n; i++) box(stucco, x0 + 0.25, WY1 + 1.3, x1 - 0.25, WY1 + 1.3 + (2.7 * (n - i)) / n, (FL * i) / (n + 1), (FL * (i + 1)) / (n + 1))
  }
  if (detail) { // basement windows of the rear (p4)
    for (const s of [-2.4, 2.4]) panel(win, { o: [CX, CY1 + 0.08, 0], n: [0, 1] }, s, 1.1, 0.35, 1.15, 0.03)
    panel(win, { o: [-7.8, WY1 + 0.08, 0], n: [0, 1] }, 0, 0.8, 0.35, 1.15, 0.03)
  }
  // the chimney in the corner of nave and transept
  box(stucco, 6.55, 2.55, 7.4, 3.4, 0, 12.7)
  box(stucco, 6.42, 2.42, 7.53, 3.53, 12.7, 13.0)
  lathe(slate, 6.975, 2.975, [[0.52, 13.0], [0.52, 13.3], [0, 13.75]], 4, 45, 405)

  // ============================================================ tower
  const wall = TW - 0.15, REC = 0.75
  box(stucco, SX - wall, SY - wall + REC, SX + wall, SY + wall, 0, TTOP - 0.3, null)
  const F: Face = { o: [SX, SY - wall, 0], n: [0, -1] }
  { // the front wall, open at the deep pointed portal
    const door = pointedShape(0, 2.45, 0, 4.3, 1.07, SEG)
    const [a, b, ...rest] = door
    extrudeShape(stucco, F, [[-wall, 0], a, ...[...rest].reverse(), b, [wall, 0], [wall, TTOP - 0.3], [-wall, TTOP - 0.3]], -REC, 0)
    extrudeShape(pink, F, portalHood(SEG), 0, 0.14)
    const B: Face = { o: [SX, SY - wall + REC, 0], n: [0, -1] }
    // the inner order and the pale door with its panelled head
    extrudeShape(stucco, B, frame(pointedShape(0, 2.45, LAND, 4.3, 1.07, SEG), pointedShape(0, 1.9, LAND, 4.3, 1.07, SEG)), 0, 0.25)
    flatShape(trim, B, pointedShape(0, 1.9, LAND, 4.3, 1.07, SEG), 0.06)
    if (detail) {
      panel(stucco, B, 0, 1.9, 4.24, 4.38, 0.12)
      panel(slate, B, 0, 0.05, LAND, 4.24, 0.1)
      for (const s of [-0.7, -0.27, 0.27, 0.7]) extrudeShape(stucco, B, pointedShape(s, 0.26, 2.5, 3.8, 0.9, 3), 0.06, 0.1)
      for (const s of [-0.7, -0.27, 0.27, 0.7]) slab(stucco, B, s - 0.13, s + 0.13, 1.5, 2.2, 0.06, 0.1)
    }
    slab(pink, F, -0.85, 0.85, 7.95, 8.45, 0, 0.06)
    lancet(F, 0, 1.46, 9.85, 13.4, 0.92, 1, [10.9, 12.0, 13.2])
  }
  for (const g of [-1, 1]) lancet(side(g, SX + g * wall, SY), 0, 1.46, 11.5, 13.4, 0.92, 1, [12.4])
  // clasping corner piers, thicker below the ledge
  for (const gx of [-1, 1]) for (const gy of [-1, 1]) {
    const px = SX + gx * (TW - 0.36), py = SY + gy * (TW - 0.36)
    box(stucco, px - 0.48, py - 0.48, px + 0.48, py + 0.48, 0, LEDGE, stucco, 0.16)
    box(stucco, px - 0.38, py - 0.38, px + 0.38, py + 0.38, LEDGE, TTOP - 0.1, null, 0.14)
    if (detail) box(stucco, px - 0.54, py - 0.54, px + 0.54, py + 0.54, LEDGE - 0.14, LEDGE + 0.02, stucco, 0.18)
    box(stucco, px - 0.48, py - 0.48, px + 0.48, py + 0.48, TTOP - 0.2, TTOP + 0.08, stucco, 0.16)
    // octagonal pinnacles; the south-west one is capped in green copper, the others in brown
    const cap = gx < 0 && gy < 0 ? green : slate, qx = SX + gx * 1.6, qy = SY + gy * 1.6, n = detail ? 8 : 6
    lathe(trim, qx, qy, [[0.3, TTOP], [0.28, 17.2]], n, 22.5, 382.5)
    lathe(cap, qx, qy, [[0.28, 17.14], [0.37, 17.2], [0.33, 17.28], [0.07, 18.5]], n, 22.5, 382.5)
    if (detail) {
      lathe(green, qx, qy, [[0.07, 18.45], [0.13, 18.52], [0.06, 18.6], [0.1, 18.75], [0.13, 18.9], [0, 19.05]], 6)
      box(green, qx - 0.27, qy - 0.06, qx + 0.27, qy + 0.06, 18.68, 18.84)
      box(green, qx - 0.06, qy - 0.27, qx + 0.06, qy + 0.27, 18.68, 18.84)
    } else lathe(green, qx, qy, [[0.07, 18.45], [0.24, 18.72], [0, 19.05]], 4, 45, 405)
  }
  // parapet moulding
  box(stucco, SX - TW, SY - TW, SX + TW, SY + TW, TTOP - 0.36, TTOP, stucco)
  if (detail) box(stucco, SX - TW - 0.08, SY - TW - 0.08, SX + TW + 0.08, SY + TW + 0.08, TTOP - 0.16, TTOP - 0.04, stucco)

  // ============================================================ spire
  const oct = (ap: number, z: number): V3[] => arc(SX, SY, ap / Math.cos(Math.PI / 8), 22.5, 337.5, 7).map(([x, y]): V3 => [x, y, z])
  slate.loft([oct(SPB, TTOP), oct(SPT, SPZ)])
  slate.loft([oct(SPT + 0.07, SPZ - 0.18), oct(SPT + 0.07, SPZ)])
  capRing(slate, oct(SPT + 0.07, 0).map((p): XY => [p[0], p[1]]), SPZ)
  capRing(slate, oct(SPT + 0.07, 0).map((p): XY => [p[0], p[1]]), SPZ - 0.18, false)
  const ap = (z: number) => SPB + ((SPT - SPB) * (z - TTOP)) / (SPZ - TTOP)
  const lean = (SPB - SPT) / (SPZ - TTOP)
  for (let k = 0; k < 8; k++) {
    const a = (k * Math.PI) / 4, c = Math.cos(a), s = Math.sin(a)
    const at = (u: number, z: number, d = 0.03): V3 => { const r = ap(z) + d; return [SX + c * r - s * u, SY + s * r + c * u, z + d * lean] }
    // three tiers of pale slate diamonds, thin outlines on every side; faint in the photos, so detail only
    if (detail) for (const [z, h] of [[19.6, 1.15], [22.6, 0.75], [25.7, 1.0]] as [number, number][]) {
      const w = (z: number) => ap(z) * 0.414 * 0.78
      const o = [at(0, z - h), at(w(z), z), at(0, z + h), at(-w(z), z)]
      const i = [at(0, z - h * 0.74), at(w(z) * 0.74, z), at(0, z + h * 0.74), at(-w(z) * 0.74, z)]
      for (let e = 0; e < 4; e++) { const f = (e + 1) % 4; green.quad(o[e], o[f], i[f], i[e]) }
    }
    if (detail) { // the raised slate hips
      const b = a + Math.PI / 8, cb = Math.cos(b), sb = Math.sin(b), q = 1 / Math.cos(Math.PI / 8)
      const e = (z: number, u: number, d: number): V3 => { const r = ap(z) * q + d; return [SX + cb * r - sb * u, SY + sb * r + cb * u, z] }
      const lo = [e(TTOP, -0.1, -0.02), e(TTOP, 0, 0.06), e(TTOP, 0.1, -0.02)], hi = [e(SPZ - 0.2, -0.05, -0.02), e(SPZ - 0.2, 0, 0.04), e(SPZ - 0.2, 0.05, -0.02)]
      slate.quad(lo[0], lo[1], hi[1], hi[0]); slate.quad(lo[1], lo[2], hi[2], hi[1])
    }
  }
  { // the cross, its arms along the front
    const t = detail ? 0.09 : 0.12
    box(slate, SX - t, SY - t, SX + t, SY + t, SPZ, 37.5)
    box(slate, SX - 0.8, SY - t, SX + 0.8, SY + t, 36.72, 36.72 + 2 * t)
    if (detail) {
      for (const g of [-1, 1]) box(slate, SX + g * 0.68 - 0.07, SY - 0.13, SX + g * 0.68 + 0.07, SY + 0.13, 36.62, 37.0)
      box(slate, SX - 0.24, SY - 0.12, SX + 0.24, SY + 0.12, 37.22, 37.36)
    }
  }

  // ============================================================ front steps and ramp
  box(stucco, SX - 2.95, YF - 2.2, SX + 2.95, YF + 1.2, 0, LAND)
  for (const g of [-1, 1]) {
    const x0 = g < 0 ? SX - 2.95 : SX + 1.45
    box(stucco, x0, YF - 3.5, x0 + 1.5, YF - 2.2, 0, LAND)
    if (detail) box(pink, x0 - 0.05, YF - 3.55, x0 + 1.55, YF - 2.2, LAND, LAND + 0.12)
  }
  // they start 0.3 m up: the ground on the street side is at 17.2 m, against 16.9 m at the walls
  const steps = detail ? 6 : 3
  for (let i = 0; i < steps; i++) box(trim, SX - 1.45, YF - 2.2 - (1.75 * (steps - i)) / steps, SX + 1.45, YF - 2.2, i ? 0.3 + ((LAND - 0.3) * i) / (steps + 1) : 0, 0.3 + ((LAND - 0.3) * (i + 1)) / (steps + 1))
  prismY(stucco, YF - 1.9, YF - 0.3, [[SX + 2.95, 0], [9.6, 0], [9.6, 0.85], [SX + 2.95, LAND]])
  prismX(stucco, 8.0, 9.6, [[YF - 0.3, 0], [-16, 0], [-16, 0.35], [YF - 0.3, 0.85]]) // its return leg, down to the ground
  if (detail) { // black iron rails on posts
    const rail = (a: V3, b: V3) => {
      beam(slate, a, b, 0.05, 0.92, 1.0)
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / 1.1))
      for (let i = 0; i <= n; i++) { const t = i / n, p = a.map((v, k) => v + (b[k] - v) * t); box(slate, p[0] - 0.05, p[1] - 0.05, p[0] + 0.05, p[1] + 0.05, p[2], p[2] + 0.94) }
    }
    for (const g of [-1, 1]) {
      rail([SX + g * 1.5, YF - 2.2, LAND], [SX + g * 1.5, YF - 3.9, 0.35])
      rail([SX + g * 2.85, YF - 2.1, LAND], [SX + g * 1.6, YF - 2.1, LAND])
    }
    rail([SX - 2.85, YF - 0.2, LAND], [SX - 2.85, YF - 2.1, LAND])
    rail([SX + 2.95, YF - 1.8, LAND], [9.5, YF - 1.8, 0.85])
    rail([9.5, YF - 1.8, 0.85], [9.5, YF - 0.3, 0.85])
    rail([9.5, YF - 0.3, 0.85], [9.5, -16.05, 0.35])
  }

  lift([stucco, pink, slate, green, win, trim], LIFT)
  await writeLod('ilm-st-pauls-lutheran-church', "St. Paul's Evangelical Lutheran Church", [
    { part: stucco, material: finish('st-pauls-stucco', 0xe6d9bd) },
    { part: pink, material: finish('st-pauls-pink', 0xcfa3b3) },
    { part: slate, material: finish('st-pauls-slate', 0x8b8587) },
    { part: green, material: finish('st-pauls-verdigris', 0x86b5a3) },
    { part: win, material: PALETTE.window },
    { part: trim, material: PALETTE.trim },
  ], { bearing: 353.8, height: 37.5 + LIFT, replaces: ['way/746280302'] }, detail)
}

/**
 * Raise a finished model above ground that dips under its footprint: every
 * vertex over y = 0 goes up by d, and the feet stay, so the walls run down.
 */
export function lift(parts: Part[], d: number) {
  for (const { pos } of parts) for (let i = 1; i < pos.length; i += 3) if (pos[i] > 1e-6) pos[i] += d // pos is Y up
}

/** The band between two outlines with the same vertex count, open at the foot. */
function frame(o: XY[], i: XY[]): XY[] {
  const [oa, ob, ...or] = o, [ia, ib, ...ir] = i
  return [ob, ...or, oa, ia, ...[...ir].reverse(), ib]
}
/** The portal's hood: only the upper part of its tall arch, from 5.25 m up (p2, p5). */
function portalHood(segs: number): XY[] {
  const w = 2.45, R = 1.07 * w, zs = 4.3, t = 0.32, cR = w / 2 - R
  const flank = (r: number) => { const a0 = Math.asin((5.25 - zs) / r), a1 = Math.acos(-cR / r); return Array.from({ length: segs + 1 }, (_, i): XY => { const a = a0 + ((a1 - a0) * i) / segs; return [cR + r * Math.cos(a), zs + r * Math.sin(a)] }) }
  const out = flank(R + t), inn = flank(R), mir = (p: XY[]) => p.slice(0, -1).reverse().map(([x, z]): XY => [-x, z])
  return [...out, ...mir(out), ...[...inn, ...mir(inn)].reverse()]
}

if (import.meta.main) { await build(false); await build(true) }
