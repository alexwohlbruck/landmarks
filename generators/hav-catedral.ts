/**
 * Catedral de San Cristóbal de La Habana — procedural, CC0-1.0, no textures.
 * bun generators/hav-catedral.ts
 *
 * Map frame: x east, y north, z up, metres; built in the church's turned
 * frame. Anchor at the area centroid of OSM way/23870813: -82.3518525,
 * 23.1413470. Bearing 336°: the outline's axis, so the model's -y is the
 * baroque front on the Plaza de la Catedral (facing 156°) and +x is the
 * right-hand (east-north-east) side, where the wider tower stands.
 *
 * Evidence
 * - OSM (measured): outline way/23870813 (building=cathedral, 3 levels,
 *   roof:colour red), x -16…17.3, y -25.9…27.1 in this frame, with the
 *   front projecting to y -25 between the towers and a rear notch
 *   (x > 7.5, y > 14.7). Tower parts inside it: way/393306147 (left,
 *   x -15…-8.4) and way/393306146 (right, x 8…17), both y -23.5…-18;
 *   way/393306148 (building:part=roof, roof:shape=dome) x -9.6…5.4,
 *   y -0.9…13.9, the crossing dome.
 * - Photos (Wikimedia Commons, looked at, measured on the frontal ones,
 *   not traced):
 *   front 2024, Dudva, CC0, https://commons.wikimedia.org/wiki/File:Havana_Cathedral_2024.jpg;
 *   front and square, Gorupdebesanez, CC BY-SA 3.0,
 *     https://commons.wikimedia.org/wiki/File:Havana_Cathedral_and_Square_(Jan_2014).jpg;
 *   facade close-up, Gorupdebesanez, CC BY-SA 3.0,
 *     https://commons.wikimedia.org/wiki/File:Havana_Cathedral_front_view_(Jan_2014).jpg;
 *   front from the south-west, Tacorontey, CC BY-SA 4.0,
 *     https://commons.wikimedia.org/wiki/File:Havana_Cathedral,_Cuba.jpg;
 *   front, akasenn, CC BY-SA 3.0, https://commons.wikimedia.org/wiki/File:Havana_Cathedral_crop.jpg;
 *   side street ca. 1880, unknown, public domain,
 *     https://commons.wikimedia.org/wiki/File:Havana_Cathedral_view_from_side_street._ca._1880_s.jpg.
 * - No lidar or orthophoto covers Cuba.
 *
 * Numbers (estimated from the frontal photos, scaled to OSM's 32 m width
 * across both towers: 27.75 px/m on the 2014 square photo, 54.9 px/m on
 * the facade close-up)
 * - The towers are narrower than OSM's tower ways: the photos give left
 *   tower : facade : right tower = 128 : 615 : 190, so the left (west)
 *   tower is 4.6 m wide, the right 6.8 m, the facade between them 20.6 m.
 *   Tower depths from OSM. Corners chamfered (near-octagonal in photos).
 * - Left tower: stages to 9.8, 16.2, 21.3, top cornice 22.0, lantern to
 *   23.6, tiled pyramid to 24.9, cross to 26.3. Right tower: 9.5, 16.2,
 *   21.5, top cornice 22.2, lantern to 23.9, pyramid to 25.3, cross to
 *   26.7. Round-headed openings; the right one's two upper stages are open
 *   belfries with their bells; corner balls on the top cornices.
 * - Facade: lower order to 7.6 with its cornice to 8.4; the upper storey
 *   and gable traced from the close-up as one profile: scrolls at ±9.1,
 *   concave sweeps up to corner blocks at ±7…8.2 (14.3), pilaster tops at
 *   15.6, S-curves up to the crest at 17.8; main door 2.8 × 5 m, side
 *   doors 2.2 × 3.8, quatrefoil rose window at 12.5, round windows over
 *   the side doors, niches.
 * - Estimated from the outline and roof tags only (no photo shows them
 *   well): the nave (10.5 m walls, tiled gable roof to 13.8, low enough to
 *   stay hidden behind the gable as in the front photos), the aisles and
 *   chapels (8 m, tiled lean-to roofs), the crossing dome (drum 9–12.6,
 *   tiled dome to 15.9, lantern to 17, on OSM's dome part).
 *
 * Doubts
 * - The rear and the dome are not photographed in any licensed photo
 *   found; they are kept plain.
 * - The iron crosses, urns and the carving are left out.
 * - Terrain: Mapterhorn z12 here shows a 2 m hump the flat plaza doesn't
 *   have; elevation stays 0.
 *
 * Night: the facade and towers are floodlit over the plaza: `_FLOODLIGHT`
 * on the stone; the windows and doors stay as they are (the doors are wood).
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish, PALETTE } from './palette'

type XY = [number, number]
const stone = new Part(), trim = new Part(), tile = new Part(), win = new Part(), door = new Part(), shade = new Part()

function tri(p: Part, a: V3, b: V3, c: V3, n?: V3[]) { p.tri(a, b, c, undefined, undefined, undefined, n) }
function quad(p: Part, a: V3, b: V3, c: V3, d: V3, n?: [V3, V3, V3, V3]) {
  tri(p, a, b, c, n && [n[0], n[1], n[2]])
  tri(p, a, c, d, n && [n[0], n[2], n[3]])
}
/** A box's sides, and its top unless `top` is null. */
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, top: Part | null = p, bottom = false) {
  quad(p, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1])
  quad(p, [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1])
  quad(p, [x1, y1, z0], [x0, y1, z0], [x0, y1, z1], [x1, y1, z1])
  quad(p, [x0, y1, z0], [x0, y0, z0], [x0, y0, z1], [x0, y1, z1])
  if (top) quad(top, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1])
  if (bottom) quad(p, [x0, y1, z0], [x1, y1, z0], [x1, y0, z0], [x0, y0, z0])
}
/** A ledge: a bevelled band round a box, `out` proud of it. */
function ledge(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, out: number) {
  const r = (o: number, z: number): V3[] => [[x0 - o, y0 - o, z], [x1 + o, y0 - o, z], [x1 + o, y1 + o, z], [x0 - o, y1 + o, z]]
  const rings = [r(0, z0), r(out, z0 + (z1 - z0) * 0.35), r(out, z1), r(0, z1)]
  for (let k = 0; k < 3; k++) for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4
    quad(p, rings[k][i], rings[k][j], rings[k + 1][j], rings[k + 1][i])
  }
  const t = rings[3]
  quad(p, t[0], t[1], t[2], t[3])
}
/** A flat panel on a wall facing -y (the front) at depth y, from x0..x1, z0..z1, optional round head. */
function frontPanel(p: Part, y: number, cx: number, w: number, z0: number, z1: number, arch = false) {
  const r = w / 2
  if (!arch) { quad(p, [cx - r, y, z0], [cx + r, y, z0], [cx + r, y, z1], [cx - r, y, z1]); return }
  const sp = z1 - r
  quad(p, [cx - r, y, z0], [cx + r, y, z0], [cx + r, y, sp], [cx - r, y, sp])
  for (let k = 0; k < 6; k++) {
    const a0 = (k * Math.PI) / 6, a1 = ((k + 1) * Math.PI) / 6
    tri(p, [cx, y, sp], [cx + r * Math.cos(a0), y, sp + r * Math.sin(a0)], [cx + r * Math.cos(a1), y, sp + r * Math.sin(a1)])
  }
}
/** The same on any face of an axis-aligned box: face 0 front (-y), 1 right (+x), 2 back (+y), 3 left (-x). */
function facePanel(p: Part, box: [number, number, number, number], face: number, u: number, w: number, z0: number, z1: number, arch = false, off = 0.05) {
  const [x0, x1, y0, y1] = box
  const cxm = (x0 + x1) / 2, cym = (y0 + y1) / 2
  // Local (u along the face left→right as seen from outside, out-normal).
  const frames: [XY, XY, XY][] = [
    [[cxm, y0 - off], [1, 0], [0, -1]],
    [[x1 + off, cym], [0, 1], [1, 0]],
    [[cxm, y1 + off], [-1, 0], [0, 1]],
    [[x0 - off, cym], [0, -1], [-1, 0]],
  ]
  const [o, t] = frames[face]
  const P = (s: number, z: number): V3 => [o[0] + t[0] * (u + s), o[1] + t[1] * (u + s), z]
  const r = w / 2, sp = arch ? z1 - r : z1
  quad(p, P(-r, z0), P(r, z0), P(r, sp), P(-r, sp))
  if (arch) for (let k = 0; k < 8; k++) {
    const a0 = (k * Math.PI) / 8, a1 = ((k + 1) * Math.PI) / 8
    tri(p, P(0, sp), P(r * Math.cos(a0), sp + r * Math.sin(a0)), P(r * Math.cos(a1), sp + r * Math.sin(a1)))
  }
}
/** An engaged column on the front wall at y: a half-octagon prism. */
function halfColumn(p: Part, y: number, cx: number, r: number, z0: number, z1: number) {
  const n = 4
  for (let k = 0; k < n; k++) {
    const a0 = Math.PI + (k * Math.PI) / n, a1 = Math.PI + ((k + 1) * Math.PI) / n
    const n0: V3 = [Math.cos(a0), Math.sin(a0), 0], n1: V3 = [Math.cos(a1), Math.sin(a1), 0]
    quad(p, [cx + r * n0[0], y + r * n0[1], z0], [cx + r * n1[0], y + r * n1[1], z0], [cx + r * n1[0], y + r * n1[1], z1], [cx + r * n0[0], y + r * n0[1], z1], [n0, n1, n1, n0])
  }
}
/** A flat-fronted slab in the x–z plane from a front outline (counter-clockwise seen from -y), thickness t behind y. */
function slab(p: Part, outline: XY[], y: number, t: number, centre?: XY) {
  const n = outline.length
  // Front face as a fan from the centroid (outline is star-shaped about it).
  const c: XY = centre ?? [outline.reduce((s, q) => s + q[0], 0) / n, outline.reduce((s, q) => s + q[1], 0) / n]
  for (let i = 0; i < n; i++) {
    const a = outline[i], b = outline[(i + 1) % n]
    tri(p, [c[0], y, c[1]], [a[0], y, a[1]], [b[0], y, b[1]])
    quad(p, [b[0], y, b[1]], [a[0], y, a[1]], [a[0], y + t, a[1]], [b[0], y + t, b[1]])
  }
}

