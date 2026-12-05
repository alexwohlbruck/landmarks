/**
 * Williams-Sonoma Union Square: the Bullock & Jones Building, 340 Post
 * Street, San Francisco (Reid Brothers; rebuilt after 1906, dated 1912 or
 * 1923 by different sources; the Williams-Sonoma flagship from the 1990s,
 * remodelled round a central atrium), on the north side of Union Square:
 * procedural, CC0-1.0, no textures.
 * bun generators/sf-williams-sonoma-union-square.ts
 *
 * Writes models/sf-williams-sonoma-union-square.glb (low) and
 * models/sf-williams-sonoma-union-square.detail.glb (detail: the
 * balusters, dentils, the canopy's beams, window mullions, the
 * balconettes' rails on posts, pilaster flutes, the storefront's frames).
 *
 * Map frame: x east, y north, z up, metres, turned to BEARING 351.5 (the
 * Union Square grid; Post Street is model south). Anchor: the area
 * centroid of way/148758720, lng -122.4075084, lat 37.7886999. z = 0 is
 * the Post Street sidewalk at the front's east corner, the lowest ground
 * under the footprint (Post falls about 0.3 m across the front). OSM sits
 * about 2.3 m west of the 2023 lidar here, so lidar was read 2.3 m east of
 * each OSM point.
 *
 * What makes it this building, and how each is drawn
 * - A narrow four-storey white classical front, 11.6 m wide, between
 *   Tiffany's granite tower and Apple's annex.
 * - Four giant pilasters with capitals through the third and fourth
 *   floors, three bays of tall dark-framed windows, each under a dark
 *   brown striped awning (drawn plain dark brown), the fourth-floor ones with balconettes.
 * - A deep frieze (the store's name in gold between two gold wreaths:
 *   the wreaths are drawn, the letters are not), a dentilled cornice and
 *   a balustrade with pedestals over the pilasters.
 * - The low second-floor band of three wide multi-pane windows over a
 *   white box canopy (OSM's building=roof way/1261913582) and the
 *   storefront: two display windows, the recessed doors, a dark side door.
 * - On the roof: a long hipped glass skylight over the atrium rising
 *   above the balustrade, and the taller back block with a penthouse.
 *
 * Evidence
 * - OSM (ODbL): way/148758720 (building=commercial, height 17, "Williams-
 *   Sonoma", 340 Post Street; disused:shop=houseware, checked April
 *   2026); way/1261913582 (building=roof, layer 1): the canopy over the
 *   sidewalk, 11.7 x 2.8 m. way/148758721 (building:part) is 45 m west,
 *   inside the Saks/Tiffany block, and is not part of this building.
 * - SF parcels (data.sf.gov acdm-wktn): lot 0295005, 340 Post St, 11.5 m
 *   wide, from Post back to the Sutter Street lots.
 * - Lidar: USGS 3DEP CA_SanFrancisco_1_B23 (2023), 0.5 m grid, above
 *   z = 0: balustrade 18.7, cornice front 17.5, canopy top 3.8, roof
 *   behind the balustrade 16.7, skylight crest 19.9 running front to back
 *   down the middle (8 m wide), back block 20.4 from 26 m behind the
 *   front, penthouse 23.0.
 * - Photos (all evidence):
 *   "Union Square, San Francisco December 2016.jpg", Dllu, CC BY-SA 4.0,
 *     Wikimedia Commons: the whole front head-on from Macy's, with the
 *     skylight, the penthouse and the annex beside it; every height in
 *     the front was scaled from it (52 px/m on the 3840 px file)
 *     https://commons.wikimedia.org/wiki/File:Union_Square,_San_Francisco_December_2016.jpg
 *   "2017 Union Square San Francisco 2.jpg", Beyond My Ken, CC BY-SA 4.0:
 *     the front by day from the south-west: white paint, striped
 *     awnings, wreaths, balustrade
 *     https://commons.wikimedia.org/wiki/File:2017_Union_Square_San_Francisco_2.jpg
 *   "Williams-Sonoma flagship store SF exterior.JPG", BrokenSphere, CC BY
 *     3.0: the canopy's beamed soffit, the storefront's dark wood frames
 *     and granite base, the doors (no. 340)
 *     https://commons.wikimedia.org/wiki/File:Williams-Sonoma_flagship_store_SF_exterior.JPG
 *   "Tiffany, 5th Avenue, Williams-Sonoma", ping ping, CC BY-SA 2.0,
 *     Flickr (via Openverse): the front about 2005, with its neighbours
 *     https://www.flickr.com/photos/64004769@N00/57700858
 * - Published: Bullock & Jones Building, Reid & Reid (NoeHill, San
 *   Francisco architects); a registered historic landmark adapted with a
 *   central atrium (Simpson Gumpertz & Heger); Williams-Sonoma flagship
 *   remodel by Hannum Associates (Swinerton).
 *   https://noehill.com/architects/reid_brothers/340_post.asp
 * - Measured: plan (OSM, parcel), the heights above (lidar).
 * - Estimated from the Dllu photo: storefront 2.65, floor-2 windows 4.0-
 *   5.4, pilaster pedestal band 5.65-6.7, capitals 14.9-15.45, frieze
 *   15.85-16.7, cornice 16.7-17.3; pilasters 1.22 m, bays 2.25 m;
 *   windows 6.95-9.1 and 11.1-13.6.
 * - Invented/simplified: the back (north) wall, seen only from the
 *   courtyard behind, is plain; the penthouse and the rooftop stair are
 *   boxes; the lettering is left out (not a famous sign).
 * - Look-only references: birdphone's Flickr photos (CC BY-NC-SA) were
 *   seen in the search and not used.
 * - Doubts: the skylight's exact plan; the back block's windows; the
 *   store's closure (OSM disused:shop) does not change the building.
 *
 * Night: the front is floodlit (Dllu photo), the windows and the
 * storefront glow.
 */
