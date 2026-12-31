/**
 * Volksparkstadion, Hamburg-Bahrenfeld (Sylvesterallee 7): the Hamburger SV's
 * stadium, rebuilt 1998-2000 by Manfred O. Steuerwald inside the old 1953
 * earth bowl; the roof by schlaich bergermann partner. Built as it stands
 * now (the 2026 expansion had not changed the shell). Original procedural
 * geometry, CC0-1.0, no textures.  bun generators/hamburg-volksparkstadion.ts
 *
 * Writes models/hamburg-volksparkstadion.glb (Low, <= 6,500 triangles) and
 * models/hamburg-volksparkstadion.detail.glb (High, drawn from zoom 16):
 * stepped rows with the club's pattern in the seats, the membrane's beige
 * underside, the hangers, facade columns and braces, windows per storey, the
 * stair towers' crests. The low model lays the big diamond and the letters
 * "HSV" on plain blue slopes.
 *
 * Model frame: x east, y north, z up, metres, turned to bearing 7.83 (the
 * long edges of the pitch, OSM way/123124326; not the orthophoto grid).
 * Anchor = the pitch centre (centroid of way/123124326), 9.898630 E,
 * 53.587150 N. The roof is centred 0.7 m west of it. +x is the Osttribüne
 * (boxes, the glazed main entrance on the car park), -x the Westtribüne, +y the Nordtribüne
 * (the home fans' standing terrace).
 *
 * What makes it the Volksparkstadion, and how each is drawn
 * 1. The white membrane roof round a closed bowl: 40 bays between radial
 *    cable girders, each bay a row of puffed cushions between transverse
 *    arches, a quilted white ring seen from the air; the opening is a
 *    rounded rectangle with bulging long sides.
 * 2. The 40 steel masts, 58 m high and plumb, 3.5 m inside the membrane's
 *    edge. What reaches outwards is the frame that anchors them: an
 *    outrigger fin from each mast through the compression ring (a tube
 *    7-8 m outside the membrane at mid-side, meeting the masts at the
 *    corners) to a tip about 15 m out, a second tip under it, two V struts
 *    back to the stands, and one stay per mast, from its head over both tips
 *    to its foot. A radial cable runs inwards from the head to the opening.
 * 3. The open grey steel facade: concourse storeys with glazing bands below,
 *    the upper tier's raked underside showing behind the frame above, a
 *    pale band at the top of the stands, the dark gap under the roof edge.
 * 4. The stair towers standing out of the facade: white boxes with a slot of
 *    windows and the club's flag, the two at the north-east entrance clad HSV
 *    blue, with the white "Nur der HSV" portal (its words left out). The glazed block on the
 *    east front.
 * 5. Inside: blue seats round the green pitch with the club's marks in them
 *    (see Seats), the glazed box ring, the beige underside of the membrane,
 *    the catwalk with the lights and a video screen at each end.
 *
 * Seats, as photographed in October 2018 (the Tour photos; 2015 and 2016
 * agree). No freely licensed photo shows the present state and no report of
 * a change was found.
 * - West: a big HSV diamond (white, black, white) in the lower tier, "HSV"
 *   over the boxes, two small diamonds in the upper tier.
 * - South: "HSV", a red and blue shirt between two diamonds. North: "HSV",
 *   "1887" in the upper tier; its whole lower tier is a grey standing terrace.
 * - Red blocks over both southern corners, the grey visitors' terrace in the
 *   south-west corner, stair aisles.
 * - Left out: a sponsor's name, the rows of the boxes' own seats and
 *   the lighter blue in the east stand, grey seats high in the north-west corner.
 *
 * Sources
 * - OSM: building=stadium relation/1686446 (height 45, roof:colour white,
 *   building:colour #adadad; the tagged 45 m lies between the roof's
 *   crown, about 42 m over the pitch here, and the 58 m mast tops, and is
 *   not used), outer way/19617443 (leisure=stadium,
 *   "Volksparkstadion") and inner way/123124325: the mapped roof lies about
 *   5 m east and 3.5 m north of the 2024 orthophoto's, so neither is used
 *   for the shape any more; pitch way/123124326 (102.7 x 68.1 m), which fits.
 * - Orthophoto: Freie und Hansestadt Hamburg, LGV, "DOP Zeitreihe belaubt"
 *   2024, 20 cm (https://geodienste.hamburg.de/wms_dop_zeitreihe_belaubt),
 *   Datenlizenz Deutschland Namensnennung 2.0 (dl-de/by-2-0), resampled into
 *   this frame. The whole plan is measured in it, as the mean of its four
 *   quarters (the roof is symmetric within about half a metre): mast feet
 *   and heads (one dot each: the masts are plumb), membrane edge, ring, outrigger
 *   tips, girder ends at the opening, about eight cushions per bay.
 * - Ground: LGV Digitales Geländemodell DGM1 (WMS HH_WMS_DGM1,
 *   GetFeatureInfo, dl-de/by-2-0): pitch 20.7 m; the east car park 20.3-21.5
 *   (street level, the main front fully exposed); north, south and west the
 *   remains of the old earth bowl run up to 29.3-29.6 m against the outline
 *   (8.7-8.9 m over the pitch: the concourse entrances there are at the top
 *   of the bank, "Eingang Nord 1" photo). The pitch is at the level of the
 *   street outside (see Ground).
 * - LoD2-DE (LGV, dl-de/by-2-0), numbers only: ground 20.8 m, top 61.8 m,
 *   measured height 41.7 m: the membrane's crown (42.2 m here).
 * - Published: schlaich bergermann partner, project page
 *   https://www.sbp.de/en/project/volkspark-stadium-hamburg/ : 40 radial
 *   cable girders to an inner tension ring, 40 steel masts behind the
 *   stands carrying an outer compression ring, mast height 58 m, roof depth
 *   up to 72 m, membrane PVC/polyester on a double-curved secondary
 *   structure. de.wikipedia "Volksparkstadion" (CC BY-SA 4.0): rebuild
 *   1998-2000, architect, roof of 40 fields of 800 m², 57,000 places.
 * - TensiNet, project 4844: the membrane renewed August-December 2023,
 *   "bright, uniformly white"; upper and lower radial cables with hangers.
 * - Photos (Wikimedia Commons), all EVIDENCE, opened and compared:
 *   - Arne Müseler, "Germany hamburg volksparkstadion.jpg" (CC BY-SA 4.0,
 *     2022): the west front from the air, masts, stays, towers.
 *   - Reinhard Kraasch, "RK 1009 9831 Volksparkstadion.jpg" (CC BY-SA 4.0,
 *     2010): the whole roof from the air, the cushions, the opening (its
 *     side is not certain; used for the roof only).
 *   - MerlinSenger, "Volksparkstadion.jpg" (GFDL / CC BY-SA 3.0, 2004):
 *     aerial from the south-south-east, the south and east fronts.
 *   - Daniel from Glasgow, "Outside Volksparkstadion (44495366225)", "(44685384804)",
 *     "(45358767532)", "(45410203191)", "Outside the Volksparkstadion
 *     (31528501138)", "Volksparkstadion, Hamburg (31534061718)" (CC BY 2.0,
 *     2018): the east entrance with the blue towers, the north entrance up
 *     the bank, the steel frame, the south front over the training pitches, the interior.
 *   - Mister No, "Imtech Arena - panoramio.jpg" (CC BY 3.0, 2011): the east front
 *     square on, used to scale heights (below).
 *   - TheBlues, "ImtechArena EastNorth.jpg", "ImtechArena NorthEast3.JPG",
 *     "ImtechArena South2.JPG" (public domain, 2010): the tiers, the box
 *     ring, the membrane underside and the inner ring truss.
 *   - Flora, "Volksparkstadion2016.jpg" (CC BY-SA 4.0); KimHolgerKelting,
 *     "Volksparkstadion 20151117 110307.jpg" (CC BY 4.0): the interior.
 *   - Daniel from Glasgow, "Volksparkstadion Tour (44495522195)" and seven
 *     more of the same walk (CC BY 2.0, October 2018): every stand's seats,
 *     the roof and its edge from below.
 *   https://commons.wikimedia.org/wiki/Category:Volksparkstadion
 *  No commercial imagery.
 *
 * Heights (above the street datum: the east car park and the real pitch)
 * - Mast tops 58 (published, sbp).
 * - Roof edge 36 and compression ring 35.2: photo-scaled from the panoramio east
 *   front (mast spacing 19 m = 143 px at the masts; ring 285 px over the
 *   plaza = 38 m, mast tops 450 px; ratio ring : mast top 0.63 x 58 = 36.5).
 * - Roof rising to 39 at the opening (estimated from the interior photos,
 *   the opening's edge sits a little above the outer edge); cushions 3.2 m
 *   high over the girders (estimated from the 2010 aerial; six to the
 *   depth in the low model, eight in the detail, about eight in reality).
 * - Lower tier up to 10 m (front row really at 1.6 m, see Ground; its top meets the concourse at the bank's top,
 *   DGM1 8.7-8.9 m), box ring 10-13.2, upper tier 15 -> 31, a pale band to
 *   33.8, a 1.8 m gap under the roof (interior photos show daylight there):
 *   all estimated from the photos and the rows (about 25 and 30 rows).
 * - Stair towers 25 m (panoramio, 190 px), the open wedge of the upper
 *   tier's underside from 20 m (photos). Concourse glazing storeys
 *   estimated.
 *
 * Ground
 * - The map's ground (Mapterhorn) is a coarse slope inside the footprint, not
 *   the real level floor: up to 6.4 m above its lowest point at the foot of
 *   the north-east corner's stand and 8.5 m under its upper rows. So the
 *   street datum stands LIFT = 3.1 m above y = 0, and the facade, towers and
 *   masts run straight down to y = 0, bare below the datum, with steps up to the
 *   glazed east block (the panoramio photo shows stairs there). Inside, the floor is closed: the pitch
 *   with its markings and the walk round it lie 2.7 m over the street datum
 *   (really level with it) and the front row at 4.0 m, so the lower tier
 *   rises 6.0 m instead of 8.4 m over its depth; its top, the box ring, the upper
 *   tier and the roof keep their true heights. No row is under the ground.
 *   At the north-east corner the ground still covers the foot of the boards.
 *   elevation 0; the old bank hides the facade's foot on three sides, as on
 *   site.
 *
 * Doubts
 * - Every height but the masts' and the roof's crown is photo-scaled.
 * - Stand plan: the front of the lower tier is a rounded rectangle 82 x 118
 *   m with 14 m corners round the pitch (estimated from the interior
 *   photos); the facade stands 2.4 m inside the masts.
 * - The heights of the outrigger tips (upper about ring height, lower 30.4 m)
 *   and of the struts' feet are read from oblique photos; the tips' plan is measured.
 * - The towers' positions: west, north and south from the aerials, east from
 *   the panoramio and 2018 photos. The pairs at the corners are seen at the
 *   north-east, north-west and south-east; the south-west pair is by symmetry.
 * - The opening's edge may be higher than the 39 m drawn.
 * - The advertising bands are plain blue; signs are left out.
 * - Ten materials in the detail model, four over STYLE.md's six: the
 *   membrane's beige underside, unlit concrete, white and red seats, for the
 *   club's pattern. The low model has six.
 * - Stays and radial cables are drawn at their real count, thicker than real:
 *   an exception to "no thin cables except on bridges", because they are how
 *   the stadium reads from every side (feature 2). Hangers only in the detail.
 * - Facade glazing and the towers' window slots start at about 10 m on the
 *   north, south and west sides and the corners, where the old earth bank
 *   covers the facade's foot; only the east front is glazed from the ground.
 * - Night: the concourse glazing, the box ring and the towers' windows are
 *   `window` (lit); the seats and the roof's underside carry floodlight.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish, FLOODLIGHT } from './palette'
import { bar, band, rrect, type XY } from './milan-san-siro'
import { face, rayHit, nrm3, vadd, vmul, vlerp } from './seoul-world-cup-stadium'

const BEARING = 7.83
const E = 0.06 // stand-off for every panel on a surface

// ---------------------------------------------------------------- plan (orthophoto)
// Measured in the 2024 true orthophoto and averaged over the four quarters: the
// ring is symmetrical about a centre 0.7 m west of the pitch's. One quarter, from
// the middle of the east side round to the middle of the north side; per girder:
// [mast, membrane edge, knee of the compression ring, tip of the outrigger, girder end at the opening (OSM)]
const CX = -0.7
const QUARTER: [XY, XY, XY, XY, XY][] = [
  [[96.5, 9.1], [100.1, 9.2], [107.4, 9.5], [111.6, 10.0], [35.9, 6.9]],
  [[96.0, 27.6], [99.6, 27.9], [106.1, 28.7], [110.9, 29.3], [34.6, 20.5]],
  [[94.9, 45.8], [98.4, 46.4], [103.1, 47.8], [109.3, 48.9], [32.3, 33.7]],
  [[93.3, 64.0], [96.7, 65.0], [98.6, 65.7], [107.8, 68.2], [28.9, 46.4]],
  [[91.9, 81.4], [92.3, 81.7], [93.6, 82.5], [105.3, 89.5], [28.7, 49.4]],
  [[77.2, 96.0], [80.1, 97.7], [81.6, 98.8], [87.4, 106.4], [28.4, 50.5]],
  [[63.2, 111.0], [62.9, 111.4], [63.6, 112.7], [70.2, 124.1], [27.3, 50.8]],
  [[44.2, 113.0], [45.1, 116.5], [46.3, 118.9], [48.9, 127.3], [24.6, 50.9]],
  [[26.6, 114.5], [27.2, 118.0], [28.4, 123.4], [29.7, 129.6], [14.9, 53.1]],
  [[8.9, 115.2], [9.1, 118.7], [9.5, 126.3], [9.9, 130.6], [4.8, 54.6]],
]
/** All 40, counter-clockwise from the middle of the east side. */
const all = (c: number): XY[] => [0, 1, 2, 3].flatMap((q) => Array.from({ length: 10 }, (_, i) => {
  const [x, y] = QUARTER[q % 2 ? 9 - i : i][c]
  return [CX + (q === 1 || q === 2 ? -x : x), q > 1 ? -y : y] as XY
}))
const MAST_AT = all(0), OUT = all(1), KNEE = all(2), TIP = all(3), INNER = all(4)
const NG = OUT.length // 40 girders
const NR = 2 * NG // rays: girders (even) and mid-bays (odd)
// the edge sags 1.2 m inwards between two girders
const MID: XY[] = OUT.map(([x, y], g) => {
  const [u, v] = OUT[(g + 1) % NG], l = Math.hypot(u - x, v - y)
  return [(x + u) / 2 - (1.2 * (v - y)) / l, (y + v) / 2 + (1.2 * (u - x)) / l]
})
const EDGE: XY[] = Array.from({ length: NR }, (_, k) => (k % 2 ? MID[(k - 1) / 2] : OUT[k / 2]))
const IN: XY[] = Array.from({ length: NR }, (_, k) => {
  const a = INNER[k >> 1], b = INNER[((k + 1) >> 1) % NG]
  return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
})
const PHI = EDGE.map(([x, y]) => Math.atan2(y, x))
const DIR: XY[] = PHI.map((f) => [Math.cos(f), Math.sin(f)])
const FRONT = rrect(41, 41, 59, 59, 14, 10) // front of the lower tier
const rFront = PHI.map((f) => rayHit(FRONT, f))
const rFac = PHI.map((f) => rayHit(MAST_AT, f) - 2.4) // the outer facade, just behind the masts
const at = (k: number, r: number, z: number): V3 => [DIR[k][0] * r, DIR[k][1] * r, z]

