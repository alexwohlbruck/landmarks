/**
 * Motherland Monument (Batkivshchyna-Maty, "Mother Ukraine"), Kyiv: the 62 m
 * stainless steel woman with sword and shield on the hall and grass mound of
 * the National Museum of the History of Ukraine in the Second World War.
 * bun generators/kyiv-motherland-monument.ts writes
 * models/kyiv-motherland-monument.glb and .detail.glb (one frame, one shape;
 * the detail model has finer folds and face, window posts, doors, the railing,
 * the relief on the sword's guard and closer steps). ONLY=low or ONLY=detail
 * writes one of them. The detail model takes some minutes.
 *
 * PLACE. OSM node/2632264447 (anchor), wikidata Q142917. Plan from OSM
 * way/1421908687 and its building parts (ODbL,
 * https://www.openstreetmap.org/way/1421908687): terrace, slopes, entrance
 * block, west block, stairs, hall, cone, drum. The model is written with +y
 * the way she faces; the placement turns it by 54 degrees (photo fits gave 50
 * to 53, the entrance block in OSM 52 to 54).
 *
 * HEIGHTS are over the forecourt: terrace 7.5, mound 13 to 14.2, her feet 40,
 * sword point 102. LIFT: the forecourt lies LIFT = 4.1 m over y = 0, because
 * the map's terrain (Mapterhorn) falls by some 5 m from the front to the back
 * of the site and already carries part of the hill. GROUND lists that terrain
 * at the foot of the grass slopes: they end on it and drop straight to y = 0.
 *
 * PUBLISHED (https://en.wikipedia.org/wiki/Mother_Ukraine and
 * https://uk.wikipedia.org/wiki/Батьківщина-Мати_(Київ)): statue 62 m, 102 m
 * with the base; sword 16 m, its point shortened; shield 13 by 8 m; trident
 * 7.5 by 4.5 m, put up on 6 August 2023; opened 9 May 1981. OSM: part heights
 * 7.5 and 13 m.
 * MEASURED FROM PHOTOS (a joint camera fit of twelve licensed photos, mostly
 * within 0.3 m, the back within about 1 m): the arms, hands, head, sword,
 * shield, hems and drapery ends, the skirt's width and depth, the drum, cone,
 * hall and buttresses, the bracket behind the shield.
 * ESTIMATED: the depth and exact course of the folds, the creases on the
 * sides and back of the skirt, the face close up, the hall's windows, the
 * entrance porch, the slopes' outer foot, the size of the steps, the hedge's
 * width. The west block's roof was seen in no photo: a plain flat roof with a
 * low parapet is assumed.
 *
 * STATE. The state of peacetime since August 2023: trident on the shield, no
 * Soviet arms. Damage of the war is left out: glass at the statue's foot
 * blown out on 6 June 2025, the museum's hall damaged on 3 February 2026.
 * Also left out: the sheet joints of the steel, the thin aerials on the
 * shield, trees, the museum's lettering, the freestanding hero-city blocks in
 * front of the slope.
 *
 * PHOTOS that shaped it:
 *   Mother Ukraine 2023.jpg - Гусєв Олександр, CC BY-SA 4.0 (front left)
 *   «Батьківщина-Мати на фоні похмурого неба».jpg - Арманов, CC BY-SA 4.0, 2024 (front)
 *   Motherland Monument proposal (Kyiv).png - DIAM, CC BY-SA 4.0 (outline of the trident)
 *   Monument to the Motherland and Kyiv Pechersk Lavra.jpg - Visem, CC BY-SA 4.0, 2019 (the only back view)
 *   Батьківщина-Мати 1.jpg - ViktoriaLi, CC BY-SA 4.0, 2023 (all on Wikimedia Commons or Wikipedia)
 *   Flickr 26732223@N05/47938641981 and 47938640941 - 1ivia, CC0 (left side)
 *   Flickr 8601894264, 8600793975, 8600682945 - Jorge Lascar, CC BY 2.0 (base, right side)
 *   Flickr 4076485259, 4076488873, 4077241824, 4077242962 - thisisbossi, CC BY-SA 2.0
 *   Flickr 4986025463 - gpjt, CC BY-SA 2.0; 5970562875 - Anosmia, CC BY 2.0
 *   Flickr 16270093256 - dungodung, CC BY-SA 2.0 (night: lit white from below)
 *
 * MAKERS. Yevgeny Vuchetich (first design), Vasyl Borodai, Fridrikh Sohoyan,
 * Vasyl Vinaikin (sculptors), Viktor Yelizarov, Heorhii Kyslyi and Mykola
 * Feshchenko (architects), Oleksii Perhamenshchyk (trident), as named on
 * uk.wikipedia; no page was found for Feshchenko, so the credits omit him.
 *
 * The figure and the head are signed distance fields, meshed with surface
 * nets, thinned by quadric error and shaded with the field's own normals.
 */
import { writeFileSync } from 'node:fs'
import { closeUp, roomFor } from './close-backs'
import { Pen, strokes, type Pt } from './lettering'
import { cross, lerp, Part, sub, writeGlb, type V3 } from './mesh'
import { finish, PALETTE } from './palette'

const TAU = Math.PI * 2
const smoothstep = (a: number, b: number, v: number) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t) }
const LIFT = 4.1, FEET = 40 + LIFT

type Field = (x: number, y: number, z: number) => number
type Prim = { f: Field; c: V3; R: number; k: number }
type Node4 = [number, number, number, number] // x, y, z, radius

/** Smooth union of primitives; each blends over its own distance k. Far primitives are skipped by bounding sphere. */
const union = (prims: Prim[]): Field => (x: number, y: number, z: number) => {
  let d = 1e3
  for (const p of prims) {
    const X = x - p.c[0], Y = y - p.c[1], Z = z - p.c[2], s = Math.sqrt(X * X + Y * Y + Z * Z) - p.R
    if (s > d + p.k) continue
    if (s > 3) { d = Math.min(d, s); continue } // far off: the sphere is near enough
    const e = p.f(x, y, z)
    if (p.k > 0) { const h = Math.max(p.k - Math.abs(d - e), 0) / p.k; d = Math.min(d, e) - h * h * p.k * 0.25 } else d = Math.min(d, e)
  }
  return d
}
const bound = (pts: Node4[]): { c: V3; R: number } => {
  const c = [0, 1, 2].map((k: number) => (Math.min(...pts.map((p: Node4) => p[k])) + Math.max(...pts.map((p: Node4) => p[k]))) / 2) as V3
  return { c, R: Math.max(...pts.map((p: Node4) => Math.hypot(p[0] - c[0], p[1] - c[1], p[2] - c[2]) + p[3])) }
}
/** Catmull-Rom through the nodes, radii included. */
function curve(pts: Node4[], n: number): Node4[] {
  const at = (i: number) => pts[Math.max(0, Math.min(pts.length - 1, i))], out: Node4[] = []
  for (let i = 0; i < pts.length - 1; i++) for (let s = 0; s < n; s++) {
    const t = s / n, a = at(i - 1), b = at(i), c = at(i + 1), d = at(i + 2)
    out.push([0, 1, 2, 3].map((k: number) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t)) as Node4)
  }
  out.push(pts[pts.length - 1]); return out
}
/** A limb: a swept round section along a curve; `w` scales its width (x), `k` is how far it blends into what came before. */
function limb(pts: Node4[], k = 0.05, w = 1, n = 4): Prim {
  const q = curve(pts, n), b = bound(q), m = Math.min(1, w)
  return { ...b, R: b.R * Math.max(1, w) + 0.02, k, f: (x: number, y: number, z: number) => {
    let d = 1e3
    for (let i = 0; i < q.length - 1; i++) {
      const a = q[i], e = q[i + 1], bx = e[0] - a[0], by = e[1] - a[1], bz = e[2] - a[2]
      const px = x - a[0], py = y - a[1], pz = z - a[2], l = bx * bx + by * by + bz * bz || 1e-9
      const t = Math.max(0, Math.min(1, (px * bx + py * by + pz * bz) / l))
      const ux = (px - bx * t) / w, uy = py - by * t, uz = pz - bz * t, v = Math.sqrt(ux * ux + uy * uy + uz * uz) - (a[3] + (e[3] - a[3]) * t)
      if (v < d) d = v
    }
    return d * m
  } }
}
/** An ellipsoid, tipped by `pitch` about the x axis. */
function ell(c: V3, r: V3, k = 0.05, pitch = 0): Prim {
  const cp = Math.cos(pitch), sp = Math.sin(pitch)
  return { c, R: Math.max(...r), k, f: (x: number, y: number, z: number) => {
    const dx = x - c[0], y0 = y - c[1], z0 = z - c[2], dy = y0 * cp + z0 * sp, dz = z0 * cp - y0 * sp
    const A = dx / r[0], B = dy / r[1], C = dz / r[2], a = Math.sqrt(A * A + B * B + C * C), b = Math.sqrt((A / r[0]) ** 2 + (B / r[1]) ** 2 + (C / r[2]) ** 2)
    return b < 1e-9 ? -Math.min(...r) : (a * (a - 1)) / b
  } }
}
type Mesh = { p: V3[]; t: [number, number, number][] }
/** Naive surface nets over a box. */
function net(f: Field, lo: V3, hi: V3, h: number): Mesh {
  const n = [0, 1, 2].map((k: number) => Math.ceil((hi[k] - lo[k]) / h) + 1), [nx, ny, nz] = n
  const v = new Float32Array(nx * ny * nz), id = (i: number, j: number, k: number) => i + nx * (j + ny * k)
  // Coarse pass first: a cell far from the surface needs no fine samples.
  const S = 4
  for (let k = 0; k < nz; k += S) for (let j = 0; j < ny; j += S) for (let i = 0; i < nx; i += S) {
    const c = f(lo[0] + (i + 1.5) * h, lo[1] + (j + 1.5) * h, lo[2] + (k + 1.5) * h), far = Math.abs(c) > 6 * h
    for (let a = k; a < Math.min(nz, k + S); a++) for (let b = j; b < Math.min(ny, j + S); b++) for (let e = i; e < Math.min(nx, i + S); e++)
      v[id(e, b, a)] = far ? c : f(lo[0] + e * h, lo[1] + b * h, lo[2] + a * h)
  }
  const vert = new Int32Array(v.length).fill(-1), p: V3[] = [], t: Mesh['t'] = []
  const E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]]
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const c = [0, 1, 2, 3, 4, 5, 6, 7].map((q: number) => v[id(i + (q & 1), j + ((q >> 1) & 1), k + (q >> 2))])
    const neg = c.filter((q: number) => q < 0).length
    if (!neg || neg === 8) continue
    let sx = 0, sy = 0, sz = 0, m = 0
    for (const [a, b] of E) if (c[a] < 0 !== c[b] < 0) {
      const s = c[a] / (c[a] - c[b])
      sx += (a & 1) + ((b & 1) - (a & 1)) * s; sy += ((a >> 1) & 1) + (((b >> 1) & 1) - ((a >> 1) & 1)) * s; sz += (a >> 2) + ((b >> 2) - (a >> 2)) * s; m++
    }
    vert[id(i, j, k)] = p.length; p.push([lo[0] + (i + sx / m) * h, lo[1] + (j + sy / m) * h, lo[2] + (k + sz / m) * h])
  }
  const quad = (a: number, b: number, c: number, d: number, flip: boolean) => { if (flip) t.push([a, c, b], [a, d, c]); else t.push([a, b, c], [a, c, d]) }
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const s = v[id(i, j, k)] < 0
    if (s !== v[id(i + 1, j, k)] < 0) quad(vert[id(i, j - 1, k - 1)], vert[id(i, j, k - 1)], vert[id(i, j, k)], vert[id(i, j - 1, k)], !s)
    if (s !== v[id(i, j + 1, k)] < 0) quad(vert[id(i - 1, j, k - 1)], vert[id(i - 1, j, k)], vert[id(i, j, k)], vert[id(i, j, k - 1)], !s)
    if (s !== v[id(i, j, k + 1)] < 0) quad(vert[id(i - 1, j - 1, k)], vert[id(i, j - 1, k)], vert[id(i, j, k)], vert[id(i - 1, j, k)], !s)
  }
  return { p, t }
}

