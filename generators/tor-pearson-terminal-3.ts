/**
 * Toronto Pearson International Airport (YYZ): Terminal 3 — the 1991
 * terminal (Trillium Terminal, by Scott Associates and B+H) with its
 * curved Departures hall under a long barrel vault, glazed on the landside
 * half and metal on the airside half, sweeping up toward its east end where
 * its overhanging edge curves up over the glazed apse, the glazed east end, the steel
 * lattice lift towers over the landside front, the cable-stayed departures
 * canopy along the curb, and its three piers (the north pier, the
 * south-west A/B pier and the south B/C pier with its rounded end) —
 * procedural, CC0-1.0, no textures.
 *
 *   bun generators/tor-pearson-terminal-3.ts
 *
 * Writes models/tor-pearson-terminal-3.glb (low) and .detail.glb (finer
 * vault, mullions, the vault's glazing bars, the canopy's masts with their
 * stays, the lattice towers' bracing, every jet-bridge leg), and
 * models/tor-pearson-terminal-3-b-gates.glb: the separate commuter gate
 * building (gates B1a-B5) 150 m west of the south-west pier, the second
 * outer way of the same OSM multipolygon. It uses the kit in
 * tor-pearson-terminal-1.ts.
 *
 * Placement `elevation` 37.9 (a terrain defect, not a plinth): Mapterhorn
 * here is a surface model that keeps buildings and has a false trench about
 * 38-45 m deep along the hall's landside front, 0-15 m inside the outline
 * (grid round -79.62019, 43.68586). The map's fill never raises ground, so at
 * elevation 0 the model would sink 37.7 m into it. 37.9 puts y = 0 on the
 * apron (the apron reads 37.5-38.3 m over the trench's floor), base check
 * ok. The cost: a positive elevation turns the fill off, so the surface
 * model's own copy of the terminal (up to about 5 m over the pier roofs in
 * places) and its lift towers show through about 30% of the roof area, and
 * the trench shows as a gap under the curb edge. Fix the terrain and set it
 * back to 0.
 *
 * Map frame: x east, y north, z up, metres, bearing 0. Anchor = centroid of
 * the main outer way/4929263 (-79.6206897, 43.6851409); the B gates'
 * anchor is the centroid of way/659684390 (-79.6266835, 43.6867460).
 * y = 0 is the apron (Mapterhorn reads the site flat within 2 m); the
 * departures curb is an elevated road, not part of the building.
 *
 * Identity (photos): the hall's long curved vault rising well over the flat
 * two-level piers; glass over its landside half (the glazed barrel seen
 * from the curb and from inside), grey metal over the airside half; the
 * glazed east end; two open steel lattice towers standing over the hall's
 * landside front, glazed boxes in white frames under pyramid caps; the
 * rounded glass apse at the hall's east end; the white masts and stays of the curb canopy; pale walls,
 * green-tinted glass, white fascias; jet bridges all round.
 *
 * Evidence
 * - OSM: relation/8883468 (aeroway=terminal, building=transportation,
 *   "Terminal 3", Q56240216): outer way/4929263 (the terminal and its
 *   piers) and outer way/659684390 (the B1a-B5 gate building, with
 *   building:part way/246253805 and way/640335532 inside it); 51
 *   aeroway=jet_bridge ways; gate refs A6-A16, B17-B41, C30-C36, B1a-B5.
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   MJK46760_Toronto_Pearson,_Terminal_3.jpg, Martin Kraft, CC BY-SA 3.0
 *     (from the apron to the south-east: the vault over the piers, the
 *     glazed east end, the lattice towers, green glass);
 *   Toronto_Pearson_22588033614.jpg and Toronto_Pearson_22588040804.jpg,
 *     Jeff Hitchcock, CC BY 2.0 (the departures curb: the canopy's masts
 *     and stays, a lattice tower, the sloping glass of the hall);
 *   Toronto_ON_Airport_Lester-B-Pearson_Terminal-3_2022-09-19.jpg, Milan
 *     Suvajac, CC BY-SA 4.0, and Terminal_3_at_Toronto_Pearson_(54595629185).jpg,
 *     Daniel from Glasgow, CC BY 2.0 (inside the hall: the glazed half of
 *     the barrel vault on white trusses, the solid airside half);
 *   Pearson_Airport_Terminal_3_Tarmac.jpg, MarcusObal, CC BY-SA 3.0, and
 *     Taxiways_outside_Terminal_3,_Pearson_International_Airport_-x_(80612140...).jpg,
 *     Geo Swan, CC0 (the piers from the apron: two glazed levels, the
 *     fascia, jet bridges).
 *   No open lidar in Canada (docs/evidence.md): heights are photo-scaled.
 * - Heights (photo-scaled in the Kraft photo, piers taken as two levels,
 *   14.5 m to the fascia top): the hall's eaves 15.5 and crest 24 at the
 *   west end, rising to 18.8 and 30.5 at the east end, the overhang's
 *   leading edge 3 m higher again; 5 m airside and 3 m landside overhangs
 *   with white fascias; the lattice towers 34 and 28; the curb canopy
 *   13.5 m (about 6 m over the elevated departures road), its masts 28 m.
 * Estimated: the vault's plan (the hall band between the landside front,
 *   fitted to OSM as an arc of radius 275 m within 5 m, and 60 m in); the
 *   lattice towers' places (behind the hall's front, east of centre, as in
 *   the Kraft photo; not mapped in OSM); the canopy's width and mast
 *   spacing; jet-bridge floor 4.5 m; the B gate building's height (one
 *   glazed level over the apron, 9 m; no photo).
 * Left out: the Terminal Link guideway and station, the garage and the
 *   Sheraton (separate buildings), the departures road.
 * Doubts: no licensed photo shows the north pier or the B gate building;
 *   both are drawn like the other piers. The glass pyramid skylight seen in
 *   the Kraft photo is not placed (its position in plan is unknown).
 */
