/**
 * Japan Center West (the former Kintetsu Mall), Post Street between Webster
 * Street and the Peace Plaza, Japantown, San Francisco. Part of Minoru
 * Yamasaki's Japan Center (with Yoshiro Taniguchi; opened 1968). Original
 * procedural geometry, CC0-1.0.
 * bun generators/sf-japan-center-west.ts   (writes the low and the detail GLB)
 *
 * Frame: built square to the Western Addition street grid, x along Post and
 * Geary (east-north-east, +x towards the Peace Plaza), y along Webster
 * (north-north-west, +y towards Post Street), z up, metres. The placement
 * turns it by BEARING 350.7°, the angle of the OSM outline's Webster and
 * plaza walls (9.3° anticlockwise of north). Origin = the area centroid of
 * OSM way/28825642. y = 0 is the lowest ground under the footprint, 41.3 m
 * NAVD88 (lidar ground at Webster and Geary, the south-west corner).
 *
 * Identity, each tied to the photos below:
 *  1. A long, low, flat-roofed box, two storeys on Geary and Webster and one
 *     on the plaza and the east end of Post (the site rises 5 m to the east),
 *     drawn in Yamasaki's Japan Center vocabulary: plain white upper panels
 *     between dark grey piers, a dark spandrel band over the shopfronts, and a
 *     deep dark fascia with beam ends over every pier (Pi.1415926535, Geary
 *     east of Webster, 2020; the same on the bridge and the Kinokuniya
 *     Building: Ken Lund 2006, BrokenSphere 2009).
 *  2. The raised skylight roof: an H-shaped plateau with a glazed clerestory
 *     all round and N-S glazed ridges every ~5.8 m, lit at night (KidAd 2016
 *     and goatling 2016 aerials from the east; Wilson Hui / mescon night
 *     view from the Hotel Kabuki).
 *  3. The plaza front facing the Peace Pagoda: one storey under the fascia,
 *     the glazed main entrance with the red JAPAN CENTER sign over it, two
 *     round medallions on the wall to its south, shopfronts behind the trees
 *     to the south and a blank wall to the north (KidAd 2016).
 *  4. The Geary front: shopfronts raised a few steps over the sidewalk, lit
 *     shop signs on the dark band, and the PARK blade sign by the garage
 *     entrance at the east end (Pi.1415926535 2020).
 *
 * Evidence
 * - OSM way/28825642 "Japan Center West" (building=yes, shop=mall, no height;
 *   min_level -1, max_level 1). Plan to 0.1 m in the turned frame: x -55.6 to
 *   39.5, y -26.0 to 30.4, with the 27 x 8.5 m notch at Webster and Geary
 *   (x < -28.2, y < -17.5) where the Webster Street footbridge over Geary
 *   lands. OSM draws the Geary wall 1.2 m skewed (y -25.4 to -26.6); the lidar
 *   edge sits at -25.5 to -26.5, drawn here straight at -26.0.
 *   way/996750988 (indoor room 340, ex-Anderson Bakery) lies inside the
 *   outline: replaced. way/996538299 (Chameleon Vintage, ex-SF Taiko Dojo)
 *   is a room at the east end of the Webster Street Bridge, outside this
 *   outline: it belongs to sf-webster-street-bridge, not here.
 * - USGS 3DEP lidar CA_SanFrancisco_1_B23 (2023 flight), 0.5 m grid read in
 *   the turned frame (ground_min 40.27 m): main roof 50.7 m NAVD88 (9.45
 *   here), roof edge 51.0 (9.7); the skylight plateau 52.7 (11.4) over x -50
 *   to 30 in the H plan below; glazed ridges 53.4 (12.1), 1.5 m wide, at the
 *   x positions in RIDGES (two are missing where the lidar shows none).
 *   Ground: Post 41.2 at Webster to 45.4 at the plaza (0.9 to 5.1 here),
 *   Geary 41.3 to 43.3 (0 to 2), Webster 41.3 to 42.3, the plaza 47.1 (5.8).
 * - Map terrain (Mapterhorn) agrees with the lidar ground to 0.3 m; it shows
 *   no podium under the building.
 * - Published: Japan Center, Minoru Yamasaki with Yoshiro Taniguchi, opened
 *   28 March 1968 (Wikipedia "Japantown, San Francisco"; the 1965 Redevelopment
 *   Agency brochure model, public domain on Commons). Kintetsu Mall renamed
 *   Japan Center West after 2006 (Wikipedia).
 * - Photos (Commons / Flickr, all EVIDENCE):
 *   "Geary Boulevard east of Webster Street, December 2020.jpg" and
 *   "Webster Street footbridge at Geary Boulevard, December 2020.jpg"
 *   (Pi.1415926535, CC BY-SA 4.0): the Geary front, bays, colours, signs;
 *   the south-west corner. "JapanTown2016.jpg" (KidAd, CC BY-SA 4.0): the
 *   plaza front and the roof from the east. "IMG 4302 fix (30745068715).jpg"
 *   (goatling, CC BY-SA 2.0): the roof from the east. "Japantown at Night
 *   (3888292034).jpg" and "Japan Town, San Francisco at night
 *   (3249046316).jpg" (Justin Ennis; DieselDemon, CC BY 2.0) and Flickr
 *   7689406078 "View from Hotel Kabuki" (mescon, CC BY 2.0): the lit
 *   skylights at night. Flickr 15762184395 "Japantown San Francisco" (Wilson
 *   Hui, CC BY 2.0): Post and Webster at night, lit shopfronts and sign.
 *   Flickr 206312001 "Skyway in the Japan Center" (Ken Lund, CC BY-SA 2.0)
 *   and "Kinokuniya Building, Japan Center Post Street side 1.JPG"
 *   (BrokenSphere, CC BY-SA 3.0): the shared facade vocabulary.
 * Estimated from the photos: bay width (~6 m; 11 bays on Geary east of the
 *   notch), pier width 1.0 m, the band (4.4-5.3) and fascia (8.9-9.7)
 *   levels, beam ends, the Geary shop floor 1.8 m (stairs up at the west
 *   end), the plaza entrance (y 11-17), sign and medallion sizes, the PARK
 *   sign. Colours: white panels #f3f1eb, dark piers and fascia #5d6064 (the
 *   photo's mottled dark grey pulled lighter), roof #e4e2db (weathered
 *   white membrane in the aerials).
 * Invented / doubts: no licensed photo shows the Post Street front of this
 *   building; it is drawn with the same bays, band and shopfronts as Geary
 *   and the Kinokuniya Building's Post front, with no signs. The Webster
 *   front is seen only obliquely (2020 footbridge photo). Shop signs on Geary
 *   are generic lit boxes. The skylight ridges' exact section is not seen;
 *   drawn as small gabled lanterns with glazed sides.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

type XY = [number, number]
const BEARING = 350.7
const ANCHOR = { lng: -122.4304698, lat: 37.7851075 }

// Levels (metres above the model's base)
const ROOF = 9.45, FASCIA0 = 8.9, FASCIA1 = 9.7, BAND0 = 4.4, BAND1 = 5.3
const RR = 11.4, RIDGE = 12.1
// The outline, counter-clockwise from above.
const X0 = -55.6, X1 = 39.5, Y0 = -26.0, Y1 = 30.4, NX = -28.2, NY = -17.5
const OUTLINE: XY[] = [[X0, NY], [NX, NY], [NX, Y0], [X1, Y0], [X1, Y1], [X0, Y1]]

// Ground under each front, from the lidar
const gN = (x: number) => 0.9 + (4.2 * (x + 60)) / 100
const gS = (x: number) => Math.max(0, (2.0 * (x + 60)) / 95)
const gW = (y: number) => Math.max(0, (1.0 * (y + 28)) / 60)
const gE = (y: number) => (y > -24 ? 5.8 : 2.3)

function build(D: boolean) {
  const wall = new Part(), frame = new Part(), roof = new Part(), win = new Part(), ent = new Part(), neon = new Part()

  /** A quad, wound to face `n`. */
  const q = (p: Part, a: V3, b: V3, c: V3, d: V3, n: V3) => {
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
    const g = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]
    if (g[0] * n[0] + g[1] * n[1] + g[2] * n[2] >= 0) p.quad(a, b, c, d)
    else p.quad(a, d, c, b)
  }
  const t3 = (p: Part, a: V3, b: V3, c: V3, n: V3) => {
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
    const g = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]
    if (g[0] * n[0] + g[1] * n[1] + g[2] * n[2] >= 0) p.tri(a, b, c)
    else p.tri(a, c, b)
  }
  const UP: V3 = [0, 0, 1], DOWN: V3 = [0, 0, -1]
  const rectTop = (p: Part, x0: number, x1: number, y0: number, y1: number, z: number, n = UP) =>
    q(p, [x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z], n)

  type Face = { a: XY; t: XY; n: XY; len: number }
  const face = (a: XY, b: XY): Face => {
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / len, (b[1] - a[1]) / len]
    return { a, t, n: [t[1], -t[0]], len }
  }
  const at = (f: Face, s: number, d: number, z: number): V3 => [f.a[0] + f.t[0] * s + f.n[0] * d, f.a[1] + f.t[1] * s + f.n[1] * d, z]
  const N3 = (f: Face, k = 1): V3 => [f.n[0] * k, f.n[1] * k, 0]
  const T3 = (f: Face, k = 1): V3 => [f.t[0] * k, f.t[1] * k, 0]
  /** A flat panel on a face. */
  const panel = (p: Part, f: Face, s0: number, s1: number, z0: number, z1: number, d = 0.05) =>
    q(p, at(f, s0, d, z0), at(f, s1, d, z0), at(f, s1, d, z1), at(f, s0, d, z1), N3(f))
  /** A box standing out from a face, its outer vertical edges chamfered by `ch`. */
  function relief(p: Part, f: Face, s0: number, s1: number, d1: number, z0: number, z1: number, ch = 0, under = false) {
    const prof: [number, number][] = ch > 0
      ? [[s0, 0], [s0, d1 - ch], [s0 + ch, d1], [s1 - ch, d1], [s1, d1 - ch], [s1, 0]]
      : [[s0, 0], [s0, d1], [s1, d1], [s1, 0]]
    for (let i = 0; i < prof.length - 1; i++) {
      const [sa, da] = prof[i], [sb, db] = prof[i + 1]
      // outward normal of this profile segment, in face terms
      const ds = sb - sa, dd = db - da
      const nn: V3 = [f.t[0] * dd - f.n[0] * ds, f.t[1] * dd - f.n[1] * ds, 0]
      // the segment runs s0 -> s1 round the outside, so its outside is to the right
      q(p, at(f, sa, da, z0), at(f, sb, db, z0), at(f, sb, db, z1), at(f, sa, da, z1), [-nn[0], -nn[1], 0])
    }
    const top = prof.map(([s, d]) => at(f, s, d, z1)), bot = prof.map(([s, d]) => at(f, s, d, z0))
    for (let i = 1; i < top.length - 1; i++) t3(p, top[0], top[i], top[i + 1], UP)
    if (under) for (let i = 1; i < bot.length - 1; i++) t3(p, bot[0], bot[i], bot[i + 1], DOWN)
  }

  const faces = OUTLINE.map((a, i) => face(a, OUTLINE[(i + 1) % OUTLINE.length]))
  const groundAt = (f: Face, s: number) => {
    const [x, y] = [f.a[0] + f.t[0] * s, f.a[1] + f.t[1] * s]
    if (f.n[1] < -0.5) return gS(x)
    if (f.n[1] > 0.5) return gN(x)
    if (f.n[0] > 0.5) return gE(y)
    return x < -50 ? gW(y) : gS(x)
  }

  // ---- walls: white, down to the base (they run into the slope uphill)
  for (const f of faces) q(wall, at(f, 0, 0, 0), at(f, f.len, 0, 0), at(f, f.len, 0, FASCIA0), at(f, 0, 0, FASCIA0), N3(f))

  // ---- the main roof and the fascia ring (a parapet lip, a deep soffit and a
  // chamfered outer edge)
  rectTop(roof, X0, NX, NY, Y1, ROOF)
  rectTop(roof, NX, X1, Y0, Y1, ROOF)
  const offset = (poly: XY[], d: number): XY[] => poly.map((v, i) => {
    const fa = faces[(i - 1 + poly.length) % poly.length], fb = faces[i]
    return [v[0] + d * (fa.n[0] + fb.n[0]), v[1] + d * (fa.n[1] + fb.n[1])]
  })
  const LIN = offset(OUTLINE, -0.3), LO = offset(OUTLINE, 0.9), LC = offset(OUTLINE, 0.62)
  const n = OUTLINE.length
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, f = faces[i], nn = N3(f)
    const P = (L: XY[], k: number, z: number): V3 => [L[k][0], L[k][1], z]
    q(frame, P(OUTLINE, i, FASCIA0), P(LO, i, FASCIA0), P(LO, j, FASCIA0), P(OUTLINE, j, FASCIA0), DOWN)
    q(frame, P(LO, i, FASCIA0), P(LO, j, FASCIA0), P(LO, j, 9.42), P(LO, i, 9.42), nn)
    q(frame, P(LO, i, 9.42), P(LO, j, 9.42), P(LC, j, FASCIA1), P(LC, i, FASCIA1), [nn[0], nn[1], 1])
    q(frame, P(LC, i, FASCIA1), P(LC, j, FASCIA1), P(LIN, j, FASCIA1), P(LIN, i, FASCIA1), UP)
    q(frame, P(LIN, i, ROOF - 0.02), P(LIN, j, ROOF - 0.02), P(LIN, j, FASCIA1), P(LIN, i, FASCIA1), N3(f, -1))
  }

  // ---- fronts: piers, beam ends, the dark band, shopfronts
  const DEPTH = 0.3, PW = 1.0
  type Bay = { f: Face; s0: number; s1: number; g: number }
  const bays: Bay[] = []
  faces.forEach((f, fi) => {
    const nb = Math.max(1, Math.round(f.len / 6.1))
    const east = f.n[0] > 0.5
    for (let k = 0; k <= nb; k++) {
      const sc = (f.len * k) / nb
      let s0 = sc - PW / 2, s1 = sc + PW / 2
      if (k === 0) { s0 = -DEPTH; s1 = PW } // wraps the corner
      if (k === nb) { s0 = f.len - PW; s1 = f.len }
      relief(frame, f, s0, s1, DEPTH, 0, FASCIA0, 0.12)
      // beam end through the fascia
      const bc = Math.min(Math.max(sc, 0.45), f.len - 0.45)
      relief(frame, f, bc - 0.28, bc + 0.28, 1.35, 8.45, 9.45, 0.1, true)
      if (k < nb) bays.push({ f, s0: sc + PW / 2, s1: (f.len * (k + 1)) / nb - PW / 2, g: groundAt(f, (sc + (f.len * (k + 1)) / nb) / 2) })
    }
    // the dark spandrel band over the shopfronts (sunk below the plaza on the east)
    if (!east) relief(frame, f, 0, f.len, 0.14, BAND0, BAND1)
    void fi
  })

  const mullions = (f: Face, s0: number, s1: number, z0: number, z1: number, lights: number, transom = true) => {
    if (!D) return
    for (let k = 1; k < lights; k++) {
      const s = s0 + ((s1 - s0) * k) / lights
      relief(frame, f, s - 0.08, s + 0.08, 0.1, z0, z1)
    }
    if (transom && z1 - z0 > 2.2) relief(frame, f, s0, s1, 0.1, z1 - 0.7, z1 - 0.56)
    // sill and head
    relief(frame, f, s0 - 0.08, s1 + 0.08, 0.12, z0 - 0.12, z0)
    relief(frame, f, s0 - 0.08, s1 + 0.08, 0.12, z1, z1 + 0.12)
  }

  for (const b of bays) {
    const { f } = b
    const east = f.n[0] > 0.5
    const s0 = b.s0 + 0.35, s1 = b.s1 - 0.35
    const mid = (b.s0 + b.s1) / 2, y = f.a[1] + f.t[1] * mid
    if (east) {
      // the plaza front: shopfronts south of the medallions, the entrance, a
      // blank wall to the north
      if (y < 1) {
        const z0 = b.g + 0.35, z1 = 8.25
        if (y > -24) { panel(win, f, s0, s1, z0, z1); mullions(f, s0, s1, z0, z1, 3) }
      }
      continue
    }
    const south = f.n[1] < -0.5
    let z0 = Math.max(b.g + 0.35, south ? 1.8 : b.g + 0.35)
    let z1 = 4.2
    if (z1 - z0 < 1.8) { z0 = Math.max(b.g + 0.35, BAND1 + 0.25); z1 = Math.min(z0 + 2.6, 8.4) }
    panel(win, f, s0, s1, z0, z1)
    mullions(f, s0, s1, z0, z1, 3)
  }

  // ---- the plaza front: entrance, sign, medallions
  {
    const f = faces[3] // x = X1, s = y - Y0
    const sOf = (y: number) => y - Y0
    const e0 = sOf(11.2), e1 = sOf(16.8), g = 5.8
    relief(frame, f, e0 - 0.5, e1 + 0.5, 0.12, g, 7.75) // dark surround
    panel(ent, f, e0, e1, g + 0.05, 7.45, 0.17)
    if (D) {
      for (let k = 1; k < 4; k++) relief(frame, f, e0 + ((e1 - e0) * k) / 4 - 0.07, e0 + ((e1 - e0) * k) / 4 + 0.07, 0.22, g, 7.45)
      relief(frame, f, e0, e1, 0.22, g + 2.3, g + 2.42)
    }
    // the JAPAN CENTER sign: a red lit band over the doors
    relief(neon, f, e0 - 0.2, e1 + 0.2, 0.32, 7.8, 8.55, 0.06)
    // two round medallions on the wall south of the entrance
    const segs = D ? 20 : 12
    for (const yc of [3.9, 9.5]) {
      const sc = sOf(yc), zc = 7.0, r = 0.85
      for (let k = 0; k < segs; k++) {
        const a0 = (2 * Math.PI * k) / segs, a1 = (2 * Math.PI * (k + 1)) / segs
        const A = at(f, sc, 0.12, zc), B = at(f, sc + r * Math.cos(a0), 0.12, zc + r * Math.sin(a0)), C = at(f, sc + r * Math.cos(a1), 0.12, zc + r * Math.sin(a1))
        t3(frame, A, B, C, N3(f))
        const B0 = at(f, sc + r * Math.cos(a0), 0, zc + r * Math.sin(a0)), C0 = at(f, sc + r * Math.cos(a1), 0, zc + r * Math.sin(a1))
        const nm: V3 = [f.n[0] * 0 + f.t[0] * Math.cos((a0 + a1) / 2), f.t[1] * Math.cos((a0 + a1) / 2), Math.sin((a0 + a1) / 2)]
        q(frame, B0, C0, C, B, nm)
      }
      if (D) {
        // the ring's raised rim
        for (let k = 0; k < segs; k++) {
          const a0 = (2 * Math.PI * k) / segs, a1 = (2 * Math.PI * (k + 1)) / segs
          const p = (a: number, r2: number, d: number) => at(f, sc + r2 * Math.cos(a), d, zc + r2 * Math.sin(a))
          q(wall, p(a0, 0.62, 0.16), p(a1, 0.62, 0.16), p(a1, 0.5, 0.16), p(a0, 0.5, 0.16), N3(f))
        }
      }
    }
  }

  // ---- Geary: lit shop signs on the band and the PARK blade sign
  {
    const f = faces[2] // y = Y0, s = x - NX
    const sOf = (x: number) => x - NX
    for (const [x0, x1] of [[-26.5, -21.5], [-20.0, -16.8], [-14.0, -8.6], [-2.0, 3.0], [9.5, 14.0]]) relief(ent, f, sOf(x0), sOf(x1), 0.26, BAND0 + 0.12, BAND1 - 0.1, 0.05)
    // the blade: a dark post sticking out from a pier, a red lit panel each side
    const xb = 33.7, s = sOf(xb)
    const bx0 = s - 0.2, bx1 = s + 0.2
    // blade body as a box sticking out along -y (the face normal)
    const pts = (d: number, z: number, ss: number) => at(f, ss, d, z)
    const z0 = 4.2, z1 = 8.2, d0 = 0.3, d1 = 1.6
    q(frame, pts(d0, z0, bx0), pts(d1, z0, bx0), pts(d1, z1, bx0), pts(d0, z1, bx0), T3(f, -1))
    q(frame, pts(d0, z0, bx1), pts(d1, z0, bx1), pts(d1, z1, bx1), pts(d0, z1, bx1), T3(f, 1))
    q(frame, pts(d1, z0, bx0), pts(d1, z0, bx1), pts(d1, z1, bx1), pts(d1, z1, bx0), N3(f))
    q(frame, pts(d0, z1, bx0), pts(d1, z1, bx0), pts(d1, z1, bx1), pts(d0, z1, bx1), UP)
    q(frame, pts(d0, z0, bx0), pts(d1, z0, bx0), pts(d1, z0, bx1), pts(d0, z0, bx1), DOWN)
    for (const [ss, sgn] of [[bx0 - 0.04, -1], [bx1 + 0.04, 1]] as [number, number][])
      q(neon, pts(d0 + 0.15, z0 + 0.25, ss), pts(d1 - 0.12, z0 + 0.25, ss), pts(d1 - 0.12, z1 - 0.3, ss), pts(d0 + 0.15, z1 - 0.3, ss), T3(f, sgn))
  }

  // ---- the raised skylight roof: an H-shaped plateau with a glazed
  // clerestory all round, and glazed N-S ridges on top
  const RRP: XY[] = [[-50, -9], [-16, -9], [-16, -14], [30, -14], [30, 17.5], [17, 17.5], [17, 3.5], [-25, 3.5], [-25, 17.5], [-50, 17.5]]
  const rf = RRP.map((a, i) => face(a, RRP[(i + 1) % RRP.length]))
  for (const f of rf) {
    q(roof, at(f, 0, 0, ROOF - 0.05), at(f, f.len, 0, ROOF - 0.05), at(f, f.len, 0, RR), at(f, 0, 0, RR), N3(f))
    panel(win, f, 0.25, f.len - 0.25, ROOF + 0.25, RR - 0.4, 0.05)
    if (D) {
      const m = Math.max(1, Math.round((f.len - 0.5) / 1.9))
      for (let k = 1; k < m; k++) {
        const s = 0.25 + ((f.len - 0.5) * k) / m
        relief(frame, f, s - 0.06, s + 0.06, 0.1, ROOF + 0.25, RR - 0.4)
      }
      relief(frame, f, 0, f.len, 0.12, RR - 0.4, RR - 0.28)
    }
  }
  // the plateau's membrane reads whiter than the weathered main roof
  rectTop(wall, -50, -25, -9, 17.5, RR)
  rectTop(wall, -25, -16, -9, 3.5, RR)
  rectTop(wall, -16, 17, -14, 3.5, RR)
  rectTop(wall, 17, 30, -14, 17.5, RR)
  const RIDGES = [-43.1, -37.4, -31.8, -26.4, -16.0 + 0.4, -10.3, -4.8, 1.0, 6.8, 17.6, 22.9, 28.4]
  const span = (x: number): [number, number] => (x < -25 ? [-9, 17.5] : x < -16 ? [-9, 3.5] : x < 17 ? [-14, 3.5] : [-14, 17.5])
  const RW = 0.8, RS = RR + 0.55
  for (const xr of RIDGES) {
    const [ya, yb] = span(xr), y0 = ya + 1.0, y1 = yb - 1.0
    // glazed sides
    q(win, [xr - RW, y0, RR], [xr - RW, y1, RR], [xr - RW, y1, RS], [xr - RW, y0, RS], [-1, 0, 0])
    q(win, [xr + RW, y0, RR], [xr + RW, y1, RR], [xr + RW, y1, RS], [xr + RW, y0, RS], [1, 0, 0])
    // gable cap
    q(wall, [xr - RW - 0.1, y0, RS], [xr - RW - 0.1, y1, RS], [xr, y1, RIDGE], [xr, y0, RIDGE], [-0.6, 0, 1])
    q(wall, [xr + RW + 0.1, y0, RS], [xr + RW + 0.1, y1, RS], [xr, y1, RIDGE], [xr, y0, RIDGE], [0.6, 0, 1])
    for (const [yy, s] of [[y0, -1], [y1, 1]] as [number, number][]) {
      q(roof, [xr - RW, yy, RR], [xr + RW, yy, RR], [xr + RW, yy, RS], [xr - RW, yy, RS], [0, s, 0])
      t3(roof, [xr - RW - 0.1, yy, RS], [xr + RW + 0.1, yy, RS], [xr, yy, RIDGE], [0, s, 0])
    }
    if (D) {
      // glazing bars on the ridge sides
      const m = Math.round((y1 - y0) / 2.4)
      for (let k = 1; k < m; k++) {
        const yy = y0 + ((y1 - y0) * k) / m
        for (const sx of [-1, 1]) {
          const xx = xr + sx * (RW + 0.03)
          q(frame, [xx, yy - 0.06, RR], [xx, yy + 0.06, RR], [xx, yy + 0.06, RS], [xx, yy - 0.06, RS], [sx, 0, 0])
        }
      }
    }
  }

  // ---- detail: rooftop plant the lidar shows (boxes 1-1.5 m over the roof)
  if (D) {
    const boxes: [number, number, number, number, number][] = [[-15.5, -12, 19.5, 22.5, 1.5], [-4.5, -1, 22.5, 25.5, 1.4], [-20.5, -17, 26, 28.5, 1.4], [-49, -46.5, 33 - 15, 33 - 13, 1.2], [8, 11, -22, -19.5, 1.0], [26, 28, 22, 25, 1.2]]
    for (const [x0, x1, y0, y1, h] of boxes) {
      const fz = [face([x0, y0], [x1, y0]), face([x1, y0], [x1, y1]), face([x1, y1], [x0, y1]), face([x0, y1], [x0, y0])]
      for (const f of fz) q(roof, at(f, 0, 0, ROOF), at(f, f.len, 0, ROOF), at(f, f.len, 0, ROOF + h), at(f, 0, 0, ROOF + h), N3(f))
      rectTop(roof, x0, x1, y0, y1, ROOF + h)
    }
  }

  return { wall, frame, roof, win, ent, neon }
}

