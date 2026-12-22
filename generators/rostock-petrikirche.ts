/**
 * St. Petri (Petrikirche), Rostock: original procedural geometry, CC0-1.0,
 * no textures.  bun generators/rostock-petrikirche.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/rostock-petrikirche.glb, the low model (<= 6,500 triangles);
 * - models/rostock-petrikirche.detail.glb, drawn from zoom 16 (<= 40,000):
 *   the tower's blind arcades sunk and split into four whitewashed lights
 *   with their small openings, pointed-arch friezes, window tracery with
 *   transoms, the portals' moulded orders of alternating glazed and plain
 *   brick, the chapel's chequered niche frames and shed dormers, aisle
 *   cornices, buttress set-offs, toothing, the turret slits, the spire's
 *   dormers and weathercock.
 *
 * Map frame: x east, y north, z up, metres, bearing 0 (the church runs
 * east-west within 0.2 degrees: OSM north aisle wall way/33437167). Anchor
 * = the OSM outline's centroid, lng 12.147926, lat 54.090656. z = 0 is the
 * ground on the north side (DGM, 5.9 m above the box minimum, about 12 m
 * a.s.l.); the west front stands about 0.4 m higher, the south side
 * 0.4-1.0 m and the east end up to 1.4 m, so those walls sink into the
 * ground on the map. Elevation 0.
 *
 * Identity, in order: the 117 m west tower with its very tall, dark brown
 * copper needle spire (1994), rising from a flared square skirt with broach
 * triangles into an octagon; the tower's three stages divided by dark
 * glazed friezes, the middle stage's three tall pale blind niches between
 * brick piers on the west, north and south faces, the belfry's
 * three small openings over white panels on every face; the basilica's
 * steep orange-red tile roof over nave and five-sided choir; the two tall
 * pointed windows per bay one above the other on the aisle and clerestory
 * walls; the two little stair turrets with pointed caps where nave meets
 * choir; the west portal of glazed checkerboard brick; the north-west
 * chapel, a lean-to against the tower, with its half-gabled west front.
 *
 * Evidence
 *  - OSM (ODbL): outline way/33437167 (building=church, height 35.2), parts
 *    way/232574852 (spire, 52-117 m, octagonal), way/506623304 (tower, 84),
 *    way/232574857 (aisles, 28, roof 14), way/232574878 (nave, 35, roof 7),
 *    way/232574855 (choir, 35, five-sided), way/506615186 (north-west
 *    chapel, 14, gabled), way/506615187 and way/506615188 (stair turrets,
 *    32), ways 843999568-843999586 (buttresses, 14).
 *  - Surface model, 1 m: © GeoBasis-DE/M-V 2024, DOM1, WCS
 *    https://www.geodaten-mv.de/dienste/dom_wcs, and DGM bare earth, WCS
 *    https://www.geodaten-mv.de/dienste/dgm_wcs (read in this frame with
 *    tools/lidar_frame.py): aisle eaves 14.0 and the lean-to roofs' top
 *    16.5-17.2; nave ridge about 34 over nave and choir; turret caps about
 *    29; the tower's eaves ring at about 47-49. Its spire reads far too thin
 *    (6 m across at 60 m, maximum 97.7): the steep copper gives few returns
 *    and the empty cells are filled from the tower top, so it is not used
 *    for the spire.
 *  - Orthophoto: © GeoBasis-DE/M-V 2024, 20 cm DOP, WMS
 *    https://www.geodaten-mv.de/dienste/adv_dop: tile roofs of nave, aisles
 *    and chapel, the choir's hipped end, and the spire's eaves square,
 *    about 15.5 x 15 m.
 *  - Published (de.wikipedia "Petrikirche (Rostock)"): 117.0 m, the
 *    tallest of Rostock's churches; three-aisled basilica of four bays with
 *    a west tower; spire burnt 1942, the copper-clad helm rebuilt 1994;
 *    viewing platform at 45 m; middle stage with three four-part pointed
 *    blind arcades on every side but the east, above it three pointed
 *    sound openings on all four sides; two tall pointed windows per bay one
 *    above the other; choir with a five-eighths end and very tall windows;
 *    a small stair turret with a pointed cap on each side; west portal in
 *    alternating glazed and unglazed moulded brick; portals in the west
 *    bay of each aisle and the east bay of the south aisle; the north-west
 *    chapel with broad four-light windows and its own portal.
 *  - Photos (all EVIDENCE):
 *    - Dietmar Rabich, "Rostock, Petrikirche -- 2024 -- 5391.jpg" (from the
 *      south-west), "-- 5395.jpg" (the west portal), "-- 5404.jpg" (the west
 *      front), CC BY-SA 4.0.
 *    - Josef Streichholz, "Petrikirche Rostock Südansicht.jpg",
 *      "Petrikirche Rostock Südostansicht.jpg", "Petrikirche Rostock
 *      Nordostansicht 01.jpg", CC BY-SA 4.0. The south view is near
 *      orthographic and gave the heights of the tower stages, nave and aisles.
 *    - Torsten Behrens, "Hanseatic and university city of Rostock on the
 *      Baltic Sea. 07.jpg" and "... 05.jpg", CC BY 2.0: tower and south side.
 *    - Moahim, "2018 - Petrikirche - Rostock.jpg", CC BY-SA 4.0: from across
 *      the Warnow at dusk, the floodlit tower and the spire's profile and
 *      broaches.
 *    - Schiwago, "Rostock Petriviertel 2014-10-16.jpg", CC BY-SA 3.0: from
 *      the lowland to the east, the spire against the tower width.
 *    - Darkone, "Rostock St. Petri Turm.jpg", CC BY-SA 2.5: the belfry and
 *      the skirt's dormers.
 *    - David Henkel, "Petrikirche Rostock Deutschland.jpg"; Oriol Sastre,
 *      "Petrikirche Rostock 20190808 01.jpg" and "... 02.jpg"; Bahnfrend,
 *      "Petrikirche (Rostock), 2019 (01).jpg", all CC BY-SA 4.0; Martin
 *      Kraft, "MK 36019/36020/36022 Petrikirche Rostock.jpg", CC BY-SA 3.0.
 *      Henkel's photo shows the whole west front and the chapel square on
 *      and settled the portal, the niches and the chapel.
 *    - Tilman2007, "09 Rostock Petrikirche von W 001.jpg", CC BY-SA 3.0;
 *      Ulf Heinsohn, "Alter Markt St. Petrikirche HRO-1.JPG", "HRO-2.JPG"
 *      and "HRO-843.JPG", CC BY-SA 4.0: the west front and south side.
 *    - Hajotthu, "Petrikirche Rostock prov. Glockenstuhl.JPG", CC BY-SA 3.0: the west
 *      portal and niches, the toothing and the small tiled lean-to in the
 *      corner of tower and south aisle (on the 2024 surface model too:
 *      x -16..-13, 5.2 to 8.3 m).
 *    https://commons.wikimedia.org/wiki/Category:Petrikirche_(Rostock)
 *  No commercial imagery.
 *
 * Numbers
 *  - Measured (surface model, orthophoto, OSM): plan; aisle eaves 14.0 and
 *    roof top 17.2; tower 14.4 x 13.8 m with a 0.6 m eaves overhang (OSM's
 *    outline is 13.6 x 12.5, the orthophoto's eaves square 15.5 x 15).
 *  - Published: the weathercock's top at 117 (de.wikipedia).
 *  - Estimated from photos: on the near-orthographic south view (Streich-
 *    holz) the nave eaves, ridge and aisle eaves stand at 0.53, 0.73 and
 *    0.31 of the tower eaves, close to the surface model's for eaves 48.5;
 *    so nave eaves 25.8 and ridge 34.6 (the surface model's 1 m cells put
 *    the ridge at about 34). Tower friezes 18.3-19.8,
 *    39.7-41.1, 47.6-48.5; belfry openings 44.2-46.9; blind arcades
 *    20.7-35. On the two distant photos (Moahim from the Warnow, Schiwago
 *    from the east), scaled by the tower's projected width (19.3 m at
 *    their angle) and checked against each other: eaves to cladding tip
 *    63-64 m, so the tip at 111.5 and the ball at 113.2 (which with the
 *    rod reaches the published 117), and the octagon's flat-to-flat width
 *    13.1 m where the broaches close (56.5), 10.6 at 68, 8.0 at 80, 5.0 at
 *    92, 3.0 at 100, rounding over to the tip. Window and door sizes.
 *
 * Doubts
 *  - The assignment called the spire green; every photo since 1994 shows
 *    dark brown copper (still unweathered), so it is brown here.
 *  - The skirt's bell-cast kick is one straight step.
 *  - The north aisle's portal and the chapel's north side are seen only at
 *    an angle; window counts there follow the south side and the text.
 *  - The bell frame on the square stands apart and is left out, and so are
 *    the few steps before the west portal, which the map's ground covers.
 *  - The windows of the lean-to beside the tower are a guess, as is the
 *    number of courses in the portals (about 0.22 m each, wider than real).
 *  - The low model draws the portals with two orders and wider courses.
 *  - The close photos are perspective-corrected and stretch the spire's
 *    width; the spire's widths come from the two distant photos only.
 *
 * Night: the tower and spire are floodlit (Moahim's dusk photo): their
 * brick, copper and white panels carry _FLOODLIGHT. The windows are
 * `window` and glow.
 */
