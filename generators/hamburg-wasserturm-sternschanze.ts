/**
 * Wasserturm im Sternschanzenpark (Schanzenturm), Hamburg, Sternschanze 6:
 * the city water tower of 1907-10 by Wilhelm Schwarz (Hamburger
 * Wasserwerke), once the largest water tower in Europe, in use until 1961
 * and converted 2004-07 into the Mövenpick Hotel, as it stands today:
 * original procedural geometry, CC0-1.0.
 * bun generators/hamburg-wasserturm-sternschanze.ts
 * Writes models/hamburg-wasserturm-sternschanze.glb (Low) and
 * models/hamburg-wasserturm-sternschanze.detail.glb (High).
 *
 * Model frame: x, y, z = east, north, up in the turned frame, metres;
 * catalog bearing 29.7, so the octagon's faces look along the model axes and
 * diagonals. Face k looks out at math angle k*45 deg (k = 0 east of the
 * model, real bearing 119.7). Origin = area centroid of the OSM outline
 * way/23651222 (9.970682 E, 53.564686 N).
 *
 * The lead's brief called it a round tower with a conical roof. Every photo
 * and the orthophoto show an octagon (de.wikipedia: "achteckig, Durchmesser
 * 32 m"), with a stepped octagonal zinc roof and a glass pyramid; built so.
 *
 * What makes it the Schanzenturm, and how each is drawn
 * 1. The massive octagonal shaft of deep red-brown brick, 30.6 m across the
 *    flats: on each face five tall recessed window columns between brick
 *    pilasters, closed by round arches under a corbelled brick frieze; below
 *    them a row of deep-set wide windows and a plain wall of punched
 *    windows (five per face), big windows and the ground storey.
 * 2. The pale stone corbels at the eight corners, carrying the
 *    cantilevered former tank storey.
 * 3. The tank storey, clad in grey zinc and glazed in vertical strips since
 *    2007, overhanging the shaft by about 1 m, with a projecting eave.
 * 4. The stepped octagonal zinc roof of the hotel conversion: a steep lower
 *    slope with two rows of dormers (half-moon below, rectangular above),
 *    a ledge, an upper slope with half-moon dormers, a glazed band and a
 *    glass pyramid, a small lantern and a spike with a ball.
 * 5. The stair shaft of darker brick standing out of the SSE face next to
 *    its west corner, rising into a zinc box through the tank storey.
 *
 * Annexes: the hotel's 2007 wings (OSM way/488832772, 2 levels, and
 * way/649291784, layer -1) are dug into the hill around the tower: from
 * above (orthophoto 2024) they are lawn and paving inside low parapet walls
 * with glass skylight pyramids. The reception is a separate pavilion at the
 * foot of the hill, joined to the tower only by an underground ramp tunnel
 * (photo "...-171300416", moving walkway): a separate building, left out.
 * A construction photo of 2006 ("Schanzenturm Glasanbau", Grünheid, public
 * domain) shows a low glazed annex at the tower's foot, so way/488832772
 * does meet the tower above ground; but no current photo shows its form
 * (the orthophoto suggests a sunken lawn courtyard inside a narrow
 * flat-roofed L), so it is not modelled and the map keeps drawing it from
 * OSM (2 levels). way/649291784 (the ring round the tower, layer -1 but
 * tagged 12 levels) is earth-covered park today; it is in `replaces`, since
 * the tank storey overhangs it and the map would otherwise extrude it round
 * the shaft.
 *
 * Sources
 * - OSM, (c) OpenStreetMap contributors, ODbL: outline way/23651222
 *   (building=water_tower, 13 levels, height 65 m, start_date 1907).
 *   A regular octagon: circumradius 16.48-16.63 m, sides 12.2-13.4 m, side
 *   directions 30.5, 74.9, 119.0, 164.6 deg (mean mod 45 = 29.7 = bearing).
 *   The SSE side carries extra nodes 3.7 m apart at its west end, where the
 *   stair shaft stands.
 * - LGV Hamburg orthophoto 2024 (DOP 20 cm), Freie und Hansestadt Hamburg,
 *   LGV, Datenlizenz Deutschland Namensnennung 2.0 (dl-de/by-2-0): the
 *   octagonal roof plan, the rings of dormers, the glazed ring and the zinc
 *   top of the pyramid, the sunken annexes.
 *   The LoD2-DE service (api.hamburg.de) timed out on every try while this
 *   was built, so no LoD2 height was used; see the heights below.
 * - Published: de.wikipedia "Sternschanzenpark" (section Schanzenturm):
 *   1907-10, Wilhelm Schwarz, 57.5 m high, octagonal, 32 m across, hotel
 *   2004-07; its introduction says 60 m. OSM gives 65 m.
 * - Photos (Wikimedia Commons, Category:Wasserturm im Sternschanzenpark),
 *   opened and compared:
 *   "Wasserturm Sternschanze (Hamburg-Sternschanze).1.19117.ajb", and ".2",
 *     Ajepbah, CC BY-SA 3.0 de (from the SSE; the scale for every height)
 *     https://commons.wikimedia.org/wiki/File:Wasserturm_Sternschanze_(Hamburg-Sternschanze).1.19117.ajb.jpg
 *     https://commons.wikimedia.org/wiki/File:Wasserturm_Sternschanze_(Hamburg-Sternschanze).2.19117.ajb.jpg
 *   "2018-04-23 Hamburg-7100", "-7101", "-7102", Olaf Kosinsky, CC BY-SA 3.0 de
 *     https://commons.wikimedia.org/wiki/File:2018-04-23_Hamburg-7100.jpg
 *     https://commons.wikimedia.org/wiki/File:2018-04-23_Hamburg-7102.jpg
 *   "Mövenpick Hotel Hamburg im Wasserturm im Sternschanzenpark-123725438",
 *     "-02", "-171300416", Raimond Spekking, CC BY-SA 4.0 (the WNW face
 *     from the terrace, full height; the reception pavilion; the tunnel)
 *     https://commons.wikimedia.org/wiki/File:M%C3%B6venpick_Hotel_Hamburg_im_Wasserturm_im_Sternschanzenpark-123725438.jpg
 *   "Hamburg wieza Sternschanze 1" to "6", Andrzej Otrębski, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Hamburg_wieza_Sternschanze_5.jpg
 *   "Sternschanze - panoramio", Sebastian "sebrem" B. (as Commons gives it), CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Sternschanze_-_panoramio.jpg
 *   "Movenpick, Hamburg (1X7A3593)", Matti Blume, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Movenpick,_Hamburg_(1X7A3593).jpg
 *   No look-only sources were used.
 *
 * Measured / published / estimated
 * - Plan: OSM, checked on the orthophoto (apothem 15.32 m).
 * - Heights, estimated from photo "ajb.1" (taken 246 m south, near frontal
 *   on the SSE face, a 12.7 m face as scale, 37 px/m), and the storey count
 *   from "7102" and "-123725438": brick shaft 39 m (12 storeys of about
 *   2.95 m and the frieze), tank storey to 3.7 m above it, eave 4.6, roof
 *   ledge 10.9, top of the upper slope 13.7, glazed band to 16.4, pyramid
 *   apex 21.1, ball top 24.7 m above the brick: 63.7 m in all, between
 *   Wikipedia's 57.5 m and OSM's 65 m. The roof steps lie up to 16 m behind
 *   the face used for scale and the camera looks up about 6 deg, so each
 *   step's photo height was raised by (depth x tan 6 deg), 0.3-1.6 m.
 *   No LoD2 or lidar height was available to check these: doubt +-2 m.
 * - Window columns, rows and their heights below the brick top from "7102"
 *   (2.25 m column spacing, five per face), the lower rows from
 *   "-123725438"; dormer places from "ajb.1" and "7100" (2.8 m either side
 *   of each face's centre).
 * - Colours sampled from the daylight photos: deep red-brown brick, the
 *   stair shaft darker, pale grey stone corbels, mid-grey zinc, green-grey
 *   glass. The pyramid is glazed in a ring at its foot and zinc above
 *   (orthophoto: dark centre; ajb.1).
 * - Ground: the map's terrain rises about 1.5 m across the footprint;
 *   y = 0 is the lowest. The dark granite plinth (0.9 m, photo -123725438)
 *   is flush with the brick, so no ledge sits under the hill's terrain.
 * - Night: the hotel rooms glow (windows, tank storey glazing, dormers);
 *   the glass pyramid stays dark. No photo shows floodlighting.
 * - Doubts: the stair shaft's projection (0.7 m) is from the photos; the
 *   NNE faces are seen only in "wieza 1, 2" through trees and repeat the
 *   others.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

type XY = [number, number]

// ===== Dimensions ===========================================================
const AP = 15.32 // apothem of the brick shaft (OSM)
const C8 = Math.cos(Math.PI / 8)
const HB = 39.0 // top of the brick shaft
const OV = 1.0 // overhang of the tank storey
const TK = HB + 3.7 // top of the tank storey glazing / eave cornice
const E0 = HB + 4.6 // foot of the zinc roof
const LEDGE = HB + 10.9, UP = HB + 13.7, BAND = HB + 16.4, PYR = HB + 16.7, APEX = HB + 21.1
const COLS = [-4.4, -2.2, 0, 2.2, 4.4] // window columns on a face
const PIER_K = 7, PIER_S0 = -5.45, PIER_S1 = -2.45, PIER_D = 0.7 // the stair shaft

function build(detail: boolean) {
  const brick = new Part(), dark = new Part(), stone = new Part(), zinc = new Part(), win = new Part(), glass = new Part()
  const SO = 0.06 // stand-off of panels from the wall behind them

  /** A planar convex polygon, its winding chosen to face `out`. */
  function poly(part: Part, q: V3[], out: V3) {
    let n: V3 = [0, 0, 0]
    q.forEach((a, i) => {
      const b = q[(i + 1) % q.length]
      n = [n[0] + (a[1] - b[1]) * (a[2] + b[2]), n[1] + (a[2] - b[2]) * (a[0] + b[0]), n[2] + (a[0] - b[0]) * (a[1] + b[1])]
    })
    const pts = n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0 ? [...q].reverse() : q
    for (let i = 1; i < pts.length - 1; i++) {
      const [a, b, c] = [pts[0], pts[i], pts[i + 1]]
      const cr = [(b[1] - a[1]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[1] - a[1]), (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]), (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])]
      if (Math.hypot(cr[0], cr[1], cr[2]) > 1e-7) part.tri(a, b, c)
    }
  }
  /** The octagon of apothem `a` at height z, counter-clockwise from above. */
  const oct = (a: number, z: number): V3[] =>
    Array.from({ length: 8 }, (_, k) => {
      const f = Math.PI / 8 + (k * Math.PI) / 4, r = a / C8
      return [r * Math.cos(f), r * Math.sin(f), z] as V3
    })
  /** Octagonal rings lofted from the bottom up: [apothem, height]. */
  const stack = (part: Part, prof: [number, number][]) => part.loft(prof.map(([a, z]) => oct(a, z)))
  /** A flat octagonal annulus at z between two apothems, facing up or down. */
  function annulus(part: Part, a0: number, a1: number, z: number, up: boolean) {
    const i = oct(Math.min(a0, a1), z), o = oct(Math.max(a0, a1), z)
    for (let k = 0; k < 8; k++) poly(part, [i[k], o[k], o[(k + 1) % 8], i[(k + 1) % 8]], [0, 0, up ? 1 : -1])
  }

  /** Face k's frame at apothem a(z): s along it left to right seen from outside, d out of it. */
  function face(k: number, a: (z: number) => number = () => AP) {
    const th = (k * Math.PI) / 4, n: XY = [Math.cos(th), Math.sin(th)], t: XY = [-n[1], n[0]]
    const P = (s: number, z: number, d = 0): V3 => [n[0] * (a(z) + d) + t[0] * s, n[1] * (a(z) + d) + t[1] * s, z]
    const N: V3 = [n[0], n[1], 0]
    const quad = (part: Part, s: number, w: number, z0: number, z1: number, d = SO) =>
      poly(part, [P(s - w / 2, z0, d), P(s + w / 2, z0, d), P(s + w / 2, z1, d), P(s - w / 2, z1, d)], N)
    /** A round-headed outline: jambs from z0 to the springing, then a semicircle. */
    const arch = (s: number, w: number, z0: number, spring: number, d: number, m = detail ? 8 : 6): V3[] => {
      const pts: V3[] = [P(s - w / 2, z0, d), P(s + w / 2, z0, d)]
      for (let i = 0; i <= m; i++) pts.push(P(s + (w / 2) * Math.cos((Math.PI * i) / m), spring + (w / 2) * Math.sin((Math.PI * i) / m), d))
      return pts
    }
    const arched = (part: Part, s: number, w: number, z0: number, spring: number, d = SO) => poly(part, arch(s, w, z0, spring, d), N)
    /** A block standing out of the wall by d, with its sides and top (and bottom if asked). */
    const block = (part: Part, s: number, w: number, z0: number, z1: number, d: number, top: Part | null = part, bottom = false) => {
      const [p, q] = [s - w / 2, s + w / 2]
      poly(part, [P(p, z0, d), P(q, z0, d), P(q, z1, d), P(p, z1, d)], N)
      poly(part, [P(p, z0, 0), P(p, z0, d), P(p, z1, d), P(p, z1, 0)], [-t[0], -t[1], 0])
      poly(part, [P(q, z0, 0), P(q, z0, d), P(q, z1, d), P(q, z1, 0)], [t[0], t[1], 0])
      if (top) poly(top, [P(p, z1, 0), P(q, z1, 0), P(q, z1, d), P(p, z1, d)], [0, 0, 1])
      if (bottom) poly(part, [P(p, z0, 0), P(q, z0, 0), P(q, z0, d), P(p, z0, d)], [0, 0, -1])
    }
    return { n, t, P, N, quad, arch, arched, block }
  }

  // ===== The brick shaft =====================================================
  // The dark granite plinth, flush (a ledge would sit under the map's terrain on the hill), and the brick.
  // In 1 m strips, so the map's ground check finds the foot of the wall all round.
  for (let k = 0; k < 8; k++) {
    const f = face(k), L = 2 * AP * Math.tan(Math.PI / 8), n = 13
    for (let i = 0; i < n; i++) f.quad(dark, -L / 2 + ((i + 0.5) * L) / n, L / n, 0, 0.9, 0)
  }
  stack(brick, [[AP, 0.9], [AP, HB]])

  for (let k = 0; k < 8; k++) {
    const f = face(k)
    const pier = k === PIER_K
    const onPier = (s: number, w = 0) => pier && s + w / 2 > PIER_S0 - 0.2 && s - w / 2 < PIER_S1 + 0.2
    // --- The upper zone: pilasters between five window columns, round arches, frieze.
    const zc0 = HB - 16.3, zSpring = HB - 3.45
    for (const s of [-5.5, -3.3, -1.1, 1.1, 3.3, 5.5]) {
      if (onPier(s, 1.1)) continue
      f.block(brick, s, 1.1, zc0, zSpring + 0.55, 0.25)
    }
    for (const s of COLS) {
      if (onPier(s, 1.1)) continue
      if (detail) {
        // One small window a storey, the top one round-headed; the arch's brick ring.
        f.arched(win, s, 0.62, HB - 4.4, zSpring, SO)
        for (const zc of [HB - 6.4, HB - 9.3, HB - 12.2, HB - 15.1]) f.quad(win, s, 0.62, zc - 0.6, zc + 0.5)
        const oo = f.arch(s, 1.1, zSpring, zSpring, 0.12, 8), ii = f.arch(s, 0.8, zSpring, zSpring, 0.12, 8)
        for (let i = 2; i < oo.length - 1; i++) poly(brick, [oo[i], oo[i + 1], ii[i + 1], ii[i]], f.N)
      } else {
        // Grouped: the arched top window, then two panels of two storeys each.
        f.arched(win, s, 0.7, HB - 4.5, zSpring, SO)
        f.quad(win, s, 0.7, HB - 9.9, HB - 5.8)
        f.quad(win, s, 0.7, HB - 15.7, HB - 11.6)
      }
    }
    // The frieze: a projecting band and (detail) a corbel table of brick blocks.
    f.block(brick, 0, 12.0, HB - 1.3, HB - 0.8, 0.18)
    if (detail) for (let s = -5.6; s <= 5.61; s += 0.8) if (!onPier(s)) f.block(brick, s, 0.32, HB - 2.1, HB - 1.3, 0.12, brick, true)
    // --- The row of deep-set wide windows (the former tank-floor openings).
    for (const s of COLS) {
      if (onPier(s, 1.6)) continue
      f.quad(win, s, 1.5, HB - 18.4, HB - 17.1)
      if (detail) {
        // Their grey metal frames (photos 7102, sebrem).
        f.quad(zinc, s, 1.75, HB - 18.6, HB - 18.4, SO)
        f.block(zinc, s, 1.75, HB - 18.8, HB - 18.6, 0.14)
      }
    }
    // --- The punched windows: four storeys, five a face.
    for (const s of COLS) {
      if (onPier(s, 1.1)) continue
      if (detail) for (const zc of [HB - 20.5, HB - 23.5, HB - 26.6, HB - 29.7]) f.quad(win, s, 0.95, zc - 0.65, zc + 0.65)
      else { f.quad(win, s, 0.95, HB - 24.2, HB - 19.8); f.quad(win, s, 0.95, HB - 30.4, HB - 26.0) }
    }
    // --- Big windows over the ground storey, the string course, the ground storey.
    for (const s of [-4.4, 0, 4.4]) if (!onPier(s, 1.8)) f.quad(win, s, 1.7, HB - 34.2, HB - 32.2)
    f.block(brick, 0, 12.2, HB - 35.0, HB - 34.7, 0.12)
    for (const s of [-4.4, 4.4]) if (!onPier(s, 1.8)) f.quad(win, s, 1.5, 1.1, 3.1)
    if (k === 4) f.quad(win, 0, 1.3, 1.1, 3.3) // the terrace door (WNW face, photo -123725438)
    if (detail) for (const s of [-4.4, 0, 4.4]) if (!onPier(s, 1.8)) f.block(stone, s, 1.9, HB - 34.45, HB - 34.2, 0.12)
  }

  // ===== The stair shaft =====================================================
  {
    const f = face(PIER_K), w = PIER_S1 - PIER_S0, sc = (PIER_S0 + PIER_S1) / 2
    f.block(dark, sc, w, 0, HB, PIER_D, null)
    const g = face(PIER_K, () => AP + PIER_D)
    // Slit windows up its front, one every few storeys (ajb.1, 7100).
    for (const zc of detail ? [8, 11, 14, 17, 20, 23, 26, 29, 32, 35] : [11, 17, 23, 29, 35]) g.quad(win, sc, 0.45, zc - 0.5, zc + 0.5)
    // The zinc box over it through the tank storey, standing past the glazing.
    f.block(zinc, sc, w + 0.2, HB, TK + 0.35, OV + 0.4, zinc, true)
  }

  // ===== Corner corbels ======================================================
  for (let k = 0; k < 8; k++) {
    const f = Math.PI / 8 + (k * Math.PI) / 4, r: XY = [Math.cos(f), Math.sin(f)], tg: XY = [-r[1], r[0]], R = AP / C8
    const w = 1.2
    // Profile: (out from the corner, height); buried 0.7 inside the brick.
    const prof: [number, number][] = detail
      ? [[-0.7, HB - 5.7], [0.15, HB - 5.7], [0.45, HB - 5.3], [0.6, HB - 4.4], [0.85, HB - 4.2], [0.95, HB - 2.6], [1.15, HB - 2.4], [1.15, HB], [-0.7, HB]]
      : [[-0.7, HB - 5.7], [0.15, HB - 5.7], [0.6, HB - 5.1], [1.1, HB - 3.9], [1.1, HB], [-0.7, HB]]
    const Q = (o: number, z: number, side: number): V3 => [r[0] * (R + o) + tg[0] * side * w / 2, r[1] * (R + o) + tg[1] * side * w / 2, z]
    poly(stone, prof.map(([o, z]) => Q(o, z, 1)), [tg[0], tg[1], 0])
    poly(stone, prof.map(([o, z]) => Q(o, z, -1)), [-tg[0], -tg[1], 0])
    for (let i = 0; i < prof.length - 1; i++) {
      const [a, b] = [prof[i], prof[i + 1]]
      if (a[1] === HB && b[1] === HB) continue
      const nz = b[0] - a[0], nr = -(b[1] - a[1])
      poly(stone, [Q(a[0], a[1], -1), Q(b[0], b[1], -1), Q(b[0], b[1], 1), Q(a[0], a[1], 1)], [r[0] * -nr, r[1] * -nr, -nz])
    }
  }

  // ===== The tank storey =====================================================
  const AT = AP + OV
  annulus(zinc, AP, AT, HB, false)
  stack(zinc, [[AT, HB], [AT, TK]])
  for (let k = 0; k < 8; k++) {
    const f = face(k, () => AT)
    const lo = k === PIER_K ? PIER_S1 + 0.35 : -5.35, hi = 5.35
    if (detail) {
      // Vertical glass strips between zinc mullions.
      const n = Math.round((hi - lo) / 1.2)
      for (let i = 0; i < n; i++) f.quad(win, lo + ((i + 0.5) * (hi - lo)) / n, (hi - lo) / n - 0.3, HB + 0.5, TK - 0.35)
      f.block(zinc, 0, 12.4, HB + 0.3, HB + 0.5, 0.12)
    } else f.quad(win, (lo + hi) / 2, hi - lo, HB + 0.5, TK - 0.35)
  }
  // The eave: a flared cornice standing out past the glazing.
  stack(zinc, [[AT, TK], [AT + 0.45, TK + 0.35], [AT + 0.45, E0]])
  annulus(zinc, AT + 0.45, 16.0, E0, true)

  // ===== The stepped roof ====================================================
  const lowerA = (z: number) => 16.0 + ((z - E0) / (LEDGE - E0)) * (12.9 - 16.0)
  const upperA = (z: number) => 12.6 + ((z - (LEDGE + 0.3)) / (UP - LEDGE - 0.3)) * (8.9 - 12.6)
  stack(zinc, [[16.0, E0], [12.9, LEDGE]])
  annulus(zinc, 12.9, 13.3, LEDGE, false)
  stack(zinc, [[13.3, LEDGE], [13.3, LEDGE + 0.3]])
  annulus(zinc, 13.3, 12.6, LEDGE + 0.3, true)
  stack(zinc, [[12.6, LEDGE + 0.3], [8.9, UP]])
  stack(glass, [[8.9, UP], [6.4, BAND]])
  stack(zinc, [[6.4, BAND], [6.4, PYR]])
  annulus(zinc, 6.4, 5.9, PYR, true)
  // The pyramid: a ring of glazing at its foot, zinc above (orthophoto: dark centre).
  const pyrA = (z: number) => 5.9 + ((z - PYR) / (APEX - PYR)) * (0.7 - 5.9)
  stack(glass, [[5.9, PYR], [pyrA(PYR + 1.6), PYR + 1.6]])
  stack(zinc, [[pyrA(PYR + 1.6), PYR + 1.6], [0.7, APEX]])
  // The lantern, its cap, the spike and the ball.
  stack(zinc, [[0.7, APEX], [0.7, APEX + 1.0], [0.95, APEX + 1.05], [0.95, APEX + 1.2], [0.12, APEX + 2.0], [0.07, APEX + 3.1]])
  {
    const m = detail ? 10 : 8, rb = 0.32, zc = APEX + 3.3
    const rings: V3[][] = []
    for (let i = 1; i < m; i++) {
      const ph = -Math.PI / 2 + (Math.PI * i) / m
      rings.push(Array.from({ length: 8 }, (_, j) => [rb * Math.cos(ph) * Math.cos((j * Math.PI) / 4), rb * Math.cos(ph) * Math.sin((j * Math.PI) / 4), zc + rb * Math.sin(ph)] as V3))
    }
    zinc.loft(rings)
    zinc.cap(rings[rings.length - 1], true)
    zinc.cap(rings[0], false)
  }
  if (detail) {
    // Ribs on the glass: zinc bars down the hips and across the band.
    for (let k = 0; k < 8; k++) {
      const f0 = Math.PI / 8 + (k * Math.PI) / 4, r: XY = [Math.cos(f0), Math.sin(f0)], tg: XY = [-r[1], r[0]]
      const rib = (a0: number, z0: number, a1: number, z1: number) => {
        const R0 = a0 / C8 + 0.07, R1 = a1 / C8 + 0.07, h = 0.1
        const p = (R: number, z: number, s: number): V3 => [r[0] * R + tg[0] * s, r[1] * R + tg[1] * s, z]
        const nz = R1 - R0, nr = -(z1 - z0), l = Math.hypot(nz, nr)
        poly(zinc, [p(R0, z0, -h), p(R0, z0, h), p(R1, z1, h), p(R1, z1, -h)], [(r[0] * -nr) / l, (r[1] * -nr) / l, -nz / l])
      }
      rib(8.9, UP, 6.4, BAND)
      rib(5.9, PYR, pyrA(PYR + 1.6), PYR + 1.6)
    }
    // Railings: on the ledge and round the eave, a rail on posts.
    for (const [a, z, h] of [[13.15, LEDGE + 0.3, 0.9], [AT + 0.3, E0, 0.9]] as [number, number, number][]) {
      for (let k = 0; k < 8; k++) {
        const f = face(k, () => a), L = (2 * a * Math.tan(Math.PI / 8)) - 0.2
        f.block(zinc, 0, L, z + h - 0.08, z + h, 0.06, zinc, true)
        const n = Math.round(L / 1.6)
        for (let i = 0; i <= n; i++) f.block(zinc, -L / 2 + (i * L) / n, 0.07, z, z + h - 0.08, 0.06, null)
      }
    }
  }

  // ===== Dormers =============================================================
  /** A half-moon dormer on a slope: a zinc half-cylinder with a glazed lunette. */
  function lunette(k: number, a: (z: number) => number, s: number, rr: number, zb: number) {
    const f = face(k, () => a(zb))
    const depth = a(zb) - a(zb + rr) + 0.4, m = detail ? 8 : 6
    const ring = (d: number) => Array.from({ length: m + 1 }, (_, i) => f.P(s + rr * Math.cos((Math.PI * i) / m), zb + rr * Math.sin((Math.PI * i) / m), d))
    const front = ring(0), back = ring(-depth)
    poly(zinc, front, f.N)
    for (let i = 0; i < m; i++) zinc.quad(front[i + 1], front[i], back[i], back[i + 1])
    const wr = rr - (detail ? 0.2 : 0.18), zw = zb + 0.12
    poly(win, Array.from({ length: m + 1 }, (_, i) => f.P(s + wr * Math.cos((Math.PI * i) / m), zw + (wr - 0.06) * Math.sin((Math.PI * i) / m), SO)), f.N)
    if (detail) f.quad(zinc, s, 0.1, zw, zw + wr - 0.1, SO + 0.06)
  }
  /** A rectangular dormer on a slope: a zinc box with a window. */
  function boxDormer(k: number, a: (z: number) => number, s: number, w: number, zb: number, zt: number) {
    const f = face(k, () => a(zb))
    const depth = a(zb) - a(zt + 0.2) + 0.3
    f.block(zinc, s, w, zb, zt, 0.0, null)
    const g = face(k, () => a(zb) - depth)
    const p = s - w / 2, q = s + w / 2
    poly(zinc, [g.P(p, zb), f.P(p, zb), f.P(p, zt), g.P(p, zt)], [-f.t[0], -f.t[1], 0])
    poly(zinc, [f.P(q, zb), g.P(q, zb), g.P(q, zt), f.P(q, zt)], [f.t[0], f.t[1], 0])
    poly(zinc, [g.P(p, zt), f.P(p, zt, 0.15), f.P(q, zt, 0.15), g.P(q, zt)], [0, 0, 1])
    poly(zinc, [f.P(p, zt), f.P(q, zt), f.P(q, zt, 0.15), f.P(p, zt, 0.15)], [0, 0, -1])
    poly(zinc, [f.P(p, zt), f.P(p, zt, 0.15), f.P(q, zt, 0.15), f.P(q, zt)].map((v) => v), f.N)
    f.quad(win, s, w - 0.3, zb + 0.15, zt - 0.15)
    if (detail) for (const ds of [-w / 6, w / 6]) f.quad(zinc, s + ds, 0.08, zb + 0.15, zt - 0.15, SO + 0.06)
  }
  for (let k = 0; k < 8; k++) {
    for (const s of [-2.8, 2.8]) {
      lunette(k, lowerA, s, 1.35, E0 + 1.0)
      boxDormer(k, lowerA, s, 2.4, E0 + 3.6, E0 + 4.7)
      lunette(k, upperA, s * 0.72, 0.95, LEDGE + 0.55)
    }
  }

  return { brick, dark, stone, zinc, win, glass }
}

// ===== Materials ============================================================
if (import.meta.main) {
  for (const detail of [false, true]) {
    const m = build(detail)
    const parts: { part: Part; material: MaterialSpec }[] = [
      { part: m.brick, material: { ...finish('schanzenturm-brick', 0x82483c) } },
      { part: m.dark, material: { ...finish('schanzenturm-brick-dark', 0x6a4038) } },
      { part: m.stone, material: { ...finish('schanzenturm-stone', 0xcdcac0) } },
      { part: m.zinc, material: { ...finish('schanzenturm-zinc', 0x6a757e, 0.6) } },
      { part: m.win, material: { ...PALETTE.window } },
      { part: m.glass, material: { ...PALETTE.glass, color: 0x5f7d80 } },
    ]
    const name = detail ? 'hamburg-wasserturm-sternschanze.detail' : 'hamburg-wasserturm-sternschanze'
    const glb = writeGlb('hamburg-wasserturm-sternschanze', parts)
    await Bun.write(new URL(`../models/${name}.glb`, import.meta.url), glb)
    console.log(`${name} ${parts.reduce((k, p) => k + p.part.triangles, 0)} triangles, ${(glb.length / 1024).toFixed(0)} KB`)
  }
}
