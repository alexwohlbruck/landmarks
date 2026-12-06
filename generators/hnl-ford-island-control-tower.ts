/**
 * Ford Island Control Tower and Operations Building (Building S84), Naval
 * Air Station Pearl Harbor, Ford Island, Honolulu (1941; part of the NHL
 * district; restored and repainted 2010s-2022, now the Pearl Harbor
 * Aviation Museum's tower) — original procedural geometry, CC0-1.0, no
 * textures.
 * bun generators/hnl-ford-island-control-tower.ts   (writes the low and the detail GLB)
 *
 * Map frame: x, y, z up, metres, built turned to the Operations Building's
 * axes: catalog bearing 301.2, so model +y faces the airfield front of the
 * Operations Building (north-west, the "OPERATIONS BUILDING" entrance) and
 * model +x runs along its long side toward the north-east (bearing 31.2).
 * Anchor = centre of the Operations Building rectangle (OSM way/192370652):
 * -157.9615752, 21.3606839. The tower stands behind (south-east of) the
 * building, on its centre line.
 *
 * What makes it recognisable: the tall round steel tower in broad red and
 * white bands (three red bands on the shaft), with flat pilasters front and
 * back, semicircular balconies on both sides at three levels and an open
 * spiral stair climbing the north-east side; the red octagonal cab on top,
 * flaring out under outward-leaning glazing, with a railed roof and a radio
 * mast; at its foot the white two-storey Streamline Moderne Operations
 * Building with its wide flat eave, steel window bands, a rounded bay on the
 * front near the south-west end, an open ground-floor bay at the north-east end and the white
 * two-tier octagonal glazed cab with its gallery on the roof; the white
 * annex block joining the tower to the building.
 *
 * Evidence
 * - OSM: relation/17403336 (S84, building multipolygon, NRHP 66000940) of
 *   three outer ways: way/192370652 "Operations Building" (34.0 x 13.3 m,
 *   long sides at 31.2 / 211.2 degrees), way/1267435696 "Aerological Tower"
 *   (the octagonal cab on the roof, about 8.5 m across) and way/357210512
 *   "Ford Island Control Tower" (a 9.3 m circle). No heights tagged.
 * - Lidar: USGS 3DEP USGS_LPC_HI_Oahu_2012_LAS_2015 (2012-13 flight, before
 *   the repainting; the shape is unchanged), 0.5 m grid; the newer
 *   HI_NOAAMauiOahu_2_B20 has no points here. Ground about 1.0 m above
 *   ground_min. Measured above the ground: Operations Building roof 8.0 m,
 *   outline matching OSM within 0.5 m; roof cab 14 m, centred about 17.5 m
 *   along the building and about 4.5-5 m in from the front wall (OSM puts
 *   its octagon about 3 m nearer the back, and 3 m south-west; the model
 *   follows the lidar and the square-on front photo, where cab and tower
 *   are both on the building's centre line); tower cab roof 50.2 m, cab
 *   about 10 m across, centred about 4 m behind the back wall on the centre
 *   line (OSM's circle sits about 4 m further south-west; the model follows
 *   the lidar); radio mast top 61.5 m.
 * - Estimated from the photos, scaled to those heights (w_lemay's
 *   Operations Building and tower views, about 14 px/m at the tower): shaft
 *   5.0 m across with 2.8 m pilasters; red bands 9.2-14.6, 20.1-26.4 and
 *   31.7-37.7 m; balconies at 21.4, 31.4 and 41.0 m reaching 1.9 m out;
 *   cab flare 42.6-44.4 m, red box to 47.6, glazing to 49.7, roof slab to
 *   50.2; roof cab lower storey 8.0-10.7 m (7.6 m across), gallery 10.7-11.2
 *   (11.0 m), glazed room 11.2-13.6 (8.2 m), roof slab to 14.1 (9.4 m);
 *   annex 7.2 x 3.8 m, 9.5 m high; Operations Building windows 1.6-3.6 and
 *   4.9-6.7 m in seven bays, eave 7.3-8.0 m reaching 0.6 m out at the sides
 *   and 1.4 m at the ends, the rounded bay 3.7 m across, the open bay 9 m
 *   long and 2.6 m deep.
 * - Colours from the daylight photos: tower red about #d24a32, drawn
 *   #c9533f; walls white, drawn #f0eee8; window frames dark blue-green,
 *   drawn as the palette window; cab glazing pale blue-grey #93abbd.
 *
 * Photos (all evidence; w_lemay's are CC BY-SA 2.0, on Flickr and Commons):
 *  - Ford Island Control Tower, Ford Island, Pearl Harbor, Honolulu, HI.jpg
 *    (the tower from the north-west, close)
 *    https://commons.wikimedia.org/wiki/File:Ford_Island_Control_Tower,_Ford_Island,_Pearl_Harbor,_Honolulu,_HI.jpg
 *  - Ford Island Control Tower and Ford Island Operations Building ... -
 *    52268497199.jpg (the front, square on), 52267261632.jpg (from the
 *    west), 52268493939.jpg (from the north), 52268497619.jpg (front)
 *    https://commons.wikimedia.org/wiki/File:Ford_Island_Control_Tower_and_Ford_Island_Operations_Building,_Ford_Island,_Pearl_Harbor,_Honolulu,_HI_-_52268497199.jpg
 *    https://commons.wikimedia.org/wiki/File:Ford_Island_Control_Tower_and_Ford_Island_Operations_Building,_Ford_Island,_Pearl_Harbor,_Honolulu,_HI_-_52267261632.jpg
 *    https://commons.wikimedia.org/wiki/File:Ford_Island_Control_Tower_and_Ford_Island_Operations_Building,_Ford_Island,_Pearl_Harbor,_Honolulu,_HI_-_52268493939.jpg
 *    https://commons.wikimedia.org/wiki/File:Ford_Island_Control_Tower_and_Ford_Island_Operations_Building,_Ford_Island,_Pearl_Harbor,_Honolulu,_HI_-_52268497619.jpg
 *  - Ford Island Control Tower (6183250814).jpg, Daniel Ramirez, CC BY 2.0
 *    (under restoration, white, scaffolded)
 *    https://commons.wikimedia.org/wiki/File:Ford_Island_Control_Tower_(6183250814).jpg
 *  - Ford Island Control Tower (5888860876).jpg, InSapphoWeTrust, CC BY-SA
 *    2.0, and Ford Island control tower.JPG (before restoration, rusted)
 *    https://commons.wikimedia.org/wiki/File:Ford_Island_Control_Tower_(5888860876).jpg
 *    https://commons.wikimedia.org/wiki/File:Ford_Island_control_tower.JPG
 *  No look-only sources. No commercial imagery. NAIP was fetched but is
 *  washed out and blurred over the site and was not used.
 *
 * Ground: Mapterhorn reads 0.3-1.3 m across the footprint (flat apron);
 * y = 0 is the lowest point, so the back corner sinks up to about 1 m.
 * elevation 0.
 *
 * Low model: the spiral stair (coarser), the Operations Building with its eave, window bands, rounded
 * bay, open bay with its piers, entrance; the roof cab with its gallery and
 * glazing; the annex; the banded shaft with pilasters, the balconies, the
 * upper white stage, the flared cab with its glazing and roof.
 * Detail model adds: a finer spiral stair, the balcony and cab-roof railings,
 * the roof-cab gallery railing, the radio mast, the glazing mullions, the
 * entrance steps, the external stair at the south-west end, the small
 * windows of the tower's upper stage.
 *
 * Left out: the two guyed radio masts in front of the building, the
 * aircraft and fire engines on the apron, the lettering, the window joinery.
 *
 * Doubts: the back (south-east) and end walls are drawn from the oblique
 * views only; the cab's eight faces are assumed regular; the spiral stair
 * is drawn as one continuous helix (the real one runs in flights between
 * the balconies); the tower position follows the lidar rather than OSM.
 * The assignment mentioned a checkered top: the photos show horizontal
 * bands and a solid red cab, and the model follows the photos. Night: the
 * windows and both cabs glow.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish, windowVariant } from './palette'
import { walls, cap, lathe, type XY } from './chi-aon-center'

const ID = 'hnl-ford-island-control-tower'
const ANCHOR: [number, number] = [21.3606839, -157.9615752]
const BEARING = 301.2

// ---- Operations Building ---------------------------------------------------
const BX = 17.0, BY = 6.65 // half length, half width
const EAVE0 = 7.3, ROOF = 8.0
const W1 = [1.6, 3.6] as const, W2 = [4.9, 6.7] as const
// listed from the south-west end; the photos (taken from the front) read them from the north-east
const BAYS: [number, number][] = [[-16.2, -12.6], [-11.2, -7.9], [-6.5, -2.9], [-1.1, 1.3], [3.1, 6.6], [7.8, 11.4], [12.6, 16.3]]
const LOG_X1 = 8.0, LOG_D = 2.6, GF = 3.6 // open bay at the north-east end
const RB_X = -9.55, RB_R = 1.85 // rounded bay
// ---- roof cab ----------------------------------------------------------------
const CAB_Y = 1.0
// ---- tower ---------------------------------------------------------------------
const TY = -BY - 4.0 // tower centre
const TR = 2.5 // shaft radius
const BANDS: [number, number, boolean][] = [[0, 9.2, false], [9.2, 14.6, true], [14.6, 20.1, false], [20.1, 26.4, true], [26.4, 31.7, false], [31.7, 37.7, true], [37.7, 42.6, false]]
const BALC = [21.4, 31.4, 41.0]

type Mat = { white: Part; red: Part; win: Part; glaze: Part; roof: Part; trim: Part }

function face(p: Part, pts: V3[], n: V3) {
  let gx = 0, gy = 0, gz = 0
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length]
    gx += (a[1] - b[1]) * (a[2] + b[2]); gy += (a[2] - b[2]) * (a[0] + b[0]); gz += (a[0] - b[0]) * (a[1] + b[1])
  }
  const q = gx * n[0] + gy * n[1] + gz * n[2] >= 0 ? pts : [...pts].reverse()
  for (let i = 1; i < q.length - 1; i++) p.tri(q[0], q[i], q[i + 1])
}
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, skip = '') {
  if (!skip.includes('t')) face(p, [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [0, 0, 1])
  if (!skip.includes('b')) face(p, [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], [0, 0, -1])
  if (!skip.includes('s')) face(p, [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [0, -1, 0])
  if (!skip.includes('n')) face(p, [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], [0, 1, 0])
  if (!skip.includes('w')) face(p, [[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]], [-1, 0, 0])
  if (!skip.includes('e')) face(p, [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], [1, 0, 0])
}
/** A regular octagon (flats facing the axes) of half-width hw about (cx, cy). */
const oct = (cx: number, cy: number, hw: number): XY[] => {
  const r = hw / Math.cos(Math.PI / 8)
  return Array.from({ length: 8 }, (_, i) => [cx + r * Math.cos(Math.PI / 8 + (i * Math.PI) / 4), cy + r * Math.sin(Math.PI / 8 + (i * Math.PI) / 4)] as XY)
}
/** A prism of ring r (counter-clockwise) from z0 to z1, capped. */
function prism(p: Part, r: XY[], z0: number, z1: number, bottom = false, top: Part = p) {
  walls(p, r, z0, z1); cap(top, r, z1); if (bottom) cap(p, r, z0, false)
}
/** Panels on each face of a ring, inset `m` from its corners. */
function ringPanels(p: Part, r: XY[], z0: number, z1: number, m: number, out = 0.04, skip: (i: number) => boolean = () => false) {
  for (let i = 0; i < r.length; i++) {
    if (skip(i)) continue
    const a = r[i], b = r[(i + 1) % r.length]
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n = [u[1], -u[0]]
    const P = (s: number, z: number): V3 => [a[0] + u[0] * s + n[0] * out, a[1] + u[1] * s + n[1] * out, z]
    face(p, [P(m, z0), P(L - m, z0), P(L - m, z1), P(m, z1)], [n[0], n[1], 0])
  }
}

