/**
 * Marco-Polo-Tower, HafenCity, Hamburg (Am Strandkai 3, by Hübenerstraße):
 * the 17-storey white apartment tower by Behnisch Architekten, built
 * 2007-10, ringed by balcony slabs whose outline shifts from floor to floor:
 * original procedural geometry, CC0-1.0.
 * bun generators/hamburg-marco-polo-tower.ts
 * Writes models/hamburg-marco-polo-tower.glb (Low) and
 * models/hamburg-marco-polo-tower.detail.glb (High).
 *
 * Model frame: x east, y north, z up, metres; catalog bearing 0 (the plan
 * has no main axis). Origin = the area centroid of the OSM outline
 * way/1159267820, 9.9928300 E, 53.5395925 N. The Unilever-Haus next door is
 * a separate building and is not modelled.
 *
 * What makes it the Marco-Polo-Tower, and how each is drawn
 * 1. Sixteen white concrete balcony slabs running right round, each with its
 *    own outline that drifts a little from floor to floor, in three stacks:
 *    on floors 1-4 the north-east corner grows out into the big terrace on
 *    slab 4; on floors 5-12 the north-west corner grows into a horn that is
 *    longest on slab 12, beside a bump whose east end walks about 8 m west
 *    over the eight floors; floors 13-16 are cut back on the north-west and
 *    notched on the east. Drawn as one closed slab a floor.
 * 2. The parapet: 1.9 m of solid concrete round the corners and bulges,
 *    stepping down in an S to a low edge with a glass balustrade between
 *    them. Low model: the same step, without the glass.
 * 2b. The facade 1.6 m or more behind the edges: floor-to-ceiling glass
 *    (`window`, lit at night) between white opaque panels mostly lining up
 *    from floor to floor; on the north-west corner slab 13 stops either side
 *    of a glass front two storeys high.
 * 3. The glazed penthouse under a thick roof lid with a chamfered,
 *    sloping edge; flat roof with a plant housing (the oval in the DOP).
 * 4. The recessed, glazed ground floor (shops/lobby) under the first slab,
 *    on round columns (detail).
 * 5. Detail model: glass balustrades on the low stretches (translucent
 *    `glass`), floors sunk behind the parapets, per-bay glass and panels, the
 *    columns, rounder slab noses.
 *
 * Evidence
 * - OSM way/1159267820 (building=apartments, height 55, building:levels 17,
 *   architect Behnisch Architekten, wikidata Q28805437) and its six stacked
 *   parts 1165093984 (0-9 m), 330194560 (9-17), 1165093983 (17-29),
 *   330194556 (29-41), 330194570 (41-49), 59858352 (49-55): the footprint
 *   envelope (about 38 x 38 m) and the anchor.
 * - DOP: LGV Hamburg "DOP Zeitreihe belaubt" 2024 (and 2022 for the check
 *   below), https://geodienste.hamburg.de/wms_dop_zeitreihe_belaubt,
 *   Freie und Hansestadt Hamburg, LGV, dl-de/by-2-0. Used for the roof
 *   outline (the plan polygon R below), the roof colour and the oval plant
 *   housing. It is a true orthophoto: 2022 and 2024-26 all show the roof in
 *   one place, ~7 m S / 1 m E of where OSM has it (see Doubts).
 * - LoD2-DE Hamburg (LGV, dl-de/by-2-0): the API timed out on every try
 *   during this build; no LoD2 height was used.
 * - Published: 55 m, 17 storeys, 58 flats, widest floor the 12th, the top
 *   four floors a little smaller (de.wikipedia "Marco-Polo-Tower"; OSM).
 * - Photos (Wikimedia Commons, EVIDENCE), camera side in brackets:
 *   20230318 Marco-Polo-Tower 01/02, Flocci Nivis, CC BY 4.0 (N, across
 *     the Grasbrookhafen);
 *   Marco-Polo-Tower (Hamburg-HafenCity).ajb, Ajepbah, CC BY-SA 3.0 (NW,
 *     Am Strandkai; storey count and heights scaled from it);
 *   Marco-Polo-Tower.jpg, Thomas Wolf, CC BY 3.0 (NW across the water);
 *   Hamburg - Marco Polo Tower, Fred Romero, CC BY 2.0 (SE, from below);
 *   Marco-Polo-Tower & Unilever-Haus Hamburg-HafenCity, Gerhard kemme, CC0
 *     (S/SW from the Elbe);
 *   Wohnhochhäuser Fifty9 und Marco-Polo-Tower, Hamburg-9199, Raimond
 *     Spekking, CC BY-SA 4.0 (SSW);
 *   Unilever-Haus, Strandkai, Hamburg-9184, Raimond Spekking, CC BY-SA 4.0
 *     (SE);
 *   Hamburg - Marco Polo Tower (2), Fred Romero, CC BY 2.0 (NE, from below);
 *   Hamburg - Unilever Deutschland GmbH & Marco Polo Tower, Fred Romero,
 *     CC BY 2.0 (E, from below);
 *   Unilever House Marco Polo Tower Hamburg Germany, ChristianSchd, CC BY-SA
 *     3.0 (W, at dusk with some flats lit);
 *   Marco-Polo-Tower & Unilever-Haus 01, Huhu Uet, CC BY-SA 3.0 (SW);
 *   Marco Polo Tower.tif, PeithmannH, CC BY 3.0 (N).
 *
 * Numbers
 * - Top of roof 55.0 m: published (OSM height, de.wikipedia), taken above
 *   y = 0 (the lowest map ground under the footprint; the HafenCity plinth
 *   is in fact nearly level).
 * - Ground floor 5.0 m, then 3.0 m a storey for slabs 1-16 (slab 16 at
 *   50.0 m), penthouse glass to 53.2 m, lid 53.2-55.0 m, plant housing to
 *   56.1 m: estimated from the
 *   NW photo (ajb), where the ground storey is about 1.6 typical storeys and
 *   the 17 storeys fill the published 55 m.
 * - Plan polygon R: traced from the 2024 DOP roof (about 32 x 31 m),
 *   measured; nudged 0.5 m E and 1.5 m S to centre it in the OSM bands.
 * - Balconies: the plain orthophotos of 2012-2023 ("DOP Zeitreihe", belaubt
 *   and unbelaubt) look at the tower from different sides, so its slabs show
 *   one behind the other, each shifted in proportion to its height; the true
 *   orthophotos of 2022 and 2024-26 show the roof in its place. The roof's
 *   shift was measured in each year, the years were laid over each other at
 *   each slab's height, and the edges that then coincide were traced for
 *   slabs 1, 4, 5, 12, 13 and 16 (STACKS) and checked back on 2012 (north),
 *   2013 (west), 2018 (south-east) and 2023 (east): within about 1 m.
 *   Slabs between are interpolated. The south side of slabs 1-4 is mostly
 *   hidden in the orthophotos and the least certain.
 * - Where the parapet is solid: read from the photos from NW (ajb), W
 *   (ChristianSchd), SSW (Spekking 9199), E and NE (Romero), not measured.
 * - Solid parapet 1.9 m (0.9 m under the floor, 1.0 m over it), low edge
 *   1.0 m, glass up to the solid parapet's height: scaled from the NW photo
 *   against the 3.0 m storey. Length of the S-step 2.6 m, balcony depth at
 *   least 1.45 m: estimated from photos.
 *
 * Doubts
 * - Place: in the true orthophotos the tower stands about 7 m south and 1 m
 *   east of its OSM outline, which was drawn on a leaning image. The model
 *   keeps the OSM place, as the map's footprint and anchor do (SHIFT).
 * - The glass line follows the slabs at a steady depth; the real one has more
 *   corners. The thin rail on top of the solid parapets is left out.
 * - The roof lid sweeps down about a storey on the W/SW side (photos from
 *   N, NW and S), with windows in the slope; drawn as a lid overhanging the
 *   penthouse by 2.3 m that drops 2.4 m over compass 190-270 degrees,
 *   without the windows in the slope.
 * - Night: the dusk photo (ChristianSchd) shows single flats lit and no
 *   floodlighting, so only the `window` glass glows.
 * - The map's terrain falls about 3 m from SE to NW under the footprint; the
 *   building stands on the HafenCity flood plinth, so the low NW side may
 *   show a little more ground storey than reality.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

type P2 = [number, number]
const D = Math.PI / 180

// ===== Plan =================================================================
// Roof outline from the 2024 DOP, metres about its centroid, then nudged.
const R: P2[] = (
  [[-9.1, 15.3], [11.6, 11.1], [17.3, 3.6], [13.9, -4.2], [13.9, -5.9], [2.0, -15.6], [-11.6, -15.0], [-12.0, -3.8], [-14.6, 8.2]] as P2[]
).map(([x, y]) => [x + 0.5, y - 1.5])

/** Distance from the origin to polygon `poly` along direction `a` (radians, CCW from east). */
function rayPoly(poly: P2[], a: number): number {
  const dx = Math.cos(a), dy = Math.sin(a)
  let best = 0
  for (let i = 0; i < poly.length; i++) {
    const [x1, y1] = poly[i], [x2, y2] = poly[(i + 1) % poly.length]
    const ex = x2 - x1, ey = y2 - y1
    const den = dx * ey - dy * ex
    if (Math.abs(den) < 1e-9) continue
    const t = (x1 * ey - y1 * ex) / den, s = (x1 * dy - y1 * dx) / den
    if (t > 0 && s >= 0 && s <= 1) best = Math.max(best, t)
  }
  return best
}

