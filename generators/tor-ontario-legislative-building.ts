/**
 * Ontario Legislative Building, Queen's Park, Toronto (1893, R. A. Waite)
 * — original procedural geometry, CC0-1.0.
 * bun generators/tor-ontario-legislative-building.ts
 *
 * Map frame: x east, y north, z up, metres; origin at the anchor on the
 * lowest ground. Bearing 343.5: the building is square to Toronto's grid
 * (16.5 degrees west of north) and is built in that turned frame; its -y
 * face is the south front on Queen's Park Crescent. Anchor = centroid of
 * OSM way/15089986: -79.391663, 43.6625689. Elevation 0.
 *
 * Identity (from the photos below):
 *  1. The centre block on the south front: a very steep slate hip roof with
 *     a flat crested top, a stone wall dormer with a gable on its front,
 *     and the three big round-arched windows with a row of four oculi over
 *     them.                                              (dxr, kua, sokolov)
 *  2. The two square towers flanking it, with round shafts on their front
 *     corners and green copper domes (the west one with a round rose
 *     window, the east one an arched window).                  (dxr, kua)
 *  3. The three-arched porch with its balcony, and the steps.       (dxr)
 *  4. The long low wings to the end pavilions, whose steep hipped roofs
 *     carry a big wall gable on the south face; the east wing's green
 *     pyramid roof behind the front.                    (dxr, kua, sokolov)
 *  5. Behind, the side wings, the north-west and north-east pavilions with
 *     their bays and tall chimneys, and the north wing with its two
 *     apses.                                                   (ne, plan)
 *
 * Plan: OSM way/15089986 and its building:part ways 960958805-960958889,
 * turned into the frame; each block below is drawn on its OSM part's
 * rectangle (to within about 0.5 m).
 * Heights: OSM's part heights (tagged "estimated; source Bing") are about
 * 1.4 times too high against the photos and the city massing, so the
 * heights are photo-scaled from kua (the two towers' outer faces, 36.4 m
 * apart in OSM, are 293 px: 8.05 px/m), corrected for each part's distance
 * behind the front:
 *  - tower walls 35, domes to 42, finials 44 (OSM 32 / 45);
 *  - centre block eaves 30, roof's crested top 50 (City of Toronto 3D
 *    Massing 2025, lidar-derived, gives the building's top at 55; kua
 *    scales 48, dxr about 52);
 *  - end pavilions eaves 23, ridge 31; wings eaves 16, ridge 23; east
 *    green pyramid 27; porch 11 (OSM).
 *  - estimated: the rear blocks (eaves 20-24, from the ne photo against
 *    its windows), the north wing (15, OSM 20 scaled), the chimneys.
 * Colour: the Credit Valley sandstone is a warm red-brown in sun (dxr,
 * kua), drawn #b7826f pulled to the palette's lightness, with darker
 * courses and the rusticated base #8f5b4b; the slate roofs dark grey
 * #80868c; the domes and the east pyramid a weathered grey-green copper
 * #7c9a8c (darker than the palette's copper, as in dxr).
 * The east wing (OSM way/960958836, pyramidal) is a slate skirt with the
 * ribbed copper pyramid set back on it (dxr); the round rear chimneys have
 * stone caps (ne).
 * Left out: carving, the cresting's detail, the small roof dormers on the
 * side and rear wings, the courtyard-side windows.
 *
 * Ground: Mapterhorn varies 1.0-2.7 m over the footprint, lowest at the
 * north-west corner; the walls run to y = 0. It rises to about 2.3 m over
 * the base at the porch and steps (OSM way/960958887), so the landing is
 * at 2.4 m with two flights down, and the porch doors start at 2.2 m.
 *
 * Night: the stone is floodlit (`_FLOODLIGHT`, strongest on the centre
 * block and towers); windows are `window`; the porch arches `entrance`.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  dxr      "Ontario Legislative Building, Toronto, South view 20170417 1.jpg",
 *           DXR, CC BY-SA 4.0 (south, close)
 *  kua      "Queen's Park - Toronto - 2010 (cropped-rotated).jpg", Benson Kua,
 *           CC BY-SA 2.0 (south, far; used for the heights)
 *  sokolov  "Ontario Legislative Building, Toronto.jpg", Maksim Sokolov
 *           (Maxergon), CC BY-SA 4.0 (south)
 *  ne       "Legislative Assembly of Ontario, Toronto. View from north-east.jpg",
 *           Sarbjit Bahga, CC BY-SA 4.0
 *  west     "Ontario Legislative Building - West Wing Exterior, October 12
 *           2026.jpg", Dillan Payne, CC BY-SA 4.0 (south-west pavilion)
 * Massing: City of Toronto, 3D Massing 2025,
 * https://open.toronto.ca/dataset/3d-massing/ (Open Government Licence –
 * Toronto). No look-only sources. No commercial imagery.
 *
 * Doubts: the scaling of OSM heights rests on kua's perspective; the
 * north wing and the rear blocks are not well photographed (one NE photo);
 * the roof's top is drawn 5 m under the massing's maximum.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { archShape, gableRoof, hipRoof, onWall, pyramid, rectShape, revolve } from './atl-tech-tower'
import { at, box, capPoly, circle, cornice, prism, save, smoothWall, type XY } from './atl-flatiron-building'

const stone = new Part(), band = new Part(), roof = new Part(), copper = new Part(), win = new Part(), door = new Part()

type Rect = [number, number, number, number] // x0, x1, y0, y1
type Side = 'S' | 'E' | 'N' | 'W'
const ring = ([x0, x1, y0, y1]: Rect): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
function face([x0, x1, y0, y1]: Rect, s: Side): [XY, XY] {
  return s === 'S' ? [[x0, y0], [x1, y0]] : s === 'E' ? [[x1, y0], [x1, y1]] : s === 'N' ? [[x1, y1], [x0, y1]] : [[x0, y1], [x0, y0]]
}
const len2 = (a: XY, b: XY) => Math.hypot(b[0] - a[0], b[1] - a[1])

type Row = { z0: number; z1: number; arch?: boolean; w: number; bay: number }
function windows(a: XY, b: XY, rows: Row[], margin = 1.5, s0 = 0, s1 = len2(a, b)) {
  for (const r of rows) {
    const L = s1 - s0 - 2 * margin
    if (L < r.w) continue
    const n = Math.max(1, Math.round(L / r.bay)), step = L / n
    for (let k = 0; k < n; k++) {
      const s = s0 + margin + step * (k + 0.5)
      onWall(win, a, b, r.arch ? archShape(s, r.w, r.z0, r.z1 - r.w / 2, 4) : rectShape(s - r.w / 2, s + r.w / 2, r.z0, r.z1), 0.06)
    }
  }
}

const BASE = 4.6 // the rusticated base storey, darker
/** A stone block with its dark base skin, string course and cornice. */
function block(r: Rect, eave: number, courses: number[] = []) {
  prism(stone, ring(r), 0, eave, null, 0)
  prism(band, ring([r[0] - 0.03, r[1] + 0.03, r[2] - 0.03, r[3] + 0.03]), 0, BASE, null, 0)
  for (const z of courses) prism(band, ring([r[0] - 0.12, r[1] + 0.12, r[2] - 0.12, r[3] + 0.12]), z, z + 0.5, null, 0)
  cornice(band, ring(r), eave - 0.8, 0.8, 0.4, null)
}