import { Part, type V3, type MaterialSpec } from './mesh'
import { PALETTE, finish } from './palette'
import { clean, cap, walls, lathe, type XY } from './clt-terminal'
import { surface, bandRow, writeModel, newParts, type Parts } from './la-lax-tom-bradley-terminal'
import { face, outlineBlock, denub, ownBridges, orientedBox, attachedBridges } from './tor-pearson-terminal-1'

export const ANCHOR = { lng: -79.6206897, lat: 43.6851409 }
export const ANCHOR_B = { lng: -79.6266835, lat: 43.686746 }
export const BEARING = 0

/** Centre and radius of the landside front's arc (fitted to OSM). */
const C: XY = [196.0, 310.7]
const RF = 275.5, R0 = 281, R1 = 341, A0 = -160, A1 = -87
const pol = (r: number, a: number): XY => [C[0] + r * Math.cos((a * Math.PI) / 180), C[1] + r * Math.sin((a * Math.PI) / 180)]
const P3 = (r: number, a: number, z: number): V3 => { const [x, y] = pol(r, a); return [x, y, z] }
const Z_PIER = 14.5, Z_EAVE = 15.5, Z_CREST = 24, Z_JB = 4.5, RM = (R0 + R1) / 2
const rad = (a: number) => (a * Math.PI) / 180
/** How far along the hall, west (0) to east (1). */
const along = (a: number) => (a - A0) / (A1 - A0)
/** The roof's rise toward the east: the vault sweeps up to the apse (Kraft photo). */
const lift = (t: number) => 6.5 * Math.pow(Math.max(0, Math.min(1.25, t)), 2.2)
const OH_AIR = 5, OH_LAND = 3, A_END = A1 + 3.4
/** Roof height at radius r and angle a; past the walls the roof runs on, dipping, as the overhang. */
function zr(r: number, a = A0): number {
  const L = lift(along(a)), e = Z_EAVE + 0.5 * L, c = Z_CREST + L
  if (r > R1) return e - 0.25 * (r - R1)
  if (r < R0) return e - 0.25 * (R0 - r)
  return e + (c - e) * Math.sin(Math.PI * ((r - R0) / (R1 - R0)))
}

