/**
 * Domkirche St. Marien (Mariendom), Hamburg-St. Georg: the Catholic
 * cathedral, built 1890-93 to Arnold Güldenpfennig's design. A neo-Romanesque
 * brick gallery basilica (Emporenbasilika) with a transept, a short choir and
 * a semicircular apse at the north-east end, and a twin-tower west front: two
 * square brick towers, each crowned by four gables and an octagonal spire
 * rising out of them, round stair turrets with conical caps on their outer
 * sides, and between them the central gable with the rose window and the
 * gabled porch.
 *
 * Frame: y along the church's axis towards the apse, x across it (towards
 * the south-east), metres; origin on the OSM outline's centroid. Placement
 * bearing 46: the axis points 46 degrees east of north (from the outline's
 * long edges, which turned into this frame come out square to within 0.1 m).
 *
 * Sources:
 * - OSM way/362942071 (the outline: building=cathedral, Wikidata Q573491) and
 *   its building:parts: the nave and choir (way/362808396, height 31.5, roof
 *   height 8), the transept (way/362792050, 31.5/8), the aisles
 *   (way/362831072, 21.5/8, a hipped block over the whole plan), the apse
 *   (way/362831077), the towers (way/362807109, way/362808394, 39), their
 *   gable crowns (way/362832535 ... 538, 45) and spires (way/362807108,
 *   way/362808395, 64, roof height 25), the stair turrets (way/362942073,
 *   way/844728225, tagged 8).
 * - Freie und Hansestadt Hamburg, LGV, Datenlizenz Deutschland Namensnennung
 *   2.0 (dl-de/by-2-0): the 2024 true orthophoto (DOP, 20 cm) for the plan,
 *   the roofs' shapes and colours (grey slate, the spires brown); the LoD2-DE
 *   model's measured height of the church (31.6 m, gabled; ground 5.8,
 *   top 37.8 m DHHN2016). Only its numbers are used. LoD2 cuts the towers off.
 * - Wikidata Q573491: height 64 m.
 * - de.wikipedia "St. Marien-Dom (Hamburg)": a three-aisled gallery basilica
 *   with transept, choir and round apse facing north-east; five choir
 *   windows.
 * - Photos (Wikimedia Commons):
 *   - "External view of Mariendom, Hamburg 01" to "07", John Samuel,
 *     CC BY-SA 4.0 (2024: the west front, near square on; the portals, the
 *     porch, the lozenge friezes, the rose, the central gable's arcade);
 *   - "Domkirche St. Marien in Hamburg-St. Georg Ansicht Südost",
 *     "... Seitenansicht Süd, Am Mariendom 1", "... Chor", "... Kirchenschiff
 *     Nordseite", Pauli-Pirat, CC BY-SA 4.0 (2019: the south side and tower,
 *     the turret and its cap under the upper frieze, the apse with its
 *     arcade band and the hipped side blocks, the north aisle's two window
 *     rows and the north transept);
 *   - "Am Mariendom, St. Marien-Dom von Südosten-0001" and "-0002",
 *     Jautaealis, CC BY-SA 4.0 (2022, in sun: the colours, the south
 *     transept's rose and gable lights, the clerestory pairs);
 *   - "Domsakristei und Apsis", GeoTrinity, CC BY-SA 3.0 (from the east: the
 *     transept, the choir, the apse and its roof);
 *   - "2013-06-08 Projekt Heißluftballon - Highflyer DSCF7747", Martina Nolte,
 *     CC BY-SA 3.0 de, and "Phb dt 8250 Dom St Marien", Dirtsc, CC BY-SA 3.0
 *     (telephoto from afar, near level: the tower stages, the gables and the
 *     spires were scaled off them);
 *   - "Hamburg Kathedrale St. Maria Front 2", Zairon, CC0.
 *
 * Heights (metres above the lowest ground):
 * - Measured (LoD2): the ridge of nave, choir and transept, 31.6 (OSM 31.5).
 * - Published: 64 to the cross (Wikidata; OSM's spire part 64).
 * - Scaled from the two telephoto views (Nolte, Dirtsc), on the tower's
 *   width (7.3 m, OSM) and checked against the ridge (31.6) and the cross
 *   (64): the towers' cornice 38.5 (OSM 39), the gables' apexes 44.8 (OSM 45),
 *   the spire's tip 62 under a 2 m ball and cross, the upper lozenge frieze
 *   24.4-25.0 (the central gable's foot), the towers' courses at 31.9 and
 *   35.4 and their window stages.
 * - OSM: the nave's and transept's eave 23.6 (31.5 less the 8 m roof).
 * - Estimated from the photos: the lower frieze 7.0-7.5 (over the portals;
 *   the turrets' course lines up with it), the west rose (centre 19.1, 5.9 m
 *   across with its ring) and the transept roses (centre 17.0), the stair
 *   turrets 21.8 with their caps to 24.2 (OSM tags 8; every photo shows the
 *   cap just under the upper frieze), the aisles' eave 13.5 (OSM's aisle
 *   part, 21.5 less 8) and their lean-to roofs to 17 under the clerestory,
 *   the slates' lower edge at one level (22.9) round nave, transept, choir
 *   and apse, the apse roof's apex 29.4, 2.2 m under the choir gable's (its
 *   top stands at about three quarters of the gable's height in the "Chor"
 *   and "Domsakristei" photos), the side blocks by the apse (eave 9.5,
 *   hipped at 52 deg, windows 5.9-8.3 close under the eave), every window
 *   and door.
 * - A camera fit of the near-frontal photo (John Samuel 02) put the upper
 *   frieze near 20 m, the telephotos near 25; the telephotos were preferred,
 *   so the west front's middle heights (rose, lower stages) are the least
 *   certain numbers here.

 * Colours (sampled in sun and overcast, pulled to the palette's lightness):
 * the brick is a warm red (#be9072 in sun, #ae826c overcast), brighter than
 * the older Hauptkirchen; the roofs are grey slate (#939393 in sun; OSM tags
 * them green, #5b9481, which no photo or the orthophoto shows); the spires and
 * the gables' little roofs are a dark brown-grey metal (#686461 in sun,
 * #6a5d58 overcast), not verdigris; the portals' jambs and the friezes'
 * lozenges are pale stone; the doors dark wood; the crosses gilt.
 *
 * Features (from the photos):
 * - The twin towers (both models): square brick shafts with the lozenge
 *   friezes, the two courses, the window stages (an arched window over the
 *   side portal and a pair under the upper frieze on the front; above it on
 *   every face a small light and a twin window in each of two blind arches,
 *   two twin windows, four lights under the cornice), the cornice; the four gables with copings, the
 *   gables' cross roofs and the octagonal spire rising out of them, its
 *   corners on the gables' ridges; ball and cross. The south tower's gables
 *   carry a ring of four discs; the north tower's front gable two small
 *   lights and its other gables a wheel window (the north-west and north-east
 *   gables are not seen in any photo). Lucarnes on the spires: one row (low),
 *   two staggered rows (detail). Detail: lisenes at the corners, the blind
 *   arcades, the twin windows' mullions, small lights at the gables' feet
 *   and apexes.
 * - The round stair turrets (both): on the towers' outer faces, a course at
 *   the lower frieze, small lights, the conical slate caps.
 * - The west front (both): the central bay with the rose window (tracery in
 *   the detail model), the white blind arcade over the porch, the central
 *   gable with its three stepped lights and cross; the gabled porch with the
 *   main portal and the two tower portals, stone jambs and arches, dark doors.
 *   The lozenge friezes: pale bands (low), brick bands with white lozenges
 *   (detail).
 * - Nave and aisles (both): the clerestory with a pair of round-headed
 *   windows a bay, the lean-to aisle roofs, the aisles' two window rows
 *   (gallery basilica); detail: lisenes between the bays, the gallery course.
 * - The transept (both): gables, the large roses (tracery in the
 *   detail model), two small lights in each gable, windowless side walls with
 *   a two-stage buttress each ("Domsakristei", "Chor" and "Kirchenschiff
 *   Nordseite" photos); detail: corner lisenes, a slit in each gable.
 * - Roof edges (both): no parapets. The slates pass over the gables as a thin
 *   dark verge and end in a dark gutter, on a brick cornice in the detail
 *   model. Only the choir's east gable shows brick between two roofs: a strip
 *   over the lower apse roof, widest at the top and gone at the eaves.
 * - The choir and apse (both): the choir's east gable over the apse roof, the
 *   semicircular apse (a true half circle) with its sill course, five tall
 *   windows, a buttress on the choir wall on either side, the white
 *   blind-arcade band under the eaves and the half-cone
 *   roof; the lean-to choir aisles and the hipped side blocks by the apse.
 * - Omitted: the Domsakristei and atrium of 2008 that wrap the south and east
 *   sides (a separate building in OSM, way/245072727), the neighbouring
 *   parish buildings (separate), the banner, lamps and signs; the interior.
 * - Night (planned; no licensed night photo was found): the towers and the
 *   west front floodlit, fading up the spires; the windows and roses glow.
 *
 * Ground: the map's terrain (Mapterhorn) under the outline rises from 0.3 m
 * at the west front to 4.9 m on the north; the city's survey shows level
 * ground round the church. The street datum stands LIFT = 1 m over y = 0,
 * the smallest that clears every window on the high side; the walls run down
 * to y = 0 in their brick and the portals get steps to the drawn ground,
 * where the real ones are level with the square.
 *
 * Doubts: the north side is seen only at its west end; the north tower's
 * north-west and north-east gables and the side blocks' outer faces are not
 * seen; the aisles' eave and the turrets' height are estimates; the photos
 * show the spires' metal brown-grey in some lights and near silver in strong
 * sun.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

type XY = [number, number]

// ===== Plan ==================================================================
const FY = -25.4 // the west front
const TY1 = -18.1 // the towers' east faces
const TX0 = 4.3, TX1 = 11.6, TCX = 7.95, TCY = -21.75, TH = 3.65 // the towers (mirrored in x)
const NX = 5.35 // the nave's walls
const AX = 11.6 // the aisles' outer walls
const TRX = 12.9, TRY0 = 2.2, TRY1 = 14.0, TRYC = 8.1 // the transept
const CHY = 20.0, APY = 20.75, APR = 5.35 // the choir's east gable, the apse
const ANX0 = 4.6, ANX1 = 12.8, ANY0 = 18.8, ANY1 = 25.2 // the side blocks by the apse
const TUX = 11.3, TUR = 2.35 // the stair turrets

// ===== Heights ===============================================================
const F1 = 7.0 // the lower lozenge frieze
const F2 = 24.4 // the upper lozenge frieze
const C1 = 31.9, C2 = 35.4 // the towers' courses
const ROSE = 19.1 // the west rose's centre
const TROSE = 17.0 // the transept roses' centres
const AE = 13.5, AT = 17.0 // the aisles' eave and the lean-to's top
const NE = 23.6, RR = 31.6 // eave and ridge of nave, choir and transept
const TB = 38.5, TG = 44.8, SP = 62.0, CROSS = 64.0 // tower cornice, gables, spire, cross
const APX = 29.4 // the apse roof's apex, 2.2 m under the choir gable's
const ANE = 9.5 // side blocks' eave
const TUE = 21.8, TUC = 24.2 // turrets: wall top, cap tip

const KN = (RR - NE) / NX // nave roof slope
const KT = (RR - NE) / (TRY1 - TRYC) // transept roof slope
const KG = (TG - TB) / TH // the tower gables' slope
const KA = (AT - AE) / (AX - NX) // the aisles' lean-to
const OV = 0.45, ZE = NE - OV * KN // the overhang, and the one level of the slates' lower edge round nave, transept, choir and apse
const OT = (NE - ZE) / KT // the transept's overhang, which brings its edge to the same level
const APE = 23.3 // the apse wall's top, under its roof
const KS = 1.3, OS = 0.4 // the side blocks' roofs
const LIFT = 1 // the street datum over y = 0 (see Ground)

/** A roof plane h = c + gx x + gy y. */
type Plane = { c: number; gx: number; gy: number }
const ph = (P: Plane, p: XY) => P.c + P.gx * p[0] + P.gy * p[1]

