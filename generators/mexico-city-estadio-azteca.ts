/**
 * Estadio Azteca (Estadio Banorte; 1966, Pedro Ramírez Vázquez and Rafael
 * Mijares Alcérreca, structure Óscar de Buen; renovated 2024–26 for the 2026
 * World Cup), Santa Úrsula, Coyoacán, Mexico City — original procedural
 * geometry, CC0-1.0, no textures.
 *   bun generators/mexico-city-estadio-azteca.ts
 * Writes the low model and the detail model (.detail.glb, zoom 16+); the
 * detail has its own notes at the end of this header.
 *
 * State modelled: as reopened for the 2026 World Cup (drone photos of
 * May 2026): the new red membrane fascia wrapping the roof rim, the white
 * tubular roof trusses, the original raking concrete columns.
 *
 * Map frame: x east, y north, z up, metres. z = 0 is the field (the field
 * wall's foot). Anchor = area centroid of the stadium outline way/4758704
 * (19.302934, -99.150474). Bearing 6: the field's axis (OSM minimum
 * rectangle of the outline and of the field-wall ring, 5–6°).
 *
 * Identity, in order: the huge rounded-square bowl under a continuous red
 * fascia band; the ring of 68 tall raking concrete columns, their heads
 * bending outward to carry the fascia, with the concourse floors and glazed
 * levels between them; the roof ring with radial white trusses and the
 * opening over the field; inside, the steep two-tier bowl (lower tier, the
 * glass fronts of the palcos, the steep upper tier under the roof).
 *
 * Evidence
 * - OSM: way/4758704 (leisure=stadium, the outline: 228 × 261 m), building
 *   multipolygons relation/8774593 (outline minus the field-wall ring
 *   way/630629268, 103 × 137 m) and relation/9715516 (minus way/118934910,
 *   130 × 221 m). Each ring was fitted with a symmetric superellipse in the
 *   turned frame: outline a 114, b 130.5, n 3.0 (rms 0.5 m); field wall
 *   51.4 / 68.6 / 5.2 (rms 1.0 m). The roof opening is NOT way/118934910:
 *   the May 2026 aerial (a07, below) shows the opening at 0.70 of the
 *   outline's length and 0.58 of its width, so the opening is 65 / 91 /
 *   2.6 (estimated; OSM's ring, 110 m half-length, is taken to be the lip
 *   of the upper tier). Published cantilevers ("20 to 50 m") fit the sides
 *   (49 m) but not the ends (39 m here): the photo was followed.
 * - Published (es.wikipedia "Estadio Azteca"; Excélsior / ADN40 renovation
 *   coverage 2025–26): field 9.5 m below the street ("imposible bajar más
 *   allá de los 9.5 metros", the groundwater limit);
 *   steel roof of 1,200 t; capacity 87,000 after the renovation; new
 *   membrane façade on the upper ring with lighting (2026).
 * - Heights (estimated from photos; no lidar in Mexico, no published
 *   height). Columns: 68 ± 2, one on the east axis (v14, below): the
 *   white trusses, one to every second column, count 34 round the roof on
 *   a09 (January 2026) and 34–35 on a07 (May 2026), and a camera fitted to
 *   21 columns on v12 and v14 together fits 66–70 best. So a bay is 11.7 m
 *   at the columns. Fascia: 7 m ± 0.7, z 46–53: v14's middle bays give
 *   band / bay = 0.59 → 6.9 m, b9 0.58 → 6.8 m, the camera fit 6.5 m (it
 *   was 12 m here before). The top, 43 m above the street, is unchanged
 *   (the fit gives 54 ± 2). The roof top rises from 47 m at the opening to the
 *   rim; upper tier back 48.5 m; palcos glass 15–23.5 m; lower tier to
 *   15 m, red at the ends and corners, dark along the sides (a07, b3, b5).
 *   Under the fascia the bare raking underside of the upper tier, then two
 *   dark strips for the open galleries (v14).
 * - Terrain: Mapterhorn has only z12 here (z13 to z15 are 404, which
 *   tools/terrain.ts check reads as 0 m: pass --zoom 12). It already holds the
 *   bowl: 2,238 m at the field, 2,250 m on average round the stadium. The map
 *   puts z = 0 on the lowest ground under the model, which is the field, so
 *   elevation is 0. Corrected in December 2026: it was −9.5, which took the
 *   published depth off a second time. The columns run on down into the moat
 *   round the stadium (visible in a07), partly under the map's ground.
 * - Photos (Wikimedia Commons; EVIDENCE):
 *   a07 ProtoplasmaKid, "Vista aérea del Estadio Azteca - 2026 - 19.jpg",
 *     CC BY 4.0, 2026-05-14 (aerial from the east-south-east: plan, roof,
 *     opening, fascia);
 *   a08 ProtoplasmaKid, "Vista aérea del Estadio Azteca - 2026 - 02.jpg",
 *     CC BY 4.0, 2026-05-14 (east façade, columns, fascia, trusses);
 *   a00–a06 ProtoplasmaKid, "Estadio Azteca 2026 - 01…08.jpg", CC BY 4.0,
 *     2026-05-13 (night: lit concourse bands, red rim, the floodlit bowl);
 *   a09–a13 Arne Müseler, "Mexico city Estadio Azteca estadio banorte fifa
 *     world cup 2026 1–5.JPG", CC BY-SA 3.0 de, 2026-01-29 (mid-works,
 *     before the red membrane: the bowl, columns and roof from the air);
 *   a14 ProtoplasmaKid, "Estadio Azteca (detalle).jpg", CC BY-SA 4.0, 2015
 *     (the columns' heads leaning out, from the street);
 *   a15 AnatGutman, "Interior Estadio Azteca CDMX.jpg", CC0, 2017 (tiers);
 *   a17 "Estadio Azteca desde el aire 1.jpg", CC BY-SA 4.0, 2024.
 * - Look-only: none.
 * Colours from the 2026 daylight photos: red membrane #c8453c (pulled from
 *   ~#d8242a), pale concrete, pale grey roof, dark grey seats, white trusses and the white
 *   street-level cladding (`trim`).
 * Night: the concourse glazing is `window` (the lit bands in the night
 *   photos); the red fascia and the bowl's seats carry `_FLOODLIGHT`.
 * Left out: the "ESTADIO BANORTE" sign and logo over the east entrance
 *   (not the landmark), the LED screens, the trusses' lattice (drawn as
 *   solid A-section ribs), the access ramps between the columns, the moat
 *   and plaza, Calder's "Sol Rojo" (a separate sculpture), the pitch.
 * Doubts: all heights are photo-scaled (±3 m); the roof opening's
 *   length (photo vs OSM); the column count (68, ± 2). The z12
 *   ground is smeared and still covers part of the west stand's lower rows.
 *
 * THE DETAIL MODEL
 * State: the finished building of May–July 2026, without the World Cup's
 * dressing. Everything built is seen finished in photos of 14 May 2026 or
 * later; only the shape of the bare column heads (now partly behind the
 * membrane) also uses the January 2026 aerial (a09).
 * Photos (Wikimedia Commons, EVIDENCE):
 *   v8, v12, v14 ProtoplasmaKid, "Vista aérea del Estadio Azteca - 2026 -
 *     08 / 12 / 14.jpg", CC BY 4.0, 2026-05-14: east front (bands, columns,
 *     gallery windows, ramps); v18, and a07 above: roof and bowl;
 *   i5 ProtoplasmaKid, "Estadio Azteca, Mexico City, Mexico.jpg", CC BY 4.0,
 *     2026-05-14: roof, trusses, west side balcony, tunnel, lower tier;
 *   j5 ProtoplasmaKid, "Estadio Azteca como Ciudad de México - 2026 -
 *     05.jpg", CC BY 4.0, 2026-07-04: the front during the World Cup;
 *   b3, b4, b5, b7, b9 Selección Nacional de México, "BUENOS DÍAS, MÉXICO
 *     ASÍ DESPIERTA EL ESTADIO CIUDAD DE MÉXICO PARA EL MUNDIAL (n).jpg",
 *     CC BY 3.0, 2026-06-11: the bowl from the field, the front (b9);
 *   pn, ps the same, "Panorama Estadio Azteca Norte / Sur.png", CC BY 4.0,
 *     2026-06-11: both ends, the east side's row of boxes, the video walls;
 *   n1 "Estadio Azteca 2026 - 01.jpg", CC BY 4.0, 2026-05-13: night.
 * Measured on v14 (bay = 11.7 m): underside beams z 42.4–44.4 and 36.2–38.4,
 *   promenade edge 24.9–26, dark parapet 22.8–24.9, gallery windows
 *   18.9–22.8, lower beam 11–13.4.
 * The lower tier stands at its estimated heights, z 2.2 to 16.6, as in the
 *   low model. (Until the review of December 2026 it was squeezed into z 10.6
 *   to 16.6, because the model stood 9.5 m too low; see Terrain.)
 * Estimated: row counts (about a third of the real rows), all depths under
 *   the roof, the roof deck's slope, the ramps away from the east front, the
 *   video walls' size, the tunnel on the north side only.
 *   The back of the open ramp level is drawn as dark glass so that it is lit
 *   at night, as the galleries are on n1; what stands there is not visible.
 * Invented: which seats are white. The real ones are scattered with no
 *   pattern (b3, b4); here a fixed hash picks fewer and wider ones.
 * Seat lettering: none seen (a07, i5, v18, b3, b4, b5, b7, pn, ps), none
 *   built.
 * Left out: the sign "ESTADIO BANORTE" with its emblem (up on 14 May 2026,
 *   v14; covered for the World Cup, b9, j5; no photo from after the
 *   tournament was found that shows it back), all FIFA banners, flags and
 *   adverts (the ribbon boards are plain), the violet night line, the
 *   footbridge, the ramps outside the plan, stewards' cabins, railings.
 * Doubts: all heights (± 2 m); whether the white street-level boxes of the
 *   east front (May and June 2026) are permanent.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish, FLOODLIGHT } from './palette'
import { quad } from './dc-nationals-park'
import { save } from './chi-aon-center'

// ---------------------------------------------------------------------------
// Shared bowl kit (also used by mexico-city-estadio-olimpico-universitario.ts).

/** A superellipse |x/a|^n + |y/b|^n = 1: radius along the ray at angle t (radians, from +x, ccw). */
export const se = (a: number, b: number, n: number) => (t: number) =>
  Math.pow(Math.pow(Math.abs(Math.cos(t)) / a, n) + Math.pow(Math.abs(Math.sin(t)) / b, n), -1 / n)

