/**
 * Reynolda House Museum of American Art, Winston-Salem (Charles Barton Keen,
 * 1917; museum wing 2005): procedural, CC0-1.0.
 * bun generators/wsnc-reynolda-house.ts  (writes the low and detail GLBs)
 *
 * Map frame: x east, y north, z up, metres, turned to bearing -10.9, the axis
 * of the main house in OSM way/31274569. The museum building, way/31274570,
 * is joined to the house's east wing by a roofed walkway, so the two are one
 * model. The geometry is laid out about (-80.28252, 36.12588) and written
 * about the anchor (-80.282325, 36.125928), the two outlines' joint centroid.
 * The small separate building west of the house (way/31357150) is not drawn.
 *
 * Measured: USGS_LPC_NC_Phase4_Forsyth_2017_LAS_2019 (flown 2017) at 0.5 m:
 * every eave, ridge, deck, chimney and flat roof, and each wing's angle. Z()
 * takes lidar metres above 272.89 m and subtracts B, the lowest ground the map
 * finds at the museum's east side; the house's lawns are 7 m higher. The lidar
 * lies about a metre south of OSM's outlines, and SHIFT moves the whole model
 * onto them. Trees hide the north roof's edge and the walkway from the lidar:
 * the first mirrors the south, the second is scaled from photo 1.
 *
 * Published: Keen's drawings of 11 January 1915 (1/8 inch to the foot), which
 * give the window places of the west wing and of the house's north side.
 *
 * Photos and drawings (evidence, https://commons.wikimedia.org/wiki/File:...):
 *  1 Winston-Salem_-_Reynolda_House_01.jpg, P. Hughes, CC BY 4.0 (east wing)
 *  2 Winston-Salem_-_Reynolda_House_02.jpg, P. Hughes, CC BY 4.0 (south-east)
 *  3 Reynolda_house_front_2021.jpg, Zsrarticle, CC BY-SA 4.0 (south front)
 *  4 Reynolda_House_Front_Lawn.JPG, Mcintern2012, CC0 (south front)
 *  5 Reynolda_north_facade_1919_1.jpg and _3.jpg, Thomas Warren Sears, public
 *    domain (lake porch)
 *  6 Front_and_End_Elevations,_Country_Residence_near_Winston-Salem_for_R.J.
 *    _Reynolds,_Esq._-_DPLA_-_0f9db5bd32b85747b0525e2c97ca0f06.jpg and
 *    Rear_Elevation,_..._-_DPLA_-_deeb18e68fe0465416b0d025b4d479dc.jpg,
 *    Charles Barton Keen, public domain
 *  https://www.flickr.com/photos/hayesandjenn/5306467163/, jdeeringdavis, CC BY 2.0
 * Roof plan and colours: NC OneMap state orthophotos (terms: free and
 * unrestricted use). Look-only: none.
 *
 * Estimated: the lake porch and north front are drawn as in 1919, the newest
 * photos of them; the porch's reach is from the orthophoto and the drawings;
 * the east wing's north windows repeat its south side. No open photo shows the
 * museum wing: its roofs are measured, its walls are left plain. The 1919
 * porte-cochere on the south front is gone and is not drawn. Left out: the
 * fountain and statue in the forecourt (separate objects), terraces and
 * garden walls (ground), awnings, downpipes.
 */
import { Part, writeGlb, type V3, type MaterialSpec } from './mesh'
import { PALETTE, finish } from './palette'

// ================================================================== the kit
// Building pieces in turned sub-frames, shared with wsnc-graylyn.ts.

