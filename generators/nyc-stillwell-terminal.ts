/**
 * Coney Island–Stillwell Avenue station (subway terminal), Brooklyn —
 * procedural, CC0-1.0, no textures.
 * bun generators/nyc-stillwell-terminal.ts
 *
 * Map frame: x = east, y = north, z up, metres; placed at bearing 0. Anchor:
 * 40.57754, -73.98125, inside the train shed (OSM way/248496231). The model
 * reaches from the shed's north end (y ≈ +61) to the station house on Surf
 * Avenue (y ≈ -201).
 *
 * What is modelled
 * - The 2004 train shed (Kiss + Cathcart): a photovoltaic glass roof over
 *   the four island platforms in three arched bays, its white arch trusses
 *   and the elevated track deck under it. The roof is reflective `glass`.
 * - The north block at the end of the shed (the RTO building).
 * - The station house on Surf Avenue (di Domenico + Partners, 2004): the
 *   steel arcade over the pavement, the great lunette over the entrance, the
 *   white terracotta front saved from the 1919–20 terminal, the tan block,
 *   and the corner tower with its stepped pyramid and globe.
 * - The brick signal tower north of it.
 *
 * Signs, traced from open photos (a famous building's own signs, the user's
 * exception to STYLE.md's "no lettering"):
 * - BMT LINES, twice, on green tiles: BMT in rose with a white edge, LINES in
 *   plain white capitals (rectified from a close-up at 600 px a metre);
 * - the BMT monogram on its green medallion in a wreath (725 px a metre);
 * - CONEY ISLAND in neon over the entrance, under the canopy; red at night.
 * The low model keeps BMT LINES as plain faces and drops the neon, which
 * nobody can see from afar under the canopy. Left out as small or changing:
 * the "Coney Island-Stillwell Av Station" strip with its D F N Q bullets, the
 * route letters on the corner lamps, the shops' signs. No sign on the front
 * reads STILLWELL AVENUE.
 *
 * Not modelled: tracks, trains, platforms between the shed and the station
 * house, and Robert Wilson's glass-block wall "My Coney Island Baby" (2004):
 * the sources give its size (17 ft by 300 or 370 ft) but not which wall it
 * is, and no open photo of it was found.
 *
 * Changed in the sign rework, with the evidence below: the tower was too
 * tall (shaft 19.2 → 16.55 m, pyramid top 25.2 → 22.3, finial 27.6 → 26.0)
 * and its finial one ring instead of a globe of four hoops; the terracotta
 * front stood 3 m out from the wall instead of about half a metre and 0.5 m
 * too high; the arcade had nine equal bays instead of eleven, narrow and
 * wide by turns; the tan block and the tower's pyramid are set square to
 * Stillwell Avenue, 9° off the front, and the tower's west wall about 18°.
 *
 * Night: strings of bulbs line every arch and pier of the arcade, the
 * lunette, the tower's post, the pyramid's ten tiers and the globe; lamps
 * under the canopy wash the terracotta (2015 night photo). The low model
 * draws the strings as bright lines, the detail model bulb by bulb.
 *
 * Evidence
 * - OSM: way/248496231 (the shed and the north block, height 19.9),
 *   way/248495804 with building:part way/1360333381 (the station house);
 *   relation/6353344. The shed's long sides run 8.05° west of north.
 * - Lidar: USGS 3DEP NY_NewYorkCity (flown 2014), heights above the street
 *   (1.9 m NAVD88). Shed: eaves 14.0–14.3 m, crowns 20.2–20.4 m, 64–65 m
 *   wide, 110 m long. North block 17.6 m, rim to 19.5–20 m. Station house:
 *   arcade 9.1–9.6 m, block 13.0 m with a parapet to 13.6, lunette 11.3 m,
 *   tower 16.6 m, globe 25.9 m; nothing in front of the wall past 1 m.
 * - Cameras fitted to the 2025 and 2015 photos together with the lidar (1 to
 *   2 px on the front): every size on the Surf Avenue front, the tower's
 *   tiers, the arcade's first five bays.
 * - USGS NAIP orthophoto (public domain): the shed's plan and roof, the
 *   station house's skewed plan.
 * - Photos:
 *   Steve, "Q Coney Island - Stillwell Av" (CC BY-SA 4.0, June 2025): the
 *     Surf Avenue front, nearly square on;
 *   The All-Nite Images, "Coney Island full width vc" and "Coney Island
 *     night vc" (CC BY-SA 2.0, July 2015): the corner by day and at night;
 *   Kidfly182, "Coney Island Stillwell Avenue Terminal Building" and "… 001"
 *     (CC BY 4.0, July 2024): the monogram and BMT LINES close up;
 *   Eden, Janine and Jim, "Coney Island/Stillwell Avenue Station" (CC BY 2.0,
 *     May 2024); Roadgeek Adam, "Coney Island-Stillwell Avenue Station"
 *     (CC BY-SA 2.0, January 2025): the shed's trusses and blue columns.
 *   From the first model: Allie_Caulfield (CC BY 2.0), David Shankbone (CC BY
 *     2.5), Epicgenius, Tdorante10 and Daniel Schwen (CC BY-SA 4.0),
 *     Jonathan71 (CC BY-SA 3.0), Ecombetz (public domain); HAER NY-325.
 *
 * Estimated: the arch trusses' depth (5 m at the valleys, 1.2 m at the
 * crown) and spacing (13.75 m, twice that in the low model); the deck
 * (4.7–6.2 m) and its columns; the north block's walls (from HAER) and
 * windows; the arcade's bays beyond the fifth, stretched to the wall's
 * length; the depth of the pavement under the canopy (2.2 m); the pyramid's
 * place to about half a metre; the signal tower's size.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, prism, capPoly, insetRing } from './nyc-570-lexington'
import { rectPanel } from './nyc-city-hall'
import { Pen, strokes } from './lettering'
import { type Pt } from './outline-letters'
import { type At, along, arcPts, band, bar, bulb, disc, raised, rect, rod, save, shape, turned, wall } from './coney-kit'

// ------------------------------------------------------------ the lettering
// Centre-lines traced from rectified photos, in photo pixels (v down).

/** BMT LINES on its green tiles: 600 px a metre, from the plaque's top left. */
const BMT_LETTERS = () => new Pen()
  .moveTo([133, 357]).lineTo([133, 145]).lineTo([200, 145]).cubicTo([262, 148], [266, 234], [205, 238], 6).lineTo([133, 236])
  .moveTo([205, 238]).cubicTo([296, 244], [300, 356], [215, 357], 7).lineTo([133, 357])
  .moveTo([332, 372]).lineTo([322, 145]).lineTo([411, 350]).lineTo([487, 145]).lineTo([489, 372])
  .moveTo([515, 142]).lineTo([667, 142]).moveTo([592, 142]).lineTo([592, 374]).paths