/** A wall gable on face a→b (axis-aligned, outside to the right). */
function wallGable(a: XY, b: XY, z: number, W: number, D: number, up: number, peak: number, at = 0.5, rows?: Row[]) {
  const L = len2(a, b), t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: XY = [t[1], -t[0]]
  const s = L * at, c: XY = [a[0] + t[0] * s, a[1] + t[1] * s]
  const p1: XY = [c[0] - t[0] * W, c[1] - t[1] * W], p2: XY = [c[0] + t[0] * W - n[0] * D, c[1] + t[1] * W - n[1] * D]
  const x0 = Math.min(p1[0], p2[0]), x1 = Math.max(p1[0], p2[0]), y0 = Math.min(p1[1], p2[1]), y1 = Math.max(p1[1], p2[1])
  box(stone, x0, x1, y0, y1, z - 1.5, z + up, null, 0)
  gableRoof(roof, stone, x0, x1, y0, y1, z + up, z + peak, Math.abs(t[0]) > 0.5 ? 'y' : 'x', 0.3, 0.25)
  if (rows) windows(a, b, rows, 0, s - W, s + W)
  else onWall(win, a, b, archShape(s, W * 0.8, z + 0.3, z + up - W * 0.4, 6), 0.06)
}

/** A truncated hip roof: eaves at z0 round r (with overhang), a flat top at z1 inset by dx, dy. */
function flatHip(r: Rect, z0: number, z1: number, dx: number, dy: number, over = 0.4) {
  const o: XY[] = ring([r[0] - over, r[1] + over, r[2] - over, r[3] + over])
  const i: XY[] = ring([r[0] + dx, r[1] - dx, r[2] + dy, r[3] - dy])
  roof.loft([at(o, z0), at(i, z1)])
  capPoly(roof, i, z1, true)
  capPoly(roof, o, z0, false)
}

