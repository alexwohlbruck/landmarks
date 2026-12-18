/**
 * Ostseestadion, Rostock: original procedural geometry, CC0-1.0, no
 * textures.  bun generators/rostock-ostseestadion.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/rostock-ostseestadion.glb, the low model (<= 6,500 triangles);
 * - models/rostock-ostseestadion.detail.glb, drawn from zoom 16
 *   (<= 40,000): finer lattice masts with their stay cables, stepped seat
 *   rows, finer glazing and stairs.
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
 * blue banner on the north front.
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
 *    - Lauchi, "Flug 073.jpg", CC BY 2.5: from the air.
 *    - André Krüger, "Anzeigetafel im Ostseestadion.jpg", CC BY-SA 4.0: the
 *      crest, traced.
 *    https://commons.wikimedia.org/wiki/Category:Ostseestadion
 *  - LOOK-ONLY: KruegA, "Nordtribüne des Ostseestadions.JPG" and
 *    "Ostseestadion am 14.08.17.jpg" ("copyrighted free use"): the inside.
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
 *  - Stands are plain rakes under the roof; roof trusses, boards and the
 *    video wall are left out. The banner's lettering is left
 *    out: it is a plain blue panel.
 *  - The crest is traced in ./rostock-ostseestadion-crest.ts, drawn a little
 *    large (8.2 m across; about 5 m in the photos) so it reads; its lettering
 *    is in the detail model only (the sign exception of STYLE.md, asked for).
 *  - Night: the glazing is `window`, and so are the lamp faces (dark by day
 *    as in the photos; the sixth material is the crest's red, so they have
 *    none of their own); the masts and the stands' undersides carry
 *    floodlight. The crest is left unlit: no photo shows it at night.
 *  - Elevation 0: the model's y = 0 is the pitch and the north forecourt,
 *    the lowest ground; the other sides sink 3-4 m into the terrain.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { bar, writeLods } from './milan-san-siro'
import { crest } from './rostock-ostseestadion-crest'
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

/** An axis-aligned box, without its bottom. */
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, bottom = false) {
  const q = (z: number): V3[] => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]
  const a = q(z0), b = q(z1)
  const n: V3[] = [[0, -1, 0], [1, 0, 0], [0, 1, 0], [-1, 0, 0]]
  for (let k = 0; k < 4; k++) face(p, [a[k], a[(k + 1) % 4], b[(k + 1) % 4], b[k]], n[k])
  face(p, b, UP)
  if (bottom) face(p, a, DOWN)
}

