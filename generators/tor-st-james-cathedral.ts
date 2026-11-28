/**
 * Cathedral Church of St. James, Toronto (1850-53, Frederick William
 * Cumberland and Thomas Ridout; tower and spire completed 1874, Henry
 * Langley) — original procedural geometry, CC0-1.0.
 * bun generators/tor-st-james-cathedral.ts
 *
 * Frame: x east-north-east +, y north-north-west +, z up, metres; origin
 * at the anchor on the ground. Bearing 343.3 (the Toronto street grid; the
 * nave runs true in it). Anchor = area centroid of OSM way/35154281:
 * -79.3739847, 43.6504968. The tower stands on King Street at the south
 * (-y) end; the apse is at the north.
 *
 * Identity (from the photos):
 *  1. The very tall slender octagonal spire in green copper, with gabled
 *     lucarnes at its foot and a band a third of the way up, rising from a
 *     square buff-brick tower with corner buttresses and pinnacles, belfry
 *     lancets and clock faces in small gables.         (woodrich, delso)
 *  2. The Gothic Revival body in buff (yellow) brick: a tall nave with a
 *     steep green copper roof, lean-to aisles, short transepts, lancet
 *     windows between buttresses, and a polygonal apse.          (woodrich)
 *  3. The deep pointed portal at the foot of the tower.          (woodrich)
 *
 * Plan: OSM way/35154281 and its parts (see `replaces`), turned into this
 * frame: tower body way/945326995 (11.5 m square), spire way/945326993
 * (7.9 m at its foot), corner pinnacles way/1009793029-36, porch
 * way/945326994, nave way/945788906 + 1009793023, aisles, transept arms,
 * chancel and apse, the front blocks either side of the tower.
 * Heights (no lidar in Canada):
 *  - published: 92.9 m to the top of the cross (Wikipedia, "Cathedral
 *    Church of St. James (Toronto)"); OSM spire part 47-92.9 m.
 *  - OSM parts: tower 47 m; corner pinnacles 47-55, their spirelets
 *    55-63; nave ridge 27.5 (8 m roof); aisles 15 (4 m lean-to);
 *    transept arms 15.5; chancel 24 (7 m roof); the porch's gable 15 m;
 *    the front blocks 17 m with gables to 22.
 *  - measured in woodrich (near-orthographic at the spire: its foot's
 *    width to its height 5.7, OSM's 7.9 m to 45.9 m gives 5.8): the
 *    lucarnes 48-54 m, the band at 62 m, the cross from 91 m; the corner
 *    pinnacles' tips 57 m (OSM 63; used 60); the clock gables 43-46 m,
 *    the belfry lancets 33-42 m.
 *  - City of Toronto 3D Massing 2025 (https://open.toronto.ca/dataset/3d-massing/):
 *    average 18.1 m (the nave and aisle roofs), top 70.8 m (lidar misses
 *    the slim upper spire); consistent with the body's heights.
 *  - ground: Mapterhorn z15 0.6-1.3 m across the site; elevation 0.
 *
 * Colours: the yellow-buff brick and the pale stone dressings (woodrich),
 * pulled to the palette's lightness; the spire and the roofs green copper
 * (patina; OSM roof:colour green).
 *
 * Night: the tower and spire are floodlit; the lancets glow; the portal is
 * `entrance`.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  woodrich "Cathedral Church of St. James, Toronto, Ontario, 2025-08-25 01.jpg",
 *           Chris Woodrich, CC BY-SA 4.0 — from the park (south-west), the
 *           whole tower and spire.
 *           https://commons.wikimedia.org/wiki/File:Cathedral_Church_of_St._James,_Toronto,_Ontario,_2025-08-25_01.jpg
 *  delso    "St James' Cathedral, Toronto, Canada.jpg", Diego Delso, CC BY-SA 3.0 —
 *           the tower top and spire close.
 *           https://commons.wikimedia.org/wiki/File:St_James%27_Cathedral,_Toronto,_Canada.jpg
 * Massing: City of Toronto, 3D Massing 2025 (Open Government Licence – Toronto).
 * No look-only sources. No commercial imagery.
 *
 * Doubts: the north (apse) end and the east side are drawn from the plan
 * and the south-west photo only; the spire's crockets and the tower's
 * finer tracery are left out; the vestry block at the north-west is a
 * plain low block.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { gableRoof, hipRoof, onWall, pyramid, rectShape, revolve } from './atl-tech-tower'
import { box, ccw, circle, cornice, prism, save, type XY } from './atl-flatiron-building'

const brick = new Part(), stone = new Part(), cu = new Part(), win = new Part(), door = new Part()

/** A pointed (equilateral) lancet: width w centred at s, from z0, springing at zs. */
function lancet(s: number, w: number, z0: number, zs: number, seg = 4): [number, number][] {
  const pts: [number, number][] = [[s - w / 2, z0], [s + w / 2, z0]]
  for (let i = 0; i <= seg; i++) { const a = (Math.PI / 3) * (i / seg); pts.push([s - w / 2 + w * Math.cos(a), zs + w * Math.sin(a)]) }
  for (let i = seg - 1; i >= 0; i--) { const a = (Math.PI / 3) * (i / seg); pts.push([s + w / 2 - w * Math.cos(a), zs + w * Math.sin(a)]) }
  // keep it convex for onWall's fan: drop the duplicate apex
  return pts.filter((p, i, arr) => i === 0 || Math.hypot(p[0] - arr[i - 1][0], p[1] - arr[i - 1][1]) > 1e-6)
}
/** Lancets along a wall a→b (outside to the right), one per bay. */
function lancets(a: XY, b: XY, n: number, w: number, z0: number, zs: number, margin = 1.0) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), step = (L - 2 * margin) / n
  for (let k = 0; k < n; k++) onWall(win, a, b, lancet(margin + step * (k + 0.5), w, z0, zs), 0.06)
}
const rect = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]

