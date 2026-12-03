/**
 * Edifício Copan (Oscar Niemeyer, engineer Joaquim Cardozo; built
 * 1957–1966), Avenida Ipiranga 200, República, São Paulo: original
 * procedural geometry, CC0-1.0, no textures.
 *   bun generators/sao-paulo-copan.ts
 *
 * Map frame: x east, y north, z up, metres; origin on the lowest ground
 * under the footprint. Anchor = OSM way/8100248's Nominatim centre,
 * lng -46.6445331, lat -23.5465943. Bearing 0: the plan is the OSM ring
 * itself, turned into metres about the anchor.
 *
 * Identity, in order: the S-shaped wave of the slab in plan; the north
 * front's continuous horizontal concrete brise-soleil, which makes the
 * whole wave read as fine horizontal banding; the two service-floor bands
 * across it, where the louvres stop and a darker strip shows; the flat roof
 * line; the blank, pale end walls; the glazed shop floors of the galeria
 * along the street. Secondary: the fins tying the blades into an egg-crate;
 * the east end wall's punched windows; the penthouse storey and plant
 * rooms along the roof; the parapet; the open spiral stair cages at the back.
 *
 * Evidence
 *  - Plan: OSM way/8100248 (building=apartments, height 118.44, levels
 *    37), every node, simplified to 0.2 m (0.12 m in the detail model). The round lobes on the south
 *    side are in the OSM ring and are kept: they are the stair and lift
 *    towers against the back of the slab (estimated: no licensed photo of
 *    the back was found). The low commercial block behind (way/421215413,
 *    19.7 m) is a separate OSM building and is left to the map.
 *  - Height: 115 m to the roof (pt.wikipedia "Edifício Copan", infobox
 *    "telhado"); OSM 118.44. The map's Mapterhorn terrain here is z12 only
 *    (z13–z15 return 404, about 30 m a pixel) and falls about 18 m from
 *    the east end (Av. Ipiranga) to the west end. y = 0 is the lowest
 *    ground (the west end); the roof is drawn 124 m above it: OSM's 118.4
 *    above the ground at the centroid, which the terrain puts 5.4 m above
 *    the west end (estimated). The east end sinks into the slope.
 *  - The brise-soleil: c2, c8, c11 and c43 show one concrete blade a
 *    storey, tied by vertical fins about 3.6 m apart (o6, from the
 *    Edifício Itália, shows the egg-crate square on). Drawn as a blade a
 *    storey (2.95 m: 115 m over 38 storeys less the galeria), 1.2 m deep,
 *    with the fins at 3.6 m in the detail model (o3 shows the egg-crate
 *    from the roof). The low model groups them (rework 3, the detail bar):
 *    a 1.5 m blade every second storey and no fins, so the front reads as
 *    bold banding without per-floor pinstripes. The window wall behind is a
 *    warm grey window variant: in every photo it reads in the blades'
 *    shade, not as glass.
 *  - The service bands: c2 and c8 show two breaks in the louvres, about
 *    a sixth and two fifths of the way down from the roof (measured from
 *    the photos, perspective allowed for: about 102 m and 72 m here). r1
 *    and c43 show them dark and glazed, o4 an open row of square bays:
 *    drawn as dark glazed strips under a sill (the low model keeps its
 *    blades clear of them so they read), with a pier under each fin line
 *    in the detail model.
 *  - The base: c3, c11, c12 and c24 show the shop floors of the galeria,
 *    glazed, two storeys under the louvres, and the thick curving canopy
 *    over them with a parapet on its edge (c11, c12). Drawn as window
 *    panels following the map's ground along every wall, the canopy as a
 *    slab 1.5 m thick projecting 4 m along the north front, stepping with
 *    the street, the louvres starting over it.
 *  - The round lobes on the back are the open spiral escape stairs (c9:
 *    a cage of slender posts round a spiral stair, a landing each storey).
 *    Drawn as dark drums banded by proud concrete landings (every storey
 *    in the detail model with eight slender posts round each cage; every
 *    third storey and bolder in the low one), standing 2.4 m over the roof
 *    as stair heads.
 *  - The roof: r1, c43 (from the Edifício Itália) and k1 show a thick
 *    parapet round the edge, a long penthouse storey along the slab's
 *    middle, set back from both fronts, and plant rooms on it, the biggest
 *    with a water tank and a mast with dishes at the east end (o3). Drawn
 *    as a 1.8 m parapet, a 3.6 m penthouse 8.5 m wide with a window strip,
 *    and three rooms (sizes estimated from r1 and c43); the mast and two
 *    dishes as bold masses in the detail model only.
 *  - The east end wall (r1, c43): pale and blank but for small punched
 *    windows, two pairs a storey. Drawn in the detail model only (about
 *    1.2 m each, too small for the low one). The west end is unphotographed
 *    and left blank.
 *  - Colour: the louvres' grey-beige concrete (c1, c2, c3, r1), pulled to the
 *    palette's lightness, #cdbfa2; the end walls and the rest are paler
 *    (r1: painted near white), #e2ddd2.
 *  - Photos (EVIDENCE):
 *    - c1 Dornicke (Lucas B. Salles), "Edifício Copan, SP.jpg", public
 *      domain. https://commons.wikimedia.org/wiki/File:Edif%C3%ADcio_Copan,_SP.jpg
 *    - c2 Francisco Anzola, "Copan Building (233116673).jpeg", CC BY 3.0.
 *      https://commons.wikimedia.org/wiki/File:Copan_Building_(233116673).jpeg
 *    - c3 Pablo Trincado, "Edifício Copan - frente.jpg", CC BY 2.0.
 *      https://commons.wikimedia.org/wiki/File:Edif%C3%ADcio_Copan_-_frente.jpg
 *    - c8 Mark Hillary, "Copan 2.jpg", CC BY 2.0.
 *      https://commons.wikimedia.org/wiki/File:Copan_2.jpg
 *    - c9 Odair Faléco, "Edifício Copan, São Paulo, Brazil (Unsplash).jpg",
 *      CC0. https://commons.wikimedia.org/wiki/File:Edif%C3%ADcio_Copan,_S%C3%A3o_Paulo,_Brazil_(Unsplash).jpg
 *    - c11 Rodrigo Soldon, "Edifício Copan (3407213185).jpg", CC BY 2.0.
 *      https://commons.wikimedia.org/wiki/File:Edif%C3%ADcio_Copan_(3407213185).jpg
 *    - c12 Rodrigo Soldon, "Edifício Copan (3408006176).jpg", CC BY 2.0.
 *      https://commons.wikimedia.org/wiki/File:Edif%C3%ADcio_Copan_(3408006176).jpg
 *    - c43 Francisco Anzola, "COPAN Building (2480986863).jpg", CC BY 2.0.
 *      https://commons.wikimedia.org/wiki/File:COPAN_Building_(2480986863).jpg
 *    - o6 Andre Deak, "São Paulo - Terraço Itália", CC0 (Flickr).
 *      https://www.flickr.com/photos/30578078@N00/1815935883
 *    - c24 CORRETOR-CARVALHO, "Edifício Copan - panoramio.jpg", CC BY-SA 3.0.
 *      https://commons.wikimedia.org/wiki/File:Edif%C3%ADcio_Copan_-_panoramio.jpg
 *    - r1 Rodrigo Soldon, "Edifício Copan (3407108759).jpg", CC BY 2.0.
 *      https://commons.wikimedia.org/wiki/File:Edif%C3%ADcio_Copan_(3407108759).jpg
 *    - k1 Kleber Narvaes, "COPAN 1.jpg", CC BY-SA 4.0.
 *      https://commons.wikimedia.org/wiki/File:COPAN_1.jpg
 *    - o3 Andre Deak, "São Paulo - Copan", CC0 (Flickr).
 *      https://www.flickr.com/photos/30578078@N00/1816056977
 *    - o4 Ndecam, "Edificio Copan", CC BY 2.0 (Flickr).
 *      https://www.flickr.com/photos/37035967@N07/7372595290
 *  No look-only sources. No commercial imagery. No lidar here.
 *
 * Levels of detail (the detail bar): the low model (about 4,100
 * triangles) has the wave, a bold blade every second storey, the dark
 * service bands, the galeria and its canopy, the parapet, the penthouse
 * and plant rooms, the stair drums and the back's windows grouped three
 * storeys a panel. The detail model (models/sao-paulo-copan.detail.glb,
 * from zoom 16, about 19,800 triangles) adds a blade a storey with its
 * underside, every fin, the service bands' piers, a landing a storey and
 * posts on the stair cages, a window strip a storey on the back, the east
 * end's punched windows, louvred plant rooms and the roof mast.
 *
 * Invented or simplified: the back (south) front, unphotographed, is
 * plain concrete with window strips (a storey each in the detail model,
 * grouped three storeys in the low one); the galeria's pilotis, the thin
 * roof antennas, the parapet's railing and the stair cages' spiral flights
 * are left out. Doubts: the back; the plant rooms'
 * sizes; the roof height over the sloping site (the terrain is coarse);
 * the service bands' exact floors.
 */
