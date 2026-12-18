/**
 * St. Petri (Petrikirche), Rostock: original procedural geometry, CC0-1.0,
 * no textures.  bun generators/rostock-petrikirche.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/rostock-petrikirche.glb, the low model (<= 6,500 triangles);
 * - models/rostock-petrikirche.detail.glb, drawn from zoom 16 (<= 40,000):
 *   the blind niches split into twin whitewashed lights with their small
 *   openings, pointed-arch friezes, window tracery with transoms, the glazed checkerboard voussoirs of the
 *   portals, clerestory pilasters, aisle cornices, buttress set-offs, the
 *   portal steps, the turret slits, the spire's dormers and weathercock.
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
 * chapel with its west gable.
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
 *  - The small kitchen annex south of the tower, the south porch and the
 *    bell frame on the square are separate (or unmapped) buildings and are
 *    left out.
 *  - The close photos are perspective-corrected and stretch the spire's
 *    width; the spire's widths come from the two distant photos only.
 *
 * Night: the tower and spire are floodlit (Moahim's dusk photo): their
 * brick, copper and white panels carry _FLOODLIGHT. The windows are
 * `window` and glow.
 */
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
const CH_X0 = TX0, CH_X1 = TX1, CH_Y0 = TY1, CH_Y1 = ANY, CH_EAVE = 9.5, CH_RIDGE = 14.5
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
function prism(p: Part, ring: XY[], z0: number, z1: number, top = true, bottom = false) {
  const k = ring.length
  for (let i = 0; i < k; i++) {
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
  const c = u < m ? u1 - R : u0 + R // a left point lies on the arc centred on the right
  const dx = u - c
  return zs + Math.sqrt(Math.max(0, R * R - dx * dx))
}

/** A pointed window: panel, and `lights` lights divided by trim bars. */
function window(win: Part, bars: Part | null, f: Face, u: number, w: number, z0: number, zs: number, k: number, lights: number, transoms: number[] = [], seg = 6) {
  const u0 = u - w / 2, u1 = u + w / 2
  panel(win, f, arch(u0, u1, z0, zs, k, seg), 0.04)
  if (!bars || lights < 2) return
  const bw = 0.18
  for (let i = 1; i < lights; i++) {
    const x = u0 + (w * i) / lights
    const zt = archZ(u0, u1, zs, k, x) - 0.12
    panel(bars, f, [[x - bw / 2, z0], [x + bw / 2, z0], [x + bw / 2, zt], [x - bw / 2, zt]], 0.09)
  }
  for (const zt of transoms) panel(bars, f, [[u0 + 0.05, zt], [u1 - 0.05, zt], [u1 - 0.05, zt + 0.16], [u0 + 0.05, zt + 0.16]], 0.1)
}

// ---------------------------------------------------------------------------
// The church

export function build(detail: boolean): Mat[] {
  const brick = new Part(), ochre = new Part(), tile = new Part(), copper = new Part(), trim = new Part(), win = new Part()
  const seg = detail ? 8 : 5
  const bars = detail ? trim : null // in the low model mullions would read as pinstripes

  // --- Tower ---------------------------------------------------------------
  const tring = chamfered(TCX, TCY, THX, THY, 0.35)
  prism(ochre, tring, 0, T_LOW, false) // the base is the same brick, a shade redder only in the sun
  prism(ochre, tring, T_F1, T_F2A, false)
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
          panel(trim, f, arch(c - 0.24, c + 0.24, z0 + 0.18, z1 - 0.18 - 0.42, 1, 2), 0.18)
        }
      }

  // Middle stage: three tall blind arcades on the west, north and south. From
  // any distance each reads as one broad pale lancet niche between brick
  // piers; the detail model splits it into its twin whitewashed lights.
  for (const f of [tW, tS, tN]) {
    const hw = half(f) - 0.35
    const sp = (2 * hw) / 3
    for (let a = -1; a <= 1; a++) {
      const c = a * sp
      const aw = 2.3 // niche width; the piers between are as wide
      if (!detail) panel(trim, f, arch(c - aw / 2, c + aw / 2, 20.7, 33.9, 1, 3), 0.05)
      else {
        panel(ochre, f, arch(c - aw / 2, c + aw / 2, 20.7, 33.9, 1, seg), 0.02)
        for (const s of [-1, 1]) panel(trim, f, arch(c + s * 0.6 - 0.5, c + s * 0.6 + 0.5, 20.9, 33.2, 1, 4), 0.05)
        panel(trim, f, arch(c - 0.35, c + 0.35, 34.9, 35.6, 0.5, 3), 0.05) // the light in the head
      }
      // The niche's brick frame: a pointed rib round it.
      archRib(ochre, f, c - aw / 2 - 0.25, c + aw / 2 + 0.25, 20.5, 33.9, 1, 0.3, 0.14, detail ? seg : 3)
      // Small openings in the middle niche.
      if (detail && a === 0)
        for (const z of [22.6, 29.4]) for (const s of [-1, 1]) panel(win, f, arch(c + s * 0.6 - 0.18, c + s * 0.6 + 0.18, z, z + 1.1, 0.5, 3), 0.09)
    }
  }

  // Belfry: three pointed sound openings over white panels, all four faces.
  for (const f of [tW, tS, tN, tE]) {
    for (const u of [-2.8, 0, 2.8]) {
      panel(copper, f, arch(u - 0.6, u + 0.6, 44.2, 46.5, 0.62, seg), 0.05)
      panel(trim, f, rect(u - 0.6, u + 0.6, T_F2B + 0.25, 44.0).map(([a, b]) => [a, b] as XY), 0.05)
      archRib(brick, f, u - 0.78, u + 0.78, 44.0, 46.5, 0.62, 0.18, 0.1, detail ? seg : 3)
    }
  }

  // West front: the portal of glazed checkerboard brick, the west window and
  // the blind niches with white round-headed panels.
  {
    const f = tW
    const pz = 0.45
    panel(copper, f, arch(-3.3, 3.3, pz, 4.5, 1, seg), 0.05)
    panel(win, f, arch(-1.7, 1.7, 4.6, 4.7, 1, seg), 0.1)
    panel(copper, f, rect(-1.7, 1.7, pz, 4.6), 0.1)
    if (detail) {
      // Alternating glazed (dark) and plain voussoirs in three rings.
      checkerArch(brick, f, -3.3, 3.3, pz, 4.5, 0.53, 3, 0.07)
      panel(trim, f, rect(-1.75, 1.75, 4.5, 4.7), 0.13) // transom
      panel(brick, f, rect(-0.05, 0.05, pz, 4.5), 0.13) // meeting leaves
      for (let s = 0; s < 3; s++) faceBox(brick, f, -4.2 + s * 0.15, 4.2 - s * 0.15, pz - 0.15 * (3 - s), pz - 0.15 * (2 - s), 1.6 - s * 0.45, 0)
    }
    for (const s of [-1, 1])
      for (const u of [4.35, 5.95]) {
        const c = s * u
        if (detail) archRib(brick, f, c - 0.72, c + 0.72, 0.6, 8.2, 1, 0.16, 0.08, seg)
        panel(trim, f, arch(c - 0.5, c + 0.5, 1.8, 5.4, 0.5, seg), 0.05)
      }
    window(win, bars, f, 0, 3.0, 11.3, 14.8, 1, 3, detail ? [13.2] : [], seg)
    panel(copper, f, rect(-1.9, 1.9, 10.9, 11.3), 0.06)
    // South face: one tall lancet in the lower stage.
    window(win, detail ? bars : null, tS, 0, 1.8, 9.6, 14.6, 1, 2, [], seg)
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

  // South of the tower: the remains of an older west front, a low wall mass.
  {
    const r = rect(TX0, TX1, -8.4, TY0)
    prism(brick, r, 0, 11.5, false)
    quad(brick, [TX0, -8.4, 11.5], [TX1, -8.4, 11.5], [TX1, TY0, 13.2], [TX0, TY0, 13.2])
    poly(brick, [[TX0, -8.4, 0], [TX0, -8.4, 11.5], [TX0, TY0, 13.2], [TX0, TY0, 0]].map((v) => v as V3), [-1, 0, 0])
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
      const r = 0.18
      quad(tile, [xw, YC - r, zr - 0.05], [CX, YC - r, zr - 0.05], [CX, YC, zr + 0.16], [xw, YC, zr + 0.16])
      quad(tile, [CX, YC + r, zr - 0.05], [xw, YC + r, zr - 0.05], [xw, YC, zr + 0.16], [CX, YC, zr + 0.16])
    }
  }

  // Aisles: lean-to roofs from the clerestory down to the outer walls.
  for (const side of [-1, 1]) {
    const yo = side < 0 ? ASY : ANY, yi = side < 0 ? NS : NN
    const r = side < 0 ? rect(AX0, AX1, yo, yi) : rect(AX0, AX1, yi, yo)
    prism(brick, r, 0, A_EAVE, false)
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
    poly(tile, [[x1, yo, ze], [x1, yi, A_TOP], [x1, ye, ze]].map((v) => v as V3), [1, 0, 0])
    {
      // Dark friezes under the aisle and clerestory eaves.
      const f = face((AX0 + AX1) / 2, yo, 0, side)
      panel(copper, f, rect(-(AX1 - AX0) / 2, (AX1 - AX0) / 2, A_EAVE - 0.9, A_EAVE - 0.2), 0.06)
      // In detail, the sill string course (Kaffgesims) under the windows.
      if (detail) faceBox(copper, f, -(AX1 - AX0) / 2, (AX1 - AX0) / 2, 2.55, 2.9, 0.12, -0.05, 0.1)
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
        window(win, bars, fo, U(xc), 3.4, 6.6, 10.0, 1, 3, [], seg)
        doorway(copper, brick, win, fo, U(xc), 1.9, side < 0 ? 0.7 : 0.1, 4.4, detail, seg)
      } else window(win, bars, fo, U(xc), 3.4, 3.0, 10.0, 1, 3, [6.6], seg)
      window(win, bars, fi, U(xc), 2.6, 18.0, 22.3, 1, 2, [], seg)
      {
        // Clerestory pilaster strips between the windows.
        const xp = ends[b + 1]
        if (b < 3) faceBox(brick, fi, U(xp) - 0.4, U(xp) + 0.4, A_TOP - 0.3, N_EAVE - 1.0, 0.25)
      }
    }
    // Buttresses with weathered tops.
    for (const x of [...bl, AX1 - 0.4]) buttress(brick, fo, U(x), 1.3, 1.45, 11.6, 13.4, true)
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
      buttress(brick, f, 0, 1.2, 1.6, 17.0, 19.0, true)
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
    prism(copper, eav, 25.3, 25.6, false, true)
    loft(copper, [at(eav, 25.6), at(octagon(x, y, 0.03), 30.0)])
    if (detail) {
      prism(copper, octagon(x, y, 1.45), 24.3, 24.8, false, true)
      const out = y < 0 ? -1 : 1
      const f = face(x, y + out * 1.35, 0, out)
      for (const z of [8, 13, 18]) panel(win, f, arch(-0.14, 0.14, z, z + 1.2, 0.5, 2), 0.04)
    }
  }

  // --- North-west chapel ------------------------------------------------------
  {
    const r = rect(CH_X0, CH_X1, CH_Y0, CH_Y1)
    prism(brick, r, 0, CH_EAVE, false)
    const yc = (CH_Y0 + CH_Y1) / 2, ov = 0.3, hw = (CH_Y1 - CH_Y0) / 2 + ov
    const s = (CH_RIDGE - CH_EAVE) / ((CH_Y1 - CH_Y0) / 2)
    const ze = CH_EAVE - ov * s
    const x0 = CH_X0, x1 = CH_X1
    quad(tile, [x0, yc - hw, ze], [x1, yc - hw, ze], [x1, yc, CH_RIDGE], [x0, yc, CH_RIDGE])
    quad(tile, [x1, yc + hw, ze], [x0, yc + hw, ze], [x0, yc, CH_RIDGE], [x1, yc, CH_RIDGE])
    poly(tile, [[x0, CH_Y1, ze], [x1, CH_Y1, ze], [x1, yc + hw, ze], [x0, yc + hw, ze]].map((v) => v as V3), [0, 0, -1])
    // West gable wall.
    poly(brick, [[CH_X0, CH_Y1, CH_EAVE], [CH_X0, CH_Y0, CH_EAVE], [CH_X0, yc, CH_RIDGE]].map((v) => v as V3), [-1, 0, 0])
    const fw = face(CH_X0, yc, -1, 0)
    // Three stepped blind niches in the gable, two of them whitewashed.
    panel(trim, fw, arch(-1.65, -0.85, 9.2, 11.4, 1, 3), 0.05)
    panel(trim, fw, arch(-0.4, 0.4, 9.2, 12.6, 1, 3), 0.05)
    panel(trim, fw, arch(0.85, 1.65, 9.2, 11.4, 1, 3), 0.05)
    if (detail) {
      // Glazed checkerboard edging along the gable's rakes.
      const n = 9
      for (const sgn of [-1, 1])
        for (let i = 0; i < n; i++) {
          if (i % 2) continue
          const t0 = i / n, t1 = (i + 1) / n
          const uA = sgn * (3.65 * (1 - t0)), uB = sgn * (3.65 * (1 - t1))
          const zA = CH_EAVE + (CH_RIDGE - CH_EAVE) * t0, zB = CH_EAVE + (CH_RIDGE - CH_EAVE) * t1
          panel(copper, fw, sgn < 0 ? [[uA, zA - 0.5], [uB, zB - 0.5], [uB, zB], [uA, zA]] : [[uB, zB - 0.5], [uA, zA - 0.5], [uA, zA], [uB, zB]], 0.06)
        }
      prism(copper, rect(CH_X0 - 0.12, CH_X1, CH_Y0 + 0.01, CH_Y1 + 0.12), CH_EAVE - 0.9, CH_EAVE - 0.2, false, true)
    }
    // West window with checkerboard jambs, and the chapel's slender portal.
    window(win, bars, fw, 1.3, 2.0, 3.6, 7.0, 0.9, 2, [], seg)
    if (detail) checkerArch(brick, fw, 0.1, 2.5, 3.4, 7.0, 0.26, 2, 0.06, 0.9)
    doorway(copper, brick, win, fw, -1.9, 1.3, 0.35, 3.6, detail, seg)
    // North wall: broad four-light windows.
    const fn = face((CH_X0 + CH_X1) / 2, CH_Y1, 0, 1)
    for (const u of [-3.4, 3.2]) window(win, bars, fn, u, 3.4, 2.6, 6.6, 0.75, 4, [], seg)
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

/** A pointed rib (arch frame) standing proud of a face. */
function archRib(p: Part, f: Face, u0: number, u1: number, z0: number, zs: number, k: number, w: number, d: number, seg: number) {
  const outer = arch(u0 - w, u1 + w, z0, zs, k, seg), inner = arch(u0, u1, z0, zs, k, seg)
  // Both outlines share the same point layout: jambs, then the head.
  const n = outer.length
  const o = (q: XY) => fp(f, q[0], q[1], d), i = (q: XY) => fp(f, q[0], q[1], d)
  // Right jamb, head, left jamb as quads between the outlines (skip the sill edge 0-1).
  for (let k2 = 1; k2 < n; k2++) {
    const a = k2, b = (k2 + 1) % n
    if (b === 0) {
      quad(p, o(outer[a]), i(inner[a]), i(inner[0]), o(outer[0]), f.n)
      continue
    }
    quad(p, o(outer[a]), o(outer[b]), i(inner[b]), i(inner[a]), f.n)
  }
}

/** Concentric rings of alternating glazed and plain voussoirs round an arch. */
function checkerArch(p: Part, f: Face, u0: number, u1: number, z0: number, zs: number, w: number, rings: number, off: number, k = 1) {
  for (let r = 0; r < rings; r++) {
    const a0 = u0 + r * w, a1 = u1 - r * w
    const outer = arch(a0, a1, z0, zs, k, 8), inner = arch(a0 + w, a1 - w, z0, zs, k, 8)
    const n = outer.length
    // Head and jambs, every other block; the rings shift by one.
    for (let s = 1; s < n; s++) {
      if ((s + r) % 2) continue
      const b = (s + 1) % n
      if (b === 0) continue
      quad(p, fp(f, outer[s][0], outer[s][1], off), fp(f, outer[b][0], outer[b][1], off), fp(f, inner[b][0], inner[b][1], off), fp(f, inner[s][0], inner[s][1], off), f.n)
    }
    // Jamb blocks.
    const jb = 0.9
    for (let z = z0, j = 0; z < zs - 0.1; z += jb, j++) {
      if ((j + r) % 2) continue
      const zt = Math.min(zs, z + jb)
      panel(p, f, rect(a0, a0 + w, z, zt), off)
      panel(p, f, rect(a1 - w, a1, z, zt), off)
    }
  }
}

/** A side doorway: dark leaves, a glazed head, a frame. */
function doorway(dark: Part, frame: Part, win: Part, f: Face, u: number, w: number, z0: number, zs: number, detail: boolean, seg: number) {
  panel(dark, f, arch(u - w / 2 - 0.35, u + w / 2 + 0.35, z0, zs, 1, seg), 0.05)
  panel(win, f, arch(u - w / 2, u + w / 2, zs - 0.6, zs, 1, seg), 0.09)
  panel(dark, f, rect(u - w / 2, u + w / 2, z0, zs - 0.6), 0.09)
  if (detail) panel(frame, f, rect(u - w / 2, u + w / 2, zs - 0.72, zs - 0.6), 0.12)
}

/** A buttress against a face, with a weathered (sloped) top and, in detail, a set-off. */
function buttress(p: Part, f: Face, u: number, w: number, d: number, z1: number, zTop: number, detail: boolean) {
  if (!detail) {
    faceBox(p, f, u - w / 2, u + w / 2, 0, zTop, d, -0.05, zTop - z1)
    return
  }
  const zm = z1 * 0.55
  faceBox(p, f, u - w / 2, u + w / 2, 0, zm + 0.5, d, -0.05, 0.5)
  faceBox(p, f, u - w / 2 + 0.1, u + w / 2 - 0.1, zm, zTop, d - 0.35, -0.05, zTop - z1)
}

/** A small copper dormer on the skirt, its gable towards the face; `half` is the face's distance from the tower's axis. */
function dormer(copper: Part, win: Part, f: Face, half: number, detail: boolean) {
  // The skirt face lies about `half - 0.6` out at 48.6 and `half - 1.4` at 50.6.
  const w = 1.5, z0 = EAVE_T + 0.8, z1 = EAVE_T + 2.4, zr = EAVE_T + 3.4
  const d = half + 0.75, back = half - 1.5
  const P = (u: number, z: number, o: number) => fp(f, u, z, o - half)
  quad(copper, P(-w / 2, z0, d), P(w / 2, z0, d), P(w / 2, z1, d), P(-w / 2, z1, d), f.n)
  poly(copper, [P(-w / 2, z1, d), P(w / 2, z1, d), P(0, zr, d)], f.n)
  const l: V3 = [-f.U[0], -f.U[1], 0], r: V3 = [f.U[0], f.U[1], 0]
  quad(copper, P(-w / 2, z0, back), P(-w / 2, z0, d), P(-w / 2, z1, d), P(-w / 2, z1, back), l)
  quad(copper, P(w / 2, z0, d), P(w / 2, z0, back), P(w / 2, z1, back), P(w / 2, z1, d), r)
  const ov = 0.15
  quad(copper, P(-w / 2 - ov, z1 - 0.1, d + ov), P(0, zr, d + ov), P(0, zr, back), P(-w / 2 - ov, z1 - 0.1, back))
  quad(copper, P(0, zr, d + ov), P(w / 2 + ov, z1 - 0.1, d + ov), P(w / 2 + ov, z1 - 0.1, back), P(0, zr, back))
  const g: Face = { o: P(0, 0, d), U: f.U, n: f.n }
  panel(win, { ...g, o: [g.o[0], g.o[1], 0] }, detail ? arch(-0.45, 0.45, z0 + 0.25, z1 - 0.2, 0.5, 4) : rect(-0.45, 0.45, z0 + 0.25, z1), 0.04)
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
  const tris = used.reduce((t, { part }) => t + part.triangles, 0)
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
