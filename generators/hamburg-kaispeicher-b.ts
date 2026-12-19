/**
 * Kaispeicher B, Hamburg (Koreastraße 1, HafenCity): the brick quay
 * warehouse of 1878-79 by Bernhard Hanssen and Wilhelm Emil Meerwein, the
 * oldest surviving warehouse of the port, since 2008 the Internationales
 * Maritimes Museum Hamburg: original procedural geometry, CC0-1.0.
 * bun generators/hamburg-kaispeicher-b.ts
 * Writes models/hamburg-kaispeicher-b.glb (Low) and
 * models/hamburg-kaispeicher-b.detail.glb (High).
 *
 * Model frame: x along the long axis (to 66 deg), y across it (to 336 deg),
 * z up, metres; catalog bearing 336 (from the OSM outline, not the
 * orthophoto grid). Origin = the area centroid of the OSM outline
 * way/25337154, 9.9998236 E, 53.5433529 N. The outline is a 44.6 x 35.3 m
 * rectangle: x -22.3..22.3, y -17.6..17.6.
 *   -x (faces 246): the tall west head ("Kopf") over the Magdeburger Hafen
 *   -y (faces 156): the plaza front with the entrance and the propeller
 *   +y (faces 336): the Brooktorhafen front with the banner tower
 *   +x (faces 66):  the side towards the neighbour (DNV), glass link
 *
 * What makes it Kaispeicher B, and how each is drawn
 * 1. The tall west head: a broad stepped gable with a corbel frieze, a
 *    raised centre stack, a pointed blind arch round an oculus, two
 *    full-height green loading-door shafts with pointed heads, and a
 *    middle column of small windows between slate ledges.
 * 2. Three stepped cross gables on each long front, each over a green
 *    loading-door shaft (the third north gable has an oculus instead, its
 *    shaft beside it), with a saddle hood of brown-bronze sheet metal behind
 *    it (the orthophoto shows them brown, about #736351; q01 shows them pale
 *    bronze). North: three gables, all 37 m; south: 31, 37 and 33 m.
 * 3. The round stair tower at the north-west corner of the long block (it
 *    carries the museum banner, which is left out), the corner pier of the
 *    head, the lower south-west wing with its slate saddle roof and stepped
 *    west gable, and the low north-west annex with a slate lean-to.
 *    The assignment mentions "towers/turrets on the gable ends": no photo
 *    shows turrets other than the gable stacks, the corner pier and the
 *    round stair tower, so none are invented.
 * 4. Facades: small segmental windows in regular columns, pointed arches on
 *    the ground floor with green doors, a dark slate drip course over them,
 *    the pale band under the top row of round-arched windows (it carries
 *    the MARITIMES / MUSEUM letters, left off: not a famous sign), a corbel
 *    frieze at the eaves, the round-arched main portal with its green
 *    glazed infill on the plaza, the glazed top storey on the head's north
 *    side.
 * 5. Roofs: a low grey metal saddle roof on the 18.3 m centre strip, ridge
 *    along x; flat grey roofs on the two flank strips at the eaves, carrying
 *    the hoods.
 *
 * Sources
 * - OSM, (c) OpenStreetMap contributors, ODbL: the outline way/25337154 and
 *   its parts way/801408650..801408660 (heights: main 32 with roof 4, centre
 *   strip 34, north gables 37, south gables 31/37/33, SW wing 24 and 25,
 *   NW annex 9).
 * - LGV Hamburg orthophoto 2024 (DOP 20 cm), Freie und Hansestadt Hamburg,
 *   LGV, Datenlizenz Deutschland Namensnennung 2.0 (dl-de/by-2-0): the roof
 *   plan (centre ridge, six hoods and their depths, the flank roofs, the
 *   wing and the annex), the roof colours. The LoD2-DE height service
 *   (api.hamburg.de) timed out or answered 502 on every try (about eight),
 *   so no LoD2 height was used.
 * - Map terrain (Mapterhorn z15) via tools/terrain.ts.
 * - Published (https://de.wikipedia.org/wiki/Kaispeicher_B): built 1878-79,
 *   Hanssen & Meerwein, neo-Gothic brick, museum since 2008.
 * - Photos (Wikimedia Commons), opened and compared:
 *   p00 "Maritimes Museum Hamburg (2024)-L1005406", Frank Schulenburg, CC BY-SA 4.0 (west head, from the WNW)
 *     https://commons.wikimedia.org/wiki/File:Maritimes_Museum_Hamburg_(2024)-L1005406.jpg
 *   p01 "Maritimes Museum Hamburg 2024", Avaholic, CC BY-SA 4.0 (south and west, from the SW)
 *     https://commons.wikimedia.org/wiki/File:Maritimes_Museum_Hamburg_2024.jpg
 *   p02 "Hamburg Muzeum Morskie 4", Andrzej Otrębski, CC BY-SA 4.0 (north front, frontal)
 *     https://commons.wikimedia.org/wiki/File:Hamburg_Muzeum_Morskie_4.jpg
 *   p03 "Hamburg Muzeum Morskie 5", Andrzej Otrębski, CC BY-SA 4.0 (night, from the NW)
 *     https://commons.wikimedia.org/wiki/File:Hamburg_Muzeum_Morskie_5.jpg
 *   q01 "Hamburg Muzeum Morskie 1", Andrzej Otrębski, CC BY-SA 4.0 (north and west, from the NW)
 *     https://commons.wikimedia.org/wiki/File:Hamburg_Muzeum_Morskie_1.jpg
 *   p05 "Hamburg, Barkassenfahrt NIK 3386", Nightflyer, CC BY 4.0 (south and west from the water)
 *     https://commons.wikimedia.org/wiki/File:Hamburg,_Barkassenfahrt_NIK_3386.jpg
 *   p07 "Building Hamburg 6", Aschroet, CC0 (north and west)
 *     https://commons.wikimedia.org/wiki/File:Building_Hamburg_6.jpg
 *   p08 "2025 Magdeburger Hafen Elbtor", Enter, CC0 (south front from afar, near-orthographic)
 *     https://commons.wikimedia.org/wiki/File:2025_Magdeburger_Hafen_Elbtor.jpg
 *   p10 "Internationales Maritimes Museum Hamburg - Joy of Museums", Joyofmuseums, CC BY-SA 4.0 (south front, close)
 *     https://commons.wikimedia.org/wiki/File:Internationales_Maritimes_Museum_Hamburg_-_Joy_of_Museums.jpg
 *   p11 "Maritimes Museum Hamburg mit Schiffsschraube", New York-air, CC BY-SA 4.0 (south, dusk)
 *     https://commons.wikimedia.org/wiki/File:Maritimes_Museum_Hamburg_mit_Schiffsschraube.jpg
 *   q03 "1049 Hamburg", Spyrosdrakopoulos, CC BY-SA 4.0 (west head, close)
 *     https://commons.wikimedia.org/wiki/File:1049_Hamburg.jpg
 * Look-only (GFDL 1.2 only, not an evidence licence here): Mbdortmund,
 *   "Internationa Maritime Museum Hamburg - side.jpg" and
 *   "Hamburg-090613-0283-DSC 8380-Maritimes-Museum.jpg", frontal views of
 *   the west end. They were measured only as a cross-check of the head and
 *   wing heights taken from p00 and q01; they agree within about 1 m.
 *
 * Measured / published / estimated (heights above the plaza)
 * - Plan: OSM outline and parts, checked on the orthophoto (exact).
 * - Eaves of the long fronts (top of the corbel frieze) 28.3: OSM 32 - roof
 *   4 = 28; p02 scaled by its width (23.5 px/m) gives 28.9; p08 gives 26.9.
 * - Centre strip: attic walls 31.0 (p08 shows a dark attic storey about
 *   1.3-2.7 m over the eaves), ridge 32.4, kept lower than OSM's 34 because
 *   the roof barely shows over the attic in p08 and p02. The head: walls
 *   32.5 (q01: 1.15 x the long fronts' eaves), crown stack top 38.5 (q01
 *   38.7, p00 about 36; the look-only frontal view agrees).
 * - Hood ridges at 65 % of each gable's rise over the eaves (q01).
 * - Cross gables: OSM part heights (37; 31/37/33), which p02 and p08 confirm
 *   to about 1.5 m.
 * - SW wing: eaves 19.5, gable top 25 (OSM 24-25; q01 and the look-only
 *   view agree). NW annex: 5.5 to 9 (OSM 9).
 * - Storeys 2.85 m from the shaft doors in p02 and q03; window columns and
 *   bays from p02 (north), p08 and p10 (south), q03 (west).
 * - Round tower: r 1.35, top 30.4, estimated from p02 and q01.
 * - Colours: brick from the neutral daylight photos (p00, p01), pulled to
 *   the palette's lightness; green doors from p10 (#4a656e) lightened; the
 *   hoods from the orthophoto; roofs grey from the orthophoto (#9f9f9f) and
 *   the slate roofs, drip courses and the quay plinth share one darker grey.
 * - Ground: the map's terrain is smoothed down into the two harbour basins
 *   and stands about 0.9 m at the north-west corner and 7 m at the east end
 *   (above its own lowest point); the real quay and plaza are near level.
 *   All heights above are from the plaza at the main portal, which the
 *   terrain puts LIFT = 3.6 m over the lowest point of the footprint; the
 *   walls run down to y = 0 on a dark plinth, which reads as the quay wall
 *   on the water sides (as in p00 and q01). The east end sinks about 3.2 m
 *   into the map's ground (the terrain there is 6.8 m against LIFT 3.6), so
 *   on the map the plaza front's easternmost ground arch (x 20) loses about
 *   3 m and the one at x 10.5 about 1 m: terrain wrong for the site, the
 *   model kept true to the photos. Elevation 0.
 * - Night: the brick is floodlit from below (p03), windows and the green
 *   door shafts glow (p03, p11).
 *
 * Doubts
 * - LoD2 heights could not be fetched; every height rests on OSM and photos.
 * - The east side (towards the neighbour, with a glass link) is in no usable
 *   photo: it is drawn plain, with the window rhythm of the long fronts.
 * - The south-west wing's roof is drawn as a saddle with its ridge 4.9 m in
 *   from the south front (from the west gable in q01 and the look-only
 *   view); OSM tags it a skillion.
 * - The banner on the round tower and the facade letters are left out.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish, windowVariant } from './palette'

type XY = [number, number]

// ===== Plan and heights =====================================================
const X0 = -22.3, X1 = 22.3, XM = -15.0, Y0 = -17.6, Y1 = 17.6, YC0 = -9.4, YC1 = 8.9
/** The plaza at the portal stands this far over the lowest terrain in the footprint. */
const LIFT = 3.6
const G = LIFT + 0.3 // top of the dark plinth, foot of the brick
const H = (h: number) => LIFT + h // a height above the plaza
const E = H(28.3), K = H(31.0), KH = H(32.5), RIDGE = H(32.4)
const SILLS = [9.6, 12.45, 15.3, 18.15, 21.0]
const WIN_H = 1.7
const OFF = 0.06 // stand-off of every flat panel from the surface behind it

