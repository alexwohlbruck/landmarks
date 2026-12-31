/**
 * Urban District Market (Lintmen's), 2315 N Davidson St, NoDa / Villa
 * Heights, Charlotte — procedural, CC0-1.0.
 * bun generators/clt-urban-district-market.ts
 *
 * The former Lawrence Knitting Mills (1950s), later a cork works, an auto
 * shop and a concrete plant, reopened in 2022-23 as Lintmen's, with the
 * Urban District Market food hall in its north-western half and shops and a
 * gym in the rest. One tall storey of red brick under two side-by-side
 * shallow barrel vaults of pale membrane, running the length of the
 * building. What makes it itself, each drawn as plain geometry:
 *  - the twin barrel roofs, their arches showing on the end walls;
 *  - red brick walls with a black band along the top;
 *  - the greenway (north-west) end: a sloping metal canopy the width of the
 *    south-west vault over the painted FOOD HALL wall and a porch with tall
 *    black-framed openings, and the entrance under the tall weathering-steel
 *    frame carrying URBAN DISTRICT MARKET, beside a lower brick wing;
 *  - on the North Davidson Street (south-east) end, the vaults sloping
 *    down behind a plain parapet.
 *
 * Map frame: x across the building (north-east +, 46.6°), y along it
 * (bearing 316.6, the outline's long axis: + toward the greenway), z up,
 * metres. Origin = centroid of OSM way/323201452, lng -80.8144199,
 * lat 35.2407037.
 *
 * Evidence:
 *  - OSM way/323201452 (building, height 9, 2315 N Davidson St): 45.5 ×
 *    58-71 m. The food court, way/1105368103 (amenity=food_court, not a
 *    building), is its north-western half; the shops' nodes sit in the rest.
 *  - Lidar, USGS 3DEP USGS_LPC_NC_Phase4_Mecklenburg_2016 (flown 2016-17,
 *    before the 2022 conversion), 0.5 m grid sampled in this frame: two
 *    barrel vaults split at the outline's jog (x = -1.2): the south-west one
 *    22.4 m wide, eaves 6.0 m and crown 8.3 m above y = 0 at x = -12; the
 *    north-east one 23.2 m wide, crown 7.7 m at x = 10. They end at y = 25.4
 *    (south-west) and 30.3 (north-east) at the greenway end; a 5.1 m flat
 *    strip (the canopy) runs to the outline at y = 27.4; the
 *    entrance wing (x 12-22, y 30-40) is flat at 4.7 m. At the street end the
 *    vaults slope down over their last 3.5 m to a 6.4 m parapet. A narrow
 *    8 m return at the jog just outside the street front (a pole or a
 *    sign, gone or unidentified) is left out. Ground: ground_min 207.00 m
 *    at the north-west; y = 0 is ground_min + 1.1 m, rising 2.2 m to the
 *    street end. The lidar footprint matches the OSM outline.
 *  - USGS NAIP: the pale roof over the whole outline, two vaults.
 *  - Published: Charlotte-Mecklenburg Historic Landmarks Commission news,
 *    10 Sep 2020 ("Lawrence Knitting Mills Gaining New Life as Food Hall");
 *    lintmens.com (Lawrence Knitting Mills, 1950s, later uses; Cluck Design
 *    Collaborative); Liles Construction (completed October 2022); Axios
 *    Charlotte 2023-04-13 (food hall opened April 2023).
 *  - Photos (Wikimedia Commons, City Dweller 2, CC BY-SA 4.0):
 *    · "Urban District Market Porch Late March 2024.jpg" — the greenway end
 *      from the west: the FOOD HALL bay, porch and canopy, both vaults'
 *      arches, the steel sign frame beyond.
 *      https://commons.wikimedia.org/wiki/File:Urban_District_Market_Porch_Late_March_2024.jpg
 *    · "Urban District Market Sign Late March 2024.jpg" — the entrance in
 *      the north-east vault's end wall head-on: the frame, door, windows,
 *      black band, brick.
 *      https://commons.wikimedia.org/wiki/File:Urban_District_Market_Sign_Late_March_2024.jpg
 *    · "Little Sugar Creek Greenway Urban District Section at 26th St Early
 *      March 2025.jpg" — the same end from the greenway: flat-topped end
 *      walls with the pale vault ends rising behind them, the frame.
 *      https://commons.wikimedia.org/wiki/File:Little_Sugar_Creek_Greenway_Urban_District_Section_at_26th_St_Early_March_2025.jpg
 *
 * Numbers: plan from OSM; every roof and wall height from lidar. Estimated
 * from the head-on entrance photo, scaled by its 1.8 m double door
 * (111 px/m): the 1.6 m landing, the door, windows and lintels, the frame
 * (3.56 m wide; top 9.8 m, the photo looking up, so a lower bound; 2016
 * lidar predates it) and its rails; the porch's 1.1 m floor, the canopy's
 * slope and the 0.45 m black band from the porch photo. The end walls are
 * flat-topped at the eaves with the vault ends showing above them, as both
 * greenway photos show; the roofs behind them slope up to the full vault over
 * 4.9 m and 4.3 m (lidar). The valley gutter is drawn 1.8 m wide, broader
 * than the real one, so the two vaults read apart at phone size.
 *
 * Doubts: no licensed photo shows the North Davidson Street end, the
 * 26th Street (south-west) side or the north-east side. Those walls are
 * drawn plain brick with the black band, no openings; the street end's
 * sloping vault ends are the 2016 lidar's and may have changed in 2022.
 * Mapillary was not available. The roof plant and the valley's flat strip in
 * the aerial are left out: no source gives their heights.
 *
 * Signs (December 2026 rework). STYLE.md letters only famous signs; the user
 * asked for this one's own signs, so it is an exception:
 *  - URBAN / DISTRICT / MARKET, wide sans letters with neon tubes in open white
 *    channels, on three rails of the frame. Traced from the head-on photo and
 *    placed with a camera fitted to it and to the porch photo: cap 0.33 m,
 *    lines 2.3, 2.9 and 2.75 m long, rails at 7.4, 6.75 and 6.1 m, frame top
 *    9.8 m. Lit white at night because the tubes are there; no open night
 *    photo was found.
 *  - FOOD HALL, painted yellow on the brick, caps 0.65 m, 2.8 m wide, unlit.
 * The same fit moved the porch: no bay stands out at the corner, the canopy
 * runs to it, the porch floor is at 1.35 m, and the openings, lintels and the
 * window in the step between the vaults are where the photo has them. The
 * weathering steel shares the brick's material to stay within six.
 * The market was listed as open under this name in September 2026. Its
 * tenants' signs are left out.
 *  - Aerial: NC OneMap orthoimagery, latest (NC OneMap terms: free and
 *    unrestricted use), for the canopy's extent.
 *    https://services.nconemap.gov/secure/rest/services/Imagery/Orthoimagery_Latest/ImageServer
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import type { Glyph } from './mill-signs'
import { Pen, strokes } from './lettering'

type XY = [number, number]
const unit = (v: V3): V3 => { const l = Math.hypot(...v) || 1; return [v[0] / l, v[1] / l, v[2] / l] }
function quad(p: Part, a: V3, b: V3, c: V3, d: V3, n?: V3) {
  const N = n && ([n, n, n] as V3[])
  p.tri(a, b, c, undefined, undefined, undefined, N)
  p.tri(a, c, d, undefined, undefined, undefined, N)
}
/** An axis-aligned box, top edges chamfered by `b`; `sides` = S(-y), E, N, W. */
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, b = 0, top: Part = p, sides = [true, true, true, true]) {
  const zt = z1 - b
  if (sides[0]) quad(p, [x0, y0, z0], [x1, y0, z0], [x1, y0, zt], [x0, y0, zt], [0, -1, 0])
  if (sides[1]) quad(p, [x1, y0, z0], [x1, y1, z0], [x1, y1, zt], [x1, y0, zt], [1, 0, 0])
  if (sides[2]) quad(p, [x1, y1, z0], [x0, y1, z0], [x0, y1, zt], [x1, y1, zt], [0, 1, 0])
  if (sides[3]) quad(p, [x0, y1, z0], [x0, y0, z0], [x0, y0, zt], [x0, y1, zt], [-1, 0, 0])
  if (b > 0) {
    const i0 = x0 + b, i1 = x1 - b, j0 = y0 + b, j1 = y1 - b
    quad(p, [x0, y0, zt], [x1, y0, zt], [i1, j0, z1], [i0, j0, z1], unit([0, -1, 1]))
    quad(p, [x1, y0, zt], [x1, y1, zt], [i1, j1, z1], [i1, j0, z1], unit([1, 0, 1]))
    quad(p, [x1, y1, zt], [x0, y1, zt], [i0, j1, z1], [i1, j1, z1], unit([0, 1, 1]))
    quad(p, [x0, y1, zt], [x0, y0, zt], [i0, j0, z1], [i0, j1, z1], unit([-1, 0, 1]))
    quad(top, [i0, j0, z1], [i1, j0, z1], [i1, j1, z1], [i0, j1, z1], [0, 0, 1])
  } else quad(top, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], [0, 0, 1])
}