/** Edge collapse by quadric error (Garland-Heckbert) down to `target` triangles; `weight` keeps faces and hands finer. */
function simplify(m: Mesh, target: number, weight: (p: V3) => number): Mesh {
  const p = m.p.map((q: V3): V3 => [...q]), t = m.t.map((q: [number, number, number]) => [...q] as [number, number, number]), n = p.length
  const Q = new Float64Array(n * 10), at: Set<number>[] = Array.from({ length: n }, () => new Set<number>()), ver = new Int32Array(n), dead = new Uint8Array(t.length)
  const plane = (a: V3, b: V3, c: V3) => {
    const x = (b[1] - a[1]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[1] - a[1]), y = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]), z = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
    const l = Math.hypot(x, y, z) || 1e-12; return [x / l, y / l, z / l, l / 2]
  }
  t.forEach((f: [number, number, number], i: number) => {
    const [a, b, c, A] = plane(p[f[0]], p[f[1]], p[f[2]]), d = -(a * p[f[0]][0] + b * p[f[0]][1] + c * p[f[0]][2]), w = A * weight(p[f[0]])
    const q = [a * a, a * b, a * c, a * d, b * b, b * c, b * d, c * c, c * d, d * d]
    for (const v of f) { at[v].add(i); for (let k = 0; k < 10; k++) Q[v * 10 + k] += q[k] * w }
  })
  type E = [number, number, number, number, V3] // cost, a, b, versions, place
  const heap: E[] = []
  const push = (e: E) => { let i = heap.length; heap.push(e); while (i) { const u = (i - 1) >> 1; if (heap[u][0] <= e[0]) break; heap[i] = heap[u]; i = u } heap[i] = e }
  const pop = (): E => {
    const top = heap[0], e = heap.pop()!
    if (heap.length) { let i = 0; for (;;) { let c = 2 * i + 1; if (c >= heap.length) break; if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++; if (heap[c][0] >= e[0]) break; heap[i] = heap[c]; i = c } heap[i] = e }
    return top
  }
  const edge = (a: number, b: number) => {
    const q = Array.from({ length: 10 }, (_: unknown, k: number) => Q[a * 10 + k] + Q[b * 10 + k])
    const cost = (v: V3) => { const [x, y, z] = v; return q[0] * x * x + 2 * q[1] * x * y + 2 * q[2] * x * z + 2 * q[3] * x + q[4] * y * y + 2 * q[5] * y * z + 2 * q[6] * y + q[7] * z * z + 2 * q[8] * z + q[9] }
    const mid: V3 = [0, 1, 2].map((k: number) => (p[a][k] + p[b][k]) / 2) as V3, L = Math.hypot(...[0, 1, 2].map((k: number) => p[a][k] - p[b][k]))
    const [A, B, C, , D, F, , G] = q, det = A * (D * G - F * F) - B * (B * G - F * C) + C * (B * F - D * C), cand: V3[] = [mid, p[a], p[b]]
    if (Math.abs(det) > 1e-14) {
      const r = [-q[3], -q[6], -q[8]]
      const v: V3 = [(r[0] * (D * G - F * F) - B * (r[1] * G - F * r[2]) + C * (r[1] * F - D * r[2])) / det, (A * (r[1] * G - F * r[2]) - r[0] * (B * G - F * C) + C * (B * r[2] - r[1] * C)) / det, (A * (D * r[2] - r[1] * F) - B * (B * r[2] - r[1] * C) + r[0] * (B * F - D * C)) / det]
      if (Math.hypot(v[0] - mid[0], v[1] - mid[1], v[2] - mid[2]) < L * 1.5) cand.unshift(v)
    }
    let best = cand[0], bc = Infinity
    for (const v of cand) { const c = cost(v); if (c < bc - 1e-15) { bc = c; best = v } }
    push([Math.max(0, bc) + L * L * 1e-7, a, b, ver[a] + ver[b], [...best] as V3])
  }
  const nb = (v: number) => { const s = new Set<number>(); for (const i of at[v]) for (const u of t[i]) if (u !== v) s.add(u); return s }
  for (let a = 0; a < n; a++) for (const b of nb(a)) if (b > a) edge(a, b)
  let left = t.length
  while (left > target && heap.length) {
    const [, a, b, vs, v] = pop()
    if (ver[a] < 0 || ver[b] < 0 || ver[a] + ver[b] !== vs) continue
    const na = nb(a), shared = [...nb(b)].filter((u: number) => na.has(u))
    if (shared.length !== 2) continue
    let ok = true
    for (const [u, w] of [[a, b], [b, a]]) for (const i of at[u]) {
      const f = t[i]; if (f.includes(w)) continue
      const o = plane(p[f[0]], p[f[1]], p[f[2]]), g = f.map((k: number) => (k === u ? v : p[k])), q = plane(g[0], g[1], g[2])
      const l = Math.max(...[0, 1, 2].map((k: number) => Math.hypot(...[0, 1, 2].map((j: number) => g[k][j] - g[(k + 1) % 3][j]))))
      if (o[0] * q[0] + o[1] * q[1] + o[2] * q[2] < 0.3 || q[3] < l * l * 0.02) { ok = false; break }
    }
    if (!ok) continue
    p[a] = v; for (let k = 0; k < 10; k++) Q[a * 10 + k] += Q[b * 10 + k]
    for (const i of [...at[b]]) {
      if (t[i].includes(a)) { dead[i] = 1; left--; for (const u of t[i]) at[u].delete(i) } else { t[i] = t[i].map((u: number) => (u === b ? a : u)) as [number, number, number]; at[a].add(i) }
    }
    at[b].clear(); ver[b] = -1e9; ver[a]++
    for (const u of nb(a)) { ver[u]++ }
    const seen = new Set<string>()
    for (const u of [a, ...nb(a)]) for (const w of nb(u)) { const key = u < w ? `${u}-${w}` : `${w}-${u}`; if (!seen.has(key)) { seen.add(key); edge(Math.min(u, w), Math.max(u, w)) } }
  }
  return { p, t: t.filter((_: [number, number, number], i: number) => !dead[i]) }
}

// ===== The figure ===========================================================
// Frame: +y the way she faces, +x her right (the sword), z over the statue's own foot.

/** A hanging cloth: a thick pleated sheet along a line in plan, [x, y, foot, top, half thickness] at each point; its foot is cut clean.
 *  `lean` is how far it shifts per metre of height, so its head lies in the shoulder it hangs from. */
type Hang = [number, number, number, number, number]
function hang(rows: Hang[], k = 0.3, lean: [number, number] = [0, 0], fine = 3): Prim {
  const p: Hang[] = []
  for (let i = 0; i < rows.length - 1; i++) for (let s = 0; s < fine; s++) {
    // a rounded crest at every point of the line
    const t = s / fine, a = rows[Math.max(0, i - 1)], b = rows[i], c = rows[i + 1], d = rows[Math.min(rows.length - 1, i + 2)]
    p.push([0, 1, 2, 3, 4].map((q) => (q > 1 ? lerp(b[q], c[q], t) : 0.5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t * t + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t * t * t))) as Hang)
  }
  p.push(rows[rows.length - 1])
  const Z = Math.min(...p.map((q) => q[2])), z1 = Math.max(...p.map((q) => q[3])), H = z1 - Z, w = Math.max(...p.map((q) => q[4]))
  const span = (q: number) => { const v = p.map((r) => r[q]), s = lean[q] * H; return [Math.min(...v, ...v.map((u) => u + s)) - w, Math.max(...v, ...v.map((u) => u + s)) + w] }
  const [x0, x1] = span(0), [y0, y1] = span(1), c: V3 = [(x0 + x1) / 2, (y0 + y1) / 2, (Z + z1) / 2]
  return { c, R: Math.hypot(x1 - x0, y1 - y0, H + w) / 2, k, f: (X: number, Y: number, z: number) => {
    const x = X - lean[0] * (z - Z), y = Y - lean[1] * (z - Z)
    let d = 1e3
    for (let i = 0; i < p.length - 1; i++) {
      const a = p[i], b = p[i + 1], bx = b[0] - a[0], by = b[1] - a[1], l = bx * bx + by * by || 1e-9
      const t = Math.max(0, Math.min(1, ((x - a[0]) * bx + (y - a[1]) * by) / l)), m = (q: number) => a[q] + (b[q] - a[q]) * t
      const u = x - a[0] - bx * t, v = y - a[1] - by * t, h = Math.max(0, z - m(3))
      d = Math.min(d, Math.max(Math.sqrt(u * u + v * v + h * h) - m(4), m(2) - z))
    }
    return d * 0.9
  } }
}
/** Remembers the last answer: the mesher asks for one height many times over. */
const memo = <T>(g: (z: number) => T) => { let at = NaN, v: T; return (z: number): T => { if (z !== at) { v = g(z); at = z } return v } }
/** Rows of [x, ...values], read at x with a smooth curve through them. */
function table(rows: number[][], x: number): number[] {
  const n = rows.length
  if (x <= rows[0][0]) return rows[0].slice(1)
  if (x >= rows[n - 1][0]) return rows[n - 1].slice(1)
  let i = 0
  while (x > rows[i + 1][0]) i++
  const a = rows[Math.max(0, i - 1)], b = rows[i], c = rows[i + 1], d = rows[Math.min(n - 1, i + 2)], t = (x - b[0]) / (c[0] - b[0])
  return b.slice(1).map((v, q) => {
    const m0 = ((c[q + 1] - a[q + 1]) / (c[0] - a[0])) * (c[0] - b[0]), m1 = ((d[q + 1] - v) / (d[0] - b[0])) * (c[0] - b[0]), w = c[q + 1]
    return (2 * t ** 3 - 3 * t * t + 1) * v + (t ** 3 - 2 * t * t + t) * m0 + (3 * t * t - 2 * t ** 3) * w + (t ** 3 - t * t) * m1
  })
}
const DEG = Math.PI / 180
const turn = (a: number) => a - TAU * Math.round(a / TAU)