function build(detail: boolean) {
  const brick = new Part()
  const slate = new Part()
  const spire = new Part() // spires, the gables' roofs, the doors
  const stone = new Part()
  const gilt = new Part()
  const win = new Part()
  const seg = detail ? 16 : 12
  const steps: (() => void)[] = [] // the portals' steps, built from y = 0 after the lift

  /** A planar polygon, wound to face `out`. */
  function poly(part: Part, q: V3[], out: V3) {
    let n: V3 = [0, 0, 0]
    q.forEach((a, i) => {
      const b = q[(i + 1) % q.length]
      n = [n[0] + (a[1] - b[1]) * (a[2] + b[2]), n[1] + (a[2] - b[2]) * (a[0] + b[0]), n[2] + (a[0] - b[0]) * (a[1] + b[1])]
    })
    const pts = n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0 ? [...q].reverse() : q
    for (let i = 1; i < pts.length - 1; i++) {
      const [a, b, c] = [pts[0], pts[i], pts[i + 1]]
      const area = Math.hypot((b[1] - a[1]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[1] - a[1]), (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]), (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]))
      if (area > 1e-6) part.tri(a, b, c)
    }
  }
  /** Both sides: roofs, whose overhangs are seen from below. */
  const poly2 = (part: Part, q: V3[]) => { poly(part, q, [0, 0, 1]); poly(part, q, [0, 0, -1]) }

  /** A vertical prism over a convex counter-clockwise ring. */
  function prism(part: Part, ring: XY[], h0: number, h1: number, top: Part | null = part, bottom: Part | null = null) {
    ring.forEach((a, i) => {
      const b = ring[(i + 1) % ring.length]
      poly(part, [[a[0], a[1], h0], [b[0], b[1], h0], [b[0], b[1], h1], [a[0], a[1], h1]], [b[1] - a[1], a[0] - b[0], 0])
    })
    if (top) poly(top, ring.map(([x, y]): V3 => [x, y, h1]), [0, 0, 1])
    if (bottom) poly(bottom, ring.map(([x, y]): V3 => [x, y, h0]), [0, 0, -1])
  }
  /** The flat ring between a convex ring and the same ring grown, at height h, facing up or down. */
  function ringCap(part: Part, inner: XY[], outer: XY[], h: number, up = true) {
    inner.forEach((a, i) => {
      const j = (i + 1) % inner.length
      poly(part, [[a[0], a[1], h], [outer[i][0], outer[i][1], h], [outer[j][0], outer[j][1], h], [inner[j][0], inner[j][1], h]], [0, 0, up ? 1 : -1])
    })
  }
  /** A band round a convex ring: proud by `d`, closed above and below. */
  function band(part: Part, ring: XY[], h0: number, h1: number, d: number) {
    const g = grow(ring, d)
    prism(part, g, h0, h1, null)
    ringCap(part, ring, g, h1, true)
    ringCap(part, ring, g, h0, false)
  }
  const rect = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
  /** A box section (d0..d1 out of the wall, h0..h1) swept along a wall line, the outside on its right, mitred at the corners and closed at both ends. */
  function run(part: Part, path0: XY[], d0: number, d1: number, h0: number, h1: number, mirror = false) {
    const path = mirror ? path0.map(([x, y]): XY => [-x, y]).reverse() : path0
    const nor = path.slice(0, -1).map((a, i): XY => { const b = path[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, (a[0] - b[0]) / l] })
    const at = (i: number, d: number): XY => {
      const n = nor[Math.max(0, i - 1)], m = nor[Math.min(nor.length - 1, i)], k = d / (1 + n[0] * m[0] + n[1] * m[1])
      return [path[i][0] + (n[0] + m[0]) * k, path[i][1] + (n[1] + m[1]) * k]
    }
    const V = ([x, y]: XY, h: number): V3 => [x, y, h]
    for (let i = 0; i < path.length - 1; i++) {
      const [a, b, c, e] = [at(i, d0), at(i + 1, d0), at(i + 1, d1), at(i, d1)], n = nor[i]
      poly(part, [V(e, h0), V(c, h0), V(c, h1), V(e, h1)], [n[0], n[1], 0])
      if (d0 > 0) poly(part, [V(a, h0), V(b, h0), V(b, h1), V(a, h1)], [-n[0], -n[1], 0])
      poly(part, [V(a, h1), V(b, h1), V(c, h1), V(e, h1)], [0, 0, 1])
      poly(part, [V(a, h0), V(b, h0), V(c, h0), V(e, h0)], [0, 0, -1])
    }
    for (const [i, sg] of [[0, 1], [path.length - 1, -1]]) {
      const n = nor[Math.min(i, nor.length - 1)], [a, e] = [at(i, d0), at(i, d1)]
      poly(part, [V(a, h0), V(e, h0), V(e, h1), V(a, h1)], [n[1] * sg, -n[0] * sg, 0])
    }
  }
  /** An eave: a dark gutter on the slates' lower edge (level ze, overhang ov) and, in the detail model, the brick cornice under it. */
  const eaves = (path: XY[], ze: number, ov: number, cornice: XY[] | null = path) => {
    for (const mirror of [false, true]) {
      run(slate, path, 0.2, ov + 0.11, ze - 0.2, ze + 0.03, mirror)
      if (detail && cornice) run(brick, cornice, 0, 0.24, ze - 0.5, ze - 0.1, mirror)
    }
  }
  const ngon = (cx: number, cy: number, r: number, n: number, phase = 0): XY[] =>
    Array.from({ length: n }, (_, i) => [cx + r * Math.cos(phase + 2 * Math.PI * i / n), cy + r * Math.sin(phase + 2 * Math.PI * i / n)] as XY)
  /** Clip a convex polygon to f(p) <= 0, f linear. */
  const clip = (pts: XY[], f: (p: XY) => number) => {
    const res: XY[] = []
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i], q = pts[(i + 1) % pts.length], fp = f(p), fq = f(q)
      if (fp <= 1e-9) res.push(p)
      if ((fp < -1e-9 && fq > 1e-9) || (fp > 1e-9 && fq < -1e-9)) { const k = fp / (fp - fq); res.push([p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k]) }
    }
    return res
  }
  /** Grow a convex counter-clockwise ring outward by `over`. */
  function grow(ring: XY[], over: number): XY[] {
    const n = ring.length
    return ring.map((p, i) => {
      const a = ring[(i + n - 1) % n], b = ring[(i + 1) % n]
      const e1: XY = [p[0] - a[0], p[1] - a[1]], e2: XY = [b[0] - p[0], b[1] - p[1]]
      const l1 = Math.hypot(...e1), l2 = Math.hypot(...e2)
      const n1: XY = [e1[1] / l1, -e1[0] / l1], n2: XY = [e2[1] / l2, -e2[0] / l2]
      const m: XY = [n1[0] + n2[0], n1[1] + n2[1]], d = 1 + n1[0] * n2[0] + n1[1] * n2[1]
      return [p[0] + over * m[0] / d, p[1] + over * m[1] / d]
    })
  }
  /** A roof plane over a convex region, kept where it stands at or above each of `above` (an upper envelope). */
  function roofPiece(part: Part, region: XY[], P: Plane, above: Plane[] = [], two = true) {
    let r = region
    for (const Q of above) r = clip(r, (p) => ph(Q, p) - ph(P, p))
    if (r.length < 3) return
    const q = r.map((p): V3 => [p[0], p[1], ph(P, p)])
    if (two) poly2(part, q); else poly(part, q, [0, 0, 1])
  }
  /** A hipped roof over a convex ring: the lower envelope of a plane from each edge, with an overhang. */
  function hipped(part: Part, ring: XY[], eave: number, slope: number, over = 0.4) {
    const ps: Plane[] = ring.map((a, i) => {
      const b = ring[(i + 1) % ring.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
      const n: XY = [-(b[1] - a[1]) / L, (b[0] - a[0]) / L] // inward
      return { c: eave - slope * (n[0] * a[0] + n[1] * a[1]), gx: slope * n[0], gy: slope * n[1] }
    })
    const g = grow(ring, over)
    ps.forEach((P, i) => {
      let r = g
      ps.forEach((Q, j) => { if (j !== i) r = clip(r, (p) => ph(P, p) - ph(Q, p) - (j < i ? 1e-7 : 0)) })
      if (r.length >= 3) poly2(part, r.map((p): V3 => [p[0], p[1], ph(P, p)]))
    })
  }

  /** A wall's frame: s along it left to right seen from outside, d out of it, h up. */
  function face(a: XY, b: XY) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], out: XY = [t[1], -t[0]]
    const P = (s: number, h: number, d = 0): V3 => [a[0] + t[0] * s + out[0] * d, a[1] + t[1] * s + out[1] * d, h]
    const N: V3 = [out[0], out[1], 0]
    /** A flat polygon (s, h) on the wall at d. */
    const flat = (part: Part, pts: XY[], d = 0.07) => poly(part, pts.map(([s, h]) => P(s, h, d)), N)
    const quad = (part: Part, s: number, w: number, h0: number, h1: number, d = 0.07) =>
      flat(part, [[s - w / 2, h0], [s + w / 2, h0], [s + w / 2, h1], [s - w / 2, h1]], d)
    /** A round-headed outline: jambs to `spring`, a semicircle over them. */
    const archPts = (s: number, w: number, h0: number, spring: number, n = detail ? 8 : 5): XY[] => {
      const pts: XY[] = [[s - w / 2, h0], [s + w / 2, h0]]
      for (let i = 0; i <= n; i++) pts.push([s + (w / 2) * Math.cos(Math.PI * i / n), spring + (w / 2) * Math.sin(Math.PI * i / n)])
      return pts
    }
    const arched = (part: Part, s: number, w: number, h0: number, spring: number, d = 0.07, n?: number) => flat(part, archPts(s, w, h0, spring, n), d)
    const circle = (s: number, h: number, r: number, n = seg): XY[] => Array.from({ length: n }, (_, i) => [s + r * Math.cos(2 * Math.PI * i / n), h + r * Math.sin(2 * Math.PI * i / n)] as XY)
    const disc = (part: Part, s: number, h: number, r: number, d = 0.07, n = seg) => flat(part, circle(s, h, r, n), d)
    const ring = (part: Part, s: number, h: number, r0: number, r1: number, d = 0.07, n = seg) => {
      for (let i = 0; i < n; i++) {
        const u = 2 * Math.PI * i / n, v = 2 * Math.PI * (i + 1) / n
        flat(part, [[s + r0 * Math.cos(u), h + r0 * Math.sin(u)], [s + r1 * Math.cos(u), h + r1 * Math.sin(u)], [s + r1 * Math.cos(v), h + r1 * Math.sin(v)], [s + r0 * Math.cos(v), h + r0 * Math.sin(v)]], d)
      }
    }
    /**
     * A convex polygon (s, h) extruded out of the wall from d0 to d1: its front,
     * its edges (each edge's part from `edges`, null to leave it open) and, if
     * d0 > 0, its back.
     */
    const solid = (part: Part, pts: XY[], d0: number, d1: number, edges?: (Part | null | undefined)[]) => {
      flat(part, pts, d1)
      if (d0 > 0) poly(part, pts.map(([s, h]) => P(s, h, d0)), [-N[0], -N[1], 0])
      // the polygon's winding in (s, h): counter-clockwise if its area is positive
      let A = 0
      pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; A += p[0] * q[1] - q[0] * p[1] })
      pts.forEach((p, i) => {
        const q = pts[(i + 1) % pts.length], e = edges?.[i]
        if (e === null) return
        const ds = q[0] - p[0], dh = q[1] - p[1]
        const os = A > 0 ? dh : -dh, oh = A > 0 ? -ds : ds // outward in (s, h)
        const o: V3 = [t[0] * os, t[1] * os, oh]
        poly(e ?? part, [P(p[0], p[1], d0), P(q[0], q[1], d0), P(q[0], q[1], d1), P(p[0], p[1], d1)], o)
      })
    }
    const block = (part: Part, s: number, w: number, h0: number, h1: number, d: number, d0 = 0) =>
      solid(part, [[s - w / 2, h0], [s + w / 2, h0], [s + w / 2, h1], [s - w / 2, h1]], d0, d)
    /** The upper half of a ring: an arch band. */
    const arc = (part: Part, s: number, h: number, r0: number, r1: number, d = 0.07, n = 8) => {
      for (let i = 0; i < n; i++) {
        const u = Math.PI * i / n, v = Math.PI * (i + 1) / n
        flat(part, [[s + r0 * Math.cos(u), h + r0 * Math.sin(u)], [s + r1 * Math.cos(u), h + r1 * Math.sin(u)], [s + r1 * Math.cos(v), h + r1 * Math.sin(v)], [s + r0 * Math.cos(v), h + r0 * Math.sin(v)]], d)
      }
    }
    return { L, t, out, P, N, flat, quad, archPts, arched, circle, disc, ring, arc, solid, block }
  }
  type Face = ReturnType<typeof face>

  /** A round-headed window with a pale reveal (detail) on face f. */
  const opening = (f: Face, s: number, w: number, h0: number, h1: number) => {
    const spring = h1 - w / 2
    if (detail) {
      // a brick arch over it, standing out a little
      const o = f.archPts(s, w + 0.3, spring, spring, 8), i = f.archPts(s, w, spring, spring, 8)
      for (let k = 2; k < o.length - 1; k++) f.solid(brick, [o[k], o[k + 1], i[k + 1], i[k]].reverse() as XY[], 0, 0.1, [undefined, undefined, undefined, undefined])
    }
    f.arched(win, s, w, h0, spring)
  }
  /** Steps from a portal's sill at the street datum down to the drawn ground. */
  const flight = (f: Face, s: number, w: number, d0: number) => {
    for (let k = 0; k * 0.2 < LIFT - 0.25; k++) steps.push(() => f.solid(stone, [[s - w / 2, 0], [s + w / 2, 0], [s + w / 2, LIFT - 0.02 - 0.2 * k], [s - w / 2, LIFT - 0.02 - 0.2 * k]], d0 + 0.36 * k, d0 + 0.36 * (k + 1), [null, undefined, undefined, undefined]))
  }
  /** A pale lozenge frieze along face f from s0 to s1: a stone band (low), a brick band with white lozenges (detail). */
  const lozenges = (f: Face, s0: number, s1: number, h0: number, h1: number, d: number) => {
    if (!detail) return
    const n = Math.max(1, Math.round((s1 - s0) / 0.75)), hm = (h0 + h1) / 2, r = (h1 - h0) * 0.36
    for (let k = 0; k < n; k++) {
      const s = s0 + (k + 0.5) * (s1 - s0) / n
      f.flat(stone, [[s, hm - r], [s + r, hm], [s, hm + r], [s - r, hm]], d + 0.07)
    }
  }
  const friezeRing = (ring: XY[], h0: number, h1: number, d: number) => {
    band(detail ? brick : stone, ring, h0, h1, d)
    if (detail) {
      const g = grow(ring, d)
      g.forEach((a, i) => { const b = g[(i + 1) % g.length]; const f = face(a, b); lozenges(f, 0.3, f.L - 0.3, h0, h1, 0) })
    }
  }

  /** A buttress in two stages with sloped brick weatherings, under the eaves of transept and choir. */
  const buttress = (f: Face, s: number) => {
    const a = s - 0.45, b = s + 0.45, prof: XY[] = [[0.7, 0], [0.7, 18.7], [0.35, 19.3], [0.35, 21.5], [0, 22.1]] // depth, height
    for (let i = 0; i < 4; i++) {
      const [d0, h0] = prof[i], [d1, h1] = prof[i + 1]
      poly(brick, [f.P(a, h0, d0), f.P(b, h0, d0), f.P(b, h1, d1), f.P(a, h1, d1)], [f.N[0], f.N[1], 0.3])
      for (const [e, sg] of [[a, -1], [b, 1]]) poly(brick, [f.P(e, h0, 0), f.P(e, h0, d0), f.P(e, h1, d1), f.P(e, h1, 0)], [f.t[0] * sg, f.t[1] * sg, 0])
    }
  }

  // ===== Nave, choir and aisles ================================================
  for (const sg of [-1, 1]) {
    // the clerestory walls (and the walls under the aisle roofs), the choir's walls
    for (const [y0, y1] of [[TY1, TRY0], [TRY1, CHY]]) {
      const a: XY = [sg * NX, sg > 0 ? y0 : y1], b: XY = [sg * NX, sg > 0 ? y1 : y0]
      poly(brick, [[a[0], a[1], 0], [b[0], b[1], 0], [b[0], b[1], NE], [a[0], a[1], NE]], [sg, 0, 0])
    }
    // the aisles: outer walls and lean-to roofs; the choir aisles beside the choir
    for (const [y0, y1] of [[TY1, TRY0], [TRY1, ANY0]]) {
      const a: XY = [sg * AX, sg > 0 ? y0 : y1], b: XY = [sg * AX, sg > 0 ? y1 : y0]
      poly(brick, [[a[0], a[1], 0], [b[0], b[1], 0], [b[0], b[1], AE], [a[0], a[1], AE]], [sg, 0, 0])
      const P: Plane = { c: AT + KA * NX, gx: -sg * KA, gy: 0 }
      const xs = [sg * NX, sg * (AX + OV)].sort((p, q) => p - q)
      if (y0 === TY1) roofPiece(slate, rect(xs[0], xs[1], y0, y1), P)
      else {
        // the choir aisles' roofs are hipped at the east end
        const ke = (AT - AE) / 3.2, H: Plane = { c: AE + ke * ANY0, gx: 0, gy: -ke }, ye = ANY0 + (OV * KA) / ke
        for (const [A, B] of [[P, H], [H, P]]) roofPiece(slate, clip(rect(xs[0], xs[1], y0, ye), (p) => ph(A, p) - ph(B, p)), A)
      }
    }
    // the choir aisles' east ends
    poly(brick, [[sg * NX, ANY0, 0], [sg * AX, ANY0, 0], [sg * AX, ANY0, AE], [sg * NX, ANY0, AE]], [0, 1, 0])

    // Aisle windows: four bays, two rows (the gallery basilica); a pair in the clerestory over each bay.
    const fa = sg > 0 ? face([AX, TY1], [AX, TRY0]) : face([-AX, TRY0], [-AX, TY1])
    const fc = sg > 0 ? face([NX, TY1], [NX, TRY0]) : face([-NX, TRY0], [-NX, TY1])
    const bay = (TRY0 - TY1) / 4
    for (let k = 0; k < 4; k++) {
      const s = (k + 0.5) * bay
      opening(fa, s, 1.3, 2.8, 6.0)
      opening(fa, s, 1.3, 8.7, 11.9)
      for (const o of [-0.62, 0.62]) opening(fc, s + o, 0.85, AT + 1.2, 21.5)
      if (detail && k > 0) fa.block(brick, k * bay, 0.7, 0, AE - 0.3, 0.14) // lisenes
    }
    if (detail) {
      fa.block(brick, fa.L / 2, fa.L, F1, F1 + 0.3, 0.1) // the gallery's course
    }
    // the choir aisles: one window each, a window in the choir's wall over them
    const fca = sg > 0 ? face([AX, TRY1], [AX, ANY0]) : face([-AX, ANY0], [-AX, TRY1])
    opening(fca, fca.L / 2, 1.2, 9.5, 12.4)
    const fch = sg > 0 ? face([NX, TRY1], [NX, CHY - 0.6]) : face([-NX, CHY - 0.6], [-NX, TRY1])
    opening(fch, fch.L / 2 - (sg > 0 ? 0.4 : -0.4), 1.1, AT + 1.0, 21.5)
    buttress(fch, sg > 0 ? fch.L - 0.45 : 0.45) // beside the apse
  }
  // The roof over nave, choir and transept: the nave's two planes and the transept's two, an upper envelope at the crossing.
  {
    const o = OV
    const nW: Plane = { c: RR, gx: KN, gy: 0 }, nE: Plane = { c: RR, gx: -KN, gy: 0 }
    const tS: Plane = { c: RR - KT * TRYC, gx: 0, gy: KT }, tN: Plane = { c: RR + KT * TRYC, gx: 0, gy: -KT }
    const ny0 = FY, ny1 = CHY, ty0 = TRY0 - OT, ty1 = TRY1 + OT
    for (const [P, x0, x1] of [[nW, -NX - o, 0], [nE, 0, NX + o]] as [Plane, number, number][]) {
      roofPiece(slate, rect(x0, x1, ny0, ty0), P)
      roofPiece(slate, rect(x0, x1, ty0, TRYC), P, [tS])
      roofPiece(slate, rect(x0, x1, TRYC, ty1), P, [tN])
      roofPiece(slate, rect(x0, x1, ty1, ny1), P)
    }
    const tx0 = TRX, nx = NX + o
    for (const [P, y0, y1] of [[tS, ty0, TRYC], [tN, TRYC, ty1]] as [Plane, number, number][]) {
      roofPiece(slate, rect(-tx0, -nx, y0, y1), P)
      roofPiece(slate, rect(-nx, 0, y0, y1), P, [nW])
      roofPiece(slate, rect(0, nx, y0, y1), P, [nE])
      roofPiece(slate, rect(nx, tx0, y0, y1), P)
    }
  }
  // The eaves: gutter and cornice in one run round transept, choir and apse, and along nave, aisles and choir aisles.
  {
    const n = detail ? 15 : 11, half: XY[] = []
    for (let i = 0; 2 * i <= n; i++) { const u = Math.PI * i / n; half.push([APR * Math.cos(u), APY + APR * Math.sin(u)]) }
    half.push([0, half[half.length - 1][1]])
    const VG = 0.14 // the gutters end with the gables' verges
    eaves([[NX, TY1], [NX, TRY0], [TRX + VG, TRY0]], ZE, OV, [[NX, TY1], [NX, TRY0], [TRX, TRY0], [TRX, TRY1], [NX, TRY1], ...half])
    eaves([[TRX + VG, TRY1], [NX, TRY1], ...half], ZE, OV, null)
    eaves([[AX, TY1], [AX, TRY0]], AE - OV * KA, OV)
    eaves([[AX, TRY1], [AX, ANY0], [NX, ANY0]], AE - OV * KA, OV)
  }
  /**
   * A gable: the brick runs up to the roof's underside, and the roof's edge
   * passes over it as a thin dark verge; no parapet (Domsakristei and Chor
   * photos). `ov` carries the verge down past the wall to the gutter.
   */
  const gable = (f: Face, s0: number, s1: number, foot: number, footRoof: number, apex: number, ov = 0, verge: Part = slate) => {
    const sm = (s0 + s1) / 2, k = (apex - footRoof) / (sm - s0), t = 0.27
    const pts: XY[] = [[s0, foot], [s1, foot], [s1, footRoof], [sm, apex], [s0, footRoof]]
    f.flat(brick, footRoof > foot ? pts : [pts[0], pts[1], pts[3]], 0)
    f.solid(verge, [[s0 - ov, footRoof - ov * k - t], [sm, apex - t], [sm, apex], [s0 - ov, footRoof - ov * k]], 0.001, 0.14)
    f.solid(verge, [[sm, apex - t], [s1 + ov, footRoof - ov * k - t], [s1 + ov, footRoof - ov * k], [sm, apex]], 0.001, 0.14)
  }

  // ===== Transept ==============================================================
  for (const sg of [-1, 1]) {
    // the end wall and its gable
    const fe = sg > 0 ? face([TRX, TRY0], [TRX, TRY1]) : face([-TRX, TRY1], [-TRX, TRY0])
    poly(brick, [fe.P(0, 0), fe.P(fe.L, 0), fe.P(fe.L, NE), fe.P(0, NE)], fe.N)
    gable(fe, 0, fe.L, NE, NE, RR, OT)
    // the side walls, facing west (towards the towers) and east (the choir)
    for (const [y, n] of [[TRY0, -1], [TRY1, 1]]) {
      const xa = n * sg < 0 ? sg * NX : sg * TRX, xb = n * sg < 0 ? sg * TRX : sg * NX
      const f = face([xa, y], [xb, y])
      poly(brick, [f.P(0, 0), f.P(f.L, 0), f.P(f.L, NE), f.P(0, NE)], f.N)
      buttress(f, n * sg < 0 ? f.L - 1.7 : 1.7) // no window in these walls
    }
    // the rose, the two small lights in the gable
    const c = fe.L / 2
    fe.ring(stone, c, TROSE, 2.35, 2.85, 0.07)
    fe.disc(win, c, TROSE, 2.35, 0.07)
    if (detail) {
      for (let k = 0; k < 8; k++) {
        const u = Math.PI * 2 * k / 8, cs = Math.cos(u), sn = Math.sin(u)
        fe.flat(stone, [[c + cs * 0.5 - sn * 0.09, TROSE + sn * 0.5 + cs * 0.09], [c + cs * 0.5 + sn * 0.09, TROSE + sn * 0.5 - cs * 0.09], [c + cs * 2.35 + sn * 0.09, TROSE + sn * 2.35 - cs * 0.09], [c + cs * 2.35 - sn * 0.09, TROSE + sn * 2.35 + cs * 0.09]], 0.14)
      }
      fe.disc(stone, c, TROSE, 0.55, 0.14, 12)
    }
    for (const o of [-0.9, 0.9]) opening(fe, c + o, 0.75, 24.6, 26.6)
    if (detail) {
      // corner lisenes
      for (const s of [0.4, fe.L - 0.4]) fe.block(brick, s, 0.8, 0, ZE - 0.5, 0.16)
      fe.arched(win, fe.L / 2, 0.35, 28.3, 29.2, 0.07, 4) // the slit under the apex
    }
  }

  // ===== Apse ==================================================================
  {
    const n = detail ? 15 : 11
    const pts: XY[] = []
    for (let i = 0; i <= n; i++) { const u = Math.PI * i / n; pts.push([APR * Math.cos(u), APY + APR * Math.sin(u)]) }
    // the straight bits from the choir's gable to the half circle
    for (const sg of [-1, 1]) {
      poly(brick, [[sg * APR, CHY, 0], [sg * APR, APY, 0], [sg * APR, APY, APE], [sg * APR, CHY, APE]], [sg, 0, 0])
    }
    for (let i = 0; i < n; i++) {
      const f = face(pts[i], pts[i + 1])
      poly(brick, [f.P(0, 0), f.P(f.L, 0), f.P(f.L, APE), f.P(0, APE)], f.N)
      const s = f.L / 2
      // five tall windows, 36 degrees apart (one in every third facet of 15, or the odd facets of 11)
      if (detail ? i % 3 === 1 : i % 2 === 1) f.arched(win, s, detail ? 0.95 : 1.1, 11.9, 18.4 - (detail ? 0.475 : 0.55))
      // the white blind arcade under the eaves
      f.arched(stone, s, f.L * 0.5, 20.2, 22.3 - f.L * 0.25)
    }
    // the sill course round the half circle
    const g = (d: number) => [[APR + d, CHY - 0.6] as XY, ...pts.map(([x, y]): XY => [x * (APR + d) / APR, APY + (y - APY) * (APR + d) / APR]), [-APR - d, CHY - 0.6] as XY]
    for (const [h0, h1, d] of [[11.4, 11.8, 0.15]] as [number, number, number][]) {
      const o = g(d), i0 = [[APR, CHY - 0.6] as XY, ...pts, [-APR, CHY - 0.6] as XY]
      for (let k = 0; k < o.length - 1; k++) {
        const a = o[k], b = o[k + 1]
        poly(brick, [[a[0], a[1], h0], [b[0], b[1], h0], [b[0], b[1], h1], [a[0], a[1], h1]], [b[1] - a[1], a[0] - b[0], 0])
        for (const [h, up] of [[h1, 1], [h0, -1]] as [number, number][]) poly(brick, [[i0[k][0], i0[k][1], h], [a[0], a[1], h], [b[0], b[1], h], [i0[k + 1][0], i0[k + 1][1], h]], [0, 0, up])
      }
    }
    // The half-cone roof, and its straight start at the choir's gable.
    const R = APR + OV
    for (let i = 0; i < n; i++) {
      const u = Math.PI * i / n, v = Math.PI * (i + 1) / n
      poly2(slate, [[R * Math.cos(u), APY + R * Math.sin(u), ZE], [R * Math.cos(v), APY + R * Math.sin(v), ZE], [0, APY, APX]])
    }
    for (const sg of [-1, 1]) poly2(slate, [[sg * R, CHY, ZE], [sg * R, APY, ZE], [0, APY, APX], [0, CHY, APX]])
    // The choir's east gable: its brick shows over the lower apse roof as a strip that narrows down to the eaves.
    const fg = face([NX, CHY], [-NX, CHY])
    gable(fg, 0, fg.L, ZE - 0.3, NE, RR, OV)
  }

  // ===== The side blocks by the apse ============================================
  for (const sg of [-1, 1]) {
    const r = sg > 0 ? rect(ANX0, ANX1, ANY0, ANY1) : rect(-ANX1, -ANX0, ANY0, ANY1)
    prism(brick, r, 0, ANE, null)
    hipped(slate, r, ANE, KS, OS)
    const fy = sg > 0 ? face([ANX1, ANY1], [ANX0, ANY1]) : face([-ANX0, ANY1], [-ANX1, ANY1])
    for (const s of [fy.L * 0.38, fy.L * 0.57]) opening(fy, s + (sg > 0 ? 0 : fy.L * 0.05), 0.85, 5.9, 8.3)
    const fx = sg > 0 ? face([ANX1, ANY0], [ANX1, ANY1]) : face([-ANX1, ANY1], [-ANX1, ANY0])
    for (const s of [fx.L * 0.3, fx.L * 0.7]) opening(fx, s, 0.85, 5.9, 8.3)
  }
  eaves([[ANX0, ANY0], [ANX1, ANY0], [ANX1, ANY1], [ANX0, ANY1], [ANX0, ANY0 + 2]], ANE - OS * KS, OS)

  // ===== The west front ==========================================================
  const front = face([-TX0, FY], [TX0, FY]) // the central bay, s = x + TX0
  {
    const f = front, c = TX0
    poly(brick, [f.P(0, 0), f.P(f.L, 0), f.P(f.L, F2), f.P(0, F2)], f.N)
    // the central gable, from the upper frieze; its sides meet the towers where the nave roof does
    gable(f, 0, f.L, F2, RR - KN * TX0, RR)
    // the friezes across the bay
    f.block(detail ? brick : stone, c, f.L - 0.24, F1, F1 + 0.5, 0.12)
    lozenges(f, 0.12, f.L - 0.12, F1, F1 + 0.5, 0.12)
    f.block(detail ? brick : stone, c, f.L - 0.24, F2, F2 + 0.6, 0.12)
    lozenges(f, 0.12, f.L - 0.12, F2, F2 + 0.6, 0.12)
    // the white blind arcade over the porch
    for (let k = 0; k < 14; k++) {
      const s = 0.3 + (k + 0.5) * (f.L - 0.6) / 14
      if (Math.abs(s - c) < 1.0) continue
      f.arched(stone, s, 0.36, F1 + 0.65, F1 + 2.0, 0.07, 4)
    }
    // the rose
    f.ring(stone, c, ROSE, 2.45, 2.95, 0.07)
    f.disc(win, c, ROSE, 2.45, 0.07)
    if (detail) {
      for (let k = 0; k < 8; k++) {
        const u = Math.PI * 2 * k / 8 + Math.PI / 8, cs = Math.cos(u), sn = Math.sin(u)
        f.flat(stone, [[c + cs * 0.5 - sn * 0.1, ROSE + sn * 0.5 + cs * 0.1], [c + cs * 0.5 + sn * 0.1, ROSE + sn * 0.5 - cs * 0.1], [c + cs * 2.45 + sn * 0.1, ROSE + sn * 2.45 - cs * 0.1], [c + cs * 2.45 - sn * 0.1, ROSE + sn * 2.45 + cs * 0.1]], 0.14)
      }
      f.disc(stone, c, ROSE, 0.55, 0.14, 12)
      f.ring(stone, c, ROSE, 1.3, 1.45, 0.14, 16)
    }
    // the central gable's three stepped lights, the cross on its apex
    opening(f, c, 0.8, 26.0, 28.6)
    for (const o of [-1.3, 1.3]) opening(f, c + o, 0.75, 25.0, 27.2)
    if (detail) {
      // the stepped blind arcade round them
      for (const [o, top] of [[-2.55, 25.9], [-1.3, 27.9], [0, 29.4], [1.3, 27.9], [2.55, 25.9]] as [number, number][]) {
        f.block(brick, c + o - 0.6, 0.16, F2 + 0.6, top - 0.5, 0.1)
        f.block(brick, c + o + 0.6, 0.16, F2 + 0.6, top - 0.5, 0.1)
      }
    }
    const cr = f.P(c, RR, -0.3)
    prism(gilt, rect(cr[0] - 0.08, cr[0] + 0.08, cr[1] - 0.08, cr[1] + 0.08), RR - 0.2, RR + 1.8)
    prism(gilt, rect(cr[0] - 0.45, cr[0] + 0.45, cr[1] - 0.08, cr[1] + 0.08), RR + 1.1, RR + 1.28, gilt, gilt)

    // The gabled porch with the main portal.
    const PW = 2.7, PD = 0.7, PE = 6.6, PA = 9.6
    f.solid(brick, [[c - PW, 0], [c + PW, 0], [c + PW, PE], [c, PA], [c - PW, PE]], 0, PD, [null, undefined, null, null, undefined])
    // the slates' edge over its gable
    {
      const k = (PA - PE) / PW
      for (const sg of [-1, 1]) {
        const s0 = c + sg * (PW + 0.15), s1 = c
        f.solid(slate, sg < 0 ? [[s0, PE - 0.15 * k], [s1, PA], [s1, PA + 0.3], [s0, PE - 0.15 * k + 0.3]] : [[s1, PA], [s0, PE - 0.15 * k], [s0, PE - 0.15 * k + 0.3], [s1, PA + 0.3]], 0, PD + 0.12)
      }
    }
    f.solid(stone, f.archPts(c, 3.8, 0, 4.0, detail ? 10 : 6), PD, PD + 0.12)
    flight(f, c, 4.4, PD + 0.12)
    f.arched(spire, c, 2.6, 0.02, 4.0, PD + 0.19, detail ? 10 : 6)
    if (detail) {
      // the archivolt's rolls and the shafts
      for (const r of [1.65, 1.45]) f.arc(brick, c, 4.0, r, r + 0.1, PD + 0.19, 8)
      for (const sg of [-1, 1]) f.quad(brick, c + sg * 1.55, 0.12, 0.3, 4.0, PD + 0.19)
    }
  }

  // ===== The towers ================================================================
  for (const sg of [-1, 1]) {
    const cx = sg * TCX, cy = TCY, south = sg > 0
    const sq = rect(cx - TH, cx + TH, cy - TH, cy + TH)
    prism(brick, sq, 0, TB, null)
    // faces: front (west), outer side, back (east), inner side (towards the nave)
    const fW = face(sq[0], sq[1]), fE = face(sq[2], sq[3])
    const fXp = face(sq[1], sq[2]), fXm = face(sq[3], sq[0])
    const fOut = sg > 0 ? fXp : fXm, fIn = sg > 0 ? fXm : fXp
    const faces = [fW, fOut, fE, fIn]
    // the friezes, courses and cornice, round the shaft
    if (detail) friezeRing(sq, F1, F1 + 0.5, 0.12)
    else { // in the low model on the front and round the corner to the stair turret; the sliver behind it is left out
      const back: XY = [sg > 0 ? sq[1][0] : sq[0][0], cy - TH + 1.0]
      run(stone, sg > 0 ? [sq[0], sq[1], back] : [back, sq[0], sq[1]], 0, 0.12, F1, F1 + 0.5)
    }
    friezeRing(sq, F2, F2 + 0.6, 0.12)
    for (const h of [C1, C2]) band(brick, sq, h, h + 0.3, 0.1)
    if (detail) band(brick, sq, 15.3, 15.55, 0.1)
    band(detail ? brick : stone, sq, TB - 0.6, TB - 0.1, 0.25)
    if (detail) band(stone, sq, TB - 0.85, TB - 0.6, 0.12)

    // The windows, stage by stage, where the face shows (the turret covers the outer face's middle low down,
    // the aisle roof the east face's, the nave roof the inner face's).
    const lowest = (f: Face) => (f === fW ? 0 : f === fOut ? F2 + 0.6 : f === fE ? AT + 0.5 : RR - KN * TX0 + 0.8)
    for (const f of faces) {
      const m = f.L / 2, lo = lowest(f)
      const at = (s: number, w: number, h0: number, h1: number) => { if (h0 >= lo) opening(f, s, w, h0, h1) }
      if (f === fW) {
        // the side portal
        f.solid(stone, f.archPts(m, 2.8, 0, 3.4, detail ? 10 : 6), 0, 0.12)
        flight(f, m, 3.4, 0.12)
        f.arched(spire, m, 1.8, 0.02, 3.4, 0.19, detail ? 10 : 6)
        // the arched window over the lower frieze, a wheel in it (detail)
        at(m, 1.7, 9.4, 13.2)
        if (detail) { f.ring(stone, m, 12.2, 0.55, 0.7, 0.14, 12); f.quad(stone, m, 0.14, 9.4, 11.5, 0.14) }
        for (const o of [-1.25, 1.25]) at(m + o, 0.95, 19.0, 22.0)
      }
      if (f === fE) for (const o of [-1.25, 1.25]) at(m + o, 0.95, 19.0, 22.0)
      // over the upper frieze: a small light and a twin window in each of two blind arches; twin windows; four lights
      for (const o of [-1.3, 1.3]) { at(m + o, 0.45, 25.9, 26.9); at(m + o, 1.1, 28.1, 30.2) }
      for (const o of [-1.3, 1.3]) at(m + o, 1.1, 33.0, 34.9)
      for (const o of [-2.18, -0.73, 0.73, 2.18]) at(m + o, 0.7, 35.9, 37.35)
      if (detail) for (const o of [-1.3, 1.3]) for (const [h0, h1] of [[28.1, 30.2 - 0.55], [33.0, 34.9 - 0.55]]) if (h0 >= lo) f.quad(stone, m + o, 0.12, h0, h1, 0.14)
      if (detail) {
        // corner lisenes and the blind arcades round the paired windows
        for (const [h0, h1] of [[0, F1], [F1 + 0.5, F2], [F2 + 0.6, C1], [C1 + 0.3, C2], [C2 + 0.3, TB - 0.85]]) {
          const a = Math.max(h0, lo)
          if (h1 - a > 0.5) for (const s of [0.35, f.L - 0.35]) f.block(brick, s, 0.7, a, h1, 0.12)
        }
        for (const o of [-1.3, 1.3]) {
          if (F2 + 0.6 < lo) continue
          const p = f.archPts(m + o, 2.5, F2 + 0.6, 30.3, 8), q = f.archPts(m + o, 2.1, F2 + 0.6, 30.3, 8)
          for (let k = 2; k < p.length - 1; k++) f.solid(brick, [p[k], p[k + 1], q[k + 1], q[k]].reverse() as XY[], 0, 0.1)
        }
      }
    }

    // The gables: brick blocks on the four faces, copings over the cross roofs; their ornaments.
    const GO = TB + 2.4
    for (const f of faces) {
      gable(f, 0, f.L, TB, TB, TG, 0, spire)
      const m = f.L / 2
      if (detail) {
        // the small lights at the gable's feet and under its apex
        for (const o of [-2.3, 2.3]) f.arched(win, m + o, 0.3, TB + 0.35, TB + 1.05, 0.07, 4)
        f.arched(win, m, 0.36, TG - 2.4, TG - 1.5, 0.07, 4)
      }
      if (south) {
        // the ring of four discs
        for (const [ds, dh] of [[0, 0.62], [0.62, 0], [0, -0.62], [-0.62, 0]]) f.disc(stone, m + ds, GO + dh, 0.4, 0.07, 10)
        if (detail) f.disc(stone, m, GO, 0.16, 0.07, 8)
      } else if (f === fW) {
        for (const o of [-0.5, 0.5]) f.arched(win, m + o, 0.5, GO - 1.0, GO + 0.4, 0.07, 4)
      } else {
        f.ring(stone, m, GO, 0.85, 1.15, 0.07, 12)
        f.disc(win, m, GO, 0.85, 0.07, 12)
        if (detail) for (let k = 0; k < 6; k++) {
          const u = Math.PI * k / 3, cs = Math.cos(u), sn = Math.sin(u)
          f.flat(stone, [[m - sn * 0.06, GO + cs * 0.06], [m + sn * 0.06, GO - cs * 0.06], [m + cs * 0.85 + sn * 0.06, GO + sn * 0.85 - cs * 0.06], [m + cs * 0.85 - sn * 0.06, GO + sn * 0.85 + cs * 0.06]], 0.14)
        }
      }
    }
    // The cross roofs: two gabled roofs crossing, the upper envelope of their planes.
    {
      const r = TH
      const fxP: Plane = { c: TG + KG * cy, gx: 0, gy: -KG }, fxM: Plane = { c: TG - KG * cy, gx: 0, gy: KG } // ridge along x
      const fyP: Plane = { c: TG + KG * cx, gx: -KG, gy: 0 }, fyM: Plane = { c: TG - KG * cx, gx: KG, gy: 0 } // ridge along y
      const C: XY = [cx, cy]
      const corners: XY[] = [[cx + r, cy - r], [cx + r, cy + r], [cx - r, cy + r], [cx - r, cy - r]]
      const mids: XY[] = [[cx + r, cy], [cx, cy + r], [cx - r, cy], [cx, cy - r]]
      // eight triangles, each one plane
      const tris: [XY, XY, XY, Plane][] = [
        [C, corners[0], mids[0], fxM], [C, mids[0], corners[1], fxP], // +x arm: ridge along x
        [C, corners[1], mids[1], fyP], [C, mids[1], corners[2], fyM], // +y arm: ridge along y
        [C, corners[2], mids[2], fxP], [C, mids[2], corners[3], fxM],
        [C, corners[3], mids[3], fyM], [C, mids[3], corners[0], fyP],
      ]
      for (const [a, b, d, P] of tris) poly(spire, [a, b, d].map((p): V3 => [p[0], p[1], ph(P, p)]), [0, 0, 1])
    }
    // The octagonal spire: its corners on the gables' ridges and in the valleys between them.
    {
      const H = SP - TG, RC = 2.85, kv = (TG - TB) / (TH * Math.SQRT2)
      const rD = RC / (1 - kv * RC / H), hD = TG - kv * rD
      const ring: V3[] = []
      for (let i = 0; i < 8; i++) {
        const u = Math.PI * i / 4, card = i % 2 === 0, r = card ? RC : rD
        ring.push([cx + r * Math.cos(u), cy + r * Math.sin(u), card ? TG : hD])
      }
      const apex: V3 = [cx, cy, SP]
      for (let i = 0; i < 8; i++) {
        const a = ring[i], b = ring[(i + 1) % 8]
        poly(spire, [a, b, apex], [(a[0] + b[0]) / 2 - cx, (a[1] + b[1]) / 2 - cy, 0.3])
      }
      // lucarnes: small gabled dormers on every other face, a second row staggered over them (detail)
      {
        const rAt = (h: number) => RC * (SP - h) / H
        const rows: [number, number][] = detail ? [[48.6, 0], [54.2, 1]] : [[48.6, 0]]
        for (const [h, first] of rows) {
          for (let i = first; i < 8; i += 2) {
            const u = Math.PI * (i + 0.5) / 4, cs = Math.cos(u), sn = Math.sin(u)
            const w = h > 52 ? 0.38 : 0.48, hh = h > 52 ? 0.75 : 0.95
            const r0 = rAt(h) * Math.cos(Math.PI / 8) - 0.3
            const f = face([cx + cs * r0 + sn * w, cy + sn * r0 - cs * w], [cx + cs * r0 - sn * w, cy + sn * r0 + cs * w])
            const d = 0.75
            f.solid(spire, [[0, h], [2 * w, h], [2 * w, h + hh], [w, h + hh + w], [0, h + hh]], 0, d)
            f.arched(win, w, w * 0.9, h + 0.1, h + hh - w * 0.45 + 0.1, d + 0.07, 4)
          }
        }
      }
    }
    // the ball and cross
    prism(gilt, ngon(cx, cy, 0.2, 8, Math.PI / 8), SP - 0.6, SP + 0.1)
    prism(gilt, ngon(cx, cy, 0.32, 8, Math.PI / 8), SP + 0.1, SP + 0.6, gilt, gilt)
    prism(gilt, rect(cx - 0.08, cx + 0.08, cy - 0.08, cy + 0.08), SP + 0.6, CROSS)
    prism(gilt, rect(cx - 0.08, cx + 0.08, cy - 0.5, cy + 0.5), CROSS - 0.9, CROSS - 0.7, gilt, gilt)

    // The stair turret on the outer face, its conical slate cap.
    {
      const n = detail ? 16 : 12, tc: XY = [sg * TUX, TCY]
      const ring = ngon(tc[0], tc[1], TUR, n, Math.PI / n)
      prism(brick, ring, 0, TUE, null)
      band(brick, ring, F1 + 0.1, F1 + 0.4, 0.12)
      if (detail) band(brick, ring, TUE - 0.4, TUE, 0.15)
      const R = TUR + 0.3, rr = ngon(tc[0], tc[1], R, n, Math.PI / n)
      for (let i = 0; i < n; i++) {
        const a = rr[i], b = rr[(i + 1) % n]
        poly(slate, [[a[0], a[1], TUE - 0.1], [b[0], b[1], TUE - 0.1], [tc[0], tc[1], TUC]], [(a[0] + b[0]) / 2 - tc[0], (a[1] + b[1]) / 2 - tc[1], 0.5])
      }
      ringCap(slate, grow(ring, 0.001), rr, TUE - 0.1, false)
      // small lights on the outer half, three levels
      for (let i = 0; i < n; i++) {
        const a = ring[i], b = ring[(i + 1) % n], mx = (a[0] + b[0]) / 2 - tc[0], my = (a[1] + b[1]) / 2 - tc[1]
        const ang = Math.atan2(my, mx * sg) * 180 / Math.PI
        if (Math.abs(ang) > 70) continue
        const f = face(a, b)
        if (Math.abs(ang) < 20) { opening(f, f.L / 2, 0.5, 4.0, 5.3); opening(f, f.L / 2, 0.5, 14.0, 15.3) }
        else if (Math.abs(ang) < 50) opening(f, f.L / 2, 0.5, 8.0, 9.3)
        else opening(f, f.L / 2, 0.5, 17.6, 18.9)
      }
    }
  }
  // The whole church stands on the street datum, LIFT over y = 0: everything above the walls' foot moves up and the walls run down to y = 0.
  for (const part of [brick, slate, spire, stone, gilt, win]) for (let i = 1; i < part.pos.length; i += 3) if (part.pos[i] > 1e-4) part.pos[i] += LIFT
  for (const st of steps) st()
  return { brick, slate, spire, stone, gilt, win }
}