/** R's radius at angle a, corners rounded by averaging over +-w. */
const SMOOTH = 6 * D
function rR(a: number): number {
  let s = 0
  const M = 9
  for (let i = 0; i < M; i++) s += rayPoly(R, a + SMOOTH * ((i / (M - 1)) * 2 - 1))
  return s / M
}

// ===== Storeys ==============================================================
const Z1 = 5.0, STOREY = 3.0, SLABS = 16
const zSlab = (k: number) => Z1 + STOREY * (k - 1) // floor of slab k (1..16)
/** Nose: underside below the floor; the solid parapet and the low edge (under glass) above it. */
const UNDER = 0.9, SOLID = 1.0, LOW_EDGE = 0.12
const PENT_TOP = 53.2, TOP = 55.0

// ===== Balcony slabs, one outline per floor ==================================
/**
 * Slab outlines traced in the orthophotos (see "Balconies" in the header),
 * metres in the true ortho's frame, counter-clockwise from the south-west
 * corner, at the first and last floor of each of the tower's three stacks.
 * The floors between drift evenly from one to the other, as the edges do in
 * the photos. `solid` lists the stretches with a solid parapet, in corner
 * numbers (2.5 = halfway from corner 2 to corner 3); the rest has a low
 * edge with a glass balustrade.
 */
