/**
 * Japan Center East (Miyako Mall), 22 Peace Plaza / Post Street, San
 * Francisco: the east wing of Minoru Yamasaki's Japan Center (opened 1968),
 * between Peace Plaza and Hotel Kabuki. Original procedural geometry,
 * CC0-1.0.
 *   bun generators/sf-japan-center-east.ts
 *
 * This file also exports the small kit (`Kit`, plan helpers and the site
 * frame) that generators/sf-hotel-kabuki.ts builds with, so merge it first.
 *
 * Frame: built square to the Western Addition street grid. The site frame
 * (u, v) is turned to bearing 351.1° (the long walls of OSM way/399196198
 * and way/1160773277 run 8.9° anticlockwise of east) around the site point
 * -122.42876, 37.78524; every plan number below is in that site frame,
 * converted from OSM, and each model subtracts its own anchor (the OSM
 * outline's area centroid). Heights are taken as lidar heights above the
 * box's lowest ground return (43.77 m NAVD88), minus the model's base: here
 * 0.8 (Geary Boulevard's sidewalk at the south-west corner, the lowest
 * ground the footprint touches). The walls run down to y = 0 everywhere and
 * sink into the ground uphill: the site climbs 7 m from Peace Plaza to
 * Laguna Street, so the mall is two storeys at the plaza and one storey at
 * the hotel's parking court.
 *
 * Identity, each tied to a photo (credits below):
 *  1. A long flat-roofed two-storey block in Yamasaki's Japan Center dress:
 *     big white panels, slim charcoal joints, a deep charcoal roof fascia
 *     and a charcoal floor band (BrokenSphere's 2010 Peace Plaza photo; Ken
 *     Lund's 2006 plaza photo; eng1ne's 2007 Geary photo; Highsmith 2012).
 *  2. The Peace Plaza face: white upper panels on the north five bays, a
 *     dark glazed upper storey on the south four, recessed shopfronts in
 *     the ground storey under the floor band (BrokenSphere 2010, Lund 2006).
 *  3. The roof: dark grey, with a raised monitor carrying four north-south
 *     skylight ridges that glow at night (NAIP; lidar; mescon's 2012 night
 *     view from the hotel; Highsmith 2012 shows the monitor's cream wall).
 *  4. Geary Boulevard: the glazed upper storey over a cream base wall at
 *     the south-west corner (eng1ne 2007; Pi.1415926535's 2020 Geary view).
 *  5. The lower Geary strip running east to the hotel, its east half under
 *     a light roof (NAIP; lidar), and the Miyako Mall entrance off the
 *     hotel's parking court with its charcoal canopy and light-box sign
 *     (BrokenSphere's 2009 "Hotel Kabuki side entrance").
 *
 * Evidence:
 *  - OSM way/399196198 (Japan Center East, building=yes, shop=mall,
 *    level 1;2): the plan, to 0.1 m. The unnamed ways next to it
 *    (way/1411410563 building:part, 4 levels; way/681442041 building:part,
 *    14 levels; way/148484478 building=roof) all lie inside or against
 *    Hotel Kabuki's outline way/1160773277: they are the hotel's east wing,
 *    its tower top and its porte-cochère canopy, and are modelled in
 *    sf-hotel-kabuki. Between the two outlines is the hotel's open parking
 *    court (NAIP shows parked cars), which neither model draws.
 *  - USGS 3DEP lidar, CA_SanFrancisco_1_B23 (2023 flight), 0.5 m grid,
 *    measured above 43.77 m: west block roof 11.3; its monitor 13.2 over
 *    u -58.0..-28.3, v -5.7..27.3, with skylight ridges to 13.8-13.9 at
 *    u -51.6, -46.0, -40.4, -34.8 (5.6 m apart); the Geary strip's west part
 *    12.5 and east part 13.7; the entrance canopy 10.5-11.8. Ground: Peace
 *    Plaza 2.6 (south) to 3.5 (north); Geary sidewalk 0.9 at u -60 rising to
 *    8.4 at u 32; Post Street 4.1 at u -60 to 7.8 at u 0; the parking court
 *    7.9. The lidar outline matches OSM within 1 m.
 *  - USGS NAIP (0.2 m): the dark grey roof, the four skylight strips, the
 *    light roof of the strip's east half, the parked court.
 *  - Mapterhorn terrain checked with tools/terrain.ts (see the report).
 *  - Published: Japan Center opened 28 March 1968, Minoru Yamasaki
 *    architect (Wikipedia, "Japan Center (San Francisco)"); the east mall
 *    was named Miyako Mall after the Miyako Hotel (now Hotel Kabuki).
 * Estimated from the photos: the storey levels (lower floor 2.0, floor band
 *    4.5-5.2, white panels to 9.1, fascia 9.1-10.5 here), scaled in pixels
 *    from BrokenSphere's 2010 plaza photo against the lidar roof (see
 *    LOWER/BAND0 below); the plaza face's
 *    nine 6.23 m bays and which are glazed; the 1.2 m recess of the ground
 *    storey on the plaza; the Geary face's six glazed bays; the skylight
 *    ridges' 2.2 m width; the entrance canopy's depth and the sign box.
 * Invented where no photo shows it: the Post Street face and the east face
 *    to the parking court follow the plaza face's panels; the Geary strip's
 *    walls are plain panels between charcoal joints.
 *
 * Night: shopfronts and the upper glazing glow (`window`); the skylight
 *    ridges glow as in mescon's night photo (`window-2`); the entrance
 *    light-box sign is `neon-miyako`.
 *
 * Colours, from the daylight photos pulled to the palette's lightness:
 *    panels off-white #ece8df (they read white to light grey, never cream),
 *    joints and fascia charcoal #4a4f57 (black in the photos, held at the
 *    palette floor), roof the palette's roof grey (NAIP dark grey), window
 *    slate, skylights sky grey-blue #a9bfd1.
 *
 * Photos (licences in the catalog references):
 *  - Japantown_SF_Peace_Plaza_during_2010_NCCBF_2010-04-18_3.JPG,
 *    BrokenSphere, CC BY-SA 3.0 (the plaza face)
 *  - Miyako_Mall,_Japan_Center_Hotel_Kabuki_side_entrance.JPG, BrokenSphere,
 *    CC BY-SA 3.0 (2009)
 *  - Peace Plaza, Japantown (flickr 206312121), Ken Lund, CC BY-SA 2.0 (2006)
 *  - San_Francisco_026_(491882046).jpg, eng1ne, CC BY 2.0 (2007, Geary)
 *  - Geary_Boulevard_east_of_Webster_Street,_December_2020.jpg,
 *    Pi.1415926535, CC BY-SA 4.0
 *  - Western_Addition_neighborhood,_San_Francisco,_California_LCCN2013630353,
 *    Carol M. Highsmith, public domain (2012)
 *  - View from Hotel Kabuki (flickr 7689406078), mescon, CC BY 2.0 (2012,
 *    night, the roof's skylights)
 *  - JapanTown2016.jpg, KidAd, CC BY-SA 4.0 (from the hotel tower)
 * Look-only (NC/ND, not relied on): none used.
 * Doubts: no photo shows the Post Street face, the court-side east face or
 *    the Geary strip's walls closely; the 2009 entrance sign may have been
 *    replaced since.
 * No commercial imagery, Street View or 3D tiles were used.
 */