// The skirt's creases, clockwise from the front in degrees: at the foot, at the waist, depth, width.
const CREASES: [number, number, number, number][] = [
  [-23, -17, 1.1, 0.6], [-47, -36, 0.95, 0.5], [11, 13, 0.5, 0.4], [44, 31, 0.85, 0.5], [28, 22, 0.28, 0.35], [-64, -60, 0.45, 0.45], [-6, -4, 0.22, 0.35],
  [63, 52, 0.5, 0.45], [82, 78, 0.45, 0.5], [104, 104, 0.5, 0.5], [128, 126, 0.55, 0.5], [148, 150, 0.45, 0.45], [167, 166, 0.35, 0.4],
  [-171, -178, 0.85, 0.55], [-152, -156, 0.4, 0.45], [-132, -134, 0.5, 0.5], [-108, -110, 0.5, 0.5], [-86, -84, 0.45, 0.5],
]
/** Neck, face and hair, meshed on their own at a finer step: the neck stands in the gathered collar. */
export function head(): Field {
  const flesh: Prim[] = [
    limb([[0, 0.42, 33.6, 1.5], [0, 0.5, 35, 1.42], [0, 0.7, 37.4, 1.3]], 0.12),
    ell([0, 0.85, 39.0], [1.6, 1.95, 1.75], 0.2), // the skull
    ell([0, 1.35, 38.0], [1.45, 1.5, 1.45], 0.35), // cheeks
    limb([[-1.2, 0.9, 37.2, 0.5], [-0.88, 1.75, 36.78, 0.5], [-0.4, 2.36, 36.52, 0.5], [0.4, 2.36, 36.52, 0.5], [0.88, 1.75, 36.78, 0.5], [1.2, 0.9, 37.2, 0.5]], 0.35), // a square jaw
    ell([0, 2.55, 36.38], [0.5, 0.42, 0.36], 0.2), // chin
    limb([[0, 2.6, 38.85, 0.2], [0, 2.84, 38.35, 0.22], [0, 3.06, 37.94, 0.24]], 0.16, 1, 3), ell([0, 2.86, 37.78], [0.45, 0.32, 0.2], 0.1), // nose
    limb([[-1.42, 1.75, 38.6, 0.13], [-0.85, 2.5, 38.98, 0.2], [-0.2, 2.72, 38.8, 0.17]], 0.1, 1, 3), limb([[1.42, 1.75, 38.6, 0.13], [0.85, 2.5, 38.98, 0.2], [0.2, 2.72, 38.8, 0.17]], 0.1, 1, 3), // brows
    limb([[-0.56, 2.52, 36.94, 0.09], [0, 2.84, 37.07, 0.18], [0.56, 2.52, 36.94, 0.09]], 0.06, 1, 3), limb([[-0.5, 2.6, 36.8, 0.1], [0, 2.9, 36.72, 0.19], [0.5, 2.6, 36.8, 0.1]], 0.06, 1, 3), // lips
    limb([[-1.62, 0.6, 37.45, 0.16], [-1.88, 0.5, 38.05, 0.2], [-1.7, 0.9, 38.2, 0.15]], 0.06, 1, 3), limb([[1.62, 0.6, 37.45, 0.16], [1.88, 0.5, 38.05, 0.2], [1.7, 0.9, 38.2, 0.15]], 0.06, 1, 3), // ears
  ]
  const face = union(flesh)
  const cut = union([ell([-0.76, 2.55, 38.42], [0.58, 0.55, 0.3], 0), ell([0.76, 2.55, 38.42], [0.58, 0.55, 0.3], 0), limb([[-0.5, 2.75, 36.86, 0.04], [0, 3.05, 36.9, 0.06], [0.5, 2.75, 36.86, 0.04]], 0, 1, 3)])
  const eyes = union([ell([-0.76, 1.92, 38.42], [0.42, 0.42, 0.3], 0), ell([0.76, 1.92, 38.42], [0.42, 0.42, 0.3], 0)])
  // thick locks combed back from the brow into a double knot, with sharp partings between them
  const hair: Prim[] = [ell([0, 0.1, 39.15], [1.85, 1.75, 1.7], 0)]
  hair.push(
    limb([[0.75, 1.95, 40.2, 0.36], [0.35, 1.9, 40.5, 0.48], [0.15, 0.7, 40.7, 0.52], [0.1, -0.8, 40.1, 0.5], [0, -1.5, 39.4, 0.4]], 0, 1.5), // the high lock over the brow
    limb([[-0.55, 2.05, 40.15, 0.34], [-0.95, 1.6, 40.35, 0.46], [-1.05, 0.4, 40.4, 0.5], [-0.75, -0.9, 39.9, 0.48], [-0.2, -1.5, 39.3, 0.4]], 0),
    limb([[1.25, 1.85, 39.75, 0.3], [1.45, 1.2, 40.0, 0.44], [1.4, 0.1, 40.0, 0.5], [0.95, -1.0, 39.6, 0.46], [0.2, -1.5, 39.2, 0.4]], 0))
  for (const s of [-1, 1]) hair.push(
    limb([[s * 1.38, 1.62, 39.45, 0.26], [s * 1.78, 0.95, 39.55, 0.44], [s * 1.82, -0.1, 39.35, 0.48], [s * 1.25, -1.15, 39.0, 0.45], [s * 0.3, -1.55, 38.8, 0.4]], 0),
    limb([[s * 1.5, 1.42, 38.85, 0.2], [s * 1.88, 0.7, 38.85, 0.4], [s * 1.88, -0.25, 38.6, 0.46], [s * 1.25, -1.15, 38.35, 0.45], [s * 0.3, -1.5, 38.35, 0.4]], 0),
    limb([[s * 1.62, 0.95, 38.35, 0.18], [s * 1.82, 0.1, 38.1, 0.34], [s * 1.5, -0.65, 37.75, 0.44], [s * 0.8, -1.05, 37.6, 0.42], [0, -1.15, 37.6, 0.4]], 0))
  hair.push(limb([[-0.35, -1.75, 39.65, 0.42], [0.35, -1.85, 39.55, 0.46]], 0), limb([[0.4, -1.9, 38.85, 0.42], [-0.3, -1.85, 38.75, 0.46]], 0), ell([0, -1.75, 38.05], [0.6, 0.45, 0.4], 0))
  const locks = union(hair)
  return (x: number, y: number, z: number) => {
    const a = face(x, y, z)
    let d = a
    if (a < 1) { const b = -cut(x, y, z), k = 0.05, h = Math.max(k - Math.abs(a - b), 0) / k; d = Math.min(Math.max(a, b) + h * h * k * 0.25, eyes(x, y, z)) }
    return Math.min(d, locks(x, y, z))
  }
}
export function figure(bold = 1) {
  // --- the skirt: a straight column, creased from the belt to the hem
  const SK = [[-1, 4.95, 4.1], [0, 5.0, 4.12], [6, 5.15, 4.2], [13, 5.35, 4.3], [19, 5.3, 4.32], [23, 4.75, 4.2], [25, 4.2, 3.9], [27, 3.9, 3.6], [29, 3.8, 3.4]]
  const skAt = memo((z) => table(SK, z))
  const skirt: Field = (x: number, y: number, z: number) => {
    if (z > 29) return Math.max(z - 28.5, 0.5)
    const [a, b] = skAt(z), X = x + 0.1, r = Math.sqrt(X * X + y * y)
    if (r > a + 2.5) return r - a - 0.6
    const t = Math.atan2(X, y)
    let R = 1 / ((Math.abs(Math.sin(t)) / a) ** 2.35 + (Math.abs(Math.cos(t)) / b) ** 2.35) ** (1 / 2.35)
    const w = Math.max(0, Math.min(1, z / 25))
    for (const [f, u, dep, wid] of CREASES) {
      const d = Math.abs(turn(t - (f + (u - f) * w) * DEG)) * R
      if (d < 2.4) R -= dep * bold * 1.15 * Math.exp(-(Math.sqrt(d * d + 0.006) - 0.077) / (wid * 0.85)) * (1 - 0.25 * w)
    }
    // the hem of the upper cloth across the back, falling to her left
    const back = -y / 4, e = z - (17.4 + 0.72 * (x + 3.2))
    if (back > 0.35) R += 0.32 * smoothstep(0.35, 0.6, back) * smoothstep(-0.12, 0.12, e) * smoothstep(12, 5, Math.abs(e))
    return Math.max((r - R) * 0.82, -0.6 - z)
  }
  // --- the blouse over it, gathered at the neck and cut square at the belt
  const BL = [[24, 4.15, 4.25, 3.6], [26, 4.2, 4.3, 3.7], [28.5, 4.2, 4.15, 3.6], [31, 4.6, 3.75, 3.3], [33, 4.4, 3.0, 2.9], [34.0, 3.1, 2.45, 2.1], [34.55, 1.95, 2.1, 1.5], [34.95, 1.72, 2.0, 1.3], [35.05, 1.6, 1.9, 1.2]]
  const RIBS = [-0.62, 0, 0.62]
  const blAt = memo((z) => table(BL, z))
  const blouse: Field = (x: number, y: number, z: number) => {
    if (z > 35.6) return z - 35.05
    const [a, bf, bb] = blAt(z), r = Math.sqrt(x * x + y * y)
    if (r > Math.max(a, bf, bb) + 2.5) return r - Math.max(a, bf, bb) - 0.6
    const t = Math.atan2(x, y), b = y > 0 ? bf : bb
    let R = 1 / ((Math.abs(Math.sin(t)) / a) ** 2.2 + (Math.abs(Math.cos(t)) / b) ** 2.2) ** (1 / 2.2), foot = 24.8
    if (y > 0) {
      const X = x + 0.12, m = Math.abs(X), g = smoothstep(35, 33, z)
      // the pleated panel between the breasts
      R += 0.42 * smoothstep(1.32, 1.12, m) * smoothstep(34.9, 32.5, z)
      for (const u of RIBS) R -= 0.22 * bold * Math.exp(-(((X - u * (0.72 + 0.28 * g)) / 0.21) ** 2)) * smoothstep(35.4, 33.8, z)
      // the gathers either side, under the breasts
      for (const u of [1.95, 2.75, 3.5]) R -= 0.34 * bold * Math.exp(-Math.abs(m - u - 0.06 * (30 - z)) / 0.2) * smoothstep(31, 29.4, z)
      for (const u of [1.7, 2.4, 3.1]) R -= 0.12 * Math.exp(-(((m - u * smoothstep(36, 32.5, z)) / 0.16) ** 2)) * smoothstep(32, 33, z)
      foot = m < 1.2 ? 25.85 : m < 1.95 ? 26.35 : m < 2.75 ? 25.2 + (m - 1.95) * 0.5 : 25.9 - (m - 2.75) * 0.3
    }
    return Math.max((r - R) * 0.82, (foot - z) * 0.9, z - 35.05)
  }
  const torso: Prim[] = [
    { c: [0, 0, 31], R: 8, k: 0, f: blouse },
    { c: [0, 0, 14], R: 17, k: 0.25, f: skirt },
    ell([2.05, 2.55, 31.0], [1.65, 1.6, 1.4], 0.45), ell([-2.2, 2.55, 31.0], [1.65, 1.6, 1.4], 0.45),
  ]
  // --- arms
  const arms: Prim[] = [
    limb([[5.6, -0.5, 34.6, 1.7], [7.6, -0.7, 36.8, 1.55], [9.2, -0.95, 38.7, 1.32], [10.35, -1.2, 41.0, 1.25], [11.45, -1.4, 43.4, 0.9], [12.05, -1.25, 44.8, 0.72]], 0.3),
    ell([12.35, -0.75, 45.6], [0.62, 0.95, 1.15], 0.35), // the back of the hand
    limb([[-4.6, -0.4, 34.3, 1.6], [-7.0, -0.7, 35.3, 1.5], [-8.7, -1.0, 36.6, 1.45], [-9.25, -1.25, 38.8, 1.36], [-9.5, -1.6, 41.0, 1.08], [-9.65, -1.85, 42.9, 0.78]], 0.3),
    ell([-9.65, -2.2, 43.95], [1.0, 0.8, 0.65], 0.4), ell([-9.65, -2.85, 44.7], [1.12, 0.42, 0.85], 0.35), // the palm behind the shield
    limb([[-8.75, -2.3, 44.0, 0.42], [-8.35, -1.9, 44.8, 0.36], [-8.3, -1.4, 45.5, 0.28]], 0.15, 1, 3), // its thumb
  ]
  // the fist: four fingers round the grip, the thumb beside them
  for (let i = 0; i < 4; i++) {
    const z = 46.75 - i * 0.55, q = 1 - 0.06 * i
    arms.push(limb([[12.35, -1.05, z - 0.05, 0.3], [13.1, -0.75, z, 0.31], [13.42 * q + 0.7 * (1 - q) + 12.7 * 0 * q, 0.1, z, 0.3], [12.95, 0.78, z + 0.02, 0.29], [12.25, 0.62, z + 0.03, 0.25]].map((v) => [Math.min(v[0], 13.4), v[1], v[2], v[3]] as Node4), 0.05, 1, 3))
  }
  arms.push(limb([[12.1, -0.9, 45.6, 0.36], [11.85, -0.1, 46.2, 0.33], [12.05, 0.55, 46.75, 0.27]], 0.12, 1, 3))
  // the fingers behind the shield, curled up over the bracket
  for (let i = 0; i < 4; i++) { const x = -10.55 + i * 0.58, h = 0.18 * Math.abs(i - 1.4); arms.push(limb([[x, -2.95, 45.0, 0.32], [x + 0.02, -2.85, 46.0 - h, 0.3], [x + 0.05, -2.5, 46.8 - h, 0.27], [x + 0.08, -2.05, 47.4 - h, 0.2]], 0.06, 1, 3)) }
  const limbs = union(arms)
  // --- the cloth over both arms
  const cloth: Prim[] = [
    // her right: over the shoulder and upper arm, the cuff open below the arm
    limb([[1.6, 0.1, 33.0, 1.6], [4.2, -0.2, 34.2, 1.85], [6.2, -0.55, 35.6, 1.95], [7.35, -0.75, 36.7, 1.8]], 0),
    limb([[4.6, -0.3, 31.4, 2.5], [6.0, -0.5, 33.2, 2.3]], 0.6),
    limb([[6.2, 1.3, 37.0, 0.3], [7.7, 1.0, 35.2, 0.4], [8.2, 0.1, 33.5, 0.42], [7.9, -1.1, 33.7, 0.4], [7.2, -2.4, 36.0, 0.3]], 0.18),
    limb([[5.0, 1.8, 35.6, 0.3], [6.7, 1.75, 33.9, 0.42], [7.7, 0.8, 31.4, 0.42], [7.5, -1.0, 31.2, 0.42], [6.7, -2.8, 34.0, 0.3]], 0.18),
    hang([[2.9, 2.6, 25.7, 33.0, 0.4], [3.7, 3.35, 25.0, 33.6, 0.42], [4.5, 2.75, 24.4, 34.0, 0.42], [5.3, 2.95, 25.2, 34.0, 0.4], [6.1, 1.95, 26.0, 33.6, 0.42], [6.75, 1.6, 26.7, 33.0, 0.4]], 0.35, [-0.03, -0.12]),
    hang([[3.0, -2.6, 24.6, 32.6, 0.6], [3.9, -3.5, 24.9, 33.0, 0.45], [4.8, -2.8, 25.1, 33.4, 0.45], [5.7, -3.45, 25.3, 32.8, 0.45], [6.7, -2.85, 25.4, 32.8, 0.45], [8.0, -3.2, 25.3, 32.8, 0.42]], 0.6, [-0.05, 0.14]),
    hang([[1.6, -3.7, 15.6, 26, 0.45], [2.6, -4.5, 15.2, 26, 0.45], [3.4, -3.85, 15.4, 26, 0.5], [4.4, -4.2, 15.2, 26, 0.42], [5.2, -3.4, 15.0, 28, 0.45], [6.1, -3.2, 15.0, 30, 0.42], [6.3, -2.4, 15.1, 30, 0.42]], 0.25, [-0.03, 0.05]),
    // her left: over the shoulder, then the strip in front, the swags under the arm and the cloak behind
    limb([[-1.8, 0.1, 33.1, 1.6], [-4.4, -0.2, 34.0, 1.85], [-6.4, -0.55, 34.7, 1.8], [-7.5, -0.8, 35.5, 1.75]], 0),
    limb([[-4.6, -0.4, 31.4, 2.4], [-6.0, -0.7, 32.8, 2.2]], 0.6),
    hang([[-3.35, 2.6, 23.9, 33.2, 0.4], [-4.0, 3.45, 23.2, 33.6, 0.42], [-4.75, 2.95, 23.0, 33.8, 0.42], [-5.5, 3.25, 23.0, 33.8, 0.42], [-6.0, 2.7, 23.3, 33.6, 0.4]], 0.4, [0.05, -0.16]),
    limb([[-4.4, 1.2, 34.0, 0.8], [-5.7, 1.95, 31.7, 0.85], [-6.8, 1.35, 30.4, 0.6], [-7.4, 0, 30.1, 0.5]], 0.3), // the sleeve's lower edge, rolled under
    limb([[-4.0, 0.9, 35.6, 0.3], [-4.6, 2.2, 33.0, 0.4], [-4.8, 2.9, 30.0, 0.3]], 0.12), limb([[-5.4, 0.8, 36.2, 0.3], [-5.9, 2.1, 33.8, 0.4], [-5.8, 2.8, 31.2, 0.3]], 0.12), // folds off the shoulder
    limb([[3.6, 1.1, 35.6, 0.3], [3.9, 2.4, 32.8, 0.38], [3.8, 3.0, 29.6, 0.3]], 0.12), limb([[5.3, 1.1, 36.2, 0.3], [5.4, 2.2, 33.4, 0.38], [5.0, 2.7, 30.0, 0.3]], 0.12),
    hang([[-5.5, 2.0, 22.0, 31, 0.42], [-5.85, 1.0, 21.9, 31, 0.4]], 0.12),
    hang([[-3.4, -2.8, 26.2, 33, 0.6], [-4.3, -3.6, 26.5, 33.4, 0.45], [-5.1, -3.0, 26.8, 33.6, 0.45], [-5.9, -3.6, 27.0, 33.6, 0.42], [-6.8, -2.8, 27.1, 32.8, 0.45]], 0.6, [0.03, 0.14]),
    hang([[-3.4, -3.8, 17.8, 27.5, 0.45], [-4.3, -4.1, 18.0, 27.5, 0.42], [-5.0, -3.4, 18.1, 27.5, 0.42], [-5.7, -3.5, 18.2, 30, 0.42], [-6.15, -2.6, 18.3, 30.5, 0.4]], 0.2, [0.03, 0.05]),
    hang([[-3.0, -3.9, 15.0, 24, 0.42], [-4.0, -3.75, 15.0, 24, 0.42], [-5.0, -2.6, 15.1, 24, 0.45]], 0.2, [0, 0.08]),
  ]
  // the swags from the front of the shoulder, under the arm, to the back of it
  for (const [low, out, r] of [[34.9, 8.5, 0.45], [33.3, 8.45, 0.5], [31.6, 8.1, 0.52], [30.2, 7.5, 0.5]]) cloth.push(
    limb([[-5.5, 2.0, 35.6, 0.28], [-(out * 0.86), 1.45, low * 0.5 + 35.4 * 0.5, r * 0.9], [-out, 0.0, low, r], [-out + 0.1, -1.2, low + 0.2, r], [-(out * 0.86), -2.4, low * 0.5 + 35.4 * 0.5, r * 0.9], [-5.9, -3.0, 35.0, 0.28]], 0.12))
  // swags across the back, between the two shoulders
  for (const [low, k] of [[31.3, 0.4], [29.4, 0.42], [27.6, 0.4]]) cloth.push(limb([[3.0, -2.5, low + 1.9, 0.3], [1.6, -3.1, low + 0.5, k], [0, -3.4, low, k], [-1.6, -3.1, low + 0.7, k], [-3.0, -2.5, low + 2.1, 0.3]], 0.2))
  const drape = union(cloth), chest = union(torso)
  const smin = (a: number, b: number, k: number) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * 0.25 }
  return (x: number, y: number, z: number) => {
    let d = chest(x, y, z)
    d = smin(d, drape(x, y, z), 0.3)
    d = Math.min(d, limbs(x, y, z))
    return d
  }
}

