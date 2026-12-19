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
 * 6. The hotel's annex of 2007 at the tower's SSW foot (OSM way/488832772,
 *    hotel, 2 levels): a long two-storey glass pavilion with pale frames, a
 *    projecting floor band, dark louvred bays in the middle and one closed
 *    pale bay, under a thin flat roof that reaches about 1.6 m past the glass
 *    on a soffit sloping up to the edge. From above: a planted roof inside a
 *    pale rim, notched round the tower. A gallery and a low link roof join
 *    it to the tower.
 *
 * Left out: way/649291784 (the ring round the tower, layer -1 though tagged
 * 12 levels) is earth-covered lawn and terrace with glass skylights in it; it
 * is in `replaces`, since the tank storey overhangs it and the map would
 * otherwise extrude it round the shaft. The reception is a separate pavilion
 * at the foot of the hill, joined only by an underground ramp tunnel (photo
 * "...-171300416"). The letters MOEVENPICK HOTEL on the annex's SE roof edge.
 *
 * The annex, measured and inferred
 * - Plan: walls from OSM, moved 0.6 m WNW so the roof overhangs both ends
 *   alike as in the photos; the roof's edge, notch, rim, plant box and
 *   skylight slot measured on the orthophotos of 2012-2026.
 * - Heights above the ground floor, from camera poses solved on the tower in
 *   "-123725438" and "wieza 4" and scaled in 041c3a7f: floor band 2.85-3.3,
 *   glass to 6.4, wall head 7.1, roof edge 7.8 m; doubt +-0.4 m.
 *   No LoD2 height: the service failed again.
 * - Bays of the SW front from 041c3a7f, a63b5b12 and a9df31f9, of the SE end
 *   (four) from 10e0dc9b; the NW end's four and the lower storey's panes on
 *   the SE end (behind shrubs) are inferred from them.
 * - The return beside the tower at the SE and the stub there are in no photo:
 *   plain. The link roof is a guess from its shadow in the orthophotos.
 * - The planted field is drawn in the zinc grey: green would be a seventh
 *   material.
 * - Ground: the hill falls about 2 m along the annex, so the ground floor of
 *   tower and annex stands LIFT above y = 0 on plain walls. That keeps the
 *   tower within 0.15 m of its height on the map before the annex was added.
 *
 * Known difference: photos 041c3a7f and 10e0dc9b, "-123725438" and the 2012
 * orthophoto show the stair shaft (5) on the SSW face (k = 6), next to its
 * west corner, not on the SSE one (k = 7). Left as approved.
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
 *   top of the pyramid. Leaf-off orthophotos 2012-2026 of the same office:
 *   the annex's roof.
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
 *   "Hamburg wieza Sternschanze 4", Andrzej Otrębski, CC BY-SA 4.0 (the
 *     annex from the NW) https://commons.wikimedia.org/wiki/File:Hamburg_wieza_Sternschanze_4.jpg
 *   "Schanzenturm Glasanbau", Grünheid, public domain (the annex in 2006)
 *     https://commons.wikimedia.org/wiki/File:Schanzenturm_Glasanbau.jpg
 * - Panoramax 360-degree photos of 2024-02-08 along the path below the annex,
 *   mbuege, CC BY-SA 4.0, the main source for the annex:
 *     041c3a7f-2383-4ea7-9070-af5f74790982, a63b5b12-6dd9-4496-996f-4c1e7848ef84 (SW front)
 *     a9df31f9-f6ec-4880-8241-fba9526f7214, f1986c07-b445-4688-94f6-8e686962a1c4 (from the S)
 *     aaf39c28-5ab0-4d8b-88c2-76d6f0b4905b (from the W), 10e0dc9b-acd5-4db9-bd05-2bc8ce0040ae (SE end)
 *     https://api.panoramax.xyz/#focus=pic&pic=<id>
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
 *   y = 0 is the lowest, at the annex. Heights here are above the ground
 *   floor (LIFT). The dark granite plinth (0.9 m, photo -123725438)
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
const LIFT = 2.0 // the tower's and annex's ground floor above y = 0 (the foot of the hill at the annex)
const PIER_K = 7, PIER_S0 = -5.45, PIER_S1 = -2.45, PIER_D = 0.7 // the stair shaft