// ---------------------------------------------------------------------------
// Body: nave, aisles and chapels behind the front (plan from OSM).

const FY = -25, TY = -23.5 // facade plane, towers' front
// Nave with a tiled gable roof running north–south.
{
  const x0 = -7, x1 = 7, y0 = -24.6, y1 = 27, z = 10.5, zr = 13.8
  box(stone, x0, x1, y0, y1, 0, z, null)
  quad(tile, [x1 + 0.3, y0, z - 0.2], [x1 + 0.3, y1 + 0.3, z - 0.2], [0, y1 + 0.3, zr], [0, y0, zr])
  quad(tile, [x0 - 0.3, y1 + 0.3, z - 0.2], [x0 - 0.3, y0, z - 0.2], [0, y0, zr], [0, y1 + 0.3, zr])
  tri(stone, [x1, y1, z], [x0, y1, z], [0, y1, zr])
}
// Aisles and side chapels: 9 m walls, lean-to tile roofs against the nave.
for (const [x0, x1, y0, y1] of [[-16, -7, -18.4, 27], [7, 17.3, -17.4, 14.7]] as [number, number, number, number][]) {
  const z = 8, zr = 10.2, inner = x0 < 0 ? x1 : x0, outer = x0 < 0 ? x0 : x1
  box(stone, x0, x1, y0, y1, 0, z, null)
  // Tall round-headed windows along the side streets, one per chapel bay.
  const face = x0 < 0 ? 3 : 1, L = y1 - y0, n = Math.round(L / 6.5)
  for (let k = 0; k < n; k++) facePanel(win, [x0, x1, y0, y1], face, -L / 2 + (L * (k + 0.5)) / n, 1.3, 3.2, 6.6, true)
  const o = x0 < 0 ? -0.3 : 0.3
  if (x0 < 0) quad(tile, [outer + o, y1 + 0.3, z - 0.1], [outer + o, y0, z - 0.1], [inner, y0, zr], [inner, y1 + 0.3, zr])
  else quad(tile, [outer + o, y0, z - 0.1], [outer + o, y1 + 0.3, z - 0.1], [inner, y1 + 0.3, zr], [inner, y0, zr])
  // The lean-to's ends.
  for (const [y, front] of [[y0, true], [y1, false]] as [number, boolean][]) {
    const A: V3 = [outer, y, z], B: V3 = [inner, y, z], C: V3 = [inner, y, zr]
    if ((x0 < 0) === front) tri(stone, A, B, C); else tri(stone, B, A, C)
  }
}
// Crossing dome on OSM's dome part: octagonal drum, tiled dome, small lantern.
{
  const cx = -2.1, cy = 6.5, R = 6.2, seg = 8
  const ring = (r: number, z: number, k: number): V3 => [cx + r * Math.cos(((k + 0.5) * 2 * Math.PI) / seg), cy + r * Math.sin(((k + 0.5) * 2 * Math.PI) / seg), z]
  for (let k = 0; k < seg; k++) {
    quad(stone, ring(R, 9, k), ring(R, 9, k + 1), ring(R, 12.2, k + 1), ring(R, 12.2, k))
    quad(trim, ring(R, 12.2, k), ring(R, 12.2, k + 1), ring(R + 0.4, 12.6, k + 1), ring(R + 0.4, 12.6, k))
    const prof: [number, number][] = [[R + 0.4, 12.6], [R * 0.92, 14.0], [R * 0.7, 15.1], [R * 0.38, 15.7], [1.0, 15.9]]
    for (let i = 0; i < prof.length - 1; i++)
      quad(tile, ring(prof[i][0], prof[i][1], k), ring(prof[i][0], prof[i][1], k + 1), ring(prof[i + 1][0], prof[i + 1][1], k + 1), ring(prof[i + 1][0], prof[i + 1][1], k))
    const w: V3 = ring(R, 0, k), w1: V3 = ring(R, 0, k + 1), m: XY = [(w[0] + w1[0]) / 2, (w[1] + w1[1]) / 2]
    const dx = (w1[0] - w[0]) / 6, dy = (w1[1] - w[1]) / 6, nx = (m[0] - cx) * 0.01, ny = (m[1] - cy) * 0.01
    quad(win, [m[0] - dx + nx, m[1] - dy + ny, 10.0], [m[0] + dx + nx, m[1] + dy + ny, 10.0], [m[0] + dx + nx, m[1] + dy + ny, 11.7], [m[0] - dx + nx, m[1] - dy + ny, 11.7])
  }
  box(trim, cx - 0.9, cx + 0.9, cy - 0.9, cy + 0.9, 15.8, 17.0)
}

