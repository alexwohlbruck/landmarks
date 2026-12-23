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
 *   - Susanne Nilsson, "VM-Bjerget (16718906499)", CC BY-SA 2.0 — the west front square on.
 *     https://commons.wikimedia.org/wiki/File:VM-Bjerget_(16718906499).jpg
 *   - Susanne Nilsson, "VM-Bjerget (16905055455)", CC BY-SA 2.0 — the south front.
 *     https://commons.wikimedia.org/wiki/File:VM-Bjerget_(16905055455).jpg
 *   - Susanne Nilsson, "VM-Bjerget (16717394538)", CC BY-SA 2.0 — the west and south fronts.
 *     https://commons.wikimedia.org/wiki/File:VM-Bjerget_(16717394538).jpg
 *   - Susanne Nilsson, "VM-Bjerget (16908360935)", CC BY-SA 2.0 — the west and south fronts.
 *     https://commons.wikimedia.org/wiki/File:VM-Bjerget_(16908360935).jpg
 *   - Susanne Nilsson, "VM-Bjerget (16882556926)", CC BY-SA 2.0 — a balcony and its coloured wall.
 *     https://commons.wikimedia.org/wiki/File:VM-Bjerget_(16882556926).jpg
 *   - Susanne Nilsson, "VM-Bjerget (16907512941)", CC BY-SA 2.0 — an access gallery.
 *     https://commons.wikimedia.org/wiki/File:VM-Bjerget_(16907512941).jpg
 *   - Fred Romero from Paris, France, "København - Bjerget (30911231281)", CC BY 2.0 — an access gallery, north.
 *     https://commons.wikimedia.org/wiki/File:K%C3%B8benhavn_-_Bjerget_(30911231281).jpg
 *   - Fred Romero from Paris, France, "København - Bjerget (30911262421)", CC BY 2.0 — the west balconies.
 *     https://commons.wikimedia.org/wiki/File:K%C3%B8benhavn_-_Bjerget_(30911262421).jpg
 *   - Rob Deutscher from Melbourne, Australia, "Mountain Dwellings - facade", CC BY 2.0 — the north galleries.
 *     https://commons.wikimedia.org/wiki/File:Mountain_Dwellings_-_facade.jpg
 *
 * Measured: seven of the photos' cameras fitted together to the OSM corners
 * gave the top at 33.35 m, every row's back line and houses (from the aerial,
 * laid flat on each roof's level) and the top of the screen, one plane
 * sloping with the hill. The fronts were then read from photos squared up on
 * each wall: every storey is 2.88 m, on all sides. Good to about 0.5 m, 1 m
 * on the east front, seen only at a slant.
 *
 * Estimated: terrace levels (0.9 m under the planters), the depth of the
 * balconies (2.6 m), the car park's inside (one deck, two plain cores, a bay
 * behind its mouth) and the columns' spacing.
 *
 * Simplified: the picture on the screen is a snow line and patches of bare
 * rock in one grey, traced from the photos of the north, west and south
 * sides; the west side's north end, behind trees in every photo, mirrors the
 * north side's. The screen is solid. The real soffits run through blue,
 * purple, magenta, red, orange, yellow and green from top to bottom; six
 * materials allow three, so the topmost is the windows' blue, the next five
 * red and the lowest three green. Planting is a plain closed hedge. The shop
 * and car park signs, deck boards and parasols are left out. The low model
 * leaves out glazing bars, rails, joints, the house number and the hedges
 * over the white fronts.
 *
 * In doubt: the inner side of the plaza front and the east front's lowest
 * windows, seen in few photos. That wall ends at its yellow door, with
 * nothing under the storey beyond ("VM Bjerget Ansicht von Südost", Commons).
 *
 * One building: the VM Houses to the south (way/48798768 and others) and
 * Ørestad Streethal to the north (way/539224580) stand apart.
 *
 * Ground: nearly flat, about 1 m lower along the east front, so the walls run
 * FOOT = 1.2 m below the street and the east door stands lower. Elevation 0.
 *
 * Night: windows, shops and the topmost soffit glow; the red soffits are
 * lit, as in the dusk photo.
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
const NW = at0(-38.4, 55.6), SW = at0(-53.2, -10.7), SC = at0(-27.1, -33), K = at0(5.7, -23.7)
const K2 = at0(16.2, -32.6), SE = at0(36.3, -19.9), NE = at0(45.8, 37.1)

/** The rows of houses run 33 degrees north of east: s along a row, q downhill, from the north-west corner. */
const A = (33 * Math.PI) / 180, SX: XY = [Math.cos(A), Math.sin(A)], QX: XY = [Math.sin(A), -Math.cos(A)]
const P = (s: number, q: number): XY => [NW[0] + s * SX[0] + q * QX[0], NW[1] + s * SX[1] + q * QX[1]]
const sq = (p: ArrayLike<number>): XY => { const x = p[0] - NW[0], y = p[1] - NW[1]; return [x * SX[0] + y * SX[1], x * QX[0] + y * QX[1]] }

/** Every storey is one step: row r's roof T(r), and the underside B(k) of the k-th storey from the top. */
const STEP = 2.88, T = (r: number) => 33.35 - STEP * r, B = (k: number) => 25.7 - STEP * k
/** The terrace of row r; the next row's planter wall stands 0.9 m over it. */
const FL = (r: number) => (r < 10 ? T(r + 1) - 0.9 : 0)
/** Uphill edge of each row, and the fronts of its houses. */
const BACK = [0, 18.6, 28, 37.4, 46.8, 56.2, 65.4, 74.8, 84.3, 93.9, 103.7, 113]
const FRONT = [15.3, 26.4, 35.8, 45.3, 54.7, 64.1, 72.4, 81.7, 91.3, 100.7, 109.7]
/** The west ends of the houses in each row, every ten metres; those cut by a front give both ends. */
const HOUSES: (number | XY)[][] = [[], [-10.4, -0.3], [-14.5, -4.5, 5.5, 15.3], [-28.4, -18.5, -8.5, 1.5, 11.5, 21.5], [-31, -21, -11, -1, 9, 19, 29],
  [[-49, -38.4], -34, -24.4, -14.4, -4.4, 5.6, 15.7, 25.8, 35.7], [-37.3, -27, -17, -7, 3, 13.3, 23.3, 33.2, 43.3], [[-42, -34.3], -29.7, -19.7, -9.7, 0.3, 10.3, 20.4, 30.4, 40.4],
  [-13.4, -3.4, 6.6, 16.6, 26.8], [-5.4, 4.6, 14.7, 24.6], [0.6, 10.5]]
/** The end houses turn to meet the west and north fronts: inner edge, outer end of the straight front, distance down the front. */
const WEST: Record<number, [number, number, number]> = { 1: [-16, -21.2, 33.2], 2: [-19.8, -24.5, 42.4], 3: [-33.3, -38.5, 58.8], 4: [-36, -42, 67.93] }
const NORTH: Record<number, [number, number, number]> = { 1: [9.7, 14.6, 29.5], 2: [25.5, 30.2, 46.9], 3: [31.5, 36.4, 57.7], 4: [38.8, 43.6, 69.2], 5: [45.8, 51.2, 81.4] }
/** Depth of the bar that joins a row, width of a house, the timber over its glass, the planter round its roof. */
const DEEP = 2.1, WIDE = 4.8, FASCIA = 1.55, HEDGE = 1.05
/** The aluminium parapets stand this far over the planted roofs, and are this thick. */
const RIM = 0.12, THICK = 0.22

/**
 * A white front, u metres from its first corner: the roof line and the
 * underside in steps [to u, storey], the balconies cut into it
 * [u0, u1, underside storey, plan]: ending in an open point, square, or a wedge, windows [u0, u1, storey] (storey k
 * has its floor on B(k)) and coloured doors.
 */
