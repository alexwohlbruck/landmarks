/**
 * Soldiers' Tower, University of Toronto (1924, Sproatt & Rolph)
 * — original procedural geometry, CC0-1.0.
 * bun generators/tor-soldiers-tower.ts
 *
 * Map frame: x east, y north, z up, metres; origin at the anchor on the
 * lowest ground. Bearing 343.5 (the campus grid). Anchor = centroid of OSM
 * way/28822997: -79.3952198, 43.6635441. Elevation 0.
 *
 * Identity (photos below):
 *  1. The four big crocketed corner pinnacles, each a cluster of spirelets,
 *     standing over a pierced parapet: the crown read from far away.
 *                                                        (lund, uctower)
 *  2. Pale clasping buttresses at every corner, rising in set-offs from the
 *     ground to the pinnacles; the walls between them grey rubble.
 *  3. The pointed passage arch through the base (north-south).      (lund)
 *  4. On the south face, the tall traceried memorial window, the gilt
 *     clock and the belfry window with its tracery under the frieze.
 *
 * Plan: OSM way/28822997 and its parts 1030251450-468, turned into the
 * frame: a 9.4 m square body (x -4.7..4.5, y -4.6..4.7), corner buttresses
 * to 10 m reaching the outline at about ±6, corner shafts 2.3 m square
 * from 10 to 33, the parapet 33-36 and the pinnacles 33-43.6; the passage
 * between OSM's two 5 m side strips (x -2.1..1.9).
 * Heights: 43.6 to the pinnacle tips (published; Wikipedia, OSM), parapet
 * 33-36 (OSM); City of Toronto 3D Massing 2025 gives 43.2. Openings
 * photo-scaled from lund (the base 12 m = 460 px, corrected for the upward
 * view against the 33 m parapet): the passage 4 m wide, 4.2 m to the
 * spring and 6.6 to the apex, the outer moulding to 7.6; the memorial
 * window 3.2 m wide, 10-17 m; the clock at 22.5 m, 3.6 m across; the
 * belfry window 2.6 m wide, 26-31 m.
 * Estimated: the pinnacles' cluster form (lund, uctower), the north face
 * (taken as the south's: OSM gives the passage on both), the east and west
 * faces' lower windows.
 * Colour: grey-buff rubble #978a74 and buff limestone dressings #cfc4ae,
 * from lund (evening sun) and uctower; the clock's gilt numerals as a gold
 * ring.
 *
 * Night: the tower is floodlit (`_FLOODLIGHT`), most on the dressings and
 * the upper stages; the memorial and belfry windows are `window`.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  lund     "Soldiers' Tower, University of Toronto, Toronto, Ontario
 *           (29920135681).jpg", Ken Lund, CC BY-SA 2.0 (south)
 *  uctower  "Soldiers Tower viewed from University College Tower, University
 *           of Toronto, 1987 - panoramio.jpg", A J Butler, CC BY 3.0 (high)
 *  mutovkin "The Soldiers' Tower and Hart House, UofT (2001)
 *           (50945688457).jpg", Sergei Mutovkin, CC BY 2.0 (south)
 * Massing: City of Toronto, 3D Massing 2025,
 * https://open.toronto.ca/dataset/3d-massing/ (Open Government Licence –
 * Toronto). No look-only sources. No commercial imagery.
 *
 * Kept apart from Hart House (relation/1989), which OSM maps as a separate
 * building touching the tower's east side; the memorial arcade west of the
 * tower is not an OSM building and is not drawn.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { onWall, pyramid, rectShape, revolve } from './atl-tech-tower'
import { box, capPoly, circle, prism, save, type XY } from './atl-flatiron-building'

const wall = new Part(), dress = new Part(), win = new Part(), shade = new Part(), gold = new Part()

const X0 = -4.7, X1 = 4.5, Y0 = -4.6, Y1 = 4.7, TOP = 33, PAR = 36, TIP = 43.6
type Side = 'S' | 'E' | 'N' | 'W'
function face(s: Side, d = 0): [XY, XY] {
  return s === 'S' ? [[X0, Y0 - d], [X1, Y0 - d]] : s === 'E' ? [[X1 + d, Y0], [X1 + d, Y1]] : s === 'N' ? [[X1, Y1 + d], [X0, Y1 + d]] : [[X0 - d, Y1], [X0 - d, Y0]]
}
const W = (s: Side) => (s === 'S' || s === 'N' ? X1 - X0 : Y1 - Y0)

/**
 * A two-centred pointed arch outline centred at s: width w, from z0, springing
 * at zs, its apex h over the spring (h = 0.866 w is equilateral; less is a
 * flatter, drop arch).
 */
