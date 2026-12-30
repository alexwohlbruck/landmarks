/**
 * Johan Cruijff ArenA (Amsterdam ArenA; Rob Schuurman and Sjoerd Soeters,
 * opened 1996), Amsterdam-Zuidoost: original procedural geometry, CC0-1.0.
 * bun generators/amsterdam-johan-cruijff-arena.ts
 *
 * Map frame: x east, y north, z up, metres; origin at the anchor on the
 * ground. Anchor = area centroid of the outer ring of OSM relation/1458682
 * (building=stadium, leisure=stadium, the BAG outline), 52.314318, 4.941771.
 * Bearing 330.8: the outline's long axis (length-weighted edge direction,
 * 150.8 / 330.8), so model +y is the long axis (north-north-west) and +x the
 * short axis (east-north-east).
 *
 * Identity, in order: the low grey roof over an oval bowl, open in the
 * middle; the two white arched lattice trusses that carry the sliding roof,
 * spanning the bowl between four pairs of white masts, each mast on a grey
 * concrete pylon and under one open dish; the two sliding roof panels (drawn parked open, over the long sides, as in Alf van Beem's
 * and Quistnix's aerials); the white concourse ring with window bands under
 * the grey raking undersides of the upper tier and its leaning columns; the
 * Burgemeester Stramanweg running straight through the base under the
 * stadium; an end block with nine round vents at each end.
 *
 * Evidence
 *  - Plan: OSM relation/1458682 outer way/57853253 (the building, BAG
 *    0363100012075730; x -84..92, y +-116 for the bowl, with the west annex
 *    to x -110 and end blocks to y +-128) and inner way/57853514 (the pitch,
 *    74 x 111 m, centre x 2.2). Truss towers: the outline's bulges at
 *    x -86..-89, y +-(58..72) and the separate OSM buildings way/282372120
 *    and way/282372125 at x 91..101, y +-(45..72); so the trusses run
 *    across the bowl, in model x, at y = +-58.7, midway between their masts. The road: OSM way/7051023
 *    and way/7051024 (Burgemeester Stramanweg, tunnel=yes, layer -1,
 *    maxheight 4.0), y -6..+6, through the full width of the building.
 *  - Published (nl.wikipedia "Johan Cruijff ArenA"): built over the
 *    Stramanweg with a parking garage at ground level and one level up; the
 *    stadium's underside 8.40 m above ground; stands at 37 degrees; the
 *    sliding roof is two parts of 37 x 120 m each (so the opening is 74 m
 *    across the pitch's width, 120 m between the trusses). OSM height 75
 *    (truss tops), roof:height 20.
 *  - 3D BAG (3dbag.nl, CC BY 4.0, TU Delft/3DGI), pand
 *    NL.IMBAG.Pand.0363100012075730, AHN5 (2023): only an LoD1.1 fallback,
 *    70th percentile roof 58.3 m above ground (NAP -3.97); used for the
 *    roof's crown height near the opening.
 *  - Heights estimated from Mister No's level view from the north
 *    (panoramio (1); its signs read "Noord"), scaled by the mast spacing
 *    (176.6 m): dishes 55-57 m, truss crown 71-74 m (OSM 75), roof fascia top 44 m, concourse top about
 *    21 m, west annex about 24 m.
 *  - Photos (Wikimedia Commons, all EVIDENCE):
 *    - Alf van Beem, "Arena, Ajax stadion, Amsterdam.JPG", CC0 — aerial from
 *      the north, roof open: trusses, parked panels, solar band, nine-vent
 *      block. https://commons.wikimedia.org/wiki/File:Arena,_Ajax_stadion,_Amsterdam.JPG
 *    - R.M.Jaarsma, "Amsterdam Arena Aerial.jpg", CC BY-SA 3.0 — aerial from
 *      the south-west, roof closed. https://commons.wikimedia.org/wiki/File:Amsterdam_Arena_Aerial.jpg
 *    - Quistnix, "Amsterdam Arena Roof Open.jpg", CC BY 3.0.
 *      https://commons.wikimedia.org/wiki/File:Amsterdam_Arena_Roof_Open.jpg
 *    - calflier001, "Amsterdam Arena SEP 2012.jpg", CC BY-SA 2.0 — from the
 *      air, roof open. https://commons.wikimedia.org/wiki/File:Amsterdam_Arena_SEP_2012.jpg
 *    - Mister No, "Amsterdam Arena - panoramio (1).jpg", CC BY 3.0 — level,
 *      from the north: the height ruler. https://commons.wikimedia.org/wiki/File:Amsterdam_Arena_-_panoramio_(1).jpg
 *    - Janericloebe, "Amsterdam ArenA 001.JPG", CC BY 3.0 — the Stramanweg
 *      entering under the west block. https://commons.wikimedia.org/wiki/File:Amsterdam_ArenA_001.JPG
 *    - Gzen92, "Amsterdam Arena (Amsterdam, Pays-Bas) (1).jpg" and "(3)",
 *      CC BY-SA 4.0 — facade, columns, fascia.
 *      https://commons.wikimedia.org/wiki/File:Amsterdam_Arena_(Amsterdam,_Pays-Bas)_(1).jpg
 *    - Markus Unger, "Amsterdam Arena (5722962939).jpg", CC BY 2.0 — the
 *      concourse ring and the leaning columns. https://commons.wikimedia.org/wiki/File:Amsterdam_Arena_(5722962939).jpg
 *    - Steven Lek, "Utrechtboog en Arena soccer stadion.png", CC0 — the
 *      truss arch in profile. https://commons.wikimedia.org/wiki/File:Utrechtboog_en_Arena_soccer_stadion.png
 *  No commercial imagery, no look-only sources. No lidar (AHN is not read by
 *  the repo's tools); terrain flat (NAP about -4 m).
 *
 * Elevation 0: the base (the garage and the road under it) is at street
 * level; the pitch (the map's) is drawn at ground, so the inner wall of the
 * bowl runs down to y = 0 around the pitch hole. Real pitch level is about
 * 8.4 m up.
 *
 * Four corrections to the low model (December 2026), in both models. File
 * titles are listed under the detail model below.
 *  1. Two masts per truss end, eight in all, each on its own concrete pylon
 *     with one open dish (it was one tower with two discs). Seen in "Amsterdam
 *     ArenA 001" and "002", "Amsterdam - Ajax Arena" and van Beem's aerial;
 *     placed on OSM ways 282372120 and 282372125 (x 94.2, y +-51.9 and +-65.5)
 *     and on the outline's bulges (x -82.4), wings splaying at 45 degrees.
 *  2. The truss ends are lower: top chord 53.5 m, bottom chords 44.5 m, over a
 *     beam at 42-43.8 m between the two masts, rising 20.5 m to the crown
 *     (axis 74 m, steel to 75.2 m; it was 58.5-60 m at the ends). Panoramio (1)
 *     gives 53.4 and 43.5 at the ends and 71-74 at the crown; "002" gives
 *     54-56 and 43. The section is a triangle, 9.5 m wide at the foot ("002").
 *  3. The parked panels hang in the trusses, 4.6 m under the top chord's axis
 *     (they lay 1.8 m over the fixed roof, 6-8 m too low). Panoramio (1) shows
 *     the closed panels at 68 m in the middle and 62 m at their edge, 4-5 m
 *     under that chord; van Beem's aerial and "001" show the same gap, parked.
 *  4. Nine vents on the north end block too (van Beem's aerial, panoramio (1));
 *     the south ones are in Jaarsma's aerial and in "Amsterdam ArenA1".
 *
 * Invented or simplified in the low model: the plan is a superellipse
 * (exponent 2.4) fitted to the outline, centred at x 4.5; the roof is a smooth
 * dome from the fascia (44 m) to about 58 m at the opening; each mast is one
 * column (four in reality); the parked panels' ribs are drawn three per panel;
 * the seats, the colours of the west annex and the boxes on it, escalators,
 * stair drums, signs and lights are left to the detail model. The walls of the
 * road also cross the pitch hole. The roof is drawn open; it is often closed.
 *
 * The detail model (<id>.detail.glb, zoom 16 up)
 *
 * Same frame, anchor, plan, roof, masts, trusses and panels. Photos (Wikimedia
 * Commons, all EVIDENCE; https://commons.wikimedia.org/wiki/File:<title>):
 *  - Vysotsky, "AjaxArena2023-1.jpg" and "-2", CC BY-SA 4.0, 19 January 2023:
 *    the lettered stand, empty. The seats were sampled from "-1".
 *  - GYSZ, "Harry Styles Together, Together Amsterdam (stage setup).jpg", CC
 *    BY-SA 4.0, 17 May 2026: the white letters still there, partly hidden.
 *  - Daniel from Glasgow, "Johan Cruijff ArenA Tour (...).jpg", CC BY 2.0, 9
 *    March 2019: (40365190053) and (47277774862) the west stand; (40365193963)
 *    and (46415460045) the F-side; (33454506378) and (46415457635) the sun on
 *    the lettered stand; (47277809022) a crest from below, corner not known.
 *  - Janericloebe, "Amsterdam ArenA 001.JPG" and "002.JPG", CC BY 3.0, June
 *    2011: west annex, masts, crest. Ceescamel, "2020 Brug 1975, overzicht
 *    (1).jpg" and "zijaanzicht (1).jpg", CC BY-SA 4.0, 7 November 2020: the
 *    same annex with its boxes.
 *  - Marc John, "Amsterdam - Ajax Arena.jpg", CC BY 2.0, 2009; Markus Unger,
 *    "Amsterdam Arena (5722962939).jpg", CC BY 2.0, 2011: columns, stepped
 *    underside, concourse, escalators.
 *  - Alf van Beem's aerial, CC0, 2014: roof, solar panels, drums, tubes.
 *    xlibber, "Amsterdam ArenA1.jpg", CC BY 2.0, 2014: the south end.
 *    The tubes on the end blocks are escalators under glass vaults on concrete
 *    troughs, not pipes. Read from van Beem's aerial and panoramio (1), at 19.7
 *    px a metre of the 22.6 m block: axes at 25.6, 14.8 and 3.6 m, slopes from
 *    0.8 to 17.5 and 8.9 to 27.4 m off the block. How the tube at half height
 *    runs back behind the first one is seen in the aerial; that it enters the
 *    block, and the plan depth of all three, are estimated.
 *  - Fons Heijnsbroek, "Photo of the Johann Cruijff Arena ... 5 April
 *    2022.tif", CC BY 4.0: the crest between the north-east masts (the rim falls away to the
 *    right of them, as only at that corner).
 *
 * State of the west annex: as on 7 November 2020, the newest photos of it
 * found (Ceescamel's two). They show the white and yellow zigzag cladding of
 * 2011 still in place and, above it, the row of framed grey boxes that the
 * 2011 photos do not have. Whether it has changed since is not known. Seven
 * boxes and their 12 m pitch are read from those two oblique views.
 *
 * Which stand says AJAX: the east one (+x), read from north to south. (a) The
 * stand facing it has the lounge balcony, and the glazed escalator seen through
 * that lounge's windows is the one over the west annex in "001". (b) The camera
 * clocks: at 15:16 on 19 January 2023 and 16:45 on 9 March 2019 the sun, in the
 * south-west, falls on the lettered stand, which therefore faces west. (c) The
 * section numbers rise clockwise, 119 to 122, towards 125-129, the F-side, at
 * its right hand, the south end.
 *
 * Measured from the photos: "AJAX", 20 rows of white seats in sections 119-122
 * of the lower tier, and the outline of the Ajax head, 25 rows in the upper
 * tier between aisles 420 and 421, both row by row as runs of white seats; the
 * white crosses on black by the corners; the aisles of the long sides; the
 * heights above. The words on the red fascia are real, their letters are drawn
 * larger than life so that they read. From OSM: annex, end blocks, masts, road.
 *
 * Estimated: row counts (27 and 26), the tiers' depth and slope, the aisles of
 * the two ends and the crosses at the west corners, the 48 bays of the facade,
 * the facade's levels, girder, floodlights and screens, the places of the two
 * drums and of the tubes. Rows away from the lettering are drawn three to five
 * together. Crests are drawn at the two mast pairs where a photo shows one: the
 * north-east (2022) and the south-west (last seen in 2011).
 *
 * Left out: the elevated walkways and stairs round the building, handrails,
 * banners, the small words on the crest, the year lists, stars and numbers on
 * the fascia and number boards, tubes at the east side, and the pitch (the
 * map's). The glass roof is opaque. Colours are the catalog's flat ones, so
 * the aisles share the dark of the glazing's surrounds.
 */
import { Part, type V3, writeGlb } from './mesh'
import { PALETTE, finish, FLOODLIGHT } from './palette'
import { cap, rect, save, walls, type XY } from './chi-aon-center'
import { cube, face } from './phl-independence-hall'

// ---------------------------------------------------------------------------
// Kit shared by this builder's other models (olympic-stadium, rembrandt-tower,
// ing-house, de-gooyer): smooth-shaded walls and tubes, which weld in the GLB
// and so cost far fewer bytes than flat boxes.

const nrm3 = (a: V3): V3 => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
const crs = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]

/** Walls of a closed counter-clockwise ring, z0 to z1 (to ring r1 at the top), smooth-shaded round the ring. */
export function swalls(p: Part, r: XY[], z0: number, z1: number, r1: XY[] = r) {
  const n = r.length
  const nv = (k: number, top: boolean): V3 => {
    const q = top ? r1 : r
    const a = q[(k - 1 + n) % n], b = q[(k + 1) % n]
    const T: V3 = [b[0] - a[0], b[1] - a[1], 0], U: V3 = [r1[k][0] - r[k][0], r1[k][1] - r[k][1], z1 - z0]
    return nrm3(crs(T, U))
  }
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n
    const a: V3 = [r[i][0], r[i][1], z0], b: V3 = [r[j][0], r[j][1], z0], c: V3 = [r1[j][0], r1[j][1], z1], d: V3 = [r1[i][0], r1[i][1], z1]
    const na = nv(i, false), nb = nv(j, false), nc = nv(j, true), nd = nv(i, true)
    p.tri(a, b, c, undefined, undefined, undefined, [na, nb, nc])
    p.tri(a, c, d, undefined, undefined, undefined, [na, nc, nd])
  }
}

/**
 * A smooth round tube from a to b, `seg` sides (4 to 8), radius r; open at
 * the ends unless `caps`. Lattice members, columns, stocks.
 */
