/**
 * Gooderham Building ("Flatiron Building"), Toronto (1892, David Roberts
 * Jr.) — original procedural geometry, CC0-1.0.
 * bun generators/tor-gooderham-building.ts
 *
 * Frame: x east-north-east +, y north-north-west +, z up, metres; origin
 * at the anchor on the ground. Bearing 343.3 (the Toronto street grid; the
 * Wellington Street face runs true in it, Front Street angles in from the
 * south-west). Anchor = area centroid of OSM way/300884214: -79.3743335,
 * 43.6483791.
 *
 * Correction to the brief: the round tower is at the EAST point, where
 * Wellington and Front meet at Church Street, and the flat wall with the
 * Berczy Park mural faces WEST (OSM's turret part way/304467234 sits at
 * the east tip; vagen is taken from Church Street looking west).
 *
 * Identity (from the photos):
 *  1. A narrow wedge of red brick, five storeys, on a triangular plan, its
 *     sharp end a round brick tower.                        (vagen, dxr)
 *  2. The tower rising a storey over the roof and ending in a tall green
 *     copper cone with a flared eave and a finial.     (vagen, dxr, vagen2)
 *  3. A steep grey slate mansard over a green copper cornice, with brick
 *     gabled dormers along both long faces.                          (dxr)
 *  4. The fourth floor's round-headed windows over two-storey groups and
 *     a plain base storey.                                           (dxr)
 *  The west wall carries a trompe-l'oeil mural; it is drawn as plain brick.
 *
 * Plan: OSM way/300884214 (outline) and the turret part way/304467234
 * (a 2.1 m radius drum about (21.3, 3.1)), turned into this frame.
 * Heights (no lidar in Canada):
 *  - City of Toronto 3D Massing 2025 (https://open.toronto.ca/dataset/3d-massing/):
 *    average 21.9 m, top 28.7 m, lidar-derived (read as an upper bound:
 *    both photos put the finial lower).
 *  - photo ratios against the 18 m wall (vagen, end-on from afar, and dxr
 *    agree within 0.5 m): the tower's copper ring 22.3 m, the cone's apex
 *    26.8 m, the finial about 27.6 m; used 22.4, 27.2, 28.0.
 *  - OSM: walls 18 m (part way/945112667), roof 22 m, 5 levels.
 *  - estimated from dxr: the cornice at OSM's 18 m wall height, the
 *    mansard's top 21 m with the dormer gables just under it, the tower a
 *    storey over the roof. Storeys: base 0-4.6, second and third
 *    4.6-11.4, fourth (arched) 12.6-16.6.
 *  - ground: Mapterhorn z15 0.3-1.4 m across the site; elevation 0.
 *
 * Colours: the red brick and the sandstone base pulled to the palette's
 * lightness (OSM building:colour #905047 is the brick in shade); the slate
 * a mid grey (roof); the copper cornice, dormer trim and cone patina green
 * (OSM roof:colour #527F76).
 *
 * Night: windows glow; the tower door is `entrance`; the brick takes a
 * faint wash from the street lamps.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  vagen   "Gooderham Building August 2017 01.jpg", Arild Vågen, CC BY-SA 4.0 —
 *          from Church Street (east), the tower end-on.
 *          https://commons.wikimedia.org/wiki/File:Gooderham_Building_August_2017_01.jpg
 *  dxr     "Gooderham Building, Toronto, East view 20170417 1.jpg", DXR, CC BY-SA 4.0 —
 *          the Front Street face, mansard, dormers and cone from the south-east.
 *          https://commons.wikimedia.org/wiki/File:Gooderham_Building,_Toronto,_East_view_20170417_1.jpg
 *  vagen2  "Gooderham Building August 2017 02.jpg", Arild Vågen, CC BY-SA 4.0 —
 *          the tower close, from below.
 *          https://commons.wikimedia.org/wiki/File:Gooderham_Building_August_2017_02.jpg
 * Massing: City of Toronto, 3D Massing 2025 (Open Government Licence – Toronto).
 * No look-only sources. No commercial imagery.
 *
 * Doubts: storey and roof heights photo-scaled; the Wellington face's
 * dormers drawn like the Front Street ones (seen only obliquely); the fire
 * escape and the mural left out.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { archShape, onWall, rectShape, revolve } from './atl-tech-tower'
import { along, at, capPoly, ccw, circle, cornice, offset, prism, save, smoothWall, wall, type XY } from './atl-flatiron-building'

const brick = new Part(), slate = new Part(), cu = new Part(), win = new Part(), door = new Part()

const CORN = 18, MTOP = 21.0, GABLE = 20.8, DRUM = 22.4, EAVE = 22.8, APEX = 27.2, TIP = 28.0
const TC: XY = [21.3, 3.1], TR = 2.15

// OSM way/300884214 in this frame (counter-clockwise).
const OUT: XY[] = ccw([[23.38, 3.37], [23.35, 2.63], [23.11, 2.03], [22.50, 1.36], [21.94, 1.09], [4.45, -4.01], [-12.97, -9.68], [-15.06, -2.75],
  [-17.27, 5.00], [4.07, 5.10], [21.17, 5.17], [22.05, 5.04], [22.63, 4.69], [23.15, 4.06]])
const SW: XY = [-12.97, -9.68], SE: XY = [21.94, 1.09], NE: XY = [21.17, 5.17], NW: XY = [-17.27, 5.00]

/** Clip a ring to the half-plane f >= 0 (f linear). */
function clip(ring: XY[], f: (p: XY) => number): XY[] {
  const out: XY[] = []
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length], fa = f(a), fb = f(b)
    if (fa >= 0) out.push(a)
    if ((fa >= 0) !== (fb >= 0)) { const t = fa / (fa - fb); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]) }
  }
  return out
}

