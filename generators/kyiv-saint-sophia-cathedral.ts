/**
 * Saint Sophia Cathedral, Kyiv: the 11th-century church inside its Ukrainian Baroque coat of about 1690 to 1740,
 * nineteen domes over white walls, green metal roofs, bare old brick on the apses. Coarse and detail model from one set
 * of measures. The first part of the file holds the Baroque dome and wall helpers other Kyiv churches import.
 *
 * Frame: origin at the centroid of the OSM outline, 30.5142723 E 50.4529022 N. The apses look to compass 54 degrees, so
 * bearing is 324 and in the code +x runs to the apses ("east"), +y to the north side. Heights in the code are over the
 * real yard; LIFT is added at the end.
 *
 * LIFT 6.3: the map's ground (Mapterhorn) has a hump under the west half, 6 to 6.8 m at the west front, about 1 m at the
 * apses and 0.4 m at the south-east corner. Photos show a level yard. The church therefore stands on a plain plinth-grey
 * base up to the highest ground, so that no door is buried; on the east side about 5 m of that base shows.
 *
 * Measured from photos: cameras fitted to seven of them (about 4 px left over at 1920 px), sharing the dome axes, with
 * the plan scale from OSM. Two views from the bell tower and the drone view from the west give all dome profiles, eaves
 * and roof heights; people in the yard come out 1.63 to 1.67 m tall, the bell tower 75.2 m (published 76). Tip of the main
 * cross 47.2 m, main eave 13.05 m, side domes' crosses 36.7 m. No height of the whole church was found published.
 * Plan of walls and buttresses: OSM way/27830282 and its parts (ODbL). OSM's dome places and part heights were not used:
 * its dome centres are up to 2 m off the photos.
 * Estimated: reliefs and reveals (0.1 to 0.45 m), buttress heights on the north side, height of the north and south
 * vaults, the low parts of the west front behind trees. The north front is hardly photographed: its windows repeat the
 * south front's. Invented: the drawing of the stucco (simplified to plain shapes) and the exact edges of the bare brick.
 * Left out: tile seams of the domes, downpipes, plaques, the scaffold of 2021 and the tarpaulin and repairs on the middle
 * apse's cornice after the blast of June 2025.
 *
 * Night: walls, green and gold are floodlit from masts in the yard and the windows are dark (night photos of 2021 and
 * 2022), so the panes are named glass, not window.
 *
 * Photos (Wikimedia Commons, https://commons.wikimedia.org/wiki/File:...):
 *  - Софійський собор 009.jpg, Волтарс, CC BY-SA 4.0 (2017, whole church from the bell tower: main source)
 *  - Софійський собор (Київ) 1.jpg, 12.jpg, 13.jpg, Oleksandr Malyon, CC BY-SA 4.0 (2026: newest state, west front)
 *  - Софійський Собор влітку.jpg, KyivMax, CC BY-SA 4.0 (2021, from the air, west)
 *  - Софійський собор. Київ.jpg, Foraminifera1991, CC BY-SA 4.0 (2016)
 *  - Вид з дзвіниці Софії Київської.jpg, Куполи Софійського собору 01.jpg, 02.jpg, Ірина Бучнєва, CC BY-SA 4.0 (2024)
 *  - Національний заповідник «Софія Київська». Вул. Володимирська, 24.jpg, Мандрівниця, CC BY-SA 4.0 (2023, camera fit only)
 *  - Софійський собор 01.JPG, Сарапулов, CC BY-SA 4.0 (2015, south-west)
 *  - Софійський собор, Київ, Україна.jpg, Vadiko~ruwiki, CC BY-SA 4.0 (2021, night)
 *  - Софійський собор осінньої ночі.jpg, Софіївський собор осінньої ночі, вид зверху.jpg, Wavemeart, CC BY-SA 4.0 (2022, night)
 * Rebuilding of 1637-38 by Octaviano Mancini: https://uk.wikipedia.org/wiki/Октавіано_Манчіні
 */
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { cross, len, Part, sub, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { closeUp, roomFor } from './close-backs'

// ---------------------------------------------------------------------------
// Shared helpers for the Ukrainian Baroque churches of the batch.
// Map frame: x east, y north, z up, metres. Angles in radians from +x, counter-clockwise.
// ---------------------------------------------------------------------------

const V = (a: V3, b: V3, k: number): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]
const unit = (a: V3): V3 => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }

/** A box; `skip` leaves faces out: any of 'x-' 'x+' 'y-' 'y+' 'z-' 'z+'. */
export function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, skip = '') {
  const s = (k: string) => skip.includes(k)
  if (!s('x-')) p.quad([x0, y1, z0], [x0, y0, z0], [x0, y0, z1], [x0, y1, z1])
  if (!s('x+')) p.quad([x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1])
  if (!s('y-')) p.quad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1])
  if (!s('y+')) p.quad([x1, y1, z0], [x0, y1, z0], [x0, y1, z1], [x1, y1, z1])
  if (!s('z+')) p.quad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1])
  if (!s('z-')) p.quad([x0, y1, z0], [x1, y1, z0], [x1, y0, z0], [x0, y0, z0])
}

/** The corners of a regular polygon, counter-clockwise. `turn` is where a FACE looks; `r` the corner radius. */
export const ngon = (at: [number, number], r: number, n: number, z: number, turn = 0): V3[] =>
  Array.from({ length: n }, (_, i) => { const a = turn + ((i - 0.5) * 2 * Math.PI) / n; return [at[0] + r * Math.cos(a), at[1] + r * Math.sin(a), z] as V3 })

/** A smooth curve through control points [r, z] (Catmull-Rom), `steps` pieces between each two. */
export function curve(pts: [number, number][], steps: number): [number, number][] {
  if (steps <= 1) return pts
  const out: [number, number][] = [], P = (i: number) => pts[Math.max(0, Math.min(pts.length - 1, i))]
  for (let i = 0; i < pts.length - 1; i++) for (let s = 0; s < steps; s++) {
    const t = s / steps, [a, b, c, d] = [P(i - 1), P(i), P(i + 1), P(i + 2)]
    out.push([0, 1].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t)) as [number, number])
  }
  out.push(pts[pts.length - 1])
  return out
}

/** The k + 1 points of a profile that keep its shape best: always both ends, then whatever strays furthest. */
export function thin(pts: [number, number][], k: number): [number, number][] {
  const keep = [0, pts.length - 1]
  while (keep.length < Math.min(k + 1, pts.length)) {
    let far = -1, at = 0
    for (let j = 1; j < keep.length; j++) for (let i = keep[j - 1] + 1; i < keep[j]; i++) {
      const [a, b, p] = [pts[keep[j - 1]], pts[keep[j]], pts[i]], d = Math.abs((b[0] - a[0]) * (a[1] - p[1]) - (a[0] - p[0]) * (b[1] - a[1])) / (Math.hypot(b[0] - a[0], b[1] - a[1]) || 1)
      if (d > far) { far = d; at = i }
    }
    keep.push(at); keep.sort((a, b) => a - b)
  }
  return keep.map((i) => pts[i])
}

/**
 * A turned or gored solid from a profile of [corner radius, z], foot first. Normals come from the profile's own slope,
 * smooth up the curve and creased where it bends by more than 40 degrees. `round`: smooth round the axis too (a turned
 * bulb, a ball); otherwise the n gores keep crisp ribs, as sheet-metal Baroque domes have.
 */
export function lathe(p: Part, at: [number, number], prof: [number, number][], n: number, round = false, turn = 0) {
  const m = prof.length - 1, sl: [number, number][] = []
  for (let k = 0; k < m; k++) { const dr = prof[k + 1][0] - prof[k][0], dz = prof[k + 1][1] - prof[k][1], l = Math.hypot(dr, dz) || 1; sl.push([dz / l, -dr / l]) }
  const nrm = (k: number, seg: number): [number, number] => {
    const o = seg === k ? k - 1 : k // the neighbour segment at point k
    if (o < 0 || o >= m || sl[o][0] * sl[seg][0] + sl[o][1] * sl[seg][1] < Math.cos(0.7)) return sl[seg]
    const a = sl[o][0] + sl[seg][0], b = sl[o][1] + sl[seg][1], l = Math.hypot(a, b) || 1
    return [a / l, b / l]
  }
  for (let i = 0; i < n; i++) {
    const a0 = turn + ((i - 0.5) * 2 * Math.PI) / n, a1 = turn + ((i + 0.5) * 2 * Math.PI) / n, am = (a0 + a1) / 2
    const pt = (k: number, a: number): V3 => [at[0] + prof[k][0] * Math.cos(a), at[1] + prof[k][0] * Math.sin(a), prof[k][1]]
    for (let k = 0; k < m; k++) {
      const lo = nrm(k, k), hi = nrm(k + 1, k), N = (s: [number, number], a: number): V3 => { const h = round ? a : am; return [s[0] * Math.cos(h), s[0] * Math.sin(h), s[1]] }
      const A = pt(k, a0), B = pt(k, a1), C = pt(k + 1, a1), D = pt(k + 1, a0)
      if (prof[k][0] > 1e-4) p.tri(A, B, C, undefined, undefined, undefined, [N(lo, a0), N(lo, a1), N(hi, a1)])
      if (prof[k + 1][0] > 1e-4) p.tri(A, C, D, undefined, undefined, undefined, [N(lo, a0), N(hi, a1), N(hi, a0)])
    }
  }
}

