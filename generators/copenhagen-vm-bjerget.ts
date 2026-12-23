/**
 * VM Bjerget (The Mountain, Mountain Dwellings), Ørestad, Copenhagen —
 * procedural, CC0-1.0, no textures. Writes the low and the detail model.
 * bun generators/copenhagen-vm-bjerget.ts
 *
 * PLOT/BIG and JDS's block of 2008: eleven rows of timber-clad courtyard
 * houses step down a hill of parking decks from the north-west corner. White
 * aluminium closes their ends on the streets, over coloured soffits, and a
 * screen of perforated aluminium round the car park carries a picture of a
 * mountain range.
 *
 * Map frame: x = east, y = north, z up, metres, bearing 0. Anchor 12.582931,
 * 55.635087, the outline's centroid. The rows run 33 degrees north of east:
 * the tables give s along a row and q downhill from the north-west corner.
 *
 * Evidence
 * - OSM way/29704602: the outline, with the steps of the lowest houses.
 * - Published (secondary): 80 homes over 480 parking spaces, 10-11 storeys,
 *   finished 2008. No height in metres was found.
 * - Photos, all Wikimedia Commons, all EVIDENCE:
 *   - 準建築人手札網站 Forgemind ArchiMedia from Taichung, Taiwan, Taiwan, "VM Houses - Mountain Dwellings", CC BY 2.0 — the whole roof from the east, unfinished.
 *     https://commons.wikimedia.org/wiki/File:VM_Houses_-_Mountain_Dwellings.jpg
 *   - Orf3us, "VM Bjerget", Public domain — from the north-west, from above.
 *     https://commons.wikimedia.org/wiki/File:VM_Bjerget.JPG
 *   - Andreas Wolf 01, "VM Bjerget 2023", CC BY-SA 4.0 — the north front.
 *     https://commons.wikimedia.org/wiki/File:VM_Bjerget_2023.jpg
 *   - Kamalpassi2102, "The Mountain Housing", CC BY-SA 3.0 — the north front and the mountain.
 *     https://commons.wikimedia.org/wiki/File:The_Mountain_Housing.jpg
 *   - Fred Romero from Paris, France, "København - Bjerget (30911238221)", CC BY 2.0 — the corner of the west and south fronts.
 *     https://commons.wikimedia.org/wiki/File:K%C3%B8benhavn_-_Bjerget_(30911238221).jpg
 *   - News Oresund, "Mountain Dwellings 20100810 0148F (8369570421)", CC BY 2.0 — the north-east corner.
 *     https://commons.wikimedia.org/wiki/File:Mountain_Dwellings_20100810_0148F_(8369570421).jpg
 *   - Michał Derela, "Orestad 104114876", CC BY-SA 4.0 — the south front and roofs from the VM Houses.
 *     https://commons.wikimedia.org/wiki/File:Orestad_104114876.jpg
 *   - SEIER+SEIER, "Bjarke ingels group, BIG JDS PLOT, mountain dwellings, copenhagen 2005-2008", CC BY 2.0 — at dusk: soffits and car park lit.
 *     https://commons.wikimedia.org/wiki/File:Bjarke_ingels_group,_BIG_JDS_PLOT,_mountain_dwellings,_copenhagen_2005-2008.jpg
 *   - cjreddaway, "110915 BIG Mountain Dwellings 02 (7146279855)", CC BY 2.0 — the plaza front, south.
 *     https://commons.wikimedia.org/wiki/File:110915_BIG_Mountain_Dwellings_02_(7146279855).jpg
 *   - Giorgio Galeotti, "Mountain Dwellings - Ørestad, Copenhagen, Denmark - August 16, 2021 01", CC BY 4.0 — the west and south fronts.
 *     https://commons.wikimedia.org/wiki/File:Mountain_Dwellings_-_%C3%98restad,_Copenhagen,_Denmark_-_August_16,_2021_01.jpg
 *   - News Oresund, "Mountain Dwellings 20100810 0152F (8370639180)", CC BY 2.0 — timber houses, east side.
 *     https://commons.wikimedia.org/wiki/File:Mountain_Dwellings_20100810_0152F_(8370639180).jpg
 *   - Fred Romero from Paris, France, "København - Bjerget (30911241311)", CC BY 2.0 — the foot of the slope, south-east.
 *     https://commons.wikimedia.org/wiki/File:K%C3%B8benhavn_-_Bjerget_(30911241311).jpg
 *   - Susanne Nilsson, "Mountain Dwellings - the slope", CC BY-SA 2.0 — the slope.
 *     https://commons.wikimedia.org/wiki/File:Mountain_Dwellings_-_the_slope.jpg
 *   - Susanne Nilsson, "Mountain Dwellings - mountain decoration", CC BY-SA 2.0 — the mountain picture.
 *     https://commons.wikimedia.org/wiki/File:Mountain_Dwellings_-_mountain_decoration.jpg
 *
 * Measured, by fitting seven of the photos' cameras together to the OSM
 * corners and one equal storey step (1-9 px for most points; the dusk photo
 * up to 25): the top at 33.35 m, a storey of 2.88 m, every row's back line
 * and houses (from the aerial, laid flat on each roof's level), the steps,
 * undersides, windows and doors of the white fronts, and the top of the
 * screen, one plane sloping with the hill. Good to about 0.5 m, 1 m on the
 * plaza front, which was read by eye.
 *
 * Estimated: terrace levels (0.9 m under the planters), the depth of the
 * balconies, the insides of the car park (one deck, two plain cores) and
 * the columns' spacing.
 *
 * Simplified: the picture is a snow line and loose dark slivers in one grey,
 * not the real range, and the screen is solid. The real soffits run through
 * blue, purple, magenta, red, orange, yellow and green from top to bottom;
 * six materials allow one, so they are red, with the topmost in the dark
 * blue of the windows. Doors are red too, where some are orange, yellow or
 * green. Planting is a green rim with tufts. The house numbers, shop and
 * car park signs, deck boards, parasols and the hedge bank before the lowest
 * houses are left out. The low model leaves out glazing bars, rails,
 * tufts, roof decks, joints and the stair.
 *
 * The east front's lower wall ends at its yellow door, with nothing under the
 * storey beyond (photo from the south-east, "VM Bjerget Ansicht von Südost").
 *
 * In doubt: the east front's lowest windows and the inner side of the plaza
 * front, seen in few photos.
 *
 * One building: the VM Houses to the south (way/48798768 and others) and
 * Ørestad Streethal to the north (way/539224580) stand apart.
 *
 * Ground: nearly flat, about 1 m lower along the east front, so the walls run
 * FOOT = 1.2 m below the street and the east door stands lower. Elevation 0.
 *
 * Night: windows, shops and the topmost soffit glow; the red soffits and
 * balconies are lit, as in the dusk photo.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, Wall, face, ship, up } from './copenhagen-rosenborg'

/** The walls run this far below the street, to the lower path along the east front. */
const FOOT = 1.2
/** The outline's centroid, metres east and north of 12.583, 55.635. */
const CX = -4.368, CY = 9.731
const at0 = (x: number, y: number): XY => [x - CX, y - CY]