type Stack = { from: number; to: number; a: P2[]; b: P2[]; solid: (k: number) => P2[] }
const STACKS: Stack[] = [
  { // floors 1-4: the wide north-east corner, ending in the big terrace on slab 4
    from: 1, to: 4,
    a: [[-12.8, -17], [-10, -20], [2, -21], [12.8, -12], [13.6, -10], [16, -9.8], [17.2, -8], [17.4, -2], [18.1, 5.2], [16.2, 7.2], [13.5, 7.5], [1, 7.4], [-4, 7.2], [-12.3, 7.6], [-14, 6.6], [-14.2, 2], [-12.8, -7]],
    b: [[-12.9, -19.5], [-10, -22.4], [2.4, -23.2], [13.6, -13], [14.4, -10.9], [17, -10.8], [18.1, -9], [18.2, -4], [19.9, 7], [18, 9.4], [14.5, 9], [1, 8.4], [-4, 8], [-12.5, 8.1], [-14.4, 7], [-14.5, 1], [-12.9, -8]],
    solid: () => [[2.3, 10.2], [11.6, 16.5]],
  },
  { // floors 5-12: the north-west corner grows into a horn, the bump on the north side walks west
    from: 5, to: 12,
    a: [[-13, -20], [-10.8, -22.8], [2.5, -23.6], [8.5, -19], [9, -17.6], [16, -12.3], [17.8, -10], [18.3, -5], [17.8, 3], [16.8, 4.6], [13, 5], [12.2, 7.8], [10.5, 8.6], [-6, 8.4], [-10.5, 7.2], [-13.2, 8.3], [-14.6, 7.3], [-14.6, -0.5], [-14.1, -2.5], [-13.3, -8], [-12.9, -11]],
    b: [[-11.8, -22.5], [-9.3, -25.2], [3, -25.6], [13.2, -17.8], [13.6, -16.3], [18, -13], [19.8, -10.5], [20.2, -5], [18.8, 5], [17.4, 6.6], [5.5, 7.6], [4, 11], [2.4, 11.5], [-6, 10.2], [-10, 8.3], [-14.6, 10.9], [-16.9, 9], [-16.6, -0.8], [-14.3, -4.7], [-13.4, -9.7], [-11.6, -12.5]],
    solid: (k) => [[2.9, 6.4], [9.4, 12.2], [14.3, k < 9 ? 19.9 : 16.9]],
  },
  { // floors 13-16: cut back on the north-west, a notch on the east
    from: 13, to: 16,
    a: [[-11.8, -22.7], [-9.5, -25.2], [3, -25.6], [16.9, -15], [15.5, -11.5], [20, -8], [20.4, -5], [16, 6], [14, 7.2], [-8.5, 7.6], [-12.2, 5.6], [-13.4, -0.5], [-13.8, -9.8], [-11.4, -12.3]],
    b: [[-11.2, -22.9], [-9.6, -25], [3, -25.7], [16.8, -15.8], [15.8, -11], [20.2, -8.6], [20.3, -6], [14.6, 6], [13, 7.1], [-8.5, 7.7], [-12, 5.5], [-13.1, -1], [-11.5, -9.8], [-11.3, -12]],
    solid: (k) => (k === SLABS ? [[2.6, 6.15], [6.7, 12.5]] : [[2.6, 6.15], [6.7, 8.3], [11.1, 12.5]]),
  },
]
/** From the true ortho's frame to the model's: the model keeps its place on the OSM outline. */
const SHIFT: P2 = [-1.1, 7.3]
/** Slab 13 stops either side of the north-west corner, where the glass runs two storeys high. */
const GAP_SLAB = 13, GAP: P2[] = [[-5.5, 7.5], [-6, 4.4], [-7.2, 2.9], [-9, 1.8], [-12.9, 1.4]]

