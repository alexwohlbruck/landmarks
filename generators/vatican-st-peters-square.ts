/**
 * St. Peter's Square (Piazza San Pietro), Vatican City — original procedural
 * geometry, CC0-1.0.  bun generators/vatican-st-peters-square.ts
 *
 * Writes two levels of detail in the same frame and materials:
 * - models/vatican-st-peters-square.glb (low, under 6,500 triangles): the two
 *   colonnade arms with their front row at every column and the inner rows at
 *   every other one, the pavilions, the two straight wings, statues as blocks,
 *   the obelisk and the two fountains.
 * - models/vatican-st-peters-square.detail.glb (under 40,000): all four rows
 *   at the real radial spacing as round Tuscan columns with base and capital,
 *   the coffer beams, stepped stylobate, balustrades with pedestals, the 135
 *   OSM-mapped saints as small figures, coats of arms, pediments, the obelisk's
 *   lions and cross, and the fountains' tiers and spray.
 *
 * Map frame (mesh.ts): +x east, +y north, z up, metres, turned to BEARING
 * 358.4 (the ellipse's short axis, through the two "Centro del Colonnato" disc
 * nodes 10887698583 / 10887698589 and the two fountains, runs 1.6° west of
 * north). Origin: ANCHOR, 0.3 m from the obelisk's centre (way/799694267),
 * which is the ellipse's centre.
 *
 * Evidence
 * - OSM: colonnade arms relation/12043628 (north; members 149407291,
 *   998561075, 886719987) and way/149958437 (south), height 17/17.3,
 *   min_height 15; every column mapped as a 15 m building:part (305 of them)
 *   on a 0.2 m base part; the arms' gabled roof parts (ridge 21, eaves 17);
 *   Braccio di Costantino way/255907697 (+ parts 244095735, 244268553,
 *   244268555) and Braccio di Carlo Magno way/246418139, both height 17;
 *   the 135 saints as nodes (historic=memorial, height 22); the obelisk
 *   way/799694267 (obelisk:height 25.5) on its base way/23952126 (10.9 x
 *   10.6 m); the fountains way/244928138 (Maderno) and way/244928574
 *   (Bernini), pools of radius 4.6-5.4 m.
 * - Measured from OSM (my fits, model frame): the column rows are circular
 *   arcs about two centres on the short axis, (0.8, 30.8) and (0.8, -33.6),
 *   radii 65.6 / 72.0 / 78.5 / 84.9 m, columns on radial lines 3.65° apart
 *   from ±5.3° to ±63.7°, so the four rows line up seen from the discs; a
 *   middle pavilion projecting 2.3 m into the square at ±5.6°, end pavilions
 *   at 66.8-77°, 63-89 m out. Column positions, the pavilions, the wings'
 *   outlines, the statues, obelisk and fountains are all placed from OSM.
 * - Published: 284 columns and 88 pilasters in four rows, Tuscan order,
 *   column diameter growing from the inner to the outer row, the colonnade
 *   on three steps on an imperceptibly inclined plane, sheared floor to
 *   ceiling (it.wikipedia "Piazza San Pietro"); 140 saints 3.1 m tall
 *   (en.wikipedia); obelisk 25.5 m, about 41 m with base, lions and cross
 *   (en.wikipedia "St. Peter's Square", "Vatican obelisk"); fountains about
 *   8 m, octagonal base, granite basin, inverted upper bowl (it.wikipedia
 *   "Fontane di piazza San Pietro").
 * - Commons photos (daylight unless said):
 *   "St Peter's Square, Vatican City - April 2007.jpg" (Diliff, CC BY-SA 3.0, from the dome);
 *   "St. Peter's Square from the top of Michelangelo's Dome.jpg" (Alexandru Pisarenco, CC BY-SA 4.0);
 *   "Rome, Vatican, Italy, Saint Peter's Square as seen from Michelangelo dome.jpg" (Vyacheslav Argenberg, CC BY 4.0);
 *   "St Peter Square - view from Michelangelo's dome (July 2019).jpg" (Maksim Sokolov, CC BY-SA 4.0);
 *   "St. Peter's Square - north colonnade.jpg" (MrPanyGoff, CC BY-SA 4.0);
 *   "Panorama of Saint Peter's Square.jpg" (Jackzor, CC BY-SA 4.0, from the basilica steps);
 *   "0 Palazzo Apostolico - Piazza San Pietro (1).JPG" (Jean-Pol Grandmont, CC BY-SA 3.0, north arm and middle pavilion);
 *   "Vatikan, Petersplatz - Kolonnaden und Obelisk.jpg" (Dguendel, CC BY 3.0);
 *   "Colonnades in Saint Peter's Square 03.jpg" (John Samuel, CC BY-SA 4.0, columns and coffers);
 *   "Vatican City (VA), Petersplatz -- 2013 -- 4193.jpg" and "-- 3855.jpg" (Dietmar Rabich, CC BY-SA 4.0, statues, end pavilion);
 *   "Obelisque Saint Peter's square Vatican City.jpg" (Jebulon, CC0);
 *   "0 Fontana "Antica" (C. Maderno) - Piazza S. Pietro - Vatican (1).jpg" (Jean-Pol Grandmont, CC BY-SA 3.0);
 *   night: "Vatican City and St. Peter Square evening twilight aerial view.jpg" (lafiguradelpadre, CC BY 2.0),
 *   "The "ancient fountain" of St. Peter's Square at night.jpg" (Livioandronico2013, CC BY-SA 4.0).
 * - Terrain: Mapterhorn has no z14/z15 tiles here; at z13 the ground under the
 *   footprint is a plane to within 0.14 m: GROUND below, rising 0.83 m per 100 m
 *   westward and 1.64 m per 100 m southward. The colonnade, like the real one,
 *   is sheared onto that inclined plane floor to ceiling (every vertex lifted
 *   by the ground under it), so the model follows the DEM; the obelisk and
 *   fountains stand level on the ground at their centres.
 *
 * Estimated from the photos (scaled to OSM's 15-17.3 m and the statues' 22 m):
 * steps 0.6 m, columns 13.0 m with base and capital, diameters 1.45-1.65 m,
 * entablature 3.6 m (top 17.2), balustrade 1.7 m, pedestals 2.15 m, figures
 * 3.0 m, roof ridge 18.75 m (kept under the balustrade top: from the piazza
 * the roof doesn't show), pavilion attics 20.2 m and pediments 21 m (OSM
 * ridge). Wings: one window per pilaster bay, from the dome views only (no
 * licensed close photo of their piazza faces was found). Obelisk pedestal
 * stages and finial from Jebulon's photo; fountain tiers from Grandmont's.
 * Terrain: Mapterhorn has only z13 here. The obelisk platform is level and
 * stands 0.2 m over the plane fit (first step skirted 0.85 m down) so the
 * z13 bumps under it stay below its first step.
 * Entablature from p28 and the Samuel/Rabich close views: architrave to
 * 14.65 m, frieze set 0.8 m behind the cornice face (estimated), cornice
 * 15.9-17.2 m; balustrade as plinth, recessed baluster band and top rail.
 * Saints: about 1.3 m across the shoulders (a third of the column-to-rail
 * height in p28), robed, on 1.1 m pedestals.
 * Invented: the statues' four poses (arm raised, staff, book with flaring
 * robe, arm flung out), dealt round in a fixed order, not each saint's own.
 * Fountain water sheets are drawn as pale open skirts (an artistic choice).
 * Not modelled: the paving (travertine rays, disc foci and the compass rose
 * round the obelisk are ground the map draws; STYLE.md "Don't model the
 * ground"), the statues of Peter and Paul at the steps, the sagrato.
 * Look-only: none.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'

const BEARING = 358.4
const DEG = Math.PI / 180

// --- Ground: Mapterhorn z13 plane under the footprint (metres, map frame) ---
const ground = (x: number, y: number) => -0.008275 * x - 0.016376 * y

// --- Heights above the local ground ---
const STEP = 0.6 // top of the three steps
const COL = 13.6 // top of the abacus
const BEAM = 14.9 // underside of the ceiling between the coffer beams
const ARCH = 14.65 // top of the architrave
const CORNICE = 15.9 // underside of the cornice
const ENT = 17.2 // top of the entablature
const BAL = 18.9 // top of the balustrade
const PED = 19.35 // top of a statue's pedestal
const RIDGE = 18.75 // colonnade roof ridge, kept below the balustrade top so it hides from the piazza
const ATTIC = 20.2 // pavilion attics
const GABLE = 21.0 // pavilion pediment apex (OSM roof parts)
const FIG = 3.0 // a saint

// --- The arms ---
type Arm = { c: [number, number]; s: 1 | -1 }
const ARMS: Arm[] = [{ c: [0.8, 30.8], s: 1 }, { c: [0.8, -33.6], s: -1 }]
const ROWS = [65.6, 72.0, 78.5, 84.9]
const DIAM = [1.45, 1.52, 1.58, 1.65]
const LINES: number[] = []
for (let k = 0; k <= 16; k++) LINES.push(5.3 + 3.65 * k, -(5.3 + 3.65 * k))
LINES.sort((a, b) => a - b)
const MID = 5.6 // the middle pavilion spans ±MID
const PAV0 = 66.8, PAV1 = 77.0 // end pavilions span PAV0..PAV1 on either side
const R_IN = 64.15, R_OUT = 86.35 // cornice faces
const R_FRIEZE_IN = 64.95, R_FRIEZE_OUT = 85.55 // frieze faces: the cornice overhangs them 0.8 m
const R_PAV_IN = 62.6, R_PAV_OUT = 89.0

/** Plan point of an arm at radius r and bearing a (degrees from the arm's centre, outward). */
const at = (arm: Arm, r: number, a: number): [number, number] =>
  [arm.c[0] + r * Math.sin(a * DEG), arm.c[1] + arm.s * r * Math.cos(a * DEG)]