import { closeBacks, roomFor } from './close-backs'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

type XY = [number, number]
type Mat = { part: Part; material: MaterialSpec }

// ---------------------------------------------------------------------------
// Plan and heights (metres, this frame)

const TX0 = -27.6, TX1 = -13.2, TY0 = -7.3, TY1 = 6.5 // tower masonry
const TCX = (TX0 + TX1) / 2, TCY = (TY0 + TY1) / 2, THX = (TX1 - TX0) / 2, THY = (TY1 - TY0) / 2
const T_LOW = 18.3, T_F1 = 19.8, T_F2A = 39.7, T_F2B = 41.1, T_F3 = 47.6, EAVE_T = 48.5
const SPIRE_OCT = 56.5, SPIRE_W = 13.1, SPIRE_TIP = 111.5, TOP = 117

const YC = -0.35, HW = 6.25 // nave axis and half-width (clerestory outer faces)
const NS = YC - HW, NN = YC + HW // -6.6, 5.9
const CX = 22.45 // choir octagon centre
const ASY = -14.9, ANY = 13.4, AX0 = TX1, AX1 = 21.6 // aisles
const A_EAVE = 14.0, A_TOP = 17.2, N_EAVE = 25.8, N_RIDGE = 34.6
const CH_X0 = TX0, CH_X1 = TX1, CH_Y0 = TY1, CH_Y1 = ANY, CH_EAVE = 9.4, CH_TOP = 15.2 // north-west chapel: a lean-to against the tower
const T8 = Math.tan(Math.PI / 8)

// ---------------------------------------------------------------------------
// Geometry helpers

const nz = (v: V3): V3 => {
  const l = Math.hypot(v[0], v[1], v[2]) || 1
  return [v[0] / l, v[1] / l, v[2] / l]
}
const crs = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const sb = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]

/** A flat convex polygon, fanned from its first point, facing `n`. */
function poly(p: Part, pts: V3[], n?: V3) {
  const m = n ?? nz(crs(sb(pts[1], pts[0]), sb(pts[2], pts[0])))
  for (let i = 1; i < pts.length - 1; i++) p.tri(pts[0], pts[i], pts[i + 1], [0, 0], [0, 0], [0, 0], [m, m, m])
}
const quad = (p: Part, a: V3, b: V3, c: V3, d: V3, n?: V3) => poly(p, [a, b, c, d], n)

/** Extrude a convex ring (counter-clockwise from above) between two heights. */
function prism(p: Part, ring: XY[], z0: number, z1: number, top = true, bottom = false, skip: number[] = []) {
  const k = ring.length
  for (let i = 0; i < k; i++) {
    if (skip.includes(i)) continue
    const a = ring[i], b = ring[(i + 1) % k]
    const n: V3 = nz([b[1] - a[1], a[0] - b[0], 0])
    quad(p, [a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1], n)
  }
  if (top) poly(p, ring.map(([x, y]) => [x, y, z1] as V3), [0, 0, 1])
  if (bottom) poly(p, [...ring].reverse().map(([x, y]) => [x, y, z0] as V3), [0, 0, -1])
}

/** Loft between rings of equal length (counter-clockwise from above). */
function loft(p: Part, rings: V3[][]) {
  const k = rings[0].length
  for (let r = 0; r < rings.length - 1; r++)
    for (let i = 0; i < k; i++) {
      const j = (i + 1) % k
      const a = rings[r][i], b = rings[r][j], c = rings[r + 1][j], d = rings[r + 1][i]
      const n = nz(crs(sb(b, a), sb(d, a)))
      if (Math.hypot(c[0] - d[0], c[1] - d[1], c[2] - d[2]) < 1e-6) p.tri(a, b, c, [0, 0], [0, 0], [0, 0], [n, n, n])
      else if (Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) < 1e-6) p.tri(a, c, d, [0, 0], [0, 0], [0, 0], [n, n, n])
      else quad(p, a, b, c, d, n)
    }
}

const rect = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
/** A rectangle about (cx, cy) with chamfered corners, counter-clockwise. */
function chamfered(cx: number, cy: number, hx: number, hy: number, c: number): XY[] {
  return [
    [cx + hx, cy - hy + c], [cx + hx, cy + hy - c], [cx + hx - c, cy + hy], [cx - hx + c, cy + hy],
    [cx - hx, cy + hy - c], [cx - hx, cy - hy + c], [cx - hx + c, cy - hy], [cx + hx - c, cy - hy],
  ]
}
const at = (r: XY[], z: number): V3[] => r.map(([x, y]) => [x, y, z])
function octagon(cx: number, cy: number, apothem: number): XY[] {
  return chamfered(cx, cy, apothem, apothem, apothem * (1 - T8))
}

/** A wall face: centre point, outward normal; u runs to the right as seen from outside. */
type Face = { o: V3; U: V3; n: V3 }
const face = (cx: number, cy: number, nx: number, ny: number): Face => ({ o: [cx, cy, 0], U: [-ny, nx, 0], n: [nx, ny, 0] })
const fp = (f: Face, u: number, z: number, off = 0): V3 => [f.o[0] + f.U[0] * u + f.n[0] * off, f.o[1] + f.U[1] * u + f.n[1] * off, z]
function panel(p: Part, f: Face, pts: XY[], off: number) {
  poly(p, pts.map(([u, z]) => fp(f, u, z, off)), f.n)
}
/** A box standing proud of a face: u0..u1, z0..z1, from the wall out to `d`. */
function faceBox(p: Part, f: Face, u0: number, u1: number, z0: number, z1: number, d: number, d0 = -0.05, topSlope = 0) {
  const P = (u: number, z: number, o: number) => fp(f, u, z, o)
  const zt = z1 - topSlope // outer top edge (a sloped weathering)
  quad(p, P(u0, z0, d), P(u1, z0, d), P(u1, zt, d), P(u0, zt, d), f.n)
  const l: V3 = [-f.U[0], -f.U[1], 0], r: V3 = [f.U[0], f.U[1], 0]
  poly(p, [P(u0, z0, d0), P(u0, z0, d), P(u0, zt, d), P(u0, z1, d0)], l)
  poly(p, [P(u1, z0, d), P(u1, z0, d0), P(u1, z1, d0), P(u1, zt, d)], r)
  quad(p, P(u0, zt, d), P(u1, zt, d), P(u1, z1, d0), P(u0, z1, d0))
  if (z0 > 0.01) quad(p, P(u0, z0, d0), P(u1, z0, d0), P(u1, z0, d), P(u0, z0, d), [0, 0, -1])
}

/**
 * A pointed (or, with k = 0.5, round) arch outline: jambs from z0, springing
 * at zs, radius k x width. Counter-clockwise as seen from outside.
 */
function arch(u0: number, u1: number, z0: number, zs: number, k = 1, seg = 6): XY[] {
  const h = (u1 - u0) / 2, m = (u0 + u1) / 2, R = k * 2 * h
  const ta = Math.acos(Math.min(1, (R - h) / R))
  const pts: XY[] = [[u0, z0], [u1, z0]]
  const cr = u1 - R
  for (let i = 0; i <= seg; i++) {
    const t = (ta * i) / seg
    pts.push([cr + R * Math.cos(t), zs + R * Math.sin(t)])
  }
  pts.pop() // apex comes from the left half
  const cl = u0 + R
  for (let i = seg; i >= 0; i--) {
    const t = Math.PI - (ta * i) / seg
    pts.push([cl + R * Math.cos(t), zs + R * Math.sin(t)])
  }
  pts[pts.length - 1 - 0] = [u0, zs]
  return pts.map(([u, z]) => [Math.abs(u - m) < 1e-9 ? m : u, z])
}
/** Height of an arch's head above a point u, for tracery bars. */
function archZ(u0: number, u1: number, zs: number, k: number, u: number) {
  const h = (u1 - u0) / 2, m = (u0 + u1) / 2, R = k * 2 * h
  const c = u < m ? u0 + R : u1 - R // a left point lies on the arc centred on the right
  const dx = u - c
  return zs + Math.sqrt(Math.max(0, R * R - dx * dx))
}

