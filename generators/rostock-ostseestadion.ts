/**
 * Ostseestadion, Rostock: original procedural geometry, CC0-1.0, no
 * textures.  bun generators/rostock-ostseestadion.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/rostock-ostseestadion.glb, the low model (<= 6,500 triangles);
 * - models/rostock-ostseestadion.detail.glb, drawn from zoom 16
 *   (<= 40,000): finer lattice masts with their stay cables, stepped seat
 *   rows, finer glazing and stairs, the pitch's smaller markings, goals and
 *   dugouts, the crest's and the banner's small lettering.
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 357 (the
 * pitch's long edges, OSM inner way/33784232, 356.7-357.1): model +y runs
 * to the north stand, -x to the main (west) stand. Anchor = the pitch
 * centre, lng 12.095161, lat 54.084953 (centre circle in the orthophoto).
 *
 * Identity, in order: the four tall blue lattice floodlight masts leaning
 * in over the corners, each with a rack of six lamp tiers, two V arms with
 * stays and splayed legs; the octagonal roof ring with its chamfered
 * corners, one ridge and dark solar panels; the open sides where the
 * sloping undersides of the stands show behind slim pale columns under a
 * ribbon of windows; the glazed main stand with white end blocks, stair
 * towers, a curved central bay and the white tower with the club crest; the
 * blue banner with the "Ostseestadion" script on the north front; inside, the
 * green pitch and the white seats that spell "F.C. HANSA" on the east stand.
 *
 * The pitch is modelled on purpose: the repo owner asked for it in review,
 * which overrides STYLE.md's "Don't model the ground" for this model. It is
 * a `grass` slab whose top lies 0.85 m over y = 0. The map puts y = 0
 * 0.3 m below the lowest ground and its terrain rises up to 0.35 m over that
 * inside the bowl (Mapterhorn, 2 m grid), so the ground reaches 0.65 m here;
 * with the fill off it is the same. The walk round it is 0.78 m up.
 *
 * Evidence
 *  - OSM: outline relation/1715307 (outer way/33781737, inner
 *    way/33784232); mast nodes 1229400193, 1229400393, 1229400446,
 *    1229400740; the four 5 x 5 m huts at the mast feet, ways 33780557,
 *    33780601, 33781235, 33781320.
 *  - Orthophoto (measured in this frame): © GeoBasis-DE/M-V 2024, flight
 *    2024-08-14, WMS https://www.geodaten-mv.de/dienste/adv_dop: roof
 *    outline (x ±76.5, y ±94.75, chamfers from x ±52.5 to y ±71), opening
 *    (x ±45.5, y ±64.25), solar fields, mast feet, arms and legs, stairs.
 *  - Surface model, 1 m: © GeoBasis-DE/M-V, DOM1, WCS
 *    https://www.geodaten-mv.de/dienste/dom_wcs (heights above the pitch,
 *    25.25 m a.s.l.): roof eave 19.3, ridge 23.0, inner edge 19.9; mast
 *    tops to 58.8; west bay and tower to about 19; stairs 6-18; the street
 *    3-4 above the pitch on the west, east and south, level on the north.
 *  - Published (de.wikipedia "Ostseestadion"): new stadium 2000-01, 29,000
 *    places all roofed; four 56 m floodlight masts of 1970, kept in 2001 and
 *    renewed to the same design in 2025 (first lit 30 September 2025);
 *    solar roof 2010.
 *  - Photos (Wikimedia Commons, all EVIDENCE):
 *    - André Krüger, "Flutlichtmasten Ostseestadion 2025-09-05.jpg",
 *      "... 2025-09-17.jpg", "Neuer Flutlichtmast Ostseestadion Nord-Ost
 *      2025-08-02.jpg", "Ostseestadion 2025-09-21.jpg", "Nordtribüne
 *      Ostseestadion 2025-09-05.jpg", CC BY 4.0: the new masts and heads.
 *    - KruegA, "Flutlichtmast Westtribüne Ecke Südtribüne Ostseestadion
 *      (2023).jpg" (CC BY-SA 4.0), "Flutlichtmast Ostseestadion 2024.jpg"
 *      (CC0): arms, legs and stays; "Eingang Nordtribüne Ostseestadion
 *      (2018).jpg", "Eingang Ost im Ostseestadion (2023).jpg" (CC BY-SA
 *      4.0): the north front and an open corner.
 *    - André Krüger, "Ostseestadion by Night (2023). Abendspiel am 1.
 *      Dezember 2023.jpg", CC BY-SA 4.0: lamps and lit windows.
 *    - Christopher Voitus, "Ostseestadion-VIP-Eingang.jpg",
 *      "Ostseestadion-Gästeeingang.jpg", CC BY-SA 3.0: west and open fronts.
 *    - Thomas Kohler, "Ostsee Stadion.jpg", "Ostsee Stadion 2.jpg", CC BY
 *      2.0: the west front and all four masts from a height.
 *    - "Ostseestadion.JPG" (no author named), CC BY-SA 3.0: the open
 *      structure, ribbon and columns.
 *    - "Schriftzug Ostseestadion 2025-07-11.jpg" (no author named), CC BY-SA
 *      4.0, and André Krüger, "Vorplatz Ostseestadion 2025-08-02.jpg", CC BY
 *      4.0: the banner as it hangs now (2025), white script over "F.C.
 *      HANSA ROSTOCK" across the three middle bays. (The 2018 photo shows
 *      the sign before it, a sans-serif "Ostseestadion" with a drawing of
 *      the stadium; the name was DKB-Arena until 2015.) The 2018 photo gives
 *      the front's 13 bays and its boards.
 *    - André Krüger, "Westtribüne Ostseestadion 2025-09-21.jpg", CC BY 4.0:
 *      the crest is still there, a deep round box; grey stair towers.
 *    - André Krüger, "Nordtribüne Ostseestadion 2025-09-05.jpg", CC BY 4.0,
 *      and "Südtribüne Ostseestadion 2023-09-30.jpg", CC BY 4.0; KruegA,
 *      "Zuscherränge der Nordtribüne des Ostseestadions.jpg", CC BY-SA 4.0:
 *      the stands' two tiers, the front wall, the paved walk, the white
 *      seats still in place in 2025, and the video wall.
 *    - Lauchi, "Flug 073.jpg", CC BY 2.5: from the air.
 *    - André Krüger, "Anzeigetafel im Ostseestadion.jpg", CC BY-SA 4.0: the
 *      crest, traced.
 *    https://commons.wikimedia.org/wiki/Category:Ostseestadion
 *  - LOOK-ONLY: KruegA, "Nordtribüne des Ostseestadions.JPG" and
 *    "Ostseestadion am 14.08.17.jpg" ("copyrighted free use"): the inside.
 *    KruegA, "Osttribüne Ostseestadion 2019-07-20.JPG" (same terms, any use
 *    allowed): the only clear view of the seat letters. Its camera was solved
 *    from the pitch's lines (6 px rms in 4032), which gives the front wall
 *    (45.3 m from the middle, 3.1 m high), the lower tier's slope and the
 *    place and size of aisles and letters: one letter to a block, nine rows
 *    high, F at y = +49 to the last A at y = -48.
 *  No commercial imagery.
 *
 * Estimated or simplified, and doubts:
 *  - The 2025 masts stand a few metres beside the 1970 ones (both show in
 *    the September 2025 photos). The orthophoto and surface model (2024) and
 *    the OSM nodes give the old positions, which are used.
 *  - Mast section (1 m at the foot, 3.6 m at the arms, 2.2 m at the head,
 *    a little heavier than real, as are the low model's chords and braces),
 *    arm height (23 m), lamp tiers and stay anchors are read from photos.
 *  - Facade levels (concourse deck 7.2-8.2, window ribbon 16.2-18.3,
 *    column spacing about 9 m) are scaled from photos against the eave.
 *  - The east stand's section is used on all four sides; roof trusses,
 *    boards, stair mouths, the west boxes and the red seats along the aisles
 *    are left out. Aisles on the other sides are evenly spaced.
 *  - The letters N, S and the last A are partly hidden by people or a tarp
 *    in the photo; their seat patterns are completed by hand.
 *  - Six materials: the roof sheeting, concrete and white walls share one
 *    pale finish, to leave one for the grass.
 *  - Crest and lettering are in ./rostock-ostseestadion-crest.ts (the sign
 *    exception of STYLE.md, asked for). The crest is drawn 6.2 m across,
 *    about 5.2 m in the 2007 photo, so it reads; its name ring and the
 *    banner's second line are in the detail model only. Its sail is blue as
 *    in the club's crest, though the real sign's has faded to grey-blue.
 *  - Night: the glazing is `window`, and so are the lamp faces (dark by day
 *    as in the photos; the sixth material is the crest's red, so they have
 *    none of their own); the masts and the stands' undersides carry
 *    floodlight. The crest is left unlit: no photo shows it at night.
 *  - Elevation 0: the model's y = 0 is the pitch and the north forecourt,
 *    the lowest ground; the other sides sink 3-4 m into the terrain.
 */
