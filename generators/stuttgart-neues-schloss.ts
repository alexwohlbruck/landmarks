/**
 * Neues Schloss, Stuttgart: the late baroque palace of the dukes and kings of
 * Wuerttemberg (Leopoldo Retti, Philippe de La Guepiere, 1746-1807; burnt out
 * in 1944, rebuilt 1958-64), three wings round the Ehrenhof.
 *
 *   bun generators/stuttgart-neues-schloss.ts
 *     -> models/stuttgart-neues-schloss.glb and .detail.glb
 *
 * It also exports its small facade kit (face, poly, makeKit, writeModel), which
 * stuttgart-jubilaeumssaeule.ts imports; the build itself runs only as main.
 *
 * Frame: anchor 9.181534, 48.778069 on the axis of the court; bearing 114.7.
 * The court opens to -y (the Schlossplatz, compass 294.7), +y is the garden
 * front, -x the garden wing (Eckensee), +x the city wing (Planie). The plan is
 * mirrored about x = 0 but for the two wings' outer pavilions.
 * C = 2.6 is the court's paving over y = 0, which the map stands 0.3 m under the
 * lowest terrain in the footprint; the lawn on the garden side lies 1.2 m lower.
 * Heights below are given over the court.
 *
 * Sources
 * - OSM (ODbL): way/246115202, plan, measured to about 0.3 m and made symmetrical.
 * - DOM1, DGM1, LoD2, DOP20: LGL-BW (2026), www.lgl-bw.de, Datenlizenz
 *   Deutschland - Namensnennung - Version 2.0, https://opengeodata.lgl-bw.de:
 *   cornice, knee and ridge heights, the attic storeys, the dome's tiers, the
 *   garden stair and the garden wing's steps; the orthophoto for dormers, round
 *   lucarnes, hips, copper strips and chimneys.
 * - Photos, all commons.wikimedia.org/wiki/File:...
 *   "Neues Schloss Stuttgart Ehrenhof.jpg", MSeses, CC BY-SA 3.0 (centre of the court)
 *   "Neue Schloss Stuttgart Ehrenhof.jpg", Gutentagdavidmeinname, CC BY-SA 3.0 (whole court)
 *   "Neues Schloss exterior 1.jpg", Runner1928, CC BY-SA 4.0 (centre, close)
 *   "Neues Schloss Stuttgart Rückseite 01.jpg", "... 02.jpg", "... 03.jpg", MSeses, CC BY-SA 4.0 (garden front, stair)
 *   "Neues Schloss Stuttgart Gartenflügel Eckensee.jpg", MSeses, CC BY-SA 4.0 (garden wing)
 *   "Neues Schloss Stuttgart 2023-06-14.jpg", Z thomas, CC BY-SA 4.0 (garden wing, north)
 *   "Neues Schloss Stuttgart from the Oberer Schlossgarten 2026.JPG", Mike is Michi, CC BY-SA 4.0
 *   "North facade of Neues Schloss - Stuttgart - Germany 2017.jpg", José Luiz, CC BY-SA 4.0 (end block)
 *   "Neues Schloss, Stuttgart - view from the north.JPG", Avi1111 dr. avishai teicher, CC BY-SA 4.0
 *   "Stuttgart Neues Schloss Ecke.jpg", Andreas Praefcke, CC BY 3.0 (end block)
 *   "Landappbw 516610 1818 Neues Schloss mit Riesenrad Stuttgart-Mitte.jpg", wkrauth, CC0 (both wings)
 *   "Landappbw 530568 1818 Neues Schloss mit Riesenrad Stuttgart-Mitte.jpg", Martin Hahn, CC0 (front risalit)
 *   "Landappbw 516631 1817 Blick vom temporären Riesenrad über den Charlottenplatz Stuttgart-Mitte.jpg",
 *   wkrauth, CC0 (roofs, the rounded court corner, city pavilion's roof)
 *
 * Measured: plan, storey heights (photos scaled on the lidar's cornice, 13.9 m, and
 * deck, 18.55 m), roof lines, dome (platform 23.75, top 27.65), bays. The flagpole's top, 37.2, is
 * scaled from two photos: the lidar catches the thin pole only up to 34.8.
 * The porch's back wall and ceiling are slate-coloured to stand for its deep shade (look only).
 * Estimated: depths of mouldings, the three outer bays of each Schlossplatz front
 * beyond the risalit (hidden by trees; pitch fitted to the attic's end in the DOM),
 * the statues' poses (their places, one to a pier, and the turn of standing figures
 * and trophies on the corps are from the photos; on the wings the turn is assumed), the front
 * steps and the balconies' projection. Invented: the walls of the city wing's outer pavilion
 * and its four plain bays, and the city wing's outer side, taken from the garden
 * wing; no open photo shows them.
 * Left out: flagpoles and lamps in the court, the fountain, the lion and stag on
 * their pedestals and the chain between them (separate monuments), the flag, a
 * small separate structure in the garden (way/961435097), windows' balconettes.
 * Capitals, dentils and rustication are simplified to blocks and bands.
 */
import { writeFileSync } from 'node:fs'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

export type XY = [number, number]