const WING_ROWS: Row[] = [
  { z0: 1.6, z1: 3.9, w: 1.4, bay: 3.4 },
  { z0: 5.8, z1: 10.2, arch: true, w: 1.6, bay: 3.4 },
  { z0: 11.6, z1: 14.4, w: 1.4, bay: 3.4 },
]
const PAV_ROWS: Row[] = [
  { z0: 1.6, z1: 3.9, w: 1.5, bay: 3.2 },
  { z0: 6.0, z1: 10.6, arch: true, w: 1.7, bay: 3.2 },
  { z0: 12.2, z1: 16.0, w: 1.5, bay: 3.2 },
  { z0: 17.6, z1: 21.2, arch: true, w: 1.3, bay: 3.2 },
]

// ── The centre block ──
const CB: Rect = [-17.2, 16.6, -50.3, -22.5]
const EAVE = 30, TOP = 50
block(CB, EAVE, [BASE, 12.6, 23])
flatHip(CB, EAVE, TOP, 13.4, 10.6, 0.5)
// the crested top: a dark iron rail and four corner finials
{
  const r: Rect = [CB[0] + 13.4, CB[1] - 13.4, CB[2] + 10.6, CB[3] - 10.6]
  for (const [a, b] of [face(r, 'S'), face(r, 'N')]) box(roof, Math.min(a[0], b[0]), Math.max(a[0], b[0]), a[1] - 0.15, a[1] + 0.15, TOP, TOP + 1.3, roof, 0.05)
  for (const [a, b] of [face(r, 'E'), face(r, 'W')]) box(roof, a[0] - 0.15, a[0] + 0.15, Math.min(a[1], b[1]), Math.max(a[1], b[1]), TOP, TOP + 1.3, roof, 0.05)
  for (const [x, y] of ring(r)) pyramid(roof, [x, y], 0.35, TOP, TOP + 2.6)
}
// The front between the towers: three great arched windows, four oculi, and the gabled wall dormer.
{
  const a: XY = [-10.1, -50.3], b: XY = [9.8, -50.3], L = len2(a, b)
  for (let k = 0; k < 3; k++) {
    const s = L / 2 + (k - 1) * 5.6
    onWall(band, a, b, archShape(s, 4.6, 13.4, 19.6, 10), 0.04)
    onWall(win, a, b, archShape(s, 3.8, 13.6, 19.6, 10), 0.08)
  }
  for (let k = 0; k < 4; k++) {
    const s = L / 2 + (k - 1.5) * 3.9
    onWall(band, a, b, circle([s, 25.2], 1.25, 12), 0.04)
    onWall(win, a, b, circle([s, 25.2], 0.95, 12), 0.08)
  }
  windows(a, b, [{ z0: 27.3, z1: 29.2, w: 1.0, bay: 2.2 }], 5)
  wallGable(a, b, EAVE, 4.6, 4.5, 4.0, 8.8, 0.5, [{ z0: EAVE + 0.4, z1: EAVE + 3.4, w: 1.1, bay: 2.3 }])
  // the side faces of the centre block between the towers and the wings
  for (const s of ['E', 'W'] as Side[]) {
    const [fa, fb] = face(CB, s)
    windows(fa, fb, [{ z0: 13.8, z1: 19.6, arch: true, w: 1.8, bay: 4 }, { z0: 24.5, z1: 28.4, w: 1.3, bay: 3 }], 1.5, ...(s === 'E' ? [5.8, 21.2] : [7.8, 22]) as [number, number])
  }
}
// the rear part of the centre block, its two pyramid-roofed rooms and the two round chimneys
block([-17.7, 16.8, -22.9, -2.8], 22, [BASE])
hipRoof(roof, -17.7, 16.8, -22.9, -2.8, 22, 29, 0.4)
for (const r of [[6.6, 16.8, -13.8, 1.5], [-18.4, -7.9, -9.4, 1.2]] as Rect[]) {
  block(r, 24)
  pyramid(roof, [(r[0] + r[1]) / 2, (r[2] + r[3]) / 2], (r[1] - r[0]) / 2 + 0.3, 24, 32)
}
for (const c of [[5.9, -1.5], [-7.2, -1.5]] as XY[]) {
  smoothWall(stone, circle(c, 1.65, 12), 0, 40)
  revolve(band, c, [[1.95, 39.4], [1.95, 40.6]], 12)
  revolve(band, c, [[1.7, 40.6], [1.2, 41.4], [0, 41.8]], 12)
}