function hall(P: Parts, G: Part, detail: boolean) {
  const nu = detail ? 12 : 6, nv = detail ? 44 : 18
  const ang = (v: number) => A0 + (A1 - A0) * v
  // the end overhang beyond the glazed end, its leading edge curving up a further 3 m
  const angE = (v: number) => A1 + (A_END - A1) * v
  const zEnd = (r: number, v: number) => zr(r, A1) + 3 * v * v * Math.sin(Math.PI * ((r - (R0 - OH_LAND)) / (R1 + OH_AIR - R0 + OH_LAND)))
  // the barrel: glass over the landside half, metal over the airside half and both overhangs
  surface(G, (u, v) => { const r = R0 + (RM - R0) * u; return P3(r, ang(v), zr(r, ang(v))) }, nu, nv)
  surface(P.roof, (u, v) => { const r = RM + (R1 + OH_AIR - RM) * u; return P3(r, ang(v), zr(r, ang(v))) }, nu + 2, nv)
  surface(P.roof, (u, v) => { const r = R0 - OH_LAND + OH_LAND * u; return P3(r, ang(v), zr(r, ang(v))) }, 1, nv)
  surface(P.roof, (u, v) => { const r = R0 - OH_LAND + (R1 + OH_AIR - R0 + OH_LAND) * u; return P3(r, angE(v), zEnd(r, v)) }, nu * 2 + 2, detail ? 4 : 2)
  // soffits (facing down) and a white fascia round the overhangs' edges
  const T = 1.0
  surface(P.flat, (u, v) => { const r = R1 + OH_AIR * u; return P3(r, ang(v), zr(r, ang(v)) - T) }, 1, nv, false)
  surface(P.flat, (u, v) => { const r = R0 - OH_LAND * u; return P3(r, ang(v), zr(r, ang(v)) - T) }, 1, nv, false)
  surface(P.flat, (u, v) => { const r = R0 - OH_LAND + (R1 + OH_AIR - R0 + OH_LAND) * u; return P3(r, angE(v), zEnd(r, v) - T) }, nu * 2 + 2, detail ? 4 : 2, false)
  for (let j = 0; j < nv; j++) {
    const a = ang(j / nv), b = ang((j + 1) / nv), m = rad((a + b) / 2)
    for (const [r, sg] of [[R1 + OH_AIR, 1], [R0 - OH_LAND, -1]] as [number, number][]) {
      const n: V3 = [Math.cos(m) * sg, Math.sin(m) * sg, 0]
      face(P.trim, [P3(r, a, zr(r, a) - T), P3(r, b, zr(r, b) - T), P3(r, b, zr(r, b) + 0.05), P3(r, a, zr(r, a) + 0.05)], n)
    }
  }
  { // the leading edge at the east end
    const n2 = nu * 2 + 2, mE = rad(A_END), t: V3 = [-Math.sin(mE), Math.cos(mE), 0.15]
    for (let i = 0; i < n2; i++) {
      const ra = R0 - OH_LAND + ((R1 + OH_AIR - R0 + OH_LAND) * i) / n2, rb = R0 - OH_LAND + ((R1 + OH_AIR - R0 + OH_LAND) * (i + 1)) / n2
      face(P.trim, [P3(ra, A_END, zEnd(ra, 1) - T), P3(rb, A_END, zEnd(rb, 1) - T), P3(rb, A_END, zEnd(rb, 1) + 0.05), P3(ra, A_END, zEnd(ra, 1) + 0.05)], t)
    }
    for (const [r, sg] of [[R1 + OH_AIR, 1], [R0 - OH_LAND, -1]] as [number, number][]) for (let j = 0; j < (detail ? 4 : 2); j++) {
      const v0 = j / (detail ? 4 : 2), v1 = (j + 1) / (detail ? 4 : 2), m = rad(angE((v0 + v1) / 2)), n: V3 = [Math.cos(m) * sg, Math.sin(m) * sg, 0]
      face(P.trim, [P3(r, angE(v0), zEnd(r, v0) - T), P3(r, angE(v1), zEnd(r, v1) - T), P3(r, angE(v1), zEnd(r, v1) + 0.05), P3(r, angE(v0), zEnd(r, v0) + 0.05)], n)
    }
  }
  // the walls under the eaves, down to the pier roof, both sides
  for (let j = 0; j < nv; j++) {
    const a = ang(j / nv), b = ang((j + 1) / nv), m = rad((a + b) / 2)
    const nIn: V3 = [-Math.cos(m), -Math.sin(m), 0], nOut: V3 = [Math.cos(m), Math.sin(m), 0]
    face(P.wall, [P3(R0, a, Z_PIER), P3(R0, b, Z_PIER), P3(R0, b, zr(R0, b)), P3(R0, a, zr(R0, a))], nIn)
    face(P.wall, [P3(R1, a, Z_PIER), P3(R1, b, Z_PIER), P3(R1, b, zr(R1, b)), P3(R1, a, zr(R1, a))], nOut)
    face(P.win, [P3(R1 + 0.06, a, Z_PIER + 0.4), P3(R1 + 0.06, b, Z_PIER + 0.4), P3(R1 + 0.06, b, zr(R1, b) - 1.6), P3(R1 + 0.06, a, zr(R1, a) - 1.6)], nOut)
  }
  // the west end wall under the arch
  {
    const t: V3 = [Math.sin(rad(A0)), -Math.cos(rad(A0)), 0], steps = detail ? 12 : 6
    for (let i = 0; i < steps; i++) {
      const ra = R0 - OH_LAND + ((R1 + OH_AIR - R0 + OH_LAND) * i) / steps, rb = R0 - OH_LAND + ((R1 + OH_AIR - R0 + OH_LAND) * (i + 1)) / steps
      const c0 = Math.min(R1, Math.max(R0, ra)), c1 = Math.min(R1, Math.max(R0, rb))
      if (c1 > c0) face(P.wall, [P3(c0, A0, Z_PIER), P3(c1, A0, Z_PIER), P3(c1, A0, zr(c1, A0)), P3(c0, A0, zr(c0, A0))], t)
      face(P.trim, [P3(ra, A0, zr(ra, A0) - T), P3(rb, A0, zr(rb, A0) - T), P3(rb, A0, zr(rb, A0) + 0.05), P3(ra, A0, zr(ra, A0) + 0.05)], t)
    }
  }
  // the east end: a rounded glass apse bulging out of the barrel's end under the
  // overhang, from its arch down to the pier roof, 14 m out at the middle
  {
    const D = 14, nu2 = detail ? 16 : 8, nv2 = detail ? 6 : 3, m = rad(A1), t: XY = [-Math.sin(m), Math.cos(m)]
    surface(G, (u, v) => {
      const r = R0 + (R1 - R0) * u, [x, y] = pol(r, A1), out = D * Math.sin(Math.PI * u) * Math.sin((Math.PI / 2) * v), zt = zr(r, A1) - T
      return [x + t[0] * out, y + t[1] * out, zt + (Z_PIER - zt) * (1 - Math.cos((Math.PI / 2) * v))]
    }, nu2, nv2)
  }
  // white trusses over the glass every 12 m (the detail model's glazing bars every 4 m), a ridge cap
  const nb = detail ? 54 : 18
  for (let k = 1; k < nb; k++) {
    const a = ang(k / nb), w = (detail ? 0.18 : 0.35) / (RM * Math.PI / 180), n6 = 6
    for (let i = 0; i < n6; i++) {
      const ra = R0 + ((RM + 2 - R0) * i) / n6, rb = R0 + ((RM + 2 - R0) * (i + 1)) / n6
      face(P.trim, [P3(ra, a - w, zr(ra, a) + 0.12), P3(rb, a - w, zr(rb, a) + 0.12), P3(rb, a + w, zr(rb, a) + 0.12), P3(ra, a + w, zr(ra, a) + 0.12)], [0, 0, 1])
    }
  }
  surface(P.trim, (u, v) => { const r = RM - 1.2 + 2.4 * u; return P3(r, ang(v), zr(r, ang(v)) + 0.1) }, 1, nv)
}