import { Part, type MaterialSpec, writeGlb } from './mesh'
import { PALETTE, finish, windowVariant } from './palette'
import { type XY, ccw, capPoly, circle, ledge, offset, prism, wall } from './atl-flatiron-building'

const ID = 'sao-paulo-copan'
const NAME = 'Edifício Copan'
const ANCHOR = { lng: -46.6445331, lat: -23.5465943 }

/** OSM way/8100248 in metres about the anchor, as OSM orders it (clockwise). */
const OSM: XY[] = [
  [-53.00, -32.82], [-50.77, -26.96], [-48.21, -20.22], [-43.18, -6.98], [-42.63, -5.66], [-41.07, -1.89],
  [-40.26, -0.63], [-39.39, 0.60], [-38.48, 1.78], [-37.52, 2.93], [-36.51, 4.05], [-35.46, 5.11], [-34.36,
  6.12], [-33.78, 6.62], [-33.22, 7.10], [-32.04, 8.01], [-30.82, 8.89], [-29.56, 9.72], [-28.28, 10.48],
  [-26.96, 11.20], [-25.61, 11.85], [-24.24, 12.45], [-22.85, 12.99], [-21.42, 13.47], [-19.98, 13.89],
  [-18.53, 14.26], [-17.06, 14.56], [-15.58, 14.79], [-14.09, 14.97], [-12.60, 15.08], [-11.10, 15.13],
  [-9.60, 15.12], [-8.06, 15.04], [13.24, 11.81], [13.98, 11.72], [14.73, 11.65], [15.47, 11.61], [16.22,
  11.58], [16.97, 11.58], [17.72, 11.60], [18.47, 11.64], [19.22, 11.71], [19.96, 11.79], [20.71, 11.89],
  [21.44, 12.03], [22.18, 12.17], [22.90, 12.35], [23.62, 12.54], [24.35, 12.76], [25.06, 12.99], [25.77,
  13.24], [26.46, 13.52], [27.15, 13.82], [27.83, 14.13], [28.50, 14.47], [29.16, 14.82], [29.81, 15.19],
  [30.44, 15.59], [31.07, 16.00], [31.69, 16.43], [32.29, 16.87], [32.88, 17.33], [33.86, 18.18], [49.18,
  34.28], [53.24, 38.56], [66.58, 26.45], [63.19, 22.84], [63.56, 21.91], [64.27, 21.96], [64.98, 21.74],
  [65.55, 21.29], [65.91, 20.65], [66.01, 19.92], [65.82, 19.20], [65.38, 18.61], [64.76, 18.23], [64.04,
  18.10], [63.31, 18.25], [62.70, 18.66], [62.28, 19.26], [62.13, 19.97], [61.99, 20.37], [61.02, 20.55],
  [47.33, 5.99], [46.27, 4.95], [45.17, 3.96], [44.04, 3.01], [42.87, 2.09], [41.68, 1.22], [40.45, 0.39],
  [39.20, -0.40], [37.91, -1.14], [36.61, -1.83], [35.28, -2.49], [33.92, -3.10], [32.55, -3.65], [31.16,
  -4.16], [29.75, -4.62], [28.33, -5.03], [26.89, -5.39], [25.44, -5.70], [23.98, -5.96], [22.51, -6.17],
  [21.04, -6.32], [19.56, -6.43], [18.08, -6.48], [16.60, -6.48], [15.87, -6.43], [15.27, -6.48], [15.36,
  -9.30], [15.50, -9.69], [20.63, -10.25], [21.36, -10.36], [22.00, -10.71], [22.53, -11.23], [22.91, -11.86],
  [23.11, -12.57], [23.12, -13.31], [22.94, -14.02], [22.58, -14.65], [22.07, -15.17], [21.44, -15.52],
  [20.74, -15.70], [20.01, -15.69], [5.79, -12.00], [5.14, -11.66], [4.70, -11.08], [4.52, -10.36], [4.64,
  -9.64], [5.03, -9.02], [5.63, -8.62], [6.35, -8.50], [7.02, -8.59], [9.97, -8.85], [10.31, -8.63], [10.67,
  -6.11], [10.47, -5.74], [-9.28, -2.72], [-10.01, -2.65], [-10.75, -2.62], [-11.49, -2.62], [-12.23, -2.64],
  [-12.97, -2.71], [-13.71, -2.81], [-14.43, -2.93], [-15.15, -3.10], [-15.87, -3.28], [-16.57, -3.50],
  [-17.27, -3.76], [-17.95, -4.05], [-18.62, -4.37], [-19.28, -4.71], [-19.92, -5.08], [-20.54, -5.48],
  [-21.14, -5.91], [-21.73, -6.37], [-22.29, -6.85], [-22.83, -7.35], [-23.35, -7.88], [-23.84, -8.43],
  [-24.31, -9.01], [-24.75, -9.61], [-25.04, -10.03], [-23.53, -10.73], [-23.11, -10.57], [-22.49, -10.18],
  [-21.77, -10.06], [-21.04, -10.19], [-20.42, -10.59], [-19.98, -11.18], [-19.78, -11.87], [-19.86, -12.60],
  [-20.19, -13.24], [-20.74, -13.72], [-21.43, -13.96], [-22.17, -13.95], [-22.84, -13.66], [-23.37, -13.15],
  [-23.87, -12.94], [-26.64, -13.11], [-33.86, -32.89], [-31.87, -33.66], [-31.73, -33.45], [-31.18, -32.95],
  [-30.51, -32.70], [-29.81, -32.72], [-29.19, -33.03], [-28.73, -33.56], [-28.51, -34.25], [-28.55, -34.99],
  [-28.87, -35.66], [-29.40, -36.17], [-30.06, -36.46], [-30.76, -36.45], [-31.40, -36.17], [-31.87, -35.65],
  [-35.24, -36.35], [-36.12, -39.06], [-49.12, -34.26],
]
/** OSM nodes 0–64: the north front, west to east. */
const NORTH_END = 64

