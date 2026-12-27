/**
 * Caesars Superdome, New Orleans (1975, Curtis and Davis with Edward B.
 * Silverstein and Associates and Nolan, Norman & Nolan; renovated 2021-24).
 * Procedural, CC0-1.0, no textures.
 * bun generators/nola-caesars-superdome.ts [out.glb]
 *
 * What makes it read as itself: the huge low white dome; the tall flared
 * wall of vertical metal panels, pinched at the waist and overhanging at
 * the rim (the hourglass profile), a warm champagne-bronze metal that
 * contrasts with the white roof; a dark band of window slots at
 * mid-height; and the podium it stands on, a panelled band over a dark
 * glazed concourse with tapered piers, ringed by the plaza deck.
 *
 * Frame: x east, y north, z up, metres (written as glTF +Y up, -Z north).
 * Bearing 0 (round). The anchor is the area centroid of OSM way/126815370,
 * the outer ring of relation/4598860 (-90.0810878, 29.9510518). The dome is
 * centred on OSM's inner ring way/25890330, 0.6 m east and 0.7 m north of
 * the anchor (the lidar's best-fit centre is about 2 m from it, within the
 * usual lidar/OSM offset). z = 0 is the street (lidar ground_min + 0.6 m);
 * elevation 0. The site is flat (Mapterhorn relief 1.5 m over the box).
 *
 * Sources
 * - OSM: relation/4598860 "Caesars Superdome" (height=22, wrong: that is
 *   about the podium's roof), outer way/126815370 (the podium's rounded
 *   square, 259 m across, corners at r 139 m), inner way/25890330
 *   (building:part=roof, the dome, r 110.1-110.8 m; height 53.6, roof:height
 *   82.3). Podium outline: every other node of way/126815370 plus corners.
 * - Lidar, USGS 3DEP LA_2021GNO_1_C22 (Greater New Orleans, flown
 *   2021-22, mid-renovation; the renovation changed cladding colour, not the
 *   form), 1 m grid, rings about the fitted centre (measured above street):
 *   dome crown 83.8; 83.5 at r 10, 82.7 at 20, 81.3 at 30, 79.4 at 40, 76.9
 *   at 50, 73.8 at 60, 70.1 at 70, 65.7 at 80, 60.7 at 90, 57.8 at 95, 54.7
 *   at 100, 52.3 at 104; the gutter 46.1-46.9 at r 108; the rim flat at
 *   50.9-51.2 from r 110 to 113.5; the podium roof 19.0-19.9 out to the
 *   OSM outline; the plaza deck outside it 7.0-8.4 (median 7.9).
 * - Published: 273 ft (83 m) high, dome 680 ft (210 m) across, opened 1975
 *   (Wikipedia, "Caesars Superdome"); lidar crown 83.8 m agrees.
 * - NAIP (USGS, public domain): the white roof, the podium's grey roof
 *   terrace, the plaza deck and the garages round it.
 * - Photos (Wikimedia Commons, all EVIDENCE):
 *   p01 "Caesars Superdome New Orleans, LA.jpg", Glimmergloss, CC0, from the
 *     east-south-east, over Champions Square (10 September 2025): the wall profile, measured by pixel
 *     scale against the 227 m lip: foot r ~118, waist r ~108.8 at z ~37,
 *     lip r ~113.5; slots at z ~30; the podium band;
 *   p02 "Caesars Superdome - Home of the New Orleans Saints - 4 Feb 2026.jpg",
 *     ajay_suresh, CC BY 4.0: the current silver-beige panels, the band,
 *     the tapered piers and the glazed concourse at Gate C;
 *   "Louisiana Superdome on Poydras Street, New Orleans 30 Jan 2025 - 02..12",
 *     Infrogmation, CC BY-SA 4.0: the north side;
 *   "Superdome from Claiborne Avenue New Orleans, 16 November 2023 - 1/2/3",
 *     Infrogmation, CC BY-SA 4.0: from the west, slots, colours;
 *   "New Orleans Central Business District 28 Oct 2024 - Superdome",
 *     Infrogmation, CC BY-SA 4.0: colours of the wall and the band;
 *   "New Orleans from the Air September 2019 - Superdome and Arena",
 *     George Bannister, CC BY 2.0: aerial from the south-south-west;
 *   "FEMA - 37399 - The Louisiana Superdome - repaired", Ed Edahl/FEMA,
 *     public domain (2008, before the renovation): aerial from the
 *     north-east, the panel rhythm, podium and deck;
 *   "Caesars Superdome illuminated at night, April 2025", Paul Lowry,
 *     CC BY 2.0: the wall washed in colour LEDs at night.
 * - Look-only: none.
 *
 * Estimated: 48 panels (the real wall has more, narrower ones; 48 keeps
 * them readable), each folded 1.1 m along its centre line; the slot
 * band at z 29.75-31.35, only on two sides: a group of 2 - 4 - 2 real panels
 * on the west-north-west axis (a3, 4 Feb 2025; both cameras solved) and one
 * on the east-south-east axis (p01, 10 Sep 2025). The south-south-west (a2,
 * f2) and north-north-east sides (f1) have none; f1 and f2 are from 2006
 * and 2008, a2 from 2025. This replaces eight even runs all round; the
 * concourse level from the deck (7.9) to 10.6 and the band from there to
 * the 20.2 m parapet (proportions from p02); 48 piers; the colours from p02,
 * p01 and the 2024 photo, pulled to the palette's lightness: cladding
 * champagne-bronze #c0a782 (p01 west and Infrogmation 2025 north; review
 * round 1), the podium band grey-tan concrete #a9a193, darker than the
 * wall, the podium's lower walls and roof terrace #b4ada0, roof white
 * #f1efea.
 * Night: the real wall is washed with vertical bands of colour LEDs.
 * Every other panel is `neon-superdome-led` in the cladding's own colour
 * (identical by day, glowing gold at night); the panels between carry a
 * warm _FLOODLIGHT wash, so the drum reads as vertical lit bands. One
 * colour stands in for the real changing colours. Slots and concourse
 * glazing are `window`.
 * The rim's flat top and inner face are white (a2, a3, NAIP).
 * Left out of the low model: the lettering on the roof and band and the roof
 * medallion (in the detail model); of both: the plaza deck and ramps outside the outline (OSM
 * relation/4597536, a 10 m ring round the podium; lidar says 7.9 m), the
 * garages, the old stepped roof rings (the new white roof reads smooth).
 *
 * Doubts: the wall's profile below the rim is from one photo (p01), not
 * lidar, which can't see under the overhang; slot positions are
 * approximate; the podium band's colour differs between photos (tan in
 * 2023-24, near the cladding's colour in 2026; grey-tan chosen in review).
 *
 * DETAIL MODEL (nola-caesars-superdome.detail.glb, zoom 16 up). The dome is
 * closed and opaque: no bowl is drawn. Cameras for a3, a2 and p01 were solved
 * on the rim circle, the parapet, the podium corners and the slots (mean
 * residual 3.9, 3.8 and 1.3 px), and all positions below read through them.
 * More photos (Commons):
 *   a2, a3 "Air and Marine Operations of the U.S. Customs and Border Protection
 *     for New Orleans, Louisiana security operations in advance of Super Bowl
 *     LIX - February 4, 2025 - 2 / 3.jpg", CBP, public domain: aerials from
 *     the west and the west-north-west (4, 5, 6 and 7 of the series looked at);
 *   f1 "FEMA - 37399 ...", Ed Edahl (2006), north side; f2 "FEMA - 37671 -
 *     Aerial of repaired Super Dome in New Orleans, Louisiana.jpg", Jacinta
 *     Quesada (2008), south side; both public domain;
 *   dhs "DHS Agencies Support Super Bowl LIX Security February 2025 -
 *     109.jpg", DHSgov, public domain, 4 Feb 2025: the night look;
 *   "Caesars Superdome logo.svg", Caesars Entertainment, public domain on
 *     Commons (below the threshold of originality): the letterforms.
 *   "New Orleans Central Business District 28 Oct 2024 - Superdome.jpg" shows
 *     part of the north side behind trees: no name sign can be made out.
 * Measured: 96 flat wall panels, 3.75 degrees each, with a joint on each axis
 * (22.5, 112.5, 202.5, 292.5 degrees); the flare's profile from p01's
 * silhouette (r 108.7 at the waist, 109.4 at z 41.5, 111.1 at 45.9, 112.3 at
 * 48.0), up to 2 m inside the low model's bulge; one short louvre at z 24.6
 * beside each slot group, the same on the south side (a2) and seen on the
 * north side in f1; the band's joints 7.25 m apart, piers under every second
 * joint (p01), wider at the foot (p02).
 * Lettering, all read left to right from outside:
 *  - on the roof, charcoal CAESARS SUPERDOME, r 95.6-102.2 m, about 113 m
 *    long: on the ESE side (p01, 10 Sep 2025; NAIP) and on the WNW side (a2,
 *    4 Feb 2025; NAIP);
 *  - on the crown, the laurel wreath (2 x 14 leaf pairs and an end leaf, stem
 *    to 292.8 degrees) and the head in profile, traced from a2 and a3
 *    projected onto the dome and from NAIP (which shows the head part-painted);
 *  - on the podium band, white letters 2.6 m high, 39 m long: WNW (a3), SSW
 *    (a2) and ESE (p01, 10 Sep 2025; p02, 4 Feb 2026).
 *  No sign is drawn on the NNE side: no photo shows one.
 * The Super Bowl LIX wraps on the band (Feb 2025) are temporary: left out.
 * From NAIP and a3: the gutter's spokes (one per joint), twelve vent housings
 * and twelve light poles round the crown, eight curbs and the larger plant
 * boxes on the terrace.
 * Estimated: all heights of vents, poles, plant boxes and curbs; the depth of
 * the slots (0.4 m), of the concourse recess (3 m) and of the letters; the
 * glazing bars, wider apart than the real ones; the lights on the parapet
 * drawn as one plain box per joint (real ones vary, p02, a3); the piers on
 * the sides p01 and p02 do not show follow the same rhythm.
 * Invented by simplification: the plain wall below the plaza deck, as in the
 * low model; the real one is hidden behind the deck and the garages.
 * Left out: fine horizontal ribbing of the panels, the anchor points on the
 * dome, gate names, the plaza's lamps, totems, stairs and ramps (all outside
 * the outline). The coating of 2021-24 hides the old roof seams: none drawn.
 * Night: the band's signs and the dome's skirt are washed white (dhs).
 */