/** Ray angles round a closed curve, spaced evenly by arc length along it. */
export function arcAngles(r: (t: number) => number, K: number, t0 = 0): number[] {
  const M = 2000, pts: [number, number][] = [], acc = [0]
  for (let i = 0; i <= M; i++) { const t = t0 + (i / M) * 2 * Math.PI; pts.push([Math.cos(t) * r(t), Math.sin(t) * r(t)]) }
  for (let i = 1; i <= M; i++) acc.push(acc[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]))
  const L = acc[M], out: number[] = []
  let j = 0
  for (let k = 0; k < K; k++) {
    const s = (k / K) * L
    while (acc[j + 1] < s) j++
    const f = (s - acc[j]) / (acc[j + 1] - acc[j] || 1)
    out.push(t0 + ((j + f) / M) * 2 * Math.PI)
  }
  return out
}

/** One profile point: radius as a function of the ray index, height, and the part of the edge to the next point. */
export type Prof = { r: (k: number) => number; z: number | ((k: number) => number); part: Part | null }

/**
 * Loft a section profile round closed rays `T`. Points are listed so the
 * outside of each edge lies left of travel in the (r, z) plane (outward and
 * up = a surface facing up and in). Smooth across rays, sharp between edges.
 */
export function loftRing(T: number[], prof: Prof[], closed = true, kRange?: [number, number]) {
  const K = T.length
  const P = (i: number, k: number): V3 => {
    const kk = closed ? ((k % K) + K) % K : Math.max(0, Math.min(K - 1, k)), r = prof[i].r(kk), z = prof[i].z
    return [Math.cos(T[kk]) * r, Math.sin(T[kk]) * r, typeof z === 'number' ? z : z(kk)]
  }
  const N = (i: number, k: number): V3 => { // outward plan normal of ring i at ray k
    const a = P(i, closed || k > 0 ? k - 1 : k), b = P(i, closed || k < K - 1 ? k + 1 : k), tx = b[0] - a[0], ty = b[1] - a[1], l = Math.hypot(tx, ty) || 1
    return [ty / l, -tx / l, 0]
  }
  const [k0, k1] = kRange ?? [0, closed ? K : K - 1]
  for (let i = 0; i < prof.length - 1; i++) {
    const part = prof[i].part
    if (!part) continue
    for (let k = k0; k < k1; k++) {
      const a = P(i, k), b = P(i, k + 1), c = P(i + 1, k + 1), d = P(i + 1, k)
      const nrm = (kk: number, p: V3, q: V3): V3 => {
        const n = N(i, kk), dh = (q[0] - p[0]) * n[0] + (q[1] - p[1]) * n[1], dz = q[2] - p[2]
        const v: V3 = [-dz * n[0], -dz * n[1], dh], l = Math.hypot(...v) || 1
        return [v[0] / l, v[1] / l, v[2] / l]
      }
      const na = nrm(k, a, d), nb = nrm(k + 1, b, c)
      if (Math.hypot(d[0] - a[0], d[1] - a[1], d[2] - a[2]) < 1e-6 && Math.hypot(c[0] - b[0], c[1] - b[1], c[2] - b[2]) < 1e-6) continue
      quad(part, [a, b, c, d], [(na[0] + nb[0]) / 2, (na[1] + nb[1]) / 2, (na[2] + nb[2]) / 2], [na, nb, nb, na])
    }
  }
}

/** A convex hexahedron from 4 bottom and 4 top corners (same order); faces wound outward, flat shaded. */
export function hexa(p: Part, bot: V3[], top: V3[], bottom = false, from = 0) {
  const c: V3 = [0, 0, 0]
  for (const q of [...bot, ...top]) for (let i = 0; i < 3; i++) c[i] += q[i] / 8
  const face = (Q: V3[]) => {
    const m: V3 = [0, 0, 0]
    for (const q of Q) for (let i = 0; i < 3; i++) m[i] += q[i] / Q.length
    quad(p, Q, [m[0] - c[0], m[1] - c[1], m[2] - c[2]])
  }
  for (let i = from; i < 4; i++) { const j = (i + 1) % 4; face([bot[i], bot[j], top[j], top[i]]) }
  face(top)
  if (bottom) face(bot)
}