/** The middles of the slab's blank west and east end walls. */
const ENDS: XY[] = [[-44.5, -36], [60, 32.5]]

const H = 124 // roof, above the west end's ground

/**
 * Mapterhorn z12 under the site, metres above its lowest point (the
 * `terrain.ts grid` table, 10 m steps from -70 to 70; rows run north to
 * south), less the 5 m the west end stands above that point.
 */
const TERRAIN = [
  [1.6, 1.7, 1.9, 2.2, 2.8, 3.6, 4.7, 6.3, 8.0, 10.8, 13.6, 16.5, 19.2, 21.7, 23.4],
  [1.0, 1.1, 1.5, 2.1, 3.1, 4.2, 5.5, 7.2, 9.1, 11.6, 14.2, 17.3, 20.1, 22.8, 24.9],
  [0.3, 0.6, 1.2, 2.0, 3.5, 5.0, 6.4, 8.2, 10.2, 12.4, 14.8, 17.9, 20.9, 23.8, 26.1],
  [0.0, 0.3, 1.2, 2.4, 4.4, 6.2, 7.8, 9.4, 11.1, 12.9, 15.0, 17.8, 20.7, 24.0, 26.5],
  [0.0, 0.4, 1.5, 3.0, 5.3, 7.2, 8.9, 10.3, 11.6, 13.1, 14.9, 17.4, 20.3, 23.6, 26.3],
  [0.4, 0.9, 2.3, 3.8, 6.1, 8.0, 9.5, 10.6, 11.6, 12.8, 14.3, 16.6, 19.3, 22.5, 25.2],
  [1.3, 1.9, 3.2, 4.7, 6.8, 8.6, 9.8, 10.6, 11.2, 12.1, 13.3, 15.4, 18.0, 21.0, 23.7],
  [2.5, 3.0, 4.2, 5.5, 7.5, 9.0, 9.9, 10.3, 10.6, 11.2, 12.1, 14.1, 16.5, 19.3, 22.0],
  [3.2, 3.7, 4.8, 6.0, 7.7, 9.0, 9.7, 10.0, 10.1, 10.5, 11.2, 12.8, 14.9, 17.5, 19.8],
  [4.0, 4.2, 5.2, 6.4, 7.8, 8.8, 9.5, 9.6, 9.6, 9.9, 10.3, 11.7, 13.4, 15.6, 17.6],
  [4.6, 4.5, 5.2, 6.1, 7.5, 8.6, 9.4, 9.6, 9.6, 9.7, 10.0, 11.0, 12.3, 14.0, 15.7],
  [5.2, 4.8, 5.2, 5.9, 7.4, 8.5, 9.4, 9.7, 9.8, 9.8, 9.9, 10.7, 11.7, 12.9, 14.1],
  [5.9, 5.1, 5.4, 5.9, 7.4, 8.5, 9.4, 9.8, 10.0, 10.1, 10.2, 10.8, 11.4, 12.2, 13.0],
  [6.9, 6.2, 6.3, 6.7, 7.8, 8.6, 9.2, 9.6, 9.9, 10.0, 10.2, 10.7, 11.1, 11.6, 12.2],
  [8.2, 7.6, 7.6, 7.7, 8.3, 8.8, 9.1, 9.3, 9.6, 9.9, 10.2, 10.5, 10.8, 11.1, 11.5],
]
const WEST_GROUND = 5.0