import { Part, cross, sub, writeGlb, type V3 } from './mesh'
import { PALETTE, finish, FLOODLIGHT } from './palette'

// ---------------------------------------------------------------------------
// Numbers. z above the street (lidar street level = ground_min + 0.6 m).

const DECK = 7.9 // the plaza deck round the podium, lidar
const ENTRY = 10.6 // top of the glazed concourse level under the podium band (photos)
const PODIUM = 19.2 // podium roof, lidar (19.6-20.5 above ground_min)
const PARAPET = 20.2 // podium parapet, estimated
const RIM = 51.0 // top of the flared wall, lidar 51.0-51.2
const GUTTER = 47.2 // roof gutter inside the rim, lidar 46.1-46.9 at r 108
const RIM_IN = 110 // inner edge of the rim's flat top, lidar
const DOME_EDGE = 107.5 // where the dome springs, lidar
const PANELS = 48 // wall panels round the drum (fewer and wider than the real ones)
const FOLD = 1.1 // how far each panel's centre line stands proud of its edges

/** The flared wall's profile, [z, r]: foot on the podium roof, waist, rim. */
const WALL: [number, number][] = [
  [PODIUM, 118.0],
  [20.4, 117.6],
  [22.0, 116.2],
  [24.0, 114.6],
  [26.5, 112.9],
  [29.75, 111.1], // window-slot band from here (a3, p01)...
  [31.35, 110.4], // ...to here
  [33.5, 109.6],
  [36.8, 108.8],
  [40.0, 109.3],
  [43.0, 110.9],
  [45.8, 112.4],
  [48.3, 113.4],
  [50.6, 113.7], // the lip
]
const SLOT_ROW = 5 // WALL[5]..WALL[6]

/** The dome above the street, measured ring by ring in the lidar, [r, z]. */
const DOME: [number, number][] = [
  [DOME_EDGE, 49.6], [104, 52.3], [100, 54.7], [95, 57.8], [90, 60.7], [80, 65.7], [70, 70.1],
  [60, 73.8], [50, 76.9], [40, 79.4], [30, 81.3], [20, 82.7], [10, 83.5], [0, 83.8],
]
const DOME_SEG = 48

/**
 * The podium: OSM way/126815370 (outer of relation/4598860), every other
 * node plus the four corners, in metres from its area centroid (the anchor),
 * counter-clockwise.
 */
const OUTLINE: [number, number][] = [[-61.2, 119.7], [-71.1, 109.0], [-80.4, 97.7], [-89.0, 85.8], [-96.8, 73.5], [-103.8, 60.7], [-109.8, 48.0], [-115.4, 34.0], [-120.1, 19.9], [-123.8, 5.8], [-126.6, -8.5], [-128.5, -23.2], [-129.5, -37.2], [-129.4, -51.1], [-120.1, -60.9], [-109.4, -70.9], [-98.0, -80.3], [-86.1, -88.8], [-73.9, -96.5], [-60.8, -103.8], [-47.9, -109.8], [-34.6, -115.1], [-20.2, -119.9], [-6.1, -123.5], [8.2, -126.3], [22.8, -128.3], [37.3, -129.3], [51.2, -129.5], [61.4, -119.9], [71.1, -109.4], [80.2, -98.2], [88.7, -86.4], [100.0, -68.1], [109.4, -48.9], [115.4, -33.8], [119.8, -20.3], [123.5, -6.2], [126.2, 7.9], [128.2, 23.1], [129.1, 37.4], [129.3, 50.9], [119.9, 61.1], [109.5, 70.9], [98.2, 80.3], [86.3, 89.0], [74.3, 96.7], [61.3, 103.9], [47.9, 110.2], [34.2, 115.6], [19.9, 120.2], [6.1, 123.7], [-8.8, 126.5], [-23.2, 128.2], [-37.2, 129.0], [-51.6, 128.9]]

// ---------------------------------------------------------------------------
// Helpers.

const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const unit = (a: V3): V3 => {
  const l = Math.hypot(...a) || 1
  return [a[0] / l, a[1] / l, a[2] / l]
}
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
const scale = (a: V3, s: number): V3 => [a[0] * s, a[1] * s, a[2] * s]
/** Compass angle t (radians clockwise from north), radius r, height z. */
/** The dome's centre from the anchor: the centre of OSM's inner ring way/25890330. */
const CX = 0.6, CY = 0.7
const polar = (t: number, r: number, z: number): V3 => [CX + Math.sin(t) * r, CY + Math.cos(t) * r, z]
const dirOf = (t: number): V3 => [Math.sin(t), Math.cos(t), 0]
const UP: V3 = [0, 0, 1], DOWN: V3 = [0, 0, -1]

/** A quad wound to face `hint`; per-corner normals make it smooth, else flat. */
function quad(p: Part, P: V3[], hint: V3, ns?: V3[]) {
  const f = cross(sub(P[1], P[0]), sub(P[2], P[0]))
  const g = cross(sub(P[2], P[0]), sub(P[3], P[0]))
  const o = dot(add(f, g), hint) >= 0 ? [0, 1, 2, 3] : [0, 3, 2, 1]
  const n = ns ? o.map((i) => unit(ns[i])) : undefined
  const tri = (a: number, b: number, c: number) => {
    const A = P[o[a]], B = P[o[b]], C = P[o[c]]
    if (Math.hypot(...cross(sub(B, A), sub(C, A))) < 1e-9) return
    p.tri(A, B, C, undefined, undefined, undefined, n && [n[a], n[b], n[c]])
  }
  tri(0, 1, 2)
  tri(0, 2, 3)
}
function tri(p: Part, a: V3, b: V3, c: V3, hint: V3) {
  const f = cross(sub(b, a), sub(c, a))
  if (Math.hypot(...f) < 1e-9) return
  if (dot(f, hint) >= 0) p.tri(a, b, c)
  else p.tri(a, c, b)
}

/**
 * Triangulate the flat ring between two closed loops around the origin
 * (both star-shaped about it) by sweeping round in angle.
 */
function zipper(p: Part, outer: V3[], inner: V3[], hint: V3) {
  const ang = (v: V3) => Math.atan2(v[1], v[0])
  const prep = (loop: V3[]) => {
    let pts = [...loop]
    // make it counter-clockwise from above
    let area = 0
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length]
      area += a[0] * b[1] - b[0] * a[1]
    }
    if (area < 0) pts.reverse()
    let k = 0
    for (let i = 1; i < pts.length; i++) {
      const ai = (ang(pts[i]) + 2 * Math.PI) % (2 * Math.PI), ak = (ang(pts[k]) + 2 * Math.PI) % (2 * Math.PI)
      if (ai < ak) k = i
    }
    pts = [...pts.slice(k), ...pts.slice(0, k)]
    const a0 = (ang(pts[0]) + 2 * Math.PI) % (2 * Math.PI)
    const angles = pts.map((v) => {
      let a = (ang(v) + 2 * Math.PI) % (2 * Math.PI)
      if (a < a0 - 1e-9) a += 2 * Math.PI
      return a
    })
    return { pts: [...pts, pts[0]], angles: [...angles, a0 + 2 * Math.PI] }
  }
  const A = prep(outer), B = prep(inner)
  let i = 0, j = 0
  const na = A.pts.length - 1, nb = B.pts.length - 1
  while (i < na || j < nb) {
    if (j >= nb || (i < na && A.angles[i + 1] <= B.angles[j + 1])) {
      tri(p, A.pts[i], A.pts[i + 1], B.pts[j], hint)
      i++
    } else {
      tri(p, A.pts[i], B.pts[j + 1], B.pts[j], hint)
      j++
    }
  }
}