// ── Body to the cornice ──
prism(brick, OUT, 0, CORN, null, 0)
cornice(cu, OUT, CORN - 0.7, 0.9, 0.45, null)
// A sandstone string course over the base storey.
cornice(brick, OUT, 4.4, 0.4, 0.15, null)

// ── Mansard: slate slopes in from the cornice to a flat top, west of the tower ──
{
  const body = clip(OUT, (q) => 18.6 - q[0])
  const lo = offset(ccw(body), -0.2), hi = offset(ccw(body), -2.2)
  slate.loft([at(lo, CORN + 0.2), at(hi, MTOP)])
  capPoly(slate, lo, CORN + 0.2, true) // ledge under the slope's foot (hidden by the cornice top)
  capPoly(slate, hi, MTOP, true)
}

// ── The tower: brick drum, a storey over the roof, copper ring and cone ──
smoothWall(brick, circle(TC, TR, 16), 0, DRUM)
capPoly(brick, ccw(circle(TC, TR, 16)), DRUM, true)
revolve(cu, TC, [[TR + 0.2, DRUM - 0.6], [TR + 0.3, DRUM + 0.2], [TR + 0.35, EAVE], [TR - 0.35, EAVE + 0.7], [0.55, APEX - 1.4], [0.06, APEX]], 16)
revolve(cu, TC, [[0.12, APEX - 0.1], [0.28, APEX + 0.25], [0.12, APEX + 0.5], [0.05, TIP]], 8)

// ── Windows ──
type Row = { z0: number; z1: number; arch?: boolean; w: number }
const ROWS: Row[] = [
  { z0: 1.0, z1: 3.8, w: 1.7 },
  { z0: 5.2, z1: 11.0, w: 1.6 },
  { z0: 12.6, z1: 16.6, arch: true, w: 1.6 },
]
/** Windows along a face a→b (outside to the right), bays of about `bay`, `margin` clear at each end. */
function windows(a: XY, b: XY, bay: number, margin: number) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round((L - 2 * margin) / bay)), step = (L - 2 * margin) / n
  for (const r of ROWS) for (let k = 0; k < n; k++) {
    const s = margin + step * (k + 0.5)
    onWall(win, a, b, r.arch ? archShape(s, r.w, r.z0, r.z1 - r.w / 2, 6) : rectShape(s - r.w / 2, s + r.w / 2, r.z0, r.z1), 0.06)
  }
  return { n, step }
}
const front = windows(SW, SE, 3.3, 1.6) // Front Street
const well = windows(NE, NW, 3.3, 1.6) // Wellington Street
// The tower's windows face east, a group on three facets per storey band.
{
  const ring = ccw(circle(TC, TR, 16))
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length]
    const mx = (a[0] + b[0]) / 2 - TC[0], my = (a[1] + b[1]) / 2 - TC[1], ang = Math.atan2(my, mx)
    if (Math.abs(ang) > 1.25) continue
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), s0 = 0.12, s1 = L - 0.12
    if (Math.abs(ang) < 0.25) onWall(door, a, b, rectShape(s0, s1, 0.3, 3.0), 0.05)
    else onWall(win, a, b, rectShape(s0, s1, 1.0, 3.8), 0.05)
    onWall(win, a, b, rectShape(s0, s1, 5.2, 11.0), 0.05)
    onWall(win, a, b, rectShape(s0, s1, 12.6, 16.6), 0.05)
    if (Math.abs(ang) < 0.75) onWall(win, a, b, rectShape(s0, s1, 18.9, 21.4), 0.05)
  }
}