// ---------------------------------------------------------------------------
// The baroque front between the towers.

{
  const W = 10.3
  // Lower storey wall, a little forward of the towers (OSM).
  box(stone, -W, W, FY, -23.5, 0, 7.6, null)
  // Its entablature: a projecting cornice band.
  ledge(trim, -W, W, FY, -23.5, 7.6, 8.4, 0.45)
  // Upper storey and gable as one flat-faced profile, traced from the
  // close-up front photo (right half, mirrored; 54.9 px/m): the concave
  // sweep up from the scrolls, the corner blocks, the pilaster tops, then
  // the S-curves stepping up to the small central crest.
  const half: XY[] = [
    [9.6, 8.4], [9.6, 10.9], [9.1, 11.6], [8.4, 12.3], [7.9, 12.9], [7.8, 13.5], [8.2, 13.8], [8.2, 14.3],
    [7.0, 14.3], [7.0, 15.0], [6.6, 15.4], [5.8, 15.6], [3.6, 15.6], [3.0, 15.8], [2.5, 16.2], [2.2, 16.5],
    [1.6, 16.5], [1.3, 16.8], [0.9, 17.3], [0.4, 17.6],
  ]
  const outline: XY[] = [[-9.6, 8.4], ...half, [0, 17.8], ...[...half].reverse().map(([x, z]): XY => [-x, z])]
  outline.splice(outline.length - 1, 1) // the last mirrored point is (-9.6, 8.4) again
  slab(stone, outline, FY + 0.3, 1.6, [0, 12])
  // A pale coping along the whole wavy top edge, so the outline reads.
  {
    const top = outline.slice(2, outline.length - 1) // from the scroll up, over the crest, and down
    const y = FY + 0.25
    for (let i = 0; i < top.length - 1; i++) {
      const [ax, az] = top[i], [bx, bz] = top[i + 1]
      quad(trim, [bx, y, bz - 0.35], [ax, y, az - 0.35], [ax, y, az], [bx, y, bz])
    }
  }
  // Cornice band across the upper order, and the caps of the corner blocks.
  box(trim, -7.6, 7.6, FY - 0.05, FY + 0.4, 13.3, 13.85)
  for (const s of [-1, 1]) {
    box(trim, s > 0 ? 6.9 : -8.4, s > 0 ? 8.4 : -6.9, FY + 0.1, FY + 0.5, 14.1, 14.5)
    // The scroll at the foot of each sweep, a round boss.
    const c: XY = [s * 9.1, 11.0]
    const disc: XY[] = Array.from({ length: 8 }, (_, k) => [c[0] + 0.6 * Math.cos((k * Math.PI) / 4), c[1] + 0.6 * Math.sin((k * Math.PI) / 4)] as XY)
    slab(trim, disc, FY + 0.1, 0.2)
    // Low balustrade over the outer bays, against the towers.
    box(trim, s > 0 ? 9.6 : -W, s > 0 ? W : -9.6, FY + 0.2, -23.5, 8.4, 9.4)
  }
  // Engaged columns: pairs flanking each bay, both storeys.
  for (const x of [-9.9, -6.0, -5.1, -3.2, -2.3, 2.3, 3.2, 5.1, 6.0, 9.9]) halfColumn(trim, FY, x, 0.38, 0.6, 7.6)
  for (const x of [-6.3, -5.2, -2.4, 2.4, 5.2, 6.3]) halfColumn(trim, FY + 0.3, x, 0.34, 8.4, 13.3)
  // Doors: the main portal and the two side doors, oak in a pale surround.
  frontPanel(trim, FY - 0.03, 0, 3.6, 0, 5.9)
  frontPanel(door, FY - 0.06, 0, 2.8, 0, 5.2)
  for (const s of [-1, 1]) {
    frontPanel(trim, FY - 0.03, s * 7.7, 2.8, 0, 4.4)
    frontPanel(door, FY - 0.06, s * 7.7, 2.2, 0, 3.8)
    // Round windows over the side doors.
    const c: XY = [s * 7.7, 5.9]
    const disc: XY[] = Array.from({ length: 8 }, (_, k) => [c[0] + 0.65 * Math.cos((k * Math.PI) / 4), c[1] + 0.65 * Math.sin((k * Math.PI) / 4)] as XY)
    slab(win, disc, FY - 0.06, 0.03)
    // Niches in the bays beside the door, both storeys.
    frontPanel(shade, FY - 0.04, s * 4.15, 1.2, 1.6, 4.6, true)
    frontPanel(shade, FY + 0.26, s * 4.0, 1.2, 9.2, 11.7, true)
  }
  // The quatrefoil rose window over the door.
  const rose: XY[] = []
  for (let k = 0; k < 16; k++) {
    const a = (k * 2 * Math.PI) / 16, r = 1.05 + 0.25 * Math.cos(4 * a)
    rose.push([r * Math.cos(a), 12.5 + r * Math.sin(a)])
  }
  slab(trim, rose.map(([x, z]): XY => [x * 1.25, 12.5 + (z - 12.5) * 1.25]), FY + 0.24, 0.05)
  slab(win, rose, FY + 0.18, 0.03)
}

