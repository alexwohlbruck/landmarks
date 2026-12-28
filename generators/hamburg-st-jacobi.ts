/**
 * Hauptkirche St. Jacobi, Hamburg: the Brick Gothic hall church of the
 * 14th and 15th centuries under one huge tiled roof, its square brick west
 * tower and the copper upper stage and spire of 1959-1963 (Bernhard
 * Hopp and Rudolf Jäger), 125 m: original procedural geometry, CC0-1.0.
 * bun generators/hamburg-st-jacobi.ts
 * Writes models/hamburg-st-jacobi.glb (Low) and
 * models/hamburg-st-jacobi.detail.glb (High).
 *
 * Model frame: x along the church's axis towards the east, y to the north,
 * z up, metres; bearing 355 (the axis runs 5 degrees north of east, from
 * the outline's long walls and the main roof part). Origin = the centroid of
 * the OSM outline way/142944360, 10.000737 E, 53.550370 N.
 *
 * What makes it St. Jacobi, and how each is drawn
 * 1. The square brick west tower to its cornice at 43.5 m: paired lancets
 *    on each face; on the west front two tiers of openings, coupled
 *    round-headed ones at the top; the 1 m deep arched recess with its tall
 *    white-framed window and the sandstone portal (pilasters, broken
 *    segmental pediment, statue, bronze doors) between two baroque brick
 *    masses under moulded cornices; a sandstone balustrade round the top.
 * 2. The dark copper upper stage (1963): an octagon with wide main and
 *    narrow diagonal faces (5.9 and 3.8 m) to 74 m, clock rings of twelve
 *    spokes with star and crescent hands on the main faces, belfry openings
 *    over them, and four slotted fins along the diagonals to the tower's
 *    corners (a low step at 50 m, the slab to 65 m).
 * 3. The plain octagonal copper spire to 125 m, ending in a gilt cone, a
 *    flattened gilt ball and a plain needle; no lantern, no cross.
 * 4. The one huge brown-tiled roof over the whole hall, asymmetric: the
 *    ridge stands 1.65 m north of the axis, so the south slope (over the
 *    added fourth aisle) is long and comes down to 13 m, the north slope is
 *    steep; brick gable at the west, a steep tiled one at the east.
 * 5. The east end: the polygonal choir under its very steep roof rising to
 *    the ridge, a second, smaller apse of the same height south of it, and
 *    the low south-east chapel under its own hipped roof.
 * Secondary: the south porch (stepped gable, rose of twelve petals, trefoil
 * panels, pointed portal in a square frame, pinnacles, steps), the glazed
 * shops beside it (way/59449613), the three-light windows with foiled
 * circles in pale stone surrounds between buttresses at OSM's places, the
 * brick frieze under the south eaves, the baroque sacristy at the north-east
 * (white-framed windows under pale round heads, blind lancets, hipped roof,
 * dormer, bracketed cornice), the long low north annex with its three small
 * portals, the west gable's corner masses, buttress, niches and side door.
 *
 * Sources
 * - OSM, (c) OpenStreetMap contributors, ODbL: the outline way/142944360
 *   (it takes in the sacristy and the north annex) and its parts 363121701
 *   (main roof, 35.5 m, roof height 17.5), 363121696 (choir roof),
 *   363198780 (tower, 43.5 m), 363198770 (octagon, 43.5-65 m), 363206150
 *   (the diagonal fins, 43.5-50 m), 363198779 (spire, 125 m, roof 51 m).
 * - LGV Hamburg orthophoto 2024 (DOP 20 cm), Freie und Hansestadt Hamburg,
 *   LGV, Datenlizenz Deutschland Namensnennung 2.0 (dl-de/by-2-0): the
 *   ridge line (measured 1.6-1.7 m north of the axis along its whole
 *   length from the sunlit south slope's edge), the choir and chapel
 *   roofs, the fins standing out along the tower's diagonals, the roof
 *   colours. LoD2-DE gives
 *   the body 33.5 m above a ground of 11.8 m; OSM's ridge of 35.5 m is kept.
 * - Published (https://de.wikipedia.org/wiki/Hauptkirche_St._Jacobi_(Hamburg)):
 *   tower 125 m, upper stage and spire rebuilt 1959-63 after the war.
 * - Photos (Wikimedia Commons), opened and compared:
 *   "Hamburg St. Jacobi v. SO", Johan Bakker, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Hamburg_St._Jacobi_v._SO.jpg
 *   "St. Jacobi (Hamburg-Altstadt).11866.ajb", Ajepbah, CC BY-SA 3.0 de
 *     https://commons.wikimedia.org/wiki/File:St._Jacobi_(Hamburg-Altstadt).11866.ajb.jpg
 *   "St. Jacobi (Hamburg-Altstadt).hf.phb.ajb", Ajepbah, CC BY-SA 3.0 de
 *     https://commons.wikimedia.org/wiki/File:St._Jacobi_(Hamburg-Altstadt).hf.phb.ajb.jpg
 *   "St. Jacobi (Hamburg-Altstadt).Kirchhof.11866.ajb", Ajepbah, CC BY-SA 3.0 de
 *     https://commons.wikimedia.org/wiki/File:St._Jacobi_(Hamburg-Altstadt).Kirchhof.11866.ajb.jpg
 *   "Hamburg 20260815 St. Petri Aussicht 25", NutzerAusBerlin, CC0
 *     https://commons.wikimedia.org/wiki/File:Hamburg_20260815_St._Petri_Aussicht_25.jpg
 *   "St. Jacobi - Hamburg-Altstadt", Jean11, CC BY-SA 3.0 de
 *     https://commons.wikimedia.org/wiki/File:St._Jacobi_-_Hamburg-Altstadt.jpg
 *   "Hamburg - Hauptkirche St. Jacobi (1)", Fred Romero, CC BY 2.0
 *     https://commons.wikimedia.org/wiki/File:Hamburg_-_Hauptkirche_St._Jacobi_(1).jpg
 *   "St. Jacobi Hamburg Turm", Oursana, CC0
 *     https://commons.wikimedia.org/wiki/File:St._Jacobi_Hamburg_Turm.jpg
 *   "Hh-st-jacobi", Staro1, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Hh-st-jacobi.jpg
 *   "2013-06-08 Highflyer HP L4740", Alchemist-hp, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:2013-06-08_Highflyer_HP_L4740.JPG
 *   "Hamburg, Kirche Sankt Jacobi, Anbau", Dguendel, CC BY 3.0
 *     https://commons.wikimedia.org/wiki/File:Hamburg,_Kirche_Sankt_Jacobi,_Anbau.jpg
 *   and, for the details (links in the catalog entry's references):
 *   "Eingang zur Kirche - panoramio (3)", hh oldman, CC BY 3.0, and
 *   "St. Jacobi (Hamburg-Altstadt).Portal Steinstraße.12404.ajb", Ajepbah,
 *   CC BY-SA 3.0 de (the south porch); "Hauptkirche St. Jacobi,
 *   Jacobikirchhof 22", Pauli-Pirat, CC BY-SA 4.0 (sacristy and annex);
 *   "Hamburg StJacobi Turmdetail SW 8633 201802", Karlunun, CC BY-SA 4.0,
 *   "Turmspitze St. Jacobi (Hamburg-Altstadt)", Ajepbah, CC BY-SA 3.0, and
 *   "St. Jacobi (Hamburg-Altstadt).Turm.1", ".2" and ".6.29926.ajb",
 *   Ajepbah, CC BY-SA 3.0 de (fins, clocks, belfry, gilt top, west front);
 *   "St.Jacobi - panoramio", Mister No, and "St.Jakobi-Kirche - panoramio",
 *   hh oldman, both CC BY 3.0, "Hamburg - Hauptkirche St. Jacobi", Johan
 *   Bakker, CC BY-SA 4.0 (the east end and the south windows);
 *   "Jakobi - panoramio", DARIUSzpre, CC BY 3.0 (night, from the east).
 *
 * Measured / published / estimated
 * - Plan: OSM, checked on the 2024 orthophoto. The tower is OSM's part made
 *   square (14.5 m); the octagon 11.3 m across its main
 *   faces, its uneven sides from the photos and the orthophoto.
 * - Heights: tower cornice 43.5 m (OSM), spire 125 m (published, OSM),
 *   ridge 35.5 m (OSM). Read from photos, scaled on the tower: the
 *   octagon's top 72.5-76 m ("hf.phb", "v. SO"; 74 used, as OSM), the fins'
 *   tops 65 m, the clock centres 59.5 m (5.3 m rings), the belfry openings
 *   63.7-67.6 m, the roof meeting the tower's
 *   south face at about 26-27 m. The eaves from "v. SO": the choir's 17.7 m
 *   (half the ridge, from the choir roof's height against its wall), the
 *   south wall's 13 m (lower than the choir's), the north wall's 17.3 m
 *   (OSM's 18, the slope from the orthophoto's self-shadowed north side).
 * - Estimated from photos: windows (sills, springings), buttresses, the
 *   porch (gable 12.1), the sacristy (eaves 11.5, ridge 17), the
 *   north annex (eaves 7.5, ridge 10.8, a flat strip behind), the west masses
 *   (cornices 11.4-12.3 m), the recess (springing 14, apex 16.2 m), its window
 *   (7.2-12.5 m) and the west openings (19.4-23 and 25.8-28.8 m): angles in
 *   "Kirchhof.11866", a fisheye from about 24 m, checked on "Turm".
 * - Colours sampled from the photos: brick 0x9a5c45 (deep red-brown, the
 *   church's faded older brick), roof tiles 0x6a4a40, copper 0x564b46 (the
 *   recoppered upper stage and spire are near-black brown today, silvery
 *   only in low sun; not verdigris), gilt rings and top, light sandstone.
 *   The sacristy's and annex's orange tile roofs share the brick colour
 *   (six materials), and the buttresses' green copper caps are drawn in
 *   stone for the same reason.
 * - Night, after "Jakobi - panoramio": choir, sacristy and annex lit
 *   brightest, the brick tower less, the copper faintly, the gilt top
 *   clearly; windows and belfry openings glow.
 *
 * Ground: the map's terrain (Mapterhorn) under the outline rises about
 * 14 m from the choir and sacristy to the north-west corner. That is the
 * surface model's neighbouring department stores, not the ground: the
 * photos show the Jacobikirchhof and Steinstraße nearly level. All heights
 * here are above the street, which stands LIFT = 6 m above y = 0; walls and
 * buttresses run down plain to y = 0, doors and surrounds do not. 4, 6 and
 * 7 m were compared close up. At 6 m every south and choir window, the
 * porch and the tall west window stand clear, with about 4-6 m of bare wall
 * at the choir, shops and sacristy; steps that are longer than the real
 * ones, or not there in reality, lead from the porch, the sacristy and two
 * of the annex's doors to the drawn ground. More lift would only put the
 * low side on a higher block: the drawn ground at the west portal is about
 * 11 m above y = 0, 5 m over the street. Still hidden: the west portal but for
 * its top, the side door, the feet of the west masses and niches, the lower
 * part of the two north windows beside the tower (their sills are inferred;
 * no photo shows them), and the annex's western end with
 * four of its windows and its third door.
 *
 * Doubts: the eaves rest on photos and OSM; the north wall above the annex
 * is seen only in part, its low traceried windows' forms are inferred from
 * the south's; the small roof behind the sacristy is seen only from above;
 * window places on the north wall and west of the porch (trees) follow the
 * buttresses; the annex's portals are placed from one oblique photo.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

type XY = [number, number]

const LIFT = 6.0 // the street above y = 0, see Ground
const Z = (h: number) => (h <= 0 ? 0 : h + LIFT)

// ===== Plan and heights ======================================================
const SOUTH = -19.0, NORTH = 14.4, WEST = -31.1, HALL_E = 23.5
const RY = 1.65, RIDGE = 35.5
const EAVE_S = 13.0, EAVE_N = 17.3, EAVE_E = 17.7
const SLOPE_S = (RIDGE - EAVE_S) / (RY - SOUTH), SLOPE_N = (RIDGE - EAVE_N) / (NORTH - RY)
const CH_W = 6.0, SLOPE_CH = (RIDGE - EAVE_E) / CH_W // the choir: half width, slope
const TX = -23.85, TY = 1.3, TH = 7.25 // the tower's centre and half width
const TOP = 43.5 // the brick tower's cornice
const OCT_C = 5.65, OCT_A = 5.9, OCT_TOP = 74.0 // the octagon: half across its main faces, their width (the diagonal faces are 3.8 m), top
const SPIRE_C = 5.2, SPIRE_A = 4.9 // the same for the spire's foot
const GILT0 = 117.2, GILT1 = 120.7 // the gilt cone that ends the spire
const EV = 23.55 // the main roof's east verge

/** The hall's ring, counter-clockwise; the west edge is the gable. */
const HALL: XY[] = [[WEST, SOUTH], [HALL_E, SOUTH], [HALL_E, NORTH], [WEST, NORTH]]
/** The choir's ring, reaching west under the main roof; its west edge is open. */
const CHOIR: XY[] = [[17, -4.4], [30.7, -4.4], [34.2, -0.9], [34.2, 4.1], [30.7, 7.6], [17, 7.6]]
/** The south-east chapel, closing the added south aisle. */
const SECH: XY[] = [[21.0, SOUTH], [25.6, SOUTH], [28.2, -17.0], [28.1, -12.7], [24.3, -10.6], [21.0, -10.6]]
/** The walls of the second, smaller apse between the chapel and the choir, at the choir's height, south to north. */
const APSE: XY[] = [[HALL_E, -12.05], [24.3, -10.6], [25.9, -7.7], [26.0, -5.8], [27.8, -4.4]]
/** The baroque sacristy at the north-east, and the north annex. */
const SAC: XY[] = [[24.7, 7.5], [33.4, 7.5], [33.4, 16.9], [24.7, 16.9]]
const ANNEX: XY[] = [[-18.6, NORTH], [24.7, NORTH], [24.7, 20.6], [-18.6, 20.9]]

