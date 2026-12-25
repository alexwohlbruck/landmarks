/**
 * Altonaer Fischauktionshalle, Hamburg (Große Elbstraße 9, at the
 * Fischmarkt): the fish auction hall built 1895-96 for Altona's new
 * fishing port, restored 1982-84 (Günter Talkenberg, dome rebuilt):
 * original procedural geometry, CC0-1.0.
 * bun generators/hamburg-fischauktionshalle.ts
 * Writes models/hamburg-fischauktionshalle.glb (Low) and
 * models/hamburg-fischauktionshalle.detail.glb (High).
 *
 * Model frame: x along the hall (east-north-east, bearing 69.8), y across
 * it (y+ = the street side, Große Elbstraße; y- = the river side), z up,
 * metres; catalog bearing 339.8. Origin = the area centroid of the OSM
 * outline way/19742735, 9.9516996 E, 53.5448136 N.
 *
 * What makes it the Fischauktionshalle, and how each is drawn
 * 1. A long, low brick market hall in the form of a three-aisled basilica
 *    (104 x 23 m): brick aisle walls with a continuous glazed clerestory
 *    band over the low aisle roofs and a hipped nave roof on top; hipped
 *    at both ends.
 * 2. At the centre, over the crossing, a square drum of dark iron with a
 *    square-plan domical (cloister) vault of glass in dark iron ribs, an
 *    open lantern with a verdigris cap and a needle finial. (The vault is
 *    square: the 2024 orthophoto shows four facets meeting on diagonal
 *    hips; OSM maps it as two crossed "round" roofs.)
 * 3. The two transepts, river and street side alike: a brick front with
 *    low brick gables either side and a projecting centre with the door,
 *    under an iron pediment holding the great semicircular fan window
 *    (radial bars, an inner arch, five roundels, the clock).
 * 4. The bay rhythm of the long sides: nine bays a half on each side,
 *    windows and big green doors in the pattern W D W W D W W D W from the
 *    transept outward (the street side's east half has eight, D first),
 *    each bay a tall lower opening under a segmental-arched upper window,
 *    with dark green iron uprights between the bays (the brick is the
 *    infill of a steel frame).
 * 5. Two glazed monitors on the nave ridge, and tall needle masts at the
 *    ends of the nave ridge.
 * Detail model adds: window panels per half bay in the clerestory, the
 *   fan window's roundels and inner spokes, the vault's ribs, an open
 *   lantern on posts, the monitors' mullions and the little vane turret on
 *   the west monitor, the dolphins on the gables and the gable finials,
 *   the brick cornice and plinth, uprights' capitals.
 * Left out: the fish emblems on the doors, the wall lamps, the black
 *   glazed-brick banding (it would read as pinstripes), the clock face
 *   (one material too many), lettering.
 *
 * Sources
 * - OSM, (c) OpenStreetMap contributors, ODbL: the outline way/19742735
 *   and its ~150 building:part ways (aisle walls, roofs, clerestory,
 *   crossing, transepts, every door, window, arch head and sill), the
 *   building=roof canopies way/1529959116 and way/1530742541. Plan, bay
 *   positions and door/window pattern from these.
 * - LGV Hamburg true orthophoto 2024 (DOP 20 cm), Freie und Hansestadt
 *   Hamburg, Landesbetrieb Geoinformation und Vermessung (LGV), Datenlizenz
 *   Deutschland Namensnennung 2.0 (dl-de/by-2-0): the roof plan (hips,
 *   monitors at x 19.5..33.8 either side, ridge ends at x +-42.6, nave
 *   roof edge at x +-47), the square vault, roof colours, the verdigris
 *   hip and edge flashings. The LGV LoD2-DE service
 *   (api.hamburg.de/datasets/v1/lod2_hamburg, same licence) answered only
 *   with timeouts and HTTP 502 during this build, so no LoD2 height was
 *   used.
 * - Published (https://de.wikipedia.org/wiki/Fischauktionshalle): built
 *   1895-96, three-aisled basilica form, brick-infilled steel frame,
 *   restored 1984 with a new dome.
 * - Photos (Wikimedia Commons), opened and compared:
 *   "Fischauktionshalle - Hamburg 02", "03", "01", "04", "07", Llez,
 *     CC BY-SA 3.0 (river front, frontal; the fan window)
 *     https://commons.wikimedia.org/wiki/File:Fischauktionshalle_-_Hamburg_02.jpg
 *     https://commons.wikimedia.org/wiki/File:Fischauktionshalle_-_Hamburg_03.jpg
 *   "Fischauktionshalle (Hamburg-Altona), 2019 (01)", Bahnfrend, CC BY-SA 4.0
 *     (river front from the Elbe, telephoto: the height scale)
 *     https://commons.wikimedia.org/wiki/File:Fischauktionshalle_(Hamburg-Altona),_2019_(01).jpg
 *   "Hamburg, St.-Pauli-Fischmarkt, Fischauktionshalle -- 2016 -- 3087",
 *     "-- 3097", Dietmar Rabich, CC BY-SA 4.0 (river transept, river front)
 *     https://commons.wikimedia.org/wiki/File:Hamburg,_St.-Pauli-Fischmarkt,_Fischauktionshalle_--_2016_--_3087.jpg
 *   "Fischauktionshalle (Hamburg-Altona) - 2021", Thomas Dahlstrøm Nielsen,
 *     CC BY-SA 4.0, and "Fischauktionshalle (Hamburg-Altona) 2025", Tdn70,
 *     CC BY 4.0 (river side from the south-west)
 *     https://commons.wikimedia.org/wiki/File:Fischauktionshalle_(Hamburg-Altona)_-_2021.jpg
 *     https://commons.wikimedia.org/wiki/File:Fischauktionshalle_(Hamburg-Altona)_2025.jpg
 *   "20230318 Fischauktionshalle Hamburg-Altona", Flocci Nivis, CC BY 4.0
 *     (west end from Große Elbstraße)
 *     https://commons.wikimedia.org/wiki/File:20230318_Fischauktionshalle_Hamburg-Altona.jpg
 *   "Fischauktionshalle Hamburg E1", aeroid, CC BY-SA 3.0 (street side and
 *     east end, the glazed vault seen close)
 *     https://commons.wikimedia.org/wiki/File:Fischauktionshalle_Hamburg_E1.jpg
 *   "Fischauktionshalle (Hamburg-Altona-Altstadt).phb.ajb", Ajepbah,
 *     CC BY-SA 3.0 de (from above, across the Elbe)
 *     https://commons.wikimedia.org/wiki/File:Fischauktionshalle_(Hamburg-Altona-Altstadt).phb.ajb.jpg
 *   "Fischauktionshalle 03", Frank Schwichtenberg, CC BY-SA 4.0 (from the
 *     south-east); "Fischauktionshalle 02", Huhu Uet, CC BY 3.0 (river front)
 *     https://commons.wikimedia.org/wiki/File:Fischauktionshalle_03.jpg
 *     https://commons.wikimedia.org/wiki/File:Fischauktionshalle_02.jpg
 *   "Fischauktionshalle im Morgengrauen", GZagatta, CC BY-SA 4.0 (night)
 *     https://commons.wikimedia.org/wiki/File:Fischauktionshalle_im_Morgengrauen.jpg
 * - Look-only: none used.
 *
 * Measured / published / estimated
 * - Plan: OSM (outline, parts), checked on the orthophoto: aisle walls
 *   x +-51.35, y +-11.05 (roof edge +-51.93 / +-11.62); clerestory +-46.5 x
 *   +-5.6; crossing drum +-5.6 (cornice +-5.95); transept fronts at
 *   y +-11.53 over x +-9.35, the centre projection at +-11.95. The centre
 *   projection is drawn x +-5.0 where OSM has +-5.58: in every frontal
 *   photo it is narrower than the drum (OSM's line follows its roof
 *   overhang).
 * - Bays: OSM's mapped windows and doors (4.65 m pitch), confirmed on the
 *   river panorama (Llez 02) and the street-side photo (aeroid).
 * - Heights, from the Bahnfrend telephoto of the river front (scale 34.3
 *   px/m from the transept's 19.1 m width, the drum's 11.1 m width agreeing;
 *   parts set back corrected for an estimated 200 m camera distance) and
 *   the Llez panorama (eaves 7.26 m from the 4.69 m bay pitch): aisle eaves
 *   7.25, aisle roof at the clerestory 8.9, clerestory band to 10.5, nave
 *   ridge 13.0, monitors 13.55/14.0, fan window springing 7.4 and radius
 *   4.15, iron pediment eaves 10.45 and apex 12.6, flank gables 7.25 to
 *   8.6 at the pediment, drum cornice 14.0, vault apex 19.7 (rise 0.49 of the
 *   foot width, measured scale-free), lantern cap 22.8, finial 26.4,
 *   ridge masts 19.5 (6.4 m over the ridge in the
 *   Bahnfrend telephoto). Doors 4.25, lower windows 0.55-4.25, upper
 *   windows 4.55-6.45 (Llez 02).
 *   OSM's heights above the aisle eaves (nave 15.25, dome 16.5-23, lantern
 *   25.2) are 2-3 m higher than every frontal photo allows; the photos
 *   win. The camera distance is the main doubt for the dome: at 100 m
 *   instead of 200 m the vault apex would be about 1.3 m higher.
 * - Colours from the daylight photos: orange-red brick (#a1664f-#ac6b55 in
 *   diffuse light, pulled to the palette), warm grey roofs, dark green
 *   ironwork, verdigris cap and flashings, dark bronze-grey glass vault.
 *   There is no light stone trim on this building.
 * - Unphotographed: the street-side transept is seen only obliquely
 *   (aeroid); it is drawn like the river one, as OSM maps it. The east
 *   monitor's vane turret (a shadow in the orthophoto) is in no photo and
 *   is left out.
 * - Ground: the map's terrain varies under 0.4 m across the footprint.
 *   Elevation 0.
 * - Night ("im Morgengrauen"): the clerestory band, the monitors, the fan
 *   window and the glass vault glow, so they are `window` / `window-2`;
 *   the brick fronts are lit by the quay lamps (_FLOODLIGHT, half).
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish, windowVariant } from './palette'

type XY = [number, number]

// ===== Dimensions (see header) ==============================================
const XW = 51.35, YW = 11.05 // aisle walls
const XR = 51.93, YR = 11.62 // aisle roof edge
const XC = 46.5, YC = 5.6 // clerestory walls
const XU = 47.0, YU = 6.0 // nave roof edge
const EAVE = 7.25, AISLE_TOP = 8.9, AISLE_EDGE = 7.07, SOFFIT = 6.88
const NAVE_EAVE = 10.5, NAVE_SOFFIT = 10.32, RIDGE = 13.0, RIDGE_X = 42.6
const TX = 9.35, TY = 11.53, PX = 5.0, PY = 11.95 // transept, centre projection
const FLANK_RIDGE = 9.6, FLANK_K = (FLANK_RIDGE - EAVE) / TX
const PED_RIDGE = 12.6, PED_K = 0.4, PED_OVER = 0.6, PED_FRONT = 12.3
const FAN_Z = 7.4, FAN_R = 4.15, FAN_IN = 1.9
const DRUM = 5.6, CORN = 5.95, DRUM_TOP = 13.6, VAULT_BASE = 14.0, VAULT_TOP = 19.7
const MON_X0 = 19.5, MON_X1 = 33.8, MON_Y = 1.45, MON_EAVE = 13.55, MON_RIDGE = 14.0
const PITCH = 4.65
const MAST_TOP = 19.5

/** Bays from west to east: x and W (window) or D (door). */
const BAYS_SOUTH: [number, string][] = []
const BAYS_NORTH: [number, string][] = []
{
  const half = 'WDWWDWWDW'
  for (let k = 0; k < 9; k++) {
    const x = 11.5 + k * PITCH
    BAYS_SOUTH.push([-x, half[k]], [x, half[k]])
    BAYS_NORTH.push([-x, half[k]])
  }
  // The street side's east half: eight bays, door first (OSM, aeroid photo).
  const ne: [number, string][] = [[13.3, 'D'], [18.0, 'W'], [22.3, 'W'], [26.7, 'D'], [31.1, 'W'], [35.9, 'W'], [41.1, 'D'], [46.4, 'W']]
  BAYS_NORTH.push(...ne)
}