type Front = { a: XY; b: XY; rev?: boolean; top: XY[]; bot: XY[]; bay?: [number, number, number, 'point' | 'box' | 'wedge'][]; win: number[][]; door?: number[][] }
const GROUND = 99
const N: Front = {
  a: NE, b: NW, rev: true, top: [[17.2, 0], [29.5, 1], [46.9, 2], [57.7, 3], [69.2, 4], [81.4, 5], [86.3, 6]],
  bot: [[26.7, 0], [40.3, 1], [53.8, 2], [66.9, 3], [79.5, 4], [86.3, 5]],
  win: [[0.1, 3.3, -1], [3.9, 7.5, -1], [9.2, 13.4, -1], [0.1, 3.9, 0], [5.7, 11.2, 0], [20.1, 23.6, 0], [26.2, 28, 0], [33.6, 41, 1], [44, 45.7, 1], [47, 52.4, 2], [54.2, 56, 2], [60.3, 63.7, 3], [66.3, 68, 3], [73, 76.2, 4], [78.4, 80.1, 4]],
  door: [[13.1, 15.2, 0], [26.75, 28.7, 1], [40.35, 42.3, 2], [53.85, 55.7, 3], [66.95, 68.7, 4], [79.55, 81.2, 5]],
}
const W: Front = {
  a: NW, b: SW, top: [[17.2, 0], [33.2, 1], [42.4, 2], [58.8, 3], [67.93, 4]],
  bot: [[15, 0], [28.35, 1], [41.75, 2], [55.3, 3], [67.93, 4]],
  bay: [[15, 20.5, 1, 'point'], [28.35, 33.9, 2, 'point'], [41.75, 47.3, 3, 'point'], [55.3, 60.6, 4, 'point']],
  win: [[0.1, 4.1, -1], [6.2, 9.9, -1], [11.8, 15.4, -1], [0.1, 3.2, 0], [3.9, 6.4, 0], [7.7, 10.7, 0], [19.5, 26.8, 0], [29.2, 31, 0], [32.2, 39.7, 1], [46.2, 53.5, 2], [55.8, 57.5, 2], [58.5, 65.5, 3],
    [20.5, 25.9, 1], [33.9, 39.2, 2], [47.3, 52.6, 3], [60.6, 65.5, 4]],
  door: [[12.5, 14.8, 0], [25.9, 28, 1], [39.3, 41.2, 2], [52.8, 54.6, 3], [65.7, 67.4, 4]],
}
const S: Front = {
  a: SW, b: SC, top: [[16.5, 5], [21, 6], [34.4, 7]],
  bot: [[9.9, 5], [19.8, 6], [34.4, 7]],
  bay: [[0.12, 4.1, 5, 'point'], [9.9, 13.9, 6, 'point'], [19.8, 23.1, 7, 'point']],
  win: [[3.8, 10.5, 4], [4.1, 8.2, 5], [12.9, 18.3, 5], [13.9, 18, 6], [23.4, 29.8, 6], [23.1, 27.5, 7], [32, 34.25, 7]],
  door: [[8.5, 9.7, 5], [18.4, 19.6, 6], [28, 29.1, 7]],
}
const S2: Front = {
  a: SC, b: K, top: [[4.7, 7], [21.6, 8], [27.1, 9], [31.7, 8], [34.1, 9]],
  bot: [[17.3, 7], [34.1, 8]],
  bay: [[11.2, 16.7, 7, 'wedge'], [18.3, 26.2, 8, 'wedge']],
  win: [[0.3, 4.1, 6], [0.1, 1.5, 7], [4, 10.4, 7], [16.8, 21, 7], [27.1, 31.2, 7], [26.3, 28.6, 8], [32.3, 34, 8]],
}
const E: Front = {
  a: SE, b: NE, rev: true, top: [[9, 6], [28.4, 7], [33.4, 8], [53.5, 9], [57.78, 10]],
  bot: [[4.7, 5], [16.6, 6], [30.1, 7], [43, 8], [57.8, GROUND]],
  bay: [[0.8, 6.8, 5, 'box']],
  win: [[10.5, 16, 6], [18.7, 25.3, 6], [22.5, 29.7, 7], [32.5, 36.5, 8], [36.9, 39.7, 8], [43.2, 49.5, 8], [45.6, 52, 9]],
  door: [[4.75, 7.1, 6], [16.65, 18.7, 7], [30.15, 32, 8], [43.2, 44.6, 9]],
}
const KE: Front = { a: K, b: K2, top: [[10.5, 9], [13.76, 10]], bot: [[13.8, GROUND]], win: [[0.1, 4, 8], [4.6, 8.6, 9]], door: [[1, 2.1, 9]] }
const FRONTS = [N, W, S, S2, E, KE]
/** The nominal floor of the k-th storey; the lowest stands on the plaza. */
const floorOf = (k: number) => (k === 9 ? -0.55 : B(k))
const wallOf = (f: Front) => new Wall(f.a, f.b)
const at = (f: Front, u: number, z = 0, d = 0) => { const w = wallOf(f); return w.at(f.rev ? w.L - u : u, z, d) }
const stepAt = (l: XY[], u: number) => (l.find((x) => u < x[0]) ?? l[l.length - 1])[1]
const topAt = (f: Front, u: number) => T(stepAt(f.top, u)) + RIM
const botAt = (f: Front, u: number) => { const k = stepAt(f.bot, u); return k === GROUND ? -FOOT : B(k) }

/** A balcony's depth, and its open end's length along the row. */
const BALCONY = 2.6, openLen = (f: Front) => { const n = wallOf(f).n; return BALCONY / Math.abs(SX[0] * n[0] + SX[1] * n[1]) }

/** Where each storey's uphill face runs, along the rows: seen under the houses, west and east of the middle. */
const qOf = (f: Front, u: number) => sq(at(f, u))[1]
const STEPS: number[][] = [
  [-6, qOf(W, 15), qOf(W, 28.35), qOf(W, 41.75), qOf(W, 55.3), qOf(S, 0.12), qOf(S, 9.9), qOf(S, 19.8), qOf(S2, 17.3)],
  [-6, qOf(N, 26.7), qOf(N, 40.3), qOf(N, 53.8), qOf(N, 66.9), qOf(N, 79.5), qOf(E, 4.7), qOf(E, 16.6), qOf(E, 30.1)],
]
const MID = 6
/** Where the lowest row's planter wall meets the southern notch. */
const WE = sq(K2)[0]
/** The perforated screen's top is one inclined plane, falling with the hill. */
const SCREEN = (q: number) => 25.2 - 0.313 * q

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
/** The plan in (s, q), split at the southern notch so each piece is convex; the last edge of each is the split itself. */
const CUT: XY = lerpP(sq(NE), sq(SE), (sq(K)[1] - sq(NE)[1]) / (sq(SE)[1] - sq(NE)[1]))
const PIECES: XY[][] = [[CUT, sq(NE), sq(NW), sq(SW), sq(SC), sq(K)], [sq(K), sq(K2), sq(SE), CUT]]
const TURN = (() => { const p = PIECES[0]; let s = 0; p.forEach((a, i) => { const b = p[(i + 1) % p.length]; s += a[0] * b[1] - b[0] * a[1] }); return Math.sign(s) })()
const planes = PIECES.map((pc) => pc.map((a, i) => {
  const b = pc[(i + 1) % pc.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]), split = i === pc.length - 1
  return (p: XY, inset: number) => (((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])) * TURN) / l - (split ? 0 : inset)
}))
/** A convex shape in (s, q) cut to the plan. */
const inPlan = (pts: XY[], inset = 0): XY[][] => planes.map((pc) => pc.reduce((r, f) => (r.length ? clip(r, (p) => f(p, inset)) : r), pts)).filter((r) => r.length > 2)
/** The parts of a line in (s, q) inside the plan. */
const lineIn = (a: XY, b: XY, inset = 0): [XY, XY][] => {
  const runs = planes.map((pc) => {
    let t0 = 0, t1 = 1
    for (const f of pc) { const fa = f(a, inset), fb = f(b, inset); if (fa < 0 && fb < 0) t1 = -1; else if (fa < 0) t0 = Math.max(t0, fa / (fa - fb)); else if (fb < 0) t1 = Math.min(t1, fa / (fa - fb)) }
    return [t0, t1]
  }).filter(([t0, t1]) => t1 - t0 > 1e-3).sort((x, y) => x[0] - y[0])
  if (runs.length === 2 && runs[1][0] - runs[0][1] < 1e-3) runs.splice(0, 2, [runs[0][0], runs[1][1]])
  return runs.map(([t0, t1]) => [lerpP(a, b, t0), lerpP(a, b, t1)])
}
/** Triangles of a simple polygon, by cutting ears. */
function ears(p: XY[]): XY[][] {
  const o = (a: XY, b: XY, c: XY) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  let s = 0; p.forEach((a, i) => { const b = p[(i + 1) % p.length]; s += a[0] * b[1] - b[0] * a[1] })
  const v = s > 0 ? [...p] : [...p].reverse(), out: XY[][] = []
  while (v.length > 3) {
    const i = v.findIndex((b, k) => { const a = v[(k + v.length - 1) % v.length], c = v[(k + 1) % v.length]; return o(a, b, c) > 1e-6 && v.every((q) => q === a || q === b || q === c || !(o(a, b, q) >= 0 && o(b, c, q) >= 0 && o(c, a, q) >= 0)) })
    if (i < 0) break
    out.push([v[(i + v.length - 1) % v.length], v[i], v[(i + 1) % v.length]]); v.splice(i, 1)
  }
  if (v.length === 3) out.push(v)
  return out
}

