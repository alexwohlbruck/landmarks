/**
 * Hauptkirche St. Katharinen, Hamburg-Altstadt: a Brick Gothic hall church on
 * the Zollkanal, with a square brick west tower carrying a brick octagon and
 * the baroque copper helm of 1657-59 (rebuilt after 1943): three bells
 * (ogee caps), two open lanterns with balustrades, a slender spire with the
 * gilt crown about half way up, and a gilt ball and cross at about 115 m.
 *
 * Frame: x along the hall's axis (east), y north, metres; origin on the
 * OSM outline's centroid. Placement bearing 5.8: the axis runs 5.8 degrees
 * south of east (from the outline's long edges).
 *
 * Sources:
 * - OSM way/363239302 (outline) and its 25 building:parts: the hall
 *   (way/363239299, height 40, roof height 20), the tower (way/380543420,
 *   45 m), the octagon (way/380543438, 55.12 m) and the helm's stages
 *   (way/429632210 ... way/429850689, heights 55.2 to 116.7 m), the low
 *   south annexes (height 11).
 * - Freie und Hansestadt Hamburg, LGV, Datenlizenz Deutschland Namensnennung
 *   2.0 (dl-de/by-2-0): the 2024 true orthophoto (DOP, 20 cm) for the
 *   plan, the roof's ridge, the east end's polygon, the buttresses, the
 *   south annexes' roofs and the colours. LoD2-DE
 *   gives 83.8 m (the spire truncated) above a ground of 4.8 m.
 * - Photos (Wikimedia Commons):
 *   - "Hamburg 20260815 St. Katharinen 01" to "04", NutzerAusBerlin, CC0
 *     (from the south and south-east, 2026: the helm's colour today, the
 *     stages, the south side, the roof);
 *   - "Hamburg, St. Katharinen -- 2023 -- 6633", Dietmar Rabich,
 *     CC BY-SA 4.0 (the tower from afar, near level: the stage heights
 *     were read off it, scaled on the octagon's width at about 16 px per
 *     metre);
 *   - "Katharinenkirche HH Chorseite 1", Dirtsc, CC BY-SA 4.0 (the east
 *     end: the gable over the polygon, the windows, the statue);
 *   - "Hauptkirche Sankt Katharinen (Hamburg), September 2022-1000264",
 *     Frank Schulenburg, CC BY-SA 4.0 (from the south-east across the canal);
 *   - "Tower of St. Katharinen (Hamburg)", Patrice78500, CC BY-SA 4.0;
 *   - "Front view St. Katharinen (Hamburg)", Oursana, CC0, and
 *     "St. Katharinen (Hamburg) 01", John Samuel, CC BY-SA 4.0 (the west
 *     front and the tower's baroque sandstone frontispiece);
 *   - "Hamburg, Speicherstadt, Block P (und Katharinenkirche) -- 2016 --
 *     3003", Dietmar Rabich, CC BY-SA 4.0 (the helm close up);
 *   - "Projekt Heißluftballon - Highflyer -IMG-1407", Jean11,
 *     CC BY-SA 3.0 de (from high in the north-east);
 *   - "Hamburg - St. Katharinenkirche", Johan Bakker, CC BY-SA 4.0.
 *
 * Measured (ortho, OSM): the plan; the tower 13 m square, the octagon 11.2 m
 * across its flats with its faces to the cardinal points; the hall's ridge
 * on its axis.
 * Published: the tower about 115 m (OSM tags 116.7).
 * Estimated from photos: the hall's eaves 20 m and ridge 40 m (OSM, matches
 * the photos); the helm's stage heights and widths (from the Rabich photo:
 * bell 55.1-61.7, lantern 61.7-71.1, bell 71.1-75.4, lantern 75.4-83.6,
 * bell 83.6-88.6; OSM's stage parts agree within 2-3 m; the
 * spire's tip at about 109.5 m with the gilt needle, ball and cross to
 * 115); the annexes' heights and roofs; window sizes.
 *
 * Colours: the helm is brown-grey copper today (not
 * verdigris: samples #5d5552 to #72675f in sun), the hall's roof grey-brown
 * (#736d67 in sun, the ortho #99918c), the brick orange-red, the octagon's
 * quoins, the tower's cornice and the west frontispiece sandstone. OSM tags
 * the roofs green (#8ac4b3); photos and ortho show no green, so they are
 * drawn grey-brown.
 *
 * Features:
 * - The square tower (both): brick shaft to 45 m, a sandstone string course
 *   and cornice, two pairs of lancets a face, single ones below, the tall
 *   blind arch and the copper-weathered foot on the north; quoins on the
 *   eastern corners (detail).
 * - The baroque west front (both): brick corner piers on sandstone plinths
 *   carrying a deep sandstone entablature (16.3-20.95 m) and a slimmer order
 *   over it up to 44.2 m; between them the portal (paired columns, arched
 *   door with fanlight, broken segmental pediment), the arched window, the
 *   oval window, and above the entablature the arched balcony door. Heights
 *   from "St. Katharinen (Hamburg) 01", scaled on the tower's width, and
 *   "Tower of St. Katharinen".
 * - The octagon (both): brick, the copper broaches over the square's corners
 *   between brick wings, clocks of 4.1 m on the four cardinal faces, pale
 *   framed windows, sandstone quoins (detail).
 * - The helm (both): three ogee bells, two open lanterns (eight
 *   piers, round-arched openings the sky shows through, balustrades; balusters
 *   and impost bands in the detail model), the spire with the gilt crown, the
 *   gilt ball and cross.
 * - The hall (both): walls to 20 m, the plain gabled roof running over the
 *   five-sided east end, whose walls rise into the roof as a folded gable;
 *   the 28 m window in its middle face between buttresses that climb into
 *   the gable; St. Catherine on her pedestal; stepped buttresses with copper
 *   weatherings where OSM and the orthophoto have them; tall windows on the
 *   north and east, on the south paired lights with a round one over them;
 *   the two-stage stair turret beside the tower; the roof's small vent
 *   dormers (detail).
 * - The annexes (both): the two-storey flat-roofed annex along the south
 *   side with its window rows, the glazed link, the hipped parish building
 *   at the south-east, the three-storey hipped annex south of
 *   the tower.
 * - Omitted: the tower's interior and bells, the
 *   church's inner piers, the small chimney on the roof.
 * - Night: the tower and the helm floodlit (the helm fading to the spire),
 *   the walls a little; the windows glow.
 *
 * Ground: the map's terrain (Mapterhorn) under the outline falls about 7 m
 * from the south-west annex to the south-east corner; like the rest of the
 * old town it is a surface model, and the photos show the Katharinenkirchhof
 * level. All heights here are above the street, which stands LIFT = 4.5 m
 * above y = 0: the least that shows the west portal (drawn ground 5.0 m at
 * the door). Walls, buttresses and the step's brick base run down to y = 0,
 * doors and surrounds do not. That leaves 2-3 m of bare wall under the choir
 * and 4-4.5 m under the parish building at the south-east. Still hidden:
 * most of the ground-floor windows of the annex south of the tower.
 *
 * No night photo was found; the night look is planned, not matched.
 *
 * Doubts: the hall roof's slight flattening above the eaves is not drawn;
 * the narrow window beside the parish building is left out (OSM's outline
 * covers it); the north side is seen only at its west end; the south
 * annexes' roofs are read from the ortho and one photo; the west gable's
 * southern flank and the west face between 27 and 37 m are not seen clearly.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

type XY = [number, number]

const LIFT = 4.5 // the street above y = 0, see Ground
const Z = (h: number) => (h <= 0 ? 0 : h + LIFT)

// ===== Plan and heights ======================================================
const S = -11.1, N = 18.3, W = -23.5, RY = 3.6 // hall walls, ridge line
const EAVE = 20.0, RIDGE = 40.0
const SLOPE_S = (RIDGE - EAVE) / (RY - S), SLOPE_N = (RIDGE - EAVE) / (N - RY)
const TX = -29.9, TY = 1.2, TH = 6.55 // the tower's centre and half width
const SQ_TOP = 45.0 // the square tower's cornice
const OCT_A = 5.6, OCT_TOP = 55.1 // the octagon: half across flats, top
const SPIRE0 = 88.6, TIP = 109.5 // the spire's foot and tip (under the gilt needle)

/** The hall, counter-clockwise; the five-sided east end; the west edge is the gable. It laps 15 cm into the tower. */
const HALL: XY[] = [[W, S], [25.3, S], [30.8, -8.6], [35.0, -2.6], [35.0, 9.0], [32.0, 13.6], [28.5, N], [W, N]]
// The roof: south and north slopes only. The east end's walls rise into them.
const HALL_ROOF = planes(HALL, [EAVE, 0, 0, 0, 0, 0, EAVE, 0], [SLOPE_S, 0, 0, 0, 0, 0, SLOPE_N, 0], [1, 2, 3, 4, 5, 7])

