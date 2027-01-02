/**
 * Historisches Rathaus, Köln: the late-Gothic council tower (Ratsturm), the
 * Renaissance loggia (Rathauslaube), the Hansasaal block with its battlements,
 * and the post-war wings that join them round the Piazzetta.
 *
 * Frame: x to the right along the Rathausplatz side's normal (east), y north, z
 * up; bearing 10.6 (the axis of the Hansasaal block, from OSM). Anchor
 * 6.959281, 50.938031. The tower stands turned by another 10.7 degrees.
 *
 * Sources
 * - Plan: OpenStreetMap way/16186002 and its building parts, tower
 *   way/42402338 (ODbL).
 * - Heights, roofs: Geobasis NRW surface model, terrain model and orthophoto
 *   (https://www.wcs.nrw.de/geobasis/wcs_nw_dom, .../wcs_nw_dgm,
 *   https://www.wms.nrw.de/geobasis/wms_nw_dop; dl-de/zero-2-0).
 * - Published: tower 61 m (Wikipedia, "Kölner Rathaus"; OSM height=61).
 * - Photos, Wikimedia Commons, https://commons.wikimedia.org/wiki/File:
 *   "Nordöstlicher Verwaltungsbau, Kölner Rathaus und Rathausturm-2965.jpg",
 *   "Kölner Rathaus - Renaissance–Laube (2621-23).jpg",
 *   "Alter Markt, Historisches Rathaus, Köln-7854.jpg", "... Köln-7857.jpg",
 *   "Archäologische Zone Köln - Überblick-8323.jpg", "... -8324.jpg",
 *   "Archäologische Zone Köln - Grabungen nördlich Rathauslaube-7169.jpg"
 *   (Raimond Spekking, CC BY-SA 4.0)
 *   "Groß St. Martin - Stapelhaus - Rathausturm - Abendämmerung (9733 4 5).jpg"
 *   (Raimond Spekking, CC BY-SA 4.0), night
 *   "Köln bei Nacht, der Klassiker!.jpg" (Detlef Huhn, CC BY-SA 4.0), night
 *   "Köln, Historisches Rathaus -- 2014 -- 1908.jpg", "... -- 1912.jpg" (Dietmar Rabich, CC BY-SA 4.0)
 *   "Rathausturm (Köln).jpg" (Yair-haklai, CC0), "Rathausturm (Köln)-3.jpg",
 *   "View of Rathaus Köln from from Cologne Cathedral.jpg" (Yair-haklai, CC BY-SA 4.0)
 *   "Hôtel Ville - Cologne (DEA2) - 2026-09-29 - 6.jpg", 7, 8, 9 (Chabe01, CC BY-SA 4.0)
 *   "NRW, Cologne - Historisches Rathaus 01.jpg", 02 (Островский Александр, CC BY-SA 3.0)
 *   "Köln - Historisches Rathaus (1).jpg" (Fred Romero, CC BY 2.0)
 *   "Köln 30.jpg" (FrDr, CC BY-SA 4.0)
 *   "Köln-Rathaus-von-der-Bürgergasse-049.JPG" (HOWI - Horsch, Willy, CC BY 3.0)
 *
 * Measured: plan, all roof heights, slope of the spire (surface model).
 * Read from photos scaled on them: the storeys of the tower (strings at 7.0,
 * 12.3, 18.3, 24.0, 30.3 and 37.0 m), its windows, statues and corner
 * battlements, the orders of the loggia, all other openings, colours.
 * Estimated: the bays of the south wing's south and court sides and the tower's
 * hidden south side (no open photo); the pattern of the bronze wall and of the
 * bronze sculptures on the Alter Markt front (real position, free form).
 * Simplified: the statues are the real rows with free poses, the tracery is
 * reduced to lights and one roundel, the vaults of the loggia are flat, its reliefs
 * plain panels.
 * Left out: the Spanischer Bau and the MiQua museum across the square, which
 * are separate buildings.
 *
 * Ground: the site falls by 3.3 m from the Rathausplatz (z = 4.0) to the Alter Markt
 * (z = 0.7), and the map's terrain shows the same, so no LIFT is needed:
 * every wall runs down to y = 0 and doors stand at the street on their side.
 * Heights below count from 47.2 m a.s.l.; the map's lowest ground under the
 * footprint is 47.3 m, so the model is set 0.1 m lower at the end.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { closeUp, roomFor } from './close-backs'
import * as K from './cologne-gross-st-martin'
import type { Contour, Facet, XY } from './cologne-gross-st-martin'

const DEG = Math.PI / 180, TURN = -10.6 * DEG, TX = -7.39, TY = 42.2
/** Tower frame (u along its east axis, v along its north axis) to the model. */
const T = (u: number, v: number): XY => [TX + u * Math.cos(TURN) - v * Math.sin(TURN), TY + u * Math.sin(TURN) + v * Math.cos(TURN)]
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x) }

/** A horizontal plane at height h, to draw floors and flat roofs of any plan with `plate`. */
const level = (h: number): Facet => ({ w: 0, round: false, at: (s, z, d) => [s, z, h + d], l: () => 0, r: () => 0, n: () => [0, 0, 1] })
/** A facet seen from its other side, `t` behind the front. */
const behind = (f: Facet, t: number): Facet => ({ ...f, at: (s, z, d) => f.at(f.w - s, z, -t - d), l: () => 0, r: () => f.w, n: (s) => { const n = f.n(f.w - s); return [-n[0], -n[1], 0] } })
/** The outer sides of a raised outline from depth d0 out to d1. */
const sides = (p: Part, f: Facet, c: Contour, d0: number, d1: number) => c.forEach((a, i) => { const b = c[(i + 1) % c.length]; K.quad(p, f.at(...a, d0), f.at(...b, d0), f.at(...b, d1), f.at(...a, d1)) })
/** An upright prism over a convex plan, closed on top (and below when `low`). */
function prism(p: Part, plan: XY[], z0: number, z1: number, low = false) {
  p.loft([plan.map(([x, y]): V3 => [x, y, z0]), plan.map(([x, y]): V3 => [x, y, z1])]); p.cap(plan.map(([x, y]): V3 => [x, y, z1]), true)
  if (low) p.cap(plan.map(([x, y]): V3 => [x, y, z0]), false)
}
/** A Renaissance column: a base, a shaft that tapers over its thicker lower third, and a spreading capital; `n` sides. */
function pillar(p: Part, shaft: Part, x: number, y: number, z0: number, z1: number, r: number, n: number, turn: number, rich: boolean) {
  const h = z1 - z0, ring = (k: number, z: number): V3[] => K.ngon(x, y, r * k, n, turn).map(([a, b]): V3 => [a, b, z])
  const turned = (q: Part, rings: V3[][]) => { for (let k = 0; k + 1 < rings.length; k++) for (let i = 0; i < n; i++) { // shaded round
    const j = (i + 1) % n, [a, b, c, d] = [rings[k][i], rings[k][j], rings[k + 1][j], rings[k + 1][i]], N = (v: V3): V3 => { const l = Math.hypot(v[0] - x, v[1] - y); return [(v[0] - x) / l, (v[1] - y) / l, 0] }
    q.tri(a, b, c, undefined, undefined, undefined, [N(a), N(b), N(c)]); q.tri(a, c, d, undefined, undefined, undefined, [N(a), N(c), N(d)])
  } }
  if (!rich) { turned(shaft, [ring(1.05, z0), ring(1.05, z1)]); return }
  turned(p, [ring(1.35, z0), ring(1.05, z0 + 0.2)]); turned(shaft, [ring(1.05, z0 + 0.2), ring(1.05, z0 + 0.35 * h), ring(0.86, z1 - 0.42)])
  turned(p, [ring(0.86, z1 - 0.42), ring(1.5, z1 - 0.05), ring(1.5, z1)]); p.cap(ring(1.5, z1), true)
}
/** A square rod between two points. */
function rod(p: Part, a: V3, b: V3, r: number, caps = true) {
  const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...u), h = Math.hypot(u[0], u[1])
  const s: V3 = h < 1e-6 ? [r, 0, 0] : [(-u[1] / h) * r, (u[0] / h) * r, 0], t: V3 = [(u[1] * s[2] - u[2] * s[1]) / l, (u[2] * s[0] - u[0] * s[2]) / l, (u[0] * s[1] - u[1] * s[0]) / l]
  const q = (c: V3): V3[] => [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([i, j]) => [c[0] + s[0] * i + t[0] * j, c[1] + s[1] * i + t[1] * j, c[2] + s[2] * i + t[2] * j])
  const A = q(a), B = q(b); for (let i = 0; i < 4; i++) K.quad(p, A[i], A[(i + 1) % 4], B[(i + 1) % 4], B[i]); if (!caps) return; K.quad(p, B[0], B[1], B[2], B[3]); K.quad(p, A[3], A[2], A[1], A[0])
}

/**
 * Drops the triangles nobody can see: the faces of boxes buried in walls, the
 * feet of pinnacles inside their piers. From points spread over a triangle,
 * rays go out all round its front; if none of them
 * reaches open air, it goes. 
 * This pays for the relief (as in cologne-cathedral.ts). The points and rays are fixed, so the file is the
 * same every time.
 */