/** A slab's corners and solid stretches; `cut` leaves slab 13 open at its glazed corner. */
function outline(k: number, cut: boolean): { ring: P2[]; solid: P2[] } {
  const s = STACKS.find((q) => k >= q.from && k <= q.to)!, t = (k - s.from) / (s.to - s.from)
  let ring = s.a.map((p, i): P2 => [p[0] + (s.b[i][0] - p[0]) * t + SHIFT[0], p[1] + (s.b[i][1] - p[1]) * t + SHIFT[1]])
  let solid = s.solid(k)
  if (cut && k === GAP_SLAB) {
    ring = [...ring.slice(0, 9), ...GAP.map(([x, y]): P2 => [x + SHIFT[0], y + SHIFT[1]]), ...ring.slice(11)]
    solid = [[2.6, 6.15], [6.7, 8.3], [14.1, 15.5]]
  }
  return { ring, solid }
}

/** A point on a slab's edge and how solid its parapet is (0 glass .. 1 solid). */
type Edge = { p: P2; s: number }
/** Rounds the corners, then keeps the points the model needs: `tol` off the true curve, at most `span` apart. */
function edge(k: number, detail: boolean): Edge[] {
  const { ring, solid } = outline(k, true), n = ring.length, arc = detail ? 6 : 4
  const fine: Array<{ p: P2; u: number }> = []
  const at = (i: number, j: number, d: number): P2 => {
    const a = ring[i], b = ring[j], l = Math.hypot(b[0] - a[0], b[1] - a[1])
    return [a[0] + ((b[0] - a[0]) * d) / l, a[1] + ((b[1] - a[1]) * d) / l]
  }
  const len = (i: number) => Math.hypot(ring[(i + 1) % n][0] - ring[i][0], ring[(i + 1) % n][1] - ring[i][1])
  for (let i = 0; i < n; i++) {
    const h = (i + n - 1) % n, j = (i + 1) % n, dp = Math.min(2.6, len(h) * 0.48), dn = Math.min(2.6, len(i) * 0.48)
    const a = at(i, h, dp), b = at(i, j, dn), c = ring[i]
    for (let q = 0; q <= arc; q++) { // a quadratic through the corner's two tangent points
      const t = q / arc, w = [(1 - t) ** 2, 2 * t * (1 - t), t * t]
      fine.push({ p: [a[0] * w[0] + c[0] * w[1] + b[0] * w[2], a[1] * w[0] + c[1] * w[1] + b[1] * w[2]], u: i + (t < 0.5 ? -(1 - 2 * t) * dp / len(h) : (2 * t - 1) * dn / len(i)) })
    }
    const m = Math.max(1, Math.ceil((len(i) - dn - Math.min(2.6, len(i) * 0.48)) / (detail ? 0.45 : 1.5)))
    for (let q = 1; q < m; q++) { const d = dn + ((len(i) - 2 * dn) * q) / m; fine.push({ p: at(i, j, d), u: i + d / len(i) }) }
  }
  const N = fine.length, run = [0]
  for (let i = 1; i < N; i++) run[i] = run[i - 1] + Math.hypot(fine[i].p[0] - fine[i - 1].p[0], fine[i].p[1] - fine[i - 1].p[1])
  const whole = run[N - 1] + Math.hypot(fine[0].p[0] - fine[N - 1].p[0], fine[0].p[1] - fine[N - 1].p[1])
  const where = (u: number) => { let i = fine.findIndex((f) => f.u >= u); if (i < 0) i = 0; return run[i] }
  const ends = solid.map(([a, b]) => [where(a), where(b)])
  const HALF = 1.3 // half the length of the parapet's S-shaped step
  const s = run.map((d) => Math.max(...ends.map(([a, b]) => {
    const away = (x: number, y: number) => { const q = (((x - y) % whole) + whole * 1.5) % whole - whole / 2; return q }
    const t = Math.min(1, Math.max(0, (Math.min(away(d, a), away(b, d)) + HALF) / (2 * HALF)))
    return t * t * (3 - 2 * t)
  })))
  // Douglas-Peucker over x, y and the parapet's height
  const tol = detail ? 0.035 : 0.28, span = detail ? 6 : 14
  const P = (i: number) => [fine[i % N].p[0], fine[i % N].p[1], s[i % N] * (detail ? 1 : 0.9)]
  const keep = new Set<number>()
  const cut = (i: number, j: number) => {
    if (j - i < 2) return
    const a = P(i), b = P(j), ab = b.map((v, q) => v - a[q]), l2 = ab.reduce((m, v) => m + v * v, 0) || 1
    let worst = 0, w = i
    for (let m = i + 1; m < j; m++) {
      const c = P(m), t = Math.max(0, Math.min(1, ab.reduce((x, v, q) => x + v * (c[q] - a[q]), 0) / l2))
      const d = Math.hypot(...c.map((v, q) => v - a[q] - ab[q] * t))
      if (d > worst) { worst = d; w = m }
    }
    if (worst < tol && Math.sqrt(l2) < span) return
    if (worst < tol) w = (i + j) >> 1
    keep.add(w); cut(i, w); cut(w, j)
  }
  const half = N >> 1
  keep.add(0); keep.add(half); cut(0, half); cut(half, N)
  return [...keep].filter((i) => i < N).sort((a, b) => a - b).map((i) => ({ p: fine[i].p, s: s[i] }))
}