function pointed(s: number, w: number, z0: number, zs: number, seg = 5, h = 0.866 * w): [number, number][] {
  const c = (h * h - (w * w) / 4) / w, r = w / 2 + c, pts: [number, number][] = [[s - w / 2, z0], [s + w / 2, z0]]
  const top = Math.atan2(h, c) // the right flank is centred at (s - c, zs)
  for (let i = 0; i <= seg; i++) { const a = (i / seg) * top; pts.push([s - c + r * Math.cos(a), zs + r * Math.sin(a)]) }
  for (let i = seg - 1; i >= 0; i--) { const a = (i / seg) * top; pts.push([s + c - r * Math.cos(a), zs + r * Math.sin(a)]) }
  return pts
}

// ── The body: the rubble walls, with the passage through the base ──
// the two side walls of the passage, then the body over it
box(wall, X0, -2.1, Y0, Y1, 0, 5.5, null, 0)
box(wall, 1.9, X1, Y0, Y1, 0, 5.5, null, 0)
box(shade, -2.1, 1.9, Y0, Y1, 4.2, 5.5, null, 0, true) // the passage's arched head, dark
prism(wall, [[X0, Y0], [X1, Y0], [X1, Y1], [X0, Y1]], 5.5, TOP, null, 0)
// string courses and the carved frieze under the parapet
for (const [z, h] of [[0, 1.0], [8.6, 0.4], [18.6, 0.4], [30.4, 1.6]] as [number, number][]) box(dress, X0 - 0.12, X1 + 0.12, Y0 - 0.12, Y1 + 0.12, z, z + h, null, 0)
// the pierced parapet: a pale band with a row of dark openings on each face
prism(dress, [[X0 - 0.1, Y0 - 0.1], [X1 + 0.1, Y0 - 0.1], [X1 + 0.1, Y1 + 0.1], [X0 - 0.1, Y1 + 0.1]], TOP, PAR, dress, 0.15)

for (const s of ['S', 'E', 'N', 'W'] as Side[]) {
  const [a, b] = face(s), L = W(s), m = L / 2
  const [pa, pb] = face(s, 0.1)
  for (let k = 0; k < 5; k++) onWall(shade, pa, pb, pointed(1.55 + k * 1.55, 0.7, 34.0, 35.0, 3), 0.05)
  // the belfry window under the frieze: dressed surround, traceried lights
  onWall(dress, a, b, pointed(m, 3.4, 25.0, 27.6, 5, 2.5), 0.04)
  onWall(win, a, b, pointed(m, 2.6, 25.4, 27.8, 5, 2.0), 0.08)
  for (const d of [-0.45, 0.45]) onWall(dress, a, b, rectShape(m + d - 0.09, m + d + 0.09, 25.4, 29.4), 0.1)
  onWall(dress, a, b, rectShape(m - 1.3, m + 1.3, 27.6, 27.78), 0.1)
  // the clock: a gilt ring of numerals and its hands
  if (s !== 'E') {
    onWall(gold, a, b, circle([m, 22.5], 1.8, 16) as [number, number][], 0.05)
    onWall(wall, a, b, circle([m, 22.5], 1.4, 16) as [number, number][], 0.07)
    onWall(gold, a, b, rectShape(m - 0.08, m + 0.08, 22.4, 23.7), 0.09)
    onWall(gold, a, b, [[m, 22.4], [m + 1.0, 21.8], [m + 1.05, 21.95], [m + 0.05, 22.6]], 0.09)
    for (const d of [-2.6, 2.6]) onWall(shade, a, b, pointed(m + d, 0.35, 20.6, 21.8, 2), 0.06)
  }
  if (s === 'S' || s === 'N') {
    // the passage arch: the dressed moulding and the dark head over the opening
    for (const d of [-1, 1]) onWall(dress, a, b, rectShape(m + d * 2.0 - (d < 0 ? 0.9 : 0), m + d * 2.0 + (d > 0 ? 0.9 : 0), 1.0, 4.2), 0.04)
    onWall(dress, a, b, pointed(m, 5.8, 4.2, 4.2, 6, 3.4), 0.04)
    onWall(shade, a, b, pointed(m, 4.0, 4.0, 4.2, 6, 2.4), 0.07)
    // the tall memorial window
    onWall(dress, a, b, pointed(m, 4.0, 9.6, 14.6, 6, 2.9), 0.04)
    onWall(win, a, b, pointed(m, 3.2, 10.0, 14.6, 6, 2.5), 0.08)
    for (const d of [-0.8, 0, 0.8]) onWall(dress, a, b, rectShape(m + d - 0.09, m + d + 0.09, 10.0, 16.0), 0.1)
    for (const z of [12.4, 14.6]) onWall(dress, a, b, rectShape(m - 1.6, m + 1.6, z, z + 0.16), 0.1)
  } else {
    // the side faces: a pair of tall lancets over the arcade and Hart House roofs
    for (const d of [-1.1, 1.1]) {
      onWall(dress, a, b, pointed(m + d, 1.3, 11.4, 15.6, 4), 0.04)
      onWall(win, a, b, pointed(m + d, 0.9, 11.6, 15.6, 4), 0.08)
    }
  }
}