import { Part, writeGlb, type V3, type MaterialSpec } from './mesh'
import { finish, PALETTE, windowVariant } from './palette'

// ------------------------------------------------------------------ site
export type P2 = [number, number]
/** The site frame's origin and bearing (see header). */
export const SITE = { lng: -122.42876, lat: 37.78524, bearing: 351.1 }

/** Site (u, v) → lng/lat, for anchors. */
export function siteToLngLat(u: number, v: number) {
  const b = (SITE.bearing * Math.PI) / 180
  const e = u * Math.cos(b) + v * Math.sin(b), n = -u * Math.sin(b) + v * Math.cos(b)
  const kx = 111320 * Math.cos((SITE.lat * Math.PI) / 180), ky = 110574
  return { lng: SITE.lng + e / kx, lat: SITE.lat + n / ky }
}

/** Piecewise-linear interpolation through [x, y] samples. */
export function interp(t: [number, number][], x: number) {
  if (x <= t[0][0]) return t[0][1]
  for (let i = 1; i < t.length; i++) if (x <= t[i][0]) {
    const [x0, y0] = t[i - 1], [x1, y1] = t[i]
    return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0)
  }
  return t[t.length - 1][1]
}

/** Street levels from the lidar ground (above 43.77 m), in site u. */
export const GROUND = {
  geary: (u: number) => interp([[-64, 0.8], [-60, 0.9], [-40, 2.1], [-20, 3.6], [0, 5.6], [20, 7.3], [32, 8.4], [44, 9.5], [52, 10.3]], u),
  post: (u: number) => interp([[-64, 3.9], [-60, 4.1], [-40, 5.4], [-20, 6.7], [0, 7.8], [20, 8.9], [40, 10.3], [56, 11.0]], u),
  plaza: (v: number) => interp([[-17, 2.6], [10, 2.6], [40, 3.5]], v),
  court: 7.9,
  garden: 8.0,
  laguna: (v: number) => interp([[-20, 10.3], [0, 10.6], [40, 11.0]], v),
}