type Plane = { a: XY; n: XY; eave: number; slope: number }
/** The roof planes over a convex ring: one per edge, from that edge's eave inward. */
function planes(ring: XY[], eave: number[] | number, slope: number[] | number, skip: number[] = []): Plane[] {
  const out: Plane[] = []
  ring.forEach((a, i) => {
    if (skip.includes(i)) return
    const b = ring[(i + 1) % ring.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    out.push({ a, n: [-(b[1] - a[1]) / L, (b[0] - a[0]) / L], eave: Array.isArray(eave) ? eave[i] : eave, slope: Array.isArray(slope) ? slope[i] : slope })
  })
  return out
}
const ph = (P: Plane, p: XY) => P.eave + P.slope * ((p[0] - P.a[0]) * P.n[0] + (p[1] - P.a[1]) * P.n[1])
const env = (ps: Plane[], p: XY) => Math.min(...ps.map((P) => ph(P, p)))

// The hall's roof: two slopes between open gables.
const HALL_ROOF = planes(HALL, [EAVE_S, 0, EAVE_N, 0], [SLOPE_S, 0, SLOPE_N, 0], [1, 3])
const CHOIR_ROOF = planes(CHOIR, EAVE_E, SLOPE_CH, [5])
// The chapel's own hips, never above the hall's south slope (it runs into it).
const SECH_ROOF = [...planes(SECH, EAVE_S, [1.4, 1.4, 1.4, 1.4, 0, 0], [4, 5]), HALL_ROOF[0]]

function build(detail: boolean) {
  const brick = new Part()
  const tile = new Part()   // the main roofs' brown tiles
  const copper = new Part() // the upper stage, the spire, door leaves: dark copper
  const gilt = new Part()   // clock rings, the spire's top
  const stone = new Part()  // sandstone, white cornices, tracery
  const win = new Part()
  const seg = detail ? 16 : 10

  /** A planar polygon (model heights), its winding chosen to face `out`. */
  function rawPoly(part: Part, q: V3[], out: V3) {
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
  const poly = (part: Part, pts: V3[], out: V3) => rawPoly(part, pts.map(([x, y, h]): V3 => [x, y, Z(h)]), out)

  /** A vertical prism over a convex counter-clockwise ring. */
  function prism(part: Part, ring: XY[], h0: number, h1: number, top: Part | null = part) {
    ring.forEach((a, i) => {
      const b = ring[(i + 1) % ring.length]
      poly(part, [[a[0], a[1], h0], [b[0], b[1], h0], [b[0], b[1], h1], [a[0], a[1], h1]], [b[1] - a[1], a[0] - b[0], 0])
    })
    if (top) poly(top, ring.map(([x, y]): V3 => [x, y, h1]), [0, 0, 1])
  }
  /** The underside of a cornice standing out from ring `a` to ring `b` (same corner count) at height h. */
  const soffit = (part: Part, a: XY[], b: XY[], h: number) => a.forEach((p, i) => {
    const j = (i + 1) % a.length
    poly(part, [[p[0], p[1], h], [a[j][0], a[j][1], h], [b[j][0], b[j][1], h], [b[i][0], b[i][1], h]], [0, 0, -1])
  })
  const rect = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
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
  /** A roof over a convex ring as the lower envelope of its planes, with an overhang. */
  function envelope(part: Part | Part[], ring: XY[], ps: Plane[], over = 0.35, west = -1e6, east = 1e6) {
    // Grow the ring by `over` (the planes run on past their eaves).
    const n = ring.length
    const grown: XY[] = ring.map((p, i) => {
      const a = ring[(i + n - 1) % n], b = ring[(i + 1) % n]
      const e1: XY = [p[0] - a[0], p[1] - a[1]], e2: XY = [b[0] - p[0], b[1] - p[1]]
      const l1 = Math.hypot(...e1), l2 = Math.hypot(...e2)
      const n1: XY = [e1[1] / l1, -e1[0] / l1], n2: XY = [e2[1] / l2, -e2[0] / l2]
      const m: XY = [n1[0] + n2[0], n1[1] + n2[1]], d = 1 + n1[0] * n2[0] + n1[1] * n2[1]
      return [p[0] + over * m[0] / d, p[1] + over * m[1] / d]
    })
    ps.forEach((P, i) => {
      let region = clip(clip(grown, (p) => west - p[0]), (p) => p[0] - east)
      ps.forEach((Q, j) => { if (j !== i) region = clip(region, (p) => ph(P, p) - ph(Q, p) - (j < i ? 1e-7 : 0)) })
      if (region.length >= 3) poly(Array.isArray(part) ? part[i] : part, region.map((p): V3 => [p[0], p[1], ph(P, p)]), [0, 0, 1])
    })
  }

  /** A wall from a to b whose top follows a roof envelope (exact at the envelope's kinks). */
  function roofWall(part: Part, a: XY, b: XY, ps: Plane[], h0 = 0) {
    const at = (t: number): XY => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
    const ts = new Set<number>([0, 1])
    for (let i = 0; i < ps.length; i++) for (let j = i + 1; j < ps.length; j++) {
      const f0 = ph(ps[i], a) - ph(ps[j], a), f1 = ph(ps[i], b) - ph(ps[j], b)
      if (Math.abs(f0 - f1) > 1e-9) { const t = f0 / (f0 - f1); if (t > 0 && t < 1) ts.add(t) }
    }
    const T = [...ts].sort((p, q) => p - q)
    const top: V3[] = T.map((t) => { const p = at(t); return [p[0], p[1], env(ps, p)] })
    const out: V3 = [b[1] - a[1], a[0] - b[0], 0]
    for (let k = 0; k < top.length - 1; k++) {
      const p = top[k], q = top[k + 1]
      poly(part, [[p[0], p[1], h0], [q[0], q[1], h0], q, p], out)
    }
  }

  /** A wall's frame: s along it left to right seen from outside, d out of it. */
  function face(a: XY, b: XY) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], out: XY = [t[1], -t[0]]
    const P = (s: number, h: number, d = 0): V3 => [a[0] + t[0] * s + out[0] * d, a[1] + t[1] * s + out[1] * d, h]
    const N: V3 = [out[0], out[1], 0]
    const quad = (part: Part, s: number, w: number, h0: number, h1: number, d = 0.05) =>
      poly(part, [P(s - w / 2, h0, d), P(s + w / 2, h0, d), P(s + w / 2, h1, d), P(s - w / 2, h1, d)], N)
    const pointed = (s: number, w: number, spring: number, d: number, n: number): V3[] => {
      const R = w, pts: V3[] = []
      for (let i = 0; i <= 2 * n; i++) {
        const x = s - w / 2 + w * i / (2 * n), c = x <= s ? s + w / 2 : s - w / 2
        pts.push(P(x, spring + Math.sqrt(Math.max(0, R * R - (x - c) ** 2)), d))
      }
      return pts
    }
    const lancet = (part: Part, s: number, w: number, h0: number, spring: number, d = 0.06, n = detail ? 5 : 3) =>
      poly(part, [P(s - w / 2, h0, d), P(s + w / 2, h0, d), ...pointed(s, w, spring, d, n).reverse()], N)
    const arched = (part: Part, s: number, w: number, h0: number, spring: number, d = 0.06, n = detail ? 8 : 4) => {
      const pts: V3[] = [P(s - w / 2, h0, d), P(s + w / 2, h0, d)]
      for (let i = 0; i <= n; i++) pts.push(P(s + (w / 2) * Math.cos(Math.PI * i / n), spring + (w / 2) * Math.sin(Math.PI * i / n), d))
      poly(part, pts, N)
      if (detail) pts.forEach((p, i) => { // its edge, back to the wall; a door stands on its step
        if (!i && h0 < 0.5) return
        const q = pts[(i + 1) % pts.length], o = (v: V3): V3 => [v[0] - out[0] * d, v[1] - out[1] * d, v[2]], ds = (q[0] - p[0]) * t[0] + (q[1] - p[1]) * t[1], dh = q[2] - p[2]
        poly(part, [o(p), o(q), q, p], [t[0] * dh, t[1] * dh, -ds])
      })
    }
    const disc = (part: Part, s: number, h: number, r: number, d = 0.06, n = seg) =>
      poly(part, Array.from({ length: n }, (_, i) => P(s + r * Math.cos(2 * Math.PI * i / n), h + r * Math.sin(2 * Math.PI * i / n), d)), N)
    const ring = (part: Part, s: number, h: number, r0: number, r1: number, d = 0.08, n = seg) => {
      for (let i = 0; i < n; i++) {
        const u = 2 * Math.PI * i / n, v = 2 * Math.PI * (i + 1) / n
        poly(part, [P(s + r0 * Math.cos(u), h + r0 * Math.sin(u), d), P(s + r1 * Math.cos(u), h + r1 * Math.sin(u), d), P(s + r1 * Math.cos(v), h + r1 * Math.sin(v), d), P(s + r0 * Math.cos(v), h + r0 * Math.sin(v), d)], N)
      }
    }
    /** A block standing out of the wall. */
    const block = (part: Part, s: number, w: number, h0: number, h1: number, d: number, top: Part | null = part, from = 0) => {
      const [p, q] = [s - w / 2, s + w / 2]
      poly(part, [P(p, h0, d), P(q, h0, d), P(q, h1, d), P(p, h1, d)], N)
      poly(part, [P(p, h0, from), P(p, h0, d), P(p, h1, d), P(p, h1, from)], [-t[0], -t[1], 0])
      poly(part, [P(q, h0, from), P(q, h0, d), P(q, h1, d), P(q, h1, from)], [t[0], t[1], 0])
      if (top) poly(top, [P(p, h1, from), P(q, h1, from), P(q, h1, d), P(p, h1, d)], [0, 0, 1])
      if (h0 > 0) poly(part, [P(p, h0, from), P(q, h0, from), P(q, h0, d), P(p, h0, d)], [0, 0, -1])
    }
    /** A doorstep: stone at the street, its base carried down to y = 0 in brick. */
    const step = (s: number, w: number, h: number, d: number) => { block(brick, s, w, 0, 0.02, d - 0.06, null); block(stone, s, w + 0.12, 0.02, h, d) }
    /** Steps from the sill h of a door down to the ground the map draws (`ground`, metres over y = 0), closed down to y = 0 in
     *  brick under stone treads: straight out (along 0), or from a landing along the wall to the right (1) or left (-1). */
    const flight = (s: number, w: number, h: number, ground: number, d0: number, along = 0) => {
      const rise = detail ? 0.33 : 0.66, going = detail ? 0.3 : 0.6, n = Math.ceil((h + LIFT - ground + 0.3) / rise), base = -LIFT, part = along ? brick : stone
      // u runs down the flight from its start, v across it
      const at = (u: number, v: number, z: number): V3 => { const q = along ? P(s + along * u, 0, v) : P(s + v, 0, u); return [q[0], q[1], Math.max(0, z + LIFT)] }
      const down: V3 = along ? [along * t[0], along * t[1], 0] : N, side: V3 = along ? N : [t[0], t[1], 0], [v0, v1] = along ? [0, d0] : [-w / 2, w / 2]
      const run = along ? w / 2 : d0, start = along ? -w / 2 : 0
      for (let k = 0; k < n; k++) {
        const top = h - rise * k, a = k ? run + going * (k - 1) : start, b = run + going * k, low = k === n - 1 ? base : top - rise
        rawPoly(stone, [at(a, v0, top), at(a, v1, top), at(b, v1, top), at(b, v0, top)], [0, 0, 1])
        rawPoly(part, [at(b, v0, low), at(b, v1, low), at(b, v1, top), at(b, v0, top)], down)
        for (const [v, sg] of [[v0, -1], [v1, 1]]) if (!along || sg > 0) rawPoly(part, [at(a, v, base), at(b, v, base), at(b, v, top), at(a, v, top)], [sg * side[0], sg * side[1], 0])
      }
      if (along) rawPoly(part, [at(start, v0, base), at(start, v1, base), at(start, v1, h), at(start, v0, h)], [-down[0], -down[1], 0])
    }
    /** A flat bar from (s0, h0) to (s1, h1), w wide. */
    const bar = (part: Part, s0: number, h0: number, s1: number, h1: number, w: number, d: number) => {
      const L1 = Math.hypot(s1 - s0, h1 - h0), u = -(h1 - h0) / L1 * w / 2, v = (s1 - s0) / L1 * w / 2
      poly(part, [P(s0 - u, h0 - v, d), P(s1 - u, h1 - v, d), P(s1 + u, h1 + v, d), P(s0 + u, h0 + v, d)], N)
    }
    /** A round-headed ring of brick or stone standing out round an opening (arch only, from the springing). */
    const archRing = (part: Part, s: number, w: number, wo: number, spring: number, d: number, n = detail ? 8 : 4) => {
      for (let i = 0; i < n; i++) {
        const u = Math.PI * i / n, v = Math.PI * (i + 1) / n, p = (a: number, R: number, dd: number) => P(s + R * Math.cos(a), spring + R * Math.sin(a), dd)
        poly(part, [p(u, w / 2, d), p(u, wo / 2, d), p(v, wo / 2, d), p(v, w / 2, d)], N)
        const o = p((u + v) / 2, 1, 0), c0 = P(s, spring, 0), out: V3 = [o[0] - c0[0], o[1] - c0[1], o[2] - c0[2]]
        poly(part, [p(u, wo / 2, 0), p(u, wo / 2, d), p(v, wo / 2, d), p(v, wo / 2, 0)], out)
        poly(part, [p(u, w / 2, 0), p(u, w / 2, d), p(v, w / 2, d), p(v, w / 2, 0)], [-out[0], -out[1], -out[2]])
      }
    }
    /** Half of a broken segmental pediment: low at s0 (outside), rising to s1 (inside), standing on h. */
    const pediment = (part: Part, s0: number, s1: number, h: number, rise: number, d: number) => {
      const n = detail ? 5 : 2, pts: [number, number][] = []
      for (let i = 0; i <= n; i++) { const a = (Math.PI / 2) * i / n; pts.push([s0 + (s1 - s0) * (1 - Math.cos(a)), h + 0.15 + (rise - 0.15) * Math.sin(a)]) }
      const inside = Math.sign(s1 - s0)
      poly(part, [...pts.map(([s, z]) => P(s, z, d)), P(s1, h, d), P(s0, h, d)], N)
      for (let i = 0; i < n; i++) poly(part, [P(pts[i][0], pts[i][1], 0), P(pts[i][0], pts[i][1], d), P(pts[i + 1][0], pts[i + 1][1], d), P(pts[i + 1][0], pts[i + 1][1], 0)], [0, 0, 1])
      poly(part, [P(s1, h, 0), P(s1, h, d), P(s1, h + rise, d), P(s1, h + rise, 0)], [t[0] * inside, t[1] * inside, 0])
      poly(part, [P(s0, h, 0), P(s0, h, d), P(s0, h + 0.15, d), P(s0, h + 0.15, 0)], [-t[0] * inside, -t[1] * inside, 0])
    }
    /** A pointed frame round an opening w wide, wo over all: a front with inner and outer sides. */
    const frame = (part: Part, s: number, w: number, wo: number, h0: number, spring: number, d: number, n: number) => {
      const line = (W: number, dd: number): V3[] => {
        const R = w + (W - w) / 2, pts: V3[] = [P(s - W / 2, h0, dd)] // both arcs struck from the opening's springing points
        for (let i = 0; i <= 2 * n; i++) {
          const left = i <= n, c = left ? s + w / 2 : s - w / 2, a1 = Math.acos(w / 2 / R), a = (left ? i : 2 * n - i) / n * a1
          pts.push(P(left ? c - R * Math.cos(a) : c + R * Math.cos(a), spring + R * Math.sin(a), dd))
        }
        return [...pts, P(s + W / 2, h0, dd)]
      }
      const o = line(wo, d), i = line(w, d), o0 = line(wo, 0), i0 = line(w, 0)
      const mid = P(s, spring, 0)
      for (let k = 0; k < o.length - 1; k++) {
        poly(part, [o[k], o[k + 1], i[k + 1], i[k]], N)
        const m: V3 = [(o[k][0] + o[k + 1][0]) / 2 - mid[0], (o[k][1] + o[k + 1][1]) / 2 - mid[1], Math.max(0, (o[k][2] + o[k + 1][2]) / 2 - mid[2])]
        const out2: V3 = [m[0] - out[0] * (m[0] * out[0] + m[1] * out[1]), m[1] - out[1] * (m[0] * out[0] + m[1] * out[1]), m[2]]
        poly(part, [o0[k], o[k], o[k + 1], o0[k + 1]], out2)
        poly(part, [i0[k], i[k], i[k + 1], i0[k + 1]], [-out2[0], -out2[1], -out2[2]])
      }
    }
    /** A big traceried window: a pale surround (`edge`; brick on the north), the glazing, a sill; tracery in the detail model. */
    const big = (s: number, w: number, h0: number, spring: number, lights: number, edge: Part = stone) => { // lights 0: a blind brick niche
      frame(lights ? edge : brick, s, w, w + 0.6, h0, spring, 0.22, detail ? 5 : 3)
      block(edge, s, w + 0.7, h0 - 0.3, h0, 0.3)
      if (!lights) return
      lancet(win, s, w, h0, spring, 0.06)
      if (detail) {
        // Lights with pointed heads, two foiled circles over them and one in the arch, thin transoms.
        const b = 0.12, lw = w / lights, sp = spring - w * 0.2
        for (let k = 1; k < lights; k++) block(stone, s - w / 2 + lw * k, b, h0, sp, 0.14, null)
        for (let k = 0; k < lights; k++) { const c = s - w / 2 + lw * (k + 0.5); bar(stone, c - lw / 2, sp, c, sp + lw * 0.8, b, 0.14); bar(stone, c, sp + lw * 0.8, c + lw / 2, sp, b, 0.14) }
        const q = w * 0.155
        if (lights > 2) { for (const sg of [-1, 1]) ring(stone, s + sg * w * 0.21, spring + w * 0.2, q, q + b, 0.14, 8); ring(stone, s, spring + w * 0.53, q, q + b, 0.14, 8) }
        else ring(stone, s, spring + w * 0.36, w * 0.2, w * 0.2 + b, 0.14, 8)
        for (const h of [0.33, 0.67]) quad(stone, s, w, h0 + (sp - h0) * h, h0 + (sp - h0) * h + 0.08, 0.2)
      }
    }
    return { L, t, out, P, N, quad, pointed, lancet, arched, disc, ring, block, big, step, flight, bar, archRing, pediment, frame }
  }
  type Face = ReturnType<typeof face>

  /** A stepped buttress on face f at s. */
  function buttress(f: Face, s: number, w: number, d: number, h: number) {
    f.block(brick, s, w, 0, h * 0.6, d, null)
    f.block(brick, s, w, h * 0.6, h, d * 0.65, null)
    // Sloped weatherings over each step.
    for (const [hh, dd, d2] of [[h * 0.6, d, d * 0.65], [h, d * 0.65, 0]] as [number, number, number][]) {
      poly(stone, [f.P(s - w / 2, hh, dd), f.P(s + w / 2, hh, dd), f.P(s + w / 2, hh + (dd - d2) * 0.9, d2), f.P(s - w / 2, hh + (dd - d2) * 0.9, d2)], [f.N[0], f.N[1], 1])
      poly(brick, [f.P(s - w / 2, hh, d2), f.P(s - w / 2, hh, dd), f.P(s - w / 2, hh + (dd - d2) * 0.9, d2)], [-f.t[0], -f.t[1], 0])
      poly(brick, [f.P(s + w / 2, hh, d2), f.P(s + w / 2, hh + (dd - d2) * 0.9, d2), f.P(s + w / 2, hh, dd)], [f.t[0], f.t[1], 0])
    }
  }

  /** A buttress on the corner v between the walls a-v and v-b, on the corner's bisector. */
  function cornerButtress(a: XY, v: XY, b: XY, w: number, d: number, h: number) {
    const o = (p: XY, q: XY): XY => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[1] - p[1]) / l, (p[0] - q[0]) / l] }
    const m = o(a, v), n = o(v, b), l = Math.hypot(m[0] + n[0], m[1] + n[1]), u: XY = [(m[0] + n[0]) / l, (m[1] + n[1]) / l]
    const k = 0.5, c: XY = [v[0] - u[0] * k, v[1] - u[1] * k] // set back into the corner, so that its sides start inside the walls
    buttress(face([c[0] + u[1] * w, c[1] - u[0] * w], [c[0] - u[1] * w, c[1] + u[0] * w]), w, w, d + k, h)
  }

  // ===== The hall ===========================================================
  roofWall(brick, [WEST, SOUTH], [HALL_E, SOUTH], HALL_ROOF)
  roofWall(brick, [HALL_E, NORTH], [WEST, NORTH], HALL_ROOF)
  roofWall(brick, [WEST, NORTH], [WEST, TY + TH], HALL_ROOF)
  roofWall(brick, [WEST, TY - TH], [WEST, SOUTH], HALL_ROOF)
  // No overhang over the west gable: it would cut across the tower's west face, which stands in the same plane.
  envelope(tile, HALL, HALL_ROOF, 0.35, WEST, EV)
  { const h = EAVE_N - 0.35 * SLOPE_N; poly(brick, [[WEST, NORTH, h], [EV, NORTH, h], [EV, NORTH + 0.35, h], [WEST, NORTH + 0.35, h]], [0, 0, -1]) } // under the north eaves
  { const h = EAVE_S - 0.35 * SLOPE_S; poly(brick, [[WEST, SOUTH - 0.35, h], [21.0, SOUTH - 0.35, h], [21.0, SOUTH, h], [WEST, SOUTH, h]], [0, 0, -1]) } // and the south ones
  // A flat tile coping along the gable's two raking edges, up to the tower.
  for (const [ya, yb] of [[NORTH + 0.35, TY + TH], [TY - TH, SOUTH - 0.35]]) {
    const f = face([WEST, ya], [WEST, yb]), ha = env(HALL_ROOF, [WEST, ya]), hb = env(HALL_ROOF, [WEST, yb]), out: V3 = [-1, 0, 0]
    poly(tile, [f.P(0, ha - 0.35, 0.15), f.P(f.L, hb - 0.35, 0.15), f.P(f.L, hb + 0.12, 0.15), f.P(0, ha + 0.12, 0.15)], out)
    poly(tile, [f.P(0, ha + 0.12, 0.15), f.P(f.L, hb + 0.12, 0.15), f.P(f.L, hb + 0.12, -0.3), f.P(0, ha + 0.12, -0.3)], [0, 0, 1])
    poly(tile, [f.P(0, ha - 0.35, 0.15), f.P(f.L, hb - 0.35, 0.15), f.P(f.L, hb - 0.35, 0), f.P(0, ha - 0.35, 0)], [0, 0, -1])
    if (detail) poly(tile, [f.P(0, ha - 0.1, -0.3), f.P(f.L, hb - 0.1, -0.3), f.P(f.L, hb + 0.12, -0.3), f.P(0, ha + 0.12, -0.3)], [1, 0, 0]) // its back, over the tiles
    for (const [s, h, sg] of [[0, ha, -1], [f.L, hb, 1]]) poly(tile, [f.P(s, h - 0.35, 0), f.P(s, h - 0.35, 0.15), f.P(s, h + 0.12, 0.15), f.P(s, h + 0.12, -0.3)], [0, -sg, 0])
    if (detail) { // the back of its foot, past the wall's corner
      const z = (s: number) => ha + ((hb - ha) * s) / f.L, [s0, s1] = ya > yb && ya > NORTH ? [0, 0.35] : [f.L - 0.35, f.L]
      poly(tile, [f.P(s0, z(s0) - 0.35), f.P(s1, z(s1) - 0.35), f.P(s1, z(s1)), f.P(s0, z(s0))], [1, 0, 0])
    }
  }
  // The east gable, tiled down to the lower roofs that lean against it.
  poly(brick, [[HALL_E, SOUTH, 0], [HALL_E, NORTH, 0], [HALL_E, NORTH, EAVE_S - 0.4], [HALL_E, SOUTH, EAVE_S - 0.4]], [1, 0, 0])
  poly(tile, [[HALL_E, SOUTH, EAVE_S - 0.4], [HALL_E, NORTH, EAVE_S - 0.4], [HALL_E, NORTH, EAVE_N], [HALL_E, RY, RIDGE], [HALL_E, SOUTH, EAVE_S]], [1, 0, 0])
  // The south-east chapel, low; beside it a second apse at the choir's height under its own steep hips, and the
  // north aisle's counterpart behind the sacristy (seen only as roof). Steep tile triangles join them to the main roof's verge.
  SECH.forEach((a, i) => { if (i < 4) roofWall(brick, i === 0 ? [HALL_E, SOUTH] : a, SECH[i + 1], SECH_ROOF) })
  envelope(tile, SECH, SECH_ROOF, 0.3)
  if (detail) { // under its eaves, 0.3 m out from the walls
    const e = SECH.map((p, i): XY => {
      const n = (a: XY, b: XY): XY => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, (a[0] - b[0]) / l] }
      const u = n(SECH[(i + 5) % 6], p), v = n(p, SECH[(i + 1) % 6]), k = 0.3 / (1 + u[0] * v[0] + u[1] * v[1])
      return [p[0] + (u[0] + v[0]) * k, p[1] + (u[1] + v[1]) * k]
    }), h = EAVE_S - 0.3 * 1.4
    for (let i = 0; i < 4; i++) poly(brick, [[...SECH[i], h], [...SECH[i + 1], h], [...e[i + 1], h], [...e[i], h]], [0, 0, -1])
  }
  APSE.forEach((a, i) => { if (i) { const b = APSE[i - 1]; poly(brick, [[b[0], b[1], 0], [a[0], a[1], 0], [a[0], a[1], EAVE_E + 0.2], [b[0], b[1], EAVE_E + 0.2]], [a[1] - b[1], b[0] - a[0], 0]) } })
  {
    const H = EAVE_E - 0.6, A: V3 = [EV, RY, RIDGE], hall = (y: number) => env(HALL_ROOF, [EV, y])
    const B: V3 = [EV, -6.9, hall(-6.9)], k: V3[] = [[23.4, -12.75, H], [24.45, -11.0, H], [26.25, -7.75, H], [26.35, -5.95, H], [28.0, -4.6, H]]
    for (let i = 0; i < 4; i++) poly(tile, [B, k[i], k[i + 1]], [1, i < 2 ? -0.6 : 0, 0.3])
    for (let i = 0; i < 4; i++) poly(brick, [k[i], k[i + 1], [APSE[i + 1][0], APSE[i + 1][1], H], [APSE[i][0], APSE[i][1], H]], [0, 0, -1]) // under its eaves
    poly(tile, [A, B, k[4]], [1, 0, 0.2])
    const C: V3 = [EV, 11.6, hall(11.6)], q: V3[] = [[28.0, 7.8, H], [26.2, 9.8, H], [26.0, 12.8, H], [23.4, 14.75, EAVE_N - 0.5]]
    for (let i = 0; i < 3; i++) poly(brick, [q[i], q[i + 1], [q[i + 1][0] - 0.2, q[i + 1][1] - 0.2, q[i + 1][2]], [q[i][0] - 0.2, q[i][1] - 0.2, q[i][2]]], [0, 0, -1])
    for (let i = 0; i < 3; i++) { poly(tile, [C, q[i], q[i + 1]], [1, i === 2 ? 1 : 0, 0.3]); poly(brick, [[q[i][0] - 0.2, q[i][1] - 0.2, 0], [q[i + 1][0] - 0.2, q[i + 1][1] - 0.2, 0], [q[i + 1][0] - 0.2, q[i + 1][1] - 0.2, EAVE_E - 0.4], [q[i][0] - 0.2, q[i][1] - 0.2, EAVE_E - 0.4]], [1, i === 2 ? 1 : 0, 0]) }
    poly(tile, [A, C, q[0]], [1, 0, 0.2])
  }
  CHOIR.forEach((a, i) => { if (i < 5) roofWall(brick, i === 0 ? [HALL_E, -4.4] : a, CHOIR[(i + 1) % CHOIR.length], CHOIR_ROOF) })
  envelope(tile, CHOIR, CHOIR_ROOF, 0.3)

  // The corbel frieze under the eaves: a projecting band, small arches in the detail model.
  const fS = face([WEST, SOUTH], [21.0, SOUTH]) // the south wall, s = x - WEST
  const frieze = (f: Face, s0: number, s1: number, h: number, arches = true) => {
    f.block(brick, (s0 + s1) / 2, s1 - s0, h - 1.0, h - 0.05, 0.22)
    f.block(brick, (s0 + s1) / 2, s1 - s0, h - 1.15, h - 1.0, 0.32)
    if (detail && arches) { const n = Math.floor((s1 - s0) / 0.8); for (let k = 0; k < n; k++) f.lancet(tile, s0 + (k + 0.5) * (s1 - s0) / n, 0.42, h - 0.9, h - 0.6, 0.28, 3) }
  }
  frieze(fS, 0.2, 21.0 - WEST - 0.2, EAVE_S - 0.4)
  const fE1 = face(SECH[1], SECH[2]), fE2 = face(SECH[2], SECH[3]), fE3 = face(SECH[3], SECH[4]), fSE0 = face([21.0, SOUTH], SECH[1])
  for (const f of [fSE0, fE1, fE2, fE3]) frieze(f, 0.1, f.L - 0.1, EAVE_S - 0.45)
  const choirFaces = [face([26.2, -4.4], [30.7, -4.4]), face([30.7, -4.4], [34.2, -0.9]), face([34.2, -0.9], [34.2, 4.1]), face([34.2, 4.1], [30.7, 7.6]), face([30.7, 7.6], [24.7, 7.6])]
  for (const f of choirFaces.slice(0, 4)) f.block(brick, f.L / 2, f.L - 0.2, EAVE_E - 1.35, EAVE_E - 0.9, 0.2)
  for (const f of [face(APSE[1], APSE[2]), face(APSE[2], APSE[3])]) f.block(brick, f.L / 2, f.L - 0.1, EAVE_E - 1.35, EAVE_E - 0.75, 0.15)

  // ===== Windows and buttresses =============================================
  // South wall: tall traceried windows between buttresses at OSM's places; the porch in the middle.
  for (const x of [-26.2, -19.5, -12.4, -5.0, 9.9, 17.1, 23.2]) fS.big(x - WEST, x < -26 ? 1.7 : 2.4, 3.3, 8.4, 3)
  for (const [x, w] of [[-23.0, 2.6], [-17.0, 1.7], [-8.55, 1.3], [-0.5, 1.2], [6.0, 1.2], [13.5, 1.3]]) buttress(fS, x - WEST, w, 1.4, 10.6)
  fE1.big(fE1.L / 2, 1.9, 3.3, 8.6, 2)
  fE2.big(fE2.L / 2, 2.1, 3.3, 8.6, 2)
  // The second apse: a tall narrow window either side of its buttress.
  const fA = face(APSE[1], APSE[2]), fB = face(APSE[2], APSE[3])
  fA.big(fA.L / 2 - 0.1, 1.5, 4.4, 13.9, 2)
  fB.big(fB.L / 2 + 0.15, 0.85, 4.4, 14.4, 2)
  cornerButtress(APSE[1], APSE[2], APSE[3], 1.2, 1.9, 15.0)
  // The choir: tall windows on each face, stepped buttresses at its corners.
  choirFaces.slice(1, 4).forEach((f, k) => f.big(f.L / 2, k === 2 ? 2.0 : 2.4, 4.4, 13.5, 3))
  choirFaces[0].big(2.9, 1.7, 4.4, 13.8, 3)
  for (let i = 1; i < 5; i++) cornerButtress(CHOIR[i - 1], CHOIR[i], CHOIR[i + 1], 1.3, 1.7, 15.2)
  // North wall: tall windows between buttresses; over the annex only their heads and the buttress tops show.
  const fN = face([HALL_E, NORTH], [WEST, NORTH]) // s = HALL_E - x
  for (const x of [20.6, 13.2, 6.0, -1.3, -8.9, -17.1]) buttress(fN, HALL_E - x, 1.3, 1.2, 15.4)
  for (const x of [16.9, 9.6, 2.3, -5.1, -13.0]) if (detail) fN.big(HALL_E - x, 2.2, 10.95, 12.3, 3, brick); else fN.lancet(win, HALL_E - x, 2.2, 10.95, 12.3)
  buttress(fN, HALL_E + 23.4, 1.8, 1.6, 13.5)
  for (const x of [-20.6, -26.4]) fN.big(HALL_E - x, 2.2, 3.6, 11.5, 2, brick)
  // West front beside the tower. North: plain brick, a small round-headed window and an oculus high up.
  const fW = face([WEST, NORTH], [WEST, SOUTH]) // s = NORTH - y
  fW.arched(win, NORTH - 11.0, 0.9, 17.0, 18.5, 0.06)
  fW.disc(win, NORTH - 11.0, 20.2, 0.32, 0.06, 8)
  if (detail) fW.archRing(brick, NORTH - 11.0, 0.96, 1.4, 18.5, 0.12, 6)
  // South: the broad buttress between two blind niches, a small side door, two high slits.
  const WB = NORTH + 11.3
  fW.block(brick, WB, 3.2, 0, 12.0, 1.1, null)
  poly(stone, [fW.P(WB - 1.7, 12.0, 1.2), fW.P(WB + 1.7, 12.0, 1.2), fW.P(WB + 1.7, 13.0, 0), fW.P(WB - 1.7, 13.0, 0)], [-1, 0, 1])
  for (const sg of [-1, 1]) poly(brick, [fW.P(WB + sg * 1.6, 12.0, 0), fW.P(WB + sg * 1.6, 12.0, 1.1), fW.P(WB + sg * 1.6, 12.92, 0)], [0, -sg, 0])
  poly(stone, [fW.P(WB - 1.7, 12.0, 1.2), fW.P(WB + 1.7, 12.0, 1.2), fW.P(WB + 1.7, 12.0, 1.1), fW.P(WB - 1.7, 12.0, 1.1)], [0, 0, -1])
  fW.big(NORTH + 7.8, 1.9, 4.6, 9.0, 0, brick)
  fW.big(NORTH + 14.8, 1.9, 3.6, 8.2, 0, brick)
  fW.lancet(win, NORTH + 8.0, 0.55, 14.8, 16.2, 0.06)
  fW.lancet(win, NORTH + 14.4, 0.55, 12.0, 13.2, 0.06)
  fW.step(NORTH + 7.8, 1.9, 0.3, 0.6)
  fW.block(stone, NORTH + 7.8, 1.7, 0.3, 3.0, 0.14)
  fW.arched(copper, NORTH + 7.8, 1.0, 0.36, 2.1, 0.2)
  // The baroque corner masses at the north-west and south-west, their outer corners cut off (OSM), under moulded sandstone cornices.
  for (const [body, h] of [[[[-32.0, 12.1], [-28.6, 12.1], [-28.6, 16.2], [-30.0, 16.2], [-31.8, 15.1]], 11.4], [[[-32.5, -20.4], [-31.4, -21.6], [-27.9, -21.6], [-27.9, -16.7], [-32.4, -16.7]], 9.6]] as [XY[], number][]) {
    const c: XY = [body.reduce((k, p) => k + p[0], 0) / 5, body.reduce((k, p) => k + p[1], 0) / 5]
    const o = (d: number): XY[] => body.map((p) => [p[0] + Math.sign(p[0] - c[0]) * d, p[1] + Math.sign(p[1] - c[1]) * d])
    prism(brick, body, 0, h, null)
    prism(brick, o(0.15), 0, 1.3, stone)
    soffit(stone, body, o(0.22), h); prism(stone, o(0.22), h, h + 0.4, null)
    soffit(stone, o(0.22), o(0.45), h + 0.4); prism(stone, o(0.45), h + 0.4, h + 0.8, null)
    const top = o(0.45), a = h + 0.8, m: XY = [c[0] + 0.6, c[1]] // a low sheet-copper slope back to the hall's corner
    top.forEach((u, i) => { const v = top[(i + 1) % 5]; poly(stone, [[u[0], u[1], a], [v[0], v[1], a], [m[0], m[1], h + 2.0]], [(u[0] + v[0]) / 2 - m[0], (u[1] + v[1]) / 2 - m[1], 2]) })
  }

  // The row of shops under the south windows, east of the porch: glazed over a brick foot, under a flat sheet-copper roof.
  {
    const x0 = 6.6, y0 = -22.1, H = 2.7, ring: XY[] = [[x0, y0], [24.6, y0], [25.6, -21.1], [25.6, SOUTH], [x0, SOUTH]]
    prism(brick, ring, 0, H, null)
    const o: XY[] = [[x0, y0 - 0.5], [24.8, y0 - 0.5], [26.1, -21.3], [26.1, SOUTH], [x0, SOUTH]]
    soffit(copper, ring, o, H); prism(copper, o, H, H + 0.3, stone)
    const f = face(ring[0], ring[1]), n = detail ? 10 : 5
    for (let k = 0; k < n; k++) {
      const s = 0.9 + (f.L - 1.0) * (k + 0.5) / n, w = (f.L - 1.0) / n - 0.3, door = detail && (k === 3 || k === 8)
      if (detail) f.quad(stone, s, w + 0.16, door ? 0.1 : 0.62, 2.53, 0.06)
      f.quad(win, s, w, door ? 0.2 : 0.7, 2.45, detail ? 0.12 : 0.06)
      if (door) { f.quad(stone, s, w, 1.0, 1.1, 0.18); f.quad(stone, s, 0.09, 1.1, 2.45, 0.18) }
    }
    const fe = face(ring[2], ring[3]); fe.quad(win, fe.L / 2, fe.L - 0.5, 0.7, 2.45, 0.06)
  }

  // ===== The south porch ====================================================
  {
    const x0 = -0.5, x1 = 6.5, y0 = -25.3, E = 6.4, R = 12.1, xc = (x0 + x1) / 2, w = x1 - x0, RR = R - 0.5
    prism(brick, rect(x0, x1, y0, SOUTH), 0, E, null)
    const pf = face([x0, y0], [x1, y0])
    poly(brick, [pf.P(0, E), pf.P(w, E), pf.P(w / 2, R)], pf.N)
    poly(brick, [pf.P(0, E, -0.4), pf.P(w, E, -0.4), pf.P(w / 2, R, -0.4)], [0, 1, 0]) // the gable stands above the roof behind it
    poly(tile, [[x0 - 0.3, y0 + 0.35, E - 0.7], [xc, y0 + 0.35, RR], [xc, SOUTH, RR], [x0 - 0.3, SOUTH, E - 0.7]], [-1, 0, 1])
    poly(tile, [[x1 + 0.3, y0 + 0.35, E - 0.7], [x1 + 0.3, SOUTH, E - 0.7], [xc, SOUTH, RR], [xc, y0 + 0.35, RR]], [1, 0, 1])
    // The sandstone coping of the gable.
    for (const [s0, h0, s1, h1] of [[0, E, w / 2, R], [w / 2, R, w, E]]) {
      poly(stone, [pf.P(s0, h0, 0.15), pf.P(s1, h1, 0.15), pf.P(s1, h1 + 0.4, 0.15), pf.P(s0, h0 + 0.4, 0.15)], pf.N)
      poly(stone, [pf.P(s0, h0, 0.15), pf.P(s1, h1, 0.15), pf.P(s1, h1, 0), pf.P(s0, h0, 0)], [0, 0, -1])
      poly(stone, [pf.P(s0, h0 - 0.2, -0.46), pf.P(s1, h1 - 0.2, -0.46), pf.P(s1, h1 + 0.4, -0.46), pf.P(s0, h0 + 0.4, -0.46)], [-pf.N[0], -pf.N[1], 0])
      poly(stone, [pf.P(s0, h0 + 0.4, -0.46), pf.P(s1, h1 + 0.4, -0.46), pf.P(s1, h1 + 0.4, 0.15), pf.P(s0, h0 + 0.4, 0.15)], [0, 0, 1])
    }
    // The rose: a broad stone ring, twelve petals between spokes, a hub; three trefoil panels round it.
    const RH = 8.0, n = detail ? 24 : 12
    pf.ring(stone, w / 2, RH, 1.3, 1.72, 0.12, n)
    pf.disc(win, w / 2, RH, 1.32, 0.06, n)
    if (detail) {
      for (let k = 0; k < 12; k++) { const u = Math.PI * (k + 0.5) / 6; pf.bar(stone, w / 2 + 0.3 * Math.cos(u), RH + 0.3 * Math.sin(u), w / 2 + 1.32 * Math.cos(u), RH + 1.32 * Math.sin(u), 0.1, 0.18) }
      pf.disc(stone, w / 2, RH, 0.33, 0.24, 12); pf.disc(win, w / 2, RH, 0.17, 0.3, 8)
    }
    for (const [s, h] of [[1.2, 6.95], [w - 1.2, 6.95], [w / 2, 10.45]]) {
      pf.quad(stone, s, 0.8, h - 0.4, h + 0.4, 0.08)
      if (detail) for (const [a, b] of [[0, 0.14], [-0.14, -0.09], [0.14, -0.09]]) pf.disc(tile, s + a, h + b, 0.14, 0.14, 6)
    }
    // The string course at the gable's foot, returned round the corner buttresses.
    pf.block(stone, w / 2, w, E - 0.55, E - 0.25, 0.25)
    // The portal: a step, a squared sandstone frame with two roundels, the stepped pointed arch, the tympanum over the timber doors.
    pf.flight(w / 2, 3.6, 0.2, 3.1, 0.7)
    pf.block(stone, w / 2, 3.5, 0.2, E - 0.55, 0.12, null)
    pf.frame(stone, w / 2, 2.0, 2.7, 0.2, 3.35, 0.36, detail ? 5 : 3)
    if (detail) { for (const sg of [-1, 1]) { pf.ring(stone, w / 2 + sg * 1.32, 5.25, 0.2, 0.3, 0.18, 10); pf.block(stone, w / 2 + sg * 1.2, 0.5, 3.1, 3.35, 0.42) } }
    pf.lancet(brick, w / 2, 2.0, 0.2, 3.35, 0.18); pf.lancet(stone, w / 2, 1.6, 3.2, 3.35, 0.24)
    pf.quad(tile, w / 2, 1.8, 0.2, 3.2, 0.24)
    if (detail) { pf.quad(copper, w / 2, 0.06, 0.2, 3.2, 0.3); for (const sg of [-1, 1]) for (const h of [0.9, 2.3]) pf.quad(copper, w / 2 + sg * 0.45, 0.5, h, h + 0.12, 0.3) }
    // Corner buttresses standing out both ways, a pinnacle on each.
    for (const [bx0, bx1] of [[-1.5, 0.0], [6.0, 7.4]]) {
      prism(brick, rect(bx0, bx1, y0 - 0.75, y0 + 0.75), 0, 3.4, stone)
      const b1 = rect(bx0 + 0.15, bx1 - 0.15, y0 - 0.6, y0 + 0.6), b2 = rect(bx0, bx1, y0 - 0.75, y0 + 0.75)
      prism(brick, b1, 3.4, E - 0.35, null)
      soffit(stone, b1, b2, E - 0.35); prism(stone, b2, E - 0.35, E - 0.05)
      const cx = (bx0 + bx1) / 2, p = rect(cx - 0.42, cx + 0.42, y0 - 0.45, y0 + 0.39), t = rect(cx - 0.55, cx + 0.55, y0 - 0.58, y0 + 0.52)
      prism(brick, p, E - 0.05, E + 2.1, null)
      soffit(stone, p, t, E + 2.1)
      t.forEach((a, i) => { const b = t[(i + 1) % 4]; poly(stone, [[a[0], a[1], E + 2.1], [b[0], b[1], E + 2.1], [cx, y0 - 0.03, E + 3.9]], [(a[0] + b[0]) / 2 - cx, (a[1] + b[1]) / 2 - y0, 0.3]) })
    }
    // The cross on the gable.
    { const p = pf.P(w / 2, 0, -0.15); prism(stone, rect(p[0] - 0.25, p[0] + 0.25, p[1] - 0.25, p[1] + 0.25), R + 0.1, R + 0.65); prism(stone, rect(p[0] - 0.1, p[0] + 0.1, p[1] - 0.1, p[1] + 0.1), R + 0.65, R + 2.0); prism(stone, rect(p[0] - 0.45, p[0] + 0.45, p[1] - 0.07, p[1] + 0.07), R + 1.35, R + 1.55); soffit(stone, rect(p[0] - 0.1, p[0] + 0.1, p[1] - 0.07, p[1] + 0.07), rect(p[0] - 0.45, p[0] + 0.45, p[1] - 0.07, p[1] + 0.07), R + 1.35) }
    // Two small lancets on each side.
    for (const [a, b] of [[[x0, SOUTH], [x0, y0]], [[x1, y0], [x1, SOUTH]]] as XY[][]) { const sf = face(a, b), m = a[0] === x0 ? 2.9 : sf.L - 2.9; for (const dd of [-1.0, 1.0]) sf.lancet(win, m + dd, 0.75, 1.9, 3.6) }
  }

  // ===== The baroque sacristy and the north annex ===========================
  {
    const SE = 11.5 // the sacristy's eaves
    prism(brick, SAC, 0, SE, null)
    const [x0, y0] = SAC[0], [x1, y1] = SAC[2]
    prism(stone, rect(x0 - 0.35, x1 + 0.35, y0 - 0.35, y1 + 0.35), SE - 0.6, SE, null)
    soffit(stone, SAC, rect(x0 - 0.35, x1 + 0.35, y0 - 0.35, y1 + 0.35), SE - 0.6)
    const roof = planes(rect(x0 - 0.35, x1 + 0.35, y0 - 0.35, y1 + 0.35), SE, [2.05, 1.08, 2.05, 1.08]) // a short ridge from north to south (orthophoto)
    envelope(brick, rect(x0 - 0.35, x1 + 0.35, y0 - 0.35, y1 + 0.35), roof, 0.0)
    const fe = face([x1, y0], [x1, y1]), fn = face([x1, y1], [x0, y1])
    for (const f of [fe, fn]) {
      const n = f === fe ? 3 : 3
      for (let k = 0; k < n; k++) {
        const s = f.L * (k + 0.5) / n
        // Round-headed recesses: a white-framed window under a pale plastered head. The east face's third bay is blind.
        for (const [h0, h1, up] of [[2.3, 4.5, 0], [6.5, 9.2, 1]] as [number, number, number][]) {
          if (f === fe && k === 2) {
            if (up) { f.archRing(brick, s, 1.8, 2.2, h1, 0.12); if (detail) for (const sg of [-1, 1]) f.quad(brick, s + sg, 0.2, h0, h1, 0.12) }
            else for (const sg of [-0.5, 0.5]) f.arched(stone, s + sg, 0.55, 1.2, 5.0, 0.06, 4)
            continue
          }
          if (detail) {
            f.arched(stone, s, 2.1, h0 - 0.1, h1 + 0.05, 0.06)
            f.block(win, s, 1.86, h0, h1, 0.12, win, 0.06)
            for (const u of [-0.31, 0.31]) f.block(stone, s + u, 0.09, h0, h1, 0.18, stone, 0.12)
            f.block(stone, s, 1.86, h0 + (h1 - h0) * 0.62, h0 + (h1 - h0) * 0.62 + 0.1, 0.24, stone, 0.12)
            f.archRing(brick, s, 2.14, 2.5, h1 + 0.05, 0.14)
          } else f.arched(win, s, 1.9, h0, h1, 0.06)
        }
        if (f === fe && k === 0) { f.flight(s, 1.4, 0.2, 1.6, 1.3, 1); f.quad(copper, s, 0.95, 0.2, 2.1, 0.06) }
      }
      if (detail) for (let k = 0; k < 9; k++) f.block(stone, f.L * (k + 0.5) / 9, 0.3, SE - 1.0, SE - 0.6, 0.3)
    }
    // The dormer on the east slope.
    const dx = x1 - 1.2, dy = (y0 + y1) / 2
    prism(stone, rect(dx - 1.0, dx + 0.6, dy - 0.75, dy + 0.75), SE, SE + 2.5, null)
    const df = face([dx + 0.6, dy - 0.75], [dx + 0.6, dy + 0.75])
    df.quad(win, 0.75, 1.0, SE + 1.3, SE + 2.2, 0.06)
    poly(brick, [[dx + 0.8, dy - 0.95, SE + 2.4], [dx + 0.8, dy, SE + 3.5], [dx - 1.0, dy, SE + 3.5], [dx - 1.0, dy - 0.95, SE + 2.4]], [0, -1, 1])
    poly(brick, [[dx + 0.8, dy + 0.95, SE + 2.4], [dx - 1.0, dy + 0.95, SE + 2.4], [dx - 1.0, dy, SE + 3.5], [dx + 0.8, dy, SE + 3.5]], [0, 1, 1])
    poly(stone, [[dx + 0.8, dy - 0.95, SE + 2.4], [dx + 0.8, dy + 0.95, SE + 2.4], [dx + 0.8, dy, SE + 3.5]], [1, 0, 0])
    poly(stone, [[dx - 1.0, dy - 0.95, SE + 2.4], [dx + 0.8, dy - 0.95, SE + 2.4], [dx + 0.8, dy + 0.95, SE + 2.4], [dx - 1.0, dy + 0.95, SE + 2.4]], [0, 0, -1])
    { const e = SE + 3.5 - 1.1 * 0.75 / 0.95; poly(brick, [[dx - 1.0, dy - 0.75, SE + 2.5], [dx - 1.0, dy + 0.75, SE + 2.5], [dx - 1.0, dy + 0.75, e], [dx - 1.0, dy, SE + 3.5], [dx - 1.0, dy - 0.75, e]], [-1, 0, 0]) }
  }
  {
    // The north annex: two storeys, a tiled slope up to a ridge 3.3 m in, hipped at its ends; behind it a flat strip to the hall (orthophoto).
    const [a, b, c, d] = ANNEX
    prism(brick, ANNEX, 0, 7.5, null)
    const ring: XY[] = [[a[0] - 0.3, a[1]], [b[0] + 0.3, b[1]], [c[0] + 0.3, c[1] + 0.3], [d[0] - 0.3, d[1] + 0.3]], top = 10.8
    envelope([tile, brick, brick, brick, tile], ring, [{ a: a, n: [0, 1], eave: top, slope: 0 }, ...planes(ring, [0, 7.3, 7.3, 7.3], [0, 2.2, 1.1, 1.5], [0])], 0)
    poly(brick, ring.map(([x, y]): V3 => [x, y, 7.3]), [0, 0, -1]) // under its eaves
    poly(brick, [[23.3, NORTH, 7.0], [24.7, NORTH, 7.0], [24.7, NORTH, 7.96], [23.41, NORTH, top], [23.3, NORTH, top]], [0, -1, 0]) // the roof's east end behind the sacristy
    const fa = face(c, d), fb = face(b, c)
    // The windows as "11866" shows them: narrow, tall below, short above, three baroque portals between them.
    const pane = (f: Face, s: number, w: number, h0: number, h1: number) => {
      if (!detail) return f.quad(win, s, w, h0, h1, 0.06)
      f.block(stone, s, w + 0.24, h0 - 0.12, h1 + 0.12, 0.06); f.block(win, s, w, h0, h1, 0.12, win, 0.06)
      f.block(stone, s, 0.09, h0, h1, 0.18, stone, 0.12); f.block(stone, s, w, h0 + (h1 - h0) * 0.6, h0 + (h1 - h0) * 0.6 + 0.09, 0.24, stone, 0.12)
    }
    for (const u of [0.067, 0.15, 0.21, 0.265, 0.36, 0.43, 0.475, 0.575, 0.62, 0.665, 0.72, 0.81, 0.86, 0.95]) {
      const s = u * fa.L, door = [0.067, 0.36, 0.86].includes(u)
      pane(fa, s, 0.95, 5.0, 6.4)
      if (!door) { pane(fa, s, 0.95, 1.4, 4.0); continue }
      if (u > 0.8) fa.step(s, 1.7, 0.2, 0.6); else fa.flight(s, 2.0, 0.2, u < 0.1 ? 0.8 : 3.0, 1.3, 1)
      fa.block(stone, s, 1.7, 0.2, 3.2, 0.2); fa.block(stone, s, 2.0, 3.2, 3.5, 0.4)
      for (const sg of [-1, 1]) fa.pediment(stone, s + sg * 0.95, s + sg * 0.3, 3.5, 0.6, 0.3)
      fa.arched(copper, s, 1.0, 0.2, 2.2, 0.26)
      if (detail) fa.block(stone, s, 0.4, 3.5, 4.4, 0.25)
    }
    pane(fb, 4.6, 1.5, 4.9, 6.2); pane(fb, 4.6, 1.5, 1.5, 3.8)
    for (const f of [fa, fb]) {
      f.block(stone, f.L / 2, f.L, 6.95, 7.45, 0.25)
      if (detail) { const n = f === fa ? 30 : 4; for (let k = 0; k < n; k++) f.block(stone, f.L * (k + 0.5) / n, 0.25, 6.7, 6.95, 0.25) }
    }
    const fw = face(d, a)
    for (const h of [4.4, 1.2]) fw.quad(win, fw.L / 2, 1.2, h, h + 1.9, 0.06)
  }

  // ===== The tower ==========================================================
  const T = rect(TX - TH, TX + TH, TY - TH, TY + TH)
  const tFaces = [0, 1, 2, 3].map((k) => face(T[k], T[(k + 1) % 4])) // south, east, north, west
  for (const f of tFaces.slice(0, 3)) f.quad(brick, f.L / 2, f.L, 0, TOP, 0)
  // The west face is pierced by the tall arched recess over the portal, 1 m deep.
  const RW = 4.4, RS = 14.0, RD = 1.0
  {
    const f = tFaces[3], c = f.L / 2, n = detail ? 10 : 6
    f.quad(brick, (c - RW / 2) / 2, c - RW / 2, 0, TOP, 0)
    f.quad(brick, f.L - (c - RW / 2) / 2, c - RW / 2, 0, TOP, 0)
    const A = Array.from({ length: n + 1 }, (_, i) => [c - (RW / 2) * Math.cos(Math.PI * i / n), RS + (RW / 2) * Math.sin(Math.PI * i / n)])
    for (let i = 0; i < n; i++) {
      const [[s0, h0], [s1, h1]] = [A[i], A[i + 1]]
      poly(brick, [f.P(s0, h0), f.P(s1, h1), f.P(s1, TOP), f.P(s0, TOP)], f.N)
      poly(brick, [f.P(s0, h0), f.P(s1, h1), f.P(s1, h1, -RD), f.P(s0, h0, -RD)], [f.t[0] * (c - (s0 + s1) / 2), f.t[1] * (c - (s0 + s1) / 2), RS - (h0 + h1) / 2])
      poly(brick, [f.P(s0, 0, -RD), f.P(s1, 0, -RD), f.P(s1, h1, -RD), f.P(s0, h0, -RD)], f.N)
    }
    for (const sg of [-1, 1]) poly(brick, [f.P(c + sg * RW / 2, 0), f.P(c + sg * RW / 2, 0, -RD), f.P(c + sg * RW / 2, RS, -RD), f.P(c + sg * RW / 2, RS)], [-sg * f.t[0], -sg * f.t[1], 0])
    if (detail) f.archRing(brick, c, RW, RW + 0.9, RS, 0.12, n)
  }
  // The pale band under the copper parapet.
  const B = rect(TX - TH - 0.2, TX + TH + 0.2, TY - TH - 0.2, TY + TH + 0.2)
  soffit(stone, T, B, TOP - 0.45); prism(stone, B, TOP - 0.45, TOP)
  // The gallery's sandstone balustrade on the brick top: small arches in front of the dark copper.
  {
    const P = rect(TX - TH, TX + TH, TY - TH, TY + TH), I = rect(TX - TH + 0.3, TX + TH - 0.3, TY - TH + 0.3, TY + TH - 0.3)
    prism(copper, P, TOP, TOP + 1.2, null)
    I.forEach((a, i) => { const b = I[(i + 1) % 4]; poly(copper, [[a[0], a[1], TOP], [a[0], a[1], TOP + 1.2], [b[0], b[1], TOP + 1.2], [b[0], b[1], TOP]], [-(b[1] - a[1]), b[0] - a[0], 0]) })
    P.forEach((a, i) => { const b = P[(i + 1) % 4], c = I[(i + 1) % 4], d = I[i]; poly(copper, [[a[0], a[1], TOP + 1.2], [b[0], b[1], TOP + 1.2], [c[0], c[1], TOP + 1.2], [d[0], d[1], TOP + 1.2]], [0, 0, 1]) })
    tFaces.forEach((f) => {
      if (!detail) { f.quad(stone, f.L / 2, f.L, TOP + 1.0, TOP + 1.2, 0.08); f.quad(stone, f.L / 2, f.L, TOP, TOP + 0.12, 0.08); return }
      // solid rails and posts: from above one looks in behind them at the corners
      f.block(stone, f.L / 2, f.L, TOP + 1.0, TOP + 1.2, 0.08); f.block(stone, f.L / 2, f.L, TOP, TOP + 0.12, 0.08)
      for (let k = 0; k <= 20; k++) f.block(stone, 0.1 + k * (f.L - 0.2) / 20, 0.2, TOP + 0.12, TOP + 1.0, 0.08)
    })
  }
  tFaces.forEach((f, k) => {
    const c = f.L / 2
    // Paired lancets in tall pointed recesses, two tiers; the roof hides the east face's lower tier, the west face has its own openings.
    if (k < 3) for (const sg of [-1, 1]) for (const [h, sp] of k === 1 ? [[35.0, 40.0]] : [[35.0, 40.0], [27.7, 30.5]]) {
      for (const dd of [-0.4, 0.4]) f.lancet(win, c + sg * 2.4 + dd, 0.58, h, sp, 0.06)
      if (detail) { f.frame(brick, c + sg * 2.4, 1.5, 1.9, h, sp, 0.14, 4); f.block(brick, c + sg * 2.4, 1.9, h - 0.2, h, 0.2) }
    }
  })
  {
    // The west front: round-headed openings in two tiers, single to the north, coupled to the south.
    const f = tFaces[3], c = f.L / 2
    for (const sg of [-1, 1]) { // the top tier: coupled round-headed openings under one round arch
      for (const dd of [-0.5, 0.5]) f.arched(win, c + sg * 2.4 + dd, 0.75, 35.0, 38.6, 0.06, 5)
      if (detail) { f.archRing(brick, c + sg * 2.4, 2.1, 2.6, 38.9, 0.12); for (const e of [-1, 1]) f.block(brick, c + sg * 2.4 + e * 1.175, 0.25, 35.0, 38.9, 0.12, null) }
      f.block(brick, c + sg * 2.4, 2.6, 34.8, 35.0, 0.18)
    }
    for (const [h, sp] of [[25.8, 27.9], [19.4, 21.4]]) {
      f.arched(win, c - 2.4, 1.7, h, sp, 0.06)
      for (const dd of [-0.5, 0.5]) f.arched(win, c + 2.4 + dd, 0.75, h, sp + 0.3, 0.06, 4)
      for (const sg of [-1, 1]) f.block(brick, c + sg * 2.4, 2.3, h - 0.2, h, 0.18)
      if (detail) for (const sg of [-1, 1]) { f.archRing(brick, c + sg * 2.4, 2.3, 2.8, sp + 0.85, 0.12); for (const e of [-1, 1]) f.block(brick, c + sg * 2.4 + e * 1.275, 0.25, h, sp + 0.85, 0.12, null); f.disc(win, c + sg * 2.4, sp + 1.4, 0.2, 0.06, 8) }
    }
    // Inside the recess: the tall window over the portal.
    const R = face([WEST + RD, TY + TH], [WEST + RD, TY - TH]), rc = R.L / 2
    R.block(brick, rc, RW, 0, 6.9, 0.3, copper)
    R.arched(win, rc, 2.3, 7.2, 11.4, 0.06)
    R.block(stone, rc, 2.6, 7.0, 7.2, 0.2)
    R.archRing(stone, rc, 2.3, 2.66, 11.4, 0.12)
    for (const sg of [-1, 1]) R.block(stone, rc + sg * 1.24, 0.18, 7.2, 11.4, 0.12, null)
    if (detail) { R.quad(stone, rc, 0.16, 7.2, 12.5, 0.12); R.quad(stone, rc, 2.3, 10.2, 10.36, 0.18); for (const sg of [-1, 1]) R.quad(stone, rc + sg * 0.58, 0.08, 7.2, 12.2, 0.12); for (const h of [8.2, 9.2, 11.3]) R.quad(stone, rc, 2.3, h, h + 0.08, 0.18); R.archRing(brick, rc, 3.0, 3.5, 11.4, 0.2) }
    // The baroque portal: steps, pilasters on plinths, the entablature, a broken segmental pediment round the statue, the bronze doors.
    // Everything but the steps starts at the street.
    R.step(rc, RW - 0.2, 0.2, 1.9); R.block(stone, rc, 2.6, 0.2, 0.4, 0.95)
    R.block(stone, rc, 3.6, 0.2, 5.0, 0.42, null)
    for (const sg of [-1, 1]) {
      R.block(stone, rc + sg * 1.6, 0.75, 0.2, 0.85, 0.75)
      R.block(stone, rc + sg * 1.6, 0.5, 0.85, 4.1, 0.58, null)
      R.block(stone, rc + sg * 1.6, 0.68, 4.1, 4.5, 0.72)
      R.pediment(stone, rc + sg * 1.95, rc + sg * 0.75, 5.55, 0.95, 0.75)
    }
    R.block(stone, rc, 3.75, 4.5, 5.1, 0.6); R.block(stone, rc, 4.1, 5.1, 5.55, 0.95)
    R.arched(copper, rc, 2.2, 0.4, 2.9, 0.48)
    if (detail) {
      R.archRing(stone, rc, 2.2, 2.6, 2.9, 0.52); R.block(stone, rc, 0.3, 3.85, 4.5, 0.62)
      R.quad(stone, rc, 0.06, 0.4, 2.9, 0.54)
      // the statue on its console
      R.block(stone, rc, 0.55, 5.55, 6.0, 0.6)
      const [x, y] = R.P(rc, 0, 0.45)
      stone.loft(([[0.16, 6.0], [0.24, 6.5], [0.27, 7.0], [0.1, 7.15], [0.15, 7.3], [0.02, 7.5]] as [number, number][]).map(([q, h]) => ngon(x, y, q, 6).map(([u, v]): V3 => [u, v, Z(h)])))
    }
    // The two baroque masses beside it, a plinth round their feet, broad moulded cornices, sheet-copper tops.
    for (const [s0, s1] of [[0.45, c - 2.3], [c + 2.3, f.L - 0.05]]) {
      const s = (s0 + s1) / 2, w = s1 - s0
      f.block(brick, s, w, 0, 11.4, 1.1, null)
      f.block(brick, s, w + 0.3, 0, 1.3, 1.3, stone)
      f.block(stone, s, w + 0.4, 11.4, 11.85, 1.35); f.block(stone, s, w + 0.8, 11.85, 12.3, 1.65)
      poly(stone, [f.P(s0 - 0.4, 12.3, 1.65), f.P(s1 + 0.4, 12.3, 1.65), f.P(s1 + 0.4, 12.9, 0), f.P(s0 - 0.4, 12.9, 0)], [f.N[0], f.N[1], 2])
      for (const [q, sg] of [[s0 - 0.4, -1], [s1 + 0.4, 1]]) poly(stone, [f.P(q, 12.3, 0), f.P(q, 12.3, 1.65), f.P(q, 12.9, 0)], [sg * f.t[0], sg * f.t[1], 0])
      if (detail) f.block(brick, s, w + 0.12, 10.5, 10.75, 1.2)
    }
  }

  // ===== The copper upper stage =============================================
  /** An octagon with main faces a wide at c from the centre; it need not be regular. Corners from 22.5 degrees on, counter-clockwise. */
  const oct = (c: number, a: number): XY[] => ([[c, a / 2], [a / 2, c], [-a / 2, c], [-c, a / 2], [-c, -a / 2], [-a / 2, -c], [a / 2, -c], [c, -a / 2]] as XY[]).map(([x, y]) => [TX + x, TY + y])
  const O = oct(OCT_C, OCT_A)
  prism(copper, O, TOP, OCT_TOP - 0.3, null)
  const oFaces = O.map((a, i) => face(a, O[(i + 1) % 8]))
  const fAt = (deg: number) => oFaces.find((f) => Math.abs(((Math.atan2(f.out[1], f.out[0]) * 180 / Math.PI - deg + 540) % 360) - 180) < 5)!
  const CL = 59.5 // the clocks' centres
  for (const deg of [0, 90, 180, 270]) {
    const f = fAt(deg), c = f.L / 2
    // The gilt clock: a ring 5.3 m across, twelve spokes, an inner ring, hands ending in a star and a crescent.
    f.ring(gilt, c, CL, 2.42, 2.65, 0.14, detail ? 32 : 16)
    for (let k = 0; k < 6; k++) { const u = Math.PI * k / 6; f.bar(gilt, c - 2.45 * Math.cos(u), CL - 2.45 * Math.sin(u), c + 2.45 * Math.cos(u), CL + 2.45 * Math.sin(u), detail ? 0.12 : 0.16, 0.14) }
    if (detail) {
      f.ring(gilt, c, CL, 1.22, 1.36, 0.14, 24)
      const hand = (deg: number, len: number) => { const u = deg * Math.PI / 180; f.bar(tile, c, CL, c + len * Math.cos(u), CL + len * Math.sin(u), 0.16, 0.22); return [c + len * Math.cos(u), CL + len * Math.sin(u)] }
      const [sx, sh] = hand(60, 1.75), [mx, mh] = hand(128, 2.75)
      for (let k = 0; k < 4; k++) { const u = Math.PI * (k / 4 + 0.08); f.bar(gilt, sx - 0.42 * Math.cos(u), sh - 0.42 * Math.sin(u), sx + 0.42 * Math.cos(u), sh + 0.42 * Math.sin(u), 0.2, 0.3) }
      for (let k = 0; k < 5; k++) { const p = (j: number, R: number): V3 => { const u = 2.23 + Math.PI + (j - 2.5) * 0.55; return f.P(mx + 0.3 * Math.cos(2.23) + R * Math.cos(u), mh + 0.3 * Math.sin(2.23) + R * Math.sin(u), 0.3) }, th = (j: number) => 0.42 - 0.16 * Math.sin(Math.PI * j / 5); poly(gilt, [p(k, 0.42), p(k + 1, 0.42), p(k + 1, th(k + 1)), p(k, th(k))], f.N) }
      f.disc(gilt, c, CL, 0.24, 0.3, 10)
    }
    // Three belfry openings above with a low railing, three openings at the gallery.
    for (const k of [-1, 0, 1]) {
      f.quad(win, c + k * 1.6, 1.0, 63.7, 67.6, 0.06)
      f.quad(win, c + k * 1.6, 1.0, TOP + 0.05, 46.2, 0.06)
      if (detail) { f.quad(copper, c + k * 1.6, 1.0, 64.95, 65.1, 0.18); for (const d of [-0.25, 0, 0.25]) f.quad(copper, c + k * 1.6 + d, 0.09, 63.7, 64.95, 0.12) }
    }
    if (detail) f.block(copper, c, 4.5, 63.45, 63.65, 0.14)
  }
  // Standing seams on the octagon in the detail model, broken round the clocks and openings.
  if (detail) for (const f of oFaces) {
    const main = f.L > 5, n = main ? 8 : 5
    for (let k = 1; k < n; k++) { const s = f.L * k / n; for (const [h0, h1] of main ? [[46.4, 56.6], [67.8, OCT_TOP - 0.4]] : [[TOP, OCT_TOP - 0.4]]) if (main || Math.abs(s - f.L / 2) > 0.5) f.quad(copper, s, 0.07, h0, h1, 0.06) }
  }

  // The four diagonal fins, out to the tower's corners: a passage at the gallery, a tall slot over it, a low outer step.
  for (const deg of [45, 135, 225, 315]) {
    const u = deg * Math.PI / 180, ax: XY = [Math.cos(u), Math.sin(u)], nx: XY = [-ax[1], ax[0]], hw = 0.45
    const at = (r: number, s: number): XY => [TX + ax[0] * r + nx[0] * s, TY + ax[1] * r + nx[1] * s]
    const slab = (r0: number, r1: number, h0: number, h1: number) => {
      const ring = [at(r0, -hw), at(r1, -hw), at(r1, hw), at(r0, hw)]
      prism(copper, ring, h0, h1)
      if (h0 > TOP) poly(copper, ring.map(([x, y]): V3 => [x, y, h0]), [0, 0, -1])
    }
    slab(6.0, 7.1, 46.3, 65.0)       // inner post, over the passage
    slab(7.1, 7.7, 46.3, 49.8)       // under the slot
    slab(7.1, 7.7, 63.0, 65.0)       // over the slot
    slab(7.7, 9.1, TOP, 65.0)        // outer post
    slab(9.1, 9.75, TOP, 50.0)       // the low outer step
  }

  // ===== The spire ==========================================================
  // The octagon's top slopes in to the spire's narrower, more regular foot; a gilt cone ends the spire.
  const at8 = (c: number, a: number, h: number) => oct(c, a).map(([x, y]): V3 => [x, y, Z(h)])
  const taper = (h: number) => (124.9 - h) / (124.9 - OCT_TOP)
  copper.loft([at8(OCT_C, OCT_A, OCT_TOP - 0.3), at8(SPIRE_C, SPIRE_A, OCT_TOP), at8(SPIRE_C * taper(GILT0), SPIRE_A * taper(GILT0), GILT0)])
  gilt.loft([at8(SPIRE_C * taper(GILT0) + 0.06, SPIRE_A * taper(GILT0) + 0.05, GILT0), at8(0.42, 0.36, GILT1), at8(0.02, 0.02, GILT1 + 0.1)])
  soffit(gilt, oct(SPIRE_C * taper(GILT0), SPIRE_A * taper(GILT0)), oct(SPIRE_C * taper(GILT0) + 0.06, SPIRE_A * taper(GILT0) + 0.05), GILT0)
  if (detail) {
    // Raised hips along the spire's eight edges and seams between them.
    const rib = (a: XY, b: XY, w: number, d: number, h1: number) => {
      const ra = Math.hypot(a[0] - TX, a[1] - TY), ux = (a[0] - TX) / ra, uy = (a[1] - TY) / ra, tx = -uy * w, ty = ux * w
      poly(copper, [[a[0] + tx + ux * d, a[1] + ty + uy * d, OCT_TOP], [a[0] - tx + ux * d, a[1] - ty + uy * d, OCT_TOP], [b[0] - tx * 0.5 + ux * d, b[1] - ty * 0.5 + uy * d, h1], [b[0] + tx * 0.5 + ux * d, b[1] + ty * 0.5 + uy * d, h1]], [ux, uy, 0.1])
    }
    const C0 = oct(SPIRE_C, SPIRE_A), C1 = oct(SPIRE_C * taper(GILT0), SPIRE_A * taper(GILT0))
    for (let k = 0; k < 8; k++) rib(C0[k], C1[k], 0.12, 0.07, GILT0)
  }
  // The gilt top: a stem, a flattened ball and a plain needle.
  const turned = (part: Part, steps: [number, number][], n: number) =>
    part.loft(steps.map(([r, h]) => ngon(TX, TY, Math.max(r, 0.01), n).map(([x, y]): V3 => [x, y, Z(h)])))
  turned(gilt, [[0.16, GILT1], [0.14, 121.35], [0.5, 121.45], [0.75, 121.9], [0.5, 122.35], [0.12, 122.45], [0.1, 123.6], [0.06, 124.9], [0.01, 125.0]], detail ? 12 : 8)

  return { brick, tile, copper, gilt, stone, win }
}

