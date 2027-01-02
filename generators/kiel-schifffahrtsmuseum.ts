/**
 * Schifffahrtsmuseum Kiel (Fischhalle), Germany: the fish auction hall of 1909-1910 (city architect Georg Pauly),
 * maritime museum since 1978, renovated 2010-2014. Built as it stood in the photos of 2022 and 2023.
 * Original procedural geometry, CC0-1.0. Writes models/kiel-schifffahrtsmuseum.glb and models/kiel-schifffahrtsmuseum.detail.glb.
 * The wall and window helpers come from kiel-rathaus.ts, the sign's letters from block-letters.ts.
 *
 * Sources (all looked at for this model; nothing copied from any map or 3D imagery):
 *  - LoD2 building model (outline, heights), DGM1 (ground) and DOP20 (roof plan, dormers, sign),
 *    GeoBasis-DE/LVermGeo SH, CC BY 4.0, https://www.schleswig-holstein.de/LVERMGEOSH/
 *  - OpenStreetMap way/150282536, OpenStreetMap contributors, ODbL 1.0
 *  - "Schifffahrtsmuseum Kiel", de.wikipedia.org, CC BY-SA 4.0 (dates, architect)
 *  - Wikimedia Commons (https://commons.wikimedia.org/wiki/File:<title>):
 *    "Kiel Schifffahrtsmuseum Strassenseite komplett 03 2022.jpg", "Kiel Schifffahrtsmuseum Strassenseite vorn 03 2022.jpg",
 *    "Kiel Schifffahrtsmuseum Wasserseite 1 03 2022.jpg", "Kiel Schifffahrtsmuseum Wasserseite 2 03 2022.jpg",
 *    "Kiel Schifffahrtsmuseum Wasserseite frontal 03 2022.jpg", ZornigeAmeise2017, CC BY-SA 4.0
 *    "Schifffahrtsmuseum Kiel msu-2165-.jpg", "Alte-Fischhalle-Kiel-msu-2023-0I9A-5114.jpg", Matthias Suessen, CC BY-SA 4.0
 *    "Schifffahrtsmuseum in Kiel, 2022.jpg", xiquinhosilva, CC BY 2.0
 *    "Museo maritimo, Kiel, Alemania, 2019-08-30, DD 01.jpg" (accent on the i), Diego Delso, CC BY-SA 4.0 (roof and side)
 *    "Neu und Alt - Sellspeicher und Fischhalle (30718177655).jpg", Ruediger Stehn, CC BY-SA 2.0
 *
 * Measured: plan and ridge (LoD2), roof curve, window rows, bands, portals and balustrades (frontal photos of both ends
 * against LoD2), dormers and sign (DOP20, 2019 photo). Published: dates and architect. Estimated: depths, the number of
 * bays along the two long glass fronts (thirteen each).
 * Doubts: LoD2 gives the roof as two straight slopes a side; the curve here follows the photos and is about 1.7 m
 * inside that break. The low roof's overhang is from DOP20.
 * Left out: the exhibition film in the windows and the harbour door, "Fischhalle" and "AD 1909" on their cartouches (too
 * small), drainpipes on the harbour front, the railing beside it, cafe tables, the museum ships and the pier.
 *
 * Local frame: +x along the hall's gables to the north-north-east (bearing 24.7), +y to the street (bearing 294.7), -y
 * to the harbour; heights in metres above 2.16 m above sea level.
 */
import { lettering } from './block-letters'
import { finish, PALETTE } from './palette'
import type { MaterialSpec, V3 } from './mesh'
import { Face, Kit, write, type Hole, type P2 } from './kiel-rathaus'

const B = 'brick', S = 'stone', R = 'roof', T = 'white', D = 'dark', G = 'window'
const MATS: Record<string, MaterialSpec> = {
  brick: finish('kiel-schifffahrtsmuseum-brick', 0x875044),
  stone: finish('kiel-schifffahrtsmuseum-sandstone', 0xcabfa8),
  roof: finish('kiel-schifffahrtsmuseum-roof-tiles', 0x4a4340),
  white: finish('kiel-schifffahrtsmuseum-white-paint', 0xe9e7e0),
  dark: finish('kiel-schifffahrtsmuseum-dark-iron', 0x39312f, 0.7),
  window: PALETTE.window,
}
const C = 0.2, HW = 9.1, X0 = C - HW, X1 = C + HW, YS = 15, YW = -11, FOOT = 0
/** The bell-shaped roof line, tiles' outside: [half width, height] from the eaves to the ridge. */
const KEY: P2[] = [[9.6, 7], [8.95, 8], [8.5, 9.1], [7.95, 10.5], [7.1, 12.4], [6.05, 14.1], [4.65, 15.8], [2.75, 17.5], [0, 19.05]]
/** The line moved in by t. */
function inset(p: P2[], t: number): P2[] {
  return p.map((q, i) => { const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz)
    if (i === p.length - 1) { const s = Math.hypot(q[0] - a[0], q[1] - a[1]); return [0, q[1] - (t * s) / Math.abs(q[0] - a[0])] }
    return [q[0] - (dz / l) * t, q[1] + (dx / l) * t] })
}
function smooth(n: number): P2[] {
  const k = KEY.length - 1, out: P2[] = [], pt = (i: number): P2 => i < 0 ? [2 * KEY[0][0] - KEY[1][0], 2 * KEY[0][1] - KEY[1][1]] : i > k ? [2 * KEY[k][0] - KEY[k - 1][0], 2 * KEY[k][1] - KEY[k - 1][1]] : KEY[i]
  for (let i = 0; i < k; i++) for (let j = 0; j < n; j++) { const t = j / n, [a, b, c, d] = [pt(i - 1), pt(i), pt(i + 1), pt(i + 2)], f = (m: 0 | 1) => 0.5 * (2 * b[m] + (c[m] - a[m]) * t + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * t * t + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * t * t * t); out.push([f(0), f(1)]) }
  return [...out, KEY[k]]
}

/** Parts of the porch are authored above the pavement in front of it, `dz` higher than the harbour side. */
class Hall extends Kit { dz = 0; tri(m: string, a: V3, b: V3, c: V3) { const f = (p: V3): V3 => [p[0], p[1], p[2] < 0.001 ? 0 : p[2] + this.dz]; super.tri(m, f(a), f(b), f(c)) } }