function build(det: boolean): Mat {
  const m: Mat = { white: new Part(), red: new Part(), win: new Part(), glaze: new Part(), roof: new Part(), trim: new Part() }
  const W = m.white

  // ---- Operations Building body: ground floor with the open bay cut back, upper floor full
  const gfRing: XY[] = [[-BX, -BY], [BX, -BY], [BX, BY - LOG_D], [LOG_X1, BY - LOG_D], [LOG_X1, BY], [-BX, BY]]
  walls(W, gfRing, 0, GF)
  box(W, -BX, BX, -BY, BY, GF, EAVE0, 'tb')
  face(W, [[LOG_X1, BY - LOG_D, GF], [BX, BY - LOG_D, GF], [BX, BY, GF], [LOG_X1, BY, GF]], [0, 0, -1]) // open-bay ceiling
  // piers of the open bay
  for (const x of [16.7, 12.4]) box(W, x - 0.3, x + 0.3, BY - 0.6, BY, 0, GF, 'tb')
  // the flat eave slab, wider at the ends, and the roof
  const ex = 1.4, ey = 0.6
  box(W, -BX - ex, BX + ex, -BY - ey, BY + ey, EAVE0, ROOF - 0.12, 't')
  const er: XY[] = [[-BX - ex, -BY - ey], [BX + ex, -BY - ey], [BX + ex, BY + ey], [-BX - ex, BY + ey]]
  const ei: XY[] = [[-BX - ex + 0.12, -BY - ey + 0.12], [BX + ex - 0.12, -BY - ey + 0.12], [BX + ex - 0.12, BY + ey - 0.12], [-BX - ex + 0.12, BY + ey - 0.12]]
  walls(W, er, ROOF - 0.12, ROOF, ei)
  cap(m.roof, ei, ROOF)
  // rounded bay on the front
  const seg = det ? 12 : 8
  for (let i = 0; i < seg; i++) {
    const a0 = (Math.PI * i) / seg, a1 = (Math.PI * (i + 1)) / seg
    const p0: XY = [RB_X + RB_R * Math.cos(a0), BY + RB_R * Math.sin(a0)], p1: XY = [RB_X + RB_R * Math.cos(a1), BY + RB_R * Math.sin(a1)]
    const nm: V3 = [Math.cos((a0 + a1) / 2), Math.sin((a0 + a1) / 2), 0]
    face(W, [[p1[0], p1[1], 0], [p0[0], p0[1], 0], [p0[0], p0[1], EAVE0], [p1[0], p1[1], EAVE0]], nm)
    face(W, [[RB_X, BY, EAVE0], [p0[0], p0[1], EAVE0], [p1[0], p1[1], EAVE0]], [0, 0, -1])
    for (const [z0, z1] of [W1, W2]) {
      const o = 0.04
      face(m.win, [[p1[0] + nm[0] * o, p1[1] + nm[1] * o, z0], [p0[0] + nm[0] * o, p0[1] + nm[1] * o, z0], [p0[0] + nm[0] * o, p0[1] + nm[1] * o, z1], [p1[0] + nm[0] * o, p1[1] + nm[1] * o, z1]], nm)
    }
  }
  // windows: the front's seven bays (upper floor all, ground floor where the photos show them)
  const o = 0.04
  for (const [i, [a, b]] of BAYS.entries()) {
    if (i === 1) continue // the rounded bay carries its own
    face(m.win, [[a, BY + o, W2[0]], [b, BY + o, W2[0]], [b, BY + o, W2[1]], [a, BY + o, W2[1]]], [0, 1, 0])
    if (i <= 4 && i !== 3) face(m.win, [[a, BY + o, W1[0]], [b, BY + o, W1[0]], [b, BY + o, W1[1]], [a, BY + o, W1[1]]], [0, 1, 0])
  }
  // the open bay's back wall carries windows and doors (dark in the shade)
  for (const [a, b] of [[13.2, 16.0], [8.6, 11.8]]) face(m.win, [[a, BY - LOG_D + o, 0.3], [b, BY - LOG_D + o, 0.3], [b, BY - LOG_D + o, 3.2], [a, BY - LOG_D + o, 3.2]], [0, 1, 0])
  // the entrance: glazed doors and the transom over them
  face(m.win, [[-0.9, BY + o, 0.6], [0.9, BY + o, 0.6], [0.9, BY + o, 3.0], [-0.9, BY + o, 3.0]], [0, 1, 0])
  // back wall: the same bays, both floors, except behind the annex
  for (const [a, b] of BAYS) {
    if (b > -4 && a < 4) continue
    for (const [z0, z1] of [W1, W2]) face(m.win, [[a, -BY - o, z0], [b, -BY - o, z0], [b, -BY - o, z1], [a, -BY - o, z1]], [0, -1, 0])
  }
  // ends: two windows per floor
  for (const sx of [-1, 1]) for (const [a, b] of [[-4.6, -1.4], [1.4, 4.6]]) for (const [z0, z1] of sx > 0 ? [W2] : [W1, W2])
    face(m.win, [[sx * (BX + o), a, z0], [sx * (BX + o), b, z0], [sx * (BX + o), b, z1], [sx * (BX + o), a, z1]], [sx, 0, 0])

  // ---- roof cab: lower storey, gallery, glazed room, roof slab
  const c0 = oct(0, CAB_Y, 3.8), cg = oct(0, CAB_Y, 5.5), c1 = oct(0, CAB_Y, 4.1), cr = oct(0, CAB_Y, 4.7)
  walls(W, c0, ROOF, 10.7)
  ringPanels(m.win, c0, 9.0, 10.3, 0.9)
  prism(W, cg, 10.7, 11.2, true)
  walls(W, c1, 11.2, 13.6)
  ringPanels(m.glaze, c1, 11.4, 13.4, det ? 0.2 : 0.12)
  prism(W, cr, 13.6, 14.1, true, m.roof)

  // ---- annex joining the tower to the building
  box(W, -3.6, 3.6, TY + 0.6, -BY, 0, 9.5 - 0.3, 'tn')
  {
    const r: XY[] = [[-3.6, TY + 0.6], [3.6, TY + 0.6], [3.6, -BY], [-3.6, -BY]]
    const ri: XY[] = [[-3.3, TY + 0.9], [3.3, TY + 0.9], [3.3, -BY], [-3.3, -BY]]
    walls(W, r, 9.2, 9.5, ri); cap(m.roof, ri, 9.5)
  }
  for (const sx of [-1, 1]) for (const z of [1.4, 4.4, 7.2]) {
    const y0 = TY + 1.6, y1 = TY + 2.6
    face(m.win, [[sx * (3.6 + o), y0, z], [sx * (3.6 + o), y1, z], [sx * (3.6 + o), y1, z + 1.2], [sx * (3.6 + o), y0, z + 1.2]], [sx, 0, 0])
  }

  // ---- the tower shaft, banded, with pilasters front and back
  const tseg = det ? 20 : 16
  for (const [z0, z1, red] of BANDS) {
    const p = red ? m.red : W
    lathe(p, 0, TY, [[TR, z0], [TR, z1]], tseg)
    for (const sy of [-1, 1]) box(p, -1.4, 1.4, sy > 0 ? TY + TR - 0.3 : TY - TR - 0.35, sy > 0 ? TY + TR + 0.35 : TY - TR + 0.3, z0, z1, 'tb')
  }
  // balconies: semicircular platforms with a bowl underneath, both sides
  for (const z of BALC) for (const sx of [-1, 1]) {
    const red = BANDS.some(([a, b, r]) => r && z > a && z < b)
    const p = red ? m.red : W
    const ring: XY[] = [], under: XY[] = []
    const n = det ? 10 : 6
    for (let i = 0; i <= n; i++) {
      const a = -Math.PI / 2 + (Math.PI * i) / n
      ring.push([sx * (TR - 0.4 + 2.3 * Math.cos(a)), TY + 2.3 * Math.sin(a)])
      under.push([sx * (TR - 0.4 + 0.8 * Math.cos(a)), TY + 0.8 * Math.sin(a)])
    }
    const rr = sx > 0 ? ring : [...ring].reverse(), uu = sx > 0 ? under : [...under].reverse()
    walls(p, rr, z - 0.3, z)
    cap(p, rr, z)
    walls(p, uu, z - 1.6, z - 0.3, rr)
    if (det) {
      // the rail: a top rail and posts
      for (let i = 0; i < rr.length - 1; i++) {
        const [ax, ay] = rr[i], [bx, by] = rr[i + 1]
        box(m.trim, Math.min(ax, bx) - 0.03, Math.max(ax, bx) + 0.03, Math.min(ay, by) - 0.03, Math.max(ay, by) + 0.03, z + 1.0, z + 1.08)
        if (i % 2 === 0) box(m.trim, ax - 0.03, ax + 0.03, ay - 0.03, ay + 0.03, z, z + 1.0, 'tb')
      }
    }
  }
  // upper white stage: the shaft closes into the cab's flare
  // cab: flare, red band, outward-leaning glazing, roof slab
  const f0 = oct(0, TY, 2.9), f1 = oct(0, TY, 5.0), g1 = oct(0, TY, 5.3), rs = oct(0, TY, 5.5)
  cap(m.red, f0, 42.6, false)
  walls(m.red, f0, 42.6, 44.4, f1)
  walls(m.red, f1, 44.4, 47.6)
  walls(m.glaze, f1, 47.6, 49.7, g1)
  prism(m.red, rs, 49.7, 50.2, true)
  lathe(W, 0, TY, [[TR, 42.6], [TR, 42.9]], tseg) // lip where the shaft meets the flare
  if (det) {
    // glazing mullions at the cab's corners
    for (let i = 0; i < 8; i++) {
      const [ax, ay] = f1[i], [bx, by] = g1[i]
      const sides = 4
      const prof: V3[] = [[ax, ay, 47.6], [bx, by, 49.7]]
      for (let k = 0; k < sides; k++) {
        const a = (k * Math.PI) / 2, b = ((k + 1) * Math.PI) / 2, r = 0.08
        face(m.red, [[prof[0][0] + r * Math.cos(a), prof[0][1] + r * Math.sin(a), 47.6], [prof[0][0] + r * Math.cos(b), prof[0][1] + r * Math.sin(b), 47.6], [prof[1][0] + r * Math.cos(b), prof[1][1] + r * Math.sin(b), 49.7], [prof[1][0] + r * Math.cos(a), prof[1][1] + r * Math.sin(a), 49.7]], [Math.cos((a + b) / 2), Math.sin((a + b) / 2), 0])
      }
    }
    // the cab-roof railing
    const rr = oct(0, TY, 5.3)
    for (let i = 0; i < 8; i++) {
      const [ax, ay] = rr[i], [bx, by] = rr[(i + 1) % 8]
      for (let k = 0; k < 4; k++) {
        const t = k / 4, x = ax + (bx - ax) * t, y = ay + (by - ay) * t
        box(m.red, x - 0.04, x + 0.04, y - 0.04, y + 0.04, 50.2, 51.2, 'tb')
      }
      const nx = (bx - ax), ny = (by - ay), L = Math.hypot(nx, ny)
      const px = -ny / L * 0.04, py = nx / L * 0.04
      face(m.red, [[ax - px, ay - py, 51.1], [bx - px, by - py, 51.1], [bx + px, by + py, 51.1], [ax + px, ay + py, 51.1]], [0, 0, 1])
      face(m.red, [[ax + px, ay + py, 51.1], [bx + px, by + py, 51.1], [bx + px, by + py, 51.2], [ax + px, ay + py, 51.2]], [px, py, 0])
      face(m.red, [[ax - px, ay - py, 51.1], [bx - px, by - py, 51.1], [bx - px, by - py, 51.2], [ax - px, ay - py, 51.2]], [-px, -py, 0])
      face(m.red, [[ax - px, ay - py, 51.2], [bx - px, by - py, 51.2], [bx + px, by + py, 51.2], [ax + px, ay + py, 51.2]], [0, 0, 1])
    }
    // the radio mast, in red and white lengths
    for (let k = 0; k < 6; k++) {
      const z0 = 50.2 + k * 1.9, z1 = z0 + 1.9
      lathe(k % 2 ? W : m.red, 0, TY, [[0.13 - k * 0.012, z0], [0.12 - k * 0.012, z1]], 6)
    }
  }
  {
    // the spiral stair up the north-east side, a helix ribbon round a pole (and its rail as a solid band)
    const sxC = TR + 0.95, syC = TY + 0.6, turns = 11, z0 = 8.0, z1 = 41.0, nseg = turns * (det ? 10 : 6)
    lathe(det ? m.trim : W, sxC, syC, [[det ? 0.08 : 0.15, z0], [det ? 0.08 : 0.15, z1]], det ? 6 : 4)
    for (let i = 0; i < nseg; i++) {
      const t0 = i / nseg, t1 = (i + 1) / nseg
      const a0 = t0 * turns * 2 * Math.PI, a1 = t1 * turns * 2 * Math.PI
      const za = z0 + (z1 - z0) * t0, zb = z0 + (z1 - z0) * t1
      const red = BANDS.some(([a, b, r]) => r && za > a && za < b)
      const p = red ? m.red : W
      const P = (a: number, r: number, z: number): V3 => [sxC + r * Math.cos(a), syC + r * Math.sin(a), z]
      face(p, [P(a0, 0.1, za), P(a0, 0.9, za), P(a1, 0.9, zb), P(a1, 0.1, zb)], [0, 0, 1])
      face(p, [P(a0, 0.1, za - 0.08), P(a1, 0.1, zb - 0.08), P(a1, 0.9, zb - 0.08), P(a0, 0.9, za - 0.08)], [0, 0, -1])
      face(p, [P(a0, 0.9, za - 0.08), P(a1, 0.9, zb - 0.08), P(a1, 0.9, zb + 0.9), P(a0, 0.9, za + 0.9)], [Math.cos((a0 + a1) / 2), Math.sin((a0 + a1) / 2), 0])
    }
  }
  if (det) {
    // small windows of the upper white stage
    for (const z of [39.0, 40.8]) face(m.win, [[-0.4, TY + TR + 0.39, z], [0.4, TY + TR + 0.39, z], [0.4, TY + TR + 0.39, z + 0.7], [-0.4, TY + TR + 0.39, z + 0.7]], [0, 1, 0])
    // roof-cab gallery railing
    const gr = oct(0, CAB_Y, 5.4)
    for (let i = 0; i < 8; i++) {
      const [ax, ay] = gr[i], [bx, by] = gr[(i + 1) % 8]
      for (let k = 0; k < 4; k++) {
        const t = k / 4, x = ax + (bx - ax) * t, y = ay + (by - ay) * t
        box(m.trim, x - 0.04, x + 0.04, y - 0.04, y + 0.04, 11.2, 12.2, 'tb')
      }
      const L = Math.hypot(bx - ax, by - ay), px = -(by - ay) / L * 0.04, py = (bx - ax) / L * 0.04
      face(m.trim, [[ax - px, ay - py, 12.12], [bx - px, by - py, 12.12], [bx + px, by + py, 12.12], [ax + px, ay + py, 12.12]], [0, 0, 1])
      face(m.trim, [[ax + px, ay + py, 12.12], [bx + px, by + py, 12.12], [bx + px, by + py, 12.2], [ax + px, ay + py, 12.2]], [px, py, 0])
      face(m.trim, [[ax - px, ay - py, 12.12], [bx - px, by - py, 12.12], [bx - px, by - py, 12.2], [ax - px, ay - py, 12.2]], [-px, -py, 0])
    }
    // the glazed room's mullions
    for (const [x, y] of c1) box(m.white, x - 0.1, x + 0.1, y - 0.1, y + 0.1, 11.2, 13.6, 'tb')
    // entrance steps
    for (let k = 0; k < 3; k++) box(W, -1.8 + k * 0.25, 1.8 - k * 0.25, BY, BY + 1.2 - k * 0.4, 0, 0.2 + k * 0.2, "b")
    // the external stair at the south-west end, up to the upper floor
    for (let k = 0; k < 10; k++) {
      const x = -BX - 1.0, y = BY - 1.0 - k * 0.45
      box(W, x - 0.6, x + 0.6, y - 0.45, y, k * 0.49, k * 0.49 + 0.2)
    }
    box(W, -BX - 1.6, -BX - 0.4, BY - 7.0, BY - 5.5, 4.7, 4.9) // landing
    box(m.trim, -BX - 1.6, -BX - 1.55, BY - 5.5, BY - 0.5, 1.0, 5.6, 'tb')
  }
  return m
}

// ---- write ----------------------------------------------------------------
function save(det: boolean) {
  const m = build(det)
  const parts = [
    { part: m.white, material: finish('ops-white', 0xf0eee8) },
    { part: m.red, material: finish('tower-red', 0xc9533f) },
    { part: m.win, material: PALETTE.window },
    { part: m.glaze, material: windowVariant(2, 0x93abbd) },
    { part: m.roof, material: { ...PALETTE.roof, color: 0xcfd2d2 } },
    { part: m.trim, material: PALETTE.trim },
  ].filter((x) => x.part.triangles > 0)
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  console.log(parts.map((x) => `${x.material.name}:${x.part.triangles}`).join(' '))
  const glb = writeGlb('Ford Island Control Tower', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING, height: det ? 61.5 : 50.2,
  })
  const [maxT, maxB] = det ? [40000, 1_500_000] : [5000, 250_000]
  if (triangles > maxT || glb.length > maxB) throw new Error(`${ID}${det ? ' detail' : ''}: budget exceeded: ${triangles} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url).pathname
  Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}
if (import.meta.main) { save(false); save(true) }