/** A quad turned, if need be, so that it faces `n`. */
function qn(p: Part, a: V3, b: V3, c: V3, d: V3, n: V3) {
  const m = crs(sb(b, a), sb(d, a)), k = crs(sb(c, b), sb(d, b))
  if ((m[0] + k[0]) * n[0] + (m[1] + k[1]) * n[1] + (m[2] + k[2]) * n[2] < 0) quad(p, d, c, b, a, n)
  else quad(p, a, b, c, d, n)
}
/** A direction given in face terms: along u, up, out. */
const dir = (f: Face, du: number, dz: number, dn: number): V3 => nz([f.U[0] * du + f.n[0] * dn, f.U[1] * du + f.n[1] * dn, dz])

/** The inner sides of an opening (its outline counter-clockwise), from depth `d1` back to `d0`. */
function reveal(p: Part, f: Face, o: XY[], d0: number, d1: number, sill = true) {
  for (let i = sill ? 0 : 1; i < o.length; i++) {
    const a = o[i], b = o[(i + 1) % o.length]
    if (Math.hypot(b[0] - a[0], b[1] - a[1]) < 1e-6) continue
    qn(p, fp(f, a[0], a[1], d0), fp(f, b[0], b[1], d0), fp(f, b[0], b[1], d1), fp(f, a[0], a[1], d1), dir(f, -(b[1] - a[1]), b[0] - a[0], 0))
  }
}

/** A strip of wall, uL..uR and z0 up to zL (left) and zR (right), with the opening `o` (an arch outline) cut out of it. */
function wallHole(p: Part, f: Face, uL: number, uR: number, z0: number, zL: number, zR: number, o: XY[], off = 0) {
  const top = o.reduce((b, q, i) => (q[1] > o[b][1] ? i : b), 0)
  const P = ([u, z]: XY) => fp(f, u, z, off)
  const fan = (c: XY, q: XY[]) => { for (let i = 0; i + 1 < q.length; i++) poly(p, [P(c), P(q[i]), P(q[i + 1])], f.n) }
  fan([uL, zL], [[uL, z0], o[0], ...o.slice(top).reverse()])
  fan([uR, zR], [...o.slice(1, top + 1).reverse(), [uR, z0]])
  poly(p, [P([uL, zL]), P(o[top]), P([uR, zR])], f.n)
  if (o[0][1] > z0 + 1e-6) poly(p, [P([uL, z0]), P([uR, z0]), P(o[1]), P(o[0])], f.n)
}

/**
 * A stepped, moulded portal or window jamb of alternating glazed (dark) and
 * plain brick: `orders` arches one inside the other, each `w` wide and
 * stepping `step` further back, level courses on the jambs and voussoirs of
 * the same length round the arch. Each order has its own number of
 * voussoirs, so the courses run through level on the jambs and drift into a
 * chequer in the arch, as on the real portal. Every brick is its own piece of the
 * one surface, so nothing lies on anything else. The arcs share their
 * centres (radius R, half-width h at the outside). Returns the opening.
 */
function portal(dark: Part, plain: Part, f: Face, uc: number, h: number, R: number, z0: number, zs: number, orders: number, w: number, d0: number, step: number, course: number, hood = 0, from = d0) {
  const c = R - h // the arcs' centres lie this far beyond the axis
  const half = (hh: number, n: number): XY[] => {
    const r = hh + c, t = Math.acos(c / r)
    return Array.from({ length: n + 1 }, (_, i) => [i === n ? 0 : -c + r * Math.cos((t * i) / n), zs + r * Math.sin((t * i) / n)] as XY)
  }
  const nj = Math.max(1, Math.round((zs - z0) / course))
  const run = (hO: number, hI: number, dF: number, dB: number, hoodRing: boolean, outer: number) => {
    const r = (hO + hI) / 2 + c, n = Math.max(3, Math.round((r * Math.acos(c / r)) / course))
    const A = half(hO, n), B = half(hI, n)
    const seg: [XY, XY, XY, XY, boolean][] = []
    for (let i = 0; i < nj; i++) {
      const za = z0 + ((zs - z0) * i) / nj, zb = z0 + ((zs - z0) * (i + 1)) / nj
      seg.push([[hO, za], [hO, zb], [hI, zb], [hI, za], (nj - i) % 2 === 0])
    }
    for (let i = 0; i < n; i++) seg.push([A[i], A[i + 1], B[i + 1], B[i], hoodRing || i % 2 === 0])
    for (const [a, b, b1, a1, dk] of seg) for (const s of [-1, 1]) {
      const P = (q: XY, d: number) => fp(f, uc + s * q[0], q[1], d), part = dk ? dark : plain
      qn(part, P(a, dF), P(b, dF), P(b1, dF), P(a1, dF), f.n)
      qn(part, P(a1, dF), P(b1, dF), P(b1, dB), P(a1, dB), dir(f, -s * (b1[1] - a1[1]), s * s * (b1[0] - a1[0]), 0))
      if (outer < dF) qn(part, P(a, outer), P(b, outer), P(b, dF), P(a, dF), dir(f, s * (b[1] - a[1]), a[0] - b[0], 0))
    }
  }
  let hh = h
  if (hood > 0) { run(h, h - hood, d0 + 0.1, d0, true, from - 0.02); hh -= hood }
  for (let r = 0; r < orders; r++) { run(hh, hh - w, d0 - r * step, d0 - (r + 1) * step, false, r === 0 && hood === 0 ? from : 9); hh -= w }
  // the panel closing it runs a little behind the last order, so no gap shows at the edge
  const n = 10, H = half(hh + 0.06, n)
  const o: XY[] = [[uc - hh - 0.06, z0], [uc + hh + 0.06, z0], ...H.map(([u, z]) => [uc + u, z] as XY), ...H.slice(0, n).reverse().map(([u, z]) => [uc - u, z] as XY)]
  return { o, h: hh, back: d0 - orders * step, z: (u: number) => zs + Math.sqrt(Math.max(0, (hh + c) ** 2 - (Math.abs(u) + c) ** 2)) }
}
/** The outline of an arch given by half-width and radius. */
const archOut = (uc: number, h: number, R: number, z0: number, zs: number, n: number) => arch(uc - h, uc + h, z0, zs, R / (2 * h), n)

/** A pointed window: panel, and `lights` lights divided by trim bars. */
function window(win: Part, bars: Part | null, f: Face, u: number, w: number, z0: number, zs: number, k: number, lights: number, transoms: number[] = [], seg = 6) {
  const u0 = u - w / 2, u1 = u + w / 2
  panel(win, f, arch(u0, u1, z0, zs, k, seg), 0.06)
  if (!bars || lights < 2) return
  archRib(bars, f, u0, u1, z0, zs, k, 0.22, 0.14, seg)
  const bw = 0.18
  for (let i = 1; i < lights; i++) {
    const x = u0 + (w * i) / lights
    const zt = Math.min(archZ(u0, u1, zs, k, x - bw / 2), archZ(u0, u1, zs, k, x + bw / 2)) - 0.02
    panel(bars, f, [[x - bw / 2, z0], [x + bw / 2, z0], [x + bw / 2, zt], [x - bw / 2, zt]], 0.12)
  }
  for (const zt of transoms) panel(bars, f, [[u0 + 0.05, zt], [u1 - 0.05, zt], [u1 - 0.05, zt + 0.16], [u0 + 0.05, zt + 0.16]], 0.12)
}

// ---------------------------------------------------------------------------
// The church

