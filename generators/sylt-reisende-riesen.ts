/**
 * "Reisende Riesen im Wind", station forecourt, Westerland, Sylt: procedural, CC0-1.0.
 * bun generators/sylt-reisende-riesen.ts   (ONLY=low|detail, FIG=man,woman,girl,boy)
 *
 * Martin Wolke's group of green fibreglass giants leaning with the wind from the
 * south-west: a man with a satchel, a woman in a bikini with a suitcase, a girl
 * and a boy whose faces sit upside down, three cases on the paving to sit on, and
 * four green lamps that lean with them. One installation, one model.
 *
 * Frame: bearing 41.5, +y down the wind (north-east). Anchor: OSM node 3723837161.
 * y = 0 is 0.3 m under the lowest paving; every piece has its own ground height
 * (SITE) from the map's terrain and runs down to it.
 *
 * Sources
 * - Sculptor, year (2001), cases as seats: https://www.sylt.de/en/poi/reisende-riesen-im-wind
 *   and https://de.wikipedia.org/wiki/Martin_Wolke. Wikidata Q20878840. The Commons
 *   titles that say 1971 do not date the work.
 * - Place: OSM (ODbL); aerial and surface model: (c) GeoBasis-DE/LVermGeo SH/CC BY 4.0,
 *   https://geodaten.schleswig-holstein.de
 * - Photos, https://commons.wikimedia.org/wiki/Category:Reisende_im_Wind_(Westerland)
 *   Molgreen, 20150322 xl 3517 and 3523, CC BY-SA 4.0
 *   Clic, Bahnhof Westerland (Sylt) 1903021240, CC BY-SA 4.0
 *   Managedesign / M. Ratajczak, Green Woman in Westerland, CC BY-SA 3.0
 *   Martin Wolke, Reisende Riesen im Wind (three photos), CC BY-SA 4.0
 *   Unukorno, Reisende im Wind Martin Wolke Westerland 01-05, CC BY 4.0 (2026)
 *   JD, Reisende im Wind, Martin Wolke, Sylt (1) and (2), CC BY-SA 4.0
 *   Otto Domes, Sylt-Westerland-Reisende im Wind; Travellers in the wind, CC BY-SA 4.0
 *   Ingolf from Berlin, Westerland - Bahnhof (24792011040), CC BY-SA 2.0
 *   Dietmar Walberg, Westerland Reisende im Wind Martin Wolke, CC BY-SA 2.5
 *   Bruehl, WesterlandReisendeImWindMartinWolkeS and ...W, public domain
 *   VictoriaMayapan, Women sculpture in Sylt station, CC BY-SA 4.0
 *
 * Measured by a joint camera fit of ten photos with the aerial: feet, heads,
 *   hands and leans; man 4.35 m, woman 4.27, girl 2.37, boy 2.13; lamps 3.95 m,
 *   leaning 13.3 degrees. (The surface model blurs the figures to about 3 m.)
 * Estimated: size and turn of the three cases, the lean of the north-west lamp,
 *   body depth where no photo looks along it.
 * Simplified: the paint is one green; a deeper one marks hair, clothes, bags,
 *   lamps, lash lines and lips so that they read. Faces and hands are generic.
 * Left out: benches, bins, the forecourt's paving and planting.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'

const ANCHOR: [number, number] = [54.90771, 8.30952], BEARING = 41.5

// ---------------------------------------------------------------- distance fields
// Everything is a signed distance field in the figure's own frame: x to its side, y down the wind (north-east), z up from the paving.
type Field = (x: number, y: number, z: number) => number
type Item = { f: Field; k: number; cut?: boolean; c: V3; r: number }
const { hypot, max, min, abs, sin, cos, sqrt, PI, atan2 } = Math

/** Smooth monotone interpolation through a table of stations: row[0] is where, the rest are values. */
function table(rows: number[][]) {
  const n = rows.length, m = rows[0].length
  const slope = rows.map((r, i) => r.map((_, c) => {
    if (i === 0 || i === n - 1) return 0
    const a = (r[c] - rows[i - 1][c]) / (r[0] - rows[i - 1][0]), b = (rows[i + 1][c] - r[c]) / (rows[i + 1][0] - r[0])
    return a * b <= 0 ? 0 : (2 * a * b) / (a + b)
  }))
  const out = new Float64Array(m)
  return (t: number) => {
    let i = 0
    while (i < n - 2 && t > rows[i + 1][0]) i++
    const p = rows[i], q = rows[i + 1], h = q[0] - p[0], u = min(1, max(0, (t - p[0]) / h))
    const a = (1 + 2 * u) * (1 - u) ** 2, b = u * (1 - u) ** 2, c = u * u * (3 - 2 * u), d = u * u * (u - 1)
    for (let k = 1; k < m; k++) out[k] = a * p[k] + b * h * slope[i][k] + c * q[k] + d * h * slope[i + 1][k]
    return out
  }
}
const ellipse = (dx: number, dy: number, a: number, b: number) => {
  const k0 = hypot(dx / a, dy / b), k1 = hypot(dx / (a * a), dy / (b * b))
  return k1 < 1e-6 ? -min(a, b) : (k0 * (k0 - 1)) / k1
}