/**
 * The map's ground from a `terrain.ts grid` table (rows north to south,
 * columns west to east, `step` metres apart from -half to half, in the
 * model's frame), less `base`, the ground at y = 0. Bilinear.
 */
export function gridGround(table: number[][], half: number, step: number, base: number) {
  const n = table.length - 1
  return (p: XY) => {
    const fx = Math.min(n - 1e-3, Math.max(0, (p[0] + half) / step)), fr = Math.min(n - 1e-3, Math.max(0, (half - p[1]) / step))
    const i = Math.floor(fx), j = Math.floor(fr), u = fx - i, v = fr - j, t = table
    const z = (t[j][i] * (1 - u) + t[j][i + 1] * u) * (1 - v) + (t[j + 1][i] * (1 - u) + t[j + 1][i + 1] * u) * v
    return Math.max(0, z - base)
  }
}
const ground = gridGround(TERRAIN, 70, 10, WEST_GROUND)

/** Douglas–Peucker on an open polyline. */
export function simplify(pts: XY[], tol: number): XY[] {
  if (pts.length < 3) return pts
  const [a, b] = [pts[0], pts[pts.length - 1]]
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
  let worst = 0, k = 0
  for (let i = 1; i < pts.length - 1; i++) {
    const d = Math.abs((b[0] - a[0]) * (a[1] - pts[i][1]) - (a[0] - pts[i][0]) * (b[1] - a[1])) / L
    if (d > worst) { worst = d; k = i }
  }
  if (worst <= tol) return [a, b]
  return [...simplify(pts.slice(0, k + 1), tol).slice(0, -1), ...simplify(pts.slice(k), tol)]
}

/** A wall quad from a to b (outside to the right of a→b), its foot and head at the given heights at each end. */
function wallQuad(p: Part, a: XY, b: XY, za0: number, zb0: number, za1: number, zb1: number, out = 0) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n: XY = [(b[1] - a[1]) / L, -(b[0] - a[0]) / L]
  const A: XY = [a[0] + n[0] * out, a[1] + n[1] * out], B: XY = [b[0] + n[0] * out, b[1] + n[1] * out]
  p.quad([A[0], A[1], za0], [B[0], B[1], zb0], [B[0], B[1], zb1], [A[0], A[1], za1])
}