// ── Nave, clerestory and its steep copper roof ──
const NX0 = -7.9, NX1 = 9.1, NY0 = -19.2, NY1 = 17.3, NW = 19.5, NR = 27.5
prism(brick, rect(NX0, NX1, NY0, NY1), 0, NW, null, 0)
cornice(stone, rect(NX0, NX1, NY0, NY1), NW - 0.5, 0.5, 0.25, null)
gableRoof(cu, brick, NX0, NX1, NY0, NY1, NW, NR, 'y', 0.4, 0.3)
lancets([NX1, NY0], [NX1, NY1], 7, 1.4, 15.6, 17.6)
lancets([NX0, NY1], [NX0, NY0], 7, 1.4, 15.6, 17.6)

// ── Aisles (lean-to roofs against the nave) and transept arms ──
for (const [x0, x1, y0, y1, out] of [[-12.45, NX0, -16.0, -0.8, -1], [NX1, 13.7, -16.0, -1.2, 1], [-11.9, NX0, 6.9, 17.3, -1], [NX1, 13.5, 6.6, 17.3, 1]] as [number, number, number, number, number][]) {
  prism(brick, rect(x0, x1, y0, y1), 0, 11, null, 0)
  const xo = out < 0 ? x0 : x1, xi = out < 0 ? x1 : x0
  // lean-to: from 11 at the outer wall up to 15 at the nave
  const A: V3 = [xo - out * -0.4, y0 - 0.3, 10.8], Bv: V3 = [xo - out * -0.4, y1 + 0.3, 10.8], C: V3 = [xi, y1 + 0.3, 15], D: V3 = [xi, y0 - 0.3, 15]
  if (out < 0) cu.quad(A, D, C, Bv); else cu.quad(Bv, C, D, A)
  for (const y of [y0, y1]) {
    const tri: V3[] = [[xo, y, 11], [xi, y, 11], [xi, y, 15]]
    if ((y === y0) === (out < 0)) brick.tri(tri[0], tri[2], tri[1]); else brick.tri(tri[0], tri[1], tri[2])
  }
  const a: XY = out < 0 ? [xo, y1] : [xo, y0], b: XY = out < 0 ? [xo, y0] : [xo, y1]
  lancets(a, b, Math.max(1, Math.round((y1 - y0) / 4.4)), 1.9, 2.4, 7.4)
  // buttresses between the bays, capped in stone
  const n = Math.max(1, Math.round((y1 - y0) / 4.4))
  for (let k = 0; k <= n; k++) {
    const y = y0 + ((y1 - y0) * k) / n
    box(brick, out < 0 ? xo - 0.8 : xo, out < 0 ? xo : xo + 0.8, y - 0.4, y + 0.4, 0, 9.4, stone, 0.25)
  }
}
// Transept arms, gabled to east and west.
for (const [x0, x1] of [[-16.4, NX0], [NX1, 16.5]] as [number, number][]) {
  prism(brick, rect(x0, x1, -0.8, 6.9), 0, 11, null, 0)
  gableRoof(cu, brick, x0, x1, -0.8, 6.9, 11, 15.5, 'x', 0.3, 0.3)
  const xo = x0 < 0 ? x0 : x1, a: XY = x0 < 0 ? [xo, 6.9] : [xo, -0.8], b: XY = x0 < 0 ? [xo, -0.8] : [xo, 6.9]
  onWall(win, a, b, lancet(3.85, 2.6, 2.4, 9.2), 0.06)
}