/** A closed polygon offset inwards by d (convex, counter-clockwise). */
function inset(poly: [number, number][], d: number): [number, number][] {
  const n = poly.length
  return poly.map((p, i) => {
    const a = poly[(i - 1 + n) % n], b = poly[(i + 1) % n]
    const e1 = unit([p[0] - a[0], p[1] - a[1], 0]), e2 = unit([b[0] - p[0], b[1] - p[1], 0])
    // inward normals of a counter-clockwise polygon point left of each edge
    const n1: V3 = [-e1[1], e1[0], 0], n2: V3 = [-e2[1], e2[0], 0]
    const m = unit(add(n1, n2))
    const k = d / Math.max(0.3, dot(m, n1))
    return [p[0] + m[0] * k, p[1] + m[1] * k]
  })
}

// ---------------------------------------------------------------------------
// Parts.

const cladding = new Part() // the flared wall and its lip
const led = new Part() // every other wall panel: the colour LED wash at night, cladding by day
const roofWhite = new Part() // the dome
const band = new Part() // the podium's panelled band and parapet
const concrete = new Part() // the podium below the plaza, piers, ledges, its roof terrace, the gutter
const glazing = new Part() // window slots on the wall, the concourse glazing

// ---------------------------------------------------------------------------
// The flared wall: PANELS panels, each folded slightly along its centre line
// so neighbouring halves catch the light differently and the drum reads as a
// ring of tall vertical panels. Smooth up the profile, creased at each fold.
const COLS = PANELS * 2
const colAngle = (c: number) => (c / COLS) * 2 * Math.PI
/** The fold fades out at the foot and toward the lip, so the rim stays a clean circle. */
const foldAt = (k: number) => FOLD * Math.min(1, k / 2, (WALL.length - 1 - k) / 3 + 0.15)
const colR = (c: number, r: number, k = 1) => (c % 2 ? r + foldAt(k) : r)
const wallPt = (c: number, k: number): V3 => polar(colAngle(c), colR(c, WALL[k][1], k), WALL[k][0])
const wallRing = (k: number) => Array.from({ length: COLS }, (_, c) => wallPt(c, k))

/**
 * Window slots: only on the two long axes, west-north-west (292.5 degrees, a3)
 * and east-south-east (112.5, p01), each a group of 2 - 4 - 2 real panels of
 * 3.75 degrees with two blind panels between. The other two sides have none.
 * `c` is the real panel's number clockwise from north.
 */
const SLOT_AXES = [30, 78] // the joint on each axis: 112.5 and 292.5 degrees
const isSlot = (c: number) => SLOT_AXES.some((a) => { const k = c - a < 0 ? a - c - 1 : c - a; return k < 2 || k === 4 || k === 5 })

for (let c = 0; c < COLS; c++) {
  const c1 = (c + 1) % COLS
  const panel = Math.floor(c / 2)
  for (let k = 0; k < WALL.length - 1; k++) {
    const P = [wallPt(c, k), wallPt(c1, k), wallPt(c1, k + 1), wallPt(c, k + 1)]
    // Normal of this half-panel at each row: horizontal edge x profile tangent.
    const nAt = (kk: number) => {
      const h = sub(wallPt(c1, kk), wallPt(c, kk))
      const lo = Math.max(0, kk - 1), hi = Math.min(WALL.length - 1, kk + 1)
      const v = sub(add(wallPt(c, hi), wallPt(c1, hi)), add(wallPt(c, lo), wallPt(c1, lo)))
      let n = unit(cross(h, v))
      const out = dirOf((colAngle(c) + colAngle(c + 1)) / 2)
      if (dot(n, out) < 0) n = scale(n, -1)
      return n
    }
    const n0 = nAt(k), n1 = nAt(k + 1)
    const target = k === SLOT_ROW && isSlot(c) ? glazing : panel % 2 === 0 ? led : cladding
    const out = dirOf((colAngle(c) + colAngle(c + 1)) / 2)
    quad(target, P, out, [n0, n0, n1, n1])
  }
}

// The lip: a 0.4 m chamfer from the wall's top edge to the rim's flat top,
// the flat top in to the gutter, the gutter, and the step up to the dome.
{
  const top = WALL.length - 1
  const lipTop = (c: number): V3 => polar(colAngle(c), WALL[top][1] - 0.4, RIM)
  for (let c = 0; c < COLS; c++) {
    const c1 = (c + 1) % COLS
    const out = dirOf((colAngle(c) + colAngle(c + 1)) / 2)
    quad(cladding, [wallPt(c, top), wallPt(c1, top), lipTop(c1), lipTop(c)], add(out, UP))
    quad(roofWhite, [lipTop(c), lipTop(c1), polar(colAngle(c1), RIM_IN, RIM), polar(colAngle(c), RIM_IN, RIM)], UP)
    // inner face of the rim, facing the dome
    quad(roofWhite, [polar(colAngle(c), RIM_IN, RIM), polar(colAngle(c1), RIM_IN, RIM), polar(colAngle(c1), RIM_IN, GUTTER), polar(colAngle(c), RIM_IN, GUTTER)], scale(out, -1))
    quad(concrete, [polar(colAngle(c), RIM_IN, GUTTER), polar(colAngle(c1), RIM_IN, GUTTER), polar(colAngle(c1), DOME_EDGE, GUTTER), polar(colAngle(c), DOME_EDGE, GUTTER)], UP)
    quad(concrete, [polar(colAngle(c), DOME_EDGE, GUTTER), polar(colAngle(c1), DOME_EDGE, GUTTER), polar(colAngle(c1), DOME_EDGE, DOME[0][1]), polar(colAngle(c), DOME_EDGE, DOME[0][1])], out)
  }
}

// ---------------------------------------------------------------------------
// The dome: a smooth shell through the measured rings. Its outer ring has the
// wall's 96 points so it closes on the gutter step; the rest has 48.
{
  const zR = (r: number) => {
    for (let i = 0; i < DOME.length - 1; i++) {
      const [r0, z0] = DOME[i], [r1, z1] = DOME[i + 1]
      if (r <= r0 && r >= r1) return z0 + ((z1 - z0) * (r - r0)) / (r1 - r0)
    }
    return DOME[DOME.length - 1][1]
  }
  const slope = (r: number) => (zR(Math.max(0, r - 1.5)) - zR(Math.min(DOME_EDGE, r + 1.5))) / (Math.min(DOME_EDGE, r + 1.5) - Math.max(0, r - 1.5))
  const nrm = (t: number, r: number): V3 => {
    const s = slope(r) // drop per metre outward
    return unit([Math.sin(t) * s, Math.cos(t) * s, 1])
  }
  const ang = (i: number, n: number) => (i / n) * 2 * Math.PI
  // Outer band: 96-point ring at the edge to the 48-point ring at r = 104.
  const r0 = DOME[0][0], r1 = DOME[1][0]
  for (let j = 0; j < DOME_SEG; j++) {
    const ta = ang(j, DOME_SEG), tb = ang(j + 1, DOME_SEG), tm = ang(2 * j + 1, COLS)
    const o0 = polar(ta, r0, zR(r0)), om = polar(tm, r0, zR(r0)), o1 = polar(tb, r0, zR(r0))
    const i0 = polar(ta, r1, zR(r1)), i1 = polar(tb, r1, zR(r1))
    const no0 = nrm(ta, r0), nom = nrm(tm, r0), no1 = nrm(tb, r0), ni0 = nrm(ta, r1), ni1 = nrm(tb, r1)
    roofWhite.tri(o0, om, i0, undefined, undefined, undefined, [no0, nom, ni0])
    roofWhite.tri(om, i1, i0, undefined, undefined, undefined, [nom, ni1, ni0])
    roofWhite.tri(om, o1, i1, undefined, undefined, undefined, [nom, no1, ni1])
  }
  for (let k = 1; k < DOME.length - 1; k++) {
    const ra = DOME[k][0], rb = DOME[k + 1][0]
    for (let j = 0; j < DOME_SEG; j++) {
      const ta = ang(j, DOME_SEG), tb = ang(j + 1, DOME_SEG)
      if (rb === 0) {
        roofWhite.tri(polar(ta, ra, zR(ra)), polar(tb, ra, zR(ra)), [CX, CY, zR(0)], undefined, undefined, undefined, [nrm(ta, ra), nrm(tb, ra), UP])
        continue
      }
      quad(roofWhite, [polar(ta, ra, zR(ra)), polar(tb, ra, zR(ra)), polar(tb, rb, zR(rb)), polar(ta, rb, zR(rb))], UP,
        [nrm(ta, ra), nrm(tb, ra), nrm(tb, rb), nrm(ta, rb)])
    }
  }
}