/**
 * A vertical wall face from plan point A to B (outward to the right when
 * walking A → B seen from above, i.e. A → B anticlockwise round the
 * building). `panel` draws on it in (along, z) coordinates, `d` proud.
 */
function wall(A: XY, B: XY) {
  const L = Math.hypot(B[0] - A[0], B[1] - A[1])
  const u: XY = [(B[0] - A[0]) / L, (B[1] - A[1]) / L]
  const n: V3 = [u[1], -u[0], 0]
  const P = (a: number, z: number, d = 0): V3 => [A[0] + u[0] * a + n[0] * d, A[1] + u[1] * a + n[1] * d, z]
  return {
    L, n, P,
    panel(p: Part, a0: number, a1: number, z0: number, z1: number, d = 0.05) {
      quad(p, P(a0, z0, d), P(a1, z0, d), P(a1, z1, d), P(a0, z1, d), n)
    },
    /** A box standing out from the face: a pier, post or lintel. */
    block(p: Part, a0: number, a1: number, z0: number, z1: number, d0: number, d1: number) {
      const s: V3 = [u[0], u[1], 0], m: V3 = [-u[0], -u[1], 0]
      quad(p, P(a0, z0, d1), P(a1, z0, d1), P(a1, z1, d1), P(a0, z1, d1), n)
      quad(p, P(a1, z0, d1), P(a1, z0, d0), P(a1, z1, d0), P(a1, z1, d1), s)
      quad(p, P(a0, z0, d0), P(a0, z0, d1), P(a0, z1, d1), P(a0, z1, d0), m)
      quad(p, P(a0, z1, d1), P(a1, z1, d1), P(a1, z1, d0), P(a0, z1, d0), [0, 0, 1])
      quad(p, P(a0, z0, d0), P(a1, z0, d0), P(a1, z0, d1), P(a0, z0, d1), [0, 0, -1])
    },
  }
}