export function build(detail: boolean): Mat[] {
  const brick = new Part(), ochre = new Part(), tile = new Part(), copper = new Part(), trim = new Part(), win = new Part()
  const seg = detail ? 8 : 5
  const bars = detail ? brick : null // the tracery is moulded brick; in the low model mullions would read as pinstripes

  // --- Tower ---------------------------------------------------------------
  const tring = chamfered(TCX, TCY, THX, THY, 0.35)
  prism(ochre, tring, 0, T_LOW, false, false, [4]) // its west face is drawn with the portal; the base is the same brick, a shade redder only in the sun
  prism(ochre, tring, T_F1, T_F2A, false, false, detail ? [2, 4, 6] : [])
  prism(ochre, tring, T_F2B, T_F3, false)
  // Dark glazed friezes, a little proud.
  const fring = chamfered(TCX, TCY, THX + 0.14, THY + 0.14, 0.42)
  prism(copper, fring, T_LOW, T_F1, true, true)
  prism(copper, fring, T_F2A, T_F2B, true, true)
  prism(copper, fring, T_F3, EAVE_T, false, true)

  const tW = face(TX0, TCY, -1, 0), tS = face(TCX, TY0, 0, -1), tN = face(TCX, TY1, 0, 1), tE = face(TX1, TCY, 1, 0)
  const half = (f: Face) => (f === tW || f === tE ? THY : THX)

  // In detail, the friezes carry a row of small pale pointed arches.
  if (detail)
    for (const [z0, z1] of [[T_LOW, T_F1], [T_F2A, T_F2B], [T_F3, EAVE_T - 0.15]])
      for (const f of [tW, tS, tN, tE]) {
        if (f === tE && z1 < N_RIDGE) continue
        const hw = half(f) - 0.2, n = Math.round((2 * hw) / 0.72)
        for (let i = 0; i < n; i++) {
          const c = -hw + ((i + 0.5) * 2 * hw) / n
          panel(trim, f, arch(c - 0.24, c + 0.24, z0 + 0.18, z1 - 0.18 - 0.42, 1, 2), 0.2)
        }
      }

  // Middle stage: three tall blind arcades on the west, north and south. From
  // any distance each reads as one broad pale lancet niche between brick
  // piers; the detail model sinks the niche into the wall and splits it into
  // its four whitewashed lights, the middle two rising into the arch.
  for (const f of [tW, tS, tN]) {
    const hw = half(f) - 0.35
    const sp = (2 * hw) / 3
    for (let a = -1; a <= 1; a++) {
      const c = a * sp
      if (!detail) {
        panel(trim, f, arch(c - 1.15, c + 1.15, 20.7, 33.9, 1, 3), 0.06)
        archRib(ochre, f, c - 1.15, c + 1.15, 20.5, 33.9, 1, 0.3, 0.14, 3)
        continue
      }
      const h = 1.3, zs = 32.6, o = arch(c - h, c + h, 20.5, zs, 0.8, seg), D = -0.25
      wallHole(ochre, f, c - sp / 2, c + sp / 2, T_F1, T_F2A, T_F2A, o)
      reveal(ochre, f, o, D, 0)
      panel(ochre, f, o, D)
      for (const [u, z] of [[-0.975, 31.5], [-0.325, 33.0], [0.325, 33.0], [0.975, 31.5]]) panel(trim, f, arch(c + u - 0.25, c + u + 0.25, 20.5, z, 0.8, 4), D + 0.07)
      for (const [u, z] of [[-0.65, 33.5], [0, 34.0], [0.65, 33.5]]) faceBox(ochre, f, c + u - 0.08, c + u + 0.08, 20.5, z, -0.05, D)
      archRib(ochre, f, c - h, c + h, 20.5, zs, 0.8, 0.16, 0.08, seg)
      // Two pairs of small openings in the middle niche.
      if (a === 0) for (const [z, t] of [[21.6, 1.0], [28.8, 1.7]]) for (const s of [-1, 1]) panel(win, f, arch(s * 0.325 - 0.22, s * 0.325 + 0.22, z, z + t, 0.5, 4), D + 0.14)
    }
  }

  // Belfry: three pointed sound openings over white panels, all four faces.
  for (const f of [tW, tS, tN, tE]) {
    for (const u of [-2.8, 0, 2.8]) {
      panel(copper, f, arch(u - 0.6, u + 0.6, 44.2, 46.5, 0.62, seg), 0.06)
      panel(trim, f, rect(u - 0.6, u + 0.6, T_F2B + 0.25, 44.0).map(([a, b]) => [a, b] as XY), 0.06)
      archRib(brick, f, u - 0.78, u + 0.78, 44.0, 46.5, 0.62, 0.18, 0.1, detail ? seg : 3)
    }
  }

  // West front: the great portal in its own block of red brick with slate
  // shoulders, five moulded orders of glazed and plain brick stepping back to
  // the bronze doors; two blind niches each side, a round-headed whitewashed
  // panel sunk in each; the west window above.
  {
    const f = tW, hw = THY - 0.35, pz = 0.6, B = 3.42, d0 = 0.35, h = 3.1, R = 4.26, zs = 4.2
    // The wall, in strips with the openings cut out.
    const niche = [4.2, 5.75], mid = 4.975
    wallHole(ochre, f, -B, B, 0, T_LOW, T_LOW, archOut(0, h, R, 0, zs, seg))
    for (const s of [-1, 1])
      for (const [i, u] of niche.entries()) {
        const e0 = i === 0 ? B : mid, e1 = i === 0 ? mid : hw
        const o = arch(s * u - 0.46, s * u + 0.46, 2.4, 4.9, 0.5, detail ? 8 : 5)
        wallHole(ochre, f, s < 0 ? -e1 : e0, s < 0 ? -e0 : e1, 0, T_LOW, T_LOW, o)
        reveal(ochre, f, o, -0.22, 0)
        panel(trim, f, o, -0.22)
        if (!detail) { archRib(brick, f, s * u - 0.6, s * u + 0.6, 0.6, 7.2, 0.75, 0.15, 0.1, 4); continue }
        archRib(brick, f, s * u - 0.6, s * u + 0.6, 1.2, 7.2, 0.75, 0.15, 0.12, seg)
        archRib(brick, f, s * u - 0.46, s * u + 0.46, 2.4, 4.9, 0.5, 0.11, 0.08, 8)
        faceBox(ochre, f, s * u - 0.58, s * u + 0.58, 2.24, 2.4, 0.14)
      }
    // The portal's block.
    const face0 = archOut(0, h - 0.08, R - 0.08, 0, zs, 10) // its edge lies behind the hood
    wallHole(brick, f, -B, B, 0, 8.55, 8.55, face0, d0)
    for (const s of [-1, 1]) {
      qn(brick, fp(f, s * B, 0, -0.05), fp(f, s * B, 0, d0), fp(f, s * B, 8.55, d0), fp(f, s * B, 8.55, -0.05), dir(f, s, 0, 0))
      faceBox(copper, f, s < 0 ? -B - 0.05 : 1.6, s < 0 ? -1.6 : B + 0.05, 8.5, 8.95, d0 + 0.1, -0.05, 0.3)
      if (detail) for (let i = 0; i < 18; i += 2) panel(copper, f, rect(s < 0 ? -B : B - 0.42, s < 0 ? -B + 0.42 : B, 0.9 + i * 0.42, 1.14 + i * 0.42), d0 + 0.06)
    }
    faceBox(brick, f, -1.6, 1.6, 8.5, 9.55, d0)
    faceBox(copper, f, -1.7, 1.7, 9.5, 10.5, d0 + 0.1, -0.05, 0.75)
    const p = detail
      ? portal(copper, brick, f, 0, h, R, 0, zs, 5, 0.288, d0, 0.15, 0.22, 0.2, d0)
      : portal(copper, brick, f, 0, h, R, 0, zs, 2, 0.72, d0, 0.35, 0.6, 0.2, d0)
    // Doors, transom and glazed head at the back of it.
    const b = p.back
    panel(win, f, p.o, b)
    panel(copper, f, rect(-p.h, p.h, 0, 3.75), b + 0.08)
    faceBox(ochre, f, -p.h, p.h, 3.75, 4.05, b + 0.2, b)
    if (detail) {
      faceBox(brick, f, -0.05, 0.05, pz, 3.75, b + 0.14, b)
      for (const s of [-1, 1]) faceBox(brick, f, s > 0 ? p.h - 0.07 : -p.h, s > 0 ? p.h : 0.07 - p.h, pz, 3.75, b + 0.14, b)
      faceBox(copper, f, -0.42, 0.42, 4.05, 5.6, b + 0.16, b) // the bronze relief before the fanlight
      // boulder plinth either side of the portal
      for (const s of [-1, 1]) faceBox(ochre, f, s < 0 ? -hw : B, s < 0 ? -B : hw, 0, 1.25, 0.2, -0.05, 0.08)
    }
    window(win, bars, f, 0, 3.0, 11.3, 14.8, 1, 4, detail ? [13.2] : [], seg)
    if (detail) faceBox(copper, f, -1.75, 1.75, 10.9, 11.3, 0.3, -0.05, 0.3)
    // South face: a blind twin lancet, whitewashed, with one small opening.
    for (const u of [-0.5, 0.5]) panel(trim, tS, arch(u - 0.38, u + 0.38, 9.6, 14.4, 1, 4), 0.06)
    archRib(ochre, tS, -0.95, 0.95, 9.5, 14.4, 1, 0.2, 0.14, seg)
    if (detail) {
      panel(win, tS, rect(0.3, 0.7, 12.6, 13.7), 0.12)
      faceBox(copper, tS, -1.1, 1.1, 9.3, 9.5, 0.16)
      // Toothing left for a south building that was never finished, at the
      // tower's corner and on the aisle's west wall.
      for (let i = 0; i < 10; i++) faceBox(brick, tS, -6.7, -4.7, 11.9 + i * 0.62, 12.17 + i * 0.62, 0.14)
    }
  }

  // The skirt and needle spire, with broaches from square to octagon.
  {
    // Flat-to-flat widths of the octagon, from the distant photos (Moahim,
    // Schiwago): it tapers about 0.22 m per metre and rounds over at the tip.
    const oct = (w: number, z: number) => at(chamfered(TCX, TCY, w / 2, w / 2, (w / 2) * (1 - T8)), z)
    const rings: V3[][] = [
      at(chamfered(TCX, TCY, THX + 0.6, THY + 0.6, 0.3), EAVE_T),
      at(chamfered(TCX, TCY, THX, THY, 0.35), EAVE_T + 0.8), // the bell-cast kick
      oct(SPIRE_W, SPIRE_OCT), // broaches close here
      oct(10.6, 68), oct(8.0, 80), oct(5.0, 92), oct(3.0, 100), oct(1.4, 106), oct(0.5, 109.5),
      oct(0.08, SPIRE_TIP),
    ]
    loft(copper, rings)
    poly(copper, [...rings[0]].reverse(), [0, 0, -1]) // eaves soffit
    poly(copper, rings[rings.length - 1], [0, 0, 1])
    // Dormers: one at the foot of each face of the skirt.
    for (const f of [tW, tS, tN, tE]) dormer(copper, win, f, f === tW || f === tE ? THX : THY, detail)
    // Ball, rod and weathercock.
    const rod = octagon(TCX, TCY, detail ? 0.09 : 0.14)
    prism(trim, rod, SPIRE_TIP - 0.5, TOP - 1.0)
    ball(trim, TCX, TCY, 113.2, detail ? 0.42 : 0.5, detail ? 10 : 6)
    // The cock, a flat profile on the rod, turned to the west.
    const cock: XY[] = detail
      ? [[-0.55, 0], [0.45, 0], [0.65, 0.35], [0.35, 0.95], [0.1, 0.55], [-0.35, 0.5], [-0.6, 0.9], [-0.7, 0.35]]
      : [[-0.6, 0], [0.5, 0], [0.5, 0.9], [-0.6, 0.9]]
    // (wound so each side faces out: the outline runs counter-clockwise in (u, z), which faces -y)
    for (const s of [1, -1]) poly(trim, (s < 0 ? cock : [...cock].reverse()).map(([u, z]) => [TCX + u, TCY + s * 0.04, TOP - 1.0 + z] as V3), [0, s, 0])
    // and its edges, so the blade is closed
    for (let i = 0; i < cock.length; i++) {
      const [ua, za] = cock[i], [ub, zb] = cock[(i + 1) % cock.length]
      const Q = (u: number, z: number, s: number): V3 => [TCX + u, TCY + s * 0.04, TOP - 1.0 + z]
      quad(trim, Q(ua, za, 1), Q(ub, zb, 1), Q(ub, zb, -1), Q(ua, za, -1))
    }
    if (detail) prism(trim, octagon(TCX, TCY, 0.06), TOP - 1.0, TOP)
  }

  // The sacristy's small kitchen: a tiled lean-to against the south aisle's
  // west wall, in the corner by the tower.
  {
    const x0 = -16.2, x1 = TX1, y0 = -14.5, y1 = TY0, e = 5.2, t = 8.3, sl = (t - e) / (x1 - x0), o = 0.3
    quad(brick, [x0, y1, 0], [x0, y0, 0], [x0, y0, e], [x0, y1, e], [-1, 0, 0])
    poly(brick, [[x0, y0, 0], [x1, y0, 0], [x1, y0, t], [x0, y0, e]], [0, -1, 0])
    const z = e - o * sl, yo = y0 - 0.2
    quad(tile, [x0 - o, y1, z], [x0 - o, yo, z], [x1, yo, t], [x1, y1, t])
    {
      const a = yo, b = y1
      quad(tile, [x0 - o, b, z - 0.16], [x0 - o, a, z - 0.16], [x0 - o, a, z], [x0 - o, b, z], [-1, 0, 0])
      qn(tile, [x1, a, t - 0.16], [x1, b, t - 0.16], [x0 - o, b, z - 0.16], [x0 - o, a, z - 0.16], [0, 0, -1])
    }
    poly(tile, [[x0 - o, yo, z - 0.16], [x1, yo, t - 0.16], [x1, yo, t], [x0 - o, yo, z]], [0, -1, 0])
    const fk = face(x0, (y0 + y1) / 2, -1, 0)
    for (const u of [-1.6, 1.6]) { panel(win, fk, rect(u - 0.35, u + 0.35, 3.7, 4.6), 0.06); if (detail) panel(win, fk, rect(u - 0.35, u + 0.35, 1.5, 2.6), 0.06) }
  }

  // --- Nave and choir ------------------------------------------------------
  const A = CX + HW * T8 // where the choir's diagonal faces begin
  const E = CX + HW // the choir's east face
  const navering: XY[] = [[TX1, NS], [A, NS], [E, YC - HW * T8], [E, YC + HW * T8], [A, NN], [TX1, NN]]
  prism(brick, navering, 0, N_EAVE, false)
  // Roof: one ridge over nave and choir, hipped round the five-sided end.
  {
    const ov = 0.35, a = HW + ov
    const xw = TX1, ze = N_EAVE - ov * ((N_RIDGE - N_EAVE) / HW), zr = N_RIDGE
    const eS: V3 = [CX + a * T8, YC - a, ze], dS: V3 = [CX + a, YC - a * T8, ze], dN: V3 = [CX + a, YC + a * T8, ze], eN: V3 = [CX + a * T8, YC + a, ze]
    const apex: V3 = [CX, YC, zr]
    quad(tile, [xw, YC - a, ze], eS, apex, [xw, YC, zr])
    quad(tile, eN, [xw, YC + a, ze], [xw, YC, zr], apex)
    poly(tile, [eS, dS, apex])
    poly(tile, [dS, dN, apex])
    poly(tile, [dN, eN, apex])
    // Eaves undersides.
    poly(tile, [[xw, YC - a, ze], [xw, YC - HW, ze], [CX + HW * T8, YC - HW, ze], eS], [0, 0, -1])
    poly(tile, [eN, [CX + HW * T8, YC + HW, ze], [xw, YC + HW, ze], [xw, YC + a, ze]], [0, 0, -1])
    poly(tile, [eS, [CX + HW * T8, YC - HW, ze], [E, YC - HW * T8, ze], dS], [0, 0, -1])
    poly(tile, [dS, [E, YC - HW * T8, ze], [E, YC + HW * T8, ze], dN], [0, 0, -1])
    poly(tile, [dN, [E, YC + HW * T8, ze], [CX + HW * T8, YC + HW, ze], eN], [0, 0, -1])
    if (detail) {
      // Ridge tiles.
      const r = 0.18, zb = zr - 0.27
      quad(tile, [xw, YC - r, zb], [CX, YC - r, zb], [CX, YC, zr + 0.16], [xw, YC, zr + 0.16])
      quad(tile, [CX, YC + r, zb], [xw, YC + r, zb], [xw, YC, zr + 0.16], [CX, YC, zr + 0.16])
      poly(tile, [[CX, YC - r, zb], [CX, YC + r, zb], [CX, YC, zr + 0.16]], [1, 0, 0])
    }
  }

  // Aisles: lean-to roofs from the clerestory down to the outer walls.
  for (const side of [-1, 1]) {
    const yo = side < 0 ? ASY : ANY, yi = side < 0 ? NS : NN
    const r = side < 0 ? rect(AX0, AX1, yo, yi) : rect(AX0, AX1, yi, yo)
    prism(brick, r, 0, A_EAVE, false)
    if (detail && side < 0) { const fa = face(AX0, (ASY + NS) / 2, -1, 0); for (let i = 0; i < 7; i++) faceBox(brick, fa, 1.6, 4.0, 9.2 + i * 0.6, 9.46 + i * 0.6, 0.14) }
    // End walls up to the roof line.
    for (const x of [AX0, AX1]) {
      const n: V3 = [x === AX0 ? -1 : 1, 0, 0]
      poly(brick, [[x, yo, A_EAVE], [x, yi, A_EAVE], [x, yi, A_TOP]].map((v) => v as V3), n)
    }
    const ov = 0.35, s = (A_TOP - A_EAVE) / Math.abs(yi - yo)
    const ye = yo + side * ov, ze = A_EAVE - ov * s
    const x0 = AX0, x1 = AX1 + ov
    quad(tile, [x0, ye, ze], [x1, ye, ze], [x1, yi, A_TOP], [x0, yi, A_TOP], side < 0 ? nz([0, -1, 1 / s]) : nz([0, 1, 1 / s]))
    poly(tile, [[x0, ye, ze], [x0, yo, ze], [x1, yo, ze], [x1, ye, ze]].map((v) => v as V3), [0, 0, -1])
    poly(tile, side > 0 ? [[x0, ye, ze], [x0, yo, ze], [x0, yo, A_EAVE]] : [[x0, yo, ze], [x0, ye, ze], [x0, yo, A_EAVE]], [-1, 0, 0]) // the eave's west end
    poly(tile, [[x1, yo, ze], [x1, yi, A_TOP], [x1, ye, ze]].map((v) => v as V3), [1, 0, 0])
    qn(tile, [AX1 - 0.02, yo, ze], [x1, yo, ze], [x1, yi, A_TOP], [AX1 - 0.02, yi, A_TOP], [0, 0, -1]) // the verge from below
    {
      // Dark friezes under the aisle and clerestory eaves.
      const f = face((AX0 + AX1) / 2, yo, 0, side)
      panel(copper, f, rect(-(AX1 - AX0) / 2, (AX1 - AX0) / 2, A_EAVE - 0.9, A_EAVE - 0.2), 0.06)
      // In detail, the sill string course (Kaffgesims) under the windows.
      if (detail) faceBox(copper, f, -(AX1 - AX0) / 2 + 0.08, (AX1 - AX0) / 2 - 0.08, 2.55, 2.9, 0.12, -0.05, 0.1)
      const g = face((AX0 + AX1) / 2, yi, 0, side)
      panel(copper, g, rect(-(AX1 - AX0) / 2, (AX1 - AX0) / 2 + (side < 0 ? 0 : 0), N_EAVE - 1.0, N_EAVE - 0.3), 0.06)
    }
  }

  // Bays: buttress lines from OSM, one tall window each in aisle and clerestory.
  const buttS = [-10.6, -2.6, 5.5, 12.9], buttN = [-11.9, -3.4, 5.0, 12.4]
  for (const side of [-1, 1]) {
    const bl = side < 0 ? buttS : buttN
    const yo = side < 0 ? ASY : ANY, yi = side < 0 ? NS : NN
    const fo = face(0, yo, 0, side), fi = face(0, yi, 0, side)
    const U = (x: number) => (side < 0 ? x : -x) // u along the face
    const ends = [...bl, AX1 - 0.8]
    for (let b = 0; b < 4; b++) {
      const xc = (ends[b] + ends[b + 1]) / 2
      const portal = b === 0 || (side < 0 && b === 3)
      if (portal) {
        // Portals in the west bay of each aisle and the south aisle's east
        // bay, each under a shorter window.
        window(win, bars, fo, U(xc), 3.4, 6.6, 9.7, 1, 3, [], seg)
        doorway(copper, brick, win, fo, U(xc), 1.9, side < 0 ? 0.7 : 0.1, 4.4, detail, seg)
      } else window(win, bars, fo, U(xc), 3.4, 3.0, 9.7, 1, 3, [6.6], seg)
      window(win, bars, fi, U(xc), 2.6, 18.0, 22.3, 1, 3, [], seg)
      {
        // Clerestory buttresses with slate caps between the windows.
        const xp = ends[b + 1]
        if (b < 3) {
          faceBox(brick, fi, U(xp) - 0.45, U(xp) + 0.45, A_TOP - 0.9, 23.6, 0.7)
          faceBox(copper, fi, U(xp) - 0.52, U(xp) + 0.52, 23.55, 24.7, 0.8, -0.05, 0.95)
        }
      }
    }
    // Buttresses with weathered tops.
    for (const x of [...bl, AX1 - 0.4]) buttress(brick, copper, fo, U(x), 1.3, 1.45, 11.6, 13.4, true)
  }

  // Choir: very tall windows in the three faces of the five-sided end, buttresses at its corners.
  {
    const faces: Face[] = []
    for (const ang of [-45, 0, 45]) {
      const t = (ang * Math.PI) / 180
      const n: [number, number] = [Math.cos(t), Math.sin(t)]
      faces.push(face(CX + HW * n[0], YC + HW * n[1], n[0], n[1]))
    }
    for (const f of faces) window(win, bars, f, 0, 3.0, 4.5, 21.6, 1, 3, [9.8, 15.6], seg)
    for (const ang of [-67.5, -22.5, 22.5, 67.5]) {
      const t = (ang * Math.PI) / 180
      const r = HW / Math.cos(Math.PI / 8)
      const f = face(CX + r * Math.cos(t), YC + r * Math.sin(t), Math.cos(t), Math.sin(t))
      buttress(brick, copper, f, 0, 1.2, 1.6, 22.2, 24.2, true)
    }
    if (detail) {
      for (const f of faces) panel(copper, f, rect(-2.55, 2.55, N_EAVE - 1.0, N_EAVE - 0.3), 0.06)
    }
  }

  // Stair turrets with pointed caps where nave and choir meet.
  for (const [x, y] of [[21.1, -7.1], [21.25, 6.05]] as XY[]) {
    const r = octagon(x, y, 1.35)
    prism(brick, r, 0, 25.5, false)
    const eav = octagon(x, y, 1.55)
    prism(copper, eav, 25.2, 25.6, false, true)
    loft(copper, [at(eav, 25.6), at(octagon(x, y, 0.03), 30.0)])
    if (detail) {
      prism(copper, octagon(x, y, 1.45), 24.3, 24.8, false, true)
      const out = y < 0 ? -1 : 1
      const f = face(x, y + out * 1.35, 0, out)
      for (const z of [8, 13, 18]) panel(win, f, arch(-0.14, 0.14, z, z + 1.2, 0.5, 2), 0.06)
    }
  }

  // --- North-west chapel ------------------------------------------------------
  // A lean-to against the tower, its west wall rising with the roof: in it one
  // tall arch of glazed and plain brick that holds the door and, over a
  // lintel, the window; three stepped whitewashed niches above a white band.
  {
    const x0 = CH_X0, x1 = CH_X1, y0 = CH_Y0, y1 = CH_Y1, sl = (CH_TOP - CH_EAVE) / (y1 - y0), ov = 0.3
    const yc = (y0 + y1) / 2, w2 = (y1 - y0) / 2, fw = face(x0, yc, -1, 0)
    const zr = (u: number) => CH_EAVE + (u + w2) * sl // roof height over the west wall, u to the south
    quad(brick, [x1, y1, 0], [x0, y1, 0], [x0, y1, CH_EAVE], [x1, y1, CH_EAVE], [0, 1, 0])
    poly(brick, [[x1, y0, 0], [x1, y1, 0], [x1, y1, CH_EAVE], [x1, y0, CH_TOP]], [1, 0, 0])
    // the notch beside the tower's bevelled corner
    {
      const a = x0, b = x0 + 0.4, zt = CH_TOP + 0.15, yb = y0 + 0.12
      quad(brick, [a, y0, 0], [b, y0, 0], [b, y0, zt], [a, y0, zt], [0, -1, 0])
      quad(brick, [b, yb, CH_TOP - 0.4], [a, yb, CH_TOP - 0.4], [a, yb, zt], [b, yb, zt], [0, 1, 0])
      quad(brick, [a, y0, zt], [b, y0, zt], [b, yb, zt], [a, yb, zt], [0, 0, 1])
      quad(brick, [a, yb, CH_TOP - 0.4], [a, y0, CH_TOP - 0.4], [a, y0, zt], [a, yb, zt], [-1, 0, 0])
    }
    // roof, its eave and soffit
    const ze = CH_EAVE - ov * sl, ye = y1 + ov
    quad(tile, [x1, ye, ze], [x0, ye, ze], [x0, y0, CH_TOP], [x1, y0, CH_TOP])
    quad(tile, [x1, ye, ze - 0.18], [x0, ye, ze - 0.18], [x0, ye, ze], [x1, ye, ze], [0, 1, 0])
    quad(tile, [x0, y1 - 0.02, ze - 0.18], [x0, ye, ze - 0.18], [x1, ye, ze - 0.18], [x1, y1 - 0.02, ze - 0.18], [0, 0, -1])
    poly(tile, [[x1, ye, ze - 0.18], [x1, ye, ze], [x1, y1, CH_EAVE], [x1, y1, ze - 0.18]], [1, 0, 0])
    // west wall below the band, with the great arch
    const zb = 8.35, aR = 2.88, azs = 5.5
    const o = archOut(0, 1.41, aR - 0.04, 0, azs, 10)
    wallHole(brick, fw, -w2, w2, 0, zb, zb, o)
    const a = detail ? portal(copper, brick, fw, 0, 1.45, aR, 0, azs, 4, 0.15, 0, 0.13, 0.24, 0.1, 0) : portal(copper, brick, fw, 0, 1.45, aR, 0, azs, 1, 0.55, 0, 0.5, 0.62, 0.15, 0)
    panel(win, fw, a.o, a.back)
    panel(copper, fw, rect(-a.h, a.h, 0, 2.7), a.back + 0.08)
    faceBox(trim, fw, -a.h, a.h, 2.7, 3.2, a.back + 0.16, a.back)
    if (detail) {
      faceBox(copper, fw, -0.05, 0.05, 3.2, a.z(0) - 0.12, a.back + 0.1, a.back)
      for (const z of [4.5, 5.7]) faceBox(copper, fw, -a.h, a.h, z, z + 0.1, a.back + 0.1, a.back)
      faceBox(copper, fw, 0.07 - w2, w2 - 0.07, zb - 0.45, zb - 0.1, 0.08)
      faceBox(trim, fw, 0.07 - w2, w2 - 0.07, zb - 0.1, zb + 0.2, 0.14, -0.05, 0.08)
    }
    // the rising gable wall and its three niches
    const N: [number, number, number, number][] = [[-w2, 0.3, -0.6, 10.2], [0.3, 1.95, 1.12, 11.2], [1.95, w2, 2.7, 12.75]]
    for (const [uL, uR, c, zs] of N) {
      const q = archOut(c, 0.4, 0.52, zb + 0.2, zs, detail ? 6 : 3)
      wallHole(brick, fw, uL, uR, zb, zr(uL), zr(uR), q)
      reveal(trim, fw, q, -0.22, 0)
      panel(trim, fw, q, -0.22)
      if (detail) portal(copper, brick, fw, c, 0.62, 0.74, zb + 0.2, zs, 1, 0.22, 0.09, 0.09, 0.2, 0, 0)
      else archRib(copper, fw, c - 0.4, c + 0.4, zb + 0.2, zs, 0.65, 0.2, 0.09, 3)
    }
    if (detail) panel(win, fw, arch(1.12 - 0.15, 1.12 + 0.15, 9.2, 10.7, 0.8, 3), -0.15)
    // coping up the rake
    {
      const C = (u: number, d: number, t: number): V3 => fp(fw, u, zr(u) + t, d), l = -w2 - ov, r = w2
      const n = dir(fw, -sl, 1, 0)
      qn(tile, C(l, 0.08, 0.2), C(r, 0.08, 0.2), C(r, -0.35, 0.2), C(l, -0.35, 0.2), n)
      qn(tile, C(l, 0.08, -0.06), C(r, 0.08, -0.06), C(r, 0.08, 0.2), C(l, 0.08, 0.2), fw.n)
      qn(tile, C(l, -0.35, -0.06), C(r, -0.35, -0.06), C(r, -0.35, 0.2), C(l, -0.35, 0.2), dir(fw, 0, 0, -1))
      qn(tile, C(l, 0.08, -0.06), C(l, -0.35, -0.06), C(l, -0.35, 0.2), C(l, 0.08, 0.2), dir(fw, -1, 0, 0))
      qn(tile, C(l, 0.08, -0.06), C(r, 0.08, -0.06), C(r, -0.35, -0.06), C(l, -0.35, -0.06), dir(fw, sl, -1, 0))
    }
    // three shed dormers on the north slope
    if (detail)
      for (const x of [-23.6, -20.8, -17.4]) {
        const yd = 11.7, h = 0.8, zd = CH_EAVE + (y1 - yd) * sl, back = h / (sl - 0.3), hw = 0.8
        const yb = yd - back, zt = zd + h, zbk = zd + back * sl
        quad(brick, [x + hw, yd, zd - 0.1], [x - hw, yd, zd - 0.1], [x - hw, yd, zt], [x + hw, yd, zt], [0, 1, 0])
        panel(win, face(x, yd, 0, 1), rect(-0.55, 0.55, zd + 0.15, zt - 0.12), 0.06)
        for (const s of [-1, 1]) {
          const t: V3[] = [[x + s * hw, yd, zd], [x + s * hw, yd, zt], [x + s * hw, yb, zbk]]
          poly(brick, s > 0 ? t.reverse() : t, [s, 0, 0])
        }
        const e = hw + 0.12, y2 = yd + 0.2, z2 = zt - 0.06
        quad(tile, [x + e, y2, z2 + 0.08], [x - e, y2, z2 + 0.08], [x - e, yb, zbk + 0.08], [x + e, yb, zbk + 0.08])
        quad(tile, [x - e, y2, z2], [x + e, y2, z2], [x + e, yb, zbk], [x - e, yb, zbk])
        quad(tile, [x + e, y2, z2], [x - e, y2, z2], [x - e, y2, z2 + 0.08], [x + e, y2, z2 + 0.08], [0, 1, 0])
        for (const s of [-1, 1]) qn(tile, [x + s * e, y2, z2], [x + s * e, yb, zbk], [x + s * e, yb, zbk + 0.08], [x + s * e, y2, z2 + 0.08], [s, 0, 0])
      }
    // North wall: broad four-light windows.
    const fn = face((x0 + x1) / 2, y1, 0, 1)
    for (const u of [-3.4, 3.2]) window(win, bars, fn, u, 3.4, 2.6, 6.0, 0.75, 4, [], seg)
  }

  // Night: the tower and spire are floodlit; the nave stays dark.
  const tower = (p: V3, n: V3) => (p[0] < TX1 + 0.6 ? (n[2] > 0.8 ? 0.35 : 0.95) : 0)
  return [
    { part: brick, material: { ...finish('petri-brick', 0x98634f), floodlight: tower } },
    { part: ochre, material: { ...finish('petri-ochre-brick', 0xb98e6e), floodlight: tower } },
    { part: tile, material: finish('petri-tile', 0xcf6e45) },
    { part: copper, material: { ...finish('petri-copper', 0x6b5046, 0.6), floodlight: tower } },
    { part: trim, material: { ...PALETTE.trim, floodlight: tower } },
    { part: win, material: PALETTE.window },
  ]
}