/** Mesh a field, thin it to `tris` and add it with normals from the field itself, so folds stay round and cut hems stay sharp. */
function sculpt(part: Part, f: Field, lo: V3, hi: V3, cell: number, tris: number, e: number, weight: (p: V3) => number, foot = -0.3) {
  const m = simplify(net(f, lo, hi, cell), tris, weight)
  const unit = (g: V3): V3 => { const l = Math.hypot(...g) || 1; return [g[0] / l, g[1] / l, g[2] / l] }
  const nrm = m.p.map((p: V3): V3 => unit([f(p[0] + e, p[1], p[2]) - f(p[0] - e, p[1], p[2]), f(p[0], p[1] + e, p[2]) - f(p[0], p[1] - e, p[2]), f(p[0], p[1], p[2] + e) - f(p[0], p[1], p[2] - e)]))
  const face = m.t.map(([a, b, c]): V3 => cross(sub(m.p[b], m.p[a]), sub(m.p[c], m.p[a]))), at: number[][] = m.p.map(() => [])
  m.t.forEach((t, i) => t.forEach((v) => at[v].push(i)))
  const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], put = (p: V3): V3 => [p[0], p[1], p[2] + FEET]
  m.t.forEach((t, i) => {
    const g = unit(face[i])
    if (t.every((v) => m.p[v][2] < foot)) return // stands in the drum, or in the collar
    const N = t.map((v): V3 => {
      if (dot(nrm[v], g) > 0.8) return nrm[v]
      // at a crease: the faces round this corner that lie close to this one
      const s: V3 = [0, 0, 0]
      for (const j of at[v]) if (dot(unit(face[j]), g) > 0.75) for (let k = 0; k < 3; k++) s[k] += face[j][k]
      return unit(s)
    })
    part.tri(put(m.p[t[0]]), put(m.p[t[1]]), put(m.p[t[2]]), undefined, undefined, undefined, N)
  })
}