// ---------------------------------------------------------------------------
// Towers: chamfered stages stepping in at bevelled ledges; round-headed
// openings (the right tower's two upper stages open belfries with their
// bells); a small octagonal lantern with arched openings, corner balls, a
// low tiled pyramid, a block and the cross.

/** The ring of a chamfered rectangle, counter-clockwise from above. */
function octRing(x0: number, x1: number, y0: number, y1: number, c: number, z: number): V3[] {
  return [[x0 + c, y0, z], [x1 - c, y0, z], [x1, y0 + c, z], [x1, y1 - c, z], [x1 - c, y1, z], [x0 + c, y1, z], [x0, y1 - c, z], [x0, y0 + c, z]]
}
function oct(p: Part, x0: number, x1: number, y0: number, y1: number, c: number, z0: number, z1: number, top: Part | null = null) {
  const a = octRing(x0, x1, y0, y1, c, z0), b = octRing(x0, x1, y0, y1, c, z1)
  for (let i = 0; i < 8; i++) { const j = (i + 1) % 8; quad(p, a[i], a[j], b[j], b[i]) }
  if (top) for (let i = 1; i < 7; i++) tri(top, b[0], b[i], b[i + 1])
}
function octLedge(p: Part, x0: number, x1: number, y0: number, y1: number, c: number, z0: number, z1: number, out: number) {
  const r = [octRing(x0, x1, y0, y1, c, z0), octRing(x0 - out, x1 + out, y0 - out, y1 + out, c, z0 + (z1 - z0) * 0.35), octRing(x0 - out, x1 + out, y0 - out, y1 + out, c, z1)]
  for (let k = 0; k < 2; k++) for (let i = 0; i < 8; i++) { const j = (i + 1) % 8; quad(p, r[k][i], r[k][j], r[k + 1][j], r[k + 1][i]) }
  for (let i = 1; i < 7; i++) tri(p, r[2][0], r[2][i], r[2][i + 1])
}
/** A convex flat shape (u, z) on a face of an axis-aligned box (see facePanel). */
function facePoly(p: Part, bx: [number, number, number, number], face: number, pts: XY[], off: number) {
  const [x0, x1, y0, y1] = bx, cxm = (x0 + x1) / 2, cym = (y0 + y1) / 2
  const frames: [XY, XY][] = [[[cxm, y0 - off], [1, 0]], [[x1 + off, cym], [0, 1]], [[cxm, y1 + off], [-1, 0]], [[x0 - off, cym], [0, -1]]]
  const [o, t] = frames[face]
  const P = ([u, z]: XY): V3 => [o[0] + t[0] * u, o[1] + t[1] * u, z]
  for (let i = 1; i < pts.length - 1; i++) tri(p, P(pts[0]), P(pts[i]), P(pts[i + 1]))
}
const BELL: XY[] = [[-0.5, 0], [0.5, 0], [0.44, 0.25], [0.32, 0.75], [0.2, 1.05], [0, 1.15], [-0.2, 1.05], [-0.32, 0.75], [-0.44, 0.25]]