/** The mountain on the screens: its snow line, and the bare rock in decimetres, "u,z u,z …" per patch (d detail, l low). */
const RIDGE: Record<string, XY[]> = {
  N: [[0, 24.7], [3.5, 20], [6.5, 18.9], [10.5, 17.3], [15.3, 15.9], [18.5, 15.9], [22, 16.9], [28, 17.4], [33, 17.9], [38, 16.5], [42.5, 15.7], [44.5, 14.5], [46, 12.5], [49, 10.8], [52.5, 9.3], [55.5, 8], [60, 10.3], [62.5, 11.1], [65, 9.8], [67, 8], [70.5, 9.3], [73.5, 8.5], [76, 7.3], [80, 6.9], [86.21, 5.3]],
  W: [[0, 24.6], [4, 21.2], [8, 22], [9.7, 22.3], [12.3, 19.6], [14.7, 18.6], [18.3, 19], [20.5, 17.3], [21.5, 15.4], [26, 14.2], [29.8, 18], [31.8, 15], [34.3, 16.9], [37.5, 13.1], [39.5, 13], [41.7, 14.2], [43.8, 12.2], [47.5, 12.4], [51, 13.4], [53, 12], [55, 10.7], [62, 10.6], [66, 10.3], [67.93, 9.6]],
  S: [[0, 9.6], [2, 9.5], [4, 8.8], [5.5, 7.6], [7, 5.9], [8.2, 4.8], [10, 5.4], [12, 6], [13.5, 5.3], [15.5, 4.9], [17, 4], [20.4, 3]],
  E: [[0, 4.2], [8, 2.6], [14, 1.6], [20, 0.6]],
}
const ROCK: Record<string, string> = {
  Nd: '164,135 160,135 154,142 156,146 152,146 151,141 140,132 144,125 135,123 130,130 124,132 124,125 116,121 108,121 106,125 100,126 94,132 90,132 89,127 86,124 78,122 75,125 70,125 61,121 60,114 58,108 60,105 70,105 74,111 79,111 87,120 92,120 94,118 92,109 96,106 98,108 98,112 102,117 104,117 106,114 111,115 112,112 121,112 128,106 130,108 131,116 138,117 141,112 145,110 147,104 144,103 144,100 148,94 152,96 148,104 155,106 152,116 156,120 154,130 162,131|578,54 570,59 570,54 574,49 574,47 567,46 565,44 558,44 550,49 545,41 548,34 539,28 538,25 552,23 558,12 556,9 548,6 544,9 540,9 537,13 532,13 522,8 522,4 523,2 576,3 572,15 566,25 566,28 570,27 570,30 566,35 566,41 572,38 582,20 579,14 581,8 583,8 584,18 582,20 585,32 582,37 584,44 577,51|374,107 369,107 366,103 360,101 355,90 340,89 336,91 336,96 339,99 339,103 343,105 345,109 338,114 338,122 332,124 334,114 330,110 336,104 322,92 318,91 312,86 313,82 308,74 308,70 305,66 306,56 296,47 308,49 314,54 312,61 316,66 326,70 332,76 329,82 334,87 336,87 338,84 336,75 342,71 346,71 350,75 351,81 346,80 342,75 340,78 346,86 372,84 370,92 370,96 373,99|249,136 246,132 240,130 240,122 235,119 236,110 238,107 238,98 241,91 241,86 244,80 244,74 256,59 276,44 278,49 269,64 262,66 258,69 258,74 250,82 248,89 243,90 246,108 255,109 259,105 263,110 260,121 254,128 254,135|188,77 186,73 190,68 181,62 184,59 184,56 179,49 184,43 192,44 186,38 191,32 192,27 190,25 190,15 196,19 202,29 206,38 206,48 209,51 214,64 210,68 204,64 203,69 196,71 196,76|796,41 792,41 780,35 778,28 774,30 774,34 772,34 762,25 756,15 750,15 750,8 746,4 762,2 764,5 769,2 783,4 786,8 788,16 784,23 794,26 804,26 796,32|2,124 2,116 4,114 2,107 6,100 10,100 14,96 34,94 40,90 50,95 52,100 47,106 48,108 52,109 50,115 46,116 47,110 46,110 44,111 34,111 34,109 37,105 32,100 28,106 24,110 16,112 16,118 6,124|0,224 0,199 5,196 10,197 13,191 18,191 24,188 22,184 32,178 35,179 36,183 34,188 20,200 18,206 8,216 8,219 6,222|258,25 272,25 274,22 274,27 278,28 281,22 286,21 290,23 294,30 300,35 311,34 320,38 308,36 292,41 286,38 282,41 278,41 274,36 264,39 262,36 262,31 258,28|480,68 472,68 466,63 462,64 465,59 458,58 460,54 458,49 443,41 444,38 451,38 450,33 446,30 444,27 452,18 452,23 454,25 459,25 462,22 464,25 470,28 467,30 462,30 460,32 466,41 464,42 460,39 458,44 466,51 466,56 473,57 480,65|432,140 432,134 436,124 440,119 436,102 438,96 435,90 432,88 436,83 436,76 438,74 440,76 440,86 442,88 442,94 447,96 448,107 452,110 452,112 446,118 446,124 442,128 439,136|70,34 72,31 80,31 82,28 92,30 100,29 104,30 116,31 118,35 108,41 108,46 99,44 96,41 94,42 95,46 89,48 82,35|448,16 430,16 426,20 424,20 418,17 412,16 412,14 409,9 394,3 416,2 419,5 424,5 426,2 433,2 434,4 428,10 429,13 445,12|850,51 838,52 828,50 828,48 830,46 829,36 834,32 836,26 838,28 838,31 844,36 856,39 848,48|704,9 702,11 701,20 697,20 686,20 688,11 680,5 678,6 678,11 684,16 676,15 670,8 679,2 701,2 703,4|632,62 622,54 622,52 626,49 633,49 630,39 642,29 644,30 644,45 636,54 636,60|513,41 505,42 498,40 496,30 492,27 494,23 492,19 494,16 500,17 504,11 507,13 508,15 500,23 504,24 508,21 512,25 512,27 508,27 505,31 508,37 514,39|695,51 692,49 694,34 700,32 696,25 698,22 703,23 703,20 708,15 712,20 714,27 704,30 706,36 698,49|650,78 646,82 637,78 623,81 618,76 618,72 614,67 616,66 627,72 630,77 632,77 632,71 631,66 634,64 643,72 648,73|408,112 406,114 398,111 390,112 388,109 386,114 384,114 381,111 383,102 375,95 374,87 378,86 378,90 379,93 386,98 387,103 394,101 400,102 406,106|162,88 164,78 171,76 169,74 165,74 166,69 173,68 185,73 182,80 174,86 174,89|9,136 14,131 24,129 24,116 28,114 30,116 30,120 27,124 30,128 38,129 39,134 44,132 48,134 42,138 24,135 19,139 14,136|304,11 308,5 314,5 316,2 322,3 322,9 328,8 326,2 332,2 335,5 335,10 328,21 318,21 314,20 314,18 324,17 326,12 324,11|402,45 397,42 388,45 380,39 372,38 364,41 354,39 358,31 368,35 378,35 382,33 386,36 401,38 404,39|192,131 180,120 183,115 194,114 196,110 200,116 197,120 201,122 201,124 195,131|715,79 716,75 720,80 724,79 719,71 722,68 728,70 728,78 734,78 735,75 742,70 752,72 738,80 726,84 721,83|8,28 12,20 16,22 17,28 20,28 27,22 29,24 28,29 32,30 32,32 24,37 16,38|36,65 38,60 35,57 40,56 43,49 46,50 48,54 53,53 58,56 58,59 54,64|4,10 4,6 8,2 29,4 28,8 28,13 16,14|46,172 44,170 46,164 40,163 46,152 45,145 53,142 55,144 50,149 52,159 50,165 52,168 57,168 60,166 62,168 58,170|2,160 12,156 15,153 16,142 5,140 2,144|424,99 416,94 416,90 408,81 406,76 410,70 417,78|618,12 621,2 640,3 626,14 621,14|223,119 220,119 216,115 210,114 206,108 206,106 210,102 220,107 220,112 224,116|129,90 126,90 122,86 121,89 116,89 106,83 106,80 110,76 116,76|87,21 87,19 90,16 102,15 110,20 109,22 102,24|38,22 40,16 48,12 44,10 46,7 49,5 56,7 50,13 48,21|722,22 716,22 718,19 716,14 711,10 708,11 705,9 708,2 718,4 718,13 722,15|850,20 854,10 850,7 850,4 861,4 862,10 859,14 854,19|228,36 216,19 206,23 224,36|409,28 403,31 390,29 383,29 380,24 384,22 387,25 406,25|656,14 658,10 657,5 660,2 671,3 670,5 664,4 662,6 662,9 667,10 667,19 664,19 660,14|676,78 670,68 672,65 678,65 684,60 684,61 682,67 678,70 678,78|162,52 158,52 153,47 152,41 154,37 151,35 152,31 157,37 158,42 162,49|238,5 239,2 257,4 254,9 245,9|311,112 303,110 299,106 296,100 297,92 303,99 302,106|78,179 75,175 76,172 79,168 84,168 86,166 88,167 88,170 80,179|224,30 224,26 232,20 238,25 235,31|837,18 838,10 832,3 842,2 843,4 840,17|270,89 263,91 254,86 265,82|142,24 130,22 134,14 140,18|614,103 600,99 592,94 602,94|298,68 292,68 288,61 290,59 294,59|146,11 140,12 131,8 130,5 142,7|290,9 282,9 280,3 290,4|476,98 476,89 484,86 481,95|821,56 814,56 812,46 813,44 818,48 818,54|55,90 57,82 62,83 66,86 60,90|431,76 425,76 422,66 430,70|649,25 649,22 656,18 660,21 660,23 655,22 654,25|453,61 450,61 446,53 447,51 453,52|199,77 200,75 209,74 210,70 214,72 206,79|392,130 392,124 394,121 395,116 397,116 398,116 396,121 397,127|156,89 149,86 152,80 158,84|529,27 520,27 516,25 515,22 526,24|254,146 250,148 246,144 248,139 255,144|403,99 396,99 394,92 399,93|379,140 376,140 372,137 366,138 365,134 378,136|4,64 4,59 13,58 8,64|252,162 249,162 246,158 248,155 254,158|102,78 99,78 98,75 93,70 98,70|6,51 4,51 4,41 9,46|52,125 50,122 54,118 57,123|406,126 404,126 400,122 404,117 406,120|306,124 306,122 310,120 310,116 312,114 313,121|264,100 260,101 256,94 263,96|526,62 524,64 520,64 518,58 524,59|298,161 300,158 306,157 308,158 304,162|806,20 808,15 812,12 814,14 814,16|690,39 686,39 685,31 687,30 690,31|124,100 121,100 118,96 120,93 126,96|588,80 590,78 596,77 599,79 598,80|12,186 13,182 20,180 16,186|4,74 11,67 14,68 14,70 8,74|136,39 135,35 138,30 140,35 138,39|412,52 402,51 402,47|130,97 130,95 141,96 141,97 136,98|180,10 180,6 182,2 186,5 182,10|95,57 97,51 102,54 100,56|466,81 465,76 468,72 470,77|30,175 32,169 36,169 32,176|694,75 690,76 688,70 691,70|448,4 449,2 458,3 454,7|158,25 153,24 151,20 154,19|473,52 472,52 472,48 469,44 470,42 474,46|207,14 205,14 202,10 204,8 207,8|317,59 320,58 324,62 319,62|338,148 336,146 340,142 342,147|712,35 714,31 722,33 722,35|2,170 4,162 6,166|374,80 370,76 370,73 374,75|298,147 302,143 304,145 303,148|454,17 450,12 452,8 455,14|322,160 318,160 316,156 318,154 320,156|83,25 80,23 80,20 84,21|52,84 44,81 46,79 50,80|391,122 388,122 388,118 389,116 392,119|75,100 70,96 72,92|692,56 696,52 698,54 696,57|355,4 356,2 363,4 362,5|660,80 662,77 666,79 666,80|819,5 820,2 826,4',
  Wd: '302,78 297,74 298,60 296,59 289,64 288,72 284,70 283,71 281,79 272,76 270,74 270,61 274,52 274,37 270,34 264,35 266,31 270,31 270,30 267,29 259,30 263,25 292,25 294,27 290,35 296,39 295,46 290,47 290,41 286,39 280,41 276,47 278,56 280,59 282,68 284,68 287,62 290,59 290,56 295,50 314,47 314,49 310,51 303,59 304,62 308,62 310,64|328,79 326,73 330,71 331,66 328,62 334,59 336,52 334,51 326,58 326,54 320,48 321,40 326,35 322,29 324,26 329,29 330,25 343,25 352,31 356,38 356,42 360,44 360,46 357,49 354,49 352,46 350,52 345,51 342,54 342,57 340,56 338,61 340,74 337,77 333,76|411,133 408,133 404,125 400,126 398,121 384,110 382,100 378,99 374,92 364,88 362,86 364,84 379,85 388,90 404,96 406,101 407,112 405,114 402,111 401,114 412,119 412,124 410,128|583,75 581,79 574,81 572,91 565,90 562,91 558,89 558,86 562,86 558,81 562,76 560,70 556,68 554,71 544,71 542,68 535,65 533,61 535,59 539,64 542,64 544,61 542,54 544,53 552,58 550,62 554,62 555,59 562,64 570,66 572,64 571,61 572,55 576,59 576,64 579,64 584,68|484,80 488,75 488,70 481,66 480,63 485,58 486,49 484,46 478,51 476,51 476,49 480,43 484,42 482,38 477,40 482,37 483,31 480,29 484,25 508,25 508,27 506,30 498,33 492,39 493,41 498,42 498,44 492,44 492,51 490,54 493,65 490,70 492,79|326,136 315,134 310,130 305,121 308,114 304,109 305,104 303,100 299,97 299,94 294,88 283,85 284,83 301,86 302,80 310,86 315,85 319,88 323,96 319,96 314,90 312,90 310,94 310,111 309,114 316,125 322,126 326,133|496,126 496,115 506,112 500,104 509,96 511,97 510,102 520,99 528,101 530,98 532,99 529,103 530,109 527,108 526,112 522,112 516,104 511,110 509,116 516,124 516,127|647,48 646,38 648,33 646,25 674,26 672,35 668,35 656,40 658,46 663,46 664,49 653,50 651,48|262,72 252,64 248,56 244,54 242,50 242,46 245,49 248,49 250,46 246,42 244,44 236,43 238,36 236,28 237,25 246,26 248,35 256,38 252,43 256,51 256,59 262,67|356,151 344,149 344,142 346,138 348,140 351,145 355,144 355,140 352,135 340,128 342,118 336,111 338,108 346,116 346,120 356,122 360,118 367,123 367,125 360,126 346,126 350,132 356,133 362,142 362,145|390,77 387,77 384,74 374,55 363,51 364,44 360,42 362,40 368,36 373,39 374,42 370,45 370,48 379,51 385,59|620,34 605,34 602,38 588,36 585,34 576,35 576,26 589,25 596,32 598,32 604,25 616,25|462,54 459,54 451,45 448,38 442,31 444,25 459,26 455,36 459,44 462,46|302,172 290,167 284,157 284,152 288,158 291,158 290,154 283,147 284,138 301,165|97,216 96,210 102,194 106,198 110,198 111,193 114,193 116,198 107,206 108,210 100,217|231,110 226,109 215,99 215,94 211,89 212,85 216,88 220,94 228,96 228,104|345,70 346,61 352,60 354,57 365,63 360,68 356,68 352,64 352,66 354,74 350,74|488,123 465,119 463,112 466,110 479,114|157,182 154,182 149,176 148,166 143,165 144,162 148,162 151,160 153,162 155,166 154,174 158,177|256,104 248,101 242,96 246,94 244,86 244,82 248,85 248,89 252,94 258,99|649,97 644,89 646,87 654,89 654,84 657,83 658,92 652,97|646,74 641,76 638,76 635,74 632,64 634,60 638,67 647,70|518,44 517,26 520,25 522,26 522,44|456,119 443,118 441,112 444,110 448,111|515,89 512,78 518,75 521,77 522,80 517,83 518,88|526,90 526,86 524,84 524,81 530,72 530,79 528,85 530,89|278,133 274,129 273,126 281,124 282,126 280,133|340,156 335,155 334,152 327,147 327,145 329,144 334,149 338,150|570,41 567,40 568,35 566,32 568,30 573,32|116,180 114,180 110,174 113,168 114,168|416,47 412,47 412,40 413,38 417,41|122,192 118,192 116,188 116,183 121,186|279,155 265,142 268,142|260,132 256,130 254,126 256,124|314,39 310,39 308,36 311,34 314,35|233,98 235,93 241,96 239,98|627,96 626,92 628,88 630,95|248,26 254,25 258,29 250,29|220,27 221,25 232,26 228,28|419,30 420,25 426,27 424,29|520,123 521,116 525,120|548,88 545,84 546,79 548,81|300,116 298,115 297,106 300,109|419,120 417,120 414,117 416,114 418,115|600,72 597,72 595,69 598,68|558,44 554,44 553,41 556,41|412,34 413,30 417,30 416,34|642,54 640,51 644,49 645,53|265,111 262,110 262,106 264,108|54,135 58,135 64,142 62,146 66,146 67,141 78,132 74,125 83,123 88,130 94,132 94,125 102,121 110,121 112,125 118,126 124,132 128,132 129,127 132,124 140,122 143,125 148,125 157,121 158,114 160,108 158,105 148,105 144,111 139,111 131,120 126,120 124,118 126,109 122,106 120,108 120,112 116,117 114,117 112,114 107,115 106,112 97,112 90,106 88,108 87,116 80,117 77,112 73,110 71,104 74,103 74,100 70,94 66,96 70,104 63,106 66,116 62,120 64,130 56,131|216,124 216,116 214,114 216,107 212,100 208,100 204,96 184,94 178,90 168,95 166,100 171,106 170,108 166,109 168,115 172,116 171,110 172,110 174,111 184,111 184,109 181,105 186,100 190,106 194,110 202,112 202,118 212,124|148,34 146,31 138,31 136,28 126,30 118,29 114,30 102,31 100,35 110,41 110,46 119,44 122,41 124,42 123,46 129,48 136,35|56,88 54,78 47,76 49,74 53,74 52,69 45,68 33,73 36,80 44,86 44,89|209,136 204,131 194,129 194,116 190,114 188,116 188,120 191,124 188,128 180,129 179,134 174,132 170,134 176,138 194,135 199,139 204,136|26,131 38,120 35,115 24,114 22,110 18,116 21,120 17,122 17,124 23,131|182,65 180,60 183,57 178,56 175,49 172,50 170,54 165,53 160,56 160,59 164,64|89,90 92,90 96,86 97,89 102,89 112,83 112,80 108,76 102,76|56,52 60,52 65,47 66,41 64,37 67,35 66,31 61,37 60,42 56,49|163,90 161,82 156,83 152,86 158,90|62,89 69,86 66,80 60,84|116,78 119,78 120,75 125,70 120,70|166,125 168,122 164,118 161,123|94,100 97,100 100,96 98,93 92,96|82,39 83,35 80,30 78,35 80,39|88,97 88,95 77,96 77,97 82,98|123,57 121,51 116,54 118,56|166,84 174,81 172,79 168,80|143,100 148,96 146,92',
  Nl: '406,122 392,126 381,102 374,99 368,108 353,90 338,90 334,101 317,91 301,51 322,61 332,85 336,74 346,72 354,86 372,85 388,102 398,94|576,56 565,46 550,49 540,26 552,21 555,11 548,7 532,14 520,6 524,0 573,0 582,10 582,44|162,134 152,142 135,124 126,132 108,122 92,132 78,122 58,120 52,126 46,119 57,120 60,106 88,120 94,107 102,116 126,106 134,118 148,94 154,128|714,32 694,51 685,37 696,31 693,21 670,9 658,23 648,22 660,0 714,0 717,10 708,14|161,88 166,70 188,70 178,48 194,19 213,65 192,77 184,74 172,90|796,40 770,33 749,14 748,0 780,0 784,22 798,29|0,124 4,101 40,90 50,96 48,116 29,106|478,69 448,59 452,48 445,41 449,21 444,14 452,11 450,21 465,28 461,46 472,49|0,225 0,199 13,182 32,178 32,189|89,48 78,31 92,27 88,18 106,18 100,28 116,36|250,137 234,119 240,94 246,109 262,110|300,38 266,40 259,28 286,22|0,172 0,144 24,126 36,130 38,137 16,142|434,140 432,133 440,118 432,88 436,82 450,112|242,91 246,69 272,50 268,64|430,16 412,17 394,0 420,5 430,1|305,10 316,0 334,5 324,22|842,53 828,49 828,36 836,30 853,40|508,43 496,39 492,19 503,12 512,25 505,31|0,18 0,8 9,0 29,5 26,14|632,62 622,52 640,30 643,45|616,70 633,65 648,79 624,81|126,98 120,100 105,80 116,76 128,88|30,32 16,39 7,26 25,24|36,64 43,49 57,58 50,66|192,132 179,119 196,113 200,125|236,28 224,35 209,23 214,19 222,27 231,21|617,11 622,0 639,2 626,15|418,96 408,90 408,72 416,78',
  Wl: '322,29 344,26 357,41 370,38 387,70 358,48 338,60 340,74 328,77|570,92 562,93 553,74 536,65 544,56 582,68|408,131 383,110 370,86 404,98 412,120|320,134 298,114 306,104 295,88 304,82 318,88 306,104|487,70 480,65 484,52 478,40 482,27 499,26|354,152 342,148 348,136 339,128 344,118 364,122 354,130 361,144|618,30 598,39 566,35 576,26|646,46 647,27 673,29 656,41 657,51|254,64 236,42 238,27 248,29|294,46 274,43 260,29 290,27|301,170 289,168 270,146 286,142|500,128 494,116 508,98 514,103 508,112 514,126|300,77 290,60 296,50 306,52|278,79 270,73 274,54 288,65|458,51 442,27 458,29|97,216 100,197 113,194|523,121 515,105 520,100 530,110|281,130 258,132 254,126 268,121|343,69 352,58 362,62 351,72|56,134 66,142 83,124 92,132 110,122 126,132 140,122 160,120 166,126 172,119 161,120 158,106 130,120 124,107 116,116 92,106 84,118 70,94 64,128|218,124 214,101 178,90 168,96 170,116 189,106|92,98 98,100 113,80 102,76 90,88|182,64 175,49 161,58 168,66|26,132 39,119 22,113 18,125',
  Sd: '2,88 0,86 0,77 4,76 5,66 4,60 6,58 8,60 8,69 9,74 6,86|40,66 38,61 39,58 46,57 48,58 43,62 44,66|52,76 46,74 48,66 52,68 54,74|65,48 68,42 74,48 72,49',
}
const rocks = (k: string): XY[][] => (ROCK[k] ?? '').split('|').filter(Boolean).map((p) => p.split(' ').map((c) => c.split(',').map((x) => +x / 10) as XY))