async function write(D: boolean) {
  const { wall, frame, roof, win, ent, neon } = build(D)
  const parts = [
    { part: wall, material: finish('jcw-panel', 0xf3f1eb) },
    { part: frame, material: finish('jcw-frame', 0x5d6064) },
    { part: roof, material: finish('jcw-roof', 0xe4e2db) },
    { part: win, material: PALETTE.window },
    { part: ent, material: PALETTE.entrance },
    { part: neon, material: finish('neon-jcw-red', 0xc4473b) },
  ]
  const triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
  const cap = D ? 40000 : 5000
  if (triangles > cap) throw new Error(`Triangle budget exceeded: ${triangles} > ${cap}`)
  const glb = writeGlb('Japan Center West', parts, {
    license: 'CC0-1.0', bearing: BEARING, elevation: 0, anchor: [ANCHOR.lat, ANCHOR.lng], height: RIDGE,
    frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
    replaces: ['way/28825642', 'way/996750988'],
  })
  const max = D ? 1_500_000 : 256_000
  if (glb.length > max) throw new Error(`File budget exceeded: ${glb.length}`)
  const out = new URL(`../models/sf-japan-center-west${D ? '.detail' : ''}.glb`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes (${(glb.length / 1024).toFixed(1)} KiB)`)
}

if (import.meta.main) {
  await write(false)
  await write(true)
}