/** A point on ray angle t at radius r, height z. */
export const at = (t: number, r: number, z: number): V3 => [Math.cos(t) * r, Math.sin(t) * r, z]

/** Outward plan normal of the curve r(t) at t. */
export function curveNormal(r: (t: number) => number, t: number): [number, number] {
  const e = 1e-3, a = [Math.cos(t - e) * r(t - e), Math.sin(t - e) * r(t - e)], b = [Math.cos(t + e) * r(t + e), Math.sin(t + e) * r(t + e)]
  const tx = b[0] - a[0], ty = b[1] - a[1], l = Math.hypot(tx, ty)
  return [ty / l, -tx / l]
}

// ---------------------------------------------------------------------------
// Estadio Azteca

export const ANCHOR: [number, number] = [-99.150474, 19.302934]
export const BEARING = 6
const NC = 68 // columns, counted

function build() {
  const concrete = new Part(), red = new Part(), roof = new Part(), white = new Part(), seats = new Part(), win = new Part()

  // Plan (OSM, fitted in the turned frame): outer edge of the fascia, field wall, roof opening.
  const RO = se(114, 130.5, 3.0)
  const RF = se(51.4, 68.6, 5.2)
  const RI = se(65, 91, 2.6) // photo-measured; OSM way/118934910 (b 110.4) is the upper tier lip
  const K = 48, KB = 40
  const T = arcAngles(RO, K)
  const TB = arcAngles(RO, KB)
  const ro = (k: number) => RO(T[k]), ri = (k: number) => RI(T[k])
  const BACK = 10.5 // the enclosure wall stands this far inside the fascia line
  const rb = (k: number) => ro(k) - BACK
  const C = (d: number) => (k: number) => ro(k) - d
  const Z = { top: 53, fasciaFoot: 46, roofIn: 47, back: 48.5 }

  // --- The bowl, from the field wall up the two tiers to the back wall.
  const SB = (s: number) => (k: number) => RF(TB[k]) + s * (RO(TB[k]) - BACK - RF(TB[k]))
  const prof: Prof[] = [{ r: SB(0), z: 0, part: concrete }, { r: SB(0), z: 2.5, part: seats }]
  const rake = (s0: number, z0: number, s1: number, z1: number, n: number, tread: Part, last: Part | null) => {
    for (let i = 1; i <= n; i++) {
      const s = s0 + ((s1 - s0) * i) / n, z = z0 + ((z1 - z0) * i) / n
      prof.push({ r: SB(s), z: z - 1.2, part: concrete }, { r: SB(s), z, part: i === n ? last : tread })
    }
  }
  rake(0, 2.5, 0.4, 15, 3, seats, concrete) // lower tier: dark grey and red seats
  const LOW = prof.length - 1
  prof.push({ r: SB(0.43), z: 15, part: win }) // walkway, then the glass fronts of the palcos
  prof.push({ r: SB(0.43), z: 23.5, part: concrete })
  prof.push({ r: SB(0.43), z: 25, part: concrete })
  prof.push({ r: SB(0.46), z: 25, part: seats })
  rake(0.46, 25, 1, Z.back, 4, seats, concrete) // upper tier, in the roof's shade
  prof.push({ r: SB(1), z: 50.5, part: null })
  // Lower tier: red at both ends and round the corners, dark along the sides.
  const side = TB.findIndex((t) => Math.sin(t) * RF(t) > 50), H = KB / 2
  const lower = (p: Part): Prof[] => prof.map((q, i) => ({ ...q, part: i < LOW && q.part === seats ? p : i < LOW ? q.part : null }))
  for (const [p, a, b] of [[seats, -side, side], [red, side, H - side], [seats, H - side, H + side], [red, H + side, KB - side]] as [Part, number, number][]) loftRing(TB, lower(p), true, [a, b])
  loftRing(TB, prof.map((q, i) => (i < LOW ? { ...q, part: null } : q)))

  // --- The outside: under the fascia the bare raking underside of the upper
  // tier, then the open galleries as two dark strips between concrete floors.
  const LIP = C(8), IN = C(BACK + 12)
  const ext: Prof[] = [
    { r: rb, z: 50.5, part: concrete }, { r: rb, z: 43.8, part: concrete }, { r: IN, z: 29.4, part: win },
    { r: IN, z: 27, part: concrete }, { r: LIP, z: 27, part: concrete }, { r: LIP, z: 24, part: concrete }, { r: rb, z: 24, part: win },
    { r: rb, z: 14.4, part: concrete }, { r: LIP, z: 14.4, part: concrete }, { r: LIP, z: 3, part: null },
  ]
  loftRing(T, ext)

  // --- Roof: the inner edge, the roof top rising to the red fascia (which
  // leans out), its foot, and the underside back to the inner edge.
  const mixR = (f: number) => (k: number) => ri(k) + f * (ro(k) - 3 - ri(k))
  const roofProf: Prof[] = [
    { r: ri, z: Z.roofIn - 2.8, part: concrete }, // the inner edge band
    { r: ri, z: Z.roofIn, part: roof },
    { r: mixR(0.35), z: 49.6, part: roof },
    { r: mixR(0.7), z: 51.6, part: roof },
    { r: C(3), z: Z.top - 0.3, part: red }, // the membrane wraps over the rim
    { r: C(0.6), z: Z.top, part: red },
    { r: C(0), z: Z.top, part: red },
    { r: C(1.6), z: Z.fasciaFoot, part: red },
    { r: C(4.5), z: Z.fasciaFoot, part: concrete },
    { r: C(4.5), z: 50.6, part: roof },
    { r: ri, z: Z.roofIn - 2.8, part: null },
  ]
  loftRing(T, roofProf)
  const roofZ = (k: number, r: number) => { // height of the roof top along ray k
    const pts = roofProf.slice(1, 6).map((p) => [p.r(k), p.z as number])
    for (let i = 0; i < pts.length - 1; i++) if (r <= pts[i + 1][0]) return pts[i][1] + ((r - pts[i][0]) / (pts[i + 1][0] - pts[i][0])) * (pts[i + 1][1] - pts[i][1])
    return pts[pts.length - 1][1]
  }

  // --- The white tubular roof trusses: a radial truss over every column,
  // drawn as a solid A-section rib.
  const TC = arcAngles(RO, NC) // one stands on the east axis
  const nearest = (t: number) => T.reduce((b, tt, i) => (Math.abs(Math.atan2(Math.sin(tt - t), Math.cos(tt - t))) < Math.abs(Math.atan2(Math.sin(T[b] - t), Math.cos(T[b] - t))) ? i : b), 0)
  const rib = (t: number, rA: number, rB: number, h: number, w: number, steps: number) => {
    const k = nearest(t)
    const sec = (r: number): V3[] => {
      const z = roofZ(k, r) - 0.1, nx = -Math.sin(t), ny = Math.cos(t)
      const c = at(t, r, z)
      return [[c[0] - nx * w, c[1] - ny * w, z], [c[0], c[1], z + h], [c[0] + nx * w, c[1] + ny * w, z]]
    }
    for (let i = 0; i < steps; i++) {
      const A = sec(rA + ((rB - rA) * i) / steps), B = sec(rA + ((rB - rA) * (i + 1)) / steps)
      quad(white, [A[0], B[0], B[1], A[1]], sub3(mid3(A[0], B[0]), mid3(A[2], B[2])))
      quad(white, [A[1], B[1], B[2], A[2]], sub3(mid3(A[2], B[2]), mid3(A[0], B[0])))
      if (i === 0) { const o = sub3(A[1], B[1]); quad(white, [A[0], A[1], A[2], A[2]], [o[0], o[1], 0]) }
      if (i === steps - 1) { const o = sub3(B[1], A[1]); quad(white, [B[0], B[1], B[2], B[2]], [o[0], o[1], 0]) }
    }
  }
  for (const t of TC) rib(t, RI(t) + 0.8, RO(t) - 3.2, 2.4, 0.5, 2)
  // the ring truss along the roof's inner edge
  loftRing(T, ([] as Prof[]).concat([
    { r: (k) => ri(k) + 0.3, z: Z.roofIn + 0.05, part: white },
    { r: (k) => ri(k) + 1.2, z: Z.roofIn + 2.6, part: white },
    { r: (k) => ri(k) + 2.1, z: Z.roofIn + 0.4, part: null },
  ]))

  // --- The raking concrete columns: a shaft from the moat up the facade,
  // its head bending out to carry the foot of the fascia.
  for (let c = 0; c < NC; c++) {
    const t = TC[c], [nx, ny] = curveNormal(RO, t), tx = -ny, ty = nx
    const base = at(t, RO(t), 0)
    const P = (dn: number, dt: number, z: number): V3 => [base[0] + nx * dn + tx * dt, base[1] + ny * dn + ty * dt, z]
    const lv: [number, number][] = [[3, 0], [37, 1.2], [Z.fasciaFoot, 6.6]] // z, outward lean: the raking piers
    for (let i = 0; i < lv.length - 1; i++) {
      const [z0, l0] = lv[i], [z1, l1] = lv[i + 1]
      const ring = (z: number, l: number) => [P(-9.4 + l, -0.85, z), P(-9.4 + l, 0.85, z), P(-7.2 + l, 0.85, z), P(-7.2 + l, -0.85, z)]
      hexa(concrete, ring(z0, l0), ring(z1, l1))
    }
  }

  return [
    { part: concrete, material: finish('azteca-concrete', 0xd9d5cc) },
    { part: red, material: { ...finish('azteca-red', 0xc8453c), floodlight: (_p: V3, n: V3) => (n[2] > 0.7 ? 0.2 : 0.7) } },
    { part: roof, material: finish('azteca-roof', 0xc2bfb8) },
    { part: white, material: PALETTE.trim },
    { part: seats, material: { ...finish('azteca-seats', 0x70747b), floodlight: (_p: V3, n: V3) => (n[2] > 0.3 ? 0.6 : 0.3) } },
    { part: win, material: { ...PALETTE.window, color: 0x55606b } }, // darker, recessive concourse glass
  ]
}
const sub3 = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const mid3 = (a: V3, b: V3): V3 => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]