const LINES_LETTERS = () => new Pen()
  .moveTo([858, 189]).lineTo([858, 305]).lineTo([933, 305]).moveTo([982, 189]).lineTo([982, 312])
  .moveTo([1052, 312]).lineTo([1052, 196]).lineTo([1131, 304]).lineTo([1131, 189])
  .moveTo([1271, 197]).lineTo([1205, 197]).lineTo([1205, 305]).lineTo([1277, 305]).moveTo([1205, 251]).lineTo([1252, 251])
  .moveTo([1356, 207]).cubicTo([1338, 184], [1300, 196], [1312, 226], 4).cubicTo([1322, 250], [1376, 250], [1376, 281], 4).cubicTo([1374, 316], [1322, 312], [1312, 296], 4).paths
/** The BMT monogram: 725 px a metre, about the medallion's centre. */
const MONOGRAM = () => new Pen()
  .moveTo([-195, 112]).lineTo([-185, -142]).lineTo([-158, -142]).cubicTo([-92, -135], [-92, -58], [-150, -52], 4).lineTo([-186, -50])
  .moveTo([-150, -52]).cubicTo([-62, -44], [-66, 104], [-160, 112], 5).lineTo([-212, 114])
  .moveTo([-28, -198]).quadTo([-34, 90], [-120, 160], 5).moveTo([-28, -198]).lineTo([-7, 164]).lineTo([62, -192]).quadTo([62, 70], [112, 168], 5)
  .moveTo([106, -108]).quadTo([112, -126], [130, -124], 2).lineTo([205, -124]).quadTo([220, -122], [220, -100], 2).moveTo([168, -122]).lineTo([148, 122]).paths
/** CONEY ISLAND, the neon letters over the entrance: 7 px a photo pixel. */
const CONEY = () => new Pen()
  .moveTo([184, 145]).cubicTo([160, 100], [90, 108], [90, 178], 6).cubicTo([90, 250], [160, 254], [184, 210], 6)
  .circle([305, 178], 50, 57, 14)
  .moveTo([435, 242]).lineTo([435, 117]).lineTo([517, 238]).lineTo([517, 112])
  .moveTo([675, 124]).lineTo([590, 124]).lineTo([590, 232]).lineTo([680, 232]).moveTo([590, 178]).lineTo([668, 178])
  .moveTo([735, 112]).lineTo([788, 182]).lineTo([838, 112]).moveTo([788, 182]).lineTo([788, 242])
  .moveTo([1036, 112]).lineTo([1036, 242])
  .moveTo([1205, 142]).cubicTo([1185, 108], [1106, 108], [1108, 146], 4).cubicTo([1112, 184], [1204, 168], [1206, 208], 4).cubicTo([1204, 246], [1122, 248], [1106, 214], 4)
  .moveTo([1262, 112]).lineTo([1262, 232]).lineTo([1333, 232])
  .moveTo([1408, 242]).lineTo([1461, 114]).lineTo([1516, 242]).moveTo([1428, 203]).lineTo([1498, 203])
  .moveTo([1584, 242]).lineTo([1584, 117]).lineTo([1668, 238]).lineTo([1668, 112])
  .moveTo([1740, 122]).lineTo([1780, 122]).cubicTo([1842, 126], [1842, 228], [1780, 232], 7).lineTo([1740, 232]).lineTo([1740, 122]).paths

// ---------------------------------------------------------------- helpers

/** A box turned by `ang` (radians, counter-clockwise) about its own centre. */
function obox(p: Part, cx: number, cy: number, w: number, d: number, z0: number, z1: number, ang: number, bottom = false) {
  const c = Math.cos(ang), s = Math.sin(ang)
  const at = (u: number, v: number, z: number): V3 => [cx + u * c - v * s, cy + u * s + v * c, z]
  const r = [at(-w / 2, -d / 2, z0), at(w / 2, -d / 2, z0), at(w / 2, d / 2, z0), at(-w / 2, d / 2, z0)]
  const t = r.map(([x, y]) => [x, y, z1] as V3)
  p.loft([r, t]); p.cap(t, true); if (bottom) p.cap(r, false)
}

/** An upright ring about a point, turned by `ang`. */
function hoop(p: Part, cx: number, cy: number, zc: number, R: number, t: number, ang: number, n: number) {
  const c = Math.cos(ang), s = Math.sin(ang), h = t / 2, sec: V3[][] = []
  for (let i = 0; i <= n; i++) {
    const a = (2 * Math.PI * i) / n, P = (r: number, e: number): V3 => [cx + r * Math.cos(a) * c - e * s, cy + r * Math.cos(a) * s + e * c, zc + r * Math.sin(a)]
    sec.push([P(R - h, -h), P(R + h, -h), P(R + h, h), P(R - h, h)])
  }
  p.sweep(sec)
}

