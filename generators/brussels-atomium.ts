/**
 * Atomium, Brussels (Heysel / Laeken) — procedural, CC0-1.0, no textures.
 * bun generators/brussels-atomium.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/brussels-atomium.glb, the low model: the nine stainless-steel
 *   spheres as geodesic balls (flat facets, so the triangular cladding panels
 *   read as facets catching the light), the twelve cube-edge tubes and the
 *   eight tubes to the centre (two of them the vertical lift shaft), the
 *   three stair supports under the lower spheres (two inclined plates each,
 *   a trapezoid seen face on and a wedge seen side on), the window bands of
 *   the top sphere and the three lower spheres, the round entrance pavilion
 *   under the bottom sphere and the low reception pavilion; lamp beads on
 *   the spheres for the night look.
 * - models/brussels-atomium.detail.glb, from zoom 16: finer facets, more
 *   lamp beads, collars where tubes meet the spheres, rounder tubes, the
 *   supports' cross ties, bracing and stair cores, the flagpole.
 *
 * Frame: true north (bearing 0), +x east, +y north, z up, metres. Origin =
 * the vertical axis through the bottom, centre and top spheres (OSM
 * way/1390675534, the lift shaft: lng 4.341525, lat 50.894923).
 *
 * Geometry. A body-centred cube standing on one corner, its body diagonal
 * vertical. Edge a = 46 m: the vertices sit at heights 0, a/√3, 2a/√3, a√3
 * above the bottom sphere's centre and the two rings of three are a·√(2/3)
 * = 37.6 m off the axis. OSM's sphere parts (ball_1..9) give the rings
 * 38.5–40 m off the axis, Commons photos scaled from the 18 m spheres
 * 38 m; the published 102 m with the bottom sphere 4.5 m up on its pavilion
 * gives a = 46 (79.7 m diagonal). The rings' azimuths are from OSM: lower
 * spheres west, NNE and SSE (azimuth 270, 30.6, 150.6 true), upper ones east,
 * NW and SW, turned 0.65° clockwise of the ideal 60° steps.
 *
 * Ground. The park slopes ~3 m down to the south-east under the footprint
 * (Mapterhorn z15). y = 0 is the lowest ground, at the foot of the SSE
 * support; the axis stands 2.4 m higher, the WNW and NNE supports' feet
 * 2.6 m, the reception pavilion 2.1 m. Elevation 0.
 *
 * Evidence
 * - OSM relation/19189218 (Atomium) and its 475 building:part ways, traced
 *   as horizontal slices of every sphere, tube and support with
 *   description tags (ball_1..9, connector_1..18, support_1..3,
 *   other_parts): sphere centres and heights, support footprints (10.7 m
 *   radially × 16 m tangentially at the ground, 25 m tall), the round
 *   pavilion (way/1390675492, 25 m across, 3.8 m), the reception pavilion
 *   (way/1390675662, 4.5 m, skillion), the mast (way/1390675661, 102–110).
 * - Published (en.wikipedia "Atomium"): 102 m; nine spheres 18 m across,
 *   stainless steel since the 2004–06 renovation (triangular panels); tubes
 *   3 m across along the 12 edges and from the 8 vertices to the centre;
 *   the three lower outer spheres have support columns; six spheres are
 *   open, the three upper outer ones closed; LED lamps along the spheres'
 *   meridian plates, lit since 2005/06.
 * - Commons photos (EVIDENCE):
 *   "Atomium, Bruselas, Bélgica, 2021-12-15, DD 148-150 HDR.jpg" and
 *     "DD 157-159 HDR.jpg" (Diego Delso, CC BY-SA 4.0: at night from under
 *     the supports and the entrance; the lamp pattern, the supports' stair
 *     frames),
 *   "The Atomium, Brussels - 54578545913.jpg" (Pierre Blaché, CC0: dusk,
 *     a support face on as a trapezoid lattice over the bottom sphere),
 *   "The Atomium's North face with a Smurf (DSCF1216).jpg" (Trougnouf,
 *     Benoit Brummer, CC BY 4.0: daylight, window bands, wedge supports),
 *   "Laeken Atomium 06.jpg" (Zairon, CC BY-SA 4.0: daylight from the
 *     avenue; sphere and tube proportions, the round pavilion),
 *   "Atomium - Brussels, Belgium - DSC07634.jpg" (Daderot, CC0: daylight,
 *     support face on, the glazed hut at its foot),
 *   "The Atomium during civil twilight (DSCF1135).jpg" (Trougnouf, CC BY
 *     4.0: night lighting),
 *   "Atomium sphere (DSCF1211).jpg" (Trougnouf, CC BY-SA 4.0: the panel
 *     pattern, the tube collars, the windows as dark trapezoids).
 *
 * Estimated from the photos: support plates 1.1 m thick, 5 m deep
 * radially, ±2.4 m apart at the top and ±7.6 m at the foot, leaning 5 m
 * outward; window bands on the top sphere 8–30° above its equator and on
 * the lower spheres 0–18°; the bottom sphere 4.5 m above its ground on a
 * 3 m neck. Colours: the mirror steel is bare metal (0xdfe3e6), so its
 * sky-lit top and ground-lit bottom are reflected; tubes and supports pale grey-white
 * (0xdfe1df); windows dark slate; pavilion glass the palette window.
 *
 * Doubts: the real cladding is many small triangles in star patterns round
 * the tube joints; the facets here are a geodesic subdivision, coarser and
 * not aligned to the joints. The supports' small glazed huts at their feet
 * are separate OSM buildings and left to the map. The panel lamps are drawn
 * as beads on the facet corners, not on the real meridian plates.
 *
 * Night: lamp beads (`lamp`), window bands and both pavilions' glazing
 * glow; the tubes carry a little _FLOODLIGHT, as the photos show them lit
 * from the spheres.
 *
 * Fix pass (2026-12): the window bands were quads on the true sphere,
 * cutting through the flat facets (they flickered in the low model); each
 * band is now a pane on every facet whose centre lies in it, shrunk to leave
 * a steel frame and set 0.06 m off the facet. Tubes and collars end 0.15 m
 * inside the spheres' surface (they ended 0.6-0.8 m in, so the low model's
 * upper spheres and tubes did not touch); the collars' outer ends are
 * closed down to the tube (an open 0.28 m ring). The reception pavilion has
 * a plain base down to y = 0, in the slope's ground (it stood 1.7 m up on
 * nothing in the model).
 *
 * Bare metal (STYLE.md): mirror steel, clean and shiny in
 * "The Atomium, Brussels - 54578545913.jpg",
 * Pierre Blaché, CC0, Wikimedia Commons.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { lathe, obox, prism, qf, tf, writeModel, type XY } from './prague-st-vitus-cathedral'

const D2R = Math.PI / 180
const R = 9 // sphere radius
const TR = 1.7 // tube radius (published 3 m across; photos read nearer 3.5)
const A = 46 // cube edge
const DIAG = A * Math.sqrt(3)
const RING = A * Math.sqrt(2 / 3)
const GA = 2.4 // ground at the axis above y = 0
const ZB = GA + 4.5 + R // bottom sphere centre
const ROT = -0.65 // degrees, math sense (clockwise on the map)
/** Where a tube or collar of radius r ends inside a sphere: its end ring 0.15 m inside the sphere's surface, so it meets the facets. */
const trimAt = (r: number) => Math.sqrt((R - 0.15) ** 2 - r * r)
const TRIM = trimAt(TR)

