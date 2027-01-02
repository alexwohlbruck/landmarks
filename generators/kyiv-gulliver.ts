/**
 * Gulliver shopping and office centre, Sportyvna Square 1A, Kyiv, 2013: procedural, CC0-1.0.
 * bun generators/kyiv-gulliver.ts
 *
 * A slab of glass with two long curved faces and a round bay between two flat
 * wings at each end, over an undercut foot; beside it a mall of stacked white
 * blocks, an oval glass block with a slanting roof and a podium of grey screens.
 *
 * FRAME: x east, y north, z up, metres, turned to bearing 325.9 (x runs towards
 * Lesi Ukrainky Boulevard, y towards Esplanadna Street). Anchor 30.52312 E
 * 50.43869 N. y = 0 is the lowest drawn ground, on the south side of the podium.
 * NO LIFT: the drawn ground climbs up to 9 m along Esplanadna Street, so every
 * sill follows it (GROUND) and plain wall runs down to y = 0.
 *
 * SOURCES (Wikimedia Commons, commons.wikimedia.org/wiki/File:...)
 * [A] Спортивная площадь (Киев).JPG, Artemka, CC BY-SA 4.0, 22 Aug 2013: from the air, west-south-west; the main view
 * [B] Kiev street Baseina.jpg, Tiia Monto, CC BY-SA 3.0, 6 Aug 2013: from the north-west; [B2] Kiev - yellow building2.jpg, same
 * [C] «Гулливер» и «Парус».JPG, Artemka, CC BY-SA 4.0, 28 July 2013: from the air, south-east
 * [D] Вид на Gulliver - panoramio.jpg, geka_b, CC BY-SA 3.0: from the east
 * [E] Aerial view of NSC Olimpiyskiy (1).jpg, Vasyatka1, CC BY-SA 4.0, 30 Apr 2016: mall from the south, far off
 * [F] Shiny Black and White, Kiev, Ukraine (30565644338).jpg, (44384603312).jpg, (30565645878).jpg, Andrew Milligan sumo, CC BY 2.0: Esplanadna front
 * [G] Бульвар Лесі Українки, Київ.jpg, V_Sykov, CC BY 2.0, 2 Jan 2022: foot of the tower, yellow name
 * Night: [H] Киев, 2020 (116).jpg, V_Sykov, CC BY 2.0, 17 Aug 2020; [I] Guliver.jpg, CC BY-SA 4.0, 7 Oct 2020: media screen.
 * Plan: OpenStreetMap way/272607734 and its parts (ODbL).
 *
 * PUBLISHED: roof 141.8 m, aerial 160.1 m, 35 floors, architect Tetiana
 * Hryhorova (uk.wikipedia.org/wiki/Гулівер_(хмарочос)); Serhii Babushkin and
 * Tetiana Hryhorova (en.wikipedia.org/wiki/Gulliver_(building)).
 * MEASURED FROM PHOTOS: cameras fitted to [A] and [B] with the roof held at
 * 141.8 m: podium 24.5 m (OSM 25), white block 48, upper block 62.3 (OSM 46),
 * flat slab 74, oval from 67 up to 80 (OSM 62), corner block 55, parapet bars
 * 145.5, mesh box 153, flues 149.5. Heights below 50 m are good to about 3 m
 * only: [A] and [B] do not agree better than that with [F].
 * The oval stands 6.5 m east and 13.5 m south of OSM's outline, which traced its
 * leaning roof; both cameras agree on that to about 3 m.
 * The white blocks are not in OSM; their plan comes from [A] and [E].
 * ESTIMATED: foot of the tower 17.3 m and how far it is set back, pane widths,
 * storeys of the corner block, the street blocks of Esplanadna (levels from
 * [F] by eye), the shop pavilion, all window divisions, depths of recesses.
 * INVENTED: entrance canopy, openings in the grey screens' ground floor,
 * the roof plant of the upper block, which offices are lit.
 *
 * NOT SEEN in an open photo: the boulevard side and the south-east end of the
 * tower below about 20 m, the podium's south-east front at street level (only [E]),
 * the inner court between the blocks.
 * NOT MODELLED: adverts (banner frames and media screen are blank), shop names,
 * the 2013 MERCATO letters, the terrace rail, lamps on the banner frames, small gear.
 * STATE: no report of war damage to the facade was found. The mall closed on
 * 30 Oct 2025 in an owners' dispute and reopened in part on 12 Dec 2025 (en.wikipedia).
 * The roof signs are those of 2016 [E] and 2020 [H]; no open photo after January 2022.
 * NIGHT, after [H] and [I]: scattered offices and the entrance hall (`window`), media
 * screen, SKYFITNESS sign and the blue line under it. The blue line on the
 * tower's edge and the red obstruction lights are left out; shops stay dark.
 */
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { FLOODLIGHT, finish } from './palette'
import { Pen, strokes, type Pt } from './lettering'
import { closeUp, roomFor } from './close-backs'


type P2 = [number, number]
const ROOF = 141.8, POD = 24.5, A_TOP = 48, B_TOP = 62.3
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const unit = (a: P2, b: P2): P2 => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l] }
const hash = (a: number, b: number) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s) }

/** The map's ground, metres over y = 0: rows from y = 60 down to -60, columns from x = -90 to 90, every 15 m. Sills follow it. */
const GROUND = [
  [1.4, 1.6, 2.0, 3.2, 5.0, 7.0, 9.0, 11.0, 12.1, 10.5, 6.9, 3.6, 2.2], [1.3, 1.7, 2.3, 3.2, 4.2, 5.3, 6.7, 8.4, 9.0, 7.7, 5.1, 2.7, 1.6], [1.3, 2.1, 2.6, 3.2, 3.6, 4.3, 5.2, 6.2, 6.6, 5.9, 4.2, 2.5, 1.6],
  [1.4, 2.0, 2.7, 3.0, 3.1, 3.4, 4.0, 4.7, 5.3, 5.1, 4.0, 2.7, 1.9], [1.0, 1.7, 2.3, 2.4, 2.3, 2.5, 2.9, 3.8, 4.4, 4.5, 3.7, 2.8, 2.3], [1.1, 1.6, 1.8, 1.6, 1.3, 1.2, 1.9, 2.9, 4.1, 4.4, 3.8, 3.1, 3.1],
  [2.2, 1.8, 1.5, 1.1, 0.2, 0.0, 0.9, 2.2, 3.7, 4.1, 4.0, 3.4, 3.6], [4.6, 3.1, 2.0, 1.1, 0.3, 0.1, 0.8, 2.1, 3.7, 4.4, 4.5, 4.2, 4.0], [8.3, 5.8, 3.9, 2.7, 1.9, 1.7, 2.3, 3.4, 4.6, 5.2, 5.1, 4.7, 4.4],
]
function ground([x, y]: P2) { const u = Math.min(11.999, Math.max(0, (x + 90) / 15)), v = Math.min(7.999, Math.max(0, (60 - y) / 15)), i = Math.floor(u), j = Math.floor(v); return lerp(lerp(GROUND[j][i], GROUND[j][i + 1], u - i), lerp(GROUND[j + 1][i], GROUND[j + 1][i + 1], u - i), v - j) }

