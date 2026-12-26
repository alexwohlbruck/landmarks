/**
 * The Cotton Exchange, Wilmington, NC: the joined block of old warehouses, a
 * mill and shops between Nutt Street and North Front Street, made into one
 * shopping complex in 1975-76. Low and detail models, procedural, CC0-1.0.
 *   bun generators/ilm-cotton-exchange.ts
 *
 * Map frame: x east, y north, z up, metres, turned to bearing -5.7 (354.3).
 * Origin -77.94952, 34.23938. y = 0 is the Nutt Street pavement under the west
 * front, the lowest ground (lidar 0.8 m over its box minimum); North Front
 * Street, along the east side, is 5.2 m higher at the south end and 6.0 m at
 * the north. Elevation 0.
 *
 * IDENTITY AND EXTENT. OSM way/683966774 ("The Cotton Exchange") is one outline
 * round all of it. The buildings, from the National Register inventory of the
 * Wilmington Historic District (2003, nos. 966-971 and 1005-1009,
 * https://files.nc.gov/ncdcr/nr/NH2548.pdf), and the lidar roof each one fits:
 *   Nutt Street, south to north
 *     306      c. 1910  two-storey warehouse with long upper windows
 *     308-312  c. 1890  one low row, segmental-arched windows, pilasters
 *     314      c. 1886  Boney & Harper Milling engine house, two storeys
 *     316      c. 1886  Boney & Harper Milling Co., 4 1/2 storeys, pedimented
 *   North Front Street, south to north
 *     307      c. 1930  Sears Roebuck, yellow-brick front, two storeys
 *     311      c. 1913  Samuel Bear & Sons, three storeys
 *     313      c. 1910  Le Gwyn Building I, its ground floor the open way in
 *     315-319  c. 1917  California Laundry, terracotta Beaux Arts front
 *     321      1919-20  Alexander Sprunt & Company, Henry Bonitz
 * They touch, or join across the raised court between the two rows, so they
 * are one model. LEFT OUT: the block over the road on the east side of Front
 * Street, and the free-standing car-park signs.
 *
 * MEASURED: USGS lidar NC_HurFlo_NOAA_14_2020 (flown 2020), 0.5 m grid: every
 * roof, parapet and party wall, the mill's ridge along x, the stair tower
 * (20.9 m), the taller front range of 311, the court's floor (about 5.9 m).
 * Aerial: USGS NAIP (public domain): pale membrane roofs, the mill's tan roof.
 * The lidar walls lie within 0.7 m of the OSM outline and are followed.
 * SCALED from p1 and p2: 306's seven windows, its entrance and door; the
 * arched windows of the south bay of 308-312; the painted board on 307's
 * west wall and the windows under it. From p3 the tower. From p4 (a clear
 * reflection of 321 in the college's windows) its pilasters, two stone
 * bands, parapet, and the single and paired windows of its north side.
 * FROM THE INVENTORY'S TEXT ONLY, no open photo found, so the counts and
 * parts are recorded and the sizes estimated: the fronts of 307, 311, 313
 * and 315-319, 321's five-bay east front with its broken pediment, the west
 * fronts of 314 and 316. Windows the text doesn't give are not drawn: 307's
 * upper wall has only its stone medallions and brick panels.
 * ESTIMATED: three further bays of 308-312 repeated from the south one. The
 * walls round the court are plain; trees hide them from above.
 * LEFT OUT: the board's second line in the low model, shop signs,
 * wreaths, flags, lamps, roof plant under a metre, the court's trees.
 *
 * Photos (evidence):
 *  p1 "Cotton Exchange Exterior.jpg", Edward Orde, CC BY-SA 4.0, Wikimedia
 *     Commons: Nutt Street from the south-west
 *  p2 https://www.flickr.com/photos/curns/4845180314/, Jon Curnow, CC BY 2.0:
 *     from the north-west
 *  p3 https://www.flickr.com/photos/oldrebel/5292097176/, oldrebel, CC BY 2.0:
 *     the tower and board from the south-west
 *  p4 "Cape Fear Community College in Wilmington, NC IMG 4361.JPG", Billy
 *     Hathorn, CC BY-SA 3.0, Wikimedia Commons: 321 reflected, from the north-east
 * The painted board is how the complex is known from the river, so it
 * keeps its lettering: a condensed Western slab face over a plain sans, drawn
 * after p3.
 * Night: windows glow; no night photo was found, so the board stays unlit.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, type Face, prism, capRing, rect, arc, onFace, flatShape, extrudeShape, archShape } from './sea-tacoma-union-station'
import { box, grow, slabRing, panel, quadO, triO } from './nash-tennessee-state-capitol'
import { writeLod, slab, parapet } from './ilm-federal-courthouse'
import { Pen, strokes } from './lettering'

const XW = -32.6, XE = 19.1 // the Nutt Street and Front Street walls
const COURT = 5.9

/** The board's letters, cap height 1, about 0.5 wide: heavy stems, thin joins, slab serifs. */
const W = 0.42
const GLYPH: Record<string, (p: Pen) => void> = {
  C: (p) => { p.moveTo([W, 0.68]).lineTo([W, 0.78]).cubicTo([W, 1.03], [0, 1.03], [0, 0.74], 5).lineTo([0, 0.26]).cubicTo([0, -0.03], [W, -0.03], [W, 0.22], 5).lineTo([W, 0.34]) },
  O: (p) => { p.moveTo([W / 2, 1]).cubicTo([0, 1], [0, 0.9], [0, 0.7], 3).lineTo([0, 0.3]).cubicTo([0, 0.1], [0, 0], [W / 2, 0], 3).cubicTo([W, 0], [W, 0.1], [W, 0.3], 3).lineTo([W, 0.7]).cubicTo([W, 0.9], [W, 1], [W / 2, 1], 3) },
  T: (p) => { p.moveTo([W / 2, 0]).lineTo([W / 2, 1]); p.moveTo([-0.03, 0.72]).lineTo([-0.03, 1]).lineTo([W + 0.03, 1]).lineTo([W + 0.03, 0.72]); p.moveTo([0.06, 0]).lineTo([W - 0.06, 0]) },
  N: (p) => { p.moveTo([0.04, 0]).lineTo([0.04, 1]).lineTo([W - 0.04, 0]).lineTo([W - 0.04, 1]); p.moveTo([-0.08, 0]).lineTo([0.16, 0]); p.moveTo([W - 0.16, 1]).lineTo([W + 0.08, 1]) },
  E: (p) => { p.moveTo([W, 0.74]).lineTo([W, 1]).lineTo([0.08, 1]).lineTo([0.08, 0]).lineTo([W, 0]).lineTo([W, 0.26]); p.moveTo([0.08, 0.5]).lineTo([W - 0.12, 0.5]) },
  X: (p) => { p.moveTo([0.02, 0]).lineTo([W - 0.02, 1]); p.moveTo([0.02, 1]).lineTo([W - 0.02, 0]); for (const v of [0, 1]) for (const u of [0.02, W - 0.02]) p.moveTo([u - 0.1, v]).lineTo([u + 0.1, v]) },
  H: (p) => { for (const u of [0.05, W - 0.05]) { p.moveTo([u, 0]).lineTo([u, 1]); for (const v of [0, 1]) p.moveTo([u - 0.09, v]).lineTo([u + 0.09, v]) } p.moveTo([0.05, 0.5]).lineTo([W - 0.05, 0.5]) },
  A: (p) => { p.moveTo([0.03, 0]).lineTo([W / 2, 1]).lineTo([W - 0.03, 0]); p.moveTo([0.13, 0.32]).lineTo([W - 0.13, 0.32]); for (const u of [0.03, W - 0.03]) p.moveTo([u - 0.1, 0]).lineTo([u + 0.1, 0]) },
  G: (p) => { p.moveTo([W, 0.7]).lineTo([W, 0.78]).cubicTo([W, 1.03], [0, 1.03], [0, 0.74], 5).lineTo([0, 0.26]).cubicTo([0, -0.03], [W, -0.03], [W, 0.22], 5).lineTo([W, 0.44]).lineTo([W * 0.55, 0.44]) },
}

