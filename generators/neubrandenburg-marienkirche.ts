/**
 * Marienkirche (St. Marien), Neubrandenburg, today the Konzertkirche concert hall: a brick hall church with a traceried
 * east gable and a west tower. Low and detail model from one build(); the detail is the same church one step finer.
 *
 * Frame: metres, x along the church to the east, y north, z up; bearing -9.0, the origin at 13.260441, 53.555702, the middle of the
 * measured plan. OSM's long walls give -8.7 degrees, the surface model's ridge and the orthophoto's south wall -9.3 to -9.7: -9.0 lies between.
 * The ground under the church is flat (0 to 0.2 m above the lowest terrain).
 *
 * Measured (© GeoBasis-DE/M-V, DOM1/DGM1 surface and ground model, DOP; three cameras fitted to photos from the south, south-east
 * and north-east): plan, eaves 17.9 m, ridge 36.3 m, tower string course 31.1 m and cornice 44.7 m, octagon, spire foot, gable steps, pinnacle
 * tops (46.2, 38, 29 m), window, buttress and turret places, portals' bay.
 * Published (de.wikipedia, Marienkirche (Neubrandenburg)): tower 90 m, gable 1292-1297, tower head by F. W. Buttel 1832-41, spire 1983.
 * Doubt: the photos put the finial's tip at about 87 to 88 m. The published 90 m is used, and the finial makes up the difference.
 * Estimated: niche depths, window reveals, the raised half gables' blind arcades, the turrets' slits, the small oculi's depth.
 * The north portal is only a dark recess behind trees in the photos: its shape is borrowed from the south portal, without the tympanum.
 * The north side west of the trees is not in any photo and repeats the south side.
 *
 * Simplified: the gable's traceried niches have a white ground 0.4 m behind the tracery, as the wall there is plastered; the pinnacles are
 * open right through. Tracery has fewer foils than the real one, friezes are hanging points. The granite blocks of the tower's foot share the yellow terracotta;
 * doors, bell openings and the roof's vent strip share the spire's dark grey-green: six materials are the limit.
 * Left out: downpipes, the low fieldstone plinth, the trefoil heads of the window lights, the cusps, signs, lightning rods.
 * Night: floodlit as in the night photo, the tower head brightest, the roofs dark, the windows lit.
 *
 * Photos, Wikimedia Commons:
 *   19 Neubrandenburg 001.jpg, Tilman2007, CC-BY-SA-3.0
 *   19 Neubrandenburg 002.jpg, Tilman2007, CC-BY-SA-3.0
 *   19 Neubrandenburg 003.jpg, Tilman2007, CC-BY-SA-3.0
 *   20030708270DR Neubrandenburg Marienkirche Konzerthalle.jpg, Jörg Blobelt, CC-BY-SA-4.0
 *   Konzertkirche Neubrandenburg.jpg, Wikinette, CC-BY-SA-3.0
 *   Marienkirche 3.jpg, Jörg Fuhrmann (Intermerker), CC-BY-SA-4.0
 *   Marienkirche bei nacht.jpg, A.Kuhfeldt, CC-BY-SA-3.0
 *   Marienkirche in Neubrandenburg 1.jpg, Claus-Joachim Dickow, CC-BY-SA-3.0
 *   Marienkirche in Neubrandenburg 2.jpg, Claus-Joachim Dickow, CC-BY-SA-3.0
 *   Marienkirche Neubrandenburg1.jpg, Jacob Köhler, CC-BY-SA-2.0-DE
 *   NB-St-Marien-Kirche-11-IV-2007-087.jpg, Botaurus, Public domain
 *   NB-St-Marien-Kirche-11-IV-2007-089.jpg, Botaurus, Public domain
 *   NB-St-Marien-Kirche-11-IV-2007-105.jpg, Botaurus, Public domain
 *   NB-St-Marien-Kirche-11-IV-2007-138.jpg, Botaurus, Public domain
 *   NB-St-Marien-Kirche-11-IV-2007-091.jpg, Botaurus stellaris, CC-BY-SA-3.0
 *   NB-St-Marien-Kirche-11-IV-2007-092.jpg, Botaurus stellaris, CC-BY-SA-3.0
 *   NB-St-Marien-Kirche-11-IV-2007-094.jpg, Botaurus stellaris, CC-BY-SA-3.0
 *   NB-St-Marien-Kirche-11-IV-2007-099.jpg, Botaurus stellaris, CC-BY-SA-3.0
 *   Neubrandenburg Marienkirche Ostgiebel.JPG, Anaconda74, CC0-1.0
 *   Neubrandenburg Marienkirche.JPG, Anaconda74, CC0-1.0
 *   Neubrandenburg Konzertkirche St. Marien.jpg, Cosal, CC-BY-SA-4.0
 *   Neubrandenburg, die Konzertkirche St. Marien.jpg, Dguendel, CC-BY-3.0
 *   Neubrandenburg, Kirche St. Marien.jpg, Dguendel, CC-BY-3.0
 */
import { ShapeUtils, Vector2 } from 'three'
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish, PALETTE } from './palette'

const ID = 'neubrandenburg-marienkirche'
export type XY = [number, number]
/** A vertical face: u to the right seen from outside, z up, d outwards. */
type Face = { x: number; y: number; nx: number; ny: number }
/** Something cut into a face (d below 0) with its floor in `m`, or through it (`open`). */
type Cut = { p: XY[]; d: number; m?: Part; side?: Part; open?: boolean; in?: Cut[] }

// ------------------------------------------------------------------ plan and heights (metres)
const XE = 33.8, XW = -33.4, YW = 12.6 // outer wall faces
const EAVE = 17.9, RIDGE = 36.3, SLOPE = 1.42, OV = 0.35
const TX = -27.05, TL = 6.35, TU = 6.2 // tower axis, half-widths below and above the string course
const ZS = 31.1, ZC = 44.7 // tower string course, cornice
const LEDGE = 5.5
const BUTT = [-14.6, -8.55, -2.5, 3.55, 9.6, 15.65, 21.7, 27.75] // both long sides
const BAYS = [-27.1, -17.6, -11.6, -5.5, 0.5, 6.6, 12.6, 18.7, 24.7, 30.6]
const roofZ = (y: number) => RIDGE - SLOPE * Math.abs(y)

