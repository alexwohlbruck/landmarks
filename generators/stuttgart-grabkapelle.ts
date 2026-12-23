/**
 * Grabkapelle auf dem Wuerttemberg (Rotenberg), Stuttgart: the mausoleum of
 * Queen Katharina of Wuerttemberg (Giovanni Salucci, 1820-24), a domed rotunda
 * with three open Ionic porticoes and one closed front on a hilltop terrace.
 *
 *   bun generators/stuttgart-grabkapelle.ts
 *     -> models/stuttgart-grabkapelle.glb and .detail.glb
 *
 * It also exports its small building kit (face, poly, makeKit, writeModel ...),
 * copied from stuttgart-neues-schloss.ts, which stuttgart-schloss-solitude.ts
 * imports; the build itself runs only as main.
 *
 * Frame: anchor 9.26874, 48.78204 (centre of the rotunda), bearing -19 (model
 * north = compass 341). -x is the main (west) portico over the great stair, +y
 * and -y the north and south porticoes, +x the closed east front.
 * y = 0 (z here) lies 0.3 m under the path at the foot of the great stair, the
 * lowest map terrain in the footprint; the chapel's terrace is Q = 4.05 higher.
 *
 * The map fills the ground under a model from the ground round it, which takes
 * the mound out from under the great stair: there it draws an even slope, 0.4 at
 * the stair's foot, 1.7 at its landing and 2.4 at its top, where the survey has
 * 0.4, 2.1 and 3.6. The great stair is built to that drawn slope, with its real
 * plan and count of steps, so it rises 2.2 m, not the measured 3.6 m. The west
 * portico's steps start at the drawn ground too, 1 m under the terrace. Over the
 * unfilled terrain the great stair's upper flight is partly covered.
 *
 * Sources
 * - OSM (ODbL): way/77096076, plan.
 * - DOM1, DGM1, LoD2, DOP20: LGL-BW (2026), www.lgl-bw.de, Datenlizenz
 *   Deutschland - Namensnennung - Version 2.0, https://opengeodata.lgl-bw.de:
 *   heights of terrace, porticoes, drum and dome; the plan of the stairs.
 * - Photos, all commons.wikimedia.org/wiki/File:...
 *   "Grabkapelle Württemberg Eingang (2009).jpg", Jochen Teufel, CC BY-SA 3.0 (west, stairs)
 *   "Grabkapelle Wuerttemberg Haupteingang bei Tag.JPG", Lars Haise, CC BY-SA 3.0 (west, close)
 *   "Grabkapelle auf dem Wuerttemberg IMG 2846.jpg", Alexander Migl, CC BY-SA 4.0 (north-west)
 *   "Grabkapelle auf dem Württemberg August 2021.jpg", Felix König, CC BY 3.0 (south-west)
 *   "Grabkapelle auf dem Württemberg, Ostportal 05.jpg", R.kaelcke, CC BY-SA 4.0 (closed east front)
 *   "Grabkapelle auf dem Württemberg, Ostportal 04.jpg", R.kaelcke, CC BY-SA 4.0 (east, outline)
 *   "Grabkapelle auf dem Württemberg 04.JPG", Dr. Bernd Gross, CC BY-SA 3.0 de (portico, close)
 *   "Grabkapelle auf dem Württemberg 01.JPG", Dr. Bernd Gross, CC BY-SA 3.0 de (portico, close)
 *   "Grabkapelle auf dem Württemberg, Detail Treppenanlage Westportal 07.jpg", R.kaelcke, CC BY-SA 4.0 (tripod and dishes)
 *   "Grabkapelle auf dem Württemberg, Westportal 08.jpg", R.kaelcke, CC BY-SA 4.0 (great stair from the side)
 *   "Grabkapelle auf dem Württemberg, Nord- und Westportal 01.jpg", R.kaelcke, CC BY-SA 4.0 (north-west)
 *   "Grabkapelle Württemberg Übersicht (2009).jpg", Jochen Teufel, CC BY-SA 3.0 (whole)
 *   "Grabkapelle bei Nacht.jpg", ManuelMansen, CC0 (night)
 *   "Grabkapelle bei Nacht (34984).jpg", Laserlicht, CC BY-SA 4.0 (night)
 *
 * Measured: plan of the porticoes, drum, dome and great stair; the levels of path,
 * landing, terrace, portico floor, cornices and ridges (lidar, LoD2). Scaled from
 * photos on those heights: column order and size, door, niches, windows, dome
 * profile, glass cone, ball and cross, tripods. Estimated: mouldings' depths,
 * the depth of the portico's back wall, number of risers (10 + 10 on the great
 * stair as counted, 14 in the porticoes, 18 in the west one), the two basement windows no photo shows.
 * Left out: inscriptions, the hedge and the terrace paving (the map's ground),
 * benches, relief patterns on the bronze tripods.
 * Night: the chapel is floodlit ("Grabkapelle bei Nacht.jpg"), the great stair is not;
 * its windows stay dark there, so they are `glass`.
 */
import { writeFileSync } from 'node:fs'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'

export type XY = [number, number]

// ===== Geometry helpers (exported: stuttgart-schloss-solitude builds with them too) =====
const crossP = (o: XY, a: XY, b: XY) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
const ringArea = (r: XY[]) => r.reduce((s: number, p: XY, i: number) => { const q = r[(i + 1) % r.length]; return s + p[0] * q[1] - q[0] * p[1] }, 0) / 2
export const orient = (r: XY[], ccw: boolean) => ((ringArea(r) > 0) === ccw ? r : [...r].reverse())
function segX(a: XY, b: XY, c: XY, d: XY) {
  const d1 = crossP(c, d, a), d2 = crossP(c, d, b), d3 = crossP(a, b, c), d4 = crossP(a, b, d)
  return d1 * d2 < 0 && d3 * d4 < 0
}
const onSeg = (p: XY, a: XY, b: XY) => {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1])
  if (l < 1e-12 || Math.abs(crossP(a, b, p)) / l > 1e-7) return false
  const t = ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / (l * l)
  return t > 1e-9 && t < 1 - 1e-9
}
/** Ear clipping, holes joined by bridge edges (outer counter-clockwise, holes clockwise). */
export function triangulate(outer: XY[], holes: XY[][] = []): XY[][] {
  let ring = orient(outer, true).slice()
  const hs = holes.map((h) => orient(h, false)).sort((a, b) => Math.max(...b.map((p) => p[0])) - Math.max(...a.map((p) => p[0])))
  hs.forEach((h, hi) => {
    const others = hs.slice(hi + 1)
    let best: [number, number, number] | null = null
    for (let i = 0; i < h.length; i++) for (let j = 0; j < ring.length; j++) {
      const a = h[i], b = ring[j], d = Math.hypot(a[0] - b[0], a[1] - b[1])
      if (best && d >= best[2]) continue
      let ok = true
      for (const r of [ring, h, ...others]) for (let k = 0; k < r.length && ok; k++) {
        const c = r[k], e = r[(k + 1) % r.length]
        if (c === a || e === a || c === b || e === b) continue
        if ((c[0] === b[0] && c[1] === b[1]) || (e[0] === b[0] && e[1] === b[1])) continue
        if (segX(a, b, c, e)) ok = false
      }
      {
        // the bridge must leave b into the polygon's interior wedge (matters where b is a bridge's duplicate)
        const pv = ring[(j + ring.length - 1) % ring.length], nx = ring[(j + 1) % ring.length]
        const l1 = crossP(pv, b, a) > 1e-12, l2 = crossP(b, nx, a) > 1e-12
        if (crossP(pv, b, nx) > 0 ? !(l1 && l2) : !(l1 || l2)) ok = false
      }
      if (ok) for (const r of [ring, h, ...others]) for (const q of r) if (ok && q !== a && q !== b && !(q[0] === b[0] && q[1] === b[1]) && onSeg(q, a, b)) ok = false
      if (ok) best = [i, j, d]
    }
    if (!best) throw new Error('no bridge')
    const [i, j] = best
    const hr = [...h.slice(i), ...h.slice(0, i), h[i]]
    ring = [...ring.slice(0, j + 1), ...hr, ring[j], ...ring.slice(j + 1)]
  })
  const idx = ring.map((_, i) => i), tris: XY[][] = []
  const inTri = (p: XY, a: XY, b: XY, c: XY) => crossP(a, b, p) > 1e-9 && crossP(b, c, p) > 1e-9 && crossP(c, a, p) > 1e-9
  while (idx.length > 3) {
    let cut = false
    for (let k = 0; k < idx.length; k++) {
      const a = ring[idx[(k + idx.length - 1) % idx.length]], b = ring[idx[k]], c = ring[idx[(k + 1) % idx.length]]
      if (crossP(a, b, c) <= 1e-9) continue
      let empty = true
      for (const m of idx) {
        const p = ring[m]
        if ((p[0] === a[0] && p[1] === a[1]) || (p[0] === b[0] && p[1] === b[1]) || (p[0] === c[0] && p[1] === c[1])) continue
        if (inTri(p, a, b, c) || onSeg(p, c, a)) { empty = false; break }
      }
      if (!empty) continue
      tris.push([a, b, c]); idx.splice(k, 1); cut = true; break
    }
    if (!cut) {
      // drop a degenerate (collinear) vertex, or give up loudly
      const k = idx.findIndex((_, k2) => Math.abs(crossP(ring[idx[(k2 + idx.length - 1) % idx.length]], ring[idx[k2]], ring[idx[(k2 + 1) % idx.length]])) <= 1e-9)
      if (k < 0) throw new Error(`triangulate: stuck with ${JSON.stringify(idx.map((i) => ring[i].map((v) => +v.toFixed(3))))}`)
      idx.splice(k, 1)
    }
  }
  if (idx.length === 3 && crossP(ring[idx[0]], ring[idx[1]], ring[idx[2]]) > 1e-9) tris.push(idx.map((i) => ring[i]))
  return tris
}
/** Each edge of a ring moved out by o (out = right of the direction of travel) and mitred. */
export function offset(ring: XY[], o: number): XY[] {
  const n = ring.length
  const offs = ring.map((a, i) => {
    const b = ring[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]), nn: XY = [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]
    return [[a[0] + nn[0] * o, a[1] + nn[1] * o], [b[0] + nn[0] * o, b[1] + nn[1] * o]] as [XY, XY]
  })
  return offs.map((e, i) => {
    const f = offs[(i + n - 1) % n]
    const [p1, p2] = f, [p3, p4] = e
    const d = (p1[0] - p2[0]) * (p3[1] - p4[1]) - (p1[1] - p2[1]) * (p3[0] - p4[0])
    if (Math.abs(d) < 1e-9) return p3
    const tt = ((p1[0] - p3[0]) * (p3[1] - p4[1]) - (p1[1] - p3[1]) * (p3[0] - p4[0])) / d
    return [p1[0] + tt * (p2[0] - p1[0]), p1[1] + tt * (p2[1] - p1[1])] as XY
  })
}
export const rect = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]