// ===== Sword, shield and trident ============================================
type XY = [number, number]
const rect = (hx: number, hy: number, c = 0): XY[] => c ? [[hx - c, -hy], [hx, -hy + c], [hx, hy - c], [hx - c, hy], [-hx + c, hy], [-hx, hy - c], [-hx, -hy + c], [-hx + c, -hy]] : [[hx, -hy], [hx, hy], [-hx, hy], [-hx, -hy]]
const disc = (r: number, n: number): XY[] => Array.from({ length: n }, (_, i): XY => [r * Math.cos((TAU * i) / n), r * Math.sin((TAU * i) / n)])
/** A closed solid through level rings of one corner count about (x, y). */
function solid(p: Part, x: number, y: number, levels: [XY[], number][], smooth = false) {
  const R = levels.map(([r, z]) => r.map(([u, v]): V3 => [x + u, y + v, z])), n = R[0].length
  if (!smooth) p.loft(R)
  else for (let k = 0; k < R.length - 1; k++) for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, a = R[k][i], b = R[k][j], c = R[k + 1][j], d = R[k + 1][i]
    const N = (q: V3): V3 => { const l = Math.hypot(q[0] - x, q[1] - y) || 1, r0 = Math.hypot(a[0] - x, a[1] - y), r1 = Math.hypot(d[0] - x, d[1] - y), s = (r0 - r1) / (d[2] - a[2] || 1e-9), w = Math.hypot(1, s); return [(q[0] - x) / l / w, (q[1] - y) / l / w, s / w] }
    p.tri(a, b, c, undefined, undefined, undefined, [N(a), N(b), N(c)]); p.tri(a, c, d, undefined, undefined, undefined, [N(a), N(c), N(d)])
  }
  p.cap(R[R.length - 1], true); p.cap(R[0], false)
}
const SWORD: XY = [12.72, -0.25]
function sword(p: Part, detail: boolean) {
  const z = (v: number) => FEET + v, [x, y] = SWORD
  const B = (s: number): XY[] => [[0.88 * s, 0], [0.46 * s, 0.5 * s], [-0.46 * s, 0.5 * s], [-0.88 * s, 0], [-0.46 * s, -0.5 * s], [0.46 * s, -0.5 * s]] // ridged on both faces
  solid(p, x, y, [[B(1), z(48.3)], [B(0.95), z(61.25)], [B(0.07), z(62)]])
  const G = (s: number): XY[] => [[1.98 * s, 0], [1.45 * s, 0.86 * s], [-1.45 * s, 0.86 * s], [-1.98 * s, 0], [-1.45 * s, -0.86 * s], [1.45 * s, -0.86 * s]]
  solid(p, x, y, [[G(0.72), z(47.2)], [G(0.98), z(47.5)], [G(0.98), z(48.2)], [G(0.86), z(48.45)]])
  if (detail) for (const s of [-1, 1]) { // the relief on the guard, a running scroll drawn as a wave
    const pen = new Pen(); pen.moveTo([-1.2, 0])
    for (let i = 0; i < 6; i++) pen.quadTo([-1.0 + i * 0.4, i % 2 ? -0.32 : 0.32], [-0.8 + i * 0.4, 0], 3)
    strokes(p, pen.paths, { width: 0.1, depth: 0.09, place: (u, v, w) => [x - s * u, y + s * (0.84 + w), z(47.85 + v * 0.8)] })
  }
  const n = detail ? 14 : 8
  solid(p, x, y, [[disc(0.5, n), z(44.4)], [disc(0.44, n), z(45.6)], [disc(0.5, n), z(47.3)]], true)
  solid(p, x, y, [[disc(0.74, n), z(44.05)], [disc(0.74, n), z(44.45)]], true)
  solid(p, x, y, [[disc(0.4, n), z(43.75)], [disc(0.46, n), z(44.1)]], true)
}
const SHIELD = -9.5, HALF = 3.85
/** The shield's outline: the foot and the top of it at u from its middle. */
const EDGE = [[0, 37.45], [0.7, 37.85], [1.6, 38.55], [2.5, 39.65], [3.15, 40.95], [3.6, 42.4], [3.85, 44.2]]
const footOf = (u: number) => table(EDGE, Math.min(HALF, Math.abs(u)))[0], topOf = (u: number) => 48.85 - 0.95 * (u / HALF) ** 2
/** Its face: upright, bowed from side to side and curling back to the point. */
const faceY = (u: number, z: number) => 0.8 - 0.7 * (u / HALF) ** 2 - 0.7 * (Math.max(0, 43 - z) / 5.55) ** 2
function shield(p: Part, emblem: Part, detail: boolean) {
  const nu = detail ? 28 : 12, nz = detail ? 8 : 3, T = 0.7
  const at = (i: number, k: number, back: number): V3 => {
    const u = HALF * Math.sin((i / nu - 0.5) * Math.PI), z = lerp(footOf(u), topOf(u), k / nz)
    return [SHIELD - u, faceY(u, z) - back, FEET + z]
  }
  const nrm = (q: V3, s: number): V3 => { const u = SHIELD - q[0], g = (-1.4 * u) / HALF ** 2, h = (1.4 * Math.max(0, 43 - q[2] + FEET)) / 5.55 ** 2, l = Math.hypot(g, 1, h); return [(-g * s) / l, s / l, (-h * s) / l] }
  for (const [back, s] of [[0, 1], [T, -1]]) for (let i = 0; i < nu; i++) for (let k = 0; k < nz; k++) {
    const a = at(i, k, back), b = at(i + 1, k, back), c = at(i + 1, k + 1, back), d = at(i, k + 1, back)
    for (const t of s > 0 ? [[a, b, c], [a, c, d]] : [[a, c, b], [a, d, c]]) p.tri(t[0], t[1], t[2], undefined, undefined, undefined, t.map((q) => nrm(q, s)) as [V3, V3, V3])
  }
  const rim: [number, number][] = []
  for (let i = 0; i < nu; i++) rim.push([i, 0])
  for (let k = 0; k < nz; k++) rim.push([nu, k])
  for (let i = nu; i > 0; i--) rim.push([i, nz])
  for (let k = nz; k > 0; k--) rim.push([0, k])
  rim.forEach(([i, k], q) => { const [j, l] = rim[(q + 1) % rim.length]; p.quad(at(j, l, 0), at(i, k, 0), at(i, k, T), at(j, l, T)) })
  // The trident (2023), 4.5 by 7.4 m, traced from the approved drawing: u to the viewer's right, v up from its middle.
  const S = 0.0063, P = (px: number, py: number): Pt => [(px - 460) * S, (662 - py) * S], Zc = 43.25, h = detail ? 0.4 : 0.5
  const place = (u: number, v: number, w: number): V3 => [SHIELD - u, faceY(u, Zc + v) - 0.06 + w, FEET + Zc + v]
  const m = (f: (s: number) => void) => { f(1); f(-1) }, n = detail ? 6 : 2, W = detail ? 0.34 : 0.42
  const Q = (s: number, px: number, py: number): Pt => P(460 + s * (px - 460), py)
  const draw = (pen: Pen) => strokes(emblem, pen.paths, { width: W, depth: h, place, figure: true })
  m((s) => {
    draw(new Pen().moveTo(Q(s, 778, 190)).lineTo(Q(s, 778, 500)).lineTo(Q(s, 778, 1000)).lineTo(Q(s, 610, 1000)))
    draw(new Pen().moveTo(Q(s, 790, 205)).quadTo(Q(s, 635, 330), Q(s, 628, 672), n + 1).quadTo(Q(s, 696, 690), Q(s, 696, 768), n).quadTo(Q(s, 690, 852), Q(s, 575, 852), n)) // wing and hook
    if (detail) draw(new Pen().moveTo(Q(s, 712, 765)).lineTo(Q(s, 758, 765)))
    draw(new Pen().moveTo(Q(s, 478, 610)).quadTo(Q(s, 500, 730), Q(s, 575, 845), n).quadTo(Q(s, 640, 1040), Q(s, 474, 1200), n + 1)) // the legs of the middle prong and the lens
    if (detail) draw(new Pen().moveTo(Q(s, 560, 862)).quadTo(Q(s, 492, 862), Q(s, 468, 935), 5))
  })
  draw(new Pen().moveTo(P(460, 935)).lineTo(P(460, 1190)))
  if (detail) { draw(new Pen().moveTo(P(600, 1000)).lineTo(P(478, 1000))); draw(new Pen().moveTo(P(320, 1000)).lineTo(P(442, 1000))) }
  // the middle prong, a blade swelling towards its point
  const blade: [number, number][] = [[640, 30], [520, 26], [420, 30], [260, 40], [170, 40], [115, 22], [76, 3]]
  const row = (i: number, w: number) => { const [py, hw] = blade[i]; return [place(...P(460 - hw, py), w), place(...P(460 + hw, py), w)] }
  for (let i = 0; i < blade.length - 1; i++) {
    const [a, b] = row(i, h), [d, c] = row(i + 1, h), [a0, b0] = row(i, 0), [d0, c0] = row(i + 1, 0)
    emblem.quad(a, b, c, d); emblem.quad(b, b0, c0, c); emblem.quad(a0, a, d, d0)
  }
  // the bracket she holds, with its small platform
  const Y = (z: number) => faceY(1.6, z) - T + 0.15, q = (z: number): XY[] => [[1.0, -2.5], [1.0, Y(z)], [-1.6, Y(z)], [-1.6, -2.5]]
  solid(p, SHIELD + 0.5, 0, [[q(44.5), FEET + 44.5], [q(45.9), FEET + 45.9]])
}