// ------------------------------------------------------------------ geometry kit
const at = (f: Face, u: number, z: number, d = 0): V3 => [f.x - f.ny * u + f.nx * d, f.y + f.nx * u + f.ny * d, z]
const faceAt = (x: number, y: number, a: number): Face => ({ x, y, nx: Math.round(Math.cos(a) * 1e9) / 1e9, ny: Math.round(Math.sin(a) * 1e9) / 1e9 })
const E = 0, N = Math.PI / 2, W = Math.PI, S = -Math.PI / 2
const poly = (p: Part, pts: V3[]) => { for (let i = 1; i + 1 < pts.length; i++) p.tri(pts[0], pts[i], pts[i + 1]) }
const rect = (u0: number, u1: number, z0: number, z1: number): XY[] => [[u0, z0], [u1, z0], [u1, z1], [u0, z1]]
const disc = (u: number, z: number, r: number, n: number, a0 = 0.5): XY[] => Array.from({ length: n }, (_: unknown, i: number): XY => { const a = (2 * Math.PI * (i + a0)) / n; return [u + r * Math.cos(a), z + r * Math.sin(a)] })
/** A two-centred pointed arch on its jambs, n segments a side. */
function arch(c: number, hw: number, z0: number, zs: number, zt: number, n: number): XY[] {
  const r = zt - zs, R = (hw * hw + r * r) / (2 * hw), top = Math.atan2(r, R - hw), right: XY[] = []
  for (let i = 0; i < n; i++) { const a = (top * i) / n; right.push([hw - R + R * Math.cos(a), zs + R * Math.sin(a)]) }
  return [[c - hw, z0], [c + hw, z0], ...right.map(([x, z]: XY): XY => [c + x, z]), [c, zt], ...right.reverse().map(([x, z]: XY): XY => [c - x, z])]
}
/** A plane outline at depth d with holes. */
function plane(m: Part, f: Face, p: XY[], d: number, holes: XY[][] = [], back = false) {
  const v = (q: XY[]) => q.map(([u, z]: XY) => new Vector2(u, z)), all = [p, ...holes].flat()
  for (const t of ShapeUtils.triangulateShape(v(p), holes.map(v))) {
    const [a, b, c] = t.map((i: number) => all[i]) as [XY, XY, XY]
    const s = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
    if (Math.abs(s) < 1e-7) continue
    const q = s > 0 !== back ? [a, b, c] : [a, c, b]
    m.tri(at(f, q[0][0], q[0][1], d), at(f, q[1][0], q[1][1], d), at(f, q[2][0], q[2][1], d))
  }
}
/** The edge of a counter-clockwise outline, from depth d0 (back) to d1 (front), facing out of it; `inner` faces into it. */
function rim(m: Part, f: Face, p: XY[], d0: number, d1: number, inner = false, skip: (a: XY, b: XY) => boolean = () => false) {
  for (let i = 0; i < p.length; i++) {
    const a = p[i], b = p[(i + 1) % p.length]
    if (skip(a, b)) continue
    const q: V3[] = [at(f, a[0], a[1], d0), at(f, b[0], b[1], d0), at(f, b[0], b[1], d1), at(f, a[0], a[1], d1)]
    poly(m, inner ? q.reverse() : q)
  }
}
/** A face with its niches, recursively. */
function relief(m: Part, f: Face, p: XY[], d: number, cuts: Cut[]) {
  plane(m, f, p, d, cuts.map((c: Cut) => c.p))
  for (const c of cuts) {
    rim(c.side ?? m, f, c.p, c.d, d, true, (a: XY, b: XY) => a[1] < 0.01 && b[1] < 0.01)
    if (!c.open) relief(c.m ?? m, f, c.p, c.d, c.in ?? [])
  }
}
/** A plate with holes standing before a wall: front and all edges. */
function plate(m: Part, f: Face, p: XY[], holes: XY[][], d0: number, d1: number, outer = true, inner = true) {
  plane(m, f, p, d1, holes)
  if (outer) rim(m, f, p, d0, d1)
  if (inner) for (const h of holes) rim(m, f, h, d0, d1, true)
}
/** A section in (d, z), counter-clockwise, run along the face from u0 to u1; `skip` lists edges not drawn. */
function ext(m: Part, f: Face, sec: XY[], u0: number, u1: number, skip: number[] = [], ends = '') {
  sec.forEach((a: XY, i: number) => {
    const b = sec[(i + 1) % sec.length]
    if (!skip.includes(i)) m.quad(at(f, u0, a[1], a[0]), at(f, u1, a[1], a[0]), at(f, u1, b[1], b[0]), at(f, u0, b[1], b[0]))
  })
  if (!ends.includes('l')) poly(m, sec.map((q: XY) => at(f, u0, q[1], q[0])))
  if (!ends.includes('r')) poly(m, [...sec].reverse().map((q: XY) => at(f, u1, q[1], q[0])))
}
/** A box on a face, without its back; `skip` any of b r t l. */
function box(m: Part, f: Face, u0: number, u1: number, z0: number, z1: number, d0: number, d1: number, skip = '') {
  ext(m, f, [[d0, z0], [d1, z0], [d1, z1], [d0, z1]], u0, u1, [3, ...(skip.includes('b') ? [0] : []), ...(skip.includes('t') ? [2] : [])], skip)
}
/** A bar between two points of a face: front and long sides; `ends` and `back` close the rest. */
function bar(m: Part, f: Face, a: XY, b: XY, w: number, d0: number, d1: number, ends = false, back = false) {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]), x = (-(b[1] - a[1]) / l) * (w / 2), y = ((b[0] - a[0]) / l) * (w / 2)
  const p: XY[] = [[a[0] - x, a[1] - y], [b[0] - x, b[1] - y], [b[0] + x, b[1] + y], [a[0] + x, a[1] + y]]
  poly(m, p.map((q: XY) => at(f, q[0], q[1], d1)))
  if (back) poly(m, [...p].reverse().map((q: XY) => at(f, q[0], q[1], d0)))
  rim(m, f, p, d0, d1, false, (s: XY, t: XY) => !ends && ((s === p[1] && t === p[2]) || (s === p[3] && t === p[0])))
}
const ring = (cx: number, cy: number, r: number, n: number, a0: number, z: number): V3[] => Array.from({ length: n }, (_: unknown, i: number): V3 => [cx + r * Math.cos(a0 + (2 * Math.PI * i) / n), cy + r * Math.sin(a0 + (2 * Math.PI * i) / n), z])
const cone = (m: Part, base: V3[], tip: V3) => base.forEach((a: V3, i: number) => m.tri(a, base[(i + 1) % base.length], tip))
/** A closed upright box, turned by `a`. */
function post(m: Part, cx: number, cy: number, hx: number, hy: number, z0: number, z1: number, a = 0, caps = 'tb') {
  const c = Math.cos(a), s = Math.sin(a), r = (z: number): V3[] => ([[-hx, -hy], [hx, -hy], [hx, hy], [-hx, hy]] as XY[]).map(([x, y]: XY): V3 => [cx + x * c - y * s, cy + x * s + y * c, z])
  m.loft([r(z0), r(z1)])
  if (caps.includes('t')) m.cap(r(z1), true)
  if (caps.includes('b')) m.cap(r(z0), false)
}

type Mats = { brick: Part; white: Part; tile: Part; terra: Part; dark: Part; win: Part }