// ---------------------------------------------------------------------------
// The podium, on the OSM outline: concrete from the street to the plaza deck,
// the glazed concourse level set back behind tapered piers, the panelled band
// above it, a low parapet and the flat roof terrace in to the wall's foot.
{
  const SET = 1.5 // concourse glazing set back
  const outer = OUTLINE
  const recess = inset(OUTLINE, SET)
  const par = inset(OUTLINE, 0.6)
  const n = outer.length
  const at = (p: [number, number], z: number): V3 => [p[0], p[1], z]
  const outN = (i: number): V3 => {
    const a = outer[i], b = outer[(i + 1) % n]
    return unit([b[1] - a[1], -(b[0] - a[0]), 0])
  }
  // Split each edge into pieces no longer than 5 m near the ground, so the
  // map's terrain drape follows them.
  for (let i = 0; i < n; i++) {
    const i1 = (i + 1) % n, o = outN(i)
    const a = outer[i], b = outer[i1]
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), m = Math.max(1, Math.ceil(L / 5))
    for (let s = 0; s < m; s++) {
      const p = (u: number): [number, number] => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]
      quad(concrete, [at(p(s / m), 0), at(p((s + 1) / m), 0), at(p((s + 1) / m), DECK), at(p(s / m), DECK)], o)
    }
    // ledge at deck level
    quad(concrete, [at(a, DECK), at(b, DECK), at(recess[i1], DECK), at(recess[i], DECK)], UP)
    // concourse glazing
    quad(glazing, [at(recess[i], DECK), at(recess[i1], DECK), at(recess[i1], ENTRY), at(recess[i], ENTRY)], o)
    // soffit under the band
    quad(band, [at(recess[i], ENTRY), at(recess[i1], ENTRY), at(b, ENTRY), at(a, ENTRY)], DOWN)
    // the band and the parapet's outer face, with a small chamfer on top
    quad(band, [at(a, ENTRY), at(b, ENTRY), at(b, PARAPET - 0.3), at(a, PARAPET - 0.3)], o)
    const ca = inset(OUTLINE, 0.3)
    quad(band, [at(a, PARAPET - 0.3), at(b, PARAPET - 0.3), at(ca[i1], PARAPET), at(ca[i], PARAPET)], add(o, UP))
    quad(band, [at(ca[i], PARAPET), at(ca[i1], PARAPET), at(par[i1], PARAPET), at(par[i], PARAPET)], UP)
    quad(band, [at(par[i], PARAPET), at(par[i1], PARAPET), at(par[i1], PODIUM), at(par[i], PODIUM)], scale(o, -1))
  }
  // Tapered piers in the concourse level, every ~17 m along the outline.
  {
    const len: number[] = [0]
    for (let i = 0; i < n; i++) {
      const a = outer[i], b = outer[(i + 1) % n]
      len.push(len[i] + Math.hypot(b[0] - a[0], b[1] - a[1]))
    }
    const total = len[n], count = 48
    for (let k = 0; k < count; k++) {
      const s = ((k + 0.5) / count) * total
      let i = 0
      while (len[i + 1] < s) i++
      const a = outer[i], b = outer[(i + 1) % n], u = (s - len[i]) / (len[i + 1] - len[i])
      const e = unit([b[0] - a[0], b[1] - a[1], 0]), o = outN(i), inw = scale(o, -1)
      const c: V3 = [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, 0]
      const P = (w: number, d: number, z: number): V3 => add(add(add(c, scale(e, w)), scale(inw, d)), [0, 0, z])
      const wb = 0.7, wt = 1.4, d = SET + 0.1
      quad(concrete, [P(-wb, 0, DECK), P(wb, 0, DECK), P(wt, 0, ENTRY), P(-wt, 0, ENTRY)], o)
      quad(concrete, [P(wb, 0, DECK), P(wb, d, DECK), P(wt, d, ENTRY), P(wt, 0, ENTRY)], e)
      quad(concrete, [P(-wb, d, DECK), P(-wb, 0, DECK), P(-wt, 0, ENTRY), P(-wt, d, ENTRY)], scale(e, -1))
    }
  }
  // The roof terrace, from the parapet's inner face to the wall's foot.
  {
    let m = Infinity
    for (let i = 0; i < n; i++) {
      const a = par[i], b = par[(i + 1) % n], ab = [b[0] - a[0], b[1] - a[1]]
      const u = Math.max(0, Math.min(1, ((CX - a[0]) * ab[0] + (CY - a[1]) * ab[1]) / (ab[0] ** 2 + ab[1] ** 2)))
      m = Math.min(m, Math.hypot(a[0] + ab[0] * u - CX, a[1] + ab[1] * u - CY))
    }
    console.log(`podium parapet clearance from the wall's foot: ${(m - WALL[0][1]).toFixed(2)} m`)
  }
  zipper(concrete, par.map((p) => at(p, PODIUM)), wallRing(0), UP)
}

// ---------------------------------------------------------------------------

/** Night: the cladding is washed with colour LEDs; brightest on the waist. */
const wallLight = (p: V3, nv: V3) => {
  const side = Math.hypot(nv[0], nv[1])
  if (p[2] < PODIUM - 0.1 || p[2] > RIM + 0.1) return 0
  return Math.min(1, side * 1.15) * (0.75 + 0.25 * Math.sin(Math.PI * Math.min(1, Math.max(0, (p[2] - PODIUM) / (RIM - PODIUM)))))
}

/** Champagne-bronze, pulled to the palette's lightness (p01, Infrogmation 2025). */
const CLAD = 0xc0a782

// ---------------------------------------------------------------------------
// The detail model (zoom 16 up): the same drum, dome and podium one step finer.