/** The outline's corners (OSM), anticlockwise from the north-west one. */
const NW = at0(-38.4, 55.6), SW = at0(-53.2, -10.7), S1 = at0(-43.2, -19.2), SC = at0(-27.1, -33), K = at0(5.7, -23.7)
const K2 = at0(16.2, -32.6), SE = at0(36.3, -19.9), NE = at0(45.8, 37.1)

/** The rows of houses run 33 degrees north of east: s along a row, q downhill, from the north-west corner. */
const A = (33 * Math.PI) / 180, SX: XY = [Math.cos(A), Math.sin(A)], QX: XY = [Math.sin(A), -Math.cos(A)]
const P = (s: number, q: number): XY => [NW[0] + s * SX[0] + q * QX[0], NW[1] + s * SX[1] + q * QX[1]]
const sq = (p: XY): XY => { const x = p[0] - NW[0], y = p[1] - NW[1]; return [x * SX[0] + y * SX[1], x * QX[0] + y * QX[1]] }

/** Each row's roof is a storey below the one uphill. */
const T0 = 33.35, STEP = 2.88, T = (r: number) => T0 - STEP * r
/** The terrace of row r, with the planters of the next row standing a little over it. */
const FL = (r: number) => (r < 10 ? T(r + 1) - 0.9 : 0)
/** Uphill edge of each row, and the fronts of its houses. */
const BACK = [0, 18.6, 28, 37.4, 46.8, 56.2, 65.4, 74.8, 84.3, 93.9, 103.7, 113]
const FRONT = [15.3, 26.4, 35.8, 45.3, 54.7, 64.1, 72.4, 81.7, 91.3, 100.7, 109.7]
/** The west ends of the houses in each row, every ten metres. */
const HOUSES = [[], [-10.4, -0.3], [-14.5, -4.5, 5.5, 15.3], [-28.4, -18.5, -8.5, 1.5, 11.5, 21.5], [-31, -21, -11, -1, 9, 19, 29],
  [-43.2, -34, -24.4, -14.4, -4.4, 5.6, 15.7, 25.8, 35.7, 45.8], [-37.3, -27, -17, -7, 3, 13.3, 23.3, 33.2, 43.3], [-29.7, -19.7, -9.7, 0.3, 10.3, 20.4, 30.4],
  [-13.4, -3.4, 6.6, 16.6, 26.8], [-5.4, 4.6, 14.7], [0.6, 10.5]]
/** The end houses turn to meet the west and north fronts: inner edge, outer end of the straight front, distance down the front. */
const WEST: Record<number, [number, number, number]> = { 1: [-16, -21.2, 33.2], 2: [-19.8, -24.5, 42.4], 3: [-33.3, -38.5, 58.8], 4: [-36, -42, 67.93] }
const NORTH: Record<number, [number, number, number]> = { 1: [9.7, 14.6, 29.5], 2: [25.5, 30.2, 46.9], 3: [31.5, 36.4, 57.7], 4: [38.8, 43.6, 69.2], 5: [45.8, 51.2, 81.4] }
const DEEP = 2.1, WIDE = 4.8, FASCIA = 1.55
/** The aluminium parapet stands this far over the planted roofs, so the two never share a plane. */
const RIM = 0.1

/** A front: roof line and underside in spans (to u, z), its recessed balconies, windows (u0, u1, z0, z1) and coloured doors. */
type Front = { a: XY; b: XY; top: XY[]; bot: XY[]; bay?: [number, number, number, number, boolean?][]; win: number[][]; door?: number[][] }
const N: Front = {
  a: NE, b: NW, top: [[17.2, T(0)], [29.5, T(1)], [46.9, T(2)], [57.7, T(3)], [69.2, T(4)], [81.4, T(5)], [86.3, T(6)]],
  bot: [[26.5, 25.7], [39.7, 22.8], [52.8, 19.9], [65.8, 17], [78.6, 14.1], [86.3, 11.2]],
  bay: [[12.8, 26.5, 22.8, 25.7, true], [26.5, 39.7, 19.9, 22.8, true], [39.7, 52.8, 17, 19.9, true], [52.8, 65.8, 14.1, 17, true], [65.8, 78.6, 11.2, 14.1, true]],
  win: [[0.2, 3.4, 29.7, 31.8], [4.4, 7.8, 29.7, 31.8], [9.3, 13.5, 29.7, 31.8], [0.2, 4, 26.5, 28.7], [5.9, 11.3, 26.5, 28.7], [20.3, 23.6, 26.7, 28.8], [26.3, 28, 26.7, 28.8],
    [33.4, 40.6, 23.6, 25.9], [43.6, 45.3, 23.6, 25.9], [46.6, 51.8, 20.8, 23], [54.2, 55.8, 20.8, 23], [59.4, 62.8, 17.9, 20], [65.7, 67.4, 17.9, 20.1], [72.3, 75.4, 15, 17.1], [77.8, 79.4, 15, 17.1]],
  door: [[13.3, 15.3, 26.6, 28.7], [26.6, 28.4, 23.6, 25.6], [39.9, 41.7, 20.7, 22.7], [53, 54.8, 17.8, 19.8], [66, 67.8, 14.9, 16.9], [78.8, 80.6, 12, 14]],
}
const W: Front = {
  a: NW, b: SW, top: [[17.2, T(0)], [33.2, T(1)], [42.4, T(2)], [58.8, T(3)], [67.93, T(4)]],
  bot: [[21, 25.7], [34.4, 22.7], [48, 19.8], [60.3, 16.8], [67.93, 14]],
  bay: [[12.5, 21, 22.7, 25.6], [25.5, 34.4, 19.8, 22.7], [38.8, 48, 16.8, 19.8], [52.1, 60.3, 14, 16.8]],
  win: [[0.2, 4.1, 29.6, 31.8], [6.7, 10.1, 29.6, 31.8], [12.2, 15.6, 29.6, 31.8], [0.2, 3.2, 26.5, 28.7], [3.9, 6.5, 26.5, 28.7], [8.2, 10.8, 26.5, 28.7], [20, 27.1, 26.5, 28.8], [29.6, 31.1, 26.6, 28.8],
    [21, 25.6, 23.4, 25.6], [32.8, 39.8, 23.4, 25.8], [34.6, 39.4, 20.5, 22.7], [46.4, 53.3, 20.5, 22.9], [55.7, 57.3, 20.6, 22.9], [48.2, 52, 17.5, 19.8], [58.4, 65.2, 17.6, 20], [60.5, 65, 14.7, 16.9]],
  door: [[13, 14.9, 26.5, 28.8], [26.4, 28.3, 23.5, 25.6], [39.7, 41.5, 20.5, 22.7], [52.3, 54, 17.5, 19.7], [65.4, 67.2, 14.7, 16.9]],
}
const S: Front = {
  a: SW, b: SC, top: [[16.5, 18.8], [21, 15.4], [34.4, 11.9]],
  bot: [[4.3, 14], [9.9, 11.5], [14.2, 10.8], [19.4, 7.7], [23.4, 7.3], [34.4, 4.2]],
  bay: [[0.2, 4.3, 11.5, 14], [9.9, 14.2, 7.7, 10.8], [19.4, 23.4, 4.2, 7.3]],
  win: [[3.9, 10.7, 14.5, 17], [4.5, 8, 11.9, 13.8], [13, 18.2, 11, 13.3], [14.4, 17.8, 8, 10], [23.5, 29.5, 7.7, 9.8], [23.6, 27.2, 4.7, 6.6], [31.7, 34.2, 4.7, 6.8]],
  door: [[8.2, 9.8, 11.7, 13.9], [18, 19.3, 7.9, 10], [27.4, 28.7, 4.5, 6.7]],
}
const S2: Front = {
  a: SC, b: K, top: [[3, 11.9], [21.7, 9], [27.1, 6.9], [31.7, 10.3], [34.1, 6.6]],
  bot: [[17.3, 3.9], [34.1, 2.2]],
  win: [[0.2, 2.6, 8.4, 10.6], [4.1, 10.5, 4.8, 6.9], [16.8, 21, 4.6, 7], [26.6, 28.9, 2.9, 5], [27.3, 31.2, 6.8, 9.3], [32.3, 34, 2.9, 5]],
  bay: [[11.2, 16.8, 4.5, 6.9], [18.3, 26.4, 2.9, 5.1, true]],
}
const E: Front = {
  a: SE, b: NE, top: [[9, T(6)], [28.4, T(7)], [33.4, T(8)], [53.5, 6.7], [57.8, 4.2]],
  bot: [[6, 11.2], [17.5, 8.2], [30.1, 5.1], [43, 2], [57.8, -9]],
  bay: [[0.8, 6.8, 11.7, 14.5]],
  win: [[10.8, 16.4, 8.7, 11], [4.9, 7.2, 8.8, 11], [18.9, 25.5, 5.7, 8], [26.5, 30, 5.7, 7.6], [32.5, 36.5, 2.6, 4.9], [36.9, 39.7, 2.6, 4.9], [43.1, 49.5, 2.6, 4.9], [45, 52, 0.2, 2.2]],
  door: [[17.6, 19.6, 5.6, 7.9], [30.3, 32.2, 2.7, 4.9], [43.2, 44.4, -0.95, 1.35]],
}