// ---------------------------------------------------------------- heights
const Z_IN = 39, Z_OUT = 36, SKIN = 0.6, RING_Z = 35.2
const zBase = (s: number) => Z_IN + (Z_OUT - Z_IN) * s // the roof's mid-surface from the opening (0) to the edge (1)
const MAST = 58
const PILLOW = 3.2 // cushion rise over the girders
const ARCH = 0.6 // of which the arches between the cushions reach this much
/** The street datum stands this far above y = 0 (see Ground in the header). */
const LIFT = 3.1
/** y = 0 in street heights: where the facade, towers and masts end. */
const G = -LIFT
/** The drawn pitch over the street datum, and the front row (see Ground). */
const PITCH = 2.7
/** Top of the advertising boards in front of the first row. */
const ADS = PITCH + 0.9
const L0 = 4.0, L1 = 10, BOX = 13.2, U0 = 15, U1 = 31, PAR = 33.8, WEDGE = 20, TOWER = 25
const NL = 14, NU = 18 // rows drawn in the lower and the upper tier (one for two)
const GANG = 8 // the row of the upper tier that is the gangway between its two halves
const UM = U0 + ((U1 - U0) * (GANG + 0.5)) / NU

// ---------------------------------------------------------------- the seats' patterns
type Colour = 'blue' | 'white' | 'black' | 'red' | 'grey'
type Stand = 'W' | 'E' | 'N' | 'S'
/** A half-plane in plan: kept where a x + b y >= c. */
type Half = [number, number, number]
type Region = { col: Colour; planes: Half[] }
/** Each stand's outward direction. */
const OF: Record<Stand, XY> = { W: [-1, 0], E: [1, 0], N: [0, 1], S: [0, -1] }
/** The coordinate s along a stand, left to right seen from the pitch: s = a x + b y. */
const ALONG: Record<Stand, XY> = { W: [0, 1], E: [0, -1], N: [1, 0], S: [-1, 0] }
const clip = (q: V3[], [a, b, c]: Half): V3[] => {
  const out: V3[] = [], d = (p: V3) => a * p[0] + b * p[1] - c
  q.forEach((p, i) => {
    const n = q[(i + 1) % q.length], u = d(p), v = d(n)
    if (u >= -1e-6) out.push(p)
    if ((u > 1e-6 && v < -1e-6) || (u < -1e-6 && v > 1e-6)) out.push(vlerp(p, n, u / (u - v)))
  })
  return out
}
const real = (q: V3[]) => {
  let l = 0
  for (let i = 2; i < q.length; i++) {
    const a = q[0], b = q[i - 1], c = q[i], u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
    l += Math.hypot(u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0])
  }
  return l > 1e-3
}
/** Cut a flat face into its colours: the regions first come first served, the rest blue. */
const cut = (q: V3[], regions: Region[]): [Colour, V3[]][] => {
  const out: [Colour, V3[]][] = []
  let rest = [q]
  for (const { col, planes } of regions) {
    const next: V3[][] = []
    for (let p of rest) {
      let c = p
      for (const h of planes) c = clip(c, h)
      if (c.length < 3 || !real(c)) { next.push(p); continue }
      for (const h of planes) {
        const o = clip(p, [-h[0], -h[1], -h[2]])
        if (o.length > 2 && real(o)) next.push(o)
        p = clip(p, h)
      }
      out.push([col, c])
    }
    rest = next
  }
  return [...out, ...rest.map((p) => ['blue', p] as [Colour, V3[]])]
}
/** Where the ring `poly` crosses the line s = const on a stand. */
const onLine = (poly: XY[], st: Stand, s: number): XY => {
  const [a, b] = ALONG[st], o = OF[st]
  let best: XY = [0, 0], far = -1
  poly.forEach((p, i) => {
    const q = poly[(i + 1) % poly.length], u = a * (p[0] - CX) + b * p[1] - s, v = a * (q[0] - CX) + b * q[1] - s
    if (u * v > 0 || u === v) return
    const t = u / (u - v), x: XY = [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t], f = x[0] * o[0] + x[1] * o[1]
    if (f > far) { far = f; best = x }
  })
  return best
}
/** The stairs' places along the stands: tier, half, then x = the long stands, y = the ends. */
const sym = (...v: number[]) => v.flatMap((q) => (q ? [-q, q] : [0]))
const AISLES: Record<string, number[]> = {
  L0x: sym(6.7, 20, 33.3, 46.5), L0y: sym(8.7, 26.5),
  U0x: sym(7.8, 23.5, 39.2, 55), U0y: sym(8.6, 25.8, 43),
  U1x: sym(0, 16.3, 32.6, 49), U1y: sym(0, 17.2, 34.4, 51),
}
// Letters as runs of seats, bottom row first: 8 rows by up to 8 seat groups.
const GLYPH: Record<string, string[]> = {
  H: ['XX..XX', 'XX..XX', 'XX..XX', 'XXXXXX', 'XXXXXX', 'XX..XX', 'XX..XX', 'XX..XX'],
  S: ['XXXXX.', 'XXXXXX', '....XX', '..XXXX', 'XXXX..', 'XX....', 'XXXXXX', '.XXXXX'],
  V: ['...XX...', '..XXXX..', '..XXXX..', '.XX..XX.', '.XX..XX.', '.XX..XX.', 'XX....XX', 'XX....XX'],
  '1': ['..XX', '..XX', '..XX', '..XX', '..XX', 'X.XX', 'XXXX', '..XX'],
  '8': ['.XXXX.', 'XX..XX', 'XX..XX', '.XXXX.', 'XX..XX', 'XX..XX', '.XXXX.', '......'],
  '7': ['..XX..', '..XX..', '..XX..', '...XX.', '...XX.', '....XX', 'XXXXXX', 'XXXXXX'],
}
const span = (st: Stand, s0: number, s1: number): Half[] => {
  const [a, b] = ALONG[st], o = OF[st]
  return [[o[0], o[1], 20], [a, b, s0 + a * CX], [-a, -b, -s1 - a * CX]]
}
/** A convex shape given in (s, distance from the centre) on a stand. */
const region = (col: Colour, st: Stand, pts: XY[]): Region => {
  const [a, b] = ALONG[st], o = OF[st], q = pts.map(([s, d]) => [CX + a * s + o[0] * d, b * s + o[1] * d] as XY)
  if (q.reduce((t, p, i) => { const n = q[(i + 1) % q.length]; return t + p[0] * n[1] - n[0] * p[1] }, 0) < 0) q.reverse()
  return { col, planes: q.map((p, i) => { const n = q[(i + 1) % q.length], l = Math.hypot(n[0] - p[0], n[1] - p[1]), x = (p[1] - n[1]) / l, y = (n[0] - p[0]) / l; return [x, y, x * p[0] + y * p[1]] as Half }) }
}
/** The club's Raute: a white diamond, a black one in it, a white one in that (the innermost first, as `cut` wants them). */
const raute = (st: Stand, s: number, d: number, w: number, h: number): Region[] =>
  ([['white', 0.26], ['black', 0.6], ['white', 1]] as [Colour, number][]).map(([c, k]) => region(c, st, [[s, d - h * k], [s + w * k, d], [s, d + h * k], [s - w * k, d]]))