import { closed } from './close-backs'
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { bar, writeLods } from './milan-san-siro'
import { LOGO, crest, logo } from './rostock-ostseestadion-crest'
import { face, vadd, vsub, vmul, vlerp, nrm3, crs } from './seoul-world-cup-stadium'

const BEARING = 357

/** Octagon, counter-clockwise from above: half extents, and the chamfers' vertices. */
const oct = (X: number, Y: number, cx: number, cy: number) =>
  [[cx, Y], [-cx, Y], [-X, cy], [-X, -cy], [-cx, -Y], [cx, -Y], [X, -cy], [X, cy]] as [number, number][]

const OUT = oct(76.5, 94.75, 52.5, 71) // roof edge
const INN = oct(45.5, 64.25, 39, 58.5) // roof opening
/** Roof ring between the outer edge (t = 0) and the opening (t = 1). */
const roofRing = (t: number) => OUT.map(([x, y], i) => [x + (INN[i][0] - x) * t, y + (INN[i][1] - y) * t] as [number, number])
const RIDGE_T = 0.43
const EAVE = 19.3, RIDGE = 23, INNER = 19.9
const roofZ = (t: number) => (t < RIDGE_T ? EAVE + ((RIDGE - EAVE) * t) / RIDGE_T : RIDGE + ((INNER - RIDGE) * (t - RIDGE_T)) / (1 - RIDGE_T))

/** The facade, inset d metres from its plane. */
const front = (d: number) => oct(75.4 - d, 93.6 - d, 52 - 0.41 * d, 70.3 - 0.41 * d)
const at = (r: [number, number][], i: number, z: number): V3 => [r[i % 8][0], r[i % 8][1], z]
/** A point on edge i of the facade: s along it (0-1), inset d, height z. */
const P = (i: number, s: number, d: number, z: number): V3 => {
  const r = front(d)
  return vlerp(at(r, i, z), at(r, i + 1, z), s)
}
/** The outward direction of edge i. */
const outward = (i: number): V3 => {
  const a = at(front(0), i, 0), b = at(front(0), i + 1, 0)
  return nrm3([b[1] - a[1], -(b[0] - a[0]), 0])
}
const edgeLength = (i: number) => Math.hypot(...vsub(at(front(0), i + 1, 0), at(front(0), i, 0)))

const UP: V3 = [0, 0, 1], DOWN: V3 = [0, 0, -1]

/**
 * A thin round bar from A to B: n smooth-shaded sides; r1 tapers it. `ends`
 * closes the ends that stand free, A with bit 1 and B with bit 2. An end
 * shares the sides' vertices, whose normals lean a little toward it, so it
 * costs no vertex.
 */
function rod(p: Part, A: V3, B: V3, r: number, n: number, up: V3, r1 = r, ends = 0) {
  const t = nrm3(vsub(B, A)), s = nrm3(crs(t, up)), u = crs(s, t)
  const dir = (k: number): V3 => { const a = ((k + 0.5) * 2 * Math.PI) / n; return vadd(vmul(s, Math.cos(a)), vmul(u, Math.sin(a))) }
  const lean = (d: V3, k: number): V3 => (k ? nrm3(vadd(d, vmul(t, k))) : d)
  const la = ends & 1 ? -0.25 : 0, lb = ends & 2 ? 0.25 : 0
  for (let k = 0; k < n; k++) {
    const a = dir(k), b = dir((k + 1) % n), c = vmul(a, r), d = vmul(b, r), e = vmul(a, r1), f = vmul(b, r1)
    p.tri(vadd(A, c), vadd(A, d), vadd(B, f), undefined, undefined, undefined, [lean(a, la), lean(b, la), lean(b, lb)])
    p.tri(vadd(A, c), vadd(B, f), vadd(B, e), undefined, undefined, undefined, [lean(a, la), lean(b, lb), lean(a, lb)])
  }
  for (const [P, w, l] of [[A, r, la], [B, r1, lb]] as [V3, number, number][])
    if (l) for (let k = 1; k + 1 < n; k++) {
      const q = [dir(0), dir(k), dir(k + 1)], v = q.map((d) => vadd(P, vmul(d, w)))
      p.tri(v[0], v[1], v[2], undefined, undefined, undefined, q.map((d) => lean(d, l)))
    }
}

/** An axis-aligned box, without its bottom or its top unless they can be seen. */
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, bottom = false, top = true) {
  const q = (z: number): V3[] => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]
  const a = q(z0), b = q(z1)
  const n: V3[] = [[0, -1, 0], [1, 0, 0], [0, 1, 0], [-1, 0, 0]]
  for (let k = 0; k < 4; k++) face(p, [a[k], a[(k + 1) % 4], b[(k + 1) % 4], b[k]], n[k])
  if (top) face(p, b, UP)
  if (bottom) face(p, a, DOWN)
}