// The annex (way/488832772): its walls (OSM), and heights above the ground floor.
const AX = { x0: -14.7, x1: 14.5, y0: -24, y1: -14.6, stubW: -8.6, stubE: 9, slab0: 2.85, slab1: 3.3, glass1: 6.4, head1: 7.1, soffit: 7.6, top: 7.8 }
/** Its walls counter-clockwise from the tower's WSW face round to its SSE face: gallery stub, north-west return and end, south-west front, south-east end and return, stub. */
const WALL: XY[] = [
  [AX.stubW, -AP / Math.SQRT1_2 - AX.stubW], [AX.stubW, AX.y1], [AX.x0, AX.y1], [AX.x0, AX.y0],
  [AX.x1, AX.y0], [AX.x1, AX.y1], [AX.stubE, AX.y1], [AX.stubE, AX.stubE - AP / Math.SQRT1_2],
]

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
    // Openings of the two lowest storeys now behind the annex: the whole SSW face, and its neighbours' near ends.
    const inAnnex = (s: number) => k === 6 || (k === 5 && s > 3)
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
    for (const s of [-4.4, 0, 4.4]) if (!onPier(s, 1.8) && !inAnnex(s)) f.quad(win, s, 1.7, HB - 34.2, HB - 32.2)
    f.block(brick, 0, 12.2, HB - 35.0, HB - 34.7, 0.12)
    for (const s of [-4.4, 4.4]) if (!onPier(s, 1.8) && !inAnnex(s)) f.quad(win, s, 1.5, 1.1, 3.1)
    if (k === 4) f.quad(win, 0, 1.3, 1.1, 3.3) // the terrace door (WNW face, photo -123725438)
    if (detail) for (const s of [-4.4, 0, 4.4]) if (!onPier(s, 1.8) && !inAnnex(s)) f.block(stone, s, 1.9, HB - 34.45, HB - 34.2, 0.12)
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

  annex()

  // ===== The foot: everything stands LIFT above y = 0, on plain walls =========
  for (const part of [brick, dark, stone, zinc, win, glass]) for (let i = 1; i < part.pos.length; i += 3) part.pos[i] += LIFT
  /** A plain wall from y = 0 up to the ground floor, in 1 m strips so the map's ground check finds its foot. */
  const foot = (part: Part, a: XY, b: XY) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L))
    const at = (i: number, z: number): V3 => [a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n, z]
    for (let i = 0; i < n; i++) poly(part, [at(i, 0), at(i + 1, 0), at(i + 1, LIFT), at(i, LIFT)], [b[1] - a[1], a[0] - b[0], 0])
  }
  const o = oct(AP, 0).map(([x, y]) => [x, y] as XY)
  // Corner i lies between faces i and i + 1. The SSW face is inside the annex, its neighbours partly.
  for (const k of [0, 1, 2, 3, 4]) foot(dark, o[(k + 7) % 8], o[k])
  foot(dark, o[4], [AX.stubW, -AP / Math.SQRT1_2 - AX.stubW])
  foot(dark, [AX.stubE, AX.stubE - AP / Math.SQRT1_2], o[7])
  {
    const f = face(PIER_K), at = (s: number, d: number): XY => { const q = f.P(s, 0, d); return [q[0], q[1]] }
    foot(dark, at(PIER_S0, PIER_D), at(PIER_S1, PIER_D))
    foot(dark, at(PIER_S1, PIER_D), at(PIER_S1, 0))
  }
  for (let i = 0; i < WALL.length - 1; i++) foot(zinc, WALL[i], WALL[i + 1])

  return { brick, dark, stone, zinc, win, glass }

  // ===== The annex (way/488832772) ============================================
  function annex() {
    const { x0, x1, y0, y1, stubW, stubE, slab0, slab1, glass1, head1, soffit, top } = AX
    /** The walls of a closed plan between two heights, counter-clockwise from above. */
    const walls = (part: Part, pts: XY[], z0: number, z1: number, closed = true) => {
      for (let i = 0; i < pts.length - (closed ? 0 : 1); i++) {
        const a = pts[i], b = pts[(i + 1) % pts.length]
        poly(part, [[...a, z0], [...b, z0], [...b, z1], [...a, z1]], [b[1] - a[1], a[0] - b[0], 0])
      }
    }
    const rect = (xa: number, ya: number, xb: number, yb: number): XY[] => [[xa, ya], [xb, ya], [xb, yb], [xa, yb]]
    const flat = (part: Part, pts: XY[], z: number, up: boolean) => poly(part, pts.map((q) => [...q, z] as V3), [0, 0, up ? 1 : -1])
    /** A box on the ground plan with its top, and its underside if asked. */
    const box = (part: Part, pts: XY[], z0: number, z1: number, under = false) => {
      walls(part, pts, z0, z1)
      flat(part, pts, z1, true)
      if (under) flat(part, pts, z0, false)
    }
    /** A panel on wall i, from u0 to u1 metres along it (left to right from outside). */
    const panel = (part: Part, i: number, u0: number, u1: number, z0: number, z1: number, d = SO) => {
      const a = WALL[i], b = WALL[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: XY = [t[1], -t[0]]
      const P = (u: number, z: number): V3 => [a[0] + t[0] * u + n[0] * d, a[1] + t[1] * u + n[1] * d, z]
      poly(part, [P(u0, z0), P(u1, z0), P(u1, z1), P(u0, z1)], [n[0], n[1], 0])
    }
    const len = (i: number) => Math.hypot(WALL[i + 1][0] - WALL[i][0], WALL[i + 1][1] - WALL[i][1])

    // The body, its pale frames showing between the panes, joined to the tower by glazed stubs.
    walls(zinc, WALL, 0, 0.45, false)
    walls(stone, WALL, 0.45, head1, false)
    // The low link roof between the parapet and the tower.
    const c = AP * Math.tan(Math.PI / 8)
    flat(zinc, [[-9.4, -16.3], [9.5, -16.3], [9.5, -14.7], [stubE, -14.7], [stubE, stubE - AP / Math.SQRT1_2], [c, -AP]], head1, true)
    flat(zinc, [[-9.4, -16.3], [c, -AP], [-c, -AP], [stubW, -AP / Math.SQRT1_2 - stubW], [stubW, -14.7], [-9.4, -14.7]], head1, true)

    // The floor band between the storeys and the band over the upper glazing.
    box(stone, rect(x0 - 0.45, y0 - 0.45, x1 + 0.45, y1 + 0.4), slab0, slab1, true)
    const hd = rect(x0 - 0.12, y0 - 0.12, x1 + 0.12, y1 + 0.12)
    walls(stone, hd, glass1 + 0.1, head1)
    flat(stone, hd, glass1 + 0.1, false)
    // The gallery from the tower's WSW face to the upper storey (photo -123725438).
    box(stone, [[-10.2, -14.3], [stubW, -14.3], [stubW, -AP / Math.SQRT1_2 - stubW], [-10.2, 10.2 - AP / Math.SQRT1_2]], slab0, slab1, true)

    // Glazing. Bays from photo 041c3a7f (SW) and 10e0dc9b (SE), in metres from the wall's left end.
    type Bay = [number, number, 'g' | 'l' | 'c'] // glass, dark louvres, closed pale panel
    const sw: Bay[] = [[0.1, 1.9, 'g'], [1.9, 4.55, 'g'], [4.55, 6.9, 'g'], [6.9, 9.0, 'g'], [9.0, 10.95, 'g'], [10.95, 14.05, 'l'], [14.05, 18.2, 'l'], [18.2, 19.9, 'g'], [19.9, 23.4, 'c'], [23.4, 27.1, 'g'], [27.1, len(3) - 0.1, 'g']]
    const even = (i: number, n: number): Bay[] => Array.from({ length: n }, (_, j) => [0.1 + ((len(i) - 0.2) * j) / n, 0.1 + ((len(i) - 0.2) * (j + 1)) / n, 'g'])
    // The south-east return and stub, which no photo shows, stay plain.
    const bays: Bay[][] = [even(0, 1), even(1, 2), even(2, 4), sw, even(4, 4)]
    const g = 0.09 // half a frame
    const glaze = (i: number, list: Bay[]) => {
      for (const [a, b, kind] of list) {
        for (const [z0, z1, low] of [[0.55, slab0 - 0.1, true], [slab1 + 0.12, glass1, false]] as [number, number, boolean][]) {
          const part = kind === 'l' ? zinc : kind === 'c' && !low ? null : win
          if (!part) continue
          panel(part, i, a + g, b - g, z0, z1)
          // Detail: the transoms that cut the upper panes in three and the lower in two.
          if (detail) for (const q of low ? [0.62] : [1 / 3, 2 / 3]) { const z = z0 + (z1 - z0) * q; panel(stone, i, a + g, b - g, z - 0.035, z + 0.035, SO * 2) }
        }
        if (detail && kind === 'c') for (const z of [slab1 + 0.12, glass1]) panel(zinc, i, a + g, b - g, z - 0.05, z + 0.05)
      }
    }
    bays.forEach((list, i) => glaze(i, list))

    // The roof: a thin plate far out past the walls, its soffit sloping up to the edge, a pale rim round the planted field.
    const n = -15.9, wE = 9.4, wW = -9.3, [rx0, ry0, rx1, ry1] = [-16.4, -25.0, 16.0, -12.5]
    const A: XY[] = [[rx0, ry0], [rx1, ry0], [rx1, ry1], [wE, ry1], [wE, n], [wW, n], [wW, ry1], [rx0, ry1]]
    const edge = top - 0.15
    const yh = y1 + 0.12
    const sof = (a: V3, b: V3, c2: V3, d: V3) => poly(zinc, [a, b, c2, d], [0, 0, -1])
    const h = (q: XY): V3 => [...q, head1], e = (q: XY): V3 => [...q, soffit]
    sof(e(A[0]), e(A[1]), h(hd[1]), h(hd[0]))
    sof(e(A[1]), e(A[2]), h(hd[2]), h(hd[1]))
    sof(e(A[7]), e(A[0]), h(hd[0]), h(hd[3]))
    sof(e(A[2]), e(A[3]), [wE, yh, head1], h(hd[2]))
    sof(e(A[6]), e(A[7]), h(hd[3]), [wW, yh, head1])
    // The plate's edge, and the notch that leaves the tower free.
    walls(zinc, [A[0], A[1], A[2], A[3]], soffit, edge, false)
    walls(zinc, [A[6], A[7], A[0]], soffit, edge, false)
    walls(stone, [A[0], A[1], A[2], A[3]], edge, top, false)
    walls(stone, [A[6], A[7], A[0]], edge, top, false)
    poly(stone, [[wE, ry1, top], [wE, ry1, soffit], [wE, yh, head1], [wE, n, head1], [wE, n, top]], [-1, 0, 0])
    poly(stone, [[wW, ry1, top], [wW, ry1, soffit], [wW, yh, head1], [wW, n, head1], [wW, n, top]], [1, 0, 0])
    walls(stone, [A[4], A[5]], head1, top, false)
    // The rim, 2 m wide and 0.5 m along the notch, and the planted field inside it.
    const I: XY[] = [[rx0 + 2, ry0 + 2.3], [rx1 - 2, ry0 + 2.3], [rx1 - 2, ry1 - 2], [wE + 0.5, ry1 - 2], [wE + 0.5, n - 0.5], [wW - 0.5, n - 0.5], [wW - 0.5, ry1 - 2], [rx0 + 2, ry1 - 2]]
    for (let i = 0; i < 8; i++) { const j = (i + 1) % 8; flat(stone, [A[i], A[j], I[j], I[i]], top, true) }
    const field = top - 0.25
    for (let i = 0; i < 8; i++) { const a = I[(i + 1) % 8], b = I[i]; poly(stone, [[...a, field], [...b, field], [...b, top], [...a, top]], [b[1] - a[1], a[0] - b[0], 0]) }
    flat(zinc, [I[0], I[1], [I[1][0], n - 0.5], [I[0][0], n - 0.5]], field, true)
    flat(zinc, [[I[3][0], n - 0.5], [I[1][0], n - 0.5], I[2], I[3]], field, true)
    flat(zinc, [[I[0][0], n - 0.5], [I[6][0], n - 0.5], I[6], I[7]], field, true)

    if (detail) {
      // The plant box and the skylight slot in the south-east rim (orthophotos 2012-2026).
      box(stone, rect(10.6, -16.9, 12.8, -15.5), field, top + 0.35)
      flat(glass, rect(14.6, -20.4, 15.1, -15.2), top + SO, true)
      // The gallery's railing.
      const y2 = 10.2 - AP / Math.SQRT1_2
      walls(zinc, rect(-10.2, -14.3, -10.12, y2), slab1 + 0.97, slab1 + 1.05)
      flat(zinc, rect(-10.2, -14.3, -10.12, y2), slab1 + 1.05, true)
      for (let y = -14.3; y < y2 - 0.1; y += 0.7) walls(zinc, rect(-10.2, y, -10.14, y + 0.06), slab1, slab1 + 0.97)
    }
  }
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