// ------------------------------------------------------------------- kit
const norm = (a: P2): P2 => { const l = Math.hypot(a[0], a[1]) || 1; return [a[0] / l, a[1] / l] }
/** Outward normal of edge a→b of a counter-clockwise polygon. */
export const outN = (a: P2, b: P2): P2 => norm([b[1] - a[1], a[0] - b[0]])
export const rect = (u0: number, u1: number, v0: number, v1: number): P2[] => [[u0, v0], [u1, v0], [u1, v1], [u0, v1]]
export const ring = (poly: P2[], z: number): V3[] => poly.map(([u, v]) => [u, v, z])

/** Offset a counter-clockwise polygon outward by d (negative: inward). */
export function offset(poly: P2[], d: number): P2[] {
  const n = poly.length
  return poly.map((p, i) => {
    const a = poly[(i + n - 1) % n], b = poly[(i + 1) % n]
    const n1 = outN(a, p), n2 = outN(p, b)
    const k = 1 + n1[0] * n2[0] + n1[1] * n2[1]
    return [p[0] + (d * (n1[0] + n2[0])) / k, p[1] + (d * (n1[1] + n2[1])) / k] as P2
  })
}

/** Cut every convex corner of a counter-clockwise polygon by c (a bevel in plan). */
export function chamfer(poly: P2[], c: number): P2[] {
  const out: P2[] = []
  const n = poly.length
  for (let i = 0; i < n; i++) {
    const a = poly[(i + n - 1) % n], p = poly[i], b = poly[(i + 1) % n]
    const crs = (p[0] - a[0]) * (b[1] - p[1]) - (p[1] - a[1]) * (b[0] - p[0])
    const la = Math.hypot(p[0] - a[0], p[1] - a[1]), lb = Math.hypot(b[0] - p[0], b[1] - p[1])
    if (crs <= 1e-9 || c <= 0 || la < 2.5 * c || lb < 2.5 * c) { out.push(p); continue }
    out.push([p[0] + ((a[0] - p[0]) * c) / la, p[1] + ((a[1] - p[1]) * c) / la])
    out.push([p[0] + ((b[0] - p[0]) * c) / lb, p[1] + ((b[1] - p[1]) * c) / lb])
  }
  return out
}

/** Ear-clipping triangulation of a simple counter-clockwise polygon, facing up or down. */
export function capPoly(p: Part, poly: P2[], z: number, up = true) {
  const idx = poly.map((_, i) => i)
  const crs = (o: P2, a: P2, b: P2) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
  const emit = (a: P2, b: P2, c: P2) => {
    if (up) p.tri([a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z])
    else p.tri([a[0], a[1], z], [c[0], c[1], z], [b[0], b[1], z])
  }
  let guard = 0
  while (idx.length > 3 && guard++ < 2000) {
    let cut = false
    for (let i = 0; i < idx.length; i++) {
      const ia = idx[(i + idx.length - 1) % idx.length], ib = idx[i], ic = idx[(i + 1) % idx.length]
      const a = poly[ia], b = poly[ib], c = poly[ic]
      if (crs(a, b, c) <= 1e-9) continue
      const inside = idx.some((j) => {
        if (j === ia || j === ib || j === ic) return false
        const q = poly[j]
        return crs(a, b, q) > -1e-9 && crs(b, c, q) > -1e-9 && crs(c, a, q) > -1e-9
      })
      if (inside) continue
      emit(a, b, c)
      idx.splice(i, 1)
      cut = true
      break
    }
    if (!cut) idx.splice(1, 1) // degenerate (collinear) vertex: drop it
  }
  if (idx.length === 3) emit(poly[idx[0]], poly[idx[1]], poly[idx[2]])
}