// ── Chancel and the polygonal apse ──
{
  const ap: XY[] = ccw([[-7.2, NY1 - 0.2], [9.3, NY1 - 0.2], [9.25, 25.3], [4.7, 29.8], [-3.0, 30.0], [-7.2, 25.8]])
  prism(brick, ap, 0, 17, null, 0)
  cornice(stone, ap, 16.5, 0.5, 0.25, null)
  hipRoof(cu, -7.2, 9.3, NY1 - 0.2, 29.6, 17, 24, 0.35)
  for (let i = 0; i < ap.length; i++) {
    const a = ap[i], b = ap[(i + 1) % ap.length]
    if (Math.hypot(b[0] - a[0], b[1] - a[1]) < 4 || Math.min(a[1], b[1]) < NY1) continue
    onWall(win, a, b, lancet(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2, 2.2, 6, 12.5), 0.06)
  }
  // the low chancel aisles and the vestry
  prism(brick, rect(9.1, 13.6, 16.9, 23.7), 0, 8, cu, 0.2)
  prism(brick, rect(-11.8, -7.2, 17.5, 24.6), 0, 8, cu, 0.2)
  prism(brick, ccw([[-7.3, 24.4], [-7.36, 37.0], [-13.15, 37.1], [-13.97, 31.7], [-13.1, 27.5], [-11.7, 24.5]]), 0, 5.5, cu, 0.2)
}

// ── The front blocks either side of the tower, gabled to King Street ──
for (const [x0, x1] of [[-15.7, -5.3], [6.2, 16.0]] as [number, number][]) {
  prism(brick, rect(x0, x1, -26.9, -16.0), 0, 13, null, 0)
  gableRoof(cu, brick, x0, x1, -26.9, -16.0, 13, 19, 'y', 0.3, 0.3)
  onWall(win, [x0, -26.9], [x1, -26.9], lancet((x1 - x0) / 2, 3.0, 3.0, 11.2), 0.06)
  for (const x of [x0 + 0.5, x1 - 0.5]) {
    box(brick, x - 0.6, x + 0.6, -27.5, -26.3, 0, 16, stone, 0.2)
    pyramid(stone, [x, -26.9], 0.6, 16, 21, 4)
  }
}