/** A convex polygon, wound to face `out`. */
export function poly(part: Part, q: V3[], out: V3) {
  let n: V3 = [0, 0, 0]
  q.forEach((a, i) => {
    const b = q[(i + 1) % q.length]
    n = [n[0] + (a[1] - b[1]) * (a[2] + b[2]), n[1] + (a[2] - b[2]) * (a[0] + b[0]), n[2] + (a[0] - b[0]) * (a[1] + b[1])]
  })
  const pts = n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0 ? [...q].reverse() : q
  for (let i = 1; i < pts.length - 1; i++) {
    const [a, b, c] = [pts[0], pts[i], pts[i + 1]]
    const cr = [(b[1] - a[1]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[1] - a[1]), (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]), (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])]
    if (Math.hypot(cr[0], cr[1], cr[2]) > 1e-8) part.tri(a, b, c)
  }
}

/** A wall frame from a to b: s runs along it, d out of it (to the right of travel), h up. */
export function face(a: XY, b: XY) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], o: XY = [t[1], -t[0]]
  const P = (s: number, h: number, d = 0): V3 => [a[0] + t[0] * s + o[0] * d, a[1] + t[1] * s + o[1] * d, h]
  const N: V3 = [o[0], o[1], 0]
  return { a, b, L, t, o, P, N }
}
export type Face = ReturnType<typeof face>
/** A face centred on c, facing dir (unit, in plan), `half` wide each way. */
export function faceAt(c: XY, dir: XY, half: number) {
  const t: XY = [-dir[1], dir[0]]
  return face([c[0] - t[0] * half, c[1] - t[1] * half], [c[0] + t[0] * half, c[1] + t[1] * half])
}

/**
 * The facade kit. Everything takes the Part to draw into; `detail` says
 * whether this is the High LOD.
 */