/** The wings, from OSM, with their west ends cut back where the basilica's bell-tower bases stand. */
type Wing = { inner: [number, number][]; outer: [number, number][]; annex: [number, number][] }
const WINGS: Wing[] = [
  { // Braccio di Costantino (north)
    inner: [[-76.0, 48.5], [-185.8, 53.2]],
    outer: [[-76.0, 58.2], [-185.8, 64.1]],
    annex: [[-185.8, 56.0], [-198.6, 56.0], [-198.6, 64.7], [-185.8, 64.1]],
  },
  { // Braccio di Carlo Magno (south)
    inner: [[-84.0, -50.2], [-187.5, -61.3]],
    outer: [[-84.0, -60.7], [-187.5, -74.1]],
    annex: [[-187.5, -62.3], [-187.5, -74.1], [-204.6, -76.4], [-204.5, -62.3]],
  },
]

// The 135 saints mapped in OSM (nodes 2514765540-2514765613 and neighbours), map frame.
const SAINTS: [number, number][] = [[-187.5,57.6],[-171.0,56.5],[-168.8,56.5],[-161.6,55.8],[-159.5,55.8],[-152.1,55.1],[-150.1,55.1],[-142.7,54.3],[-140.6,54.3],[-132.9,53.8],[-130.9,53.8],[-123.8,53.0],[-121.8,53.0],[-114.2,52.2],[-112.2,52.1],[-105.2,51.2],[-102.8,51.1],[-95.8,50.6],[-93.2,50.5],[-85.9,50.1],[-83.5,49.9],[-78.2,49.4],[-71.3,48.8],[-65.1,49.5],[-62.9,50.8],[-60.9,57.8],[-59.2,56.9],[-58.3,59.7],[-55.9,63.7],[-53.9,67.7],[-51.9,70.6],[-49.0,73.8],[-46.1,77.0],[-43.4,79.6],[-40.4,82.3],[-37.5,84.6],[-33.8,87.1],[-30.1,89.3],[-26.1,90.9],[-22.0,92.7],[-18.3,94.1],[-14.5,94.9],[-10.8,95.9],[-5.4,94.6],[-3.2,94.6],[3.3,94.4],[5.9,94.3],[7.5,96.4],[11.5,95.8],[15.9,94.8],[19.9,93.8],[23.6,92.6],[27.9,90.8],[31.6,89.0],[35.2,87.3],[38.9,84.9],[42.2,82.2],[45.4,79.4],[48.3,76.9],[51.4,73.8],[53.9,70.6],[56.1,67.3],[58.2,58.0],[58.3,63.4],[60.3,58.8],[61.5,49.9],[63.9,48.9],[81.5,55.8],[-188.9,-61.8],[-182.2,-61.2],[-179.8,-60.9],[-172.4,-60.3],[-170.1,-60.1],[-162.8,-59.4],[-160.6,-59.1],[-153.2,-58.4],[-151.0,-58.2],[-143.5,-57.0],[-141.3,-56.8],[-133.5,-56.3],[-131.4,-56.1],[-124.1,-55.5],[-122.0,-55.2],[-114.7,-54.5],[-112.4,-54.3],[-105.1,-53.7],[-102.9,-53.4],[-95.1,-52.6],[-93.0,-52.4],[-83.2,-51.1],[-78.4,-50.8],[-71.3,-50.0],[-66.1,-49.8],[-61.9,-59.8],[-59.3,-63.8],[-56.9,-67.3],[-54.4,-70.8],[-52.3,-74.0],[-46.0,-81.3],[-43.1,-83.8],[-39.8,-86.4],[-36.3,-89.0],[-32.8,-91.5],[-29.0,-93.5],[-25.3,-95.1],[-21.0,-96.8],[-17.0,-98.0],[-12.6,-99.0],[-8.7,-99.7],[-5.7,-97.7],[-5.0,-100.0],[-3.5,-97.8],[2.4,-98.0],[4.6,-97.9],[7.1,-100.2],[10.9,-99.6],[15.1,-98.8],[19.2,-97.8],[23.2,-96.5],[27.1,-95.0],[31.1,-93.0],[35.0,-90.7],[38.4,-88.7],[42.0,-86.1],[45.2,-83.7],[48.2,-80.3],[50.8,-77.4],[53.7,-73.8],[56.5,-70.4],[58.7,-66.6],[60.9,-63.4],[61.2,-58.0],[64.5,-49.9],[66.8,-48.8],[84.4,-55.7]]

const OBELISK: [number, number] = [0.32, -0.32]
const FOUNTAINS: [number, number][] = [[0.05, 59.0], [0.03, -60.0]]

// --- Geometry helpers ---
type Mats = { stone: Part; shade: Part; trim: Part; roof: Part; granite: Part; bronze: Part }
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const crs = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]

/** A sheared point: h metres above the ground at (x, y). */
const P = (x: number, y: number, h: number): V3 => [x, y, h + ground(x, y)]

/** A quad wound so its face points along `hint`. */
function face(p: Part, a: V3, b: V3, c: V3, d: V3, hint: V3) {
  const n = crs(sub(b, a), sub(c, a))
  if (dot(n, hint) >= 0) p.quad(a, b, c, d)
  else p.quad(a, d, c, b)
}
function tri(p: Part, a: V3, b: V3, c: V3, hint: V3) {
  const n = crs(sub(b, a), sub(c, a))
  if (dot(n, hint) >= 0) p.tri(a, b, c)
  else p.tri(a, c, b)
}
const UP: V3 = [0, 0, 1], DOWN: V3 = [0, 0, -1]
const unit = (v: V3): V3 => { const l = Math.hypot(...v) || 1; return [v[0] / l, v[1] / l, v[2] / l] }
const neg = (v: V3): V3 => [-v[0], -v[1], -v[2]]
/** The ground plane's normal (tops of sheared parts) and its opposite. */
const FLOOR = unit([0.008275, 0.016376, 1]), CEIL = neg(FLOOR)
/** A quad with per-corner normals; Part.tri winds it to agree with them. */
function quadN(p: Part, q: V3[], n: V3[]) {
  p.tri(q[0], q[1], q[2], undefined, undefined, undefined, [n[0], n[1], n[2]])
  p.tri(q[0], q[2], q[3], undefined, undefined, undefined, [n[0], n[2], n[3]])
}