type Stage = { z0: number; z1: number; inset: number; openings: 'window' | 'arch' | 'belfry' }
function tower(x0: number, x1: number, y0: number, y1: number, stages: Stage[], lantern: number) {
  let ins = 0
  const C = 0.45 // corner chamfer (the photos show softened, near-octagonal corners)
  for (const st of stages) {
    ins = st.inset
    const b: [number, number, number, number] = [x0 + ins, x1 - ins, y0 + ins, y1 - ins]
    oct(stone, b[0], b[1], b[2], b[3], C, st.z0, st.z1)
    octLedge(trim, b[0], b[1], b[2], b[3], C, st.z1, st.z1 + 0.7, 0.45)
    const w = Math.min(b[1] - b[0], b[3] - b[2])
    for (let f = 0; f < 4; f++) {
      if (st.openings === 'window') facePanel(win, b, f, 0, w * 0.18, st.z1 - 3.2, st.z1 - 1.8, true)
      else if (st.openings === 'arch') {
        facePanel(trim, b, f, 0, w * 0.4, st.z0 + 0.8, st.z1 - 0.7, true, 0.03)
        facePanel(win, b, f, 0, w * 0.3, st.z0 + 1.0, st.z1 - 0.9, true)
      } else {
        const ow = w * 0.48, oz0 = st.z0 + 0.9, oz1 = st.z1 - 0.5
        facePanel(trim, b, f, 0, ow + 0.6, oz0 - 0.3, oz1 + 0.2, true, 0.03) // stone surround
        facePanel(shade, b, f, 0, ow, oz0, oz1, true)
        const bs = ow * 0.62, bz = oz0 + 0.4
        facePoly(door, b, f, BELL.map(([u, z]): XY => [u * bs * 1.6, bz + z * bs * 1.3]), 0.08) // the bell
        facePanel(trim, b, f, 0, ow, oz0, oz0 + 0.35, false, 0.1) // railing
      }
    }
  }
  // Lantern on the top cornice.
  const top = stages[stages.length - 1].z1 + 0.7
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, hw = (x1 - x0) * 0.3, hd = (y1 - y0) * 0.3
  const L: [number, number, number, number] = [cx - hw, cx + hw, cy - hd, cy + hd]
  oct(stone, L[0], L[1], L[2], L[3], hw * 0.42, top, top + lantern)
  for (let f = 0; f < 4; f++) facePanel(shade, L, f, 0, Math.min(hw, hd) * 0.75, top + 0.25, top + lantern - 0.3, true)
  octLedge(trim, L[0], L[1], L[2], L[3], hw * 0.42, top + lantern, top + lantern + 0.3, 0.2)
  // Corner balls.
  const e = ins + 0.35
  for (const [bx, by] of [[x0 + e, y0 + e], [x1 - e, y0 + e], [x1 - e, y1 - e], [x0 + e, y1 - e]]) box(trim, bx - 0.22, bx + 0.22, by - 0.22, by + 0.22, top, top + 0.55)
  // Low octagonal pyramid in tile, a stone block, the cross.
  const z0 = top + lantern + 0.3, zt = z0 + 1.1, ring = octRing(L[0] - 0.2, L[1] + 0.2, L[2] - 0.2, L[3] + 0.2, hw * 0.42 + 0.1, z0)
  const apex = octRing(cx - 0.35, cx + 0.35, cy - 0.35, cy + 0.35, 0.14, zt)
  for (let i = 0; i < 8; i++) { const j = (i + 1) % 8; quad(tile, ring[i], ring[j], apex[j], apex[i]) }
  box(stone, cx - 0.35, cx + 0.35, cy - 0.35, cy + 0.35, zt, zt + 0.35)
  box(trim, cx - 0.1, cx + 0.1, cy - 0.1, cy + 0.1, zt + 0.35, zt + 1.55)
  box(trim, cx - 0.4, cx + 0.4, cy - 0.1, cy + 0.1, zt + 1.05, zt + 1.25)
}
// Left (west) tower, the narrower: 4.6 m against the right one's 6.8 (the
// photos' 128 : 190 px over a 32 m front). Stages from the 2014 front photo.
tower(-15, -10.4, TY, -18.5, [
  { z0: 0, z1: 9.8, inset: 0, openings: 'window' },
  { z0: 10.5, z1: 16.2, inset: 0.25, openings: 'arch' },
  { z0: 16.9, z1: 21.3, inset: 0.45, openings: 'arch' },
], 1.6)
tower(10.2, 17, TY, -17.5, [
  { z0: 0, z1: 9.5, inset: 0, openings: 'window' },
  { z0: 10.2, z1: 16.2, inset: 0.25, openings: 'belfry' },
  { z0: 16.9, z1: 21.5, inset: 0.45, openings: 'belfry' },
], 1.7)