// ---------------------------------------------------------------------------
// Plan (OSM, in this frame) and levels (lidar, above y = 0).
const X0 = -23.55, XM = -1.2, X1 = 22.0
const YS = -30.75            // the North Davidson Street end
const YH = -27.2             // where the vaults start to slope down to it
const YW = 25.4, YE = 30.3   // the vaults' greenway ends
const HW = 20.5, HE = 26.0   // where they start to slope down to them
const YBAY = 27.4            // the porch's edge
const EAVE = 6.0, BAND = 0.45
const SEG = 12

let brick: Part, black: Part, membrane: Part, win: Part, neon: Part, paint: Part
let detail = false

const Q = Math.PI / 2
/** The steel frame's letters: a wide, even sans, cap height 1, for a stroke of 0.2. */
const WIDE: Record<string, Glyph> = {
  U: [1.12, (p, n) => p.moveTo([0.1, 1]).lineTo([0.1, 0.42]).arc([0.42, 0.42], Q, n).lineTo([0.7, 0.1]).arc([0.7, 0.42], Q, n).lineTo([1.02, 1])],
  R: [1.12, (p, n) => {
    p.moveTo([0.1, 0]).lineTo([0.1, 1])
    p.moveTo([0.1, 0.9]).lineTo([0.72, 0.9]).arc([0.72, 0.63], -2 * Q, 2 * n).lineTo([0.1, 0.36]); p.moveTo([0.62, 0.36]).lineTo([1.02, 0])
  }],
  B: [1.12, (p, n) => {
    p.moveTo([0.1, 0]).lineTo([0.1, 1]); p.moveTo([0.1, 0.9]).lineTo([0.74, 0.9]).arc([0.74, 0.71], -2 * Q, 2 * n).lineTo([0.1, 0.52])
    p.moveTo([0.74, 0.52]).lineTo([0.8, 0.52]).arc([0.8, 0.31], -2 * Q, 2 * n).lineTo([0.1, 0.1])
  }],
  A: [1.3, (p) => { p.moveTo([0.1, 0]).lineTo([0.6, 0.95]); p.moveTo([1.2, 0]).lineTo([0.7, 0.95]); p.moveTo([0.32, 0.26]).lineTo([0.98, 0.26]) }],
  N: [1.2, (p) => { p.moveTo([0.1, 0]).lineTo([0.1, 1]); p.moveTo([1.1, 0]).lineTo([1.1, 1]); p.moveTo([0.14, 0.93]).lineTo([1.06, 0.07]) }],
  D: [1.2, (p, n) => { p.moveTo([0.1, 0]).lineTo([0.1, 1]); p.moveTo([0.1, 0.9]).lineTo([0.68, 0.9]).cubicTo([1.24, 0.9], [1.24, 0.1], [0.68, 0.1], 3 * n).lineTo([0.1, 0.1]) }],
  I: [0.2, (p) => p.moveTo([0.1, 0]).lineTo([0.1, 1])],
  S: [1.1, (p, n) => p.moveTo([0.98, 0.76]).quadTo([0.86, 0.91], [0.56, 0.91], n).cubicTo([0.02, 0.91], [0.02, 0.56], [0.55, 0.51], 2 * n)
    .cubicTo([1.1, 0.46], [1.1, 0.09], [0.55, 0.09], 2 * n).quadTo([0.24, 0.09], [0.1, 0.24], n)],
  T: [1.1, (p) => { p.moveTo([0, 0.9]).lineTo([1.1, 0.9]); p.moveTo([0.55, 0.9]).lineTo([0.55, 0]) }],
  C: [1.18, (p, n) => p.moveTo([1.06, 0.72]).quadTo([0.9, 0.91], [0.62, 0.91], n).cubicTo([-0.07, 0.91], [-0.07, 0.09], [0.62, 0.09], 3 * n).quadTo([0.9, 0.09], [1.06, 0.28], n)],
  M: [1.36, (p) => { p.moveTo([0.1, 0]).lineTo([0.1, 1]); p.moveTo([1.26, 0]).lineTo([1.26, 1]); p.moveTo([0.13, 0.95]).lineTo([0.68, 0.14]).lineTo([1.23, 0.95]) }],
  K: [1.14, (p) => { p.moveTo([0.1, 0]).lineTo([0.1, 1]); p.moveTo([1.0, 1]).lineTo([0.1, 0.32]); p.moveTo([0.45, 0.58]).lineTo([1.05, 0]) }],
  E: [1.02, (p) => { p.moveTo([0.1, 0]).lineTo([0.1, 1]); for (const [v, u] of [[0.1, 1.02], [0.5, 0.94], [0.9, 1.02]]) p.moveTo([0.1, v]).lineTo([u, v]) }],
}
/** The painted FOOD HALL: a narrower block sans for a stroke of 0.22. */
const BLOCK: Record<string, Glyph> = {
  F: [0.62, (p) => { p.moveTo([0.11, 0]).lineTo([0.11, 1]); p.moveTo([0.11, 0.89]).lineTo([0.62, 0.89]); p.moveTo([0.11, 0.48]).lineTo([0.54, 0.48]) }],
  O: [0.86, (p, n) => p.moveTo([0.75, 0.5]).cubicTo([0.75, 1.02], [0.11, 1.02], [0.11, 0.5], 2 * n).cubicTo([0.11, -0.02], [0.75, -0.02], [0.75, 0.5], 2 * n)],
  D: [0.8, (p, n) => { p.moveTo([0.11, 0]).lineTo([0.11, 1]); p.moveTo([0.11, 0.89]).lineTo([0.32, 0.89]).cubicTo([0.82, 0.89], [0.82, 0.11], [0.32, 0.11], 2 * n).lineTo([0.11, 0.11]) }],
  H: [0.76, (p) => { p.moveTo([0.11, 0]).lineTo([0.11, 1]); p.moveTo([0.65, 0]).lineTo([0.65, 1]); p.moveTo([0.11, 0.5]).lineTo([0.65, 0.5]) }],
  A: [0.84, (p) => { p.moveTo([0.1, 0]).lineTo([0.38, 1]); p.moveTo([0.74, 0]).lineTo([0.46, 1]); p.moveTo([0.2, 0.26]).lineTo([0.64, 0.26]) }],
  L: [0.6, (p) => { p.moveTo([0.11, 0]).lineTo([0.11, 1]); p.moveTo([0.11, 0.11]).lineTo([0.6, 0.11]) }],
}
/** A word fitted into `width` metres from `u0`, `h` high: the gaps take up what the letters leave. */
function fitted(part: Part, font: Record<string, Glyph>, text: string, place: (u: number, v: number, w: number) => V3, width: number, h: number, o: { stroke: number; depth: number; flat: boolean }) {
  const sum = [...text].reduce((s, c) => s + font[c][0], 0), gap = (width / h - sum) / (text.length - 1)
  let x = 0
  for (const c of text) {
    const pen = new Pen(), at = x
    font[c][1](pen, detail ? 3 : 1)
    strokes(part, pen.paths, { lines: [0.1, 0.9], width: o.stroke, depth: o.depth, flat: o.flat, back: true, place: (u, v, w) => place((at + u) * h, v * h, w) })
    x += font[c][0] + gap
  }
}