/** Triangles of a simple polygon [u, z] (ear clipping), counter-clockwise. */
function ears(q: [number, number][]): [number, number, number][] {
  const ar = (a: number[], b: number[], c: number[]) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  let id = q.map((_, i) => i)
  if (q.reduce((s, a, i) => { const b = q[(i + 1) % q.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0) < 0) id = id.reverse()
  const out: [number, number, number][] = []
  while (id.length > 3) {
    let hit = -1
    for (let i = 0; i < id.length && hit < 0; i++) {
      const a = q[id[(i + id.length - 1) % id.length]], b = q[id[i]], c = q[id[(i + 1) % id.length]]
      if (ar(a, b, c) <= 1e-9) continue
      if (id.some((j) => { const t = q[j]; return t !== a && t !== b && t !== c && ar(a, b, t) > -1e-9 && ar(b, c, t) > -1e-9 && ar(c, a, t) > -1e-9 })) continue
      hit = i
    }
    if (hit < 0) hit = 0
    out.push([id[(hit + id.length - 1) % id.length], id[hit], id[(hit + 1) % id.length]]); id.splice(hit, 1)
  }
  out.push(id as [number, number, number])
  return out
}

/** An upright plane: `o` its foot at u = 0, `u` along it (to the right seen from outside), `n` outward. */
export type Plane = { o: V3; u: V3; n: V3 }
export const plane = (a: V3, b: V3): Plane => { const u = unit([b[0] - a[0], b[1] - a[1], 0]); return { o: [a[0], a[1], 0], u, n: [u[1], -u[0], 0] } }
/** The point u along the plane, z up, d in front of it. */
export const on = (P: Plane, u: number, z: number, d = 0): V3 => [P.o[0] + P.u[0] * u + P.n[0] * d, P.o[1] + P.u[1] * u + P.n[1] * d, z]

/** A raised plate: a polygon [u, z] standing from d0 to d1 off a plane, with closed sides and an open back. */
export function plate(p: Part, P: Plane, poly: [number, number][], d0: number, d1: number, side: Part = p) {
  const s = poly.reduce((t, a, i) => { const b = poly[(i + 1) % poly.length]; return t + a[0] * b[1] - b[0] * a[1] }, 0)
  const q = s < 0 ? [...poly].reverse() : poly
  for (const [a, b, c] of ears(q)) p.tri(on(P, ...q[a], d1), on(P, ...q[b], d1), on(P, ...q[c], d1))
  q.forEach((a, i) => { const b = q[(i + 1) % q.length]; side.quad(on(P, ...a, d0), on(P, ...b, d0), on(P, ...b, d1), on(P, ...a, d1)) })
}

/** A box on a plane from u0 to u1, z0 to z1, standing d0 to d1 in front. */
export function block(p: Part, P: Plane, u0: number, u1: number, z0: number, z1: number, d0: number, d1: number, ends = true) {
  p.quad(on(P, u0, z0, d1), on(P, u1, z0, d1), on(P, u1, z1, d1), on(P, u0, z1, d1))
  p.quad(on(P, u0, z0, d0), on(P, u0, z0, d1), on(P, u0, z1, d1), on(P, u0, z1, d0))
  p.quad(on(P, u1, z0, d1), on(P, u1, z0, d0), on(P, u1, z1, d0), on(P, u1, z1, d1))
  if (!ends) return
  p.quad(on(P, u0, z1, d1), on(P, u1, z1, d1), on(P, u1, z1, d0), on(P, u0, z1, d0))
  p.quad(on(P, u0, z0, d0), on(P, u1, z0, d0), on(P, u1, z0, d1), on(P, u0, z0, d1))
}

/** An opening in a wall. `head`: 'round' semicircle, 'flat', 'low' segment, 'oval' (sill to top), 'ogee'. */
export type Hole = {
  u: number; w: number; sill: number; top: number; head?: 'round' | 'flat' | 'low' | 'oval' | 'ogee'
  /** What fills it, at `depth` behind the wall; left out, the hole is open. */
  fill?: Part; depth?: number
  /** A raised surround: its width, how far it stands out, and its colour. */
  frame?: { w: number; out: number; part: Part }
  sillPart?: Part
  /** Glazing bars: how many upright and level, and their colour. */
  bars?: { v: number; h: number; part: Part }
}

/** The lower and upper edge of an opening, from left to right. */
function edges(h: Hole, seg: number): { lo: [number, number][]; hi: [number, number][] } {
  const r = h.w / 2, k = h.head ?? 'round', lo: [number, number][] = [], hi: [number, number][] = []
  if (k === 'flat') return { lo: [[h.u - r, h.sill], [h.u + r, h.sill]], hi: [[h.u - r, h.top], [h.u + r, h.top]] }
  const mid = (h.sill + h.top) / 2
  for (let i = 0; i <= seg; i++) {
    const a = Math.PI * (1 - i / seg), u = h.u + r * Math.cos(a), s = Math.sin(a), t = Math.abs(Math.cos(a))
    if (k === 'oval') { lo.push([u, mid - s * (mid - h.sill)]); hi.push([u, mid + s * (h.top - mid)]) }
    else { lo.push([u, h.sill]); hi.push([u, k === 'low' ? h.top - (1 - s) * r * 0.45 : k === 'ogee' ? h.top - r * (1.15 * (t < 0.35 ? t * 1.25 : 0.4375 + (1 - Math.sqrt(Math.max(0, 1 - ((t - 0.35) / 0.65) ** 2))) * 0.5625)) : h.top - r + s * r]) }
  }
  return { lo, hi }
}

/**
 * A wall from u0 to u1 and z0 to z1 with real openings: the wall round them, their reveals, a fill set back inside,
 * raised closed surrounds, sills and glazing bars. Openings may not overlap along u: split the wall into storeys.
 * Not `fine`: a plain wall with the fills as panels 7 cm proud of it.
 */
export function wall(p: Part, P: Plane, u0: number, u1: number, z0: number, top: number | ((u: number) => number), holes: Hole[], fine: boolean, seg = 4) {
  const T = (u: number) => (typeof top === 'number' ? top : top(u))
  const solid = (a: number, b: number) => { const n = typeof top === 'number' ? 1 : Math.max(1, Math.ceil((b - a) / 0.45)); for (let i = 0; i < n; i++) { const c = a + ((b - a) * i) / n, d = a + ((b - a) * (i + 1)) / n; p.quad(on(P, c, z0), on(P, d, z0), on(P, d, T(d)), on(P, c, T(c))) } }
  if (!fine) {
    solid(u0, u1)
    for (const h of holes) if (h.fill) {
      const { lo, hi } = edges(h, h.head === 'flat' ? 1 : 3), f = h.fill, d = 0.07
      const ring: [number, number][] = h.head === 'oval' ? [...lo, ...hi.slice(1, -1).reverse()] : [lo[0], lo[lo.length - 1], ...[...hi].reverse()]
      for (const [a, b, c] of ears(ring)) f.tri(on(P, ...ring[a], d), on(P, ...ring[b], d), on(P, ...ring[c], d))
    }
    return
  }
  let at = u0
  for (const h of [...holes].sort((a, b) => a.u - b.u)) {
    const { lo, hi } = edges(h, h.w > 3 ? seg * 2 : h.w >= 1.5 ? 6 : seg), l = h.u - h.w / 2, r = h.u + h.w / 2, D = h.depth ?? 0.3, fo = h.frame?.out ?? 0
    if (l > at + 1e-4) solid(at, l)
    at = r
    for (let i = 0; i < lo.length - 1; i++) {
      const [a, b] = [lo[i], lo[i + 1]], [c, d] = [hi[i], hi[i + 1]]
      if (h.head === 'oval' || i === 0) { const B = h.head === 'oval' ? b : lo[lo.length - 1]; if (a[1] > z0 + 1e-4 || B[1] > z0 + 1e-4) p.quad(on(P, a[0], z0), on(P, B[0], z0), on(P, ...B), on(P, ...a)) }
      p.quad(on(P, ...c), on(P, ...d), on(P, d[0], T(d[0])), on(P, c[0], T(c[0])))
      if (h.fill) { // two triangles at most, none where the opening closes to a point
        if (Math.abs(a[1] - c[1]) < 1e-4) h.fill.tri(on(P, ...a, -D), on(P, ...b, -D), on(P, ...d, -D))
        else if (Math.abs(b[1] - d[1]) < 1e-4) h.fill.tri(on(P, ...a, -D), on(P, ...b, -D), on(P, ...c, -D))
        else h.fill.quad(on(P, ...a, -D), on(P, ...b, -D), on(P, ...d, -D), on(P, ...c, -D))
      }
      // reveals: the head looks down, the sill up
      p.quad(on(P, ...c, -D), on(P, ...d, -D), on(P, ...d, fo), on(P, ...c, fo))
      if (h.head === 'oval') p.quad(on(P, ...a, fo), on(P, ...b, fo), on(P, ...b, -D), on(P, ...a, -D))
    }
    if (h.head !== 'oval') {
      const s = h.sill, jl = hi[0][1], jr = hi[hi.length - 1][1]
      if (s > z0 + 1e-4 || h.fill || (h.depth && s > 0.01)) p.quad(on(P, l, s), on(P, r, s), on(P, r, s, -D), on(P, l, s, -D))
      p.quad(on(P, l, s, fo), on(P, l, s, -D), on(P, l, jl, -D), on(P, l, jl, fo))
      p.quad(on(P, r, s, -D), on(P, r, s, fo), on(P, r, jr, fo), on(P, r, jr, -D))
    }
    if (h.frame) {
      const F = h.frame, oval = h.head === 'oval'
      const path: [number, number][] = oval ? [...lo.slice(0, -1), ...[...hi].reverse().slice(0, -1)] : [[l, h.sill], ...hi, [r, h.sill]]
      const n = path.length, out = path.map((q, i) => {
        const a = path[oval ? (i + n - 1) % n : Math.max(0, i - 1)], b = path[oval ? (i + 1) % n : Math.min(n - 1, i + 1)]
        const e = (s: number[], t: number[]) => { const x = t[0] - s[0], y = t[1] - s[1], L = Math.hypot(x, y); return L < 1e-6 ? null : oval ? [y / L, -x / L] : [-y / L, x / L] }
        const e0 = e(a, q), e1 = e(q, b), x = (e0?.[0] ?? e1![0]) + (e1?.[0] ?? e0![0]), y = (e0?.[1] ?? e1![1]) + (e1?.[1] ?? e0![1]), L = Math.hypot(x, y) || 1, c = Math.max(0.5, L / 2)
        return [q[0] + (x / L) * F.w / c, q[1] + (y / L) * F.w / c] as [number, number]
      })
      for (let i = 0; i < (oval ? n : n - 1); i++) {
        const j = (i + 1) % n
        if (Math.hypot(path[i][0] - path[j][0], path[i][1] - path[j][1]) < 1e-5) continue
        const [a, b, c, d] = oval ? [path[i], path[j], out[j], out[i]] : [path[j], path[i], out[i], out[j]]
        F.part.quad(on(P, ...b, F.out), on(P, ...a, F.out), on(P, ...d, F.out), on(P, ...c, F.out))
        F.part.quad(on(P, ...c, F.out), on(P, ...d, F.out), on(P, ...d, 0), on(P, ...c, 0))
      }
      if (!oval) for (const [a, b] of [[out[0], path[0]], [path[n - 1], out[n - 1]]]) F.part.quad(on(P, ...a, 0), on(P, ...b, 0), on(P, ...b, F.out), on(P, ...a, F.out))
    }
    if (h.sillPart) { const e = h.frame?.w ?? 0.1; block(h.sillPart, P, l - e, r + e, h.sill - 0.14, h.sill, 0, fo + 0.14) }
    if (h.bars && h.fill) {
      const b = 0.05, d0 = -D, d1 = -D + 0.09, sp = h.head === 'flat' ? h.top : h.head === 'round' || !h.head ? h.top - h.w / 2 : hi[0][1]
      const upAt = (u: number) => { for (let i = 0; i < hi.length - 1; i++) if (u <= hi[i + 1][0] + 1e-6) { const t = (u - hi[i][0]) / (hi[i + 1][0] - hi[i][0] || 1); return hi[i][1] + (hi[i + 1][1] - hi[i][1]) * t } return h.top }
      for (let i = 1; i <= h.bars.v; i++) { const u = l + (h.w * i) / (h.bars.v + 1); const q = h.bars.part; q.quad(on(P, u - b, h.sill, d0), on(P, u, h.sill, d1), on(P, u, upAt(u), d1), on(P, u - b, upAt(u), d0)); q.quad(on(P, u, h.sill, d1), on(P, u + b, h.sill, d0), on(P, u + b, upAt(u), d0), on(P, u, upAt(u), d1)) }
      for (let i = 1; i <= h.bars.h; i++) { // bars are ridges: two leaves each
        const z = h.sill + ((sp - h.sill) * i) / h.bars.h, q = h.bars.part
        q.quad(on(P, l, z - b, d0), on(P, r, z - b, d0), on(P, r, z, d1), on(P, l, z, d1)); q.quad(on(P, l, z, d1), on(P, r, z, d1), on(P, r, z + b, d0), on(P, l, z + b, d0))
      }
    }
  }
  if (u1 > at + 1e-4) solid(at, u1)
}

/** An Orthodox or Latin cross on its ball, arms along `yaw`; `top` is the tip, `z` the ball's centre. */
export function domeCross(p: Part, at: [number, number], z: number, top: number, ball: number, o: { yaw?: number; fine?: boolean; span?: number; star?: boolean }) {
  const f = !!o.fine, yaw = o.yaw ?? Math.PI / 2, h = top - z, s = (o.span ?? 0.42) * h / 2, U: V3 = [Math.cos(yaw), Math.sin(yaw), 0], P: Plane = { o: [at[0], at[1], 0], u: U, n: [U[1], -U[0], 0] }
  lathe(p, at, Array.from({ length: f ? 6 : 3 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / (f ? 5 : 2); return [Math.max(0, ball * Math.cos(a)), z + ball * Math.sin(a)] as [number, number] }), f ? 8 : 4, true)
  const w = Math.max(0.06, h * 0.026) * (f ? 1 : 1.3), bar = (u0: number, u1: number, z0: number, z1: number, d: number) => {
    block(p, P, u0, u1, z0, z1, -d, d, f); p.quad(on(P, u1, z0, -d), on(P, u0, z0, -d), on(P, u0, z1, -d), on(P, u1, z1, -d))
  }
  const mid = top - h * 0.34
  if (o.star) { // a pole with an eight-pointed star
    const c = top - h * 0.16, R = h * 0.17
    bar(-w * 0.7, w * 0.7, z, c, w * 0.7)
    if (!f) { for (const d of [1, -1]) { const q = [on(P, -R, c), on(P, 0, c - R), on(P, R, c), on(P, 0, c + R)] as [V3, V3, V3, V3]; d > 0 ? p.quad(...q) : p.quad(q[1], q[0], q[3], q[2]) } return }
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4, t: [number, number] = [R * Math.cos(a), c + R * Math.sin(a)], q: [number, number][] = [-0.4, 0.4].map((e) => [R * 0.38 * Math.cos(a + e), c + R * 0.38 * Math.sin(a + e)])
      for (const d of [1, -1]) { const m = on(P, 0, c, d * 0.07); for (const [a1, b1] of d > 0 ? [[q[0], t], [t, q[1]]] : [[t, q[0]], [q[1], t]]) p.tri(m, on(P, ...a1), on(P, ...b1)) }
    }
    return
  }
  bar(-w, w, z, top, w); if (!f) p.quad(on(P, -w, top, w), on(P, w, top, w), on(P, w, top, -w), on(P, -w, top, -w))
  if (!f) { for (const d of [1, -1]) { const q = [on(P, -s, mid - w * 1.3), on(P, s, mid - w * 1.3), on(P, s, mid + w * 1.3), on(P, -s, mid + w * 1.3)] as [V3, V3, V3, V3]; d > 0 ? p.quad(...q) : p.quad(q[1], q[0], q[3], q[2]) } return }
  bar(-s, -w, mid - w, mid + w, w); bar(w, s, mid - w, mid + w, w)
  for (const [u, v] of [[-s, mid], [s, mid], [0, top]]) { // flowered ends: a small eight-faced knob on each
    const k = w * 2.6, c = on(P, u, v), q = [on(P, u + k, v), on(P, u, v, k * 0.5), on(P, u - k, v), on(P, u, v, -k * 0.5)], a: V3 = [c[0], c[1], v + k], b: V3 = [c[0], c[1], v - k]
    q.forEach((e, i) => { const g = q[(i + 1) % 4]; p.tri(g, e, a); p.tri(e, g, b) })
  }
  for (let i = 0; i < 8; i++) { // rays between the arms
    const a = Math.PI / 8 + (i * Math.PI) / 4 + (i % 2 ? 0.12 : -0.12), R = s * 0.75, t: [number, number] = [R * Math.cos(a), mid + R * Math.sin(a)], q = [-1, 1].map((e) => [w * 1.3 * e * -Math.sin(a), mid + w * 1.3 * e * Math.cos(a)] as [number, number])
    for (const d of [1, -1]) { const A = on(P, ...q[0], d * 0.03), B = on(P, ...t), C = on(P, ...q[1], d * 0.03); d > 0 ? p.tri(A, B, C) : p.tri(A, C, B) }
  }
}

/** The parts a dome is painted with. `trim` and `dark` may be the same part as `wall` and `window`. */
export type DomePaint = { wall: Part; trim: Part; roof: Part; gold: Part; window: Part; dark: Part; bar?: Part }

/** Every radius is a corner radius; every z is absolute. Leave out what a dome does not have. */
export type DomeSpec = {
  at: [number, number]
  /** Sides of drum and dome (8 or 12); 'round' domes use 24 (12 low) smooth sides. */
  sides: number; round?: boolean
  /** Where a face looks, radians from +x. */
  turn?: number
  drum?: {
    r: number; z0: number; z1: number
    window?: { w: number; sill: number; top: number; faces?: number[]; bars?: [number, number]; frame?: number }
    /** Flat pilasters at the corners, or half-columns with small roofs. */
    order?: 'pilaster' | 'column'
    /** How far the cornice under the eave stands out, and its height. */
    cornice?: [number, number]
  }
  /** The dome's outline [r, z], eave first, up to the lantern's foot. A few points: it is smoothed. */
  dome: [number, number][]
  domeMat?: 'roof' | 'gold'
  /** The lantern: an open ring of colonnettes. `eave` is its cornice radius; `n` its openings. */
  lantern?: { r: number; z0: number; z1: number; eave: number; n?: number }
  /** What stands on the lantern: a bulb or a tent, [r, z] up to the ball. */
  cap?: [number, number][]
  capMat?: 'roof' | 'gold'
  cross?: { ball: number; z: number; top: number; yaw?: number; star?: boolean }
}

/** One Baroque dome: drum with windows, pear or helmet dome, lantern, bulb, ball and cross. Closed all round. */
export function baroqueDome(M: DomePaint, s: DomeSpec, fine: boolean) {
  const n = s.sides, t = s.turn ?? 0, dn = s.round ? (fine ? 24 : 12) : n, dm = (s.domeMat ?? 'roof') === 'gold' ? M.gold : M.roof
  const d = s.drum, eave = s.dome[0]
  if (d) {
    const c = ngon(s.at, d.r, n, 0, t), zt = d.cornice ? eave[1] - d.cornice[1] : d.z1, w = d.window, side = 2 * d.r * Math.sin(Math.PI / n)
    for (let i = 0; i < n; i++) {
      const P = plane(c[i], c[(i + 1) % n]), has = w && (!w.faces || w.faces.includes(i))
      const hole: Hole[] = has ? [{ u: side / 2, w: w!.w, sill: w!.sill, top: w!.top, fill: M.window, depth: 0.28, frame: w!.frame ? { w: w!.frame, out: 0.1, part: M.trim } : undefined, bars: M.bar && w!.bars ? { v: w!.bars[0], h: w!.bars[1], part: M.bar } : undefined }] : []
      wall(M.wall, P, 0, side, d.z0, fine ? zt : eave[1], hole, fine, 4)
      if (d.order && fine) {
        const sill = w?.sill ?? d.z0, a = Math.max(0.16, side * 0.09)
        if (d.order === 'pilaster') { block(M.trim, P, 0, a * 1.7, sill - 0.5, zt + 0.05, 0, 0.12, false); block(M.trim, P, side - a * 1.7, side, sill - 0.5, zt + 0.05, 0, 0.12, false) }
        else { // a half-column on every corner with a capital and a small roof
          const q: [number, number] = [c[i][0], c[i][1]], top = (w?.top ?? zt) + 0.1
          lathe(M.trim, q, [...(n > 8 ? [[0, sill - 0.35] as [number, number]] : []), [a, sill - 0.2], [a, top - 0.35], [a * 1.7, top]], 6, true, t)
          lathe(M.roof, q, [[0, top], [a * 2.1, top], [0, top + 0.5]], 4, false, t + (i - 0.5) * 2 * Math.PI / n)
        }
      }
    }
    if (d.cornice && fine) {
      const [o, h] = d.cornice, R = d.r, z = eave[1] - h
      lathe(M.trim, s.at, h > 0.6 ? [[R, z], [R + o * 0.4, z + h * 0.15], [R + o * 0.4, z + h * 0.55], [R + o, z + h]] : [[R, z], [R + o, z + h]], n, false, t)
    }
    // the eave: a thin edge and its underside; the small domes on the roof have none to be seen from afar
    if (!fine && !s.lantern) eave[0] = d.r; else {
    const inn = d.cornice && fine ? d.r + d.cornice[0] : d.r
    lathe(dm, s.at, fine ? [[inn * 0.97, eave[1]], [eave[0], eave[1] - 0.02], [eave[0], eave[1] + 0.1]] : [[inn * 0.97, eave[1]], [eave[0], eave[1]]], dn, !fine, t) }
  }
  const prof = fine ? curve([[eave[0], eave[1] + (d ? 0.1 : 0)], ...s.dome.slice(1)], eave[0] > 4 ? 2 : 1) : thin(s.dome, s.dome[0][0] > 4 ? 4 : s.lantern ? 3 : 2)
  lathe(dm, s.at, prof, dn, s.round || (!fine && !s.lantern), t)
  const l = s.lantern, tip = prof[prof.length - 1], capFoot = s.cap ? s.cap[0][1] : 0
  if (tip[0] > 0.01) dm.cap(ngon(s.at, tip[0], dn, tip[1], t), true) // closed under the lantern
  if (l) {
    const r = l.r, h = l.z1 - l.z0, cap0 = s.cap?.[0][0] ?? 0
    if (!fine) { // alternating gold and dark strips, and the cornice
      const k = l.eave > 1.9 ? 6 : 4, w = 0.32 * (Math.PI / k)
      for (let i = 0; i < k; i++) for (const [a, b, m] of [[-1, 1, M.gold], [1, (2 * Math.PI) / k / w - 1, M.dark]] as const) {
        const c = t + (i * 2 * Math.PI) / k, q = [a, b].map((e) => [s.at[0] + r * Math.cos(c + e * w), s.at[1] + r * Math.sin(c + e * w)])
        m.quad([q[0][0], q[0][1], l.z0 - 0.05], [q[1][0], q[1][1], l.z0 - 0.05], [q[1][0], q[1][1], l.z1 - h * 0.08], [q[0][0], q[0][1], l.z1 - h * 0.08])
      }
      lathe(M.gold, s.at, [[r * 0.9, l.z1 - h * 0.21], [l.eave, l.z1 - 0.05], [cap0 * 0.8, Math.max(l.z1 + 0.12, capFoot + 0.02)]], 6, true, t)
    } else {
      const k = l.n ?? 12, ring = Math.max(0.12, h * 0.1), cs = Math.min(0.55, h * 0.3)
      lathe(M.gold, s.at, [[r * 0.95, l.z0 - 0.05], [r * 1.18, l.z0 + ring * 0.7], [r * 0.8, l.z0 + ring * 1.2]], k, true, t)
      lathe(M.dark, s.at, [[r * 0.84, l.z0 + ring], [r * 0.84, l.z1 - cs + 0.06]], k, true, t)
      const c = ngon(s.at, r, k, 0, t), sd = 2 * r * Math.sin(Math.PI / k), a = sd * 0.17, z0 = l.z0 + ring, z1 = l.z1 - cs
      for (let i = 0; i < k; i++) { // a colonnette astride every corner and an arched head over every opening
        const P = plane(c[i], c[(i + 1) % k]), D = -r * 0.2, v = sd - a, e = (sd / 2 - a) * 0.8
        M.gold.quad(on(P, 0, z0), on(P, a, z0), on(P, a, z1), on(P, 0, z1)); M.gold.quad(on(P, a, z0), on(P, a, z0, D), on(P, a, z1, D), on(P, a, z1))
        M.gold.quad(on(P, v, z0), on(P, sd, z0), on(P, sd, z1), on(P, v, z1)); M.gold.quad(on(P, v, z0, D), on(P, v, z0), on(P, v, z1), on(P, v, z1, D))
        M.gold.tri(on(P, a, z1), on(P, a, z1 - e), on(P, sd / 2, z1)); M.gold.tri(on(P, v, z1 - e), on(P, v, z1), on(P, sd / 2, z1))
      }
      lathe(M.gold, s.at, [[r * 0.8, z1], [r * 1.05, z1 + 0.02], [r * 1.1, z1 + cs * 0.45], [l.eave, l.z1 - 0.05], [cap0 * 0.8, Math.max(l.z1 + 0.12, capFoot + 0.02)]], k, true, t)
    }
  }
  if (s.cap) lathe((s.capMat ?? 'gold') === 'gold' ? M.gold : M.roof, s.at, thin(l ? [[s.cap[0][0], capFoot - 0.15], ...s.cap.slice(1)] : s.cap, fine ? 6 : s.cross?.star ? 2 : 3), fine ? 10 : 5, true, t)
  if (s.cross) domeCross(M.gold, s.at, s.cross.z, s.cross.top, s.cross.ball, { yaw: s.cross.yaw, fine, star: s.cross.star })
}

/** A roof or ledge on a rectangle: an eave slab with fascia and underside, sloping to an inner rectangle at z1. */
export function hipRoof(p: Part, a: [number, number, number, number], z0: number, b: [number, number, number, number], z1: number, th = 0.14, top = true) {
  const R = (q: number[], z: number): V3[] => [[q[0], q[2], z], [q[1], q[2], z], [q[1], q[3], z], [q[0], q[3], z]]
  p.cap(R(a, z0), false); p.loft(th > 0 ? [R(a, z0), R(a, z0 + th), R(b, z1)] : [R(a, z0), R(b, z1)])
  if (top) p.cap(R(b, z1), true)
}

/** Stepped mouldings round a convex ring of corners: each step [out, z]. */
export function mould(p: Part, ring: [number, number][], steps: [number, number][]) {
  const n = ring.length, off = (o: number, z: number): V3[] => ring.map((c, i) => {
    const a = ring[(i + n - 1) % n], b = ring[(i + 1) % n], e = (s: number[], t: number[]) => { const l = Math.hypot(t[0] - s[0], t[1] - s[1]); return [(t[1] - s[1]) / l, -(t[0] - s[0]) / l] }
    const m = e(a, c), k = e(c, b), d = 1 + m[0] * k[0] + m[1] * k[1]
    return [c[0] + ((m[0] + k[0]) * o) / d, c[1] + ((m[1] + k[1]) * o) / d, z]
  })
  p.loft(steps.map(([o, z]) => off(o, z)))
}

/** Raises everything by `up` (after building from the real ground at z 0). */
export const raise = (parts: Part[], up: number) => { for (const p of parts) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] += up }