/** A mitred offset of an open polyline, to the right of its direction. */
function offsetLine(pts: XY[], d: number): XY[] {
  return pts.map((q, i) => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)]
    const e1 = i > 0 ? unit([q[0] - a[0], q[1] - a[1]]) : unit([b[0] - q[0], b[1] - q[1]])
    const e2 = i < pts.length - 1 ? unit([b[0] - q[0], b[1] - q[1]]) : e1
    const n1: XY = [e1[1], -e1[0]], n2: XY = [e2[1], -e2[0]], m = unit([n1[0] + n2[0], n1[1] + n2[1]])
    const k = d / Math.max(0.4, m[0] * n1[0] + m[1] * n1[1])
    return [q[0] + m[0] * k, q[1] + m[1] * k] as XY
  })
}
const unit = (v: XY): XY => {
  const l = Math.hypot(v[0], v[1]) || 1
  return [v[0] / l, v[1] / l]
}

/** Points every `step` metres along an open polyline (its ends kept). */
export function resampleLine(pts: XY[], step: number): XY[] {
  const out: XY[] = [pts[0]]
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / step))
    for (let k = 1; k <= n; k++) out.push([a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n])
  }
  return out
}

/** Points `s` metres apart along an open polyline, with the tangent there. */
function stations(line: XY[], every: number, start: number) {
  const out: { p: XY; t: XY }[] = []
  let acc = 0, next = start
  for (let i = 0; i < line.length - 1; i++) {
    const a = line[i], b = line[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    while (next <= acc + L) {
      const f = (next - acc) / L
      out.push({ p: [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f], t: unit([b[0] - a[0], b[1] - a[1]]) })
      next += every
    }
    acc += L
  }
  return out
}

/**
 * A proud horizontal blade along an open polyline (outside to its right):
 * the outer face, the top, the underside (`under`) and the two end faces.
 * Where the ground comes within `clear` of the blade's foot, that stretch
 * is left out.
 */
function rib(p: Part, line: XY[], z0: number, z1: number, d: number, clear: number, under = false) {
  const o = offsetLine(line, d)
  let start = -1
  const flush = (i0: number, i1: number) => {
    if (i1 <= i0) return
    for (let i = i0; i < i1; i++) {
      p.quad([o[i][0], o[i][1], z0], [o[i + 1][0], o[i + 1][1], z0], [o[i + 1][0], o[i + 1][1], z1], [o[i][0], o[i][1], z1])
      p.quad([line[i][0], line[i][1], z1], [o[i][0], o[i][1], z1], [o[i + 1][0], o[i + 1][1], z1], [line[i + 1][0], line[i + 1][1], z1])
      if (under) p.quad([line[i][0], line[i][1], z0], [line[i + 1][0], line[i + 1][1], z0], [o[i + 1][0], o[i + 1][1], z0], [o[i][0], o[i][1], z0])
    }
    const ends: [XY, XY][] = [[line[i0], o[i0]], [o[i1], line[i1]]]
    for (const [a, b] of ends) p.quad([a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1])
  }
  for (let i = 0; i < line.length; i++) {
    const ok = ground(line[i]) + clear <= z0
    if (ok && start < 0) start = i
    if ((!ok || i === line.length - 1) && start >= 0) {
      flush(start, ok ? i : i - 1)
      start = -1
    }
  }
}

/** A vertical fin standing out of the wall at p (wall tangent t, outside to its right), `d` deep and `w` thick. */
function fin(p: Part, at: XY, t: XY, d: number, w: number, z0: number, z1: number) {
  const n: XY = [t[1], -t[0]], h = w / 2
  const A: XY = [at[0] - t[0] * h, at[1] - t[1] * h], B: XY = [at[0] + t[0] * h, at[1] + t[1] * h]
  const C: XY = [B[0] + n[0] * d, B[1] + n[1] * d], D: XY = [A[0] + n[0] * d, A[1] + n[1] * d]
  wallQuad(p, B, C, z0, z0, z1, z1) // the side faces and the edge
  wallQuad(p, C, D, z0, z0, z1, z1)
  wallQuad(p, D, A, z0, z0, z1, z1)
}

/** The round stair and lift lobes on the back, read off the OSM ring: centre and radius. */
const LOBES: { c: XY; r: number }[] = [
  { c: [64.0, 19.95], r: 1.95 },
  { c: [20.6, -12.95], r: 2.7 },
  { c: [6.1, -10.35], r: 1.9 },
  { c: [-21.8, -12.0], r: 1.95 },
  { c: [-30.2, -34.6], r: 1.9 },
]

/**
 * The two levels. The low model groups the louvres two storeys a blade
 * (bolder, so they read at map distance without shimmer) and leaves out the
 * fins; the detail model has a blade a storey and every fin.
 */
type Sizes = { detail: boolean; tol: number; step: number; bladeEvery: number; blade: number; finEvery: number; drumEvery: number; backGroup: number }
const LOW: Sizes = { detail: false, tol: 0.2, step: 0, bladeEvery: 2, blade: 1.5, finEvery: 0, drumEvery: 3, backGroup: 3 }
const DETAIL: Sizes = { detail: true, tol: 0.12, step: 3.5, bladeEvery: 1, blade: 0.35, finEvery: 3.6, drumEvery: 1, backGroup: 1 }

/** The two service floors across the louvres (c2, c8, r1), bottom and top. */
const BANDS: [number, number][] = [[71, 74.5], [101, 104.5]]

export const FLOOR = 2.95 // storey height, roof to galeria (115 m over 38 storeys less the galeria, pt.wikipedia)

function build(s: Sizes) {
  const concrete = new Part(), win = new Part(), shade = new Part(), roof = new Part(), glass = new Part(), brise = new Part()

  const northRaw = simplify(OSM.slice(0, NORTH_END + 1), s.tol).reverse() // east to west: outside on the right
  const north = s.step ? resampleLine(northRaw, s.step) : northRaw
  const rest = simplify([...OSM.slice(NORTH_END), OSM[0]], s.detail ? 0.12 : 0.35).reverse() // the east end, the back, the west end
  const ring = ccw([...north, ...rest.slice(1, -1)])

  // --- Walls. The north front is the dark window wall behind the louvres
  // above the galeria; the round stair lobes are open cages (dark, banded
  // by their landings); everything else is concrete.
  const BASE = 7 // the galeria's two shop floors, to the canopy
  const isNorth = (a: XY, b: XY) => north.some((q, i) => i < north.length - 1 && q === a && north[i + 1] === b)
  const lobeOf = (a: XY, b: XY) => {
    const m: XY = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
    return LOBES.findIndex((l) => Math.hypot(m[0] - l.c[0], m[1] - l.c[1]) < l.r + 0.45)
  }
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length]
    const ga = ground(a), gb = ground(b)
    if (isNorth(a, b)) {
      wallQuad(concrete, a, b, 0, 0, ga + BASE, gb + BASE)
      wallQuad(shade, a, b, ga + BASE, gb + BASE, H, H)
      // the service floors' dark glazed strips, just proud of the louvres' wall
      for (const [z0, z1] of BANDS) if (Math.max(ga, gb) + BASE < z0) wallQuad(win, a, b, z0 + 0.3, z0 + 0.3, z1 - 0.2, z1 - 0.2, 0.05)
    } else if (lobeOf(a, b) >= 0) {
      wallQuad(concrete, a, b, 0, 0, ga + 3, gb + 3)
      wallQuad(win, a, b, ga + 3, gb + 3, H + 2.4, H + 2.4)
    } else {
      wallQuad(concrete, a, b, 0, 0, H, H)
    }
    // the galeria's glazed shop floors, round the whole building except the blank ends
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    const mid: XY = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
    if (L > 1.2 && lobeOf(a, b) < 0 && !ENDS.some((e) => Math.hypot(mid[0] - e[0], mid[1] - e[1]) < 9))
      wallQuad(win, a, b, ga + 0.6, gb + 0.6, ga + BASE - 1.4, gb + BASE - 1.4, 0.06)
  }
  capPoly(roof, ring, H, true)

  // --- The stair lobes: their landings as proud concrete rings, and a cap over the top.
  for (const l of LOBES) {
    const n = s.detail ? 12 : 8
    const g = ground(l.c)
    const c1 = circle(l.c, l.r + (s.detail ? 0.25 : 0.35), n)
    for (let z = H + 2.4; z > g + 4; z -= FLOOR * s.drumEvery) {
      const t = z, b = z - (s.detail ? 0.45 : 0.7)
      for (let k = 0; k < n; k++) {
        const j = (k + 1) % n
        concrete.quad([c1[k][0], c1[k][1], b], [c1[j][0], c1[j][1], b], [c1[j][0], c1[j][1], t], [c1[k][0], c1[k][1], t])
      }
    }
    capPoly(roof, ccw(c1), H + 2.4, true)
    // the stair cage's slender posts (c9), in the detail model only
    if (s.detail) {
      for (let k = 0; k < 8; k++) {
        const a = (k / 8) * Math.PI * 2, q: XY = [l.c[0] + Math.cos(a) * (l.r + 0.12), l.c[1] + Math.sin(a) * (l.r + 0.12)]
        fin(concrete, q, [-Math.sin(a), Math.cos(a)], 0.2, 0.2, g + 3, H + 2.4)
      }
    }
  }

  // --- The louvres: one proud concrete blade a storey along the north
  // front, broken by the two service floors (darker bands), with the
  // vertical fins that tie them, every 3.6 m (the detail model only; the
  // low model has a thicker blade every second storey and no fins).
  const RH = s.blade, OUT = 1.2
  const gap = s.detail ? 0.2 : 1.6 // the low model keeps its thick blades clear of the bands, so the dark strips show
  const bands = BANDS
  const inBand = (z: number) => bands.some(([a, b]) => z > a - gap && z < b + gap + RH)
  for (let k = 0, z = H - 0.2; z > BASE + 1; k++, z -= FLOOR) {
    if (inBand(z)) continue
    // the low model's blade stands for two storeys' blades: every second one, thicker
    if (k % s.bladeEvery) continue
    rib(brise, north, z - RH, z, OUT, BASE + 0.5, s.detail)
  }
  for (const [a, b] of bands) rib(brise, north, b, b + 0.6, 0.3, BASE, s.detail) // the service floors' sills
  const runs: [number, number][] = [[BASE, 71], [74.5, 101], [104.5, H - 0.2]]
  if (s.finEvery) {
    for (const { p, t } of stations(north, s.finEvery, s.finEvery / 2)) {
      for (const [a, b] of runs) {
        const z0 = Math.max(a, ground(p) + BASE + 0.5)
        if (b - z0 > 2) fin(brise, p, t, OUT, 0.18, z0, b)
      }
      // the service floors' piers, one under each fin line (o4: an open band of square bays)
      for (const [a, b] of bands) if (ground(p) + BASE + 0.5 < a) fin(brise, p, t, 0.3, 0.45, a, b)
    }
  }

  // --- The galeria's canopy: a thick, curving slab over the shop floors
  // along the north front, stepping with the street, a parapet on its edge.
  {
    const cl = resampleLine(northRaw, 3)
    const o = offsetLine(cl, 4.0)
    for (let i = 0; i < cl.length - 1; i++) {
      const g = Math.max(ground(cl[i]), ground(cl[i + 1])) + BASE
      const z0 = g - 1.5, z1 = g
      const A = cl[i], B = cl[i + 1], C = o[i + 1], D = o[i]
      concrete.quad([D[0], D[1], z0], [C[0], C[1], z0], [C[0], C[1], z1 + 1.0], [D[0], D[1], z1 + 1.0]) // the edge and its parapet
      roof.quad([A[0], A[1], z1], [D[0], D[1], z1], [C[0], C[1], z1], [B[0], B[1], z1])
      concrete.quad([A[0], A[1], z0], [B[0], B[1], z0], [C[0], C[1], z0], [D[0], D[1], z0])
      if (s.detail) {
        // the parapet's inner face
        concrete.quad([C[0], C[1], z1], [D[0], D[1], z1], [D[0], D[1], z1 + 1.0], [C[0], C[1], z1 + 1.0])
      }
      // where the street steps, a riser between this slab and the next
      if (i < cl.length - 2) {
        const gn = Math.max(ground(cl[i + 1]), ground(cl[i + 2])) + BASE
        if (Math.abs(gn - g) > 0.05) {
          const lo = Math.min(g, gn) - 1.5, hi = Math.max(g, gn) + 1.0
          const [P, Q] = gn > g ? [C, B] : [B, C]
          wallQuad(concrete, P, Q, lo, lo, hi, hi)
        }
      }
    }
    const e0 = [cl[0], o[0]] as [XY, XY], e1 = [o[cl.length - 1], cl[cl.length - 1]] as [XY, XY]
    for (const [P, Q] of [e0, e1]) {
      const g = ground(P) + BASE
      wallQuad(concrete, P, Q, g - 1.5, g - 1.5, g + 1.0, g + 1.0)
    }
  }

  // --- The back: window bands between the lobes, a storey each in the
  // detail model, three storeys a band in the low one.
  const back = rest.slice(1, -1)
  for (let i = 0; i < back.length - 1; i++) {
    const a = back[i], b = back[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    const mid: XY = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
    if (L < 3 || lobeOf(a, b) >= 0 || ENDS.some((e) => Math.hypot(mid[0] - e[0], mid[1] - e[1]) < 11)) continue // the blank end walls
    const t = unit([b[0] - a[0], b[1] - a[1]]), m = Math.min(1.2, L * 0.15)
    const A: XY = [a[0] + t[0] * m, a[1] + t[1] * m], B: XY = [b[0] - t[0] * m, b[1] - t[1] * m]
    const g = Math.max(ground(a), ground(b)) + BASE + 2
    const step = FLOOR * s.backGroup
    const tall = s.detail ? 1.3 : step * 0.55 // window strips; grouped three storeys a panel in the low model
    for (let z = H - 1.5; z - step >= g; z -= step) wallQuad(win, A, B, z - 0.9 - tall, z - 0.9 - tall, z - 0.9, z - 0.9, 0.06)
  }

  // --- The roof: a parapet round the edge and the plant rooms and water
  // tanks along the slab's middle (p43, from the Edifício Itália).
  {
    const pr = offset(ring, -0.35)
    wall(concrete, ring, H, H + 1.8)
    wall(concrete, [...pr].reverse(), H, H + 1.8)
    ledge(concrete, ring, pr, H + 1.8)
    // The penthouse storey along the slab's middle (r1, c43, k1: a long
    // continuous block set back from both fronts), with the plant rooms and
    // water tanks standing on it, the biggest at the east end.
    const line = resampleLine(northRaw, 4)
    const trim = 2 // points (about 8 m) left off each end, short of the end walls
    const fr = offsetLine(line, -4.5).slice(trim, -trim), bk = offsetLine(line, -13).slice(trim, -trim)
    const PH = 3.6
    prism(concrete, ccw([...fr, ...[...bk].reverse()]), H, H + PH, roof, 0.3)
    {
      // its windows: a strip along the north face
      for (let i = 0; i < fr.length - 1; i++) wallQuad(win, fr[i], fr[i + 1], H + 1.0, H + 1.0, H + 2.6, H + 2.6, 0.05)
    }
    const spine = offsetLine(line, -8.75)
    const rooms: [number, number, number, number][] = [[0.1, 12, 7, 3.2], [0.5, 9, 6, 2.4], [0.88, 14, 8, 4.2]]
    const total = spine.reduce((acc, q, i) => acc + (i ? Math.hypot(q[0] - spine[i - 1][0], q[1] - spine[i - 1][1]) : 0), 0)
    const top = H + PH
    for (const [f, len, wid, hgt] of rooms) {
      const st = stations(spine, 1e9, f * total)[0]
      if (!st) continue
      const { p, t } = st, n: XY = [t[1], -t[0]]
      const P = (u: number, v: number): XY => [p[0] + t[0] * u + n[0] * v, p[1] + t[1] * u + n[1] * v]
      const rect = (u0: number, u1: number, v0: number, v1: number) => ccw([P(u0, v0), P(u1, v0), P(u1, v1), P(u0, v1)])
      prism(concrete, rect(-len / 2, len / 2, -wid / 2, wid / 2), top, top + hgt, roof, 0.3)
      if (f > 0.8) {
        // the east end's water tank over the plant room, and (detail) the mast with its dishes (o3)
        prism(concrete, rect(-len / 2 + 1, -len / 2 + 6, -wid / 2 + 1, wid / 2 - 1), top + hgt, top + hgt + 3, roof, 0.3)
        if (s.detail) {
          const m = P(len / 2 - 2.5, 0)
          prism(concrete, ccw([[m[0] - 0.4, m[1] - 0.4], [m[0] + 0.4, m[1] - 0.4], [m[0] + 0.4, m[1] + 0.4], [m[0] - 0.4, m[1] + 0.4]]), top + hgt, top + hgt + 9, concrete, 0)
          for (const [dz, dir] of [[5, 1], [7, -1]] as const) {
            const c = P(len / 2 - 2.5, dir * 1.0)
            prism(concrete, ccw(circle(c, 0.9, 8)), top + hgt + dz, top + hgt + dz + 0.3, concrete, 0, true)
          }
        }
      }
      if (s.detail) {
        // louvred openings on the long sides
        for (const sd of [-1, 1]) {
          const a = P(-len / 2 + 1.2, sd * wid / 2), b = P(len / 2 - 1.2, sd * wid / 2)
          const [A, B] = sd > 0 ? [b, a] : [a, b]
          wallQuad(glass, A, B, top + 0.8, top + 0.8, top + hgt - 0.8, top + hgt - 0.8, 0.05)
        }
      }
    }
  }

  // --- The east end wall: blank concrete with two columns of small
  // punched windows a storey (r1, c43), in the detail model only (too small
  // for the low one). The west end is unphotographed and left blank.
  if (s.detail) {
    const e = ENDS[1]
    for (let i = 0; i < ring.length; i++) {
      const a = ring[i], b = ring[(i + 1) % ring.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
      const mid: XY = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
      if (L < 10 || Math.hypot(mid[0] - e[0], mid[1] - e[1]) > 4) continue
      const t = unit([b[0] - a[0], b[1] - a[1]]), g = Math.max(ground(a), ground(b)) + BASE + 1
      const P = (u: number): XY => [a[0] + t[0] * u, a[1] + t[1] * u]
      for (let z = H - 3; z - 1.2 > g; z -= FLOOR)
        for (const f of [0.22, 0.3, 0.7, 0.78]) wallQuad(win, P(L * f - 0.6), P(L * f + 0.6), z - 1.2, z - 1.2, z, z, 0.06)
    }
  }

  return [
    { part: concrete, material: finish('copan-concrete', 0xe2ddd2) },
    { part: brise, material: finish('copan-louvre', 0xcdbfa2) },
    { part: win, material: PALETTE.window },
    { part: shade, material: windowVariant(2, 0x968f84) },
    { part: roof, material: PALETTE.roof },
    { part: glass, material: PALETTE.glass },
  ]
}

/** Write one level of detail with its budget. */
export async function writeLod(file: string, name: string, parts: Array<{ part: Part; material: MaterialSpec }>, extras: Record<string, unknown>, maxTris: number, maxBytes: number) {
  const used = parts.filter((p) => p.part.triangles > 0)
  const triangles = used.reduce((t, p) => t + p.part.triangles, 0)
  console.log(used.map((p) => `${p.material.name}: ${p.part.triangles}`).join(', '))
  if (used.length > 6) throw new Error(`${file}: ${used.length} materials`)
  if (triangles > maxTris) throw new Error(`${file}: ${triangles} triangles`)
  const glb = writeGlb(name, used, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; origin at the ground anchor', ...extras })
  if (glb.length > maxBytes) throw new Error(`${file}: ${glb.length} bytes`)
  const out = new URL(`../models/${file}`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}

if (import.meta.main) {
  const extras = { anchor: ANCHOR, bearing: 0 }
  await writeLod(`${ID}.glb`, NAME, build(LOW), extras, 5000, 250_000)
  await writeLod(`${ID}.detail.glb`, NAME, build(DETAIL), extras, 40_000, 1536 * 1024)
}