const ringPt = (angDeg: number, z: number): V3 => [RING * Math.cos((angDeg + ROT) * D2R), RING * Math.sin((angDeg + ROT) * D2R), z]
// vertices: 0 bottom, 1..3 lower ring, 4..6 upper ring, 7 top, 8 centre
const LOWER = [180, 60, -60]
const UPPER = [0, 120, -120]
const V: V3[] = [
  [0, 0, ZB],
  ...LOWER.map((a) => ringPt(a, ZB + DIAG / 3)),
  ...UPPER.map((a) => ringPt(a, ZB + (2 * DIAG) / 3)),
  [0, 0, ZB + DIAG],
  [0, 0, ZB + DIAG / 2],
]
const EDGES: [number, number][] = [
  [0, 1], [0, 2], [0, 3],
  [7, 4], [7, 5], [7, 6],
  // each lower vertex joins the two upper vertices 60° either side of it
  [1, 5], [1, 6], [2, 4], [2, 5], [3, 4], [3, 6],
  ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => [i, 8] as [number, number]),
]

const nrm = (v: V3): V3 => { const l = Math.hypot(...v) || 1; return [v[0] / l, v[1] / l, v[2] / l] }
const addv = (a: V3, b: V3, s = 1): V3 => [a[0] + b[0] * s, a[1] + b[1] * s, a[2] + b[2] * s]
const subv = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const crs = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const dt = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]

