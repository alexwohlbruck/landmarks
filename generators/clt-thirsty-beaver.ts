/**
 * Thirsty Beaver Saloon, 1225 Central Avenue, Plaza Midwood, Charlotte —
 * procedural, CC0-1.0.
 * bun generators/clt-thirsty-beaver.ts   (writes the low and the detail GLB)
 *
 * The one-storey honky-tonk (opened 2008) whose landlord would not sell, so
 * the Overton Row apartments (2018-2025) were built round it in a horseshoe.
 * A plain flat-roofed box of buff brick, about 6.5 × 18 m, end-on to Central
 * Avenue. What makes it itself, each drawn as plain geometry:
 *  - the street front: buff brick, a dark wooden fascia over a silver
 *    flashing strip, the big yellow "Thirsty Beaver Saloon" board centred
 *    over the door, the door and two barred windows either side;
 *  - the east flank painted orange, with the beaver mural near the front
 *    corner: a brown beaver in a white cowboy hat and blue boots, one paw
 *    raised, an emptied tankard in the other, a big dark tail behind (flat
 *    shapes on the wall);
 *  - the roof stepping down a little halfway back.
 *
 * Map frame: x across the front (east +), y back from Central Avenue
 * (bearing 10.4, the outline's long axis), z up, metres. The front faces
 * Central Avenue at 190°. Origin = centroid of OSM way/323198175,
 * lng -80.8173163, lat 35.2213364.
 *
 * Evidence:
 *  - OSM way/323198175 (name, wikidata Q123524350, no height): 6.47 × 18.38 m.
 *  - Lidar, USGS 3DEP USGS_LPC_NC_Phase4_Mecklenburg_2016 (flown 2016-17),
 *    0.5 m grid sampled in this frame: footprint 6 × 19 m, about 0.5 m east
 *    and 1.3 m south of the OSM outline (OSM kept, it is what the map
 *    hides); roof 5.3 m above ground_min (213.89 m) over the front half and
 *    4.5 m over the back half, the step about midway; ground 0.8-1.2 m on
 *    the west side, 1.7-1.8 m on the east and at the front. y = 0 is
 *    ground_min + 1.1 m (the west side).
 *  - Published: Wikipedia "Thirsty Beaver" — one storey, 1,200 sq ft
 *    (111 m²; the outline is 119 m²), opened 2008; "on an orange side of the
 *    building is a large beaver ... wearing a cowboy hat and boots".
 *  - Photos (Wikimedia Commons):
 *    · "Thirsty beaver.jpg", David D'Agostino, CC BY-SA 4.0 — the front
 *      head-on from the patio: the layout of the front, measured on it at
 *      6.47 m wide (102 px/m).
 *      https://commons.wikimedia.org/wiki/File:Thirsty_beaver.jpg
 *    · "Side view of the Thirsty Beaver.jpg" and "The Thirsty Beaver.jpg",
 *      David D'Agostino, CC BY-SA 4.0 — front and the orange east flank
 *      from the south-east; the mural's height and position.
 *      https://commons.wikimedia.org/wiki/File:Side_view_of_the_Thirsty_Beaver.jpg
 *      https://commons.wikimedia.org/wiki/File:The_Thirsty_Beaver.jpg
 *    · "The Thirsty Beaver in Charlotte North Carolina.jpg", John F.
 *      Roberts, 2018, public domain — the front from across Central Avenue.
 *      https://commons.wikimedia.org/wiki/File:The_Thirsty_Beaver_in_Charlotte_North_Carolina.jpg
 *    · "Thirsty beaver sign.jpg", David D'Agostino, CC BY-SA 4.0 — the
 *      board's colour.
 *      https://commons.wikimedia.org/wiki/File:Thirsty_beaver_sign.jpg
 *    · "Overton Row surrounding Thirsty Beaver Early April 2025.jpg", City
 *      Dweller 2, CC BY-SA 4.0 — the front from across Central Avenue in
 *      daylight, its height against the apartments.
 *      https://commons.wikimedia.org/wiki/File:Overton_Row_surrounding_Thirsty_Beaver_Early_April_2025.jpg
 *  - USGS NAIP: the roof is pale grey (too coarse for more at this size).
 *
 * Numbers: plan from OSM; roof levels and the step from lidar, the front
 * raised 0.2 m to the photo's 3.9 m wall over the front pavement (measured
 * on the head-on photo against the 6.47 m width; lidar gives 3.5 m, its
 * roof returns sit behind the fascia). Openings, board, fascia and flashing
 * measured on the head-on photo.
 *
 * Lettering is the exception to "no lettering" in STYLE.md that the owner
 * asked for in the sign rework of 2026-12: the saloon's own board is lettered.
 *
 * Rework (2026-12, signs)
 * - The board carries its real sign for the first time: THIRSTY BEAVER arched
 *   over a shamrock, SALOON below, in the black cut-out letters of the real
 *   one. Each letter is drawn over the head-on close-up "Thirsty beaver
 *   sign.jpg" (718 px/m), at its own place and tilt.
 * - The mural is redrawn shape by shape from "The Thirsty Beaver.jpg". The
 *   flank's blocks (0.406 m by 0.203 m courses) give the scale there: 146 px/m
 *   along the wall, 235 px/m up it. The beaver stands 0.3-2.4 m behind the
 *   corner, boots 1.2 m and hat 3.5 m above y = 0 (was centred at 1.9 m, 1.35
 *   to 4.0 m, estimated). What it holds is a tankard poured out, not a menu.
 * - Six materials: the dark brown is the fascia, the letters and the beaver;
 *   the door and barred windows take it too, as they read dark behind their
 *   silver bars (so they no longer glow at night). The boots, blue in the photo, share the shamrock's green.
 * - Night: strings of warm bulbs run round the board, so its face is
 *   floodlit and the cut-out letters stay dark on it. No open night photo.
 * - The NC OneMap orthophoto shows the roof mid to dark grey; it shares the
 *   pale silver of the flashing here.
 *
 * Doubts: no photo shows the west wall, the back or the rear 15 m of the
 * east flank (the apartments stand within a few metres). The whole east
 * flank is painted orange here; only its front 3-4 m is photographed. The
 * west wall and back are drawn as plain buff brick.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish } from './palette'
import type { Pt } from './lettering'
import { oval, rect, shape, type Face } from './venue-kit'

const unit = (v: V3): V3 => { const l = Math.hypot(...v) || 1; return [v[0] / l, v[1] / l, v[2] / l] }
function quad(p: Part, a: V3, b: V3, c: V3, d: V3, n?: V3) {
  const N = n && ([n, n, n] as V3[])
  p.tri(a, b, c, undefined, undefined, undefined, N)
  p.tri(a, c, d, undefined, undefined, undefined, N)
}

/** An axis-aligned box; `b` chamfers its top edges; `sides` = S, E, N, W. */
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, b = 0, top: Part = p, sides = [true, true, true, true]) {
  const zt = z1 - b
  const S: V3 = [0, -1, 0], E: V3 = [1, 0, 0], N: V3 = [0, 1, 0], W: V3 = [-1, 0, 0]
  if (sides[0]) quad(p, [x0, y0, z0], [x1, y0, z0], [x1, y0, zt], [x0, y0, zt], S)
  if (sides[1]) quad(p, [x1, y0, z0], [x1, y1, z0], [x1, y1, zt], [x1, y0, zt], E)
  if (sides[2]) quad(p, [x1, y1, z0], [x0, y1, z0], [x0, y1, zt], [x1, y1, zt], N)
  if (sides[3]) quad(p, [x0, y1, z0], [x0, y0, z0], [x0, y0, zt], [x0, y1, zt], W)
  if (b > 0) {
    const i0 = x0 + b, i1 = x1 - b, j0 = y0 + b, j1 = y1 - b
    quad(p, [x0, y0, zt], [x1, y0, zt], [i1, j0, z1], [i0, j0, z1], unit([0, -1, 1]))
    quad(p, [x1, y0, zt], [x1, y1, zt], [i1, j1, z1], [i1, j0, z1], unit([1, 0, 1]))
    quad(p, [x1, y1, zt], [x0, y1, zt], [i0, j1, z1], [i1, j1, z1], unit([0, 1, 1]))
    quad(p, [x0, y1, zt], [x0, y0, zt], [i0, j0, z1], [i0, j1, z1], unit([-1, 0, 1]))
    quad(top, [i0, j0, z1], [i1, j0, z1], [i1, j1, z1], [i0, j1, z1], [0, 0, 1])
  } else quad(top, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], [0, 0, 1])
}