/**
 * A solid of revolution standing level at (cx, cy) on base height `h0`:
 * `prof` runs up the outside as [radius, height] pairs; caps close it.
 */
function lathe(p: Part, cx: number, cy: number, h0: number, prof: [number, number][], n: number, rot = 0, capTop = true, capBottom = false) {
  const ring = (r: number, h: number) => Array.from({ length: n }, (_, i): V3 => {
    const t = rot + (i / n) * 2 * Math.PI
    return [cx + r * Math.cos(t), cy + r * Math.sin(t), h0 + h]
  })
  // each band's outward normal in the (r, z) plane; rings between two bands that turn
  // less than 60° share an averaged normal, so they weld into one smooth surface
  const bandN = prof.slice(0, -1).map(([r0, z0], k): [number, number] => {
    const [r1, z1] = prof[k + 1], nr = z1 - z0, nz = -(r1 - r0), l = Math.hypot(nr, nz) || 1
    return [nr / l, nz / l]
  })
  const joint = (k: number, side: number): [number, number] => {
    const own = bandN[k], other = bandN[k + side]
    if (!other || own[0] * other[0] + own[1] * other[1] < 0.5) return own
    const a = own[0] + other[0], b = own[1] + other[1], l = Math.hypot(a, b)
    return [a / l, b / l]
  }
  for (let k = 0; k < prof.length - 1; k++) {
    const [r0, z0] = prof[k], [r1, z1] = prof[k + 1]
    const A = ring(r0, z0), B = ring(r1, z1)
    const nr = z1 - z0, nz = -(r1 - r0)
    const lo = joint(k, -1), hi = joint(k, 1)
    const Nlo = (t: number): V3 => [Math.cos(t) * lo[0], Math.sin(t) * lo[0], lo[1]]
    const Nhi = (t: number): V3 => [Math.cos(t) * hi[0], Math.sin(t) * hi[0], hi[1]]
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n
      const t = rot + ((i + 0.5) / n) * 2 * Math.PI
      const hint: V3 = [Math.cos(t) * nr, Math.sin(t) * nr, nz]
      if (n >= 5) {
        // round: smooth normals, so the rings weld and the column shades round
        const ti = rot + (i / n) * 2 * Math.PI, tj = rot + (j / n) * 2 * Math.PI
        if (r0 < 1e-6) p.tri(A[i], B[j], B[i], undefined, undefined, undefined, [Nlo(t), Nhi(tj), Nhi(ti)])
        else if (r1 < 1e-6) p.tri(A[i], A[j], B[i], undefined, undefined, undefined, [Nlo(ti), Nlo(tj), Nhi(t)])
        else {
          p.tri(A[i], A[j], B[j], undefined, undefined, undefined, [Nlo(ti), Nlo(tj), Nhi(tj)])
          p.tri(A[i], B[j], B[i], undefined, undefined, undefined, [Nlo(ti), Nhi(tj), Nhi(ti)])
        }
        continue
      }
      if (r0 < 1e-6) tri(p, A[i], B[j], B[i], hint)
      else if (r1 < 1e-6) tri(p, A[i], A[j], B[i], hint)
      else face(p, A[i], A[j], B[j], B[i], hint)
    }
  }
  const top = prof[prof.length - 1], bot = prof[0]
  if (capTop && top[0] > 1e-6) { const R = ring(...top); for (let i = 1; i < n - 1; i++) tri(p, R[0], R[i], R[i + 1], UP) }
  if (capBottom && bot[0] > 1e-6) { const R = ring(...bot); for (let i = 1; i < n - 1; i++) tri(p, R[0], R[i], R[i + 1], DOWN) }
}

/** A level square block (half-sides hu along angle `rot`, hv across), from h0 to h1 above base `b`. */
function block(p: Part, cx: number, cy: number, b: number, hu: number, hv: number, h0: number, h1: number, rot: number, bottom = false, top = true) {
  const c = Math.cos(rot), s = Math.sin(rot)
  const pt = (u: number, v: number, h: number): V3 => [cx + u * c - v * s, cy + u * s + v * c, b + h]
  const corners: [number, number][] = [[hu, hv], [-hu, hv], [-hu, -hv], [hu, -hv]]
  for (let i = 0; i < 4; i++) {
    const [u0, v0] = corners[i], [u1, v1] = corners[(i + 1) % 4]
    const mu = (u0 + u1) / 2, mv = (v0 + v1) / 2
    face(p, pt(u0, v0, h0), pt(u1, v1, h0), pt(u1, v1, h1), pt(u0, v0, h1), [mu * c - mv * s, mu * s + mv * c, 0])
  }
  if (top) face(p, pt(hu, hv, h1), pt(-hu, hv, h1), pt(-hu, -hv, h1), pt(hu, -hv, h1), UP)
  if (bottom) face(p, pt(hu, hv, h0), pt(-hu, hv, h0), pt(-hu, -hv, h0), pt(hu, -hv, h0), DOWN)
}

/** Angles from a0 to a1 in about `step` degree steps. */
function angles(a0: number, a1: number, step: number) {
  const n = Math.max(1, Math.round(Math.abs(a1 - a0) / step))
  return Array.from({ length: n + 1 }, (_, i) => a0 + ((a1 - a0) * i) / n)
}

type Faces = { top?: boolean; bottom?: boolean; inner?: boolean; outer?: boolean; ends?: boolean }
/** A sheared annular sector of an arm between radii r0 < r1 and heights h0 < h1. */
function sector(p: Part, arm: Arm, a0: number, a1: number, r0: number, r1: number, h0: number, h1: number, step: number, f: Faces) {
  const A = angles(a0, a1, step)
  const pt = (r: number, a: number, h: number) => P(...at(arm, r, a), h)
  const rad = (a: number): V3 => { const [x, y] = at(arm, 1, a); return [x - arm.c[0], y - arm.c[1], 0] }
  for (let i = 0; i < A.length - 1; i++) {
    const a = A[i], b = A[i + 1], m = (a + b) / 2
    if (f.top) quadN(p, [pt(r0, a, h1), pt(r1, a, h1), pt(r1, b, h1), pt(r0, b, h1)], [FLOOR, FLOOR, FLOOR, FLOOR])
    if (f.bottom) quadN(p, [pt(r0, a, h0), pt(r1, a, h0), pt(r1, b, h0), pt(r0, b, h0)], [CEIL, CEIL, CEIL, CEIL])
    const oa = unit(rad(a)), ob = unit(rad(b)), ia = neg(oa), ib = neg(ob)
    if (f.inner) quadN(p, [pt(r0, a, h0), pt(r0, b, h0), pt(r0, b, h1), pt(r0, a, h1)], [ia, ib, ib, ia])
    if (f.outer) quadN(p, [pt(r1, a, h0), pt(r1, b, h0), pt(r1, b, h1), pt(r1, a, h1)], [oa, ob, ob, oa])
  }
  if (f.ends) for (const [a, sgn] of [[a0, -1], [a1, 1]] as [number, number][]) {
    const [x0, y0] = at(arm, 1, a), [x1, y1] = at(arm, 1, a + 0.5 * sgn)
    face(p, pt(r0, a, h0), pt(r1, a, h0), pt(r1, a, h1), pt(r0, a, h1), [x1 - x0, y1 - y0, 0])
  }
}