// ===== The museum she stands on ==============================================
// Plan in the model's frame, from the OSM parts. Heights over the forecourt, which lies LIFT over the model's foot.
/** A radius by direction, in degrees clockwise from the front, straight between the listed ones. */
const around = (rows: XY[]) => (t: number): number => {
  if (t <= rows[0][0]) return rows[0][1]
  for (let i = 1; i < rows.length; i++) if (t <= rows[i][0]) return lerp(rows[i - 1][1], rows[i][1], (t - rows[i - 1][0]) / (rows[i][0] - rows[i - 1][0] || 1))
  return rows[rows.length - 1][1]
}
// the lower terrace's outer edge and the foot of the slope under it, right side first, round the back, to the west block and the front's left
const TERRACE: XY[] = [[21.7, 54.7], [26, 52.1], [34.4, 49.6], [42.5, 48.4], [53, 47.5], [63, 46.7], [73, 46.2], [100, 46.6], [127, 47.1], [153, 47.2], [180, 47], [192, 47], [200, 47.6]]
const FOOT: XY[] = [[21.7, 76], [27, 79.3], [30.4, 73.4], [33.2, 68.9], [38.4, 65.6], [43.8, 62.9], [53.7, 60.8], [61.8, 59.7], [73.3, 57.9], [86.7, 56.1], [99.5, 56.5], [126.6, 56.5], [140.4, 57.7], [153.5, 59.1], [167.7, 61.4], [181, 63.8], [189.5, 65.6], [200, 66.7]]
const WEST: XY[] = [[200, 64], [213, 64], [236, 64.3], [255, 63.9], [266, 62.4], [272, 65.9], [291, 65.7], [302.2, 63.8]] // 7.5 m walls
const LEFT: XY[] = [[302.2, 63.8], [308.2, 66.4], [312.4, 68.9], [329.2, 54], [332.4, 53.9], [336.1, 55.4]]
const LEFTFOOT: XY[] = [[302.2, 63.8], [308, 76], [314, 84], [325, 83], [336.1, 78]]
// the ground at those feet over y = 0, read from the map's terrain: the slopes end on it and drop straight from there
const GROUND: XY[] = [[21.7, 3.2], [27, 3.1], [33.2, 3.45], [43.8, 3.85], [53.7, 3.95], [73.3, 3.95], [86.7, 3.9], [99.5, 3.6], [126.6, 3.15], [140.4, 2.95], [153.5, 2.85], [167.7, 2.35], [181, 2], [189.5, 1.6], [200, 1.1]]
const LEFTGROUND: XY[] = [[302.2, 5.8], [308, 5.2], [314, 4.5], [325, 4.35], [336.1, 4.2]]
const T1 = 7.5, T2 = 13, T3 = 14.2 // the terrace, the upper edge of the grass, the foot of the hall
const pt = (t: number, r: number, z: number): V3 => [r * Math.sin(t * DEG), r * Math.cos(t * DEG), z]