// ===== Geometry helpers (exported: stuttgart-jubilaeumssaeule builds with them too) =====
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
function triangulate(outer: XY[], holes: XY[][] = []): XY[][] {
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
  function lathe(part: Part, cx: number, cy: number, prof: [number, number][], n: number, opts: { bottom?: boolean; ph?: number; soft?: boolean } = {}) {
    const ph = opts.ph ?? Math.PI / n
    const ring = (r: number, z: number): V3[] => Array.from({ length: n }, (_, i) => [cx + r * Math.cos(ph + (2 * Math.PI * i) / n), cy + r * Math.sin(ph + (2 * Math.PI * i) / n), z])
    // soft: one normal to a point, the mean of the bands above and below it
    const slope = prof.map((_, k): XY => { let a = 0, b = 0; for (const i of [k - 1, k]) if (i >= 0 && i < prof.length - 1) { const dr = prof[i + 1][0] - prof[i][0], dz = prof[i + 1][1] - prof[i][1], l = Math.hypot(dr, dz); a += dz / l; b -= dr / l } const l = Math.hypot(a, b) || 1; return [a / l, b / l] })
    const nrm = (k: number, i: number): V3 => prof[k][0] < 1e-6 ? [0, 0, k ? 1 : -1] : [slope[k][0] * Math.cos(ph + (2 * Math.PI * (i % n)) / n), slope[k][0] * Math.sin(ph + (2 * Math.PI * (i % n)) / n), slope[k][1]]
    for (let k = 0; k < prof.length - 1; k++) {
      const [r0, z0] = prof[k], [r1, z1] = prof[k + 1]
      const A = ring(r0, z0), B = ring(r1, z1)
      if (opts.soft) {
        for (let i = 0; i < n; i++) {
          const j = (i + 1) % n
          if (r0 > 1e-6) part.tri(A[i], A[j], r1 > 1e-6 ? B[j] : B[i], undefined, undefined, undefined, [nrm(k, i), nrm(k, j), nrm(k + 1, r1 > 1e-6 ? j : i)])
          if (r1 > 1e-6) part.tri(A[i], B[j], B[i], undefined, undefined, undefined, [nrm(k, i), nrm(k + 1, j), nrm(k + 1, i)])
        }
        continue
      }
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
  function limb(part: Part, a: V3, b: V3, r0: number, r1: number, n = detail ? 6 : 4, soft = false) {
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
    if (soft) {
      const N = ring([0, 0, 0], 1)
      for (let i = 0; i < n; i++) { const j = (i + 1) % n; part.tri(A[i], A[j], B[j], undefined, undefined, undefined, [N[i], N[j], N[j]]); part.tri(A[i], B[j], B[i], undefined, undefined, undefined, [N[i], N[j], N[i]]) }
    }
    else for (let i = 0; i < n; i++) {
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

// ===== The palace ================================================================
const C = 2.6 // the court's paving (model z); the garden lies about 1.2 m lower
// heights over the court
const Z = {
  sill: 0.95, gf0: 1.7, gfS: 4.35, str0: 6.5, str1: 6.95, ff0: 7.45, ffS: 10.45,
  cor0: 13.15, cor1: 13.9, at0: 14.5, at1: 16.35, ac0: 17.0, ac1: 17.35, deck: 18.55, knee: 17.45, ridge: 22.4,
}
const W = 83.4, WC = 45, WO = 64, YF = -65.6, YB = -46.9, YC = 25.1, YG = 44.1, YR = 40.7
const RB = 3.3 // the rounded shoulders of the centre pavilion
const CR = 3.9 // the rounded court corners
const PV = 6.9 // half the centre pavilion, court and garden side
const FR = [53.3, 70.0] // the risalit in the middle of each front (attic storey over it)
const rad = (d: number) => (d * Math.PI) / 180

/** A polyline moved out to the right of travel by o, mitred, ends square. */
function offOpen(pts: XY[], o: number): XY[] {
  return pts.map((p, i) => {
    const e = (a: XY, b: XY): XY => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l] }
    const n0 = i > 0 ? e(pts[i - 1], p) : e(p, pts[i + 1]), n1 = i < pts.length - 1 ? e(p, pts[i + 1]) : n0
    const k = 1 + n0[0] * n1[0] + n0[1] * n1[1]
    return [p[0] + ((n0[0] + n1[0]) * o) / k, p[1] + ((n0[1] + n1[1]) * o) / k]
  })
}
/** Quarter-round wall: facets between the given angles about c. */
const arcPts = (c: XY, r: number, a: number[]): XY[] => a.map((d) => [c[0] + r * Math.cos(rad(d)), c[1] + r * Math.sin(rad(d))])

export function buildPalace(detail: boolean) {
  const K = makeKit(detail)
  const { fbox, box, lathe, lump, limb, pane } = K
  const stone = new Part(), trim = new Part(), render = new Part(), slate = new Part(), patina = new Part(), win = new Part()
  const parts = [stone, trim, render, slate, patina, win]
  const both = (f: (g: number) => void) => { f(-1); f(1) }

  // ----- small parts ---------------------------------------------------------------
  /** A moulding along an open polyline, d proud, with front, top, underside and ends. */
  const run = (part: Part, pts: XY[], d: number, z0: number, z1: number, top: Part = part, closed = false, back = 0, under = true, over = true) => {
    if (back) { // a coping: its ends stand clear of the wall's
      const e = (a: XY, b: XY): XY => { const l = Math.hypot(a[0] - b[0], a[1] - b[1]); return [a[0] + ((a[0] - b[0]) / l) * 0.06, a[1] + ((a[1] - b[1]) / l) * 0.06] }, m = pts.length - 1
      pts = pts.map((p, i): XY => (i === 0 ? e(p, pts[1]) : i === m ? e(p, pts[m - 1]) : p))
    }
    const B = closed ? offset(pts, d) : offOpen(pts, d), A = back ? (closed ? offset(pts, -back) : offOpen(pts, -back)) : pts
    const n = pts.length
    for (let i = 0; i < (closed ? n : n - 1); i++) {
      const j = (i + 1) % n, o: V3 = [pts[j][1] - pts[i][1], pts[i][0] - pts[j][0], 0]
      const L = under || detail ? B : pts // in Low the mouldings slope out from the wall and so need no underside
      poly(part, [[...L[i], z0], [...L[j], z0], [...B[j], z1], [...B[i], z1]] as V3[], o)
      if (back) poly(part, [[...A[i], z0], [...A[j], z0], [...A[j], z1], [...A[i], z1]] as V3[], [-o[0], -o[1], 0])
      if (over) poly(top, [[...A[i], z1], [...A[j], z1], [...B[j], z1], [...B[i], z1]] as V3[], [0, 0, 1])
      if (under) poly(part, [[...A[i], z0], [...A[j], z0], [...B[j], z0], [...B[i], z0]] as V3[], [0, 0, -1])
    }
    if (!closed) for (const [i, k] of [[0, 1], [n - 1, n - 2]]) poly(part, [[...A[i], z0], [...B[i], z0], [...B[i], z1], [...A[i], z1]] as V3[], [pts[i][0] - pts[k][0], pts[i][1] - pts[k][1], 0])
  }
  /** A window: segmental (rise > 0), round (rise = w/2) or square-headed; High adds a raised stone surround, sill, glazing cross and carved head. */
  const window = (F: Face, s: number, w: number, h0: number, hs: number, rise: number, o: { cross?: boolean; orn?: boolean; frame?: boolean; plate?: number; plateTop?: number; arch?: boolean } = {}) => {
    const n = rise <= 0 ? 0 : rise > 0.5 ? (detail ? 6 : 4) : detail ? 3 : 0
    const outline = (hw: number, hz: number, ri: number): XY[] => { // the head, right to left
      if (n === 0) return [[s + hw, hz + (detail ? 0 : ri * 0.7)], [s - hw, hz + (detail ? 0 : ri * 0.7)]]
      const R = (hw * hw) / 2 / ri + ri / 2, a0 = ri >= hw ? Math.PI / 2 : Math.asin(hw / R)
      return Array.from({ length: n + 1 }, (_: unknown, i: number) => { const a = a0 - (2 * a0 * i) / n; return [s + R * Math.sin(a), hz + ri - R + R * Math.cos(a)] as XY })
    }
    const framed = detail && o.frame === true, D = 0.12, dp = framed || o.plate !== undefined ? D + 0.06 : detail ? 0.06 : 0.12
    const glass: XY[] = [[s - w / 2, h0], [s + w / 2, h0], ...outline(w / 2, hs, rise)]
    poly(win, glass.map(([a, b]) => F.P(a, b, dp)), F.N)
    if (!detail) return
    if (o.plate !== undefined) { // the flat stone surround on a rendered wall, from h = plate up; `arch`: a blind round arch
      const hw = w / 2 + 0.24, zt = o.plateTop ?? hs + rise + 0.2, zp = hs + (o.arch ? 0.25 : 0)
      const q: XY[] = [[s - hw, o.plate], [s + hw, o.plate], ...(o.arch ? Array.from({ length: 6 }, (_: unknown, i: number): XY => [s + hw * Math.cos((Math.PI * i) / 5), zp + hw * Math.sin((Math.PI * i) / 5)]) : [[s + hw, zt], [s - hw, zt]] as XY[])]
      poly(stone, q.map(([a, b]) => F.P(a, b, D)), F.N)
    }
    if (o.frame === undefined || o.frame) { // the sill, its face sloping out from the wall
      const a = s - w / 2 - 0.2, b = s + w / 2 + 0.2
      poly(trim, [F.P(a, h0 - 0.22, 0), F.P(b, h0 - 0.22, 0), F.P(b, h0, 0.27), F.P(a, h0, 0.27)], F.N); poly(trim, [F.P(a, h0, 0), F.P(b, h0, 0), F.P(b, h0, 0.27), F.P(a, h0, 0.27)], [0, 0, 1])
    }
    if (framed) {
      const T = 0.19, e: XY[] = [[s - w / 2 - T, h0], [s + w / 2 + T, h0], ...outline(w / 2 + T, hs + (n ? 0 : T), rise > 0.5 ? rise + T : rise + 0.16)]
      poly(stone, e.map(([a, b]) => F.P(a, b, D)), F.N)
      for (let i = 1; i < e.length; i++) { const p = e[i], q = e[(i + 1) % e.length], ex = q[0] - p[0], ez = q[1] - p[1]; poly(stone, [F.P(p[0], p[1], 0), F.P(q[0], q[1], 0), F.P(q[0], q[1], D), F.P(p[0], p[1], D)], [ez * F.t[0], ez * F.t[1], -ex]) }
    }
    if (o.orn) { // the carved cartouche over the head, a four-sided boss
      const z = hs + rise + 0.36, L: XY[] = [[s - 0.6, z - 0.12], [s, z - 0.3], [s + 0.6, z - 0.12], [s, z + 0.36]]
      for (let i = 0; i < 4; i++) { const p = L[i], q = L[(i + 1) % 4]; poly(trim, [F.P(p[0], p[1], 0), F.P(q[0], q[1], 0), F.P(s, z, 0.36)], F.N) }
    }
    if (o.cross !== false) {
      const top = hs + rise * 0.9, tz = rise > 0 ? h0 + (hs - h0) * 0.72 : 0, q = (a: number, b: number, c: number, d: number, e: number) => poly(trim, [F.P(a, c, e), F.P(b, c, e), F.P(b, d, e), F.P(a, d, e)], F.N)
      q(s - 0.055, s + 0.055, h0, top, dp + 0.065)
      if (rise > 0 && w > 1.1) q(s - w / 2, s + w / 2, tz - 0.055, tz + 0.055, dp + 0.06)
    }
  }
  /** Carved relief: a raised many-sided boss, its peak `d` proud (High). */
  const boss = (F: Face, pts: XY[], d: number, d0 = 0) => {
    const c: XY = [pts.reduce((q: number, p: XY) => q + p[0], 0) / pts.length, pts.reduce((q: number, p: XY) => q + p[1], 0) / pts.length]
    pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; poly(trim, [F.P(p[0], p[1], d0), F.P(q[0], q[1], d0), F.P(c[0], c[1], d0 + d)], F.N) })
  }
  /** The two storeys of one bay. */
  const bay = (F: Face, s: number, w = 1.4, orn = true, frame = false) => {
    window(F, s, w, C + Z.gf0, C + Z.gfS, 0.36, { orn, frame: undefined })
    window(F, s, w, C + Z.ff0, C + Z.ffS, 0.4, { orn, frame: frame || undefined })
  }
  const attic = (F: Face, s: number, w = 1.45) => window(F, s, w, C + Z.at0, C + Z.at1, 0, { frame: false })
  /** Pilasters on a pier: one bold strip in Low, a pair with capitals in High. */
  const pier = (F: Face, s: number, w: number, at: boolean) => {
    const storeys: [number, number][] = [[Z.str1, Z.cor0]]
    if (at && detail) storeys.push([Z.cor1, Z.ac0])
    for (const [z0, z1] of storeys) {
      if (!detail) { poly(trim, [F.P(s - w * 0.42, C + z0, 0.06), F.P(s + w * 0.42, C + z0, 0.06), F.P(s + w * 0.42, C + z1, 0.06), F.P(s - w * 0.42, C + z1, 0.06)], F.N); continue }
      if (z0 !== Z.str1) { fbox(stone, F, s - w / 2 + 0.1, s + w / 2 - 0.1, C + z0, C + z1, 0, 0.14, 'ktb'); continue }
      both((g) => {
        if (w < 1.02 && g < 0) return // a narrow pier carries one
        const c = w < 1.02 ? s : s + g * (w / 2 - 0.24)
        fbox(trim, F, c - 0.24, c + 0.24, C + z0, C + z1, 0, 0.14, 'ktb')
      })
      fbox(trim, F, s - w / 2 - 0.07, s + w / 2 + 0.07, C + z1 - 0.5, C + z1, 0, 0.24, 'kt')
    }
  }
  /** Apricot render panels between the windows' stone strips. */
  const panel = (F: Face, s0: number, s1: number) => {
    if (s1 - s0 < 0.3) return
    for (const [z0, z1] of detail ? [[Z.sill, Z.str0], [Z.str1, Z.cor0 + 0.3]] : [[Z.sill, Z.cor0 + 0.3]])
      poly(render, [F.P(s0, C + z0, 0.06), F.P(s1, C + z0, 0.06), F.P(s1, C + z1, 0.06), F.P(s0, C + z1, 0.06)], F.N)
  }
  /** Rusticated corner strips: raised bands (High). s0..s1 along the face. */
  const quoin = (F: Face, s0: number, s1: number, at = false) => {
    if (!detail) return
    const z: [number, number, number][] = [[1.0, Z.str0, 2], [Z.str1, Z.cor0, 3]]
    if (at) z.push([Z.cor1, Z.ac0, 2])
    for (const [z0, z1, n] of z) for (let i = 0; i < n; i++) {
      const h = (z1 - z0) / n
      fbox(stone, F, s0, s1, C + z0 + i * h + 0.05, C + z0 + (i + 1) * h - 0.05, 0, 0.1, 'k')
    }
  }
  /** A mansard dormer: a stone-framed box in the steep slope under a curved copper lid. */
  const dormer = (F: Face, s: number) => {
    const w = 0.85, z0 = C + Z.cor1, z1 = C + 16.35, d1 = -0.22, back = (z: number) => -((z - C - Z.cor1) / (Z.knee - Z.cor1)) * 2.2 - 0.25
    const P = F.P, T: V3 = [F.t[0], F.t[1], 0]
    if (!detail) {
      const zt = z1 + 0.25
      poly(trim, [P(s - w, z0, d1), P(s + w, z0, d1), P(s + w, zt, d1), P(s - w, zt, d1)], F.N)
      both((g) => poly(slate, [P(s + g * w, z0, d1), P(s + g * w, zt, d1), P(s + g * w, zt, back(zt))], [g * T[0], g * T[1], 0]))
      poly(patina, [P(s - w, zt, d1), P(s + w, zt, d1), P(s + w, zt, back(zt)), P(s - w, zt, back(zt))], [0, 0, 1])
      return // its window is High only
    }
    const n = 3, hd = (i: number, r: number): XY => [s + r * w * Math.cos((Math.PI * i) / n), z1 + 0.5 * r * Math.sin((Math.PI * i) / n)]
    // the front is cut round its window: plate, glass and rolled lid edge lie in one plane, with nothing open behind them
    const lo = z0 + 0.7, hi = z1 - 0.05
    poly(trim, [P(s - w, z0, d1), P(s + w, z0, d1), P(s + 0.5, lo, d1), P(s - 0.5, lo, d1)], F.N)
    both((g) => poly(trim, [P(s + g * w, z0, d1), P(s + g * w, z1, d1), P(s + g * 0.5, hi, d1), P(s + g * 0.5, lo, d1)], F.N))
    poly(trim, [P(s - 0.5, hi, d1), P(s + 0.5, hi, d1), P(s + w, z1, d1), ...[0, 1, 2, 3].map((i: number) => { const q = hd(i, 0.84); return P(q[0], q[1], d1) }), P(s - w, z1, d1)], F.N)
    poly(win, [P(s - 0.5, lo, d1), P(s + 0.5, lo, d1), P(s + 0.5, hi, d1), P(s - 0.5, hi, d1)], F.N)
    poly(trim, [P(s - 0.05, lo, d1 + 0.06), P(s + 0.05, lo, d1 + 0.06), P(s + 0.05, hi, d1 + 0.06), P(s - 0.05, hi, d1 + 0.06)], F.N)
    both((g) => poly(slate, [P(s + g * w, z0, d1), P(s + g * w, z1, d1), P(s + g * w, z1, back(z1))], [g * T[0], g * T[1], 0]))
    for (let i = 0; i < n; i++) { // the lid and its rolled front edge
      const a = hd(i, 1), b = hd(i + 1, 1), a2 = hd(i, 0.84), b2 = hd(i + 1, 0.84), m = (Math.PI * (i + 0.5)) / n, up: V3 = [T[0] * Math.cos(m), T[1] * Math.cos(m), Math.sin(m)]
      poly(patina, [P(a[0], a[1], d1), P(b[0], b[1], d1), P(b[0], b[1], back(b[1])), P(a[0], a[1], back(a[1]))], up)
      poly(patina, [P(a[0], a[1], d1), P(b[0], b[1], d1), P(b2[0], b2[1], d1), P(a2[0], a2[1], d1)], F.N)
    }
  }
  /** A round-windowed copper lucarne on an upper slope; the slope rises inward (-d) from z0 at d0. */
  const lucarne = (F: Face, s: number, d0: number, z0: number, sl: number) => {
    if (!detail) return // under a metre: High only
    const w = 0.55, h = 1.05, P = F.P, T: V3 = [F.t[0], F.t[1], 0], b = (z: number) => d0 - (z - z0) / sl - 0.15
    const eye = (i: number): V3 => P(s + 0.3 * Math.sin((Math.PI * i) / 3), z0 + 0.42 + 0.3 * Math.cos((Math.PI * i) / 3), d0) // from the top round
    both((g) => {
      const e = [0, 1, 2, 3].map((i: number) => eye(g * i)), A = P(s, z0 + h, d0), B = P(s + g * w, z0 + h * 0.75, d0), D = P(s + g * w, z0 - 0.1, d0), E = P(s, z0 - 0.1, d0)
      poly(trim, [A, B, e[1], e[0]], F.N); poly(trim, [B, D, e[2], e[1]], F.N); poly(trim, [D, E, e[3], e[2]], F.N)
    })
    poly(win, [0, 1, 2, 3, 4, 5].map((i: number) => eye(-i)), F.N)
    both((g) => {
      poly(patina, [P(s + g * w, z0 - 0.1, d0), P(s + g * w, z0 + h * 0.75, d0), P(s + g * w, z0 + h * 0.75, b(z0 + h * 0.75))], [g * T[0], g * T[1], 0])
      poly(patina, [P(s, z0 + h, d0), P(s + g * w, z0 + h * 0.75, d0), P(s + g * w, z0 + h * 0.75, b(z0 + h * 0.75)), P(s, z0 + h, b(z0 + h))], [g * T[0], g * T[1], 1])
    })
  }

  // ----- sculpture: posed masses, sandstone gone pale ---------------------------------
  /**
   * `a` is the way it faces (radians), `m` = 1 or -1 mirrors it. Kinds: 0 a standing figure, one hand on the hip;
   * 1 seated on a rock; 2 two putti over a trophy; 3 a trophy: cuirass and helmet over shields; 4 a standing figure with a child
   * crouching at its side `m`; 5 a standing figure leaning on a club or shield; 6 reclining, its feet to the side `m`.
   */
  const figure = (x: number, y: number, z: number, a: number, kind: number, h = 2.3, m = 1) => {
    const k = h / 2.3
    const P = (u: number, v: number, w: number): V3 => [x + k * (u * Math.cos(a) - m * v * Math.sin(a)), y + k * (u * Math.sin(a) + m * v * Math.cos(a)), z + k * w] // u ahead, v to its side
    const lathe2 = (u: number, v: number, prof: [number, number][], n: number, bottom = false) => { const p = P(u, v, 0); lathe(trim, p[0], p[1], prof.map(([r, w]): [number, number] => [r * k, z + w * k]), n, { ph: a, bottom, soft: true }) }
    if (!detail) { // a slim spike for a figure, a low pyramid for the rest
      lathe2(0, 0, kind === 0 || kind === 4 || kind === 5 ? [[0.5, 0], [0, 2.7]] : [[0.72, 0], [0, 2.0]], 3)
      return
    }
    const l = (p: V3, q: V3, r0: number, r1: number, n = 3) => limb(trim, p, q, r0 * k, r1 * k, n, true)
    const head = (u: number, v: number, w: number, r = 0.17) => lathe2(u, v, [[0, w - r * 1.4], [r, w], [0, w + r * 1.4]], 4)
    if (kind === 0 || kind === 4 || kind === 5) {
      lathe2(0, 0, [[0.36, 0], [0.24, 0.45], [0.33, 1.05], [0.22, 1.32]], 5, true) // robe, narrow at the shins
      lathe2(0.02, 0.05, [[0.23, 1.28], [0.36, 1.66], [0, 1.92]], 5); head(0.05, 0.08, 2.08)
      l(P(0, -0.24, 1.66), P(0.02, -0.5, 1.3), 0.11, 0.09); l(P(0.02, -0.5, 1.3), P(0.24, -0.2, 1.12), 0.09, 0.07) // hand on the hip
      if (kind === 5) { l(P(0, 0.32, 1.66), P(0.16, 0.42, 1.02), 0.11, 0.08); l(P(0.16, 0.42, 0), P(0.16, 0.42, 1.05), 0.2, 0.1, 4) } // the other on a club
      else l(P(0, 0.32, 1.66), P(0.34, 0.14, 1.42), 0.11, 0.08) // the other laid on the breast
      if (kind === 4) { lathe2(0.05, 0.85, [[0.36, 0], [0.24, 0.55], [0.2, 0.85], [0, 1.0]], 5, true); head(0.1, 0.8, 1.08, 0.16); l(P(0.05, 0.95, 0.3), P(0.15, 1.45, 0.08), 0.2, 0.1, 4) }
    } else if (kind === 1) {
      lathe2(-0.12, 0, [[0.62, 0], [0.45, 0.72]], 5, true) // the rock
      lathe2(-0.05, 0, [[0.48, 0.55], [0.27, 1.0], [0.34, 1.35], [0, 1.65]], 5); head(0, 0, 1.76)
      l(P(0, 0, 0.8), P(0.6, 0, 0.68), 0.36, 0.3); both((g) => l(P(0.55, g * 0.22, 0.78), P(0.62, g * 0.26, 0), 0.18, 0.13))
      l(P(-0.05, 0.3, 1.38), P(0.3, 0.5, 0.95), 0.13, 0.09); l(P(-0.05, -0.3, 1.38), P(0.4, -0.35, 0.9), 0.13, 0.09)
    } else if (kind === 6) {
      l(P(0, -0.35, 0.75), P(0.05, 0.75, 0.3), 0.34, 0.24, 5); l(P(0.05, 0.75, 0.32), P(0.1, 1.5, 0.08), 0.22, 0.1, 4)
      lathe2(0, -0.45, [[0.42, 0], [0.32, 0.8], [0.3, 1.15], [0, 1.35]], 5, true); head(0.03, -0.42, 1.5)
    } else if (kind === 3) {
      lathe2(0, 0, [[0.62, 0], [0.5, 0.35]], 4, true)
      lathe2(0, 0, [[0.26, 0.35], [0.42, 1.05], [0.15, 1.3]], 4); lathe2(0.02, 0, [[0.21, 1.3], [0.19, 1.55], [0, 1.85]], 4) // cuirass, plumed helmet
      both((g) => l(P(0.2, g * 0.66, 0.1), P(0.02, g * 0.52, 0.95), 0.25, 0.16, 4)) // shields leaning on it
    } else {
      lathe2(0, 0, [[0.6, 0], [0.3, 0.6]], 5, true)
      both((g) => { lathe2(0.05, g * 0.34, [[0.27, 0.2], [0.25, 1.05], [0, 1.3]], 4); head(0.08, g * 0.34, 1.38, 0.15) })
      l(P(0.1, 0.36, 1.02), P(0.36, 0, 0.8), 0.1, 0.07); lathe2(-0.1, 0, [[0.2, 0.6], [0.24, 1.3], [0, 1.9]], 4) // the trophy between them
    }
  }

  // ===== The outline (counter-clockwise from the garden wing's front corner) ======================
  // Right half (x > 0) of the court, from the axis to the front corner, then mirrored.
  const bulge = arcPts([PV, 25.1 - 0.2], RB, [270, 295, 335, 360]) // facets: 25, 40 (its window), 25 deg
  bulge[0] = [PV, 21.45]; bulge[1] = [PV + 1.5, 21.95]; bulge[3] = [PV + RB, YC]
  const corner = arcPts([WC - CR, YC - CR], CR, [90, 79, 45, 11, 0]) // two window facets of 34 deg
  const courtR: XY[] = [...bulge, ...corner] // from (6.9, 21.45) to (45, 21.2)
  const mir = (r: XY[]): XY[] => r.map(([x, y]): XY => [-x, y]).reverse()
  const court: XY[] = [...mir(courtR), ...courtR]
  const cityPav: XY[] = [[WO, -22.05], ...arcPts([WO, -18.7], 3.35, [300, 330, 360]), [71.7, -18.7], [71.7, -1.7], ...arcPts([WO, -1.7], 3.35, [0, 30, 60, 90])]
  const gardPav: XY[] = [[-WO, -2.3], [-66.4, -5.1], [-66.4, -17.1], [-WO, -19.9]]
  const outline: XY[] = [
    [-W, YF], [-WC, YF], ...court, [WC, YF], [W, YF], [W, YB], [WO, YB], ...cityPav, [WO, YC], [W, YC], [W, YG], [53.9, YG], [53.9, YR], [31.5, YR], [31.5, YG],
    [PV, YG], [PV, 55], [-PV, 55], [-PV, YG], [-31.5, YG], [-31.5, YR], [-53.9, YR], [-53.9, YG], [-W, YG], [-W, YC], [-WO, YC], ...gardPav, [-WO, YB], [-W, YB],
  ]
  K.walls(stone, outline, 0, C + Z.cor1)
  run(trim, outline, 0.5, C + Z.cor1 - 0.4, C + Z.cor1, patina, true, 0, detail)
  run(trim, outline, 0.24, C + Z.str0, C + Z.str1, trim, true, 0, detail)
  if (detail) run(stone, outline, 0.16, C + 0.6, C + Z.sill - 0.05, stone, true, 0)

  // ===== Roofs ===========================================================================
  /**
   * A mansard over a rectangle: eave, flared foot, knee, ridge. `ax` is the ridge's direction,
   * `rc` its line, r0..r1 its ends; `k` the knee insets west, east, south, north (0 = an end buried in a neighbour).
   */
  const mansard = (x0: number, x1: number, y0: number, y1: number, ax: 'x' | 'y', rc: number, r0: number, r1: number, k: [number, number, number, number]) => {
    const lv = (f: number, z: number): V3[] => { const e = [k[0] * f, k[1] * f, k[2] * f, k[3] * f]; return [[x0 + e[0], y0 + e[2], z], [x1 - e[1], y0 + e[2], z], [x1 - e[1], y1 - e[3], z], [x0 + e[0], y1 - e[3], z]] }
    const L = detail ? [lv(-0.06, C + Z.cor1), lv(0.27, C + Z.cor1 + 0.5), lv(1, C + Z.knee)] : [lv(-0.06, C + Z.cor1), lv(1, C + Z.knee)]
    const ends: V3[] = ax === 'x' ? [[r0, rc, C + Z.ridge], [r1, rc, C + Z.ridge], [r1, rc, C + Z.ridge], [r0, rc, C + Z.ridge]] : [[rc, r0, C + Z.ridge], [rc, r0, C + Z.ridge], [rc, r1, C + Z.ridge], [rc, r1, C + Z.ridge]]
    L.push(ends)
    const out: V3[] = [[0, -1, 0.4], [1, 0, 0.4], [0, 1, 0.4], [-1, 0, 0.4]], bur = [k[2], k[1], k[3], k[0]]
    for (let i = 0; i < 4; i++) if (bur[i] > 0) for (let q = 0; q < L.length - 1; q++) poly(slate, [L[q][i], L[q][(i + 1) % 4], L[q + 1][(i + 1) % 4], L[q + 1][i]], out[i])
    // the buried ends are closed too, so nothing shows through from below
    for (let i = 0; i < 4; i++) if (!(bur[i] > 0)) for (let q = 0; q < L.length - 1; q++) poly(slate, [L[q][i], L[q][(i + 1) % 4], L[q + 1][(i + 1) % 4], L[q + 1][i]], [out[i][0], out[i][1], 0])
    if (detail) { // copper ridge and knee roll
      const m = lv(1, 0), kz = C + Z.knee
      const roll = (a: XY, b: XY) => { const F = face(a, b); fbox(patina, F, 0, F.L, kz - 0.08, kz + 0.1, -0.05, 0.14, 'k') }
      if (k[2] > 0) roll([m[0][0], m[0][1]], [m[1][0], m[1][1]])
      if (k[3] > 0) roll([m[2][0], m[2][1]], [m[3][0], m[3][1]])
      if (k[1] > 0) roll([m[1][0], m[1][1]], [m[2][0], m[2][1]])
      if (k[0] > 0) roll([m[3][0], m[3][1]], [m[0][0], m[0][1]])
    }
  }
  const RY = 34.6, RW = 54.5, RFr = -56.25, KI = 2.2
  mansard(-64, 64, YC + 0.3, YR, 'x', RY, -64, 64, [0, 0, KI, KI])
  both((g) => {
    const X = (a: number, b: number): [number, number] => (g > 0 ? [a, b] : [-b, -a]), kk = (i: number, o: number, s: number, n: number): [number, number, number, number] => (g > 0 ? [i, o, s, n] : [o, i, s, n])
    { const [a, b] = X(53.9, W), [r0, r1] = X(61.5, 74.4); mansard(a, b, YC, YG, 'x', RY, r0, r1, kk(KI, KI, KI, KI)) }
    { const [a, b] = X(WC, WO); mansard(a, b, -58, 32, 'y', g * RW, -58, 32, [KI, KI, 0, 0]) }
    { const [a, b] = X(WC, W), [r0, r1] = X(RW, 74.4); mansard(a, b, YF, YB, 'x', RFr, r0, r1, kk(KI, KI, KI, KI)) }
  })
  // The garden centre's shallower slope behind its balustrade
  {
    const z0 = C + 18.3, z1 = C + Z.ridge - 0.04, b: V3[] = [[-30, 34.6, z0], [30, 34.6, z0], [30, 41.0, z0], [-30, 41.0, z0]], r: V3[] = [[-25, 34.6, z1], [25, 34.6, z1]]
    poly(slate, [b[2], b[3], r[0], r[1]], [0, 1, 1]); poly(slate, [b[1], b[2], r[1]], [1, 0, 0.3]); poly(slate, [b[3], b[0], r[0]], [-1, 0, 0.3])
    both((g) => poly(slate, [[g * 30, 36.5, z0], [g * 30, 41, z0], [g * 30, 41, z0 - 1.2], [g * 30, 36.5, z0 - 1.2]], [g, 0, 0])) // closed under its eaves
    // the garden pavilion's hipped roof
    const e = C + 18.5, t = C + 21.0
    both((g) => poly(slate, [[g * 4.7, 34.6, e], [g * 4.7, 53.0, e], [0, 49.4, t], [0, 34.6, t]], [g, 0, 1]))
    poly(slate, [[4.7, 53, e], [-4.7, 53, e], [0, 49.4, t]], [0, 1, 1])
    // the city pavilion's, off the wing's ridge
    const x1 = 69.6, xr = 64.4, ze = C + 18.5, zt = C + Z.ridge - 0.02
    both((g) => poly(slate, [[55, -10.2 + g * 6.3, ze], [x1, -10.2 + g * 6.3, ze], [xr, -10.2, zt], [55, -10.2, zt]], [0, g, 1]))
    poly(slate, [[x1, -16.5, ze], [x1, -3.9, ze], [xr, -10.2, zt]], [1, 0, 1])
    // closed under its eaves down to the wing's slope
    both((g) => poly(slate, [[59, -10.2 + g * 6.3, ze], [62, -10.2 + g * 6.3, ze], [62, -10.2 + g * 6.3, ze - 1.4], [59, -10.2 + g * 6.3, ze - 1.4]], [0, g, 0]))
  }
  // The garden wing's pavilion: a mansard foot round its splayed plan and a pyramid over it
  {
    const e = gardPav, kn: XY[] = [[-61.0, -1.6], [-64.3, -5.9], [-64.3, -16.3], [-61.0, -20.6]], ft: XY[] = e.map((p, i): XY => [p[0] + (kn[i][0] - p[0]) * 0.27, p[1] + (kn[i][1] - p[1]) * 0.27])
    const ap: V3 = [-58.3, -11.1, C + 22.9], pk: V3 = [-54.5, -11.1, C + 22.9]
    for (let i = 0; i < 3; i++) {
      const o: V3 = [[-0.7, 0.7, 0.4], [-1, 0, 0.4], [-0.7, -0.7, 0.4]][i] as V3
      poly(slate, [[...e[i], C + Z.cor1], [...e[i + 1], C + Z.cor1], [...ft[i + 1], C + Z.cor1 + 0.5], [...ft[i], C + Z.cor1 + 0.5]] as V3[], o)
      poly(slate, [[...ft[i], C + Z.cor1 + 0.5], [...ft[i + 1], C + Z.cor1 + 0.5], [...kn[i + 1], C + 17.6], [...kn[i], C + 17.6]] as V3[], o)
      poly(slate, [[...kn[i], C + 17.6], [...kn[i + 1], C + 17.6], ap] as V3[], o)
    }
    poly(slate, [[...kn[0], C + 17.6], ap, pk] as V3[], [0, 1, 1]); poly(slate, [[...kn[3], C + 17.6], ap, pk] as V3[], [0, -1, 1])
    // its valleys: the edges running up into the wing's roof are closed down to it
    for (const [k, g] of [[0, 1], [3, -1]]) { const z = C + 17.6; poly(slate, [[...kn[k], z], pk, [pk[0], pk[1], pk[2] - 1.2], [...kn[k], z - 1.2]] as V3[], [1, g, 0]) }
    lathe(patina, -58.3, -11.1, detail ? [[0.22, C + 22.7], [0.12, C + 23.3], [0.24, C + 23.6], [0, C + 24.4]] : [[0.3, C + 22.6], [0, C + 24.4]], detail ? 6 : 4)
  }

  // ===== The attic storeys: wall, cornice, parapet with baluster panels, copper deck ==============
  /** `front` is the visible wall line; `rest` closes the ring behind (buried in the roof). */
  const atticBox = (front: XY[], rest: XY[], bal: Array<[Face, number]>) => {
    const ring = [...front, ...rest]
    const n = ring.length, hid = front.length // edges between the `rest` points lie under the roof
    for (let i = 0; i < n; i++) if (i < hid || i === n - 1) { const a = ring[i], b = ring[(i + 1) % n]; poly(stone, [[...a, C + Z.cor1], [...b, C + Z.cor1], [...b, C + Z.deck], [...a, C + Z.deck]] as V3[], [b[1] - a[1], a[0] - b[0], 0]) }
    const strip = detail || bal.length > 0, inner = strip ? offOpen(front, -1.0) : front
    if (strip && rest.length) for (const [i, q] of [[0, rest[rest.length - 1]], [front.length - 1, rest[0]]] as Array<[number, XY]>) { const f = front[i], l = Math.hypot(q[0] - f[0], q[1] - f[1]); inner[i] = [f[0] + (q[0] - f[0]) / l, f[1] + (q[1] - f[1]) / l] }
    if (strip) for (let i = 0; i < front.length - 1; i++) poly(patina, [[...front[i], C + Z.deck], [...front[i + 1], C + Z.deck], [...inner[i + 1], C + Z.deck], [...inner[i], C + Z.deck]] as V3[], [0, 0, 1])
    K.cap(slate, [...inner, ...rest], [], C + Z.deck)
    run(trim, front, 0.38, C + Z.ac0, C + Z.ac1)
    if (detail) run(trim, front, 0.12, C + Z.deck - 0.18, C + Z.deck + 0.12, trim, false, 0.35)
    for (const [F, s] of detail || front.length > 9 ? bal : []) { // baluster panels
      const z0 = C + Z.ac1 + 0.2, z1 = C + Z.deck - 0.24, w = 1.5
      if (detail) {
        poly(slate, [F.P(s - w / 2, z0, 0.05), F.P(s + w / 2, z0, 0.05), F.P(s + w / 2, z1, 0.05), F.P(s - w / 2, z1, 0.05)], F.N)
        for (let i = 0; i < 4; i++) fbox(trim, F, s - w / 2 + 0.19 + i * 0.374 - 0.1, s - w / 2 + 0.19 + i * 0.374 + 0.1, z0, z1, 0.05, 0.12, 'klrtb')
      } else poly(slate, [F.P(s - w / 2, z0 + 0.1, 0.06), F.P(s + w / 2, z0 + 0.1, 0.06), F.P(s + w / 2, z1, 0.06), F.P(s - w / 2, z1, 0.06)], F.N)
    }
  }
  const zd = C + Z.deck + (detail ? 0.1 : 0)

  // --- the court front
  const bays = Array.from({ length: 9 }, (_: unknown, i: number) => 11.42 + 3.49 * i) // window axes, from OSM's jogs
  const FC = face([-60, YC], [60, YC]) // s = x + 60
  const FL = (g: number, i: number) => { const p = g > 0 ? courtR : mir(courtR); return face(p[i], p[i + 1]) }
  const cornerFaces = [FL(1, 5), FL(1, 6), FL(-1, 2), FL(-1, 1)], bulgeFaces = [FL(1, 1), FL(-1, 7)]
  {
    const bal: Array<[Face, number]> = []
    both((g) => bays.forEach((b) => bal.push([FC, 60 + g * b])))
    for (const F of [...cornerFaces, ...bulgeFaces]) bal.push([F, F.L / 2])
    atticBox(court, [[49.2, WC + 0 - 23.8], [49.2, 29.4], [-49.2, 29.4], [-49.2, 21.2]], bal)
    both((g) => {
      bays.forEach((b, i) => { bay(FC, 60 + g * b, 1.4, true, true); attic(FC, 60 + g * b); if (i < 8) pier(FC, 60 + g * (b + 1.745), 1.35, true) })
      for (const e of [9.9 + 0.35, 40.7]) if (detail) pier(FC, 60 + g * e, 0.7, true)
      bays.forEach((b, i) => { if (i < 8) figure(g * (b + 1.745), YC + 0.62, zd, -Math.PI / 2, i % 2 ? (i % 4 === 1 ? 0 : 5) : 3, i % 2 ? 2.35 : 2.2, i % 3 ? g : -g) })
      for (let i = 0; i < 5; i++) lucarne(FC, 60 + g * (11.6 + i * 6.98), -4.0, C + 18.9, 0.68)
      figure(g * 40.6, YC + 0.5, zd, -Math.PI / 2, 5, 2.3, g); figure(g * 44.35, 24.45, zd, rad(-90 - g * 45), 3); figure(g * 10.2, YC + 0.5, zd, -Math.PI / 2, 5, 2.5, -g)
      figure(g * 7.9, 22.9, zd, rad(-90 + g * 25), 4, 2.6, g)
    })
    for (const F of cornerFaces) { bay(F, F.L / 2, 1.4, true, true); attic(F, F.L / 2); }
    for (const F of bulgeFaces) { bay(F, F.L / 2, 1.05); attic(F, F.L / 2, 1.05); both((g) => detail && fbox(stone, F, F.L / 2 + g * 0.95 - 0.16, F.L / 2 + g * 0.95 + 0.16, C + Z.str1, C + Z.cor0, 0, 0.14, 'ktb')) }
  }

  // --- the centre pavilion: portico, balcony, pediment
  {
    const F = face([-PV, 21.45], [PV, 21.45]), m = PV
    for (const x of [-4.15, 0, 4.15]) {
      window(F, m + x, 2.0, C + Z.sill, C + 4.3, 1.0, { frame: detail }) // the glazed doors
      window(F, m + x, 1.75, C + 7.3, C + 9.9, 0.875, { orn: true })
      attic(F, m + x, 1.5)
    }
    for (const x of [-2.08, 2.08]) pier(F, m + x, 1.4, true)
    both((g) => pier(F, m + g * 6.15, 1.15, true))
    // floor, steps, column pedestals
    box(stone, -PV, PV, 14.6, 21.45, 0, C + 0.45, 'n')
    box(stone, -PV + 1.6, PV - 1.6, 14.0, 14.6, 0, C + 0.3, 'n')
    for (const x of [-6.05, -2.03, 2.03, 6.05]) {
      box(stone, x - 0.85, x + 0.85, 14.65, 16.15, C + 0.2, C + 1.0, 'b')
      both((g) => { // Tuscan columns in pairs
        const cx = x + g * 0.42
        lathe(trim, cx, 15.4, detail ? [[0.41, C + 1.0], [0.35, C + 1.2], [0.29, C + 5.75], [0.37, C + 5.88]] : [[0.36, C + 1.0], [0.3, C + 6.05]], detail ? 8 : 4, { soft: true })
        if (detail) { box(trim, cx - 0.4, cx + 0.4, 15.0, 15.8, C + 5.88, C + 6.05, 't'); }
      })
      if (detail) figure(x, 15.3, C + 8.2, -Math.PI / 2, 2, 2.0)
      box(trim, x - 0.75, x + 0.75, 14.75, 15.85, C + 7.1, C + 8.2, 'b')
    }
    box(stone, -PV + 0.1, PV - 0.1, 14.8, 21.45, C + 6.05, C + 6.8, 'nb')
    // the porch, 6 m deep and always in shade: its back wall and ceiling take the slate's dark tone, so the columns stand free
    poly(slate, [F.P(0.1, C + 0.45, 0.06), F.P(F.L - 0.1, C + 0.45, 0.06), F.P(F.L - 0.1, C + 6.05, 0.06), F.P(0.1, C + 6.05, 0.06)], F.N)
    poly(slate, [[-PV + 0.1, 14.8, C + 6.05], [PV - 0.1, 14.8, C + 6.05], [PV - 0.1, 21.45, C + 6.05], [-PV + 0.1, 21.45, C + 6.05]], [0, 0, -1])
    box(trim, -PV - 0.35, PV + 0.35, 14.35, 21.45, C + 6.8, C + 7.1, 'n')
    // the balustrades between the pedestals and back to the wall
    const rail = (a: XY, b: XY) => {
      const B = face(a, b), z = C + 7.1
      if (!detail) { fbox(trim, B, 0, B.L, z, z + 0.95, -0.3, 0, 'b'); return }
      fbox(trim, B, 0, B.L, z, z + 0.2, -0.36, 0, 'b'); fbox(trim, B, 0, B.L, z + 0.8, z + 0.98, -0.4, 0.04)
      const n = Math.round(B.L / 0.42)
      for (let i = 0; i < n; i++) { const c = ((i + 0.5) * B.L) / n; fbox(trim, B, c - 0.1, c + 0.1, z + 0.2, z + 0.8, -0.28, -0.08, 'tb') }
    }
    for (const x of [-4.04, 0, 4.04]) rail([x - 1.27, 15.1], [x + 1.27, 15.1])
    rail([-PV + 0.15, 21.45], [-PV + 0.15, 15.85]); rail([PV - 0.15, 15.85], [PV - 0.15, 21.45])
    // the ramps' parapets with Hercules and Minerva seated at their ends
    both((g) => {
      const [a, b] = g > 0 ? [PV, 10.8] : [-10.8, -PV]
      box(stone, a, b, 15.0, 15.45, 0, C + 1.0); box(stone, g * 11.5 - 0.75, g * 11.5 + 0.75, 14.4, 15.9, 0, C + 1.25)
      figure(g * 11.5, 15.15, C + 1.25, -Math.PI / 2, 1, 2.6)
    })
    // the pediment, a gable running back to the dome
    const w = PV + 0.3, z0 = C + Z.ac1, zA = C + 20.9, y0 = 21.25, y1 = 26.5
    poly(stone, [[-w - 0.35, y0, z0], [w + 0.35, y0, z0], [0, y0, zA + 0.02]], [0, -1, 0])
    const G = face([-w, y0], [w, y0])
    both((g) => {
      // raking cornice: front, top and underside
      const a: V3 = [g * (w + 0.35), y0 - 0.4, z0], b: V3 = [0, y0 - 0.4, zA + 0.02], a1: V3 = [g * (w + 0.35), y0 - 0.4, z0 + 0.42], b1: V3 = [0, y0 - 0.4, zA + 0.48]
      const q = (p: V3, y: number): V3 => [p[0], y, p[2]]
      poly(trim, [a, b, b1, a1], [0, -1, 0]); poly(trim, [a1, b1, q(b1, y1), q(a1, y1)], [g * 0.4, 0, 1]); poly(trim, [a, b, q(b, y0), q(a, y0)], [-g * 0.4, 0, -1])
      poly(trim, [a, a1, q(a1, y1), q(a, y1)], [g, 0, 0])
    })
    box(trim, -w - 0.35, w + 0.35, y0 - 0.4, y0, z0 - 0.02, z0 + 0.22, 'n')
    // tympanum: the crowned arms and their trophies
    const at = (x: number) => w + x
    if (detail) {
      const G0 = (q: XY[]): XY[] => q.map(([a, b]): XY => [w + a, C + b])
      boss(G, G0([[-0.8, 18.9], [-0.55, 18.05], [0, 17.7], [0.55, 18.05], [0.8, 18.9], [0.55, 19.45], [-0.55, 19.45]]), 0.45)
      boss(G, G0([[-0.5, 19.5], [0.5, 19.5], [0.65, 20.0], [0, 20.3], [-0.65, 20.0]]), 0.35)
      both((g) => {
        const B = (q: XY[], d: number) => boss(G, G0(q.map(([a, b]): XY => [g * a, b])), d)
        B([[0.9, 17.75], [1.7, 17.75], [1.75, 18.6], [1.5, 19.65], [1.15, 19.75], [0.95, 19.0]], 0.4) // the supporters
        B([[1.75, 18.7], [2.9, 18.75], [2.6, 19.15], [1.85, 19.2]], 0.3)
        B([[1.9, 17.75], [3.1, 17.75], [3.3, 18.3], [2.5, 18.65], [1.95, 18.4]], 0.4)
        B([[3.3, 17.75], [4.4, 17.75], [4.1, 18.35], [3.55, 18.5]], 0.35)
        B([[4.5, 17.75], [5.7, 17.75], [4.7, 18.1]], 0.25)
      })
    } else { poly(trim, [[-0.9, y0 - 0.1, C + 17.8], [0.9, y0 - 0.1, C + 17.8], [0.9, y0 - 0.1, C + 19.6], [-0.9, y0 - 0.1, C + 19.6]], [0, -1, 0]); both((g) => poly(trim, [[g * 1.2, y0 - 0.1, C + 17.8], [g * 4.6, y0 - 0.1, C + 17.8], [g * 1.2, y0 - 0.1, C + 19.3]], [0, -1, 0])) }
    // the figures on it: Fame with her trumpet on the globe, seated groups down both slopes
    const zr = (x: number) => zA + 0.45 - (Math.abs(x) * (zA - z0)) / w
    const yS = y0 + 0.4
    if (detail) lump(trim, 0, yS, zr(0) + 0.4, 0.55, 0.5, 0.6, 6)
    figure(0, yS, zr(0) + (detail ? 0.8 : -0.1), -Math.PI / 2, 0, detail ? 2.5 : 3.4)
    if (detail) { limb(trim, [-0.25, yS - 0.4, zr(0) + 2.75], [-1.1, yS - 0.6, zr(0) + 1.7], 0.04, 0.16, 6); }
    both((g) => {
      figure(g * 1.75, yS, zr(1.75) - 0.25, -Math.PI / 2 + g * 0.5, 1, 2.3)
      if (detail) limb(trim, [g * 2.45, yS + 0.2, zr(2.45) - 0.1], [g * 2.75, yS + 0.2, zr(2.45) + 1.6], 0.14, 0.2, 5)
      figure(g * 3.7, yS, zr(3.7) - 0.2, -Math.PI / 2, 6, 1.9, g)
      if (detail) { lump(trim, g * 5.0, yS, zr(5) + 0.2, 0.7, 0.4, 0.45, 6); limb(trim, [g * 5.0, yS, zr(5) + 0.1], [g * 6.3, yS, zr(6.3) + 0.4], 0.24, 0.12, 5) }
    })
  }

  // --- the dome: a stretched octagon, convex, a railed cornice, a concave neck, a railed top
  {
    const cy = 30.0
    const oct = (hx: number, hy: number, z: number): V3[] => { const c = Math.min(hx, hy) * 0.56; return ([[-hx + c, -hy], [hx - c, -hy], [hx, -hy + c], [hx, hy - c], [hx - c, hy], [-hx + c, hy], [-hx, hy - c], [-hx, -hy + c]] as XY[]).map(([x, y]): V3 => [x, cy + y, z]) }
    const loft = (part: Part, R: V3[][]) => { for (let q = 0; q < R.length - 1; q++) for (let i = 0; i < 8; i++) { const j = (i + 1) % 8, m: V3 = [(R[q][i][0] + R[q][j][0]) / 2, (R[q][i][1] + R[q][j][1]) / 2 - cy, 0.1]; poly(part, [R[q][i], R[q][j], R[q + 1][j], R[q + 1][i]], R[q][i][2] === R[q + 1][i][2] ? [0, 0, R[q][i][0] ** 2 > R[q + 1][i][0] ** 2 ? 1 : -1] : m) } }
    const D = C
    loft(slate, detail ? [oct(8.6, 6.8, D + 18.4), oct(8.35, 6.6, D + 19.6), oct(7.8, 6.15, D + 20.9), oct(6.95, 5.5, D + 22.2), oct(5.7, 4.5, D + 23.4)] : [oct(8.6, 6.8, D + 18.4), oct(7.95, 6.25, D + 20.6), oct(5.7, 4.5, D + 23.4)])
    loft(trim, [oct(5.6, 4.4, D + 23.4), oct(6.0, 4.8, D + 23.4), oct(6.0, 4.8, D + 23.75)])
    poly(patina, oct(6.0, 4.8, D + 23.75), [0, 0, 1])
    loft(slate, detail ? [oct(4.1, 3.3, D + 23.75), oct(3.6, 2.8, D + 24.4), oct(3.35, 2.6, D + 25.3), oct(3.3, 2.55, D + 26.7)] : [oct(4.0, 3.2, D + 23.75), oct(3.4, 2.65, D + 25.0), oct(3.3, 2.55, D + 26.7)])
    loft(patina, [oct(3.2, 2.45, D + 26.7), oct(3.55, 2.8, D + 26.7), oct(3.55, 2.8, D + 26.95), oct(1.75, 1.45, D + 27.5), oct(1.75, 1.45, D + 27.65)])
    poly(patina, oct(1.75, 1.45, D + 27.65), [0, 0, 1])
    const railing = (R: V3[], h: number) => {
      for (let i = 0; i < 8; i++) {
        const F = face([R[i][0], R[i][1]], [R[(i + 1) % 8][0], R[(i + 1) % 8][1]]), z = R[i][2]
        fbox(slate, F, 0, F.L, z + h - 0.1, z + h, -0.1, 0)
        if (!detail) continue
        fbox(slate, F, 0, F.L, z + 0.12, z + 0.2, -0.08, -0.02)
        const n = Math.max(1, Math.round(F.L / 1.2))
        for (let k = 0; k < n; k++) { const s = (k * F.L) / n + 0.05; fbox(slate, F, s - 0.06, s + 0.06, z, z + h, -0.1, 0, 'tb') }
      }
    }
    if (detail) { railing(oct(5.85, 4.65, D + 23.75), 1.05); railing(oct(1.7, 1.4, D + 27.65), 1.0) }
    K.cyl(slate, 0, cy, detail ? 0.09 : 0.14, detail ? 0.06 : 0.1, D + 27.6, D + 37.2, detail ? 6 : 3)
  }

  // ===== The wings' court sides (mirrored) ============================================
  const wingBays = [-0.4, 3.0, 6.35, 9.75, 13.1, 16.55, 20.0].map((v) => v - 0.3)
  const southBays = [-20.95, -24.3, -27.7, -31.05, -34.4, -37.85, -41.3, -45.3]
  const endBays = [-48.85, -52.4, -55.95, -59.5]
  both((g) => {
    // s runs along the wall, facing the court; Y(y) turns a y into s
    const F = g > 0 ? face([WC, 21.2], [WC, YF]) : face([-WC, YF], [-WC, 21.2]), Y = (y: number) => (g > 0 ? 21.2 - y : y - YF)
    const all = [...wingBays, ...southBays, ...endBays, -63.05]
    for (const y of all) bay(F, Y(y), 1.4, true)
    for (const y of [...wingBays, ...southBays]) dormer(F, Y(y))
    const mid = [-5.6, -10.6, -15.6]
    for (const y of mid) { window(F, Y(y), 1.9, C + Z.sill, C + 4.2, 0.95, { orn: true }); window(F, Y(y), 1.7, C + Z.ff0, C + 9.9, 0.85, { orn: true }) }
    // piers
    const srt = [...wingBays].sort((a, b) => b - a)
    for (let i = 0; i < srt.length - 1; i++) pier(F, Y((srt[i] + srt[i + 1]) / 2), 1.35, false)
    const so = [...southBays, ...endBays, -63.05]
    for (let i = 0; i < so.length - 1; i++) pier(F, Y((so[i] + so[i + 1]) / 2), 1.35, i >= 8 && i < 11)
    for (const y of [-2.55, -8.1, -13.1, -18.65]) pier(F, Y(y), 1.5, true)
    // the two attic pavilions with their statues
    const A = (y0: number, y1: number, ws: number[], ps: number[]) => {
      const front: XY[] = g > 0 ? [[WC, y1], [WC, y0]] : [[-WC, y0], [-WC, y1]], rest: XY[] = g > 0 ? [[49.2, y0], [49.2, y1]] : [[-49.2, y1], [-49.2, y0]]
      atticBox(front, rest, ws.map((y): [Face, number] => [F, Y(y)]))
      for (const y of ws) attic(F, Y(y))
      ps.forEach((y, i) => figure(g * (WC + 0.55), y, zd, g > 0 ? Math.PI : 0, i % 2 ? 3 : i % 4 ? 5 : 0, 2.35, g))
    }
    A(-19.5, -1.7, mid, [-2.6, -8.1, -13.1, -18.6])
    A(-61.75, -46.65, endBays, [-47.3, -50.6, -54.2, -57.7, -61.1])
    for (const y of [17.6, 10.6, 3.6, -20.4, -27.2, -34, -40.8]) lucarne(F, Y(y), -2.6, C + 17.7, 0.68)
  })

  // ===== The fronts to the square ======================================================
  both((g) => {
    const F = g > 0 ? face([WC, YF], [W, YF]) : face([-W, YF], [-WC, YF]), X = (x: number) => (g > 0 ? x - WC : W - x)
    const side = [47.6, 51.05, 72.6, 76.7, 80.8], mid = [57.0, 61.65, 66.3]
    for (const x of side) { bay(F, X(x), 1.5, true, true); dormer(F, X(x)) }
    for (const x of mid) {
      window(F, X(x), 2.0, C + 1.0, C + 4.1, 1.0, { frame: undefined })
      window(F, X(x), 2.0, C + Z.str1 + 0.1, C + 9.9, 1.0, { orn: true, frame: true })
      attic(F, X(x))
    }
    for (const x of [45.75, 49.33, 52.85, 70.5, 74.65, 78.75, 82.65]) pier(F, X(x), x < 46 || x > 82 || x === 52.85 || x === 70.5 ? 0.9 : 1.3, false)
    for (const x of [54.5, 59.33, 63.97, 68.8]) pier(F, X(x), 1.6, true)
    // the balcony on paired Tuscan columns before the three arched doors, further out in the middle
    const zb = C + 6.05
    for (const x of [54.95, 59.33, 63.97, 68.35]) {
      const y = YF - (x > 58 && x < 65 ? 1.35 : 0.85)
      if (detail) both((e) => lathe(stone, g * (x + e * 0.46), y, [[0.36, C + 0.95], [0.28, C + 5.8], [0.37, C + 6.05]], 6))
      else box(trim, g * x - 0.75, g * x + 0.75, y - 0.3, y + 0.3, C + 0.9, zb, 'tbn')
      if (detail) box(stone, g * x - 0.95, g * x + 0.95, y - 0.45, YF, 0, C + 0.95, 'bn')
    }
    if (!detail) box(stone, g * 61.65 - 7.8, g * 61.65 + 7.8, YF - 1.7, YF, 0, C + 0.9, 'bn')
    const slab = (x0: number, x1: number, d: number) => { const [a, b] = g > 0 ? [x0, x1] : [-x1, -x0]; box(trim, a, b, YF - d, YF, zb, C + Z.str1 + 0.05, 'n') }
    slab(53.6, 58.1, 1.3); slab(58.1, 65.2, 1.85); slab(65.2, 69.7, 1.3)
    if (detail) { // iron railings, and the steps to the doors
      const rl = (a: XY, b: XY, posts: boolean) => { const R = face(a, b), n = Math.max(1, Math.round(R.L / 1.1)); fbox(slate, R, 0, R.L, C + 7.92, C + 8.0, -0.08, 0, 'k'); if (posts) for (let i = 0; i < n; i++) fbox(slate, R, (i * R.L) / n + 0.02, (i * R.L) / n + 0.11, C + 7.0, C + 7.92, -0.07, 0, 'tb') }
      const L: XY[] = [[53.75, YF], [53.75, YF - 1.25], [58.15, YF - 1.25], [58.15, YF - 1.8], [65.15, YF - 1.8], [65.15, YF - 1.25], [69.55, YF - 1.25], [69.55, YF]].map(([x, y]): XY => [g * x, y])
      const Q = g > 0 ? L : [...L].reverse()
      for (let i = 0; i < Q.length - 1; i++) rl(Q[i], Q[i + 1], i > 0)
      for (let i = 0; i < 4; i++) { const o = 1.7 + i * 0.4; box(stone, g * 61.65 - 6.9 - i * 0.4, g * 61.65 + 6.9 + i * 0.4, YF - o, YF, 0, C + 0.88 - i * 0.16, 'bn') }
    } else box(stone, g * 61.65 - 8.2, g * 61.65 + 8.2, YF - 2.9, YF - 1.7, 0, C + 0.4, 'bn')
    const pts: XY[] = [[g * FR[0], YF], [g * FR[1], YF]], rest: XY[] = [[g * FR[1], YF + 4], [g * FR[0], YF + 4]]
    atticBox(g > 0 ? pts : [pts[1], pts[0]], g > 0 ? rest : [rest[1], rest[0]], mid.map((x): [Face, number] => [F, X(x)]))
    ;[54.3, 59.33, 63.97, 69.0].forEach((x, i) => figure(g * x, YF + 0.62, zd, -Math.PI / 2, i === 0 || i === 3 ? 3 : i === 1 ? 0 : 5, 2.35, g))
    for (const x of [49.7, 57, 66.2, 75]) lucarne(F, X(x), -2.6, C + 17.7, 0.7)
  })

  // ===== The ends of the end blocks, their rears, the garden fronts of the corps ========
  /** One | three | one, quoins and render strips round the outer windows, dormers over the middle three. */
  const endFace = (F: Face, F2 = F.L / 2) => {
    for (const s of [-6.7, 6.7]) { bay(F, F2 + s, 1.5); if (detail) for (const e of [-1, 1]) panel(F, F2 + s + e * 1.1 - 0.2, F2 + s + e * 1.1 + 0.2); else panel(F, F2 + s - 1.5, F2 + s + 1.5); quoin(F, s < 0 ? 0.05 : F.L - 1.42, s < 0 ? 1.42 : F.L - 0.05) }
    for (const s of [-2.55, 0, 2.55]) { for (const [a, b] of [[Z.gf0, 3.95], [Z.ff0, 10.0]]) window(F, F2 + s, 1.4, C + a, C + b, 0.7, { orn: true }); dormer(F, F2 + s) }
    if (detail) for (const s of [-6.7, -2.55, 0, 2.55, 6.7]) window(F, F2 + s, 1.0, C - 0.55, C - 0.1, 0, { frame: false, cross: false })
    lucarne(F, F2, -2.6, C + 17.7, 0.72)
  }
  endFace(face([-W, YB], [-W, YF])); endFace(face([-W, YG], [-W, YC])); endFace(face([W, YF], [W, YB])); endFace(face([W, YC], [W, YG]))
  /** A plain rendered front with a row of bays. */
  const row = (F: Face, ss: number[], w: number, dorm: boolean, q = 1.6, o: { orn?: boolean; at?: boolean; arch?: boolean; full?: boolean } = {}) => {
    panel(F, q, F.L - q)
    if (o.at) poly(render, [F.P(q, C + Z.cor1, 0.06), F.P(F.L - q, C + Z.cor1, 0.06), F.P(F.L - q, C + Z.ac0, 0.06), F.P(q, C + Z.ac0, 0.06)], F.N)
    for (const s of ss) {
      window(F, s, w, C + Z.gf0, C + (o.arch ? 4.0 : Z.gfS), o.arch ? 0 : 0.36, { orn: o.orn ?? false, plate: C + Z.sill, plateTop: o.full ? C + Z.str0 : undefined, arch: o.arch })
      window(F, s, w, C + Z.ff0, C + (o.arch ? 10.0 : Z.ffS), o.arch ? 0 : 0.4, { orn: o.orn ?? false, plate: C + Z.str1, plateTop: o.full ? C + Z.cor0 + 0.3 : undefined, arch: o.arch })
      if (dorm) dormer(F, s)
      if (o.at) window(F, s, 1.45, C + Z.at0, C + Z.at1, 0, { frame: false, plate: C + Z.cor1 })
      if (detail) window(F, s, 0.9, C - 0.55, C - 0.1, 0, { frame: false, cross: false })
    }
  }
  both((g) => {
    // rears of the front blocks and the court-side return of the corps
    const R1 = g > 0 ? face([W, YB], [WO, YB]) : face([-WO, YB], [-W, YB]), R2 = g > 0 ? face([WO, YC], [W, YC]) : face([-W, YC], [-WO, YC])
    const five = [2.9, 6.3, 9.7, 13.1, 16.5]
    row(R1, five, 1.35, true); quoin(R1, g > 0 ? 0.05 : R1.L - 1.55, g > 0 ? 1.55 : R1.L - 0.05)
    row(R2, five, 1.35, true); quoin(R2, g > 0 ? R2.L - 1.55 : 0.05, g > 0 ? R2.L - 0.05 : 1.55)
    // garden side: end blocks, recesses, centre
    const E = g > 0 ? face([W, YG], [53.9, YG]) : face([-53.9, YG], [-W, YG]), ex = (x: number) => (g > 0 ? W - x : x - 53.9)
    row(E, [80, 75.4, 70.8, 66.3, 61.7, 57.2].map(ex).sort((a: number, b: number) => a - b), 1.35, true, 1.7, { arch: true })
    quoin(E, 0.05, 1.6); quoin(E, E.L - 1.6, E.L - 0.05)
    for (const x of [75, 68.6, 62]) lucarne(E, ex(x), -2.6, C + 17.7, 0.66)
    const Q = g > 0 ? face([53.9, YR], [31.5, YR]) : face([-31.5, YR], [-53.9, YR])
    row(Q, Array.from({ length: 7 }, (_: unknown, i: number) => 1.6 + 3.2 * i), 1.35, true, 0.3)
    for (const s of [3.2, 8, 12.8, 17.6]) lucarne(Q, s + 0.8, -2.45, C + 17.8, 1.27)
    const M = g > 0 ? face([31.5, YG], [PV, YG]) : face([-PV, YG], [-31.5, YG]), mx = (x: number) => (g > 0 ? 31.5 - x : x - PV)
    const seven = Array.from({ length: 7 }, (_: unknown, i: number) => mx(8.7 + 3.42 * i)).sort((a: number, b: number) => a - b)
    row(M, seven, 1.35, false, 0.4, { at: true }); quoin(M, g > 0 ? 0.05 : M.L - 1.5, g > 0 ? 1.5 : M.L - 0.05, true)
    const P1: XY[] = g > 0 ? [[31.5, 40.0], [31.5, YG], [PV, YG]] : [[-PV, YG], [-31.5, YG], [-31.5, 40.0]]
    atticBox(P1, g > 0 ? [[PV, 40.0]] : [[-PV, 40.0]], seven.map((s): [Face, number] => [M, s]))
    for (const x of [12, 19, 26]) lucarne(M, mx(x), -4.0, C + 18.9, 0.64)
    const Sd = g > 0 ? face([31.5, YR], [31.5, YG]) : face([-31.5, YG], [-31.5, YR])
    attic(Sd, 1.7, 1.3); bay(Sd, 1.7, 1.3, false)
  })

  // --- the garden pavilion
  {
    atticBox([[PV, 39.6], [PV, 55], [-PV, 55], [-PV, 39.6]], [], [])
    const F = face([PV, 55], [-PV, 55]), m = PV // s = PV - x
    for (const x of [-4, 0, 4]) attic(F, m + x, 1.55)
    for (const x of [-4, 4]) window(F, m + x, 1.6, C + Z.ff0, C + 10.4, 0.4)
    const seg = (a: number, b: number, z0: number, z1: number) => poly(render, [F.P(a, C + z0, 0.06), F.P(b, C + z0, 0.06), F.P(b, C + z1, 0.06), F.P(a, C + z1, 0.06)], F.N)
    both((g) => {
      const o = (a: number, b: number, z0: number, z1: number) => (g > 0 ? seg(m + a, m + b, z0, z1) : seg(m - b, m - a, z0, z1))
      o(2.05, 5.6, 1.0, Z.str0); o(1.95, 2.8, Z.str1, Z.cor0); o(5.2, 5.6, Z.str1, Z.cor0)
      o(1.15, 2.85, Z.cor1, Z.ac0); o(5.15, 5.6, Z.cor1, Z.ac0)
      quoin(F, g > 0 ? F.L - 1.25 : 0.05, g > 0 ? F.L - 0.05 : 1.25, true)
      const S = g > 0 ? face([PV, YG], [PV, 55]) : face([-PV, 55], [-PV, YG]), sy = (y: number) => (g > 0 ? y - YG : 55 - y)
      for (const y of [46.1, 52.6]) { bay(S, sy(y), 1.35, false); attic(S, sy(y)) }
      attic(S, sy(49.35))
      for (const y of [47.7, 50.95]) panel(S, sy(y) - 0.55, sy(y) + 0.55)
      quoin(S, g > 0 ? S.L - 1.2 : 0.05, g > 0 ? S.L - 0.05 : 1.2, true)
      for (const y of [46.1, 49.35, 52.6]) if (detail) { const z0 = C + Z.ac1 + 0.2, z1 = C + Z.deck - 0.24; poly(slate, [S.P(sy(y) - 0.75, z0, 0.05), S.P(sy(y) + 0.75, z0, 0.05), S.P(sy(y) + 0.75, z1, 0.05), S.P(sy(y) - 0.75, z1, 0.05)], S.N); for (let i = 0; i < 5; i++) fbox(trim, S, sy(y) - 0.6 + i * 0.3 - 0.075, sy(y) - 0.6 + i * 0.3 + 0.075, z0, z1, 0.05, 0.12, 'klrtb') }
    })
    if (detail) for (const x of [-4, 0, 4]) { const z0 = C + Z.ac1 + 0.2, z1 = C + Z.deck - 0.24; poly(slate, [F.P(m + x - 0.95, z0, 0.05), F.P(m + x + 0.95, z0, 0.05), F.P(m + x + 0.95, z1, 0.05), F.P(m + x - 0.95, z1, 0.05)], F.N); if (detail) for (let i = 0; i < 6; i++) fbox(trim, F, m + x - 0.8 + i * 0.32 - 0.08, m + x - 0.8 + i * 0.32 + 0.08, z0, z1, 0.05, 0.12, 'klrtb') }
    poly(render, [F.P(m - 1.95, C + 9.75, 0.06), F.P(m + 1.95, C + 9.75, 0.06), F.P(m + 1.95, C + Z.cor0, 0.06), F.P(m - 1.95, C + Z.cor0, 0.06)], F.N)
    // the portal: pilasters, an arched door, a segmental hood; the state arms over it
    const zL = 3.45
    both((g) => fbox(trim, F, m + g * 1.55 - 0.38, m + g * 1.55 + 0.38, C + zL, C + 8.6, 0, 0.42, 'kb'))
    window(F, m, 1.65, C + zL, C + 6.5, 0.825, { frame: false })
    const hd: XY[] = [[-2.2, 8.6], [2.2, 8.6], [2.2, 8.85], [1.2, 9.4], [0, 9.6], [-1.2, 9.4], [-2.2, 8.85]]
    K.fpoly(trim, F, hd.map(([a, b]): XY => [m + a, C + b]), 0.6)
    hd.forEach((p, i) => { const q = hd[(i + 1) % hd.length], ex = q[0] - p[0], ez = q[1] - p[1]; poly(trim, [F.P(m + p[0], C + p[1], 0), F.P(m + q[0], C + q[1], 0), F.P(m + q[0], C + q[1], 0.6), F.P(m + p[0], C + p[1], 0.6)], [ez * F.t[0], ez * F.t[1], -ex]) })
    const arms = (pts: XY[], d: number) => { K.fpoly(slate, F, pts.map(([a, b]): XY => [m + a, C + b]), d); pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length], ex = q[0] - p[0], ez = q[1] - p[1]; poly(slate, [F.P(m + p[0], C + p[1], 0), F.P(m + q[0], C + q[1], 0), F.P(m + q[0], C + q[1], d), F.P(m + p[0], C + p[1], d)], [ez * F.t[0], ez * F.t[1], -ex]) }) }
    arms([[0, 10.0], [0.6, 10.5], [0.62, 11.9], [0.6, 12.4], [-0.6, 12.4], [-0.62, 11.9], [-0.6, 10.5]], 0.28)
    if (detail) both((g) => { // stag and griffin
      const M2 = (p: XY[]): XY[] => (g > 0 ? p : p.map(([a, b]): XY => [-a, b]).reverse())
      arms(M2([[0.75, 10.15], [1.0, 10.15], [1.15, 10.7], [1.55, 10.15], [1.85, 10.15], [1.7, 11.0], [1.25, 11.35], [1.3, 11.8], [0.95, 12.0], [0.72, 11.2]]), 0.2)
      arms(M2([[1.35, 11.55], [1.95, 11.6], [1.9, 11.95], [1.35, 12.0]]), 0.14)
    })

    // the double stair on its segmental arch, the terraces beside it (DOM1: landing +3.5, terraces +0.9)
    const T = 0.9
    both((g) => { const [a, b] = g > 0 ? [PV, 10.4] : [-10.4, -PV]; box(stone, a, b, YG, 60.4, 0, C + T, 's') })
    // the bridge wall: an outline with the arch cut out, as two mirrored halves
    const y0 = 55, y1 = 58.0, arch = (n: number): XY[] => Array.from({ length: n + 1 }, (_: unknown, i: number) => { const a = (i / n) * Math.PI / 2; return [3.6 * Math.sin(a), 0.1 + 2.5 * Math.cos(a)] as XY })
    const na = detail ? 5 : 2, ar = arch(na)
    const FB = face([PV, y1], [-PV, y1]) // the front; s = PV - x
    both((g) => {
      const side = (x: number) => PV - g * x
      const top: XY[] = [[0, zL], [2.5, zL], [PV, T]]
      const shape: XY[] = [...ar.map(([x, z]): XY => [side(x), C + z]), [side(PV), 0], [side(PV), C + T], [side(2.5), C + zL], [side(0), C + zL]]
      shape.splice(ar.length, 0, [side(3.6), 0])
      K.fpoly(stone, FB, shape, 0)
      for (let i = 0; i < na; i++) { // the soffit
        const [a, b] = [ar[i], ar[i + 1]]
        poly(stone, [[g * a[0], y0, C + a[1]], [g * b[0], y0, C + b[1]], [g * b[0], y1, C + b[1]], [g * a[0], y1, C + a[1]]], [-g, 0, -0.2])
      }
      poly(stone, [[g * 3.6, y0, 0], [g * 3.6, y1, 0], [g * 3.6, y1, C + ar[na][1]], [g * 3.6, y0, C + ar[na][1]]], [-g, 0, 0])
      // landing half and the flight down to the terrace
      poly(stone, [[0, y0, C + zL], [g * 2.5, y0, C + zL], [g * 2.5, y1, C + zL], [0, y1, C + zL]], [0, 0, 1])
      const n = detail ? 10 : 2
      for (let i = 0; i < n; i++) {
        const xa = 2.5 + ((PV - 2.5) * i) / n, xb = 2.5 + ((PV - 2.5) * (i + 1)) / n, za = C + zL - ((zL - T) * i) / n, zb = C + zL - ((zL - T) * (i + 1)) / n
        poly(stone, [[g * xa, y0, zb], [g * xb, y0, zb], [g * xb, y1 - 0.3, zb], [g * xa, y1 - 0.3, zb]], [0, 0, 1])
        poly(stone, [[g * xa, y0, za], [g * xa, y0, zb], [g * xa, y1 - 0.3, zb], [g * xa, y1 - 0.3, za]], [g, 0, 0])
      }
      // the string over the arch, the parapet's coping (closes the step ends)
      const cp = (o: number): V3[] => [[g * 2.5, y1 - o, C + zL], [g * PV, y1 - o, C + T]]
      poly(stone, [cp(0)[0], cp(0)[1], cp(0.3)[1], cp(0.3)[0]], [g * 0.5, 0, 1])
      for (let i = 0; i < n; i++) { const xa = 2.5 + ((PV - 2.5) * i) / n, xb = 2.5 + ((PV - 2.5) * (i + 1)) / n, za = C + zL - ((zL - T) * i) / n, zb = C + zL - ((zL - T) * (i + 1)) / n; poly(stone, [[g * xa, y1 - 0.3, za], [g * xb, y1 - 0.3, zb], [g * xa, y1 - 0.3, zb]], [0, -1, 0]) }
      // the lower flight, from the terrace in towards the arch
      const m2 = detail ? 6 : 2, zG = -1.05
      for (let i = 0; i < m2; i++) {
        const xa = PV - (3.0 * i) / m2, zz = C + T - ((T - zG) * (i + 1)) / m2
        const [p, q] = g > 0 ? [xa - 3.0 / m2, xa] : [-xa, -xa + 3.0 / m2]
        box(stone, p, q, 58.0, 60.4, 0, zz, g > 0 ? 'bse' : 'bsw')
      }
      // the terrace wall's face above the flight
      if (detail) { // the iron railings: posts and a rail up the flights and round the landing
        const post = (x: number, y: number, z: number) => box(slate, x - 0.035, x + 0.035, y - 0.035, y + 0.035, z, z + 0.95, 'tb')
        for (const [x, z] of [[0, zL], [2.5, zL], [3.95, zL - 0.86], [5.4, zL - 1.72], [6.8, T + 0.05]] as XY[]) if (x > 0 || g > 0) post(g * x, y1 - 0.15, C + z)
        limb(slate, [0, y1 - 0.15, C + zL + 0.95], [g * 2.5, y1 - 0.15, C + zL + 0.95], 0.05, 0.05, 4); limb(slate, [g * 2.5, y1 - 0.15, C + zL + 0.95], [g * 6.8, y1 - 0.15, C + T + 1.0], 0.05, 0.05, 4)
        for (const x of [3.9, 5.4, 6.9, 8.6, 10.2]) post(g * x, 60.25, C + (x < 6.9 ? zG + ((x - 3.9) / 3) * (T - zG) : T))
        limb(slate, [g * 6.9, 60.25, C + T + 0.95], [g * 10.25, 60.25, C + T + 0.95], 0.05, 0.05, 4); limb(slate, [g * 6.9, 60.25, C + T + 0.95], [g * 3.9, 60.25, C + zG + 0.95], 0.05, 0.05, 4)
      }
    })
    // the niche's back wall is the pavilion's own; its relief slab, and three broad steps down to the lawn
    if (detail) { fbox(trim, F, m - 2.2, m + 2.2, C + 1.0, C + 1.9, 0, 0.15, 'k'); boss(F, ([[-2.1, 1.92], [2.1, 1.92], [0.9, 2.2], [0, 2.4], [-0.9, 2.2]] as XY[]).map(([a, b]): XY => [m + a, C + b]), 0.25) }
    for (const [i, e] of [0, 0.4, 0.8].entries()) box(stone, -3.9 - e, 3.9 + e, i ? 60.4 : 55, 60.4 + i * 0.4, 0, C - 0.72 - i * 0.16, 's')
  }

  // ===== The wings' outer sides =========================================================
  both((g) => {
    const N = g > 0 ? face([WO, -1.7 + 3.35], [WO, YC]) : face([-WO, YC], [-WO, -2.3]), S = g > 0 ? face([WO, YB], [WO, -22.05]) : face([-WO, -19.9], [-WO, YB])
    const a = N.L / 8, b = S.L / 8
    const oo = { orn: detail && g < 0, full: true }
    row(N, Array.from({ length: 8 }, (_: unknown, i: number) => a * (i + 0.5)), 1.4, true, 0.35, oo)
    row(S, Array.from({ length: 8 }, (_: unknown, i: number) => b * (i + 0.5)), 1.4, true, 0.35, oo)
    for (const F of [N, S]) for (let i = 0; i < 4; i++) lucarne(F, (F.L * (i + 0.5)) / 4, -2.6, C + 17.7, 0.68)
  })
  // --- the garden wing's pavilion: open arches, a balcony, a pediment with figures
  {
    const F = face([-66.4, -5.1], [-66.4, -17.1]), m = 6
    for (const x of [-3.4, 0, 3.4]) { window(F, m + x, 1.75, C + Z.sill, C + 4.1, 0.875, { orn: true, cross: false }); window(F, m + x, 1.7, C + 7.2, C + 9.9, 0.85, { orn: true }) }
    for (const [i, j] of [[0, 1], [2, 3]]) { const G = face(gardPav[i], gardPav[j]); bay(G, G.L / 2, 1.05) }
    if (detail) { for (const x of [-5.2, -1.7, 1.7, 5.2]) { fbox(stone, F, m + x - 0.3, m + x + 0.3, C + 1.0, C + 5.9, 0, 0.16, 'k'); fbox(trim, F, m + x - 0.24, m + x + 0.24, C + 5.6, C + 6.45, 0, 0.8, 'k') } }
    fbox(trim, F, 0.4, 11.6, C + 6.45, C + 6.95, 0, 1.15, 'k')
    if (detail) { fbox(slate, F, 0.5, 11.5, C + 7.8, C + 7.88, 1.0, 1.08); for (let i = 0; i <= 10; i++) { const s = 0.55 + (10.9 * i) / 10; fbox(slate, F, s - 0.04, s + 0.04, C + 6.95, C + 7.8, 1.0, 1.08, 'tb') } }
    // pediment
    const z0 = C + Z.cor1, zA = C + 16.9
    const tri = (d: number, w: number, za: number): V3[] => [F.P(m - w, z0, d), F.P(m + w, z0, d), F.P(m, za, d)]
    poly(stone, tri(0.25, 5.4, zA), F.N)
    both((g) => {
      const a = (z: number, d: number) => F.P(m + g * 5.9, z, d), b = (z: number, d: number) => F.P(m, z, d)
      poly(trim, [a(z0, 0.65), b(zA, 0.65), b(zA + 0.4, 0.65), a(z0 + 0.35, 0.65)], F.N)
      poly(trim, [a(z0 + 0.35, 0.65), b(zA + 0.4, 0.65), b(zA + 0.4, -3), a(z0 + 0.35, -3)], [g * F.t[0], g * F.t[1], 2])
      poly(trim, [a(z0, 0.65), b(zA, 0.65), b(zA, 0.25), a(z0, 0.25)], [-g * F.t[0], -g * F.t[1], -2])
      poly(trim, [a(z0, 0.65), a(z0 + 0.35, 0.65), a(z0 + 0.35, -3), a(z0, -3)], [g * F.t[0], g * F.t[1], 0])
      const zs = (u: number) => zA + 0.35 - (u * (zA - z0)) / 5.9
      if (detail) {
        for (const [u, k] of [[1.5, 1], [3.0, 1]] as XY[]) { const p = F.P(m + g * u, 0, 0.15); figure(p[0], p[1], zs(u) - 0.2, Math.PI, k, 1.5) }
        const p = F.P(m + g * 6.5, 0, -0.35); figure(p[0], p[1], C + Z.cor1, Math.PI, 2, 1.6)
        boss(F, ([[0.8, 0.35], [2.4, 0.35], [2.2, 1.15], [1.3, 1.75], [0.9, 1.3]] as XY[]).map(([a, b]): XY => [m + g * a, z0 + b]), 0.35, 0.25); boss(F, ([[2.6, 0.35], [4.3, 0.35], [2.7, 1.0]] as XY[]).map(([a, b]): XY => [m + g * a, z0 + b]), 0.3, 0.25)
      }
    })
    { const p = F.P(m, 0, 0.15); figure(p[0], p[1], zA + 0.3, Math.PI, 1, 1.9); if (detail) { boss(F, ([[-0.6, 1.4], [0, 0.4], [0.6, 1.4], [0.5, 2.1], [0, 2.45], [-0.5, 2.1]] as XY[]).map(([a, b]): XY => [m + a, z0 + b]), 0.4, 0.25) } }
    // its broad steps down to the garden (DOM1: 1.1, 0.5, 0.0 over the court, garden at -0.6)
    const lev: [number, number][] = detail ? [[-70.9, 1.05], [-71.6, 0.85], [-72.6, 0.65], [-76.3, 0.48], [-77.0, 0.3], [-77.7, 0.14], [-81.6, -0.02], [-82.2, -0.2], [-82.8, -0.38]] : [[-72.0, 1.05], [-79.5, 0.3]]
    let x1 = -66.4
    for (const [x, z] of lev) { box(stone, x, x1, -17.7, -4.5, 0, C + z, 'be'); x1 = x }
    if (detail) both((g) => { box(stone, -71.2, -66.4, -11.1 + g * 7.2 - 0.6, -11.1 + g * 7.2 + 0.6, 0, C + 1.3, 'b') })
  }
  // --- the city pavilion: an attic storey over the cornice (its walls are in no open photo: windows only)
  {
    K.cap(patina, cityPav, [], C + Z.cor1) // the round corner towers' flat tops
    atticBox([[62.0, -18.7], [71.7, -18.7], [71.7, -1.7], [62.0, -1.7]], [], [])
    const F = face([71.7, -18.7], [71.7, -1.7])
    for (const s of [3.0, 6.7, 10.3, 14.0]) { bay(F, s, 1.4, false); attic(F, s) }
    quoin(F, 0.05, 1.4, true); quoin(F, F.L - 1.4, F.L - 0.05, true)
  }
  // chimneys on the ridges (orthophoto)
  for (const [x, y] of [[-64.8, 34.2], [64.0, 34.2], [-65, -56], [64, -56]] as XY[]) box(stone, x - 0.45, x + 0.45, y - 0.9, y + 0.9, C + 21.6, C + 23.6, 'b')
  return { stone, trim, render, slate, patina, win }
}

