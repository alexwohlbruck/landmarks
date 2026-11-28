/**
 * Fairmont Hotel Vancouver (Archibald and Schofield, 1929-39; Canadian
 * National Railway château style), 900 West Georgia Street, Vancouver:
 * procedural, CC0-1.0, no textures.
 *   bun generators/van-hotel-vancouver.ts
 *
 * A buff-grey stone tower of seventeen storeys under the great steep green
 * copper hipped roof, its short ridge tipped with finials and the tall stone
 * chimney stack in the middle, two rows of dormers; slender copper-roofed
 * corner towers either side of it; two lower wings to Burrard and Hornby
 * with flat tops behind parapets; a podium over the whole block.
 *
 * Map frame: x east', y north', z up, metres, turned to bearing 45 (the
 * street grid): +y is West Georgia Street, -y Robson Street, -x Burrard
 * Street, +x Hornby Street. Anchor: the area centroid of OSM
 * way/139571554, lng -123.1210871, lat 49.2837534. Elevation 0.
 *
 * Evidence
 *  - OSM (ODbL): way/139571554 (Fairmont Hotel Vancouver, Q930702; its
 *    height=15 is the podium only), grouped with its parts in the building
 *    relation/5391453: wings 360433180/181 (40) and 360433182/183 (60), the
 *    tower 360433184 (80), the roof 360433185 (hipped, 80-105), the chimney
 *    361647572 (111), the outer bays 361647573-576 (40-50), the corner
 *    towers' roofs 361655262/263 (pyramidal, 60-72) and turrets
 *    361655264/265 (70, drawn as round turrets on the wings' roofs).
 *  - City of Vancouver building-footprints-2009 (City 2009 lidar; Contains
 *    information licensed under the Open Government Licence - Vancouver),
 *    bldgid 147947: base 29.1-30.5 m above sea level; the wings' flat tops
 *    84.9; the tower's top 105.1; the roof's facets (means) 106-116; the
 *    building's highest return 108.6 m over the ground (the chimney); the
 *    podium 46.4-51.0. Heights here are those less Y0.
 *  - Published: 111 m to the top (Wikipedia, "Hotel Vancouver"), 17
 *    storeys.
 *  - Mapterhorn terrain: y = 0 is 29.1 m above sea level on West Georgia
 *    Street; the ground rises 1.7 m to Robson Street.
 *  - Photos (Wikimedia Commons, EVIDENCE):
 *    - dr: Dietmar Rabich, "Vancouver (BC, Canada), Hotel Vancouver --
 *      2022 -- 1924.jpg", CC BY-SA 4.0 (from the south: the roof, chimney,
 *      finials, dormers, the east corner tower's spire).
 *      https://commons.wikimedia.org/wiki/File:Vancouver_(BC,_Canada),_Hotel_Vancouver_--_2022_--_1924.jpg
 *    - xi: Xicotencatl, "Hotel Vancouver 01.JPG", CC BY-SA 4.0 (from the
 *      south-east over the Art Gallery).
 *      https://commons.wikimedia.org/wiki/File:Hotel_Vancouver_01.JPG
 *    - dp: dronepicr, "The Fairmont Hotel Vancouver, Canada
 *      (29787411187).jpg", CC BY 2.0 (the Georgia front from the north-west:
 *      the tower, the roof's corner towers, the Hornby wing).
 *      https://commons.wikimedia.org/wiki/File:The_Fairmont_Hotel_Vancouver,_Canada_(29787411187).jpg
 *  No lidar point cloud or aerials (Canada); no commercial imagery.
 *
 * Estimated, and doubts:
 *  - The roof's eave at the tower's top, 76 m (lidar), its ridge 101 m and
 *    the chimney to 108.5 m (the lidar's highest return; published 111 m
 *    over the lower Robson Street side).
 *  - The corner towers: stone to 61 m, copper spires to 88 m, scaled from dr
 *    against the main roof (OSM's 72 m is low for them; the lidar's facet
 *    mean over the east one is 79 m).
 *  - The wings: their outer 3-4 m step down to 38 m (OSM 40), the rest to
 *    the lidar's 55.8 m. The podium fills the outline at 18 m (lidar).
 *  - The roof's eave is drawn on the tower's wall line (OSM's roof part sits
 *    1.4 m in; dr and dp show the copper meeting the wall top) and its ridge
 *    is a quarter of its width, 10 m, between the finials (dr, dp).
 *  - Windows: one broad panel per pair of real bays and per two storeys, the
 *    stone showing between as piers and spandrels; the arched top-storey
 *    windows, the gargoyles and the corbel table's detail are left out.
 *  - Dormers: three tall stone wall dormers in the wall line on each long
 *    face rising into the roof, and two rows of small copper dormers above
 *    (counted from dp and dr, simplified). The narrow ends carry none.
 *  - Night: windows glow; the stone is floodlit (strongest on the tower's
 *    top storeys), the copper roof catches some of it.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { area, block, cap, inset, lathe, panel, walls, type XY } from './chi-aon-center'
import { hipRoof } from './chi-board-of-trade'

export const BEARING = 45
export const ANCHOR = { lng: -123.1210871, lat: 49.2837534 }
const Y0 = 29.1
const h = (asl: number) => asl - Y0
const ccw = (r: XY[]) => (area(r) < 0 ? [...r].reverse() : r)
const rect = (x0: number, y0: number, x1: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]

// OSM, in the turned frame (0.1 m)
const OUTLINE: XY[] = [[-38.7, 36.2], [-38.5, 26.1], [-38.4, 22.6], [-37.9, -3.1], [-37.8, -7.1], [-37.6, -20.9], [-27.3, -20.6], [-27.1, -31.1], [-38.2, -31.4], [-38.0, -43.4], [-13.3, -42.7], [-13.3, -38.1], [21.2, -37.4], [32.2, -36.9], [32.1, -19.7], [39.7, -19.3], [39.6, -6.5], [39.6, -2.0], [39.3, 21.6], [39.3, 26.2], [39.2, 37.6], [19.2, 37.6], [-19.2, 36.7]]
const W40 = rect(-38.6, -20.7, -19.1, 36.5), E40 = rect(19.6, -19.8, 39.4, 37.6)
const W60 = rect(-35.5, -16.1, -19.1, 33.3), E60 = rect(19.6, -15.7, 36.2, 34.0)
const CORE: XY[] = [[-26.8, -3.4], [27.1, -3.1], [26.8, 3.3], [19.8, 3.3], [19.5, 17.1], [19.4, 21.0], [-19.2, 21.0], [-19.1, 17.1], [-19.1, 2.8], [-26.6, 2.6]]

const POD = 18.0, WING_LO = h(67.3), WING = h(84.9), TOWER = h(105.1), RIDGE = 101.0, CHIMNEY = 108.5
const CT_EAVE = 61.0, CT_TOP = 88.0

/** Ground over y = 0 along y (Mapterhorn: rises 1.7 m from Georgia to Robson). */
const ground = (y: number) => Math.max(0, Math.min(1.7, (37 - y) * 0.021))