// ---------------------------------------------------------------------------
// Saint Sophia Cathedral itself. x runs towards the apses (54 degrees from north), y to the north side.
// ---------------------------------------------------------------------------

const LIFT = 6.3 // the yard over y = 0, for the false hump in the map's ground (see the header)
const WALL = finish('plaster-white', 0xf1ede5), TRIM = finish('plaster-trim', 0xfbf8f2), ROOF = finish('roof-green', 0x76a48c, 0.8)
const GOLD = finish('gold-leaf', 0xe3b04a, 0.26, 1), PLINTH = finish('plinth-grey', 0x7b7680), BRICK = finish('old-brick', 0xbf9a80, 0.9)
const DARK = finish('lantern-dark', 0x57504a), BAR = finish('sash-brown', 0x775a4f), DOOR = finish('door-red', 0x8c4f42)

type Rect = [number, number, number, number]

function cathedral(fine: boolean) {
  const W = new Part(), T = fine ? new Part() : W, G = new Part(), AU = new Part(), GL = new Part(), PL = new Part(), BR = new Part()
  const DK = fine ? new Part() : PL, SB = new Part(), DR = fine ? new Part() : BR, bar = fine ? SB : undefined
  const M: DomePaint = { wall: W, trim: T, roof: G, gold: AU, window: GL, dark: DK, bar }

  const hip = (p: Part, a: Rect, z0: number, b: Rect, z1: number, th = 0.14, top = true) => hipRoof(p, a, z0, b, z1, fine ? th : 0, top)
  /** A wall face on the line `ax` = val, looking to `out`, from c0 to c1 along the other axis; `at` turns a coordinate into u. */
  const face = (ax: 'x' | 'y', val: number, out: 1 | -1, c0: number, c1: number) => {
    const fwd = ax === 'x' ? out > 0 : out < 0, a = fwd ? c0 : c1, b = fwd ? c1 : c0
    const P = ax === 'x' ? plane([val, a, 0], [val, b, 0]) : plane([a, val, 0], [b, val, 0])
    return { P, w: c1 - c0, at: (c: number) => (fwd ? c - c0 : c1 - c) }
  }
  type Face = ReturnType<typeof face>
  const rect = (F: Face, u0: number, u1: number, d0: number, d1: number): Rect => {
    const a = on(F.P, u0, 0, d0), b = on(F.P, u1, 0, d1)
    return [Math.min(a[0], b[0]), Math.max(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[1], b[1])]
  }
  const plinth = (r: Rect, e = 0.18) => { const [x0, x1, y0, y1] = [r[0] - e, r[1] + e, r[2] - e, r[3] + e]; if (!fine) { box(PL, r[0], r[1], r[2], r[3], -LIFT, 1, 'z-z+'); return } box(PL, x0, x1, y0, y1, -LIFT, 0.95, 'z-z+'); loft4(PL, [x0, x1, y0, y1], 0.95, [r[0], r[1], r[2], r[3]], 1.15) }
  const loft4 = (p: Part, a: Rect, z0: number, b: Rect, z1: number) => p.loft([a, b].map((q, i) => { const z = i ? z1 : z0; return [[q[0], q[2], z], [q[1], q[2], z], [q[1], q[3], z], [q[0], q[3], z]] as V3[] }))
  const win = (c: number, w: number, sill: number, top: number, o: Partial<Hole> = {}): Hole => ({ u: c, w, sill, top, fill: GL, depth: 0.3, sillPart: sill > 5 ? G : undefined, bars: bar && { v: 1, h: 2, part: bar }, ...o })
  const niche = (c: number, w: number, sill: number, top: number, back: Part = W): Hole => ({ u: c, w, sill, top, fill: back, depth: 0.18 })

  /** The ogee-hooded window of the galleries: hood with a green rim, side colonnettes, sill. */
  const koko = (F: Face, c: number) => {
    const u = F.at(c), P = F.P, ogee = (r: number, z: number, h: number): [number, number][] => [[-1, 0], [-0.94, 0.38], [-0.62, 0.7], [-0.2, 0.84], [0, 1], [0.2, 0.84], [0.62, 0.7], [0.94, 0.38], [1, 0]].map(([a, b]) => [u + a * r, z + b * h])
    if (!fine) { plate(G, P, [[u - 1.05, 11.2], [u + 1.05, 11.2], [u, 12.6]], 0, 0.25); return }
    const rim = ogee(1.08, 11.15, 1.5), inn = ogee(0.88, 11.15, 1.22)
    for (let i = 0; i < rim.length - 1; i++) { // a green rim round a white shell
      const [a, b, d, e] = [rim[i], rim[i + 1], inn[i + 1], inn[i]]
      G.quad(on(P, ...e, 0.3), on(P, ...d, 0.3), on(P, ...b, 0.3), on(P, ...a, 0.3))
      G.quad(on(P, ...a, 0.3), on(P, ...b, 0.3), on(P, ...b, 0), on(P, ...a, 0))
      T.quad(on(P, ...e, 0.12), on(P, ...d, 0.12), on(P, ...d, 0.3), on(P, ...e, 0.3))
    }
    for (const [a, b, c] of ears(inn)) T.tri(on(P, ...inn[a], 0.12), on(P, ...inn[b], 0.12), on(P, ...inn[c], 0.12))
    block(T, P, u - 1.12, u + 1.12, 10.95, 11.15, 0, 0.34)
    for (const s of [-1, 1]) { block(T, P, u + s * 0.86 - 0.09, u + s * 0.86 + 0.09, 8.5, 10.95, 0, 0.14, false); block(T, P, u + s * 0.86 - 0.15, u + s * 0.86 + 0.15, 9.4, 9.95, 0, 0.22) }
    block(T, P, u - 1.12, u + 1.12, 8.22, 8.5, 0, 0.26)
  }
  const kwin = (F: Face, c: number) => win(F.at(c), 1.05, 8.55, 10.55, { sillPart: undefined })
  /** A pair of half-columns with base and capital on the upper storey. */
  const pil = (F: Face, c: number, z0 = 7.2, z1 = 12.75) => {
    const u = F.at(c), P = F.P
    if (!fine) return
    block(T, P, u - 0.6, u + 0.6, z0, z0 + 1.15, 0, 0.3); block(T, P, u - 0.6, u + 0.6, z1 - 0.45, z1, 0, 0.32)
    for (const s of [-1, 1]) block(T, P, u + s * 0.28 - 0.2, u + s * 0.28 + 0.2, z0 + 1.15, z1 - 0.45, 0, 0.22, false)
  }
  /** Green string course with a white moulding under it. */
  const string = (F: Face, z: number, c0: number, c1: number) => {
    const a = F.at(c0), b = F.at(c1), u0 = Math.min(a, b), u1 = Math.max(a, b), P = F.P
    G.quad(on(P, u0, z, 0.32), on(P, u1, z, 0.32), on(P, u1, z + 0.25, 0), on(P, u0, z + 0.25, 0)); G.quad(on(P, u0, z - 0.08, 0.32), on(P, u1, z - 0.08, 0.32), on(P, u1, z, 0.32), on(P, u0, z, 0.32))
    if (!fine) return
    T.quad(on(P, u0, z - 0.3, 0), on(P, u1, z - 0.3, 0), on(P, u1, z - 0.08, 0.32), on(P, u0, z - 0.08, 0.32))
    for (const [u, s] of [[u0, -1], [u1, 1]]) { const q: V3[] = [on(P, u, z - 0.3, 0), on(P, u, z - 0.08, 0.32), on(P, u, z, 0.32), on(P, u, z + 0.25, 0)]; if (s < 0) q.reverse(); T.quad(q[3], q[2], q[1], q[0]) }
  }
  /** A stepped buttress against a face: from c0 to c1, `D` deep, with a steep lean-to roof from `ze` up to `zt`. */
  const buttress = (F: Face, c0: number, c1: number, D: number, ze: number, zt: number, steps = true) => {
    const a = F.at(c0), b = F.at(c1), u0 = Math.min(a, b), u1 = Math.max(a, b), P = F.P
    plinth(rect(F, u0, u1, -0.3, D))
    const st: [number, number, number][] = !fine ? [[1, ze, 0]] : steps ? [[1, 2.1, 0], [2.1, Math.min(6.9, ze - 1.4), 0.28], [Math.min(6.9, ze - 1.4), ze, 0.5]] : [[1, 2.1, 0], [2.1, ze, 0.28]]
    st.forEach(([z0, z1, e], i) => {
      block(W, P, u0 + e, u1 - e, z0, z1, 0, D - e, false)
      if (i) { const p = st[i - 1][2], o = 0.16; hip(G, rect(F, u0 + p - o, u1 - p + o, -0.1, D - p + o), z0 - 0.05, rect(F, u0 + e, u1 - e, -0.1, D - e), z0 + 0.32, 0.07, false) }
    })
    const e = st[st.length - 1][2], d = D - e, v0 = u0 + e, v1 = u1 - e, o = 0.24, k = (zt - ze) / d
    for (const [u, s] of [[v0, 0], [v1, 1]]) s ? W.tri(on(P, u, ze, d), on(P, u, ze, 0), on(P, u, zt, 0)) : W.tri(on(P, u, ze, 0), on(P, u, ze, d), on(P, u, zt, 0))
    const t: [number, number][] = [[0, zt], [d + o, ze - o * k]], w0 = v0 - o, w1 = v1 + o, h = 0.2
    if (!fine) { G.quad(on(P, u0, ze, D), on(P, u1, ze, D), on(P, u1, zt, 0), on(P, u0, zt, 0)); return }
    const Q = (u: number, i: number, up: number) => on(P, u, t[i][1] + up, t[i][0])
    G.quad(Q(w0, 1, h), Q(w1, 1, h), Q(w1, 0, h), Q(w0, 0, h)); G.quad(Q(w0, 0, 0.02), Q(w1, 0, 0.02), Q(w1, 1, 0.02), Q(w0, 1, 0.02))
    if (fine) G.quad(Q(w0, 1, 0.02), Q(w1, 1, 0.02), Q(w1, 1, h), Q(w0, 1, h)); G.quad(Q(w0, 0, 0.02), Q(w0, 1, 0.02), Q(w0, 1, h), Q(w0, 0, h)); G.quad(Q(w1, 1, 0.02), Q(w1, 0, 0.02), Q(w1, 0, h), Q(w1, 1, h))
    if (fine) for (let i = 1; i < 4; i++) { const u = w0 + ((w1 - w0) * i) / 4; for (const s of [-1, 1]) { const A = Q(u + s * 0.05, 1, h), B = Q(u + s * 0.05, 0, h), C = Q(u, 0, h + 0.09), E = Q(u, 1, h + 0.09); s < 0 ? G.quad(A, E, C, B) : G.quad(E, A, B, C) } }
  }

  // ---- the two gallery wings, mirrored: south (-1) and north (+1)
  const X0 = -19.4, X1 = 18.4, YO = 29.1, YI = 10.4, YE = 16.3, XE = 14.5, EAVE = 13.05
  for (const s of [-1, 1] as const) {
    const y = (v: number) => s * v, span = (a: number, b: number): [number, number] => (s < 0 ? [-b, -a] : [a, b])
    const wing: Rect = [X0, X1, ...span(YI, YO)]
    plinth([X0, X1, ...span(YE, YO)]); plinth([X0, XE, ...span(YI, YE)])
    // the long outer face, two storeys
    const L = face('y', y(YO), s, X0, X1), k = [-11.4, -4.7, 2.6, 8.3, 11.6]
    if (fine) {
      const low: Hole[] = [win(L.at(-13.9), 0.9, 4.1, 5.3, { head: 'flat' }), win(L.at(-10.6), 1.7, 1.15, 4.3, { fill: DR, sillPart: undefined, bars: undefined, frame: { w: 0.35, out: 0.18, part: T } }), win(L.at(-4.4), 0.95, 2.4, 4.1, { frame: { w: 0.18, out: 0.06, part: BR } }), win(L.at(2.8), 0.95, 2.4, 4.1), win(L.at(8.2), 0.95, 2.4, 4.1, { frame: { w: 0.18, out: 0.06, part: BR } }), win(L.at(s < 0 ? 10 : 9.8), s < 0 ? 1.5 : 1.3, 1.15, 4.3, { fill: DR, sillPart: undefined, bars: undefined, frame: { w: s < 0 ? 0.35 : 0.24, out: 0.18, part: T } }), win(L.at(12), 0.95, 2.4, 4.1, { frame: { w: 0.18, out: 0.06, part: BR } })]
      wall(W, L.P, 0, L.w, 1, 6.7, low, true); wall(W, L.P, 0, L.w, 6.7, 13, k.map((c) => kwin(L, c)), true)
      plate(BR, L.P, [[L.at(9.2), 4.9], [L.at(9.2), 6.2], [L.at(7.2), 6.2], [L.at(7.2), 4.9]], 0, 0.07)
    } else {
      wall(W, L.P, 0, L.w, 1, 13, [...k.map((c) => ({ u: L.at(c), w: 1.15, sill: 8.5, top: 10.6, fill: GL })), { u: L.at(s < 0 ? 10 : 9.8), w: s < 0 ? 1.7 : 1.4, sill: 1.2, top: 4.4, fill: DR }, { u: L.at(-10.6), w: 1.7, sill: 1.2, top: 4.4, fill: DR }], false)
    }
    for (const c of k) koko(L, c)
    for (const c of [-18.6, -14.3, -7.7, 1, 13.4, 17.6]) if (fine || Math.abs(c) > 14) pil(L, c)
    string(L, 6.75, X0, X1)
    // its buttresses: three deep ones south, five shallow ones north
    if (s < 0) { buttress(L, 4.3, 6.8, 3, 8.8, 12.5); buttress(L, -9, -6.4, 3, 8.8, 12.5) }
    else for (const [a, b] of [[1.8, 4.2], [10.9, 13.5], [15.7, 18.3], [-6.6, -4.3], [-19.3, -16.6]]) buttress(L, a, b, 1.75, 8.6, 11, false)
    // west end
    const WF = face('x', X0, -1, ...span(YI, YO)), at = (v: number) => WF.at(y(v)), kw = s > 0 ? 24.7 : 24.9
    if (fine) {
      wall(W, WF.P, 0, WF.w, 1, 6.7, [win(at(26.2), 1.2, 1.8, 3.9), win(at(23.1), 1.2, 1.8, 3.9), s > 0 ? win(at(12.7), 2, 1.15, 4.7, { fill: DR, sillPart: undefined, bars: { v: 3, h: 4, part: SB }, frame: { w: 0.4, out: 0.07, part: BR } }) : win(at(14.6), 1.3, 1.7, 4), niche(at(17.2), 1.6, 2.7, 4.6)], true)
      wall(W, WF.P, 0, WF.w, 6.7, 13, [kwin(WF, y(kw)), win(at(18.2), 0.8, 10.8, 12.4), win(at(14.8), 0.8, 10.8, 12.4), win(at(16.4), 0.75, 7.15, 8.1)], true)
    } else wall(W, WF.P, 0, WF.w, 1, 13, [{ u: at(kw), w: 1.15, sill: 8.5, top: 10.6, fill: GL }, { u: at(12.7), w: 1.9, sill: 1.2, top: 4.6, fill: s > 0 ? DR : GL }, { u: at(18.2), w: 0.9, sill: 10.7, top: 12.4, fill: GL }, { u: at(14.8), w: 0.9, sill: 10.7, top: 12.4, fill: GL }], false)
    koko(WF, y(kw)); string(WF, 6.75, ...span(YI, YO))
    for (const c of [28.3, 20.8, 11.1]) pil(WF, y(c))
    if (s > 0) { buttress(WF, 26.6, 29.3, 1.85, 5.7, 8.9, false); buttress(WF, 19.6, 22.7, 1.9, 5.7, 8.9, false) }
    else { buttress(WF, -13.2, -10.45, 3.1, 7.7, 10.6, false); buttress(WF, -19.4, -16.2, 3.2, 7.7, 10.6, false) }
    // east end
    const EF = face('x', X1, 1, ...span(YE, YO)), et = (v: number) => EF.at(y(v))
    const bw = win(et(18.9), 1.25, 8.5, 10.7, { frame: { w: 0.42, out: 0.08, part: BR } })
    if (fine) { wall(W, EF.P, 0, EF.w, 1, 6.7, [], true); wall(W, EF.P, 0, EF.w, 6.7, 13, [kwin(EF, y(24.9)), bw], true); for (const [a, b] of [[17.2, 17.85], [19.95, 20.6]]) block(BR, EF.P, Math.min(et(a), et(b)), Math.max(et(a), et(b)), 8.4, 9.5, 0, 0.08); block(BR, EF.P, Math.min(et(22), et(23.6)), Math.max(et(22), et(23.6)), 4.9, 6.2, 0, 0.08) }
    else { wall(W, EF.P, 0, EF.w, 1, 13, [{ u: et(24.9), w: 1.15, sill: 8.5, top: 10.6, fill: GL }], false); wall(BR, { ...EF.P, o: on(EF.P, 0, 0, 0.12) }, et(18.9) - 1.05, et(18.9) + 1.05, 8.3, 11.2, [{ u: et(18.9), w: 1.2, sill: 8.5, top: 10.7, fill: GL }], false); block(BR, EF.P, et(18.9) - 1.05, et(18.9) + 1.05, 8.3, 11.2, 0, 0.12) }
    koko(EF, y(24.9)); pil(EF, y(21.2)); string(EF, 6.75, ...span(YE, YO))
    // inner faces: over the west gallery, and beside the apses
    const IN = face('y', y(YI), -s as 1 | -1, X0, -12), I2 = face('y', y(YE), -s as 1 | -1, XE, X1), I3 = face('x', XE, 1, ...span(YI, YE))
    wall(W, IN.P, 0, IN.w, 1, 13, fine ? [win(IN.at(-16.4), 0.8, 10, 11.6)] : [], fine); wall(W, I2.P, 0, I2.w, 1, 13, [], fine); wall(W, I3.P, 0, I3.w, 1, 13, [], fine)

    // cornice and roofs: a low roof, a white attic on it, the long outer slope, drum boxes
    const ring = (r: Rect): [number, number][] => [[r[0], r[2]], [r[1], r[2]], [r[1], r[3]], [r[0], r[3]]]
    const main: Rect = [X0, X1, ...span(YE - 0.02, YO)], inner: Rect = [X0, XE, ...span(YI, YE)]
    if (fine) for (const r of [main, inner]) mould(T, ring(r), [[0, 12.45], [0.14, 12.5], [0.14, 12.75], [0.42, EAVE]])
    const grow = (r: Rect, e: number): Rect => [r[0] - e, r[1] + e, r[2] - e, r[3] + e]
    hip(G, grow(main, 0.55), EAVE, grow(main, -1.6), 13.75, 0.12); hip(G, grow(inner, 0.55), EAVE, grow(inner, -1.4), 13.7, 0.12)
    const attic: Rect = [-18.7, 16.5, ...span(16.2, 23.2)], low: Rect = [-18.7, 14.2, ...span(11, 16.4)]
    box(W, ...attic, 13.2, 14.35, 'z-z+'); if (fine) mould(T, ring(attic), [[0, 14.05], [0.22, 14.35]])
    hip(G, grow(attic, 0.35), 14.35, [-14, 12, ...span(17.5, 19.5)], 15.45, 0.1)
    box(W, ...low, 13.2, 14.15, 'z-z+'); hip(G, grow(low, 0.3), 14.15, [-14, 12, ...span(14.3, 16.3)], 15.1, 0.1)
    // the outer slope from the eave up to the attic
    const zb = fine ? 14.75 : 14.5, ya = y(29.2), yb = y(22.9), xa = -18.2, xb = 15.9, q: V3[] = [[xa, ya, 13.3], [xb, ya, 13.3], [xb, yb, zb], [xa, yb, zb]]
    s < 0 ? G.quad(q[0], q[1], q[2], q[3]) : G.quad(q[1], q[0], q[3], q[2])
    for (const x of [xa, xb]) { const a: V3 = [x, ya, 13.3], b: V3 = [x, yb, 13.3], c: V3 = [x, yb, zb]; (x === xb) === (s < 0) ? W.tri(a, b, c) : W.tri(b, a, c) }
    // the box under the side drum
    const bx: Rect = [-8.1, 2.3, ...span(18, 28.4)]
    box(W, ...bx, 13.2, 15.05, 'z-z+'); hip(G, grow(bx, 0.3), 15.05, [-6.5, 0.7, ...span(20.2, 26.4)], 15.7, 0.08)

    // stepped gables with volutes on the east and west faces, and the corner turrets
    for (const e of [-1, 1] as const) {
      const x = e > 0 ? X1 - 0.05 : X0 + 0.05, c = y(e > 0 ? 25.85 : 24.3), F = face('x', x, e, c - 3.4, c + 3.4), P = F.P, m = 3.4, th = -0.7
      const body: [number, number][] = !fine ? [[m - 1.75, 13.2], [m + 1.75, 13.2], [m + 1.75, 15.65], [m - 1.75, 15.65]] : [[m - 2.45, 13.2], [m + 2.45, 13.2], [m + 2.35, 13.9], [m + 1.75, 14.2], [m + 1.6, 15.65], [m - 1.6, 15.65], [m - 1.75, 14.2], [m - 2.35, 13.9]]
      const back: Plane = { o: on(P, 6.8, 0, th), u: [-P.u[0], -P.u[1], 0], n: [-P.n[0], -P.n[1], 0] }
      plate(W, P, body, th, 0); for (const [i, j, l] of ears(body)) W.tri(on(P, ...body[i], th), on(P, ...body[l], th), on(P, ...body[j], th))
      // pediment
      const top = e > 0 ? 17 : 17.6, ped: [number, number][] = [[m - 1.95, 15.58], [m + 1.95, 15.58], [m, top]]
      plate(T, P, ped, th - 0.1, 0.18); T.tri(on(P, ...ped[1], th - 0.1), on(P, ...ped[0], th - 0.1), on(P, ...ped[2], th - 0.1))
      T.quad(on(P, m - 1.95, 15.58, th - 0.1), on(P, m + 1.95, 15.58, th - 0.1), on(P, m + 1.95, 15.58, 0.18), on(P, m - 1.95, 15.58, 0.18))
      for (const d of [-1, 1]) { // its two green roof leaves
        const A: [number, number] = [m + d * 2.2, 15.55], B: [number, number] = [m, top + 0.12], C: [number, number] = [m, top + 0.3], D: [number, number] = [m + d * 2.2, 15.72], o = 0.34, i = th - 0.25
        const f = (a: V3, b: V3, g: V3, h: V3) => (d < 0 ? G.quad(a, b, g, h) : G.quad(d1(b), d1(a), d1(h), d1(g))), d1 = (v: V3) => v
        f(on(P, ...A, o), on(P, ...B, o), on(P, ...C, o), on(P, ...D, o)); f(on(P, ...B, i), on(P, ...A, i), on(P, ...D, i), on(P, ...C, i))
        f(on(P, ...D, o), on(P, ...C, o), on(P, ...C, i), on(P, ...D, i)); f(on(P, ...B, o), on(P, ...A, o), on(P, ...A, i), on(P, ...B, i)); f(on(P, ...A, i), on(P, ...A, o), on(P, ...D, o), on(P, ...D, i))
      }
      if (fine) { // a quatrefoil in its frame, scrolls at the foot
        const quat = (r: number): [number, number][] => Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6, k = r * (i % 3 ? 0.92 : 0.74); return [m + k * Math.cos(a), 14.6 + k * Math.sin(a)] })
        const o = quat(0.98), n = quat(0.7)
        o.forEach((a, i) => { const j = (i + 1) % 12; T.quad(on(P, ...n[i], 0.14), on(P, ...a, 0.14), on(P, ...o[j], 0.14), on(P, ...n[j], 0.14)); T.quad(on(P, ...a, 0.14), on(P, ...a, 0), on(P, ...o[j], 0), on(P, ...o[j], 0.14)); T.quad(on(P, ...n[i], 0), on(P, ...n[i], 0.14), on(P, ...n[j], 0.14), on(P, ...n[j], 0)) })
        for (const d of [-1, 1]) { block(T, P, m + d * 1.42 - 0.17, m + d * 1.42 + 0.17, 13.3, 15.55, 0, 0.14); const k = Array.from({ length: 8 }, (_, i) => [m + d * 2.12 + 0.3 * Math.cos(i * Math.PI / 4), 13.75 + 0.3 * Math.sin(i * Math.PI / 4)] as [number, number]); plate(T, P, k, 0, 0.13) }
      }
      // the gilded sun
      const sx = x + e * -0.3, sy = c, zz = top + 0.25
      block(AU, F.P, m - 0.05, m + 0.05, zz, zz + 0.75, -0.35, -0.25); AU.quad(on(P, m + 0.05, zz, -0.35), on(P, m - 0.05, zz, -0.35), on(P, m - 0.05, zz + 0.75, -0.35), on(P, m + 0.05, zz + 0.75, -0.35))
      const N = fine ? 12 : 2, star = (i: number, r: number): [number, number] => [m + r * Math.cos((i * Math.PI) / N), zz + 1.05 + r * Math.sin((i * Math.PI) / N)]
      for (let i = 0; i < N * 2; i++) { const a = star(i, i % 2 ? 0.34 : 0.72), b = star(i + 1, i % 2 ? 0.72 : 0.34), z: [number, number] = [m, zz + 1.05]; AU.tri(on(P, ...z, -0.2), on(P, ...a, -0.3), on(P, ...b, -0.3)); AU.tri(on(P, ...z, -0.4), on(P, ...b, -0.3), on(P, ...a, -0.3)) }
      // turret on the outer corner
      const tx = e > 0 ? 17.5 : -18.5, ty = y(28.35), r: Rect = [tx - 0.62, tx + 0.62, ty - 0.62, ty + 0.62]
      box(W, ...r, 13.1, 14.95, 'z-z+'); if (fine) { mould(T, ring(r), [[0, 14.65], [0.14, 14.75], [0.14, 14.95]]); mould(T, ring(r), [[0.12, 13.1], [0.12, 13.55], [0, 13.6]]) }
      hip(G, grow(r, 0.26), 14.95, [tx, tx, ty, ty], 15.85, 0.06, false)
      if (fine) { lathe(AU, [tx, ty], [[0.05, 15.75], [0.05, 16]], 5); lathe(AU, [tx, ty], [[0, 15.95], [0.19, 16.2], [0, 16.45]], 8, true) }
    }
  }
  // the south-east bastion
  {
    const A: Rect = [15.4, 20.95, -31.9, -26.45], g = (e: number): Rect => [A[0] + e, A[1] - e, A[2] + e, A[3] - e]
    plinth(A)
    for (const [e, z0, z1] of [[0, 1, 2.15], [0.3, 2.15, 6.7], [0.62, 6.7, 9]]) box(W, ...g(e), z0, z1, 'z-z+')
    hip(G, g(-0.18), 2.1, g(0.3), 2.8, 0.08, false); hip(G, g(0.12), 6.65, g(0.62), 7.15, 0.08, false)
    if (fine) mould(T, [[g(0.3)[0], g(0.3)[2]], [g(0.3)[1], g(0.3)[2]], [g(0.3)[1], g(0.3)[3]], [g(0.3)[0], g(0.3)[3]]], [[0, 6.3], [0.1, 6.35], [0.1, 6.65]])
    const o = g(0.2), t: Rect = [15.8, 18.35, -29.05, -26.9]
    hip(G, o, 8.9, t, 12.35, 0.1)
    if (fine) for (let i = 1; i < 9; i++) { // standing seams
      const f = i / 9, L = (a: number, b: number) => a + (b - a) * f
      const seam = (a: V3, b: V3, u: V3, n: V3) => { for (const s of [-1, 1]) { const p = V(a, u, s * 0.05), q = V(b, u, s * 0.05), r = V(b, n, 0.09), w = V(a, n, 0.09); s < 0 ? G.quad(p, w, r, q) : G.quad(w, p, q, r) } }
      seam([L(o[0], o[1]), o[2], 9], [L(t[0], t[1]), t[2], 12.35], [1, 0, 0], unit([0, -3.4, 2.6])); seam([o[1], L(o[2], o[3]), 9], [t[1], L(t[2], t[3]), 12.35], [0, 1, 0], unit([3.4, 0, 2.6]))
    }
  }
  // the north-east pair of buttresses, over the east face
  { const F = face('x', X1, 1, YE, YO); buttress(F, 21.3, 23.6, 2.5, 6.9, 10, false); buttress(F, 26, 28.6, 2.5, 6.9, 10, false) }

  // ---- the core: walls, flat green roof, barrel vaults with arched gables
  plinth([-13, 15, -10.4, 10.4])
  box(W, -13, 17, -10.5, 10.5, 1, 14.05, 'z-z+x-'); hip(G, [-13.35, 17.3, -11.2, 11.2], 14.05, [-9, 12, -7, 7], 14.75, 0.12)
  const HW = 5.35, SP = 14.25, CR = 18, R = (HW * HW + (CR - SP) ** 2) / (2 * (CR - SP)), arch = (v: number, e = 0) => CR - R + Math.sqrt(Math.max(0, (R + e) ** 2 - v * v)), ns = fine ? 12 : 6
  const vs = (e: number) => Array.from({ length: ns + 1 }, (_, i) => -(HW + e) + (2 * (HW + e) * i) / ns)
  const barrel = (ax: 'x' | 'y', c: number, a: number, b: number) => {
    const at = (l: number, v: number, z: number): V3 => (ax === 'x' ? [l, c + v, z] : [c + v, l, z]), q = vs(0.05), nn = (v: number): V3 => { const s = v / R, k = Math.sqrt(1 - s * s); return ax === 'x' ? [0, s, k] : [s, 0, k] }
    for (let i = 0; i < ns; i++) { const [v, w] = [q[i], q[i + 1]], A = at(a, v, arch(v)), B = at(b, v, arch(v)), C = at(b, w, arch(w)), D = at(a, w, arch(w)); G.tri(A, B, C, undefined, undefined, undefined, [nn(v), nn(v), nn(w)]); G.tri(A, C, D, undefined, undefined, undefined, [nn(v), nn(w), nn(w)]) }
  }
  barrel('x', 0, -13.3, 14.4); barrel('y', 6, -15.8, 15.8)
  /** An arched gable 0.5 m thick, its rim 0.3 m over the vault. */
  const gable = (F: Face, foot: number, holes: Hole[]) => {
    const m = F.w / 2, e = 0.3, z = (u: number) => { const t = Math.max(0, Math.min(ns, ((u - m + HW + e) * ns) / (2 * (HW + e)))), i = Math.min(ns - 1, Math.floor(t + 1e-9)), g = (j: number) => arch(Math.min(HW + e, Math.abs(-(HW + e) + (2 * (HW + e) * j) / ns)), e); return g(i) + (g(i + 1) - g(i)) * (t - i) }, zz = (u: number) => Math.max(foot, z(u))
    wall(W, F.P, 0, F.w, foot, zz, holes, fine)
    const q = vs(e).map((v) => v + m)
    for (let i = 0; i < ns; i++) { const a = q[i], b = q[i + 1]; T.quad(on(F.P, a, z(a), 0), on(F.P, b, z(b), 0), on(F.P, b, z(b), -0.5), on(F.P, a, z(a), -0.5)); W.quad(on(F.P, b, SP - 0.4, -0.5), on(F.P, a, SP - 0.4, -0.5), on(F.P, a, z(a), -0.5), on(F.P, b, z(b), -0.5)) }
    for (const [u, s] of [[0, 1], [F.w, -1]]) { const a = [on(F.P, u, foot, -0.5), on(F.P, u, foot, 0), on(F.P, u, zz(u), 0), on(F.P, u, zz(u), -0.5)] as [V3, V3, V3, V3]; s > 0 ? W.quad(...a) : W.quad(a[1], a[0], a[3], a[2]) }
    if (fine) { // the archivolt
      const w = 0.42
      for (let i = 0; i < ns; i++) { const a = vs(e)[i] + m, b = vs(e)[i + 1] + m, k = (HW + e - w) / (HW + e), ai = m + (a - m) * k, bi = m + (b - m) * k, zi = (u: number) => arch(Math.abs(u - m), e - w); T.quad(on(F.P, ai, zi(ai), 0.14), on(F.P, bi, zi(bi), 0.14), on(F.P, b, z(b), 0.14), on(F.P, a, z(a), 0.14)); T.quad(on(F.P, bi, zi(bi), 0.14), on(F.P, ai, zi(ai), 0.14), on(F.P, ai, zi(ai), 0), on(F.P, bi, zi(bi), 0)); T.quad(on(F.P, a, z(a), 0.14), on(F.P, b, z(b), 0.14), on(F.P, b, z(b), 0), on(F.P, a, z(a), 0)) }
    }
  }
  const GW = face('x', -13.75, -1, -HW - 0.3, HW + 0.3), big = win(GW.w / 2, 4.2, 10.1, 15.2, { frame: { w: 0.5, out: 0.16, part: T }, bars: bar && { v: 4, h: 4, part: bar }, depth: 0.32 })
  gable(GW, 8.2, [big])
  if (fine) for (const u of [0.55, GW.w - 0.55]) block(T, GW.P, u - 0.55, u + 0.55, 8.4, 14.15, 0, 0.16)
  if (fine) for (let i = 0; i < 7; i++) { // the bare brick arch over the great window
    const P = GW.P, m = GW.w / 2, a = 0.5 + (i * (Math.PI - 1)) / 7, b = 0.5 + ((i + 1) * (Math.PI - 1)) / 7, q = (r: number, t: number, d: number) => on(P, m + r * Math.cos(t), 12.75 + r * Math.sin(t), d), A = 3.55, B = 4.1
    BR.quad(q(A, a, 0.07), q(B, a, 0.07), q(B, b, 0.07), q(A, b, 0.07)); BR.quad(q(B, a, 0.07), q(B, a, 0), q(B, b, 0), q(B, b, 0.07)); BR.quad(q(A, a, 0), q(A, a, 0.07), q(A, b, 0.07), q(A, b, 0))
    if (i === 0) BR.quad(q(A, a, 0), q(B, a, 0), q(B, a, 0.07), q(A, a, 0.07)); if (i === 6) BR.quad(q(B, b, 0), q(A, b, 0), q(A, b, 0.07), q(B, b, 0.07))
  }
  gable(face('x', 14.9, 1, -HW - 0.3, HW + 0.3), 13.6, [])
  for (const s of [-1, 1] as const) gable(face('y', s * 16.2, s, 6 - HW - 0.3, 6 + HW + 0.3), 14.2, [])
  // the recessed west front over the gallery
  const CW = face('x', -13, -1, -10.4, 10.4)
  wall(W, CW.P, 0, CW.w, 8, 14.05, fine ? [win(CW.at(7.9), 1.15, 8.6, 11.4), win(CW.at(-7.9), 1.15, 8.6, 11.4)] : [{ u: CW.at(7.9), w: 1.2, sill: 8.7, top: 11.4, fill: GL }, { u: CW.at(-7.9), w: 1.2, sill: 8.7, top: 11.4, fill: GL }], fine)
  for (const v of [9.95, -9.95]) block(W, CW.P, CW.at(v) - 0.4, CW.at(v) + 0.4, 8, 14, 0, 0.43)

  // ---- the west gallery: one storey, arcaded, with the glazed porch
  const WG = face('x', X0 + 0.05, -1, -10.4, 10.4), bays = [8.2, 4.5, 0.9, -2.8, -6.5]
  plinth([X0 + 0.05, -13, -10.4, 10.4], 0.12)
  wall(W, WG.P, 0, WG.w, 1, 6, bays.filter((_, i) => i !== 2).map((c) => win(WG.at(c), 1.5, 1.6, 4.3, { bars: bar && { v: 2, h: 4, part: bar } })), fine)
  if (fine) for (const c of bays) { // an arch on pilasters
    const u = WG.at(c), ring = (r0: number, r1: number, z: number, d: number) => { for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 8, b = ((i + 1) * Math.PI) / 8, q = (r: number, t: number, e: number) => on(WG.P, u + r * Math.cos(t), z + r * Math.sin(t), e); T.quad(q(r0, a, d), q(r1, a, d), q(r1, b, d), q(r0, b, d)); T.quad(q(r1, a, d), q(r1, a, 0), q(r1, b, 0), q(r1, b, d)); T.quad(q(r0, a, 0), q(r0, a, d), q(r0, b, d), q(r0, b, 0)) } }
    ring(1.52, 1.8, 3.85, 0.22)
    for (const s of [-1, 1]) { block(T, WG.P, u + s * 1.66 - 0.16, u + s * 1.66 + 0.16, 1.15, 3.85, 0, 0.22); }
  }
  mould(T, [[X0 + 0.05, -10.4], [-13, -10.4], [-13, 10.4], [X0 + 0.05, 10.4]], [[0, 5.7], [0.3, 6]])
  { const y0 = -10.75, y1 = 10.75, xa = X0 - 0.45, xb = -12.98, z0 = 6, z1 = 8.45, t = 0.14
    G.quad([xa, y0, z0], [xb, y0, z0], [xb, y0, z1], [xa, y0, z0 + t]); G.quad([xb, y1, z0], [xa, y1, z0], [xa, y1, z0 + t], [xb, y1, z1])
    G.quad([xa, y1, z0 + t], [xa, y0, z0 + t], [xb, y0, z1], [xb, y1, z1]); G.quad([xa, y0, z0], [xa, y1, z0], [xb, y1, z0], [xb, y0, z0]); G.quad([xa, y1, z0], [xa, y0, z0], [xa, y0, z0 + t], [xa, y1, z0 + t])
    if (fine) for (let i = 1; i < 16; i++) { const y = y0 + ((y1 - y0) * i) / 16, n = unit([-(z1 - z0 - t), 0, xb - xa]); for (const s of [-1, 1]) { const a: V3 = [xa, y + s * 0.05, z0 + t], b: V3 = [xb, y + s * 0.05, z1], c = V([xb, y, z1], n, 0.09), d = V([xa, y, z0 + t], n, 0.09); s < 0 ? G.quad(a, b, c, d) : G.quad(b, a, d, c) } } }
  { const F = face('x', X0, -1, -0.75, 2.55), P = F.P, d = 1.9
    plinth([X0 - d, X0, -0.75, 2.55], 0.05)
    block(fine ? T : W, P, 0, F.w, 1, 3.35, 0, d)
    const pane = (Q: Plane, a: number, b: number, k: number, fill: Part) => { if (!fine) k = 1; for (let i = 0; i < k; i++) block(fill, Q, a + ((b - a) * i) / k + 0.09, a + ((b - a) * (i + 1)) / k - 0.09, 1.3, 3.05, 0, 0.07) }
    pane({ ...P, o: on(P, 0, 0, d) }, 0.05, 1.05, 2, GL); pane({ ...P, o: on(P, 0, 0, d) }, 2.25, 3.25, 2, GL); pane({ ...P, o: on(P, 0, 0, d) }, 1.05, 2.25, 2, DR)
    const S1 = face('y', -0.75, -1, X0 - d, X0), S2 = face('y', 2.55, 1, X0 - d, X0); pane(S1.P, 0.05, d - 0.05, 3, GL); pane(S2.P, 0.05, d - 0.05, 3, GL)
    hip(G, [X0 - d - 0.25, X0 + 0.1, -1, 2.8], 3.35, [X0 - 0.3, X0 + 0.1, 0.5, 1.3], 4.7, 0.1) }

  // ---- the apses
  type Band = { z0: number; z1: number; brick: number[]; holes: (i: number) => Hole[] }
  /** A many-sided apse on the east wall: facets over the half circle, storeys as bands, a swept half-cone roof. */
  const apse = (c: [number, number], r: number, k: number, bands: Band[], ze: number, apex: V3, over: number, trimBand = 0) => {
    if (!fine) k = k > 5 ? 4 : 5
    const A = (i: number) => -Math.PI / 2 + (i * Math.PI) / k, pt = (i: number, e = 0): [number, number] => [c[0] + (r + e) * Math.cos(A(i)), c[1] + (r + e) * Math.sin(A(i))], sd = 2 * r * Math.sin(Math.PI / k / 2)
    const back = c[0] - 1.5, ring = (e: number): [number, number][] => [[back, c[1] - r - e], ...Array.from({ length: k + 1 }, (_, i) => pt(i, e)), [back, c[1] + r + e]]
    const R3 = (e: number, z: number): V3[] => ring(e).map(([a, b]) => [a, b, z])
    PL.loft(fine ? [R3(0.2, -LIFT), R3(0.2, 0.95), R3(0, 1.15)] : [R3(0, -LIFT), R3(0, 1)])
    for (let i = 0; i < k; i++) { const P = plane([...pt(i), 0], [...pt(i + 1), 0]); for (const b of bands) wall(b.brick.includes(i) ? BR : W, P, 0, sd, b.z0, b.z1, b.holes(i).map((h) => ({ ...h, u: sd / 2 })), fine, 3) }
    for (const [a, b] of [[ring(0)[0], pt(0)], [pt(k), ring(0)[k + 2]]]) W.quad([...a, 1], [...b, 1], [...b, ze], [...a, ze])
    const mo = R3(0, ze - 0.45), m2 = R3(over - 0.1, ze); if (fine) T.loft([mo, m2])
    const e0 = R3(over, ze), prof: [number, number][] = fine ? [[1, 0.1 / (apex[2] - ze)], [0.86, 0.17], [0.7, 0.36], [0.52, 0.6], [0.3, 0.83], [0, 1]] : [[1, 0], [0.55, 0.55], [0, 1]]
    const lv = prof.map(([f, t]) => e0.map((q) => [apex[0] + (q[0] - apex[0]) * f, apex[1] + (q[1] - apex[1]) * f, ze + (apex[2] - ze) * t] as V3))
    G.cap(e0, false); if (fine) G.loft([e0, lv[0]])
    for (let j = 0; j < lv.length - 1; j++) for (let i = 0; i < e0.length; i++) { const n = (i + 1) % e0.length; f0(G, lv[j][i], lv[j][n], lv[j + 1][n], lv[j + 1][i]) }
    if (trimBand && fine) for (let i = 0; i < k; i++) { const P = plane([...pt(i), 0], [...pt(i + 1), 0]); for (let j = 0; j < 4; j++) { const u = (sd * (j + 0.5)) / 4, w = sd / 10; plate(T, P, [[u - w, trimBand], [u, trimBand - 0.65], [u + w, trimBand]], 0, 0.1) } }
    return { pt, A }
  }
  const lo = (w: number, z0: number, z1: number, o: Partial<Hole> = {}) => win(0, w, z0, z1, o), ni = (w: number, z0: number, z1: number, b?: Part) => niche(0, w, z0, z1, b)
  for (const s of [-1, 1] as const) {
    apse([15.2, s * 12.6], 3.75, 7, fine
      ? [{ z0: 1, z1: 4.1, brick: [2, 4], holes: (i) => (i === 3 ? [lo(1, 1.6, 3.5)] : []) }, { z0: 4.1, z1: 7.6, brick: [2, 3], holes: (i) => (i > 0 && i < 6 ? [ni(0.95, 4.4, 5.5)] : []) }, { z0: 7.6, z1: 10.2, brick: [], holes: (i) => (i === 3 ? [lo(0.65, 7.9, 8.8)] : i > 0 && i < 6 ? [ni(0.95, 7.8, 9.1)] : []) }]
      : [{ z0: 1, z1: 7.6, brick: [1], holes: () => [] }, { z0: 7.6, z1: 10.2, brick: [], holes: () => [] }], 10.2, [14.3, s * 12.4, 12], 0.45)
    apse([15.4, s * 6.6], 3.95, 7, fine
      ? [{ z0: 1, z1: 3.9, brick: [2, 3, 4], holes: (i) => (i === 3 ? [lo(1, 1.5, 3.4)] : []) }, { z0: 3.9, z1: 6.6, brick: [2, 3, 4], holes: (i) => (i > 0 && i < 6 ? [ni(1, 4.2, 5.4)] : []) }, { z0: 6.6, z1: 9.1, brick: [], holes: (i) => (i === 3 ? [lo(0.95, 6.9, 8.6)] : i > 0 && i < 6 ? [ni(1, 7, 8.4)] : []) }, { z0: 9.1, z1: 11.2, brick: [], holes: (i) => (i > 0 && i < 6 ? [ni(0.95, 9.3, 10.5)] : []) }]
      : [{ z0: 1, z1: 7, brick: [1, 2], holes: (i) => (i === 2 ? [lo(1.1, 1.5, 3.4)] : []) }, { z0: 7, z1: 11.2, brick: [], holes: (i) => (i === 2 ? [lo(1, 7.1, 8.7)] : []) }], 11.2, [14.4, s * 6.6, 13.2], 0.45)
    // the flat buttresses beside the middle apse
    { const F = face('x', 18, 1, s < 0 ? -7.2 : 5, s < 0 ? -5 : 7.2); buttress(F, s < 0 ? -7.2 : 5, s < 0 ? -5 : 7.2, 4, 7.4, 9.6, false) }
    // two small round chapels with onion roofs, joined by a low link
    for (const [cy, r] of [[s * 23.7, 1.95], [s * 18.3, 2.05]]) {
      if (s > 0 && cy > 20) continue // north: only the inner one shows between the buttresses
      const c: [number, number] = [18.3, cy], k = fine ? 10 : 6, q = ngon(c, r, k, 0), sd = 2 * r * Math.sin(Math.PI / k)
      lathe(PL, c, fine ? [[r + 0.18, -LIFT], [r + 0.18, 0.95], [r, 1.15]] : [[r, -LIFT], [r, 1]], k)
      for (let i = 0; i < k; i++) { const a = (i * 2 * Math.PI) / k; if (Math.cos(a) < -0.3) continue; wall(W, plane(q[i], q[(i + 1) % k]), 0, sd, 1, 3.3, i === 0 && s < 0 ? [{ ...lo(0.7, 1.75, 2.85), u: sd / 2 }] : [], fine, 5) }
      if (fine) lathe(T, c, [[r, 3], [r + 0.22, 3.3]], k); lathe(G, c, [[r * 0.9, 3.3], [r + 0.38, 3.28], [r + 0.38, 3.38]].slice(0, fine ? 3 : 2) as [number, number][], k)
      lathe(G, c, thin([[r + 0.38, fine ? 3.38 : 3.28], [r + 0.08, 3.85], [r + 0.02, 4.4], [r * 0.72, 5.05], [0.28, 5.5], [0.09, 5.75], [0.13, 5.95], [0, 6.1]], fine ? 7 : 3), k)
    }
    const l = s < 0 ? [-22.4, -19.6] : [19.6, 21.4]
    box(W, 18.3, 19.6, l[0], l[1], 1, 3.1, 'z-z+x-'); plinth([18.3, 19.6, l[0], l[1]], 0.15); hip(G, [18.3, 19.95, l[0] - 0.3, l[1] + 0.3], 3.1, [18.3, 18.5, l[0], l[1]], 4.5, 0.1)
  }
  const mid = apse([16.2, 0], 6.15, 5, fine
    ? [{ z0: 1, z1: 2.6, brick: [], holes: () => [] }, { z0: 2.6, z1: 6.4, brick: [1, 2, 3], holes: (i) => (i > 0 && i < 4 ? [lo(1.6, 2.8, 5.95, { frame: { w: 0.3, out: 0.1, part: BR }, bars: bar && { v: 2, h: 4, part: bar } })] : []) }, { z0: 6.4, z1: 9.5, brick: [1, 2, 3], holes: (i) => (i > 0 && i < 4 ? [{ ...ni(1.7, 6.9, 8.95, BR), frame: { w: 0.28, out: 0.1, part: BR } }] : []) }, { z0: 9.5, z1: 13.3, brick: [], holes: (i) => [{ ...ni(1.9, 9.7, 11.3, BR), sillPart: G }] }]
    : [{ z0: 1, z1: 2.6, brick: [], holes: () => [] }, { z0: 2.6, z1: 9.5, brick: [1, 2, 3], holes: (i) => (i > 0 && i < 4 ? [lo(1.7, 2.8, 6)] : []) }, { z0: 9.5, z1: 13.3, brick: [], holes: (i) => [lo(1.9, 9.7, 11.3, { fill: BR })] }], 13.3, [14.92, 0, 17.2], 0.6, 12.95)
  if (fine) for (let i = 0; i <= 5; i++) { // half-columns with green caps between the upper niches
    const c = mid.pt(i); lathe(T, c, [[0.2, 9.5], [0.2, 11.9], [0.34, 12.35]], 6, true); lathe(G, c, [[0, 12.35], [0.46, 12.35], [0, 12.95]], 4, false, mid.A(i))
  }

  // ---- the nineteen domes
  const pear = (s: number, at: [number, number], ev: number, r: number, order: boolean, base: number, wn: [number, number]) => {
    const f = r / 4.85, z = (h: number) => ev + h * (27.35 - ev) / 6.35
    baroqueDome(M, { at, sides: 8, drum: { r: r * 0.925, z0: base, z1: ev, window: { w: 1.12, sill: wn[0], top: wn[1], bars: [1, 2], faces: s > 0 ? [0, 1, 2, 3, 4, 7] : [0, 1, 4, 5, 6, 7] }, order: order ? 'pilaster' : undefined, cornice: [0.35 * f, 0.95] },
      dome: [[r, ev], [r * 0.835, z(0.6)], [r * 0.745, z(1.3)], [r * 0.755, z(2.2)], [r * 0.7, z(3.2)], [r * 0.53, z(4.35)], [r * 0.345, z(5.4)], [1.3, z(6.3)]],
      lantern: { r: 1.24, z0: 27.3, z1: 29.3, eave: 1.68, n: 10 }, cap: [[1, 29.4], [0.98, 29.75], [1.17, 30.35], [1.2, 30.9], [0.95, 31.45], [0.45, 31.85], [0.17, 32.3], [0.08, 33.4]], cross: { ball: 0.29, z: 33.6, top: 36.7 } }, fine)
  }
  for (const s of [-1, 1]) {
    pear(s, [11.7, s * 17.9], 20.95, 4.85, false, 10.1, [15.95, 18.6]); pear(s, [-2.9, s * 23.3], 20.65, 5.2, true, 14.8, [16.1, 18.85]); pear(s, [-14.1, s * 16.4], 20.35, 4.75, false, 13.4, [15.9, 18.55])
    for (const [x, z0, sill] of [[12.7, 11.5, 13.3], [-1, 14, 16]]) baroqueDome(M, { at: [x, s * 7.05], sides: 8, drum: { r: 3.1, z0, z1: 19.6, window: { w: 1, sill, top: 17.75, bars: [1, x > 0 ? 4 : 2], faces: x > 0 ? [0, 1, 2, 3, 5, 6, 7] : s > 0 ? [0, 1, 2, 3, 4] : [0, 4, 5, 6, 7] }, order: x > 0 ? 'column' : undefined, cornice: [0.32, 0.85] },
      dome: [[3.62, 19.55], [3.25, 20.1], [2.95, 20.8], [2.45, 21.6], [1.75, 22.35], [1.15, 22.85]], lantern: { r: 1.1, z0: 22.85, z1: 24.6, eave: 1.42, n: 6 }, cap: [[1.05, 24.72], [0.62, 25.3], [0.38, 26.1], [0.2, 27.1], [0.08, 27.9]], cross: { ball: 0.2, z: 28.05, top: 29.45, star: true } }, fine)
    for (const [x, y, ev, z0] of [[-6.5, 7.3, 16.5, 13.8], [-6.7, 12.5, 16.5, 13.8], [-1, 12.7, 16.5, 13.8], [12.6, 11.9, 15.3, 10.5]]) baroqueDome(M, { at: [x, s * y], sides: 8, drum: { r: 2.42, z0, z1: ev, window: fine ? { w: 0.85, sill: x > 0 ? 11.9 : 14.85, top: x > 0 ? 13.9 : 15.75, faces: x > 0 ? (s > 0 ? [0, 1] : [0, 7]) : s > 0 ? [3, 4] : [4, 5] } : undefined, cornice: [0.2, 0.5] },
      dome: [[2.78, ev], [2.42, ev + 0.45], [2.12, ev + 1.1], [1.45, ev + 1.75], [0.7, ev + 2.1], [0, ev + 2.2]] }, fine)
  }
  baroqueDome(M, { at: [6, 0], sides: 12, drum: { r: 5.3, z0: 14.4, z1: 27.4, window: { w: 1.3, sill: 17.9, top: 23.3, bars: [1, 4] }, order: 'column', cornice: [0.4, 1.1] }, domeMat: 'gold',
    dome: [[5.75, 27.35], [4.75, 28.2], [4.25, 29.2], [4.35, 30.4], [4, 31.5], [3, 32.75], [2.05, 34], [1.62, 35.1], [1.55, 35.6]],
    lantern: { r: 1.5, z0: 35.6, z1: 38.35, eave: 2.05 }, cap: [[1.38, 38.5], [1.36, 38.9], [1.62, 39.5], [1.66, 40.1], [1.35, 40.8], [0.7, 41.35], [0.24, 42], [0.1, 43.4]], cross: { ball: 0.37, z: 43.65, top: 47.2 } }, fine)
  if (fine) { // stucco cartouches between the windows' heads and the cornice, on every other side, and a fringe under it
    const c = ngon([6, 0], 5.3, 12, 0), sd = 2 * 5.3 * Math.sin(Math.PI / 12)
    for (let i = 0; i < 12; i++) {
      const P = plane(c[i], c[(i + 1) % 12]), u = sd / 2
      for (let j = 0; j < 3; j++) plate(T, P, [[(sd * (j + 0.2)) / 3, 26.25], [(sd * (j + 0.8)) / 3, 26.25], [(sd * (j + 0.5)) / 3, 25.75]], 0, 0.09)
      if (i % 2) continue
      const d: [number, number][] = [[0, 23.75], [0.45, 23.95], [0.95, 23.85], [1.05, 24.4], [0.8, 24.75], [0.98, 25.2], [0.5, 25.35], [0, 25.6]]
      plate(T, P, [...d.map(([a, z]) => [u + a, z] as [number, number]), ...d.slice(1, -1).reverse().map(([a, z]) => [u - a, z] as [number, number])], 0, 0.11)
      plate(T, P, Array.from({ length: 6 }, (_, j) => [u + 0.42 * Math.cos((j * Math.PI) / 3), 24.65 + 0.5 * Math.sin((j * Math.PI) / 3)] as [number, number]), 0.11, 0.2)
    }
  }

  raise([...new Set([W, T, G, AU, GL, PL, BR, DK, SB, DR])], LIFT)
  // floodlit from masts in the yard: white walls full, roofs and gold less, tops of ledges hardly
  const wash = (k: number) => (_p: V3, n: V3) => (n[2] < -0.5 ? k * 0.5 : k * (1 - 0.45 * Math.max(0, n[2])))
  const list: { part: Part; material: MaterialSpec }[] = [
    { part: W, material: { ...WALL, floodlight: wash(0.8) } }, { part: G, material: { ...ROOF, floodlight: wash(0.6) } }, { part: AU, material: { ...GOLD, floodlight: wash(0.75) } },
    { part: GL, material: { ...PALETTE.window, name: 'glass' } }, { part: PL, material: { ...PLINTH, floodlight: wash(0.35) } }, { part: BR, material: { ...BRICK, floodlight: wash(0.7) } },
  ]
  if (fine) list.push({ part: T, material: { ...TRIM, floodlight: wash(0.8) } }, { part: DK, material: DARK }, { part: SB, material: BAR }, { part: DR, material: DOOR })
  return list
}
/** A quad that may be a triangle where a roof meets its tip. */
function f0(p: Part, a: V3, b: V3, c: V3, d: V3) { if (len(sub(c, d)) < 1e-6) { if (len(cross(sub(b, a), sub(c, a))) > 1e-8) p.tri(a, b, c) } else p.quad(a, b, c, d) }

/** Closes loose sides and backs within the budget, writes the GLB and prints its size. */
export function save(id: string, name: string, parts: { part: Part; material: MaterialSpec }[], fine: boolean) {
  const used = parts.filter((p) => p.part.triangles), tris = () => used.reduce((s, p) => s + p.part.triangles, 0), before = tris(), maxB = fine ? 1.52e6 : 252800
  const n = closeUp(used, roomFor(before, fine ? 38000 : 6300, writeGlb(name, used).length, maxB))
  const glb = writeGlb(name, used)
  writeFileSync(join(import.meta.dir, `../models/${id}${fine ? '.detail' : ''}.glb`), glb)
  console.log(`${id} ${fine ? 'detail' : 'low'}: ${tris()} triangles (${n} closing), ${(glb.length / 1000).toFixed(0)} KB, ${used.length} materials`)
}

if (import.meta.main) for (const fine of [false, true]) save('kyiv-saint-sophia-cathedral', 'Saint Sophia Cathedral', cathedral(fine), fine)