/** Is a point inside a ring? */
function pointIn([x, y]: P2, r: P2[]): boolean {
  let on = false
  r.forEach((a, i) => {
    const b = r[(i + 1) % r.length]
    if (a[1] > y !== b[1] > y && x < ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]) + a[0]) on = !on
  })
  return on
}
/** Distance from a point to a closed ring. */
function toRing(x: number, y: number, r: P2[]): number {
  let best = 1e9
  r.forEach((a, i) => {
    const b = r[(i + 1) % r.length], dx = b[0] - a[0], dy = b[1] - a[1], l = dx * dx + dy * dy || 1
    const t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / l))
    best = Math.min(best, Math.hypot(x - a[0] - dx * t, y - a[1] - dy * t))
  })
  return best
}
/** Glass line of the storey between two slabs: DEPTH behind both edges, never past the cap. */
const DEPTH = 1.6, CAP = 1.0
function glassLine(A: number[], ks: number[]): number[] {
  const rings = ks.map((k) => outline(k, false).ring)
  return A.map((a) => {
    let r = Math.min(rR(a) + CAP, ...rings.map((q) => rayPoly(q, a) - DEPTH))
    while (rings.some((q) => toRing(Math.cos(a) * r, Math.sin(a) * r, q) < DEPTH - 0.15)) r -= 0.1
    return r
  })
}

// ===== Geometry helpers =====================================================
/** A polar ring: radius per sample angle. */
type Ring = number[]
const angles = (n: number) => Array.from({ length: n }, (_, i) => (i / n) * 2 * Math.PI)
const pt = (a: number, r: number, z: number): V3 => [Math.cos(a) * r, Math.sin(a) * r, z]