function build(det: boolean) {
  const tan = new Part(), green = new Part(), win = new Part(), trim = new Part(), glass = new Part(), brick = new Part()
  const lamp = new Part(), neon = new Part(), red = new Part()
  // Colours only the detail model has room for; the low model uses the nearest.
  const steel = det ? new Part() : green, plaque = det ? new Part() : green, flat = det ? new Part() : green, deckTop = flat

  // ------------------------------------------------------------ the shed

  const TH = (8.05 * Math.PI) / 180, CT = Math.cos(TH), ST = Math.sin(TH)
  const O: XY = [-18.7, -93.9] // the shed's south-west corner (OSM)
  /** Shed frame: u across (east-north-east), v along the tracks (north-north-west). */
  const sp = (u: number, v: number): XY => [O[0] + u * CT - v * ST, O[1] + u * ST + v * CT]
  const s3 = (u: number, v: number, z: number): V3 => [...sp(u, v), z]

  const W = 64, LEN = 110, EAVE = 14.1, CROWN = 20.5, DECK0 = 4.7, DECK = 6.2, SLAB = 0.9
  const VALLEYS = [24, 40]
  const BAYS: [number, number][] = [[0, 24], [24, 40], [40, 64]]

  /** The roof's top over u: one broad vault (eaves 14.1, crown 20.5) creased into three arched bays. */
  function roofZ(u: number) {
    const t = Math.min(1, Math.abs((2 * u) / W - 1))
    let z = EAVE + (CROWN - EAVE) * Math.pow(1 - Math.pow(t, 2.4), 1 / 2.4)
    for (const v of VALLEYS) { const k = Math.max(0, 1 - Math.abs(u - v) / 6); z -= 1.1 * k * k }
    return z
  }
  const halfBay = [0, 0.6, 1.4, 2.5, 4, 6, 8.5, 11, 14, 17, 20, 22.3, 24]
  const US = [...halfBay, 25.6, 27.6, 30, 32, 34, 36.4, 38.4, ...halfBay.slice().reverse().map((u) => W - u)]

  {
    // Roof slab: solar panels on top, the white truss work's underside below.
    for (let i = 0; i < US.length - 1; i++) {
      const u0 = US[i], u1 = US[i + 1], z0 = roofZ(u0), z1 = roofZ(u1)
      glass.quad(s3(u0, 0, z0), s3(u1, 0, z1), s3(u1, LEN, z1), s3(u0, LEN, z0))
      trim.quad(s3(u0, LEN, z0 - SLAB), s3(u1, LEN, z1 - SLAB), s3(u1, 0, z1 - SLAB), s3(u0, 0, z0 - SLAB))
      // Ends: the roof's edge over the end trusses.
      trim.quad(s3(u0, 0, z0 - SLAB), s3(u1, 0, z1 - SLAB), s3(u1, 0, z1), s3(u0, 0, z0))
      trim.quad(s3(u1, LEN, z1 - SLAB), s3(u0, LEN, z0 - SLAB), s3(u0, LEN, z0), s3(u1, LEN, z1))
    }
    // Eave fascias.
    trim.quad(s3(0, LEN, EAVE - SLAB), s3(0, 0, EAVE - SLAB), s3(0, 0, EAVE), s3(0, LEN, EAVE))
    trim.quad(s3(W, 0, EAVE - SLAB), s3(W, LEN, EAVE - SLAB), s3(W, LEN, EAVE), s3(W, 0, EAVE))
    // The light gutters along the two valleys (NAIP).
    for (const v of VALLEYS) {
      const a = v - 0.8, b = v + 0.8
      trim.quad(s3(a, 0, roofZ(a) + 0.05), s3(v, 0, roofZ(v) + 0.05), s3(v, LEN, roofZ(v) + 0.05), s3(a, LEN, roofZ(a) + 0.05))
      trim.quad(s3(v, 0, roofZ(v) + 0.05), s3(b, 0, roofZ(b) + 0.05), s3(b, LEN, roofZ(b) + 0.05), s3(v, LEN, roofZ(v) + 0.05))
    }

    if (det) {
      for (let i = 1; i < 32; i++) for (let j = 0; j < US.length - 1; j++) { // bars between the solar panels
        const v = (i * LEN) / 32, [u0, u1] = [US[j], US[j + 1]]
        flat.quad(s3(u0, v - 0.07, roofZ(u0) + 0.05), s3(u1, v - 0.07, roofZ(u1) + 0.05), s3(u1, v + 0.07, roofZ(u1) + 0.05), s3(u0, v + 0.07, roofZ(u0) + 0.05))
      }
      for (const u of [3, 6, 9, 12, 15, 18, 21, 27, 30, 32, 34, 37, 43, 46, 49, 52, 55, 58, 61]) {
        const a = u - 0.07, b = u + 0.07
        flat.quad(s3(a, 0, roofZ(a) + 0.06), s3(b, 0, roofZ(b) + 0.06), s3(b, LEN, roofZ(b) + 0.06), s3(a, LEN, roofZ(a) + 0.06))
        rod(trim, s3(u, 0, roofZ(u) - SLAB - 0.1), s3(u, LEN, roofZ(u) - SLAB - 0.1), 0.2)
      }
    }

    // Arch trusses across the shed, one per bay, springing low at the valleys
    // and the eaves and shallow at each crown — what shows at the open ends.
    const chord = (u: number) => {
      const [a, b] = BAYS.find(([a, b]) => u >= a - 1e-6 && u <= b + 1e-6)!
      const sA = a === 0 ? EAVE - 2.0 : roofZ(a) - 5.0, sB = b === W ? EAVE - 2.0 : roofZ(b) - 5.0
      const mid = (a + b) / 2, half = (b - a) / 2, lin = sA + ((sB - sA) * (u - a)) / (b - a)
      const crown = roofZ(mid) - SLAB - 1.2, linMid = (sA + sB) / 2
      const z = lin + (crown - linMid) * Math.sqrt(Math.max(0, 1 - ((u - mid) / half) ** 2))
      return Math.min(z, roofZ(u) - SLAB - 0.3)
    }
    const TRUSS = 0.8
    for (let k = 0; k <= 8; k += det ? 1 : 2) {
      const v = Math.min(LEN - TRUSS / 2, Math.max(TRUSS / 2, (k * LEN) / 8))
      for (const [a, b] of BAYS) {
        const us = US.filter((u) => u >= a && u <= b)
        for (let i = 0; i < us.length - 1; i++) {
          const u0 = us[i], u1 = us[i + 1]
          const t0 = roofZ(u0) - SLAB, t1 = roofZ(u1) - SLAB, b0 = chord(u0), b1 = chord(u1)
          const vs = v - TRUSS / 2, vn = v + TRUSS / 2
          trim.quad(s3(u0, vs, b0), s3(u1, vs, b1), s3(u1, vs, t1), s3(u0, vs, t0)) // south face
          trim.quad(s3(u1, vn, b1), s3(u0, vn, b0), s3(u0, vn, t0), s3(u1, vn, t1)) // north face
          trim.quad(s3(u0, vn, b0), s3(u1, vn, b1), s3(u1, vs, b1), s3(u0, vs, b0)) // soffit
        }
      }
      // Columns under the trusses: at the eaves and on the platforms at the valleys.
      const vc = Math.min(LEN - 0.5, Math.max(0.5, (k * LEN) / 8))
      for (const u of VALLEYS) {
        const [x, y] = sp(u, vc)
        obox(green, x, y, 0.8, 0.8, DECK, chord(u) + 0.2, TH)
      }
    }
    // Eave columns, closer together, along both open sides.
    for (let k = 0; k <= 16; k += det ? 1 : 2) {
      const v = Math.min(LEN - 0.5, Math.max(0.5, (k * LEN) / 16))
      for (const u of [0.5, W - 0.5]) {
        const [x, y] = sp(u, v)
        obox(green, x, y, 0.7, 0.7, DECK, EAVE - SLAB, TH)
      }
    }
  }

  // --------------------------------------------- the track deck and its columns

  /** A deck slab over a (u, v) rectangle: green girders round it, grey on top. */
  function deck(u0: number, u1: number, v0: number, v1: number) {
    const r = [s3(u0, v0, DECK0), s3(u1, v0, DECK0), s3(u1, v1, DECK0), s3(u0, v1, DECK0)]
    const t = r.map(([x, y]) => [x, y, DECK] as V3)
    green.loft([r, t]); green.cap(r, false); deckTop.cap(t, true)
  }
  deck(0, W, 0, LEN)
  deck(7, 57, LEN, 148.5)
  for (let k = 0; k <= 8; k++) {
    const v = Math.min(LEN - 1, Math.max(1, (k * LEN) / 8))
    for (const u of [1, 22, 42, 63]) { const [x, y] = sp(u, v); obox(green, x, y, 0.9, 0.9, 0, DECK0, TH) }
  }
  for (const v of [124, 147.5]) for (const u of [8, 21, 39, 56]) { const [x, y] = sp(u, v); obox(green, x, y, 0.9, 0.9, 0, DECK0, TH) }

  // --------------------------------------------------- the north (RTO) block

  {
    const ring: XY[] = [[9, LEN], [57, LEN], [57, 148.5], [20, 148.5], [20, 118.3], [9, 118.3]].map(([u, v]) => sp(u, v))
    // Steel under it, on posts over the tracks.
    prism({ wall: green, win: null, roof: null, ring, z0: 8.6, z1: 9.8, facade: null, bevel: 0.2 })
    capPoly(green, ring, 8.6, false)
    for (const [u, v] of [[9.5, 111], [9.5, 117.8], [20.5, 147.5], [38, 147.5], [56.5, 147.5], [56.5, 133], [56.5, 119], [55, 111], [32, 111]] as XY[]) {
      const [x, y] = sp(u, v); obox(green, x, y, 0.8, 0.8, DECK, 8.6, TH)
    }
    // Red brick, windows in two-storey panels.
    const pts = prism({
      wall: brick, win, roof: null, ring, z0: 9.8, z1: 16.8, bevel: 0, // square corners, so the rim insets cleanly
      facade: { bay: 4.2, ratio: 0.55, floor: 3.2, group: 2, spandrel: 1, sill: 1.1, head: 1.0, minLength: 6 },
    })
    // Pale green mansard rim round a dark flat roof.
    const inner = insetRing(pts, 1.6)
    for (let i = 0; i < pts.length; i++) {
      const j = (i + 1) % pts.length
      const a: V3 = [pts[i][0], pts[i][1], 16.8], b: V3 = [pts[j][0], pts[j][1], 16.8]
      const c: V3 = [inner[j][0], inner[j][1], 19.6], d: V3 = [inner[i][0], inner[i][1], 19.6]
      green.quad(a, b, c, d)
      // The rim's inner face, down to the roof.
      green.quad([inner[j][0], inner[j][1], 19.6], [inner[i][0], inner[i][1], 19.6], [inner[i][0], inner[i][1], 17.6], [inner[j][0], inner[j][1], 17.6])
    }
    capPoly(flat, inner, 17.6)
    // The narrow platform canopy west of it.
    const lobe: XY[] = [[7, 118.3], [10.8, 118.3], [10.8, 136], [7, 136]].map(([u, v]) => sp(u, v))
    prism({ wall: green, win: null, roof: green, ring: lobe, z0: 9.6, z1: 10.6, facade: null, bevel: 0.2 })
    capPoly(green, lobe, 9.6, false)
    for (const v of [119, 127, 135]) { const [x, y] = sp(8.9, v); obox(green, x, y, 0.5, 0.5, DECK, 9.6, TH) }
  }

  // ------------------------------------------------- the Surf Avenue station house

  {
    const SW: XY = [12.6, -200.3], SE: XY = [44.3, -201.1], NE: XY = [40.3, -161.6], N: XY = [28.3, -158.4], NW: XY = [6.2, -152.9]
    const F = wall(SW, SE), at = F.at, P = F.xy
    const ARC = 9.7, SOFFIT = 3.35, A0 = P(-0.45)
    const S = wall(NW, A0), st: At = (t, z, d = 0) => S.at(S.L - t, z, d) // t from the corner; right to left
    const west = (a: number, b: number): [number, number] => [S.L - b, S.L - a]

    // The steel arcade storey over the pavement, on a set-back ground floor.
    const ring: XY[] = [A0, P(32.1), NE, N, NW]
    prism({ wall: green, win: null, roof: flat, ring, z0: SOFFIT, z1: ARC, facade: null, bevel: det ? 0.12 : 0 })
    capPoly(green, ring, SOFFIT, false)
    const back = wall(P(0), P(32.1))
    const g0 = S.xy(S.L - 7, 0), g1 = S.xy(S.L - 7, -1.6)
    prism({ wall: green, win: null, roof: null, ring: [P(1.4, -2.2), [P(32.1)[0] + (NE[0] - P(32.1)[0]) * 0.056, P(32.1)[1] + (NE[1] - P(32.1)[1]) * 0.056], NE, N, NW, g0, g1, S.xy(S.L - 2.2, -1.6)], z0: 0, z1: SOFFIT, facade: null, bevel: 0 })

    // Lines of bulbs: single bulbs close up, a bright line from afar.
    const lights = (w: At, pts: Pt[], d: number, step = 0.36) => {
      if (det) for (const [s, z] of along(pts, step)) bulb(lamp, w, s, z, d)
      else for (let i = 0; i < pts.length - 1; i++) {
        const [a, b] = [pts[i], pts[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / l * 0.08, nz = (b[0] - a[0]) / l * 0.08
        lamp.quad(w(a[0] - nx, a[1] - nz, d), w(b[0] - nx, b[1] - nz, d), w(b[0] + nx, b[1] + nz, d), w(a[0] + nx, a[1] + nz, d))
      }
    }
    const L2R = (pts: Pt[]) => pts.slice().reverse() // so that a line's quads face out
    /** An arcade bay: stone infill, an arched grille of glass blocks over it, bulbs round it. */
    const bay = (w: At, s0: number, s1: number) => {
      const c = (s0 + s1) / 2, hw = (s1 - s0) / 2, n = det ? 12 : 6
      rect(tan, w, s0, s1, 4.97, 7.42, 0.05)
      shape(win, w, arcPts(c, 7.42, hw - 0.12, 0.6, n), 0.05)
      if (det) {
        bar(tan, w, s0, s1, 7.34, 7.46, 0, 0.12, 'tb')
        band(green, w, arcPts(c, 7.42, hw - 0.12, 0.6, n), arcPts(c, 7.42, hw + 0.02, 0.74, n), 0.14)
        for (const z of [5.45, 5.93, 6.41, 6.89]) rect(trim, w, s0, s1, z, z + 0.03, 0.06)
      }
      lights(w, L2R(arcPts(c, 7.45, hw - 0.02, 0.68, n)), det ? 0.14 : 0.1)
    }
    const pier = (w: At, s: number, wd = 0.42) => {
      bar(green, w, s - wd / 2, s + wd / 2, SOFFIT, ARC + 0.05, 0, 0.16, det ? 'lrt' : '')
      if (det) { const [x, y] = w(s, 0, 0.05); turned(green, x, y, [[0.1, ARC], [0.1, ARC + 0.55], [0.03, ARC + 0.65], [0, ARC + 1.15]], 4) }
    }

    // Stillwell Avenue: narrow and wide bays by turns from the corner back.
    const N1 = 3.4, W1 = 5.2, widths = [N1, N1, W1, N1, W1, N1, W1, N1, W1, N1, W1]
    const k = (S.L - 0.6) / widths.reduce((a, b) => a + b, 0)
    let t = 0.6
    widths.forEach((w0, i) => {
      const t1 = t + w0 * k, [s0, s1] = west(t, t1), wide = w0 === W1
      bay(S.at, s0 + 0.22, s1 - 0.22)
      pier(S.at, s0)
      if (i > 1) {
        rect(win, S.at, s0 + 0.35, s1 - 0.35, 0.45, 2.7, 0.05)
        if (wide) { // the louvred arch over a shop front
          shape(det ? flat : win, S.at, arcPts((s0 + s1) / 2, 3.45, (s1 - s0) / 2 - 0.3, 0.75, det ? 12 : 6), 0.05)
          lights(S.at, L2R(arcPts((s0 + s1) / 2, 3.45, (s1 - s0) / 2 - 0.22, 0.83, det ? 12 : 6)), 0.08)
        } else if (det) lights(S.at, [[s0 + 0.3, SOFFIT], [s1 - 0.3, SOFFIT]], 0.06)
      } else lights(S.at, [[s0 + 0.1, SOFFIT + 0.05], [s1 - 0.1, SOFFIT + 0.05]], 0.06)
      if (det) bar(green, S.at, (s0 + s1) / 2 - 0.05, (s0 + s1) / 2 + 0.05, wide ? 4.3 : SOFFIT, 4.9, 0, 0.06, 'lr')
      lights(S.at, [[s1 - 0.12, SOFFIT + 0.2], [s1 - 0.12, 7.3]], 0.17)
      t = t1
    })
    // The long cornice, on both streets.
    for (const [w, l, z] of [[S.at, S.L, 9.15], [at, 8.8, 9.15]] as [At, number, number][]) {
      bar(green, w, -0.02, l + 0.02, z, z + 0.14, 0, 0.22, 'tb')
      if (det) { bar(trim, w, 0, l, ARC - 0.02, ARC + 0.1, -0.3, 0.12, 'tb'); bar(green, w, 0, l, 4.84, 4.96, 0, 0.12, 'tb') }
    }

    // The corner post with its lines of bulbs and its cluster of lamps.
    {
      const [x, y] = P(-0.4, 0.05)
      turned(green, x, y, [[0.34, SOFFIT - 0.1], [0.34, 9.8], [0.12, 10.3], [0.12, 10.6]], 8)
      turned(green, x, y, [[0, 10.5], [0.3, 10.62], [0.4, 10.92], [0.3, 11.22], [0, 11.32]], 8)
      lights(at, [[-0.55, 3.6], [-0.55, 9.6]], 0.42)
      lights(at, [[-0.2, 3.6], [-0.2, 9.6]], 0.42)
      if (det) for (let i = 0; i < 6; i++) {
        const g = (i * Math.PI) / 3, lx = x + 0.55 * Math.cos(g), ly = y + 0.55 * Math.sin(g)
        rod(green, [x, y, 10.45], [lx, ly, 10.35], 0.06)
        turned(lamp, lx, ly, [[0, 10.17], [0.16, 10.33], [0, 10.49]], 6)
      }
    }

    // Surf Avenue: two bays, then the great lunette over the entrance.
    bay(at, 0.0, 3.65)
    bay(at, 4.3, 8.1)
    pier(at, 3.98)
    pier(at, 8.55, 0.5)
    const LC = 17.47
    const right: Pt[] = [[8.15, 5.7], [8.1, 7.2], [7.85, 8.0], [7.45, 8.7], [6.6, 9.42], [5, 9.98], [3.3, 10.3], [1.6, 10.48]]
    const pane: Pt[] = [...right.map(([u, z]) => [LC + u, z] as Pt), [LC, 10.53], ...right.slice().reverse().map(([u, z]) => [LC - u, z] as Pt)]
    {
      const R = 18.3, zc = 11.56 - R, h = 8.65, a0 = Math.asin(h / R), n = det ? 16 : 8
      const top: Pt[] = Array.from({ length: n + 1 }, (_, i) => { const g = a0 - (2 * a0 * i) / n; return [LC + R * Math.sin(g), zc + R * Math.cos(g)] })
      // Its roof runs back into the block behind.
      raised(green, at, [[LC - h, 5.6], [LC + h, 5.6], ...top], -5.2, 0.08)
      shape(win, at, pane, 0.14)
      // The deep arched rib over the glass.
      const under: Pt[] = top.map(([s, z]) => [s, z - 0.95 + 0.25 * Math.cos(((s - LC) / h) * 1.4)])
      band(green, at, under, top, 0.32)
      for (let i = 0; i < n; i++) {
        green.quad(at(...under[i + 1], 0.08), at(...under[i], 0.08), at(...under[i], 0.32), at(...under[i + 1], 0.32))
        green.quad(at(...top[i], 0.32), at(...top[i], 0.08), at(...top[i + 1], 0.08), at(...top[i + 1], 0.32))
      }
      lights(at, L2R(pane.filter(([, z]) => z > 6)), det ? 0.2 : 0.18, 0.4)
      const headAt = (s: number) => {
        const u = Math.abs(s - LC)
        for (let i = right.length - 1; i > 0; i--) if (u <= right[i - 1][0] + 1e-9) {
          const [u1, z1] = right[i], [u0, z0] = right[i - 1]
          if (u >= u1) return z1 + ((z0 - z1) * (u - u1)) / (u0 - u1 || 1)
        }
        return u < 1.6 ? 10.5 : 7.2
      }
      for (const s of [14.18, 20.76]) bar(green, at, s - 0.22, s + 0.22, 5.8, headAt(s) + 0.1, 0.14, 0.3, 'lr')
      for (const s of [10.9, 12.4, 15.9, 17.47, 19.04, 22.54, 24.04]) bar(green, at, s - 0.09, s + 0.09, 5.8, headAt(s), 0.14, 0.22, det ? 'lr' : '')
      if (det) {
        for (const s of [10.1, 11.4, 11.9, 12.95, 13.5, 14.95, 15.45, 16.42, 16.95, 18.0, 18.52, 19.5, 20.0, 21.45, 22.0, 23.05, 23.55, 24.8]) rect(green, at, s - 0.03, s + 0.03, 5.8, headAt(s), 0.16)
        for (const [z, u] of [[7.28, 8.05], [8.3, 7.65], [9.13, 6.95]]) rect(green, at, LC - u, LC + u, z - 0.03, z + 0.03, 0.17)
        for (const s of [10.9, 14.18, 17.47, 20.76, 24.04]) { // pennants on the rib
          const z = zc + Math.sqrt(R * R - (s - LC) ** 2)
          rod(green, at(s, z - 0.9, 0.38), at(s, z + 1.05, 0.38), 0.07)
          for (const g of [0, 1]) { const v = [at(s, z + 0.95, 0.38), at(s, z + 0.6, 0.38), at(s + 0.75, z + 0.72, 0.38)]; g ? green.tri(v[0], v[1], v[2]) : green.tri(v[2], v[1], v[0]) }
        }
      }
    }

    // The tan block behind, set square to Stillwell Avenue.
    const lean = Math.tan((9.1 * Math.PI) / 180), Q = (s: number, d: number) => P(s + lean * d, d)
    const box: XY[] = [P(3.0, -2.6), P(23.6, -5.9), Q(33.0, -6.0), Q(33.4, -36.5), Q(3.4, -36.5)]
    prism({ wall: tan, win: null, roof: flat, ring: box, z0: ARC - 0.1, z1: 13.6, facade: null, bevel: det ? 0.1 : 0 })
    prism({ wall: tan, win: null, roof: flat, ring: [P(18, -19.5), P(22.4, -19.5), P(22.4, -13.8), P(18, -13.8)], z0: 13.5, z1: 16.3, facade: null, bevel: 0 })
    {
      const w = wall(box[4], box[0]), f = wall(box[0], box[1])
      for (let s = 3; s < w.L - 1; s += 6.2) for (const e of [0, 2.7]) rect(win, w.at, s + e, s + e + 0.75, 10.25, 11.1)
      for (const s of [1.1, 3.9, 6.9]) rect(win, f.at, s, s + 0.65, 11.0, 11.75)
      if (det) {
        for (const [q, l] of [[w.at, w.L], [f.at, f.L]] as [At, number][]) {
          for (const z of [10.6, 12.2]) rect(flat, q, 0.1, l - 0.1, z, z + 0.04, 0.03)
          bar(trim, q, 0, l, 14.45, 14.52, -0.35, -0.28, '')
          for (let s = 0.2; s < l; s += 2.4) rect(trim, q, s, s + 0.06, 13.5, 14.5, -0.3)
        }
        const [x, y] = P(3.5, -2.3) // the flagpole
        turned(trim, x, y, [[0.09, 11], [0.05, 18.6], [0, 18.8]], 6)
      }
    }

    // The tower: tan walls, a steel and glass-block corner, the bulb-lined
    // post, and the stepped pyramid with its globe, square to Stillwell Avenue.
    {
      // Its west wall runs back about 18° off the front, twice Stillwell
    // Avenue's 9°: 15° in the lidar, 23° in the fitted photos.
    const TZ = 16.55, c0 = P(26.1, 0.1), c1 = P(32.2, 0.1), c2 = P(32.2, -7.4), c3 = P(26.1 - 7.5 * lean * 2, -7.4)
      prism({ wall: tan, win: null, roof: flat, ring: [c0, c1, c2, c3], z0: 5.5, z1: TZ, facade: null, bevel: 0 })
      if (!det) prism({ wall: tan, win: null, roof: null, ring: [c0, c1, P(32.2, -1), P(26.1, -1)], z0: SOFFIT, z1: 5.5, facade: null, bevel: 0 })
      else prism({ wall: tan, win: null, roof: null, ring: [P(25.9, 0.1), c1, P(32.2, -1), P(25.9, -1)], z0: SOFFIT, z1: 5.5, facade: null, bevel: 0 })
      const front = wall(c0, c1), side = wall(c3, c0)
      for (const [w, s0, s1] of [[front.at, 0.15, 2.95], [side.at, side.L - 2.75, side.L - 0.15]] as [At, number, number][]) {
        bar(green, w, s0, s1, 8.9, TZ, 0, 0.1, 'lrb')
        for (const [z0, z1] of [[9.65, 12.0], [12.85, 15.05]]) {
          rect(win, w, s0 + 0.16, s1 - 0.12, z0, z1, 0.13)
          if (det) for (let i = 1; i < 9; i++) { const s = s0 + 0.16 + ((s1 - s0 - 0.28) * i) / 9; rect(flat, w, s - 0.015, s + 0.015, z0, z1, 0.15) }
          if (det) for (let i = 1; i < 7; i++) { const z = z0 + ((z1 - z0) * i) / 7; rect(flat, w, s0 + 0.16, s1 - 0.12, z - 0.015, z + 0.015, 0.155) }
        }
        if (det) for (const z of [9.4, 12.15, 12.7, 15.2, 15.95]) bar(green, w, s0, s1, z, z + 0.08, 0.1, 0.17, 'tb')
      }
      rect(win, front.at, 5.0, 5.75, 6.5, 7.05, 0.05)
      const [px, py] = P(26.1, 0.3)
      turned(steel, px, py, [[0.3, 8.9], [0.3, 16.4], [0.12, 17], [0.2, 17.6]], 8)
      turned(det ? lamp : trim, px, py, [[0.15, 17.6], [0.4, 17.85], [0.46, 18.1], [0.34, 18.42], [0, 18.56]], 8)
      if (det) for (const g of [0, Math.PI / 2]) hoop(steel, px, py, 18.12, 0.5, 0.05, g, 10)
      for (const s of [25.86, 26.34]) lights(at, [[s, 9.2], [s, 16.4]], 0.62, 0.33)

      const [cx, cy] = P(28.0, -3.15), T = TH
      obox(steel, cx, cy, 5.1, 5.1, 16.5, 17.5, T)
      obox(steel, cx, cy, 3.6, 3.6, 17.5, 17.95, T)
      const tiers = 10, corner = (h: number, z: number): V3[] => [[-h, -h], [h, -h], [h, h], [-h, h]].map(([u, v]) => [cx + u * Math.cos(T) - v * Math.sin(T), cy + u * Math.sin(T) + v * Math.cos(T), z] as V3)
      for (let i = 0; i < tiers; i++) {
        const h = 2.45 - (1.4 * i) / (tiers - 1), z = 17.92 + 0.447 * i
        const lo = corner(h - 0.32, z), hi = corner(h, z + 0.33)
        steel.loft([lo, hi]); steel.cap(hi, true)
        if (i === 0) steel.cap(lo, false)
        for (let e = 0; e < 4; e++) {
          const a = hi[e], b = hi[(e + 1) % 4], w = wall([a[0], a[1]], [b[0], b[1]])
          lights(w.at, [[0.12, z + 0.2], [w.L - 0.12, z + 0.2]], det ? -0.08 : 0.03, 0.42)
        }
      }
      turned(steel, cx, cy, [[0.55, 22.2], [0.2, 23.1], [0.42, 23.95], [0, 24]], 6)
      for (const g of det ? [0, 1, 2, 3] : [0, 2]) hoop(steel, cx, cy, 24.95, 0.98, 0.14, T + (g * Math.PI) / 4, det ? 16 : 10)
      // The globe's bulbs, on its hoops.
      for (const g of [0, 1, 2, 3]) {
        const w = wall([cx, cy], [cx + Math.cos(T + (g * Math.PI) / 4), cy + Math.sin(T + (g * Math.PI) / 4)])
        for (let i = 0; i < 14; i++) { const v = (2 * Math.PI * i) / 14; if (det || !(g % 2)) for (const d of [1, -1]) { const q = w.at(Math.cos(v) * 1.02, 24.95 + Math.sin(v) * 1.02, d * 0.1); if (d > 0) turned(lamp, q[0], q[1], [[0, q[2] - 0.09], [0.09, q[2]], [0, q[2] + 0.09]], 4) } }
      }
    }

    // The terracotta canopy front: end arches and a crest, two pinnacles, the
    // tiles with BMT LINES, the BMT medallion, and lamps under its edge.
    {
      const D = 0.55, crest = (c: number, hw: number, z0: number, z1: number, n: number): Pt[] => {
        const rise = z1 - z0, R = (hw * hw + rise * rise) / (2 * rise), a0 = Math.asin(hw / R)
        return Array.from({ length: n + 1 }, (_, i) => { const g = a0 - (2 * a0 * i) / n; return [c + R * Math.sin(g), z1 - R + R * Math.cos(g)] })
      }
      const n = det ? 10 : 5
      const outline: Pt[] = [[2.46, SOFFIT], [31.0, SOFFIT], [31.0, 5.88], [30.6, 5.88], ...crest(28.95, 1.65, 6.02, 6.77, n), [27.3, 5.88],
        [21.4, 5.88], [21.4, 6.2], [19.18, 6.2], ...crest(17.47, 1.71, 6.5, 7.12, n), [15.76, 6.2], [13.5, 6.2], [13.5, 5.88], [7.4, 5.88], ...crest(5.14, 2.26, 6.02, 6.86, n), [2.88, 5.88], [2.46, 5.88]]
      raised(trim, at, outline, 0, D)
      for (const s of [14.18, 20.8]) bar(trim, at, s - 0.16, s + 0.16, 3.8, 6.6, D, D + 0.12, 'lrt')
      for (const s of [14.18, 20.8]) { const [x, y] = P(s, D); turned(trim, x, y, [[0.2, 6.6], [0, 6.85]], 4) }
      for (const s0 of [9.48, 22.9]) {
        const place = (u: number, v: number, w: number): V3 => at(s0 + u / 600, 5.17 - v / 600, D + 0.03 + w)
        rect(plaque, at, s0, s0 + 2.53, 4.31, 5.17, D + 0.03)
        if (det) {
          bar(trim, at, s0 - 0.05, s0 + 2.58, 5.17, 5.22, D, D + 0.07, 'tb'); bar(trim, at, s0 - 0.05, s0 + 2.58, 4.26, 4.31, D, D + 0.07, 'tb')
          strokes(trim, BMT_LETTERS(), { width: 30, depth: 0.05, place })
          strokes(red, BMT_LETTERS(), { width: 13, depth: 0.065, place, flat: true })
          strokes(trim, LINES_LETTERS(), { width: 17, depth: 0.05, place })
        } else {
          strokes(trim, [[[133, 357], [133, 145], [230, 155], [240, 215], [205, 238], [133, 238]], [[205, 238], [275, 270], [265, 335], [215, 357], [133, 357]], [[328, 372], [322, 145], [411, 350], [487, 145], [489, 372]], [[515, 142], [667, 142]], [[592, 142], [592, 374]]], { width: 34, depth: 0.03, place, flat: true })
          strokes(trim, [[[858, 189], [858, 305], [933, 305]], [[982, 189], [982, 312]], [[1052, 312], [1052, 196], [1131, 304], [1131, 189]], [[1271, 197], [1205, 197], [1205, 305], [1277, 305]], [[1205, 251], [1252, 251]], [[1370, 200], [1315, 205], [1318, 238], [1376, 262], [1370, 305], [1308, 300]]], { width: 24, depth: 0.03, place, flat: true })
        }
      }
      if (det) {
        raised(trim, at, disc(LC, 5.44, 0.51, 0.51, 20), D, D + 0.12)
        shape(plaque, at, disc(LC, 5.44, 0.385, 0.385, 20), D + 0.13)
        strokes(trim, MONOGRAM(), { width: 26, depth: 0.03, place: (u, v, w) => at(LC + u / 725, 5.44 - v / 725, D + 0.13 + w) })
        for (const [s, z] of [[8.31, 4.8], [13.2, 4.8], [21.75, 4.8], [26.45, 4.8]]) { bar(trim, at, s - 0.26, s + 0.26, z - 0.26, z + 0.26, D, D + 0.04); for (let i = 0; i < 4; i++) shape(trim, at, disc(s + 0.12 * Math.cos((i * Math.PI) / 2), z + 0.12 * Math.sin((i * Math.PI) / 2), 0.09, 0.09, 6), D + 0.08) }
        for (const s of [5.15, 28.95]) raised(trim, at, [[s, 4.88], [s + 0.22, 5.15], [s + 0.24, 5.5], [s, 5.56], [s - 0.24, 5.5], [s - 0.22, 5.15]], D, D + 0.07)
        bar(trim, at, 2.4, 31.06, 3.75, 3.9, D, D + 0.1, 'tb') // moulding over the lace
        for (let i = 0; i < 50; i++) { const c = 2.76 + (i * 27.95) / 49; band(trim, at, arcPts(c, 3.42, 0.2, 0.2, 5), arcPts(c, 3.42, 0.27, 0.29, 5), D + 0.05) }
        for (const z of [5.0, 5.8]) bar(trim, at, 2.44, 31.02, z, z + 0.02, D, D + 0.015, 'tb')
        // Gooseneck lamps under the edge, shining up at the tiles.
        for (let i = 0; i < 23; i++) { const s = 2.9 + i * 1.265, q = at(s, 0, D + 0.3); rod(trim, at(s, SOFFIT, D - 0.05), at(s, 3.2, D + 0.28), 0.05); turned(lamp, q[0], q[1], [[0, 3.13], [0.11, 3.24], [0, 3.35]], 6) }
      } else { shape(trim, at, disc(LC, 5.44, 0.55, 0.55, 10), D + 0.02); shape(green, at, disc(LC, 5.44, 0.42, 0.42, 10), D + 0.04) }

      // Under it: posts, shop fronts, the entrance and its neon name.
      for (const s of [1.3, 4.0, 8.55, 12.5, 14.6, 20.6, 25.95, 31.6]) { const [x, y] = P(s, -0.15); obox(steel, x, y, 0.42, 0.42, 0, SOFFIT, -0.025) }
      for (const [s0, s1] of [[1.7, 4.6], [5.1, 8.3], [12.9, 20.3], [21.6, 25.4], [26.6, 31.2]]) rect(win, at, s0, s1, 0.3, s0 === 12.9 ? 2.5 : 2.6, -2.14)
      if (det) strokes(neon, CONEY(), { width: 30, depth: 0.1, place: (u, v, w) => at((785 + u / 7 - 131.4) / 45.32, (156.3 - v / 7) / 45.25, 0.35 + w), back: true })
    }
  }

  // ---------------------------------------------------- the signal tower

  {
    const cx = 2.5, cy = -149.5, W2 = 8.0, D2 = 10.5 // square to Stillwell Avenue
    const at = (u: number, v: number): XY => [cx + u * CT - v * ST, cy + u * ST + v * CT]
    // Legs from the street to the cab's floor.
    for (const [du, dv] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      const [x, y] = at(du * (W2 / 2 - 0.4), dv * (D2 / 2 - 0.4))
      obox(green, x, y, 0.6, 0.6, 0, 9.0, TH)
    }
    obox(green, cx, cy, W2, D2, 9.0, 9.7, TH, true)
    // Brick cab with windows on every side.
    const ring: XY[] = [at(-W2 / 2 + 0.3, -D2 / 2 + 0.3), at(W2 / 2 - 0.3, -D2 / 2 + 0.3), at(W2 / 2 - 0.3, D2 / 2 - 0.3), at(-W2 / 2 + 0.3, D2 / 2 - 0.3)]
    prism({ wall: brick, win: null, roof: null, ring, z0: 9.7, z1: 13.3, facade: null, bevel: 0.2 })
    for (let i = 0; i < 4; i++) {
      const p0 = ring[i], p1 = ring[(i + 1) % 4], Lp = Math.hypot(p1[0] - p0[0], p1[1] - p0[1])
      for (const t of Lp > 8 ? [0.25, 0.5, 0.75] : [0.3, 0.7]) rectPanel(win, p0, p1, Lp * t, 1.6, 10.4, 12.6)
    }
    // Green hipped roof with deep eaves, its ridge along the tracks.
    const e = 0.9, k = Math.min(W2, D2) / 2 + e
    const r3 = [at(-W2 / 2 - e, -D2 / 2 - e), at(W2 / 2 + e, -D2 / 2 - e), at(W2 / 2 + e, D2 / 2 + e), at(-W2 / 2 - e, D2 / 2 + e)].map(([x, y]) => [x, y, 13.3] as V3)
    green.cap(r3, false)
    const ridgeA: V3 = [...at(0, -D2 / 2 - e + k), 15.7], ridgeB: V3 = [...at(0, D2 / 2 + e - k), 15.7]
    green.tri(r3[0], r3[1], ridgeA)
    green.quad(r3[1], r3[2], ridgeB, ridgeA)
    green.tri(r3[2], r3[3], ridgeB)
    green.quad(r3[3], r3[0], ridgeA, ridgeB)
  }

  return { tan, green, win, trim, glass, brick, lamp, neon, red, steel, plaque, flat }
}

/** The bulbs and the lamps under the canopy light the station house's street fronts. */
const lit = (p: V3, n: V3) => {
  const [x, y, z] = p
  if (y > -152 || n[2] > 0.6) return 0
  if (y < -200.2 && z < 7.3 && n[1] < -0.5) return Math.max(0.3, 0.95 - (z - 3.4) * 0.16) // the terracotta
  if (z > 3.3 && z < 9.8 && (n[0] < -0.8 || y < -199)) return 0.4 // the arcade
  return z > 17.4 && x > 36 ? 0.35 : 0
}

if (import.meta.main) for (const det of [false, true]) {
  const m = build(det), washed = (s: ReturnType<typeof finish>) => ({ ...s, floodlight: lit })
  await save('Coney Island–Stillwell Avenue', 'nyc-stillwell-terminal', det, [
    { part: m.glass, material: finish('glass', 0x7f93a8, 0.24) },
    { part: m.trim, material: washed(finish('stillwell-white', 0xf2eee3)) },
    { part: m.green, material: washed(finish('stillwell-green', 0x67746a)) },
    { part: m.tan, material: washed(finish('stillwell-tan-brick', 0xd7a474)) },
    { part: m.brick, material: PALETTE.terracotta },
    { part: m.win, material: PALETTE.window },
    ...(det ? [
      { part: m.steel, material: washed(finish('stillwell-blue-steel', 0x4f8296)) },
      { part: m.plaque, material: washed(finish('stillwell-green-tile', 0x6f9c8a)) },
      { part: m.flat, material: finish('stillwell-roof', 0x8b8f8f) },
      { part: m.red, material: washed(finish('stillwell-bmt-red', 0xb05a6c)) },
      { part: m.neon, material: finish('neon-coney-red', 0xdc5a4a) },
      { part: m.lamp, material: finish('lamp-bulbs', 0xf4ead0) },
    ] : [{ part: m.lamp, material: finish('neon-lantern', 0xe9e2cf) }]),
  ], { bearing: 0, osm: 'way/248496231', height: 26 }, 6500)
}