/** The name's 16 letters as closed contours [x, y], y down, cap height 0-38, from the operator's own logo (public domain, see the header). */
const NAME: [number, number][][][] = [
  [[[24.9,31.7],[12.2,19.0],[24.8,6.4],[18.7,0.3],[0.0,19.1],[6.1,25.1],[18.8,37.8]]],
  [[[63.0,37.6],[71.3,34.3],[59.1,2.7],[50.1,2.7],[37.9,34.3],[46.4,37.6],[48.6,31.7],[60.7,31.7]],[[51.4,24.5],[54.6,16.1],[57.9,24.5]]],
  [[[104.2,31.7],[94.9,22.4],[103.6,22.4],[103.6,15.6],[94.9,15.6],[104.2,6.4],[98.1,0.3],[79.4,19.1],[85.4,25.1],[98.2,37.8]]],
  [[[130.9,12.1],[136.8,6.2],[130.6,0.0],[118.2,12.4],[129.9,24.0],[122.2,31.7],[128.5,38.0],[142.6,23.8]]],
  [[[176.8,37.6],[185.1,34.3],[172.9,2.7],[163.9,2.7],[151.7,34.3],[160.2,37.6],[162.5,31.7],[174.5,31.7]],[[165.2,24.5],[168.4,16.1],[171.7,24.5]]],
  [[[222.5,31.3],[215.2,37.7],[206.6,28.6],[206.6,34.1],[197.6,37.7],[197.6,2.7],[211.3,2.7],[220.9,11.7],[220.9,18.8],[215.8,23.9]],[[206.7,20.2],[211.9,15.5],[206.7,10.8]]],
  [[[247.4,12.0],[253.3,6.2],[247.2,0.0],[234.8,12.4],[246.4,24.0],[238.7,31.7],[245.1,38.0],[259.2,23.8]]],
  [[[272.7,32.4],[272.7,27.5],[276.7,28.8],[281.2,29.3],[285.2,28.3],[286.4,25.6],[285.5,23.2],[282.4,21.9],[279.9,21.2],[274.7,18.6],[272.8,12.6],[275.3,6.3],[283.1,3.9],[288.0,4.4],[291.1,5.5],[291.1,10.3],[287.8,9.3],[283.5,8.9],[280.1,9.7],[279.0,12.1],[279.8,14.3],[282.7,15.6],[285.2,16.3],[290.8,19.0],[292.8,25.0],[290.1,31.8],[281.9,34.2],[276.6,33.7]]],
  [[[302.8,23.4],[302.8,4.4],[309.3,4.4],[309.3,23.1],[310.7,28.0],[315.0,29.4],[319.2,28.0],[320.5,23.0],[320.5,4.4],[326.4,4.4],[326.4,23.3],[323.5,31.5],[314.8,34.3],[305.9,31.5]]],
  [[[337.8,4.4],[348.8,4.4],[357.0,6.8],[359.7,13.6],[356.9,20.8],[349.1,23.3],[344.3,23.3],[344.3,33.7],[337.8,33.7]],[[348.0,18.8],[351.8,17.6],[353.0,14.0],[351.8,10.2],[348.2,9.1],[344.3,9.1],[344.3,18.8]]],
  [[[369.1,4.4],[388.2,4.4],[388.2,9.2],[375.5,9.2],[375.5,16.3],[385.4,16.3],[385.4,21.1],[375.5,21.1],[375.5,28.9],[388.5,28.9],[388.5,33.7],[369.1,33.7]]],
  [[[399.7,4.4],[410.6,4.4],[418.5,6.6],[421.2,13.2],[419.8,18.0],[416.0,20.7],[423.0,33.7],[416.1,33.7],[410.1,22.3],[406.2,22.3],[406.2,33.7],[399.7,33.7]],[[409.8,18.2],[413.5,17.0],[414.6,13.5],[413.5,10.1],[409.7,9.1],[406.1,9.1],[406.1,18.2]]],
  [[[432.5,4.4],[442.8,4.4],[453.3,7.7],[457.1,18.3],[457.1,19.3],[453.4,30.1],[442.8,33.7],[432.5,33.7]],[[442.8,28.9],[448.4,26.8],[450.2,19.7],[450.2,18.2],[448.2,11.1],[442.5,9.2],[439.0,9.2],[439.0,28.9]]],
  [[[464.8,19.6],[464.8,18.6],[468.8,7.6],[478.7,3.9],[488.4,7.5],[492.2,18.5],[492.2,19.5],[488.2,30.5],[478.4,34.2],[468.7,30.6]],[[485.4,20.1],[485.4,18.6],[483.8,11.3],[478.4,8.8],[473.4,11.2],[471.7,18.1],[471.7,19.5],[473.3,26.9],[478.6,29.4],[483.7,26.9]]],
  [[[500.7,4.4],[509.6,4.4],[516.0,24.7],[522.5,4.4],[531.3,4.4],[531.3,33.7],[524.9,33.7],[524.9,12.2],[518.0,33.7],[513.1,33.7],[506.4,12.2],[506.2,33.7],[500.7,33.7]]],
  [[[541.9,4.4],[561.0,4.4],[561.0,9.2],[548.3,9.2],[548.3,16.3],[558.1,16.3],[558.1,21.1],[548.3,21.1],[548.3,28.9],[561.3,28.9],[561.3,33.7],[541.9,33.7]]],
]

/** Where each letter stands on the roof: left and right edge in metres along the arc r = 96 from the axis, reading direction (p01, a2, NAIP). */
const ROOF_X: [number, number][] = [[25, 108], [155, 260], [295, 375], [428, 507], [540, 650], [690, 770], [812, 885], [932, 1002], [1037, 1120], [1155, 1233], [1268, 1333], [1372, 1447], [1485, 1570], [1598, 1690], [1720, 1828], [1868, 1937]]
  .map(([a, b]) => [((a - 981) * 0.985 - 25) * 0.06, ((b - 981) * 0.985 - 25) * 0.06])

/** The medallion's head, west to east, metres from the crown (a2 and a3 projected onto the dome): neck, chin, nose, brow, then back along the white laurel. */
const HEAD: [number, number][][] = [
  [[370, 405], [395, 417], [445, 430], [470, 425], [495, 385], [530, 402], [575, 407], [585, 385], [640, 440], [700, 490], [735, 520], [745, 545], [700, 552], [712, 562], [655, 565], [668, 578], [610, 582], [622, 595], [565, 598], [575, 612], [520, 612], [528, 624], [480, 625], [470, 598], [440, 592], [435, 580], [395, 575], [345, 578], [362, 510], [364, 450]],
  [[480, 660], [520, 680], [560, 695], [600, 700], [650, 690], [700, 650], [728, 605], [735, 566], [690, 585], [698, 598], [650, 602], [655, 616], [605, 622], [612, 635], [565, 636], [570, 650], [525, 648], [500, 652]],
].map((p) => p.map(([x, y]) => [(x - 507) * 0.064, (515 - y) * 0.064] as [number, number]))