export function tube(p: Part, a: V3, b: V3, r: number, seg = 6, caps = false) {
  const t = nrm3([b[0] - a[0], b[1] - a[1], b[2] - a[2]])
  let u = crs(t, [0, 0, 1])
  if (Math.hypot(...u) < 1e-6) u = crs(t, [1, 0, 0])
  u = nrm3(u)
  const v = crs(u, t)
  const dir = (k: number): V3 => {
    const ang = (k / seg) * 2 * Math.PI + Math.PI / seg
    return [u[0] * Math.cos(ang) + v[0] * Math.sin(ang), u[1] * Math.cos(ang) + v[1] * Math.sin(ang), u[2] * Math.cos(ang) + v[2] * Math.sin(ang)]
  }
  const at = (o: V3, d: V3): V3 => [o[0] + d[0] * r, o[1] + d[1] * r, o[2] + d[2] * r]
  for (let k = 0; k < seg; k++) {
    const d0 = dir(k), d1 = dir(k + 1)
    p.tri(at(a, d0), at(a, d1), at(b, d1), undefined, undefined, undefined, [d0, d1, d1])
    p.tri(at(a, d0), at(b, d1), at(b, d0), undefined, undefined, undefined, [d0, d1, d0])
    if (caps) {
      p.tri(b, at(b, d0), at(b, d1), undefined, undefined, undefined, [t, t, t])
      const m: V3 = [-t[0], -t[1], -t[2]]
      p.tri(a, at(a, d1), at(a, d0), undefined, undefined, undefined, [m, m, m])
    }
  }
}

// ---------------------------------------------------------------------------
// Johan Cruijff ArenA

const CX = 4.5, A = 88, B = 116, PE = 2.4, N = 56
const sp = (c: number) => Math.sign(c) * Math.pow(Math.abs(c), 2 / PE)
/** Superellipse point at scale s, angle t, pushed `d` metres outwards. */
function sePt(s: number, t: number, d = 0): XY {
  const x = s * A * sp(Math.cos(t)), y = s * B * sp(Math.sin(t))
  if (!d) return [CX + x, y]
  const e = 1e-3, x2 = s * A * sp(Math.cos(t + e)), y2 = s * B * sp(Math.sin(t + e))
  const tx = x2 - x, ty = y2 - y, l = Math.hypot(tx, ty)
  return [CX + x + (ty / l) * d, y - (tx / l) * d]
}
const ring = (s: number, d = 0, n = N): XY[] => Array.from({ length: n }, (_, k) => sePt(s, (k / n) * 2 * Math.PI, d))
/** Normalised superellipse radius of a plan point. */
const sOf = (x: number, y: number) => Math.pow(Math.pow(Math.abs(x - CX) / A, PE) + Math.pow(Math.abs(y) / B, PE), 1 / PE)

const RIM = 1.02 // roof edge, a little outside the facade
const Z_EAVE = 44, Z_CROWN = 58.5
const zRoof = (x: number, y: number) => {
  const s = Math.min(1, sOf(x, y) / RIM)
  return Z_EAVE + (Z_CROWN - Z_EAVE) * Math.pow(1 - s * s, 0.62)
}
/** Half-width of the roof rim at height y (plan), and half-length at x. */
const rimX = (y: number) => RIM * A * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(y) / (RIM * B), PE)), 1 / PE)
const rimY = (x: number) => RIM * B * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(x - CX) / (RIM * A), PE)), 1 / PE)

const OX = 37, OY = 60 // the opening: half 37 m across (x), 60 m between the trusses (y)

/** Clip a ring to y >= y0 (keep = 1) or y <= y0 (keep = -1). */
function clipY(r: XY[], y0: number, keep: 1 | -1): XY[] {
  const out: XY[] = [], ins = (p: XY) => (p[1] - y0) * keep >= 0
  r.forEach((a, i) => {
    const b = r[(i + 1) % r.length]
    if (ins(a)) out.push(a)
    if (ins(a) !== ins(b)) {
      const t = (y0 - a[1]) / (b[1] - a[1])
      out.push([a[0] + (b[0] - a[0]) * t, y0])
    }
  })
  return out
}

// ---------------------------------------------------------------------------
// The masts and trusses, shared by both levels of detail.

type Mast = { x: number; y: number; dx: number; dy: number } // dx, dy: which way the pylon's wing splays
/** The eight masts: the stubs of OSM ways 282372120 and 282372125 (east) and of the outline's bulges (west). */
const MASTS: Mast[] = [94.2, -82.4].flatMap((x) => [-65.5, -51.9, 51.9, 65.5].map((y) => ({ x, y, dx: Math.sign(x), dy: Math.sign(y) * (Math.abs(y) > 60 ? 1 : -1) })))
const XW = -82.4, XE = 94.2, TRUSS_Y = 58.7, TRUSS_B = 4.75 // the bottom chords stand 9.5 m apart
const Z_STUB = 32.5, Z_DISH = 57
/** How far the arch has risen at u (0-1 along the truss). */
const arch = (u: number) => 20.5 * (1 - Math.pow(Math.abs(2 * u - 1), 1.6))
const zTop = (u: number) => 53.5 + arch(u), zBot = (u: number) => 44.5 + arch(u)
const PANEL_Y = 56, PANEL_T = 1
/** Top of the parked sliding panels: they hang about 4.6 m under the trusses' top chord. */
const zPanel = (x: number) => zTop((x - XW) / (XE - XW)) - 4.6

/** Footprint of a pylon: a band at 45 degrees from the mast, ending in a square corner. */
const pylon = ({ x, y, dx, dy }: Mast): XY[] => {
  const q = Math.SQRT1_2, at = (d: number, p: number): XY => [x + (d * dx - p * dy) * q, y + (d * dy + p * dx) * q]
  const r = [at(-2.6, -2.5), at(5.6, -2.85), at(8.9, 0), at(5.6, 2.85), at(-2.6, 2.5)]
  return area2(r) > 0 ? r : r.reverse()
}
const area2 = (r: XY[]) => r.reduce((s, a, i) => { const b = r[(i + 1) % r.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0)
/** Height of the pylon's sloping top at a point. */
const zPylon = (m: Mast, [x, y]: XY) => 29.6 - 0.45 * Math.max(0, ((x - m.x) * m.dx + (y - m.y) * m.dy) * Math.SQRT1_2 - 0)
const circ = (x: number, y: number, r: number, n: number): XY[] => Array.from({ length: n }, (_, k) => [x + r * Math.cos((k / n) * 2 * Math.PI), y + r * Math.sin((k / n) * 2 * Math.PI)] as XY)

/** One mast: the concrete pylon with its stub, the white column (or four), and the open dish. */
function mast(white: Part, grey: Part, top: Part, m: Mast, n: number, columns = false) {
  const r = pylon(m), z = r.map((p) => zPylon(m, p))
  r.forEach((a, i) => { const j = (i + 1) % r.length, b = r[j]; grey.quad([a[0], a[1], 0], [b[0], b[1], 0], [b[0], b[1], z[j]], [a[0], a[1], z[i]]) })
  for (let i = 1; i < r.length - 1; i++) top.tri([...r[0], z[0]] as V3, [...r[i], z[i]] as V3, [...r[i + 1], z[i + 1]] as V3)
  const s = rect(m.x - 2.2, m.y - 2.2, m.x + 2.2, m.y + 2.2)
  walls(grey, s, 25, Z_STUB)
  cap(grey, s, Z_STUB)
  if (columns) for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) swalls(white, circ(m.x + i * 1.3, m.y + j * 1.3, 0.55, 6), Z_STUB, 55)
  else swalls(white, circ(m.x, m.y, 1.55, 8), Z_STUB, 55)
  // the dish: a shallow cone, hollow, with a lip
  const a = circ(m.x, m.y, 1.5, n), b = circ(m.x, m.y, 4.8, n), c = circ(m.x, m.y, 4.45, n), d = circ(m.x, m.y, 1.2, n)
  cap(white, a, 54.6, false)
  swalls(white, a, 54.6, Z_DISH - 0.4, b)
  swalls(white, b, Z_DISH - 0.4, Z_DISH)
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n
    face(white, [[...b[i], Z_DISH] as V3, [...b[j], Z_DISH] as V3, [...c[j], Z_DISH] as V3, [...c[i], Z_DISH] as V3], [0, 0, 1])
    face(white, [[...c[i], Z_DISH] as V3, [...c[j], Z_DISH] as V3, [...d[j], 55.3] as V3, [...d[i], 55.3] as V3], [m.x - c[i][0], m.y - c[i][1], 4])
  }
  cap(white, d, 55.3)
}

/** One truss: a triangle of three arched chords, resting on the beam between its two masts at either end. */
function truss(p: Part, y: number, n: number, detail: boolean) {
  const X = (u: number) => XW + (XE - XW) * u
  const T = (u: number): V3 => [X(u), y, zTop(u)], B = (u: number, s: number): V3 => [X(u), y + s * TRUSS_B, zBot(u)]
  const rc = detail ? 0.9 : 1.2, rd = detail ? 0.45 : 0.7, g = detail ? 6 : 5
  for (let k = 0; k < n; k++) {
    const u0 = k / n, u1 = (k + 1) / n, um = (u0 + u1) / 2
    if (detail) { tube(p, T(u0), T(um), rc, g, !k); tube(p, T(um), T(u1), rc, g, k === n - 1) } else tube(p, T(u0), T(u1), rc, g)
    for (const s of [1, -1]) {
      tube(p, B(u0, s), B(u1, s), rc * 0.85, g, detail && (!k || k === n - 1))
      if (detail) { tube(p, B(u0, s), T(um), rd, 4); tube(p, T(um), B(u1, s), rd, 4) }
      else tube(p, k % 2 ? T(u0) : B(u0, s), k % 2 ? B(u1, s) : T(u1), rd, 4)
    }
    if (detail) { if (k) tube(p, B(u0, 1), B(u0, -1), rd * 0.8, 4); tube(p, B(u0, k % 2 ? 1 : -1), B(u1, k % 2 ? -1 : 1), rd * 0.8, 4) }
    else if (k && k % 2 === 0) tube(p, B(u0, 1), B(u0, -1), rd, 4)
  }
  for (const u of [0, 1]) {
    // the end frame and the beam between the masts
    for (const s of [1, -1]) tube(p, B(u, s), T(u), rc * 0.8, g, detail)
    const x = X(u)
    cube(p, x - 0.55, y - 6.9, x + 0.55, y + 6.9, 42, 43.8, true, true)
  }
}