// ── The tower ──
const TX0 = -5.3, TX1 = 6.2, TY0 = -28.1, TY1 = -16.7, TOP = 47
const TC: XY = [(TX0 + TX1) / 2, (TY0 + TY1) / 2]
prism(brick, rect(TX0, TX1, TY0, TY1), 0, TOP, null, 0)
cornice(stone, rect(TX0, TX1, TY0, TY1), TOP - 0.8, 0.8, 0.35, stone)
for (const z of [14.5, 30.5]) cornice(stone, rect(TX0, TX1, TY0, TY1), z, 0.6, 0.25, null)
// corner buttresses, stepping in, and the corner pinnacles over them
for (const [cx, cy] of [[TX0, TY0], [TX1, TY0], [TX1, TY1], [TX0, TY1]] as XY[]) {
  const sx = cx < TC[0] ? -1 : 1, sy = cy < TC[1] ? -1 : 1
  box(brick, Math.min(cx, cx + sx * 1.0), Math.max(cx, cx + sx * 1.0), Math.min(cy, cy - sy * 1.6), Math.max(cy, cy - sy * 1.6), 0, 40, stone, 0.3)
  box(brick, Math.min(cx, cx - sx * 1.6), Math.max(cx, cx - sx * 1.6), Math.min(cy, cy + sy * 1.0), Math.max(cy, cy + sy * 1.0), 0, 40, stone, 0.3)
  const p: XY = [cx - sx * 0.7, cy - sy * 0.7]
  box(stone, p[0] - 0.9, p[0] + 0.9, p[1] - 0.9, p[1] + 0.9, TOP - 1, 55, null, 0.2)
  pyramid(stone, p, 0.95, 55, 60, 8, Math.PI / 8)
}
// belfry lancets, clock faces under gablets, lower lancets, on all four faces
{
  const faces: [XY, XY][] = [[[TX0, TY0], [TX1, TY0]], [[TX1, TY0], [TX1, TY1]], [[TX1, TY1], [TX0, TY1]], [[TX0, TY1], [TX0, TY0]]]
  for (const [a, b] of faces) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    for (const s of [L / 2 - 1.5, L / 2 + 1.5]) onWall(win, a, b, lancet(s, 1.9, 33, 40.4), 0.06)
    onWall(win, a, b, lancet(L / 2, 2.6, 18.5, 26.5), 0.06)
    const t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: XY = [t[1], -t[0]], m: XY = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
    // a gablet rising over the parapet with the clock in it
    const P = (s: number, z: number, d = 0.25): V3 => [m[0] + t[0] * s + n[0] * d, m[1] + t[1] * s + n[1] * d, z]
    stone.quad(P(-2.4, TOP - 1.2), P(2.4, TOP - 1.2), P(2.4, TOP + 0.3), P(-2.4, TOP + 0.3))
    stone.tri(P(-2.4, TOP + 0.3), P(2.4, TOP + 0.3), P(0, TOP + 3.0))
    const ring = Array.from({ length: 12 }, (_, i) => { const q = (i / 12) * Math.PI * 2; return P(1.15 * Math.cos(q), TOP - 0.6 + 1.15 * Math.sin(q), 0.32) })
    for (let i = 1; i < 11; i++) stone.tri(ring[0], ring[i], ring[i + 1])
    const face = Array.from({ length: 12 }, (_, i) => { const q = (i / 12) * Math.PI * 2; return P(0.95 * Math.cos(q), TOP - 0.6 + 0.95 * Math.sin(q), 0.36) })
    for (let i = 1; i < 11; i++) win.tri(face[0], face[i], face[i + 1])
  }
}
// The porch with its deep pointed portal.
prism(brick, rect(-3.6, 4.3, -30.3, TY0 + 0.2), 0, 8.2, null, 0)
gableRoof(cu, stone, -3.6, 4.3, -30.3, TY0 + 0.2, 8.2, 14.6, 'y', 0.2, 0.25)
onWall(door, [-3.6, -30.3], [4.3, -30.3], lancet(3.95, 3.4, 0.2, 5.0), 0.06)