/** A wall line with the outside on its right, and the outward normal at each point. */
type Line = { p: P2[]; n: P2[] }
/** A bent line with smooth normals, for a curved wall. */
const bent = (p: P2[]): Line => ({ p, n: p.map((q, i) => { const d = unit(p[Math.max(0, i - 1)], p[Math.min(p.length - 1, i + 1)]); return [d[1], -d[0]] }) })
const straight = (a: P2, b: P2, n: number): Line => { const d = unit(a, b), o: P2 = [d[1], -d[0]], t = Array.from({ length: n + 1 }, (_, i) => i / n); return { p: t.map((s) => [lerp(a[0], b[0], s), lerp(a[1], b[1], s)]), n: t.map(() => o) } }
const at = (l: Line, i: number, w: number, z: number): V3 => { const k = Math.floor(Math.min(i, l.p.length - 1.000001)), f = i - k, q = Math.min(k + 1, l.p.length - 1), m: P2 = [lerp(l.n[k][0], l.n[q][0], f), lerp(l.n[k][1], l.n[q][1], f)]; return [lerp(l.p[k][0], l.p[q][0], f) + m[0] * w, lerp(l.p[k][1], l.p[q][1], f) + m[1] * w, z] }

/** A strip along a line from (w0, z0) to (w1, z1), smooth along the curve. `dir`: 1 when it faces the outside or up, -1 inside or down. */
function strip(part: Part, l: Line, w0: number, z0: number, w1: number, z1: number, dir = 1, smooth = true, i0 = 0, i1 = l.p.length - 1) {
  const dw = w1 - w0, dz = z1 - z0, L = Math.hypot(dw, dz) || 1, a = (dz / L) * dir, b = (-dw / L) * dir
  for (let i = i0; i < i1; i++) {
    const A = at(l, i, w0, z0), B = at(l, i + 1, w0, z0), C = at(l, i + 1, w1, z1), D = at(l, i, w1, z1)
    const e = unit(l.p[i], l.p[i + 1]), f: P2 = [e[1], -e[0]]
    const N = (k: number): V3 => { const m = smooth ? l.n[k] : f; return [m[0] * a, m[1] * a, b] }
    part.tri(A, B, C, undefined, undefined, undefined, [N(i), N(i + 1), N(i + 1)]); part.tri(A, C, D, undefined, undefined, undefined, [N(i), N(i + 1), N(i)])
  }
}
/** A solid rail along a line: front, top, bottom (and back), ends closed. */
function rail(part: Part, l: Line, w0: number, w1: number, z0: number, z1: number, back = false, ends = true) {
  strip(part, l, w1, z0, w1, z1); strip(part, l, w1, z1, w0, z1); strip(part, l, w0, z0, w1, z0)
  if (back) strip(part, l, w0, z0, w0, z1, -1)
  if (ends) { const e = l.p.length - 1; part.quad(at(l, 0, w0, z0), at(l, 0, w1, z0), at(l, 0, w1, z1), at(l, 0, w0, z1)); part.quad(at(l, e, w1, z0), at(l, e, w0, z0), at(l, e, w0, z1), at(l, e, w1, z1)) }
}
/** An upright post on a line at index `i` (fractions allowed), `b` wide, from w0 to w1. */
function post(part: Part, l: Line, i: number, b: number, w0: number, w1: number, z0: number, z1: number, caps = false) {
  const k = Math.min(Math.floor(i), l.p.length - 2), d = unit(l.p[k], l.p[k + 1]), h = b / 2
  const q = (s: number, w: number, z: number): V3 => { const p = at(l, i, w, z); return [p[0] + d[0] * s * h, p[1] + d[1] * s * h, z] }
  part.quad(q(-1, w1, z0), q(1, w1, z0), q(1, w1, z1), q(-1, w1, z1)); part.quad(q(-1, w0, z0), q(-1, w1, z0), q(-1, w1, z1), q(-1, w0, z1)); part.quad(q(1, w1, z0), q(1, w0, z0), q(1, w0, z1), q(1, w1, z1))
  if (caps) { part.quad(q(-1, w1, z1), q(1, w1, z1), q(1, w0, z1), q(-1, w0, z1)); part.quad(q(-1, w0, z0), q(1, w0, z0), q(1, w1, z0), q(-1, w1, z0)); part.quad(q(1, w0, z0), q(-1, w0, z0), q(-1, w0, z1), q(1, w0, z1)) }
}
/** A prism over a convex counter-clockwise ring. */
function prism(part: Part, r: P2[], z0: number, z1: number, top: Part | null = part, bottom = false) {
  const R = (z: number) => r.map(([x, y]): V3 => [x, y, z])
  part.loft([R(z0), R(z1)]); if (top) top.cap(R(z1), true); if (bottom) part.cap(R(z0), false)
}
const rect = (c: P2, d: P2, a: number, b: number): P2[] => { const n: P2 = [-d[1], d[0]]; return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([s, t]) => [c[0] + d[0] * s * a + n[0] * t * b, c[1] + d[1] * s * a + n[1] * t * b]) }
/** A bar between two points, `b` thick. */
function bar(part: Part, a: V3, b: V3, t: number) {
  const d: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(...d), u = d.map((v) => v / L) as V3
  const s: V3 = Math.abs(u[2]) > 0.9 ? [1, 0, 0] : [u[1] / Math.hypot(u[0], u[1]), -u[0] / Math.hypot(u[0], u[1]), 0], v: V3 = [u[1] * s[2] - u[2] * s[1], u[2] * s[0] - u[0] * s[2], u[0] * s[1] - u[1] * s[0]], h = t / 2
  const ring = (p: V3) => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]): V3 => [0, 1, 2].map((k) => p[k] + (s[k] * i + v[k] * j) * h) as V3)
  const r0 = ring(a), r1 = ring(b); part.loft([r0, r1]); part.cap(r1, true); part.cap(r0, false)
}