/** The perforated screen's top is one inclined plane, falling with the hill. */
const SCREEN = (q: number) => 25.2 - 0.313 * q
/** Undersides of the lowest floors, from q down to the next step, for the western and the eastern half. */
const HI: XY[] = [[-1, 25.7], [10.6, 22.75], [20, 19.85], [29.4, 16.9], [38.8, 14], [48.2, 11.2]]
const SOFFIT: XY[][] = [[...HI, [57.2, 7.7], [66.4, 4.2], [86, 2.2]], [...HI, [65.8, 8.2], [74.5, 5.1], [84, 2]]]
const MID = 6
const soffitAt = ([x, q]: XY) => [...SOFFIT[x < MID ? 0 : 1]].reverse().find((v) => q >= v[0])![1]

function clip(pts: XY[], f: (p: XY) => number): XY[] {
  const out: XY[] = []
  pts.forEach((a, i) => {
    const b = pts[(i + 1) % pts.length], fa = f(a), fb = f(b)
    if (fa >= 0) out.push(a)
    if (fa * fb < 0) { const t = fa / (fa - fb); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]) }
  })
  return out
}
const lerpP = (a: XY, b: XY, t: number): XY => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
/** The plan in (s, q), split at the southern notch so each piece is convex. */
const HALF: XY = lerpP(sq(NE), sq(SE), (sq(K)[1] - sq(NE)[1]) / (sq(SE)[1] - sq(NE)[1]))
const PIECES: XY[][] = [[NW, SW, S1, SC, K].map(sq).concat([HALF, sq(NE)]), [sq(K), sq(K2), sq(SE), HALF]]
/** A convex shape in (s, q) cut to the plan. */
const inPlan = (pts: XY[]): XY[][] => PIECES.map((pc) => {
  let r = pts
  pc.forEach((a, i) => { const b = pc[(i + 1) % pc.length]; if (r.length) r = clip(r, (p) => (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]) < 0 ? ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])) * TURN : ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])) * TURN) })
  return r
}).filter((r) => r.length > 2)
const TURN = (() => { const p = PIECES[0]; let s = 0; p.forEach((a, i) => { const b = p[(i + 1) % p.length]; s += a[0] * b[1] - b[0] * a[1] }); return Math.sign(s) })()
/** The part of a line in (s, q) inside the plan. */
const lineIn = (a: XY, b: XY): [XY, XY][] => PIECES.map((pc) => {
  let t0 = 0, t1 = 1
  pc.forEach((c, i) => {
    const d = pc[(i + 1) % pc.length], f = (p: XY) => ((d[0] - c[0]) * (p[1] - c[1]) - (d[1] - c[1]) * (p[0] - c[0])) * TURN, fa = f(a), fb = f(b)
    if (fa < 0 && fb < 0) t1 = -1
    else if (fa < 0) t0 = Math.max(t0, fa / (fa - fb)); else if (fb < 0) t1 = Math.min(t1, fa / (fa - fb))
  })
  return [t0, t1]
}).filter(([t0, t1]) => t1 - t0 > 1e-3).map(([t0, t1]) => [lerpP(a, b, t0), lerpP(a, b, t1)])