/** An open steel lattice lift tower: corner posts, rings, a glass core, a pyramid cap. */
function latticeTower(P: Parts, G: Part, c: XY, u: XY, h: number, detail: boolean) {
  const s = 5.5, v: XY = [-u[1], u[0]], post = detail ? 0.4 : 0.6
  const at = (p: number, q: number): XY => [c[0] + u[0] * p + v[0] * q, c[1] + u[1] * p + v[1] * q]
  for (const [p, q] of [[-s, -s], [s, -s], [s, s], [-s, s]]) orientedBox(P.trim, P.trim, at(p, q), u, post, post, 0, h)
  orientedBox(G, G, c, u, s - 0.3, s - 0.3, 0, h - 0.5) // the glazed lift enclosure inside the frame
  for (let z = detail ? 6 : 9; z < h - 1; z += detail ? 6 : 9) for (const [p, q, l, w] of [[0, -s, s, 0.2], [0, s, s, 0.2], [-s, 0, 0.2, s], [s, 0, 0.2, s]]) orientedBox(P.trim, P.trim, at(p, q), u, l + 0.2, w + 0.2, z - 0.25, z + 0.25)
  if (detail) for (let z = 0; z < h - 6; z += 6) for (const [p, q] of [[0, -s], [0, s]]) { // cross bracing on two faces
    const A: V3 = [...at(p - s, q), z] as V3, B: V3 = [...at(p + s, q), z + 6] as V3, nn: V3 = [v[0] * Math.sign(q), v[1] * Math.sign(q), 0]
    face(P.trim, [A, [A[0] + u[0] * 0.4, A[1] + u[1] * 0.4, A[2]], [B[0], B[1], B[2]], [B[0] - u[0] * 0.4, B[1] - u[1] * 0.4, B[2]]], nn)
  }
  const top: V3 = [c[0], c[1], h + 3.5], ring = [at(-s - 0.4, -s - 0.4), at(s + 0.4, -s - 0.4), at(s + 0.4, s + 0.4), at(-s - 0.4, s + 0.4)]
  for (let i = 0; i < 4; i++) {
    const a = ring[i], b = ring[(i + 1) % 4], mx = (a[0] + b[0]) / 2 - c[0], my = (a[1] + b[1]) / 2 - c[1], l = Math.hypot(mx, my)
    face(P.roof, [[a[0], a[1], h], [b[0], b[1], h], top], [mx / l, my / l, 1.2])
  }
  face(P.roof, ring.map(([x, y]) => [x, y, h] as V3).reverse(), [0, 0, -1])
}