/** A vertical prism over a counter-clockwise polygon: walls, top, optional bottom. */
export function prism(p: Part, poly: P2[], z0: number, z1: number, top: Part | null = p, bottom: Part | null = null) {
  p.loft([ring(poly, z0), ring(poly, z1)])
  if (top) capPoly(top, poly, z1, true)
  if (bottom) capPoly(bottom, poly, z0, false)
}

/** A box; the bottom is drawn only when asked (soffits, slabs). */
export function box(p: Part, u0: number, u1: number, v0: number, v1: number, z0: number, z1: number, top: Part | null = p, bottom: Part | null = null) {
  prism(p, rect(u0, u1, v0, v1), z0, z1, top, bottom)
}

/**
 * A band standing `d` proud of a polygon's walls between z0 and z1, with a
 * small bevel on its top edge: fascias, floor bands, cornices.
 */
export function band(p: Part, poly: P2[], z0: number, z1: number, d: number, bevel = 0.15) {
  const o = offset(poly, d), ob = offset(poly, d - bevel)
  p.loft([ring(poly, z0), ring(o, z0)]) // soffit (faces down)
  p.loft([ring(o, z0), ring(o, z1 - bevel), ring(ob, z1)])
  p.loft([ring(ob, z1), ring(poly, z1)])
}

/** A point on the wall plane through edge a→b: s along it, w out of it. */
export function onWall(a: P2, b: P2, s: number, z: number, w: number): V3 {
  const n = outN(a, b), L = Math.hypot(b[0] - a[0], b[1] - a[1])
  const d: P2 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
  return [a[0] + d[0] * s + n[0] * w, a[1] + d[1] * s + n[1] * w, z]
}
export const edgeLen = (a: P2, b: P2) => Math.hypot(b[0] - a[0], b[1] - a[1])

/** A flat panel on the wall plane through a→b (a window, a sign face), `w` out of it. */
export function panel(p: Part, a: P2, b: P2, s0: number, s1: number, z0: number, z1: number, w = 0.04) {
  if (s1 - s0 < 1e-3 || z1 - z0 < 1e-3) return
  p.quad(onWall(a, b, s0, z0, w), onWall(a, b, s1, z0, w), onWall(a, b, s1, z1, w), onWall(a, b, s0, z1, w))
}

/** A block standing on the wall a→b from w0 to w1 out of it: piers, posts, slabs, fins. */
export function block(p: Part, a: P2, b: P2, s0: number, s1: number, z0: number, z1: number, w0: number, w1: number, under = false) {
  const q = (s: number, z: number, w: number) => onWall(a, b, s, z, w)
  p.quad(q(s0, z0, w1), q(s1, z0, w1), q(s1, z1, w1), q(s0, z1, w1)) // front
  p.quad(q(s0, z1, w1), q(s1, z1, w1), q(s1, z1, w0), q(s0, z1, w0)) // top
  p.quad(q(s0, z0, w0), q(s0, z0, w1), q(s0, z1, w1), q(s0, z1, w0)) // side at s0
  p.quad(q(s1, z0, w1), q(s1, z0, w0), q(s1, z1, w0), q(s1, z1, w1)) // side at s1
  if (under) p.quad(q(s0, z0, w0), q(s1, z0, w0), q(s1, z0, w1), q(s0, z0, w1))
}

/** Every edge of a polygon, as [a, b, length]. */
export const edges = (poly: P2[]) => poly.map((a, i) => [a, poly[(i + 1) % poly.length], edgeLen(a, poly[(i + 1) % poly.length])] as [P2, P2, number])

/** Write one model: checks the budget, prints the stats. */
export async function writeModel(id: string, name: string, detail: boolean, parts: Array<{ part: Part; material: MaterialSpec }>, extras: Record<string, unknown>) {
  const used = parts.filter(({ part }) => part.triangles > 0)
  const triangles = used.reduce((n, { part }) => n + part.triangles, 0)
  const cap = detail ? 40000 : 6500
  if (triangles > cap) throw new Error(`${id}: triangle budget exceeded: ${triangles} > ${cap}`)
  if (used.length > 6) throw new Error(`${id}: ${used.length} materials`)
  const glb = writeGlb(name, used, extras)
  const max = detail ? 1_500_000 : 256_000
  if (glb.length > max) throw new Error(`${id}: file budget exceeded: ${glb.length}`)
  const out = new URL(`../models/${id}${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes (${(glb.length / 1024).toFixed(1)} KiB)`)
}