export function makeKit(detail: boolean) {
  const ARC = detail ? 8 : 6

  /** A simple (possibly concave) polygon given in a face's (s, h) plane at depth d, facing out (+1) or in (-1). */
  function fpoly(part: Part, F: Face, pts0: XY[], d: number, side = 1) {
    const pts = pts0.filter((p, i) => { const q = pts0[(i + pts0.length - 1) % pts0.length]; return Math.hypot(p[0] - q[0], p[1] - q[1]) > 1e-6 })
    for (const t of triangulate(pts)) poly(part, t.map(([s, h]) => F.P(s, h, d)), [F.N[0] * side, F.N[1] * side, 0])
  }
  /** A flat cap over any simple ring with holes, at height z. */
  function cap(part: Part, outer: XY[], holes: XY[][], z: number, up = true) {
    for (const t of triangulate(outer, holes)) poly(part, t.map(([x, y]): V3 => [x, y, z]), [0, 0, up ? 1 : -1])
  }
  /** Walls along a ring (counter-clockwise) from z0 to z1, facing out. */
  function walls(part: Part, ring: XY[], z0: number, z1: number) {
    ring.forEach((a, i) => {
      const b = ring[(i + 1) % ring.length]
      poly(part, [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]], [b[1] - a[1], a[0] - b[0], 0])
    })
  }
  /** A closed prism over a ring. */
  function prism(part: Part, ring0: XY[], z0: number, z1: number, o: { top?: Part | null; bottom?: boolean } = {}) {
    const ring = orient(ring0, true)
    walls(part, ring, z0, z1)
    const tp = o.top === undefined ? part : o.top
    if (tp) cap(tp, ring, [], z1, true)
    if (o.bottom) cap(part, ring, [], z0, false)
  }
  /** A band round a ring from offset o0 to o1 (out of the wall), z0 to z1: front, top, underside. */
  function band(part: Part, ring0: XY[], o0: number, o1: number, z0: number, z1: number, opts: { top?: Part | null; bottom?: boolean } = {}) {
    const ring = orient(ring0, true)
    const A = offset(ring, o0), B = offset(ring, o1), n = ring.length
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, a = ring[i], b = ring[j]
      const out: V3 = [b[1] - a[1], a[0] - b[0], 0]
      poly(part, [[B[i][0], B[i][1], z0], [B[j][0], B[j][1], z0], [B[j][0], B[j][1], z1], [B[i][0], B[i][1], z1]], out)
      const tp = opts.top === undefined ? part : opts.top
      if (tp) poly(tp, [[A[i][0], A[i][1], z1], [A[j][0], A[j][1], z1], [B[j][0], B[j][1], z1], [B[i][0], B[i][1], z1]], [0, 0, 1])
      if (opts.bottom !== false) poly(part, [[A[i][0], A[i][1], z0], [A[j][0], A[j][1], z0], [B[j][0], B[j][1], z0], [B[i][0], B[i][1], z0]], [0, 0, -1])
    }
  }
  /** A box in a face's frame: s0..s1 along, h0..h1 up, d0..d1 out. `skip` drops faces: f(ront) k(back) l r t b. */
  function fbox(part: Part, F: Face, s0: number, s1: number, h0: number, h1: number, d0: number, d1: number, skip = '') {
    const P = F.P, N = F.N, T: V3 = [F.t[0], F.t[1], 0]
    if (!skip.includes('f')) poly(part, [P(s0, h0, d1), P(s1, h0, d1), P(s1, h1, d1), P(s0, h1, d1)], N)
    if (!skip.includes('k')) poly(part, [P(s0, h0, d0), P(s1, h0, d0), P(s1, h1, d0), P(s0, h1, d0)], [-N[0], -N[1], 0])
    if (!skip.includes('l')) poly(part, [P(s0, h0, d0), P(s0, h0, d1), P(s0, h1, d1), P(s0, h1, d0)], [-T[0], -T[1], 0])
    if (!skip.includes('r')) poly(part, [P(s1, h0, d0), P(s1, h0, d1), P(s1, h1, d1), P(s1, h1, d0)], T)
    if (!skip.includes('t')) poly(part, [P(s0, h1, d0), P(s1, h1, d0), P(s1, h1, d1), P(s0, h1, d1)], [0, 0, 1])
    if (!skip.includes('b')) poly(part, [P(s0, h0, d0), P(s1, h0, d0), P(s1, h0, d1), P(s0, h0, d1)], [0, 0, -1])
  }
  /** An axis-aligned box. */
  function box(part: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, skip = '') {
    // south face frame: s = x, d = -y
    fbox(part, face([x0, y0], [x1, y0]), 0, x1 - x0, z0, z1, -(y1 - y0), 0, skip.replace(/[nsew]/g, (c) => ({ s: 'f', n: 'k', w: 'l', e: 'r' })[c] as string))
  }
  /** A surface of revolution: profile [r, z] from bottom to top; capped where the radius doesn't close. */
  function lathe(part: Part, cx: number, cy: number, prof: [number, number][], n: number, opts: { bottom?: boolean; ph?: number } = {}) {
    const ph = opts.ph ?? Math.PI / n
    const ring = (r: number, z: number): V3[] => Array.from({ length: n }, (_, i) => [cx + r * Math.cos(ph + (2 * Math.PI * i) / n), cy + r * Math.sin(ph + (2 * Math.PI * i) / n), z])
    for (let k = 0; k < prof.length - 1; k++) {
      const [r0, z0] = prof[k], [r1, z1] = prof[k + 1]
      const A = ring(r0, z0), B = ring(r1, z1)
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n
        const mid: V3 = [(A[i][0] + A[j][0] + B[i][0] + B[j][0]) / 4 - cx, (A[i][1] + A[j][1] + B[i][1] + B[j][1]) / 4 - cy, 0]
        const dz = z1 - z0, dr = r1 - r0
        const out: V3 = [mid[0] * dz, mid[1] * dz, -dr * Math.hypot(mid[0], mid[1])]
        if (r0 < 1e-6) poly(part, [A[i], B[j], B[i]], out)
        else if (r1 < 1e-6) poly(part, [A[i], A[j], B[i]], out)
        else poly(part, [A[i], A[j], B[j], B[i]], out)
      }
    }
    const top = prof[prof.length - 1]
    if (top[0] > 1e-6) poly(part, ring(top[0], top[1]), [0, 0, 1])
    if (opts.bottom && prof[0][0] > 1e-6) poly(part, ring(prof[0][0], prof[0][1]), [0, 0, -1])
  }
  const cyl = (part: Part, cx: number, cy: number, r0: number, r1: number, z0: number, z1: number, n: number) => lathe(part, cx, cy, [[r0, z0], [r1, z1]], n)

  /** A window panel on a face (rect), proud by d. */
  const pane = (part: Part, F: Face, s: number, w: number, h0: number, h1: number, d = 0.06) =>
    poly(part, [F.P(s - w / 2, h0, d), F.P(s + w / 2, h0, d), F.P(s + w / 2, h1, d), F.P(s - w / 2, h1, d)], F.N)
  /** A round-headed panel: jambs to `spring`, a semicircle over them. */
  function archPane(part: Part, F: Face, s: number, w: number, h0: number, spring: number, d = 0.06, n = detail ? ARC : 4) {
    const pts: V3[] = [F.P(s - w / 2, h0, d), F.P(s + w / 2, h0, d)]
    for (let i = 0; i <= n; i++) pts.push(F.P(s + (w / 2) * Math.cos((Math.PI * i) / n), spring + (w / 2) * Math.sin((Math.PI * i) / n), d))
    poly(part, pts, F.N)
  }
  /** A round panel. */
  function disc(part: Part, F: Face, s: number, h: number, r: number, d = 0.06, n = ARC + 4) {
    poly(part, Array.from({ length: n }, (_, i) => F.P(s + r * Math.cos((2 * Math.PI * i) / n), h + r * Math.sin((2 * Math.PI * i) / n), d)), F.N)
  }
  /** An archivolt band round a round head (w the opening), R wide, d proud. */
  function archBand(part: Part, F: Face, s: number, w: number, spring: number, R: number, d: number, n = ARC) {
    const at = (r: number, i: number, dd: number) => F.P(s + r * Math.cos((Math.PI * i) / n), spring + r * Math.sin((Math.PI * i) / n), dd)
    for (let i = 0; i < n; i++) {
      poly(part, [at(w / 2, i, d), at(w / 2 + R, i, d), at(w / 2 + R, i + 1, d), at(w / 2, i + 1, d)], F.N)
      const m = (Math.PI * (i + 0.5)) / n
      poly(part, [at(w / 2 + R, i, 0), at(w / 2 + R, i + 1, 0), at(w / 2 + R, i + 1, d), at(w / 2 + R, i, d)], [Math.cos(m) * F.t[0], Math.cos(m) * F.t[1], Math.sin(m)])
      poly(part, [at(w / 2, i, 0), at(w / 2, i + 1, 0), at(w / 2, i + 1, d), at(w / 2, i, d)], [-Math.cos(m) * F.t[0], -Math.cos(m) * F.t[1], -Math.sin(m)])
    }
    // the band's feet
    for (const g of [-1, 1]) {
      const s0 = s + g * (w / 2), s1 = s + g * (w / 2 + R)
      poly(part, [F.P(Math.min(s0, s1), spring, 0), F.P(Math.max(s0, s1), spring, 0), F.P(Math.max(s0, s1), spring, d), F.P(Math.min(s0, s1), spring, d)], [0, 0, -1])
    }
  }
  /** A column: base, tapering shaft and capital. kind 'ionic' | 'corinthian' | 'tuscan'. */
  function column(part: Part, cx: number, cy: number, r: number, z0: number, z1: number, kind: 'ionic' | 'corinthian' | 'tuscan' = 'ionic', capPart: Part = part) {
    const n = detail ? 12 : 8
    if (!detail) {
      box(part, cx - r * 1.3, cx + r * 1.3, cy - r * 1.3, cy + r * 1.3, z0, z0 + 0.35)
      cyl(part, cx, cy, r, r * 0.88, z0 + 0.35, z1 - 0.45, n)
      box(capPart, cx - r * 1.25, cx + r * 1.25, cy - r * 1.25, cy + r * 1.25, z1 - 0.45, z1)
      return
    }
    box(part, cx - r * 1.35, cx + r * 1.35, cy - r * 1.35, cy + r * 1.35, z0, z0 + 0.22)
    lathe(part, cx, cy, [[r * 1.22, z0 + 0.22], [r * 1.2, z0 + 0.34], [r * 1.05, z0 + 0.42], [r * 1.12, z0 + 0.52], [r, z0 + 0.6]], n)
    const capH = kind === 'corinthian' ? r * 2.2 : r * 1.1
    const zs = z1 - capH
    cyl(part, cx, cy, r, r * 0.86, z0 + 0.6, zs - 0.12, n)
    lathe(part, cx, cy, [[r * 0.92, zs - 0.12], [r * 0.95, zs], [r * 0.86, zs + 0.0001]], n, { bottom: true })
    if (kind === 'ionic') {
      lathe(capPart, cx, cy, [[r * 0.86, zs], [r * 1.05, zs + capH * 0.35], [r * 0.9, zs + capH * 0.55]], n)
      // the volutes: a cushion across the front, its scrolls as discs on the sides
      box(capPart, cx - r * 1.32, cx + r * 1.32, cy - r * 0.85, cy + r * 0.85, zs + capH * 0.3, zs + capH * 0.8)
      for (const [a, b] of [[[cx - r * 1.32, cy - r * 0.85], [cx + r * 1.32, cy - r * 0.85]], [[cx + r * 1.32, cy + r * 0.85], [cx - r * 1.32, cy + r * 0.85]]] as [XY, XY][]) {
        const F = face(a, b)
        for (const s of [r * 0.36, F.L - r * 0.36]) disc(capPart, F, s, zs + capH * 0.55, r * 0.36, 0.05, 10)
      }
      box(capPart, cx - r * 1.3, cx + r * 1.3, cy - r * 1.3, cy + r * 1.3, zs + capH * 0.8, z1)
    } else if (kind === 'corinthian') {
      lathe(capPart, cx, cy, [[r * 0.86, zs], [r * 1.0, zs + capH * 0.45], [r * 1.25, zs + capH * 0.85], [r * 0.9, zs + capH * 0.86]], n)
      box(capPart, cx - r * 1.35, cx + r * 1.35, cy - r * 1.35, cy + r * 1.35, zs + capH * 0.85, z1)
    } else {
      lathe(capPart, cx, cy, [[r * 0.86, zs], [r * 1.1, zs + capH * 0.5], [r * 0.9, zs + capH * 0.51]], n)
      box(capPart, cx - r * 1.2, cx + r * 1.2, cy - r * 1.2, cy + r * 1.2, zs + capH * 0.5, z1)
    }
  }
  /** A rough ellipsoid lump (sculpture masses). */
  function lump(part: Part, x: number, y: number, z: number, rx: number, ry: number, rz: number, n = detail ? 8 : 6) {
    const prof: [number, number][] = []
    const m = detail ? 5 : 3
    for (let i = 0; i <= m; i++) {
      const a = -Math.PI / 2 + (Math.PI * i) / m
      prof.push([Math.cos(a), z + rz * Math.sin(a)])
    }
    // lathe at unit radius, then stretch x/y
    const tmp = new Part()
    lathe(tmp, 0, 0, prof.map(([r, zz]): [number, number] => [Math.max(r, 0), zz]), n)
    for (let i = 0; i < tmp.pos.length; i += 9) {
      const v = (k: number): V3 => [x + tmp.pos[i + k * 3] * rx, y - tmp.pos[i + k * 3 + 2] * ry, tmp.pos[i + k * 3 + 1]]
      part.tri(v(0), v(1), v(2))
    }
  }
  /** A limb or drapery fold: a tapering tube between two points. */
  function limb(part: Part, a: V3, b: V3, r0: number, r1: number, n = detail ? 6 : 4) {
    const d: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(d[0], d[1], d[2])
    const w: V3 = [d[0] / l, d[1] / l, d[2] / l]
    const up: V3 = Math.abs(w[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0]
    let u: V3 = [w[1] * up[2] - w[2] * up[1], w[2] * up[0] - w[0] * up[2], w[0] * up[1] - w[1] * up[0]]
    const ul = Math.hypot(...u); u = [u[0] / ul, u[1] / ul, u[2] / ul]
    const v: V3 = [w[1] * u[2] - w[2] * u[1], w[2] * u[0] - w[0] * u[2], w[0] * u[1] - w[1] * u[0]]
    const ring = (c: V3, r: number) => Array.from({ length: n }, (_, i) => {
      const t = (2 * Math.PI * i) / n
      return [c[0] + r * (Math.cos(t) * u[0] + Math.sin(t) * v[0]), c[1] + r * (Math.cos(t) * u[1] + Math.sin(t) * v[1]), c[2] + r * (Math.cos(t) * u[2] + Math.sin(t) * v[2])] as V3
    })
    const A = ring(a, r0), B = ring(b, r1)
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n
      const m: V3 = [(A[i][0] + A[j][0]) / 2 - a[0], (A[i][1] + A[j][1]) / 2 - a[1], (A[i][2] + A[j][2]) / 2 - a[2]]
      poly(part, [A[i], A[j], B[j], B[i]], m)
    }
    poly(part, B, w)
    poly(part, A, [-w[0], -w[1], -w[2]])
  }
  return { ARC, fpoly, cap, walls, prism, band, fbox, box, lathe, cyl, pane, archPane, disc, archBand, column, lump, limb }
}
export type Kit = ReturnType<typeof makeKit>

/** Write a GLB, dropping empty parts, and print the budget line. */
export function writeModel(path: string, name: string, parts: Array<{ part: Part; material: MaterialSpec }>) {
  const used = parts.filter((p) => p.part.triangles > 0)
  const glb = writeGlb(name, used)
  writeFileSync(path, glb)
  console.log(`${path}: ${used.reduce((s: number, p) => s + p.part.triangles, 0)} triangles, ${(glb.length / 1024).toFixed(0)} KB, ${used.length} materials`)
}