/** The departures canopy along the curb, outside the landside front, with its masts (and stays, detail). */
function curbCanopy(P: Parts, detail: boolean) {
  const r0 = RF - 13, r1 = RF - 0.5, a0 = -163, a1 = -92, nv = detail ? 36 : 14, z = 13.5
  surface(P.trim, (u, v) => { const r = r0 + (r1 - r0) * u; return P3(r, a0 + (a1 - a0) * v, z + 1.4 * u) }, 1, nv)
  surface(P.flat, (u, v) => { const r = r0 + (r1 - r0) * u; return P3(r, a0 + (a1 - a0) * v, z + 1.4 * u - 0.6) }, 1, nv, false)
  for (let j = 0; j < nv; j++) {
    const a = a0 + ((a1 - a0) * j) / nv, b = a0 + ((a1 - a0) * (j + 1)) / nv, m = rad((a + b) / 2)
    face(P.trim, [P3(r0, a, z - 0.6), P3(r0, b, z - 0.6), P3(r0, b, z), P3(r0, a, z)], [-Math.cos(m), -Math.sin(m), 0])
  }
  for (const k of [0, 1, 2]) for (const sg of [-1, 1]) { const a = sg < 0 ? a0 : a1, rr = r0 + ((r1 - r0) * k) / 2, n: V3 = [-Math.sin(rad(a)) * sg, Math.cos(rad(a)) * sg, 0]; if (k < 2) face(P.trim, [P3(rr, a, z - 0.6 + 0.7 * k), P3(r0 + ((r1 - r0) * (k + 1)) / 2, a, z - 0.6 + 0.7 * (k + 1)), P3(r0 + ((r1 - r0) * (k + 1)) / 2, a, z + 0.7 * (k + 1)), P3(rr, a, z + 0.7 * k)], n) }
  // the masts, every 6 degrees (about 29 m), on the curb edge, and their stays
  for (let a = a0 + 3; a < a1; a += 6) {
    const [x, y] = pol(r0 + 4, a)
    lathe(P.trim, x, y, [[0.01, 0], [detail ? 0.35 : 0.55, 0], [detail ? 0.3 : 0.5, 28], [0.01, 28]], detail ? 8 : 5)
    if (detail) for (const da of [-2.4, 2.4]) {
      const [ex, ey] = pol(r0 + 1, a + da), [fx, fy] = pol(r1 - 1, a + da * 0.5)
      for (const [qx, qy, qz] of [[ex, ey, z + 0.2], [fx, fy, z + 1.2]]) {
        const A: V3 = [x, y, 27.5], B: V3 = [qx, qy, qz], dx = B[0] - A[0], dy = B[1] - A[1], l = Math.hypot(dx, dy) || 1, n: V3 = [-dy / l, dx / l, 0.2]
        face(P.trim, [A, [A[0] + n[0] * 0.1, A[1] + n[1] * 0.1, A[2]], [B[0] + n[0] * 0.1, B[1] + n[1] * 0.1, B[2]], B], n)
      }
    }
  }
}

export function build(detail: boolean) {
  const P = newParts(), G = new Part()
  const T = detail ? clean(T3, 0.3) : denub(clean(T3, 0.9))
  outlineBlock(P, T, 0, Z_PIER, { glass: [[3.6, 6.8], [8.2, 13.2]], detail, fascia: 1.2, minEdge: detail ? 6 : 14, bay: detail ? 6 : 15 })
  hall(P, G, detail)
  for (const [a, h] of [[-104, 34], [-112, 28]] as [number, number][]) { const m = rad(a); latticeTower(P, G, pol(RF + 6.5, a), [-Math.sin(m), Math.cos(m)], h, detail) }
  curbCanopy(P, detail)
  attachedBridges(P.flat, ownBridges(JB, [T3]), [T], Z_JB, detail)
  return mats(P, G)
}

const mats = (P: Parts, G: Part): Array<{ part: Part; material: MaterialSpec }> => [
  { part: P.roof, material: finish('yyz-t3-roof-silver', 0xcbd0d3, 0.4) },
  { part: P.wall, material: finish('yyz-t3-wall', 0xdcdcd6) },
  { part: P.win, material: { name: 'window', color: 0x638784, roughness: 0.35 } },
  { part: P.flat, material: finish('yyz-t3-roof-flat', 0xa3a8aa) },
  { part: P.trim, material: PALETTE.trim },
  { part: G, material: { ...PALETTE.glass, color: 0x8db5bb } },
]