export function build(D: boolean): Mats {
  const M: Mats = { brick: new Part(), white: new Part(), tile: new Part(), terra: new Part(), dark: new Part(), win: new Part() }
  const { brick, white, tile, terra, dark, win } = M
  const P = 0.06 // flat panels of the low model stand this far before their wall
  const FS = faceAt(0, -YW, S), FN = faceAt(0, YW, N), FE = faceAt(XE, 0, E), FW = faceAt(XW, 0, W)

  // ---------------------------------------------------------------- small parts
  function crossFinial(cx: number, cy: number, z0: number, z1: number, w: number, a: number) {
    const t = D ? 0.09 : 0.13, full = D && w > 0.31, zm = z0 + (z1 - z0) * 0.6
    if (full) {
      post(terra, cx, cy, t, t, z0, z1, a)
      post(terra, cx, cy, t * 0.95, w, zm - 0.13, zm + 0.13, a)
      post(terra, cx, cy, w, t * 0.9, zm - 0.12, zm + 0.12, a)
    } else { post(terra, cx, cy, t, t, z0, z1, a); post(terra, cx, cy, t * 0.9, w, zm - (D ? 0.1 : 0.17), zm + (D ? 0.1 : 0.17), a) }
  }
  function crockets(base: V3[], tip: V3, n: number, s: number) {
    for (const b of base) {
      const dx = b[0] - tip[0], dy = b[1] - tip[1], l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l
      for (let i = 1; i <= n; i++) {
        const t = i / (n + 1), q: V3 = [b[0] + (tip[0] - b[0]) * t, b[1] + (tip[1] - b[1]) * t, b[2] + (tip[2] - b[2]) * t], k = s * (1 - 0.4 * t)
        const r: V3[] = [[q[0] - uy * k * 0.5 - ux * 0.05, q[1] + ux * k * 0.5 - uy * 0.05, q[2]], [q[0] + uy * k * 0.5 - ux * 0.05, q[1] - ux * k * 0.5 - uy * 0.05, q[2]], [q[0] - ux * 0.06, q[1] - uy * 0.06, q[2] + k]]
        const o: V3 = [q[0] + ux * k, q[1] + uy * k, q[2] + k * 0.55]
        terra.tri(r[1], r[0], o); terra.tri(r[0], r[2], o); terra.tri(r[2], r[1], o)
      }
    }
  }
  /**
   * A square terracotta tabernacle: an open shaft on corner shafts with twin lights on each side, four gablets, a
   * pyramid spire with crockets and a cross. `open` false keeps the shaft closed.
   */
  function tabernacle(cx: number, cy: number, hw: number, z0: number, zr: number, zg: number, zt: number, zc: number, a: number, open: boolean, crock = 5, body: Part = terra) {
    const t = hw * 0.3, ov = D ? 0.1 : 0
    for (let k = 0; k < 4; k++) {
      const f = faceAt(cx + hw * Math.cos(a + (k * Math.PI) / 2), cy + hw * Math.sin(a + (k * Math.PI) / 2), a + (k * Math.PI) / 2)
      const g = (hw - t) * 0.52, lw = (hw - t) * 0.36, zs = zr - (zr - z0) * 0.05, out = rect(-hw, hw, z0, zr)
      if (open) {
        // twin lights through a thick wall, a round eye over them in the gablet
        const lights = [-g, g].map((c: number) => arch(c, lw, z0 + 0.12, zs - lw * 0.6, zs + lw * 0.9, D ? 2 : 1))
        plane(body, f, out, 0, lights)
        for (const l of lights) rim(body, f, l, -t, 0, true, (p: XY, q: XY) => p[1] < z0 + 0.13 && q[1] < z0 + 0.13)
        plane(body, f, rect(-hw + t, hw - t, z0, zr), -t, lights, true)
        if (D && cx > 0) for (const u of [-hw + 0.09, 0, hw - 0.09]) box(body, f, u - 0.09, u + 0.09, z0 + 0.12, zs - lw * 0.6, 0, 0.09, 'b')
      } else {
        plane(body, f, out, 0)
        if (!D && hw > 0.5) for (const c of [-g, g]) plane(dark, f, rect(c - lw * 0.8, c + lw * 0.8, z0 + 0.3, zs), P)
      }
      // gablet with its cross-gable roof running into the spire
      const L = at(f, -hw - ov, zr, ov), R = at(f, hw + ov, zr, ov), T = at(f, 0, zg, ov), C: V3 = [cx, cy, zg]
      terra.tri(L, R, T); terra.tri(R, C, T); terra.tri(T, C, L)
      if (D && open) plane(brick, f, disc(0, zr + (zg - zr) * 0.36, hw * 0.3, 8), ov + P)
      if (D && open) for (const s of [-1, 1]) bar(terra, f, [s * (hw + ov), zr], [0, zg], 0.16, ov - 0.04, ov + 0.1, true, true)
    }
    if (D) { const r = ring(cx, cy, (hw + ov) * Math.SQRT2, 4, a + Math.PI / 4, zr); terra.cap(r, false) }
    if (open) { terra.cap(ring(cx, cy, hw * Math.SQRT2, 4, a + Math.PI / 4, z0 + 0.12), true); terra.cap(ring(cx, cy, (hw - t) * Math.SQRT2, 4, a + Math.PI / 4, zr - 0.001), false) }
    const b = ring(cx, cy, hw * 0.86 * Math.SQRT2, 4, a + Math.PI / 4, zr), tip: V3 = [cx, cy, zt]
    cone(terra, b, tip)
    if (D && crock) crockets(b.map((q: V3): V3 => [q[0] + (cx - q[0]) * 0.3, q[1] + (cy - q[1]) * 0.3, q[2] + (zt - q[2]) * 0.3]), tip, crock, hw * 0.2)
    crossFinial(cx, cy, zt - 0.25, zc, hw * 0.42, a)
  }

  // ---------------------------------------------------------------- nave windows
  /** A four-light window in its stepped reveal: the cut, then the tracery: two sub-arches under a quatrefoil. */
  function window3(f: Face, c: number, z0: number, zs: number, zt: number, hw: number, west = false): Cut[] {
    const w = hw - 0.38
    if (!D) { plane(win, f, arch(c, w + 0.1, z0, zs, zt - 0.3, 3), P); for (const k of [-0.54, 0, 0.54]) plane(brick, f, rect(c + k * w - (k ? 0.06 : 0.1), c + k * w + (k ? 0.06 : 0.1), z0, zs + w * (k ? 0.7 : 0.5)), 2 * P); return [] }
    const d1 = -0.24, d2 = -0.52, dt = -0.36
    const h = zt - 0.38 - zs, R = (w * w + h * h) / (2 * w)
    for (const u of west ? [-w / 3, w / 3] : [-w / 2, 0, w / 2]) bar(brick, f, [c + u, z0], [c + u, zs + (u || west ? (west ? 0 : 0.9) : 0.02)], u || west ? 0.12 : 0.18, d2, u || west ? dt : dt + 0.05)
    for (let z = z0 + 1.25; z < zs - 0.3; z += 1.75) plane(terra, f, rect(c - w, c + w, z - 0.04, z + 0.04), d2 + P)
    if (west) {
      rose(brick, f, c, zs + h * 0.5, w * 0.46, 6, d2, dt, true)
      for (const s of [-1, 1]) rose(brick, f, c + s * w * 0.5, zs + h * 0.02, w * 0.34, 4, d2, dt, false)
    } else {
      rose(brick, f, c, zs + h * 0.68, w * 0.36, 4, d2, dt, true)
      // the middle mullion forks into two arcs parallel to the arch's sides
      const inside = (u: number, z: number) => Math.hypot(u - (w - R), z - zs) < R - 0.03 && Math.hypot(u + (w - R), z - zs) < R - 0.03
      for (const s of [-1, 1]) for (const k of [0]) {
        // circle centre moved so that the arc starts at k
        let p: XY | null = null
        for (let i = 0; i <= 4; i++) {
          const a = (i / 4) * Math.acos(Math.max(-1, 1 - (w * 2 * 0.98) / R)), u = s * (k + R - R * Math.cos(a)), z = zs + R * Math.sin(a), q: XY = [u, z]
          if (k > -w && p && inside(p[0], p[1])) { let e = q; if (!inside(u, z)) { let lo = 0, hi = 1; for (let n = 0; n < 12; n++) { const m = (lo + hi) / 2; if (inside(p[0] + (u - p[0]) * m, p[1] + (z - p[1]) * m)) lo = m; else hi = m } e = [p[0] + (u - p[0]) * lo, p[1] + (z - p[1]) * lo] } if (Math.hypot(e[0] - p[0], e[1] - p[1]) > 0.05) bar(brick, f, [c + p[0], p[1]], [c + e[0], e[1]], 0.11, d2, dt) }
          p = q
        }
      }
    }
    return [{ p: arch(c, hw, z0 - 0.35, zs, zt, 4), d: d1, in: [{ p: arch(c, w, z0, zs, zt - 0.38, 4), d: d2, m: win }] }]
  }
  /** A pierced rose: a disc plate with foils round a centre. */
  function rose(m: Part, f: Face, u: number, z: number, r: number, n: number, d0: number, d1: number, big: boolean, edge = 0) {
    const holes: XY[][] = [], rr = big ? 0.63 : 0.56, s = Math.min(0.94 - rr, rr * Math.sin(Math.PI / n) - 0.035 / r - 0.02)
    for (let i = 0; i < n; i++) { const a = Math.PI / 2 + (2 * Math.PI * (i + (big ? 0 : 0.5))) / n; holes.push(disc(u + rr * r * Math.cos(a), z + rr * r * Math.sin(a), s * r, big && edge ? 6 : z > 50 && !big ? 4 : 5, 0)) }
    const c = rr - s - 0.06; if (c * r > 0.1) holes.push(disc(u, z, c * r, 6))
    plate(m, f, disc(u, z, r, big ? 12 : 9), holes, d0, d1, edge > 0, edge > 1)
  }
  /** A round sexfoil window low in the wall. */
  function oculus(f: Face, u: number, z = 3.6): Cut[] {
    if (!D) { plane(win, f, disc(u, z, 0.6, 8), P); return [] }
    rose(brick, f, u, z, 0.55, 6, -0.4, -0.26, true)
    return [{ p: disc(u, z, 0.82, 10), d: -0.2, in: [{ p: disc(u, z, 0.57, 8), d: -0.42, m: win }] }]
  }
  function buttress(f: Face, u: number, hw = 0.75) {
    ext(brick, f, [[0, 0], [2.0, 0], [2.0, LEDGE], [0, LEDGE]], u - hw - 0.12, u + hw + 0.12, [0, 2, 3])
    ext(brick, f, [[0, LEDGE], [2.06, LEDGE], [1.75, LEDGE + 0.32], [0, LEDGE + 0.32]], u - hw - 0.18, u + hw + 0.18, D ? [3] : [2, 3])
    ext(brick, f, [[0, LEDGE + 0.2], [1.8, LEDGE + 0.2], [1.8, 15.1], [0, 16.75]], u - hw, u + hw, [0, 2, 3])
    ext(tile, f, [[0, 16.7], [1.95, 14.92], [1.95, 15.12], [0, 16.95]], u - hw - 0.08, u + hw + 0.08, D ? [3] : [0, 3])
  }
  /** A frieze of small hanging arches, drawn as teeth under a band. */
  function frieze(f: Face, u0: number, u1: number, z: number, pitch: number, d = 0.12, m: Part = brick) {
    const n = Math.max(1, Math.round((u1 - u0) / pitch)), w = (u1 - u0) / n, h = m === terra ? 0.38 : 0.55
    for (let i = 0; i < n; i++) { const c = u0 + w * (i + 0.5); const A = at(f, c - w * 0.4, z, d), B = at(f, c, z - h, d), C = at(f, c + w * 0.4, z, d), b = at(f, c, z - h, 0); m.tri(A, B, C); poly(m, [at(f, c - w * 0.4, z, 0), b, B, A]); poly(m, [b, at(f, c + w * 0.4, z, 0), C, B]) }
  }

  // ---------------------------------------------------------------- long walls
  for (const f of [FS, FN]) {
    const s = f === FS ? 1 : -1 // u = s x
    const cuts: Cut[] = []
    BAYS.forEach((x: number, i: number) => {
      const portal = i === 7, door = f === FS && i === 3
      cuts.push(...window3(f, s * x, portal ? 7.9 : 6.6, 13.9, 16.35, 1.62, i === 0))
      if (portal) return
      if (door) {
        if (D) cuts.push({ p: arch(s * x, 2.0, 0, 2.9, 5.3, 5), d: -0.3, in: [{ p: arch(s * x, 1.6, 0, 2.7, 4.85, 5), d: -0.6, in: [{ p: arch(s * x, 1.2, 0, 2.5, 4.4, 5), d: -0.9, m: dark }] }] })
        else plane(dark, f, arch(s * x, 1.3, 0, 2.5, 4.5, 3), P)
      } else cuts.push(...oculus(f, s * x))
    })
    const u0 = Math.min(s * XW, s * XE), u1 = Math.max(s * XW, s * XE)
    relief(brick, f, rect(u0, u1, 0, EAVE), 0, cuts)
    for (const x of BUTT) buttress(f, s * x)
    if (f === FS) buttress(f, -21.95, 1.75); else buttress(f, 20.65)
    if (D) {
      box(brick, f, u0 + 1.5, u1 - 1, EAVE - 0.45, EAVE - 0.06, 0, 0.22)
      frieze(f, u0 + 1.5, u1 - 1, EAVE - 0.45, 1.4)
      // the ledge between the buttresses, stopping at the portal
      const xs = [XW + 1, f === FS ? -21.95 : -20.65, ...BUTT, XE - 1].map((x: number) => s * x).sort((a: number, b: number) => a - b)
      for (let i = 0; i + 1 < xs.length; i++) if (Math.abs((xs[i] + xs[i + 1]) / 2 - s * 18.7) > 1) box(brick, f, xs[i], xs[i + 1], LEDGE, LEDGE + 0.28, 0, 0.14, 'lr')
    }
    portalFront(f, s * 18.7, f === FN)
  }
  /** The main portal between two buttresses: a gabled block with a stepped pointed recess, a tympanum and twin doors. */
  function portalFront(f: Face, c: number, plain: boolean) {
    const d = 0.75, out: XY[] = [[c - 2.3, 0], [c + 2.3, 0], [c + 2.3, 5.5], [c, 7.35], [c - 2.3, 5.5]]
    const a = (hw: number) => arch(c, hw, 0, 3.4, 3.4 + hw * 1.75, D ? 6 : 4)
    if (D) {
      relief(brick, f, out, d, [{ p: a(1.85), d: d - 0.12, in: [{ p: a(1.6), d: d - 0.24, in: [{ p: a(1.35), d: d - 0.36, in: [{ p: a(1.1), d: d - 0.5, m: plain ? brick : white, in: [{ p: arch(c - 0.52, 0.42, 0, 2.3, 3.0, 3), d: d - 0.62, m: dark }, { p: arch(c + 0.52, 0.42, 0, 2.3, 3.0, 3), d: d - 0.62, m: dark }] }] }] }] }])
      if (!plain) rose(brick, f, c, 4.2, 0.5, 6, d - 0.5, d - 0.4, true)
      for (const s of [-1, 1]) bar(brick, f, [c + s * 2.3, 5.5], [c, 7.35], 0.22, 0, d + 0.12)
    } else { relief(brick, f, out, d, [{ p: a(1.7), d: 0.1, m: dark }]); if (!plain) plane(white, f, arch(c, 0.9, 3.1, 3.5, 5.4, 3), 0.17) }
    rim(brick, f, out, 0, d, false, (p: XY, q: XY) => p[1] < 0.01 && q[1] < 0.01)
  }

  // ---------------------------------------------------------------- east wall
  {
    const cuts = [-8.75, 0, 8.75].flatMap((c: number) => window3(FE, c, 6.7, 13.9, 16.4, c ? 1.55 : 1.7))
    cuts.push(...[-9.0, -1.95, 1.95, 9.0].flatMap((c: number) => oculus(FE, c)))
    relief(brick, FE, rect(-YW, YW, 0, EAVE), 0, cuts)
    for (const u of [-5.15, 5.15]) buttress(FE, u, 0.95)
    if (D) {
      for (const [a, b] of [[-11.5, -5.15], [-5.15, 5.15], [5.15, 11.5]]) { box(brick, FE, a, b, LEDGE, LEDGE + 0.28, 0, 0.14, 'lr') }
      frieze(FE, -12.7, 12.7, 17.62, 0.75, 0.16); frieze(FE, -12.45, 12.45, 17.1, 0.75, 0.1)
      box(brick, FE, -12.75, 12.75, 17.6, 17.95, 0, 0.3)
    }
    ext(D ? terra : brick, FE, [[-1.5, 17.8], [0.42, 17.95], [0.42, 18.2], [0.3, 18.35], [-1.5, 18.35]], -12.9, 12.9, [])
  }

  // ---------------------------------------------------------------- roof
  {
    const th = 0.28, e = YW + OV, ze = roofZ(e), T = TL - 0.05, xw = XW + 0.35, xe = XE - 0.8, xq = XE - 1.25, yq = 10.8, xt = TX + TU - (D ? 1.2 : 0.06) // into the tower's deepest recess, so nothing looks under the tiles
    for (const s of [-1, 1]) {
      const q = (x: number, y: number): V3 => [x, s * y, roofZ(y)], put = (r: V3[]) => poly(tile, s < 0 ? r : [...r].reverse())
      put([q(xw, e), q(xq, e), q(xq, yq), q(xw, yq)]); put([q(xw, yq), q(xe, yq), q(xe, T), q(xw, T)])
      const end: V3[] = [[xq, s * yq, 17.5], [xq, s * e, 17.5], q(xq, e), q(xq, yq)]; poly(brick, s > 0 ? end : [...end].reverse())
      put([q(xt, T), q(xe, T), q(xe, 0), q(xt, 0)])
      put([[xw, s * e, ze - th], [xq, s * e, ze - th], [xq, s * e, ze], [xw, s * e, ze]])
      put([[xw, s * (YW - 0.1), ze - th], [xq, s * (YW - 0.1), ze - th], [xq, s * e, ze - th], [xw, s * e, ze - th]])
      // the dark vent strip under the ridge
      const f = s < 0 ? FS : FN, u = (a: number) => (s < 0 ? a : -a), y0 = 2.5, y1 = 2.12, o = 0.1
      ext(dark, f, [[y0 - YW, roofZ(y0) - 0.1], [y0 - YW + o, roofZ(y0) + o * 0.7], [y1 - YW + o, roofZ(y1) + o * 0.7], [y1 - YW, roofZ(y1) - 0.1]], Math.min(u(-15.4), u(27.8)), Math.max(u(-15.4), u(27.8)), [3])
      if (D) {
        const hatch = (m: Part, x0: number, x1: number, ya: number, yb: number, h: number) => ext(m, f, [[ya - YW, roofZ(ya) - 0.1], [ya - YW + h, roofZ(ya) + h * 0.7], [yb - YW + h, roofZ(yb) + h * 0.7], [yb - YW, roofZ(yb) - 0.1]], Math.min(u(x0), u(x1)), Math.max(u(x0), u(x1)), [3])
        hatch(tile, -18.6, -16.8, 11.5, 9.7, 0.14); hatch(dark, -27.3, -26.2, 12.4, 11.5, 0.14)
      }
    }
    // the roof's east end, behind the open pinnacles
    poly(brick, [[xe, -yq, roofZ(yq)], [xe, yq, roofZ(yq)], [xe, 0, RIDGE]])
    // the ridge tiles
    if (D) ext(tile, FS, [[-YW - 0.22, RIDGE - 0.35], [-YW + 0.22, RIDGE - 0.35], [-YW + 0.1, RIDGE + 0.14], [-YW - 0.1, RIDGE + 0.14]], xt, xe + 0.07, [0])
  }

  // ---------------------------------------------------------------- the east gable: a tracery screen before a white wall
  eastGable()
  function eastGable() {
    const f = faceAt(XE + 0.25, 0, E), B = -1.15, z0 = 18.3, n = D ? 4 : 3
    const half: XY[] = [[10.85, z0], [10.85, 23.7], [8.85, 25.9], [8.15, 25.15], [7.1, 26.7], [7.1, 28.3], [4.85, 28.3], [4.85, 31.9], [3.0, 33.9], [2.35, 33.15], [1.25, 34.9]]
    // counter-clockwise: from the left foot over the bottom to the right, then back over the top
    const ccw: XY[] = [[-10.85, z0], ...half, ...half.slice(1).reverse().map(([u, z]: XY): XY => [-u, z])]
    const cuts: Cut[] = []
    /** A traceried niche under its gablet. `low` draws the bottom over the gablet below. */
    const field = (c: number, hw: number, zb: number, zs: number, zt: number, big: number, foot: XY[] | null) => {
      const shape = (w: number, t: number, z: number): XY[] => { const a = arch(c, w, z, zs, t, n); return foot ? [[c - w, z + 0.9], ...foot.map(([u, v]: XY): XY => [c + u * w, v + z - zb]), [c + w, z + 0.9], ...a.slice(2)] : a }
      if (D) {
        cuts.push({ p: shape(hw + 0.3, zt + 0.35, zb - (foot ? 0.3 : 0)), d: -0.1, in: [{ p: shape(hw, zt, zb + (foot ? 0 : 0.02)), d: -0.38, m: white }] })
        const zr = zt - big * 1.42, zq = zr - big * 1.25, rs = hw * 0.47
        rose(brick, f, c, zr, big, 6, -0.31, -0.12, true, 2)
        for (const s of [-1, 1]) rose(brick, f, c + s * hw * 0.5, zq, rs, 5, -0.31, -0.12, false, 1)
        const zm = zq - rs * 0.9
        for (const s of [-0.5, 0, 0.5]) { const bot = foot ? zb + (s ? 1.0 : 1.95) : zb; box(brick, f, c + s * hw - (s ? 0.1 : 0.15), c + s * hw + (s ? 0.1 : 0.15), bot, s ? zm : zq, -0.38, s ? -0.16 : -0.1, 'bt') }
        // the heads of the four lights
        for (const s of [-0.75, -0.25, 0.25, 0.75]) for (const t of [-1, 1]) bar(brick, f, [c + s * hw + t * hw * 0.24, zm - 0.35], [c + s * hw, zm + 0.12], 0.13, -0.36, -0.16)
      } else {
        const p = shape(hw, zt, zb)
        plane(white, f, p, P)
        plane(brick, f, disc(c, zt - big * 1.45, big * 0.82, 8), 2 * P)
        plane(brick, f, rect(c - 0.2, c + 0.2, foot ? zb + 1.75 : zb, zt - big * 1.5), 2 * P)
      }
    }
    const lancet = (c: number, hw: number, zb: number, zt: number) => {
      const zs = zt - hw * 1.75
      if (D) {
        cuts.push({ p: arch(c, hw, zb, zs, zt, 4), d: -0.38, m: white })
        for (const [u, z] of [[0, zs + hw * 0.62], [-0.46, zs - hw * 0.18], [0.46, zs - hw * 0.18]]) rose(brick, f, c + u * hw, z, hw * 0.44, 4, -0.31, -0.12, false, 1)
        for (const u of [-0.33, 0.33]) box(brick, f, c + u * hw - 0.09, c + u * hw + 0.09, zb, zs - hw * 0.5, -0.38, -0.14, 'bt')
      } else plane(white, f, arch(c, hw * 0.75, zb, zs, zt - 0.1, 2), P)
    }
    const foot: XY[] = [[0, 26.35]]
    for (const s of [-1, 1]) {
      field(s * 8.85, 1.22, z0 + 0.12, 22.6, 24.95, 0.84, null)
      field(s * 3.0, 1.18, z0 + 0.12, 22.4, 24.7, 0.82, null)
      field(s * 3.0, 1.18, 24.25, 30.4, 32.75, 0.82, foot)
      lancet(s * 5.98, 0.56, z0 + 0.12, 25.1)
    }
    lancet(0, 0.56, z0 + 0.12, 25.7); lancet(0, 0.56, 26.9, 33.9)
    relief(brick, f, ccw, 0, cuts)
    rim(brick, f, ccw, B, 0, false, (a: XY, b: XY) => a[1] === z0 && b[1] === z0)
    plane(brick, f, ccw, B, [], true)
    // gablets: pale coping, crockets; clustered shafts between the bays
    const gablet = (c: number, hw: number, za: number, zt: number, free: boolean) => {
      const m = terra, w = D ? 0.24 : 0.3
      for (const s of [-1, 1]) {
        bar(m, f, [c + s * hw, za], [c, zt], w, free ? B - 0.06 : 0, D ? 0.24 : 0.16, true, free)
        if (D) for (let i = 1; i < 4; i++) { const t = i / 4, u = c + s * hw * (1 - t), z = za + (zt - za) * t + w * 0.55; box(m, f, u - 0.08, u + 0.08, z - 0.08, z + 0.14, 0.04, 0.2, 'b') }
      }
      if (D) { box(m, f, c - 0.13, c + 0.13, zt, zt + 0.42, -0.1, 0.24, 'b'); if (free) plane(m, f, rect(c - 0.13, c + 0.13, zt, zt + 0.42), -0.1, [], true) }
    }
    for (const s of [-1, 1]) {
      gablet(s * 8.85, 1.95, 23.75, 25.95, true); gablet(s * 3.0, 1.62, 23.9, 25.9, false); gablet(s * 3.0, 1.75, 31.95, 33.95, true)
      gablet(s * 5.98, 0.72, 25.0, 26.1, false)
      for (const [a, b] of [[8.15, 25.15, 7.1, 26.7], [2.35, 33.15, 1.25, 34.9]].map((q: number[]): [XY, XY] => [[s * q[0], q[1]], [s * q[2], q[3]]])) bar(terra, f, a, b, 0.2, B - 0.05, 0.1, true, true)
    }
    gablet(0, 0.74, 25.6, 26.75, false); gablet(0, 0.74, 33.9, 35.0, false)
    const shafts: [number, number, number][] = [[1.0, z0, 33.6], [1.0 + 0.34, z0, 34.2], [4.75, z0, 31.5], [5.15, z0, 28.3], [6.8, z0, 28.3], [7.12, z0, 25.6], [10.6, z0, 23.6]]
    if (D) for (const s of [-1, 1]) for (const [u, a, b] of shafts) box(brick, f, s * u - 0.13, s * u + 0.13, a, b, 0, 0.16, 'b')
    // pinnacles: open tabernacles on the gable's piers
    const pf = XE + 0.3 // the pinnacles' fronts, a little before the screen
    for (const s of [-1, 1]) {
      post(terra, pf - 0.74, s * 11.85, 1.0, 1.0, 17.9, 18.75, 0, 't')
      tabernacle(pf - 0.74, s * 11.85, 0.74, 18.75, 24.3, 25.6, 27.9, 29.0, 0, D, 4)
      post(brick, pf - 1.0, s * 5.98, 0.95, 0.95, 25.6, 28.3, 0, 't')
      tabernacle(pf - 0.86, s * 5.98, 0.86, 28.3, 32.15, 33.6, 36.7, 37.95, 0, D, 4)
    }
    post(brick, pf - 1.6, 0, 0.75, 1.12, 31.5, 34.9, 0, ''); post(brick, pf - 1.02, 0, 1.02, 1.1, 34.86, 35.1, 0)
    tabernacle(pf - 1.02, 0, 1.02, 35.1, 40.1, 42.0, 44.9, 46.2, 0, D, 5)
  }

  // ---------------------------------------------------------------- corner turrets
  function turret(cx: number, cy: number, r: number, zt: number, tip: number, cap: Part, slits: number[]) {
    const a0 = Math.PI / 8, k = 1 / Math.cos(a0), R = (q: number, z: number) => ring(cx, cy, q * k, 8, a0, z)
    brick.loft([R(r + 0.1, 0), R(r + 0.1, LEDGE)]); brick.cap(R(r + 0.1, LEDGE), true)
    brick.loft([R(r, LEDGE), R(r, zt)])
    if (D) {
      brick.loft([R(r + 0.16, LEDGE), R(r + 0.16, LEDGE + 0.14), R(r + 0.01, LEDGE + 0.32)]); brick.cap(R(r + 0.16, LEDGE), false)
      brick.loft([R(r + 0.1, zt - 0.3), R(r + 0.1, zt)]); brick.cap(R(r + 0.1, zt - 0.3), false)
    }
    const o = r + 0.18, t = D ? 0.14 : 0, b = R(o, zt + t)
    if (D) cap.loft([R(o, zt), b]); cap.cap(R(o, zt), false)
    cone(cap, b, [cx, cy, tip])
    if (D) { crockets(b.map((q: V3): V3 => [q[0], q[1], q[2] + 0.05]), [cx, cy, tip], 3, 0.28); crossFinial(cx, cy, tip - 0.3, tip + 0.85, 0.3, 0) }
    for (let i = 0; i < slits.length; i++) {
      const a = (Math.sign(cx) > 0 ? 0 : Math.PI) + (Math.sign(cy) * Math.sign(cx) * (i % 3) * Math.PI) / 4, f = faceAt(cx + r * Math.cos(a), cy + r * Math.sin(a), a)
      if (D) plane(dark, f, arch(0, 0.17, slits[i], slits[i] + 0.9, slits[i] + 1.2, 1), P)
    }
  }
  for (const s of [-1, 1]) {
    turret(34.7, s * 13.05, 1.65, 14.2, 17.6, terra, [8, 11.4, 6.6, 2.6])
    turret(-32.3, s * 13.9, 1.5, 16.4, 21.2, D ? brick : brick, [6.7, 9.6, 13.4])
  }

  // ---------------------------------------------------------------- west front
  for (const s of [-1, 1]) {
    // half gables with stepped blind arcades beside the tower
    const top = (u: number) => roofZ(u) + 0.45, p: XY[] = s > 0 ? [[TL, 0], [YW, 0], [YW, top(YW)], [TL, top(TL)]] : [[-YW, 0], [-TL, 0], [-TL, top(TL)], [-YW, top(YW)]]
    const ar: [number, number, number][] = [[6.98, 0.34, 25.6], [8.2, 0.62, 23.3], [9.75, 0.62, 21.1], [11.2, 0.55, 19.9]], cuts: Cut[] = []
    for (const [u, hw, zt] of ar) {
      const c = s * u, zs = zt - hw * 1.6
      if (D) cuts.push({ p: arch(c, hw, 18.7, zs, zt, 4), d: -0.2, in: hw > 0.4 ? [-1, 1].map((k: number): Cut => ({ p: arch(c + k * hw * 0.45, hw * 0.3, 18.85, Math.max(18.95, zs - 0.2), Math.max(19.2, zs + 0.15), 2), d: -0.4, m: u === 9.75 ? dark : brick })) : [] })
    }
    relief(brick, FW, p, 0, cuts)
    const a: XY = [s * TL, top(TL)], b: XY = [s * YW, top(YW)]
    // the raking coping and the parapet's back
    const q = (u: number, z: number, d: number) => at(FW, u, z, d)
    const back: V3[] = [q(b[0], b[1], -0.5), q(b[0], b[1] - 0.8, -0.5), q(a[0], a[1] - 0.8, -0.5), q(a[0], a[1], -0.5)]
    poly(brick, s > 0 ? back : [...back].reverse())
    bar(terra, FW, a, b, 0.22, -0.55, 0.12, true, true)
    const cap: V3[] = [q(b[0], 17, -0.5), q(b[0], 17, 0), q(b[0], b[1], 0), q(b[0], b[1], -0.5)]
    poly(brick, s > 0 ? [...cap].reverse() : cap)
    if (D) {
      box(brick, FW, Math.min(s * TL, s * YW), Math.max(s * TL, s * YW), 18.2, 18.45, 0, 0.14)
      for (let i = 1; i < 10; i++) { const t = i / 10, u = a[0] + (b[0] - a[0]) * t, z = a[1] + (b[1] - a[1]) * t; box(terra, FW, u - 0.09, u + 0.09, z - 0.05, z + 0.3, -0.3, 0.04, 'b') }
    }
    for (const [u, zt] of [[8.95, 25.4], [12.1, 20.6]]) tabernacle(XW + 0.42, -s * u, 0.36, top(u) - 1.2, zt, zt + 0.55, zt + 1.5, zt + 2.1, 0, false, D ? 3 : 0, brick)
  }

  // ---------------------------------------------------------------- tower
  {
    const faces = [E, N, W, S].map((a: number) => faceAt(TX + TL * Math.cos(a), TL * Math.sin(a), a)), up = [E, N, W, S].map((a: number) => faceAt(TX + TU * Math.cos(a), TU * Math.sin(a), a))
    const FZ = 17.2
    ;[0, 1, 3].forEach((i: number) => plane(brick, faces[i], rect(-TL, TL, 26.4, ZS), 0))
    // west: fieldstone to the aisle eaves, a tall brick recess with the tower door, window and oculus
    const f = faces[2], rec = arch(0, 1.5, 0, 14.0, 16.5, D ? 5 : 3)
    if (D) {
      masonry(f)
      relief(brick, f, rect(-TL, TL, 0, FZ), 0, [{ p: rec, d: -0.45, m: brick, side: brick, in: [{ p: arch(0, 1.05, 0, 3.0, 4.6, 4), d: -0.75, m: dark }, { p: arch(0, 0.7, 6.4, 10.6, 11.9, 4), d: -0.75, m: win }, { p: disc(0, 13.9, 0.5, 8), d: -0.75, m: win }] }])
      relief(brick, f, rect(-TL, TL, FZ, ZS), 0, [{ p: arch(0, 0.6, 19.3, 22.0, 23.0, 3), d: -0.3, in: [{ p: rect(-0.2, 0.2, 19.8, 21.6), d: -0.5, m: dark }] }, { p: arch(0, 0.6, 24.3, 27.0, 28.0, 3), d: -0.3, in: [{ p: rect(-0.2, 0.2, 24.8, 26.6), d: -0.5, m: dark }] }])
    } else {
      plane(brick, f, rect(-TL, TL, 0, FZ), 0); masonry(f); plane(brick, f, rect(-TL, TL, FZ, ZS), 0)
      plane(brick, f, rec, P); plane(dark, f, arch(0, 1.0, 0, 3.0, 4.6, 2), 2 * P); plane(win, f, arch(0, 0.7, 6.4, 10.6, 11.9, 2), 2 * P)
    }
    /** Granite blocks of changing length, leaving the recess free. */
    function masonry(g: Face) {
      const h = D ? 0.78 : 1.15, j = D ? 0.12 : 0.32, n = Math.round(FZ / h), H = FZ / n, mean = D ? 1.1 : 1.7
      for (let i = 0; i < n; i++) {
        const z0 = i * H + j / 2, z1 = (i + 1) * H - j / 2, e = z1 > 14 ? Math.max(0, 1.6 * (16.7 - z0) / 2.7) : 1.6
        for (const [a, b] of e > 0.2 ? [[-TL, -e], [e, TL]] : [[-TL, TL]]) {
          const k = Math.max(1, Math.round((b - a) / mean)), cut = Array.from({ length: k + 1 }, (_: unknown, q: number) => a + ((b - a) * (q + (q && q < k ? 0.32 * Math.sin(i * 2.4 + q * 1.9 + a) : 0))) / k)
          for (let q = 0; q < k; q++) plane(terra, g, rect(cut[q] + j / 2, cut[q + 1] - j / 2, z0, z1), P)
        }
      }
    }
    // string course
    const sq = (h: number, z: number) => ring(TX, 0, h * Math.SQRT2, 4, Math.PI / 4, z)
    const course = (m: Part, h: number, z0: number, z1: number, in1: number) => { m.loft([sq(h, z0), sq(h, z1)]); m.cap(sq(h, z0), false); if (in1 === h) m.cap(sq(h, z1), true); else m.loft([sq(h, z1), sq(in1, z1 + 0.22)]) }
    course(terra, TL + 0.2, ZS - 0.3, ZS, TU)
    if (D) faces.forEach((g: Face) => frieze(g, -TL, TL, ZS - 0.3, 1.05, 0.12, terra))
    // belfry: on each side two white blind windows and the open bell window with the clock in its head
    for (const g of up) {
      const cuts: Cut[] = []
      for (const s of [-1, 1]) {
        const c = s * 3.85
        if (D) {
          cuts.push({ p: arch(c, 1.2, 32.2, 39.9, 42.3, 4), d: -0.2, in: [{ p: arch(c, 1.0, 32.3, 39.9, 41.95, 4), d: -0.5, m: white }] })
          rose(brick, g, c, 40.5, 0.82, 4, -0.5, -0.24, true, 1)
          for (const u of [-0.34, 0.34]) box(brick, g, c + u - 0.08, c + u + 0.08, 32.3, 39.8, -0.5, -0.26, 'bt')
          bar(brick, g, [c - 0.96, 39.45], [c + 0.96, 39.45], 0.13, -0.5, -0.3)
        } else { plane(white, g, arch(c, 1.0, 32.4, 39.9, 42.0, 3), P); plane(brick, g, disc(c, 40.5, 0.72, 8), 2 * P); for (const u of [-0.34, 0.34]) plane(brick, g, rect(c + u - 0.09, c + u + 0.09, 32.4, 39.6), 2 * P) }
      }
      if (D) {
        cuts.push({ p: arch(0, 1.5, 32.2, 39.6, 42.5, 4), d: -0.2, in: [{ p: arch(0, 1.28, 32.3, 39.6, 42.1, 4), d: -0.4, m: white, in: [-1, 1].map((s: number): Cut => ({ p: arch(s * 0.78, 0.44, 32.35, 38.4, 39.3, 3), d: -0.75, m: dark, side: brick })) }] })
        box(brick, g, -0.3, 0.3, 32.3, 39.0, -0.4, -0.22, 'b')
        for (const s of [-1, 1]) box(brick, g, s * 1.25 - 0.04, s * 1.25 + 0.04, 32.3, 38.6, -0.4, -0.24, 'b')
        plate(terra, g, disc(0, 40.55, 1.08, 16), [disc(0, 40.55, 0.6, 12)], -0.4, -0.12)
        plane(dark, g, disc(0, 40.55, 0.62, 12), -0.3)
        for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6; plane(dark, g, [[Math.cos(a) * 0.7 - Math.sin(a) * 0.05, 40.55 + Math.sin(a) * 0.7 + Math.cos(a) * 0.05], [Math.cos(a) * 0.7 + Math.sin(a) * 0.05, 40.55 + Math.sin(a) * 0.7 - Math.cos(a) * 0.05], [Math.cos(a) * 1.0 + Math.sin(a) * 0.05, 40.55 + Math.sin(a) * 1.0 - Math.cos(a) * 0.05], [Math.cos(a) * 1.0 - Math.sin(a) * 0.05, 40.55 + Math.sin(a) * 1.0 + Math.cos(a) * 0.05]], -0.06) }
        bar(terra, g, [0, 40.55], [0.28, 41.0], 0.1, -0.2, -0.06, true); bar(terra, g, [0, 40.55], [-0.72, 40.8], 0.08, -0.2, -0.04, true)
      } else {
        plane(white, g, arch(0, 1.28, 38.6, 39.6, 42.2, 3), P)
        for (const s of [-1, 1]) plane(dark, g, arch(s * 0.72, 0.5, 32.4, 38.4, 39.3, 2), 2 * P)
        plane(terra, g, disc(0, 40.6, 0.95, 10), 2 * P)
      }
      relief(brick, g, rect(-TU, TU, ZS, ZC - 0.35), 0, cuts)
      if (D) { box(terra, g, -TU, TU, 43.9, ZC - 0.35, 0, 0.1, 't'); frieze(g, -TU, TU, 43.9, 0.96, 0.1, terra) }
      balustrade(g)
    }
    course(brick, TU + 0.3, ZC - 0.35, ZC, TU + 0.3)
    function balustrade(g: Face) {
      const h = TU - 0.95, z0 = ZC, z1 = ZC + 1.15, d0 = -0.22, d1 = -0.02
      if (!D) { const p = rect(-h, h, z0, z1 - 0.1); plane(terra, g, p, d1); plane(terra, g, p, d0, [], true); poly(terra, [at(g, -h, z1 - 0.1, d1), at(g, h, z1 - 0.1, d1), at(g, h, z1 - 0.1, d0), at(g, -h, z1 - 0.1, d0)]); return }
      const solid = (u0: number, u1: number, a: number, b: number, x0: number, x1: number, sk: number[]) => ext(terra, g, [[x0, a], [x1, a], [x1, b], [x0, b]], u0, u1, sk)
      solid(-h, h, z1 - 0.2, z1, d0 - 0.03, d1 + 0.03, [9]); solid(-h, h, z0, z0 + 0.15, d0, d1, [0])
      const n = 5, w = (2 * h) / n
      for (let i = 0; i <= n; i++) if (i && i < n) { const u = -h + i * w; solid(u - 0.17, u + 0.17, z0, z1 + 0.15, d0 - 0.06, d1 + 0.06, []); const b = ([[-1, -1], [1, -1], [1, 1], [-1, 1]] as XY[]).map(([a, c]: XY): V3 => at(g, u + a * 0.17, z1 + 0.15, (d0 + d1) / 2 + c * -0.16)); cone(terra, b, at(g, u, z1 + 0.62, (d0 + d1) / 2)); terra.cap([...b].reverse(), true) }
      for (let i = 0; i < n; i++) for (let k = 0; k < 2; k++) {
        const u0 = -h + i * w + 0.17, v = (w - 0.34) / 2, a = u0 + k * v
        for (const [p, q] of [[[a, z0 + 0.15], [a + v, z1 - 0.2]], [[a, z1 - 0.2], [a + v, z0 + 0.15]]] as [XY, XY][]) { const o = p[1] < q[1] ? 0 : 0.0; bar(terra, g, p, q, 0.12, d0 + 0.04 + o, d1 - 0.04); const bk = faceAt(g.x + g.nx * (d0 + 0.04), g.y + g.ny * (d0 + 0.04), Math.atan2(-g.ny, -g.nx)); const l = Math.hypot(q[0] - p[0], q[1] - p[1]), x = (-(q[1] - p[1]) / l) * 0.06, y = ((q[0] - p[0]) / l) * 0.06; plane(terra, bk, [[-p[0] - x, p[1] + y], [-p[0] + x, p[1] - y], [-q[0] + x, q[1] - y], [-q[0] - x, q[1] + y]], 0) }
      }
    }
    for (const a of [-1, 1]) for (const b of [-1, 1]) tabernacle(TX + a * (TU - 0.75), b * (TU - 0.75), 0.74, ZC, 49.1, 50.6, 53.0, 54.1, 0, D, 3)

    // octagon
    const AF = 4.7, zw = 56.9, hf = AF * Math.tan(Math.PI / 8), oct = (r: number, z: number) => ring(TX, 0, r / Math.cos(Math.PI / 8), 8, Math.PI / 8, z)
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4, g = faceAt(TX + AF * Math.cos(a), AF * Math.sin(a), a)
      const o: XY[] = [[-hf, ZC], [hf, ZC], [hf, zw], [0, 59.1], [-hf, zw]]
      if (D) {
        relief(brick, g, o, 0, [{ p: arch(0, 1.16, ZC + 0.25, 54.2, 56.86, 5), d: -0.8, side: terra }])
        rose(terra, g, 0, 55.35, 0.98, 8, -0.6, -0.34, true)
        for (const s of [-1, 1]) rose(terra, g, s * 0.55, 53.95, 0.52, 5, -0.6, -0.34, false)
        for (const u of [-0.56, 0, 0.56]) box(terra, g, u - (u ? 0.09 : 0.13), u + (u ? 0.09 : 0.13), ZC, u ? 53.45 : 53.8, -0.8, u ? -0.4 : -0.34, 'bt')
        for (const s of [-1, 1]) { bar(terra, g, [s * hf, zw], [0, 59.1], 0.2, -0.42, 0.12); for (let k = 1; k < 3; k++) { const t = k / 3; box(terra, g, s * hf * (1 - t) - 0.07, s * hf * (1 - t) + 0.07, zw + 2.2 * t, zw + 2.2 * t + 0.28, -0.06, 0.1, 'b') } }
      } else {
        plane(brick, g, o, 0)
        plane(terra, g, arch(0, 1.2, 53.2, 54.4, 57.2, 3), P)
        for (const u of [-0.62, 0, 0.62]) plane(terra, g, rect(u - 0.13, u + 0.13, ZC, 53.2), P)
        plane(brick, g, disc(0, 55.2, 0.72, 8), 2 * P)
      }
      // the gablet's back and the cross on it
      plane(brick, g, [[-hf, zw], [hf, zw], [0, 59.1]], -0.4, [], true)
      if (!D) for (const s of [-1, 1]) bar(terra, g, [s * hf, zw], [0, 59.1], 0.24, -0.45, 0.1)
      if (D) post(terra, TX + (AF - 0.2) * Math.cos(a), (AF - 0.2) * Math.sin(a), 0.1, 0.1, 58.9, 59.9, a)
      // corner buttress with its little spire
      const v = a + Math.PI / 8, r = AF / Math.cos(Math.PI / 8) + 0.02, cx = TX + r * Math.cos(v), cy = r * Math.sin(v)
      post(brick, cx, cy, 0.42, 0.45, ZC, 57.4, v, '')
      if (D) { post(brick, cx, cy, 0.5, 0.27, ZC, 55.6, v, 't') }
      tabernacle(cx, cy, 0.4, 57.4, 58.3, 59.0, 60.6, 61.4, v, false, D ? 2 : 0, brick)
    }
    brick.cap(oct(AF - 0.05, zw + 0.05), true)
    // the copper spire and its 1983 finial
    const R0 = 3.9, zb = zw, zt = 81.0, sp = oct(R0, zb)
    cone(dark, sp, [TX, 0, zt])
    if (D) for (const q of sp) { const a = Math.atan2(q[1], q[0] - TX), n: V3 = [-Math.sin(a), Math.cos(a), 0], e = 0.06, tp: V3 = [TX, 0, zt + 0.1]; const l: V3 = [q[0] + n[0] * 0.09, q[1] + n[1] * 0.09, q[2]], rr: V3 = [q[0] - n[0] * 0.09, q[1] - n[1] * 0.09, q[2]], o: V3 = [q[0] + Math.cos(a) * e * 2, q[1] + Math.sin(a) * e * 2, q[2]]; dark.tri(rr, o, tp); dark.tri(o, l, tp) }
    const lathe = (pr: XY[], n: number) => { for (let i = 0; i + 1 < pr.length; i++) { const [r0, z0] = pr[i], [r1, z1] = pr[i + 1]; if (r1 < 1e-6) cone(dark, ring(TX, 0, r0, n, 0, z0), [TX, 0, z1]); else if (Math.abs(z0 - z1) > 1e-6 || r0 !== r1) dark.loft([ring(TX, 0, r0, n, 0, z0), ring(TX, 0, r1, n, 0, z1)]) } }
    lathe(D ? [[0.2, 80.0], [0.26, 80.7], [0.72, 81.05], [0.72, 81.35], [0.3, 81.65], [0.2, 84.4], [0.48, 84.7], [0.48, 84.95], [0.2, 85.2], [0.15, 87.0], [0.24, 87.2], [0.12, 87.5], [0, 90]] : [[0.25, 80.0], [0.7, 81.0], [0.25, 81.7], [0.2, 84.4], [0.48, 84.8], [0.18, 85.2], [0, 90]], D ? 8 : 6)
  }
  return M
}