function build(detail: boolean) {
  const brick = new Part(), roof = new Part(), iron = new Part(), win = new Part(), dome = new Part(), verd = new Part()
  const D = 0.06 // stand-off of everything set on a surface

  // ----- primitives ---------------------------------------------------------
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
      if (Math.hypot(cr[0], cr[1], cr[2]) > 1e-9) part.tri(a, b, c)
    }
  }
  /** An axis-aligned box; `skip` lists faces to leave out (-x +x -y +y -z +z). */
  function box(part: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, skip = '') {
    const has = (f: string) => !skip.split(' ').includes(f)
    if (has('-x')) poly(part, [[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]], [-1, 0, 0])
    if (has('+x')) poly(part, [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], [1, 0, 0])
    if (has('-y')) poly(part, [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [0, -1, 0])
    if (has('+y')) poly(part, [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], [0, 1, 0])
    if (has('-z')) poly(part, [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], [0, 0, -1])
    if (has('+z')) poly(part, [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [0, 0, 1])
  }
  const ngon = (r: number, n: number, ph = Math.PI / n): XY[] =>
    Array.from({ length: n }, (_, i) => [r * Math.cos(ph + (2 * Math.PI * i) / n), r * Math.sin(ph + (2 * Math.PI * i) / n)] as XY)
  /** A solid of revolution on an n-gon about (cx, cy), [radius, height] from the bottom up, capped on top. */
  function turned(part: Part, cx: number, cy: number, prof: [number, number][], n: number, bottom = false) {
    part.loft(prof.map(([r, h]) => ngon(Math.max(r, 0.004), n).map(([x, y]): V3 => [cx + x, cy + y, h])))
    const top = prof[prof.length - 1]
    if (top[0] > 0.01) poly(part, ngon(top[0], n).map(([x, y]): V3 => [cx + x, cy + y, top[1]]), [0, 0, 1])
    if (bottom) poly(part, ngon(prof[0][0], n).map(([x, y]): V3 => [cx + x, cy + y, prof[0][1]]), [0, 0, -1])
  }
  /** A thin raised cap along a roof line (ridge, hip), buried at its feet. */
  function cap(part: Part, p: V3, q: V3, w = 0.16, up = 0.1, down = 0.12) {
    const dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy)
    const sx = (-dy / L) * w, sy = (dx / L) * w
    const A = (c: V3, s: number, h: number): V3 => [c[0] + sx * s, c[1] + sy * s, c[2] + h]
    poly(part, [A(p, 1, -down), A(q, 1, -down), A(q, 0, up), A(p, 0, up)], [sx, sy, 0.5])
    poly(part, [A(p, -1, -down), A(q, -1, -down), A(q, 0, up), A(p, 0, up)], [-sx, -sy, 0.5])
    poly(part, [A(p, 1, -down), A(p, -1, -down), A(p, 0, up)], [-dx, -dy, 0])
    poly(part, [A(q, 1, -down), A(q, -1, -down), A(q, 0, up)], [dx, dy, 0])
  }

  /**
   * A wall face from a to b, outside on the right (rings run counter-clockwise
   * seen from above). s runs along the wall from a, h is height, d the
   * distance out from the wall.
   */
  function face(a: XY, b: XY) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], o: XY = [t[1], -t[0]]
    const P = (s: number, h: number, d = 0): V3 => [a[0] + t[0] * s + o[0] * d, a[1] + t[1] * s + o[1] * d, h]
    const N: V3 = [o[0], o[1], 0]
    const at = (x: number, y: number) => (x - a[0]) * t[0] + (y - a[1]) * t[1]
    const rect = (part: Part, s: number, w: number, h0: number, h1: number, d = D) =>
      poly(part, [P(s - w / 2, h0, d), P(s + w / 2, h0, d), P(s + w / 2, h1, d), P(s - w / 2, h1, d)], N)
    /** A segmental-arched opening: straight jambs to `spring`, an arc of rise `rise`. */
    const segPts = (s: number, w: number, h0: number, spring: number, rise: number, d: number, n: number): V3[] => {
      const half = w / 2, R = (half * half + rise * rise) / (2 * rise), cz = spring + rise - R
      const a0 = Math.asin(half / R)
      const pts: V3[] = [P(s - half, h0, d), P(s + half, h0, d)]
      for (let i = n; i >= 0; i--) {
        const ang = -a0 + (2 * a0 * i) / n
        pts.push(P(s + R * Math.sin(ang), cz + R * Math.cos(ang), d))
      }
      return pts
    }
    const seg = (part: Part, s: number, w: number, h0: number, spring: number, rise: number, d = D, n = detail ? 6 : 3) =>
      poly(part, segPts(s, w, h0, spring, rise, d, n), N)
    /** A proud block: front, sides, top and bottom. */
    const block = (part: Part, s: number, w: number, h0: number, h1: number, d: number) => {
      const [p, q] = [s - w / 2, s + w / 2]
      poly(part, [P(p, h0, d), P(q, h0, d), P(q, h1, d), P(p, h1, d)], N)
      poly(part, [P(p, h0, 0), P(p, h0, d), P(p, h1, d), P(p, h1, 0)], [-t[0], -t[1], 0])
      poly(part, [P(q, h0, 0), P(q, h0, d), P(q, h1, d), P(q, h1, 0)], [t[0], t[1], 0])
      poly(part, [P(p, h1, 0), P(q, h1, 0), P(q, h1, d), P(p, h1, d)], [0, 0, 1])
      poly(part, [P(p, h0, 0), P(q, h0, 0), P(q, h0, d), P(p, h0, d)], [0, 0, -1])
    }
    return { L, t, o, P, N, at, rect, seg, segPts, block }
  }
  type Face = ReturnType<typeof face>

  // ----- the aisle body: brick walls ----------------------------------------
  const RING: XY[] = [[-XW, -YW], [XW, -YW], [XW, YW], [-XW, YW]]
  const fS = face(RING[0], RING[1]), fE = face(RING[1], RING[2]), fN = face(RING[2], RING[3]), fW = face(RING[3], RING[0])
  for (const f of [fS, fE, fN, fW]) poly(brick, [f.P(0, 0), f.P(f.L, 0), f.P(f.L, EAVE), f.P(0, EAVE)], f.N)

  /** One bay of a long side or an end: tall lower opening, segmental-arched upper window. */
  function bay(f: Face, s: number, kind: string, w = 2.15) {
    if (kind === 'D') {
      const dw = 2.9
      f.rect(iron, s, dw, 0, 4.25)
      f.seg(win, s, dw, 4.55, 6.15, 0.3)
      if (detail) f.rect(iron, s, 0.14, 4.25, 4.55, D) // the iron lintel band between
    } else {
      f.rect(win, s, w, 0.55, 4.25)
      f.seg(win, s, w, 4.55, 6.15, 0.3)
      if (detail) {
        // Iron transom and a centre mullion on the big lower lights.
        f.rect(iron, s, w, 2.9, 3.04, D * 2)
        f.rect(iron, s, 0.12, 0.55, 4.25, D * 2)
      }
    }
  }
  /** The iron uprights between bays, from plinth to cornice. */
  function upright(f: Face, s: number) {
    if (detail) {
      f.block(iron, s, 0.32, 0.45, 6.45, 0.12)
      f.block(iron, s, 0.5, 6.1, 6.45, 0.2)
    } else f.rect(iron, s, 0.32, 0.45, 6.45)
  }
  for (const [f, bays] of [[fS, BAYS_SOUTH], [fN, BAYS_NORTH]] as [Face, [number, string][]][]) {
    const ss = bays.map(([x, k]) => [f.at(x, f === fS ? -YW : YW), k] as [number, string]).sort((p, q) => p[0] - q[0])
    for (const [s, k] of ss) bay(f, s, k)
    for (let i = 0; i < ss.length - 1; i++) {
      const gap = ss[i + 1][0] - ss[i][0]
      if (gap < 6) upright(f, (ss[i][0] + ss[i + 1][0]) / 2)
    }
    // Uprights at the corners and beside the transept.
    upright(f, 0.45)
    upright(f, f.L - 0.45)
    for (const x of [-TX - 0.35, TX + 0.35]) upright(f, f.at(x, f === fS ? -YW : YW))
  }
  for (const f of [fE, fW]) {
    for (const s of [3.8, 8.65, 13.45, 18.3]) bay(f, s, 'W', 2.4)
    for (const s of [6.2, 11.05, 15.9]) upright(f, s)
    upright(f, 0.45)
    upright(f, f.L - 0.45)
  }
  if (detail) {
    // Brick cornice under the eaves and the plinth, as shallow courses.
    for (const f of [fS, fE, fN, fW]) {
      // The long sides stop at the transepts, which stand proud of them.
      const a = Math.min(f.at(-TX, 0), f.at(TX, 0)), b = Math.max(f.at(-TX, 0), f.at(TX, 0))
      const spans: [number, number][] = f === fS || f === fN ? [[0, a], [b, f.L]] : [[0, f.L]]
      for (const [s0, s1] of spans) {
        f.block(brick, (s0 + s1) / 2, s1 - s0 - 0.02, 6.55, 6.82, 0.14)
        f.block(brick, (s0 + s1) / 2, s1 - s0 - 0.02, 0.0, 0.42, 0.08)
      }
    }
  }

  // ----- aisle roofs ---------------------------------------------------------
  // Long sides: z falls from AISLE_TOP at |y| = YC to AISLE_EDGE at |y| = YR;
  // the ends likewise in x, so the hips are straight lines corner to corner.
  const zLong = (y: number) => AISLE_EDGE + ((AISLE_TOP - AISLE_EDGE) * (YR - Math.abs(y))) / (YR - YC)
  const zEnd = (x: number) => AISLE_EDGE + ((AISLE_TOP - AISLE_EDGE) * (XR - Math.abs(x))) / (XR - XC)
  for (const sy of [-1, 1]) {
    const L = (x: number, y: number): V3 => [x, sy * y, zLong(y)]
    const up: V3 = [0, sy * 0.3, 1]
    // Either side of the transept, and a strip behind its front.
    poly(roof, [L(-XR, YR), L(-TX, YR), L(-TX, YC), L(-XC, YC)], up)
    poly(roof, [L(TX, YR), L(XR, YR), L(XC, YC), L(TX, YC)], up)
    poly(roof, [L(-TX, 11.0), L(TX, 11.0), L(TX, YC), L(-TX, YC)], up)
  }
  for (const sx of [-1, 1]) {
    const E = (x: number, y: number): V3 => [sx * x, y, zEnd(x)]
    poly(roof, [E(XR, -YR), E(XR, YR), E(XC, YC), E(XC, -YC)], [sx * 0.3, 0, 1])
  }
  // Fascia (verdigris flashing) and soffit, notched at the transepts.
  {
    const edge: [XY, XY][] = [
      [[-XR, -YR], [-TX, -YR]], [[TX, -YR], [XR, -YR]], [[XR, -YR], [XR, YR]],
      [[XR, YR], [TX, YR]], [[-TX, YR], [-XR, YR]], [[-XR, YR], [-XR, -YR]],
    ]
    for (const [a, b] of edge) {
      const f = face(a, b)
      poly(verd, [f.P(0, SOFFIT), f.P(f.L, SOFFIT), f.P(f.L, AISLE_EDGE), f.P(0, AISLE_EDGE)], f.N)
    }
    // Soffits: the ring between the roof edge and the walls.
    for (const sy of [-1, 1]) {
      poly(iron, [[-XR, sy * YR, SOFFIT], [-TX, sy * YR, SOFFIT], [-TX, sy * YW, SOFFIT], [-XW, sy * YW, SOFFIT]], [0, 0, -1])
      poly(iron, [[TX, sy * YR, SOFFIT], [XR, sy * YR, SOFFIT], [XW, sy * YW, SOFFIT], [TX, sy * YW, SOFFIT]], [0, 0, -1])
      // The notch ends against the transept fronts.
      for (const sx of [-1, 1]) poly(iron, [[sx * TX, sy * TY, SOFFIT], [sx * TX, sy * YR, SOFFIT], [sx * TX, sy * YR, zLong(YR)], [sx * TX, sy * TY, zLong(TY)]], [-sx, 0, 0])
    }
    for (const sx of [-1, 1]) poly(iron, [[sx * XR, -YR, SOFFIT], [sx * XR, YR, SOFFIT], [sx * XW, YW, SOFFIT], [sx * XW, -YW, SOFFIT]], [0, 0, -1])
  }
  // Verdigris hip caps of the aisle roofs.
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) cap(verd, [sx * XR, sy * YR, AISLE_EDGE], [sx * XC, sy * YC, AISLE_TOP])

  // ----- clerestory and nave roof -------------------------------------------
  for (const sx of [-1, 1]) {
    const x0 = sx < 0 ? -XC : DRUM, x1 = sx < 0 ? -DRUM : XC
    box(iron, x0, x1, -YC, YC, 7.6, NAVE_SOFFIT, sx < 0 ? '+x -z +z' : '-x -z +z')
    // Window band: a panel per bay (per half bay in the detail model).
    const n = detail ? 18 : 9, len = XC - DRUM - 0.5, pw = len / n
    for (let i = 0; i < n; i++) {
      const cx = sx * (DRUM + 0.25 + pw * (i + 0.5))
      for (const sy of [-1, 1]) poly(win, [[cx - pw / 2 + 0.2, sy * (YC + D), 9.1], [cx + pw / 2 - 0.2, sy * (YC + D), 9.1], [cx + pw / 2 - 0.2, sy * (YC + D), 10.15], [cx - pw / 2 + 0.2, sy * (YC + D), 10.15]], [0, sy, 0])
    }
    const m = detail ? 4 : 3, ew = (2 * YC - 0.5) / m
    for (let i = 0; i < m; i++) {
      const cy = -YC + 0.25 + ew * (i + 0.5)
      poly(win, [[sx * (XC + D), cy - ew / 2 + 0.2, 9.1], [sx * (XC + D), cy + ew / 2 - 0.2, 9.1], [sx * (XC + D), cy + ew / 2 - 0.2, 10.15], [sx * (XC + D), cy - ew / 2 + 0.2, 10.15]], [sx, 0, 0])
    }
  }
  {
    for (const sy of [-1, 1]) poly(roof, [[-XU, sy * YU, NAVE_EAVE], [XU, sy * YU, NAVE_EAVE], [RIDGE_X, 0, RIDGE], [-RIDGE_X, 0, RIDGE]], [0, sy, 1])
    for (const sx of [-1, 1]) poly(roof, [[sx * XU, -YU, NAVE_EAVE], [sx * XU, YU, NAVE_EAVE], [sx * RIDGE_X, 0, RIDGE]], [sx, 0, 1])
    const f = [face([-XU, -YU], [XU, -YU]), face([XU, -YU], [XU, YU]), face([XU, YU], [-XU, YU]), face([-XU, YU], [-XU, -YU])]
    for (const g of f) poly(verd, [g.P(0, NAVE_SOFFIT), g.P(g.L, NAVE_SOFFIT), g.P(g.L, NAVE_EAVE), g.P(0, NAVE_EAVE)], g.N)
    for (const sy of [-1, 1]) poly(iron, [[-XU, sy * YU, NAVE_SOFFIT], [XU, sy * YU, NAVE_SOFFIT], [XC, sy * YC, NAVE_SOFFIT], [-XC, sy * YC, NAVE_SOFFIT]], [0, 0, -1])
    for (const sx of [-1, 1]) poly(iron, [[sx * XU, -YU, NAVE_SOFFIT], [sx * XU, YU, NAVE_SOFFIT], [sx * XC, YC, NAVE_SOFFIT], [sx * XC, -YC, NAVE_SOFFIT]], [0, 0, -1])
    // Ridge and hip caps.
    cap(verd, [-RIDGE_X, 0, RIDGE], [-DRUM, 0, RIDGE])
    cap(verd, [DRUM, 0, RIDGE], [RIDGE_X, 0, RIDGE])
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) cap(verd, [sx * XU, sy * YU, NAVE_EAVE], [sx * RIDGE_X, 0, RIDGE])
  }

  // ----- ridge monitors -------------------------------------------------------
  for (const sx of [-1, 1]) {
    const x0 = sx < 0 ? -MON_X1 : MON_X0, x1 = sx < 0 ? -MON_X0 : MON_X1
    box(win, x0, x1, -MON_Y, MON_Y, 12.2, MON_EAVE, '-z +z')
    const inset = MON_Y
    poly(roof, [[x0, -MON_Y, MON_EAVE], [x1, -MON_Y, MON_EAVE], [x1 - inset, 0, MON_RIDGE], [x0 + inset, 0, MON_RIDGE]], [0, -1, 1])
    poly(roof, [[x0, MON_Y, MON_EAVE], [x1, MON_Y, MON_EAVE], [x1 - inset, 0, MON_RIDGE], [x0 + inset, 0, MON_RIDGE]], [0, 1, 1])
    poly(roof, [[x0, -MON_Y, MON_EAVE], [x0, MON_Y, MON_EAVE], [x0 + inset, 0, MON_RIDGE]], [-1, 0, 1])
    poly(roof, [[x1, -MON_Y, MON_EAVE], [x1, MON_Y, MON_EAVE], [x1 - inset, 0, MON_RIDGE]], [1, 0, 1])
    if (detail) {
      // Iron mullions on the glazed sides.
      const n = 8
      for (let i = 0; i <= n; i++) {
        const x = x0 + 0.15 + ((x1 - x0 - 0.3) * i) / n
        for (const sy of [-1, 1]) box(iron, x - 0.07, x + 0.07, sy < 0 ? -MON_Y - D - 0.04 : MON_Y, sy < 0 ? -MON_Y : MON_Y + D + 0.04, 12.6, MON_EAVE - 0.02, '-z +z')
      }
      cap(verd, [x0 + inset, 0, MON_RIDGE], [x1 - inset, 0, MON_RIDGE], 0.12, 0.08, 0.1)
    }
  }
  if (detail) {
    // The little vane turret near the east end of the west monitor (photos
    // from the south-west; a shadow in the orthophoto).
    const cx = -21.2, z0 = MON_RIDGE - 0.35
    box(iron, cx - 0.45, cx + 0.45, -0.45, 0.45, z0, z0 + 0.55, '-z')
    for (const [px, py] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) box(iron, cx + px * 0.38 - 0.07, cx + px * 0.38 + 0.07, py * 0.38 - 0.07, py * 0.38 + 0.07, z0 + 0.55, z0 + 1.45, '-z +z')
    box(iron, cx - 0.5, cx + 0.5, -0.5, 0.5, z0 + 1.45, z0 + 1.6)
    turned(verd, cx, 0, [[0.5, z0 + 1.6], [0.05, z0 + 2.2]], 4)
    turned(iron, cx, 0, [[0.035, z0 + 2.15], [0.02, z0 + 3.4]], 4)
    box(iron, cx - 0.02, cx + 0.5, -0.02, 0.02, z0 + 3.0, z0 + 3.2)
  }

  // ----- masts at the ends of the nave ridge ----------------------------------
  for (const sx of [-1, 1]) {
    const cx = sx * (RIDGE_X + 0.3)
    if (detail) {
      turned(iron, cx, 0, [[0.11, RIDGE - 0.4], [0.09, RIDGE + 1.0], [0.04, MAST_TOP - 0.3]], 6)
      turned(verd, cx, 0, [[0.04, MAST_TOP - 0.32], [0.15, MAST_TOP - 0.17], [0.04, MAST_TOP - 0.02], [0.02, MAST_TOP]], 6)
    } else turned(iron, cx, 0, [[0.14, RIDGE - 0.4], [0.05, MAST_TOP]], 4)
  }

  // ----- crossing: drum, cornice, vault, lantern -----------------------------
  box(iron, -DRUM, DRUM, -DRUM, DRUM, 7.0, DRUM_TOP, '-z +z')
  box(iron, -CORN, CORN, -CORN, CORN, DRUM_TOP, VAULT_BASE)
  {
    // Drum windows: two a side (one wide panel each).
    const sides: [XY, XY][] = [[[-DRUM, -DRUM], [DRUM, -DRUM]], [[DRUM, -DRUM], [DRUM, DRUM]], [[DRUM, DRUM], [-DRUM, DRUM]], [[-DRUM, DRUM], [-DRUM, -DRUM]]]
    for (const [a, b] of sides) {
      const f = face(a, b)
      for (const s of [f.L / 2 - 2.4, f.L / 2 + 2.4]) {
        f.rect(win, s, 2.2, 12.35, 13.25)
        if (detail) f.rect(iron, s, 0.12, 12.35, 13.25, D * 2)
      }
      if (detail) f.block(iron, f.L / 2, 0.5, 11.5, DRUM_TOP, 0.18) // the centre pilaster
    }
    // Verdigris lip on the cornice.
    if (detail) for (const [a, b] of sides) {
      const f = face([a[0] * CORN / DRUM, a[1] * CORN / DRUM], [b[0] * CORN / DRUM, b[1] * CORN / DRUM])
      f.rect(verd, f.L / 2, f.L, VAULT_BASE - 0.12, VAULT_BASE - 0.02, D)
    }
  }
  // The vault: a square cloister vault, its profile a short stilt and a near-true
  // quarter round with a flared foot: rise over foot width 0.49, measured in the
  // Bahnfrend telephoto (scale-free), closing on the lantern's base.
  const VR = 5.5, LANT = 0.66
  const prof: [number, number][] = [[5.78, VAULT_BASE], [5.5, VAULT_BASE + 0.35]]
  {
    const n = detail ? 12 : 7, h = VAULT_TOP - (VAULT_BASE + 0.35)
    const end = Math.acos(LANT / VR)
    for (let i = 1; i <= n; i++) {
      const th = (end * i) / n
      prof.push([VR * Math.cos(th), VAULT_BASE + 0.35 + h * Math.sin(th) / Math.sin(end)])
    }
  }
  const sq = (r: number, z: number): V3[] => [[-r, -r, z], [r, -r, z], [r, r, z], [-r, r, z]]
  dome.loft(prof.map(([r, z]) => sq(r, z)))
  poly(dome, sq(LANT, VAULT_TOP), [0, 0, 1])
  // Ribs on the vault: the four hips (both models), three on each face (detail).
  {
    const along = (u: number, v: number, sx: number, sy: number) => prof.map(([r, z]): V3 => [sx * r * u, sy * r * v, z])
    const rib = (pts: V3[], w: number, nrmOf: (p: V3) => V3) => {
      for (let i = 0; i < pts.length - 1; i++) {
        const p = pts[i], q = pts[i + 1]
        const np = nrmOf(p), nq = nrmOf(q)
        const tx = q[0] - p[0], ty = q[1] - p[1], tz = q[2] - p[2]
        // side direction: horizontal, perpendicular to the rib's plan direction
        let sx = -ty, sy = tx
        const l = Math.hypot(sx, sy) || 1
        sx /= l; sy /= l
        if (Math.hypot(tx, ty) < 1e-6) { sx = -np[1]; sy = np[0] }
        const off = (c: V3, nn: V3, s: number, d: number): V3 => [c[0] + sx * s * w + nn[0] * d, c[1] + sy * s * w + nn[1] * d, c[2] + nn[2] * d]
        poly(iron, [off(p, np, -1, 0.07), off(q, nq, -1, 0.07), off(q, nq, 1, 0.07), off(p, np, 1, 0.07)], [np[0] + nq[0], np[1] + nq[1], np[2] + nq[2]])
        poly(iron, [off(p, np, -1, -0.05), off(q, nq, -1, -0.05), off(q, nq, -1, 0.07), off(p, np, -1, 0.07)], [-sx, -sy, 0])
        poly(iron, [off(p, np, 1, -0.05), off(q, nq, 1, -0.05), off(q, nq, 1, 0.07), off(p, np, 1, 0.07)], [sx, sy, 0])
      }
    }
    // Outward normal of a face of the vault at a profile point, for face (fx, fy).
    const faceN = (fx: number, fy: number) => (p: V3): V3 => {
      const i = prof.findIndex(([, z]) => Math.abs(z - p[2]) < 1e-6)
      const j = Math.min(Math.max(i, 1), prof.length - 1)
      const dr = prof[j][0] - prof[j - 1][0], dz = prof[j][1] - prof[j - 1][1]
      const l = Math.hypot(dr, dz)
      return [fx * (dz / l), fy * (dz / l), -dr / l]
    }
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
      const nA = faceN(sx, 0), nB = faceN(0, sy)
      rib(along(1, 1, sx, sy), 0.12, (p) => { const a = nA(p), b = nB(p); const v: V3 = [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; const l = Math.hypot(...v); return [v[0] / l, v[1] / l, v[2] / l] })
    }
    if (detail) for (const [fx, fy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) for (const u of [-0.5, 0, 0.5]) {
      const pts = prof.map(([r, z]): V3 => fx ? [fx * r, u * r, z] : [u * r, fy * r, z])
      rib(pts, 0.09, faceN(fx, fy))
    }
  }
  // Lantern: base, posts (detail) or a solid core, cornice, verdigris bell cap, needle.
  {
    const n = 8
    turned(iron, 0, 0, [[1.0, VAULT_TOP - 0.25], [1.0, VAULT_TOP + 0.3]], n, true)
    if (detail) {
      turned(win, 0, 0, [[0.6, VAULT_TOP + 0.3], [0.6, 21.3]], n)
      for (const [x, y] of ngon(0.82, n)) box(iron, x - 0.08, x + 0.08, y - 0.08, y + 0.08, VAULT_TOP + 0.3, 21.3, '-z +z')
    } else turned(iron, 0, 0, [[0.78, VAULT_TOP + 0.3], [0.78, 21.3]], n)
    turned(iron, 0, 0, [[1.0, 21.3], [1.0, 21.52]], n, true)
    turned(verd, 0, 0, [[0.92, 21.52], [0.94, 21.75], [0.78, 22.1], [0.48, 22.45], [0.22, 22.7], [0.12, 22.85]], n)
    turned(verd, 0, 0, [[0.06, 22.85], [0.2, 22.95], [0.2, 23.1], [0.06, 23.22]], detail ? 8 : 6)
    turned(iron, 0, 0, detail ? [[0.07, 23.2], [0.05, 24.6], [0.015, 26.4]] : [[0.1, 23.2], [0.03, 26.4]], detail ? 6 : 4)
  }

  // ----- transepts -------------------------------------------------------------
  for (const sy of [-1, 1]) {
    const Y = (y: number) => sy * y
    // Brick body and centre projection.
    poly(brick, [[-TX, Y(TY), 0], [TX, Y(TY), 0], [TX, Y(TY), EAVE], [-TX, Y(TY), EAVE]], [0, sy, 0])
    for (const sx of [-1, 1]) poly(brick, [[sx * TX, Y(10.95), 0], [sx * TX, Y(TY), 0], [sx * TX, Y(TY), EAVE], [sx * TX, Y(10.95), EAVE]], [sx, 0, 0])
    // Low brick gables either side of the pediment.
    poly(brick, [[-TX, Y(TY), EAVE], [TX, Y(TY), EAVE], [0, Y(TY), FLANK_RIDGE]], [0, sy, 0])
    poly(brick, [[-PX, Y(PY), 0], [PX, Y(PY), 0], [PX, Y(PY), 7.35], [-PX, Y(PY), 7.35]], [0, sy, 0])
    for (const sx of [-1, 1]) poly(brick, [[sx * PX, Y(TY), 0], [sx * PX, Y(PY), 0], [sx * PX, Y(PY), 7.35], [sx * PX, Y(TY), 7.35]], [sx, 0, 0])
    // The flank roof: a gable across, ridge FLANK_RIDGE at x = 0, a 0.25 m slab.
    {
      const T = 0.25, y0 = Y(5.5), y1 = Y(TY)
      const zt = (x: number) => FLANK_RIDGE + T - FLANK_K * Math.abs(x)
      for (const sx of [-1, 1]) {
        poly(roof, [[0, y0, zt(0)], [sx * TX, y0, zt(TX)], [sx * TX, y1, zt(TX)], [0, y1, zt(0)]], [sx * FLANK_K, 0, 1])
        poly(verd, [[sx * TX, y0, zt(TX) - T], [sx * TX, y1, zt(TX) - T], [sx * TX, y1, zt(TX)], [sx * TX, y0, zt(TX)]], [sx, 0, 0])
        // The coping: the slab's front edge.
        poly(iron, [[0, y1, zt(0) - T], [sx * TX, y1, zt(TX) - T], [sx * TX, y1, zt(TX)], [0, y1, zt(0)]], [0, sy, 0])
      }
    }
    // The iron pediment: walls, roof slab.
    {
      const y0 = Y(5.5), yF = Y(PY), yR = Y(PED_FRONT), T = 0.15
      const zu = (x: number) => PED_RIDGE - T - PED_K * Math.abs(x) // underside
      const zt = (x: number) => PED_RIDGE - PED_K * Math.abs(x)
      poly(iron, [[-PX, yF, 7.35], [PX, yF, 7.35], [PX, yF, zu(PX)], [0, yF, zu(0)], [-PX, yF, zu(PX)]], [0, sy, 0])
      for (const sx of [-1, 1]) {
        poly(iron, [[sx * PX, y0, 8.0], [sx * PX, yF, 8.0], [sx * PX, yF, zu(PX)], [sx * PX, y0, zu(PX)]], [sx, 0, 0])
        // Glazing on the pediment's flanks, above the flank roofs.
        poly(win, [[sx * (PX + D), Y(6.2), 8.9], [sx * (PX + D), Y(11.3), 8.9], [sx * (PX + D), Y(11.3), zu(PX) - 0.25], [sx * (PX + D), Y(6.2), zu(PX) - 0.25]], [sx, 0, 0])
        const X = sx * (PX + PED_OVER)
        poly(roof, [[0, y0, zt(0)], [X, y0, zt(PX + PED_OVER)], [X, yR, zt(PX + PED_OVER)], [0, yR, zt(0)]], [sx * PED_K, 0, 1])
        poly(iron, [[0, y0, zu(0)], [X, y0, zu(PX + PED_OVER)], [X, yR, zu(PX + PED_OVER)], [0, yR, zu(0)]], [sx * PED_K * -1, 0, -1])
        // (the fascia starts clear of the drum's face, which it would z-fight)
        poly(verd, [[X, Y(CORN), zu(PX + PED_OVER)], [X, yR, zu(PX + PED_OVER)], [X, yR, zt(PX + PED_OVER)], [X, Y(CORN), zt(PX + PED_OVER)]], [sx, 0, 0])
        poly(verd, [[0, yR, zu(0)], [X, yR, zu(PX + PED_OVER)], [X, yR, zt(PX + PED_OVER)], [0, yR, zt(0)]], [0, sy, 0])
      }
      cap(verd, [0, y0, PED_RIDGE], [0, yR, PED_RIDGE], 0.12, 0.08, 0.1)
    }
    // The fan window: a semicircle of glass with bold iron bars.
    {
      const yW = Y(PY + D), yB = Y(PY + 2 * D)
      const nArc = detail ? 24 : 14
      const arc = (r: number, y: number, a0 = 0, a1 = Math.PI, n = nArc): V3[] =>
        Array.from({ length: n + 1 }, (_, i) => { const a = a0 + ((a1 - a0) * i) / n; return [r * Math.cos(a), y, FAN_Z + r * Math.sin(a)] as V3 })
      poly(win, arc(FAN_R, yW), [0, sy, 0])
      const band = (r0: number, r1: number, n = nArc) => {
        const o = arc(r1, yB, 0, Math.PI, n), i = arc(r0, yB, 0, Math.PI, n)
        for (let k = 0; k < n; k++) poly(iron, [i[k], i[k + 1], o[k + 1], o[k]], [0, sy, 0])
      }
      band(FAN_R - 0.32, FAN_R)
      band(FAN_IN - 0.15, FAN_IN + 0.15, detail ? 16 : 10)
      poly(iron, [[-FAN_R, yB, FAN_Z - 0.02], [FAN_R, yB, FAN_Z - 0.02], [FAN_R, yB, FAN_Z + 0.2], [-FAN_R, yB, FAN_Z + 0.2]], [0, sy, 0])
      const spoke = (deg: number, r0: number, r1: number, w: number) => {
        const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a), px = -s * w / 2, pz = c * w / 2
        poly(iron, [[r0 * c - px, yB, FAN_Z + r0 * s - pz], [r1 * c - px, yB, FAN_Z + r1 * s - pz], [r1 * c + px, yB, FAN_Z + r1 * s + pz], [r0 * c + px, yB, FAN_Z + r0 * s + pz]], [0, sy, 0])
      }
      for (const deg of [38, 73, 107, 142]) spoke(deg, FAN_IN + 0.15, FAN_R - 0.32, detail ? 0.18 : 0.22)
      if (detail) {
        for (const deg of [45, 90, 135]) spoke(deg, 0.2, FAN_IN - 0.15, 0.12)
        // Five roundels in the outer ring (the clock in the top one).
        for (const deg of [20, 55, 90, 125, 160]) {
          const a = (deg * Math.PI) / 180, cx = 3.0 * Math.cos(a), cz = FAN_Z + 3.0 * Math.sin(a)
          const ring = (r: number): V3[] => Array.from({ length: 13 }, (_, i) => [cx + r * Math.cos((2 * Math.PI * i) / 12), yB, cz + r * Math.sin((2 * Math.PI * i) / 12)] as V3)
          const o = ring(0.86), i = ring(0.72)
          for (let k = 0; k < 12; k++) poly(iron, [i[k], i[k + 1], o[k + 1], o[k]], [0, sy, 0])
          if (deg === 90) poly(iron, ring(0.38).slice(0, 12), [0, sy, 0])
        }
      }
    }
    // The transept front's openings.
    {
      const fF = face(sy < 0 ? [-TX, -TY] : [TX, TY], sy < 0 ? [TX, -TY] : [-TX, TY])
      const fP = face(sy < 0 ? [-PX, -PY] : [PX, PY], sy < 0 ? [PX, -PY] : [-PX, PY])
      for (const x of [-7.2, 7.2]) {
        const s = fF.at(x, Y(TY))
        fF.rect(win, s, 1.9, 0.55, 4.25)
        fF.seg(win, s, 1.9, 4.55, 6.15, 0.3)
      }
      const c = fP.L / 2
      fP.rect(iron, c, 3.0, 0, 4.1)
      fP.seg(win, c, 3.4, 4.45, 5.6, 0.45)
      for (const ds of [-3.45, 3.45]) {
        fP.rect(win, c + ds, 0.95, 0.55, 4.25)
        fP.seg(win, c + ds, 0.95, 4.55, 6.15, 0.2)
      }
      // Iron uprights at the projection's corners, up to the pediment.
      for (const ds of [-PX + 0.2, PX - 0.2]) fP.rect(iron, c + ds, 0.3, 0.45, 7.35)
      if (detail) {
        fP.block(brick, c, 2 * PX - 0.05, 6.75, 7.05, 0.12)
        fF.rect(iron, fF.at(-TX + 0.3, Y(TY)), 0.3, 0.45, EAVE - 0.05)
        fF.rect(iron, fF.at(TX - 0.3, Y(TY)), 0.3, 0.45, EAVE - 0.05)
      }
    }
    if (detail) {
      // Dolphins at the pediment's feet and along the flank copings, and the
      // pediment's finial: bold small masses.
      const zt = (x: number) => PED_RIDGE - PED_K * Math.abs(x)
      for (const sx of [-1, 1]) {
        const X = sx * (PX + PED_OVER - 0.25)
        box(iron, X - 0.18, X + 0.18, Y(PED_FRONT - 0.35) - 0.2, Y(PED_FRONT - 0.35) + 0.2, zt(PX + PED_OVER - 0.25) - 0.1, zt(PX + PED_OVER - 0.25) + 0.45, '-z')
        turned(iron, X, Y(PED_FRONT - 0.35), [[0.16, zt(PX + PED_OVER - 0.25) + 0.45], [0.05, zt(PX + PED_OVER - 0.25) + 0.75]], 4)
        for (const fx of [6.2, 7.6, 8.9]) {
          const z = FLANK_RIDGE + 0.25 - FLANK_K * fx
          box(iron, sx * fx - 0.16, sx * fx + 0.16, Y(TY - 0.3) - 0.14, Y(TY - 0.3) + 0.14, z - 0.15, z + 0.32, '-z')
        }
      }
      turned(iron, 0, Y(PED_FRONT - 0.3), [[0.2, PED_RIDGE - 0.1], [0.2, PED_RIDGE + 0.25], [0.06, PED_RIDGE + 1.1]], 4)
    }
  }

  return { brick, roof, iron, win, dome, verd }
}