function buildDetail() {
  const clad = new Part(), glow = new Part(), white = new Part(), stone = new Part(), dark = new Part(), glass = new Part(), lamp = new Part()
  const N = 96
  const at2 = (p: [number, number], z: number): V3 => [p[0], p[1], z]

  /** A solid box standing on z0: centre, half sizes along e (horizontal) and across, bottom left open. */
  const box = (p: Part, c: [number, number], e: V3, a: number, b: number, z0: number, z1: number, slope = 0) => {
    const f: V3 = [-e[1], e[0], 0]
    const P = (s: number, t: number, z: number): V3 => [c[0] + e[0] * a * s + f[0] * b * t, c[1] + e[1] * a * s + f[1] * b * t, z]
    const zt = (t: number) => z1 + slope * t
    quad(p, [P(-1, -1, zt(-1)), P(1, -1, zt(-1)), P(1, 1, zt(1)), P(-1, 1, zt(1))], UP)
    quad(p, [P(-1, -1, z0), P(1, -1, z0), P(1, -1, zt(-1)), P(-1, -1, zt(-1))], scale(f, -1))
    quad(p, [P(-1, 1, z0), P(1, 1, z0), P(1, 1, zt(1)), P(-1, 1, zt(1))], f)
    quad(p, [P(1, -1, z0), P(1, 1, z0), P(1, 1, zt(1)), P(1, -1, zt(-1))], e)
    quad(p, [P(-1, -1, z0), P(-1, 1, z0), P(-1, 1, zt(1)), P(-1, -1, zt(-1))], scale(e, -1))
  }

  /**
   * A flat shape (even-odd contours) laid on a surface as a raised block: cut
   * into strips no taller than dy and no wider than dx so it follows a curved
   * surface, with side walls down to `depth` below it. `map` gives the surface
   * point and its outward normal.
   */
  const relief = (p: Part, contours: [number, number][][], map: (x: number, y: number) => [V3, V3], h: number, depth: number, dx: number, dy: number) => {
    const edges = contours.flatMap((c) => c.map((a, i) => [a, c[(i + 1) % c.length]] as [[number, number], [number, number]]))
    const vy = [...new Set(contours.flat().map((q) => +q[1].toFixed(3)))].sort((a, b) => a - b)
    const ys: number[] = []
    for (let i = 0; i + 1 < vy.length; i++) {
      const m = Math.max(1, Math.ceil((vy[i + 1] - vy[i]) / dy))
      for (let k = 0; k < m; k++) ys.push(vy[i] + ((vy[i + 1] - vy[i]) * k) / m)
    }
    ys.push(vy[vy.length - 1])
    const pt = (x: number, y: number, d: number): V3 => { const [q, n] = map(x, y); return add(q, scale(n, d)) }
    const side = (x0: number, y0: number, x1: number, y1: number, ox: number, oy: number) => {
      const a = pt(x0, y0, h), b = pt(x1, y1, h), c = pt(x1, y1, -depth), d = pt(x0, y0, -depth)
      quad(p, [a, b, c, d], sub(pt((x0 + x1) / 2 + ox * 0.01, (y0 + y1) / 2 + oy * 0.01, 0), pt((x0 + x1) / 2, (y0 + y1) / 2, 0)))
    }
    for (let i = 0; i + 1 < ys.length; i++) {
      const y0 = ys[i], y1 = ys[i + 1], ym = (y0 + y1) / 2
      if (y1 - y0 < 1e-3) continue
      const cr = edges.filter(([a, b]) => (a[1] > ym) !== (b[1] > ym)).map(([a, b]) => {
        const f = (y: number) => a[0] + ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1])
        return [f(y0), f(y1), f(ym)]
      }).sort((a, b) => a[2] - b[2])
      for (let k = 0; k + 1 < cr.length; k += 2) {
        const [l0, l1] = cr[k], [r0, r1] = cr[k + 1], m = Math.max(1, Math.ceil(Math.max(r0 - l0, r1 - l1) / dx))
        for (let j = 0; j < m; j++) {
          const u = j / m, v = (j + 1) / m, X = (a: number, b: number, t: number) => a + (b - a) * t
          const C: [number, number][] = [[X(l0, r0, u), y0], [X(l0, r0, v), y0], [X(l1, r1, v), y1], [X(l1, r1, u), y1]]
          quad(p, C.map(([x, y]) => pt(x, y, h)), map((l0 + r0) / 2, ym)[1], C.map(([x, y]) => map(x, y)[1]))
        }
        side(l0, y0, l1, y1, -1, 0)
        side(r0, y0, r1, y1, 1, 0)
      }
    }
    const inside = (x: number, y: number) => edges.filter(([a, b]) => (a[1] > y) !== (b[1] > y) && x < a[0] + ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1])).length % 2 === 1
    for (const [a, b] of edges) if (Math.abs(a[1] - b[1]) < 2e-3) side(a[0], a[1], b[0], b[1], 0, inside((a[0] + b[0]) / 2, a[1] + 0.01) ? -1 : 1)
  }

  // --- The flared wall: the 96 real flat panels, each between two joints, on
  // the measured profile (p01's silhouette, camera solved): foot, waist and lip
  // are the low model's.
  const W: [number, number][] = [
    [PODIUM, 118.0], [20.4, 117.2], [22.0, 115.9], [24.4, 114.2], [26.5, 112.8], [29.75, 111.1], [31.35, 110.2],
    [33.5, 109.3], [36.8, 108.7], [39.5, 108.95], [42.5, 109.85], [45.8, 111.1], [48.3, 112.35], [50.6, 113.6],
  ]
  const top = W.length - 1
  const jt = (c: number) => (c / N) * 2 * Math.PI
  const wp = (c: number, k: number, d = 0): V3 => polar(jt(c), W[k][1] + d, W[k][0])
  const ring = (k: number) => Array.from({ length: N }, (_, c) => wp(c, k))
  const tan = (c: number): V3 => [Math.cos(jt(c)), -Math.sin(jt(c)), 0]
  for (let c = 0; c < N; c++) {
    const out = dirOf(jt(c + 0.5)), skin = Math.floor(c / 2) % 2 === 0 ? glow : clad
    const nAt = (k: number) => {
      const lo = Math.max(0, k - 1), hi = Math.min(top, k + 1), dz = W[hi][0] - W[lo][0], dr = W[hi][1] - W[lo][1]
      return unit(add(scale(out, dz), [0, 0, -dr]))
    }
    for (let k = 0; k < top; k++) {
      const P = [wp(c, k), wp(c + 1, k), wp(c + 1, k + 1), wp(c, k + 1)]
      if (k === SLOT_ROW && isSlot(c)) {
        // a louvred slot set 0.4 m into the wall
        const Q = [wp(c, k, -0.4), wp(c + 1, k, -0.4), wp(c + 1, k + 1, -0.4), wp(c, k + 1, -0.4)]
        quad(glass, Q, out)
        quad(clad, [P[0], P[1], Q[1], Q[0]], UP)
        quad(clad, [P[3], P[2], Q[2], Q[3]], DOWN)
        quad(clad, [P[0], P[3], Q[3], Q[0]], tan(c))
        quad(clad, [P[1], P[2], Q[2], Q[1]], scale(tan(c + 1), -1))
        continue
      }
      quad(skin, P, out, [nAt(k), nAt(k), nAt(k + 1), nAt(k + 1)])
    }
    // the joint at c: a slim cover strip up the whole wall
    const e = tan(c), b = 0.16
    const nJ = (k: number) => { const lo = Math.max(0, k - 1), hi = Math.min(top, k + 1); return unit(add(scale(dirOf(jt(c)), W[hi][0] - W[lo][0]), [0, 0, W[lo][1] - W[hi][1]])) }
    const foot = (k: number, s: number): V3 => { const a = wp(c, k), q = wp(c + s, k), l = Math.hypot(...sub(q, a)); return add(a, scale(sub(q, a), b / l)) }
    const apex = (k: number) => add(wp(c, k), scale(nJ(k), 0.12))
    for (let k = 0; k < top; k++) {
      quad(stone, [foot(k, -1), apex(k), apex(k + 1), foot(k + 1, -1)], add(dirOf(jt(c)), scale(e, -0.6)), [nJ(k), nJ(k), nJ(k + 1), nJ(k + 1)])
      quad(stone, [apex(k), foot(k, 1), foot(k + 1, 1), apex(k + 1)], add(dirOf(jt(c)), scale(e, 0.6)), [nJ(k), nJ(k), nJ(k + 1), nJ(k + 1)])
    }
    tri(stone, foot(top, -1), apex(top), foot(top, 1), UP)
    // one short louvre each side of every axis (a3, a2, p01, f1)
    const axis = [6, 30, 54, 78].some((a) => c === a + 6 || c === a - 7)
    if (axis) {
      const z0 = 24.4, z1 = 24.8, r = (z: number) => 114.2 - ((z - 24.4) / 2.1) * 1.4
      const L = (t: number, z: number, d: number): V3 => { const A = polar(jt(c), r(z) + d, z), B = polar(jt(c + 1), r(z) + d, z); return add(scale(A, 1 - t), scale(B, t)) }
      const F = [L(0.04, z0, 0.1), L(0.96, z0, 0.1), L(0.96, z1, 0.1), L(0.04, z1, 0.1)], B = [L(0.04, z0, -0.05), L(0.96, z0, -0.05), L(0.96, z1, -0.05), L(0.04, z1, -0.05)]
      quad(dark, F, out)
      quad(dark, [F[3], F[2], B[2], B[3]], UP)
      quad(dark, [F[0], F[1], B[1], B[0]], DOWN)
      quad(dark, [F[0], F[3], B[3], B[0]], scale(tan(c), -1))
      quad(dark, [F[1], F[2], B[2], B[1]], tan(c))
    }
    // the lip, the rim's white top and inner face, the gutter and its spokes
    const lt = (i: number) => polar(jt(i), W[top][1] - 0.4, RIM)
    quad(white, [wp(c, top), wp(c + 1, top), lt(c + 1), lt(c)], add(out, UP))
    quad(white, [lt(c), lt(c + 1), polar(jt(c + 1), RIM_IN, RIM), polar(jt(c), RIM_IN, RIM)], UP)
    quad(white, [polar(jt(c), RIM_IN, RIM), polar(jt(c + 1), RIM_IN, RIM), polar(jt(c + 1), RIM_IN, GUTTER), polar(jt(c), RIM_IN, GUTTER)], scale(out, -1))
    quad(stone, [polar(jt(c), RIM_IN, GUTTER), polar(jt(c + 1), RIM_IN, GUTTER), polar(jt(c + 1), DOME_EDGE, GUTTER), polar(jt(c), DOME_EDGE, GUTTER)], UP)
    quad(stone, [polar(jt(c), DOME_EDGE, GUTTER), polar(jt(c + 1), DOME_EDGE, GUTTER), polar(jt(c + 1), DOME_EDGE, DOME[0][1]), polar(jt(c), DOME_EDGE, DOME[0][1])], out)
    const sp = (s: number, r: number, z: number) => add(polar(jt(c), r, z), scale(e, s * 0.2))
    quad(white, [sp(-1, RIM_IN + 0.1, 49.3), sp(1, RIM_IN + 0.1, 49.3), sp(1, DOME_EDGE - 0.1, 49.3), sp(-1, DOME_EDGE - 0.1, 49.3)], UP)
    for (const s of [-1, 1]) quad(white, [sp(s, RIM_IN + 0.1, GUTTER), sp(s, DOME_EDGE - 0.1, GUTTER), sp(s, DOME_EDGE - 0.1, 49.3), sp(s, RIM_IN + 0.1, 49.3)], scale(e, s))
  }

  // --- The dome: the measured rings with 96 points each, smooth.
  const zR = (r: number) => {
    for (let i = 0; i < DOME.length - 1; i++) if (r >= DOME[i + 1][0]) return DOME[i][1] + ((DOME[i + 1][1] - DOME[i][1]) * (DOME[i][0] - r)) / (DOME[i][0] - DOME[i + 1][0])
    return DOME[DOME.length - 1][1]
  }
  const nR = (t: number, r: number): V3 => {
    const a = Math.max(0, r - 2.5), b = Math.min(DOME_EDGE, r + 2.5), s = (zR(a) - zR(b)) / (b - a)
    return unit([Math.sin(t) * s, Math.cos(t) * s, 1])
  }
  for (let k = 0; k < DOME.length - 1; k++) for (let j = 0; j < N; j++) {
    const [ra] = DOME[k], [rb] = DOME[k + 1], a = jt(j), b = jt(j + 1)
    if (rb === 0) white.tri(polar(a, ra, zR(ra)), polar(b, ra, zR(ra)), [CX, CY, zR(0)], undefined, undefined, undefined, [nR(a, ra), nR(b, ra), UP])
    else quad(white, [polar(a, ra, zR(ra)), polar(b, ra, zR(ra)), polar(b, rb, zR(rb)), polar(a, rb, zR(rb))], UP, [nR(a, ra), nR(b, ra), nR(b, rb), nR(a, rb)])
  }

  // CAESARS SUPERDOME on the roof, read from outside, on the two long axes.
  for (const axis of [112.5, 292.5]) NAME.forEach((letter, i) => {
    const xs = letter.flat().map((q) => q[0]), x0 = Math.min(...xs), x1 = Math.max(...xs), [a, b] = ROOF_X[i]
    const poly = letter.map((c) => c.map(([x, y]) => [a + ((x - x0) / (x1 - x0)) * (b - a), 95.6 + y * 0.174] as [number, number]))
    relief(dark, poly, (l, r) => { const t = (axis * Math.PI) / 180 - l / 96; return [polar(t, r, zR(r)), nR(t, r)] }, 0.14, 0.08, 3, 2.2)
  })

  // The medallion on the crown: a laurel wreath of two branches of 14 leaf
  // pairs and an end leaf, its stem to the west-north-west, and the head.
  const onDome = (x: number, y: number): [V3, V3] => { const t = Math.atan2(x, y), r = Math.hypot(x, y); return [polar(t, r, zR(r)), nR(t, r)] }
  const STEM = 292.8, leaf = (s: number, f: number, r: number): [number, number] => { const t = ((STEM + s * f) * Math.PI) / 180; return [Math.sin(t) * r, Math.cos(t) * r] }
  for (const s of [-1, 1]) {
    for (let k = 0; k < 14; k++) {
      const f = 2.4 + 11.2 * k, g = k < 10 ? 1 : 1 - (k - 9) * 0.09, m = 22.9
      const P = (df: number, dr: number) => leaf(s, f + df * g, m + dr * g)
      relief(dark, [[P(0, 0), P(1.6, 1.5), P(5, 2.7), P(10, 3.1), P(16.5, 3.3), P(13.2, 2.3), P(10.5, 1.1), P(7.2, 0), P(9.4, -1.4), P(11.4, -2.6), P(14, -3.6), P(9, -3.3), P(4.6, -2.6), P(1.6, -1.4)]], onDome, 0.14, 0.05, 2.5, 2)
    }
    relief(dark, [[leaf(s, 158.5, 22.4), leaf(s, 162, 23.4), leaf(s, 166.5, 23.7), leaf(s, 163, 22.3)]], onDome, 0.14, 0.05, 2.5, 2)
  }
  relief(dark, [HEAD[0]], onDome, 0.14, 0.05, 2.5, 1.5)
  relief(dark, [HEAD[1]], onDome, 0.14, 0.05, 2.5, 1.5)
  // Twelve vent housings and twelve light poles round the crown (NAIP, a3).
  for (let k = 0; k < 12; k++) {
    const a = ((8.5 + 30 * k) * Math.PI) / 180, c = polar(a, 15.2, 0)
    box(white, [c[0], c[1]], dirOf(a), 2.1, 1.7, 82.4, 84.4)
    const b = a + Math.PI / 12, d = polar(b, 16.9, 0)
    box(dark, [d[0], d[1]], dirOf(b), 0.12, 0.12, 82.4, 85.0)
    box(dark, [d[0], d[1]], [Math.cos(b), -Math.sin(b), 0], 0.55, 0.15, 84.7, 85.05)
    lamp.lens([d[0] - Math.cos(b) * 0.55, d[1] + Math.sin(b) * 0.55, 84.7], [d[0] + Math.cos(b) * 0.55, d[1] - Math.sin(b) * 0.55, 84.7], 0.3, DOWN, 0)
  }

  // --- The podium.
  const n = OUTLINE.length, SET = 3, rec = inset(OUTLINE, SET), par = inset(OUTLINE, 0.6), cap = inset(OUTLINE, 0.25)
  const outN = (i: number): V3 => { const a = OUTLINE[i], b = OUTLINE[(i + 1) % n]; return unit([b[1] - a[1], a[0] - b[0], 0]) }
  const len = [0]
  for (let i = 0; i < n; i++) len.push(len[i] + Math.hypot(OUTLINE[(i + 1) % n][0] - OUTLINE[i][0], OUTLINE[(i + 1) % n][1] - OUTLINE[i][1]))
  const total = len[n]
  /** The point s metres along the outline, `d` metres outside it, with the wall's direction and outward normal. */
  const along = (s: number) => {
    s = ((s % total) + total) % total
    let i = 0
    while (i < n - 1 && len[i + 1] <= s) i++
    const a = OUTLINE[i], b = OUTLINE[(i + 1) % n], e = unit([b[0] - a[0], b[1] - a[1], 0]), u = s - len[i]
    return { p: [a[0] + e[0] * u, a[1] + e[1] * u] as [number, number], e, o: outN(i) }
  }
  const BASE = 10.05 // head of the glazing; a dark header above it carries the gate names (p02)
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, o = outN(i), a = OUTLINE[i], b = OUTLINE[j], m = Math.max(1, Math.ceil((len[i + 1] - len[i]) / 5))
    for (let s = 0; s < m; s++) {
      const p = (u: number): [number, number] => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]
      quad(stone, [at2(p(s / m), 0), at2(p((s + 1) / m), 0), at2(p((s + 1) / m), DECK), at2(p(s / m), DECK)], o)
      tri(stone, at2(p(s / m), DECK), at2(p((s + 1) / m), DECK), at2(rec[i], DECK), UP)
    }
    tri(stone, at2(b, DECK), at2(rec[j], DECK), at2(rec[i], DECK), UP)
    quad(glass, [at2(rec[i], DECK), at2(rec[j], DECK), at2(rec[j], BASE), at2(rec[i], BASE)], o)
    quad(dark, [at2(rec[i], BASE), at2(rec[j], BASE), at2(rec[j], ENTRY), at2(rec[i], ENTRY)], o)
    quad(stone, [at2(rec[i], ENTRY), at2(rec[j], ENTRY), at2(b, ENTRY), at2(a, ENTRY)], DOWN)
    quad(stone, [at2(a, ENTRY), at2(b, ENTRY), at2(b, PARAPET - 0.25), at2(a, PARAPET - 0.25)], o)
    quad(white, [at2(a, PARAPET - 0.25), at2(b, PARAPET - 0.25), at2(cap[j], PARAPET), at2(cap[i], PARAPET)], add(o, UP))
    quad(white, [at2(cap[i], PARAPET), at2(cap[j], PARAPET), at2(par[j], PARAPET), at2(par[i], PARAPET)], UP)
    quad(white, [at2(par[i], PARAPET), at2(par[j], PARAPET), at2(par[j], PODIUM), at2(par[i], PODIUM)], scale(o, -1))
    // door and window frames in the concourse glazing, one about every 2.4 m, sparser than the real 1.2 m
    const g0 = rec[i], g1 = rec[j], gl = Math.hypot(g1[0] - g0[0], g1[1] - g0[1]), e = unit([g1[0] - g0[0], g1[1] - g0[1], 0]), q = Math.round(gl / 2.4)
    for (let s = 0; s < q; s++) {
      const u = ((s + 0.5) / q) * gl, F = (w: number, d: number, z: number): V3 => [g0[0] + e[0] * (u + w) + o[0] * d, g0[1] + e[1] * (u + w) + o[1] * d, z]
      quad(dark, [F(-0.09, 0, DECK), F(0, 0.12, DECK), F(0, 0.12, BASE), F(-0.09, 0, BASE)], sub(o, e))
      quad(dark, [F(0, 0.12, DECK), F(0.09, 0, DECK), F(0.09, 0, BASE), F(0, 0.12, BASE)], add(o, e))
    }
  }
  zipper(stone, par.map((p) => at2(p, PODIUM)), ring(0), UP)

  // The band's panel joints, 7.25 m apart from the middle of each side (p01,
  // a3), the lights on the parapet, and the tapered piers under every second.
  const SIDES: [number, number, number][] = [[697.97, 594.6, 798.2], [496.29, 391.9, 594.6], [292.67, 188.9, 391.9], [88.55, -13.33, 188.9]] // middle, from, to
  for (const [mid, from, to] of SIDES) for (let k = -14; k <= 14; k++) {
    const s = mid + k * 7.25
    if (s < from + 1.5 || s > to - 1.5) continue
    const { p, e, o } = along(s)
    const P = (w: number, d: number, z: number): V3 => [p[0] + e[0] * w + o[0] * d, p[1] + e[1] * w + o[1] * d, z]
    quad(clad, [P(-0.12, 0, ENTRY), P(0, 0.1, ENTRY), P(0, 0.1, PARAPET - 0.25), P(-0.12, 0, PARAPET - 0.25)], sub(o, scale(e, 0.6)))
    quad(clad, [P(0, 0.1, ENTRY), P(0.12, 0, ENTRY), P(0.12, 0, PARAPET - 0.25), P(0, 0.1, PARAPET - 0.25)], add(o, scale(e, 0.6)))
    tri(clad, P(-0.12, 0, ENTRY), P(0, 0.1, ENTRY), P(0.12, 0, ENTRY), DOWN)
    tri(clad, P(-0.12, 0, PARAPET - 0.25), P(0, 0.1, PARAPET - 0.25), P(0.12, 0, PARAPET - 0.25), UP)
    const c = P(0, -0.3, 0)
    box(dark, [c[0], c[1]], e, 0.35, 0.16, PARAPET - 0.05, PARAPET + 0.5)
    lamp.lens(P(-0.3, -0.3, PARAPET + 0.27), P(0.3, -0.3, PARAPET + 0.27), 0.38, scale(o, -1), 0.2) // toward the drum it lights
    if (k % 2 === 0 && s > from + 3 && s < to - 3) {
      const wb = 1.15, wt = 0.75, f0 = -0.45, f1 = -2.5, ft = -0.7, fu = -2.2
      quad(stone, [P(-wb, f0, DECK), P(wb, f0, DECK), P(wt, ft, ENTRY), P(-wt, ft, ENTRY)], o)
      quad(stone, [P(-wb, f1, DECK), P(wb, f1, DECK), P(wt, fu, ENTRY), P(-wt, fu, ENTRY)], scale(o, -1))
      quad(stone, [P(wb, f0, DECK), P(wb, f1, DECK), P(wt, fu, ENTRY), P(wt, ft, ENTRY)], e)
      quad(stone, [P(-wb, f0, DECK), P(-wb, f1, DECK), P(-wt, fu, ENTRY), P(-wt, ft, ENTRY)], scale(e, -1))
    }
  }

  // CAESARS SUPERDOME on the band: white block letters 2.6 m high on a rail,
  // on the sides facing WNW (a3), ESE (p01, p02) and SSW (a2, a4).
  for (const mid of [88.0, 496.5, 292.67]) {
    const U = 0.0695
    NAME.forEach((letter) => {
      const xs = letter.flat().map((q) => q[0]), xm = (Math.min(...xs) + Math.max(...xs)) / 2
      const { p, e, o } = along(mid + (xm - 280.7) * U)
      relief(white, letter, (x, y) => [[p[0] + e[0] * (x - xm) * U, p[1] + e[1] * (x - xm) * U, 16.45 - y * U], o], 0.45, 0.2, 1e3, 1e3)
    })
  }

  // Terrace: eight low curbs across it and the plant boxes, placed from NAIP
  // (each corner shifted onto the outline), heights estimated from a3.
  const curbs: [number, number, number, number][] = [[103.5, 57, 113, 65], [114.6, 28.5, 126.9, 30], [-65, 113.4, -58, 103.4], [-30, 128.2, -30, 114.4], [-126.2, -29.6, -111, -28.6], [-110.5, -65.6, -100.5, -57.6], [29.5, -115.5, 30.5, -128.5], [58, -104, 65.5, -114]]
  for (const [x0, y0, x1, y1] of curbs) { const e = unit([x1 - x0, y1 - y0, 0]); box(white, [(x0 + x1) / 2, (y0 + y1) / 2], e, Math.hypot(x1 - x0, y1 - y0) / 2, 0.22, PODIUM - 0.05, PODIUM + 0.35) }
  const plant: [number, number, number, number, number][] = [ // east, north, along the drum, across, height
    [98, 70, 6, 4, 2], [95, 74, 3, 3, 1.4], [110, 60.3, 3, 5, 1.8], [111.7, 57.3, 3, 5, 1.8], [116, 51.7, 3, 5, 1.8], [117.6, 48.8, 3, 5, 1.8], [122, 44.5, 2, 2, 1.2], [119.5, 41, 3, 6, 1.8], [75.5, 92.3, 2.4, 1.5, 1.2], [72.7, 94.2, 2.4, 1.5, 1.2],
    [-44.5, 120.4, 6, 4.6, 2], [-53, 115.9, 3.8, 5.2, 2], [-51.5, 119.9, 2, 2, 1.2], [-70.5, 99.4, 5, 3.6, 2], [-76, 97.9, 2.4, 2, 1.2], [-62, 114, 1.6, 2.6, 1.2],
    [-120, -44.6, 2, 2, 1.2], [-112, -52, 2, 2, 1.2], [-96.5, -70, 6, 4, 2], [-100, -66, 3, 3, 1.4], [-90, -76.2, 2.6, 1.6, 1.4],
    [21.5, -121, 5.6, 3.4, 2], [7, -120.5, 4, 2, 1.2], [69.5, -100, 5.4, 4, 2], [74, -97, 3.6, 2.4, 1.4], [41, -119.5, 2, 2, 1.2], [51.5, -120.5, 2, 2, 1.2], [51.5, -115.5, 2, 2, 1.2], [84.5, -86.3, 3.4, 2, 1.4],
  ]
  for (const [x, y, w, d, h] of plant) {
    const t = unit([y - CY, -(x - CX), 0])
    box(white, [x, y], t, w / 2, d / 2, PODIUM - 0.05, PODIUM + h, h > 1.7 ? 0.2 : 0)
    if (h > 1.7) { const f: V3 = [-t[1], t[0], 0]; for (const s of [-0.5, 0, 0.5]) box(stone, [x + t[0] * s * w * 0.56, y + t[1] * s * w * 0.56], f, d / 2 - 0.35, w * 0.07, PODIUM + 1, PODIUM + h + 0.3) }
  }

  /** Night: the wall as in the low model; the band's signs are lit and the dome's skirt is washed from the gutter (DHS photo 109, 4 Feb 2025). */
  const whiteLight = (p: V3, nv: V3) => {
    const r = Math.hypot(p[0] - CX, p[1] - CY)
    if (p[2] > 12 && p[2] < 17.5) return 1
    if (p[2] > 49 && r > 88) return Math.min(0.7, ((r - 88) / 18) * 0.7) * Math.max(0, nv[2] * 0.6 + 0.4)
    return 0
  }
  return [
    { part: clad, material: { ...finish('superdome-cladding', CLAD), floodlight: wallLight } },
    { part: glow, material: finish('neon-superdome-led', CLAD) },
    { part: white, material: { ...finish('superdome-roof', 0xf1efea), floodlight: whiteLight } },
    { part: stone, material: finish('superdome-band', 0xa9a193) },
    { part: dark, material: finish('superdome-charcoal', 0x4a4f5c) },
    { part: glass, material: PALETTE.window },
    { part: lamp, material: FLOODLIGHT },
  ]
}