/** Floodlit at night from the square: the tower head brightest, then walls and gable; the roofs stay dark. */
const flood = (p: V3, n: V3) => {
  if (n[2] > 0.5) return 0.08
  if (p[0] < -20 && p[2] > 30) return p[2] > 62 ? 0.25 : 0.85
  return p[2] > 18 ? 0.5 : 0.6
}
function save(file: string, m: Mats) {
  const spec: [Part, MaterialSpec][] = [
    [m.brick, { ...finish('brick', 0xa7785f), floodlight: flood }], [m.white, { ...finish('plaster', 0xeee6d8), floodlight: flood }],
    [m.tile, finish('roof-tile', 0xb8694e)], [m.terra, { ...finish('terracotta-yellow', 0xd9b988), floodlight: flood }],
    [m.dark, finish('copper-dark', 0x68736f)], [m.win, PALETTE.window],
  ]
  const bytes = writeGlb('Marienkirche, Neubrandenburg', spec.filter(([p]: [Part, MaterialSpec]) => p.triangles).map(([part, material]: [Part, MaterialSpec]) => ({ part, material })))
  writeFileSync(join(import.meta.dir, '..', 'models', `${file}.glb`), bytes)
  console.log(file, spec.map(([p, s]: [Part, MaterialSpec]) => `${s.name} ${p.triangles}`).join(', '), 'total', spec.reduce((a: number, [p]: [Part, MaterialSpec]) => a + p.triangles, 0), `${(bytes.length / 1000).toFixed(0)} KB`)
}
if (import.meta.main) { save(ID, build(false)); save(`${ID}.detail`, build(true)) }