const normalize = (v: number[]): V3 => { const l = Math.hypot(...v) || 1; return [v[0] / l, v[1] / l, v[2] / l] }
export function dropHidden(parts: Part[], rays = 26, least = 1, keep: (part: number, at: V3) => boolean = () => false): number {
  const T: number[] = [], own: [number, number][] = []
  parts.forEach((p, m) => { for (let i = 0; i < p.pos.length; i += 9) { for (let k = 0; k < 9; k += 3) T.push(p.pos[i + k], -p.pos[i + k + 2], p.pos[i + k + 1]); own.push([m, i]) } })
  const n = own.length, V = Float64Array.from(T), ord = Int32Array.from({ length: n }, (_, i) => i), box: number[] = [], kid: number[] = []
  const mid = (t: number, k: number) => V[t * 9 + k] + V[t * 9 + 3 + k] + V[t * 9 + 6 + k]
  const make = (a: number, b: number): number => {
    const id = kid.length / 3, lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; kid.push(0, 0, 0)
    for (let i = a; i < b; i++) for (let k = 0; k < 9; k++) { const x = V[ord[i] * 9 + k]; lo[k % 3] = Math.min(lo[k % 3], x); hi[k % 3] = Math.max(hi[k % 3], x) }
    box.push(...lo.map((x) => x - 1e-6), ...hi.map((x) => x + 1e-6))
    if (b - a <= 4) { kid[id * 3] = -1; kid[id * 3 + 1] = a; kid[id * 3 + 2] = b; return id }
    const w = [0, 1, 2].map((k) => hi[k] - lo[k]), ax = w.indexOf(Math.max(...w))
    ord.subarray(a, b).sort((x, y) => mid(x, ax) - mid(y, ax))
    const h = (a + b) >> 1, l = make(a, h), r = make(h, b); kid[id * 3] = l; kid[id * 3 + 1] = r
    return id
  }
  make(0, n)
  const B = Float64Array.from(box), K = Int32Array.from(kid), st = new Int32Array(128)
  const blocked = (o: V3, d: V3, skip: number, far = 1e6): boolean => {
    let sp = 0; st[sp++] = 0
    const I = d.map((x) => 1 / (x || 1e-12))
    while (sp) {
      const q = st[--sp], b = q * 6
      let t0 = 1e-4, t1 = far
      for (let k = 0; k < 3; k++) { const x = (B[b + k] - o[k]) * I[k], y = (B[b + 3 + k] - o[k]) * I[k]; t0 = Math.max(t0, Math.min(x, y)); t1 = Math.min(t1, Math.max(x, y)) }
      if (t0 > t1) continue
      if (K[q * 3] >= 0) { st[sp++] = K[q * 3]; st[sp++] = K[q * 3 + 1]; continue }
      for (let i = K[q * 3 + 1]; i < K[q * 3 + 2]; i++) {
        const t = ord[i], c = t * 9
        if (t === skip) continue
        const ax = V[c + 3] - V[c], ay = V[c + 4] - V[c + 1], az = V[c + 5] - V[c + 2], bx = V[c + 6] - V[c], by = V[c + 7] - V[c + 1], bz = V[c + 8] - V[c + 2]
        const px = d[1] * bz - d[2] * by, py = d[2] * bx - d[0] * bz, pz = d[0] * by - d[1] * bx, det = ax * px + ay * py + az * pz
        if (Math.abs(det) < 1e-12) continue
        const tx = o[0] - V[c], ty = o[1] - V[c + 1], tz = o[2] - V[c + 2], u = (tx * px + ty * py + tz * pz) / det
        if (u < 0 || u > 1) continue
        const qx = ty * az - tz * ay, qy = tz * ax - tx * az, qz = tx * ay - ty * ax, v = (d[0] * qx + d[1] * qy + d[2] * qz) / det
        if (v < 0 || u + v > 1) continue
        if ((bx * qx + by * qy + bz * qz) / det > 1e-4 && (bx * qx + by * qy + bz * qz) / det < far) return true
      }
    }
    return false
  }
  // points over a triangle: near its corners and edges first, then inside
  const W: V3[] = [[0.94, 0.03, 0.03], [0.03, 0.94, 0.03], [0.03, 0.03, 0.94], [0.49, 0.49, 0.02], [0.02, 0.49, 0.49], [0.49, 0.02, 0.49], [0.34, 0.33, 0.33]]
  for (let i = W.length; i < 400; i++) { let u = (i * 0.7548777) % 1, v = (i * 0.5698403) % 1; if (u + v > 1) { u = 1 - u; v = 1 - v } const w: V3 = [u, v, 1 - u - v]
    if (i % 3) { const k = i % 9 > 5 ? 2 : i % 9 > 2 ? 1 : 0, l = (k + 1) % 3; w[l] += w[k] - 0.012; w[k] = 0.012 } // two in three along the edges
    W.push(w) }
  const SKY: V3[] = [[0.01, 0.013, 1], [0.7, 0.1, 0.7], [-0.7, 0.1, 0.7], [0.1, 0.7, 0.7], [0.1, -0.7, 0.7]]
  const gone = parts.map(() => new Set<number>())
  for (let t = 0; t < n; t++) {
    const c = t * 9, A: V3 = [V[c], V[c + 1], V[c + 2]], e: V3 = [V[c + 3] - A[0], V[c + 4] - A[1], V[c + 5] - A[2]], f: V3 = [V[c + 6] - A[0], V[c + 7] - A[1], V[c + 8] - A[2]]
    const N = normalize([e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]])
    const h: V3 = Math.abs(N[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0], a = normalize([N[1] * h[2] - N[2] * h[1], N[2] * h[0] - N[0] * h[2], N[0] * h[1] - N[1] * h[0]])
    const b: V3 = [N[1] * a[2] - N[2] * a[1], N[2] * a[0] - N[0] * a[2], N[0] * a[1] - N[1] * a[0]]
    const area = Math.hypot(e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]) / 2, points = Math.round(Math.min(400, 36 + area * 8))
    let seen = keep(own[t][0], [0, 1, 2].map((k) => A[k] + (e[k] + f[k]) / 3) as V3) ? least : 0
    for (let i = 0; i < points && seen < least; i++) {
      const o = [0, 1, 2].map((k) => A[k] + e[k] * W[i][1] + f[k] * W[i][2] + N[k] * 1e-3) as V3
      for (let j = 0; j < rays && seen < least; j++) {
        const w = (j + 0.5) / rays, s = Math.sqrt(1 - w * w), p = j * 2.39996 + i * 0.9
        const d = [0, 1, 2].map((k) => N[k] * w + s * (a[k] * Math.cos(p) + b[k] * Math.sin(p))) as V3
        // open: 11 m of free air (less where it meets the ground), and the sky in sight from there
        const g = d[2] < -0.02 ? Math.min(11, o[2] / -d[2]) : 11
        if (blocked(o, d, t, g)) continue
        const e = [o[0] + d[0] * g, o[1] + d[1] * g, o[2] + d[2] * g + 0.01] as V3
        if (SKY.every((s) => blocked(e, s, -1))) continue
        seen++
      }
    }
    if (seen < least) gone[own[t][0]].add(own[t][1])
  }
  parts.forEach((p, m) => {
    const left = (q: number[], per: number) => q.filter((_, i) => !gone[m].has(Math.floor(i / (per * 3)) * 9))
    p.uv = left(p.uv, 2); p.nrm = left(p.nrm, 3); p.pos = left(p.pos, 3)
  })
  return gone.reduce((s, g) => s + g.size, 0)
}