/** A sub-frame: origin in the model frame, turned `a` degrees clockwise; `b` is the level taken off every height. */
export type Fr = { ox: number; oy: number; c: number; s: number; b: number }
const R = Math.PI / 180
export const frame = (ox: number, oy: number, a: number, b: number): Fr => ({ ox, oy, c: Math.cos(a * R), s: Math.sin(a * R), b })
export const P = (f: Fr, x: number, y: number, z: number): V3 => [f.ox + x * f.c + y * f.s, f.oy - x * f.s + y * f.c, Math.max(0, z - f.b)]
/** A frame inside a frame. */
export const sub = (f: Fr, ox: number, oy: number, a: number): Fr => {
  const c = Math.cos(a * R), s = Math.sin(a * R)
  return { ox: f.ox + ox * f.c + oy * f.s, oy: f.oy - ox * f.s + oy * f.c, c: c * f.c - s * f.s, s: s * f.c + c * f.s, b: f.b }
}
/** A flat convex polygon, counter-clockwise from its outside. */
export function poly(p: Part, pts: V3[]) {
  for (let i = 1; i < pts.length - 1; i++) {
    const [a, b, c] = [pts[0], pts[i], pts[i + 1]]
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
    if (Math.hypot(u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]) > 1e-4) p.tri(a, b, c)
  }
}
export function box(p: Part, f: Fr, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, o: { top?: Part | null; bottom?: boolean } = {}) {
  const r = (z: number) => [P(f, x0, y0, z), P(f, x1, y0, z), P(f, x1, y1, z), P(f, x0, y1, z)]
  p.loft([r(z0), r(z1)])
  if (o.top !== null) (o.top ?? p).cap(r(z1), true)
  if (o.bottom) p.cap(r(z0), false)
}
/** A prism along x. `prof` is [y, z] corners, counter-clockwise from +x; `edge[i]` clads corner i to i + 1. */
export function prism(f: Fr, prof: [number, number][], x0: number, x1: number, edge: (Part | null)[], cap0: Part | null, cap1: Part | null = cap0) {
  prof.forEach(([y, z], i) => {
    const [y2, z2] = prof[(i + 1) % prof.length]
    const e = edge[i % edge.length]
    if (e) poly(e, [P(f, x1, y, z), P(f, x0, y, z), P(f, x0, y2, z2), P(f, x1, y2, z2)])
  })
  if (cap1) poly(cap1, prof.map(([y, z]) => P(f, x1, y, z)))
  if (cap0) poly(cap0, [...prof].reverse().map(([y, z]) => P(f, x0, y, z)))
}
/** A hipped or decked roof from an eaves rectangle up to a top one, with a fascia `t` deep and a soffit. */
export function hip(p: Part, f: Fr, e: [number, number, number, number], z: number, top: [number, number, number, number], zt: number, fascia: Part, t = 0.25, deck: Part | null = p) {
  const ring = ([x0, x1, y0, y1]: number[], h: number) => [P(f, x0, y0, h), P(f, x1, y0, h), P(f, x1, y1, h), P(f, x0, y1, h)]
  const a = ring(e, z), b = ring(top, zt), l = ring(e, z - t)
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4
    poly(p, [a[i], a[j], b[j], b[i]])
    fascia.quad(l[i], l[j], a[j], a[i])
  }
  if (deck) poly(deck, b)
  fascia.cap(l, false)
}
export function column(p: Part, f: Fr, x: number, y: number, r0: number, r1: number, z0: number, z1: number, n: number) {
  const ring = (r: number, z: number) => Array.from({ length: n }, (_, i) => P(f, x + r * Math.cos((2 * Math.PI * i) / n), y + r * Math.sin((2 * Math.PI * i) / n), z))
  const a = ring(r0, z0), b = ring(r1, z1), c = P(f, x, y, 0)
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n
    const nrm = (q: V3): V3 => [q[0] - c[0], q[1] - c[1], 0]
    const u = (q: V3): V3 => { const m = nrm(q), h = Math.hypot(m[0], m[1]) || 1; return [m[0] / h, m[1] / h, 0] }
    p.tri(a[i], a[j], b[j], undefined, undefined, undefined, [u(a[i]), u(a[j]), u(b[j])])
    p.tri(a[i], b[j], b[i], undefined, undefined, undefined, [u(a[i]), u(b[j]), u(b[i])])
  }
}

/** A wall line from (x0, y0) to (x1, y1), its outside on the right; `u` runs along it and `d` out from it. */
export type Wall = { f: Fr; x0: number; y0: number; ux: number; uy: number; L: number }
export const wall = (f: Fr, x0: number, y0: number, x1: number, y1: number): Wall => {
  const L = Math.hypot(x1 - x0, y1 - y0)
  return { f, x0, y0, ux: (x1 - x0) / L, uy: (y1 - y0) / L, L }
}
export const W = (w: Wall, u: number, z: number, d: number) => P(w.f, w.x0 + w.ux * u + w.uy * d, w.y0 + w.uy * u - w.ux * d, z)
export const panel = (p: Part, w: Wall, u0: number, u1: number, z0: number, z1: number, d = 0.04) =>
  p.quad(W(w, u0, z0, d), W(w, u1, z0, d), W(w, u1, z1, d), W(w, u0, z1, d))
/** A solid standing out from the wall between `d0` and `d1`. */
export function block(p: Part, w: Wall, u0: number, u1: number, z0: number, z1: number, d1: number, d0 = 0) {
  const q = (u: number, z: number, d: number) => W(w, u, z, d)
  p.quad(q(u0, z0, d1), q(u1, z0, d1), q(u1, z1, d1), q(u0, z1, d1))
  p.quad(q(u0, z1, d1), q(u1, z1, d1), q(u1, z1, d0), q(u0, z1, d0))
  p.quad(q(u0, z0, d0), q(u1, z0, d0), q(u1, z0, d1), q(u0, z0, d1))
  p.quad(q(u0, z0, d0), q(u0, z0, d1), q(u0, z1, d1), q(u0, z1, d0))
  p.quad(q(u1, z0, d1), q(u1, z0, d0), q(u1, z1, d0), q(u1, z1, d1))
}
/** A round-headed panel: jambs from z0 to the springing zs, then a semicircle. */
export function arch(p: Part, w: Wall, uc: number, r: number, z0: number, zs: number, d = 0.04, n = 10) {
  const pts: V3[] = [W(w, uc - r, z0, d), W(w, uc + r, z0, d)]
  for (let i = 0; i <= n; i++) pts.push(W(w, uc + r * Math.cos((Math.PI * i) / n), zs + r * Math.sin((Math.PI * i) / n), d))
  poly(p, pts)
}
/** Writes the low and detail GLBs, moving the parts by (dx, dy) in the map frame. */
export async function writeBoth(id: string, build: (detail: boolean) => Array<{ part: Part; material: MaterialSpec }>, dx = 0, dy = 0) {
  for (const detail of [false, true]) {
    const parts = build(detail)
    for (const { part } of parts)
      for (let i = 0; i < part.pos.length; i += 3) { part.pos[i] += dx; part.pos[i + 2] -= dy }
    const file = `models/${id}${detail ? '.detail' : ''}.glb`
    const glb = writeGlb(id, parts, { license: 'CC0-1.0' })
    await Bun.write(new URL(`../${file}`, import.meta.url).pathname, glb)
    console.log(file, parts.reduce((n, q) => n + q.part.triangles, 0), 'triangles', glb.length, 'bytes')
  }
}