/** A circular-segment vault over [xa, xb]. */
function vault(xa: number, xb: number, crown: number) {
  const w = (xb - xa) / 2, h = crown - EAVE, xm = (xa + xb) / 2
  const R = (w * w + h * h) / (2 * h), cz = crown - R
  const z = (x: number) => cz + Math.sqrt(Math.max(0, R * R - (x - xm) ** 2))
  const xs = Array.from({ length: SEG + 1 }, (_, i) => xa + ((xb - xa) * i) / SEG)
  const nrm = (x: number): V3 => [(x - xm) / R, 0, (z(x) - cz) / R]
  return {
    xa, xb, z, xs,
    /** The membrane between two y lines, smooth across the curve. */
    roof(y0: number, y1: number) {
      for (let i = 0; i < SEG; i++) {
        const a = xs[i], b = xs[i + 1]
        const na = nrm(a), nb = nrm(b)
        membrane.tri([a, y0, z(a)], [b, y0, z(b)], [b, y1, z(b)], undefined, undefined, undefined, [na, nb, nb])
        membrane.tri([a, y0, z(a)], [b, y1, z(b)], [a, y1, z(a)], undefined, undefined, undefined, [na, nb, na])
      }
    },
    /**
     * The greenway end's flat-topped brick wall at y, to the eaves, with the
     * black band along its top.
     */
    end(y: number) {
      quad(brick, [xb, y, 0], [xa, y, 0], [xa, y, EAVE], [xb, y, EAVE], [0, 1, 0])
      quad(black, [xb, y + 0.04, EAVE - BAND], [xa, y + 0.04, EAVE - BAND], [xa, y + 0.04, EAVE], [xb, y + 0.04, EAVE], [0, 1, 0])
    },
    /** The roof sloping from the full vault at y0 down to a level edge at y1. */
    slope(y0: number, y1: number, edge = EAVE) {
      const n = (x: number): V3 => { const v = nrm(x); return unit([v[0] / v[2] / 2, (z(x) - edge) / (y1 - y0), 1]) }
      for (let i = 0; i < SEG; i++) {
        const a = xs[i], b = xs[i + 1], na = n(a), nb = n(b)
        const A: V3 = [a, y0, z(a)], B: V3 = [b, y0, z(b)], C: V3 = [b, y1, edge], D: V3 = [a, y1, edge]
        membrane.tri(A, B, C, undefined, undefined, undefined, [na, nb, nb])
        membrane.tri(A, C, D, undefined, undefined, undefined, [na, nb, na])
      }
    },
  }
}