class Body {
  items: Item[] = []
  /** Cloth or hair lying over this body: what is more than 2 cm inside it is left out, so the two greens meet at an edge and never lie over each other. */
  under?: Body
  add(k: number, c: V3, r: number, f: Field, cut = false) { this.items.push({ f, k, c, r, cut }); return this }
  /** An ellipsoid, turned by `pitch` in the y-z plane. */
  egg(k: number, c: V3, r: V3, pitch = 0, cut = false) {
    const s = sin(pitch), q = cos(pitch)
    return this.add(k, c, max(...r), (x, y, z) => {
      const X = x - c[0], Y0 = y - c[1], Z0 = z - c[2], Y = Y0 * q + Z0 * s, Z = Z0 * q - Y0 * s
      const k0 = hypot(X / r[0], Y / r[1], Z / r[2]), k1 = hypot(X / r[0] ** 2, Y / r[1] ** 2, Z / r[2] ** 2)
      return k1 < 1e-6 ? -min(...r) : (k0 * (k0 - 1)) / k1
    }, cut)
  }
  /** A tapering limb from a to b. */
  limb(k: number, a: V3, b: V3, ra: number, rb: number, cut = false) {
    const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], dd = d[0] ** 2 + d[1] ** 2 + d[2] ** 2
    return this.add(k, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], sqrt(dd) / 2 + max(ra, rb), (x, y, z) => {
      const X = x - a[0], Y = y - a[1], Z = z - a[2], t = min(1, max(0, (X * d[0] + Y * d[1] + Z * d[2]) / dd))
      return hypot(X - d[0] * t, Y - d[1] * t, Z - d[2] * t) - (ra + (rb - ra) * t)
    }, cut)
  }
  chain(k: number, pts: [V3, number][], cut = false) { for (let i = 1; i < pts.length; i++) this.limb(k, pts[i - 1][0], pts[i][0], pts[i - 1][1], pts[i][1], cut); return this }
  /**
   * Level slices, bottom to top: [z, front y, back y, x of the middle, half width]. `tilt` leans the slices (the hems lie square to
   * the leaning body), `wave` flares them in folds towards the lowest slice, `grow` draws the same slices thicker, as cloth over skin.
   */
  slices(k: number, rows: number[][], o: { tilt?: number; at?: number; wave?: [number, number, number]; grow?: number; lo?: number; hi?: number } = {}) {
    const T = table(rows), z0 = o.lo ?? rows[0][0], z1 = o.hi ?? rows[rows.length - 1][0], tl = o.tilt ?? 0, at = o.at ?? 0, g = o.grow ?? 0
    const mid = rows[rows.length >> 1], w = max(...rows.map((r) => max(r[4], abs(r[2] - r[1]) / 2 + abs((r[1] + r[2] - mid[1] - mid[2]) / 2))))
    return this.add(k, [mid[3], (mid[1] + mid[2]) / 2, (z0 + z1) / 2], hypot((z1 - z0) / 2, w * 1.4) + 0.15, (x, y, z) => {
      const t = z + tl * (y - at), q = T(t), cy = (q[1] + q[2]) / 2, dx = x - q[3], dy = y - cy
      let a = q[4] + g, b = abs(q[2] - q[1]) / 2 + g
      if (o.wave) { const f = max(0, 1 - (t - z0) / o.wave[2]) ** 1.5, s = o.wave[0] * f * (0.6 + sin(atan2(dy, dx) * o.wave[1])); a += s; b += s }
      const d = ellipse(dx, dy, a, b), e = max(z0 - t, t - z1)
      return e > 0 ? (d > 0 ? hypot(d, e) : e) : max(d, e)
    })
  }
  /** Slices across the wind: [y, bottom, top, half width, x of the middle]; hair and feet. `groove` cuts strands along it. */
  along(k: number, rows: number[][], groove?: [number, number, number], bound = 0) {
    const T = table(rows), y0 = rows[0][0], y1 = rows[rows.length - 1][0], mid = rows[rows.length >> 1]
    const w = max(...rows.map((r) => max(r[3], (r[2] - r[1]) / 2)))
    return this.add(k, [mid[4] ?? 0, (y0 + y1) / 2, (mid[1] + mid[2]) / 2], hypot((y1 - y0) / 2, w * 1.5) + 0.1 + bound, (x, y, z) => {
      const q = T(y), cz = (q[1] + q[2]) / 2, dx = x - (q[4] || 0), dz = z - cz
      let g = 0
      if (groove) { const p = atan2(dz, dx); g = groove[0] * (sin(p * groove[1] + y * groove[2]) + 0.5 * sin(p * (groove[1] * 2 - 3) - y * groove[2] * 1.4)) }
      const d = ellipse(dx, dz, max(0.012, q[3] + g), max(0.012, (q[2] - q[1]) / 2 + g)), e = max(y0 - y, y - y1)
      return e > 0 ? (d > 0 ? hypot(d, e) : e) : max(d, e)
    })
  }
  /** A rounded box, turned by `pitch` in the y-z plane and `yaw` on the ground, `shear` pushing its top down the wind. */
  box(k: number, c: V3, h: V3, r: number, o: { pitch?: number; yaw?: number; shear?: number; bulge?: number; cut?: boolean } = {}) {
    const s = sin(o.pitch ?? 0), q = cos(o.pitch ?? 0), ys = sin(o.yaw ?? 0), yc = cos(o.yaw ?? 0), sh = o.shear ?? 0, bu = o.bulge ?? 0
    return this.add(k, c, hypot(...h) * 1.15, (x, y, z) => {
      const x0 = x - c[0], z0 = z - c[2], y0 = y - c[1] - sh * z0
      const X = x0 * yc - y0 * ys, Y1 = y0 * yc + x0 * ys, Y = Y1 * q + z0 * s, Z = z0 * q - Y1 * s
      const b = bu ? bu * (1 - min(1, abs(Z) / h[2]) ** 2) : 0
      const a = abs(X) - h[0] + r - b, B = abs(Y) - h[1] + r - b, d = abs(Z) - h[2] + r
      return hypot(max(a, 0), max(B, 0), max(d, 0)) + min(max(a, B, d), 0) - r
    }, o.cut)
  }
  at(x: number, y: number, z: number): number {
    // below 6 cm the outline goes on down under the street, drawing in, so a sole never floats over a dip
    const Z = max(z, 0.06)
    let d = 1e3
    for (const { f, k, c, r, cut } of this.items) {
      const far = hypot(x - c[0], y - c[1], Z - c[2]) - r
      if (cut) { if (far > -d + k) continue; const e = -f(x, y, Z), h = max(k - abs(d - e), 0); d = max(d, e) + (h * h) / (4 * k || 1) } // carved out
      else { if (far > d + k) continue; const e = f(x, y, Z), h = max(k - abs(d - e), 0); d = min(d, e) - (h * h) / (4 * k || 1) }
    }
    if (z < 0) d -= z * 0.12
    if (this.under) d = max(d, -this.under.at(x, y, z) - 0.02)
    return d
  }
}

// ---------------------------------------------------------------- surface: nets over a grid, then edges collapsed by least error
type Mesh = { p: Float64Array; t: Int32Array }
function nets(b: Body, lo: V3, hi: V3, s: number, floor: number): Mesh {
  const n = [0, 1, 2].map((k) => Math.ceil((hi[k] - lo[k]) / s) + 1), [nx, ny, nz] = n, D = new Float32Array(nx * ny * nz), C = 4
  const F = (x: number, y: number, z: number) => max(b.at(x, y, z), floor - z)
  const id = (i: number, j: number, k: number) => i + nx * (j + ny * k)
  // coarse blocks first; only those near the surface are filled in
  for (let k = 0; k < nz; k += C) for (let j = 0; j < ny; j += C) for (let i = 0; i < nx; i += C) {
    const d = F(lo[0] + (i + 1.5) * s, lo[1] + (j + 1.5) * s, lo[2] + (k + 1.5) * s), fill = abs(d) > s * 9
    for (let c = k; c < min(nz, k + C); c++) for (let e = j; e < min(ny, j + C); e++) for (let a = i; a < min(nx, i + C); a++)
      D[id(a, e, c)] = fill ? d : F(lo[0] + a * s, lo[1] + e * s, lo[2] + c * s)
  }
  const vid = new Map<number, number>(), p: number[] = [], t: number[] = []
  const vert = (i: number, j: number, k: number) => {
    const h = id(i, j, k); let v = vid.get(h)
    if (v !== undefined) return v
    let m = 0; const q = [0, 0, 0]
    for (let e = 0; e < 12; e++) {
      const ax = e >> 2, u = e & 1, w = (e >> 1) & 1, a = [0, 0, 0]; a[(ax + 1) % 3] = u; a[(ax + 2) % 3] = w
      const o = [...a]; o[ax] = 1
      const A = D[id(i + a[0], j + a[1], k + a[2])], B = D[id(i + o[0], j + o[1], k + o[2])]
      if (A < 0 === B < 0) continue
      const f = A / (A - B); m++
      for (let c = 0; c < 3; c++) q[c] += a[c] + (o[c] - a[c]) * f
    }
    v = p.length / 3; p.push(lo[0] + (i + q[0] / m) * s, lo[1] + (j + q[1] / m) * s, lo[2] + (k + q[2] / m) * s); vid.set(h, v)
    return v
  }
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const a = D[id(i, j, k)] < 0
    for (let ax = 0; ax < 3; ax++) {
      const o = [i, j, k]; o[ax]++
      if (a === D[id(o[0], o[1], o[2])] < 0) continue
      const u = (ax + 1) % 3, w = (ax + 2) % 3, at = (du: number, dw: number) => { const c = [i, j, k]; c[u] -= du; c[w] -= dw; return vert(c[0], c[1], c[2]) }
      const q = [at(1, 1), at(0, 1), at(0, 0), at(1, 0)]
      if (!a) q.reverse()
      t.push(q[0], q[1], q[2], q[0], q[2], q[3])
    }
  }
  return { p: Float64Array.from(p), t: Int32Array.from(t) }
}