import { Part, type V3, type MaterialSpec } from './mesh'
import { writeModel } from './london-buckingham-palace'
import { welded } from './berlin-kit'
import { mat } from './berlin-konzerthaus'
import { capPoly, wallsPoly, type XY } from './dc-national-cathedral'

export const ID = 'sf-williams-sonoma-union-square'
export const BEARING = 351.5

// Plan (OSM, model frame).
const PLAN: XY[] = [[-6.03, 21.29], [2.19, 21.36], [2.23, 18.05], [5.71, 18.08], [6.2, -20.45], [-5.42, -20.45], [-5.77, -1.88]]
const F = -20.45, XL = -5.42, XR = 6.2, XC = (XL + XR) / 2

// Heights (lidar and the photo, above z = 0).
const Z = {
  shop: 2.65, canopy: 3.75, w2a: 4.0, w2b: 5.4, ped0: 5.65, ped1: 6.7, w3a: 6.95, w3b: 9.1, w4a: 11.1, w4b: 13.6,
  cap0: 14.9, cap1: 15.45, fr0: 15.85, cor0: 16.7, cor1: 17.3, bal1: 18.65, deck: 16.7, back: 20.4, pent: 23.0,
}

// ---------------------------------------------------------------------------
const rect = (x0: number, y0: number, x1: number, y1: number, z: number): V3[] => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]
function box(p: Part, x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, bottom = false) {
  p.loft([rect(x0, y0, x1, y1, z0), rect(x0, y0, x1, y1, z1)])
  p.cap(rect(x0, y0, x1, y1, z1), true)
  if (bottom) p.cap(rect(x0, y0, x1, y1, z0), false)
}
const oct = (x0: number, y0: number, x1: number, y1: number, c: number, z: number): V3[] => [
  [x0 + c, y0, z], [x1 - c, y0, z], [x1, y0 + c, z], [x1, y1 - c, z], [x1 - c, y1, z], [x0 + c, y1, z], [x0, y1 - c, z], [x0, y0 + c, z],
]
/** A box with chamfered vertical and top edges (and bottom, if under = true). */
function bbox(p: Part, x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, c = 0.3, under = false) {
  c = Math.min(c, (x1 - x0) / 3, (y1 - y0) / 3, (z1 - z0) / 2.5)
  const t = oct(x0 + c, y0 + c, x1 - c, y1 - c, c * 0.4, z1)
  if (under) {
    const b = oct(x0 + c, y0 + c, x1 - c, y1 - c, c * 0.4, z0)
    p.loft([b, oct(x0, y0, x1, y1, c, z0 + c), oct(x0, y0, x1, y1, c, z1 - c), t])
    p.cap(b, false)
  } else p.loft([oct(x0, y0, x1, y1, c, z0), oct(x0, y0, x1, y1, c, z1 - c), t])
  p.cap(t, true)
}
/** A flat panel on the front (facing -y), lifted d off the plane y = at. */
function front(p: Part, at: number, a0: number, a1: number, z0: number, z1: number, d = 0.03) {
  p.quad([a0, at - d, z0], [a1, at - d, z0], [a1, at - d, z1], [a0, at - d, z1])
}
/** A disc on the front (a wreath roundel). */
function disc(p: Part, at: number, cx: number, cz: number, r: number, n = 10) {
  const pts = Array.from({ length: n }, (_, i) => [cx + r * Math.cos((2 * Math.PI * i) / n), at, cz + r * Math.sin((2 * Math.PI * i) / n)] as V3)
  for (let i = 1; i < n - 1; i++) { p.tri(pts[0], pts[i + 1], pts[i]); p.tri(pts[0], pts[i], pts[i + 1]) }
}
/** A striped canvas awning over a window: sloping top, side cheeks, valance. */
function awning(p: Part, a0: number, a1: number, ztop: number, drop: number, depth: number) {
  const zb = ztop - drop, y0 = F - 0.05, y1 = F - depth
  const A: V3 = [a0, y0, ztop], B: V3 = [a1, y0, ztop], C: V3 = [a1, y1, zb], D: V3 = [a0, y1, zb]
  p.quad(D, C, B, A); p.quad(A, B, C, D) // both sides: it is seen from below
  const v = 0.28
  const C2: V3 = [a1, y1, zb - v], D2: V3 = [a0, y1, zb - v]
  p.quad(D2, C2, C, D); p.quad(D, C, C2, D2)
  for (const [x, s] of [[a0, -1], [a1, 1]] as Array<[number, number]>) {
    const t: V3[] = [[x, y0, ztop], [x, y1, zb], [x, y1, zb - v], [x, y0, ztop - drop * 0.35]]
    if (s > 0) { p.quad(t[0], t[3], t[2], t[1]) } else { p.quad(t[0], t[1], t[2], t[3]) }
    if (s > 0) { p.quad(t[0], t[1], t[2], t[3]) } else { p.quad(t[0], t[3], t[2], t[1]) }
  }
}

