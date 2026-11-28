/**
 * St. Lawrence Market (South Market), Toronto (1845 City Hall front,
 * market hall 1904, John Wilson Siddall) — original procedural geometry,
 * CC0-1.0.
 * bun generators/tor-st-lawrence-market.ts
 *
 * Frame: x east-north-east +, y north-north-west +, z up, metres; origin
 * at the anchor on the ground. Bearing 343.3 (the Toronto street grid; the
 * hall's long walls run true in it). Anchor = area centroid of OSM
 * way/24626769: -79.3715537, 43.6486902. Only the South Market; the new
 * North Market across Front Street is a separate building.
 *
 * Identity (from the photos):
 *  1. The 1845 City Hall's centre block on Front Street: a stone ground
 *     arcade of three arches, two storeys of windows between buff stone
 *     pilasters, the long dark "St Lawrence Market" sign band, a plain
 *     brick gable and two chimneys.                        (front, joe)
 *  2. The long brick hall behind it: pilastered bays with one big arched,
 *     green-framed window each, under a broad curved metal roof that rises
 *     steeply from the eaves and flattens toward a long glazed clerestory
 *     with a low gabled cap down the middle.     (wlad, dxr, joe, naylor)
 *  3. Gabled sign pavilions at the two Front Street corners, facing west
 *     and east, with a big arched window and green pediments.  (dxr, joe)
 *  4. The south end: the roof's round profile as a great arched gable.
 *                                                              (naylor)
 *
 * Plan: OSM way/24626769 and its parts 1291184907 / 304467236 (the centre
 * strip, x -7.7..7.9, carrying the front block and the clerestory),
 * turned into this frame.
 * Heights (no lidar in Canada). Ground from Mapterhorn z15: the site falls
 * 3.4 m from Front Street (north) to the south end; y 0 is the south end,
 * so heights read above Front Street get +3.4 (B).
 *  - OSM: 20 m with a 10 m round roof (eaves 10), the centre strip 19 m
 *    with a gabled cap to 21 m; taken as above Front Street.
 *  - City of Toronto 3D Massing 2025 (https://open.toronto.ca/dataset/3d-massing/):
 *    average 18.0 m over 77.5 m ASL (the roof's mean, 19.5 over y 0),
 *    top 25.5 m (the chimneys, 27 over y 0); lidar-derived. Agrees.
 *  - estimated from front (scaled on OSM's 21 m ridge): the arcade to
 *    5.9 m, window rows 6.5-9.2 and 10.4-12.9, the sign band 13.4-16.7,
 *    the gable's shoulders 17.7 m (all above Front Street).
 *  - estimated from wlad and joe: the hall's arched windows 4.2 m wide
 *    from 4.2 to 8.6 m over the street, bays 6.5 m; the clerestory glazing
 *    15.6-18.2 under a low cap to 19.4, below the front block's ridge;
 *    the pavilions' eaves 11 m and gables 14.5 m.
 *
 * Colours: red-brown brick and the buff stone of the front pulled to the
 * palette's lightness; the roof's brown-grey metal (OSM roof:colour
 * #826644, pulled light); the green gutters, pediments and window frames
 * in patina.
 *
 * Night: the hall's windows and clerestory glow; the arcade's openings
 * are `entrance`; the Front Street front is floodlit.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  front   "StLawrenceMarketFrontViewCropped.jpg", Alaney2k, CC BY 4.0 — the
 *          Front Street centre block head-on.
 *          https://commons.wikimedia.org/wiki/File:StLawrenceMarketFrontViewCropped.jpg
 *  joe     "St. Lawrence Market, Toronto (54053187116).jpg", Mustang Joe, CC0 —
 *          from the north-east: the front block and the east pavilion.
 *          https://commons.wikimedia.org/wiki/File:St._Lawrence_Market,_Toronto_(54053187116).jpg
 *  wlad    "Toronto - ON - St Lawrence Market.jpg", Wladyslaw, CC BY-SA 3.0 —
 *          from the north-west: the west side and its pavilion.
 *          https://commons.wikimedia.org/wiki/File:Toronto_-_ON_-_St_Lawrence_Market.jpg
 *  dxr     "St Lawrence Market, Toronto, West partial view 20170417 1.jpg",
 *          DXR, CC BY-SA 4.0 — the west pavilion, the bays and the clerestory.
 *          https://commons.wikimedia.org/wiki/File:St_Lawrence_Market,_Toronto,_West_partial_view_20170417_1.jpg
 *  naylor  "Market Street at The Esplanade, rear of St Lawrence Market,
 *          Toronto (City of Toronto Archives)", Harvey Naylor, CC BY 2.0 —
 *          the south end and the roof's round profile (about 1975).
 *          https://commons.wikimedia.org/wiki/File:Market_Street_at_The_Esplanade,_rear_of_St_Lawrence_Market,_Toronto_circa_1975.jpg
 * Massing: City of Toronto, 3D Massing 2025 (Open Government Licence – Toronto).
 * No look-only sources. No commercial imagery.
 *
 * Doubts: the south end is drawn from a 1975 photo (metal-clad above the
 * eaves, drawn in the wall colour); the lower storey exposed on the south half by the falling
 * ground is drawn as plain brick; the roof's ventilators and the sign's
 * lettering are left out.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { archShape, gableRoof, onWall, rectShape } from './atl-tech-tower'
import { box, ccw, cornice, edgePanels, prism, save, type XY } from './atl-flatiron-building'

const brick = new Part(), stone = new Part(), roof = new Part(), cu = new Part(), win = new Part(), door = new Part()

const B = 3.4 // Front Street over y 0
const EAVE = B + 9.8, CL0 = B + 15.6, CL1 = B + 18.2, CAP = B + 19.4, SH = B + 17.7, RIDGE = B + 21
const CX0 = -7.7, CX1 = 7.9 // the centre strip
const YS = -53.0, YN = 52.5, YC = -45.7, YP = 44.6 // south end, north front, clerestory's south end, pavilions' south face

const OUT: XY[] = ccw([[-20.27, 52.42], [-20.28, 52.80], [-23.29, 52.75], [-23.31, 45.52], [-22.08, 45.53], [-21.93, 30.46], [-21.71, 6.17], [-21.70, 4.79],
  [-21.35, -31.77], [-21.34, -34.01], [-21.26, -41.77], [-21.15, -53.08], [-12.37, -53.02], [0.75, -52.95], [14.12, -52.88], [22.14, -52.84],
  [21.95, -33.68], [21.59, 5.10], [21.57, 6.45], [21.35, 30.77], [21.22, 44.57], [22.28, 44.58], [22.19, 53.40], [19.30, 53.39], [19.31, 52.63],
  [13.60, 52.61], [6.69, 52.58], [-0.37, 52.52], [-7.69, 52.46], [-13.07, 52.45]])
// The long walls' lines (they lean 0.9 m over the length in this frame).
const xW = (y: number) => -21.15 + ((-22.08 + 21.15) * (y - YS)) / (45.5 - YS)
const xE = (y: number) => 22.14 + ((21.22 - 22.14) * (y - YS)) / (44.57 - YS)

// ── Walls to the eaves, with the green gutter ──
prism(brick, OUT, 0, EAVE, null, 0)
cornice(cu, OUT, EAVE - 0.5, 0.6, 0.35, null)

// ── The curved aisle roofs: steep at the eaves, flattening toward the clerestory ──
const N = 7
const prof = (t: number) => EAVE + (CL0 - 0.3 - EAVE) * Math.sin((t * Math.PI) / 2)
function aisle(side: -1 | 1, y0: number, y1: number, inner: number) {
  const X = (y: number, t: number) => { const o = side < 0 ? xW(y) : xE(y); return o + (inner - o) * t }
  for (let k = 0; k < N; k++) {
    const t0 = k / N, t1 = (k + 1) / N
    const a: V3 = [X(y0, t0), y0, prof(t0)], b: V3 = [X(y1, t0), y1, prof(t0)], c: V3 = [X(y1, t1), y1, prof(t1)], d: V3 = [X(y0, t1), y0, prof(t1)]
    if (side > 0) roof.quad(a, b, c, d); else roof.quad(b, a, d, c)
  }
}
aisle(-1, YS, YN, CX0); aisle(1, YS, YN, CX1)
// The flat strip between them at the south end, where the clerestory stops.
{
  const z = CL0 - 0.3
  roof.quad([CX0, YS, z], [CX1, YS, z], [CX1, YC, z], [CX0, YC, z])
}
// The end walls above the eaves: the great arched gable at the south (naylor) and the
// brick ends of the aisles on Front Street (joe), both in the red-brown wall colour.
function endWall(p: Part, y: number, out: 1 | -1) {
  const pts: [number, number][] = []
  const xa = xW(y), xb = xE(y)
  for (let k = 0; k <= N; k++) pts.push([xa + (CX0 - xa) * (k / N), prof(k / N)])
  for (let k = N; k >= 0; k--) pts.push([xb + (CX1 - xb) * (k / N), prof(k / N)])
  // onWall wants [s, z] along a wall a→b with the outside to the right.
  const a: XY = out < 0 ? [-30, y] : [30, y], b: XY = out < 0 ? [30, y] : [-30, y]
  onWall(p, a, b, pts.map(([x, z]) => [out < 0 ? x + 30 : 30 - x, z] as [number, number]), 0.02)
}
endWall(brick, YS - 0.02, -1)
endWall(brick, YN - 0.05, 1)

// ── The clerestory and its gabled cap down the middle ──
prism(cu, [[CX0, YC], [CX1, YC], [CX1, YP], [CX0, YP]], CL0 - 0.6, CL1 + 0.4, null, 0)
for (const [a, b] of [[[CX1, YC], [CX1, YP]], [[CX0, YP], [CX0, YC]]] as [XY, XY][]) edgePanels(win, a, b, CL0, CL1, { group: 3, gap: 0, bay: 6.5, pier: 0.5, margin: 0.4 })
edgePanels(win, [CX0, YC], [CX1, YC], CL0, CL1, { group: 3, gap: 0, bay: 5, pier: 0.5, margin: 0.4 })
gableRoof(roof, cu, CX0, CX1, YC, YP, CL1 + 0.4, CAP, 'y', 0.4, 0.2)

// ── The 1845 front block on Front Street ──
prism(brick, [[CX0, YP], [CX1, YP], [CX1, YN], [CX0, YN]], 0, SH, null, 0)
gableRoof(roof, brick, CX0, CX1, YP, YN, SH, RIDGE, 'y', 0.5, 0.3)
cornice(cu, [[CX0, YP], [CX1, YP], [CX1, YN], [CX0, YN]], SH - 0.5, 0.5, 0.3, null)
{
  const a: XY = [CX1, YN], b: XY = [CX0, YN], W = CX1 - CX0 // the front, s from the east corner
  onWall(stone, a, b, rectShape(0.5, W - 0.5, 0, B + 5.9), 0.06) // the stone arcade storey
  for (const [s, w, p] of [[2.6, 3.0, win], [W / 2, 4.0, door], [W - 2.6, 3.0, win]] as [number, number, Part][]) {
    onWall(p, a, b, archShape(s, w, B, B + 5.4 - w / 2, 8), 0.1)
  }
  // buff stone pilasters and string courses framing the window storeys
  for (const s of [0.9, 4.95, 10.65, 14.7]) onWall(stone, a, b, rectShape(s - 0.5, s + 0.5, B + 5.9, B + 13.4), 0.08)
  onWall(stone, a, b, rectShape(0.4, W - 0.4, B + 9.4, B + 9.9), 0.08)
  for (const [z0, z1] of [[B + 6.5, B + 9.2], [B + 10.4, B + 12.9]]) for (const s of [2.9, 6.6, 9.0, 12.7]) onWall(win, a, b, rectShape(s - 0.7, s + 0.7, z0, z1), 0.1)
  // the sign band, dark, across the gable's foot
  onWall(roof, a, b, rectShape(0.2, W - 0.2, B + 13.4, B + 16.6), 0.12)
}
// The two chimneys on the front block.
for (const [x, y] of [[-3.4, 49.6], [4.3, 48.2]] as XY[]) box(brick, x - 0.8, x + 0.8, y - 0.8, y + 0.8, RIDGE - 2.5, RIDGE + 2.6, cu, 0.15)

// ── The corner pavilions with their sign gables facing out ──
for (const side of [-1, 1] as const) {
  const xo = side < 0 ? -23.3 : 22.25, xi = side < 0 ? -14.6 : 13.6
  const y0 = side < 0 ? 45.5 : 44.6, y1 = side < 0 ? 52.8 : 53.4
  const x0 = Math.min(xo, xi), x1 = Math.max(xo, xi)
  prism(brick, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], 0, B + 11, null, 0)
  gableRoof(roof, brick, x0, x1, y0, y1, B + 11, B + 14.5, 'x', 0.4, 0.5)
  cornice(cu, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], B + 10.3, 0.7, 0.45, null)
  // the pediment's green face and the sign under it, on the outer gable
  const a: XY = side < 0 ? [xo, y1] : [xo, y0], b: XY = side < 0 ? [xo, y0] : [xo, y1], L = y1 - y0
  onWall(cu, a, b, [[0.2, B + 11.1], [L - 0.2, B + 11.1], [L / 2, B + 14.2]], 0.15)
  onWall(stone, a, b, rectShape(0.4, L - 0.4, B + 9.0, B + 10.3), 0.15)
  onWall(win, a, b, archShape(L / 2, 4.6, B + 3.8, B + 8.6 - 2.3, 8), 0.08)
  onWall(door, a, b, rectShape(L / 2 - 1.1, L / 2 + 1.1, B, B + 2.8), 0.08)
}

// ── The hall's bays: brick pilasters and one big arched window each, both long sides ──
for (const side of [-1, 1] as const) {
  const n = 15, ya = YS + 0.5, yb = YP - 0.3, step = (yb - ya) / n
  for (let k = 0; k <= n; k++) {
    const y = ya + k * step, x = side < 0 ? xW(y) : xE(y)
    box(brick, x - 0.35, x + 0.35, y - 0.6, y + 0.6, 0, EAVE - 0.4, null, 0)
  }
  const a: XY = side < 0 ? [xW(yb), yb] : [xE(ya), ya], b: XY = side < 0 ? [xW(ya), ya] : [xE(yb), yb]
  for (let k = 0; k < n; k++) {
    const s = 0.5 + step * (k + 0.5) - 0.5
    onWall(win, a, b, archShape(s, 4.2, B + 4.2, B + 8.6 - 2.1, 8), 0.08)
    // the lower storey: shopfronts at the north, where the street is high; brick below
    onWall(win, a, b, rectShape(s - 1.6, s + 1.6, Math.max(0.6, B - 3 + (k / n) * 0), B + 2.8), 0.08)
  }
}

const lit = (p: V3, n: V3) => (n[2] > 0.7 ? 0.05 : n[1] > 0.6 && p[1] > 40 ? 0.7 : 0.25)
await save('tor-st-lawrence-market', 'St. Lawrence Market', [
  { part: brick, material: { ...finish('slm-brick', 0xb3725f), floodlight: lit } },
  { part: stone, material: { ...finish('slm-stone', 0xe2d8c4), floodlight: lit } },
  { part: roof, material: { ...PALETTE.roof, color: 0x8f877e } },
  { part: cu, material: PALETTE.patina },
  { part: win, material: PALETTE.window },
  { part: door, material: PALETTE.entrance },
], { anchor: [43.6486902, -79.3715537], bearing: 343.3 })