/** Collapses the edges that change the surface least until `target` triangles are left. */
function collapse({ p, t }: Mesh, target: number): Mesh {
  const nv = p.length / 3, Q = new Float64Array(nv * 10), tri: number[][] = [], of: Set<number>[] = Array.from({ length: nv }, () => new Set())
  const normal = (a: number[], b: number[], c: number[]) => {
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
    return [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]
  }
  const P = (v: number) => [p[v * 3], p[v * 3 + 1], p[v * 3 + 2]]
  for (let i = 0; i < t.length; i += 3) {
    const v = [t[i], t[i + 1], t[i + 2]], n = normal(P(v[0]), P(v[1]), P(v[2])), l = hypot(...n)
    const [a, b, c] = l < 1e-12 ? [0, 0, 0] : n.map((x) => x / l), d = -(a * p[v[0] * 3] + b * p[v[0] * 3 + 1] + c * p[v[0] * 3 + 2]), w = l
    for (const x of v) { of[x].add(tri.length); [a * a, a * b, a * c, a * d, b * b, b * c, b * d, c * c, c * d, d * d].forEach((e, k) => { Q[x * 10 + k] += e * w }) }
    tri.push(v)
  }
  const err = (q: number[], x: number, y: number, z: number) => q[0] * x * x + 2 * q[1] * x * y + 2 * q[2] * x * z + 2 * q[3] * x + q[4] * y * y + 2 * q[5] * y * z + 2 * q[6] * y + q[7] * z * z + 2 * q[8] * z + q[9]
  const ver = new Int32Array(nv), heap: { c: number; a: number; b: number; va: number; vb: number; x: number[] }[] = []
  const push = (e: (typeof heap)[0]) => { let i = heap.push(e) - 1; while (i) { const j = (i - 1) >> 1; if (heap[j].c <= e.c) break; heap[i] = heap[j]; i = j } heap[i] = e }
  const pop = () => {
    const top = heap[0], e = heap.pop()!; if (!heap.length) return top
    let i = 0; for (;;) { let j = i * 2 + 1; if (j >= heap.length) break; if (j + 1 < heap.length && heap[j + 1].c < heap[j].c) j++; if (heap[j].c >= e.c) break; heap[i] = heap[j]; i = j } heap[i] = e
    return top
  }
  const edge = (a: number, b: number) => {
    const q = Array.from({ length: 10 }, (_, k) => Q[a * 10 + k] + Q[b * 10 + k]), A = P(a), B = P(b), M = A.map((v, k) => (v + B[k]) / 2), L = hypot(...A.map((v, k) => v - B[k]))
    let best = M, c = err(q, M[0], M[1], M[2])
    for (const e of [A, B]) { const f = err(q, e[0], e[1], e[2]); if (f < c) { c = f; best = e } }
    const det = q[0] * (q[4] * q[7] - q[5] ** 2) - q[1] * (q[1] * q[7] - q[5] * q[2]) + q[2] * (q[1] * q[5] - q[4] * q[2])
    if (abs(det) > 1e-16) {
      const r = [-q[3], -q[6], -q[8]]
      const x = (r[0] * (q[4] * q[7] - q[5] ** 2) - q[1] * (r[1] * q[7] - q[5] * r[2]) + q[2] * (r[1] * q[5] - q[4] * r[2])) / det
      const y = (q[0] * (r[1] * q[7] - q[5] * r[2]) - r[0] * (q[1] * q[7] - q[5] * q[2]) + q[2] * (q[1] * r[2] - r[1] * q[2])) / det
      const z = (q[0] * (q[4] * r[2] - r[1] * q[5]) - q[1] * (q[1] * r[2] - r[1] * q[2]) + r[0] * (q[1] * q[5] - q[4] * q[2])) / det
      if (hypot(x - M[0], y - M[1], z - M[2]) < L) { const f = err(q, x, y, z); if (f < c) { c = f; best = [x, y, z] } }
    }
    push({ c: max(c, 0) + L * L * L * L * 1e-3, a, b, va: ver[a], vb: ver[b], x: best })
  }
  const near = (v: number) => { const s = new Set<number>(); for (const i of of[v]) for (const w of tri[i]) if (w !== v) s.add(w); return s }
  for (let v = 0; v < nv; v++) for (const w of near(v)) if (v < w) edge(v, w)
  let left = tri.length
  while (left > target && heap.length) {
    const { a, b, va, vb, x } = pop()
    if (va !== ver[a] || vb !== ver[b] || ver[a] < 0 || ver[b] < 0) continue
    const na = near(a), nb = near(b); let share = 0
    for (const w of na) if (nb.has(w)) share++
    if (share !== 2) continue // it would pinch the surface
    let ok = true
    for (const [v, o] of [[a, b], [b, a]]) for (const i of of[v]) {
      const T = tri[i]; if (T.includes(o)) continue
      const q = T.map(P), n = normal(q[0], q[1], q[2]); q[T.indexOf(v)] = x; const m = normal(q[0], q[1], q[2]), l = hypot(...n) * hypot(...m)
      if (n[0] * m[0] + n[1] * m[1] + n[2] * m[2] < 0.3 * l) ok = false
    }
    if (!ok) continue
    p[a * 3] = x[0]; p[a * 3 + 1] = x[1]; p[a * 3 + 2] = x[2]
    for (let k = 0; k < 10; k++) Q[a * 10 + k] += Q[b * 10 + k]
    for (const i of [...of[b]]) {
      if (tri[i].includes(a)) { for (const w of tri[i]) of[w].delete(i); left-- } else { tri[i][tri[i].indexOf(b)] = a; of[a].add(i) }
    }
    of[b].clear(); ver[a]++; ver[b] = -1
    for (const w of near(a)) edge(a, w)
  }
  const used = new Set<number>(); of.forEach((s) => s.forEach((i) => used.add(i)))
  return { p, t: Int32Array.from([...used].flatMap((i) => tri[i])) }
}

/** Meshes a body and sets it down: turned by `yaw`, its paving level at `z`, its foot at y = 0. */
function cast(part: Part, b: Body, lo: V3, hi: V3, step: number, tris: number, at: V3) {
  const floor = -at[2], m = collapse(nets(b, [lo[0], lo[1], floor - step * 2.5], hi, step, floor), tris), e = 0.006
  const F = (x: number, y: number, z: number) => b.at(x, y, z)
  const g = (x: number, y: number, z: number): V3 => { const v = [F(x + e, y, z) - F(x - e, y, z), F(x, y + e, z) - F(x, y - e, z), F(x, y, z + e) - F(x, y, z - e)], l = hypot(...v) || 1; return v.map((c) => c / l) as V3 }
  const pos: V3[] = [], nrm: V3[] = []
  for (let i = 0; i < m.p.length; i += 3) {
    let [x, y, z] = [m.p[i], m.p[i + 1], m.p[i + 2]]
    if (z > floor + step) for (let r = 0; r < 2; r++) { const n = g(x, y, z), d = max(-step, min(step, F(x, y, z))) * 0.8; x -= n[0] * d; y -= n[1] * d; z -= n[2] * d }
    else z = floor
    pos.push([x + at[0], y + at[1], z + at[2]]); nrm.push(z === floor ? [0, 0, -1] : g(x, y, z))
  }
  const side = (i: number): V3 => { const q = [m.p[i * 3], m.p[i * 3 + 1], floor + 0.05]; return g(q[0], q[1], q[2]) }
  for (let i = 0; i < m.t.length; i += 3) {
    const v = [m.t[i], m.t[i + 1], m.t[i + 2]], down = v.every((k) => nrm[k][2] === -1)
    const [a, c, d] = v.map((k) => pos[k]), u = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], w = [d[0] - a[0], d[1] - a[1], d[2] - a[2]]
    const f: V3 = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], l = hypot(...f)
    if (l < 1e-9) continue
    // a normal that leans away from its triangle would light it wrongly: use the triangle's own
    const N = v.map((k) => { const n = !down && nrm[k][2] === -1 ? side(k) : nrm[k]; return (n[0] * f[0] + n[1] * f[1] + n[2] * f[2]) / l > 0.25 ? n : (f.map((x) => x / l) as V3) })
    part.tri(a, c, d, undefined, undefined, undefined, N)
  }
}