// ---------------------------------------------------------------------------
// Plan and levels.
const X0 = -3.23, X1 = 3.23, Y0 = -9.19, Y1 = 9.19
const STEP = 0.8          // where the roof steps down (lidar)
const TOP_F = 4.4         // front half, top of fascia
const TOP_R = 3.6         // back half (lidar, 0.8 m lower)
const PAVE = 0.5          // the front pavement and patio above y = 0
const FASCIA = 0.2, FLASH = 0.3

// ---------------------------------------------------------------------------
// The board's cut-out letters, each an outline in cap heights (165 px in the
// close-up) from its lower left, with its counters as ovals [u, v, ru, rv].
type Glyph = { w: number; o: Pt[]; holes?: [number, number, number, number][] }
const GLYPHS: Record<string, Glyph> = {
  T: { w: 0.83, o: [[0, 1], [0.75, 1.01], [0.74, 0.64], [0.63, 0.62], [0.56, 0.76], [0.48, 0.78], [0.44, 0.58], [0.47, 0.4], [0.58, 0.49], [0.7, 0.5], [0.81, 0.44], [0.83, 0.32], [0.71, 0.06], [0.57, 0], [0.39, 0.03], [0.27, 0.1], [0.19, 0.34], [0.18, 0.72], [0.05, 0.71]] },
  H: { w: 0.75, o: [[0, 1], [0.32, 1], [0.32, 0.86], [0.25, 0.8], [0.25, 0.6], [0.5, 0.6], [0.5, 0.8], [0.43, 0.86], [0.43, 1], [0.75, 1], [0.75, 0.86], [0.67, 0.8], [0.67, 0.2], [0.75, 0.14], [0.75, 0], [0.43, 0], [0.43, 0.14], [0.5, 0.2], [0.5, 0.42], [0.25, 0.42], [0.25, 0.2], [0.32, 0.14], [0.32, 0], [0, 0], [0, 0.14], [0.08, 0.2], [0.08, 0.8], [0, 0.86]] },
  I: { w: 0.4, o: [[0, 1], [0.4, 1], [0.4, 0.86], [0.31, 0.78], [0.31, 0.22], [0.4, 0.14], [0.4, 0], [0, 0], [0, 0.14], [0.09, 0.22], [0.09, 0.78], [0, 0.86]] },
  R: { w: 0.8, o: [[0.02, 1], [0.46, 1], [0.64, 0.92], [0.7, 0.74], [0.62, 0.58], [0.5, 0.5], [0.56, 0.34], [0.68, 0.38], [0.8, 0.3], [0.8, 0.14], [0.68, 0.02], [0.5, 0.02], [0.38, 0.14], [0.32, 0.44], [0.27, 0.44], [0.27, 0.2], [0.34, 0.14], [0.34, 0], [0, 0], [0, 0.14], [0.1, 0.2], [0.1, 0.82], [0.02, 0.87]], holes: [[0.4, 0.74, 0.14, 0.09]] },
  S: { w: 0.74, o: [[0.3, 1.04], [0.54, 1.01], [0.67, 0.91], [0.71, 0.77], [0.62, 0.68], [0.5, 0.7], [0.4, 0.76], [0.33, 0.72], [0.36, 0.64], [0.66, 0.56], [0.74, 0.44], [0.72, 0.22], [0.6, 0.06], [0.26, 0], [0.05, 0.1], [0, 0.28], [0.07, 0.42], [0.18, 0.42], [0.27, 0.32], [0.36, 0.32], [0.4, 0.38], [0.33, 0.45], [0.1, 0.54], [0.04, 0.68], [0.04, 0.88], [0.14, 1]] },
  Y: { w: 0.8, o: [[0.04, 0.99], [0.15, 0.98], [0.32, 0.9], [0.33, 0.8], [0.23, 0.71], [0.24, 0.62], [0.42, 0.55], [0.54, 0.6], [0.58, 0.69], [0.54, 0.8], [0.39, 0.88], [0.38, 0.98], [0.44, 1.03], [0.75, 1.02], [0.74, 0.85], [0.8, 0.68], [0.8, 0.55], [0.73, 0.41], [0.59, 0.29], [0.63, 0.22], [0.78, 0.18], [0.77, 0.05], [0.18, 0], [0.16, 0.15], [0.3, 0.19], [0.31, 0.25], [0.08, 0.39], [0, 0.59], [0.04, 0.78]] },
  B: { w: 0.72, o: [[0.05, 1], [0.45, 1], [0.62, 0.93], [0.69, 0.78], [0.64, 0.62], [0.57, 0.55], [0.68, 0.44], [0.72, 0.25], [0.64, 0.07], [0.46, 0], [0, 0], [0, 0.14], [0.12, 0.2], [0.12, 0.8], [0.02, 0.86]], holes: [[0.4, 0.76, 0.14, 0.08], [0.42, 0.27, 0.16, 0.1]] },
  E: { w: 0.74, o: [[0.05, 1], [0.7, 1], [0.72, 0.72], [0.6, 0.7], [0.52, 0.82], [0.36, 0.83], [0.36, 0.61], [0.55, 0.63], [0.56, 0.45], [0.36, 0.45], [0.36, 0.24], [0.46, 0.2], [0.5, 0.34], [0.62, 0.4], [0.74, 0.32], [0.74, 0.14], [0.62, 0.02], [0, 0], [0, 0.13], [0.11, 0.2], [0.11, 0.82], [0.03, 0.86]] },
  A: { w: 0.83, o: [[0.29, 0.95], [0.52, 1], [0.56, 0.89], [0.74, 0.23], [0.83, 0.14], [0.81, 0.02], [0.51, 0.02], [0.48, 0.31], [0.43, 0.35], [0.32, 0.34], [0.25, 0.24], [0.29, 0.09], [0.21, 0.01], [0.03, 0.07], [0, 0.19], [0.09, 0.22], [0.19, 0.45]], holes: [[0.42, 0.62, 0.08, 0.09]] },
  V: { w: 0.76, o: [[0, 1], [0.33, 1], [0.33, 0.87], [0.27, 0.8], [0.41, 0.36], [0.52, 0.8], [0.44, 0.87], [0.44, 1], [0.76, 1], [0.76, 0.88], [0.68, 0.8], [0.5, 0.06], [0.4, 0], [0.26, 0.06], [0.08, 0.8], [0, 0.87]] },
  L: { w: 0.73, o: [[0, 0.99], [0.2, 1.01], [0.4, 0.98], [0.33, 0.61], [0.34, 0.39], [0.43, 0.51], [0.53, 0.58], [0.65, 0.58], [0.71, 0.54], [0.73, 0.4], [0.7, 0.14], [0.62, 0.02], [0.1, 0], [0.06, 0.14], [0.13, 0.22], [0.09, 0.46], [0.07, 0.8], [0, 0.89]] },
  O: { w: 0.66, o: oval(0.33, 0.5, 0.33, 0.51, 14), holes: [[0.33, 0.5, 0.21, 0.2]] },
  N: { w: 0.83, o: [[0, 0.96], [0.33, 0.97], [0.39, 0.88], [0.54, 0.99], [0.68, 0.99], [0.76, 0.73], [0.79, 0.43], [0.78, 0.18], [0.83, 0.08], [0.81, 0.01], [0.55, 0.05], [0.56, 0.48], [0.52, 0.57], [0.46, 0.58], [0.4, 0.52], [0.39, 0.4], [0.43, 0.05], [0.11, 0.05], [0.1, 0.15], [0.14, 0.26], [0.08, 0.68], [0, 0.88]] },
}
/** Each letter's centre in the close-up's pixels, and its tilt in degrees. */
const SIGN: [string, number, number, number][] = [
  ['T', 158, 468, 44], ['H', 233, 381, 39], ['I', 360, 325, 35], ['R', 470, 238, 25], ['S', 614, 178, 12], ['T', 739, 168, 2], ['Y', 893, 157, 1],
  ['B', 1157, 176, -9], ['E', 1302, 197, -14], ['A', 1425, 250, -17], ['V', 1565, 288, -27], ['E', 1657, 366, -34], ['R', 1757, 455, -36],
  ['S', 604, 787, 0], ['A', 748, 784, 0], ['L', 888, 787, 0], ['O', 1040, 790, 0], ['O', 1175, 791, 0], ['N', 1315, 784, 0],
]
const SHAMROCK: Pt[] = [
  [937, 310], [960, 298], [985, 298], [1010, 315], [1018, 345], [1008, 378], [980, 412], [1030, 396], [1060, 405], [1076, 435], [1069, 478], [1080, 512],
  [1068, 545], [1030, 560], [1000, 552], [962, 513], [960, 570], [947, 601], [912, 568], [927, 540], [928, 515], [890, 552], [858, 562], [828, 550],
  [812, 515], [820, 480], [807, 440], [820, 408], [850, 396], [898, 410], [862, 370], [852, 340], [865, 312], [890, 298], [915, 300],
]
/** Drop points nearer than eps to the line between their neighbours (Douglas-Peucker). */
function coarser(pts: Pt[], eps: number): Pt[] {
  const run = (a: number, b: number): Pt[] => {
    const [p, q] = [pts[a], pts[b % pts.length]], l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1
    let far = eps, at = -1
    for (let i = a + 1; i < b; i++) {
      const d = Math.abs((q[0] - p[0]) * (pts[i][1] - p[1]) - (q[1] - p[1]) * (pts[i][0] - p[0])) / l
      if (d > far) { far = d; at = i }
    }
    return at < 0 ? [p] : [...run(a, at), ...run(at, b)]
  }
  const d = (i: number) => Math.hypot(pts[i][0] - pts[0][0], pts[i][1] - pts[0][1])
  const half = pts.reduce((best, _, i) => (d(i) > d(best) ? i : best), 0)
  return [...run(0, half), ...run(half, pts.length)]
}