// ===== Materials ============================================================
/** The quay lamps light the brick fronts at night, not the roofs. */
const wash = (p: V3, n: V3) => (n[2] > 0.5 ? 0 : p[2] < 8 ? 0.5 : 0)
if (import.meta.main) {
  for (const detail of [false, true]) {
    const m = build(detail)
    const parts = [
      { part: m.brick, material: { ...finish('fah-brick', 0xa9604a, 0.9), floodlight: wash } as MaterialSpec },
      { part: m.roof, material: finish('fah-roof', 0x8a857a) },
      { part: m.iron, material: finish('fah-iron', 0x4b5a50, 0.6) },
      { part: m.win, material: { ...PALETTE.window } },
      { part: m.dome, material: { ...windowVariant(2, 0x77716a), roughness: 0.3 } },
      { part: m.verd, material: finish('fah-verdigris', 0x7fa08e, 0.6) },
    ]
    const name = detail ? 'hamburg-fischauktionshalle.detail' : 'hamburg-fischauktionshalle'
    const glb = writeGlb('hamburg-fischauktionshalle', parts)
    await Bun.write(new URL(`../models/${name}.glb`, import.meta.url), glb)
    console.log(`${name} ${parts.reduce((k, p) => k + p.part.triangles, 0)} triangles, ${(glb.length / 1024).toFixed(0)} KB`)
  }
}