// ---------------------------------------------------------------- the figures
/** A bare foot of length L with its heel at y = heel; `dir` is the way it points, `inner` the side of the big toe. */
function foot(b: Body, x: number, heel: number, L: number, dir: number, inner: number, turn = 0) {
  const at = (s: number, lat = 0) => [x + inner * lat * L + turn * s * L, heel + dir * s * L] as const
  const rows = [[0, 0.06, 0.13], [0.05, 0.11, 0.2], [0.14, 0.135, 0.27], [0.27, 0.135, 0.31], [0.42, 0.155, 0.25], [0.56, 0.19, 0.18], [0.68, 0.21, 0.14], [0.77, 0.19, 0.1]]
    .map(([s, w, h]) => [heel + dir * s * L, -h * L * 0.45, h * L, w * L, at(s)[0]])
  b.along(0.05 * L, dir < 0 ? rows.reverse() : rows)
  const toes: [number, number, number][] = [[0.15, 1, 0.066], [0.05, 0.975, 0.05], [-0.03, 0.93, 0.047], [-0.105, 0.875, 0.045], [-0.172, 0.81, 0.043]]
  toes.forEach(([lat, tip, r], i) => {
    const p = at(0.66 - i * 0.025, lat * 0.92), q = at(tip - r, lat)
    b.limb(0.022 * L, [p[0], p[1], 0.075 * L], [q[0], q[1], r * L * 0.95], r * L * 0.95, r * L)
  })
}
/** Four curled fingers under a fist, from knuckles along y. */
function fingers(b: Body, x: number, y: number, z: number, s: number, out: number, fold = 0.9) {
  for (let i = 0; i < 4; i++) {
    const Y = y + (i - 1.5) * s * 0.52
    b.chain(0.02 * s * 2, [[[x + out * s * 0.34, Y, z + s * 0.3], s * 0.27], [[x + out * s * 0.4, Y, z - s * 0.45], s * 0.26], [[x - out * s * 0.1, Y, z - s * fold], s * 0.23]])
  }
}
/** Eyes, nose, mouth and ears on a face that looks along `dir`; `over` = -1 turns it upside down, as on the two children. */
function face(b: Body, c: Body, y: number, z: number, s: number, dir: number, over = 1, big = 1, lip = 0.075) {
  const w = over < 0 ? 0.062 : 0.048 // the lines, bolder on the small heads
  const up = (v: number) => z + over * v * s
  // brow, nose with its tip and wings, lips, chin
  for (const q of [-1, 1]) {
    b.limb(0.05 * s, [q * 0.06 * s, y - dir * 0.0 * s, up(0.17)], [q * 0.3 * s, y - dir * 0.1 * s, up(0.17)], 0.05 * s, 0.04 * s)
    b.egg(0.02 * s, [q * 0.19 * s, y + dir * 0.0 * s, up(0.05)], [0.13 * s, 0.09 * s, 0.075 * s], 0, true)
    b.egg(0.01 * s, [q * 0.19 * s, y - dir * 0.085 * s, up(0.05)], [0.09 * s, 0.075 * s, 0.055 * s])
    b.egg(0.03 * s, [q * 0.07 * s, y + dir * 0.09 * s, up(-0.24)], [0.05 * s, 0.07 * s, 0.045 * s])
  }
  b.limb(0.07 * s, [0, y + dir * 0.02 * s, up(0.12)], [0, y + dir * 0.15 * s, up(-0.2)], 0.045 * s, 0.075 * s * big)
  b.egg(0.03 * s, [0, y + dir * 0.03 * s, up(-0.41)], [0.15 * s, 0.09 * s, 0.05 * s])
  b.egg(0.03 * s, [0, y + dir * 0.02 * s, up(-0.53)], [0.13 * s, 0.09 * s, 0.05 * s])
  // lash line and lips' parting in the deeper green, or no face shows from across the square
  for (const q of [-1, 1]) c.chain(0.002, [[[q * 0.09 * s, y + dir * 0.0 * s, up(0.075)], w * 0.8 * s], [[q * 0.18 * s, y + dir * 0.01 * s, up(0.11)], w * s], [[q * 0.29 * s, y - dir * 0.045 * s, up(0.07)], w * 0.8 * s]])
  c.limb(0.002, [-0.11 * s, y + dir * lip * s, up(-0.47)], [0.11 * s, y + dir * lip * s, up(-0.47)], w * s, w * s)
}
function ears(b: Body, x: number, y: number, z: number, s: number, dir: number) {
  for (const q of [-1, 1]) { b.egg(0.02, [q * x, y, z], [s * 0.35, s * 0.6, s]); b.egg(0.01, [q * (x + s * 0.32), y + dir * s * 0.1, z + s * 0.1], [s * 0.2, s * 0.3, s * 0.6], 0, true) }
}