function build(hi: boolean) {
  const stone = new Part(), pale = new Part(), red = new Part(), slate = new Part(), glass = new Part(), dark = new Part()
  const S = (n: number, low: number) => (hi ? n : low)
  const box = (p: Part, f: Facet, s0: number, s1: number, z0: number, z1: number, d0: number, d1: number, skip = '') => K.bar(p, f, [s0, z0], [s1, z0], z1 - z0, d0, d1, skip)
  const string = (z: number, o = 0.2): [number, number][] => (hi ? [[0, z - 0.16], [o, z], [0, z + 0.22]] : [[0, z - 0.2], [o + 0.05, z], [0, z + 0.25]])

  // ------------------------------------------------------------------ figures
  /** A standing figure on a console, its back to the wall; `i` varies the pose and headgear. */
  const statue = (f: Facet, s: number, z: number, d: number, h: number, i: number, console = true) => {
    const at = (a: number, w: number, e: number, y: number): V3 => f.at(s + a * w, y, d + e)
    if (!hi) { // a slim wedge
      const a = at(-1, 0.27, 0, z - 0.1), b = at(1, 0.27, 0, z - 0.1), c = at(0, 0, 0.4, z), t = at(0, 0, 0.12, z + h)
      K.tri(pale, a, c, t); K.tri(pale, c, b, t); K.tri(pale, a, b, c); return
    }
    const v = rnd(i), w = 0.9 + 0.2 * rnd(i + 50), hat = v < 0.25 ? 1.1 : v < 0.45 ? 1.04 : 1
    const R: [number, number, number][] = [[0, 0.25, 0.32], [0.5, 0.2, 0.32], [0.78, 0.28, 0.33], [0.85, 0.1, 0.22], [0.94, 0.135, 0.3], [hat, v < 0.25 ? 0.05 : 0.08, 0.22]]
    const q = R.map(([k, hw, e]): V3[] => [at(-1, hw * w, 0, z + k * h), at(-0.62, hw * w, e, z + k * h), at(0.62, hw * w, e, z + k * h), at(1, hw * w, 0, z + k * h)])
    const g = f.n(s), nm = [-0.85, -0.45, 0.45, 0.85].map((x): V3 => { const y = Math.sqrt(1 - x * x); return [-g[1] * x + g[0] * y, g[0] * x + g[1] * y, 0] })
    for (let k = 0; k < 5; k++) for (let j = 0; j < 3; j++) { // shaded round
      pale.tri(q[k][j], q[k][j + 1], q[k + 1][j + 1], undefined, undefined, undefined, [nm[j], nm[j + 1], nm[j + 1]]); pale.tri(q[k][j], q[k + 1][j + 1], q[k + 1][j], undefined, undefined, undefined, [nm[j], nm[j + 1], nm[j]])
    }
    K.quad(pale, ...(q[5] as [V3, V3, V3, V3]))
    if (rnd(i + 9) < 0.45) box(pale, f, s - 0.14 + 0.1 * (v - 0.5), s + 0.12, z + h * 0.54, z + h * 0.71, d + 0.2, d + 0.42) // a book, a model or a shield
    if (!console) return
    const c0 = at(0, 0, 0.03, z - 0.42), c1: V3[] = [at(-1, 0.27, 0, z), at(-0.75, 0.27, 0.38, z), at(0.75, 0.27, 0.38, z), at(1, 0.27, 0, z)]
    for (let j = 0; j < 3; j++) K.tri(pale, c0, c1[j + 1], c1[j])
    K.quad(pale, ...(c1 as [V3, V3, V3, V3]))
  }
  /** A little gabled canopy over a statue's place. */
  const canopy = (p: Part, f: Facet, s: number, z: number, w = 0.23) => {
    const a = f.at(s - w, z, 0), b = f.at(s + w, z, 0), c = f.at(s + w, z, 0.24), e = f.at(s - w, z, 0.24), t = f.at(s, z + 0.62, 0)
    K.tri(p, e, c, t); K.tri(p, a, e, t); K.tri(p, c, b, t); K.quad(p, a, b, c, e)
  }

  // ------------------------------------------------------------------ the tower
  const H = 6.775, CUT = 2.95, sqr = [T(-H, -H), T(H, -H), T(H, H), T(-H, H)]
  const oct = (r: number): XY[] => { const k = r / H, q = (H - CUT) * k, h = H * k; return ([[-q, -h], [q, -h], [h, -q], [h, q], [q, h], [-q, h], [-h, q], [-h, -q]] as XY[]).map(([u, v]) => T(u, v)) }
  type Z = { sill: number; tr: number; lt: number; sp: number; ap: number }
  type Bay = { c: number; w: number; kind: 'win' | 'blind' | 'low' | 'top' }
  /** One traceried bay: a splayed jamb, the sunk tympanum, two (or one) lights over a transom. Returns the outline for the wall. */
  const bay = (p: Part, f: Facet, b: Bay, z: Z, hood = false): Contour => {
    const m = b.w > 1.5 ? 0.24 : 0.17, seg = S(4, 1), rise = z.ap - z.sp
    const outer = K.pointed(b.c, b.w + 2 * m, z.sill - 0.18, z.sp, rise, seg), inner = K.pointed(b.c, b.w, z.sill, z.sp, rise - 0.28, seg)
    if (!hi) { const blind = b.kind === 'blind'; K.reveal(p, f, outer, 0, outer, -0.35); K.fill(blind ? p : glass, f, outer, -0.35); return outer }
    K.reveal(p, f, outer, 0, inner, -0.4)
    const two = b.w > 1.3, bar = 0.07, lw = two ? (b.w - 4 * bar) / 2 : b.w - 2 * bar, lights: Contour[] = []
    for (const e of two ? [-1, 1] : [0]) {
      const c = b.c + e * (lw / 2 + bar), q = K.arch(c, lw, z.sill + 0.1, z.lt - lw / 2, 3), hw = lw / 2
      const e1 = b.kind === 'blind' ? -0.5 : -0.62, P = (x: number, y: number, d: number) => f.at(c + x * hw, y, d)
      K.reveal(p, f, q, -0.4, q, e1); lights.push(q)
      if (b.kind === 'win') K.fill(glass, f, q, e1); else if (b.kind === 'blind') K.fill(p, f, q, e1)
      else { const up = q.slice(2); K.fill(b.kind === 'low' ? glass : p, f, K.rect(c - hw, c + hw, z.sill + 0.1, z.tr), e1); K.fill(b.kind === 'low' ? p : glass, f, [[c - hw, z.tr], [c + hw, z.tr], ...up], e1) }
      if (b.kind !== 'blind') { const l = z.tr - 0.08, h = z.tr + 0.08, d = -0.42; K.quad(p, P(-1, l, d), P(1, l, d), P(1, h, d), P(-1, h, d)); K.quad(p, P(-1, h, d), P(1, h, d), P(1, h, e1), P(-1, h, e1)); K.quad(p, P(-1, l, e1), P(1, l, e1), P(1, l, d), P(-1, l, d)) }
    }
    const r = 0.33, zr = z.lt + r + 0.12
    if (two && zr + r < z.ap - 0.4) lights.push(K.sink(p, f, K.roundel(b.c, zr, r, 6), -0.4, 0.14))
    K.plate(p, f, inner, lights, -0.4)
    if (hood) { // the cusped arch round the upper windows
      const arcp = outer.slice(2), n = arcp.length - 1, cz = z.sp - 0.6
      const out = arcp.flatMap((a, i): XY[] => { const u = [a[0] - b.c, a[1] - cz], l = Math.hypot(...u), tip = (k: number, x: XY): XY => [x[0] + (u[0] / l) * k, x[1] + (u[1] / l) * k]; if (i === n) return [tip(0.06, a)]; const g = arcp[i + 1], h: XY = [(a[0] + g[0]) / 2, (a[1] + g[1]) / 2]; return [tip(0.05, a), tip(0.25, h)] })
      for (let i = 0; i < n; i++) {
        const a = arcp[i], g = arcp[i + 1], o0 = out[2 * i], o1 = out[2 * i + 1], o2 = out[2 * i + 2], P = (x: XY, d: number) => f.at(...x, d)
        K.tri(p, P(a, 0.17), P(o0, 0.17), P(o1, 0.17)); K.tri(p, P(a, 0.17), P(o1, 0.17), P(g, 0.17)); K.tri(p, P(g, 0.17), P(o1, 0.17), P(o2, 0.17))
        K.quad(p, P(o0, 0), P(o1, 0), P(o1, 0.17), P(o0, 0.17)); K.quad(p, P(o1, 0), P(o2, 0), P(o2, 0.17), P(o1, 0.17)); K.quad(p, P(g, 0), P(a, 0), P(a, 0.17), P(g, 0.17))
      }
    }
    return outer
  }
  /** Slender mullions that divide the wall between the bays. */
  const strips = (p: Part, f: Facet, at: number[], z0: number, z1: number) => { if (hi) for (const o of at) box(p, f, f.w / 2 + o - 0.05, f.w / 2 + o + 0.05, z0, z1, 0, 0.11, 't') }
  const ZS: Z[] = [
    { sill: 7.6, tr: 9.45, lt: 10.85, sp: 10.4, ap: 12.0 }, { sill: 13.5, tr: 15.15, lt: 16.6, sp: 16.2, ap: 17.95 }, { sill: 19.0, tr: 21.0, lt: 22.4, sp: 21.9, ap: 23.7 },
    { sill: 24.75, tr: 26.95, lt: 28.55, sp: 28.4, ap: 30.0 }, { sill: 30.95, tr: 33.1, lt: 34.8, sp: 34.85, ap: 36.5 }]
  const FL = [7, 12.3, 18.3, 24, 30.3, 37], WN = { win: 'win', blind: 'blind', low: 'low', top: 'top' } as const
  /** Which lights are open, seen from outside left to right: south, east, north, west; three square storeys each. */
  const kinds: (keyof typeof WN)[][][] = [
    [[], [], []],
    [['blind', 'win', 'win', 'blind'], ['blind', 'win', 'win', 'win'], ['low', 'blind', 'win', 'low']],
    [['win', 'win', 'win', 'blind'], ['blind', 'win', 'win', 'win'], ['low', 'blind', 'win', 'low']],
    [['blind', 'top', 'win', 'blind'], ['win', 'win', 'win', 'win'], ['low', 'win', 'win', 'low']]]
  let id = 0
  K.walls(sqr, true).forEach((f, side) => {
    K.plain(pale, f, 0, FL[0] - 0.15, 0.14)
    for (let k = 0; k < 3; k++) {
      const p = k < 2 ? pale : stone, z = ZS[k], c = f.w / 2, holes: Contour[] = []
      if (side === 0) { // behind the hall's roof on the left, open to the court on the right
        if (k === 2) holes.push(bay(p, f, { c: c - 4.35, w: 1.25, kind: 'blind' }, z))
        holes.push(bay(p, f, { c: c + 4.35, w: 1.25, kind: k === 0 ? 'blind' : 'win' }, z))
      } else [-4.35, -1.78, 1.78, 4.35].forEach((o, i) => {
        if (!hi && (kinds[side][k][i] === 'blind' || i % 3 === 0)) return
        if (side === 3 && k === 0 && i === 3) return // the portal
        holes.push(bay(p, f, { c: c + o, w: i % 3 ? 2.2 : 1.25, kind: kinds[side][k][i] }, z))
      })
      if (side === 3 && k === 0) { // the portal: a deep pointed arch with its figures over the door, from the plinth up
        const o = c + 4.35, a = K.pointed(o, 2.0, 7.2, 8.9, 1.25, S(4, 2)), b = K.pointed(o, 1.6, 7.2, 8.9, 0.95, S(4, 2))
        K.reveal(p, f, a, 0, b, -0.55); K.fill(p, f, b, -0.55); holes.push(a)
        for (const [i, x] of (hi ? [-0.5, 0, 0.5] : [0]).entries()) statue(f, o + x, 7.45, -0.53, i === 1 ? 1.75 : 1.5, 300 + i, false)
        const g = (x: number, y: number): XY => [o + x, y] // the steep crocketed gable over it
        const G: Contour = [g(-1.05, 8.9), g(-0.95, 8.9), g(0, 10.45), g(0.95, 8.9), g(1.05, 8.9), g(0, 11.0)]
        for (const q of [[G[0], G[1], G[2], G[5]], [G[5], G[2], G[3], G[4]]]) { K.quad(p, f.at(...q[0], 0.3), f.at(...q[1], 0.3), f.at(...q[2], 0.3), f.at(...q[3], 0.3)) }
        sides(p, f, G, 0, 0.3)
        box(p, f, o - 0.07, o + 0.07, 10.9, 11.7, 0, 0.22)
        if (hi) for (const e of [-1, 1]) {
          box(p, f, o + e * 1.28 - 0.17, o + e * 1.28 + 0.17, 4.0, 10.2, 0, 0.36)
          const q = [[-0.17, 0.36], [0.17, 0.36]].map(([x, d]) => f.at(o + e * 1.28 + x, 10.2, d)), r = [[-0.17, 0], [0.17, 0]].map(([x, d]) => f.at(o + e * 1.28 + x, 10.2, d)), t = f.at(o + e * 1.28, 11.5, 0.12)
          K.tri(p, q[0], q[1], t); K.tri(p, r[0], q[0], t); K.tri(p, q[1], r[1], t)
          if (hi) statue(f, o + e * 1.28, 7.6, 0.36, 1.35, 310 + e)
        }
        const D = K.rect(o - 0.62, o + 0.62, 4.9, 7.0) // the door and its steps
        for (const e of [-1, 1]) box(p, f, o + e * 0.865 - 0.245, o + e * 0.865 + 0.245, 4.1, 7.2, 0.14, 0.3)
        box(p, f, o - 0.62, o + 0.62, 7.0, 7.2, 0.14, 0.3); K.fill(red, f, D, 0.21);
        for (let i = 0; i < S(3, 1); i++) box(p, f, o - 1.0, o + 1.0, 0, 4.9 - i * 0.29, 0.14, 0.62 + i * 0.32)
      }
      K.plate(p, f, K.whole(f, FL[k], FL[k + 1]), holes)
      if (side) {
        const spots = side === 3 && k === 0 ? [-6.2, -5.55, -3.3, -0.27, 0.27] : [-6.2, -5.55, -3.3, -0.27, 0.27, 3.3, 5.55, 6.2]
        for (const x of hi ? spots : spots.filter((x) => Math.abs(x) < 5 && x !== 0.27)) { statue(f, c + x, FL[k] + 1.4, 0, 1.65, id++); if (hi) canopy(p, f, c + x, FL[k] + 4.55) }
        strips(p, f, side === 3 && k === 0 ? [-5.87, -0.0] : [-5.87, 5.87], FL[k] + 0.2, FL[k + 1] - 0.15)
      }
    }
  })
  for (const [k, z] of FL.slice(0, 4).entries()) K.moulding(k < 3 ? pale : stone, sqr, true, string(z, k ? 0.2 : 0.3))
  const O = oct(H), OF = K.walls(O, true)
  OF.forEach((f, side) => {
    for (const k of [3, 4]) {
      const z = ZS[k], c = f.w / 2, holes: Contour[] = []
      if (side === 0) for (const e of [-1, 1]) holes.push(bay(stone, f, { c: c + e * 2.95, w: 0.95, kind: 'win' }, z))
      else if (side % 2) holes.push(bay(stone, f, { c, w: 2.1, kind: 'win' }, z, true))
      else for (const e of [-1, 1]) holes.push(bay(stone, f, { c: c + e * 1.78, w: 2.1, kind: 'win' }, z, true))
      K.plate(stone, f, K.whole(f, FL[k], FL[k + 1]), holes)
      const spots = side === 0 ? [] : side % 2 ? [0.36, f.w - 0.36] : [c - 3.42, c - 0.27, c + 0.27, c + 3.42]
      for (const x of hi ? spots : spots.filter((x) => side % 2 === 0 && x !== c + 0.27)) { statue(f, x, FL[k] + 1.6, 0, 1.7, id++); if (hi) canopy(stone, f, x, FL[k] + 5.1) }
      if (side && side % 2 === 0) strips(stone, f, [0], FL[k] + 0.2, FL[k + 1] - 0.2)
    }
    // the pierced parapet with its raised pieces
    const z0 = 37.15, z1 = 38.35, d0 = -0.32, d1 = -0.06, n = Math.round(f.w / 1.0), a = f.l(-0.2), b = f.r(-0.2)
    const bar4 = (p0: XY, p1: XY, r: number) => rod(stone, f.at(...p0, -0.19), f.at(...p1, -0.19), r, false)
    if (hi) {
      box(stone, f, f.l(d1), f.r(d1), z1 - 0.2, z1, d0, d1, 'e'); K.quad(stone, f.at(f.r(d0), z1 - 0.2, d0), f.at(f.l(d0), z1 - 0.2, d0), f.at(f.l(d0), z1, d0), f.at(f.r(d0), z1, d0))
      for (let i = 0; i < n; i++) { const s = (k: number) => a + ((b - a) * (i + k)) / n; bar4([s(0), z0], [s(0.5), z1 - 0.2], 0.075); bar4([s(0.5), z1 - 0.2], [s(1), z0], 0.075) }
    } else { K.plain(stone, f, z0 - 0.1, z1, d1); K.plain(stone, behind(f, 0.32), z0, z1); K.quad(stone, f.at(f.l(d1), z1, d1), f.at(f.r(d1), z1, d1), f.at(f.r(d0), z1, d0), f.at(f.l(d0), z1, d0)) }
    for (const e of side % 2 ? [0] : [-1, 1]) {
      const s = f.w / 2 + e * 1.78; if (!hi) continue
      const top = K.rect(s - 0.48, s + 0.48, z1, z1 + 0.62)
      if (hi) { const q = K.roundel(s, z1 + 0.3, 0.2, 6); K.plate(stone, f, top, [q], d1); K.reveal(stone, f, q, d1, q, d0); const g = behind(f, -d0); K.plate(stone, g, top.map(([x, y]): XY => [f.w - x, y]).reverse(), [q.map(([x, y]): XY => [f.w - x, y]).reverse()], 0) } else { K.fill(stone, f, top, d1) }
      sides(stone, f, top, d0, d1)
    }
  })
  K.moulding(stone, O, true, string(FL[4]))
  K.moulding(stone, O, true, [[0, 36.75], [0.3, 37.0], [0.3, 37.15], [-0.25, 37.15], [-0.25, 37.32]])
  K.plate(slate, level(37.32), oct(H - 0.22))
  // the corner terraces of the square storeys with their stepped battlements
  for (let i = 0; i < 4; i++) {
    const f = K.walls(sqr, true)
    const [a, b] = ([[7, 0], [1, 2], [3, 4], [5, 6]] as XY[])[i]
    K.tri(slate, [...O[a], 24.1], [...sqr[i], 24.1], [...O[b], 24.1])
    for (const [g, out] of [[f[(i + 3) % 4], 1], [f[i], 0]] as [Facet, number][]) { // the side that ends at this corner, and the one that starts there
      const s = (x: number) => (out ? g.w - x : x), steps: [number, number, number][] = [[0, 0.55, 26.2], [0.55, 1.35, 25.35], [1.35, 2.15, 26.1], [2.15, CUT, 25.35]]
      for (const [p, q, z] of hi ? steps : [[0, 1.3, 26.1], [1.3, CUT, 25.4]]) { const u = Math.min(s(p), s(q)), v = Math.max(s(p), s(q)); box(stone, g, u, v, 24.05, z, -0.32, 0); K.quad(stone, g.at(v, 24.05, -0.32), g.at(u, 24.05, -0.32), g.at(u, z, -0.32), g.at(v, z, -0.32)) }
    }
  }
  /** A gargoyle straight out from a corner. */
  const gargoyle = (x: number, y: number, z: number) => { const l = Math.hypot(x - TX, y - TY), u = [(x - TX) / l, (y - TY) / l]; rod(dark, [x - u[0] * 0.2, y - u[1] * 0.2, z - 0.15], [x + u[0] * 1.0, y + u[1] * 1.0, z + 0.12], 0.15) }
  if (hi) { O.forEach(([x, y], i) => { if (i > 1) gargoyle(x, y, 36.55) }); sqr.forEach(([x, y]) => gargoyle(x, y, 23.6)) }
  /** A crocketed pinnacle: its shoulders step in and out as the crockets do. */
  const pinnacle = (x: number, y: number) => {
    const ring = (r: number, z: number): V3[] => ([[-r, -r], [r, -r], [r, r], [-r, r]] as XY[]).map(([u, v]): V3 => [x + u * Math.cos(TURN) - v * Math.sin(TURN), y + u * Math.sin(TURN) + v * Math.cos(TURN), z])
    const R = hi ? [ring(0.27, 37.1), ring(0.27, 39.4), ring(0.38, 39.55), ring(0.22, 40.4), ring(0.29, 40.55), ring(0.13, 41.5), ring(0.2, 41.65), ring(0.05, 42.7)] : [ring(0.34, 37.1), ring(0.05, 42.7)]
    stone.loft(R); stone.cap(R[R.length - 1], true)
  }
  const inn = oct(H - 0.28); for (const [x, y] of inn) pinnacle(x, y)
  if (hi) for (const [u, v] of [[H - 0.28, 0], [0, H - 0.28], [-H + 0.28, 0]]) pinnacle(...T(u, v))
  // the slate spire with its little triangular dormers
  const up = (r: number, z: number): V3[] => oct(r).map(([x, y]): V3 => [x, y, z]), rAt = (z: number) => 5.1 - ((z - 37.1) / 16.7) * 3.32
  slate.loft([up(5.1, 37.1), up(1.78, 53.8)]); slate.cap(up(1.78, 53.8), true)
  for (const [k, zs] of ([[0, [41.5, 49.5]], [1, [45.8]], [2, [41.5, 49.5]], [3, [45.8]], [4, [41.5, 49.5]], [5, [45.8]], [6, [41.5, 49.5]], [7, [45.8]]] as [number, number[]][])) for (const z of hi ? zs : []) {
    const g = (z: number) => K.walls(oct(rAt(z)), true)[k], lo = g(z), hi2 = g(z + 0.85), W = 0.5
    const a = lo.at(lo.w / 2 - W, z, 0.02), b = lo.at(lo.w / 2 + W, z, 0.02), t = lo.at(lo.w / 2, z + 0.85, 0.1), r = hi2.at(hi2.w / 2, z + 0.85, -0.02)
    K.tri(dark, a, b, t); K.tri(slate, b, r, t); K.tri(slate, r, a, t)
  }
  // the open bell lantern and its curved cap
  const cap = K.walls(oct(1.78), true)
  cap.forEach((f, k) => {
    const n: V3 = [...oct(1.68)[k], 0]
    prism(dark, K.ngon(n[0], n[1], 0.15, 4, TURN), 53.8, 56.1)
    if (hi) box(dark, f, 0.1, f.w - 0.1, 53.75, 54.3, -0.22, 0.02)
    box(dark, f, 0, f.w, 55.85, 56.45, -0.25, 0.04); K.quad(dark, f.at(f.w, 55.85, -0.25), f.at(0, 55.85, -0.25), f.at(0, 56.45, -0.25), f.at(f.w, 56.45, -0.25))
    if (hi && k % 2 === 0) { const [x, y] = f.at(f.w / 2, 0, -0.75), o = (r: number, z: number): V3[] => K.ngon(x, y, r, 6).map(([p, q]): V3 => [p, q, z]); dark.loft([o(0.36, 54.6), o(0.22, 54.95), o(0.18, 55.35)]); dark.cap(o(0.18, 55.35), true); dark.cap(o(0.36, 54.6), false); rod(dark, [x, y, 55.3], [x, y, 56.4], 0.04) }
  })
  const cp = [up(2.2, 56.4), up(1.4, 57.15), up(0.72, 58.25), up(0.2, 59.6)]; slate.loft(hi ? cp : [cp[0], cp[1], cp[3]]); slate.cap(cp[0], false); slate.cap(cp[3], true)
  const nd = (r: number, z: number): V3[] => K.ngon(TX, TY, r, 4, TURN).map(([x, y]): V3 => [x, y, z])
  dark.loft([nd(0.2, 59.5), nd(0.07, 61.3), nd(0.06, 65)]); dark.cap(nd(0.06, 65), true)
  if (hi) {
    rod(dark, [TX - 0.9, TY, 63.0], [TX + 0.55, TY, 63.0], 0.05)
    for (const e of [-1, 1]) { rod(dark, [TX + e * 0.08, TY, 60.8], [TX + e * 0.5, TY, 61.3], 0.05); rod(dark, [TX, TY + e * 0.08, 60.8], [TX, TY + e * 0.5, 61.3], 0.05) }
    const v = K.walls([[TX, TY - 0.05], [TX + 3, TY - 0.05]])[0], q: Contour = [[0.05, 63.2], [0.4, 63.05], [0.75, 63.5], [1.3, 63.3], [1.35, 63.7], [0.8, 63.85], [0.5, 64.2], [0.1, 63.7]] // the trumpeter on the vane
    K.plate(dark, v, q, [], 0); K.plate(dark, behind({ ...v, w: 0 }, 0.1), q.map(([s, z]): XY => [-s, z]).reverse(), [], 0); sides(dark, v, q, -0.1, 0)
  }
  // the stair turret in the middle of the south side
  {
    const [cx, cy] = T(0, -H), P = (r: number) => K.ngon(cx, cy, r, 8, TURN + 0), F = K.walls(P(1.7), true)
    for (const f of F) {
      K.plain(stone, f, 0, 39.75)
      if (!hi) { K.plain(stone, f, 39.75, 41.4); continue }
      const q = K.rect(0.25, f.w - 0.25, 40.0, 41.2); K.plate(stone, f, K.whole(f, 39.75, 41.4), [K.sink(stone, f, q, 0, 0.4, [], dark)])
      if (hi) for (const s of [0.06, f.w - 0.06]) box(stone, f, s - 0.05, s + 0.05, 18, 36.3, 0, 0.08, 'et')
    }
    if (hi) for (const z of [24, 30.3, 36.6]) K.moulding(stone, P(1.7), true, string(z, 0.18))
    if (hi) K.moulding(stone, P(1.7), true, [[0, 39.55], [0.16, 39.7], [0, 39.9]]); K.moulding(stone, P(1.7), true, [[0, 41.3], [0.25, 41.5], [0.2, 41.65], [-0.4, 41.65]])
    const o = (r: number, z: number): V3[] => P(r).map(([x, y]): V3 => [x, y, z])
    dark.loft([o(1.55, 41.6), o(1.3, 42.4), o(0.75, 43.0), o(0.12, 43.4)]); dark.cap(o(0.12, 43.4), true)
    if (hi) for (const [x, y] of P(1)) for (const [r, z] of [[1.6, 42.0], [1.05, 42.85]]) { const u = [(x - cx) / 1.08, (y - cy) / 1.08], X = cx + u[0] * r, Y = cy + u[1] * r; rod(dark, [X, Y, z - 0.25], [X + u[0] * 0.1, Y + u[1] * 0.1, z + 0.12], 0.09) }
  }
  { // the clock on the east side, with the Platzjabbeck's head below it
    const f = OF[2], c = f.w / 2 + 1.78, z = 33.5, R = 0.94
    box(dark, f, c - R, c + R, z - R, z + R, -0.3, 0.26)
    const ring = (r: number, n: number): Contour => K.roundel(c, z, r, n)
    const a = ring(0.9, 16), b = ring(0.62, 16); if (hi) { K.plate(stone, f, a, [b], 0.34); sides(stone, f, a, 0.26, 0.34); K.reveal(stone, f, b, 0.34, b, 0.26) }
    const D = (p0: XY, p1: XY) => { const g = f; rod(stone, g.at(...p0, 0.36), g.at(...p1, 0.36), S(0.045, 0.08)) }
    D([c, z], [c + 0.3, z + 0.62]); D([c, z], [c + 0.1, z + 0.42])
    if (hi) box(dark, f, c - 0.17, c + 0.17, 31.7, 32.3, -0.6, 0.3)
  }

  // ------------------------------------------------------------------ the Hansasaal block
  const NW: XY = [-15.42, 36.7], BE: XY = [-17.92, 23.6], SW: XY = [-17.95, -6.7], SE: XY = [-9.9, -6.85], NE: XY = [-9.5, 35]
  const [wN, wS, gab, east] = K.walls([NW, BE, SW, SE, NE])
  const CREN = 18.2, TOP = 19.15
  /** A plain opening cut into the wall, with its glass at the bottom. */
  const hole = (p: Part, g: Part, f: Facet, c: Contour, depth = 0.25): Contour => { K.reveal(p, f, c, 0, c, -depth); K.fill(g, f, c, -depth); return c }
  const pointedWin = (f: Facet, c: number): Contour => {
    const o = K.pointed(c, 1.75, 9.7, 12.1, 1.75, S(4, 2)); if (!hi) return hole(stone, glass, f, o, 0.35)
    const inn = K.pointed(c, 1.5, 9.85, 12.1, 1.5, 4); K.reveal(stone, f, o, 0, inn, -0.28)
    const L = [-1, 1].map((e) => K.arch(c + e * 0.36, 0.6, 9.95, 11.9, 4)); L.push(K.roundel(c, 12.72, 0.27, 8))
    for (const l of L) { K.reveal(pale, f, l, -0.28, l, -0.44); K.fill(glass, f, l, -0.44) }
    K.plate(pale, f, inn, L, -0.28); box(stone, f, c - 1.0, c + 1.0, 9.52, 9.7, 0, 0.15); return o
  }
  const battle = (f: Facet, n: number) => {
    const pitch = f.w / n, m = pitch * 0.64
    for (let i = 0; i < n; i++) {
      const a = i * pitch + (pitch - m) / 2, b = Math.min(a + m, f.w - 0.53) // clear of the gable
      box(stone, f, a, b, CREN, TOP, -0.45, 0, hi ? 't' : ''); K.quad(stone, f.at(b, CREN, -0.45), f.at(a, CREN, -0.45), f.at(a, TOP, -0.45), f.at(b, TOP, -0.45))
      if (hi) { box(slate, f, a, b, TOP, TOP + 0.16, -0.45, 0, 'b'); K.quad(slate, f.at(b, TOP, -0.45), f.at(a, TOP, -0.45), f.at(a, TOP + 0.16, -0.45), f.at(b, TOP + 0.16, -0.45)) }
    }
    K.quad(stone, f.at(0, 17.2, -0.45), f.at(0, 17.2, 0), f.at(0, CREN, 0), f.at(0, CREN, -0.45)); K.quad(stone, f.at(0, CREN, 0), f.at(f.w, CREN, 0), f.at(f.r(-0.45), CREN, -0.45), f.at(f.l(-0.45), CREN, -0.45)); K.quad(stone, f.at(f.w, 17.2, -0.45), f.at(0, 17.2, -0.45), f.at(0, CREN, -0.45), f.at(f.w, CREN, -0.45))
  }
  {
    const s = (y: number) => 23.6 - y, sN = (y: number) => ((36.7 - y) / 13.1) * wN.w, H2: Contour[] = [], H1: Contour[] = []
    const low = (y: number) => { for (const e of hi ? [-1, 1] : [0]) H2.push(hole(stone, glass, wS, K.rect(s(y) + e * 0.46 - (hi ? 0.37 : 0.8), s(y) + e * 0.46 + (hi ? 0.37 : 0.8), 5.8, 8.1))) }
    for (const y of [21.5, 1.15, -1.2, -3.55]) { H2.push(pointedWin(wS, s(y))); low(y) }
    // behind the loggia: the way in, and over it the portal of the Hansasaal
    H2.push(hole(pale, dark, wS, K.rect(s(11.3) - 1.0, s(11.3) + 1.0, 4.78, 7.2), 0.4))
    H2.push(hole(pale, dark, wS, K.pointed(s(11.3), 2.4, 9.6, 11.2, 1.5, S(4, 2)), 0.4))
    K.plate(stone, wS, K.whole(wS, 0, CREN), H2)
    if (hi) for (const [y, n] of [[34.75, 3], [31.5, 4], [28.1, 4]]) for (let i = 0; i < n; i++) { const x = sN(y) + (i - (n - 1) / 2) * 0.52; H1.push(hole(stone, dark, wN, K.rect(x - 0.13, x + 0.13, 5.7, 7.0))) }
    H1.push(hole(stone, glass, wN, K.rect(sN(24.9) - 0.42, sN(24.9) + 0.42, 5.8, 7.0)), hole(stone, dark, wN, K.rect(sN(32.1) - 0.5, sN(32.1) + 0.5, 9.0, 12.2), 0.35))
    box(dark, wN, sN(32.1) - 0.95, sN(32.1) + 0.95, 8.5, 9.6, 0, 0.95)
    K.plate(stone, wN, K.whole(wN, 0, CREN), H1); battle(wN, S(7, 4)); battle(wS, S(16, 9))
    if (hi) for (const y of [23.0, 19.9, -2.9, -5.0]) { const c = s(y), q: Contour = [[c - 0.33, 17.9], [c + 0.2, 17.8], [c + 0.33, 19.0], [c - 0.2, 19.1]]; K.fill(stone, wS, q, 0.16); sides(stone, wS, q, 0, 0.16) } // coats of arms, hung askew
    // the south gable: a raised middle and a fan of lancets
    const G: Contour = [[0, 0], [gab.w, 0], [gab.w, 19.2], [6.95, 19.2], [6.95, 20.9], [1.15, 20.9], [1.15, 19.2], [0, 19.2]], tops = [16.35, 16.85, 17.35, 17.75, 17.75, 17.35, 16.85, 16.35]
    const L = hi ? tops.map((t, i) => K.arch(gab.w / 2 + (i - 3.5) * 0.6, 0.44, 15.7, t - 0.22, 4)) : [K.arch(gab.w / 2, 4.2, 15.6, 15.7, 5)]
    K.plate(stone, gab, G, L.map((l) => hole(stone, glass, gab, l, 0.3))); sides(stone, gab, G, -0.5, 0)
    K.plate(stone, behind(gab, 0.5), G.map(([a, b]): XY => [gab.w - a, Math.max(b, 16)]).reverse())
    for (const [a, b, z] of [[1.0, 7.1, 20.9], [-0.08, 1.15, 19.2], [6.95, gab.w + 0.08, 19.2]]) if (hi) { box(slate, gab, a, b, z, z + 0.14, -0.58, 0.08); K.quad(slate, gab.at(b, z, -0.58), gab.at(a, z, -0.58), gab.at(a, z + 0.14, -0.58), gab.at(b, z + 0.14, -0.58)) }
    K.plain(stone, east, 0, 18)
    K.block(stone, -15.46, -15.0, 36.45, 36.86, 0, 17.1) // closes the joint with the tower
    const r: V3[] = [[-13.6, -3.6, 23.75], [-13.55, 23.4, 23.9], [-11.9, 32.6, 24.0]], z = 17.6
    const w: V3[] = [[-17.6, -6.4, z], [-17.55, 23.6, z], [-15.0, 37.4, z]], e: V3[] = [[-9.7, -6.4, z], [-9.4, 23.4, z], [-9.0, 35.75, z]]
    for (const i of [0, 1]) { K.quad(slate, w[i], r[i], r[i + 1], w[i + 1]); K.quad(slate, r[i], e[i], e[i + 1], r[i + 1]) }
    K.tri(slate, w[0], e[0], r[0]); K.tri(slate, e[2], w[2], r[2]); K.quad(slate, w[0], w[1], e[1], e[0]); K.quad(slate, w[1], w[2], e[2], e[1])
    if (hi) { K.block(slate, -15.2, -14.6, 31.0, 31.7, 20, 23.6); K.block(slate, -14.9, -14.3, 14, 15.2, 21, 22.6) }
  }

  // ------------------------------------------------------------------ the loggia (Rathauslaube)
  {
    const X = -23.55, Y0 = 3.95, Y1 = 18.65, F = K.walls([[-17.9, Y1], [X, Y1], [X, Y0], [-17.9, Y0]]), t = 0.5, Wc = 7.35
    const cut = (f: Facet, i: number) => (i === 1 ? [-5.81, -3.03, 0, 3.03, 5.81].map((x) => Wc + x) : i === 0 ? [1.45, 3.95] : [1.7, 4.2])
    const edges = [0.0, 2.88 - 0.35, 5.75 - 0.45, 8.95 + 0.45, 11.82 + 0.35, 14.7] // the five pieces of the west front
    for (const [i, f] of F.entries()) {
      const cs = cut(f, i), wd = i === 1 ? 2.05 : 2.0, B = behind(f, t), flip = (c: Contour) => c.map(([s, z]): XY => [f.w - s, z]).reverse()
      for (const [z0, zs, za, zb] of [[4.4, 7.15, 3.4, 8.6], [10.65, 12.05, 9.5, 13.6]]) {
        const A = cs.map((c) => K.arch(c, wd, z0, zs, S(6, 2))), o = K.rect(0, f.w, za, zb), oB: Contour = [[t * (i === 1 ? 1 : 0), za], [f.w - (i === 0 ? t : i === 1 ? t : 0), za], [f.w - (i === 0 ? t : i === 1 ? t : 0), zb], [t * (i === 1 ? 1 : 0), zb]]
        K.plate(pale, f, o, A); for (const a of A) K.reveal(pale, f, a, 0, a, -t)
        const ob = i === 2 ? K.rect(t, f.w, za, zb) : oB; K.plate(pale, B, flip(ob), A.map(flip))
        if (hi) for (const c of cs) { // archivolt with its keystone, imposts
          const a = K.arch(c, wd, zs, zs, 6).slice(2), b = K.arch(c, wd + 0.42, zs, zs, 6).slice(2), ring = [...b, ...a.slice().reverse()]
          for (let k = 0; k < 6; k++) K.quad(pale, f.at(...a[k], 0.1), f.at(...b[k], 0.1), f.at(...b[k + 1], 0.1), f.at(...a[k + 1], 0.1))
          for (let k = 0; k < 6; k++) K.quad(pale, f.at(...b[k], 0), f.at(...b[k + 1], 0), f.at(...b[k + 1], 0.1), f.at(...b[k], 0.1)); for (let k = 0; k < 6; k++) K.quad(pale, f.at(...a[k + 1], 0), f.at(...a[k], 0), f.at(...a[k], 0.1), f.at(...a[k + 1], 0.1)); box(pale, f, c - 0.14, c + 0.14, zs + wd / 2 - 0.05, zs + wd / 2 + 0.36, 0.0, 0.26)
        }
      }
      // entablatures, broken forward over the end and middle bays; the frieze of dark marble below, consoles above
      const parts: [number, number, number][] = i === 1 ? edges.slice(0, 5).map((a, k) => [a, edges[k + 1], k % 2 ? 0 : 0.34]) : [[0, f.w, 0.34]]
      parts.forEach(([a, b, o], k) => {
        const q0 = i === 1 && k === 0 ? a - 0.65 : i === 2 ? a - 0.0 : a, q1 = i === 1 && k === 4 ? b + 0.65 : i === 0 ? b : b
        const B2 = (p: Part, z0: number, z1: number, d: number) => box(p, f, q0, q1, z0, z1, -0.02, d + o)
        if (!hi) { B2(slate, 8.6, 9.2, 0.64); B2(pale, 9.2, 10.6, 0.36); B2(pale, 13.6, 14.4, 0.64); B2(pale, 14.4, 15.38, 0.74) }
        else { B2(pale, 8.6, 8.8, 0.32); B2(slate, 8.8, 9.2, 0.26); B2(pale, 9.2, 9.55, 0.52)
        B2(pale, 9.55, 10.55, 0.22); B2(pale, 10.52, 10.68, 0.32)
        B2(pale, 13.6, 13.85, 0.34); B2(pale, 13.85, 14.45, 0.24); B2(pale, 14.45, 14.8, 0.72) }
        if (hi) for (let n = Math.round((q1 - q0) / 0.95), j = 0; j < n; j++) { const s = q0 + ((j + 0.5) * (q1 - q0)) / n; box(pale, f, s - 0.11, s + 0.11, 13.95, 14.45, 0.24 + o, 0.55 + o, 't') }
        const rear = (z0: number, z1: number, d: number) => K.quad(pale, f.at(q1, z0, d), f.at(q0, z0, d), f.at(q0, z1, d), f.at(q1, z1, d))
        if (o || !hi) { box(pale, f, q0, q1, 14.8, 15.45, -0.35, 0.1 + o); rear(14.7, 15.45, -0.35) } else { // a balustrade over the recessed bays
          box(pale, f, q0, q1, 15.28, 15.45, -0.1, 0.16); box(pale, f, q0, q1, 14.8, 14.92, -0.1, 0.16); rear(15.28, 15.45, -0.1); rear(14.7, 14.92, -0.1)
          for (let j = 0; j < 6; j++) { const s = q0 + ((j + 0.5) * (q1 - q0)) / 6; box(pale, f, s - 0.09, s + 0.09, 14.9, 15.3, -0.06, 0.12, 'x') }
        }
      })
      // columns on pedestals, doubled beside the middle bay
      const at: [number, number][] = i === 1 ? [[0.2, 0.42], [2.88, 0.42], [5.4, 0.2], [5.75, 0.45], [8.95, 0.45], [9.3, 0.2], [11.82, 0.42], [14.5, 0.42]] : i === 0 ? [[0.25, 0.42], [2.7, 0.42], [5.3, 0.42]] : [[0.35, 0.42], [2.95, 0.42], [5.4, 0.42]]
      for (const [s, d] of hi ? at : at.filter((a, j) => a[1] !== 0.2 && (i === 1 || j === 1))) {
        const [x, y] = f.at(s, 0, d), g = f.n(0), a = Math.atan2(g[1], g[0])
        for (const [z0, zp, z1] of [[4.2, 5.8, 8.62], [9.55, 10.75, 13.62]]) {
          if (!hi) { pillar(pale, z0 < 9 ? slate : pale, x, y, z0 < 9 ? 4.2 : 10.6, z1, 0.2, 4, a, false); if (z0 > 9) K.quad(pale, f.at(s - 0.27, z1, d - 0.27), f.at(s + 0.27, z1, d - 0.27), f.at(s + 0.27, z1, d + 0.27), f.at(s - 0.27, z1, d + 0.27)); continue }
          box(pale, f, s - 0.31, s + 0.31, z0, zp, 0, d + 0.31); K.quad(pale, f.at(s + 0.31, z0, 0), f.at(s - 0.31, z0, 0), f.at(s - 0.31, zp, 0), f.at(s + 0.31, zp, 0))
          pillar(pale, z0 < 9 ? slate : pale, x, y, zp, z1, 0.21, 6, a, true)
        }
        if (hi) { const m = K.roundel(s, 9.0, 0.17, 6); K.plate(stone, f, m, [], d + 0.26); sides(stone, f, m, 0.2, d + 0.26) } // portrait medallions
      }
    }
    // floors and steps
    K.block(pale, X + 0.1, -17.9, Y0 + 0.1, Y1 - 0.1, 8.7, 9.6); K.block(pale, X + 0.1, -17.8, Y0 + 0.1, Y1 - 0.1, 13.5, 14.78)
    for (const [k, o] of (hi ? [1.0, 1.35, 1.7] : [1.4]).entries()) K.block(pale, X - o, -17.9, Y0 - o * 0.8, Y1 + o * 0.8, 0, 4.78 - k * 0.1)
    if (hi) for (const c of cut(F[1], 1)) { // vault ribs under the upper ceiling, relief panels on the parapet
      const y = Y1 - c, m: V3 = [-20.8, y, 13.45]; for (const [a, b] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) { const g: V3 = [-20.8 + a * 2.2, y + b * 1.35, 12.2]; rod(pale, g, [-20.8 + a * 1.1, y + b * 0.68, 13.15], 0.09); rod(pale, [-20.8 + a * 1.1, y + b * 0.68, 13.15], m, 0.09, false) }
      const o = Math.abs(c - Wc) < 1 || Math.abs(c - Wc) > 5 ? 0.34 : 0; K.quad(pale, F[1].at(c - 0.8, 9.72, 0.29 + o), F[1].at(c + 0.8, 9.72, 0.29 + o), F[1].at(c + 0.8, 10.4, 0.29 + o), F[1].at(c - 0.8, 10.4, 0.29 + o)); sides(pale, F[1], K.rect(c - 0.8, c + 0.8, 9.72, 10.4), 0.22 + o, 0.29 + o); for (const [u, w, h] of [[-0.45, 0.3, 0.42], [0, 0.24, 0.55], [0.45, 0.32, 0.38]]) box(pale, F[1], c + u - w / 2, c + u + w / 2, 9.76, 9.76 + h, 0.29 + o, 0.36 + o)
    }
    // the steep slate roof, flared at the foot, with dormers and green finials
    const x0 = X + 0.2, x1 = -17.2, y0 = Y0 + 0.25, y1 = Y1 - 0.25, ym = 11.3, rx = -20.6, ry = 4.2, rz = 19.5
    const lerp = (k: number, m: number, z: number): V3[] => [[x0 + (rx - x0) * k, y0 + (ym - ry - y0) * m, z], [x1 + (rx - x1) * k, y0 + (ym - ry - y0) * m, z], [x1 + (rx - x1) * k, y1 + (ym + ry - y1) * m, z], [x0 + (rx - x0) * k, y1 + (ym + ry - y1) * m, z]]
    const e0 = lerp(0, 0, 14.75), e1 = lerp(0.42, 0.45, 16.4), ra: V3 = [rx, ym - ry, rz], rb: V3 = [rx, ym + ry, rz]
    slate.loft([e0, e1]); K.tri(slate, e1[0], e1[1], ra); K.quad(slate, e1[1], e1[2], rb, ra); K.tri(slate, e1[2], e1[3], rb); K.quad(slate, e1[3], e1[0], ra, rb)
    if (hi) {
      rod(dark, [rx, ym - ry, rz + 0.1], [rx, ym + ry, rz + 0.1], 0.07); for (let j = 0; j < 12; j++) { const y = ym - ry + 0.35 + (j * (2 * ry - 0.7)) / 11; if (Math.abs(y - ym) > 0.6) rod(dark, [rx, y, rz + 0.1], [rx, y, rz + 0.4], 0.06) }
      for (const o of [-4.1, -2.5, 2.5, 4.1]) {
        const y = ym + o, x = -22.55, c = K.sq(x, y, 0.33), h = K.sq(x, y, 0.45); prism(red, c, 14.8, 16.6)
        const a = h.map(([p, q]): V3 => [p, q, 16.55]), b = K.sq(x, y, 0.16).map(([p, q]): V3 => [p, q, 17.2]); slate.loft([a, b]); slate.cap(a, false); K.coneRoof(slate, b, [x, y, 17.7], { closed: true })
        rod(dark, [x, y, 17.4], [x, y, 18.7], 0.06); rod(dark, [x, y - 0.18, 18.1], [x, y + 0.18, 18.1], 0.05)
      }
    }
    for (const o of [-ry, ry]) { rod(dark, [rx, ym + o, rz - 0.2], [rx, ym + o, rz + 1.6], S(0.11, 0.14)); rod(dark, [rx, ym + o, rz + 1.5], [rx, ym + o, rz + 3.2], S(0.045, 0.08)); if (hi) { for (const z of [0.5, 0.9, 1.3]) rod(dark, [rx, ym + o - 0.25, rz + z], [rx, ym + o + 0.25, rz + z], 0.05); K.block(dark, rx - 0.03, rx + 0.03, ym + o, ym + o + 0.45, rz + 2.6, rz + 3.0) } }
    // the gabled niche with Justitia
    const f = F[1], c = Wc, B: Contour = [[c - 1.28, 15.4], [c + 1.28, 15.4], [c + 1.28, 19.05], [c - 1.28, 19.05]], N = K.arch(c, 1.45, 16.0, 17.75, S(8, 4))
    K.reveal(pale, f, N, 0.42, N, -0.1); K.fill(pale, f, N, -0.1); K.plate(pale, f, B, [N], 0.42); sides(pale, f, B, -0.75, 0.42); K.plate(pale, behind(f, 0.75), B.map(([s, z]): XY => [f.w - s, z]).reverse())
    for (const [z0, z1, o] of hi ? [[18.75, 19.0, 0.16], [19.0, 19.3, 0.34]] : [[18.8, 19.3, 0.3]]) { box(pale, f, c - 1.28 - o, c + 1.28 + o, z0, z1, -0.8, 0.42 + o); K.quad(pale, f.at(c + 1.28 + o, z0, -0.8), f.at(c - 1.28 - o, z0, -0.8), f.at(c - 1.28 - o, z1, -0.8), f.at(c + 1.28 + o, z1, -0.8)) }
    const P: Contour = [[c - 1.05, 19.28], [c + 1.05, 19.28], [c, 19.95]]; K.fill(pale, f, P, 0.6); sides(pale, f, P, -0.7, 0.6); K.fill(pale, behind(f, 0.7), P.map(([s, z]): XY => [f.w - s, z]).reverse(), 0)
    statue(f, c, 16.25, 0.05, S(1.95, 2.1), 3, false); rod(dark, f.at(c - 0.42, 17.5, 0.54), f.at(c - 0.42, 18.7, 0.54), S(0.045, 0.05)); if (hi) rod(pale, f.at(c - 0.22, 17.65, 0.3), f.at(c - 0.42, 17.7, 0.52), 0.07)
    if (hi) { box(pale, f, c - 0.35, c + 0.35, 16.0, 16.25, -0.1, 0.42); for (const e of [-1, 1]) { statue(f, c + e * 1.0, 16.0, 0.42, 1.95, 7 + e * 2, false); box(pale, f, c + e * 1.0 - 0.17, c + e * 1.0 + 0.17, 18.0, 18.75, 0.42, 0.62) } }
    if (hi) for (const e of [-1, 1]) { // the scrolls at its sides
      const q0: Contour = [[1.28, 15.4], [2.35, 15.4], [2.3, 15.75], [1.85, 15.85], [1.8, 16.45], [1.45, 17.0], [1.28, 17.6]], q = (e > 0 ? q0 : q0.slice().reverse()).map(([s, z]): XY => [c + e * s, z])
      K.plate(pale, f, q, [], 0.2); sides(pale, f, q, -0.25, 0.2); K.plate(pale, behind(f, 0.25), q.map(([s, z]): XY => [f.w - s, z]).reverse())
    }
  }

  // ------------------------------------------------------------------ link with the bronze wall, south wing
  {
    const f = K.walls([[-17.45, -6.7], [-17.45, -16.8]])[0]
    K.plain(red, f, 0, 15.4); K.quad(slate, [-17.45, -16.9, 15.4], [-7.4, -16.9, 15.4], [-7.4, -5.9, 15.4], [-17.45, -5.9, 15.4])
    K.plain(stone, K.walls([[-10, -6.78], [-9.1, -6.78]])[0], 15, 18.7) // the slot between the hall and the block
    box(dark, f, 0.35, 9.75, 0, 14.95, 0, 0.12); box(pale, f, 0, f.w, 15.1, 15.5, -0.3, 0.22)
    if (hi) for (let r = 0; r < 10; r++) for (let c = 0, s = 0.45; s < 9.3; c++) { const i = r * 17 + c, w = 0.8 + 1.1 * rnd(i), z = 4.2 + r * 1.07, h = 0.45 + 0.5 * rnd(i + 200); const b = Math.min(9.65, s + w); if (rnd(i + 70) < 0.34) box(dark, f, s + 0.08, b - 0.08, z, z + h, 0.12, 0.22 + 0.3 * rnd(i + 400)); s = b }
    if (hi) for (const y of [-8.6, -10.8, -13]) { K.block(pale, -14.9, -13.5, y - 0.6, y + 0.6, 15.3, 15.75); K.block(glass, -14.75, -13.65, y - 0.45, y + 0.45, 15.7, 15.85) }
  }
  {
    const R = 16.3, plan: XY[] = [[-18, -16.8], [-18.25, -51.4], [-8.85, -51.4], [-9.0, -32.85], [-3.1, -32.7], [-2.95, -36.7], [3.35, -36.7], [3.4, -38.25], [18.65, -38.25], [18.85, -8.1], [-7.5, -8.1], [-7.5, -16.8]]
    const n = [10, 3, 5, 2, 0, 2, 0, 5, 8]
    K.walls(plan, true).forEach((f, i) => {
      const holes: Contour[] = [], rows = i === 0 ? [14.35, 11.0, 7.65] : i > 1 && i < 8 ? [14.35, 11.0] : [14.35, 11.0, 7.65, 4.3]
      if (hi || i === 0 || i === 8) for (let j = 0; j < (n[i] ?? 0); j++) { const c = ((j + 0.5) * f.w) / n[i], w = 0.92
        if (!hi) { for (const [a, b] of [[rows.length > 3 ? 2.55 : 5.9, 14.35]]) holes.push(hole(red, glass, f, K.rect(c - w, c + w, a, b), 0.3)); continue }
        for (const t of rows) { holes.push(hole(red, glass, f, K.rect(c - w, c + w, t - 1.75, t), 0.3)); K.fill(pale, f, K.rect(c - 0.06, c + 0.06, t - 1.75, t), -0.22) }
        if (i === 0) for (const e of [-0.45, 0.45]) holes.push(hole(red, dark, f, K.rect(c + e - 0.12, c + e + 0.12, 4.2, 5.0), 0.25))
      }
      K.plate(red, f, K.whole(f, 0, R), holes)
    })
    K.plate(slate, level(R - 0.03), plan)
    K.moulding(pale, plan, true, [[0, 15.1], [0.14, 15.1], [0.14, 16.42], [-0.35, 16.42], [-0.35, 16.2]], false, (i) => i < 9)
    K.block(pale, -18.17, -17.6, -16.95, -16.63, 15.08, 16.44)
    // the glass pyramid over the hall
    const g: V3[] = [[-7.4, -29.6, 18.6], [9.4, -29.6, 18.6], [9.4, -10.6, 18.6], [-7.4, -10.6, 18.6]], ap: V3 = [1, -20.1, 21.9]
    prism(glass, g.map(([x, y]): XY => [x, y]), 16.2, 18.4); const eave = g.map(([x, y], i): V3 => [x + (i === 1 || i === 2 ? 0.25 : -0.25), y + (i > 1 ? 0.25 : -0.25), 18.5]); K.coneRoof(glass, eave, ap, { closed: true, floor: true })
    eave.forEach((e, i) => {
      rod(pale, e, ap, S(0.13, 0.2)); const q = eave[(i + 1) % 4]; if (!hi) return; rod(pale, e, q, 0.12)
      const L = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k]
      for (const k of [0.33, 0.66]) rod(pale, L(e, ap, k), L(q, ap, k), 0.06, false)
      for (const k of [0.25, 0.5, 0.75]) rod(pale, L(e, q, k), L(L(e, ap, 1 - 2 * Math.min(k, 1 - k) < 0.01 ? 0.98 : 2 * Math.min(k, 1 - k)), L(q, ap, 2 * Math.min(k, 1 - k) > 0.99 ? 0.98 : 2 * Math.min(k, 1 - k)), k), 0.06)
    })
    K.block(slate, 7.4, 18.3, -37.4, -32.2, 16.2, 18.9); K.block(slate, -8, -4, -32, -30.4, 16.2, 17.6)
    if (hi) for (let i = 0; i < 5; i++) K.block(pale, 8.1 + i * 2.05, 9.5 + i * 2.05, -36.6, -33, 18.85, 19.05)
  }

  // ------------------------------------------------------------------ the concrete block on the Alter Markt
  {
    const X0 = -9.9, X1 = 20.6, Y0 = -8.04, Y1 = 23.3, R = 19.3, [so, e, no] = K.walls([[X0, Y0], [X1, Y0], [X1, Y1], [X0, Y1]]), P = 0.95, pitch = (e.w - P) / 5, D = 2.3
    K.plain(pale, so, 0, R); K.plain(pale, K.walls([[-9.2, Y1], [-9.2, Y0]])[0], 0, R); K.quad(stone, [X0, Y1, 18.65], [-9.1, Y1, 18.65], [-9.1, Y0, 18.65], [X0, Y0, 18.65]); K.quad(slate, [X0, Y0, R], [X1, Y0, R], [X1, Y1, R], [X0, Y1, R])
    const rows: [number, number, 'g' | 'w' | 'l'][] = [[1.12, 3.5, 'g'], [4.75, 7.9, 'l'], [9.15, 11.35, 'w'], [12.6, 14.9, 'w'], [16.0, 17.75, 'l']], holes: Contour[] = []
    for (let b = 0; b < 5; b++) {
      const s0 = P + b * pitch, s1 = s0 + pitch - P, c = (s0 + s1) / 2
      for (const [z0, z1, k] of rows) {
        const q = K.rect(s0, s1, z0, z1), d = k === 'g' ? 3 : D; K.reveal(pale, e, q, 0, q, -d); K.fill(k === 'g' ? pale : k === 'w' || z0 < 5 ? glass : dark, e, q, -d); holes.push(q)
        if (hi && k !== 'g' && z0 < 15) for (const x of [0.33, 0.67]) box(dark, e, s0 + (s1 - s0) * x - 0.06, s0 + (s1 - s0) * x + 0.06, z0, z1, -D, -D + 0.12, 'et')
        if (k === 'g' && (hi || b % 2)) { box(b === 2 ? glass : dark, e, c - 1.3, c + 1.3, 0, 3.1, -3, -2.8); if (hi) box(pale, e, c - 0.25, c + 0.25, 0, 3.55, -0.2, 0.3) }
      }
      box(pale, e, s0 - 0.12, s1 + 0.12, 3.5, 4.75, 0, 1.1)
      for (const [r, z, d] of [[0, 4.15, 1.1], [1, 8.5, 0], [2, 11.95, 0], [3, 15.4, 0]]) { // Ernst Wille's bronze sculptures on the parapets
        if (!hi) { if (r === 0) box(dark, e, c - 1.1, c + 1.1, z - 0.32, z + 0.32, d, d + 0.35); continue }
        for (let j = 0; j < 4; j++) { const i = b * 40 + r * 9 + j, x = c - 1.2 + j * 0.62, h = 0.18 + 0.3 * rnd(i), o = 0.4 * (rnd(i + 31) - 0.5); box(dark, e, x, x + 0.34 + 0.16 * rnd(i + 5), z + o - h, z + o + h, d, d + 0.2 + 0.3 * rnd(i + 77)) }
        box(dark, e, c - 1.5, c + 1.5, z - 0.1, z + 0.12, d, d + 0.2)
      }
    }
    K.plate(pale, e, K.whole(e, 0, 17.9), holes)
    // the projecting roof slab on its flared beam ends
    const slab: V3[] = [[X0, Y0 - 0.12, 19.42], [X1 + 1.25, Y0 - 0.12, 19.42], [X1 + 1.25, Y1 + 0.12, 19.42], [X0, Y1 + 0.12, 19.42]]
    const fr = K.walls([[X0, Y0 - 0.12], [X1 + 1.25, Y0 - 0.12], [X1 + 1.25, Y1 + 0.12], [X0, Y1 + 0.12]], true); fr.forEach((f) => K.plain(stone, f, 18.65, 19.42))
    K.quad(slate, slab[0], slab[1], slab[2], slab[3]); K.quad(stone, [X1 - 0.5, Y1 + 0.12, 18.65], [X1 + 1.25, Y1 + 0.12, 18.65], [X1 + 1.25, Y0 - 0.12, 18.65], [X1 - 0.5, Y0 - 0.12, 18.65])
    K.plain(stone, e, 17.9, 18.65); box(stone, no, 0, no.w, 17.85, 18.7, -0.1, 0.12); box(stone, so, 0, so.w, 17.85, 18.7, -0.1, 0.12)
    if (hi) for (let b = 0; b < 6; b++) { const s = P / 2 + b * pitch, a = 0.47, w = 0.95, l = Math.max(0, s - w), r = Math.min(e.w, s + w); const lo = [e.at(s - a, 17.75, 0), e.at(s - a, 17.75, 0.25), e.at(s + a, 17.75, 0.25), e.at(s + a, 17.75, 0)], h = [e.at(l, 18.66, 0), e.at(l, 18.66, 1.15), e.at(r, 18.66, 1.15), e.at(r, 18.66, 0)]
      K.quad(stone, lo[1], lo[2], h[2], h[1]); K.quad(stone, lo[0], lo[1], h[1], h[0]); K.quad(stone, lo[2], lo[3], h[3], h[2]); K.quad(stone, lo[3], lo[2], lo[1], lo[0]) }
    // north side: the city's eagle, and the glazed strip under the eaves
    const gl = K.rect(10.6, 24, 14.4, 17.7); K.plate(pale, no, K.whole(no, 0, 17.9), [hole(pale, glass, no, gl, 0.3)])
    if (hi) for (let s = 11.8; s < 24; s += 1.22) box(pale, no, s - 0.05, s + 0.05, 14.4, 17.7, -0.3, -0.1, 'et')
    { const c = 3.1, z = 14.5, half: XY[] = [[0, 0], [0.22, 0.45], [0.75, 0.05], [0.72, 0.6], [1.15, 0.45], [1.05, 0.95], [1.5, 1.0], [1.35, 1.45], [1.75, 1.65], [1.25, 2.35], [0.6, 2.2], [0.3, 1.95], [0.32, 2.45], [0.7, 2.55], [0.45, 2.85], [0.12, 2.75]]
      const q: Contour = [...half.map(([s, y]): XY => [c + s, z + y]), [c, z + 2.35], ...half.slice(1).reverse().map(([s, y]): XY => [c - s, z + y])]
      if (hi) { K.plate(dark, no, q, [], 0.18); sides(dark, no, q, 0, 0.18) } else box(dark, no, c - 1.3, c + 1.3, z + 0.6, z + 2.4, 0, 0.18) }
    // five rows of ridged skylights
    const yA = -7.2, yp = 30 / 5, cells = hi ? [0, 1, 2, 3, 4] : [0]
    for (const i of cells) for (let j = 0; j < 9; j++) {
      const y0 = yA + i * yp + 0.25, y1 = hi ? y0 + yp - 0.6 : yA + 29.6, x0 = -8.9 + j * 2.5, x1 = x0 + 2.2, xm = x0 + 1.1, z = 19.4, t = 20.45
      K.quad(glass, [x1, y0, z], [x1, y1, z], [xm, y1, t], [xm, y0, t]); K.quad(slate, [x0, y1, z], [x0, y0, z], [xm, y0, t], [xm, y1, t]); K.tri(slate, [x0, y0, z], [x1, y0, z], [xm, y0, t]); K.tri(slate, [x1, y1, z], [x0, y1, z], [xm, y1, t])
      if (hi && j === 0) { K.block(pale, 14.1, 15.7, y0 + 0.4, y1 - 0.4, 19.4, 19.75); K.block(glass, 14.3, 15.5, y0 + 0.6, y1 - 0.6, 19.7, 19.85) }
    }
  }

  // ------------------------------------------------------------------ the low sandstone wing north-east, round the court
  {
    const f = K.walls([[16.8, 23.3], [16.8, 46]])[0], s = (y: number) => y - 23.3, holes: Contour[] = []
    for (const y of [25.3, 28.4, 31.5]) { holes.push(hole(red, glass, f, K.rect(s(y) - 0.72, s(y) + 0.72, 6.1, 8.6), 0.3)); box(red, f, s(y) - 0.85, s(y) + 0.85, 5.88, 6.1, 0, 0.2) }
    for (const y of [37.05, 42.2]) {
      const q = K.rect(s(y) - 1.55, s(y) + 1.55, 5.2, 9.85); holes.push(hole(red, glass, f, q, 0.6))
      box(pale, f, s(y) - 0.08, s(y) + 0.08, 5.2, 9.85, -0.6, -0.4, 't'); if (hi) { box(pale, f, s(y) - 1.55, s(y) + 1.55, 7.4, 7.55, -0.6, -0.42, 'e'); for (const e of [-1, 1]) box(red, f, s(y) + e * 0.8 - 0.72, s(y) + e * 0.8 + 0.72, 5.45, 6.05, -0.15, 0.15); box(red, f, s(y) - 1.7, s(y) + 1.7, 5.0, 5.2, 0, 0.25) }
    }
    if (hi) for (const y of [25.2, 28.3, 31.4, 34.7, 37.9]) for (let j = 0; j < 5; j++) for (const [a, b] of [[2.4, 3.7]]) holes.push(hole(red, dark, f, K.rect(s(y) + (j - 2) * 0.32 - 0.1, s(y) + (j - 2) * 0.32 + 0.1, a, b), 0.25))
    K.plate(red, f, [[0, 0], [f.w, 0], [f.w, 9.9], [0, 9.9]], holes)
    // roofs: the higher northern part, the lower southern one, the narrow light well behind the front wall
    const N = K.walls([[16.8, 46], [4.2, 46.05], [4.2, 34.4], [16.8, 34.4]]); K.plain(red, N[0], 0, 9.9); K.plain(red, N[1], 0, 9.9)
    const band = K.walls([[4.2, 34.4], [16.8, 34.4], [16.8, 46], [4.2, 46.05]], true); band.forEach((g) => { K.plain(stone, g, 9.85, 10.97, 0.08); }); K.moulding(stone, [[4.2, 34.4], [16.8, 34.4], [16.8, 46], [4.2, 46.05]], true, [[0, 9.85], [0.08, 9.85], [0.08, 9.86]])
    K.quad(slate, [4.12, 34.32, 10.97], [16.88, 34.32, 10.97], [16.88, 46.08, 10.97], [4.12, 46.13, 10.97])
    K.quad(slate, [1.9, 26.2, 9.9], [16.8, 26.2, 9.9], [16.8, 34.4, 9.9], [1.9, 34.4, 9.9])
    const well = K.walls([[1.9, 26.2], [16.4, 26.2]])[0]; K.plain(red, well, 0, 9.9); K.plain(red, K.walls([[2.0, 25.2], [2.0, 26.2]])[0], 0, 9.9)
    const inner = K.walls([[16.4, 26.2], [16.4, 23.3]])[0]; K.plain(red, inner, 0, 9.9); K.quad(red, [16.4, 23.3, 9.9], [16.8, 23.3, 9.9], [16.8, 26.2, 9.9], [16.4, 26.2, 9.9])
    const court = K.walls([[1.9, 34.4], [1.9, 25.3]])[0]; K.plate(red, court, K.whole(court, 0, 9.9), (hi ? [2.2, 4.4, 6.6] : []).map((c) => hole(red, glass, court, K.rect(c - 0.7, c + 0.7, 5.6, 8.4))))
    K.block(stone, -9.95, -6.4, 23.2, 34, 0, 12.1); K.block(stone, -9.9, 2.6, 23.2, 25.3, 0, 11.9); K.block(stone, -6.5, 2, 31.5, 35, 0, 9.0)
    K.plate(slate, level(7.75), [[-3.0, 34.8], [4.3, 34.8], [4.3, 46.1], [-0.6, 46.15]]); const nf = K.walls([[4.3, 46.08], [0.25, 46.12]])[0]; K.plain(red, nf, 0, 7.75)
    K.block(stone, 2, 4.4, 34.2, 36.6, 7.7, 11.2); if (hi) K.block(pale, 8, 14, 30.6, 31.8, 9.8, 11.2)
  }

  for (const p of [stone, pale, red, slate, glass, dark]) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] = Math.max(0, p.pos[i] - 0.1)
  // Night: the tower is floodlit in warm light from its foot to the lantern, its spire dimly; the loggia gets the light of the square, the rest almost none.
  const flood = (k: number) => ([x, y, z]: V3, n: V3) => {
    const up = n[2] > 0.6 ? 0.3 : 1, tower = Math.hypot(x - TX, y - TY) < 10.2 && (z > 12.2 || y > 37.5)
    if (tower) return k * up * (z > 12 ? 0.92 : 0.7)
    return x < -17 && y > 2 && y < 21 && z < 20 ? 0.42 * k * up : 0.1 * k * up
  }
  return [
    { part: stone, material: { ...finish('tuff-stone', 0xbca78b), floodlight: flood(1) } },
    { part: pale, material: { ...finish('pale-stone', 0xcbc2af), floodlight: flood(1) } },
    { part: red, material: finish('red-sandstone', 0xa67c70) },
    { part: slate, material: { ...finish('slate-roof', 0x6b7179), floodlight: flood(0.35) } },
    { part: glass, material: PALETTE.window },
    { part: dark, material: finish('dark-bronze', 0x55635c) },
  ]
}