// ------------------------------------------------------------- the mall
const ID = 'sf-japan-center-east'
/** The anchor: OSM way/399196198's area centroid, in the site frame. */
const O: P2 = [-27.51, 5.01]
const ANCHOR = { lng: -122.4290777, lat: 37.7852463 }
const BASE = 0.8 // lidar height of the model's y = 0
const Z = (h: number) => h - BASE // lidar height → model height
const M = (u: number, v: number): P2 => [u - O[0], v - O[1]]
const MP = (poly: P2[]) => poly.map(([u, v]) => M(u, v))

// Plan (site frame, from OSM way/399196198)
const W_U0 = -63.7, W_U1 = -23.3, W_V0 = -16.7, W_V1 = 39.4 // west block
const S1_U1 = 2.6, S1_V0 = -16.6, S1_V1 = 2.2 // Geary strip, west part
const S2: P2[] = [[2.6, -18.6], [32.7, -18.9], [32.7, -17.6], [33.6, -17.6], [33.6, -10.5], [32.0, -10.6], [32.0, 2.0], [2.6, 1.9]]

// Heights (lidar, above 43.77 m)
const ROOF_W = 11.3, ROOF_S1 = 12.5, ROOF_S2 = 13.7
const MON = { u0: -58.0, u1: -28.3, v0: -5.7, v1: 27.3, top: 13.2, ridges: [-51.6, -46.0, -40.4, -34.8], ridgeTop: 13.9, ridgeW: 2.2 }
// Storey levels (lidar heights). Scaled from BrokenSphere's 2010 plaza photo,
// where the face from the plaza (2.6) to the roof edge (11.3) measures, top
// down, a 50 px dark fascia, 135 px of white panels, a 27 px dark sign band
// and about 90 px of ground storey: 1.4 + 3.9 + 0.8 + 2.6 m.
const LOWER = 2.8, BAND0 = 5.3, BAND1 = 6.0, FASCIA0 = 9.9