/** Points along a smooth curve (Catmull-Rom) through `c`, `k` to a span. */
function spline(c: P2[], k: number): P2[] {
  const o: P2[] = [], g = (i: number): P2 => i < 0 ? [2 * c[0][0] - c[1][0], 2 * c[0][1] - c[1][1]] : i >= c.length ? [2 * c[c.length - 1][0] - c[c.length - 2][0], 2 * c[c.length - 1][1] - c[c.length - 2][1]] : c[i]
  for (let i = 0; i < c.length - 1; i++) for (let j = 0; j < k; j++) { const t = j / k, [a, b, d, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; o.push([0, 1].map((n) => 0.5 * (2 * b[n] + (d[n] - a[n]) * t + (2 * a[n] - 5 * b[n] + 4 * d[n] - e[n]) * t * t + (3 * b[n] - a[n] - 3 * d[n] + e[n]) * t * t * t)) as P2) }
  return [...o, c[c.length - 1]]
}
/** The line cut into `n` equal facets. */
function even(p: P2[], n: number): P2[] {
  const s = [0]; for (let i = 1; i < p.length; i++) s.push(s[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]))
  return Array.from({ length: n + 1 }, (_, k) => { const t = (s[s.length - 1] * k) / n; let i = 1; while (i < p.length - 1 && s[i] < t) i++; return lerp2(p[i - 1], p[i], (t - s[i - 1]) / (s[i] - s[i - 1])) })
}
/** A flat roof over any simple counter-clockwise outline, cut into ears. */
function lid(part: Part, ring: P2[], z: number, up = true) {
  const r = ring.map((_, i) => i), area = (a: P2, b: P2, c: P2) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  for (let guard = 0; r.length > 2 && guard < 999; guard++) {
    for (let i = 0; i < r.length; i++) {
      const [a, b, c] = [r[(i + r.length - 1) % r.length], r[i], r[(i + 1) % r.length]].map((k) => ring[k])
      if (area(a, b, c) <= 1e-9 || r.some((k) => { const q = ring[k]; return q !== a && q !== b && q !== c && area(a, b, q) >= 0 && area(b, c, q) >= 0 && area(c, a, q) >= 0 })) continue
      const v = (up ? [a, b, c] : [a, c, b]).map(([x, y]): V3 => [x, y, z]); part.tri(v[0], v[1], v[2]); r.splice(i, 1); break
    }
  }
}
/** Walls along an open or closed outline, outside on the right. */
const walls = (part: Part, p: P2[], z0: number, z1: number, closed = true) => { for (let i = 0; i < p.length - (closed ? 0 : 1); i++) { const a = p[i], b = p[(i + 1) % p.length]; part.quad([...a, z0], [...b, z0], [...b, z1], [...a, z1]) } }
/** A parapet on a closed outline: outside flush with the wall below, 0.4 m thick, with its top and back. */
function parapet(part: Part, p: P2[], z0: number, z1: number, t = 0.4) {
  const n = p.length, off = p.map((q, i): P2 => { const d0 = unit(p[(i + n - 1) % n], q), d1 = unit(q, p[(i + 1) % n]), a: P2 = [-d0[1], d0[0]], b: P2 = [-d1[1], d1[0]], k = Math.max(0.3, 1 + a[0] * b[0] + a[1] * b[1]); return [q[0] + ((a[0] + b[0]) / k) * t, q[1] + ((a[1] + b[1]) / k) * t] })
  for (let i = 0; i < n; i++) { const j = (i + 1) % n; part.quad([...p[i], z1], [...p[j], z1], [...off[j], z1], [...off[i], z1]); part.quad([...off[j], z0], [...off[i], z0], [...off[i], z1], [...off[j], z1]) }
}

type Kit = Record<'GL' | 'SP' | 'WN' | 'FR' | 'PN' | 'GY' | 'DK' | 'RF' | 'YE' | 'TV' | 'SKY', Part>
type Hole = { u0: number; u1: number; z0: number; z1: number; nx?: number; nz?: number[]; d?: number; lit?: number }

/** A flat wall from `a` to `b` (outside on the right) with one row of openings between z0 and z1: reveals, set-back glass and glazing bars. */
function wall(m: Kit, part: Part, a: P2, b: P2, u0: number, u1: number, z0: number, z1: number, holes: Hole[], fine: boolean, w = 0) {
  const d = unit(a, b), o: P2 = [d[1], -d[0]], P = (u: number, z: number, e = 0): V3 => [a[0] + d[0] * u + o[0] * (w + e), a[1] + d[1] * u + o[1] * (w + e), z]
  const Q = (g: Part, x0: number, x1: number, y0: number, y1: number, e = 0) => { if (x1 - x0 > 1e-3 && y1 - y0 > 1e-3) g.quad(P(x0, y0, e), P(x1, y0, e), P(x1, y1, e), P(x0, y1, e)) }
  let u = u0
  for (const h of holes) {
    Q(part, u, h.u0, z0, z1); Q(part, h.u0, h.u1, z0, h.z0); Q(part, h.u0, h.u1, h.z1, z1); u = h.u1
    const e = fine ? -(h.d ?? 0.35) : 0
    if (h.lit !== undefined) { const A = P(h.u0, h.z0, e), B = P(h.u1, h.z0, e), C = P(h.u1, h.z1, e), D = P(h.u0, h.z1, e), v = h.lit; m.WN.quad(A, B, C, D, [[v, 200], [v + 1, 200], [v + 1, 201], [v, 201]]) } else Q(m.GL, h.u0, h.u1, h.z0, h.z1, e)
    if (!fine) continue
    part.quad(P(h.u0, h.z0), P(h.u0, h.z0, e), P(h.u0, h.z1, e), P(h.u0, h.z1)); part.quad(P(h.u1, h.z0, e), P(h.u1, h.z0), P(h.u1, h.z1), P(h.u1, h.z1, e))
    part.quad(P(h.u0, h.z0), P(h.u1, h.z0), P(h.u1, h.z0, e), P(h.u0, h.z0, e)); part.quad(P(h.u0, h.z1, e), P(h.u1, h.z1, e), P(h.u1, h.z1), P(h.u0, h.z1))
    const t = 0.06, f = e + 0.12, nx = h.nx ?? 3
    for (let i = 1; i < nx; i++) { const c = lerp(h.u0, h.u1, i / nx); Q(m.FR, c - t, c + t, h.z0, h.z1, f); m.FR.quad(P(c - t, h.z0, e), P(c - t, h.z0, f), P(c - t, h.z1, f), P(c - t, h.z1, e)); m.FR.quad(P(c + t, h.z0, f), P(c + t, h.z0, e), P(c + t, h.z1, e), P(c + t, h.z1, f)) }
    for (const z of h.nz ?? []) { Q(m.FR, h.u0, h.u1, z - t, z + t, f - 0.03); m.FR.quad(P(h.u0, z + t, f - 0.03), P(h.u1, z + t, f - 0.03), P(h.u1, z + t, e), P(h.u0, z + t, e)); m.FR.quad(P(h.u0, z - t, e), P(h.u1, z - t, e), P(h.u1, z - t, f - 0.03), P(h.u0, z - t, f - 0.03)) }
  }
  Q(part, u, u1, z0, z1)
}


/**
 * A curtain wall: one sheet of glass per storey and facet, a dark blue spandrel row proud of it, upright bars per pane and
 * small opening lights. `bays` panes to a facet; `top` cuts the glass off on a slope.
 */
let storeyBase = 0, wallNo = 0
function curtain(m: Kit, l: Line, z0: number, floors: number, pitch: number, bays: number, fine: boolean, o: { lit?: number; group?: number; openers?: boolean; white?: boolean; frame?: Part } = {}) {
  const g = fine ? 1 : o.group ?? 1, e = l.p.length - 1, seed = ++wallNo, F = o.frame ?? m.FR
  for (let k = 0; k < floors; k += g) {
    const n = Math.min(g, floors - k), a = z0 + k * pitch, b = a + n * pitch, s = a + (fine ? pitch * 0.28 : n * pitch * 0.13), row = hash(k, seed) < (o.lit ?? 0)
    if (fine) { strip(m.SP, l, 0.1, a + 0.05, 0.1, s - 0.05, 1, false); strip(F, l, 0, a - 0.05, 0.1, a + 0.05); strip(F, l, 0.1, s - 0.05, 0, s + 0.05) } else strip(m.SP, l, 0, a, 0, s, 1, false)
    for (let i = 0; i < e; i++) {
      const lit = row && hash(Math.floor((i + seed) / 2) + k * 7, seed + 3) < 0.55
      if (fine && lit) { const A = at(l, i, 0, s), B = at(l, i + 1, 0, s), C = at(l, i + 1, 0, b), D = at(l, i, 0, b), u = ((i + seed * 9) * bays) % 240, v = storeyBase + k; m.WN.quad(A, B, C, D, [[u, v], [u + bays, v], [u + bays, v + 1], [u, v + 1]]) }
      else if (lit) { const y = s + pitch * 0.72; strip(m.WN, l, 0, s, 0, y, 1, false, i, i + 1); if (b - y > 0.1) strip(m.GL, l, 0, y, 0, b, 1, false, i, i + 1) }
      else strip(m.GL, l, 0, s, 0, b, 1, false, i, i + 1)
      if (fine && o.openers && (i * 2 + k + seed) % 6 === 0) post(F, l, i + 0.4 / bays, 0.08, 0, 0.1, s + 0.05, s + pitch * 0.42) // an opening light's edge
    }
  }
  const top = z0 + floors * pitch, step = fine ? 1 / bays : 1
  for (let i = step; i < e - 1e-6; i += step) post(F, l, i, fine ? 0.09 : 0.3, fine ? -0.05 : -0.1, fine ? 0.19 : 0.2, z0, top)
  for (const i of [0, e]) post(o.white ? m.PN : F, l, i, fine && !o.white ? 0.2 : 0.45, -0.1, 0.22, z0, top, true)
}