function man(det: boolean) {
  const b = new Body(), c = (b.under = new Body())
  for (const s of [-1, 1]) {
    foot(b, s * 0.55, 0.45, 1.62, -1, -s, s * 0.05)
    const x = (t: number) => s * (0.55 - 0.24 * t)
    b.slices(0.12, [[0.2, -0.22, 0.42, x(0), 0.2], [0.45, -0.18, 0.33, x(0), 0.18], [0.62, -0.1, 0.34, x(0.05), 0.2], [0.85, 0, 0.52, x(0.15), 0.27], [1.05, 0.04, 0.62, x(0.25), 0.29], [1.25, 0.09, 0.58, x(0.35), 0.255], [1.45, 0.08, 0.62, x(0.5), 0.27], [1.7, 0.12, 0.82, x(0.75), 0.33], [2, 0.16, 1, x(0.95), 0.33]])
    b.egg(0.08, [x(0.35), 0.13, 1.36], [0.15, 0.1, 0.16]) // kneecap
    c.slices(0.05, [[1.86, 0.09, 0.95, s * 0.35, 0.37], [2.05, 0.12, 1.05, s * 0.33, 0.35], [2.3, 0.22, 1.08, s * 0.28, 0.33]], { tilt: 0.3, at: 0.5, wave: [0.018, 5, 0.3] }) // trouser leg
  }
  c.slices(0.1, [[2.02, 0.2, 1.05, 0, 0.5], [2.15, 0.17, 1.12, 0, 0.61], [2.35, 0.24, 1.1, 0, 0.6], [2.55, 0.32, 1.02, 0, 0.52], [2.72, 0.39, 0.99, 0, 0.455]], { wave: [0.012, 9, 0.7] }) // shorts
  c.slices(0.05, [[2.7, 0.37, 1.01, 0, 0.475], [2.76, 0.4, 1.02, 0, 0.47]], { tilt: 0.12, at: 0.7 }) // waistband
  b.slices(0.07, [[2.6, 0.42, 0.95, 0, 0.41], [2.85, 0.48, 1.05, 0, 0.42], [3, 0.57, 1.2, 0, 0.44], [3.15, 0.71, 1.44, 0, 0.48], [3.28, 0.78, 1.5, 0, 0.5], [3.4, 0.93, 1.48, 0, 0.47], [3.5, 1.05, 1.42, 0, 0.32], [3.58, 1.09, 1.38, 0, 0.21]])
  for (const s of [-1, 1]) {
    b.egg(0.07, [s * 0.2, 0.87, 3.2], [0.2, 0.13, 0.13], -0.5) // chest
    for (const [y, z] of [[0.6, 2.98], [0.52, 2.83]]) b.egg(0.05, [s * 0.1, y, z], [0.1, 0.06, 0.075], -0.5) // belly muscles
    b.egg(0.06, [s * 0.5, 1.24, 3.4], [0.17, 0.2, 0.19])
  }
  b.slices(0.06, [[3.45, 1.08, 1.38, 0, 0.19], [3.65, 1.09, 1.36, 0, 0.175], [3.85, 1.05, 1.38, 0, 0.18]]) // neck
  // left arm, straight down to the bag; right arm with its hand in the pocket
  b.chain(0.07, [[[0.54, 1.24, 3.36], 0.18], [[0.72, 1.23, 3.02], 0.205], [[0.8, 1.22, 2.72], 0.185], [[0.79, 1.02, 2.5], 0.17], [[0.77, 0.86, 2.3], 0.115]])
  b.egg(0.05, [0.77, 0.8, 2.14], [0.13, 0.19, 0.17]); fingers(b, 0.77, 0.82, 2.05, 0.18, 1)
  b.limb(0.03, [0.8, 0.66, 2.2], [0.66, 0.62, 2.02], 0.065, 0.055)
  b.chain(0.07, [[[-0.54, 1.24, 3.36], 0.18], [[-0.74, 1.3, 3.02], 0.205], [[-0.85, 1.3, 2.75], 0.18], [[-0.8, 1.08, 2.56], 0.16], [[-0.64, 0.82, 2.42], 0.12]])
  b.egg(0.09, [-0.56, 0.66, 2.3], [0.12, 0.23, 0.19], 0.3)
  // bag: a soft satchel under the flap, its handle through the fist
  c.box(0.02, [0.83, 0.55, 1.58], [0.17, 0.44, 0.27], 0.12, { pitch: 0.36, bulge: 0.04 })
  c.box(0.012, [0.83, 0.59, 1.72], [0.195, 0.46, 0.15], 0.1, { pitch: 0.36, bulge: 0.02 })
  c.chain(0.03, [[[0.8, 0.42, 1.86], 0.06], [[0.77, 0.6, 2.02], 0.055], [[0.77, 0.95, 1.95], 0.055], [[0.8, 0.98, 1.7], 0.06]])
  for (const y of [0.4, 0.8]) c.box(0.01, [1.03, y, 1.59 - (y - 0.59) * 0.37], [0.025, 0.035, 0.06], 0.015, { pitch: 0.36 })
  // head
  b.egg(0.05, [0, 1.14, 4], [0.205, 0.28, 0.32]); b.egg(0.09, [0, 1, 3.78], [0.15, 0.15, 0.16])
  face(b, c, 0.86, 3.96, 0.42, -1); ears(b, 0.205, 1.16, 3.88, 0.09, -1)
  c.along(0.02, [[0.93, 4.13, 4.24, 0.1], [1.02, 4.11, 4.3, 0.18], [1.16, 4.04, 4.35, 0.235], [1.3, 3.84, 4.37, 0.26], [1.45, 3.78, 4.34, 0.26], [1.58, 3.84, 4.3, 0.215], [1.7, 3.98, 4.26, 0.13], [1.79, 4.13, 4.23, 0.04]], [det ? 0.015 : 0.01, det ? 15 : 7, det ? 5 : 2])
  return b
}

function woman(det: boolean) {
  const b = new Body(), c = (b.under = new Body())
  for (const s of [-1, 1]) {
    foot(b, s * 0.45, -0.53, 1.56, 1, -s)
    const x = (t: number) => s * (0.45 - 0.2 * t)
    b.slices(0.12, [[0.2, -0.46, 0.3, x(0), 0.19], [0.42, -0.34, 0.28, x(0), 0.18], [0.6, -0.21, 0.22, x(0), 0.19], [0.85, -0.2, 0.29, x(0.05), 0.27], [1.05, -0.17, 0.4, x(0.15), 0.295], [1.25, -0.04, 0.5, x(0.3), 0.26], [1.45, 0.1, 0.63, x(0.45), 0.26], [1.7, 0.13, 0.78, x(0.7), 0.29], [2, 0.16, 0.85, x(1), 0.29], [2.25, 0.2, 0.85, x(1), 0.27]])
    b.egg(0.08, [x(0.4), 0.52, 1.4], [0.15, 0.1, 0.16])
  }
  // skirt with its frilled hem, lifted at the front left
  c.slices(0.05, [[1.98, 0.02, 1.06, 0, 0.56], [2.08, 0.08, 1.0, 0, 0.54], [2.25, 0.12, 0.98, 0, 0.535], [2.42, 0.17, 1.0, 0, 0.5], [2.56, 0.27, 1.05, 0, 0.445], [2.64, 0.32, 1.06, 0, 0.425]], { tilt: 0.12, at: 0.5, wave: [0.075, 9, 0.24] })
  for (const s of [-1, 1]) c.egg(0.1, [s * 0.24, 0.33, 2.3], [0.24, 0.23, 0.26])
  // trunk: the band of the bikini lies over it
  const trunk = [[2.55, 0.32, 1.02, 0, 0.42], [2.66, 0.38, 1.08, 0, 0.42], [2.78, 0.41, 1.09, 0, 0.42], [2.88, 0.45, 1.04, 0, 0.405], [3, 0.46, 1.04, 0, 0.43], [3.15, 0.44, 1.06, 0, 0.47], [3.32, 0.41, 1.01, 0, 0.5], [3.46, 0.46, 0.93, 0, 0.44], [3.56, 0.53, 0.89, 0, 0.3], [3.64, 0.6, 0.89, 0, 0.19]]
  b.slices(0.05, trunk)
  for (const s of [-1, 1]) {
    b.egg(0.06, [s * 0.2, 0.94, 3.1], [0.19, 0.17, 0.16], 0.15)
    b.egg(0.05, [s * 0.5, 0.63, 3.4], [0.17, 0.2, 0.19])
    c.egg(0.02, [s * 0.2, 0.98, 3.1], [0.232, 0.215, 0.2], 0.15) // cup
    c.chain(0.012, [[[s * 0.2, 0.45, 3.06], 0.042], [[s * 0.23, 0.41, 3.3], 0.042], [[s * 0.27, 0.49, 3.5], 0.042], [[s * 0.28, 0.65, 3.565], 0.042], [[s * 0.28, 0.85, 3.46], 0.042], [[s * 0.26, 1, 3.26], 0.045]])
  }
  c.slices(0.012, trunk, { grow: 0.03, lo: 2.96, hi: 3.07, tilt: 0.08, at: 0.7 })
  b.slices(0.06, [[3.5, 0.6, 0.92, 0, 0.17], [3.7, 0.68, 0.96, 0, 0.155], [3.9, 0.76, 1.02, 0, 0.16]])
  // right arm carries the suitcase
  b.chain(0.07, [[[0.54, 0.62, 3.36], 0.18], [[0.7, 0.45, 3.1], 0.2], [[0.77, 0.42, 2.92], 0.195], [[0.78, 0.47, 2.68], 0.165], [[0.76, 0.52, 2.5], 0.12]])
  b.egg(0.05, [0.76, 0.55, 2.36], [0.13, 0.19, 0.15]); fingers(b, 0.76, 0.55, 2.27, 0.17, 1)
  b.limb(0.03, [0.72, 0.7, 2.42], [0.64, 0.68, 2.26], 0.06, 0.05)
  c.box(0.02, [0.76, 0.55, 1.785], [0.17, 0.47, 0.365], 0.07)
  c.chain(0.03, [[[0.76, 0.29, 2.1], 0.05], [[0.76, 0.34, 2.23], 0.045], [[0.76, 0.45, 2.27], 0.045], [[0.76, 0.66, 2.27], 0.045], [[0.76, 0.78, 2.22], 0.045], [[0.76, 0.82, 2.1], 0.05]])
  for (const y of [0.4, 0.69]) c.egg(0.015, [0.93, y, 1.83], [0.03, 0.03, 0.03])
  // left arm holds the hem
  b.chain(0.07, [[[-0.54, 0.62, 3.36], 0.18], [[-0.68, 0.48, 3.12], 0.195], [[-0.72, 0.45, 2.95], 0.185], [[-0.7, 0.52, 2.74], 0.165], [[-0.66, 0.6, 2.56], 0.12]])
  b.egg(0.05, [-0.66, 0.66, 2.4], [0.12, 0.18, 0.18]); fingers(b, -0.65, 0.64, 2.26, 0.17, -1, 0.75)
  b.limb(0.03, [-0.66, 0.8, 2.36], [-0.62, 0.9, 2.2], 0.06, 0.05)
  c.chain(0.06, [[[-0.52, 0.72, 2.2], 0.07], [[-0.5, 1, 2.06], 0.06], [[-0.42, 1.14, 1.99], 0.05]])
  // head: the hair is blown forward over the brow
  b.egg(0.05, [0, 0.96, 3.98], [0.2, 0.27, 0.27]); b.egg(0.08, [0, 1.06, 3.79], [0.145, 0.14, 0.15])
  face(b, c, 1.18, 3.93, 0.38, 1, 1, 1, 0.12); ears(b, 0.2, 0.94, 3.88, 0.08, 1)
  c.along(0.015, [[0.63, 3.94, 4.06, 0.06], [0.7, 3.86, 4.18, 0.17], [0.8, 3.84, 4.26, 0.24], [0.93, 3.93, 4.29, 0.262], [1.08, 4.05, 4.27, 0.255], [1.22, 4.07, 4.24, 0.23], [1.33, 4.05, 4.17, 0.2], [1.42, 4.05, 4.17, 0.15], [1.5, 4.05, 4.15, 0.11], [1.58, 4.06, 4.11, 0.07], [1.68, 4.07, 4.115, 0.045], [1.76, 4.09, 4.12, 0.025]], [det ? 0.014 : 0.009, det ? 11 : 5, det ? 7 : 3])
  return b
}