const VW = vault(X0, XM, 8.3)
const VE = vault(XM, X1, 7.7)

function market() {
VW.roof(YH, HW)
VW.slope(HW, YW)
VE.roof(YH, HE)
VE.slope(HE, YE)
VW.end(YW)
VE.end(YE)
// The valley gutter between the vaults, drawn a little broad so the two
// vaults still read apart at phone size.
{
  const g = 0.9, zg = EAVE + 0.03, zs = (x: number) => (x < XM ? VW.z(x) : VE.z(x)) + 0.03
  quad(membrane, [XM - g, YH, zs(XM - g)], [XM, YH, zg], [XM, HW, zg], [XM - g, HW, zs(XM - g)])
  quad(membrane, [XM, YH, zg], [XM + g, YH, zs(XM + g)], [XM + g, HE, zs(XM + g)], [XM, HE, zg])
}

// The long walls with their black band: 26th Street side and the north-east.
const SW = wall([X0, YW], [X0, YS])
SW.panel(brick, 0, SW.L, 0, EAVE, 0)
SW.panel(black, 0, SW.L, EAVE - BAND, EAVE)
const NE = wall([X1, YS], [X1, YE])
NE.panel(brick, 0, NE.L, 0, EAVE, 0)
NE.panel(black, 0, NE.L, EAVE - BAND, EAVE)
// The step in the greenway end where the two vaults' end walls meet.
const JOG = wall([XM, YE], [XM, YW])
JOG.panel(brick, 0, JOG.L, 0, EAVE, 0)
JOG.panel(black, 0, JOG.L, EAVE - BAND, EAVE)

// ---------------------------------------------------------------------------
// The street end: the vaults slope down over their last 3.5 m to a plain
// parapet, brick with the black band along its top (lidar).
{
  const PAR = 6.4
  quad(brick, [X0, YS, 0], [X1, YS, 0], [X1, YS, PAR], [X0, YS, PAR], [0, -1, 0])
  quad(black, [X0, YS - 0.04, PAR - BAND], [X1, YS - 0.04, PAR - BAND], [X1, YS - 0.04, PAR], [X0, YS - 0.04, PAR], [0, -1, 0])
  VW.slope(YH, YS, PAR)
  VE.slope(YH, YS, PAR)
  // The parapet's ends stand a little above the long walls.
  for (const [x, o] of [[X0, -1], [X1, 1]] as [number, number][]) {
    const n: V3 = [o, 0, 0]
    const [y0, y1] = o > 0 ? [YS, YS + 0.4] : [YS + 0.4, YS]
    quad(black, [x, y0, EAVE], [x, y1, EAVE], [x, y1, PAR], [x, y0, PAR], n)
  }
}

// ---------------------------------------------------------------------------
// The greenway end, south-west vault: the FOOD HALL wall at the corner, then
// tall black-framed openings over a porch, all under one sloping canopy
// (porch photo, fitted; the aerial shows the canopy the vault's full width).
const FLOOR = 1.35, CAN = 27.5
{
  const f = wall([XM, YW], [X0, YW]) // along = XM - x
  box(brick, -18.6, XM, YW, YBAY + 0.2, 0, FLOOR, 0, membrane, [false, true, true, true])
  // Openings, by x and height; the black timber lintels over them run wide.
  for (const [xa, xb, z0, z1, n] of [[-17.7, -14.8, FLOOR, 4.65, 3], [-13.5, -10.5, FLOOR, 4.45, 3], [-9.2, -6.9, 2.5, 4.55, 3], [-4.6, -3.0, 3.0, 3.85, 1]]) {
    const a0 = XM - xb, a1 = XM - xa
    f.panel(black, a0 - 0.12, a1 + 0.12, z0, z1 + 0.12)
    f.panel(win, a0, a1, z0 + (z0 > FLOOR ? 0.12 : 0), z1, 0.08)
    if (n > 1) f.block(black, a0 - 0.35, a1 + 0.35, z1 + 0.05, z1 + 0.4, 0, 0.14)
    if (detail) for (let i = 1; i < n; i++) f.panel(black, a0 + (a1 - a0) * i / n - 0.05, a0 + (a1 - a0) * i / n + 0.05, z0, z1, 0.1)
    if (detail && z0 === FLOOR) f.panel(black, a0, a1, 3.45, 3.57, 0.1)
  }
  // The canopy: corrugated metal sloping out from the eaves.
  const zc0 = 5.95, zc1 = 4.9, t = 0.12
  const n0 = unit([0, zc0 - zc1, CAN - YW])
  quad(membrane, [X0, YW, zc0], [XM, YW, zc0], [XM, CAN, zc1], [X0, CAN, zc1], n0)
  quad(black, [X0, CAN, zc1 - t], [XM, CAN, zc1 - t], [XM, CAN, zc1], [X0, CAN, zc1], [0, 1, 0])
  quad(black, [XM, YW, zc0 - t], [X0, YW, zc0 - t], [X0, CAN, zc1 - t], [XM, CAN, zc1 - t], [-n0[0], -n0[1], -n0[2]])
  for (const [x, o] of [[X0, -1], [XM, 1]]) quad(black, [x, YW, zc0 - t], [x, CAN, zc1 - t], [x, CAN, zc1], [x, YW, zc0], [o, 0, 0])
  if (detail) for (const x of [-23.0, -18.8, -14.2, -9.9, -5.7, -1.7]) { // steel brackets
    const f2 = wall([x + 0.06, CAN], [x + 0.06, YW]), g = wall([x - 0.06, YW], [x - 0.06, CAN]), L = CAN - YW
    for (const [w, at] of [[f2, (y: number) => CAN - y], [g, (y: number) => y - YW]] as [ReturnType<typeof wall>, (y: number) => number][]) {
      const P = (y: number, z: number) => w.P(at(y), z)
      quad(black, P(YW, 4.55), P(CAN - 0.1, 4.55), P(CAN - 0.1, 4.67), P(YW, 4.67), w.n)
      quad(black, P(YW + 0.1, 5.7), P(YW + 0.25, 5.7), P(YW + L * 0.75, 4.67), P(YW + L * 0.65, 4.67), w.n)
    }
  }
  // FOOD HALL, painted yellow in two lines at the wall's outer end.
  for (const [text, z, h] of [['FOOD', 3.44, 0.68], ['HALL', 2.7, 0.64]] as [string, number, number][])
    fitted(paint, BLOCK, text, (u, v, w) => [-20.02 - u, YW + 0.05 + w, z + v], 2.84, h, { stroke: 0.22, depth: 0.01, flat: true })
}
// The window in the step between the vaults, under its own black lintel.
{
  const at = (y: number) => YE - y
  JOG.panel(black, at(28.8), at(26.1), FLOOR, 4.45, 0.05)
  JOG.panel(win, at(28.7), at(26.2), FLOOR, 4.35, 0.08)
  JOG.block(black, at(29.1), at(25.9), 4.4, 4.75, 0, 0.12)
}

// North-east vault's greenway end: the food hall's entrance at the top of
// its stairs, as in the head-on photo (scaled by the 1.8 m double door): the
// door under the weathering-steel frame, a window either side under a black
// lintel. The stairs and the 1.6 m landing are not modelled.
{
  const f = wall([12.2, YE], [XM, YE])
  const m = 12.2 - 5.5, LAND = 1.6
  f.panel(black, m - 1.05, m + 1.05, LAND, LAND + 3.05, 0.05)
  f.panel(win, m - 0.9, m + 0.9, LAND, LAND + 2.9, 0.08)
  if (detail) { f.panel(black, m - 0.05, m + 0.05, LAND, LAND + 2.35, 0.1); f.panel(black, m - 0.9, m + 0.9, LAND + 2.3, LAND + 2.42, 0.1) }
  for (const [c, hw, z0, z1] of [[m - 3.3, 1.15, 3.4, 4.4], [m + 3.4, 1.1, 2.4, 4.6]] as [number, number, number, number][]) {
    f.panel(black, c - hw - 0.1, c + hw + 0.1, z0 - 0.1, z1, 0.05)
    f.panel(win, c - hw, c + hw, z0, z1, 0.08)
    if (detail) for (const k of [-0.5, 0.5]) f.panel(black, c + k * hw - 0.04, c + k * hw + 0.04, z0, z1, 0.1)
    f.block(black, c - hw - 0.25, c + hw + 0.25, z1 + 0.05, z1 + 0.4, 0, 0.12)
  }
  // The frame: two posts, a beam under the black band, a beam at the top,
  // and three rails that carry the letters.
  const fw = 1.78, post = 0.35, d0 = 0.1, d1 = 0.5, TOP = 9.8
  for (const s of [-1, 1]) {
    const a = m + s * fw
    f.block(brick, Math.min(a, a - s * post), Math.max(a, a - s * post), 0, TOP, d0, d1)
  }
  f.block(brick, m - fw, m + fw, TOP - 0.35, TOP, d0, d1)
  f.block(brick, m - fw + post, m + fw - post, 5.2, 5.45, d0, d1)
  const rails: [number, string, number][] = [[7.38, 'URBAN', 2.32], [6.74, 'DISTRICT', 2.96], [6.07, 'MARKET', 2.78]]
  for (const [z, text, width] of rails) {
    f.block(black, m - fw + post, m + fw - post, z, z + 0.13, d0 + 0.08, d1 - 0.08)
    // White channel letters with neon tubes in them, on dark returns.
    const at = (u: number, v: number, w: number) => f.P(m - width / 2 + u, z + 0.14 + v, d1 - 0.07 + w)
    fitted(black, WIDE, text, (u, v, w) => at(u, v, w - 0.12), width, 0.34, { stroke: 0.27, depth: 0.12, flat: !detail })
    fitted(neon, WIDE, text, at, width, 0.34, { stroke: detail ? 0.18 : 0.2, depth: 0.02, flat: true })
  }
}

// ---------------------------------------------------------------------------
// The lower wing in front of the north-east vault's end (OSM, lidar 4.7 m):
// plain brick under the black band; no photo shows its openings closely.
{
  const WING = 4.7
  const A: XY = [12.2, YE], B: XY = [12.5, 36.0], C: XY = [X1, 40.2], D: XY = [X1, YE]
  const faces: [XY, XY][] = [[A, B], [B, C], [C, D]]
  for (const [p, q] of faces) {
    const f = wall(q, p)
    f.panel(brick, 0, f.L, 0, WING, 0)
    f.panel(black, 0, f.L, WING - BAND, WING)
  }
  quad(membrane, [A[0], A[1], WING], [D[0], D[1], WING], [C[0], C[1], WING], [B[0], B[1], WING], [0, 0, 1])
}

// ---------------------------------------------------------------------------
}