// ================================================================ the house
const B = 0 // lidar metres (above 272.89) of the model's y = 0
const SHIFT = [-18.23 - 0.2, -1.93 + 1.0] // to the anchor, then lidar to OSM (see the header)
const XC = -20.15 // the main house's centre line
const X0 = -35.8, X1 = -4.5
const EAVE = 12.6, DECK = 19.9, YS = -16.8, YN = 5.9, YC = (YS + YN) / 2

export function build(detail: boolean) {
  const stucco = new Part(), tile = new Part(), green = new Part(), rock = new Part(), win = new Part(), glass = new Part()
  const F = frame(0, 0, 0, B)
  const N = detail ? 14 : 8

  /** A sash window: glass, and in the detail model its frame, bars, sill and louvred shutters. */
  const sash = (w: Wall, u: number, z0: number, z1: number, wd = 1.05, o: { shut?: boolean; lights?: number; frame?: Part } = {}) => {
    const h = wd / 2, fr = o.frame ?? stucco, lights = o.lights ?? 1
    if (o.shut !== false) for (const s of [-1, 1]) {
      const a = u + s * (h + 0.1), b = a + s * 0.52
      if (detail) block(green, w, Math.min(a, b), Math.max(a, b), z0, z1, 0.07)
      else panel(green, w, Math.min(a, b), Math.max(a, b), z0, z1)
    }
    if (!detail) return panel(win, w, u - h, u + h, z0, z1)
    panel(fr, w, u - h - 0.08, u + h + 0.08, z0 - 0.08, z1 + 0.08, 0.025)
    const n = lights
    for (let i = 0; i < n; i++) {
      const a = u - h + (wd * i) / n + (i ? 0.05 : 0), b = u - h + (wd * (i + 1)) / n - (i < n - 1 ? 0.05 : 0)
      panel(win, w, a, b, z0, z1, 0.05)
      panel(fr, w, a, b, (z0 + z1) / 2 - 0.035, (z0 + z1) / 2 + 0.035, 0.065)
      panel(fr, w, (a + b) / 2 - 0.025, (a + b) / 2 + 0.025, z0, z1, 0.06)
    }
    block(stucco, w, u - h - 0.14, u + h + 0.14, z0 - 0.16, z0 - 0.06, 0.12)
  }
  /** A green-framed screen of French windows under a row of transoms. */
  const french = (w: Wall, u: number, wd: number, z0: number, z1: number, leaves = 4) => {
    const a = u - wd / 2
    panel(green, w, a, a + wd, z0, z1, 0.03)
    const n = detail ? leaves : 2, g = detail ? 0.1 : 0.16, zt = z1 - 0.62
    for (let i = 0; i < n; i++) {
      const l = a + (wd * i) / n + g, r = a + (wd * (i + 1)) / n - g
      panel(win, w, l, r, z0 + 0.28, zt - 0.08, 0.05)
      panel(win, w, l, r, zt + 0.08, z1 - 0.1, 0.05)
      if (detail) for (const k of [1, 2]) panel(green, w, l, r, z0 + 0.28 + ((zt - z0 - 0.36) * k) / 3 - 0.02, z0 + 0.28 + ((zt - z0 - 0.36) * k) / 3 + 0.02, 0.06)
    }
  }
  /** A bracketed sleeping-porch opening glazed in green. */
  const porch = (w: Wall, u: number, wd: number, z0: number, z1: number, lights = 3) => {
    panel(green, w, u - wd / 2, u + wd / 2, z0, z1, 0.03)
    const n = detail ? lights : 1, g = 0.09
    for (let i = 0; i < n; i++) panel(win, w, u - wd / 2 + (wd * i) / n + g, u - wd / 2 + (wd * (i + 1)) / n - g, z0 + 0.09, z1 - 0.09, 0.05)
    if (!detail) return
    for (const s of [-1, 1]) // the corner brackets
      poly(stucco, (s < 0 ? [[0, 0], [0, -0.32], [0.32, 0]] : [[0, 0], [-0.32, 0], [0, -0.32]]).map(([du, dz]) => W(w, u + (s * wd) / 2 + du, z1 + dz, 0.07)))
    block(stucco, w, u - wd / 2 - 0.1, u + wd / 2 + 0.1, z0 - 0.12, z0, 0.1)
  }

  // ------------------------------------------------------------- main block
  box(stucco, F, X0, X1, -15.3, 4.4, 0, EAVE - 0.25, { top: null })
  // the slope kicks out below the dormers' feet
  const KY = 2.7, KZ = 14.05
  prism(F, [[YS, EAVE - 0.25], [YN, EAVE - 0.25], [YN, EAVE], [YN - KY, KZ], [YS + KY, KZ], [YS, EAVE]], X0, X1,
    [stucco, stucco, tile, null, tile, stucco], stucco)
  prism(F, [[YS + KY, KZ], [YN - KY, KZ], [-3.55, DECK], [-7.35, DECK]], X0, X1, [null, tile, rock, tile], stucco)
  if (detail) for (const x of [X0, X1]) for (const [ya, za, yb, zb] of [[YS, EAVE, YS + KY, KZ], [YS + KY, KZ, -7.35, DECK], [YN, EAVE, YN - KY, KZ], [YN - KY, KZ, -3.55, DECK]]) { // raking boards
    const s = x === X0 ? -1 : 1, q = (y: number, z: number, d: number) => P(F, x + s * d, y, z)
    const v: V3[] = [q(ya, za - 0.3, 0.1), q(yb, zb - 0.3, 0.1), q(yb, zb + 0.04, 0.1), q(ya, za + 0.04, 0.1)]
    const inn: V3[] = [q(ya, za - 0.3, 0), q(yb, zb - 0.3, 0), q(yb, zb + 0.04, 0), q(ya, za + 0.04, 0)]
    const flip = (s > 0) === (ya < yb)
    poly(stucco, flip ? v : [...v].reverse())
    for (const [i, j] of [[0, 1], [2, 3]]) poly(stucco, flip ? [inn[i], inn[j], v[j], v[i]] : [v[i], v[j], inn[j], inn[i]])
  }
  // terrace edge, columns and the glazed south porch: nine bays
  box(stucco, F, X0, X1, -16.55, -15.3, 0, 9.72)
  const south = wall(F, X0, -15.3, X1, -15.3), PITCH = 3.24
  for (let i = 0; i < 10; i++) {
    const x = XC + (i - 4.5) * PITCH
    column(stucco, F, x, -16.0, 0.38, 0.32, 9.72, EAVE - 0.25, N)
    if (detail) box(stucco, F, x - 0.42, x + 0.42, -16.42, -15.58, 12.15, EAVE - 0.25, { bottom: true, top: null })
    if (i < 9) french(south, x + PITCH / 2 - X0, PITCH - 0.5, 9.75, 12.3)
  }
  for (const x of [X0, X1 - 0.6]) box(stucco, F, x, x + 0.6, -16.4, -15.3, 9.72, EAVE - 0.25, { top: null })

  // The long dormers front and back, each with a pediment at both ends.
  for (const G of [F, sub(F, 2 * XC, 2 * YC, 180)]) { // the north one is the south one turned about
    const back = G !== F
    const D0 = XC - 14.0, D1 = XC + 14.0, yw = -14.1, ye = -14.45, zf = 13.7, ze = 16.15
    box(stucco, G, D0 + 0.25, D1 - 0.25, yw, -11, zf, ze, { top: null })
    prism(G, [[ye, ze - 0.2], [-9.9, ze - 0.2], [-9.9, 17.98], [ye, ze]], XC - 11.05, XC + 11.05, [stucco, null, tile, stucco], null)
    for (const s of [-1, 1]) {
      const c = XC + s * 11.05, h = 3.15
      const g = sub(G, c, ye - 0.12, -90) // x runs north, y runs west
      prism(g, [[-h, ze - 0.2], [h, ze - 0.2], [h, ze], [0, 18.0], [-h, ze]], 0, 4.8, [stucco, stucco, tile, tile, stucco], stucco, null)
      const pw = wall(G, c - h, ye - 0.12, c + h, ye - 0.12)
      if (detail) { // raking cornice
        for (const k of [0, 1]) {
          const a = k ? 2 * h : 0, zr = ze + 0.02
          const o: V3[] = [W(pw, a, zr, 0.12), W(pw, h, 18.06, 0.12), W(pw, h, 17.78, 0.12), W(pw, a + (k ? -0.45 : 0.45), zr, 0.12)]
          const m: V3[] = [W(pw, a, zr, 0), W(pw, h, 18.06, 0), W(pw, h, 17.78, 0), W(pw, a + (k ? -0.45 : 0.45), zr, 0)]
          poly(stucco, k ? o : [...o].reverse())
          poly(tile, k ? [o[0], m[0], m[1], o[1]] : [o[1], m[1], m[0], o[0]])
          poly(stucco, k ? [o[2], m[2], m[3], o[3]] : [o[3], m[3], m[2], o[2]])
        }
        block(stucco, pw, 0, 2 * h, ze - 0.2, ze + 0.02, 0.12)
      }
    }
    const w = wall(G, D0, yw, D1, yw)
    for (const s of [-1, 1]) for (const [o, on] of [[12.5, true], [9.9, true], [6.8, !back]] as const)
      if (on) sash(w, 14 + s * o, 14.3, 15.75, 1.05)
    const n = back ? 6 : 5, span = back ? 13.6 : 10.3
    for (let i = 0; i < n; i++) porch(w, 14 + (i - (n - 1) / 2) * (span / n), span / n - 0.38, 14.25, 15.85, 2)
  }

  // ---------------------------------------------------- lake porch and north
  const north = wall(F, X1, 4.4, X0, 4.4) // u runs west
  const cN = X1 - XC
  { // a bowed porch on six columns, its flat roof behind a plaster parapet
    const chord = 7.7, y0 = 4.4, rise = 5.4, r = (chord * chord + rise * rise) / (2 * rise), yc = y0 + rise - r
    const a0 = Math.asin((y0 - yc) / r), n = detail ? 20 : 12
    const pt = (rad: number, i: number, z: number, m = n): V3 => { const a = a0 + ((Math.PI - 2 * a0) * i) / m; return P(F, XC + rad * Math.cos(a), yc + rad * Math.sin(a), z) }
    const arcWall = (rad: number, z0: number, z1: number, inside = false) => {
      for (let i = 0; i < n; i++) {
        const q = [pt(rad, i, z0), pt(rad, i + 1, z0), pt(rad, i + 1, z1), pt(rad, i, z1)]
        poly(stucco, inside ? q.reverse() : q)
      }
    }
    const deck = (rad: number, z: number, up: boolean, p: Part) => {
      const c = P(F, XC, y0, z)
      for (let i = 0; i < n; i++) up ? p.tri(c, pt(rad, i, z), pt(rad, i + 1, z)) : p.tri(c, pt(rad, i + 1, z), pt(rad, i, z))
    }
    const lip = (ra: number, rb: number, z: number, up = true) => {
      for (let i = 0; i < n; i++) { const q = [pt(ra, i, z), pt(rb, i, z), pt(rb, i + 1, z), pt(ra, i + 1, z)]; poly(stucco, up ? q : q.reverse()) }
    }
    arcWall(r, 0, 9.65); deck(r, 9.65, true, stucco)
    arcWall(r, 12.5, 13.9); arcWall(r - 0.3, 13.1, 13.9, true); lip(r - 0.3, r, 13.9)
    deck(r - 0.3, 13.1, true, rock); deck(r, 12.5, false, stucco)
    // the pergola ledge round it
    arcWall(r + 0.55, 12.62, 12.8); lip(r, r + 0.55, 12.8); lip(r, r + 0.55, 12.62, false)
    for (let i = 0; i < 6; i++) {
      const a = a0 + ((Math.PI - 2 * a0) * (i + 0.18)) / 5.36
      column(stucco, F, XC + (r - 0.45) * Math.cos(a), yc + (r - 0.45) * Math.sin(a), 0.38, 0.32, 9.65, 12.5, N)
    }
    french(north, cN, 3.0, 9.75, 12.2)
    for (const s of [-1, 1]) french(north, cN + s * 4.6, 2.2, 9.75, 12.2, 2)
  }
  for (const s of [-1, 1]) {
    for (const o of [9.9, 13.0]) porch(north, cN + s * o, 2.1, 10.35, 12.1, 3)
    for (const o of [15.3, 11.45]) column(stucco, F, XC + s * o, 5.15, 0.36, 0.3, 9.6, EAVE - 0.25, N)
    box(stucco, F, XC + s * 11.8 - 3.8, XC + s * 11.8 + 3.8, 4.4, 5.6, 0, 9.6)
    // the round-topped attic dormers
    const x = XC + s * 7.1, yF = -0.95, w = wall(F, x + 1.0, yF, x - 1.0, yF), n = detail ? 8 : 5
    const top = (t: number) => 18.95 + 0.42 * Math.sin(Math.PI * t)
    const prof: [number, number][] = [[1, 17.6], [-1, 17.6]]
    for (let i = 0; i <= n; i++) prof.push([-1 + (2 * i) / n, top(i / n)])
    // prism runs south from the front; its profile's y is west
    prism(sub(F, x, yF, 90), prof.map(([y, z]): [number, number] => [y, z]).reverse(), 0, 2.4, [...Array(n).fill(tile), stucco, null, stucco], stucco, null)
    panel(win, w, 0.22, 1.78, 18.15, 18.9)
    if (detail) for (const [a, b] of [[0.22, 1.0], [1.0, 1.78]]) for (const [z0, z1] of [[18.15, 18.9], [18.9, 18.15]]) { // crossed bars
      const d = 0.055, t = 0.05
      const q: V3[] = z0 < z1 ? [W(w, a, z0, d), W(w, a + t, z0, d), W(w, b, z1, d), W(w, b - t, z1, d)] : [W(w, b - t, z1, d), W(w, b, z1, d), W(w, a + t, z0, d), W(w, a, z0, d)]
      poly(stucco, q)
    }
  }

  // --------------------------------------------------- the gable ends' windows
  for (const [w, sgn] of [[wall(F, X1, -15.3, X1, 4.4), 1], [wall(F, X0, 4.4, X0, -15.3), -1]] as const) {
    // only the south corner of each end stands clear of its wing
    const u = sgn > 0 ? 1.7 : w.L - 1.7
    french(w, u, 2.0, 9.75, 12.2, 2)
    sash(w, sgn > 0 ? 5.3 : w.L - 5.3, 13.7, 15.2, 0.95, { shut: false })
    for (const k of [-1, 1]) { // the quarter fanlights either side of the stack
      const c = (sgn > 0 ? YC + 15.3 : 4.4 - YC) + k * 2.35, m = detail ? 6 : 4, pts: V3[] = [W(w, c, 17.45, 0.05)]
      for (let i = 0; i <= m; i++) { const t = ((Math.PI / 2) * (k > 0 ? i : m - i)) / m; pts.push(W(w, c + k * 0.95 * Math.cos(t), 17.45 + 0.95 * Math.sin(t), 0.05)) }
      poly(win, pts)
    }
  }

  // --------------------------------------------------------------- chimneys
  const stack = (f: Fr, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) => {
    box(rock, f, x0, x1, y0, y1, z0, z1 - 0.18, { top: null })
    box(rock, f, x0 - 0.1, x1 + 0.1, y0 - 0.1, y1 + 0.1, z1 - 0.18, z1, { bottom: true })
  }
  stack(F, X0 - 0.12, X0 + 1.45, -7.75, -3.55, 14.5, 21.4)
  stack(F, X1 - 1.45, X1 + 0.12, -7.75, -3.55, 14.5, 21.4)
  stack(F, XC - 1.55, XC + 1.55, 0.35, 2.05, 15.5, 21.4)

  // -------------------------------------------------------------- the wings
  /** A wing's roof: gabled into the house at one end, hipped to a louvred gablet at the other (`end` is its eaves). */
  const wingRoof = (f: Fr, ya: number, yb: number, yr: number, z: number, zr: number, from: number, end: number) => {
    const s = Math.sign(end - from), zg = zr - 0.8, k = (zg - z) / (zr - z)
    const xg = end - s * 2.2, gy0 = ya + (yr - ya) * k, gy1 = yb + (yr - yb) * k
    const rect = (a: number, b: number, c: number, d: number): [number, number, number, number] => [Math.min(a, b), Math.max(a, b), c, d]
    hip(tile, f, rect(from, end, ya, yb), z, rect(from, xg, gy0, gy1), zg, stucco, 0.25, null)
    prism(f, [[gy0, zg], [gy1, zg], [yr, zr]], Math.min(from, xg), Math.max(from, xg), [null, tile, tile], stucco)
    if (detail) { // louvres
      const w = s > 0 ? wall(f, xg, gy0, xg, gy1) : wall(f, xg, gy1, xg, gy0)
      for (const h of [0.12, 0.3, 0.48]) { const m = (w.L / 2) * (1 - h / 0.8) - 0.18; panel(rock, w, w.L / 2 - m, w.L / 2 + m, zg + h, zg + h + 0.08, 0.04) }
    }
  }
  /** A pent roof along a wall; `m0` and `m1` mitre an end round an outside corner to meet the next one. */
  const pent = (w: Wall, u0: number, u1: number, z: number, out: number, m0 = false, m1 = false, rise = 0.55) => {
    const q = (u: number, h: number, d: number) => W(w, u, h, d)
    const o0 = m0 ? u0 - out : u0, o1 = m1 ? u1 + out : u1
    poly(tile, [q(o0, z, out), q(o1, z, out), q(u1, z + rise, 0), q(u0, z + rise, 0)])
    poly(stucco, [q(o0, z - 0.18, out), q(o1, z - 0.18, out), q(o1, z, out), q(o0, z, out)])
    poly(stucco, [q(u0, z - 0.18, 0), q(u1, z - 0.18, 0), q(o1, z - 0.18, out), q(o0, z - 0.18, out)])
    if (!m0) poly(stucco, [q(u0, z - 0.18, 0), q(u0, z - 0.18, out), q(u0, z, out), q(u0, z + rise, 0)])
    if (!m1) poly(stucco, [q(u1, z - 0.18, out), q(u1, z - 0.18, 0), q(u1, z + rise, 0), q(u1, z, out)])
  }
  /** A white panelled door under a transom, in a plain surround. */
  const door = (w: Wall, u: number, z0: number) => {
    for (const k of [-1, 1]) block(stucco, w, u + k * 0.68 - 0.14, u + k * 0.68 + 0.14, z0, z0 + 2.75, 0.16)
    block(stucco, w, u - 0.95, u + 0.95, z0 + 2.75, z0 + 3.0, 0.24)
    panel(win, w, u - 0.5, u + 0.5, z0 + 2.2, z0 + 2.65, 0.04)
    if (detail) for (const [c, d] of [[0.25, 1.0], [1.15, 2.0]]) for (const k of [-0.25, 0.25]) block(stucco, w, u + k - 0.19, u + k + 0.19, z0 + c, z0 + d, 0.07)
  }

  { // east wing
    const f = sub(F, 5.5, -5, 14.7), ya = -7.6, yb = 0.3, xe = 11.6
    box(stucco, f, -10.5, xe, ya, yb, 0, 15.85, { top: null })
    wingRoof(f, -8.15, 0.85, -3.65, 16.1, 18.75, -11, 12.15)
    stack(f, 8.0, 9.5, -5.0, -2.3, 16.8, 20.0)
    const s = wall(f, -10.5, ya, xe, ya), e = wall(f, xe, ya, xe, yb), n = wall(f, xe, yb, -10.5, yb)
    const S = (x: number) => x + 10.5, NN = (x: number) => xe - x
    pent(s, S(7.7), s.L, 12.6, 1.1, false, true); pent(e, 0, e.L, 12.6, 1.1, true, true); pent(n, 0, 19.2, 12.6, 1.1, true)
    for (const x of [-4.9, -1.9, 1.0, 3.8, 6.4]) sash(s, S(x), 13.75, 15.35)
    for (const x of [-5.3, 1.0, 3.8, 6.4]) sash(s, S(x), 10.15, 11.85)
    door(s, S(-2.1), 9.3)
    porch(s, S(9.7), 2.6, 13.75, 15.45); french(s, S(9.7), 2.6, 9.3, 12.2)
    for (let i = 0; i < 3; i++) { porch(e, 1.45 + i * 2.5, 1.75, 13.75, 15.45, 2); french(e, 1.45 + i * 2.5, 1.9, 9.3, 12.2, 2) }
    for (const x of [-5.6, -1.9, 1.8, 5.4]) { sash(n, NN(x), 13.75, 15.35); sash(n, NN(x), 10.15, 11.85) }
    porch(n, NN(9.7), 2.6, 13.75, 15.45); porch(n, NN(9.7), 2.6, 10.0, 12.1)

    // the roofed walkway to the museum, open on round columns
    const x1 = 21.9
    prism(f, [[-4.5, 12.35], [0.25, 12.35], [0.25, 12.6], [-2.1, 13.7], [-4.5, 12.6]], xe, x1, [stucco, stucco, tile, tile, stucco], stucco)
    for (const x of [13.9, 17.0, 20.1]) for (const y of [-4.05, -0.2]) column(stucco, f, x, y, 0.36, 0.3, 0, 12.35, N)
  }

  { // west (kitchen) wing: two storeys to the south, a stone basement below them to the north
    const f = sub(F, -46, -9, -19.1), xw = -10.2, xe = 13.5, ya = -5.2, yb = 3.3
    box(stucco, f, xw, xe, ya, yb, 0, 15.85, { top: null })
    wingRoof(f, -5.75, 3.85, -0.95, 16.1, 18.85, 14.5, -10.75)
    stack(f, -2.65, -0.95, -1.9, 0.3, 17.6, 20.4)
    box(rock, f, xw - 0.12, xe, -1.0, yb + 0.12, 0, 9.55, { top: null })
    box(rock, f, xw - 0.12, xw + 1, ya, -1.0, 0, 9.55, { top: null })
    const s = wall(f, xw, ya, xe, ya), n = wall(f, xe, yb, xw, yb), w = wall(f, xw, yb, xw, ya)
    const S = (x: number) => x - xw, NN = (x: number) => xe - x
    pent(s, 0, s.L - 4.6, 12.6, 1.1, true); pent(w, 0, w.L, 12.6, 1.1, false, true); pent(n, 0, n.L - 3.8, 9.65, 1.1, false, false, 0.45)
    porch(s, S(-8.3), 2.7, 13.75, 15.45); porch(s, S(-8.3), 2.7, 9.9, 12.1)
    sash(s, S(-4.8), 13.75, 15.35, 1.75, { lights: 2 })
    for (const x of [-1.3, 2.2, 5.7]) sash(s, S(x), 13.75, 15.35)
    sash(s, S(-4.9), 10.15, 11.85); sash(s, S(2.2), 10.15, 11.85); sash(s, S(6.6), 10.15, 11.85, 2.6, { lights: 3, shut: false })
    door(s, S(-1.4), 9.3)
    for (const [z0, z1] of [[13.75, 15.35], [10.55, 12.1]]) {
      for (const x of [-3.9, 2.2, 7.2, 11.0]) sash(n, NN(x), z0, z1, 1.75, { lights: 2, shut: x < 11 })
      sash(n, NN(-0.9), z0 + 0.3, z1, 0.65, { shut: false })
      porch(n, NN(-8.2), 2.7, z0, z1 + 0.05)
    }
    const nb = wall(f, xe, yb + 0.12, xw, yb + 0.12), wb = wall(f, xw - 0.12, yb, xw - 0.12, ya)
    for (const x of [-3.6, 2.4, 6.3]) panel(win, nb, NN(x) - 0.85, NN(x) + 0.85, 7.5, 8.95)
    panel(green, nb, NN(8.7), NN(7.6), 6.5, 8.95)
    arch(win, nb, NN(-8.2), 1.25, 6.7, 7.75, 0.04, detail ? 12 : 8)
    for (let i = 0; i < 3; i++) {
      const u = 1.55 + i * 2.7
      arch(win, wb, u, 0.95, 6.9, 7.9, 0.04, detail ? 12 : 8)
      french(w, u, 1.5, 10.1, 12.2, 2)
      if (i !== 1) porch(w, i ? w.L - 2.2 : 2.2, 2.8, 13.75, 15.45, 2)
    }
  }

  // ------------------------------------------------------- the museum building
  {
    const f = sub(F, 30, 0, 14.1)
    // the green-roofed entrance pavilion, with a cross-gabled bay to the south-west
    box(stucco, f, -0.4, 8.7, -21.0, -7.4, 0, 12.45, { top: null })
    hip(tile, f, [-1.0, 9.3, -21.7, -6.8], 12.7, [4.1, 4.2, -17.4, -10.8], 16.0, stucco)
    box(stucco, f, -1.0, 3.7, -23.9, -20.5, 0, 12.4, { top: null })
    const g = sub(f, 1.35, -24.3, -90)
    prism(g, [[-2.75, 12.3], [2.75, 12.3], [2.75, 12.5], [0, 14.1], [-2.75, 12.5]], 0, 5.2, [stucco, stucco, tile, tile, stucco], stucco)
    box(stucco, f, 2.9, 4.1, -15.2, -13.9, 15.0, 16.9, { top: null })
    hip(tile, f, [2.7, 4.3, -15.4, -13.7], 16.9, [3.5, 3.5, -14.55, -14.55], 17.35, stucco, 0.12)
    // the indoor pool under its glass roof
    box(stucco, f, 8.7, 30.1, -19.6, -8.8, 0, 9.4, { top: null })
    prism(f, [[-19.8, 9.3], [-8.6, 9.3], [-8.6, 9.55], [-14.2, 12.65], [-19.8, 9.55]], 8.7, 30.3, [stucco, stucco, glass, glass, stucco], glass)
    const ribs = detail ? 14 : 7
    for (let i = 0; i <= ribs; i++) {
      const x = 8.75 + ((30.25 - 8.95) * i) / ribs, t = detail ? 0.12 : 0.2, h = 0.07
      for (const y of [-19.8, -8.6]) {
        const q: V3[] = [P(f, x, y, 9.55 + h), P(f, x + t, y, 9.55 + h), P(f, x + t, -14.2, 12.65 + h), P(f, x, -14.2, 12.65 + h)]
        poly(stucco, y < -14 ? q : q.reverse())
      }
    }
    if (detail) for (const [y0, y1] of [[-17.1, -16.95], [-11.45, -11.3]]) {
      const z = (y: number) => 12.65 - Math.abs(y + 14.2) * 0.5536 + 0.09
      poly(stucco, [P(f, 8.75, y0, z(y0)), P(f, 30.2, y0, z(y0)), P(f, 30.2, y1, z(y1)), P(f, 8.75, y1, z(y1))])
    }
    // the flat link, and the taller stair block on it
    box(stucco, f, 1.15, 8.7, -7.4, 3.6, 0, 13.1)
    box(stucco, f, 8.7, 11.0, 0, 4.8, 0, 13.4)
    box(stucco, f, -0.6, 5.0, -0.7, 2.9, 0, 17.1)
    // the gallery under one long tiled slope, with a raised light along it
    const k = 0.595, zr = (x: number) => 12.5 + k * x
    const g2 = sub(f, 0, 3.6, -90) // x runs north, y runs west
    prism(g2, [[-7.4, 0], [5.9, 0], [5.9, zr(-5.9) - 0.1], [-7.4, zr(7.4) - 0.1]], 0, 29.9, [null, stucco, null, stucco], stucco)
    prism(g2, [[-7.5, zr(7.5) - 0.2], [6.6, zr(-6.6) - 0.2], [6.6, zr(-6.6)], [-7.5, zr(7.5)]], -0.35, 30.25, [stucco, stucco, tile, stucco], stucco)
    prism(g2, [[-2.6, 13.6], [2.5, 10.9], [2.5, 12.25], [-2.6, 14.05]], 1.2, 21.8, [null, stucco, tile, null], stucco)
    // the galleries and stores behind: flat roofs between three lean-to skylight ridges
    box(stucco, f, 7.5, 12.0, 4.8, 33.3, 0, 13.8)
    const shed = (y0: number, z0: number, y1: number, z1: number, top: Part) =>
      prism(f, [[y0, 0], [y1, 0], [y1, z1], [y0, z0]], 12.0, 33.2, [null, stucco, top, stucco], stucco)
    shed(4.8, 12.6, 10.8, 15.0, rock); shed(10.8, 13.8, 19.0, 13.8, stucco); shed(19.0, 13.9, 24.9, 15.6, stucco); shed(24.9, 12.7, 33.3, 15.0, stucco)
  }

  return [
    { part: stucco, material: finish('stucco', 0xf3ecdf) },
    { part: tile, material: finish('green-tile', 0x82a88c) },
    { part: green, material: finish('green-paint', 0x587f62) },
    { part: rock, material: finish('fieldstone', 0x938577) },
    { part: win, material: PALETTE.window },
    { part: glass, material: PALETTE.glass },
  ]
}

if (import.meta.main) await writeBoth('wsnc-reynolda-house', build, SHIFT[0], SHIFT[1])