function build() {
  const white = new Part(), grey = new Part(), roof = new Part(), win = new Part(), red = new Part(), dark = new Part()

  // --- Base, 0-8.4 m: the garage under the bowl, split by the Stramanweg.
  const ROAD = 10, Z_ROAD = 5.6, Z_DECK = 8.4
  /** A prism split by the road: two halves to the road's soffit, whole above. */
  function overRoad(r: XY[], z1: number, wall: Part, top: Part | null) {
    for (const k of [1, -1] as const) {
      const h = clipY(r, k * ROAD, k)
      if (h.length < 3) continue
      h.forEach((a, i) => {
        const b = h[(i + 1) % h.length]
        const cut = Math.abs(a[1] - k * ROAD) < 1e-6 && Math.abs(b[1] - k * ROAD) < 1e-6
        ;(cut ? dark : wall).quad([a[0], a[1], 0], [b[0], b[1], 0], [b[0], b[1], Z_ROAD], [a[0], a[1], Z_ROAD])
      })
    }
    const mid = clipY(clipY(r, -ROAD, 1), ROAD, -1)
    if (mid.length >= 3) cap(dark, mid, Z_ROAD, false)
    walls(wall, r, Z_ROAD, z1)
    if (top) cap(top, r, z1)
  }
  overRoad(ring(1.0), Z_DECK, grey, null) // open over the pitch hole
  // West annex (the block the road enters under), east strip, end blocks.
  overRoad(rect(-109.8, -45.8, -86, 46.2), 24, grey, roof)
  overRoad(rect(88, -36, 97.6, 36), 10, grey, roof)
  for (const [y0, y1] of [[113.6, 127.9], [-127.5, -113.3]]) {
    const r = rect(-5.4, y0, 17.2, y1)
    walls(grey, r, 0, 24)
    cap(roof, r, 24)
  }
  // Window bands on the west annex's west face, either side of the road.
  for (const [y0, y1] of [[-44, -12], [12, 44]]) for (const z of [9, 16]) face(win, [[-109.86, y1, z], [-109.86, y0, z], [-109.86, y0, z + 4.5], [-109.86, y1, z + 4.5]], [-1, 0, 0])
  // The nine round vents on both end blocks (av and p1: "Noord B"; aer and xl: the south).
  for (const [y, ny] of [[-127.56, -1], [127.96, 1]]) for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
    const cx = 5.9 + (i - 1) * 6.4, cz = 15.5 + (j - 1) * 6.0, rr = 2.3
    for (let k = 0; k < 12; k++) {
      const a0 = (k / 12) * 2 * Math.PI, a1 = ((k + 1) / 12) * 2 * Math.PI
      face(dark, [[cx, y, cz], [cx + rr * Math.cos(a0), y, cz + rr * Math.sin(a0)], [cx + rr * Math.cos(a1), y, cz + rr * Math.sin(a1)]], [0, ny, 0])
    }
  }

  // --- The concourse ring, 8.4-21 m, white, with two window bands.
  const Z_CONC = 21
  swalls(white, ring(0.965), Z_DECK, Z_CONC)
  for (const [z0, z1] of [[10.6, 13.6], [15.6, 18.6]]) swalls(win, ring(0.965, 0.05), z0, z1)
  swalls(red, ring(0.965, 0.05), 19.6, 20.4) // the red trim line under the upper tier
  // The upper tier's raking underside, leaning out to the fascia.
  swalls(grey, ring(0.965), Z_CONC, 40, ring(1.0))
  // Fascia 40-44, its soffit, and the roof edge.
  swalls(grey, ring(RIM), 40, Z_EAVE)
  {
    const o = ring(RIM), i = ring(1.0)
    for (let k = 0; k < N; k++) {
      const l = (k + 1) % N
      grey.quad([o[k][0], o[k][1], 40], [i[k][0], i[k][1], 40], [i[l][0], i[l][1], 40], [o[l][0], o[l][1], 40])
    }
  }
  // Leaning white columns from the deck to the fascia.
  const NC = 32
  for (let k = 0; k < NC; k++) {
    const t = ((k + 0.5) / NC) * 2 * Math.PI
    const a = sePt(1.0, t, 0.6), b = sePt(RIM, t, -0.4)
    tube(white, [a[0], a[1], Z_DECK], [b[0], b[1], 40], 0.7, 5)
  }

  // --- The stands: the inner wall round the pitch hole and the seating bowl.
  {
    const P = 2.3, IA = 39, IB = 58, IP = 6
    const inner: XY[] = Array.from({ length: N }, (_, k) => {
      const t = (k / N) * 2 * Math.PI, c = Math.cos(t), s = Math.sin(t)
      return [P + IA * Math.sign(c) * Math.pow(Math.abs(c), 2 / IP), 0.2 + IB * Math.sign(s) * Math.pow(Math.abs(s), 2 / IP)] as XY
    })
    swalls(dark, [...inner].reverse(), 0, 9.6)
    const outer = ring(0.95)
    // Red seats in the lower tier, the upper tier in shadow under the roof.
    const mid = inner.map((p, k) => [p[0] + (outer[k][0] - p[0]) * 0.4, p[1] + (outer[k][1] - p[1]) * 0.4] as XY)
    swalls(red, [...inner].reverse(), 9.6, 22, [...mid].reverse())
    swalls(dark, [...mid].reverse(), 22, 40.5, [...outer].reverse())
  }

  // --- The roof: a shallow dome with the opening between the trusses,
  // drawn as two side strips and two end caps so its edges follow the
  // opening and the rim. A band of solar panels runs round its outer part.
  const SOL0 = 0.6, SOL1 = 0.88
  const roofQuad = (a: XY, b: XY, c: XY, d: XY, part: Part) => {
    const P = (p: XY): V3 => [p[0], p[1], zRoof(p[0], p[1])]
    const Nn = (p: XY): V3 => {
      const e = 0.5, gx = (zRoof(p[0] + e, p[1]) - zRoof(p[0] - e, p[1])) / (2 * e), gy = (zRoof(p[0], p[1] + e) - zRoof(p[0], p[1] - e)) / (2 * e)
      return nrm3([-gx, -gy, 1])
    }
    const Dn = (p: XY): V3 => { const n = Nn(p); return [-n[0], -n[1], -n[2]] }
    part.tri(P(a), P(b), P(c), undefined, undefined, undefined, [Nn(a), Nn(b), Nn(c)])
    part.tri(P(a), P(c), P(d), undefined, undefined, undefined, [Nn(a), Nn(c), Nn(d)])
    // The underside, seen through the opening.
    roof.tri(P(a), P(c), P(b), undefined, undefined, undefined, [Dn(a), Dn(c), Dn(b)])
    roof.tri(P(a), P(d), P(c), undefined, undefined, undefined, [Dn(a), Dn(d), Dn(c)])
  }
  const NY = 8, NT = 6
  const ts = Array.from({ length: NT + 1 }, (_, i) => i / NT)
  for (const sx of [1, -1]) {
    // Side strips over the long sides, between the trusses.
    for (let j = 0; j < NY; j++) {
      const y0 = -OY + (2 * OY * j) / NY, y1 = -OY + (2 * OY * (j + 1)) / NY
      for (let i = 0; i < NT; i++) {
        const X = (y: number, t: number) => CX + sx * (OX + (rimX(y) - OX) * t)
        const a: XY = [X(y0, ts[i]), y0], b: XY = [X(y0, ts[i + 1]), y0], c: XY = [X(y1, ts[i + 1]), y1], d: XY = [X(y1, ts[i]), y1]
        const tm = (ts[i] + ts[i + 1]) / 2, part = tm > SOL0 && tm < SOL1 ? dark : roof
        if (sx > 0) roofQuad(a, b, c, d, part)
        else roofQuad(a, d, c, b, part)
      }
    }
  }
  for (const sy of [1, -1]) {
    // End caps beyond the trusses; their columns meet the strips' at y = +-60.
    const w = rimX(OY)
    const xs = [
      ...ts.map((t) => -(OX + (w - OX) * t)).reverse(),
      ...Array.from({ length: 5 }, (_, i) => -OX + (2 * OX * (i + 1)) / 6),
      ...ts.map((t) => OX + (w - OX) * t),
    ].map((x) => CX + x)
    for (let i = 0; i < xs.length - 1; i++) {
      for (let j = 0; j < NT; j++) {
        const Y = (x: number, t: number) => sy * (OY + (rimY(x) - OY) * t)
        const x0 = xs[i], x1 = xs[i + 1]
        const a: XY = [x0, Y(x0, ts[j])], b: XY = [x1, Y(x1, ts[j])], c: XY = [x1, Y(x1, ts[j + 1])], d: XY = [x0, Y(x0, ts[j + 1])]
        const tm = (ts[j] + ts[j + 1]) / 2, part = tm > SOL0 && tm < SOL1 ? dark : roof
        if (sy > 0) roofQuad(a, b, c, d, part)
        else roofQuad(a, d, c, b, part)
      }
    }
  }

  // --- The sliding roof panels, parked open over the long sides: curved
  // slabs hung in the trusses, each with three white ribs.
  for (const sx of [1, -1]) {
    const x0 = CX + sx * (OX + 0.8), x1 = CX + sx * (OX + 37), y0 = -PANEL_Y, y1 = PANEL_Y
    const NXp = 3, NYp = 2, H = -PANEL_T, T = PANEL_T
    const Pz = (x: number, y: number, up: number): V3 => [x, y, zPanel(x) + up]
    const gx = (i: number) => x0 + ((x1 - x0) * i) / NXp, gy = (j: number) => y0 + ((y1 - y0) * j) / NYp
    for (let i = 0; i < NXp; i++) for (let j = 0; j < NYp; j++) {
      const a = Pz(gx(i), gy(j), H + T), b = Pz(gx(i + 1), gy(j), H + T), c = Pz(gx(i + 1), gy(j + 1), H + T), d = Pz(gx(i), gy(j + 1), H + T)
      face(white, [a, b, c, d], [0, 0, 1])
    }
    // Edges: the slab's sides down to its underside.
    for (let i = 0; i < NXp; i++) for (const [j, ny] of [[0, -1], [NYp, 1]] as [number, number][]) {
      face(roof, [Pz(gx(i), gy(j), H), Pz(gx(i + 1), gy(j), H), Pz(gx(i + 1), gy(j), H + T), Pz(gx(i), gy(j), H + T)], [0, ny, 0])
    }
    for (const [i, nx] of [[0, -sx], [NXp, sx]] as [number, number][]) for (let j = 0; j < NYp; j++) {
      face(roof, [Pz(gx(i), gy(j), H), Pz(gx(i), gy(j + 1), H), Pz(gx(i), gy(j + 1), H + T), Pz(gx(i), gy(j), H + T)], [nx, 0, 0])
    }
    for (let i = 0; i < NXp; i++) for (let j = 0; j < NYp; j++) {
      face(roof, [Pz(gx(i), gy(j), H), Pz(gx(i + 1), gy(j), H), Pz(gx(i + 1), gy(j + 1), H), Pz(gx(i), gy(j + 1), H)], [0, 0, -1])
    }
    for (const f of [0.18, 0.5, 0.82]) {
      const x = x0 + (x1 - x0) * f
      for (let j = 0; j < NYp; j++) tube(white, Pz(x, gy(j), H + T + 0.5), Pz(x, gy(j + 1), H + T + 0.5), 0.55, 4)
    }
  }

  // --- Two masts at each end of the two trusses, and the trusses.
  for (const m of MASTS) mast(white, grey, roof, m, 10)
  for (const y of [-TRUSS_Y, TRUSS_Y]) truss(white, y, 14, false)

  const flood = (p: V3, n: V3) => (p[2] > 50 && n[2] < 0.8 ? 0.8 : 0)
  return [
    { part: white, material: { ...finish('arena-white', 0xf1f0ec), floodlight: flood } },
    { part: grey, material: finish('arena-grey', 0xc4c5c3) },
    { part: roof, material: { ...PALETTE.roof } },
    { part: win, material: { ...PALETTE.window } },
    { part: red, material: finish('arena-red', 0xa64a42) },
    { part: dark, material: finish('arena-dark', 0x4f5560) },
  ]
}

// ---------------------------------------------------------------------------
// The detail model (zoom 16 up): same frame, silhouette and main dimensions.

const UP: V3 = [0, 0, 1], DOWN: V3 = [0, 0, -1]
const mix = (a: V3, b: V3, f: number): V3 => f === 0 ? a : f === 1 ? b : [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f]
const at3 = (p: XY, z: number): V3 => [p[0], p[1], z]

/** A straight rectangular bar from a to b: `w` across, `h` in the direction nearest `up`. Closed. */
function bar(p: Part, a: V3, b: V3, w: number, h: number, up: V3 = UP, ends: boolean | 'far' = true) {
  const t = nrm3([b[0] - a[0], b[1] - a[1], b[2] - a[2]]), s = nrm3(crs(t, up)), v = crs(s, t)
  const c = (o: V3, i: number, j: number): V3 => [0, 1, 2].map((k) => o[k] + (s[k] * i * w) / 2 + (v[k] * j * h) / 2) as V3
  const q: [number, number][] = [[-1, -1], [1, -1], [1, 1], [-1, 1]]
  q.forEach(([i, j], k) => { const [m, n] = q[(k + 1) % 4]; face(p, [c(a, i, j), c(a, m, n), c(b, m, n), c(b, i, j)], [0, 1, 2].map((e) => s[e] * (i + m) + v[e] * (j + n)) as V3) })
  if (!ends) return
  if (ends !== 'far') face(p, q.map(([i, j]) => c(a, i, j)), [-t[0], -t[1], -t[2]])
  face(p, q.map(([i, j]) => c(b, i, j)), t)
}

/** A beam along a path that is straight in plan, its segments sharing their edges; closed at both ends. */
function beam(p: Part, path: V3[], w: number, h: number) {
  const a = path[0], z = path[path.length - 1], l = Math.hypot(z[0] - a[0], z[1] - a[1]), t: V3 = [(z[0] - a[0]) / l, (z[1] - a[1]) / l, 0], s: V3 = [t[1], -t[0], 0]
  const c = (o: V3, i: number, j: number): V3 => [o[0] + (s[0] * i * w) / 2, o[1] + (s[1] * i * w) / 2, o[2] + (j * h) / 2], q: [number, number][] = [[-1, -1], [1, -1], [1, 1], [-1, 1]]
  for (let k = 0; k + 1 < path.length; k++) q.forEach(([i, j], e) => { const [m, n] = q[(e + 1) % 4]; face(p, [c(path[k], i, j), c(path[k], m, n), c(path[k + 1], m, n), c(path[k + 1], i, j)], [s[0] * (i + m), s[1] * (i + m), j + n]) })
  face(p, q.map(([i, j]) => c(a, i, j)), [-t[0], -t[1], 0])
  face(p, q.map(([i, j]) => c(z, i, j)), t)
}

/** A face whose outline may hold a point twice, as clipping leaves it. */
const facet = (p: Part, pts: V3[], n: V3) => { const q = pts.filter((a, i) => { const b = pts[(i + 1) % pts.length]; return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) > 1e-4 }); if (q.length > 2) face(p, q, n) }

/**
 * An escalator under a glass vault, along a path that is straight in plan:
 * the vault (a round of radius R open at the bottom) sits in a concrete
 * trough as wide as it, and thin hoops run over it every 2.6 m. Sections at
 * the bends stand on the bisector, so the pieces meet without a step.
 * `from` and `to` close the ends that stand free.
 */
function vault(glass: Part, trough: Part, hoop: Part, path: V3[], from: boolean, to: boolean) {
  const R = 1.6, S = 7, FOOT = -0.55, W = 1.72, DEEP = -1.75
  const a = path[0], z = path[path.length - 1], l = Math.hypot(z[0] - a[0], z[1] - a[1]), h: V3 = [(z[0] - a[0]) / l, (z[1] - a[1]) / l, 0], side: V3 = [h[1], -h[0], 0]
  const dirs = path.slice(1).map((q, i) => nrm3([q[0] - path[i][0], q[1] - path[i][1], q[2] - path[i][2]]))
  /** The section's own "up" at a path point: across the run, and longer on a bend. */
  const lift = (t: V3): V3 => nrm3(crs(side, t)), ups = path.map((_, i): V3 => {
    const p = lift(dirs[Math.max(0, i - 1)]), q = lift(dirs[Math.min(dirs.length - 1, i)]), m = nrm3([p[0] + q[0], p[1] + q[1], p[2] + q[2]]), k = 1 / (m[0] * p[0] + m[1] * p[1] + m[2] * p[2])
    return [m[0] * k, m[1] * k, m[2] * k]
  })
  const at = (o: V3, up: V3, u: number, v: number): V3 => [0, 1, 2].map((k) => o[k] + side[k] * u + up[k] * v) as V3
  const a0 = Math.asin(FOOT / R), ang = (k: number) => a0 + ((Math.PI - 2 * a0) * k) / S
  const arc = (part: Part, o: V3, uo: V3, q: V3, uq: V3, r: number) => {
    for (let k = 0; k < S; k++) {
      const [c0, s0, c1, s1] = [Math.cos(ang(k)), Math.sin(ang(k)), Math.cos(ang(k + 1)), Math.sin(ang(k + 1))]
      const A = at(o, uo, r * c0, r * s0), B = at(o, uo, r * c1, r * s1), C = at(q, uq, r * c1, r * s1), D = at(q, uq, r * c0, r * s0)
      const n0 = nrm3(at([0, 0, 0], uo, c0, s0)), n1 = nrm3(at([0, 0, 0], uo, c1, s1))
      const f = crs([B[0] - A[0], B[1] - A[1], B[2] - A[2]], [C[0] - A[0], C[1] - A[1], C[2] - A[2]]), out = f[0] * n0[0] + f[1] * n0[1] + f[2] * n0[2] > 0
      if (out) { part.tri(A, B, C, undefined, undefined, undefined, [n0, n1, n1]); part.tri(A, C, D, undefined, undefined, undefined, [n0, n1, n0]) }
      else { part.tri(A, C, B, undefined, undefined, undefined, [n0, n1, n1]); part.tri(A, D, C, undefined, undefined, undefined, [n0, n0, n1]) }
    }
  }
  const U: [number, number][] = [[W, FOOT], [W, DEEP], [-W, DEEP], [-W, FOOT]]
  dirs.forEach((t, i) => {
    const [o, q, uo, uq, n] = [path[i], path[i + 1], ups[i], ups[i + 1], lift(t)]
    arc(glass, o, uo, q, uq, R)
    U.forEach(([u, v], k) => {
      const [u1, v1] = U[(k + 1) % 4], out: V3 = k === 1 ? [-n[0], -n[1], -n[2]] : k === 3 ? n : side.map((c) => c * Math.sign(u)) as V3
      face(trough, [at(o, uo, u, v), at(o, uo, u1, v1), at(q, uq, u1, v1), at(q, uq, u, v)], out)
    })
    const L = Math.hypot(q[0] - o[0], q[1] - o[1], q[2] - o[2]), m = Math.max(1, Math.round(L / 2.6))
    for (let k = 0; k <= m; k++) {
      if (k === m && i + 1 < dirs.length) continue // the next piece starts with it
      const c = Math.min(L - 0.12, Math.max(0.12, (L * k) / m)), g = (d: number): V3 => [o[0] + t[0] * d, o[1] + t[1] * d, o[2] + t[2] * d]
      arc(hoop, g(c - 0.12), n, g(c + 0.12), n, R + 0.1)
    }
  })
  for (const [on, k, d] of [[from, 0, -1], [to, path.length - 1, 1]] as const) if (on) {
    const out: V3 = [h[0] * d, h[1] * d, 0]
    face(glass, Array.from({ length: S + 1 }, (_, i) => at(path[k], ups[k], R * Math.cos(ang(i)), R * Math.sin(ang(i)))), out)
    face(trough, U.map(([u, v]) => at(path[k], ups[k], u, v)), out)
  }
}