/** A carved head, scroll or shield as a low rounded swelling. */
function dome(f: Face, m: string, u: number, z: number, ru: number, rz: number, d1: number, d0 = 0, n = 8) {
  const p = (i: number, s: number, d: number) => f.at(u + ru * s * Math.cos((i / n) * 2 * Math.PI), z + rz * s * Math.sin((i / n) * 2 * Math.PI), d), e = d0 + (d1 - d0) * 0.72
  for (let i = 0; i < n; i++) { f.k.quad(m, p(i, 1, d0), p(i + 1, 1, d0), p(i + 1, 0.72, e), p(i, 0.72, e)); f.k.tri(m, p(i, 0.72, e), p(i + 1, 0.72, e), f.at(u, z, d1)) }
}

function build(detail: boolean) {
  const k = new Hall(0, 0, detail)
  const line = detail ? smooth(3) : KEY.filter((_, i) => i !== 2 && i !== 6), under = inset(line, 0.22)
  const halfAt = (p: P2[], z: number) => { for (let i = 0; i + 1 < p.length; i++) if (z >= p[i][1] && z <= p[i + 1][1]) return p[i][0] + ((p[i + 1][0] - p[i][0]) * (z - p[i][1])) / (p[i + 1][1] - p[i][1]); return 0 }
  /** A stone band 7 cm proud of the wall, broken where openings are. */
  const band = (f: Face, z0: number, z1: number, u0: number, u1: number, gaps: P2[] = [], skip = 'blr', d = 0.07) => { let u = u0; for (const [a, b] of [...gaps].sort((p, q) => p[0] - q[0])) { if (a > u + 0.05) f.block(S, u, a, z0, z1, d, 0, skip === 'b' ? 'b' : a >= u1 ? skip : skip.replace('r', '')); u = Math.max(u, b) } if (u1 > u + 0.05) f.block(S, u, u1, z0, z1, d, 0, u > u0 ? skip.replace('l', '') : skip) }
  /** Stones set in a brick arch over an elliptical head. */
  const wedges = (f: Face, u: number, z: number, a: number, b: number, w: number, at: number[], half: number) => { for (const c of at) { const p = (q: number, s: number): P2 => [u + (a + s) * Math.cos(q), z + (b + s) * Math.sin(q)]; f.slab(S, [p(c - half, 0), p(c - half, w), p(c + half, w), p(c + half, 0)], 0.08) } }
  const ringOf = (f: Face, m: string, u: number, z: number, a: P2, b: P2, d: number, n: number) => { const p = (q: P2, i: number, e: number) => f.at(u + q[0] * Math.cos((i / n) * 2 * Math.PI), z + q[1] * Math.sin((i / n) * 2 * Math.PI), e); for (let i = 0; i < n; i++) { k.quad(m, p(a, i, d), p(b, i, d), p(b, i + 1, d), p(a, i + 1, d)); k.quad(m, p(b, i, d), p(b, i, 0), p(b, i + 1, 0), p(b, i + 1, d)); k.quad(m, p(a, i + 1, d), p(a, i + 1, 0), p(a, i, 0), p(a, i, d)) } }

  // ---- the hall's two gables
  const gable = (f: Face, rows: number) => { const W = 4.9, top = 11.33, z0 = 3
    const holes: Hole[] = [], pane = (u: number, a: number, b: number) => holes.push({ u0: u - 0.65, u1: u + 0.65, z0: a, z1: b, depth: 0.28, bars: [3, [0.25, 0.5, 0.75]], bar: T, frame: true })
    for (const i of [-1, 0, 1]) pane(HW + i * 1.88, 9.79, 11.33)
    const lower: P2[] = [[7.99, 9.5], [6.13, 7.7], [4.3, 5.93]]
    for (const [a, b] of lower.slice(0, rows)) for (const i of [-2, -1, 0, 1, 2]) pane(HW + i * 1.88, a, b)
    f.wall(B, HW - W, HW + W, z0, top, holes)
    if (!detail) for (const h of holes) { const c = (h.u0 + h.u1) / 2, z = (h.z0 + h.z1) / 2; f.block(T, c - 0.06, c + 0.06, h.z0, h.z1, 0.07, 0, 'btu'); f.block(T, h.u0, h.u1, z - 0.06, z + 0.06, 0.075, 0, 'blr') }
    // the rest of the gable in upright slices under the tiles
    const pts = [...under.map((q) => q)].filter((q) => q[0] < HW - 0.02); pts.unshift([HW, under[0][1] + ((under[1][1] - under[0][1]) * (under[0][0] - HW)) / (under[0][0] - under[1][0])])
    const zw = (() => { for (let i = 0; i + 1 < pts.length; i++) if (pts[i][0] > W && pts[i + 1][0] <= W) return pts[i][1] + ((pts[i + 1][1] - pts[i][1]) * (pts[i][0] - W)) / (pts[i][0] - pts[i + 1][0]); return 0 })()
    const all = [...pts.filter((q) => q[0] > W), [W, zw] as P2, ...pts.filter((q) => q[0] < W)]
    for (const s of [-1, 1]) for (let i = 0; i + 1 < all.length; i++) { const [a, za] = all[i], [b, zb] = all[i + 1], lo = a > W + 1e-6 ? z0 : top, q: V3[] = [f.at(HW + s * a, lo), f.at(HW + s * b, lo), f.at(HW + s * b, zb), f.at(HW + s * a, za)]; k.poly(B, s < 0 ? q : q.reverse()) }
    // the pale coping under the tiles, its foot on a stone corbel
    const o = inset(line, 0.2), n = inset(line, 0.62), e = 0.2
    for (const s of [-1, 1]) { for (let i = 0; i + 1 < o.length; i++) { const at = (p: P2, d: number) => f.at(HW + s * p[0], p[1], d), q = (v: V3[]) => k.poly(S, s < 0 ? v : v.reverse()); q([at(n[i], e), at(n[i + 1], e), at(o[i + 1], e), at(o[i], e)]); q([at(n[i], 0), at(n[i + 1], 0), at(n[i + 1], e), at(n[i], e)]) }
      const a = HW + s * 9.35, b = HW + s * 7.95; f.block(S, Math.min(a, b), Math.max(a, b), 6.62, 6.98, 0.32, 0, 'b') }
    // stone sills and lintels tying the window grid together
    const bar = (z: number, z1: number, w: number) => f.block(S, HW - w, HW + w, z, z1, 0.1, 0, 'b')
    bar(11.33, 11.57, 2.84); bar(9.5, 9.79, 4.7); if (rows > 1) bar(7.7, 7.99, 4.7); if (rows > 2) bar(5.93, 6.13, 4.7)
    wedges(f, HW, 11.57, 2.45, 1.42, 0.42, [0.16, 0.6, 1.1, 1.571, 2.04, 2.54, 2.98], 0.075)
    if (detail) for (const s of [-1, 1]) wedges(f, HW + s * 3.8, 9.79, 0.6, 0.42, 0.28, [0.3, 0.93, 1.571, 2.21, 2.84], 0.12)
    if (detail) { // the brick lattice in the arches
      const hatch = (u: number, z: number, a: number, b: number, p: number, w: number) => { const nx = Math.floor(a / p); for (let i = -nx; i <= nx; i++) for (let j = 0; j * p < b; j++) { const x = (i + (j % 2 ? 0.5 : 0)) * p, y = (j + 0.6) * p; if ((x / a) ** 2 + (y / b) ** 2 > 0.8) continue; f.slab(D, [[u + x - w, z + y], [u + x, z + y - w], [u + x + w, z + y], [u + x, z + y + w]], 0.065) } }
      hatch(HW, 11.57, 2.45, 1.42, 0.34, 0.075) }
    // the oval window in its carved cartouche
    const n1 = detail ? 16 : 8; f.slab(G, Array.from({ length: n1 }, (_, i): P2 => [HW + 0.36 * Math.cos((i * 2 * Math.PI) / n1), 15.75 + 0.5 * Math.sin((i * 2 * Math.PI) / n1)]), 0.06); ringOf(f, S, HW, 15.75, [0.36, 0.5], [0.62, 0.78], 0.26, n1)
    if (detail) { for (const x of [-0.12, 0.12]) f.block(T, HW + x - 0.02, HW + x + 0.02, 15.29, 16.21, 0.14, 0.06, 'btu'); for (const z of [15.5, 15.75, 16]) f.block(T, HW - 0.34, HW + 0.34, z - 0.02, z + 0.02, 0.14, 0.06, 'blr'); for (let i = 0; i < 12; i++) { const a = ((i + 0.5) * Math.PI) / 6; dome(f, S, HW + 0.62 * Math.cos(a), 15.75 + 0.8 * Math.sin(a), 0.17, 0.17, 0.42, 0, 6) } }
    // banded corners
    for (const z of [6, 5.3, 4.6, 3.9]) for (const s of [0, 1]) f.block(S, s ? 2 * HW - 1.05 : -0.07, s ? 2 * HW + 0.07 : 1.05, z, z + 0.3, 0.07, 0, s ? 'br' : 'bl')
  }
  const street = k.face([X1, YS], [X0, YS]), water = k.face([X0, YW], [X1, YW])
  gable(street, 3); gable(water, 1)

  // ---- the long walls: six groups of three narrow windows
  for (const f of [k.face([X1, YW], [X1, YS]), k.face([X0, YS], [X0, YW])]) { const cs = [2.5, 6.5, 10.5, 14.5, 18.5, 22.5].map((u) => (f.a[0] > 0 ? u : f.L - u)), holes: Hole[] = cs.flatMap((c) => [-1, 0, 1].map((i): Hole => ({ u0: c + i * 0.95 - 0.3, u1: c + i * 0.95 + 0.3, z0: 4.45, z1: 6.05, depth: 0.25, bars: detail ? [1, [0.25, 0.5, 0.75]] : undefined, bar: T, frame: detail })))
    f.wall(B, 0, f.L, 3, 7.1, holes)
    for (const c of cs) { f.block(S, c - 1.5, c + 1.5, 6.05, 6.32, 0.07, 0, 'b'); if (detail) f.block(S, c - 1.4, c + 1.4, 4.28, 4.45, 0.1, 0, 'b') }
    for (const z of [6, 5.3, 4.6, 3.9]) for (const s of [0, 1]) f.block(S, s ? f.L - 0.62 : -0.07, s ? f.L + 0.07 : 0.62, z, z + 0.3, 0.07, 0, s ? 'br' : 'bl') }

  // ---- the great tiled roof
  { const y0 = YW - 0.38, y1 = YS + 0.38, lift = detail ? 0.045 : 0
    // tile courses: each lies a little over the one below
    const rows: P2[] = detail ? (() => { const out: P2[] = [], len = line.slice(1).map((p, i) => Math.hypot(p[0] - line[i][0], p[1] - line[i][1])), L = len.reduce((a, b) => a + b, 0), n = 34; for (let j = 0; j <= n; j++) { let s = (L * j) / n, i = 0; while (i < len.length - 1 && s > len[i]) s -= len[i++]; const t = Math.min(1, s / len[i]); out.push([line[i][0] + (line[i + 1][0] - line[i][0]) * t, line[i][1] + (line[i + 1][1] - line[i][1]) * t]) } return out })() : line
    for (const s of [-1, 1]) { const q = (v: V3[], m = R) => k.poly(m, s > 0 ? v : v.reverse()), at = (p: P2, y: number): V3 => [C + s * p[0], y, p[1]]
      for (let i = 0; i + 1 < rows.length; i++) { const a = rows[i], b = rows[i + 1], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz), up: P2 = [a[0] + (dz / l) * lift, a[1] - (dx / l) * lift]
        q([at(up, y0), at(up, y1), at(b, y1), at(b, y0)])
        if (lift) { q([at(a, y0), at(a, y1), at(up, y1), at(up, y0)]); q([at(a, y0), at(up, y0), at(b, y0)]); q([at(b, y1), at(up, y1), at(a, y1)]) } }
      for (let i = 0; i + 1 < line.length; i++) { const a = line[i], b = line[i + 1], c = under[i], d = under[i + 1]
        q([at(c, y0), at(a, y0), at(b, y0), at(d, y0)]); q([at(a, y1), at(c, y1), at(d, y1), at(b, y1)]) // tiles, as the course ends in the same plane
        q([at(d, y0), at(d, YW), at(c, YW), at(c, y0)], D); q([at(d, YS), at(d, y1), at(c, y1), at(c, YS)], D) }
      // the eaves: gutter edge, flat soffit back to the wall
      const g = line[0], u = under[0]; q([at(u, y0), at(u, y1), at(g, y1), at(g, y0)], D); const w: P2 = [HW, u[1]]; q([at(w, YW), at(w, YS), at(u, YS), at(u, YW)], S) }
    if (detail) k.box(R, C - 0.16, C + 0.16, y0 - 0.07, y1 + 0.07, 18.9, 19.16, 'u')
    // louvred dormers, six a side
    for (const s of [-1, 1]) for (const y of [11.5, 7.5, 3.5, -0.5, -4.5, -8.5]) { const z0 = 8.85, z1 = 10.05, xo = C + s * (halfAt(line, z0) + 0.12), f = s > 0 ? k.face([xo, y - 0.42], [xo, y + 0.42]) : k.face([xo, y + 0.42], [xo, y - 0.42]), run = halfAt(line, z0) - halfAt(line, z1) + 0.4
      f.slab(T, [[0, z0], [0.84, z0], [0.74, z0 + 0.75], [0.42, z1], [0.1, z0 + 0.75]], 0, -run)
      const t = (a: P2, b: P2) => { const e = 0.09, h = 0.06; k.quad(D, f.at(a[0], a[1], e), f.at(b[0], b[1], e), f.at(b[0], b[1], -run), f.at(a[0], a[1], -run)); if (detail) k.quad(D, f.at(a[0], a[1] - h, e), f.at(b[0], b[1] - h, e), f.at(b[0], b[1], e), f.at(a[0], a[1], e)); { const g = detail ? h : 0.004; k.quad(D, f.at(b[0], b[1] - g, e), f.at(a[0], a[1] - g, e), f.at(a[0], a[1] - g, -run), f.at(b[0], b[1] - g, -run)) } }
      t([-0.12, z0 + 0.72], [0.42, z1 + 0.09]); t([0.42, z1 + 0.09], [0.96, z0 + 0.72])
      if (detail) for (let i = 0; i < 4; i++) f.block(D, 0.24, 0.6, z0 + 0.22 + i * 0.16, z0 + 0.29 + i * 0.16, 0.06, 0, 'b') }
    // chimneys
    k.box(B, C - 0.85, C + 0.05, 13.8, 14.6, 18, 20.1, 'u'); k.box(D, C - 0.93, C + 0.13, 13.72, 14.68, 20.1, 20.2)
    k.box(B, C - 0.55, C + 0.55, -10.9, -9.9, 18, 20.35, 'u'); k.box(D, C - 0.65, C + 0.65, -11, -9.8, 20.35, 20.45); if (detail) k.lathe(D, C, -10.4, [[0.25, 20.45], [0.25, 20.62], [0.4, 20.62], [0.3, 20.72]], 10) }

  // ---- the glazed ring of the fish shops, white, with rounded corners and a wide flat eave
  const P0 = -14.4, P1 = 14.4, Q0 = -16.6, Q1 = 17.6, RD = 2, SILL = 0.9, HEAD = 2.68, WT = 2.94
  const corner = (r: number, e: number, n: number): P2[] => { const cs: [number, number, number][] = [[P1 - RD, Q0 + RD, -Math.PI / 2], [P1 - RD, Q1 - RD, 0], [P0 + RD, Q1 - RD, Math.PI / 2], [P0 + RD, Q0 + RD, Math.PI]]; return cs.flatMap(([x, y, a]) => Array.from({ length: n + 1 }, (_, i): P2 => [x + (r + e) * Math.cos(a + (i * Math.PI) / 2 / n), y + (r + e) * Math.sin(a + (i * Math.PI) / 2 / n)])) }
  { const n = detail ? 6 : 2, wall = corner(RD, 0, n), eave = corner(RD, 1.15, n), N = wall.length
    const glaze = (f: Face, bays: P2[], door = -1) => { const hs = bays.map(([a, b], i): Hole => ({ u0: a, u1: b, z0: i === door ? 0.8 : SILL, z1: HEAD, depth: 0.16, bars: detail ? undefined : [0, [0.74]], bar: T }))
      f.wall(T, 0, f.L, FOOT, WT, hs)
      if (detail) bays.forEach(([a, b], i) => { const z0 = i === door ? 0.8 : SILL, zt = SILL + (HEAD - SILL) * 0.74, d = -0.16, w = b - a, m = Math.max(3, Math.round(w / 0.3)), g = Math.min(0.07, w / 8)
        f.block(T, a, b, zt - 0.05, zt + 0.05, d + 0.12, d, 'blr'); for (let j = 1; j < m; j++) f.block(T, a + (w * j) / m - 0.02, a + (w * j) / m + 0.02, zt + 0.05, HEAD, d + 0.07, d, 'btu')
        f.block(D, a, b, z0, z0 + 0.08, d + 0.09, d, 'blr'); f.block(D, a, b, zt - 0.12, zt - 0.05, d + 0.09, d, 'blr'); if (w > 0.7) { f.block(D, a, a + g, z0 + 0.08, zt - 0.12, d + 0.09, d, 'btul'); f.block(D, b - g, b, z0 + 0.08, zt - 0.12, d + 0.09, d, 'btur') } if (i === door) f.block(D, (a + b) / 2 - 0.05, (a + b) / 2 + 0.05, z0, zt - 0.12, d + 0.09, d, 'btu') }) }
    for (let i = 0; i < N; i++) { const a = wall[i], b = wall[(i + 1) % N], f = k.face(a, b)
      if (f.L < 3) { glaze(f, [[detail ? 0 : 0.05, detail ? f.L : f.L - 0.05]]); continue }
      if (Math.abs(a[0] - b[0]) < 1e-6) { const m = 13, s = f.L / m; glaze(f, Array.from({ length: m }, (_, j): P2 => [j * s + 0.2, (j + 1) * s - 0.2]), a[0] > 0 ? 6 : -1); continue }
      if (a[1] > 0) { // street: two windows each side of the porch
        for (const [p, q] of [[a[0], 6.4], [-6.8, b[0]]]) { const g = k.face([p, Q1], [q, Q1]), s = g.L / 2; glaze(g, [[0.2, s - 0.15], [s + 0.15, g.L - 0.2]]) } continue }
      for (const [p, q, brick] of [[a[0], -8.6, 0], [-8.6, -7, 1], [6.9, 8.5, 1], [8.5, b[0], 0]]) { const g = k.face([p, Q0], [q, Q0]); if (!brick) { glaze(g, [[0.2, g.L - 0.25]]); continue }
        g.wall(B, 0, g.L, FOOT, WT, [{ u0: 0.3, u1: 1.3, z0: 1.38, z1: 2.49, depth: 0.14, bars: detail ? [3, [0.33, 0.66]] : [1, []], bar: T, frame: detail }]); g.block(S, 0, g.L, FOOT, 0.77, 0.08, 0, 'blr'); for (const [z, y] of [[1.19, 1.4], [1.84, 2.06]]) band(g, z, y, 0, g.L, [[0.3, 1.3]]) } }
    // roof: one gentle slope from the eave up to the hall, white soffit and rafter ends
    const E = 3.16, U = 2.94, inn: P2[] = [[X1, YW], [X1, YS], [X0, YS], [X0, YW]], IZ = 3.8
    eave.forEach((a, i) => { const j = (i + 1) % N, b = eave[j], c = inn[Math.floor(i / (n + 1))], d = inn[Math.floor(j / (n + 1))]
      if (c === d) k.tri(R, [a[0], a[1], E], [b[0], b[1], E], [c[0], c[1], IZ]); else k.quad(R, [a[0], a[1], E], [b[0], b[1], E], [d[0], d[1], IZ], [c[0], c[1], IZ])
      k.quad(D, [a[0], a[1], U + 0.06], [b[0], b[1], U + 0.06], [b[0], b[1], E], [a[0], a[1], E])
      const e = wall[i], g = wall[j]; k.quad(T, [e[0], e[1], U], [g[0], g[1], U], [b[0], b[1], U + 0.06], [a[0], a[1], U + 0.06])
      if (detail) { const f = k.face(e, g), m = Math.max(1, Math.round(f.L / 1.15)); for (let q = 0; q < m; q++) { const u = ((q + 0.5) * f.L) / m, [x] = f.at(u, 0); if (f.L > 20 && Math.abs(e[1] - g[1]) < 1e-6 && x > -7 && x < 6.9) continue; f.block(T, u - 0.06, u + 0.06, U - 0.14, U + 0.04, 0.95, 0, 'bt') } } })
    if (detail) { // the museum's name standing on the eave of the north-north-east side
      const h = 0.42, x = 14.1, z = 3.42, f = k.face([x, -2.5], [x, 2]), run = (t: string, u0: number) => { for (const e of [1, -1]) lettering(k.part(T), t, 3, 0.05, (u, v, d) => f.at((u0 + u) * h, z + v * h, 0.05 + e * d)) }, sch = 0.5 + 0.53 + 0.54 + 0.17 + 4 * 0.085
      run('SCHI', 0); for (let i = 0; i < 3; i++) { const u = (sch + i * 0.525) * h; f.block(T, u, u + 0.17 * h, z, z + h, 0.1, 0, ''); f.block(T, u + 0.17 * h, u + 0.44 * h, z + 0.83 * h, z + h, 0.1, 0, 'l'); f.block(T, u + 0.17 * h, u + 0.4 * h, z + 0.4 * h, z + 0.57 * h, 0.1, 0, 'l') } run('AHRTSMUSEUM', sch + 3 * 0.525)
      f.block(D, -0.05, 4.62, z - 0.44, z + 0.03, 0.18, -0.08, 'u') } }

  /** A balustrade: base and hand rail, posts with balls, turned balusters. */
  const rail = (f: Face, u0: number, u1: number, z: number, posts: number[], balls: number[], solid: P2[] = []) => { const h = 1.02, t = 0.3, seg: P2[] = []; let u = u0; for (const [a, b] of [...solid, [u1, u1] as P2]) { if (a > u + 0.2) seg.push([u, a]); u = b }
    for (const [a, b] of seg) { f.block(S, a, b, z, z + 0.12, 0, -t, 'lru'); f.block(S, a, b, z + h - 0.16, z + h, 0.05, -t - 0.05, 'lr')
      const ps = posts.filter((p) => p >= a - 0.01 && p <= b + 0.01); const n = Math.round((b - a) / (detail ? 0.29 : 0.95)); for (let i = 0; i < n; i++) { const c = a + ((i + 0.5) * (b - a)) / n; if (ps.some((p) => Math.abs(p - c) < 0.3)) continue; const [x, y] = f.at(c, 0, -t / 2); if (detail) k.lathe(S, x, y, [[0.05, z + 0.12], [0.095, z + 0.34], [0.045, z + 0.66], [0.075, z + h - 0.16]], 6); else k.lathe(S, x, y, [[0.1, z + 0.12], [0.1, z + h - 0.16]], 4) } }
    for (const p of posts) { f.block(S, p - 0.22, p + 0.22, z, z + h + 0.03, 0.08, -t - 0.08, 'u') }
    for (const p of balls) { const [x, y] = f.at(p, 0, -t / 2), b = z + h + 0.03; k.lathe(S, x, y, detail ? [[0.16, b], [0.07, b + 0.13], [0.13, b + 0.2], [0.21, b + 0.36], [0.17, b + 0.52], [0.03, b + 0.6]] : [[0.1, b], [0.22, b + 0.33], [0.03, b + 0.6]], detail ? 10 : 5) } }
  /** The heavy cornice and floor of a terrace. */
  const terrace = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, open: 'f' | 'b') => { const e = (a: number, z: number): V3[] => open === 'f' ? [[x0 - a, y0 - a, z], [x1 + a, y0 - a, z], [x1 + a, y1, z], [x0 - a, y1, z]] : [[x0 - a, y0, z], [x1 + a, y0, z], [x1 + a, y1 + a, z], [x0 - a, y1 + a, z]]; k.loft(S, [e(0, z0), e(0.16, z0 + 0.08), e(0.34, z1 - 0.12), e(0.38, z1)], false); k.poly(R, e(0.38, z1)) }

  // ---- the harbour side: a two-storey brick block under a terrace
  { const x0 = -7, x1 = 6.9, y = -18.2, top = 6.45, f = k.face([x0, y], [x1, y]), cu = 6.97, pw = 2.57, L = f.L
    const win = (u: number, z0: number, z1: number): Hole => ({ u0: u - 0.68, u1: u + 0.68, z0, z1, depth: 0.2, bars: detail ? [3, [0.25, 0.5, 0.75]] : [1, [0.5]], bar: T, frame: detail }), up = [2.53, cu, 11.4].map((u) => win(u, 4.37, 5.7)), lo = [2.53, 11.4].map((u) => win(u, 1.38, 2.49))
    f.wall(B, 0, cu - pw, FOOT, 3.86, [lo[0]]); f.wall(B, cu + pw, L, FOOT, 3.86, [lo[1]]); f.wall(B, 0, L, 3.86, top, up)
    const sides = [k.face([x1, y], [x1, YW]), k.face([x0, YW], [x0, y])], sw = (u: number, w: number): Hole => ({ u0: u - w / 2, u1: u + w / 2, z0: 4.5, z1: 5.7, depth: 0.2, bars: detail ? [1, [0.33, 0.66]] : undefined, bar: T, frame: detail }), swin = [sides[0], sides[1]].map((g, i) => [1.1, 3.9, 5, 6.1].map((u) => sw(i ? g.L - u : u, 0.55)))
    sides.forEach((g, i) => g.wall(B, 0, g.L, FOOT, top, swin[i]))
    // eight stone bands and the plinth
    for (const [a, b] of [[5.75, 5.98], [5.09, 5.32], [4.43, 4.67], [3.78, 4.02], [3.12, 3.36], [2.49, 2.7], [1.84, 2.06], [1.19, 1.4]]) { const cut = (hs: Hole[]) => hs.filter((h) => h.z0 < b - 0.02 && h.z1 > a + 0.02).map((h): P2 => [h.u0, h.u1]), g = cut([...up, ...lo]); if (a < 3.9) g.push([cu - pw - 0.02, cu + pw + 0.02]); band(f, a, b, -0.07, L + 0.07, g); sides.forEach((s, i) => { const u = i ? s.L - 1.6 : -0.07, v = i ? s.L + 0.07 : 1.6; if (a > 3) band(s, a, b, i ? 0 : u, i ? v : s.L, cut(swin[i])); else if (detail) band(s, a, b, u, v) }) }
    f.block(S, -0.09, cu - pw, FOOT, 0.77, 0.09, 0, 'blr'); f.block(S, cu + pw, L + 0.09, FOOT, 0.77, 0.09, 0, 'blr'); sides.forEach((s, i) => s.block(S, i ? s.L - 1.7 : -0.09, i ? s.L + 0.09 : 1.7, FOOT, 0.77, 0.09, 0, 'blr'))
    if (detail) { for (const h of up) { f.block(S, h.u0 - 0.16, h.u1 + 0.16, h.z0 - 0.16, h.z0, 0.2, 0, 'b'); for (const u of [h.u0, h.u1]) f.block(S, u - 0.09, u + 0.09, h.z0 - 0.36, h.z0 - 0.16, 0.14, 0, 'bt') } for (let i = 0; i < 5; i++) f.block(D, lo[1].u0 + 0.1 + i * 0.29, lo[1].u0 + 0.13 + i * 0.29, 1.36, 2.5, 0.12, 0.09, '') }
    // the portal of 1909
    { const p = k.face([x0 + cu - pw, y - 0.12], [x0 + cu + pw, y - 0.12]), W = 2 * pw
      p.wall(S, 0, W, FOOT, 3.86, [{ u0: pw - 1.85, u1: pw + 1.85, z0: 0, z1: 2.92, rise: 0.9, seg: detail ? 14 : 6, depth: 0.24, back: null, cut: true }])
      const q = k.face([x0 + cu - pw, y + 0.12], [x0 + cu + pw, y + 0.12]); q.wall(S, pw - 2, pw + 2, FOOT, 3.2, [{ u0: pw - 1.67, u1: pw + 1.67, z0: 0.05, z1: 2.72, rise: 0.8, seg: detail ? 14 : 6, depth: 0.3, back: G, reveal: S, cut: true }])
      for (const u of [-0.56, 0.56]) q.block(D, pw + u - 0.05, pw + u + 0.05, 0.05, 2.62, -0.2, -0.3, 'btu'); 
      k.box(S, x0 + cu - pw, x0 + cu - pw + 0.01, y - 0.12, y, FOOT, 3.86, 'rfbtu'); k.box(S, x0 + cu + pw - 0.01, x0 + cu + pw, y - 0.12, y, FOOT, 3.86, 'lfbtu')
      for (const u of [0.02, W - 0.58]) { if (detail) for (let i = 0; i < 5; i++) p.block(S, u, u + 0.56, 0.05 + i * 0.6, 0.57 + i * 0.6, 0.14, 0, 'b'); else p.block(S, u, u + 0.56, 0, 3, 0.14, 0, 'b'); p.block(S, u - 0.06, u + 0.62, 3.05, 3.18, 0.22, 0, 'b'); p.block(S, u, u + 0.56, 3.18, 3.84, 0.14, 0, 'bt'); if (detail) p.slab(S, [[u + 0.12, 3.5], [u + 0.28, 3.28], [u + 0.44, 3.5], [u + 0.28, 3.74]], 0.24, 0.14) }
      p.block(S, -0.22, W + 0.22, 3.84, 4.04, 0.42, -0.12, 'b')
      for (const u of [0.3, W - 0.3]) { const [x, yy] = p.at(u, 0, 0.12); k.lathe(S, x, yy, detail ? [[0.24, 4.04], [0.24, 4.16], [0.13, 4.3], [0.3, 4.38], [0.02, 4.85]] : [[0.16, 4.04], [0.3, 4.38], [0.02, 4.85]], 4) }
      p.block(S, pw - 0.72, pw + 0.72, 3.36, 3.78, 0.1, 0, 'b'); if (detail) { for (const s of [-1, 1]) for (const z of [3.42, 3.7]) dome(p, S, pw + s * 0.68, z, 0.16, 0.14, 0.24, 0, 8); for (const s of [-1, 1]) p.slab(S, s < 0 ? [[0.75, 2.75], [1.35, 3.02], [0.75, 3.02]] : [[W - 0.75, 2.75], [W - 0.75, 3.02], [W - 1.35, 3.02]], 0.08) }
      p.slab(S, [[pw - 0.17, 2.75], [pw + 0.17, 2.75], [pw + 0.24, 3.36], [pw - 0.24, 3.36]], 0.16); if (detail) dome(p, S, pw, 3.08, 0.19, 0.27, 0.34, 0.16, 10) }
    // the robed stone figure on the north-north-east corner
    { const a = x1 + 0.02, b = y - 0.02; k.lathe(S, a, b, detail ? [[0.1, 3.55], [0.3, 3.8], [0.36, 3.95], [0.26, 3.95], [0.27, 4.5], [0.22, 4.9], [0.27, 5.12], [0.1, 5.26], [0.14, 5.36], [0.12, 5.5], [0.03, 5.56]] : [[0.05, 3.55], [0.36, 3.95], [0.27, 4.6], [0.26, 5.12], [0.12, 5.3], [0.03, 5.56]], detail ? 10 : 6) }
    terrace(x0, x1, y, YW, top, 6.84, 'f')
    const e = 0.14, r = k.face([x0 - e, y - e], [x1 + e, y - e]), a = k.face([x1 + e, y - e], [x1 + e, YW]), b = k.face([x0 - e, YW], [x0 - e, y - e]); rail(r, 0, r.L, 6.84, [0.22, 4.83, 9.35, r.L - 0.22], [0.22, 4.83, 9.35, r.L - 0.22]); rail(a, 0.3, a.L, 6.84, [3.5, a.L - 0.3], [3.5]); rail(b, 0, b.L - 0.3, 6.84, [0.3, b.L - 3.5], [b.L - 3.5]) }

  // ---- the street side: a low porch with two arched shop windows and the main gate
  k.dz = 0.3
  { const x0 = -6.8, x1 = 6.4, y = 19, top = 4.08, f = k.face([x1, y], [x0, y]), L = f.L, cu = 6.53, pw = 2.42
    const wins = [2.35, 10.8].map((u): Hole => ({ u0: u - 1.4, u1: u + 1.4, z0: 0.83, z1: 3.46, rise: 0.78, seg: detail ? 14 : 6, depth: 0.16 }))
    f.wall(B, 0, cu - pw, FOOT, top, [wins[0]]); f.wall(B, cu + pw, L, FOOT, top, [wins[1]])
    const sides = [k.face([x0, y], [x0, YS]), k.face([x1, YS], [x1, y])]; sides.forEach((g, i) => { const u = i ? g.L - 0.72 : 0.72; g.wall(B, 0, g.L, FOOT, top, [{ u0: u - 0.35, u1: u + 0.35, z0: 1.5, z1: 2.7, depth: 0.16, bars: detail ? [2, [0.25, 0.5, 0.75]] : undefined, bar: T, frame: detail }]) })
    for (const w of wins) { const u = (w.u0 + w.u1) / 2, d = detail ? -0.16 : 0, zt = 2.68, z0 = 0.83
      f.block(T, w.u0, w.u1, zt - 0.05, zt + 0.07, d + 0.09, d, 'blr'); const n = detail ? 8 : 3; for (let j = 1; j < n; j++) { const v = w.u0 + (2.8 * j) / n, r = ((v - u) / 1.4) ** 2; const zz = 2.68 + 0.78 * (1 - r) - (r > 0.4 ? 0.04 : 0); f.block(T, v - 0.03, v + 0.03, zt + 0.07, Math.max(zt + 0.1, zz), d + 0.07, d, 'btu') }
      if (detail) { f.block(D, w.u0, w.u1, z0, z0 + 0.09, d + 0.1, d, 'blr'); f.block(D, w.u0, w.u1, zt - 0.14, zt - 0.05, d + 0.1, d, 'blr'); f.block(D, w.u0, w.u0 + 0.08, z0 + 0.09, zt - 0.14, d + 0.1, d, 'btul'); f.block(D, w.u1 - 0.08, w.u1, z0 + 0.09, zt - 0.14, d + 0.1, d, 'btur') }
      wedges(f, u, 2.68, 1.42, 0.8, 0.46, [0.42, 1.0, 2.14, 2.72], 0.085); f.block(S, u - 0.2, u + 0.2, 3.46, 4.08, 0.2, 0, 'bt'); if (detail) dome(f, S, u, 3.78, 0.2, 0.3, 0.42, 0.2, 10) }
    const g = wins.map((w): P2 => [w.u0 - 0.01, w.u1 + 0.01]); g.push([cu - pw, cu + pw])
    for (const [a, b, m] of [[3.24, 3.5, 0.42], [2.55, 2.8, 0], [1.96, 2.18, 0], [1.38, 1.6, 0]]) { band(f, a, b, -0.07, L + 0.07, g.map(([p, q]) => (q - p > 4 ? [p, q] : [p - m, q + m]) as P2)); sides.forEach((s, i) => band(s, a, b, i ? 0 : -0.07, i ? s.L + 0.07 : s.L, a < 2.7 && a > 1.45 ? [[i ? s.L - 1.07 : 0.37, i ? s.L - 0.37 : 1.07]] : [])) }
    f.block(S, -0.09, cu - pw, FOOT, 0.8, 0.09, 0, 'blr'); f.block(S, cu + pw, L + 0.09, FOOT, 0.8, 0.09, 0, 'blr'); sides.forEach((s, i) => s.block(S, i ? s.L - 1.5 : -0.09, i ? s.L + 0.09 : 1.5, FOOT, 0.8, 0.09, 0, 'blr'))
    terrace(x0, x1, YS, y, top, 4.34, 'b')
    const e = 0.14, r = k.face([x1 + e, y + e], [x0 - e, y + e]), rc = cu + e, z = 4.34; rail(r, 0, r.L, z, [0.22, r.L - 0.22], [0.22, r.L - 0.22], [[rc - pw - 0.02, rc + pw + 0.02]])
    const a = k.face([x0 - e, y + e], [x0 - e, YS]), b = k.face([x1 + e, YS], [x1 + e, y + e]); rail(a, 0.3, a.L, z, [a.L - 0.3], []); rail(b, 0, b.L - 0.3, z, [0.3], [])
    // the gate: stone front a little proud of the porch, stepped arch, wrought iron, broken pediment
    { const Y = y + 0.42, p = k.face([x1 - cu + pw, Y], [x1 - cu - pw, Y]), W = 2 * pw, xa = x1 - cu - pw, xb = x1 - cu + pw, seg = detail ? 14 : 6
      p.wall(S, 0, W, FOOT, 4.08, [{ u0: pw - 1.62, u1: pw + 1.62, z0: 0, z1: 3.62, rise: 1.05, seg, depth: 0.25, back: null, cut: true }])
      const q = k.face([xb, Y - 0.25], [xa, Y - 0.25]); q.wall(S, pw - 1.8, pw + 1.8, FOOT, 3.8, [{ u0: pw - 1.39, u1: pw + 1.39, z0: 0.6, z1: 3.4, rise: 0.95, seg, depth: 0.35, back: detail ? G : D, reveal: S, cut: true }])
      const s0 = k.face([xa, Y], [xa, y]), s1 = k.face([xb, y], [xb, Y]); for (const s of [s0, s1]) s.rect(S, 0, s.L, FOOT, 5.4)
      if (detail) { const d = -0.35, arc = (u: number) => 2.45 + 0.95 * Math.sqrt(Math.max(0, 1 - ((u - pw) / 1.39) ** 2)), bar = (u: number, w: number, a: number, b: number) => q.block(D, u - w, u + w, a, b, d + 0.14, d + 0.06, '')
        q.block(D, pw - 1.39, pw + 1.39, 0.6, 0.8, d + 0.12, d, 'blr'); bar(pw, 0.07, 0.6, arc(pw) - 0.05); for (let i = 1; i <= 6; i++) for (const s of [-1, 1]) bar(pw + s * i * 0.21, 0.022, 0.7, arc(pw + i * 0.21) - 0.06)
        q.block(D, pw - 1.36, pw + 1.36, 2.4, 2.5, d + 0.15, d + 0.05, 'lr')
        for (const s of [-1, 1]) for (let i = 0; i < 7; i++) { const z = 0.75 + i * 0.26, w = 0.045, pts: P2[] = [[pw + s * 0.1, z], [pw + s * 1.3, z + 0.62 > 2.4 ? z + 0.62 : z + 0.62]]; if (pts[1][1] > 2.42) continue; const v: P2[] = [[pts[0][0], z - w], [pts[1][0], pts[1][1] - w], [pts[1][0], pts[1][1] + w], [pts[0][0], z + w]]; q.slab(D, s > 0 ? v : v.reverse(), d + 0.18, d + 0.14) }
        for (const s of [-1, 1]) for (const [u, z, r] of [[0.35, 2.78, 0.2], [0.82, 2.72, 0.17], [0.42, 1.35, 0.17]]) ringOf(q, D, pw + s * u, z, [r - 0.05, r - 0.05], [r, r], d + 0.2, 10) }
      for (const u of [0.02, W - 0.58]) { p.block(S, u, u + 0.56, FOOT, 0.75, 0.2, 0, 'b'); p.block(S, u + 0.04, u + 0.52, 0.75, 3.3, 0.13, 0, 'but'); p.block(S, u - 0.02, u + 0.58, 3.3, 3.45, 0.22, 0, 'b'); p.block(S, u + 0.02, u + 0.54, 3.45, 4.08, 0.14, 0, 'but'); if (detail) { dome(p, S, u + 0.15, 3.72, 0.15, 0.25, 0.32, 0.14, 8); dome(p, S, u + 0.41, 3.72, 0.15, 0.25, 0.32, 0.14, 8) } }
      p.slab(S, [[pw - 0.2, 3.3], [pw + 0.2, 3.3], [pw + 0.26, 4.08], [pw - 0.26, 4.08]], 0.18); if (detail) dome(p, S, pw, 3.7, 0.22, 0.33, 0.42, 0.18, 10)
      // the attic with its cartouche: a slab as deep as the balustrade
      p.block(S, -0.15, W + 0.15, 4.08, 4.5, 0.34, -0.8, 'bu'); p.k.quad(S, p.at(-0.15, 4.08, -0.42), p.at(W + 0.15, 4.08, -0.42), p.at(W + 0.15, 4.08, 0.34), p.at(-0.15, 4.08, 0.34)); p.block(S, 0, W, 4.36, 5.28, 0, -0.5, 'u'); p.block(S, -0.12, W + 0.12, 5.28, 5.42, 0.16, -0.6, '')
      for (const u of [0.1, W - 0.66]) { p.block(S, u, u + 0.56, 4.36, 5.28, 0.09, 0, 'btu'); if (detail) p.slab(S, [[u + 0.12, 4.6], [u + 0.44, 4.6], [u + 0.44, 5.08], [u + 0.12, 5.08]], 0.17, 0.09) }
      p.slab(S, detail ? Array.from({ length: 14 }, (_, i): P2 => { const a = (i / 14) * 2 * Math.PI, w = 0.95 + 0.06 * Math.cos(4 * a); return [pw + w * Math.sign(Math.cos(a)) * Math.abs(Math.cos(a)) ** 0.55, 4.82 + 0.35 * Math.sign(Math.sin(a)) * Math.abs(Math.sin(a)) ** 0.7] }) : [[pw - 0.95, 4.5], [pw + 0.95, 4.5], [pw + 0.95, 5.14], [pw - 0.95, 5.14]], 0.12)
      if (detail) { for (const s of [-1, 1]) for (const z of [4.6, 5.05]) dome(p, S, pw + s * 0.88, z, 0.16, 0.14, 0.28, 0.1, 8) }
      // two swept halves of the pediment and the city's arms between them
      const curve: P2[] = [[0.02, 5.42], [0.35, 5.52], [0.75, 5.95], [1.2, 6.32], [1.8, 6.5]]
      for (const s of [-1, 1]) { const m = (q: P2): P2 => (s < 0 ? q : [W - q[0], q[1]]); for (let i = 0; i + 1 < curve.length; i++) { const a = m(curve[i]), b = m(curve[i + 1]), lo = 5.42, v: P2[] = [[a[0], lo], [b[0], lo], [b[0], b[1]], [a[0], a[1]]], o = s < 0 ? v : v.reverse(), P = ([u, z]: P2, d: number) => p.at(u, z, d); k.poly(S, o.map((c) => P(c, 0))); k.poly(S, o.map((c) => P(c, -0.4)).reverse())
          const [c, d] = s < 0 ? [a, b] : [b, a], w = 0.1; k.quad(S, P([c[0], c[1] + w], 0.14), P([d[0], d[1] + w], 0.14), P([d[0], d[1] + w], -0.5), P([c[0], c[1] + w], -0.5)); k.quad(S, P([c[0], c[1] - 0.04], 0.14), P([d[0], d[1] - 0.04], 0.14), P([d[0], d[1] + w], 0.14), P([c[0], c[1] + w], 0.14)); k.quad(S, P([d[0], d[1] + w], -0.5), P([d[0], d[1] - 0.04], -0.5), P([c[0], c[1] - 0.04], -0.5), P([c[0], c[1] + w], -0.5)); k.quad(S, P([d[0], d[1] - 0.04], 0.14), P([c[0], c[1] - 0.04], 0.14), P([c[0], c[1] - 0.04], -0.5), P([d[0], d[1] - 0.04], -0.5)) }
        const e = m(curve[4]), E = (z: number, d: number) => p.at(e[0], z, d), v = [E(5.42, 0.14), E(5.42, -0.5), E(6.6, -0.5), E(6.6, 0.14)]; k.poly(S, s < 0 ? v : v.reverse())
        // the outer foot of the moulding is closed too
        const o = m(curve[0]), O = (z: number, d: number) => p.at(o[0], z, d), w = [O(5.38, -0.5), O(5.38, 0.14), O(5.52, 0.14), O(5.52, -0.5)]; k.poly(S, s < 0 ? w : w.reverse()) }
      p.slab(S, [[pw - 0.42, 5.42], [pw + 0.42, 5.42], [pw + 0.62, 6], [pw + 0.5, 6.62], [pw, 6.95], [pw - 0.5, 6.62], [pw - 0.62, 6]], 0.12, -0.3); k.poly(S, ([[pw - 0.42, 5.42], [pw + 0.42, 5.42], [pw + 0.62, 6], [pw + 0.5, 6.62], [pw, 6.95], [pw - 0.5, 6.62], [pw - 0.62, 6]] as P2[]).map(([u, z]) => p.at(u, z, -0.3)).reverse())
      if (detail) { dome(p, S, pw, 6.1, 0.36, 0.48, 0.34, 0.12, 12); dome(p, S, pw, 6.78, 0.28, 0.2, 0.34, 0.12, 8); for (let i = 0; i < 8; i++) { const a = 0.4 + (i * 2.34) / 7 + (i > 3 ? 0 : 0); for (const s of [-1, 1]) if (i % 2 === 0) dome(p, S, pw + s * 0.52 * Math.sin(a), 6.08 - 0.55 * Math.cos(a), 0.14, 0.14, 0.3, 0.12, 6) } } } }
  return k
}

if (import.meta.main) {
  write('kiel-schifffahrtsmuseum', 'Schifffahrtsmuseum Fischhalle', build(false), MATS, 6500, 244900)
  write('kiel-schifffahrtsmuseum', 'Schifffahrtsmuseum Fischhalle', build(true), MATS, 39900, 1490000)
}