function build(hi: boolean) {
  const paint = new Part(), win = new Part(), frame = new Part(), canvas = new Part(), roof = new Part(), glass = new Part()

  // ===== Body ================================================================
  // The front part up to the roof deck, the front wall up to the balustrade.
  wallsPoly(paint, PLAN, 0, Z.deck)
  // Roof deck inside the plan (the back block covers its rear).
  capPoly(roof, PLAN.map(([x, y]) => [x, Math.min(y, 6.5)] as XY).filter((p, i, a) => i === 0 || p[0] !== a[i - 1][0] || p[1] !== a[i - 1][1]), Z.deck, true)
  // Back block from 6.5 m north to the rear, and its penthouse.
  const BACK: XY[] = [[-5.97, 6.5], [6.05, 6.5], [5.71, 18.08], [2.23, 18.05], [2.19, 21.36], [-6.03, 21.29]]
  wallsPoly(paint, BACK, Z.deck, Z.back)
  capPoly(roof, BACK, Z.back, true)
  bbox(paint, -4.7, 13.0, Z.back, -0.7, 19.5, Z.pent, 0.25)
  box(roof, 1.0, 8.5, Z.back, 4.5, 12.0, Z.back + 1.3) // plant
  // The front wall's thickness above the deck: the parapet behind the balustrade.
  box(paint, XL, F, Z.deck, XR, F + 0.4, Z.cor1)

  // ===== Front: pilasters, bays, windows, awnings =============================
  const PW = 1.22, BW = (XR - XL - 4 * PW) / 3
  const pil = [0, 1, 2, 3].map((k) => XL + k * (PW + BW))
  // The plain wall of the front (y = F) is the body wall; everything else sits on it.
  // Pedestal band under the pilasters, the frieze's architrave, the frieze.
  bbox(paint, XL, F - 0.12, Z.ped0, XR, F + 0.3, Z.ped1, 0.08)
  bbox(paint, XL, F - 0.12, Z.cap1, XR, F + 0.3, Z.fr0, 0.06)
  // Pilasters and capitals.
  for (const x of pil) {
    bbox(paint, x, F - 0.22, Z.ped1, x + PW, F + 0.2, Z.cap0, 0.1)
    bbox(paint, x - 0.08, F - 0.34, Z.cap0, x + PW + 0.08, F + 0.2, Z.cap1, 0.1)
    if (hi) for (let k = 1; k <= 3; k++) {
      const fx = x + (PW * k) / 4
      box(roof, fx - 0.035, F - 0.235, Z.ped1 + 0.5, fx + 0.035, F - 0.2, Z.cap0 - 0.4)
    }
  }
  // Bays: the third- and fourth-floor windows, a sill ledge, awnings, balconettes.
  for (let b = 0; b < 3; b++) {
    const a0 = pil[b] + PW + 0.12, a1 = pil[b + 1] - 0.12
    for (const [z0, z1] of [[Z.w3a, Z.w3b], [Z.w4a, Z.w4b]]) {
      front(frame, F, a0, a1, z0, z1, 0.02)
      front(win, F, a0 + 0.12, a1 - 0.12, z0 + 0.12, z1 - 0.12, 0.04)
      if (hi) {
        for (const t of [1 / 3, 2 / 3]) { const x = a0 + (a1 - a0) * t; box(frame, x - 0.04, F - 0.08, z0 + 0.12, x + 0.04, F - 0.02, z1 - 0.12) }
        box(frame, a0 + 0.12, F - 0.08, z1 - 0.62, a1 - 0.12, F - 0.02, z1 - 0.54)
      }
      bbox(paint, a0 - 0.08, F - 0.25, z0 - 0.16, a1 + 0.08, F + 0.1, z0, 0.05)
    }
    awning(canvas, a0 - 0.05, a1 + 0.05, Z.w3b + 1.25, 1.1, 0.75)
    awning(canvas, a0 - 0.05, a1 + 0.05, Z.w4b + 1.15, 1.05, 0.75)
    // Fourth-floor balconette.
    if (hi) {
      const yb = F - 0.38
      box(frame, a0, yb - 0.03, Z.w4a + 0.75, a1, yb + 0.03, Z.w4a + 0.82)
      box(frame, a0, yb - 0.02, Z.w4a + 0.12, a1, yb + 0.02, Z.w4a + 0.17)
      for (let k = 0; k <= 8; k++) { const x = a0 + ((a1 - a0) * k) / 8; box(frame, x - 0.02, yb - 0.02, Z.w4a, x + 0.02, yb + 0.02, Z.w4a + 0.8) }
      bbox(paint, a0, F - 0.42, Z.w4a - 0.2, a1, F, Z.w4a, 0.05)
    } else {
      // A solid low rail in the low model reads as the balconette's band.
      box(frame, a0, F - 0.4, Z.w4a - 0.05, a1, F - 0.3, Z.w4a + 0.55)
    }
  }
  // Wreaths at the frieze's ends (in the awnings' dark bronze-brown).
  for (const x of [XL + 0.62, XR - 0.62]) disc(canvas, F - 0.16, x, (Z.fr0 + Z.cor0) / 2, 0.32, hi ? 14 : 10)
  // Cornice in two tiers, and dentils under its crown.
  bbox(paint, XL - 0.05, F - 0.3, Z.cor0, XR + 0.0, F + 0.3, Z.cor0 + 0.25, 0.08)
  bbox(paint, XL - 0.05, F - 0.62, Z.cor0 + 0.25, XR + 0.0, F + 0.3, Z.cor1, 0.14, true)
  if (hi) for (let x = XL + 0.15; x < XR - 0.1; x += 0.3) box(paint, x, F - 0.42, Z.cor0 + 0.12, x + 0.15, F - 0.3, Z.cor0 + 0.25)
  // Balustrade: plinth, pedestals over the pilasters, balusters, coping.
  const BY0 = F, BY1 = F + 0.4
  box(paint, XL, BY0, Z.cor1, XR, BY1, Z.cor1 + 0.25)
  bbox(paint, XL - 0.03, BY0 - 0.08, Z.bal1 - 0.2, XR, BY1 + 0.05, Z.bal1, 0.05)
  for (const x of pil) {
    const c = x + PW / 2
    box(paint, c - 0.42, BY0 - 0.04, Z.cor1, c + 0.42, BY1, Z.bal1 - 0.2)
  }
  for (let b = 0; b < 3; b++) {
    const a0 = pil[b] + PW / 2 + 0.42, a1 = pil[b + 1] + PW / 2 - 0.42
    if (hi) {
      const n = Math.round((a1 - a0) / 0.3)
      for (let k = 0; k < n; k++) {
        const x = a0 + ((a1 - a0) * (k + 0.5)) / n
        box(paint, x - 0.07, BY0 + 0.08, Z.cor1 + 0.25, x + 0.07, BY0 + 0.22, Z.bal1 - 0.2)
      }
    } else {
      // Low model: a recessed panel, so the balustrade reads as open.
      box(roof, a0, BY0 + 0.15, Z.cor1 + 0.25, a1, BY0 + 0.2, Z.bal1 - 0.2)
    }
  }

  // ===== Second-floor band, canopy, storefront ================================
  for (let k = 0; k < 3; k++) {
    const w = 3.08, g = (XR - XL - 3 * w) / 4 // three groups across the front
    const a0 = XL + g + k * (w + g), a1 = a0 + w
    front(frame, F, a0, a1, Z.w2a, Z.w2b, 0.02)
    front(win, F, a0 + 0.1, a1 - 0.1, Z.w2a + 0.1, Z.w2b - 0.1, 0.04)
    if (hi) {
      for (let m = 1; m < 6; m++) { const x = a0 + 0.1 + ((a1 - a0 - 0.2) * m) / 6; box(frame, x - 0.03, F - 0.07, Z.w2a + 0.1, x + 0.03, F - 0.02, Z.w2b - 0.1) }
      box(frame, a0 + 0.1, F - 0.07, (Z.w2a + Z.w2b) / 2 - 0.03, a1 - 0.1, F - 0.02, (Z.w2a + Z.w2b) / 2 + 0.03)
    }
  }
  bbox(paint, XL, F - 0.14, Z.w2a - 0.25, XR, F + 0.2, Z.w2a - 0.08, 0.05)
  // The box canopy over the sidewalk (OSM building=roof), its soffit beams.
  const CY = F - 2.8
  bbox(paint, XL, CY, Z.shop, XR, F + 0.05, Z.canopy, 0.12, true)
  if (hi) for (let x = XL + 0.6; x < XR - 0.3; x += 1.3) box(paint, x - 0.08, CY + 0.15, Z.shop - 0.18, x + 0.08, F, Z.shop, true)
  // Storefront: piers, two display windows, the recessed doors, the dark door.
  const S = { w0: XL + 0.55, w1: -1.0, d0: -1.0, d1: 0.95, v0: 0.95, v1: 4.1, x0: 4.1, x1: 5.2 }
  for (const [a0, a1] of [[S.w0, S.w1], [S.v0, S.v1]]) {
    front(frame, F, a0, a1, 0, Z.shop - 0.05, 0.03)
    front(win, F, a0 + 0.12, a1 - 0.12, 0.55, Z.shop - 0.2, 0.05)
    front(roof, F, a0, a1, 0, 0.5, 0.05) // granite base
    if (hi) box(frame, (a0 + a1) / 2 - 0.04, F - 0.1, 0.55, (a0 + a1) / 2 + 0.04, F - 0.04, Z.shop - 0.2)
  }
  // Recessed entrance: lit doors 1 m back, with reveals.
  win.quad([S.d0, F + 1.0, 0], [S.d1, F + 1.0, 0], [S.d1, F + 1.0, Z.shop - 0.1], [S.d0, F + 1.0, Z.shop - 0.1])
  frame.quad([S.d0, F, 0], [S.d0, F + 1.0, 0], [S.d0, F + 1.0, Z.shop - 0.1], [S.d0, F, Z.shop - 0.1])
  frame.quad([S.d1, F + 1.0, 0], [S.d1, F, 0], [S.d1, F, Z.shop - 0.1], [S.d1, F + 1.0, Z.shop - 0.1])
  frame.quad([S.d0, F, Z.shop - 0.1], [S.d0, F + 1.0, Z.shop - 0.1], [S.d1, F + 1.0, Z.shop - 0.1], [S.d1, F, Z.shop - 0.1])
  front(frame, F, S.x0, S.x1, 0, Z.shop - 0.15, 0.04)

  // ===== Roof: the hipped glass skylight over the atrium ======================
  const KX0 = XC - 3.8, KX1 = XC + 3.8, KY0 = -17.2, KY1 = 4.5, KZ = 18.0, RZ = 19.9
  box(paint, KX0, KY0, Z.deck, KX1, KY1, KZ)
  {
    const r0: V3 = [XC, KY0 + 3.0, RZ], r1: V3 = [XC, KY1 - 3.0, RZ]
    const a: V3 = [KX0, KY0, KZ], b: V3 = [KX1, KY0, KZ], c: V3 = [KX1, KY1, KZ], d: V3 = [KX0, KY1, KZ]
    glass.tri(a, b, r0); glass.tri(c, d, r1)
    glass.quad(b, c, r1, r0); glass.quad(d, a, r0, r1)
    if (hi) {
      // Glazing ribs on the long slopes.
      for (let k = 1; k < 8; k++) {
        const y = KY0 + 3.0 + ((KY1 - KY0 - 6.0) * k) / 8
        for (const s of [-1, 1]) {
          const p0: V3 = [XC + s * 3.8, y, KZ], p1: V3 = [XC, y, RZ]
          const n = 0.05, q: V3[] = [[p0[0], y - n, p0[2] + 0.02], [p1[0], y - n, p1[2] + 0.02], [p1[0], y + n, p1[2] + 0.02], [p0[0], y + n, p0[2] + 0.02]]
          frame.quad(q[0], q[1], q[2], q[3]); frame.quad(q[3], q[2], q[1], q[0])
        }
      }
      box(frame, XC - 0.06, KY0 + 3.0, RZ - 0.02, XC + 0.06, KY1 - 3.0, RZ + 0.06)
    }
  }

  const lit = (p: V3, n: V3) => (n[1] < -0.5 && p[2] < Z.cor1 + 0.1 && p[1] < F + 0.5 ? 0.5 + 0.5 * Math.min(1, p[2] / 8) : 0)
  return [
    { part: welded(paint), material: { ...mat('ws-paint', 0xf2ede3), floodlight: lit } },
    { part: welded(win), material: mat('window', 0x64798a, 0.35) },
    { part: welded(frame), material: mat('ws-frame', 0x6e5a49) },
    { part: welded(canvas), material: mat('ws-awning', 0x5b4636) },
    { part: welded(roof), material: mat('roof', 0x9da6ad) },
    { part: welded(glass), material: { ...mat('glass', 0xa4c4d9, 0.24), doubleSided: true } },
  ] as Array<{ part: Part; material: MaterialSpec }>
}

if (import.meta.main) {
  const extras = { landmark: 'Williams-Sonoma Union Square (Bullock & Jones Building)', bearing: BEARING, osm: 'way/148758720' }
  writeModel('Williams-Sonoma Union Square', ID, build(false), extras, 5000)
  writeModel('Williams-Sonoma Union Square', ID, build(true), extras, 40000, `${ID}.detail`)
}