// ── The four towers ──
function tower(r: Rect, wallTop: number, front: boolean, rose: boolean) {
  const [x0, x1, y0, y1] = r, c: XY = [(x0 + x1) / 2, (y0 + y1) / 2]
  block(r, wallTop, [BASE, 12.6, 23])
  // round shafts on the front corners, rising a little over the cornice
  if (front) for (const p of [[x0, y0], [x1, y0]] as XY[]) {
    const q: XY = [p[0] + (p[0] < c[0] ? 0.45 : -0.45), p[1] + 0.45]
    smoothWall(stone, circle(q, 0.95, 10), 0, wallTop + 0.6)
    revolve(band, q, [[1.1, wallTop + 0.6], [0.9, wallTop + 1.2], [0, wallTop + 2.4]], 10)
  }
  // the drum and the copper dome
  const R = Math.min(x1 - x0, y1 - y0) / 2 - 0.4
  revolve(stone, c, [[R - 0.2, wallTop], [R - 0.2, wallTop + 1.3]], 12, 0, false, false)
  revolve(copper, c, [[R + 0.3, wallTop + 1.3], [R + 0.4, wallTop + 2.6], [R + 0.25, wallTop + 4.0], [R * 0.78, wallTop + 5.6],
    [R * 0.3, wallTop + 6.6], [0.35, wallTop + 7.1], [0, wallTop + 9.2]], 12)
  if (!front) return
  const [a, b] = face(r, 'S'), L = len2(a, b)
  windows(a, b, [{ z0: 13.6, z1: 19.8, w: 0.9, bay: 2.1 }], 2.2)
  windows(a, b, [{ z0: 30.2, z1: 32.4, arch: true, w: 1.1, bay: 2.4 }], 2.2)
  if (rose) {
    onWall(band, a, b, circle([L / 2, 25.6], 2.05, 14), 0.04)
    onWall(win, a, b, circle([L / 2, 25.6], 1.7, 14), 0.08)
  } else {
    onWall(band, a, b, archShape(L / 2, 2.6, 23.8, 26.6, 8), 0.04)
    onWall(win, a, b, archShape(L / 2, 2.0, 24.0, 26.6, 8), 0.08)
  }
  const [sa, sb] = face(r, x0 < 0 ? 'W' : 'E')
  windows(sa, sb, [{ z0: 13.6, z1: 19.8, w: 0.9, bay: 2.1 }, { z0: 24, z1: 27.6, arch: true, w: 1.2, bay: 2.4 }], 2.2)
}
tower([-18.4, -10.1, -54.3, -44.5], 35, true, true)
tower([9.8, 18.0, -54.3, -44.5], 35, true, false)
tower([-18.6, -10.7, -28.9, -19.2], 32, false, false)
tower([9.6, 17.5, -28.5, -18.6], 32, false, false)