/** Outward horizontal normal of a polar ring at sample i. */
function ringNormal(A: number[], r: Ring, i: number): [number, number] {
  const n = A.length, j = (i + 1) % n, h = (i - 1 + n) % n
  const p1 = [Math.cos(A[j]) * r[j], Math.sin(A[j]) * r[j]], p0 = [Math.cos(A[h]) * r[h], Math.sin(A[h]) * r[h]]
  const tx = p1[0] - p0[0], ty = p1[1] - p0[1], l = Math.hypot(tx, ty) || 1
  return [ty / l, -tx / l]
}

/**
 * A closed slab: profile rings (dr inset from r, at z) from the bottom up,
 * smooth-shaded round the plan and over the rounded nose, with flat fans
 * top and bottom (the polar rings are star-shaped about the origin).
 */
function slab(p: Part, A: number[], r: Ring, profile: Array<[number, number, number]>, topPart?: Part, drop?: number[]) {
  const n = A.length
  const last = profile.length - 1
  const rings = profile.map(([dr, z], k) => A.map((a, i) => pt(a, r[i] - dr, k < last && drop ? z - drop[i] : z)))
  for (let k = 0; k < profile.length - 1; k++) {
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n
      const ni = ringNormal(A, r, i), nj = ringNormal(A, r, j)
      const nz0 = profile[k][2], nz1 = profile[k + 1][2]
      const N = (h: [number, number], nz: number): V3 => {
        const s = Math.sqrt(Math.max(0, 1 - nz * nz))
        return [h[0] * s, h[1] * s, nz]
      }
      const a0 = rings[k][i], b0 = rings[k][j], a1 = rings[k + 1][i], b1 = rings[k + 1][j]
      p.tri(a0, b0, b1, [0, 0], [0, 0], [0, 0], [N(ni, nz0), N(nj, nz0), N(nj, nz1)])
      p.tri(a0, b1, a1, [0, 0], [0, 0], [0, 0], [N(ni, nz0), N(nj, nz1), N(ni, nz1)])
    }
  }
  const bot = rings[0], top = rings[rings.length - 1]
  const zb = Math.min(...bot.map((v) => v[2])), zt = top[0][2]
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n
    ;(topPart ?? p).tri([0, 0, zt], top[i], top[j])
    p.tri([0, 0, zb], bot[j], bot[i])
  }
}

/** Vertical wall round a polar ring between z0 and z1, one material per segment. */
function wall(A: number[], r: Ring, z0: number, z1: number, pick: (i: number) => Part) {
  const n = A.length
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n
    pick(i).quad(pt(A[i], r[i], z0), pt(A[j], r[j], z0), pt(A[j], r[j], z1), pt(A[i], r[i], z1))
  }
}

/**
 * One balcony slab: rounded nose, parapet whose top steps between solid and
 * low (with a glass balustrade on the low stretches, detail only), and floor.
 */
function balcony(p: Part, glass: Part, e: Edge[], z: number, detail: boolean) {
  const n = e.length
  const N2 = e.map((_, i): P2 => {
    const a = e[(i + n - 1) % n].p, b = e[(i + 1) % n].p, c = e[i].p
    const u = [c[0] - a[0], c[1] - a[1]], v = [b[0] - c[0], b[1] - c[1]], lu = Math.hypot(u[0], u[1]), lv = Math.hypot(v[0], v[1])
    const x = u[1] / lu + v[1] / lv, y = -u[0] / lu - v[0] / lv, l = Math.hypot(x, y) || 1
    return [x / l, y / l]
  })
  const top = e.map((q) => z + LOW_EDGE + (SOLID - LOW_EDGE) * q.s)
  // [inset, height, normal's z]
  const rings = e.map((_, i): Array<[number, number, number]> => detail
    ? [[0.38, z - UNDER, -0.95], [0.06, z - UNDER + 0.2, -0.4], [0, z - UNDER + 0.45, 0], [0, top[i] - 0.06, 0], [0.06, top[i], 0.9]]
    : [[0.3, z - UNDER, -0.6], [0, top[i], 0]])
  const at = (i: number, inset: number, h: number): V3 => [e[i].p[0] - N2[i][0] * inset, e[i].p[1] - N2[i][1] * inset, h]
  const nv = (i: number, nz: number, s = 1): V3 => { const q = Math.sqrt(1 - nz * nz) * s; return [N2[i][0] * q, N2[i][1] * q, nz] }
  const uv: [number, number] = [0, 0]
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, A = rings[i], B = rings[j]
    for (let k = 0; k < A.length - 1; k++) {
      const a0 = at(i, A[k][0], A[k][1]), b0 = at(j, B[k][0], B[k][1]), a1 = at(i, A[k + 1][0], A[k + 1][1]), b1 = at(j, B[k + 1][0], B[k + 1][1])
      p.tri(a0, b0, b1, uv, uv, uv, [nv(i, A[k][2]), nv(j, B[k][2]), nv(j, B[k + 1][2])])
      p.tri(a0, b1, a1, uv, uv, uv, [nv(i, A[k][2]), nv(j, B[k + 1][2]), nv(i, A[k + 1][2])])
    }
    p.tri([0, 0, z - UNDER], at(j, B[0][0], B[0][1]), at(i, A[0][0], A[0][1]))
    if (!detail) { p.tri([0, 0, z], at(i, 0, top[i]), at(j, 0, top[j])); continue }
    // the parapet's top, its inner face and the floor
    const W = 0.28
    p.quad(at(i, 0.06, top[i]), at(j, 0.06, top[j]), at(j, W, top[j]), at(i, W, top[i]))
    p.quad(at(j, W, z), at(i, W, z), at(i, W, top[i]), at(j, W, top[j]))
    p.tri([0, 0, z], at(i, W, z), at(j, W, z))
    if (e[i].s < 0.97 || e[j].s < 0.97) glass.quad(at(i, 0.17, top[i] - 0.02), at(j, 0.17, top[j] - 0.02), at(j, 0.17, z + SOLID), at(i, 0.17, z + SOLID))
  }
}