// ---------------------------------------------------------------------------
// Features

/** A pointed rib (arch frame) standing proud of a face, with its inner and outer sides. */
function archRib(p: Part, f: Face, u0: number, u1: number, z0: number, zs: number, k: number, w: number, d: number, seg: number, sides = seg > 4) {
  // Both outlines share the arcs' centres, so the rib keeps its width.
  const h = (u1 - u0) / 2, R = k * 2 * h
  const outer = arch(u0 - w, u1 + w, z0, zs, (R + w) / (2 * (h + w)), seg), inner = arch(u0, u1, z0, zs, k, seg)
  const n = outer.length
  for (let a = 1; a < n; a++) {
    const b = (a + 1) % n, O = outer[a], Q = outer[b], I = inner[a], J = inner[b]
    if (Math.hypot(O[0] - Q[0], O[1] - Q[1]) < 1e-6) continue
    const P = (q: XY, o: number) => fp(f, q[0], q[1], o), v = dir(f, Q[1] - O[1], O[0] - Q[0], 0)
    qn(p, P(O, d), P(Q, d), P(J, d), P(I, d), f.n)
    if (!sides) continue // the low model's ribs are flat bands
    qn(p, P(O, 0), P(Q, 0), P(Q, d), P(O, d), v)
    qn(p, P(I, 0), P(J, 0), P(J, d), P(I, d), [-v[0], -v[1], -v[2]])
  }
  if (sides) for (const [a, b] of [[u0 - w, u0], [u1, u1 + w]]) qn(p, fp(f, a, z0, 0), fp(f, b, z0, 0), fp(f, b, z0, d), fp(f, a, z0, d), [0, 0, -1])
}