function build(detail: boolean) {
  /** A square post, closed at its foot A; smooth-shaded in the low model, which halves its vertices. */
  const post = (p: Part, A: V3, B: V3, w: number, up: V3) => (detail ? bar(p, A, B, w, w, up, true) : rod(p, A, B, w * Math.SQRT1_2, 4, up, undefined, 1))

  const white = new Part(), solar = new Part(), win = new Part(), blue = new Part(), red = new Part(), grass = new Part()
  // the lamp faces share the window glass: dark by day, glowing at night
  const lamp = win

  // ------------------------------------------------------------ the roof
  {
    const o = roofRing(0), r = roofRing(RIDGE_T), n = roofRing(1)
    for (let i = 0; i < 8; i++) {
      const out = outward(i)
      face(white, [at(o, i, EAVE), at(o, i + 1, EAVE), at(r, i + 1, RIDGE), at(r, i, RIDGE)], UP)
      face(white, [at(r, i, RIDGE), at(r, i + 1, RIDGE), at(n, i + 1, INNER), at(n, i, INNER)], UP)
      // fascia, soffit, and the pale board along the opening
      face(solar, [at(o, i, EAVE - 1), at(o, i + 1, EAVE - 1), at(o, i + 1, EAVE), at(o, i, EAVE)], out)
      face(solar, [at(o, i, EAVE - 1), at(o, i + 1, EAVE - 1), at(n, i + 1, INNER - 1.7), at(n, i, INNER - 1.7)], DOWN)
      face(white, [at(n, i, INNER - 1.7), at(n, i + 1, INNER - 1.7), at(n, i + 1, INNER), at(n, i, INNER)], vmul(out, -1))
    }
    // Solar fields lie just above a facet. s runs along the edge, t across.
    const field = (i: number, s0: number, s1: number, t0: number, t1: number) => {
      const q = (s: number, t: number): V3 => {
        const g = roofRing(t)
        // lower at the ridge, so that nobody looks under the edge from the other slope
        const z = roofZ(t) + (Math.abs(t - RIDGE_T) < 0.07 ? 0.11 : 0.18)
        return vlerp(at(g, i, z), at(g, i + 1, z), s)
      }
      face(solar, [q(s0, t0), q(s1, t0), q(s1, t1), q(s0, t1)], UP)
    }
    /** A field on a straight edge, between two plan coordinates along it. */
    const span = (i: number, u0: number, u1: number, t0: number, t1: number) => {
      const axis = i === 0 || i === 4 ? 0 : 1
      const g = roofRing((t0 + t1) / 2)
      const a = g[i][axis], b = g[(i + 1) % 8][axis]
      const clamp = (v: number) => Math.min(0.985, Math.max(0.015, v))
      const sa = clamp((u0 - a) / (b - a)), sb = clamp((u1 - a) / (b - a))
      field(i, Math.min(sa, sb), Math.max(sa, sb), t0, t1)
    }
    // north inner slope
    for (const [a, b] of [[28.8, 50], [1.9, 27.8], [-27.4, 0.9], [-50, -28.4]]) span(0, a, b, 0.47, 0.95)
    // east inner slope, with the pale patch left open
    for (const [a, b] of [[29.5, 70], [-10.5, 28.3], [-70, -24.5]]) span(6, a, b, 0.47, 0.95)
    // west inner and outer slopes
    for (const [a, b] of [[28.5, 70], [-23, 15], [-70, -24]]) span(2, a, b, 0.47, 0.95)
    for (const [a, b] of [[6, 66], [-66, -6]]) span(2, a, b, 0.06, 0.38)
    // south, both slopes
    span(4, -50, 50, 0.47, 0.95)
    span(4, -60, 60, 0.06, 0.38)
    for (const i of [1, 3, 5, 7]) field(i, 0.04, 0.96, 0.47, 0.95)
    for (const i of [3, 5]) field(i, 0.07, 0.93, 0.07, 0.37)
  }

  // ------------------------------------------------------------ the pitch
  const TURF = 0.85 // the drawn ground comes up to 0.65 here, see the header
  {
    const ringAt = (X: number, Y: number, cut: number, z: number): V3[] => oct(X, Y, X - cut, Y - cut).map(([x, y]) => [x, y, z])
    face(white, oct(45.3, 64.3, 39.5, 58.5).map(([x, y]) => [x, y, TURF - 0.08] as V3), UP) // the paved walk round it
    // its underside lies in the ground and is left out
    const top = ringAt(40, 60.3, 4.5, TURF), foot = ringAt(40, 60.3, 4.5, 0)
    face(grass, top, UP)
    for (let k = 0; k < 8; k++) {
      const a = foot[k], b = foot[(k + 1) % 8]
      face(grass, [a, b, top[(k + 1) % 8], top[k]], [(b[1] - a[1]), -(b[0] - a[0]), 0])
    }
    {
      // 105 x 68 m, the lines three to four times as wide as painted
      const z = TURF + 0.07, w = detail ? 0.18 : 0.25
      const mark = (x0: number, x1: number, y0: number, y1: number) => face(white, [[x0 - w, y0 - w, z], [x1 + w, y0 - w, z], [x1 + w, y1 + w, z], [x0 - w, y1 + w, z]], UP)
      const ring = (cy: number, a0: number, a1: number, n: number) => {
        for (let k = 0; k < n; k++) {
          const q = (r: number, j: number): V3 => { const a = a0 + ((a1 - a0) * j) / n; return [r * Math.cos(a), cy + r * Math.sin(a), z] }
          face(white, [q(9.15 - w, k), q(9.15 + w, k), q(9.15 + w, k + 1), q(9.15 - w, k + 1)], UP)
        }
      }
      for (const x of [-34, 34]) mark(x, x, -52.5, 52.5)
      for (const y of [-52.5, 0, 52.5]) mark(-34, 34, y, y)
      ring(0, 0, 2 * Math.PI, detail ? 32 : 14)
      for (const s of [-1, 1]) {
        for (const [half, deep] of detail ? [[20.16, 16.5], [9.16, 5.5]] : [[20.16, 16.5]]) {
          const y = s * (52.5 - deep)
          mark(-half, half, y, y)
          for (const x of [-half, half]) mark(x, x, Math.min(y, s * 52.5), Math.max(y, s * 52.5))
        }
        if (!detail) continue
        const a = Math.asin(5.5 / 9.15), mid = -s * Math.PI / 2
        ring(s * 41.5, mid - (Math.PI / 2 - a), mid + (Math.PI / 2 - a), 8)
        // the goal
        const g = (x: number, h: number): V3 => [x, s * 52.6, TURF + h]
        for (const x of [-3.66, 3.66]) rod(white, g(x, 0), g(x, 2.5), 0.14, 6, [0, 1, 0], undefined, 2)
        rod(white, g(-3.75, 2.5), g(3.75, 2.5), 0.14, 6, UP, undefined, 3)
      }
      // the two dugouts before the east stand
      if (detail) for (const [y0, y1] of [[-12, -5.4], [-20.2, -13.4]]) box(blue, 41.4, 43.4, y0, y1, 0, TURF + 2.3)
    }
  }

  // ------------------------------------------------------------ the stands
  {
    // Section, from the pitch outward: a 3.1 m front wall, the lower tier, a
    // wall up to the walkway, the upper tier. t runs 0-1 from the front to the back.
    const low = oct(45.3, 64.3, 39.5, 58.5), high = oct(72.4, 90.6, 50.4, 68.4)
    const FRONT = 3.1, T1 = 0.347, LOW = 7.6, WALK = 9.2, T2 = 0.406, BACK = 17.2
    /** A point of edge i's stand: u metres along the edge from its middle (east on the ends, north on the sides). */
    const q = (i: number, u: number, t: number, z: number): V3 => {
      const a = vlerp(at(low, i, z), at(high, i, z), t), b = vlerp(at(low, i + 1, z), at(high, i + 1, z), t)
      const e = vsub(b, a), l = Math.hypot(...e), sign = i % 4 === 0 ? Math.sign(e[0]) : Math.sign(e[1])
      return vlerp(a, b, 0.5 + (Math.max(-0.5, Math.min(0.5, (u * sign) / l))))
    }
    const tiers = [{ t0: 0, t1: T1, z0: FRONT, z1: LOW, rows: 11 }, { t0: T2, t1: 1, z0: WALK, z1: BACK, rows: 17 }]
    /** A strip of a tier between u0 and u1, from row k0 up to k1, standing `off` above the seats. */
    const strip = (p: Part, i: number, tier: (typeof tiers)[number], u0: number, u1: number, k0: number, k1: number, off: number) => {
      const inward = vmul(outward(i), -1)
      const up: V3 = [inward[0] * 0.45, inward[1] * 0.45, 0.9]
      const T = (k: number) => tier.t0 + ((tier.t1 - tier.t0) * k) / tier.rows, Z = (k: number) => tier.z0 + ((tier.z1 - tier.z0) * k) / tier.rows
      if (!detail) {
        const f = (u: number, k: number) => q(i, u, T(k), Z(k) + off)
        const ring = [f(u0, k0), f(u1, k0), f(u1, k1), f(u0, k1)]
        face(p, ring, up)
        if (off && !tier.t0 && !k0) {
          // the aisle's front end over the wall, seen from the pitch; it shares the strip's normal and so two vertices
          const n = nrm3(crs(vsub(ring[1], ring[0]), vsub(ring[2], ring[0]))), m = vmul(n, n[2] < 0 ? -1 : 1)
          const a = vadd(ring[0], [0, 0, -off]), b = vadd(ring[1], [0, 0, -off])
          p.tri(ring[0], a, b, undefined, undefined, undefined, [m, m, m])
          p.tri(ring[0], b, ring[1], undefined, undefined, undefined, [m, m, m])
        }
        return
      }
      // steps: a riser, then a tread; an overlay stands off both
      const f = (u: number, k: number, z: number) => vadd(q(i, u, T(k), z + off), vmul(inward, off))
      for (let k = k0; k < k1; k++) {
        face(p, [f(u0, k, Z(k) - off), f(u1, k, Z(k) - off), f(u1, k, Z(k + 1)), f(u0, k, Z(k + 1))], inward)
        face(p, [f(u0, k, Z(k + 1)), f(u1, k, Z(k + 1)), f(u1, k + 1, Z(k + 1)), f(u0, k + 1, Z(k + 1))], UP)
      }
    }
    const FAR = 1e3 // past the corner: cut to the edge's own length
    // aisles (grey, so the white letters stand alone), from the photo on the east and carried over to the west; evenly spaced at the ends
    const side = [41.2, 26.1, 10.5, -5.3, -20.2, -38], end = [-37.5, -22.5, -7.5, 7.5, 22.5, 37.5]
    for (let i = 0; i < 8; i++) {
      const inward = vmul(outward(i), -1)
      const wall = (p: Part, t: number, z0: number, z1: number) => face(p, [q(i, -FAR, t, z0), q(i, FAR, t, z0), q(i, FAR, t, z1), q(i, -FAR, t, z1)], inward)
      wall(white, 0, 0, FRONT)
      wall(white, T1, LOW, WALK)
      face(white, [q(i, -FAR, T1, WALK), q(i, FAR, T1, WALK), q(i, FAR, T2, WALK), q(i, -FAR, T2, WALK)], UP)
      wall(solar, 1, BACK, 18.6) // the back wall under the roof
      for (const tier of tiers) {
        const aisles = i % 2 ? [0] : i % 4 ? side : end
        for (const u of aisles) strip(solar, i, tier, u - 0.7, u + 0.7, 0, tier.rows, detail ? 0 : 0.16)
        if (!detail) strip(blue, i, tier, -FAR, FAR, 0, tier.rows, 0) // the aisles lie on the seats
        else {
          // the seats are cut at the aisles
          const cuts = [-FAR, ...aisles.flatMap((u) => [u - 0.7, u + 0.7]).sort((a, b) => a - b), FAR]
          for (let k = 0; k < cuts.length; k += 2) strip(blue, i, tier, cuts[k], cuts[k + 1], 0, tier.rows, 0)
        }
      }
    }
    // "F.C. HANSA" in white seats on the east stand's lower tier, a letter to
    // a block, reading from the pitch: rows from the top, a seat to a mark;
    // the north end of each letter and its width are measured in the photo.
    const DOT = ['', '', '', '', '', '', '', 'XX', 'XX']
    const LETTERS: [number, number, string[]][] = [
      [49, 3.9, ['XXXXXXX', 'XXXXXXX', 'XX', 'XX', 'XXXXXX', 'XXXXXX', 'XX', 'XX', 'XX']],
      [44.6, 1.1, DOT],
      [38.2, 5, ['.XXXXXXX.', 'XXXXXXXXX', 'XX.....XX', 'XX', 'XX', 'XX', 'XX.....XX', 'XXXXXXXXX', '.XXXXXXX.']],
      [32.4, 1.1, DOT],
      [20.1, 4.9, ['XX....XX', 'XX....XX', 'XX....XX', 'XX....XX', 'XXXXXXXX', 'XXXXXXXX', 'XX....XX', 'XX....XX', 'XX....XX']],
      [4.8, 5, ['...XX...', '...XX...', '..XXXX..', '..X..X..', '.XX..XX.', '.XXXXXX.', 'XXXXXXXX', 'XX....XX', 'XX....XX']],
      [-11.6, 5.2, ['XX....XX', 'XXX...XX', 'XXX...XX', 'XXXX..XX', 'XX.XX.XX', 'XX..XXXX', 'XX...XXX', 'XX...XXX', 'XX....XX']],
      [-26.2, 5.2, ['.XXXXXX.', 'XXXXXXXX', 'XX....XX', 'XXX.....', '.XXXXXX.', '.....XXX', 'XX....XX', 'XXXXXXXX', '.XXXXXX.']],
      [-42.6, 5, ['...XX...', '...XX...', '..XXXX..', '..X..X..', '.XX..XX.', '.XXXXXX.', 'XXXXXXXX', 'XX....XX', 'XX....XX']],
    ]
    for (const [north, width, rows] of LETTERS) {
      const seat = width / Math.max(...rows.map((r) => r.length)), left = new Set<string>()
      rows.forEach((r, k) => [...r].forEach((c, x) => c === 'X' && left.add(`${k},${x}`)))
      const has = (k: number, x: number) => left.has(`${k},${x}`)
      // as few strips as cover it: the tallest run first, then widened
      while (left.size) {
        let best = [0, 0, 0, 0, 0]
        for (const key of left) {
          const [k, x] = key.split(',').map(Number)
          let wide = 99
          for (let h = 1; has(k + h - 1, x); h++) {
            let w = 0
            while (w < wide && has(k + h - 1, x + w)) w++
            wide = w
            if (w * h > best[0]) best = [w * h, k, x, w, h]
          }
        }
        const [, k, x, w, h] = best
        for (let a = 0; a < h; a++) for (let b = 0; b < w; b++) left.delete(`${k + a},${x + b}`)
        strip(white, 6, tiers[0], north - (x + w) * seat, north - x * seat, 10 - k - h, 10 - k, detail ? 0.1 : 0.2)
      }
    }
    // the video wall hung from the south roof's edge
    box(blue, -4.6, 4.6, -64.1, -63, 15, 21.3, true)
    face(solar, [[-4.1, -62.92, 15.6], [4.1, -62.92, 15.6], [4.1, -62.92, 20.9], [-4.1, -62.92, 20.9]], [0, 1, 0])
  }

  // ------------------------------------------------------------ the facades
  const strip = (p: Part, i: number, s0: number, s1: number, d: number, z0: number, z1: number) =>
    face(p, [P(i, s0, d, z0), P(i, s1, d, z0), P(i, s1, d, z1), P(i, s0, d, z1)], outward(i))
  const ledge = (p: Part, i: number, d0: number, d1: number, z: number, n: V3) =>
    face(p, [P(i, 0, d0, z), P(i, 1, d0, z), P(i, 1, d1, z), P(i, 0, d1, z)], n)
  /** A square column against a front: its face and two sides, and its back where the stand behind it is open. */
  const column = (i: number, s: number, d: number, z0: number, z1: number, w: number, back = true, p = white) => {
    const c = P(i, s, d, 0), o = outward(i), t: V3 = [-o[1], o[0], 0]
    const q = (a: number, b: number, z: number): V3 => [c[0] + (t[0] * a + o[0] * b) * (w / 2), c[1] + (t[1] * a + o[1] * b) * (w / 2), z]
    if (!detail) {
      // one smooth wrap: the corners' normals are shared, which saves a third of its bytes
      const rear = vmul(o, back ? -0.35 : 0)
      const foot = (m: V3): V3 => (back ? m : nrm3(vadd(m, [0, 0, -0.25])))
      const plan: [number, number, V3][] = [[-1, -1, nrm3(vsub(rear, t))], [-1, 1, nrm3(vsub(o, t))], [1, 1, nrm3(vadd(o, t))], [1, -1, nrm3(vadd(rear, t))]]
      for (let k = 0; k < (back ? 4 : 3); k++) {
        const [a, b, m] = plan[k], [c, d, n] = plan[(k + 1) % 4]
        p.tri(q(a, b, z0), q(c, d, z0), q(c, d, z1), undefined, undefined, undefined, [foot(m), foot(n), n])
        p.tri(q(a, b, z0), q(c, d, z1), q(a, b, z1), undefined, undefined, undefined, [foot(m), n, m])
      }
      // a foot that hangs on the front is closed, on the same vertices
      if (!back) for (const [a, b, c] of [[0, 2, 1], [0, 3, 2]].map((ks) => ks.map((k) => plan[k])))
        p.tri(q(a[0], a[1], z0), q(b[0], b[1], z0), q(c[0], c[1], z0), undefined, undefined, undefined, [a, b, c].map((k) => foot(k[2])))
      return
    }
    for (const b of back ? [1, -1] : [1]) face(p, [q(-1, b, z0), q(1, b, z0), q(1, b, z1), q(-1, b, z1)], vmul(o, b))
    for (const a of [-1, 1]) face(p, [q(a, -1, z0), q(a, 1, z0), q(a, 1, z1), q(a, -1, z1)], vmul(t, a))
    if (!back) face(p, [q(-1, -1, z0), q(1, -1, z0), q(1, 1, z0), q(-1, 1, z0)], DOWN)
  }
  const D = 13.2 // the inner wall of the open concourse
  // the ribbon of windows under the roof, on a pale sill
  const ribbon = (i: number, bays: number) => {
    strip(white, i, 0, 1, 0.6, 15.9, 16.5)
    strip(solar, i, 0, 1, 0.65, 16.5, 18.4)
    for (let b = 0; b < bays; b++) {
      const panes = detail ? 4 : 1
      for (let k = 0; k < panes; k++) {
        const s0 = (b + (k + 0.07) / panes) / bays, s1 = (b + (k + 0.93) / panes) / bays
        strip(win, i, Math.max(s0, (b + 0.05) / bays), Math.min(s1, (b + 0.95) / bays), 0.55, 16.65, 18.15)
      }
    }
  }
  // the concourse deck: a pale edge, its floor and ceiling, a glass balustrade
  const deck = (i: number, balustrade = win) => {
    strip(white, i, 0, 1, 0.1, 7.1, 8.3)
    ledge(solar, i, 0.1, D, 8.3, UP)
    ledge(solar, i, 0.1, D, 7.1, DOWN)
    strip(balustrade, i, 0, 1, 0.35, 8.3, 9.4)
    // its back, seen from the deck
    face(balustrade, [P(i, 1, 0.37, 8.3), P(i, 0, 0.37, 8.3), P(i, 0, 0.37, 9.4), P(i, 1, 0.37, 9.4)], vmul(outward(i), -1))
    if (detail) ledge(balustrade, i, 0.35, 0.37, 9.4, UP)
  }

  // open edges: the south, the east and the four corners
  for (const i of [1, 3, 4, 5, 6, 7]) {
    const bays = Math.max(3, Math.round(edgeLength(i) / 9))
    strip(solar, i, 0, 1, D, 0, 7.1)
    for (let b = 0; b < bays; b++) {
      const s0 = (b + 0.14) / bays, s1 = (b + 0.86) / bays
      strip(win, i, s0, s1, D - 0.07, 3.9, 6.2)
    }
    deck(i)
    // the underside of the stand, with its raking beams
    const hint = vadd(outward(i), [0, 0, -1.2])
    face(solar, [P(i, 0, D, 8.3), P(i, 1, D, 8.3), P(i, 1, 0.7, 15.9), P(i, 0, 0.7, 15.9)], hint)
    ledge(white, i, 0.1, 0.7, 15.9, DOWN)
    // the edge's top and front, where it stands proud of the window ribbon's sill
    ledge(white, i, 0.1, 0.6, 16.05, UP)
    strip(white, i, 0, 1, 0.1, 15.9, 16.05)
    ribbon(i, bays)
    for (let b = 0; b <= bays; b++) {
      const s = b / bays
      column(i, s, 0.15, 0, 18.5, 0.7)
      // a raking beam, as a pale stripe on the underside
      const w = 0.35 / edgeLength(i), a = Math.max(0, s - w), c = Math.min(1, s + w) // half a beam at each side of a corner
      face(white, [P(i, a, D - 0.12, 8.1), P(i, c, D - 0.12, 8.1), P(i, c, 0.62, 15.7), P(i, a, 0.62, 15.7)], hint)
    }
    // cross bracing in every fourth bay
    for (let b = 1; b < bays; b += 4) {
      const s0 = b / bays, s1 = (b + 1) / bays
      for (const [a, c] of [[s0, s1], [s1, s0]]) {
        if (detail) bar(white, P(i, a, 0.2, 9.75), P(i, c, 0.2, 15.9), 0.3, 0.3, outward(i), false)
        else for (const k of [1, -1]) face(white, [P(i, a, 0.2, 9.25), P(i, c, 0.2, 15.75), P(i, c, 0.2, 16.05), P(i, a, 0.2, 9.55)], vmul(outward(i), k))
      }
    }
  }
  // close the open cross-section where the north and west fronts meet a corner:
  // seen from the corner only, the other side lies inside the closed stand
  for (const [i, s, d, low] of [[1, 0, 1.6, 4.5], [7, 1, 1.6, 4.5], [1, 1, 0.45, 0.6], [3, 0, 0.45, 0.6]] as [number, number, number, number][]) {
    const t = vmul(nrm3(vsub(P(i, 1, 0, 0), P(i, 0, 0, 0))), s ? -1 : 1)
    // the sloping edge runs 0.2 m up past the stand's underside, so no crack stays between them
    face(white, [P(i, s, D, 7.1), P(i, s, d, 7.1), P(i, s, d, 16.1), P(i, s, D, 8.5)], t)
    // and below the deck, to the corner's recessed ground storey
    face(solar, [P(i, s, D, 0), P(i, s, low, 0), P(i, s, low, 7.1), P(i, s, D, 7.1)], t)
    // the north front is recessed: the end of the corner's underside beside its soffit
    if (d > 1) face(white, [P(i, s, 1.65, 15.3), P(i, s, 0.6, 15.88), P(i, s, 0.6, 16.1), P(i, s, 1.65, 16.1)], vmul(t, -1))
  }

  // ------------------------------------------------------------ north front
  {
    const i = 0, bays = 13, L = edgeLength(i)
    strip(solar, i, 0, 1, 4.5, 0, 7.1)
    for (let b = 0; b < bays; b++) {
      const s0 = (b + 0.12) / bays, s1 = (b + 0.88) / bays
      strip(win, i, s0, s1, 4.43, b % 3 === 1 ? 0.1 : 1, 3.2) // doors and windows
      strip(win, i, s0, s1, 4.43, 4.2, 6.4)
    }
    deck(i, solar)
    // the upper front: dark grey with two storeys of glazing
    strip(solar, i, 0, 1, 1.6, 8.3, 15.9)
    ledge(white, i, 0.7, 1.6, 15.9, DOWN)
    for (let b = 0; b < bays; b++) {
      const s0 = (b + 0.1) / bays, s1 = (b + 0.9) / bays
      strip(win, i, s0, s1, 1.53, 9.8, 12.2)
      strip(win, i, s0, s1, 1.53, 12.9, 15.3)
    }
    ribbon(i, bays)
    for (let b = 0; b <= bays; b++) column(i, b / bays, 0.15, 0, 18.5, 0.55)
    /** A panel standing before the columns, between two x coordinates, and its back, seen from the deck. */
    const sign = (p: Part, x0: number, x1: number, z0: number, z1: number, d = -0.25) => {
      const s0 = 0.5 - x1 / L, s1 = 0.5 - x0 / L
      strip(p, i, s0, s1, d, z0, z1)
      face(p, [P(i, s0, d, z0), P(i, s1, d, z0), P(i, s1, d, z1), P(i, s0, d, z1)], vmul(outward(i), -1))
    }
    // the blue banner: the taller cloth with the name over the three middle
    // bays, a plain one in the bay on each side
    sign(blue, -12.8, 12.8, 9.4, 15.6, -0.4)
    for (const k of [-1, 1]) sign(blue, Math.min(k * 12.8, k * 20), Math.max(k * 12.8, k * 20), 9.4, 15.2)
    {
      const unit = 24.4 / (LOGO.right - LOGO.left), o = outward(i), c = P(i, 0.5, -0.48, 0)
      // a reader north of the wall has west on their right
      logo(white, (u, w) => [c[0] - (u - LOGO.mid) * unit, c[1], 12.5 + (221 - w) * unit], o, detail)
    }
    // pale boards: a low one over each stair, three tall ones beyond
    for (const k of [-1, 1]) {
      sign(white, k * 24 - 3.7, k * 24 + 3.7, 9.4, 12.6)
      for (const x of [32, 40, 48]) sign(white, k * x - 3.8, k * x + 3.8, 9.4, 15.4)
    }
  }

  // ------------------------------------------------------------ main (west) stand
  {
    const i = 2, L = edgeLength(i) // from y = +70.3 down to -70.3
    const s = (y: number) => (70.3 - y) / L
    // the glass front
    strip(win, i, 0, 1, 0.6, 6.9, 18.4)
    strip(white, i, 0, 1, 0.6, 0, 6.9)
    for (let y = -52; y <= 52; y += 8) strip(win, i, s(y + 2.8), s(y - 2.8), 0.53, 3.9, 6)
    for (const [z0, z1] of [[11.3, 11.9], [15.3, 16.1]]) strip(white, i, 0, 1, 0.45, z0, z1)
    const step = detail ? 4 : 8
    for (let y = -56; y <= 56; y += step) column(i, s(y), 0.45, 6.9, 18.4, y % 8 === 0 ? 0.5 : 0.25, false)
    // white end blocks with their windows
    for (const side of [-1, 1]) {
      box(white, -76, -72, Math.min(side * 55, side * 69.8), Math.max(side * 55, side * 69.8), 0, 18.4, false, false) // up into the roof; its back shows in the open corner
      for (const z of [4.2, 8.6, 13])
        for (const y of [57.5, 66.5]) face(win, [[-76.07, side * y - 1.4, z], [-76.07, side * y + 1.4, z], [-76.07, side * y + 1.4, z + 2.2], [-76.07, side * y - 1.4, z + 2.2]], [-1, 0, 0])
    }
    // the curved glass bay
    const N = detail ? 24 : 12
    const arc = (k: number, grow: number, z: number): V3 => {
      const a = -Math.PI / 2 + (Math.PI * k) / N
      // its ends run 0.1 m into the glass front, whose plane is x = -74.8
      return [-74.7 - (6.5 + grow) * Math.cos(a), (24 + grow) * Math.sin(a), z]
    }
    const drum = (p: Part, grow: number, z0: number, z1: number) => {
      for (let k = 0; k < N; k++) {
        const a = arc(k, grow, z0), b = arc(k + 1, grow, z0)
        // the ellipse's outward direction at the segment's middle
        face(p, [a, b, arc(k + 1, grow, z1), arc(k, grow, z1)], [(a[0] + b[0]) / 2 + 74.7, ((a[1] + b[1]) / 2) * 0.067, 0])
      }
    }
    const lid = (p: Part, grow: number, z: number, n: V3) => face(p, Array.from({ length: N + 1 }, (_, k) => arc(k, grow, z)), n)
    drum(win, 0, 3.2, 14.6)
    drum(white, 0, 0, 3.2)
    for (const [z0, z1] of [[6.9, 7.9], [11.2, 11.9], [14.6, 15.6]]) {
      drum(white, 0.35, z0, z1)
      lid(white, 0.35, z1, UP)
      lid(white, 0.35, z0, DOWN)
    }
    for (let k = 2; k < N; k += 2) post(white, arc(k, 0.1, 3), arc(k, 0.1, 14.8), 0.25, [-1, 0, 0])
    // the central tower with the crest, and its cabin on the roof
    box(white, -82, -74.5, -4.6, 4.6, 0, 20.4)
    box(white, -74.5, -64.5, -3.5, 3.5, 20, 23.9)
    // its one window, and below it the pale glazing the crest hangs on, with
    // the dark strip of the stair behind
    const pane = (p: Part, y0: number, y1: number, z0: number, z1: number, d = 0.06) =>
      face(p, [[-82 - d, y0, z0], [-82 - d, y1, z0], [-82 - d, y1, z1], [-82 - d, y0, z1]], [-1, 0, 0])
    pane(win, -1.4, 1.4, 16.4, 18)
    pane(solar, -1.4, 1.4, 6.9, 15.2)
    for (const k of [-1, 1]) for (const [z0, z1] of [[6.9, 10.9], [11.3, 15.2]]) pane(win, k * 1.7, k * 4.3, z0, z1)
    // the glazing's outer edge, seen from beside the tower
    for (const k of [-1, 1]) face(win, [[-82, k * 4.3, 6.9], [-82.06, k * 4.3, 6.9], [-82.06, k * 4.3, 15.2], [-82, k * 4.3, 15.2]], [0, k, 0])
    crest({ white, blue, red }, -82, 10.9, 3.1, detail)
    // entrance doors
    pane(win, -1.6, 1.6, 3.7, 6.2)
    // tall external stair towers in front of the end blocks, low ones beside the bay
    for (const side of [-1, 1]) {
      const yc = side * 61
      box(solar, -77.4, -76.4, yc - 0.6, yc + 0.6, 0, 17.8)
      const levels = [4.2, 7.4, 10.7, 14, 17.4]
      levels.forEach((z, k) => {
        box(white, -80.6, -76, yc - 4, yc + 4, z - 0.35, z, true)
        box(solar, -80.65, -80.4, yc - 4, yc + 4, z, z + 1, true)
        if (k + 1 < levels.length) {
          const a = side * (k % 2 ? 3 : -3)
          bar(solar, [-79.2, yc + a, z - 0.2], [-79.2, yc - a, levels[k + 1] - 0.2], 1.8, 0.45, UP, false)
        }
      })
      const y = side * 37
      bar(white, [-79, y + side * 8, 3.4], [-79, y, 7.4], 3, 0.6, UP, true)
      box(white, -80.5, -75.4, y - 2, y + 2, 7, 7.5, true)
    }
  }

  // ------------------------------------------------------------ stairs and huts
  {
    /** A flight from the deck down to the ground, with solid sides. */
    const flight = (A: V3, B: V3, w: number) => {
      const t = nrm3(vsub(B, A)), side = nrm3(crs(t, UP))
      // cut upright at both ends: closed at the foot, the top ends hidden in the deck and against its balustrade
      const beam = (p: Part, P: V3, Q: V3, wide: number, high: number) => {
        const tall = high / Math.hypot(t[0], t[1]), n = nrm3([t[0], t[1], 0])
        const ring = (c: V3) => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => vadd(c, vadd(vmul(side, (a * wide) / 2), [0, 0, (b * tall) / 2])))
        const a = ring(P), b = ring(Q), out = [DOWN, side, UP, vmul(side, -1)]
        for (let k = 0; k < 4; k++) face(p, [a[k], a[(k + 1) % 4], b[(k + 1) % 4], b[k]], out[k])
        face(p, b, n)
      }
      beam(white, vadd(A, [0, 0, -0.06]), B, w, 0.55)
      for (const s of [-1, 1]) {
        const off = vadd(vmul(side, (s * w) / 2), [0, 0, 0.7])
        beam(solar, vadd(A, off), vadd(vadd(B, off), vmul(nrm3([t[0], t[1], 0]), 0.08)), 0.35, 0.9) // 8 cm past the flight's own end
      }
      const m = vlerp(A, B, 0.5)
      post(white, [m[0], m[1], 0], [m[0], m[1], m[2] - 0.2], 0.8, t)
      if (detail)
        for (let k = 1; k < 12; k++) {
          const p = vlerp(A, B, k / 12)
          bar(solar, vadd(p, vadd(vmul(side, -w / 2), [0, 0, 0.35])), vadd(p, vadd(vmul(side, w / 2), [0, 0, 0.35])), 0.25, 0.15, UP, false)
        }
    }
    for (const x of [-23.5, 24.5]) {
      flight([x, 93.24, 8], [x, 114, 0.4], 4.6)
      flight([x, -93.24, 8], [x, -103, 4.2], 4.4)
    }
    for (const y of [-56, -24, 24, 56]) flight([75.04, y, 8], [84, y, 4.1], 4.6)
    for (const [x, y] of [[78.2, 82.4], [-76.4, -79.1], [78.2, -78.1], [-74.4, 83.5]]) {
      box(white, x - 2.5, x + 2.5, y - 2.5, y + 2.5, 0, 6.2, false, false)
      box(solar, x - 2.65, x + 2.65, y - 2.65, y + 2.65, 6.2, 6.55, true)
    }
  }

  // ------------------------------------------------------------ floodlight masts
  {
    const ZF = 2.6, ZH = 58.2
    const masts: { foot: [number, number]; head: [number, number] }[] = [
      { foot: [-83, 91], head: [-56.5, 68] },
      { foot: [86, 89.5], head: [59.5, 66.5] },
      { foot: [-83.5, -87], head: [-57, -64] },
      { foot: [91, -85.5], head: [64.5, -66] },
    ]
    for (const { foot, head } of masts) {
      const F: V3 = [foot[0], foot[1], ZF], H: V3 = [head[0], head[1], ZH]
      const u = nrm3([H[0] - F[0], H[1] - F[1], 0]) // toward the pitch
      const v: V3 = [-u[1], u[0], 0]
      const axis = nrm3(vsub(H, F))
      const n = nrm3(crs(axis, v)) // across the mast, in its leaning plane
      const point = (f: number) => vlerp(F, H, f)
      const fJ = 0.18
      const width = (f: number) => (f < fJ ? 1 + (2.6 * f) / fJ : 3.6 - (1.4 * (f - fJ)) / (1 - fJ))
      const corner = (f: number, k: number): V3 => {
        const [a, b] = [[1, 1], [-1, 1], [-1, -1], [1, -1]][k % 4]
        const w = width(f) / 2
        return vadd(point(f), vadd(vmul(v, a * w), vmul(n, b * w)))
      }
      // four chords, braced in a zigzag on every side
      const chord = detail ? 0.42 : 1.05
      for (let k = 0; k < 4; k++)
        for (const [f0, f1] of [[0, fJ], [fJ, 1]]) {
          if (detail) bar(blue, corner(f0, k), corner(f1, k), chord, chord, v, true)
          else rod(blue, corner(f0, k), corner(f1, k), chord * 0.62, 4, v, undefined, 3)
        }
      const panels = detail ? 30 : 8
      const stations = [0, fJ / 2, ...Array.from({ length: panels - 1 }, (_, k) => fJ + ((1 - fJ) * k) / (panels - 2))]
      for (let j = 0; j + 1 < stations.length; j++)
        for (let k = 0; k < 4; k++) {
          const [a, b] = (j + k) % 2 ? [k, k + 1] : [k + 1, k]
          const out = [n, vmul(v, -1), vmul(n, -1), v][k]
          // three-sided bars, so the bracing shows from inside and behind too
          rod(blue, corner(stations[j], a), corner(stations[j + 1], b), detail ? 0.15 : 0.36, 3, out, undefined, j ? (j + 2 < stations.length ? 0 : 2) : 1)
          if (detail) rod(blue, corner(stations[j], k), corner(stations[j], k + 1), 0.12, 3, axis, undefined, j ? 0 : 3)
        }
      // the foot: two splayed legs from the joint, and the two V arms
      const J = point(fJ)
      const plan = (du: number, dv: number, z: number): V3 => [J[0] + u[0] * du + v[0] * dv, J[1] + u[1] * du + v[1] * dv, z]
      const limb = detail ? 0.75 : 1
      const strut = (A: V3, B: V3, w: number, up: V3, w1 = w) => (detail ? bar(blue, A, B, w, w, up, true) : rod(blue, A, B, w * 0.62, 4, up, w1 * 0.62, 3))
      for (const s of [-1, 1]) {
        strut(J, plan(4, s * 6.6, ZF), limb, v)
        const tip = plan(-8.5, s * 10.3, 23)
        strut(J, tip, limb, UP, 0.2)
        const stay = detail ? 0.1 : 0.19
        rod(blue, point(0.76), tip, stay, 3, UP, undefined, 2)
        rod(blue, tip, plan(-11, s * 10.6, ZF), stay, 3, v, undefined, 3)
      }
      // the head: six lamp platforms stepped up the end of the mast
      for (let k = 0; k < 6; k++) {
        const c = point(0.805 + 0.039 * k)
        const Q = (du: number, dv: number, dz: number): V3 => [c[0] + u[0] * du + v[0] * dv, c[1] + u[1] * du + v[1] * dv, c[2] + dz]
        const slab = (p: Part, u0: number, u1: number, half: number, z0: number, z1: number, under = true) => {
          const ring = (z: number) => [Q(u0, -half, z), Q(u1, -half, z), Q(u1, half, z), Q(u0, half, z)]
          const a = ring(z0), b = ring(z1)
          const hints: V3[] = [vmul(v, -1), u, v, vmul(u, -1)]
          // (the low model's lamps cover the platform's whole front)
          for (let e = 0; e < 4; e++) if (detail || !under || e !== 1) face(p, [a[e], a[(e + 1) % 4], b[(e + 1) % 4], b[e]], hints[e])
          if (under) face(p, a, DOWN)
          face(p, b, UP)
        }
        // a little wider in the low model, so the heads read at phone size
        const half = detail ? 3.2 : 3.7
        slab(blue, -1, 1.7, half, -0.65, -0.15)
        slab(blue, -1, -0.55, half, -0.15, 0.9, false)
        const LOW = detail ? -0.6 : -0.65, FACE = detail ? 1.85 : 1.75
        const lampFace = (v0: number, v1: number) => face(lamp, [Q(FACE, v0, LOW), Q(FACE, v1, LOW), Q(FACE, v1, 0.65), Q(FACE, v0, 0.65)], u)
        if (detail) {
          for (let l = 0; l < 5; l++) lampFace(-3.05 + l * 1.25, -3.05 + l * 1.25 + 1.05)
          // the dark housing seen between the lamps
          face(solar, [Q(1.77, -3.05, -0.6), Q(1.77, 3.05, -0.6), Q(1.77, 3.05, 0.65), Q(1.77, -3.05, 0.65)], u)
          // and its top, bottom and ends, from the back to the lamps
          for (const [z, n] of [[0.65, UP], [-0.6, DOWN]] as [number, V3][]) face(solar, [Q(1.7, -3.05, z), Q(FACE, -3.05, z), Q(FACE, 3.05, z), Q(1.7, 3.05, z)], n)
          for (const k of [-1, 1]) face(solar, [Q(1.7, k * 3.05, -0.6), Q(FACE, k * 3.05, -0.6), Q(FACE, k * 3.05, 0.65), Q(1.7, k * 3.05, 0.65)], vmul(v, k))
        }
        else lampFace(-3.7, 3.7)
        // the tops of the lamp housings, so the heads glow from every side
        face(lamp, [Q(0.7, -half + 0.2, -0.08), Q(1.72, -half + 0.2, -0.08), Q(1.72, half - 0.2, -0.08), Q(0.7, half - 0.2, -0.08)], UP)
        // the lamp housings' backs, dark against the sky
        const hb = detail ? 3.05 : half
        face(solar, [Q(1.7, -hb, -0.6), Q(1.7, hb, -0.6), Q(1.7, hb, 0.65), Q(1.7, -hb, 0.65)], vmul(u, -1))
      }
    }
  }

  // At night the blue masts stand bright in their own lamps' light, most
  // near the heads (the 2023 and 2025 night photos), and lamps under the
  // stands light their sloping undersides on the open sides.
  const isMast = (p: V3) => p[2] > 19 || (Math.abs(p[0]) > 70 && Math.abs(p[1]) > 74)
  const glow = (p: V3) => (isMast(p) ? Math.min(0.95, 0.4 + p[2] / 100) : 0)
  const under = (p: V3, n: V3) => (n[2] < -0.3 && p[2] > 7 && p[2] < 16.2 ? 0.4 : 0)
  return [
    { part: white, material: finish('ost-white', 0xe3e4e0) },
    { part: solar, material: { ...finish('ost-solar', 0x576173), floodlight: under } },
    { part: win, material: { ...PALETTE.window, color: 0x5f7a88 } },
    { part: blue, material: { ...finish('ost-blue', 0x3d76bc), floodlight: glow } },
    { part: red, material: finish('ost-red', 0xd0453c) },
    { part: grass, material: finish('grass', 0x86a861) },
  ]
}

if (import.meta.main)
  await writeLods('Ostseestadion', { bearing: BEARING, elevation: 0, height: 59 }, [
    { file: 'rostock-ostseestadion.glb', parts: closed(build(false), 250 * 1024), maxTris: 6500, maxBytes: 250 * 1024 },
    { file: 'rostock-ostseestadion.detail.glb', parts: closed(build(true), 1_500_000), maxTris: 40_000, maxBytes: 1_500_000 },
  ])