/** A gabled roof over an arm sector: eaves at r0 and r1 at height e, ridge along rm at height h. */
function archRoof(M: Mats, arm: Arm, a0: number, a1: number, r0: number, rm: number, r1: number, e: number, h: number, step: number, gables: boolean) {
  const A = angles(a0, a1, step)
  const pt = (r: number, a: number, z: number) => P(...at(arm, r, a), z)
  const rad = (a: number): V3 => { const [x, y] = at(arm, 1, a); return [x - arm.c[0], y - arm.c[1], 0] }
  for (let i = 0; i < A.length - 1; i++) {
    const a = A[i], b = A[i + 1]
    // slope normals turned with the arc, so the strips weld and shade as one smooth roof
    const k = (h - e) / Math.max(1e-6, rm - r0), k1 = (h - e) / Math.max(1e-6, r1 - rm)
    const nIn = (q: number): V3 => { const o = unit(rad(q)); return unit([-o[0] * k, -o[1] * k, 1]) }
    const nOut = (q: number): V3 => { const o = unit(rad(q)); return unit([o[0] * k1, o[1] * k1, 1]) }
    quadN(M.roof, [pt(r0, a, e), pt(rm, a, h), pt(rm, b, h), pt(r0, b, e)], [nIn(a), nIn(a), nIn(b), nIn(b)])
    quadN(M.roof, [pt(rm, a, h), pt(r1, a, e), pt(r1, b, e), pt(rm, b, h)], [nOut(a), nOut(a), nOut(b), nOut(b)])
  }
  if (gables) for (const [a, sgn] of [[a0, -1], [a1, 1]] as [number, number][]) {
    const [x0, y0] = at(arm, 1, a), [x1, y1] = at(arm, 1, a + 0.5 * sgn)
    tri(M.stone, pt(r0, a, e), pt(r1, a, e), pt(rm, a, h), [x1 - x0, y1 - y0, 0])
  }
}

/**
 * A smooth lofted solid with elliptical rings, level at (cx, cy) on base h0:
 * `prof` runs up as [half-width along u, half-depth along v, height]; u lies
 * along angle `rot`. A last ring of zero size closes it to a point. Normals
 * are taken from the neighbouring ring points, so everything welds.
 */
function loft(p: Part, cx: number, cy: number, h0: number, prof: [number, number, number][], n: number, rot: number, phase = 0) {
  const c = Math.cos(rot), s = Math.sin(rot)
  const rings = prof.map(([ru, rv, h]) => Array.from({ length: n }, (_, i): V3 => {
    const t = phase + (i / n) * 2 * Math.PI, u = ru * Math.cos(t), v = rv * Math.sin(t)
    return [cx + u * c - v * s, cy + u * s + v * c, h0 + h]
  }))
  const nrm = (k: number, i: number): V3 => {
    const R = rings[k], a = R[(i + n - 1) % n], b = R[(i + 1) % n]
    const lo = rings[Math.max(0, k - 1)][i], hi = rings[Math.min(rings.length - 1, k + 1)][i]
    let v = unit(crs(sub(b, a), sub(hi, lo)))
    const out = sub(R[i], [cx, cy, R[i][2]])
    if (dot(v, out) < 0) v = neg(v)
    return v
  }
  const N = rings.map((_, k) => Array.from({ length: n }, (_, i) => nrm(k, i)))
  for (let k = 0; k < rings.length - 1; k++) {
    const A = rings[k], B = rings[k + 1], closes = prof[k + 1][0] < 1e-6
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n
      if (closes) { p.tri(A[i], A[j], B[0], undefined, undefined, undefined, [N[k][i], N[k][j], UP]); continue }
      p.tri(A[i], A[j], B[j], undefined, undefined, undefined, [N[k][i], N[k][j], N[k + 1][j]])
      p.tri(A[i], B[j], B[i], undefined, undefined, undefined, [N[k][i], N[k + 1][j], N[k + 1][i]])
    }
  }
}

/** A square limb or staff from a to b, half-width r, with smooth corner normals and a closed far end. */
function limb(p: Part, a: V3, b: V3, r: number) {
  const d = unit(sub(b, a))
  let e = unit(crs(d, Math.abs(d[2]) > 0.9 ? [1, 0, 0] : UP))
  const f = crs(d, e)
  const corner = (k: number): V3 => { const t = (k / 4) * 2 * Math.PI + Math.PI / 4; return unit([e[0] * Math.cos(t) + f[0] * Math.sin(t), e[1] * Math.cos(t) + f[1] * Math.sin(t), e[2] * Math.cos(t) + f[2] * Math.sin(t)]) }
  const C = [0, 1, 2, 3].map(corner)
  const at = (o: V3, k: number): V3 => [o[0] + C[k][0] * r, o[1] + C[k][1] * r, o[2] + C[k][2] * r]
  for (let k = 0; k < 4; k++) {
    const j = (k + 1) % 4
    p.tri(at(a, k), at(a, j), at(b, j), undefined, undefined, undefined, [C[k], C[j], C[j]])
    p.tri(at(a, k), at(b, j), at(b, k), undefined, undefined, undefined, [C[k], C[j], C[k]])
  }
  p.tri(at(b, 0), at(b, 1), at(b, 2), undefined, undefined, undefined, [d, d, d])
  p.tri(at(b, 0), at(b, 2), at(b, 3), undefined, undefined, undefined, [d, d, d])
}

/** A Tuscan column standing on the steps at (x, y), level, with base and capital. */
function column(M: Mats, part: Part, x: number, y: number, d: number, detail: boolean, rot: number, plain = false) {
  const b = ground(x, y) + STEP, r = d / 2
  if (!detail) { lathe(part, x, y, b, [[r, -0.1], [r * 0.88, COL - STEP]], 5, rot, false); return }
  if (plain) {
    // the two middle rows, seen only between the outer ones: shaft and echinus
    lathe(part, x, y, b, [[0.5 * d, -0.05], [0.43 * d, 12.0], [0.62 * d, 12.45]], 6, rot, false)
    block(part, x, y, b, 0.66 * d, 0.66 * d, 12.45, COL - STEP + 0.05, rot, false, false)
    return
  }
  const n = 8
  block(part, x, y, b, 0.62 * d, 0.62 * d, -0.05, 0.4, rot)
  lathe(part, x, y, b, part === M.stone ? [[0.6 * d, 0.4], [0.5 * d, 0.75], [0.43 * d, 12.0], [0.62 * d, 12.45]] : [[0.52 * d, 0.4], [0.43 * d, 12.0], [0.62 * d, 12.45]], n, rot, false)
  block(part, x, y, b, 0.66 * d, 0.66 * d, 12.45, COL - STEP + 0.05, rot, true, false)
}