function build() {
  const stone = new Part(), win = new Part(), copper = new Part(), roof = new Part(), lit = new Part()

  /** Window panels on the faces of a ring from z0 up: one broad panel per pair of real bays and per two storeys, stone piers and spandrels between. */
  const grid = (r: XY[], z0: number, z1: number, o: { bay?: number; storeys?: number; skip?: (a: XY, b: XY) => boolean } = {}) => {
    const bay = o.bay ?? 7.2, st = 4.1 * (o.storeys ?? 2)
    for (let i = 0; i < r.length; i++) {
      const a = r[i], b = r[(i + 1) % r.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
      if (L < 4 || o.skip?.(a, b)) continue
      const k = Math.max(1, Math.round((L - 2) / bay)), w = (L - 2) / k
      for (let z = z0; z + st * 0.6 <= z1; z += st)
        for (let q = 0; q < k; q++) panel(win, a, b, 1 + q * w + w * 0.24, 1 + (q + 1) * w - w * 0.24, z + 1.2, Math.min(z + st - 1.3, z1 - 1.4), 0.05)
    }
  }

  // ---- the podium over the whole block ------------------------------------------------
  const pod = ccw(OUTLINE)
  block(stone, roof, pod, 0, POD, 0.4)
  grid(pod, 2.0, POD)
  // the main entrance on Georgia, under the tower
  panel(lit, [19.2, 37.6], [-19.2, 36.7], 14.0, 24.4, ground(37), ground(37) + 5.0, 0.07)

  // ---- the wings: an outer step at 38 m, the main mass to 55.8 m -----------------------
  for (const [lo, hi] of [[W40, W60], [E40, E60]] as [XY[], XY[]][]) {
    block(stone, roof, ccw(lo), POD - 0.5, WING_LO, 0.4)
    block(stone, roof, ccw(hi), WING_LO - 0.5, WING, 0.5)
    grid(ccw(lo), POD + 0.6, WING_LO, { skip: (a, b) => Math.abs(a[0] - b[0]) < 0.5 && Math.abs(Math.abs(a[0]) - 19.3) < 0.6 })
    grid(ccw(hi), WING_LO + 0.4, WING, { skip: (a, b) => Math.abs(a[0] - b[0]) < 0.5 && Math.abs(Math.abs(a[0]) - 19.3) < 0.6 })
  }
  // the outer bays rising over the step (OSM 45-50)
  for (const r of [rect(-38.4, -3.0, -35.5, 22.6), rect(36.2, -2.0, 39.3, 21.6)]) {
    block(stone, roof, ccw(r), WING_LO - 0.5, WING_LO + 9.0, 0.3)
  }

  // ---- the tower, its great copper roof, the chimney and finials --------------------------
  const core = ccw(CORE)
  block(stone, roof, core, POD - 0.5, TOWER, 0.5)
  grid(core, WING + 0.6, TOWER)
  grid(core, POD + 0.6, WING, { skip: (a, b) => Math.abs(a[0] - b[0]) < 0.5 })
  // the corbelled band under the arched top storey
  {
    const o = inset(core, -0.5)
    walls(stone, o, TOWER - 9.0, TOWER - 7.8)
    cap(stone, o, TOWER - 7.8)
    cap(stone, o, TOWER - 9.0, false)
  }
  // The great roof comes down to the tower's walls (OSM draws it 1.4 m in; the photos show
  // its eave on the wall line), with a short ridge: a quarter of its width (dr, dp).
  const RX0 = -19.4, RX1 = 20.0, RY0 = -3.7, RY1 = 21.3, RC = (RX0 + RX1) / 2, RYC = (RY0 + RY1) / 2, HALF = 5.0
  hipRoof(copper, RX0, RY0, RX1, RY1, TOWER - 0.3, RIDGE, HALF)
  // the chimney stack and the finials on the ridge's ends
  block(stone, roof, rect(-2.2, 7.4, 1.8, 11.4), RIDGE - 6, CHIMNEY - 1.2, 0.2)
  block(stone, roof, rect(-2.6, 7.0, 2.2, 11.8), CHIMNEY - 1.2, CHIMNEY, 0.2)
  for (const x of [RC - HALF, RC + HALF]) lathe(copper, x, RYC, [[0.4, RIDGE - 0.2], [0.14, RIDGE + 6.0], [0, RIDGE + 6.1]], 6)
  // The stone wall dormers: tall gabled bays in the wall line rising two storeys into the roof
  // (three on each long face, dp, dr), and a row of small copper dormers above them.
  const slope = (RIDGE - TOWER) / (RYC - RY0) // rise per metre in from the long eaves
  const wallDormer = (x: number, n: 1 | -1, w = 2.2, top = TOWER + 7.5) => {
    const f = n > 0 ? RY1 : RY0, back = (top + 2.4 - TOWER) / slope + 0.5, b = f - n * back
    block(stone, null, ccw(rect(x - w, Math.min(f, b), x + w, Math.max(f, b))), TOWER - 1.0, top, 0)
    // its gable, stone, and a copper ridge back into the roof
    const A: V3 = [x - w, f, top], B: V3 = [x + w, f, top], C: V3 = [x, f, top + 2.4], Cb: V3 = [x, b, top + 2.4], Ab: V3 = [x - w, b, top], Bb: V3 = [x + w, b, top]
    if (n > 0) { stone.tri(B, A, C); copper.quad(A, Ab, Cb, C); copper.quad(Bb, B, C, Cb) }
    else { stone.tri(A, B, C); copper.quad(Ab, A, C, Cb); copper.quad(B, Bb, Cb, C) }
    const p0: XY = n > 0 ? [x + w, f] : [x - w, f], p1: XY = n > 0 ? [x - w, f] : [x + w, f]
    panel(win, p0, p1, 0.9, 2 * w - 0.9, TOWER + 0.6, top - 0.9, 0.05)
  }
  const dormer = (x: number, n: 1 | -1, z: number, w = 1.1) => {
    const d = 2.6, f = (n > 0 ? RY1 : RY0) - n * ((z - TOWER) / slope - 0.4), b = f - n * d
    block(copper, null, ccw(rect(x - w, Math.min(f, b), x + w, Math.max(f, b))), z - 2.2, z + 1.2, 0)
    const p0: XY = n > 0 ? [x + w, f] : [x - w, f], p1: XY = n > 0 ? [x - w, f] : [x + w, f]
    panel(win, p0, p1, 0.4, 2 * w - 0.4, z - 1.6, z + 0.6, 0.05)
    const C: V3 = [x, f, z + 2.6], Cb: V3 = [x, b, z + 2.6], A: V3 = [x - w - 0.2, f, z + 1.2], B: V3 = [x + w + 0.2, f, z + 1.2], Ab: V3 = [x - w - 0.2, b, z + 1.2], Bb: V3 = [x + w + 0.2, b, z + 1.2]
    if (n > 0) { copper.tri(B, A, C); copper.quad(A, Ab, Cb, C); copper.quad(Bb, B, C, Cb) }
    else { copper.tri(A, B, C); copper.quad(Ab, A, C, Cb); copper.quad(B, Bb, Cb, C) }
  }
  for (const n of [1, -1] as const) {
    for (const x of [RC - 10.5, RC, RC + 10.5]) wallDormer(x, n)
    for (const x of [RC - 5.2, RC + 5.2]) dormer(x, n, TOWER + 6.5)
    for (const x of [RC - 7.5, RC - 2.5, RC + 2.5, RC + 7.5]) dormer(x, n, TOWER + 13.5, 0.9)
  }

  // ---- the corner towers with their copper spires, and the turrets ---------------------------
  for (const [x0, x1, tx] of [[-29.4, -19.1, -31.2], [19.6, 29.6, 31.2]]) {
    block(stone, roof, ccw(rect(x0, 2.7, x1, 17.1)), WING - 0.5, CT_EAVE, 0.4)
    grid(ccw(rect(x0, 2.7, x1, 17.1)), WING + 0.8, CT_EAVE, { storeys: 1, bay: 4.8, skip: (a, b) => Math.abs(a[0] - b[0]) < 0.5 && Math.abs(Math.abs(a[0]) - 19.35) < 0.6 })
    hipRoof(copper, x0 - 0.3, 2.4, x1 + 0.3, 17.4, CT_EAVE, CT_TOP)
    lathe(copper, (x0 + x1) / 2, 9.9, [[0.25, CT_TOP - 0.3], [0.08, CT_TOP + 5.0], [0, CT_TOP + 5.1]], 6)
    // a round turret on the wing's outer face
    lathe(stone, tx, 9.9, [[1.8, WING - 0.5], [1.8, WING + 6.0]], 10)
    lathe(copper, tx, 9.9, [[2.1, WING + 6.0], [0.0, WING + 13.0]], 10)
  }

  const flood = (p: V3, n: V3) => (n[2] > 0.6 ? 0.1 : p[2] > WING ? 0.6 : 0.3)
  return [
    { part: stone, material: { ...finish('hv-stone', 0xdcd7cc), floodlight: flood } as MaterialSpec },
    { part: win, material: PALETTE.window as MaterialSpec },
    { part: copper, material: { ...finish('hv-copper', 0x8dbdb0), floodlight: (_p: V3, n: V3) => (n[2] > 0.9 ? 0 : 0.45) } as MaterialSpec },
    { part: roof, material: PALETTE.roof as MaterialSpec },
    { part: lit, material: PALETTE.entrance as MaterialSpec },
  ]
}

if (import.meta.main) {
  const parts = build().filter((x) => x.part.triangles > 0)
  const tris = parts.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb('Fairmont Hotel Vancouver', parts, { frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: [ANCHOR.lat, ANCHOR.lng], bearing: BEARING })
  if (tris > 6500 || glb.length > 250_000) throw new Error(`budget: ${tris} triangles / ${glb.length} bytes`)
  const out = new URL('../models/van-hotel-vancouver.glb', import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${tris} triangles, ${glb.length} bytes`)
}