const ANNEX_W: XY[] = [[W, -18.4], [11.6, -18.4], [11.6, S], [W, S]]
const LINK: XY[] = [[11.6, -16.4], [15.8, -16.4], [15.8, S], [11.6, S]]
const PARISH: XY[] = [[15.8, -17.5], [25.8, -17.5], [31.2, -11.5], [30.0, S], [15.8, S]]
const SW_ANNEX: XY[] = [[-32.0, -19.4], [W, -19.4], [W, TY - TH], [-32.0, TY - TH]]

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

function build(detail: boolean) {
  const brick = new Part()
  const roof = new Part()   // the roofs: grey-brown
  const copper = new Part() // the helm, broaches, caps, dials
  const gilt = new Part()
  const stone = new Part()  // sandstone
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
  /** The tower's octagon by its half width across flats; the flats face the cardinal points. */
  const oct = (a: number): XY[] => ngon(TX, TY, a / Math.cos(Math.PI / 8), 8, Math.PI / 8)
  /** A turned octagonal body through (half width, height) steps. */
  const turned8 = (part: Part, steps: [number, number][]) =>
    part.loft(steps.map(([a, h]) => oct(Math.max(a, 0.01)).map(([x, y]): V3 => [x, y, Z(h)])))
  const turnedN = (part: Part, steps: [number, number][], n = 8) =>
    part.loft(steps.map(([r, h]) => ngon(TX, TY, Math.max(r, 0.01), n).map(([x, y]): V3 => [x, y, Z(h)])))
  const capOct = (part: Part, a: number, h: number, up = true) => part.cap(oct(a).map(([x, y]): V3 => [x, y, Z(h)]), up)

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
  /** Grow a convex ring outward by `over`. */
  const grow = (ring: XY[], over: number): XY[] => {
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
  /** A roof over a convex ring as the lower envelope of its planes. */
  function envelope(part: Part, ring: XY[], ps: Plane[]) {
    ps.forEach((P, i) => {
      let region = ring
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
    const quad = (part: Part, s: number, w: number, h0: number, h1: number, d = 0.05, facing: V3 = N) =>
      poly(part, [P(s - w / 2, h0, d), P(s + w / 2, h0, d), P(s + w / 2, h1, d), P(s - w / 2, h1, d)], facing)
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
      if (h0 > 0) poly(part, [P(p, h0, 0), P(q, h0, 0), P(q, h0, d), P(p, h0, d)], [0, 0, -1])
    }
    /** A doorstep: stone at the street, its base carried down to y = 0 in brick. */
    const step = (s: number, w: number, h: number, d: number) => { block(brick, s, w, 0, 0.02, d - 0.06, null); block(stone, s, w + 0.12, 0.02, h, d) }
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
    /** A big traceried window: a brick reveal, the glazing, a sill; tracery in the detail model. */
    const big = (s: number, w: number, h0: number, spring: number, lights: number) => {
      const n = detail ? 6 : 3, R = 0.3, D = 0.22
      for (const sg of [-1, 1]) block(brick, s + sg * (w / 2 + R / 2), R, h0, spring, D, null)
      const o = pointed(s, w + 2 * R, spring, D, n), i = pointed(s, w, spring, D, n)
      for (let k = 0; k < o.length - 1; k++) poly(brick, [o[k], o[k + 1], i[k + 1], i[k]], N)
      block(stone, s, w + 2 * R + 0.1, h0 - 0.3, h0, D + 0.08)
      if (!lights) return
      lancet(win, s, w, h0, spring, 0.06)
      if (detail) {
        // Plain iron-and-stone mullions running up into the arch, and transoms: no foils in the photos.
        for (let k = 1; k < lights; k++) { const x = -w / 2 + w * k / lights; block(stone, s + x, 0.14, h0, spring + Math.sqrt(w * w - (Math.abs(x) + w / 2) ** 2) - 0.05, 0.12, null) }
        for (let h = h0 + 2.4; h < spring + 0.5; h += 2.4) quad(stone, s, w, h, h + 0.1, 0.18)
      }
    }
    /** An oval panel. */
    const oval = (part: Part, s: number, h: number, rx: number, ry: number, d: number, n = seg) =>
      poly(part, Array.from({ length: n }, (_, i) => P(s + rx * Math.cos(2 * Math.PI * i / n), h + ry * Math.sin(2 * Math.PI * i / n), d)), N)
    /** The south aisle's window: two pointed lights and a round one within one brick arch. */
    const twin = (s: number, w: number, h0: number, spring: number) => {
      big(s, w, h0, spring, 0)
      for (const sg of [-1, 1]) lancet(win, s + sg * w * 0.235, w * 0.36, h0, spring - 0.5, 0.06)
      disc(win, s, spring + w * 0.33, w * 0.19, 0.06, detail ? 12 : 8)
      if (detail) {
        ring(stone, s, spring + w * 0.33, w * 0.19, w * 0.19 + 0.14, 0.12, 12)
        for (const sg of [-1, 1]) { block(stone, s + sg * w * 0.235, 0.1, h0, spring + 0.2, 0.12, null); quad(stone, s + sg * w * 0.235, w * 0.36, h0 + 2.2, h0 + 2.3, 0.18) }
      }
    }
    return { L, t, out, P, N, quad, pointed, lancet, arched, disc, ring, block, big, step, archRing, pediment, oval, twin }
  }
  type Face = ReturnType<typeof face>

  /** A stepped buttress on face f at s: its steps as [depth, height], each weathered in copper. */
  function buttress(f: Face, s: number, w: number, steps: [number, number][]) {
    steps.forEach(([d, h], i) => {
      const d2 = i + 1 < steps.length ? steps[i + 1][0] : 0, up = (d - d2) * 1.3, a = s - w / 2, b = s + w / 2
      f.block(brick, s, w, i ? steps[i - 1][1] : 0, h, d, null)
      poly(copper, [f.P(a - 0.06, h, d + 0.08), f.P(b + 0.06, h, d + 0.08), f.P(b + 0.06, h + up, d2), f.P(a - 0.06, h + up, d2)], [f.N[0], f.N[1], 1])
      poly(brick, [f.P(a, h, d2), f.P(a, h, d), f.P(a, h + up - 0.08, d2)], [-f.t[0], -f.t[1], 0])
      poly(brick, [f.P(b, h, d2), f.P(b, h + up - 0.08, d2), f.P(b, h, d)], [f.t[0], f.t[1], 0])
      if (detail) poly(copper, [f.P(a - 0.06, h, d), f.P(b + 0.06, h, d), f.P(b + 0.06, h, d + 0.08), f.P(a - 0.06, h, d + 0.08)], [0, 0, -1])
    })
  }

  // ===== The hall ===========================================================
  // Walls: the south and north sides, the east end rising into the roof as a folded gable,
  // the west gable's flanks beside the tower.
  for (let i = 0; i < 7; i++) roofWall(brick, HALL[i], HALL[i + 1], HALL_ROOF)
  roofWall(brick, [W, N], [W, TY + TH], HALL_ROOF)
  roofWall(brick, [W, TY - TH], [W, S], HALL_ROOF)
  envelope(roof, grow(HALL, 0.4), HALL_ROOF)
  // Copper gable copings over the east end's raking walls and the west gable.
  const coping = (a: XY, b: XY) => {
    const ha = env(HALL_ROOF, a), hb = env(HALL_ROOF, b), L = Math.hypot(b[0] - a[0], b[1] - a[1])
    const nx = -(b[1] - a[1]) / L * 0.45, ny = (b[0] - a[0]) / L * 0.45
    poly(copper, [[a[0] - nx, a[1] - ny, ha + 0.25], [b[0] - nx, b[1] - ny, hb + 0.25], [b[0] + nx, b[1] + ny, hb + 0.25], [a[0] + nx, a[1] + ny, ha + 0.25]], [0, 0, 1])
  }
  for (let i = 1; i < 6; i++) {
    const a = HALL[i], b = HALL[i + 1]
    // split at the ridge so the coping follows the gable's apex
    const t = (RY - a[1]) / (b[1] - a[1])
    if (t > 0 && t < 1) { const m: XY = [a[0] + (b[0] - a[0]) * t, RY]; coping(a, m); coping(m, b) } else coping(a, b)
  }
  coping([W, N], [W, RY]); coping([W, RY], [W, S])

  // The east gable's pedestal and the statue of St. Catherine.
  prism(brick, rect(35.0 - 1.4, 35.06, RY - 0.8, RY + 0.8), RIDGE - 1.8, RIDGE + 1.8)
  prism(copper, rect(35.0 - 1.5, 35.16, RY - 0.9, RY + 0.9), RIDGE + 1.8, RIDGE + 2.9)
  soffit(copper, rect(35.0 - 1.4, 35.06, RY - 0.8, RY + 0.8), rect(35.0 - 1.5, 35.16, RY - 0.9, RY + 0.9), RIDGE + 1.8)
  {
    const fig = (dx: number, dy: number, steps: [number, number][], n = 6) => copper.loft(steps.map(([q, h]) => ngon(34.3 + dx, RY + dy, q, n).map(([x, y]): V3 => [x, y, Z(RIDGE + h)])))
    fig(0, 0, [[0.5, 2.9], [0.42, 3.9], [0.5, 4.9], [0.2, 5.2], [0.27, 5.5], [0.02, 5.85]])
    if (detail) { fig(0.25, -0.45, [[0.02, 4.3], [0.2, 4.5], [0.22, 5.2], [0.02, 5.4]]); fig(0, 0.5, [[0.02, 4.0], [0.16, 4.2], [0.18, 4.9], [0.02, 5.0]]) }
  }

  const fS = face([W, S], HALL[1]), fN = face(HALL[6], [W, N])
  const ends = [1, 2, 3, 4, 5].map((i) => face(HALL[i], HALL[i + 1])) // the east end, from the south round to the north
  // Buttresses at OSM's outline bumps on the north; the same bays on the south (orthophoto).
  const PIERS = [-14.3, -6.9, 0.7, 8.1, 16.8]
  for (const x of PIERS) {
    buttress(fS, x - W, 1.5, [[1.9, 14.0], [1.2, 18.2]])
    buttress(fN, 28.5 - x, 1.5, [[2.1, 10.2], [1.3, 18.2]])
  }
  for (const x of [-22.2, 24.4]) buttress(fN, 28.5 - x, 1.5, [[2.1, 10.2], [1.3, 18.2]])
  // Corner buttresses round the east end, standing on the corners' bisectors; the middle face's pair rises into the gable.
  for (let i = 2; i <= 6; i++) {
    const v = HALL[i], a = HALL[i - 1], b = HALL[i + 1]
    const e1: XY = [v[0] - a[0], v[1] - a[1]], e2: XY = [b[0] - v[0], b[1] - v[1]]
    const l1 = Math.hypot(...e1), l2 = Math.hypot(...e2)
    const u0: XY = [e1[1] / l1 + e2[1] / l2, -e1[0] / l1 - e2[0] / l2], lu = Math.hypot(...u0), u: XY = [u0[0] / lu, u0[1] / lu]
    const t: XY = [-u[1], u[0]]
    const steps: [number, number][] = i === 3 || i === 4 ? [[2.3, 9.8], [1.9, 17.6], [1.5, 24.4], [1.0, 30.0]] : [[2.1, 10.2], [1.4, 18.6]]
    buttress(face([v[0] - t[0] * 0.75, v[1] - t[1] * 0.75], [v[0] + t[0] * 0.75, v[1] + t[1] * 0.75]), 0.75, 1.5, steps)
  }
  // The eaves' cornice in brick, a copper drip over the east end's side faces.
  for (const f of [fS, fN]) f.block(brick, f.L / 2, f.L, EAVE - 0.6, EAVE, 0.3) // topped: it stands proud of the roof's overhang
  for (const k of [0, 1, 3, 4]) ends[k].block(copper, ends[k].L / 2, ends[k].L - 0.2, EAVE - 0.15, EAVE + 0.05, 0.35)

  // Windows: the south aisle's twin lights over the annexes (the first bay a plain one), the north's full height.
  const BAYS = [-18.4, -10.6, -3.1, 4.4, 12.5, 20.8]
  BAYS.forEach((x, k) => {
    if (k) fS.twin(x - W, 4.0, 11.4, 15.2); else fS.big(x - W, 3.2, 11.0, 15.4, 3)
    fN.big(28.5 - x, 3.6, 4.5, 15.6, 3)
  })
  // The east end: the tall middle window, the side faces' windows with a small light over each.
  ends[2].big(ends[2].L / 2, 4.6, 5.7, 24.3, 4)
  ends[2].lancet(win, ends[2].L / 2 + 0.2, 0.9, 34.8, 36.2, 0.06)
  ends[1].big(ends[1].L / 2, 4.0, 5.9, 15.0, 4)
  ends[1].lancet(win, ends[1].L - 2.0, 1.1, 22.8, 26.6, 0.06)
  ends[3].big(ends[3].L / 2, 2.8, 5.9, 15.6, 3)
  ends[3].lancet(win, 1.7, 1.0, 22.8, 26.2, 0.06)
  ends[4].big(ends[4].L / 2, 2.8, 5.9, 15.6, 3)
  // The west gable's north flank: a tall window, a blind light above; the stair turret by the tower.
  {
    const f = face([W, N], [W, TY + TH])
    f.big(f.L / 2 - 0.2, 3.8, 5.0, 14.0, 3)
    f.lancet(win, 3.7, 0.9, 21.2, 22.4); f.lancet(win, 7.0, 0.9, 24.2, 25.6)
    f.block(copper, f.L / 2, f.L - 0.1, 19.4, 19.6, 0.25)
    // The stair turret in two stages, its flats sunk into the hall's and tower's walls.
    const tc: XY = [W - 1.1, TY + TH + 1.1], a8 = Math.PI / 8
    prism(brick, ngon(tc[0], tc[1], 1.35, 8, a8), 0, 14.6, null)
    soffit(copper, ngon(tc[0], tc[1], 1.35, 8, a8), ngon(tc[0], tc[1], 1.5, 8, a8), 14.6)
    copper.loft([[1.5, 14.6], [1.0, 16.0]].map(([q, h]) => ngon(tc[0], tc[1], q, 8, a8).map(([x, y]): V3 => [x, y, Z(h)])))
    prism(brick, ngon(tc[0], tc[1], 1.05, 8, a8), 15.6, 23.2, null)
    soffit(copper, ngon(tc[0], tc[1], 1.05, 8, a8), ngon(tc[0], tc[1], 1.25, 8, a8), 23.2)
    copper.loft([[1.25, 23.2], [0.06, 25.6]].map(([q, h]) => ngon(tc[0], tc[1], q, 8, a8).map(([x, y]): V3 => [x, y, Z(h)])))
    for (const [h, q] of [[3, 1.247], [6.5, 1.247], [10, 1.247], [12.8, 1.247], [17.2, 0.97], [20.4, 0.97]]) face([tc[0] - q, tc[1] + 0.4], [tc[0] - q, tc[1] - 0.4]).quad(win, 0.4, 0.3, h, h + 0.9, 0.06)
  }

  // Small vent dormers on the roof (detail).
  if (detail) {
    for (const [side, sl] of [[-1, SLOPE_S], [1, SLOPE_N]] as [number, number][]) {
      for (const row of [3.5, 7.5, 11.0]) {
        const y = side < 0 ? S + row : N - row
        const h = EAVE + sl * row
        for (let k = 0; k < 7; k++) {
          const x = W + 4 + k * 6.6 + (row === 7.5 ? 3.3 : 0)
          if (x > 22) continue
          const d = side * 0.7, w = 0.55
          poly(roof, [[x - w, y, h], [x + w, y, h], [x + w, y + d * 0.2, h + 0.55], [x - w, y + d * 0.2, h + 0.55]], [0, -side, 0.4])
          poly(win, [[x - w * 0.7, y - side * 0.02, h + 0.05], [x + w * 0.7, y - side * 0.02, h + 0.05], [x + w * 0.7, y - side * 0.02 + d * 0.15, h + 0.42], [x - w * 0.7, y - side * 0.02 + d * 0.15, h + 0.42]], [0, -side, 0.4])
        }
      }
    }
  }

  // ===== The south annexes ==================================================
  {
    // The two-storey annex along the south aisle, flat-roofed.
    const H = 9.0
    prism(brick, ANNEX_W, 0, H, roof)
    const f = face([W, -18.4], [11.6, -18.4])
    f.block(stone, f.L / 2, f.L + 0.2, H - 0.4, H, 0.15)
    const n = 14
    for (let k = 0; k < n; k++) {
      const s = 1.2 + (f.L - 2.4) * (k + 0.5) / n
      f.quad(win, s, 1.5, 5.8, 7.8)
      f.quad(win, s, 1.3, 1.5, 3.9)
    }
    if (detail) { f.quad(stone, f.L / 2, f.L - 1.0, 5.4, 5.6, 0.08); f.quad(win, f.L / 2, f.L - 2.4, 8.0, 8.3, 0.06) }
    const fw = face([W, S], [W, -18.4])
    fw.quad(win, fw.L / 2, 1.4, 5.8, 7.8); fw.quad(win, fw.L / 2, 1.3, 1.5, 3.9)
  }
  {
    // The glazed link.
    prism(brick, LINK, 0, 8.6, roof)
    const f = face([11.6, -16.4], [15.8, -16.4])
    f.quad(win, f.L / 2, f.L - 0.5, 0.2, 8.2)
    if (detail) for (let k = 1; k < 4; k++) f.quad(stone, f.L * k / 4, 0.12, 0.2, 8.2, 0.11)
  }
  {
    // The hipped parish building at the south-east.
    const H = 9.6
    prism(brick, PARISH, 0, H, null)
    const r = grow(PARISH, 0.45)
    envelope(roof, r, planes(r, H, 0.85, [3]))
    for (const [a, b, n] of [[PARISH[0], PARISH[1], 4], [PARISH[1], PARISH[2], 3]] as [XY, XY, number][]) {
      const f = face(a, b)
      f.block(stone, f.L / 2, f.L + 0.3, H - 0.5, H, 0.2)
      for (let k = 0; k < n; k++) {
        const s = f.L * (k + 0.5) / n
        f.quad(win, s, 1.5, 5.4, 8.4)
        f.quad(win, s, 1.5, 1.0, 3.8)
        if (detail) { f.quad(stone, s, 1.5, 4.9, 5.1, 0.08); f.block(brick, s - f.L / n / 2, 0.5, 0, H - 0.5, 0.15, null) }
      }
    }
  }
  {
    // The hipped annex south of the tower.
    const H = 9.2
    prism(brick, SW_ANNEX, 0, H, null)
    const r = grow(SW_ANNEX, 0.4)
    soffit(stone, SW_ANNEX, r, H)
    envelope(roof, r, planes(r, H, 0.6))
    const f = face([-32, -19.4], [W, -19.4]), fw = face([-32, TY - TH], [-32, -19.4])
    // Three storeys of plain pale-framed windows (offices), "Katharinen 01" and "Front view".
    for (const g of [f, fw]) {
      const n = g === f ? 3 : 4, s0 = g === f ? 0.6 : 3.2
      g.block(stone, g.L / 2, g.L, H - 0.35, H, 0.12)
      for (let k = 0; k < n; k++) for (const h of [1.0, 3.9, 6.8]) {
        const s = s0 + (g.L - s0 - 0.6) * (k + 0.5) / n
        g.quad(win, s, 1.25, h, h + 1.6, detail ? 0.12 : 0.06)
        if (detail) g.quad(stone, s, 1.5, h - 0.12, h + 1.72, 0.06)
      }
    }
    // The glazed stair strip next to the tower.
    for (const h of [1.0, 3.9, 6.8]) fw.quad(win, 1.5, 1.0, h, h + 1.6)
    if (detail) { fw.block(stone, 0.75, 0.2, 0.02, H - 0.35, 0.12, null); fw.block(stone, 2.25, 0.2, 0.02, H - 0.35, 0.12, null) }
    // Its small roof light.
    if (detail) prism(roof, rect(-30.2, -29.0, -9.6, -8.4), H + 0.9, H + 2.6)
  }

  // ===== The tower ==========================================================
  const T0 = TX - TH, T1 = TX + TH, U0 = TY - TH, U1 = TY + TH
  prism(brick, rect(T0, T1, U0, U1), 0, SQ_TOP - 0.9, null)
  prism(brick, rect(T0, T1, U0, U1), SQ_TOP - 0.9, SQ_TOP - 0.4, null)
  soffit(stone, rect(T0, T1, U0, U1), rect(T0 - 0.2, T1 + 0.2, U0 - 0.2, U1 + 0.2), SQ_TOP - 0.4)
  prism(stone, rect(T0 - 0.2, T1 + 0.2, U0 - 0.2, U1 + 0.2), SQ_TOP - 0.4, SQ_TOP, copper) // closed on top in copper, like the broaches: the strips beside the octagon
  prism(stone, rect(T0 - 0.12, T1 + 0.12, U0 - 0.12, U1 + 0.12), 34.6, 34.9) // a sandstone string course
  soffit(stone, rect(T0, T1, U0, U1), rect(T0 - 0.12, T1 + 0.12, U0 - 0.12, U1 + 0.12), 34.6)
  const tS = face([T0, U0], [T1, U0]), tE = face([T1, U0], [T1, U1]), tN = face([T1, U1], [T0, U1]), tW = face([T0, U1], [T0, U0])
  for (const f of [tS, tN, tW, tE]) {
    const wd = detail ? 0.12 : 0.06
    // Under the cornice two pairs of lancets on every face, single ones below the string course.
    for (const sg of [-1, 1]) {
      const at = f === tW ? 2.0 : 2.5
      for (const dd of [-0.55, 0.55]) f.lancet(win, f.L / 2 + sg * at + dd, 0.75, 37.4, 40.4, wd)
      if (detail) f.lancet(brick, f.L / 2 + sg * at, 2.3, 37.1, 40.2, 0.06)
      if (f === tS || f === tN) { f.lancet(win, f.L / 2 + sg * 2.4, 0.9, 28.8, 31.0, wd); if (detail) f.lancet(brick, f.L / 2 + sg * 2.4, 1.5, 28.6, 31.0, 0.06) }
    }
    if (f === tS || f === tN) {
      // The tall blind arch at the hall's side, with two small windows.
      const s = f === tS ? 7.6 : f.L - 7.2
      f.big(s, 3.6, 11.5, 20.0, 0)
      for (const sg of [-1, 1]) f.arched(win, s + sg * 0.8, 0.7, 16.2, 17.3, 0.06, 4)
      if (f === tN) {
        // The thickened foot of the north side under a copper weathering.
        f.block(brick, 7.2, 6.6, 0, 9.4, 0.8, null)
        poly(copper, [f.P(3.8, 9.4, 0.9), f.P(10.6, 9.4, 0.9), f.P(10.6, 10.7, 0), f.P(3.8, 10.7, 0)], [f.N[0], f.N[1], 1])
        poly(copper, [f.P(3.8, 9.4, 0.8), f.P(10.6, 9.4, 0.8), f.P(10.6, 9.4, 0.9), f.P(3.8, 9.4, 0.9)], [0, 0, -1])
        for (const [q, sg] of [[3.9, -1], [10.5, 1]]) poly(brick, [f.P(q, 9.4, 0), f.P(q, 9.4, 0.8), f.P(q, 10.55, 0)], [sg * f.t[0], sg * f.t[1], 0])
      }
    }
    // Sandstone quoins up the two eastern corners.
    if (detail) {
      const at = f === tS ? [f.L - 0.45] : f === tN ? [0.45] : f === tE ? [0.45, f.L - 0.45] : []
      for (let h = f === tE ? 31.5 : 22.6; h < SQ_TOP - 1.2; h += 1.3) if (Math.abs(h + 0.3 - 34.75) > 0.5) for (const s of at) f.block(stone, s, 0.9, h, h + 0.6, 0.06, null)
    }
  }

  // ===== The baroque west front =============================================
  // Two brick corner piers on sandstone plinths carry a deep sandstone entablature (16.3-20.95 m); a second, slimmer
  // order above carries the one under the tower's top. Between the piers the sandstone frontispiece: portal, window, oval.
  {
    const f = tW, c = f.L / 2, PW = 3.0
    const grown = (q: [number, number, number, number], d: number) => rect(q[0] - d, q[1], q[2] - d, q[3] + d) // not eastward: it ends in the tower's side
    /** A box standing out, closed under and over. */
    const tier = (part: Part, q: [number, number, number, number], d0: number, d: number, h0: number, h1: number, top: Part | null = part) => {
      if (h0 > 0.1 && d > d0) soffit(part, grown(q, d0), grown(q, d), h0)
      prism(part, grown(q, d), h0, h1, top)
    }
    const order = (q: [number, number, number, number], h: number[], plinth: boolean) => {
      const [foot, cap, ent, cor, top] = h
      if (plinth) { tier(brick, q, 0, 0.19, 0, 0.02, null); tier(stone, q, 0, 0.25, 0.02, foot) }
      tier(brick, q, 0, 0, plinth ? foot : foot, cap, null)
      tier(stone, q, 0, 0.1, cap, ent, null)
      tier(stone, q, 0.1, 0.06, ent, cor, null)
      tier(stone, q, 0.06, 0.5, cor, (cor + top) / 2, null)
      tier(stone, q, 0.5, 0.95, (cor + top) / 2, top, copper)
    }
    const lower = [1.4, 15.3, 16.3, 19.9, 20.95], upper = [20.95, 38.0, 39.2, 43.0, 44.2]
    const X = T0 - 0.7, XU = T0 - 0.4
    order([X, T0 + 2.0, U1 - PW, U1 + 0.3], lower, true); order([X, T0 + 2.0, U0 - 0.3, U0 + PW], lower, true)
    order([XU, T0 + 1.8, U1 - PW + 0.1, U1 + 0.22], upper, false); order([XU, T0 + 1.8, U0 - 0.22, U0 + PW - 0.1], upper, false)
    // The entablatures across the middle.
    const gap = f.L - 2 * PW
    f.block(stone, c, gap, 16.3, 19.9, 0.35, null); f.block(stone, c, gap, 19.9, 20.4, 0.75, null); f.block(stone, c, gap, 20.4, 20.95, 1.15, copper)
    f.block(stone, c, gap + 0.2, 41.6, 43.0, 0.2, null); f.block(stone, c, gap + 0.2, 43.0, 43.6, 0.6, null); f.block(stone, c, gap + 0.2, 43.6, 44.2, 1.0, copper)
    if (detail) {
      for (const s of [-1.9, 0, 1.9]) { f.block(stone, c + s, 0.85, 17.5, 19.6, 0.45); f.block(stone, c + s, 0.95, 17.25, 17.42, 0.45) }
      f.block(stone, c, gap, 17.0, 17.2, 0.43)
      for (const sg of [-1, 1]) f.block(stone, c + sg * (c - 1.35), 1.1, 17.5, 19.6, 0.85)
      f.block(brick, c, gap - 0.3, 0, 1.2, 0.2, stone)
    }
    // The portal: a step, the arched surround, paired columns with their pilasters on pedestals, the broken entablature
    // with the halves of a segmental pediment. All of it but the step starts at the street.
    f.step(c, 7.0, 0.2, 2.1)
    f.block(stone, c, 4.2, 0.2, 5.9, 0.6, null)
    f.quad(copper, c, 2.6, 0.2, 3.3, 0.68); f.arched(win, c, 2.5, 3.45, 3.5, 0.68)
    f.block(stone, c, 2.6, 3.3, 3.45, 0.74)
    f.archRing(stone, c, 2.6, 3.3, 3.5, 0.82)
    for (const sg of [-1, 1]) {
      const sc = c + sg * 2.65
      f.block(stone, c + sg * 1.48, 0.36, 0.2, 3.5, 0.82)
      f.block(stone, sc, 1.9, 0.2, 0.95, 1.65)
      f.block(stone, c + sg * 2.1, 0.55, 0.95, 5.2, 0.95, null)
      const [x, y] = f.P(c + sg * 2.95, 0, 1.2)
      prism(stone, ngon(x, y, 0.36, detail ? 12 : 6), 0.95, 5.2, null)
      f.block(stone, sc, 1.7, 5.2, 5.9, 1.55)
      f.block(stone, sc, 1.9, 5.9, 6.9, 1.6); f.block(stone, sc, 2.2, 6.9, 7.25, 1.85)
      f.pediment(stone, c + sg * 3.7, c + sg * 1.8, 7.25, 1.5, 1.7)
    }
    f.block(stone, c, 3.4, 5.9, 6.9, 0.85); f.block(stone, c, 3.2, 6.9, 7.25, 1.05)
    if (detail) { f.quad(stone, c, 0.07, 0.2, 3.3, 0.74); f.block(stone, c, 0.5, 4.8, 5.9, 0.95); for (let k = 1; k < 6; k++) { const a = Math.PI * k / 6; const q = 0.04; poly(stone, [f.P(c + 0.3 * Math.cos(a) - q, 3.5 + 0.3 * Math.sin(a), 0.74), f.P(c + 0.3 * Math.cos(a) + q, 3.5 + 0.3 * Math.sin(a), 0.74), f.P(c + 1.24 * Math.cos(a) + q, 3.5 + 1.24 * Math.sin(a), 0.74), f.P(c + 1.24 * Math.cos(a) - q, 3.5 + 1.24 * Math.sin(a), 0.74)], f.N) } }
    // The window over it in its aedicule.
    f.block(stone, c, 4.4, 7.25, 12.3, 0.35, null)
    for (const sg of [-1, 1]) f.block(stone, c + sg * 1.95, 0.5, 7.25, 12.3, 0.55, null)
    f.arched(win, c, 2.4, 7.7, 10.6, 0.41)
    f.archRing(stone, c, 2.4, 3.0, 10.6, 0.6)
    f.block(stone, c, 4.9, 12.3, 12.65, 0.85)
    for (const sg of [-1, 1]) f.pediment(stone, c + sg * 2.45, c, 12.65, 0.95, 0.8)
    if (detail) { f.quad(stone, c, 0.16, 7.7, 11.75, 0.47); f.quad(stone, c, 2.4, 10.3, 10.46, 0.53); for (const sg of [-1, 1]) { f.quad(stone, c + sg * 0.62, 0.07, 7.7, 11.5, 0.47); for (const h of [8.5, 9.3]) f.quad(stone, c + sg * 0.6, 1.1, h, h + 0.07, 0.53) } }
    // The oval window above.
    f.block(stone, c, 4.0, 13.3, 15.9, 0.3, null)
    for (const sg of [-1, 1]) f.block(stone, c + sg * 1.8, 0.5, 13.3, 15.9, 0.5, null)
    f.oval(stone, c, 14.75, 1.4, 1.05, 0.36); f.oval(win, c, 14.75, 1.05, 0.72, 0.42)
    if (detail) { f.quad(stone, c, 0.09, 14.03, 15.47, 0.48); f.quad(stone, c, 2.0, 14.7, 14.8, 0.54) }
    f.block(stone, c, 4.5, 15.9, 16.3, 0.65)
    // The upper order's bay: an arched door to a balustrade, under its own cornice.
    f.block(stone, c, 5.0, 20.95, 26.4, 0.35, null)
    f.arched(win, c, 2.0, 21.4, 24.2, 0.41)
    f.archRing(stone, c, 2.0, 2.6, 24.2, 0.6)
    for (const sg of [-1, 1]) { f.block(stone, c + sg * 2.15, 0.6, 20.95, 26.4, 0.55, null); f.block(stone, c + sg * 1.15, 0.3, 20.95, 24.2, 0.55, null) }
    f.block(stone, c, 5.5, 26.4, 27.1, 0.8, copper)
    if (detail) { f.block(stone, c, 2.0, 21.85, 22.0, 0.8); for (let k = 0; k < 6; k++) f.block(stone, c - 0.85 + k * 0.34, 0.14, 20.95, 21.85, 0.75, null) } else f.block(stone, c, 2.0, 20.95, 21.9, 0.75)
  }

  // ===== The octagon ========================================================
  const O = oct(OCT_A)
  prism(brick, O, SQ_TOP, OCT_TOP - 0.45, null)
  soffit(copper, O, oct(OCT_A + 0.25), OCT_TOP - 0.45); prism(copper, oct(OCT_A + 0.25), OCT_TOP - 0.45, OCT_TOP, copper) // the dark lip under the first bell
  // Copper broaches from the square's corners up to the octagon's diagonal faces.
  for (const [cx, cy] of [[T1, U0], [T1, U1], [T0, U1], [T0, U0]] as XY[]) {
    const ang = Math.atan2(cy - TY, cx - TX)
    // the diagonal face's corners: the two octagon vertices either side of this direction
    const k = Math.round((ang - Math.PI / 8) / (Math.PI / 4))
    const va = O[((k % 8) + 8) % 8], vb = O[(((k - 1) % 8) + 8) % 8]
    const top = SQ_TOP + 2.8
    poly(copper, [[va[0], va[1], top], [vb[0], vb[1], top], [cx, cy, SQ_TOP]], [cx - TX, cy - TY, 2])
    // their flanks are the brick wings of the octagon's main faces
    poly(brick, [[va[0], va[1], SQ_TOP], [va[0], va[1], top], [cx, cy, SQ_TOP]], [cx - TX, cy - TY, 0])
    poly(brick, [[vb[0], vb[1], SQ_TOP], [vb[0], vb[1], top], [cx, cy, SQ_TOP]], [cx - TX, cy - TY, 0])
  }
  for (let k = 0; k < 8; k++) {
    const f = face(O[k], O[(k + 1) % 8])
    const mid = Math.atan2((O[k][1] + O[(k + 1) % 8][1]) / 2 - TY, (O[k][0] + O[(k + 1) % 8][0]) / 2 - TX)
    const isCard = Math.abs(Math.sin(2 * mid)) < 0.3
    if (isCard) {
      const c = f.L / 2, H = 51.6, n = detail ? 24 : 12
      f.disc(copper, c, H, 2.05, 0.12, n)
      f.ring(gilt, c, H, 1.93, 2.05, 0.18, n)
      // the hour strokes (detail) and the hands
      if (detail) for (let k = 0; k < 12; k++) { const a = Math.PI * k / 6, u = Math.cos(a), v = Math.sin(a), q = 0.09; poly(gilt, [f.P(c + 1.35 * u - q * v, H + 1.35 * v + q * u, 0.18), f.P(c + 1.35 * u + q * v, H + 1.35 * v - q * u, 0.18), f.P(c + 1.8 * u + q * v, H + 1.8 * v - q * u, 0.18), f.P(c + 1.8 * u - q * v, H + 1.8 * v + q * u, 0.18)], f.N) }
      f.quad(gilt, c - 0.42, 1.0, H - 0.1, H + 0.1, 0.24)
      f.quad(gilt, c, 0.16, H - 0.1, H + 1.5, 0.24)
      f.quad(win, c, 1.2, 47.2, 48.4, detail ? 0.12 : 0.06)
      if (detail) { f.quad(stone, c, 1.6, 47.0, 48.6, 0.06); f.quad(stone, c, 0.14, 47.2, 48.4, 0.18) }
    } else {
      f.arched(win, f.L / 2, 1.2, 50.3, 52.6, detail ? 0.12 : 0.06)
      if (detail) { f.arched(stone, f.L / 2, 1.8, 50.0, 52.6, 0.06); f.quad(stone, f.L / 2, 0.16, 50.3, 53.15, 0.18) }
    }
    if (detail) for (let h = SQ_TOP + 0.3; h < OCT_TOP - 1.0; h += 1.1) for (const s of [0.3, f.L - 0.3]) f.block(stone, s, 0.6, h, h + 0.55, 0.06, null)
  }

  // ===== The helm ===========================================================
  // The first bell (ogee), from the octagon's cornice.
  turned8(copper, [[OCT_A + 0.25, OCT_TOP], [OCT_A + 0.3, OCT_TOP + 0.4], [OCT_A + 0.35, 57.2], [OCT_A + 0.1, 59.0], [5.25, 60.4], [4.95, 61.3], [4.9, 61.7]])
  capOct(copper, 4.9, 61.7)
  /** An open lantern: eight posts, arch heads, a balustrade, a dark core with the bells, a cornice. */
  const lantern = (a: number, h0: number, hOpen: number, h1: number) => {
    const bal = 1.1
    // Balustrade: a copper band (low), balusters between rails (detail).
    if (detail) {
      prism(copper, oct(a + 0.15), h0, h0 + 0.25, copper)
      for (let k = 0; k < 8; k++) {
        const f = face(oct(a + 0.1)[k], oct(a + 0.1)[(k + 1) % 8])
        for (let j = 1; j < 8; j++) f.block(copper, f.L * j / 8, 0.12, h0 + 0.25, h0 + bal - 0.15, -0.1, null)
      }
      prism(copper, oct(a + 0.15), h0 + bal - 0.15, h0 + bal, copper)
    } else prism(copper, oct(a + 0.1), h0, h0 + bal, copper)
    // Eight piers with round-arched openings between them, 0.55 m thick: you see the sky through it.
    const C = oct(a), n = detail ? 8 : 3, T = 0.55, sill = h0 + bal
    for (let k = 0; k < 8; k++) {
      const f = face(C[k], C[(k + 1) % 8]), inward: V3 = [-f.N[0], -f.N[1], 0], e = f.L * 0.22, w = f.L - 2 * e, c = f.L / 2, sp = hOpen - 0.35 - w / 2
      for (const [d, nn] of [[0, f.N], [-T, inward]] as [number, V3][]) {
        const q = d ? T * Math.tan(Math.PI / 8) : 0 // the inner faces meet at the inner corners
        f.quad(copper, (q + e) / 2, e - q, sill, hOpen, d, nn); f.quad(copper, f.L - (q + e) / 2, e - q, sill, hOpen, d, nn)
        for (let i = 0; i < n; i++) {
          const u = Math.PI * i / n, v = Math.PI * (i + 1) / n, s0 = c + w / 2 * Math.cos(u), s1 = c + w / 2 * Math.cos(v)
          poly(copper, [f.P(s0, sp + w / 2 * Math.sin(u), d), f.P(s0, hOpen, d), f.P(s1, hOpen, d), f.P(s1, sp + w / 2 * Math.sin(v), d)], nn)
        }
      }
      for (const sg of [-1, 1]) poly(copper, [f.P(c + sg * w / 2, sill, 0), f.P(c + sg * w / 2, sill, -T), f.P(c + sg * w / 2, sp, -T), f.P(c + sg * w / 2, sp, 0)], [-sg * f.t[0], -sg * f.t[1], 0])
      for (let i = 0; i < n; i++) {
        const u = Math.PI * i / n, v = Math.PI * (i + 1) / n, m = (u + v) / 2, A = (x: number, d: number) => f.P(c + w / 2 * Math.cos(x), sp + w / 2 * Math.sin(x), d)
        poly(copper, [A(u, 0), A(u, -T), A(v, -T), A(v, 0)], [-Math.cos(m) * f.t[0], -Math.cos(m) * f.t[1], -Math.sin(m)])
      }
      // Impost bands on the piers.
      if (detail) for (const s of [e / 2, f.L - e / 2]) f.block(copper, s, e, sp - 0.25, sp, 0.14)
    }
    capOct(copper, a, hOpen, false)
    // The entablature over the arches, and its cornice.
    prism(copper, oct(a), hOpen, h1 - 0.6, null)
    if (detail) { soffit(copper, C, oct(a + 0.15), hOpen - 0.1); prism(copper, oct(a + 0.15), hOpen - 0.1, hOpen + 0.15) }
    soffit(copper, C, oct(a + 0.4), h1 - 0.6); prism(copper, oct(a + 0.4), h1 - 0.6, h1, null)
  }
  lantern(4.75, 61.7, 68.6, 71.1)
  // The second bell.
  turned8(copper, [[5.15, 71.1], [5.2, 71.6], [5.15, 72.8], [4.6, 74.0], [3.95, 74.9], [3.9, 75.4]])
  capOct(copper, 3.9, 75.4)
  lantern(3.8, 75.4, 81.9, 83.6)
  // The third bell, the neck, the spire.
  turned8(copper, [[4.2, 83.6], [4.25, 84.0], [4.2, 85.0], [3.6, 86.0], [2.6, 86.9], [1.75, 87.5], [1.45, 87.9], [1.45, 88.1], [1.75, 88.2], [1.75, 88.45], [1.42, 88.6]])
  turned8(copper, [[1.42, SPIRE0], [1.2, 93.0], [0.96, 98.6], [0.9, 100.9], [0.6, 104.6], [0.12, TIP]])
  // The gilt crown on the spire.
  turned8(gilt, [[1.04, 98.5], [1.16, 98.8], [1.16, 99.4], [1.0, 99.6]])
  {
    const C0 = oct(1.0)
    for (let k = 0; k < 8; k++) {
      const a = C0[k], b = C0[(k + 1) % 8], m: XY = [(a[0] + b[0]) / 2 * 1.08 - TX * 0.08, (a[1] + b[1]) / 2 * 1.08 - TY * 0.08]
      const n: V3 = [m[0] - TX, m[1] - TY, 0.1]
      poly(gilt, [[a[0] * 1.12 - TX * 0.12, a[1] * 1.12 - TY * 0.12, 99.5], [b[0] * 1.12 - TX * 0.12, b[1] * 1.12 - TY * 0.12, 99.5], [m[0], m[1], 101.0]], n)
    }
  }
  // The gilt needle, ball and cross.
  turnedN(gilt, [[0.18, TIP - 0.6], [0.15, TIP], [0.08, 110.8], [0.3, 110.95], [0.48, 111.4], [0.3, 111.85], [0.07, 112.0], [0.07, 114.95], [0.01, 115.0]], 8)
  { const f = face([TX - 0.5, TY], [TX + 0.5, TY]); f.quad(gilt, 0.5, 1.1, 113.9, 114.15, 0.04); f.quad(gilt, 0.5, 0.18, 113.2, 115.0, 0.04) }
  { const f = face([TX, TY + 0.5], [TX, TY - 0.5]); f.quad(gilt, 0.5, 1.1, 113.9, 114.15, 0.04) }

  return { brick, roof, copper, gilt, stone, win }
}

// ===== Materials ============================================================
/** Floodlight: the tower and the octagon, the helm fading up the spire, the walls a little; never faces that look up. */
const flood = (p: V3, n: V3) => {
  if (n[2] > 0.6) return 0
  const h = p[2] - LIFT // above the street
  const tower = Math.abs(p[0] - TX) < 9 && Math.abs(p[1] - TY) < 9
  if (tower) return h < OCT_TOP + 1 ? 0.95 : Math.max(0, 0.8 * (1 - (h - OCT_TOP) / 50))
  return h < EAVE ? 0.45 : 0
}
if (import.meta.main) {
  for (const detail of [false, true]) {
    const m = build(detail)
    const parts = [
      { part: m.brick, material: { ...finish('katharinen-brick', 0x9c5f48), floodlight: flood } as MaterialSpec },
      { part: m.roof, material: { ...finish('katharinen-roof', 0x5a4c44) } },
      { part: m.copper, material: { ...finish('katharinen-copper', 0x5e534c, 0.6), floodlight: flood } as MaterialSpec },
      { part: m.gilt, material: { ...finish('katharinen-gilt', 0xc9a24a, 0.4), floodlight: flood } as MaterialSpec },
      { part: m.stone, material: { ...finish('katharinen-sandstone', 0xdccdb4), floodlight: flood } as MaterialSpec },
      { part: m.win, material: { ...PALETTE.window } },
    ]
    const name = detail ? 'hamburg-st-katharinen.detail' : 'hamburg-st-katharinen'
    const glb = writeGlb('hamburg-st-katharinen', parts)
    await Bun.write(new URL(`../models/${name}.glb`, import.meta.url), glb)
    console.log(`${name} ${parts.reduce((k, p) => k + p.part.triangles, 0)} triangles, ${(glb.length / 1024).toFixed(0)} KB`)
  }
}