/** Icosahedron faces, unit vertices. */
function icosa(): { v: V3[]; f: [number, number, number][] } {
  const t = (1 + Math.sqrt(5)) / 2
  const v = ([[-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0], [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t], [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1]] as V3[]).map(nrm)
  const f: [number, number, number][] = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]]
  return { v, f }
}

/** Unit directions of a frequency-f geodesic subdivision: triangles and the distinct vertices. */
function geodesic(f: number) {
  const { v, f: faces } = icosa()
  const tris: [V3, V3, V3][] = []
  const verts = new Map<string, V3>()
  const P = (a: V3, b: V3, c: V3, i: number, j: number): V3 => {
    const k = f - i - j
    const p = nrm([(a[0] * k + b[0] * i + c[0] * j) / f, (a[1] * k + b[1] * i + c[1] * j) / f, (a[2] * k + b[2] * i + c[2] * j) / f])
    verts.set(p.map((x) => x.toFixed(4)).join(','), p)
    return p
  }
  for (const [ia, ib, ic] of faces) {
    const a = v[ia], b = v[ib], c = v[ic]
    for (let i = 0; i < f; i++) for (let j = 0; j < f - i; j++) {
      tris.push([P(a, b, c, i, j), P(a, b, c, i + 1, j), P(a, b, c, i, j + 1)])
      if (i + j < f - 1) tris.push([P(a, b, c, i + 1, j), P(a, b, c, i + 1, j + 1), P(a, b, c, i, j + 1)])
    }
  }
  return { tris, verts: [...verts.values()] }
}

/** A rotation (as a function) that turns the geodesic so no ico vertex sits on the poles. */
function turn(p: V3, yaw: number, tilt: number): V3 {
  const c1 = Math.cos(tilt), s1 = Math.sin(tilt)
  const q: V3 = [p[0], p[1] * c1 - p[2] * s1, p[1] * s1 + p[2] * c1]
  const c2 = Math.cos(yaw), s2 = Math.sin(yaw)
  return [q[0] * c2 - q[1] * s2, q[0] * s2 + q[1] * c2, q[2]]
}

/** A cylinder between two points, n sides, open ends; with `capTo`, the end at b is closed by a ring down to that radius. */
function tube(p: Part, a: V3, b: V3, r: number, n: number, smooth = true, capTo?: number) {
  const ax = nrm(subv(b, a))
  let u = crs(ax, [0, 0, 1])
  if (Math.hypot(...u) < 1e-6) u = [1, 0, 0]
  u = nrm(u)
  const w = crs(ax, u)
  const ring = (c: V3) => Array.from({ length: n }, (_, i) => {
    const t = (2 * Math.PI * i) / n
    const d: V3 = addv(addv([0, 0, 0], u, Math.cos(t)), w, Math.sin(t))
    return { p: addv(c, d, r), d }
  })
  const r0 = ring(a), r1 = ring(b)
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n
    if (smooth) {
      p.tri(r0[i].p, r0[j].p, r1[j].p, [0, 0], [0, 0], [0, 0], [r0[i].d, r0[j].d, r1[j].d])
      p.tri(r0[i].p, r1[j].p, r1[i].p, [0, 0], [0, 0], [0, 0], [r0[i].d, r1[j].d, r1[i].d])
    } else {
      const h = addv(r0[i].d, r0[j].d)
      qf(p, r0[i].p, r0[j].p, r1[j].p, r1[i].p, h)
    }
    if (capTo !== undefined) qf(p, r1[i].p, r1[j].p, addv(b, r1[j].d, capTo), addv(b, r1[i].d, capTo), ax)
  }
}