// ===== Materials ================================================================
/** Floodlight (planned): the towers and the west front, fading up the spires; the rest a little; never faces that look up. */
const flood = (p: V3, n: V3) => {
  if (n[2] > 0.6) return 0
  const h = p[2] - LIFT
  if (p[1] < -17.5) return h < TB + 1 ? 0.9 : Math.max(0, 0.75 * (1 - (h - TB) / 26))
  return h < NE + 0.5 ? 0.35 : 0
}
if (import.meta.main) {
  for (const detail of [false, true]) {
    const m = build(detail)
    const parts = [
      { part: m.brick, material: { ...finish('mariendom-brick', 0xb2725a), floodlight: flood } as MaterialSpec },
      { part: m.slate, material: { ...finish('mariendom-slate', 0x878c92) } },
      { part: m.spire, material: { ...finish('mariendom-spire', 0x75685f, 0.6), floodlight: flood } as MaterialSpec },
      { part: m.stone, material: { ...finish('mariendom-stone', 0xe8dfd0), floodlight: flood } as MaterialSpec },
      { part: m.gilt, material: { ...finish('mariendom-gilt', 0xc9a24a, 0.4) } },
      { part: m.win, material: { ...PALETTE.window } },
    ]
    const name = detail ? 'hamburg-mariendom.detail' : 'hamburg-mariendom'
    const glb = writeGlb('hamburg-mariendom', parts)
    await Bun.write(new URL(`../models/${name}.glb`, import.meta.url), glb)
    console.log(`${name} ${parts.reduce((k, p) => k + p.part.triangles, 0)} triangles, ${(glb.length / 1024).toFixed(0)} KB`)
  }
}