// ---------------------------------------------------------------------------
// The detail model (zoom 16+)

const add3 = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]
const crs = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const unit3 = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
/** A fixed scatter in 0..1: which seats are white (not the real seats). */
const hash = (a: number, b: number, c: number) => { let h = (a * 73856093) ^ (b * 19349663) ^ (c * 83492791); h = Math.imul(h ^ (h >>> 13), 0x5bd1e995); h ^= h >>> 15; return ((h >>> 0) % 10007) / 10007 }
const mid4 = (a: V3, b: V3, f: number): V3 => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f]
/** A three-sided bar, one normal per edge; its ends are buried in what it joins. */
function rod(p: Part, a: V3, b: V3, r: number, cap = 0) { // cap: -1 closes the start, 1 the end
  const d = unit3(sub3(b, a)), u = unit3(crs(d, Math.abs(d[2]) > 0.95 ? [1, 0, 0] : [0, 0, 1])), v = crs(u, d)
  const n = [0, 1, 2].map((k): V3 => { const w = Math.PI / 2 + (k * 2 * Math.PI) / 3; return add3([u[0] * Math.cos(w), u[1] * Math.cos(w), u[2] * Math.cos(w)], v, Math.sin(w)) })
  for (let k = 0; k < 3; k++) {
    const m = (k + 1) % 3, A = add3(a, n[k], r), B = add3(a, n[m], r), C = add3(b, n[m], r), D = add3(b, n[k], r)
    p.tri(A, B, C, undefined, undefined, undefined, [n[k], n[m], n[m]]); p.tri(A, C, D, undefined, undefined, undefined, [n[k], n[m], n[k]])
  }
  if (cap) { const q = n.map((m) => add3(cap > 0 ? b : a, m, r)), m: V3 = [d[0] * cap, d[1] * cap, d[2] * cap]; p.tri(q[0], q[1], q[2], undefined, undefined, undefined, [m, m, m]) }
}