async function build(detail: boolean) {
  const brick = new Part(), orange = new Part(), board = new Part()
  const brown = new Part(), green = new Part(), silver = new Part()

  // The two halves: brick walls, the east flank in the orange-paint part.
  box(brick, X0, X1, Y0, STEP, 0, TOP_F - FASCIA, 0, silver, [true, false, false, true])
  box(brick, X0, X1, STEP, Y1, 0, TOP_R - FASCIA, 0, silver, [false, false, true, true])
  quad(brick, [X1, STEP, TOP_R], [X0, STEP, TOP_R], [X0, STEP, TOP_F - FASCIA], [X1, STEP, TOP_F - FASCIA], [0, 1, 0])
  const E: V3 = [1, 0, 0]
  quad(orange, [X1, Y0, 0], [X1, STEP, 0], [X1, STEP, TOP_F - FASCIA], [X1, Y0, TOP_F - FASCIA], E)
  quad(orange, [X1, STEP, 0], [X1, Y1, 0], [X1, Y1, TOP_R - FASCIA], [X1, STEP, TOP_R - FASCIA], E)

  // The dark wooden fascia round both halves, chamfered, standing just proud.
  const o = 0.08
  box(brown, X0 - o, X1 + o, Y0 - o, STEP, TOP_F - FASCIA, TOP_F, 0.06, silver, [true, true, false, true])
  box(brown, X0 - o, X1 + o, STEP - 0.12, Y1 + o, TOP_R - FASCIA, TOP_R, 0.06, silver, [false, true, true, true])
  quad(brown, [X1 + o, STEP, TOP_F - FASCIA], [X0 - o, STEP, TOP_F - FASCIA], [X0 - o, STEP, TOP_F], [X1 + o, STEP, TOP_F], [0, 1, 0])

  // ---------------------------------------------------------------------------
  // The street front, measured on the head-on photo (x from its centre).
  const yf = Y0 - 0.04
  const S: V3 = [0, -1, 0]
  const southPanel = (p: Part, x0: number, x1: number, z0: number, z1: number, y = yf) =>
    quad(p, [x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], S)

  // The silver flashing under the fascia, either side of the board.
  const zf0 = TOP_F - FASCIA - FLASH, zf1 = TOP_F - FASCIA
  southPanel(silver, X0, X1, zf0, zf1)
  // The board: a broad yellow panel in a thin dark frame, standing proud.
  const BX0 = -1.0, BX1 = 1.57, BZ0 = PAVE + 2.45, BZ1 = PAVE + 3.73
  box(brown, BX0 - 0.06, BX1 + 0.06, Y0 - 0.16, Y0, BZ0 - 0.06, BZ1 + 0.06, 0.03, brown, [true, true, false, true])
  southPanel(board, BX0, BX1, BZ0, BZ1, Y0 - 0.17)

  // -------------------------------------------------------------------------
  // The sign: board pixels to metres about the board's centre.
  const onBoard: Face = (u, v, w) => [(BX0 + BX1) / 2 + u, Y0 - 0.17 - w, (BZ0 + BZ1) / 2 + v]
  const px = (q: Pt): Pt => [(q[0] - 947) / 718, (481 - q[1]) / 718]
  for (const [c, cx, cy, deg] of SIGN) {
    const g = GLYPHS[c], a = deg * Math.PI / 180, k = 165 / 718, [mu, mv] = px([cx, cy])
    const put = ([u, v]: Pt): Pt => {
      const x = (u - g.w / 2) * k, y = (v - 0.5) * k
      return [mu + x * Math.cos(a) - y * Math.sin(a), mv + x * Math.sin(a) + y * Math.cos(a)]
    }
    const o = (detail ? g.o : coarser(g.o, 0.07)).map(put)
    if (detail) shape(brown, onBoard, o, 0.03, 0)
    else shape(brown, onBoard, o, 0.02)
    for (const [u, v, ru, rv] of g.holes ?? []) shape(board, onBoard, oval(u, v, ru, rv, detail ? 8 : 4).map(put), detail ? 0.04 : 0.03)
  }
  shape(green, onBoard, (detail ? SHAMROCK : coarser(SHAMROCK, 12)).map(px), 0.02)

  // -------------------------------------------------------------------------
  // The door and two windows behind silver bars, each in a silver frame.
  const front: Face = (u, v, w) => [u, Y0 - w, v]
  const opening = (x0: number, x1: number, z0: number, z1: number, bars: number, rails: number[]) => {
    shape(silver, front, rect(x0 - 0.08, x1 + 0.08, z0 === PAVE ? z0 : z0 - 0.08, z1 + 0.08), 0.03)
    shape(brown, front, rect(x0, x1, z0, z1), 0.05)
    if (!detail) return
    for (let i = 1; i <= bars; i++) {
      const x = x0 + (x1 - x0) * i / (bars + 1)
      shape(silver, front, rect(x - 0.018, x + 0.018, z0, z1), 0.08)
    }
    for (const z of rails) shape(silver, front, rect(x0, x1, z - 0.02, z + 0.02), 0.085)
  }
  opening(-0.39, 0.7, PAVE, PAVE + 2.28, 5, [PAVE + 0.78, PAVE + 1.53])
  opening(-2.1, -1.37, PAVE + 0.83, PAVE + 2.2, 3, [PAVE + 1.52])
  opening(1.57, 2.25, PAVE + 0.83, PAVE + 2.2, 3, [PAVE + 1.52])

  // -------------------------------------------------------------------------
  // The mural, in the pixels of a 3x crop of the photo, corner at x = 24.
  const wall: Face = (u, v, w) => [X1 + w, Y0 + u, v]
  const m = (pts: Pt[]): Pt[] => pts.map(([x, y]) => [(x - 24) / 438, 0.5 + (2250 - y) / 705])
  const paint = (p: Part, pts: Pt[], w: number, eps = 14) => shape(p, wall, detail ? m(pts) : m(coarser(pts, eps)), w)
  const TAIL: Pt[] = [[757, 1306], [790, 1180], [850, 1010], [890, 860], [945, 760], [1000, 714], [1050, 740], [1076, 820], [1070, 950], [1030, 1080], [950, 1210], [860, 1270]]
  paint(brown, TAIL, 0.02)
  paint(silver, [[294, 465], [345, 520], [384, 606], [350, 690], [300, 830], [244, 914], [144, 778]], 0.02)
  // Body with both arms, and the legs down to the boots.
  paint(brown, detail
    ? [[588, 690], [585, 760], [550, 806], [490, 826], [440, 880], [355, 790], [345, 745], [330, 770], [305, 795], [312, 850], [296, 885], [345, 862], [425, 966], [470, 940], [540, 936], [505, 1090], [525, 1260], [550, 1390], [556, 1490], [624, 1490], [632, 1400], [655, 1370], [680, 1400], [704, 1495], [766, 1488], [757, 1300], [775, 1180], [765, 1040], [742, 900], [780, 850], [860, 796], [885, 730], [905, 560], [935, 500], [940, 430], [918, 398], [893, 398], [872, 415], [880, 495], [856, 485], [880, 545], [840, 705], [790, 712], [740, 758], [712, 730], [710, 690]]
    : [[588, 690], [560, 806], [440, 880], [345, 750], [300, 840], [425, 966], [540, 936], [505, 1090], [556, 1490], [624, 1490], [655, 1370], [704, 1490], [766, 1490], [775, 1180], [742, 900], [870, 790], [940, 430], [872, 415], [840, 705], [740, 758], [710, 690]], 0.03, 1)
  shape(brown, wall, m(oval(657, 530, 140, 168, detail ? 14 : 8)), 0.035)
  shape(silver, wall, m([[590, 750], [600, 610], [698, 610], [698, 724]]), 0.045)
  shape(silver, wall, m(oval(643, 988, 42, 162, detail ? 10 : 6)), 0.045)
  // The hat: brim turned up at both ends, crown and green band.
  paint(silver, [[516, 466], [455, 385], [425, 290], [434, 242], [500, 292], [570, 330], [600, 160], [635, 108], [663, 128], [692, 112], [716, 150], [746, 310], [800, 280], [850, 240], [862, 290], [838, 390], [790, 450], [745, 372], [655, 392], [565, 380]], 0.045, 16)
  shape(green, wall, m([[568, 292], [745, 292], [745, 335], [655, 350], [568, 330]]), 0.055)
  for (const c of [630, 703]) shape(silver, wall, m(oval(c, 463, 31, 37, detail ? 10 : 6)), 0.045)
  if (detail) {
    for (const c of [637, 701]) shape(brown, wall, m(oval(c, 461, 12, 15, 6)), 0.055)
    // The tail's pale cross-hatching.
    const line = (a: Pt, b: Pt) => {
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n: Pt = [-(b[1] - a[1]) / l * 5, (b[0] - a[0]) / l * 5]
      shape(silver, wall, m([[a[0] + n[0], a[1] + n[1]], [b[0] + n[0], b[1] + n[1]], [b[0] - n[0], b[1] - n[1]], [a[0] - n[0], a[1] - n[1]]]), 0.03)
    }
    for (const [a, b] of [
      [[930, 800], [1064, 880]], [[895, 890], [1055, 985]], [[870, 980], [1015, 1090]], [[838, 1080], [950, 1185]], [[800, 1175], [870, 1250]],
      [[985, 740], [800, 1240]], [[1045, 780], [880, 1235]],
    ] as [Pt, Pt][]) line(a, b)
  }
  for (const s of [[[556, 1488], [624, 1488], [606, 1650], [606, 1690], [570, 1725], [495, 1700], [482, 1680], [550, 1655]], [[700, 1492], [768, 1488], [775, 1652], [832, 1692], [800, 1725], [745, 1705], [708, 1690]]] as Pt[][]) paint(green, s, 0.035, 20)
  if (detail) for (const x of [590, 722]) shape(brown, wall, m(rect(x - 12, x + 12, 1688, 1727)), 0.045)
  // The painted block pilaster behind the mural.
  if (detail) shape(orange, wall, rect(2.68, 3.08, 0, TOP_F - FASCIA), 0.1, 0)

  // -------------------------------------------------------------------------
  // Colours from the daylight photos: buff brick, orange paint, the yellow
  // board, one dark brown, one pale silver and the shamrock's green.
  const parts = [
    { part: brick, material: finish('beaver-brick', 0xe4c29a) },
    { part: orange, material: finish('beaver-orange', 0xea8a3e) },
    { part: board, material: { ...finish('beaver-board', 0xf5b83c), floodlight: () => 0.8 } },
    { part: brown, material: finish('beaver-brown', 0x563a30) },
    { part: silver, material: finish('beaver-silver', 0xd0d4d6) },
    { part: green, material: finish('beaver-green', 0x24766a) },
  ]
  const triangles = parts.reduce((n, { part }) => n + part.triangles, 0)
  if (triangles > (detail ? 5000 : 1500)) throw new Error(`Triangle guide exceeded: ${triangles}`)
  const glb = writeGlb('Thirsty Beaver Saloon', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
    bearing: 10.4, osm: 'way/323198175', height: TOP_F,
  })
  if (glb.length > 256000) throw new Error(`File budget exceeded: ${glb.length}`)
  const out = new URL(`../models/clt-thirsty-beaver${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes; ${parts.map(({ part, material }) => `${material.name} ${part.triangles}`).join(', ')}`)
}

await build(false)
await build(true)