/** A side doorway: a moulded brick frame, dark leaves, a glazed head. */
function doorway(dark: Part, frame: Part, win: Part, f: Face, u: number, w: number, z0: number, zs: number, detail: boolean, seg: number) {
  const h = w / 2 + 0.45
  const p = detail ? portal(dark, frame, f, u, h, 2 * h, 0, zs, 3, 0.15, 0.4, 0.11, 0.26, 0, 0) : portal(dark, frame, f, u, h, 2 * h, 0, zs, 1, 0.45, 0.3, 0.22, 0.75, 0, 0)
  // glass only over the leaves; its foot lies behind the lintel
  panel(win, f, p.o.map(([a, z]) => [a, Math.max(z, zs - 0.55)] as XY), p.back)
  panel(dark, f, rect(u - p.h, u + p.h, 0, zs - 0.5), p.back + 0.08)
  if (detail) {
    faceBox(frame, f, u - p.h, u + p.h, zs - 0.5, zs - 0.3, p.back + 0.16, p.back)
    faceBox(frame, f, u - 0.04, u + 0.04, z0, zs - 0.5, p.back + 0.14, p.back)
  }
}

/** A buttress against a face, with a slate-capped sloping top and, in detail, a set-off. Closed at the back, where it stands past its wall's end. */
function buttress(p: Part, cap: Part, f: Face, u: number, w: number, d: number, z1: number, zTop: number, detail: boolean) {
  const one = (hw: number, dd: number, z: number, zt: number) => {
    faceBox(p, f, u - hw, u + hw, 0, z, dd)
    faceBox(cap, f, u - hw - 0.06, u + hw + 0.06, z - 0.04, zt, dd + 0.06, -0.12, zt - z - 0.06)
    quad(p, fp(f, u + hw, 0, -0.05), fp(f, u - hw, 0, -0.05), fp(f, u - hw, z, -0.05), fp(f, u + hw, z, -0.05), [-f.n[0], -f.n[1], 0])
    quad(cap, fp(f, u + hw + 0.06, z - 0.04, -0.12), fp(f, u - hw - 0.06, z - 0.04, -0.12), fp(f, u - hw - 0.06, zt, -0.12), fp(f, u + hw + 0.06, zt, -0.12), [-f.n[0], -f.n[1], 0])
  }
  if (detail) one(w / 2, d, z1 * 0.55, z1 * 0.55 + 0.6)
  one(w / 2 - (detail ? 0.1 : 0), d - (detail ? 0.35 : 0), z1, zTop)
}