// ===== The chapel ================================================================
const Q = 4.05 // the chapel's terrace over y = 0
const QW = 3.1 // the map's ground at the foot of the west portico: its fill sags between the chapel and the great stair
const FL = Q + 2.3 // portico floor
const CT = Q + 9.65, EV = Q + 11.1, RG = Q + 13.1 // capitals' top, eaves, ridge of the porticoes
const HW = 4.65, BW = 4.2, YF = -12.0, YO = -12.45 // half widths of cornice and entablature; their front planes
const YW = -8.35 // the porticoes' back wall
const RD = 9.0, RA = 8.9 // drum, attic
const HT = Q + 13.6 // top of the attic cornice

type Set = { stone: Part; trim: Part; copper: Part; green: Part; glass: Part; gold: Part }
const newSet = (): Set => ({ stone: new Part(), trim: new Part(), copper: new Part(), green: new Part(), glass: new Part(), gold: new Part() })
/** Copy a set turned by `deg` about the axis. */
function addTurned(to: Set, from: Set, deg: number) {
  const c = Math.round(Math.cos((deg * Math.PI) / 180) * 1e9) / 1e9, s = Math.round(Math.sin((deg * Math.PI) / 180) * 1e9) / 1e9
  for (const k of Object.keys(from) as (keyof Set)[]) {
    const p = from[k].pos
    for (let i = 0; i < p.length; i += 9) {
      const v = (j: number): V3 => { const x = p[i + j * 3], y = -p[i + j * 3 + 2]; return [x * c - y * s, x * s + y * c, p[i + j * 3 + 1]] }
      to[k].tri(v(0), v(1), v(2))
    }
  }
}