function build(detail: boolean) {
  const white = new Part(), grey = new Part(), solar = new Part(), win = new Part(), blue = new Part(), red = new Part()
  // the lamp faces share the window glass: dark by day, glowing at night
  const lamp = win

  /** A flat pale line lying on a roof. */
  const line = (A: V3, B: V3, w = 0.7) => {
    const side = vmul(nrm3(crs(vsub(B, A), UP)), w / 2), up: V3 = [0, 0, 0.24]
    face(white, [vadd(vsub(A, side), up), vadd(vsub(B, side), up), vadd(vadd(B, side), up), vadd(vadd(A, side), up)], UP)
  }

  // ------------------------------------------------------------ the roof
  {
    const o = roofRing(0), r = roofRing(RIDGE_T), n = roofRing(1)
    for (let i = 0; i < 8; i++) {
      const out = outward(i)
      face(grey, [at(o, i, EAVE), at(o, i + 1, EAVE), at(r, i + 1, RIDGE), at(r, i, RIDGE)], UP)
      face(grey, [at(r, i, RIDGE), at(r, i + 1, RIDGE), at(n, i + 1, INNER), at(n, i, INNER)], UP)
      // fascia, soffit, and the pale board along the opening
      face(solar, [at(o, i, EAVE - 1), at(o, i + 1, EAVE - 1), at(o, i + 1, EAVE), at(o, i, EAVE)], out)
      face(solar, [at(o, i, EAVE - 1), at(o, i + 1, EAVE - 1), at(n, i + 1, INNER - 1.7), at(n, i, INNER - 1.7)], DOWN)
      face(white, [at(n, i, INNER - 1.7), at(n, i + 1, INNER - 1.7), at(n, i + 1, INNER), at(n, i, INNER)], vmul(out, -1))
      // the ridge line and the hips
      line(at(r, i, RIDGE), at(r, i + 1, RIDGE))
      line(at(o, i, EAVE), at(r, i, RIDGE))
      line(at(r, i, RIDGE), at(n, i, INNER))
    }
    // Solar fields lie just above a facet. s runs along the edge, t across.
    const field = (i: number, s0: number, s1: number, t0: number, t1: number) => {
      const q = (s: number, t: number): V3 => {
        const g = roofRing(t)
        return vlerp(at(g, i, roofZ(t) + 0.18), at(g, i + 1, roofZ(t) + 0.18), s)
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

  // ------------------------------------------------------------ the stands
  {
    const low = oct(42, 61, 36, 55), high = oct(72.4, 90.6, 50.4, 68.4)
    const Z0 = 1.2, Z1 = 17.2
    for (let i = 0; i < 8; i++) {
      const inward = vmul(outward(i), -1)
      face(white, [at(low, i, 0), at(low, i + 1, 0), at(low, i + 1, Z0), at(low, i, Z0)], inward)
      const q = (s: number, t: number, lift = 0): V3 => {
        const a = vlerp(at(low, i, Z0), at(low, i + 1, Z0), s), b = vlerp(at(high, i, Z1), at(high, i + 1, Z1), s)
        return vadd(vlerp(a, b, t), [0, 0, lift])
      }
      const hint: V3 = [inward[0] * 0.45, inward[1] * 0.45, 0.9]
      const rows = detail ? 14 : 1
      for (let k = 0; k < rows; k++) {
        const t0 = k / rows, t1 = (k + 1) / rows
        if (!detail) face(blue, [q(0, t0), q(1, t0), q(1, t1), q(0, t1)], hint)
        else {
          // a step: riser, then tread
          const z0 = q(0, t0)[2], z1 = q(0, t1)[2]
          const flat = (s: number, t: number, z: number): V3 => { const p = q(s, t); return [p[0], p[1], z] }
          face(blue, [flat(0, t0, z0), flat(1, t0, z0), flat(1, t0, z1), flat(0, t0, z1)], inward)
          face(blue, [flat(0, t0, z1), flat(1, t0, z1), flat(1, t1, z1), flat(0, t1, z1)], UP)
        }
      }
      // aisles
      const n = Math.max(1, Math.round(edgeLength(i) / 22))
      for (let a = 1; a <= n; a++) {
        const s = a / (n + 1), w = 0.8 / edgeLength(i)
        face(grey, [q(s - w, 0, 0.7), q(s + w, 0, 0.7), q(s + w, 1, 0.7), q(s - w, 1, 0.7)], hint)
      }
      // the back wall under the roof
      face(solar, [at(high, i, Z1), at(high, i + 1, Z1), at(high, i + 1, 18.6), at(high, i, 18.6)], inward)
    }
  }

  // ------------------------------------------------------------ the facades
  const strip = (p: Part, i: number, s0: number, s1: number, d: number, z0: number, z1: number) =>
    face(p, [P(i, s0, d, z0), P(i, s1, d, z0), P(i, s1, d, z1), P(i, s0, d, z1)], outward(i))
  const ledge = (p: Part, i: number, d0: number, d1: number, z: number, n: V3) =>
    face(p, [P(i, 0, d0, z), P(i, 1, d0, z), P(i, 1, d1, z), P(i, 0, d1, z)], n)
  /** A square column against a front: its face and two sides. */
  const column = (i: number, s: number, d: number, z0: number, z1: number, w: number, p = white) => {
    const c = P(i, s, d, 0), o = outward(i), t: V3 = [-o[1], o[0], 0]
    const q = (a: number, b: number, z: number): V3 => [c[0] + (t[0] * a + o[0] * b) * (w / 2), c[1] + (t[1] * a + o[1] * b) * (w / 2), z]
    face(p, [q(-1, 1, z0), q(1, 1, z0), q(1, 1, z1), q(-1, 1, z1)], o)
    for (const a of [-1, 1]) face(p, [q(a, -1, z0), q(a, 1, z0), q(a, 1, z1), q(a, -1, z1)], vmul(t, a))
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
    ledge(grey, i, 0.1, D, 8.3, UP)
    ledge(grey, i, 0.1, D, 7.1, DOWN)
    strip(balustrade, i, 0, 1, 0.35, 8.3, 9.4)
    // its back, seen from the deck
    face(balustrade, [P(i, 1, 0.37, 8.3), P(i, 0, 0.37, 8.3), P(i, 0, 0.37, 9.4), P(i, 1, 0.37, 9.4)], vmul(outward(i), -1))
    ledge(balustrade, i, 0.35, 0.37, 9.4, UP)
  }

  // open edges: the south, the east and the four corners
  for (const i of [1, 3, 4, 5, 6, 7]) {
    const bays = Math.max(3, Math.round(edgeLength(i) / 9))
    strip(solar, i, 0, 1, D, 0, 7.1)
    for (let b = 0; b < bays; b++) {
      const s0 = (b + 0.14) / bays, s1 = (b + 0.86) / bays
      strip(win, i, s0, s1, D - 0.05, 3.9, 6.2)
    }
    deck(i)
    // the underside of the stand, with its raking beams
    const hint = vadd(outward(i), [0, 0, -1.2])
    face(grey, [P(i, 0, D, 8.3), P(i, 1, D, 8.3), P(i, 1, 0.7, 15.9), P(i, 0, 0.7, 15.9)], hint)
    ledge(white, i, 0.1, 0.7, 15.9, DOWN)
    // the edge's top and front, where it stands proud of the window ribbon's sill
    ledge(white, i, 0.1, 0.6, 16.05, UP)
    strip(white, i, 0, 1, 0.1, 15.9, 16.05)
    ribbon(i, bays)
    for (let b = 0; b <= bays; b++) {
      const s = b / bays
      column(i, s, 0.15, 0, 18.5, 0.7)
      // a raking beam, as a pale stripe on the underside
      const w = 0.35 / edgeLength(i)
      face(white, [P(i, s - w, D - 0.12, 8.1), P(i, s + w, D - 0.12, 8.1), P(i, s + w, 0.62, 15.7), P(i, s - w, 0.62, 15.7)], hint)
    }
    // cross bracing in every fourth bay
    for (let b = 1; b < bays; b += 4) {
      const s0 = b / bays, s1 = (b + 1) / bays
      for (const [a, c] of [[s0, s1], [s1, s0]]) {
        if (detail) bar(white, P(i, a, 0.2, 9.4), P(i, c, 0.2, 15.9), 0.3, 0.3, outward(i), false)
        else face(white, [P(i, a, 0.2, 9.25), P(i, c, 0.2, 15.75), P(i, c, 0.2, 16.05), P(i, a, 0.2, 9.55)], outward(i))
      }
    }
  }
  // close the open cross-section where the north and west fronts meet a corner
  for (const [i, s, d] of [[1, 0, 1.6], [7, 1, 1.6], [1, 1, 0.6], [3, 0, 0.6]] as [number, number, number][]) {
    const pts: V3[] = [P(i, s, D, 7.1), P(i, s, d, 7.1), P(i, s, d, 15.9), P(i, s, D, 8.3)]
    const t = nrm3(vsub(P(i, 1, 0, 0), P(i, 0, 0, 0)))
    // both sides, 2 cm apart so the two faces never lie in one plane
    for (const k of [-1, 1]) { const nn = vmul(t, k); face(white, pts.map((q) => vadd(q, vmul(nn, 0.01))), nn) }
  }
  // and below the deck, between the north and west fronts' ground storeys and the corners' recessed ones
  for (const [i, s, d] of [[1, 0, 4.5], [7, 1, 4.5], [1, 1, 0.6], [3, 0, 0.6]] as [number, number, number][]) {
    const pts: V3[] = [P(i, s, D, 0), P(i, s, d, 0), P(i, s, d, 7.1), P(i, s, D, 7.1)]
    const t = nrm3(vsub(P(i, 1, 0, 0), P(i, 0, 0, 0)))
    // both sides, 2 cm apart so the two faces never lie in one plane
    for (const k of [-1, 1]) { const nn = vmul(t, k); face(solar, pts.map((q) => vadd(q, vmul(nn, 0.01))), nn) }
  }

  // ------------------------------------------------------------ north front
  {
    const i = 0, bays = 12, L = edgeLength(i)
    strip(solar, i, 0, 1, 4.5, 0, 7.1)
    for (let b = 0; b < bays; b++) {
      const s0 = (b + 0.12) / bays, s1 = (b + 0.88) / bays
      strip(win, i, s0, s1, 4.45, b % 3 === 1 ? 0.1 : 1, 3.2) // doors and windows
      strip(win, i, s0, s1, 4.45, 4.2, 6.4)
    }
    deck(i, grey)
    // the upper front: dark grey with two storeys of glazing
    strip(solar, i, 0, 1, 1.6, 8.3, 15.9)
    ledge(white, i, 0.7, 1.6, 15.9, DOWN)
    for (let b = 0; b < bays; b++) {
      const s0 = (b + 0.1) / bays, s1 = (b + 0.9) / bays
      strip(win, i, s0, s1, 1.55, 9.8, 12.2)
      strip(win, i, s0, s1, 1.55, 12.9, 15.3)
    }
    ribbon(i, bays)
    for (let b = 0; b <= bays; b++) column(i, b / bays, 0.15, 0, 18.5, 0.55, grey)
    /** A panel standing before the columns, between two x coordinates. */
    const sign = (p: Part, x0: number, x1: number, z0: number, z1: number) => strip(p, i, 0.5 + x0 / L, 0.5 + x1 / L, -0.25, z0, z1)
    // the big blue banner across the middle, pale boards beside it
    sign(blue, -26, 26, 9.4, 15.4)
    for (const k of [-1, 1]) {
      sign(white, k * 33 - 3.8, k * 33 + 3.8, 9.4, 12.6)
      sign(white, k * 43 - 4, k * 43 + 4, 11.2, 15.2)
    }
  }

  // ------------------------------------------------------------ main (west) stand
  {
    const i = 2, L = edgeLength(i) // from y = +70.3 down to -70.3
    const s = (y: number) => (70.3 - y) / L
    // the glass front
    strip(win, i, 0, 1, 0.6, 6.9, 18.4)
    strip(white, i, 0, 1, 0.6, 0, 6.9)
    for (let y = -52; y <= 52; y += 8) strip(win, i, s(y + 2.8), s(y - 2.8), 0.55, 3.9, 6)
    for (const [z0, z1] of [[11.3, 11.9], [15.3, 16.1]]) strip(white, i, 0, 1, 0.45, z0, z1)
    const step = detail ? 4 : 8
    for (let y = -56; y <= 56; y += step) column(i, s(y), 0.45, 6.9, 18.4, y % 8 === 0 ? 0.5 : 0.25)
    // white end blocks with their windows
    for (const side of [-1, 1]) {
      box(white, -76, -72, Math.min(side * 55, side * 69.8), Math.max(side * 55, side * 69.8), 0, 18.4)
      for (const z of [4.2, 8.6, 13])
        for (const y of [57.5, 66.5]) face(win, [[-76.05, side * y - 1.4, z], [-76.05, side * y + 1.4, z], [-76.05, side * y + 1.4, z + 2.2], [-76.05, side * y - 1.4, z + 2.2]], [-1, 0, 0])
    }
    // the curved glass bay
    const N = detail ? 24 : 12
    const arc = (k: number, grow: number, z: number): V3 => {
      const a = -Math.PI / 2 + (Math.PI * k) / N
      return [-75 - (6.2 + grow) * Math.cos(a), (24 + grow) * Math.sin(a), z]
    }
    const drum = (p: Part, grow: number, z0: number, z1: number) => {
      for (let k = 0; k < N; k++) {
        const a = arc(k, grow, z0), b = arc(k + 1, grow, z0)
        // the ellipse's outward direction at the segment's middle
        face(p, [a, b, arc(k + 1, grow, z1), arc(k, grow, z1)], [(a[0] + b[0]) / 2 + 75, ((a[1] + b[1]) / 2) * 0.067, 0])
      }
    }
    const lid = (p: Part, grow: number, z: number, n: V3) => face(p, Array.from({ length: N + 1 }, (_, k) => arc(k, grow, z)), n)
    drum(win, 0, 3.2, 14.6)
    drum(grey, 0, 0, 3.2)
    for (const [z0, z1] of [[6.9, 7.9], [11.2, 11.9], [14.6, 15.6]]) {
      drum(white, 0.35, z0, z1)
      lid(white, 0.35, z1, UP)
      lid(white, 0.35, z0, DOWN)
    }
    lid(grey, 0, 15.65, UP)
    for (let k = 2; k < N; k += 2) bar(white, arc(k, 0.1, 3), arc(k, 0.1, 14.8), 0.25, 0.25, [-1, 0, 0], false)
    // the central tower with the crest, and its cabin on the roof
    box(white, -82, -74.5, -4.6, 4.6, 0, 20.4)
    box(white, -74.5, -64.5, -3.5, 3.5, 20, 23.9)
    for (const y of [-2.8, 0, 2.8]) face(win, [[-82.05, y - 1.1, 16.6], [-82.05, y + 1.1, 16.6], [-82.05, y + 1.1, 18.4], [-82.05, y - 1.1, 18.4]], [-1, 0, 0])
    crest({ white, blue, red }, -82, 11.2, 4.1, detail)
    // entrance doors
    face(win, [[-82.05, -3.2, 3.7], [-82.05, 3.2, 3.7], [-82.05, 3.2, 6.5], [-82.05, -3.2, 6.5]], [-1, 0, 0])
    // tall external stair towers in front of the end blocks, low ones beside the bay
    for (const side of [-1, 1]) {
      const yc = side * 61
      box(grey, -77.4, -76.4, yc - 0.6, yc + 0.6, 0, 17.8)
      const levels = [4.2, 7.4, 10.7, 14, 17.4]
      levels.forEach((z, k) => {
        box(grey, -80.6, -76, yc - 4, yc + 4, z - 0.35, z, true)
        box(solar, -80.65, -80.4, yc - 4, yc + 4, z, z + 1, true)
        if (k + 1 < levels.length) {
          const a = side * (k % 2 ? 3 : -3)
          bar(solar, [-79.2, yc + a, z - 0.2], [-79.2, yc - a, levels[k + 1] - 0.2], 1.8, 0.45, UP, false)
        }
      })
      const y = side * 37
      bar(grey, [-79, y + side * 8, 3], [-79, y, 7.4], 3, 0.6, UP, true)
      box(grey, -80.5, -75.4, y - 2, y + 2, 7, 7.5, true)
    }
  }

  // ------------------------------------------------------------ stairs and huts
  {
    /** A flight from the deck down to the ground, with solid sides. */
    const flight = (A: V3, B: V3, w: number) => {
      const t = nrm3(vsub(B, A)), side = nrm3(crs(t, UP))
      bar(grey, A, B, w, 0.55, UP, true)
      for (const s of [-1, 1]) bar(white, vadd(vadd(A, vmul(side, (s * w) / 2)), [0, 0, 0.7]), vadd(vadd(B, vmul(side, (s * w) / 2)), [0, 0, 0.7]), 0.35, 0.9, UP, true)
      const m = vlerp(A, B, 0.5)
      bar(grey, [m[0], m[1], 0], [m[0], m[1], m[2] - 0.2], 0.8, 0.8, t, false)
      if (detail)
        for (let k = 1; k < 12; k++) {
          const p = vlerp(A, B, k / 12)
          bar(white, vadd(p, vadd(vmul(side, -w / 2), [0, 0, 0.35])), vadd(p, vadd(vmul(side, w / 2), [0, 0, 0.35])), 0.25, 0.15, UP, false)
        }
    }
    for (const x of [-23.5, 24.5]) {
      flight([x, 93.6, 8], [x, 114, 0.4], 4.6)
      flight([x, -93.6, 8], [x, -103, 4.2], 4.4)
    }
    for (const y of [-56, -24, 24, 56]) flight([75.4, y, 8], [84, y, 3.6], 4.6)
    for (const [x, y] of [[78.2, 82.4], [-76.4, -79.1], [78.2, -78.1], [-74.4, 83.5]]) {
      box(white, x - 2.5, x + 2.5, y - 2.5, y + 2.5, 0, 6.2)
      box(solar, x - 2.65, x + 2.65, y - 2.65, y + 2.65, 6.2, 6.55)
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
      const chord = detail ? 0.42 : 1.05, web = detail ? 0.24 : 0.7
      for (let k = 0; k < 4; k++) {
        bar(blue, corner(0, k), corner(fJ, k), chord, chord, v, false)
        bar(blue, corner(fJ, k), corner(1, k), chord, chord, v, false)
      }
      const panels = detail ? 30 : 10
      const stations = [0, fJ / 2, ...Array.from({ length: panels - 1 }, (_, k) => fJ + ((1 - fJ) * k) / (panels - 2))]
      for (let j = 0; j + 1 < stations.length; j++)
        for (let k = 0; k < 4; k++) {
          const [a, b] = (j + k) % 2 ? [k, k + 1] : [k + 1, k]
          const out = [n, vmul(v, -1), vmul(n, -1), v][k]
          const A = corner(stations[j], a), B = corner(stations[j + 1], b)
          if (detail) {
            bar(blue, A, B, web, web, out, false)
            bar(blue, corner(stations[j], k), corner(stations[j], k + 1), web * 0.8, web * 0.8, axis, false)
          } else {
            // a flat brace on the side it faces
            const h = vmul(axis, web / 2)
            face(blue, [vsub(A, h), vsub(B, h), vadd(B, h), vadd(A, h)], out)
          }
        }
      // the foot: two splayed legs from the joint, and the two V arms
      const J = point(fJ)
      const plan = (du: number, dv: number, z: number): V3 => [J[0] + u[0] * du + v[0] * dv, J[1] + u[1] * du + v[1] * dv, z]
      const limb = detail ? 0.75 : 1
      for (const s of [-1, 1]) {
        bar(blue, J, plan(4, s * 6.6, ZF), limb, limb, v, detail)
        const tip = plan(-8.5, s * 10.3, 23)
        bar(blue, J, tip, limb, limb, UP, detail)
        const stay = detail ? 0.2 : 0.32
        bar(blue, point(0.76), tip, stay, stay, UP, false)
        bar(blue, tip, plan(-11, s * 10.6, ZF), stay, stay, v, false)
      }
      // the head: six lamp platforms stepped up the end of the mast
      for (let k = 0; k < 6; k++) {
        const c = point(0.805 + 0.039 * k)
        const Q = (du: number, dv: number, dz: number): V3 => [c[0] + u[0] * du + v[0] * dv, c[1] + u[1] * du + v[1] * dv, c[2] + dz]
        const slab = (p: Part, u0: number, u1: number, half: number, z0: number, z1: number) => {
          const ring = (z: number) => [Q(u0, -half, z), Q(u1, -half, z), Q(u1, half, z), Q(u0, half, z)]
          const a = ring(z0), b = ring(z1)
          const hints: V3[] = [vmul(v, -1), u, v, vmul(u, -1)]
          for (let e = 0; e < 4; e++) face(p, [a[e], a[(e + 1) % 4], b[(e + 1) % 4], b[e]], hints[e])
          face(p, a, DOWN)
          face(p, b, UP)
        }
        // a little wider in the low model, so the heads read at phone size
        const half = detail ? 3.2 : 3.7
        slab(blue, -1, 1.7, half, -0.65, -0.15)
        slab(blue, -1, -0.55, half, -0.15, 0.9)
        const lampFace = (v0: number, v1: number) => face(lamp, [Q(1.75, v0, -0.6), Q(1.75, v1, -0.6), Q(1.75, v1, 0.65), Q(1.75, v0, 0.65)], u)
        if (detail) {
          for (let l = 0; l < 5; l++) lampFace(-3.05 + l * 1.25, -3.05 + l * 1.25 + 1.05)
          // the dark housing seen between the lamps
          face(solar, [Q(1.72, -3.05, -0.6), Q(1.72, 3.05, -0.6), Q(1.72, 3.05, 0.65), Q(1.72, -3.05, 0.65)], u)
        }
        else lampFace(-3.55, 3.55)
        // the tops of the lamp housings, so the heads glow from every side
        face(lamp, [Q(0.7, -half + 0.2, -0.12), Q(1.72, -half + 0.2, -0.12), Q(1.72, half - 0.2, -0.12), Q(0.7, half - 0.2, -0.12)], UP)
        // the lamp housings' backs, dark against the sky
        const hb = detail ? 3.05 : 3.55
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
    { part: white, material: finish('ost-white', 0xe9e6de) },
    { part: grey, material: { ...PALETTE.roof, color: 0xadb2b5, floodlight: under } },
    { part: solar, material: finish('ost-solar', 0x576173) },
    { part: win, material: { ...PALETTE.window, color: 0x5f7a88 } },
    { part: blue, material: { ...finish('ost-blue', 0x3d76bc), floodlight: glow } },
    { part: red, material: finish('ost-red', 0xd0453c) },
  ]
}

if (import.meta.main)
  await writeLods('Ostseestadion', { bearing: BEARING, elevation: 0, height: 59 }, [
    { file: 'rostock-ostseestadion.glb', parts: build(false), maxTris: 6500, maxBytes: 250_000 },
    { file: 'rostock-ostseestadion.detail.glb', parts: build(true), maxTris: 40_000, maxBytes: 1_500_000 },
  ])