const CAPS: Record<string, [number, () => Pt[][]]> = {
  S: [0.62, () => new Pen().moveTo([0.52, 0.78]).cubicTo([0.46, 0.98], [0.1, 1], [0.1, 0.73], 5).cubicTo([0.1, 0.5], [0.54, 0.54], [0.54, 0.27], 5).cubicTo([0.54, 0], [0.14, 0], [0.08, 0.24], 5).paths], K: [0.66, () => [[[0.1, 0], [0.1, 1]], [[0.58, 0.97], [0.14, 0.46]], [[0.27, 0.6], [0.6, 0.03]]]], Y: [0.66, () => [[[0.04, 1], [0.32, 0.46], [0.6, 1]], [[0.32, 0.5], [0.32, 0]]]],
  F: [0.56, () => [[[0.1, 0], [0.1, 0.91], [0.52, 0.91]], [[0.1, 0.5], [0.46, 0.5]]]], I: [0.26, () => [[[0.11, 0], [0.11, 1]]]], T: [0.6, () => [[[0, 0.91], [0.58, 0.91]], [[0.29, 0.9], [0.29, 0]]]], N: [0.72, () => [[[0.1, 0], [0.1, 0.96], [0.58, 0.04], [0.58, 1]]]], E: [0.58, () => [[[0.52, 0.91], [0.1, 0.91], [0.1, 0.09], [0.52, 0.09]], [[0.1, 0.5], [0.47, 0.5]]]],
  G: [0.72, () => [[...new Pen().moveTo([0.6, 0.76]).cubicTo([0.48, 0.98], [0.09, 0.98], [0.09, 0.5], 6).cubicTo([0.09, 0.02], [0.5, 0.0], [0.6, 0.2], 6).paths[0], [0.6, 0.48], [0.36, 0.48]]]], U: [0.7, () => new Pen().moveTo([0.1, 1]).lineTo([0.1, 0.36]).cubicTo([0.1, 0], [0.56, 0], [0.56, 0.36], 6).lineTo([0.56, 1]).paths], L: [0.54, () => [[[0.1, 1], [0.1, 0.09], [0.5, 0.09]]]], V: [0.66, () => [[[0.05, 1], [0.32, 0.06], [0.59, 1]]]], R: [0.68, () => [[[0.1, 0], [0.1, 0.91], [0.38, 0.91], [0.55, 0.8], [0.55, 0.6], [0.38, 0.47], [0.12, 0.47]], [[0.36, 0.47], [0.58, 0]]]],
}
/** A word in plain capitals: width per cap height, and its strokes set out by `place`. */
const width = (w: string) => [...w].reduce((s, c) => s + CAPS[c][0] + 0.06, 0)
function word(part: Part, w: string, h: number, place: (u: number, v: number, o: number) => V3, flat: boolean, u0 = 0) {
  let u = u0
  const paths = [...w].flatMap((c) => { const [adv, p] = CAPS[c], x = u; u += adv + 0.06; return p().map((l) => l.map(([a, b]): Pt => [x + a, b])) })
  strokes(part, paths, { width: 0.17, depth: 0.22, back: !flat, flat, place: (a, b, o) => place(a * h, b * h, o) })
  return u
}