// ── Dormers: brick gables standing in the mansard, on both long faces ──
/** A dormer on face a→b at s, w wide, reaching `d` metres in from the wall face. */
function dormer(a: XY, b: XY, s: number, w: number, d: number) {
  const P = (ss: number, dd: number, z: number): V3 => { const p = along(a, b, ss, -dd); return [p[0], p[1], z] }
  const s0 = s - w / 2, s1 = s + w / 2, f = 0.1, z0 = CORN + 0.1, ze = 19.6
  // the gable face, its sides, its slate roof
  brick.quad(P(s0, f, z0), P(s1, f, z0), P(s1, f, ze), P(s0, f, ze))
  brick.tri(P(s0, f, ze), P(s1, f, ze), P(s, f, GABLE))
  brick.quad(P(s0, d, z0), P(s0, f, z0), P(s0, f, ze), P(s0, d, ze))
  brick.quad(P(s1, f, z0), P(s1, d, z0), P(s1, d, ze), P(s1, f, ze))
  const o = 0.3
  slate.quad(P(s0 - o, f - o, ze - 0.3), P(s, f - o, GABLE + 0.2), P(s, d, GABLE + 0.2), P(s0 - o, d, ze - 0.3))
  slate.quad(P(s, f - o, GABLE + 0.2), P(s1 + o, f - o, ze - 0.3), P(s1 + o, d, ze - 0.3), P(s, d, GABLE + 0.2))
  // copper trim on the gable's rakes and a window in it
  cu.tri(P(s0 - o, f - o - 0.02, ze - 0.3), P(s1 + o, f - o - 0.02, ze - 0.3), P(s, f - o - 0.02, GABLE + 0.2))
  brick.tri(P(s0 + 0.15, f - o - 0.04, ze - 0.05), P(s1 - 0.15, f - o - 0.04, ze - 0.05), P(s, f - o - 0.04, GABLE - 0.3))
  win.quad(P(s0 + 0.5, f - 0.06, z0 + 0.9), P(s1 - 0.5, f - 0.06, z0 + 0.9), P(s1 - 0.5, f - 0.06, ze - 0.3), P(s0 + 0.5, f - 0.06, ze - 0.3))
}
for (const [a, b, g] of [[SW, SE, front], [NE, NW, well]] as [XY, XY, { n: number; step: number }][]) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1])
  for (let k = 0; k < g.n; k += 2) {
    const s = 1.6 + g.step * (k + 0.5)
    if (s < 3 || s > L - 3) continue
    if (a === SW && s > L - 4) continue // clear of the tower
    if (a === NE && s < 4) continue
    dormer(a, b, s, 2.6, 1.6)
  }
}
// Two brick chimneys at the west end.
prism(brick, [[-14.6, -4.0], [-13.4, -3.6], [-13.8, -2.4], [-15.0, -2.8]], MTOP - 0.5, MTOP + 2.0, brick, 0.15)
prism(brick, [[-15.4, 2.4], [-14.2, 2.4], [-14.2, 3.6], [-15.4, 3.6]], MTOP - 0.5, MTOP + 2.0, brick, 0.15)
void wall

const lit = (p: V3, n: V3) => (n[2] > 0.7 ? 0.05 : p[2] < 6 ? 0.35 : 0.2)
await save('tor-gooderham-building', 'Gooderham Building', [
  { part: brick, material: { ...finish('gooderham-brick', 0xb06a58), floodlight: lit } },
  { part: slate, material: { ...PALETTE.roof, color: 0x8e959b } },
  { part: cu, material: PALETTE.patina },
  { part: win, material: PALETTE.window },
  { part: door, material: PALETTE.entrance },
], { anchor: [43.6483791, -79.3743335], bearing: 343.3 })