/** A saint on its pedestal: `b` is the pedestal's top above the ground at (x, y). */
let saintNo = 0
function saint(M: Mats, x: number, y: number, base: number, top: number, facing: number, detail: boolean) {
  const g = ground(x, y)
  const variant = (saintNo++ * 7 + 3) % 4
  if (!detail) {
    // the low model: pedestal and broad robed body, narrowing to the head (statues are a pixel or two at low zooms)
    const b0 = Math.min(top, BAL) - 0.2
    loft(M.trim, x, y, g, [[0.62, 0.5, b0], [0.62, 0.45, top + 2.15], [0, 0, top + FIG]], 4, facing, Math.PI / 4)
    return
  }
  block(M.trim, x, y, g, 0.55, 0.55, base, top, facing, false, false)
  const s = top + g
  const flare = variant === 2 ? 1.2 : 1
  // robe from the hem up: hips, chest, broad shoulders, neck, head
  loft(M.trim, x, y, s, [
    [0.6 * flare, 0.48 * flare, 0], [0.5, 0.39, 1.25], [0.66, 0.4, 2.05],
    [0.6, 0.36, 2.25], [0.2, 0.19, 2.32], [0.24, 0.24, 2.55], [0.19, 0.21, 2.82], [0, 0, 2.98],
  ], 6, facing)
  // arms and attributes: u along the balustrade, v toward the piazza
  const c = Math.cos(facing), sn = Math.sin(facing)
  const L = (u: number, v: number, h: number): V3 => [x + u * c - v * sn, y + u * sn + v * c, s + h]
  const side = saintNo % 2 ? 1 : -1
  if (variant === 0) {
    // one arm raised in blessing or holding up a cross
    limb(M.trim, L(0.55 * side, 0.05, 2.05), L(0.85 * side, 0.3, 3.05), 0.12)
    limb(M.trim, L(0.82 * side, 0.28, 2.8), L(0.9 * side, 0.35, 3.55), 0.05)
  } else if (variant === 1) {
    // a tall staff, crozier or palm held at the side
    limb(M.trim, L(0.78 * side, 0.2, 0), L(0.78 * side, 0.2, 3.45), 0.06)
    limb(M.trim, L(0.55 * side, 0.05, 2.0), L(0.74 * side, 0.22, 1.7), 0.12)
  } else if (variant === 2) {
    // a book or a model held before the chest, the robe flaring below
    block(M.trim, L(0, 0.48, 0)[0], L(0, 0.48, 0)[1], s, 0.32, 0.12, 1.5, 1.95, facing)
    limb(M.trim, L(-0.5, 0.05, 2.0), L(-0.25, 0.42, 1.6), 0.11)
  } else {
    // an arm flung out over the piazza, the cloak thrown back
    limb(M.trim, L(0.55 * side, 0.05, 2.05), L(1.05 * side, 0.5, 2.0), 0.12)
    limb(M.trim, L(-0.55 * side, 0.0, 2.05), L(-0.62 * side, 0.1, 1.2), 0.12)
  }
}

/** A coat of arms with the papal tiara, standing on an attic: (x, y) faces the direction `facing`. */
function arms(M: Mats, x: number, y: number, base: number, facing: number, detail: boolean) {
  const g = ground(x, y) + base
  if (!detail) { block(M.trim, x, y, g, 1.4, 0.45, 0, 3.4, facing); return }
  block(M.trim, x, y, g, 1.5, 0.5, 0, 0.5, facing)
  // shield: a lathe with four sides makes a lozenge, flattened by its block
  block(M.trim, x, y, g, 1.15, 0.35, 0.5, 2.3, facing)
  lathe(M.trim, x, y, g, [[1.15, 2.3], [0.5, 2.85]], 4, facing + Math.PI / 4, true)
  lathe(M.trim, x, y, g, [[0.45, 2.85], [0.42, 3.3], [0.36, 3.35], [0.33, 3.7], [0.12, 3.95]], 6, 0, true)
  // the two flanking figures (fame and a putto)
  for (const sgn of [-1, 1]) {
    const c = Math.cos(facing), s = Math.sin(facing)
    lathe(M.trim, x + c * 1.65 * sgn, y + s * 1.65 * sgn, g, [[0.34, 0], [0.3, 1.4], [0.18, 2.0], [0, 2.3]], 5, 0, false)
  }
}