// ── The spire: octagonal, green copper, with lucarnes at its foot ──
{
  const SC: XY = [0.45, -22.4], R0 = 3.95 / Math.cos(Math.PI / 8)
  const oct = (r: number, z: number) => ccw(circle(SC, r, 8, Math.PI / 8)).map(([x, y]) => [x, y, z] as V3)
  // a short octagonal drum, then the taper with a band at 62 m
  cu.loft([oct(R0 * 0.98, TOP - 0.5), oct(R0 * 0.98, TOP + 1.2)])
  const taper = (z: number) => R0 * 0.96 * (1 - (z - (TOP + 1.2)) / (91 - (TOP + 1.2)))
  cu.loft([oct(R0 * 0.98, TOP + 1.2), oct(taper(61.6), 61.6)])
  cu.loft([oct(taper(61.6) + 0.25, 61.6), oct(taper(62.6) + 0.25, 62.6)])
  cu.loft([oct(taper(62.6), 62.6), oct(0.12, 91)])
  // the cross
  box(stone, SC[0] - 0.1, SC[0] + 0.1, SC[1] - 0.1, SC[1] + 0.1, 90.6, 92.9, null, 0)
  box(stone, SC[0] - 0.7, SC[0] + 0.7, SC[1] - 0.1, SC[1] + 0.1, 91.7, 91.95, null, 0)
  // four lucarnes, one on each cardinal face of the spire's foot
  for (let i = 0; i < 4; i++) {
    const q = (Math.PI / 2) * i, n: XY = [Math.cos(q), Math.sin(q)], t: XY = [-n[1], n[0]]
    const d0 = R0 * 0.93 * Math.cos(Math.PI / 8) + 0.3
    const P = (s: number, d: number, z: number): V3 => [SC[0] + n[0] * d + t[0] * s, SC[1] + n[1] * d + t[1] * s, z]
    const w = 1.0, z0 = TOP + 1.2, ze = 51.5, zt = 54.2, back = d0 - 2.2
    cu.quad(P(-w, d0, z0), P(w, d0, z0), P(w, d0, ze), P(-w, d0, ze))
    cu.tri(P(-w, d0, ze), P(w, d0, ze), P(0, d0, zt))
    cu.quad(P(w, d0, ze), P(w, back, ze), P(0, back, zt), P(0, d0, zt))
    cu.quad(P(-w, back, ze), P(-w, d0, ze), P(0, d0, zt), P(0, back, zt))
    cu.quad(P(w, back, z0), P(w, back, ze), P(w, d0, ze), P(w, d0, z0))
    cu.quad(P(-w, d0, z0), P(-w, d0, ze), P(-w, back, ze), P(-w, back, z0))
    win.quad(P(-0.5, d0 + 0.04, z0 + 0.6), P(0.5, d0 + 0.04, z0 + 0.6), P(0.5, d0 + 0.04, ze), P(-0.5, d0 + 0.04, ze))
  }
}
void revolve; void rectShape

const lit = (p: V3, n: V3) => (n[2] > 0.75 ? 0.05 : p[2] > 30 || (p[1] < -16 && Math.abs(p[0]) < 8) ? 0.8 : 0.3)
await save('tor-st-james-cathedral', 'Cathedral Church of St. James', [
  { part: brick, material: { ...finish('sjc-brick', 0xe2d2ab), floodlight: lit } },
  { part: stone, material: { ...PALETTE.trim, floodlight: lit } },
  { part: cu, material: { ...PALETTE.patina, floodlight: (p: V3) => (p[2] > 45 ? 0.5 : 0) } },
  { part: win, material: PALETTE.window },
  { part: door, material: PALETTE.entrance },
], { anchor: [43.6504968, -79.3739847], bearing: 343.3 })