// ===== Build ================================================================
function build(detail: boolean) {
  const concrete = new Part(), panel = new Part(), win = new Part(), roof = new Part(), glass = new Part()
  const N = detail ? 96 : 32
  const A = angles(N)
  const base = A.map(rR)

  const edges: Edge[][] = []
  for (let k = 1; k <= SLABS; k++) balcony(concrete, glass, (edges[k] = edge(k, detail)), zSlab(k), detail)

  // Core storeys: glass with white panels, panels lining up floor to floor.
  const panelAt = (i: number, k: number) => {
    if (detail) {
      const m = i % 4
      return m === 0 || (m === 2 && (k + Math.floor(i / 4)) % 3 === 0)
    }
    return i % 3 === 0
  }
  const corner = outline(GAP_SLAB, true).ring
  for (let k = 1; k < SLABS; k++) {
    const line = k === GAP_SLAB - 1 || k === GAP_SLAB ? glassLine(A, [GAP_SLAB, 14]) : glassLine(A, [k, k + 1])
    const z0 = zSlab(k) - 0.2, z1 = zSlab(k + 1) - UNDER + 0.2
    // the two-storey glass on the north-west corner runs on past slab 13
    const open = (i: number) => (k === GAP_SLAB - 1 || k === GAP_SLAB) && !pointIn([Math.cos(A[i]) * line[i], Math.sin(A[i]) * line[i]], corner)
    for (let i = 0; i < N; i++) {
      const j = (i + 1) % N, two = open(i) || open(j), up = two && k < GAP_SLAB ? zSlab(k + 1) : z1
      ;(panelAt(i, k) && !two ? panel : win).quad(pt(A[i], line[i], z0), pt(A[j], line[j], z0), pt(A[j], line[j], up), pt(A[i], line[i], up))
    }
  }

  // Ground floor: shop and lobby glazing set back 1.6 m under slab 1.
  const lobby = glassLine(A, [1]).map((r) => r - 1.0)
  wall(A, lobby, 0, zSlab(1) - UNDER + 0.2, (i) => {
    return detail && i % 6 === 0 ? panel : win
  })
  for (let i = 0; i < N; i++) concrete.tri([0, 0, 0], pt(A[(i + 1) % N], lobby[(i + 1) % N], 0), pt(A[i], lobby[i], 0))

  // Penthouse: tall glass set back under the lid, white panels at the corners.
  const pent = base.map((r) => r - 1.8)
  // The lid sweeps down about a storey on the W/SW side (photos from N, NW
  // and S): compass 190-270 degrees, i.e. 180-260 degrees from east.
  const lidDrop = A.map((a) => {
    const d = Math.abs((((a / D - 220) % 360) + 540) % 360 - 180)
    const t = Math.min(1, Math.max(0, (50 - d) / 25))
    return 2.4 * t * t * (3 - 2 * t)
  })
  for (let i = 0; i < N; i++) {
    const j = (i + 1) % N, z0 = zSlab(SLABS) - 0.2
    const part = i % (detail ? 8 : 6) === 0 ? panel : win
    part.quad(pt(A[i], pent[i], z0), pt(A[j], pent[j], z0), pt(A[j], pent[j], PENT_TOP + 0.2 - lidDrop[j]), pt(A[i], pent[i], PENT_TOP + 0.2 - lidDrop[i]))
  }
  for (let i = 0; i < N; i++) if (!pointIn([Math.cos(A[i]) * (pent[i] + 0.3), Math.sin(A[i]) * (pent[i] + 0.3)], outline(SLABS, true).ring)) console.warn('penthouse past slab 16 at', Math.round(A[i] / D))

  // Roof lid: chamfered rim rising from the eave at R to the flat roof.
  const lidProf: Array<[number, number, number]> = detail
    ? [[-0.5, PENT_TOP, -0.9], [-0.8, PENT_TOP + 0.4, 0], [0.1, PENT_TOP + 1.0, 0.6], [1.8, TOP, 0.75]]
    : [[-0.5, PENT_TOP, -0.9], [-0.8, PENT_TOP + 0.4, 0], [1.8, TOP, 0.7]]
  slab(concrete, A, base, lidProf, roof, lidDrop)

  // Oval plant housing on the roof (DOP), about 6.5 x 2.2 m, 1.4 m tall.
  {
    const cx = 11.0, cy = 0.1, ax = 3.2, ay = 1.1, h = 1.1, m = detail ? 16 : 10
    const ring = (z: number, s: number): V3[] => Array.from({ length: m }, (_, i) => {
      const a = (i / m) * 2 * Math.PI
      return [cx + Math.cos(a) * ax * s, cy + Math.sin(a) * ay * s, z]
    })
    const b = ring(TOP - 0.3, 1), t = ring(TOP + h, 0.92)
    panel.loft([b, t])
    panel.cap(t, true)
  }

  if (detail) {
    // Round columns under slab 1, about every 6.5 m, 1.0 m in from the nose.
    const r1 = outline(1, true).ring
    let acc = 99, last: P2 | undefined
    for (let i = 0; i < 720; i++) {
      const a = (i / 720) * 2 * Math.PI
      let r = rayPoly(r1, a)
      while (toRing(Math.cos(a) * r, Math.sin(a) * r, r1) < 1.0) r -= 0.05
      const c: P2 = [Math.cos(a) * r, Math.sin(a) * r]
      if (last) acc += Math.hypot(c[0] - last[0], c[1] - last[1])
      last = c
      if (acc < 6.5 || 720 - i < 12) continue
      acc = 0
      const ring = (z: number): V3[] => Array.from({ length: 10 }, (_, q) => {
        const t = (q / 10) * 2 * Math.PI
        return [c[0] + Math.cos(t) * 0.3, c[1] + Math.sin(t) * 0.3, z]
      })
      concrete.loft([ring(0), ring(zSlab(1) - UNDER + 0.15)])
    }
  }

  return { concrete, panel, win, roof, glass }
}

// ===== Materials ============================================================
if (import.meta.main) {
  for (const detail of [false, true]) {
    const m = build(detail)
    const parts: Array<{ part: Part; material: MaterialSpec }> = [
      { part: m.concrete, material: { ...finish('marco-polo-concrete', 0xe9e8e3) } },
      { part: m.panel, material: { ...finish('marco-polo-panel', 0xd5d8d6) } },
      { part: m.win, material: { ...PALETTE.window, color: 0x8399ab } },
      { part: m.roof, material: { ...PALETTE.roof, color: 0x8b939c } },
    ]
    if (detail) parts.push({ part: m.glass, material: { ...PALETTE.glass, color: 0x9fc6db, opacity: 0.3, doubleSided: true } })
    const name = detail ? 'hamburg-marco-polo-tower.detail' : 'hamburg-marco-polo-tower'
    const glb = writeGlb('hamburg-marco-polo-tower', parts)
    await Bun.write(new URL(`../models/${name}.glb`, import.meta.url), glb)
    console.log(`${name} ${parts.reduce((k, p) => k + p.part.triangles, 0)} triangles, ${(glb.length / 1024).toFixed(0)} KB`)
  }
}