function build(D: boolean) {
  const steel = new Part(), white = new Part(), win = new Part(), lamp = new Part(), glass = new Part()
  const F = D ? 6 : 4
  const geo = geodesic(F)
  const lampGeo = geodesic(D ? 4 : 2).verts
  const NT = D ? 16 : 8

  // tube directions at each sphere, to keep windows and lamps off the joints
  const joints = V.map((_, i) => EDGES.filter((e) => e.includes(i)).map(([a, b]) => nrm(subv(V[a === i ? b : a], V[i]))))
  const down: V3 = [0, 0, -1]
  // supports and the pavilion neck meet the lower and bottom spheres from below
  for (const i of [0, 1, 2, 3]) joints[i].push(down)

  V.forEach((c, si) => {
    const yaw = 0.37 + si * 0.9, tilt = 0.31
    // the sphere: flat geodesic facets
    for (const [a, b, d] of geo.tris) {
      const A3 = addv(c, turn(a, yaw, tilt), R), B3 = addv(c, turn(b, yaw, tilt), R), C3 = addv(c, turn(d, yaw, tilt), R)
      // detail: flat facets, the cladding's triangular panels; low: smooth
      if (D) tf(steel, A3, B3, C3, subv(A3, c))
      else steel.tri(A3, B3, C3, [0, 0], [0, 0], [0, 0], [nrm(subv(A3, c)), nrm(subv(B3, c)), nrm(subv(C3, c))])
    }
    // lamp beads on the facet corners (a coarser lattice than the facets)
    for (const u0 of lampGeo) {
      const u = turn(u0, yaw, tilt)
      if (joints[si].some((j) => dt(j, u) > 0.93)) continue
      const band0 = si === 7 ? [8, 30] : si >= 1 && si <= 3 ? [0, 18] : null
      const latU = Math.asin(u[2]) / D2R
      if (band0 && latU > band0[0] - 4 && latU < band0[1] + 4) continue
      const s = D ? 0.32 : 0.55
      const base = addv(c, u, R - 0.05), tip = addv(c, u, R + s * 0.9)
      let e1 = crs(u, [0, 0, 1]); if (Math.hypot(...e1) < 1e-3) e1 = [1, 0, 0]; e1 = nrm(e1)
      const e2 = crs(u, e1)
      const k = D ? 4 : 3
      const ring = Array.from({ length: k }, (_, i) => addv(addv(base, e1, s * Math.cos((2 * Math.PI * i) / k)), e2, s * Math.sin((2 * Math.PI * i) / k)))
      // one shared normal per bead, so its corners weld (a bead is a point of light)
      for (let i = 0; i < k; i++) lamp.tri(ring[i], ring[(i + 1) % k], tip, [0, 0], [0, 0], [0, 0], [u, u, u])
    }
    // window bands: the top sphere and the three lower spheres. A pane on each flat facet whose centre lies in
    // the band, shrunk to leave a steel frame and set 0.06 m off the facet (quads on the true sphere cut through
    // the facets and flickered)
    const band = si === 7 ? [8, 30] : si >= 1 && si <= 3 ? [0, 18] : null
    if (band) {
      for (const [a, b, d] of geo.tris) {
        const P3 = [a, b, d].map((q) => addv(c, turn(q, yaw, tilt), R))
        const ce = P3.reduce((q, p) => addv(q, p, 1 / 3), [0, 0, 0] as V3)
        const u = nrm(subv(ce, c)), lat = Math.asin(u[2]) / D2R
        if (lat < band[0] || lat > band[1]) continue
        if (joints[si].some((j) => dt(j, u) > 0.9)) continue
        const fn = nrm(crs(subv(P3[1], P3[0]), subv(P3[2], P3[0])))
        const n = dt(fn, u) > 0 ? fn : ([-fn[0], -fn[1], -fn[2]] as V3)
        const q = P3.map((p) => addv(addv(ce, subv(p, ce), 0.86), n, 0.06))
        tf(win, q[0], q[1], q[2], n)
      }
    }
    // collars where tubes meet the sphere (detail)
    if (D) for (const j of joints[si].slice(0, si <= 3 ? -1 : undefined)) {
      tube(white, addv(c, j, trimAt(TR + 0.28)), addv(c, j, R + 0.7), TR + 0.28, NT, true, TR)
    }
  })

  // tubes, trimmed inside the spheres
  for (const [a, b] of EDGES) {
    const d = nrm(subv(V[b], V[a]))
    tube(white, addv(V[a], d, TRIM), addv(V[b], d, -TRIM), TR, NT)
  }

  // the flagpole on the top sphere (OSM way/1390675661)
  if (D) {
    tube(white, addv(V[7], [0, 0, 1], R - 0.3), addv(V[7], [0, 0, 1], R + 4.5), 0.12, 6)
  }

  // the round entrance pavilion under the bottom sphere and its neck
  const GP = 2.2
  const pr = 12.5, pz = GA + 3.8
  const N = D ? 32 : 16
  lathe(glass, 0, 0, [[pr - 0.8, GP - 0.4], [pr - 0.8, pz - 0.45]], N)
  lathe(white, 0, 0, [[pr - 0.8, pz - 0.45], [pr, pz - 0.45], [pr, pz], [0, pz]], N)
  lathe(white, 0, 0, [[3.2, pz], [3.2, ZB - R + 0.6]], N)

  // the reception pavilion (OSM way/1390675662): a low glazed band under a flat roof
  const lon0 = 4.341521, lat0 = 50.894924
  const kx = 111320 * Math.cos(lat0 * D2R), ky = 110574
  const RECEPTION: XY[] = ([[4.341435, 50.8951571], [4.341434, 50.8952157], [4.3414334, 50.8952522], [4.341493, 50.8952396], [4.3416151, 50.8952137], [4.3416909, 50.8951977], [4.3417286, 50.8951799], [4.3417738, 50.8951495], [4.3419654, 50.8950209], [4.3420207, 50.8949838], [4.3418935, 50.8949699], [4.3417108, 50.8950975], [4.3416723, 50.895109]] as XY[]).map(([lo, la]) => [(lo - lon0) * kx, (la - lat0) * ky] as XY)
  const GR = 2.1
  prism(glass, RECEPTION, GR - 0.4, GR + 3.9, false)
  // a plain base under it down to y = 0, in the slope's ground (it stood 1.7 m up on nothing in the model)
  prism(white, RECEPTION, 0, GR - 0.4, false)
  prism(white, RECEPTION, GR + 3.9, GR + 4.5, true)

  // the three stair supports under the lower spheres: two inclined plates,
  // tied front and back, a trapezoid face on and a wedge side on
  const GS = [2.6, 2.6, 0] // ground at the W, NNE and SSE supports
  LOWER.forEach((ang, k) => {
    const c = V[1 + k]
    const th = (ang + ROT) * D2R
    const rh: V3 = [Math.cos(th), Math.sin(th), 0], th2: V3 = [-Math.sin(th), Math.cos(th), 0]
    const g = GS[k], zt = c[2] - R + 2.2, zg = k === 2 ? 0 : g - 0.4
    // a point at radial offset r, tangential t (from the sphere's foot), height z
    const at = (r: number, t: number, z: number): V3 => [c[0] + rh[0] * r + th2[0] * t, c[1] + rh[1] * r + th2[1] * t, z]
    // r ranges and t ranges at the top and at the ground (the ground values are
    // reached at z = g, so the lowered foot continues the same slope)
    const rT = [-2.6, 2.6], rG = [1.4, 8.6], tTi = 1.3, tTo = 2.4, tGi = 6.4, tGo = 7.6
    const lerpZ = (a: number, b: number, z: number) => a + ((b - a) * (zt - z)) / (zt - g)
    for (const s of [-1, 1]) {
      const corner = (ri: number, outer: boolean, z: number): V3 => {
        const r = lerpZ(rT[ri], rG[ri], z)
        const t = s * lerpZ(outer ? tTo : tTi, outer ? tGo : tGi, z)
        return at(r, t, z)
      }
      // hexahedron: bottom ring then top ring
      const bot = [corner(0, false, zg), corner(1, false, zg), corner(1, true, zg), corner(0, true, zg)]
      const top = [corner(0, false, zt), corner(1, false, zt), corner(1, true, zt), corner(0, true, zt)]
      const mid = addv(at(0, 0, 0), [0, 0, 0])
      const cen = (...ps: V3[]) => ps.reduce((q, p) => addv(q, p, 1 / ps.length), [0, 0, 0] as V3)
      const C = cen(...bot, ...top)
      for (let i = 0; i < 4; i++) {
        const j = (i + 1) % 4
        qf(white, bot[i], bot[j], top[j], top[i], subv(cen(bot[i], bot[j], top[j], top[i]), C))
      }
      qf(white, top[0], top[1], top[2], top[3], [0, 0, 1])
      qf(white, bot[0], bot[1], bot[2], bot[3], [0, 0, -1])
      void mid
      // the stair window slot down the outer face
      const fz0 = Math.max(g + 3, zg + 3), fz1 = zt - 2.5
      const slot = (rr: number, z: number): V3 => {
        const r = lerpZ(rT[0], rG[0], z) + (lerpZ(rT[1], rG[1], z) - lerpZ(rT[0], rG[0], z)) * rr
        const t = s * (lerpZ(tTo, tGo, z) + 0.05)
        return at(r, t, z)
      }
      qf(win, slot(0.38, fz0), slot(0.62, fz0), slot(0.62, fz1), slot(0.38, fz1), [th2[0] * s, th2[1] * s, 0])
    }
    // ties between the plates, front and back, and a stair core
    const levels = D ? [0.25, 0.5, 0.75, 0.97] : [0.45, 0.97]
    for (const f of levels) {
      const z = g + (zt - g) * f
      for (const ri of [0, 1]) {
        const r = lerpZ(rT[ri], rG[ri], z) + (ri ? -0.4 : 0.4)
        const t = lerpZ(tTi, tGi, z)
        obox(white, [at(r, 0, 0)[0], at(r, 0, 0)[1]], [th2[0], th2[1]], t, 0.35, z - 0.6, z, true, true)
      }
    }
    // stair core, a slim box leaning with the support
    const coreR = (z: number) => (lerpZ(rT[0], rG[0], z) + lerpZ(rT[1], rG[1], z)) / 2
    const nseg = D ? 4 : 2
    for (let i = 0; i < nseg; i++) {
      const z0 = Math.max(zg, g) + ((zt - g) * i) / nseg, z1 = g + ((zt - g) * (i + 1)) / nseg
      const zc = (z0 + z1) / 2
      const p0 = at(coreR(zc), 0, 0)
      obox(white, [p0[0], p0[1]], [rh[0], rh[1]], 1.6, 1.2, z0, z1, true, i === 0)
    }
  })

  return { parts: [steel, white, win, lamp, glass] }
}

const STEEL = finish("steel", 0xdfe3e6, 0.12, 1)
const TUBE = { ...finish('tube', 0xdfe1df, 0.6), floodlight: (_p: V3, n: V3) => (n[2] > 0.6 ? 0.2 : 0.45) }
const LAMP = { name: 'lamp', color: 0xd9dde0, roughness: 0.5 }

async function main() {
  for (const D of [false, true]) {
    const { parts } = build(D)
    const [steel, white, win, lamp, glass] = parts
    await writeModel(D ? 'brussels-atomium.detail.glb' : 'brussels-atomium.glb', 'Atomium', [
      { part: steel, material: STEEL },
      { part: white, material: TUBE },
      { part: win, material: PALETTE.window },
      { part: glass, material: { ...PALETTE.window, name: 'window-2', color: 0x7d93a3 } },
      { part: lamp, material: LAMP },
    ], D ? 40000 : 6500, D ? 1_500_000 : 250_000, { generator: 'generators/brussels-atomium.ts' })
  }
}

if (import.meta.main) await main()