function build(D: boolean) {
  const P = new Part() // white panels: walls
  const C = new Part() // charcoal: fascia, floor band, joints, canopy, frames
  const G = new Part() // window glazing: shopfronts, upper storey
  const R = new Part() // dark grey roof
  const K = new Part() // skylight ridges (window-2)
  const N = new Part() // the entrance light-box sign face
  const light = P // the strip's east half has a light roof (NAIP): the panel colour

  const plazaRecess = 1.2
  // ---------------------------------------------------------- west block
  const W = MP(rect(W_U0, W_U1, W_V0, W_V1))
  const Wlow = MP(rect(W_U0 + plazaRecess, W_U1, W_V0, W_V1))
  prism(P, chamfer(Wlow, 0.3), 0, Z(BAND0), null)
  prism(P, chamfer(W, 0.3), Z(BAND0), Z(ROOF_W), R, C) // the upper storey, its soffit charcoal
  // Fascia and floor band, all round.
  band(C, chamfer(W, 0.3), Z(FASCIA0), Z(ROOF_W), 0.3, 0.2)
  // The floor band on the plaza and Geary sides; the court and Post Street are above it.
  { const Wc = W; for (const [i, j] of [[0, 1], [3, 0]]) { const L = edgeLen(Wc[i], Wc[j]); block(C, Wc[i], Wc[j], 0.15, L - 0.15, Z(BAND0), Z(BAND1), 0, 0.15) } }
  /** Detail: raised panels between the given joints, so the joints read as reveals. */
  const raised = (a: P2, b: P2, joints: number[], z0: number[] | number, z1: number) => {
    for (let i = 0; i + 1 < joints.length; i++) {
      const lo = Array.isArray(z0) ? z0[i] : z0
      if (z1 - lo > 0.6) block(P, a, b, joints[i] + 0.2, joints[i + 1] - 0.2, lo + 0.08, z1 - 0.08, 0, 0.05)
    }
  }
  // Roof monitor with its skylight ridges.
  const mon = MP(rect(MON.u0, MON.u1, MON.v0, MON.v1))
  prism(P, mon, Z(ROOF_W) - 0.2, Z(MON.top), R)
  band(C, mon, Z(MON.top) - 0.5, Z(MON.top) + 0.1, 0.12, 0.06)
  for (const ru of MON.ridges) {
    const [x0, y0] = M(ru - MON.ridgeW / 2, MON.v0 + 1.2), [x1, y1] = M(ru + MON.ridgeW / 2, MON.v1 - 1.2)
    const xm = (x0 + x1) / 2, z0 = Z(MON.top) + 0.1, z1 = Z(MON.ridgeTop)
    K.quad([x0, y0, z0], [xm, y0, z1], [xm, y1, z1], [x0, y1, z0])
    K.quad([xm, y0, z1], [x1, y0, z0], [x1, y1, z0], [xm, y1, z1])
    C.tri([x0, y0, z0], [x1, y0, z0], [xm, y0, z1]) // gable ends, charcoal
    C.tri([x1, y1, z0], [x0, y1, z0], [xm, y1, z1])
  }

  // Plaza (west) face. Upper storey from the north: a narrow corner panel and
  // three wide white panels (joints at 4.2, 13.2, 22.2 m), then a glazed band
  // of four bays to the south corner (BrokenSphere 2010, Lund 2006). The
  // ground storey is recessed 1.2 m: posts every 6.23 m, shopfronts between,
  // a white panel wall in the north bay.
  {
    const a = M(W_U0, W_V1), b = M(W_U0, W_V0) // runs south, outward normal west
    const L = edgeLen(a, b)
    const ar = M(W_U0 + plazaRecess, W_V1), br = M(W_U0 + plazaRecess, W_V0)
    const up0 = Z(BAND1), up1 = Z(FASCIA0)
    for (const s of [4.2, 13.2, 22.2]) block(C, a, b, s - 0.1, s + 0.1, up0, up1, 0, D ? 0.02 : 0.06)
    // detail: each panel a shallow raised slab, so the joints read as reveals
    if (D) for (const [s0, s1] of [[0.3, 4.2], [4.2, 13.2], [13.2, 22.2], [22.2, 31.2]]) block(P, a, b, s0 + 0.07, s1 - 0.07, up0 + 0.08, up1 - 0.08, 0, 0.05)
    const g0 = 31.2, gw = (L - g0) / 4
    for (let i = 0; i < 4; i++) {
      const s0 = g0 + i * gw, s1 = s0 + gw
      panel(G, a, b, s0 + 0.12, s1 - 0.12, up0 + 0.12, up1 - 0.08)
      block(C, a, b, s0 - 0.12, s0 + 0.12, up0, up1, 0, 0.1)
      if (D) {
        for (let k = 1; k < 3; k++) block(C, a, b, s0 + (k * gw) / 3 - 0.05, s0 + (k * gw) / 3 + 0.05, up0, up1, 0, 0.07)
        // a transom about a third of the way up, as the photo shows
        const zt = up0 + 0.36 * (up1 - up0)
        block(C, a, b, s0 + 0.12, s1 - 0.12, zt - 0.05, zt + 0.05, 0, 0.07)
      }
    }
    // detail: the sign band (BrokenSphere 2010: GENJI and smaller shop signs on the dark floor band), lit at night
    if (D) for (const [s0, s1] of [[11.0, 20.5], [24.5, 28.5], [34.0, 39.0]]) panel(N, a, b, s0, s1, Z(BAND0) + 0.22, Z(BAND1) - 0.2, 0.18)
    const n = 9, bw = L / n
    for (let i = 0; i < n; i++) {
      const s0 = i * bw, s1 = (i + 1) * bw
      const g = Z(GROUND.plaza(W_V1 - ((s0 + s1) / 2) * (W_V1 - W_V0) / L))
      const z0 = Math.max(g, Z(LOWER)), z1 = Z(BAND0) - 0.45
      if (i > 0) {
        panel(G, ar, br, s0 + 0.25, s1 - 0.25, z0, z1)
        if (D) for (let k = 1; k < 4; k++) block(C, ar, br, s0 + (k * bw) / 4 - 0.05, s0 + (k * bw) / 4 + 0.05, z0, z1, 0, 0.08)
        block(C, ar, br, s0 - 0.2, s0 + 0.2, 0, Z(BAND0), 0, 0.2)
      }
    }
    // detail: a canopy line over the shopfronts, on the recessed wall
    if (D) block(C, ar, br, bw + 0.2, L - 0.2, Z(BAND0) - 0.45, Z(BAND0) - 0.2, 0, 0.45, true)
  }
  // Geary (south) face of the west block: cream base wall, glazed upper storey in six bays.
  {
    const a = M(W_U0, W_V0), b = M(W_U1, W_V0)
    const L = edgeLen(a, b), n = 6, bw = L / n
    for (let i = 0; i < n; i++) {
      const s0 = i * bw, s1 = (i + 1) * bw
      panel(G, a, b, s0 + 0.2, s1 - 0.2, Z(BAND1) + 0.15, Z(FASCIA0) - 0.1)
      if (D) {
        for (let k = 1; k < 3; k++) block(C, a, b, s0 + (k * bw) / 3 - 0.07, s0 + (k * bw) / 3 + 0.07, Z(BAND1), Z(FASCIA0), 0, 0.08)
        const zt = Z(BAND1) + 0.36 * (Z(FASCIA0) - Z(BAND1))
        block(C, a, b, s0 + 0.2, s1 - 0.2, zt - 0.05, zt + 0.05, 0, 0.07)
      }
      if (i > 0) block(C, a, b, s0 - 0.16, s0 + 0.16, Z(BAND1), Z(FASCIA0), 0, 0.12)
    }
    // a service door near the corner (eng1ne 2007)
    const u = -58.5, g = Z(GROUND.geary(u))
    panel(C, a, b, u - W_U0 - 0.6, u - W_U0 + 0.6, g, g + 2.3)
  }
  // Post Street (north) face: upper panels, shopfronts where the street is low enough (invented, see header).
  {
    const a = M(W_U1, W_V1), b = M(W_U0, W_V1)
    const L = edgeLen(a, b), n = 6, bw = L / n
    for (let i = 0; i < n; i++) {
      const s0 = i * bw, s1 = (i + 1) * bw
      const u = W_U1 - (s0 + s1) / 2, g = Z(GROUND.post(u))
      if (Z(BAND0) - 0.5 - g > 1.6) panel(G, a, b, s0 + 0.3, s1 - 0.3, g, Z(BAND0) - 0.5)
      if (i > 0) block(C, a, b, s0 - 0.16, s0 + 0.16, Math.max(0, g - 0.3), Z(FASCIA0), 0, 0.12)
      if (D) block(C, a, b, s0 + bw / 2 - 0.06, s0 + bw / 2 + 0.06, Z(BAND1), Z(FASCIA0), 0, 0.03)
      if (D) raised(a, b, [s0, s0 + bw / 2, s1], Math.max(Z(BAND1), Math.max(0, g) + 0.3), Z(FASCIA0))
    }
  }
  // Court (east) face: one storey of panels above the parking court.
  {
    const a = M(W_U1, S1_V1), b = M(W_U1, W_V1)
    const L = edgeLen(a, b), n = 6, bw = L / n
    for (let i = 1; i < n; i++) block(C, a, b, i * bw - 0.16, i * bw + 0.16, Z(GROUND.court) - 0.3, Z(FASCIA0), 0, 0.12)
    if (D) raised(a, b, Array.from({ length: n + 1 }, (_, i) => i * bw), Z(GROUND.court) + 0.3, Z(FASCIA0))
  }

  // ------------------------------------------------------ the Geary strip
  const S1 = MP(rect(W_U1, S1_U1, S1_V0, S1_V1))
  prism(P, S1, 0, Z(ROOF_S1), R)
  band(C, S1, Z(ROOF_S1) - 1.0, Z(ROOF_S1), 0.3, 0.2)
  const S2m = MP(S2)
  prism(P, S2m, 0, Z(ROOF_S2), light)
  band(C, S2m, Z(ROOF_S2) - 1.0, Z(ROOF_S2), 0.3, 0.2)
  // joints along Geary (plain panels: invented)
  for (const [poly, top, u0, u1, v] of [[S1, ROOF_S1, W_U1, S1_U1, S1_V0], [S2m, ROOF_S2, 2.6, 32.7, -18.75]] as [P2[], number, number, number, number][]) {
    const a = M(u0, v), b = M(u1, v), L = edgeLen(a, b), n = Math.round(L / 6.2), bw = L / n
    for (let i = 1; i < n; i++) {
      const g = Z(GROUND.geary(u0 + i * bw))
      block(C, a, b, i * bw - 0.16, i * bw + 0.16, Math.max(0, g - 0.3), Z(top) - 1.0, 0, 0.12)
      if (D) block(C, a, b, (i - 0.5) * bw - 0.06, (i - 0.5) * bw + 0.06, Math.max(0, g - 0.3), Z(top) - 1.0, 0, 0.03)
    }
    if (D) {
      const js = Array.from({ length: 2 * n + 1 }, (_, i) => (i * bw) / 2)
      raised(a, b, js, js.slice(0, -1).map((s) => Z(GROUND.geary(u0 + s + bw / 4)) + 0.3), Z(top) - 1.0)
    }
    void poly
  }
  // The Miyako Mall entrance off the parking court: glazed doors, charcoal canopy, light-box sign.
  {
    const a = M(S1_U1, S1_V1), b = M(W_U1, S1_V1) // north face, runs west from u 2.6
    const g = Z(GROUND.court)
    // doors under the canopy at u 1.2..-3.6 (lidar canopy u -4..-1, v 3..5)
    panel(G, a, b, 1.4, 6.2, g, g + 3.3)
    if (D) for (let k = 1; k < 4; k++) block(C, a, b, 1.4 + (k * 4.8) / 4 - 0.06, 1.4 + (k * 4.8) / 4 + 0.06, g, g + 3.3, 0, 0.08)
    // canopy slab, 2.7 m deep
    const cz0 = Z(10.9), cz1 = Z(11.6)
    block(C, a, b, 0.8, 6.8, cz0, cz1, 0, 2.7, true)
    if (D) {
      block(C, a, b, 1.0, 1.3, g, cz0, 2.3, 2.6)
      block(C, a, b, 6.3, 6.6, g, cz0, 2.3, 2.6)
      // the light-box sign hung under the canopy's front, as in the 2009 photo
      block(C, a, b, 2.7, 4.9, cz0 - 1.9, cz0 - 0.1, 2.35, 2.55, true)
      panel(N, a, b, 2.8, 4.8, cz0 - 1.8, cz0 - 0.2, 2.59)
    } else panel(N, a, b, 2.8, 4.8, cz1 - 0.6, cz1 - 0.1, 2.74)
    // panel joints along the rest of the court face
    const L = edgeLen(a, b)
    for (let s = 9; s < L - 1; s += 6.2) block(C, a, b, s - 0.16, s + 0.16, g - 0.3, Z(ROOF_S1) - 1.0, 0, 0.12)
  }
  // Rooftop plant (NAIP): a few low boxes, detail only.
  if (D) {
    for (const [u, v, w, d, h] of [[-60.5, 33, 2.4, 3.2, 1.2], [-27, 33, 2.0, 2.0, 1.0], [-27, -12, 2.2, 3.0, 1.1], [-8, -8, 3.0, 2.2, 1.3], [12, -10, 2.6, 2.6, 1.2], [24, -4, 3.2, 2.0, 1.0]] as number[][]) {
      const base = u < W_U1 ? ROOF_W : u < S1_U1 ? ROOF_S1 : ROOF_S2
      const [x, y] = M(u, v)
      box(P, x - w / 2, x + w / 2, y - d / 2, y + d / 2, Z(base), Z(base) + h, R)
    }
  }
  return { P, C, G, R, K, N }
}

async function write(D: boolean) {
  const { P, C, G, R, K, N } = build(D)
  await writeModel(ID, 'Japan Center East (Miyako Mall)', D, [
    { part: P, material: finish('jc-panel', 0xece8df) },
    { part: C, material: finish('jc-charcoal', 0x4a4f57) },
    { part: G, material: PALETTE.window },
    { part: R, material: PALETTE.roof },
    { part: K, material: windowVariant(2, 0xa9bfd1) },
    { part: N, material: finish('neon-miyako', 0xf1ead2) },
  ], {
    license: 'CC0-1.0', bearing: SITE.bearing, elevation: 0, anchor: [ANCHOR.lat, ANCHOR.lng], height: Z(MON.ridgeTop),
    frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
    replaces: ['way/399196198'],
  })
}

if (import.meta.main) {
  await write(false)
  await write(true)
}