/** A small copper dormer on the skirt, its gable towards the face; `half` is the face's distance from the tower's axis. */
function dormer(copper: Part, win: Part, f: Face, half: number, detail: boolean) {
  // The skirt face lies about `half - 0.6` out at 48.6 and `half - 1.4` at 50.6.
  const w = 1.5, z0 = EAVE_T + 0.8, z1 = EAVE_T + 2.4, zr = EAVE_T + 3.4
  const d = half + 0.45, back = half - 1.5
  const P = (u: number, z: number, o: number) => fp(f, u, z, o - half)
  quad(copper, P(-w / 2, z0, d), P(w / 2, z0, d), P(w / 2, z1, d), P(-w / 2, z1, d), f.n)
  poly(copper, [P(-w / 2, z1, d), P(w / 2, z1, d), P(0, zr, d)], f.n)
  const l: V3 = [-f.U[0], -f.U[1], 0], r: V3 = [f.U[0], f.U[1], 0]
  quad(copper, P(-w / 2, z0, back), P(-w / 2, z0, d), P(-w / 2, z1, d), P(-w / 2, z1, back), l)
  quad(copper, P(w / 2, z0, d), P(w / 2, z0, back), P(w / 2, z1, back), P(w / 2, z1, d), r)
  const ov = 0.15
  quad(copper, P(-w / 2 - ov, z1 - 0.1, d + ov), P(0, zr, d + ov), P(0, zr, back), P(-w / 2 - ov, z1 - 0.1, back))
  quad(copper, P(0, zr, d + ov), P(w / 2 + ov, z1 - 0.1, d + ov), P(w / 2 + ov, z1 - 0.1, back), P(0, zr, back))
  // underneath: the box's floor and the roof's overhang
  quad(copper, P(-w / 2, z0, back), P(w / 2, z0, back), P(w / 2, z0, d), P(-w / 2, z0, d), [0, 0, -1])
  for (const s of [-1, 1]) {
    const a = P(s * (w / 2 + ov), z1 - 0.1, d + ov), b = P(0, zr, d + ov), c = P(0, zr, back), e = P(s * (w / 2 + ov), z1 - 0.1, back)
    const low = (v: V3): V3 => [v[0], v[1], v[2] - 0.06]
    qn(copper, low(a), low(b), low(c), low(e), [0, 0, -1])
    qn(copper, low(a), low(b), b, a, f.n)
    qn(copper, low(a), low(e), e, a, [f.U[0] * s, f.U[1] * s, 0])
  }
  const g: Face = { o: P(0, 0, d), U: f.U, n: f.n }
  panel(win, { ...g, o: [g.o[0], g.o[1], 0] }, detail ? arch(-0.45, 0.45, z0 + 0.25, z1 - 0.2, 0.5, 4) : rect(-0.45, 0.45, z0 + 0.25, z1), 0.06)
}