// ── The corner buttresses, the shafts in set-offs, and the pinnacles ──
for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
  const ex = sx < 0 ? X0 : X1, ey = sy < 0 ? Y0 : Y1
  // the clasping buttresses: one along each face, out to the OSM outline
  const lo = (u: number, v: number) => Math.min(u, v), hi = (u: number, v: number) => Math.max(u, v)
  box(dress, lo(ex, ex + sx * 1.3), hi(ex, ex + sx * 1.3), lo(ey, ey - sy * 1.35), hi(ey, ey - sy * 1.35), 0, 10, dress, 0.2)
  box(dress, lo(ex, ex - sx * 1.4), hi(ex, ex - sx * 1.4), lo(ey, ey + sy * 1.4), hi(ey, ey + sy * 1.4), 0, 10, dress, 0.2)
  box(dress, lo(ex + sx * 0.05, ex - sx * 1.4), hi(ex + sx * 0.05, ex - sx * 1.4), lo(ey + sy * 0.05, ey - sy * 1.35), hi(ey + sy * 0.05, ey - sy * 1.35), 0, 10, dress, 0.2)
  const bx = [Math.min(ex - sx * 1.4, ex + sx * 1.35), Math.max(ex - sx * 1.4, ex + sx * 1.35)]
  const by = [Math.min(ey - sy * 1.4, ey + sy * 1.4), Math.max(ey - sy * 1.4, ey + sy * 1.4)]
  // set-offs: each stage a little slimmer, with a sloped cap
  const stages: [number, number, number][] = [[10, 20, 0.15], [20, 28, 0.35], [28, TOP + 0.4, 0.5]]
  for (const [z0, z1, inset] of stages) {
    const r: [number, number, number, number] = [bx[0] + inset, bx[1] - inset, by[0] + inset, by[1] - inset]
    box(dress, r[0], r[1], r[2], r[3], z0, z1, null, 0)
    pyramid(dress, [(r[0] + r[1]) / 2, (r[2] + r[3]) / 2], (r[1] - r[0]) / 2 + 0.08, z1, z1 + 0.7)
  }
  // the pinnacle: a square base with four spirelets, then the tall octagonal spire
  const c: XY = [(bx[0] + bx[1]) / 2, (by[0] + by[1]) / 2]
  box(dress, c[0] - 0.95, c[0] + 0.95, c[1] - 0.95, c[1] + 0.95, TOP, 38.0, null, 0.1)
  for (const dx of [-0.72, 0.72]) for (const dy of [-0.72, 0.72]) pyramid(dress, [c[0] + dx, c[1] + dy], 0.26, 38.0, 40.6)
  revolve(dress, c, [[0.85, 38.0], [0.66, 39.0], [0.34, 42.2], [0.14, 43.0], [0, TIP]], 8, Math.PI / 8)
}
// spirelets mid-face on the buttresses (lund: the smaller pinnacles at the set-offs)
for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
  const ex = sx < 0 ? X0 : X1, ey = sy < 0 ? Y0 : Y1
  pyramid(dress, [ex - sx * 1.8, ey - sy * 0.15], 0.22, PAR, 38.2)
  pyramid(dress, [ex - sx * 0.15, ey - sy * 1.8], 0.22, PAR, 38.2)
}

if (process.env.DBG) console.log({ wall: wall.triangles, dress: dress.triangles, win: win.triangles, shade: shade.triangles, gold: gold.triangles })
const lit = (p: V3, n: V3) => (n[2] > 0.7 ? 0.1 : p[2] > 18 ? 0.85 : 0.55)
await save('tor-soldiers-tower', "Soldiers' Tower", [
  { part: wall, material: { ...finish('st-rubble', 0x857a66), floodlight: lit } },
  { part: dress, material: { ...finish('st-dressing', 0xcfc4ae), floodlight: lit } },
  { part: win, material: PALETTE.window },
  { part: shade, material: finish('st-shade', 0x5b5853) },
  { part: gold, material: finish('st-gilt', 0xc9a64a) },
], { height: TIP, anchor: [43.6635441, -79.3952198], bearing: 343.5 }, 5000)
