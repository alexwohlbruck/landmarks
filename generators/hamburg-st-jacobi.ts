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
 * 1. The square brick west tower to its cornice at 43.5 m, with paired
 *    lancets on each face and on the west front the deep round-arched
 *    recess with its tall window and the sandstone portal between two
 *    baroque buttress masses.
 * 2. The dark copper upper stage (1963): an octagonal shaft to 73.5 m with
 *    the gilt clock rings on its four main faces and three belfry openings
 *    above them, and four tall slotted fins standing out along the
 *    diagonals to the tower's corners (stepped: low outer part to 50 m,
 *    tall inner part to 64 m).
 * 3. The plain octagonal copper spire to 125 m with its gilt top: there is
 *    no lantern; the "break" near the top is the gilt needle and ball
 *    (photos 2013-2026).
 * 4. The one huge brown-tiled roof over the whole hall, asymmetric: the
 *    ridge stands 1.65 m north of the axis, so the south slope (over the
 *    added fourth aisle) is long and comes down to 13 m, the north slope is
 *    steep; a brick gable at the west behind the tower.
 * 5. The east end: the polygonal choir under its very steep roof rising to
 *    the ridge, and the south-east chapel's small hipped roof breaking out
 *    of the south slope.
 * Secondary: the neo-Gothic south porch (gable, rose window, pinnacles),
 * the tall traceried windows and the corbel frieze under the south eaves,
 * the stepped buttresses of the choir, the baroque sacristy at the
 * north-east (hipped orange roof, dormer, white cornice) and the long low
 * north annex, the west front's corner masses with white cornices.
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
 *   colours. The LoD2-DE height service did not answer during this build
 *   (several retries), so no LoD2 heights were used: see doubts.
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
 *
 * Measured / published / estimated
 * - Plan: OSM, checked on the 2024 orthophoto. The tower is OSM's part made
 *   square (14.5 m); the octagon OSM's (10.8 m across).
 * - Heights: tower cornice 43.5 m (OSM), spire 125 m (published, OSM),
 *   ridge 35.5 m (OSM). Read from photos, scaled on the tower: the
 *   octagon's top 72.5-76 m ("hf.phb", "v. SO"; 73.5 used, OSM's spire part
 *   starts at 74), the fins' tops 64 m, the clock centres 59.5 m (3.6 m
 *   rings), the belfry openings 65.5-69 m, the roof meeting the tower's
 *   south face at about 26-27 m. The eaves from "v. SO": the choir's 17.7 m
 *   (half the ridge, from the choir roof's height against its wall), the
 *   south wall's 13 m (lower than the choir's), the north wall's 17.3 m
 *   (OSM's 18, the slope from the orthophoto's self-shadowed north side).
 * - Estimated from photos: windows (sills, springings), buttresses, the
 *   porch (eaves 6.5, ridge 11), the sacristy (eaves 11.5, ridge 17), the
 *   north annex (eaves 7.5, a lean-to to 12.5), the west masses (11 m).
 * - Colours sampled from the photos: brick 0x9a5c45 (deep red-brown, the
 *   church's faded older brick), roof tiles 0x6a4a40, copper 0x564b46 (the
 *   recoppered upper stage and spire are near-black brown today, silvery
 *   only in low sun; not verdigris), gilt rings and top, light sandstone.
 *   The sacristy's and annex's orange tile roofs share the brick colour
 *   (six materials).
 * - Night: the tower is floodlit up to the spire's foot and the spire
 *   faintly; the walls a little; windows and belfry openings glow.
 *
 * Ground: the map's terrain (Mapterhorn) under the outline rises about
 * 10 m from the choir to the north-west corner. That is the surface model's
 * neighbouring department stores, not the ground: the photos show the
 * Jacobikirchhof and Steinstraße nearly level round the church. The model
 * keeps the photos' level street (LIFT 0) and the walls run down to
 * y = 0. Lifting it to the map's highest ground (as St. Petri does) would
 * stand the choir on about 13 m of blank wall. `bun tools/terrain.ts check`
 * at the placement (bearing 355): base nowhere above the drawn terrain;
 * 74.7 of 488.9 m² of visible tops under it, deepest 9.1 m, all on the
 * west and north-west: the west portal and the window sills of the west
 * front (sandstone, 3-5.4 m), the corner masses' cornices (10 m) and the
 * north annex's west sills sink into the map's ground there; the main
 * portal is under it on the map.
 *
 * No night photo was found; the night look is planned, not matched.
 *
 * Doubts: LoD2 heights could not be fetched, so the eaves rest on photos
 * and OSM; the north wall above the annex is seen only in part; the north
 * annex's roof form (lean-to) is read from one photo; window counts on the
 * north and the west part of the south wall are approximate.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