export function model(fine: boolean) {
  const P = () => new Part(), low = !fine; storeyBase = 0; wallNo = 0
  const GL = P(), WN = P(), PN = P(), GY = P(), DK = P(), TV = P()
  const m: Kit = { GL, WN, PN, GY, DK, TV, SP: low ? DK : P(), FR: low ? GY : P(), RF: low ? GY : P(), YE: P(), SKY: low ? TV : P() }

  // ---- tower ----
  const FOOT = 17.3, FL = 31, TP = (ROOF - 0.5 - FOOT) / FL
  const NE: P2[] = [[73.7, -43.3], [75.8, -30.6], [76.35, -16.8], [76.1, -4.7], [75, 6.2], [71.3, 27.6]], SW: P2[] = [[49.1, 26.5], [47, 17.6], [45.9, 4.9], [45.7, -11.9], [46.5, -21.4], [48.2, -33.5]]
  const bayN: P2[] = [[66.1, 24.2], [63.2, 25.6], [59.8, 26.1], [56.5, 25.4], [53.6, 23.6]], bayS: P2[] = [[56.2, -41], [58.7, -42.4], [62.3, -42.9], [65.4, -42.1], [68.2, -40.3]]
  const sides: [Line, number][] = [
    [bent(even(spline(NE, 6), (fine ? 10 : 6))), 4], [straight([71.3, 27.6], [66.1, 24.2], 1), 4], [bent(even(spline(bayN, 6), fine ? 5 : 3)), 2], [straight([53.6, 23.6], [49.1, 26.5], 1), 4],
    [bent(even(spline(SW, 6), (fine ? 9 : 5))), 4], [straight([48.2, -33.5], [49.9, -44.9], fine ? 2 : 1), 4], [straight([49.9, -44.9], [56.2, -41], 1), 5], [bent(even(spline(bayS, 6), fine ? 5 : 3)), 2], [straight([68.2, -40.3], [73.7, -43.3], 1), 4],
  ]
  sides.forEach(([l, b], i) => curtain(m, l, FOOT, FL, TP, b, fine, { lit: 0.34, group: 3, openers: i !== 5, white: true }))
  const plan: P2[] = sides.flatMap(([l]) => l.p.slice(0, -1))
  lid(m.RF, plan, ROOF - 0.1); lid(DK, plan, FOOT - 0.08, false)
  for (const [l] of sides) { rail(PN, l, -0.1, 0.32, ROOF - 0.55, ROOF + 0.15, true); rail(PN, l, -0.05, 0.3, FOOT - 0.35, FOOT + 0.1, fine) }
  // the parapet screen of upright bars
  for (const [l] of sides) {
    const n = l.p.length - 1
    if (fine) { for (const z of [143.2, 145.3]) rail(m.FR, l, -0.6, -0.33, z, z + 0.14, true); const L = l.p.slice(1).reduce((s, q, i) => s + Math.hypot(q[0] - l.p[i][0], q[1] - l.p[i][1]), 0), c = Math.round(L / 1.9); for (let i = 0; i <= c; i++) post(PN, l, (i * n) / c, 0.3, -0.43, -0.25, ROOF, 145.7, true) }
    else rail(PN, l, -0.5, -0.3, ROOF + 0.1, 145.4, true)
  }
  { // white plant house, the big mesh box over it, platforms, mast
    const a: P2[] = [[58, -24.5], [70, -24.5], [70, 15], [64.5, 18.5], [58, 18]]; prism(PN, a, ROOF - 0.1, 146.5, m.RF)
    const b: P2[] = [[57, -25.5], [71, -25.5], [71, 9.5], [57, 9.5]]
    prism(GY, b, 146.5, 153, m.RF, true)
    if (fine) for (let i = 0; i < 4; i++) { const p = b[i], q = b[(i + 1) % 4], L = Math.hypot(q[0] - p[0], q[1] - p[1]), l = straight(p, q, 1), c = Math.round(L / 2.4); for (let j = 1; j < c; j++) post(m.FR, l, j / c, 0.12, 0, 0.12, 146.5, 153); for (const z of [146.5, 149.7, 152.86]) rail(m.FR, l, 0, 0.2, z, z + 0.14, false, true) }
    prism(DK, [[71, -20], [75, -20], [75, 6], [71, 6]], 146.2, 146.8, DK, true); for (const y of [-18, -6, 6]) prism(GY, rect([72.8, y], [1, 0], 0.25, 0.25), ROOF - 0.1, 146.3)
    const c: P2 = [74, -11.5], s = 0.6, z0 = 146.7
    if (fine) { const q = (i: number): P2 => [c[0] + s * [-1, 1, 1, -1][i % 4], c[1] + s * [-1, -1, 1, 1][i % 4]]; for (let i = 0; i < 4; i++) { bar(m.FR, [...q(i), z0], [...q(i), 157], 0.18); for (let k = 0; k < 6; k++) { const y = z0 + (10.3 * k) / 6, e = z0 + (10.3 * (k + 1)) / 6; bar(m.FR, [...q(i + (k % 2)), y], [...q(i + 1 - (k % 2)), e], 0.1); bar(m.FR, [...q(i), e], [...q(i + 1), e], 0.1) } } prism(m.FR, rect(c, [1, 0], 0.9, 0.9), 156.9, 157.9, m.FR, true); bar(m.FR, [...c, 157.8], [...c, 160.1], 0.16) }
    else { prism(m.FR, rect(c, [1, 0], 0.5, 0.5), z0, 157.5); prism(m.FR, rect(c, [1, 0], 0.15, 0.15), 157.5, 160.1) }
  }
  { // the service strip on the south-west side: a bundle of flues and a gallery on every storey
    const l = straight([48.2, -33.5], [49.9, -44.9], 1), L = Math.hypot(1.7, 11.4), R = (u: number, w: number): P2 => { const p = at(l, u / L, w, 0); return [p[0], p[1]] }, zb = POD - 0.85
    for (const u of fine ? [0.5, 1.15, 1.8, 2.45] : [1.45]) { const c = R(u, 0.85), r = fine ? 0.3 : 1.1, n = fine ? 8 : 4; prism(m.FR, Array.from({ length: n }, (_, i): P2 => { const t = (i * 2 * Math.PI) / n + 0.6; return [c[0] + r * Math.cos(t), c[1] + r * Math.sin(t)] }), zb, 149.4) }
    for (let k = 7; k < FL; k += fine ? 1 : 2) { const z = FOOT + k * TP; prism(PN, ccw([R(3, 0.1), R(3, 1.6), R(6.6, 1.6), R(6.6, 0.1)]), z - 0.15, z + 0.15, PN, true); if (fine) { const q = straight(R(3, 1.5), R(6.6, 1.5), 1); rail(PN, q, -0.05, 0.05, z + 1, z + 1.1, true); for (const i of [0, 0.5, 1]) post(PN, q, i, 0.08, -0.04, 0.04, z + 0.1, z + 1.05, true); bar(m.FR, [...R(0.2, 1.3), z], [...R(2.8, 1.3), z], 0.14) } }
    for (const u of [3, 6.6]) { const c = R(u, 1.55); prism(PN, rect(c, [1, 0], 0.11, 0.11), zb, ROOF + 2.5) }
  }
  { // the foot: a dark glazed hall set back under the tower, its doors on the square
    const c: P2 = [61, -8], inn = plan.map((p): P2 => { const d = unit(c, p), L = Math.hypot(p[0] - c[0], p[1] - c[1]); return [c[0] + d[0] * (L - 2.6), c[1] + d[1] * (L - 2.6)] })
    const r = inn.filter((_, i) => low || i % 2 === 0 || i > 11)
    for (let i = 0; i < r.length; i++) { // tall panes between dark piers, above the drawn ground; only the square's side is lit
      const a = r[i], b = r[(i + 1) % r.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), g = Math.max(ground(a), ground(b)) + 0.5
      if (L < 2.2 || (a[0] < 49 && b[0] < 49)) { walls(DK, [a, b], 0, FOOT, false); continue }
      wall(m, DK, a, b, 0, L, 0, FOOT, [{ u0: 0.6, u1: L - 0.6, z0: g, z1: 15.4, nx: Math.max(2, Math.round(L / 1.7)), nz: [g + 3.2, g + 6.4], d: 0.35, ...(a[1] > 20 && b[1] > 20 ? { lit: i } : {}) }], fine)
    }
    if (fine) { // canopy over the doors and the yellow name above it
      const f = ground([60, 26]), z = Math.max(f, ground([66, 26]), ground([54, 26])) + 4.6; prism(m.FR, [[53.5, 20.5], [66.5, 20.5], [66.5, 27.5], [53.5, 27.5]], z, z + 0.45, m.FR, true)
      for (const x of [54.2, 65.8]) prism(m.FR, rect([x, 26.8], [1, 0], 0.16, 0.16), 0, z + 0.1)
      const h = 1.5, W = width('GULLIVER') * h; word(m.YE, 'GULLIVER', h, (u, v, o) => [60 + W / 2 - u, 27.1 + o, z + 0.45 + v], false)
    }
  }
  // ---- corner block between tower and podium ----
  {
    const r: P2[] = [[41.5, 39.3], [42.1, 25.8], [50, 25.8], [56.3, 24.4], [55.8, 33.5]], T = 55
    for (const [a, b, n] of [[r[3], r[4], 2], [r[4], r[0], 4]] as [P2, P2, number][]) { const l = straight(a, b, fine ? n : n / 2); walls(PN, [a, b], 0, 14, false); curtain(m, l, 14, 9, (53.4 - 14) / 9, 3, fine, { lit: 0.3, openers: true, group: 3 }); rail(PN, l, 0, 0.3, 13.6, 14.05); rail(PN, l, 0, 0.25, 53.35, T, false) }
    walls(PN, [r[1], r[2]], POD, T, false); walls(PN, [r[0], r[1]], 0, T, false); PN.quad([...r[2], 0], [...r[3], 0], [...r[3], T], [...r[2], T]); walls(PN, [r[1], r[2]], 0, POD, false)
    lid(m.RF, r, T - 0.7); parapet(PN, r, T - 0.7, T)
    // the low shop pavilion before it
    const q: P2[] = [[58, 31], [58, 39.1], [41.3, 39.95], [41.8, 31]], Z = 16.3
    for (const [a, b] of [[q[0], q[1]], [q[1], q[2]]]) { const L = Math.hypot(b[0] - a[0], b[1] - a[1]); wall(m, GY, a, b, 0, L, 0, 11.4, L > 9 ? [{ u0: 5, u1: 6.6, z0: 8.3, z1: 10.7, nx: 1 }, { u0: 9, u1: 10.6, z0: 8.3, z1: 10.7, nx: 1 }] : [], fine); wall(m, GY, a, b, 0, L, 11.4, Z, [{ u0: 0.6, u1: L - 0.6, z0: 12.2, z1: 14.9, nx: Math.round(L / 2.6) }], fine) }
    walls(GY, [q[2], q[3], q[0]], 0, Z, false); lid(m.RF, q, Z)
    if (fine) for (const [a, b] of [[q[0], q[1]], [q[1], q[2]]]) { const l = straight(a, b, 1), n = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 1.4); for (const z of [0.5, 1]) rail(m.FR, l, -0.3, -0.22, Z + z, Z + z + 0.08, true, true); for (let i = 0; i <= n; i++) post(m.FR, l, i / n, 0.07, -0.3, -0.23, Z, Z + 1, true) }
  }
  // ---- podium: grey screens over the shops ----
  const pod: P2[] = [[-77, 39.5], [-68.2, 26.1], [-64.5, 20.3], [-58, 4.1], [-53.4, -15.9], [-53.8, -34.3], [-49.2, -34.3], [-48.7, -38.4], [-42.9, -38.5], [-42.8, -47.2], [-34.2, -49], [39.5, -45.4], [50.4, -44.4], [49, -33.5], [46.9, -12], [46.9, 5], [47.9, 17.6], [49.9, 25.6], [42.6, 26.1], [42.2, 31.2], [41.4, 39.5]]
  lid(m.RF, pod, POD - 0.8); parapet(PN, pod, POD - 0.8, POD)
  const shops = (a: P2, b: P2, top: number, w: number, gap: number): Hole[] => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.floor(L / (w + gap))), o: Hole[] = []; for (let i = 0; i < n; i++) { const c = ((i + 0.5) * L) / n, g = Math.max(ground(lerp2(a, b, (c - w / 2) / L)), ground(lerp2(a, b, (c + w / 2) / L))) + 0.7; if (top - g > 1.8) o.push({ u0: c - w / 2, u1: c + w / 2, z0: g, z1: top, nx: 3, nz: top - g > 4 ? [top - 1.5] : [], d: 0.4 }) } return o }
  for (let i = 0; i < 12; i++) {
    const a = pod[i], b = pod[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), sw = i < 10
    wall(m, sw ? PN : GY, a, b, 0, L, 0, 6.6, sw && L > 4 ? shops(a, b, 5.6, Math.min(5, L - 2), 1.2) : [], fine)
    if (i !== 10) walls(GY, [a, b], 6.6, POD, false)
    else { const c = [21.5, 25.2, 28.9, 32.6, 36.3]; for (const z of [6.6, 12.5, 18.5]) wall(m, GY, a, b, 0, L, z, z === 18.5 ? POD : z + (z === 6.6 ? 5.9 : 6), c.map((u) => ({ u0: u - 1.3, u1: u + 1.3, z0: z + 1.6, z1: z + 4.2, nx: 2 })), fine) }
    const l = straight(a, b, 1)
    if (fine) { if (sw) rail(PN, l, 0, 0.3, 6.3, 6.9); rail(PN, l, 0, 0.18, POD - 0.9, POD) }
    if (fine && sw && L > 3) { const n = Math.max(1, Math.round(L / 2.9)); for (let j = 0; j <= n; j++) post(m.FR, l, j / n, 0.12, 0, 0.34, 7.2, POD - 1, true); for (const z of [8, 12, 16, 20]) rail(m.FR, l, 0, 0.27, z, z + 0.12, false, false) }
  }
  walls(GY, pod.slice(12, 19), 0, POD, false) // against the tower's foot
  { // Esplanadna street: shop windows, a wall of framed banner panels (left blank), a loggia
    const a = pod[20], b = pod[0], L = a[0] - b[0], cols = Math.round(L / 9.1), l = straight(a, b, 1)
    wall(m, PN, a, b, 0, L, 0, 13.4, shops(a, b, 12.6, 11, 2).map((h) => ({ ...h, nx: 7 })), fine); rail(m.FR, l, 0, 1.1, 13.4, 13.75)
    wall(m, PN, a, b, 0, L, 13.75, POD, [[28.5, 35.3], [64.9, 71.7]].map(([u0, u1]) => ({ u0, u1, z0: 18.6, z1: 22.2, nx: 3, d: 1.2 })), fine)
    for (let i = 0; i < cols; i++) { const u0 = ((i + 0.08) * L) / cols, u1 = ((i + 0.92) * L) / cols, c = (u0 + u1) / 2; if (Math.abs(c - 31.9) < 4 || Math.abs(c - 68.3) < 4) continue; const q = straight(lerp2(a, b, u0 / L), lerp2(a, b, u1 / L), 1); rail(GY, q, 0, 0.35, 14.6, 23.3); if (fine) for (const s of [0, 1]) post(m.FR, q, s, 0.22, 0, 0.5, 14.3, 23.6, true) }
    walls(PN, [pod[19], pod[20]], 0, POD, false)
    rail(PN, l, 0, 0.25, POD - 0.9, POD)
  }
  // ---- white block on the podium: frames round bands of glass ----
  const A: P2[] = [[-34, -48.6], [39.5, -45.2], [39.5, 22.4], [5.9, 22.4], [5.9, 5], [-34, 5]], rows: [number, number, number, number][] = [[POD - 0.85, 34.8, 25.6, 34], [34.8, 40.2, 35.9, 39.2], [40.2, A_TOP, 41.2, 45.9]]
  const glassy = (a: P2, b: P2, big: [number, number][], small: number[], recess: [number, number] | null) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    for (const [z0, z1, s, t] of rows) {
      const h: Hole[] = [...big.map(([u0, u1]): Hole => ({ u0, u1, z0: s, z1: t, nx: Math.max(2, Math.round((u1 - u0) / 1.6)), nz: t - s > 6 ? [s + 2.9, s + 4.4] : t - s > 4 ? [s + 1.5] : [], d: 0.5 })), ...small.map((u): Hole => ({ u0: u - 0.9, u1: u + 0.9, z0: s + 0.5, z1: Math.min(t - 0.3, s + 3), nx: 2, d: 0.3 }))].sort((p, q) => p.u0 - q.u0)
      wall(m, PN, a, b, 0, L, z0, z1, h, fine)
      if (fine && t - s > 6) for (const u of small) { const l = straight(lerp2(a, b, (u - 0.9) / L), lerp2(a, b, (u + 0.9) / L), 1); rail(DK, l, 0, 0.08, s + 5, s + 7.4) }
    }
    if (recess && fine) { const l = straight(lerp2(a, b, recess[0] / L), lerp2(a, b, recess[1] / L), 1); for (const z of [34.6, 40, 47.2]) rail(PN, l, 0, 0.35, z - 0.35, z + 0.35) }
  }
  glassy(A[5], A[0], [[1.6, 7.6], [27, 52.4]], [10.9, 13.6, 16.4, 23], [0, 53.5]); glassy(A[0], A[1], [[1.2, 18.4], [37.5, 52], [54, 71.5]], [22.5, 26.5, 30.5, 34], [0, 73.4])
  { // the street side: a block flush with the banner wall over an open storey, and a higher one set back behind it
    const F: P2[] = [[41.3, 22.35], [41.3, 39.2], [0, 39.2], [0, 30], [5.9, 22.35]], f = 41.3, G: P2[] = [[39.5, 22.25], [39.5, 31], [5.9, 31], [5.9, 22.25]]
    wall(m, PN, [41.3, 36.6], [0, 36.6], 0, f, POD - 0.85, 28.4, (fine ? [1, 8, 15, 22, 29, 35.5] : [1, 21]).map((u) => ({ u0: u, u1: u + (fine ? 5 : 19), z0: 25.6, z1: 27.9, nx: 3, d: 0.2 })), fine)
    DK.quad([0, 39.2, 28.3], [41.3, 39.2, 28.3], [41.3, 36.6, 28.3], [0, 36.6, 28.3]); PN.quad([0, 36.6, POD - 0.85], [0, 30, POD - 0.85], [0, 30, 28.3], [0, 36.6, 28.3])
    wall(m, PN, F[1], F[2], 0, f, 28.3, 37.8, [{ u0: 1, u1: 21, z0: 30.3, z1: 36.4, nx: 13, nz: [33.3], d: 0.2 }, { u0: 22.2, u1: 31, z0: 30.3, z1: 36.4, nx: 5, d: 1.8 }, { u0: 32.2, u1: 40.3, z0: 30.3, z1: 36.4, nx: 7, nz: [33.3], d: 0.2 }], fine)
    walls(PN, [F[2], F[3]], 28.3, 37.8, false); walls(PN, [F[3], F[4]], POD - 0.85, 37.8, false); walls(PN, [F[0], F[1]], 28.3, 37.8, false); walls(PN, [F[0], [41.3, 36.6]], POD - 0.85, 28.3, false); walls(PN, [[39.45, 22.35], F[0]], POD - 0.85, 37.8, false); lid(m.RF, F, 37.2); parapet(PN, F, 37.2, 37.8)
    wall(m, PN, G[1], G[2], 0, 33.6, 37.1, 51, [{ u0: 1, u1: 7, z0: 45, z1: 49.5, nx: 3, d: 1.8 }, { u0: 8, u1: 31.3, z0: 45, z1: 49.5, nx: 13, nz: [47.2], d: 0.3 }], fine)
    walls(PN, [G[0], G[1]], 37.1, 51, false); walls(PN, [G[2], G[3]], 37.1, 51, false); lid(m.RF, G, 50.3); parapet(PN, G, 50.3, 51)
  }
  walls(PN, [A[1], A[2]], POD - 0.8, A_TOP, false); walls(PN, [A[3], A[4], A[5]], POD - 0.8, A_TOP, false); lid(m.RF, A, A_TOP - 0.8); parapet(PN, A, A_TOP - 0.8, A_TOP)
  { // stepped terrace with the chillers
    const r: P2[] = [[-21, -47.4], [-9.2, -46.9], [-9.2, -25.6], [-21, -25.6]]; prism(PN, r, A_TOP - 0.8, 51.6, m.RF)
    for (const [x, z] of [[-28, A_TOP - 0.8], [-16, 51.55]]) for (let i = 0; i < (fine ? 4 : 1); i++) { const y = fine ? -45 + i * 5.1 : -37.3; prism(m.FR, rect([x, y], [0, 1], fine ? 1.9 : 9, 1.5), z, z + 2); if (fine) for (const s of [-0.95, 0.95]) { const o = Array.from({ length: 8 }, (_, j): P2 => [x + 0.75 * Math.cos((j * Math.PI) / 4), y + s + 0.75 * Math.sin((j * Math.PI) / 4)]); prism(DK, o, z + 1.95, z + 2.2) } }
  }
  // ---- upper block by the tower ----
  const B: P2[] = [[-9.4, -47.4], [39.5, -45.1], [39.5, 22.3], [6, 22.3], [6, -7], [-9.4, -7.8]], zb = A_TOP - 0.8
  {
    const L = 48.95; wall(m, PN, B[0], B[1], 0, L, zb, B_TOP, [{ u0: 27, u1: 47, z0: 51, z1: 59.5, nx: 12, nz: [53.5, 56.5], d: 0.5 }], fine); walls(PN, [B[1], B[2]], zb, B_TOP, false)
    wall(m, PN, B[2], B[3], 0, 33.5, zb, B_TOP, [{ u0: 5.5, u1: 32.3, z0: 51.5, z1: 60.6, nx: 17, nz: [54.3, 57.6], d: 0.6 }], fine); walls(PN, [B[3], B[4]], zb, B_TOP, false); walls(PN, [B[4], B[5]], zb, B_TOP, false)
    wall(m, PN, B[5], B[0], 0, 39.6, zb, B_TOP, [{ u0: 3, u1: 17.5, z0: 52.5, z1: 59.6, nx: 8, nz: [56], d: 1.5 }, { u0: 21, u1: 38, z0: 57.4, z1: 59.6, nx: 10, d: 0.3 }], fine)
    lid(m.RF, B, B_TOP - 0.8); parapet(PN, B, B_TOP - 0.8, B_TOP)
    if (fine) for (let i = 0; i < 4; i++) prism(m.FR, rect([18 + (i % 2) * 10, -30 + Math.floor(i / 2) * 14], [1, 0], 2.4, 1.6), B_TOP - 0.85, B_TOP + 1.1)
    // the lattice that carries the SKYFITNESS sign
    const F = straight([35.5, 17], [7.5, 17], 1), z0 = B_TOP + 0.7, z1 = 71.8, n = fine ? 9 : 4
    for (let i = 0; i <= n; i++) { post(m.FR, F, i / n, fine ? 0.18 : 0.35, -0.2, 0, B_TOP - 0.85, z1, true); if (i % (fine ? 3 : 2) === 0) { const t = at(F, i / n, -0.1, z1 - 1.5), g = at(F, i / n, -4, B_TOP - 0.85); bar(m.FR, g, t, 0.2) } }
    for (const z of fine ? [z0, 65.3, 67.5, 69.7, z1 - 0.15] : [z0, z1 - 0.3]) rail(m.FR, F, -0.11, -0.04, z, z + (fine ? 0.16 : 0.3), true)
    prism(GY, [[35.4, 16.76], [35.4, 16.86], [7.6, 16.86], [7.6, 16.76]], 64.6, 69.9, GY, true)
    const h = 3.5, W = width('SKYFITNESS') * h + 4.7, x0 = 21.38 + W / 2; word(m.SKY, 'SKYFITNESS', h, (u, v, o) => [x0 - 4.7 - u, 16.82 + o, 65.2 + v], low)
    const c: V3 = [x0 - 2, 16.85, 67.1], ring = Array.from({ length: fine ? 16 : 8 }, (_, i): P2 => { const t = (i * 2 * Math.PI) / (fine ? 16 : 8); return [c[0] + 2.05 * Math.cos(t), c[2] + 2.05 * Math.sin(t)] }), q = (p: P2, y: number): V3 => [p[0], y, p[1]]
    for (let i = 0; i < ring.length; i++) { const a = ring[i], b = ring[(i + 1) % ring.length]; m.SKY.tri([c[0], 17.1, c[2]], q(b, 17.1), q(a, 17.1)); if (fine) { m.SKY.tri([c[0], 16.85, c[2]], q(a, 16.85), q(b, 16.85)) } m.SKY.quad(q(a, 16.85), q(a, 17.1), q(b, 17.1), q(b, 16.85)) }
    { const q = 4.2, X = 21.57 - (width('GULLIVER') * q) / 2; word(m.YE, 'GULLIVER', q, (u, v, o) => [X + u, 16.78 - o, 65.3 + v], low) }
    rail(m.SKY, straight([37, 22.3], [8, 22.3], 1), 0.02, 0.22, B_TOP - 0.55, B_TOP - 0.2) // the line of blue light on the parapet
  }
  // ---- oval block with its slanting roof, and the flat slab with the media screen ----
  {
    const key: P2[] = [[-20.6, -0.6], [-14.5, -2], [-9.7, -2.5], [-5.6, -1.5], [-1.3, 1.5], [0.9, 5.7], [1.2, 10.9], [0.2, 17.9], [-2.6, 24.5], [-6.4, 30.2], [-12.6, 35.2], [-19, 38.1], [-25.3, 39.2], [-33, 39.2], [-36.1, 38.2], [-40.1, 35.7], [-41.8, 32.8], [-42.5, 29.1], [-42.9, 22.8], [-42, 19.1], [-40.2, 15.2], [-36.5, 10], [-31.4, 5.6], [-25.9, 1.7], [-20.6, -0.6]].map(([x, y]): P2 => [x + 6.5, y - 13.5]) // where the cameras see it; OSM traced a leaning roof
    const n = fine ? 24 : 14, p = even(key, n), l: Line = bent(p); { const d = unit(p[n - 1], p[1]); l.n[0] = l.n[n] = [d[1], -d[0]] }
    const zt = (q: V3 | P2) => 67 + 0.285 * (7.7 - q[0]), pitch = 4.05, f = 9, base = POD - 0.85, mid = POD + f * pitch
    strip(GL, l, 0, base, 0, POD, 1, false); storeyBase = 70; curtain(m, l, POD, f, pitch, 3, fine, { lit: 0.25, group: 3, openers: true })
    const edge = (i: number, w: number, dz: number): V3 => { const a = at(l, i, w, 0); return [a[0], a[1], zt(at(l, i, 0, 0)) + dz] }
    for (let i = 0; i < n; i++) {
      const A0 = at(l, i, 0, mid), B0 = at(l, i + 1, 0, mid); GL.quad(A0, B0, edge(i + 1, 0, -2.3), edge(i, 0, -2.3))
      for (let z = mid + pitch; fine && z < Math.min(zt(l.p[i]), zt(l.p[i + 1])) - 2.6; z += pitch) strip(m.FR, l, 0, z - 0.08, 0.1, z, 1, true, i, i + 1), strip(m.FR, l, 0.1, z, 0, z + 0.08, 1, true, i, i + 1)
      for (let j = 0; j < (fine ? 3 : 1); j++) { const u = i + j / 3; post(m.FR, l, u, fine ? 0.09 : 0.3, fine ? -0.05 : -0.1, fine ? 0.19 : 0.2, mid, zt(at(l, u, 0, 0)) - 2.2) }
      for (const [a, b] of [[[0, -2.3], [0.3, -2.3]], [[0.3, -2.3], [0.3, 0]], [[0.3, 0], [-0.4, 0]], [[-0.4, 0], [-0.4, -0.8]]] as [P2, P2][]) PN.quad(edge(i, a[0], a[1]), edge(i + 1, a[0], a[1]), edge(i + 1, b[0], b[1]), edge(i, b[0], b[1]))
      const c: V3 = [-14.5, 5.5, zt([-14.5, 5.5]) - 0.8]; m.RF.tri(c, edge(i, -0.4, -0.8), edge(i + 1, -0.4, -0.8))
    }
    const S: P2[] = [[-30, -25], [-9.6, -25], [-9.6, -6], [-30, -6]], T = 74.2, zs = A_TOP - 0.8 // the slab
    const w0 = S[3], w1 = S[0], L = 19; let z = zs
    for (let k = 0; k < 6; k++) { const e = k === 5 ? T : 51 + k * 4.05; wall(m, PN, w0, w1, 0, L, z, e, [{ u0: 2.8, u1: 4.5, z0: z + (k ? 1 : 1.2), z1: z + (k ? 3 : 2.9), nx: 1, d: 0.3 }, { u0: 17, u1: 18.3, z0: z + 0.12, z1: e - (k === 5 ? 2 : 0.06), nx: 1, d: 0.25 }], fine); z = e }
    walls(PN, S, zs, T, false); lid(m.RF, S, T - 0.6); parapet(PN, S, T - 0.6, T)
    const q = straight(lerp2(w0, w1, 5.7 / L), lerp2(w0, w1, 15.9 / L), 1); rail(DK, q, 0, 0.45, 50.8, 73.4); rail(TV, { p: [lerp2(q.p[0], q.p[1], 0.03), lerp2(q.p[0], q.p[1], 0.97)], n: q.n }, 0.4, 0.55, 51.1, 73.1)
  }

  const mats: [Part, MaterialSpec][] = [
    [GL, { name: 'glass', color: 0x4f6c8c, roughness: 0.25 }], [WN, { name: 'window', color: 0x6f889f, roughness: 0.3, panes: fine }], [PN, finish('gulliver-white', 0xd6d9db, 0.7)], [GY, finish('gulliver-grey', fine ? 0xb3b8bc : 0xb0b6ba, 0.75)],
    [DK, finish('gulliver-dark', fine ? 0x3e4449 : 0x364656, 0.5)], [TV, finish('neon-media', 0xb9cbd8, 0.5)],
  ]
  if (fine) mats.push([m.SP, { name: 'glass-2', color: 0x2c425c, roughness: 0.3 }], [m.FR, finish('gulliver-frame', 0xa9b1b7, 0.6)], [m.RF, finish('gulliver-roof', 0x9a9d9e, 0.95)], [m.YE, finish('gulliver-yellow', 0xe3b23a, 0.6)], [m.SKY, finish('neon-sky', 0xa9c1f2, 0.5)])
  return mats.map(([part, material]) => ({ part, material }))
}
const lerp2 = (a: P2, b: P2, t: number): P2 => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)]
/** The ring turned counter-clockwise. */
function ccw(r: P2[]): P2[] { let s = 0; r.forEach((p, i) => { const q = r[(i + 1) % r.length]; s += p[0] * q[1] - q[0] * p[1] }); return s < 0 ? [...r].reverse() : r }

if (import.meta.main) for (const fine of [false, true]) {
  const parts = model(fine).filter((p) => p.part.triangles), id = 'kyiv-gulliver', name = 'Gulliver'
  const tris = () => parts.reduce((s, p) => s + p.part.triangles, 0), before = tris(), size = writeGlb(name, parts).length
  const n = closeUp(parts, roomFor(before, fine ? 38000 : 6300, size, fine ? 1.49e6 : 243000)), glb = writeGlb(name, parts)
  writeFileSync(join(import.meta.dir, `../models/${id}${fine ? '.detail' : ''}.glb`), glb)
  console.log(`${id} ${fine ? 'detail' : 'low'}: ${before} + ${n} closing triangles, ${(size / 1000).toFixed(0)} -> ${(glb.length / 1000).toFixed(0)} KB, ${parts.length} materials`)
}