/** The colours on row j of a tier (photos of October 2018, see the header). */
function seatRegions(tier: 'L' | 'U', j: number): Region[] {
  const out: Region[] = []
  const run = (col: Colour, st: Stand, s0: number, s1: number) => out.push({ col, planes: span(st, s0, s1) })
  const glyph = (st: Stand, ch: string, s: number, w: number, r: number) => {
    const g = GLYPH[ch][r]
    if (!g) return
    const u = w / g.length
    for (const m of g.matchAll(/X+/g)) run('white', st, s - w / 2 + m.index * u, s - w / 2 + (m.index + m[0].length) * u)
  }
  if (tier === 'L') {
    out.push(...raute('W', 0, 53, 4.8, 7.6))
    // the standing terraces: the whole north end with its corners, and the visitors' corner in the south-west
    out.push({ col: 'grey', planes: [[0, 1, 46.5]] }, { col: 'grey', planes: [[0, -1, 46.5], [-1, 0, 27]] })
    return out
  }
  if (j < GANG) for (const [st, d] of [['W', 15.7], ['S', 17.2], ['N', 17.2]] as [Stand, number][]) {
    glyph(st, 'H', -d, 6.2, j); glyph(st, 'S', 0, 5.4, j); glyph(st, 'V', d, 7.6, j)
  } else if (j === GANG) out.push({ col: 'grey', planes: [] })
  else {
    const r = j - GANG - 1 // 0..8
    for (const [st, d, c] of [['W', 24.5, 85.9], ['S', 25.8, 104.4]] as [Stand, number, number][]) for (const t of [-1, 1]) out.push(...raute(st, t * d, c, 5.8, 6.3))
    ;[...'1887'].forEach((ch, i) => glyph('N', ch, (i - 1.5) * 17.2, ch === '1' ? 3.6 : 5.4, r))
    // the shirt of "Der Hamburger Weg": red and blue halves in a white outline
    const x = r < 5 ? 5 : r < 8 ? 8 : 4
    if (r === 0 || r === 8) run('white', 'S', -x, x)
    else {
      run('white', 'S', -x, r === 5 ? -5 : -x + 0.9); run('white', 'S', r === 5 ? 5 : x - 0.9, x)
      run('red', 'S', -x, -0.75)
    }
    // red blocks over the two southern corners
    out.push({ col: 'red', planes: [[0, -1, 62], [1, 0, 47]] }, { col: 'red', planes: [[0, -1, 62], [-1, 0, 47]] })
  }
  return out
}
/** The same for the low model: the big Raute and the letters in a few strokes, in plan. */
function lowShapes(tier: 'L' | 'U'): Region[] {
  const out: Region[] = [], shape = (col: Colour, st: Stand, pts: XY[]) => out.push(region(col, st, pts))
  if (tier === 'L') {
    const w = 5, h = 8, d = 53, D = (k: number): XY[] => [[0, d - h * k], [w * k, d], [0, d + h * k], [-w * k, d]]
    const a = D(1), b = D(0.6), c = D(0.26)
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; shape('white', 'W', [a[i], a[j], b[j], b[i]]); shape('black', 'W', [b[i], b[j], c[j], c[i]]) }
    shape('white', 'W', c)
    return out
  }
  for (const [st, t, d0] of [['W', 15.7, 65.3], ['S', 17.2, 84.3], ['N', 17.2, 84.3]] as [Stand, number, number][]) {
    const box = (s0: number, s1: number, r0: number, r1: number) => shape('white', st, [[s0, d0 + r0], [s1, d0 + r0], [s1, d0 + r1], [s0, d0 + r1]])
    box(-t - 3.1, -t - 1, 0, 11.6); box(-t + 1, -t + 3.1, 0, 11.6); box(-t - 1, -t + 1, 4.6, 7.2)
    box(-2.7, 2.7, 0, 2.2); box(0.8, 2.7, 2.2, 4.8); box(-2.7, 2.7, 4.8, 6.8); box(-2.7, -0.8, 6.8, 9.4); box(-2.7, 2.7, 9.4, 11.6)
    for (const m of [-1, 1]) shape('white', st, [[t + m * 1.1, d0], [t - m * 0.2, d0], [t + m * 1.6, d0 + 11.6], [t + m * 3.9, d0 + 11.6]])
  }
  return out
}