function build(detail: boolean) {
  const alu = new Part(), wood = new Part(), win = new Part(), green = new Part(), grey = new Part(), red = new Part()
  /** The soffits' colours, from the top storey down: blue, then the reds, then the yellow and green ones. */
  const hue = (k: number) => (k < 1 ? win : k < 6 ? red : green)
  const flat = (p: Part, pts: XY[], z: number | ((q: XY) => number), dir: 1 | -1 = 1, inset = 0) => {
    for (const r of inPlan(pts, inset)) face(p, r.map((q) => [...P(q[0], q[1]), typeof z === 'number' ? z : z(q)] as V3), [0, 0, dir])
  }
  const band = (q0: number, q1: number, s0 = -60, s1 = 70): XY[] => [[s0, q0], [s1, q0], [s1, q1], [s0, q1]]
  /** A wall between two points in (s, q), facing right of its direction, cut to the plan. */
  const wall = (p: Part, a: XY, b: XY, z0: number, z1: number, cut = true, inset = THICK) => {
    if (z1 - z0 < 0.02) return
    for (const [c, e] of cut ? lineIn(a, b, inset) : [[a, b]] as [XY, XY][]) { const w = new Wall(P(...c), P(...e)); w.rect(p, 0, w.L, z0, z1) }
  }
  /** A closed bar along a wall: a rail, a post, a mullion. */
  const bar = (p: Part, w: Wall, u0: number, u1: number, z0: number, z1: number, d0: number, d1: number) => {
    w.rect(p, u0, u1, z0, z1, d1)
    face(p, [w.at(u0, z0, d0), w.at(u1, z0, d0), w.at(u1, z1, d0), w.at(u0, z1, d0)], [-w.n[0], -w.n[1], 0])
    for (const [z, k] of [[z0, -1], [z1, 1]]) if (u1 - u0 > 0.12) face(p, [w.at(u0, z, d0), w.at(u1, z, d0), w.at(u1, z, d1), w.at(u0, z, d1)], [0, 0, k])
    if (z1 - z0 > 0.12) for (const [u, k] of [[u0, -1], [u1, 1]]) face(p, [w.at(u, z0, d0), w.at(u, z1, d0), w.at(u, z1, d1), w.at(u, z0, d1)], [w.t[0] * k, w.t[1] * k, 0])
  }
  /** Glazing set on a wall, with a pale frame and its bars in the detail model. */
  const pane = (w: Wall, u0: number, u1: number, z0: number, z1: number, d = 0.06, frame = alu, pitch = 2.1) => {
    w.rect(win, u0, u1, z0, z1, d)
    if (!detail) return
    const k = Math.max(1, Math.round((u1 - u0) / pitch))
    for (let i = 0; i <= k; i++) { const u = u0 + ((u1 - u0) * i) / k; w.rect(frame, Math.max(u0, u - 0.05), Math.min(u1, u + 0.05), z0, z1, d + 0.04) }
    w.rect(frame, u0, u1, z0, z0 + 0.09, d + 0.04); w.rect(frame, u0, u1, z1 - 0.09, z1, d + 0.04)
  }

  // ------------------------------------------------------------ the terraces and the houses on them
  for (let r = 0; r <= 9; r++) flat(wood, band(r ? BACK[r] : 0, BACK[r + 1]), FL(r), 1, THICK)
  /** A house's side: timber, over glass along `glass` of it. */
  const side = (a: XY, b: XY, r: number, glass: number, cut = true) => {
    const t = T(r) - (detail ? 0 : 0.3), f = FL(r), g = T(r) - FASCIA
    for (const [c, e] of cut ? lineIn(a, b, THICK) : [[a, b]] as [XY, XY][]) {
      const w = new Wall(P(...c), P(...e)), u1 = w.L * glass, lo = r === 10 ? f + 0.9 : f
      if (r === 10) w.rect(alu, 0, w.L, -FOOT, lo)
      if (!glass) { w.rect(wood, 0, w.L, lo, t); continue }
      w.rect(wood, 0, w.L, g, t)
      if (u1 < w.L - 0.05) w.rect(wood, u1, w.L, lo, g)
      if (!detail) { w.rect(win, 0, u1, lo, g); continue }
      w.rect(win, 0, u1, lo, g)
      const k = Math.max(1, Math.round(u1 / 1.7))
      for (let i = 0; i <= k; i++) { const u = (u1 * i) / k; w.rect(alu, Math.max(0, u - 0.05), Math.min(u1, u + 0.05), lo, g, 0.03) }
      w.rect(alu, 0, u1, g - 0.1, g, 0.03)
    }
  }
  /**
   * The planter along a roof's edge, as one closed hedge: `o` the edge and
   * `i` the line behind it, both from its start to its end. The low model
   * keeps its top and front.
   */
  const hedge = (o: [XY, XY], i: [XY, XY], z: number, row: number, cut = true, endAt?: number) => {
    const quad: XY[] = [o[0], o[1], i[1], i[0]], lip = 0.3 + 0.1 * ((row * 5) % 4)
    const z0 = detail ? z - lip : z - 0.3, z1 = detail ? z + 0.26 : z, zi = z - 0.1
    for (const r of cut ? inPlan(quad, THICK) : [quad]) {
      face(green, r.map((x) => [...P(...x), z1] as V3), [0, 0, 1])
      const m: XY = [r.reduce((v, x) => v + x[0], 0) / r.length, r.reduce((v, x) => v + x[1], 0) / r.length]
      r.forEach((a, n) => {
        const b = r[(n + 1) % r.length], on = (l: [XY, XY], x: XY) => Math.abs((l[1][0] - l[0][0]) * (x[1] - l[0][1]) - (l[1][1] - l[0][1]) * (x[0] - l[0][0])) < 1e-3 * Math.hypot(l[1][0] - l[0][0], l[1][1] - l[0][1])
        const front = on(o, a) && on(o, b), back = on(i, a) && on(i, b), mitre = (endAt !== 0 && on([o[0], i[0]], a) && on([o[0], i[0]], b)) || (on([o[1], i[1]], a) && on([o[1], i[1]], b))
        if (mitre || (!detail && !front) || Math.hypot(a[0] - b[0], a[1] - b[1]) < 0.02) return
        const w = new Wall(P(...a), P(...b)), c = P(...m), h = w.at(0, 0), out = (h[0] - c[0]) * w.n[0] + (h[1] - c[1]) * w.n[1] >= 0 ? 1 : -1, lo = front ? z0 : back ? zi : z0
        face(green, [w.at(0, lo), w.at(w.L, lo), w.at(w.L, z1), w.at(0, z1)], [w.n[0] * out, w.n[1] * out, 0])
        if (detail && front) face(green, [w.at(0, z0), w.at(w.L, z0), w.at(w.L, z0, -out * 0.12), w.at(0, z0, -out * 0.12)], [0, 0, -1])
      })
    }
  }
  const O = detail ? 0.1 : 0, top = (r: number) => T(r) - (detail ? 0.1 : 0)
  /** Where a house is cut by a front, its timber shows over the parapet there. */
  const exposed = (pts: XY[], z: number) => {
    for (const poly of inPlan(pts, THICK)) poly.forEach((a, i) => {
      const b = poly[(i + 1) % poly.length], A0 = P(...a), B0 = P(...b), l = Math.hypot(A0[0] - B0[0], A0[1] - B0[1]); if (l < 0.05) return
      for (const f of FRONTS) {
        const w = wallOf(f), pos = (p: XY) => [(p[0] - w.a[0]) * w.t[0] + (p[1] - w.a[1]) * w.t[1], (p[0] - w.a[0]) * w.n[0] + (p[1] - w.a[1]) * w.n[1]], x = pos(A0), y = pos(B0)
        if (Math.abs(x[1] + THICK) > 0.02 || Math.abs(y[1] + THICK) > 0.02) continue
        const U = (v: number) => (f.rev ? w.L - v : v), u0 = Math.min(U(x[0]), U(y[0])), u1 = Math.max(U(x[0]), U(y[0]))
        const cuts = [u0, ...f.top.map((s) => s[0]).filter((s) => s > u0 && s < u1), u1]
        for (let k = 0; k + 1 < cuts.length; k++) {
          const t = topAt(f, (cuts[k] + cuts[k + 1]) / 2); if (z < t + 0.03 || cuts[k + 1] - cuts[k] < 0.02) continue
          w.rect(wood, Math.min(U(cuts[k]), U(cuts[k + 1])), Math.max(U(cuts[k]), U(cuts[k + 1])), t - 0.3, z, -THICK - (detail ? 0.04 : 0))
        }
      }
    })
  }
  for (let r = 1; r <= 10; r++) {
    const b = BACK[r], f = FRONT[r], cut = r < 10, z = T(r), h = HEDGE, y = b + DEEP
    const list = HOUSES[r].map((a) => (typeof a === 'number' ? [a, a + WIDE] : a) as XY), w = WEST[r], n = NORTH[r]
    for (const [a, e] of list) {
      side([a, f], [e, f], r, 1, cut); side([e, f], [e, y], r, 0, cut)
      if (detail && cut) { side([a, y], [a, f - 2.6], r, 0); side([a, f - 2.6], [a, f], r, 1) } else side([a, y], [a, f], r, 0, cut) // glass wraps the west corner
      const roof: XY[] = [[a + h, y - h], [e - h, y - h], [e - h, f - h], [a + h, f - h]]
      if (cut) flat(grey, roof, top(r), 1, THICK); else face(grey, roof.map((x) => [...P(...x), top(r)] as V3), [0, 0, 1])
      hedge([[a - O, r === 10 && a === 0.6 ? y - h : y + O], [a - O, f + O]], [[a + h, y - h], [a + h, f - h]], z, r, cut, r === 10 && a === 0.6 ? 0 : undefined)
      hedge([[a - O, f + O], [e + O, f + O]], [[a + h, f - h], [e - h, f - h]], z, r, cut)
      hedge([[e + O, f + O], [e + O, y + O]], [[e - h, f - h], [e - h, y - h]], z, r, cut)
      if (cut) exposed([[a, y], [e, y], [e, f], [a, f]], z)
    }
    // The bar joins the houses of a row.
    const ends = [...list, ...(w ? [[w[1], w[0]] as XY] : []), ...(n ? [[n[0], n[1]] as XY] : [])].sort((p, q) => p[0] - q[0])
    const gaps: [number, number, boolean, boolean][] = []
    for (let i = 0; i + 1 < ends.length; i++) if (ends[i + 1][0] - ends[i][1] > 0.3) gaps.push([ends[i][1], ends[i + 1][0], true, true])
    if (r === 10) gaps.push([15.3, 21.5, true, false])
    else {
      if (!w) gaps.unshift([-60, ends[0][0], false, true])
      if (!n) gaps.push([ends[ends.length - 1][1], 70, true, false])
    }
    for (const [g0, g1, m0, m1] of gaps) {
      side([g0, y], [g1, y], r, 0.6, cut)
      hedge([[g0 + (m0 ? O : 0), y + O], [g1 - (m1 ? O : 0), y + O]], [[g0 - (m0 ? h : 0), y - h], [g1 + (m1 ? h : 0), y - h]], z, r, cut)
    }
    const m0 = w ? w[0] : -60, m1 = n ? n[0] : 70 // between the turned end houses
    if (cut) { flat(grey, band(b, y - h, m0, m1), top(r), 1, THICK); wall(wood, [70, b], [-60, b], FL(r - 1), top(r)); exposed(band(b, y, m0, m1), z) } else {
      face(grey, band(b, y - h, 0.6, 21.5).map((x) => [...P(...x), top(r)] as V3), [0, 0, 1])
      wall(alu, [21.5, y], [21.5, b], -FOOT, 0.9, false); wall(wood, [21.5, y], [21.5, b], 0.9, z, false); wall(wood, [0.6, b], [0.6, y - h], -FOOT, z, false); wall(wood, [0.6, y - h], [0.6, y], -FOOT, z - (detail ? 0 : 0.3), false)
      // The lowest terrace's edge, with its planter wall.
      wall(alu, [WE, b], [22, b], -FOOT, FL(9), false); wall(wood, [WE, b], [22, b], FL(9), top(r), false); wall(wood, [22, b - THICK], [WE, b - THICK], FL(9), top(r), false)
      face(wood, band(b - THICK, b, WE, 22).map((x) => [...P(...x), top(r)] as V3), [0, 0, 1])
    }
    // The end houses, turned to the fronts.
    const turned = (inner: number, outer: number, u: number, fr: Front, s: 1 | -1) => {
      const c = sq(at(fr, u, 0, -THICK))
      const m = (p: XY, a: XY, e: XY) => { // the inner corner of the planter at p, between the edges from a and to e
        const d1 = [p[0] - a[0], p[1] - a[1]], d2 = [e[0] - p[0], e[1] - p[1]], l1 = Math.hypot(...d1), l2 = Math.hypot(...d2), n1 = [d1[1] / l1, -d1[0] / l1], n2 = [d2[1] / l2, -d2[0] / l2], k = 1 + n1[0] * n2[0] + n1[1] * n2[1]
        return (g: number): XY => [p[0] + ((n1[0] + n2[0]) * -g * s) / k, p[1] + ((n1[1] + n2[1]) * -g * s) / k]
      }
      const o: XY = [outer, f], i: XY = [inner, f], j: XY = [inner, y]
      const mc = m(c, [2 * c[0] - o[0], 2 * c[1] - o[1]], o), mo = m(o, c, i), mi = m(i, o, j)
      const ic = mc(h), io = mo(h), ii = mi(h), ij: XY = [inner + s * h, y - h]
      const sg = O ? -O : 0, cc: XY = [ic[0] + (ic[0] - io[0]) * 0.6, ic[1] + (ic[1] - io[1]) * 0.6], oo: XY = [mc(sg)[0] + (mc(sg)[0] - mo(sg)[0]) * 0.6, mc(sg)[1] + (mc(sg)[1] - mo(sg)[1]) * 0.6]
      hedge([oo, mo(sg)], [cc, io], z, r); hedge([mo(sg), mi(sg)], [io, ii], z, r); hedge([mi(sg), [inner - s * O, y + O]], [ii, ij], z, r)
      const nx = io[1] - cc[1], ny = cc[0] - io[0], inside = (x: XY) => ((x[0] - io[0]) * nx + (x[1] - io[1]) * ny) * (((inner - io[0]) * nx + (b - io[1]) * ny) > 0 ? 1 : -1)
      for (const [q0, q1, e] of [[b, y - h, inner], [y - h, f - h, inner + s * h]]) flat(grey, clip(band(q0, q1, Math.min(e, e + s * 40), Math.max(e, e + s * 40)), inside), top(r), 1, THICK)
      const go = (p: XY, q: XY, g: number) => (s < 0 ? side(p, q, r, g, false) : side(q, p, r, g, false))
      go(c, o, 1); go(o, i, 1); go(i, j, 0)
    }
    if (w) turned(w[0], w[1], w[2], W, -1)
    if (n) turned(n[0], n[1], n[2], N, 1)
  }
  { // the top of the hill: two storeys at the north-west corner under a plain roof
    const c = sq(at(N, 17.14, 0, -THICK)), d = sq(at(W, 17.14, 0, -THICK)), t = T(0)
    const o: XY[] = [d, [-9, FRONT[0]], [5.5, FRONT[0]], c]
    flat(grey, [[0, -5], [-40, 5], ...o, [40, 5]].map((x) => x as XY), t - 0.1, 1, THICK)
    for (let i = 0; i < 3; i++) {
      const w = new Wall(P(...o[i]), P(...o[i + 1]))
      w.rect(wood, 0, w.L, t - 0.95, t); w.rect(wood, 0, w.L, t - 3.4, t - 2.6)
      face(wood, [w.at(0, t - 0.1, -THICK), w.at(w.L, t - 0.1, -THICK), w.at(w.L, t, -THICK), w.at(0, t, -THICK)], [-w.n[0], -w.n[1], 0]); face(wood, [w.at(0, t), w.at(w.L, t), w.at(w.L, t, -THICK), w.at(0, t, -THICK)], [0, 0, 1])
      for (const [z0, z1] of [[FL(0), t - 3.4], [t - 2.6, t - 0.95]]) {
        w.rect(win, 0, w.L, z0, z1)
        if (detail) { const k = Math.round(w.L / 2.1); for (let j = 0; j <= k; j++) { const u = (w.L * j) / k; w.rect(alu, Math.max(0, u - 0.05), Math.min(w.L, u + 0.05), z0, z1, 0.04) } }
      }
    }
  }

  // ------------------------------------------------------------ the aluminium fronts
  for (const fr of FRONTS) {
    const w = wallOf(fr), L = w.L, U = (u: number) => (fr.rev ? L - u : u)
    const R = (p: Part, u0: number, u1: number, z0: number, z1: number, d = 0) => w.rect(p, Math.min(U(u0), U(u1)), Math.max(U(u0), U(u1)), z0, z1, d)
    const bays = (fr.bay ?? []).map(([u0, u1, k, plan]) => ({ u0, u1, k, open: plan === 'point', wedge: plan === 'wedge', z0: B(k), sill: B(k) + (fr === E ? 1.5 : 0.72), z1: B(k - 1) - (plan === 'point' ? 0 : 0.1) }))
    const cuts = [...new Set([0, ...fr.top.map((x) => x[0]), ...fr.bot.map((x) => x[0]), ...bays.flatMap((b) => [b.u0, b.u1]), L])].filter((x) => x <= L + 0.001).sort((a, b) => a - b)
    for (let i = 0; i + 1 < cuts.length; i++) {
      const u0 = cuts[i], u1 = cuts[i + 1], m = (u0 + u1) / 2; if (u1 - u0 < 0.03) continue
      const t = topAt(fr, m); let z = botAt(fr, m)
      for (const b of bays.filter((v) => m > v.u0 && m < v.u1).sort((x, y) => x.z0 - y.z0)) { R(alu, u0, u1, z, b.sill); z = b.z1 }
      R(alu, u0, u1, z, t)
      face(alu, [w.at(U(u0), Math.max(z, t - 3.4), -THICK), w.at(U(u1), Math.max(z, t - 3.4), -THICK), w.at(U(u1), t, -THICK), w.at(U(u0), t, -THICK)], [-w.n[0], -w.n[1], 0])
      face(alu, [w.at(U(u0), t), w.at(U(u1), t), w.at(U(u1), t, -THICK), w.at(U(u0), t, -THICK)], [0, 0, 1])
      if (detail && i < cuts.length - 1 && u1 - u0 > 1) R(grey, u0, u1, t - 0.98, t - 0.93, 0.04) // the sheets' joint under the roof line
    }
    // The parapet's end where the front steps down.
    for (let i = 0; i + 1 < fr.top.length; i++) {
      const a = T(fr.top[i][1]) + RIM, b = T(fr.top[i + 1][1]) + RIM, u = fr.top[i][0], k = (a > b ? 1 : -1) * (fr.rev ? -1 : 1)
      face(alu, [w.at(U(u), Math.min(a, b)), w.at(U(u), Math.max(a, b)), w.at(U(u), Math.max(a, b), -THICK), w.at(U(u), Math.min(a, b), -THICK)], [w.t[0] * k, w.t[1] * k, 0])
    }
    if (fr === W) face(alu, [w.at(L, T(5) + RIM), w.at(L, T(4) + RIM), w.at(L, T(4) + RIM, -THICK), w.at(L, T(5) + RIM, -THICK)], [w.t[0], w.t[1], 0])
    // The planters hang over the parapets.
    if (detail && fr !== KE) for (let i = 0; i < fr.top.length; i++) {
      const u0 = (i ? fr.top[i - 1][0] : 0) + 0.5, u1 = fr.top[i][0] - 0.35, t = T(fr.top[i][1]) + RIM; if (fr.top[i][1] === 0 || u1 - u0 < 2) continue
      const p = Math.min(U(u0), U(u1)), q = Math.max(U(u0), U(u1)); w.box(green, p, q, t - 0.14, t + 0.16, -0.5, 0.08)
      face(green, [w.at(p, t - 0.14, -0.5), w.at(q, t - 0.14, -0.5), w.at(q, t + 0.16, -0.5), w.at(p, t + 0.16, -0.5)], [-w.n[0], -w.n[1], 0])
    }

    // Balconies: a slab with a white upstand, a railing, a glazed back wall and a ceiling; on the west and south
    // fronts the slab ends in a point, along the row's own slant, with its end open.
    for (const b of bays) {
      const D = b.wedge ? (b.u1 - b.u0) * 0.31 : BALCONY, dir: XY = b.open ? SX : [-w.n[0], -w.n[1]], along = dir[0] * w.t[0] + dir[1] * w.t[1], deep = -(dir[0] * w.n[0] + dir[1] * w.n[1])
      const len = D / deep, ux = (u: number, d: number) => (fr.rev ? L - u : u) + 0 * d
      const pt = (u: number, d: number, z: number): V3 => w.at(ux(u, d), z, -d)
      const back = b.u0 + (b.open ? along * len : 0), z0 = b.sill, zc = b.z1, q = (p: Part, v: V3[], o: V3) => face(p, v, o)
      const D1 = b.wedge ? 0 : D, plan: XY[] = [[b.u0, 0], [b.u1, 0], [b.u1, D], ...(b.wedge ? [] : [[back, D] as XY])]
      q(grey, plan.map(([u, d]) => pt(u, d, z0)), [0, 0, 1]); q(grey, plan.map(([u, d]) => pt(u, d, zc)), [0, 0, -1])
      const lined = fr === S2 && b.k === 8, end = lined ? wood : alu, t: XY = fr.rev ? [-w.t[0], -w.t[1]] : w.t
      q(end, [pt(b.u1, 0, z0), pt(b.u1, D, z0), pt(b.u1, D, zc), pt(b.u1, 0, zc)], [-t[0], -t[1], 0])
      if (!b.open && !b.wedge) q(end, [pt(b.u0, 0, z0), pt(b.u0, D, z0), pt(b.u0, D, zc), pt(b.u0, 0, zc)], [t[0], t[1], 0])
      { const p0 = pt(back, D1, 0), p1 = pt(b.u1, D, 0), v = fr.rev ? new Wall([p1[0], p1[1]], [p0[0], p0[1]]) : new Wall([p0[0], p0[1]], [p1[0], p1[1]])
        if (lined) { v.rect(wood, 0, v.L, z0, zc); pane(v, v.L * 0.42, v.L * 0.72, z0 + 0.05, zc - 0.15) } else { v.rect(win, 0, v.L, z0, zc); if (detail) { const k = Math.max(2, Math.round(v.L / 1.8)); for (let i = 0; i <= k; i++) { const u = (v.L * i) / k; v.rect(alu, Math.max(0, u - 0.05), Math.min(v.L, u + 0.05), z0, zc, 0.04) } v.rect(alu, 0, v.L, zc - 0.16, zc, 0.04) } } }
      if (detail && fr !== E) {
        const rail = (v: Wall, u0: number, u1: number) => {
          bar(alu, v, u0, u1, z0 + 0.93, z0 + 1.01, -0.1, -0.02)
          if (fr === S && b.k < 7) { bar(alu, v, u0, u1, z0 + 0.1, z0 + 0.86, -0.08, -0.04); return } // canvas behind the rails
          const k = Math.round((u1 - u0) / 0.42); for (let i = 0; i <= k; i++) { const u = u0 + 0.02 + ((u1 - u0 - 0.08) * i) / k; bar(alu, v, u, u + 0.045, z0, z0 + 0.93, -0.085, -0.04) }
        }
        rail(w, Math.min(U(b.u0), U(b.u1)) + 0.06, Math.max(U(b.u0), U(b.u1)))
        if (b.open) { const p0 = pt(b.u0, 0, 0), v = new Wall([p0[0] + SX[0] * len, p0[1] + SX[1] * len], [p0[0], p0[1]]); rail(v, 0, v.L - 0.06) }
      }
    }
    // Windows and doors.
    for (const [u0, u1, k] of fr.win) pane(w, Math.min(U(u0), U(u1)), Math.max(U(u0), U(u1)), floorOf(k) + 0.76, floorOf(k) + 2.8)
    for (const [u0, u1, k] of fr.door ?? []) {
      const p = hue(k - 1), z0 = floorOf(k) + (k === 9 ? 0.55 : 0.76), z1 = floorOf(k) + 2.8, x = Math.min(U(u0), U(u1)), y = Math.max(U(u0), U(u1)), f = 0.13
      if (!detail) { w.rect(p, x, y, z0, z1, 0.06); continue }
      w.rect(win, x, y, z0, z1, 0.06)
      const m = (x + y) / 2, c = p === win ? alu : p
      for (const [a, e, l, h] of [[x, x + f, z0, z1], [m - f / 2, m + f / 2, z0, z1], [y - f, y, z0, z1], [x, y, z0, z0 + f], [x, y, z1 - f, z1]]) w.rect(c, a, e, l, h, 0.1)
    }
  }

  // ------------------------------------------------------------ under the houses: each storey's underside in its own colour, and its uphill face
  const gk = sq(K), ge = sq(at(E, 43)), before = (p: XY) => (gk[1] + ((ge[1] - gk[1]) * (p[0] - gk[0])) / (ge[0] - gk[0])) - p[1]
  STEPS.forEach((Q, h) => Q.forEach((q0, k) => {
    const s0 = h ? MID : -60, s1 = h ? 70 : MID
    flat(hue(k), clip(band(q0, Q[k + 1] ?? 99, s0, s1), before), B(k), -1)
    if (!k) return
    const p = hue(k - 1), z0 = B(k), z1 = B(k - 1)
    for (const [c, e] of lineIn([s1, q0], [s0, q0])) {
      const w = new Wall(P(...c), P(...e)), open = !h && k < 8 // the open end of a balcony
      const u1 = open ? w.L - openLen(k < 5 ? W : S) : w.L
      if (h) { // an access gallery behind glass, over its coloured edge
        const sill = z0 + 0.85
        w.rect(p, 0, w.L, z0, sill); w.rect(win, 0, w.L, sill, z1)
        if (detail) { const m = p === win ? alu : p, n = Math.round(w.L / 2.4); for (let i = 0; i <= n; i++) { const u = (w.L * i) / n; w.rect(m, Math.max(0, u - 0.05), Math.min(w.L, u + 0.05), sill, z1, 0.05) } w.rect(m, 0, w.L, sill, sill + 0.09, 0.05) }
      } else { const m = Math.max(0, w.L - 14); w.rect(grey, 0, m, z0, z1); w.rect(p, m, u1, z0, z1); if (open) w.rect(p, u1, w.L, z0, z0 + 0.72) }
    }
  }))
  { // where the two halves' levels differ, the lower one's side
    const qs = [...STEPS[0], ...STEPS[1]].sort((a, b) => a - b), lev = (h: number, q: number) => STEPS[h].filter((x) => x <= q).length - 1
    for (let i = 1; i + 1 < qs.length; i++) {
      const m = (qs[i] + qs[i + 1]) / 2, a = lev(0, m), b = lev(1, m); if (a === b) continue
      const w = a > b ? new Wall(P(MID, qs[i + 1]), P(MID, qs[i])) : new Wall(P(MID, qs[i]), P(MID, qs[i + 1]))
      const o = a > b ? SX : [-SX[0], -SX[1]], v = w.n[0] * o[0] + w.n[1] * o[1] > 0 ? w : new Wall(w.b, w.a)
      v.rect(grey, 0, v.L, B(Math.max(a, b)), B(Math.min(a, b)))
    }
  }
  { const w = new Wall(P(...ge), P(...gk)); w.rect(grey, 0, w.L, -FOOT, B(8)) } // the ground storey's back, behind the parked cars
  flat(grey, band(0, 75.8), (p) => SCREEN(p[1]) - 1.15, 1, 0.12); flat(grey, band(0, 75.8), (p) => SCREEN(p[1]) - 1.3, -1, 0.12); wall(grey, [-60, 75.8], [70, 75.8], SCREEN(75.8) - 1.3, SCREEN(75.8) - 1.15, true, 0.12) // the car park's top deck
  flat(grey, clip(band(30, 99), before), -0.02, 1, 0.12)

  // ------------------------------------------------------------ the car park's screens of perforated aluminium, with the mountain
  const screen = (w: Wall, rev: boolean, us0: number, us1: number, low: (u: number) => number, key: string, off: number, ends: [boolean, boolean], breaks: number[] = []) => {
    const U = (u: number) => (rev ? w.L - u : u), topOf = (u: number) => SCREEN(sq(w.at(U(u), 0))[1]), ridge = RIDGE[key]
    const rz = (u: number) => { for (let k = 0; k + 1 < ridge.length; k++) if (u <= ridge[k + 1][0] + 1e-6) return ridge[k][1] + ((ridge[k + 1][1] - ridge[k][1]) * (u - ridge[k][0])) / (ridge[k + 1][0] - ridge[k][0]); return -99 }
    const us = [...new Set([us0, ...ridge.map((r) => r[0]), ...breaks, us1])].filter((u) => u >= us0 && u <= us1).sort((a, b) => a - b)
    for (let i = 0; i + 1 < us.length; i++) {
      const a = us[i], b = us[i + 1], ra = Math.max(low(a), Math.min(topOf(a), rz(a))), rb = Math.max(low(b), Math.min(topOf(b), rz(b)))
      w.poly(alu, [[U(a), low(a)], [U(b), low(b)], [U(b), rb], [U(a), ra]]); w.poly(grey, [[U(a), ra], [U(b), rb], [U(b), topOf(b)], [U(a), topOf(a)]])
    }
    const bs = [us0, ...breaks, us1]
    for (let i = 0; i + 1 < bs.length; i++) {
      const a = bs[i], b = bs[i + 1]
      face(grey, [w.at(U(a), low(a), -0.2), w.at(U(b), low(b), -0.2), w.at(U(b), topOf(b), -0.2), w.at(U(a), topOf(a), -0.2)], [-w.n[0], -w.n[1], 0])
      face(alu, [w.at(U(a), topOf(a)), w.at(U(b), topOf(b)), w.at(U(b), topOf(b), -0.2), w.at(U(a), topOf(a), -0.2)], [0, 0, 1])
      face(alu, [w.at(U(a), low(a)), w.at(U(b), low(b)), w.at(U(b), low(b), -0.2), w.at(U(a), low(a), -0.2)], [0, 0, -1])
    }
    ;[us0, us1].forEach((u, i) => { if (ends[i] && topOf(u) > low(u) + 0.05) face(alu, [w.at(U(u), low(u)), w.at(U(u), topOf(u)), w.at(U(u), topOf(u), -0.2), w.at(U(u), low(u), -0.2)], [w.t[0] * (i ? 1 : -1) * (rev ? -1 : 1), w.t[1] * (i ? 1 : -1) * (rev ? -1 : 1), 0]) })
    for (const p of rocks(key + (detail ? 'd' : 'l'))) for (const t of ears(p)) w.poly(grey, t.map(([u, z]) => [U(u), z] as XY), off)
    if (detail) { // the sheets' joints, and the rail along the top
      for (let z = 1.9; z < topOf(us0) - 1; z += 1.5) {
        let run: number[] = []
        const put = () => { if (run.length && run[1] - run[0] > 2) w.rect(grey, Math.min(U(run[0]), U(run[1])), Math.max(U(run[0]), U(run[1])), z, z + 0.05, 0.03) ; run = [] }
        for (let u = us0; u <= us1; u += 0.25) { if (low(u) < z - 0.2 && Math.min(topOf(u), rz(u)) > z + 0.2) run = run.length ? [run[0], u] : [u, u]; else put() }
        put()
      }
      w.poly(alu, [[U(us0), topOf(us0) - 0.12], [U(us1), topOf(us1) - 0.12], [U(us1), topOf(us1)], [U(us0), topOf(us0)]], 0.05)
    }
  }
  const wN = wallOf(N), wW = wallOf(W), wS = wallOf(S), wE = wallOf(E)
  const nLow = (u: number) => (u < 5.8 ? 2.6 - (2.5 * u) / 5.8 : 0.1), sTop = (u: number) => SCREEN(sq(wS.at(u, 0))[1])
  screen(wN, true, 0, wN.L, nLow, 'N', 0.06, [false, true], [5.8])
  screen(wW, false, 0, wW.L, () => 2.6, 'W', 0.06, [false, false])
  const RAMP = 20.4, foot = 31.6
  screen(wS, false, 0, foot, (u) => (u < RAMP - 0.01 ? 2.6 : Math.max(-0.1, sTop(u) - 2.1)), 'S', 0.06, [false, true], [RAMP - 0.06, RAMP])
  screen(wE, true, 0, 20, () => 0.1, 'E', 0.06, [true, true])
  if (detail) for (const x of [0.75, 2.75]) for (const [a, e, l, h] of [[0, 1.45, 4.95, 5.4], [0, 0.42, 4.2, 4.95], [0, 1.45, 3.95, 4.4], [1.03, 1.45, 3.05, 3.95], [0, 1.1, 2.95, 3.35]]) wS.rect(grey, x + a, x + e, l, h, 0.1) // number 55
  { // under the screens: shops along the quay, the car park's mouth on the south, a plinth on the north
    const back = (w: Wall, u0: number, u1: number, z0: number, z1: number, d: number) => face(grey, [w.at(u0, z0, d), w.at(u1, z0, d), w.at(u1, z1, d), w.at(u0, z1, d)], [-w.n[0], -w.n[1], 0])
    wW.rect(win, 0, wW.L, -0.1, 2.6, -0.25); wW.rect(grey, 0, wW.L, -FOOT, -0.1, -0.25)
    face(grey, [wW.at(0, 2.6), wW.at(wW.L, 2.6), wW.at(wW.L, 2.6, -0.25), wW.at(0, 2.6, -0.25)], [0, 0, -1])
    const n = detail ? 15 : 8; for (let i = 0; i <= n; i++) { const u = 0.3 + ((wW.L - 0.6) * i) / n; if (detail) { wW.rect(grey, u - 0.3, u + 0.3, -FOOT, 2.6, -0.12); for (const k of [-1, 1]) face(grey, [wW.at(u + 0.3 * k, -FOOT, -0.12), wW.at(u + 0.3 * k, 2.6, -0.12), wW.at(u + 0.3 * k, 2.6, -0.25), wW.at(u + 0.3 * k, -FOOT, -0.25)], [wW.t[0] * k, wW.t[1] * k, 0]) } else wW.rect(grey, u - 0.3, u + 0.3, -FOOT, 2.6, -0.19) }
    if (detail) for (let i = 0; i < n; i++) { const u = 0.3 + ((wW.L - 0.6) * (i + 0.5)) / n; wW.rect(alu, u - 0.05, u + 0.05, -0.1, 2.6, -0.2) }
    // The car park's mouth: a deep dark bay behind concrete piers.
    const M = 4.5; wS.rect(win, 0.3, RAMP, -0.02, 2.6, -M); back(wS, 0, RAMP, -FOOT, 2.6, -M - 0.1)
    face(grey, [wS.at(0.3, 2.6), wS.at(RAMP, 2.6), wS.at(RAMP, 2.6, -M), wS.at(0.3, 2.6, -M)], [0, 0, -1]); face(grey, [wS.at(0, -0.02), wS.at(RAMP, -0.02), wS.at(RAMP, -0.02, -M), wS.at(0, -0.02, -M)], [0, 0, 1]); wS.rect(grey, 0, RAMP, -FOOT, -0.02, -0.02)
    for (const [u, k] of [[0.3, 1], [RAMP, -1]]) face(grey, [wS.at(u, -FOOT), wS.at(u, 2.6), wS.at(u, 2.6, -M), wS.at(u, -FOOT, -M)], [wS.t[0] * k, wS.t[1] * k, 0])
    face(grey, [wS.at(RAMP + 0.1, -FOOT), wS.at(RAMP + 0.1, 2.6), wS.at(RAMP + 0.1, 2.6, -M - 0.1), wS.at(RAMP + 0.1, -FOOT, -M - 0.1)], [wS.t[0], wS.t[1], 0])
    for (const u of [0.55, 7.6, 10.6, 16.4]) { wS.rect(grey, u - 0.35, u + 0.35, -FOOT, 2.6, -0.05); for (const k of [-1, 1]) face(grey, [wS.at(u + 0.35 * k, -FOOT, -0.05), wS.at(u + 0.35 * k, 2.6, -0.05), wS.at(u + 0.35 * k, 2.6, -0.75), wS.at(u + 0.35 * k, -FOOT, -0.75)], [wS.t[0] * k, wS.t[1] * k, 0]) }
    { const p = wW.at(wW.L, 0, -0.12), q = wS.at(0.2, 0, -0.05); new Wall([p[0], p[1]], [q[0], q[1]]).rect(grey, 0, Math.hypot(q[0] - p[0], q[1] - p[1]), -FOOT, 2.6) }
    // The north plinth, with the shopfront's end showing at the corner.
    wN.poly(grey, [[wN.L - 5.8, -FOOT], [wN.L, -FOOT], [wN.L, 2.6], [wN.L - 5.8, 0.1]], -0.1); wN.rect(grey, 0, wN.L - 5.8, -FOOT, 0.1, -0.1); back(wN, 0, wN.L, -FOOT, 0.3, -0.2); back(wN, wN.L - 5.8, wN.L, 0.1, 2.6, -0.2)
    wE.rect(grey, wE.L - 20, wE.L, -FOOT, 0.1, -0.1); back(wE, wE.L - 20, wE.L, -FOOT, 0.1, -0.2); back(wW, 0, wW.L, -FOOT, 2.6, -0.5)
    { const u = wE.L - 20; face(grey, [wE.at(u, -FOOT, -0.1), wE.at(u, 0.1, -0.1), wE.at(u, 0.1, -0.2), wE.at(u, -FOOT, -0.2)], [-wE.t[0], -wE.t[1], 0]) }
    // Concrete columns hold the houses over the car park.
    const put = (f: Front, u: number, d: number, h = 0.45) => { const p = at(f, u, 0, -d), c = sq(p), k = STEPS[c[0] < MID ? 0 : 1].filter((q) => q <= c[1]).length - 1, r = ([[-h, -h], [h, -h], [h, h], [-h, h]] as XY[]).map(([a, b]) => [p[0] + a, p[1] + b] as XY); grey.loft([up(r, -FOOT), up(r, B(k))]) }
    for (const u of [13.4, 27.6, 41.2, 54.7, 67.8, 80.4]) put(N, u, 1.7)
    for (const u of [23.5, 29.5]) put(S, u, 1.8)
    for (const u of [2.6, 9, 20.5, 26.5]) put(S2, u, 1.6)
    for (const u of [7, 18.6, 28, 38]) put(E, u, 1.8)
    for (const [q, h] of [[[[-34, 62], [30, 62], [30, 78], [-34, 78]], 5.4], [[[-12, 80], [28, 80], [28, 88], [-6, 88]], 2.4]] as [XY[], number][]) { const core = q.map((x) => P(...x)).reverse(); grey.loft([up(core, -FOOT), up(core, h)]); grey.cap(up(core, h), true) }
  }

  for (const p of [alu, wood, win, green, grey, red]) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] += FOOT
  const lit = (_p: V3, n: V3) => (n[2] < -0.5 ? 0.85 : Math.abs(n[2]) < 0.5 ? 0.45 : 0)
  return [
    { part: alu, material: finish('aluminium', 0xd9dddf) },
    { part: wood, material: finish('weathered-hardwood', 0x887868) },
    { part: win, material: PALETTE.window },
    { part: green, material: finish('terrace-planting', 0x7f8a50) },
    { part: grey, material: finish('screen-grey', 0x979da0) },
    { part: red, material: { ...finish('soffit-red', 0xb5452f), floodlight: lit } },
  ]
}

const extras = { title: 'VM Bjerget (The Mountain), Copenhagen', generator: 'generators/copenhagen-vm-bjerget.ts' }
if (import.meta.main) {
  ship('copenhagen-vm-bjerget', 'copenhagen-vm-bjerget', build(false), extras, 5_000, 250_000)
  ship('copenhagen-vm-bjerget', 'copenhagen-vm-bjerget.detail', build(true), extras, 40_000, 1_500_000)
}