function build(detail: boolean) {
  const brick = new Part(), trim = new Part(), roof = new Part(), bronze = new Part(), win = new Part(), green = new Part()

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
  /** An axis-aligned box; `faces` picks the sides: x-, x+, y-, y+, top, bottom. */
  function box(part: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, faces = 'xXyYt') {
    if (faces.includes('x')) poly(part, [[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]], [-1, 0, 0])
    if (faces.includes('X')) poly(part, [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], [1, 0, 0])
    if (faces.includes('y')) poly(part, [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [0, -1, 0])
    if (faces.includes('Y')) poly(part, [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], [0, 1, 0])
    if (faces.includes('t')) poly(part, [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [0, 0, 1])
    if (faces.includes('b')) poly(part, [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], [0, 0, -1])
  }
  const ngon = (cx: number, cy: number, r: number, n: number): XY[] => Array.from({ length: n }, (_, i) => [cx + r * Math.cos(2 * Math.PI * (i + 0.5) / n), cy + r * Math.sin(2 * Math.PI * (i + 0.5) / n)] as XY)

  /**
   * A wall plane. s runs along the wall (left to right seen from outside), h is height,
   * d the distance out of the wall.
   */
  type Face = ReturnType<typeof face>
  function face(side: 'N' | 'S' | 'W' | 'E', plane: number) {
    const P = (s: number, h: number, d = 0): V3 =>
      side === 'N' ? [-s, plane + d, h] : side === 'S' ? [s, plane - d, h] : side === 'W' ? [plane - d, -s, h] : [plane + d, s, h]
    const N: V3 = side === 'N' ? [0, 1, 0] : side === 'S' ? [0, -1, 0] : side === 'W' ? [-1, 0, 0] : [1, 0, 0]
    const T: V3 = side === 'N' ? [-1, 0, 0] : side === 'S' ? [1, 0, 0] : side === 'W' ? [0, -1, 0] : [0, 1, 0]
    /** s of a model x (N, S) or y (W, E). */
    const at = (c: number) => (side === 'N' ? -c : side === 'S' ? c : side === 'W' ? -c : c)
    const quad = (part: Part, s0: number, s1: number, h0: number, h1: number, d = OFF) =>
      poly(part, [P(s0, h0, d), P(s1, h0, d), P(s1, h1, d), P(s0, h1, d)], N)
    /** A block standing out of the wall from d0 to d1: front, ends, top and bottom. */
    const slab = (part: Part, s0: number, s1: number, h0: number, h1: number, d1: number, d0 = 0, ends = true, bottom = true, top = true) => {
      poly(part, [P(s0, h0, d1), P(s1, h0, d1), P(s1, h1, d1), P(s0, h1, d1)], N)
      if (ends) {
        poly(part, [P(s0, h0, d0), P(s0, h0, d1), P(s0, h1, d1), P(s0, h1, d0)], [-T[0], -T[1], 0])
        poly(part, [P(s1, h0, d0), P(s1, h0, d1), P(s1, h1, d1), P(s1, h1, d0)], T)
      }
      if (top) poly(part, [P(s0, h1, d0), P(s1, h1, d0), P(s1, h1, d1), P(s0, h1, d1)], [0, 0, 1])
      if (bottom) poly(part, [P(s0, h0, d0), P(s1, h0, d0), P(s1, h0, d1), P(s0, h0, d1)], [0, 0, -1])
    }
    /** A closed block from d0 to d1 (both faces), for gables standing free above a roof. */
    const solid = (part: Part, s0: number, s1: number, h0: number, h1: number, d0: number, d1: number) => {
      slab(part, s0, s1, h0, h1, d1, d0, true, false, true)
      poly(part, [P(s0, h0, d0), P(s1, h0, d0), P(s1, h1, d0), P(s0, h1, d0)], [-N[0], -N[1], 0])
    }
    /** Outline of a pointed (equilateral) arch opening. */
    const pointed = (s: number, w: number, h0: number, spring: number, d: number, n = detail ? 5 : 3): V3[] => {
      const pts: V3[] = [P(s - w / 2, h0, d), P(s + w / 2, h0, d)]
      for (let i = 0; i <= n; i++) { const a = (Math.PI / 3) * (i / n); pts.push(P(s - w / 2 + w * Math.cos(a), spring + w * Math.sin(a), d)) }
      for (let i = 1; i <= n; i++) { const a = Math.PI * 2 / 3 + (Math.PI / 3) * (i / n); pts.push(P(s + w / 2 + w * Math.cos(a), spring + w * Math.sin(a), d)) }
      return pts
    }
    const round = (s: number, w: number, h0: number, spring: number, d: number, n = detail ? 8 : 4): V3[] => {
      const pts: V3[] = [P(s - w / 2, h0, d), P(s + w / 2, h0, d)]
      for (let i = 0; i <= n; i++) pts.push(P(s + (w / 2) * Math.cos(Math.PI * i / n), spring + (w / 2) * Math.sin(Math.PI * i / n), d))
      return pts
    }
    const disc = (part: Part, s: number, h: number, r: number, d: number, n = detail ? 12 : 8) =>
      poly(part, Array.from({ length: n }, (_, i) => P(s + r * Math.cos(2 * Math.PI * i / n), h + r * Math.sin(2 * Math.PI * i / n), d)), N)
    return { side, P, N, T, at, quad, slab, solid, pointed, round, disc, poly: (part: Part, q: V3[]) => poly(part, q, N) }
  }

  // ===== Plinth (the quay wall on the water sides) ============================
  box(roof, X0, X1, Y0, Y1, 0, G, 'xXyY')

  // ===== Main volumes =========================================================
  // The long block east of the head, to the eaves.
  box(brick, XM, X1, Y0, Y1, G, E, 'XyY')
  box(brick, XM, XM, YC1, Y1, G, E, 'x')
  box(brick, XM, XM, Y0, YC0, G, E, 'x')
  // Flank roofs at the eaves (the centre strip covers the middle).
  box(roof, XM, X1, YC1, Y1, E, E, 't')
  box(roof, XM, X1, Y0, YC0, E, E, 't')
  // The centre strip: the head at the west end and the raised middle over the whole length.
  box(brick, X0, XM, YC0, YC1, G, KH, 'xyY')
  box(brick, XM, XM, YC0, YC1, K, KH, 'X')
  box(roof, X0, XM, YC0, YC1, KH, KH, 't')
  box(brick, XM, X1, YC0, YC1, E, K, 'XyY')
  {
    const yr = (YC0 + YC1) / 2, xa = XM
    poly(roof, [[xa, YC0, K], [X1, YC0, K], [X1, yr, RIDGE], [xa, yr, RIDGE]], [0, -1, 3])
    poly(roof, [[xa, YC1, K], [X1, YC1, K], [X1, yr, RIDGE], [xa, yr, RIDGE]], [0, 1, 3])
    poly(brick, [[X1, YC0, K], [X1, YC1, K], [X1, yr, RIDGE]], [1, 0, 0])
    if (detail) box(roof, xa, X1, yr - 0.12, yr + 0.12, RIDGE - 0.05, RIDGE + 0.12, 'xXyYt')
  }

  // ===== Bands and windows on the long fronts =================================
  const fN = face('N', Y1), fS = face('S', Y0), fE = face('E', X1)
  /** Intervals [a, b] minus the holes. */
  const cut = (a: number, b: number, holes: [number, number][]) => {
    let segs: [number, number][] = [[a, b]]
    for (const [h0, h1] of holes) segs = segs.flatMap(([p, q]) => (h1 <= p || h0 >= q ? [[p, q]] : [[p, Math.min(q, h0)], [Math.max(p, h1), q]].filter(([u, v]) => v - u > 0.05)) as [number, number][])
    return segs
  }
  /** A column of small segmental windows, one storey each in the detail model, two storeys a panel in the low model. */
  function column(f: Face, s: number, w = 0.95, sills = SILLS, d = OFF) {
    if (detail) {
      for (const sl of sills) {
        f.poly(win, f.round(s, w, H(sl), H(sl + WIN_H) - w / 2, d, 3))
        f.slab(roof, s - w / 2 - 0.1, s + w / 2 + 0.1, H(sl) - 0.16, H(sl), 0.14, 0)
      }
    } else {
      for (let i = 0; i < sills.length; i += 2) {
        const top = sills[Math.min(i + 1, sills.length - 1)] + WIN_H
        f.quad(win, s - w / 2, s + w / 2, H(sills[i]), H(top), d)
      }
    }
  }
  /** A ground-floor pointed arch with green doors under a glazed head. */
  function groundArch(f: Face, s: number, w = 2.3, d = OFF) {
    const spring = H(7.4) - w * 0.866
    f.poly(green, f.pointed(s, w, G + 0.05, spring, d))
    if (detail) {
      // The brick archivolt round the head and the glazed fanlight.
      f.poly(win, f.pointed(s, w - 0.5, spring - 0.6, spring, d + OFF))
      for (const sg of [-1, 1]) f.slab(brick, s + sg * (w / 2 + 0.2) - 0.2, s + sg * (w / 2 + 0.2) + 0.2, G, spring, 0.2, 0, true, false)
    }
  }
  /** A loading-door shaft: green doors storey on storey under a pointed head, slate ledges between. */
  function shaft(f: Face, s: number, apex: number, d: number, w = 2.2) {
    const spring = apex - w * 0.866
    f.poly(green, f.pointed(s, w, G + 0.05, spring, d + OFF))
    const step = detail ? 1 : 2
    for (let i = 0; i < SILLS.length; i += step) f.slab(roof, s - w / 2 - 0.15, s + w / 2 + 0.15, H(SILLS[i]) - 0.3, H(SILLS[i]), d + 0.3, d)
    for (let h = 24.0; H(h) < spring - 0.5; h += 2.85 * step) f.slab(roof, s - w / 2 - 0.15, s + w / 2 + 0.15, H(h) - 0.3, H(h), d + 0.3, d)
    if (detail) {
      // The hoist beam's hood over the shaft head.
      f.slab(roof, s - 0.5, s + 0.5, apex - 0.9, apex - 0.6, d + 0.7, d)
    }
  }
  /**
   * A stepped gable on face f centred at s, rising from `z0` to `top`: a projecting bay
   * (risalit) from the ground, the stepped crown, a stack on top, and the saddle hood
   * behind it, `depth` metres back.
   */
  function gable(f: Face, s: number, w: number, top: number, depth: number, opts: { shaft?: boolean; oculus?: boolean; hood?: boolean } = {}) {
    const R = 0.25, T = 0.6, hw = w / 2
    f.slab(brick, s - hw, s + hw, G, E, R, 0, true, false, false)
    // Steps: from the eaves, four steps in to a stack.
    const rise = top - E, n = rise > 5 ? 5 : 3
    const steps: [number, number, number][] = []
    for (let k = 0; k < n; k++) steps.push([hw * (1 - (k * 0.8) / n), E + (rise * 0.84 * k) / n, E + (rise * 0.84 * (k + 1)) / n])
    steps.push([Math.max(0.55, hw * 0.17), E + rise * 0.84, top])
    for (const [u, z0, z1] of steps) f.solid(brick, s - u, s + u, z0, z1, R - T, R)
    if (detail) {
      // The corbel frieze under each step, and a small merlon on each step's outer end.
      for (const [u, , z1] of steps.slice(0, n)) {
        for (let k = -1; k <= 1; k += 2) f.solid(brick, s + k * u - (k > 0 ? 0.45 : 0), s + k * u + (k < 0 ? 0.45 : 0), z1, z1 + 0.45, R - T, R)
        for (let c = -u + 0.35; c < u - 0.3; c += 0.55) f.slab(brick, s + c - 0.12, s + c + 0.12, z1 - 0.45, z1 - 0.1, R + 0.2, R, true, true, true)
      }
    }
    if (opts.shaft) shaft(f, s, top - rise * 0.38, R)
    if (opts.oculus) {
      f.disc(win, s, top - rise * 0.35, 0.55, R + OFF)
      f.poly(win, f.pointed(s, 0.9, E + rise * 0.1, E + rise * 0.32, R + OFF))
      for (const sl of SILLS) {
        if (detail) f.poly(win, f.round(s, 0.95, H(sl), H(sl + WIN_H) - 0.2, R + OFF, 3))
      }
      if (!detail) for (let i = 0; i < SILLS.length; i += 2) f.quad(win, s - 0.48, s + 0.48, H(SILLS[i]), H(SILLS[Math.min(i + 1, 4)] + WIN_H), R + OFF)
      groundArch(f, s, 2.3, R + OFF)
    }
    if (opts.hood !== false) {
      // The saddle hood behind the gable: eaves on the flank roof, ridge 3 m under the gable top.
      const zr = E + (top - E) * 0.65, hh = hw - 0.3, d0 = R - T, d1 = -depth
      const L0 = f.P(s - hh, E, d0), R0 = f.P(s + hh, E, d0), C0 = f.P(s, zr, d0)
      const L1 = f.P(s - hh, E, d1), R1 = f.P(s + hh, E, d1), C1 = f.P(s, zr, d1)
      poly(bronze, [L0, C0, C1, L1], [-f.T[0], -f.T[1], 1])
      poly(bronze, [R0, R1, C1, C0], [f.T[0], f.T[1], 1])
      poly(bronze, [L1, C1, R1], [-f.N[0], -f.N[1], 0])
    }
  }

  // Long fronts: bays between the gables. Gable centres from the OSM parts (model x).
  const NG = [{ x: 15.9, w: 6.0, top: H(37) }, { x: 4.25, w: 6.0, top: H(37) }, { x: -7.05, w: 6.1, top: H(37) }]
  const SG = [{ x: -11.0, w: 4.1, top: H(31), depth: 1.9 }, { x: 4.55, w: 6.0, top: H(37), depth: 5.8 }, { x: 16.25, w: 4.1, top: H(33), depth: 5.6 }]
  // Window columns per front: north from p02 (scaled by its 44.6 m width), south from p08 (near-orthographic).
  const COLS_N = [20.3, 11.8, 9.0, 0.3, -2.7], COLS_S = [20.1, 12.0, 9.0, 0.8, -1.9, -4.8]

  for (const f of [fN, fS]) {
    const gs = f === fN ? NG : SG
    const holes = gs.map((g) => [f.at(g.x) - g.w / 2, f.at(g.x) + g.w / 2].sort((a, b) => a - b) as [number, number])
    // North: the shaft beside gable 3 and the round tower interrupt the bands too.
    if (f === fN) for (const [p, q] of [[-12.45, -10.35], [-16.2, -13.2]]) holes.push([f.at(q), f.at(p)])
    const sA = Math.min(f.at(XM), f.at(X1)), sB = Math.max(f.at(XM), f.at(X1))
    const segs = cut(sA, sB, holes)
    for (const [a, b] of segs) {
      // Dark slate drip course over the ground arches, the corbel frieze under the eaves.
      f.slab(roof, a, b, H(8.5), H(8.9), 0.15)
      f.slab(brick, a, b, E - 0.9, E, 0.3)
      if (detail) for (let c = a + 0.3; c < b - 0.2; c += 0.6) f.slab(brick, c - 0.12, c + 0.12, E - 1.35, E - 0.9, 0.22, 0, true, true, false)
      // The pale band under the top row, then the round-arched windows of the top storey.
      if (b - a < 1.4) continue
      f.slab(trim, a + 0.3, b - 0.3, H(24.1), H(24.55), 0.12)
      const n = Math.max(1, Math.floor((b - a - 0.6) / 1.3)), pitch = (b - a) / n
      for (let i = 0; i < n; i++) {
        const c = a + pitch * (i + 0.5)
        f.poly(win, f.round(c, 0.8, H(24.85), H(26.7), OFF, detail ? 6 : 3))
      }
    }
    // Window columns and ground arches.
    for (const x of f === fN ? COLS_N : COLS_S) {
      const s = f.at(x)
      if (holes.some(([h0, h1]) => s > h0 - 0.5 && s < h1 + 0.5)) continue
      column(f, s)
    }
    for (const x of [20.2, 10.5, -0.7]) groundArch(f, f.at(x))
  }
  // North: gables 1 and 2 over shafts, gable 3 with the oculus; its shaft beside it; the column west of gable 3.
  gable(fN, fN.at(NG[0].x), NG[0].w, NG[0].top, Y1 - 11.3, { shaft: true })
  gable(fN, fN.at(NG[1].x), NG[1].w, NG[1].top, Y1 - 11.3, { shaft: true })
  gable(fN, fN.at(NG[2].x), NG[2].w, NG[2].top, Y1 - 11.3, { oculus: true })
  shaft(fN, fN.at(-11.4), E - 0.4, 0, 1.9)
  // South: the three gables over their shafts; the main portal under the west one.
  gable(fS, fS.at(SG[0].x), SG[0].w, SG[0].top, SG[0].depth, { shaft: false })
  gable(fS, fS.at(SG[1].x), SG[1].w, SG[1].top, SG[1].depth, { shaft: true })
  gable(fS, fS.at(SG[2].x), SG[2].w, SG[2].top, SG[2].depth, { shaft: true })
  {
    const s = fS.at(-11.0), R = 0.25
    // The shaft over the portal starts above it.
    const w = 1.6, apex = SG[0].top - 2.4, spring = apex - w * 0.866
    fS.poly(green, fS.pointed(s, w, H(9.6), spring, R + OFF))
    for (let i = 0; i < SILLS.length; i += detail ? 1 : 2) fS.slab(roof, s - 0.95, s + 0.95, H(SILLS[i]) - 0.3, H(SILLS[i]), R + 0.3, R)
    // The round-arched portal: glass doors, the green glazed infill of the arch.
    const pw = 3.2, ps = H(5.0)
    fS.poly(win, [fS.P(s - pw / 2, G + 0.05, R + OFF), fS.P(s + pw / 2, G + 0.05, R + OFF), fS.P(s + pw / 2, H(3.4), R + OFF), fS.P(s - pw / 2, H(3.4), R + OFF)])
    fS.poly(green, [fS.P(s - pw / 2, H(3.4), R + OFF), fS.P(s + pw / 2, H(3.4), R + OFF), ...fS.round(s, pw, ps, ps, R + OFF, detail ? 10 : 6).slice(2)])
    // Its brick archivolt and the pale stone blocks either side.
    const n = detail ? 10 : 6
    const o = fS.round(s, pw + 1.0, ps, ps, R + 0.2, n).slice(2), i2 = fS.round(s, pw, ps, ps, R + 0.2, n).slice(2)
    for (let k = 0; k < o.length - 1; k++) poly(brick, [o[k], o[k + 1], i2[k + 1], i2[k]], fS.N)
    for (const sg of [-1, 1]) fS.slab(trim, s + sg * (pw / 2 + 0.2) - 0.2, s + sg * (pw / 2 + 0.2) + 0.2, G, ps, 0.45, R)
  }
  groundArch(fS, fS.at(-5.6))

  // East side (no photo): the same rhythm, plain.
  {
    const f = fE
    f.slab(roof, Y0, Y1, H(8.5), H(8.9), 0.15)
    f.slab(brick, Y0, Y1, E - 0.9, E, 0.3)
    for (const y of [-14.0, -10.5, -5.5, -1.8, 1.8, 5.5, 10.5, 14.0]) column(f, y)
    for (const y of [-12.2, 0, 12.2]) groundArch(f, y)
  }

  // ===== The west head ========================================================
  {
    const fW = face('W', X0)
    const sc = 0 // the head's centre line, y = -0.25 → s = 0.25
    const c = fW.at((YC0 + YC1) / 2)
    const hw = (YC1 - YC0) / 2
    // The stepped crown with its corbel frieze: shoulders, five steps and the stack.
    const T = 0.6
    const steps: [number, number, number][] = [[hw, KH, KH + 0.8], [7.0, KH + 0.8, KH + 1.7], [5.8, KH + 1.7, KH + 2.6], [4.6, KH + 2.6, KH + 3.5], [3.4, KH + 3.5, KH + 4.4], [2.2, KH + 4.4, KH + 5.2], [0.8, KH + 5.2, H(38.5)]]
    for (const [u, z0, z1] of steps) fW.solid(brick, c - u, c + u, z0, z1, -T, 0)
    for (const [u, , z1] of steps.slice(0, 6)) {
      // The corbel arches under each step's top: a frieze standing out of the crown.
      fW.slab(brick, c - u, c + u, z1 - 0.5, z1, 0.25, 0)
      if (detail) for (let k = -u + 0.3; k < u - 0.2; k += 0.6) fW.slab(brick, c + k - 0.13, c + k + 0.13, z1 - 0.95, z1 - 0.5, 0.18, 0, true, true, false)
      if (detail) for (const sg of [-1, 1]) fW.solid(brick, c + sg * u - (sg > 0 ? 0.5 : 0), c + sg * u + (sg < 0 ? 0.5 : 0), z1, z1 + 0.55, -T, 0.25)
    }
    // The shoulders run on along the north and south sides as a parapet.
    // Two loading shafts with pointed green heads, the middle column of windows, the blind arch and oculus.
    for (const sg of [-1, 1]) {
      const s = c + sg * 5.3
      shaft(fW, s, H(28.0), 0, 2.0)
      }
    {
      // The tall pointed blind arch round the middle column, the oculus in its head.
      const w = 6.4, spring = H(25.0), apex = spring + w * 0.866
      const o = fW.pointed(c, w + 0.9, 0, spring, 0.18, detail ? 6 : 3).slice(2), i2 = fW.pointed(c, w, 0, spring, 0.18, detail ? 6 : 3).slice(2)
      // Arch band: pair the outer and inner arc points (same count) and close the strips.
      for (let k = 0; k < o.length - 1; k++) poly(brick, [o[k], o[k + 1], i2[k + 1], i2[k]], fW.N)
      for (const sg of [-1, 1]) fW.slab(brick, c + sg * (w / 2 + 0.225) - 0.225, c + sg * (w / 2 + 0.225) + 0.225, H(8.9), spring, 0.18, 0)
      fW.disc(win, c, apex - 1.4, 0.75, 2 * OFF)
      if (detail) fW.disc(trim, c, apex - 1.4, 0.95, OFF)
    }
    for (const dy of [-1.65, -0.55, 0.55, 1.65]) {
      if (detail) for (const sl of [...SILLS, 23.85]) fW.poly(win, fW.round(c + dy, 0.62, H(sl), H(sl + 1.5) - 0.31, OFF, 3))
      else for (const [a, b] of [[9.6, 14.15], [15.3, 19.85], [21.0, 25.35]]) fW.quad(win, c + dy - 0.31, c + dy + 0.31, H(a), H(b), OFF)
    }
    // Grey slate ledges across the middle column (q03).
    for (const h of [8.9, 14.85, 20.55]) fW.slab(roof, c - 2.5, c + 2.5, H(h) - 0.3, H(h), 0.3)
    // Ground floor: three arched doors to the terrace.
    for (const dy of [-1.6, 0, 1.6]) fW.poly(green, fW.round(c + dy, 1.1, G + 0.05, H(2.6), OFF, detail ? 6 : 3))
    // The north-west corner pier, rising past the crown.
    box(brick, X0 - 0.2, X0 + 1.0, YC1 - 1.0, YC1 + 0.2, G, H(35.4), 'xXyYt')
    if (detail) box(roof, X0 - 0.3, X0 + 1.1, YC1 - 1.1, YC1 + 0.3, H(35.4), H(35.7), 'xXyYt')
    void sc
  }
  // The head's north and south sides above the flank roofs and the annex: windows, the glazed top storey.
  {
    const fHN = face('N', YC1), fHS = face('S', YC0)
    fHN.quad(win, fHN.at(XM - 0.5), fHN.at(X0 + 1.3), H(27.6), KH - 0.3, OFF)
    for (const x of [-20.0, -17.4]) column(fHN, fHN.at(x), 0.85, [9.6, 12.45, 15.3, 18.15, 21.0, 23.85])
    for (const x of [-20.0, -17.4]) column(fHS, fHS.at(x), 0.85, [26.4])
    // Low parapet shoulders where the head rises over the long block's flank roofs.
    for (const f of [fHN, fHS]) {
      // The attic storey of the centre strip over the flank roofs: its cornice and a row of small windows.
      const a = Math.min(f.at(X1), f.at(XM)), b = Math.max(f.at(X1), f.at(XM))
      f.slab(brick, a, b, K - 0.6, K, 0.2)
      for (let c = a + 0.9; c < b - 0.5; c += 1.55) f.quad(win, c - 0.4, c + 0.4, H(28.9), K - 0.75, OFF)
    }
  }
  // The long block's west face over the annex and over the wing.
  {
    const f = face('W', XM)
    for (const y of [11.5, 14.8]) column(f, f.at(y), 0.85, [12.45, 15.3, 18.15, 21.0, 23.85])
    for (const y of [-16.0, -12.0]) column(f, f.at(y), 0.85, [25.6])
  }

  // ===== South-west wing ======================================================
  {
    const zE = H(19.5), yr = -12.6, zR = H(25.0)
    box(brick, X0, XM, Y0, YC0, G, zE, 'xy')
    const zN = zR - ((zR - zE) * (YC0 - yr)) / (yr - Y0)
    // Slate saddle roof, ridge along x; its north slope dies into the head.
    const xa = X0 + 0.5
    poly(roof, [[xa, Y0, zE], [XM, Y0, zE], [XM, yr, zR], [xa, yr, zR]], [0, -1, 1])
    poly(roof, [[xa, yr, zR], [XM, yr, zR], [XM, YC0, zN], [xa, YC0, zN]], [0, 1, 1])
    // The stepped west gable over the roof's outline.
    const fW = face('W', X0)
    const zRoof = (y: number) => (y <= yr ? zE + ((zR - zE) * (y - Y0)) / (yr - Y0) : zR - ((zR - zN) * (y - yr)) / (YC0 - yr))
    const edges = [Y0, -16.6, -15.6, -14.6, -13.6, yr - 0.5, yr + 0.5, -11.5, YC0]
    for (let i = 0; i < edges.length - 1; i++) {
      const ya = edges[i], yb = edges[i + 1]
      const top = i === 5 ? zR + 1.2 : Math.max(zRoof(ya), zRoof(yb)) + 0.55
      fW.solid(brick, fW.at(yb), fW.at(ya), zE, top, -0.5, 0)
      if (detail) fW.solid(roof, fW.at(yb) - 0.05, fW.at(ya) + 0.05, top, top + 0.12, -0.55, 0.05)
    }
    // Windows: the west face (three columns), the south face (two tall pointed windows a storey), a stack.
    for (const y of [-16.3, -14.4, -12.5]) column(fW, fW.at(y), 0.8, [9.6, 12.45, 15.3])
    for (const y of [-16.3, -14.4, -12.5]) fW.poly(win, fW.round(fW.at(y), 0.8, H(4.4), H(6.4), OFF, 3))
    const fWS = face('S', Y0)
    for (const x of [-20.3, -17.0]) {
      for (const [a, b] of [[4.2, 6.6], [9.6, 12.0], [13.4, 15.8]]) fWS.poly(win, fWS.pointed(fWS.at(x), 1.1, H(a), H(b) - 0.95, OFF))
    }
    fWS.slab(roof, fWS.at(X0), fWS.at(XM), H(8.5), H(8.9), 0.15)
    fWS.slab(trim, fWS.at(X0) + 0.3, fWS.at(XM) - 0.3, H(16.6), H(17.0), 0.12)
    box(brick, -18.6, -17.4, -13.4, -12.2, zR - 2, H(27.6), 'xXyYt')
  }

  // ===== North-west annex =====================================================
  {
    const zLo = H(5.5), zHi = H(9.0)
    box(brick, X0, XM, YC1, Y1, G, zLo, 'xY')
    poly(roof, [[X0, YC1, zLo], [X0, Y1, zLo], [XM, Y1, zHi], [XM, YC1, zHi]], [-1, 0, 2])
    // The north side's stepped parapet over the lean-to.
    const fA = face('N', Y1)
    const xs = [X0, -20.0, -17.6, XM - 0.0]
    for (let i = 0; i < xs.length - 1; i++) {
      const top = zLo + ((zHi - zLo) * (xs[i + 1] - X0)) / (XM - X0) + 0.5
      fA.solid(brick, fA.at(xs[i + 1]), fA.at(xs[i]), zLo, top, -0.45, 0)
    }
    for (const x of [-20.6, -17.8]) fA.quad(win, fA.at(x) - 0.5, fA.at(x) + 0.5, H(1.2), H(3.6))
    const fAW = face('W', X0)
    for (const y of [11.5, 15.0]) fAW.quad(win, fAW.at(y) - 0.45, fAW.at(y) + 0.45, H(1.2), H(3.4))
  }

  // ===== The round stair tower at the long block's north-west corner ==========
  {
    const cx = XM + 0.3, cy = Y1 + 0.2, r = 1.35, n = detail ? 16 : 12, top = H(30.4)
    const ring = (z: number, rr = r) => ngon(cx, cy, rr, n).map(([x, y]): V3 => [x, y, z])
    brick.loft([ring(0), ring(top)])
    roof.loft([ring(top, r + 0.15), ring(top + 0.35, r + 0.15)])
    poly(roof, ring(top + 0.35, r + 0.15), [0, 0, 1])
    poly(roof, ring(top, r + 0.15), [0, 0, -1])
    if (detail) {
      // Slit windows up the stair, on the free (north-west) side.
      for (const a of [Math.PI * 0.62, Math.PI * 0.88]) {
        const nx = Math.cos(a), ny = Math.sin(a)
        for (let h = 11; h < 29; h += 2.85) {
          const p = (t: number, z: number): V3 => [cx + nx * (r + 0.02) - ny * t, cy + ny * (r + 0.02) + nx * t, H(z)]
          poly(win, [p(-0.2, h), p(0.2, h), p(0.2, h + 1.2), p(-0.2, h + 1.2)], [nx, ny, 0])
        }
      }
    }
  }

  return { brick, trim, roof, bronze, win, green }
}

// ===== Materials ==============================================================
/** Floodlit from below: strongest at the foot, fading up the walls; tops barely lit. */
const lit = (share: number) => (p: V3, n: V3) => (n[2] > 0.6 ? 0.08 : Math.max(0.25, share * (1 - Math.max(0, p[2] - LIFT) / 50)))
if (import.meta.main) {
  for (const detail of [false, true]) {
    const m = build(detail)
    const parts = [
      { part: m.brick, material: { ...finish('kaispeicher-brick', 0xa35a45), floodlight: lit(0.9) } as MaterialSpec },
      { part: m.trim, material: { ...finish('kaispeicher-sandstone', 0xe2d6c2), floodlight: lit(0.9) } as MaterialSpec },
      { part: m.roof, material: { ...finish('kaispeicher-slate', 0x80868b) } },
      { part: m.bronze, material: { ...finish('kaispeicher-bronze', 0x8c7a62) } },
      { part: m.win, material: { ...PALETTE.window } },
      { part: m.green, material: { ...windowVariant(2, 0x4f7a68) } },
    ]
    const name = detail ? 'hamburg-kaispeicher-b.detail' : 'hamburg-kaispeicher-b'
    const glb = writeGlb('hamburg-kaispeicher-b', parts)
    await Bun.write(new URL(`../models/${name}.glb`, import.meta.url), glb)
    console.log(`${name} ${parts.reduce((k, p) => k + p.part.triangles, 0)} triangles, ${(glb.length / 1024).toFixed(0)} KB`)
  }
}