type Mats = { grass: Part; path: Part; stone: Part; hall: Part; cone: Part; roof: Part; glass: Part; hedge: Part; door: Part; frame: Part }
/** A band of ground between two radii in one direction step, wound and shaded from its own slope. */
function band(p: Part, t0: number, t1: number, a0: number, a1: number, za: number, b0: number, b1: number, zb: number) {
  const q = [pt(t0, a0, za), pt(t0, b0, zb), pt(t1, b1, zb), pt(t1, a1, za)], N = (t: number, a: number, b: number): V3 => { const run = b - a, dz = za - zb, l = Math.hypot(run, dz) || 1; return [(dz / l) * Math.sin(t * DEG), (dz / l) * Math.cos(t * DEG), run / l] }
  const n0 = N(t0, a0, b0), n1 = N(t1, a1, b1)
  if (Math.hypot(...sub(q[1], q[2])) > 1e-6) p.tri(q[0], q[1], q[2], undefined, undefined, undefined, [n0, n0, n1])
  if (Math.hypot(...sub(q[0], q[3])) > 1e-6) p.tri(q[0], q[2], q[3], undefined, undefined, undefined, [n0, n1, n1])
}
function mound(m: Mats, detail: boolean) {
  const L = LIFT, step = detail ? 6 : 12
  const turnList = (from: number, to: number, rows: XY[][]) => { const s = new Set<number>([from, to]); for (let t = Math.ceil(from / step) * step; t < to; t += step) s.add(t); if (detail) for (const r of rows) for (const [t] of r) if (t > from && t < to) s.add(t); return [...s].sort((a, b) => a - b).filter((t, i, l) => !i || t - l[i - 1] > 0.05) }
  const upper = (t: number) => 32.95 - 1.3 * Math.cos(t * DEG)
  const lower = (t: number) => { const c = Math.cos(t * DEG); return c > 0.93 ? Math.max(42.3, Math.min(45.9 / c, 48)) : c > 0 ? 42.3 + 2.4 * smoothstep(0.5, 0.93, c) : 42.3 }
  const sides: [number, number, XY[], XY[] | null][] = [[21.7, 200, TERRACE, FOOT], [200, 302.2, WEST, null], [302.2, 336.1, LEFT, LEFTFOOT], [336.1, 381.7, [], null]]
  for (const [from, to, edge, foot] of sides) {
    const front = !edge.length, E = around(edge), F = foot ? around(foot) : E, ts = turnList(from, to, foot ? [edge, foot] : [edge])
    const out = (t: number) => (front ? 50.75 / Math.cos(t * DEG) : E(t))
    for (let i = 0; i < ts.length - 1; i++) {
      const a = ts[i], b = ts[i + 1], B = (p: Part, f: (t: number) => number, za: number, g: (t: number) => number, zb: number) => band(p, a, b, f(a), f(b), za + L, g(a), g(b), zb + L)
      B(m.path, () => 14.6, T3, () => 21.2, T3)
      B(m.grass, () => 21.2, T3, upper, T2)
      B(m.grass, upper, T2, lower, T1)
      const walk = (t: number) => (out(t) < lower(t) + 5 ? out(t) : lower(t) + 4.6)
      B(m.path, lower, T1, walk, T1)
      if (out(a) > walk(a) || out(b) > walk(b)) B(edge === LEFT ? m.grass : m.roof, walk, T1, out, T1)
      if (foot) {
        const G = around(edge === LEFT ? LEFTGROUND : GROUND), q = pt
        const N = (t: number): V3 => { const run = F(t) - out(t), dz = T1 + L - G(t), l = Math.hypot(run, dz) || 1; return [(dz / l) * Math.sin(t * DEG), (dz / l) * Math.cos(t * DEG), run / l] }
        const A = q(a, out(a), T1 + L), B1 = q(b, out(b), T1 + L), C = q(b, F(b), G(b)), D = q(a, F(a), G(a)), na = N(a), nb = N(b)
        m.grass.tri(A, D, C, undefined, undefined, undefined, [na, na, nb]); m.grass.tri(A, C, B1, undefined, undefined, undefined, [na, nb, nb])
        m.grass.quad(q(b, F(b), 0), q(a, F(a), 0), D, C)
      }
      else if (!front) {
        // the west block: a plain wall under a coping
        B(m.stone, E, T1 + 0.6, E, -L)
        B(m.stone, (t) => E(t) - 0.7, T1 + 0.6, E, T1 + 0.6)
        const q = [pt(b, E(b) - 0.7, T1 + L), pt(a, E(a) - 0.7, T1 + L), pt(a, E(a) - 0.7, T1 + 0.6 + L), pt(b, E(b) - 0.7, T1 + 0.6 + L)]
        m.stone.quad(q[1], q[0], q[3], q[2])
      }
    }
  }
  // where the west block's walls turn in to the terrace and to the slope
  const e0 = (r: number, z: number) => pt(200, r, z + L), e1 = (r: number, z: number) => pt(302.2, r, z + L)
  m.stone.quad(e0(47, T1 + 0.6), e0(64, T1 + 0.6), e0(64, -L), e0(47, -L)); m.stone.quad(e0(64, T1 + 0.6), e0(47, T1 + 0.6), e0(47, T1), e0(64, T1))
  m.stone.quad(e1(63.8, T1 + 0.6), e1(63.1, T1 + 0.6), e1(63.1, T1), e1(63.8, T1))
  // the corners of the slopes beside the front stairs
  for (const [s, x, t, r, f] of [[1, 20.3, 21.7, 54.7, 76], [-1, -22.4, 336.1, 55.4, 78]] as number[][]) {
    const top = pt(t, r, T1 + L), z = s > 0 ? GROUND[0][1] : LEFTGROUND[4][1], c = pt(t, f, z), a: V3 = [x, 70.8, z], n: V3 = [0, 0.35, 0.94], c0: V3 = [c[0], c[1], 0], a0: V3 = [x, 70.8, 0]
    if (s > 0) { m.grass.tri(top, c, a, undefined, undefined, undefined, [n, n, n]); m.grass.quad(c0, a0, a, c) }
    else { m.grass.tri(top, a, c, undefined, undefined, undefined, [n, n, n]); m.grass.quad(a0, c0, c, a) }
  }
  // the clipped hedge along the terrace, front left
  const H = detail ? 8 : 4
  for (let i = 0; i < H; i++) {
    const a = 306 + (i * 26) / H, b = 306 + ((i + 1) * 26) / H, r = (t: number, o: number) => lower(t) + 5.4 + o, z = T1 + L, h = 1.25
    const box = [pt(a, r(a, 0), z), pt(b, r(b, 0), z), pt(b, r(b, 1.5), z), pt(a, r(a, 1.5), z)], up = box.map(([x, y, w]): V3 => [x, y, w + h])
    m.hedge.quad(up[0], up[1], up[2], up[3]); m.hedge.quad(box[0], box[1], up[1], up[0]); m.hedge.quad(box[2], box[3], up[3], up[2])
    if (!i) m.hedge.quad(box[3], box[0], up[0], up[3])
    if (i === H - 1) m.hedge.quad(box[1], box[2], up[2], up[1])
  }
}
/** A straight flight: from the middle of its top edge down along `d` (degrees from the front), between two cheeks; `over` lays it on a slope that runs on under it. */
function flight(m: Mats, x: number, y: number, d: number, width: number, run: number, z1: number, z0: number, n: number, cheeks: [number, number], over = false) {
  const dx = Math.sin(d * DEG), dy = Math.cos(d * DEG), at = (u: number, v: number, z: number): V3 => [x + dx * v + dy * u, y + dy * v - dx * u, z], h = width / 2
  const L = -h + cheeks[0], R = h - cheeks[1]
  if (over) { z1 += (z1 - z0) / n; z0 += (z1 - z0) / (n + 1) }
  m.stone.quad(at(R, run, 0), at(L, run, 0), at(L, run, z0), at(R, run, z0))
  for (let i = 0; i < n; i++) {
    const za = lerp(z1, z0, i / n), zb = lerp(z1, z0, (i + 1) / n), va = (run * i) / n, vb = (run * (i + 1)) / n
    m.path.quad(at(R, va, zb), at(R, vb, zb), at(L, vb, zb), at(L, va, zb))
    if (i || !over) m.stone.quad(at(R, va, zb), at(L, va, zb), at(L, va, za), at(R, va, za))
  }
  const low = Math.min(0, z0)
  for (const [a, b, on] of [[-h, L, cheeks[0]], [R, h, cheeks[1]]]) {
    if (!on) continue
    const w = 0.55, p = (u: number): V3[] => [at(u, -0.4, low), at(u, run + 0.5, low), at(u, run + 0.5, z0 + w), at(u, 0, z1 + w), at(u, -0.4, z1 + w)], A = p(a), B = p(b)
    for (let i = 1; i < 4; i++) { m.stone.tri(A[0], A[i + 1], A[i]); m.stone.tri(B[0], B[i], B[i + 1]) }
    for (let i = 1; i < 5; i++) { const j = (i + 1) % 5; m.stone.quad(A[i], A[j], B[j], B[i]) }
  }
}
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, top = true, foot = true) {
  const r = (z: number): V3[] => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]
  p.loft([r(z0), r(z1)]); if (top) p.cap(r(z1), true); if (foot) p.cap(r(z0), false)
}
/** The entrance block in front: a heavy band over a deep, glazed porch. */
function entrance(m: Mats, detail: boolean) {
  const L = LIFT, x0 = -16, x1 = 14.7, y0 = 50.75, y1 = 70.7, top = T1 + L, sill = 4.6 + L, a = -10, b = 8.2, deep = 5
  // the band, standing out a little over the walls
  const c = 0.5, y = y1
  m.stone.loft([[[x0, y0, sill], [x1, y0, sill], [x1, y, sill], [x0, y, sill]], [[x0, y0, top + 0.4], [x1, y0, top + 0.4], [x1, y, top + 0.4], [x0, y, top + 0.4]]])
  m.stone.cap([[x0, y0, sill], [x1, y0, sill], [x1, y, sill], [x0, y, sill]], false)
  const o: XY[] = [[x0, y0], [x1, y0], [x1, y], [x0, y]], i: XY[] = [[x0 + 0.7, y0 + 0.7], [x1 - 0.7, y0 + 0.7], [x1 - 0.7, y - 0.7], [x0 + 0.7, y - 0.7]]
  for (let k = 0; k < 4; k++) {
    const j = (k + 1) % 4, v = (q: XY, z: number): V3 => [q[0], q[1], z]
    m.stone.quad(v(o[k], top + 0.4), v(o[j], top + 0.4), v(i[j], top + 0.4), v(i[k], top + 0.4)); m.stone.quad(v(i[j], top), v(i[k], top), v(i[k], top + 0.4), v(i[j], top + 0.4))
  }
  m.roof.cap(i.map(([u, w]): V3 => [u, w, top]), true)
  // the walls either side of the porch and behind it
  box(m.hall, x0 + c, a, y0, y - c, 0, sill, false); box(m.hall, b, x1 - c, y0, y - c, 0, sill, false)
  m.hall.quad([b, y - c - deep, 0], [a, y - c - deep, 0], [a, y - c - deep, sill], [b, y - c - deep, sill])
  m.path.quad([a, y - c - deep, L], [b, y - c - deep, L], [b, y, L], [a, y, L]); m.stone.quad([b, y, 0], [a, y, 0], [a, y, L], [b, y, L])
  for (const [x, s] of [[a, 1], [b, -1]]) m.stone.quad(...((s > 0 ? [[x, y, 0], [x, y - c, 0], [x, y - c, L], [x, y, L]] : [[x, y - c, 0], [x, y, 0], [x, y, L], [x, y - c, L]]) as [V3, V3, V3, V3]))
  for (const [i, d] of [[1, 1.6], [2, 0.8]]) box(m.path, a, b, y, y + d, 0, L - (3 - i) * 0.17) // two low steps up from the forecourt
  // the glazed front in the porch, with its doors
  const g = y - c - deep, W = b - a, n = detail ? 9 : 3, gy = g + 0.14, zt = L + 3.9
  m.glass.quad([b - 0.6, gy, L + 0.1], [a + 0.6, gy, L + 0.1], [a + 0.6, gy, zt], [b - 0.6, gy, zt])
  box(m.frame, a + 0.35, b - 0.35, g, g + 0.36, zt, zt + 0.3)
  for (let k = 0; k <= n; k++) { const x = a + 0.6 + ((W - 1.2) * k) / n; box(m.frame, x - 0.14, x + 0.14, g, g + 0.36, L, zt, false, false) }
  if (detail) box(m.frame, a + 0.6, b - 0.6, g, g + 0.3, L + 2.6, L + 2.8)
  for (const k of [-1, 1]) { const x = (a + b) / 2 + k * 1.05; box(m.door, x - 0.95, x + 0.95, g + 0.2, g + 0.44, L, L + 2.6) }
}
/** The round hall with its ten raking buttresses, the tiled cone and the drum under her feet. */
function pedestal(m: Mats, detail: boolean) {
  const B = T3 + LIFT, top = FEET - 14.6, n = detail ? 6 : 2, R = 15, half = 10.8, deep = 1.1, zs = B + 0.35, zh = B + 4.9
  const arc = (p: Part, a0: number, a1: number, r: number, z0: number, z1: number, k = n) => {
    for (let i = 0; i < k; i++) {
      const a = lerp(a0, a1, i / k), b = lerp(a0, a1, (i + 1) / k), na = pt(a, 1, 0), nb = pt(b, 1, 0)
      p.tri(pt(b, r, z0), pt(a, r, z0), pt(a, r, z1), undefined, undefined, undefined, [nb, na, na]); p.tri(pt(b, r, z0), pt(a, r, z1), pt(b, r, z1), undefined, undefined, undefined, [nb, na, nb])
    }
  }
  const flat = (p: Part, a0: number, a1: number, r0: number, r1: number, z: number, up: boolean, k = n) => {
    for (let i = 0; i < k; i++) { const a = lerp(a0, a1, i / k), b = lerp(a0, a1, (i + 1) / k), q = [pt(a, r0, z), pt(a, r1, z), pt(b, r1, z), pt(b, r0, z)]; if (up) p.quad(q[3], q[2], q[1], q[0]); else p.quad(q[0], q[1], q[2], q[3]) }
  }
  for (let k = 0; k < 10; k++) {
    const c = k * 36
    // the wall of one bay with its wide window, set back
    arc(m.hall, c - 12.6, c + 12.6, R, zh, top); arc(m.hall, c - 12.6, c + 12.6, R, B - 1, zs)
    arc(m.hall, c - 12.6, c - half, R, zs, zh, 1); arc(m.hall, c + half, c + 12.6, R, zs, zh, 1)
    flat(m.hall, c - half, c + half, R - deep, R, zh, false); flat(m.hall, c - half, c + half, R - deep, R, zs, true)
    for (const s of [-1, 1]) { const t = c + s * half, q = [pt(t, R - deep, zs), pt(t, R, zs), pt(t, R, zh), pt(t, R - deep, zh)]; if (s > 0) m.hall.quad(q[0], q[3], q[2], q[1]); else m.hall.quad(q[0], q[1], q[2], q[3]) }
    arc(m.glass, c - half, c + half, R - deep, zs, zh) // the same steps as the sill, so no slit opens between them
    if (detail) for (const s of [-1, 1]) {
      const t = c + (s * half) / 3, u = pt(t, 1, 0), v: V3 = [u[1], -u[0], 0], q = (a: number, b: number, z: number): V3 => [u[0] * b + v[0] * a, u[1] * b + v[1] * a, z], r = R - deep
      m.frame.loft([zs, zh].map((z) => [q(-0.11, r - 0.1, z), q(0.11, r - 0.1, z), q(0.11, r + 0.25, z), q(-0.11, r + 0.25, z)]))
    }
    // a buttress on each side of the bays, 3.9 m wide at the foot, raking from 19 m at the foot to the wall's head
    const d = c + 18, u = pt(d, 1, 0), v: V3 = [u[1], -u[0], 0], q = (a: number, r: number, z: number): V3 => [u[0] * r + v[0] * a, u[1] * r + v[1] * a, z]
    const w = (z: number) => lerp(1.95, 1.35, (z - B) / (top - B)), prof: XY[] = [[13.5, B - 1], [19.3, B - 1], [19, B], [15.55, top], [15.4, top + 0.12], [13.5, top + 0.12]], A = prof.map(([r, z]) => q(-w(z), r, z)), C = prof.map(([r, z]) => q(w(z), r, z))
    for (let i = 1; i < 5; i++) { m.stone.tri(A[0], A[i + 1], A[i]); m.stone.tri(C[0], C[i], C[i + 1]) }
    for (let i = 1; i < 5; i++) m.stone.quad(C[i], A[i], A[i + 1], C[i + 1])
  }
  // the hall's roof edge, then the cone with its slate tiles, the ledge and the drum
  const N = detail ? 60 : 30, ring = (r: number) => disc(r, N), z = (v: number) => FEET + v
  solid(m.hall, 0, 0, [[ring(15.12), top - 0.5], [ring(15.12), top]], true)
  const cone: [XY[], number][] = detail ? [[ring(11.45), z(-14.7)], [ring(10.85), z(-11.4)], [ring(10.15), z(-8)], [ring(9.35), z(-4.8)], [ring(8.72), z(-2.75)], [ring(8.6), z(-2.6)]] : [[ring(11.45), z(-14.7)], [ring(10.15), z(-8)], [ring(8.66), z(-2.6)]]
  solid(m.cone, 0, 0, cone, true)
  solid(m.hall, 0, 0, [[ring(6.15), z(-2.7)], [ring(6.15), z(-0.4)]], true)
  solid(m.hall, 0, 0, [[ring(6.35), z(-0.4)], [ring(6.35), z(-0.12)]], true)
  // the low wall round the hall
  for (let k = 0; k < 10; k++) { const a = k * 36 - 18, b = a + 36; arc(m.stone, a, b, 21.3, B - 0.4, B + 0.75, detail ? 6 : 3); flat(m.stone, a, b, 20.8, 21.3, B + 0.75, true, detail ? 6 : 3); for (let i = 0, q = detail ? 6 : 3; i < q; i++) { const s = lerp(a, b, i / q), t = lerp(a, b, (i + 1) / q); m.stone.quad(pt(s, 20.8, B - 0.1), pt(t, 20.8, B - 0.1), pt(t, 20.8, B + 0.75), pt(s, 20.8, B + 0.75)) } }
  if (!detail) return
  // the railing on the ledge
  const P = 24, r = 7.45, bar = (a: V3, b: V3, w: number) => {
    const d = sub(b, a), l = Math.hypot(...d), t: V3 = [d[0] / l, d[1] / l, d[2] / l], s0: V3 = Math.abs(t[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1], s = cross(t, s0), sl = Math.hypot(...s), e: V3 = [s[0] / sl, s[1] / sl, s[2] / sl], f = cross(t, e)
    const at = (p: V3) => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]): V3 => [0, 1, 2].map((k) => p[k] + (e[k] * i + f[k] * j) * w) as V3)
    m.frame.loft([at(a), at(b)]); m.frame.cap(at(b), true); m.frame.cap(at(a), false)
  }
  for (let k = 0; k < P; k++) {
    const a = (k * 360) / P, b = ((k + 1) * 360) / P
    bar(pt(a, r, z(-2.62)), pt(a, r, z(-1.4)), 0.05)
    for (const h of [-2.0, -1.4]) bar(pt(a, r, z(h)), pt(b, r, z(h)), 0.045)
  }
}