function build(detail: boolean) {
  const alu = new Part(), wood = new Part(), win = new Part(), green = new Part(), grey = new Part(), red = new Part()
  const flat = (p: Part, pts: XY[], z: number | ((q: XY) => number), dir: 1 | -1 = 1) => {
    for (const r of inPlan(pts)) face(p, r.map((q) => [...P(q[0], q[1]), typeof z === 'number' ? z : z(q)] as V3), [0, 0, dir])
  }
  const band = (q0: number, q1: number): XY[] => [[-60, q0], [70, q0], [70, q1], [-60, q1]]
  /** A wall between two points in (s, q), facing right of its direction, cut to the plan. */
  const wall = (p: Part, a: XY, b: XY, z0: number, z1: number, cut = true, d = 0) => {
    if (z1 - z0 < 0.02) return
    for (const [c, e] of cut ? lineIn(a, b) : [[a, b]] as [XY, XY][]) new Wall(P(...c), P(...e)).rect(p, 0, new Wall(P(...c), P(...e)).L, z0, z1, d)
  }
  const pane = (w: Wall, u0: number, u1: number, z0: number, z1: number, d = 0.06, m = win) => {
    w.rect(m, u0, u1, z0, z1, d)
    if (!detail) return
    const k = Math.max(1, Math.round((u1 - u0) / 1.9))
    for (let i = 0; i <= k; i++) { const u = u0 + ((u1 - u0) * i) / k; w.rect(alu, Math.max(u0, u - 0.06), Math.min(u1, u + 0.06), z0, z1, d + 0.03) }
    w.rect(alu, u0, u1, z0 - 0.07, z0 + 0.05, d + 0.03); w.rect(alu, u0, u1, z1 - 0.05, z1 + 0.07, d + 0.03)
  }

  // ------------------------------------------------------------ terraces and houses
  for (let r = 0; r <= 9; r++) flat(wood, band(r ? BACK[r] : 0, BACK[r + 1]), FL(r))
  /** Timber over glass, along one side of a house. */
  const side = (a: XY, b: XY, r: number, glass: number, cut = true) => {
    const t = T(r), f = FL(r), g = t - FASCIA
    wall(wood, a, b, glass ? g : f - (r === 10 ? FOOT : 0), t, cut)
    if (!glass) return
    for (const [c, e] of cut ? lineIn(a, b) : [[a, b]] as [XY, XY][]) {
      const w = new Wall(P(...c), P(...e)), u1 = w.L * glass
      const lo = r === 10 ? f + 0.9 : f
      if (r === 10) w.rect(alu, 0, w.L, -FOOT, lo)
      w.rect(win, 0, u1, lo, g, -0.12)
      if (u1 < w.L - 0.05) w.rect(wood, u1, w.L, lo, g)
      for (const [u, k] of [[0, 1], [u1, -1]]) face(wood, [w.at(u, lo), w.at(u, g), w.at(u, g, -0.12), w.at(u, lo, -0.12)], [w.t[0] * k, w.t[1] * k, 0])
      if (detail) {
        const k = Math.max(1, Math.round(u1 / 1.6))
        for (let i = 0; i <= k; i++) { const u = (u1 * i) / k; w.rect(alu, Math.max(0, u - 0.06), Math.min(w.L, u + 0.06), lo, g, -0.06) }
        face(wood, [w.at(0, g, 0), w.at(u1, g, 0), w.at(u1, g, -0.12), w.at(0, g, -0.12)], [0, 0, -1])
      }
    }
  }
  /** Planting with a front, a back and edges. */
  const clump = (w: Wall, pts: XY[], d0: number, d1: number) => { w.solid(green, pts, d0, d1); face(green, pts.map(([u, z]) => w.at(u, z, d0)), [-w.n[0], -w.n[1], 0]) }
  /** A roof with its planters. */
  const roof = (pts: XY[], z: number, cut = true) => { if (cut) flat(green, pts, z); else face(green, pts.map((x) => [...P(...x), z] as V3), [0, 0, 1]) }
  for (let r = 1; r <= 10; r++) {
    const t = T(r), b = BACK[r], f = FRONT[r], cut = r < 10
    const list = HOUSES[r].map((a) => [a, a + WIDE] as XY)
    const w = WEST[r], n = NORTH[r]
    for (const [a, e] of list) {
      if (r === 5 && n && a === n[0]) continue
      side([a, f], [e, f], r, 1, cut); side([e, f], [e, b + DEEP], r, 0, cut); side([a, b + DEEP], [a, f], r, 0, cut)
      if (detail && cut) {
        // Glass wraps the west corner of each house.
        for (const [c, d] of lineIn([a, f - 2.6], [a, f])) { const v = new Wall(P(...c), P(...d)); if (v.L > 1) v.rect(win, 0, v.L, FL(r), t - FASCIA, 0.04) }
      }
      roof([[a, b], [e, b], [e, f], [a, f]], t, cut)
      if (detail) {
        const q: XY[] = [[a + 1.4, b + 1.4], [e - 1.4, b + 1.4], [e - 1.4, f - 1.8], [a + 1.4, f - 1.8]]
        if (cut) flat(wood, q, t + 0.06); else face(wood, q.map((x) => [...P(...x), t + 0.06] as V3), [0, 0, 1])
        // Plants hanging over the rim, unevenly, down the front and the two sides.
        for (const [c, d, n] of [[[a, f], [e, f], 3], [[e, f], [e, b + DEEP], 3], [[a, b + DEEP], [a, f], 2]] as [XY, XY, number][]) for (const [g, h] of cut ? lineIn(c, d) : [[c, d]] as [XY, XY][]) {
          const v = new Wall(P(...g), P(...h)); if (v.L < 3) continue
          for (let i = 0; i < n; i++) {
            const k = Math.abs(Math.round(a * 13 + r * 7 + i * 5 + n)) % 7, u = v.L * ((i + 0.12 + k * 0.05) / n), l = (v.L / n) * (0.35 + 0.05 * k), m = 0.25 + k * 0.09
            clump(v, [[u, t - 0.1], [u + l * 0.35, t - m], [u + l * 0.6, t - m * 0.6], [u + l, t - 0.12], [u + l * 0.8, t + 0.22], [u + l * 0.2, t + 0.16]], -0.12, 0.07)
          }
        }
      }
    }
    // The back bar joins the houses of a row.
    const ends = [...list, ...(w ? [[w[1], w[0]] as XY] : []), ...(n ? [[n[0], n[1]] as XY] : [])].sort((x, y) => x[0] - y[0])
    const gaps: XY[] = []
    for (let i = 0; i + 1 < ends.length; i++) if (ends[i + 1][0] - ends[i][1] > 0.3) gaps.push([ends[i][1], ends[i + 1][0]])
    if (r === 10) gaps.push([15.3, 21.5])
    else {
      if (!w) gaps.unshift([-60, ends[0][0]])
      if (!n) gaps.push([ends[ends.length - 1][1], 70])
    }
    for (const [g0, g1] of gaps) {
      side([g0, b + DEEP], [g1, b + DEEP], r, 0.6, cut)
      const q: XY[] = [[g0, b], [g1, b], [g1, b + DEEP], [g0, b + DEEP]]
      if (cut) { flat(wood, q, t); if (detail) flat(green, [[g0, b + DEEP - 0.7], [g1, b + DEEP - 0.7], [g1, b + DEEP], [g0, b + DEEP]], t + 0.06) }
      else { face(wood, q.map((x) => [...P(...x), t] as V3), [0, 0, 1]); if (g0 > 12) wall(wood, [g1, b + DEEP], [g1, b], -FOOT, t, false) }
    }
    if (!cut) wall(wood, [0.6, b], [0.6, b + DEEP], -FOOT, t, false)
    // Uphill, its planters stand over the terrace behind.
    if (cut) wall(wood, [70, b], [-60, b], FL(r - 1), t); else wall(wood, [21.5, b], [0.6, b], FL(9), t, false)
    // The end houses, turned to the fronts.
    const ww = new Wall(NW, SW), wn = new Wall(NW, NE)
    const turned = (inner: number, outer: number, u: number, fw: Wall, s: 1 | -1) => {
      const h = fw.at(u - 0.06, 0), // just behind the parapet's end
        c = sq([h[0], h[1]])
      const back = lineIn([s < 0 ? -90 : inner, b], [s < 0 ? inner : 90, b])[0], far = s < 0 ? back[0] : back[1]
      const poly: XY[] = [[inner, b], far, c, [outer, f], [inner, f]]
      face(green, poly.map((x) => [...P(...x), t] as V3), [0, 0, 1])
      if (detail) { const m: XY = [poly.reduce((v, x) => v + x[0], 0) / 5, poly.reduce((v, x) => v + x[1], 0) / 5]; face(wood, poly.map((x) => [...P(...lerpP(x, m, 0.35)), t + 0.06] as V3), [0, 0, 1]) }
      if (s < 0) { side(c, [outer, f], r, 1, false); side([outer, f], [inner, f], r, 1, false); side([inner, f], [inner, b + DEEP], r, 0, false) }
      else { side([inner, b + DEEP], [inner, f], r, 0, false); side([inner, f], [outer, f], r, 1, false); side([outer, f], c, r, 1, false) }
    }
    if (w) turned(w[0], w[1], w[2], ww, -1)
    if (n) turned(n[0], n[1], n[2], wn, 1)
  }
  { // the top of the hill: two storeys at the north-west corner
    const wn = new Wall(NW, NE).at(17.14, 0), ww = new Wall(NW, SW).at(17.14, 0), c = sq([wn[0], wn[1]]), d = sq([ww[0], ww[1]])
    const pts: XY[] = [[0, 0], d, [-9, FRONT[0]], [5.5, FRONT[0]], c]
    face(grey, pts.map((x) => [...P(...x), T0] as V3), [0, 0, 1])
    for (const [a, b] of [[d, [-9, FRONT[0]]], [[-9, FRONT[0]], [-3.3, FRONT[0]]], [[-3.3, FRONT[0]], [1, FRONT[0]]], [[1, FRONT[0]], [5.5, FRONT[0]]], [[5.5, FRONT[0]], c]] as [XY, XY][]) {
      side(a, b, 0, 1, false)
      const w = new Wall(P(...a), P(...b)); w.rect(wood, 0, w.L, T0 - 3.4, T0 - 2.6, 0.03)
    }
    const box = [[-3, 6.6], [1, 6.6], [1, 3.6], [-3, 3.6]].map(([s, q]) => P(s, q)); grey.loft([up(box, T0 - 0.2), up(box, T0 + 1)]); grey.cap(up(box, T0 + 1), true)
  }

  // ------------------------------------------------------------ the aluminium fronts
  const stepAt = (l: XY[], u: number) => (l.find((x) => u < x[0]) ?? l[l.length - 1])[1]
  /** Where a house or its terrace stands higher than the wall before it, its timber side shows over the parapet. */
  function skirt(w: Wall, U: (u: number) => number, top: (u: number) => number, ends: Record<number, [number, number, number]>) {
    const L = w.L, high = (u: number) => {
      const v = w.at(U(u), 0, -0.03), [x, q] = sq([v[0], v[1]])
      let r = 0; while (r < 9 && q > BACK[r + 1]) r++
      if (!r) return 0
      const own = HOUSES[r].some((a) => x > a && x < a + WIDE && !(NORTH[r] && a === NORTH[r][0]))
      return q < BACK[r] + DEEP || (q < FRONT[r] && own) || (ends[r] && u < ends[r][2]) ? T(r) : FL(r)
    }
    const key = (x: number) => `${high(x)}/${top(x)}`
    let a = 0
    for (let u = 0.1; u <= L + 0.09; u += 0.1) {
      if (u < L - 0.05 && key(u + 0.05) === key(a + 0.05)) continue
      const z = high(a + 0.05), t = top(a + 0.05), e = Math.min(u, L)
      if (z > t + 0.03) {
        const h = z + 0.14, x0 = Math.max(0, a - 0.05), x1 = Math.min(L, e + 0.05) // a rim just over the planted roof behind, its ends clear of the parapet's
        w.rect(wood, Math.min(U(x0), U(x1)), Math.max(U(x0), U(x1)), t, h, -0.06)
        for (const c of [x0, x1]) for (const k of [1, -1]) face(wood, [w.at(U(c), t - 0.4, -0.06), w.at(U(c), h, -0.06), w.at(U(c), h, -0.6), w.at(U(c), t - 0.4, -0.6)], [w.t[0] * k, w.t[1] * k, 0])
        face(wood, [w.at(U(x0), t - 0.4, -0.6), w.at(U(x1), t - 0.4, -0.6), w.at(U(x1), h, -0.6), w.at(U(x0), h, -0.6)], [-w.n[0], -w.n[1], 0])
        face(wood, [w.at(U(x0), h, -0.06), w.at(U(x1), h, -0.06), w.at(U(x1), h, -0.6), w.at(U(x0), h, -0.6)], [0, 0, 1])
      }
      a = u
    }
  }
  function front(fr: Front, rev = false) {
    const w = new Wall(fr.a, fr.b), L = w.L, U = (u: number) => (rev ? L - u : u)
    const R = (p: Part, u0: number, u1: number, z0: number, z1: number, d = 0) => w.rect(p, Math.min(U(u0), U(u1)), Math.max(U(u0), U(u1)), z0, z1, d)
    const cuts = [0, ...fr.top.map((x) => x[0]), ...fr.bot.map((x) => x[0]), L].filter((x) => x <= L + 0.01).map((x) => Math.min(x, L)).sort((a, b) => a - b)
    for (let i = 0; i + 1 < cuts.length; i++) {
      const u0 = cuts[i], u1 = cuts[i + 1]; if (u1 - u0 < 0.05) continue
      const m = (u0 + u1) / 2, t = stepAt(fr.top, m) + RIM, b = Math.max(-FOOT, stepAt(fr.bot, m))
      R(alu, u0, u1, b, t)
      // The parapet from behind, and its top.
      const lo = Math.max(b, t - 4.2)
      face(alu, [w.at(U(u0), lo, -0.2), w.at(U(u1), lo, -0.2), w.at(U(u1), t, -0.2), w.at(U(u0), t, -0.2)], [-w.n[0], -w.n[1], 0])
      face(alu, [w.at(U(u0), t, 0), w.at(U(u1), t, 0), w.at(U(u1), t, -0.2), w.at(U(u0), t, -0.2)], [0, 0, 1])
      if (detail && u1 - u0 > 1) { const g0 = U(u0 + 0.5), g1 = U(Math.min(u1 - 0.3, u0 + 0.5 + (u1 - u0) * 0.55)), a = Math.min(g0, g1), e = Math.max(g0, g1); clump(w, [[a, t - 0.1], [e, t - 0.1], [e, t + 0.1], [a, t + 0.1]], -0.26, 0.06) }
    }
    const cheek = (p: Part, u: number, z0: number, z1: number, d: number) => { for (const s of [1, -1]) face(p, [w.at(U(u), z0), w.at(U(u), z1), w.at(U(u), z1, -d), w.at(U(u), z0, -d)], [w.t[0] * s, w.t[1] * s, 0]) }
    skirt(w, U, (u) => stepAt(fr.top, u), fr === N ? NORTH : fr === W ? WEST : {})
    // Cheeks where the front drops a storey.
    for (const l of [fr.bot]) for (let i = 0; i + 1 < l.length; i++) { const [a, b] = [l[i][1], Math.max(-FOOT, l[i + 1][1])]; cheek(alu, l[i][0], Math.min(a, b), Math.max(a, b), 1.7) }
    for (let i = 0; i + 1 < fr.top.length; i++) { const [a, b] = [fr.top[i][1], fr.top[i + 1][1]]; cheek(alu, fr.top[i][0], Math.min(a, b) - 0.3, Math.max(a, b) + RIM, 0.2) }
    { // Where the floor behind lies lower or higher than the front's edge, close the gap.
      const qs = (u: number): XY => { const v = w.at(U(u), 0, -0.3); return sq([v[0], v[1]]) }
      let a = 0
      for (let u = 0.25; u <= L + 0.01; u += 0.25) {
        const bayAt = (x: number) => (fr.bay ?? []).find((v) => x > v[0] && x < v[1])
        const key = (x: number) => `${stepAt(fr.bot, x)}/${soffitAt(qs(x))}/${bayAt(x)?.[2]}`
        if (u < L - 0.13 && key(u + 0.12) === key(a + 0.12)) continue
        const m = a + 0.12, v = bayAt(m), b = Math.max(-FOOT, Math.min(stepAt(fr.bot, m), v ? v[2] : 99)), z = soffitAt(qs(m)), e = Math.min(u, L)
        if (z < b - 0.02) R(z > 22 ? win : red, a, e, z, b, -0.06)
        else if (z > b + 0.02 && !v) face(alu, [w.at(U(a), b, -0.06), w.at(U(e), b, -0.06), w.at(U(e), z, -0.06), w.at(U(a), z, -0.06)], [-w.n[0], -w.n[1], 0])
        a = u
      }
    }
    for (const [u0, u1, z0, z1, tinted] of fr.bay ?? []) {
      // A recessed balcony over its slab edge.
      const D = 1.7, sill = z0 + 0.5, cutIn = fr.bot.some(([u], i) => u > u0 && (i ? fr.bot[i - 1][0] : 0) < u1 && stepAt(fr.bot, (u0 + u1) / 2) < z1 - 0.2)
      if (cutIn) { R(tinted ? red : grey, u0, u1, z0 + 0.1, z1, 0.05); R(red, u0, u0 + 0.8, z0 + 0.1, z1, 0.1); R(win, u0 + 1.2, u1 - 0.4, z0 + 0.5, z1 - 0.3, 0.1); R(alu, u0, u1, z0 + 0.95, z0 + 1.05, 0.15); continue }
      const hue = tinted && z0 > 22 ? win : red
      R(tinted ? hue : alu, u0, u1, z0, sill)
      face(grey, [w.at(U(u0), sill), w.at(U(u1), sill), w.at(U(u1), sill, -D), w.at(U(u0), sill, -D)], [0, 0, 1])
      face(hue, [w.at(U(u0), z1), w.at(U(u1), z1), w.at(U(u1), z1, -D), w.at(U(u0), z1, -D)], [0, 0, -1])
      face(hue, [w.at(U(u0), z0), w.at(U(u1), z0), w.at(U(u1), z0, -D), w.at(U(u0), z0, -D)], [0, 0, -1])
      R(win, u0, u1, sill, z1, -D); face(hue, [w.at(U(u0), z0, -D), w.at(U(u1), z0, -D), w.at(U(u1), z1, -D), w.at(U(u0), z1, -D)], [-w.n[0], -w.n[1], 0]); cheek(hue, u0, z0, z1, D)
      if (detail) {
        const k = Math.round((u1 - u0) / 2.1); for (let i = 1; i < k; i++) { const u = u0 + ((u1 - u0) * i) / k; R(alu, u - 0.06, u + 0.06, sill, z1, -D + 0.04) }
        R(alu, u0, u1, sill + 0.95, sill + 1.05, -0.04)
        for (let i = 0; i <= 2 * k; i++) { const u = u0 + 0.05 + ((u1 - u0 - 0.1) * i) / (2 * k); R(alu, u - 0.04, u + 0.04, sill, sill + 1, -0.04) }
      }
    }
    // Windows stay on the wall and clear of the doors, the balconies and each other, a frame's width apart.
    const taken: number[][] = [...(fr.door ?? []), ...(fr.bay ?? []).map(([a, e, l, h]) => [a, e, l, h])]
    for (const [u0, u1, z0, z1] of fr.win) {
      let free: XY[] = [[u0, u1]]
      const cut = (a: number, e: number) => { free = free.flatMap(([x, y]) => (e <= x || a >= y ? [[x, y]] : [[x, a], [e, y]]) as XY[]).filter(([x, y]) => y - x > 0.5) }
      for (const [a, e, l, h] of taken) if (l < z1 - 0.05 && h > z0 + 0.05) cut(a - 0.14, e + 0.14)
      for (let i = 0; i + 1 < cuts.length; i++) { const m = (cuts[i] + cuts[i + 1]) / 2; if (stepAt(fr.bot, m) > z0 || stepAt(fr.top, m) < z1) cut(cuts[i] - 0.14, cuts[i + 1] + 0.14) }
      for (const [a, e] of free) { pane(w, Math.min(U(a), U(e)), Math.max(U(a), U(e)), z0, z1); taken.push([a, e, z0, z1]) }
    }
    for (const [u0, u1, z0, z1] of fr.door ?? []) { R(red, u0, u1, z0, z1, 0.06); R(win, u0 + (u1 - u0) * 0.5, u1 - 0.12, z0 + 0.15, z1 - 0.12, 0.11) }
    if (detail) for (const z of [0.95]) for (let i = 0; i + 1 < cuts.length; i++) { // the sheets' joint under each roof line
      const t = stepAt(fr.top, (cuts[i] + cuts[i + 1]) / 2) - z; if (cuts[i + 1] - cuts[i] > 1) R(grey, cuts[i], cuts[i + 1], t, t + 0.05, 0.03)
    }
  }
  front(N, true); front(W); front(S); front(S2); front(E, true)
  { // the south end wall by the plaza, then the lowest terrace's edge
    const w = new Wall(K, K2)
    const H = 6.6 + RIM
    w.rect(alu, 0, w.L, -FOOT, H)
    face(alu, [w.at(0, -FOOT, -0.2), w.at(w.L, -FOOT, -0.2), w.at(w.L, H, -0.2), w.at(0, H, -0.2)], [-w.n[0], -w.n[1], 0])
    face(alu, [w.at(0, H), w.at(w.L, H), w.at(w.L, H, -0.2), w.at(0, H, -0.2)], [0, 0, 1])
    for (const k of [1, -1]) face(alu, [w.at(w.L, -FOOT), w.at(w.L, H), w.at(w.L, H, -0.2), w.at(w.L, -FOOT, -0.2)], [w.t[0] * k, w.t[1] * k, 0])
    skirt(w, (u) => u, () => 6.6, {})
    pane(w, 0.1, 4, 3, 5); w.rect(red, 1, 2.1, 0, 2.3, 0.06); pane(w, 4.6, 8.6, 0.2, 2.5)
    wall(alu, [-2.2, 103.7], [22, 103.7], -FOOT, FL(9), false, -0.05)
  }

  // ------------------------------------------------------------ under the houses: coloured soffits over the car park
  /** Where a step between two soffits would run on through a recessed balcony, it stops at the balcony's back or side. */
  const offBalcony = (p: XY, to: XY, z0: number, z1: number): XY => {
    const inside = (x: XY) => ([[N, new Wall(NW, NE), -1], [W, new Wall(NW, SW), 1]] as [Front, Wall, number][]).some(([f, w, k]) => {
      const v = P(...x), dx = v[0] - w.a[0], dy = v[1] - w.a[1], u = dx * w.t[0] + dy * w.t[1], d = -(dx * w.n[0] + dy * w.n[1]) * k
      return d < 1.72 && (f.bay ?? []).some((y) => u > y[0] - 0.02 && u < y[1] + 0.02 && z0 < y[3] - 0.2 && z1 > y[2] + 0.2)
    })
    const L = Math.hypot(to[0] - p[0], to[1] - p[1]); let t = 0
    while (t < 6 && t < L && inside(lerpP(p, to, t / L))) t += 0.02
    return lerpP(p, to, t / L)
  }
  for (const [h, x0, x1] of [[0, -60, MID], [1, MID, 70]]) SOFFIT[h].forEach(([q0, z], i) => {
    const q1 = SOFFIT[h][i + 1]?.[0] ?? 104
    flat(i ? red : win, [[x0, q0], [x1, q0], [x1, q1], [x0, q1]], z, -1) // the topmost is dark blue, the window colour
    if (i) for (const [c, e] of lineIn([x0, q0], [x1, q0])) {
      const zt = SOFFIT[h][i - 1][1], a = offBalcony(c, e, z, zt), b = offBalcony(e, c, z, zt)
      wall(red, a, b, z, zt, false); wall(red, b, a, z, zt, false)
    }
  })
  for (const [q0, q1, a, b] of [[57.2, 65.8, 7.7, 11.2], [66.4, 74.5, 4.2, 8.2], [74.5, 84, 4.2, 5.1]]) { wall(red, [MID, q0], [MID, q1], a, b); wall(red, [MID, q1], [MID, q0], a, b) }
  for (const [d, k] of [[1.15, 1], [1.2, -1]] as [number, 1 | -1][]) flat(grey, band(0, 75.8), (p) => SCREEN(p[1]) - d, k) // the car park's top deck
  wall(grey, [-60, 75.8], [70, 75.8], SCREEN(75.8) - 1.2, SCREEN(75.8) - 1.15)
  flat(grey, [[-60, 30], [70, 30], [70, 104], [-60, 104]], -0.02)
  // Its screens of perforated aluminium, with the mountain in two tones.
  const ww = new Wall(NW, SW), wn = new Wall(NE, NW), we = new Wall(SE, NE)
  const screen = (w: Wall, rev: boolean, u1: number, lo: number, ridge: XY[], rocky = 1, ends: [boolean, boolean] = [true, true]) => {
    const U = (u: number) => (rev ? w.L - u : u), top = (u: number) => { const p = w.at(U(u), 0); return SCREEN(sq([p[0], p[1]])[1]) }
        const low = (u: number) => Math.min(lo, top(u))
    const dip = (top(0) - lo) / ((top(0) - top(u1)) / u1) // where its sloping top reaches its level foot
    const us = [...new Set([0, ...ridge.map((r) => r[0]), u1, ...(dip > 0 && dip < u1 ? [dip] : [])])].filter((u) => u <= u1).sort((a, b) => a - b)
    for (let i = 0; i + 1 < us.length; i++) {
      const a = us[i], b = us[i + 1], rz = (u: number) => { for (let k = 0; k + 1 < ridge.length; k++) if (u >= ridge[k][0] - 1e-6 && u <= ridge[k + 1][0] + 1e-6) return ridge[k][1] + ((ridge[k + 1][1] - ridge[k][1]) * (u - ridge[k][0])) / (ridge[k + 1][0] - ridge[k][0]); return -99 }
      const ra = Math.max(low(a), Math.min(top(a), rz(a))), rb = Math.max(low(b), Math.min(top(b), rz(b)))
      w.poly(alu, [[U(a), low(a)], [U(b), low(b)], [U(b), rb], [U(a), ra]]); w.poly(grey, [[U(a), ra], [U(b), rb], [U(b), top(b)], [U(a), top(a)]])
      face(grey, [w.at(U(a), low(a), -0.2), w.at(U(b), low(b), -0.2), w.at(U(b), top(b), -0.2), w.at(U(a), top(a), -0.2)], [-w.n[0], -w.n[1], 0])
      face(grey, [w.at(U(a), top(a)), w.at(U(b), top(b)), w.at(U(b), top(b), -0.2), w.at(U(a), top(a), -0.2)], [0, 0, 1])
    }
    // Bare rock among the snow: jagged slivers in leaning strings, denser downhill (a loose tonal mass, not the picture).
    let seed = Math.round(u1 * 97) % 233; const rnd = () => (seed = (seed * 137 + 59) % 233) / 233
    const ridgeAt = (u: number) => { for (let k = 0; k + 1 < ridge.length; k++) if (u <= ridge[k + 1][0]) return ridge[k][1] + ((ridge[k + 1][1] - ridge[k][1]) * (u - ridge[k][0])) / (ridge[k + 1][0] - ridge[k][0]); return ridge[ridge.length - 1][1] }
    const n = Math.round((u1 * (top(0) + top(u1))) / (detail ? 26 : 62))
    for (let i = 0; i < n * rocky; i++) {
      let u = u1 * ((i + rnd() * 0.8) / (n * rocky)), z = lo + 0.8 + (ridgeAt(u) - lo - 1.6) * rnd()
      const lean = ridgeAt(Math.min(u1, u + 2.5)) > ridgeAt(Math.max(0, u - 2.5)) ? 1 : -1 // gullies fall away from the peaks
      for (let k = 0; k < (detail ? 3 : 2); k++) {
        const h = (detail ? 1.4 : 2.4) + rnd() * 2.6, wd = 0.3 + rnd() * (detail ? 0.6 : 0.9), sk = lean * h * (0.35 + rnd() * 0.5)
        const q: XY[] = [[u, z], [u + wd * 0.7, z + h * 0.3], [u + sk + wd, z + h * 0.75], [u + sk, z + h], [u + sk * 0.3 - wd * 0.5, z + h * 0.45]]
        if (q.every(([a, b]) => a > 0.3 && a < u1 - 0.3 && b > lo + 0.2 && b < Math.min(ridgeAt(a) + 0.4, top(a) - 0.2))) w.poly(grey, q.map(([a, b]) => [U(a), b] as XY), 0.05)
        u += sk * 0.6 + wd * (rnd() + 0.4); z -= h * (0.35 + rnd() * 0.5)
      }
    }
    for (const u of [0, u1]) for (const k of [1, -1]) if (ends[u ? 1 : 0] && top(u) > low(u) + 0.05) face(grey, [w.at(U(u), low(u)), w.at(U(u), top(u)), w.at(U(u), top(u), -0.2), w.at(U(u), low(u), -0.2)], [w.t[0] * k, w.t[1] * k, 0])
    if (detail) {
      // Panel joints and the screen's top rail.
      for (let z = lo + 1.55; z < top(0) - 1; z += 1.55) { let e = 0; while (e < u1 && top(e) > z + 0.3) e += 0.5; if (e > 3) w.rect(grey, Math.min(U(0), U(e)), Math.max(U(0), U(e)), z, z + 0.045, 0.07) }
      w.poly(alu, [[U(0), top(0) - 0.12], [U(u1), top(u1) - 0.12], [U(u1), top(u1)], [U(0), top(0)]], 0.08)
      face(alu, [w.at(U(0), top(0), 0.08), w.at(U(u1), top(u1), 0.08), w.at(U(u1), top(u1)), w.at(U(0), top(0))], [0, 0, 1])
    }
  }
  screen(wn, true, 80.5, 0.3, [[0.2, 24.3], [4, 18.6], [16.5, 15.9], [24.8, 17.9], [33.7, 18.3], [38.5, 16.6], [42.2, 16.2], [48.5, 11.4], [53.4, 9], [60.6, 11.6], [63, 11.2], [67.3, 9.4], [76, 8.5], [80.5, 7]], 1, [false, true])
  screen(ww, false, ww.L, 2.6, [[0, 24.6], [4, 21.2], [7.7, 21.8], [9.7, 22.5], [12.4, 20], [18.2, 19.2], [21, 16.6], [26.2, 14.9], [29.6, 18.4], [32.1, 15.9], [34.6, 17.4], [38, 13.8], [41.5, 14.6], [44.6, 12.2], [50.9, 13], [55, 11.4], [67.8, 9.2]], 1, [false, false])
  // The south screen follows the bend in the front.
  { const L1 = new Wall(SW, S1), L2 = new Wall(S1, SC)
    screen(L1, false, L1.L, 2.6, [[0, 9.4], [5, 8.4], [8, 6.4], [L1.L, 5.6]], 1, [false, false])
    screen(L2, false, L2.L * 0.93, 2.6, [[0, 5.4], [3, 5], [7, 3.6]], 0.6, [false, true]) }
  screen(we, true, 25, 0.2, [[0, 4.2], [8, 2.6], [14, 1.6], [20, 0.6]], 0.5)
  { // shops along the quay, the car park's mouth on the south, and columns
    const foot = (w: Wall, u0: number, u1: number, p: Part, pitch: number, d: number) => {
      w.rect(p, u0, u1, -0.1, 2.6, d); w.rect(grey, u0, u1, -FOOT, -0.1, d)
      face(grey, [w.at(u0, 2.6), w.at(u1, 2.6), w.at(u1, 2.6, d), w.at(u0, 2.6, d)], [0, 0, -1])
      const k = Math.round((u1 - u0) / pitch); for (let i = 0; i <= k; i++) { const u = Math.min(u1 - 0.2, Math.max(u0 + 0.2, u0 + ((u1 - u0) * i) / k)); w.rect(alu, u - 0.2, u + 0.2, -FOOT, 2.6, d + 0.06) }
    }
    const inner = (w: Wall, u0: number, u1: number, z1: number, d: number) => face(grey, [w.at(u0, -FOOT, d), w.at(u1, -FOOT, d), w.at(u1, z1, d), w.at(u0, z1, d)], [-w.n[0], -w.n[1], 0])
    inner(ww, 0, ww.L, 2.6, -0.5); inner(wn, 5.8, wn.L, 0.3, -0.2); inner(new Wall(SW, S1), 0, 13.1, 2.6, -0.7)
    { // the pier at the south-west corner, and the shopfront's end at the north-west one
      const l = new Wall(SW, S1), k = 0.75, pt = (v: V3): XY => [v[0], v[1]], p = pt(ww.at(ww.L - k, 0)), q = pt(l.at(k, 0)), ring: XY[] = [p, SW, q, [p[0] + q[0] - SW[0], p[1] + q[1] - SW[1]]]
      grey.loft([up(ring, -FOOT), up(ring, 2.6)])
      face(grey, [ww.at(0, -FOOT), ww.at(0, 2.6), ww.at(0, 2.6, -0.25), ww.at(0, -FOOT, -0.25)], [ww.t[0], ww.t[1], 0])
    }
    foot(ww, 0, ww.L, win, detail ? 4.5 : 9, -0.25)
    if (detail) for (let u = 2.2; u < ww.L; u += 4.5) ww.rect(alu, u - 0.05, u + 0.05, -0.1, 2.6, -0.18)
    foot(new Wall(SW, S1), 0, 13.1, grey, 6.5, -0.6); wn.rect(grey, 5.8, wn.L, -FOOT, 0.3)
    face(grey, [wn.at(5.8, -FOOT), wn.at(5.8, 0.3), wn.at(5.8, 0.3, -0.2), wn.at(5.8, -FOOT, -0.2)], [-wn.t[0], -wn.t[1], 0])
    const col = (x: XY, z1: number, h = 0.45) => { const r = [[-h, -h], [h, -h], [h, h], [-h, h]].map(([a, b]) => [x[0] + a, x[1] + b] as XY); grey.loft([up(r, -FOOT), up(r, z1)]) }
    const put = (w: Wall, u: number, d: number) => { const p = w.at(u, 0, -d), x: XY = [p[0], p[1]]; col(x, soffitAt(sq(x))) }
    for (const u of [12.3, 25.5, 38.5, 51.6, 64.7, 77]) put(wn, wn.L - u, 1.6)
    for (const u of [18, 31]) put(new Wall(SW, SC), u, 2)
    for (const u of [3, 11, 19, 26]) put(new Wall(SC, K), u, 1.6)
    for (const u of [8, 18, 28, 38]) put(we, we.L - u, 1.8)
    // The car park's core, set back in the shade.
    const core = ([[-34, 62], [30, 62], [30, 78], [-34, 78]] as XY[]).map((x) => P(...x)).reverse()
    grey.loft([up(core, -FOOT), up(core, 4.8)]); grey.cap(up(core, 4.8), true)
    const core2 = ([[-12, 80], [28, 80], [20, 98], [2, 98]] as XY[]).map((x) => P(...x)).reverse()
    grey.loft([up(core2, -FOOT), up(core2, 2.4)]); grey.cap(up(core2, 2.4), true)
    if (detail) { // the stair behind the south screen
      const w = new Wall(S1, SC); for (let i = 0; i < 16; i++) { const u = 1 + i * 1.05, p = w.at(u + 0.5, 0), z = SCREEN(sq([p[0], p[1]])[1]) - 0.9; if (z < 0.1) break; face(alu, [w.at(u, z, -0.5), w.at(u + 1.05, z, -0.5), w.at(u + 1.05, z, -1.9), w.at(u, z, -1.9)], [0, 0, 1]) }
    }
  }

  for (const p of [alu, wood, win, green, grey, red]) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] += FOOT
  return [
    { part: alu, material: finish('aluminium', 0xd9dddf) },
    { part: wood, material: finish('weathered-hardwood', 0x8f7865) },
    { part: win, material: PALETTE.window },
    { part: green, material: finish('terrace-planting', 0x7c8a55) },
    { part: grey, material: finish('screen-grey', 0x969c9e) },
    { part: red, material: { ...finish('soffit-red', 0xa94b3b), floodlight: (_p: V3, n: V3) => (n[2] < -0.5 ? 0.85 : Math.abs(n[2]) < 0.5 ? 0.45 : 0) } },
  ]
}

const extras = { title: 'VM Bjerget (The Mountain), Copenhagen', generator: 'generators/copenhagen-vm-bjerget.ts' }
if (import.meta.main) {
  ship('copenhagen-vm-bjerget', 'copenhagen-vm-bjerget', build(false), extras, 5_000, 250_000)
  ship('copenhagen-vm-bjerget', 'copenhagen-vm-bjerget.detail', build(true), extras, 40_000, 1_500_000)
}