// ---------------------------------------------------------------------------
// Colours from the daylight photos: the weathered coral limestone reads a
// warm grey-ochre, pulled to the palette's lightness; carved members a
// shade paler; tile roofs and the tower cupolas a faded terracotta-pink;
// doors dark oak; open belfries and niches in shadow.
const flood = (_p: V3, n: V3): number => (n[2] > 0.7 ? 0.2 : 1)
const parts = [
  { part: stone, material: { ...finish('havana-coral', 0xd9cfbb), floodlight: flood } },
  { part: trim, material: { ...finish('havana-coral-trim', 0xe8dfcd), floodlight: flood } },
  { part: tile, material: finish('havana-tile', 0xc98d76) },
  { part: win, material: PALETTE.window },
  { part: door, material: finish('door-oak', 0x8c6a52) },
  { part: shade, material: finish('belfry-shade', 0x6d665c) },
]
const triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
if (triangles > 5000) throw new Error(`Triangle budget exceeded: ${triangles}`)
const glb = writeGlb('Catedral de La Habana', parts, {
  license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
  bearing: 336, osm: 'way/23870813', height: 26.8,
})
if (glb.length > 256000) throw new Error(`File budget exceeded: ${glb.length}`)
const out = new URL('../models/hav-catedral.glb', import.meta.url).pathname
await Bun.write(out, glb)
console.log(`${out}: ${triangles} triangles, ${glb.length} bytes (${(glb.length / 1024).toFixed(1)} KiB)`)
for (const { part, material } of parts) console.log(`  ${material.name}: ${part.triangles}`)