function girl(det: boolean) {
  const b = new Body(), c = (b.under = new Body())
  for (const s of [-1, 1]) {
    foot(b, s * 0.21, 0.26, 0.76, -1, -s, s * 0.06)
    const x = (t: number) => s * (0.21 - 0.075 * t)
    b.slices(0.06, [[0.1, -0.1, 0.24, x(0), 0.09], [0.24, -0.09, 0.2, x(0), 0.085], [0.34, -0.03, 0.2, x(0), 0.09], [0.46, 0.0, 0.27, x(0.1), 0.125], [0.58, 0.03, 0.32, x(0.3), 0.13], [0.7, 0.05, 0.28, x(0.6), 0.115], [0.82, 0.07, 0.32, x(0.85), 0.115], [0.95, 0.12, 0.4, x(1), 0.115], [1.08, 0.19, 0.45, x(1), 0.1]])
  }
  c.slices(0.03, [[0.98, 0.09, 0.62, 0, 0.29], [1.05, 0.125, 0.6, 0, 0.275], [1.15, 0.145, 0.59, 0, 0.255], [1.28, 0.155, 0.565, 0, 0.235], [1.42, 0.21, 0.56, 0, 0.23], [1.55, 0.255, 0.62, 0, 0.245], [1.68, 0.285, 0.69, 0, 0.26], [1.78, 0.335, 0.69, 0, 0.25], [1.86, 0.385, 0.65, 0, 0.19], [1.92, 0.42, 0.61, 0, 0.13]], { tilt: 0.1, at: 0.37, wave: [0.03, 9, 0.14] })
  b.slices(0.03, [[1.84, 0.43, 0.6, 0, 0.11], [1.96, 0.43, 0.59, 0, 0.1], [2.1, 0.42, 0.6, 0, 0.1]])
  // collar with its two points
  c.slices(0.012, [[1.86, 0.375, 0.645, 0, 0.165], [1.94, 0.405, 0.625, 0, 0.125]], { tilt: -0.12, at: 0.5 })
  for (const s of [-1, 1]) {
    c.egg(0.015, [s * 0.1, 0.375, 1.85], [0.075, 0.05, 0.028], 0.4)
    c.egg(0.04, [s * 0.24, 0.55, 1.77], [0.1, 0.11, 0.1])
    c.chain(0.035, [[[s * 0.26, 0.55, 1.75], 0.095], [[s * 0.39, 0.52, 1.6], 0.1], [[s * 0.46, 0.49, 1.48], 0.095], [[s * 0.4, 0.4, 1.41], 0.09], [[s * 0.33, 0.33, 1.38], 0.085]])
    c.egg(0.01, [s * 0.315, 0.31, 1.375], [0.075, 0.05, 0.1]) // cuff
    b.egg(0.02, [s * 0.28, 0.29, 1.3], [0.075, 0.09, 0.085], 0.4)
  }
  b.egg(0.03, [0, 0.52, 2.19], [0.165, 0.22, 0.19]); b.egg(0.05, [0, 0.46, 2.08], [0.14, 0.15, 0.12])
  face(b, c, 0.315, 2.13, 0.27, -1, -1, 1.15); ears(b, 0.16, 0.47, 2.1, 0.045, -1)
  c.along(0.012, [[0.36, 2.23, 2.3, 0.07], [0.44, 2.19, 2.355, 0.14], [0.53, 2.08, 2.38, 0.17], [0.62, 2.06, 2.385, 0.165], [0.7, 2.14, 2.375, 0.12], [0.77, 2.26, 2.355, 0.05], [0.8, 2.31, 2.35, 0.022]], [det ? 0.006 : 0.004, det ? 15 : 7, 3])
  c.along(0.01, [[0.79, 2.31, 2.35, 0.025], [0.86, 2.31, 2.4, 0.05], [0.93, 2.33, 2.42, 0.045], [0.99, 2.35, 2.4, 0.02]], [0.005, 5, 4])
  return b
}