function buildDetail() {
  const concrete = new Part(), red = new Part(), grey = new Part(), white = new Part(), dark = new Part(), win = new Part(), lamp = new Part()
  const RO = se(114, 130.5, 3.0), RF = se(51.4, 68.6, 5.2), RI = se(65, 91, 2.6)
  const M = NC // bowl rays: one on every column
  const TJ = arcAngles(RO, M), TC = TJ
  const nrm = TC.map((t) => curveNormal(RO, t)), org = TC.map((t): [number, number] => [Math.cos(t) * RO(t), Math.sin(t) * RO(t)])
  const w = (k: number) => ((k % NC) + NC) % NC
  /** A point in column k's frame: d in from the fascia line, s along it, z up. */
  const F = (k: number, d: number, sd: number, z: number): V3 => { const [nx, ny] = nrm[w(k)], [x, y] = org[w(k)]; return [x - nx * d - ny * sd, y - ny * d + nx * sd, z] }
  /** A box from column k to k + 1 between two depths and two heights at either end. */
  const span = (p: Part, k: number, d0: number, d1: number, a: [number, number], b: [number, number], s0 = 0, s1 = 0) =>
    hexa(p, [F(k, d0, s0, a[0]), F(k + 1, d0, -s1, b[0]), F(k + 1, d1, -s1, b[0]), F(k, d1, s0, a[0])], [F(k, d0, s0, a[1]), F(k + 1, d0, -s1, b[1]), F(k + 1, d1, -s1, b[1]), F(k, d1, s0, a[1])], true)
  /** A plate in column k's radial plane, `t` thick, through outline points (d, z) paired front/back. */
  const blade = (p: Part, k: number, t: number, lv: [number, number, number][]) => {
    for (let i = 0; i < lv.length - 1; i++) {
      const [z0, a0, b0] = lv[i], [z1, a1, b1] = lv[i + 1], h = t / 2, N = (d: number, sd: number): V3 => sub3(F(k, d, sd, 0), F(k, 0, 0, 0))
      quad(p, [F(k, a0, -h, z0), F(k, a0, h, z0), F(k, a1, h, z1), F(k, a1, -h, z1)], N(-1, 0))
      quad(p, [F(k, b0, -h, z0), F(k, b0, h, z0), F(k, b1, h, z1), F(k, b1, -h, z1)], N(1, 0))
      for (const e of [-1, 1]) quad(p, [F(k, a0, h * e, z0), F(k, b0, h * e, z0), F(k, b1, h * e, z1), F(k, a1, h * e, z1)], N(0, e))
    }
    for (const [q, up] of [[lv[lv.length - 1], 1], [lv[0], -1]] as [[number, number, number], number][]) quad(p, [F(k, q[1], -t / 2, q[0]), F(k, q[2], -t / 2, q[0]), F(k, q[2], t / 2, q[0]), F(k, q[1], t / 2, q[0])], [0, 0, up])
  }
  const rings = (prof: [number, number, Part | null][]) => { // rings on the columns' normals
    for (let i = 0; i < prof.length - 1; i++) {
      const [d0, z0, p] = prof[i], [d1, z1] = prof[i + 1]
      if (!p) continue
      for (let k = 0; k < NC; k++) {
        const dn = -(z1 - z0), dz = -(d1 - d0), l = Math.hypot(dn, dz), m = (kk: number): V3 => [(nrm[w(kk)][0] * dn) / l, (nrm[w(kk)][1] * dn) / l, dz / l]
        const a = m(k), b = m(k + 1)
        quad(p, [F(k, d0, 0, z0), F(k + 1, d0, 0, z0), F(k + 1, d1, 0, z1), F(k, d1, 0, z1)], add3(a, b), [a, b, b, a])
      }
    }
  }

  // --- The bowl. s runs from the field wall (0) to the upper tier's back (1).
  const sr = (j: number, s: number) => { const t = TJ[((j % M) + M) % M]; return RF(t) + s * (RO(t) - 10.5 - RF(t)) }
  const S = (s: number) => (j: number) => sr(j, s)
  const B = (j: number, s: number, z: number): V3 => at(TJ[((j % M) + M) % M], sr(j, s), z)
  type Row = { s: number; z: number }
  const stepUp = (s0: number, z0: number, s1: number, z1: number, n: number): Row[] => Array.from({ length: n }, (_, i) => ({ s: s0 + ((s1 - s0) * i) / n, z: z0 + ((z1 - z0) * (i + 1)) / n }))
  const rowsProf = (rows: Row[], z0: number, sEnd: number, p: Part, last: Part | null = null): Prof[] => {
    const o: Prof[] = []; let z = z0
    for (const r of rows) { o.push({ r: S(r.s), z, part: p }, { r: S(r.s), z: r.z, part: p }); z = r.z }
    return [...o, { r: S(sEnd), z, part: last }]
  }
  const ends = TJ.findIndex((t) => Math.sin(t) * RF(t) > 50), half = M / 2
  const zones: [Part, number, number][] = [[dark, -ends, ends], [red, ends, half - ends], [dark, half - ends, half + ends], [red, half + ends, M - ends]]
  const G = 2.2 // the field wall's top
  const L1 = 7.4, L2 = 12.6, L3 = 13.4 // the walkways: back of the first and second block, foot of the third
  const low1 = stepUp(0.03, G, 0.17, L1, 4), low2 = stepUp(0.19, L1, 0.32, L2, 4), low3 = stepUp(0.35, L3, 0.43, 16.6, 2)
  loftRing(TJ, [{ r: S(0), z: 0, part: concrete }, { r: S(0), z: G + 0.3, part: concrete }, { r: S(0.006), z: G + 0.3, part: concrete }, { r: S(0.006), z: G, part: concrete }, { r: S(0.03), z: G, part: null }])
  for (const [p, a, b] of zones) { loftRing(TJ, rowsProf(low1, G, 0.19, p), true, [a, b]); loftRing(TJ, rowsProf(low2, L1, 0.32, p), true, [a, b]) }
  loftRing(TJ, [{ r: S(0.32), z: L2, part: concrete }, { r: S(0.35), z: L2, part: concrete }, { r: S(0.35), z: L3, part: null }])
  loftRing(TJ, rowsProf(low3, L3, 0.45, red))
  // Three floors of boxes, open to the field: dark glass at the back, plain dark ribbon boards on the slab fronts.
  const bx: Prof[] = [{ r: S(0.45), z: 16.6, part: concrete }, { r: S(0.45), z: 17.2, part: concrete }, { r: S(0.5), z: 17.2, part: win }]
  for (const z of [19.2, 22]) bx.push({ r: S(0.5), z, part: concrete }, { r: S(0.442), z, part: dark }, { r: S(0.442), z: z + 1, part: concrete }, { r: S(0.5), z: z + 1, part: win })
  bx.push({ r: S(0.5), z: 24.6, part: concrete }, { r: S(0.43), z: 24.6, part: concrete }, { r: S(0.43), z: 26.4, part: concrete }, { r: S(0.436), z: 26.4, part: concrete }, { r: S(0.436), z: 25.4, part: concrete }, { r: S(0.46), z: 25.4, part: null })
  loftRing(TJ, bx)
  // Upper tier, two stands and a cross walk.
  const up1 = stepUp(0.46, 25.4, 0.68, 33.6, 8), up2 = stepUp(0.715, 34.8, 0.965, 47.1, 11)
  const cut = 5 // the west side is as the rest up to this row, then has its own balcony (below)
  const wA = half - ends - 2, wB = half + ends + 2 // west: the balcony's ends
  loftRing(TJ, rowsProf(up1.slice(0, cut), 25.4, up1[cut].s, grey))
  const zc = up1[cut - 1].z, sc = up1[cut].s, up2z = up2[4].z, up2s = up2[5].s
  const mid: Prof[] = [...rowsProf(up1.slice(cut), zc, 0.68, grey, concrete), { r: S(0.715), z: 33.6, part: concrete }, ...rowsProf(up2.slice(0, 5), 34.8, up2s, grey)]
  // The east side has a row of boxes with dark seats in the back rows of the lower stand.
  const EB = 5, boxed = mid.map((q, i) => (q.part === grey && i < 6 ? { ...q, part: dark } : q))
  loftRing(TJ, mid, true, [wB, M - EB]); loftRing(TJ, boxed, true, [M - EB, M + EB]); loftRing(TJ, mid, true, [M + EB, M + wA])
  loftRing(TJ, [
    { r: S(sc), z: zc, part: concrete }, { r: S(sc), z: zc + 1, part: concrete }, { r: S(sc + 0.008), z: zc + 1, part: concrete }, { r: S(sc + 0.008), z: zc + 0.2, part: concrete },
    { r: S(sc + 0.09), z: zc + 0.2, part: win }, { r: S(sc + 0.09), z: zc + 3.4, part: concrete }, { r: S(sc + 0.02), z: zc + 3.4, part: concrete }, { r: S(sc + 0.02), z: zc + 5.4, part: concrete }, { r: S(up2s), z: up2z, part: null },
  ], true, [wA, wB])
  loftRing(TJ, rowsProf(up2.slice(5), up2z, 0.978, grey))
  /** A wall across the rows at bowl ray j, `t` thick, outline (s, z) convex. */
  const cross = (p: Part, j: number, t: number, o: [number, number][], open = false) => { // open: a partition whose other edges are buried, front edge last
    const a = TJ[((j % M) + M) % M], q = (e: number, [s0, z]: [number, number]): V3 => { const c = B(j, s0, z); return [c[0] - Math.sin(a) * e, c[1] + Math.cos(a) * e, z] }
    const c: V3 = o.reduce((m, u) => add3(m, q(0, u), 1 / o.length), [0, 0, 0] as V3)
    for (const e of [-1, 1]) for (let i = 1; i < o.length - 1; i++) { const n: V3 = [-Math.sin(a) * e, Math.cos(a) * e, 0]; p.tri(q((e * t) / 2, o[0]), q((e * t) / 2, o[i]), q((e * t) / 2, o[i + 1]), undefined, undefined, undefined, [n, n, n]) }
    for (let i = open ? o.length - 1 : 0; i < o.length; i++) { const u = o[i], v = o[(i + 1) % o.length]; quad(p, [q(-t / 2, u), q(t / 2, u), q(t / 2, v), q(-t / 2, v)], sub3(mid3(q(0, u), q(0, v)), c)) }
  }
  for (const j of [wA, wB]) cross(concrete, j, 0.5, [[sc - 0.01, zc - 1.2], [sc + 0.12, zc - 0.4], [up2s + 0.01, up2z - 1], [up2s + 0.01, up2z + 0.7], [sc + 0.02, zc + 5.9], [sc - 0.01, zc + 1.4]])
  for (let j = wA + 1; j < wB; j++) cross(concrete, j, 0.35, [[sc + 0.025, zc], [sc + 0.095, zc], [sc + 0.095, zc + 3.6], [sc + 0.025, zc + 3.6]], true)
  for (let j = 0; j < M; j++) cross(concrete, j, 0.3, [[0.448, 16.8], [0.505, 16.8], [0.505, 24.8], [0.448, 24.8]], true)
  // Stairs: a concrete flight along each second ray, just proud of the seats.
  const stair = (j: number, s0: number, z0: number, s1: number, z1: number, back = false, hw = 0.6) => {
    const a = TJ[((j % M) + M) % M], e: V3 = [-Math.sin(a), Math.cos(a), 0], A = B(j, s0, z0), C = B(j, s1, z1), dn: V3 = [0, 0, -1.6]
    const t = [add3(A, e, -hw), add3(A, e, hw), add3(C, e, hw), add3(C, e, -hw)]
    quad(concrete, t, [0, 0, 1])
    for (const [x, y, g] of [[0, 3, -1], [1, 2, 1]]) quad(concrete, [t[x], t[y], add3(t[y], dn), add3(t[x], dn)], [e[0] * g, e[1] * g, 0])
    quad(concrete, [t[0], t[1], add3(t[1], dn), add3(t[0], dn)], [-Math.cos(a), -Math.sin(a), 0])
    if (back) quad(concrete, [t[3], t[2], add3(t[2], dn), add3(t[3], dn)], [Math.cos(a), Math.sin(a), 0])
  }
  const west = (j: number) => j >= wA && j <= wB
  for (let j = 0; j < M; j++) {
    const dz = 0.1
    const run = (r: Row[], next?: Row) => { const z = next ?? r[r.length - 1]; stair(j, r[0].s - 0.002, r[0].z + dz, z.s + (next ? 0 : 0.004), z.z + dz, !next) }
    run(low1); run(low2); run(up1.slice(0, cut), west(j) ? undefined : up1[cut])
    if (!west(j)) { run(up1.slice(cut)); run(up2.slice(0, 5), up2[5]) }
    run(up2.slice(5))
  }
  // Mouths of the upper tier's stairs: a concrete box with a dark opening.
  for (let j = 1; j < M; j += 2) {
    if (west(j)) continue
    const a = TJ[j] + 0.02, e: V3 = [-Math.sin(a), Math.cos(a), 0], q = (s0: number, x: number, z: number) => add3(B(j, s0, z), e, x)
    const bo = [q(0.665, -1.6, 32), q(0.665, 1.6, 32), q(0.76, 1.6, 34), q(0.76, -1.6, 34)], to = [q(0.665, -1.6, 36), q(0.665, 1.6, 36), q(0.76, 1.6, 37.6), q(0.76, -1.6, 37.6)]
    hexa(concrete, bo, to, true, 1); quad(dark, [bo[0], bo[1], to[1], to[0]], [-Math.cos(a), -Math.sin(a), 0])
  }
  // White seats scattered through the red and the grey (fixed scatter).
  const spot = (j: number, f: number, r: Row, nx: number) => {
    const a0 = TJ[j], a1 = TJ[(j + 1) % M] + (j === M - 1 ? 2 * Math.PI : 0), g = Math.min(0.1, 0.75 / Math.hypot(...sub3(B(j, r.s, 0), B(j + 1, r.s, 0))))
    const P = (h: number, s0: number, z: number): V3 => { const A = B(j, s0, z), C = B(j + 1, s0, z); return [A[0] + (C[0] - A[0]) * h, A[1] + (C[1] - A[1]) * h, z] }
    const m = (a0 + a1) / 2, y: V3 = [-Math.cos(m), -Math.sin(m), 0], ds = -0.0011, z = r.z + 0.048, b = r.s + (nx - r.s) * 0.45
    const q = [P(f - g, r.s + ds, r.z - 0.35), P(f + g, r.s + ds, r.z - 0.35), P(f + g, r.s + ds, z), P(f - g, r.s + ds, z)], u = [P(f - g, b, r.z - 0.03), P(f + g, b, r.z - 0.03)]
    const n0 = unit3(add3(y, [0, 0, 0.3])), n1: V3 = unit3(add3([0, 0, 1], y, 0.3))
    quad(white, q, y, [n0, n0, n1, n1]); quad(white, [q[3], q[2], u[1], u[0]], [0, 0, 1], [n1, n1, n1, n1])
    if (r.z < L2) for (const [k, l, e] of [[3, 0, -1], [2, 1, 1]]) { const n: V3 = [-Math.sin(m) * e, Math.cos(m) * e, 0]; white.tri(q[k], u[l], [q[k][0], q[k][1], r.z - 0.03], undefined, undefined, undefined, [n, n, n]) } // its open ends, which show in the lower tier
  }
  const scatter = (rows: Row[], id: number, dens: number, ok: (j: number) => boolean) => rows.forEach((r, i) => { if (i === rows.length - 1) return; for (let j = 0; j < M; j++) for (let c = 0; c < 4; c++) if (ok(j) && hash(j + id * 200, i, c) < dens) spot(j, 0.2 + c * 0.17 + 0.09 * hash(j, i + id * 40, c + 7), r, rows[i + 1].s) })
  const isRed = (j: number) => (j >= ends && j < half - ends) || (j >= half + ends && j < M - ends)
  scatter(low1, 1, 0.15, isRed); scatter(low2, 2, 0.15, isRed)
  scatter(up1.slice(0, cut), 3, 0.055, () => true); scatter(up1.slice(cut), 4, 0.055, (j) => (j >= EB && j < wA) || (j >= wB && j < M - EB))
  scatter(up2.slice(0, 5), 5, 0.055, (j) => j < wA || j >= wB); scatter(up2.slice(5), 6, 0.055, () => true)
  // Tunnel mouth behind the north goal and the two video walls at the ends.
  for (const y of [1]) {
    hexa(concrete, [[-4, 67.4 * y, 0], [4, 67.4 * y, 0], [4, 72 * y, 0], [-4, 72 * y, 0]], [[-4, 67.4 * y, 5], [4, 67.4 * y, 5], [4, 72 * y, 5.6], [-4, 72 * y, 5.6]])
    quad(dark, [[-3.2, 67.3 * y, 0.2], [3.2, 67.3 * y, 0.2], [3.2, 67.3 * y, 3.6], [-3.2, 67.3 * y, 3.6]], [0, -y, 0])
  }
  for (const y of [-1, 1]) {
    const bxz = (p: Part, x: number, y0: number, y1: number, z0: number, z1: number) => { const o: [number, number][] = [[-x, y0 * y], [x, y0 * y], [x, y1 * y], [-x, y1 * y]]; hexa(p, o.map(([a, b]): V3 => [a, b, z0]), o.map(([a, b]): V3 => [a, b, z1]), true) }
    bxz(concrete, 10.4, 109, 110.6, 41.6, 48.4); bxz(win, 9.9, 108.9, 109.5, 42.1, 47.9)
    for (const x of [-7, 7]) rod(concrete, [x, 110 * y, 41.7], [x, 110 * y, 38], 0.35)
  }

  // --- The outside: the bare stepped underside of the upper tier with its two
  // ring beams, the open promenade, the dark parapet, the ramp level below.
  const ex: [number, number, Part | null][] = [[11.8, 46.9, concrete], [11.8, 47.7, concrete], [10.2, 47.7, concrete], [10.2, 44.4, concrete], [8.2, 44.4, concrete], [8.2, 42.4, concrete], [11.4, 42.4, concrete]]
  let d = 11.4, z = 42.4
  const soff = (n: number, d1: number, z1: number) => { const dd = (d1 - d) / n, dz = (z1 - z) / n; for (let i = 0; i < n; i++) { ex.push([d, (z += dz), grey]); ex.push([(d += dd), z, grey]) } }
  ex.pop(); ex.push([d, z, grey]); soff(2, 15.4, 38.4)
  ex.push([13.9, 38.4, concrete], [13.9, 36.2, concrete], [17, 36.2, grey]); d = 17; z = 36.2
  soff(4, 23, 29.4); ex[ex.length - 1][2] = concrete
  ex.push([23, 25, concrete], [8.9, 25, concrete], [8.9, 26, concrete], [8.4, 26, concrete], [8.4, 24.9, dark], [8.3, 24.9, dark], [8.3, 22.8, dark], [9, 22.8, dark], [20, 22.8, win], [20, 13, dark], [9, 13, concrete], [9, 13.4, concrete], [8.4, 13.4, concrete], [8.4, 11, concrete], [11.5, 11, dark], [11.5, 0, null])
  rings(ex)
  for (let k = 0; k < NC; k++) {
    // the column: a narrow deep blade, leaning in as it rises, its head sweeping out to the fascia
    blade(concrete, k, 1.15, [[0, 6.4, 11.1], [25, 7.7, 11.4], [36.5, 8.4, 11.8], [40, 7.3, 12], [43, 4.6, 11.8], [46.4, 2.1, 11]])
    // the raking frame of the upper tier behind it
    blade(concrete, k, 0.8, [[29, 19.6, 23], [36, 14.6, 17.4], [42.6, 10.6, 11.4]])
    // the ramps: seen falling to the entrance on the east side, elsewhere estimated
    const saw = (i: number) => { const m = Math.abs(((i + NC / 2) % NC) - NC / 2), u = ((m * 7) / NC) % 1; return 14.6 + 6.6 * (1 - Math.abs(1 - 2 * u)) }
    const z0 = saw(k), z1 = saw(k + 1), o = add3([nrm[k][0], nrm[k][1], 0], [nrm[w(k + 1)][0], nrm[w(k + 1)][1], 0]) // its ends run into the columns
    const edge = (d: number, h: number): [V3, V3] => [F(k, d, 0, z0 + h), F(k + 1, d, 0, z1 + h)], sides: [[V3, V3], [V3, V3], V3][] = [[edge(10.4, 0), edge(10.4, 1.3), o], [edge(10.4, 1.3), edge(11, 1.3), [0, 0, 1]], [edge(11, 1.3), edge(11, 0.4), [-o[0], -o[1], 0]], [edge(11, 0.4), edge(14.5, 0.4), [0, 0, 1]], [edge(14.5, 0.4), edge(10.4, 0), [0, 0, -1]]]
    for (const [a, b, n] of sides) quad(concrete, [a[0], a[1], b[1], b[0]], n)
  }
  const east = (i: number) => (i + NC) % NC
  for (const i of [-2, -1, 0, 1]) { // the glazed gallery over the entrance
    span(white, east(i), 8.7, 9.6, [18.9, 22.75], [18.9, 22.75], 0.58, 0.58)
    span(win, east(i), 8.6, 9.2, [19.5, 22.2], [19.5, 22.2], 1.1, 1.1)
    for (const f of [0.25, 0.5, 0.75]) rod(dark, mid4(F(i, 8.6, 0, 19.5), F(i + 1, 8.6, 0, 19.5), f), mid4(F(i, 8.6, 0, 22.2), F(i + 1, 8.6, 0, 22.2), f), 0.12)
  }
  for (const i of [-9, -8, -7, -6, -5, -4, -3, 2, 3, 4, 5, 6, 7, 8]) span(white, east(i), 7.6, 9.4, [9.5, 11.3], [9.5, 11.3], 0.6, 0.6)
  for (const i of [6, 7, 8]) for (const [a, b] of [[13, 21.5], [21.5, 13]]) rod(concrete, F(i, 10, 0.4, a), F(i + 1, 10, -0.4, b), 0.4)

  // --- The red membrane: a panel to each bay, each lapping the next along a
  // slanting fold, under a plain rim; a red back, open to the roof behind.
  const df = (zz: number) => ((53 - zz) / 7) * 1.6
  for (let k = 0; k < NC; k++) {
    const P = (kk: number, half: number, lift: number, zz: number): V3 => half ? mid3(F(kk, df(zz) + lift, 0, zz), F(kk + 1, df(zz) + lift, 0, zz)) : F(kk, df(zz) + lift, 0, zz)
    const a = P(k - 1, 1, 0.06, 46.3), b = P(k, 1, 0.42, 46.3), c = P(k + 1, 0, 0.42, 52.3), e = P(k, 0, 0.06, 52.3), a2 = P(k - 1, 1, 0.42, 46.3), e2 = P(k, 0, 0.42, 52.3)
    // split the foot at the column so that it follows the ring
    const m = F(k, df(46.3) + 0.24, 0, 46.3)
    red.tri(a, m, e); red.tri(m, b, e); red.tri(b, c, e)
    quad(red, [a, e, e2, a2], sub3(F(k, 0, -1, 0), F(k, 0, 0, 0)))
  }
  rings([[0.75, 53, red], [0, 53, red], [df(52.3), 52.3, red], [0.92, 52.3, null]])
  rings([[2.38, 46.45, red], [df(46.3), 46.45, red], [df(46), 46, red], [2.5, 46, red], [2.38, 46.45, null]])
  rings([[2.5, 46, red], [0.75, 53, null]])

  // --- The roof: a low deck inside the fascia, open to the sky between, with
  // purlins, the radial trusses (white and dark in turn) and the inner edge.
  const RD: [number, number][] = [[0, 47.2], [0.35, 48.9], [0.7, 50.2], [1, 51]]
  const din = TC.map((_, k) => { // how deep the opening lies along each column's ray
    let a = 20, b = 70; for (let i = 0; i < 40; i++) { const m = (a + b) / 2, q = F(k, m, 0, 0), g = Math.atan2(q[1], q[0]); if (Math.hypot(q[0], q[1]) > RI(g)) a = m; else b = m } return a })
  const Rf = (k: number, f: number, dz: number): V3 => { let i = 0; while (i < 2 && f > RD[i + 1][0]) i++; const zz = RD[i][1] + ((f - RD[i][0]) / (RD[i + 1][0] - RD[i][0])) * (RD[i + 1][1] - RD[i][1]); return F(k, din[w(k)] + (4.6 - din[w(k)]) * f, 0, zz + dz) }
  const sheet = (p: Part, f0: number, z0: number, f1: number, z1: number, h: V3 | 1 | -1) => { for (let k = 0; k < NC; k++) { const o = nrm[k], v: V3 = h === 1 ? [o[0], o[1], 0] : h === -1 ? [-o[0], -o[1], 0] : h; const N = (kk: number): V3 => (h === 1 ? [nrm[w(kk)][0], nrm[w(kk)][1], 0] : h === -1 ? [-nrm[w(kk)][0], -nrm[w(kk)][1], 0] : unit3(h)); quad(p, [Rf(k, f0, z0), Rf(k + 1, f0, z0), Rf(k + 1, f1, z1), Rf(k, f1, z1)], v, [N(k), N(k + 1), N(k + 1), N(k)]) } }
  const up: V3 = [0, 0, 1], dn: V3 = [0, 0, -1]
  for (let i = 0; i < 3; i++) { sheet(concrete, RD[i][0], 0, RD[i + 1][0], 0, up); sheet(dark, RD[i][0], i ? -0.7 : -2.7, RD[i + 1][0], -0.7, dn) }
  sheet(concrete, 0, -2.7, 0, 0.3, -1); sheet(concrete, 0, 0.3, 0.02, 0.3, up); sheet(concrete, 0.02, 0.3, 0.02, 0, 1); sheet(concrete, 1, -0.7, 1, 0, 1)
  for (const f of [0.13, 0.27, 0.41, 0.55, 0.71, 0.86]) for (const e of [-1, 1]) for (let k = 0; k < NC; k++) quad(dark, [Rf(k, f + e * 0.007, -0.05), Rf(k + 1, f + e * 0.007, -0.05), Rf(k + 1, f, 0.38), Rf(k, f, 0.38)], add3([nrm[k][0] * e, nrm[k][1] * e, 0], up), [k, k + 1, k + 1, k].map((x) => add3([nrm[w(x)][0] * e, nrm[w(x)][1] * e, 0], up)))
  for (let k = 0; k < NC; k++) {
    const p = k % 2 ? dark : white, h = (f: number) => 1.5 + 0.9 * f, top = (f: number) => Rf(k, f, h(f)), r = k % 2 ? 0.2 : 0.26
    rod(p, Rf(k, 0.02, 0.2), top(0.1), r, -1); rod(p, top(0.09), top(0.5), r, -1); rod(p, top(0.5), top(0.965), r, 1)
    const n = 8; for (let i = 0; i < n; i++) { const f0 = 0.1 + (0.86 * i) / n, f1 = 0.1 + (0.86 * (i + 1)) / n; const e = (i >> 1) % 2 ? 0.9 : -0.9, foot = (f: number) => add3(Rf(k, f, -0.1), sub3(F(k, 0, e, 0), F(k, 0, 0, 0))); rod(p, i % 2 ? foot(f0) : top(f0), i % 2 ? top(f1) : foot(f1), r * 0.8) }
    for (const e of [-1.5, 1.5]) rod(p, top(0.96), F(k, 3.4, e, 46.2), r) // the A-frame down to the column's head
    const g0 = Rf(k, 0.012, 0), g1 = Rf(k + 1, 0.012, 0), gl = Math.hypot(g1[0] - g0[0], g1[1] - g0[1]), gx = (g1[0] - g0[0]) / gl, gy = (g1[1] - g0[1]) / gl
    const L = (dd: number, x: number, zz: number): V3 => [g0[0] + gx * x - gy * dd, g0[1] + gy * x + gx * dd, zz] // along the opening's edge
    for (const x of [gl * 0.35, gl * 0.65]) lamp.lens(L(0.1, x - 0.58, 47.95), L(0.1, x + 0.58, 47.95), 0.86, [-gy, gx, 0])
    for (const x of [gl * 0.35, gl * 0.65]) hexa(white, [L(-0.2, x - 0.7, 47.4), L(-0.2, x + 0.7, 47.4), L(0.1, x + 0.7, 47.4), L(0.1, x - 0.7, 47.4)], [L(-0.2, x - 0.7, 48.7), L(-0.2, x + 0.7, 48.7), L(0.1, x + 0.7, 48.5), L(0.1, x - 0.7, 48.5)]) // floodlights
  }

  const bowl = (q: V3) => q[2] < 47.5
  return [
    { part: concrete, material: finish('azteca-concrete', 0xd9d5cc) },
    { part: red, material: { ...finish('azteca-red', 0xc8453c), floodlight: (_q: V3, n: V3) => (n[2] > 0.7 ? 0.35 : 0.7) } },
    { part: grey, material: { ...finish('azteca-seats', 0x70747b), floodlight: (q: V3, n: V3) => (!bowl(q) || n[2] < 0 ? 0.12 : n[2] > 0.3 ? 0.6 : 0.4) } },
    { part: white, material: PALETTE.trim },
    { part: dark, material: finish('azteca-dark', 0x474b52) },
    { part: win, material: { ...PALETTE.window, color: 0x55606b } },
    { part: lamp, material: FLOODLIGHT },
  ]
}

if (import.meta.main) {
  const parts = build()
  for (const { part, material } of parts) console.log(material.name.padEnd(18), part.triangles)
  await save('mexico-city-estadio-azteca', 'Estadio Azteca', ANCHOR, BEARING, parts, 6500)
  const fine: { part: Part; material: MaterialSpec }[] = buildDetail(), triangles = fine.reduce((a, x) => a + x.part.triangles, 0)
  for (const { part, material } of fine) console.log(material.name.padEnd(18), part.triangles)
  const glb = writeGlb('Estadio Azteca', fine, { frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING })
  console.log(`detail: ${triangles} triangles, ${glb.length} bytes`)
  if (triangles > 40_000 || glb.length > 1_500_000) throw new Error('detail budget exceeded')
  await Bun.write(new URL('../models/mexico-city-estadio-azteca.detail.glb', import.meta.url).pathname, glb)
}