// ---------------------------------------------------------------------------
// Colours from the daylight photos: red brick, black band and frames, the
// pale vault membrane (the canopy and flat roofs share it), white letters,
// yellow paint.
for (detail of [false, true]) {
[brick, black, membrane, win, neon, paint] = Array.from({ length: 6 }, () => new Part())
market()
const parts = [
  { part: brick, material: finish('udm-brick', 0xb5624f) },
  { part: black, material: finish('udm-black', 0x4a4f57) },
  { part: membrane, material: finish('udm-membrane', 0xdcd3c2) },
  { part: win, material: PALETTE.window },
  { part: neon, material: finish('neon-udm-white', 0xe9ebec) },
  { part: paint, material: finish('udm-yellow', 0xe3c23c) },
]
const triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
if (triangles > (detail ? 5000 : 1500)) throw new Error(`Triangle budget exceeded: ${triangles}`)
const glb = writeGlb('Urban District Market', parts, {
  license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
  bearing: 316.6, osm: 'way/323201452', height: 9.8,
})
if (glb.length > (detail ? 1_500_000 : 250_000)) throw new Error(`File budget exceeded: ${glb.length}`)
const out = new URL(`../models/clt-urban-district-market${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
await Bun.write(out, glb)
console.log(`${out}: ${triangles} triangles, ${glb.length} bytes, ${parts.map((q) => `${q.material.name} ${q.part.triangles}`).join(', ')}`)
}