/** A small faceted ball. */
function ball(p: Part, x: number, y: number, z: number, r: number, n: number) {
  const rings: V3[][] = []
  const m = Math.max(3, Math.round(n / 2))
  for (let i = 1; i < m; i++) {
    const t = -Math.PI / 2 + (Math.PI * i) / m
    const rr = r * Math.cos(t), zz = z + r * Math.sin(t)
    rings.push(Array.from({ length: n }, (_, k) => [x + rr * Math.cos((2 * Math.PI * k) / n), y + rr * Math.sin((2 * Math.PI * k) / n), zz] as V3))
  }
  loft(p, rings)
  const bot: V3 = [x, y, z - r], top: V3 = [x, y, z + r]
  for (let k = 0; k < n; k++) {
    const j = (k + 1) % n
    p.tri(rings[0][j], rings[0][k], bot)
    p.tri(rings[rings.length - 1][k], rings[rings.length - 1][j], top)
  }
}

// ---------------------------------------------------------------------------

async function writeModel(file: string, parts: Mat[], maxTris: number, maxBytes: number) {
  const used = parts.filter(({ part }) => part.triangles)
  let tris = used.reduce((t, { part }) => t + part.triangles, 0)
  tris += closeBacks(used, roomFor(tris, maxTris, writeGlb('St. Petri, Rostock', used).length, maxBytes))
  if (used.length > 6) throw new Error(`${file}: ${used.length} materials`)
  if (tris > maxTris) throw new Error(`${file}: ${tris} triangles, over ${maxTris}`)
  const glb = writeGlb('St. Petri, Rostock', used, {
    license: 'CC0-1.0',
    source: 'generators/rostock-petrikirche.ts',
    frame: 'Y up, -Z north, +X east, metres; origin at ground anchor',
  })
  if (glb.length > maxBytes) throw new Error(`${file}: ${glb.length} bytes, over ${maxBytes}`)
  await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
  console.log(`models/${file}: ${tris} triangles, ${glb.length} bytes`)
}

if (import.meta.main) {
  await writeModel('rostock-petrikirche.glb', build(false), 6500, 250_000)
  await writeModel('rostock-petrikirche.detail.glb', build(true), 40_000, 1_500_000)
}