function boy(det: boolean) {
  const b = new Body(), c = (b.under = new Body())
  for (const s of [-1, 1]) {
    foot(b, s * 0.24, 0.22, 0.69, -1, -s, s * 0.04)
    const x = (t: number) => s * (0.24 - 0.07 * t)
    b.slices(0.05, [[0.1, -0.1, 0.2, x(0), 0.08], [0.2, -0.07, 0.17, x(0), 0.075], [0.32, -0.02, 0.2, x(0.1), 0.09], [0.45, 0.01, 0.28, x(0.3), 0.105], [0.6, 0.04, 0.26, x(0.6), 0.1], [0.75, 0.08, 0.34, x(0.9), 0.11]])
    c.slices(0.02, [[0.65, 0.05, 0.38, s * 0.18, 0.15], [0.8, 0.07, 0.4, s * 0.165, 0.145], [1, 0.1, 0.48, s * 0.13, 0.14]], { tilt: 0.18, at: 0.2, wave: [0.01, 4, 0.2] })
  }
  c.slices(0.035, [[0.88, 0.12, 0.44, 0, 0.21], [1, 0.1, 0.5, 0, 0.265], [1.1, 0.11, 0.49, 0, 0.255], [1.2, 0.145, 0.46, 0, 0.225], [1.26, 0.17, 0.455, 0, 0.21]], { wave: [0.006, 7, 0.4] })
  c.slices(0.012, [[1.2, 0.13, 0.475, 0, 0.225], [1.32, 0.19, 0.51, 0, 0.215], [1.42, 0.25, 0.57, 0, 0.225], [1.53, 0.33, 0.655, 0, 0.245], [1.61, 0.395, 0.675, 0, 0.23], [1.68, 0.45, 0.65, 0, 0.16], [1.72, 0.47, 0.62, 0, 0.11]], { tilt: 0.1, at: 0.3 })
  b.slices(0.02, [[1.64, 0.475, 0.62, 0, 0.1], [1.75, 0.47, 0.61, 0, 0.09], [1.9, 0.46, 0.62, 0, 0.09]])
  for (const s of [-1, 1]) {
    c.egg(0.03, [s * 0.23, 0.55, 1.57], [0.095, 0.1, 0.09])
    c.chain(0.015, [[[s * 0.25, 0.55, 1.55], 0.09], [[s * 0.33, 0.53, 1.36], 0.095]]) // sleeve
    b.chain(0.03, [[[s * 0.32, 0.53, 1.42], 0.065], [[s * 0.36, 0.49, 1.24], 0.068], [[s * 0.31, 0.36, 1.17], 0.058], [[s * 0.27, 0.27, 1.13], 0.052]])
  }
  b.egg(0.02, [0.25, 0.22, 1.1], [0.06, 0.09, 0.06], 0.4)
  for (let i = 0; i < 4; i++) b.limb(0.008, [0.285 - i * 0.004, 0.17 + i * 0.03, 1.13 - i * 0.012], [0.255, 0.15 + i * 0.035, 1.05 - i * 0.012], 0.02, 0.018)
  b.egg(0.05, [-0.24, 0.23, 1.08], [0.06, 0.09, 0.08], 0.4)
  b.egg(0.03, [0, 0.5, 1.95], [0.15, 0.185, 0.18]); b.egg(0.04, [0, 0.46, 1.83], [0.125, 0.125, 0.1])
  face(b, c, 0.335, 1.89, 0.25, -1, -1, 1.15); ears(b, 0.15, 0.51, 1.86, 0.045, -1)
  c.along(0.012, [[0.37, 2, 2.06, 0.07], [0.44, 1.98, 2.11, 0.13], [0.54, 1.86, 2.14, 0.165], [0.64, 1.81, 2.13, 0.165], [0.73, 1.85, 2.11, 0.13], [0.82, 1.93, 2.09, 0.08], [0.88, 2.01, 2.07, 0.03]], [det ? 0.009 : 0.006, det ? 13 : 6, 4])
  return b
}

/** A seam: the box again, a little smaller, joined to nothing (the lid and the tray are two boxes 1.5 cm apart). */
function trunkCase(b: Body, h: V3, yaw: number, shear: number, split: number, r: number) {
  const H = h[2] * 2, g = 0.012
  const part = (z0: number, z1: number, s: number) => b.box(0.001, [0, shear * ((z0 + z1) / 2 - h[2]), (z0 + z1) / 2], [h[0] - s, h[1] - s, (z1 - z0) / 2], r, { yaw, shear })
  part(0, split - g, 0); part(split + g, H, 0); part(split - r, split + r, 0.022)
}
/** In a turned, sheared case: u along its x side, v along its y side, z up. */
const inCase = (yaw: number, shear: number, h: number) => (u: number, v: number, z: number): V3 => [u * cos(yaw) + v * sin(yaw), v * cos(yaw) - u * sin(yaw) + shear * (z - h), z]
function vanity(): Body { // the small square case beside the girl
  const b = new Body(), yaw = 0.11, C = inCase(yaw, 0, 0)
  b.box(0.001, [0, 0, 0.18], [0.24, 0.31, 0.2], 0.1, { yaw, bulge: 0.03 }); b.box(0.001, [0, 0, 0.45], [0.255, 0.325, 0.07], 0.05, { yaw }); b.box(0.001, [0, 0, 0.38], [0.235, 0.305, 0.05], 0.05, { yaw })
  b.limb(0.02, C(0, -0.17, 0.57), C(0, 0.15, 0.57), 0.052, 0.052)
  for (const v of [-0.24, 0.24]) b.chain(0.02, [[C(0, v, 0.51), 0.035], [C(0, v * 0.8, 0.555), 0.028]])
  for (const v of [-0.17, 0.17]) b.box(0.008, C(-0.265, v, 0.375), [0.02, 0.035, 0.035], 0.012, { yaw })
  return b
}
function bigCase(): Body { // lying flat by the boy, its handle to the south-west
  const b = new Body(), yaw = 0.18, h: V3 = [0.65, 0.6, 0.22], C = inCase(yaw, 0.2, h[2])
  trunkCase(b, h, yaw, 0.2, 0.2, 0.06)
  b.chain(0.02, [[C(-0.27, -0.62, 0.3), 0.045], [C(-0.24, -0.7, 0.22), 0.045], [C(-0.18, -0.72, 0.18), 0.05], [C(0.18, -0.72, 0.18), 0.05], [C(0.24, -0.7, 0.22), 0.045], [C(0.27, -0.62, 0.3), 0.045]])
  for (const u of [-0.42, 0.42]) b.egg(0.01, C(u, -0.61, 0.21), [0.035, 0.03, 0.05])
  return b
}
function smallCase(): Body { // lying flat by the lamps, four studs on its north-west side
  const b = new Body(), yaw = 0.15, h: V3 = [0.28, 0.5, 0.21], C = inCase(yaw, 0.2, h[2])
  trunkCase(b, h, yaw, 0.2, 0.25, 0.06)
  for (const v of [-0.38, 0.38]) for (const z of [0.09, 0.34]) b.egg(0.01, C(-0.28, v, z), [0.025, 0.028, 0.028])
  b.chain(0.02, [[C(0.28, -0.2, 0.22), 0.03], [C(0.33, -0.17, 0.17), 0.03], [C(0.33, 0.17, 0.17), 0.03], [C(0.28, 0.2, 0.22), 0.03]])
  return b
}