// ===== Materials ============================================================
/** Floodlight, after "Jakobi - panoramio" (at night from the east): choir, sacristy and annex bright from the ground, the
 *  tower's brick from the roof, the copper stage and the spire only faintly; never faces that look up. */
const flood = (p: V3, n: V3) => {
  if (n[2] > 0.6) return 0
  const h = p[2] - LIFT // above the street
  if (h > TOP + 1.3) return h < GILT0 ? 0.3 : 0.6
  if (Math.abs(p[0] - TX) < 7.8 && Math.abs(p[1] - TY) < 7.8 && h > 14) return 0.7
  return h < 18 ? (p[0] > 23 || p[1] > 14 ? 0.9 : 0.5) : 0
}
if (import.meta.main) {
  for (const detail of [false, true]) {
    const m = build(detail)
    const parts = [
      { part: m.brick, material: { ...finish('jacobi-brick', 0x9a5c45), floodlight: flood } as MaterialSpec },
      { part: m.tile, material: { ...finish('jacobi-tile', 0x6e4638) } },
      { part: m.copper, material: { ...finish('jacobi-copper', 0x564b46, 0.6), floodlight: flood } as MaterialSpec },
      { part: m.gilt, material: { ...finish('jacobi-gilt', 0xc9a24a, 0.4), floodlight: flood } as MaterialSpec },
      { part: m.stone, material: { ...finish('jacobi-sandstone', 0xdcd6c6), floodlight: flood } as MaterialSpec },
      { part: m.win, material: { ...PALETTE.window } },
    ]
    const name = detail ? 'hamburg-st-jacobi.detail' : 'hamburg-st-jacobi'
    const glb = writeGlb('hamburg-st-jacobi', parts)
    await Bun.write(new URL(`../models/${name}.glb`, import.meta.url), glb)
    console.log(`${name} ${parts.reduce((k, p) => k + p.part.triangles, 0)} triangles, ${(glb.length / 1024).toFixed(0)} KB`)
  }
}