if (import.meta.main) {
  const STONE = finish('schloss-sandstone', 0xd2c09a)
  const TRIM = finish('schloss-trim', 0xd9caa9)
  const RENDER = finish('schloss-render', 0xdfb08d)
  const SLATE = finish('schloss-slate', 0x757b82)
  const PATINA = finish('schloss-patina', 0x9db8a9)
  /** Night: the fronts towards the court and the Schlossplatz are washed warm, the dome in its own green. */
  const lit = (p: V3, n: V3) => (n[2] > 0.6 || p[1] > YR ? 0 : n[1] < -0.3 ? 0.8 : Math.abs(p[0]) < WC + 2 && p[1] < YC + 1 ? 0.8 : 0)
  const dome = (p: V3) => (Math.hypot(p[0], p[1] - (YC + YG) / 2) < 14 ? 0.7 : 0)
  for (const detail of [false, true]) {
    const m = buildPalace(detail)
    writeModel(`models/stuttgart-neues-schloss${detail ? '.detail' : ''}.glb`, 'stuttgart-neues-schloss', [
      { part: m.stone, material: { ...STONE, floodlight: lit } }, { part: m.trim, material: { ...TRIM, floodlight: lit } }, { part: m.render, material: RENDER },
      { part: m.slate, material: SLATE }, { part: m.patina, material: { ...PATINA, floodlight: dome } }, { part: m.win, material: PALETTE.window },
    ])
  }
}