if (import.meta.main) {
  for (const [hi, file, maxTris, maxBytes] of [[false, 'cologne-rathaus.glb', 6300, 247e3], [true, 'cologne-rathaus.detail.glb', 38000, 1.54e6]] as const) {
    if (process.env.ONLY && (process.env.ONLY === 'detail') !== hi) continue
    const parts = build(hi), slate = parts.findIndex((p) => p.material.name === 'slate-roof')
    // the loggia's dark columns and its inside are seen through its arches: they stay whole
    const gone = dropHidden(parts.map((p) => p.part), 26, 1, (m, [x, y, z]) => (m === slate && x < -18 && y > 3 && y < 19.6 && z > 5.7 && z < 8.6) || (hi && x > -23.2 && x < -18 && y > 4.3 && y < 18.3 && z > 5 && z < 13.6))
    const size = () => writeGlb('Historisches Rathaus Köln', parts), n = () => parts.reduce((a, p) => a + p.part.triangles, 0), t0 = n(), b0 = size().length
    if (!process.env.OPEN) closeUp(parts, roomFor(t0, maxTris, b0, maxBytes)) // OPEN=1: a quick look without the last step
    const glb = size(); await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
    console.log(file, n(), 'triangles (', gone, 'hidden ones dropped,', t0, 'before closing )', (glb.length / 1000).toFixed(0), 'kB', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