// --- The colonnade arm ---
function arm(M: Mats, A: Arm, detail: boolean) {
  const step = detail ? 3.65 : 7.3
  const toward = (a: number) => { const [x, y] = at(A, 1, a); return Math.atan2(y - A.c[1], x - A.c[0]) } // radial angle in the plan
  const S = (r0: number, r1: number) => ({ r0, r1 })
  // Steps: three treads of 0.45 m (one slab in the low model), wider at the pavilions.
  const plans: Array<[number, number, number, number]> = [
    [-PAV1, -PAV0, R_PAV_IN - 0.4, R_PAV_OUT + 0.6],
    [-PAV0, -MID, 63.4, 87.0],
    [-MID, MID, 61.6, 87.0],
    [MID, PAV0, 63.4, 87.0],
    [PAV0, PAV1, R_PAV_IN - 0.4, R_PAV_OUT + 0.6],
  ]
  for (const [a0, a1, r0, r1] of plans) {
    const st = detail ? [0, 1, 2] : [2]
    for (const k of st) {
      const w = detail ? 0.45 * (2 - k) : 0.45
      // pull the tread ends in by the same width so steps wrap round the ends too
      const da = (w / ((r0 + r1) / 2)) / DEG
      const end = Math.abs(a0) === PAV1 || Math.abs(a1) === PAV1
      sector(M.stone, A, a0 - (a0 === -PAV1 ? da : 0), a1 + (a1 === PAV1 ? da : 0), r0 - w, r1 + w, -0.3, detail ? 0.2 * (k + 1) : STEP, step, { top: true, inner: true, outer: true, ends: end })
    }
  }

  // Columns: four rows on the radial lines; the low model keeps every line in the front row and every other one behind.
  LINES.forEach((a, li) => {
    ROWS.forEach((r, ri) => {
      if (!detail && (ri === 1 || ri === 2)) return
      const [x, y] = at(A, r, a)
      column(M, ri === 0 ? M.stone : M.shade, x, y, DIAM[ri], detail, toward(a), ri === 1 || ri === 2)
    })
  })
  // Pavilions: corner piers, paired columns, and the end face's two middle columns.
  for (const sgn of [-1, 1]) {
    for (const r of [63.6, 88.0]) for (const a of [PAV0 + 0.9, PAV1 - 0.9]) {
      const [x, y] = at(A, r, a * sgn)
      block(M.stone, x, y, ground(x, y), 1.1, 1.1, 0.4, COL, toward(a * sgn))
    }
    ROWS.forEach((r, ri) => {
      if (!detail && (ri === 1 || ri === 2)) return
      for (const a of detail ? [71.0, 73.1] : [72.0]) {
        const [x, y] = at(A, r, a * sgn)
        column(M, ri === 0 ? M.stone : M.shade, x, y, DIAM[ri] + 0.05, detail, toward(a * sgn), ri === 1 || ri === 2)
      }
    })
    for (const r of detail ? [ROWS[1], ROWS[2]] : []) {
      const [x, y] = at(A, r, (PAV1 - 0.9) * sgn)
      column(M, M.shade, x, y, DIAM[2], detail, toward(PAV1 * sgn), true)
    }
  }
  // Middle pavilion: two pairs of columns projecting into the square.
  for (const a of detail ? [-4.5, -2.9, 2.9, 4.5] : [-3.7, 3.7]) {
    const [x, y] = at(A, 63.4, a)
    column(M, M.stone, x, y, 1.5, detail, toward(a))
  }

  // Entablature.
  const fullEnds = { ends: true }
  if (detail) {
    // inner and outer bands: frieze faces, cornice overhang, ceiling between the beams
    for (const [a0, a1] of [[-PAV0, -MID], [MID, PAV0]] as [number, number][]) {
      // architrave (a little proud), then the frieze set back above it
      sector(M.stone, A, a0, a1, R_FRIEZE_IN - 0.15, 66.4, COL, ARCH, step, { inner: true, bottom: true, top: true })
      sector(M.stone, A, a0, a1, R_FRIEZE_IN, 66.4, ARCH, CORNICE, step, { inner: true })
      sector(M.stone, A, a0, a1, 84.1, R_FRIEZE_OUT + 0.15, COL, ARCH, step, { outer: true, bottom: true, top: true })
      sector(M.stone, A, a0, a1, 84.1, R_FRIEZE_OUT, ARCH, CORNICE, step, { outer: true })
      sector(M.shade, A, a0, a1, 66.4, 84.1, BEAM, CORNICE, step, { bottom: true })
      for (const r of [ROWS[1], ROWS[2]]) sector(M.shade, A, a0, a1, r - 0.7, r + 0.7, COL, BEAM, step, { bottom: true })
    }
    // radial coffer beams on every column line
    for (const a of LINES) {
      const [x0, y0] = at(A, 66.4, a), [x1, y1] = at(A, 84.1, a)
      const ux = (x1 - x0) / 17.7, uy = (y1 - y0) / 17.7, w = 0.45
      const q = (x: number, y: number, s: number, h: number) => P(x - uy * w * s, y + ux * w * s, h)
      face(M.shade, q(x0, y0, 1, COL), q(x1, y1, 1, COL), q(x1, y1, 1, BEAM), q(x0, y0, 1, BEAM), [-uy, ux, 0])
      face(M.shade, q(x0, y0, -1, COL), q(x1, y1, -1, COL), q(x1, y1, -1, BEAM), q(x0, y0, -1, BEAM), [uy, -ux, 0])
      face(M.shade, q(x0, y0, 1, COL), q(x1, y1, 1, COL), q(x1, y1, -1, COL), q(x0, y0, -1, COL), DOWN)
    }
    // cornice: the overhanging band all the way round, pavilions included
  } else {
    for (const [a0, a1] of [[-PAV0, -MID], [MID, PAV0]] as [number, number][])
      sector(M.stone, A, a0, a1, R_FRIEZE_IN, R_FRIEZE_OUT, COL, CORNICE, step, { inner: true, outer: true, bottom: true })
  }
  // cornice: an overhanging band with its soffit in shadow, so it casts a dark line over the frieze
  for (const [a0, a1] of [[-PAV0, -MID], [MID, PAV0]] as [number, number][]) {
    sector(M.trim, A, a0, a1, R_IN, R_FRIEZE_IN + 0.3, CORNICE, ENT, step, { inner: true, top: detail })
    sector(M.trim, A, a0, a1, R_FRIEZE_OUT - 0.3, R_OUT, CORNICE, ENT, step, { outer: true, top: detail })
    sector(M.shade, A, a0, a1, R_IN, R_FRIEZE_IN, CORNICE, ENT, step, { bottom: true })
    sector(M.shade, A, a0, a1, R_FRIEZE_OUT, R_OUT, CORNICE, ENT, step, { bottom: true })
  }
  // Pavilion entablatures, attics, roofs and pediments.
  for (const sgn of [-1, 1]) {
    const a0 = sgn > 0 ? PAV0 : -PAV1, a1 = sgn > 0 ? PAV1 : -PAV0
    sector(M.stone, A, a0, a1, R_PAV_IN + 0.5, R_PAV_OUT - 0.5, COL, CORNICE, step, { inner: true, outer: true, bottom: true, ends: true })
    sector(M.trim, A, a0 - 0.4, a1 + 0.4, R_PAV_IN, R_PAV_OUT, CORNICE, ENT, step, { inner: true, outer: true, top: true, ends: true })
    sector(M.shade, A, a0 - 0.4, a1 + 0.4, R_PAV_IN, R_PAV_OUT, CORNICE, ENT, step, { bottom: true })
    // the dedication inscription along the frieze
    sector(M.shade, A, a0 + 1.2, a1 - 1.2, R_PAV_IN + 0.45, R_PAV_IN + 0.6, ARCH + 0.2, CORNICE - 0.2, 3, { inner: true })
    sector(M.trim, A, a0, a1, R_PAV_IN + 0.2, R_PAV_IN + 2.2, ENT, ATTIC, 3, { inner: true, top: true, ends: true })
    archRoof(M, A, a0, a1, R_PAV_IN + 0.2, (R_PAV_IN + R_PAV_OUT) / 2, R_PAV_OUT, ENT, GABLE, 3, true)
    const [x, y] = at(A, R_PAV_IN + 1.0, ((PAV0 + PAV1) / 2) * sgn)
    arms(M, x, y, ATTIC, toward(((PAV0 + PAV1) / 2) * sgn) + Math.PI / 2, detail)
  }
  // Middle pavilion: projecting entablature and attic with the arms of Alexander VII.
  sector(M.stone, A, -MID, MID, 62.9, R_OUT - 0.6, COL, CORNICE, step, { inner: true, outer: true, bottom: true, ends: true })
  sector(M.trim, A, -MID - 0.3, MID + 0.3, 62.2, R_OUT, CORNICE, ENT, step, { inner: true, outer: true, top: true, ends: true })
  sector(M.shade, A, -MID - 0.3, MID + 0.3, 62.2, R_OUT, CORNICE, ENT, step, { bottom: true })
  sector(M.shade, A, -MID + 1.0, MID - 1.0, 62.75, 62.9, ARCH + 0.2, CORNICE - 0.2, 2, { inner: true })
  sector(M.trim, A, -MID + 0.3, MID - 0.3, 62.6, 64.8, ENT, ATTIC, 2, { inner: true, top: true, ends: true, outer: true })
  {
    const [x, y] = at(A, 63.6, 0)
    arms(M, x, y, ATTIC, toward(0) + Math.PI / 2, detail)
  }

  // Balustrades (statues stand on the inner one) and the roof between them.
  for (const [a0, a1] of [[-PAV0, -MID + 0.3], [MID - 0.3, PAV0]] as [number, number][]) {
    for (const [r0, r1] of [[64.55, 65.15], [85.35, 85.95]]) {
      if (detail) {
        // straight runs between every other column line; the arc sags 0.13 m between them
        sector(M.trim, A, a0, a1, r0, r1, ENT, ENT + 0.35, 7.3, { inner: true, outer: true, top: true })
        sector(M.shade, A, a0, a1, r0 + 0.14, r1 - 0.14, ENT + 0.35, BAL - 0.3, 7.3, { inner: true, outer: true })
        sector(M.trim, A, a0, a1, r0 - 0.05, r1 + 0.05, BAL - 0.3, BAL, 7.3, { inner: true, outer: true, top: true, bottom: true })
      } else {
        // only the faces that look out over the cornice; the roof side hides behind it
        const f = r0 < 70 ? { inner: true } : { outer: true }
        sector(M.trim, A, a0, a1, r0, r1, ENT, BAL, step, { top: true })
        sector(M.shade, A, a0, a1, r0, r1, ENT, BAL - 0.3, step, f)
        sector(M.trim, A, a0, a1, r0, r1, BAL - 0.3, BAL, step, f)
      }
    }
  }
  archRoof(M, A, -PAV0, PAV0, 65.15, 75.25, 85.35, ENT, RIDGE, step, false)
}