function build(detail: boolean) {
  const seat = new Part(), black = new Part(), red = new Part(), white = new Part(), beige = new Part(), steel = new Part(), win = new Part(), lamp = new Part(), blue = new Part(), grass = new Part()
  const grey = detail ? new Part() : steel // the stands' concrete; it shares the steel's grey in the low model
  const hintOut = (q: V3): V3 => [q[0], q[1], 0]
  const hintIn = (q: V3): V3 => [-q[0], -q[1], 0]
  const UP = (): V3 => [0, 0, 1], DN = (): V3 => [0, 0, -1]
  const ST = detail ? 1 : 2 // rays used by the stands: all, or the girders' only
  const ring = (r: (k: number) => number, z: (k: number) => number) => Array.from({ length: NR / ST }, (_, i) => at(i * ST, r(i * ST), z(i * ST)))
  const sweep = (p: Part, a: [(k: number) => number, number], b: [(k: number) => number, number], hint: (q: V3) => V3) =>
    band(p, ring(a[0], () => a[1]), ring(b[0], () => b[1]), hint)

  // =================================================================== the stands
  const paintOf = { blue, white: detail ? seat : white, black, red, grey } as Record<Colour, Part>
  /** A tier's stepped rows, each tread and riser cut where the seats change colour. */
  const rows = (tier: 'L' | 'U', n: number, ra: (k: number) => number, rb: (k: number) => number, za: number, zb: number) => {
    const r = (k: number, j: number) => ra(k) + ((rb(k) - ra(k)) * j) / n, z = (j: number) => za + ((zb - za) * j) / n
    for (let j = 0; j < n; j++) {
      const reg = seatRegions(tier, j)
      for (let k = 0; k < NR; k++) {
        const k2 = (k + 1) % NR, a = at(k, r(k, j), 0), b = at(k2, r(k2, j), 0), c = at(k2, r(k2, j + 1), 0), d = at(k, r(k, j + 1), 0)
        const Z = (q: V3, h: number): V3 => [q[0], q[1], h]
        for (const [col, q] of cut([Z(a, z(j)), Z(b, z(j)), Z(b, z(j + 1)), Z(a, z(j + 1))], reg)) {
          const gang = tier === 'U' && j === GANG
          // normals towards the pitch at each corner, so neighbouring segments share their vertices
          const part = paintOf[gang ? 'grey' : col], N = q.map((v) => nrm3([-v[0], -v[1], 0]))
          for (let i = 1; i + 1 < q.length; i++) part.tri(q[0], q[i], q[i + 1], undefined, undefined, undefined, [N[0], N[i], N[i + 1]])
        }
        for (const [col, q] of cut([Z(a, z(j + 1)), Z(b, z(j + 1)), Z(c, z(j + 1)), Z(d, z(j + 1))], reg)) face(paintOf[col], q, [0, 0, 1])
      }
    }
    // the stairs between the blocks: flights lying on the rows' edges
    const poly = Array.from({ length: n + 1 }, (_, j) => Array.from({ length: NR }, (_, k) => { const q = at(k, r(k, j), 0); return [q[0], q[1]] as XY }))
    const halves = tier === 'L' ? [[0, n - 1]] : [[0, GANG - 1], [GANG + 1, n - 1]]
    halves.forEach(([j0, j1], h) => {
      for (const st of ['W', 'E', 'N', 'S'] as Stand[])
        for (const s of AISLES[tier + h + (st === 'W' || st === 'E' ? 'x' : 'y')]) {
          const js = [j0, Math.round((j0 + j1) / 2), j1]
          const P = (j: number, ds: number, dz: number): V3 => { const [x, y] = onLine(poly[j], st, s + ds); const o = j === j0 ? E : 0; return [x - OF[st][0] * o, y - OF[st][1] * o, z(j + 1) + dz] }
          for (let i = 0; i < 2; i++) {
            const w = 0.75, A = js[i], C = js[i + 1], up = [P(A, -w, E), P(A, w, E), P(C, w, E), P(C, -w, E)]
            face(grey, up, [0, 0, 1])
            face(grey, [P(C, -w, E), P(C, w, E), P(C, w, -0.9), P(C, -w, -0.9)], [OF[st][0], OF[st][1], 0]) // its upper end
            for (const t of [-1, 1]) face(grey, [P(A, t * w, E), P(C, t * w, E), P(C, t * w, -0.9), P(A, t * w, -0.9)], [ALONG[st][0] * t, ALONG[st][1] * t, 0])
          }
          const f = [P(j0, -0.75, E), P(j0, 0.75, E), P(j0, 0.75, -0.8), P(j0, -0.75, -0.8)]
          face(grey, f, [-OF[st][0], -OF[st][1], 0])
        }
    })
  }
  /** The low model's tier: one slope, its patterns laid 20 cm over it. */
  const lowTier = (lo: [(k: number) => number, number], hi: [(k: number) => number, number], tier: 'L' | 'U') => {
    const a = ring(lo[0], () => lo[1]), b = ring(hi[0], () => hi[1])
    const shapes = lowShapes(tier)
    a.forEach((p, i) => {
      const i2 = (i + 1) % a.length, q = [p, a[i2], b[i2], b[i]], m = vlerp(q[0], q[1], 0.5)
      const stand = tier === 'L' && m[1] > 47 - 1 || tier === 'L' && m[1] < -46 && m[0] < -26
      face(stand ? grey : blue, q, [0, 0, 1])
      for (const t of [[q[0], q[1], q[2]], [q[0], q[2], q[3]]])
        for (const { col, planes } of shapes) {
          let c: V3[] = t.map(([x, y, z]) => [x, y, z + 0.2])
          for (const h of planes) c = clip(c, h)
          if (c.length > 2) face(paintOf[col], c, [0, 0, 1])
        }
    })
  }
  // One closed profile swept round the bowl (the ground is the map's).
  const F = (d: number) => (k: number) => rFront[k] + d
  const B = (d: number) => (k: number) => rFac[k] + d
  const rW = B(-14) // where the upper tier's underside meets the wedge floor
  // pitch wall
  if (detail) {
    sweep(grey, [F(0), ADS], [F(0), L0], hintIn)
    // the advertising boards in front of it
    sweep(blue, [F(-0.5), PITCH], [F(-0.5), ADS], hintIn)
    sweep(blue, [F(-0.5), ADS], [F(0), ADS], UP)
  } else sweep(grey, [F(0), PITCH], [F(0), L0], hintIn)
  // the pitch and the walk round it: the bowl's closed floor
  const rGrass = PHI.map((f) => rayHit(rrect(37, 37, 54.5, 54.5, 3, 4), f))
  sweep(grey, [(k) => rGrass[k], PITCH], [F(detail ? -0.5 : 0), PITCH], UP)
  {
    const e = ring((k) => rGrass[k], () => PITCH)
    e.forEach((a, i) => face(grass, [[0, 0, PITCH], a, e[(i + 1) % e.length]], [0, 0, 1]))
    // the markings (OSM pitch 102.7 x 68.1 m), 6 cm up, drawn a little bold
    const w = detail ? 0.16 : 0.28, z = PITCH + E, X = 34.05, Y = 51.35
    const line = (x0: number, y0: number, x1: number, y1: number) => face(white, [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]], [0, 0, 1])
    for (const s of [-1, 1]) {
      line(s * X - w, -Y - w, s * X + w, Y + w)
      line(-X + w, s * Y - w, X - w, s * Y + w)
      const box = (hx: number, d: number) => {
        const yi = s * (Y - d), ya = Math.min(yi + s * w, s * (Y - w)), yb = Math.max(yi + s * w, s * (Y - w))
        line(-hx - w, yi - w, hx + w, yi + w)
        for (const t of [-1, 1]) line(t * hx - w, ya, t * hx + w, yb)
      }
      box(20.16, 16.5)
      if (detail) box(9.16, 5.5)
      if (detail) {
        // the goals
        for (const t of [-1, 1]) bar(white, [t * 3.75, s * Y, PITCH], [t * 3.75, s * Y, PITCH + 2.5], 0.22, 0.22, [0, 1, 0], false)
        bar(white, [-3.86, s * Y, PITCH + 2.5], [3.86, s * Y, PITCH + 2.5], 0.22, 0.22, [0, 0, 1], true)
      }
    }
    const nc = detail ? 32 : 16, C = (r: number, i: number): V3 => [r * Math.cos((2 * Math.PI * i) / nc), r * Math.sin((2 * Math.PI * i) / nc), z]
    for (let i = 0; i < nc; i++) face(white, [C(9.15 - w, i), C(9.15 + w, i), C(9.15 + w, i + 1), C(9.15 - w, i + 1)], [0, 0, 1])
    // the halfway line, broken where the circle crosses it
    line(-X + w, -w, -9.15 - w, w); line(-9.15 + w * 1.2, -w, 9.15 - w * 1.2, w); line(9.15 + w, -w, X - w, w)
  }
  // lower tier
  if (!detail) lowTier([F(0), L0], [F(25), L1], 'L')
  else rows('L', NL, F(0), F(25), L0, L1)
  // walkway, the box ring's glazing, the upper tier's overhang and its blue front
  if (detail) {
    sweep(grey, [F(25), L1], [F(27), L1], UP)
    sweep(grey, [F(27), L1], [F(27), BOX], hintIn)
    sweep(grey, [F(24.5), BOX], [F(27), BOX], DN)
  } else sweep(grey, [F(25), L1], [F(24.5), BOX], hintIn)
  sweep(blue, [F(24.5), BOX], [F(24.5), U0], hintIn)
  // the box ring's windows, one per ray segment, 6 cm proud
  for (let k = 0; k < NR; k += ST) {
    const k2 = (k + ST) % NR
    const lo = detail ? 27 - 0.1 : 24.92 - 0.14, hi = detail ? 27 - 0.1 : 24.55 - 0.14
    const a = at(k, rFront[k] + lo, 0), b = at(k2, rFront[k2] + lo, 0), c = at(k, rFront[k] + hi, 0), d = at(k2, rFront[k2] + hi, 0)
    const segs = detail ? 3 : 1
    for (let j = 0; j < segs; j++) {
      const A = vlerp(a, b, (j + 0.1) / segs), Bp = vlerp(a, b, (j + 0.9) / segs), Cp = vlerp(c, d, (j + 0.1) / segs), Dp = vlerp(c, d, (j + 0.9) / segs)
      face(win, [[A[0], A[1], L1 + 0.5], [Bp[0], Bp[1], L1 + 0.5], [Dp[0], Dp[1], BOX - 0.4], [Cp[0], Cp[1], BOX - 0.4]], [-A[0] - Bp[0], -A[1] - Bp[1], 0])
    }
  }
  // upper tier
  if (!detail) lowTier([F(24.5), U0], [B(-0.5), U1], 'U')
  else rows('U', NU, F(24.5), B(-0.5), U0, U1)
  // the pale band round the top of the stands
  sweep(white, [B(-0.5), U1], [B(detail ? -0.5 : 0), PAR], hintIn)
  if (detail) sweep(white, [B(-0.5), PAR], [B(0), PAR], UP)
  sweep(white, [B(0), 29.5], [B(0), PAR], hintOut)
  // the open wedge: the upper tier's raked underside behind the frame, its floor
  sweep(steel, [rW, WEDGE], [B(0), 29.5], (q) => [q[0] * 0.4, q[1] * 0.4, -Math.hypot(q[0], q[1])])
  sweep(grey, [rW, WEDGE], [B(0), WEDGE], UP)
  // the facade below it
  sweep(steel, [B(0), G], [B(0), WEDGE], hintOut)

  // facade glazing per ray segment: storey bands (the east middle is one glazed block)
  const fn = (k: number): V3 => {
    const k2 = (k + ST) % NR
    const a = at(k, rFac[k], 0), b = at(k2, rFac[k2], 0)
    return nrm3([b[1] - a[1], -(b[0] - a[0]), 0])
  }
  for (let k = 0; k < NR; k += ST) {
    const k2 = (k + ST) % NR, n = fn(k)
    const a = vadd(at(k, rFac[k], 0), vmul(n, E)), b = vadd(at(k2, rFac[k2], 0), vmul(n, E))
    const m = vlerp(a, b, 0.5)
    const eastBlock = m[0] > 0 && Math.abs(m[1]) < 33
    // only the east front stands on the street; north, south, west and the corners have the old earth bank up to about 9 m (DGM1)
    const banked = !(m[0] > 0 && Math.abs(m[1]) < 62)
    const bands: [number, number][] = eastBlock ? [[0.6, 19.2]] : banked ? [[10.6, 13.8], [15.4, 18.2]] : detail ? [[1.2, 4.4], [5.6, 8.4], [10.6, 13.8], [15.4, 18.2]] : [[1.2, 4.4], [10.6, 13.8]]
    const segs = detail && !eastBlock ? 2 : 1
    for (const [z0, z1] of bands)
      for (let j = 0; j < segs; j++) {
        const A = vlerp(a, b, (j + 0.08) / segs), Bp = vlerp(a, b, (j + 0.92) / segs)
        face(win, [[A[0], A[1], z0], [Bp[0], Bp[1], z0], [Bp[0], Bp[1], z1], [A[0], A[1], z1]], n)
      }
    if (detail && eastBlock)
      // mullions on the glazed block
      for (let j = 1; j < 4; j++) {
        const P = vlerp(a, b, j / 4)
        bar(steel, [P[0], P[1], 0.6], [P[0], P[1], 19.2], 0.3, 0.12, n, true)
      }
  }

  // the steps up to the glazed east block, between its two towers, filling the
  // LIFT down to the drawn car park (low: four tall ones)
  {
    const n = detail ? 8 : 4, x0 = 91, x1 = 97.6, run = 5.2 / n
    for (let i = 0; i < n; i++) {
      const x = x1 + run * i, z = (G * i) / n, zb = (G * (i + 1)) / n, px = i ? x - run : x0
      face(steel, [[px, -20.2, z], [x, -20.2, z], [x, 20.2, z], [px, 20.2, z]], [0, 0, 1])
      face(steel, [[x, -20.2, zb], [x, 20.2, zb], [x, 20.2, z], [x, -20.2, z]], [1, 0, 0])
      for (const s of [-1, 1]) face(steel, [[px, s * 20.2, G], [x, s * 20.2, G], [x, s * 20.2, z], [px, s * 20.2, z]], [0, s, 0])
    }
  }

  // stair towers: white boxes with a window slot, the east pair blue
  const towerAt = (g: number, q: number, isBlue: boolean) => {
    // on the facade between girders g and g + 1, q of the way along
    const k = (2 * g + NR) % NR, k2 = (k + 2) % NR, a = at(k, rFac[k], 0), b = at(k2, rFac[k2], 0), c = vlerp(a, b, q)
    const t = nrm3([b[0] - a[0], b[1] - a[1], 0]), n: V3 = [t[1], -t[0], 0]
    const W = 3.6, D = 3.4
    const P = (u: number, v: number, z: number): V3 => [c[0] + t[0] * u + n[0] * v, c[1] + t[1] * u + n[1] * v, z]
    const body = isBlue ? blue : white
    face(body, [P(-W, D, G), P(W, D, G), P(W, D, TOWER), P(-W, D, TOWER)], n)
    face(body, [P(-W, 0, G), P(-W, D, G), P(-W, D, TOWER), P(-W, 0, TOWER)], vmul(t, -1))
    face(body, [P(W, 0, G), P(W, D, G), P(W, D, TOWER), P(W, 0, TOWER)], t)
    face(body, [P(-W, 0, TOWER), P(W, 0, TOWER), P(W, D, TOWER), P(-W, D, TOWER)], [0, 0, 1])
    face(body, [P(-W, 0, WEDGE), P(W, 0, WEDGE), P(W, 0, TOWER), P(-W, 0, TOWER)], vmul(n, -1))
    // the window slot on the front, and one on each side
    const bankedT = !(c[0] > 0 && Math.abs(c[1]) < 62)
    const sl = detail ? (bankedT ? [[10, 13.5], [15, 18.5], [19.5, 20.5]] : [[2, 5.5], [7, 10.5], [12, 15.5], [17, 20.5]]) : [[bankedT ? 10 : 2, 20.5]]
    for (const [z0, z1] of sl) {
      face(win, [P(-1.1, D + E, z0), P(1.1, D + E, z0), P(1.1, D + E, z1), P(-1.1, D + E, z1)], n)
      if (detail) for (const s of [-1, 1]) face(win, [P(s * (W + E), 1.4, z0), P(s * (W + E), 3.0, z0), P(s * (W + E), 3.0, z1), P(s * (W + E), 1.4, z1)], vmul(t, s))
    }
    if (detail) {
      // the club's flag near the top: blue (a white frame on the blue pair), white Raute, black and white in it
      const flag = (col: Part, w: number, h: number, o: number) => face(col, [P(-w, D + o, 23 - h), P(w, D + o, 23 - h), P(w, D + o, 23 + h), P(-w, D + o, 23 + h)], n)
      const dia = (col: Part, w: number, o: number) => face(col, [P(-w, D + o, 23), P(0, D + o, 23 - w * 0.75), P(w, D + o, 23), P(0, D + o, 23 + w * 0.75)], n)
      if (isBlue) flag(white, 2.4, 1.5, E)
      flag(blue, 2.2, 1.35, isBlue ? 2 * E : E)
      dia(white, 1.5, 3 * E); dia(black, 0.95, 4 * E); dia(white, 0.42, 5 * E)
    }
  }
  // west: two pairs of bays; north and south: three towers each; the four corners: a
  // pair either side of the corner mast, blue at the north-east entrance; east: two beside the glazed block
  for (const g of [16, 18, 20, 22]) towerAt(g, 0.5, false)
  for (const g of [7, 9, 11, 27, 29, 31]) towerAt(g, 0.5, false)
  for (const g of [5, 14, 25, 34]) { towerAt(g, 0.36, g === 5); towerAt(g - 1, 0.64, g === 5) }
  for (const g of [1, 37]) towerAt(g, 0.5, false)
  // the white portal between the blue pair, with its glazed doors
  {
    const k = 10, a = at(k, rFac[k], 0), n = nrm3([DIR[k][0], DIR[k][1], 0]), t: V3 = [-n[1], n[0], 0]
    const P = (u: number, v: number, z: number): V3 => [a[0] + t[0] * u + n[0] * v, a[1] + t[1] * u + n[1] * v, z]
    const z0 = 6.2, z1 = 13, W = 6.4, D = 7.6
    face(white, [P(-W, D, G), P(W, D, G), P(W, D, z1), P(-W, D, z1)], n)
    for (const s of [-1, 1]) face(white, [P(s * W, -2, G), P(s * W, D, G), P(s * W, D, z1), P(s * W, -2, z1)], vmul(t, s))
    face(white, [P(-W, -2, z1), P(W, -2, z1), P(W, D, z1), P(-W, D, z1)], [0, 0, 1])
    face(win, [P(-3.4, D + E, z0), P(3.4, D + E, z0), P(3.4, D + E, z0 + 3.6), P(-3.4, D + E, z0 + 3.6)], n)
  }

  // =================================================================== the roof
  // A ray's radial line from the opening (s = 0) to the edge (s = 1).
  const line = (k: number, s: number): XY => {
    const a = IN[k], b = EDGE[k]
    return [a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s]
  }
  const NC = detail ? 8 : 5 // cushions from the opening to the edge
  const nu = detail ? 4 : 3, ns = 2 * NC
  const cushion = (s: number) => Math.pow(Math.abs(Math.sin(Math.PI * NC * s)), 0.6)
  // a point of bay g at u (0..1 across, girder to girder) and s
  const bayPt = (g: number, u: number, s: number, dz: number): V3 => {
    const k0 = 2 * g, k1 = 2 * g + 1, k2 = (2 * g + 2) % NR
    const p = u <= 0.5 ? vlerp([...line(k0, s), 0] as V3, [...line(k1, s), 0] as V3, u * 2) : vlerp([...line(k1, s), 0] as V3, [...line(k2, s), 0] as V3, u * 2 - 1)
    return [p[0], p[1], zBase(s) + dz]
  }
  const flat = (s: number) => 1 - 0.45 * s ** 6 // the vaults flatten towards the outer edge
  // each bay is a vault on its arches, the membrane bulging a little higher between them
  const topZ = (u: number, s: number) => PILLOW * Math.pow(Math.sin(Math.PI * u), 0.75) * (ARCH + (1 - ARCH) * cushion(s)) * flat(s)
  for (let g = 0; g < NG; g++) {
    // top: the quilted membrane
    const grid: V3[][] = []
    for (let i = 0; i <= nu; i++) grid.push(Array.from({ length: ns + 1 }, (_, j) => bayPt(g, i / nu, j / ns, topZ(i / nu, j / ns))))
    // Normals from the surface itself, one-sided into each cell, so the creases
    // (girders, arches) stay sharp and each cushion shades round.
    const P = (u: number, s: number) => bayPt(g, u, s, topZ(u, s))
    const nrmAt = (u: number, s: number, sc: number): V3 => {
      // across the vault the surface is smooth: one normal for both cells, which then share the vertex
      const du = (u > 0.99 ? -1 : 1) * 0.01, ds = (sc > s ? 1 : -1) * 0.002
      const p = P(u, s), p0 = u > 0.01 && u < 0.99 ? P(u - du, s) : p, a = P(u + du, s), b = P(u, s + ds)
      const tu = vmul([a[0] - p0[0], a[1] - p0[1], a[2] - p0[2]], Math.sign(du)), ts = vmul([b[0] - p[0], b[1] - p[1], b[2] - p[2]], Math.sign(ds))
      let n = nrm3([tu[1] * ts[2] - tu[2] * ts[1], tu[2] * ts[0] - tu[0] * ts[2], tu[0] * ts[1] - tu[1] * ts[0]])
      if (n[2] < 0) n = vmul(n, -1)
      return n
    }
    for (let i = 0; i < nu; i++)
      for (let j = 0; j < ns; j++) {
        const u0 = i / nu, u1 = (i + 1) / nu, s0 = j / ns, s1 = (j + 1) / ns, sc = (s0 + s1) / 2
        const c: [number, number][] = [[u0, s0], [u1, s0], [u1, s1], [u0, s1]]
        const pts = c.map(([u, s]) => grid[Math.round(u * nu)][Math.round(s * ns)]), ns4 = c.map(([u, s]) => nrmAt(u, s, sc))
        white.tri(pts[0], pts[1], pts[2], undefined, undefined, undefined, [ns4[0], ns4[1], ns4[2]])
        white.tri(pts[0], pts[2], pts[3], undefined, undefined, undefined, [ns4[0], ns4[2], ns4[3]])
      }
    // underside: the same quilt one skin lower in detail, flat bays in low
    const botZ = (u: number, s: number) => flat(s) * (detail ? (PILLOW * ARCH - 0.05) * (1 - Math.abs(2 * u - 1)) : PILLOW * ARCH * Math.pow(Math.sin(Math.PI * u), 0.75)) - (detail ? SKIN : 0.9 * Math.sin(Math.PI * Math.min(s, 1)) + 0.5 * (1 - s))
    const nsu = detail ? 4 : 2, nuu = detail ? 2 : nu
    const under: V3[][] = []
    for (let i = 0; i <= nuu; i++) under.push(Array.from({ length: nsu + 1 }, (_, j) => bayPt(g, i / nuu, j / nsu, botZ(i / nuu, j / nsu))))
    for (let i = 0; i < nuu; i++) band(detail ? beige : white, under[i], under[i + 1], () => [0, 0, -1], false)
    // every other arch, a dark rib on the underside
    if (detail) for (const q of [2, 4, 6]) for (const [i, j] of [[0, 1], [1, 2]]) {
      const P = (a: number, d: number) => bayPt(g, a / 2, q / NC + d, botZ(a / 2, q / NC) - 0.18), w = 0.004
      face(steel, [P(i, -w), P(j, -w), P(j, w), P(i, w)], [0, 0, -1])
    }
    // the edges: fascia outside, a skin edge at the opening (the low model's membrane runs out to nothing at the outer edge)
    for (let i = 0; i < nu; i++) {
      const u0 = i / nu, u1 = (i + 1) / nu
      const a = bayPt(g, u0, 1, topZ(u0, 1)), b = bayPt(g, u1, 1, topZ(u1, 1))
      if (detail) face(white, [bayPt(g, u0, 1, botZ(u0, 1)), bayPt(g, u1, 1, botZ(u1, 1)), b, a], [a[0] + b[0], a[1] + b[1], 0])
      const c = bayPt(g, u0, 0, topZ(u0, 0)), d = bayPt(g, u1, 0, topZ(u1, 0))
      face(white, [bayPt(g, u0, 0, botZ(u0, 0)), bayPt(g, u1, 0, botZ(u1, 0)), d, c], [-c[0] - d[0], -c[1] - d[1], 0])
    }
    if (detail) {
      // the girder on the roof, along the valley, its inner end 10 cm proud of the membrane's edge
      const [i0, i1] = [IN[2 * g], EDGE[2 * g]], s0 = -0.1 / Math.hypot(i1[0] - i0[0], i1[1] - i0[1])
      const pts = Array.from({ length: 5 }, (_, j) => bayPt(g, 0, j ? j / 4 : s0, 0.15))
      for (let j = 0; j < 4; j++) bar(steel, pts[j], pts[j + 1], 0.45, 0.3, [0, 0, 1], j === 0 || j === 3)
    }
  }
  /** A thin three-sided rod, smooth-shaded: half the vertices of a sharp one. */
  const rod = (a: V3, b: V3, r: number, cap = false) => {
    const x = nrm3([b[0] - a[0], b[1] - a[1], b[2] - a[2]]), s = nrm3([x[1], -x[0], 0]), u: V3 = [s[1] * x[2], -s[0] * x[2], s[0] * x[1] - s[1] * x[0]]
    const c = vlerp(a, b, 0.5), sec = (p: V3) => [90, 210, 330].map((q) => vadd(p, vadd(vmul(s, r * Math.cos((q * Math.PI) / 180)), vmul(u, r * Math.sin((q * Math.PI) / 180)))))
    band(steel, sec(a), sec(b), (q) => { const d: V3 = [q[0] - c[0], q[1] - c[1], q[2] - c[2]], k = d[0] * x[0] + d[1] * x[1] + d[2] * x[2]; return [d[0] - x[0] * k, d[1] - x[1] * k, d[2] - x[2] * k] })
    if (cap) face(steel, sec(a), vmul(x, -1))
  }
  /** A level square beam round a closed line in plan, mitred at every bend so that no end is open. */
  const loop = (line: XY[], z: number, w: number, h: number) => {
    const N = line.length, nor = (a: XY, b: XY): XY => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, (a[0] - b[0]) / l] }
    const off = line.map((q, i): XY => { const a = nor(line[(i + N - 1) % N], q), b = nor(q, line[(i + 1) % N]), k = 1 + a[0] * b[0] + a[1] * b[1]; return [((a[0] + b[0]) / k) * w / 2, ((a[1] + b[1]) / k) * w / 2] })
    for (let i = 0; i < N; i++) {
      const j = (i + 1) % N, o = nor(line[i], line[j]), P = (k: number, s: number, t: number): V3 => [line[k][0] + s * off[k][0], line[k][1] + s * off[k][1], z + (t * h) / 2]
      for (const s of [-1, 1]) {
        face(steel, [P(i, s, -1), P(j, s, -1), P(j, s, 1), P(i, s, 1)], [s * o[0], s * o[1], 0])
        face(steel, [P(i, -1, s), P(j, -1, s), P(j, 1, s), P(i, 1, s)], [0, 0, s])
      }
    }
  }
  // the tension ring round the opening
  if (detail) loop(INNER.filter((a, g) => { const b = INNER[(g + 1) % NG]; return Math.hypot(b[0] - a[0], b[1] - a[1]) > 2 }), zBase(0) - SKIN - 0.1, 0.6, 0.6)
  if (detail) {
    // the lights' catwalk: a truss (drawn as a box beam) hung under the membrane a third of the way out
    const S = 0.3, zt = zBase(S) - SKIN - 0.7, cat = (g: number): XY => {
      const p = line(2 * g, S), q = line((2 * g + 2) % NR, S), o = line((2 * g + NR - 2) % NR, S)
      return [(2 * p[0] + q[0] + o[0]) / 4, (2 * p[1] + q[1] + o[1]) / 4]
    }
    loop(Array.from({ length: NG }, (_, g) => cat(g)), zt - 0.8, 1.2, 1.2)
    for (let g = 0; g < NG; g++) {
      const a = cat(g), b = cat((g + 1) % NG), l = Math.hypot(b[0] - a[0], b[1] - a[1]), n: V3 = [-(b[1] - a[1]) / l, (b[0] - a[0]) / l, 0]
      rod([a[0], a[1], zt - 0.3], [a[0], a[1], zt + 1.2], 0.12)
      // the light bars on its inner face
      const A = vlerp([...a, 0] as V3, [...b, 0] as V3, 0.12), C = vlerp([...a, 0] as V3, [...b, 0] as V3, 0.88), o = 0.6 + E
      face(lamp, [[A[0] + n[0] * o, A[1] + n[1] * o, zt - 1.05], [C[0] + n[0] * o, C[1] + n[1] * o, zt - 1.05], [C[0] + n[0] * o, C[1] + n[1] * o, zt - 0.6], [A[0] + n[0] * o, A[1] + n[1] * o, zt - 0.6]], n)
    }
    // the two video screens hanging from it over the ends
    for (const t of [-1, 1]) {
      const y = t * (cat(9)[1] - 0.85), w = 5.2, z0 = 30.4, z1 = 37.2
      const P = (u: number, v: number, z: number): V3 => [CX + u, y + t * v, z]
      face(black, [P(-w, 0, z0), P(w, 0, z0), P(w, 0, z1), P(-w, 0, z1)], [0, -t, 0])
      face(steel, [P(-w, 0.8, z0), P(w, 0.8, z0), P(w, 0.8, z1), P(-w, 0.8, z1)], [0, t, 0])
      for (const u of [-w, w]) face(steel, [P(u, 0, z0), P(u, 0.8, z0), P(u, 0.8, z1), P(u, 0, z1)], [u, 0, 0])
      face(steel, [P(-w, 0, z1), P(w, 0, z1), P(w, 0.8, z1), P(-w, 0.8, z1)], [0, 0, 1])
      face(steel, [P(-w, 0, z0), P(w, 0, z0), P(w, 0.8, z0), P(-w, 0.8, z0)], [0, 0, -1])
    }
  }

  // =================================================================== masts, ring, outriggers, cables
  const v3 = (q: XY, z: number): V3 => [q[0], q[1], z]
  const FAC: XY[] = PHI.map((_, k) => [DIR[k][0] * rFac[k], DIR[k][1] * rFac[k]])
  for (let g = 0; g < NG; g++) {
    const m = MAST_AT[g], t = TIP[g], kn = KNEE[g], h = (g + 1) % NG
    {
      // a plumb tube, tapering at the head
      const n = detail ? 6 : 4, r = detail ? 0.62 : 0.75
      const sec = (z: number, q: number) => Array.from({ length: n }, (_, i): V3 => { const a = ((i + 0.5) / n) * Math.PI * 2; return [m[0] + q * Math.cos(a), m[1] + q * Math.sin(a), z] })
      const hint = (q: V3): V3 => [q[0] - m[0], q[1] - m[1], 0]
      if (detail) {
        band(steel, sec(G, r), sec(MAST - 2.6, r), hint)
        band(steel, sec(MAST - 2.6, r), sec(MAST, 0.18), hint)
        face(steel, sec(MAST, 0.18), [0, 0, 1])
      } else {
        band(steel, sec(G, r), sec(MAST, 0.3), hint)
        face(steel, sec(MAST, 0.3), [0, 0, 1])
      }
    }
    // the compression ring, a tube outside the membrane
    {
      const q = KNEE[h], l = Math.hypot(q[0] - kn[0], q[1] - kn[1]), o: XY = [(q[1] - kn[1]) / l, (kn[0] - q[0]) / l], pq = KNEE[(g + 2) % NG], pp = KNEE[(g + NG - 1) % NG]
      const mit = (a: XY, c: XY): XY => { const w = Math.hypot(c[0] - a[0], c[1] - a[1]); return [(c[1] - a[1]) / w, (a[0] - c[0]) / w] }
      const na = mit(pp, q), nb = mit(kn, pq), S = detail ? 6 : 3, rr = detail ? 0.6 : 0.75
      const sec = (c: XY, u: XY) => Array.from({ length: S }, (_, i): V3 => { const a = ((i + 0.5) / S) * Math.PI * 2; return [c[0] + u[0] * rr * Math.cos(a), c[1] + u[1] * rr * Math.cos(a), RING_Z + rr * Math.sin(a)] })
      band(steel, sec(kn, na), sec(q, nb), (p) => { const c = vlerp(v3(kn, RING_Z), v3(q, RING_Z), 0.5), w = [p[0] - c[0], p[1] - c[1], p[2] - c[2]], e = w[0] * o[0] + w[1] * o[1]; return [o[0] * e, o[1] * e, w[2]] })
    }
    // the outrigger: a fin from the mast through the ring to a tip 15 m out, and
    // under it two struts splaying back from the lower tip to the stands' frame
    const L = Math.hypot(t[0] - m[0], t[1] - m[1]), u: V3 = [(t[0] - m[0]) / L, (t[1] - m[1]) / L, 0], w: V3 = [-u[1], u[0], 0]
    const at2 = (a: number, b: number, z: number): V3 => [m[0] + u[0] * a + w[0] * b, m[1] + u[1] * a + w[1] * b, z]
    const K = Math.max(1.4, (kn[0] - m[0]) * u[0] + (kn[1] - m[1]) * u[1])
    const zT = RING_Z + 0.5, zL = 30.4
    if (detail) {
      const prof = [[0, 0.35, RING_Z - 0.7, RING_Z + 0.5], [K, 0.35, RING_Z - 0.9, RING_Z + 0.75], [L, 0.2, zT - 0.3, zT + 0.15]]
      for (let i = 0; i < 2; i++) {
        const [a0, b0, lo0, hi0] = prof[i], [a1, b1, lo1, hi1] = prof[i + 1]
        face(steel, [at2(a0, -b0, hi0), at2(a0, b0, hi0), at2(a1, b1, hi1), at2(a1, -b1, hi1)], [0, 0, 1])
        face(steel, [at2(a0, -b0, lo0), at2(a0, b0, lo0), at2(a1, b1, lo1), at2(a1, -b1, lo1)], [0, 0, -1])
        for (const s of [-1, 1]) face(steel, [at2(a0, s * b0, lo0), at2(a1, s * b1, lo1), at2(a1, s * b1, hi1), at2(a0, s * b0, hi0)], vmul(w, s))
      }
      const [a, b, lo, hi] = prof[2]
      face(steel, [at2(a, -b, lo), at2(a, b, lo), at2(a, b, hi), at2(a, -b, hi)], u)
    } else {
      // low: a wedge, flat on top, running out to a point
      const p = at2(L, 0, zT), q = at2(0, 0, RING_Z - 1), l = at2(0, 0.6, RING_Z + 0.5), r = at2(0, -0.6, RING_Z + 0.5)
      face(steel, [l, r, p], [0, 0, 1]); face(steel, [l, r, q], [-u[0], -u[1], 0])
      face(steel, [l, q, p], [w[0], w[1], -0.5]); face(steel, [r, q, p], [-w[0], -w[1], -0.5])
    }
    const low = at2(L - 0.2, 0, detail ? zL : zT)
    for (const s of [-1, 1]) {
      const q = at2(-2.4, s * 3.8, 0), r = rayHit(FAC, Math.atan2(q[1], q[0])) - 0.1, l = Math.hypot(q[0], q[1])
      const e: V3 = [(q[0] / l) * r, (q[1] / l) * r, 29.6]
      if (detail) bar(steel, low, e, 0.42, 0.42, [0, 0, 1], true)
      else rod(low, e, 0.34, true)
    }
    // the stay: mast head, upper tip, lower tip and back to the mast's foot
    const foot = m[0] > 0 && Math.abs(m[1]) < 62 ? 0.6 : 6.4
    const head = at2(0.4, 0, MAST - 3), tip = at2(L - 0.2, 0, zT)
    rod(tip, head, detail ? 0.17 : 0.26, !detail)
    if (detail) {
      rod(tip, low, 0.2)
      rod(low, at2(0.5, 0, foot), 0.13)
      // the upper radial cable from the mast head to the opening, on hangers over the girder
      const i0 = INNER[g], z0 = zBase(0) + 0.2, zc = (q: number) => z0 + (MAST - 3 - z0) * Math.pow(1 - q, 2)
      const pt = (q: number): V3 => [m[0] + (i0[0] - m[0]) * q, m[1] + (i0[1] - m[1]) * q, zc(q)]
      const qs = [0, 0.17, 0.36, 0.6, 1]
      for (let i = 0; i < 4; i++) rod(pt(qs[i]), pt(qs[i + 1]), 0.13)
      for (const q of qs.slice(1, 4)) { const p = pt(q); rod(p, [p[0], p[1], zBase(1 - q) + 0.1], 0.07) }
      // a strut from the mast to the top of the stands
      const k = 2 * g
      bar(steel, v3(m, 30.5), at(k, rFac[k] - 0.1, 30.5), 0.5, 0.5, [0, 0, 1], false)
    }
  }
  if (detail) {
    // facade columns and braces in front of the wedge, at every ray
    // a rail at the concourse slab
    loop(Array.from({ length: NR }, (_, k): XY => { const q = vadd(at(k, rFac[k], 0), vmul(fn(k), 0.3)); return [q[0], q[1]] }), 9.6, 0.5, 0.25)
    for (let k = 0; k < NR; k += ST) {
      const k2 = (k + ST) % NR, n = fn(k)
      const a = vadd(at(k, rFac[k], 0), vmul(n, 0.3)), b = vadd(at(k2, rFac[k2], 0), vmul(n, 0.3))
      bar(steel, [a[0], a[1], WEDGE], [a[0], a[1], 29.5], 0.5, 0.5, n, true)
      rod([a[0], a[1], WEDGE + 0.3], [b[0], b[1], 29.2], 0.17)
      rod([b[0], b[1], WEDGE + 0.3], [a[0], a[1], 29.2], 0.17)
      // the raking beam under the upper tier: sides, underside and outer end (open on top, where its sides run on into the tier; its foot is in the floor)
      const lo = at(k, rFac[k] - 13.7, WEDGE - 0.25), hi = at(k, rFac[k] - 0.2, 29.5 - 0.35), t = nrm3([hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]])
      const h = Math.hypot(t[0], t[1]), w: V3 = [t[1] / h, -t[0] / h, 0], d: V3 = [(t[0] / h) * t[2], (t[1] / h) * t[2], -h] // sideways and down, square to the beam
      const c = (p: V3, a: number, b: number) => vadd(p, vadd(vmul(w, a * 0.2), vmul(d, b * 0.25)))
      for (const s of [-1, 1]) face(steel, [c(lo, s, -2.4), c(lo, s, 1), c(hi, s, 1), c(hi, s, -2.4)], vmul(w, s))
      face(steel, [c(lo, -1, 1), c(lo, 1, 1), c(hi, 1, 1), c(hi, -1, 1)], d)
      face(steel, [c(hi, -1, -2.4), c(hi, 1, -2.4), c(hi, 1, 1), c(hi, -1, 1)], t)
    }
  }

  // Night: the seats and the membrane's underside are lit by the floodlights.
  // (the functions get the finished model's heights, LIFT higher)
  const inside = (p: V3) => Math.hypot(p[0], p[1]) < rayHit(OUT, Math.atan2(p[1], p[0])) - 4.8
  const seats = (p: V3, n: V3) => (n[2] > 0.5 && p[2] < LIFT + U1 + 0.5 && inside(p) ? 0.55 : 0)
  const bowl = (p: V3, n: V3) => (n[2] > 0.5 && p[2] < LIFT + WEDGE - 0.5 ? 0.55 : 0) // the concrete in the bowl, not the steel outside
  const soffit = (p: V3, n: V3) => (n[2] < -0.5 ? 0.5 : 0)
  // from street heights to the model's: y = 0 is the lowest drawn ground
  for (const part of new Set([seat, black, red, white, beige, steel, grey, win, lamp, blue, grass])) for (let i = 1; i < part.pos.length; i += 3) part.pos[i] += LIFT
  return [
    { part: white, material: finish('hsv-membrane', 0xedeeec) },
    ...(detail ? [{ part: beige, material: { ...finish('hsv-membrane-under', 0xe3dac6), floodlight: soffit } }] : []),
    { part: steel, material: finish('hsv-steel', 0xa3a9af) },
    { part: win, material: { ...PALETTE.window } },
    { part: lamp, material: FLOODLIGHT },
    { part: blue, material: { ...finish('hsv-blue', 0x4a78b8), floodlight: seats } },
    { part: black, material: { ...finish('hsv-black', 0x3c4046), ...(detail && { floodlight: seats }) } },
    { part: grass, material: { ...finish('hsv-pitch', 0x7fa35c), floodlight: () => 0.6 } },
    ...(detail ? [
      { part: grey, material: { ...finish('hsv-concrete', 0xaeadaa), floodlight: bowl } },
      { part: seat, material: { ...finish('hsv-seats-white', 0xf1eee6), floodlight: seats } },
      { part: red, material: { ...finish('hsv-seats-red', 0xb8504e), floodlight: seats } },
    ] : []),
  ]
}

/** Six materials in the low model; the detail model has eleven. */
async function write(file: string, parts: ReturnType<typeof build>, maxTris: number, maxBytes: number, maxMat: number) {
  const used = parts.filter((x) => x.part.triangles > 0), tris = used.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb('Volksparkstadion', used, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; ground anchor', bearing: BEARING, elevation: 0, height: MAST + LIFT })
  console.log(file, used.map((x) => `${x.material.name}:${x.part.triangles}`).join(' '), tris, glb.length)
  if (used.length > maxMat || tris > maxTris || glb.length > maxBytes) throw new Error(`${file}: over budget`)
  await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
}

if (import.meta.main) {
  await write('hamburg-volksparkstadion.glb', build(false), 6500, 250_000, 6)
  await write('hamburg-volksparkstadion.detail.glb', build(true), 40_000, 1_500_000, 11)
}