const GREY = 0x717578 // hall, cone and west roof as one, from afar

// ===== Build ================================================================
export function build(detail: boolean) {
  const P = () => new Part(), steel = P(), hall = P(), glass = P(), grass = P(), path = P(), emblem = P()
  // six materials from afar, twelve close up; from afar hall, cone and west roof share one grey, so the trident can have its own
  const m: Mats = detail ? { grass, path, stone: P(), hall, cone: P(), roof: P(), glass, hedge: P(), door: P(), frame: P() } : { grass, path, stone: hall, hall, cone: hall, roof: hall, glass, hedge: grass, door: glass, frame: hall }
  const near = (c: V3, r: number) => (p: V3) => Math.hypot(p[0] - c[0], p[1] - c[1], p[2] - c[2]) < r
  const face = near([0, 2.4, 37.7], 1.9), fist = near([12.6, 0, 46], 2), palm = near([-9.7, -3, 46.2], 2.4)
  sculpt(steel, figure(detail ? 1.4 : 1.5), [-11.6, -5.8, -0.9], [14.4, 5.6, 48.6], detail ? 0.2 : 0.3, detail ? 21000 : 2400, detail ? 0.05 : 0.12, (p) => (fist(p) || palm(p) ? 3 : p[2] > 25 ? 1.5 : 1))
  sculpt(steel, head(), [-2.7, -2.9, 33.4], [2.7, 3.9, 41.5], detail ? 0.09 : 0.14, detail ? 6000 : 760, detail ? 0.03 : 0.08, (p) => (face(p) ? (detail ? 5 : 3) : 1), 34.4)
  sword(steel, detail); shield(steel, emblem, detail)
  if (process.env.FIG) return { steel, emblem, ...m }
  mound(m, detail); entrance(m, detail); pedestal(m, detail)
  const L = LIFT
  flight(m, -19.25, 50.75, 0, 6.3, 20, T1 + L, L, detail ? 22 : 8, [0.6, 0.45])
  flight(m, 17.55, 50.75, 0, 5.5, 20, T1 + L, L, detail ? 22 : 8, [0.45, 0.6])
  m.stone.quad([20.25, 50.7, 0], [-22.35, 50.7, 0], [-22.35, 50.7, T1 + L - 0.1], [20.25, 50.7, T1 + L - 0.1]) // the terrace's front wall, behind stairs and entrance
  flight(m, -0.3, 31.7, 0, 9.8, 14.4, T2 + L, T1 + L, detail ? 18 : 10, [0.7, 0.7], true)
  flight(m, -13.93, -45.00, 200, 4.4, 19.6, T1 + L - 0.08, 1.6, detail ? 22 : 12, [0.5, 0.5], true)
  return { steel, emblem, ...m }
}

if (import.meta.main) for (const detail of [false, true]) {
  if (process.env.ONLY && (process.env.ONLY === 'detail') !== detail) continue
  const t0 = performance.now(), m = build(detail)
  // Night: she is floodlit from the foot of the hill, white; the cone takes the spill.
  const lit = (p: V3, n: V3) => Math.max(0, Math.min(1, 0.66 - 0.55 * n[2] + (p[2] < FEET + 25 ? 0.08 : 0)))
  const spill = (p: V3, n: V3) => Math.max(0, 0.28 - 0.3 * Math.max(0, n[2]) - Math.max(0, FEET - 14 - p[2]) * 0.05)
  const parts = [
    { part: m.steel, material: { ...finish('stainless', 0xaaa69c, 0.48, 1), floodlight: lit } },
    { part: m.hall, material: { ...finish('granite', detail ? 0x747677 : GREY), floodlight: spill } },
    { part: m.stone, material: finish('granite-pale', 0x787a7b) },
    { part: m.cone, material: { ...finish('slate-tile', 0x6a7075, 0.7), floodlight: spill } },
    { part: m.emblem, material: { ...finish('trident', 0x34373a, 0.9), floodlight: lit } },
    { part: m.glass, material: PALETTE.window },
    { part: m.grass, material: finish('grass', 0x9db07a) },
    { part: m.path, material: finish('path', 0xbcb8ae) },
    { part: m.roof, material: finish('west-roof', GREY) },
    { part: m.hedge, material: finish('foliage-hedge', 0x7f9a62) },
    { part: m.door, material: PALETTE.entrance },
    { part: m.frame, material: finish('bronze-frame', 0x6c655c) },
  ].filter((p, i, all) => p.part.triangles && all.findIndex((q) => q.part === p.part) === i)
  const path = `models/kyiv-motherland-monument${detail ? '.detail' : ''}.glb`, count = () => parts.reduce((q, p) => q + p.part.triangles, 0)
  // she and the shield are closed bodies already
  if (!process.env.FIG) closeUp(detail ? parts.filter((p) => p.part !== m.steel && p.part !== m.emblem) : parts, roomFor(count(), detail ? 38000 : 7600, writeGlb('size', parts).length, detail ? 1420000 : 237000))
  const glb = writeGlb('kyiv-motherland-monument', parts)
  writeFileSync(process.env.OUT ? `${process.env.OUT}${detail ? '.detail' : ''}.glb` : path, glb)
  console.log(`${path}: ${count()} triangles, ${(glb.length / 1024).toFixed(0)} KB, ${parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', ')}, ${((performance.now() - t0) / 1000).toFixed(1)} s`)
}