/** A slab standing free above a roof: closed at the back too. */
function wall(p: Part, f: Face, s0: number, s1: number, z0: number, z1: number, d0: number, d1: number) {
  slab(p, f, s0, s1, z0, z1, d0, d1)
  const o = onFace(f, 0, 0, d0)
  panel(p, { o, n: [-f.n[0], -f.n[1]] }, -(s0 + s1) / 2, s1 - s0, z0, z1, 0)
}

/** The board's second line, a plain sans, cap height 1. */
const SANS: Record<string, (p: Pen) => void> = {
  S: (p) => { p.moveTo([0.55, 0.78]).cubicTo([0.5, 1.08], [0, 1.08], [0.02, 0.74], 4).cubicTo([0.04, 0.5], [0.58, 0.52], [0.58, 0.26], 4).cubicTo([0.58, -0.08], [0.04, -0.08], [0, 0.24], 4) },
  H: (p) => { p.moveTo([0, 0]).lineTo([0, 1]); p.moveTo([0.58, 0]).lineTo([0.58, 1]); p.moveTo([0, 0.52]).lineTo([0.58, 0.52]) },
  O: (p) => { p.circle([0.32, 0.5], 0.34, 0.5, 10) },
  P: (p) => { p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.32, 1]).cubicTo([0.66, 1], [0.66, 0.44], [0.32, 0.44], 4).lineTo([0, 0.44]) },
  A: (p) => { p.moveTo([-0.04, 0]).lineTo([0.31, 1]).lineTo([0.66, 0]); p.moveTo([0.1, 0.34]).lineTo([0.52, 0.34]) },
  N: (p) => { p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.58, 0]).lineTo([0.58, 1]) },
  D: (p) => { p.moveTo([0.26, 0]).lineTo([0, 0]).lineTo([0, 1]).lineTo([0.26, 1]).cubicTo([0.72, 1], [0.72, 0], [0.26, 0], 5) },
  R: (p) => { p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.34, 1]).cubicTo([0.66, 1], [0.66, 0.48], [0.34, 0.48], 4).lineTo([0, 0.48]); p.moveTo([0.34, 0.48]).lineTo([0.6, 0]) },
  E: (p) => { p.moveTo([0.54, 0]).lineTo([0, 0]).lineTo([0, 1]).lineTo([0.54, 1]); p.moveTo([0, 0.52]).lineTo([0.48, 0.52]) },
  T: (p) => { p.moveTo([0.3, 0]).lineTo([0.3, 1]); p.moveTo([-0.02, 1]).lineTo([0.62, 1]) },
  U: (p) => { p.moveTo([0, 1]).lineTo([0, 0.34]).cubicTo([0, -0.1], [0.58, -0.1], [0.58, 0.34], 5).lineTo([0.58, 1]) },
}