// ---------------------------------------------------------------- the leaning lamps
const LEAN = 0.232 // 13.3 degrees
/** A tube through points with a radius each, round, shaded smooth, closed at both ends. */
function tube(part: Part, pts: [V3, number][], n: number) {
  const ring: V3[][] = [], nor: V3[][] = [], unit = (v: V3): V3 => { const l = hypot(...v) || 1; return [v[0] / l, v[1] / l, v[2] / l] }
  const X = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
  pts.forEach(([p, r], i) => {
    // the direction between the nearest points that lie apart
    let a = i, c = i; while (a > 0 && hypot(...pts[a][0].map((v, k) => v - p[k])) < 1e-6) a--; while (c < pts.length - 1 && hypot(...pts[c][0].map((v, k) => v - p[k])) < 1e-6) c++
    const d = unit(pts[c][0].map((v, k) => v - pts[a][0][k]) as V3), u = unit(X(d, [1, 0, 0])), v = X(d, u)
    const q = pts[max(0, i - 1)], w = pts[min(pts.length - 1, i + 1)], run = hypot(...w[0].map((e, k) => e - q[0][k])), s = (q[1] - w[1]) / (run || 1)
    ring.push([]); nor.push([])
    for (let j = 0; j < n; j++) { const t = (j / n) * 2 * PI, o = u.map((e, k) => e * cos(t) + v[k] * sin(t)) as V3; ring[i].push(p.map((e, k) => e + o[k] * r) as V3); nor[i].push(unit(o.map((e, k) => e + d[k] * max(-3, min(3, s))) as V3)) }
  })
  for (let i = 1; i < pts.length; i++) for (let j = 0; j < n; j++) {
    const k = (j + 1) % n, a = ring[i - 1][j], b = ring[i - 1][k], c = ring[i][k], d = ring[i][j], N = [nor[i - 1][j], nor[i - 1][k], nor[i][k], nor[i][j]]
    if (pts[i - 1][1] > 1e-4) part.tri(a, b, c, undefined, undefined, undefined, [N[0], N[1], N[2]])
    if (pts[i][1] > 1e-4) part.tri(a, c, d, undefined, undefined, undefined, [N[0], N[2], N[3]])
  }
  for (const [i, o] of [[0, -1], [pts.length - 1, 1]]) if (pts[i][1] > 1e-4) {
    const c = pts[i][0], e = pts[o < 0 ? 1 : i - 1][0], d = unit(c.map((v, k) => v - e[k]) as V3)
    for (let j = 0; j < n; j++) part.tri(c, ring[i][j], ring[i][(j + 1) % n], undefined, undefined, undefined, [d, d, d])
  }
}
/** Pole with its thicker foot, ball on top, a cross arm square to it in the plane of the lean, a shade and a globe hanging plumb at each end. */
function lamp(green: Part, globe: Part, x: number, y: number, z: number, det: boolean) {
  const n = det ? 12 : 5, s = sin(LEAN), c = cos(LEAN), A = (a: number, h: number): V3 => [x, y + h * s + a * c, z + h * c - a * s]
  const foot0 = -z / c
  const few = (p: [V3, number][], keep: number[]) => (det ? p : keep.map((i) => p[i]))
  tube(green, few([[A(0, foot0), 0.09], [A(0, 1.22), 0.09], [A(0, 1.3), 0.105], [A(0, 1.34), 0.066], [A(0, 3.82), 0.055], [A(0, 3.86), 0.075], [A(0, 3.89), 0.075], [A(0, 3.92), 0.04], [A(0, 3.95), 0.072], [A(0, 4.01), 0.085], [A(0, 4.07), 0.06], [A(0, 4.095), 0]], [0, 2, 3, 7, 9, 11]), n)
  tube(green, [[A(-0.8, 3.62), 0.028], [A(0.8, 3.62), 0.028]], det ? 8 : 4)
  for (const e of [-1, 1]) {
    // the arched stay rises steeply from the pole and runs out level over the arm
    const m = det ? 8 : 3
    tube(green, Array.from({ length: m + 1 }, (_, i): [V3, number] => { const t = ((i / m) * PI) / 2; return [A(e * (0.05 + 0.72 * (1 - cos(t))), 3.2 + 0.6 * sin(t)), 0.018] }), det ? 6 : 3)
    const [hx, hy, hz] = A(e * 0.8, 3.62), H = (dz: number): V3 => [hx, hy, hz + dz]
    tube(green, few([[H(0.27), 0], [H(0.24), 0.035], [H(0.2), 0.03], [H(0.18), 0.075], [H(0.02), 0.085], [H(0), 0.11], [H(-0.07), 0.24], [H(-0.1), 0.24], [H(-0.085), 0.12]], [0, 4, 6, 7]), det ? n : 7)
    tube(globe, few([[H(-0.06), 0.11], [H(-0.13), 0.135], [H(-0.2), 0.115], [H(-0.25), 0.065], [H(-0.268), 0]], [0, 1, 3]), n)
  }
}

// ---------------------------------------------------------------- the group
const GREEN = finish('giant-green', 0x4cbf89), DEEP = finish('giant-green-deep', 0x2f9c69), GLOBE = finish('neon-globe', 0xf2efe6)
const place = (e: number, n: number, z: number): V3 => { const a = (BEARING * PI) / 180; return [e * cos(a) - n * sin(a), e * sin(a) + n * cos(a), z] }
/** Where each piece stands in the model's frame, and the height of its paving: the map's ground there, with the lowest at 0.3 m. */
const SITE: Record<string, V3> & { lamps: V3[] } = Object.assign({
  man: [-2.9, 1.28, 0.32], woman: [0.62, -2.09, 0.39], girl: [-3.6, -3.61, 0.4], boy: [0.87, 2.8, 0.32],
  vanity: place(-8.44, 1.82, 0.35), big: place(6.09, 0.39, 0.37), small: place(-2.69, -5.64, 0.52),
} as Record<string, V3>, { lamps: [place(-9.6, -2.18, 0.45), place(-3.74, -8.52, 0.65), place(-9.27, -13.96, 0.75), place(-15.58, -8.22, 0.55)] }) as any

export async function build(det: boolean) {
  const skin = new Part(), cloth = new Part(), globe = new Part(), only = process.env.FIG?.split(','), q = det ? 1 : 0
  const put = (n: string, b: Body, part: Part, lo: V3, hi: V3, step: [number, number], tris: [number, number]) => {
    if (!only || only.includes(n)) cast(part, b, lo, hi, step[q], tris[q], SITE[n])
  }
  const figure = (n: string, b: Body, lo: V3, hi: V3, step: [number, number], a: [number, number], c: [number, number]) => { put(n, b, skin, lo, hi, step, a); put(n, b.under!, cloth, lo, hi, step, c) }
  figure('man', man(det), [-1.3, -1.35, 0], [1.3, 2, 4.55], [0.032, 0.02], [1250, 6500], [560, 3500])
  figure('woman', woman(det), [-1.2, -0.75, 0], [1.2, 1.95, 4.45], [0.032, 0.02], [1350, 7000], [560, 3000])
  figure('girl', girl(det), [-0.75, -0.65, 0], [0.75, 1.1, 2.55], [0.02, 0.012], [680, 2700], [520, 2700])
  figure('boy', boy(det), [-0.65, -0.6, 0], [0.65, 1, 2.3], [0.02, 0.012], [680, 2700], [500, 2300])
  put('vanity', vanity(), cloth, [-0.6, -0.6, 0], [0.6, 0.6, 0.75], [0.02, 0.012], [230, 1000])
  put('big', bigCase(), cloth, [-1.1, -1.2, 0], [1.1, 1.1, 0.6], [0.025, 0.015], [250, 1200])
  put('small', smallCase(), cloth, [-0.7, -0.8, 0], [0.7, 0.8, 0.6], [0.02, 0.012], [220, 1000])
  if (!only) for (const [x, y, z] of SITE.lamps) lamp(cloth, globe, x, y, z, det)
  return [{ part: skin, material: GREEN }, { part: cloth, material: DEEP }, { part: globe, material: GLOBE }]
}

if (import.meta.main) for (const det of process.env.ONLY ? [process.env.ONLY === 'detail'] : [false, true]) {
  const used = (await build(det)).filter((x) => x.part.triangles) as { part: Part; material: MaterialSpec }[]
  const triangles = used.reduce((s, x) => s + x.part.triangles, 0), height = used.reduce((h, x) => x.part.pos.reduce((m, v, i) => (i % 3 === 1 ? max(m, v) : m), h), 0)
  const glb = writeGlb('Reisende Riesen im Wind', used, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING, height })
  if (triangles > (det ? 40_000 : 8_000) || glb.length > (det ? 1_500_000 : 250_000)) throw new Error(`budget exceeded: ${triangles} triangles / ${glb.length} bytes`)
  const out = process.env.OUT ?? new URL(`../models/sylt-reisende-riesen${det ? '.detail' : ''}.glb`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes, ${height.toFixed(2)} m high`)
}