// --- Lettering: each capital as straight strokes on a unit cap height.
const FONT: Record<string, [number, number[][]]> = {
  A: [0.8, [[0, 0, 0.4, 1, 0.8, 0], [0.16, 0.33, 0.64, 0.33]]], B: [0.6, [[0, 0, 0, 1, 0.45, 1, 0.55, 0.77, 0.42, 0.54, 0, 0.54], [0.42, 0.54, 0.6, 0.28, 0.48, 0, 0, 0]]],
  C: [0.7, [[0.7, 0.85, 0.42, 1, 0.12, 0.85, 0, 0.5, 0.12, 0.15, 0.42, 0, 0.7, 0.15]]], D: [0.68, [[0, 0, 0, 1, 0.38, 1, 0.68, 0.72, 0.68, 0.28, 0.38, 0, 0, 0]]],
  E: [0.52, [[0.52, 1, 0, 1, 0, 0, 0.52, 0], [0, 0.52, 0.45, 0.52]]], F: [0.5, [[0.5, 1, 0, 1, 0, 0], [0, 0.52, 0.43, 0.52]]], G: [0.72, [[0.7, 0.85, 0.42, 1, 0.12, 0.85, 0, 0.5, 0.12, 0.15, 0.42, 0, 0.72, 0.12, 0.72, 0.46, 0.42, 0.46]]],
  H: [0.68, [[0, 0, 0, 1], [0.68, 0, 0.68, 1], [0, 0.52, 0.68, 0.52]]], I: [0.02, [[0, 0, 0, 1]]], J: [0.45, [[0.45, 1, 0.45, 0.2, 0.28, 0, 0, 0.04]]], K: [0.62, [[0, 0, 0, 1], [0.6, 1, 0, 0.45], [0.2, 0.62, 0.62, 0]]],
  L: [0.48, [[0, 1, 0, 0, 0.48, 0]]], M: [0.86, [[0, 0, 0.1, 1, 0.43, 0.25, 0.76, 1, 0.86, 0]]], N: [0.7, [[0, 0, 0, 1, 0.7, 0, 0.7, 1]]], O: [0.84, [[0.42, 0, 0.1, 0.17, 0, 0.5, 0.1, 0.83, 0.42, 1, 0.74, 0.83, 0.84, 0.5, 0.74, 0.17, 0.42, 0]]],
  P: [0.55, [[0, 0, 0, 1, 0.42, 1, 0.55, 0.73, 0.42, 0.46, 0, 0.46]]], R: [0.6, [[0, 0, 0, 1, 0.42, 1, 0.55, 0.74, 0.42, 0.48, 0, 0.48], [0.3, 0.48, 0.6, 0]]], S: [0.52, [[0.5, 0.88, 0.28, 1, 0.04, 0.84, 0.06, 0.6, 0.48, 0.4, 0.5, 0.15, 0.26, 0, 0, 0.12]]],
  T: [0.6, [[0, 1, 0.6, 1], [0.3, 1, 0.3, 0]]], U: [0.66, [[0, 1, 0, 0.25, 0.18, 0, 0.48, 0, 0.66, 0.25, 0.66, 1]]], W: [1.0, [[0, 1, 0.26, 0, 0.5, 0.8, 0.74, 0, 1, 1]]], X: [0.72, [[0, 0, 0.72, 1], [0, 1, 0.72, 0]]], ' ': [0.2, []], '-': [0.3, [[0, 0.42, 0.3, 0.42]]],
  '0': [0.55, [[0.27, 0, 0, 0.3, 0, 0.7, 0.27, 1, 0.55, 0.7, 0.55, 0.3, 0.27, 0]]], '1': [0.2, [[0, 0.82, 0.2, 1, 0.2, 0]]], '6': [0.55, [[0.45, 1, 0.08, 0.55, 0, 0.25, 0.27, 0, 0.55, 0.25, 0.3, 0.52, 0.05, 0.4]]],
  '7': [0.55, [[0, 1, 0.55, 1, 0.2, 0]]], '8': [0.55, [[0.27, 0.54, 0.05, 0.77, 0.27, 1, 0.5, 0.77, 0.27, 0.54, 0, 0.26, 0.27, 0, 0.55, 0.26, 0.27, 0.54]]], '9': [0.55, [[0.1, 0, 0.47, 0.45, 0.55, 0.75, 0.28, 1, 0, 0.75, 0.25, 0.48, 0.5, 0.6]]],
}
/** Flat strokes of width w (letter units) laid through `place`, facing the reader (n). */
function ribbon(p: Part, path: number[], w: number, place: (u: number, v: number) => V3, n: V3) {
  const P: XY[] = []
  for (let i = 0; i < path.length; i += 2) P.push([path[i], path[i + 1]])
  const side = (i: number): XY => {
    const d = (a: XY, b: XY): XY => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l] }
    const a = i ? d(P[i - 1], P[i]) : d(P[i], P[i + 1]), b = i < P.length - 1 ? d(P[i], P[i + 1]) : a
    const m: XY = [-(a[1] + b[1]), a[0] + b[0]], l = Math.hypot(m[0], m[1]) || 1, k = Math.min(1.6, 1 / Math.max(0.4, (-m[0] * a[1] + m[1] * a[0]) / l))
    return [(m[0] / l) * k * w * 0.5, (m[1] / l) * k * w * 0.5]
  }
  for (let i = 0; i + 1 < P.length; i++) {
    const s = side(i), t = side(i + 1)
    face(p, [place(P[i][0] - s[0], P[i][1] - s[1]), place(P[i + 1][0] - t[0], P[i + 1][1] - t[1]), place(P[i + 1][0] + t[0], P[i + 1][1] + t[1]), place(P[i][0] + s[0], P[i][1] + s[1])], n)
  }
}
/** A word centred on u = 0, `width` metres long, cap height h. */
function word(p: Part, text: string, width: number, h: number, stroke: number, place: (u: number, v: number) => V3, n: V3) {
  const gap = 0.26, total = [...text].reduce((s, c) => s + FONT[c][0] + gap, -gap), k = width / total
  let u = -width / 2
  for (const c of text) {
    const o = u
    for (const s of FONT[c][1]) ribbon(p, s, stroke, (a, b) => place(o + a * k, b * h), n)
    u += (FONT[c][0] + gap) * k
  }
}

// --- Coloured seats, read off Vysotsky's AjaxArena2023-1.jpg (19 Jan 2023).
// "AJAX": white runs of each of its 20 rows, top row first, in metres to the
// right of aisle 120 (sections 119-122 of the lower tier).
const AJAX_PX: number[][] = [
  [253, 346, 784, 859, 1072, 1165, 1370, 1461, 1727, 1819], [231, 365, 786, 862, 1056, 1188, 1394, 1487, 1715, 1808], [210, 384, 788, 864, 1041, 1212, 1419, 1513, 1705, 1797],
  [206, 379, 792, 867, 1043, 1214, 1449, 1542, 1694, 1786], [184, 397, 794, 869, 1027, 1237, 1474, 1568, 1683, 1776], [182, 259, 320, 398, 796, 872, 1031, 1107, 1167, 1243, 1499, 1594, 1672, 1766],
  [161, 238, 338, 416, 798, 875, 1015, 1090, 1190, 1267, 1525, 1620, 1660, 1755], [158, 236, 338, 415, 800, 877, 1018, 1095, 1195, 1273, 1552, 1744], [157, 236, 341, 420, 800, 879, 1022, 1101, 1203, 1282, 1575, 1731],
  [136, 215, 360, 440, 802, 882, 1006, 1085, 1229, 1308, 1602, 1720], [133, 213, 359, 440, 804, 884, 1009, 1090, 1233, 1313, 1610, 1728], [129, 211, 358, 439, 806, 887, 1013, 1093, 1239, 1319, 1597, 1757],
  [106, 460, 809, 890, 996, 1346, 1584, 1785], [103, 459, 811, 892, 999, 1351, 1571, 1672, 1714, 1814], [100, 458, 558, 662, 812, 895, 1003, 1356, 1558, 1659, 1743, 1844],
  [75, 480, 559, 664, 794, 897, 985, 1384, 1545, 1645, 1773, 1874], [73, 179, 375, 480, 559, 901, 989, 1092, 1286, 1390, 1532, 1634, 1802, 1905], [70, 154, 396, 480, 560, 882, 992, 1075, 1313, 1396, 1517, 1621, 1833, 1936],
  [44, 153, 394, 502, 581, 863, 974, 1079, 1319, 1425, 1504, 1609, 1864, 1968], [42, 150, 394, 502, 605, 844, 977, 1085, 1326, 1432, 1490, 1594, 1895, 2000],
]
const AISLE = 20.5 // metres between aisles 120 and 121
/** The photo's pixels to metres right of aisle 120: that aisle is upright in the picture, 121 leans. */
const AJAX = AJAX_PX.map((r, k) => r.map((x) => ((x - 527) / (1341 - 527 + 6.3 * k)) * AISLE))
/** The head of the Ajax crest, one mark a seat: white seats of its 25 rows between aisles 420 and 421, from the second row from the top, in metres right of aisle 420. */
const HEAD: number[][] = [
  [12.22, 13.14, 15.03, 16.01], [10.76, 12.19, 13.1, 14.1, 15.07, 15.53, 15.98, 16.47], [9.27, 10.74, 15.05, 15.5, 16.47, 16.92], [8.36, 9.32, 15.03, 15.48, 16.92, 17.37],
  [6.87, 8.33, 15.46, 15.96, 17.32, 17.91], [5.49, 6.91, 15.42, 16.01, 17.31, 17.9], [5.44, 6.02, 6.86, 7.85, 9.29, 10.72, 17.35, 17.82], [6.42, 6.89, 7.85, 8.81, 10.66, 11.24, 17.34, 17.81],
  [5.94, 6.41, 6.9, 7.36, 8.81, 9.27, 11.18, 11.64, 16.87, 17.34], [5.43, 6.0, 7.32, 7.89, 9.23, 10.21, 11.18, 11.64, 16.33, 16.84], [5.0, 5.46, 6.86, 7.37, 10.19, 10.7, 11.62, 12.13, 15.87, 16.38], [5.5, 6.43, 6.89, 7.37, 8.81, 9.27, 10.66, 11.17, 12.1, 12.59, 15.39, 15.9],
  [6.92, 7.37, 8.28, 8.78, 9.23, 9.74, 11.15, 11.65, 12.61, 15.43], [5.95, 6.9, 9.28, 9.75, 10.18, 10.7, 11.66, 12.13], [5.44, 5.99, 9.24, 9.74, 10.19, 10.71, 12.1, 13.08], [5.48, 5.95, 9.23, 9.76, 10.64, 11.17, 12.57, 13.12],
  [5.91, 6.42, 8.76, 9.28, 10.68, 11.17, 12.1, 12.6], [6.38, 8.8, 9.73, 10.22, 11.15, 12.13, 13.03, 13.55], [4.03, 5.95, 9.26, 9.77, 12.57, 13.08, 14.0, 14.51], [5.68, 6.19, 7.6, 8.11, 9.02, 10.96, 12.82, 14.27, 15.19, 16.64],
  [6.1, 7.6, 14.84, 15.35], [11.7, 12.16, 13.59, 14.04, 14.52, 15.0], [6.9, 8.35, 11.18, 11.68, 12.13, 12.63, 13.08, 13.58, 14.03, 14.53], [8.32, 8.82, 10.71, 11.21, 12.16, 13.13],
  [8.34, 8.86, 10.25, 10.77],
]
/** One of the three white St Andrew's crosses of Amsterdam's arms, on its black column nine seats wide. */
const CROSS = ['.X...X.', 'XXX.XXX', '.XXXXX.', '..XXX..', '.XXXXX.', 'XXX.XXX', '.X...X.']