const low = [
  { part: cladding, material: { ...finish('superdome-cladding', CLAD), floodlight: wallLight } },
  { part: led, material: finish('neon-superdome-led', CLAD) },
  { part: roofWhite, material: finish('superdome-roof', 0xf1efea) },
  { part: band, material: finish('superdome-band', 0xa9a193) },
  { part: concrete, material: finish('superdome-concrete', 0xb4ada0) },
  { part: glazing, material: PALETTE.window },
]

async function write(parts: { part: Part; material: any }[], file: string, maxTri: number, maxBytes: number) {
  const triangles = parts.reduce((n, { part }) => n + part.triangles, 0)
  for (const { part, material } of parts) console.log(material.name.padEnd(22), part.triangles)
  if (triangles > maxTri) throw new Error(`Triangle budget exceeded: ${triangles}`)
  const glb = writeGlb('Caesars Superdome', parts, {
    license: 'CC0-1.0', bearing: 0, anchor: [29.9510518, -90.0810878], height: DOME[DOME.length - 1][1],
    frame: 'Y up, -Z north, +X east, metres; origin at street level under the anchor',
    replaces: ['relation/4598860', 'way/25890330', 'way/126815370'],
  })
  if (glb.length > maxBytes) throw new Error(`File budget exceeded: ${glb.length}`)
  await Bun.write(file, glb)
  console.log(`${file}: ${triangles} triangles, ${glb.length} bytes (${(glb.length / 1024).toFixed(1)} KiB)`)
}
if (import.meta.main) {
  const out = process.argv[2] ?? new URL('../models/nola-caesars-superdome.glb', import.meta.url).pathname
  await write(low, out, 6500, 256000)
  await write(buildDetail(), out.replace(/\.glb$/, '.detail.glb'), 40000, 1_450_000)
}