function build(D: boolean) {
  const brick = new Part(), buff = new Part(), pale = new Part(), roof = new Part(), win = new Part(), maroon = new Part()

  /** One building: walls to `top`, a flat roof at `zr` behind its parapet. */
  const block = (r: XY[], zr: number, top: number, cover = roof) => {
    prism(brick, null, r, 0, top); capRing(brick, r, 0, false)
    parapet(brick, r, zr, top, 0.35); capRing(cover, grow(r, -0.35), zr)
  }
  /** A sash window; `hood` adds a head over it, `arch` a segmental top. */
  const sash = (f: Face, s: number, w: number, z0: number, z1: number, d = 0, o: { arch?: boolean; sill?: Part; head?: Part } = {}) => {
    const rise = o.arch ? w * 0.22 : 0
    const shape: XY[] = o.arch
      ? [[s - w / 2, z0], [s + w / 2, z0], ...[0, 1, 2, 3, 4].map((k): XY => { const t = 1 - k / 2; return [s + (t * w) / 2, z1 - rise * t * t] })]
      : [[s - w / 2, z0], [s + w / 2, z0], [s + w / 2, z1], [s - w / 2, z1]]
    flatShape(win, f, shape, d + 0.06)
    if (o.sill) slab(o.sill, f, s - w / 2 - 0.12, s + w / 2 + 0.12, z0 - 0.18, z0, d, d + 0.14)
    if (o.head) extrudeShape(o.head, f, o.arch ? [[s - w / 2 - 0.16, z1 - rise - 0.05], [s, z1 - 0.02], [s + w / 2 + 0.16, z1 - rise - 0.05], [s + w / 2 + 0.16, z1 - rise + 0.22], [s, z1 + 0.27], [s - w / 2 - 0.16, z1 - rise + 0.22]] : [[s - w / 2 - 0.15, z1], [s + w / 2 + 0.15, z1], [s + w / 2 + 0.15, z1 + 0.28], [s - w / 2 - 0.15, z1 + 0.28]], d, d + 0.16)
    if (D) panel(pale, f, s, w, (z0 + z1) / 2 - 0.05, (z0 + z1) / 2 + 0.05, d + 0.09)
  }
  const wf = (y: number, x = XW): Face => ({ o: [x, y, 0], n: [-1, 0] }) // s runs south
  const ef = (y: number): Face => ({ o: [XE, y, 0], n: [1, 0] }) // s runs north

  // ================================================================ Nutt Street
  // ---------------------------------------------------------------- 306, the warehouse with the entrance (p1, p2)
  {
    const N = -16.9, S = -37.4, f = wf(N)
    block(rect(XW, S, -14.6, N), 11.0, 11.6)
    if (D) { // the metal coping
      wall(roof, f, 0, N - S, 11.45, 11.68, -0.35, 0.08)
      wall(roof, { o: [XW, S, 0], n: [0, -1] }, 0, -14.8 - XW, 11.45, 11.68, -0.35, 0.08)
    }
    for (const s of [2.05, 4.8, 8.2, 10.4, 12.6, 15.8, 18.5]) { sash(f, s, 1.1, 5.55, 9.1, 0, { sill: brick }); if (D) panel(pale, f, s, 1.1, 7.75, 7.9, 0.1) }
    if (D) for (const s of [3.4, 7.2, 11.4, 15.8]) panel(pale, f, s, 0.35, 10.1, 10.45, 0.05)
    sash(f, 2.05, 1.1, 1.8, 3.4); sash(f, 18.5, 1.2, 1.7, 4.2, 0, { sill: brick })
    panel(win, f, 15.8, 2.0, 0.1, 3.5, 0.06)
    if (D) panel(pale, f, 15.8, 2.0, 2.55, 2.65, 0.09)
    // the way in, under its board
    panel(win, f, 10.2, 4.7, 0.1, 3.9, 0.05)
    if (D) for (const s of [7.85, 9.1, 11.3, 12.55]) slab(maroon, f, s - 0.12, s + 0.12, 0, 3.9, 0, 0.12)
    slab(pale, f, 7.4, 13.0, 3.95, 4.75, 0, 0.25)
    if (D) slab(maroon, f, 7.65, 12.75, 4.1, 4.6, 0.25, 0.29)
    // the gabled awning over the shop door
    panel(win, f, 4.4, 1.5, 0, 3.0, 0.06)
    const a = (s: number, z: number, d: number): V3 => onFace(f, s, z, d)
    for (const [p, q] of [[2.0, 3.75], [5.5, 3.75]]) quadO(roof, a(p, 3.6, 0), a(p, 3.6, 1.7), a(q, 4.6, 1.7), a(q, 4.6, 0), [0, p < q ? 1 : -1, 2])
    extrudeShape(roof, f, [[2.0, 2.9], [5.5, 2.9], [5.5, 3.6], [3.75, 4.6], [2.0, 3.6]], 1.6, 1.7)
    for (const s of [2.0, 5.42]) slab(roof, f, s, s + 0.08, 2.9, 3.6, 0, 1.7)
    if (D) for (const s of [0.05, 20.2]) slab(roof, f, s, s + 0.16, 0, 11.4, 0, 0.16) // downpipes
  }
  // ---------------------------------------------------------------- 308-312, the low arched row (p1, p2)
  {
    const S = -16.9, N = 2.4, f = wf(N), L = N - S, n = 4, bay = L / n, r = rect(XW + 0.1, S, -15, N)
    prism(brick, null, r, 0, 7.7); capRing(brick, r, 0, false); capRing(roof, r, 7.7)
    slab(roof, f, 0, L, 7.35, 7.75, -0.1, 0.4)
    for (let k = 0; k <= n; k++) { const s = Math.min(L - 0.24, Math.max(0.24, k * bay)); slab(brick, f, s - 0.24, s + 0.24, 0, 7.35, -0.1, 0.12) }
    for (let k = 0; k < n; k++) {
      const m = (k + 0.5) * bay
      for (const e of [-1.3, 0, 1.3]) sash(f, m + e, 0.72, 4.45, 7.0, -0.1, { arch: true, sill: D ? pale : undefined, head: D ? brick : undefined })
      for (const e of [-1.45, 1.45]) sash(f, m + e, 0.78, 0.7, 3.4, -0.1, { arch: true, sill: D ? pale : undefined })
      panel(maroon, f, m, 1.25, 0, 2.7, -0.03); panel(win, f, m, 1.25, 2.7, 3.2, -0.03)
      if (D) for (const e of [-0.3, 0.3]) panel(win, f, m + e, 0.4, 0.9, 2.5, 0)
    }
    { // the rounded awning of the south shop
      const m = (n - 0.5) * bay, P = arc(0, 0, 1.15, 0, 90, 4)
      for (let i = 0; i < 4; i++) quadO(maroon, onFace(f, m - 1.1, 2.6 + P[i][1], P[i][0]), onFace(f, m + 1.1, 2.6 + P[i][1], P[i][0]), onFace(f, m + 1.1, 2.6 + P[i + 1][1], P[i + 1][0]), onFace(f, m - 1.1, 2.6 + P[i + 1][1], P[i + 1][0]), [-1, 0, 0.6])
      for (const e of [-1, 1]) for (let i = 0; i < 4; i++) triO(maroon, onFace(f, m + e * 1.1, 2.6, 0), onFace(f, m + e * 1.1, 2.6 + P[i][1], P[i][0]), onFace(f, m + e * 1.1, 2.6 + P[i + 1][1], P[i + 1][0]), [0, -e, 0])
    }
    if (D) { box(roof, -31.4, -16.4, -29, -12, 7.7, 8.8); box(roof, -31.2, 0.4, -20, 2.2, 7.7, 8.7) } // plant and its screens
  }
  // ---------------------------------------------------------------- 314, the engine house (lidar, inventory)
  {
    const S = 2.4, N = 9.2, f = wf(N), m = (N - S) / 2
    block(rect(XW, S, -14, N), 6.6, 7.7)
    slab(brick, f, 0, N - S, 7.1, 7.35, 0, 0.16); slab(brick, f, 0, N - S, 7.35, 7.7, 0, 0.3)
    if (D) for (let k = 0; k < 9; k++) slab(brick, f, 0.35 + k * 0.76 - 0.15, 0.35 + k * 0.76 + 0.15, 6.85, 7.1, 0, 0.16)
    for (const e of [-1.7, 1.7]) sash(f, m + e, 0.95, 4.2, 5.9, 0, { arch: true, head: pale, sill: pale })
    flatShape(win, f, arc(m, 5.3, 0.36, 0, 330, 11), 0.06)
    panel(win, f, m + 0.9, 2.5, 0, 3.0, 0.06); slab(pale, f, m - 0.5, m + 2.3, 3.0, 3.3, 0, 0.16)
    slab(pale, f, m - 2.45, m - 1.15, 2.6, 2.9, 0, 0.16) // the blocked door's hood
  }
  // ---------------------------------------------------------------- 316, the mill (lidar, inventory)
  {
    const S = 9.2, N = 24.4, E = -13.8, f = wf(N), L = N - S, m = L / 2, c = (S + N) / 2, ze = 13.4, zr = 15.7
    const r = rect(XW, S, E, N)
    prism(brick, null, r, 0, ze); capRing(brick, r, 0, false)
    for (const [y, o] of [[S, -1], [N, 1]]) quadO(buff, [XW, y, ze], [E, y, ze], [E, c, zr], [XW, c, zr], [0, o * (zr - ze), c - S])
    triO(brick, [E, S, ze], [E, N, ze], [E, c, zr], [1, 0, 0])
    // the pediment, its cornice and three windows
    const top = 16.25, eav = 13.9
    extrudeShape(brick, f, [[0, ze - 0.1], [L, ze - 0.1], [L, eav], [m, top], [0, eav]], -0.4, 0)
    flatShape(brick, { o: [XW + 0.4, S, 0], n: [1, 0] }, [[0, ze - 0.1], [L, ze - 0.1], [L, eav], [m, top], [0, eav]], 0)
    slab(brick, f, 0, L, 12.65, 12.9, 0, 0.18); slab(brick, f, 0, L, 12.9, 13.2, 0, 0.34)
    for (const e of [-1, 1]) extrudeShape(brick, f, e < 0 ? [[0, eav - 0.35], [m, top - 0.35], [m, top], [0, eav]] : [[m, top - 0.35], [L, eav - 0.35], [L, eav], [m, top]], 0, 0.3)
    flatShape(win, f, archShape(m, 0.9, 13.4, 14.65, 6), 0.06)
    for (const e of [-1.5, 1.5]) sash(f, m + e, 0.7, 13.4, 14.45, 0, { arch: true })
    const bay = L / 4
    for (let k = 0; k <= 4; k++) { const s = Math.min(L - 0.3, Math.max(0.3, k * bay)); slab(brick, f, s - 0.3, s + 0.3, 0, 12.65, 0, 0.22) }
    for (let k = 0; k < 4; k++) for (const [a, b] of [[0.9, 2.9], [4.1, 6.0], [7.2, 9.1], [10.2, 12.0]]) sash(f, (k + 0.5) * bay, 1.15, a, b, 0, { arch: true, head: pale, sill: D ? pale : undefined })
  }

  // ================================================================ the raised court between the rows
  box(brick, -15.2, -16.8, -3.4, 24.5, 0.02, COURT)

  // ================================================================ North Front Street
  // ---------------------------------------------------------------- 307 with its tower and board (p1-p3)
  const S7 = -37.8, N7 = -16.4, X7 = -14.8
  {
    const r = rect(X7, S7, XE, N7)
    prism(brick, null, r, 0, 17.6); capRing(brick, r, 0, false)
    // the west parapet stands a little higher; the roof falls to the street
    wall(brick, wf(N7, X7), 0, N7 - S7, 17.55, 18.0, -0.4, 0)
    parapet(brick, r, 16.4, 17.6, 0.35)
    quadO(roof, [X7 + 0.3, S7 + 0.3, 17.4], [XE - 0.3, S7 + 0.3, 16.5], [XE - 0.3, N7 - 0.3, 16.5], [X7 + 0.3, N7 - 0.3, 17.4], [0, 0, 1])
    // the stair tower and its chimney
    const T = rect(X7, S7, -10.6, -33.6)
    prism(brick, null, T, 17, 20.9); parapet(brick, T, 20.3, 20.9, 0.3); capRing(roof, grow(T, -0.3), 20.3)
    box(brick, -11.8, S7, -10.6, S7 + 1, 20.2, 21.4)
    const f = wf(N7, X7), sT = N7 + 33.6
    sash(f, sT + 1.9, 1.15, 18.3, 19.9, 0, { sill: brick })
    for (const [s, w, a, b] of [[10.9, 0.8, 12.3, 14.0], [14.7, 1.5, 12.0, 14.1], [18.9, 1.25, 12.1, 13.8]]) sash(f, s, w, a, b, 0, { sill: brick })
    if (D) for (const [s, w, a, b] of [[3.4, 1.2, 14.6, 16.4], [4.4, 1.6, 12.0, 13.4]]) slab(brick, f, s - w / 2, s + w / 2, a, b, 0, 0.05) // bricked-up openings
    sash({ o: [XE, N7, 0], n: [0, 1] }, XE - X7 - 3, 1.2, 12.1, 13.8)
    // the board
    const a = 4.3, b = sT - 0.15, z0 = 14.2, z1 = 17.5
    slab(pale, f, a, b, z0, z1, 0, 0.4)
    if (D) for (const [p, q, u, v] of [[a + 0.15, b - 0.15, z0 + 0.15, z0 + 0.22], [a + 0.15, b - 0.15, z1 - 0.22, z1 - 0.15], [a + 0.15, a + 0.22, z0 + 0.15, z1 - 0.15], [b - 0.22, b - 0.15, z0 + 0.15, z1 - 0.15]]) flatShape(maroon, f, [[p, u], [q, u], [q, v], [p, v]], 0.43)
    const pen = new Pen(), text = 'COTTON EXCHANGE', cap = 1.35, step = (b - a - 1.75) / 1.35 / 14.42
    ;[...text].forEach((ch, i) => { if (ch === ' ') return; const g = new Pen(); GLYPH[ch](g); pen.add(g, i * step) })
    strokes(maroon, pen.paths, { width: 0.14, depth: 0.08, place: (u, v, w) => onFace(f, a + 0.85 + u * cap, z0 + 1.55 + v * cap, 0.41 + w) })
    if (D) {
      const line = new Pen(), t2 = 'SHOPS AND RESTAURANTS', c2 = 0.56, st = 0.83, off = (b - a - (t2.length * st - 0.25) * c2) / 2
      ;[...t2].forEach((ch, i) => { if (ch === ' ') return; const q = new Pen(); SANS[ch](q); line.add(q, i * st) })
      strokes(maroon, line.paths, { width: 0.18, depth: 0.06, place: (u, v, w) => onFace(f, a + off + u * c2, z0 + 0.62 + v * c2, 0.41 + w) })
    }
    // the Front Street front, yellow brick: a recessed way in between broad show windows (inventory)
    const e = ef(S7), L = N7 - S7, m = L / 2, g = 5.3
    slab(buff, e, 0, L, 0, 17.55, 0, 0.2)
    wall(pale, e, 0, L, 17.3, 17.75, -0.4, 0.32)
    slab(pale, e, 0, L, 0, g + 0.55, 0, 0.26)
    for (const q of [-1, 1]) {
      panel(win, e, m + q * 6, 7.4, g + 0.7, 9.1, 0.26)
      if (D) for (const k of [-1.25, 1.25]) panel(pale, e, m + q * 6 + k, 0.12, g + 0.7, 9.1, 0.29)
      extrudeShape(pale, e, arc(m + q * 8.6, 15.3, 0.7, 0, 330, 11), 0.2, 0.34)
    }
    panel(win, e, m, 3.0, g, 9.1, 0.27)
    if (D) for (const k of [-1.55, 0, 1.55]) slab(pale, e, m + k - 0.09, m + k + 0.09, g, 9.1, 0.2, 0.36)
    slab(pale, e, 0.4, L - 0.4, 9.3, 9.75, 0.2, 0.34)
    for (const [p, q] of [[1.0, 6.6], [7.5, 13.9], [14.8, 20.4]]) for (const [u, v, c, d] of [[p, q, 10.8, 11.0], [p, q, 14.0, 14.2], [p, p + 0.2, 11, 14], [q - 0.2, q, 11, 14]]) slab(buff, e, u, v, c, d, 0.2, 0.32) // raised brick panels
  }
  // ---------------------------------------------------------------- 311, Samuel Bear & Sons (lidar, inventory)
  {
    const S = N7, N = 3.4, X = 13.9, e = ef(S), L = N - S, bay = L / 4, g = 5.6
    block(rect(-9.2, S, X, N), 14.9, 15.2)
    block(rect(X, S, XE, N), 19.4, 21.0)
    box(brick, 11, N - 0.4, X + 0.1, N, 15, 20)
    slab(pale, e, 0, L, 18.9, 19.2, 0, 0.3); slab(pale, e, 0, L, 19.35, 19.9, 0, 0.85)
    wall(pale, e, 0, L, 20.85, 21.2, -0.4, 0.12)
    if (D) for (let k = 0; k < 24; k++) { const s = ((k + 0.5) * L) / 24; slab(pale, e, s - 0.14, s + 0.14, 19.1, 19.35, 0, 0.7) }
    slab(pale, e, 0, L, 9.5, 10.0, 0, 0.28)
    for (let k = 0; k <= 4; k++) {
      const s = Math.min(L - 0.45, Math.max(0.45, k * bay))
      slab(brick, e, s - 0.45, s + 0.45, 10.0, 18.9, 0, 0.22); slab(pale, e, s - 0.5, s + 0.5, 18.3, 18.9, 0, 0.3)
      slab(pale, e, s - 0.4, s + 0.4, g - 1, 9.5, 0, 0.24)
      if (D) { panel(brick, e, s, 0.5, 10.6, 17.8, 0.25); panel(buff, e, s, 0.45, g + 0.6, 8.9, 0.27) }
    }
    for (let k = 0; k < 4; k++) {
      const m = (k + 0.5) * bay
      panel(win, e, m, bay - 1.1, g + 0.5, 9.2, 0.07)
      for (const [a, b] of [[10.9, 13.3], [15.3, 17.7]]) {
        for (const [c, w] of [[-1.2, 0.8], [0, 1.4], [1.2, 0.8]]) sash(e, m + c, w, a, b)
        slab(pale, e, m - 1.75, m + 1.75, a - 0.22, a, 0, 0.18); slab(pale, e, m - 1.75, m + 1.75, b, b + 0.28, 0, 0.14)
      }
      slab(pale, e, m - 1.5, m + 1.5, 14.05, 14.7, 0, 0.12) // the decorative panels under the third floor
      if (D) { slab(brick, e, m - 1.3, m + 1.3, 14.2, 14.55, 0.12, 0.15); panel(pale, e, m, 0.12, g + 0.5, 9.2, 0.1) }
    }
  }
  // ---------------------------------------------------------------- 313, Le Gwyn Building: the open way in from Front Street (lidar, inventory)
  {
    const S = 3.4, N = 9.6, e = ef(S), L = N - S, m = L / 2, g = 5.75
    const r = rect(-3.6, S, XE, N), IN = 3.5, back: Face = { o: [XE - IN, S, 0], n: [1, 0] }
    prism(brick, null, r, 9.3, 15.4); capRing(brick, r, 9.3, false)
    parapet(brick, r, 14.7, 15.4, 0.35); capRing(roof, grow(r, -0.35), 14.7)
    // the open ground floor: a passage between the end piers, doors at its back
    const low: XY[] = [[-3.6, S], [XE, S], [XE, S + 0.7], [XE - IN, S + 0.7], [XE - IN, N - 0.7], [XE, N - 0.7], [XE, N], [-3.6, N]]
    prism(brick, null, low, 0, 9.3); capRing(brick, r, 0, false); box(brick, XE - IN - 0.1, S + 0.6, XE, N - 0.6, 0, g)
    panel(win, back, m, 2.6, g, 8.4, 0.06)
    slab(pale, e, 0.5, L - 0.5, 9.3, 9.65, 0, 0.16)
    for (const c of [-1.75, 0, 1.75]) sash(e, m + c, 1.05, 10.6, 12.7, 0, { head: pale, sill: pale })
    slab(brick, e, 0, L, 13.5, 13.8, 0, 0.14); slab(brick, e, 0, L, 13.8, 14.1, 0, 0.28)
    if (D) for (let k = 0; k < 9; k++) slab(brick, e, 0.3 + k * 0.7 - 0.13, 0.3 + k * 0.7 + 0.13, 13.2, 13.5, 0, 0.14)
    wall(brick, e, 1.2, L - 1.2, 15.3, 15.85, -0.35, 0.06)
    wall(pale, e, 1.1, L - 1.1, 15.85, 16.0, -0.4, 0.12)
  }
  // ---------------------------------------------------------------- 315-319, the California Laundry: terracotta (lidar, inventory)
  {
    const S = 9.6, N = 24.9, e = ef(S), L = N - S, bay = L / 3, m = L / 2, g = 5.85
    block(rect(-3.8, S, XE, N), 15.05, 16.0)
    slab(pale, e, 0, L, 0, 16.05, 0, 0.18)
    extrudeShape(pale, e, [[m - 3.1, 16], [m + 3.1, 16], [m + 3.1, 16.65], [m + 1.9, 16.65], [m + 1.9, 17.3], [m - 1.9, 17.3], [m - 1.9, 16.65], [m - 3.1, 16.65]], -0.4, 0.18)
    flatShape(pale, { o: [XE - 0.4, S + L, 0], n: [-1, 0] }, [[m - 3.1, 16], [m + 3.1, 16], [m + 3.1, 16.65], [m + 1.9, 16.65], [m + 1.9, 17.3], [m - 1.9, 17.3], [m - 1.9, 16.65], [m - 3.1, 16.65]], 0)
    extrudeShape(buff, e, arc(m, 16.2, 0.62, 0, 330, 11), 0.18, 0.34) // the medallion
    slab(pale, e, 0, L, 13.6, 13.85, 0, 0.45); slab(pale, e, 0, L, 14.2, 14.75, 0, 1.0)
    for (let k = 0; k <= 3; k++) for (const q of D ? [-0.25, 0.25] : [0]) { const s = Math.min(L - 0.5, Math.max(0.5, k * bay)); slab(pale, e, s + q - (D ? 0.15 : 0.4), s + q + (D ? 0.15 : 0.4), 13.8, 14.2, 0, 0.85) } // paired modillions
    slab(pale, e, 0, L, 9.45, 9.8, 0, 0.34)
    for (let k = 0; k <= 3; k++) { const s = Math.min(L - 0.4, Math.max(0.4, k * bay)); slab(pale, e, s - 0.4, s + 0.4, 0, 13.6, 0, 0.3) }
    for (let k = 0; k < 3; k++) {
      const c = (k + 0.5) * bay
      panel(win, e, c, bay - 1.1, g + 0.45, 9.2, 0.22)
      panel(maroon, e, c, 1.1, g, 8.3, 0.25)
      for (const [o, w] of [[-1.35, 0.85], [0, 1.5], [1.35, 0.85]]) sash(e, c + o, w, 10.4, 12.8, 0.18)
      if (D) { slab(buff, e, c - 1.95, c + 1.95, 10.15, 10.38, 0.18, 0.34); slab(buff, e, c - 1.95, c + 1.95, 12.85, 13.05, 0.18, 0.3) }
    }
  }
  // ---------------------------------------------------------------- 321, Alexander Sprunt & Company (p4, lidar, inventory)
  {
    const S = 24.9, N = 44.7, X = -4.1, r = rect(X, S, XE, N), g = 6
    block(r, 14.9, 15.7)
    const e = ef(S), n: Face = { o: [XE, N, 0], n: [0, 1] }, LN = XE - X
    // the two stone bands and the coping, on the street sides
    const ell = (o: number): XY[] => [[XE - 0.2, S], [XE + o, S], [XE + o, N + o], [X, N + o], [X, N - 0.2], [XE - 0.2, N - 0.2]]
    slabRing(pale, ell(0.3), 12.65, 13.05); slabRing(pale, ell(0.42), 14.25, 14.7)
    if (D) { slabRing(pale, ell(0.55), 14.7, 14.85); slabRing(pale, ell(0.1), 15.6, 15.78) }
    slabRing(pale, ell(0.14), g - 0.5, g + 0.6)
    const front = (f: Face, edges: number[], pairs: boolean[], skip = -1) => {
      for (const s of edges) {
        slab(pale, f, s - 0.32, s + 0.32, g + 0.6, 12.65, 0, 0.2)
        if (D) slab(pale, f, s - 0.4, s + 0.4, 12.2, 12.65, 0, 0.28)
      }
      pairs.forEach((two, k) => {
        if (k === skip) return
        const c = (edges[k] + edges[k + 1]) / 2
        for (const o of two ? [-0.62, 0.62] : [0]) { sash(f, c + o, 1.05, 10.2, 12.0); sash(f, c + o, 1.05, 7.0, 9.3) }
        const h = two ? 1.3 : 0.68
        slab(pale, f, c - h, c + h, 9.95, 10.2, 0, 0.14); slab(pale, f, c - h, c + h, 9.3, 9.5, 0, 0.1)
      })
    }
    front(e, [0.4, 4.2, 8.0, 11.8, 15.6, 19.4], [true, true, true, true, true], 2)
    { // the way in: a broken pediment over a lunette transom
      const c = 9.9
      for (const o of [-0.62, 0.62]) sash(e, c + o, 1.05, 10.9, 12.0)
      panel(maroon, e, c, 1.7, g, 8.0, 0.2)
      for (const o of [-1.1, 1.1]) slab(pale, e, c + o - 0.2, c + o + 0.2, g, 9.2, 0, 0.35)
      flatShape(win, e, archShape(c, 1.6, 8.1, 8.15, D ? 10 : 6), 0.2)
      slab(pale, e, c - 1.5, c + 1.5, 9.2, 9.45, 0, 0.5)
      for (const q of [-1, 1]) extrudeShape(pale, e, [[c + q * 1.5, 9.45], [c + q * 0.35, 9.45], [c + q * 0.35, 10.15], [c + q * 0.5, 10.2]], 0, 0.42)
    }
    const w = [2.65, 4.0, 2.65, 4.0, 2.65, 4.0, 2.4], N0 = [0.4]
    for (const v of w) N0.push(N0[N0.length - 1] + (v * (LN - 0.8)) / w.reduce((a, b) => a + b, 0))
    front(n, N0, [false, true, false, true, false, true, false])
  }

  return writeLod('ilm-cotton-exchange', 'The Cotton Exchange', [
    { part: brick, material: finish('cotton-brick', 0xb3745f) },
    { part: buff, material: finish('cotton-yellow-brick', 0xdcc79a) },
    { part: pale, material: finish('cotton-terracotta', 0xefe7d8) },
    { part: roof, material: PALETTE.roof },
    { part: win, material: PALETTE.window },
    { part: maroon, material: finish('cotton-maroon', 0x8a4247) },
  ], { bearing: 354.3, height: 21.4, replaces: ['way/683966774'] }, D)
}
if (import.meta.main) { await build(false); await build(true) }