/** The B1a-B5 gate building: one glazed level over the apron, a fascia, its jet bridges; in its own frame. */
export function buildB(detail: boolean) {
  const P = newParts(), G = new Part()
  const T = clean(TB.map(([x, y]) => [x + TB_OFF[0], y + TB_OFF[1]] as XY), detail ? 0.3 : 0.6)
  outlineBlock(P, T, 0, 9, { glass: [[3.4, 7.6]], detail, fascia: 1.0, minEdge: detail ? 5 : 9, bay: detail ? 5 : 9 })
  attachedBridges(P.flat, ownBridges(JB.map((l) => l.map(([x, y]) => [x + TB_OFF[0], y + TB_OFF[1]] as XY)), [T]), [T], Z_JB, detail)
  void cap; void walls; void bandRow
  return mats(P, G)
}

/** The B gate building in its own frame: minus its centroid in the main frame. */
const TB_OFF: XY = [482.5, -177.5]

// ---------------------------------------------------------------------------
// OSM geometry in the main frame (the OSM API map call, simplified to 0.4 m)

// way/4929263: 213 vertices
export const T3: XY[] = [[-104.1, 272.4], [-106.5, 309.4], [-106.3, 320.6], [-103.6, 333.3], [-107.1, 333.7], [-117.4, 324.7], [-114.2, 320.7], [-112.2, 320.4], [-112.1, 297.2], [-126.4, 280.7], [-121.0, 243.8], [-126.4, 242.3], [-125.1, 235.6], [-127.3, 234.4], [-128.7, 232.8], [-130.7, 228.8], [-130.5, 225.9], [-142.8, 222.7], [-142.3, 219.7], [-146.1, 218.5], [-150.7, 208.4], [-152.6, 209.2], [-154.0, 208.8], [-155.4, 207.1], [-161.3, 195.7], [-159.3, 190.6], [-162.4, 189.6], [-138.5, 134.4], [-136.0, 135.6], [-134.4, 132.3], [-135.0, 131.8], [-141.8, 91.7], [-140.2, 89.2], [-253.2, 13.0], [-255.1, 15.5], [-290.8, -9.4], [-292.3, -21.2], [-276.2, -43.7], [-264.8, -45.5], [-228.8, -20.6], [-236.1, -10.7], [-102.4, 84.4], [-101.1, 82.2], [-68.8, 77.0], [-67.0, 75.4], [-70.5, 72.7], [-47.0, 50.0], [-32.9, 37.6], [-18.4, 26.0], [3.3, 11.5], [33.9, -5.7], [51.9, -13.9], [54.5, -8.4], [56.1, -9.1], [73.0, -40.3], [74.6, -40.8], [72.2, -48.7], [70.8, -48.2], [62.1, -76.7], [50.6, -73.4], [49.6, -76.3], [61.3, -79.6], [44.9, -133.9], [33.2, -130.5], [32.3, -133.3], [44.0, -136.7], [37.2, -159.7], [25.5, -156.1], [24.6, -158.9], [36.3, -162.5], [17.4, -225.5], [18.8, -225.9], [17.1, -231.6], [10.4, -229.6], [4.8, -234.9], [-2.2, -227.6], [-4.3, -229.6], [2.6, -237.1], [-19.2, -257.4], [-25.5, -251.0], [-32.8, -257.8], [-30.8, -260.0], [-25.5, -255.0], [-21.4, -259.5], [-26.9, -264.7], [-25.9, -269.0], [-27.3, -270.4], [-29.1, -266.0], [-33.9, -270.5], [-31.2, -277.2], [-25.3, -288.7], [-17.1, -300.1], [-9.4, -308.6], [-16.4, -316.0], [-14.4, -318.0], [-7.2, -310.8], [-1.6, -315.7], [7.9, -322.5], [21.4, -329.8], [17.5, -339.9], [20.7, -341.1], [24.4, -331.1], [39.5, -335.5], [47.8, -337.0], [44.8, -370.5], [47.9, -370.8], [50.8, -337.6], [70.3, -337.1], [72.0, -347.2], [74.8, -346.8], [73.0, -336.7], [76.2, -336.6], [75.1, -335.1], [72.2, -333.9], [71.5, -330.4], [74.0, -330.5], [65.6, -300.9], [72.9, -300.2], [72.0, -297.4], [69.2, -297.7], [64.2, -278.8], [62.2, -279.3], [59.2, -266.1], [70.2, -263.4], [68.8, -257.7], [94.4, -251.6], [89.5, -231.6], [81.4, -227.7], [77.8, -228.6], [77.0, -225.5], [67.7, -227.7], [68.4, -230.9], [56.0, -233.6], [60.7, -216.6], [75.0, -221.0], [75.8, -218.1], [61.5, -213.8], [71.1, -182.3], [85.4, -186.5], [86.2, -183.7], [72.1, -179.4], [77.9, -159.4], [92.2, -163.7], [93.1, -160.9], [78.8, -156.6], [94.4, -105.1], [108.7, -109.4], [109.1, -108.1], [109.6, -106.6], [95.3, -102.3], [104.7, -70.9], [124.4, -76.7], [125.2, -73.8], [105.5, -68.0], [108.2, -59.4], [106.6, -58.9], [108.5, -52.7], [109.3, -52.9], [108.9, -54.3], [114.6, -56.0], [115.6, -52.9], [142.5, -38.6], [142.9, -34.8], [152.6, -36.2], [152.2, -40.3], [177.3, -42.4], [177.3, -43.6], [191.4, -43.9], [215.8, -43.3], [230.6, -41.9], [230.3, -39.5], [239.5, -38.4], [237.5, -25.4], [240.1, -22.6], [241.6, -19.2], [241.2, -14.7], [238.8, -10.7], [232.4, -7.5], [229.9, 14.2], [228.6, 14.3], [228.6, 15.4], [231.1, 15.3], [229.4, 31.5], [227.5, 31.2], [226.6, 35.5], [195.9, 34.1], [195.8, 36.7], [166.1, 37.7], [136.2, 42.2], [119.9, 46.8], [119.0, 43.5], [109.9, 46.4], [110.9, 49.2], [80.2, 60.9], [64.0, 69.3], [49.0, 77.9], [46.0, 73.2], [23.9, 88.9], [27.3, 93.4], [14.6, 103.8], [2.0, 115.6], [-10.1, 128.9], [-23.9, 146.4], [-27.9, 143.4], [-33.2, 150.1], [-28.6, 153.6], [-40.2, 171.7], [-51.3, 193.2], [-57.8, 209.0], [-62.3, 207.5], [-68.4, 226.1], [-74.0, 247.0], [-100.0, 241.8]]
// way/659684390: 35 vertices
export const TB: XY[] = [[-471.4, 195.1], [-475.6, 199.1], [-476.6, 198.0], [-498.4, 221.3], [-501.3, 218.3], [-479.0, 196.1], [-480.4, 194.6], [-479.5, 193.3], [-483.4, 189.7], [-480.0, 186.7], [-498.4, 169.1], [-502.2, 172.8], [-505.4, 172.7], [-515.4, 163.7], [-520.0, 168.4], [-569.1, 121.8], [-569.0, 119.8], [-566.7, 118.3], [-550.8, 133.6], [-549.4, 133.5], [-549.7, 124.9], [-539.9, 114.7], [-530.5, 115.0], [-420.9, 219.8], [-416.4, 219.6], [-414.8, 221.0], [-408.1, 212.7], [-404.9, 211.9], [-401.3, 215.5], [-401.6, 218.4], [-408.4, 226.7], [-399.0, 235.3], [-399.1, 239.9], [-409.3, 250.4], [-413.4, 250.7]]
// 51 aeroway=jet_bridge ways
export const JB: XY[][] = [[[-50.9, -277.9], [-52.1, -275.3], [-32.0, -258.7]], [[-36.3, -217.1], [-34.9, -213.2], [-16.5, -216.8], [-3.3, -228.7]], [[-9.8, -332.8], [-15.7, -318.2], [-15.3, -317.2]], [[18.8, -359.9], [15.0, -357.5], [19.1, -340.5]], [[64.1, -379.7], [60.3, -381.4], [51.1, -370.5], [48.0, -369.3]], [[62.1, -361.0], [58.4, -360.9], [52.8, -339.7], [50.7, -339.4]], [[93.9, -344.7], [91.3, -347.8], [74.5, -345.2]], [[83.2, -283.1], [83.2, -287.2], [72.4, -298.7]], [[91.4, -220.6], [89.8, -224.5], [75.4, -219.6]], [[4.8, -179.6], [21.3, -156.2], [25.1, -157.4]], [[107.5, -185.8], [106.1, -188.8], [85.8, -185.1]], [[111.9, -135.3], [94.0, -162.7], [92.7, -162.2]], [[128.8, -94.4], [127.4, -98.4], [109.1, -108.1]], [[159.7, -71.2], [158.6, -74.5], [124.8, -75.3]], [[25.9, -76.5], [27.7, -73.1], [46.3, -73.2], [50.2, -74.6]], [[6.6, -123.1], [8.1, -121.0], [29.6, -130.8], [32.7, -132.1]], [[14.4, -28.7], [-7.9, -0.2], [0.6, 13.3]], [[-23.9, 0.6], [-39.9, 20.3], [-28.7, 34.1]], [[-63.2, 33.1], [-75.5, 52.3], [-61.9, 64.3]], [[-155.7, 132.2], [-150.2, 147.9], [-145.7, 150.2]], [[-197.3, 83.2], [-193.8, 85.6], [-170.1, 80.2], [-165.0, 72.5]], [[-230.7, 59.4], [-228.0, 61.5], [-204.7, 56.7], [-199.6, 49.3]], [[-272.8, 33.0], [-269.7, 35.0], [-246.5, 26.5], [-241.6, 21.2]], [[-314.1, 6.6], [-310.7, 9.5], [-281.8, 5.5], [-278.0, -0.4]], [[-324.4, -24.1], [-324.2, -20.2], [-300.5, -16.1], [-291.6, -15.9]], [[-304.9, -46.4], [-306.0, -43.3], [-287.6, -27.6]], [[-285.0, -70.2], [-287.4, -68.2], [-285.5, -43.9], [-278.9, -39.9]], [[-255.6, -80.2], [-258.7, -79.6], [-270.4, -52.4], [-268.8, -44.9]], [[-218.1, -49.8], [-222.2, -51.7], [-245.8, -41.1], [-249.5, -34.9]], [[-187.1, -7.0], [-189.7, -9.4], [-217.6, -7.1], [-222.1, -0.7]], [[-127.0, 36.7], [-158.7, 34.9], [-163.2, 41.1]], [[-177.2, 215.9], [-177.1, 219.3], [-147.2, 220.6], [-142.3, 219.7]], [[-150.3, 248.8], [-148.5, 251.4], [-128.0, 245.2], [-121.4, 246.2]], [[-3.3, -228.7], [-28.9, -228.2], [-30.1, -231.9]], [[320.3, -246.8], [319.5, -242.6], [322.5, -226.5], [323.9, -225.1]], [[321.6, -276.1], [319.8, -273.8], [335.7, -250.5], [335.2, -248.2]], [[365.9, -314.2], [366.9, -315.3], [369.0, -336.4], [370.5, -339.5]], [[362.5, -343.8], [360.5, -341.0], [362.0, -315.1], [362.3, -314.2]], [[404.8, -355.5], [402.1, -357.9], [415.6, -380.2]], [[435.2, -420.7], [435.3, -422.6], [423.3, -431.7], [421.8, -434.8]], [[376.9, -497.3], [380.1, -495.8], [394.4, -475.1], [396.8, -475.5]], [[323.3, -509.2], [327.3, -506.3], [354.9, -506.2], [357.9, -508.7]], [[284.6, -536.6], [287.1, -534.3], [320.1, -526.3], [322.9, -528.9]], [[260.7, -581.0], [262.8, -578.6], [283.5, -570.4]], [[465.3, -553.8], [462.4, -557.0], [456.4, -575.3]], [[512.9, -525.3], [492.3, -530.1]], [[-375.6, 229.9], [-377.9, 227.7], [-399.2, 228.6], [-402.6, 232.0]], [[-416.4, 188.8], [-419.2, 186.1], [-445.7, 189.4], [-448.9, 193.0]], [[-448.0, 165.4], [-452.9, 165.1], [-479.6, 156.6], [-483.6, 159.9]], [[-498.2, 125.5], [-501.1, 122.8], [-524.7, 113.6], [-528.5, 116.9]], [[-525.7, 92.1], [-528.3, 90.7], [-539.6, 109.1], [-539.9, 114.7]]]

if (import.meta.main) {
  await writeModel('tor-pearson-terminal-3.glb', 'Toronto Pearson Terminal 3', build(false), { bearing: BEARING, height: 37.5, maxTris: 8000, maxBytes: 250_000 })
  await writeModel('tor-pearson-terminal-3.detail.glb', 'Toronto Pearson Terminal 3', build(true), { bearing: BEARING, height: 37.5, maxTris: 40_000, maxBytes: 1536 * 1024 })
  await writeModel('tor-pearson-terminal-3-b-gates.glb', 'Toronto Pearson Terminal 3 B gates', buildB(false), { bearing: BEARING, height: 10.2, maxTris: 5000, maxBytes: 250_000 })
}