export function buildChapel(detail: boolean): Set {
  const K = makeKit(detail)
  const { box, fbox, lathe, prism, limb, lump } = K
  const A = newSet()
  const both = (f: (g: number) => void) => { f(-1); f(1) }

  /** A wall in a face's plane with openings cut in it. */
  const wallWith = (part: Part, F: Face, outer: XY[], holes: XY[][], d = 0) => {
    for (const t of triangulate(outer, holes)) poly(part, t.map(([s, h]): V3 => F.P(s, h, d)), F.N)
  }
  const archRing = (s: number, w: number, h0: number, sp: number, n: number): XY[] =>
    [[s - w / 2, h0], [s + w / 2, h0], ...Array.from({ length: n + 1 }, (_: unknown, i: number): XY => [s + (w / 2) * Math.cos((Math.PI * i) / n), sp + (w / 2) * Math.sin((Math.PI * i) / n)])]
  /** The hollow of a round-headed niche: a half cylinder under a quarter sphere. */
  const niche = (part: Part, F: Face, s: number, w: number, h0: number, sp: number, n: number) => {
    const r = w / 2, dep = 0.85
    const at = (a: number, h: number): V3 => F.P(s + r * Math.cos(a), h, -r * dep * Math.sin(a))
    const sph = (i: number, k: number): V3 => { const e = (Math.PI / 2) * (k / 3), a = (Math.PI * i) / n; return F.P(s + r * Math.cos(e) * Math.cos(a), sp + r * Math.sin(e), -r * dep * Math.cos(e) * Math.sin(a)) }
    for (let i = 0; i < n; i++) {
      const a0 = (Math.PI * i) / n, a1 = (Math.PI * (i + 1)) / n, m = (a0 + a1) / 2
      const inn: V3 = [-Math.cos(m) * F.t[0] + Math.sin(m) * F.o[0], -Math.cos(m) * F.t[1] + Math.sin(m) * F.o[1], 0]
      poly(part, [at(a0, h0), at(a1, h0), at(a1, sp), at(a0, sp)], inn)
      for (let k = 0; k < 3; k++) poly(part, k === 2 ? [sph(i, 2), sph(i + 1, 2), sph(i, 3)] : [sph(i, k), sph(i + 1, k), sph(i + 1, k + 1), sph(i, k + 1)], [inn[0], inn[1], -0.6])
    }
    poly(part, Array.from({ length: n + 1 }, (_: unknown, i: number) => at((Math.PI * i) / n, h0)), [0, 0, 1])
  }
  /** Wreath with a cross or a small head: a ring of beads round a boss. */
  const wreath = (F: Face, s: number, h: number, r: number, cross = false) => {
    if (!detail) { fringe(F, s, h, r, 6, 0.12); return }
    fringe(F, s, h, r, 12, 0.14)
    if (cross) { fbox(A.trim, F, s - 0.07, s + 0.07, h - r * 0.62, h + r * 0.62, 0.1, 0.2, 'kb'); fbox(A.trim, F, s - r * 0.5, s + r * 0.5, h - 0.0, h + 0.14, 0.1, 0.2, 'k') }
    else { const c = F.P(s, h, 0.12); lump(A.trim, c[0], c[1], c[2], 0.13, 0.13, 0.18) }
  }
  /** A disc with a bevelled rim standing off the wall. */
  const fringe = (F: Face, s: number, h: number, r: number, n: number, d: number) => {
    const at = (i: number, q: number, e: number) => F.P(s + q * Math.cos((2 * Math.PI * i) / n), h + q * Math.sin((2 * Math.PI * i) / n), e)
    for (let i = 0; i < n; i++) {
      const m = (2 * Math.PI * (i + 0.5)) / n, u: V3 = [Math.cos(m) * F.t[0], Math.cos(m) * F.t[1], Math.sin(m)]
      const o: V3 = [u[0] + F.o[0], u[1] + F.o[1], u[2]], q: V3 = [-u[0] + F.o[0], -u[1] + F.o[1], -u[2]]
      poly(A.trim, [at(i, r, 0), at(i + 1, r, 0), at(i + 1, r * 0.84, d), at(i, r * 0.84, d)], o)
      if (detail) poly(A.trim, [at(i, r * 0.84, d), at(i + 1, r * 0.84, d), at(i + 1, r * 0.6, 0.07), at(i, r * 0.6, 0.07)], q)
    }
    const rr = detail ? 0.6 : 0.84, dd = detail ? 0.07 : d
    poly(A.trim, Array.from({ length: n }, (_: unknown, i: number) => at(i, r * rr, dd)), F.N)
  }

  /** An Ionic capital whose volutes look along y: bolsters rolled front to back under an abacus. */
  const ionic = (cx: number, cy: number, r: number, z: number, dy: number) => {
    if (!detail) { box(A.trim, cx - r * 1.55, cx + r * 1.55, cy - dy, cy + dy, z - r * 1.15, z); return }
    const rv = r * 0.52, n = detail ? 10 : 6, zc = z - r * 0.35 - rv * 0.75
    both((g) => {
      const x = cx + g * r * 1.12
      const at = (i: number, y: number): V3 => [x + rv * Math.cos((2 * Math.PI * i) / n), y, zc + rv * Math.sin((2 * Math.PI * i) / n)]
      for (let i = 0; i < n; i++) { const m = (2 * Math.PI * (i + 0.5)) / n; poly(A.trim, [at(i, cy - dy), at(i + 1, cy - dy), at(i + 1, cy + dy), at(i, cy + dy)], [Math.cos(m), 0, Math.sin(m)]) }
      for (const y of [cy - dy, cy + dy]) {
        poly(A.trim, Array.from({ length: n }, (_: unknown, i: number) => at(i, y)), [0, y - cy, 0])
        if (detail) { // the eye
          const e = y + Math.sign(y - cy) * 0.05, q = (i: number, f: number, yy: number): V3 => [x + rv * f * Math.cos((2 * Math.PI * i) / 6), yy, zc + rv * f * Math.sin((2 * Math.PI * i) / 6)]
          for (let i = 0; i < 6; i++) poly(A.trim, [q(i, 0.5, y), q(i + 1, 0.5, y), q(i + 1, 0.36, e), q(i, 0.36, e)], [Math.cos((Math.PI * (i + 0.5)) / 3), y - cy, Math.sin((Math.PI * (i + 0.5)) / 3)])
          poly(A.trim, [0, 1, 2, 3, 4, 5].map((i: number) => q(i, 0.36, e)), [0, y - cy, 0])
        }
      }
    })
    box(A.trim, cx - r * 1.12, cx + r * 1.12, cy - dy + 0.015, cy + dy - 0.015, zc - rv * 0.1, z - r * 0.2, 'ewt')
    box(A.trim, cx - r * 1.3, cx + r * 1.3, cy - dy - 0.03, cy + dy + 0.03, z - r * 0.35, z)
  }
  const col = (cx: number, cy: number) => {
    const r = 0.44, n = detail ? 16 : 8, capB = CT - 0.52
    box(A.stone, cx - 0.6, cx + 0.6, cy - 0.6, cy + 0.6, FL, FL + 0.17, 'b')
    if (detail) lathe(A.stone, cx, cy, [[0.59, FL + 0.17], [0.6, FL + 0.27], [0.5, FL + 0.33], [0.54, FL + 0.42], [0.46, FL + 0.48]], n)
    else lathe(A.stone, cx, cy, [[0.56, FL + 0.17], [0.46, FL + 0.48]], n)
    // unfluted drums with a slight entasis
    lathe(A.stone, cx, cy, detail ? [[r, FL + 0.47], [0.435, FL + 2.7], [0.37, capB + 0.1]] : [[r, FL + 0.47], [0.37, capB + 0.1]], n)
    if (detail) lathe(A.trim, cx, cy, [[0.37, capB - 0.08], [0.41, capB - 0.05], [0.41, capB], [0.37, capB + 0.03]], n)
    ionic(cx, cy, 0.4, CT, 0.44)
  }

  // ----- one arm, its front towards -y ------------------------------------------------
  /** `q0` is the ground its steps start from. */
  const arm = (open: boolean, q0 = Q) => {
    // podium under the floor, stairs between cheek walls
    const x0 = 3.45, x1 = HW, yE = -16.3
    both((g) => {
      const a = g < 0 ? -x1 : x0, b = g < 0 ? -x0 : x1
      box(A.stone, a, b, yE, -12.2, 0, FL - 0.28, 'bt')
      box(A.trim, a - 0.09, b + 0.09, yE - 0.09, -12.12, FL - 0.28, FL - 0.1)
      box(A.stone, a, b, yE, yE + 1.15, FL - 0.1, FL + 0.12, 'b')
    })
    // steps from the terrace up to the floor
    const n = q0 < Q ? (detail ? 18 : 8) : detail ? 14 : 6, y1 = -16.05, y2 = -12.2
    for (let i = 0; i < n; i++) {
      const ya = y1 + ((y2 - y1) * i) / n, yb = y1 + ((y2 - y1) * (i + 1)) / n, za = i === 0 ? 0 : q0 + ((FL - q0) * i) / n, zb = q0 + ((FL - q0) * (i + 1)) / n
      poly(A.stone, [[-x0, ya, za], [x0, ya, za], [x0, ya, zb], [-x0, ya, zb]], [0, -1, 0])
      poly(A.trim, [[-x0, ya, zb], [x0, ya, zb], [x0, yb, zb], [-x0, yb, zb]], [0, 0, 1])
    }
    // podium body and floor
    const PW = BW + 0.2
    both((g) => poly(A.stone, [[g * PW, -12.2, 0], [g * PW, -7, 0], [g * PW, -7, FL - 0.12], [g * PW, -12.2, FL - 0.12]], [g, 0, 0]))
    poly(A.stone, [[-PW, -12.2, 0], [PW, -12.2, 0], [PW, -12.2, FL - 0.12], [-PW, -12.2, FL - 0.12]], [0, -1, 0])
    box(A.stone, -PW - 0.08, PW + 0.08, -12.2, -6.9, FL - 0.22, FL, 'n')
    // back wall: door, two niches, two wreaths
    const yw = open ? YW : YF + 0.14
    const F = face([-BW + 0.1, yw], [BW - 0.1, yw]), m = F.L / 2
    const dw = 1.8, dh = 3.45, nx = 2.4, nz0 = FL + 0.85, nzs = FL + 3.05, nw = 0.86
    const top = CT + (open && detail ? 0.75 : 0)
    if (detail) {
      wallWith(A.stone, F, [[0, FL], [m - dw / 2, FL], [m - dw / 2, FL + dh], [m + dw / 2, FL + dh], [m + dw / 2, FL], [F.L, FL], [F.L, top], [0, top]],
        [archRing(m - nx, nw, nz0, nzs, 8), archRing(m + nx, nw, nz0, nzs, 8)])
      both((g) => niche(A.stone, F, m + g * nx, nw, nz0, nzs, 8))
      // reveal and leaf
      const dp = -0.32
      both((g) => poly(A.stone, [F.P(m + (g * dw) / 2, FL, 0), F.P(m + (g * dw) / 2, FL, dp), F.P(m + (g * dw) / 2, FL + dh, dp), F.P(m + (g * dw) / 2, FL + dh, 0)], [-g * F.t[0], -g * F.t[1], 0]))
      poly(A.stone, [F.P(m - dw / 2, FL + dh, 0), F.P(m + dw / 2, FL + dh, 0), F.P(m + dw / 2, FL + dh, dp), F.P(m - dw / 2, FL + dh, dp)], [0, 0, -1])
      const leaf = open ? A.green : A.trim
      poly(leaf, [F.P(m - dw / 2, FL, dp), F.P(m + dw / 2, FL, dp), F.P(m + dw / 2, FL + dh, dp), F.P(m - dw / 2, FL + dh, dp)], F.N)
      if (open) {
        both((g) => { for (let i = 0; i < 5; i++) { // five panels to a leaf, raised with a bevel and a rosette
          const c = m + g * dw * 0.25, h = FL + 0.36 + i * 0.675, a = 0.33, b = 0.27
          const o: XY[] = [[c - a, h - b], [c + a, h - b], [c + a, h + b], [c - a, h + b]], q: XY[] = [[c - a + 0.09, h - b + 0.09], [c + a - 0.09, h - b + 0.09], [c + a - 0.09, h + b - 0.09], [c - a + 0.09, h + b - 0.09]]
          o.forEach((p, k) => { const e = (k + 1) % 4, u: V3 = k === 0 ? [0, 0, -1] : k === 2 ? [0, 0, 1] : [k === 1 ? 1 : -1, 0, 0]; poly(A.green, [F.P(p[0], p[1], dp), F.P(o[e][0], o[e][1], dp), F.P(q[e][0], q[e][1], dp + 0.1), F.P(q[k][0], q[k][1], dp + 0.1)], [u[0], u[1] - 1, u[2]]) })
          poly(A.green, q.map((p) => F.P(p[0], p[1], dp + 0.1)), F.N)
        } })
        fbox(A.green, F, m - 0.05, m + 0.05, FL, FL + dh, dp, dp + 0.13, 'ktb')
      }
      // moulded frame with a lintel cornice
      both((g) => { const a = m + g * (dw / 2 + 0.02), b = m + g * (dw / 2 + 0.3); fbox(A.trim, F, Math.min(a, b), Math.max(a, b), FL, FL + dh + 0.02, 0, 0.11, 'kb') })
      fbox(A.trim, F, m - dw / 2 - 0.3, m + dw / 2 + 0.3, FL + dh + 0.02, FL + dh + 0.32, 0, 0.11, 'k')
      fbox(A.trim, F, m - dw / 2 - 0.4, m + dw / 2 + 0.4, FL + dh + 0.32, FL + dh + 0.46, 0, 0.24, 'k')
    } else {
      poly(A.stone, [F.P(0, FL), F.P(F.L, FL), F.P(F.L, top), F.P(0, top)], F.N)
      poly(A.trim, [F.P(m - dw / 2 - 0.3, FL, 0.06), F.P(m + dw / 2 + 0.3, FL, 0.06), F.P(m + dw / 2 + 0.3, FL + dh + 0.35, 0.06), F.P(m - dw / 2 - 0.3, FL + dh + 0.35, 0.06)], F.N)
      if (open) poly(A.green, [F.P(m - dw / 2, FL, 0.12), F.P(m + dw / 2, FL, 0.12), F.P(m + dw / 2, FL + dh, 0.12), F.P(m - dw / 2, FL + dh, 0.12)], F.N)
      both((g) => K.archPane(A.trim, F, m + g * nx, nw, nz0, nzs, 0.06, 4))
    }
    both((g) => wreath(F, m + g * nx, FL + 4.45, 0.36))

    // corner piers: antae at the back of the open porticoes, pilasters on the closed front
    const pier = (px0: number, px1: number, py0: number, py1: number, cap = true) => {
      box(A.stone, px0, px1, py0, py1, FL, CT, 'tb')
      if (detail) box(A.trim, px0 - 0.1, px1 + 0.1, py0 - 0.1, py1 + 0.1, FL, FL + 0.2, 'b')
      if (detail) box(A.trim, px0 - 0.05, px1 + 0.05, py0 - 0.05, py1 + 0.05, FL + 0.2, FL + 0.42, 'b')
      if (cap) ionic((px0 + px1) / 2, (py0 + py1) / 2, (px1 - px0) / 2 + 0.02, CT, (py1 - py0) / 2 + 0.08)
    }
    if (open) {
      both((g) => pier(g < 0 ? -BW + 0.05 : BW - 0.83, g < 0 ? -BW + 0.83 : BW - 0.05, -9.0, -7.7))
      for (const x of [-3.7, -1.235, 1.235, 3.7]) col(x, -11.55)
      // entablature on the columns: beams round a sunk ceiling
      const zc = detail ? CT + 0.7 : CT, bw = 0.84
      box(A.stone, -BW, BW, YF, YF + bw, CT, EV - 0.4, 'nt')
      both((g) => box(A.stone, g < 0 ? -BW : BW - bw, g < 0 ? -BW + bw : BW, YF + bw, -6.9, CT, EV - 0.4, 'nst'))
      if (detail) {
        poly(A.stone, [[-BW + bw, YF + bw, CT], [BW - bw, YF + bw, CT], [BW - bw, YF + bw, zc], [-BW + bw, YF + bw, zc]], [0, 1, 0])
        for (const x of [-1.235, 1.235]) box(A.stone, x - 0.33, x + 0.33, YF + bw, YW, CT + 0.12, zc, 'nst')
        for (const [a, b] of [[-BW + bw, -1.565], [-0.905, 0.905], [1.565, BW - bw]]) { // a frame round each coffer
          const ya = YF + bw, yb = YW
          box(A.trim, a, b, ya, ya + 0.22, zc - 0.16, zc, 'ewst'); box(A.trim, a, b, yb - 0.22, yb, zc - 0.16, zc, 'ewnt')
          box(A.trim, a, a + 0.22, ya + 0.22, yb - 0.22, zc - 0.16, zc, 'nswt'); box(A.trim, b - 0.22, b, ya + 0.22, yb - 0.22, zc - 0.16, zc, 'nset')
        }
      }
      poly(A.stone, [[-BW + (detail ? bw : 0), YF + bw, zc], [BW - (detail ? bw : 0), YF + bw, zc], [BW - (detail ? bw : 0), YW, zc], [-BW + (detail ? bw : 0), YW, zc]], [0, 0, -1])
    } else {
      // the closed east front: walls on three sides, pilasters at the corners
      both((g) => {
        const xs = g * (BW - 0.14)
        poly(A.stone, [[xs, YF + 0.14, FL], [xs, -7, FL], [xs, -7, CT], [xs, YF + 0.14, CT]], [g, 0, 0])
        pier(g < 0 ? -BW : BW - 0.82, g < 0 ? -BW + 0.82 : BW, YF, YF + 0.82)
        pier(g < 0 ? -BW : BW - 0.5, g < 0 ? -BW + 0.5 : BW, -8.7, -7.9, detail)
      })
      box(A.stone, -BW, BW, YF, -6.9, CT, EV - 0.4, 'nt')
    }
    if (detail) { // the architrave's upper fillet
      box(A.trim, -BW - 0.07, BW + 0.07, YF - 0.07, -6.9, CT + 0.55, CT + 0.67, 'n')
    }
    // cornice and dentils
    box(A.trim, -HW, HW, YO, -6.9, EV - 0.36, EV, 'nt')
    poly(A.copper, [[-HW, YO, EV + 0.02], [HW, YO, EV + 0.02], [HW, YF, EV + 0.1], [-HW, YF, EV + 0.1]], [0, 0, 1])
    poly(A.copper, [[-HW, YO, EV], [HW, YO, EV], [HW, YO, EV + 0.02], [-HW, YO, EV + 0.02]], [0, -1, 0])
    box(A.trim, -BW - 0.12, BW + 0.12, YF - 0.12, -6.9, EV - 0.62, EV - 0.36, 'nt')
    if (detail) {
      const p = 0.3
      for (let x = -4.05; x <= 4.051; x += p) box(A.trim, x - 0.085, x + 0.085, YF - 0.29, YF - 0.12, EV - 0.58, EV - 0.36, 'nt')
      both((g) => { for (let y = YF + 0.05; y < -8.3; y += p) box(A.trim, g < 0 ? -BW - 0.29 : BW + 0.12, g < 0 ? -BW - 0.12 : BW + 0.29, y - 0.085, y + 0.085, EV - 0.58, EV - 0.36, g < 0 ? 'et' : 'wt') })
    }
    // pediment: tympanum, raking cornice, relief
    const sl = (RG - EV) / HW, zr = (x: number) => RG - Math.abs(x) * sl
    const T: V3[] = [[-HW + 0.3, YF, EV], [HW - 0.3, YF, EV], [0, YF, RG - 0.12]]
    poly(A.stone, T, [0, -1, 0])
    both((g) => {
      const X = g * (HW + 0.05), th = 0.36
      const o0: V3 = [X, YO - 0.05, zr(HW + 0.05)], o1: V3 = [0, YO - 0.05, RG], u1: V3 = [0, YO - 0.05, RG - th * 1.09], xu = HW - (th * 1.09) / sl, u0: V3 = [g * xu, YO - 0.05, EV]
      poly(A.trim, [o0, u0, u1, o1], [0, -1, 0])
      poly(A.trim, [u0, u1, [0, YF, RG - th * 1.09], [g * xu, YF, EV]], [-g * sl, 0, -1])
      if (detail) { const cs = 1 / Math.hypot(1, sl)
        for (let k = 1; k < 13; k++) { const x = g * k * 0.29, zz = RG - th * 1.09 - Math.abs(x) * sl; if (zz - EV < 0.3) break
          poly(A.trim, [[x - 0.08, YF - 0.16, zz - 0.17 - 0.08 * g * sl * -1], [x + 0.08, YF - 0.16, zz - 0.17 - 0.08 * g * sl], [x + 0.08, YF - 0.16, zz - 0.08 * g * sl], [x - 0.08, YF - 0.16, zz + 0.08 * g * sl]], [0, -1, 0])
          poly(A.trim, [[x - 0.08, YF - 0.16, zz - 0.17 + 0.08 * g * sl], [x + 0.08, YF - 0.16, zz - 0.17 - 0.08 * g * sl], [x + 0.08, YF, zz - 0.17 - 0.08 * g * sl], [x - 0.08, YF, zz - 0.17 + 0.08 * g * sl]], [0, 0, -cs])
          both((e) => poly(A.trim, [[x + e * 0.08, YF - 0.16, zz - 0.17 - e * 0.08 * g * sl], [x + e * 0.08, YF, zz - 0.17 - e * 0.08 * g * sl], [x + e * 0.08, YF, zz - e * 0.08 * g * sl], [x + e * 0.08, YF - 0.16, zz - e * 0.08 * g * sl]], [e, 0, 0]))
        } }
      // the copper roof slope, its verge standing on the cornice
      const lift = 0.074
      poly(A.copper, [[g * (HW + 0.08), YO - 0.12, zr(HW + 0.08) + lift], [0, YO - 0.12, RG + lift], [0, -7, RG + lift], [g * (HW + 0.08), -7, zr(HW + 0.08) + lift]], [g * sl, 0, 1])
      poly(A.copper, [[g * (HW + 0.08), YO - 0.12, zr(HW + 0.08) + lift], [0, YO - 0.12, RG + lift], [0, YO - 0.12, RG - 0.05], [g * (HW + 0.08), YO - 0.12, zr(HW + 0.08) - 0.05]], [0, -1, 0])
      poly(A.copper, [[g * (HW + 0.08), YO - 0.12, zr(HW + 0.08) + lift], [g * (HW + 0.08), -7, zr(HW + 0.08) + lift], [g * (HW + 0.08), -7, zr(HW + 0.08) - 0.05], [g * (HW + 0.08), YO - 0.12, zr(HW + 0.08) - 0.05]], [g, 0, 0])
      poly(A.copper, [[g * (HW + 0.08), YO - 0.12, zr(HW + 0.08) - 0.05], [g * (HW + 0.08), -7, zr(HW + 0.08) - 0.05], [g * HW, -7, EV - 0.0], [g * HW, YO - 0.12, EV - 0.0]], [0, 0, -1])
      poly(A.copper, [[g * (HW + 0.08), YO - 0.12, zr(HW + 0.08) - 0.05], [0, YO - 0.12, RG - 0.05], [0, YO - 0.05, RG - 0.05], [g * (HW + 0.08), YO - 0.05, zr(HW + 0.08) - 0.05]], [-g * sl, 0, -1])
      if (detail) for (let y = -11.75; y < -9.2; y += 0.72) { // standing seams
        const z0 = zr(HW) + lift, z1 = RG + lift, h = 0.08
        poly(A.copper, [[g * HW, y - 0.03, z0 + h], [0, y - 0.03, z1 + h], [0, y + 0.03, z1 + h], [g * HW, y + 0.03, z0 + h]], [g * sl, 0, 1])
        for (const e of [-0.03, 0.03]) poly(A.copper, [[g * HW, y + e, z0], [0, y + e, z1], [0, y + e, z1 + h], [g * HW, y + e, z0 + h]], [0, e, 0])
        poly(A.copper, [[g * HW, y - 0.03, z0], [g * HW, y + 0.03, z0], [g * HW, y + 0.03, z0 + h], [g * HW, y - 0.03, z0 + h]], [g, 0, 0])
      }
    })
    const G = face([-HW, YF], [HW, YF])
    wreath(G, HW, EV + 0.78, 0.5, true)
    both((g) => { // ribbons and scrolls to both sides
      if (detail) {
        const P = (s: number, h: number): V3 => G.P(HW + g * s, EV + h, 0.05)
        limb(A.trim, P(0.5, 0.5), P(1.05, 0.42), 0.13, 0.12, 5); limb(A.trim, P(1.05, 0.42), P(1.5, 0.24), 0.14, 0.1, 5); limb(A.trim, P(1.5, 0.24), P(1.95, 0.34), 0.1, 0.05, 5); limb(A.trim, P(1.0, 0.42), P(1.12, 0.72), 0.1, 0.05, 5)
      } else poly(A.trim, [G.P(HW + g * 0.45, EV + 0.25, 0.08), G.P(HW + g * 1.8, EV + 0.15, 0.08), G.P(HW + g * 0.45, EV + 0.75, 0.08)], G.N)
    })
  }

  // ----- arms ---------------------------------------------------------------------------
  const M = newSet()
  const take = (f: () => void) => { const s = newSet(); (Object.keys(A) as (keyof Set)[]).forEach((k) => { A[k] = s[k] }); f(); return s }
  const we = take(() => arm(true, QW)), op = take(() => arm(true)), cl = take(() => arm(false))
  addTurned(M, we, -90); addTurned(M, op, 0); addTurned(M, op, 180); addTurned(M, cl, 90)

  // ----- drum and dome --------------------------------------------------------------------
  const rest = take(() => {
    const a0 = Math.asin((BW - 0.1) / RD) * (180 / Math.PI), a1 = 90 - a0, nq = detail ? 6 : 4
    const pt = (r: number, d: number): XY => [r * Math.cos((d * Math.PI) / 180), r * Math.sin((d * Math.PI) / 180)]
    /** A moulding (r, z profile, bottom to top) round the four quarters between the arms. */
    const quarter = (part: Part, prof: [number, number][], q: number, n = nq, b0 = a0, b1 = a1) => {
      for (let k = 0; k < prof.length - 1; k++) for (let i = 0; i < n; i++) {
        const d0 = q * 90 + b0 + ((b1 - b0) * i) / n, d1 = q * 90 + b0 + ((b1 - b0) * (i + 1)) / n, [r0, z0] = prof[k], [r1, z1] = prof[k + 1]
        const p = pt(r0, d0), p2 = pt(r0, d1), u = pt(r1, d1), u2 = pt(r1, d0), m = pt(1, (d0 + d1) / 2)
        poly(part, [[...p, z0], [...p2, z0], [...u, z1], [...u2, z1]] as V3[], [m[0] * (z1 - z0), m[1] * (z1 - z0), r0 - r1])
      }
    }
    for (let q = 0; q < 4; q++) {
      const d = q * 90 + 45, c = pt(RD, d)
      // the window sits on a flat facet as wide as its frame
      const w = 1.25, hw = 1.0, da = (Math.asin(hw / RD) * 180) / Math.PI, z0 = FL + 1.05, z1 = z0 + 2.75
      quarter(A.stone, [[RD, 0], [RD, EV - 0.3]], q, detail ? 3 : 2, a0, 45 - da); quarter(A.stone, [[RD, 0], [RD, EV - 0.3]], q, detail ? 3 : 2, 45 + da, a1)
      const a = pt(RD, d - da), b = pt(RD, d + da), F = face(a, b), m = F.L / 2, dir = pt(1, d)
      void c; void dir
      if (detail) {
        wallWith(A.stone, F, [[0, 0], [F.L, 0], [F.L, EV - 0.3], [0, EV - 0.3]], [[[m - w / 2, z0], [m + w / 2, z0], [m + w / 2, z1], [m - w / 2, z1]], [[m - 0.5, Q + 0.75], [m + 0.5, Q + 0.75], [m + 0.5, Q + 1.45], [m - 0.5, Q + 1.45]]])
        for (const [ww, h0, h1, dp] of [[w, z0, z1, -0.28], [1.0, Q + 0.75, Q + 1.45, -0.25]]) {
          poly(A.glass, [F.P(m - ww / 2, h0, dp), F.P(m + ww / 2, h0, dp), F.P(m + ww / 2, h1, dp), F.P(m - ww / 2, h1, dp)], F.N)
          both((g) => poly(A.stone, [F.P(m + (g * ww) / 2, h0, 0), F.P(m + (g * ww) / 2, h0, dp), F.P(m + (g * ww) / 2, h1, dp), F.P(m + (g * ww) / 2, h1, 0)], [-g * F.t[0], -g * F.t[1], 0]))
          for (const [h, u] of [[h0, 1], [h1, -1]]) poly(A.stone, [F.P(m - ww / 2, h, 0), F.P(m + ww / 2, h, 0), F.P(m + ww / 2, h, dp), F.P(m - ww / 2, h, dp)], [0, 0, u])
        }
        // green glazing: a frame, the middle bar, and a lattice of diamonds
        const D = -0.19
        for (const s of [m - w / 2 + 0.05, m, m + w / 2 - 0.05]) fbox(A.green, F, s - 0.05, s + 0.05, z0, z1, -0.28, D + 0.02, 'ktb')
        for (const h of [z0 + 0.05, z1 - 0.05]) fbox(A.green, F, m - w / 2 + 0.1, m + w / 2 - 0.1, h - 0.05, h + 0.05, -0.28, D + 0.02, 'klr')
        both((g) => { const s0 = m + g * 0.05, s1 = m + g * (w / 2 - 0.1), n = 4, hh = (z1 - z0 - 0.2) / n
          for (let i = 0; i < n; i++) for (const [e0, e1] of [[0, 1], [1, 0]]) { const p0 = z0 + 0.1 + (i + e0) * hh, p1 = z0 + 0.1 + (i + e1) * hh; poly(A.green, [F.P(s0, p0 - 0.035, D), F.P(s1, p1 - 0.035, D), F.P(s1, p1 + 0.035, D), F.P(s0, p0 + 0.035, D)].map((v) => v), F.N) } })
        for (const s of [-0.25, 0, 0.25]) fbox(A.green, F, m + s - 0.03, m + s + 0.03, Q + 0.75, Q + 1.45, -0.25, -0.17, 'ktb')
        // stone frame
        both((g) => { const p = m + g * (w / 2 + 0.02), r = m + g * (w / 2 + 0.24); fbox(A.trim, F, Math.min(p, r), Math.max(p, r), z0 - 0.02, z1 + 0.02, 0, 0.09, 'k') })
        fbox(A.trim, F, m - w / 2 - 0.24, m + w / 2 + 0.24, z1 + 0.02, z1 + 0.26, 0, 0.09, 'k'); fbox(A.trim, F, m - w / 2 - 0.3, m + w / 2 + 0.3, z0 - 0.24, z0 - 0.02, 0, 0.14, 'k')
      } else {
        poly(A.stone, [F.P(0, 0), F.P(F.L, 0), F.P(F.L, EV - 0.3), F.P(0, EV - 0.3)], F.N)
        K.pane(A.trim, F, m, w + 0.44, z0 - 0.22, z1 + 0.22, 0.06); K.pane(A.glass, F, m, w, z0, z1, 0.12)
        K.pane(A.glass, F, m, 1.0, Q + 0.75, Q + 1.45, 0.06)
      }
      // plinth, floor band, architrave fillet, cornice with its copper edge
      if (detail) {
        quarter(A.trim, [[RD - 0.06, FL - 0.24], [RD + 0.12, FL - 0.2], [RD + 0.12, FL - 0.04], [RD - 0.06, FL + 0.02]], q)
        quarter(A.trim, [[RD - 0.06, CT + 0.52], [RD + 0.1, CT + 0.56], [RD + 0.1, CT + 0.67], [RD - 0.06, CT + 0.69]], q)
        for (let i = 0; i < 17; i++) { // dentils
          const e = q * 90 + a0 + 2.0 + ((a1 - a0 - 4.0) * i) / 16, u = pt(1, e), G = faceAt(pt(RD + 0.12, e), u, 0.085)
          fbox(A.trim, G, 0, 0.17, EV - 0.58, EV - 0.36, -0.04, 0.17, 'kt')
        }
      }
      quarter(A.trim, detail ? [[RD - 0.05, EV - 0.66], [RD + 0.12, EV - 0.62], [RD + 0.12, EV - 0.36], [RD + 0.5, EV - 0.36], [RD + 0.5, EV]] : [[RD, EV - 0.6], [RD + 0.5, EV - 0.32], [RD + 0.5, EV]], q)
      quarter(A.copper, [[RD + 0.55, EV - 0.01], [RD + 0.55, EV + 0.06], [RA - 0.02, EV + 0.22]], q)
      quarter(A.copper, [[RD + 0.5, EV - 0.01], [RD + 0.55, EV - 0.01]].reverse() as [number, number][], q)
    }
    const N = detail ? 48 : 24
    lathe(A.stone, 0, 0, [[RA, EV - 0.4], [RA, HT - 0.55]], N) // capped below by the roofs
    lathe(A.trim, 0, 0, detail ? [[RA, HT - 0.55], [RA + 0.14, HT - 0.5], [RA + 0.14, HT - 0.38], [RA + 0.5, HT - 0.2], [RA + 0.5, HT]] : [[RA, HT - 0.55], [RA + 0.5, HT - 0.2], [RA + 0.5, HT]], N)
    // copper: gutter edge, three stepped rings, the dome
    lathe(A.copper, 0, 0, detail
      ? [[RA + 0.5, HT], [RA + 0.58, HT], [RA + 0.58, HT + 0.12], [8.65, HT + 0.16], [8.6, HT + 0.42], [7.8, HT + 0.5], [7.75, HT + 0.76], [6.98, HT + 0.84], [6.93, HT + 1.06], [6.15, HT + 1.13]]
      : [[RA + 0.5, HT], [RA + 0.58, HT + 0.12], [8.6, HT + 0.16], [8.6, HT + 0.45], [7.4, HT + 0.55], [7.4, HT + 0.9], [6.15, HT + 1.05]], N)
    const zb = HT + (detail ? 1.13 : 1.05), zt = Q + 18.5, R = 6.64, zc = Q + 14.9 - 2.63
    const dome: [number, number][] = [[6.15, zb]], nd = detail ? 9 : 5
    for (let i = 1; i <= nd; i++) { const t0 = Math.asin((zb + 0.12 - zc) / R), t1 = Math.acos(2.35 / R), t = t0 + ((t1 - t0) * i) / nd; dome.push([R * Math.cos(t), zc + R * Math.sin(t)]) }
    dome[nd] = [2.35, zt]
    const ND = detail ? 32 : 16
    lathe(A.copper, 0, 0, dome, ND, { ph: 0 })
    // the ribs: seams standing on the dome's edges, in darker copper
    for (let i = 0; i < ND; i++) {
      const d = (360 * i) / ND, u = pt(1, d), t: XY = [-u[1], u[0]], hw = detail ? 0.06 : 0.11, h = detail ? 0.1 : 0.09
      for (let k = 0; k < dome.length - 1; k++) {
        const [r0, z0] = dome[k], [r1, z1] = dome[k + 1], l = Math.hypot(r1 - r0, z1 - z0), nr = (z1 - z0) / l, nz = -(r1 - r0) / l
        const at = (r: number, z: number, e: number, o: number): V3 => [u[0] * (r + nr * o) + t[0] * hw * e, u[1] * (r + nr * o) + t[1] * hw * e, z + nz * o]
        const nn: V3 = [u[0] * nr, u[1] * nr, nz]
        poly(A.green, [at(r0, z0, -1, h), at(r0, z0, 1, h), at(r1, z1, 1, h), at(r1, z1, -1, h)], nn)
        if (detail) both((e) => poly(A.green, [at(r0, z0, e, -0.05), at(r1, z1, e, -0.05), at(r1, z1, e, h), at(r0, z0, e, h)], [t[0] * e, t[1] * e, 0]))
      }
    }
    // the glazed cone, its ribs, ball and cross
    lathe(A.copper, 0, 0, [[2.35, zt - 0.02], [2.5, zt + 0.02], [2.5, zt + 0.16], [2.3, zt + 0.2]], ND, { ph: 0 })
    lathe(A.glass, 0, 0, [[2.3, zt + 0.19], [0.24, Q + 19.85]], detail ? 16 : 8, { ph: 0 })
    if (detail) for (let i = 0; i < 16; i++) { const u = pt(1, i * 22.5), t: XY = [-u[1], u[0]], a = (r: number, z: number, e: number): V3 => [u[0] * r + t[0] * 0.045 * e, u[1] * r + t[1] * 0.045 * e, z]
      poly(A.green, [a(2.34, zt + 0.27, -1), a(2.34, zt + 0.27, 1), a(0.26, Q + 19.94, 1), a(0.26, Q + 19.94, -1)], [u[0], u[1], 1.6])
      both((e) => poly(A.green, [a(2.3, zt + 0.17, e), a(2.34, zt + 0.27, e), a(0.26, Q + 19.94, e), a(0.24, Q + 19.83, e)], [t[0] * e, t[1] * e, 0])) }
    lathe(A.gold, 0, 0, [[0.3, Q + 19.8], [0.24, Q + 20.02], [0.17, Q + 20.05]], 8)
    const ball: [number, number][] = [], nb = detail ? 8 : 5
    for (let i = 0; i <= nb; i++) { const t = -Math.PI / 2 + (Math.PI * i) / nb; ball.push([i === 0 || i === nb ? 0 : 0.42 * Math.cos(t), Q + 20.42 + 0.42 * Math.sin(t)]) }
    lathe(A.gold, 0, 0, ball, detail ? 16 : 8)
    // the cross faces the main portico
    box(A.gold, -0.08, 0.08, -0.11, 0.11, Q + 20.75, Q + 23.2, 'b')
    both((g) => box(A.gold, -0.08, 0.08, g < 0 ? -0.8 : 0.11, g < 0 ? -0.11 : 0.8, Q + 22.25, Q + 22.47, g < 0 ? 'n' : 's'))
  })
  addTurned(M, rest, 0)

  // ----- the great stair up the mound, west ---------------------------------------------------
  const stair = take(() => {
    const X0 = -30.7, X1 = -27.35, X2 = -24.6, X3 = -21.2, W = 9.65, L0 = 0.55, L1 = 1.85, L2 = 2.6
    const n = detail ? 10 : 4
    const flight = (xa: number, xb: number, za: number, zb: number, foot: number) => {
      for (let i = 0; i < n; i++) {
        const a = xa + ((xb - xa) * i) / n, b = xa + ((xb - xa) * (i + 1)) / n, h0 = za + ((zb - za) * i) / n, h1 = za + ((zb - za) * (i + 1)) / n
        poly(A.stone, [[a, -W, i === 0 ? foot : h0], [a, W, i === 0 ? foot : h0], [a, W, h1], [a, -W, h1]], [-1, 0, 0])
        poly(A.trim, [[a, -W, h1], [a, W, h1], [b, W, h1], [b, -W, h1]], [0, 0, 1])
        both((g) => poly(A.stone, [[a, g * W, 0], [b, g * W, 0], [b, g * W, h1], [a, g * W, h1]], [0, g, 0]))
      }
    }
    flight(X0, X1, L0, L1, 0)
    poly(A.stone, [[X1, -W, L1], [X2, -W, L1], [X2, W, L1], [X1, W, L1]], [0, 0, 1])
    both((g) => poly(A.stone, [[X1, g * W, 0], [X2, g * W, 0], [X2, g * W, L1], [X1, g * W, L1]], [0, g, 0]))
    flight(X2, X3, L1, L2, L1)
    poly(A.stone, [[X3, -W, 0], [X3, W, 0], [X3, W, L2], [X3, -W, L2]], [1, 0, 0])
    for (const y of [-9.15, -3.75, 3.75, 9.15]) {
      const h = 0.58
      // lower walls with a dish, upper walls with a pedestal and a tripod
      box(A.stone, X0 + 0.25, X1 + 0.55, y - h, y + h, 0.0, L1 + 0.0, 'bt'); box(A.trim, X0 + 0.17, X1 + 0.63, y - h - 0.08, y + h + 0.08, L1 + 0.0, L1 + 0.2)
      box(A.stone, X2 - 0.15, X2 + 1.15, y - h, y + h, L1, L2 + 0.05, 'bt'); box(A.trim, X2 - 0.23, X2 + 1.23, y - h - 0.08, y + h + 0.08, L2 + 0.05, L2 + 0.25)
      box(A.stone, X2 + 1.15, X3 + 0.0, y - h + 0.08, y + h - 0.08, L1, L2 + 0.16, 'bw')
      const xd = X0 + 0.95, zd = L1 + 0.2, xt = X2 + 0.5, z = L2 + 0.25, m = detail ? 16 : 8
      lathe(A.green, xd, y, detail ? [[0.36, zd], [0.36, zd + 0.06], [0.17, zd + 0.16], [0.2, zd + 0.3], [0.62, zd + 0.44], [0.74, zd + 0.55], [0.7, zd + 0.57], [0.4, zd + 0.46], [0, zd + 0.42]] : [[0.3, zd], [0.2, zd + 0.28], [0.74, zd + 0.55], [0, zd + 0.45]], m)
      lathe(A.green, xt, y, detail
        ? [[0.44, z], [0.44, z + 0.08], [0.32, z + 0.14], [0.18, z + 0.34], [0.23, z + 0.44], [0.19, z + 1.02], [0.23, z + 1.07], [0.2, z + 1.14], [0.47, z + 1.36], [0.56, z + 1.56], [0.65, z + 1.62], [0.65, z + 1.7], [0.54, z + 1.7], [0.35, z + 1.52], [0, z + 1.46]]
        : [[0.44, z], [0.2, z + 0.3], [0.2, z + 1.12], [0.62, z + 1.6], [0.62, z + 1.7], [0, z + 1.5]], m)
      if (detail) for (let k = 0; k < 3; k++) { // the three lion-footed posts
        const a = (Math.PI * 2 * k) / 3 + Math.PI, px = xt + 0.52 * Math.cos(a), py = y + 0.52 * Math.sin(a)
        box(A.green, px - 0.055, px + 0.055, py - 0.055, py + 0.055, z, z + 1.62, 'b')
        box(A.green, px - 0.09, px + 0.09, py - 0.09, py + 0.09, z, z + 0.14, 'b'); box(A.green, px - 0.08, px + 0.08, py - 0.08, py + 0.08, z + 1.4, z + 1.6)
      }
    }
    if (detail) {
      // green handrails in the south lane and on the main portico's steps
      const rail = (pts: V3[]) => { // points on the steps; the rail runs 0.95 m over them
        const up = pts.map((p): V3 => [p[0], p[1], p[2] + 0.95])
        for (let i = 0; i < up.length - 1; i++) limb(A.green, up[i], up[i + 1], 0.045, 0.045, 4)
        pts.forEach((p) => limb(A.green, [p[0], p[1], p[2] - 0.1], [p[0], p[1], p[2] + 0.95], 0.04, 0.04, 4))
      }
      const on = (xa: number, xb: number, za: number, zb: number, y: number, k: number): V3[] => Array.from({ length: k }, (_: unknown, i: number): V3 => [xa + ((xb - xa) * i) / (k - 1), y, za + ((zb - za) * i) / (k - 1)])
      rail(on(X0 + 0.15, X1 + 0.3, L0 + 0.15, L1, -5.3, 4)); rail(on(X2 + 0.15, X3 - 0.1, L1 + 0.15, L2, -5.3, 4))
      rail(on(-15.9, -12.4, QW + 0.15, FL, -0.75, 4))
    }
  })
  addTurned(M, stair, 0)
  return M
}