type XY = [number, number]

const LIFT = 0
const Z = (h: number) => (h <= 0 ? 0 : h + LIFT)

// ===== Plan and heights ======================================================
const SOUTH = -19.0, NORTH = 14.4, WEST = -31.1, HALL_E = 23.5
const RY = 1.65, RIDGE = 35.5
const EAVE_S = 13.0, EAVE_N = 17.3, EAVE_E = 17.7
const SLOPE_S = (RIDGE - EAVE_S) / (RY - SOUTH), SLOPE_N = (RIDGE - EAVE_N) / (NORTH - RY)
const CH_W = 6.0, SLOPE_CH = (RIDGE - EAVE_E) / CH_W // the choir: half width, slope
const TX = -23.85, TY = 1.3, TH = 7.25 // the tower's centre and half width
const TOP = 43.5 // the brick tower's cornice
const OCT_R = 5.4, OCT_TOP = 73.5 // the octagon: half across flats, top
const TIP = 115.5 // the copper spire's tip, under the gilt needle (about 5 m of gilt above it)

/** The hall's ring, counter-clockwise; the west edge is the gable. */
const HALL: XY[] = [[WEST, SOUTH], [HALL_E, SOUTH], [HALL_E, NORTH], [WEST, NORTH]]
/** The choir's ring, reaching west under the main roof; its west edge is open. */
const CHOIR: XY[] = [[17, -4.4], [30.7, -4.4], [34.2, -0.9], [34.2, 4.1], [30.7, 7.6], [17, 7.6]]
/** The south-east chapel, closing the added south aisle. */
const SECH: XY[] = [[21.0, SOUTH], [25.8, SOUTH], [28.2, -16.6], [28.2, -11.0], [26.2, -4.4], [21.0, -4.4]]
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

