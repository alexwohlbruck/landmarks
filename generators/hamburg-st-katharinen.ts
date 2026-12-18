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
 *   south annexes' roofs and the colours. The LoD2 height service did not
 *   answer during this build (six retries over 12 minutes), so no LoD2
 *   heights were used.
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
 * - The square tower (low and detail): brick shaft to 45 m with a sandstone
 *   cornice, paired lancets in two tiers, the west front's sandstone
 *   frontispiece with the portal, window and oculus; corner quoins
 *   (detail).
 * - The octagon (both): brick, the copper broaches over the square's
 *   corners, clocks on the four cardinal faces (dark dials, gilt rings and
 *   hands), small windows on the diagonal faces, sandstone quoins (detail).
 * - The helm (both): three ogee bells, two open lanterns (eight posts,
 *   arched openings, a dark inner core for the bells, balustrades; balusters
 *   and arch heads in the detail model), the spire with the gilt crown, the
 *   gilt ball and cross.
 * - The hall (both): walls to 20 m, the plain gabled roof running over the
 *   three-sided east end, whose walls rise into the roof as a folded gable,
 *   the east gable with the statue's pedestal and figure; buttresses with
 *   copper caps; tall traceried windows on the north and east, shorter
 *   ones over the south annexes (tracery in the detail model); the roof's
 *   small vent dormers (detail).
 * - The annexes (both): the two-storey flat-roofed annex along the south
 *   side with its window rows, the glazed link, the hipped parish building
 *   at the south-east, the hipped annex south of the tower.
 * - Omitted: the tower's interior and bells beyond a dark core, the
 *   church's inner piers, the small chimney on the roof.
 * - Night: the tower and the helm floodlit (the helm fading to the spire),
 *   the walls a little; the windows glow.
 *
 * Ground: the map's terrain (Mapterhorn) under the outline falls about 5 m
 * from the tower (8.4) to the south-east corner (4); like the rest of the
 * old town it is a surface model, and the photos show the Katharinenkirchhof
 * level. The model keeps the photos' level ground (LIFT 0). `bun tools/
 * terrain.ts check` at the placement (bearing 5.8): the base nowhere above
 * the drawn terrain; 5.8 of 490.8 m² of visible tops under it, deepest
 * 4.9 m: the west portal's sandstone plinth. On the map the tower's west
 * front stands about 5 m deep in the drawn ground, so the portal (to 3.6 m)
 * and the lower frontispiece are hidden there.
 *
 * No night photo was found; the night look is planned, not matched.
 *
 * Doubts: no LoD2 (the service timed out on every try); the north side is seen only at its west end; the south
 * annexes' roofs are read from the ortho and one photo; the west gable's
 * flanks beside the tower are not seen in any photo.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

type XY = [number, number]

const LIFT = 0
const Z = (h: number) => (h <= 0 ? 0 : h + LIFT)

// ===== Plan and heights ======================================================
const S = -11.1, N = 18.3, W = -23.0, RY = 3.6 // hall walls, ridge line
const EAVE = 20.0, RIDGE = 40.0
const SLOPE_S = (RIDGE - EAVE) / (RY - S), SLOPE_N = (RIDGE - EAVE) / (N - RY)
const TX = -29.9, TY = 1.2, TH = 6.55 // the tower's centre and half width
const SQ_TOP = 45.0 // the square tower's cornice
const OCT_A = 5.6, OCT_TOP = 55.1 // the octagon: half across flats, top
const SPIRE0 = 88.6, TIP = 109.5 // the spire's foot and tip (under the gilt needle)

/** The hall, counter-clockwise; the three-sided east end; the west edge is the gable. */
const HALL: XY[] = [[W, S], [26.5, S], [35.0, -2.6], [35.0, 9.8], [26.5, N], [W, N]]
// The roof: south and north slopes only. The east end's walls rise into them.
const HALL_ROOF = planes(HALL, [EAVE, 0, 0, 0, EAVE, 0], [SLOPE_S, 0, 0, 0, SLOPE_N, 0], [1, 2, 3, 5])

const ANNEX_W: XY[] = [[W, -18.4], [11.6, -18.4], [11.6, S], [W, S]]
const LINK: XY[] = [[11.6, -16.4], [15.8, -16.4], [15.8, S], [11.6, S]]
const PARISH: XY[] = [[15.8, -17.5], [25.8, -17.5], [25.8, S], [15.8, S]]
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
        if (spring - h0 > 8) quad(stone, s, w, h0 + (spring - h0) * 0.55, h0 + (spring - h0) * 0.55 + bar, 0.1)
        ring(stone, s, spring + w * 0.42, w * 0.2, w * 0.2 + bar, 0.1, 10)
      }
    }
    return { L, t, out, P, N, quad, pointed, lancet, arched, disc, ring, block, big }
  }
  type Face = ReturnType<typeof face>

  /** A stepped buttress on face f at s, its steps capped in copper. */
  function buttress(f: Face, s: number, w: number, d: number, h: number) {
    f.block(brick, s, w, 0, h * 0.55, d, null)
    f.block(brick, s, w, h * 0.55, h, d * 0.6, null)
    for (const [hh, dd, d2] of [[h * 0.55, d, d * 0.6], [h, d * 0.6, 0]] as [number, number, number][]) {
      poly(copper, [f.P(s - w / 2 - 0.05, hh, dd + 0.05), f.P(s + w / 2 + 0.05, hh, dd + 0.05), f.P(s + w / 2 + 0.05, hh + (dd - d2) * 0.9, d2), f.P(s - w / 2 - 0.05, hh + (dd - d2) * 0.9, d2)], [f.N[0], f.N[1], 1])
      poly(brick, [f.P(s - w / 2, hh, d2), f.P(s - w / 2, hh, dd), f.P(s - w / 2, hh + (dd - d2) * 0.9, d2)], [-f.t[0], -f.t[1], 0])
      poly(brick, [f.P(s + w / 2, hh, d2), f.P(s + w / 2, hh + (dd - d2) * 0.9, d2), f.P(s + w / 2, hh, dd)], [f.t[0], f.t[1], 0])
    }
  }

  // ===== The hall ===========================================================
  // Walls: the south and north sides, the east end rising into the roof as a folded gable,
  // the west gable's flanks beside the tower.
  for (let i = 0; i < 5; i++) roofWall(brick, HALL[i], HALL[i + 1], HALL_ROOF)
  roofWall(brick, [W, N], [W, TY + TH], HALL_ROOF)
  roofWall(brick, [W, TY - TH], [W, S], HALL_ROOF)
  envelope(roof, grow(HALL, 0.4), HALL_ROOF)
  // Copper gable copings over the east end's raking walls and the west gable.
  const coping = (a: XY, b: XY) => {
    const ha = env(HALL_ROOF, a), hb = env(HALL_ROOF, b), L = Math.hypot(b[0] - a[0], b[1] - a[1])
    const nx = -(b[1] - a[1]) / L * 0.45, ny = (b[0] - a[0]) / L * 0.45
    poly(copper, [[a[0] - nx, a[1] - ny, ha + 0.25], [b[0] - nx, b[1] - ny, hb + 0.25], [b[0] + nx, b[1] + ny, hb + 0.25], [a[0] + nx, a[1] + ny, ha + 0.25]], [0, 0, 1])
  }
  for (let i = 1; i < 4; i++) {
    const a = HALL[i], b = HALL[i + 1]
    // split at the ridge so the coping follows the gable's apex
    const t = (RY - a[1]) / (b[1] - a[1])
    if (t > 0 && t < 1) { const m: XY = [a[0] + (b[0] - a[0]) * t, RY]; coping(a, m); coping(m, b) } else coping(a, b)
  }
  coping([W, N], [W, RY]); coping([W, RY], [W, S])

  // The east gable's pedestal and the statue of St. Catherine.
  prism(brick, rect(35.0 - 1.3, 35.0, RY - 0.65, RY + 0.65), RIDGE - 1.5, RIDGE + 2.3)
  prism(stone, rect(35.0 - 1.4, 35.1, RY - 0.75, RY + 0.75), RIDGE + 2.3, RIDGE + 2.6)
  turnedN(copper, [[0.38, RIDGE + 2.6], [0.42, RIDGE + 3.6], [0.36, RIDGE + 4.4], [0.22, RIDGE + 4.6], [0.2, RIDGE + 5.1], [0.01, RIDGE + 5.3]], 6)

  const fS = face([W, S], [26.5, S]), fN = face([26.5, N], [W, N])
  const fSE = face(HALL[1], HALL[2]), fE = face(HALL[2], HALL[3]), fNE = face(HALL[3], HALL[4])
  const BAYS = 6, bay = (26.5 - W) / BAYS
  for (let k = 1; k < BAYS; k++) {
    buttress(fS, k * bay, 1.4, 1.5, 18.5)
    buttress(fN, fN.L - k * bay, 1.4, 1.6, 18.5)
  }
  // Corner buttresses round the east end, standing on the corners' bisectors.
  for (let i = 1; i <= 4; i++) {
    const v = HALL[i], a = HALL[i - 1], b = HALL[i + 1]
    const e1: XY = [v[0] - a[0], v[1] - a[1]], e2: XY = [b[0] - v[0], b[1] - v[1]]
    const l1 = Math.hypot(...e1), l2 = Math.hypot(...e2)
    const u0: XY = [e1[1] / l1 + e2[1] / l2, -e1[0] / l1 - e2[0] / l2], lu = Math.hypot(...u0), u: XY = [u0[0] / lu, u0[1] / lu]
    const t: XY = [-u[1], u[0]]
    buttress(face([v[0] - t[0] * 0.75, v[1] - t[1] * 0.75], [v[0] + t[0] * 0.75, v[1] + t[1] * 0.75]), 0.75, 1.5, 1.8, 19.0)
  }
  // The eaves' cornice in brick, a copper drip over the east end's eave line.
  for (const f of [fS, fN]) f.block(brick, f.L / 2, f.L, EAVE - 0.6, EAVE, 0.3) // topped: it stands proud of the roof's overhang
  for (const f of [fSE, fE, fNE]) f.block(copper, f.L / 2, f.L - 0.2, EAVE - 0.15, EAVE + 0.05, 0.35)

  // Windows: south over the annexes, north full height, the east end's tall lights.
  for (let k = 0; k < BAYS; k++) {
    const s = (k + 0.5) * bay
    fS.big(s, 3.6, 11.8, 16.4, 3)
    fN.big(fN.L - s, 3.6, 4.5, 15.6, 3)
  }
  fE.big(fE.L / 2, 4.4, 4.5, 17.0, 4)
  for (const f of [fSE, fNE]) {
    f.big(f.L / 2, 3.6, 4.5, 15.8, 3)
    f.lancet(win, f.L / 2 + (f === fSE ? 1.2 : -1.2), 1.0, 22.5, 25.0, 0.06) // the small light in the folded gable
  }
  fE.lancet(win, fE.L / 2, 0.9, 33.0, 35.0, 0.06)
  // The west gable's north flank: a tall window, a blind light above; the stair turret by the tower.
  {
    const f = face([W, N], [W, TY + TH])
    f.big(f.L / 2 + 0.4, 3.2, 5.0, 14.5, 3)
    f.lancet(win, f.L / 2 - 0.6, 0.9, 21.5, 23.8)
    const tc: XY = [W - 0.9, TY + TH + 0.9] // its flats sink 7 cm into the hall and tower walls
    prism(brick, ngon(tc[0], tc[1], 1.05, 8, Math.PI / 8), 0, 24.5, null)
    turnedN(copper, [[1.2, 24.5], [1.2, 24.9], [0.9, 25.2], [0.12, 27.4]], 8)
    for (const h of [6, 11, 16, 21]) face([tc[0] - 0.98, tc[1] + 0.4], [tc[0] - 0.98, tc[1] - 0.4]).quad(win, 0.4, 0.25, h, h + 0.9, 0.03)
  }

  // Small vent dormers on the roof (detail).
  if (detail) {
    for (const [side, sl] of [[-1, SLOPE_S], [1, SLOPE_N]] as [number, number][]) {
      for (const row of [3.5, 7.5, 11.0]) {
        const y = side < 0 ? S + row : N - row
        const h = EAVE + sl * row
        for (let k = 0; k < 7; k++) {
          const x = W + 4 + k * 6.6 + (row === 7.5 ? 3.3 : 0)
          if (x > 24) continue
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
    envelope(roof, r, planes(r, H, 0.75))
    for (const [a, b, n] of [[PARISH[0], PARISH[1], 4], [PARISH[1], PARISH[2], 2]] as [XY, XY, number][]) {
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
    const H = 7.6
    prism(brick, SW_ANNEX, 0, H, null)
    const r = grow(SW_ANNEX, 0.4)
    envelope(roof, r, planes(r, H, 0.8))
    const f = face([-32, -19.4], [W, -19.4]), fw = face([-32, TY - TH], [-32, -19.4])
    for (let k = 0; k < 3; k++) { f.arched(win, f.L * (k + 0.5) / 3, 1.3, 2.0, 5.2); }
    for (let k = 0; k < 4; k++) fw.arched(win, fw.L * (k + 0.5) / 4, 1.3, 2.0, 5.2)
  }

  // ===== The tower ==========================================================
  const T0 = TX - TH, T1 = TX + TH, U0 = TY - TH, U1 = TY + TH
  prism(brick, rect(T0, T1, U0, U1), 0, SQ_TOP - 0.9, null)
  prism(stone, rect(T0 - 0.35, T1 + 0.35, U0 - 0.35, U1 + 0.35), SQ_TOP - 0.9, SQ_TOP, copper) // closed on top in copper, like the broaches: the strips beside the octagon
  prism(brick, rect(T0 - 0.1, T1 + 0.1, U0 - 0.1, U1 + 0.1), 30.0, 30.4, null) // a string course
  const tS = face([T0, U0], [T1, U0]), tE = face([T1, U0], [T1, U1]), tN = face([T1, U1], [T0, U1]), tW = face([T0, U1], [T0, U0])
  for (const f of [tS, tN, tW, tE]) {
    const shown = f !== tE // the east face is under the roof below the ridge
    for (const sg of [-1, 1]) {
      f.lancet(win, f.L / 2 + sg * 2.6, 0.8, 37.5, 41.3)
      f.lancet(win, f.L / 2 + sg * 3.6, 0.8, 37.5, 41.3)
      if (shown && f !== tW) f.lancet(win, f.L / 2 + sg * 3.1, 0.9, 25.0, 28.0)
    }
    if (f !== tW && shown) { f.lancet(win, f.L / 2, 0.9, 15.0, 17.5); f.lancet(win, f.L / 2, 0.9, 32.0, 34.5) }
    if (detail) {
      // Sandstone quoins on the upper square's corners.
      for (let h = 30.6; h < SQ_TOP - 1.2; h += 1.3) for (const s of [0.45, f.L - 0.45]) f.block(stone, s, 0.9, h, h + 0.6, 0.06, null)
    }
  }
  // The west front's baroque sandstone frontispiece: pilasters, the portal, a window, an oculus.
  {
    const f = tW, c = f.L / 2
    f.block(stone, c, 6.4, 0, 0.6, 0.9)
    for (const sg of [-1, 1]) f.block(stone, c + sg * 2.8, 0.8, 0, 24.0, 0.7, null)
    f.block(brick, c, 4.8, 0, 24.0, 0.45, null)
    f.block(stone, c, 7.0, 24.0, 25.0, 0.95)
    f.block(stone, c, 6.6, 6.4, 7.2, 0.85)
    for (const sg of [-1, 1]) f.block(stone, c + sg * 1.6, 0.5, 0.6, 6.4, 0.9, null)
    f.arched(copper, c, 2.0, 0.0, 3.6, 0.5)
    f.block(stone, c, 3.0, 8.3, 14.0, 0.5, null)
    f.arched(win, c, 2.0, 8.8, 12.6, 0.56)
    f.disc(stone, c, 17.0, 1.35, 0.5)
    f.disc(win, c, 17.0, 0.9, 0.56)
    if (detail) {
      f.ring(stone, c, 12.6, 1.0, 1.45, 0.58, 12)
      f.block(stone, c, 4.2, 19.5, 20.0, 0.6)
      f.arched(win, c, 1.0, 20.5, 22.5, 0.5)
    }
  }

  // ===== The octagon ========================================================
  const O = oct(OCT_A)
  prism(brick, O, SQ_TOP, OCT_TOP - 0.8, null)
  prism(stone, oct(OCT_A + 0.25), OCT_TOP - 0.8, OCT_TOP, copper)
  // Copper broaches from the square's corners up to the octagon's diagonal faces.
  for (const [cx, cy] of [[T1, U0], [T1, U1], [T0, U1], [T0, U0]] as XY[]) {
    const ang = Math.atan2(cy - TY, cx - TX)
    // the diagonal face's corners: the two octagon vertices either side of this direction
    const k = Math.round((ang - Math.PI / 8) / (Math.PI / 4))
    const va = O[((k % 8) + 8) % 8], vb = O[(((k - 1) % 8) + 8) % 8]
    const top = SQ_TOP + 2.0
    poly(copper, [[va[0], va[1], top], [vb[0], vb[1], top], [cx, cy, SQ_TOP]], [cx - TX, cy - TY, 2])
    poly(copper, [[va[0], va[1], SQ_TOP], [va[0], va[1], top], [cx, cy, SQ_TOP]], [cx - TX, cy - TY, 0])
    poly(copper, [[vb[0], vb[1], SQ_TOP], [vb[0], vb[1], top], [cx, cy, SQ_TOP]], [cx - TX, cy - TY, 0])
  }
  for (let k = 0; k < 8; k++) {
    const f = face(O[k], O[(k + 1) % 8])
    const mid = Math.atan2((O[k][1] + O[(k + 1) % 8][1]) / 2 - TY, (O[k][0] + O[(k + 1) % 8][0]) / 2 - TX)
    const isCard = Math.abs(Math.sin(2 * mid)) < 0.3
    if (isCard) {
      f.disc(copper, f.L / 2, 50.6, 1.75, 0.08)
      f.ring(gilt, f.L / 2, 50.6, 1.5, 1.75, 0.14)
      f.ring(stone, f.L / 2, 50.6, 1.75, 2.0, 0.06)
      // the hands
      f.quad(gilt, f.L / 2 - 0.35, 0.8, 50.5, 50.7, 0.14)
      f.quad(gilt, f.L / 2, 0.14, 50.6, 51.85, 0.14)
      f.quad(win, f.L / 2, 0.9, 53.0, 53.8)
    } else {
      f.arched(win, f.L / 2, 0.9, 51.0, 52.9, detail ? 0.1 : 0.06)
      if (detail) f.arched(stone, f.L / 2, 1.3, 50.7, 52.9, 0.04)
      f.quad(win, f.L / 2, 0.8, 47.8, 48.7)
    }
    if (detail) for (let h = SQ_TOP + 0.3; h < OCT_TOP - 1.0; h += 1.1) for (const s of [0.3, f.L - 0.3]) f.block(stone, s, 0.6, h, h + 0.55, 0.05, null)
  }

  // ===== The helm ===========================================================
  // The first bell (ogee), from the octagon's cornice.
  turned8(copper, [[OCT_A + 0.25, OCT_TOP], [OCT_A + 0.3, OCT_TOP + 0.4], [OCT_A + 0.35, 57.2], [OCT_A + 0.1, 59.0], [5.25, 60.4], [4.95, 61.3], [4.9, 61.7]])
  capOct(copper, 4.9, 61.7)
  /** An open lantern: eight posts, arch heads, a balustrade, a dark core with the bells, a cornice. */
  const lantern = (a: number, h0: number, hOpen: number, h1: number, core: number) => {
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
    // The posts at the corners.
    const C = oct(a)
    for (let k = 0; k < 8; k++) {
      const [x, y] = C[k], ux = (x - TX), uy = (y - TY), L = Math.hypot(ux, uy)
      const nx = ux / L, ny = uy / L, tx = -ny, ty = nx, w = 0.6, d = 0.8
      const q: XY[] = [[x - tx * w - nx * d, y - ty * w - ny * d], [x - tx * w, y - ty * w], [x + tx * w, y + ty * w], [x + tx * w - nx * d, y + ty * w - ny * d]]
      // counter-clockwise
      prism(copper, q, h0 + bal, hOpen, null)
    }
    // The arch heads: a band over each opening, cut as an arch in the detail model.
    const spring = hOpen - 1.0
    for (let k = 0; k < 8; k++) {
      const f = face(C[k], C[(k + 1) % 8]), inward: V3 = [-f.N[0], -f.N[1], 0]
      if (detail) {
        const n = 6, w = f.L - 1.2, pts: V3[] = []
        for (let i = 0; i <= n; i++) pts.push(f.P(f.L / 2 + (w / 2) * Math.cos(Math.PI * i / n), spring - 0.6 + (w / 2) * 0.55 * Math.sin(Math.PI * i / n), 0))
        const head = [f.P(f.L / 2 + w / 2, hOpen, 0), ...pts, f.P(f.L / 2 - w / 2, hOpen, 0)].reverse()
        poly(copper, head, f.N)
        poly(copper, head, inward)
        const inner = face(oct(a - 0.65)[k], oct(a - 0.65)[(k + 1) % 8])
        inner.quad(copper, inner.L / 2, inner.L, spring - 0.2, hOpen, 0)
        inner.quad(copper, inner.L / 2, inner.L, spring - 0.2, hOpen, 0, inward)
      } else {
        f.quad(copper, f.L / 2, f.L, spring - 0.3, hOpen, 0)
        f.quad(copper, f.L / 2, f.L, spring - 0.3, hOpen, 0, inward)
      }
    }
    // The dark core, with the bells.
    prism(copper, oct(core), hOpen - 2.6, hOpen, null) // the bells' block, hung high
    capOct(copper, core, hOpen - 2.6, false)
    capOct(copper, a, hOpen, false)
    // The entablature over the arches, and its cornice.
    prism(copper, oct(a), hOpen, h1 - 0.6, null)
    if (detail) prism(copper, oct(a + 0.15), h1 - 1.4, h1 - 1.2, null)
    prism(copper, oct(a + 0.4), h1 - 0.6, h1, null)
  }
  lantern(4.75, 61.7, 68.4, 71.1, 1.4)
  // The second bell.
  turned8(copper, [[5.15, 71.1], [5.2, 71.6], [5.15, 72.8], [4.6, 74.0], [3.95, 74.9], [3.9, 75.4]])
  capOct(copper, 3.9, 75.4)
  lantern(3.8, 75.4, 81.9, 83.6, 1.2)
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
  const tower = Math.abs(p[0] - TX) < 9 && Math.abs(p[1] - TY) < 9
  if (tower) return p[2] < OCT_TOP + 1 ? 0.95 : Math.max(0, 0.8 * (1 - (p[2] - OCT_TOP) / 50))
  return p[2] < EAVE ? 0.45 : 0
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