if (import.meta.main) {
  /** The chapel is floodlit from the terrace: walls and columns bright, the dome fading, the great stair dark. */
  const lit = (p: V3, n: V3) => {
    if (p[2] < Q - 0.7 || Math.hypot(p[0], p[1]) > 17) return 0
    const h = p[2] - Q, side = Math.hypot(n[0], n[1])
    return h < 13.7 ? (n[2] > 0.8 ? 0.15 : n[2] < -0.8 ? 0.55 : 0.85 * Math.max(0.5, side)) : h > 19.7 ? 0.7 : 0.28
  }
  const stone = finish('keuper-sandstone', 0xd2bd94), trim = finish('sandstone-dressed', 0xdac8a2), copper = finish('copper-roof', 0x9dc0b2)
  const green = finish('bronze-green', 0x4f8570), gold = finish('gilt', 0xe0b64a, 0.5), glass = { name: 'glass', color: 0x748c9c, roughness: 0.3 }
  for (const detail of [false, true]) {
    const m = buildChapel(detail)
    writeModel(`models/stuttgart-grabkapelle${detail ? '.detail' : ''}.glb`, 'stuttgart-grabkapelle', [
      { part: m.stone, material: { ...stone, floodlight: lit } }, { part: m.trim, material: { ...trim, floodlight: lit } },
      { part: m.copper, material: { ...copper, floodlight: lit } }, { part: m.green, material: green },
      { part: m.glass, material: glass }, { part: m.gold, material: { ...gold, floodlight: lit } },
    ])
  }
}