// The hall's roof: south, east (a steep hip, hidden by the choir's roof), north; the west gable is open.
const HALL_ROOF = planes(HALL, [EAVE_S, EAVE_E, EAVE_N, 0], [SLOPE_S, SLOPE_CH, SLOPE_N, 0], [3])
const CHOIR_ROOF = planes(CHOIR, EAVE_E, SLOPE_CH, [5])
// The chapel's own hips, never above the hall's south slope (it runs into it).
const SECH_ROOF = [...planes(SECH, EAVE_S, [1.35, 1.35, 1.35, 1.35, 0, 0], [4, 5]), HALL_ROOF[0]]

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
  function envelope(part: Part, ring: XY[], ps: Plane[], over = 0.35) {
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
      let region = grown
      ps.forEach((Q, j) => { if (j !== i) region = clip(region, (p) => ph(P, p) - ph(Q, p) - (j < i ? 1e-7 : 0)) })
      if (region.length >= 3) poly(part, region.map((p): V3 => [p[0], p[1], ph(P, p)]), [0, 0, 1])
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
    const block = (part: Part, s: number, w: number, h0: number, h1: number, d: number, top: Part | null = part) => {
      const [p, q] = [s - w / 2, s + w / 2]
      poly(part, [P(p, h0, d), P(q, h0, d), P(q, h1, d), P(p, h1, d)], N)
      poly(part, [P(p, h0, 0), P(p, h0, d), P(p, h1, d), P(p, h1, 0)], [-t[0], -t[1], 0])
      poly(part, [P(q, h0, 0), P(q, h0, d), P(q, h1, d), P(q, h1, 0)], [t[0], t[1], 0])
      if (top) poly(top, [P(p, h1, 0), P(q, h1, 0), P(q, h1, d), P(p, h1, d)], [0, 0, 1])
    }
    /** A big traceried window: a brick reveal, the glazing, a sill; tracery in the detail model. */
    const big = (s: number, w: number, h0: number, spring: number, lights: number) => {
      const n = detail ? 6 : 3, R = 0.3, D = 0.22
      for (const sg of [-1, 1]) block(brick, s + sg * (w / 2 + R / 2), R, h0, spring, D, null)
      const o = pointed(s, w + 2 * R, spring, D, n), i = pointed(s, w, spring, D, n)
      for (let k = 0; k < o.length - 1; k++) poly(brick, [o[k], o[k + 1], i[k + 1], i[k]], N)
      block(stone, s, w + 2 * R + 0.1, h0 - 0.3, h0, D + 0.08)
      lancet(win, s, w, h0, spring, 0.06)
      if (detail) {
        const bar = 0.17
        for (let k = 1; k < lights; k++) block(stone, s - w / 2 + w * k / lights, bar, h0, spring + w * 0.18, 0.12, null)
        quad(stone, s, w, h0 + (spring - h0) * 0.62, h0 + (spring - h0) * 0.62 + bar, 0.12)
        ring(stone, s, spring + w * 0.42, w * 0.2, w * 0.2 + bar, 0.12, 10)
      }
    }
    return { L, t, out, P, N, quad, pointed, lancet, arched, disc, ring, block, big }
  }
  type Face = ReturnType<typeof face>

  /** A stepped buttress on face f at s. */
  function buttress(f: Face, s: number, w: number, d: number, h: number) {
    f.block(brick, s, w, 0, h * 0.6, d, null)
    f.block(brick, s, w, h * 0.6, h, d * 0.65, null)
    // Sloped weatherings over each step.
    for (const [hh, dd, d2] of [[h * 0.6, d, d * 0.65], [h, d * 0.65, 0]] as [number, number, number][]) {
      poly(tile, [f.P(s - w / 2, hh, dd), f.P(s + w / 2, hh, dd), f.P(s + w / 2, hh + (dd - d2) * 0.9, d2), f.P(s - w / 2, hh + (dd - d2) * 0.9, d2)], [f.N[0], f.N[1], 1])
      poly(brick, [f.P(s - w / 2, hh, d2), f.P(s - w / 2, hh, dd), f.P(s - w / 2, hh + (dd - d2) * 0.9, d2)], [-f.t[0], -f.t[1], 0])
      poly(brick, [f.P(s + w / 2, hh, d2), f.P(s + w / 2, hh + (dd - d2) * 0.9, d2), f.P(s + w / 2, hh, dd)], [f.t[0], f.t[1], 0])
    }
  }

  // ===== The hall ===========================================================
  roofWall(brick, [WEST, SOUTH], [HALL_E, SOUTH], HALL_ROOF)
  roofWall(brick, [HALL_E, 7.6], [HALL_E, NORTH], HALL_ROOF)
  roofWall(brick, [HALL_E, NORTH], [WEST, NORTH], HALL_ROOF)
  roofWall(brick, [WEST, NORTH], [WEST, TY + TH], HALL_ROOF)
  roofWall(brick, [WEST, TY - TH], [WEST, SOUTH], HALL_ROOF)
  envelope(tile, HALL, HALL_ROOF)
  // The south-east chapel and the choir.
  SECH.forEach((a, i) => { if (i < 4) roofWall(brick, i === 0 ? [HALL_E, SOUTH] : a, SECH[(i + 1) % SECH.length], SECH_ROOF) })
  envelope(tile, SECH, SECH_ROOF, 0.3)
  CHOIR.forEach((a, i) => { if (i < 5) roofWall(brick, i === 0 ? [HALL_E, -4.4] : a, CHOIR[(i + 1) % CHOIR.length], CHOIR_ROOF) })
  envelope(tile, CHOIR, CHOIR_ROOF, 0.3)

  // The corbel frieze under the eaves: a projecting band, small arches in the detail model.
  const fS = face([WEST, SOUTH], [21.0, SOUTH]) // the south wall, s = x - WEST
  const frieze = (f: Face, s0: number, s1: number, h: number) => {
    f.block(brick, (s0 + s1) / 2, s1 - s0, h - 0.9, h - 0.05, 0.22)
    f.quad(stone, (s0 + s1) / 2, s1 - s0, h - 1.05, h - 0.9, 0.24)
    if (detail) { const n = Math.floor((s1 - s0) / 0.9); for (let k = 0; k < n; k++) f.lancet(tile, s0 + (k + 0.5) * (s1 - s0) / n, 0.42, h - 0.85, h - 0.55, 0.28, 3) }
  }
  frieze(fS, 0.2, 21.0 - WEST - 0.2, EAVE_S)
  const fE1 = face([25.8, SOUTH], [28.2, -16.6]), fE2 = face([28.2, -16.6], [28.2, -11.0]), fE3 = face([28.2, -11.0], [26.2, -4.4])
  const fSE0 = face([21.0, SOUTH], [25.8, SOUTH])
  for (const f of [fSE0, fE1, fE2, fE3]) frieze(f, 0.1, f.L - 0.1, EAVE_S)
  const choirFaces = [face([26.2, -4.4], [30.7, -4.4]), face([30.7, -4.4], [34.2, -0.9]), face([34.2, -0.9], [34.2, 4.1]), face([34.2, 4.1], [30.7, 7.6]), face([30.7, 7.6], [24.7, 7.6])]
  for (const f of choirFaces.slice(0, 4)) frieze(f, 0.1, f.L - 0.1, EAVE_E)

  // ===== Windows and buttresses =============================================
  // South wall: tall traceried windows between buttresses; the porch in the middle.
  const southBays = [-26.0, -19.8, -14.3, -10.9, -5.8, -3.0, 9.2, 11.6, 16.7, 19.5]
  for (const x of southBays) fS.big(x - WEST, 2.2, 3.6, 8.6, 2)
  for (const x of [-22.9, -17.0, -8.5, 13.9]) buttress(fS, x - WEST, 1.4, 1.4, 10.5)
  // The chapel's angled faces.
  fE1.big(fE1.L / 2, 1.8, 3.6, 8.6, 2)
  fE2.big(fE2.L / 2, 2.4, 3.6, 8.6, 2)
  fE3.big(fE3.L / 2, 2.2, 3.6, 8.6, 2)
  for (const f of [fE1, fE2]) buttress(f, f.L, 1.2, 1.3, 10.5)
  // The choir: tall windows on each face, stepped buttresses at its corners.
  choirFaces.slice(0, 4).forEach((f, k) => {
    f.big(f.L / 2, k === 0 ? 2.2 : 2.6, 3.2, 13.0, 3)
    if (k > 0) buttress(f, 0, 1.3, 1.8, 15.5)
  })
  // North wall over the annex: a strip of small round-headed windows.
  const fN = face([HALL_E, NORTH], [WEST, NORTH]) // s = HALL_E - x
  for (let x = -15; x <= 21; x += 4.5) fN.arched(win, HALL_E - x, 1.1, 13.4, 15.4, 0.06)
  for (const x of [-26.5]) fN.big(HALL_E - x, 2.6, 3.0, 11.5, 2)
  // West front: corner masses with white cornices, the gable's windows.
  const fW = face([WEST, NORTH], [WEST, SOUTH]) // s = NORTH - y
  for (const y of [-12.0]) buttress(fW, NORTH - y, 1.4, 1.3, 11)
  fW.big(NORTH - -15.4, 2.6, 4.0, 11.0, 2)
  fW.big(NORTH - 11.6, 1.8, 4.0, 11.0, 2)
  if (detail) for (const y of [-15.4, -10]) fW.lancet(tile, NORTH - y, 0.9, 16.5, 18.5, 0.06)
  // The corner masses (OSM's outline bumps at the north-west and south-west corners).
  prism(brick, rect(-32.3, -28.6, 12.6, 16.1), 0, 10)
  prism(stone, rect(-32.6, -28.3, 12.3, 16.4), 10, 10.7, tile)
  prism(brick, rect(-32.5, -27.9, -21.4, -17.6), 0, 9.5)
  prism(stone, rect(-32.8, -27.6, -21.7, -17.3), 9.5, 10.2, tile)

  // ===== The south porch ====================================================
  {
    const x0 = -0.5, x1 = 6.5, y0 = -25.4, E = 6.5, R = 11.0, xc = (x0 + x1) / 2
    prism(brick, rect(x0, x1, y0, SOUTH), 0, E, null)
    const pf = face([x0, y0], [x1, y0])
    poly(brick, [pf.P(0, E), pf.P(x1 - x0, E), pf.P((x1 - x0) / 2, R)], pf.N)
    poly(tile, [[x0 - 0.3, y0 - 0.3, E - 0.2], [xc, y0 - 0.3, R], [xc, SOUTH, R], [x0 - 0.3, SOUTH, E - 0.2]], [-1, 0, 1])
    poly(tile, [[x1 + 0.3, y0 - 0.3, E - 0.2], [x1 + 0.3, SOUTH, E - 0.2], [xc, SOUTH, R], [xc, y0 - 0.3, R]], [1, 0, 1])
    // Coping, rose window, portal, corner buttresses with pinnacles, a cross.
    const w = x1 - x0
    for (const [s0, h0, s1, h1] of [[0, E, w / 2, R], [w / 2, R, w, E]]) {
      poly(stone, [pf.P(s0, h0, 0.15), pf.P(s1, h1, 0.15), pf.P(s1, h1 + 0.35, 0.15), pf.P(s0, h0 + 0.35, 0.15)], pf.N)
      poly(stone, [pf.P(s0, h0, -0.06), pf.P(s1, h1, -0.06), pf.P(s1, h1 + 0.35, -0.06), pf.P(s0, h0 + 0.35, -0.06)], [-pf.N[0], -pf.N[1], 0])
      poly(stone, [pf.P(s0, h0 + 0.35, -0.06), pf.P(s1, h1 + 0.35, -0.06), pf.P(s1, h1 + 0.35, 0.15), pf.P(s0, h0 + 0.35, 0.15)], [0, 0, 1])
    }
    pf.disc(stone, w / 2, 7.9, 1.25, 0.08, detail ? 16 : 10)
    pf.disc(win, w / 2, 7.9, 0.95, 0.14, detail ? 16 : 10)
    if (detail) for (let k = 0; k < 6; k++) { const u = Math.PI * k / 6; pf.quad(stone, w / 2, 0.14, 7.9 - 0.95 * Math.abs(Math.sin(u + Math.PI / 2)), 7.9 + 0.95 * Math.abs(Math.sin(u + Math.PI / 2)), 0.2) }
    pf.lancet(stone, w / 2, 2.8, 0, 3.4, 0.1)
    pf.lancet(copper, w / 2, 2.0, 0, 3.0, 0.16)
    for (const s of [0.3, w - 0.3]) {
      pf.block(brick, s, 0.8, 0, E + 0.4, 0.6)
      const p = pf.P(s, 0, 0.3)
      prism(brick, rect(p[0] - 0.3, p[0] + 0.3, p[1] - 0.3, p[1] + 0.3), E + 0.4, E + 1.4, null)
      const ap: V3 = [p[0], p[1], E + 2.6]
      const sq = rect(p[0] - 0.35, p[0] + 0.35, p[1] - 0.35, p[1] + 0.35)
      sq.forEach((a, i) => { const b = sq[(i + 1) % 4]; poly(stone, [[a[0], a[1], E + 1.4], [b[0], b[1], E + 1.4], ap], [(a[0] + b[0]) / 2 - p[0], (a[1] + b[1]) / 2 - p[1], 0.3]) })
    }
    { const p = pf.P(w / 2, 0, 0.1); prism(stone, rect(p[0] - 0.09, p[0] + 0.09, p[1] - 0.09, p[1] + 0.09), R, R + 1.4); prism(stone, rect(p[0] - 0.45, p[0] + 0.45, p[1] - 0.08, p[1] + 0.08), R + 0.8, R + 1.0) }
    for (const [a, b] of [[[x0, SOUTH], [x0, y0]], [[x1, y0], [x1, SOUTH]]] as XY[][]) { const sf = face(a, b); sf.arched(win, sf.L / 2, 0.8, 2.2, 3.8) }
  }

  // ===== The baroque sacristy and the north annex ===========================
  {
    const SE = 11.5 // the sacristy's eaves
    prism(brick, SAC, 0, SE, null)
    const [x0, y0] = SAC[0], [x1, y1] = SAC[2]
    prism(stone, rect(x0 - 0.35, x1 + 0.35, y0 - 0.35, y1 + 0.35), SE - 0.6, SE, null)
    const roof = planes(rect(x0 - 0.35, x1 + 0.35, y0 - 0.35, y1 + 0.35), SE, 1.15)
    envelope(brick, rect(x0 - 0.35, x1 + 0.35, y0 - 0.35, y1 + 0.35), roof, 0.0)
    const fe = face([x1, y0], [x1, y1]), fn = face([x1, y1], [x0, y1])
    for (const f of [fe, fn]) {
      const n = f === fe ? 3 : 3
      for (let k = 0; k < n; k++) {
        const s = f.L * (k + 0.5) / n
        const blind = f === fe && k === 2
        f.arched(blind ? brick : win, s, 1.9, 6.4, 9.4, blind ? 0.1 : 0.06)
        f.arched(blind ? brick : win, s, 1.9, 1.3, 4.5, blind ? 0.1 : 0.06)
        if (detail && !blind) { f.quad(stone, s, 0.12, 6.4, 10.4, 0.12); f.quad(stone, s, 0.12, 1.3, 5.4, 0.12); f.quad(stone, s, 1.9, 8.3, 8.42, 0.12); f.quad(stone, s, 1.9, 3.3, 3.42, 0.12) }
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
    { const e = SE + 3.5 - 1.1 * 0.75 / 0.95; poly(brick, [[dx - 1.0, dy - 0.75, SE + 2.5], [dx - 1.0, dy + 0.75, SE + 2.5], [dx - 1.0, dy + 0.75, e], [dx - 1.0, dy, SE + 3.5], [dx - 1.0, dy - 0.75, e]], [-1, 0, 0]) }
  }
  {
    // The north annex: two storeys, a lean-to roof against the hall, hipped at its ends.
    const [a, b, c, d] = ANNEX
    prism(brick, ANNEX, 0, 7.5, null)
    const roof = [...planes([[a[0] - 0.3, a[1]], [b[0] + 0.3, b[1]], [c[0] + 0.3, c[1] + 0.3], [d[0] - 0.3, d[1] + 0.3]], [0, 7.3, 7.3, 7.3], [0, 1.4, 0.8, 1.4], [0])]
    envelope(brick, [[a[0] - 0.3, a[1]], [b[0] + 0.3, b[1]], [c[0] + 0.3, c[1] + 0.3], [d[0] - 0.3, d[1] + 0.3]], roof, 0)
    void roof
    const fa = face(c, d)
    for (let k = 0; k < 11; k++) {
      const s = fa.L * (k + 0.5) / 11
      fa.quad(win, s, 1.3, 4.3, 6.4, 0.06)
      fa.quad(win, s, 1.3, 1.0, 3.1, 0.06)
    }
    if (detail) fa.block(stone, fa.L / 2, fa.L, 7.0, 7.5, 0.2)
    const fw = face(d, a)
    fw.quad(win, fw.L / 2, 1.3, 4.3, 6.4, 0.06)
  }

  // ===== The tower ==========================================================
  const T = rect(TX - TH, TX + TH, TY - TH, TY + TH)
  prism(brick, T, 0, TOP, null)
  const tFaces = [0, 1, 2, 3].map((k) => face(T[k], T[(k + 1) % 4])) // south, east, north, west
  prism(stone, rect(TX - TH - 0.25, TX + TH + 0.25, TY - TH - 0.25, TY + TH + 0.25), TOP - 0.9, TOP - 0.45, null)
  poly(stone, rect(TX - TH - 0.25, TX + TH + 0.25, TY - TH - 0.25, TY + TH + 0.25).map(([x, y]): V3 => [x, y, TOP - 0.45]), [0, 0, 1])
  prism(brick, rect(TX - TH - 0.1, TX + TH + 0.1, TY - TH - 0.1, TY + TH + 0.1), TOP - 0.45, TOP, brick)
  // The copper gallery parapet on the brick top.
  {
    const P = rect(TX - TH, TX + TH, TY - TH, TY + TH), I = rect(TX - TH + 0.3, TX + TH - 0.3, TY - TH + 0.3, TY + TH - 0.3)
    prism(copper, P, TOP, TOP + 1.2, null)
    I.forEach((a, i) => { const b = I[(i + 1) % 4]; poly(copper, [[a[0], a[1], TOP], [a[0], a[1], TOP + 1.2], [b[0], b[1], TOP + 1.2], [b[0], b[1], TOP]], [-(b[1] - a[1]), b[0] - a[0], 0]) })
    P.forEach((a, i) => { const b = P[(i + 1) % 4], c = I[(i + 1) % 4], d = I[i]; poly(copper, [[a[0], a[1], TOP + 1.2], [b[0], b[1], TOP + 1.2], [c[0], c[1], TOP + 1.2], [d[0], d[1], TOP + 1.2]], [0, 0, 1]) })
    if (detail) tFaces.forEach((f) => { for (let k = 0; k < 14; k++) f.quad(win, 0.8 + k * (f.L - 1.6) / 13, 0.32, TOP + 0.3, TOP + 0.95, 0.06) })
  }
  tFaces.forEach((f, k) => {
    const c = f.L / 2, wd = detail ? 0.12 : 0.06 // glass 6 cm proud of the detail model's brick surrounds
    // Two tiers of paired lancets (the west face: the top tier only).
    for (const sg of [-1, 1]) for (const dd of [-0.55, 0.55]) {
      f.lancet(win, c + sg * 2.7 + dd, 0.8, 35.5, 39.4, wd)
      if (k !== 3) f.lancet(win, c + sg * 2.7 + dd, 0.7, 28.0, 30.8, wd)
    }
    if (detail) {
      for (const sg of [-1, 1]) { f.lancet(brick, c + sg * 2.7, 2.6, 35.2, 39.2, 0.06, 5); if (k !== 3) f.lancet(brick, c + sg * 2.7, 2.4, 27.7, 30.6, 0.06, 5) }
      // A frieze of small pointed arches under the cornice.
      for (let i = 0; i < 16; i++) f.lancet(tile, 0.6 + i * (f.L - 1.2) / 15, 0.4, TOP - 1.6, TOP - 1.3, 0.06, 3)
      for (const sg of [0, 1]) f.block(brick, sg ? f.L - 0.4 : 0.4, 0.8, 22, TOP - 0.9, 0.25, null)
    }
    if (k === 3) {
      // The west front: round-headed openings in two tiers, the deep arched recess, its window and the portal.
      for (const sg of [-1, 1]) {
        f.arched(win, c + sg * 2.7, 1.3, 29.6, 31.6, 0.06)
        f.arched(win, c + sg * 2.7, 1.3, 23.4, 25.6, wd)
        if (detail) { f.disc(win, c + sg * 2.7, 27.0, 0.35, 0.06, 10); f.arched(brick, c + sg * 2.7, 1.9, 23.0, 25.6, 0.06) }
      }
      f.arched(copper, c, 5.0, 3.5, 17.0, 0.06)            // the recess, dark
      f.arched(brick, c, 4.6, 3.5, 17.0, 0.12)
      f.arched(win, c, 2.6, 6.8, 14.6, 0.18)                // the tall window
      if (detail) { f.quad(stone, c, 0.16, 6.8, 15.9, 0.24); f.quad(stone, c, 2.6, 11.0, 11.14, 0.24); for (const sg of [-1, 1]) f.quad(stone, c + sg * 0.65, 0.1, 6.8, 15.7, 0.24) }
      // The portal: a sandstone surround with a broken pediment, the round-headed door.
      f.block(stone, c, 3.4, 0, 5.4, 0.35)
      f.block(stone, c, 3.9, 5.4, 6.0, 0.45)
      f.arched(copper, c, 1.9, 0, 3.0, 0.41)
      if (detail) { f.block(stone, c, 0.7, 6.0, 7.2, 0.4); for (const sg of [-1, 1]) f.block(stone, c + sg * 1.45, 0.35, 0, 5.4, 0.45) }
      // The baroque buttress masses beside the recess.
      for (const sg of [-1, 1]) {
        const s = c + sg * 4.4
        f.block(brick, s, 3.6, 0, 11.0, 1.2)
        f.block(stone, s, 4.0, 11.0, 11.6, 1.5)
        poly(tile, [f.P(s - 2.0, 11.6, 1.5), f.P(s + 2.0, 11.6, 1.5), f.P(s + 2.0, 12.4, 0), f.P(s - 2.0, 12.4, 0)], [f.N[0], f.N[1], 1])
        poly(brick, [f.P(s - 2.0, 11.6, 0), f.P(s - 2.0, 11.6, 1.5), f.P(s - 2.0, 12.4, 0)], [-f.t[0], -f.t[1], 0])
        poly(brick, [f.P(s + 2.0, 11.6, 0), f.P(s + 2.0, 12.4, 0), f.P(s + 2.0, 11.6, 1.5)], [f.t[0], f.t[1], 0])
      }
    }
  })

  // ===== The copper upper stage =============================================
  const oct = (r: number) => ngon(TX, TY, r / Math.cos(Math.PI / 8), 8, Math.PI / 8)
  prism(copper, oct(OCT_R), TOP, OCT_TOP, null)
  prism(copper, oct(OCT_R + 0.22), OCT_TOP - 0.5, OCT_TOP, copper)
  // The octagon's faces: 0 = east, 2 = north, 4 = west, 6 = south (counter-clockwise from east).
  const O = oct(OCT_R)
  const oFaces = O.map((a, i) => face(a, O[(i + 1) % 8]))
  // ngon with phase pi/8 puts corners at 22.5 deg, so face i spans 22.5+45i .. 67.5+45i: rotate so face 0 is east.
  const fAt = (deg: number) => oFaces.find((f) => Math.abs(((Math.atan2(f.out[1], f.out[0]) * 180 / Math.PI - deg + 540) % 360) - 180) < 5)!
  for (const deg of [0, 90, 180, 270]) {
    const f = fAt(deg), c = f.L / 2
    // The gilt clock ring with its spokes.
    f.ring(gilt, c, 59.5, 1.45, 1.8, 0.12, detail ? 24 : 12)
    const spokes = detail ? 8 : 4
    for (let k = 0; k < spokes; k++) {
      const u = Math.PI * k / spokes, dx = Math.cos(u) * 1.45, dz = Math.sin(u) * 1.45, w = detail ? 0.08 : 0.12
      const nx = -Math.sin(u) * w, nz = Math.cos(u) * w
      poly(gilt, [f.P(c - dx + nx, 59.5 - dz + nz, 0.12), f.P(c + dx + nx, 59.5 + dz + nz, 0.12), f.P(c + dx - nx, 59.5 + dz - nz, 0.12), f.P(c - dx - nx, 59.5 - dz - nz, 0.12)], f.N)
    }
    if (detail) f.disc(gilt, c, 59.5, 0.3, 0.14, 10)
    // Three belfry openings above, three small openings at the foot.
    for (const k of [-1, 0, 1]) {
      f.quad(win, c + k * 1.15, 0.75, 65.5, 69.0, 0.12)
      f.quad(win, c + k * 1.15, 0.55, 45.4, 46.9, 0.12)
    }
    if (detail) f.quad(copper, c, 3.6, 64.9, 65.3, 0.18)
  }
  // The diagonal faces: a tall narrow slit each.
  for (const deg of [45, 135, 225, 315]) { const f = fAt(deg); f.quad(win, f.L / 2, 0.35, 52, 62, 0.06) }
  // Standing seams on the octagon in the detail model.
  if (detail) for (const f of oFaces) for (let k = 1; k < 5; k++) f.quad(copper, f.L * k / 5, 0.07, TOP + 1.2, OCT_TOP - 0.5, 0.06)

  // The four diagonal fins: a tall slotted inner part, a low outer step.
  for (const deg of [45, 135, 225, 315]) {
    const u = deg * Math.PI / 180, ax: XY = [Math.cos(u), Math.sin(u)], nx: XY = [-ax[1], ax[0]], hw = 0.55
    const at = (r: number, s: number): XY => [TX + ax[0] * r + nx[0] * s, TY + ax[1] * r + nx[1] * s]
    const slab = (r0: number, r1: number, h0: number, h1: number) => prism(copper, [at(r0, -hw), at(r1, -hw), at(r1, hw), at(r0, hw)], h0, h1)
    slab(5.0, 6.9, TOP, 64.0)        // inner post
    slab(7.5, 8.2, TOP, 64.0)        // outer post
    slab(6.9, 7.5, TOP, 47.0)        // under the slot
    slab(6.9, 7.5, 61.5, 64.0)       // over the slot
    slab(8.2, 9.9, TOP, 50.0)        // the low outer step
    if (detail) { slab(5.0, 8.2, 64.0, 64.35); slab(8.2, 9.9, 50.0, 50.3) }
  }

  // ===== The spire ==========================================================
  copper.loft([oct(OCT_R - 0.1).map(([x, y]): V3 => [x, y, Z(OCT_TOP)]), oct(0.22).map(([x, y]): V3 => [x, y, Z(TIP)])])
  if (detail) {
    // Raised hips along the spire's eight edges.
    const C0 = oct(OCT_R - 0.1), C1 = oct(0.22)
    for (let k = 0; k < 8; k++) {
      const a = C0[k], b = C1[k], ra = Math.hypot(a[0] - TX, a[1] - TY), w = 0.12
      const ux = (a[0] - TX) / ra, uy = (a[1] - TY) / ra
      const tx = -uy * w, ty = ux * w
      poly(copper, [[a[0] + tx + ux * 0.06, a[1] + ty + uy * 0.06, OCT_TOP], [a[0] - tx + ux * 0.06, a[1] - ty + uy * 0.06, OCT_TOP], [b[0] - tx * 0.3, b[1] - ty * 0.3, TIP - 1], [b[0] + tx * 0.3, b[1] + ty * 0.3, TIP - 1]], [ux, uy, 0.15])
    }
  }
  // The gilt top: needle, ball, a small cross.
  const turned = (part: Part, steps: [number, number][], n = 8) =>
    part.loft(steps.map(([r, h]) => ngon(TX, TY, Math.max(r, 0.01), n).map(([x, y]): V3 => [x, y, Z(h)])))
  turned(gilt, [[0.5, TIP - 1.0], [0.45, TIP], [0.14, 120.6], [0.35, 120.75], [0.62, 121.3], [0.35, 121.85], [0.07, 122.0], [0.07, 124.9], [0.01, 125.0]])
  prism(gilt, rect(TX - 0.5, TX + 0.5, TY - 0.05, TY + 0.05), 123.7, 123.95)
  prism(gilt, rect(TX - 0.09, TX + 0.09, TY - 0.06, TY + 0.06), 123.2, 124.6)

  return { brick, tile, copper, gilt, stone, win }
}

// ===== Materials ============================================================
/** Floodlight: the tower to the spire's foot, the spire faintly, the walls a little; never faces that look up. */
const flood = (p: V3, n: V3) => {
  if (n[2] > 0.6) return 0
  const tower = Math.abs(p[0] - TX) < 10.5 && Math.abs(p[1] - TY) < 10.5
  if (tower) return p[2] < OCT_TOP + 1 ? 0.95 : Math.max(0, 0.6 * (1 - (p[2] - OCT_TOP) / 40))
  return p[2] < 18 ? 0.45 : 0
}
if (import.meta.main) {
  for (const detail of [false, true]) {
    const m = build(detail)
    const parts = [
      { part: m.brick, material: { ...finish('jacobi-brick', 0x9a5c45), floodlight: flood } as MaterialSpec },
      { part: m.tile, material: { ...finish('jacobi-tile', 0x6e4638) } },
      { part: m.copper, material: { ...finish('jacobi-copper', 0x564b46, 0.6), floodlight: flood } as MaterialSpec },
      { part: m.gilt, material: { ...finish('jacobi-gilt', 0xc9a24a, 0.4), floodlight: flood } as MaterialSpec },
      { part: m.stone, material: { ...finish('jacobi-sandstone', 0xe6dccb), floodlight: flood } as MaterialSpec },
      { part: m.win, material: { ...PALETTE.window } },
    ]
    const name = detail ? 'hamburg-st-jacobi.detail' : 'hamburg-st-jacobi'
    const glb = writeGlb('hamburg-st-jacobi', parts)
    await Bun.write(new URL(`../models/${name}.glb`, import.meta.url), glb)
    console.log(`${name} ${parts.reduce((k, p) => k + p.part.triangles, 0)} triangles, ${(glb.length / 1024).toFixed(0)} KB`)
  }
}