// --- The straight wings ---
function wing(M: Mats, W: Wing, detail: boolean) {
  const [i0, i1] = W.inner, [o0, o1] = W.outer
  const pts: [number, number][] = [i0, i1, o1, o0]
  const cxy = pts.reduce((s, q) => [s[0] + q[0] / 4, s[1] + q[1] / 4], [0, 0])
  prism(M.stone, pts, -0.3, COL, false)
  prism(M.stone, W.annex, -0.3, COL, true)
  // entablature band with cornice
  prism(M.stone, grow(pts, 0.35), COL, CORNICE, false, true)
  prism(M.trim, grow(pts, 0.85), CORNICE, ENT, true)
  prism(M.shade, grow(pts, 0.85), CORNICE, CORNICE + 0.01, false, true)
  prism(M.stone, grow(W.annex, 0.35), COL, ENT, true, true)
  // the inner face: pilasters and windows per bay
  const L = Math.hypot(i1[0] - i0[0], i1[1] - i0[1])
  const ux = (i1[0] - i0[0]) / L, uy = (i1[1] - i0[1]) / L
  let nx = -uy, ny = ux
  if ((cxy[0] - i0[0]) * nx + (cxy[1] - i0[1]) * ny > 0) { nx = -nx; ny = -ny } // n points out of the wing, into the square
  const bay = 4.75, n = Math.floor((L - 2) / bay)
  for (let k = 0; k <= n; k++) {
    const t = 1 + k * bay, x = i0[0] + ux * t, y = i0[1] + uy * t
    if (detail || k % 4 === 0) block(M.stone, x + nx * 0.2, y + ny * 0.2, ground(x, y), 0.65, 0.25, 0, COL, Math.atan2(uy, ux))
    if (k < n) {
      const wx = x + ux * bay / 2 + nx * 0.04, wy = y + uy * bay / 2 + ny * 0.04
      const g = ground(wx, wy)
      const q = (s: number, h: number): V3 => [wx + ux * s, wy + uy * s, g + h]
      face(M.shade, q(-0.95, 7.2), q(0.95, 7.2), q(0.95, 11.4), q(-0.95, 11.4), [nx, ny, 0])
      if (detail) face(M.shade, q(-0.8, 1.0), q(0.8, 1.0), q(0.8, 4.6), q(-0.8, 4.6), [nx, ny, 0])
    }
  }
  // balustrades and gabled roof
  const inset = (a: [number, number], b: [number, number], d: number): [number, number][] => {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), ex = -(b[1] - a[1]) / l, ey = (b[0] - a[0]) / l
    const s = ((cxy[0] - a[0]) * ex + (cxy[1] - a[1]) * ey) > 0 ? 1 : -1
    return [[a[0] + ex * d * s, a[1] + ey * d * s], [b[0] + ex * d * s, b[1] + ey * d * s]]
  }
  const [bi0, bi1] = inset(i0, i1, 0.2), [bj0, bj1] = inset(i0, i1, 0.8)
  const [bo0, bo1] = inset(o0, o1, 0.2), [bp0, bp1] = inset(o0, o1, 0.8)
  for (const q of [[bi0, bi1, bj1, bj0], [bo0, bo1, bp1, bp0]] as [number, number][][]) {
    prism(M.trim, q, ENT, ENT + 0.35, true)
    prism(M.shade, grow(q, -0.14), ENT + 0.35, BAL - 0.3, false)
    prism(M.trim, grow(q, 0.05), BAL - 0.3, BAL, true, detail)
  }
  const m0: [number, number] = [(i0[0] + o0[0]) / 2, (i0[1] + o0[1]) / 2], m1: [number, number] = [(i1[0] + o1[0]) / 2, (i1[1] + o1[1]) / 2]
  const R = (q: [number, number], h: number) => P(q[0], q[1], h)
  face(M.roof, R(bj0, ENT), R(bj1, ENT), R(m1, RIDGE + 0.3), R(m0, RIDGE + 0.3), UP)
  face(M.roof, R(m0, RIDGE + 0.3), R(m1, RIDGE + 0.3), R(bp1, ENT), R(bp0, ENT), UP)
  for (const [a, b, m, d] of [[bj0, bp0, m0, -1], [bj1, bp1, m1, 1]] as const) tri(M.stone, R(a, ENT), R(b, ENT), R(m, RIDGE + 0.3), [ux * d, uy * d, 0])
  // the annex's flat roof
  // (its top is the entablature prism's cap)
}

/** Grow a convex polygon outward by d. */
function grow(pts: [number, number][], d: number): [number, number][] {
  const c = pts.reduce((s, q) => [s[0] + q[0] / pts.length, s[1] + q[1] / pts.length], [0, 0])
  const n = pts.length
  return pts.map((p, i) => {
    const a = pts[(i + n - 1) % n], b = pts[(i + 1) % n]
    const off = (u: [number, number], v: [number, number]) => {
      const l = Math.hypot(v[0] - u[0], v[1] - u[1]); let ex = -(v[1] - u[1]) / l, ey = (v[0] - u[0]) / l
      if ((c[0] - u[0]) * ex + (c[1] - u[1]) * ey > 0) { ex = -ex; ey = -ey }
      return [ex, ey]
    }
    const [e1x, e1y] = off(a, p), [e2x, e2y] = off(p, b)
    const bx = e1x + e2x, by = e1y + e2y, k = (e1x * bx + e1y * by)
    return [p[0] + (bx / k) * d, p[1] + (by / k) * d] as [number, number]
  })
}

/** A sheared prism over a convex polygon. */
function prism(p: Part, pts: [number, number][], h0: number, h1: number, top: boolean, bottom = false) {
  const n = pts.length
  const c = pts.reduce((s, q) => [s[0] + q[0] / n, s[1] + q[1] / n], [0, 0])
  for (let i = 0; i < n; i++) {
    const a = pts[i], b = pts[(i + 1) % n]
    const m = [(a[0] + b[0]) / 2 - c[0], (a[1] + b[1]) / 2 - c[1]]
    face(p, P(a[0], a[1], h0), P(b[0], b[1], h0), P(b[0], b[1], h1), P(a[0], a[1], h1), [m[0], m[1], 0])
  }
  for (const [h, hint, on] of [[h1, UP, top], [h0, DOWN, bottom]] as [number, V3, boolean][]) {
    if (!on) continue
    for (let i = 1; i < n - 1; i++) tri(p, P(...pts[0], h), P(...pts[i], h), P(...pts[i + 1], h), hint)
  }
}

// --- Statues ---
function saints(M: Mats, detail: boolean) {
  for (const [sx, sy] of SAINTS) {
    if (sx < -76) {
      // on a wing's inner balustrade: snap to it
      const W = WINGS[sy > 0 ? 0 : 1], [i0, i1] = W.inner
      const L = Math.hypot(i1[0] - i0[0], i1[1] - i0[1]), ux = (i1[0] - i0[0]) / L, uy = (i1[1] - i0[1]) / L
      const t = Math.min(L - 0.8, Math.max(0.8, (sx - i0[0]) * ux + (sy - i0[1]) * uy))
      let nx = -uy, ny = ux
      const o = W.outer[0]
      if ((o[0] - i0[0]) * nx + (o[1] - i0[1]) * ny < 0) { nx = -nx; ny = -ny }
      const x = i0[0] + ux * t + nx * 0.5, y = i0[1] + uy * t + ny * 0.5
      saint(M, x, y, ENT, PED, Math.atan2(nx, -ny), detail)
      continue
    }
    const A = ARMS[sy > 0 ? 0 : 1]
    const dx = sx - A.c[0], dy = (sy - A.c[1]) * A.s
    const a = Math.atan2(dx, dy) / DEG, r = Math.hypot(dx, dy)
    const facing = Math.atan2(...(([x, y]) => [y - A.c[1], x - A.c[0]] as [number, number])(at(A, 1, a))) + Math.PI / 2
    if (Math.abs(a) < MID - 0.3 || Math.abs(a) > PAV0) {
      // on a pavilion attic
      const rr = Math.min(R_PAV_OUT - 1, Math.max(R_PAV_IN + 1.2, r))
      const [x, y] = at(A, rr, a)
      saint(M, x, y, ENT, ATTIC + 0.4, facing, detail)
    } else {
      const [x, y] = at(A, 64.85, a)
      saint(M, x, y, ENT, PED, facing, detail)
    }
  }
}