// ── The porch, its balcony, and the steps ──
{
  const P: Rect = [-10.2, 9.9, -54.2, -50.3]
  prism(stone, ring(P), 0, 10.2, stone, 0.2)
  prism(band, ring([P[0] - 0.03, P[1] + 0.03, P[2] - 0.03, P[3] + 0.03]), 0, BASE, null, 0)
  cornice(band, ring(P), 9.4, 0.8, 0.35, stone)
  // the balcony's parapet
  prism(band, ring([P[0], P[1], P[2], P[2] + 0.4]), 10.2, 11, band, 0.1)
  const [a, b] = face(P, 'S'), L = len2(a, b)
  onWall(door, a, b, archShape(L / 2, 4.4, 2.2, 6.2, 10), 0.06)
  for (const d of [-1, 1]) onWall(door, a, b, archShape(L / 2 + d * 6.4, 3.4, 2.2, 5.4, 8), 0.06)
  for (const s of ['E', 'W'] as Side[]) { const [fa, fb] = face(P, s); onWall(door, fa, fb, archShape(1.95, 2.4, 2.2, 4.8, 8), 0.06) }
  // the landing and the flights down to the walk: the map's terrain rises
  // about 2.3 m over the base at the porch, so the landing stands at 2.4
  box(stone, -10.8, 10.9, -56.6, -54.2, 0, 2.4, stone, 0.1)
  box(stone, -11.6, 11.7, -59.4, -56.6, 0, 2.0, stone, 0.1)
  box(stone, -12.5, 12.8, -62.3, -59.4, 0, 1.6, stone, 0.1)
}

// ── The front wings ──
const WW: Rect = [-44.0, -17.2, -30.3, -2.6], EW: Rect = [16.6, 40.5, -29.1, -2.3]
block(WW, 16, [BASE])
hipRoof(roof, ...WW, 16, 23.5, 0.4)
block(EW, 16, [BASE])
// a slate skirt round the eaves, then the ribbed copper pyramid (OSM way/960958836, pyramidal) set back on it
flatHip(EW, 16, 18.6, 3.2, 3.2)
pyramid(copper, [(EW[0] + EW[1]) / 2, (EW[2] + EW[3]) / 2], (EW[1] - EW[0]) / 2 - 3.2, 18.6, 27.5)
for (const r of [WW, EW]) {
  const [a, b] = face(r, 'S')
  windows(a, b, WING_ROWS, 1.2)
}
// the west wing's three gabled dormers
for (const t of [0.2, 0.5, 0.8]) wallGable([-44.0, -30.3], [-17.2, -30.3], 16, 2.0, 3.5, 3.0, 5.6, t)
// the link from the east wing to the south-east pavilion
const EL: Rect = [40.5, 47.1, -36.0, -0.2]
block(EL, 16, [BASE])
hipRoof(roof, ...EL, 16, 20, 0.4)
windows(...face(EL, 'S'), WING_ROWS, 0.8)

// ── The end pavilions ──
for (const r of [[-60.8, -43.9, -42.9, -19.3], [47.1, 63.2, -42.6, -19.4]] as Rect[]) {
  const [x0, x1, y0, y1] = r, out: Side = x0 < 0 ? 'W' : 'E'
  block(r, 23, [BASE, 11.6, 17])
  hipRoof(roof, x0, x1, y0, y1, 23, 31, 0.5)
  for (const p of [[x0, y0], [x1, y0]] as XY[]) {
    const q: XY = [p[0] + (p[0] < (x0 + x1) / 2 ? 0.5 : -0.5), p[1] + 0.5]
    smoothWall(stone, circle(q, 0.85, 10), 0, 24)
    revolve(roof, q, [[1.0, 24], [0, 26.6]], 10)
  }
  const [a, b] = face(r, 'S')
  windows(a, b, PAV_ROWS, 2.0)
  wallGable(a, b, 23, 5.2, 5.5, 3.6, 8.6, 0.5, [{ z0: 23.4, z1: 26.0, arch: true, w: 1.1, bay: 2.4 }])
  const [sa, sb] = face(r, out)
  windows(sa, sb, PAV_ROWS, 2.0)
  // chimneys
  box(band, (x0 + x1) / 2 - 0.9, (x0 + x1) / 2 + 0.9, y1 - 4, y1 - 2.2, 24, 29.5, band, 0.15)
}