function buildDetail() {
  const white = new Part(), grey = new Part(), win = new Part(), red = new Part(), dark = new Part(), yellow = new Part(), lamp = new Part()

  // ------------------------------------------------------------ the 48 bays
  // Ten to each long side (12 m), fourteen round each end, as the columns, the
  // red marks and the solar panels count in av and ja1.
  const tOf = (y: number, west: boolean) => { const a = Math.asin(Math.pow(Math.min(1, Math.abs(y) / (RIM * B)), PE / 2)) * Math.sign(y); return west ? Math.PI - a : a }
  const T48: number[] = []
  {
    const arc = (t0: number, t1: number, n: number) => {
      const M = 400, p = Array.from({ length: M + 1 }, (_, i) => sePt(RIM, t0 + ((t1 - t0) * i) / M)), c = [0]
      for (let i = 1; i <= M; i++) c.push(c[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]))
      return Array.from({ length: n - 1 }, (_, k) => { const s = (c[M] * (k + 1)) / n, i = c.findIndex((v) => v >= s); return t0 + ((t1 - t0) * (i - 1 + (s - c[i - 1]) / (c[i] - c[i - 1]))) / M })
    }
    for (let j = 0; j <= 10; j++) T48.push(tOf(-OY + 12 * j, false))
    T48.push(...arc(tOf(OY, false), tOf(OY, true), 14))
    for (let j = 0; j <= 10; j++) T48.push(tOf(OY - 12 * j, true))
    T48.push(...arc(tOf(-OY, true), 2 * Math.PI + tOf(-OY, false), 14))
  }
  const NB = T48.length
  const node = (i: number, s: number) => sePt(s, T48[((i % NB) + NB) % NB])
  const ring48 = (s: number): XY[] => T48.map((_, i) => node(i, s))
  /** A point of bay i, a fraction f along it, on the oval of scale s. */
  const fac = (i: number, f: number, s: number, z: number): V3 => mix(at3(node(i, s), z), at3(node(i + 1, s), z), f)
  /** One cell of a bay's wall between two levels of its profile, facing out. */
  const cell = (p: Part, i: number, f0: number, f1: number, a: [number, number], b: [number, number]) => {
    // smooth-shaded round the oval, so that neighbours share their points
    const w = Math.hypot(...([0, 1].map((k) => fac(i, 0.5, b[0], 0)[k] - fac(i, 0.5, a[0], 0)[k]))) * Math.sign(b[0] - a[0]), l = Math.hypot(w, b[1] - a[1]) || 1
    const N = (f: number): V3 => { const p = fac(i, f, 1, 0), v = nrm3([(p[0] - CX) / (A * A), p[1] / (B * B), 0]), c = (b[1] - a[1]) / l; return Math.abs(c) < 0.02 ? [0, 0, -Math.sign(w)] : [v[0] * c, v[1] * c, -w / l] }
    const q = [fac(i, f0, ...a), fac(i, f1, ...a), fac(i, f1, ...b), fac(i, f0, ...b)], n0 = N(f0), n1 = N(f1)
    p.tri(q[0], q[1], q[2], undefined, undefined, undefined, [n0, n1, n1]); p.tri(q[0], q[2], q[3], undefined, undefined, undefined, [n0, n1, n0])
  }
  const westBay = (i: number) => i >= 25 && i <= 33 // behind the west annex

  // ------------------------------------------------ base, road and the decks
  const ROAD = 10, Z_ROAD = 5.6, Z_DECK = 8.4, XR0 = -106.8, XR1 = 97.6, PW = -37, PE1 = 41.6
  /** Walls of a ring up to z1 with the road's opening left in them. */
  const pierced = (p: Part, r: XY[], z1: number) => {
    for (const k of [1, -1] as const) {
      const h = clipY(r, k * ROAD, k)
      h.forEach((a, i) => { const b = h[(i + 1) % h.length]; if (Math.abs(a[1] - k * ROAD) > 1e-6 || Math.abs(b[1] - k * ROAD) > 1e-6) p.quad(at3(a, 0), at3(b, 0), at3(b, Z_ROAD), at3(a, Z_ROAD)) })
    }
    walls(p, r, Z_ROAD, z1)
  }
  pierced(dark, ring48(0.93), Z_DECK)
  for (const [x0, x1, e] of [[XR0, PW, 1], [PE1, XR1, -1]] as [number, number, number][]) {
    // the road's tunnel from either side, closed at the foot of the stands
    for (const k of [1, -1]) face(dark, [[x0, k * ROAD, 0], [x1, k * ROAD, 0], [x1, k * ROAD, Z_ROAD], [x0, k * ROAD, Z_ROAD]], [0, -k, 0])
    face(dark, [[x0, -ROAD, Z_ROAD], [x1, -ROAD, Z_ROAD], [x1, ROAD, Z_ROAD], [x0, ROAD, Z_ROAD]], DOWN)
    const x = e > 0 ? x1 : x0
    face(dark, [[x, -ROAD, 0], [x, ROAD, 0], [x, ROAD, Z_ROAD], [x, -ROAD, Z_ROAD]], [-e, 0, 0])
  }
  for (const [x0, x1] of [[-86.2, -76.5], [85.5, 88.2]]) {
    for (const k of [1, -1]) face(grey, [[x0, k * (ROAD + 0.25), 0], [x1, k * (ROAD + 0.25), 0], [x1, k * (ROAD + 0.25), Z_ROAD + 0.25], [x0, k * (ROAD + 0.25), Z_ROAD + 0.25]], [0, k, 0])
    face(grey, [[x0, -ROAD - 0.25, Z_ROAD + 0.25], [x1, -ROAD - 0.25, Z_ROAD + 0.25], [x1, ROAD + 0.25, Z_ROAD + 0.25], [x0, ROAD + 0.25, Z_ROAD + 0.25]], UP)
  }
  // The open car deck: its parapet, all round but for the road and the annex.
  for (let i = 0; i < NB; i++) {
    if (westBay(i) || i === 4 || i === 5 || i === 24 || i === 34) continue
    const o: [number, number][] = [[0.965, 3.6], [0.995, 3.6], [1.0, 5.1], [0.985, 5.1], [0.965, 4.0]]
    for (let k = 0; k < 4; k++) cell(grey, i, 0, 1, o[k], o[k + 1])
    // its floor behind the parapet, and its ends
    cell(dark, i, 0, 1, [0.965, 4.0], [0.93, 4.0])
    cell(dark, i, 0, 1, [0.93, 3.6], [0.965, 3.6])
    for (const [f, e] of [[0, -1], [1, 1]]) {
      const n = i + e
      if (westBay(n) || n === 4 || n === 5 || n === 24 || n === 34) { const q = [...o, [0.93, 4.0], [0.93, 3.6]].map(([s, z]) => fac(i, f, s, z)), a = fac(i, 0, 1, 0), b = fac(i, 1, 1, 0), nn: V3 = [(b[0] - a[0]) * e, (b[1] - a[1]) * e, 0]; face(grey, [q[0], q[1], q[2], q[3], q[4]], nn); face(grey, [q[0], q[4], q[5], q[6]], nn) }
    }
  }

  // ------------------------------------------------ the concourse and the rake
  const STEPS = 6, R0: [number, number] = [0.9, 24.4], R1: [number, number] = [0.995, 40]
  const rk = (k: number): [number, number] => [R0[0] + ((R1[0] - R0[0]) * k) / STEPS, R0[1] + ((R1[1] - R0[1]) * k) / STEPS]
  for (let i = 0; i < NB; i++) {
    const W = westBay(i)
    cell(grey, i, 0, 1, [0.93, Z_DECK], [0.965, Z_DECK])
    if (W) cell(white, i, 0, 1, [0.965, Z_DECK], [0.965, 21.2])
    else {
      const mid = (z0: [number, number], z1: [number, number], side: Part, c: Part) => { cell(side, i, 0, 0.45, z0, z1); cell(c, i, 0.45, 0.55, z0, z1); cell(side, i, 0.55, 1, z0, z1) }
      const S = 0.965
      cell(white, i, 0, 1, [S, Z_DECK], [S, 9.2])
      mid([S, 9.2], [S, 11.8], win, red)
      mid([S, 11.8], [S, 13.4], grey, yellow)
      cell(white, i, 0, 1, [S, 13.4], [S, 16.4])
      mid([S, 16.4], [S, 17.7], win, red)
      for (const [a, b] of [[[S, 17.7], [0.969, 19.6]], [[0.969, 19.6], [0.985, 21.2]]] as [number, number][][] as [[number, number], [number, number]][]) { cell(white, i, 0, 0.45, a, b); cell(red, i, 0.45, 0.55, a, b); cell(white, i, 0.55, 1, a, b) }
    }
    // the flared top ends beside the annex
    for (const [f, e] of [[0, -1], [1, 1]]) if (!W && westBay(i + e)) { const a = node(i, 1), b = node(i + 1, 1); face(white, ([[0.969, 19.6], [0.985, 21.2], [0.965, 21.25], [0.965, 17.7]] as XY[]).map(([s, z]) => fac(i, f, s, z)), [(b[0] - a[0]) * e, (b[1] - a[1]) * e, 0]) }
    cell(white, i, 0, 1, W ? [0.965, 21.2] : [0.985, 21.2], [0.9, 21.4])
    cell(win, i, 0, 1, [0.9, 21.4], R0)
    for (let k = 0; k < STEPS; k++) { const [s0, z0] = rk(k), [s1, z1] = rk(k + 1); cell(dark, i, 0, 1, [s0, z0], [s1, z0]); cell(grey, i, 0, 1, [s1, z0], [s1, z1]) }
    // the fascia, with a red mark at every column
    const F: [number, number][] = [R1, [1.012, 40.3], [RIM, 41.5], [RIM, Z_EAVE]]
    for (let k = 0; k < 3; k++) { cell(red, i, 0, 0.045, F[k], F[k + 1]); cell(grey, i, 0.045, 0.955, F[k], F[k + 1]); cell(red, i, 0.955, 1, F[k], F[k + 1]) }
    // its inner skin
    face(dark, [fac(i, 0, 1.008, 41.5), fac(i, 1, 1.008, 41.5), fac(i, 1, 1.008, 43.9), fac(i, 0, 1.008, 43.9)], [CX - node(i, 1)[0], -node(i, 1)[1], 0])
  }
  // The columns: a leg leaning out to the street, the post, and the raking beam it carries.
  for (let i = 0; i < NB; i++) {
    const n = (s: number, z: number) => at3(node(i, s), z), h = Math.abs(node(i, 1)[1]), west = node(i, 1)[0] < 0
    const out: V3 = nrm3([node(i, 1)[0] - CX, node(i, 1)[1], 0])
    if (!(west && h < 47)) {
      swalls(grey, circ(...node(i, 1.03), 0.95, 4), 0, 9.4, circ(...node(i, 0.988), 0.95, 4))
      tube(grey, n(0.988, 9), n(0.956, 33), 0.75, 4)
    } else tube(grey, n(0.97, 24), n(0.956, 33), 0.75, 4, true)
    bar(grey, n(0.9, 23.2), n(1.0, 39.6), 0.95, 1.7, out, 'far')
  }

  // ------------------------------------------------------------------ the roof
  {
    const TT = [0, 0.3, 0.31, 0.58, 0.68, 0.7, 0.93, 1], TU = [0, 0.58, 1], TH = 0.5
    type Strip = { a: (t: number) => XY; b: (t: number) => XY; end: boolean }
    const strips: Strip[] = []
    const lin = (p: XY, q: XY) => (t: number): XY => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]
    for (let i = 0; i < NB; i++) {
      const a = node(i, RIM), b = node(i + 1, RIM), side = i < 10 || (i >= 24 && i < 34)
      const inner = (p: XY): XY => (side ? [CX + Math.sign(p[0]) * OX, p[1]] : [CX + (p[0] - CX) * 0.6, Math.sign(node(i, 1)[1] + node(i + 1, 1)[1]) * OY])
      strips.push({ a: lin(inner(a), a), b: lin(inner(b), b), end: !side })
    }
    const R = (p: XY, d = 0): V3 => [p[0], p[1], zRoof(p[0], p[1]) - d]
    for (const { a, b, end } of strips) for (let k = 0; k + 1 < TT.length; k++) {
      const [t0, t1] = [TT[k], TT[k + 1]], q = [R(a(t0)), R(a(t1)), R(b(t1)), R(b(t0))]
      const solar = k === 5 || (k === 3 && end), seam = k === 1 // the ring seam of the roof sheets (av)
      for (const [f0, f1, p] of (solar ? [[0, 0.05, grey], [0.05, 0.95, dark], [0.95, 1, grey]] : [[0, 1, seam ? dark : grey]]) as [number, number, Part][]) face(p, [mix(q[0], q[3], f0), mix(q[1], q[2], f0), mix(q[1], q[2], f1), mix(q[0], q[3], f1)], UP)
    }
    // the underside: the translucent field inside, the dark outer band
    for (const { a, b } of strips) for (let k = 0; k + 1 < TU.length; k++) face(k < 1 ? white : dark, [R(a(TU[k]), TH), R(a(TU[k + 1]), TH), R(b(TU[k + 1]), TH), R(b(TU[k]), TH)], DOWN)
    // the opening's edge beams, and the gutters under the trusses that run on to the rim
    const zE = zRoof(CX + OX, 0)
    for (const s of [1, -1]) {
      const x = CX + s * OX
      beam(white, Array.from({ length: 11 }, (_, j): V3 => [x, -OY + 12 * j, zRoof(x, -OY + 12 * j) - 0.75]), 0.9, 1.9)
      const xs = [-1, -0.88, -0.76, -0.64, -0.52, -OX / rimX(OY), -0.2, 0.2, OX / rimX(OY), 0.52, 0.64, 0.76, 0.88, 1].map((k) => CX + k * (rimX(OY) - 0.4))
      beam(white, xs.map((v): V3 => [v, s * OY, zRoof(v, OY) - 0.75]), 1.5, 1.9)
    }
    void zE
  }

  // --- The parked sliding panels, hung in the trusses, with their two lattice girders each.
  for (const sx of [1, -1]) {
    const n = 5, X = (i: number) => CX + sx * (OX + 0.8 + (36.2 * i) / n), Z = (i: number) => zPanel(X(i))
    for (let i = 0; i < n; i++) {
      const a: [number, number] = [X(i), Z(i)], b: [number, number] = [X(i + 1), Z(i + 1)]
      const e = (p: Part, y0: number, y1: number, d0: number, nn: V3) => face(p, [[a[0], y0, a[1] - d0], [b[0], y0, b[1] - d0], [b[0], y1, b[1] - d0], [a[0], y1, a[1] - d0]], nn)
      for (let j = 0; j < 8; j++) { const y = (k: number) => -PANEL_Y + 14 * k; e(white, y(j) + (j ? 0.15 : 0), y(j + 1) - (j < 7 ? 0.15 : 0), 0, UP); if (j) e(grey, y(j) - 0.15, y(j) + 0.15, 0, UP) }
      e(white, -PANEL_Y, PANEL_Y, PANEL_T, DOWN)
      for (const y of [-PANEL_Y, PANEL_Y]) face(grey, [[a[0], y, a[1] - PANEL_T], [b[0], y, b[1] - PANEL_T], [b[0], y, b[1]], [a[0], y, a[1]]], [0, y, 0])
    }
    for (const [i, nx] of [[0, -sx], [n, sx]]) face(grey, [[X(i), -PANEL_Y, Z(i) - PANEL_T], [X(i), PANEL_Y, Z(i) - PANEL_T], [X(i), PANEL_Y, Z(i)], [X(i), -PANEL_Y, Z(i)]], [nx, 0, 0])
    for (const f of [0.22, 0.72]) {
      const x = CX + sx * (OX + 0.8 + 36.2 * f), zt = zTop((x - XW) / (XE - XW)) + 0.3, M = 8
      const foot = (y: number, s: number): V3 => [x + s * 1.9, y, zPanel(x + s * 1.9) + 0.15]
      tube(white, [x, -TRUSS_Y, zt], [x, TRUSS_Y, zt], 0.42, 6)
      for (const s of [1, -1]) {
        tube(white, foot(-PANEL_Y - 0.12, s), foot(PANEL_Y + 0.12, s), 0.25, 4, true)
        for (let j = 0; j < M; j++) { const y0 = -PANEL_Y + (2 * PANEL_Y * j) / M, y1 = y0 + (2 * PANEL_Y) / M, ym = (y0 + y1) / 2; tube(white, foot(y0, s), [x, ym, zt], 0.24, 3); tube(white, [x, ym, zt], foot(y1, s), 0.24, 3) }
      }
      // the drive carriages on the trusses
      for (const y of [-TRUSS_Y, TRUSS_Y]) { const z = (q: number) => zTop((q - XW) / (XE - XW)) + 1.1; bar(white, [x - 3.6, y, z(x - 3.6)], [x + 3.6, y, z(x + 3.6)], 2.4, 1.3) }
    }
  }

  // --- Masts and trusses; portholes, glazed slopes, link bridges and crests.
  for (const m of MASTS) {
    mast(white, grey, grey, m, 12, true)
    cap(grey, rect(m.x - 2.2, m.y - 2.2, m.x + 2.2, m.y + 2.2), 25, false)
    const r = pylon(m), ap = r.reduce((q, p) => (p[0] * m.dx + p[1] * m.dy > q[0] * m.dx + q[1] * m.dy ? p : q)), k = r.indexOf(ap)
    for (const j of [k - 1, k]) {
      const a = r[(j + 5) % 5], b = r[(j + 1) % 5], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n: V3 = [(b[1] - a[1]) / l, -(b[0] - a[0]) / l, 0]
      for (const z of [4.6, 8.8, 13, 17.2, 21.4]) face(dark, Array.from({ length: 6 }, (_, i) => { const t = (i / 6) * 2 * Math.PI, f = 0.5 + (0.62 * Math.cos(t)) / l; return [a[0] + (b[0] - a[0]) * f + n[0] * 0.07, a[1] + (b[1] - a[1]) * f + n[1] * 0.07, z + 0.62 * Math.sin(t)] as V3 }), n)
    }
    const g = [[2.9, -2], [8.0, -0.3], [8.0, 0.3], [2.9, 2]].map(([d, p]): XY => [m.x + (d * m.dx - p * m.dy) * Math.SQRT1_2, m.y + (d * m.dy + p * m.dx) * Math.SQRT1_2])
    face(win, g.map((p) => at3(p, zPylon(m, p) + 0.08)), UP)
  }
  for (const y of [-TRUSS_Y, TRUSS_Y]) truss(white, y, 12, true)
  for (const x of [94.2, -82.4]) for (const s of [1, -1]) {
    const e = Math.sign(x), y0 = s * 53.4, y1 = s * 64, lo = Math.min(y0, y1), hi = Math.max(y0, y1)
    cube(grey, x - 1.6, lo, x + 1.6, hi, 21.6, 25.6, true, true)
    face(win, [[x + e * 1.67, lo + 0.6, 22.6], [x + e * 1.67, hi - 0.6, 22.6], [x + e * 1.67, hi - 0.6, 25], [x + e * 1.67, lo + 0.6, 25]], [e, 0, 0])
    // the link back to the concourse
    bar(grey, [x - e * 1.2, s * 58.7, 23.4], [CX + (x - CX) * 0.85, s * 55.5, 23.4], 3, 3.2)
    if (x * s < 0) continue // north-west and south-east: no photo shows a crest there
    // the round Ajax crest between the pylons, on its struts
    const RC = 4.2, zc = 16, yc = s * 58.7, u = (v: number) => yc + e * v
    for (const z of [13, 16, 19]) bar(grey, [x, lo - 0.6, z], [x, hi + 0.6, z], 0.5, 0.5)
    const P = (r: number, t: number, d: number): V3 => [x + e * d, u(r * Math.cos(t)), zc + r * Math.sin(t)], C = 16
    for (let k = 0; k < C; k++) {
      const a = (k / C) * 2 * Math.PI, b = ((k + 1) / C) * 2 * Math.PI
      face(white, [[x + e * 0.9, yc, zc], P(RC, a, 0.9), P(RC, b, 0.9)], [e, 0, 0])
      face(white, [[x + e * 0.2, yc, zc], P(RC, a, 0.2), P(RC, b, 0.2)], [-e, 0, 0])
      face(grey, [P(RC, a, 0.2), P(RC, b, 0.2), P(RC, b, 0.9), P(RC, a, 0.9)], [0, u(Math.cos((a + b) / 2)) - yc, Math.sin((a + b) / 2)])
    }
    const pl = (a: number, b: number): V3 => [x + e * 0.98, u(a * RC), zc + b * RC], N: V3 = [e, 0, 0]
    const px = (l: number[]) => l.map((v, i) => (i % 2 ? (497 - v) / 383 : (v - 567) / 425))
    for (const l of [
      [460, 362, 540, 330, 620, 295, 690, 295, 728, 312], [795, 382, 780, 350, 762, 330, 775, 280, 820, 310, 842, 370, 830, 430, 780, 490, 700, 520, 640, 500, 610, 460, 585, 410, 550, 410],
      [415, 402, 403, 380, 430, 375, 490, 405, 580, 475, 640, 535, 672, 575, 640, 585, 640, 625, 590, 625, 585, 590, 568, 570, 570, 545], [415, 437, 380, 485, 400, 492], [440, 415, 465, 440, 435, 455, 430, 510, 410, 515],
      [460, 517, 490, 512, 510, 490, 512, 455, 540, 475, 535, 500, 545, 535, 540, 570, 500, 605, 440, 618, 405, 605, 380, 570, 385, 550, 410, 525], [290, 628, 360, 640, 455, 672, 450, 655], [540, 600, 505, 662, 565, 648],
      [690, 620, 665, 630, 668, 655, 695, 655, 710, 640], [550, 778, 600, 700, 640, 675, 650, 745, 690, 710, 735, 720, 735, 650, 805, 655], [420, 708, 445, 735, 455, 765],
    ]) ribbon(dark, px(l), 0.042, pl, N)
    const arcs = (a0: number, a1: number, r: number) => Array.from({ length: 13 }, (_, i) => { const t = ((a0 + ((a1 - a0) * i) / 12) * Math.PI) / 180; return [r * Math.cos(t), r * Math.sin(t)] }).flat()
    ribbon(red, arcs(83, -13, 0.88), 0.05, pl, N)
    ribbon(red, arcs(175, 268, 0.88), 0.05, pl, N)
    for (const [c, d] of [['A', 160], ['J', 139], ['A', 118], ['X', 97]] as [string, number][]) {
      const t = (d * Math.PI) / 180, h = 0.24, w = FONT[c][0]
      for (const q of FONT[c][1]) ribbon(dark, q, 0.22, (a, b) => { const p = (a - w / 2) * h, r = 0.7 + b * h; return pl(r * Math.cos(t) + p * Math.sin(t), r * Math.sin(t) - p * Math.cos(t)) }, N)
    }
  }

  // ---------------------------------------------------------------- the stands
  {
    // The front line is a rounded rectangle; from it every row runs back along
    // D towards the oval, so the aisles of the long sides stand square to the pitch.
    const PX = 2.3, PY = 0.2, HX = 39, HY = 58, RC = 14
    const cs = [[HX - RC, HY - RC, 0], [-(HX - RC), HY - RC, 90], [-(HX - RC), -(HY - RC), 180], [HX - RC, -(HY - RC), 270]]
    /** q runs 0-8 round the bowl: sides on the even spans, corners on the odd, counter-clockwise from the east side's south end. */
    const base = (q: number): { I: XY; D: XY } => {
      const k = Math.floor(((q % 8) + 8) % 8), f = (((q % 8) + 8) % 8) - k, c = cs[k >> 1]
      if (k % 2) { const a = ((c[2] + 90 * f) * Math.PI) / 180, d: XY = [Math.cos(a), Math.sin(a)]; return { I: [PX + c[0] + RC * d[0], PY + c[1] + RC * d[1]], D: d } }
      const p = cs[((k >> 1) + 3) % 4], a = (c[2] * Math.PI) / 180, d: XY = [Math.round(Math.cos(a)), Math.round(Math.sin(a))]
      return { I: [PX + p[0] + (c[0] - p[0]) * f + RC * d[0], PY + p[1] + (c[1] - p[1]) * f + RC * d[1]], D: d }
    }
    const reach = ({ I, D }: { I: XY; D: XY }, s: number) => { let lo = 0, hi = 120; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (sOf(I[0] + D[0] * m, I[1] + D[1] * m) < s) lo = m; else hi = m } return lo }
    const memo = new Map<number, { I: XY; D: XY; L: number; L2: number }>()
    const ray = (q: number) => { let r = memo.get(q); if (!r) { const b = base(q); memo.set(q, (r = { ...b, L: reach(b, 0.95), L2: reach(b, 1.011) })) } return r }
    const P = (q: number, t: number, z: number): V3 => { const r = ray(q); return [r.I[0] + r.D[0] * r.L * t, r.I[1] + r.D[1] * r.L * t, z] }
    /** The q at which the upper tier's front has a given position along a side (0 east, 1 north, 2 west, 3 south). */
    const T1 = 0.47, T2 = 0.41, T3 = 0.86, TW = 0.6
    const qAt = (side: number, v: number) => {
      const g = (q: number) => P(q, T2, 0)[side % 2 ? 0 : 1] * (side === 0 || side === 3 ? 1 : -1), w = v * (side === 0 || side === 3 ? 1 : -1)
      let lo = side * 2 - 0.97, hi = side * 2 + 1.97
      for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (g(m) < w) lo = m; else hi = m }
      return (((lo + hi) / 2) + 8) % 8
    }

    type Mark = { q: number; q0: number; q1: number; side: number; v: number; kind: 'aisle' | 'vom' | 'low' | 'cross' }
    const mark = (side: number, v: number, half: number, kind: Mark['kind']): Mark => { const a = qAt(side, v - half), b = qAt(side, v + half); const [q0, q1] = side === 0 || side === 3 ? [a, b] : [b, a]; return { q: qAt(side, v), q0, q1, side, v, kind } }
    const AY = 1, SIDE = [-62, -51.5, -32, -AISLE / 2, AISLE / 2, 32, 51.5, 62]
    const long = (w: (side: number, v: number) => Mark[]) => [0, 2].flatMap((side) => SIDE.flatMap((v) => w(side, AY + v)))
    const upper: Mark[] = [
      ...long((s, v) => [mark(s, v, 0.7, 'vom')]),
      ...[0, 2].flatMap((s) => [-69, 69].map((v) => mark(s, AY + v, 2.25, 'cross'))),
      ...[1, 3].flatMap((s) => [mark(s, PX, 0.7, 'low'), ...[-1, 1].flatMap((e) => [mark(s, PX + e * 5, 0.7, 'aisle'), mark(s, PX + e * 14, 0.7, 'vom'), mark(s, PX + e * 21.5, 0.7, 'vom'), mark(s, PX + e * 30, 0.7, 'aisle')])]),
    ]
    const lower: Mark[] = [...long((s, v) => [mark(s, v, 0.7, 'vom')]), ...[1, 3].flatMap((s) => [-38, -22, -7.5, 7.5, 22, 38].map((v) => mark(s, PX + v, 0.7, 'vom')))]

    type Tier = { t0: number; t1: number; z0: number; h: number; n: number; groups: number[]; marks: Mark[]; v0: number; v1: number; up: boolean }
    const tiers: Tier[] = [
      { t0: 0, t1: T1, z0: 9.6, h: 0.396, n: 27, groups: [0, 5, 10, 15, 18, 21, 24, 27], marks: lower, v0: 15, v1: 21, up: false },
      { t0: T2, t1: T3, z0: 23.3, h: 0.6, n: 26, groups: [0, 3, 6, 9, 12, 16, 21, 26], marks: upper, v0: 6, v1: 12, up: true },
    ]
    const latOf = (q: number, side: number) => P(q, T2, 0)[side % 2 ? 0 : 1]
    /** The three lettered sections stay straight from aisle to aisle. */
    const lettered = (q: number) => q < 1 && Math.abs(latOf(q, 0) - AY) < 32
    const stations = (marks: Mark[]) => {
      const must = marks.flatMap((m) => [m.q0, m.q1]), near = (q: number, l: number[], d: number) => l.some((m) => Math.abs(((m - q + 12) % 8) - 4) < d)
      const free: number[] = []
      for (let k = 0; k < 8; k++) for (let i = 0; i < (k % 2 ? 5 : 4); i++) free.push(k + i / (k % 2 ? 5 : 4))
      const all = [...must, ...free.filter((q) => !near(q, must, 0.055) && !lettered(q))].sort((a, b) => a - b)
      return all.filter((q, i) => !i || q - all[i - 1] > 1e-6)
    }
    const inward = (q: number): V3 => { const d = ray(q).D; return [-d[0], -d[1], 0] }

    /** Smooth-shaded along the row, so that neighbours share their points. */
    const riser = (p: Part, a: V3, b: V3, c: V3, e: V3, m: V3, n: V3) => { p.tri(a, b, c, undefined, undefined, undefined, [m, n, n]); p.tri(a, c, e, undefined, undefined, undefined, [m, n, m]) }
    /** A strip between two closed rings that turn the same way with different points; every edge is shared. */
    const zip = (p: Part, r0: V3[], r1: V3[], nn: (c: V3) => V3) => {
      const ang = (v: V3) => (Math.atan2(v[1] * 0.75, v[0] - CX) + 4 * Math.PI) % (2 * Math.PI)
      const turn = (l: V3[]) => { const i = l.reduce((m, v, k) => (ang(v) < ang(l[m]) ? k : m), 0); return [...l.slice(i), ...l.slice(0, i)] }
      const A0 = turn(r0), B0 = turn(r1), at = (l: V3[], i: number) => ang(l[i % l.length]) + (i >= l.length ? 2 * Math.PI : 0)
      let i = 0, j = 0
      while (i < A0.length || j < B0.length) {
        const a = A0[i % A0.length], b = B0[j % B0.length], goA = j >= B0.length || (i < A0.length && at(A0, i + 1) <= at(B0, j + 1)), c = goA ? A0[(i + 1) % A0.length] : B0[(j + 1) % B0.length]
        face(p, [a, b, c], nn([(a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3, 0]))
        if (goA) i++; else j++
      }
    }
    const lowQ: number[] = []
    const fascia: number[] = []
    for (const T of tiers) {
      const Q = stations(T.marks), t = (r: number) => T.t0 + ((T.t1 - T.t0) * r) / T.n
      ;(T.up ? fascia : lowQ).push(...Q)
      const inside = (m: Mark, a: number, b: number) => { const c = (a + (b < a ? b + 8 : b)) / 2, w = (m.q1 - m.q0 + 8) % 8, d = (c - m.q0 + 16) % 8; return d < w }
      const [e0, e1] = [qAt(0, AY - 32 + 0.7), qAt(0, AY + 32 - 0.7)], [h0, h1] = [qAt(0, AY - AISLE / 2 + 0.7), qAt(0, AY + AISLE / 2 - 0.7)]
      const fineAt = (a: number, b: number) => { const c = (a + b) / 2; return b > a && ((T.up ? c > h0 && c < h1 : c > e0 && c < e1) || T.marks.some((m) => m.kind === 'cross' && inside(m, a, b))) }
      const tread = (fine: boolean, r: number) => { if (fine) return T.z0 + (r + 1) * T.h; let k = 0; while (T.groups[k + 1] <= r) k++; return T.z0 + ((T.groups[k] + T.groups[k + 1] + 1) / 2) * T.h }
      Q.forEach((a, j) => {
        const b = Q[(j + 1) % Q.length], fine = fineAt(a, b), rows = fine ? Array.from({ length: T.n + 1 }, (_, i) => i) : T.groups
        const m = T.marks.find((k) => inside(k, a, b)), n = inward((a + (b < a ? b + 8 : b)) / 2)
        const na = inward(a), nb = inward(b)
        for (let k = 0; k + 1 < rows.length; k++) {
          const r = rows[k], r1 = rows[k + 1], z1 = tread(fine, r), z0 = k ? tread(fine, rows[k - 1]) : T.z0
          // colour along the row, as fractions from a to b
          let cells: [number, number, Part][] = [[0, 1, red]]
          if (m && (m.kind === 'aisle' ? r >= T.v0 : m.kind === 'low' ? r < T.v0 : m.kind === 'vom')) cells = [[0, 1, dark]]
          else if (m?.kind === 'cross') {
            const k7 = (T.n - 3 - r) % 8, line = r >= 1 && r <= T.n - 3 && k7 < 7 ? CROSS[k7] : ''
            cells = []
            let f = 0
            for (const run of line.matchAll(/X+/g)) { const f0 = (run.index + 1) / 9, f1 = (run.index + 1 + run[0].length) / 9; cells.push([f, f0, dark], [f0, f1, white]); f = f1 }
            cells.push([f, 1, dark])
          } else if (fine) {
            // metres right of the northern aisle, read from the pitch
            const right = (y: number) => AY + AISLE / 2 - y, ua = right(latOf(a, 0)), ub = right(latOf(b, 0)), F = (u: number) => Math.min(1, Math.max(0, (u - ua) / (ub - ua)))
            const runs: number[] = []
            if (!T.up) { const l = AJAX[23 - r]; if (l) runs.push(...l) } else { const l = HEAD[24 - r]; if (l) runs.push(...l) }
            const cut: [number, number][] = []
            for (let i = 0; i < runs.length; i += 2) { const f = [F(runs[i]), F(runs[i + 1])].sort((x, y) => x - y); if (f[1] - f[0] > 1e-3) cut.push([f[0], f[1]]) }
            cut.sort((x, y) => x[0] - y[0])
            cells = []
            let f = 0
            for (const [f0, f1] of cut) { cells.push([f, f0, red], [f0, f1, white]); f = f1 }
            cells.push([f, 1, red])
          }
          const A0 = P(a, t(r), z0), B0 = P(b, t(r), z0), A1 = P(a, t(r), z1), B1 = P(b, t(r), z1), A2 = P(a, t(r1), z1), B2 = P(b, t(r1), z1)
          for (const [f0, f1, p] of cells) {
            if (f1 - f0 < 1e-4) continue
            riser(p, mix(A0, B0, f0), mix(A0, B0, f1), mix(A1, B1, f1), mix(A1, B1, f0), nrm3(mix(na, nb, f0)), nrm3(mix(na, nb, f1)))
            face(p, [mix(A1, B1, f0), mix(A1, B1, f1), mix(A2, B2, f1), mix(A2, B2, f0)], UP)
          }
        }
        // where single rows meet grouped ones, close the difference
        const c = Q[(j + 2) % Q.length], next = fineAt(b, c)
        if (next !== fine) for (let r = 0; r < T.n; r++) {
          const za = tread(fine, r), zb = tread(next, r), e = P((b + 0.01) % 8, 0.5, 0), o = P(b, 0.5, 0), s = za > zb ? 1 : -1
          face(grey, [P(b, t(r), za), P(b, t(r + 1), za), P(b, t(r + 1), zb), P(b, t(r), zb)], [(e[0] - o[0]) * s, (e[1] - o[1]) * s, 0])
        }
        const W = (p: Part, tt: number, z0: number, z1: number) => riser(p, P(a, tt, z0), P(b, tt, z0), P(b, tt, z1), P(a, tt, z1), na, nb)
        const L = (p: Part, ta: number, za: number, tb: number, zb: number, nn: V3) => face(p, [P(a, ta, za), P(b, ta, za), P(b, tb, zb), P(a, tb, zb)], nn)
        const last = T.z0 + (T.n - 2) * T.h
        if (!T.up) {
          W(dark, 0, 0, T.z0)
          W(dark, T1, last - 0.4, 21.3) // the wall behind the last row
        } else {
          const k = T2 - 0.008
          W(red, k, 22, 23.75) // the lettered fascia
          L(red, k, 23.75, T2, 23.3, UP)
          W(dark, TW, 21.3, 26.4)
          L(dark, k, 22, TW, 26.4, DOWN)
          W(grey, T3, last - 0.6, 40.5)
          W(white, T3, 40.5, 42) // the light slot over it
        }
      })
      if (T.up) {
        zip(dark, lowQ.map((q) => P(q, T1, 21.3)), Q.map((q) => P(q, TW, 21.3)), () => UP)
        zip(dark, Q.map((q) => P(q, T3, 42)), T48.map((_, i) => fac(i, 0, 1.008, 42)), () => UP)
      }
      // the vomitories: a mouth under a red number board, let into the rows
      for (const m of T.marks) {
        if (m.kind !== 'vom' && m.kind !== 'low') continue
        const o = ray(m.q), n = inward(m.q), e: XY = [-o.D[1], o.D[0]], ztop = tread(false, T.v1 - 1) + 0.45, zf = T.z0 + (T.v0 - 1.2) * T.h, back = t(T.v1) * o.L + 0.05, front = t(T.v0) * o.L - 0.12
        const V = (d: number, w: number, z: number): V3 => [o.I[0] + o.D[0] * d + e[0] * w, o.I[1] + o.D[1] * d + e[1] * w, z], hw = 1.7, dw = 1.15, zd = zf + 2.6
        const F = (p: Part, w0: number, w1: number, z0: number, z1: number) => face(p, [V(front, w0, z0), V(front, w1, z0), V(front, w1, z1), V(front, w0, z1)], n)
        F(grey, -hw, -dw, zf, zd); F(dark, -dw, dw, zf, zd); F(grey, dw, hw, zf, zd); F(red, -hw, hw, zd, ztop)
        for (const s of [1, -1]) { face(grey, [V(front, s * hw, zf), V(back, s * hw, zf), V(back, s * hw, ztop), V(front, s * hw, ztop)], [e[0] * s, e[1] * s, 0]) }
        face(grey, [V(front, -hw, ztop), V(front, hw, ztop), V(back, hw, ztop), V(back, -hw, ztop)], UP)
      }
    }
    // The west stand's lounge balcony and the glass of its boxes (ty5b, ty12b).
    {
      const Q = stations(lower).filter((q) => q >= 3.6 && q <= 5.4), n0 = (q: number) => inward(q)
      Q.forEach((a, j) => {
        const b = Q[j + 1]
        if (b === undefined) return
        const n = n0((a + b) / 2), A = (t: number, z: number) => [P(a, t, z), P(b, t, z)] as [V3, V3]
        const quad = (p: Part, t0: number, z0: number, t1: number, z1: number, nn: V3) => { const [x, y] = A(t0, z0), [u, v] = A(t1, z1); face(p, [x, y, v, u], nn) }
        const t0 = T1 - 0.02, t1 = T1 - 0.006
        quad(white, t0, 21.0, t0, 22.1, n); quad(white, t0, 22.1, t1, 22.1, UP); quad(white, t1, 21.0, t1, 22.1, [-n[0], -n[1], 0]); quad(white, t0, 21.0, t1, 21.0, DOWN)
        quad(win, TW - 0.004, 21.3, TW - 0.004, 24.4, n)
        if (j === 0 || j === Q.length - 2) { const q = j ? b : a, s = j ? 1 : -1, o = P(q, 0.5, 0), w = P(q + 0.01, 0.5, 0), nn: V3 = [(w[0] - o[0]) * s, (w[1] - o[1]) * s, 0]; face(white, [P(q, t0, 21), P(q, t1, 21), P(q, t1, 22.1), P(q, t0, 22.1)], nn) }
      })
    }
    // Club lettering on the red fascia: text, stand and place as in a1 and ty1.
    const seg = (side: number) => fascia.map((q) => ({ q, v: latOf(q, side) }))
    const onFascia = (side: number, centre: number, z: number) => {
      const right = side === 0 || side === 3 ? -1 : 1 // the reader's right along the side's own axis
      const s = seg(side).filter(({ q }) => { const d = Math.abs(((q - (side * 2 + 0.5) + 12) % 8) - 4); return d < 1.2 }).sort((a, b) => a.v - b.v)
      return (u: number, v: number): V3 => {
        const y = centre + right * u
        let i = 0
        while (i < s.length - 2 && s[i + 1].v < y) i++
        const f = (y - s[i].v) / (s[i + 1].v - s[i].v), k = T2 - 0.008, p = mix(P(s[i].q, k, z + v), P(s[i + 1].q, k, z + v), f), d = ray(s[i].q).D
        return [p[0] - d[0] * 0.09, p[1] - d[1] * 0.09, p[2]]
      }
    }
    const sign = (side: number, text: string, centre: number, width: number) => word(white, text, width, 1.0, 0.19, onFascia(side, centre, 22.36), [[-1, 0, 0], [0, -1, 0], [1, 0, 0], [0, 1, 0]][side] as V3)
    sign(0, 'AMSTERDAMSCHE FOOTBALL CLUB AJAX SINDS 18 MAART 1900', AY, 34)
    sign(2, 'AMSTERDAMSCHE FOOTBALL CLUB AJAX', AY, 21)
    sign(0, 'WERELDBEKER', AY + 36, 9)
    sign(0, 'LANDSKAMPIOEN', AY - 34.5, 10)
    sign(3, 'AJAX F-SIDE SINDS 1976', PX, 16)
    sign(1, 'DE AJAX JEUGD HEEFT DE TOEKOMST', PX, 22)
  }

  // --- Under the roof: the white girders round the opening, lamps and screens.
  {
    const lampRack = (x: number, y: number, z: number, nx: number, ny: number) => {
      const tx = -ny, ty = nx
      for (let i = 0; i < 4; i++) { const o = -1.6 + i * 1.07, c = (d: number, h: number, w: number): V3 => [x + tx * (o + w) + nx * d, y + ty * (o + w) + ny * d, z + h]; face(lamp, [c(0.5, 0.1, -0.42), c(0.5, 0.1, 0.42), c(0.3, 1.1, 0.42), c(0.3, 1.1, -0.42)], [nx, ny, 0.2]) }
      const b = (d: number, h: number, w: number): V3 => [x + tx * w + nx * d, y + ty * w + ny * d, z + h]
      face(dark, [b(0.42, -0.05, -2.2), b(0.42, -0.05, 2.2), b(0.18, 1.25, 2.2), b(0.18, 1.25, -2.2)], [-nx, -ny, 0]); face(dark, [b(0.42, -0.05, -2.2), b(0.42, -0.05, 2.2), b(0.18, 1.25, 2.2), b(0.18, 1.25, -2.2)], [nx, ny, 0])
    }
    for (const s of [1, -1]) {
      const x = CX + s * (OX + 2.5), M = 10, Y = (j: number) => -55 + (110 * j) / M, zt = 50, zb = 40.5
      tube(white, [x, -58, zt], [x, 58, zt], 0.4, 6, true)
      for (const e of [1, -1]) {
        tube(white, [x + e * 2, -58, zb], [x + e * 2, 58, zb], 0.36, 6, true)
        for (let j = 0; j < M; j++) { tube(white, [x + e * 2, Y(j), zb], [x, Y(j + 0.5), zt], 0.26, 3); tube(white, [x, Y(j + 0.5), zt], [x + e * 2, Y(j + 1), zb], 0.26, 3) }
      }
      for (let j = 0; j <= M; j++) { tube(white, [x - 2, Y(j), zb], [x + 2, Y(j), zb], 0.22, 3) }
      for (const j of [1, 2, 3, 6, 7, 8]) { tube(dark, [x, Y(j + 0.5), zt], [x, Y(j + 0.5), zRoof(x, Y(j + 0.5)) - 0.3], 0.24, 3, true); lampRack(x, Y(j + 0.5), zt + 0.6, -s, 0) }
      for (const y of [-42, -27, -12, 14, 29, 44]) { const xx = CX + s * 62; tube(dark, [xx, y, 45], [xx, y, zRoof(xx, y) - 0.3], 0.22, 3, true); lampRack(xx, y, 44.9, -s, 0) }
      // the flat lattice across each end, and the screen hung from it
      const y = s * 57.5, X = (j: number) => CX - 39.5 + 7.9 * j
      for (const z of [40.5, 43.2]) tube(white, [X(0), y, z], [X(10), y, z], 0.34, 6, true)
      for (let j = 0; j < 10; j++) tube(white, [X(j), y, j % 2 ? 43.2 : 40.5], [X(j + 1), y, j % 2 ? 40.5 : 43.2], 0.24, 3)
      for (const j of [2, 4, 6, 8]) tube(white, [X(j), y, 43.2], [X(j), s * 59.6, zRoof(X(j), OY) - 1], 0.2, 4)
      cube(grey, CX - 5.2, y - s * 1.5 - 0.5, CX + 5.2, y - s * 1.5 + 0.5, 37.6, 43.6, true, true)
      const ys = y - s * 2.09
      face(dark, [[CX - 4.7, ys, 38.1], [CX + 4.7, ys, 38.1], [CX + 4.7, ys, 43.1], [CX - 4.7, ys, 43.1]], [0, -s, 0])
      for (const xx of [CX - 24, CX - 8, CX + 8, CX + 24]) { const yy = s * 84; tube(dark, [xx, yy, 45], [xx, yy, zRoof(xx, yy) - 0.3], 0.22, 3, true); lampRack(xx, yy, 44.9, 0, -s) }
    }
  }

  // ------------------------------------------------------------ the west annex
  {
    const X0 = -109.8, X1 = -86, Y0 = -45.8, Y1 = 46.2, ZT = 24, ZB = 11, LEG = 9.4, Xr = XR0
    const F = (p: Part, y0: number, y1: number, z0: number, z1: number, d = 0) => face(p, [[X0 - d, y0, z0], [X0 - d, y1, z0], [X0 - d, y1, z1], [X0 - d, y0, z1]], [-1, 0, 0])
    // sides, back, roof
    const r = rect(X0, Y0, X1, Y1)
    face(white, [at3(r[0], 0), at3(r[1], 0), at3(r[1], ZT), at3(r[0], ZT)], [0, -1, 0])
    face(white, [at3(r[2], 0), at3(r[3], 0), at3(r[3], ZT), at3(r[2], ZT)], [0, 1, 0])
    for (const [y0, y1, z0, z1] of [[Y0, -ROAD, 0, ZT], [ROAD, Y1, 0, ZT], [-ROAD, ROAD, Z_ROAD, ZT]]) face(grey, [[X1, y0, z0], [X1, y1, z0], [X1, y1, z1], [X1, y0, z1]], [1, 0, 0])
    cap(grey, r, ZT)
    for (const [y, ny] of [[Y0, -1], [Y1, 1]]) for (const z of [3, 7.6, 12.6, 18.6]) for (const x of [-105.5, -99, -92.5]) face(win, [[x - 1.1, y + ny * 0.07, z], [x + 1.1, y + ny * 0.07, z], [x + 1.1, y + ny * 0.07, z + 2.4], [x - 1.1, y + ny * 0.07, z + 2.4]], [0, ny, 0])
    // the recess under the band: dark, the road's mouth, shop glass at either end
    for (const [y0, y1, z0, z1] of [[Y0 + LEG, -ROAD, 0, ZB], [ROAD, Y1 - LEG, 0, ZB], [-ROAD, ROAD, Z_ROAD, ZB]]) face(dark, [[Xr, y0, z0], [Xr, y1, z0], [Xr, y1, z1], [Xr, y0, z1]], [-1, 0, 0])
    face(grey, [[X0, Y0 + LEG, ZB], [Xr, Y0 + LEG, ZB], [Xr, Y1 - LEG, ZB], [X0, Y1 - LEG, ZB]], DOWN)
    face(white, [[X0, Y0 + LEG, 0], [Xr, Y0 + LEG, 0], [Xr, Y0 + LEG, ZB], [X0, Y0 + LEG, ZB]], [0, 1, 0])
    face(white, [[X0, Y1 - LEG, 0], [Xr, Y1 - LEG, 0], [Xr, Y1 - LEG, ZB], [X0, Y1 - LEG, ZB]], [0, -1, 0])
    for (const [y0, y1] of [[ROAD + 9, Y1 - LEG - 0.4], [Y0 + LEG + 0.4, -ROAD - 9]]) for (let k = 0; k < 4; k++) { const w = (y1 - y0) / 4; face(win, [[Xr - 0.08, y0 + k * w + 0.2, 0.4], [Xr - 0.08, y0 + (k + 1) * w - 0.2, 0.4], [Xr - 0.08, y0 + (k + 1) * w - 0.2, 9.8], [Xr - 0.08, y0 + k * w + 0.2, 9.8]], [-1, 0, 0]) }
    for (const y of [-14, 14]) tube(grey, [-108.6, y, 0], [-108.6, y, ZB], 0.7, 8)
    // The band's zigzag, white and yellow: 22 stripes a window wide, each
    // stepping one way between the two rows of windows; mirrored about the middle.
    const N = 22, w = (Y1 - Y0) / N, m = (Y0 + Y1) / 2, L = [ZT, 19.0, 16.4, ZB]
    for (const s of [1, -1]) {
      const end = N / 2
      for (let k = -1; k <= end; k++) {
        // distance from the middle of the stripe's edges, above and below the step
        const p = k % 2 === 0 ? yellow : white, c = (v: number) => Math.min(end * w, Math.max(0, v)), sh = 0.75 * w
        const up = [c(k * w), c((k + 1) * w)], lo = [c(k * w - sh), c((k + 1) * w - sh)], Yy = (v: number) => m + s * v
        if (up[1] > up[0]) F(p, Yy(up[0]), Yy(up[1]), L[1], L[0])
        if (lo[1] > lo[0]) F(p, Yy(lo[0]), Yy(lo[1]), L[3], L[2])
        // the slanting part, clipped at the middle and the end
        const poly: XY[] = [[k * w, L[1]], [(k + 1) * w, L[1]], [(k + 1) * w - sh, L[2]], [k * w - sh, L[2]]]
        const clip = (q: XY[], v: number, keep: number) => q.flatMap((a, i): XY[] => { const b = q[(i + 1) % q.length], ia = (a[0] - v) * keep >= 0, ib = (b[0] - v) * keep >= 0, x: XY = [v, a[1] + ((b[1] - a[1]) * (v - a[0])) / (b[0] - a[0] || 1)]; return ia ? (ib ? [a] : [a, x]) : ib ? [x] : [] })
        const q = clip(clip(poly, 0, 1), end * w, -1)
        facet(p, q.map(([v, z]) => [X0, Yy(v), z] as V3), [-1, 0, 0])
      }
      // the legs, in the same stripes laid across
      const ya = m + s * (end * w - LEG), yb = m + s * end * w, zs = [0, 2.6, 6.3, 10, ZB]
      for (let i = 0; i < 4; i++) { const d = (z: number, o: number) => Math.min(ZB, z ? z + o : 0); facet(i % 2 ? yellow : white, [[X0, ya, d(zs[i], 0)], [X0, yb, d(zs[i], 1.6)], [X0, yb, d(zs[i + 1], 1.6)], [X0, ya, d(zs[i + 1], 0)]], [-1, 0, 0]) }
      for (const z of [2.6, 7]) for (const v of [end * w - 2.6, end * w - 6.8]) F(win, m + s * v - 1.15, m + s * v + 1.15, z, z + 2.4, 0.08)
    }
    for (let k = 0; k < N; k++) for (const [z, o] of [[20.1, 0.5], [12.5, 0.5]]) F(win, Y0 + (k + o) * w - 1.15, Y0 + (k + o) * w + 1.15, z, z + 2.4, 0.08)
    // its rounded white frame
    const fr = (a: V3, b: V3) => bar(white, a, b, 1.1, 0.9)
    fr([X0, Y0 - 0.4, ZT], [X0, Y1 + 0.4, ZT]); fr([X0, Y0 + LEG, ZB], [X0, Y1 - LEG, ZB])
    for (const y of [Y0, Y1]) fr([X0, y, 0], [X0, y, ZT])

    // The seven funnel-shaped boxes standing on it since about 2020 (v1, v2):
    // a closed dark window at the back of each splayed hood of grey metal.
    const XF = -97, XB = -82.6, BZ = 37.4, PITCH = 12
    for (let k = 0; k < 7; k++) {
      const y0 = 0.2 + (k - 3.5) * PITCH + 0.3, y1 = y0 + PITCH - 0.6, wy0 = y0 + 3, wy1 = y1 - 3, wz0 = ZT + 3.4, wz1 = BZ - 3.2, xw = XF + 2.2
      const out: XY[] = [[y0, ZT], [y1, ZT], [y1, BZ], [y0, BZ]], inn: XY[] = [[wy0, wz0], [wy1, wz0], [wy1, wz1], [wy0, wz1]]
      const e = 0.35, lip: XY[] = [[y0 + e, ZT + e], [y1 - e, ZT + e], [y1 - e, BZ - e], [y0 + e, BZ - e]]
      const v = (x: number, [y, z]: XY): V3 => [x, y, z]
      for (let i = 0; i < 4; i++) {
        const j = (i + 1) % 4
        face(white, [v(XF, out[i]), v(XF, out[j]), v(XF, lip[j]), v(XF, lip[i])], [-1, 0, 0])
        face(grey, [v(XF, lip[i]), v(XF, lip[j]), v(xw, inn[j]), v(xw, inn[i])], [-2, (wy0 + wy1 - lip[i][0] - lip[j][0]) / 6, (wz0 + wz1 - lip[i][1] - lip[j][1]) / 6])
      }
      face(dark, inn.map((q) => v(xw, q)), [-1, 0, 0])
      for (const [y, ny] of [[y0, -1], [y1, 1]]) face(grey, [[XF, y, ZT], [XB, y, ZT], [XB, y, BZ], [XF, y, BZ]], [0, ny, 0])
      face(grey, [[XF, y0, BZ], [XB, y0, BZ], [XB, y1, BZ], [XF, y1, BZ]], UP)
      face(grey, [[XB, y0, ZT], [XB, y1, ZT], [XB, y1, BZ], [XB, y0, BZ]], [1, 0, 0])
      face(grey, [[X1, y0, ZT], [XB, y0, ZT], [XB, y1, ZT], [X1, y1, ZT]], DOWN)
    }
  }

  // --------------------------------------------------- east strip and end blocks
  {
    const r = rect(88, -36, 97.6, 36)
    for (const k of [1, -1] as const) { const h = clipY(r, k * ROAD, k); h.forEach((a, i) => { const b = h[(i + 1) % h.length]; if (Math.abs(a[1] - k * ROAD) > 1e-6 || Math.abs(b[1] - k * ROAD) > 1e-6) grey.quad(at3(a, 0), at3(b, 0), at3(b, Z_ROAD), at3(a, Z_ROAD)) }) }
    walls(grey, r, Z_ROAD, 9.2)
    cap(grey, r, 9.2)
    bar(white, [97.2, -36, 9.9], [97.2, 36, 9.9], 0.3, 1.5)
    for (const s of [1, -1]) for (let k = 0; k < 4; k++) face(dark, [[97.67, s * (13 + k * 6), 1.2], [97.67, s * (17.6 + k * 6), 1.2], [97.67, s * (17.6 + k * 6), 6.6], [97.67, s * (13 + k * 6), 6.6]], [1, 0, 0])
  }
  for (const s of [1, -1]) {
    // the block with the nine vents, at the north (s = 1) and turned round at the south
    const Yf = s > 0 ? 127.9 : -127.5, Yi = s > 0 ? 113.6 : -113.3, x0 = -5.4, x1 = 17.2, cx = 5.9
    const r = rect(x0, Math.min(Yf, Yi), x1, Math.max(Yf, Yi))
    walls(grey, r, 0, 23.6)
    walls(white, r, 23.6, 24)
    cap(grey, r, 24)
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
      const vx = cx + (i - 1) * 6.4, vz = 15.5 + (j - 1) * 6, C = 12
      const q = (rr: number, a: number, y: number): V3 => [vx + rr * Math.cos(a), y, vz + rr * Math.sin(a)]
      for (let k = 0; k < C; k++) {
        const a = (k / C) * 2 * Math.PI, b = ((k + 1) / C) * 2 * Math.PI
        face(dark, [[vx, Yf + s * 0.09, vz], q(2.2, a, Yf + s * 0.09), q(2.2, b, Yf + s * 0.09)], [0, s, 0])
      }
      bar(grey, q(2.2, Math.PI * 0.8, Yf + s * 0.24), q(2.2, -Math.PI * 0.2, Yf + s * 0.24), 0.28, 0.2, [0, s, 0])
    }
    // the plant room on it, and the gates at its foot
    cube(grey, cx - 3, Yf - s * 9 - 2.5, cx + 3, Yf - s * 9 + 2.5, 24, 27.2)
    const y0 = Yf + s * 0.1, y1 = Yf + s * 4
    cube(white, x0 + 0.8, Math.min(y0, y1), x1 - 0.8, Math.max(y0, y1), 3.9, 4.5, true, true)
    for (let k = 0; k <= 6; k++) { const x = x0 + 1.2 + (k * (x1 - x0 - 2.4)) / 6; tube(white, [x, Yf + s * 3.7, 0], [x, Yf + s * 3.7, 4], 0.22, 5) }
    face(win, [[x0 + 1.4, Yf + s * 0.07, 0.2], [x1 - 1.4, Yf + s * 0.07, 0.2], [x1 - 1.4, Yf + s * 0.07, 3.7], [x0 + 1.4, Yf + s * 0.07, 3.7]], [0, s, 0])
    // the glazed boxes either side of the plant room, which the top tube leaves from (av, xl)
    const e = s > 0 ? -1 : 1, X = (d: number) => (s > 0 ? x0 : x1) + e * d, box = (part: Part, d0: number, d1: number, ya: number, yb: number, z0: number, z1: number) =>
      cube(part, Math.min(X(d0), X(d1)), Math.min(s * ya, s * yb), Math.max(X(d0), X(d1)), Math.max(s * ya, s * yb), z0, z1, true, true)
    box(win, -17.5, -5.6, 119.1, 122.9, 24, 26.9)
    // the escalators: from the roof down to a landing at half height and, turned round there, level back into the block;
    // at the north a second one from the block down to the stairs by the west gate (av, p1). At the south only the first is seen (xl).
    const run = (y: number, pts: [number, number][], from: boolean, to: boolean) => vault(win, grey, white, pts.map(([d, z]): V3 => [X(d), s * y, z]), from, to)
    run(121, [[-5.6, 25.65], [0.8, 25.65], [17.5, 14.75], [23.6, 14.75]], false, true)
    run(117.2, [[23.6, 14.75], [0, 14.75]], true, false)
    const post = (d: number, y: number, z: number) => { // a round column with a cross-head under the trough
      tube(grey, [X(d), s * y, 0], [X(d), s * y, z - 1.4], 0.45, 6)
      for (const k of [1, -1]) bar(grey, [X(d), s * y, z - 2.6], [X(d + k * 1.9), s * y, z - 0.25], 0.5, 0.5)
    }
    post(20.5, 119.1, 12.9)
    box(grey, 18.4, 22.6, 116, 122.2, 12.65, 12.95)
    if (s > 0) {
      run(124.8, [[0, 14.75], [8.9, 14.75], [27.4, 3.65], [31.8, 3.65]], false, true)
      post(6.2, 124.8, 12.9)
      // the landing it ends on, and the steps from there down to the forecourt
      box(grey, 31.8, 36, 123.3, 126.5, 1.5, 2.1)
      box(grey, 33.6, 34.2, 124.6, 125.2, 0, 1.5)
      for (let k = 0; k < 4; k++) box(grey, 32.4, 36, 126.5 + k * 0.7, 126.5 + (k + 1) * 0.7, 0, 1.68 - k * 0.42)
    }
  }
  // The two round stair drums of the north end (av, open), banded, with a bridge to the concourse.
  for (const x of [53.5, -44]) {
    const y = 119, C = 12, o = (k: number, r: number): XY => { const a = (k / C) * 2 * Math.PI, c = Math.cos(a); return [x + Math.sign(c) * 2.2 * (Math.abs(c) > 1e-6 ? 1 : 0) + r * c, y + r * Math.sin(a)] }
    const R = (r: number) => Array.from({ length: C }, (_, k) => o(k, r))
    swalls(grey, R(3.7), 0, 14)
    cap(dark, R(3.7), 14)
    for (let k = 0; k < 5; k++) { const z = 2.4 + k * 2.5, a = R(4.0); swalls(white, a, z, z + 1.1); cap(white, a, z + 1.1); cap(white, a, z, false) }
    const h = rimY(x) * 0.955
    bar(grey, [x, y - 3, 11.7], [x - Math.sign(x - CX) * 4, h, 11.7], 2.6, 1.2)
  }

  const flood = (p: V3, n: V3) => (p[2] > 50 && n[2] < 0.8 ? 0.8 : 0)
  return [
    { part: white, material: { ...finish('arena-white', 0xf1f0ec), floodlight: flood } },
    { part: grey, material: finish('arena-grey', 0xb4b8ba) },
    { part: win, material: { ...PALETTE.window } },
    { part: red, material: finish('arena-red', 0xb8433c) },
    { part: dark, material: finish('arena-dark', 0x4f5560) },
    { part: yellow, material: finish('arena-yellow', 0xd9b353) },
    { part: lamp, material: FLOODLIGHT },
  ]
}

async function saveDetail() {
  const id = 'amsterdam-johan-cruijff-arena', parts = buildDetail(), n = parts.reduce((s, p) => s + p.part.triangles, 0)
  const glb = writeGlb('Johan Cruijff ArenA', parts, { frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: [52.314318, 4.941771], bearing: 330.8 })
  console.log(`${id}.detail.glb: ${n} triangles, ${glb.length} bytes`)
  await Bun.write(new URL(`../models/${id}.detail.glb`, import.meta.url).pathname, glb)
  if (n > 40_000 || glb.length > 1_500_000) throw new Error('detail budget exceeded')
}

if (import.meta.main) {
  await save('amsterdam-johan-cruijff-arena', 'Johan Cruijff ArenA', [52.314318, 4.941771], 330.8, build(), 6500)
  if (!process.argv[2]) await saveDetail()
}