// --- Obelisk ---
function obelisk(M: Mats, detail: boolean) {
  const [x, y] = OBELISK
  const g = ground(x, y) + 0.2 // raised so the z13 bumps under the 11 m platform stay below its first step
  const rot = Math.PI / 4 // lathe squares: corners on the diagonals, faces square to the frame
  const sq = (h: number) => h * Math.SQRT2
  block(M.stone, x, y, g, 5.45, 5.3, -0.65, 0.45, 0)
  block(M.stone, x, y, g, 3.5, 3.5, -0.65, 0.85, 0) // footings run down to the ground so the map's base check finds them
  // pedestal: plinth, base moulding, die, cornice, then the upper die under the lions
  block(M.granite, x, y, g, 2.3, 2.3, -0.65, 1.45, 0)
  if (detail) block(M.granite, x, y, g, 2.12, 2.12, 1.45, 1.75, 0)
  block(M.granite, x, y, g, 1.95, 1.95, detail ? 1.75 : 1.45, 5.0, 0)
  if (detail) block(M.granite, x, y, g, 2.1, 2.1, 5.0, 5.25, 0, true)
  block(M.granite, x, y, g, 2.3, 2.3, detail ? 5.25 : 5.0, 5.7, 0, true)
  block(M.granite, x, y, g, 1.8, 1.8, 5.7, 7.6, 0)
  block(M.granite, x, y, g, 2.0, 2.0, 7.6, 8.0, 0, true)
  // the four bronze lions crouched at the corners carrying the obelisk, heads out
  block(M.bronze, x, y, g, 1.05, 1.05, 8.0, 9.4, 0)
  for (const [sx, sy] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
    const rot = Math.atan2(sy, sx)
    const cx = x + sx * 1.0, cy = y + sy * 1.0, hx = x + sx * 1.62, hy = y + sy * 1.62
    block(M.bronze, cx, cy, g, 0.85, 0.42, 8.0, 8.85, rot)
    if (detail) {
      block(M.bronze, hx, hy, g, 0.36, 0.48, 8.35, 9.35, rot) // mane
      block(M.bronze, x + sx * 1.95, y + sy * 1.95, g, 0.2, 0.26, 8.5, 9.05, rot) // muzzle
    } else block(M.bronze, hx, hy, g, 0.4, 0.45, 8.3, 9.3, rot)
  }
  lathe(M.granite, x, y, g, [[sq(1.35), 9.4], [sq(0.88), 34.9], [0, 35.9]], 4, rot, false)
  // bronze finial: the Chigi mounts and star, then the cross
  lathe(M.bronze, x, y, g, [[0.55, 35.9], [0.45, 36.4], [0.6, 36.9], [0.25, 37.5], [0.12, 38.2]], detail ? 8 : 4, 0, true)
  block(M.bronze, x, y, g, 0.12, 0.12, 38.2, 41.0, 0)
  block(M.bronze, x, y, g, 0.75, 0.12, 39.6, 39.85, 0, true)
}

// --- Fountains ---
/**
 * Maderno's fountain (and Fontana's copy): a round pool, an octagonal
 * pedestal, a stem carrying the broad lower bowl, then the upper bowl capped
 * by its inverted "mushroom", the water sheeting off both rims and a jet on
 * top. The sheets are drawn as pale open skirts in the statue stone.
 */
function fountain(M: Mats, [x, y]: [number, number], detail: boolean) {
  const g = ground(x, y) - 0.1
  const n = detail ? 20 : 10
  // pool rim: a ring wall; the water inside is the map's (OSM natural=water)
  lathe(M.shade, x, y, g, [[5.36, -0.2], [5.36, 0.8], [4.75, 0.8], [4.75, 0.3]], detail ? 28 : 14, 0, false)
  // octagonal pedestal with its cornice
  lathe(M.shade, x, y, g, detail ? [[1.55, 0.2], [1.55, 2.3], [1.75, 2.5], [1.0, 2.75], [0.8, 3.0]] : [[1.55, 0.2], [1.55, 2.4], [0.8, 3.0]], 8, Math.PI / 8, false)
  // lower bowl: a broad shallow dish on a short stem
  lathe(M.shade, x, y, g, detail ? [[0.8, 3.0], [2.4, 3.75], [2.85, 4.25], [2.6, 4.35]] : [[0.8, 3.0], [2.85, 4.3]], n, 0, false)
  // stem with the bronze-cast mascarons (as stone) up to the upper bowl
  lathe(M.shade, x, y, g, [[0.6, 4.2], [0.45, 5.2], [0.8, 5.5]], detail ? 10 : 6, 0, false)
  // upper bowl and its inverted-mushroom cap
  lathe(M.shade, x, y, g, detail ? [[0.8, 5.5], [1.85, 6.0], [1.95, 6.25], [1.55, 6.75], [0.85, 7.05], [0.35, 7.15]] : [[0.8, 5.5], [1.95, 6.2], [0.35, 7.15]], n, 0, false)
  // water: the sheet over the mushroom's rim falling into the lower bowl, then over the lower rim
  lathe(M.trim, x, y, g, [[1.98, 6.2], [2.12, 5.7], [2.2, 4.45]], n, 0, false)
  if (detail) lathe(M.trim, x, y, g, [[2.88, 4.25], [3.02, 3.6], [3.12, 0.75]], n, 0, false)
  // the jet
  lathe(M.trim, x, y, g, [[0.35, 7.1], [0.16, 8.4], [0, 9.2]], 6, 0, false)
}

function build(detail: boolean) {
  const M: Mats = { stone: new Part(), shade: new Part(), trim: new Part(), roof: new Part(), granite: new Part(), bronze: new Part() }
  for (const A of ARMS) arm(M, A, detail)
  for (const W of WINGS) wing(M, W, detail)
  saints(M, detail)
  obelisk(M, detail)
  for (const f of FOUNTAINS) fountain(M, f, detail)
  // put y = 0 at the lowest vertex (the steps' foot at the lowest ground)
  let lo = Infinity
  for (const p of Object.values(M)) for (let i = 1; i < p.pos.length; i += 3) lo = Math.min(lo, p.pos[i])
  for (const p of Object.values(M)) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] -= lo
  return M
}

/** Night: the colonnade is floodlit warm from the square and from its balustrade; roofs stay dark. */
const walls = (_p: V3, n: V3) => (n[2] > 0.7 ? 0.3 : n[2] < -0.5 ? 0.55 : 0.9)
function materials(M: Mats): Array<{ part: Part; material: MaterialSpec }> {
  return [
    { part: M.stone, material: { ...finish('travertine', 0xe6d8bf), floodlight: walls } },
    { part: M.shade, material: { ...finish('travertine-shade', 0xb8a78b), floodlight: () => 0.6 } },
    { part: M.trim, material: { ...finish('statue-travertine', 0xf0e6d4), floodlight: () => 0.9 } },
    { part: M.roof, material: finish('colonnade-roof', 0xa88f73) },
    { part: M.granite, material: { ...finish('obelisk-granite', 0xc8b296), floodlight: walls } },
    { part: M.bronze, material: { ...finish('bronze', 0x66705a, 0.6), floodlight: () => 0.5 } },
  ]
}

async function write(file: string, parts: Array<{ part: Part; material: MaterialSpec }>, maxTris: number, maxBytes: number) {
  const triangles = parts.reduce((t, { part }) => t + part.triangles, 0)
  if (process.env.SQ_DEBUG) console.log(parts.map(({ part, material }) => `${material.name} ${part.triangles}`).join(", "))
  const glb = writeGlb("St. Peter's Square", parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: BEARING, elevation: 0,
  })
  console.log(`${file}: ${triangles} triangles, ${glb.length} bytes`)
  if (triangles > maxTris) throw new Error(`${file}: triangle budget exceeded: ${triangles}`)
  if (glb.length > maxBytes) throw new Error(`${file}: size budget exceeded: ${glb.length} bytes`)
  await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
}

if (import.meta.main) {
  await write('vatican-st-peters-square.glb', materials(build(false)), process.env.SQ_DEBUG ? 1e9 : 6500, process.env.SQ_DEBUG ? 1e9 : 250_000)
  await write('vatican-st-peters-square.detail.glb', materials(build(true)), process.env.SQ_DEBUG ? 1e9 : 40_000, process.env.SQ_DEBUG ? 1e9 : 1536 * 1024)
}