// ── The side wings and the rear pavilions ──
for (const s of [-1, 1]) {
  const SW: Rect = s < 0 ? [-62.8, -44.4, -19.3, 12.6] : [43.0, 63.0, -19.4, 13.3]
  block(SW, 16, [BASE])
  hipRoof(roof, ...SW, 16, 23, 0.4)
  windows(...face(SW, s < 0 ? 'W' : 'E'), WING_ROWS, 1.2)
  windows(...face(SW, s < 0 ? 'E' : 'W'), WING_ROWS, 1.2, 9, 32)
  const RP: Rect = s < 0 ? [-66.0, -41.6, 12.4, 34.7] : [40.2, 64.7, 13.3, 35.9]
  block(RP, 20, [BASE, 11.6])
  hipRoof(roof, ...RP, 20, 29, 0.5)
  for (const sd of ['N', s < 0 ? 'W' : 'E', s < 0 ? 'E' : 'W'] as Side[]) {
    const [a, b] = face(RP, sd)
    windows(a, b, [...WING_ROWS, { z0: 16, z1: 18.8, w: 1.4, bay: 3.4 }], 1.6)
    if (sd !== 'N') wallGable(a, b, 20, 3.4, 4.5, 3.4, 7.6, 0.5)
  }
  // the round bay on the courtyard side
  const bc: XY = s < 0 ? [-41.6, 22.6] : [40.2, 23.6]
  smoothWall(stone, circle(bc, 4.4, 14), 0, 16)
  revolve(band, bc, [[4.75, 15.2], [4.75, 16]], 14)
  revolve(roof, bc, [[4.75, 16], [0, 20.5]], 14)
  // the tall chimneys (ne)
  for (const cx of [RP[0] + 4, RP[1] - 4]) box(band, cx - 1.0, cx + 1.0, RP[3] - 2.6, RP[3] - 0.6, 24, 34, band, 0.15)
}

// ── The side porches ──
for (const r of [[-74.3, -65.2, -20.9, -9.2], [65.7, 75.2, -19.4, -8.2]] as Rect[]) {
  block(r, 7.5)
  hipRoof(roof, ...r, 7.5, 9.5, 0.3)
  const [a, b] = face(r, r[0] < 0 ? 'W' : 'E'), L = len2(a, b)
  for (const d of [-1, 0, 1]) onWall(door, a, b, archShape(L / 2 + d * 3.6, 2.6, 0.6, 4.6, 8), 0.06)
}

// ── The north wing and its link ──
{
  const NW: Rect = [-21.5, 17.0, 23.0, 68.5]
  block(NW, 15, [BASE])
  hipRoof(roof, ...NW, 15, 21, 0.4)
  for (const s of ['N', 'E', 'W'] as Side[]) windows(...face(NW, s), WING_ROWS, 2)
  for (const [c, r] of [[[-21.6, 44.3], 5.0], [[17.1, 44.7], 5.4]] as [XY, number][]) {
    smoothWall(stone, circle(c, r, 14), 0, 14)
    revolve(band, c, [[r + 0.3, 13.3], [r + 0.3, 14]], 14)
    revolve(roof, c, [[r + 0.3, 14], [0, 18]], 14)
  }
  block([-4.9, 3.4, -2.8, 23.0], 12)
  capPoly(roof, ring([-4.9, 3.4, -2.8, 23.0]), 12.01, true)
}

if (process.env.DBG) console.log({ stone: stone.triangles, band: band.triangles, roof: roof.triangles, copper: copper.triangles, win: win.triangles, door: door.triangles })
// Night: the stone is floodlit, brightest on the centre block, the towers and the south front.
const lit = (p: V3, n: V3) => (n[2] > 0.7 ? 0.1 : Math.abs(p[0]) < 19 && p[1] < -18 ? 0.85 : n[1] < -0.5 ? 0.6 : 0.3)
await save('tor-ontario-legislative-building', 'Ontario Legislative Building', [
  { part: stone, material: { ...finish('olb-sandstone', 0xb7826f), floodlight: lit } },
  { part: band, material: { ...finish('olb-redstone', 0x8f5b4b), floodlight: lit } },
  { part: roof, material: finish('olb-slate', 0x80868c) },
  { part: copper, material: finish('olb-copper', 0x7c9a8c) },
  { part: win, material: PALETTE.window },
  { part: door, material: PALETTE.entrance },
], { height: TOP + 2.6, anchor: [43.6625689, -79.391663], bearing: 343.5 }, 6500)
